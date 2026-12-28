'use client';

import React, { useState } from 'react';
import { Database, Sparkles, Play, Table2 } from 'lucide-react';
import ErdCanvasRenderer from '@/components/renderers/ErdCanvasRenderer';

const INITIAL_DBML = [
  'Table users {',
  '  id uuid [pk]',
  '  email varchar',
  '  full_name varchar',
  '  created_at timestamp',
  '}',
  '',
  'Table orders {',
  '  id uuid [pk]',
  '  user_id uuid [ref: > users.id]',
  '  total_amount decimal',
  '  status varchar',
  '}',
  '',
  'Table order_items {',
  '  id uuid [pk]',
  '  order_id uuid [ref: > orders.id]',
  '  product_id uuid [ref: > products.id]',
  '  quantity int',
  '}',
  '',
  'Table products {',
  '  id uuid [pk]',
  '  title varchar',
  '  price decimal',
  '  stock int',
  '}',
  '',
  'Ref: orders.user_id > users.id',
  'Ref: order_items.order_id > orders.id',
  'Ref: order_items.product_id > products.id',
].join('\n');

export default function DatabaseErdPage() {
  const [dbml, setDbml] = useState(INITIAL_DBML);
  const [seedOutput, setSeedOutput] = useState<string | null>(null);

  const handleGenerateSeed = () => {
    setSeedOutput(
      "INSERT INTO users (id, email, full_name) VALUES\n  ('11111111-1111-1111-1111-111111111111', 'wiji@telkomuniversity.ac.id', 'Wiji Prianto');\n\nINSERT INTO products (id, title, price, stock) VALUES\n  ('22222222-2222-2222-2222-222222222222', 'Mechanical Keyboard 75%', 850000.00, 12);"
    );
  };

  return (
    <div className="flex-1 max-w-[1600px] mx-auto w-full p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
      <aside className="lg:col-span-2 bg-white rounded-2xl border border-zinc-200 shadow-2xs p-4 space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-zinc-900 pb-2.5 border-b border-zinc-100">
          <Database className="w-4 h-4 text-indigo-600" />
          <span>DB Navigator</span>
        </div>
        <div className="text-[11px] font-mono text-zinc-500 px-1">
          ecommerce_prod_db
        </div>
        <div className="space-y-1.5 pt-1">
          {['users', 'orders', 'order_items', 'products'].map((tbl) => (
            <div
              key={tbl}
              className="px-3 py-2 rounded-xl bg-zinc-50 hover:bg-indigo-50/70 border border-zinc-200/80 font-mono text-xs font-medium text-zinc-800 flex items-center gap-2 transition"
            >
              <Table2 className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
              <span className="truncate">{tbl}</span>
            </div>
          ))}
        </div>
      </aside>

      <section className="lg:col-span-4 bg-white rounded-2xl border border-zinc-200 shadow-2xs flex flex-col overflow-hidden">
        <div className="px-4 py-3 bg-[#0F172A] border-b border-slate-800 flex items-center justify-between">
          <span className="font-mono text-xs font-medium text-slate-200">
            DBML Schema Editor
          </span>
          <span className="font-mono text-[10px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-md">
            Live Sync
          </span>
        </div>
        <textarea
          value={dbml}
          onChange={(e) => setDbml(e.target.value)}
          spellCheck={false}
          className="flex-1 w-full bg-[#0B1120] text-slate-200 font-mono text-xs leading-6 p-4 focus:outline-none resize-none min-h-[380px]"
        />
      </section>

      <section className="lg:col-span-6 flex flex-col gap-4">
        <div className="flex-1 min-h-[380px] bg-white rounded-2xl border border-zinc-200 shadow-2xs overflow-hidden">
          <ErdCanvasRenderer dbmlCode={dbml} onDbmlChange={setDbml} />
        </div>

        <div className="bg-white rounded-2xl border border-zinc-200 shadow-2xs p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-900">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Mock SQL Seed Generator</span>
            </div>
            <button
              onClick={handleGenerateSeed}
              className="flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-medium px-3.5 py-2 rounded-xl transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
              <span>Generate SQL</span>
            </button>
          </div>

          {seedOutput && (
            <pre className="bg-[#0B1120] border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed">
              {seedOutput}
            </pre>
          )}
        </div>
      </section>
    </div>
  );
}
