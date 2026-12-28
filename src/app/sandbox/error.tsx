'use client';

import React from 'react';

export default function SandboxError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-2xl mx-auto p-6 my-8 rounded-xl border border-rose-200 bg-rose-50 text-rose-900 space-y-3">
      <h2 className="text-sm font-semibold">Sandbox gagal di-render</h2>
      <pre className="text-xs font-mono whitespace-pre-wrap bg-white p-3 rounded-lg border border-rose-200">
        {error.message}
      </pre>
      <button
        type="button"
        onClick={reset}
        className="px-3 py-1.5 rounded-lg bg-zinc-900 text-white text-xs font-medium cursor-pointer"
      >
        Coba Render Ulang
      </button>
    </div>
  );
}