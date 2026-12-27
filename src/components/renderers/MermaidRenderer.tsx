'use client';

import React, { useEffect, useId, useState } from 'react';
import mermaid from 'mermaid';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

interface MermaidRendererProps {
  chartDefinition: string;
}

export default function MermaidRenderer({ chartDefinition }: MermaidRendererProps) {
  const uniqueId = useId().replace(/:/g, '_');
  const [svgOutput, setSvgOutput] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);

  useEffect(() => {
    let isMounted = true;
    mermaid.initialize({
      startOnLoad: false,
      theme: 'dark',
      securityLevel: 'loose',
      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    });

    const renderDiagram = async () => {
      try {
        setErrorMsg(null);
        const { svg } = await mermaid.render(`mermaid_${uniqueId}`, chartDefinition);
        if (isMounted) setSvgOutput(svg);
      } catch (err: unknown) {
        if (isMounted) {
          setErrorMsg(err instanceof Error ? err.message : 'Syntax Mermaid tidak valid.');
        }
      }
    };

    renderDiagram();
    return () => {
      isMounted = false;
    };
  }, [chartDefinition, uniqueId]);

  return (
    <div className="flex flex-col h-full bg-[#09090B]">
      {/* Toolbar Zoom Brutalist */}
      <div className="flex items-center justify-between px-3 py-2 bg-black border-b-2 border-white">
        <span className="font-mono text-xs font-black uppercase text-[#22D3EE]">
          MERMAID_DIAGRAM_CANVAS
        </span>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.15).toFixed(2)))}
            className="p-1 bg-[#121215] border border-zinc-700 hover:border-white text-zinc-200"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="font-mono text-[11px] font-bold text-[#FACC15] w-12 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom((z) => Math.min(2, +(z + 0.15).toFixed(2)))}
            className="p-1 bg-[#121215] border border-zinc-700 hover:border-white text-zinc-200"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setZoom(1)}
            className="p-1 bg-[#121215] border border-zinc-700 hover:border-white text-zinc-200 ml-1"
            title="Reset Zoom"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Canvas Diagram */}
      <div className="flex-1 overflow-auto p-6 flex items-center justify-center bg-[#09090B]">
        {errorMsg ? (
          <div className="font-mono text-xs font-bold text-white bg-rose-600 border-2 border-white p-3 max-w-md">
            [SYNTAX ERROR] {errorMsg}
          </div>
        ) : (
          <div
            style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}
            className="transition-transform duration-150"
            dangerouslySetInnerHTML={{ __html: svgOutput }}
          />
        )}
      </div>
    </div>
  );
}