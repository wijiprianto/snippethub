'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useParams, useSearchParams } from 'next/navigation';
import {
  Play,
  Copy,
  Check,
  Terminal,
  Code2,
  Zap,
  Compass,
  Share2,
  FileCode2,
  CheckCircle2,
  Eye,
} from 'lucide-react';
import UiSandboxIframe from '@/components/renderers/UiSandboxIframe';
import MermaidRenderer from '@/components/renderers/MermaidRenderer';
import ErdCanvasRenderer from '@/components/renderers/ErdCanvasRenderer';
import { LanguageLogo } from '@/components/LanguageLogo';
import { CsModuleItem, INITIAL_CS_MODULES } from '@/lib/csVaultData';

function getFileExtension(language: string): string {
  const map: Record<string, string> = {
    go: 'go',
    python: 'py',
    php: 'php',
    javascript: 'js',
    typescript: 'ts',
    rust: 'rs',
    'c++': 'cpp',
    java: 'java',
    dart: 'dart',
    kotlin: 'kt',
    swift: 'swift',
    html: 'html',
    bash: 'sh',
    dbml: 'dbml',
    mermaid: 'mmd',
  };
  return map[language.toLowerCase()] || 'txt';
}

function WorkspaceContent() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const trackFilter = searchParams.get('track');
  const langFilter = searchParams.get('lang');

  const normLang = (val: string) => {
    const v = val.trim().toLowerCase();
    if (v === 'c++' || v === 'cpp') return 'cpp';
    return v;
  };

  const [allModules, setAllModules] = useState<CsModuleItem[]>(INITIAL_CS_MODULES);
  const [modules, setModules] = useState<CsModuleItem[]>(INITIAL_CS_MODULES);
  const [activeBlock, setActiveBlock] = useState<CsModuleItem>(INITIAL_CS_MODULES[0]);
  const [visualTab, setVisualTab] = useState<'code' | 'preview'>('code');
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [execStatus, setExecStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [execTimeMs, setExecTimeMs] = useState<number | null>(null);
  const [logs, setLogs] = useState<string[]>([
    'Ready - klik "Run Code" untuk mengeksekusi atau merender modul ini.',
  ]);

  useEffect(() => {
    let active = true;
    fetch('/api/modules')
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        const all: CsModuleItem[] = Array.isArray(data.modules)
          ? data.modules
          : INITIAL_CS_MODULES;
        setAllModules(all);
        const found = all.find((m) => m.slug === params?.slug) || all[0];
        const scopedModules = all.filter((m) => {
          const okTrack = !trackFilter || m.track === trackFilter;
          const okLang = !langFilter || normLang(m.language) === normLang(langFilter);
          return okTrack && okLang;
        });
        const finalList = scopedModules.length > 0 ? scopedModules : all;
        const initialActive = finalList.find((m) => m.slug === params?.slug) || finalList[0] || found;

        setModules(finalList);
        setActiveBlock(initialActive);
        setVisualTab('code');
      })
      .catch(() => {
        setAllModules(INITIAL_CS_MODULES);
        const found =
          INITIAL_CS_MODULES.find((m) => m.slug === params?.slug) || INITIAL_CS_MODULES[0];
        const scopedModules = INITIAL_CS_MODULES.filter((m) => {
          const okTrack = !trackFilter || m.track === trackFilter;
          const okLang = !langFilter || normLang(m.language) === normLang(langFilter);
          return okTrack && okLang;
        });
        const finalList = scopedModules.length > 0 ? scopedModules : INITIAL_CS_MODULES;
        const initialActive = finalList.find((m) => m.slug === params?.slug) || finalList[0] || found;

        setModules(finalList);
        setActiveBlock(initialActive);
        setVisualTab('code');
      });
    return () => {
      active = false;
    };
  }, [params?.slug, trackFilter, langFilter]);

  const handleSelectBlock = (block: CsModuleItem) => {
    setActiveBlock(block);
    setVisualTab('code');
    setExecStatus('idle');
    setExecTimeMs(null);
    setLogs([`Loaded module: ${block.title}`]);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeBlock.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleShareUrl = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setShared(true);
      setTimeout(() => setShared(false), 1800);
    }
  };

  const handleRunExample = async () => {
    if (activeBlock.mode !== 'terminal_run') {
      setVisualTab('preview');
      setExecStatus('success');
      setLogs([
        `[PREVIEW] Pratinjau interaktif "${activeBlock.title}" ditampilkan pada panel kanan.`,
      ]);
      return;
    }

    setIsRunning(true);
    setExecStatus('idle');
    setLogs([`[INFO] Running ${activeBlock.cli}...`]);
    const startedAt = performance.now();

    try {
      const res = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: activeBlock.language,
          code: activeBlock.code,
        }),
      });
      const data = await res.json();
      const elapsed = Math.max(12, Math.round(performance.now() - startedAt));
      setExecTimeMs(elapsed);

      const nextLogs: string[] = [`[INFO] Command: ${activeBlock.cli}`];
      if (data.stdout) nextLogs.push(data.stdout.trim());
      if (data.stderr) nextLogs.push(`[STDERR] ${data.stderr.trim()}`);
      if (data.error) {
        nextLogs.push(`[ERROR] ${data.error}`);
        setExecStatus('error');
      } else {
        nextLogs.push('\nProcess finished with exit code 0');
        setExecStatus('success');
      }
      setLogs(nextLogs);
    } catch {
      setExecStatus('error');
      setLogs(['[ERROR] Gagal terhubung ke layanan eksekusi kode.']);
    } finally {
      setIsRunning(false);
    }
  };

  const isVisualModule = activeBlock.mode !== 'terminal_run';
  const codeLines = activeBlock.code.split('\n');
  const annotationEntries = Object.entries(activeBlock.annotations || {});
  const fileName = `${activeBlock.slug.replace(/-/g, '_')}.${getFileExtension(activeBlock.language)}`;

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-56px)] lg:h-[calc(100vh-56px)] lg:overflow-hidden bg-[#FAFAFA]">
      {/* Column 1: Left Navigation Sidebar */}
      <aside className="w-full lg:w-[250px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-zinc-200 flex flex-col justify-between overflow-y-auto">
        <div className="p-3.5 space-y-6">
          <div className="space-y-1">
            <p className="px-2.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
              Getting Started
            </p>
            <Link
              href="/onboarding"
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 transition"
            >
              <Zap className="w-3.5 h-3.5 text-zinc-400" />
              Quick Start
            </Link>
            <Link
              href="/dashboard"
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 transition"
            >
              <Compass className="w-3.5 h-3.5 text-zinc-400" />
              Core Concepts
            </Link>
          </div>

          <div className="space-y-1">
            <div className="px-2.5 flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                {langFilter ? `${langFilter} Modules` : 'Modules'} ({modules.length})
              </p>
              {(trackFilter || langFilter) && (
                <Link
                  href={`/workspace/${activeBlock.slug}`}
                  className="text-[10px] font-medium text-blue-600 hover:underline"
                >
                  All
                </Link>
              )}
            </div>

            <nav className="space-y-0.5 pt-1" aria-label="Pilih Modul">
              {modules.map((item, idx) => {
                const isActive = activeBlock.id === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectBlock(item)}
                    className={`w-full text-left px-2.5 py-2 rounded-r-lg border-l-2 transition flex items-start gap-2.5 cursor-pointer ${
                      isActive
                        ? 'border-blue-600 bg-blue-50/70 text-blue-950'
                        : 'border-transparent text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950'
                    }`}
                  >
                    <Code2
                      className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                        isActive ? 'text-blue-600' : 'text-zinc-400'
                      }`}
                    />
                    <div className="min-w-0">
                      <span
                        className={`block text-[11px] font-semibold ${
                          isActive ? 'text-blue-700' : 'text-zinc-700'
                        }`}
                      >
                        Modul {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="block text-[11px] text-zinc-500 truncate">
                        {item.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="space-y-1">
            <p className="px-2.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
              Languages{trackFilter ? ` (${trackFilter})` : ''}
            </p>
            <div className="space-y-0.5 pt-1">
              {(() => {
                const effectiveTrack = trackFilter || activeBlock.track;
                const trackPool = effectiveTrack
                  ? allModules.filter((m) => m.track === effectiveTrack)
                  : allModules;

                const langMap = new Map<string, { label: string; firstSlug: string; count: number }>();
                for (const m of trackPool) {
                  const key = normLang(m.language);
                  const existing = langMap.get(key);
                  if (!existing) {
                    langMap.set(key, { label: m.language, firstSlug: m.slug, count: 1 });
                  } else {
                    existing.count += 1;
                  }
                }

                return Array.from(langMap.entries()).map(([key, item]) => {
                  const isCurrentLang = normLang(activeBlock.language) === key;
                  const qs = new URLSearchParams();
                  if (effectiveTrack) qs.set('track', effectiveTrack);
                  qs.set('lang', item.label);

                  return (
                    <Link
                      key={key}
                      href={`/workspace/${item.firstSlug}?${qs.toString()}`}
                      className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition ${
                        isCurrentLang
                          ? 'bg-blue-50 text-blue-700 font-semibold'
                          : 'text-zinc-600 hover:bg-zinc-100/80 hover:text-zinc-950'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <LanguageLogo language={item.label} className="w-4 h-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span className="text-[10px] font-mono text-zinc-400">{item.count}</span>
                    </Link>
                  );
                });
              })()}
            </div>
          </div>
        </div>
      </aside>

      {/* Column 2 & 3 Container */}
      <div className="flex-1 min-w-0 flex flex-col overflow-y-auto lg:overflow-hidden bg-white">
        <header className="shrink-0 px-6 py-5 border-b border-zinc-200 flex flex-col xl:flex-row xl:items-center justify-between gap-4 bg-white">
          <div className="space-y-1.5">
            <nav className="flex items-center gap-1.5 text-xs text-zinc-400">
              <Link href="/dashboard" className="hover:text-zinc-700">
                Modules
              </Link>
              <span>/</span>
              <Link
                href={`/dashboard?track=${encodeURIComponent(activeBlock.track)}`}
                className="hover:text-zinc-700"
              >
                {activeBlock.track}
              </Link>
              <span>/</span>
              <span className="text-zinc-600 font-medium">{activeBlock.id}</span>
            </nav>

            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-950">
              {activeBlock.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-50 border border-sky-200 text-sky-700 font-mono text-xs font-medium">
              <LanguageLogo language={activeBlock.language} className="w-3.5 h-3.5" />
              {activeBlock.language}
            </span>

            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium animate-pulse-ring">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Verified Snippet
            </span>

            <span className="px-2.5 py-1 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-medium">
              {activeBlock.domain}
            </span>

            <button
              onClick={handleShareUrl}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white hover:bg-zinc-50 border border-zinc-200 text-zinc-700 text-xs font-medium transition cursor-pointer shrink-0 whitespace-nowrap"
            >
              <Share2 className="w-3.5 h-3.5 text-zinc-500" />
              {shared ? 'Copied' : 'Share'}
            </button>
          </div>
        </header>

        <div className="flex-1 min-h-0 grid grid-cols-1 xl:grid-cols-12">
          {/* Column 2: Documentation Reading Pane */}
          <motion.article
            key={activeBlock.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="xl:col-span-5 p-6 space-y-6 overflow-y-auto border-b xl:border-b-0 xl:border-r border-zinc-200 bg-white"
          >
            <section className="space-y-2">
              <h2 className="text-sm font-semibold text-zinc-950">Overview</h2>
              <p className="text-xs sm:text-[13px] text-zinc-600 leading-relaxed">
                {activeBlock.explanation}
              </p>
            </section>

            {activeBlock.keyTakeaways?.length > 0 && (
              <section className="space-y-2">
                <h2 className="text-sm font-semibold text-zinc-950">Steps &amp; Key Concepts</h2>
                <ol className="space-y-2 text-xs sm:text-[13px] text-zinc-600 list-decimal list-inside">
                  {activeBlock.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {point}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {annotationEntries.length > 0 && (
              <section className="space-y-2.5">
                <h2 className="text-sm font-semibold text-zinc-950">Code Walkthrough</h2>
                <div className="rounded-xl border border-zinc-200 overflow-hidden">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-zinc-50 border-b border-zinc-200 text-zinc-500">
                        <th className="py-2 px-3 font-medium w-20">Line</th>
                        <th className="py-2 px-3 font-medium">Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200">
                      {annotationEntries.map(([lineNum, note]) => (
                        <tr key={lineNum} className="hover:bg-zinc-50/70">
                          <td className="py-2.5 px-3 font-mono font-medium text-blue-600 align-top">
                            L{lineNum}
                          </td>
                          <td className="py-2.5 px-3 text-zinc-700 leading-relaxed">
                            {note}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            <section className="space-y-2">
              <h2 className="text-sm font-semibold text-zinc-950">Environment notes</h2>
              <ul className="space-y-1.5 text-xs text-zinc-600 list-disc list-inside">
                <li>
                  CLI Command:{' '}
                  <code className="font-mono text-[11px] bg-zinc-100 px-1.5 py-0.5 rounded text-zinc-800">
                    {activeBlock.cli}
                  </code>
                </li>
                <li>
                  {isVisualModule
                    ? 'Gunakan tab Source Code untuk membaca kode atau Live Preview untuk melihat hasil render.'
                    : 'Gunakan tombol Run Code di panel kanan untuk menguji eksekusi langsung.'}
                </li>
                <li>
                  Ingin memodifikasi kode secara bebas?{' '}
                  <Link href="/sandbox" className="text-blue-600 hover:underline font-medium">
                    Buka di Sandbox
                  </Link>
                  .
                </li>
              </ul>
            </section>
          </motion.article>

          {/* Column 3: Code Editor & Live Preview / Output Console */}
          <section className="xl:col-span-7 p-4 sm:p-5 bg-[#F8FAFC] flex flex-col gap-4 min-h-[540px] lg:min-h-0">
            <div className="flex-1 min-h-0 rounded-xl bg-[#0F172A] border border-slate-800 shadow-sm flex flex-col overflow-hidden">
              <div className="shrink-0 h-11 px-3.5 bg-[#1E293B]/70 border-b border-slate-800 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setVisualTab('code')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono text-xs min-w-0 max-w-full transition cursor-pointer ${
                      !isVisualModule || visualTab === 'code'
                        ? 'bg-[#0F172A] border border-slate-700/80 text-slate-100'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <FileCode2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span className="truncate">{fileName}</span>
                  </button>

                  {isVisualModule && (
                    <button
                      type="button"
                      onClick={() => setVisualTab('preview')}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer ${
                        visualTab === 'preview'
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-800/80 text-slate-300 hover:text-white'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Live Preview
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={handleCopyCode}
                    title="Salin kode"
                    className="h-7 px-2.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-[11px] inline-flex items-center gap-1 shrink-0 whitespace-nowrap transition cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
                  </button>

                  <button
                    onClick={handleRunExample}
                    disabled={isRunning}
                    className="h-7 px-3 rounded-md bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-semibold text-xs inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap shadow-xs transition cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-slate-950" />
                    {isRunning
                      ? 'Running...'
                      : isVisualModule
                      ? 'Render Preview'
                      : 'Run Code'}
                  </button>
                </div>
              </div>

              {isVisualModule && visualTab === 'preview' ? (
                <div className="flex-1 min-h-0 bg-white overflow-hidden">
                  {activeBlock.mode === 'ui_preview' && (
                    <UiSandboxIframe
                      htmlCode={activeBlock.code}
                      onConsoleLog={(msg) => setLogs((prev) => [...prev, msg])}
                    />
                  )}
                  {activeBlock.mode === 'diagram_mermaid' && (
                    <MermaidRenderer chartDefinition={activeBlock.code} />
                  )}
                  {activeBlock.mode === 'diagram_erd' && (
                    <ErdCanvasRenderer dbmlCode={activeBlock.code} />
                  )}
                </div>
              ) : (
                <div className="flex-1 min-h-0 overflow-auto p-4 font-mono text-xs leading-6">
                  {activeBlock.code?.trim() ? (
                    <div className="space-y-0.5 select-text">
                      {codeLines.map((line, idx) => {
                        const lineNum = idx + 1;
                        const hasNote = Boolean(activeBlock.annotations?.[lineNum]);
                        return (
                          <div
                            key={lineNum}
                            className={`flex items-start gap-4 px-2 rounded ${
                              hasNote ? 'bg-sky-500/10' : 'hover:bg-slate-800/40'
                            }`}
                          >
                            <span className="w-6 text-right text-slate-500 select-none shrink-0">
                              {lineNum}
                            </span>
                            <pre className="text-slate-100 whitespace-pre overflow-x-visible">
                              {line || ' '}
                            </pre>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-slate-400">
                      // Cuplikan kode untuk modul ini belum tersedia.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Bottom Dark Output Console Card */}
            <div className="h-44 shrink-0 rounded-xl bg-[#0F172A] border border-slate-800 shadow-sm flex flex-col overflow-hidden">
              <div className="shrink-0 h-9 px-3.5 bg-[#1E293B]/70 border-b border-slate-800 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                  <Terminal className="w-3.5 h-3.5 text-slate-400" />
                  <span>Output Console</span>
                </div>

                <div className="flex items-center gap-2">
                  {execStatus === 'success' && (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-mono text-[10px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Success (exit: 0)
                    </span>
                  )}
                  {execStatus === 'error' && (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-400 font-mono text-[10px]">
                      Error (exit: 1)
                    </span>
                  )}
                  {execTimeMs !== null && (
                    <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono text-[10px]">
                      {execTimeMs}ms
                    </span>
                  )}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-3.5 font-mono text-xs text-slate-300 space-y-1 leading-relaxed">
                {logs.map((entry, idx) => (
                  <motion.pre
                    key={`${idx}-${entry.slice(0, 12)}`}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: Math.min(idx * 0.03, 0.25) }}
                    className="whitespace-pre-wrap break-words"
                  >
                    {entry}
                  </motion.pre>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default function WorkspacePage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-xs font-medium text-zinc-500">
          Memuat workspace pembelajaran...
        </div>
      }
    >
      <WorkspaceContent />
    </Suspense>
  );
}