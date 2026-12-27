'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Code2, GitBranch, Database, Layers, Play, Download, Compass } from 'lucide-react';

const SEARCH_ITEMS = [
  { title: 'Explore Vault Dashboard', category: 'Navigasi', href: '/dashboard', icon: Compass },
  { title: 'Setup & Onboarding Wizard', category: 'Navigasi', href: '/onboarding', icon: Compass },
  { title: 'Glassmorphic Responsive Navbar', category: 'UI Component', href: '/workspace/glassmorphic-navbar', icon: Code2 },
  { title: 'OAuth2 & JWT Full-Stack Chain', category: 'Stack Chain', href: '/chain/oauth2-auth-flow', icon: Layers },
  { title: 'Interactive CSS & Quiz Playground', category: 'Playground', href: '/playground/navbar-customizer', icon: Play },
  { title: 'E-Commerce PostgreSQL & DBML ERD', category: 'Database', href: '/database/ecommerce-erd', icon: Database },
  { title: 'Binary Search Flowchart & Trace', category: 'Algoritma', href: '/algorithm/binary-search', icon: GitBranch },
  { title: 'Full-Stack Export & ZIP Hub', category: 'Export', href: '/export/ecommerce-stack', icon: Download },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (!open) return null;

  const filtered = SEARCH_ITEMS.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 flex items-start justify-center pt-24 px-4"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg bg-[#121215] border-2 border-white shadow-[6px_6px_0px_0px_#A3E635] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 bg-black border-b-2 border-white">
          <Search className="w-4 h-4 text-[#A3E635]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="CARI SNIPPET, DIAGRAM ERD, FLOWCHART..."
            className="w-full bg-transparent font-mono text-xs text-white placeholder-zinc-500 focus:outline-none"
          />
          <kbd className="font-mono text-[10px] font-bold text-black bg-[#FACC15] px-1.5 py-0.5">
            ESC
          </kbd>
        </div>

        <div className="max-h-72 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-8 text-center font-mono text-xs text-zinc-500">
              TIDAK ADA HASIL YANG COCOK.
            </div>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.href}
                  onClick={() => {
                    router.push(item.href);
                    setOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 bg-black hover:bg-[#A3E635] text-white hover:text-black border border-zinc-800 hover:border-white transition text-left group"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-[#22D3EE] group-hover:text-black" />
                    <span className="font-mono text-xs font-bold">{item.title}</span>
                  </div>
                  <span className="font-mono text-[10px] font-black uppercase bg-zinc-900 group-hover:bg-black text-zinc-300 group-hover:text-[#A3E635] px-2 py-0.5">
                    {item.category}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}