'use client';

import React, { useState } from 'react';
import { Database, Sparkles, Play } from 'lucide-react';
import ErdCanvasRenderer from '@/components/renderers/ErdCanvasRenderer';

const INITIAL_DBML = `Table users {
  id uuid [pk]
  email varchar
  full_name varchar
  created_at timestamp
}

Table orders {
  id uuid [pk]
  user_id uuid [ref: > users.id]
  total_amount decimal
  status varchar
}

Table order_items {
  id uuid [pk]
  order_id uuid [ref: > orders.id]
  product_id uuid [ref: > products.id]
  quantity int
}

Table products {
  id uuid [pk]
  title varchar
  price decimal
  stock int
}

Ref: orders.user_id > users.id
Ref: order_items.order_id > orders.id
Ref: order_items.product_id > products.id`;

export default function DatabaseErdPage() {
  const [dbml, setDbml] = useState(INITIAL_DBML);
  const [seedOutput, setSeedOutput] = useState<string | null>(null);

  const handleGenerateSeed = () => {
    setSeedOutput(
      `INSERT INTO users (id, email, full_name) VALUES\n  ('11111111-1111-1111-1111-111111111111', 'wiji@telkomuniversity.ac.id', 'Wiji Prianto');\n\nINSERT INTO products (id, title, price, stock) VALUES\n  ('22222222-2222-2222-2222-222222222222', 'Mechanical Keyboard 75%', 850000.00, 12);`
    );
  };

  return (
    <div className="flex-1 max-w-[1600px] mx-auto w-full p-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
      <aside className="lg:col-span-2 brutal-card p-3 space-y-2">
        <div className="flex items-center gap-2 font-mono text-xs font-black uppercase text-[#C084FC] px-2 py-1 border-b-2 border-zinc-800">
          <Database className="w-4 h-4" />
          DB NAVIGATOR
        </div>
        <div className="text-[11px] font-mono text-zinc-400 px-2">
          ecommerce_prod_db
        </div>
        {['users', 'orders', 'order_items', 'products'].map((tbl) => (
          <div
            key={tbl}
            className="px-3 py-2 bg-black border-2 border-zinc-700 font-mono text-xs font-bold text-white"
          >
            {tbl}
          </div>
        ))}
      </aside>

      <section className="lg:col-span-4 brutal-card flex flex-col overflow-hidden">
        <div className="px-4 py-2.5 bg-black border-b-2 border-white flex items-center justify-between">
          <span className="font-mono text-xs font-black uppercase text-[#C084FC]">
            DBML SCHEMA EDITOR
          </span>
          <span className="font-mono text-[10px] font-bold bg-[#C084FC] text-black px-2 py-0.5">
            LIVE SYNC
          </span>
        </div>
        <textarea
          value={dbml}
          onChange={(e) => setDbml(e.target.value)}
          spellCheck={false}
          className="flex-1 w-full bg-[#09090B] text-white font-mono text-xs leading-6 p-4 focus:outline-none resize-none min-h-[380px]"
        />
      </section>

      <section className="lg:col-span-6 flex flex-col gap-4">
        <div className="flex-1 min-h-[380px] brutal-card-cyan">
          <ErdCanvasRenderer dbmlCode={dbml} />
        </div>

        <div className="brutal-card-lime p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-mono text-xs font-black uppercase text-white">
              <Sparkles className="w-4 h-4 text-[#A3E635]" />
              MOCK SQL SEED GENERATOR
            </div>
            <button
              onClick={handleGenerateSeed}
              className="flex items-center gap-1.5 bg-[#A3E635] hover:bg-[#bef264] text-black font-mono text-xs font-black uppercase px-3 py-1.5 brutal-btn"
            >
              <Play className="w-3.5 h-3.5 fill-black" />
              GENERATE SQL
            </button>
          </div>

          {seedOutput && (
            <pre className="bg-black border-2 border-white p-3 font-mono text-xs text-[#A3E635] overflow-x-auto">
              {seedOutput}
            </pre>
          )}
        </div>
      </section>
    </div>
  );
}