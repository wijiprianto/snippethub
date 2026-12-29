'use client';
import CommandPalette from '@/components/layout/CommandPalette';

import { PetToggleButton } from '@/components/PetToggleButton';

import React, { Suspense, useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';
import type { User } from '@supabase/supabase-js';
import {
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
  LogOut,
  User as UserIcon,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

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
                  ? 'relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] text-zinc-950 font-semibold transition'
                  : 'relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100/60 transition'
              }
            >
              {isActive && (
                <motion.span
                  layoutId="navbar-active-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-zinc-100 border border-zinc-200/80 -z-10"
                />
              )}
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-600' : 'text-zinc-500'}`} />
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

        <AnimatePresence>
        {modulesOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 mt-2 w-72 rounded-2xl bg-white border border-zinc-200 shadow-xl p-1.5 z-50 space-y-0.5"
          >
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
          </motion.div>
        )}
        </AnimatePresence>
      </li>
    </ul>
  );
}

export default function TopNavbar() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) {
      setAuthReady(true);
      return;
    }

    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user ?? null);
      setAuthReady(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setAuthReady(true);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const handleSignOut = async () => {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setProfileOpen(false);
    setUser(null);
    router.push('/login');
    router.refresh();
  };

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchWrapperRef = React.useRef<HTMLDivElement>(null);
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
        searchInputRef.current?.focus();
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        searchInputRef.current?.blur();
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const displayName =
    (user?.user_metadata?.full_name as string | undefined) ||
    user?.email?.split('@')[0] ||
    'Account';

  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'U';

  const avatarUrl = user?.user_metadata?.avatar_url as string | undefined;

  return (
    <header className="sticky top-0 z-40 h-14 bg-white/95 backdrop-blur border-b border-zinc-200 px-4 lg:px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-6">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <img
            src="/logo-icon.png"
            alt="Snippet.Hub Logo"
            className="w-7 h-7 object-contain shrink-0"
          />
          <span className="font-bold tracking-tight text-zinc-950 text-[15px]">
            Snippet<span className="text-emerald-600">.Hub</span>
          </span>
          <span className="text-[11px] font-mono font-medium text-zinc-500 bg-zinc-100 border border-zinc-200 px-1.5 py-0.5 rounded-md">
            v2.1
          </span>
        </Link>

        <div className="hidden lg:block h-5 w-px bg-zinc-200" />

        <div className="flex items-center gap-3">
          <div ref={searchWrapperRef} className="relative">
            <div className="flex items-center justify-between gap-2 h-8 w-56 sm:w-64 px-3 rounded-lg bg-zinc-50 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 border border-zinc-200 text-xs transition">
              <Search className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="Search snippets, modules..."
                className="w-full bg-transparent text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
              />
              {searchOpen ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="font-mono text-[10px] font-medium text-zinc-500 bg-white border border-zinc-200 px-1.5 py-0.5 rounded hover:bg-zinc-100 cursor-pointer shrink-0"
                >
                  ESC
                </button>
              ) : (
                <kbd className="font-mono text-[10px] font-medium text-zinc-500 bg-white border border-zinc-200 px-1.5 py-0.5 rounded shrink-0">
                  {'\u2318K'}
                </kbd>
              )}
            </div>
            <CommandPalette
              open={searchOpen}
              query={searchQuery}
              onClose={() => setSearchOpen(false)}
            />
          </div>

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
        <PetToggleButton />

        {!authReady ? (
          <div className="w-8 h-8 rounded-full bg-zinc-100 border border-zinc-200 animate-pulse" />
        ) : user ? (
          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((v) => !v)}
              aria-label="Menu akun"
              className="w-8 h-8 rounded-full bg-white hover:bg-zinc-50 border border-zinc-200 inline-flex items-center justify-center transition cursor-pointer shadow-2xs overflow-hidden"
            >
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={displayName}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <span className="w-full h-full rounded-full bg-emerald-600 text-white text-xs font-semibold flex items-center justify-center">
                  {initials}
                </span>
              )}
              
            </button>

            <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.98 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border border-zinc-200 shadow-xl p-1.5 z-50"
              >
                <div className="px-3 py-2 border-b border-zinc-100 mb-1">
                  <p className="text-xs font-semibold text-zinc-900 truncate">{displayName}</p>
                  <p className="text-[11px] text-zinc-500 truncate">{user.email}</p>
                </div>

                <Link
                  href="/dashboard"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 transition"
                >
                  <UserIcon className="w-3.5 h-3.5 text-zinc-500" />
                  <span>My Vault & Dashboard</span>
                </Link>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-rose-600 hover:bg-rose-50 transition cursor-pointer mt-0.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </motion.div>
            )}
            </AnimatePresence>
          </div>
        ) : (
          <Link
            href="/login"
            className="h-8 px-3.5 inline-flex items-center justify-center rounded-lg bg-white hover:bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-800 shadow-2xs transition"
          >
            Sign In
          </Link>
        )}
      </div>
    </header>
  );
}
