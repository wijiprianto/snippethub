'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Code2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ArrowRight,
  ArrowLeft,
  Database,
  Terminal,
  GitBranch,
  CheckCircle2,
} from 'lucide-react';

function GoogleIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function GitHubIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const completeLocalSession = (provider: string, userEmail: string) => {
    try {
      const session = {
        email: userEmail,
        provider,
        remember,
        signedInAt: new Date().toISOString(),
      };
      localStorage.setItem('snippethub_user_session', JSON.stringify(session));
      window.dispatchEvent(new Event('snippethub-auth-change'));
    } catch {
      // ignore storage quota errors
    }
    router.push('/dashboard');
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Masukkan alamat email yang valid.');
      return;
    }
    if (password.length < 6) {
      setError('Password minimal 6 karakter.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      completeLocalSession('email', trimmedEmail);
    }, 350);
  };

  const handleOAuth = (provider: 'google' | 'github') => {
    setError(null);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const demoEmail = provider === 'github' ? 'developer@github.local' : 'developer@gmail.local';
      completeLocalSession(provider, demoEmail);
    }, 350);
  };

  return (
    <div className="min-h-[calc(100vh-56px)] bg-[#FAFAFA] flex flex-col justify-center px-4 sm:px-6 py-8">
      <div className="max-w-4xl w-full mx-auto space-y-4">
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Kembali ke Vault
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl bg-white border border-zinc-200 shadow-sm overflow-hidden">
          {/* Left Brand Panel */}
          <div className="lg:col-span-6 bg-[#0F172A] text-white p-7 sm:p-9 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center">
                  <Code2 className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="font-semibold text-sm tracking-tight">SnippetHub</span>
                <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono text-[10px]">
                  v2.1
                </span>
              </div>

              <div className="space-y-2">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight leading-snug">
                  Multi-Language Code Vault &amp; Live Playground.
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Sinkronkan snippet kode, diagram alur Mermaid, dan skema relasi DBML lintas workspace dalam satu ruang kerja.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 space-y-1.5">
                  <Database className="w-4 h-4 text-sky-400" />
                  <p className="text-xs font-semibold text-slate-100">Code Vault</p>
                  <p className="text-[11px] text-slate-400 leading-snug">15+ bahasa terstruktur</p>
                </div>
                <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 space-y-1.5">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  <p className="text-xs font-semibold text-slate-100">Live Sandbox</p>
                  <p className="text-[11px] text-slate-400 leading-snug">Eksekusi &amp; preview cepat</p>
                </div>
                <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 space-y-1.5">
                  <GitBranch className="w-4 h-4 text-pink-400" />
                  <p className="text-xs font-semibold text-slate-100">Visualizer</p>
                  <p className="text-[11px] text-slate-400 leading-snug">Mermaid &amp; ERD DBML</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-slate-900/80 border border-slate-800 px-3.5 py-2.5 flex items-center justify-between text-[11px] text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Workspace Sync &amp; AI Assist Ready
              </span>
              <span className="font-mono text-emerald-400">Online</span>
            </div>
          </div>

          {/* Right Auth Form Panel */}
          <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-center space-y-5">
            <div className="space-y-1">
              <h2 className="text-xl font-bold tracking-tight text-zinc-950">
                {mode === 'signin' ? 'Sign in ke SnippetHub' : 'Buat Akun SnippetHub'}
              </h2>
              <p className="text-xs text-zinc-500">
                {mode === 'signin'
                  ? 'Akses snippet tersimpan, riwayat tiket CS, dan kuota penuh AI Assistant.'
                  : 'Daftar untuk menyimpan snippet dan pengaturan workspace pribadi.'}
              </p>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                disabled={loading}
                onClick={() => handleOAuth('google')}
                className="w-full h-10 px-4 rounded-xl bg-white hover:bg-zinc-50 border border-zinc-200 text-xs font-semibold text-zinc-800 inline-flex items-center justify-center gap-2.5 transition cursor-pointer disabled:opacity-50"
              >
                <GoogleIcon className="w-4 h-4 shrink-0" />
                Continue with Google
              </button>

              <button
                type="button"
                disabled={loading}
                onClick={() => handleOAuth('github')}
                className="w-full h-10 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold inline-flex items-center justify-center gap-2.5 transition cursor-pointer disabled:opacity-50"
              >
                <GitHubIcon className="w-4 h-4 shrink-0" />
                Continue with GitHub
              </button>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="border-t border-zinc-200 w-full" />
              <span className="bg-white px-3 text-[11px] text-zinc-400 shrink-0">
                atau lanjutkan dengan email
              </span>
            </div>

            <form onSubmit={handleEmailSubmit} className="space-y-3.5">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-zinc-700">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@domain.com"
                    className="w-full h-10 pl-9 pr-3 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-blue-500 transition"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-medium text-zinc-700">Password</label>
                  {mode === 'signin' && (
                    <Link href="/help" className="text-[11px] font-medium text-blue-600 hover:underline">
                      Butuh bantuan akses?
                    </Link>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimal 6 karakter"
                    className="w-full h-10 pl-9 pr-10 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-blue-500 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label="Toggle visibility password"
                    className="p-1 text-zinc-400 hover:text-zinc-700 absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs text-zinc-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded border-zinc-300 text-emerald-600 focus:ring-emerald-500"
                />
                Ingat sesi di perangkat ini
              </label>

              {error && (
                <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full h-10 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <span>{loading ? 'Memproses...' : mode === 'signin' ? 'Sign In' : 'Daftar Sekarang'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            <p className="text-center text-xs text-zinc-500">
              {mode === 'signin' ? 'Belum punya akun?' : 'Sudah punya akun?'}{' '}
              <button
                type="button"
                onClick={() => {
                  setMode((m) => (m === 'signin' ? 'signup' : 'signin'));
                  setError(null);
                }}
                className="font-semibold text-blue-600 hover:underline cursor-pointer"
              >
                {mode === 'signin' ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
