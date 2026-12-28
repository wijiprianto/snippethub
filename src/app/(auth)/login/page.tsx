'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck,
  Mail,
  Lock,
  ArrowRight,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { validateRealEmail } from '@/lib/auth/emailGuard';

type AuthStep = 'signin' | 'signup' | 'verify-otp';

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<AuthStep>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [challengeToken, setChallengeToken] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const formLoadedAt = useRef<number | null>(null);
  const otpInputsRef = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    formLoadedAt.current = performance.now();
  }, []);

  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<'google' | 'github' | null>(null);
  const [resending, setResending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const runBotAndEmailCheck = (): boolean => {
    if (honeypot.trim() !== '' || (formLoadedAt.current !== null && performance.now() - formLoadedAt.current < 1200)) {
      setErrorMsg('Aktivitas otomatis terdeteksi. Silakan coba lagi secara manual.');
      return false;
    }
    const check = validateRealEmail(email);
    if (!check.valid) {
      setErrorMsg(check.reason || 'Gunakan alamat email asli.');
      return false;
    }
    return true;
  };

  const handleOAuthLogin = async (provider: 'google' | 'github') => {
    setErrorMsg(null);
    setInfoMsg(null);
    const supabase = createClient();
    if (!supabase) {
      setErrorMsg('Konfigurasi Supabase belum aktif di environment.');
      return;
    }

    setOauthLoading(provider);
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
      },
    });

    if (error) {
      setOauthLoading(null);
      setErrorMsg(error.message);
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    if (!runBotAndEmailCheck()) return;

    const supabase = createClient();
    if (!supabase) {
      setErrorMsg('Konfigurasi Supabase belum aktif di environment.');
      return;
    }

    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);

    if (error) {
      if (error.message.toLowerCase().includes('email not confirmed')) {
        setStep('verify-otp');
        setInfoMsg('Email belum diverifikasi. Masukkan kode OTP dari inbox kamu.');
        return;
      }
      setErrorMsg(error.message);
      return;
    }

    if (!data.session || !data.user?.email_confirmed_at) {
      setStep('verify-otp');
      setInfoMsg('Selesaikan verifikasi OTP email terlebih dahulu.');
      return;
    }

    router.push('/dashboard');
    router.refresh();
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    if (!runBotAndEmailCheck()) return;

    if (password.length < 6) {
      setErrorMsg('Kata sandi minimal 6 karakter.');
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setErrorMsg('Konfigurasi Supabase belum aktif di environment.');
      return;
    }

    setLoading(true);
    const res = await fetch('/api/auth/request-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email.trim(),
        fullName: fullName.trim() || email.split('@')[0],
      }),
    });
    const data = await res.json();
    const error = !res.ok ? { message: data.error || 'Gagal mengirim OTP' } : null;
    if (data.challengeToken) setChallengeToken(data.challengeToken);
    setLoading(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    setStep('verify-otp');
    setInfoMsg(`Kode OTP 6 digit telah dikirim ke ${email.trim()}. Periksa inbox atau folder spam.`);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    const cleanToken = otpCode.replace(/\s+/g, '');
    if (cleanToken.length !== 6) {
      setErrorMsg('Masukkan 6 digit kode OTP dari email kamu.');
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setErrorMsg('Konfigurasi Supabase belum aktif di environment.');
      return;
    }

    setLoading(true);
    const verifyRes = await fetch('/api/auth/verify-signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email.trim(),
        password,
        fullName: fullName.trim() || email.split('@')[0],
        otp: cleanToken,
        challengeToken,
      }),
    });
    const verifyData = await verifyRes.json();

    if (!verifyRes.ok) {
      setLoading(false);
      setErrorMsg(verifyData.error || 'Kode OTP salah atau kedaluwarsa.');
      return;
    }

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (signInError) {
      setLoading(false);
      setErrorMsg(signInError.message);
      return;
    }

    const { error: updateError } = await supabase.auth.updateUser({
      password,
      data: { full_name: fullName.trim() || email.split('@')[0] },
    });
    setLoading(false);

    if (updateError) {
      setErrorMsg(updateError.message);
      return;
    }

    router.push('/dashboard');
    router.refresh();
  };

  const handleResendOtp = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    const supabase = createClient();
    if (!supabase) return;

    setResending(true);
    const res = await fetch('/api/auth/request-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email.trim(),
        fullName: fullName.trim() || email.split('@')[0],
      }),
    });
    const data = await res.json();
    const error = !res.ok ? { message: data.error || 'Gagal mengirim ulang OTP' } : null;
    if (data.challengeToken) setChallengeToken(data.challengeToken);
    setResending(false);

    if (error) {
      setErrorMsg(error.message);
    } else {
      setInfoMsg('Kode OTP baru telah dikirim ulang ke email kamu.');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white border border-zinc-200 rounded-2xl shadow-2xs p-6 sm:p-8">
        {/* Brand Header */}
        <div className="flex items-center justify-between mb-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-zinc-900 text-white flex items-center justify-center font-bold text-sm">
              SH
            </div>
            <div>
              <span className="font-semibold text-zinc-900 tracking-tight block leading-none">
                SnippetHub
              </span>
              <span className="text-[11px] text-zinc-500">Verified Developer Access</span>
            </div>
          </Link>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5" /> Anti-Bot Verified
          </span>
        </div>

        {/* OAuth Buttons: Google & GitHub */}
        {step !== 'verify-otp' && (
          <>
            <div className="grid grid-cols-2 gap-2.5 mb-5">
              <button
                type="button"
                disabled={oauthLoading !== null}
                onClick={() => handleOAuthLogin('google')}
                className="h-10 px-3 rounded-xl bg-white hover:bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-800 flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/>
                  <path fill="#34A853" d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.13H1.02v3.14C3.05 21.2 7.24 24 12 24Z"/>
                  <path fill="#FBBC05" d="M5.03 14.04c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.18H1.02C.37 7.47 0 8.93 0 10.48s.37 3.01 1.02 4.3l4.01-3.14Z"/>
                  <path fill="#EA4335" d="M12 4.75c1.79 0 3.41.62 4.68 1.82l3.5-3.5C18.07 1.19 15.3 0 12 0 7.24 0 3.05 2.8 1.02 6.82l4.01 3.14c.98-2.94 3.73-5.21 6.97-5.21Z"/>
                </svg>
                <span>{oauthLoading === 'google' ? 'Redirecting...' : 'Google'}</span>
              </button>

              <button
                type="button"
                disabled={oauthLoading !== null}
                onClick={() => handleOAuthLogin('github')}
                className="h-10 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-medium flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z"/>
                </svg>
                <span>{oauthLoading === 'github' ? 'Redirecting...' : 'GitHub'}</span>
              </button>
            </div>

            <div className="relative flex items-center justify-center mb-5">
              <div className="border-t border-zinc-200 w-full" />
              <span className="bg-white px-3 text-[11px] text-zinc-400 uppercase tracking-wider shrink-0">
                atau email asli + OTP
              </span>
              <div className="border-t border-zinc-200 w-full" />
            </div>

            <div className="grid grid-cols-2 gap-1 p-1 bg-zinc-100 rounded-xl mb-5">
              <button
                type="button"
                onClick={() => { setStep('signin'); setErrorMsg(null); setInfoMsg(null); }}
                className={`py-2 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                  step === 'signin'
                    ? 'bg-white text-zinc-900 shadow-2xs'
                    : 'text-zinc-500 hover:text-zinc-800'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setStep('signup'); setErrorMsg(null); setInfoMsg(null); }}
                className={`py-2 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                  step === 'signup'
                    ? 'bg-white text-zinc-900 shadow-2xs'
                    : 'text-zinc-500 hover:text-zinc-800'
                }`}
              >
                Sign Up (OTP)
              </button>
            </div>
          </>
        )}

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}
        {infoMsg && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{infoMsg}</span>
          </div>
        )}

        {step === 'signin' && (
          <form onSubmit={handleSignIn} className="space-y-4">
            <input
              type="text"
              name="website_url"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
            />
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">Email Asli</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@gmail.com / kampus.ac.id"
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="????????"
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-medium rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {loading ? 'Memverifikasi...' : 'Masuk dengan Email'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {step === 'signup' && (
          <form onSubmit={handleSignUp} className="space-y-4">
            <input
              type="text"
              name="company_fax"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
            />
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">Nama Lengkap</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Wiji Prianto"
                className="w-full px-3 py-2.5 text-sm bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                Email Asli <span className="text-zinc-400 font-normal">(Anti-Disposable)</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@gmail.com"
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">Password (Min. 6 karakter)</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-medium rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {loading ? 'Mengirim OTP...' : 'Daftar & Kirim Kode OTP'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {step === 'verify-otp' && (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-600">
              Masukkan 6 digit kode verifikasi yang dikirim ke <strong className="text-zinc-900">{email}</strong>.
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-2">Kode OTP (6 Digit)</label>
              <div className="grid grid-cols-6 gap-2">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      otpInputsRef.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    aria-label={`Digit OTP ke-${idx + 1}`}
                    value={otpCode[idx] || ''}
                    onChange={(e) => {
                      const digit = e.target.value.replace(/\D/g, '').slice(-1);
                      const chars = otpCode.padEnd(6, ' ').split('');
                      chars[idx] = digit || ' ';
                      const nextCode = chars.join('').replace(/\s+$/g, '');
                      setOtpCode(nextCode);
                      if (digit && idx < 5) {
                        otpInputsRef.current[idx + 1]?.focus();
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Backspace' && !otpCode[idx] && idx > 0) {
                        otpInputsRef.current[idx - 1]?.focus();
                      }
                    }}
                    onPaste={(e) => {
                      e.preventDefault();
                      const pasted = e.clipboardData
                        .getData('text')
                        .replace(/\D/g, '')
                        .slice(0, 6);
                      if (!pasted) return;
                      setOtpCode(pasted);
                      const focusIdx = Math.min(pasted.length, 5);
                      otpInputsRef.current[focusIdx]?.focus();
                    }}
                    className="h-11 w-full text-center font-mono text-base sm:text-lg font-semibold bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition"
                  />
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-medium rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {loading ? 'Memverifikasi OTP...' : 'Verifikasi & Aktifkan Akun'}
            </button>

            <div className="flex items-center justify-between pt-2 text-xs">
              <button
                type="button"
                onClick={() => setStep('signup')}
                className="text-zinc-500 hover:text-zinc-800 cursor-pointer"
              >
                Ganti email
              </button>
              <button
                type="button"
                disabled={resending}
                onClick={handleResendOtp}
                className="inline-flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-medium disabled:opacity-50 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${resending ? 'animate-spin' : ''}`} />
                Kirim ulang OTP
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
