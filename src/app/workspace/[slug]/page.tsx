'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import {
  Play,
  Copy,
  Check,
  Terminal,
  Code2,
  FolderTree,
  ChevronRight,
  Lightbulb,
  ExternalLink,
} from 'lucide-react';
import UiSandboxIframe from '@/components/renderers/UiSandboxIframe';
import MermaidRenderer from '@/components/renderers/MermaidRenderer';
import ErdCanvasRenderer from '@/components/renderers/ErdCanvasRenderer';
import { CsModuleItem, INITIAL_CS_MODULES } from '@/lib/csVaultData';

function WorkspaceContent() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const trackFilter = searchParams.get('track');

  const [modules, setModules] = useState<CsModuleItem[]>(INITIAL_CS_MODULES);
  const [activeBlock, setActiveBlock] = useState<CsModuleItem>(INITIAL_CS_MODULES[0]);
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    '$ mode baca materi aktif — pelajari konsep dan jalankan contoh kode.',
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
        const found = all.find((m) => m.slug === params?.slug) || all[0];
        const targetTrack = trackFilter || found.track;
        const scopedModules = trackFilter ? all.filter((m) => m.track === targetTrack) : all;

        setModules(scopedModules.length > 0 ? scopedModules : all);
        setActiveBlock(found);
      })
      .catch(() => {
        const found =
          INITIAL_CS_MODULES.find((m) => m.slug === params?.slug) || INITIAL_CS_MODULES[0];
        const targetTrack = trackFilter || found.track;
        const scopedModules = trackFilter
          ? INITIAL_CS_MODULES.filter((m) => m.track === targetTrack)
          : INITIAL_CS_MODULES;

        setModules(scopedModules.length > 0 ? scopedModules : INITIAL_CS_MODULES);
        setActiveBlock(found);
      });
    return () => {
      active = false;
    };
  }, [params?.slug, trackFilter]);

  const handleSelectBlock = (block: CsModuleItem) => {
    setActiveBlock(block);
    setLogs([`$ memuat referensi materi: ${block.title}`]);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeBlock.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleRunExample = async () => {
    if (activeBlock.mode !== 'terminal_run') {
      setLogs((prev) => [
        ...prev,
        `[VISUALISASI] Pratinjau "${activeBlock.title}" ditampilkan pada panel kanan.`,
      ]);
      return;
    }

    setIsRunning(true);
    setLogs((prev) => [...prev, `$ ${activeBlock.cli}`]);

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
      if (data.stdout) setLogs((prev) => [...prev, data.stdout.trim()]);
      if (data.stderr) setLogs((prev) => [...prev, `[GALAT] ${data.stderr.trim()}`]);
      if (data.error) setLogs((prev) => [...prev, `[GALAT] ${data.error}`]);
    } catch {
      setLogs((prev) => [...prev, '[GALAT] Gagal terhubung ke layanan eksekusi.']);
    } finally {
      setIsRunning(false);
    }
  };

  const codeLines = activeBlock.code.split('\n');
  const backToTrackUrl = `/dashboard?track=${encodeURIComponent(activeBlock.track)}`;

  return (
    <main className="flex flex-col max-w-[1600px] mx-auto w-full lg:h-[calc(100vh-64px)] lg:overflow-hidden">
      <header className="shrink-0 px-4 py-2 border-b-2 border-white bg-[#121215] flex flex-wrap items-center justify-between gap-3">
        <nav className="flex items-center gap-1.5 font-mono text-xs text-zinc-400" aria-label="Breadcrumb">
          <Link href="/dashboard" className="hover:text-[#A3E635] uppercase font-bold">
            MATERI & KODE
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white" />
          <Link href={backToTrackUrl} className="hover:text-[#A3E635] uppercase font-bold">
            {activeBlock.track}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white" />
          <strong className="text-[#FACC15] font-black">{activeBlock.title}</strong>
        </nav>

        <Link
          href="/sandbox"
          className="flex items-center gap-1.5 px-3 py-1 border-2 border-white bg-[#22D3EE] hover:bg-[#67e8f9] text-black font-mono text-xs font-black uppercase transition"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          COBA UBAH DI SANDBOX BEBAS
        </Link>
      </header>

      <section className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3.5 p-3.5">
        <aside className="lg:col-span-3 brutal-card flex flex-col min-h-0 overflow-hidden">
          <header className="shrink-0 flex items-center justify-between gap-2 font-mono text-[11px] font-black uppercase tracking-wider text-[#FACC15] px-3 py-2.5 bg-black border-b-2 border-white">
            <span className="flex items-center gap-2 truncate">
              <FolderTree className="w-3.5 h-3.5 shrink-0" />
              {trackFilter ? trackFilter : 'DAFTAR MATERI'} ({modules.length})
            </span>
            {trackFilter && (
              <Link
                href={`/workspace/${activeBlock.slug}`}
                className="text-[10px] text-[#22D3EE] hover:underline shrink-0"
              >
                SEMUA
              </Link>
            )}
          </header>
          <nav className="flex-1 overflow-y-auto p-2.5 space-y-1.5" aria-label="Pilih Modul">
            {modules.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSelectBlock(item)}
                className={`w-full text-left px-3 py-2 font-mono text-xs border-2 transition ${
                  activeBlock.id === item.id
                    ? 'bg-[#22D3EE] text-black border-white font-black shadow-[2px_2px_0px_0px_#ffffff]'
                    : 'bg-black text-zinc-300 border-zinc-800 hover:border-white'
                }`}
              >
                <span className="block text-[10px] opacity-75">
                  {item.track} • {item.language.toUpperCase()}
                </span>
                <span className="block truncate">{item.title}</span>
              </button>
            ))}
          </nav>
        </aside>

        <article className="lg:col-span-5 brutal-card flex flex-col min-h-0 overflow-hidden">
          <header className="shrink-0 p-3 border-b-2 border-white space-y-2 bg-black">
            <section className="flex items-center justify-between gap-2">
              <h1 className="font-mono text-xs sm:text-sm font-black text-white truncate">
                {activeBlock.title}
              </h1>
              <span className="font-mono text-[10px] font-black uppercase text-black bg-[#A3E635] border border-white px-2 py-0.5 shrink-0">
                {activeBlock.language.toUpperCase()} • BACA SAJA
              </span>
            </section>

            <section className="px-2.5 py-1.5 bg-[#121215] border-2 border-zinc-700 flex items-center justify-between gap-2">
              <code className="text-xs text-[#A3E635] font-mono truncate">
                $ {activeBlock.cli}
              </code>
              <span className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1 font-mono text-[11px] font-bold uppercase text-white bg-black border border-white px-2 py-1 hover:bg-zinc-900"
                >
                  {copied ? (
                    <Check className="w-3 h-3 text-[#A3E635]" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  {copied ? 'KODE TERSALIN' : 'SALIN KODE'}
                </button>
                <button
                  onClick={handleRunExample}
                  disabled={isRunning}
                  className="flex items-center gap-1 bg-[#A3E635] hover:bg-[#bef264] disabled:opacity-50 text-black font-mono text-[11px] font-black uppercase px-3 py-1 border border-white"
                >
                  <Play className="w-3 h-3 fill-black" />
                  {isRunning ? 'PROSES...' : 'JALANKAN CONTOH'}
                </button>
              </span>
            </section>
          </header>

          <section className="flex-1 min-h-0 overflow-y-auto bg-[#09090B] flex flex-col">
            <aside className="p-3.5 bg-[#121215] border-b-2 border-zinc-800 space-y-2">
              <h2 className="flex items-center gap-1.5 font-mono text-[11px] font-black uppercase text-[#FACC15]">
                <Lightbulb className="w-3.5 h-3.5" />
                PENJELASAN KONSEPTUAL
              </h2>
              <p className="text-xs text-zinc-200 leading-relaxed">{activeBlock.explanation}</p>
              {activeBlock.keyTakeaways?.length > 0 && (
                <ul className="space-y-1 pt-1">
                  {activeBlock.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="text-[11px] text-zinc-400 flex items-start gap-1.5">
                      <span className="text-[#A3E635] font-bold">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </aside>

            <ol className="p-3 font-mono text-xs space-y-1 select-text">
              {codeLines.map((line, idx) => {
                const lineNum = idx + 1;
                const callout = activeBlock.annotations[lineNum];
                return (
                  <li
                    key={lineNum}
                    className={`flex items-start justify-between gap-3 px-2 py-0.5 ${
                      callout ? 'bg-zinc-900 border-l-4 border-[#FACC15]' : 'hover:bg-zinc-900/60'
                    }`}
                  >
                    <span className="flex items-start gap-3 min-w-0">
                      <span className="text-zinc-600 w-5 text-right select-none shrink-0">
                        {lineNum}
                      </span>
                      <pre className="text-zinc-100 whitespace-pre-wrap break-all leading-5">
                        {line}
                      </pre>
                    </span>

                    {callout && (
                      <aside className="shrink-0 max-w-[180px] bg-[#FACC15] text-black border border-white text-[10px] font-sans font-bold px-2 py-0.5 leading-snug">
                        ← {callout}
                      </aside>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>

          <footer className="shrink-0 px-3 py-1.5 bg-black border-t-2 border-white flex items-center justify-between text-[11px] font-mono font-bold text-zinc-400">
            <span className="truncate">{activeBlock.domain}</span>
            <span className="text-[#22D3EE] shrink-0">{activeBlock.stackInfo}</span>
          </footer>
        </article>

        <section className="lg:col-span-4 flex flex-col gap-3.5 min-h-0 overflow-hidden">
          <figure className="flex-1 min-h-0 brutal-card-cyan overflow-hidden m-0">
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
            {activeBlock.mode === 'terminal_run' && (
              <article className="h-full bg-[#09090B] p-5 flex flex-col items-center justify-center text-center overflow-y-auto">
                <span className="p-2.5 bg-[#22D3EE] text-black border-2 border-white mb-2.5">
                  <Code2 className="w-7 h-7 stroke-[2.5]" />
                </span>
                <h2 className="font-mono text-xs font-black uppercase text-white">
                  PANEL EKSEKUSI CONTOH ({activeBlock.language.toUpperCase()})
                </h2>
                <p className="text-xs text-zinc-400 mt-1 max-w-xs">
                  Tekan <strong className="text-[#A3E635] font-bold">JALANKAN CONTOH</strong> untuk mengeksekusi referensi kode ini, atau salin ke Sandbox Bebas untuk bereksperimen.
                </p>
              </article>
            )}
          </figure>

          <aside className="h-44 shrink-0 brutal-card-lime flex flex-col overflow-hidden">
            <header className="shrink-0 px-3 py-1.5 bg-black border-b-2 border-white flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-mono text-xs font-black uppercase text-white">
                <Terminal className="w-3.5 h-3.5 text-[#A3E635]" />
                KELUARAN KONSOL (STDOUT)
              </h2>
              <button
                onClick={() => setLogs([])}
                className="font-mono text-[11px] font-bold uppercase text-zinc-400 hover:text-white"
              >
                [ BERSIHKAN ]
              </button>
            </header>
            <output className="flex-1 p-2.5 bg-[#09090B] font-mono text-xs text-[#A3E635] overflow-y-auto space-y-1 block">
              {logs.map((line, i) => (
                <p key={i} className="leading-relaxed">
                  {line}
                </p>
              ))}
            </output>
          </aside>
        </section>
      </section>
    </main>
  );
}

export default function WorkspacePage() {
  return (
    <Suspense
      fallback={
        <p className="p-8 font-mono text-xs font-black uppercase text-[#A3E635]">
          MEMUAT_RUANG_BELAJAR...
        </p>
      }
    >
      <WorkspaceContent />
    </Suspense>
  );
}