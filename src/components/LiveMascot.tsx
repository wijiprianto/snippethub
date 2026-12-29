'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type MascotState = 'WALKING' | 'CLIMBING' | 'SITTING' | 'SLEEPING' | 'DRAGGING' | 'FALLING';

const TIPS = [
  'Tekan Ctrl+K buat cari cepat!',
  'Istirahat bentar, minum air dulu~',
  'Cobain fitur Live Sandbox yuk!',
  'Kode rapi = hidup tenang <>',
  'Klik & seret aku ke atas kartu!',
];

export default function LiveMascot() {
  const [visible, setVisible] = useState(true);
  const [state, setState] = useState<MascotState>('WALKING');
  const [pos, setPos] = useState({ x: 80, y: 0 });
  const [dir, setDir] = useState<1 | -1>(1);
  const [bubble, setBubble] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  const stateRef = useRef<MascotState>('WALKING');
  const posRef = useRef({ x: 80, y: 0 });
  const dirRef = useRef<1 | -1>(1);
  const targetSurfaceRef = useRef<{ top: number; left: number; right: number } | null>(null);
  const stateTimerRef = useRef<number>(0);
  const dragOffsetRef = useRef({ x: 0, y: 0 });

  const SIZE = 74;

  useEffect(() => {
    setMounted(true);
    const startY = window.innerHeight - SIZE;
    posRef.current = { x: 96, y: startY };
    setPos({ x: 96, y: startY });
  }, []);

  const findPlatformUnderOrNear = (x: number, y: number, mode: 'climb' | 'land') => {
    const candidates = Array.from(
      document.querySelectorAll('article, aside, .card-hover-smooth, [data-mascot-perch]')
    );
    const centerX = x + SIZE / 2;
    const footY = y + SIZE;

    let best: { top: number; left: number; right: number; dist: number } | null = null;

    for (const el of candidates) {
      const rect = el.getBoundingClientRect();
      if (rect.width < 90 || rect.height < 40) continue;
      if (rect.top < 70 || rect.top > window.innerHeight - 30) continue;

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
        if (dist < 110 && (!best || dist < best.dist)) {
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
        const speed = 52;
        x += dirRef.current * speed * dt;

        const surf = targetSurfaceRef.current;
        if (surf) {
          y = surf.top - SIZE + 8;
          if (x <= surf.left - 6) {
            x = surf.left - 6;
            dirRef.current = 1;
            setDir(1);
          } else if (x + SIZE >= surf.right + 6) {
            x = surf.right - SIZE + 6;
            dirRef.current = -1;
            setDir(-1);
          }
          if (stateTimerRef.current > 4.5 && Math.random() < 0.015) {
            targetSurfaceRef.current = null;
            stateRef.current = 'FALLING';
            setState('FALLING');
            stateTimerRef.current = 0;
          } else if (stateTimerRef.current > 3.5 && Math.random() < 0.02) {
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

          if (stateTimerRef.current > 4 && Math.random() < 0.018) {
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
            } else if (Math.random() < 0.5) {
              stateRef.current = 'SITTING';
              setState('SITTING');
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
          const targetY = surf.top - SIZE + 8;
          y -= 68 * dt;
          if (y <= targetY) {
            y = targetY;
            x = Math.max(surf.left + 6, Math.min(surf.right - SIZE - 6, x + dirRef.current * 14));
            stateRef.current = 'SITTING';
            setState('SITTING');
            stateTimerRef.current = 0;
            if (Math.random() < 0.55) {
              setBubble(TIPS[Math.floor(Math.random() * TIPS.length)]);
              setTimeout(() => setBubble(null), 3500);
            }
          }
        }
      } else if (curState === 'SITTING') {
        if (stateTimerRef.current > 6.5) {
          if (Math.random() < 0.55) {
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
          stateRef.current = 'WALKING';
          setState('WALKING');
          stateTimerRef.current = 0;
        }
      } else if (curState === 'FALLING') {
        y += 340 * dt;
        const landed = findPlatformUnderOrNear(x, y, 'land');
        if (landed && y + SIZE >= landed.top) {
          y = landed.top - SIZE + 8;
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
          onDoubleClick={() => {
            stateRef.current = 'WALKING';
            setState('WALKING');
            setBubble('Halo! Aku siap nemenin ngoding!');
            setTimeout(() => setBubble(null), 3000);
          }}
          style={{
            transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
            width: SIZE,
            height: SIZE,
          }}
          className="fixed top-0 left-0 z-50 select-none cursor-grab active:cursor-grabbing touch-none"
        >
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

          {state === 'SLEEPING' && (
            <div className="absolute -top-5 right-0 pointer-events-none font-mono font-bold text-emerald-600 text-xs">
              <motion.span
                animate={{ opacity: [0, 1, 0], y: [0, -14], x: [0, 6] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                className="inline-block"
              >
                Zzz...
              </motion.span>
            </div>
          )}

          <motion.div
            animate={
              state === 'WALKING'
                ? { y: [0, -4, 0], rotate: [dir * -3, dir * 3, dir * -3] }
                : state === 'CLIMBING'
                ? { x: [-2, 2, -2], rotate: [dir * -8, dir * 8, dir * -8] }
                : state === 'SITTING'
                ? { scaleY: [1, 0.96, 1], y: [2, 3, 2] }
                : state === 'SLEEPING'
                ? { rotate: dir * 14, scaleY: 0.93, y: 5 }
                : state === 'DRAGGING'
                ? { rotate: [-6, 6, -6], scale: 1.08 }
                : { rotate: 0 }
            }
            transition={{
              duration: state === 'WALKING' ? 0.45 : state === 'CLIMBING' ? 0.35 : 1.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-full h-full flex items-center justify-center"
          >
            <img
              src="/mascot.png"
              alt="Snippet.Hub Mascot"
              draggable={false}
              style={{ transform: `scaleX(${dir})` }}
              className="w-full h-full object-contain drop-shadow-[0_6px_10px_rgba(15,23,42,0.22)]"
            />
          </motion.div>
        </div>
      )}
    </>
  );
}
