'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Code2, Database, Box, LayoutTemplate, Gamepad2, GitBranch, Layers, Download, HelpCircle, Terminal } from 'lucide-react';

function FooterContent() {
  const pathname = usePathname();
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  if (pathname === '/login') {
    return null;
  }

  return (
    <footer className="mt-auto bg-white border-t border-zinc-200 text-zinc-600">
      <div className="max-w-[1600px] mx-auto px-4 lg:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-zinc-100">
          {/* Brand & Deskripsi */}
          <div className="md:col-span-5 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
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
            <p className="text-xs text-zinc-500 leading-relaxed max-w-sm">
              Multi-Language Code Vault, Live Execution Sandbox, serta visualizer interaktif untuk algoritma Mermaid, alur full-stack, dan skema relasi DBML.
            </p>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-zinc-50 border border-zinc-200/80 font-mono text-[11px] text-zinc-500">
              <Terminal className="w-3.5 h-3.5 text-emerald-600" />
              <span>Tekan <kbd className="px-1.5 py-0.5 rounded bg-white border border-zinc-200 text-zinc-700">Ctrl + K</kbd> untuk navigasi cepat</span>
            </div>
          </div>

          {/* Kolom 1: Core Workspace */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-900">
              Platform
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/dashboard" className="inline-flex items-center gap-1.5 hover:text-zinc-950 transition">
                  <Database className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Code Vault</span>
                </Link>
              </li>
              <li>
                <Link href="/sandbox" className="inline-flex items-center gap-1.5 hover:text-zinc-950 transition">
                  <Box className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Free Sandbox</span>
                </Link>
              </li>
              <li>
                <Link href="/workspace/glassmorphic-navbar" className="inline-flex items-center gap-1.5 hover:text-zinc-950 transition">
                  <LayoutTemplate className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Workspace</span>
                </Link>
              </li>
              <li>
                <Link href="/playground" className="inline-flex items-center gap-1.5 hover:text-zinc-950 transition">
                  <Gamepad2 className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Playground</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 2: Interactive Modules */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-900">
              Interactive Modules
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/algorithm/binary-search" className="inline-flex items-center gap-1.5 hover:text-zinc-950 transition">
                  <GitBranch className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Algorithm Trace &amp; Flowchart</span>
                </Link>
              </li>
              <li>
                <Link href="/chain/oauth2-auth-flow" className="inline-flex items-center gap-1.5 hover:text-zinc-950 transition">
                  <Layers className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Full-Stack Chain</span>
                </Link>
              </li>
              <li>
                <Link href="/database/ecommerce-erd" className="inline-flex items-center gap-1.5 hover:text-zinc-950 transition">
                  <Database className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Database ERD &amp; DBML</span>
                </Link>
              </li>
              <li>
                <Link href="/export/ecommerce-stack" className="inline-flex items-center gap-1.5 hover:text-zinc-950 transition">
                  <Download className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Export Hub (.ZIP)</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Dokumentasi & Bantuan */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-900">
              Resources
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/help" className="inline-flex items-center gap-1.5 hover:text-zinc-950 transition">
                  <HelpCircle className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Help Center</span>
                </Link>
              </li>
              <li>
                <Link href="/onboarding" className="hover:text-zinc-950 transition">
                  Setup &amp; Onboarding
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-zinc-950 transition">
                  Akun &amp; Autentikasi
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>
            &copy; {year} <span className="font-medium text-zinc-800">SnippetHub</span> by Wiji Prianto. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Footer() {
  return (
    <Suspense fallback={null}>
      <FooterContent />
    </Suspense>
  );
}
