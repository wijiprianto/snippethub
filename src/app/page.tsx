'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Terminal,
  CheckCircle2,
  Play,
  Code2,
  Shield,
  Server,
  Cpu,
  Database,
  Smartphone,
} from 'lucide-react';
import { INITIAL_CS_MODULES } from '@/lib/csVaultData';
import { LanguageLogo } from '@/components/LanguageLogo';

const LANGUAGES = [
  { name: 'Go' },
  { name: 'Python' },
  { name: 'PHP' },
  { name: 'JavaScript' },
  { name: 'TypeScript' },
  { name: 'Rust' },
  { name: 'C++' },
];

const METHODOLOGY = [
  {
    step: 'Langkah 1',
    title: '01. Pemahaman Konseptual',
    desc: 'Pelajari landasan teori dan tujuan penggunaan sebelum membaca sintaks program.',
    icon: BookOpen,
  },
  {
    step: 'Langkah 2',
    title: '02. Analisis Baris Kode',
    desc: 'Tinjau anotasi pada setiap baris krusial serta jalankan kode secara langsung.',
    icon: Terminal,
  },
  {
    step: 'Langkah 3',
    title: '03. Evaluasi Mandiri',
    desc: 'Uji penguasaan materi melalui kuis interaktif dan eksperimen pada sandbox.',
    icon: CheckCircle2,
  },
];

const TRACK_PILLS = [
  { title: 'Web Development', icon: Code2 },
  { title: 'Mobile App Dev', icon: Smartphone },
  { title: 'Cyber Security', icon: Shield },
  { title: 'Backend & Cloud', icon: Server },
  { title: 'Logic & Algorithms', icon: Cpu },
  { title: 'Database & System', icon: Database },
];

export default function HomePage() {
  const featuredModules = INITIAL_CS_MODULES.slice(0, 4);

  return (
    <main className="max-w-[1280px] mx-auto w-full px-4 sm:px-8 py-10 space-y-12">
      {/* Hero Section */}
      <section className="space-y-6 pb-8 border-b border-zinc-200">
        <div className="space-y-3 max-w-3xl">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-zinc-400"
          >
            <span>Overview</span>
            <span>/</span>
            <span className="text-zinc-600">Welcome to SnippetHub</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 leading-[1.18]">
            Pahami Konsep Rekayasa Perangkat Lunak Melalui Cuplikan Kode Terstruktur
          </h1>

          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-2xl">
            Repositori pembelajaran pemrograman multi-bahasa yang dilengkapi penjelasan konseptual lugas, anotasi kode, visualisasi diagram, serta sandbox eksekusi langsung.
          </p>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white text-xs sm:text-sm font-medium shadow-2xs transition"
          >
            Jelajahi Semua Materi
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/playground"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-white hover:bg-zinc-50 text-zinc-800 border border-zinc-200 text-xs sm:text-sm font-medium shadow-2xs transition"
          >
            Kuis &amp; Playground
          </Link>

          <Link
            href="/onboarding"
            className="inline-flex items-center gap-1.5 h-10 px-3 rounded-lg text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100/80 text-xs sm:text-sm font-medium transition"
          >
            <Play className="w-3.5 h-3.5 text-zinc-500" />
            Mulai Cepat
          </Link>
        </div>

        {/* Language Quick-Filter Pills */}
        <div className="pt-2 flex flex-wrap items-center gap-2">
          {LANGUAGES.map((lang) => (
            <Link
              key={lang.name}
              href={`/dashboard?q=${encodeURIComponent(lang.name)}`}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white hover:bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-700 hover:border-zinc-300 shadow-2xs transition"
            >
              <LanguageLogo language={lang.name} className="w-4 h-4" />
              {lang.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Metodologi Pembelajaran */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-zinc-950">
            Metodologi Pembelajaran
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Langkah terstruktur untuk menguasai konsep dan sintaksis
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {METHODOLOGY.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="bg-white rounded-xl border border-zinc-200 p-5 shadow-2xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-semibold text-zinc-950">
                      {item.title}
                    </h3>
                    <span className="p-1.5 rounded-md bg-zinc-50 border border-zinc-200 text-zinc-500 shrink-0">
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <span className="text-[11px] font-medium text-zinc-400">
                  {item.step}
                </span>
              </article>
            );
          })}
        </div>
      </section>

      {/* Modul Pilihan & Materi Populer */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-zinc-950">
              Modul Pilihan &amp; Materi Populer
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Cuplikan kode siap uji lintas bidang rekayasa perangkat lunak
            </p>
          </div>

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 hover:text-zinc-950 transition shrink-0"
          >
            Lihat Seluruh Katalog
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredModules.map((mod, idx) => (
            <Link
              key={mod.id}
              href={`/workspace/${mod.slug}?track=${encodeURIComponent(mod.track)}`}
              className="group bg-white rounded-xl border border-zinc-200 hover:border-zinc-300 p-5 shadow-2xs hover:shadow-sm transition flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium text-zinc-400">
                    Modul 0{idx + 1}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-100 font-mono text-[11px] font-medium">
                    <LanguageLogo language={mod.language} className="w-3.5 h-3.5" />
                    {mod.language}
                  </span>
                </div>

                <h3 className="text-sm font-semibold text-zinc-950 group-hover:text-blue-600 transition line-clamp-2">
                  {mod.title}
                </h3>

                <p className="text-xs text-zinc-500 leading-relaxed line-clamp-3">
                  {mod.explanation}
                </p>
              </div>

              <div className="pt-2 border-t border-zinc-100 flex items-center justify-between text-xs font-medium text-zinc-800 group-hover:text-blue-600 transition">
                <span>Buka Modul</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        {/* Bidang Spesialisasi Compact Strip */}
        <div className="pt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-zinc-400 mr-1">Tracks:</span>
          {TRACK_PILLS.map((track) => {
            const Icon = track.icon;
            return (
              <Link
                key={track.title}
                href={`/dashboard?track=${encodeURIComponent(track.title)}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100/80 hover:bg-zinc-200/70 text-xs font-medium text-zinc-700 transition"
              >
                <Icon className="w-3.5 h-3.5 text-zinc-500" />
                {track.title}
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}