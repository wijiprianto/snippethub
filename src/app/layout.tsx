import SessionGuard from '@/components/SessionGuard';
import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import TopNavbar from '@/components/layout/TopNavbar';
import Footer from '@/components/layout/Footer';
import CommandPalette from '@/components/layout/CommandPalette';

import SupportWidget from '@/components/SupportWidget';
const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Snippet.Hub ? Multi-Language Code Vault & Live Playground',
  description:
    'Repositori pembelajaran pemrograman, arsitektur sistem, dan sandbox eksekusi kode multi-bahasa.',
  icons: {
    icon: '/logo-icon.jpeg',
    apple: '/logo-icon.jpeg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} min-h-screen bg-[#FAFAFA] text-zinc-900 font-sans antialiased selection:bg-blue-600 selection:text-white`}
      >
        <SessionGuard />
        <TopNavbar />
        <CommandPalette />
        <div>{children}
        <Footer /></div>
              <Suspense fallback={null}>
          <SupportWidget />
        </Suspense>
      </body>
    </html>
  );
}