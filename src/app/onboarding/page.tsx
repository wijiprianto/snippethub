'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  LayoutTemplate,
  ServerCog,
  GitFork,
  Network,
  Check,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

const TRACKS = [
  {
    id: 'frontend',
    title: 'Frontend & UI Engineering',
    desc: 'Komponen UI interaktif, Navbars, Cards, Modals, responsivitas Mobile/Tablet/Desktop, & Tailwind Sandbox.',
    tags: ['React', 'Vue', 'Tailwind CSS', 'TypeScript', 'HTML'],
    stats: '12 Modul • 140+ Snippets • Live UI Sandbox',
    icon: LayoutTemplate,
    popular: true,
  },
  {
    id: 'backend',
    title: 'Backend APIs & Database Architecture',
    desc: 'Route handler, autentikasi JWT/OAuth, skema relasi database (ERD & DBML), caching, & API tester.',
    tags: ['Python (FastAPI)', 'Go (Gin)', 'PostgreSQL', 'Redis', 'SQL'],
    stats: '15 Modul • 180+ Snippets • Live API Tester',
    icon: ServerCog,
    popular: false,
  },
  {
    id: 'algorithm',
    title: 'Algoritma, Flowchart & Informatika',
    desc: 'Struktur data, searching & sorting, visualisasi flowchart otomatis, & trace jalannya kode baris demi baris.',
    tags: ['Python', 'Go', 'C++', 'Pseudocode', 'Mermaid.js'],
    stats: '18 Modul • 120+ Snippets • Step Debugger',
    icon: GitFork,
    popular: false,
  },
  {
    id: 'system_design',
    title: 'Arsitektur Sistem & DevOps',
    desc: 'Desain sistem terdistribusi, sequence diagram, Docker container, CI/CD pipeline, & topologi caching.',
    tags: ['Docker', 'Kubernetes', 'Bash', 'YAML', 'Sequence'],
    stats: '10 Modul • 95+ Snippets • Architecture Trace',
    icon: Network,
    popular: false,
  },
];

const LANGUAGES = ['React / TypeScript', 'Python', 'Go', 'Node.js', 'C++', 'HTML / Tailwind'];
const DIAGRAM_TOOLS = ['Mermaid.js / DBML', 'PlantUML', 'React Flow Canvas'];

export default function OnboardingPage() {
  const router = useRouter();
  const [selectedTrack, setSelectedTrack] = useState('frontend');
  const [defaultLang, setDefaultLang] = useState('React / TypeScript');
  const [diagramTool, setDiagramTool] = useState('Mermaid.js / DBML');

  const handleComplete = () => {
    localStorage.setItem(
      'snippethub_prefs',
      JSON.stringify({ selectedTrack, defaultLang, diagramTool })
    );
    router.push('/dashboard');
  };

  return (
    <div className="max-w-5xl mx-auto w-full px-5 py-8 space-y-7">
      {/* Header Setup Wizard */}
      <header className="bg-white rounded-2xl border border-zinc-200 p-6 sm:p-7 shadow-2xs text-center space-y-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 font-mono text-[11px] font-semibold text-blue-700">
          <Sparkles className="w-3.5 h-3.5" />
          Setup Wizard • Step 1 of 1
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
          Selamat Datang di SnippetHub
        </h1>
        <p className="text-xs sm:text-sm text-zinc-600 max-w-xl mx-auto leading-relaxed">
          Pilih jalur fokus repositori kode dan diagram informatika untuk menyesuaikan workspace interaktifmu.
        </p>
      </header>

      {/* Grid Pilihan Track */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {TRACKS.map((track) => {
          const Icon = track.icon;
          const active = selectedTrack === track.id;
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => setSelectedTrack(track.id)}
              className={`text-left p-5 rounded-xl border transition flex flex-col justify-between gap-4 cursor-pointer ${
                active
                  ? 'bg-blue-50/40 border-blue-600 ring-1 ring-blue-600/20 shadow-xs'
                  : 'bg-white border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50/60 shadow-2xs'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`p-2 rounded-lg border ${
                        active
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-zinc-100 text-zinc-700 border-zinc-200'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    {track.popular && (
                      <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                        Populer
                      </span>
                    )}
                  </div>

                  <span
                    className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
                      active
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-white border-zinc-300 text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                </div>

                <div>
                  <h2 className="font-semibold text-base text-zinc-950">{track.title}</h2>
                  <p className="text-xs text-zinc-600 mt-1 leading-relaxed">{track.desc}</p>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <div className="flex flex-wrap gap-1.5">
                  {track.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono text-zinc-700 bg-zinc-100 border border-zinc-200/80 rounded-md px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="font-mono text-[11px] text-zinc-500">{track.stats}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Konfigurasi Default */}
      <section className="bg-white rounded-xl border border-zinc-200 p-5 sm:p-6 shadow-2xs flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-4 flex-1">
          <div>
            <label className="block text-xs font-semibold text-zinc-800 mb-2">
              Bahasa Pemrograman Default
            </label>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setDefaultLang(lang)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-xs border transition cursor-pointer ${
                    defaultLang === lang
                      ? 'bg-zinc-900 text-white border-zinc-900 font-medium'
                      : 'bg-zinc-50 border-zinc-200 text-zinc-700 hover:bg-zinc-100'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-800 mb-2">
              Engine Visualisasi Diagram Default
            </label>
            <div className="flex flex-wrap gap-2">
              {DIAGRAM_TOOLS.map((tool) => (
                <button
                  key={tool}
                  type="button"
                  onClick={() => setDiagramTool(tool)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-xs border transition cursor-pointer ${
                    diagramTool === tool
                      ? 'bg-blue-600 text-white border-blue-600 font-medium'
                      : 'bg-zinc-50 border-zinc-200 text-zinc-700 hover:bg-zinc-100'
                  }`}
                >
                  {tool}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleComplete}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold px-6 py-3.5 shadow-xs transition cursor-pointer shrink-0 shrink-0 whitespace-nowrap"
        >
          Inisialisasi Workspace
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
}