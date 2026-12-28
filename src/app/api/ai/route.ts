import { NextResponse } from 'next/server';

type AiRequest = {
  action?: 'explain' | 'debug' | 'optimize' | 'chat' | 'cs_support';
  language?: string;
  code?: string;
  stderr?: string;
  prompt?: string;
};

const STARTER_TEMPLATES: Record<string, string> = {
  go: 'package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("Hello from SnippetHub Go!")\n}',
  python: 'def solve(items):\n    return [x * 2 for x in items]\n\nif __name__ == "__main__":\n    print(solve([1, 2, 3]))',
  typescript: 'export function greet(name: string): string {\n  return `Halo, ${name}!`;\n}\n\nconsole.log(greet("SnippetHub"));',
  javascript: 'function greet(name) {\n  return "Halo, " + name + "!";\n}\n\nconsole.log(greet("SnippetHub"));',
  sql: 'SELECT id, title, language\nFROM snippets\nORDER BY created_at DESC\nLIMIT 10;',
  mermaid: 'flowchart LR\n  Start --> Process --> Done',
  dbml: 'Table snippets {\n  id int [pk]\n  title varchar\n  language varchar\n}',
};

function buildFallbackResponse(req: AiRequest, reason?: string) {
  const rawLang = (req.language || 'go').toLowerCase();
  const lang = rawLang.toUpperCase();
  const code = (req.code || '').trim();
  const stderr = (req.stderr || '').trim();
  const lineCount = code ? code.split(/\r?\n/).length : 0;
  const note = reason ? '\n\n(Info koneksi AI: ' + reason + ')' : '';

  if (req.action === 'debug') {
    if (stderr) {
      return {
        reply: 'Analisis Error (' + lang + '):\n- Pesan: ' + stderr.split(/\r?\n/)[0] + '\n- Cek tanda kurung/titik koma, import, dan tipe variabel di baris terkait.' + note,
        suggestedCode: null,
      };
    }
    return {
      reply: 'Tidak ditemukan error pada Output Console (' + lineCount + ' baris ' + lang + ' bersih).' + note,
      suggestedCode: null,
    };
  }

  if (req.action === 'explain') {
    if (!code) {
      return {
        reply: 'Editor masih kosong. Klik tombol di bawah untuk memuat contoh starter ' + lang + '.' + note,
        suggestedCode: STARTER_TEMPLATES[rawLang] || null,
      };
    }
    return {
      reply: 'Ringkasan ' + lang + ' (' + lineCount + ' baris): kode terbaca siap dieksekusi di Sandbox.' + note,
      suggestedCode: null,
    };
  }

  if (req.action === 'optimize') {
    return {
      reply: 'Saran struktur ' + lang + ': pisahkan logika inti ke fungsi murni, validasi edge-case input, dan rapikan format output.' + note,
      suggestedCode: code ? null : STARTER_TEMPLATES[rawLang] || null,
    };
  }

  const p = (req.prompt || '').trim().toLowerCase();
  if (/^(hai|halo|hi|hello|p|tes|test)\b/.test(p)) {
    return {
      reply: 'Halo! Saya asisten coding untuk ' + lang + '. Kamu bisa minta contoh kode (ketik "contoh"), klik Explain, atau klik Debug & Fix.' + note,
      suggestedCode: null,
    };
  }

  if (/(contoh|template|buat|generate|starter)/.test(p)) {
    return {
      reply: 'Ini contoh starter untuk ' + lang + ':' + note,
      suggestedCode: STARTER_TEMPLATES[rawLang] || STARTER_TEMPLATES.go,
    };
  }

  return {
    reply: 'Asisten ' + lang + ' siap (' + lineCount + ' baris di editor).' + note,
    suggestedCode: null,
  };
}

export async function POST(request: Request) {
  let body: AiRequest = {};
  try {
    body = (await request.json()) as AiRequest;
    const apiKey = (process.env.GEMINI_API_KEY || '').trim();

    if (!apiKey) {
      return NextResponse.json(buildFallbackResponse(body, 'GEMINI_API_KEY belum terbaca di .env.local'));
    }

    const systemInstruction = body.action === 'cs_support'
      ? 'Kamu adalah Customer Support Bot resmi SnippetHub (platform multi-language Code Vault, Live Sandbox 11+ bahasa, serta visualizer Mermaid.js & DBML). Jawab dengan ramah, empatik, sangat detail, terstruktur dengan poin langkah demi langkah, dan berikan tips praktis agar pengguna merasa terbantu dan nyaman.'
      : 'Kamu adalah asisten coding ringkas di SnippetHub. Jawab dalam Bahasa Indonesia yang jelas dan teknis. Jika memberikan kode perbaikan lengkap, bungkus dalam satu blok ``` kode.';
    const userContent = [
      'Action: ' + (body.action || 'chat'),
      'Language: ' + (body.language || 'text'),
      body.prompt ? 'Prompt: ' + body.prompt : '',
      body.stderr ? 'Console Error:\n' + body.stderr : '',
      body.code ? 'Current Code:\n' + body.code : 'Current Code: (kosong)',
    ]
      .filter(Boolean)
      .join('\n\n');

    const host = ['generativelanguage', 'googleapis', 'com'].join('.');
    const models = ['gemini-3.5-flash-lite', 'gemini-3.8-flash', 'gemini-4-hydrogen'];
    let data: any = null;
    let lastErr = '';

    for (const model of models) {
      const url = 'https://' + host + '/v1beta/models/' + model + ':generateContent';
      try {
        const res = await fetch(url, {
          method: 'POST',
          signal: AbortSignal.timeout(10000),
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey,
          },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents: [{ role: 'user', parts: [{ text: userContent }] }],
          }),
        });

        if (res.ok) {
          data = await res.json();
          break;
        }
        const errText = await res.text().catch(() => '');
        lastErr = model + ' -> HTTP ' + res.status + ' - ' + errText.slice(0, 140);
      } catch (fetchErr) {
        const msg = fetchErr instanceof Error ? fetchErr.message : String(fetchErr);
        lastErr = model + ' -> ' + msg;
      }
    }

    if (!data) {
      return NextResponse.json(buildFallbackResponse(body, lastErr));
    }
    const text: string =
      data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Tidak ada respons dari model.';
    const codeMatch = text.match(/```[\w+-]*\r?\n([\s\S]*?)```/);
    const suggestedCode = codeMatch ? codeMatch[1].trim() : null;

    return NextResponse.json({ reply: text, suggestedCode });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json(buildFallbackResponse(body, msg));
  }
}
