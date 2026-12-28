'use client';

import React, { Suspense, useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Code2,
  Search,
  Database,
  Box,
  LayoutTemplate,
  Gamepad2,
  HelpCircle,
  Layers,
  GitBranch,
  Download,
  ChevronDown,
  Grid,
} from 'lucide-react';

const SPECIAL_MODULES = [
  {
    href: '/algorithm/binary-search',
    matchPrefix: '/algorithm',
    label: 'Algorithm Trace',
    desc: 'Step-by-step execution & Mermaid flowchart',
    icon: GitBranch,
  },
  {
    href: '/chain/oauth2-auth-flow',
    matchPrefix: '/chain',
    label: 'Stack Chain',
    desc: 'Alur CLI, Backend API & UI terhubung',
    icon: Layers,
  },
  {
    href: '/database/ecommerce-erd',
    matchPrefix: '/database',
    label: 'Database ERD',
    desc: 'Editor DBML live & generator SQL seed',
    icon: Database,
  },
  {
    href: '/export/ecommerce-stack',
    matchPrefix: '/export',
    label: 'Export Hub',
    desc: 'Bundle arsitektur & unduh paket .ZIP',
    icon: Download,
  },
];

function NavLinks() {
  const pathname = usePathname();
  const [modulesOpen, setModulesOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement | null>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setModulesOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const navLinks = [
    { href: '/dashboard', label: 'Vault', icon: Database },
    { href: '/sandbox', label: 'Sandbox', icon: Box },
    { href: '/workspace/glassmorphic-navbar', label: 'Workspace', icon: LayoutTemplate },
    { href: '/playground', label: 'Playground', icon: Gamepad2 },
  ];

  const isModuleActive = SPECIAL_MODULES.some((m) => pathname?.startsWith(m.matchPrefix));

  return (
    <ul className="hidden md:flex items-center gap-1">
      {navLinks.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.href === '/workspace/glassmorphic-navbar'
            ? pathname?.startsWith('/workspace')
            : pathname?.startsWith(item.href);

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              className={
                isActive
                  ? 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] bg-zinc-100 text-zinc-950 font-semibold transition'
                  : 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100/70 transition'
              }
            >
              <Icon className="w-3.5 h-3.5 text-zinc-500" />
              {item.label}
            </Link>
          </li>
        );
      })}

      <li ref={dropdownRef} className="relative">
        <button
          type="button"
          onClick={() => setModulesOpen((v) => !v)}
          className={
            isModuleActive || modulesOpen
              ? 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] bg-zinc-100 text-zinc-950 font-semibold transition cursor-pointer'
              : 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100/70 transition cursor-pointer'
          }
        >
          <Grid className="w-3.5 h-3.5 text-zinc-500" />
          <span>Modules</span>
          <ChevronDown
            className={
              modulesOpen
                ? 'w-3.5 h-3.5 text-zinc-500 rotate-180 transition-transform'
                : 'w-3.5 h-3.5 text-zinc-500 transition-transform'
            }
          />
        </button>

        {modulesOpen && (
          <div className="absolute left-0 mt-2 w-72 rounded-2xl bg-white border border-zinc-200 shadow-xl p-1.5 z-50 space-y-0.5">
            {SPECIAL_MODULES.map((mod) => {
              const Icon = mod.icon;
              const active = pathname?.startsWith(mod.matchPrefix);
              return (
                <Link
                  key={mod.href}
                  href={mod.href}
                  onClick={() => setModulesOpen(false)}
                  className={
                    active
                      ? 'flex items-start gap-3 p-2.5 rounded-xl bg-zinc-100 text-zinc-950 transition'
                      : 'flex items-start gap-3 p-2.5 rounded-xl hover:bg-zinc-50 text-zinc-800 transition'
                  }
                >
                  <div className="w-7 h-7 rounded-lg bg-zinc-100 border border-zinc-200/80 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-zinc-900">{mod.label}</p>
                    <p className="text-[11px] text-zinc-500 leading-snug">{mod.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </li>
    </ul>
  );
}

export default function TopNavbar() {
  const openCommandPalette = () => {
    window.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, metaKey: true })
    );
  };

  return (
    <header className="sticky top-0 z-40 h-14 bg-white/95 backdrop-blur border-b border-zinc-200 px-4 lg:px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-6">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <span className="w-7 h-7 rounded-lg bg-zinc-900 text-white flex items-center justify-center shadow-xs">
            <Code2 className="w-4 h-4 stroke-[2.2]" />
          </span>
          <span className="font-semibold tracking-tight text-zinc-950 text-[15px]">
            SnippetHub
          </span>
          <span className="text-[11px] font-mono font-medium text-zinc-500 bg-zinc-100 border border-zinc-200 px-1.5 py-0.5 rounded-md">
            v2.1
          </span>
        </Link>

        <div className="hidden lg:block h-5 w-px bg-zinc-200" />

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openCommandPalette}
            className="flex items-center justify-between gap-6 h-8 w-56 sm:w-64 px-3 rounded-lg bg-zinc-50 hover:bg-zinc-100/80 border border-zinc-200 text-xs text-zinc-400 transition cursor-pointer"
          >
            <span className="flex items-center gap-2 truncate">
              <Search className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
              <span className="truncate">Search snippets, modules, docs...</span>
            </span>
            <kbd className="font-mono text-[10px] font-medium text-zinc-500 bg-white border border-zinc-200 px-1.5 py-0.5 rounded">
              \u2318K
            </kbd>
          </button>

          <Suspense fallback={null}>
            <NavLinks />
          </Suspense>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <Link
          href="/help"
          className="h-8 px-2.5 rounded-lg text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 text-xs font-medium inline-flex items-center gap-1.5 transition"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Help</span>
        </Link>

        <Link
          href="/login"
          className="h-8 px-3.5 inline-flex items-center justify-center rounded-lg bg-white hover:bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-800 shadow-2xs transition"
        >
          Sign In
        </Link>
      </div>
    </header>
  );
}
