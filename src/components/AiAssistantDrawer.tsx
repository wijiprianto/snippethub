'use client';

import React, { useState } from 'react';
import { Sparkles, X, Code2, Bug, Wand2, Send, Check, ArrowDownToLine } from 'lucide-react';
import { MascotAvatarFace } from '@/components/MascotAvatarFace';

interface AiAssistantDrawerProps {
  open: boolean;
  onClose: () => void;
  language: string;
  code: string;
  stderr: string | null;
  onApplyCode: (nextCode: string) => void;
}

type ChatMessage = {
  role: 'user' | 'assistant';
  text: string;
  suggestedCode?: string | null;
};

export default function AiAssistantDrawer({
  open,
  onClose,
  language,
  code,
  stderr,
  onApplyCode,
}: AiAssistantDrawerProps) {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [appliedIdx, setAppliedIdx] = useState<number | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: 'Halo! Pilih aksi cepat di atas atau tulis pertanyaan terkait kode di editor.',
    },
  ]);

  if (!open) return null;

  const runAi = async (action: 'explain' | 'debug' | 'optimize' | 'chat', customPrompt?: string) => {
    const labelMap: Record<string, string> = {
      explain: 'Jelaskan kode aktif',
      debug: 'Debug & perbaiki error konsol',
      optimize: 'Optimasi struktur kode',
    };
    const userLabel = customPrompt?.trim() || labelMap[action] || 'Analisis kode';
    setMessages((prev) => [...prev, { role: 'user', text: userLabel }]);
    setLoading(true);

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          language,
          code,
          stderr: stderr || '',
          prompt: customPrompt || '',
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: data.reply || 'Tidak ada respons.',
          suggestedCode: data.suggestedCode || null,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Gagal menghubungi layanan /api/ai.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;
    const q = prompt.trim();
    setPrompt('');
    runAi('chat', q);
  };

  return (
    <aside className="lg:col-span-4 rounded-xl bg-white border border-zinc-200 shadow-2xs flex flex-col min-h-[380px] lg:min-h-0 overflow-hidden">
      <div className="shrink-0 h-10 px-3.5 bg-zinc-50/90 border-b border-zinc-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="relative flex items-center justify-center">
            <MascotAvatarFace size={22} className="ring-1 ring-emerald-500/40" />
            <span
              className={`absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full ring-1 ring-white ${
                loading ? 'bg-amber-400 animate-pulse' : 'bg-emerald-500'
              }`}
            />
          </div>
          <span className="text-xs font-semibold text-zinc-900">Ask AI Assistant</span>
          <span className="px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-200 font-mono text-[10px] font-medium text-emerald-700">
            {language.toUpperCase()}
          </span>
          <Sparkles className="w-3 h-3 text-emerald-600/80" />
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup panel AI"
          className="p-1 rounded-md text-zinc-400 hover:text-zinc-800 hover:bg-zinc-200/60 transition cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="shrink-0 p-2.5 border-b border-zinc-100 grid grid-cols-3 gap-1.5 bg-white">
        <button
          type="button"
          disabled={loading}
          onClick={() => runAi('explain')}
          className="h-8 px-2 rounded-lg bg-emerald-50/80 hover:bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-[11px] font-medium inline-flex items-center justify-center gap-1 transition cursor-pointer disabled:opacity-50"
        >
          <Code2 className="w-3 h-3 shrink-0" />
          <span>Explain</span>
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={() => runAi('debug')}
          className="h-8 px-2 rounded-lg bg-blue-50/80 hover:bg-blue-100/80 border border-blue-200 text-blue-800 text-[11px] font-medium inline-flex items-center justify-center gap-1 transition cursor-pointer disabled:opacity-50"
        >
          <Bug className="w-3 h-3 shrink-0" />
          <span>Debug &amp; Fix</span>
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={() => runAi('optimize')}
          className="h-8 px-2 rounded-lg bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-700 text-[11px] font-medium inline-flex items-center justify-center gap-1 transition cursor-pointer disabled:opacity-50"
        >
          <Wand2 className="w-3 h-3 shrink-0" />
          <span>Optimize</span>
        </button>
      </div>

      <div className="flex-1 p-3 overflow-y-auto space-y-2.5 bg-[#FAFAFA]/60">
        {messages.map((m, i) => (
          <div
            key={i}
            className={
              m.role === 'user'
                ? 'ml-6 rounded-xl bg-zinc-900 text-white px-3 py-2 text-xs leading-relaxed'
                : 'mr-3 rounded-xl bg-white border border-zinc-200 text-zinc-800 px-3 py-2.5 text-xs leading-relaxed shadow-2xs space-y-2'
            }
          >
            {m.role === 'assistant' && (
              <div className="flex items-center gap-1.5 text-[10px] font-medium text-zinc-400">
                <MascotAvatarFace size={16} />
                <span>AI Assistant</span>
              </div>
            )}
            <p className="whitespace-pre-wrap">{m.text}</p>
            {m.suggestedCode && (
              <button
                type="button"
                onClick={() => {
                  onApplyCode(m.suggestedCode as string);
                  setAppliedIdx(i);
                  setTimeout(() => setAppliedIdx(null), 1800);
                }}
                className="h-7 px-2.5 rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-semibold inline-flex items-center gap-1 transition cursor-pointer"
              >
                {appliedIdx === i ? (
                  <Check className="w-3 h-3" />
                ) : (
                  <ArrowDownToLine className="w-3 h-3" />
                )}
                <span>{appliedIdx === i ? 'Diterapkan' : 'Terapkan ke Editor'}</span>
              </button>
            )}
          </div>
        ))}
        {loading && (
          <div className="mr-6 rounded-xl bg-white border border-zinc-200 px-3 py-2 text-xs text-zinc-400 font-mono inline-flex items-center gap-2">
            <MascotAvatarFace size={16} />
            <span>Menganalisis kode...</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="shrink-0 p-2.5 bg-white border-t border-zinc-200 flex items-center gap-1.5">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
              e.preventDefault();
              handleSend(e);
            }
          }}
          placeholder="Tanya AI (Ctrl+Enter)..."
          className="flex-1 h-8 px-2.5 rounded-lg bg-zinc-50 border border-zinc-200 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-blue-500"
        />
        <button
          type="submit"
          disabled={loading || !prompt.trim()}
          aria-label="Kirim ke AI"
          className="h-8 w-8 rounded-lg bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 text-white inline-flex items-center justify-center transition cursor-pointer shrink-0 whitespace-nowrap"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </aside>
  );
}