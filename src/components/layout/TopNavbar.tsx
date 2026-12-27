'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Terminal, Search, BookOpen, Gamepad2, Home, Code2 } from 'lucide-react';

function NavLinks() {
  const pathname = usePathname();

  const navLinks = [
    { href: '/', label: 'Beranda', icon: Home },
    { href: '/dashboard', label: 'Materi & Kode', icon: BookOpen },
    { href: '/playground', label: 'Kuis & Poin', icon: Gamepad2 },
    { href: '/sandbox', label: 'Sandbox Bebas', icon: Code2 },
  ];

  return (
    <ul className="hidden md:flex items-center gap-1.5">
      {navLinks.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.href === '/'
            ? pathname === '/'
            : pathname?.startsWith(item.href);

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              className={`flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs font-black uppercase border-2 transition ${
                isActive
                  ? 'bg-[#A3E635] text-black border-white shadow-[2px_2px_0px_0px_#ffffff]'
                  : 'bg-[#121215] text-zinc-300 border-zinc-700 hover:border-white hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function TopNavbar() {
  const router = useRouter();
  const [searchText, setSearchText] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchText.trim();
    router.push(q ? `/dashboard?q=${encodeURIComponent(q)}` : '/dashboard');
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#09090B] border-b-2 border-white px-4 lg:px-6 flex items-center justify-between gap-4">
      <nav className="flex items-center gap-4 lg:gap-6" aria-label="Navigasi Utama">
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <span className="w-8 h-8 bg-[#A3E635] border-2 border-white shadow-[2px_2px_0px_0px_#ffffff] flex items-center justify-center">
            <Terminal className="w-4 h-4 text-black stroke-[3]" />
          </span>
          <strong className="font-mono font-black tracking-tight text-white text-sm sm:text-base uppercase">
            SNIPPET<span className="text-[#A3E635]">HUB</span>
          </strong>
        </Link>

        <Suspense fallback={null}>
          <NavLinks />
        </Suspense>
      </nav>

      <form onSubmit={handleSearch} className="flex items-center gap-2 w-full max-w-xs sm:max-w-sm">
        <label className="relative flex-1">
          <Search className="w-3.5 h-3.5 text-[#A3E635] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Cari materi atau bahasa..."
            aria-label="Cari materi"
            className="w-full h-9 bg-[#121215] border-2 border-white pl-8 pr-3 font-mono text-xs text-white placeholder:text-zinc-500 focus:border-[#A3E635] focus:outline-none"
          />
        </label>
        <button
          type="submit"
          className="h-9 px-3 bg-[#FACC15] text-black font-mono text-xs font-black uppercase border-2 border-white hover:bg-[#fde047]"
        >
          CARI
        </button>
      </form>
</header>
  );
}
