import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { ticketId, category, contact, route, message } = await req.json();

    if (!ticketId || !category || !contact || !message) {
      return NextResponse.json({ error: 'Data tiket tidak lengkap.' }, { status: 400 });
    }

    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { error: dbError } = await supabaseAdmin
      .from('support_tickets')
      .insert([{ ticket_id: ticketId, category, contact, route: route || null, message }]);

    if (dbError) {
      return NextResponse.json({ error: dbError.message }, { status: 400 });
    }

    // Kirim notifikasi email ke admin (opsional, tidak menggagalkan submit jika limit resend)
    if (process.env.RESEND_API_KEY) {
      await resend.emails.send({
        from: 'SnippetHub CS <onboarding@resend.dev>',
        to: 'wijiprianto211@gmail.com',
        subject: `[${String(category).toUpperCase()}] Tiket Baru ${ticketId} - SnippetHub`,
        html: `<h3>Tiket Customer Support Baru</h3>
          <p><strong>No. Tiket:</strong> ${ticketId}</p>
          <p><strong>Kategori:</strong> ${category}</p>
          <p><strong>Kontak Pengirim:</strong> ${contact}</p>
          <p><strong>Halaman / Route:</strong> ${route || '-'}</p>
          <p><strong>Pesan:</strong><br/>${String(message).replace(/\n/g, '<br/>')}</p>`,
      }).catch(() => {});
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Gagal mengirim tiket' }, { status: 500 });
  }
}
