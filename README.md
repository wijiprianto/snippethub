# SnippetHub v2.1

> **Multi-Language Code Vault, Live Execution Sandbox, & Interactive System Visualizer**

SnippetHub adalah platform manajemen *code snippet* dan dokumentasi arsitektur sistem interaktif berbasis web dengan antarmuka **Bento / SaaS** yang bersih dan responsif.

---

## Fitur Utama

### 1. Core Workspace
- **Code Vault (`/dashboard`)**: Katalog snippet multi-bahasa dengan pencarian instan, filter kategori, dan pratinjau cepat.
- **Free Sandbox (`/sandbox`)**: Editor kode bebas untuk eksperimen langsung dan pratinjau diagram Mermaid secara *real-time*.
- **Workspace (`/workspace/[slug]`)**: Area kerja terstruktur untuk meninjau, menyalin, dan memodifikasi komponen maupun fungsi spesifik.
- **Playground (`/playground`)**: Lingkungan uji coba interaktif lintas bahasa pemrograman.

### 2. Interactive Architecture Modules
- **Algorithm Trace & Flowchart (`/algorithm/[slug]`)**: Visualisasi eksekusi langkah-demi-langkah (*step-by-step trace*) beserta *flowchart* Mermaid interaktif.
- **Full-Stack Chain (`/chain/[slug]`)**: Pemetaan alur komunikasi end-to-end antara Frontend, API/Backend, dan Database.
- **Database ERD & DBML (`/database/[slug]`)**: Editor skema DBML dengan sinkronisasi langsung ke kanvas ERD interaktif (tarik-sambung relasi antar kolom dan hapus relasi 1-klik).
- **Export Hub (`/export/[slug]`)**: Pusat pengemasan dan unduhan arsip proyek siap pakai (`.ZIP`).

### 3. Navigasi & Utilitas
- **Command Palette (`Ctrl + K`)**: Pencarian dan navigasi cepat ke seluruh halaman maupun snippet dari mana saja.
- **Help Center (`/help`) & Onboarding (`/onboarding`)**: Panduan penggunaan sintaks DBML, Mermaid, dan pintasan keyboard.

---

## Tech Stack

| Lapisan | Teknologi |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router & Turbopack) |
| **Bahasa** | TypeScript, React |
| **Styling & Ikon** | Tailwind CSS, Lucide Icons |
| **Diagram & ERD Engine** | `@xyflow/react` (React Flow), `mermaid` |
| **Backend & Database *(Planned)*** | Supabase (PostgreSQL, Auth, Row Level Security) |

---

## Struktur Direktori

```text
snippethub/
??? src/
?   ??? app/
?   ?   ??? algorithm/[slug]/     # Visualisasi trace & flowchart algoritma
?   ?   ??? chain/[slug]/         # Diagram alur arsitektur full-stack
?   ?   ??? dashboard/            # Code Vault utama
?   ?   ??? database/[slug]/      # Editor DBML & kanvas ERD interaktif
?   ?   ??? export/[slug]/        # Export Hub (.ZIP)
?   ?   ??? help/                 # Pusat bantuan & dokumentasi
?   ?   ??? login/                # Halaman autentikasi
?   ?   ??? onboarding/           # Panduan awal pengguna
?   ?   ??? playground/           # Lingkungan uji coba kode
?   ?   ??? sandbox/              # Editor bebas & live Mermaid preview
?   ?   ??? workspace/[slug]/     # Tampilan detail workspace snippet
?   ??? components/
?       ??? layout/               # TopNavbar, Footer, CommandPalette
?       ??? renderers/            # ErdCanvasRenderer, MermaidRenderer
??? public/                       # Aset statis
??? README.md
```

---

## Menjalankan Proyek Secara Lokal

1. **Instal dependensi:**
   ```bash
   npm install
   ```

2. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```
   Buka `http://localhost:3000` di browser.

3. **Uji kompilasi produksi:**
   ```bash
   npm run build
   ```

---

## Roadmap Pengembangan Selanjutnya

- [ ] **Supabase Database Schema**: Tabel `profiles`, `snippets`, dan `diagrams` beserta kebijakan *Row Level Security* (RLS).
- [ ] **Autentikasi Pengguna**: Integrasi login email & OAuth via `@supabase/ssr`.
- [ ] **Server Actions & Persistence**: Penyimpanan permanen untuk perubahan kode, skema DBML, dan diagram Mermaid per akun.
- [ ] **Dynamic ZIP Bundler**: Pembuatan paket proyek otomatis dari server pada modul Export Hub.

---

Dikembangkan oleh **Wiji Prianto**.
