'use client';
import { createPortal } from 'react-dom';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  Code2,
  GitBranch,
  Database,
  Layers,
  Play,
  Download,
  Compass,
  Box,
} from 'lucide-react';

const SEARCH_ITEMS = [
  { title: 'Explore Vault Dashboard', category: 'Vault', href: '/dashboard', icon: Compass },
  { title: 'Free Code Sandbox', category: 'Sandbox', href: '/sandbox', icon: Box },
  { title: 'Setup & Onboarding Wizard', category: 'Guide', href: '/onboarding', icon: Compass },
  { title: 'Glassmorphic Responsive Navbar', category: 'UI Component', href: '/workspace/glassmorphic-navbar', icon: Code2 },
  { title: 'OAuth2 & JWT Full-Stack Chain', category: 'Stack Chain', href: '/chain/oauth2-auth-flow', icon: Layers },
  { title: 'Interactive CSS & Quiz Playground', category: 'Playground', href: '/playground', icon: Play },
  { title: 'E-Commerce PostgreSQL & DBML ERD', category: 'Database', href: '/database/ecommerce-erd', icon: Database },
  { title: 'Binary Search Flowchart & Trace', category: 'Algoritma', href: '/algorithm/binary-search', icon: GitBranch },
  { title: 'Full-Stack Export & ZIP Hub', category: 'Export', href: '/export/ecommerce-stack', icon: Download },
];

export default function CommandPalette() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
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

  if (!mounted || !open) return null;
  return createPortal(<div
      className="fixed inset-0 z-[200] bg-zinc-950/45 backdrop-blur-xs flex items-start justify-center pt-[12vh] px-4"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white border border-zinc-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-zinc-200">
          <Search className="w-4 h-4 text-zinc-400" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search snippets, modules, docs..."
            className="w-full bg-transparent text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none"
          />
          <kbd className="font-mono text-[10px] font-medium text-zinc-500 bg-zinc-100 border border-zinc-200 px-1.5 py-0.5 rounded">
            ESC
          </kbd>
        </div>

        <div className="max-h-72 overflow-y-auto p-1.5 space-y-0.5">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-zinc-500">
              Tidak ada modul atau dokumentasi yang cocok.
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
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-zinc-100 text-zinc-800 transition text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-medium">{item.title}</span>
                  </div>
                  <span className="font-mono text-[10px] font-medium text-zinc-500 bg-zinc-100 group-hover:bg-white border border-zinc-200 px-2 py-0.5 rounded-md">
                    {item.category}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>, document.body) : null;
}