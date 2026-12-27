'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  LayoutGrid,
  Code2,
  Smartphone,
  Shield,
  Server,
  Cpu,
  Database,
  BookOpen,
} from 'lucide-react';
import { CsModuleItem, INITIAL_CS_MODULES } from '@/lib/csVaultData';

const TRACK_FILTERS: { label: string; icon: React.ElementType }[] = [
  { label: 'Semua Bidang', icon: LayoutGrid },
  { label: 'Web Development', icon: Code2 },
  { label: 'Mobile App Dev', icon: Smartphone },
  { label: 'Cyber Security', icon: Shield },
  { label: 'Backend & Cloud', icon: Server },
  { label: 'Logic & Algorithms', icon: Cpu },
  { label: 'Database & System', icon: Database },
];

const ALL_LANGUAGES = [
  'ALL',
  'HTML',
  'JavaScript',
  'TypeScript',
  'Dart',
  'Kotlin',
  'Swift',
  'Python',
  'Go',
  'Rust',
  'C++',
  'Java',
  'PHP',
  'Bash',
  'DBML',
  'Mermaid',
];

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const trackParam = searchParams.get('track');
  const queryParam = (searchParams.get('q') || '').trim().toLowerCase();

  const [modules, setModules] = useState<CsModuleItem[]>(INITIAL_CS_MODULES);
  const [selectedTrack, setSelectedTrack] = useState<string>(trackParam || 'Semua Bidang');
  const [selectedLang, setSelectedLang] = useState<string>('ALL');

  useEffect(() => {
    let active = true;
    fetch('/api/modules')
      .then((res) => res.json())
      .then((data) => {
        if (active && Array.isArray(data.modules)) {
          setModules(data.modules);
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
    if (trackParam && TRACK_FILTERS.some((t) => t.label === trackParam)) {
      setSelectedTrack(trackParam);
      setSelectedLang('ALL');
    } else if (!trackParam) {
      setSelectedTrack('Semua Bidang');
    }
  }, [trackParam]);

  const handleSelectTrack = (label: string) => {
    setSelectedTrack(label);
    setSelectedLang('ALL');
    if (label === 'Semua Bidang') {
      router.push('/dashboard');
    } else {
      router.push(`/dashboard?track=${encodeURIComponent(label)}`);
    }
  };

  const filteredModules = modules.filter((m) => {
    const matchTrack = selectedTrack === 'Semua Bidang' || m.track === selectedTrack;
    const matchLang =
      selectedLang === 'ALL' || m.language.toLowerCase() === selectedLang.toLowerCase();
    const matchQuery =
      !queryParam ||
      m.title.toLowerCase().includes(queryParam) ||
      m.summary.toLowerCase().includes(queryParam) ||
      m.language.toLowerCase().includes(queryParam) ||
      m.track.toLowerCase().includes(queryParam) ||
      m.tags.some((t) => t.toLowerCase().includes(queryParam));

    return matchTrack && matchLang && matchQuery;
  });

  const availableLanguages = ALL_LANGUAGES.filter((lang) => {
    if (lang === 'ALL') return true;
    if (selectedTrack === 'Semua Bidang') return true;
    return modules.some(
      (m) => m.track === selectedTrack && m.language.toLowerCase() === lang.toLowerCase()
    );
  });

  return (
    <main className="max-w-[1540px] mx-auto w-full p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
      <aside className="lg:col-span-3 space-y-5">
        <nav className="brutal-card p-3.5 space-y-1.5" aria-label="Filter Bidang">
          <h2 className="font-mono text-xs font-black uppercase tracking-wider text-[#FACC15] px-2 py-1.5 border-b-2 border-zinc-800">
            BIDANG & SPESIALISASI
          </h2>
          {TRACK_FILTERS.map((item) => {
            const Icon = item.icon;
            const active = selectedTrack === item.label;
            return (
              <button
                key={item.label}
                onClick={() => handleSelectTrack(item.label)}
                className={`w-full text-left px-3 py-2.5 border-2 transition flex items-center gap-2.5 font-mono text-xs font-bold ${
                  active
                    ? 'bg-[#A3E635] text-black border-white shadow-[3px_3px_0px_0px_#ffffff]'
                    : 'bg-black text-zinc-300 border-zinc-800 hover:border-white'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-black' : 'text-[#A3E635]'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <article className="brutal-card-cyan p-4 space-y-2">
          <h2 className="font-mono text-xs font-black uppercase text-[#22D3EE]">
            FOKUS BIDANG AKTIF
          </h2>
          <p className="text-xs text-zinc-300 leading-relaxed">
            Menampilkan <strong className="text-white">{filteredModules.length} modul</strong> pada kategori{' '}
            <strong className="text-[#FACC15]">{selectedTrack}</strong>.
          </p>
          {selectedTrack !== 'Semua Bidang' && (
            <button
              onClick={() => handleSelectTrack('Semua Bidang')}
              className="font-mono text-[11px] font-black uppercase text-[#A3E635] hover:underline"
            >
              [ TAMPILKAN SEMUA BIDANG ]
            </button>
          )}
        </article>
      </aside>

      <section className="lg:col-span-9 space-y-5">
        <header className="brutal-card-lime p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <hgroup>
            <p className="inline-block bg-black text-[#A3E635] border border-[#A3E635] px-2 py-0.5 font-mono text-[10px] font-black uppercase mb-1.5">
              {selectedTrack === 'Semua Bidang'
                ? 'KATALOG LENGKAP LINTAS BIDANG'
                : `JALUR SPESIALISASI: ${selectedTrack.toUpperCase()}`}
            </p>
            <h1 className="text-lg sm:text-2xl font-black uppercase tracking-tight text-white">
              {selectedTrack === 'Semua Bidang'
                ? 'Pustaka Materi & Referensi Kode Teknis'
                : `Materi Pembelajaran ${selectedTrack}`}
            </h1>
            <p className="text-xs text-zinc-300 mt-1">
              Kumpulan implementasi teruji lengkap dengan penjelasan konseptual, anotasi kode, dan pratinjau visual.
            </p>
          </hgroup>

          <Link
            href="/sandbox"
            className="shrink-0 flex items-center justify-center gap-2 bg-[#22D3EE] hover:bg-[#67e8f9] text-black font-mono text-xs font-black uppercase px-4 py-3 brutal-btn"
          >
            <Code2 className="w-4 h-4 stroke-[2.5]" />
            BUKA SANDBOX BEBAS
          </Link>
        </header>

        <nav className="flex flex-wrap items-center gap-1.5" aria-label="Filter Bahasa Pemrograman">
          {availableLanguages.map((lang) => (
            <button
              key={lang}
              onClick={() => setSelectedLang(lang)}
              className={`px-2.5 py-1 font-mono text-[11px] font-black uppercase border-2 transition ${
                selectedLang === lang
                  ? 'bg-[#22D3EE] text-black border-white shadow-[2px_2px_0px_0px_#ffffff]'
                  : 'bg-[#121215] text-zinc-300 border-zinc-700 hover:border-white'
              }`}
            >
              {lang === 'ALL' ? 'SEMUA BAHASA' : lang}
            </button>
          ))}
        </nav>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredModules.map((mod) => {
            const workspaceHref =
              selectedTrack !== 'Semua Bidang'
                ? `/workspace/${mod.slug}?track=${encodeURIComponent(selectedTrack)}`
                : `/workspace/${mod.slug}`;

            return (
              <Link
                key={mod.id}
                href={workspaceHref}
                className="group bg-[#121215] border-2 border-white p-5 shadow-[4px_4px_0px_0px_#ffffff] hover:shadow-[6px_6px_0px_0px_#A3E635] hover:border-[#A3E635] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4"
              >
                <article className="space-y-2.5">
                  <header className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-black uppercase bg-[#FACC15] text-black border border-white px-2 py-0.5">
                      {mod.track} • {mod.domain}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-zinc-400">
                      {mod.id}
                    </span>
                  </header>

                  <h2 className="font-black text-base text-white group-hover:text-[#A3E635] transition uppercase leading-snug">
                    {mod.title}
                  </h2>
                  <p className="text-xs text-zinc-300 leading-relaxed">{mod.summary}</p>
                </article>

                <footer className="space-y-3">
                  <ul className="flex flex-wrap gap-1.5">
                    {mod.tags.map((t) => (
                      <li
                        key={t}
                        className="font-mono text-[10px] font-bold bg-black text-zinc-200 border border-zinc-700 px-2 py-0.5"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>

                  <p className="pt-2.5 border-t-2 border-zinc-800 flex items-center justify-between font-mono text-xs">
                    <span className="text-zinc-400 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#22D3EE]" />
                      {mod.language.toUpperCase()}
                    </span>
                    <span className="font-black text-[#A3E635] uppercase">
                      [ BUKA RUANG BELAJAR → ]
                    </span>
                  </p>
                </footer>
              </Link>
            );
          })}
        </section>
      </section>
    </main>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <p className="p-8 font-mono text-xs font-black uppercase text-[#A3E635]">
          MEMUAT_KATALOG_MATERI...
        </p>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}