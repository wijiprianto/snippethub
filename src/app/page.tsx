'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Code2,
  Smartphone,
  Shield,
  Server,
  Cpu,
  Database,
  BookOpen,
  Gamepad2,
  Sparkles,
} from 'lucide-react';
import { INITIAL_CS_MODULES } from '@/lib/csVaultData';

const LEARNING_PATHS = [
  {
    title: 'Web Development',
    desc: 'Pengembangan antarmuka responsif berbasis HTML5 dan Tailwind CSS serta optimasi performa API menggunakan TypeScript.',
    icon: Code2,
    accent: 'border-[#A3E635]',
    badgeBg: 'bg-[#A3E635]',
  },
  {
    title: 'Mobile App Dev',
    desc: 'Pengelolaan aliran data asinkron pada Flutter (Dart Stream) serta penanganan status API yang aman pada Android (Kotlin) dan iOS (Swift).',
    icon: Smartphone,
    accent: 'border-[#22D3EE]',
    badgeBg: 'bg-[#22D3EE]',
  },
  {
    title: 'Cyber Security',
    desc: 'Implementasi autentikasi pesan HMAC-SHA256, protokol keamanan transportasi TLS 1.3, dan audit layanan jaringan.',
    icon: Shield,
    accent: 'border-[#FACC15]',
    badgeBg: 'bg-[#FACC15]',
  },
  {
    title: 'Backend & Cloud',
    desc: 'Penerapan pembatas lalu lintas API (Rate Limiter) dan akselerasi kueri basis data melalui arsitektur caching Redis.',
    icon: Server,
    accent: 'border-[#C084FC]',
    badgeBg: 'bg-[#C084FC]',
  },
  {
    title: 'Logic & Algorithms',
    desc: 'Penguatan logika pemrograman terstruktur, manipulasi struktur data pohon biner, dan algoritma pencarian rute graf.',
    icon: Cpu,
    accent: 'border-[#A3E635]',
    badgeBg: 'bg-[#A3E635]',
  },
  {
    title: 'Database & System',
    desc: 'Perancangan skema basis data relasional terstandar dengan relasi entitas yang terukur dan bebas redundansi.',
    icon: Database,
    accent: 'border-[#22D3EE]',
    badgeBg: 'bg-[#22D3EE]',
  },
];

export default function HomePage() {
  const featuredModules = INITIAL_CS_MODULES.slice(0, 4);

  return (
    <main className="max-w-[1440px] mx-auto w-full px-4 sm:px-8 py-8 space-y-10">
      <section className="brutal-card-lime p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <article className="lg:col-span-8 space-y-4">
          <p className="inline-flex items-center gap-2 bg-black text-[#A3E635] border-2 border-[#A3E635] px-3 py-1 font-mono text-xs font-black uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            REPOSITORI PEMBELAJARAN PEMROGRAMAN & ARSITEKTUR SISTEM
          </p>

          <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white leading-tight">
            Pahami Konsep Rekayasa Perangkat Lunak Melalui{' '}
            <span className="text-[#A3E635]">Cuplikan Kode Terstruktur</span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
            Setiap modul dilengkapi penjelasan konseptual yang lugas, contoh implementasi lintas bahasa pemrograman, serta lingkungan eksekusi dan visualisasi diagram secara langsung.
          </p>

          <nav className="flex flex-wrap items-center gap-3 pt-2" aria-label="Aksi Utama">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 bg-[#A3E635] hover:bg-[#bef264] text-black font-mono text-xs sm:text-sm font-black uppercase px-5 py-3 brutal-btn"
            >
              <BookOpen className="w-4 h-4 stroke-[2.5]" />
              JELAJAHI SEMUA MATERI
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </Link>

            <Link
              href="/playground"
              className="inline-flex items-center gap-2 bg-[#FACC15] hover:bg-[#fde047] text-black font-mono text-xs sm:text-sm font-black uppercase px-5 py-3 brutal-btn"
            >
              <Gamepad2 className="w-4 h-4 stroke-[2.5]" />
              KUIS & PLAYGROUND
            </Link>
          </nav>
        </article>

        <aside className="lg:col-span-4 bg-black border-2 border-white p-5 space-y-3 shadow-[4px_4px_0px_0px_#22D3EE]">
          <h2 className="font-mono text-xs font-black uppercase text-[#22D3EE] border-b border-zinc-800 pb-2">
            METODOLOGI PEMBELAJARAN
          </h2>
          <ol className="space-y-3 text-xs text-zinc-300">
            <li>
              <strong className="font-mono font-black text-[#A3E635] block">01. PEMAHAMAN KONSEPTUAL</strong>
              <span>Pelajari landasan teori dan tujuan penggunaan sebelum membaca sintaks program.</span>
            </li>
            <li>
              <strong className="font-mono font-black text-[#FACC15] block">02. ANALISIS BARIS KODE</strong>
              <span>Tinjau anotasi pada setiap baris krusial serta jalankan kode secara langsung.</span>
            </li>
            <li>
              <strong className="font-mono font-black text-[#22D3EE] block">03. EVALUASI MANDIRI</strong>
              <span>Uji penguasaan materi melalui kuis interaktif dan eksperimen pada sandbox.</span>
            </li>
          </ol>
        </aside>
      </section>

      <section className="space-y-4">
        <header className="flex items-center justify-between">
          <h2 className="font-mono text-sm sm:text-base font-black uppercase text-white">
            BIDANG SPESIALISASI UTAMA
          </h2>
          <Link
            href="/dashboard"
            className="font-mono text-xs font-black text-[#A3E635] hover:underline uppercase"
          >
            LIHAT SELURUH KATALOG →
          </Link>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {LEARNING_PATHS.map((path) => {
            const Icon = path.icon;
            return (
              <Link
                key={path.title}
                href={`/dashboard?track=${encodeURIComponent(path.title)}`}
                className={`group bg-[#121215] border-2 ${path.accent} p-5 shadow-[4px_4px_0px_0px_#ffffff] hover:-translate-y-0.5 transition flex flex-col justify-between gap-3`}
              >
                <header className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-3">
                    <span className={`p-2 ${path.badgeBg} text-black border border-white`}>
                      <Icon className="w-5 h-5 stroke-[2.5]" />
                    </span>
                    <h3 className="font-mono text-sm font-black uppercase text-white group-hover:text-[#A3E635] transition">
                      {path.title}
                    </h3>
                  </span>
                  <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 transition" />
                </header>
                <p className="text-xs text-zinc-300 leading-relaxed">{path.desc}</p>
              </Link>
            );
          })}
        </section>
      </section>

      <section className="space-y-4">
        <h2 className="font-mono text-sm sm:text-base font-black uppercase text-white">
          MATERI PILIHAN
        </h2>
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {featuredModules.map((mod) => (
            <Link
              key={mod.id}
              href={`/workspace/${mod.slug}?track=${encodeURIComponent(mod.track)}`}
              className="bg-[#121215] border-2 border-white p-5 shadow-[4px_4px_0px_0px_#A3E635] hover:border-[#A3E635] transition flex flex-col justify-between gap-3"
            >
              <header className="flex items-center justify-between gap-2">
                <span className="bg-[#FACC15] text-black font-mono text-[10px] font-black uppercase px-2 py-0.5">
                  {mod.track}
                </span>
                <span className="font-mono text-[11px] font-bold text-[#22D3EE]">
                  {mod.language.toUpperCase()}
                </span>
              </header>
              <h3 className="font-black text-base text-white uppercase">{mod.title}</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">{mod.explanation}</p>
              <footer className="pt-2 font-mono text-xs font-black text-[#A3E635]">
                [ BUKA RUANG BELAJAR → ]
              </footer>
            </Link>
          ))}
        </section>
      </section>
    </main>
  );
}