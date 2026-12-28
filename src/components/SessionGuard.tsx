'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { createBrowserClient } from '@supabase/ssr';

export default function SessionGuard() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const verifyUserExists = async () => {
      // Hanya cek jika sedang tidak di halaman login
      if (pathname === '/login') return;

      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      // getUser() menembak langsung ke server Supabase Auth (bukan cache lokal)
      const { data: { user }, error } = await supabase.auth.getUser();
      if (error || !user) {
        await supabase.auth.signOut();
        router.replace('/login');
        router.refresh();
      }
    };

    // Cek saat pertama load, saat tab kembali aktif, dan setiap 30 detik
    verifyUserExists();
    const onFocus = () => verifyUserExists();
    window.addEventListener('focus', onFocus);
    const interval = setInterval(verifyUserExists, 30000);

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') {
        router.replace('/login');
        router.refresh();
      }
    });

    return () => {
      window.removeEventListener('focus', onFocus);
      clearInterval(interval);
      subscription.unsubscribe();
    };
  }, [pathname, router]);

  return null;
}
