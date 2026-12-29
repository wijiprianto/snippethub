'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

type MascotMood =
  | 'SMILE'
  | 'CURIOUS'
  | 'PLAYFUL'
  | 'MATURE'
  | 'CRY'
  | 'ANGRY'
  | 'PAIN'
  | 'SLEEP'
  | 'SURPRISED';

type MascotAction = 'WALK' | 'CLIMB' | 'SIT' | 'SLEEP' | 'DRAG' | 'FALL' | 'RECOVER_PAIN';

const SPEECH_BY_CONTEXT: Record<string, string[]> = {
  IDLE_SMILE: ['Halo! Ngoding apa hari ini?', 'Kode rapi = hidup tenang </>'],
  IDLE_MATURE: ['Pelan-pelan aja, yang penting kelar.', 'Jangan lupa istirahat sebentar.'],
  SIT_TEASE: ['Copot nggak ya...', 'Hmm, tombolnya kuat juga.'],
  CURSOR_CURIOUS: ['Eh, ada kursor lewat~', 'Lagi nyari snippet apa?'],
  DRAG: ['Waaa! Jangan diangkat tinggi-tinggi!'],
  SPAM_CLICK: ['Hmph! Jangan diklik-klik terus!'],
  PAIN: ['Aduh!! Kepala benjol >_<'],
  CRY: ['Huhu sakit tau jatuhnya... T_T'],
  SLEEP: ['Zzz... ngantuk...'],
};

interface SurfaceLine {
  el: Element;
  top: number;
  left: number;
  right: number;
}

export default function LiveMascot() {
  const [visible, setVisible] = useState(true);
  const [bubble, setBubble] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({ x: 120, y: 0 });
  const actionRef = useRef<MascotAction>('SIT');
  const moodRef = useRef<MascotMood>('SMILE');
  const dirRef = useRef<1 | -1>(1);
  const surfaceElRef = useRef<Element | null>(null);
  const fallStartYRef = useRef<number>(0);

  const userLastActiveRef = useRef<number>(Date.now());
  const mouseRef = useRef({ x: 400, y: 300, active: false, lastMove: 0 });
  const stateTimerRef = useRef(0);
  const bubbleCooldownRef = useRef(0);
  const teasingLockRef = useRef(0); // aktif cuma saat di-drag / spam klik / jatuh
  const clickCountRef = useRef(0);
  const clickResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragOffsetRef = useRef({ x: 0, y: 0 });

  const SIZE = 74;
  const STAND_OFFSET = 8;
  const SIT_OFFSET = 16;

  const sayKey = (key: keyof typeof SPEECH_BY_CONTEXT, duration = 2600, force = false) => {
    if (!force && bubbleCooldownRef.current > 0) return;
    const pool = SPEECH_BY_CONTEXT[key];
    setBubble(pool[Math.floor(Math.random() * pool.length)]);
    bubbleCooldownRef.current = duration / 1000 + 4.5;
    window.setTimeout(() => {
      setBubble((prev) => (pool.includes(prev ?? '') ? null : prev));
    }, duration);
  };

  // Hanya garis struktur besar (bukan divider kecil di tengah kartu)
    const scanStructuralLines = (): SurfaceLine[] => {
    const els = Array.from(
      document.querySelectorAll('header, nav, article, [data-mascot-perch], [class*="border-t"], [class*="border-b"], [class*="divide-y"] > *')
    );
    const lines: SurfaceLine[] = [];

    for (const el of els) {
      if (el.closest('[data-mascot-ui]') || el.closest('footer')) continue;
      const rect = el.getBoundingClientRect();
      // Harus horizontal & cukup lebar (hindari garis vertikal sidebar)
      if (rect.width < 140 || rect.height < 16 || rect.height > 900) continue;
      if (rect.top < 56 || rect.top > window.innerHeight - 36) continue;

      const cs = window.getComputedStyle(el);
      const hasLine = parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderBottomWidth) > 0 || el.tagName === 'HEADER' || el.tagName === 'NAV';
      if (!hasLine) continue;

      lines.push({ el, top: rect.top, left: rect.left, right: rect.right });
    }
    return lines;
  };

  useEffect(() => {
    setMounted(true);
    const floorY = window.innerHeight - SIZE + STAND_OFFSET;
    posRef.current = { x: Math.min(140, window.innerWidth - SIZE - 24), y: floorY };
    actionRef.current = 'WALK';
    moodRef.current = 'SMILE';
  }, []);

  useEffect(() => {
    if (!mounted || !visible || !containerRef.current) return;

    const mountEl = containerRef.current;
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.25, 5.4);
    camera.lookAt(0, 0.1, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(SIZE, SIZE);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mountEl.innerHTML = '';
    mountEl.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.45));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(2.5, 4.5, 5);
    scene.add(keyLight);
    scene.add(new THREE.DirectionalLight(0xe0f2fe, 0.65).position.set(-3, 1, 3) ? new THREE.DirectionalLight(0xe0f2fe, 0.65) : new THREE.AmbientLight(0xffffff, 0));

    const mouthCanvas = document.createElement('canvas');
    mouthCanvas.width = 256;
    mouthCanvas.height = 128;
    const mCtx = mouthCanvas.getContext('2d')!;
    const mouthTexture = new THREE.CanvasTexture(mouthCanvas);
    mouthTexture.colorSpace = THREE.SRGBColorSpace;

    const drawMouthAndBlush = (mood: MascotMood, tearY: number) => {
      mCtx.clearRect(0, 0, 256, 128);
      mCtx.fillStyle =
        mood === 'ANGRY' || mood === 'PAIN'
          ? 'rgba(239, 68, 68, 0.52)'
          : 'rgba(248, 113, 113, 0.34)';
      mCtx.beginPath();
      mCtx.ellipse(54, 52, 24, 13, 0, 0, Math.PI * 2);
      mCtx.ellipse(202, 52, 24, 13, 0, 0, Math.PI * 2);
      mCtx.fill();

      if (mood === 'CRY' || mood === 'PAIN') {
        mCtx.fillStyle = '#38BDF8';
        for (let i = 0; i < 3; i++) {
          const yDrop = 22 + ((tearY + i * 28) % 86);
          mCtx.beginPath();
          mCtx.arc(62, yDrop, 7, 0, Math.PI * 2);
          mCtx.arc(194, yDrop, 7, 0, Math.PI * 2);
          mCtx.fill();
        }
      }

      mCtx.lineWidth = 7;
      mCtx.lineCap = 'round';
      mCtx.lineJoin = 'round';
      mCtx.strokeStyle = '#9F3A38';
      mCtx.beginPath();

      if (mood === 'SMILE' || mood === 'PLAYFUL') {
        mCtx.arc(128, 56, 20, 0.08 * Math.PI, 0.92 * Math.PI);
        mCtx.closePath();
        mCtx.fillStyle = '#E15B64';
        mCtx.fill();
        mCtx.stroke();
      } else if (mood === 'MATURE') {
        mCtx.arc(128, 58, 15, 0.2 * Math.PI, 0.8 * Math.PI);
        mCtx.stroke();
      } else if (mood === 'CURIOUS') {
        mCtx.arc(128, 66, 8, 0, Math.PI * 2);
        mCtx.fillStyle = '#E15B64';
        mCtx.fill();
        mCtx.stroke();
      } else if (mood === 'CRY') {
        mCtx.arc(128, 84, 18, 1.15 * Math.PI, 1.85 * Math.PI);
        mCtx.stroke();
      } else if (mood === 'ANGRY' || mood === 'PAIN') {
        mCtx.moveTo(104, 72);
        mCtx.lineTo(118, 61);
        mCtx.lineTo(128, 71);
        mCtx.lineTo(138, 61);
        mCtx.lineTo(152, 72);
        mCtx.stroke();
      } else if (mood === 'SURPRISED') {
        mCtx.arc(128, 68, 12, 0, Math.PI * 2);
        mCtx.fillStyle = '#E15B64';
        mCtx.fill();
        mCtx.stroke();
      } else {
        mCtx.arc(128, 66, 7, 0, Math.PI * 2);
        mCtx.fillStyle = '#E15B64';
        mCtx.fill();
      }
      mouthTexture.needsUpdate = true;
    };
    drawMouthAndBlush('SMILE', 0);

    const chestCanvas = document.createElement('canvas');
    chestCanvas.width = 256;
    chestCanvas.height = 128;
    const cCtx = chestCanvas.getContext('2d')!;
    cCtx.strokeStyle = '#4ADE80';
    cCtx.lineWidth = 14;
    cCtx.lineCap = 'round';
    cCtx.lineJoin = 'round';
    cCtx.beginPath();
    cCtx.moveTo(82, 34); cCtx.lineTo(44, 64); cCtx.lineTo(82, 94);
    cCtx.moveTo(142, 28); cCtx.lineTo(114, 100);
    cCtx.moveTo(174, 34); cCtx.lineTo(212, 64); cCtx.lineTo(174, 94);
    cCtx.stroke();
    const chestTexture = new THREE.CanvasTexture(chestCanvas);
    chestTexture.colorSpace = THREE.SRGBColorSpace;

    const navyMat = new THREE.MeshStandardMaterial({ color: 0x223044, roughness: 0.48, metalness: 0.08 });
    const darkNavyMat = new THREE.MeshStandardMaterial({ color: 0x141d2b, roughness: 0.58 });
    const emeraldMat = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x10b981,
      emissiveIntensity: 0.55,
      roughness: 0.3,
    });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xffe0c8, roughness: 0.42 });
    const eyeDarkMat = new THREE.MeshStandardMaterial({ color: 0x1e1310, roughness: 0.15 });
    const eyeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const browMat = new THREE.MeshStandardMaterial({ color: 0x4a3123, roughness: 0.5 });

    const root = new THREE.Group();
    scene.add(root);

    const contactShadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.46, 24),
      new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.24, depthWrite: false })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.scale.set(1.15, 0.55, 1);
    contactShadow.position.set(0, -0.92, 0.04);
    root.add(contactShadow);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.58, 0);
    root.add(headGroup);

    const hoodOuter = new THREE.Mesh(new THREE.SphereGeometry(0.64, 32, 28), navyMat);
    hoodOuter.position.set(0, 0, -0.06);
    hoodOuter.scale.set(1.08, 0.98, 0.95);
    headGroup.add(hoodOuter);

    const hoodRim = new THREE.Mesh(new THREE.TorusGeometry(0.51, 0.085, 16, 36), darkNavyMat);
    hoodRim.position.set(0, -0.02, 0.43);
    hoodRim.scale.set(1.05, 0.92, 0.85);
    headGroup.add(hoodRim);

    const faceSphere = new THREE.Mesh(new THREE.SphereGeometry(0.51, 32, 24), skinMat);
    faceSphere.position.set(0, -0.02, 0.31);
    faceSphere.scale.set(1.02, 0.93, 0.78);
    headGroup.add(faceSphere);

    const mouthPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.68, 0.34),
      new THREE.MeshBasicMaterial({ map: mouthTexture, transparent: true, depthWrite: false })
    );
    mouthPlane.position.set(0, -0.16, 0.715);
    headGroup.add(mouthPlane);

    const leftBrow = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.11, 6, 10), browMat);
    leftBrow.rotation.z = Math.PI / 2;
    leftBrow.position.set(-0.2, 0.15, 0.7);
    const rightBrow = leftBrow.clone();
    rightBrow.position.x = 0.2;
    headGroup.add(leftBrow, rightBrow);

    const createEye3D = (xPos: number) => {
      const eyeSocket = new THREE.Group();
      eyeSocket.position.set(xPos, 0.01, 0.665);
      const eyeball = new THREE.Mesh(new THREE.SphereGeometry(0.115, 20, 20), eyeDarkMat);
      eyeball.scale.set(0.95, 1.08, 0.55);
      eyeSocket.add(eyeball);

      const pupilGroup = new THREE.Group();
      pupilGroup.position.z = 0.055;
      const shineBig = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 12), eyeWhiteMat);
      shineBig.position.set(-0.032, 0.035, 0.01);
      const shineSmall = new THREE.Mesh(new THREE.SphereGeometry(0.017, 10, 10), eyeWhiteMat);
      shineSmall.position.set(0.034, -0.028, 0.01);
      pupilGroup.add(shineBig, shineSmall);
      eyeSocket.add(pupilGroup);

      const eyelid = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.035, 0.12), browMat);
      eyelid.position.set(0, 0, 0.04);
      eyelid.visible = false;
      eyeSocket.add(eyelid);
      return { eyeSocket, eyeball, pupilGroup, eyelid };
    };

    const leftEye = createEye3D(-0.2);
    const rightEye = createEye3D(0.2);
    headGroup.add(leftEye.eyeSocket, rightEye.eyeSocket);

    const bandMesh = new THREE.Mesh(new THREE.TorusGeometry(0.71, 0.065, 14, 32, Math.PI), darkNavyMat);
    bandMesh.position.set(0, 0.02, -0.03);
    headGroup.add(bandMesh);

    const statusMark = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.13, 0),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.85 })
    );
    statusMark.position.set(0.46, 0.65, 0.25);
    statusMark.visible = false;
    headGroup.add(statusMark);

    const bodyGroup = new THREE.Group();
    bodyGroup.position.set(0, -0.24, 0);
    root.add(bodyGroup);

    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.41, 0.32, 14, 24), navyMat);
    torso.scale.set(1.06, 1, 0.92);
    bodyGroup.add(torso);

    const chestLogo = new THREE.Mesh(
      new THREE.PlaneGeometry(0.44, 0.22),
      new THREE.MeshBasicMaterial({ map: chestTexture, transparent: true, depthWrite: false })
    );
    chestLogo.position.set(0, 0.02, 0.395);
    bodyGroup.add(chestLogo);

    const createArm = (isLeft: boolean) => {
      const pivot = new THREE.Group();
      pivot.position.set(isLeft ? -0.47 : 0.47, 0.16, 0);
      const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.115, 0.22, 8, 14), navyMat);
      sleeve.position.y = -0.13;
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.118, 0.045, 14), emeraldMat);
      cuff.position.y = -0.24;
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.105, 16, 16), skinMat);
      hand.position.y = -0.31;
      pivot.add(sleeve, cuff, hand);
      return pivot;
    };
    const leftArm = createArm(true);
    const rightArm = createArm(false);
    bodyGroup.add(leftArm, rightArm);

    const createLeg = (isLeft: boolean) => {
      const pivot = new THREE.Group();
      pivot.position.set(isLeft ? -0.2 : 0.2, -0.32, 0);
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.125, 0.2, 8, 14), darkNavyMat);
      leg.position.y = -0.11;
      const shoe = new THREE.Mesh(new THREE.CapsuleGeometry(0.125, 0.14, 8, 14), navyMat);
      shoe.rotation.x = Math.PI / 2;
      shoe.position.set(0, -0.25, 0.06);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.045, 0.36), emeraldMat);
      sole.position.set(0, -0.34, 0.06);
      pivot.add(leg, shoe, sole);
      return pivot;
    };
    const leftLeg = createLeg(true);
    const rightLeg = createLeg(false);
    bodyGroup.add(leftLeg, rightLeg);

    const registerActivity = (e?: Event) => {
      userLastActiveRef.current = Date.now();
      if (e?.type === 'mousemove') {
        const me = e as MouseEvent;
        mouseRef.current = { x: me.clientX, y: me.clientY, active: true, lastMove: performance.now() };
      }
      if (actionRef.current === 'SLEEP' && stateTimerRef.current > 1.8) {
        actionRef.current = 'SIT';
        moodRef.current = 'CURIOUS';
        stateTimerRef.current = 0;
        sayKey('CURSOR_CURIOUS', 2000);
      }
    };

    window.addEventListener('mousemove', registerActivity);
    window.addEventListener('keydown', registerActivity);
    window.addEventListener('scroll', registerActivity, { passive: true });
    window.addEventListener('click', registerActivity);
    const onResize = () => {
      const fy = window.innerHeight - SIZE + STAND_OFFSET;
      posRef.current = {
        x: Math.max(4, Math.min(Math.max(4, window.innerWidth - SIZE - 4), posRef.current.x)),
        y: Math.max(0, Math.min(fy, posRef.current.y)),
      };
    };
    window.addEventListener('resize', onResize);

    const getLiveSurfaceLine = (el: Element | null, centerX: number): SurfaceLine | null => {
      if (!el || !document.body.contains(el)) return null;
      const rect = el.getBoundingClientRect();
      if (rect.width < 100 || rect.height < 24) return null;
      if (centerX < rect.left + 12 || centerX > rect.right - 12) return null;
      return { el, top: rect.top, left: rect.left, right: rect.right };
    };

    let rafId: number;
    let lastTime = performance.now();
    let clock = 0;
    let tearOffset = 0;
    let lastMood: MascotMood = 'SMILE';
    let smoothLookX = 0;
    let smoothLookY = 0;

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      clock += dt;
      stateTimerRef.current += dt;
      bubbleCooldownRef.current = Math.max(0, bubbleCooldownRef.current - dt);
      teasingLockRef.current = Math.max(0, teasingLockRef.current - dt);

      const maxX = window.innerWidth - SIZE - 6;
      const floorY = window.innerHeight - SIZE + STAND_OFFSET;
      let { x, y } = posRef.current;
      const act = actionRef.current;
      const centerX = x + SIZE / 2;
      const centerY = y + SIZE * 0.45;

      // Tidur hanya kalau kamu benar-benar diam >= 14 detik
      if (Date.now() - userLastActiveRef.current > 14000 && act !== 'SLEEP' && act !== 'DRAG' && act !== 'FALL') {
        actionRef.current = 'SLEEP';
        moodRef.current = 'SLEEP';
        stateTimerRef.current = 0;
        sayKey('SLEEP', 2600);
      }

      const activeSurf = getLiveSurfaceLine(surfaceElRef.current, centerX);
      if (surfaceElRef.current && !activeSurf && act !== 'CLIMB' && act !== 'DRAG') {
        surfaceElRef.current = null;
        fallStartYRef.current = y;
        actionRef.current = 'FALL';
        stateTimerRef.current = 0;
      }

      // Interaksi kursor: melirik kalau kursor berhenti di dekatnya
      const distCursor = Math.hypot(mouseRef.current.x - centerX, mouseRef.current.y - centerY);
      const cursorNearby = mouseRef.current.active && now - mouseRef.current.lastMove < 1600 && distCursor < 130;

      if (teasingLockRef.current === 0 && act !== 'SLEEP') {
        if (cursorNearby) {
          moodRef.current = 'CURIOUS';
          sayKey('CURSOR_CURIOUS', 2000);
        } else if (act === 'SIT' && moodRef.current === 'PLAYFUL') {
          sayKey('SIT_TEASE', 2400);
        } else if (moodRef.current === 'CURIOUS') {
          moodRef.current = 'SMILE';
        }
      }

      const targetLookX = cursorNearby ? Math.max(-1, Math.min(1, (mouseRef.current.x - centerX) / 140)) : 0;
      const targetLookY = cursorNearby ? Math.max(-1, Math.min(1, (mouseRef.current.y - centerY) / 140)) : 0;
      smoothLookX += (targetLookX - smoothLookX) * 0.14;
      smoothLookY += (targetLookY - smoothLookY) * 0.14;

      if (act === 'WALK') {
        x += dirRef.current * 46 * dt;
        if (activeSurf) {
          y = activeSurf.top - SIZE + STAND_OFFSET;
          if (x + SIZE / 2 <= activeSurf.left + 14) { x = activeSurf.left + 14 - SIZE / 2; dirRef.current = 1; }
          if (x + SIZE / 2 >= activeSurf.right - 14) {
            const nextBelow = scanStructuralLines().find(
              (l) => l.el !== activeSurf.el && l.top > activeSurf.top + 24 && centerX >= l.left + 16 && centerX <= l.right - 16
            );
            if (nextBelow) {
              surfaceElRef.current = nextBelow.el;
              y = nextBelow.top - SIZE + STAND_OFFSET;
            } else {
              x = activeSurf.right - 14 - SIZE / 2;
              dirRef.current = -1;
            }
          }
        } else {
          y = floorY;
          if (x <= 6) { x = 6; dirRef.current = 1; }
          if (x >= maxX) { x = maxX; dirRef.current = -1; }
        }

        if (stateTimerRef.current > 6.5) {
          stateTimerRef.current = 0;
          if (Math.random() < 0.55) {
            actionRef.current = 'SIT';
            if (teasingLockRef.current === 0) {
              const isTease = Math.random() < 0.25;
              moodRef.current = isTease ? 'PLAYFUL' : Math.random() < 0.5 ? 'SMILE' : 'MATURE';
              sayKey(isTease ? 'SIT_TEASE' : moodRef.current === 'MATURE' ? 'IDLE_MATURE' : 'IDLE_SMILE', 2400);
            }
          } else {
            // Kadang (jarang) panjat ke header/nav kalau ada
            // Terbang/panjat dimatikan: maskot hanya jalan di garis aktif
          }
        }
      } else if (act === 'CLIMB') {
        actionRef.current = 'WALK';
        y = activeSurf ? activeSurf.top - SIZE + STAND_OFFSET : floorY;
      } else if (act === 'SIT') {
        y = activeSurf ? activeSurf.top - SIZE + SIT_OFFSET : floorY + (SIT_OFFSET - STAND_OFFSET);
        if (stateTimerRef.current > 7.5 && teasingLockRef.current === 0) {
          actionRef.current = 'WALK';
          moodRef.current = 'SMILE';
          stateTimerRef.current = 0;
        }
      } else if (act === 'SLEEP') {
        y = activeSurf ? activeSurf.top - SIZE + SIT_OFFSET + 1 : floorY + (SIT_OFFSET - STAND_OFFSET) + 1;
      } else if (act === 'RECOVER_PAIN') {
        y = activeSurf ? activeSurf.top - SIZE + SIT_OFFSET : floorY + (SIT_OFFSET - STAND_OFFSET);
        if (stateTimerRef.current > 2.4) {
          actionRef.current = 'SIT';
          moodRef.current = 'CRY';
          stateTimerRef.current = 0;
          sayKey('CRY', 2400, true);
        }
      } else if (act === 'FALL') {
        y += 380 * dt;
        
        const footY = y + SIZE - STAND_OFFSET;
        const candidateLine = scanStructuralLines()
          .filter((l) => centerX >= l.left + 12 && centerX <= l.right - 12 && l.top >= footY - 12 && l.top <= footY + 26)
          .sort((a, b) => a.top - b.top)[0];

        if (candidateLine) {
          y = candidateLine.top - SIZE + SIT_OFFSET;
          surfaceElRef.current = candidateLine.el;
          actionRef.current = 'SIT';
          moodRef.current = 'SMILE';
          stateTimerRef.current = 0;
        } else if (y >= floorY) {
          const fallDist = y - fallStartYRef.current;
          y = floorY + (SIT_OFFSET - STAND_OFFSET);
          teasingLockRef.current = 4.0;
          if (fallDist > 160) {
            actionRef.current = 'RECOVER_PAIN';
            moodRef.current = 'PAIN';
            sayKey('PAIN', 2400, true);
          } else {
            actionRef.current = 'SIT';
            moodRef.current = 'CRY';
            sayKey('CRY', 2200, true);
          }
          stateTimerRef.current = 0;
        }
      }

      const mood = moodRef.current;
      tearOffset += dt * 65;
      if (mood === 'CRY' || mood === 'PAIN' || mood !== lastMood) {
        drawMouthAndBlush(mood, tearOffset);
        lastMood = mood;
      }

      const blink = Math.sin(clock * 1.35) > 0.985;
      const isEyeClosed = mood === 'SLEEP' || mood === 'PAIN' || blink;
      [leftEye, rightEye].forEach((eye) => {
        eye.eyeball.visible = !isEyeClosed;
        eye.pupilGroup.visible = !isEyeClosed;
        eye.eyelid.visible = isEyeClosed;
        eye.pupilGroup.position.x = smoothLookX * 0.03;
        eye.pupilGroup.position.y = -smoothLookY * 0.025;
      });

      if (mood === 'ANGRY' || mood === 'PAIN') {
        leftBrow.rotation.z = Math.PI / 2 - 0.38;
        rightBrow.rotation.z = Math.PI / 2 + 0.38;
      } else if (mood === 'CRY') {
        leftBrow.rotation.z = Math.PI / 2 + 0.3;
        rightBrow.rotation.z = Math.PI / 2 - 0.3;
      } else {
        leftBrow.rotation.z = Math.PI / 2 + 0.08;
        rightBrow.rotation.z = Math.PI / 2 - 0.08;
      }

      statusMark.visible = mood === 'ANGRY' || mood === 'PAIN';
      if (statusMark.visible) statusMark.rotation.y += dt * 6;

      root.rotation.y += ((act === 'WALK' ? dirRef.current * 0.48 : smoothLookX * 0.25) - root.rotation.y) * 0.14;
      headGroup.rotation.z = mood === 'CURIOUS' ? 0.18 : mood === 'SLEEP' ? 0.22 : 0;

      if (act === 'WALK') {
        const s = Math.sin(clock * 9) * 0.6;
        leftLeg.rotation.x = s; rightLeg.rotation.x = -s;
        leftArm.rotation.x = -s * 0.7; rightArm.rotation.x = s * 0.7;
      } else if (act === 'SIT' || act === 'SLEEP') {
        leftLeg.rotation.x = -1.2; rightLeg.rotation.x = -1.2;
        leftArm.rotation.x = -0.15; rightArm.rotation.x = -0.15;
      } else if (act === 'DRAG' || act === 'FALL') {
        leftArm.rotation.x = -2.4; rightArm.rotation.x = -2.4;
      }

      contactShadow.visible = act !== 'DRAG' && act !== 'FALL';
      
      if (!Number.isFinite(x) || !Number.isFinite(y)) {
        x = 24;
        y = floorY;
      }
      x = Math.max(4, Math.min(Math.max(4, window.innerWidth - SIZE - 4), x));
      y = Math.max(0, Math.min(Math.max(0, window.innerHeight - SIZE + SIT_OFFSET), y));

      posRef.current = { x, y };
      if (mountEl.parentElement) {
        mountEl.parentElement.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', registerActivity);
      window.removeEventListener('keydown', registerActivity);
      window.removeEventListener('scroll', registerActivity);
      window.removeEventListener('click', registerActivity);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, [mounted, visible]);

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    userLastActiveRef.current = Date.now();

    clickCountRef.current += 1;
    if (clickResetTimerRef.current) clearTimeout(clickResetTimerRef.current);
    clickResetTimerRef.current = setTimeout(() => { clickCountRef.current = 0; }, 1400);

    if (clickCountRef.current >= 3) {
      moodRef.current = 'ANGRY';
      actionRef.current = 'SIT';
      teasingLockRef.current = 4.5;
      stateTimerRef.current = 0;
      sayKey('SPAM_CLICK', 2800, true);
      return;
    }

    actionRef.current = 'DRAG';
    moodRef.current = 'SURPRISED';
    teasingLockRef.current = 3.0;
    surfaceElRef.current = null;
    dragOffsetRef.current = { x: e.clientX - posRef.current.x, y: e.clientY - posRef.current.y };
    sayKey('DRAG', 2200, true);

    const onMove = (ev: PointerEvent) => {
      posRef.current = {
        x: Math.max(0, Math.min(window.innerWidth - SIZE, ev.clientX - dragOffsetRef.current.x)),
        y: Math.max(72, Math.min(window.innerHeight - SIZE + STAND_OFFSET, ev.clientY - dragOffsetRef.current.y)),
      };
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      fallStartYRef.current = posRef.current.y;
      actionRef.current = 'FALL';
      stateTimerRef.current = 0;
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  if (!mounted) return null;

  return (
    <>
      <button
        type="button"
        data-mascot-ui="true"
        onClick={() => setVisible((v) => !v)}
        className="fixed bottom-3 left-3 z-50 h-7 px-2.5 rounded-full bg-white/90 hover:bg-white border border-zinc-200 shadow-xs text-[11px] font-medium text-zinc-600 hover:text-zinc-950 inline-flex items-center gap-1.5 backdrop-blur cursor-pointer"
      >
        <span className={visible ? 'w-2 h-2 rounded-full bg-emerald-500 animate-pulse' : 'w-2 h-2 rounded-full bg-zinc-300'} />
        <span>{visible ? '3D Pet: On' : '3D Pet: Off'}</span>
      </button>

      {visible && (
        <div
          data-mascot-ui="true"
          onPointerDown={handlePointerDown}
          style={{
            transform: `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`,
            width: SIZE,
            height: SIZE,
          }}
          className="fixed top-0 left-0 z-30 select-none cursor-grab active:cursor-grabbing touch-none"
        >
          {bubble && (
            <div className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-xl bg-zinc-900 text-white text-[11px] font-medium shadow-lg pointer-events-none">
              {bubble}
            </div>
          )}
          <div ref={containerRef} className="w-full h-full" />
        </div>
      )}
    </>
  );
}