'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import mermaid from 'mermaid';
import { ZoomIn, ZoomOut, RotateCcw, GitBranch, Move } from 'lucide-react';

interface MermaidRendererProps {
  chartDefinition: string;
}

export default function MermaidRenderer({ chartDefinition }: MermaidRendererProps) {
  const uniqueId = useId().replace(/:/g, '_');
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [svgContent, setSvgContent] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number }>({
    x: 0,
    y: 0,
    panX: 0,
    panY: 0,
  });

  const clampZoom = (val: number) => Math.min(3, Math.max(0.4, Number(val.toFixed(2))));

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const onNativeWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        e.stopPropagation();
        const delta = e.deltaY < 0 ? 0.12 : -0.12;
        setZoom((z) => clampZoom(z + delta));
      } else {
        e.preventDefault();
        setPan((p) => ({
          x: p.x - e.deltaX,
          y: p.y - e.deltaY,
        }));
      }
    };

    el.addEventListener('wheel', onNativeWheel, { passive: false });
    return () => el.removeEventListener('wheel', onNativeWheel);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const renderDiagram = async () => {
      const trimmed = (chartDefinition || '').trim();
      if (!trimmed) {
        setSvgContent('');
        setError(null);
        return;
      }
      try {
        mermaid.initialize({
          startOnLoad: false,
          theme: 'default',
          securityLevel: 'loose',
        });
        const { svg } = await mermaid.render('mermaid_' + uniqueId + '_' + Date.now(), trimmed);
        if (!cancelled) {
          setSvgContent(svg);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          const msg = err instanceof Error ? err.message : 'Sintaks diagram Mermaid tidak valid.';
          setError(msg);
        }
      }
    };
    renderDiagram();
    return () => {
      cancelled = true;
    };
  }, [chartDefinition, uniqueId]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setPan({
      x: dragStartRef.current.panX + (e.clientX - dragStartRef.current.x),
      y: dragStartRef.current.panY + (e.clientY - dragStartRef.current.y),
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  return (
    <div className="w-full h-full flex flex-col bg-white overflow-hidden">
      {/* Toolbar */}
      <div className="shrink-0 px-4 py-2.5 bg-zinc-50/80 border-b border-zinc-200 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <GitBranch className="w-4 h-4 text-blue-600 shrink-0" />
          <span className="text-xs font-semibold text-zinc-800 truncate">Mermaid Diagram Preview</span>
          <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-zinc-400 pl-2 border-l border-zinc-200">
            <Move className="w-3 h-3" />
            Drag untuk geser ? Ctrl+Scroll zoom
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setZoom((z) => clampZoom(z - 0.15))}
            aria-label="Zoom Out"
            title="Zoom Out"
            className="w-7 h-7 rounded-lg bg-white hover:bg-zinc-100 border border-zinc-200 text-zinc-700 flex items-center justify-center transition cursor-pointer"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>

          <span className="font-mono text-xs font-medium text-zinc-700 min-w-[44px] text-center select-none">
            {Math.round(zoom * 100)}%
          </span>

          <button
            type="button"
            onClick={() => setZoom((z) => clampZoom(z + 0.15))}
            aria-label="Zoom In"
            title="Zoom In"
            className="w-7 h-7 rounded-lg bg-white hover:bg-zinc-100 border border-zinc-200 text-zinc-700 flex items-center justify-center transition cursor-pointer"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset Posisi & Zoom"
            title="Reset Posisi & Zoom (100%)"
            className="w-7 h-7 rounded-lg bg-white hover:bg-zinc-100 border border-zinc-200 text-zinc-700 flex items-center justify-center transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Viewport Terkunci */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          backgroundImage: 'radial-gradient(#e4e4e7 1px, transparent 1px)',
          backgroundSize: '18px 18px',
          touchAction: 'none',
        }}
        className={
          isDragging
            ? 'relative flex-1 min-h-[380px] w-full overflow-hidden select-none cursor-grabbing flex items-center justify-center'
            : 'relative flex-1 min-h-[380px] w-full overflow-hidden select-none cursor-grab flex items-center justify-center'
        }
      >
        {error ? (
          <div className="p-6 flex items-center justify-center">
            <div className="max-w-md rounded-xl bg-rose-50 border border-rose-200 p-4 text-xs text-rose-700 font-mono whitespace-pre-wrap select-text">
              {error}
            </div>
          </div>
        ) : svgContent ? (
          <div
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: 'center center',
            }}
            className="pointer-events-none select-none [&_svg]:max-w-none"
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        ) : (
          <p className="text-xs text-zinc-400">Menunggu definisi diagram Mermaid...</p>
        )}
      </div>
    </div>
  );
}
