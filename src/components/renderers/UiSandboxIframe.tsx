'use client';

import React, { useMemo, useState } from 'react';
import { Smartphone, Tablet, Laptop, Monitor, RefreshCw } from 'lucide-react';

interface UiSandboxIframeProps {
  htmlCode: string;
  onConsoleLog?: (message: string) => void;
}

type DeviceFrame = 'iphone' | 'ipad' | 'macbook' | 'desktop';

const DEVICE_OPTIONS: {
  id: DeviceFrame;
  label: string;
  resolution: string;
  icon: React.ElementType;
}[] = [
  { id: 'iphone', label: 'iPhone', resolution: '390 × 844', icon: Smartphone },
  { id: 'ipad', label: 'iPad', resolution: '768 × 1024', icon: Tablet },
  { id: 'macbook', label: 'MacBook', resolution: '1280 × 800', icon: Laptop },
  { id: 'desktop', label: 'Desktop', resolution: '1440 × 900', icon: Monitor },
];

export default function UiSandboxIframe({ htmlCode, onConsoleLog }: UiSandboxIframeProps) {
  const [device, setDevice] = useState<DeviceFrame>('iphone');
  const [reloadKey, setReloadKey] = useState(0);

  const srcDoc = useMemo(() => {
    return `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        padding: 14px;
        min-height: 100vh;
        background-color: #09090b;
        color: #f4f4f5;
        font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        overflow-x: hidden;
      }
      ::-webkit-scrollbar { width: 5px; height: 5px; }
      ::-webkit-scrollbar-track { background: #09090b; }
      ::-webkit-scrollbar-thumb { background: #3f3f46; border-radius: 9999px; }
    </style>
  </head>
  <body>
    ${htmlCode}
    <script>
      (function() {
        const origLog = console.log;
        const origErr = console.error;
        console.log = function(...args) {
          origLog.apply(console, args);
          window.parent.postMessage({ type: 'SANDBOX_LOG', message: args.map(String).join(' ') }, '*');
        };
        console.error = function(...args) {
          origErr.apply(console, args);
          window.parent.postMessage({ type: 'SANDBOX_LOG', message: '[GALAT] ' + args.map(String).join(' ') }, '*');
        };
      })();
    </script>
  </body>
</html>`;
  }, [htmlCode]);

  React.useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'SANDBOX_LOG' && onConsoleLog) {
        onConsoleLog(`[UI_EVENT] ${event.data.message}`);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onConsoleLog]);

  const activeSpec = DEVICE_OPTIONS.find((d) => d.id === device)!;

  return (
    <section className="h-full flex flex-col bg-[#0c0c0f] overflow-hidden">
      {/* Bilah Pemilih Perangkat */}
      <header className="shrink-0 px-3 py-2 bg-black border-b-2 border-white flex flex-wrap items-center justify-between gap-2">
        <nav className="flex items-center gap-1" aria-label="Pilih Bingkai Perangkat">
          {DEVICE_OPTIONS.map((item) => {
            const Icon = item.icon;
            const active = device === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setDevice(item.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-black uppercase border transition ${
                  active
                    ? 'bg-[#A3E635] text-black border-white shadow-[2px_2px_0px_0px_#ffffff]'
                    : 'bg-[#121215] text-zinc-300 border-zinc-700 hover:border-white hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <aside className="flex items-center gap-2">
          <span className="font-mono text-[10px] font-bold text-[#22D3EE] bg-zinc-900 border border-zinc-700 px-2 py-0.5">
            {activeSpec.resolution}
          </span>
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            title="Muat Ulang Pratinjau"
            className="p-1 bg-zinc-900 border border-zinc-700 text-zinc-300 hover:text-white hover:border-white"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </aside>
      </header>

      {/* Kanvas Perangkat dengan Proporsi Aspek Terkunci */}
      <section className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden p-5 flex items-start justify-center bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px]">
        {/* 1. BINGKAI IPHONE 16 PRO (RASIO TINGGI 9 : 19.5) */}
        {device === 'iphone' && (
          <figure className="relative my-auto w-[285px] aspect-[9/19.5] bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-700 rounded-[2.8rem] p-[10px] border-[2px] border-zinc-400 shadow-[0_24px_60px_rgba(0,0,0,0.9),inset_0_0_4px_rgba(255,255,255,0.25)] flex flex-col shrink-0">
            {/* Tombol Action, Volume & Power */}
            <span className="absolute -left-[4px] top-20 w-[3px] h-6 bg-zinc-400 rounded-l" aria-hidden="true" />
            <span className="absolute -left-[4px] top-28 w-[3px] h-10 bg-zinc-400 rounded-l" aria-hidden="true" />
            <span className="absolute -left-[4px] top-40 w-[3px] h-10 bg-zinc-400 rounded-l" aria-hidden="true" />
            <span className="absolute -right-[4px] top-32 w-[3px] h-14 bg-zinc-400 rounded-r" aria-hidden="true" />

            {/* Bezel Hitam Dalam */}
            <article className="flex-1 min-h-0 bg-[#09090B] rounded-[2.2rem] overflow-hidden flex flex-col border-[3px] border-black">
              {/* Status Bar + Dynamic Island */}
              <header className="shrink-0 h-9 px-4 bg-[#09090B] flex items-center justify-between text-[10px] font-mono font-bold text-white select-none">
                <span>09:41</span>
                <span className="w-20 h-4 bg-black rounded-full border border-zinc-800 flex items-center justify-end pr-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-950 border border-indigo-500/40" />
                </span>
                <span>5G • 100%</span>
              </header>

              <iframe
                key={`iphone-${reloadKey}`}
                title="Pratinjau Perangkat iPhone"
                srcDoc={srcDoc}
                sandbox="allow-scripts"
                className="flex-1 w-full border-0 bg-[#09090B]"
              />

              {/* Home Indicator */}
              <footer className="shrink-0 h-5 bg-[#09090B] flex items-center justify-center">
                <span className="w-24 h-1 bg-zinc-500 rounded-full" />
              </footer>
            </article>
          </figure>
        )}

        {/* 2. BINGKAI IPAD PRO (RASIO TABLET 3 : 4) */}
        {device === 'ipad' && (
          <figure className="relative my-auto w-[430px] max-w-full aspect-[3/4] bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-700 rounded-[1.8rem] p-3 border-[2px] border-zinc-400 shadow-[0_24px_60px_rgba(0,0,0,0.9)] flex flex-col shrink-0">
            <article className="flex-1 min-h-0 bg-[#09090B] rounded-[1.2rem] overflow-hidden flex flex-col border-[2px] border-black">
              <header className="shrink-0 h-6 px-4 bg-[#09090B] border-b border-zinc-800 flex items-center justify-between text-[10px] font-mono text-zinc-300 select-none">
                <span>iPadOS • 09:41</span>
                <span className="w-2 h-2 rounded-full bg-zinc-700" title="Kamera Depan" />
                <span>Wi-Fi • 100%</span>
              </header>

              <iframe
                key={`ipad-${reloadKey}`}
                title="Pratinjau Perangkat iPad"
                srcDoc={srcDoc}
                sandbox="allow-scripts"
                className="flex-1 w-full border-0 bg-[#09090B]"
              />

              <footer className="shrink-0 h-4 bg-[#09090B] flex items-center justify-center">
                <span className="w-28 h-1 bg-zinc-600 rounded-full" />
              </footer>
            </article>
          </figure>
        )}

        {/* 3. BINGKAI MACBOOK PRO (RASIO LAPTOP 16 : 10 + BODI ALUMINIUM) */}
        {device === 'macbook' && (
          <figure className="my-auto w-full max-w-[680px] flex flex-col items-center">
            <article className="w-[92%] aspect-[16/10] bg-[#121215] rounded-t-2xl p-2 pb-0 border-2 border-zinc-500 shadow-2xl flex flex-col">
              {/* Toolbar Safari macOS */}
              <header className="shrink-0 h-7 px-3 bg-[#1f1f23] rounded-t-lg border-b border-zinc-700 flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                </span>
                <span className="flex-1 max-w-xs bg-black/70 border border-zinc-700 rounded px-2.5 py-0.5 text-center font-mono text-[10px] text-zinc-300 truncate">
                  snippethub.app
                </span>
                <span className="font-mono text-[9px] text-zinc-400 uppercase">macOS</span>
              </header>

              <iframe
                key={`macbook-${reloadKey}`}
                title="Pratinjau Perangkat MacBook"
                srcDoc={srcDoc}
                sandbox="allow-scripts"
                className="flex-1 w-full border-0 bg-[#09090B]"
              />

              <footer className="shrink-0 h-4 bg-black flex items-center justify-center">
                <span className="font-mono text-[8px] tracking-widest text-zinc-500 uppercase">
                  MacBook Pro
                </span>
              </footer>
            </article>

            {/* Bodi Bawah Aluminium MacBook */}
            <span
              aria-hidden="true"
              className="w-full h-3.5 bg-gradient-to-b from-zinc-200 via-zinc-400 to-zinc-600 rounded-b-xl border-x border-b border-zinc-500 shadow-xl flex items-start justify-center"
            >
              <span className="w-20 h-1 bg-zinc-500 rounded-b" />
            </span>
          </figure>
        )}

        {/* 4. BINGKAI DESKTOP MONITOR (RASIO WIDESCREEN 16 : 9 + KAKI PENYANGGA) */}
        {device === 'desktop' && (
          <figure className="my-auto w-full max-w-[760px] flex flex-col items-center">
            <article className="w-full aspect-[16/9] bg-[#18181b] rounded-t-xl p-2 border-2 border-zinc-400 shadow-2xl flex flex-col">
              <header className="shrink-0 h-7 px-3 bg-[#202024] border-b border-zinc-700 flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold text-zinc-300 truncate">
                  Desktop 1440×900
                </span>
                <span className="flex-1 max-w-xs bg-black border border-zinc-700 px-2.5 py-0.5 font-mono text-[10px] text-[#A3E635] truncate">
                  https://snippethub.app/preview
                </span>
                <span className="flex items-center gap-1 font-mono text-[10px] text-zinc-400">
                  <span className="px-1.5 bg-zinc-800 border border-zinc-600">_</span>
                  <span className="px-1.5 bg-zinc-800 border border-zinc-600">□</span>
                  <span className="px-1.5 bg-rose-700 text-white border border-rose-500">×</span>
                </span>
              </header>

              <iframe
                key={`desktop-${reloadKey}`}
                title="Pratinjau Perangkat Desktop"
                srcDoc={srcDoc}
                sandbox="allow-scripts"
                className="flex-1 w-full border-0 bg-[#09090B]"
              />

              <footer className="shrink-0 h-4 bg-[#18181b] flex items-center justify-end pr-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A3E635]" title="Monitor Aktif" />
              </footer>
            </article>

            {/* Leher & Alas Monitor */}
            <span
              aria-hidden="true"
              className="w-14 h-7 bg-gradient-to-b from-zinc-500 to-zinc-700 border-x border-zinc-400"
            />
            <span
              aria-hidden="true"
              className="w-44 h-2.5 bg-gradient-to-r from-zinc-600 via-zinc-300 to-zinc-600 rounded-t-md border border-zinc-400 shadow"
            />
          </figure>
        )}
      </section>
    </section>
  );
}