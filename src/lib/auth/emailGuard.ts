const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com', 'tempmail.com', 'temp-mail.org', 'guerrillamail.com',
  '10minutemail.com', 'yopmail.com', 'throwawaymail.com', 'fakeinbox.com',
  'trashmail.com', 'sharklasers.com', 'getnada.com', 'dispostable.com',
  'maildrop.cc', 'mohmal.com', 'emailondeck.com', 'mintemail.com'
]);

export function validateRealEmail(rawEmail: string): { valid: boolean; reason?: string } {
  const email = rawEmail.trim().toLowerCase();
  const basicRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
  if (!basicRegex.test(email)) {
    return { valid: false, reason: 'Format alamat email tidak valid.' };
  }

  const [localPart, domain] = email.split('@');
  if (!localPart || !domain) {
    return { valid: false, reason: 'Alamat email tidak lengkap.' };
  }

  if (DISPOSABLE_DOMAINS.has(domain)) {
    return {
      valid: false,
      reason: 'Email sementara (disposable) tidak diizinkan. Gunakan email asli.'
    };
  }

  // Cegah pola email bot acak ekstrem (misal terlalu banyak '+' alias atau angka beruntun panjang)
  if ((localPart.match(/\+/g) || []).length > 1) {
    return { valid: false, reason: 'Format alias email tidak diizinkan.' };
  }

  return { valid: true };
}
