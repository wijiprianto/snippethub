import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

export async function POST(req: Request) {
  try {
    const { email, password, fullName, otp, challengeToken } = await req.json();
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanOtp = String(otp || '').trim();

    if (!challengeToken || !cleanOtp || cleanOtp.length !== 6) {
      return NextResponse.json({ error: 'Masukkan 6 digit kode OTP yang valid.' }, { status: 400 });
    }

    const decoded = Buffer.from(String(challengeToken), 'base64').toString('utf8');
    const [expiresAtStr, expectedSig] = decoded.split(':');
    const expiresAt = Number(expiresAtStr);

    if (!expiresAt || Date.now() > expiresAt) {
      return NextResponse.json({ error: 'Kode OTP sudah kedaluwarsa. Silakan kirim ulang.' }, { status: 400 });
    }

    const secret = process.env.SUPABASE_SERVICE_ROLE_KEY || 'snippethub-otp-secret';
    const payload = `${cleanEmail}:${cleanOtp}:${expiresAt}`;
    const actualSig = crypto.createHmac('sha256', secret).update(payload).digest('hex');

    if (actualSig !== expectedSig) {
      return NextResponse.json({ error: 'Kode OTP salah. Akun tidak dibuat.' }, { status: 400 });
    }

    // OTP terbukti valid -> baru buat user di Supabase Auth
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { data: created, error: createError } = await supabaseAdmin.auth.admin.createUser({
      email: cleanEmail,
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName || cleanEmail.split('@')[0] },
    });

    if (createError) {
      return NextResponse.json({ error: createError.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, userId: created.user?.id });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Verifikasi gagal' }, { status: 500 });
  }
}
