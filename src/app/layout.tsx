import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import TopNavbar from '@/components/layout/TopNavbar';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'SnippetHub — Multi-Language Code Vault & Live Playground',
  description:
    'Repositori pembelajaran pemrograman, arsitektur sistem, dan sandbox eksekusi kode multi-bahasa.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} min-h-screen bg-[#09090b] text-zinc-100 antialiased selection:bg-[#A3E635] selection:text-black`}
      >
        <TopNavbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
