'use client';

import React, { useState } from 'react';
import { StepForward, RotateCcw, GitBranch, Activity } from 'lucide-react';
import MermaidRenderer from '@/components/renderers/MermaidRenderer';

const TRACE_STEPS = [
  {
    step: 1,
    activeLine: 5,
    low: 0,
    high: 7,
    mid: 3,
    midVal: 12,
    note: 'Iterasi 1: arr[3] = 12 lebih kecil dari target (23), geser low = mid + 1 (4).',
  },
  {
    step: 2,
    activeLine: 7,
    low: 4,
    high: 7,
    mid: 5,
    midVal: 23,
    note: 'Iterasi 2: arr[5] = 23 sama dengan target! Kembalikan indeks 5.',
  },
  {
    step: 3,
    activeLine: 6,
    low: 4,
    high: 7,
    mid: 5,
    midVal: 23,
    note: 'Selesai: Target 23 ditemukan hanya dalam 2 langkah (Kompleksitas O(log n)).',
  },
];

const FLOWCHART_DEF = `flowchart TD
    A[Start: low = 0, high = n - 1] --> B{low <= high ?}
    B -- Tidak --> C[Return -1 Not Found]
    B -- Ya --> D[mid = low + high / 2]
    D --> E{arr mid == target ?}
    E -- Ya --> F[Return mid]
    E -- Tidak --> G{arr mid < target ?}
    G -- Ya --> H[low = mid + 1]
    G -- Tidak --> I[high = mid - 1]
    H --> B
    I --> B`;

const PYTHON_LINES = [
  'def binary_search(arr, target):',
  '    low, high = 0, len(arr) - 1',
  '    while low <= high:',
  '        mid = (low + high) // 2',
  '        if arr[mid] < target: low = mid + 1',
  '        elif arr[mid] == target: return mid',
  '        else: high = mid - 1',
  '    return -1',
];

export default function AlgorithmVisualizerPage() {
  const [stepIndex, setStepIndex] = useState(0);
  const currentTrace = TRACE_STEPS[stepIndex];

  return (
    <div className="flex-1 max-w-[1600px] mx-auto w-full p-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
      <aside className="lg:col-span-3 brutal-card p-4 space-y-4">
        <div className="flex items-center gap-2 font-mono text-xs font-black uppercase text-[#FB923C] border-b-2 border-zinc-800 pb-2">
          <Activity className="w-4 h-4" />
          EXECUTION STATE (TRACE)
        </div>

        <div className="space-y-2 text-xs">
          <div className="font-mono text-zinc-400 font-bold">INPUT ARRAY:</div>
          <div className="font-mono bg-black border-2 border-zinc-700 p-2.5 text-white">
            [2, 5, 8, 12, 16, 23, 38, 56]
          </div>
          <div className="font-mono text-zinc-400 font-bold pt-1">TARGET:</div>
          <div className="font-mono bg-[#FACC15] border-2 border-white px-3 py-1.5 text-black font-black">
            23
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t-2 border-zinc-800 font-mono text-xs">
          <div className="flex justify-between bg-black border border-zinc-700 px-3 py-2">
            <span className="text-zinc-400">low</span>
            <span className="text-[#22D3EE] font-black">{currentTrace.low}</span>
          </div>
          <div className="flex justify-between bg-black border border-zinc-700 px-3 py-2">
            <span className="text-zinc-400">high</span>
            <span className="text-[#22D3EE] font-black">{currentTrace.high}</span>
          </div>
          <div className="flex justify-between bg-black border-2 border-[#FB923C] px-3 py-2">
            <span className="text-zinc-300">mid (arr[{currentTrace.mid}])</span>
            <span className="text-[#FB923C] font-black">{currentTrace.midVal}</span>
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <button
            onClick={() => setStepIndex((prev) => (prev + 1) % TRACE_STEPS.length)}
            className="flex-1 flex items-center justify-center gap-1.5 bg-[#A3E635] hover:bg-[#bef264] text-black font-mono text-xs font-black uppercase py-2.5 brutal-btn"
          >
            <StepForward className="w-4 h-4" />
            STEP ({stepIndex + 1}/{TRACE_STEPS.length})
          </button>
          <button
            onClick={() => setStepIndex(0)}
            className="p-2.5 bg-black border-2 border-white text-white hover:bg-zinc-900"
            title="Reset Trace"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </aside>

      <section className="lg:col-span-4 brutal-card flex flex-col overflow-hidden">
        <div className="px-4 py-2.5 bg-black border-b-2 border-white flex items-center justify-between">
          <span className="font-mono text-xs font-black text-white">
            binary_search.py
          </span>
          <span className="font-mono text-[11px] font-black bg-[#FB923C] text-black px-2 py-0.5">
            O(log n)
          </span>
        </div>

        <div className="flex-1 p-4 bg-[#09090B] font-mono text-xs space-y-1">
          {PYTHON_LINES.map((line, idx) => {
            const lineNumber = idx + 1;
            const isHighlighted = lineNumber === currentTrace.activeLine;
            return (
              <div
                key={lineNumber}
                className={`px-3 py-1.5 flex items-center gap-3 transition ${
                  isHighlighted
                    ? 'bg-[#FB923C] text-black font-bold border-2 border-white'
                    : 'text-zinc-300'
                }`}
              >
                <span className={isHighlighted ? 'text-black w-4' : 'text-zinc-600 w-4'}>
                  {lineNumber}
                </span>
                <pre className="overflow-x-auto">{line}</pre>
              </div>
            );
          })}
        </div>

        <div className="p-3.5 bg-black border-t-2 border-white font-mono text-xs text-[#FACC15]">
          {currentTrace.note}
        </div>
      </section>

      <section className="lg:col-span-5 min-h-[450px] flex flex-col gap-2">
        <div className="flex items-center gap-2 font-mono text-xs font-black uppercase text-white px-1">
          <GitBranch className="w-4 h-4 text-[#22D3EE]" />
          FLOWCHART ALGORITMA (MERMAID)
        </div>
        <div className="flex-1 brutal-card-cyan">
          <MermaidRenderer chartDefinition={FLOWCHART_DEF} />
        </div>
      </section>
    </div>
  );
}