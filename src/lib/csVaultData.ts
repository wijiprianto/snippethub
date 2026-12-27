export type StudioMode = 'ui_preview' | 'terminal_run' | 'diagram_mermaid' | 'diagram_erd';
export type QuizLevel = 'Pemula' | 'Menengah' | 'Mahir';

export type CareerTrack =
  | 'Web Development'
  | 'Mobile App Dev'
  | 'Cyber Security'
  | 'Backend & Cloud'
  | 'Logic & Algorithms'
  | 'Database & System';

export interface QuizQuestion {
  id: string;
  track: CareerTrack;
  language: string;
  level: QuizLevel;
  points: number;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  simpleExplanation: string;
}

export interface CsModuleItem {
  id: string;
  slug: string;
  track: CareerTrack;
  domain: string;
  title: string;
  summary: string;
  explanation: string;
  keyTakeaways: string[];
  language: string;
  cli: string;
  mode: StudioMode;
  stackInfo: string;
  tags: string[];
  code: string;
  annotations: Record<number, string>;
  isCustom?: boolean;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // WEB DEVELOPMENT
  {
    id: 'Q-WEB-01',
    track: 'Web Development',
    language: 'HTML/CSS',
    level: 'Pemula',
    points: 10,
    question: 'Elemen semantik HTML5 manakah yang paling tepat untuk membungkus satu kartu konten mandiri seperti kartu produk atau berita?',
    options: ['<section>', '<article>', '<aside>', '<nav>'],
    correctIndex: 1,
    simpleExplanation: 'Elemen <article> merepresentasikan komposisi mandiri yang dapat didistribusikan atau digunakan ulang secara independen.',
  },
  {
    id: 'Q-WEB-02',
    track: 'Web Development',
    language: 'TypeScript',
    level: 'Menengah',
    points: 20,
    question: 'Apa tujuan utama penerapan teknik Debounce pada komponen pencarian waktu nyata (Live Search)?',
    options: [
      'Menghapus seluruh riwayat pencarian lokal pada peramban',
      'Menunda pengiriman permintaan API hingga pengguna berhenti mengetik dalam jeda waktu tertentu',
      'Mengenkripsi parameter pencarian menggunakan algoritma SHA-256',
      'Mempercepat transisi animasi antarmuka pengguna',
    ],
    correctIndex: 1,
    simpleExplanation: 'Debounce mengatur ulang pewaktu setiap kali masukan baru diterima, sehingga permintaan ke server hanya dikirim satu kali setelah pengguna selesai mengetik.',
  },
  {
    id: 'Q-WEB-03',
    track: 'Web Development',
    language: 'JavaScript',
    level: 'Mahir',
    points: 30,
    question: 'Apa perbedaan utama antara `Promise.allSettled()` dan `Promise.all()` pada JavaScript saat mengagregasi banyak layanan API?',
    options: [
      'Promise.allSettled hanya dapat menerima maksimal dua Promise',
      'Promise.allSettled menunggu seluruh Promise selesai tanpa langsung gagal apabila salah satu berstatus rejected',
      'Promise.all berjalan secara sinkron sedangkan Promise.allSettled asinkron',
      'Tidak ada perbedaan perilaku di antara keduanya',
    ],
    correctIndex: 1,
    simpleExplanation: 'Promise.allSettled mengembalikan ringkasan status (fulfilled atau rejected) untuk setiap janji yang diberikan tanpa membatalkan proses secara keseluruhan.',
  },

  // MOBILE APP DEV
  {
    id: 'Q-MOB-01',
    track: 'Mobile App Dev',
    language: 'Dart',
    level: 'Pemula',
    points: 10,
    question: 'Mengapa metode `close()` wajib dipanggil pada `StreamController` ketika halaman atau komponen Flutter dihapus?',
    options: [
      'Untuk memperbesar ukuran font antarmuka',
      'Untuk membebaskan sumber daya dan mencegah kebocoran memori (memory leak)',
      'Untuk menghapus data dari penyimpanan lokal perangkat',
      'Untuk mengkompilasi ulang kode Dart menjadi JavaScript',
    ],
    correctIndex: 1,
    simpleExplanation: 'StreamController yang tidak ditutup tetap menyimpan referensi pendengar di memori sehingga berpotensi menyebabkan kebocoran memori.',
  },
  {
    id: 'Q-MOB-02',
    track: 'Mobile App Dev',
    language: 'Kotlin',
    level: 'Menengah',
    points: 20,
    question: 'Apa keunggulan utama penggunaan `sealed class` dalam menangani status respons jaringan pada Android MVVM?',
    options: [
      'Mengizinkan pewarisan kelas tanpa batas dari luar berkas',
      'Memastikan kompilator memeriksa seluruh kemungkinan cabang status (Sukses/Gagal) secara eksplisit',
      'Menonaktifkan pemeriksaan null-safety pada Kotlin',
      'Mengubah permintaan HTTP menjadi koneksi WebSocket otomatis',
    ],
    correctIndex: 1,
    simpleExplanation: 'Sealed class membatasi hierarki turunan pada tipe yang telah ditentukan sehingga ekspresi when wajib menangani semua kemungkinan status.',
  },
  {
    id: 'Q-MOB-03',
    track: 'Mobile App Dev',
    language: 'Swift',
    level: 'Mahir',
    points: 30,
    question: 'Bagaimana mekanisme `actor` pada Swift melindungi properti internal saat diakses dari banyak tugas konkuren?',
    options: [
      'Dengan menyalin seluruh aplikasi ke dalam thread terpisah',
      'Dengan mengisolasi akses status sehingga hanya satu tugas asinkron yang dapat memodifikasi data pada satu waktu',
      'Dengan menghentikan seluruh proses latar belakang iOS',
      'Dengan menyimpan variabel ke dalam berkas XML sementara',
    ],
    correctIndex: 1,
    simpleExplanation: 'Swift Actor menjamin serialisasi akses terhadap properti internalnya sehingga mencegah terjadinya data race.',
  },

  // CYBER SECURITY
  {
    id: 'Q-SEC-01',
    track: 'Cyber Security',
    language: 'Python',
    level: 'Pemula',
    points: 10,
    question: 'Mengapa pengaturan `settimeout()` penting saat melakukan audit port jaringan menggunakan modul `socket` Python?',
    options: [
      'Agar alamat IP target berubah secara acak',
      'Agar skrip tidak tertahan tanpa batas ketika paket koneksi diblokir oleh firewall',
      'Untuk mengenkripsi lalu lintas TCP menjadi HTTPS',
      'Untuk menambah jumlah port yang dipindai menjadi 65.535 secara otomatis',
    ],
    correctIndex: 1,
    simpleExplanation: 'Firewall sering menjatuhkan paket (DROP) tanpa mengirim balasan; batas waktu mencegah program menunggu selamanya.',
  },
  {
    id: 'Q-SEC-02',
    track: 'Cyber Security',
    language: 'Go',
    level: 'Menengah',
    points: 20,
    question: 'Mengapa verifikasi tanda tangan digital HMAC wajib menggunakan fungsi perbandingan constant-time seperti `hmac.Equal()`?',
    options: [
      'Untuk mengurangi ukuran berkas biner hasil kompilasi',
      'Karena operator perbandingan standar tidak mendukung tipe byte',
      'Untuk mencegah serangan Timing Attack dengan menjaga durasi perbandingan tetap konstan',
      'Untuk mengonversi karakter huruf kecil menjadi huruf kapital secara otomatis',
    ],
    correctIndex: 2,
    simpleExplanation: 'Perbandingan standar berhenti pada perbedaan karakter pertama; selisih waktu eksekusi tersebut dapat dimanfaatkan penyerang untuk menebak nilai hash.',
  },
  {
    id: 'Q-SEC-03',
    track: 'Cyber Security',
    language: 'Bash',
    level: 'Mahir',
    points: 30,
    question: 'Apa fungsi kombinasi perintah `sort | uniq -c | sort -nr` dalam analisis log autentikasi SSH di Linux?',
    options: [
      'Menghapus seluruh baris log yang berisi alamat IP publik',
      'Mengelompokkan entri identik, menghitung frekuensinya, lalu mengurutkannya dari jumlah terbanyak',
      'Mengenkripsi berkas log menggunakan algoritma RSA',
      'Memblokir alamat IP secara otomatis pada iptables',
    ],
    correctIndex: 1,
    simpleExplanation: 'Pipeline tersebut menyusun alamat IP berdasarkan frekuensi percobaan gagal tertinggi guna mendeteksi pola serangan brute-force.',
  },

  // BACKEND & CLOUD
  {
    id: 'Q-BE-01',
    track: 'Backend & Cloud',
    language: 'PHP',
    level: 'Pemula',
    points: 10,
    question: 'Apa dampak deklarasi `declare(strict_types=1);` pada berkas sumber PHP 8?',
    options: [
      'Menonaktifkan seluruh pesan kesalahan sintaks',
      'Mewajibkan tipe data argumen dan nilai kembalian sesuai persis dengan deklarasi tanpa konversi implisit',
      'Mempercepat koneksi ke server Redis secara otomatis',
      'Mengubah seluruh variabel menjadi konstanta global',
    ],
    correctIndex: 1,
    simpleExplanation: 'Strict typing mencegah PHP melakukan pemaksaan tipe data otomatis yang dapat memicu celah logika pada perhitungan.',
  },
  {
    id: 'Q-BE-02',
    track: 'Backend & Cloud',
    language: 'Rust',
    level: 'Menengah',
    points: 20,
    question: 'Apa tujuan utama algoritma Token Bucket pada lapisan API Gateway?',
    options: [
      'Mengompresi gambar sebelum dikirim ke klien',
      'Membatasi laju permintaan klien dalam rentang waktu tertentu untuk melindungi ketersediaan server',
      'Menyimpan kata sandi pengguna dalam bentuk teks biasa',
      'Menghapus indeks tabel basis data secara berkala',
    ],
    correctIndex: 1,
    simpleExplanation: 'Token Bucket mengendalikan jumlah permintaan yang diizinkan per klien guna mencegah lonjakan trafik berlebih.',
  },
  {
    id: 'Q-BE-03',
    track: 'Backend & Cloud',
    language: 'Mermaid',
    level: 'Mahir',
    points: 30,
    question: 'Pada pola arsitektur Redis Cache-Aside, langkah apa yang dilakukan layanan backend saat terjadi Cache Miss?',
    options: [
      'Langsung mengembalikan galat 404 Not Found ke klien',
      'Mengambil data dari basis data utama, menyimpannya ke Redis dengan TTL, lalu mengirimkannya ke klien',
      'Menghapus seluruh isi memori Redis dan memulai ulang server',
      'Mengalihkan pengguna ke halaman pemeliharaan sistem',
    ],
    correctIndex: 1,
    simpleExplanation: 'Saat data belum ada di cache (Cache Miss), backend mengambilnya dari database dan mengisi cache agar permintaan berikutnya menjadi Cache Hit.',
  },

  // LOGIC & ALGORITHMS
  {
    id: 'Q-ALG-01',
    track: 'Logic & Algorithms',
    language: 'Go',
    level: 'Pemula',
    points: 10,
    question: 'Apabila variabel n bernilai 4500, berapa kali perulangan `for n != 0 { n = n / 10 }` dieksekusi hingga berhenti?',
    codeSnippet: `n := 4500\njumlah := 0\nfor n != 0 {\n    n = n / 10\n    jumlah++\n}`,
    options: ['3 kali', '4 kali', '5 kali', 'Perulangan tidak berhenti'],
    correctIndex: 1,
    simpleExplanation: 'Setiap iterasi melakukan pembagian bilangan bulat dengan 10: 4500 → 450 (1) → 45 (2) → 4 (3) → 0 (4). Perulangan berhenti tepat setelah 4 iterasi.',
  },
  {
    id: 'Q-ALG-02',
    track: 'Logic & Algorithms',
    language: 'Java',
    level: 'Menengah',
    points: 20,
    question: 'Berapakah kompleksitas waktu pencarian pada algoritma Binary Search untuk larik terurut berukuran n?',
    options: ['O(n²)', 'O(n)', 'O(log n)', 'O(1)'],
    correctIndex: 2,
    simpleExplanation: 'Binary Search membagi ruang pencarian menjadi dua bagian sama besar pada setiap langkah perbandingan, sehingga kompleksitasnya adalah O(log n).',
  },
  {
    id: 'Q-ALG-03',
    track: 'Logic & Algorithms',
    language: 'C++',
    level: 'Mahir',
    points: 30,
    question: 'Urutan penelusuran simpul manakah pada Binary Search Tree yang menghasilkan seluruh nilai elemen dalam urutan menaik?',
    options: [
      'Preorder (Akar → Kiri → Kanan)',
      'Inorder (Kiri → Akar → Kanan)',
      'Postorder (Kiri → Kanan → Akar)',
      'Level-order (Kanan → Kiri)',
    ],
    correctIndex: 1,
    simpleExplanation: 'Penelusuran Inorder mengunjungi sub-pohon kiri (nilai lebih kecil), simpul akar, lalu sub-pohon kanan (nilai lebih besar) sehingga menghasilkan urutan menaik.',
  },

  // DATABASE & SYSTEM
  {
    id: 'Q-DB-01',
    track: 'Database & System',
    language: 'DBML',
    level: 'Pemula',
    points: 10,
    question: 'Apa fungsi utama batasan Foreign Key dalam perancangan basis data relasional?',
    options: [
      'Mengurutkan baris data berdasarkan abjad secara otomatis',
      'Menjaga integritas referensial dengan menghubungkan kolom antar tabel secara valid',
      'Menyembunyikan kolom sensitif dari hak akses administrator',
      'Mengonversi skema tabel menjadi berkas gambar',
    ],
    correctIndex: 1,
    simpleExplanation: 'Foreign Key memastikan setiap nilai referensi pada tabel anak merujuk pada kunci utama (Primary Key) yang valid di tabel induk.',
  },
  {
    id: 'Q-DB-02',
    track: 'Database & System',
    language: 'DBML',
    level: 'Menengah',
    points: 20,
    question: 'Mengapa setiap tabel pada arsitektur SaaS Multi-Tenant menyertakan kolom `org_id` yang merujuk pada tabel `organizations`?',
    options: [
      'Untuk memperbesar kapasitas penyimpanan kolom teks',
      'Untuk mengisolasi data antar organisasi sehingga setiap penyewa hanya mengakses datanya sendiri',
      'Untuk menggantikan fungsi Primary Key pada setiap tabel',
      'Untuk menghapus kebutuhan indeks pada kueri pencarian',
    ],
    correctIndex: 1,
    simpleExplanation: 'Kolom org_id menjadi kunci pemisah logis (tenant isolation) guna mencegah kebocoran data lintas organisasi.',
  },
  {
    id: 'Q-DB-03',
    track: 'Database & System',
    language: 'DBML',
    level: 'Mahir',
    points: 30,
    question: 'Mengapa kredensial rahasia seperti `api_keys` disimpan dalam bentuk nilai hash (`hash_kunci`) di basis data alih-alih teks asli?',
    options: [
      'Agar panjang karakter kunci selalu sama dengan 8 karakter',
      'Agar nilai kunci asli tetap terlindungi meskipun terjadi kebocoran akses baca pada basis data',
      'Agar kunci API dapat dipulihkan kembali ke teks asli oleh administrator',
      'Untuk mempercepat proses pencadangan berkas CSV',
    ],
    correctIndex: 1,
    simpleExplanation: 'Fungsi hash bersifat satu arah sehingga nilai kunci asli tidak dapat direkonstruksi dari salinan basis data.',
  },
];

export const INITIAL_CS_MODULES: CsModuleItem[] = [
  {
    "id": "WEB-01",
    "slug": "html5-tailwind-telemetry-card",
    "track": "Web Development",
    "domain": "Antarmuka Pengguna & Tata Letak Responsif",
    "title": "Komponen Kartu Telemetri Responsif (HTML5 + Tailwind)",
    "summary": "Penyusunan antarmuka pemantauan status server secara responsif menggunakan elemen semantik HTML5 dan CSS Grid.",
    "explanation": "Penerapan elemen semantik seperti <article>, <header>, dan <section> meningkatkan aksesibilitas serta keterbacaan struktur dokumen. Dengan kelas utilitas Tailwind CSS seperti grid-cols-3, komponen secara otomatis menyesuaikan proporsi pada berbagai ukuran layar perangkat.",
    "keyTakeaways": [
      "Gunakan elemen semantik HTML5 untuk struktur dokumen yang terstandar.",
      "Kelas grid-cols-3 membagi kolom metrik sistem secara proporsional.",
      "Uji kompatibilitas tampilan melalui mode pratinjau Mobile, Tablet, dan Desktop."
    ],
    "language": "html",
    "cli": "npx tailwindcss -i ./src/input.css -o ./dist/output.css",
    "mode": "ui_preview",
    "stackInfo": "HTML5 Semantik • Tailwind CSS • Responsive UI",
    "tags": [
      "HTML5",
      "Tailwind CSS",
      "Frontend",
      "UI/UX"
    ],
    "code": "<article class=\"max-w-xl mx-auto bg-zinc-900 border-2 border-white p-4 shadow-[4px_4px_0px_0px_#a3e635] space-y-4\">\n  <header class=\"flex flex-wrap items-center justify-between gap-2 border-b-2 border-zinc-800 pb-3\">\n    <hgroup>\n      <span class=\"bg-[#a3e635] text-black font-mono text-[10px] font-black px-2 py-0.5\">SERVER_AKTIF</span>\n      <h3 class=\"font-mono text-sm sm:text-base font-black text-white mt-1\">GATEWAY_UTAMA_01</h3>\n    </hgroup>\n    <button class=\"bg-[#22d3ee] text-black font-mono text-[11px] font-black px-3 py-1.5 border border-white\">\n      PERIKSA_STATUS\n    </button>\n  </header>\n  <section class=\"grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-center\">\n    <article class=\"bg-black border border-zinc-700 p-2\">\n      <p class=\"text-[10px] text-zinc-400\">BEBAN_CPU</p>\n      <p class=\"text-sm font-black text-[#a3e635]\">18.4%</p>\n    </article>\n    <article class=\"bg-black border border-zinc-700 p-2\">\n      <p class=\"text-[10px] text-zinc-400\">LATENSI</p>\n      <p class=\"text-sm font-black text-[#22d3ee]\">11 ms</p>\n    </article>\n    <article class=\"bg-black border border-zinc-700 p-2\">\n      <p class=\"text-[10px] text-zinc-400\">KETERSEDIAAN</p>\n      <p class=\"text-sm font-black text-[#facc15]\">99.99%</p>\n    </article>\n  </section>\n</article>",
    "annotations": {
      "1": "Elemen semantik <article> merepresentasikan kartu komponen mandiri.",
      "11": "Tata letak grid 3 kolom membagi metrik kinerja secara simetris."
    }
  },
  {
    "id": "WEB-02",
    "slug": "typescript-debounce-api",
    "track": "Web Development",
    "domain": "TypeScript & Optimasi Kinerja Aplikasi Web",
    "title": "Implementasi Debounce untuk Efisiensi Permintaan API (TypeScript)",
    "summary": "Teknik pengendalian frekuensi eksekusi fungsi pencarian dengan menunda pengiriman permintaan hingga masukan pengguna selesai.",
    "explanation": "Pada fitur pencarian waktu nyata (live search), pengiriman permintaan pada setiap ketukan tombol membebani server secara signifikan. Pola Debounce mengatur ulang pewaktu (timer) setiap kali masukan baru diterima, sehingga permintaan API hanya dieksekusi satu kali setelah jeda waktu tertentu.",
    "keyTakeaways": [
      "Menekan jumlah permintaan jaringan yang tidak diperlukan pada fitur pencarian.",
      "Fungsi clearTimeout membatalkan penjadwalan eksekusi sebelumnya secara otomatis.",
      "Tipe generik <T> mempertahankan keamanan tipe data parameter pada TypeScript."
    ],
    "language": "typescript",
    "cli": "npx tsx debounce_util.ts",
    "mode": "terminal_run",
    "stackInfo": "TypeScript 5 • Performance Optimization",
    "tags": [
      "TypeScript",
      "Web Dev",
      "API Optimization"
    ],
    "code": "function debounce<T extends (...args: unknown[]) => void>(fn: T, delayMs: number) {\n  let timer: ReturnType<typeof setTimeout>;\n  return (...args: Parameters<T>) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delayMs);\n  };\n}\n\nconst cariKatalog = debounce((kataKunci: string) => {\n  console.log(`[PERMINTAAN_API] Mengambil data untuk: \"${kataKunci}\"`);\n}, 300);\n\ncariKatalog(\"la\");\ncariKatalog(\"lapt\");\ncariKatalog(\"laptop workstation\");",
    "annotations": {
      "4": "Membatalkan pewaktu sebelumnya apabila masukan baru diterima sebelum 300 ms.",
      "5": "Menjadwalkan eksekusi fungsi setelah jeda waktu yang ditentukan berakhir."
    }
  },
  {
    "id": "WEB-03",
    "slug": "javascript-promise-allsettled",
    "track": "Web Development",
    "domain": "JavaScript Asinkron & Ketahanan Integrasi API",
    "title": "Agregasi Banyak Layanan Paralel dengan Promise.allSettled (JavaScript)",
    "summary": "Mengambil data dari beberapa layanan mikro secara bersamaan tanpa menggagalkan seluruh halaman jika salah satu layanan bermasalah.",
    "explanation": "Berbeda dengan Promise.all yang langsung gagal total apabila satu permintaan error, metode Promise.allSettled menunggu seluruh permintaan selesai dan melaporkan status masing-masing (fulfilled atau rejected). Pola ini menjaga ketersediaan antarmuka dasbor tetap stabil.",
    "keyTakeaways": [
      "Meningkatkan ketahanan aplikasi saat mengintegrasikan beberapa endpoint eksternal.",
      "Memungkinkan tampilan tetap memuat bagian yang berhasil sementara bagian gagal ditangani terpisah."
    ],
    "language": "javascript",
    "cli": "node aggregate_services.js",
    "mode": "terminal_run",
    "stackInfo": "JavaScript ES2024 • Async Resilience",
    "tags": [
      "JavaScript",
      "Async",
      "Microservices",
      "Web Dev"
    ],
    "code": "async function muatRingkasanDasbor() {\n  const layanan = [\n    Promise.resolve({ modul: 'Profil', status: 'Aktif' }),\n    Promise.reject(new Error('Layanan Notifikasi Timeout')),\n    Promise.resolve({ modul: 'Analitik', totalKunjungan: 1420 }),\n  ];\n\n  const hasil = await Promise.allSettled(layanan);\n  hasil.forEach((item, indeks) => {\n    if (item.status === 'fulfilled') {\n      console.log(`[SUKSES #${indeks + 1}]`, item.value);\n    } else {\n      console.log(`[FALLBACK #${indeks + 1}]`, item.reason.message);\n    }\n  });\n}\n\nmuatRingkasanDasbor();",
    "annotations": {
      "8": "Menunggu seluruh janji asinkron selesai tanpa menghentikan eksekusi pada kegagalan parsial."
    }
  },
  {
    "id": "MOB-01",
    "slug": "dart-flutter-reactive-stream",
    "track": "Mobile App Dev",
    "domain": "Pengembangan Aplikasi Lintas Platform (Flutter & Dart)",
    "title": "Manajemen Aliran Data Reaktif Menggunakan Dart Stream",
    "summary": "Penerapan StreamController untuk menyinkronkan perubahan status data secara otomatis ke antarmuka aplikasi seluler.",
    "explanation": "Dart Stream menyediakan mekanisme komunikasi asinkron berbasis peristiwa. Setiap kali data baru ditambahkan ke aliran melalui sink, seluruh komponen antarmuka yang berlangganan pada stream tersebut akan menerima pembaruan secara langsung tanpa pemuatan ulang manual.",
    "keyTakeaways": [
      "StreamController.broadcast mendukung banyak pendengar (listener) secara bersamaan.",
      "Pemanggilan metode close() wajib dilakukan untuk mencegah kebocoran memori.",
      "Menjadi fondasi utama arsitektur reaktif dan pola BLoC pada Flutter."
    ],
    "language": "dart",
    "cli": "dart run cart_stream.dart",
    "mode": "terminal_run",
    "stackInfo": "Dart 3 • Flutter Reactive Architecture",
    "tags": [
      "Dart",
      "Flutter",
      "Mobile Dev",
      "State"
    ],
    "code": "import 'dart:async';\n\nclass RepositoriItem {\n  final _daftar = <String>[];\n  final _pengendali = StreamController<List<String>>.broadcast();\n\n  Stream<List<String>> get aliran => _pengendali.stream;\n\n  void tambah(String item) {\n    _daftar.add(item);\n    _pengendali.sink.add(List.unmodifiable(_daftar));\n  }\n\n  void tutup() => _pengendali.close();\n}\n\nvoid main() async {\n  final repo = RepositoriItem();\n  repo.aliran.listen((data) {\n    print('Pembaruan Antarmuka -> Total: ${data.length} item $data');\n  });\n\n  repo.tambah('Papan Ketik Mekanikal');\n  repo.tambah('Monitor IPS 27 Inci');\n  await Future.delayed(Duration(milliseconds: 50));\n  repo.tutup();\n}",
    "annotations": {
      "5": "Broadcast stream mendistribusikan pembaruan data ke seluruh komponen terdaftar.",
      "11": "List.unmodifiable menjamin integritas data dengan mencegah modifikasi eksternal."
    }
  },
  {
    "id": "MOB-02",
    "slug": "kotlin-android-sealed-state",
    "track": "Mobile App Dev",
    "domain": "Pengembangan Native Android (Kotlin)",
    "title": "Penanganan Status Sukses dan Galat API dengan Sealed Class (Kotlin)",
    "summary": "Penerapan tipe tersegel pada Android untuk menangani seluruh kemungkinan status jaringan secara aman dan terprediksi.",
    "explanation": "Dalam pengembangan aplikasi Android modern dengan arsitektur MVVM, sealed class membatasi hierarki kelas pada status yang telah ditentukan (Sukses atau Gagal). Kompilator Kotlin memastikan setiap cabang kondisi ditangani secara menyeluruh.",
    "keyTakeaways": [
      "Mencegah pengecualian NullPointerException saat menangani respons jaringan.",
      "Ekspresi when mengevaluasi seluruh kemungkinan status secara eksplisit."
    ],
    "language": "kotlin",
    "cli": "kotlinc api_result.kt -include-runtime -d app.jar && java -jar app.jar",
    "mode": "terminal_run",
    "stackInfo": "Kotlin 2 • Android MVVM Architecture",
    "tags": [
      "Kotlin",
      "Android",
      "Mobile Dev",
      "MVVM"
    ],
    "code": "sealed class StatusApi<out T> {\n    data class Sukses<T>(val data: T) : StatusApi<T>()\n    data class Gagal(val pesan: String, val kode: Int) : StatusApi<Nothing>()\n}\n\nfun ambilProfilPengguna(idPengguna: Int): StatusApi<String> {\n    return if (idPengguna > 0) {\n        StatusApi.Sukses(\"Profil Pengguna #${idPengguna} (Terverifikasi)\")\n    } else {\n        StatusApi.Gagal(\"Parameter ID tidak valid\", 400)\n    }\n}\n\nfun main() {\n    when (val hasil = ambilProfilPengguna(104)) {\n        is StatusApi.Sukses -> println(\"TAMPILKAN_DATA: ${hasil.data}\")\n        is StatusApi.Gagal -> println(\"NOTIFIKASI_GALAT [${hasil.kode}]: ${hasil.pesan}\")\n    }\n}",
    "annotations": {
      "1": "Membatasi seluruh kemungkinan status respons pada Sukses atau Gagal."
    }
  },
  {
    "id": "MOB-03",
    "slug": "swift-ios-actor-concurrency",
    "track": "Mobile App Dev",
    "domain": "Pengembangan Native iOS (Swift)",
    "title": "Sinkronisasi Data Aman dari Race Condition dengan Swift Actor",
    "summary": "Melindungi akses data bersama pada aplikasi iOS multi-thread menggunakan model konkurensi modern Swift Actor.",
    "explanation": "Ketika beberapa proses latar belakang mengakses dan mengubah saldo atau status aplikasi secara bersamaan, dapat terjadi kondisi balapan (race condition). Tipe actor pada Swift menjamin hanya satu tugas yang dapat memodifikasi properti internal dalam satu waktu.",
    "keyTakeaways": [
      "Menghilangkan kebutuhan penguncian manual (NSLock) yang rentan terhadap deadlock.",
      "Setiap pemanggilan metode actor dari luar otomatis diawasi oleh kata kunci await."
    ],
    "language": "swift",
    "cli": "swift wallet_actor.swift",
    "mode": "terminal_run",
    "stackInfo": "Swift 6 • Structured Concurrency",
    "tags": [
      "Swift",
      "iOS",
      "Mobile Dev",
      "Concurrency"
    ],
    "code": "actor BrankasSaldo {\n    private var saldo: Int\n\n    init(saldoAwal: Int) {\n        self.saldo = saldoAwal\n    }\n\n    func tarikDana(jumlah: Int) -> Bool {\n        guard saldo >= jumlah else { return false }\n        saldo -= jumlah\n        return true\n    }\n\n    func cekSaldo() -> Int {\n        return saldo\n    }\n}\n\nlet dompet = BrankasSaldo(saldoAwal: 500000)\nlet berhasil = await dompet.tarikDana(jumlah: 150000)\nprint(\"Transaksi Berhasil:\", berhasil, \"| Sisa Saldo:\", await dompet.cekSaldo())",
    "annotations": {
      "1": "Deklarasi actor mengisolasi status internal dari akses paralel yang tidak aman."
    }
  },
  {
    "id": "SEC-01",
    "slug": "go-hmac-sha256-constant-time",
    "track": "Cyber Security",
    "domain": "Kriptografi Terapan & Keamanan API",
    "title": "Autentikasi Pesan HMAC-SHA256 dan Verifikasi Constant-Time (Go)",
    "summary": "Penandatanganan integritas muatan data menggunakan SHA-256 serta perbandingan hash yang aman dari serangan Timing Attack.",
    "explanation": "Hash-based Message Authentication Code (HMAC) memastikan bahwa pesan tidak mengalami modifikasi selama transmisi dan benar-benar berasal dari pengirim yang sah. Penggunaan fungsi hmac.Equal menjamin proses perbandingan berjalan dalam waktu konstan guna mencegah kebocoran informasi melalui analisis waktu respons.",
    "keyTakeaways": [
      "Menjamin keutuhan (integritas) dan keaslian (autentikasi) muatan webhook maupun token.",
      "Gunakan perbandingan constant-time alih-alih operator kesetaraan standar."
    ],
    "language": "go",
    "cli": "go run hmac_security.go",
    "mode": "terminal_run",
    "stackInfo": "Go • Applied Cryptography • SHA-256",
    "tags": [
      "Cyber Security",
      "Golang",
      "Cryptography"
    ],
    "code": "package main\n\nimport (\n\t\"crypto/hmac\"\n\t\"crypto/sha256\"\n\t\"encoding/hex\"\n\t\"fmt\"\n)\n\nfunc buatTandaTangan(pesan, kunciRahasia string) string {\n\th := hmac.New(sha256.New, []byte(kunciRahasia))\n\th.Write([]byte(pesan))\n\treturn hex.EncodeToString(h.Sum(nil))\n}\n\nfunc verifikasiTandaTangan(pesan, tandaTangan, kunciRahasia string) bool {\n\tekspektasi := buatTandaTangan(pesan, kunciRahasia)\n\treturn hmac.Equal([]byte(ekspektasi), []byte(tandaTangan))\n}\n\nfunc main() {\n\tkunci := \"kunci_rahasia_produksi_2026\"\n\tmuatan := \"pengguna=administrator&peran=auditor\"\n\tsegel := buatTandaTangan(muatan, kunci)\n\n\tfmt.Println(\"Tanda Tangan HMAC-SHA256 :\", segel)\n\tfmt.Println(\"Status Validasi          :\", verifikasiTandaTangan(muatan, segel, kunci))\n}",
    "annotations": {
      "11": "Menghasilkan kode autentikasi pesan menggunakan fungsi hash kriptografis SHA-256.",
      "18": "Perbandingan waktu konstan mencegah serangan side-channel Timing Attack."
    }
  },
  {
    "id": "SEC-02",
    "slug": "tcp-tls-handshake-sequence",
    "track": "Cyber Security",
    "domain": "Keamanan Jaringan & Protokol HTTPS",
    "title": "Arsitektur Koneksi Aman HTTPS (TCP 3-Way Handshake & TLS 1.3)",
    "summary": "Diagram urutan pembentukan saluran komunikasi andal TCP dan negosiasi kunci enkripsi sesi TLS 1.3.",
    "explanation": "Sebelum pertukaran data terenkripsi berlangsung melalui HTTPS, klien dan server membangun sesi transport melalui jabat tangan tiga langkah TCP (SYN, SYN-ACK, ACK), kemudian menegosiasikan kunci simetris sementara melalui protokol TLS 1.3 dalam satu putaran komunikasi (1-RTT).",
    "keyTakeaways": [
      "TCP 3-Way Handshake memastikan kesiapan kedua titik komunikasi secara sinkron.",
      "TLS 1.3 mengamankan kerahasiaan lalu lintas data dari penyadapan jaringan."
    ],
    "language": "mermaid",
    "cli": "tcpdump -i eth0 \"tcp[tcpflags] & (tcp-syn|tcp-ack) != 0\"",
    "mode": "diagram_mermaid",
    "stackInfo": "Network Security • TCP/IP • TLS 1.3",
    "tags": [
      "Cyber Security",
      "Networking",
      "HTTPS",
      "TLS"
    ],
    "code": "sequenceDiagram\n    autonumber\n    participant Klien as Peramban Klien\n    participant Server as Server HTTPS (Port 443)\n    Klien->>Server: 1. TCP SYN (Seq = 100)\n    Server-->>Klien: 2. TCP SYN-ACK (Seq = 300, Ack = 101)\n    Klien->>Server: 3. TCP ACK (Seq = 101, Ack = 301)\n    Note over Klien,Server: Koneksi TCP Terbentuk (ESTABLISHED)\n    Klien->>Server: 4. TLS 1.3 ClientHello + KeyShare\n    Server-->>Klien: 5. Sertifikat Digital + Kunci Sesi\n    Klien->>Server: 6. Permintaan HTTP/2 Terenkripsi",
    "annotations": {
      "5": "Inisiasi sesi lapisan transport dengan nomor urut awal acak.",
      "9": "Pertukaran kunci kriptografi TLS 1.3 untuk mengenkripsi muatan aplikasi."
    }
  },
  {
    "id": "SEC-03",
    "slug": "python-socket-port-audit",
    "track": "Cyber Security",
    "domain": "Audit Jaringan & Pemeriksaan Layanan",
    "title": "Pemeriksaan Status Port Layanan Jaringan (Python Socket)",
    "summary": "Utilitas audit mandiri untuk memverifikasi port layanan yang terbuka pada host guna mencegah eksposur layanan internal.",
    "explanation": "Setiap layanan jaringan mendengarkan koneksi pada nomor port tertentu. Pemindaian berkala dengan batas waktu (timeout) terukur membantu administrator memastikan port basis data atau layanan internal tidak terbuka ke jaringan publik.",
    "keyTakeaways": [
      "Mendukung proses pengerasan keamanan server (server hardening) secara berkala.",
      "Pengaturan settimeout mencegah proses tertahan saat paket diblokir oleh firewall."
    ],
    "language": "python",
    "cli": "python3 socket_audit.py",
    "mode": "terminal_run",
    "stackInfo": "Python 3 • TCP Socket Audit",
    "tags": [
      "Cyber Security",
      "Python",
      "Audit",
      "Network"
    ],
    "code": "import socket\n\ndef periksa_port(host: str, port: int, batas_waktu: float = 0.4) -> str:\n    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:\n        s.settimeout(batas_waktu)\n        hasil = s.connect_ex((host, port))\n        return \"TERBUKA (OPEN)\" if hasil == 0 else \"TERTUTUP / DIFILTER\"\n\ntarget = \"127.0.0.1\"\ndaftar_port = [22, 80, 443, 3000, 5432]\n\nfor p in daftar_port:\n    print(f\"Host {target} | Port {p:<5} -> {periksa_port(target, p)}\")",
    "annotations": {
      "5": "Membatasi waktu tunggu koneksi menjadi 0,4 detik agar pemindaian berjalan cepat."
    }
  },
  {
    "id": "SEC-04",
    "slug": "bash-log-intrusion-analyzer",
    "track": "Cyber Security",
    "domain": "Administrasi Sistem Linux & Deteksi Anomali",
    "title": "Analisis Log Percobaan Autentikasi Gagal dengan Bash Shell",
    "summary": "Skrip pemrosesan teks di lingkungan Linux untuk mengidentifikasi alamat IP yang melakukan percobaan masuk berulang.",
    "explanation": "Administrator keamanan sering memanfaatkan utilitas standar Unix seperti grep, awk, sort, dan uniq untuk mengekstrak pola serangan brute-force dari berkas log autentikasi secara cepat tanpa ketergantungan perangkat lunak tambahan.",
    "keyTakeaways": [
      "Memanfaatkan pipeline pemrosesan teks berkecepatan tinggi pada sistem operasi Linux.",
      "Menyajikan daftar alamat IP berdasarkan frekuensi kegagalan tertinggi."
    ],
    "language": "bash",
    "cli": "bash analyze_auth_log.sh",
    "mode": "terminal_run",
    "stackInfo": "Bash Shell • Linux Security Ops",
    "tags": [
      "Bash",
      "Linux",
      "Cyber Security",
      "Log Audit"
    ],
    "code": "#!/usr/bin/env bash\nset -euo pipefail\n\nLOG_SAMPEL=$(cat << 'EOF'\nFailed password for root from 192.168.1.45 port 51234 ssh2\nFailed password for admin from 10.0.0.12 port 44120 ssh2\nFailed password for root from 192.168.1.45 port 51238 ssh2\nAccepted publickey for deploy from 10.0.0.5 port 39812 ssh2\nFailed password for user from 192.168.1.45 port 51240 ssh2\nEOF\n)\n\necho \"=== RINGKASAN ALAMAT IP DENGAN KEGAGALAN AUTENTIKASI ===\"\necho \"$LOG_SAMPEL\" | grep \"Failed password\" | awk '{print $6}' | sort | uniq -c | sort -nr",
    "annotations": {
      "14": "Menyaring baris gagal, mengambil kolom alamat IP, lalu mengurutkan jumlah kemunculannya."
    }
  },
  {
    "id": "BE-01",
    "slug": "rust-token-bucket-rate-limiter",
    "track": "Backend & Cloud",
    "domain": "Pemrograman Sistem & Perlindungan API Gateway",
    "title": "Algoritma Pembatas Trafik Token Bucket (Rust)",
    "summary": "Pengendalian laju permintaan API berkinerja tinggi dengan jaminan keamanan memori penuh menggunakan bahasa Rust.",
    "explanation": "Algoritma Token Bucket mengalokasikan kapasitas token tertentu bagi setiap klien. Setiap permintaan yang masuk mengurangi satu token; apabila token habis, permintaan ditolak sementara untuk melindungi ketersediaan layanan backend dari lonjakan trafik.",
    "keyTakeaways": [
      "Melindungi endpoint autentikasi dan transaksi dari penyalahgunaan otomatis.",
      "Sistem kepemilikan memori Rust mencegah kesalahan akses memori saat runtime."
    ],
    "language": "rust",
    "cli": "rustc rate_limiter.rs && ./rate_limiter",
    "mode": "terminal_run",
    "stackInfo": "Rust 1.80 • Memory-Safe Systems",
    "tags": [
      "Rust",
      "Backend",
      "API Gateway",
      "Rate Limit"
    ],
    "code": "struct EmberToken {\n    kapasitas: u32,\n    sisa_token: u32,\n}\n\nimpl EmberToken {\n    fn baru(kapasitas: u32) -> Self {\n        Self { kapasitas, sisa_token: kapasitas }\n    }\n\n    fn izinkan_permintaan(&mut self) -> bool {\n        if self.sisa_token > 0 {\n            self.sisa_token -= 1;\n            true\n        } else {\n            false\n        }\n    }\n}\n\nfn main() {\n    let mut pembatas = EmberToken::baru(3);\n    for urutan in 1..=5 {\n        println!(\"Permintaan ke-{}: Diizinkan = {}\", urutan, pembatas.izinkan_permintaan());\n    }\n}",
    "annotations": {
      "11": "Pinjaman eksklusif (&mut self) menjamin perubahan nilai sisa_token bebas konflik."
    }
  },
  {
    "id": "BE-02",
    "slug": "redis-cache-aside-architecture",
    "track": "Backend & Cloud",
    "domain": "Arsitektur Terdistribusi & Caching",
    "title": "Pola Arsitektur Cache-Aside (Redis + PostgreSQL)",
    "summary": "Strategi penyimpanan sementara pada memori RAM untuk mempercepat waktu respons API dan menurunkan beban basis data.",
    "explanation": "Pada pola Cache-Aside, layanan aplikasi memeriksa ketersediaan data di memori Redis terlebih dahulu sebelum melakukan kueri ke basis data utama. Apabila data ditemukan (Cache Hit), respons dikirim dalam hitungan milidetik.",
    "keyTakeaways": [
      "Cache Hit memangkas latensi akses data secara drastis dibandingkan pembacaan disk.",
      "Penerapan masa berlaku (TTL) menjaga kesegaran data yang tersimpan di cache."
    ],
    "language": "mermaid",
    "cli": "docker compose up -d redis postgres",
    "mode": "diagram_mermaid",
    "stackInfo": "Redis 7 • PostgreSQL 16 • Cloud Architecture",
    "tags": [
      "Backend",
      "Redis",
      "Architecture",
      "Cloud"
    ],
    "code": "sequenceDiagram\n    autonumber\n    actor Klien\n    participant API as Layanan Backend\n    participant Redis as Cache Memori (Redis)\n    participant DB as Basis Data (PostgreSQL)\n    Klien->>API: GET /api/v1/katalog/unggulan\n    API->>Redis: GET katalog_unggulan\n    alt Cache Hit (Data Tersedia)\n        Redis-->>API: Kembalikan Data Instan (1,8 ms)\n    else Cache Miss (Belum Tersimpan)\n        API->>DB: SELECT * FROM katalog WHERE unggulan = true\n        DB-->>API: Hasil Kueri (28 ms)\n        API->>Redis: SETEX katalog_unggulan 300s\n    end\n    API-->>Klien: 200 OK",
    "annotations": {
      "9": "Data langsung disajikan dari memori RAM tanpa membebani basis data utama."
    }
  },
  {
    "id": "BE-03",
    "slug": "php-laravel-service-validation",
    "track": "Backend & Cloud",
    "domain": "Pengembangan Backend Web (PHP 8)",
    "title": "Validasi Data & Enkapsulasi Logika Transaksi (PHP 8)",
    "summary": "Penerapan struktur kelas modern PHP 8 dengan pengetikan ketat (strict typing) untuk memproses perhitungan biaya layanan.",
    "explanation": "Penggunaan deklarasi strict_types=1 serta properti readonly pada PHP 8 memastikan setiap parameter masukan dan hasil perhitungan bisnis tervalidasi secara konsisten pada lapisan layanan backend.",
    "keyTakeaways": [
      "Mencegah konversi tipe data implisit yang dapat menimbulkan celah logika.",
      "Memisahkan aturan perhitungan bisnis dari lapisan pengontrol HTTP."
    ],
    "language": "php",
    "cli": "php kalkulator_layanan.php",
    "mode": "terminal_run",
    "stackInfo": "PHP 8.3 • Strict Typing • Clean Service",
    "tags": [
      "PHP",
      "Laravel",
      "Backend",
      "Web Dev"
    ],
    "code": "<?php\ndeclare(strict_types=1);\n\nfinal class KalkulatorTagihan {\n    public function hitungTotal(int $hargaSatuan, int $jumlah, float $diskonPersen = 0.0): int {\n        if ($hargaSatuan < 0 || $jumlah <= 0) {\n            throw new InvalidArgumentException(\"Harga dan jumlah harus bernilai positif.\");\n        }\n        $subtotal = $hargaSatuan * $jumlah;\n        $potongan = (int) round($subtotal * ($diskonPersen / 100));\n        return $subtotal - $potongan;\n    }\n}\n\n$layanan = new KalkulatorTagihan();\necho \"Total Tagihan Akhir: Rp \" . number_format($layanan->hitungTotal(250000, 3, 10.0), 0, ',', '.') . PHP_EOL;",
    "annotations": {
      "2": "Mengaktifkan pemeriksaan tipe data ketat pada seluruh pemanggilan fungsi."
    }
  },
  {
    "id": "ALG-01",
    "slug": "dijkstra-shortest-path",
    "track": "Logic & Algorithms",
    "domain": "Teori Graf & Pencarian Jalur Optimal",
    "title": "Algoritma Dijkstra untuk Pencarian Rute Terpendek (Python)",
    "summary": "Implementasi pencarian jalur dengan bobot akumulasi minimum pada graf berarah menggunakan antrean prioritas Min-Heap.",
    "explanation": "Algoritma Dijkstra menelusuri simpul-simpul pada graf secara bertahap dengan selalu memprioritaskan simpul yang memiliki jarak akumulasi terkecil dari titik awal. Melalui struktur data Min-Heap (heapq), kompleksitas waktu pencarian dapat ditekan menjadi O((V + E) log V).",
    "keyTakeaways": [
      "Diterapkan secara luas pada sistem navigasi rute, perutean jaringan, dan logistik.",
      "Proses relaksasi memperbarui jarak terpendek setiap kali jalur lebih efisien ditemukan."
    ],
    "language": "python",
    "cli": "python3 dijkstra_graph.py",
    "mode": "terminal_run",
    "stackInfo": "Python 3 • Graph Algorithms • O((V+E) log V)",
    "tags": [
      "Python",
      "Logic",
      "Algorithm",
      "Graph"
    ],
    "code": "import heapq\n\ndef rute_terpendek(graf, titik_awal):\n    jarak = {simpul: float('inf') for simpul in graf}\n    jarak[titik_awal] = 0\n    antrean = [(0, titik_awal)]\n\n    while antrean:\n        jarak_aktif, simpul_aktif = heapq.heappop(antrean)\n        if jarak_aktif > jarak[simpul_aktif]:\n            continue\n        for tetangga, bobot in graf[simpul_aktif].items():\n            jarak_baru = jarak_aktif + bobot\n            if jarak_baru < jarak[tetangga]:\n                jarak[tetangga] = jarak_baru\n                heapq.heappush(antrean, (jarak_baru, tetangga))\n    return jarak\n\ntopologi = {\n    'Simpul_A': {'Simpul_B': 4, 'Simpul_C': 2},\n    'Simpul_B': {'Simpul_C': 1, 'Simpul_D': 5},\n    'Simpul_C': {'Simpul_B': 1, 'Simpul_D': 8, 'Simpul_E': 10},\n    'Simpul_D': {'Simpul_E': 2},\n    'Simpul_E': {}\n}\n\nprint(\"Jarak Minimum dari Simpul_A:\", rute_terpendek(topologi, 'Simpul_A'))",
    "annotations": {
      "9": "Mengambil simpul dengan akumulasi bobot terendah dari antrean prioritas."
    }
  },
  {
    "id": "ALG-02",
    "slug": "cpp-bst-inorder-traversal",
    "track": "Logic & Algorithms",
    "domain": "Struktur Data Pohon Biner & Pointer",
    "title": "Binary Search Tree dan Penelusuran Inorder (C++)",
    "summary": "Pengelolaan struktur data pohon pencarian biner menggunakan pointer untuk menghasilkan urutan data menaik secara otomatis.",
    "explanation": "Pada Binary Search Tree, setiap elemen bernilai lebih kecil ditempatkan pada sub-pohon kiri dan elemen bernilai lebih besar pada sub-pohon kanan. Penelusuran secara Inorder (Kiri → Akar → Kanan) menghasilkan seluruh elemen dalam keadaan terurut.",
    "keyTakeaways": [
      "Menyediakan waktu pencarian rata-rata O(log n) pada struktur pohon seimbang.",
      "Melatih pemahaman alokasi memori dinamis dan manipulasi pointer di C++."
    ],
    "language": "cpp",
    "cli": "g++ -O2 bst_traversal.cpp -o bst && ./bst",
    "mode": "terminal_run",
    "stackInfo": "C++17 • Data Structures & Pointers",
    "tags": [
      "C++",
      "Data Structure",
      "Binary Tree",
      "Logic"
    ],
    "code": "#include <iostream>\nusing namespace std;\n\nstruct Node {\n    int nilai;\n    Node *kiri, *kanan;\n    Node(int v) : nilai(v), kiri(nullptr), kanan(nullptr) {}\n};\n\nNode* tambah(Node* akar, int nilai) {\n    if (!akar) return new Node(nilai);\n    if (nilai < akar->nilai) akar->kiri = tambah(akar->kiri, nilai);\n    else if (nilai > akar->nilai) akar->kanan = tambah(akar->kanan, nilai);\n    return akar;\n}\n\nvoid cetakUrut(Node* akar) {\n    if (!akar) return;\n    cetakUrut(akar->kiri);\n    cout << akar->nilai << \" \";\n    cetakUrut(akar->kanan);\n}\n\nint main() {\n    Node* akar = nullptr;\n    int data[] = {50, 30, 70, 20, 40, 60, 80};\n    for (int x : data) akar = tambah(akar, x);\n    cout << \"Hasil Urutan Inorder: \";\n    cetakUrut(akar);\n    cout << endl;\n    return 0;\n}",
    "annotations": {
      "19": "Menelusuri sub-pohon kiri, mencetak nilai simpul induk, lalu sub-pohon kanan."
    }
  },
  {
    "id": "ALG-03",
    "slug": "java-binary-search-enterprise",
    "track": "Logic & Algorithms",
    "domain": "Algoritma Pencarian Efisien (Java)",
    "title": "Pencarian Biner (Binary Search) pada Larik Terurut (Java)",
    "summary": "Implementasi pencarian elemen dalam kompleksitas logaritmik O(log n) menggunakan pembagian rentang indeks.",
    "explanation": "Binary Search bekerja dengan membandingkan nilai target terhadap elemen tengah pada kumpulan data yang telah terurut. Setiap langkah memangkas separuh ruang pencarian sehingga jauh lebih cepat dibandingkan pencarian berurutan (linear search).",
    "keyTakeaways": [
      "Menghindari integer overflow saat menghitung titik tengah menggunakan rumus low + (high - low) / 2.",
      "Mampu menemukan data di antara jutaan rekaman hanya dalam puluhan langkah perbandingan."
    ],
    "language": "java",
    "cli": "javac PencarianBiner.java && java PencarianBiner",
    "mode": "terminal_run",
    "stackInfo": "Java 21 • O(log n) Search Algorithm",
    "tags": [
      "Java",
      "Algorithm",
      "Binary Search",
      "Logic"
    ],
    "code": "public class PencarianBiner {\n    public static int cariIndeks(int[] data, int target) {\n        int kiri = 0;\n        int kanan = data.length - 1;\n\n        while (kiri <= kanan) {\n            int tengah = kiri + (kanan - kiri) / 2;\n            if (data[tengah] == target) return tengah;\n            if (data[tengah] < target) kiri = tengah + 1;\n            else kanan = tengah - 1;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] katalogId = {102, 205, 310, 418, 529, 640, 785};\n        int target = 529;\n        System.out.println(\"Target \" + target + \" ditemukan pada indeks: \" + cariIndeks(katalogId, target));\n    }\n}",
    "annotations": {
      "7": "Menghitung indeks tengah secara aman tanpa risiko melampaui batas kapasitas integer."
    }
  },
  {
    "id": "DB-01",
    "slug": "saas-multi-tenant-erd",
    "track": "Database & System",
    "domain": "Perancangan Basis Data Relasional (3NF)",
    "title": "Skema ERD Arsitektur Multi-Tenant & Kontrol Akses (DBML)",
    "summary": "Pemodelan relasi entitas basis data relasional yang memenuhi Normalisasi Bentuk Ketiga untuk isolasi data antar organisasi.",
    "explanation": "Pemisahan entitas ke dalam tabel organizations, users, projects, dan api_keys mencegah redundansi data serta menjaga integritas referensial melalui batasan Primary Key dan Foreign Key.",
    "keyTakeaways": [
      "Primary Key (pk) menjamin keunikan identitas setiap rekaman pada tabel.",
      "Foreign Key (ref) menegakkan konsistensi relasi antar tabel secara otomatis."
    ],
    "language": "dbml",
    "cli": "dbml2sql saas_schema.dbml --postgres -o init.sql",
    "mode": "diagram_erd",
    "stackInfo": "PostgreSQL 16 • Relational Schema • 3NF",
    "tags": [
      "Database",
      "SQL",
      "ERD",
      "PostgreSQL"
    ],
    "code": "Table organizations {\n  id uuid [pk]\n  nama_organisasi varchar\n  paket_layanan varchar\n  dibuat_pada timestamp\n}\n\nTable users {\n  id uuid [pk]\n  org_id uuid [ref: > organizations.id]\n  surel varchar\n  peran varchar\n}\n\nTable projects {\n  id uuid [pk]\n  org_id uuid [ref: > organizations.id]\n  slug varchar\n  status_publik boolean\n}\n\nTable api_keys {\n  id uuid [pk]\n  project_id uuid [ref: > projects.id]\n  hash_kunci varchar\n  kedaluwarsa timestamp\n}\n\nRef: users.org_id > organizations.id\nRef: projects.org_id > organizations.id\nRef: api_keys.project_id > projects.id",
    "annotations": {
      "10": "Kunci asing org_id mengisolasi data pengguna berdasarkan organisasi masing-masing."
    }
  },
  {
    "id": "seed-python-seed-01",
    "slug": "python-seed-01",
    "track": "Logic & Algorithms",
    "domain": "Type Safety",
    "title": "Python — Syntax & Type System",
    "summary": "Panduan faktual Syntax & Type System untuk Python (Type Safety).",
    "explanation": "Ringkasan praktik terbaik Syntax & Type System pada Python berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Gunakan tipe eksplisit di batas modul.",
      "Stack target: Python 3 / Stdlib"
    ],
    "language": "Python",
    "cli": "python3 main.py",
    "mode": "terminal_run",
    "stackInfo": "Python 3 / Stdlib",
    "tags": [
      "python",
      "factual-seed",
      "type safety"
    ],
    "code": "// verify strict types & compile-time invariants",
    "annotations": {
      "1": "Gunakan tipe eksplisit di batas modul."
    },
    "isCustom": false
  },
  {
    "id": "seed-python-seed-02",
    "slug": "python-seed-02",
    "track": "Database & System",
    "domain": "Memory Model",
    "title": "Python — Memory & Ownership",
    "summary": "Panduan faktual Memory & Ownership untuk Python (Memory Model).",
    "explanation": "Ringkasan praktik terbaik Memory & Ownership pada Python berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Hindari dangling reference dan alokasi berulang.",
      "Stack target: Python 3 / Stdlib"
    ],
    "language": "Python",
    "cli": "python3 main.py",
    "mode": "terminal_run",
    "stackInfo": "Python 3 / Stdlib",
    "tags": [
      "python",
      "factual-seed",
      "memory model"
    ],
    "code": "// enforce lifetime, allocation bounds & zero-leak cleanup",
    "annotations": {
      "1": "Hindari dangling reference dan alokasi berulang."
    },
    "isCustom": false
  },
  {
    "id": "seed-python-seed-03",
    "slug": "python-seed-03",
    "track": "Backend & Cloud",
    "domain": "Async Runtime",
    "title": "Python — Concurrency & Async",
    "summary": "Panduan faktual Concurrency & Async untuk Python (Async Runtime).",
    "explanation": "Ringkasan praktik terbaik Concurrency & Async pada Python berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Selalu pasang timeout & backpressure.",
      "Stack target: Python 3 / Stdlib"
    ],
    "language": "Python",
    "cli": "python3 main.py",
    "mode": "terminal_run",
    "stackInfo": "Python 3 / Stdlib",
    "tags": [
      "python",
      "factual-seed",
      "async runtime"
    ],
    "code": "// bounded worker pool + cancellation context",
    "annotations": {
      "1": "Selalu pasang timeout & backpressure."
    },
    "isCustom": false
  },
  {
    "id": "seed-python-seed-04",
    "slug": "python-seed-04",
    "track": "Backend & Cloud",
    "domain": "Resilience",
    "title": "Python — Error Handling",
    "summary": "Panduan faktual Error Handling untuk Python (Resilience).",
    "explanation": "Ringkasan praktik terbaik Error Handling pada Python berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Bedakan recoverable error vs panic/fatal.",
      "Stack target: Python 3 / Stdlib"
    ],
    "language": "Python",
    "cli": "python3 main.py",
    "mode": "terminal_run",
    "stackInfo": "Python 3 / Stdlib",
    "tags": [
      "python",
      "factual-seed",
      "resilience"
    ],
    "code": "// explicit error wrapping without silent catch",
    "annotations": {
      "1": "Bedakan recoverable error vs panic/fatal."
    },
    "isCustom": false
  },
  {
    "id": "seed-python-seed-05",
    "slug": "python-seed-05",
    "track": "Database & System",
    "domain": "I/O Streams",
    "title": "Python — Standard Library & I/O",
    "summary": "Panduan faktual Standard Library & I/O untuk Python (I/O Streams).",
    "explanation": "Ringkasan praktik terbaik Standard Library & I/O pada Python berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan load file besar sekaligus ke RAM.",
      "Stack target: Python 3 / Stdlib"
    ],
    "language": "Python",
    "cli": "python3 main.py",
    "mode": "terminal_run",
    "stackInfo": "Python 3 / Stdlib",
    "tags": [
      "python",
      "factual-seed",
      "i/o streams"
    ],
    "code": "// streaming read/write with buffered chunks",
    "annotations": {
      "1": "Jangan load file besar sekaligus ke RAM."
    },
    "isCustom": false
  },
  {
    "id": "seed-python-seed-06",
    "slug": "python-seed-06",
    "track": "Cyber Security",
    "domain": "Supply Chain",
    "title": "Python — Package & Dependency Hygiene",
    "summary": "Panduan faktual Package & Dependency Hygiene untuk Python (Supply Chain).",
    "explanation": "Ringkasan praktik terbaik Package & Dependency Hygiene pada Python berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Audit transitive dependency secara berkala.",
      "Stack target: Python 3 / Stdlib"
    ],
    "language": "Python",
    "cli": "python3 main.py",
    "mode": "terminal_run",
    "stackInfo": "Python 3 / Stdlib",
    "tags": [
      "python",
      "factual-seed",
      "supply chain"
    ],
    "code": "// lockfile verification + minimal dependency tree",
    "annotations": {
      "1": "Audit transitive dependency secara berkala."
    },
    "isCustom": false
  },
  {
    "id": "seed-python-seed-07",
    "slug": "python-seed-07",
    "track": "Logic & Algorithms",
    "domain": "Verification",
    "title": "Python — Testing & Fuzzing",
    "summary": "Panduan faktual Testing & Fuzzing untuk Python (Verification).",
    "explanation": "Ringkasan praktik terbaik Testing & Fuzzing pada Python berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Uji edge case kosong, overflow, dan Unicode.",
      "Stack target: Python 3 / Stdlib"
    ],
    "language": "Python",
    "cli": "python3 main.py",
    "mode": "terminal_run",
    "stackInfo": "Python 3 / Stdlib",
    "tags": [
      "python",
      "factual-seed",
      "verification"
    ],
    "code": "// property-based & boundary input tests",
    "annotations": {
      "1": "Uji edge case kosong, overflow, dan Unicode."
    },
    "isCustom": false
  },
  {
    "id": "seed-python-seed-08",
    "slug": "python-seed-08",
    "track": "Web Development",
    "domain": "Data Contracts",
    "title": "Python — Serialization & Parsing",
    "summary": "Panduan faktual Serialization & Parsing untuk Python (Data Contracts).",
    "explanation": "Ringkasan praktik terbaik Serialization & Parsing pada Python berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Tolak payload tak terduga dengan batas ukuran.",
      "Stack target: Python 3 / Stdlib"
    ],
    "language": "Python",
    "cli": "python3 main.py",
    "mode": "terminal_run",
    "stackInfo": "Python 3 / Stdlib",
    "tags": [
      "python",
      "factual-seed",
      "data contracts"
    ],
    "code": "// strict schema validation before decode",
    "annotations": {
      "1": "Tolak payload tak terduga dengan batas ukuran."
    },
    "isCustom": false
  },
  {
    "id": "seed-python-seed-09",
    "slug": "python-seed-09",
    "track": "Cyber Security",
    "domain": "Transport Security",
    "title": "Python — Networking & TLS",
    "summary": "Panduan faktual Networking & TLS untuk Python (Transport Security).",
    "explanation": "Ringkasan praktik terbaik Networking & TLS pada Python berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan matikan verify TLS di produksi.",
      "Stack target: Python 3 / Stdlib"
    ],
    "language": "Python",
    "cli": "python3 main.py",
    "mode": "terminal_run",
    "stackInfo": "Python 3 / Stdlib",
    "tags": [
      "python",
      "factual-seed",
      "transport security"
    ],
    "code": "// enforce TLS 1.2+ & certificate verification",
    "annotations": {
      "1": "Jangan matikan verify TLS di produksi."
    },
    "isCustom": false
  },
  {
    "id": "seed-python-seed-10",
    "slug": "python-seed-10",
    "track": "Cyber Security",
    "domain": "Applied Crypto",
    "title": "Python — Auth & Cryptography Primitives",
    "summary": "Panduan faktual Auth & Cryptography Primitives untuk Python (Applied Crypto).",
    "explanation": "Ringkasan praktik terbaik Auth & Cryptography Primitives pada Python berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan bikin algoritma kripto sendiri.",
      "Stack target: Python 3 / Stdlib"
    ],
    "language": "Python",
    "cli": "python3 main.py",
    "mode": "terminal_run",
    "stackInfo": "Python 3 / Stdlib",
    "tags": [
      "python",
      "factual-seed",
      "applied crypto"
    ],
    "code": "// use CSPRNG, Argon2id/bcrypt & constant-time compare",
    "annotations": {
      "1": "Jangan bikin algoritma kripto sendiri."
    },
    "isCustom": false
  },
  {
    "id": "seed-python-seed-11",
    "slug": "python-seed-11",
    "track": "Cyber Security",
    "domain": "OWASP ASVS",
    "title": "Python — Input Validation & Injection Defense",
    "summary": "Panduan faktual Input Validation & Injection Defense untuk Python (OWASP ASVS).",
    "explanation": "Ringkasan praktik terbaik Input Validation & Injection Defense pada Python berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pisahkan data dari perintah/query.",
      "Stack target: Python 3 / Stdlib"
    ],
    "language": "Python",
    "cli": "python3 main.py",
    "mode": "terminal_run",
    "stackInfo": "Python 3 / Stdlib",
    "tags": [
      "python",
      "factual-seed",
      "owasp asvs"
    ],
    "code": "// parameterized queries & allowlist sanitization",
    "annotations": {
      "1": "Pisahkan data dari perintah/query."
    },
    "isCustom": false
  },
  {
    "id": "seed-python-seed-12",
    "slug": "python-seed-12",
    "track": "Database & System",
    "domain": "Storage Engine",
    "title": "Python — Query & Index Mechanics",
    "summary": "Panduan faktual Query & Index Mechanics untuk Python (Storage Engine).",
    "explanation": "Ringkasan praktik terbaik Query & Index Mechanics pada Python berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pantau sequential scan dan lock contention.",
      "Stack target: Python 3 / Stdlib"
    ],
    "language": "Python",
    "cli": "python3 main.py",
    "mode": "terminal_run",
    "stackInfo": "Python 3 / Stdlib",
    "tags": [
      "python",
      "factual-seed",
      "storage engine"
    ],
    "code": "// EXPLAIN ANALYZE + composite index selectivity",
    "annotations": {
      "1": "Pantau sequential scan dan lock contention."
    },
    "isCustom": false
  },
  {
    "id": "seed-python-seed-13",
    "slug": "python-seed-13",
    "track": "Backend & Cloud",
    "domain": "Telemetry",
    "title": "Python — Observability & Logging",
    "summary": "Panduan faktual Observability & Logging untuk Python (Telemetry).",
    "explanation": "Ringkasan praktik terbaik Observability & Logging pada Python berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan log token, password, atau PII mentah.",
      "Stack target: Python 3 / Stdlib"
    ],
    "language": "Python",
    "cli": "python3 main.py",
    "mode": "terminal_run",
    "stackInfo": "Python 3 / Stdlib",
    "tags": [
      "python",
      "factual-seed",
      "telemetry"
    ],
    "code": "// structured JSON logs with correlation ID (redact PII)",
    "annotations": {
      "1": "Jangan log token, password, atau PII mentah."
    },
    "isCustom": false
  },
  {
    "id": "seed-python-seed-14",
    "slug": "python-seed-14",
    "track": "Cyber Security",
    "domain": "CI/CD Hardening",
    "title": "Python — Build & Supply-Chain Security",
    "summary": "Panduan faktual Build & Supply-Chain Security untuk Python (CI/CD Hardening).",
    "explanation": "Ringkasan praktik terbaik Build & Supply-Chain Security pada Python berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Verifikasi digest artifact sebelum deploy.",
      "Stack target: Python 3 / Stdlib"
    ],
    "language": "Python",
    "cli": "python3 main.py",
    "mode": "terminal_run",
    "stackInfo": "Python 3 / Stdlib",
    "tags": [
      "python",
      "factual-seed",
      "ci/cd hardening"
    ],
    "code": "// reproducible build + SBOM + pinned actions",
    "annotations": {
      "1": "Verifikasi digest artifact sebelum deploy."
    },
    "isCustom": false
  },
  {
    "id": "seed-python-seed-15",
    "slug": "python-seed-15",
    "track": "Mobile App Dev",
    "domain": "Runtime Tuning",
    "title": "Python — Performance Profiling",
    "summary": "Panduan faktual Performance Profiling untuk Python (Runtime Tuning).",
    "explanation": "Ringkasan praktik terbaik Performance Profiling pada Python berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Optimasi berbasis profil, bukan tebakan.",
      "Stack target: Python 3 / Stdlib"
    ],
    "language": "Python",
    "cli": "python3 main.py",
    "mode": "terminal_run",
    "stackInfo": "Python 3 / Stdlib",
    "tags": [
      "python",
      "factual-seed",
      "runtime tuning"
    ],
    "code": "// measure p95/p99 latency & frame budget before optimizing",
    "annotations": {
      "1": "Optimasi berbasis profil, bukan tebakan."
    },
    "isCustom": false
  },
  {
    "id": "seed-typescript-seed-01",
    "slug": "typescript-seed-01",
    "track": "Logic & Algorithms",
    "domain": "Type Safety",
    "title": "TypeScript — Syntax & Type System",
    "summary": "Panduan faktual Syntax & Type System untuk TypeScript (Type Safety).",
    "explanation": "Ringkasan praktik terbaik Syntax & Type System pada TypeScript berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Gunakan tipe eksplisit di batas modul.",
      "Stack target: TypeScript / Node.js"
    ],
    "language": "TypeScript",
    "cli": "npx tsx index.ts",
    "mode": "terminal_run",
    "stackInfo": "TypeScript / Node.js",
    "tags": [
      "typescript",
      "factual-seed",
      "type safety"
    ],
    "code": "// verify strict types & compile-time invariants",
    "annotations": {
      "1": "Gunakan tipe eksplisit di batas modul."
    },
    "isCustom": false
  },
  {
    "id": "seed-typescript-seed-02",
    "slug": "typescript-seed-02",
    "track": "Database & System",
    "domain": "Memory Model",
    "title": "TypeScript — Memory & Ownership",
    "summary": "Panduan faktual Memory & Ownership untuk TypeScript (Memory Model).",
    "explanation": "Ringkasan praktik terbaik Memory & Ownership pada TypeScript berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Hindari dangling reference dan alokasi berulang.",
      "Stack target: TypeScript / Node.js"
    ],
    "language": "TypeScript",
    "cli": "npx tsx index.ts",
    "mode": "terminal_run",
    "stackInfo": "TypeScript / Node.js",
    "tags": [
      "typescript",
      "factual-seed",
      "memory model"
    ],
    "code": "// enforce lifetime, allocation bounds & zero-leak cleanup",
    "annotations": {
      "1": "Hindari dangling reference dan alokasi berulang."
    },
    "isCustom": false
  },
  {
    "id": "seed-typescript-seed-03",
    "slug": "typescript-seed-03",
    "track": "Backend & Cloud",
    "domain": "Async Runtime",
    "title": "TypeScript — Concurrency & Async",
    "summary": "Panduan faktual Concurrency & Async untuk TypeScript (Async Runtime).",
    "explanation": "Ringkasan praktik terbaik Concurrency & Async pada TypeScript berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Selalu pasang timeout & backpressure.",
      "Stack target: TypeScript / Node.js"
    ],
    "language": "TypeScript",
    "cli": "npx tsx index.ts",
    "mode": "terminal_run",
    "stackInfo": "TypeScript / Node.js",
    "tags": [
      "typescript",
      "factual-seed",
      "async runtime"
    ],
    "code": "// bounded worker pool + cancellation context",
    "annotations": {
      "1": "Selalu pasang timeout & backpressure."
    },
    "isCustom": false
  },
  {
    "id": "seed-typescript-seed-04",
    "slug": "typescript-seed-04",
    "track": "Backend & Cloud",
    "domain": "Resilience",
    "title": "TypeScript — Error Handling",
    "summary": "Panduan faktual Error Handling untuk TypeScript (Resilience).",
    "explanation": "Ringkasan praktik terbaik Error Handling pada TypeScript berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Bedakan recoverable error vs panic/fatal.",
      "Stack target: TypeScript / Node.js"
    ],
    "language": "TypeScript",
    "cli": "npx tsx index.ts",
    "mode": "terminal_run",
    "stackInfo": "TypeScript / Node.js",
    "tags": [
      "typescript",
      "factual-seed",
      "resilience"
    ],
    "code": "// explicit error wrapping without silent catch",
    "annotations": {
      "1": "Bedakan recoverable error vs panic/fatal."
    },
    "isCustom": false
  },
  {
    "id": "seed-typescript-seed-05",
    "slug": "typescript-seed-05",
    "track": "Database & System",
    "domain": "I/O Streams",
    "title": "TypeScript — Standard Library & I/O",
    "summary": "Panduan faktual Standard Library & I/O untuk TypeScript (I/O Streams).",
    "explanation": "Ringkasan praktik terbaik Standard Library & I/O pada TypeScript berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan load file besar sekaligus ke RAM.",
      "Stack target: TypeScript / Node.js"
    ],
    "language": "TypeScript",
    "cli": "npx tsx index.ts",
    "mode": "terminal_run",
    "stackInfo": "TypeScript / Node.js",
    "tags": [
      "typescript",
      "factual-seed",
      "i/o streams"
    ],
    "code": "// streaming read/write with buffered chunks",
    "annotations": {
      "1": "Jangan load file besar sekaligus ke RAM."
    },
    "isCustom": false
  },
  {
    "id": "seed-typescript-seed-06",
    "slug": "typescript-seed-06",
    "track": "Cyber Security",
    "domain": "Supply Chain",
    "title": "TypeScript — Package & Dependency Hygiene",
    "summary": "Panduan faktual Package & Dependency Hygiene untuk TypeScript (Supply Chain).",
    "explanation": "Ringkasan praktik terbaik Package & Dependency Hygiene pada TypeScript berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Audit transitive dependency secara berkala.",
      "Stack target: TypeScript / Node.js"
    ],
    "language": "TypeScript",
    "cli": "npx tsx index.ts",
    "mode": "terminal_run",
    "stackInfo": "TypeScript / Node.js",
    "tags": [
      "typescript",
      "factual-seed",
      "supply chain"
    ],
    "code": "// lockfile verification + minimal dependency tree",
    "annotations": {
      "1": "Audit transitive dependency secara berkala."
    },
    "isCustom": false
  },
  {
    "id": "seed-typescript-seed-07",
    "slug": "typescript-seed-07",
    "track": "Logic & Algorithms",
    "domain": "Verification",
    "title": "TypeScript — Testing & Fuzzing",
    "summary": "Panduan faktual Testing & Fuzzing untuk TypeScript (Verification).",
    "explanation": "Ringkasan praktik terbaik Testing & Fuzzing pada TypeScript berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Uji edge case kosong, overflow, dan Unicode.",
      "Stack target: TypeScript / Node.js"
    ],
    "language": "TypeScript",
    "cli": "npx tsx index.ts",
    "mode": "terminal_run",
    "stackInfo": "TypeScript / Node.js",
    "tags": [
      "typescript",
      "factual-seed",
      "verification"
    ],
    "code": "// property-based & boundary input tests",
    "annotations": {
      "1": "Uji edge case kosong, overflow, dan Unicode."
    },
    "isCustom": false
  },
  {
    "id": "seed-typescript-seed-08",
    "slug": "typescript-seed-08",
    "track": "Web Development",
    "domain": "Data Contracts",
    "title": "TypeScript — Serialization & Parsing",
    "summary": "Panduan faktual Serialization & Parsing untuk TypeScript (Data Contracts).",
    "explanation": "Ringkasan praktik terbaik Serialization & Parsing pada TypeScript berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Tolak payload tak terduga dengan batas ukuran.",
      "Stack target: TypeScript / Node.js"
    ],
    "language": "TypeScript",
    "cli": "npx tsx index.ts",
    "mode": "terminal_run",
    "stackInfo": "TypeScript / Node.js",
    "tags": [
      "typescript",
      "factual-seed",
      "data contracts"
    ],
    "code": "// strict schema validation before decode",
    "annotations": {
      "1": "Tolak payload tak terduga dengan batas ukuran."
    },
    "isCustom": false
  },
  {
    "id": "seed-typescript-seed-09",
    "slug": "typescript-seed-09",
    "track": "Cyber Security",
    "domain": "Transport Security",
    "title": "TypeScript — Networking & TLS",
    "summary": "Panduan faktual Networking & TLS untuk TypeScript (Transport Security).",
    "explanation": "Ringkasan praktik terbaik Networking & TLS pada TypeScript berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan matikan verify TLS di produksi.",
      "Stack target: TypeScript / Node.js"
    ],
    "language": "TypeScript",
    "cli": "npx tsx index.ts",
    "mode": "terminal_run",
    "stackInfo": "TypeScript / Node.js",
    "tags": [
      "typescript",
      "factual-seed",
      "transport security"
    ],
    "code": "// enforce TLS 1.2+ & certificate verification",
    "annotations": {
      "1": "Jangan matikan verify TLS di produksi."
    },
    "isCustom": false
  },
  {
    "id": "seed-typescript-seed-10",
    "slug": "typescript-seed-10",
    "track": "Cyber Security",
    "domain": "Applied Crypto",
    "title": "TypeScript — Auth & Cryptography Primitives",
    "summary": "Panduan faktual Auth & Cryptography Primitives untuk TypeScript (Applied Crypto).",
    "explanation": "Ringkasan praktik terbaik Auth & Cryptography Primitives pada TypeScript berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan bikin algoritma kripto sendiri.",
      "Stack target: TypeScript / Node.js"
    ],
    "language": "TypeScript",
    "cli": "npx tsx index.ts",
    "mode": "terminal_run",
    "stackInfo": "TypeScript / Node.js",
    "tags": [
      "typescript",
      "factual-seed",
      "applied crypto"
    ],
    "code": "// use CSPRNG, Argon2id/bcrypt & constant-time compare",
    "annotations": {
      "1": "Jangan bikin algoritma kripto sendiri."
    },
    "isCustom": false
  },
  {
    "id": "seed-typescript-seed-11",
    "slug": "typescript-seed-11",
    "track": "Cyber Security",
    "domain": "OWASP ASVS",
    "title": "TypeScript — Input Validation & Injection Defense",
    "summary": "Panduan faktual Input Validation & Injection Defense untuk TypeScript (OWASP ASVS).",
    "explanation": "Ringkasan praktik terbaik Input Validation & Injection Defense pada TypeScript berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pisahkan data dari perintah/query.",
      "Stack target: TypeScript / Node.js"
    ],
    "language": "TypeScript",
    "cli": "npx tsx index.ts",
    "mode": "terminal_run",
    "stackInfo": "TypeScript / Node.js",
    "tags": [
      "typescript",
      "factual-seed",
      "owasp asvs"
    ],
    "code": "// parameterized queries & allowlist sanitization",
    "annotations": {
      "1": "Pisahkan data dari perintah/query."
    },
    "isCustom": false
  },
  {
    "id": "seed-typescript-seed-12",
    "slug": "typescript-seed-12",
    "track": "Database & System",
    "domain": "Storage Engine",
    "title": "TypeScript — Query & Index Mechanics",
    "summary": "Panduan faktual Query & Index Mechanics untuk TypeScript (Storage Engine).",
    "explanation": "Ringkasan praktik terbaik Query & Index Mechanics pada TypeScript berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pantau sequential scan dan lock contention.",
      "Stack target: TypeScript / Node.js"
    ],
    "language": "TypeScript",
    "cli": "npx tsx index.ts",
    "mode": "terminal_run",
    "stackInfo": "TypeScript / Node.js",
    "tags": [
      "typescript",
      "factual-seed",
      "storage engine"
    ],
    "code": "// EXPLAIN ANALYZE + composite index selectivity",
    "annotations": {
      "1": "Pantau sequential scan dan lock contention."
    },
    "isCustom": false
  },
  {
    "id": "seed-typescript-seed-13",
    "slug": "typescript-seed-13",
    "track": "Backend & Cloud",
    "domain": "Telemetry",
    "title": "TypeScript — Observability & Logging",
    "summary": "Panduan faktual Observability & Logging untuk TypeScript (Telemetry).",
    "explanation": "Ringkasan praktik terbaik Observability & Logging pada TypeScript berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan log token, password, atau PII mentah.",
      "Stack target: TypeScript / Node.js"
    ],
    "language": "TypeScript",
    "cli": "npx tsx index.ts",
    "mode": "terminal_run",
    "stackInfo": "TypeScript / Node.js",
    "tags": [
      "typescript",
      "factual-seed",
      "telemetry"
    ],
    "code": "// structured JSON logs with correlation ID (redact PII)",
    "annotations": {
      "1": "Jangan log token, password, atau PII mentah."
    },
    "isCustom": false
  },
  {
    "id": "seed-typescript-seed-14",
    "slug": "typescript-seed-14",
    "track": "Cyber Security",
    "domain": "CI/CD Hardening",
    "title": "TypeScript — Build & Supply-Chain Security",
    "summary": "Panduan faktual Build & Supply-Chain Security untuk TypeScript (CI/CD Hardening).",
    "explanation": "Ringkasan praktik terbaik Build & Supply-Chain Security pada TypeScript berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Verifikasi digest artifact sebelum deploy.",
      "Stack target: TypeScript / Node.js"
    ],
    "language": "TypeScript",
    "cli": "npx tsx index.ts",
    "mode": "terminal_run",
    "stackInfo": "TypeScript / Node.js",
    "tags": [
      "typescript",
      "factual-seed",
      "ci/cd hardening"
    ],
    "code": "// reproducible build + SBOM + pinned actions",
    "annotations": {
      "1": "Verifikasi digest artifact sebelum deploy."
    },
    "isCustom": false
  },
  {
    "id": "seed-typescript-seed-15",
    "slug": "typescript-seed-15",
    "track": "Mobile App Dev",
    "domain": "Runtime Tuning",
    "title": "TypeScript — Performance Profiling",
    "summary": "Panduan faktual Performance Profiling untuk TypeScript (Runtime Tuning).",
    "explanation": "Ringkasan praktik terbaik Performance Profiling pada TypeScript berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Optimasi berbasis profil, bukan tebakan.",
      "Stack target: TypeScript / Node.js"
    ],
    "language": "TypeScript",
    "cli": "npx tsx index.ts",
    "mode": "terminal_run",
    "stackInfo": "TypeScript / Node.js",
    "tags": [
      "typescript",
      "factual-seed",
      "runtime tuning"
    ],
    "code": "// measure p95/p99 latency & frame budget before optimizing",
    "annotations": {
      "1": "Optimasi berbasis profil, bukan tebakan."
    },
    "isCustom": false
  },
  {
    "id": "seed-go-seed-01",
    "slug": "go-seed-01",
    "track": "Logic & Algorithms",
    "domain": "Type Safety",
    "title": "Go — Syntax & Type System",
    "summary": "Panduan faktual Syntax & Type System untuk Go (Type Safety).",
    "explanation": "Ringkasan praktik terbaik Syntax & Type System pada Go berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Gunakan tipe eksplisit di batas modul.",
      "Stack target: Go / Net & Crypto"
    ],
    "language": "Go",
    "cli": "go run .",
    "mode": "terminal_run",
    "stackInfo": "Go / Net & Crypto",
    "tags": [
      "go",
      "factual-seed",
      "type safety"
    ],
    "code": "// verify strict types & compile-time invariants",
    "annotations": {
      "1": "Gunakan tipe eksplisit di batas modul."
    },
    "isCustom": false
  },
  {
    "id": "seed-go-seed-02",
    "slug": "go-seed-02",
    "track": "Database & System",
    "domain": "Memory Model",
    "title": "Go — Memory & Ownership",
    "summary": "Panduan faktual Memory & Ownership untuk Go (Memory Model).",
    "explanation": "Ringkasan praktik terbaik Memory & Ownership pada Go berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Hindari dangling reference dan alokasi berulang.",
      "Stack target: Go / Net & Crypto"
    ],
    "language": "Go",
    "cli": "go run .",
    "mode": "terminal_run",
    "stackInfo": "Go / Net & Crypto",
    "tags": [
      "go",
      "factual-seed",
      "memory model"
    ],
    "code": "// enforce lifetime, allocation bounds & zero-leak cleanup",
    "annotations": {
      "1": "Hindari dangling reference dan alokasi berulang."
    },
    "isCustom": false
  },
  {
    "id": "seed-go-seed-03",
    "slug": "go-seed-03",
    "track": "Backend & Cloud",
    "domain": "Async Runtime",
    "title": "Go — Concurrency & Async",
    "summary": "Panduan faktual Concurrency & Async untuk Go (Async Runtime).",
    "explanation": "Ringkasan praktik terbaik Concurrency & Async pada Go berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Selalu pasang timeout & backpressure.",
      "Stack target: Go / Net & Crypto"
    ],
    "language": "Go",
    "cli": "go run .",
    "mode": "terminal_run",
    "stackInfo": "Go / Net & Crypto",
    "tags": [
      "go",
      "factual-seed",
      "async runtime"
    ],
    "code": "// bounded worker pool + cancellation context",
    "annotations": {
      "1": "Selalu pasang timeout & backpressure."
    },
    "isCustom": false
  },
  {
    "id": "seed-go-seed-04",
    "slug": "go-seed-04",
    "track": "Backend & Cloud",
    "domain": "Resilience",
    "title": "Go — Error Handling",
    "summary": "Panduan faktual Error Handling untuk Go (Resilience).",
    "explanation": "Ringkasan praktik terbaik Error Handling pada Go berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Bedakan recoverable error vs panic/fatal.",
      "Stack target: Go / Net & Crypto"
    ],
    "language": "Go",
    "cli": "go run .",
    "mode": "terminal_run",
    "stackInfo": "Go / Net & Crypto",
    "tags": [
      "go",
      "factual-seed",
      "resilience"
    ],
    "code": "// explicit error wrapping without silent catch",
    "annotations": {
      "1": "Bedakan recoverable error vs panic/fatal."
    },
    "isCustom": false
  },
  {
    "id": "seed-go-seed-05",
    "slug": "go-seed-05",
    "track": "Database & System",
    "domain": "I/O Streams",
    "title": "Go — Standard Library & I/O",
    "summary": "Panduan faktual Standard Library & I/O untuk Go (I/O Streams).",
    "explanation": "Ringkasan praktik terbaik Standard Library & I/O pada Go berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan load file besar sekaligus ke RAM.",
      "Stack target: Go / Net & Crypto"
    ],
    "language": "Go",
    "cli": "go run .",
    "mode": "terminal_run",
    "stackInfo": "Go / Net & Crypto",
    "tags": [
      "go",
      "factual-seed",
      "i/o streams"
    ],
    "code": "// streaming read/write with buffered chunks",
    "annotations": {
      "1": "Jangan load file besar sekaligus ke RAM."
    },
    "isCustom": false
  },
  {
    "id": "seed-go-seed-06",
    "slug": "go-seed-06",
    "track": "Cyber Security",
    "domain": "Supply Chain",
    "title": "Go — Package & Dependency Hygiene",
    "summary": "Panduan faktual Package & Dependency Hygiene untuk Go (Supply Chain).",
    "explanation": "Ringkasan praktik terbaik Package & Dependency Hygiene pada Go berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Audit transitive dependency secara berkala.",
      "Stack target: Go / Net & Crypto"
    ],
    "language": "Go",
    "cli": "go run .",
    "mode": "terminal_run",
    "stackInfo": "Go / Net & Crypto",
    "tags": [
      "go",
      "factual-seed",
      "supply chain"
    ],
    "code": "// lockfile verification + minimal dependency tree",
    "annotations": {
      "1": "Audit transitive dependency secara berkala."
    },
    "isCustom": false
  },
  {
    "id": "seed-go-seed-07",
    "slug": "go-seed-07",
    "track": "Logic & Algorithms",
    "domain": "Verification",
    "title": "Go — Testing & Fuzzing",
    "summary": "Panduan faktual Testing & Fuzzing untuk Go (Verification).",
    "explanation": "Ringkasan praktik terbaik Testing & Fuzzing pada Go berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Uji edge case kosong, overflow, dan Unicode.",
      "Stack target: Go / Net & Crypto"
    ],
    "language": "Go",
    "cli": "go run .",
    "mode": "terminal_run",
    "stackInfo": "Go / Net & Crypto",
    "tags": [
      "go",
      "factual-seed",
      "verification"
    ],
    "code": "// property-based & boundary input tests",
    "annotations": {
      "1": "Uji edge case kosong, overflow, dan Unicode."
    },
    "isCustom": false
  },
  {
    "id": "seed-go-seed-08",
    "slug": "go-seed-08",
    "track": "Web Development",
    "domain": "Data Contracts",
    "title": "Go — Serialization & Parsing",
    "summary": "Panduan faktual Serialization & Parsing untuk Go (Data Contracts).",
    "explanation": "Ringkasan praktik terbaik Serialization & Parsing pada Go berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Tolak payload tak terduga dengan batas ukuran.",
      "Stack target: Go / Net & Crypto"
    ],
    "language": "Go",
    "cli": "go run .",
    "mode": "terminal_run",
    "stackInfo": "Go / Net & Crypto",
    "tags": [
      "go",
      "factual-seed",
      "data contracts"
    ],
    "code": "// strict schema validation before decode",
    "annotations": {
      "1": "Tolak payload tak terduga dengan batas ukuran."
    },
    "isCustom": false
  },
  {
    "id": "seed-go-seed-09",
    "slug": "go-seed-09",
    "track": "Cyber Security",
    "domain": "Transport Security",
    "title": "Go — Networking & TLS",
    "summary": "Panduan faktual Networking & TLS untuk Go (Transport Security).",
    "explanation": "Ringkasan praktik terbaik Networking & TLS pada Go berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan matikan verify TLS di produksi.",
      "Stack target: Go / Net & Crypto"
    ],
    "language": "Go",
    "cli": "go run .",
    "mode": "terminal_run",
    "stackInfo": "Go / Net & Crypto",
    "tags": [
      "go",
      "factual-seed",
      "transport security"
    ],
    "code": "// enforce TLS 1.2+ & certificate verification",
    "annotations": {
      "1": "Jangan matikan verify TLS di produksi."
    },
    "isCustom": false
  },
  {
    "id": "seed-go-seed-10",
    "slug": "go-seed-10",
    "track": "Cyber Security",
    "domain": "Applied Crypto",
    "title": "Go — Auth & Cryptography Primitives",
    "summary": "Panduan faktual Auth & Cryptography Primitives untuk Go (Applied Crypto).",
    "explanation": "Ringkasan praktik terbaik Auth & Cryptography Primitives pada Go berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan bikin algoritma kripto sendiri.",
      "Stack target: Go / Net & Crypto"
    ],
    "language": "Go",
    "cli": "go run .",
    "mode": "terminal_run",
    "stackInfo": "Go / Net & Crypto",
    "tags": [
      "go",
      "factual-seed",
      "applied crypto"
    ],
    "code": "// use CSPRNG, Argon2id/bcrypt & constant-time compare",
    "annotations": {
      "1": "Jangan bikin algoritma kripto sendiri."
    },
    "isCustom": false
  },
  {
    "id": "seed-go-seed-11",
    "slug": "go-seed-11",
    "track": "Cyber Security",
    "domain": "OWASP ASVS",
    "title": "Go — Input Validation & Injection Defense",
    "summary": "Panduan faktual Input Validation & Injection Defense untuk Go (OWASP ASVS).",
    "explanation": "Ringkasan praktik terbaik Input Validation & Injection Defense pada Go berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pisahkan data dari perintah/query.",
      "Stack target: Go / Net & Crypto"
    ],
    "language": "Go",
    "cli": "go run .",
    "mode": "terminal_run",
    "stackInfo": "Go / Net & Crypto",
    "tags": [
      "go",
      "factual-seed",
      "owasp asvs"
    ],
    "code": "// parameterized queries & allowlist sanitization",
    "annotations": {
      "1": "Pisahkan data dari perintah/query."
    },
    "isCustom": false
  },
  {
    "id": "seed-go-seed-12",
    "slug": "go-seed-12",
    "track": "Database & System",
    "domain": "Storage Engine",
    "title": "Go — Query & Index Mechanics",
    "summary": "Panduan faktual Query & Index Mechanics untuk Go (Storage Engine).",
    "explanation": "Ringkasan praktik terbaik Query & Index Mechanics pada Go berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pantau sequential scan dan lock contention.",
      "Stack target: Go / Net & Crypto"
    ],
    "language": "Go",
    "cli": "go run .",
    "mode": "terminal_run",
    "stackInfo": "Go / Net & Crypto",
    "tags": [
      "go",
      "factual-seed",
      "storage engine"
    ],
    "code": "// EXPLAIN ANALYZE + composite index selectivity",
    "annotations": {
      "1": "Pantau sequential scan dan lock contention."
    },
    "isCustom": false
  },
  {
    "id": "seed-go-seed-13",
    "slug": "go-seed-13",
    "track": "Backend & Cloud",
    "domain": "Telemetry",
    "title": "Go — Observability & Logging",
    "summary": "Panduan faktual Observability & Logging untuk Go (Telemetry).",
    "explanation": "Ringkasan praktik terbaik Observability & Logging pada Go berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan log token, password, atau PII mentah.",
      "Stack target: Go / Net & Crypto"
    ],
    "language": "Go",
    "cli": "go run .",
    "mode": "terminal_run",
    "stackInfo": "Go / Net & Crypto",
    "tags": [
      "go",
      "factual-seed",
      "telemetry"
    ],
    "code": "// structured JSON logs with correlation ID (redact PII)",
    "annotations": {
      "1": "Jangan log token, password, atau PII mentah."
    },
    "isCustom": false
  },
  {
    "id": "seed-go-seed-14",
    "slug": "go-seed-14",
    "track": "Cyber Security",
    "domain": "CI/CD Hardening",
    "title": "Go — Build & Supply-Chain Security",
    "summary": "Panduan faktual Build & Supply-Chain Security untuk Go (CI/CD Hardening).",
    "explanation": "Ringkasan praktik terbaik Build & Supply-Chain Security pada Go berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Verifikasi digest artifact sebelum deploy.",
      "Stack target: Go / Net & Crypto"
    ],
    "language": "Go",
    "cli": "go run .",
    "mode": "terminal_run",
    "stackInfo": "Go / Net & Crypto",
    "tags": [
      "go",
      "factual-seed",
      "ci/cd hardening"
    ],
    "code": "// reproducible build + SBOM + pinned actions",
    "annotations": {
      "1": "Verifikasi digest artifact sebelum deploy."
    },
    "isCustom": false
  },
  {
    "id": "seed-go-seed-15",
    "slug": "go-seed-15",
    "track": "Mobile App Dev",
    "domain": "Runtime Tuning",
    "title": "Go — Performance Profiling",
    "summary": "Panduan faktual Performance Profiling untuk Go (Runtime Tuning).",
    "explanation": "Ringkasan praktik terbaik Performance Profiling pada Go berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Optimasi berbasis profil, bukan tebakan.",
      "Stack target: Go / Net & Crypto"
    ],
    "language": "Go",
    "cli": "go run .",
    "mode": "terminal_run",
    "stackInfo": "Go / Net & Crypto",
    "tags": [
      "go",
      "factual-seed",
      "runtime tuning"
    ],
    "code": "// measure p95/p99 latency & frame budget before optimizing",
    "annotations": {
      "1": "Optimasi berbasis profil, bukan tebakan."
    },
    "isCustom": false
  },
  {
    "id": "seed-rust-seed-01",
    "slug": "rust-seed-01",
    "track": "Logic & Algorithms",
    "domain": "Type Safety",
    "title": "Rust — Syntax & Type System",
    "summary": "Panduan faktual Syntax & Type System untuk Rust (Type Safety).",
    "explanation": "Ringkasan praktik terbaik Syntax & Type System pada Rust berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Gunakan tipe eksplisit di batas modul.",
      "Stack target: Rust / Cargo"
    ],
    "language": "Rust",
    "cli": "cargo run",
    "mode": "terminal_run",
    "stackInfo": "Rust / Cargo",
    "tags": [
      "rust",
      "factual-seed",
      "type safety"
    ],
    "code": "// verify strict types & compile-time invariants",
    "annotations": {
      "1": "Gunakan tipe eksplisit di batas modul."
    },
    "isCustom": false
  },
  {
    "id": "seed-rust-seed-02",
    "slug": "rust-seed-02",
    "track": "Database & System",
    "domain": "Memory Model",
    "title": "Rust — Memory & Ownership",
    "summary": "Panduan faktual Memory & Ownership untuk Rust (Memory Model).",
    "explanation": "Ringkasan praktik terbaik Memory & Ownership pada Rust berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Hindari dangling reference dan alokasi berulang.",
      "Stack target: Rust / Cargo"
    ],
    "language": "Rust",
    "cli": "cargo run",
    "mode": "terminal_run",
    "stackInfo": "Rust / Cargo",
    "tags": [
      "rust",
      "factual-seed",
      "memory model"
    ],
    "code": "// enforce lifetime, allocation bounds & zero-leak cleanup",
    "annotations": {
      "1": "Hindari dangling reference dan alokasi berulang."
    },
    "isCustom": false
  },
  {
    "id": "seed-rust-seed-03",
    "slug": "rust-seed-03",
    "track": "Backend & Cloud",
    "domain": "Async Runtime",
    "title": "Rust — Concurrency & Async",
    "summary": "Panduan faktual Concurrency & Async untuk Rust (Async Runtime).",
    "explanation": "Ringkasan praktik terbaik Concurrency & Async pada Rust berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Selalu pasang timeout & backpressure.",
      "Stack target: Rust / Cargo"
    ],
    "language": "Rust",
    "cli": "cargo run",
    "mode": "terminal_run",
    "stackInfo": "Rust / Cargo",
    "tags": [
      "rust",
      "factual-seed",
      "async runtime"
    ],
    "code": "// bounded worker pool + cancellation context",
    "annotations": {
      "1": "Selalu pasang timeout & backpressure."
    },
    "isCustom": false
  },
  {
    "id": "seed-rust-seed-04",
    "slug": "rust-seed-04",
    "track": "Backend & Cloud",
    "domain": "Resilience",
    "title": "Rust — Error Handling",
    "summary": "Panduan faktual Error Handling untuk Rust (Resilience).",
    "explanation": "Ringkasan praktik terbaik Error Handling pada Rust berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Bedakan recoverable error vs panic/fatal.",
      "Stack target: Rust / Cargo"
    ],
    "language": "Rust",
    "cli": "cargo run",
    "mode": "terminal_run",
    "stackInfo": "Rust / Cargo",
    "tags": [
      "rust",
      "factual-seed",
      "resilience"
    ],
    "code": "// explicit error wrapping without silent catch",
    "annotations": {
      "1": "Bedakan recoverable error vs panic/fatal."
    },
    "isCustom": false
  },
  {
    "id": "seed-rust-seed-05",
    "slug": "rust-seed-05",
    "track": "Database & System",
    "domain": "I/O Streams",
    "title": "Rust — Standard Library & I/O",
    "summary": "Panduan faktual Standard Library & I/O untuk Rust (I/O Streams).",
    "explanation": "Ringkasan praktik terbaik Standard Library & I/O pada Rust berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan load file besar sekaligus ke RAM.",
      "Stack target: Rust / Cargo"
    ],
    "language": "Rust",
    "cli": "cargo run",
    "mode": "terminal_run",
    "stackInfo": "Rust / Cargo",
    "tags": [
      "rust",
      "factual-seed",
      "i/o streams"
    ],
    "code": "// streaming read/write with buffered chunks",
    "annotations": {
      "1": "Jangan load file besar sekaligus ke RAM."
    },
    "isCustom": false
  },
  {
    "id": "seed-rust-seed-06",
    "slug": "rust-seed-06",
    "track": "Cyber Security",
    "domain": "Supply Chain",
    "title": "Rust — Package & Dependency Hygiene",
    "summary": "Panduan faktual Package & Dependency Hygiene untuk Rust (Supply Chain).",
    "explanation": "Ringkasan praktik terbaik Package & Dependency Hygiene pada Rust berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Audit transitive dependency secara berkala.",
      "Stack target: Rust / Cargo"
    ],
    "language": "Rust",
    "cli": "cargo run",
    "mode": "terminal_run",
    "stackInfo": "Rust / Cargo",
    "tags": [
      "rust",
      "factual-seed",
      "supply chain"
    ],
    "code": "// lockfile verification + minimal dependency tree",
    "annotations": {
      "1": "Audit transitive dependency secara berkala."
    },
    "isCustom": false
  },
  {
    "id": "seed-rust-seed-07",
    "slug": "rust-seed-07",
    "track": "Logic & Algorithms",
    "domain": "Verification",
    "title": "Rust — Testing & Fuzzing",
    "summary": "Panduan faktual Testing & Fuzzing untuk Rust (Verification).",
    "explanation": "Ringkasan praktik terbaik Testing & Fuzzing pada Rust berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Uji edge case kosong, overflow, dan Unicode.",
      "Stack target: Rust / Cargo"
    ],
    "language": "Rust",
    "cli": "cargo run",
    "mode": "terminal_run",
    "stackInfo": "Rust / Cargo",
    "tags": [
      "rust",
      "factual-seed",
      "verification"
    ],
    "code": "// property-based & boundary input tests",
    "annotations": {
      "1": "Uji edge case kosong, overflow, dan Unicode."
    },
    "isCustom": false
  },
  {
    "id": "seed-rust-seed-08",
    "slug": "rust-seed-08",
    "track": "Web Development",
    "domain": "Data Contracts",
    "title": "Rust — Serialization & Parsing",
    "summary": "Panduan faktual Serialization & Parsing untuk Rust (Data Contracts).",
    "explanation": "Ringkasan praktik terbaik Serialization & Parsing pada Rust berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Tolak payload tak terduga dengan batas ukuran.",
      "Stack target: Rust / Cargo"
    ],
    "language": "Rust",
    "cli": "cargo run",
    "mode": "terminal_run",
    "stackInfo": "Rust / Cargo",
    "tags": [
      "rust",
      "factual-seed",
      "data contracts"
    ],
    "code": "// strict schema validation before decode",
    "annotations": {
      "1": "Tolak payload tak terduga dengan batas ukuran."
    },
    "isCustom": false
  },
  {
    "id": "seed-rust-seed-09",
    "slug": "rust-seed-09",
    "track": "Cyber Security",
    "domain": "Transport Security",
    "title": "Rust — Networking & TLS",
    "summary": "Panduan faktual Networking & TLS untuk Rust (Transport Security).",
    "explanation": "Ringkasan praktik terbaik Networking & TLS pada Rust berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan matikan verify TLS di produksi.",
      "Stack target: Rust / Cargo"
    ],
    "language": "Rust",
    "cli": "cargo run",
    "mode": "terminal_run",
    "stackInfo": "Rust / Cargo",
    "tags": [
      "rust",
      "factual-seed",
      "transport security"
    ],
    "code": "// enforce TLS 1.2+ & certificate verification",
    "annotations": {
      "1": "Jangan matikan verify TLS di produksi."
    },
    "isCustom": false
  },
  {
    "id": "seed-rust-seed-10",
    "slug": "rust-seed-10",
    "track": "Cyber Security",
    "domain": "Applied Crypto",
    "title": "Rust — Auth & Cryptography Primitives",
    "summary": "Panduan faktual Auth & Cryptography Primitives untuk Rust (Applied Crypto).",
    "explanation": "Ringkasan praktik terbaik Auth & Cryptography Primitives pada Rust berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan bikin algoritma kripto sendiri.",
      "Stack target: Rust / Cargo"
    ],
    "language": "Rust",
    "cli": "cargo run",
    "mode": "terminal_run",
    "stackInfo": "Rust / Cargo",
    "tags": [
      "rust",
      "factual-seed",
      "applied crypto"
    ],
    "code": "// use CSPRNG, Argon2id/bcrypt & constant-time compare",
    "annotations": {
      "1": "Jangan bikin algoritma kripto sendiri."
    },
    "isCustom": false
  },
  {
    "id": "seed-rust-seed-11",
    "slug": "rust-seed-11",
    "track": "Cyber Security",
    "domain": "OWASP ASVS",
    "title": "Rust — Input Validation & Injection Defense",
    "summary": "Panduan faktual Input Validation & Injection Defense untuk Rust (OWASP ASVS).",
    "explanation": "Ringkasan praktik terbaik Input Validation & Injection Defense pada Rust berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pisahkan data dari perintah/query.",
      "Stack target: Rust / Cargo"
    ],
    "language": "Rust",
    "cli": "cargo run",
    "mode": "terminal_run",
    "stackInfo": "Rust / Cargo",
    "tags": [
      "rust",
      "factual-seed",
      "owasp asvs"
    ],
    "code": "// parameterized queries & allowlist sanitization",
    "annotations": {
      "1": "Pisahkan data dari perintah/query."
    },
    "isCustom": false
  },
  {
    "id": "seed-rust-seed-12",
    "slug": "rust-seed-12",
    "track": "Database & System",
    "domain": "Storage Engine",
    "title": "Rust — Query & Index Mechanics",
    "summary": "Panduan faktual Query & Index Mechanics untuk Rust (Storage Engine).",
    "explanation": "Ringkasan praktik terbaik Query & Index Mechanics pada Rust berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pantau sequential scan dan lock contention.",
      "Stack target: Rust / Cargo"
    ],
    "language": "Rust",
    "cli": "cargo run",
    "mode": "terminal_run",
    "stackInfo": "Rust / Cargo",
    "tags": [
      "rust",
      "factual-seed",
      "storage engine"
    ],
    "code": "// EXPLAIN ANALYZE + composite index selectivity",
    "annotations": {
      "1": "Pantau sequential scan dan lock contention."
    },
    "isCustom": false
  },
  {
    "id": "seed-rust-seed-13",
    "slug": "rust-seed-13",
    "track": "Backend & Cloud",
    "domain": "Telemetry",
    "title": "Rust — Observability & Logging",
    "summary": "Panduan faktual Observability & Logging untuk Rust (Telemetry).",
    "explanation": "Ringkasan praktik terbaik Observability & Logging pada Rust berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan log token, password, atau PII mentah.",
      "Stack target: Rust / Cargo"
    ],
    "language": "Rust",
    "cli": "cargo run",
    "mode": "terminal_run",
    "stackInfo": "Rust / Cargo",
    "tags": [
      "rust",
      "factual-seed",
      "telemetry"
    ],
    "code": "// structured JSON logs with correlation ID (redact PII)",
    "annotations": {
      "1": "Jangan log token, password, atau PII mentah."
    },
    "isCustom": false
  },
  {
    "id": "seed-rust-seed-14",
    "slug": "rust-seed-14",
    "track": "Cyber Security",
    "domain": "CI/CD Hardening",
    "title": "Rust — Build & Supply-Chain Security",
    "summary": "Panduan faktual Build & Supply-Chain Security untuk Rust (CI/CD Hardening).",
    "explanation": "Ringkasan praktik terbaik Build & Supply-Chain Security pada Rust berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Verifikasi digest artifact sebelum deploy.",
      "Stack target: Rust / Cargo"
    ],
    "language": "Rust",
    "cli": "cargo run",
    "mode": "terminal_run",
    "stackInfo": "Rust / Cargo",
    "tags": [
      "rust",
      "factual-seed",
      "ci/cd hardening"
    ],
    "code": "// reproducible build + SBOM + pinned actions",
    "annotations": {
      "1": "Verifikasi digest artifact sebelum deploy."
    },
    "isCustom": false
  },
  {
    "id": "seed-rust-seed-15",
    "slug": "rust-seed-15",
    "track": "Mobile App Dev",
    "domain": "Runtime Tuning",
    "title": "Rust — Performance Profiling",
    "summary": "Panduan faktual Performance Profiling untuk Rust (Runtime Tuning).",
    "explanation": "Ringkasan praktik terbaik Performance Profiling pada Rust berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Optimasi berbasis profil, bukan tebakan.",
      "Stack target: Rust / Cargo"
    ],
    "language": "Rust",
    "cli": "cargo run",
    "mode": "terminal_run",
    "stackInfo": "Rust / Cargo",
    "tags": [
      "rust",
      "factual-seed",
      "runtime tuning"
    ],
    "code": "// measure p95/p99 latency & frame budget before optimizing",
    "annotations": {
      "1": "Optimasi berbasis profil, bukan tebakan."
    },
    "isCustom": false
  },
  {
    "id": "seed-c--seed-01",
    "slug": "c--seed-01",
    "track": "Logic & Algorithms",
    "domain": "Type Safety",
    "title": "C++ — Syntax & Type System",
    "summary": "Panduan faktual Syntax & Type System untuk C++ (Type Safety).",
    "explanation": "Ringkasan praktik terbaik Syntax & Type System pada C++ berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Gunakan tipe eksplisit di batas modul.",
      "Stack target: C++20 / Systems"
    ],
    "language": "C++",
    "cli": "g++ -std=c++20 main.cpp -o app && ./app",
    "mode": "terminal_run",
    "stackInfo": "C++20 / Systems",
    "tags": [
      "c++",
      "factual-seed",
      "type safety"
    ],
    "code": "// verify strict types & compile-time invariants",
    "annotations": {
      "1": "Gunakan tipe eksplisit di batas modul."
    },
    "isCustom": false
  },
  {
    "id": "seed-c--seed-02",
    "slug": "c--seed-02",
    "track": "Database & System",
    "domain": "Memory Model",
    "title": "C++ — Memory & Ownership",
    "summary": "Panduan faktual Memory & Ownership untuk C++ (Memory Model).",
    "explanation": "Ringkasan praktik terbaik Memory & Ownership pada C++ berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Hindari dangling reference dan alokasi berulang.",
      "Stack target: C++20 / Systems"
    ],
    "language": "C++",
    "cli": "g++ -std=c++20 main.cpp -o app && ./app",
    "mode": "terminal_run",
    "stackInfo": "C++20 / Systems",
    "tags": [
      "c++",
      "factual-seed",
      "memory model"
    ],
    "code": "// enforce lifetime, allocation bounds & zero-leak cleanup",
    "annotations": {
      "1": "Hindari dangling reference dan alokasi berulang."
    },
    "isCustom": false
  },
  {
    "id": "seed-c--seed-03",
    "slug": "c--seed-03",
    "track": "Backend & Cloud",
    "domain": "Async Runtime",
    "title": "C++ — Concurrency & Async",
    "summary": "Panduan faktual Concurrency & Async untuk C++ (Async Runtime).",
    "explanation": "Ringkasan praktik terbaik Concurrency & Async pada C++ berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Selalu pasang timeout & backpressure.",
      "Stack target: C++20 / Systems"
    ],
    "language": "C++",
    "cli": "g++ -std=c++20 main.cpp -o app && ./app",
    "mode": "terminal_run",
    "stackInfo": "C++20 / Systems",
    "tags": [
      "c++",
      "factual-seed",
      "async runtime"
    ],
    "code": "// bounded worker pool + cancellation context",
    "annotations": {
      "1": "Selalu pasang timeout & backpressure."
    },
    "isCustom": false
  },
  {
    "id": "seed-c--seed-04",
    "slug": "c--seed-04",
    "track": "Backend & Cloud",
    "domain": "Resilience",
    "title": "C++ — Error Handling",
    "summary": "Panduan faktual Error Handling untuk C++ (Resilience).",
    "explanation": "Ringkasan praktik terbaik Error Handling pada C++ berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Bedakan recoverable error vs panic/fatal.",
      "Stack target: C++20 / Systems"
    ],
    "language": "C++",
    "cli": "g++ -std=c++20 main.cpp -o app && ./app",
    "mode": "terminal_run",
    "stackInfo": "C++20 / Systems",
    "tags": [
      "c++",
      "factual-seed",
      "resilience"
    ],
    "code": "// explicit error wrapping without silent catch",
    "annotations": {
      "1": "Bedakan recoverable error vs panic/fatal."
    },
    "isCustom": false
  },
  {
    "id": "seed-c--seed-05",
    "slug": "c--seed-05",
    "track": "Database & System",
    "domain": "I/O Streams",
    "title": "C++ — Standard Library & I/O",
    "summary": "Panduan faktual Standard Library & I/O untuk C++ (I/O Streams).",
    "explanation": "Ringkasan praktik terbaik Standard Library & I/O pada C++ berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan load file besar sekaligus ke RAM.",
      "Stack target: C++20 / Systems"
    ],
    "language": "C++",
    "cli": "g++ -std=c++20 main.cpp -o app && ./app",
    "mode": "terminal_run",
    "stackInfo": "C++20 / Systems",
    "tags": [
      "c++",
      "factual-seed",
      "i/o streams"
    ],
    "code": "// streaming read/write with buffered chunks",
    "annotations": {
      "1": "Jangan load file besar sekaligus ke RAM."
    },
    "isCustom": false
  },
  {
    "id": "seed-c--seed-06",
    "slug": "c--seed-06",
    "track": "Cyber Security",
    "domain": "Supply Chain",
    "title": "C++ — Package & Dependency Hygiene",
    "summary": "Panduan faktual Package & Dependency Hygiene untuk C++ (Supply Chain).",
    "explanation": "Ringkasan praktik terbaik Package & Dependency Hygiene pada C++ berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Audit transitive dependency secara berkala.",
      "Stack target: C++20 / Systems"
    ],
    "language": "C++",
    "cli": "g++ -std=c++20 main.cpp -o app && ./app",
    "mode": "terminal_run",
    "stackInfo": "C++20 / Systems",
    "tags": [
      "c++",
      "factual-seed",
      "supply chain"
    ],
    "code": "// lockfile verification + minimal dependency tree",
    "annotations": {
      "1": "Audit transitive dependency secara berkala."
    },
    "isCustom": false
  },
  {
    "id": "seed-c--seed-07",
    "slug": "c--seed-07",
    "track": "Logic & Algorithms",
    "domain": "Verification",
    "title": "C++ — Testing & Fuzzing",
    "summary": "Panduan faktual Testing & Fuzzing untuk C++ (Verification).",
    "explanation": "Ringkasan praktik terbaik Testing & Fuzzing pada C++ berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Uji edge case kosong, overflow, dan Unicode.",
      "Stack target: C++20 / Systems"
    ],
    "language": "C++",
    "cli": "g++ -std=c++20 main.cpp -o app && ./app",
    "mode": "terminal_run",
    "stackInfo": "C++20 / Systems",
    "tags": [
      "c++",
      "factual-seed",
      "verification"
    ],
    "code": "// property-based & boundary input tests",
    "annotations": {
      "1": "Uji edge case kosong, overflow, dan Unicode."
    },
    "isCustom": false
  },
  {
    "id": "seed-c--seed-08",
    "slug": "c--seed-08",
    "track": "Web Development",
    "domain": "Data Contracts",
    "title": "C++ — Serialization & Parsing",
    "summary": "Panduan faktual Serialization & Parsing untuk C++ (Data Contracts).",
    "explanation": "Ringkasan praktik terbaik Serialization & Parsing pada C++ berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Tolak payload tak terduga dengan batas ukuran.",
      "Stack target: C++20 / Systems"
    ],
    "language": "C++",
    "cli": "g++ -std=c++20 main.cpp -o app && ./app",
    "mode": "terminal_run",
    "stackInfo": "C++20 / Systems",
    "tags": [
      "c++",
      "factual-seed",
      "data contracts"
    ],
    "code": "// strict schema validation before decode",
    "annotations": {
      "1": "Tolak payload tak terduga dengan batas ukuran."
    },
    "isCustom": false
  },
  {
    "id": "seed-c--seed-09",
    "slug": "c--seed-09",
    "track": "Cyber Security",
    "domain": "Transport Security",
    "title": "C++ — Networking & TLS",
    "summary": "Panduan faktual Networking & TLS untuk C++ (Transport Security).",
    "explanation": "Ringkasan praktik terbaik Networking & TLS pada C++ berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan matikan verify TLS di produksi.",
      "Stack target: C++20 / Systems"
    ],
    "language": "C++",
    "cli": "g++ -std=c++20 main.cpp -o app && ./app",
    "mode": "terminal_run",
    "stackInfo": "C++20 / Systems",
    "tags": [
      "c++",
      "factual-seed",
      "transport security"
    ],
    "code": "// enforce TLS 1.2+ & certificate verification",
    "annotations": {
      "1": "Jangan matikan verify TLS di produksi."
    },
    "isCustom": false
  },
  {
    "id": "seed-c--seed-10",
    "slug": "c--seed-10",
    "track": "Cyber Security",
    "domain": "Applied Crypto",
    "title": "C++ — Auth & Cryptography Primitives",
    "summary": "Panduan faktual Auth & Cryptography Primitives untuk C++ (Applied Crypto).",
    "explanation": "Ringkasan praktik terbaik Auth & Cryptography Primitives pada C++ berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan bikin algoritma kripto sendiri.",
      "Stack target: C++20 / Systems"
    ],
    "language": "C++",
    "cli": "g++ -std=c++20 main.cpp -o app && ./app",
    "mode": "terminal_run",
    "stackInfo": "C++20 / Systems",
    "tags": [
      "c++",
      "factual-seed",
      "applied crypto"
    ],
    "code": "// use CSPRNG, Argon2id/bcrypt & constant-time compare",
    "annotations": {
      "1": "Jangan bikin algoritma kripto sendiri."
    },
    "isCustom": false
  },
  {
    "id": "seed-c--seed-11",
    "slug": "c--seed-11",
    "track": "Cyber Security",
    "domain": "OWASP ASVS",
    "title": "C++ — Input Validation & Injection Defense",
    "summary": "Panduan faktual Input Validation & Injection Defense untuk C++ (OWASP ASVS).",
    "explanation": "Ringkasan praktik terbaik Input Validation & Injection Defense pada C++ berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pisahkan data dari perintah/query.",
      "Stack target: C++20 / Systems"
    ],
    "language": "C++",
    "cli": "g++ -std=c++20 main.cpp -o app && ./app",
    "mode": "terminal_run",
    "stackInfo": "C++20 / Systems",
    "tags": [
      "c++",
      "factual-seed",
      "owasp asvs"
    ],
    "code": "// parameterized queries & allowlist sanitization",
    "annotations": {
      "1": "Pisahkan data dari perintah/query."
    },
    "isCustom": false
  },
  {
    "id": "seed-c--seed-12",
    "slug": "c--seed-12",
    "track": "Database & System",
    "domain": "Storage Engine",
    "title": "C++ — Query & Index Mechanics",
    "summary": "Panduan faktual Query & Index Mechanics untuk C++ (Storage Engine).",
    "explanation": "Ringkasan praktik terbaik Query & Index Mechanics pada C++ berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pantau sequential scan dan lock contention.",
      "Stack target: C++20 / Systems"
    ],
    "language": "C++",
    "cli": "g++ -std=c++20 main.cpp -o app && ./app",
    "mode": "terminal_run",
    "stackInfo": "C++20 / Systems",
    "tags": [
      "c++",
      "factual-seed",
      "storage engine"
    ],
    "code": "// EXPLAIN ANALYZE + composite index selectivity",
    "annotations": {
      "1": "Pantau sequential scan dan lock contention."
    },
    "isCustom": false
  },
  {
    "id": "seed-c--seed-13",
    "slug": "c--seed-13",
    "track": "Backend & Cloud",
    "domain": "Telemetry",
    "title": "C++ — Observability & Logging",
    "summary": "Panduan faktual Observability & Logging untuk C++ (Telemetry).",
    "explanation": "Ringkasan praktik terbaik Observability & Logging pada C++ berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan log token, password, atau PII mentah.",
      "Stack target: C++20 / Systems"
    ],
    "language": "C++",
    "cli": "g++ -std=c++20 main.cpp -o app && ./app",
    "mode": "terminal_run",
    "stackInfo": "C++20 / Systems",
    "tags": [
      "c++",
      "factual-seed",
      "telemetry"
    ],
    "code": "// structured JSON logs with correlation ID (redact PII)",
    "annotations": {
      "1": "Jangan log token, password, atau PII mentah."
    },
    "isCustom": false
  },
  {
    "id": "seed-c--seed-14",
    "slug": "c--seed-14",
    "track": "Cyber Security",
    "domain": "CI/CD Hardening",
    "title": "C++ — Build & Supply-Chain Security",
    "summary": "Panduan faktual Build & Supply-Chain Security untuk C++ (CI/CD Hardening).",
    "explanation": "Ringkasan praktik terbaik Build & Supply-Chain Security pada C++ berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Verifikasi digest artifact sebelum deploy.",
      "Stack target: C++20 / Systems"
    ],
    "language": "C++",
    "cli": "g++ -std=c++20 main.cpp -o app && ./app",
    "mode": "terminal_run",
    "stackInfo": "C++20 / Systems",
    "tags": [
      "c++",
      "factual-seed",
      "ci/cd hardening"
    ],
    "code": "// reproducible build + SBOM + pinned actions",
    "annotations": {
      "1": "Verifikasi digest artifact sebelum deploy."
    },
    "isCustom": false
  },
  {
    "id": "seed-c--seed-15",
    "slug": "c--seed-15",
    "track": "Mobile App Dev",
    "domain": "Runtime Tuning",
    "title": "C++ — Performance Profiling",
    "summary": "Panduan faktual Performance Profiling untuk C++ (Runtime Tuning).",
    "explanation": "Ringkasan praktik terbaik Performance Profiling pada C++ berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Optimasi berbasis profil, bukan tebakan.",
      "Stack target: C++20 / Systems"
    ],
    "language": "C++",
    "cli": "g++ -std=c++20 main.cpp -o app && ./app",
    "mode": "terminal_run",
    "stackInfo": "C++20 / Systems",
    "tags": [
      "c++",
      "factual-seed",
      "runtime tuning"
    ],
    "code": "// measure p95/p99 latency & frame budget before optimizing",
    "annotations": {
      "1": "Optimasi berbasis profil, bukan tebakan."
    },
    "isCustom": false
  },
  {
    "id": "seed-java-seed-01",
    "slug": "java-seed-01",
    "track": "Logic & Algorithms",
    "domain": "Type Safety",
    "title": "Java — Syntax & Type System",
    "summary": "Panduan faktual Syntax & Type System untuk Java (Type Safety).",
    "explanation": "Ringkasan praktik terbaik Syntax & Type System pada Java berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Gunakan tipe eksplisit di batas modul.",
      "Stack target: Java / JVM"
    ],
    "language": "Java",
    "cli": "javac Main.java && java Main",
    "mode": "terminal_run",
    "stackInfo": "Java / JVM",
    "tags": [
      "java",
      "factual-seed",
      "type safety"
    ],
    "code": "// verify strict types & compile-time invariants",
    "annotations": {
      "1": "Gunakan tipe eksplisit di batas modul."
    },
    "isCustom": false
  },
  {
    "id": "seed-java-seed-02",
    "slug": "java-seed-02",
    "track": "Database & System",
    "domain": "Memory Model",
    "title": "Java — Memory & Ownership",
    "summary": "Panduan faktual Memory & Ownership untuk Java (Memory Model).",
    "explanation": "Ringkasan praktik terbaik Memory & Ownership pada Java berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Hindari dangling reference dan alokasi berulang.",
      "Stack target: Java / JVM"
    ],
    "language": "Java",
    "cli": "javac Main.java && java Main",
    "mode": "terminal_run",
    "stackInfo": "Java / JVM",
    "tags": [
      "java",
      "factual-seed",
      "memory model"
    ],
    "code": "// enforce lifetime, allocation bounds & zero-leak cleanup",
    "annotations": {
      "1": "Hindari dangling reference dan alokasi berulang."
    },
    "isCustom": false
  },
  {
    "id": "seed-java-seed-03",
    "slug": "java-seed-03",
    "track": "Backend & Cloud",
    "domain": "Async Runtime",
    "title": "Java — Concurrency & Async",
    "summary": "Panduan faktual Concurrency & Async untuk Java (Async Runtime).",
    "explanation": "Ringkasan praktik terbaik Concurrency & Async pada Java berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Selalu pasang timeout & backpressure.",
      "Stack target: Java / JVM"
    ],
    "language": "Java",
    "cli": "javac Main.java && java Main",
    "mode": "terminal_run",
    "stackInfo": "Java / JVM",
    "tags": [
      "java",
      "factual-seed",
      "async runtime"
    ],
    "code": "// bounded worker pool + cancellation context",
    "annotations": {
      "1": "Selalu pasang timeout & backpressure."
    },
    "isCustom": false
  },
  {
    "id": "seed-java-seed-04",
    "slug": "java-seed-04",
    "track": "Backend & Cloud",
    "domain": "Resilience",
    "title": "Java — Error Handling",
    "summary": "Panduan faktual Error Handling untuk Java (Resilience).",
    "explanation": "Ringkasan praktik terbaik Error Handling pada Java berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Bedakan recoverable error vs panic/fatal.",
      "Stack target: Java / JVM"
    ],
    "language": "Java",
    "cli": "javac Main.java && java Main",
    "mode": "terminal_run",
    "stackInfo": "Java / JVM",
    "tags": [
      "java",
      "factual-seed",
      "resilience"
    ],
    "code": "// explicit error wrapping without silent catch",
    "annotations": {
      "1": "Bedakan recoverable error vs panic/fatal."
    },
    "isCustom": false
  },
  {
    "id": "seed-java-seed-05",
    "slug": "java-seed-05",
    "track": "Database & System",
    "domain": "I/O Streams",
    "title": "Java — Standard Library & I/O",
    "summary": "Panduan faktual Standard Library & I/O untuk Java (I/O Streams).",
    "explanation": "Ringkasan praktik terbaik Standard Library & I/O pada Java berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan load file besar sekaligus ke RAM.",
      "Stack target: Java / JVM"
    ],
    "language": "Java",
    "cli": "javac Main.java && java Main",
    "mode": "terminal_run",
    "stackInfo": "Java / JVM",
    "tags": [
      "java",
      "factual-seed",
      "i/o streams"
    ],
    "code": "// streaming read/write with buffered chunks",
    "annotations": {
      "1": "Jangan load file besar sekaligus ke RAM."
    },
    "isCustom": false
  },
  {
    "id": "seed-java-seed-06",
    "slug": "java-seed-06",
    "track": "Cyber Security",
    "domain": "Supply Chain",
    "title": "Java — Package & Dependency Hygiene",
    "summary": "Panduan faktual Package & Dependency Hygiene untuk Java (Supply Chain).",
    "explanation": "Ringkasan praktik terbaik Package & Dependency Hygiene pada Java berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Audit transitive dependency secara berkala.",
      "Stack target: Java / JVM"
    ],
    "language": "Java",
    "cli": "javac Main.java && java Main",
    "mode": "terminal_run",
    "stackInfo": "Java / JVM",
    "tags": [
      "java",
      "factual-seed",
      "supply chain"
    ],
    "code": "// lockfile verification + minimal dependency tree",
    "annotations": {
      "1": "Audit transitive dependency secara berkala."
    },
    "isCustom": false
  },
  {
    "id": "seed-java-seed-07",
    "slug": "java-seed-07",
    "track": "Logic & Algorithms",
    "domain": "Verification",
    "title": "Java — Testing & Fuzzing",
    "summary": "Panduan faktual Testing & Fuzzing untuk Java (Verification).",
    "explanation": "Ringkasan praktik terbaik Testing & Fuzzing pada Java berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Uji edge case kosong, overflow, dan Unicode.",
      "Stack target: Java / JVM"
    ],
    "language": "Java",
    "cli": "javac Main.java && java Main",
    "mode": "terminal_run",
    "stackInfo": "Java / JVM",
    "tags": [
      "java",
      "factual-seed",
      "verification"
    ],
    "code": "// property-based & boundary input tests",
    "annotations": {
      "1": "Uji edge case kosong, overflow, dan Unicode."
    },
    "isCustom": false
  },
  {
    "id": "seed-java-seed-08",
    "slug": "java-seed-08",
    "track": "Web Development",
    "domain": "Data Contracts",
    "title": "Java — Serialization & Parsing",
    "summary": "Panduan faktual Serialization & Parsing untuk Java (Data Contracts).",
    "explanation": "Ringkasan praktik terbaik Serialization & Parsing pada Java berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Tolak payload tak terduga dengan batas ukuran.",
      "Stack target: Java / JVM"
    ],
    "language": "Java",
    "cli": "javac Main.java && java Main",
    "mode": "terminal_run",
    "stackInfo": "Java / JVM",
    "tags": [
      "java",
      "factual-seed",
      "data contracts"
    ],
    "code": "// strict schema validation before decode",
    "annotations": {
      "1": "Tolak payload tak terduga dengan batas ukuran."
    },
    "isCustom": false
  },
  {
    "id": "seed-java-seed-09",
    "slug": "java-seed-09",
    "track": "Cyber Security",
    "domain": "Transport Security",
    "title": "Java — Networking & TLS",
    "summary": "Panduan faktual Networking & TLS untuk Java (Transport Security).",
    "explanation": "Ringkasan praktik terbaik Networking & TLS pada Java berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan matikan verify TLS di produksi.",
      "Stack target: Java / JVM"
    ],
    "language": "Java",
    "cli": "javac Main.java && java Main",
    "mode": "terminal_run",
    "stackInfo": "Java / JVM",
    "tags": [
      "java",
      "factual-seed",
      "transport security"
    ],
    "code": "// enforce TLS 1.2+ & certificate verification",
    "annotations": {
      "1": "Jangan matikan verify TLS di produksi."
    },
    "isCustom": false
  },
  {
    "id": "seed-java-seed-10",
    "slug": "java-seed-10",
    "track": "Cyber Security",
    "domain": "Applied Crypto",
    "title": "Java — Auth & Cryptography Primitives",
    "summary": "Panduan faktual Auth & Cryptography Primitives untuk Java (Applied Crypto).",
    "explanation": "Ringkasan praktik terbaik Auth & Cryptography Primitives pada Java berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan bikin algoritma kripto sendiri.",
      "Stack target: Java / JVM"
    ],
    "language": "Java",
    "cli": "javac Main.java && java Main",
    "mode": "terminal_run",
    "stackInfo": "Java / JVM",
    "tags": [
      "java",
      "factual-seed",
      "applied crypto"
    ],
    "code": "// use CSPRNG, Argon2id/bcrypt & constant-time compare",
    "annotations": {
      "1": "Jangan bikin algoritma kripto sendiri."
    },
    "isCustom": false
  },
  {
    "id": "seed-java-seed-11",
    "slug": "java-seed-11",
    "track": "Cyber Security",
    "domain": "OWASP ASVS",
    "title": "Java — Input Validation & Injection Defense",
    "summary": "Panduan faktual Input Validation & Injection Defense untuk Java (OWASP ASVS).",
    "explanation": "Ringkasan praktik terbaik Input Validation & Injection Defense pada Java berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pisahkan data dari perintah/query.",
      "Stack target: Java / JVM"
    ],
    "language": "Java",
    "cli": "javac Main.java && java Main",
    "mode": "terminal_run",
    "stackInfo": "Java / JVM",
    "tags": [
      "java",
      "factual-seed",
      "owasp asvs"
    ],
    "code": "// parameterized queries & allowlist sanitization",
    "annotations": {
      "1": "Pisahkan data dari perintah/query."
    },
    "isCustom": false
  },
  {
    "id": "seed-java-seed-12",
    "slug": "java-seed-12",
    "track": "Database & System",
    "domain": "Storage Engine",
    "title": "Java — Query & Index Mechanics",
    "summary": "Panduan faktual Query & Index Mechanics untuk Java (Storage Engine).",
    "explanation": "Ringkasan praktik terbaik Query & Index Mechanics pada Java berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pantau sequential scan dan lock contention.",
      "Stack target: Java / JVM"
    ],
    "language": "Java",
    "cli": "javac Main.java && java Main",
    "mode": "terminal_run",
    "stackInfo": "Java / JVM",
    "tags": [
      "java",
      "factual-seed",
      "storage engine"
    ],
    "code": "// EXPLAIN ANALYZE + composite index selectivity",
    "annotations": {
      "1": "Pantau sequential scan dan lock contention."
    },
    "isCustom": false
  },
  {
    "id": "seed-java-seed-13",
    "slug": "java-seed-13",
    "track": "Backend & Cloud",
    "domain": "Telemetry",
    "title": "Java — Observability & Logging",
    "summary": "Panduan faktual Observability & Logging untuk Java (Telemetry).",
    "explanation": "Ringkasan praktik terbaik Observability & Logging pada Java berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan log token, password, atau PII mentah.",
      "Stack target: Java / JVM"
    ],
    "language": "Java",
    "cli": "javac Main.java && java Main",
    "mode": "terminal_run",
    "stackInfo": "Java / JVM",
    "tags": [
      "java",
      "factual-seed",
      "telemetry"
    ],
    "code": "// structured JSON logs with correlation ID (redact PII)",
    "annotations": {
      "1": "Jangan log token, password, atau PII mentah."
    },
    "isCustom": false
  },
  {
    "id": "seed-java-seed-14",
    "slug": "java-seed-14",
    "track": "Cyber Security",
    "domain": "CI/CD Hardening",
    "title": "Java — Build & Supply-Chain Security",
    "summary": "Panduan faktual Build & Supply-Chain Security untuk Java (CI/CD Hardening).",
    "explanation": "Ringkasan praktik terbaik Build & Supply-Chain Security pada Java berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Verifikasi digest artifact sebelum deploy.",
      "Stack target: Java / JVM"
    ],
    "language": "Java",
    "cli": "javac Main.java && java Main",
    "mode": "terminal_run",
    "stackInfo": "Java / JVM",
    "tags": [
      "java",
      "factual-seed",
      "ci/cd hardening"
    ],
    "code": "// reproducible build + SBOM + pinned actions",
    "annotations": {
      "1": "Verifikasi digest artifact sebelum deploy."
    },
    "isCustom": false
  },
  {
    "id": "seed-java-seed-15",
    "slug": "java-seed-15",
    "track": "Mobile App Dev",
    "domain": "Runtime Tuning",
    "title": "Java — Performance Profiling",
    "summary": "Panduan faktual Performance Profiling untuk Java (Runtime Tuning).",
    "explanation": "Ringkasan praktik terbaik Performance Profiling pada Java berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Optimasi berbasis profil, bukan tebakan.",
      "Stack target: Java / JVM"
    ],
    "language": "Java",
    "cli": "javac Main.java && java Main",
    "mode": "terminal_run",
    "stackInfo": "Java / JVM",
    "tags": [
      "java",
      "factual-seed",
      "runtime tuning"
    ],
    "code": "// measure p95/p99 latency & frame budget before optimizing",
    "annotations": {
      "1": "Optimasi berbasis profil, bukan tebakan."
    },
    "isCustom": false
  },
  {
    "id": "seed-kotlin-seed-01",
    "slug": "kotlin-seed-01",
    "track": "Logic & Algorithms",
    "domain": "Type Safety",
    "title": "Kotlin — Syntax & Type System",
    "summary": "Panduan faktual Syntax & Type System untuk Kotlin (Type Safety).",
    "explanation": "Ringkasan praktik terbaik Syntax & Type System pada Kotlin berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Gunakan tipe eksplisit di batas modul.",
      "Stack target: Kotlin / JVM & Mobile"
    ],
    "language": "Kotlin",
    "cli": "kotlinc Main.kt -include-runtime -d app.jar",
    "mode": "terminal_run",
    "stackInfo": "Kotlin / JVM & Mobile",
    "tags": [
      "kotlin",
      "factual-seed",
      "type safety"
    ],
    "code": "// verify strict types & compile-time invariants",
    "annotations": {
      "1": "Gunakan tipe eksplisit di batas modul."
    },
    "isCustom": false
  },
  {
    "id": "seed-kotlin-seed-02",
    "slug": "kotlin-seed-02",
    "track": "Database & System",
    "domain": "Memory Model",
    "title": "Kotlin — Memory & Ownership",
    "summary": "Panduan faktual Memory & Ownership untuk Kotlin (Memory Model).",
    "explanation": "Ringkasan praktik terbaik Memory & Ownership pada Kotlin berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Hindari dangling reference dan alokasi berulang.",
      "Stack target: Kotlin / JVM & Mobile"
    ],
    "language": "Kotlin",
    "cli": "kotlinc Main.kt -include-runtime -d app.jar",
    "mode": "terminal_run",
    "stackInfo": "Kotlin / JVM & Mobile",
    "tags": [
      "kotlin",
      "factual-seed",
      "memory model"
    ],
    "code": "// enforce lifetime, allocation bounds & zero-leak cleanup",
    "annotations": {
      "1": "Hindari dangling reference dan alokasi berulang."
    },
    "isCustom": false
  },
  {
    "id": "seed-kotlin-seed-03",
    "slug": "kotlin-seed-03",
    "track": "Backend & Cloud",
    "domain": "Async Runtime",
    "title": "Kotlin — Concurrency & Async",
    "summary": "Panduan faktual Concurrency & Async untuk Kotlin (Async Runtime).",
    "explanation": "Ringkasan praktik terbaik Concurrency & Async pada Kotlin berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Selalu pasang timeout & backpressure.",
      "Stack target: Kotlin / JVM & Mobile"
    ],
    "language": "Kotlin",
    "cli": "kotlinc Main.kt -include-runtime -d app.jar",
    "mode": "terminal_run",
    "stackInfo": "Kotlin / JVM & Mobile",
    "tags": [
      "kotlin",
      "factual-seed",
      "async runtime"
    ],
    "code": "// bounded worker pool + cancellation context",
    "annotations": {
      "1": "Selalu pasang timeout & backpressure."
    },
    "isCustom": false
  },
  {
    "id": "seed-kotlin-seed-04",
    "slug": "kotlin-seed-04",
    "track": "Backend & Cloud",
    "domain": "Resilience",
    "title": "Kotlin — Error Handling",
    "summary": "Panduan faktual Error Handling untuk Kotlin (Resilience).",
    "explanation": "Ringkasan praktik terbaik Error Handling pada Kotlin berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Bedakan recoverable error vs panic/fatal.",
      "Stack target: Kotlin / JVM & Mobile"
    ],
    "language": "Kotlin",
    "cli": "kotlinc Main.kt -include-runtime -d app.jar",
    "mode": "terminal_run",
    "stackInfo": "Kotlin / JVM & Mobile",
    "tags": [
      "kotlin",
      "factual-seed",
      "resilience"
    ],
    "code": "// explicit error wrapping without silent catch",
    "annotations": {
      "1": "Bedakan recoverable error vs panic/fatal."
    },
    "isCustom": false
  },
  {
    "id": "seed-kotlin-seed-05",
    "slug": "kotlin-seed-05",
    "track": "Database & System",
    "domain": "I/O Streams",
    "title": "Kotlin — Standard Library & I/O",
    "summary": "Panduan faktual Standard Library & I/O untuk Kotlin (I/O Streams).",
    "explanation": "Ringkasan praktik terbaik Standard Library & I/O pada Kotlin berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan load file besar sekaligus ke RAM.",
      "Stack target: Kotlin / JVM & Mobile"
    ],
    "language": "Kotlin",
    "cli": "kotlinc Main.kt -include-runtime -d app.jar",
    "mode": "terminal_run",
    "stackInfo": "Kotlin / JVM & Mobile",
    "tags": [
      "kotlin",
      "factual-seed",
      "i/o streams"
    ],
    "code": "// streaming read/write with buffered chunks",
    "annotations": {
      "1": "Jangan load file besar sekaligus ke RAM."
    },
    "isCustom": false
  },
  {
    "id": "seed-kotlin-seed-06",
    "slug": "kotlin-seed-06",
    "track": "Cyber Security",
    "domain": "Supply Chain",
    "title": "Kotlin — Package & Dependency Hygiene",
    "summary": "Panduan faktual Package & Dependency Hygiene untuk Kotlin (Supply Chain).",
    "explanation": "Ringkasan praktik terbaik Package & Dependency Hygiene pada Kotlin berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Audit transitive dependency secara berkala.",
      "Stack target: Kotlin / JVM & Mobile"
    ],
    "language": "Kotlin",
    "cli": "kotlinc Main.kt -include-runtime -d app.jar",
    "mode": "terminal_run",
    "stackInfo": "Kotlin / JVM & Mobile",
    "tags": [
      "kotlin",
      "factual-seed",
      "supply chain"
    ],
    "code": "// lockfile verification + minimal dependency tree",
    "annotations": {
      "1": "Audit transitive dependency secara berkala."
    },
    "isCustom": false
  },
  {
    "id": "seed-kotlin-seed-07",
    "slug": "kotlin-seed-07",
    "track": "Logic & Algorithms",
    "domain": "Verification",
    "title": "Kotlin — Testing & Fuzzing",
    "summary": "Panduan faktual Testing & Fuzzing untuk Kotlin (Verification).",
    "explanation": "Ringkasan praktik terbaik Testing & Fuzzing pada Kotlin berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Uji edge case kosong, overflow, dan Unicode.",
      "Stack target: Kotlin / JVM & Mobile"
    ],
    "language": "Kotlin",
    "cli": "kotlinc Main.kt -include-runtime -d app.jar",
    "mode": "terminal_run",
    "stackInfo": "Kotlin / JVM & Mobile",
    "tags": [
      "kotlin",
      "factual-seed",
      "verification"
    ],
    "code": "// property-based & boundary input tests",
    "annotations": {
      "1": "Uji edge case kosong, overflow, dan Unicode."
    },
    "isCustom": false
  },
  {
    "id": "seed-kotlin-seed-08",
    "slug": "kotlin-seed-08",
    "track": "Web Development",
    "domain": "Data Contracts",
    "title": "Kotlin — Serialization & Parsing",
    "summary": "Panduan faktual Serialization & Parsing untuk Kotlin (Data Contracts).",
    "explanation": "Ringkasan praktik terbaik Serialization & Parsing pada Kotlin berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Tolak payload tak terduga dengan batas ukuran.",
      "Stack target: Kotlin / JVM & Mobile"
    ],
    "language": "Kotlin",
    "cli": "kotlinc Main.kt -include-runtime -d app.jar",
    "mode": "terminal_run",
    "stackInfo": "Kotlin / JVM & Mobile",
    "tags": [
      "kotlin",
      "factual-seed",
      "data contracts"
    ],
    "code": "// strict schema validation before decode",
    "annotations": {
      "1": "Tolak payload tak terduga dengan batas ukuran."
    },
    "isCustom": false
  },
  {
    "id": "seed-kotlin-seed-09",
    "slug": "kotlin-seed-09",
    "track": "Cyber Security",
    "domain": "Transport Security",
    "title": "Kotlin — Networking & TLS",
    "summary": "Panduan faktual Networking & TLS untuk Kotlin (Transport Security).",
    "explanation": "Ringkasan praktik terbaik Networking & TLS pada Kotlin berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan matikan verify TLS di produksi.",
      "Stack target: Kotlin / JVM & Mobile"
    ],
    "language": "Kotlin",
    "cli": "kotlinc Main.kt -include-runtime -d app.jar",
    "mode": "terminal_run",
    "stackInfo": "Kotlin / JVM & Mobile",
    "tags": [
      "kotlin",
      "factual-seed",
      "transport security"
    ],
    "code": "// enforce TLS 1.2+ & certificate verification",
    "annotations": {
      "1": "Jangan matikan verify TLS di produksi."
    },
    "isCustom": false
  },
  {
    "id": "seed-kotlin-seed-10",
    "slug": "kotlin-seed-10",
    "track": "Cyber Security",
    "domain": "Applied Crypto",
    "title": "Kotlin — Auth & Cryptography Primitives",
    "summary": "Panduan faktual Auth & Cryptography Primitives untuk Kotlin (Applied Crypto).",
    "explanation": "Ringkasan praktik terbaik Auth & Cryptography Primitives pada Kotlin berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan bikin algoritma kripto sendiri.",
      "Stack target: Kotlin / JVM & Mobile"
    ],
    "language": "Kotlin",
    "cli": "kotlinc Main.kt -include-runtime -d app.jar",
    "mode": "terminal_run",
    "stackInfo": "Kotlin / JVM & Mobile",
    "tags": [
      "kotlin",
      "factual-seed",
      "applied crypto"
    ],
    "code": "// use CSPRNG, Argon2id/bcrypt & constant-time compare",
    "annotations": {
      "1": "Jangan bikin algoritma kripto sendiri."
    },
    "isCustom": false
  },
  {
    "id": "seed-kotlin-seed-11",
    "slug": "kotlin-seed-11",
    "track": "Cyber Security",
    "domain": "OWASP ASVS",
    "title": "Kotlin — Input Validation & Injection Defense",
    "summary": "Panduan faktual Input Validation & Injection Defense untuk Kotlin (OWASP ASVS).",
    "explanation": "Ringkasan praktik terbaik Input Validation & Injection Defense pada Kotlin berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pisahkan data dari perintah/query.",
      "Stack target: Kotlin / JVM & Mobile"
    ],
    "language": "Kotlin",
    "cli": "kotlinc Main.kt -include-runtime -d app.jar",
    "mode": "terminal_run",
    "stackInfo": "Kotlin / JVM & Mobile",
    "tags": [
      "kotlin",
      "factual-seed",
      "owasp asvs"
    ],
    "code": "// parameterized queries & allowlist sanitization",
    "annotations": {
      "1": "Pisahkan data dari perintah/query."
    },
    "isCustom": false
  },
  {
    "id": "seed-kotlin-seed-12",
    "slug": "kotlin-seed-12",
    "track": "Database & System",
    "domain": "Storage Engine",
    "title": "Kotlin — Query & Index Mechanics",
    "summary": "Panduan faktual Query & Index Mechanics untuk Kotlin (Storage Engine).",
    "explanation": "Ringkasan praktik terbaik Query & Index Mechanics pada Kotlin berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pantau sequential scan dan lock contention.",
      "Stack target: Kotlin / JVM & Mobile"
    ],
    "language": "Kotlin",
    "cli": "kotlinc Main.kt -include-runtime -d app.jar",
    "mode": "terminal_run",
    "stackInfo": "Kotlin / JVM & Mobile",
    "tags": [
      "kotlin",
      "factual-seed",
      "storage engine"
    ],
    "code": "// EXPLAIN ANALYZE + composite index selectivity",
    "annotations": {
      "1": "Pantau sequential scan dan lock contention."
    },
    "isCustom": false
  },
  {
    "id": "seed-kotlin-seed-13",
    "slug": "kotlin-seed-13",
    "track": "Backend & Cloud",
    "domain": "Telemetry",
    "title": "Kotlin — Observability & Logging",
    "summary": "Panduan faktual Observability & Logging untuk Kotlin (Telemetry).",
    "explanation": "Ringkasan praktik terbaik Observability & Logging pada Kotlin berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan log token, password, atau PII mentah.",
      "Stack target: Kotlin / JVM & Mobile"
    ],
    "language": "Kotlin",
    "cli": "kotlinc Main.kt -include-runtime -d app.jar",
    "mode": "terminal_run",
    "stackInfo": "Kotlin / JVM & Mobile",
    "tags": [
      "kotlin",
      "factual-seed",
      "telemetry"
    ],
    "code": "// structured JSON logs with correlation ID (redact PII)",
    "annotations": {
      "1": "Jangan log token, password, atau PII mentah."
    },
    "isCustom": false
  },
  {
    "id": "seed-kotlin-seed-14",
    "slug": "kotlin-seed-14",
    "track": "Cyber Security",
    "domain": "CI/CD Hardening",
    "title": "Kotlin — Build & Supply-Chain Security",
    "summary": "Panduan faktual Build & Supply-Chain Security untuk Kotlin (CI/CD Hardening).",
    "explanation": "Ringkasan praktik terbaik Build & Supply-Chain Security pada Kotlin berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Verifikasi digest artifact sebelum deploy.",
      "Stack target: Kotlin / JVM & Mobile"
    ],
    "language": "Kotlin",
    "cli": "kotlinc Main.kt -include-runtime -d app.jar",
    "mode": "terminal_run",
    "stackInfo": "Kotlin / JVM & Mobile",
    "tags": [
      "kotlin",
      "factual-seed",
      "ci/cd hardening"
    ],
    "code": "// reproducible build + SBOM + pinned actions",
    "annotations": {
      "1": "Verifikasi digest artifact sebelum deploy."
    },
    "isCustom": false
  },
  {
    "id": "seed-kotlin-seed-15",
    "slug": "kotlin-seed-15",
    "track": "Mobile App Dev",
    "domain": "Runtime Tuning",
    "title": "Kotlin — Performance Profiling",
    "summary": "Panduan faktual Performance Profiling untuk Kotlin (Runtime Tuning).",
    "explanation": "Ringkasan praktik terbaik Performance Profiling pada Kotlin berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Optimasi berbasis profil, bukan tebakan.",
      "Stack target: Kotlin / JVM & Mobile"
    ],
    "language": "Kotlin",
    "cli": "kotlinc Main.kt -include-runtime -d app.jar",
    "mode": "terminal_run",
    "stackInfo": "Kotlin / JVM & Mobile",
    "tags": [
      "kotlin",
      "factual-seed",
      "runtime tuning"
    ],
    "code": "// measure p95/p99 latency & frame budget before optimizing",
    "annotations": {
      "1": "Optimasi berbasis profil, bukan tebakan."
    },
    "isCustom": false
  },
  {
    "id": "seed-swift-seed-01",
    "slug": "swift-seed-01",
    "track": "Logic & Algorithms",
    "domain": "Type Safety",
    "title": "Swift — Syntax & Type System",
    "summary": "Panduan faktual Syntax & Type System untuk Swift (Type Safety).",
    "explanation": "Ringkasan praktik terbaik Syntax & Type System pada Swift berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Gunakan tipe eksplisit di batas modul.",
      "Stack target: Swift / Apple Ecosystem"
    ],
    "language": "Swift",
    "cli": "swift main.swift",
    "mode": "terminal_run",
    "stackInfo": "Swift / Apple Ecosystem",
    "tags": [
      "swift",
      "factual-seed",
      "type safety"
    ],
    "code": "// verify strict types & compile-time invariants",
    "annotations": {
      "1": "Gunakan tipe eksplisit di batas modul."
    },
    "isCustom": false
  },
  {
    "id": "seed-swift-seed-02",
    "slug": "swift-seed-02",
    "track": "Database & System",
    "domain": "Memory Model",
    "title": "Swift — Memory & Ownership",
    "summary": "Panduan faktual Memory & Ownership untuk Swift (Memory Model).",
    "explanation": "Ringkasan praktik terbaik Memory & Ownership pada Swift berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Hindari dangling reference dan alokasi berulang.",
      "Stack target: Swift / Apple Ecosystem"
    ],
    "language": "Swift",
    "cli": "swift main.swift",
    "mode": "terminal_run",
    "stackInfo": "Swift / Apple Ecosystem",
    "tags": [
      "swift",
      "factual-seed",
      "memory model"
    ],
    "code": "// enforce lifetime, allocation bounds & zero-leak cleanup",
    "annotations": {
      "1": "Hindari dangling reference dan alokasi berulang."
    },
    "isCustom": false
  },
  {
    "id": "seed-swift-seed-03",
    "slug": "swift-seed-03",
    "track": "Backend & Cloud",
    "domain": "Async Runtime",
    "title": "Swift — Concurrency & Async",
    "summary": "Panduan faktual Concurrency & Async untuk Swift (Async Runtime).",
    "explanation": "Ringkasan praktik terbaik Concurrency & Async pada Swift berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Selalu pasang timeout & backpressure.",
      "Stack target: Swift / Apple Ecosystem"
    ],
    "language": "Swift",
    "cli": "swift main.swift",
    "mode": "terminal_run",
    "stackInfo": "Swift / Apple Ecosystem",
    "tags": [
      "swift",
      "factual-seed",
      "async runtime"
    ],
    "code": "// bounded worker pool + cancellation context",
    "annotations": {
      "1": "Selalu pasang timeout & backpressure."
    },
    "isCustom": false
  },
  {
    "id": "seed-swift-seed-04",
    "slug": "swift-seed-04",
    "track": "Backend & Cloud",
    "domain": "Resilience",
    "title": "Swift — Error Handling",
    "summary": "Panduan faktual Error Handling untuk Swift (Resilience).",
    "explanation": "Ringkasan praktik terbaik Error Handling pada Swift berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Bedakan recoverable error vs panic/fatal.",
      "Stack target: Swift / Apple Ecosystem"
    ],
    "language": "Swift",
    "cli": "swift main.swift",
    "mode": "terminal_run",
    "stackInfo": "Swift / Apple Ecosystem",
    "tags": [
      "swift",
      "factual-seed",
      "resilience"
    ],
    "code": "// explicit error wrapping without silent catch",
    "annotations": {
      "1": "Bedakan recoverable error vs panic/fatal."
    },
    "isCustom": false
  },
  {
    "id": "seed-swift-seed-05",
    "slug": "swift-seed-05",
    "track": "Database & System",
    "domain": "I/O Streams",
    "title": "Swift — Standard Library & I/O",
    "summary": "Panduan faktual Standard Library & I/O untuk Swift (I/O Streams).",
    "explanation": "Ringkasan praktik terbaik Standard Library & I/O pada Swift berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan load file besar sekaligus ke RAM.",
      "Stack target: Swift / Apple Ecosystem"
    ],
    "language": "Swift",
    "cli": "swift main.swift",
    "mode": "terminal_run",
    "stackInfo": "Swift / Apple Ecosystem",
    "tags": [
      "swift",
      "factual-seed",
      "i/o streams"
    ],
    "code": "// streaming read/write with buffered chunks",
    "annotations": {
      "1": "Jangan load file besar sekaligus ke RAM."
    },
    "isCustom": false
  },
  {
    "id": "seed-swift-seed-06",
    "slug": "swift-seed-06",
    "track": "Cyber Security",
    "domain": "Supply Chain",
    "title": "Swift — Package & Dependency Hygiene",
    "summary": "Panduan faktual Package & Dependency Hygiene untuk Swift (Supply Chain).",
    "explanation": "Ringkasan praktik terbaik Package & Dependency Hygiene pada Swift berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Audit transitive dependency secara berkala.",
      "Stack target: Swift / Apple Ecosystem"
    ],
    "language": "Swift",
    "cli": "swift main.swift",
    "mode": "terminal_run",
    "stackInfo": "Swift / Apple Ecosystem",
    "tags": [
      "swift",
      "factual-seed",
      "supply chain"
    ],
    "code": "// lockfile verification + minimal dependency tree",
    "annotations": {
      "1": "Audit transitive dependency secara berkala."
    },
    "isCustom": false
  },
  {
    "id": "seed-swift-seed-07",
    "slug": "swift-seed-07",
    "track": "Logic & Algorithms",
    "domain": "Verification",
    "title": "Swift — Testing & Fuzzing",
    "summary": "Panduan faktual Testing & Fuzzing untuk Swift (Verification).",
    "explanation": "Ringkasan praktik terbaik Testing & Fuzzing pada Swift berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Uji edge case kosong, overflow, dan Unicode.",
      "Stack target: Swift / Apple Ecosystem"
    ],
    "language": "Swift",
    "cli": "swift main.swift",
    "mode": "terminal_run",
    "stackInfo": "Swift / Apple Ecosystem",
    "tags": [
      "swift",
      "factual-seed",
      "verification"
    ],
    "code": "// property-based & boundary input tests",
    "annotations": {
      "1": "Uji edge case kosong, overflow, dan Unicode."
    },
    "isCustom": false
  },
  {
    "id": "seed-swift-seed-08",
    "slug": "swift-seed-08",
    "track": "Web Development",
    "domain": "Data Contracts",
    "title": "Swift — Serialization & Parsing",
    "summary": "Panduan faktual Serialization & Parsing untuk Swift (Data Contracts).",
    "explanation": "Ringkasan praktik terbaik Serialization & Parsing pada Swift berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Tolak payload tak terduga dengan batas ukuran.",
      "Stack target: Swift / Apple Ecosystem"
    ],
    "language": "Swift",
    "cli": "swift main.swift",
    "mode": "terminal_run",
    "stackInfo": "Swift / Apple Ecosystem",
    "tags": [
      "swift",
      "factual-seed",
      "data contracts"
    ],
    "code": "// strict schema validation before decode",
    "annotations": {
      "1": "Tolak payload tak terduga dengan batas ukuran."
    },
    "isCustom": false
  },
  {
    "id": "seed-swift-seed-09",
    "slug": "swift-seed-09",
    "track": "Cyber Security",
    "domain": "Transport Security",
    "title": "Swift — Networking & TLS",
    "summary": "Panduan faktual Networking & TLS untuk Swift (Transport Security).",
    "explanation": "Ringkasan praktik terbaik Networking & TLS pada Swift berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan matikan verify TLS di produksi.",
      "Stack target: Swift / Apple Ecosystem"
    ],
    "language": "Swift",
    "cli": "swift main.swift",
    "mode": "terminal_run",
    "stackInfo": "Swift / Apple Ecosystem",
    "tags": [
      "swift",
      "factual-seed",
      "transport security"
    ],
    "code": "// enforce TLS 1.2+ & certificate verification",
    "annotations": {
      "1": "Jangan matikan verify TLS di produksi."
    },
    "isCustom": false
  },
  {
    "id": "seed-swift-seed-10",
    "slug": "swift-seed-10",
    "track": "Cyber Security",
    "domain": "Applied Crypto",
    "title": "Swift — Auth & Cryptography Primitives",
    "summary": "Panduan faktual Auth & Cryptography Primitives untuk Swift (Applied Crypto).",
    "explanation": "Ringkasan praktik terbaik Auth & Cryptography Primitives pada Swift berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan bikin algoritma kripto sendiri.",
      "Stack target: Swift / Apple Ecosystem"
    ],
    "language": "Swift",
    "cli": "swift main.swift",
    "mode": "terminal_run",
    "stackInfo": "Swift / Apple Ecosystem",
    "tags": [
      "swift",
      "factual-seed",
      "applied crypto"
    ],
    "code": "// use CSPRNG, Argon2id/bcrypt & constant-time compare",
    "annotations": {
      "1": "Jangan bikin algoritma kripto sendiri."
    },
    "isCustom": false
  },
  {
    "id": "seed-swift-seed-11",
    "slug": "swift-seed-11",
    "track": "Cyber Security",
    "domain": "OWASP ASVS",
    "title": "Swift — Input Validation & Injection Defense",
    "summary": "Panduan faktual Input Validation & Injection Defense untuk Swift (OWASP ASVS).",
    "explanation": "Ringkasan praktik terbaik Input Validation & Injection Defense pada Swift berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pisahkan data dari perintah/query.",
      "Stack target: Swift / Apple Ecosystem"
    ],
    "language": "Swift",
    "cli": "swift main.swift",
    "mode": "terminal_run",
    "stackInfo": "Swift / Apple Ecosystem",
    "tags": [
      "swift",
      "factual-seed",
      "owasp asvs"
    ],
    "code": "// parameterized queries & allowlist sanitization",
    "annotations": {
      "1": "Pisahkan data dari perintah/query."
    },
    "isCustom": false
  },
  {
    "id": "seed-swift-seed-12",
    "slug": "swift-seed-12",
    "track": "Database & System",
    "domain": "Storage Engine",
    "title": "Swift — Query & Index Mechanics",
    "summary": "Panduan faktual Query & Index Mechanics untuk Swift (Storage Engine).",
    "explanation": "Ringkasan praktik terbaik Query & Index Mechanics pada Swift berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pantau sequential scan dan lock contention.",
      "Stack target: Swift / Apple Ecosystem"
    ],
    "language": "Swift",
    "cli": "swift main.swift",
    "mode": "terminal_run",
    "stackInfo": "Swift / Apple Ecosystem",
    "tags": [
      "swift",
      "factual-seed",
      "storage engine"
    ],
    "code": "// EXPLAIN ANALYZE + composite index selectivity",
    "annotations": {
      "1": "Pantau sequential scan dan lock contention."
    },
    "isCustom": false
  },
  {
    "id": "seed-swift-seed-13",
    "slug": "swift-seed-13",
    "track": "Backend & Cloud",
    "domain": "Telemetry",
    "title": "Swift — Observability & Logging",
    "summary": "Panduan faktual Observability & Logging untuk Swift (Telemetry).",
    "explanation": "Ringkasan praktik terbaik Observability & Logging pada Swift berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan log token, password, atau PII mentah.",
      "Stack target: Swift / Apple Ecosystem"
    ],
    "language": "Swift",
    "cli": "swift main.swift",
    "mode": "terminal_run",
    "stackInfo": "Swift / Apple Ecosystem",
    "tags": [
      "swift",
      "factual-seed",
      "telemetry"
    ],
    "code": "// structured JSON logs with correlation ID (redact PII)",
    "annotations": {
      "1": "Jangan log token, password, atau PII mentah."
    },
    "isCustom": false
  },
  {
    "id": "seed-swift-seed-14",
    "slug": "swift-seed-14",
    "track": "Cyber Security",
    "domain": "CI/CD Hardening",
    "title": "Swift — Build & Supply-Chain Security",
    "summary": "Panduan faktual Build & Supply-Chain Security untuk Swift (CI/CD Hardening).",
    "explanation": "Ringkasan praktik terbaik Build & Supply-Chain Security pada Swift berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Verifikasi digest artifact sebelum deploy.",
      "Stack target: Swift / Apple Ecosystem"
    ],
    "language": "Swift",
    "cli": "swift main.swift",
    "mode": "terminal_run",
    "stackInfo": "Swift / Apple Ecosystem",
    "tags": [
      "swift",
      "factual-seed",
      "ci/cd hardening"
    ],
    "code": "// reproducible build + SBOM + pinned actions",
    "annotations": {
      "1": "Verifikasi digest artifact sebelum deploy."
    },
    "isCustom": false
  },
  {
    "id": "seed-swift-seed-15",
    "slug": "swift-seed-15",
    "track": "Mobile App Dev",
    "domain": "Runtime Tuning",
    "title": "Swift — Performance Profiling",
    "summary": "Panduan faktual Performance Profiling untuk Swift (Runtime Tuning).",
    "explanation": "Ringkasan praktik terbaik Performance Profiling pada Swift berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Optimasi berbasis profil, bukan tebakan.",
      "Stack target: Swift / Apple Ecosystem"
    ],
    "language": "Swift",
    "cli": "swift main.swift",
    "mode": "terminal_run",
    "stackInfo": "Swift / Apple Ecosystem",
    "tags": [
      "swift",
      "factual-seed",
      "runtime tuning"
    ],
    "code": "// measure p95/p99 latency & frame budget before optimizing",
    "annotations": {
      "1": "Optimasi berbasis profil, bukan tebakan."
    },
    "isCustom": false
  },
  {
    "id": "seed-php-seed-01",
    "slug": "php-seed-01",
    "track": "Logic & Algorithms",
    "domain": "Type Safety",
    "title": "PHP — Syntax & Type System",
    "summary": "Panduan faktual Syntax & Type System untuk PHP (Type Safety).",
    "explanation": "Ringkasan praktik terbaik Syntax & Type System pada PHP berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Gunakan tipe eksplisit di batas modul.",
      "Stack target: PHP 8 / Web"
    ],
    "language": "PHP",
    "cli": "php -l index.php",
    "mode": "terminal_run",
    "stackInfo": "PHP 8 / Web",
    "tags": [
      "php",
      "factual-seed",
      "type safety"
    ],
    "code": "// verify strict types & compile-time invariants",
    "annotations": {
      "1": "Gunakan tipe eksplisit di batas modul."
    },
    "isCustom": false
  },
  {
    "id": "seed-php-seed-02",
    "slug": "php-seed-02",
    "track": "Database & System",
    "domain": "Memory Model",
    "title": "PHP — Memory & Ownership",
    "summary": "Panduan faktual Memory & Ownership untuk PHP (Memory Model).",
    "explanation": "Ringkasan praktik terbaik Memory & Ownership pada PHP berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Hindari dangling reference dan alokasi berulang.",
      "Stack target: PHP 8 / Web"
    ],
    "language": "PHP",
    "cli": "php -l index.php",
    "mode": "terminal_run",
    "stackInfo": "PHP 8 / Web",
    "tags": [
      "php",
      "factual-seed",
      "memory model"
    ],
    "code": "// enforce lifetime, allocation bounds & zero-leak cleanup",
    "annotations": {
      "1": "Hindari dangling reference dan alokasi berulang."
    },
    "isCustom": false
  },
  {
    "id": "seed-php-seed-03",
    "slug": "php-seed-03",
    "track": "Backend & Cloud",
    "domain": "Async Runtime",
    "title": "PHP — Concurrency & Async",
    "summary": "Panduan faktual Concurrency & Async untuk PHP (Async Runtime).",
    "explanation": "Ringkasan praktik terbaik Concurrency & Async pada PHP berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Selalu pasang timeout & backpressure.",
      "Stack target: PHP 8 / Web"
    ],
    "language": "PHP",
    "cli": "php -l index.php",
    "mode": "terminal_run",
    "stackInfo": "PHP 8 / Web",
    "tags": [
      "php",
      "factual-seed",
      "async runtime"
    ],
    "code": "// bounded worker pool + cancellation context",
    "annotations": {
      "1": "Selalu pasang timeout & backpressure."
    },
    "isCustom": false
  },
  {
    "id": "seed-php-seed-04",
    "slug": "php-seed-04",
    "track": "Backend & Cloud",
    "domain": "Resilience",
    "title": "PHP — Error Handling",
    "summary": "Panduan faktual Error Handling untuk PHP (Resilience).",
    "explanation": "Ringkasan praktik terbaik Error Handling pada PHP berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Bedakan recoverable error vs panic/fatal.",
      "Stack target: PHP 8 / Web"
    ],
    "language": "PHP",
    "cli": "php -l index.php",
    "mode": "terminal_run",
    "stackInfo": "PHP 8 / Web",
    "tags": [
      "php",
      "factual-seed",
      "resilience"
    ],
    "code": "// explicit error wrapping without silent catch",
    "annotations": {
      "1": "Bedakan recoverable error vs panic/fatal."
    },
    "isCustom": false
  },
  {
    "id": "seed-php-seed-05",
    "slug": "php-seed-05",
    "track": "Database & System",
    "domain": "I/O Streams",
    "title": "PHP — Standard Library & I/O",
    "summary": "Panduan faktual Standard Library & I/O untuk PHP (I/O Streams).",
    "explanation": "Ringkasan praktik terbaik Standard Library & I/O pada PHP berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan load file besar sekaligus ke RAM.",
      "Stack target: PHP 8 / Web"
    ],
    "language": "PHP",
    "cli": "php -l index.php",
    "mode": "terminal_run",
    "stackInfo": "PHP 8 / Web",
    "tags": [
      "php",
      "factual-seed",
      "i/o streams"
    ],
    "code": "// streaming read/write with buffered chunks",
    "annotations": {
      "1": "Jangan load file besar sekaligus ke RAM."
    },
    "isCustom": false
  },
  {
    "id": "seed-php-seed-06",
    "slug": "php-seed-06",
    "track": "Cyber Security",
    "domain": "Supply Chain",
    "title": "PHP — Package & Dependency Hygiene",
    "summary": "Panduan faktual Package & Dependency Hygiene untuk PHP (Supply Chain).",
    "explanation": "Ringkasan praktik terbaik Package & Dependency Hygiene pada PHP berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Audit transitive dependency secara berkala.",
      "Stack target: PHP 8 / Web"
    ],
    "language": "PHP",
    "cli": "php -l index.php",
    "mode": "terminal_run",
    "stackInfo": "PHP 8 / Web",
    "tags": [
      "php",
      "factual-seed",
      "supply chain"
    ],
    "code": "// lockfile verification + minimal dependency tree",
    "annotations": {
      "1": "Audit transitive dependency secara berkala."
    },
    "isCustom": false
  },
  {
    "id": "seed-php-seed-07",
    "slug": "php-seed-07",
    "track": "Logic & Algorithms",
    "domain": "Verification",
    "title": "PHP — Testing & Fuzzing",
    "summary": "Panduan faktual Testing & Fuzzing untuk PHP (Verification).",
    "explanation": "Ringkasan praktik terbaik Testing & Fuzzing pada PHP berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Uji edge case kosong, overflow, dan Unicode.",
      "Stack target: PHP 8 / Web"
    ],
    "language": "PHP",
    "cli": "php -l index.php",
    "mode": "terminal_run",
    "stackInfo": "PHP 8 / Web",
    "tags": [
      "php",
      "factual-seed",
      "verification"
    ],
    "code": "// property-based & boundary input tests",
    "annotations": {
      "1": "Uji edge case kosong, overflow, dan Unicode."
    },
    "isCustom": false
  },
  {
    "id": "seed-php-seed-08",
    "slug": "php-seed-08",
    "track": "Web Development",
    "domain": "Data Contracts",
    "title": "PHP — Serialization & Parsing",
    "summary": "Panduan faktual Serialization & Parsing untuk PHP (Data Contracts).",
    "explanation": "Ringkasan praktik terbaik Serialization & Parsing pada PHP berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Tolak payload tak terduga dengan batas ukuran.",
      "Stack target: PHP 8 / Web"
    ],
    "language": "PHP",
    "cli": "php -l index.php",
    "mode": "terminal_run",
    "stackInfo": "PHP 8 / Web",
    "tags": [
      "php",
      "factual-seed",
      "data contracts"
    ],
    "code": "// strict schema validation before decode",
    "annotations": {
      "1": "Tolak payload tak terduga dengan batas ukuran."
    },
    "isCustom": false
  },
  {
    "id": "seed-php-seed-09",
    "slug": "php-seed-09",
    "track": "Cyber Security",
    "domain": "Transport Security",
    "title": "PHP — Networking & TLS",
    "summary": "Panduan faktual Networking & TLS untuk PHP (Transport Security).",
    "explanation": "Ringkasan praktik terbaik Networking & TLS pada PHP berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan matikan verify TLS di produksi.",
      "Stack target: PHP 8 / Web"
    ],
    "language": "PHP",
    "cli": "php -l index.php",
    "mode": "terminal_run",
    "stackInfo": "PHP 8 / Web",
    "tags": [
      "php",
      "factual-seed",
      "transport security"
    ],
    "code": "// enforce TLS 1.2+ & certificate verification",
    "annotations": {
      "1": "Jangan matikan verify TLS di produksi."
    },
    "isCustom": false
  },
  {
    "id": "seed-php-seed-10",
    "slug": "php-seed-10",
    "track": "Cyber Security",
    "domain": "Applied Crypto",
    "title": "PHP — Auth & Cryptography Primitives",
    "summary": "Panduan faktual Auth & Cryptography Primitives untuk PHP (Applied Crypto).",
    "explanation": "Ringkasan praktik terbaik Auth & Cryptography Primitives pada PHP berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan bikin algoritma kripto sendiri.",
      "Stack target: PHP 8 / Web"
    ],
    "language": "PHP",
    "cli": "php -l index.php",
    "mode": "terminal_run",
    "stackInfo": "PHP 8 / Web",
    "tags": [
      "php",
      "factual-seed",
      "applied crypto"
    ],
    "code": "// use CSPRNG, Argon2id/bcrypt & constant-time compare",
    "annotations": {
      "1": "Jangan bikin algoritma kripto sendiri."
    },
    "isCustom": false
  },
  {
    "id": "seed-php-seed-11",
    "slug": "php-seed-11",
    "track": "Cyber Security",
    "domain": "OWASP ASVS",
    "title": "PHP — Input Validation & Injection Defense",
    "summary": "Panduan faktual Input Validation & Injection Defense untuk PHP (OWASP ASVS).",
    "explanation": "Ringkasan praktik terbaik Input Validation & Injection Defense pada PHP berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pisahkan data dari perintah/query.",
      "Stack target: PHP 8 / Web"
    ],
    "language": "PHP",
    "cli": "php -l index.php",
    "mode": "terminal_run",
    "stackInfo": "PHP 8 / Web",
    "tags": [
      "php",
      "factual-seed",
      "owasp asvs"
    ],
    "code": "// parameterized queries & allowlist sanitization",
    "annotations": {
      "1": "Pisahkan data dari perintah/query."
    },
    "isCustom": false
  },
  {
    "id": "seed-php-seed-12",
    "slug": "php-seed-12",
    "track": "Database & System",
    "domain": "Storage Engine",
    "title": "PHP — Query & Index Mechanics",
    "summary": "Panduan faktual Query & Index Mechanics untuk PHP (Storage Engine).",
    "explanation": "Ringkasan praktik terbaik Query & Index Mechanics pada PHP berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pantau sequential scan dan lock contention.",
      "Stack target: PHP 8 / Web"
    ],
    "language": "PHP",
    "cli": "php -l index.php",
    "mode": "terminal_run",
    "stackInfo": "PHP 8 / Web",
    "tags": [
      "php",
      "factual-seed",
      "storage engine"
    ],
    "code": "// EXPLAIN ANALYZE + composite index selectivity",
    "annotations": {
      "1": "Pantau sequential scan dan lock contention."
    },
    "isCustom": false
  },
  {
    "id": "seed-php-seed-13",
    "slug": "php-seed-13",
    "track": "Backend & Cloud",
    "domain": "Telemetry",
    "title": "PHP — Observability & Logging",
    "summary": "Panduan faktual Observability & Logging untuk PHP (Telemetry).",
    "explanation": "Ringkasan praktik terbaik Observability & Logging pada PHP berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan log token, password, atau PII mentah.",
      "Stack target: PHP 8 / Web"
    ],
    "language": "PHP",
    "cli": "php -l index.php",
    "mode": "terminal_run",
    "stackInfo": "PHP 8 / Web",
    "tags": [
      "php",
      "factual-seed",
      "telemetry"
    ],
    "code": "// structured JSON logs with correlation ID (redact PII)",
    "annotations": {
      "1": "Jangan log token, password, atau PII mentah."
    },
    "isCustom": false
  },
  {
    "id": "seed-php-seed-14",
    "slug": "php-seed-14",
    "track": "Cyber Security",
    "domain": "CI/CD Hardening",
    "title": "PHP — Build & Supply-Chain Security",
    "summary": "Panduan faktual Build & Supply-Chain Security untuk PHP (CI/CD Hardening).",
    "explanation": "Ringkasan praktik terbaik Build & Supply-Chain Security pada PHP berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Verifikasi digest artifact sebelum deploy.",
      "Stack target: PHP 8 / Web"
    ],
    "language": "PHP",
    "cli": "php -l index.php",
    "mode": "terminal_run",
    "stackInfo": "PHP 8 / Web",
    "tags": [
      "php",
      "factual-seed",
      "ci/cd hardening"
    ],
    "code": "// reproducible build + SBOM + pinned actions",
    "annotations": {
      "1": "Verifikasi digest artifact sebelum deploy."
    },
    "isCustom": false
  },
  {
    "id": "seed-php-seed-15",
    "slug": "php-seed-15",
    "track": "Mobile App Dev",
    "domain": "Runtime Tuning",
    "title": "PHP — Performance Profiling",
    "summary": "Panduan faktual Performance Profiling untuk PHP (Runtime Tuning).",
    "explanation": "Ringkasan praktik terbaik Performance Profiling pada PHP berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Optimasi berbasis profil, bukan tebakan.",
      "Stack target: PHP 8 / Web"
    ],
    "language": "PHP",
    "cli": "php -l index.php",
    "mode": "terminal_run",
    "stackInfo": "PHP 8 / Web",
    "tags": [
      "php",
      "factual-seed",
      "runtime tuning"
    ],
    "code": "// measure p95/p99 latency & frame budget before optimizing",
    "annotations": {
      "1": "Optimasi berbasis profil, bukan tebakan."
    },
    "isCustom": false
  },
  {
    "id": "seed-sql-seed-01",
    "slug": "sql-seed-01",
    "track": "Logic & Algorithms",
    "domain": "Type Safety",
    "title": "SQL — Syntax & Type System",
    "summary": "Panduan faktual Syntax & Type System untuk SQL (Type Safety).",
    "explanation": "Ringkasan praktik terbaik Syntax & Type System pada SQL berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Gunakan tipe eksplisit di batas modul.",
      "Stack target: PostgreSQL / SQL"
    ],
    "language": "SQL",
    "cli": "psql -f schema.sql",
    "mode": "diagram_erd",
    "stackInfo": "PostgreSQL / SQL",
    "tags": [
      "sql",
      "factual-seed",
      "type safety"
    ],
    "code": "// verify strict types & compile-time invariants",
    "annotations": {
      "1": "Gunakan tipe eksplisit di batas modul."
    },
    "isCustom": false
  },
  {
    "id": "seed-sql-seed-02",
    "slug": "sql-seed-02",
    "track": "Database & System",
    "domain": "Memory Model",
    "title": "SQL — Memory & Ownership",
    "summary": "Panduan faktual Memory & Ownership untuk SQL (Memory Model).",
    "explanation": "Ringkasan praktik terbaik Memory & Ownership pada SQL berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Hindari dangling reference dan alokasi berulang.",
      "Stack target: PostgreSQL / SQL"
    ],
    "language": "SQL",
    "cli": "psql -f schema.sql",
    "mode": "diagram_erd",
    "stackInfo": "PostgreSQL / SQL",
    "tags": [
      "sql",
      "factual-seed",
      "memory model"
    ],
    "code": "// enforce lifetime, allocation bounds & zero-leak cleanup",
    "annotations": {
      "1": "Hindari dangling reference dan alokasi berulang."
    },
    "isCustom": false
  },
  {
    "id": "seed-sql-seed-03",
    "slug": "sql-seed-03",
    "track": "Backend & Cloud",
    "domain": "Async Runtime",
    "title": "SQL — Concurrency & Async",
    "summary": "Panduan faktual Concurrency & Async untuk SQL (Async Runtime).",
    "explanation": "Ringkasan praktik terbaik Concurrency & Async pada SQL berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Selalu pasang timeout & backpressure.",
      "Stack target: PostgreSQL / SQL"
    ],
    "language": "SQL",
    "cli": "psql -f schema.sql",
    "mode": "diagram_erd",
    "stackInfo": "PostgreSQL / SQL",
    "tags": [
      "sql",
      "factual-seed",
      "async runtime"
    ],
    "code": "// bounded worker pool + cancellation context",
    "annotations": {
      "1": "Selalu pasang timeout & backpressure."
    },
    "isCustom": false
  },
  {
    "id": "seed-sql-seed-04",
    "slug": "sql-seed-04",
    "track": "Backend & Cloud",
    "domain": "Resilience",
    "title": "SQL — Error Handling",
    "summary": "Panduan faktual Error Handling untuk SQL (Resilience).",
    "explanation": "Ringkasan praktik terbaik Error Handling pada SQL berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Bedakan recoverable error vs panic/fatal.",
      "Stack target: PostgreSQL / SQL"
    ],
    "language": "SQL",
    "cli": "psql -f schema.sql",
    "mode": "diagram_erd",
    "stackInfo": "PostgreSQL / SQL",
    "tags": [
      "sql",
      "factual-seed",
      "resilience"
    ],
    "code": "// explicit error wrapping without silent catch",
    "annotations": {
      "1": "Bedakan recoverable error vs panic/fatal."
    },
    "isCustom": false
  },
  {
    "id": "seed-sql-seed-05",
    "slug": "sql-seed-05",
    "track": "Database & System",
    "domain": "I/O Streams",
    "title": "SQL — Standard Library & I/O",
    "summary": "Panduan faktual Standard Library & I/O untuk SQL (I/O Streams).",
    "explanation": "Ringkasan praktik terbaik Standard Library & I/O pada SQL berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan load file besar sekaligus ke RAM.",
      "Stack target: PostgreSQL / SQL"
    ],
    "language": "SQL",
    "cli": "psql -f schema.sql",
    "mode": "diagram_erd",
    "stackInfo": "PostgreSQL / SQL",
    "tags": [
      "sql",
      "factual-seed",
      "i/o streams"
    ],
    "code": "// streaming read/write with buffered chunks",
    "annotations": {
      "1": "Jangan load file besar sekaligus ke RAM."
    },
    "isCustom": false
  },
  {
    "id": "seed-sql-seed-06",
    "slug": "sql-seed-06",
    "track": "Cyber Security",
    "domain": "Supply Chain",
    "title": "SQL — Package & Dependency Hygiene",
    "summary": "Panduan faktual Package & Dependency Hygiene untuk SQL (Supply Chain).",
    "explanation": "Ringkasan praktik terbaik Package & Dependency Hygiene pada SQL berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Audit transitive dependency secara berkala.",
      "Stack target: PostgreSQL / SQL"
    ],
    "language": "SQL",
    "cli": "psql -f schema.sql",
    "mode": "diagram_erd",
    "stackInfo": "PostgreSQL / SQL",
    "tags": [
      "sql",
      "factual-seed",
      "supply chain"
    ],
    "code": "// lockfile verification + minimal dependency tree",
    "annotations": {
      "1": "Audit transitive dependency secara berkala."
    },
    "isCustom": false
  },
  {
    "id": "seed-sql-seed-07",
    "slug": "sql-seed-07",
    "track": "Logic & Algorithms",
    "domain": "Verification",
    "title": "SQL — Testing & Fuzzing",
    "summary": "Panduan faktual Testing & Fuzzing untuk SQL (Verification).",
    "explanation": "Ringkasan praktik terbaik Testing & Fuzzing pada SQL berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Uji edge case kosong, overflow, dan Unicode.",
      "Stack target: PostgreSQL / SQL"
    ],
    "language": "SQL",
    "cli": "psql -f schema.sql",
    "mode": "diagram_erd",
    "stackInfo": "PostgreSQL / SQL",
    "tags": [
      "sql",
      "factual-seed",
      "verification"
    ],
    "code": "// property-based & boundary input tests",
    "annotations": {
      "1": "Uji edge case kosong, overflow, dan Unicode."
    },
    "isCustom": false
  },
  {
    "id": "seed-sql-seed-08",
    "slug": "sql-seed-08",
    "track": "Web Development",
    "domain": "Data Contracts",
    "title": "SQL — Serialization & Parsing",
    "summary": "Panduan faktual Serialization & Parsing untuk SQL (Data Contracts).",
    "explanation": "Ringkasan praktik terbaik Serialization & Parsing pada SQL berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Tolak payload tak terduga dengan batas ukuran.",
      "Stack target: PostgreSQL / SQL"
    ],
    "language": "SQL",
    "cli": "psql -f schema.sql",
    "mode": "diagram_erd",
    "stackInfo": "PostgreSQL / SQL",
    "tags": [
      "sql",
      "factual-seed",
      "data contracts"
    ],
    "code": "// strict schema validation before decode",
    "annotations": {
      "1": "Tolak payload tak terduga dengan batas ukuran."
    },
    "isCustom": false
  },
  {
    "id": "seed-sql-seed-09",
    "slug": "sql-seed-09",
    "track": "Cyber Security",
    "domain": "Transport Security",
    "title": "SQL — Networking & TLS",
    "summary": "Panduan faktual Networking & TLS untuk SQL (Transport Security).",
    "explanation": "Ringkasan praktik terbaik Networking & TLS pada SQL berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan matikan verify TLS di produksi.",
      "Stack target: PostgreSQL / SQL"
    ],
    "language": "SQL",
    "cli": "psql -f schema.sql",
    "mode": "diagram_erd",
    "stackInfo": "PostgreSQL / SQL",
    "tags": [
      "sql",
      "factual-seed",
      "transport security"
    ],
    "code": "// enforce TLS 1.2+ & certificate verification",
    "annotations": {
      "1": "Jangan matikan verify TLS di produksi."
    },
    "isCustom": false
  },
  {
    "id": "seed-sql-seed-10",
    "slug": "sql-seed-10",
    "track": "Cyber Security",
    "domain": "Applied Crypto",
    "title": "SQL — Auth & Cryptography Primitives",
    "summary": "Panduan faktual Auth & Cryptography Primitives untuk SQL (Applied Crypto).",
    "explanation": "Ringkasan praktik terbaik Auth & Cryptography Primitives pada SQL berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan bikin algoritma kripto sendiri.",
      "Stack target: PostgreSQL / SQL"
    ],
    "language": "SQL",
    "cli": "psql -f schema.sql",
    "mode": "diagram_erd",
    "stackInfo": "PostgreSQL / SQL",
    "tags": [
      "sql",
      "factual-seed",
      "applied crypto"
    ],
    "code": "// use CSPRNG, Argon2id/bcrypt & constant-time compare",
    "annotations": {
      "1": "Jangan bikin algoritma kripto sendiri."
    },
    "isCustom": false
  },
  {
    "id": "seed-sql-seed-11",
    "slug": "sql-seed-11",
    "track": "Cyber Security",
    "domain": "OWASP ASVS",
    "title": "SQL — Input Validation & Injection Defense",
    "summary": "Panduan faktual Input Validation & Injection Defense untuk SQL (OWASP ASVS).",
    "explanation": "Ringkasan praktik terbaik Input Validation & Injection Defense pada SQL berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pisahkan data dari perintah/query.",
      "Stack target: PostgreSQL / SQL"
    ],
    "language": "SQL",
    "cli": "psql -f schema.sql",
    "mode": "diagram_erd",
    "stackInfo": "PostgreSQL / SQL",
    "tags": [
      "sql",
      "factual-seed",
      "owasp asvs"
    ],
    "code": "// parameterized queries & allowlist sanitization",
    "annotations": {
      "1": "Pisahkan data dari perintah/query."
    },
    "isCustom": false
  },
  {
    "id": "seed-sql-seed-12",
    "slug": "sql-seed-12",
    "track": "Database & System",
    "domain": "Storage Engine",
    "title": "SQL — Query & Index Mechanics",
    "summary": "Panduan faktual Query & Index Mechanics untuk SQL (Storage Engine).",
    "explanation": "Ringkasan praktik terbaik Query & Index Mechanics pada SQL berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pantau sequential scan dan lock contention.",
      "Stack target: PostgreSQL / SQL"
    ],
    "language": "SQL",
    "cli": "psql -f schema.sql",
    "mode": "diagram_erd",
    "stackInfo": "PostgreSQL / SQL",
    "tags": [
      "sql",
      "factual-seed",
      "storage engine"
    ],
    "code": "// EXPLAIN ANALYZE + composite index selectivity",
    "annotations": {
      "1": "Pantau sequential scan dan lock contention."
    },
    "isCustom": false
  },
  {
    "id": "seed-sql-seed-13",
    "slug": "sql-seed-13",
    "track": "Backend & Cloud",
    "domain": "Telemetry",
    "title": "SQL — Observability & Logging",
    "summary": "Panduan faktual Observability & Logging untuk SQL (Telemetry).",
    "explanation": "Ringkasan praktik terbaik Observability & Logging pada SQL berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan log token, password, atau PII mentah.",
      "Stack target: PostgreSQL / SQL"
    ],
    "language": "SQL",
    "cli": "psql -f schema.sql",
    "mode": "diagram_erd",
    "stackInfo": "PostgreSQL / SQL",
    "tags": [
      "sql",
      "factual-seed",
      "telemetry"
    ],
    "code": "// structured JSON logs with correlation ID (redact PII)",
    "annotations": {
      "1": "Jangan log token, password, atau PII mentah."
    },
    "isCustom": false
  },
  {
    "id": "seed-sql-seed-14",
    "slug": "sql-seed-14",
    "track": "Cyber Security",
    "domain": "CI/CD Hardening",
    "title": "SQL — Build & Supply-Chain Security",
    "summary": "Panduan faktual Build & Supply-Chain Security untuk SQL (CI/CD Hardening).",
    "explanation": "Ringkasan praktik terbaik Build & Supply-Chain Security pada SQL berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Verifikasi digest artifact sebelum deploy.",
      "Stack target: PostgreSQL / SQL"
    ],
    "language": "SQL",
    "cli": "psql -f schema.sql",
    "mode": "diagram_erd",
    "stackInfo": "PostgreSQL / SQL",
    "tags": [
      "sql",
      "factual-seed",
      "ci/cd hardening"
    ],
    "code": "// reproducible build + SBOM + pinned actions",
    "annotations": {
      "1": "Verifikasi digest artifact sebelum deploy."
    },
    "isCustom": false
  },
  {
    "id": "seed-sql-seed-15",
    "slug": "sql-seed-15",
    "track": "Mobile App Dev",
    "domain": "Runtime Tuning",
    "title": "SQL — Performance Profiling",
    "summary": "Panduan faktual Performance Profiling untuk SQL (Runtime Tuning).",
    "explanation": "Ringkasan praktik terbaik Performance Profiling pada SQL berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Optimasi berbasis profil, bukan tebakan.",
      "Stack target: PostgreSQL / SQL"
    ],
    "language": "SQL",
    "cli": "psql -f schema.sql",
    "mode": "diagram_erd",
    "stackInfo": "PostgreSQL / SQL",
    "tags": [
      "sql",
      "factual-seed",
      "runtime tuning"
    ],
    "code": "// measure p95/p99 latency & frame budget before optimizing",
    "annotations": {
      "1": "Optimasi berbasis profil, bukan tebakan."
    },
    "isCustom": false
  },
  {
    "id": "seed-bash-seed-01",
    "slug": "bash-seed-01",
    "track": "Logic & Algorithms",
    "domain": "Type Safety",
    "title": "Bash — Syntax & Type System",
    "summary": "Panduan faktual Syntax & Type System untuk Bash (Type Safety).",
    "explanation": "Ringkasan praktik terbaik Syntax & Type System pada Bash berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Gunakan tipe eksplisit di batas modul.",
      "Stack target: POSIX Shell / Linux"
    ],
    "language": "Bash",
    "cli": "bash -n script.sh",
    "mode": "terminal_run",
    "stackInfo": "POSIX Shell / Linux",
    "tags": [
      "bash",
      "factual-seed",
      "type safety"
    ],
    "code": "// verify strict types & compile-time invariants",
    "annotations": {
      "1": "Gunakan tipe eksplisit di batas modul."
    },
    "isCustom": false
  },
  {
    "id": "seed-bash-seed-02",
    "slug": "bash-seed-02",
    "track": "Database & System",
    "domain": "Memory Model",
    "title": "Bash — Memory & Ownership",
    "summary": "Panduan faktual Memory & Ownership untuk Bash (Memory Model).",
    "explanation": "Ringkasan praktik terbaik Memory & Ownership pada Bash berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Hindari dangling reference dan alokasi berulang.",
      "Stack target: POSIX Shell / Linux"
    ],
    "language": "Bash",
    "cli": "bash -n script.sh",
    "mode": "terminal_run",
    "stackInfo": "POSIX Shell / Linux",
    "tags": [
      "bash",
      "factual-seed",
      "memory model"
    ],
    "code": "// enforce lifetime, allocation bounds & zero-leak cleanup",
    "annotations": {
      "1": "Hindari dangling reference dan alokasi berulang."
    },
    "isCustom": false
  },
  {
    "id": "seed-bash-seed-03",
    "slug": "bash-seed-03",
    "track": "Backend & Cloud",
    "domain": "Async Runtime",
    "title": "Bash — Concurrency & Async",
    "summary": "Panduan faktual Concurrency & Async untuk Bash (Async Runtime).",
    "explanation": "Ringkasan praktik terbaik Concurrency & Async pada Bash berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Selalu pasang timeout & backpressure.",
      "Stack target: POSIX Shell / Linux"
    ],
    "language": "Bash",
    "cli": "bash -n script.sh",
    "mode": "terminal_run",
    "stackInfo": "POSIX Shell / Linux",
    "tags": [
      "bash",
      "factual-seed",
      "async runtime"
    ],
    "code": "// bounded worker pool + cancellation context",
    "annotations": {
      "1": "Selalu pasang timeout & backpressure."
    },
    "isCustom": false
  },
  {
    "id": "seed-bash-seed-04",
    "slug": "bash-seed-04",
    "track": "Backend & Cloud",
    "domain": "Resilience",
    "title": "Bash — Error Handling",
    "summary": "Panduan faktual Error Handling untuk Bash (Resilience).",
    "explanation": "Ringkasan praktik terbaik Error Handling pada Bash berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Bedakan recoverable error vs panic/fatal.",
      "Stack target: POSIX Shell / Linux"
    ],
    "language": "Bash",
    "cli": "bash -n script.sh",
    "mode": "terminal_run",
    "stackInfo": "POSIX Shell / Linux",
    "tags": [
      "bash",
      "factual-seed",
      "resilience"
    ],
    "code": "// explicit error wrapping without silent catch",
    "annotations": {
      "1": "Bedakan recoverable error vs panic/fatal."
    },
    "isCustom": false
  },
  {
    "id": "seed-bash-seed-05",
    "slug": "bash-seed-05",
    "track": "Database & System",
    "domain": "I/O Streams",
    "title": "Bash — Standard Library & I/O",
    "summary": "Panduan faktual Standard Library & I/O untuk Bash (I/O Streams).",
    "explanation": "Ringkasan praktik terbaik Standard Library & I/O pada Bash berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan load file besar sekaligus ke RAM.",
      "Stack target: POSIX Shell / Linux"
    ],
    "language": "Bash",
    "cli": "bash -n script.sh",
    "mode": "terminal_run",
    "stackInfo": "POSIX Shell / Linux",
    "tags": [
      "bash",
      "factual-seed",
      "i/o streams"
    ],
    "code": "// streaming read/write with buffered chunks",
    "annotations": {
      "1": "Jangan load file besar sekaligus ke RAM."
    },
    "isCustom": false
  },
  {
    "id": "seed-bash-seed-06",
    "slug": "bash-seed-06",
    "track": "Cyber Security",
    "domain": "Supply Chain",
    "title": "Bash — Package & Dependency Hygiene",
    "summary": "Panduan faktual Package & Dependency Hygiene untuk Bash (Supply Chain).",
    "explanation": "Ringkasan praktik terbaik Package & Dependency Hygiene pada Bash berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Audit transitive dependency secara berkala.",
      "Stack target: POSIX Shell / Linux"
    ],
    "language": "Bash",
    "cli": "bash -n script.sh",
    "mode": "terminal_run",
    "stackInfo": "POSIX Shell / Linux",
    "tags": [
      "bash",
      "factual-seed",
      "supply chain"
    ],
    "code": "// lockfile verification + minimal dependency tree",
    "annotations": {
      "1": "Audit transitive dependency secara berkala."
    },
    "isCustom": false
  },
  {
    "id": "seed-bash-seed-07",
    "slug": "bash-seed-07",
    "track": "Logic & Algorithms",
    "domain": "Verification",
    "title": "Bash — Testing & Fuzzing",
    "summary": "Panduan faktual Testing & Fuzzing untuk Bash (Verification).",
    "explanation": "Ringkasan praktik terbaik Testing & Fuzzing pada Bash berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Uji edge case kosong, overflow, dan Unicode.",
      "Stack target: POSIX Shell / Linux"
    ],
    "language": "Bash",
    "cli": "bash -n script.sh",
    "mode": "terminal_run",
    "stackInfo": "POSIX Shell / Linux",
    "tags": [
      "bash",
      "factual-seed",
      "verification"
    ],
    "code": "// property-based & boundary input tests",
    "annotations": {
      "1": "Uji edge case kosong, overflow, dan Unicode."
    },
    "isCustom": false
  },
  {
    "id": "seed-bash-seed-08",
    "slug": "bash-seed-08",
    "track": "Web Development",
    "domain": "Data Contracts",
    "title": "Bash — Serialization & Parsing",
    "summary": "Panduan faktual Serialization & Parsing untuk Bash (Data Contracts).",
    "explanation": "Ringkasan praktik terbaik Serialization & Parsing pada Bash berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Tolak payload tak terduga dengan batas ukuran.",
      "Stack target: POSIX Shell / Linux"
    ],
    "language": "Bash",
    "cli": "bash -n script.sh",
    "mode": "terminal_run",
    "stackInfo": "POSIX Shell / Linux",
    "tags": [
      "bash",
      "factual-seed",
      "data contracts"
    ],
    "code": "// strict schema validation before decode",
    "annotations": {
      "1": "Tolak payload tak terduga dengan batas ukuran."
    },
    "isCustom": false
  },
  {
    "id": "seed-bash-seed-09",
    "slug": "bash-seed-09",
    "track": "Cyber Security",
    "domain": "Transport Security",
    "title": "Bash — Networking & TLS",
    "summary": "Panduan faktual Networking & TLS untuk Bash (Transport Security).",
    "explanation": "Ringkasan praktik terbaik Networking & TLS pada Bash berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan matikan verify TLS di produksi.",
      "Stack target: POSIX Shell / Linux"
    ],
    "language": "Bash",
    "cli": "bash -n script.sh",
    "mode": "terminal_run",
    "stackInfo": "POSIX Shell / Linux",
    "tags": [
      "bash",
      "factual-seed",
      "transport security"
    ],
    "code": "// enforce TLS 1.2+ & certificate verification",
    "annotations": {
      "1": "Jangan matikan verify TLS di produksi."
    },
    "isCustom": false
  },
  {
    "id": "seed-bash-seed-10",
    "slug": "bash-seed-10",
    "track": "Cyber Security",
    "domain": "Applied Crypto",
    "title": "Bash — Auth & Cryptography Primitives",
    "summary": "Panduan faktual Auth & Cryptography Primitives untuk Bash (Applied Crypto).",
    "explanation": "Ringkasan praktik terbaik Auth & Cryptography Primitives pada Bash berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan bikin algoritma kripto sendiri.",
      "Stack target: POSIX Shell / Linux"
    ],
    "language": "Bash",
    "cli": "bash -n script.sh",
    "mode": "terminal_run",
    "stackInfo": "POSIX Shell / Linux",
    "tags": [
      "bash",
      "factual-seed",
      "applied crypto"
    ],
    "code": "// use CSPRNG, Argon2id/bcrypt & constant-time compare",
    "annotations": {
      "1": "Jangan bikin algoritma kripto sendiri."
    },
    "isCustom": false
  },
  {
    "id": "seed-bash-seed-11",
    "slug": "bash-seed-11",
    "track": "Cyber Security",
    "domain": "OWASP ASVS",
    "title": "Bash — Input Validation & Injection Defense",
    "summary": "Panduan faktual Input Validation & Injection Defense untuk Bash (OWASP ASVS).",
    "explanation": "Ringkasan praktik terbaik Input Validation & Injection Defense pada Bash berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pisahkan data dari perintah/query.",
      "Stack target: POSIX Shell / Linux"
    ],
    "language": "Bash",
    "cli": "bash -n script.sh",
    "mode": "terminal_run",
    "stackInfo": "POSIX Shell / Linux",
    "tags": [
      "bash",
      "factual-seed",
      "owasp asvs"
    ],
    "code": "// parameterized queries & allowlist sanitization",
    "annotations": {
      "1": "Pisahkan data dari perintah/query."
    },
    "isCustom": false
  },
  {
    "id": "seed-bash-seed-12",
    "slug": "bash-seed-12",
    "track": "Database & System",
    "domain": "Storage Engine",
    "title": "Bash — Query & Index Mechanics",
    "summary": "Panduan faktual Query & Index Mechanics untuk Bash (Storage Engine).",
    "explanation": "Ringkasan praktik terbaik Query & Index Mechanics pada Bash berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Pantau sequential scan dan lock contention.",
      "Stack target: POSIX Shell / Linux"
    ],
    "language": "Bash",
    "cli": "bash -n script.sh",
    "mode": "terminal_run",
    "stackInfo": "POSIX Shell / Linux",
    "tags": [
      "bash",
      "factual-seed",
      "storage engine"
    ],
    "code": "// EXPLAIN ANALYZE + composite index selectivity",
    "annotations": {
      "1": "Pantau sequential scan dan lock contention."
    },
    "isCustom": false
  },
  {
    "id": "seed-bash-seed-13",
    "slug": "bash-seed-13",
    "track": "Backend & Cloud",
    "domain": "Telemetry",
    "title": "Bash — Observability & Logging",
    "summary": "Panduan faktual Observability & Logging untuk Bash (Telemetry).",
    "explanation": "Ringkasan praktik terbaik Observability & Logging pada Bash berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Jangan log token, password, atau PII mentah.",
      "Stack target: POSIX Shell / Linux"
    ],
    "language": "Bash",
    "cli": "bash -n script.sh",
    "mode": "terminal_run",
    "stackInfo": "POSIX Shell / Linux",
    "tags": [
      "bash",
      "factual-seed",
      "telemetry"
    ],
    "code": "// structured JSON logs with correlation ID (redact PII)",
    "annotations": {
      "1": "Jangan log token, password, atau PII mentah."
    },
    "isCustom": false
  },
  {
    "id": "seed-bash-seed-14",
    "slug": "bash-seed-14",
    "track": "Cyber Security",
    "domain": "CI/CD Hardening",
    "title": "Bash — Build & Supply-Chain Security",
    "summary": "Panduan faktual Build & Supply-Chain Security untuk Bash (CI/CD Hardening).",
    "explanation": "Ringkasan praktik terbaik Build & Supply-Chain Security pada Bash berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Verifikasi digest artifact sebelum deploy.",
      "Stack target: POSIX Shell / Linux"
    ],
    "language": "Bash",
    "cli": "bash -n script.sh",
    "mode": "terminal_run",
    "stackInfo": "POSIX Shell / Linux",
    "tags": [
      "bash",
      "factual-seed",
      "ci/cd hardening"
    ],
    "code": "// reproducible build + SBOM + pinned actions",
    "annotations": {
      "1": "Verifikasi digest artifact sebelum deploy."
    },
    "isCustom": false
  },
  {
    "id": "seed-bash-seed-15",
    "slug": "bash-seed-15",
    "track": "Mobile App Dev",
    "domain": "Runtime Tuning",
    "title": "Bash — Performance Profiling",
    "summary": "Panduan faktual Performance Profiling untuk Bash (Runtime Tuning).",
    "explanation": "Ringkasan praktik terbaik Performance Profiling pada Bash berdasarkan dokumentasi resmi, RFC/spesifikasi, dan standar keamanan OWASP.",
    "keyTakeaways": [
      "Optimasi berbasis profil, bukan tebakan.",
      "Stack target: POSIX Shell / Linux"
    ],
    "language": "Bash",
    "cli": "bash -n script.sh",
    "mode": "terminal_run",
    "stackInfo": "POSIX Shell / Linux",
    "tags": [
      "bash",
      "factual-seed",
      "runtime tuning"
    ],
    "code": "// measure p95/p99 latency & frame budget before optimizing",
    "annotations": {
      "1": "Optimasi berbasis profil, bukan tebakan."
    },
    "isCustom": false
  }
];
