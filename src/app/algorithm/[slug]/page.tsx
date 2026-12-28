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

const FLOWCHART_DEF = [
  'flowchart TD',
  '    A[Start: low = 0, high = n - 1] --> B{low <= high ?}',
  '    B -- Tidak --> C[Return -1 Not Found]',
  '    B -- Ya --> D[mid = low + high / 2]',
  '    D --> E{arr mid == target ?}',
  '    E -- Ya --> F[Return mid]',
  '    E -- Tidak --> G{arr mid < target ?}',
  '    G -- Ya --> H[low = mid + 1]',
  '    G -- Tidak --> I[high = mid - 1]',
  '    H --> B',
  '    I --> B',
].join('\n');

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
    <div className="flex-1 max-w-[1600px] mx-auto w-full p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
      <aside className="lg:col-span-3 bg-white rounded-2xl border border-zinc-200 shadow-2xs p-5 space-y-5">
        <div className="flex items-center gap-2 text-xs font-semibold text-zinc-900 border-b border-zinc-100 pb-3">
          <Activity className="w-4 h-4 text-emerald-600" />
          <span>Execution State (Trace)</span>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <div className="text-[11px] font-medium text-zinc-500 mb-1.5">Input Array</div>
            <div className="font-mono bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2 text-zinc-800">
              [2, 5, 8, 12, 16, 23, 38, 56]
            </div>
          </div>
          <div>
            <div className="text-[11px] font-medium text-zinc-500 mb-1.5">Target Nilai</div>
            <div className="font-mono bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-amber-900 font-semibold">
              23
            </div>
          </div>
        </div>

        <div className="space-y-2 pt-3 border-t border-zinc-100 font-mono text-xs">
          <div className="flex items-center justify-between bg-zinc-50 border border-zinc-200/80 rounded-xl px-3 py-2">
            <span className="text-zinc-500">low</span>
            <span className="text-zinc-900 font-semibold">{currentTrace.low}</span>
          </div>
          <div className="flex items-center justify-between bg-zinc-50 border border-zinc-200/80 rounded-xl px-3 py-2">
            <span className="text-zinc-500">high</span>
            <span className="text-zinc-900 font-semibold">{currentTrace.high}</span>
          </div>
          <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
            <span className="text-emerald-800">mid (arr[{currentTrace.mid}])</span>
            <span className="text-emerald-700 font-semibold">{currentTrace.midVal}</span>
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <button
            onClick={() => setStepIndex((prev) => (prev + 1) % TRACE_STEPS.length)}
            className="flex-1 flex items-center justify-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-medium py-2.5 px-3 rounded-xl transition cursor-pointer"
          >
            <StepForward className="w-4 h-4 text-emerald-400" />
            <span>Step ({stepIndex + 1}/{TRACE_STEPS.length})</span>
          </button>
          <button
            onClick={() => setStepIndex(0)}
            className="p-2.5 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-700 rounded-xl transition cursor-pointer"
            title="Reset Trace"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </aside>

      <section className="lg:col-span-4 bg-white rounded-2xl border border-zinc-200 shadow-2xs flex flex-col overflow-hidden">
        <div className="px-4 py-3 bg-[#0F172A] border-b border-slate-800 flex items-center justify-between">
          <span className="font-mono text-xs font-medium text-slate-200">
            binary_search.py
          </span>
          <span className="font-mono text-[11px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-md">
            O(log n)
          </span>
        </div>

        <div className="flex-1 p-4 bg-[#0B1120] font-mono text-xs space-y-1">
          {PYTHON_LINES.map((line, idx) => {
            const lineNumber = idx + 1;
            const isHighlighted = lineNumber === currentTrace.activeLine;
            return (
              <div
                key={lineNumber}
                className={
                  isHighlighted
                    ? 'px-3 py-1.5 rounded-lg flex items-center gap-3 bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 font-medium transition'
                    : 'px-3 py-1.5 rounded-lg flex items-center gap-3 text-slate-400 transition'
                }
              >
                <span className={isHighlighted ? 'text-emerald-400 w-4' : 'text-slate-600 w-4'}>
                  {lineNumber}
                </span>
                <pre className="overflow-x-auto">{line}</pre>
              </div>
            );
          })}
        </div>

        <div className="p-3.5 bg-amber-50 border-t border-amber-200/80 text-xs text-amber-900 leading-relaxed">
          {currentTrace.note}
        </div>
      </section>

      <section className="lg:col-span-5 min-h-[450px] bg-white rounded-2xl border border-zinc-200 shadow-2xs flex flex-col overflow-hidden">
        <div className="px-4 py-3 border-b border-zinc-100 flex items-center gap-2 text-xs font-semibold text-zinc-800">
          <GitBranch className="w-4 h-4 text-emerald-600" />
          <span>Flowchart Algoritma (Mermaid)</span>
        </div>
        <div className="flex-1">
          <MermaidRenderer chartDefinition={FLOWCHART_DEF} />
        </div>
      </section>
    </div>
  );
}
