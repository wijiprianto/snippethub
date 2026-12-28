'use client';

import React, { useState } from 'react';
import { CheckCircle2, Circle, Layers, Sparkles, ArrowRight } from 'lucide-react';
import ApiTesterPanel from '@/components/renderers/ApiTesterPanel';
import UiSandboxIframe from '@/components/renderers/UiSandboxIframe';

const CHAIN_STEPS = [
  {
    step: 1,
    title: 'Instalasi & Setup Dependencies',
    subtitle: 'CLI & Environment Configuration',
    filename: 'setup.sh',
    mode: 'api' as const,
    code: [
      '# 1. Install dependencies Backend (FastAPI + PyJWT)',
      'pip install fastapi uvicorn pyjwt passlib[bcrypt]',
      '',
      '# 2. Konfigurasi Environment (.env)',
      'JWT_SECRET="rahasia_super_aman_2026"',
      'JWT_ALGORITHM="HS256"',
      'ACCESS_TOKEN_EXPIRE_MINUTES=60',
    ].join('\n'),
    notes: [
      'Gunakan PyJWT untuk menandatangani token akses dan bcrypt untuk hashing password.',
    ],
  },
  {
    step: 2,
    title: 'Backend Auth Router (Python / Go)',
    subtitle: 'POST /api/auth/login Endpoint',
    filename: 'backend/auth.py',
    mode: 'api' as const,
    code: [
      'from fastapi import APIRouter, HTTPException',
      'from pydantic import BaseModel',
      '',
      'router = APIRouter(prefix="/api/auth", tags=["Auth"])',
      '',
      'class LoginRequest(BaseModel):',
      '    username: str',
      '    password: str',
      '',
      '@router.post("/login")',
      'async def login(payload: LoginRequest):',
      '    if payload.username == "wiji_dev" and payload.password == "secret123":',
      '        return {',
      '            "status": "success",',
      '            "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",',
      '            "token_type": "bearer"',
      '        }',
      '    raise HTTPException(status_code=401, detail="Kredensial tidak valid")',
    ].join('\n'),
    notes: [
      'Pydantic BaseModel memvalidasi payload JSON secara otomatis sebelum masuk ke logika endpoint.',
    ],
  },
  {
    step: 3,
    title: 'Frontend Login Card Component',
    subtitle: 'HTML + Tailwind Interactive UI',
    filename: 'components/LoginCard.html',
    mode: 'ui' as const,
    code: [
      '<div class="max-w-sm mx-auto bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm space-y-4">',
      '  <div>',
      '    <h3 class="text-base font-semibold text-zinc-900">Masuk ke Workspace</h3>',
      '    <p class="text-xs text-zinc-500 mt-0.5">Gunakan akun terverifikasi untuk melanjutkan.</p>',
      '  </div>',
      '  <div class="space-y-3">',
      '    <input type="text" value="wiji_dev" class="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3.5 py-2 text-xs text-zinc-900" />',
      '    <input type="password" value="secret123" class="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3.5 py-2 text-xs text-zinc-900" />',
      '  </div>',
      '  <button class="w-full bg-zinc-900 text-white text-xs font-medium py-2.5 rounded-xl">',
      '    Login & Simpan Token',
      '  </button>',
      '</div>',
    ].join('\n'),
    notes: [
      'Komponen ini siap dihubungkan dengan fetch("/api/auth/login") dari Langkah 2.',
    ],
  },
];

export default function StackChainPage() {
  const [activeStep, setActiveStep] = useState(0);
  const current = CHAIN_STEPS[activeStep];

  return (
    <div className="flex-1 max-w-[1600px] mx-auto w-full p-5 space-y-5">
      {/* Stepper Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CHAIN_STEPS.map((item, idx) => {
          const isCurrent = idx === activeStep;
          const isDone = idx < activeStep;
          return (
            <button
              key={item.step}
              onClick={() => setActiveStep(idx)}
              className={
                isCurrent
                  ? 'p-4 rounded-2xl border border-zinc-900 bg-zinc-900 text-white text-left transition flex items-start gap-3 shadow-sm cursor-pointer'
                  : isDone
                  ? 'p-4 rounded-2xl border border-emerald-200 bg-emerald-50/60 text-zinc-900 text-left transition flex items-start gap-3 cursor-pointer'
                  : 'p-4 rounded-2xl border border-zinc-200 bg-white hover:border-zinc-300 text-zinc-900 text-left transition flex items-start gap-3 shadow-2xs cursor-pointer'
              }
            >
              {isDone ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <Circle
                  className={
                    isCurrent
                      ? 'w-5 h-5 text-emerald-400 shrink-0 mt-0.5'
                      : 'w-5 h-5 text-zinc-300 shrink-0 mt-0.5'
                  }
                />
              )}
              <div>
                <div
                  className={
                    isCurrent
                      ? 'font-mono text-[11px] font-medium text-emerald-400'
                      : 'font-mono text-[11px] font-medium text-zinc-400'
                  }
                >
                  Langkah {item.step}
                </div>
                <div className="text-sm font-semibold mt-0.5">{item.title}</div>
                <div
                  className={
                    isCurrent ? 'text-xs mt-0.5 text-zinc-400' : 'text-xs mt-0.5 text-zinc-500'
                  }
                >
                  {item.subtitle}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 min-h-[540px]">
        <aside className="lg:col-span-3 bg-white rounded-2xl border border-zinc-200 shadow-2xs p-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-900 border-b border-zinc-100 pb-3">
              <Layers className="w-4 h-4 text-emerald-600" />
              <span>Detail Alur Full-Stack</span>
            </div>
            <div>
              <h2 className="text-base font-semibold text-zinc-900">
                OAuth2 &amp; JWT Protected Flow
              </h2>
              <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
                Pelajari bagaimana perintah CLI, endpoint REST API, dan antarmuka pengguna saling terhubung secara berurutan.
              </p>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-zinc-100">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Catatan Langkah Ini
              </div>
              {current.notes.map((n, i) => (
                <div
                  key={i}
                  className="text-xs text-amber-950 bg-amber-50 border border-amber-200/80 rounded-xl p-3 flex gap-2 leading-relaxed"
                >
                  <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{n}</span>
                </div>
              ))}
            </div>
          </div>

          {activeStep < CHAIN_STEPS.length - 1 && (
            <button
              onClick={() => setActiveStep((s) => s + 1)}
              className="w-full flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-medium py-2.5 px-4 rounded-xl transition mt-4 cursor-pointer"
            >
              <span>Lanjut ke Langkah {activeStep + 2}</span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
            </button>
          )}
        </aside>

        <section className="lg:col-span-5 bg-white rounded-2xl border border-zinc-200 shadow-2xs flex flex-col overflow-hidden">
          <div className="px-4 py-3 bg-[#0F172A] border-b border-slate-800 flex items-center justify-between">
            <span className="font-mono text-xs font-medium text-emerald-400">{current.filename}</span>
            <span className="font-mono text-[11px] text-slate-400">
              Step {current.step} / 3
            </span>
          </div>
          <pre className="flex-1 p-4 bg-[#0B1120] text-slate-200 font-mono text-xs leading-6 overflow-auto">
            {current.code}
          </pre>
        </section>

        <section className="lg:col-span-4 bg-white rounded-2xl border border-zinc-200 shadow-2xs overflow-hidden">
          {current.mode === 'api' ? (
            <ApiTesterPanel />
          ) : (
            <UiSandboxIframe htmlCode={current.code} />
          )}
        </section>
      </div>
    </div>
  );
}
