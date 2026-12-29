'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type MascotState = 'WALKING' | 'CLIMBING' | 'SITTING' | 'SLEEPING' | 'DRAGGING' | 'FALLING' | 'WAVING';

const TIPS = [
  'Tekan Ctrl+K buat cari cepat!',
  'Istirahat bentar, minum air dulu~',
  'Cobain fitur Live Sandbox yuk!',
  'Kode rapi = hidup tenang </>',
  'Seret aku ke atas kartu mana aja!',
  'Wah, kursor kamu lincah juga ya!',
];

export default function LiveMascot() {
  const [visible, setVisible] = useState(true);
  const [state, setState] = useState<MascotState>('WALKING');
  const [pos, setPos] = useState({ x: 96, y: 0 });
  const [dir, setDir] = useState<1 | -1>(1);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [bubble, setBubble] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  const stateRef = useRef<MascotState>('WALKING');
  const posRef = useRef({ x: 96, y: 0 });
  const dirRef = useRef<1 | -1>(1);
  const targetSurfaceRef = useRef<{ top: number; left: number; right: number } | null>(null);
  const stateTimerRef = useRef<number>(0);
  const dragOffsetRef = useRef({ x: 0, y: 0 });

  const SIZE = 78;

  useEffect(() => {
    setMounted(true);
    const startY = window.innerHeight - SIZE;
    posRef.current = { x: 96, y: startY };
    setPos({ x: 96, y: startY });
  }, []);

  // Mata mengikuti kursor mouse secara real-time
  useEffect(() => {
    if (!mounted || !visible) return;
    const onMouseMove = (e: MouseEvent) => {
      if (stateRef.current === 'SLEEPING') return;
      const centerX = posRef.current.x + SIZE / 2;
      const centerY = posRef.current.y + SIZE * 0.42;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const dist = Math.hypot(dx, dy) || 1;
      const maxOffset = 2.6;
      setEyeOffset({
        x: (dx / dist) * Math.min(maxOffset, dist / 45) * dirRef.current,
        y: (dy / dist) * Math.min(maxOffset, dist / 45),
      });
    };
    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [mounted, visible]);

  // Kedipan mata alami setiap 2.8 - 5 detik
  useEffect(() => {
    if (!mounted || !visible) return;
    let timeoutId: ReturnType<typeof setTimeout>;
    const scheduleBlink = () => {
      timeoutId = setTimeout(() => {
        if (stateRef.current !== 'SLEEPING') {
          setBlink(true);
          setTimeout(() => setBlink(false), 140);
        }
        scheduleBlink();
      }, 2600 + Math.random() * 2600);
    };
    scheduleBlink();
    return () => clearTimeout(timeoutId);
  }, [mounted, visible]);

  const findPlatformUnderOrNear = (x: number, y: number, mode: 'climb' | 'land') => {
    const candidates = Array.from(
      document.querySelectorAll('article, aside, .card-hover-smooth, [data-mascot-perch]')
    );
    const centerX = x + SIZE / 2;
    const footY = y + SIZE;

    let best: { top: number; left: number; right: number; dist: number } | null = null;

    for (const el of candidates) {
      const rect = el.getBoundingClientRect();
      if (rect.width < 95 || rect.height < 42) continue;
      if (rect.top < 72 || rect.top > window.innerHeight - 32) continue;

      if (mode === 'land') {
        if (centerX >= rect.left + 8 && centerX <= rect.right - 8 && rect.top >= footY - 18) {
          const dist = rect.top - footY;
          if (!best || dist < best.dist) {
            best = { top: rect.top, left: rect.left, right: rect.right, dist };
          }
        }
      } else {
        const distLeft = Math.abs(centerX - rect.left);
        const distRight = Math.abs(centerX - rect.right);
        const dist = Math.min(distLeft, distRight);
        if (dist < 115 && (!best || dist < best.dist)) {
          best = { top: rect.top, left: rect.left, right: rect.right, dist };
        }
      }
    }
    return best;
  };

  useEffect(() => {
    if (!mounted || !visible) return;

    let rafId: number;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const maxX = window.innerWidth - SIZE - 8;
      const floorY = window.innerHeight - SIZE;
      let { x, y } = posRef.current;
      const curState = stateRef.current;

      stateTimerRef.current += dt;

      if (curState === 'WALKING') {
        const speed = 54;
        x += dirRef.current * speed * dt;

        const surf = targetSurfaceRef.current;
        if (surf) {
          y = surf.top - SIZE + 10;
          if (x <= surf.left - 4) {
            x = surf.left - 4;
            dirRef.current = 1;
            setDir(1);
          } else if (x + SIZE >= surf.right + 4) {
            x = surf.right - SIZE + 4;
            dirRef.current = -1;
            setDir(-1);
          }
          if (stateTimerRef.current > 4.5 && Math.random() < 0.015) {
            targetSurfaceRef.current = null;
            stateRef.current = 'FALLING';
            setState('FALLING');
            stateTimerRef.current = 0;
          } else if (stateTimerRef.current > 3.2 && Math.random() < 0.022) {
            stateRef.current = 'SITTING';
            setState('SITTING');
            stateTimerRef.current = 0;
          }
        } else {
          y = floorY;
          if (x <= 8) {
            x = 8;
            dirRef.current = 1;
            setDir(1);
          } else if (x >= maxX) {
            x = maxX;
            dirRef.current = -1;
            setDir(-1);
          }

          if (stateTimerRef.current > 3.8 && Math.random() < 0.02) {
            const target = findPlatformUnderOrNear(x, y, 'climb');
            if (target) {
              targetSurfaceRef.current = target;
              const climbEdgeX =
                Math.abs(x - target.left) < Math.abs(x - target.right)
                  ? target.left - SIZE * 0.45
                  : target.right - SIZE * 0.55;
              x = Math.max(4, Math.min(maxX, climbEdgeX));
              dirRef.current = x < target.left ? 1 : -1;
              setDir(dirRef.current);
              stateRef.current = 'CLIMBING';
              setState('CLIMBING');
              stateTimerRef.current = 0;
            } else if (Math.random() < 0.45) {
              stateRef.current = 'WAVING';
              setState('WAVING');
              stateTimerRef.current = 0;
            }
          }
        }
      } else if (curState === 'CLIMBING') {
        const surf = targetSurfaceRef.current;
        if (!surf) {
          stateRef.current = 'FALLING';
          setState('FALLING');
        } else {
          const targetY = surf.top - SIZE + 10;
          y -= 72 * dt;
          if (y <= targetY) {
            y = targetY;
            x = Math.max(surf.left + 6, Math.min(surf.right - SIZE - 6, x + dirRef.current * 14));
            stateRef.current = 'SITTING';
            setState('SITTING');
            stateTimerRef.current = 0;
            if (Math.random() < 0.6) {
              setBubble(TIPS[Math.floor(Math.random() * TIPS.length)]);
              setTimeout(() => setBubble(null), 3600);
            }
          }
        }
      } else if (curState === 'WAVING') {
        if (stateTimerRef.current > 2.4) {
          stateRef.current = 'WALKING';
          setState('WALKING');
          stateTimerRef.current = 0;
        }
      } else if (curState === 'SITTING') {
        if (stateTimerRef.current > 6.2) {
          if (Math.random() < 0.58) {
            stateRef.current = 'SLEEPING';
            setState('SLEEPING');
            stateTimerRef.current = 0;
          } else {
            stateRef.current = 'WALKING';
            setState('WALKING');
            stateTimerRef.current = 0;
          }
        }
      } else if (curState === 'SLEEPING') {
        if (stateTimerRef.current > 9) {
          stateRef.current = 'WAVING';
          setState('WAVING');
          stateTimerRef.current = 0;
        }
      } else if (curState === 'FALLING') {
        y += 350 * dt;
        const landed = findPlatformUnderOrNear(x, y, 'land');
        if (landed && y + SIZE >= landed.top) {
          y = landed.top - SIZE + 10;
          targetSurfaceRef.current = landed;
          stateRef.current = 'SITTING';
          setState('SITTING');
          stateTimerRef.current = 0;
        } else if (y >= floorY) {
          y = floorY;
          targetSurfaceRef.current = null;
          stateRef.current = 'WALKING';
          setState('WALKING');
          stateTimerRef.current = 0;
        }
      }

      posRef.current = { x, y };
      setPos({ x, y });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [mounted, visible]);

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    stateRef.current = 'DRAGGING';
    setState('DRAGGING');
    setBubble(null);
    targetSurfaceRef.current = null;
    dragOffsetRef.current = {
      x: e.clientX - posRef.current.x,
      y: e.clientY - posRef.current.y,
    };

    const onMove = (ev: PointerEvent) => {
      const nx = Math.max(0, Math.min(window.innerWidth - SIZE, ev.clientX - dragOffsetRef.current.x));
      const ny = Math.max(40, Math.min(window.innerHeight - SIZE, ev.clientY - dragOffsetRef.current.y));
      posRef.current = { x: nx, y: ny };
      setPos({ x: nx, y: ny });
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      stateRef.current = 'FALLING';
      setState('FALLING');
      stateTimerRef.current = 0;
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  if (!mounted) return null;

  const isWalking = state === 'WALKING';
  const isClimbing = state === 'CLIMBING';
  const isSitting = state === 'SITTING';
  const isSleeping = state === 'SLEEPING';
  const isDragging = state === 'DRAGGING';
  const isWaving = state === 'WAVING';

  return (
    <>
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        title={visible ? 'Sembunyikan Maskot Snippet.Hub' : 'Munculkan Maskot Snippet.Hub'}
        className="fixed bottom-3 left-3 z-50 h-7 px-2.5 rounded-full bg-white/90 hover:bg-white border border-zinc-200 shadow-xs text-[11px] font-medium text-zinc-600 hover:text-zinc-950 inline-flex items-center gap-1.5 backdrop-blur cursor-pointer"
      >
        <span className={`w-2 h-2 rounded-full ${visible ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-300'}`} />
        <span>{visible ? 'Pet: On' : 'Pet: Off'}</span>
      </button>

      {visible && (
        <div
          onPointerDown={handlePointerDown}
          onClick={() => {
            if (stateRef.current === 'SLEEPING' || stateRef.current === 'SITTING') {
              stateRef.current = 'WAVING';
              setState('WAVING');
              stateTimerRef.current = 0;
              setBubble(TIPS[Math.floor(Math.random() * TIPS.length)]);
              setTimeout(() => setBubble(null), 3200);
            }
          }}
          style={{
            transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
            width: SIZE,
            height: SIZE,
          }}
          className="fixed top-0 left-0 z-50 select-none cursor-grab active:cursor-grabbing touch-none"
        >
          {/* Speech Bubble */}
          <AnimatePresence>
            {bubble && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.9 }}
                className="absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-xl bg-zinc-900 text-white text-[11px] font-medium shadow-lg pointer-events-none"
              >
                {bubble}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Partikel Zzz saat tidur */}
          {isSleeping && (
            <div className="absolute -top-4 right-1 pointer-events-none font-mono font-bold text-emerald-600 text-xs">
              <motion.span
                animate={{ opacity: [0, 1, 0], y: [0, -16], x: [0, 7] }}
                transition={{ duration: 2.1, repeat: Infinity, ease: 'easeOut' }}
                className="inline-block"
              >
                Zzz...
              </motion.span>
            </div>
          )}

          {/* Articulated Chibi Rig */}
          <div
            style={{ transform: `scaleX(${dir})` }}
            className="w-full h-full flex items-center justify-center drop-shadow-[0_6px_10px_rgba(15,23,42,0.18)]"
          >
            <svg viewBox="0 0 120 130" className="w-full h-full overflow-visible">
              <defs>
                <radialGradient id="faceGrad" cx="50%" cy="42%" r="55%">
                  <stop offset="0%" stopColor="#FFE8D6" />
                  <stop offset="100%" stopColor="#F5C7A9" />
                </radialGradient>
                <linearGradient id="hoodieGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#263449" />
                  <stop offset="100%" stopColor="#162030" />
                </linearGradient>
                <filter id="emeraldGlow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="2.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Bayangan Lantai */}
              <motion.ellipse
                cx="60"
                cy="123"
                rx="24"
                ry="4"
                fill="rgba(15,23,42,0.16)"
                animate={
                  isDragging
                    ? { opacity: 0, scale: 0.5 }
                    : isWalking
                    ? { rx: [22, 26, 22] }
                    : { rx: 24 }
                }
                transition={{ duration: 0.45, repeat: Infinity }}
              />

              {/* KAKI KIRI (Belakang) */}
              <motion.g
                style={{ originX: '48px', originY: '98px' }}
                animate={
                  isWalking
                    ? { rotate: [-26, 26, -26], y: [0, -2, 0] }
                    : isClimbing
                    ? { y: [-5, 3, -5], rotate: [-15, 10, -15] }
                    : isSitting || isSleeping
                    ? { rotate: [-52, -38, -52], y: 4 }
                    : isDragging
                    ? { rotate: [-20, 22, -20] }
                    : { rotate: 0, y: 0 }
                }
                transition={{
                  duration: isWalking ? 0.42 : isClimbing ? 0.35 : isSitting ? 1.6 : 0.3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <rect x="41" y="96" width="13" height="17" rx="6" fill="#182232" />
                <rect x="38" y="109" width="19" height="10" rx="5" fill="#1E293B" />
                <path d="M39 116 H56" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" />
              </motion.g>

              {/* KAKI KANAN (Depan) */}
              <motion.g
                style={{ originX: '72px', originY: '98px' }}
                animate={
                  isWalking
                    ? { rotate: [26, -26, 26], y: [-2, 0, -2] }
                    : isClimbing
                    ? { y: [3, -5, 3], rotate: [10, -15, 10] }
                    : isSitting || isSleeping
                    ? { rotate: [-38, -54, -38], y: 4 }
                    : isDragging
                    ? { rotate: [22, -20, 22] }
                    : { rotate: 0, y: 0 }
                }
                transition={{
                  duration: isWalking ? 0.42 : isClimbing ? 0.35 : isSitting ? 1.6 : 0.3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <rect x="66" y="96" width="13" height="17" rx="6" fill="#1E2B3D" />
                <rect x="64" y="109" width="19" height="10" rx="5" fill="#263449" />
                <path d="M65 116 H82" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" />
              </motion.g>

              {/* GRUP BADAN & KEPALA (Napas & Pantulan Langkah) */}
              <motion.g
                animate={
                  isWalking
                    ? { y: [0, -3.5, 0], rotate: [-2, 2, -2] }
                    : isClimbing
                    ? { y: [-2, 2, -2], rotate: [-4, 4, -4] }
                    : isSleeping
                    ? { y: [5, 7, 5], rotate: 12 }
                    : isSitting
                    ? { y: [3, 4.5, 3] }
                    : isDragging
                    ? { rotate: [-7, 7, -7] }
                    : { y: [0, -1.5, 0] }
                }
                transition={{
                  duration: isWalking ? 0.42 : isSleeping ? 2.2 : 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {/* TANGAN KIRI (Melambai / Mengayun) */}
                <motion.g
                  style={{ originX: '34px', originY: '72px' }}
                  animate={
                    isWaving
                      ? { rotate: [-115, -145, -115] }
                      : isWalking
                      ? { rotate: [24, -24, 24] }
                      : isClimbing
                      ? { rotate: [-130, -95, -130] }
                      : isDragging
                      ? { rotate: [-125, -105, -125] }
                      : { rotate: [-6, 4, -6] }
                  }
                  transition={{
                    duration: isWaving ? 0.32 : isWalking ? 0.42 : 1.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <rect x="21" y="68" width="14" height="24" rx="7" fill="#1E2B3D" />
                  <circle cx="28" cy="92" r="6" fill="#F8D2B8" />
                </motion.g>

                {/* BADAN HOODIE */}
                <rect x="33" y="64" width="54" height="38" rx="17" fill="url(#hoodieGrad)" />
                {/* Saku depan hoodie */}
                <path d="M45 86 H75 L78 98 H42 Z" fill="#151E2C" opacity="0.7" />
                {/* Tali Hoodie Emerald */}
                <line x1="51" y1="66" x2="51" y2="76" stroke="#34D399" strokeWidth="2.4" strokeLinecap="round" />
                <line x1="69" y1="66" x2="69" y2="76" stroke="#34D399" strokeWidth="2.4" strokeLinecap="round" />

                {/* Simbol </> Menyala di Dada */}
                <motion.g
                  filter="url(#emeraldGlow)"
                  animate={{ opacity: [0.85, 1, 0.85] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                >
                  <path
                    d="M52 80 L47 84.5 L52 89 M68 80 L73 84.5 L68 89 M62 79 L58 90"
                    stroke="#4ADE80"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </motion.g>

                {/* TANGAN KANAN + TABLET KODE */}
                <motion.g
                  style={{ originX: '86px', originY: '72px' }}
                  animate={
                    isWalking
                      ? { rotate: [-22, 22, -22] }
                      : isClimbing
                      ? { rotate: [-95, -130, -95] }
                      : isDragging
                      ? { rotate: [105, 125, 105] }
                      : { rotate: [4, -4, 4] }
                  }
                  transition={{
                    duration: isWalking ? 0.42 : 1.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <rect x="85" y="68" width="14" height="24" rx="7" fill="#263449" />
                  <circle cx="92" cy="92" r="6" fill="#F8D2B8" />
                  {/* Tablet Kaca Hijau Transparan */}
                  {!isClimbing && (
                    <rect
                      x="88"
                      y="79"
                      width="13"
                      height="17"
                      rx="3"
                      transform="rotate(-14 88 79)"
                      fill="rgba(52, 211, 153, 0.35)"
                      stroke="#6EE7B7"
                      strokeWidth="1.4"
                    />
                  )}
                </motion.g>

                {/* KEPALA & HOODIE CHIBI */}
                <motion.g
                  style={{ originX: '60px', originY: '62px' }}
                  animate={
                    isSleeping
                      ? { rotate: [6, 11, 6] }
                      : isWaving
                      ? { rotate: [-5, 5, -5] }
                      : { rotate: [-1.5, 1.5, -1.5] }
                  }
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {/* Band Headphone Atas */}
                  <path
                    d="M23 41 C23 14, 97 14, 97 41"
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M27 36 C30 17, 90 17, 93 36"
                    fill="none"
                    stroke="#34D399"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />

                  {/* Tudung Hoodie Luar */}
                  <rect x="26" y="16" width="68" height="54" rx="27" fill="url(#hoodieGrad)" />

                  {/* Wajah Chibi */}
                  <rect x="33" y="23" width="54" height="42" rx="21" fill="url(#faceGrad)" />

                  {/* Earcup Headphone Kiri & Kanan */}
                  <rect x="20" y="34" width="9" height="20" rx="4.5" fill="#1E293B" />
                  <line x1="23" y1="38" x2="23" y2="50" stroke="#34D399" strokeWidth="2" strokeLinecap="round" />
                  <rect x="91" y="34" width="9" height="20" rx="4.5" fill="#1E293B" />
                  <line x1="97" y1="38" x2="97" y2="50" stroke="#34D399" strokeWidth="2" strokeLinecap="round" />

                  {/* Pipi Merona */}
                  <ellipse cx="42" cy="50" rx="4.5" ry="2.6" fill="#F87171" opacity="0.35" />
                  <ellipse cx="78" cy="50" rx="4.5" ry="2.6" fill="#F87171" opacity="0.35" />

                  {/* Alis */}
                  <path d="M43 34 Q47 32 51 34" stroke="#5C3D2E" strokeWidth="2" strokeLinecap="round" fill="none" />
                  <path d="M69 34 Q73 32 77 34" stroke="#5C3D2E" strokeWidth="2" strokeLinecap="round" fill="none" />

                  {/* MATA (Ikut kursor, berkedip, atau terpejam saat tidur) */}
                  {isSleeping ? (
                    <>
                      <path d="M42 43 Q47 47 52 43" stroke="#3E2723" strokeWidth="2.3" strokeLinecap="round" fill="none" />
                      <path d="M68 43 Q73 47 78 43" stroke="#3E2723" strokeWidth="2.3" strokeLinecap="round" fill="none" />
                    </>
                  ) : blink ? (
                    <>
                      <line x1="42" y1="43" x2="52" y2="43" stroke="#3E2723" strokeWidth="2.4" strokeLinecap="round" />
                      <line x1="68" y1="43" x2="78" y2="43" stroke="#3E2723" strokeWidth="2.4" strokeLinecap="round" />
                    </>
                  ) : (
                    <>
                      {/* Mata Kiri */}
                      <circle cx="47" cy="43" r="5.6" fill="#231815" />
                      <circle cx={45.5 + eyeOffset.x} cy={41.2 + eyeOffset.y} r="2" fill="#FFFFFF" />
                      <circle cx={48.8 + eyeOffset.x} cy={44.6 + eyeOffset.y} r="0.9" fill="#FFFFFF" />

                      {/* Mata Kanan */}
                      <circle cx="73" cy="43" r="5.6" fill="#231815" />
                      <circle cx={71.5 + eyeOffset.x} cy={41.2 + eyeOffset.y} r="2" fill="#FFFFFF" />
                      <circle cx={74.8 + eyeOffset.x} cy={44.6 + eyeOffset.y} r="0.9" fill="#FFFFFF" />
                    </>
                  )}

                  {/* Mulut (Tersenyum / Menguap kecil saat tidur) */}
                  {isSleeping ? (
                    <circle cx="60" cy="54" r="2.4" fill="#D9776C" />
                  ) : (
                    <path
                      d="M55 52 Q60 57 65 52 Z"
                      fill="#D96B6B"
                      stroke="#B84A4A"
                      strokeWidth="1"
                      strokeLinejoin="round"
                    />
                  )}
                </motion.g>
              </motion.g>
            </svg>
          </div>
        </div>
      )}
    </>
  );
}
