'use client';

import React, { useState } from 'react';
import {
  Play,
  Terminal,
  FileCode2,
  Eye,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  Trash2,
  Sparkles,
} from 'lucide-react';
import AiAssistantDrawer from '@/components/AiAssistantDrawer';
import UiSandboxIframe from '@/components/renderers/UiSandboxIframe';
import MermaidRenderer from '@/components/renderers/MermaidRenderer';
import ErdCanvasRenderer from '@/components/renderers/ErdCanvasRenderer';
import { LanguageLogo } from '@/components/LanguageLogo';

type SandboxTarget = {
  id: string;
  label: string;
  fileName: string;
  category: 'Eksekusi Konsol' | 'Visualisasi Langsung';
  mode: 'terminal_run' | 'ui_preview' | 'diagram_mermaid' | 'diagram_erd';
  language: string;
  starterCode: string;
  templateCode: string;
};

type LogEntry = { type: 'info' | 'stdout' | 'error'; text: string };

const COMMENT_PLACEHOLDER: Record<string, string> = {
  html: '<!-- Tulis struktur HTML & Tailwind di sini, lalu klik Render Preview -->',
  mermaid: '%% Tulis sintaks diagram Mermaid (mis. flowchart TD) di sini',
  dbml: '// Tulis skema DBML (mis. Table users { id int [pk] }) di sini',
  python: '# Tulis kode Python di sini, lalu klik Run Code',
  bash: '#!/usr/bin/env bash\n# Tulis perintah shell di sini',
};

const SANDBOX_TARGETS: SandboxTarget[] = [
  {
    id: 'go',
    label: 'Go (Golang)',
    fileName: 'main.go',
    category: 'Eksekusi Konsol',
    mode: 'terminal_run',
    language: 'go',
    starterCode: '',
    templateCode:
      'package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("[INFO] SnippetHub Go Sandbox ready!")\n}',
  },
  {
    id: 'python',
    label: 'Python 3',
    fileName: 'main.py',
    category: 'Eksekusi Konsol',
    mode: 'terminal_run',
    language: 'python',
    starterCode: '',
    templateCode: 'def greet(name: str) -> str:\n    return f"Hello, {name}!"\n\nprint(greet("SnippetHub"))',
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    fileName: 'index.ts',
    category: 'Eksekusi Konsol',
    mode: 'terminal_run',
    language: 'typescript',
    starterCode: '',
    templateCode: 'const message: string = "Hello from TypeScript Sandbox";\nconsole.log(message);',
  },
  {
    id: 'javascript',
    label: 'JavaScript (Node.js)',
    fileName: 'index.js',
    category: 'Eksekusi Konsol',
    mode: 'terminal_run',
    language: 'javascript',
    starterCode: '',
    templateCode: 'console.log("Hello from Node.js Sandbox");',
  },
  {
    id: 'php',
    label: 'PHP 8',
    fileName: 'index.php',
    category: 'Eksekusi Konsol',
    mode: 'terminal_run',
    language: 'php',
    starterCode: '',
    templateCode: '<?php\necho "Hello from PHP 8 Sandbox\\n";',
  },
  {
    id: 'rust',
    label: 'Rust',
    fileName: 'main.rs',
    category: 'Eksekusi Konsol',
    mode: 'terminal_run',
    language: 'rust',
    starterCode: '',
    templateCode: 'fn main() {\n    println!("Hello from Rust Sandbox");\n}',
  },
  {
    id: 'cpp',
    label: 'C++',
    fileName: 'main.cpp',
    category: 'Eksekusi Konsol',
    mode: 'terminal_run',
    language: 'cpp',
    starterCode: '',
    templateCode: '#include <iostream>\nint main() {\n    std::cout << "Hello from C++ Sandbox\\n";\n    return 0;\n}',
  },
  {
    id: 'java',
    label: 'Java',
    fileName: 'Main.java',
    category: 'Eksekusi Konsol',
    mode: 'terminal_run',
    language: 'java',
    starterCode: '',
    templateCode:
      'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello from Java Sandbox");\n    }\n}',
  },
  {
    id: 'dart',
    label: 'Dart',
    fileName: 'main.dart',
    category: 'Eksekusi Konsol',
    mode: 'terminal_run',
    language: 'dart',
    starterCode: '',
    templateCode: 'void main() {\n  print("Hello from Dart Sandbox");\n}',
  },
  {
    id: 'kotlin',
    label: 'Kotlin',
    fileName: 'Main.kt',
    category: 'Eksekusi Konsol',
    mode: 'terminal_run',
    language: 'kotlin',
    starterCode: '',
    templateCode: 'fun main() {\n    println("Hello from Kotlin Sandbox")\n}',
  },
  {
    id: 'swift',
    label: 'Swift',
    fileName: 'main.swift',
    category: 'Eksekusi Konsol',
    mode: 'terminal_run',
    language: 'swift',
    starterCode: '',
    templateCode: 'print("Hello from Swift Sandbox")',
  },
  {
    id: 'bash',
    label: 'Bash / Linux Shell',
    fileName: 'script.sh',
    category: 'Eksekusi Konsol',
    mode: 'terminal_run',
    language: 'bash',
    starterCode: '',
    templateCode: 'echo "Hello from Bash Sandbox"',
  },
  {
    id: 'html',
    label: 'HTML5 + Tailwind CSS (Live UI)',
    fileName: 'index.html',
    category: 'Visualisasi Langsung',
    mode: 'ui_preview',
    language: 'html',
    starterCode: '',
    templateCode:
      '<section class="p-6 bg-white rounded-xl border border-zinc-200 shadow-xs font-sans">\n  <h2 class="text-base font-bold text-zinc-900">Hello Sandbox UI</h2>\n  <p class="text-xs text-zinc-500 mt-1">Pratinjau komponen HTML & Tailwind langsung.</p>\n</section>',
  },
  {
    id: 'mermaid',
    label: 'Mermaid.js (Flowchart & Sequence)',
    fileName: 'diagram.mmd',
    category: 'Visualisasi Langsung',
    mode: 'diagram_mermaid',
    language: 'mermaid',
    starterCode: '',
    templateCode: 'flowchart LR\n  Client --> API_Gateway --> Service --> Database',
  },
  {
    id: 'dbml',
    label: 'DBML (Diagram Relasi Basis Data)',
    fileName: 'schema.dbml',
    category: 'Visualisasi Langsung',
    mode: 'diagram_erd',
    language: 'dbml',
    starterCode: '',
    templateCode: 'Table users {\n  id int [pk]\n  email varchar\n  created_at timestamp\n}',
  },
];

function validateVisualSyntax(mode: SandboxTarget['mode'], source: string): string | null {
  const trimmed = source.trim();
  if (!trimmed) return 'Kode tidak boleh kosong.';
  if (
    mode === 'diagram_mermaid' &&
    !/^(flowchart|graph|sequencediagram|classdiagram|statediagram|erdiagram|gantt|pie)\b/i.test(
      trimmed
    )
  ) {
    return 'Sintaks Mermaid tidak valid. Awali dengan flowchart, graph, atau sequenceDiagram.';
  }
  if (
    mode === 'diagram_erd' &&
    (!/Table\s+\w+\s*\{/i.test(trimmed) ||
      (trimmed.match(/\{/g)?.length ?? 0) !== (trimmed.match(/\}/g)?.length ?? 0))
  ) {
    return 'Sintaks DBML tidak valid. Pastikan blok Table { ... } seimbang.';
  }
  if (mode === 'ui_preview' && (!trimmed.includes('<') || !trimmed.includes('>'))) {
    return 'Sintaks HTML tidak valid.';
  }
  return null;
}

export default function FreeSandboxPage() {
  const [target, setTarget] = useState<SandboxTarget>(SANDBOX_TARGETS[0]);
  const [code, setCode] = useState('');
  const [logs, setLogs] = useState<LogEntry[]>([
    { type: 'info', text: 'Ready - pilih bahasa, muat template atau tulis kode, lalu klik Run Code.' },
  ]);
  const [running, setRunning] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const [ok, setOk] = useState(false);
  const [copied, setCopied] = useState(false);
  const [execMs, setExecMs] = useState<number | null>(null);
  const [aiOpen, setAiOpen] = useState(false);

  const handleCopy = () => {
    if (!code) return;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const runCode = async () => {
    setErrMsg(null);
    setOk(false);
    setExecMs(null);

    if (target.mode !== 'terminal_run') {
      const vErr = validateVisualSyntax(target.mode, code);
      if (vErr) {
        setErrMsg(vErr);
        setLogs((p) => [...p, { type: 'error', text: vErr }]);
        return;
      }
      setOk(true);
      setLogs((p) => [...p, { type: 'stdout', text: '[OK] Visualisasi berhasil diperbarui.' }]);
      return;
    }

    if (!code.trim()) {
      setErrMsg('Kode tidak boleh kosong. Klik "Load Template" untuk contoh cepat.');
      return;
    }

    setRunning(true);
    const startedAt = performance.now();
    try {
      const res = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language: target.language, code }),
      });
      const data = await res.json();
      setExecMs(Math.max(12, Math.round(performance.now() - startedAt)));
      const stderr = (data.stderr || data.error || '').trim();
      if (!res.ok || stderr || (data.exitCode ?? 0) !== 0) {
        const msg = stderr || `Exit code ${data.exitCode}`;
        setErrMsg(msg);
        setLogs((p) => [...p, { type: 'error', text: msg }]);
      } else {
        setOk(true);
        setLogs((p) => [
          ...p,
          { type: 'stdout', text: (data.stdout || '').trim() || '(tanpa output)' },
          { type: 'info', text: 'Process finished with exit code 0' },
        ]);
      }
    } catch {
      setErrMsg('Gagal menghubungi layanan /api/execute.');
    } finally {
      setRunning(false);
    }
  };

  const placeholder = `${
    COMMENT_PLACEHOLDER[target.language] ?? '// Tulis kode di sini, lalu klik Run Code'
  }\n\nMenunggu input kode...`;

  return (
    <div className="flex flex-col max-w-[1600px] mx-auto w-full lg:h-[calc(100vh-56px)] lg:overflow-hidden bg-[#FAFAFA]">
      <header className="shrink-0 px-4 sm:px-6 py-2.5 bg-white border-b border-zinc-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5 text-xs text-zinc-400 mr-1">
            <span>Sandbox</span>
            <span>/</span>
            <span className="font-semibold text-zinc-900">Free Code Playground</span>
          </div>

          <div className="inline-flex items-center gap-2 h-8 rounded-lg bg-zinc-50 border border-zinc-200 px-2.5">
            <LanguageLogo language={target.language} className="w-4 h-4" />
            <select
              value={target.id}
              onChange={(e) => {
                const next = SANDBOX_TARGETS.find((t) => t.id === e.target.value);
                if (next) {
                  setTarget(next);
                  setCode(next.starterCode);
                  setErrMsg(null);
                  setOk(false);
                  setExecMs(null);
                }
              }}
              className="bg-transparent text-xs font-medium text-zinc-800 focus:outline-none cursor-pointer"
            >
              {SANDBOX_TARGETS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => {
              setCode(target.templateCode);
              setErrMsg(null);
            }}
            className="h-8 px-3 rounded-lg bg-white hover:bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-700 inline-flex items-center gap-1.5 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-zinc-500" />
            Load Template
          </button>

          <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-100 text-[11px] font-medium text-zinc-600">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Ready - {target.language.toUpperCase()}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAiOpen((v) => !v)}
            className={aiOpen ? 'h-8 px-3 rounded-lg bg-zinc-900 text-white border border-zinc-900 text-xs font-medium inline-flex items-center gap-1.5 transition cursor-pointer' : 'h-8 px-3 rounded-lg bg-white hover:bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-700 inline-flex items-center gap-1.5 transition cursor-pointer'}
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
            Ask AI
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="h-8 px-3 rounded-lg bg-white hover:bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-700 inline-flex items-center gap-1.5 transition cursor-pointer shrink-0 whitespace-nowrap"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-zinc-500" />
            )}
            {copied ? 'Copied' : 'Copy'}
          </button>

          <button
            type="button"
            onClick={runCode}
            disabled={running}
            className="h-8 px-4 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 text-xs font-semibold inline-flex items-center gap-1.5 shadow-2xs transition cursor-pointer shrink-0 whitespace-nowrap"
          >
            <Play className="w-3.5 h-3.5 fill-slate-950" />
            {running ? 'Running...' : target.mode === 'terminal_run' ? 'Run Code' : 'Render Preview'}
          </button>
        </div>
      </header>

      <main className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 p-4">
        <section className={aiOpen ? 'lg:col-span-4 rounded-xl bg-[#0F172A] border border-slate-800 shadow-sm flex flex-col min-h-[360px] lg:min-h-0 overflow-hidden' : 'lg:col-span-6 rounded-xl bg-[#0F172A] border border-slate-800 shadow-sm flex flex-col min-h-[360px] lg:min-h-0 overflow-hidden'}>
          <div className="shrink-0 h-10 px-3.5 bg-[#1E293B]/70 border-b border-slate-800 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#0F172A] border border-slate-700/80 font-mono text-xs text-slate-200">
              <FileCode2 className="w-3.5 h-3.5 text-sky-400" />
              {target.fileName}
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              {target.language} - UTF-8
            </span>
          </div>

          <div className="relative flex-1 min-h-0 bg-[#0F172A]">
            {!code && (
              <pre
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0 p-4 font-mono text-xs leading-6 text-slate-500 whitespace-pre-wrap"
              >
                {placeholder}
              </pre>
            )}
            <textarea
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setErrMsg(null);
              }}
              spellCheck={false}
              className="relative z-10 h-full w-full bg-transparent text-slate-100 font-mono text-xs leading-6 p-4 focus:outline-none resize-none"
            />
          </div>
        </section>

        <section className={aiOpen ? 'lg:col-span-4 flex flex-col gap-4 min-h-[420px] lg:min-h-0 overflow-hidden' : 'lg:col-span-6 flex flex-col gap-4 min-h-[420px] lg:min-h-0 overflow-hidden'}>
          <div className="flex-1 min-h-0 rounded-xl bg-white border border-zinc-200 shadow-2xs flex flex-col overflow-hidden">
            <div className="shrink-0 h-10 px-4 bg-zinc-50/80 border-b border-zinc-200 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-800">
                <Eye className="w-3.5 h-3.5 text-blue-600" />
                {target.mode === 'terminal_run' ? 'Execution Status & Runtime' : 'Live Visual Preview'}
              </span>
              <span className="font-mono text-[11px] text-zinc-400">{target.category}</span>
            </div>

            <div className="flex-1 min-h-0 overflow-auto">
              {errMsg ? (
                <div className="h-full p-6 flex flex-col items-center justify-center text-center bg-white">
                  <div className="max-w-md space-y-2">
                    <AlertTriangle className="w-7 h-7 text-rose-500 mx-auto" />
                    <p className="text-xs font-semibold text-rose-700">Eksekusi / Validasi Gagal</p>
                    <pre className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-3 whitespace-pre-wrap text-left font-mono">
                      {errMsg}
                    </pre>
                  </div>
                </div>
              ) : target.mode !== 'terminal_run' && !code.trim() ? (
                <div className="h-full p-6 flex flex-col items-center justify-center text-center bg-zinc-50/70 gap-3">
                  <Eye className="w-7 h-7 text-zinc-400" />
                  <div className="space-y-1 max-w-xs">
                    <p className="text-xs font-semibold text-zinc-800">Kanvas pratinjau masih kosong</p>
                    <p className="text-[11px] text-zinc-500">
                      Tulis kode di editor kiri atau muat template untuk melihat hasil render.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCode(target.templateCode);
                      setErrMsg(null);
                    }}
                    className="h-8 px-3 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-medium inline-flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Load Template
                  </button>
                </div>
              ) : target.mode === 'ui_preview' ? (
                <UiSandboxIframe
                  htmlCode={code}
                  onConsoleLog={(m) => setLogs((p) => [...p, { type: 'stdout', text: m }])}
                />
              ) : target.mode === 'diagram_mermaid' ? (
                <MermaidRenderer chartDefinition={code} />
              ) : target.mode === 'diagram_erd' ? (
                <div className="p-4 h-full overflow-auto">
                  <ErdCanvasRenderer dbmlCode={code} onDbmlChange={setCode} />
                </div>
              ) : ok ? (
                <div className="h-full p-6 flex flex-col items-center justify-center text-center bg-white space-y-1.5">
                  <CheckCircle2 className="w-7 h-7 text-emerald-500 mx-auto" />
                  <p className="text-sm font-semibold text-zinc-900">
                    Compiled &amp; Executed Successfully
                  </p>
                  <p className="font-mono text-xs text-zinc-500">
                    Exit Code 0 {execMs !== null ? `? ${execMs}ms` : ''}
                  </p>
                </div>
              ) : (
                <div className="h-full p-6 flex flex-col items-center justify-center text-center bg-white space-y-1.5">
                  <Terminal className="w-7 h-7 text-zinc-400 mx-auto" />
                  <p className="text-xs font-medium text-zinc-700">Siap menjalankan {target.label}</p>
                  <p className="text-[11px] text-zinc-400">
                    Klik tombol &ldquo;Run Code&rdquo; di kanan atas untuk melihat hasil pada Output Console.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="h-44 shrink-0 rounded-xl bg-[#0F172A] border border-slate-800 shadow-sm flex flex-col overflow-hidden">
            <div className="shrink-0 h-9 px-3.5 bg-[#1E293B]/70 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <Terminal className="w-3.5 h-3.5 text-slate-400" />
                <span>Output Console</span>
              </div>

              <div className="flex items-center gap-2">
                {ok && (
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-mono text-[10px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Success (exit: 0)
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setLogs([]);
                    setErrMsg(null);
                    setOk(false);
                    setExecMs(null);
                  }}
                  className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-white transition cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  Clear
                </button>
              </div>
            </div>

            <div className="flex-1 p-3.5 font-mono text-xs overflow-y-auto space-y-1 leading-relaxed">
              {logs.map((l, i) => (
                <pre
                  key={i}
                  className={
                    l.type === 'error'
                      ? 'text-rose-400 whitespace-pre-wrap'
                      : l.type === 'stdout'
                      ? 'text-emerald-400 whitespace-pre-wrap'
                      : 'text-slate-400 whitespace-pre-wrap'
                  }
                >
                  {l.text}
                </pre>
              ))}
            </div>
          </div>
        </section>

        <AiAssistantDrawer
          open={aiOpen}
          onClose={() => setAiOpen(false)}
          language={target.language}
          code={code}
          stderr={errMsg}
          onApplyCode={(nextCode) => {
            setCode(nextCode);
            setErrMsg(null);
          }}
        />
      </main>
    </div>
  );
}
