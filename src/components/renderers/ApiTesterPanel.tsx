'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

export default function ApiTesterPanel() {
  const [method, setMethod] = useState<'POST' | 'GET'>('POST');
  const [endpoint, setEndpoint] = useState('/api/auth/login');
  const [payload, setPayload] = useState(
    JSON.stringify({ username: 'wiji_dev', password: 'secret123' }, null, 2)
  );
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSendRequest = () => {
    setLoading(true);
    setTimeout(() => {
      setResponse(
        JSON.stringify(
          {
            status: 200,
            message: 'Authenticated successfully',
            access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.snippethub.token',
            expires_in: 3600,
          },
          null,
          2
        )
      );
      setLoading(false);
    }, 300);
  };

  return (
    <div className="flex flex-col h-full bg-[#09090B]">
      <div className="px-3 py-2 bg-black border-b-2 border-white flex items-center justify-between">
        <span className="font-mono text-xs font-black uppercase text-[#22D3EE]">
          LIVE_API_TESTER
        </span>
        <span className="font-mono text-[10px] font-bold bg-[#A3E635] text-black px-2 py-0.5">
          MOCK_SERVER_READY
        </span>
      </div>

      <div className="p-4 space-y-4 flex-1 overflow-auto">
        {/* URL Bar */}
        <div className="flex gap-2">
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value as 'POST' | 'GET')}
            className="bg-black border-2 border-white px-2.5 py-2 font-mono text-xs font-black text-[#A3E635] focus:outline-none"
          >
            <option value="POST">POST</option>
            <option value="GET">GET</option>
          </select>
          <input
            type="text"
            value={endpoint}
            onChange={(e) => setEndpoint(e.target.value)}
            className="flex-1 bg-black border-2 border-zinc-700 px-3 py-2 font-mono text-xs text-white focus:border-white focus:outline-none"
          />
          <button
            onClick={handleSendRequest}
            disabled={loading}
            className="flex items-center gap-1.5 bg-[#A3E635] hover:bg-[#bef264] text-black font-mono text-xs font-black uppercase px-3.5 py-2 brutal-btn"
          >
            <Send className="w-3.5 h-3.5" />
            {loading ? 'SEND...' : 'SEND'}
          </button>
        </div>

        {/* Request Payload */}
        {method === 'POST' && (
          <div>
            <label className="block font-mono text-[11px] font-black uppercase text-[#FACC15] mb-1.5">
              REQUEST BODY (JSON)
            </label>
            <textarea
              value={payload}
              onChange={(e) => setPayload(e.target.value)}
              rows={5}
              className="w-full bg-black border-2 border-zinc-700 p-3 font-mono text-xs text-zinc-200 focus:border-white focus:outline-none"
            />
          </div>
        )}

        {/* Response Output */}
        {response && (
          <div>
            <div className="flex items-center justify-between font-mono text-[11px] font-black uppercase mb-1.5">
              <span className="text-zinc-400">RESPONSE</span>
              <span className="flex items-center gap-1 text-[#A3E635]">
                <CheckCircle2 className="w-3.5 h-3.5" /> 200 OK (14ms)
              </span>
            </div>
            <pre className="bg-black border-2 border-[#A3E635] p-3 font-mono text-xs text-[#A3E635] overflow-x-auto">
              {response}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}