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
  { id: 'iphone', label: 'iPhone', resolution: '390 x 844', icon: Smartphone },
  { id: 'ipad', label: 'iPad', resolution: '768 x 1024', icon: Tablet },
  { id: 'macbook', label: 'MacBook', resolution: '1280 x 800', icon: Laptop },
  { id: 'desktop', label: 'Desktop', resolution: '1440 x 900', icon: Monitor },
];

export default function UiSandboxIframe({ htmlCode, onConsoleLog }: UiSandboxIframeProps) {
  const [device, setDevice] = useState<DeviceFrame>('desktop');
  const [reloadKey, setReloadKey] = useState(0);
  const onConsoleLogRef = React.useRef(onConsoleLog);
  onConsoleLogRef.current = onConsoleLog;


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
        padding: 16px;
        min-height: 100vh;
        background-color: #ffffff;
        color: #09090b;
        font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        overflow-x: hidden;
      }
      ::-webkit-scrollbar { width: 6px; height: 6px; }
      ::-webkit-scrollbar-track { background: #f4f4f5; }
      ::-webkit-scrollbar-thumb { background: #d4d4d8; border-radius: 9999px; }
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
          window.parent.postMessage({ type: 'SANDBOX_LOG', message: '[ERROR] ' + args.map(String).join(' ') }, '*');
        };
      })();
    </script>
  </body>
</html>`;
  }, [htmlCode]);

  React.useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'SANDBOX_LOG' && onConsoleLogRef.current) {
        onConsoleLogRef.current(`[UI_EVENT] ${event.data.message}`);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const activeSpec = DEVICE_OPTIONS.find((d) => d.id === device)!;

  return (
    <section className="h-full flex flex-col bg-[#F8FAFC] overflow-hidden">
      <header className="shrink-0 px-3.5 py-2 bg-white border-b border-zinc-200 flex flex-wrap items-center justify-between gap-2">
        <nav
          className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 border border-zinc-200/80"
          aria-label="Pilih Bingkai Perangkat"
        >
          {DEVICE_OPTIONS.map((item) => {
            const Icon = item.icon;
            const active = device === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setDevice(item.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition cursor-pointer ${
                  active
                    ? 'bg-white text-zinc-950 shadow-2xs'
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <aside className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-medium text-zinc-500 bg-zinc-100 border border-zinc-200 rounded-md px-2 py-0.5">
            {activeSpec.resolution}
          </span>
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            title="Muat Ulang Pratinjau"
            className="p-1.5 rounded-md bg-white hover:bg-zinc-100 border border-zinc-200 text-zinc-600 hover:text-zinc-950 transition cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </aside>
      </header>

      <section className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden p-5 flex items-start justify-center bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]">
        {device === 'iphone' && (
          <figure className="relative my-auto w-[290px] aspect-[9/19.5] bg-zinc-900 rounded-[2.6rem] p-[9px] border border-zinc-300 shadow-xl flex flex-col shrink-0">
            <article className="flex-1 min-h-0 bg-white rounded-[2.1rem] overflow-hidden flex flex-col border border-zinc-800">
              <header className="shrink-0 h-8 px-4 bg-white border-b border-zinc-100 flex items-center justify-between text-[10px] font-mono font-semibold text-zinc-700 select-none">
                <span>09:41</span>
                <span className="w-16 h-3.5 bg-zinc-900 rounded-full" />
                <span>5G</span>
              </header>

              <iframe
                key={`iphone-${reloadKey}`}
                title="Pratinjau Perangkat iPhone"
                srcDoc={srcDoc}
                sandbox="allow-scripts"
                className="flex-1 w-full border-0 bg-white"
              />

              <footer className="shrink-0 h-4 bg-white flex items-center justify-center">
                <span className="w-24 h-1 bg-zinc-300 rounded-full" />
              </footer>
            </article>
          </figure>
        )}

        {device === 'ipad' && (
          <figure className="relative my-auto w-[430px] max-w-full aspect-[3/4] bg-zinc-900 rounded-[1.6rem] p-2.5 border border-zinc-300 shadow-xl flex flex-col shrink-0">
            <article className="flex-1 min-h-0 bg-white rounded-[1.1rem] overflow-hidden flex flex-col border border-zinc-800">
              <header className="shrink-0 h-6 px-4 bg-zinc-50 border-b border-zinc-200 flex items-center justify-between text-[10px] font-mono text-zinc-500 select-none">
                <span>iPadOS - 09:41</span>
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                <span>Wi-Fi</span>
              </header>

              <iframe
                key={`ipad-${reloadKey}`}
                title="Pratinjau Perangkat iPad"
                srcDoc={srcDoc}
                sandbox="allow-scripts"
                className="flex-1 w-full border-0 bg-white"
              />

              <footer className="shrink-0 h-3.5 bg-white flex items-center justify-center">
                <span className="w-24 h-1 bg-zinc-300 rounded-full" />
              </footer>
            </article>
          </figure>
        )}

        {device === 'macbook' && (
          <figure className="my-auto w-full max-w-[680px] flex flex-col items-center">
            <article className="w-[94%] aspect-[16/10] bg-zinc-900 rounded-t-xl p-1.5 pb-0 border border-zinc-300 shadow-lg flex flex-col">
              <header className="shrink-0 h-7 px-3 bg-zinc-100 rounded-t-lg border-b border-zinc-200 flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </span>
                <span className="flex-1 max-w-xs bg-white border border-zinc-200 rounded-md px-2.5 py-0.5 text-center font-mono text-[10px] text-zinc-500 truncate">
                  localhost:3000/preview
                </span>
                <span className="font-mono text-[10px] text-zinc-400">macOS</span>
              </header>

              <iframe
                key={`macbook-${reloadKey}`}
                title="Pratinjau Perangkat MacBook"
                srcDoc={srcDoc}
                sandbox="allow-scripts"
                className="flex-1 w-full border-0 bg-white"
              />
            </article>

            <span
              aria-hidden="true"
              className="w-full h-3 bg-gradient-to-b from-zinc-200 to-zinc-300 rounded-b-xl border-x border-b border-zinc-300 shadow-sm flex items-start justify-center"
            >
              <span className="w-16 h-1 bg-zinc-400/60 rounded-b" />
            </span>
          </figure>
        )}

        {device === 'desktop' && (
          <figure className="my-auto w-full max-w-[780px] flex flex-col items-center">
            <article className="w-full aspect-[16/9] bg-white rounded-xl border border-zinc-200 shadow-md overflow-hidden flex flex-col">
              <header className="shrink-0 h-8 px-3.5 bg-zinc-50 border-b border-zinc-200 flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </span>
                <span className="flex-1 max-w-sm bg-white border border-zinc-200 rounded-md px-3 py-0.5 text-center font-mono text-[10px] text-zinc-500 truncate">
                  https://snippethub.dev/preview
                </span>
                <span className="font-mono text-[10px] text-zinc-400">1440 x 900</span>
              </header>

              <iframe
                key={`desktop-${reloadKey}`}
                title="Pratinjau Perangkat Desktop"
                srcDoc={srcDoc}
                sandbox="allow-scripts"
                className="flex-1 w-full border-0 bg-white"
              />
            </article>
          </figure>
        )}
      </section>
    </section>
  );
}