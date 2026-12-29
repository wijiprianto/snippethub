'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

type MascotMood = 'SMILE' | 'LOOK_CURSOR' | 'CHASE' | 'CRY' | 'ANGRY' | 'SLEEP' | 'SURPRISED';
type MascotAction = 'WALK' | 'CLIMB' | 'SIT' | 'SLEEP' | 'CHASE_CURSOR' | 'DRAG' | 'FALL';

const SPEECH_LINES: Record<MascotMood, string[]> = {
  SMILE: ['Halo! Ngoding apa hari ini?', 'Tekan Ctrl+K buat cari cepat!', 'Kode rapi = hidup tenang </>'],
  LOOK_CURSOR: ['Hmm, kursor kamu ke mana tuh?', 'Lagi ngapain di situ~'],
  CHASE: ['Sini kursor! Kutangkap!', 'Jangan kabur woy!'],
  CRY: ['Huhu kursornya kabur...', 'Jahat banget dijatuhin... T_T'],
  ANGRY: ['Hmph! Jangan diklik-klik terus!', 'Awas ya! Lagi fokus nih!'],
  SLEEP: ['Zzz... ngantuk...', 'Zzz...'],
  SURPRISED: ['Waaa! Jangan diangkat tinggi-tinggi!'],
};

export default function LiveMascot() {
  const [visible, setVisible] = useState(true);
  const [bubble, setBubble] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({ x: 120, y: 0 });
  const actionRef = useRef<MascotAction>('WALK');
  const moodRef = useRef<MascotMood>('SMILE');
  const dirRef = useRef<1 | -1>(1);
  const targetSurfaceRef = useRef<{ top: number; left: number; right: number } | null>(null);
  const mouseRef = useRef({ x: 400, y: 300, active: false, lastMove: 0 });
  const stateTimerRef = useRef(0);
  const clickCountRef = useRef(0);
  const clickResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragOffsetRef = useRef({ x: 0, y: 0 });

  const SIZE = 96;

  const say = (mood: MascotMood, duration = 3000) => {
    const pool = SPEECH_LINES[mood];
    setBubble(pool[Math.floor(Math.random() * pool.length)]);
    setTimeout(() => setBubble(null), duration);
  };

  useEffect(() => {
    setMounted(true);
    posRef.current = { x: 120, y: window.innerHeight - SIZE };
  }, []);

  useEffect(() => {
    if (!mounted || !visible || !containerRef.current) return;

    const mountEl = containerRef.current;
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.35, 5.1);
    camera.lookAt(0, 0.15, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(SIZE, SIZE);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mountEl.innerHTML = '';
    mountEl.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(3, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x34d399, 1.1);
    rimLight.position.set(-3, 2, -3);
    scene.add(rimLight);

    // Dynamic Face Canvas Texture
    const faceCanvas = document.createElement('canvas');
    faceCanvas.width = 256;
    faceCanvas.height = 256;
    const fCtx = faceCanvas.getContext('2d')!;
    const faceTexture = new THREE.CanvasTexture(faceCanvas);
    faceTexture.colorSpace = THREE.SRGBColorSpace;

    let tearOffset = 0;
    let blinkAmount = 0;

    const drawFace = (mood: MascotMood, lookX: number, lookY: number, blink: number, tearY: number) => {
      fCtx.clearRect(0, 0, 256, 256);

      const grad = fCtx.createRadialGradient(128, 118, 20, 128, 128, 128);
      grad.addColorStop(0, '#FFE9D8');
      grad.addColorStop(1, '#F3C3A3');
      fCtx.fillStyle = grad;
      fCtx.fillRect(0, 0, 256, 256);

      // Pipi merona
      fCtx.fillStyle = mood === 'ANGRY' ? 'rgba(239, 68, 68, 0.45)' : 'rgba(248, 113, 113, 0.32)';
      fCtx.beginPath();
      fCtx.ellipse(76, 152, 18, 10, 0, 0, Math.PI * 2);
      fCtx.ellipse(180, 152, 18, 10, 0, 0, Math.PI * 2);
      fCtx.fill();

      // Alis
      fCtx.strokeStyle = '#4A3123';
      fCtx.lineWidth = 6;
      fCtx.lineCap = 'round';
      fCtx.beginPath();
      if (mood === 'ANGRY') {
        fCtx.moveTo(74, 92);
        fCtx.lineTo(106, 108);
        fCtx.moveTo(182, 92);
        fCtx.lineTo(150, 108);
      } else if (mood === 'CRY') {
        fCtx.moveTo(74, 106);
        fCtx.lineTo(104, 94);
        fCtx.moveTo(182, 106);
        fCtx.lineTo(152, 94);
      } else {
        fCtx.moveTo(76, 98);
        fCtx.quadraticCurveTo(92, 90, 106, 98);
        fCtx.moveTo(150, 98);
        fCtx.quadraticCurveTo(164, 90, 180, 98);
      }
      fCtx.stroke();

      // Mata
      if (mood === 'SLEEP') {
        fCtx.strokeStyle = '#3B2316';
        fCtx.lineWidth = 6;
        fCtx.beginPath();
        fCtx.arc(92, 126, 15, 0.15 * Math.PI, 0.85 * Math.PI);
        fCtx.stroke();
        fCtx.beginPath();
        fCtx.arc(164, 126, 15, 0.15 * Math.PI, 0.85 * Math.PI);
        fCtx.stroke();
      } else if (blink > 0.6) {
        fCtx.strokeStyle = '#3B2316';
        fCtx.lineWidth = 6;
        fCtx.beginPath();
        fCtx.moveTo(76, 128);
        fCtx.lineTo(108, 128);
        fCtx.moveTo(148, 128);
        fCtx.lineTo(180, 128);
        fCtx.stroke();
      } else {
        fCtx.fillStyle = '#231612';
        fCtx.beginPath();
        fCtx.arc(92 + lookX * 6, 128 + lookY * 5, 17, 0, Math.PI * 2);
        fCtx.arc(164 + lookX * 6, 128 + lookY * 5, 17, 0, Math.PI * 2);
        fCtx.fill();

        fCtx.fillStyle = '#FFFFFF';
        fCtx.beginPath();
        fCtx.arc(87 + lookX * 7, 122 + lookY * 6, 6, 0, Math.PI * 2);
        fCtx.arc(159 + lookX * 7, 122 + lookY * 6, 6, 0, Math.PI * 2);
        fCtx.arc(97 + lookX * 7, 133 + lookY * 6, 2.8, 0, Math.PI * 2);
        fCtx.arc(169 + lookX * 7, 133 + lookY * 6, 2.8, 0, Math.PI * 2);
        fCtx.fill();
      }

      // Air mata mengalir saat CRY
      if (mood === 'CRY') {
        fCtx.fillStyle = '#38BDF8';
        for (let i = 0; i < 3; i++) {
          const yDrop = 144 + ((tearY + i * 18) % 52);
          fCtx.beginPath();
          fCtx.arc(84, yDrop, 5, 0, Math.PI * 2);
          fCtx.arc(172, yDrop, 5, 0, Math.PI * 2);
          fCtx.fill();
        }
      }

      // Mulut
      fCtx.lineWidth = 5;
      fCtx.strokeStyle = '#9F3A38';
      fCtx.fillStyle = '#E15B5B';
      fCtx.beginPath();
      if (mood === 'SMILE' || mood === 'CHASE' || mood === 'LOOK_CURSOR') {
        fCtx.arc(128, 158, 16, 0.1 * Math.PI, 0.9 * Math.PI);
        fCtx.closePath();
        fCtx.fill();
        fCtx.stroke();
      } else if (mood === 'CRY') {
        fCtx.arc(128, 178, 15, 1.15 * Math.PI, 1.85 * Math.PI);
        fCtx.stroke();
      } else if (mood === 'ANGRY') {
        fCtx.moveTo(112, 168);
        fCtx.lineTo(122, 162);
        fCtx.lineTo(134, 168);
        fCtx.lineTo(144, 162);
        fCtx.stroke();
      } else if (mood === 'SURPRISED' || mood === 'SLEEP') {
        fCtx.arc(128, 165, 8, 0, Math.PI * 2);
        fCtx.fill();
      }

      faceTexture.needsUpdate = true;
    };

    drawFace('SMILE', 0, 0, 0, 0);

    // 3D Model Rig (Depan, Samping, Belakang)
    const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e2b3c, roughness: 0.55, metalness: 0.1 });
    const darkNavyMat = new THREE.MeshStandardMaterial({ color: 0x131c28, roughness: 0.65 });
    const emeraldMat = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x10b981,
      emissiveIntensity: 0.65,
      roughness: 0.3,
    });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xf8cfb4, roughness: 0.5 });
    const faceMat = new THREE.MeshStandardMaterial({ map: faceTexture, roughness: 0.45 });

    const root = new THREE.Group();
    scene.add(root);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.58, 0);
    root.add(headGroup);

    const hoodMesh = new THREE.Mesh(new THREE.SphereGeometry(0.66, 28, 24), navyMat);
    hoodMesh.scale.set(1.04, 0.98, 1.02);
    headGroup.add(hoodMesh);

    const faceMesh = new THREE.Mesh(new THREE.SphereGeometry(0.54, 24, 20), faceMat);
    faceMesh.position.set(0, -0.02, 0.22);
    faceMesh.rotation.y = -Math.PI / 2;
    headGroup.add(faceMesh);

    const bandMesh = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.065, 12, 28, Math.PI), darkNavyMat);
    bandMesh.position.set(0, 0.04, -0.02);
    headGroup.add(bandMesh);

    const bandStripe = new THREE.Mesh(new THREE.TorusGeometry(0.71, 0.02, 8, 28, Math.PI), emeraldMat);
    bandStripe.position.set(0, 0.05, -0.02);
    headGroup.add(bandStripe);

    [-0.68, 0.68].forEach((sideX) => {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.12, 20), darkNavyMat);
      cup.rotation.z = Math.PI / 2;
      cup.position.set(sideX, -0.02, -0.02);
      headGroup.add(cup);

      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.022, 10, 20), emeraldMat);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(sideX + (sideX > 0 ? 0.06 : -0.06), -0.02, -0.02);
      headGroup.add(ring);
    });

    const angerMark = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.13, 0),
      new THREE.MeshStandardMaterial({
        color: 0xef4444,
        emissive: 0xdc2626,
        emissiveIntensity: 0.8,
      })
    );
    angerMark.position.set(0.45, 0.62, 0.25);
    angerMark.visible = false;
    headGroup.add(angerMark);

    const bodyGroup = new THREE.Group();
    bodyGroup.position.set(0, -0.22, 0);
    root.add(bodyGroup);

    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.36, 12, 20), navyMat);
    torso.scale.set(1.05, 1, 0.92);
    bodyGroup.add(torso);

    const cordL = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.24, 8), emeraldMat);
    cordL.position.set(-0.14, 0.22, 0.39);
    const cordR = cordL.clone();
    cordR.position.x = 0.14;
    bodyGroup.add(cordL, cordR);

    const chestBadge = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.04), emeraldMat);
    chestBadge.position.set(0, 0.02, 0.39);
    bodyGroup.add(chestBadge);

    const backStripe = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.42, 0.04), emeraldMat);
    backStripe.position.set(0, 0.04, -0.39);
    bodyGroup.add(backStripe);

    const createArm = (isLeft: boolean) => {
      const pivot = new THREE.Group();
      pivot.position.set(isLeft ? -0.48 : 0.48, 0.16, 0);
      const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.24, 8, 12), navyMat);
      sleeve.position.y = -0.14;
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), skinMat);
      hand.position.y = -0.31;
      pivot.add(sleeve, hand);
      return pivot;
    };
    const leftArm = createArm(true);
    const rightArm = createArm(false);
    bodyGroup.add(leftArm, rightArm);

    const createLeg = (isLeft: boolean) => {
      const pivot = new THREE.Group();
      pivot.position.set(isLeft ? -0.21 : 0.21, -0.34, 0);
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.22, 8, 12), darkNavyMat);
      leg.position.y = -0.12;
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.13, 0.36), navyMat);
      shoe.position.set(0, -0.26, 0.05);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.04, 0.37), emeraldMat);
      sole.position.set(0, -0.32, 0.05);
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

    const findPerchTarget = (x: number, y: number, mode: 'climb' | 'land') => {
      const els = Array.from(
        document.querySelectorAll('article, aside, .card-hover-smooth, button, [data-mascot-perch]')
      );
      const centerX = x + SIZE / 2;
      const footY = y + SIZE;
      let best: { top: number; left: number; right: number; dist: number } | null = null;

      for (const el of els) {
        if (el.closest('[data-mascot-ui]')) continue;
        const rect = el.getBoundingClientRect();
        if (rect.width < 64 || rect.height < 26) continue;
        if (rect.top < 68 || rect.top > window.innerHeight - 28) continue;

        if (mode === 'land') {
          if (centerX >= rect.left + 4 && centerX <= rect.right - 4 && rect.top >= footY - 22) {
            const dist = rect.top - footY;
            if (!best || dist < best.dist) {
              best = { top: rect.top, left: rect.left, right: rect.right, dist };
            }
          }
        } else {
          const dist = Math.min(Math.abs(centerX - rect.left), Math.abs(centerX - rect.right));
          if (dist < 130 && (!best || dist < best.dist)) {
            best = { top: rect.top, left: rect.left, right: rect.right, dist };
          }
        }
      }
      return best;
    };

    let rafId: number;
    let lastTime = performance.now();
    let clock = 0;

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      clock += dt;
      stateTimerRef.current += dt;

      const maxX = window.innerWidth - SIZE - 6;
      const floorY = window.innerHeight - SIZE;
      let { x, y } = posRef.current;
      const act = actionRef.current;

      blinkAmount = Math.sin(clock * 1.3) > 0.985 ? 1 : 0;
      tearOffset += dt * 45;

      const centerX = x + SIZE / 2;
      const centerY = y + SIZE * 0.42;
      const dxCursor = mouseRef.current.x - centerX;
      const dyCursor = mouseRef.current.y - centerY;
      const distCursor = Math.hypot(dxCursor, dyCursor) || 1;
      const lookX = Math.max(-1, Math.min(1, dxCursor / 180));
      const lookY = Math.max(-1, Math.min(1, dyCursor / 180));

      if (act === 'WALK') {
        const surf = targetSurfaceRef.current;
        x += dirRef.current * 56 * dt;

        if (
          !surf &&
          mouseRef.current.active &&
          now - mouseRef.current.lastMove < 1200 &&
          distCursor < 260 &&
          distCursor > 55 &&
          stateTimerRef.current > 3 &&
          Math.random() < 0.025
        ) {
          actionRef.current = 'CHASE_CURSOR';
          moodRef.current = 'CHASE';
          stateTimerRef.current = 0;
          say('CHASE', 2400);
        } else if (surf) {
          y = surf.top - SIZE + 14;
          if (x <= surf.left - 8) {
            x = surf.left - 8;
            dirRef.current = 1;
          } else if (x + SIZE >= surf.right + 8) {
            x = surf.right - SIZE + 8;
            dirRef.current = -1;
          }
          if (stateTimerRef.current > 3.2 && Math.random() < 0.03) {
            actionRef.current = 'SIT';
            moodRef.current = Math.random() < 0.4 ? 'LOOK_CURSOR' : 'SMILE';
            stateTimerRef.current = 0;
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

          if (stateTimerRef.current > 3.5 && Math.random() < 0.022) {
            const target = findPerchTarget(x, y, 'climb');
            if (target) {
              targetSurfaceRef.current = target;
              x =
                Math.abs(x - target.left) < Math.abs(x - target.right)
                  ? target.left - SIZE * 0.42
                  : target.right - SIZE * 0.58;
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
        x += dirRef.current * 145 * dt;
        y = floorY - Math.abs(Math.sin(clock * 14)) * 12;

        if (Math.abs(diff) < 28 && Math.abs(mouseRef.current.y - centerY) < 65) {
          actionRef.current = 'SIT';
          moodRef.current = 'SMILE';
          y = floorY;
          stateTimerRef.current = 0;
          say('SMILE', 2600);
        } else if (stateTimerRef.current > 3.6) {
          actionRef.current = 'SIT';
          moodRef.current = 'CRY';
          y = floorY;
          stateTimerRef.current = 0;
          say('CRY', 3200);
        }
      } else if (act === 'CLIMB') {
        const surf = targetSurfaceRef.current;
        if (!surf) {
          actionRef.current = 'FALL';
        } else {
          const targetY = surf.top - SIZE + 14;
          y -= 78 * dt;
          if (y <= targetY) {
            y = targetY;
            x = Math.max(surf.left + 4, Math.min(surf.right - SIZE - 4, x + dirRef.current * 14));
            actionRef.current = 'SIT';
            moodRef.current = 'SMILE';
            stateTimerRef.current = 0;
            if (Math.random() < 0.65) say('SMILE', 2800);
          }
        }
      } else if (act === 'SIT') {
        if (moodRef.current === 'CRY' && stateTimerRef.current > 3.5) {
          moodRef.current = 'SMILE';
        }
        if (moodRef.current === 'ANGRY' && stateTimerRef.current > 3.5) {
          moodRef.current = 'SMILE';
        }
        if (stateTimerRef.current > 5.8) {
          if (Math.random() < 0.55) {
            actionRef.current = 'SLEEP';
            moodRef.current = 'SLEEP';
            stateTimerRef.current = 0;
            say('SLEEP', 2500);
          } else {
            actionRef.current = 'WALK';
            moodRef.current = 'SMILE';
            stateTimerRef.current = 0;
          }
        }
      } else if (act === 'SLEEP') {
        if (stateTimerRef.current > 8.5) {
          actionRef.current = 'WALK';
          moodRef.current = 'SMILE';
          stateTimerRef.current = 0;
        }
      } else if (act === 'FALL') {
        y += 360 * dt;
        const landed = findPerchTarget(x, y, 'land');
        if (landed && y + SIZE >= landed.top) {
          y = landed.top - SIZE + 14;
          targetSurfaceRef.current = landed;
          actionRef.current = 'SIT';
          moodRef.current = 'SMILE';
          stateTimerRef.current = 0;
        } else if (y >= floorY) {
          y = floorY;
          targetSurfaceRef.current = null;
          actionRef.current = 'SIT';
          moodRef.current = 'CRY';
          stateTimerRef.current = 0;
          say('CRY', 2800);
        }
      }

      const mood = moodRef.current;
      angerMark.visible = mood === 'ANGRY';
      if (angerMark.visible) {
        angerMark.rotation.y += dt * 5;
        angerMark.scale.setScalar(1 + Math.sin(clock * 12) * 0.15);
      }

      let targetRotY = 0;
      if (act === 'CLIMB') {
        targetRotY = Math.PI;
      } else if (act === 'WALK' || act === 'CHASE_CURSOR') {
        targetRotY = dirRef.current * 0.72;
      } else {
        targetRotY = lookX * 0.35;
      }
      root.rotation.y += (targetRotY - root.rotation.y) * 0.14;

      headGroup.rotation.y = act === 'CLIMB' ? 0 : lookX * 0.42;
      headGroup.rotation.x = act === 'SLEEP' ? 0.25 : act === 'CLIMB' ? -0.25 : lookY * 0.28;
      headGroup.rotation.z = act === 'SLEEP' ? 0.22 : Math.sin(clock * 2) * 0.04;

      if (act === 'WALK' || act === 'CHASE_CURSOR') {
        const freq = act === 'CHASE_CURSOR' ? 16 : 9;
        const swing = Math.sin(clock * freq) * 0.65;
        leftLeg.rotation.x = swing;
        rightLeg.rotation.x = -swing;
        leftArm.rotation.x = -swing * 0.8;
        rightArm.rotation.x = swing * 0.8;
        leftArm.rotation.z = -0.15;
        rightArm.rotation.z = 0.15;
        bodyGroup.position.y = -0.22 + Math.abs(Math.sin(clock * freq)) * 0.05;
      } else if (act === 'CLIMB') {
        const climbSwing = Math.sin(clock * 11) * 0.75;
        leftArm.rotation.x = -2.3 + climbSwing * 0.5;
        rightArm.rotation.x = -2.3 - climbSwing * 0.5;
        leftLeg.rotation.x = -climbSwing * 0.6;
        rightLeg.rotation.x = climbSwing * 0.6;
      } else if (act === 'SIT' || act === 'SLEEP') {
        leftLeg.rotation.x = -1.25 + Math.sin(clock * 2.5) * 0.14;
        rightLeg.rotation.x = -1.25 - Math.sin(clock * 2.5) * 0.14;
        leftArm.rotation.x = mood === 'ANGRY' ? -0.4 : -0.15;
        rightArm.rotation.x = mood === 'ANGRY' ? -0.4 : -0.15;
        leftArm.rotation.z = -0.25;
        rightArm.rotation.z = 0.25;
        bodyGroup.position.y = -0.28 + Math.sin(clock * 2.2) * 0.02;
      } else if (act === 'DRAG' || act === 'FALL') {
        leftArm.rotation.x = -2.5;
        rightArm.rotation.x = -2.5;
        leftLeg.rotation.x = Math.sin(clock * 18) * 0.5;
        rightLeg.rotation.x = -Math.sin(clock * 18) * 0.5;
      }

      drawFace(mood, lookX, lookY, blinkAmount, tearOffset);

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
    targetSurfaceRef.current = null;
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
