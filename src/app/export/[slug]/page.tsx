'use client';

import React, { useState } from 'react';
import JSZip from 'jszip';
import { Download, CheckSquare, FileCode2, Server } from 'lucide-react';
import MermaidRenderer from '@/components/renderers/MermaidRenderer';

const SEQUENCE_DIAGRAM = `sequenceDiagram
    autonumber
    actor Client as Web App
    participant Gateway as API Gateway
    participant Auth as Auth Service (Go)
    participant Cache as Redis Cache
    participant DB as PostgreSQL
    Client->>Gateway: POST /api/auth/login
    Gateway->>Auth: Forward Request
    Auth->>Cache: GET session:user
    alt Cache Hit
        Cache-->>Auth: Return Session
    else Cache Miss
        Auth->>DB: SELECT * FROM users
        DB-->>Auth: User Record
        Auth->>Cache: SET session:user
    end
    Auth-->>Client: 200 OK + JWT Token`;

const DOCKER_COMPOSE = `version: '3.8'
services:
  api-gateway:
    image: nginx:alpine
    ports:
      - "8080:80"
  postgres-db:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: snippethub
      POSTGRES_PASSWORD: secret
  redis-cache:
    image: redis:7-alpine`;

export default function ExportHubPage() {
  const [downloading, setDownloading] = useState(false);

  const handleDownloadZip = async () => {
    setDownloading(true);
    try {
      const zip = new JSZip();
      zip.file('docker-compose.yml', DOCKER_COMPOSE);
      zip.file('docs/sequence_diagram.mmd', SEQUENCE_DIAGRAM);
      zip.file(
        'database/init.sql',
        'CREATE TABLE users (id UUID PRIMARY KEY, email TEXT UNIQUE NOT NULL);'
      );
      zip.file(
        'README.md',
        '# SnippetHub Exported Full-Stack Blueprint\n\nGenerated directly from SnippetHub Export Hub.'
      );

      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'snippethub-fullstack-bundle.zip';
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="flex-1 max-w-[1600px] mx-auto w-full p-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
      <aside className="lg:col-span-3 brutal-card p-4 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs font-black uppercase text-[#34D399] border-b-2 border-zinc-800 pb-2">
            <Server className="w-4 h-4" />
            PROJECT BUILD MANIFEST
          </div>

          <div className="space-y-2">
            {[
              'database/init.sql',
              'backend/auth_service.go',
              'frontend/GlassNavbar.tsx',
              'docker-compose.yml',
              'docs/sequence_diagram.mmd',
            ].map((file) => (
              <div
                key={file}
                className="flex items-center gap-2 font-mono text-xs font-bold text-white bg-black border-2 border-zinc-700 px-3 py-2"
              >
                <CheckSquare className="w-3.5 h-3.5 text-[#A3E635] shrink-0" />
                <span className="truncate">{file}</span>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={handleDownloadZip}
          disabled={downloading}
          className="w-full flex items-center justify-center gap-2 bg-[#A3E635] hover:bg-[#bef264] text-black font-mono text-xs font-black uppercase py-3 brutal-btn"
        >
          <Download className="w-4 h-4 stroke-[2.5]" />
          {downloading ? 'MENGOMPRESI...' : 'UNDUH PAKET (.ZIP)'}
        </button>
      </aside>

      <section className="lg:col-span-4 brutal-card flex flex-col overflow-hidden">
        <div className="px-4 py-2.5 bg-black border-b-2 border-white flex items-center gap-2 font-mono text-xs font-black uppercase text-[#FACC15]">
          <FileCode2 className="w-4 h-4" />
          docker-compose.yml
        </div>
        <pre className="flex-1 p-4 bg-[#09090B] text-zinc-100 font-mono text-xs leading-6 overflow-auto">
          {DOCKER_COMPOSE}
        </pre>
      </section>

      <section className="lg:col-span-5 min-h-[450px] brutal-card-cyan">
        <MermaidRenderer chartDefinition={SEQUENCE_DIAGRAM} />
      </section>
    </div>
  );
}