'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Terminal,
  Keyboard,
  Search,
  Layers,
  Code2,
  GitBranch,
  Database,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { LanguageLogo } from '@/components/LanguageLogo';

type GuideSection = {
  id: string;
  category: 'Memulai' | 'Sandbox & Runtime' | 'Visualisasi';
  title: string;
  summary: string;
  steps: string[];
  example?: string;
};

const GUIDES: GuideSection[] = [
  {
    id: 'vault-workflow',
    category: 'Memulai',
    title: 'Menjelajahi & Menyaring Code Vault',
    summary: 'Gunakan filter bahasa pemrograman di sidebar kiri atau kolom pencarian cepat untuk menemukan snippet, algoritma, dan arsitektur sistem.',
    steps: [
      'Buka halaman Vault (/dashboard) dan pilih bahasa di panel kiri (misalnya Go, Python, atau TypeScript).',
      'Ketik kata kunci judul, konsep, atau tag di kotak pencarian atas.',
      'Klik kartu modul untuk membuka tampilan penuh beserta penjelasan dan opsi ekspor.',
    ],
  },
  {
    id: 'sandbox-run',
    category: 'Sandbox & Runtime',
    title: 'Menjalankan Kode di Free Code Playground',
    summary: 'Sandbox mendukung eksekusi kode konsol multi-bahasa sekaligus pratinjau visual langsung dalam satu tampilan split-pane.',
    steps: [
      'Pilih target bahasa pada dropdown di header halaman /sandbox.',
      'Klik "Load Template" untuk memuat contoh cepat atau tulis kode langsung di panel editor kiri.',
      'Tekan "Run Code" (atau "Render Preview" untuk HTML, Mermaid, dan DBML) untuk melihat hasil di kanan.',
    ],
  },
  {
    id: 'mermaid-syntax',
    category: 'Visualisasi',
    title: 'Membuat Diagram Alur dengan Mermaid.js',
    summary: 'Render flowchart, sequence diagram, atau ER diagram secara langsung tanpa instalasi ekstensi tambahan.',
    steps: [
      'Pilih mode "Mermaid.js (Flowchart & Sequence)" di Sandbox atau buka modul bertipe diagram.',
      'Awali definisi dengan kata kunci valid seperti flowchart LR, graph TD, atau sequenceDiagram.',
    ],
    example: 'flowchart LR\n  Client --> API_Gateway --> Service --> Database',
  },
  {
    id: 'dbml-syntax',
    category: 'Visualisasi',
    title: 'Merancang Skema Relasi Database (DBML)',
    summary: 'Tulis definisi tabel dan relasi menggunakan sintaks DBML untuk menghasilkan kanvas ERD interaktif.',
    steps: [
      'Pilih mode "DBML (Diagram Relasi Basis Data)" di Sandbox.',
      'Definisikan tabel dengan blok Table nama_tabel { kolom tipe [constraint] } dan pastikan kurung kurawal seimbang.',
    ],
    example: 'Table users {\n  id int [pk]\n  email varchar\n  created_at timestamp\n}',
  },
];

const SHORTCUTS = [
  { keys: 'Ctrl + K', desc: 'Buka Command Palette untuk lompat ke modul atau halaman' },
  { keys: 'Ctrl + Shift + R', desc: 'Hard refresh browser saat memperbarui aset lokal' },
  { keys: 'Tab', desc: 'Indentasi kode di dalam editor Sandbox & Workspace' },
];

const RUNTIMES = [
  { lang: 'go', label: 'Go (Golang)', note: 'Eksekusi konsol standar (main.go)' },
  { lang: 'python', label: 'Python 3', note: 'Skrip & algoritma standar (main.py)' },
  { lang: 'typescript', label: 'TypeScript', note: 'Node / TS runner (index.ts)' },
  { lang: 'javascript', label: 'JavaScript', note: 'Node.js runtime (index.js)' },
  { lang: 'rust', label: 'Rust', note: 'Kompilasi & eksekusi tunggal (main.rs)' },
  { lang: 'cpp', label: 'C++', note: 'Kompilasi standar C++17/20 (main.cpp)' },
  { lang: 'java', label: 'Java', note: 'Kelas utama Main.java' },
  { lang: 'php', label: 'PHP 8', note: 'CLI script (index.php)' },
  { lang: 'html', label: 'HTML5 + Tailwind', note: 'Live UI iframe terisolasi' },
  { lang: 'mermaid', label: 'Mermaid.js', note: 'Flowchart, sequence, class, ERD' },
  { lang: 'dbml', label: 'DBML', note: 'Kanvas Entity Relationship Diagram' },
];

export default function HelpCenterPage() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const q = query.trim().toLowerCase();
  const filteredGuides = GUIDES.filter((g) => {
    const matchCat = activeCategory === 'ALL' || g.category === activeCategory;
    const matchText =
      !q ||
      g.title.toLowerCase().includes(q) ||
      g.summary.toLowerCase().includes(q) ||
      g.steps.some((s) => s.toLowerCase().includes(q));
    return matchCat && matchText;
  });

  return (
    <div className="min-h-[calc(100vh-56px)] bg-[#FAFAFA] text-zinc-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <section className="rounded-2xl bg-white border border-zinc-200 p-6 sm:p-8 shadow-2xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-medium">
              <BookOpen className="w-3.5 h-3.5" />
              Help Center &amp; Documentation
            </div>
            <Link
              href="/sandbox"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950 transition"
            >
              Coba langsung di Sandbox
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-1.5 max-w-2xl">
            <h1 className="text-2xl font-bold tracking-tight text-zinc-950">
              Panduan Penggunaan SnippetHub
            </h1>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Dokumentasi singkat untuk menjelajahi Code Vault, menjalankan kode multi-bahasa di Sandbox, serta merender diagram Mermaid dan skema DBML.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari panduan (mis. Mermaid, DBML, Sandbox, filter)..."
                className="w-full h-10 pl-10 pr-4 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-blue-500 transition"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {['ALL', 'Memulai', 'Sandbox & Runtime', 'Visualisasi'].map((cat) => {
                const btnClass = activeCategory === cat
                  ? 'h-10 px-3.5 rounded-xl text-xs font-medium border transition cursor-pointer bg-zinc-900 text-white border-zinc-900'
                  : 'h-10 px-3.5 rounded-xl text-xs font-medium border transition cursor-pointer bg-white text-zinc-600 border-zinc-200 hover:bg-zinc-50';
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={btnClass}
                  >
                    {cat === 'ALL' ? 'Semua Topik' : cat}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-zinc-900 flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-600" />
              Panduan Langkah demi Langkah
            </h2>
            <span className="font-mono text-xs text-zinc-400">{filteredGuides.length} topik</span>
          </div>

          {filteredGuides.length === 0 ? (
            <div className="rounded-xl bg-white border border-zinc-200 p-8 text-center space-y-2">
              <p className="text-sm font-medium text-zinc-800">Topik tidak ditemukan</p>
              <p className="text-xs text-zinc-500">Coba kata kunci lain atau pilih kategori Semua Topik.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredGuides.map((guide) => (
                <article key={guide.id} className="rounded-xl bg-white border border-zinc-200 p-5 shadow-2xs flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-zinc-100 text-[11px] font-medium text-zinc-600">{guide.category}</span>
                      {guide.id === 'mermaid-syntax' ? (
                        <GitBranch className="w-4 h-4 text-pink-600" />
                      ) : guide.id === 'dbml-syntax' ? (
                        <Database className="w-4 h-4 text-sky-600" />
                      ) : guide.id === 'sandbox-run' ? (
                        <Terminal className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Code2 className="w-4 h-4 text-blue-600" />
                      )}
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-sm font-semibold text-zinc-950">{guide.title}</h3>
                      <p className="text-xs text-zinc-500 leading-relaxed">{guide.summary}</p>
                    </div>
                    <ol className="space-y-1.5 pt-1">
                      {guide.steps.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-zinc-700">
                          <span className="w-4 h-4 rounded-full bg-zinc-100 text-zinc-600 font-mono text-[10px] flex items-center justify-center shrink-0 mt-0.5">{idx + 1}</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  {guide.example && (
                    <pre className="rounded-lg bg-[#0F172A] text-slate-200 font-mono text-[11px] p-3 overflow-x-auto leading-relaxed">{guide.example}</pre>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 rounded-xl bg-white border border-zinc-200 p-5 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-zinc-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Bahasa &amp; Runtime Didukung
              </h2>
              <span className="font-mono text-[11px] text-zinc-400">{RUNTIMES.length} target</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {RUNTIMES.map((r) => (
                <div key={r.lang} className="flex items-center gap-2.5 p-2.5 rounded-lg bg-zinc-50 border border-zinc-200/80">
                  <LanguageLogo language={r.lang} className="w-4 h-4" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-zinc-900 truncate">{r.label}</p>
                    <p className="text-[11px] text-zinc-500 truncate">{r.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-white border border-zinc-200 p-5 shadow-2xs flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <h2 className="text-sm font-semibold text-zinc-900 flex items-center gap-2">
                <Keyboard className="w-4 h-4 text-zinc-700" />
                Pintasan Keyboard
              </h2>
              <div className="space-y-2.5">
                {SHORTCUTS.map((sc) => (
                  <div key={sc.keys} className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-zinc-50 border border-zinc-200/80">
                    <span className="text-xs text-zinc-600">{sc.desc}</span>
                    <kbd className="shrink-0 font-mono text-[11px] font-medium text-zinc-800 bg-white border border-zinc-200 px-2 py-0.5 rounded-md">{sc.keys}</kbd>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-lg bg-emerald-50/70 border border-emerald-200 p-3.5 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-xs text-emerald-900 leading-relaxed">
                Butuh bantuan lebih lanjut atau menemukan bug pada compiler? Gunakan widget Customer Support di pojok kanan bawah atau asisten AI di dalam editor.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
