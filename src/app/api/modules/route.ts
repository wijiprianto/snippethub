import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseServer';
import { CsModuleItem, INITIAL_CS_MODULES } from '@/lib/csVaultData';

export async function GET() {
  if (!supabase) {
    return NextResponse.json({ modules: INITIAL_CS_MODULES, source: 'fallback_static' });
  }

  const { data, error } = await supabase
    .from('modules')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('[SUPABASE_GET_ERROR]', error.message);
    return NextResponse.json({ modules: INITIAL_CS_MODULES, source: 'fallback_on_error' });
  }

  const dbModules: CsModuleItem[] = (data || []).map((row) => ({
    id: row.id,
    slug: row.slug,
    track: row.track,
    domain: row.domain,
    title: row.title,
    summary: row.summary,
    explanation: row.explanation,
    keyTakeaways: Array.isArray(row.key_takeaways) ? row.key_takeaways : [],
    language: row.language,
    cli: row.cli,
    mode: row.mode,
    stackInfo: row.stack_info,
    tags: Array.isArray(row.tags) ? row.tags : [],
    code: row.code,
    annotations: row.annotations || {},
    isCustom: Boolean(row.is_custom),
  }));

  return NextResponse.json({
    modules: [...dbModules, ...INITIAL_CS_MODULES],
    source: 'supabase',
  });
}

export async function POST(req: NextRequest) {
  try {
    if (!supabase) {
      return NextResponse.json(
        { error: 'Konfigurasi Supabase belum diatur pada server.' },
        { status: 503 }
      );
    }

    const body = await req.json();
    const title = String(body.title || '').trim();
    const code = String(body.code || '').trim();
    const track = String(body.track || 'Web Development').trim();
    const domain = String(body.domain || 'Rekayasa Perangkat Lunak').trim();
    const language = String(body.language || 'typescript').trim();
    const mode = String(body.mode || 'terminal_run').trim();
    const summary = String(body.summary || '').trim();

    if (!title || !code) {
      return NextResponse.json(
        { error: 'Judul materi dan kode sumber wajib diisi.' },
        { status: 400 }
      );
    }

    if (title.length > 140 || code.length > 20000) {
      return NextResponse.json(
        { error: 'Ukuran judul atau kode melebihi batas maksimal yang diizinkan.' },
        { status: 400 }
      );
    }

    const baseSlug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const suffix = Date.now().toString().slice(-4);
    const id = `USR-${suffix}`;
    const slug = `${baseSlug || 'modul'}-${suffix}`;

    const finalSummary =
      summary || `Referensi kode dan implementasi ${domain} (${language.toUpperCase()}).`;

    const payload = {
      id,
      slug,
      track,
      domain,
      title,
      summary: finalSummary,
      explanation: finalSummary,
      key_takeaways: [
        `Implementasi standar pada bidang ${track}.`,
        'Tersimpan terpusat di basis data sehingga dapat diakses seluruh pengunjung.',
      ],
      language,
      cli: `run ${slug}.${language}`,
      mode,
      stack_info: `${language.toUpperCase()} • Cloud Database`,
      tags: [track, language.toUpperCase(), 'KOMUNITAS'],
      code,
      annotations: { 1: 'Kontribusi materi komunitas tersimpan di basis data.' },
      is_custom: true,
    };

    const { error } = await supabase.from('modules').insert(payload);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, id, slug }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Permintaan tidak valid saat menyimpan materi.' },
      { status: 400 }
    );
  }
}