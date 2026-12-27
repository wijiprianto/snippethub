'use client';

import React, { useState } from 'react';
import { CheckSquare, Square, Layers, Sparkles, ArrowRight } from 'lucide-react';
import ApiTesterPanel from '@/components/renderers/ApiTesterPanel';
import UiSandboxIframe from '@/components/renderers/UiSandboxIframe';

const CHAIN_STEPS = [
  {
    step: 1,
    title: 'Instalasi & Setup Dependencies',
    subtitle: 'CLI & Environment Configuration',
    filename: 'setup.sh',
    mode: 'api' as const,
    code: `# 1. Install dependencies Backend (FastAPI + PyJWT)
pip install fastapi uvicorn pyjwt passlib[bcrypt]

# 2. Konfigurasi Environment (.env)
JWT_SECRET="rahasia_super_aman_2026"
JWT_ALGORITHM="HS256"
ACCESS_TOKEN_EXPIRE_MINUTES=60`,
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
    code: `from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter(prefix="/api/auth", tags=["Auth"])

class LoginRequest(BaseModel):
    username: str
    password: str

@router.post("/login")
async def login(payload: LoginRequest):
    if payload.username == "wiji_dev" and payload.password == "secret123":
        return {
            "status": "success",
            "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
            "token_type": "bearer"
        }
    raise HTTPException(status_code=401, detail="Kredensial tidak valid")`,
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
    code: `<div class="max-w-sm mx-auto bg-zinc-900 border-2 border-white p-6 shadow-[4px_4px_0px_0px_#a3e635] space-y-4">
  <div>
    <h3 class="font-mono text-base font-black uppercase text-white">Masuk ke Workspace</h3>
    <p class="text-xs text-zinc-400">Gunakan akun terverifikasi untuk melanjutkan.</p>
  </div>
  <div class="space-y-3">
    <input type="text" value="wiji_dev" class="w-full bg-black border-2 border-zinc-700 px-3.5 py-2 font-mono text-xs text-white" />
    <input type="password" value="secret123" class="w-full bg-black border-2 border-zinc-700 px-3.5 py-2 font-mono text-xs text-white" />
  </div>
  <button class="w-full bg-[#a3e635] text-black font-mono text-xs font-black uppercase py-2.5 border-2 border-white">
    Login & Simpan Token
  </button>
</div>`,
    notes: [
      'Komponen ini siap dihubungkan dengan fetch("/api/auth/login") dari Langkah 2.',
    ],
  },
];

export default function StackChainPage() {
  const [activeStep, setActiveStep] = useState(0);
  const current = CHAIN_STEPS[activeStep];

  return (
    <div className="flex-1 max-w-[1600px] mx-auto w-full p-4 space-y-4">
      {/* Stepper Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CHAIN_STEPS.map((item, idx) => {
          const isCurrent = idx === activeStep;
          const isDone = idx < activeStep;
          return (
            <button
              key={item.step}
              onClick={() => setActiveStep(idx)}
              className={`p-4 border-2 text-left transition flex items-start gap-3 ${
                isCurrent
                  ? 'bg-[#22D3EE] text-black border-white shadow-[4px_4px_0px_0px_#ffffff] -translate-x-0.5 -translate-y-0.5'
                  : isDone
                  ? 'bg-[#121215] text-white border-[#A3E635] shadow-[4px_4px_0px_0px_#A3E635]'
                  : 'bg-[#121215] text-white border-white shadow-[4px_4px_0px_0px_#ffffff]'
              }`}
            >
              {isDone ? (
                <CheckSquare className="w-5 h-5 text-[#A3E635] shrink-0 mt-0.5" />
              ) : (
                <Square
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    isCurrent ? 'text-black' : 'text-zinc-500'
                  }`}
                />
              )}
              <div>
                <div
                  className={`font-mono text-[10px] font-black uppercase ${
                    isCurrent ? 'text-black/70' : 'text-[#FACC15]'
                  }`}
                >
                  LANGKAH {item.step}
                </div>
                <div className="font-mono text-sm font-black uppercase">{item.title}</div>
                <div
                  className={`text-xs mt-0.5 ${
                    isCurrent ? 'text-black/80 font-medium' : 'text-zinc-400'
                  }`}
                >
                  {item.subtitle}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-[540px]">
        <aside className="lg:col-span-3 brutal-card p-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs font-black uppercase text-[#F472B6] border-b-2 border-zinc-800 pb-2">
              <Layers className="w-4 h-4" />
              DETAIL ALUR FULL-STACK
            </div>
            <div>
              <h2 className="font-mono text-base font-black uppercase text-white">
                OAuth2 & JWT Protected Flow
              </h2>
              <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                Pelajari bagaimana perintah CLI, endpoint REST API, dan antarmuka pengguna saling terhubung secara berurutan.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t-2 border-zinc-800">
              <div className="font-mono text-[11px] font-black uppercase text-[#FACC15]">
                CATATAN LANGKAH INI
              </div>
              {current.notes.map((n, i) => (
                <div
                  key={i}
                  className="text-xs text-zinc-200 bg-black border-l-4 border-[#FACC15] p-3 flex gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#FACC15] shrink-0" />
                  <span>{n}</span>
                </div>
              ))}
            </div>
          </div>

          {activeStep < CHAIN_STEPS.length - 1 && (
            <button
              onClick={() => setActiveStep((s) => s + 1)}
              className="w-full flex items-center justify-center gap-2 bg-[#A3E635] hover:bg-[#bef264] text-black font-mono text-xs font-black uppercase py-2.5 brutal-btn mt-4"
            >
              Lanjut ke Langkah {activeStep + 2}
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          )}
        </aside>

        <section className="lg:col-span-5 brutal-card flex flex-col overflow-hidden">
          <div className="px-4 py-2.5 bg-black border-b-2 border-white flex items-center justify-between">
            <span className="font-mono text-xs font-black text-[#22D3EE]">{current.filename}</span>
            <span className="font-mono text-[11px] font-bold text-zinc-400">
              STEP {current.step} / 3
            </span>
          </div>
          <pre className="flex-1 p-4 bg-[#09090B] text-zinc-100 font-mono text-xs leading-6 overflow-auto">
            {current.code}
          </pre>
        </section>

        <section className="lg:col-span-4 brutal-card-cyan">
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