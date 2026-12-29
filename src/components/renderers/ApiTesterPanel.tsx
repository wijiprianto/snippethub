'use client';

import React, { useState } from 'react';
import { Send, Terminal, CheckCircle2, Clock } from 'lucide-react';

export default function ApiTesterPanel() {
  const [method, setMethod] = useState<'GET' | 'POST' | 'PUT' | 'DELETE'>('POST');
  const [endpoint, setEndpoint] = useState('/api/auth/login');
  const [requestBody, setRequestBody] = useState(
    JSON.stringify(
      {
        username: 'wiji_dev',
        password: 'secret123',
      },
      null,
      2
    )
  );
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<{
    status: number;
    durationMs: number;
    body: string;
  } | null>(null);

  const handleSend = () => {
    setLoading(true);
    const started = performance.now();

    setTimeout(() => {
      let parsed: Record<string, unknown> = {};
      try {
        parsed = requestBody.trim() ? JSON.parse(requestBody) : {};
      } catch {
        setResponse({
          status: 400,
          durationMs: Math.max(8, Math.round(performance.now() - started)),
          body: JSON.stringify(
            {
              status: 'error',
              message: 'Invalid JSON payload format',
            },
            null,
            2
          ),
        });
        setLoading(false);
        return;
      }

      const isValidLogin =
        endpoint.includes('/auth/login') &&
        parsed.username === 'wiji_dev' &&
        parsed.password === 'secret123';

      const status = endpoint.includes('/auth/login') ? (isValidLogin ? 200 : 401) : 200;
      const body = isValidLogin
        ? {
            status: 'success',
            access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.snippethub.demo',
            token_type: 'bearer',
            expires_in: 3600,
          }
        : endpoint.includes('/auth/login')
        ? {
            status: 'unauthorized',
            detail: 'Kredensial tidak valid (coba wiji_dev / secret123)',
          }
        : {
            status: 'ok',
            method,
            endpoint,
            echo: parsed,
          };

      setResponse({
        status,
        durationMs: Math.max(12, Math.round(performance.now() - started)),
        body: JSON.stringify(body, null, 2),
      });
      setLoading(false);
    }, 220);
  };

  return (
    <div className="h-full flex flex-col bg-white text-zinc-900">
      {/* Header */}
      <div className="px-4 py-3 border-b border-zinc-100 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-zinc-900">
          <Terminal className="w-4 h-4 text-emerald-600" />
          <span>Live API Tester</span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-[10px] font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Mock Server Ready
        </span>
      </div>

      {/* Body */}
      <div className="flex-1 p-4 space-y-4 overflow-y-auto">
        {/* Method + URL + Send */}
        <div className="flex items-center gap-2">
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value as typeof method)}
            className="h-9 px-2.5 rounded-xl bg-zinc-50 border border-zinc-200 font-mono text-xs font-semibold text-zinc-800 focus:outline-none focus:border-emerald-500 cursor-pointer"
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
          </select>

          <input
            type="text"
            value={endpoint}
            onChange={(e) => setEndpoint(e.target.value)}
            className="flex-1 min-w-0 h-9 px-3 rounded-xl bg-zinc-50 border border-zinc-200 font-mono text-xs text-zinc-900 focus:outline-none focus:bg-white focus:border-emerald-500 transition"
          />

          <button
            type="button"
            onClick={handleSend}
            disabled={loading}
            className="h-9 px-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer shrink-0 shrink-0 whitespace-nowrap"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{loading ? 'Sending...' : 'Send'}</span>
          </button>
        </div>

        {/* Request Payload */}
        <div className="space-y-1.5">
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
            Request Body (JSON)
          </label>
          <textarea
            rows={7}
            value={requestBody}
            onChange={(e) => setRequestBody(e.target.value)}
            spellCheck={false}
            className="w-full rounded-xl bg-[#0B1120] border border-slate-800 p-3.5 font-mono text-xs text-slate-200 leading-relaxed focus:outline-none focus:border-emerald-500 resize-y"
          />
        </div>

        {/* Response Output */}
        {response && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold uppercase tracking-wider text-zinc-500">
                Response
              </span>
              <div className="flex items-center gap-2 font-mono">
                <span
                  className={
                    response.status < 300
                      ? 'inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold'
                      : 'inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-50 border border-rose-200 text-rose-700 font-semibold'
                  }
                >
                  <CheckCircle2 className="w-3 h-3" />
                  {response.status} {response.status === 200 ? 'OK' : 'Error'}
                </span>
                <span className="inline-flex items-center gap-1 text-zinc-400">
                  <Clock className="w-3 h-3" />
                  {response.durationMs}ms
                </span>
              </div>
            </div>
            <pre className="rounded-xl bg-[#0B1120] border border-slate-800 p-3.5 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed">
              {response.body}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
