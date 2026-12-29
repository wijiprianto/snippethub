'use client';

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
  return (
    <div
      className="absolute left-0 top-full mt-2 w-[26rem] max-w-[calc(100vw-2rem)] z-50 rounded-xl bg-white border border-zinc-200 shadow-xl overflow-hidden"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center gap-2.5 px-3.5 py-2.5 border-b border-zinc-200 bg-zinc-50/70">
        <Search className="w-4 h-4 text-zinc-400 shrink-0" />
        <input
          autoFocus
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search snippets, modules, docs..."
          className="w-full bg-transparent text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="font-mono text-[10px] font-medium text-zinc-500 bg-white border border-zinc-200 px-1.5 py-0.5 rounded hover:bg-zinc-100 cursor-pointer"
        >
          ESC
        </button>
      </div>
      <div className="max-h-80 overflow-y-auto divide-y divide-zinc-100">
        {filteredItems.length === 0 ? (
          <div className="px-4 py-6 text-center text-xs text-zinc-400">
            No matching results found.
          </div>
        ) : (
          filteredItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.href}
                type="button"
                onClick={() => {
                  setOpen(false);
                  router.push(item.href);
                }}
                className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 text-left hover:bg-zinc-50 transition cursor-pointer"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon className="w-4 h-4 text-blue-600 shrink-0" />
                  <span className="text-xs font-medium text-zinc-800 truncate">{item.title}</span>
                </span>
                <span className="text-[10px] font-medium text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded-md shrink-0">
                  {item.category}
                </span>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}