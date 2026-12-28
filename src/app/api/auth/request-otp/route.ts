import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import crypto from 'crypto';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { email, fullName } = await req.json();
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail) {
      return NextResponse.json({ error: 'Email wajib diisi.' }, { status: 400 });
    }

    // Generate 6-digit OTP & signed stateless token (berlaku 3 jam)
    const otp = String(Math.floor(100000 + Math.random() * 900000));
    const expiresAt = Date.now() + 3 * 60 * 60 * 1000;
    const secret = process.env.SUPABASE_SERVICE_ROLE_KEY || 'snippethub-otp-secret';
    const payload = `${cleanEmail}:${otp}:${expiresAt}`;
    const sig = crypto.createHmac('sha256', secret).update(payload).digest('hex');
    const challengeToken = Buffer.from(`${expiresAt}:${sig}`).toString('base64');

    const { error } = await resend.emails.send({
      from: 'SnippetHub <onboarding@resend.dev>',
      to: cleanEmail,
      subject: 'Kode Verifikasi Akun SnippetHub',
      html: `<h2>Verifikasi Akun SnippetHub</h2>
        <p>Halo ${fullName || 'Developer'}, gunakan kode OTP 6 digit berikut untuk menyelesaikan pendaftaran:</p>
        <p style="font-size: 28px; font-weight: bold; letter-spacing: 6px; color: #059669;">${otp}</p>
        <p>Kode ini berlaku selama 3 jam. Akun tidak akan dibuat sebelum kode ini diverifikasi.</p>`,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ challengeToken });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Gagal mengirim OTP' }, { status: 500 });
  }
}
