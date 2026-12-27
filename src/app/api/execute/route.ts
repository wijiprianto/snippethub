import { NextRequest, NextResponse } from 'next/server';
import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const ONLINECOMPILER_API_KEY = process.env.ONLINECOMPILER_API_KEY || '';
const ONLINECOMPILER_ENDPOINT =
  process.env.ONLINECOMPILER_API_URL ||
  'https://api.onlinecompiler.io/api/run-code-sync/';

const GO_BIN = process.env.GO_BIN || 'C:\\Program Files\\Go\\bin\\go.exe';
const NODE_BIN = process.env.NODE_BIN || 'E:\\node\\node.exe';
const PYTHON_BIN =
  process.env.PYTHON_BIN ||
  'C:\\Users\\HYPE\\AppData\\Local\\Programs\\Python\\Python312\\python.exe';

const COMPILER_MAP: Record<string, { compiler: string; label: string }> = {
  python: { compiler: 'python-3.14', label: 'Python' },
  javascript: { compiler: 'nodejs-24', label: 'JavaScript' },
  typescript: { compiler: 'typescript-deno', label: 'TypeScript' },
  go: { compiler: 'go-1.26', label: 'Go' },
  rust: { compiler: 'rust-1.93', label: 'Rust' },
  cpp: { compiler: 'g++-15', label: 'C++' },
  java: { compiler: 'openjdk-25', label: 'Java' },
  dart: { compiler: 'dart-3.13', label: 'Dart' },
  kotlin: { compiler: 'kotlin-2.4', label: 'Kotlin' },
  swift: { compiler: 'swift-6.4', label: 'Swift' },
  php: { compiler: 'php-8.5', label: 'PHP' },
  bash: { compiler: 'bash-5.2', label: 'Bash' },
};

async function runLocalDevFallback(lang: string, code: string) {
  if (process.env.NODE_ENV !== 'development') return null;

  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'snippethub-dev-'));
  try {
    if (lang === 'go') {
      const file = path.join(dir, 'main.go');
      await fs.writeFile(file, code, 'utf8');
      const { stdout, stderr } = await execFileAsync(GO_BIN, ['run', file], {
        cwd: dir,
        timeout: 6000,
        maxBuffer: 1024 * 1024,
        env: { ...process.env, GOCACHE: path.join(dir, 'gocache') },
      });
      return { stdout, stderr, exitCode: 0, runner: 'local-dev-go' };
    }

    if (lang === 'python') {
      const file = path.join(dir, 'main.py');
      await fs.writeFile(file, code, 'utf8');
      const { stdout, stderr } = await execFileAsync(PYTHON_BIN, [file], {
        cwd: dir,
        timeout: 6000,
        maxBuffer: 1024 * 1024,
      });
      return { stdout, stderr, exitCode: 0, runner: 'local-dev-python' };
    }

    if (lang === 'javascript') {
      const file = path.join(dir, 'index.js');
      await fs.writeFile(file, code, 'utf8');
      const { stdout, stderr } = await execFileAsync(NODE_BIN, [file], {
        cwd: dir,
        timeout: 6000,
        maxBuffer: 1024 * 1024,
      });
      return { stdout, stderr, exitCode: 0, runner: 'local-dev-node' };
    }

    if (lang === 'typescript') {
      const file = path.join(dir, 'index.ts');
      await fs.writeFile(file, code, 'utf8');
      const tsxCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
      const { stdout, stderr } = await execFileAsync(tsxCmd, ['tsx', file], {
        cwd: process.cwd(),
        timeout: 8000,
        maxBuffer: 1024 * 1024,
      });
      return { stdout, stderr, exitCode: 0, runner: 'local-dev-tsx' };
    }

    return null;
  } catch (err: unknown) {
    const e = err as {
      stdout?: string;
      stderr?: string;
      code?: number | string;
      message?: string;
    };
    return {
      stdout: e.stdout || '',
      stderr: e.stderr || e.message || 'Eksekusi lokal dev gagal.',
      exitCode: typeof e.code === 'number' ? e.code : 1,
      runner: `local-dev-${lang}`,
    };
  } finally {
    await fs.rm(dir, { recursive: true, force: true }).catch(() => {});
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawLang = String(body.language || '').toLowerCase().trim();
    const code = String(body.code || '');
    const input = String(body.stdin || body.input || '');

    if (!code.trim()) {
      return NextResponse.json(
        { error: 'Kode sumber tidak boleh kosong.' },
        { status: 400 }
      );
    }

    if (code.length > 15000) {
      return NextResponse.json(
        { error: 'Ukuran kode melebihi batas maksimal 15.000 karakter.' },
        { status: 400 }
      );
    }

    const langConfig = COMPILER_MAP[rawLang];
    if (!langConfig) {
      return NextResponse.json(
        { error: `Bahasa "${rawLang}" tidak didukung untuk eksekusi konsol langsung.` },
        { status: 400 }
      );
    }

    if (!ONLINECOMPILER_API_KEY) {
      const devResult = await runLocalDevFallback(rawLang, code);
      if (devResult) {
        return NextResponse.json(devResult);
      }
      return NextResponse.json(
        {
          error:
            'ONLINECOMPILER_API_KEY belum diisi di .env.local. Pasang API key gratis dari onlinecompiler.io agar semua 12 bahasa dapat dijalankan user.',
        },
        { status: 503 }
      );
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(ONLINECOMPILER_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: ONLINECOMPILER_API_KEY,
        },
        signal: controller.signal,
        body: JSON.stringify({
          compiler: langConfig.compiler,
          code,
          input,
        }),
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errText = await response.text().catch(() => '');
        return NextResponse.json(
          {
            error: `Layanan eksekusi merespons status ${response.status}${errText ? `: ${errText.slice(0, 180)}` : '.'}`,
          },
          { status: response.status === 401 || response.status === 403 ? response.status : 502 }
        );
      }

      const data = await response.json();
      const stdout = String(data.output ?? data.stdout ?? '');
      const stderr = String(data.error ?? data.stderr ?? '');
      const exitCode =
        typeof data.exit_code === 'number'
          ? data.exit_code
          : typeof data.exitCode === 'number'
            ? data.exitCode
            : stderr && !stdout
              ? 1
              : 0;

      return NextResponse.json({
        stdout,
        stderr,
        exitCode,
        status: data.status || 'Completed',
        runner: 'onlinecompiler',
      });
    } catch (err: unknown) {
      clearTimeout(timeoutId);
      if (err instanceof Error && err.name === 'AbortError') {
        return NextResponse.json(
          { error: 'Waktu eksekusi melampaui batas maksimal (Timeout 15 detik).' },
          { status: 504 }
        );
      }
      throw err;
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Kesalahan internal server.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
