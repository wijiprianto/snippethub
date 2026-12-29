'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Search,
  ArrowRight,
  Code2,
  BookOpen,
  RotateCcw,
} from 'lucide-react';
import { CsModuleItem, INITIAL_CS_MODULES } from '@/lib/csVaultData';
import { LanguageLogo } from '@/components/LanguageLogo';

const TRACK_FILTERS = [
  'Semua Bidang',
  'Web Development',
  'Mobile App Dev',
  'Cyber Security',
  'Backend & Cloud',
  'Logic & Algorithms',
  'Database & System',
];

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const trackParam = searchParams.get('track');
  const langParam = searchParams.get('lang');
  const queryParam = searchParams.get('q') || '';

  const [modules, setModules] = useState<CsModuleItem[]>(INITIAL_CS_MODULES);
    const [selectedTrack, setSelectedTrack] = useState<string>(trackParam || 'Semua Bidang');
  const [selectedLang, setSelectedLang] = useState<string>(langParam || 'ALL');
  const [localSearch, setLocalSearch] = useState<string>(queryParam);

  useEffect(() => {
    let active = true;
    fetch('/api/modules')
      .then((res) => res.json())
      .then((data) => {
        if (active && Array.isArray(data.modules) && data.modules.length > 0) {
          const mergedMap = new Map<string, CsModuleItem>();
          for (const item of INITIAL_CS_MODULES) mergedMap.set(item.slug || item.id, item);
          for (const item of data.modules) mergedMap.set(item.slug || item.id, item);
          setModules(Array.from(mergedMap.values()));
        }
      })
      .catch(() => {
        if (active) setModules(INITIAL_CS_MODULES);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (trackParam && TRACK_FILTERS.includes(trackParam)) {
      setSelectedTrack(trackParam);
      setSelectedLang('ALL');
    } else if (!trackParam) {
      setSelectedTrack('Semua Bidang');
    }
  }, [trackParam]);

  useEffect(() => {
    setLocalSearch(queryParam);
  }, [queryParam]);

  const handleSelectTrack = (label: string) => {
    setSelectedTrack(label);
    setSelectedLang('ALL');
    if (label === 'Semua Bidang') {
      router.push('/dashboard');
    } else {
      router.push(`/dashboard?track=${encodeURIComponent(label)}`);
    }
  };

  const normalizedQuery = localSearch.trim().toLowerCase();

  const filteredModules = modules.filter((m) => {
    const matchTrack = selectedTrack === 'Semua Bidang' || m.track === selectedTrack;
    const matchLang =
      selectedLang === 'ALL' || normalizeLangKey(m.language) === normalizeLangKey(selectedLang);
    const matchQuery =
      !normalizedQuery ||
      m.title.toLowerCase().includes(normalizedQuery) ||
      m.summary.toLowerCase().includes(normalizedQuery) ||
      m.language.toLowerCase().includes(normalizedQuery) ||
      m.track.toLowerCase().includes(normalizedQuery) ||
      m.tags.some((t) => t.toLowerCase().includes(normalizedQuery));

    return matchTrack && matchLang && matchQuery;
  });

  
function normalizeLangKey(raw: string): string {
  const k = raw.trim().toLowerCase();
  const aliases: Record<string, string> = {
    golang: 'go',
    py: 'python',
    ts: 'typescript',
    js: 'javascript',
    'c++': 'cpp',
    rs: 'rust',
    sh: 'bash',
    shell: 'bash',
  };
  return aliases[k] ?? k;
}

function formatLangLabel(key: string): string {
  const labels: Record<string, string> = {
    go: 'Go',
    python: 'Python',
    typescript: 'TypeScript',
    javascript: 'JavaScript',
    php: 'PHP',
    rust: 'Rust',
    cpp: 'C++',
    java: 'Java',
    dart: 'Dart',
    kotlin: 'Kotlin',
    swift: 'Swift',
    html: 'HTML',
    bash: 'Bash',
    mermaid: 'Mermaid',
    dbml: 'DBML',
  };
  return labels[key] ?? key.toUpperCase();
}

  const languageFacets = Array.from(
  modules.reduce((map, m) => {
    const key = normalizeLangKey(m.language);
    const prev = map.get(key);
    map.set(key, { key, label: formatLangLabel(key), count: (prev?.count ?? 0) + 1 });
    return map;
  }, new Map<string, { key: string; label: string; count: number }>()).values()
).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
const uniqueLanguages = languageFacets.map((item) => item.key);

  return (
    <div className="max-w-[1440px] mx-auto w-full flex flex-col lg:flex-row min-h-[calc(100vh-56px)] lg:h-[calc(100vh-56px)] lg:overflow-hidden">
      {/* Left Sidebar Filter */}
      <aside className="w-full lg:w-[270px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-zinc-200 p-4 space-y-6 lg:h-full lg:overflow-y-auto">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Filter modules..."
            className="w-full h-8 pl-8 pr-3 rounded-lg bg-zinc-50 border border-zinc-200 text-xs text-zinc-800 placeholder:text-zinc-400 focus:bg-white focus:border-blue-500 focus:outline-none transition"
          />
        </div>

        {/* Tracks Section */}
        <div className="space-y-1.5">
          <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            Tracks &amp; Spesialisasi
          </p>
          <div className="space-y-0.5">
            {TRACK_FILTERS.map((label) => {
              const active = selectedTrack === label;
              const count =
                label === 'Semua Bidang'
                  ? modules.length
                  : modules.filter((m) => m.track === label).length;

              return (
                <button
                  key={label}
                  onClick={() => handleSelectTrack(label)}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition cursor-pointer ${
                    active
                      ? 'bg-blue-50/80 text-blue-700 font-semibold'
                      : 'text-zinc-600 hover:bg-zinc-100/80 hover:text-zinc-900'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <span
                      className={`w-3.5 h-3.5 rounded flex items-center justify-center border text-[10px] ${
                        active
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'border-zinc-300 bg-white'
                      }`}
                    >
                      {active && '✓'}
                    </span>
                    <span className="truncate">{label}</span>
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Languages Section */}
        <div className="space-y-1.5">
          <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            Bahasa Pemrograman
          </p>
          <div className="space-y-0.5">
            <button
              onClick={() => { setSelectedLang('ALL'); }}
              className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition cursor-pointer ${
                selectedLang === 'ALL'
                  ? 'bg-zinc-100 text-zinc-950 font-semibold'
                  : 'text-zinc-600 hover:bg-zinc-100/70'
              }`}
            >
              <span>Semua Bahasa</span>
              <span className="font-mono text-[11px] text-zinc-400">{modules.length}</span>
            </button>

            {languageFacets.map((item) => {
    const isActive = normalizeLangKey(selectedLang) === item.key;
    return (
      <button
        key={item.key}
        type="button"
        onClick={() => { setSelectedLang(item.key); }}
        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition cursor-pointer ${
          isActive ? 'bg-zinc-100 text-zinc-950 font-semibold' : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'
        }`}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          <LanguageLogo language={item.key} className="w-4 h-4 shrink-0" />
          <span className="truncate">{item.label}</span>
        </span>
        <span className="font-mono text-[11px] text-zinc-400">{item.count}</span>
      </button>
    );
  })}
          </div>
        </div>
      </aside>

      {/* Main Catalog Area */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:h-full lg:overflow-y-auto scroll-smooth">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-zinc-200">
          <div className="space-y-1.5">
            <nav className="flex items-center gap-1.5 text-xs text-zinc-400">
              <span>Modules</span>
              <span>/</span>
              <span>Catalog</span>
              <span>/</span>
              <span className="text-zinc-700 font-medium">{selectedTrack}</span>
            </nav>

            <h1 className="text-2xl font-bold tracking-tight text-zinc-950">
              {selectedTrack === 'Semua Bidang'
                ? 'Katalog Materi & Modul Pembelajaran'
                : `Modul ${selectedTrack}`}
            </h1>

            <p className="text-xs sm:text-sm text-zinc-500">
              Jelajahi repositori kode terstruktur, algoritma, dan arsitektur sistem lintas bahasa pemrograman.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="text-xs text-zinc-500 hidden xl:inline">
              {filteredModules.length} Modul Tersedia • {TRACK_FILTERS.length - 1} Track
            </span>
            <Link
              href="/sandbox"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-medium shadow-2xs transition"
            >
              <Code2 className="w-3.5 h-3.5" />
              Buka Sandbox
            </Link>
          </div>
        </header>

        {(selectedTrack !== 'Semua Bidang' || selectedLang !== 'ALL' || normalizedQuery) && (
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-white border border-zinc-200 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-zinc-600">
              <span>Menampilkan</span>
              <strong className="text-zinc-950">{filteredModules.length} modul</strong>
              {selectedTrack !== 'Semua Bidang' && (
                <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-medium">
                  {selectedTrack}
                </span>
              )}
              {selectedLang !== 'ALL' && (
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-mono font-medium">
                  <LanguageLogo language={selectedLang} className="w-3.5 h-3.5" />
                  {selectedLang}
                </span>
              )}
              {normalizedQuery && (
                <span className="px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-700 font-mono">
                  &ldquo;{localSearch}&rdquo;
                </span>
              )}
            </div>

            <button
              onClick={() => {
                setSelectedLang('ALL');
                setLocalSearch('');
                handleSelectTrack('Semua Bidang');
              }}
              className="inline-flex items-center gap-1 text-zinc-500 hover:text-zinc-900 font-medium cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Reset Filter
            </button>
          </div>
        )}

        {filteredModules.length === 0 ? (
          <div className="bg-white rounded-xl border border-zinc-200 p-12 text-center space-y-2">
            <p className="text-sm font-medium text-zinc-900">Tidak ada modul yang sesuai filter</p>
            <p className="text-xs text-zinc-500">
              Coba pilih bahasa pemrograman lain atau atur ulang kata kunci pencarian.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3.5">
            {filteredModules.map((mod, idx) => {
              const workspaceHref =
                (() => {
                  const qs = new URLSearchParams();
                  if (selectedTrack !== 'Semua Bidang') qs.set('track', selectedTrack);
                  if (selectedLang !== 'ALL') qs.set('lang', selectedLang);
                  const queryStr = qs.toString();
                  return queryStr ? `/workspace/${mod.slug}?${queryStr}` : `/workspace/${mod.slug}`;
                })();

              return (
                <Link
                  key={mod.id}
                style={{ animationDelay: `${Math.min(idx * 35, 420)}ms` }}
                href={workspaceHref}
                  className="group bg-white rounded-xl border border-zinc-200 hover:border-zinc-300 p-5 shadow-2xs hover:shadow-sm transition flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="text-sm font-semibold text-zinc-950 group-hover:text-blue-600 transition leading-snug">
                        {mod.title}
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-sky-50 text-sky-700 border border-sky-100 font-mono text-[11px] font-medium">
                        <LanguageLogo language={mod.language} className="w-3.5 h-3.5" />
                        {mod.language}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-100 text-[11px] font-medium">
                        {mod.track}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-600 text-[11px]">
                        {mod.domain}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-600 leading-relaxed line-clamp-3">
                      {mod.summary}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-1">
                      {mod.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] text-zinc-500 bg-zinc-50 border border-zinc-200/80 px-1.5 py-0.5 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-zinc-100 flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1.5 text-zinc-400 font-mono text-[11px]">
                        <BookOpen className="w-3.5 h-3.5" />
                        {mod.id}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-zinc-800 group-hover:text-blue-600 transition">
                        Buka Ruang Belajar
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-xs font-medium text-zinc-500">
          Memuat katalog materi...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}