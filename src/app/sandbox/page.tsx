'use client';

import React, { useState } from 'react';
import { Play, Terminal, Code2, Eye, RotateCcw, Sparkles, AlertTriangle, CheckCircle2 } from 'lucide-react';
import UiSandboxIframe from '@/components/renderers/UiSandboxIframe';
import MermaidRenderer from '@/components/renderers/MermaidRenderer';
import ErdCanvasRenderer from '@/components/renderers/ErdCanvasRenderer';

type SandboxTarget = {
  id: string;
  label: string;
  category: 'Eksekusi Konsol' | 'Visualisasi Langsung';
  mode: 'terminal_run' | 'ui_preview' | 'diagram_mermaid' | 'diagram_erd';
  language: string;
  starterCode: string;
  templateCode: string;
};

type LogEntry = { type: 'info' | 'stdout' | 'error'; text: string };

const COMMENT_PLACEHOLDER: Record<string, string> = {
  html: '<!-- Tulis struktur HTML & Tailwind di sini, lalu klik RENDER -->',
  mermaid: '%% Tulis sintaks diagram Mermaid (mis. flowchart TD) di sini',
  dbml: '// Tulis skema DBML (mis. Table users { id int [pk] }) di sini',
  python: '# Tulis kode Python di sini, lalu klik JALANKAN',
  bash: '#!/usr/bin/env bash\n# Tulis perintah shell di sini',
};

const SANDBOX_TARGETS: SandboxTarget[] = [
  { id: 'html', label: 'HTML5 + Tailwind CSS (Live UI)', category: 'Visualisasi Langsung', mode: 'ui_preview', language: 'html', starterCode: '', templateCode: '<section class="p-4 bg-zinc-900 border border-white text-white font-mono text-xs">Halo Sandbox</section>' },
  { id: 'mermaid', label: 'Mermaid.js (Flowchart & Sequence)', category: 'Visualisasi Langsung', mode: 'diagram_mermaid', language: 'mermaid', starterCode: '', templateCode: 'flowchart TD\n  A[Mulai] --> B[Selesai]' },
  { id: 'dbml', label: 'DBML (Diagram Relasi Basis Data)', category: 'Visualisasi Langsung', mode: 'diagram_erd', language: 'dbml', starterCode: '', templateCode: 'Table users {\n  id int [pk]\n  email varchar\n}' },
  { id: 'python', label: 'Python 3', category: 'Eksekusi Konsol', mode: 'terminal_run', language: 'python', starterCode: '', templateCode: 'print("Halo Python")' },
  { id: 'javascript', label: 'JavaScript (Node.js)', category: 'Eksekusi Konsol', mode: 'terminal_run', language: 'javascript', starterCode: '', templateCode: 'console.log("Halo JS");' },
  { id: 'typescript', label: 'TypeScript', category: 'Eksekusi Konsol', mode: 'terminal_run', language: 'typescript', starterCode: '', templateCode: 'const msg: string = "Halo TS";\nconsole.log(msg);' },
  { id: 'go', label: 'Go (Golang)', category: 'Eksekusi Konsol', mode: 'terminal_run', language: 'go', starterCode: '', templateCode: 'package main\nimport "fmt"\nfunc main(){ fmt.Println("Halo Go") }' },
  { id: 'rust', label: 'Rust', category: 'Eksekusi Konsol', mode: 'terminal_run', language: 'rust', starterCode: '', templateCode: 'fn main(){ println!("Halo Rust"); }' },
  { id: 'cpp', label: 'C++', category: 'Eksekusi Konsol', mode: 'terminal_run', language: 'cpp', starterCode: '', templateCode: '#include <iostream>\nint main(){ std::cout << "Halo C++\\n"; return 0; }' },
  { id: 'java', label: 'Java', category: 'Eksekusi Konsol', mode: 'terminal_run', language: 'java', starterCode: '', templateCode: 'public class Main { public static void main(String[] args){ System.out.println("Halo Java"); } }' },
  { id: 'dart', label: 'Dart', category: 'Eksekusi Konsol', mode: 'terminal_run', language: 'dart', starterCode: '', templateCode: 'void main(){ print("Halo Dart"); }' },
  { id: 'kotlin', label: 'Kotlin', category: 'Eksekusi Konsol', mode: 'terminal_run', language: 'kotlin', starterCode: '', templateCode: 'fun main(){ println("Halo Kotlin") }' },
  { id: 'swift', label: 'Swift', category: 'Eksekusi Konsol', mode: 'terminal_run', language: 'swift', starterCode: '', templateCode: 'print("Halo Swift")' },
  { id: 'php', label: 'PHP 8', category: 'Eksekusi Konsol', mode: 'terminal_run', language: 'php', starterCode: '', templateCode: '<?php echo "Halo PHP\\n";' },
  { id: 'bash', label: 'Bash / Linux Shell', category: 'Eksekusi Konsol', mode: 'terminal_run', language: 'bash', starterCode: '', templateCode: 'echo "Halo Bash"' },
];

function validateVisualSyntax(mode: SandboxTarget['mode'], source: string): string | null {
  const trimmed = source.trim();
  if (!trimmed) return 'Kode tidak boleh kosong.';
  if (mode === 'diagram_mermaid' && !/^(flowchart|graph|sequencediagram|classdiagram|statediagram|erdiagram|gantt|pie)\b/i.test(trimmed)) {
    return 'Sintaks Mermaid tidak valid.';
  }
  if (mode === 'diagram_erd' && (!/Table\s+\w+\s*\{/i.test(trimmed) || (trimmed.match(/\{/g)?.length ?? 0) !== (trimmed.match(/\}/g)?.length ?? 0))) {
    return 'Sintaks DBML tidak valid.';
  }
  if (mode === 'ui_preview' && (!trimmed.includes('<') || !trimmed.includes('>'))) {
    return 'Sintaks HTML tidak valid.';
  }
  return null;
}

export default function FreeSandboxPage() {
  const [target, setTarget] = useState<SandboxTarget>(SANDBOX_TARGETS[0]);
  const [code, setCode] = useState('');
  const [logs, setLogs] = useState<LogEntry[]>([{ type: 'info', text: '$ sandbox siap.' }]);
  const [running, setRunning] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const [ok, setOk] = useState(false);

  const runCode = async () => {
    setErrMsg(null);
    setOk(false);
    if (target.mode !== 'terminal_run') {
      const vErr = validateVisualSyntax(target.mode, code);
      if (vErr) { setErrMsg(vErr); setLogs((p) => [...p, { type: 'error', text: vErr }]); return; }
      setOk(true);
      setLogs((p) => [...p, { type: 'stdout', text: '[OK] Visualisasi diperbarui.' }]);
      return;
    }
    if (!code.trim()) { setErrMsg('Kode kosong.'); return; }
    setRunning(true);
    try {
      const res = await fetch('/api/execute', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ language: target.language, code }) });
      const data = await res.json();
      const stderr = (data.stderr || data.error || '').trim();
      if (!res.ok || stderr || (data.exitCode ?? 0) !== 0) {
        const msg = stderr || `Exit code ${data.exitCode}`;
        setErrMsg(msg);
        setLogs((p) => [...p, { type: 'error', text: msg }]);
      } else {
        setOk(true);
        setLogs((p) => [...p, { type: 'stdout', text: (data.stdout || '').trim() || '(tanpa output)' }]);
      }
    } catch {
      setErrMsg('Gagal menghubungi /api/execute.');
    } finally {
      setRunning(false);
    }
  };

  const placeholder = `${COMMENT_PLACEHOLDER[target.language] ?? '// Tulis kode di sini, lalu klik JALANKAN'}\n\n[ _ ]  MENUNGGU INPUT KODE`;

  return (
    <main className="flex flex-col max-w-[1600px] mx-auto w-full lg:h-[calc(100vh-64px)] lg:overflow-hidden">
      <header className="shrink-0 px-4 py-2 bg-[#121215] border-b-2 border-white flex flex-wrap items-center justify-between gap-2">
        <h1 className="font-mono text-xs sm:text-sm font-black uppercase text-white flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#22D3EE]" /> Sandbox Bebas
        </h1>
        <nav className="flex items-center gap-1.5">
          <select value={target.id} onChange={(e) => { const next = SANDBOX_TARGETS.find((t) => t.id === e.target.value); if (next) { setTarget(next); setCode(next.starterCode); setErrMsg(null); setOk(false); } }} className="h-8 bg-black border-2 border-white px-2.5 font-mono text-xs text-[#A3E635]">
            {SANDBOX_TARGETS.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
          </select>
          <button type="button" onClick={() => setCode(target.templateCode)} className="h-8 px-2.5 bg-black border-2 border-zinc-600 font-mono text-[11px] text-zinc-200 flex items-center gap-1">
            <RotateCcw className="w-3 h-3" /> TEMPLAT
          </button>
          <button type="button" onClick={runCode} disabled={running} className="h-8 px-3 bg-[#A3E635] text-black border-2 border-white font-mono text-[11px] font-black flex items-center gap-1">
            <Play className="w-3 h-3 fill-black" /> {running ? 'PROSES...' : target.mode === 'terminal_run' ? 'JALANKAN' : 'RENDER'}
          </button>
        </nav>
      </header>
      <section className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3.5 p-3.5">
        <article className="lg:col-span-5 brutal-card flex flex-col min-h-0 overflow-hidden">
          <header className="shrink-0 px-3 py-2 bg-black border-b-2 border-white font-mono text-xs font-black text-white flex items-center gap-2">
            <Code2 className="w-3.5 h-3.5 text-[#A3E635]" /> EDITOR ({target.language.toUpperCase()})
          </header>
          <section className="relative flex-1 min-h-0 bg-[#09090B]">
            {!code && <pre aria-hidden="true" className="pointer-events-none select-none absolute inset-0 p-3.5 font-mono text-xs leading-6 text-zinc-600 whitespace-pre-wrap">{placeholder}</pre>}
            <textarea value={code} onChange={(e) => { setCode(e.target.value); setErrMsg(null); }} spellCheck={false} className="relative z-10 h-full w-full bg-transparent text-white font-mono text-xs leading-6 p-3.5 focus:outline-none resize-none" />
          </section>
        </article>
        <section className="lg:col-span-7 flex flex-col gap-3.5 min-h-0 overflow-hidden">
          <figure className="flex-1 min-h-0 brutal-card-cyan overflow-hidden m-0 flex flex-col">
            <header className="shrink-0 px-3 py-1.5 bg-black border-b-2 border-white font-mono text-xs font-black text-[#22D3EE] flex items-center gap-2">
              <Eye className="w-3.5 h-3.5" /> VISUALISASI & STATUS
            </header>
            <section className="flex-1 min-h-0 overflow-hidden">
              {target.mode === 'ui_preview' && !errMsg && <UiSandboxIframe htmlCode={code} onConsoleLog={(m) => setLogs((p) => [...p, { type: 'stdout', text: m }])} />}
              {target.mode === 'diagram_mermaid' && !errMsg && <MermaidRenderer chartDefinition={code} />}
              {target.mode === 'diagram_erd' && !errMsg && <ErdCanvasRenderer dbmlCode={code} />}
              {(target.mode === 'terminal_run' || errMsg) && (
                <article className="h-full bg-[#09090B] p-5 flex flex-col items-center justify-center text-center">
                  {errMsg ? <><AlertTriangle className="w-7 h-7 text-rose-400 mb-2" /><pre className="text-xs text-rose-200 bg-rose-950/60 border border-rose-500 p-3 max-w-full whitespace-pre-wrap">{errMsg}</pre></>
                    : ok ? <><CheckCircle2 className="w-7 h-7 text-[#A3E635] mb-2" /><p className="font-mono text-xs text-[#A3E635]">EXIT CODE 0</p></>
                    : <><Terminal className="w-7 h-7 text-[#22D3EE] mb-2" /><p className="font-mono text-xs text-zinc-400">Siap menjalankan {target.language.toUpperCase()}</p></>}
                </article>
              )}
            </section>
          </figure>
          <aside className="h-40 shrink-0 brutal-card-lime flex flex-col overflow-hidden">
            <header className="shrink-0 px-3 py-1.5 bg-black border-b-2 border-white flex items-center justify-between font-mono text-xs font-black text-white">
              <span>KONSOL</span>
              <button type="button" onClick={() => { setLogs([]); setErrMsg(null); setOk(false); }} className="text-zinc-400 hover:text-white">[ BERSIHKAN ]</button>
            </header>
            <output className="flex-1 p-2.5 bg-[#09090B] font-mono text-xs overflow-y-auto block space-y-1">
              {logs.map((l, i) => <pre key={i} className={l.type === 'error' ? 'text-rose-400 whitespace-pre-wrap' : l.type === 'stdout' ? 'text-[#A3E635] whitespace-pre-wrap' : 'text-zinc-400 whitespace-pre-wrap'}>{l.text}</pre>)}
            </output>
          </aside>
        </section>
      </section>
    </main>
  );
}