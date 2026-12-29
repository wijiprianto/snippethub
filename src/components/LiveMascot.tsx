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

type MascotAction =
  | 'WALK'
  | 'CLIMB'
  | 'SIT'
  | 'SLEEP'
  | 'TINKER_ICON'
  | 'DRAG'
  | 'FALL'
  | 'RECOVER_PAIN';

const SPEECH_LINES: Record<MascotMood, string[]> = {
  SMILE: ['Halo! Ngoding apa hari ini?', 'Semangat ngodingnya </>'],
  CURIOUS: ['Eh, tombol apa nih? Kepo...', 'Wah, isinya apaan tuh?', 'Hmm menarik juga...'],
  PLAYFUL: ['Hehe ikonnya copot gak ya~', 'Yeeey main!', 'Bosen ah, iseng dikit ah~'],
  MATURE: ['Istirahat sebentar, jangan lupa minum.', 'Kode bersih bikin maintenance damai.', 'Pelan-pelan aja, yang penting kelar.'],
  CRY: ['Huhu sakit tau dijatuhin... T_T', 'Jahaaat... hiks...'],
  ANGRY: ['Hmph! Jangan ganggu orang lagi fokus!', 'Berisik ah! Klik-klik mulu!'],
  PAIN: ['Aduh!! Kepala benjol...', 'Ouch! Tinggi banget jatuhnya >_<'],
  SLEEP: ['Zzz... kamu diem aja, ikut tidur ah...', 'Zzz... ngantuk...'],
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
  const actionRef = useRef<MascotAction>('SIT');
  const moodRef = useRef<MascotMood>('SMILE');
  const dirRef = useRef<1 | -1>(1);
  const surfaceElRef = useRef<Element | null>(null);
  const tinkerIconRef = useRef<HTMLElement | null>(null);
  const fallStartYRef = useRef<number>(0);

  const userLastActiveRef = useRef<number>(Date.now());
  const mouseRef = useRef({ x: 400, y: 300, active: false, lastMove: 0 });
  const stateTimerRef = useRef(0);
  const moodTimerRef = useRef(0);
  const cursorMoodLockRef = useRef(0);
  const glanceTimerRef = useRef(0);
  const isGlancingRef = useRef(false);
  const clickCountRef = useRef(0);
  const clickResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragOffsetRef = useRef({ x: 0, y: 0 });

  const SIZE = 74;
  const STAND_OFFSET = 8;
  const SIT_OFFSET = 16;

  const rollRandomMood = (withBubble = false) => {
    const pool: MascotMood[] = ['SMILE', 'CURIOUS', 'PLAYFUL', 'MATURE', 'CRY', 'ANGRY'];
    const next = pool[Math.floor(Math.random() * pool.length)];
    moodRef.current = next;
    if (withBubble && Math.random() < 0.55) say(next, 2400);
  };

  const say = (mood: MascotMood, duration = 2800) => {
    const pool = SPEECH_LINES[mood];
    setBubble(pool[Math.floor(Math.random() * pool.length)]);
    setTimeout(() => setBubble(null), duration);
  };

  // Helper mencari elemen bergaris nyata (button, navbar, card, dll) di seluruh viewport termasuk navbar atas
  const scanAllSurfaceLines = (): SurfaceLine[] => {
    const els = Array.from(
      document.querySelectorAll('button, nav, header, article, aside, .card-hover-smooth, [class*="border"], [data-mascot-perch]')
    );
    const lines: SurfaceLine[] = [];

    for (const el of els) {
      if (el.closest('[data-mascot-ui]') || el.closest('footer')) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width < 58 || rect.height < 20) continue;
      if (rect.top < 2 || rect.top > window.innerHeight - 20) continue;

      const style = window.getComputedStyle(el);
      const hasVisibleEdge =
        parseFloat(style.borderTopWidth) > 0 ||
        parseFloat(style.borderBottomWidth) > 0 ||
        (style.backgroundColor !== 'rgba(0, 0, 0, 0)' && style.backgroundColor !== 'transparent');
      if (!hasVisibleEdge) continue;

      lines.push({ el, top: rect.top, left: rect.left, right: rect.right });
    }
    return lines;
  };

  useEffect(() => {
    setMounted(true);

    // Spawn acak di mana saja (bisa langsung di atas button, navbar, kartu, atau lantai bawah!)
    const timer = setTimeout(() => {
      const candidates = scanAllSurfaceLines();
      if (candidates.length > 0 && Math.random() < 0.82) {
        const chosen = candidates[Math.floor(Math.random() * candidates.length)];
        surfaceElRef.current = chosen.el;
        const spawnX = chosen.left + (chosen.right - chosen.left) * (0.25 + Math.random() * 0.5) - SIZE / 2;
        posRef.current = {
          x: Math.max(4, Math.min(window.innerWidth - SIZE - 4, spawnX)),
          y: chosen.top - SIZE + SIT_OFFSET,
        };
        actionRef.current = 'SIT';
        const initialMoods: MascotMood[] = ['CURIOUS', 'SMILE', 'MATURE', 'PLAYFUL'];
        const pickedMood = initialMoods[Math.floor(Math.random() * initialMoods.length)];
        moodRef.current = pickedMood;
        say(pickedMood, 3000);
      } else {
        surfaceElRef.current = null;
        posRef.current = { x: 120, y: window.innerHeight - SIZE + STAND_OFFSET };
        actionRef.current = 'WALK';
        moodRef.current = 'SMILE';
      }
    }, 180);

    return () => clearTimeout(timer);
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

    // Tekstur Mulut, Pipi, Air Mata, & Ekspresi Kesakitan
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
          ? 'rgba(239, 68, 68, 0.55)'
          : 'rgba(248, 113, 113, 0.36)';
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
        // Senyum tipis kalem dewasa
        mCtx.arc(128, 58, 16, 0.18 * Math.PI, 0.82 * Math.PI);
        mCtx.stroke();
      } else if (mood === 'CURIOUS') {
        // Mulut 'o' kecil penasaran
        mCtx.arc(128, 66, 9, 0, Math.PI * 2);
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

    // Bayangan Kontak 3D di bawah telapak sepatu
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
    leftBrow.position.set(-0.2, 0.15, 0.7);

    const rightBrow = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.11, 6, 10), browMat);
    rightBrow.rotation.z = Math.PI / 2;
    rightBrow.position.set(0.2, 0.15, 0.7);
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

    // Simbol Marah / Benjol Kesakitan
    const statusMark = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.13, 0),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.85 })
    );
    statusMark.position.set(0.46, 0.65, 0.25);
    statusMark.visible = false;
    headGroup.add(statusMark);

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

    // Deteksi Aktivitas Pengguna (jika pengguna diam -> maskot menguap & tertidur)
    const registerUserActivity = (e?: Event) => {
      userLastActiveRef.current = Date.now();
      if (e && e.type === 'mousemove') {
        const me = e as MouseEvent;
        mouseRef.current = { x: me.clientX, y: me.clientY, active: true, lastMove: performance.now() };
      }
      // Jika sedang tidur dan pengguna kembali bergerak/mengetik/scroll, dia bangun!
      if (actionRef.current === 'SLEEP' && stateTimerRef.current > 2.5) {
        actionRef.current = 'SIT';
        // mood tetap acak
        stateTimerRef.current = 0;
        say('CURIOUS', 2200);
      }
    };

    window.addEventListener('mousemove', registerUserActivity);
    window.addEventListener('keydown', registerUserActivity);
    window.addEventListener('scroll', registerUserActivity, { passive: true });
    window.addEventListener('click', registerUserActivity);

    // Cek garis pijakan tempat dia berada sekarang (tetap di garis itu walau tertutup footer!)
    const getLiveSurfaceLine = (el: Element | null, centerX: number): SurfaceLine | null => {
      if (!el || !document.body.contains(el)) return null;
      const rect = el.getBoundingClientRect();
      if (rect.width < 48 || rect.height < 16) return null;
      if (centerX < rect.left + 6 || centerX > rect.right - 6) return null;
      return { el, top: rect.top, left: rect.left, right: rect.right };
    };

    const findPerchTarget = (x: number, y: number, mode: 'climb' | 'land'): SurfaceLine | null => {
      const lines = scanAllSurfaceLines();
      const centerX = x + SIZE / 2;
      const footY = y + SIZE - STAND_OFFSET;
      let best: { line: SurfaceLine; dist: number } | null = null;

      for (const line of lines) {
        if (mode === 'land') {
          if (centerX >= line.left + 8 && centerX <= line.right - 8 && line.top >= footY - 12) {
            const dist = line.top - footY;
            if (!best || dist < best.dist) best = { line, dist };
          }
        } else {
          // Bisa memanjat ke garis mana saja (termasuk navbar di atas!)
          const dist = Math.hypot(centerX - (line.left + line.right) / 2, footY - line.top);
          if (dist < 240 && (!best || dist < best.dist)) {
            best = { line, dist };
          }
        }
      }
      return best ? best.line : null;
    };

    // Cari ikon (SVG) di dekat posisi maskot untuk diisengi/dicopot
    const findNearbyIcon = (centerX: number, centerY: number): HTMLElement | null => {
      const icons = Array.from(document.querySelectorAll('button svg, nav svg, header svg, a svg'));
      let best: { el: HTMLElement; dist: number } | null = null;
      for (const svg of icons) {
        if (svg.closest('[data-mascot-ui]') || svg.closest('footer')) continue;
        const rect = svg.getBoundingClientRect();
        if (rect.width < 10 || rect.height < 10 || rect.top < 0 || rect.top > window.innerHeight) continue;
        const dist = Math.hypot(centerX - (rect.left + rect.width / 2), centerY - (rect.top + rect.height / 2));
        if (dist < 85 && (!best || dist < best.dist)) {
          best = { el: svg as unknown as HTMLElement, dist };
        }
      }
      return best ? best.el : null;
    };

    // Pilih sifat/perilaku manusiawi secara alami
    const pickNextHumanBehavior = (centerX: number, centerY: number, hasSurface: boolean) => {
      const roll = Math.random();
      if (roll < 0.24) {
        // Kepo mengamati sekitar
        actionRef.current = 'SIT';
        // mood tetap acak
        say('CURIOUS', 2600);
      } else if (roll < 0.44) {
        // Mode kekanak-kanakan / iseng nyopot ikon!
        const nearbySvg = findNearbyIcon(centerX, centerY);
        if (nearbySvg) {
          tinkerIconRef.current = nearbySvg;
          actionRef.current = 'TINKER_ICON';
          // mood tetap acak
          say('PLAYFUL', 2800);
        } else {
          actionRef.current = 'WALK';
          // mood tetap acak
          say('PLAYFUL', 2400);
        }
      } else if (roll < 0.64) {
        // Mode dewasa kalem
        actionRef.current = 'SIT';
        // mood tetap acak
        say('MATURE', 3200);
      } else if (roll < 0.88) {
        // Jalan-jalan eksplorasi atau panjat ke garis lain (navbar / button / card)
        if (Math.random() < 0.45) {
          const nextLine = findPerchTarget(posRef.current.x, posRef.current.y, 'climb');
          if (nextLine && nextLine.el !== surfaceElRef.current) {
            surfaceElRef.current = nextLine.el;
            actionRef.current = 'CLIMB';
            // mood tetap acak
            return;
          }
        }
        actionRef.current = 'WALK';
        moodRef.current = 'SMILE';
      } else {
        // Tiba-tiba spontan pindah/muncul di tombol atau garis lain seperti manusia aktif!
        const lines = scanAllSurfaceLines();
        if (lines.length > 0 && hasSurface) {
          const jumpTo = lines[Math.floor(Math.random() * lines.length)];
          surfaceElRef.current = jumpTo.el;
          posRef.current.x = Math.max(
            4,
            Math.min(window.innerWidth - SIZE - 4, jumpTo.left + (jumpTo.right - jumpTo.left) * 0.4 - SIZE / 2)
          );
          posRef.current.y = jumpTo.top - SIZE + SIT_OFFSET;
          actionRef.current = 'SIT';
          // mood tetap acak
          say('CURIOUS', 2400);
        } else {
          actionRef.current = 'WALK';
          moodRef.current = 'SMILE';
        }
      }
      stateTimerRef.current = 0;
    };

    // Loop Animasi & AI Manusiawi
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
      moodTimerRef.current += dt;
      if (cursorMoodLockRef.current > 0) {
        cursorMoodLockRef.current = Math.max(0, cursorMoodLockRef.current - dt);
      } else if (actionRef.current !== 'SLEEP' && moodTimerRef.current > 3.2 + Math.random() * 4.5) {
        rollRandomMood(true);
        moodTimerRef.current = 0;
      }
      glanceTimerRef.current += dt;

      const maxX = window.innerWidth - SIZE - 6;
      const floorY = window.innerHeight - SIZE + STAND_OFFSET;
      let { x, y } = posRef.current;
      const act = actionRef.current;
      const centerX = x + SIZE / 2;
      const centerY = y + SIZE * 0.45;

      const blink = Math.sin(clock * 1.35) > 0.985;
      tearOffset += dt * 65;

      // 1. Cek apakah pengguna diam selama >= 12 detik -> maskot mengantuk & tidur di garis tempatnya berada!
      const userIdleMs = Date.now() - userLastActiveRef.current;
      if (
        userIdleMs > 12000 &&
        act !== 'SLEEP' &&
        act !== 'DRAG' &&
        act !== 'FALL' &&
        act !== 'CLIMB'
      ) {
        actionRef.current = 'SLEEP';
        moodRef.current = 'SLEEP';
        stateTimerRef.current = 0;
        say('SLEEP', 3000);
      }

      // 2. Melirik kursor sesekali saja saat kepo, bukan terus-terusan
      if (!isGlancingRef.current && glanceTimerRef.current > 6.5 + Math.random() * 5) {
        if (mouseRef.current.active && now - mouseRef.current.lastMove < 2000) {
          isGlancingRef.current = true;
          glanceTimerRef.current = 0;
        }
      } else if (isGlancingRef.current && glanceTimerRef.current > 1.7) {
        isGlancingRef.current = false;
        glanceTimerRef.current = 0;
      }

      const dxCursor = mouseRef.current.x - centerX;
      const dyCursor = mouseRef.current.y - centerY;
      const shouldGlance = isGlancingRef.current || moodRef.current === 'CURIOUS';
      const targetLookX = shouldGlance ? Math.max(-1, Math.min(1, dxCursor / 230)) : 0;
      const targetLookY = shouldGlance ? Math.max(-1, Math.min(1, dyCursor / 230)) : 0;
      smoothLookX += (targetLookX - smoothLookX) * 0.12;
      smoothLookY += (targetLookY - smoothLookY) * 0.12;

      // 3. Kunci pijakan pada garis elemen (tetap menempel di garis itu walau tertutup footer!)
      const activeSurf = getLiveSurfaceLine(surfaceElRef.current, centerX);
      if (surfaceElRef.current && !activeSurf && act !== 'CLIMB' && act !== 'DRAG') {
        surfaceElRef.current = null;
        fallStartYRef.current = y;
        actionRef.current = 'FALL';
        stateTimerRef.current = 0;
      }

      // Reset animasi ikon kalau selesai iseng nyopot ikon
      if (act !== 'TINKER_ICON' && tinkerIconRef.current) {
        tinkerIconRef.current.style.transform = '';
        tinkerIconRef.current = null;
      }

      if (act === 'WALK') {
        const speed = moodRef.current === 'PLAYFUL' ? 74 : moodRef.current === 'MATURE' ? 40 : 52;
        x += dirRef.current * speed * dt;

        if (activeSurf) {
          y = activeSurf.top - SIZE + STAND_OFFSET;
          if (x + SIZE / 2 <= activeSurf.left + 10) {
            x = activeSurf.left + 10 - SIZE / 2;
            dirRef.current = 1;
          } else if (x + SIZE / 2 >= activeSurf.right - 10) {
            x = activeSurf.right - 10 - SIZE / 2;
            dirRef.current = -1;
          }
        } else {
          y = floorY;
          if (x <= 6) {
            x = 6;
            dirRef.current = 1;
          } else if (x >= maxX) {
            x = maxX;
            dirRef.current = -1;
          }
        }

        if (stateTimerRef.current > 4.2 && Math.random() < 0.025) {
          pickNextHumanBehavior(centerX, centerY, Boolean(activeSurf));
        }
      } else if (act === 'CLIMB') {
        const surfRect = surfaceElRef.current?.getBoundingClientRect();
        if (!surfRect || surfRect.width < 48) {
          surfaceElRef.current = null;
          fallStartYRef.current = y;
          actionRef.current = 'FALL';
        } else {
          const targetX = Math.max(surfRect.left + 12 - SIZE / 2, Math.min(surfRect.right - 12 - SIZE / 2, x));
          x += (targetX - x) * 0.12;
          const targetY = surfRect.top - SIZE + SIT_OFFSET;
          const dy = targetY - y;
          y += Math.sign(dy) * Math.min(Math.abs(dy), 92 * dt);

          if (Math.abs(dy) < 3) {
            y = targetY;
            actionRef.current = 'SIT';
            // mood tetap acak
            stateTimerRef.current = 0;
            say('CURIOUS', 2400);
          }
        }
      } else if (act === 'TINKER_ICON') {
        // Gaya iseng mencoba mencopot/menggoyang ikon di button/navbar!
        if (activeSurf) {
          y = activeSurf.top - SIZE + STAND_OFFSET;
        }
        const iconEl = tinkerIconRef.current;
        if (iconEl && document.body.contains(iconEl)) {
          const iRect = iconEl.getBoundingClientRect();
          const targetX = iRect.left + iRect.width / 2 - SIZE / 2;
          x += (targetX - x) * 0.12;
          dirRef.current = iRect.left >= centerX ? 1 : -1;

          // Ikon ikut miring dan bergetar seolah mau copot!
          const wiggle = Math.sin(clock * 24) * 18;
          const pullY = Math.abs(Math.sin(clock * 12)) * -4;
          iconEl.style.transition = 'none';
          iconEl.style.transform = `translateY(${pullY}px) rotate(${wiggle}deg)`;
        }

        if (stateTimerRef.current > 3.6) {
          if (iconEl) iconEl.style.transform = '';
          tinkerIconRef.current = null;
          actionRef.current = 'SIT';
          moodRef.current = 'SMILE';
          stateTimerRef.current = 0;
        }
      } else if (act === 'SIT') {
        if (activeSurf) {
          y = activeSurf.top - SIZE + SIT_OFFSET;
        } else {
          y = floorY + (SIT_OFFSET - STAND_OFFSET);
        }

        if (stateTimerRef.current > 5.5 && Math.random() < 0.025) {
          pickNextHumanBehavior(centerX, centerY, Boolean(activeSurf));
        }
      } else if (act === 'RECOVER_PAIN') {
        if (activeSurf) {
          y = activeSurf.top - SIZE + SIT_OFFSET;
        } else {
          y = floorY + (SIT_OFFSET - STAND_OFFSET);
        }
        if (stateTimerRef.current > 3.2) {
          actionRef.current = 'SIT';
          moodRef.current = 'CRY';
          stateTimerRef.current = 0;
          say('CRY', 2500);
        }
      } else if (act === 'SLEEP') {
        // Tidur menempel di garis tempat dia berada (walau ikut ter-scroll ke belakang footer)
        if (activeSurf) {
          y = activeSurf.top - SIZE + SIT_OFFSET + 1;
        } else {
          y = floorY + (SIT_OFFSET - STAND_OFFSET) + 1;
        }
      } else if (act === 'FALL') {
        y += 400 * dt;
        const landed = findPerchTarget(x, y, 'land');
        const fallDist = y - fallStartYRef.current;

        if (landed && y + SIZE - STAND_OFFSET >= landed.top) {
          y = landed.top - SIZE + SIT_OFFSET;
          surfaceElRef.current = landed.el;
          if (fallDist > 150) {
            actionRef.current = 'RECOVER_PAIN';
            moodRef.current = 'PAIN';
            say('PAIN', 2800);
          } else {
            actionRef.current = 'SIT';
            moodRef.current = 'SMILE';
          }
          stateTimerRef.current = 0;
        } else if (y >= floorY) {
          y = floorY + (SIT_OFFSET - STAND_OFFSET);
          surfaceElRef.current = null;
          if (fallDist > 150) {
            actionRef.current = 'RECOVER_PAIN';
            moodRef.current = 'PAIN';
            say('PAIN', 2800);
          } else {
            actionRef.current = 'SIT';
            moodRef.current = 'CRY';
            say('CRY', 2500);
          }
          stateTimerRef.current = 0;
        }
      }

      const mood = moodRef.current;

      if (mood === 'CRY' || mood === 'PAIN' || mood !== lastMood) {
        drawMouthAndBlush(mood, tearOffset);
        lastMood = mood;
      }

      // Ekspresi alis manusiawi
      if (mood === 'ANGRY' || mood === 'PAIN') {
        leftBrow.rotation.z = Math.PI / 2 - 0.42;
        rightBrow.rotation.z = Math.PI / 2 + 0.42;
        leftBrow.position.y = 0.13;
        rightBrow.position.y = 0.13;
      } else if (mood === 'CRY') {
        leftBrow.rotation.z = Math.PI / 2 + 0.34;
        rightBrow.rotation.z = Math.PI / 2 - 0.34;
        leftBrow.position.y = 0.15;
        rightBrow.position.y = 0.15;
      } else if (mood === 'CURIOUS') {
        leftBrow.rotation.z = Math.PI / 2 + 0.22;
        rightBrow.rotation.z = Math.PI / 2 - 0.05;
        leftBrow.position.y = 0.18;
        rightBrow.position.y = 0.15;
      } else {
        leftBrow.rotation.z = Math.PI / 2 + 0.08;
        rightBrow.rotation.z = Math.PI / 2 - 0.08;
        leftBrow.position.y = 0.16;
        rightBrow.position.y = 0.16;
      }

      const isEyeClosed = mood === 'SLEEP' || mood === 'PAIN' || blink;
      [leftEye, rightEye].forEach((eye) => {
        eye.eyeball.visible = !isEyeClosed;
        eye.pupilGroup.visible = !isEyeClosed;
        eye.eyelid.visible = isEyeClosed;
        eye.pupilGroup.position.x = smoothLookX * 0.03;
        eye.pupilGroup.position.y = -smoothLookY * 0.025;
      });

      statusMark.visible = mood === 'ANGRY' || mood === 'PAIN';
      if (statusMark.visible) {
        statusMark.rotation.y += dt * 6;
        statusMark.scale.setScalar(1 + Math.sin(clock * 14) * 0.18);
      }

      // Rotasi & Bahasa Tubuh Manusiawi
      let targetRotY = 0;
      if (act === 'CLIMB') {
        targetRotY = Math.PI;
      } else if (act === 'WALK' || act === 'TINKER_ICON') {
        targetRotY = dirRef.current * 0.56;
      } else if (shouldGlance) {
        targetRotY = smoothLookX * 0.35;
      } else {
        targetRotY = Math.sin(clock * 0.7) * 0.14;
      }
      root.rotation.y += (targetRotY - root.rotation.y) * 0.14;

      if (act === 'CLIMB') {
        headGroup.rotation.y = 0;
        headGroup.rotation.x = -0.28;
        headGroup.rotation.z = 0;
      } else if (act === 'SLEEP') {
        headGroup.rotation.y = 0.1;
        headGroup.rotation.x = 0.3;
        headGroup.rotation.z = 0.24;
      } else if (mood === 'PAIN') {
        headGroup.rotation.y = Math.sin(clock * 18) * 0.16;
        headGroup.rotation.x = 0.24;
        headGroup.rotation.z = -0.18;
      } else if (mood === 'CURIOUS') {
        headGroup.rotation.y += (smoothLookX * 0.45 - headGroup.rotation.y) * 0.18;
        headGroup.rotation.x += (smoothLookY * 0.3 - headGroup.rotation.x) * 0.18;
        headGroup.rotation.z = 0.22; // Kepala miring kepo!
      } else if (shouldGlance) {
        headGroup.rotation.y += (smoothLookX * 0.42 - headGroup.rotation.y) * 0.18;
        headGroup.rotation.x += (smoothLookY * 0.3 - headGroup.rotation.x) * 0.18;
        headGroup.rotation.z = Math.sin(clock * 2.2) * 0.04;
      } else {
        headGroup.rotation.y += (Math.sin(clock * 0.9) * 0.14 - headGroup.rotation.y) * 0.12;
        headGroup.rotation.x += (0.04 - headGroup.rotation.x) * 0.12;
        headGroup.rotation.z = Math.sin(clock * 2.0) * 0.04;
      }

      // Gerakan Tangan & Kaki sesuai Sifat/Mood
      if (act === 'WALK') {
        const freq = mood === 'PLAYFUL' ? 14 : mood === 'MATURE' ? 7 : 9.5;
        const swing = Math.sin(clock * freq) * 0.65;
        leftLeg.rotation.x = swing;
        rightLeg.rotation.x = -swing;
        leftArm.rotation.x = -swing * 0.8;
        rightArm.rotation.x = swing * 0.8;
        leftArm.rotation.z = -0.18;
        rightArm.rotation.z = 0.18;
        const hop = mood === 'PLAYFUL' ? Math.abs(Math.sin(clock * freq)) * 0.09 : Math.abs(Math.sin(clock * freq)) * 0.04;
        bodyGroup.position.y = -0.24 + hop;
      } else if (act === 'TINKER_ICON') {
        // Kedua tangan meraih ke depan & menarik-narik ikon!
        leftLeg.rotation.x = 0.12;
        rightLeg.rotation.x = -0.12;
        leftArm.rotation.x = -1.65 + Math.sin(clock * 22) * 0.35;
        rightArm.rotation.x = -1.65 - Math.sin(clock * 22) * 0.35;
        leftArm.rotation.z = 0.12;
        rightArm.rotation.z = -0.12;
        bodyGroup.position.y = -0.24 + Math.abs(Math.sin(clock * 11)) * 0.04;
      } else if (act === 'CLIMB') {
        const climbSwing = Math.sin(clock * 11) * 0.75;
        leftArm.rotation.x = -2.3 + climbSwing * 0.5;
        rightArm.rotation.x = -2.3 - climbSwing * 0.5;
        leftLeg.rotation.x = -climbSwing * 0.6;
        rightLeg.rotation.x = climbSwing * 0.6;
      } else if (act === 'RECOVER_PAIN') {
        // Tangan kanan memegangi kepala kesakitan!
        leftLeg.rotation.x = -1.2;
        rightLeg.rotation.x = -1.2;
        rightArm.rotation.x = -2.55;
        rightArm.rotation.z = -0.35;
        leftArm.rotation.x = -0.2;
        leftArm.rotation.z = -0.25;
        bodyGroup.position.y = -0.29;
      } else if (act === 'SIT' || act === 'SLEEP') {
        leftLeg.rotation.x = -1.25 + Math.sin(clock * 2.5) * 0.12;
        rightLeg.rotation.x = -1.25 - Math.sin(clock * 2.5) * 0.12;
        if (mood === 'MATURE') {
          // Gaya dewasa: satu tangan santai, kepala sesekali mengangguk bijak
          leftArm.rotation.x = -0.35;
          rightArm.rotation.x = -0.1;
        } else if (mood === 'ANGRY') {
          leftArm.rotation.x = -0.55;
          rightArm.rotation.x = -0.55;
        } else {
          leftArm.rotation.x = -0.15;
          rightArm.rotation.x = -0.15;
        }
        leftArm.rotation.z = -0.26;
        rightArm.rotation.z = 0.26;
        bodyGroup.position.y = -0.29 + Math.sin(clock * 2.2) * 0.02;
      } else if (act === 'DRAG' || act === 'FALL') {
        leftArm.rotation.x = -2.5;
        rightArm.rotation.x = -2.5;
        leftLeg.rotation.x = Math.sin(clock * 18) * 0.5;
        rightLeg.rotation.x = -Math.sin(clock * 18) * 0.5;
      }

      contactShadow.visible =
        act === 'WALK' ||
        act === 'TINKER_ICON' ||
        act === 'SIT' ||
        act === 'SLEEP' ||
        act === 'RECOVER_PAIN';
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
      window.removeEventListener('mousemove', registerUserActivity);
      window.removeEventListener('keydown', registerUserActivity);
      window.removeEventListener('scroll', registerUserActivity);
      window.removeEventListener('click', registerUserActivity);
      if (tinkerIconRef.current) tinkerIconRef.current.style.transform = '';
      renderer.dispose();
    };
  }, [mounted, visible]);

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    userLastActiveRef.current = Date.now();

    clickCountRef.current += 1;
    if (clickResetTimerRef.current) clearTimeout(clickResetTimerRef.current);
    clickResetTimerRef.current = setTimeout(() => {
      clickCountRef.current = 0;
    }, 1500);

    if (clickCountRef.current >= 3) {
      moodRef.current = 'ANGRY';
      cursorMoodLockRef.current = 3.5;
      actionRef.current = 'SIT';
      stateTimerRef.current = 0;
      say('ANGRY', 3000);
      return;
    }

    actionRef.current = 'DRAG';
    moodRef.current = 'SURPRISED';
    cursorMoodLockRef.current = 2.5;
    surfaceElRef.current = null;
    dragOffsetRef.current = {
      x: e.clientX - posRef.current.x,
      y: e.clientY - posRef.current.y,
    };

    const onMove = (ev: PointerEvent) => {
      const nx = Math.max(0, Math.min(window.innerWidth - SIZE, ev.clientX - dragOffsetRef.current.x));
      const ny = Math.max(0, Math.min(window.innerHeight - SIZE, ev.clientY - dragOffsetRef.current.y));
      posRef.current = { x: nx, y: ny };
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

  const badgeDotClass = visible
    ? 'w-2 h-2 rounded-full bg-emerald-500 animate-pulse'
    : 'w-2 h-2 rounded-full bg-zinc-300';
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
          className="fixed top-0 left-0 z-30 select-none cursor-grab active:cursor-grabbing touch-none"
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
