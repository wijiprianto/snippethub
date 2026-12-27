'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  LayoutTemplate,
  ServerCog,
  GitFork,
  Network,
  CheckSquare,
  Square,
  ArrowRight,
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
    accent: 'shadow-[5px_5px_0px_0px_#A3E635]',
  },
  {
    id: 'backend',
    title: 'Backend APIs & Database Architecture',
    desc: 'Route handler, autentikasi JWT/OAuth, skema relasi database (ERD & DBML), caching, & API tester.',
    tags: ['Python (FastAPI)', 'Go (Gin)', 'PostgreSQL', 'Redis', 'SQL'],
    stats: '15 Modul • 180+ Snippets • Live API Tester',
    icon: ServerCog,
    popular: false,
    accent: 'shadow-[5px_5px_0px_0px_#22D3EE]',
  },
  {
    id: 'algorithm',
    title: 'Algoritma, Flowchart & Informatika',
    desc: 'Struktur data, searching & sorting, visualisasi flowchart otomatis, & trace jalannya kode baris demi baris.',
    tags: ['Python', 'Go', 'C++', 'Pseudocode', 'Mermaid.js'],
    stats: '18 Modul • 120+ Snippets • Step Debugger',
    icon: GitFork,
    popular: false,
    accent: 'shadow-[5px_5px_0px_0px_#FACC15]',
  },
  {
    id: 'system_design',
    title: 'Arsitektur Sistem & DevOps',
    desc: 'Desain sistem terdistribusi, sequence diagram, Docker container, CI/CD pipeline, & topologi caching.',
    tags: ['Docker', 'Kubernetes', 'Bash', 'YAML', 'Sequence'],
    stats: '10 Modul • 95+ Snippets • Architecture Trace',
    icon: Network,
    popular: false,
    accent: 'shadow-[5px_5px_0px_0px_#F472B6]',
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
      <div className="brutal-card-lime p-6 text-center space-y-2">
        <span className="inline-block font-mono text-xs font-black uppercase bg-[#FACC15] text-black border border-white px-3 py-0.5">
          SETUP WIZARD • STEP 1 OF 1
        </span>
        <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
          Selamat Datang di SnippetHub!
        </h1>
        <p className="text-xs sm:text-sm text-zinc-300 max-w-xl mx-auto">
          Pilih jalur fokus repositori kode dan diagram informatika untuk menyesuaikan workspace interaktifmu.
        </p>
      </div>

      {/* Grid Pilihan Track */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {TRACKS.map((track) => {
          const Icon = track.icon;
          const active = selectedTrack === track.id;
          return (
            <button
              key={track.id}
              onClick={() => setSelectedTrack(track.id)}
              className={`text-left p-5 bg-[#121215] border-2 transition flex flex-col justify-between gap-4 ${
                active
                  ? `border-[#A3E635] ${track.accent} -translate-x-0.5 -translate-y-0.5`
                  : 'border-white shadow-[4px_4px_0px_0px_#ffffff] hover:border-[#22D3EE]'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`p-2 border-2 border-white ${
                        active ? 'bg-[#A3E635] text-black' : 'bg-black text-[#22D3EE]'
                      }`}
                    >
                      <Icon className="w-5 h-5 stroke-[2.5]" />
                    </div>
                    {track.popular && (
                      <span className="font-mono text-[10px] font-black uppercase bg-[#FACC15] text-black border border-white px-2 py-0.5">
                        POPULER
                      </span>
                    )}
                  </div>
                  {active ? (
                    <CheckSquare className="w-5 h-5 text-[#A3E635]" />
                  ) : (
                    <Square className="w-5 h-5 text-zinc-600" />
                  )}
                </div>

                <div>
                  <h2 className="font-black text-base uppercase text-white">{track.title}</h2>
                  <p className="text-xs text-zinc-300 mt-1 leading-relaxed">{track.desc}</p>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {track.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono font-bold text-zinc-200 bg-black border border-zinc-700 px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="font-mono text-[11px] text-zinc-400 font-bold">{track.stats}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Konfigurasi Bawah */}
      <div className="brutal-card p-5 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-4 flex-1">
          <div>
            <label className="block font-mono text-xs font-black uppercase text-[#FACC15] mb-2">
              Bahasa Pemrograman Default
            </label>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang}
                  onClick={() => setDefaultLang(lang)}
                  className={`px-3 py-1.5 font-mono text-xs font-bold uppercase border-2 transition ${
                    defaultLang === lang
                      ? 'bg-[#22D3EE] text-black border-white shadow-[2px_2px_0px_0px_#ffffff]'
                      : 'bg-black border-zinc-700 text-zinc-300 hover:border-white'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs font-black uppercase text-[#22D3EE] mb-2">
              Engine Visualisasi Diagram Default
            </label>
            <div className="flex flex-wrap gap-2">
              {DIAGRAM_TOOLS.map((tool) => (
                <button
                  key={tool}
                  onClick={() => setDiagramTool(tool)}
                  className={`px-3 py-1.5 font-mono text-xs font-bold uppercase border-2 transition ${
                    diagramTool === tool
                      ? 'bg-[#FACC15] text-black border-white shadow-[2px_2px_0px_0px_#ffffff]'
                      : 'bg-black border-zinc-700 text-zinc-300 hover:border-white'
                  }`}
                >
                  {tool}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={handleComplete}
          className="flex items-center justify-center gap-2 bg-[#A3E635] hover:bg-[#bef264] text-black font-mono text-xs font-black uppercase px-6 py-3.5 brutal-btn"
        >
          Inisialisasi Workspace
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
}