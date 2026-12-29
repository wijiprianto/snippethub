'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

type MascotMood = 'SMILE' | 'LOOK_CURSOR' | 'CHASE' | 'CRY' | 'ANGRY' | 'SLEEP' | 'SURPRISED';
type MascotAction = 'WALK' | 'CLIMB' | 'SIT' | 'SLEEP' | 'CHASE_CURSOR' | 'DRAG' | 'FALL';

const SPEECH_LINES: Record<MascotMood, string[]> = {
  SMILE: ['Halo! Ngoding apa hari ini?', 'Tekan Ctrl+K buat cari cepat!', 'Kode rapi = hidup tenang </>'],
  LOOK_CURSOR: ['Eh, ada kursor lewat~', 'Lagi ngapain di situ?'],
  CHASE: ['Sini kursor! Kutangkap!', 'Jangan kabur woy!'],
  CRY: ['Huhu kursornya kabur...', 'Jahat banget dijatuhin... T_T'],
  ANGRY: ['Hmph! Jangan diklik-klik terus!', 'Awas ya! Lagi fokus nih!'],
  SLEEP: ['Zzz... ngantuk...', 'Zzz...'],
  SURPRISED: ['Waaa! Jangan diangkat tinggi-tinggi!'],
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
  const actionRef = useRef<MascotAction>('WALK');
  const moodRef = useRef<MascotMood>('SMILE');
  const dirRef = useRef<1 | -1>(1);
  const surfaceElRef = useRef<Element | null>(null);
  const mouseRef = useRef({ x: 400, y: 300, active: false, lastMove: 0 });
  const stateTimerRef = useRef(0);
  const glanceTimerRef = useRef(0);
  const isGlancingRef = useRef(false);
  const clickCountRef = useRef(0);
  const clickResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragOffsetRef = useRef({ x: 0, y: 0 });

  const SIZE = 74;
  const STAND_OFFSET = 8; // kalibrasi agar sol sepatu menempel pas di garis
  const SIT_OFFSET = 16;  // kalibrasi agar posisi duduk menempel pas di garis

  const say = (mood: MascotMood, duration = 2800) => {
    const pool = SPEECH_LINES[mood];
    setBubble(pool[Math.floor(Math.random() * pool.length)]);
    setTimeout(() => setBubble(null), duration);
  };

  useEffect(() => {
    setMounted(true);
    posRef.current = { x: 120, y: window.innerHeight - SIZE + STAND_OFFSET };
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

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.45);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(2.5, 4.5, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe0f2fe, 0.65);
    fillLight.position.set(-3, 1, 3);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x34d399, 1.15);
    rimLight.position.set(-2.5, 3, -3.5);
    scene.add(rimLight);

    // Tekstur Mulut, Pipi, & Air Mata
    const mouthCanvas = document.createElement('canvas');
    mouthCanvas.width = 256;
    mouthCanvas.height = 128;
    const mCtx = mouthCanvas.getContext('2d')!;
    const mouthTexture = new THREE.CanvasTexture(mouthCanvas);
    mouthTexture.colorSpace = THREE.SRGBColorSpace;

    const drawMouthAndBlush = (mood: MascotMood, tearY: number) => {
      mCtx.clearRect(0, 0, 256, 128);

      mCtx.fillStyle = mood === 'ANGRY' ? 'rgba(239, 68, 68, 0.5)' : 'rgba(248, 113, 113, 0.36)';
      mCtx.beginPath();
      mCtx.ellipse(54, 52, 24, 13, 0, 0, Math.PI * 2);
      mCtx.ellipse(202, 52, 24, 13, 0, 0, Math.PI * 2);
      mCtx.fill();

      if (mood === 'CRY') {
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
      if (mood === 'SMILE' || mood === 'CHASE' || mood === 'LOOK_CURSOR') {
        mCtx.arc(128, 56, 20, 0.08 * Math.PI, 0.92 * Math.PI);
        mCtx.closePath();
        mCtx.fillStyle = '#E15B64';
        mCtx.fill();
        mCtx.stroke();
      } else if (mood === 'CRY') {
        mCtx.arc(128, 84, 18, 1.15 * Math.PI, 1.85 * Math.PI);
        mCtx.stroke();
      } else if (mood === 'ANGRY') {
        mCtx.moveTo(106, 72);
        mCtx.lineTo(120, 62);
        mCtx.lineTo(136, 72);
        mCtx.lineTo(150, 62);
        mCtx.stroke();
      } else if (mood === 'SURPRISED') {
        mCtx.arc(128, 68, 11, 0, Math.PI * 2);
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

    // Tekstur simbol </> untuk dada hoodie
    const chestCanvas = document.createElement('canvas');
    chestCanvas.width = 256;
    chestCanvas.height = 128;
    const cCtx = chestCanvas.getContext('2d')!;
    cCtx.clearRect(0, 0, 256, 128);
    cCtx.strokeStyle = '#4ADE80';
    cCtx.shadowColor = '#10B981';
    cCtx.shadowBlur = 14;
    cCtx.lineWidth = 14;
    cCtx.lineCap = 'round';
    cCtx.lineJoin = 'round';
    cCtx.beginPath();
    cCtx.moveTo(82, 34);
    cCtx.lineTo(44, 64);
    cCtx.lineTo(82, 94);
    cCtx.stroke();
    cCtx.beginPath();
    cCtx.moveTo(142, 28);
    cCtx.lineTo(114, 100);
    cCtx.stroke();
    cCtx.beginPath();
    cCtx.moveTo(174, 34);
    cCtx.lineTo(212, 64);
    cCtx.lineTo(174, 94);
    cCtx.stroke();
    const chestTexture = new THREE.CanvasTexture(chestCanvas);
    chestTexture.colorSpace = THREE.SRGBColorSpace;

    // Material 3D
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

    // Bayangan Kontak 3D tepat di bawah telapak sepatu
    const contactShadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.46, 24),
      new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.24, depthWrite: false })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.scale.set(1.15, 0.55, 1);
    contactShadow.position.set(0, -0.92, 0.04);
    root.add(contactShadow);

    // 1. Kepala Chibi 3D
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
    leftBrow.position.set(-0.2, 0.15, 0.70);

    const rightBrow = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.11, 6, 10), browMat);
    rightBrow.rotation.z = Math.PI / 2;
    rightBrow.position.set(0.2, 0.15, 0.70);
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

    const bandGlow = new THREE.Mesh(new THREE.TorusGeometry(0.745, 0.018, 8, 32, Math.PI), emeraldMat);
    bandGlow.position.set(0, 0.03, -0.03);
    headGroup.add(bandGlow);

    [-0.71, 0.71].forEach((sideX) => {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.13, 24), darkNavyMat);
      cup.rotation.z = Math.PI / 2;
      cup.position.set(sideX, -0.02, -0.03);
      headGroup.add(cup);

      const glowRing = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.022, 10, 24), emeraldMat);
      glowRing.rotation.y = Math.PI / 2;
      glowRing.position.set(sideX + (sideX > 0 ? 0.068 : -0.068), -0.02, -0.03);
      headGroup.add(glowRing);
    });

    const angerMark = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.13, 0),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.85 })
    );
    angerMark.position.set(0.46, 0.65, 0.25);
    angerMark.visible = false;
    headGroup.add(angerMark);

    // 2. Badan Hoodie + Logo </> + Tas Punggung Belakang
    const bodyGroup = new THREE.Group();
    bodyGroup.position.set(0, -0.24, 0);
    root.add(bodyGroup);

    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.41, 0.32, 14, 24), navyMat);
    torso.scale.set(1.06, 1, 0.92);
    bodyGroup.add(torso);

    const cordL = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.22, 8), emeraldMat);
    cordL.position.set(-0.13, 0.22, 0.38);
    const cordR = cordL.clone();
    cordR.position.x = 0.13;
    bodyGroup.add(cordL, cordR);

    const chestLogo = new THREE.Mesh(
      new THREE.PlaneGeometry(0.44, 0.22),
      new THREE.MeshBasicMaterial({ map: chestTexture, transparent: true, depthWrite: false })
    );
    chestLogo.position.set(0, 0.02, 0.395);
    bodyGroup.add(chestLogo);

    const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.42, 0.18), darkNavyMat);
    backpack.position.set(0, 0.02, -0.4);
    const packStripe = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 0.03), emeraldMat);
    packStripe.position.set(0, 0.08, -0.495);
    bodyGroup.add(backpack, packStripe);

    // 3. Tangan & Kaki Bersendi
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

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true, lastMove: performance.now() };
    };
    window.addEventListener('mousemove', onMouseMove);

    // Validasi garis pijakan nyata (harus ada border/garis lantai elemen di bawah kakinya)
    const getLiveSurfaceLine = (el: Element | null, centerX: number): SurfaceLine | null => {
      if (!el || !document.body.contains(el)) return null;
      const rect = el.getBoundingClientRect();
      if (rect.width < 56 || rect.height < 20) return null;
      if (rect.top < 56 || rect.top > window.innerHeight - 16) return null;
      if (centerX < rect.left + 8 || centerX > rect.right - 8) return null;
      return { el, top: rect.top, left: rect.left, right: rect.right };
    };

    const findPerchTarget = (x: number, y: number, mode: 'climb' | 'land'): SurfaceLine | null => {
      // Hanya pilih elemen yang benar-benar memiliki garis batas atas (card, header, nav, aside, button, border)
      const els = Array.from(
        document.querySelectorAll('article, aside, header, nav, .card-hover-smooth, [class*="border"], button, [data-mascot-perch]')
      );
      const centerX = x + SIZE / 2;
      const footY = y + SIZE - STAND_OFFSET;
      let best: { line: SurfaceLine; dist: number } | null = null;

      for (const el of els) {
        if (el.closest('[data-mascot-ui]')) continue;
        const rect = el.getBoundingClientRect();
        if (rect.width < 68 || rect.height < 24) continue;
        if (rect.top < 56 || rect.top > window.innerHeight - 24) continue;

        const style = window.getComputedStyle(el);
        const hasVisibleLine =
          parseFloat(style.borderTopWidth) > 0 ||
          parseFloat(style.borderBottomWidth) > 0 ||
          (style.backgroundColor !== 'rgba(0, 0, 0, 0)' && style.backgroundColor !== 'transparent');
        if (!hasVisibleLine) continue;

        if (mode === 'land') {
          if (centerX >= rect.left + 10 && centerX <= rect.right - 10 && rect.top >= footY - 14) {
            const dist = rect.top - footY;
            if (!best || dist < best.dist) {
              best = { line: { el, top: rect.top, left: rect.left, right: rect.right }, dist };
            }
          }
        } else {
          const dist = Math.min(Math.abs(centerX - rect.left), Math.abs(centerX - rect.right));
          if (dist < 115 && (!best || dist < best.dist)) {
            best = { line: { el, top: rect.top, left: rect.left, right: rect.right }, dist };
          }
        }
      }
      return best ? best.line : null;
    };

    // Loop Animasi & AI 3D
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
      glanceTimerRef.current += dt;

      const maxX = window.innerWidth - SIZE - 6;
      const floorY = window.innerHeight - SIZE + STAND_OFFSET;
      let { x, y } = posRef.current;
      const act = actionRef.current;
      const centerX = x + SIZE / 2;

      const blink = Math.sin(clock * 1.35) > 0.985;
      tearOffset += dt * 65;

      // Sesekali saja melirik kursor (tidak terus-menerus menatap kursor)
      if (!isGlancingRef.current && glanceTimerRef.current > 5.5 + Math.random() * 4) {
        if (mouseRef.current.active && now - mouseRef.current.lastMove < 2500) {
          isGlancingRef.current = true;
          glanceTimerRef.current = 0;
        }
      } else if (isGlancingRef.current && glanceTimerRef.current > 1.8) {
        isGlancingRef.current = false;
        glanceTimerRef.current = 0;
      }

      const centerY = y + SIZE * 0.42;
      const dxCursor = mouseRef.current.x - centerX;
      const dyCursor = mouseRef.current.y - centerY;
      const distCursor = Math.hypot(dxCursor, dyCursor) || 1;

      const shouldTrackCursor =
        act === 'CHASE_CURSOR' || isGlancingRef.current || moodRef.current === 'LOOK_CURSOR';

      const targetLookX = shouldTrackCursor ? Math.max(-1, Math.min(1, dxCursor / 220)) : 0;
      const targetLookY = shouldTrackCursor ? Math.max(-1, Math.min(1, dyCursor / 220)) : 0;
      smoothLookX += (targetLookX - smoothLookX) * 0.12;
      smoothLookY += (targetLookY - smoothLookY) * 0.12;

      // Sinkronkan pijakan garis secara real-time (mengikuti scroll/layout shift)
      const activeSurf = getLiveSurfaceLine(surfaceElRef.current, centerX);
      if (surfaceElRef.current && !activeSurf && act !== 'CLIMB' && act !== 'DRAG') {
        // Garis lantai di bawahnya hilang / ter-scroll / kaki sudah melewati ujung garis -> langsung jatuh!
        surfaceElRef.current = null;
        actionRef.current = 'FALL';
        stateTimerRef.current = 0;
      }

      if (act === 'WALK') {
        x += dirRef.current * 54 * dt;

        if (
          !activeSurf &&
          mouseRef.current.active &&
          now - mouseRef.current.lastMove < 900 &&
          distCursor < 220 &&
          distCursor > 60 &&
          stateTimerRef.current > 4.5 &&
          Math.random() < 0.012
        ) {
          actionRef.current = 'CHASE_CURSOR';
          moodRef.current = 'CHASE';
          stateTimerRef.current = 0;
          say('CHASE', 2200);
        } else if (activeSurf) {
          // Napak pas di atas garis elemen
          y = activeSurf.top - SIZE + STAND_OFFSET;
          if (x + SIZE / 2 <= activeSurf.left + 12) {
            x = activeSurf.left + 12 - SIZE / 2;
            dirRef.current = 1;
          } else if (x + SIZE / 2 >= activeSurf.right - 12) {
            x = activeSurf.right - 12 - SIZE / 2;
            dirRef.current = -1;
          }
          if (stateTimerRef.current > 3.5 && Math.random() < 0.025) {
            actionRef.current = 'SIT';
            moodRef.current = 'SMILE';
            stateTimerRef.current = 0;
          }
        } else {
          // Napak pas di garis dasar layar
          y = floorY;
          if (x <= 6) {
            x = 6;
            dirRef.current = 1;
          } else if (x >= maxX) {
            x = maxX;
            dirRef.current = -1;
          }

          if (stateTimerRef.current > 3.8 && Math.random() < 0.02) {
            const target = findPerchTarget(x, y, 'climb');
            if (target) {
              surfaceElRef.current = target.el;
              x =
                Math.abs(centerX - target.left) < Math.abs(centerX - target.right)
                  ? target.left + 14 - SIZE / 2
                  : target.right - 14 - SIZE / 2;
              x = Math.max(4, Math.min(maxX, x));
              actionRef.current = 'CLIMB';
              moodRef.current = 'SMILE';
              stateTimerRef.current = 0;
            }
          }
        }
      } else if (act === 'CHASE_CURSOR') {
        const targetX = Math.max(8, Math.min(maxX, mouseRef.current.x - SIZE / 2));
        const diff = targetX - x;
        dirRef.current = diff >= 0 ? 1 : -1;
        x += dirRef.current * 140 * dt;
        y = floorY - Math.abs(Math.sin(clock * 14)) * 10;

        if (Math.abs(diff) < 28 && Math.abs(mouseRef.current.y - centerY) < 65) {
          actionRef.current = 'SIT';
          moodRef.current = 'SMILE';
          y = floorY + (SIT_OFFSET - STAND_OFFSET);
          stateTimerRef.current = 0;
          say('SMILE', 2400);
        } else if (stateTimerRef.current > 3.2) {
          actionRef.current = 'SIT';
          moodRef.current = 'CRY';
          y = floorY + (SIT_OFFSET - STAND_OFFSET);
          stateTimerRef.current = 0;
          say('CRY', 2800);
        }
      } else if (act === 'CLIMB') {
        const surfRect = surfaceElRef.current?.getBoundingClientRect();
        if (!surfRect || surfRect.top < 56 || surfRect.top > window.innerHeight - 20) {
          surfaceElRef.current = null;
          actionRef.current = 'FALL';
        } else {
          const targetY = surfRect.top - SIZE + STAND_OFFSET;
          y -= 76 * dt;
          if (y <= targetY) {
            y = surfRect.top - SIZE + SIT_OFFSET;
            x = Math.max(surfRect.left + 12 - SIZE / 2, Math.min(surfRect.right - 12 - SIZE / 2, x));
            actionRef.current = 'SIT';
            moodRef.current = 'SMILE';
            stateTimerRef.current = 0;
            if (Math.random() < 0.6) say('SMILE', 2600);
          }
        }
      } else if (act === 'SIT') {
        // Kunci posisi duduk tepat di atas garis lantai/kolom (anti-melayang!)
        if (activeSurf) {
          y = activeSurf.top - SIZE + SIT_OFFSET;
        } else {
          y = floorY + (SIT_OFFSET - STAND_OFFSET);
        }

        if ((moodRef.current === 'CRY' || moodRef.current === 'ANGRY') && stateTimerRef.current > 3.5) {
          moodRef.current = 'SMILE';
        }
        if (stateTimerRef.current > 6.0) {
          if (Math.random() < 0.45) {
            actionRef.current = 'SLEEP';
            moodRef.current = 'SLEEP';
            stateTimerRef.current = 0;
            say('SLEEP', 2400);
          } else {
            actionRef.current = 'WALK';
            moodRef.current = 'SMILE';
            stateTimerRef.current = 0;
          }
        }
      } else if (act === 'SLEEP') {
        // Pastikan hanya tidur saat benar-benar menempel di garis lantai/kolom
        if (activeSurf) {
          y = activeSurf.top - SIZE + SIT_OFFSET + 1;
        } else {
          y = floorY + (SIT_OFFSET - STAND_OFFSET) + 1;
        }

        if (stateTimerRef.current > 8.0) {
          actionRef.current = 'WALK';
          moodRef.current = 'SMILE';
          stateTimerRef.current = 0;
        }
      } else if (act === 'FALL') {
        y += 380 * dt;
        const landed = findPerchTarget(x, y, 'land');
        if (landed && y + SIZE - STAND_OFFSET >= landed.top) {
          y = landed.top - SIZE + SIT_OFFSET;
          surfaceElRef.current = landed.el;
          actionRef.current = 'SIT';
          moodRef.current = 'SMILE';
          stateTimerRef.current = 0;
        } else if (y >= floorY) {
          y = floorY + (SIT_OFFSET - STAND_OFFSET);
          surfaceElRef.current = null;
          actionRef.current = 'SIT';
          moodRef.current = 'CRY';
          stateTimerRef.current = 0;
          say('CRY', 2600);
        }
      }

      const mood = moodRef.current;

      if (mood === 'CRY' || mood !== lastMood) {
        drawMouthAndBlush(mood, tearOffset);
        lastMood = mood;
      }

      if (mood === 'ANGRY') {
        leftBrow.rotation.z = Math.PI / 2 - 0.38;
        rightBrow.rotation.z = Math.PI / 2 + 0.38;
        leftBrow.position.y = 0.13;
        rightBrow.position.y = 0.13;
      } else if (mood === 'CRY') {
        leftBrow.rotation.z = Math.PI / 2 + 0.32;
        rightBrow.rotation.z = Math.PI / 2 - 0.32;
        leftBrow.position.y = 0.15;
        rightBrow.position.y = 0.15;
      } else {
        leftBrow.rotation.z = Math.PI / 2 + 0.08;
        rightBrow.rotation.z = Math.PI / 2 - 0.08;
        leftBrow.position.y = 0.16;
        rightBrow.position.y = 0.16;
      }

      const isEyeClosed = mood === 'SLEEP' || blink;
      [leftEye, rightEye].forEach((eye) => {
        eye.eyeball.visible = !isEyeClosed;
        eye.pupilGroup.visible = !isEyeClosed;
        eye.eyelid.visible = isEyeClosed;
        eye.pupilGroup.position.x = smoothLookX * 0.03;
        eye.pupilGroup.position.y = -smoothLookY * 0.025;
      });

      angerMark.visible = mood === 'ANGRY';
      if (angerMark.visible) {
        angerMark.rotation.y += dt * 5;
        angerMark.scale.setScalar(1 + Math.sin(clock * 12) * 0.15);
      }

      // Rotasi tubuh alami (fokus ke arah aktivitas sendiri, sesekali saja melirik kursor)
      let targetRotY = 0;
      if (act === 'CLIMB') {
        targetRotY = Math.PI;
      } else if (act === 'WALK' || act === 'CHASE_CURSOR') {
        targetRotY = dirRef.current * 0.56;
      } else if (shouldTrackCursor) {
        targetRotY = smoothLookX * 0.35;
      } else {
        targetRotY = Math.sin(clock * 0.8) * 0.12;
      }
      root.rotation.y += (targetRotY - root.rotation.y) * 0.14;

      if (act === 'CLIMB') {
        headGroup.rotation.y = 0;
        headGroup.rotation.x = -0.28;
      } else if (act === 'SLEEP') {
        headGroup.rotation.y = 0.1;
        headGroup.rotation.x = 0.28;
        headGroup.rotation.z = 0.22;
      } else if (shouldTrackCursor) {
        headGroup.rotation.y += (smoothLookX * 0.45 - headGroup.rotation.y) * 0.18;
        headGroup.rotation.x += (smoothLookY * 0.32 - headGroup.rotation.x) * 0.18;
        headGroup.rotation.z = Math.sin(clock * 2.2) * 0.04;
      } else {
        headGroup.rotation.y += (Math.sin(clock * 0.9) * 0.14 - headGroup.rotation.y) * 0.12;
        headGroup.rotation.x += (0.04 - headGroup.rotation.x) * 0.12;
        headGroup.rotation.z = Math.sin(clock * 2.0) * 0.04;
      }

      if (act === 'WALK' || act === 'CHASE_CURSOR') {
        const freq = act === 'CHASE_CURSOR' ? 16 : 9;
        const swing = Math.sin(clock * freq) * 0.65;
        leftLeg.rotation.x = swing;
        rightLeg.rotation.x = -swing;
        leftArm.rotation.x = -swing * 0.8;
        rightArm.rotation.x = swing * 0.8;
        leftArm.rotation.z = -0.18;
        rightArm.rotation.z = 0.18;
        bodyGroup.position.y = -0.24 + Math.abs(Math.sin(clock * freq)) * 0.04;
      } else if (act === 'CLIMB') {
        const climbSwing = Math.sin(clock * 11) * 0.75;
        leftArm.rotation.x = -2.3 + climbSwing * 0.5;
        rightArm.rotation.x = -2.3 - climbSwing * 0.5;
        leftLeg.rotation.x = -climbSwing * 0.6;
        rightLeg.rotation.x = climbSwing * 0.6;
      } else if (act === 'SIT' || act === 'SLEEP') {
        leftLeg.rotation.x = -1.25 + Math.sin(clock * 2.5) * 0.14;
        rightLeg.rotation.x = -1.25 - Math.sin(clock * 2.5) * 0.14;
        leftArm.rotation.x = mood === 'ANGRY' ? -0.45 : -0.15;
        rightArm.rotation.x = mood === 'ANGRY' ? -0.45 : -0.15;
        leftArm.rotation.z = -0.26;
        rightArm.rotation.z = 0.26;
        bodyGroup.position.y = -0.29 + Math.sin(clock * 2.2) * 0.02;
      } else if (act === 'DRAG' || act === 'FALL') {
        leftArm.rotation.x = -2.5;
        rightArm.rotation.x = -2.5;
        leftLeg.rotation.x = Math.sin(clock * 18) * 0.5;
        rightLeg.rotation.x = -Math.sin(clock * 18) * 0.5;
      }

      // Bayangan pijak selalu tampil saat menempel di garis lantai maupun garis kolom!
      contactShadow.visible =
        act === 'WALK' || act === 'CHASE_CURSOR' || act === 'SIT' || act === 'SLEEP';
      if (contactShadow.visible) {
        const bounceScale = act === 'WALK' ? 1 - Math.abs(Math.sin(clock * 9)) * 0.14 : 1;
        contactShadow.scale.set(1.15 * bounceScale, 0.55 * bounceScale, 1);
      }

      drawMouthAndBlush(mood, tearOffset);

      posRef.current = { x, y };
      if (mountEl.parentElement) {
        mountEl.parentElement.style.transform = ['translate3d(', x, 'px, ', y, 'px, 0)'].join('');
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      renderer.dispose();
    };
  }, [mounted, visible]);

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();

    clickCountRef.current += 1;
    if (clickResetTimerRef.current) clearTimeout(clickResetTimerRef.current);
    clickResetTimerRef.current = setTimeout(() => {
      clickCountRef.current = 0;
    }, 1500);

    if (clickCountRef.current >= 3) {
      moodRef.current = 'ANGRY';
      actionRef.current = 'SIT';
      stateTimerRef.current = 0;
      say('ANGRY', 3000);
      return;
    }

    actionRef.current = 'DRAG';
    moodRef.current = 'SURPRISED';
    surfaceElRef.current = null;
    dragOffsetRef.current = {
      x: e.clientX - posRef.current.x,
      y: e.clientY - posRef.current.y,
    };

    const onMove = (ev: PointerEvent) => {
      const nx = Math.max(0, Math.min(window.innerWidth - SIZE, ev.clientX - dragOffsetRef.current.x));
      const ny = Math.max(40, Math.min(window.innerHeight - SIZE, ev.clientY - dragOffsetRef.current.y));
      posRef.current = { x: nx, y: ny };
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      actionRef.current = 'FALL';
      stateTimerRef.current = 0;
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  if (!mounted) return null;

  const badgeDotClass = visible ? 'w-2 h-2 rounded-full bg-emerald-500 animate-pulse' : 'w-2 h-2 rounded-full bg-zinc-300';
  const initialTransform = ['translate3d(', posRef.current.x, 'px, ', posRef.current.y, 'px, 0)'].join('');

  return (
    <>
      <button
        type="button"
        data-mascot-ui="true"
        onClick={() => setVisible((v) => !v)}
        title={visible ? 'Sembunyikan Maskot 3D' : 'Munculkan Maskot 3D'}
        className="fixed bottom-3 left-3 z-50 h-7 px-2.5 rounded-full bg-white/90 hover:bg-white border border-zinc-200 shadow-xs text-[11px] font-medium text-zinc-600 hover:text-zinc-950 inline-flex items-center gap-1.5 backdrop-blur cursor-pointer"
      >
        <span className={badgeDotClass} />
        <span>{visible ? '3D Pet: On' : '3D Pet: Off'}</span>
      </button>

      {visible && (
        <div
          data-mascot-ui="true"
          onPointerDown={handlePointerDown}
          style={{
            transform: initialTransform,
            width: SIZE,
            height: SIZE,
          }}
          className="fixed top-0 left-0 z-50 select-none cursor-grab active:cursor-grabbing touch-none"
        >
          {bubble && (
            <div className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-xl bg-zinc-900 text-white text-[11px] font-medium shadow-lg pointer-events-none animate-bounce">
              {bubble}
            </div>
          )}
          <div ref={containerRef} className="w-full h-full" />
        </div>
      )}
    </>
  );
}
