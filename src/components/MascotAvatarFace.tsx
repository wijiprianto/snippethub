'use client';

import React, { useEffect, useRef } from 'react';

interface MascotAvatarFaceProps {
  size?: number;
  className?: string;
}

export function MascotAvatarFace({ size = 40, className = '' }: MascotAvatarFaceProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = size / 2;
    const cy = size / 2 + 1;
    const r = size * 0.42;

    ctx.clearRect(0, 0, size, size);

    // Headphone / band belakang
    ctx.strokeStyle = '#141d2b';
    ctx.lineWidth = Math.max(2.5, size * 0.08);
    ctx.beginPath();
    ctx.arc(cx, cy - 1, r * 1.04, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();

    // Tudung hoodie
    ctx.fillStyle = '#223044';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    // Earcup kiri & kanan + aksen emerald
    [-1, 1].forEach((dir) => {
      const ex = cx + dir * (r * 0.98);
      ctx.fillStyle = '#141d2b';
      ctx.beginPath();
      ctx.ellipse(ex, cy, r * 0.22, r * 0.34, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = Math.max(1.4, size * 0.04);
      ctx.beginPath();
      ctx.arc(ex + dir * (r * 0.05), cy, r * 0.14, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Kulit wajah chibi
    ctx.fillStyle = '#ffe0c8';
    ctx.beginPath();
    ctx.ellipse(cx, cy + r * 0.08, r * 0.72, r * 0.64, 0, 0, Math.PI * 2);
    ctx.fill();

    // Blush pipi
    ctx.fillStyle = 'rgba(248, 113, 113, 0.38)';
    ctx.beginPath();
    ctx.ellipse(cx - r * 0.44, cy + r * 0.22, r * 0.16, r * 0.09, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + r * 0.44, cy + r * 0.22, r * 0.16, r * 0.09, 0, 0, Math.PI * 2);
    ctx.fill();

    // Mata + highlight
    [-1, 1].forEach((dir) => {
      const ex = cx + dir * (r * 0.28);
      const ey = cy + r * 0.04;
      ctx.fillStyle = '#1e1310';
      ctx.beginPath();
      ctx.arc(ex, ey, r * 0.15, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ex - r * 0.05, ey - r * 0.05, r * 0.055, 0, Math.PI * 2);
      ctx.fill();
    });

    // Mulut senyum
    ctx.strokeStyle = '#9f3a38';
    ctx.lineWidth = Math.max(1.5, size * 0.045);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy + r * 0.22, r * 0.16, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }, [size]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size }}
      className={`rounded-full shrink-0 ${className}`}
      aria-label="Muka maskot"
    />
  );
}