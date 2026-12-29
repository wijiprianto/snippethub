'use client';

import { MascotAvatarFace } from '@/components/MascotAvatarFace';

import React, { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import {
  X,
  Send,
  Sparkles,
  BookOpen,
  Terminal,
  ShieldCheck,
  Wrench,
  RotateCcw,
  MessageSquarePlus,
  Lightbulb,
  AlertTriangle,
  ThumbsDown,
  CheckCircle2,
} from 'lucide-react';

type FeedbackType = 'saran' | 'kritik' | 'keluhan';

type BotMessage = {
  id: string;
  role: 'bot' | 'user';
  title?: string;
  body: string;
  steps?: string[];
  tip?: string;
  showForm?: boolean;
  defaultCategory?: FeedbackType;
  ticketSummary?: {
    ticketId: string;
    category: FeedbackType;
    contact: string;
    message: string;
    route?: string;
  };
  time: string;
};

type QuickTopic = {
  id: string;
  label: string;
  question: string;
  title: string;
  body: string;
  steps?: string[];
  tip?: string;
  openForm?: boolean;
};

const QUICK_TOPICS: QuickTopic[] = [
  {
    id: 'feedback-form',
    label: 'Saran / Kritik / Keluhan',
    question: 'Saya ingin menyampaikan saran, kritik, atau keluhan.',
    title: 'Formulir Saran, Kritik & Keluhan',
    body: 'Kami sangat menghargai setiap masukan kamu untuk membuat SnippetHub makin nyaman digunakan. Silakan pilih kategori di bawah dan tuliskan detailnya:',
    tip: 'Setiap laporan otomatis mendapat nomor tiket dan dicatat bersama konteks halaman aktif.',
    openForm: true,
  },
  {
    id: 'getting-started',
    label: 'Cara Pakai',
    question: 'Bagaimana alur lengkap menggunakan SnippetHub dari awal?',
    title: 'Panduan Lengkap Memulai di SnippetHub',
    body: 'SnippetHub dirancang sebagai ruang kerja terpadu untuk menyimpan snippet kode, menguji eksekusi multi-bahasa, serta memvisualisasikan arsitektur sistem secara instan.',
    steps: [
      '1. Jelajahi Code Vault (/dashboard): Pilih bahasa di panel kiri (Go, Python, TypeScript, SQL, dll.) atau gunakan kolom pencarian atas untuk menyaring snippet berdasarkan konsep.',
      '2. Buka Detail & Salin: Klik kartu snippet mana saja untuk melihat penjelasan lengkap, struktur file, dan tombol salin sekali klik.',
      '3. Uji di Live Sandbox (/sandbox): Tulis kode dari nol atau klik Load Template untuk langsung menjalankan kode dan melihat hasilnya.',
      '4. Gunakan Ask AI Assistant: Klik tombol Ask AI di header Sandbox untuk meminta penjelasan baris demi baris atau perbaikan error otomatis.',
    ],
    tip: 'Gunakan pintasan Ctrl + K kapan saja untuk melompat cepat ke halaman atau modul tanpa perlu klik menu.',
  },
  {
    id: 'sandbox-runtime',
    label: 'Sandbox & Bahasa',
    question: 'Bahasa apa saja yang didukung di Sandbox dan bagaimana cara menjalankannya?',
    title: 'Daftar Runtime & Cara Eksekusi di Sandbox',
    body: 'Sandbox mendukung 11+ target bahasa kompilasi, skrip, hingga pratinjau visual langsung dalam tampilan split-pane yang responsif.',
    steps: [
      '1. Bahasa Konsol (Go, Python 3, TypeScript, JavaScript, Rust, C++, Java, PHP 8): Tulis kode di panel kiri lalu tekan Run Code untuk melihat stdout, stderr, dan waktu eksekusi (ms) di panel kanan.',
      '2. Pratinjau UI (HTML5 + Tailwind): Render halaman web interaktif langsung di dalam iframe terisolasi.',
      '3. Diagram Mermaid.js: Awali kode dengan flowchart LR, graph TD, atau sequenceDiagram untuk menggambar diagram alur otomatis.',
      '4. Skema Database DBML: Definisikan blok Table nama_tabel { kolom tipe [pk] } untuk menghasilkan Entity Relationship Diagram (ERD).',
    ],
    tip: 'Jika tombol Run Code menghasilkan error, buka panel Ask AI lalu klik Debug & Fix agar log stderr langsung dianalisis.',
  },
  {
    id: 'diagram-guide',
    label: 'Mermaid & DBML',
    question: 'Kenapa diagram Mermaid atau DBML saya gagal ter-render?',
    title: 'Solusi & Aturan Sintaks Mermaid.js dan DBML',
    body: 'Kegagalan render diagram umumnya disebabkan oleh header tipe diagram yang belum ditulis atau tanda kurung kurawal yang belum berpasangan.',
    steps: [
      '1. Pastikan Baris Pertama Valid (Mermaid): Selalu mulai dengan kata kunci resmi seperti flowchart LR, graph TD, sequenceDiagram, atau erDiagram.',
      '2. Hindari Karakter Khusus Tanpa Tanda Kutip: Jika label node mengandung tanda kurung atau titik dua, bungkus teks node dengan tanda kutip ganda, misalnya A["API Gateway (v2)"].',
      '3. Cek Kurung Kurawal (DBML): Setiap blok Table users { ... } dan Ref: a.id > b.user_id harus memiliki jumlah { dan } yang seimbang.',
      '4. Gunakan Tombol Load Template: Muat contoh bawaan di Sandbox sebagai kerangka awal yang sudah teruji valid.',
    ],
    tip: 'Kamu juga bisa menyalin error render ke Asisten AI untuk meminta sintaks diagram yang sudah dirapikan.',
  },
  {
    id: 'account-sync',
    label: 'Akun & Sesi',
    question: 'Bagaimana sistem login, keamanan sesi, dan penyimpanan snippet bekerja?',
    title: 'Informasi Akun, Sesi & Keamanan Data',
    body: 'SnippetHub menjaga sesi tetap ringan sekaligus siap terhubung ke autentikasi cloud untuk sinkronisasi lintas perangkat.',
    steps: [
      '1. Mode Tamu (Tanpa Login): Kamu tetap bebas menjelajahi Code Vault, menjalankan kode di Sandbox, dan merender diagram tanpa wajib membuat akun.',
      '2. Masuk via /login: Mendukung opsi Google, GitHub, maupun Email & Password dengan penyimpanan sesi lokal yang aman di perangkatmu.',
      '3. Privasi Kode: Kode yang kamu jalankan di Sandbox diproses secara terisolasi dan tidak dipublikasikan ke katalog publik tanpa izinmu.',
    ],
    tip: 'Aktifkan opsi Ingat sesi di perangkat ini saat Sign In agar preferensi workspace tetap tersimpan.',
  },
];

function nowTime() {
  return new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
}

function detectFeedbackIntent(text: string): FeedbackType | null {
  const q = text.trim().toLowerCase();
  if (/(keluhan|komplain|kecewa|mengeluh|parah|rusak|lapor\s*bug|error\s*parah)/.test(q)) return 'keluhan';
  if (/(kritik|kurang\s*bagus|evaluasi|perbaiki\s*tampilan)/.test(q)) return 'kritik';
  if (/(saran|masukan|ide\s*fitur|request\s*fitur|usulan|form\s*saran|form\s*kritik|form\s*keluhan|formulir)/.test(q)) return 'saran';
  return null;
}

function buildLocalCsAnswer(rawInput: string): Omit<BotMessage, 'id' | 'role' | 'time'> {
  const q = rawInput.trim().toLowerCase();

  if (/(mermaid|dbml|diagram|erd|flowchart)/.test(q)) {
    const t = QUICK_TOPICS[3];
    return { title: t.title, body: t.body, steps: t.steps, tip: t.tip };
  }
  if (/(sandbox|run|compile|bahasa|go|python|typescript|rust|java|php|html)/.test(q)) {
    const t = QUICK_TOPICS[2];
    return { title: t.title, body: t.body, steps: t.steps, tip: t.tip };
  }
  if (/(login|akun|sign|password|daftar|sesi|simpan|save)/.test(q)) {
    const t = QUICK_TOPICS[4];
    return { title: t.title, body: t.body, steps: t.steps, tip: t.tip };
  }
  if (/(error|gagal|bug|tidak jalan|blank|macet|loading)/.test(q)) {
    return {
      title: 'Langkah Cepat Mengatasi Kendala Teknis',
      body: 'Jika terjadi kendala saat menjalankan kode atau memuat halaman, ikuti urutan pengecekan berikut agar segera normal kembali:',
      steps: [
        '1. Muat Ulang Halaman (Ctrl + Shift + R): Membersihkan cache aset lama agar komponen UI terbaru termuat sempurna.',
        '2. Periksa Target Bahasa di Sandbox: Pastikan dropdown bahasa di pojok kiri atas sesuai dengan sintaks kode yang sedang ditulis.',
        '3. Cek Panel Output Console: Baca baris pertama pesan error berwarna merah untuk mengetahui nomor baris dan tipe kesalahan.',
        '4. Gunakan Fitur Debug & Fix di Ask AI: Klik Ask AI pada header Sandbox untuk mendapatkan perbaikan kode otomatis.',
      ],
      tip: 'Ingin melaporkan kendala ini secara resmi? Ketik "form keluhan" agar saya tampilkan formulir laporannya.',
    };
  }

  const t = QUICK_TOPICS[1];
  return {
    title: 'Bantuan Layanan Pelanggan SnippetHub',
    body: 'Terima kasih sudah menghubungi CS SnippetHub! Berikut panduan lengkap untuk memaksimalkan seluruh fitur yang tersedia:',
    steps: t.steps,
    tip: 'Kamu juga bisa ketik "saran", "kritik", atau "keluhan" kapan saja untuk membuka formulir masukan langsung di chat ini.',
  };
}

function InlineFeedbackForm({
  defaultCategory,
  pathname,
  onSubmitted,
}: {
  defaultCategory: FeedbackType;
  pathname: string;
  onSubmitted: (summary: NonNullable<BotMessage['ticketSummary']>) => void;
}) {
  const [category, setCategory] = useState<FeedbackType>(defaultCategory);
  const [contact, setContact] = useState('');
  const [detail, setDetail] = useState('');
  const [includeRoute, setIncludeRoute] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [doneId, setDoneId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    if (detail.trim().length < 8) {
      setErr('Mohon tuliskan detail minimal 8 karakter agar tim mudah menindaklanjuti.');
      return;
    }

    const ticketId = 'SH-' + Math.floor(1000 + Math.random() * 9000);
    const record = {
      ticketId,
      category,
      contact: contact.trim() || 'Anonim',
      message: detail.trim(),
      route: includeRoute ? pathname : undefined,
      createdAt: new Date().toISOString(),
    };

    try {
      const res = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
      });
      const data = await res.json();
      if (!res.ok) {
        setErr(data.error || 'Gagal menyimpan tiket ke server.');
        return;
      }
    } catch (err: any) {
      setErr(err?.message || 'Gagal terhubung ke server.');
      return;
    }

    try {
      const prev = JSON.parse(localStorage.getItem('snippethub_support_tickets') || '[]');
      localStorage.setItem('snippethub_support_tickets', JSON.stringify([record, ...prev].slice(0, 30)));
    } catch {}

    setDoneId(ticketId);
    onSubmitted({
      ticketId,
      category,
      contact: record.contact,
      message: record.message,
      route: record.route,
    });
  };

  if (doneId) {
    return (
      <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-[11px] text-emerald-900 flex items-center gap-2">
        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
        <span>
          Formulir terkirim dengan nomor tiket <strong className="font-mono">{doneId}</strong>.
        </span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl bg-zinc-50 border border-zinc-200 p-3 space-y-2.5">
      <div className="grid grid-cols-3 gap-1.5">
        {[
          { id: 'saran', label: 'Saran', Icon: Lightbulb },
          { id: 'kritik', label: 'Kritik', Icon: ThumbsDown },
          { id: 'keluhan', label: 'Keluhan', Icon: AlertTriangle },
        ].map(({ id, label, Icon }) => {
          const active = category === id;
          const cls = active
            ? 'h-7 rounded-lg bg-zinc-900 text-white border border-zinc-900 text-[11px] font-medium inline-flex items-center justify-center gap-1 cursor-pointer'
            : 'h-7 rounded-lg bg-white hover:bg-zinc-100 text-zinc-600 border border-zinc-200 text-[11px] font-medium inline-flex items-center justify-center gap-1 cursor-pointer';
          return (
            <button
              key={id}
              type="button"
              onClick={() => setCategory(id as FeedbackType)}
              className={cls}
            >
              <Icon className="w-3 h-3" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      <input
        type="text"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        placeholder="Nama atau Email balasan (opsional)"
        className="w-full h-8 px-2.5 rounded-lg bg-white border border-zinc-200 text-[11px] text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-emerald-500"
      />

      <textarea
        rows={3}
        value={detail}
        onChange={(e) => {
          setDetail(e.target.value);
          setErr(null);
        }}
        placeholder={
          category === 'saran'
            ? 'Tuliskan ide fitur atau peningkatan yang kamu harapkan...'
            : category === 'kritik'
            ? 'Bagian mana yang menurutmu perlu diperbaiki atau disempurnakan?'
            : 'Jelaskan kendala atau keluhan yang kamu alami secara detail...'
        }
        className="w-full p-2.5 rounded-lg bg-white border border-zinc-200 text-[11px] text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-emerald-500 resize-none"
      />

      <label className="flex items-center gap-1.5 text-[10px] text-zinc-500 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={includeRoute}
          onChange={(e) => setIncludeRoute(e.target.checked)}
          className="rounded border-zinc-300 text-emerald-600 focus:ring-emerald-500"
        />
        <span>Sertakan konteks halaman ({pathname})</span>
      </label>

      {err && (
        <p className="text-[10px] text-rose-600 bg-rose-50 border border-rose-200 rounded-md px-2 py-1">
          {err}
        </p>
      )}

      <button
        type="submit"
        className="w-full h-8 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
      >
        <Send className="w-3 h-3" />
        <span>Kirim {category.charAt(0).toUpperCase() + category.slice(1)}</span>
      </button>
    </form>
  );
}

export default function SupportWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const [messages, setMessages] = useState<BotMessage[]>(() => [
    {
      id: 'welcome',
      role: 'bot',
      title: 'Halo! Saya Asisten CS SnippetHub',
      body: 'Senang bisa membantu kamu hari ini. Pilih topik bantuan di bawah, tanyakan kendala apa pun, atau ketik "saran / kritik / keluhan" jika ingin mengisi formulir masukan resmi.',
      tip: 'Tersedia 24/7 untuk panduan lengkap, solusi error, dan formulir masukan pengguna.',
      time: 'Online',
    },
  ]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  if (pathname === '/login') return null;
  const isSandbox = pathname === '/sandbox';

  const handleFormSubmitted = (summary: NonNullable<BotMessage['ticketSummary']>) => {
    const label = summary.category.charAt(0).toUpperCase() + summary.category.slice(1);
    setMessages((prev) => [
      ...prev,
      {
        id: 'ack-' + Date.now(),
        role: 'bot',
        title: label + ' Kamu Sudah Kami Terima!',
        body: 'Terima kasih banyak atas kontribusimu untuk membuat SnippetHub lebih baik. Berikut ringkasan laporan yang telah tercatat di sistem kami:',
        ticketSummary: summary,
        tip: 'Simpan nomor tiket ' + summary.ticketId + ' sebagai referensi tindak lanjut.',
        time: nowTime(),
      },
    ]);
  };

  const handleSelectTopic = (topic: QuickTopic) => {
    const userMsg: BotMessage = {
      id: 'u-' + Date.now(),
      role: 'user',
      body: topic.question,
      time: nowTime(),
    };
    const botMsg: BotMessage = {
      id: 'b-' + (Date.now() + 1),
      role: 'bot',
      title: topic.title,
      body: topic.body,
      steps: topic.steps,
      tip: topic.tip,
      showForm: topic.openForm,
      defaultCategory: 'saran',
      time: nowTime(),
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
  };

  const handleAskBot = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || typing) return;

    setInput('');
    setMessages((prev) => [
      ...prev,
      { id: 'u-' + Date.now(), role: 'user', body: text, time: nowTime() },
    ]);

    const feedbackIntent = detectFeedbackIntent(text);
    if (feedbackIntent) {
      const label = feedbackIntent.charAt(0).toUpperCase() + feedbackIntent.slice(1);
      setMessages((prev) => [
        ...prev,
        {
          id: 'form-' + Date.now(),
          role: 'bot',
          title: 'Formulir ' + label + ' Pengguna',
          body: 'Tentu! Saya siapkan formulir ' + feedbackIntent + ' langsung di bawah ini. Silakan isi dan kirim kapan saja:',
          showForm: true,
          defaultCategory: feedbackIntent,
          tip: 'Kamu bisa mengganti kategori antara Saran, Kritik, atau Keluhan sebelum mengirim.',
          time: nowTime(),
        },
      ]);
      return;
    }

    setTyping(true);

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'cs_support',
          language: 'SnippetHub Docs',
          prompt: text,
          code: 'Halaman aktif pengguna: ' + pathname,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data?.reply && !data.reply.startsWith('Asisten ')) {
          setMessages((prev) => [
            ...prev,
            {
              id: 'b-' + Date.now(),
              role: 'bot',
              title: 'Jawaban CS Assistant',
              body: data.reply,
              time: nowTime(),
            },
          ]);
          setTyping(false);
          return;
        }
      }
    } catch {
      // fallback ke knowledge base detail lokal
    }

    const fallback = buildLocalCsAnswer(text);
    setMessages((prev) => [
      ...prev,
      {
        id: 'b-' + Date.now(),
        role: 'bot',
        ...fallback,
        time: nowTime(),
      },
    ]);
    setTyping(false);
  };

  const handleReset = () => {
    setMessages([
      {
        id: 'welcome-' + Date.now(),
        role: 'bot',
        title: 'Halo! Saya Asisten CS SnippetHub',
        body: 'Percakapan telah dimulai ulang. Silakan pilih topik cepat, tanyakan panduan, atau buka formulir Saran, Kritik & Keluhan.',
        tip: 'Tersedia 24/7 untuk panduan lengkap, solusi error, dan formulir masukan pengguna.',
        time: nowTime(),
      },
    ]);
  };

  return (
    <div
      className={
        isSandbox
          ? 'fixed bottom-5 left-5 z-50 flex flex-col items-start gap-3'
          : 'fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3'
      }
    >
      {open && (
        <div className="w-[360px] sm:w-[400px] max-h-[82vh] rounded-2xl bg-white border border-zinc-200 shadow-2xl flex flex-col overflow-hidden text-zinc-900">
          {/* Header */}
          <div className="shrink-0 px-4 py-3.5 bg-[#0F172A] text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center relative">
                <MascotAvatarFace size={40} className="ring-1 ring-emerald-400/40" />
                <span className="w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-[#0F172A] absolute -bottom-0.5 -right-0.5" />
              </div>
              <div>
                <p className="text-xs font-semibold leading-tight flex items-center gap-1.5">
                  SnippetHub CS Bot
                  <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[9px]">
                    24/7
                  </span>
                </p>
                <p className="text-[11px] text-slate-400">Panduan lengkap, saran &amp; keluhan</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Mulai ulang percakapan"
                aria-label="Mulai ulang percakapan"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup CS Bot"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Chat Body */}
          <div
            ref={scrollRef}
            className="flex-1 p-3.5 overflow-y-auto space-y-3 bg-[#FAFAFA] min-h-[290px] max-h-[430px]"
          >
            {messages.map((msg) =>
              msg.role === 'user' ? (
                <div key={msg.id} className="flex flex-col items-end gap-1">
                  <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-zinc-900 text-white px-3.5 py-2.5 text-xs leading-relaxed shadow-2xs">
                    {msg.body}
                  </div>
                  <span className="text-[10px] text-zinc-400 px-1">{msg.time}</span>
                </div>
              ) : (
                <div key={msg.id} className="flex flex-col items-start gap-1">
                  <div className="w-full rounded-2xl rounded-bl-sm bg-white border border-zinc-200 p-3.5 text-xs leading-relaxed shadow-2xs space-y-2.5">
                    {msg.title && (
                      <div className="flex items-center gap-1.5 text-zinc-950 font-semibold border-b border-zinc-100 pb-2">
                        <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{msg.title}</span>
                      </div>
                    )}
                    <p className="text-zinc-600 whitespace-pre-wrap">{msg.body}</p>
                    {msg.steps && msg.steps.length > 0 && (
                      <ul className="space-y-1.5 bg-zinc-50 border border-zinc-200/80 rounded-xl p-2.5 text-[11px] text-zinc-700">
                        {msg.steps.map((s, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {s}
                          </li>
                        ))}
                      </ul>
                    )}
                    {msg.showForm && (
                      <InlineFeedbackForm
                        defaultCategory={msg.defaultCategory || 'saran'}
                        pathname={pathname}
                        onSubmitted={handleFormSubmitted}
                      />
                    )}
                    {msg.ticketSummary && (
                      <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-2.5 text-[11px] text-zinc-700 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-zinc-900">Nomor Tiket</span>
                          <span className="font-mono font-bold text-emerald-700">{msg.ticketSummary.ticketId}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-zinc-500">Kategori</span>
                          <span className="capitalize font-medium">{msg.ticketSummary.category}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-zinc-500">Pengirim</span>
                          <span>{msg.ticketSummary.contact}</span>
                        </div>
                        {msg.ticketSummary.route && (
                          <div className="flex items-center justify-between">
                            <span className="text-zinc-500">Halaman</span>
                            <span className="font-mono text-[10px]">{msg.ticketSummary.route}</span>
                          </div>
                        )}
                        <p className="pt-1 border-t border-zinc-200/80 text-zinc-600 italic">
                          &ldquo;{msg.ticketSummary.message}&rdquo;
                        </p>
                      </div>
                    )}
                    {msg.tip && (
                      <div className="rounded-lg bg-emerald-50/80 border border-emerald-200/80 px-2.5 py-2 text-[11px] text-emerald-900">
                        <span className="font-semibold">Tips:</span> {msg.tip}
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] text-zinc-400 px-1">CS Bot ? {msg.time}</span>
                </div>
              )
            )}

            {typing && (
              <div className="inline-flex items-center gap-2 rounded-2xl bg-white border border-zinc-200 px-3.5 py-2 text-xs text-zinc-500 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>CS Bot sedang menyiapkan panduan...</span>
              </div>
            )}
          </div>

          {/* Quick Topic Chips */}
          <div className="shrink-0 px-3 py-2 bg-white border-t border-zinc-100 flex items-center gap-1.5 overflow-x-auto">
            {QUICK_TOPICS.map((t, i) => {
              const Icon =
                i === 0
                  ? MessageSquarePlus
                  : i === 1
                  ? BookOpen
                  : i === 2
                  ? Terminal
                  : i === 3
                  ? Wrench
                  : ShieldCheck;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleSelectTopic(t)}
                  className="shrink-0 h-7 px-2.5 rounded-full bg-zinc-50 hover:bg-emerald-50 border border-zinc-200 hover:border-emerald-300 text-[11px] font-medium text-zinc-700 hover:text-emerald-800 inline-flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Icon className="w-3 h-3 text-emerald-600" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          {/* Input Box */}
          <form
            onSubmit={handleAskBot}
            className="shrink-0 p-2.5 bg-white border-t border-zinc-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tanya panduan atau ketik saran / kritik / keluhan..."
              className="flex-1 h-9 px-3 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-emerald-500 transition"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              aria-label="Kirim pertanyaan ke CS Bot"
              className="h-9 w-9 rounded-xl bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 text-white inline-flex items-center justify-center transition cursor-pointer shrink-0 shrink-0 whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Circular Icon-Only Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Tutup Customer Support' : 'Buka Customer Support'}
        title="Customer Support"
        className="relative w-12 h-12 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white shadow-lg border border-zinc-700/80 flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
      >
        {open ? (
          <X className="w-5 h-5 text-white" />
        ) : (
          <MascotAvatarFace size={40} className="ring-1 ring-emerald-400/40" />
        )}
        {!open && (
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-zinc-900 absolute -top-0.5 -right-0.5" />
        )}
      </button>
    </div>
  );
}
