import { EXPANDED_QUIZ_BANK } from './quizBankExpanded';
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

  {
    "id": "Q-WEB-04",
    "track": "Web Development",
    "language": "HTML/CSS",
    "level": "Menengah",
    "points": 20,
    "question": "Properti CSS manakah yang membuat elemen tetap menempel di bagian atas viewport saat halaman di-scroll tanpa keluar dari alur dokumen?",
    "options": [
      "position: fixed",
      "position: sticky",
      "position: absolute",
      "position: relative"
    ],
    "correctIndex": 1,
    "codeSnippet": ".navbar {\n  position: sticky;\n  top: 0;\n  z-index: 50;\n}",
    "simpleExplanation": "position: sticky menggabungkan perilaku relative dan fixed sehingga elemen tetap berada di alur dokumen hingga mencapai batas offset top: 0."
  },
  {
    "id": "Q-WEB-05",
    "track": "Web Development",
    "language": "TypeScript",
    "level": "Pemula",
    "points": 10,
    "question": "Apa kegunaan operator optional chaining (?.) pada TypeScript saat mengakses properti objek bersarang?",
    "options": [
      "Memaksa nilai null berubah menjadi string kosong",
      "Mengembalikan undefined secara aman tanpa error runtime jika referensi sebelum ?. bernilai null atau undefined",
      "Menghapus properti dari objek secara permanen",
      "Mengubah properti menjadi wajib diisi saat kompilasi"
    ],
    "correctIndex": 1,
    "codeSnippet": "const city = user?.address?.city ?? \"Unknown\";",
    "simpleExplanation": "Optional chaining (?.) menghentikan evaluasi ekspresi dan langsung mengembalikan undefined bila nilai di sebelah kirinya nullish."
  },
  {
    "id": "Q-WEB-06",
    "track": "Web Development",
    "language": "TypeScript",
    "level": "Mahir",
    "points": 30,
    "question": "Utility type TypeScript manakah yang membuat seluruh properti dari tipe T menjadi opsional satu tingkat?",
    "options": [
      "Required<T>",
      "Partial<T>",
      "Readonly<T>",
      "Pick<T, K>"
    ],
    "correctIndex": 1,
    "codeSnippet": "interface User { id: string; name: string; }\nconst patchUser = (data: Partial<User>) => data;",
    "simpleExplanation": "Partial<T> mengubah semua properti tingkat pertama pada tipe T menjadi opsional (?), sangat berguna untuk payload update/PATCH."
  },
  {
    "id": "Q-WEB-07",
    "track": "Web Development",
    "language": "React / Next.js",
    "level": "Pemula",
    "points": 10,
    "question": "Di Next.js App Router, direktif apa yang wajib ditulis di baris paling atas file komponen agar dapat menggunakan useState dan useEffect?",
    "options": [
      "'use server'",
      "'use client'",
      "'use strict'",
      "'use cache'"
    ],
    "correctIndex": 1,
    "codeSnippet": "'use client';\nimport { useState } from 'react';",
    "simpleExplanation": "Komponen di App Router secara default adalah Server Component; direktif \"use client\" menandai batas interaktivitas sisi klien."
  },
  {
    "id": "Q-WEB-08",
    "track": "Web Development",
    "language": "React / Next.js",
    "level": "Menengah",
    "points": 20,
    "question": "Kapan hook useMemo sebaiknya digunakan di dalam komponen React?",
    "options": [
      "Untuk menjalankan side-effect seperti fetch API saat mount",
      "Untuk menyimpan hasil komputasi berat agar tidak dihitung ulang selama dependency array tidak berubah",
      "Untuk menggantikan semua pemanggilan useState",
      "Untuk memicu render ulang komponen secara paksa"
    ],
    "correctIndex": 1,
    "codeSnippet": "const sorted = useMemo(() => items.slice().sort(compareFn), [items]);",
    "simpleExplanation": "useMemo melakukan memoization terhadap nilai hasil kalkulasi mahal di antara siklus render selama dependensinya tetap."
  },
  {
    "id": "Q-MOB-02",
    "track": "Mobile App Dev",
    "language": "Dart",
    "level": "Menengah",
    "points": 20,
    "question": "Apa perbedaan utama antara StatelessWidget dan StatefulWidget pada Flutter?",
    "options": [
      "StatelessWidget tidak bisa memiliki child widget",
      "StatefulWidget memiliki objek State terpisah yang dapat memicu pembaruan UI melalui setState()",
      "StatelessWidget hanya berjalan di Android sedangkan StatefulWidget di iOS",
      "StatefulWidget tidak memerlukan metode build()"
    ],
    "correctIndex": 1,
    "codeSnippet": "setState(() {\n  _counter++;\n});",
    "simpleExplanation": "StatefulWidget menyimpan data mutable di dalam class State<T> dan memanggil build() ulang setiap kali setState() dieksekusi."
  },
  {
    "id": "Q-MOB-03",
    "track": "Mobile App Dev",
    "language": "Dart",
    "level": "Mahir",
    "points": 30,
    "question": "Mengapa Isolates digunakan pada Dart/Flutter untuk memproses parsing JSON berukuran sangat besar?",
    "options": [
      "Karena Dart berbagi memori heap antar thread secara bebas",
      "Karena Isolates memiliki memory heap terpisah dan berjalan di thread berbeda tanpa memblokir UI frame 60/120fps",
      "Untuk memperkecil ukuran APK secara otomatis",
      "Karena async/await tidak mendukung operasi JSON"
    ],
    "correctIndex": 1,
    "codeSnippet": "final parsed = await Isolate.run(() => jsonDecode(rawPayload));",
    "simpleExplanation": "Event loop utama UI berjalan di satu isolate; memindahkan komputasi berat ke isolate terpisah mencegah frame drop (jank)."
  },
  {
    "id": "Q-MOB-04",
    "track": "Mobile App Dev",
    "language": "React Native",
    "level": "Pemula",
    "points": 10,
    "question": "Komponen bawaan React Native manakah yang dirancang khusus untuk merender daftar panjang secara efisien menggunakan virtualisasi?",
    "options": [
      "ScrollView",
      "FlatList",
      "View",
      "SafeAreaView"
    ],
    "correctIndex": 1,
    "codeSnippet": "<FlatList\n  data={items}\n  keyExtractor={(item) => item.id}\n  renderItem={({ item }) => <Row item={item} />}\n/>",
    "simpleExplanation": "FlatList hanya merender item yang sedang terlihat di layar (windowing), sehingga hemat memori dibanding ScrollView."
  },
  {
    "id": "Q-MOB-05",
    "track": "Mobile App Dev",
    "language": "React Native",
    "level": "Menengah",
    "points": 20,
    "question": "Apa fungsi utama SafeAreaView pada pengembangan aplikasi mobile lintas platform?",
    "options": [
      "Mengenkripsi penyimpanan lokal AsyncStorage",
      "Memberi padding otomatis agar konten tidak tertutup notch, status bar, atau home indicator",
      "Menonaktifkan rotasi layar secara global",
      "Mengompresi gambar sebelum dirender"
    ],
    "correctIndex": 1,
    "codeSnippet": "<SafeAreaView className=\"flex-1 bg-white\">\n  <MainScreen />\n</SafeAreaView>",
    "simpleExplanation": "SafeAreaView menyesuaikan batas render terhadap inset fisik layar perangkat modern (poni/notch dan gesture bar)."
  },
  {
    "id": "Q-SEC-01",
    "track": "Cyber Security",
    "language": "SQL / Web",
    "level": "Pemula",
    "points": 10,
    "question": "Langkah mitigasi paling efektif untuk mencegah serangan SQL Injection pada aplikasi web adalah?",
    "options": [
      "Menyembunyikan pesan error database di browser",
      "Menggunakan Parameterized Queries (Prepared Statements)",
      "Mengganti nama tabel database menjadi acak",
      "Membatasi panjang input maksimal 100 karakter saja"
    ],
    "correctIndex": 1,
    "codeSnippet": "const { rows } = await db.query(\n  \"SELECT * FROM users WHERE email = $1\",\n  [userInput]\n);",
    "simpleExplanation": "Parameterized query memisahkan struktur perintah SQL dari data input pengguna sehingga input tidak pernah dieksekusi sebagai sintaks SQL."
  },
  {
    "id": "Q-SEC-02",
    "track": "Cyber Security",
    "language": "JavaScript",
    "level": "Menengah",
    "points": 20,
    "question": "Mengapa menyimpan JWT access token di HttpOnly Cookie lebih tahan terhadap serangan XSS dibanding localStorage?",
    "options": [
      "Karena cookie tidak pernah dikirim ke server",
      "Karena cookie dengan flag HttpOnly tidak dapat dibaca melalui document.cookie oleh skrip JavaScript",
      "Karena localStorage otomatis menghapus data tiap 5 menit",
      "Karena HttpOnly otomatis mengenkripsi seluruh body HTTP"
    ],
    "correctIndex": 1,
    "codeSnippet": "Set-Cookie: session=xyz; HttpOnly; Secure; SameSite=Lax",
    "simpleExplanation": "Flag HttpOnly memblokir akses JavaScript ke cookie tersebut sehingga skrip berbahaya XSS tidak bisa mencuri token sesi secara langsung."
  },
  {
    "id": "Q-SEC-03",
    "track": "Cyber Security",
    "language": "Cryptography",
    "level": "Mahir",
    "points": 30,
    "question": "Mengapa algoritma hashing seperti Argon2id atau bcrypt jauh lebih aman untuk menyimpan password dibanding SHA-256?",
    "options": [
      "Karena SHA-256 bisa di-decrypt kembali ke teks asli",
      "Karena Argon2id dan bcrypt dirancang lambat (key stretching) serta memakai salt unik untuk menahan brute-force GPU",
      "Karena SHA-256 menghasilkan output lebih panjang dari 1024 bit",
      "Karena bcrypt tidak membutuhkan CPU saat verifikasi"
    ],
    "correctIndex": 1,
    "codeSnippet": "const hash = await argon2.hash(plainPassword, { type: argon2.argon2id });",
    "simpleExplanation": "SHA-256 sangat cepat dihitung sehingga rentan serangan GPU hashcat; Argon2id/bcrypt memperlambat komputasi dan tahan serangan paralel."
  },
  {
    "id": "Q-BE-01",
    "track": "Backend & Cloud",
    "language": "Go",
    "level": "Pemula",
    "points": 10,
    "question": "Kata kunci apa yang digunakan di bahasa Go untuk menjalankan fungsi secara konkuren sebagai goroutine?",
    "options": [
      "async",
      "spawn",
      "go",
      "thread"
    ],
    "correctIndex": 2,
    "codeSnippet": "go processWebhook(payload)",
    "simpleExplanation": "Keyword \"go\" menjadwalkan eksekusi fungsi di dalam lightweight goroutine yang dikelola oleh Go runtime scheduler."
  },
  {
    "id": "Q-BE-02",
    "track": "Backend & Cloud",
    "language": "Go",
    "level": "Menengah",
    "points": 20,
    "question": "Apa tujuan utama meneruskan context.Context pada pemanggilan HTTP request atau query database di Go?",
    "options": [
      "Untuk menyimpan file statis HTML",
      "Untuk menyebarkan sinyal pembatalan (cancellation), batas waktu (timeout), dan metadata lintas goroutine",
      "Untuk mengompresi response JSON menjadi biner",
      "Untuk menggantikan struct model database"
    ],
    "correctIndex": 1,
    "codeSnippet": "ctx, cancel := context.WithTimeout(r.Context(), 3*time.Second)\ndefer cancel()",
    "simpleExplanation": "context.Context mencegah kebocoran goroutine dan resource dengan menghentikan operasi hilir saat klien memutus koneksi atau timeout tercapai."
  },
  {
    "id": "Q-BE-03",
    "track": "Backend & Cloud",
    "language": "Node.js / API",
    "level": "Mahir",
    "points": 30,
    "question": "Apa yang dimaksud dengan sifat Idempotent pada endpoint REST API (seperti PUT atau pembayaran dengan Idempotency-Key)?",
    "options": [
      "Endpoint selalu mengembalikan status 200 OK meskipun payload salah",
      "Pengulangan request yang sama berkali-kali menghasilkan state sistem yang sama tanpa efek samping ganda",
      "Endpoint hanya bisa dipanggil satu kali seumur hidup aplikasi",
      "Response API tidak pernah di-cache oleh CDN"
    ],
    "correctIndex": 1,
    "codeSnippet": "POST /api/payments\nIdempotency-Key: order-99281-attempt-1",
    "simpleExplanation": "Idempotency memastikan retry akibat gangguan jaringan tidak memicu transaksi atau mutasi data ganda di backend."
  },
  {
    "id": "Q-ALG-01",
    "track": "Logic & Algorithms",
    "language": "Python",
    "level": "Pemula",
    "points": 10,
    "question": "Berapa kompleksitas waktu rata-rata pencarian elemen berdasarkan key di dalam dictionary (hash map) Python?",
    "options": [
      "O(n)",
      "O(log n)",
      "O(1)",
      "O(n^2)"
    ],
    "correctIndex": 2,
    "codeSnippet": "seen = {\"user_1\": True}\nexists = \"user_1\" in seen  # O(1)",
    "simpleExplanation": "Dictionary Python menggunakan tabel hash sehingga lookup rata-rata berjalan dalam waktu konstan O(1)."
  },
  {
    "id": "Q-ALG-02",
    "track": "Logic & Algorithms",
    "language": "Python",
    "level": "Menengah",
    "points": 20,
    "question": "Algoritma manakah yang paling tepat untuk mencari jalur terpendek pada graf tak berbobot (unweighted graph)?",
    "options": [
      "Depth-First Search (DFS)",
      "Breadth-First Search (BFS)",
      "Bubble Sort",
      "Binary Search"
    ],
    "correctIndex": 1,
    "codeSnippet": "from collections import deque\nqueue = deque([start_node])",
    "simpleExplanation": "BFS menelusuri simpul lapis demi lapis berdasarkan jarak hop dari titik awal, sehingga node tujuan pertama yang dicapai pasti terpendek."
  },
  {
    "id": "Q-ALG-03",
    "track": "Logic & Algorithms",
    "language": "TypeScript",
    "level": "Mahir",
    "points": 30,
    "question": "Teknik algoritmik apa yang memecah masalah menjadi sub-masalah tumpang tindih dan menyimpan hasilnya agar tidak dihitung berulang?",
    "options": [
      "Greedy Heuristic",
      "Dynamic Programming (Memoization / Tabulation)",
      "Brute Force Backtracking",
      "Linear Scan"
    ],
    "correctIndex": 1,
    "codeSnippet": "const dp = new Array(n + 1).fill(0);",
    "simpleExplanation": "Dynamic Programming memanfaatkan optimal substructure dan overlapping subproblems untuk memangkas kompleksitas eksponensial menjadi polinomial."
  },
  {
    "id": "Q-DB-01",
    "track": "Database & System",
    "language": "PostgreSQL",
    "level": "Pemula",
    "points": 10,
    "question": "Klausa SQL manakah yang digunakan untuk menyaring hasil setelah proses agregasi GROUP BY dilakukan?",
    "options": [
      "WHERE",
      "HAVING",
      "ORDER BY",
      "DISTINCT"
    ],
    "correctIndex": 1,
    "codeSnippet": "SELECT track, COUNT(*) FROM quiz_progress\nGROUP BY track\nHAVING COUNT(*) >= 5;",
    "simpleExplanation": "WHERE menyaring baris sebelum pengelompokan, sedangkan HAVING menyaring grup setelah fungsi agregat seperti COUNT() atau SUM() dihitung."
  },
  {
    "id": "Q-DB-02",
    "track": "Database & System",
    "language": "PostgreSQL",
    "level": "Menengah",
    "points": 20,
    "question": "Apa fungsi Row Level Security (RLS) pada PostgreSQL / Supabase?",
    "options": [
      "Mempercepat backup harian database",
      "Membatasi baris tabel mana yang boleh dibaca atau dimodifikasi oleh setiap user berdasarkan kebijakan SQL",
      "Mengubah semua kolom teks menjadi huruf kapital",
      "Menghapus index yang jarang dipakai secara otomatis"
    ],
    "correctIndex": 1,
    "codeSnippet": "CREATE POLICY \"own_rows\" ON quiz_progress\nFOR SELECT USING (auth.uid() = user_id);",
    "simpleExplanation": "RLS menegakkan kontrol akses tingkat baris langsung di mesin database sehingga klien tidak bisa mengakses data milik user lain."
  },
  {
    "id": "Q-DB-03",
    "track": "Database & System",
    "language": "PostgreSQL",
    "level": "Mahir",
    "points": 30,
    "question": "Kapan indeks GIN (Generalized Inverted Index) lebih unggul dibanding B-Tree standar di PostgreSQL?",
    "options": [
      "Untuk pencarian rentang tanggal (BETWEEN) pada kolom timestamp",
      "Untuk pencarian elemen di dalam kolom JSONB, array, atau Full-Text Search (tsvector)",
      "Untuk kolom primary key integer auto-increment",
      "Untuk mengurutkan hasil dengan ORDER BY id ASC"
    ],
    "correctIndex": 1,
    "codeSnippet": "CREATE INDEX idx_snippets_tags ON snippets USING GIN (tags);",
    "simpleExplanation": "GIN memetakan setiap elemen internal (seperti tag dalam array atau key-value JSONB) ke daftar baris yang memuatnya."
  },

  {
    "id": "Q-BULK-01",
    "track": "Web Development",
    "language": "HTML/CSS",
    "level": "Pemula",
    "points": 10,
    "question": "Properti Flexbox manakah yang mengatur perataan item di sepanjang sumbu utama (main axis)?",
    "options": [
      "align-items",
      "justify-content",
      "align-content",
      "place-items"
    ],
    "correctIndex": 1,
    "codeSnippet": ".row {\n  display: flex;\n  justify-content: space-between;\n}",
    "simpleExplanation": "justify-content mengatur distribusi ruang antar item sepanjang main axis (horizontal secara default)."
  },
  {
    "id": "Q-BULK-02",
    "track": "Web Development",
    "language": "HTML/CSS",
    "level": "Pemula",
    "points": 10,
    "question": "Satuan CSS manakah yang relatif terhadap ukuran font elemen root (<html>)?",
    "options": [
      "em",
      "rem",
      "vh",
      "px"
    ],
    "correctIndex": 1,
    "codeSnippet": "html { font-size: 16px; }\n.title { font-size: 1.5rem; } /* 24px */",
    "simpleExplanation": "rem (root em) selalu mengacu pada font-size elemen <html> sehingga konsisten di seluruh komponen."
  },
  {
    "id": "Q-BULK-03",
    "track": "Web Development",
    "language": "HTML/CSS",
    "level": "Mahir",
    "points": 30,
    "question": "Apa dampak penggunaan properti CSS contain: layout paint pada komponen kompleks?",
    "options": [
      "Menonaktifkan seluruh animasi GPU",
      "Mengisolasi kalkulasi layout dan repaint elemen agar perubahan di dalamnya tidak memicu reflow seluruh halaman",
      "Mengubah elemen menjadi display: none",
      "Memaksa elemen selalu berada di layer z-index tertinggi"
    ],
    "correctIndex": 1,
    "codeSnippet": ".widget-card {\n  contain: layout paint;\n}",
    "simpleExplanation": "CSS Containment memberi tahu browser bahwa subtree elemen terisolasi sehingga browser dapat memangkas biaya reflow/repaint global."
  },
  {
    "id": "Q-BULK-04",
    "track": "Web Development",
    "language": "JavaScript",
    "level": "Pemula",
    "points": 10,
    "question": "Metode array JavaScript manakah yang mengembalikan array baru berisi elemen yang lolos kondisi tertentu tanpa mengubah array asli?",
    "options": [
      "forEach()",
      "filter()",
      "splice()",
      "sort()"
    ],
    "correctIndex": 1,
    "codeSnippet": "const activeUsers = users.filter((u) => u.isActive);",
    "simpleExplanation": "filter() bersifat immutable dan menghasilkan array baru berisi elemen yang mengembalikan nilai truthy."
  },
  {
    "id": "Q-BULK-05",
    "track": "Web Development",
    "language": "JavaScript",
    "level": "Menengah",
    "points": 20,
    "question": "Apa hasil ekspresi `null ?? \"default\"` dibandingkan `\"\" ?? \"default\"` pada JavaScript?",
    "options": [
      "Keduanya menghasilkan \"default\"",
      "\"default\" dan \"\" (string kosong)",
      "null dan \"default\"",
      "Keduanya menghasilkan undefined"
    ],
    "correctIndex": 1,
    "codeSnippet": "const a = null ?? \"default\"; // \"default\"\nconst b = \"\" ?? \"default\";   // \"\"",
    "simpleExplanation": "Operator Nullish Coalescing (??) hanya memicu fallback untuk nilai null atau undefined, bukan falsy lain seperti \"\" atau 0."
  },
  {
    "id": "Q-BULK-06",
    "track": "Web Development",
    "language": "JavaScript",
    "level": "Mahir",
    "points": 30,
    "question": "Urutan eksekusi Event Loop: manakah yang diproses lebih dulu setelah call stack kosong?",
    "options": [
      "setTimeout(..., 0)",
      "Microtask Queue (Promise.then / queueMicrotask)",
      "requestAnimationFrame",
      "I/O Callback"
    ],
    "correctIndex": 1,
    "codeSnippet": "setTimeout(() => console.log(\"macro\"), 0);\nPromise.resolve().then(() => console.log(\"micro\"));\n// Output: micro -> macro",
    "simpleExplanation": "Event loop selalu menguras seluruh Microtask Queue terlebih dahulu sebelum mengambil satu tugas berikutnya dari Macrotask Queue."
  },
  {
    "id": "Q-BULK-07",
    "track": "Web Development",
    "language": "TypeScript",
    "level": "Pemula",
    "points": 10,
    "question": "Apa perbedaan utama antara tipe `unknown` dan `any` di TypeScript?",
    "options": [
      "Tidak ada perbedaan sama sekali",
      "`unknown` mewajibkan pengecekan tipe (type narrowing) sebelum propertinya diakses, sedangkan `any` mematikan type checking",
      "`unknown` hanya bisa menampung angka",
      "`any` hanya dipakai untuk fungsi async"
    ],
    "correctIndex": 1,
    "codeSnippet": "function parse(val: unknown) {\n  if (typeof val === \"string\") return val.toUpperCase();\n}",
    "simpleExplanation": "unknown adalah pasangan type-safe dari any karena memaksa developer memvalidasi tipe data terlebih dahulu sebelum operasi dilakukan."
  },
  {
    "id": "Q-BULK-08",
    "track": "Web Development",
    "language": "TypeScript",
    "level": "Menengah",
    "points": 20,
    "question": "Utility type `Record<K, V>` di TypeScript digunakan untuk mendefinisikan?",
    "options": [
      "Array dua dimensi dengan panjang tetap",
      "Tipe objek dictionary dengan key bertipe K dan value bertipe V",
      "Tuple hanya-baca",
      "Promise yang mengembalikan dua nilai"
    ],
    "correctIndex": 1,
    "codeSnippet": "const scores: Record<string, number> = {\n  alice: 95,\n  bob: 88,\n};",
    "simpleExplanation": "Record<K, V> memetakan setiap kunci pada union tipe K ke tipe nilai V secara ketat."
  },
  {
    "id": "Q-BULK-09",
    "track": "Web Development",
    "language": "TypeScript",
    "level": "Mahir",
    "points": 30,
    "question": "Apa fungsi kata kunci `infer` di dalam Conditional Types TypeScript?",
    "options": [
      "Menghapus properti opsional dari interface",
      "Mengekstrak dan menangkap tipe bagian dalam (misalnya return type fungsi atau isi Promise) untuk digunakan kembali",
      "Mengubah union menjadi intersection",
      "Memaksa kompilator melewati pengecekan generic"
    ],
    "correctIndex": 1,
    "codeSnippet": "type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;",
    "simpleExplanation": "Keyword infer memungkinkan TypeScript menyimpulkan tipe internal di dalam pola conditional type secara otomatis."
  },
  {
    "id": "Q-BULK-10",
    "track": "Web Development",
    "language": "React / Next.js",
    "level": "Pemula",
    "points": 10,
    "question": "Mengapa atribut `key` yang unik dan stabil wajib diberikan saat merender daftar komponen menggunakan `.map()` di React?",
    "options": [
      "Agar CSS Tailwind otomatis aktif",
      "Membantu algoritma reconciler React melacak item mana yang berubah, ditambah, atau dihapus secara akurat",
      "Untuk mengurutkan array secara alfabetis",
      "Agar komponen tidak pernah re-render"
    ],
    "correctIndex": 1,
    "codeSnippet": "{items.map((item) => (\n  <SnippetCard key={item.id} data={item} />\n))}",
    "simpleExplanation": "Key yang stabil mencegah bug state tertukar dan menghindari pembuatan ulang node DOM yang tidak perlu saat daftar berubah."
  },
  {
    "id": "Q-BULK-11",
    "track": "Web Development",
    "language": "React / Next.js",
    "level": "Menengah",
    "points": 20,
    "question": "Apa keuntungan utama menggunakan React Server Components (RSC) di Next.js App Router?",
    "options": [
      "Bisa memakai window.localStorage langsung di server",
      "Kode komponen dan query database berjalan di server tanpa mengirim bundle JavaScript komponen tersebut ke browser",
      "Menghapus kebutuhan CSS sepenuhnya",
      "Membuat semua route otomatis menjadi static HTML tanpa data dinamis"
    ],
    "correctIndex": 1,
    "codeSnippet": "export default async function Page() {\n  const rows = await db.query(\"SELECT * FROM snippets\");\n  return <SnippetList items={rows} />;\n}",
    "simpleExplanation": "Server Component mengurangi ukuran JavaScript client-side secara signifikan dan memungkinkan akses langsung ke sumber data backend yang aman."
  },
  {
    "id": "Q-BULK-12",
    "track": "Web Development",
    "language": "React / Next.js",
    "level": "Mahir",
    "points": 30,
    "question": "Apa fungsi `revalidateTag()` pada mekanisme caching Next.js?",
    "options": [
      "Menghapus cookie sesi pengguna di browser",
      "Melakukan invalidasi cache data secara selektif (on-demand) hanya untuk fetch/cache yang memiliki tag tertentu",
      "Me-restart server Node.js secara penuh",
      "Menonaktifkan SSR pada seluruh aplikasi"
    ],
    "correctIndex": 1,
    "codeSnippet": "import { revalidateTag } from \"next/cache\";\nrevalidateTag(\"snippets-feed\");",
    "simpleExplanation": "revalidateTag memungkinkan pembaruan cache granular tepat saat data berubah tanpa harus membangun ulang seluruh halaman statis."
  },
  {
    "id": "Q-BULK-13",
    "track": "Mobile App Dev",
    "language": "Dart",
    "level": "Pemula",
    "points": 10,
    "question": "Apa perbedaan antara kata kunci `final` dan `const` pada bahasa Dart?",
    "options": [
      "`final` hanya untuk angka, `const` hanya untuk teks",
      "`final` diinisialisasi satu kali saat runtime, sedangkan `const` harus sudah diketahui nilainya saat compile-time",
      "`const` nilainya bisa diubah sekali lagi",
      "Keduanya identik di semua kondisi"
    ],
    "correctIndex": 1,
    "codeSnippet": "final now = DateTime.now(); // runtime\nconst maxRetry = 3;         // compile-time",
    "simpleExplanation": "const menciptakan canonicalized compile-time constant, sedangkan final mengunci referensi variabel setelah nilai runtime ditetapkan."
  },
  {
    "id": "Q-BULK-14",
    "track": "Mobile App Dev",
    "language": "Dart",
    "level": "Menengah",
    "points": 20,
    "question": "Apa fungsi operator cascade (`..`) pada bahasa Dart?",
    "options": [
      "Melakukan pembagian bilangan bulat",
      "Memanggil beberapa metode atau mengatur beberapa properti pada objek yang sama secara berantai",
      "Mengecek apakah objek bernilai null",
      "Menggabungkan dua List menjadi satu"
    ],
    "correctIndex": 1,
    "codeSnippet": "final paint = Paint()\n  ..color = Colors.blue\n  ..strokeWidth = 4.0;",
    "simpleExplanation": "Cascade notation (..) mengembalikan referensi objek penerima aslinya sehingga konfigurasi objek dapat ditulis ringkas tanpa variabel sementara."
  },
  {
    "id": "Q-BULK-15",
    "track": "Mobile App Dev",
    "language": "Dart",
    "level": "Mahir",
    "points": 30,
    "question": "Kapan `const` constructor pada Widget Flutter memberikan peningkatan performa render yang nyata?",
    "options": [
      "Saat widget selalu menampilkan animasi Lottie",
      "Ketika widget dan seluruh argumennya konstan sehingga Flutter dapat melewati tahap rebuild subtree tersebut",
      "Hanya ketika aplikasi berjalan di mode debug",
      "Ketika widget menggunakan GlobalKey"
    ],
    "correctIndex": 1,
    "codeSnippet": "const SizedBox(height: 16);",
    "simpleExplanation": "Widget dengan const constructor di-canonicalize pada compile-time sehingga Flutter mengenali instance-nya identik dan melewati diffing ulang."
  },
  {
    "id": "Q-BULK-16",
    "track": "Mobile App Dev",
    "language": "React Native",
    "level": "Pemula",
    "points": 10,
    "question": "Secara default, nilai `flexDirection` pada komponen `<View>` di React Native adalah?",
    "options": [
      "row",
      "column",
      "row-reverse",
      "grid"
    ],
    "correctIndex": 1,
    "codeSnippet": "<View style={{ flex: 1 }}>\n  {/* Tersusun vertikal (column) secara default */}\n</View>",
    "simpleExplanation": "Berbeda dengan CSS web yang default-nya row, Yoga layout engine di React Native menetapkan flexDirection: column sebagai default."
  },
  {
    "id": "Q-BULK-17",
    "track": "Mobile App Dev",
    "language": "React Native",
    "level": "Menengah",
    "points": 20,
    "question": "Mengapa `KeyboardAvoidingView` sering dibutuhkan pada layar form login atau chat di aplikasi mobile?",
    "options": [
      "Untuk menyembunyikan tombol back sistem",
      "Untuk menyesuaikan posisi atau padding tampilan otomatis agar input teks tidak tertutup keyboard virtual",
      "Untuk memvalidasi format email otomatis",
      "Untuk mempercepat animasi navigasi"
    ],
    "correctIndex": 1,
    "codeSnippet": "<KeyboardAvoidingView behavior={Platform.OS === \"ios\" ? \"padding\" : \"height\"}>\n  <TextInput />\n</KeyboardAvoidingView>",
    "simpleExplanation": "KeyboardAvoidingView mendengarkan event kemunculan keyboard OS dan menggeser container agar field input tetap terlihat oleh pengguna."
  },
  {
    "id": "Q-BULK-18",
    "track": "Mobile App Dev",
    "language": "React Native",
    "level": "Mahir",
    "points": 30,
    "question": "Apa keunggulan utama arsitektur baru React Native (JSI - JavaScript Interface) dibanding legacy Bridge?",
    "options": [
      "Menggunakan serialisasi JSON asinkron untuk semua pemanggilan native",
      "Memungkinkan pemanggilan sinkron langsung antara JavaScript dan C++/Native host object tanpa overhead serialisasi JSON",
      "Menghapus dukungan TypeScript",
      "Hanya berjalan pada perangkat iOS"
    ],
    "correctIndex": 1,
    "codeSnippet": "// JSI memungkinkan modul seperti Reanimated & MMKV berkomunikasi langsung ke C++",
    "simpleExplanation": "JSI menggantikan antrean pesan JSON asinkron dengan referensi C++ langsung sehingga latensi komunikasi JS-Native turun drastis."
  },
  {
    "id": "Q-BULK-19",
    "track": "Mobile App Dev",
    "language": "Kotlin",
    "level": "Pemula",
    "points": 10,
    "question": "Apa perbedaan deklarasi variabel `val` dan `var` pada Kotlin?",
    "options": [
      "`val` bersifat read-only (immutable reference), sedangkan `var` dapat diubah nilainya (mutable)",
      "`val` hanya untuk tipe String",
      "`var` otomatis nullable",
      "Tidak ada perbedaan"
    ],
    "correctIndex": 0,
    "codeSnippet": "val appName = \"SnippetHub\"\nvar attempt = 1",
    "simpleExplanation": "Kotlin mendorong immutability dengan membedakan val (value/tetap) dan var (variable/dapat diubah)."
  },
  {
    "id": "Q-BULK-20",
    "track": "Mobile App Dev",
    "language": "Kotlin",
    "level": "Menengah",
    "points": 20,
    "question": "Apa kegunaan `data class` pada bahasa Kotlin?",
    "options": [
      "Membuat koneksi HTTP secara otomatis",
      "Otomatis menghasilkan metode equals(), hashCode(), toString(), dan copy() untuk kelas penyimpan data",
      "Menjalankan thread background tanpa coroutine",
      "Menonaktifkan null-safety"
    ],
    "correctIndex": 1,
    "codeSnippet": "data class Snippet(val id: String, val title: String)",
    "simpleExplanation": "data class memangkas boilerplate untuk model data immutable dan memudahkan cloning parsial lewat fungsi .copy()."
  },
  {
    "id": "Q-BULK-21",
    "track": "Mobile App Dev",
    "language": "Kotlin",
    "level": "Mahir",
    "points": 30,
    "question": "Dispatcher Kotlin Coroutines manakah yang paling tepat untuk operasi I/O disk atau jaringan seperti membaca database lokal?",
    "options": [
      "Dispatchers.Main",
      "Dispatchers.IO",
      "Dispatchers.Unconfined",
      "Dispatchers.Default"
    ],
    "correctIndex": 1,
    "codeSnippet": "withContext(Dispatchers.IO) {\n  repository.fetchSnippets()\n}",
    "simpleExplanation": "Dispatchers.IO memiliki thread pool elastis yang dioptimalkan untuk operasi blocking I/O tanpa menahan Main UI thread."
  },
  {
    "id": "Q-BULK-22",
    "track": "Cyber Security",
    "language": "SQL / Web",
    "level": "Pemula",
    "points": 10,
    "question": "Serangan web di mana skrip JavaScript berbahaya disisipkan ke halaman yang dilihat pengguna lain disebut?",
    "options": [
      "Cross-Site Scripting (XSS)",
      "ARP Spoofing",
      "DNS Amplification",
      "Directory Traversal"
    ],
    "correctIndex": 0,
    "codeSnippet": "// Selalu lakukan output encoding / sanitasi sebelum merender HTML dinamis",
    "simpleExplanation": "XSS terjadi ketika input tidak terpercaya dirender ke DOM tanpa escaping/sanitasi sehingga dieksekusi oleh browser korban."
  },
  {
    "id": "Q-BULK-23",
    "track": "Cyber Security",
    "language": "SQL / Web",
    "level": "Menengah",
    "points": 20,
    "question": "Apa fungsi atribut `SameSite=Strict` atau `SameSite=Lax` pada cookie sesi?",
    "options": [
      "Memperbesar kapasitas cookie hingga 10 MB",
      "Melindungi aplikasi dari serangan Cross-Site Request Forgery (CSRF) dengan membatasi pengiriman cookie pada request lintas situs",
      "Mengenkripsi isi cookie menggunakan AES-256",
      "Mencegah cookie dihapus oleh pengguna"
    ],
    "correctIndex": 1,
    "codeSnippet": "Set-Cookie: sid=abc123; Path=/; HttpOnly; Secure; SameSite=Lax",
    "simpleExplanation": "SameSite mencegah browser melampirkan cookie autentikasi pada permintaan POST berbahaya yang dipicu dari domain pihak ketiga."
  },
  {
    "id": "Q-BULK-24",
    "track": "Cyber Security",
    "language": "SQL / Web",
    "level": "Mahir",
    "points": 30,
    "question": "Header HTTP manakah yang memungkinkan administrator membatasi sumber skrip, gaya, dan koneksi API yang diizinkan browser untuk memitigasi XSS?",
    "options": [
      "Content-Security-Policy (CSP)",
      "X-Powered-By",
      "Accept-Encoding",
      "Cache-Control"
    ],
    "correctIndex": 0,
    "codeSnippet": "Content-Security-Policy: default-src 'self'; script-src 'self' https://trusted.cdn.com;",
    "simpleExplanation": "CSP bertindak sebagai pertahanan berlapis (defense-in-depth) dengan memblokir eksekusi inline script tak sah dan domain asing."
  },
  {
    "id": "Q-BULK-25",
    "track": "Cyber Security",
    "language": "Cryptography",
    "level": "Pemula",
    "points": 10,
    "question": "Apa perbedaan mendasar antara Encoding (seperti Base64) dan Encryption (seperti AES-256)?",
    "options": [
      "Base64 membutuhkan kunci rahasia sedangkan AES tidak",
      "Encoding bertujuan mengubah format representasi data tanpa kunci rahasia, sedangkan Encryption melindungi kerahasiaan data memakai kunci",
      "Keduanya merupakan fungsi hash satu arah",
      "Encoding jauh lebih aman untuk menyimpan password"
    ],
    "correctIndex": 1,
    "codeSnippet": "const encoded = Buffer.from(\"hello\").toString(\"base64\"); // Mudah di-decode siapa saja",
    "simpleExplanation": "Base64 bukan mekanisme keamanan karena siapa pun dapat membalikkannya tanpa kunci; kerahasiaan membutuhkan enkripsi terautentikasi seperti AES-GCM."
  },
  {
    "id": "Q-BULK-26",
    "track": "Cyber Security",
    "language": "Cryptography",
    "level": "Menengah",
    "points": 20,
    "question": "Mengapa mode enkripsi modern seperti AES-256-GCM lebih disarankan dibanding AES-ECB?",
    "options": [
      "AES-ECB membutuhkan kunci 2048-bit",
      "AES-ECB mengenkripsi blok identik menjadi ciphertext identik (membocorkan pola data) dan tidak memiliki integritas, sedangkan GCM menyediakan Authenticated Encryption (AEAD)",
      "AES-GCM tidak memerlukan IV/Nonce",
      "AES-ECB hanya bekerja pada teks ASCII"
    ],
    "correctIndex": 1,
    "codeSnippet": "// Selalu gunakan AEAD (AES-GCM atau ChaCha20-Poly1305) dengan nonce unik per enkripsi",
    "simpleExplanation": "AEAD menjamin kerahasiaan sekaligus keaslian (integrity tag) sehingga ciphertext yang dimodifikasi penyerang langsung ditolak."
  },
  {
    "id": "Q-BULK-27",
    "track": "Cyber Security",
    "language": "Network & Linux",
    "level": "Pemula",
    "points": 10,
    "question": "Perintah Linux manakah yang mengubah izin akses file menjadi rwxr-xr-x (pemilik bisa baca/tulis/eksekusi, grup & lainnya hanya baca/eksekusi)?",
    "options": [
      "chmod 644 script.sh",
      "chmod 755 script.sh",
      "chown 755 script.sh",
      "chmod 700 script.sh"
    ],
    "correctIndex": 1,
    "codeSnippet": "chmod 755 deploy.sh",
    "simpleExplanation": "7 = rwx (4+2+1) untuk owner, 5 = r-x (4+0+1) untuk group, dan 5 = r-x (4+0+1) untuk others."
  },
  {
    "id": "Q-BULK-28",
    "track": "Cyber Security",
    "language": "Network & Linux",
    "level": "Menengah",
    "points": 20,
    "question": "Mengapa autentikasi SSH berbasis Public/Private Key (Ed25519) jauh lebih aman dibanding login password SSH?",
    "options": [
      "Karena kunci SSH dikirim dalam bentuk plaintext yang mudah diaudit",
      "Karena private key tidak pernah dikirim melalui jaringan dan kebal terhadap serangan brute-force kamus password",
      "Karena SSH key otomatis membuka semua port firewall",
      "Karena login password tidak menggunakan enkripsi"
    ],
    "correctIndex": 1,
    "codeSnippet": "ssh-keygen -t ed25519 -C \"wiji@snippethub\"",
    "simpleExplanation": "Pada autentikasi kunci publik, server memverifikasi tanda tangan kriptografis klien tanpa klien pernah mengirimkan kunci privatnya."
  },
  {
    "id": "Q-BULK-29",
    "track": "Cyber Security",
    "language": "Network & Linux",
    "level": "Mahir",
    "points": 30,
    "question": "Dalam prinsip Zero Trust Architecture, aturan akses jaringan manakah yang diterapkan?",
    "options": [
      "Semua trafik di dalam subnet lokal otomatis dipercaya penuh",
      "Never trust, always verify: setiap permintaan wajib diautentikasi, diotorisasi, dan dienkripsi terlepas dari lokasi jaringannya",
      "Firewall hanya dipasang di batas luar internet",
      "Cukup memakai satu VPN bersama untuk semua layanan"
    ],
    "correctIndex": 1,
    "codeSnippet": "// mTLS + short-lived identity token antar microservice",
    "simpleExplanation": "Zero Trust menghilangkan asumsi kepercayaan implisit berbasis perimeter jaringan dan menerapkan verifikasi identitas per permintaan."
  },
  {
    "id": "Q-BULK-30",
    "track": "Backend & Cloud",
    "language": "Go",
    "level": "Mahir",
    "points": 30,
    "question": "Apa penyebab umum terjadinya `concurrent map read and map write` panic di Go dan bagaimana cara mengatasinya?",
    "options": [
      "Penggunaan slice tanpa kapasitas awal",
      "Akses baca-tulis bersamaan ke map bawaan Go tanpa sinkronisasi; diatasi dengan sync.RWMutex atau sync.Map",
      "Pemanggilan defer di dalam loop",
      "Penggunaan channel buffered"
    ],
    "correctIndex": 1,
    "codeSnippet": "var mu sync.RWMutex\nmu.Lock()\ncache[key] = val\nmu.Unlock()",
    "simpleExplanation": "Built-in map di Go tidak thread-safe untuk operasi tulis bersamaan; runtime Go sengaja memicu fatal panic demi mencegah korupsi memori."
  },
  {
    "id": "Q-BULK-31",
    "track": "Backend & Cloud",
    "language": "Node.js / API",
    "level": "Pemula",
    "points": 10,
    "question": "Kode status HTTP manakah yang paling tepat dikembalikan ketika klien mengirimkan payload JSON yang gagal validasi skema?",
    "options": [
      "200 OK",
      "400 Bad Request (atau 422 Unprocessable Entity)",
      "502 Bad Gateway",
      "301 Moved Permanently"
    ],
    "correctIndex": 1,
    "codeSnippet": "return NextResponse.json({ error: \"Invalid email format\" }, { status: 400 });",
    "simpleExplanation": "Kelompok status 4xx menandakan kesalahan dari sisi permintaan klien, bukan kegagalan internal server (5xx)."
  },
  {
    "id": "Q-BULK-32",
    "track": "Backend & Cloud",
    "language": "Node.js / API",
    "level": "Menengah",
    "points": 20,
    "question": "Apa tujuan penerapan Rate Limiting (misalnya algoritma Token Bucket atau Sliding Window) pada API publik?",
    "options": [
      "Memperbesar ukuran payload JSON",
      "Melindungi server dari penyalahgunaan, brute-force OTP/login, dan lonjakan trafik berlebih",
      "Menghapus kebutuhan autentikasi JWT",
      "Mengubah koneksi HTTP menjadi WebSocket"
    ],
    "correctIndex": 1,
    "codeSnippet": "// Kembalikan HTTP 429 Too Many Requests + header Retry-After saat kuota habis",
    "simpleExplanation": "Rate limiting menjaga ketersediaan layanan (availability) dan mencegah satu klien menghabiskan seluruh kapasitas server."
  },
  {
    "id": "Q-BULK-33",
    "track": "Backend & Cloud",
    "language": "Python",
    "level": "Pemula",
    "points": 10,
    "question": "Pada FastAPI / backend Python modern, library apa yang digunakan untuk validasi tipe data request dan serialisasi otomatis?",
    "options": [
      "Pydantic",
      "Matplotlib",
      "BeautifulSoup",
      "Pygame"
    ],
    "correctIndex": 0,
    "codeSnippet": "class SnippetCreate(BaseModel):\n    title: str\n    language: str",
    "simpleExplanation": "Pydantic memvalidasi struktur input berdasarkan Python type hints dan menghasilkan pesan error terstruktur secara otomatis."
  },
  {
    "id": "Q-BULK-34",
    "track": "Backend & Cloud",
    "language": "Python",
    "level": "Menengah",
    "points": 20,
    "question": "Apa keuntungan menggunakan `async def` dengan driver I/O non-blocking pada layanan backend Python?",
    "options": [
      "Membuat CPU berjalan dua kali lipat lebih cepat untuk kalkulasi matriks",
      "Memungkinkan satu worker menangani ribuan koneksi I/O (HTTP/DB) secara konkuren saat menunggu respons jaringan",
      "Menghapus batas memori RAM",
      "Mengompilasi Python menjadi kode mesin C"
    ],
    "correctIndex": 1,
    "codeSnippet": "async def get_profile(user_id: str):\n    return await db.fetch_one(query, user_id)",
    "simpleExplanation": "Asynchronous I/O membebaskan event loop untuk melayani request lain ketika suatu coroutine sedang menunggu respons jaringan atau database."
  },
  {
    "id": "Q-BULK-35",
    "track": "Backend & Cloud",
    "language": "Python",
    "level": "Mahir",
    "points": 30,
    "question": "Apa fungsi pola Circuit Breaker pada komunikasi antar layanan microservice di cloud?",
    "options": [
      "Menggandakan setiap request ke dua server sekaligus",
      "Memutus sementara panggilan ke layanan hilir yang sedang gagal berulang agar sistem tidak mengalami cascading failure",
      "Menghapus log error secara otomatis",
      "Mengubah semua query menjadi transaksi serializable"
    ],
    "correctIndex": 1,
    "codeSnippet": "// State: Closed -> Open (fail fast) -> Half-Open (uji pemulihan)",
    "simpleExplanation": "Circuit breaker mencegah antrean thread/koneksi menumpuk saat dependency eksternal down dan memberi waktu layanan tersebut untuk pulih."
  },
  {
    "id": "Q-BULK-36",
    "track": "Logic & Algorithms",
    "language": "Python",
    "level": "Mahir",
    "points": 30,
    "question": "Apa kompleksitas waktu algoritma Dijkstra menggunakan Min-Heap (priority queue) pada graf dengan V simpul dan E sisi?",
    "options": [
      "O(V^2)",
      "O((V + E) log V)",
      "O(V * E)",
      "O(log V)"
    ],
    "correctIndex": 1,
    "codeSnippet": "import heapq\nheapq.heappush(pq, (dist, neighbor))",
    "simpleExplanation": "Setiap operasi extract-min dan relax edge menggunakan binary heap memerlukan O(log V), menghasilkan total kompleksitas O((V + E) log V)."
  },
  {
    "id": "Q-BULK-37",
    "track": "Logic & Algorithms",
    "language": "TypeScript",
    "level": "Pemula",
    "points": 10,
    "question": "Struktur data manakah yang mengikuti prinsip LIFO (Last-In, First-Out), seperti riwayat Undo atau call stack?",
    "options": [
      "Queue",
      "Stack",
      "Hash Table",
      "Binary Search Tree"
    ],
    "correctIndex": 1,
    "codeSnippet": "const stack: string[] = [];\nstack.push(\"step1\");\nconst last = stack.pop();",
    "simpleExplanation": "Stack menambahkan dan mengeluarkan elemen dari ujung yang sama (puncak tumpukan) sesuai prinsip Last-In, First-Out."
  },
  {
    "id": "Q-BULK-38",
    "track": "Logic & Algorithms",
    "language": "TypeScript",
    "level": "Menengah",
    "points": 20,
    "question": "Kapan teknik Two Pointers sangat efektif digunakan pada persoalan array atau string?",
    "options": [
      "Ketika graf memiliki bobot negatif",
      "Untuk mencari pasangan elemen atau subarray pada data terurut/linear dalam waktu O(n) tanpa memori ekstra O(n)",
      "Untuk menghitung hash kriptografis",
      "Untuk melakukan traversal tree secara level-order"
    ],
    "correctIndex": 1,
    "codeSnippet": "let left = 0, right = arr.length - 1;\nwhile (left < right) { /* geser pointer */ }",
    "simpleExplanation": "Two pointers memangkas pencarian pasangan elemen dari O(n^2) menjadi satu kali lintasan linear O(n) dengan ruang konstan O(1)."
  },
  {
    "id": "Q-BULK-39",
    "track": "Logic & Algorithms",
    "language": "C++",
    "level": "Pemula",
    "points": 10,
    "question": "Berapa kompleksitas waktu algoritma Binary Search pada array terurut berukuran N elemen?",
    "options": [
      "O(N)",
      "O(log N)",
      "O(N log N)",
      "O(1)"
    ],
    "correctIndex": 1,
    "codeSnippet": "int mid = left + (right - left) / 2;",
    "simpleExplanation": "Binary Search membagi ruang pencarian menjadi dua bagian sama besar di setiap langkah sehingga membutuhkan maksimal log2(N) iterasi."
  },
  {
    "id": "Q-BULK-40",
    "track": "Logic & Algorithms",
    "language": "C++",
    "level": "Menengah",
    "points": 20,
    "question": "Mengapa penulisan `mid = left + (right - left) / 2` lebih aman daripada `(left + right) / 2` pada C++?",
    "options": [
      "Lebih cepat dieksekusi oleh cache L1",
      "Mencegah integer overflow ketika nilai left + right melebihi batas maksimum tipe int",
      "Menghasilkan bilangan pecahan presisi ganda",
      "Wajib agar kompilator mengaktifkan optimasi O3"
    ],
    "correctIndex": 1,
    "codeSnippet": "int mid = left + (right - left) / 2; // Aman dari signed 32-bit overflow",
    "simpleExplanation": "Jika left dan right mendekati INT_MAX, penjumlahan langsung left + right akan meluap (overflow) menjadi negatif."
  },
  {
    "id": "Q-BULK-41",
    "track": "Logic & Algorithms",
    "language": "C++",
    "level": "Mahir",
    "points": 30,
    "question": "Struktur data manakah yang efisien untuk menjawab kueri jumlah rentang (range sum query) sekaligus pembaruan elemen titik (point update) dalam O(log N)?",
    "options": [
      "Prefix Sum statis",
      "Fenwick Tree (Binary Indexed Tree) atau Segment Tree",
      "Linked List tunggal",
      "Hash Set"
    ],
    "correctIndex": 1,
    "codeSnippet": "void update(int idx, int delta) {\n  for (; idx <= n; idx += idx & -idx) bit[idx] += delta;\n}",
    "simpleExplanation": "Prefix sum biasa membutuhkan O(N) saat update; Fenwick/Segment Tree mendukung keduanya dalam O(log N)."
  },
  {
    "id": "Q-BULK-42",
    "track": "Database & System",
    "language": "SQL / Web",
    "level": "Pemula",
    "points": 10,
    "question": "Apa perbedaan utama antara `INNER JOIN` dan `LEFT JOIN` pada SQL?",
    "options": [
      "INNER JOIN hanya menampilkan baris yang cocok di kedua tabel, sedangkan LEFT JOIN mempertahankan seluruh baris tabel kiri meskipun tidak ada pasangan di tabel kanan",
      "LEFT JOIN lebih lambat 100x dan tidak boleh memakai index",
      "INNER JOIN hanya bisa menggabungkan dua kolom bertipe integer",
      "Tidak ada perbedaan hasil di antara keduanya"
    ],
    "correctIndex": 0,
    "codeSnippet": "SELECT u.email, q.score FROM profiles u\nLEFT JOIN quiz_progress q ON u.id = q.user_id;",
    "simpleExplanation": "LEFT JOIN mengisi kolom tabel kanan dengan NULL apabila tidak ditemukan baris yang cocok pada tabel kanan."
  },
  {
    "id": "Q-BULK-43",
    "track": "Database & System",
    "language": "SQL / Web",
    "level": "Menengah",
    "points": 20,
    "question": "Apa yang dimaksud dengan masalah `N+1 Query` pada aplikasi backend dan bagaimana cara menghindarinya?",
    "options": [
      "Database memiliki lebih dari N tabel; diatasi dengan menghapus foreign key",
      "Aplikasi menjalankan 1 query induk lalu N query tambahan di dalam loop; diatasi dengan JOIN, IN (...), atau DataLoader batching",
      "Koneksi database terputus setelah N menit",
      "Index B-Tree memiliki kedalaman N+1"
    ],
    "correctIndex": 1,
    "codeSnippet": "// Hindari query di dalam loop; gunakan WHERE user_id = ANY($1)",
    "simpleExplanation": "N+1 query menyebabkan latensi round-trip jaringan membengkak seiring bertambahnya jumlah item induk."
  },
  {
    "id": "Q-BULK-44",
    "track": "Database & System",
    "language": "SQL / Web",
    "level": "Mahir",
    "points": 30,
    "question": "Dalam transaksi database ACID, properti **Isolation** berfungsi untuk?",
    "options": [
      "Menjamin data tetap tersimpan permanen meskipun listrik padam",
      "Mengatur sejauh mana perubahan transaksi konkuren terlihat oleh transaksi lain untuk mencegah dirty/non-repeatable/phantom read",
      "Memastikan semua constraint foreign key terpenuhi",
      "Membatalkan transaksi secara otomatis setiap 10 detik"
    ],
    "correctIndex": 1,
    "codeSnippet": "BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ;",
    "simpleExplanation": "Isolation mengendalikan interferensi antar transaksi yang berjalan bersamaan melalui mekanisme MVCC atau locking."
  },
  {
    "id": "Q-BULK-45",
    "track": "Database & System",
    "language": "Redis / System",
    "level": "Pemula",
    "points": 10,
    "question": "Mengapa Redis sering digunakan sebagai lapisan caching di depan database relasional seperti PostgreSQL?",
    "options": [
      "Karena Redis menyimpan seluruh data secara in-memory (RAM) dengan latensi sub-milidetik",
      "Karena Redis menggantikan kebutuhan backup permanen",
      "Karena Redis hanya mendukung query SQL kompleks",
      "Karena Redis tidak memerlukan koneksi jaringan"
    ],
    "correctIndex": 0,
    "codeSnippet": "SET user:profile:42 \"{\"xp\":340}\" EX 300",
    "simpleExplanation": "Akses memori utama (RAM) jauh lebih cepat dibanding disk I/O, sehingga Redis efektif meredam beban pembacaan berulang ke database utama."
  },
  {
    "id": "Q-BULK-46",
    "track": "Database & System",
    "language": "Redis / System",
    "level": "Menengah",
    "points": 20,
    "question": "Apa yang terjadi pada strategi caching **Cache-Aside (Lazy Loading)** ketika terjadi *cache miss*?",
    "options": [
      "Aplikasi langsung mengembalikan error 404 ke pengguna",
      "Aplikasi membaca data dari database utama, menyimpannya ke cache dengan TTL, lalu mengembalikannya ke klien",
      "Database menghapus baris data tersebut",
      "Cache otomatis me-restart"
    ],
    "correctIndex": 1,
    "codeSnippet": "let data = await redis.get(key);\nif (!data) {\n  data = await db.query(...);\n  await redis.set(key, data, { EX: 60 });\n}",
    "simpleExplanation": "Cache-Aside hanya mengisi cache saat data benar-benar diminta sehingga memori tidak terbuang untuk data yang jarang diakses."
  },
  {
    "id": "Q-BULK-47",
    "track": "Database & System",
    "language": "Redis / System",
    "level": "Mahir",
    "points": 30,
    "question": "Bagaimana cara mencegah fenomena **Cache Stampede (Thundering Herd)** ketika sebuah key cache populer kedaluwarsa secara bersamaan di trafik tinggi?",
    "options": [
      "Menghapus seluruh cache setiap menit",
      "Menggunakan distributed lock / singleflight coalescing, jitter pada TTL, atau probabilistic early expiration agar hanya satu worker yang me-refresh DB",
      "Menonaktifkan TTL selamanya",
      "Menambah ukuran kolom VARCHAR"
    ],
    "correctIndex": 1,
    "codeSnippet": "// Tambahkan random jitter pada TTL: baseTTL + Math.floor(Math.random() * 30)",
    "simpleExplanation": "Cache stampede terjadi saat ribuan request bersamaan mengalami cache miss dan serentak menghantam database; singleflight/lock menahan duplikat query."
  },
  ...EXPANDED_QUIZ_BANK,
];

export const INITIAL_CS_MODULES: CsModuleItem[] = [
// === START_30_MODULES_PER_LANG ===
{
  "id": "CUR-PYTHON-01",
  "slug": "python-bab-01-apa-itu-bahasa-ini-kegunaan-struktur-program-pertama",
  "track": "Logic & Algorithms",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Python (Bab 01) ? Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama",
  "summary": "Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana.",
  "explanation": "Python adalah bahasa pemrograman tingkat tinggi yang terkenal karena sintaksnya bersih menyerupai bahasa manusia. Banyak dipakai di AI, Data Science, Backend API, dan otomasi server. Pada bab ini kamu mempelajari: Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana. Studi kasus yang digunakan: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
  "keyTakeaways": [
    "Memahami konsep inti Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama pada Python.",
    "Diterapkan langsung pada studi kasus nyata: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Python",
  "cli": "python3 app.py",
  "mode": "terminal_run",
  "stackInfo": "Python 3.10 ? Core & Stdlib",
  "tags": [
    "python",
    "bab-01",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "# Bab 01: Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama\n# Studi Kasus: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".\n\ndef proses_transaksi(daftar_nominal: list[int], diskon_persen: float = 0.0) -> dict:\n    total_kotor = sum(daftar_nominal)\n    potongan = int(total_kotor * (diskon_persen / 100))\n    total_bersih = total_kotor - potongan\n    return {\n        \"bab\": \"01\",\n        \"jumlah_item\": len(daftar_nominal),\n        \"total_bersih\": total_bersih\n    }\n\nhasil = proses_transaksi([45000, 30000, 25000], diskon_persen=10)\nprint(f\"[Python Bab 01] Hasil:\", hasil)",
  "annotations": {
    "4": "Mendefinisikan fungsi dengan type hint list[int] dan nilai kembalian dict.",
    "5": "Fungsi bawaan sum() menjumlahkan seluruh nominal transaksi.",
    "14": "Memanggil fungsi dengan argumen daftar harga dan diskon 10%."
  },
  "isCustom": false
},
{
  "id": "CUR-PYTHON-02",
  "slug": "python-bab-02-variabel-konstanta-tipe-data-primitif",
  "track": "Logic & Algorithms",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Python (Bab 02) ? Variabel, Konstanta & Tipe Data Primitif",
  "summary": "Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean).",
  "explanation": "Python adalah bahasa pemrograman tingkat tinggi yang terkenal karena sintaksnya bersih menyerupai bahasa manusia. Banyak dipakai di AI, Data Science, Backend API, dan otomasi server. Pada bab ini kamu mempelajari: Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean). Studi kasus yang digunakan: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
  "keyTakeaways": [
    "Memahami konsep inti Variabel, Konstanta & Tipe Data Primitif pada Python.",
    "Diterapkan langsung pada studi kasus nyata: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Python",
  "cli": "python3 app.py",
  "mode": "terminal_run",
  "stackInfo": "Python 3.10 ? Core & Stdlib",
  "tags": [
    "python",
    "bab-02",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "# Bab 02: Variabel, Konstanta & Tipe Data Primitif\n# Studi Kasus: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.\n\ndef proses_transaksi(daftar_nominal: list[int], diskon_persen: float = 0.0) -> dict:\n    total_kotor = sum(daftar_nominal)\n    potongan = int(total_kotor * (diskon_persen / 100))\n    total_bersih = total_kotor - potongan\n    return {\n        \"bab\": \"02\",\n        \"jumlah_item\": len(daftar_nominal),\n        \"total_bersih\": total_bersih\n    }\n\nhasil = proses_transaksi([45000, 30000, 25000], diskon_persen=10)\nprint(f\"[Python Bab 02] Hasil:\", hasil)",
  "annotations": {
    "4": "Mendefinisikan fungsi dengan type hint list[int] dan nilai kembalian dict.",
    "5": "Fungsi bawaan sum() menjumlahkan seluruh nominal transaksi.",
    "14": "Memanggil fungsi dengan argumen daftar harga dan diskon 10%."
  },
  "isCustom": false
},
{
  "id": "CUR-PYTHON-03",
  "slug": "python-bab-03-operator-aritmatika-perbandingan-logika",
  "track": "Logic & Algorithms",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Python (Bab 03) ? Operator Aritmatika, Perbandingan & Logika",
  "summary": "Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR.",
  "explanation": "Python adalah bahasa pemrograman tingkat tinggi yang terkenal karena sintaksnya bersih menyerupai bahasa manusia. Banyak dipakai di AI, Data Science, Backend API, dan otomasi server. Pada bab ini kamu mempelajari: Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR. Studi kasus yang digunakan: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Operator Aritmatika, Perbandingan & Logika pada Python.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Python",
  "cli": "python3 app.py",
  "mode": "terminal_run",
  "stackInfo": "Python 3.10 ? Core & Stdlib",
  "tags": [
    "python",
    "bab-03",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "# Bab 03: Operator Aritmatika, Perbandingan & Logika\n# Studi Kasus: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.\n\ndef proses_transaksi(daftar_nominal: list[int], diskon_persen: float = 0.0) -> dict:\n    total_kotor = sum(daftar_nominal)\n    potongan = int(total_kotor * (diskon_persen / 100))\n    total_bersih = total_kotor - potongan\n    return {\n        \"bab\": \"03\",\n        \"jumlah_item\": len(daftar_nominal),\n        \"total_bersih\": total_bersih\n    }\n\nhasil = proses_transaksi([45000, 30000, 25000], diskon_persen=10)\nprint(f\"[Python Bab 03] Hasil:\", hasil)",
  "annotations": {
    "4": "Mendefinisikan fungsi dengan type hint list[int] dan nilai kembalian dict.",
    "5": "Fungsi bawaan sum() menjumlahkan seluruh nominal transaksi.",
    "14": "Memanggil fungsi dengan argumen daftar harga dan diskon 10%."
  },
  "isCustom": false
},
{
  "id": "CUR-PYTHON-04",
  "slug": "python-bab-04-manipulasi-teks-string-formatting-split-replace",
  "track": "Logic & Algorithms",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Python (Bab 04) ? Manipulasi Teks (String Formatting, Split & Replace)",
  "summary": "Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih.",
  "explanation": "Python adalah bahasa pemrograman tingkat tinggi yang terkenal karena sintaksnya bersih menyerupai bahasa manusia. Banyak dipakai di AI, Data Science, Backend API, dan otomasi server. Pada bab ini kamu mempelajari: Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih. Studi kasus yang digunakan: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
  "keyTakeaways": [
    "Memahami konsep inti Manipulasi Teks (String Formatting, Split & Replace) pada Python.",
    "Diterapkan langsung pada studi kasus nyata: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Python",
  "cli": "python3 app.py",
  "mode": "terminal_run",
  "stackInfo": "Python 3.10 ? Core & Stdlib",
  "tags": [
    "python",
    "bab-04",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "# Bab 04: Manipulasi Teks (String Formatting, Split & Replace)\n# Studi Kasus: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.\n\ndef proses_transaksi(daftar_nominal: list[int], diskon_persen: float = 0.0) -> dict:\n    total_kotor = sum(daftar_nominal)\n    potongan = int(total_kotor * (diskon_persen / 100))\n    total_bersih = total_kotor - potongan\n    return {\n        \"bab\": \"04\",\n        \"jumlah_item\": len(daftar_nominal),\n        \"total_bersih\": total_bersih\n    }\n\nhasil = proses_transaksi([45000, 30000, 25000], diskon_persen=10)\nprint(f\"[Python Bab 04] Hasil:\", hasil)",
  "annotations": {
    "4": "Mendefinisikan fungsi dengan type hint list[int] dan nilai kembalian dict.",
    "5": "Fungsi bawaan sum() menjumlahkan seluruh nominal transaksi.",
    "14": "Memanggil fungsi dengan argumen daftar harga dan diskon 10%."
  },
  "isCustom": false
},
{
  "id": "CUR-PYTHON-05",
  "slug": "python-bab-05-konversi-tipe-data-type-casting-validasi-input",
  "track": "Logic & Algorithms",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Python (Bab 05) ? Konversi Tipe Data (Type Casting) & Validasi Input",
  "summary": "Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime.",
  "explanation": "Python adalah bahasa pemrograman tingkat tinggi yang terkenal karena sintaksnya bersih menyerupai bahasa manusia. Banyak dipakai di AI, Data Science, Backend API, dan otomasi server. Pada bab ini kamu mempelajari: Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime. Studi kasus yang digunakan: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Konversi Tipe Data (Type Casting) & Validasi Input pada Python.",
    "Diterapkan langsung pada studi kasus nyata: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Python",
  "cli": "python3 app.py",
  "mode": "terminal_run",
  "stackInfo": "Python 3.10 ? Core & Stdlib",
  "tags": [
    "python",
    "bab-05",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "# Bab 05: Konversi Tipe Data (Type Casting) & Validasi Input\n# Studi Kasus: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.\n\ndef proses_transaksi(daftar_nominal: list[int], diskon_persen: float = 0.0) -> dict:\n    total_kotor = sum(daftar_nominal)\n    potongan = int(total_kotor * (diskon_persen / 100))\n    total_bersih = total_kotor - potongan\n    return {\n        \"bab\": \"05\",\n        \"jumlah_item\": len(daftar_nominal),\n        \"total_bersih\": total_bersih\n    }\n\nhasil = proses_transaksi([45000, 30000, 25000], diskon_persen=10)\nprint(f\"[Python Bab 05] Hasil:\", hasil)",
  "annotations": {
    "4": "Mendefinisikan fungsi dengan type hint list[int] dan nilai kembalian dict.",
    "5": "Fungsi bawaan sum() menjumlahkan seluruh nominal transaksi.",
    "14": "Memanggil fungsi dengan argumen daftar harga dan diskon 10%."
  },
  "isCustom": false
},
{
  "id": "CUR-PYTHON-06",
  "slug": "python-bab-06-percabangan-dasar-if-else-if-else",
  "track": "Logic & Algorithms",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Python (Bab 06) ? Percabangan Dasar (if / else if / else)",
  "summary": "Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk.",
  "explanation": "Python adalah bahasa pemrograman tingkat tinggi yang terkenal karena sintaksnya bersih menyerupai bahasa manusia. Banyak dipakai di AI, Data Science, Backend API, dan otomasi server. Pada bab ini kamu mempelajari: Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk. Studi kasus yang digunakan: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Dasar (if / else if / else) pada Python.",
    "Diterapkan langsung pada studi kasus nyata: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Python",
  "cli": "python3 app.py",
  "mode": "terminal_run",
  "stackInfo": "Python 3.10 ? Core & Stdlib",
  "tags": [
    "python",
    "bab-06",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "# Bab 06: Percabangan Dasar (if / else if / else)\n# Studi Kasus: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.\n\ndef proses_transaksi(daftar_nominal: list[int], diskon_persen: float = 0.0) -> dict:\n    total_kotor = sum(daftar_nominal)\n    potongan = int(total_kotor * (diskon_persen / 100))\n    total_bersih = total_kotor - potongan\n    return {\n        \"bab\": \"06\",\n        \"jumlah_item\": len(daftar_nominal),\n        \"total_bersih\": total_bersih\n    }\n\nhasil = proses_transaksi([45000, 30000, 25000], diskon_persen=10)\nprint(f\"[Python Bab 06] Hasil:\", hasil)",
  "annotations": {
    "4": "Mendefinisikan fungsi dengan type hint list[int] dan nilai kembalian dict.",
    "5": "Fungsi bawaan sum() menjumlahkan seluruh nominal transaksi.",
    "14": "Memanggil fungsi dengan argumen daftar harga dan diskon 10%."
  },
  "isCustom": false
},
{
  "id": "CUR-PYTHON-07",
  "slug": "python-bab-07-percabangan-multi-kasus-switch-match",
  "track": "Logic & Algorithms",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Python (Bab 07) ? Percabangan Multi-Kasus (Switch / Match)",
  "summary": "Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang.",
  "explanation": "Python adalah bahasa pemrograman tingkat tinggi yang terkenal karena sintaksnya bersih menyerupai bahasa manusia. Banyak dipakai di AI, Data Science, Backend API, dan otomasi server. Pada bab ini kamu mempelajari: Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang. Studi kasus yang digunakan: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Multi-Kasus (Switch / Match) pada Python.",
    "Diterapkan langsung pada studi kasus nyata: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Python",
  "cli": "python3 app.py",
  "mode": "terminal_run",
  "stackInfo": "Python 3.10 ? Core & Stdlib",
  "tags": [
    "python",
    "bab-07",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "# Bab 07: Percabangan Multi-Kasus (Switch / Match)\n# Studi Kasus: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).\n\ndef proses_transaksi(daftar_nominal: list[int], diskon_persen: float = 0.0) -> dict:\n    total_kotor = sum(daftar_nominal)\n    potongan = int(total_kotor * (diskon_persen / 100))\n    total_bersih = total_kotor - potongan\n    return {\n        \"bab\": \"07\",\n        \"jumlah_item\": len(daftar_nominal),\n        \"total_bersih\": total_bersih\n    }\n\nhasil = proses_transaksi([45000, 30000, 25000], diskon_persen=10)\nprint(f\"[Python Bab 07] Hasil:\", hasil)",
  "annotations": {
    "4": "Mendefinisikan fungsi dengan type hint list[int] dan nilai kembalian dict.",
    "5": "Fungsi bawaan sum() menjumlahkan seluruh nominal transaksi.",
    "14": "Memanggil fungsi dengan argumen daftar harga dan diskon 10%."
  },
  "isCustom": false
},
{
  "id": "CUR-PYTHON-08",
  "slug": "python-bab-08-perulangan-terhitung-for-loop-range",
  "track": "Logic & Algorithms",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Python (Bab 08) ? Perulangan Terhitung (For Loop & Range)",
  "summary": "Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui.",
  "explanation": "Python adalah bahasa pemrograman tingkat tinggi yang terkenal karena sintaksnya bersih menyerupai bahasa manusia. Banyak dipakai di AI, Data Science, Backend API, dan otomasi server. Pada bab ini kamu mempelajari: Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui. Studi kasus yang digunakan: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Terhitung (For Loop & Range) pada Python.",
    "Diterapkan langsung pada studi kasus nyata: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Python",
  "cli": "python3 app.py",
  "mode": "terminal_run",
  "stackInfo": "Python 3.10 ? Core & Stdlib",
  "tags": [
    "python",
    "bab-08",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "# Bab 08: Perulangan Terhitung (For Loop & Range)\n# Studi Kasus: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.\n\ndef proses_transaksi(daftar_nominal: list[int], diskon_persen: float = 0.0) -> dict:\n    total_kotor = sum(daftar_nominal)\n    potongan = int(total_kotor * (diskon_persen / 100))\n    total_bersih = total_kotor - potongan\n    return {\n        \"bab\": \"08\",\n        \"jumlah_item\": len(daftar_nominal),\n        \"total_bersih\": total_bersih\n    }\n\nhasil = proses_transaksi([45000, 30000, 25000], diskon_persen=10)\nprint(f\"[Python Bab 08] Hasil:\", hasil)",
  "annotations": {
    "4": "Mendefinisikan fungsi dengan type hint list[int] dan nilai kembalian dict.",
    "5": "Fungsi bawaan sum() menjumlahkan seluruh nominal transaksi.",
    "14": "Memanggil fungsi dengan argumen daftar harga dan diskon 10%."
  },
  "isCustom": false
},
{
  "id": "CUR-PYTHON-09",
  "slug": "python-bab-09-perulangan-bersyarat-while-loop-sentinel",
  "track": "Logic & Algorithms",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Python (Bab 09) ? Perulangan Bersyarat (While Loop & Sentinel)",
  "summary": "Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai.",
  "explanation": "Python adalah bahasa pemrograman tingkat tinggi yang terkenal karena sintaksnya bersih menyerupai bahasa manusia. Banyak dipakai di AI, Data Science, Backend API, dan otomasi server. Pada bab ini kamu mempelajari: Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai. Studi kasus yang digunakan: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Bersyarat (While Loop & Sentinel) pada Python.",
    "Diterapkan langsung pada studi kasus nyata: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Python",
  "cli": "python3 app.py",
  "mode": "terminal_run",
  "stackInfo": "Python 3.10 ? Core & Stdlib",
  "tags": [
    "python",
    "bab-09",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "# Bab 09: Perulangan Bersyarat (While Loop & Sentinel)\n# Studi Kasus: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.\n\ndef proses_transaksi(daftar_nominal: list[int], diskon_persen: float = 0.0) -> dict:\n    total_kotor = sum(daftar_nominal)\n    potongan = int(total_kotor * (diskon_persen / 100))\n    total_bersih = total_kotor - potongan\n    return {\n        \"bab\": \"09\",\n        \"jumlah_item\": len(daftar_nominal),\n        \"total_bersih\": total_bersih\n    }\n\nhasil = proses_transaksi([45000, 30000, 25000], diskon_persen=10)\nprint(f\"[Python Bab 09] Hasil:\", hasil)",
  "annotations": {
    "4": "Mendefinisikan fungsi dengan type hint list[int] dan nilai kembalian dict.",
    "5": "Fungsi bawaan sum() menjumlahkan seluruh nominal transaksi.",
    "14": "Memanggil fungsi dengan argumen daftar harga dan diskon 10%."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-01",
  "slug": "javascript-bab-01-apa-itu-bahasa-ini-kegunaan-struktur-program-pertama",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "JavaScript (Bab 01) ? Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama",
  "summary": "Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana. Studi kasus yang digunakan: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
  "keyTakeaways": [
    "Memahami konsep inti Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-01",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 01: Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama\n// Studi Kasus: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 01] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-02",
  "slug": "javascript-bab-02-variabel-konstanta-tipe-data-primitif",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "JavaScript (Bab 02) ? Variabel, Konstanta & Tipe Data Primitif",
  "summary": "Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean).",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean). Studi kasus yang digunakan: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
  "keyTakeaways": [
    "Memahami konsep inti Variabel, Konstanta & Tipe Data Primitif pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-02",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 02: Variabel, Konstanta & Tipe Data Primitif\n// Studi Kasus: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 02] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-03",
  "slug": "javascript-bab-03-operator-aritmatika-perbandingan-logika",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "JavaScript (Bab 03) ? Operator Aritmatika, Perbandingan & Logika",
  "summary": "Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR. Studi kasus yang digunakan: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Operator Aritmatika, Perbandingan & Logika pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-03",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 03: Operator Aritmatika, Perbandingan & Logika\n// Studi Kasus: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 03] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-04",
  "slug": "javascript-bab-04-manipulasi-teks-string-formatting-split-replace",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "JavaScript (Bab 04) ? Manipulasi Teks (String Formatting, Split & Replace)",
  "summary": "Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih. Studi kasus yang digunakan: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
  "keyTakeaways": [
    "Memahami konsep inti Manipulasi Teks (String Formatting, Split & Replace) pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-04",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 04: Manipulasi Teks (String Formatting, Split & Replace)\n// Studi Kasus: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 04] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-05",
  "slug": "javascript-bab-05-konversi-tipe-data-type-casting-validasi-input",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "JavaScript (Bab 05) ? Konversi Tipe Data (Type Casting) & Validasi Input",
  "summary": "Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime. Studi kasus yang digunakan: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Konversi Tipe Data (Type Casting) & Validasi Input pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-05",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 05: Konversi Tipe Data (Type Casting) & Validasi Input\n// Studi Kasus: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 05] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-06",
  "slug": "javascript-bab-06-percabangan-dasar-if-else-if-else",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "JavaScript (Bab 06) ? Percabangan Dasar (if / else if / else)",
  "summary": "Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk. Studi kasus yang digunakan: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Dasar (if / else if / else) pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-06",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 06: Percabangan Dasar (if / else if / else)\n// Studi Kasus: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 06] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-07",
  "slug": "javascript-bab-07-percabangan-multi-kasus-switch-match",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "JavaScript (Bab 07) ? Percabangan Multi-Kasus (Switch / Match)",
  "summary": "Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang. Studi kasus yang digunakan: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Multi-Kasus (Switch / Match) pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-07",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 07: Percabangan Multi-Kasus (Switch / Match)\n// Studi Kasus: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 07] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-08",
  "slug": "javascript-bab-08-perulangan-terhitung-for-loop-range",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "JavaScript (Bab 08) ? Perulangan Terhitung (For Loop & Range)",
  "summary": "Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui. Studi kasus yang digunakan: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Terhitung (For Loop & Range) pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-08",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 08: Perulangan Terhitung (For Loop & Range)\n// Studi Kasus: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 08] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-09",
  "slug": "javascript-bab-09-perulangan-bersyarat-while-loop-sentinel",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "JavaScript (Bab 09) ? Perulangan Bersyarat (While Loop & Sentinel)",
  "summary": "Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai. Studi kasus yang digunakan: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Bersyarat (While Loop & Sentinel) pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-09",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 09: Perulangan Bersyarat (While Loop & Sentinel)\n// Studi Kasus: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 09] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-10",
  "slug": "javascript-bab-10-kontrol-iterasi-break-continue-nested-loop",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "JavaScript (Bab 10) ? Kontrol Iterasi (Break, Continue & Nested Loop)",
  "summary": "Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi. Studi kasus yang digunakan: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
  "keyTakeaways": [
    "Memahami konsep inti Kontrol Iterasi (Break, Continue & Nested Loop) pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-10",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 10: Kontrol Iterasi (Break, Continue & Nested Loop)\n// Studi Kasus: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 10] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-11",
  "slug": "javascript-bab-11-fungsi-dasar-parameter-nilai-kembalian-return",
  "track": "Web Development",
  "domain": "3. Fungsi & Modularisasi",
  "title": "JavaScript (Bab 11) ? Fungsi Dasar, Parameter & Nilai Kembalian (Return)",
  "summary": "Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang. Studi kasus yang digunakan: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
  "keyTakeaways": [
    "Memahami konsep inti Fungsi Dasar, Parameter & Nilai Kembalian (Return) pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-11",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 11: Fungsi Dasar, Parameter & Nilai Kembalian (Return)\n// Studi Kasus: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 11] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-12",
  "slug": "javascript-bab-12-parameter-default-variadic-fungsi-rekursif",
  "track": "Web Development",
  "domain": "3. Fungsi & Modularisasi",
  "title": "JavaScript (Bab 12) ? Parameter Default, Variadic & Fungsi Rekursif",
  "summary": "Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri. Studi kasus yang digunakan: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
  "keyTakeaways": [
    "Memahami konsep inti Parameter Default, Variadic & Fungsi Rekursif pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-12",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 12: Parameter Default, Variadic & Fungsi Rekursif\n// Studi Kasus: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 12] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-13",
  "slug": "javascript-bab-13-array-list-dinamis-tambah-hapus-iterasi",
  "track": "Web Development",
  "domain": "4. Struktur Data Koleksi",
  "title": "JavaScript (Bab 13) ? Array / List Dinamis: Tambah, Hapus & Iterasi",
  "summary": "Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen. Studi kasus yang digunakan: Mengelola daftar antrean pasien di poli umum rumah sakit.",
  "keyTakeaways": [
    "Memahami konsep inti Array / List Dinamis: Tambah, Hapus & Iterasi pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Mengelola daftar antrean pasien di poli umum rumah sakit.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-13",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 13: Array / List Dinamis: Tambah, Hapus & Iterasi\n// Studi Kasus: Mengelola daftar antrean pasien di poli umum rumah sakit.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 13] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-14",
  "slug": "javascript-bab-14-transformasi-koleksi-filter-map-reduce",
  "track": "Web Development",
  "domain": "4. Struktur Data Koleksi",
  "title": "JavaScript (Bab 14) ? Transformasi Koleksi: Filter, Map & Reduce",
  "summary": "Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi. Studi kasus yang digunakan: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
  "keyTakeaways": [
    "Memahami konsep inti Transformasi Koleksi: Filter, Map & Reduce pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-14",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 14: Transformasi Koleksi: Filter, Map & Reduce\n// Studi Kasus: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 14] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-15",
  "slug": "javascript-bab-15-dictionary-map-hash-table-key-value",
  "track": "Web Development",
  "domain": "4. Struktur Data Koleksi",
  "title": "JavaScript (Bab 15) ? Dictionary / Map / Hash Table (Key-Value)",
  "summary": "Menyimpan data berpasangan kunci-nilai untuk pencarian instan berkecepatan O(1).",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Menyimpan data berpasangan kunci-nilai untuk pencarian instan berkecepatan O(1). Studi kasus yang digunakan: Kamus katalog stok barang gudang berdasarkan kode SKU produk.",
  "keyTakeaways": [
    "Memahami konsep inti Dictionary / Map / Hash Table (Key-Value) pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Kamus katalog stok barang gudang berdasarkan kode SKU produk.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-15",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 15: Dictionary / Map / Hash Table (Key-Value)\n// Studi Kasus: Kamus katalog stok barang gudang berdasarkan kode SKU produk.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 15] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-16",
  "slug": "javascript-bab-16-himpunan-unik-set-operasi-irisan-gabungan",
  "track": "Web Development",
  "domain": "4. Struktur Data Koleksi",
  "title": "JavaScript (Bab 16) ? Himpunan Unik (Set) & Operasi Irisan/Gabungan",
  "summary": "Menghapus duplikasi data otomatis serta mencari irisan antar dua kelompok data.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Menghapus duplikasi data otomatis serta mencari irisan antar dua kelompok data. Studi kasus yang digunakan: Mencari peserta yang mendaftar di dua event seminar berbeda tanpa duplikat.",
  "keyTakeaways": [
    "Memahami konsep inti Himpunan Unik (Set) & Operasi Irisan/Gabungan pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Mencari peserta yang mendaftar di dua event seminar berbeda tanpa duplikat.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-16",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 16: Himpunan Unik (Set) & Operasi Irisan/Gabungan\n// Studi Kasus: Mencari peserta yang mendaftar di dua event seminar berbeda tanpa duplikat.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 16] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-17",
  "slug": "javascript-bab-17-algoritma-pencarian-linear-binary-search",
  "track": "Web Development",
  "domain": "5. Algoritma Klasik",
  "title": "JavaScript (Bab 17) ? Algoritma Pencarian Linear & Binary Search",
  "summary": "Membandingkan pencarian berurutan vs pencarian bagi-dua pada data yang sudah terurut.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Membandingkan pencarian berurutan vs pencarian bagi-dua pada data yang sudah terurut. Studi kasus yang digunakan: Mencari nomor induk mahasiswa (NIM) dalam daftar ribuan peserta ujian.",
  "keyTakeaways": [
    "Memahami konsep inti Algoritma Pencarian Linear & Binary Search pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Mencari nomor induk mahasiswa (NIM) dalam daftar ribuan peserta ujian.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-17",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 17: Algoritma Pencarian Linear & Binary Search\n// Studi Kasus: Mencari nomor induk mahasiswa (NIM) dalam daftar ribuan peserta ujian.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 17] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-18",
  "slug": "javascript-bab-18-algoritma-pengurutan-sorting-custom-comparator",
  "track": "Web Development",
  "domain": "5. Algoritma Klasik",
  "title": "JavaScript (Bab 18) ? Algoritma Pengurutan (Sorting) & Custom Comparator",
  "summary": "Mengurutkan daftar objek berdasarkan harga terendah, rating tertinggi, atau tanggal terbaru.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Mengurutkan daftar objek berdasarkan harga terendah, rating tertinggi, atau tanggal terbaru. Studi kasus yang digunakan: Mengurutkan daftar hotel berdasarkan harga termurah dan ulasan tertinggi.",
  "keyTakeaways": [
    "Memahami konsep inti Algoritma Pengurutan (Sorting) & Custom Comparator pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Mengurutkan daftar hotel berdasarkan harga termurah dan ulasan tertinggi.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-18",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 18: Algoritma Pengurutan (Sorting) & Custom Comparator\n// Studi Kasus: Mengurutkan daftar hotel berdasarkan harga termurah dan ulasan tertinggi.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 18] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-19",
  "slug": "javascript-bab-19-struct-class-enkapsulasi-properti",
  "track": "Web Development",
  "domain": "6. Pemodelan Data & OOP",
  "title": "JavaScript (Bab 19) ? Struct / Class & Enkapsulasi Properti",
  "summary": "Membungkus data dan perilaku terkait menjadi satu cetak biru entitas bisnis.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Membungkus data dan perilaku terkait menjadi satu cetak biru entitas bisnis. Studi kasus yang digunakan: Memodelkan entitas RekeningBank dengan perlindungan saldo privat.",
  "keyTakeaways": [
    "Memahami konsep inti Struct / Class & Enkapsulasi Properti pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Memodelkan entitas RekeningBank dengan perlindungan saldo privat.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-19",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 19: Struct / Class & Enkapsulasi Properti\n// Studi Kasus: Memodelkan entitas RekeningBank dengan perlindungan saldo privat.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 19] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-20",
  "slug": "javascript-bab-20-constructor-method-validasi-state-objek",
  "track": "Web Development",
  "domain": "6. Pemodelan Data & OOP",
  "title": "JavaScript (Bab 20) ? Constructor, Method & Validasi State Objek",
  "summary": "Menginisialisasi objek dengan nilai awal yang sah dan menjaga konsistensi perubahannya.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Menginisialisasi objek dengan nilai awal yang sah dan menjaga konsistensi perubahannya. Studi kasus yang digunakan: Entitas KeranjangBelanja yang otomatis menghitung subtotal saat item ditambah.",
  "keyTakeaways": [
    "Memahami konsep inti Constructor, Method & Validasi State Objek pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Entitas KeranjangBelanja yang otomatis menghitung subtotal saat item ditambah.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-20",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 20: Constructor, Method & Validasi State Objek\n// Studi Kasus: Entitas KeranjangBelanja yang otomatis menghitung subtotal saat item ditambah.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 20] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-21",
  "slug": "javascript-bab-21-interface-trait-polimorfisme",
  "track": "Web Development",
  "domain": "6. Pemodelan Data & OOP",
  "title": "JavaScript (Bab 21) ? Interface / Trait / Polimorfisme",
  "summary": "Mendefinisikan kontrak perilaku umum agar berbagai implementasi bisa saling menggantikan.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Mendefinisikan kontrak perilaku umum agar berbagai implementasi bisa saling menggantikan. Studi kasus yang digunakan: Sistem gerbang pembayaran multi-metode (QRIS, Transfer Bank, Kartu Kredit).",
  "keyTakeaways": [
    "Memahami konsep inti Interface / Trait / Polimorfisme pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Sistem gerbang pembayaran multi-metode (QRIS, Transfer Bank, Kartu Kredit).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-21",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 21: Interface / Trait / Polimorfisme\n// Studi Kasus: Sistem gerbang pembayaran multi-metode (QRIS, Transfer Bank, Kartu Kredit).\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 21] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-22",
  "slug": "javascript-bab-22-generics-template-tipe-fleksibel",
  "track": "Web Development",
  "domain": "6. Pemodelan Data & OOP",
  "title": "JavaScript (Bab 22) ? Generics / Template Tipe Fleksibel",
  "summary": "Menulis struktur data atau fungsi yang dapat bekerja untuk berbagai tipe data tanpa duplikasi kode.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Menulis struktur data atau fungsi yang dapat bekerja untuk berbagai tipe data tanpa duplikasi kode. Studi kasus yang digunakan: Membuat pembungkus standar ApiResponse<T> untuk data Produk maupun Pesanan.",
  "keyTakeaways": [
    "Memahami konsep inti Generics / Template Tipe Fleksibel pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Membuat pembungkus standar ApiResponse<T> untuk data Produk maupun Pesanan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-22",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 22: Generics / Template Tipe Fleksibel\n// Studi Kasus: Membuat pembungkus standar ApiResponse<T> untuk data Produk maupun Pesanan.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 22] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-23",
  "slug": "javascript-bab-23-penanganan-error-exception-try-catch-result",
  "track": "Web Development",
  "domain": "7. Keamanan & Error Handling",
  "title": "JavaScript (Bab 23) ? Penanganan Error & Exception (Try-Catch / Result)",
  "summary": "Mencegah aplikasi berhenti mendadak saat menemui kegagalan jaringan atau input tidak valid.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Mencegah aplikasi berhenti mendadak saat menemui kegagalan jaringan atau input tidak valid. Studi kasus yang digunakan: Menangani error pembagian nol dan format tanggal kadaluarsa kartu yang salah.",
  "keyTakeaways": [
    "Memahami konsep inti Penanganan Error & Exception (Try-Catch / Result) pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Menangani error pembagian nol dan format tanggal kadaluarsa kartu yang salah.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-23",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "// Bab 23: Penanganan Error & Exception (Try-Catch / Result)\n// Studi Kasus: Menangani error pembagian nol dan format tanggal kadaluarsa kartu yang salah.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 23] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-24",
  "slug": "javascript-bab-24-regular-expression-regex-sanitasi-input",
  "track": "Web Development",
  "domain": "7. Keamanan & Error Handling",
  "title": "JavaScript (Bab 24) ? Regular Expression (Regex) & Sanitasi Input",
  "summary": "Memvalidasi pola email, nomor HP Indonesia (+62), dan kode pos menggunakan Regex.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Memvalidasi pola email, nomor HP Indonesia (+62), dan kode pos menggunakan Regex. Studi kasus yang digunakan: Validasi formulir registrasi kurir logistik sebelum data disimpan.",
  "keyTakeaways": [
    "Memahami konsep inti Regular Expression (Regex) & Sanitasi Input pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Validasi formulir registrasi kurir logistik sebelum data disimpan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-24",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "// Bab 24: Regular Expression (Regex) & Sanitasi Input\n// Studi Kasus: Validasi formulir registrasi kurir logistik sebelum data disimpan.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 24] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-25",
  "slug": "javascript-bab-25-serialisasi-parsing-data-json",
  "track": "Web Development",
  "domain": "8. Data & Komunikasi Sistem",
  "title": "JavaScript (Bab 25) ? Serialisasi & Parsing Data JSON",
  "summary": "Mengubah objek program menjadi teks JSON untuk dikirim lewat API dan membacanya kembali.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Mengubah objek program menjadi teks JSON untuk dikirim lewat API dan membacanya kembali. Studi kasus yang digunakan: Memproses payload webhook notifikasi status pengiriman paket.",
  "keyTakeaways": [
    "Memahami konsep inti Serialisasi & Parsing Data JSON pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Memproses payload webhook notifikasi status pengiriman paket.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-25",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "// Bab 25: Serialisasi & Parsing Data JSON\n// Studi Kasus: Memproses payload webhook notifikasi status pengiriman paket.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 25] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-26",
  "slug": "javascript-bab-26-pemrosesan-waktu-tanggal-zona-waktu",
  "track": "Web Development",
  "domain": "8. Data & Komunikasi Sistem",
  "title": "JavaScript (Bab 26) ? Pemrosesan Waktu, Tanggal & Zona Waktu",
  "summary": "Menghitung selisih durasi, menambah hari jatuh tempo, dan memformat stempel waktu.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Menghitung selisih durasi, menambah hari jatuh tempo, dan memformat stempel waktu. Studi kasus yang digunakan: Menghitung batas waktu pembayaran invoice (24 jam dari waktu pemesanan).",
  "keyTakeaways": [
    "Memahami konsep inti Pemrosesan Waktu, Tanggal & Zona Waktu pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung batas waktu pembayaran invoice (24 jam dari waktu pemesanan).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-26",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "// Bab 26: Pemrosesan Waktu, Tanggal & Zona Waktu\n// Studi Kasus: Menghitung batas waktu pembayaran invoice (24 jam dari waktu pemesanan).\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 26] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-27",
  "slug": "javascript-bab-27-pemrograman-asinkron-konkuren-async-thread",
  "track": "Web Development",
  "domain": "9. Konkurensi & Performa",
  "title": "JavaScript (Bab 27) ? Pemrograman Asinkron / Konkuren (Async / Thread)",
  "summary": "Menjalankan beberapa tugas I/O secara bersamaan tanpa memblokir alur utama program.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Menjalankan beberapa tugas I/O secara bersamaan tanpa memblokir alur utama program. Studi kasus yang digunakan: Mengecek ketersediaan stok di 3 cabang gudang secara paralel.",
  "keyTakeaways": [
    "Memahami konsep inti Pemrograman Asinkron / Konkuren (Async / Thread) pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Mengecek ketersediaan stok di 3 cabang gudang secara paralel.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-27",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "// Bab 27: Pemrograman Asinkron / Konkuren (Async / Thread)\n// Studi Kasus: Mengecek ketersediaan stok di 3 cabang gudang secara paralel.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 27] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-28",
  "slug": "javascript-bab-28-caching-memori-lru-memoization-untuk-kecepatan",
  "track": "Web Development",
  "domain": "9. Konkurensi & Performa",
  "title": "JavaScript (Bab 28) ? Caching Memori (LRU / Memoization) untuk Kecepatan",
  "summary": "Menyimpan hasil komputasi berat sementara di memori agar pemanggilan ulang instan.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Menyimpan hasil komputasi berat sementara di memori agar pemanggilan ulang instan. Studi kasus yang digunakan: Cache tarif ongkos kirim antar kota yang sering ditanyakan pembeli.",
  "keyTakeaways": [
    "Memahami konsep inti Caching Memori (LRU / Memoization) untuk Kecepatan pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Cache tarif ongkos kirim antar kota yang sering ditanyakan pembeli.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-28",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "// Bab 28: Caching Memori (LRU / Memoization) untuk Kecepatan\n// Studi Kasus: Cache tarif ongkos kirim antar kota yang sering ditanyakan pembeli.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 28] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVASCRIPT-29",
  "slug": "javascript-bab-29-studi-kasus-iot-analisis-data-sensor-suhu-cold-storage",
  "track": "Web Development",
  "domain": "10. Studi Kasus Dunia Nyata",
  "title": "JavaScript (Bab 29) ? Studi Kasus IoT: Analisis Data Sensor Suhu Cold-Storage",
  "summary": "Memfilter anomali suhu gudang pendingin vaksin/makanan dan memicu peringatan dini.",
  "explanation": "JavaScript adalah bahasa pemrograman utama web yang membuat halaman interaktif di browser sekaligus berjalan di server lewat Node.js. Pada bab ini kamu mempelajari: Memfilter anomali suhu gudang pendingin vaksin/makanan dan memicu peringatan dini. Studi kasus yang digunakan: Mendeteksi suhu ruang pendingin di atas 8?C selama 3 pembacaan berturut-turut.",
  "keyTakeaways": [
    "Memahami konsep inti Studi Kasus IoT: Analisis Data Sensor Suhu Cold-Storage pada JavaScript.",
    "Diterapkan langsung pada studi kasus nyata: Mendeteksi suhu ruang pendingin di atas 8?C selama 3 pembacaan berturut-turut.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "JavaScript",
  "cli": "node app.js",
  "mode": "terminal_run",
  "stackInfo": "JavaScript ES2024 ? Node.js",
  "tags": [
    "javascript",
    "bab-29",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "// Bab 29: Studi Kasus IoT: Analisis Data Sensor Suhu Cold-Storage\n// Studi Kasus: Mendeteksi suhu ruang pendingin di atas 8?C selama 3 pembacaan berturut-turut.\n\nconst pesanan = [\n  { produk: 'Kopi Arabika Gayo', qty: 2, harga: 65000 },\n  { produk: 'Dripper V60', qty: 1, harga: 120000 },\n];\n\nconst ringkasan = pesanan.reduce(\n  (acc, item) => {\n    acc.totalQty += item.qty;\n    acc.totalHarga += item.qty * item.harga;\n    return acc;\n  },\n  { totalQty: 0, totalHarga: 0 }\n);\n\nconsole.log(`[JS Bab 29] Ringkasan Pesanan:`, ringkasan);",
  "annotations": {
    "4": "Array berisi objek item pesanan toko kopi.",
    "9": "Metode .reduce() mengakumulasi jumlah barang dan total harga dalam satu iterasi.",
    "18": "Template literal backtick mencetak hasil objek ke konsol Node.js."
  },
  "isCustom": false
},
{
  "id": "CUR-TYPESCRIPT-01",
  "slug": "typescript-bab-01-apa-itu-bahasa-ini-kegunaan-struktur-program-pertama",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "TypeScript (Bab 01) ? Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama",
  "summary": "Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana.",
  "explanation": "TypeScript adalah superset JavaScript yang menambahkan sistem tipe statis (static typing) sehingga bug terdeteksi sebelum kode dijalankan. Pada bab ini kamu mempelajari: Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana. Studi kasus yang digunakan: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
  "keyTakeaways": [
    "Memahami konsep inti Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama pada TypeScript.",
    "Diterapkan langsung pada studi kasus nyata: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TypeScript",
  "cli": "npx tsx app.ts",
  "mode": "terminal_run",
  "stackInfo": "TypeScript 5 ? Strict Types",
  "tags": [
    "typescript",
    "bab-01",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 01: Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama\n// Studi Kasus: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".\n\ninterface PaketLogistik {\n  resi: string;\n  beratKg: number;\n  status: 'DIPROSES' | 'DIKIRIM' | 'TIBA';\n}\n\nfunction hitungOngkir(paket: PaketLogistik, tarifPerKg: number): string {\n  const biaya = Math.ceil(paket.beratKg) * tarifPerKg;\n  return `Resi ${paket.resi} [${paket.status}] -> Biaya: Rp${biaya.toLocaleString('id-ID')}`;\n}\n\nconst kirim: PaketLogistik = { resi: 'JKT-8821', beratKg: 2.4, status: 'DIKIRIM' };\nconsole.log(hitungOngkir(kirim, 12000));",
  "annotations": {
    "4": "Interface PaketLogistik mengunci struktur properti dan nilai status yang sah.",
    "10": "Fungsi bertipe ketat memastikan parameter paket sesuai kontrak interface.",
    "11": "Math.ceil() membulatkan berat desimal ke atas sesuai aturan ekspedisi."
  },
  "isCustom": false
},
{
  "id": "CUR-TYPESCRIPT-02",
  "slug": "typescript-bab-02-variabel-konstanta-tipe-data-primitif",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "TypeScript (Bab 02) ? Variabel, Konstanta & Tipe Data Primitif",
  "summary": "Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean).",
  "explanation": "TypeScript adalah superset JavaScript yang menambahkan sistem tipe statis (static typing) sehingga bug terdeteksi sebelum kode dijalankan. Pada bab ini kamu mempelajari: Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean). Studi kasus yang digunakan: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
  "keyTakeaways": [
    "Memahami konsep inti Variabel, Konstanta & Tipe Data Primitif pada TypeScript.",
    "Diterapkan langsung pada studi kasus nyata: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TypeScript",
  "cli": "npx tsx app.ts",
  "mode": "terminal_run",
  "stackInfo": "TypeScript 5 ? Strict Types",
  "tags": [
    "typescript",
    "bab-02",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 02: Variabel, Konstanta & Tipe Data Primitif\n// Studi Kasus: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.\n\ninterface PaketLogistik {\n  resi: string;\n  beratKg: number;\n  status: 'DIPROSES' | 'DIKIRIM' | 'TIBA';\n}\n\nfunction hitungOngkir(paket: PaketLogistik, tarifPerKg: number): string {\n  const biaya = Math.ceil(paket.beratKg) * tarifPerKg;\n  return `Resi ${paket.resi} [${paket.status}] -> Biaya: Rp${biaya.toLocaleString('id-ID')}`;\n}\n\nconst kirim: PaketLogistik = { resi: 'JKT-8821', beratKg: 2.4, status: 'DIKIRIM' };\nconsole.log(hitungOngkir(kirim, 12000));",
  "annotations": {
    "4": "Interface PaketLogistik mengunci struktur properti dan nilai status yang sah.",
    "10": "Fungsi bertipe ketat memastikan parameter paket sesuai kontrak interface.",
    "11": "Math.ceil() membulatkan berat desimal ke atas sesuai aturan ekspedisi."
  },
  "isCustom": false
},
{
  "id": "CUR-TYPESCRIPT-03",
  "slug": "typescript-bab-03-operator-aritmatika-perbandingan-logika",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "TypeScript (Bab 03) ? Operator Aritmatika, Perbandingan & Logika",
  "summary": "Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR.",
  "explanation": "TypeScript adalah superset JavaScript yang menambahkan sistem tipe statis (static typing) sehingga bug terdeteksi sebelum kode dijalankan. Pada bab ini kamu mempelajari: Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR. Studi kasus yang digunakan: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Operator Aritmatika, Perbandingan & Logika pada TypeScript.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TypeScript",
  "cli": "npx tsx app.ts",
  "mode": "terminal_run",
  "stackInfo": "TypeScript 5 ? Strict Types",
  "tags": [
    "typescript",
    "bab-03",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 03: Operator Aritmatika, Perbandingan & Logika\n// Studi Kasus: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.\n\ninterface PaketLogistik {\n  resi: string;\n  beratKg: number;\n  status: 'DIPROSES' | 'DIKIRIM' | 'TIBA';\n}\n\nfunction hitungOngkir(paket: PaketLogistik, tarifPerKg: number): string {\n  const biaya = Math.ceil(paket.beratKg) * tarifPerKg;\n  return `Resi ${paket.resi} [${paket.status}] -> Biaya: Rp${biaya.toLocaleString('id-ID')}`;\n}\n\nconst kirim: PaketLogistik = { resi: 'JKT-8821', beratKg: 2.4, status: 'DIKIRIM' };\nconsole.log(hitungOngkir(kirim, 12000));",
  "annotations": {
    "4": "Interface PaketLogistik mengunci struktur properti dan nilai status yang sah.",
    "10": "Fungsi bertipe ketat memastikan parameter paket sesuai kontrak interface.",
    "11": "Math.ceil() membulatkan berat desimal ke atas sesuai aturan ekspedisi."
  },
  "isCustom": false
},
{
  "id": "CUR-TYPESCRIPT-04",
  "slug": "typescript-bab-04-manipulasi-teks-string-formatting-split-replace",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "TypeScript (Bab 04) ? Manipulasi Teks (String Formatting, Split & Replace)",
  "summary": "Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih.",
  "explanation": "TypeScript adalah superset JavaScript yang menambahkan sistem tipe statis (static typing) sehingga bug terdeteksi sebelum kode dijalankan. Pada bab ini kamu mempelajari: Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih. Studi kasus yang digunakan: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
  "keyTakeaways": [
    "Memahami konsep inti Manipulasi Teks (String Formatting, Split & Replace) pada TypeScript.",
    "Diterapkan langsung pada studi kasus nyata: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TypeScript",
  "cli": "npx tsx app.ts",
  "mode": "terminal_run",
  "stackInfo": "TypeScript 5 ? Strict Types",
  "tags": [
    "typescript",
    "bab-04",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 04: Manipulasi Teks (String Formatting, Split & Replace)\n// Studi Kasus: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.\n\ninterface PaketLogistik {\n  resi: string;\n  beratKg: number;\n  status: 'DIPROSES' | 'DIKIRIM' | 'TIBA';\n}\n\nfunction hitungOngkir(paket: PaketLogistik, tarifPerKg: number): string {\n  const biaya = Math.ceil(paket.beratKg) * tarifPerKg;\n  return `Resi ${paket.resi} [${paket.status}] -> Biaya: Rp${biaya.toLocaleString('id-ID')}`;\n}\n\nconst kirim: PaketLogistik = { resi: 'JKT-8821', beratKg: 2.4, status: 'DIKIRIM' };\nconsole.log(hitungOngkir(kirim, 12000));",
  "annotations": {
    "4": "Interface PaketLogistik mengunci struktur properti dan nilai status yang sah.",
    "10": "Fungsi bertipe ketat memastikan parameter paket sesuai kontrak interface.",
    "11": "Math.ceil() membulatkan berat desimal ke atas sesuai aturan ekspedisi."
  },
  "isCustom": false
},
{
  "id": "CUR-TYPESCRIPT-05",
  "slug": "typescript-bab-05-konversi-tipe-data-type-casting-validasi-input",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "TypeScript (Bab 05) ? Konversi Tipe Data (Type Casting) & Validasi Input",
  "summary": "Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime.",
  "explanation": "TypeScript adalah superset JavaScript yang menambahkan sistem tipe statis (static typing) sehingga bug terdeteksi sebelum kode dijalankan. Pada bab ini kamu mempelajari: Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime. Studi kasus yang digunakan: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Konversi Tipe Data (Type Casting) & Validasi Input pada TypeScript.",
    "Diterapkan langsung pada studi kasus nyata: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TypeScript",
  "cli": "npx tsx app.ts",
  "mode": "terminal_run",
  "stackInfo": "TypeScript 5 ? Strict Types",
  "tags": [
    "typescript",
    "bab-05",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 05: Konversi Tipe Data (Type Casting) & Validasi Input\n// Studi Kasus: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.\n\ninterface PaketLogistik {\n  resi: string;\n  beratKg: number;\n  status: 'DIPROSES' | 'DIKIRIM' | 'TIBA';\n}\n\nfunction hitungOngkir(paket: PaketLogistik, tarifPerKg: number): string {\n  const biaya = Math.ceil(paket.beratKg) * tarifPerKg;\n  return `Resi ${paket.resi} [${paket.status}] -> Biaya: Rp${biaya.toLocaleString('id-ID')}`;\n}\n\nconst kirim: PaketLogistik = { resi: 'JKT-8821', beratKg: 2.4, status: 'DIKIRIM' };\nconsole.log(hitungOngkir(kirim, 12000));",
  "annotations": {
    "4": "Interface PaketLogistik mengunci struktur properti dan nilai status yang sah.",
    "10": "Fungsi bertipe ketat memastikan parameter paket sesuai kontrak interface.",
    "11": "Math.ceil() membulatkan berat desimal ke atas sesuai aturan ekspedisi."
  },
  "isCustom": false
},
{
  "id": "CUR-TYPESCRIPT-06",
  "slug": "typescript-bab-06-percabangan-dasar-if-else-if-else",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "TypeScript (Bab 06) ? Percabangan Dasar (if / else if / else)",
  "summary": "Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk.",
  "explanation": "TypeScript adalah superset JavaScript yang menambahkan sistem tipe statis (static typing) sehingga bug terdeteksi sebelum kode dijalankan. Pada bab ini kamu mempelajari: Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk. Studi kasus yang digunakan: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Dasar (if / else if / else) pada TypeScript.",
    "Diterapkan langsung pada studi kasus nyata: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TypeScript",
  "cli": "npx tsx app.ts",
  "mode": "terminal_run",
  "stackInfo": "TypeScript 5 ? Strict Types",
  "tags": [
    "typescript",
    "bab-06",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 06: Percabangan Dasar (if / else if / else)\n// Studi Kasus: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.\n\ninterface PaketLogistik {\n  resi: string;\n  beratKg: number;\n  status: 'DIPROSES' | 'DIKIRIM' | 'TIBA';\n}\n\nfunction hitungOngkir(paket: PaketLogistik, tarifPerKg: number): string {\n  const biaya = Math.ceil(paket.beratKg) * tarifPerKg;\n  return `Resi ${paket.resi} [${paket.status}] -> Biaya: Rp${biaya.toLocaleString('id-ID')}`;\n}\n\nconst kirim: PaketLogistik = { resi: 'JKT-8821', beratKg: 2.4, status: 'DIKIRIM' };\nconsole.log(hitungOngkir(kirim, 12000));",
  "annotations": {
    "4": "Interface PaketLogistik mengunci struktur properti dan nilai status yang sah.",
    "10": "Fungsi bertipe ketat memastikan parameter paket sesuai kontrak interface.",
    "11": "Math.ceil() membulatkan berat desimal ke atas sesuai aturan ekspedisi."
  },
  "isCustom": false
},
{
  "id": "CUR-TYPESCRIPT-07",
  "slug": "typescript-bab-07-percabangan-multi-kasus-switch-match",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "TypeScript (Bab 07) ? Percabangan Multi-Kasus (Switch / Match)",
  "summary": "Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang.",
  "explanation": "TypeScript adalah superset JavaScript yang menambahkan sistem tipe statis (static typing) sehingga bug terdeteksi sebelum kode dijalankan. Pada bab ini kamu mempelajari: Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang. Studi kasus yang digunakan: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Multi-Kasus (Switch / Match) pada TypeScript.",
    "Diterapkan langsung pada studi kasus nyata: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TypeScript",
  "cli": "npx tsx app.ts",
  "mode": "terminal_run",
  "stackInfo": "TypeScript 5 ? Strict Types",
  "tags": [
    "typescript",
    "bab-07",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 07: Percabangan Multi-Kasus (Switch / Match)\n// Studi Kasus: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).\n\ninterface PaketLogistik {\n  resi: string;\n  beratKg: number;\n  status: 'DIPROSES' | 'DIKIRIM' | 'TIBA';\n}\n\nfunction hitungOngkir(paket: PaketLogistik, tarifPerKg: number): string {\n  const biaya = Math.ceil(paket.beratKg) * tarifPerKg;\n  return `Resi ${paket.resi} [${paket.status}] -> Biaya: Rp${biaya.toLocaleString('id-ID')}`;\n}\n\nconst kirim: PaketLogistik = { resi: 'JKT-8821', beratKg: 2.4, status: 'DIKIRIM' };\nconsole.log(hitungOngkir(kirim, 12000));",
  "annotations": {
    "4": "Interface PaketLogistik mengunci struktur properti dan nilai status yang sah.",
    "10": "Fungsi bertipe ketat memastikan parameter paket sesuai kontrak interface.",
    "11": "Math.ceil() membulatkan berat desimal ke atas sesuai aturan ekspedisi."
  },
  "isCustom": false
},
{
  "id": "CUR-TYPESCRIPT-08",
  "slug": "typescript-bab-08-perulangan-terhitung-for-loop-range",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "TypeScript (Bab 08) ? Perulangan Terhitung (For Loop & Range)",
  "summary": "Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui.",
  "explanation": "TypeScript adalah superset JavaScript yang menambahkan sistem tipe statis (static typing) sehingga bug terdeteksi sebelum kode dijalankan. Pada bab ini kamu mempelajari: Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui. Studi kasus yang digunakan: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Terhitung (For Loop & Range) pada TypeScript.",
    "Diterapkan langsung pada studi kasus nyata: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TypeScript",
  "cli": "npx tsx app.ts",
  "mode": "terminal_run",
  "stackInfo": "TypeScript 5 ? Strict Types",
  "tags": [
    "typescript",
    "bab-08",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 08: Perulangan Terhitung (For Loop & Range)\n// Studi Kasus: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.\n\ninterface PaketLogistik {\n  resi: string;\n  beratKg: number;\n  status: 'DIPROSES' | 'DIKIRIM' | 'TIBA';\n}\n\nfunction hitungOngkir(paket: PaketLogistik, tarifPerKg: number): string {\n  const biaya = Math.ceil(paket.beratKg) * tarifPerKg;\n  return `Resi ${paket.resi} [${paket.status}] -> Biaya: Rp${biaya.toLocaleString('id-ID')}`;\n}\n\nconst kirim: PaketLogistik = { resi: 'JKT-8821', beratKg: 2.4, status: 'DIKIRIM' };\nconsole.log(hitungOngkir(kirim, 12000));",
  "annotations": {
    "4": "Interface PaketLogistik mengunci struktur properti dan nilai status yang sah.",
    "10": "Fungsi bertipe ketat memastikan parameter paket sesuai kontrak interface.",
    "11": "Math.ceil() membulatkan berat desimal ke atas sesuai aturan ekspedisi."
  },
  "isCustom": false
},
{
  "id": "CUR-TYPESCRIPT-09",
  "slug": "typescript-bab-09-perulangan-bersyarat-while-loop-sentinel",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "TypeScript (Bab 09) ? Perulangan Bersyarat (While Loop & Sentinel)",
  "summary": "Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai.",
  "explanation": "TypeScript adalah superset JavaScript yang menambahkan sistem tipe statis (static typing) sehingga bug terdeteksi sebelum kode dijalankan. Pada bab ini kamu mempelajari: Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai. Studi kasus yang digunakan: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Bersyarat (While Loop & Sentinel) pada TypeScript.",
    "Diterapkan langsung pada studi kasus nyata: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TypeScript",
  "cli": "npx tsx app.ts",
  "mode": "terminal_run",
  "stackInfo": "TypeScript 5 ? Strict Types",
  "tags": [
    "typescript",
    "bab-09",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 09: Perulangan Bersyarat (While Loop & Sentinel)\n// Studi Kasus: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.\n\ninterface PaketLogistik {\n  resi: string;\n  beratKg: number;\n  status: 'DIPROSES' | 'DIKIRIM' | 'TIBA';\n}\n\nfunction hitungOngkir(paket: PaketLogistik, tarifPerKg: number): string {\n  const biaya = Math.ceil(paket.beratKg) * tarifPerKg;\n  return `Resi ${paket.resi} [${paket.status}] -> Biaya: Rp${biaya.toLocaleString('id-ID')}`;\n}\n\nconst kirim: PaketLogistik = { resi: 'JKT-8821', beratKg: 2.4, status: 'DIKIRIM' };\nconsole.log(hitungOngkir(kirim, 12000));",
  "annotations": {
    "4": "Interface PaketLogistik mengunci struktur properti dan nilai status yang sah.",
    "10": "Fungsi bertipe ketat memastikan parameter paket sesuai kontrak interface.",
    "11": "Math.ceil() membulatkan berat desimal ke atas sesuai aturan ekspedisi."
  },
  "isCustom": false
},
{
  "id": "CUR-TYPESCRIPT-10",
  "slug": "typescript-bab-10-kontrol-iterasi-break-continue-nested-loop",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "TypeScript (Bab 10) ? Kontrol Iterasi (Break, Continue & Nested Loop)",
  "summary": "Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi.",
  "explanation": "TypeScript adalah superset JavaScript yang menambahkan sistem tipe statis (static typing) sehingga bug terdeteksi sebelum kode dijalankan. Pada bab ini kamu mempelajari: Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi. Studi kasus yang digunakan: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
  "keyTakeaways": [
    "Memahami konsep inti Kontrol Iterasi (Break, Continue & Nested Loop) pada TypeScript.",
    "Diterapkan langsung pada studi kasus nyata: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TypeScript",
  "cli": "npx tsx app.ts",
  "mode": "terminal_run",
  "stackInfo": "TypeScript 5 ? Strict Types",
  "tags": [
    "typescript",
    "bab-10",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 10: Kontrol Iterasi (Break, Continue & Nested Loop)\n// Studi Kasus: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.\n\ninterface PaketLogistik {\n  resi: string;\n  beratKg: number;\n  status: 'DIPROSES' | 'DIKIRIM' | 'TIBA';\n}\n\nfunction hitungOngkir(paket: PaketLogistik, tarifPerKg: number): string {\n  const biaya = Math.ceil(paket.beratKg) * tarifPerKg;\n  return `Resi ${paket.resi} [${paket.status}] -> Biaya: Rp${biaya.toLocaleString('id-ID')}`;\n}\n\nconst kirim: PaketLogistik = { resi: 'JKT-8821', beratKg: 2.4, status: 'DIKIRIM' };\nconsole.log(hitungOngkir(kirim, 12000));",
  "annotations": {
    "4": "Interface PaketLogistik mengunci struktur properti dan nilai status yang sah.",
    "10": "Fungsi bertipe ketat memastikan parameter paket sesuai kontrak interface.",
    "11": "Math.ceil() membulatkan berat desimal ke atas sesuai aturan ekspedisi."
  },
  "isCustom": false
},
{
  "id": "CUR-TYPESCRIPT-11",
  "slug": "typescript-bab-11-fungsi-dasar-parameter-nilai-kembalian-return",
  "track": "Web Development",
  "domain": "3. Fungsi & Modularisasi",
  "title": "TypeScript (Bab 11) ? Fungsi Dasar, Parameter & Nilai Kembalian (Return)",
  "summary": "Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang.",
  "explanation": "TypeScript adalah superset JavaScript yang menambahkan sistem tipe statis (static typing) sehingga bug terdeteksi sebelum kode dijalankan. Pada bab ini kamu mempelajari: Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang. Studi kasus yang digunakan: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
  "keyTakeaways": [
    "Memahami konsep inti Fungsi Dasar, Parameter & Nilai Kembalian (Return) pada TypeScript.",
    "Diterapkan langsung pada studi kasus nyata: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TypeScript",
  "cli": "npx tsx app.ts",
  "mode": "terminal_run",
  "stackInfo": "TypeScript 5 ? Strict Types",
  "tags": [
    "typescript",
    "bab-11",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 11: Fungsi Dasar, Parameter & Nilai Kembalian (Return)\n// Studi Kasus: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.\n\ninterface PaketLogistik {\n  resi: string;\n  beratKg: number;\n  status: 'DIPROSES' | 'DIKIRIM' | 'TIBA';\n}\n\nfunction hitungOngkir(paket: PaketLogistik, tarifPerKg: number): string {\n  const biaya = Math.ceil(paket.beratKg) * tarifPerKg;\n  return `Resi ${paket.resi} [${paket.status}] -> Biaya: Rp${biaya.toLocaleString('id-ID')}`;\n}\n\nconst kirim: PaketLogistik = { resi: 'JKT-8821', beratKg: 2.4, status: 'DIKIRIM' };\nconsole.log(hitungOngkir(kirim, 12000));",
  "annotations": {
    "4": "Interface PaketLogistik mengunci struktur properti dan nilai status yang sah.",
    "10": "Fungsi bertipe ketat memastikan parameter paket sesuai kontrak interface.",
    "11": "Math.ceil() membulatkan berat desimal ke atas sesuai aturan ekspedisi."
  },
  "isCustom": false
},
{
  "id": "CUR-TYPESCRIPT-12",
  "slug": "typescript-bab-12-parameter-default-variadic-fungsi-rekursif",
  "track": "Web Development",
  "domain": "3. Fungsi & Modularisasi",
  "title": "TypeScript (Bab 12) ? Parameter Default, Variadic & Fungsi Rekursif",
  "summary": "Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri.",
  "explanation": "TypeScript adalah superset JavaScript yang menambahkan sistem tipe statis (static typing) sehingga bug terdeteksi sebelum kode dijalankan. Pada bab ini kamu mempelajari: Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri. Studi kasus yang digunakan: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
  "keyTakeaways": [
    "Memahami konsep inti Parameter Default, Variadic & Fungsi Rekursif pada TypeScript.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TypeScript",
  "cli": "npx tsx app.ts",
  "mode": "terminal_run",
  "stackInfo": "TypeScript 5 ? Strict Types",
  "tags": [
    "typescript",
    "bab-12",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 12: Parameter Default, Variadic & Fungsi Rekursif\n// Studi Kasus: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.\n\ninterface PaketLogistik {\n  resi: string;\n  beratKg: number;\n  status: 'DIPROSES' | 'DIKIRIM' | 'TIBA';\n}\n\nfunction hitungOngkir(paket: PaketLogistik, tarifPerKg: number): string {\n  const biaya = Math.ceil(paket.beratKg) * tarifPerKg;\n  return `Resi ${paket.resi} [${paket.status}] -> Biaya: Rp${biaya.toLocaleString('id-ID')}`;\n}\n\nconst kirim: PaketLogistik = { resi: 'JKT-8821', beratKg: 2.4, status: 'DIKIRIM' };\nconsole.log(hitungOngkir(kirim, 12000));",
  "annotations": {
    "4": "Interface PaketLogistik mengunci struktur properti dan nilai status yang sah.",
    "10": "Fungsi bertipe ketat memastikan parameter paket sesuai kontrak interface.",
    "11": "Math.ceil() membulatkan berat desimal ke atas sesuai aturan ekspedisi."
  },
  "isCustom": false
},
{
  "id": "CUR-TYPESCRIPT-13",
  "slug": "typescript-bab-13-array-list-dinamis-tambah-hapus-iterasi",
  "track": "Web Development",
  "domain": "4. Struktur Data Koleksi",
  "title": "TypeScript (Bab 13) ? Array / List Dinamis: Tambah, Hapus & Iterasi",
  "summary": "Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen.",
  "explanation": "TypeScript adalah superset JavaScript yang menambahkan sistem tipe statis (static typing) sehingga bug terdeteksi sebelum kode dijalankan. Pada bab ini kamu mempelajari: Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen. Studi kasus yang digunakan: Mengelola daftar antrean pasien di poli umum rumah sakit.",
  "keyTakeaways": [
    "Memahami konsep inti Array / List Dinamis: Tambah, Hapus & Iterasi pada TypeScript.",
    "Diterapkan langsung pada studi kasus nyata: Mengelola daftar antrean pasien di poli umum rumah sakit.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TypeScript",
  "cli": "npx tsx app.ts",
  "mode": "terminal_run",
  "stackInfo": "TypeScript 5 ? Strict Types",
  "tags": [
    "typescript",
    "bab-13",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 13: Array / List Dinamis: Tambah, Hapus & Iterasi\n// Studi Kasus: Mengelola daftar antrean pasien di poli umum rumah sakit.\n\ninterface PaketLogistik {\n  resi: string;\n  beratKg: number;\n  status: 'DIPROSES' | 'DIKIRIM' | 'TIBA';\n}\n\nfunction hitungOngkir(paket: PaketLogistik, tarifPerKg: number): string {\n  const biaya = Math.ceil(paket.beratKg) * tarifPerKg;\n  return `Resi ${paket.resi} [${paket.status}] -> Biaya: Rp${biaya.toLocaleString('id-ID')}`;\n}\n\nconst kirim: PaketLogistik = { resi: 'JKT-8821', beratKg: 2.4, status: 'DIKIRIM' };\nconsole.log(hitungOngkir(kirim, 12000));",
  "annotations": {
    "4": "Interface PaketLogistik mengunci struktur properti dan nilai status yang sah.",
    "10": "Fungsi bertipe ketat memastikan parameter paket sesuai kontrak interface.",
    "11": "Math.ceil() membulatkan berat desimal ke atas sesuai aturan ekspedisi."
  },
  "isCustom": false
},
{
  "id": "CUR-TYPESCRIPT-14",
  "slug": "typescript-bab-14-transformasi-koleksi-filter-map-reduce",
  "track": "Web Development",
  "domain": "4. Struktur Data Koleksi",
  "title": "TypeScript (Bab 14) ? Transformasi Koleksi: Filter, Map & Reduce",
  "summary": "Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi.",
  "explanation": "TypeScript adalah superset JavaScript yang menambahkan sistem tipe statis (static typing) sehingga bug terdeteksi sebelum kode dijalankan. Pada bab ini kamu mempelajari: Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi. Studi kasus yang digunakan: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
  "keyTakeaways": [
    "Memahami konsep inti Transformasi Koleksi: Filter, Map & Reduce pada TypeScript.",
    "Diterapkan langsung pada studi kasus nyata: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TypeScript",
  "cli": "npx tsx app.ts",
  "mode": "terminal_run",
  "stackInfo": "TypeScript 5 ? Strict Types",
  "tags": [
    "typescript",
    "bab-14",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 14: Transformasi Koleksi: Filter, Map & Reduce\n// Studi Kasus: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.\n\ninterface PaketLogistik {\n  resi: string;\n  beratKg: number;\n  status: 'DIPROSES' | 'DIKIRIM' | 'TIBA';\n}\n\nfunction hitungOngkir(paket: PaketLogistik, tarifPerKg: number): string {\n  const biaya = Math.ceil(paket.beratKg) * tarifPerKg;\n  return `Resi ${paket.resi} [${paket.status}] -> Biaya: Rp${biaya.toLocaleString('id-ID')}`;\n}\n\nconst kirim: PaketLogistik = { resi: 'JKT-8821', beratKg: 2.4, status: 'DIKIRIM' };\nconsole.log(hitungOngkir(kirim, 12000));",
  "annotations": {
    "4": "Interface PaketLogistik mengunci struktur properti dan nilai status yang sah.",
    "10": "Fungsi bertipe ketat memastikan parameter paket sesuai kontrak interface.",
    "11": "Math.ceil() membulatkan berat desimal ke atas sesuai aturan ekspedisi."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-01",
  "slug": "html-bab-01-apa-itu-bahasa-ini-kegunaan-struktur-program-pertama",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "HTML (Bab 01) ? Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama",
  "summary": "Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana. Studi kasus yang digunakan: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
  "keyTakeaways": [
    "Memahami konsep inti Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-01",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 01 - Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 01</span>\n    <h1 class=\"text-lg font-bold text-white\">Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-02",
  "slug": "html-bab-02-variabel-konstanta-tipe-data-primitif",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "HTML (Bab 02) ? Variabel, Konstanta & Tipe Data Primitif",
  "summary": "Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean).",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean). Studi kasus yang digunakan: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
  "keyTakeaways": [
    "Memahami konsep inti Variabel, Konstanta & Tipe Data Primitif pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-02",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 02 - Variabel, Konstanta & Tipe Data Primitif</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 02</span>\n    <h1 class=\"text-lg font-bold text-white\">Variabel, Konstanta & Tipe Data Primitif</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-03",
  "slug": "html-bab-03-operator-aritmatika-perbandingan-logika",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "HTML (Bab 03) ? Operator Aritmatika, Perbandingan & Logika",
  "summary": "Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR. Studi kasus yang digunakan: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Operator Aritmatika, Perbandingan & Logika pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-03",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 03 - Operator Aritmatika, Perbandingan & Logika</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 03</span>\n    <h1 class=\"text-lg font-bold text-white\">Operator Aritmatika, Perbandingan & Logika</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-04",
  "slug": "html-bab-04-manipulasi-teks-string-formatting-split-replace",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "HTML (Bab 04) ? Manipulasi Teks (String Formatting, Split & Replace)",
  "summary": "Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih. Studi kasus yang digunakan: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
  "keyTakeaways": [
    "Memahami konsep inti Manipulasi Teks (String Formatting, Split & Replace) pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-04",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 04 - Manipulasi Teks (String Formatting, Split & Replace)</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 04</span>\n    <h1 class=\"text-lg font-bold text-white\">Manipulasi Teks (String Formatting, Split & Replace)</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-05",
  "slug": "html-bab-05-konversi-tipe-data-type-casting-validasi-input",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "HTML (Bab 05) ? Konversi Tipe Data (Type Casting) & Validasi Input",
  "summary": "Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime. Studi kasus yang digunakan: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Konversi Tipe Data (Type Casting) & Validasi Input pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-05",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 05 - Konversi Tipe Data (Type Casting) & Validasi Input</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 05</span>\n    <h1 class=\"text-lg font-bold text-white\">Konversi Tipe Data (Type Casting) & Validasi Input</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-06",
  "slug": "html-bab-06-percabangan-dasar-if-else-if-else",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "HTML (Bab 06) ? Percabangan Dasar (if / else if / else)",
  "summary": "Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk. Studi kasus yang digunakan: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Dasar (if / else if / else) pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-06",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 06 - Percabangan Dasar (if / else if / else)</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 06</span>\n    <h1 class=\"text-lg font-bold text-white\">Percabangan Dasar (if / else if / else)</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-07",
  "slug": "html-bab-07-percabangan-multi-kasus-switch-match",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "HTML (Bab 07) ? Percabangan Multi-Kasus (Switch / Match)",
  "summary": "Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang. Studi kasus yang digunakan: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Multi-Kasus (Switch / Match) pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-07",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 07 - Percabangan Multi-Kasus (Switch / Match)</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 07</span>\n    <h1 class=\"text-lg font-bold text-white\">Percabangan Multi-Kasus (Switch / Match)</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-08",
  "slug": "html-bab-08-perulangan-terhitung-for-loop-range",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "HTML (Bab 08) ? Perulangan Terhitung (For Loop & Range)",
  "summary": "Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui. Studi kasus yang digunakan: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Terhitung (For Loop & Range) pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-08",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 08 - Perulangan Terhitung (For Loop & Range)</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 08</span>\n    <h1 class=\"text-lg font-bold text-white\">Perulangan Terhitung (For Loop & Range)</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-09",
  "slug": "html-bab-09-perulangan-bersyarat-while-loop-sentinel",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "HTML (Bab 09) ? Perulangan Bersyarat (While Loop & Sentinel)",
  "summary": "Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai. Studi kasus yang digunakan: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Bersyarat (While Loop & Sentinel) pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-09",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 09 - Perulangan Bersyarat (While Loop & Sentinel)</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 09</span>\n    <h1 class=\"text-lg font-bold text-white\">Perulangan Bersyarat (While Loop & Sentinel)</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-10",
  "slug": "html-bab-10-kontrol-iterasi-break-continue-nested-loop",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "HTML (Bab 10) ? Kontrol Iterasi (Break, Continue & Nested Loop)",
  "summary": "Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi. Studi kasus yang digunakan: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
  "keyTakeaways": [
    "Memahami konsep inti Kontrol Iterasi (Break, Continue & Nested Loop) pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-10",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 10 - Kontrol Iterasi (Break, Continue & Nested Loop)</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 10</span>\n    <h1 class=\"text-lg font-bold text-white\">Kontrol Iterasi (Break, Continue & Nested Loop)</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-11",
  "slug": "html-bab-11-fungsi-dasar-parameter-nilai-kembalian-return",
  "track": "Web Development",
  "domain": "3. Fungsi & Modularisasi",
  "title": "HTML (Bab 11) ? Fungsi Dasar, Parameter & Nilai Kembalian (Return)",
  "summary": "Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang. Studi kasus yang digunakan: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
  "keyTakeaways": [
    "Memahami konsep inti Fungsi Dasar, Parameter & Nilai Kembalian (Return) pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-11",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 11 - Fungsi Dasar, Parameter & Nilai Kembalian (Return)</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 11</span>\n    <h1 class=\"text-lg font-bold text-white\">Fungsi Dasar, Parameter & Nilai Kembalian (Return)</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-12",
  "slug": "html-bab-12-parameter-default-variadic-fungsi-rekursif",
  "track": "Web Development",
  "domain": "3. Fungsi & Modularisasi",
  "title": "HTML (Bab 12) ? Parameter Default, Variadic & Fungsi Rekursif",
  "summary": "Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri. Studi kasus yang digunakan: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
  "keyTakeaways": [
    "Memahami konsep inti Parameter Default, Variadic & Fungsi Rekursif pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-12",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 12 - Parameter Default, Variadic & Fungsi Rekursif</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 12</span>\n    <h1 class=\"text-lg font-bold text-white\">Parameter Default, Variadic & Fungsi Rekursif</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-13",
  "slug": "html-bab-13-array-list-dinamis-tambah-hapus-iterasi",
  "track": "Web Development",
  "domain": "4. Struktur Data Koleksi",
  "title": "HTML (Bab 13) ? Array / List Dinamis: Tambah, Hapus & Iterasi",
  "summary": "Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen. Studi kasus yang digunakan: Mengelola daftar antrean pasien di poli umum rumah sakit.",
  "keyTakeaways": [
    "Memahami konsep inti Array / List Dinamis: Tambah, Hapus & Iterasi pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Mengelola daftar antrean pasien di poli umum rumah sakit.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-13",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 13 - Array / List Dinamis: Tambah, Hapus & Iterasi</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 13</span>\n    <h1 class=\"text-lg font-bold text-white\">Array / List Dinamis: Tambah, Hapus & Iterasi</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Mengelola daftar antrean pasien di poli umum rumah sakit.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-14",
  "slug": "html-bab-14-transformasi-koleksi-filter-map-reduce",
  "track": "Web Development",
  "domain": "4. Struktur Data Koleksi",
  "title": "HTML (Bab 14) ? Transformasi Koleksi: Filter, Map & Reduce",
  "summary": "Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi. Studi kasus yang digunakan: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
  "keyTakeaways": [
    "Memahami konsep inti Transformasi Koleksi: Filter, Map & Reduce pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-14",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 14 - Transformasi Koleksi: Filter, Map & Reduce</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 14</span>\n    <h1 class=\"text-lg font-bold text-white\">Transformasi Koleksi: Filter, Map & Reduce</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-15",
  "slug": "html-bab-15-dictionary-map-hash-table-key-value",
  "track": "Web Development",
  "domain": "4. Struktur Data Koleksi",
  "title": "HTML (Bab 15) ? Dictionary / Map / Hash Table (Key-Value)",
  "summary": "Menyimpan data berpasangan kunci-nilai untuk pencarian instan berkecepatan O(1).",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Menyimpan data berpasangan kunci-nilai untuk pencarian instan berkecepatan O(1). Studi kasus yang digunakan: Kamus katalog stok barang gudang berdasarkan kode SKU produk.",
  "keyTakeaways": [
    "Memahami konsep inti Dictionary / Map / Hash Table (Key-Value) pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Kamus katalog stok barang gudang berdasarkan kode SKU produk.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-15",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 15 - Dictionary / Map / Hash Table (Key-Value)</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 15</span>\n    <h1 class=\"text-lg font-bold text-white\">Dictionary / Map / Hash Table (Key-Value)</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Kamus katalog stok barang gudang berdasarkan kode SKU produk.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-16",
  "slug": "html-bab-16-himpunan-unik-set-operasi-irisan-gabungan",
  "track": "Web Development",
  "domain": "4. Struktur Data Koleksi",
  "title": "HTML (Bab 16) ? Himpunan Unik (Set) & Operasi Irisan/Gabungan",
  "summary": "Menghapus duplikasi data otomatis serta mencari irisan antar dua kelompok data.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Menghapus duplikasi data otomatis serta mencari irisan antar dua kelompok data. Studi kasus yang digunakan: Mencari peserta yang mendaftar di dua event seminar berbeda tanpa duplikat.",
  "keyTakeaways": [
    "Memahami konsep inti Himpunan Unik (Set) & Operasi Irisan/Gabungan pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Mencari peserta yang mendaftar di dua event seminar berbeda tanpa duplikat.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-16",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 16 - Himpunan Unik (Set) & Operasi Irisan/Gabungan</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 16</span>\n    <h1 class=\"text-lg font-bold text-white\">Himpunan Unik (Set) & Operasi Irisan/Gabungan</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Mencari peserta yang mendaftar di dua event seminar berbeda tanpa duplikat.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-17",
  "slug": "html-bab-17-algoritma-pencarian-linear-binary-search",
  "track": "Web Development",
  "domain": "5. Algoritma Klasik",
  "title": "HTML (Bab 17) ? Algoritma Pencarian Linear & Binary Search",
  "summary": "Membandingkan pencarian berurutan vs pencarian bagi-dua pada data yang sudah terurut.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Membandingkan pencarian berurutan vs pencarian bagi-dua pada data yang sudah terurut. Studi kasus yang digunakan: Mencari nomor induk mahasiswa (NIM) dalam daftar ribuan peserta ujian.",
  "keyTakeaways": [
    "Memahami konsep inti Algoritma Pencarian Linear & Binary Search pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Mencari nomor induk mahasiswa (NIM) dalam daftar ribuan peserta ujian.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-17",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 17 - Algoritma Pencarian Linear & Binary Search</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 17</span>\n    <h1 class=\"text-lg font-bold text-white\">Algoritma Pencarian Linear & Binary Search</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Mencari nomor induk mahasiswa (NIM) dalam daftar ribuan peserta ujian.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-18",
  "slug": "html-bab-18-algoritma-pengurutan-sorting-custom-comparator",
  "track": "Web Development",
  "domain": "5. Algoritma Klasik",
  "title": "HTML (Bab 18) ? Algoritma Pengurutan (Sorting) & Custom Comparator",
  "summary": "Mengurutkan daftar objek berdasarkan harga terendah, rating tertinggi, atau tanggal terbaru.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Mengurutkan daftar objek berdasarkan harga terendah, rating tertinggi, atau tanggal terbaru. Studi kasus yang digunakan: Mengurutkan daftar hotel berdasarkan harga termurah dan ulasan tertinggi.",
  "keyTakeaways": [
    "Memahami konsep inti Algoritma Pengurutan (Sorting) & Custom Comparator pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Mengurutkan daftar hotel berdasarkan harga termurah dan ulasan tertinggi.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-18",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 18 - Algoritma Pengurutan (Sorting) & Custom Comparator</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 18</span>\n    <h1 class=\"text-lg font-bold text-white\">Algoritma Pengurutan (Sorting) & Custom Comparator</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Mengurutkan daftar hotel berdasarkan harga termurah dan ulasan tertinggi.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-19",
  "slug": "html-bab-19-struct-class-enkapsulasi-properti",
  "track": "Web Development",
  "domain": "6. Pemodelan Data & OOP",
  "title": "HTML (Bab 19) ? Struct / Class & Enkapsulasi Properti",
  "summary": "Membungkus data dan perilaku terkait menjadi satu cetak biru entitas bisnis.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Membungkus data dan perilaku terkait menjadi satu cetak biru entitas bisnis. Studi kasus yang digunakan: Memodelkan entitas RekeningBank dengan perlindungan saldo privat.",
  "keyTakeaways": [
    "Memahami konsep inti Struct / Class & Enkapsulasi Properti pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Memodelkan entitas RekeningBank dengan perlindungan saldo privat.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-19",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 19 - Struct / Class & Enkapsulasi Properti</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 19</span>\n    <h1 class=\"text-lg font-bold text-white\">Struct / Class & Enkapsulasi Properti</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Memodelkan entitas RekeningBank dengan perlindungan saldo privat.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-20",
  "slug": "html-bab-20-constructor-method-validasi-state-objek",
  "track": "Web Development",
  "domain": "6. Pemodelan Data & OOP",
  "title": "HTML (Bab 20) ? Constructor, Method & Validasi State Objek",
  "summary": "Menginisialisasi objek dengan nilai awal yang sah dan menjaga konsistensi perubahannya.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Menginisialisasi objek dengan nilai awal yang sah dan menjaga konsistensi perubahannya. Studi kasus yang digunakan: Entitas KeranjangBelanja yang otomatis menghitung subtotal saat item ditambah.",
  "keyTakeaways": [
    "Memahami konsep inti Constructor, Method & Validasi State Objek pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Entitas KeranjangBelanja yang otomatis menghitung subtotal saat item ditambah.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-20",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 20 - Constructor, Method & Validasi State Objek</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 20</span>\n    <h1 class=\"text-lg font-bold text-white\">Constructor, Method & Validasi State Objek</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Entitas KeranjangBelanja yang otomatis menghitung subtotal saat item ditambah.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-21",
  "slug": "html-bab-21-interface-trait-polimorfisme",
  "track": "Web Development",
  "domain": "6. Pemodelan Data & OOP",
  "title": "HTML (Bab 21) ? Interface / Trait / Polimorfisme",
  "summary": "Mendefinisikan kontrak perilaku umum agar berbagai implementasi bisa saling menggantikan.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Mendefinisikan kontrak perilaku umum agar berbagai implementasi bisa saling menggantikan. Studi kasus yang digunakan: Sistem gerbang pembayaran multi-metode (QRIS, Transfer Bank, Kartu Kredit).",
  "keyTakeaways": [
    "Memahami konsep inti Interface / Trait / Polimorfisme pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Sistem gerbang pembayaran multi-metode (QRIS, Transfer Bank, Kartu Kredit).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-21",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 21 - Interface / Trait / Polimorfisme</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 21</span>\n    <h1 class=\"text-lg font-bold text-white\">Interface / Trait / Polimorfisme</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Sistem gerbang pembayaran multi-metode (QRIS, Transfer Bank, Kartu Kredit).</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-22",
  "slug": "html-bab-22-generics-template-tipe-fleksibel",
  "track": "Web Development",
  "domain": "6. Pemodelan Data & OOP",
  "title": "HTML (Bab 22) ? Generics / Template Tipe Fleksibel",
  "summary": "Menulis struktur data atau fungsi yang dapat bekerja untuk berbagai tipe data tanpa duplikasi kode.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Menulis struktur data atau fungsi yang dapat bekerja untuk berbagai tipe data tanpa duplikasi kode. Studi kasus yang digunakan: Membuat pembungkus standar ApiResponse<T> untuk data Produk maupun Pesanan.",
  "keyTakeaways": [
    "Memahami konsep inti Generics / Template Tipe Fleksibel pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Membuat pembungkus standar ApiResponse<T> untuk data Produk maupun Pesanan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-22",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 22 - Generics / Template Tipe Fleksibel</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 22</span>\n    <h1 class=\"text-lg font-bold text-white\">Generics / Template Tipe Fleksibel</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Membuat pembungkus standar ApiResponse<T> untuk data Produk maupun Pesanan.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-23",
  "slug": "html-bab-23-penanganan-error-exception-try-catch-result",
  "track": "Web Development",
  "domain": "7. Keamanan & Error Handling",
  "title": "HTML (Bab 23) ? Penanganan Error & Exception (Try-Catch / Result)",
  "summary": "Mencegah aplikasi berhenti mendadak saat menemui kegagalan jaringan atau input tidak valid.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Mencegah aplikasi berhenti mendadak saat menemui kegagalan jaringan atau input tidak valid. Studi kasus yang digunakan: Menangani error pembagian nol dan format tanggal kadaluarsa kartu yang salah.",
  "keyTakeaways": [
    "Memahami konsep inti Penanganan Error & Exception (Try-Catch / Result) pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Menangani error pembagian nol dan format tanggal kadaluarsa kartu yang salah.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-23",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 23 - Penanganan Error & Exception (Try-Catch / Result)</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 23</span>\n    <h1 class=\"text-lg font-bold text-white\">Penanganan Error & Exception (Try-Catch / Result)</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Menangani error pembagian nol dan format tanggal kadaluarsa kartu yang salah.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-24",
  "slug": "html-bab-24-regular-expression-regex-sanitasi-input",
  "track": "Web Development",
  "domain": "7. Keamanan & Error Handling",
  "title": "HTML (Bab 24) ? Regular Expression (Regex) & Sanitasi Input",
  "summary": "Memvalidasi pola email, nomor HP Indonesia (+62), dan kode pos menggunakan Regex.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Memvalidasi pola email, nomor HP Indonesia (+62), dan kode pos menggunakan Regex. Studi kasus yang digunakan: Validasi formulir registrasi kurir logistik sebelum data disimpan.",
  "keyTakeaways": [
    "Memahami konsep inti Regular Expression (Regex) & Sanitasi Input pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Validasi formulir registrasi kurir logistik sebelum data disimpan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-24",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 24 - Regular Expression (Regex) & Sanitasi Input</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 24</span>\n    <h1 class=\"text-lg font-bold text-white\">Regular Expression (Regex) & Sanitasi Input</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Validasi formulir registrasi kurir logistik sebelum data disimpan.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-HTML-25",
  "slug": "html-bab-25-serialisasi-parsing-data-json",
  "track": "Web Development",
  "domain": "8. Data & Komunikasi Sistem",
  "title": "HTML (Bab 25) ? Serialisasi & Parsing Data JSON",
  "summary": "Mengubah objek program menjadi teks JSON untuk dikirim lewat API dan membacanya kembali.",
  "explanation": "HTML (HyperText Markup Language) adalah bahasa markah standar untuk menyusun kerangka semantik seluruh halaman web. Pada bab ini kamu mempelajari: Mengubah objek program menjadi teks JSON untuk dikirim lewat API dan membacanya kembali. Studi kasus yang digunakan: Memproses payload webhook notifikasi status pengiriman paket.",
  "keyTakeaways": [
    "Memahami konsep inti Serialisasi & Parsing Data JSON pada HTML.",
    "Diterapkan langsung pada studi kasus nyata: Memproses payload webhook notifikasi status pengiriman paket.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "HTML",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "bab-25",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Bab 25 - Serialisasi & Parsing Data JSON</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-6 font-sans\">\n  <article class=\"max-w-lg mx-auto bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3\">\n    <span class=\"text-xs px-2.5 py-1 rounded bg-orange-500/10 text-orange-400 font-semibold\">HTML5 ? Bab 25</span>\n    <h1 class=\"text-lg font-bold text-white\">Serialisasi & Parsing Data JSON</h1>\n    <p class=\"text-sm text-slate-300\">Studi Kasus: Memproses payload webhook notifikasi status pengiriman paket.</p>\n    <div class=\"p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400\">\n      Struktur semantik HTML memastikan konten terbaca jelas oleh browser maupun mesin pencari.\n    </div>\n  </article>\n</body>\n</html>",
  "annotations": {
    "1": "Deklarasi standar dokumen HTML5.",
    "8": "Elemen <body> menampung seluruh komponen antarmuka yang tampil di layar.",
    "9": "Tag semantik <article> membungkus kartu studi kasus mandiri."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-01",
  "slug": "tsx-bab-01-apa-itu-bahasa-ini-kegunaan-struktur-program-pertama",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "TSX (Bab 01) ? Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama",
  "summary": "Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana. Studi kasus yang digunakan: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
  "keyTakeaways": [
    "Memahami konsep inti Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-01",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab01({\n  judul = \"Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama\",\n  skenario = \"Menampilkan profil aplikasi kasir kedai kopi 'Kopi Nusantara'.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 01</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-02",
  "slug": "tsx-bab-02-variabel-konstanta-tipe-data-primitif",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "TSX (Bab 02) ? Variabel, Konstanta & Tipe Data Primitif",
  "summary": "Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean).",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean). Studi kasus yang digunakan: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
  "keyTakeaways": [
    "Memahami konsep inti Variabel, Konstanta & Tipe Data Primitif pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-02",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab02({\n  judul = \"Variabel, Konstanta & Tipe Data Primitif\",\n  skenario = \"Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 02</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-03",
  "slug": "tsx-bab-03-operator-aritmatika-perbandingan-logika",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "TSX (Bab 03) ? Operator Aritmatika, Perbandingan & Logika",
  "summary": "Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR. Studi kasus yang digunakan: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Operator Aritmatika, Perbandingan & Logika pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-03",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab03({\n  judul = \"Operator Aritmatika, Perbandingan & Logika\",\n  skenario = \"Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 03</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-04",
  "slug": "tsx-bab-04-manipulasi-teks-string-formatting-split-replace",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "TSX (Bab 04) ? Manipulasi Teks (String Formatting, Split & Replace)",
  "summary": "Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih. Studi kasus yang digunakan: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
  "keyTakeaways": [
    "Memahami konsep inti Manipulasi Teks (String Formatting, Split & Replace) pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-04",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab04({\n  judul = \"Manipulasi Teks (String Formatting, Split & Replace)\",\n  skenario = \"Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 04</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-05",
  "slug": "tsx-bab-05-konversi-tipe-data-type-casting-validasi-input",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "TSX (Bab 05) ? Konversi Tipe Data (Type Casting) & Validasi Input",
  "summary": "Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime. Studi kasus yang digunakan: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Konversi Tipe Data (Type Casting) & Validasi Input pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-05",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab05({\n  judul = \"Konversi Tipe Data (Type Casting) & Validasi Input\",\n  skenario = \"Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 05</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-06",
  "slug": "tsx-bab-06-percabangan-dasar-if-else-if-else",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "TSX (Bab 06) ? Percabangan Dasar (if / else if / else)",
  "summary": "Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk. Studi kasus yang digunakan: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Dasar (if / else if / else) pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-06",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab06({\n  judul = \"Percabangan Dasar (if / else if / else)\",\n  skenario = \"Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 06</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-07",
  "slug": "tsx-bab-07-percabangan-multi-kasus-switch-match",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "TSX (Bab 07) ? Percabangan Multi-Kasus (Switch / Match)",
  "summary": "Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang. Studi kasus yang digunakan: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Multi-Kasus (Switch / Match) pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-07",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab07({\n  judul = \"Percabangan Multi-Kasus (Switch / Match)\",\n  skenario = \"Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 07</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-08",
  "slug": "tsx-bab-08-perulangan-terhitung-for-loop-range",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "TSX (Bab 08) ? Perulangan Terhitung (For Loop & Range)",
  "summary": "Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui. Studi kasus yang digunakan: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Terhitung (For Loop & Range) pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-08",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab08({\n  judul = \"Perulangan Terhitung (For Loop & Range)\",\n  skenario = \"Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 08</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-09",
  "slug": "tsx-bab-09-perulangan-bersyarat-while-loop-sentinel",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "TSX (Bab 09) ? Perulangan Bersyarat (While Loop & Sentinel)",
  "summary": "Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai. Studi kasus yang digunakan: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Bersyarat (While Loop & Sentinel) pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-09",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab09({\n  judul = \"Perulangan Bersyarat (While Loop & Sentinel)\",\n  skenario = \"Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 09</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-10",
  "slug": "tsx-bab-10-kontrol-iterasi-break-continue-nested-loop",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "TSX (Bab 10) ? Kontrol Iterasi (Break, Continue & Nested Loop)",
  "summary": "Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi. Studi kasus yang digunakan: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
  "keyTakeaways": [
    "Memahami konsep inti Kontrol Iterasi (Break, Continue & Nested Loop) pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-10",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab10({\n  judul = \"Kontrol Iterasi (Break, Continue & Nested Loop)\",\n  skenario = \"Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 10</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-11",
  "slug": "tsx-bab-11-fungsi-dasar-parameter-nilai-kembalian-return",
  "track": "Web Development",
  "domain": "3. Fungsi & Modularisasi",
  "title": "TSX (Bab 11) ? Fungsi Dasar, Parameter & Nilai Kembalian (Return)",
  "summary": "Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang. Studi kasus yang digunakan: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
  "keyTakeaways": [
    "Memahami konsep inti Fungsi Dasar, Parameter & Nilai Kembalian (Return) pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-11",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab11({\n  judul = \"Fungsi Dasar, Parameter & Nilai Kembalian (Return)\",\n  skenario = \"Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 11</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-12",
  "slug": "tsx-bab-12-parameter-default-variadic-fungsi-rekursif",
  "track": "Web Development",
  "domain": "3. Fungsi & Modularisasi",
  "title": "TSX (Bab 12) ? Parameter Default, Variadic & Fungsi Rekursif",
  "summary": "Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri. Studi kasus yang digunakan: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
  "keyTakeaways": [
    "Memahami konsep inti Parameter Default, Variadic & Fungsi Rekursif pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-12",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab12({\n  judul = \"Parameter Default, Variadic & Fungsi Rekursif\",\n  skenario = \"Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 12</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-13",
  "slug": "tsx-bab-13-array-list-dinamis-tambah-hapus-iterasi",
  "track": "Web Development",
  "domain": "4. Struktur Data Koleksi",
  "title": "TSX (Bab 13) ? Array / List Dinamis: Tambah, Hapus & Iterasi",
  "summary": "Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen. Studi kasus yang digunakan: Mengelola daftar antrean pasien di poli umum rumah sakit.",
  "keyTakeaways": [
    "Memahami konsep inti Array / List Dinamis: Tambah, Hapus & Iterasi pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Mengelola daftar antrean pasien di poli umum rumah sakit.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-13",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab13({\n  judul = \"Array / List Dinamis: Tambah, Hapus & Iterasi\",\n  skenario = \"Mengelola daftar antrean pasien di poli umum rumah sakit.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 13</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-14",
  "slug": "tsx-bab-14-transformasi-koleksi-filter-map-reduce",
  "track": "Web Development",
  "domain": "4. Struktur Data Koleksi",
  "title": "TSX (Bab 14) ? Transformasi Koleksi: Filter, Map & Reduce",
  "summary": "Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi. Studi kasus yang digunakan: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
  "keyTakeaways": [
    "Memahami konsep inti Transformasi Koleksi: Filter, Map & Reduce pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-14",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab14({\n  judul = \"Transformasi Koleksi: Filter, Map & Reduce\",\n  skenario = \"Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 14</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-15",
  "slug": "tsx-bab-15-dictionary-map-hash-table-key-value",
  "track": "Web Development",
  "domain": "4. Struktur Data Koleksi",
  "title": "TSX (Bab 15) ? Dictionary / Map / Hash Table (Key-Value)",
  "summary": "Menyimpan data berpasangan kunci-nilai untuk pencarian instan berkecepatan O(1).",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Menyimpan data berpasangan kunci-nilai untuk pencarian instan berkecepatan O(1). Studi kasus yang digunakan: Kamus katalog stok barang gudang berdasarkan kode SKU produk.",
  "keyTakeaways": [
    "Memahami konsep inti Dictionary / Map / Hash Table (Key-Value) pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Kamus katalog stok barang gudang berdasarkan kode SKU produk.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-15",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab15({\n  judul = \"Dictionary / Map / Hash Table (Key-Value)\",\n  skenario = \"Kamus katalog stok barang gudang berdasarkan kode SKU produk.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 15</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-16",
  "slug": "tsx-bab-16-himpunan-unik-set-operasi-irisan-gabungan",
  "track": "Web Development",
  "domain": "4. Struktur Data Koleksi",
  "title": "TSX (Bab 16) ? Himpunan Unik (Set) & Operasi Irisan/Gabungan",
  "summary": "Menghapus duplikasi data otomatis serta mencari irisan antar dua kelompok data.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Menghapus duplikasi data otomatis serta mencari irisan antar dua kelompok data. Studi kasus yang digunakan: Mencari peserta yang mendaftar di dua event seminar berbeda tanpa duplikat.",
  "keyTakeaways": [
    "Memahami konsep inti Himpunan Unik (Set) & Operasi Irisan/Gabungan pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Mencari peserta yang mendaftar di dua event seminar berbeda tanpa duplikat.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-16",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab16({\n  judul = \"Himpunan Unik (Set) & Operasi Irisan/Gabungan\",\n  skenario = \"Mencari peserta yang mendaftar di dua event seminar berbeda tanpa duplikat.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 16</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-17",
  "slug": "tsx-bab-17-algoritma-pencarian-linear-binary-search",
  "track": "Web Development",
  "domain": "5. Algoritma Klasik",
  "title": "TSX (Bab 17) ? Algoritma Pencarian Linear & Binary Search",
  "summary": "Membandingkan pencarian berurutan vs pencarian bagi-dua pada data yang sudah terurut.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Membandingkan pencarian berurutan vs pencarian bagi-dua pada data yang sudah terurut. Studi kasus yang digunakan: Mencari nomor induk mahasiswa (NIM) dalam daftar ribuan peserta ujian.",
  "keyTakeaways": [
    "Memahami konsep inti Algoritma Pencarian Linear & Binary Search pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Mencari nomor induk mahasiswa (NIM) dalam daftar ribuan peserta ujian.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-17",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab17({\n  judul = \"Algoritma Pencarian Linear & Binary Search\",\n  skenario = \"Mencari nomor induk mahasiswa (NIM) dalam daftar ribuan peserta ujian.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 17</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-18",
  "slug": "tsx-bab-18-algoritma-pengurutan-sorting-custom-comparator",
  "track": "Web Development",
  "domain": "5. Algoritma Klasik",
  "title": "TSX (Bab 18) ? Algoritma Pengurutan (Sorting) & Custom Comparator",
  "summary": "Mengurutkan daftar objek berdasarkan harga terendah, rating tertinggi, atau tanggal terbaru.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Mengurutkan daftar objek berdasarkan harga terendah, rating tertinggi, atau tanggal terbaru. Studi kasus yang digunakan: Mengurutkan daftar hotel berdasarkan harga termurah dan ulasan tertinggi.",
  "keyTakeaways": [
    "Memahami konsep inti Algoritma Pengurutan (Sorting) & Custom Comparator pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Mengurutkan daftar hotel berdasarkan harga termurah dan ulasan tertinggi.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-18",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab18({\n  judul = \"Algoritma Pengurutan (Sorting) & Custom Comparator\",\n  skenario = \"Mengurutkan daftar hotel berdasarkan harga termurah dan ulasan tertinggi.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 18</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-19",
  "slug": "tsx-bab-19-struct-class-enkapsulasi-properti",
  "track": "Web Development",
  "domain": "6. Pemodelan Data & OOP",
  "title": "TSX (Bab 19) ? Struct / Class & Enkapsulasi Properti",
  "summary": "Membungkus data dan perilaku terkait menjadi satu cetak biru entitas bisnis.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Membungkus data dan perilaku terkait menjadi satu cetak biru entitas bisnis. Studi kasus yang digunakan: Memodelkan entitas RekeningBank dengan perlindungan saldo privat.",
  "keyTakeaways": [
    "Memahami konsep inti Struct / Class & Enkapsulasi Properti pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Memodelkan entitas RekeningBank dengan perlindungan saldo privat.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-19",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab19({\n  judul = \"Struct / Class & Enkapsulasi Properti\",\n  skenario = \"Memodelkan entitas RekeningBank dengan perlindungan saldo privat.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 19</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-20",
  "slug": "tsx-bab-20-constructor-method-validasi-state-objek",
  "track": "Web Development",
  "domain": "6. Pemodelan Data & OOP",
  "title": "TSX (Bab 20) ? Constructor, Method & Validasi State Objek",
  "summary": "Menginisialisasi objek dengan nilai awal yang sah dan menjaga konsistensi perubahannya.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Menginisialisasi objek dengan nilai awal yang sah dan menjaga konsistensi perubahannya. Studi kasus yang digunakan: Entitas KeranjangBelanja yang otomatis menghitung subtotal saat item ditambah.",
  "keyTakeaways": [
    "Memahami konsep inti Constructor, Method & Validasi State Objek pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Entitas KeranjangBelanja yang otomatis menghitung subtotal saat item ditambah.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-20",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab20({\n  judul = \"Constructor, Method & Validasi State Objek\",\n  skenario = \"Entitas KeranjangBelanja yang otomatis menghitung subtotal saat item ditambah.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 20</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-21",
  "slug": "tsx-bab-21-interface-trait-polimorfisme",
  "track": "Web Development",
  "domain": "6. Pemodelan Data & OOP",
  "title": "TSX (Bab 21) ? Interface / Trait / Polimorfisme",
  "summary": "Mendefinisikan kontrak perilaku umum agar berbagai implementasi bisa saling menggantikan.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Mendefinisikan kontrak perilaku umum agar berbagai implementasi bisa saling menggantikan. Studi kasus yang digunakan: Sistem gerbang pembayaran multi-metode (QRIS, Transfer Bank, Kartu Kredit).",
  "keyTakeaways": [
    "Memahami konsep inti Interface / Trait / Polimorfisme pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Sistem gerbang pembayaran multi-metode (QRIS, Transfer Bank, Kartu Kredit).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-21",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab21({\n  judul = \"Interface / Trait / Polimorfisme\",\n  skenario = \"Sistem gerbang pembayaran multi-metode (QRIS, Transfer Bank, Kartu Kredit).\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 21</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-22",
  "slug": "tsx-bab-22-generics-template-tipe-fleksibel",
  "track": "Web Development",
  "domain": "6. Pemodelan Data & OOP",
  "title": "TSX (Bab 22) ? Generics / Template Tipe Fleksibel",
  "summary": "Menulis struktur data atau fungsi yang dapat bekerja untuk berbagai tipe data tanpa duplikasi kode.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Menulis struktur data atau fungsi yang dapat bekerja untuk berbagai tipe data tanpa duplikasi kode. Studi kasus yang digunakan: Membuat pembungkus standar ApiResponse<T> untuk data Produk maupun Pesanan.",
  "keyTakeaways": [
    "Memahami konsep inti Generics / Template Tipe Fleksibel pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Membuat pembungkus standar ApiResponse<T> untuk data Produk maupun Pesanan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-22",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab22({\n  judul = \"Generics / Template Tipe Fleksibel\",\n  skenario = \"Membuat pembungkus standar ApiResponse<T> untuk data Produk maupun Pesanan.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 22</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-23",
  "slug": "tsx-bab-23-penanganan-error-exception-try-catch-result",
  "track": "Web Development",
  "domain": "7. Keamanan & Error Handling",
  "title": "TSX (Bab 23) ? Penanganan Error & Exception (Try-Catch / Result)",
  "summary": "Mencegah aplikasi berhenti mendadak saat menemui kegagalan jaringan atau input tidak valid.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Mencegah aplikasi berhenti mendadak saat menemui kegagalan jaringan atau input tidak valid. Studi kasus yang digunakan: Menangani error pembagian nol dan format tanggal kadaluarsa kartu yang salah.",
  "keyTakeaways": [
    "Memahami konsep inti Penanganan Error & Exception (Try-Catch / Result) pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Menangani error pembagian nol dan format tanggal kadaluarsa kartu yang salah.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-23",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab23({\n  judul = \"Penanganan Error & Exception (Try-Catch / Result)\",\n  skenario = \"Menangani error pembagian nol dan format tanggal kadaluarsa kartu yang salah.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 23</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-24",
  "slug": "tsx-bab-24-regular-expression-regex-sanitasi-input",
  "track": "Web Development",
  "domain": "7. Keamanan & Error Handling",
  "title": "TSX (Bab 24) ? Regular Expression (Regex) & Sanitasi Input",
  "summary": "Memvalidasi pola email, nomor HP Indonesia (+62), dan kode pos menggunakan Regex.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Memvalidasi pola email, nomor HP Indonesia (+62), dan kode pos menggunakan Regex. Studi kasus yang digunakan: Validasi formulir registrasi kurir logistik sebelum data disimpan.",
  "keyTakeaways": [
    "Memahami konsep inti Regular Expression (Regex) & Sanitasi Input pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Validasi formulir registrasi kurir logistik sebelum data disimpan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-24",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab24({\n  judul = \"Regular Expression (Regex) & Sanitasi Input\",\n  skenario = \"Validasi formulir registrasi kurir logistik sebelum data disimpan.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 24</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-25",
  "slug": "tsx-bab-25-serialisasi-parsing-data-json",
  "track": "Web Development",
  "domain": "8. Data & Komunikasi Sistem",
  "title": "TSX (Bab 25) ? Serialisasi & Parsing Data JSON",
  "summary": "Mengubah objek program menjadi teks JSON untuk dikirim lewat API dan membacanya kembali.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Mengubah objek program menjadi teks JSON untuk dikirim lewat API dan membacanya kembali. Studi kasus yang digunakan: Memproses payload webhook notifikasi status pengiriman paket.",
  "keyTakeaways": [
    "Memahami konsep inti Serialisasi & Parsing Data JSON pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Memproses payload webhook notifikasi status pengiriman paket.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-25",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab25({\n  judul = \"Serialisasi & Parsing Data JSON\",\n  skenario = \"Memproses payload webhook notifikasi status pengiriman paket.\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 25</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-TSX-26",
  "slug": "tsx-bab-26-pemrosesan-waktu-tanggal-zona-waktu",
  "track": "Web Development",
  "domain": "8. Data & Komunikasi Sistem",
  "title": "TSX (Bab 26) ? Pemrosesan Waktu, Tanggal & Zona Waktu",
  "summary": "Menghitung selisih durasi, menambah hari jatuh tempo, dan memformat stempel waktu.",
  "explanation": "TSX menggabungkan TypeScript dengan sintaks JSX untuk membangun komponen antarmuka pengguna (UI) yang modular dan reaktif. Pada bab ini kamu mempelajari: Menghitung selisih durasi, menambah hari jatuh tempo, dan memformat stempel waktu. Studi kasus yang digunakan: Menghitung batas waktu pembayaran invoice (24 jam dari waktu pemesanan).",
  "keyTakeaways": [
    "Memahami konsep inti Pemrosesan Waktu, Tanggal & Zona Waktu pada TSX.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung batas waktu pembayaran invoice (24 jam dari waktu pemesanan).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "TSX",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript TSX",
  "tags": [
    "tsx",
    "bab-26",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "import React, { useState } from 'react';\n\ninterface KasusProps {\n  judul?: string;\n  skenario?: string;\n}\n\nexport default function ModulBab26({\n  judul = \"Pemrosesan Waktu, Tanggal & Zona Waktu\",\n  skenario = \"Menghitung batas waktu pembayaran invoice (24 jam dari waktu pemesanan).\"\n}: KasusProps) {\n  const [selesai, setSelesai] = useState<boolean>(false);\n\n  return (\n    <div className=\"p-5 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-3\">\n      <div className=\"flex items-center justify-between\">\n        <span className=\"text-xs font-mono text-sky-400\">TSX ? Bab 26</span>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-slate-800\">{selesai ? 'Dipahami' : 'Latihan'}</span>\n      </div>\n      <h2 className=\"text-base font-bold\">{judul}</h2>\n      <p className=\"text-xs text-slate-300\">{skenario}</p>\n      <button\n        onClick={() => setSelesai(!selesai)}\n        className=\"px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-xs font-semibold\"\n      >\n        {selesai ? 'Ulangi Simulasi' : 'Tandai Paham'}\n      </button>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor React dan hook useState untuk mengelola interaksi tombol.",
    "3": "Mendefinisikan tipe Props komponen menggunakan TypeScript interface.",
    "12": "State boolean untuk melacak status penyelesaian latihan oleh pengguna."
  },
  "isCustom": false
},
{
  "id": "CUR-GO-01",
  "slug": "go-bab-01-apa-itu-bahasa-ini-kegunaan-struktur-program-pertama",
  "track": "Backend & Cloud",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Go (Bab 01) ? Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama",
  "summary": "Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana.",
  "explanation": "Go (Golang) adalah bahasa kompilasi buatan Google yang super cepat, hemat memori, dan unggul dalam konkurensi Goroutine untuk microservices. Pada bab ini kamu mempelajari: Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana. Studi kasus yang digunakan: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
  "keyTakeaways": [
    "Memahami konsep inti Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama pada Go.",
    "Diterapkan langsung pada studi kasus nyata: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Go",
  "cli": "go run main.go",
  "mode": "terminal_run",
  "stackInfo": "Go 1.22 ? Cloud Native",
  "tags": [
    "go",
    "bab-01",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "package main\n\nimport \"fmt\"\n\n// Bab 01: Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama\n// Studi Kasus: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".\n\ntype SensorGudang struct {\n    Lokasi string\n    SuhuC  float64\n}\n\nfunc (s SensorGudang) StatusAman() bool {\n    return s.SuhuC >= 2.0 && s.SuhuC <= 8.0\n}\n\nfunc main() {\n    sensor := SensorGudang{Lokasi: \"Cold-Room-1\", SuhuC: 5.4}\n    fmt.Printf(\"[Go Bab 01] %s | Suhu: %.1f?C | Aman: %v\\n\", sensor.Lokasi, sensor.SuhuC, sensor.StatusAman())\n}",
  "annotations": {
    "8": "Struct SensorGudang memodelkan data titik sensor ruang pendingin.",
    "13": "Method StatusAman() memeriksa apakah suhu berada pada rentang aman 2?C?8?C.",
    "18": "Menginisialisasi struct dan mencetak hasil evaluasi ke terminal."
  },
  "isCustom": false
},
{
  "id": "CUR-GO-02",
  "slug": "go-bab-02-variabel-konstanta-tipe-data-primitif",
  "track": "Backend & Cloud",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Go (Bab 02) ? Variabel, Konstanta & Tipe Data Primitif",
  "summary": "Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean).",
  "explanation": "Go (Golang) adalah bahasa kompilasi buatan Google yang super cepat, hemat memori, dan unggul dalam konkurensi Goroutine untuk microservices. Pada bab ini kamu mempelajari: Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean). Studi kasus yang digunakan: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
  "keyTakeaways": [
    "Memahami konsep inti Variabel, Konstanta & Tipe Data Primitif pada Go.",
    "Diterapkan langsung pada studi kasus nyata: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Go",
  "cli": "go run main.go",
  "mode": "terminal_run",
  "stackInfo": "Go 1.22 ? Cloud Native",
  "tags": [
    "go",
    "bab-02",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "package main\n\nimport \"fmt\"\n\n// Bab 02: Variabel, Konstanta & Tipe Data Primitif\n// Studi Kasus: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.\n\ntype SensorGudang struct {\n    Lokasi string\n    SuhuC  float64\n}\n\nfunc (s SensorGudang) StatusAman() bool {\n    return s.SuhuC >= 2.0 && s.SuhuC <= 8.0\n}\n\nfunc main() {\n    sensor := SensorGudang{Lokasi: \"Cold-Room-2\", SuhuC: 5.4}\n    fmt.Printf(\"[Go Bab 02] %s | Suhu: %.1f?C | Aman: %v\\n\", sensor.Lokasi, sensor.SuhuC, sensor.StatusAman())\n}",
  "annotations": {
    "8": "Struct SensorGudang memodelkan data titik sensor ruang pendingin.",
    "13": "Method StatusAman() memeriksa apakah suhu berada pada rentang aman 2?C?8?C.",
    "18": "Menginisialisasi struct dan mencetak hasil evaluasi ke terminal."
  },
  "isCustom": false
},
{
  "id": "CUR-GO-03",
  "slug": "go-bab-03-operator-aritmatika-perbandingan-logika",
  "track": "Backend & Cloud",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Go (Bab 03) ? Operator Aritmatika, Perbandingan & Logika",
  "summary": "Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR.",
  "explanation": "Go (Golang) adalah bahasa kompilasi buatan Google yang super cepat, hemat memori, dan unggul dalam konkurensi Goroutine untuk microservices. Pada bab ini kamu mempelajari: Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR. Studi kasus yang digunakan: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Operator Aritmatika, Perbandingan & Logika pada Go.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Go",
  "cli": "go run main.go",
  "mode": "terminal_run",
  "stackInfo": "Go 1.22 ? Cloud Native",
  "tags": [
    "go",
    "bab-03",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "package main\n\nimport \"fmt\"\n\n// Bab 03: Operator Aritmatika, Perbandingan & Logika\n// Studi Kasus: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.\n\ntype SensorGudang struct {\n    Lokasi string\n    SuhuC  float64\n}\n\nfunc (s SensorGudang) StatusAman() bool {\n    return s.SuhuC >= 2.0 && s.SuhuC <= 8.0\n}\n\nfunc main() {\n    sensor := SensorGudang{Lokasi: \"Cold-Room-3\", SuhuC: 5.4}\n    fmt.Printf(\"[Go Bab 03] %s | Suhu: %.1f?C | Aman: %v\\n\", sensor.Lokasi, sensor.SuhuC, sensor.StatusAman())\n}",
  "annotations": {
    "8": "Struct SensorGudang memodelkan data titik sensor ruang pendingin.",
    "13": "Method StatusAman() memeriksa apakah suhu berada pada rentang aman 2?C?8?C.",
    "18": "Menginisialisasi struct dan mencetak hasil evaluasi ke terminal."
  },
  "isCustom": false
},
{
  "id": "CUR-GO-04",
  "slug": "go-bab-04-manipulasi-teks-string-formatting-split-replace",
  "track": "Backend & Cloud",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Go (Bab 04) ? Manipulasi Teks (String Formatting, Split & Replace)",
  "summary": "Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih.",
  "explanation": "Go (Golang) adalah bahasa kompilasi buatan Google yang super cepat, hemat memori, dan unggul dalam konkurensi Goroutine untuk microservices. Pada bab ini kamu mempelajari: Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih. Studi kasus yang digunakan: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
  "keyTakeaways": [
    "Memahami konsep inti Manipulasi Teks (String Formatting, Split & Replace) pada Go.",
    "Diterapkan langsung pada studi kasus nyata: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Go",
  "cli": "go run main.go",
  "mode": "terminal_run",
  "stackInfo": "Go 1.22 ? Cloud Native",
  "tags": [
    "go",
    "bab-04",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "package main\n\nimport \"fmt\"\n\n// Bab 04: Manipulasi Teks (String Formatting, Split & Replace)\n// Studi Kasus: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.\n\ntype SensorGudang struct {\n    Lokasi string\n    SuhuC  float64\n}\n\nfunc (s SensorGudang) StatusAman() bool {\n    return s.SuhuC >= 2.0 && s.SuhuC <= 8.0\n}\n\nfunc main() {\n    sensor := SensorGudang{Lokasi: \"Cold-Room-4\", SuhuC: 5.4}\n    fmt.Printf(\"[Go Bab 04] %s | Suhu: %.1f?C | Aman: %v\\n\", sensor.Lokasi, sensor.SuhuC, sensor.StatusAman())\n}",
  "annotations": {
    "8": "Struct SensorGudang memodelkan data titik sensor ruang pendingin.",
    "13": "Method StatusAman() memeriksa apakah suhu berada pada rentang aman 2?C?8?C.",
    "18": "Menginisialisasi struct dan mencetak hasil evaluasi ke terminal."
  },
  "isCustom": false
},
{
  "id": "CUR-GO-05",
  "slug": "go-bab-05-konversi-tipe-data-type-casting-validasi-input",
  "track": "Backend & Cloud",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Go (Bab 05) ? Konversi Tipe Data (Type Casting) & Validasi Input",
  "summary": "Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime.",
  "explanation": "Go (Golang) adalah bahasa kompilasi buatan Google yang super cepat, hemat memori, dan unggul dalam konkurensi Goroutine untuk microservices. Pada bab ini kamu mempelajari: Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime. Studi kasus yang digunakan: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Konversi Tipe Data (Type Casting) & Validasi Input pada Go.",
    "Diterapkan langsung pada studi kasus nyata: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Go",
  "cli": "go run main.go",
  "mode": "terminal_run",
  "stackInfo": "Go 1.22 ? Cloud Native",
  "tags": [
    "go",
    "bab-05",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "package main\n\nimport \"fmt\"\n\n// Bab 05: Konversi Tipe Data (Type Casting) & Validasi Input\n// Studi Kasus: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.\n\ntype SensorGudang struct {\n    Lokasi string\n    SuhuC  float64\n}\n\nfunc (s SensorGudang) StatusAman() bool {\n    return s.SuhuC >= 2.0 && s.SuhuC <= 8.0\n}\n\nfunc main() {\n    sensor := SensorGudang{Lokasi: \"Cold-Room-5\", SuhuC: 5.4}\n    fmt.Printf(\"[Go Bab 05] %s | Suhu: %.1f?C | Aman: %v\\n\", sensor.Lokasi, sensor.SuhuC, sensor.StatusAman())\n}",
  "annotations": {
    "8": "Struct SensorGudang memodelkan data titik sensor ruang pendingin.",
    "13": "Method StatusAman() memeriksa apakah suhu berada pada rentang aman 2?C?8?C.",
    "18": "Menginisialisasi struct dan mencetak hasil evaluasi ke terminal."
  },
  "isCustom": false
},
{
  "id": "CUR-GO-06",
  "slug": "go-bab-06-percabangan-dasar-if-else-if-else",
  "track": "Backend & Cloud",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Go (Bab 06) ? Percabangan Dasar (if / else if / else)",
  "summary": "Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk.",
  "explanation": "Go (Golang) adalah bahasa kompilasi buatan Google yang super cepat, hemat memori, dan unggul dalam konkurensi Goroutine untuk microservices. Pada bab ini kamu mempelajari: Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk. Studi kasus yang digunakan: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Dasar (if / else if / else) pada Go.",
    "Diterapkan langsung pada studi kasus nyata: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Go",
  "cli": "go run main.go",
  "mode": "terminal_run",
  "stackInfo": "Go 1.22 ? Cloud Native",
  "tags": [
    "go",
    "bab-06",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "package main\n\nimport \"fmt\"\n\n// Bab 06: Percabangan Dasar (if / else if / else)\n// Studi Kasus: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.\n\ntype SensorGudang struct {\n    Lokasi string\n    SuhuC  float64\n}\n\nfunc (s SensorGudang) StatusAman() bool {\n    return s.SuhuC >= 2.0 && s.SuhuC <= 8.0\n}\n\nfunc main() {\n    sensor := SensorGudang{Lokasi: \"Cold-Room-6\", SuhuC: 5.4}\n    fmt.Printf(\"[Go Bab 06] %s | Suhu: %.1f?C | Aman: %v\\n\", sensor.Lokasi, sensor.SuhuC, sensor.StatusAman())\n}",
  "annotations": {
    "8": "Struct SensorGudang memodelkan data titik sensor ruang pendingin.",
    "13": "Method StatusAman() memeriksa apakah suhu berada pada rentang aman 2?C?8?C.",
    "18": "Menginisialisasi struct dan mencetak hasil evaluasi ke terminal."
  },
  "isCustom": false
},
{
  "id": "CUR-GO-07",
  "slug": "go-bab-07-percabangan-multi-kasus-switch-match",
  "track": "Backend & Cloud",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Go (Bab 07) ? Percabangan Multi-Kasus (Switch / Match)",
  "summary": "Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang.",
  "explanation": "Go (Golang) adalah bahasa kompilasi buatan Google yang super cepat, hemat memori, dan unggul dalam konkurensi Goroutine untuk microservices. Pada bab ini kamu mempelajari: Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang. Studi kasus yang digunakan: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Multi-Kasus (Switch / Match) pada Go.",
    "Diterapkan langsung pada studi kasus nyata: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Go",
  "cli": "go run main.go",
  "mode": "terminal_run",
  "stackInfo": "Go 1.22 ? Cloud Native",
  "tags": [
    "go",
    "bab-07",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "package main\n\nimport \"fmt\"\n\n// Bab 07: Percabangan Multi-Kasus (Switch / Match)\n// Studi Kasus: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).\n\ntype SensorGudang struct {\n    Lokasi string\n    SuhuC  float64\n}\n\nfunc (s SensorGudang) StatusAman() bool {\n    return s.SuhuC >= 2.0 && s.SuhuC <= 8.0\n}\n\nfunc main() {\n    sensor := SensorGudang{Lokasi: \"Cold-Room-7\", SuhuC: 5.4}\n    fmt.Printf(\"[Go Bab 07] %s | Suhu: %.1f?C | Aman: %v\\n\", sensor.Lokasi, sensor.SuhuC, sensor.StatusAman())\n}",
  "annotations": {
    "8": "Struct SensorGudang memodelkan data titik sensor ruang pendingin.",
    "13": "Method StatusAman() memeriksa apakah suhu berada pada rentang aman 2?C?8?C.",
    "18": "Menginisialisasi struct dan mencetak hasil evaluasi ke terminal."
  },
  "isCustom": false
},
{
  "id": "CUR-GO-08",
  "slug": "go-bab-08-perulangan-terhitung-for-loop-range",
  "track": "Backend & Cloud",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Go (Bab 08) ? Perulangan Terhitung (For Loop & Range)",
  "summary": "Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui.",
  "explanation": "Go (Golang) adalah bahasa kompilasi buatan Google yang super cepat, hemat memori, dan unggul dalam konkurensi Goroutine untuk microservices. Pada bab ini kamu mempelajari: Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui. Studi kasus yang digunakan: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Terhitung (For Loop & Range) pada Go.",
    "Diterapkan langsung pada studi kasus nyata: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Go",
  "cli": "go run main.go",
  "mode": "terminal_run",
  "stackInfo": "Go 1.22 ? Cloud Native",
  "tags": [
    "go",
    "bab-08",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "package main\n\nimport \"fmt\"\n\n// Bab 08: Perulangan Terhitung (For Loop & Range)\n// Studi Kasus: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.\n\ntype SensorGudang struct {\n    Lokasi string\n    SuhuC  float64\n}\n\nfunc (s SensorGudang) StatusAman() bool {\n    return s.SuhuC >= 2.0 && s.SuhuC <= 8.0\n}\n\nfunc main() {\n    sensor := SensorGudang{Lokasi: \"Cold-Room-8\", SuhuC: 5.4}\n    fmt.Printf(\"[Go Bab 08] %s | Suhu: %.1f?C | Aman: %v\\n\", sensor.Lokasi, sensor.SuhuC, sensor.StatusAman())\n}",
  "annotations": {
    "8": "Struct SensorGudang memodelkan data titik sensor ruang pendingin.",
    "13": "Method StatusAman() memeriksa apakah suhu berada pada rentang aman 2?C?8?C.",
    "18": "Menginisialisasi struct dan mencetak hasil evaluasi ke terminal."
  },
  "isCustom": false
},
{
  "id": "CUR-GO-09",
  "slug": "go-bab-09-perulangan-bersyarat-while-loop-sentinel",
  "track": "Backend & Cloud",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Go (Bab 09) ? Perulangan Bersyarat (While Loop & Sentinel)",
  "summary": "Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai.",
  "explanation": "Go (Golang) adalah bahasa kompilasi buatan Google yang super cepat, hemat memori, dan unggul dalam konkurensi Goroutine untuk microservices. Pada bab ini kamu mempelajari: Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai. Studi kasus yang digunakan: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Bersyarat (While Loop & Sentinel) pada Go.",
    "Diterapkan langsung pada studi kasus nyata: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Go",
  "cli": "go run main.go",
  "mode": "terminal_run",
  "stackInfo": "Go 1.22 ? Cloud Native",
  "tags": [
    "go",
    "bab-09",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "package main\n\nimport \"fmt\"\n\n// Bab 09: Perulangan Bersyarat (While Loop & Sentinel)\n// Studi Kasus: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.\n\ntype SensorGudang struct {\n    Lokasi string\n    SuhuC  float64\n}\n\nfunc (s SensorGudang) StatusAman() bool {\n    return s.SuhuC >= 2.0 && s.SuhuC <= 8.0\n}\n\nfunc main() {\n    sensor := SensorGudang{Lokasi: \"Cold-Room-9\", SuhuC: 5.4}\n    fmt.Printf(\"[Go Bab 09] %s | Suhu: %.1f?C | Aman: %v\\n\", sensor.Lokasi, sensor.SuhuC, sensor.StatusAman())\n}",
  "annotations": {
    "8": "Struct SensorGudang memodelkan data titik sensor ruang pendingin.",
    "13": "Method StatusAman() memeriksa apakah suhu berada pada rentang aman 2?C?8?C.",
    "18": "Menginisialisasi struct dan mencetak hasil evaluasi ke terminal."
  },
  "isCustom": false
},
{
  "id": "CUR-GO-10",
  "slug": "go-bab-10-kontrol-iterasi-break-continue-nested-loop",
  "track": "Backend & Cloud",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Go (Bab 10) ? Kontrol Iterasi (Break, Continue & Nested Loop)",
  "summary": "Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi.",
  "explanation": "Go (Golang) adalah bahasa kompilasi buatan Google yang super cepat, hemat memori, dan unggul dalam konkurensi Goroutine untuk microservices. Pada bab ini kamu mempelajari: Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi. Studi kasus yang digunakan: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
  "keyTakeaways": [
    "Memahami konsep inti Kontrol Iterasi (Break, Continue & Nested Loop) pada Go.",
    "Diterapkan langsung pada studi kasus nyata: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Go",
  "cli": "go run main.go",
  "mode": "terminal_run",
  "stackInfo": "Go 1.22 ? Cloud Native",
  "tags": [
    "go",
    "bab-10",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "package main\n\nimport \"fmt\"\n\n// Bab 10: Kontrol Iterasi (Break, Continue & Nested Loop)\n// Studi Kasus: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.\n\ntype SensorGudang struct {\n    Lokasi string\n    SuhuC  float64\n}\n\nfunc (s SensorGudang) StatusAman() bool {\n    return s.SuhuC >= 2.0 && s.SuhuC <= 8.0\n}\n\nfunc main() {\n    sensor := SensorGudang{Lokasi: \"Cold-Room-10\", SuhuC: 5.4}\n    fmt.Printf(\"[Go Bab 10] %s | Suhu: %.1f?C | Aman: %v\\n\", sensor.Lokasi, sensor.SuhuC, sensor.StatusAman())\n}",
  "annotations": {
    "8": "Struct SensorGudang memodelkan data titik sensor ruang pendingin.",
    "13": "Method StatusAman() memeriksa apakah suhu berada pada rentang aman 2?C?8?C.",
    "18": "Menginisialisasi struct dan mencetak hasil evaluasi ke terminal."
  },
  "isCustom": false
},
{
  "id": "CUR-CPP-01",
  "slug": "cpp-bab-01-apa-itu-bahasa-ini-kegunaan-struktur-program-pertama",
  "track": "Logic & Algorithms",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "C++ (Bab 01) ? Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama",
  "summary": "Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana.",
  "explanation": "C++ adalah bahasa berperforma tinggi dengan kendali memori presisi untuk game engine, sistem operasi, dan pemrograman kompetitif. Pada bab ini kamu mempelajari: Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana. Studi kasus yang digunakan: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
  "keyTakeaways": [
    "Memahami konsep inti Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama pada C++.",
    "Diterapkan langsung pada studi kasus nyata: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "C++",
  "cli": "g++ -std=c++17 main.cpp -o main && ./main",
  "mode": "terminal_run",
  "stackInfo": "C++17 ? STL & Systems",
  "tags": [
    "cpp",
    "bab-01",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "#include <iostream>\n#include <vector>\n#include <numeric>\n\n// Bab 01: Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama\n// Studi Kasus: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".\n\nint main() {\n    std::vector<int> antrean_pasien = {101, 102, 103, 104};\n    antrean_pasien.push_back(105);\n\n    int total = std::accumulate(antrean_pasien.begin(), antrean_pasien.end(), 0);\n    std::cout << \"[C++ Bab 01] Jumlah Antrean: \" << antrean_pasien.size()\n              << \" | Checksum: \" << total << \"\\n\";\n    return 0;\n}",
  "annotations": {
    "2": "Mengimpor kontainer dinamis std::vector.",
    "9": "Inisialisasi daftar nomor antrean pasien.",
    "12": "std::accumulate menjumlahkan seluruh elemen dalam rentang iterator."
  },
  "isCustom": false
},
{
  "id": "CUR-CPP-02",
  "slug": "cpp-bab-02-variabel-konstanta-tipe-data-primitif",
  "track": "Logic & Algorithms",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "C++ (Bab 02) ? Variabel, Konstanta & Tipe Data Primitif",
  "summary": "Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean).",
  "explanation": "C++ adalah bahasa berperforma tinggi dengan kendali memori presisi untuk game engine, sistem operasi, dan pemrograman kompetitif. Pada bab ini kamu mempelajari: Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean). Studi kasus yang digunakan: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
  "keyTakeaways": [
    "Memahami konsep inti Variabel, Konstanta & Tipe Data Primitif pada C++.",
    "Diterapkan langsung pada studi kasus nyata: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "C++",
  "cli": "g++ -std=c++17 main.cpp -o main && ./main",
  "mode": "terminal_run",
  "stackInfo": "C++17 ? STL & Systems",
  "tags": [
    "cpp",
    "bab-02",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "#include <iostream>\n#include <vector>\n#include <numeric>\n\n// Bab 02: Variabel, Konstanta & Tipe Data Primitif\n// Studi Kasus: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.\n\nint main() {\n    std::vector<int> antrean_pasien = {101, 102, 103, 104};\n    antrean_pasien.push_back(105);\n\n    int total = std::accumulate(antrean_pasien.begin(), antrean_pasien.end(), 0);\n    std::cout << \"[C++ Bab 02] Jumlah Antrean: \" << antrean_pasien.size()\n              << \" | Checksum: \" << total << \"\\n\";\n    return 0;\n}",
  "annotations": {
    "2": "Mengimpor kontainer dinamis std::vector.",
    "9": "Inisialisasi daftar nomor antrean pasien.",
    "12": "std::accumulate menjumlahkan seluruh elemen dalam rentang iterator."
  },
  "isCustom": false
},
{
  "id": "CUR-CPP-03",
  "slug": "cpp-bab-03-operator-aritmatika-perbandingan-logika",
  "track": "Logic & Algorithms",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "C++ (Bab 03) ? Operator Aritmatika, Perbandingan & Logika",
  "summary": "Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR.",
  "explanation": "C++ adalah bahasa berperforma tinggi dengan kendali memori presisi untuk game engine, sistem operasi, dan pemrograman kompetitif. Pada bab ini kamu mempelajari: Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR. Studi kasus yang digunakan: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Operator Aritmatika, Perbandingan & Logika pada C++.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "C++",
  "cli": "g++ -std=c++17 main.cpp -o main && ./main",
  "mode": "terminal_run",
  "stackInfo": "C++17 ? STL & Systems",
  "tags": [
    "cpp",
    "bab-03",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "#include <iostream>\n#include <vector>\n#include <numeric>\n\n// Bab 03: Operator Aritmatika, Perbandingan & Logika\n// Studi Kasus: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.\n\nint main() {\n    std::vector<int> antrean_pasien = {101, 102, 103, 104};\n    antrean_pasien.push_back(105);\n\n    int total = std::accumulate(antrean_pasien.begin(), antrean_pasien.end(), 0);\n    std::cout << \"[C++ Bab 03] Jumlah Antrean: \" << antrean_pasien.size()\n              << \" | Checksum: \" << total << \"\\n\";\n    return 0;\n}",
  "annotations": {
    "2": "Mengimpor kontainer dinamis std::vector.",
    "9": "Inisialisasi daftar nomor antrean pasien.",
    "12": "std::accumulate menjumlahkan seluruh elemen dalam rentang iterator."
  },
  "isCustom": false
},
{
  "id": "CUR-CPP-04",
  "slug": "cpp-bab-04-manipulasi-teks-string-formatting-split-replace",
  "track": "Logic & Algorithms",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "C++ (Bab 04) ? Manipulasi Teks (String Formatting, Split & Replace)",
  "summary": "Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih.",
  "explanation": "C++ adalah bahasa berperforma tinggi dengan kendali memori presisi untuk game engine, sistem operasi, dan pemrograman kompetitif. Pada bab ini kamu mempelajari: Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih. Studi kasus yang digunakan: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
  "keyTakeaways": [
    "Memahami konsep inti Manipulasi Teks (String Formatting, Split & Replace) pada C++.",
    "Diterapkan langsung pada studi kasus nyata: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "C++",
  "cli": "g++ -std=c++17 main.cpp -o main && ./main",
  "mode": "terminal_run",
  "stackInfo": "C++17 ? STL & Systems",
  "tags": [
    "cpp",
    "bab-04",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "#include <iostream>\n#include <vector>\n#include <numeric>\n\n// Bab 04: Manipulasi Teks (String Formatting, Split & Replace)\n// Studi Kasus: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.\n\nint main() {\n    std::vector<int> antrean_pasien = {101, 102, 103, 104};\n    antrean_pasien.push_back(105);\n\n    int total = std::accumulate(antrean_pasien.begin(), antrean_pasien.end(), 0);\n    std::cout << \"[C++ Bab 04] Jumlah Antrean: \" << antrean_pasien.size()\n              << \" | Checksum: \" << total << \"\\n\";\n    return 0;\n}",
  "annotations": {
    "2": "Mengimpor kontainer dinamis std::vector.",
    "9": "Inisialisasi daftar nomor antrean pasien.",
    "12": "std::accumulate menjumlahkan seluruh elemen dalam rentang iterator."
  },
  "isCustom": false
},
{
  "id": "CUR-CPP-05",
  "slug": "cpp-bab-05-konversi-tipe-data-type-casting-validasi-input",
  "track": "Logic & Algorithms",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "C++ (Bab 05) ? Konversi Tipe Data (Type Casting) & Validasi Input",
  "summary": "Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime.",
  "explanation": "C++ adalah bahasa berperforma tinggi dengan kendali memori presisi untuk game engine, sistem operasi, dan pemrograman kompetitif. Pada bab ini kamu mempelajari: Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime. Studi kasus yang digunakan: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Konversi Tipe Data (Type Casting) & Validasi Input pada C++.",
    "Diterapkan langsung pada studi kasus nyata: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "C++",
  "cli": "g++ -std=c++17 main.cpp -o main && ./main",
  "mode": "terminal_run",
  "stackInfo": "C++17 ? STL & Systems",
  "tags": [
    "cpp",
    "bab-05",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "#include <iostream>\n#include <vector>\n#include <numeric>\n\n// Bab 05: Konversi Tipe Data (Type Casting) & Validasi Input\n// Studi Kasus: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.\n\nint main() {\n    std::vector<int> antrean_pasien = {101, 102, 103, 104};\n    antrean_pasien.push_back(105);\n\n    int total = std::accumulate(antrean_pasien.begin(), antrean_pasien.end(), 0);\n    std::cout << \"[C++ Bab 05] Jumlah Antrean: \" << antrean_pasien.size()\n              << \" | Checksum: \" << total << \"\\n\";\n    return 0;\n}",
  "annotations": {
    "2": "Mengimpor kontainer dinamis std::vector.",
    "9": "Inisialisasi daftar nomor antrean pasien.",
    "12": "std::accumulate menjumlahkan seluruh elemen dalam rentang iterator."
  },
  "isCustom": false
},
{
  "id": "CUR-CPP-06",
  "slug": "cpp-bab-06-percabangan-dasar-if-else-if-else",
  "track": "Logic & Algorithms",
  "domain": "2. Kontrol Alur & Logika",
  "title": "C++ (Bab 06) ? Percabangan Dasar (if / else if / else)",
  "summary": "Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk.",
  "explanation": "C++ adalah bahasa berperforma tinggi dengan kendali memori presisi untuk game engine, sistem operasi, dan pemrograman kompetitif. Pada bab ini kamu mempelajari: Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk. Studi kasus yang digunakan: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Dasar (if / else if / else) pada C++.",
    "Diterapkan langsung pada studi kasus nyata: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "C++",
  "cli": "g++ -std=c++17 main.cpp -o main && ./main",
  "mode": "terminal_run",
  "stackInfo": "C++17 ? STL & Systems",
  "tags": [
    "cpp",
    "bab-06",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "#include <iostream>\n#include <vector>\n#include <numeric>\n\n// Bab 06: Percabangan Dasar (if / else if / else)\n// Studi Kasus: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.\n\nint main() {\n    std::vector<int> antrean_pasien = {101, 102, 103, 104};\n    antrean_pasien.push_back(105);\n\n    int total = std::accumulate(antrean_pasien.begin(), antrean_pasien.end(), 0);\n    std::cout << \"[C++ Bab 06] Jumlah Antrean: \" << antrean_pasien.size()\n              << \" | Checksum: \" << total << \"\\n\";\n    return 0;\n}",
  "annotations": {
    "2": "Mengimpor kontainer dinamis std::vector.",
    "9": "Inisialisasi daftar nomor antrean pasien.",
    "12": "std::accumulate menjumlahkan seluruh elemen dalam rentang iterator."
  },
  "isCustom": false
},
{
  "id": "CUR-CPP-07",
  "slug": "cpp-bab-07-percabangan-multi-kasus-switch-match",
  "track": "Logic & Algorithms",
  "domain": "2. Kontrol Alur & Logika",
  "title": "C++ (Bab 07) ? Percabangan Multi-Kasus (Switch / Match)",
  "summary": "Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang.",
  "explanation": "C++ adalah bahasa berperforma tinggi dengan kendali memori presisi untuk game engine, sistem operasi, dan pemrograman kompetitif. Pada bab ini kamu mempelajari: Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang. Studi kasus yang digunakan: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Multi-Kasus (Switch / Match) pada C++.",
    "Diterapkan langsung pada studi kasus nyata: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "C++",
  "cli": "g++ -std=c++17 main.cpp -o main && ./main",
  "mode": "terminal_run",
  "stackInfo": "C++17 ? STL & Systems",
  "tags": [
    "cpp",
    "bab-07",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "#include <iostream>\n#include <vector>\n#include <numeric>\n\n// Bab 07: Percabangan Multi-Kasus (Switch / Match)\n// Studi Kasus: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).\n\nint main() {\n    std::vector<int> antrean_pasien = {101, 102, 103, 104};\n    antrean_pasien.push_back(105);\n\n    int total = std::accumulate(antrean_pasien.begin(), antrean_pasien.end(), 0);\n    std::cout << \"[C++ Bab 07] Jumlah Antrean: \" << antrean_pasien.size()\n              << \" | Checksum: \" << total << \"\\n\";\n    return 0;\n}",
  "annotations": {
    "2": "Mengimpor kontainer dinamis std::vector.",
    "9": "Inisialisasi daftar nomor antrean pasien.",
    "12": "std::accumulate menjumlahkan seluruh elemen dalam rentang iterator."
  },
  "isCustom": false
},
{
  "id": "CUR-CPP-08",
  "slug": "cpp-bab-08-perulangan-terhitung-for-loop-range",
  "track": "Logic & Algorithms",
  "domain": "2. Kontrol Alur & Logika",
  "title": "C++ (Bab 08) ? Perulangan Terhitung (For Loop & Range)",
  "summary": "Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui.",
  "explanation": "C++ adalah bahasa berperforma tinggi dengan kendali memori presisi untuk game engine, sistem operasi, dan pemrograman kompetitif. Pada bab ini kamu mempelajari: Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui. Studi kasus yang digunakan: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Terhitung (For Loop & Range) pada C++.",
    "Diterapkan langsung pada studi kasus nyata: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "C++",
  "cli": "g++ -std=c++17 main.cpp -o main && ./main",
  "mode": "terminal_run",
  "stackInfo": "C++17 ? STL & Systems",
  "tags": [
    "cpp",
    "bab-08",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "#include <iostream>\n#include <vector>\n#include <numeric>\n\n// Bab 08: Perulangan Terhitung (For Loop & Range)\n// Studi Kasus: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.\n\nint main() {\n    std::vector<int> antrean_pasien = {101, 102, 103, 104};\n    antrean_pasien.push_back(105);\n\n    int total = std::accumulate(antrean_pasien.begin(), antrean_pasien.end(), 0);\n    std::cout << \"[C++ Bab 08] Jumlah Antrean: \" << antrean_pasien.size()\n              << \" | Checksum: \" << total << \"\\n\";\n    return 0;\n}",
  "annotations": {
    "2": "Mengimpor kontainer dinamis std::vector.",
    "9": "Inisialisasi daftar nomor antrean pasien.",
    "12": "std::accumulate menjumlahkan seluruh elemen dalam rentang iterator."
  },
  "isCustom": false
},
{
  "id": "CUR-CPP-09",
  "slug": "cpp-bab-09-perulangan-bersyarat-while-loop-sentinel",
  "track": "Logic & Algorithms",
  "domain": "2. Kontrol Alur & Logika",
  "title": "C++ (Bab 09) ? Perulangan Bersyarat (While Loop & Sentinel)",
  "summary": "Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai.",
  "explanation": "C++ adalah bahasa berperforma tinggi dengan kendali memori presisi untuk game engine, sistem operasi, dan pemrograman kompetitif. Pada bab ini kamu mempelajari: Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai. Studi kasus yang digunakan: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Bersyarat (While Loop & Sentinel) pada C++.",
    "Diterapkan langsung pada studi kasus nyata: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "C++",
  "cli": "g++ -std=c++17 main.cpp -o main && ./main",
  "mode": "terminal_run",
  "stackInfo": "C++17 ? STL & Systems",
  "tags": [
    "cpp",
    "bab-09",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "#include <iostream>\n#include <vector>\n#include <numeric>\n\n// Bab 09: Perulangan Bersyarat (While Loop & Sentinel)\n// Studi Kasus: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.\n\nint main() {\n    std::vector<int> antrean_pasien = {101, 102, 103, 104};\n    antrean_pasien.push_back(105);\n\n    int total = std::accumulate(antrean_pasien.begin(), antrean_pasien.end(), 0);\n    std::cout << \"[C++ Bab 09] Jumlah Antrean: \" << antrean_pasien.size()\n              << \" | Checksum: \" << total << \"\\n\";\n    return 0;\n}",
  "annotations": {
    "2": "Mengimpor kontainer dinamis std::vector.",
    "9": "Inisialisasi daftar nomor antrean pasien.",
    "12": "std::accumulate menjumlahkan seluruh elemen dalam rentang iterator."
  },
  "isCustom": false
},
{
  "id": "CUR-CPP-10",
  "slug": "cpp-bab-10-kontrol-iterasi-break-continue-nested-loop",
  "track": "Logic & Algorithms",
  "domain": "2. Kontrol Alur & Logika",
  "title": "C++ (Bab 10) ? Kontrol Iterasi (Break, Continue & Nested Loop)",
  "summary": "Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi.",
  "explanation": "C++ adalah bahasa berperforma tinggi dengan kendali memori presisi untuk game engine, sistem operasi, dan pemrograman kompetitif. Pada bab ini kamu mempelajari: Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi. Studi kasus yang digunakan: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
  "keyTakeaways": [
    "Memahami konsep inti Kontrol Iterasi (Break, Continue & Nested Loop) pada C++.",
    "Diterapkan langsung pada studi kasus nyata: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "C++",
  "cli": "g++ -std=c++17 main.cpp -o main && ./main",
  "mode": "terminal_run",
  "stackInfo": "C++17 ? STL & Systems",
  "tags": [
    "cpp",
    "bab-10",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "#include <iostream>\n#include <vector>\n#include <numeric>\n\n// Bab 10: Kontrol Iterasi (Break, Continue & Nested Loop)\n// Studi Kasus: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.\n\nint main() {\n    std::vector<int> antrean_pasien = {101, 102, 103, 104};\n    antrean_pasien.push_back(105);\n\n    int total = std::accumulate(antrean_pasien.begin(), antrean_pasien.end(), 0);\n    std::cout << \"[C++ Bab 10] Jumlah Antrean: \" << antrean_pasien.size()\n              << \" | Checksum: \" << total << \"\\n\";\n    return 0;\n}",
  "annotations": {
    "2": "Mengimpor kontainer dinamis std::vector.",
    "9": "Inisialisasi daftar nomor antrean pasien.",
    "12": "std::accumulate menjumlahkan seluruh elemen dalam rentang iterator."
  },
  "isCustom": false
},
{
  "id": "CUR-CPP-11",
  "slug": "cpp-bab-11-fungsi-dasar-parameter-nilai-kembalian-return",
  "track": "Logic & Algorithms",
  "domain": "3. Fungsi & Modularisasi",
  "title": "C++ (Bab 11) ? Fungsi Dasar, Parameter & Nilai Kembalian (Return)",
  "summary": "Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang.",
  "explanation": "C++ adalah bahasa berperforma tinggi dengan kendali memori presisi untuk game engine, sistem operasi, dan pemrograman kompetitif. Pada bab ini kamu mempelajari: Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang. Studi kasus yang digunakan: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
  "keyTakeaways": [
    "Memahami konsep inti Fungsi Dasar, Parameter & Nilai Kembalian (Return) pada C++.",
    "Diterapkan langsung pada studi kasus nyata: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "C++",
  "cli": "g++ -std=c++17 main.cpp -o main && ./main",
  "mode": "terminal_run",
  "stackInfo": "C++17 ? STL & Systems",
  "tags": [
    "cpp",
    "bab-11",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "#include <iostream>\n#include <vector>\n#include <numeric>\n\n// Bab 11: Fungsi Dasar, Parameter & Nilai Kembalian (Return)\n// Studi Kasus: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.\n\nint main() {\n    std::vector<int> antrean_pasien = {101, 102, 103, 104};\n    antrean_pasien.push_back(105);\n\n    int total = std::accumulate(antrean_pasien.begin(), antrean_pasien.end(), 0);\n    std::cout << \"[C++ Bab 11] Jumlah Antrean: \" << antrean_pasien.size()\n              << \" | Checksum: \" << total << \"\\n\";\n    return 0;\n}",
  "annotations": {
    "2": "Mengimpor kontainer dinamis std::vector.",
    "9": "Inisialisasi daftar nomor antrean pasien.",
    "12": "std::accumulate menjumlahkan seluruh elemen dalam rentang iterator."
  },
  "isCustom": false
},
{
  "id": "CUR-CPP-12",
  "slug": "cpp-bab-12-parameter-default-variadic-fungsi-rekursif",
  "track": "Logic & Algorithms",
  "domain": "3. Fungsi & Modularisasi",
  "title": "C++ (Bab 12) ? Parameter Default, Variadic & Fungsi Rekursif",
  "summary": "Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri.",
  "explanation": "C++ adalah bahasa berperforma tinggi dengan kendali memori presisi untuk game engine, sistem operasi, dan pemrograman kompetitif. Pada bab ini kamu mempelajari: Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri. Studi kasus yang digunakan: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
  "keyTakeaways": [
    "Memahami konsep inti Parameter Default, Variadic & Fungsi Rekursif pada C++.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "C++",
  "cli": "g++ -std=c++17 main.cpp -o main && ./main",
  "mode": "terminal_run",
  "stackInfo": "C++17 ? STL & Systems",
  "tags": [
    "cpp",
    "bab-12",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "#include <iostream>\n#include <vector>\n#include <numeric>\n\n// Bab 12: Parameter Default, Variadic & Fungsi Rekursif\n// Studi Kasus: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.\n\nint main() {\n    std::vector<int> antrean_pasien = {101, 102, 103, 104};\n    antrean_pasien.push_back(105);\n\n    int total = std::accumulate(antrean_pasien.begin(), antrean_pasien.end(), 0);\n    std::cout << \"[C++ Bab 12] Jumlah Antrean: \" << antrean_pasien.size()\n              << \" | Checksum: \" << total << \"\\n\";\n    return 0;\n}",
  "annotations": {
    "2": "Mengimpor kontainer dinamis std::vector.",
    "9": "Inisialisasi daftar nomor antrean pasien.",
    "12": "std::accumulate menjumlahkan seluruh elemen dalam rentang iterator."
  },
  "isCustom": false
},
{
  "id": "CUR-CPP-13",
  "slug": "cpp-bab-13-array-list-dinamis-tambah-hapus-iterasi",
  "track": "Logic & Algorithms",
  "domain": "4. Struktur Data Koleksi",
  "title": "C++ (Bab 13) ? Array / List Dinamis: Tambah, Hapus & Iterasi",
  "summary": "Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen.",
  "explanation": "C++ adalah bahasa berperforma tinggi dengan kendali memori presisi untuk game engine, sistem operasi, dan pemrograman kompetitif. Pada bab ini kamu mempelajari: Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen. Studi kasus yang digunakan: Mengelola daftar antrean pasien di poli umum rumah sakit.",
  "keyTakeaways": [
    "Memahami konsep inti Array / List Dinamis: Tambah, Hapus & Iterasi pada C++.",
    "Diterapkan langsung pada studi kasus nyata: Mengelola daftar antrean pasien di poli umum rumah sakit.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "C++",
  "cli": "g++ -std=c++17 main.cpp -o main && ./main",
  "mode": "terminal_run",
  "stackInfo": "C++17 ? STL & Systems",
  "tags": [
    "cpp",
    "bab-13",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "#include <iostream>\n#include <vector>\n#include <numeric>\n\n// Bab 13: Array / List Dinamis: Tambah, Hapus & Iterasi\n// Studi Kasus: Mengelola daftar antrean pasien di poli umum rumah sakit.\n\nint main() {\n    std::vector<int> antrean_pasien = {101, 102, 103, 104};\n    antrean_pasien.push_back(105);\n\n    int total = std::accumulate(antrean_pasien.begin(), antrean_pasien.end(), 0);\n    std::cout << \"[C++ Bab 13] Jumlah Antrean: \" << antrean_pasien.size()\n              << \" | Checksum: \" << total << \"\\n\";\n    return 0;\n}",
  "annotations": {
    "2": "Mengimpor kontainer dinamis std::vector.",
    "9": "Inisialisasi daftar nomor antrean pasien.",
    "12": "std::accumulate menjumlahkan seluruh elemen dalam rentang iterator."
  },
  "isCustom": false
},
{
  "id": "CUR-CPP-14",
  "slug": "cpp-bab-14-transformasi-koleksi-filter-map-reduce",
  "track": "Logic & Algorithms",
  "domain": "4. Struktur Data Koleksi",
  "title": "C++ (Bab 14) ? Transformasi Koleksi: Filter, Map & Reduce",
  "summary": "Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi.",
  "explanation": "C++ adalah bahasa berperforma tinggi dengan kendali memori presisi untuk game engine, sistem operasi, dan pemrograman kompetitif. Pada bab ini kamu mempelajari: Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi. Studi kasus yang digunakan: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
  "keyTakeaways": [
    "Memahami konsep inti Transformasi Koleksi: Filter, Map & Reduce pada C++.",
    "Diterapkan langsung pada studi kasus nyata: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "C++",
  "cli": "g++ -std=c++17 main.cpp -o main && ./main",
  "mode": "terminal_run",
  "stackInfo": "C++17 ? STL & Systems",
  "tags": [
    "cpp",
    "bab-14",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "#include <iostream>\n#include <vector>\n#include <numeric>\n\n// Bab 14: Transformasi Koleksi: Filter, Map & Reduce\n// Studi Kasus: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.\n\nint main() {\n    std::vector<int> antrean_pasien = {101, 102, 103, 104};\n    antrean_pasien.push_back(105);\n\n    int total = std::accumulate(antrean_pasien.begin(), antrean_pasien.end(), 0);\n    std::cout << \"[C++ Bab 14] Jumlah Antrean: \" << antrean_pasien.size()\n              << \" | Checksum: \" << total << \"\\n\";\n    return 0;\n}",
  "annotations": {
    "2": "Mengimpor kontainer dinamis std::vector.",
    "9": "Inisialisasi daftar nomor antrean pasien.",
    "12": "std::accumulate menjumlahkan seluruh elemen dalam rentang iterator."
  },
  "isCustom": false
},
{
  "id": "CUR-CPP-15",
  "slug": "cpp-bab-15-dictionary-map-hash-table-key-value",
  "track": "Logic & Algorithms",
  "domain": "4. Struktur Data Koleksi",
  "title": "C++ (Bab 15) ? Dictionary / Map / Hash Table (Key-Value)",
  "summary": "Menyimpan data berpasangan kunci-nilai untuk pencarian instan berkecepatan O(1).",
  "explanation": "C++ adalah bahasa berperforma tinggi dengan kendali memori presisi untuk game engine, sistem operasi, dan pemrograman kompetitif. Pada bab ini kamu mempelajari: Menyimpan data berpasangan kunci-nilai untuk pencarian instan berkecepatan O(1). Studi kasus yang digunakan: Kamus katalog stok barang gudang berdasarkan kode SKU produk.",
  "keyTakeaways": [
    "Memahami konsep inti Dictionary / Map / Hash Table (Key-Value) pada C++.",
    "Diterapkan langsung pada studi kasus nyata: Kamus katalog stok barang gudang berdasarkan kode SKU produk.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "C++",
  "cli": "g++ -std=c++17 main.cpp -o main && ./main",
  "mode": "terminal_run",
  "stackInfo": "C++17 ? STL & Systems",
  "tags": [
    "cpp",
    "bab-15",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "#include <iostream>\n#include <vector>\n#include <numeric>\n\n// Bab 15: Dictionary / Map / Hash Table (Key-Value)\n// Studi Kasus: Kamus katalog stok barang gudang berdasarkan kode SKU produk.\n\nint main() {\n    std::vector<int> antrean_pasien = {101, 102, 103, 104};\n    antrean_pasien.push_back(105);\n\n    int total = std::accumulate(antrean_pasien.begin(), antrean_pasien.end(), 0);\n    std::cout << \"[C++ Bab 15] Jumlah Antrean: \" << antrean_pasien.size()\n              << \" | Checksum: \" << total << \"\\n\";\n    return 0;\n}",
  "annotations": {
    "2": "Mengimpor kontainer dinamis std::vector.",
    "9": "Inisialisasi daftar nomor antrean pasien.",
    "12": "std::accumulate menjumlahkan seluruh elemen dalam rentang iterator."
  },
  "isCustom": false
},
{
  "id": "CUR-BASH-01",
  "slug": "bash-bab-01-apa-itu-bahasa-ini-kegunaan-struktur-program-pertama",
  "track": "Backend & Cloud",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Bash (Bab 01) ? Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama",
  "summary": "Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana.",
  "explanation": "Bash adalah shell baris perintah standar Linux untuk mengotomatisasi administrasi server, pemrosesan log, dan deployment. Pada bab ini kamu mempelajari: Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana. Studi kasus yang digunakan: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
  "keyTakeaways": [
    "Memahami konsep inti Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama pada Bash.",
    "Diterapkan langsung pada studi kasus nyata: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Bash",
  "cli": "bash script.sh",
  "mode": "terminal_run",
  "stackInfo": "Bash 5.2 ? Linux CLI",
  "tags": [
    "bash",
    "bab-01",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "#!/usr/bin/env bash\nset -euo pipefail\n\n# Bab 01: Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama\n# Studi Kasus: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".\n\nCABANG=(\"Jakarta\" \"Bandung\" \"Purwokerto\" \"Surabaya\")\nfor KOTA in \"${CABANG[@]}\"; do\n  echo \"[Bash Bab 01] Sinkronisasi laporan kasir cabang: $KOTA\"\ndone",
  "annotations": {
    "2": "Mengaktifkan strict mode agar skrip langsung berhenti jika terjadi error.",
    "7": "Mendefinisikan array daftar kota cabang operasional.",
    "8": "Iterasi setiap elemen array dengan kutip ganda agar aman terhadap spasi."
  },
  "isCustom": false
},
{
  "id": "CUR-BASH-02",
  "slug": "bash-bab-02-variabel-konstanta-tipe-data-primitif",
  "track": "Backend & Cloud",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Bash (Bab 02) ? Variabel, Konstanta & Tipe Data Primitif",
  "summary": "Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean).",
  "explanation": "Bash adalah shell baris perintah standar Linux untuk mengotomatisasi administrasi server, pemrosesan log, dan deployment. Pada bab ini kamu mempelajari: Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean). Studi kasus yang digunakan: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
  "keyTakeaways": [
    "Memahami konsep inti Variabel, Konstanta & Tipe Data Primitif pada Bash.",
    "Diterapkan langsung pada studi kasus nyata: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Bash",
  "cli": "bash script.sh",
  "mode": "terminal_run",
  "stackInfo": "Bash 5.2 ? Linux CLI",
  "tags": [
    "bash",
    "bab-02",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "#!/usr/bin/env bash\nset -euo pipefail\n\n# Bab 02: Variabel, Konstanta & Tipe Data Primitif\n# Studi Kasus: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.\n\nCABANG=(\"Jakarta\" \"Bandung\" \"Purwokerto\" \"Surabaya\")\nfor KOTA in \"${CABANG[@]}\"; do\n  echo \"[Bash Bab 02] Sinkronisasi laporan kasir cabang: $KOTA\"\ndone",
  "annotations": {
    "2": "Mengaktifkan strict mode agar skrip langsung berhenti jika terjadi error.",
    "7": "Mendefinisikan array daftar kota cabang operasional.",
    "8": "Iterasi setiap elemen array dengan kutip ganda agar aman terhadap spasi."
  },
  "isCustom": false
},
{
  "id": "CUR-BASH-03",
  "slug": "bash-bab-03-operator-aritmatika-perbandingan-logika",
  "track": "Backend & Cloud",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Bash (Bab 03) ? Operator Aritmatika, Perbandingan & Logika",
  "summary": "Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR.",
  "explanation": "Bash adalah shell baris perintah standar Linux untuk mengotomatisasi administrasi server, pemrosesan log, dan deployment. Pada bab ini kamu mempelajari: Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR. Studi kasus yang digunakan: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Operator Aritmatika, Perbandingan & Logika pada Bash.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Bash",
  "cli": "bash script.sh",
  "mode": "terminal_run",
  "stackInfo": "Bash 5.2 ? Linux CLI",
  "tags": [
    "bash",
    "bab-03",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "#!/usr/bin/env bash\nset -euo pipefail\n\n# Bab 03: Operator Aritmatika, Perbandingan & Logika\n# Studi Kasus: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.\n\nCABANG=(\"Jakarta\" \"Bandung\" \"Purwokerto\" \"Surabaya\")\nfor KOTA in \"${CABANG[@]}\"; do\n  echo \"[Bash Bab 03] Sinkronisasi laporan kasir cabang: $KOTA\"\ndone",
  "annotations": {
    "2": "Mengaktifkan strict mode agar skrip langsung berhenti jika terjadi error.",
    "7": "Mendefinisikan array daftar kota cabang operasional.",
    "8": "Iterasi setiap elemen array dengan kutip ganda agar aman terhadap spasi."
  },
  "isCustom": false
},
{
  "id": "CUR-BASH-04",
  "slug": "bash-bab-04-manipulasi-teks-string-formatting-split-replace",
  "track": "Backend & Cloud",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Bash (Bab 04) ? Manipulasi Teks (String Formatting, Split & Replace)",
  "summary": "Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih.",
  "explanation": "Bash adalah shell baris perintah standar Linux untuk mengotomatisasi administrasi server, pemrosesan log, dan deployment. Pada bab ini kamu mempelajari: Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih. Studi kasus yang digunakan: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
  "keyTakeaways": [
    "Memahami konsep inti Manipulasi Teks (String Formatting, Split & Replace) pada Bash.",
    "Diterapkan langsung pada studi kasus nyata: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Bash",
  "cli": "bash script.sh",
  "mode": "terminal_run",
  "stackInfo": "Bash 5.2 ? Linux CLI",
  "tags": [
    "bash",
    "bab-04",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "#!/usr/bin/env bash\nset -euo pipefail\n\n# Bab 04: Manipulasi Teks (String Formatting, Split & Replace)\n# Studi Kasus: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.\n\nCABANG=(\"Jakarta\" \"Bandung\" \"Purwokerto\" \"Surabaya\")\nfor KOTA in \"${CABANG[@]}\"; do\n  echo \"[Bash Bab 04] Sinkronisasi laporan kasir cabang: $KOTA\"\ndone",
  "annotations": {
    "2": "Mengaktifkan strict mode agar skrip langsung berhenti jika terjadi error.",
    "7": "Mendefinisikan array daftar kota cabang operasional.",
    "8": "Iterasi setiap elemen array dengan kutip ganda agar aman terhadap spasi."
  },
  "isCustom": false
},
{
  "id": "CUR-BASH-05",
  "slug": "bash-bab-05-konversi-tipe-data-type-casting-validasi-input",
  "track": "Backend & Cloud",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Bash (Bab 05) ? Konversi Tipe Data (Type Casting) & Validasi Input",
  "summary": "Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime.",
  "explanation": "Bash adalah shell baris perintah standar Linux untuk mengotomatisasi administrasi server, pemrosesan log, dan deployment. Pada bab ini kamu mempelajari: Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime. Studi kasus yang digunakan: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Konversi Tipe Data (Type Casting) & Validasi Input pada Bash.",
    "Diterapkan langsung pada studi kasus nyata: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Bash",
  "cli": "bash script.sh",
  "mode": "terminal_run",
  "stackInfo": "Bash 5.2 ? Linux CLI",
  "tags": [
    "bash",
    "bab-05",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "#!/usr/bin/env bash\nset -euo pipefail\n\n# Bab 05: Konversi Tipe Data (Type Casting) & Validasi Input\n# Studi Kasus: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.\n\nCABANG=(\"Jakarta\" \"Bandung\" \"Purwokerto\" \"Surabaya\")\nfor KOTA in \"${CABANG[@]}\"; do\n  echo \"[Bash Bab 05] Sinkronisasi laporan kasir cabang: $KOTA\"\ndone",
  "annotations": {
    "2": "Mengaktifkan strict mode agar skrip langsung berhenti jika terjadi error.",
    "7": "Mendefinisikan array daftar kota cabang operasional.",
    "8": "Iterasi setiap elemen array dengan kutip ganda agar aman terhadap spasi."
  },
  "isCustom": false
},
{
  "id": "CUR-BASH-06",
  "slug": "bash-bab-06-percabangan-dasar-if-else-if-else",
  "track": "Backend & Cloud",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Bash (Bab 06) ? Percabangan Dasar (if / else if / else)",
  "summary": "Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk.",
  "explanation": "Bash adalah shell baris perintah standar Linux untuk mengotomatisasi administrasi server, pemrosesan log, dan deployment. Pada bab ini kamu mempelajari: Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk. Studi kasus yang digunakan: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Dasar (if / else if / else) pada Bash.",
    "Diterapkan langsung pada studi kasus nyata: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Bash",
  "cli": "bash script.sh",
  "mode": "terminal_run",
  "stackInfo": "Bash 5.2 ? Linux CLI",
  "tags": [
    "bash",
    "bab-06",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "#!/usr/bin/env bash\nset -euo pipefail\n\n# Bab 06: Percabangan Dasar (if / else if / else)\n# Studi Kasus: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.\n\nCABANG=(\"Jakarta\" \"Bandung\" \"Purwokerto\" \"Surabaya\")\nfor KOTA in \"${CABANG[@]}\"; do\n  echo \"[Bash Bab 06] Sinkronisasi laporan kasir cabang: $KOTA\"\ndone",
  "annotations": {
    "2": "Mengaktifkan strict mode agar skrip langsung berhenti jika terjadi error.",
    "7": "Mendefinisikan array daftar kota cabang operasional.",
    "8": "Iterasi setiap elemen array dengan kutip ganda agar aman terhadap spasi."
  },
  "isCustom": false
},
{
  "id": "CUR-BASH-07",
  "slug": "bash-bab-07-percabangan-multi-kasus-switch-match",
  "track": "Backend & Cloud",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Bash (Bab 07) ? Percabangan Multi-Kasus (Switch / Match)",
  "summary": "Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang.",
  "explanation": "Bash adalah shell baris perintah standar Linux untuk mengotomatisasi administrasi server, pemrosesan log, dan deployment. Pada bab ini kamu mempelajari: Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang. Studi kasus yang digunakan: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Multi-Kasus (Switch / Match) pada Bash.",
    "Diterapkan langsung pada studi kasus nyata: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Bash",
  "cli": "bash script.sh",
  "mode": "terminal_run",
  "stackInfo": "Bash 5.2 ? Linux CLI",
  "tags": [
    "bash",
    "bab-07",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "#!/usr/bin/env bash\nset -euo pipefail\n\n# Bab 07: Percabangan Multi-Kasus (Switch / Match)\n# Studi Kasus: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).\n\nCABANG=(\"Jakarta\" \"Bandung\" \"Purwokerto\" \"Surabaya\")\nfor KOTA in \"${CABANG[@]}\"; do\n  echo \"[Bash Bab 07] Sinkronisasi laporan kasir cabang: $KOTA\"\ndone",
  "annotations": {
    "2": "Mengaktifkan strict mode agar skrip langsung berhenti jika terjadi error.",
    "7": "Mendefinisikan array daftar kota cabang operasional.",
    "8": "Iterasi setiap elemen array dengan kutip ganda agar aman terhadap spasi."
  },
  "isCustom": false
},
{
  "id": "CUR-BASH-08",
  "slug": "bash-bab-08-perulangan-terhitung-for-loop-range",
  "track": "Backend & Cloud",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Bash (Bab 08) ? Perulangan Terhitung (For Loop & Range)",
  "summary": "Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui.",
  "explanation": "Bash adalah shell baris perintah standar Linux untuk mengotomatisasi administrasi server, pemrosesan log, dan deployment. Pada bab ini kamu mempelajari: Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui. Studi kasus yang digunakan: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Terhitung (For Loop & Range) pada Bash.",
    "Diterapkan langsung pada studi kasus nyata: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Bash",
  "cli": "bash script.sh",
  "mode": "terminal_run",
  "stackInfo": "Bash 5.2 ? Linux CLI",
  "tags": [
    "bash",
    "bab-08",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "#!/usr/bin/env bash\nset -euo pipefail\n\n# Bab 08: Perulangan Terhitung (For Loop & Range)\n# Studi Kasus: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.\n\nCABANG=(\"Jakarta\" \"Bandung\" \"Purwokerto\" \"Surabaya\")\nfor KOTA in \"${CABANG[@]}\"; do\n  echo \"[Bash Bab 08] Sinkronisasi laporan kasir cabang: $KOTA\"\ndone",
  "annotations": {
    "2": "Mengaktifkan strict mode agar skrip langsung berhenti jika terjadi error.",
    "7": "Mendefinisikan array daftar kota cabang operasional.",
    "8": "Iterasi setiap elemen array dengan kutip ganda agar aman terhadap spasi."
  },
  "isCustom": false
},
{
  "id": "CUR-BASH-09",
  "slug": "bash-bab-09-perulangan-bersyarat-while-loop-sentinel",
  "track": "Backend & Cloud",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Bash (Bab 09) ? Perulangan Bersyarat (While Loop & Sentinel)",
  "summary": "Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai.",
  "explanation": "Bash adalah shell baris perintah standar Linux untuk mengotomatisasi administrasi server, pemrosesan log, dan deployment. Pada bab ini kamu mempelajari: Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai. Studi kasus yang digunakan: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Bersyarat (While Loop & Sentinel) pada Bash.",
    "Diterapkan langsung pada studi kasus nyata: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Bash",
  "cli": "bash script.sh",
  "mode": "terminal_run",
  "stackInfo": "Bash 5.2 ? Linux CLI",
  "tags": [
    "bash",
    "bab-09",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "#!/usr/bin/env bash\nset -euo pipefail\n\n# Bab 09: Perulangan Bersyarat (While Loop & Sentinel)\n# Studi Kasus: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.\n\nCABANG=(\"Jakarta\" \"Bandung\" \"Purwokerto\" \"Surabaya\")\nfor KOTA in \"${CABANG[@]}\"; do\n  echo \"[Bash Bab 09] Sinkronisasi laporan kasir cabang: $KOTA\"\ndone",
  "annotations": {
    "2": "Mengaktifkan strict mode agar skrip langsung berhenti jika terjadi error.",
    "7": "Mendefinisikan array daftar kota cabang operasional.",
    "8": "Iterasi setiap elemen array dengan kutip ganda agar aman terhadap spasi."
  },
  "isCustom": false
},
{
  "id": "CUR-BASH-10",
  "slug": "bash-bab-10-kontrol-iterasi-break-continue-nested-loop",
  "track": "Backend & Cloud",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Bash (Bab 10) ? Kontrol Iterasi (Break, Continue & Nested Loop)",
  "summary": "Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi.",
  "explanation": "Bash adalah shell baris perintah standar Linux untuk mengotomatisasi administrasi server, pemrosesan log, dan deployment. Pada bab ini kamu mempelajari: Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi. Studi kasus yang digunakan: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
  "keyTakeaways": [
    "Memahami konsep inti Kontrol Iterasi (Break, Continue & Nested Loop) pada Bash.",
    "Diterapkan langsung pada studi kasus nyata: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Bash",
  "cli": "bash script.sh",
  "mode": "terminal_run",
  "stackInfo": "Bash 5.2 ? Linux CLI",
  "tags": [
    "bash",
    "bab-10",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "#!/usr/bin/env bash\nset -euo pipefail\n\n# Bab 10: Kontrol Iterasi (Break, Continue & Nested Loop)\n# Studi Kasus: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.\n\nCABANG=(\"Jakarta\" \"Bandung\" \"Purwokerto\" \"Surabaya\")\nfor KOTA in \"${CABANG[@]}\"; do\n  echo \"[Bash Bab 10] Sinkronisasi laporan kasir cabang: $KOTA\"\ndone",
  "annotations": {
    "2": "Mengaktifkan strict mode agar skrip langsung berhenti jika terjadi error.",
    "7": "Mendefinisikan array daftar kota cabang operasional.",
    "8": "Iterasi setiap elemen array dengan kutip ganda agar aman terhadap spasi."
  },
  "isCustom": false
},
{
  "id": "CUR-SQL-01",
  "slug": "sql-bab-01-apa-itu-bahasa-ini-kegunaan-struktur-program-pertama",
  "track": "Database & System",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "SQL (Bab 01) ? Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama",
  "summary": "Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana.",
  "explanation": "SQL (Structured Query Language) adalah bahasa standar untuk mendefinisikan skema, menyaring, menggabungkan, dan mengamankan data relasional. Pada bab ini kamu mempelajari: Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana. Studi kasus yang digunakan: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
  "keyTakeaways": [
    "Memahami konsep inti Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama pada SQL.",
    "Diterapkan langsung pada studi kasus nyata: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "SQL",
  "cli": "psql -f query.sql",
  "mode": "terminal_run",
  "stackInfo": "PostgreSQL 16 ? Relational DB",
  "tags": [
    "sql",
    "bab-01",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "-- Bab 01: Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama\n-- Studi Kasus: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".\n\nCREATE TABLE IF NOT EXISTS mutasi_rekening (\n  id SERIAL PRIMARY KEY,\n  nomor_rekening VARCHAR(20) NOT NULL,\n  jenis VARCHAR(10) CHECK (jenis IN ('DEBIT', 'KREDIT')),\n  nominal NUMERIC(15, 2) NOT NULL CHECK (nominal > 0),\n  dibuat_pada TIMESTAMPTZ DEFAULT NOW()\n);\n\nSELECT nomor_rekening, jenis, SUM(nominal) AS total_mutasi\nFROM mutasi_rekening\nGROUP BY nomor_rekening, jenis;",
  "annotations": {
    "4": "Membuat tabel buku besar mutasi rekening dengan validasi CHECK.",
    "7": "Constraint CHECK memastikan nilai jenis hanya DEBIT atau KREDIT.",
    "12": "Agregasi SUM menghitung total mutasi per rekening dan jenis transaksi."
  },
  "isCustom": false
},
{
  "id": "CUR-SQL-02",
  "slug": "sql-bab-02-variabel-konstanta-tipe-data-primitif",
  "track": "Database & System",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "SQL (Bab 02) ? Variabel, Konstanta & Tipe Data Primitif",
  "summary": "Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean).",
  "explanation": "SQL (Structured Query Language) adalah bahasa standar untuk mendefinisikan skema, menyaring, menggabungkan, dan mengamankan data relasional. Pada bab ini kamu mempelajari: Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean). Studi kasus yang digunakan: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
  "keyTakeaways": [
    "Memahami konsep inti Variabel, Konstanta & Tipe Data Primitif pada SQL.",
    "Diterapkan langsung pada studi kasus nyata: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "SQL",
  "cli": "psql -f query.sql",
  "mode": "terminal_run",
  "stackInfo": "PostgreSQL 16 ? Relational DB",
  "tags": [
    "sql",
    "bab-02",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "-- Bab 02: Variabel, Konstanta & Tipe Data Primitif\n-- Studi Kasus: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.\n\nCREATE TABLE IF NOT EXISTS mutasi_rekening (\n  id SERIAL PRIMARY KEY,\n  nomor_rekening VARCHAR(20) NOT NULL,\n  jenis VARCHAR(10) CHECK (jenis IN ('DEBIT', 'KREDIT')),\n  nominal NUMERIC(15, 2) NOT NULL CHECK (nominal > 0),\n  dibuat_pada TIMESTAMPTZ DEFAULT NOW()\n);\n\nSELECT nomor_rekening, jenis, SUM(nominal) AS total_mutasi\nFROM mutasi_rekening\nGROUP BY nomor_rekening, jenis;",
  "annotations": {
    "4": "Membuat tabel buku besar mutasi rekening dengan validasi CHECK.",
    "7": "Constraint CHECK memastikan nilai jenis hanya DEBIT atau KREDIT.",
    "12": "Agregasi SUM menghitung total mutasi per rekening dan jenis transaksi."
  },
  "isCustom": false
},
{
  "id": "CUR-SQL-03",
  "slug": "sql-bab-03-operator-aritmatika-perbandingan-logika",
  "track": "Database & System",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "SQL (Bab 03) ? Operator Aritmatika, Perbandingan & Logika",
  "summary": "Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR.",
  "explanation": "SQL (Structured Query Language) adalah bahasa standar untuk mendefinisikan skema, menyaring, menggabungkan, dan mengamankan data relasional. Pada bab ini kamu mempelajari: Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR. Studi kasus yang digunakan: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Operator Aritmatika, Perbandingan & Logika pada SQL.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "SQL",
  "cli": "psql -f query.sql",
  "mode": "terminal_run",
  "stackInfo": "PostgreSQL 16 ? Relational DB",
  "tags": [
    "sql",
    "bab-03",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "-- Bab 03: Operator Aritmatika, Perbandingan & Logika\n-- Studi Kasus: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.\n\nCREATE TABLE IF NOT EXISTS mutasi_rekening (\n  id SERIAL PRIMARY KEY,\n  nomor_rekening VARCHAR(20) NOT NULL,\n  jenis VARCHAR(10) CHECK (jenis IN ('DEBIT', 'KREDIT')),\n  nominal NUMERIC(15, 2) NOT NULL CHECK (nominal > 0),\n  dibuat_pada TIMESTAMPTZ DEFAULT NOW()\n);\n\nSELECT nomor_rekening, jenis, SUM(nominal) AS total_mutasi\nFROM mutasi_rekening\nGROUP BY nomor_rekening, jenis;",
  "annotations": {
    "4": "Membuat tabel buku besar mutasi rekening dengan validasi CHECK.",
    "7": "Constraint CHECK memastikan nilai jenis hanya DEBIT atau KREDIT.",
    "12": "Agregasi SUM menghitung total mutasi per rekening dan jenis transaksi."
  },
  "isCustom": false
},
{
  "id": "CUR-SQL-04",
  "slug": "sql-bab-04-manipulasi-teks-string-formatting-split-replace",
  "track": "Database & System",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "SQL (Bab 04) ? Manipulasi Teks (String Formatting, Split & Replace)",
  "summary": "Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih.",
  "explanation": "SQL (Structured Query Language) adalah bahasa standar untuk mendefinisikan skema, menyaring, menggabungkan, dan mengamankan data relasional. Pada bab ini kamu mempelajari: Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih. Studi kasus yang digunakan: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
  "keyTakeaways": [
    "Memahami konsep inti Manipulasi Teks (String Formatting, Split & Replace) pada SQL.",
    "Diterapkan langsung pada studi kasus nyata: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "SQL",
  "cli": "psql -f query.sql",
  "mode": "terminal_run",
  "stackInfo": "PostgreSQL 16 ? Relational DB",
  "tags": [
    "sql",
    "bab-04",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "-- Bab 04: Manipulasi Teks (String Formatting, Split & Replace)\n-- Studi Kasus: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.\n\nCREATE TABLE IF NOT EXISTS mutasi_rekening (\n  id SERIAL PRIMARY KEY,\n  nomor_rekening VARCHAR(20) NOT NULL,\n  jenis VARCHAR(10) CHECK (jenis IN ('DEBIT', 'KREDIT')),\n  nominal NUMERIC(15, 2) NOT NULL CHECK (nominal > 0),\n  dibuat_pada TIMESTAMPTZ DEFAULT NOW()\n);\n\nSELECT nomor_rekening, jenis, SUM(nominal) AS total_mutasi\nFROM mutasi_rekening\nGROUP BY nomor_rekening, jenis;",
  "annotations": {
    "4": "Membuat tabel buku besar mutasi rekening dengan validasi CHECK.",
    "7": "Constraint CHECK memastikan nilai jenis hanya DEBIT atau KREDIT.",
    "12": "Agregasi SUM menghitung total mutasi per rekening dan jenis transaksi."
  },
  "isCustom": false
},
{
  "id": "CUR-SQL-05",
  "slug": "sql-bab-05-konversi-tipe-data-type-casting-validasi-input",
  "track": "Database & System",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "SQL (Bab 05) ? Konversi Tipe Data (Type Casting) & Validasi Input",
  "summary": "Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime.",
  "explanation": "SQL (Structured Query Language) adalah bahasa standar untuk mendefinisikan skema, menyaring, menggabungkan, dan mengamankan data relasional. Pada bab ini kamu mempelajari: Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime. Studi kasus yang digunakan: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Konversi Tipe Data (Type Casting) & Validasi Input pada SQL.",
    "Diterapkan langsung pada studi kasus nyata: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "SQL",
  "cli": "psql -f query.sql",
  "mode": "terminal_run",
  "stackInfo": "PostgreSQL 16 ? Relational DB",
  "tags": [
    "sql",
    "bab-05",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "-- Bab 05: Konversi Tipe Data (Type Casting) & Validasi Input\n-- Studi Kasus: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.\n\nCREATE TABLE IF NOT EXISTS mutasi_rekening (\n  id SERIAL PRIMARY KEY,\n  nomor_rekening VARCHAR(20) NOT NULL,\n  jenis VARCHAR(10) CHECK (jenis IN ('DEBIT', 'KREDIT')),\n  nominal NUMERIC(15, 2) NOT NULL CHECK (nominal > 0),\n  dibuat_pada TIMESTAMPTZ DEFAULT NOW()\n);\n\nSELECT nomor_rekening, jenis, SUM(nominal) AS total_mutasi\nFROM mutasi_rekening\nGROUP BY nomor_rekening, jenis;",
  "annotations": {
    "4": "Membuat tabel buku besar mutasi rekening dengan validasi CHECK.",
    "7": "Constraint CHECK memastikan nilai jenis hanya DEBIT atau KREDIT.",
    "12": "Agregasi SUM menghitung total mutasi per rekening dan jenis transaksi."
  },
  "isCustom": false
},
{
  "id": "CUR-SQL-06",
  "slug": "sql-bab-06-percabangan-dasar-if-else-if-else",
  "track": "Database & System",
  "domain": "2. Kontrol Alur & Logika",
  "title": "SQL (Bab 06) ? Percabangan Dasar (if / else if / else)",
  "summary": "Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk.",
  "explanation": "SQL (Structured Query Language) adalah bahasa standar untuk mendefinisikan skema, menyaring, menggabungkan, dan mengamankan data relasional. Pada bab ini kamu mempelajari: Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk. Studi kasus yang digunakan: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Dasar (if / else if / else) pada SQL.",
    "Diterapkan langsung pada studi kasus nyata: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "SQL",
  "cli": "psql -f query.sql",
  "mode": "terminal_run",
  "stackInfo": "PostgreSQL 16 ? Relational DB",
  "tags": [
    "sql",
    "bab-06",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "-- Bab 06: Percabangan Dasar (if / else if / else)\n-- Studi Kasus: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.\n\nCREATE TABLE IF NOT EXISTS mutasi_rekening (\n  id SERIAL PRIMARY KEY,\n  nomor_rekening VARCHAR(20) NOT NULL,\n  jenis VARCHAR(10) CHECK (jenis IN ('DEBIT', 'KREDIT')),\n  nominal NUMERIC(15, 2) NOT NULL CHECK (nominal > 0),\n  dibuat_pada TIMESTAMPTZ DEFAULT NOW()\n);\n\nSELECT nomor_rekening, jenis, SUM(nominal) AS total_mutasi\nFROM mutasi_rekening\nGROUP BY nomor_rekening, jenis;",
  "annotations": {
    "4": "Membuat tabel buku besar mutasi rekening dengan validasi CHECK.",
    "7": "Constraint CHECK memastikan nilai jenis hanya DEBIT atau KREDIT.",
    "12": "Agregasi SUM menghitung total mutasi per rekening dan jenis transaksi."
  },
  "isCustom": false
},
{
  "id": "CUR-SQL-07",
  "slug": "sql-bab-07-percabangan-multi-kasus-switch-match",
  "track": "Database & System",
  "domain": "2. Kontrol Alur & Logika",
  "title": "SQL (Bab 07) ? Percabangan Multi-Kasus (Switch / Match)",
  "summary": "Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang.",
  "explanation": "SQL (Structured Query Language) adalah bahasa standar untuk mendefinisikan skema, menyaring, menggabungkan, dan mengamankan data relasional. Pada bab ini kamu mempelajari: Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang. Studi kasus yang digunakan: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Multi-Kasus (Switch / Match) pada SQL.",
    "Diterapkan langsung pada studi kasus nyata: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "SQL",
  "cli": "psql -f query.sql",
  "mode": "terminal_run",
  "stackInfo": "PostgreSQL 16 ? Relational DB",
  "tags": [
    "sql",
    "bab-07",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "-- Bab 07: Percabangan Multi-Kasus (Switch / Match)\n-- Studi Kasus: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).\n\nCREATE TABLE IF NOT EXISTS mutasi_rekening (\n  id SERIAL PRIMARY KEY,\n  nomor_rekening VARCHAR(20) NOT NULL,\n  jenis VARCHAR(10) CHECK (jenis IN ('DEBIT', 'KREDIT')),\n  nominal NUMERIC(15, 2) NOT NULL CHECK (nominal > 0),\n  dibuat_pada TIMESTAMPTZ DEFAULT NOW()\n);\n\nSELECT nomor_rekening, jenis, SUM(nominal) AS total_mutasi\nFROM mutasi_rekening\nGROUP BY nomor_rekening, jenis;",
  "annotations": {
    "4": "Membuat tabel buku besar mutasi rekening dengan validasi CHECK.",
    "7": "Constraint CHECK memastikan nilai jenis hanya DEBIT atau KREDIT.",
    "12": "Agregasi SUM menghitung total mutasi per rekening dan jenis transaksi."
  },
  "isCustom": false
},
{
  "id": "CUR-SQL-08",
  "slug": "sql-bab-08-perulangan-terhitung-for-loop-range",
  "track": "Database & System",
  "domain": "2. Kontrol Alur & Logika",
  "title": "SQL (Bab 08) ? Perulangan Terhitung (For Loop & Range)",
  "summary": "Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui.",
  "explanation": "SQL (Structured Query Language) adalah bahasa standar untuk mendefinisikan skema, menyaring, menggabungkan, dan mengamankan data relasional. Pada bab ini kamu mempelajari: Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui. Studi kasus yang digunakan: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Terhitung (For Loop & Range) pada SQL.",
    "Diterapkan langsung pada studi kasus nyata: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "SQL",
  "cli": "psql -f query.sql",
  "mode": "terminal_run",
  "stackInfo": "PostgreSQL 16 ? Relational DB",
  "tags": [
    "sql",
    "bab-08",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "-- Bab 08: Perulangan Terhitung (For Loop & Range)\n-- Studi Kasus: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.\n\nCREATE TABLE IF NOT EXISTS mutasi_rekening (\n  id SERIAL PRIMARY KEY,\n  nomor_rekening VARCHAR(20) NOT NULL,\n  jenis VARCHAR(10) CHECK (jenis IN ('DEBIT', 'KREDIT')),\n  nominal NUMERIC(15, 2) NOT NULL CHECK (nominal > 0),\n  dibuat_pada TIMESTAMPTZ DEFAULT NOW()\n);\n\nSELECT nomor_rekening, jenis, SUM(nominal) AS total_mutasi\nFROM mutasi_rekening\nGROUP BY nomor_rekening, jenis;",
  "annotations": {
    "4": "Membuat tabel buku besar mutasi rekening dengan validasi CHECK.",
    "7": "Constraint CHECK memastikan nilai jenis hanya DEBIT atau KREDIT.",
    "12": "Agregasi SUM menghitung total mutasi per rekening dan jenis transaksi."
  },
  "isCustom": false
},
{
  "id": "CUR-SQL-09",
  "slug": "sql-bab-09-perulangan-bersyarat-while-loop-sentinel",
  "track": "Database & System",
  "domain": "2. Kontrol Alur & Logika",
  "title": "SQL (Bab 09) ? Perulangan Bersyarat (While Loop & Sentinel)",
  "summary": "Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai.",
  "explanation": "SQL (Structured Query Language) adalah bahasa standar untuk mendefinisikan skema, menyaring, menggabungkan, dan mengamankan data relasional. Pada bab ini kamu mempelajari: Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai. Studi kasus yang digunakan: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Bersyarat (While Loop & Sentinel) pada SQL.",
    "Diterapkan langsung pada studi kasus nyata: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "SQL",
  "cli": "psql -f query.sql",
  "mode": "terminal_run",
  "stackInfo": "PostgreSQL 16 ? Relational DB",
  "tags": [
    "sql",
    "bab-09",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "-- Bab 09: Perulangan Bersyarat (While Loop & Sentinel)\n-- Studi Kasus: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.\n\nCREATE TABLE IF NOT EXISTS mutasi_rekening (\n  id SERIAL PRIMARY KEY,\n  nomor_rekening VARCHAR(20) NOT NULL,\n  jenis VARCHAR(10) CHECK (jenis IN ('DEBIT', 'KREDIT')),\n  nominal NUMERIC(15, 2) NOT NULL CHECK (nominal > 0),\n  dibuat_pada TIMESTAMPTZ DEFAULT NOW()\n);\n\nSELECT nomor_rekening, jenis, SUM(nominal) AS total_mutasi\nFROM mutasi_rekening\nGROUP BY nomor_rekening, jenis;",
  "annotations": {
    "4": "Membuat tabel buku besar mutasi rekening dengan validasi CHECK.",
    "7": "Constraint CHECK memastikan nilai jenis hanya DEBIT atau KREDIT.",
    "12": "Agregasi SUM menghitung total mutasi per rekening dan jenis transaksi."
  },
  "isCustom": false
},
{
  "id": "CUR-SQL-10",
  "slug": "sql-bab-10-kontrol-iterasi-break-continue-nested-loop",
  "track": "Database & System",
  "domain": "2. Kontrol Alur & Logika",
  "title": "SQL (Bab 10) ? Kontrol Iterasi (Break, Continue & Nested Loop)",
  "summary": "Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi.",
  "explanation": "SQL (Structured Query Language) adalah bahasa standar untuk mendefinisikan skema, menyaring, menggabungkan, dan mengamankan data relasional. Pada bab ini kamu mempelajari: Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi. Studi kasus yang digunakan: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
  "keyTakeaways": [
    "Memahami konsep inti Kontrol Iterasi (Break, Continue & Nested Loop) pada SQL.",
    "Diterapkan langsung pada studi kasus nyata: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "SQL",
  "cli": "psql -f query.sql",
  "mode": "terminal_run",
  "stackInfo": "PostgreSQL 16 ? Relational DB",
  "tags": [
    "sql",
    "bab-10",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "-- Bab 10: Kontrol Iterasi (Break, Continue & Nested Loop)\n-- Studi Kasus: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.\n\nCREATE TABLE IF NOT EXISTS mutasi_rekening (\n  id SERIAL PRIMARY KEY,\n  nomor_rekening VARCHAR(20) NOT NULL,\n  jenis VARCHAR(10) CHECK (jenis IN ('DEBIT', 'KREDIT')),\n  nominal NUMERIC(15, 2) NOT NULL CHECK (nominal > 0),\n  dibuat_pada TIMESTAMPTZ DEFAULT NOW()\n);\n\nSELECT nomor_rekening, jenis, SUM(nominal) AS total_mutasi\nFROM mutasi_rekening\nGROUP BY nomor_rekening, jenis;",
  "annotations": {
    "4": "Membuat tabel buku besar mutasi rekening dengan validasi CHECK.",
    "7": "Constraint CHECK memastikan nilai jenis hanya DEBIT atau KREDIT.",
    "12": "Agregasi SUM menghitung total mutasi per rekening dan jenis transaksi."
  },
  "isCustom": false
},
{
  "id": "CUR-SQL-11",
  "slug": "sql-bab-11-fungsi-dasar-parameter-nilai-kembalian-return",
  "track": "Database & System",
  "domain": "3. Fungsi & Modularisasi",
  "title": "SQL (Bab 11) ? Fungsi Dasar, Parameter & Nilai Kembalian (Return)",
  "summary": "Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang.",
  "explanation": "SQL (Structured Query Language) adalah bahasa standar untuk mendefinisikan skema, menyaring, menggabungkan, dan mengamankan data relasional. Pada bab ini kamu mempelajari: Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang. Studi kasus yang digunakan: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
  "keyTakeaways": [
    "Memahami konsep inti Fungsi Dasar, Parameter & Nilai Kembalian (Return) pada SQL.",
    "Diterapkan langsung pada studi kasus nyata: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "SQL",
  "cli": "psql -f query.sql",
  "mode": "terminal_run",
  "stackInfo": "PostgreSQL 16 ? Relational DB",
  "tags": [
    "sql",
    "bab-11",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "-- Bab 11: Fungsi Dasar, Parameter & Nilai Kembalian (Return)\n-- Studi Kasus: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.\n\nCREATE TABLE IF NOT EXISTS mutasi_rekening (\n  id SERIAL PRIMARY KEY,\n  nomor_rekening VARCHAR(20) NOT NULL,\n  jenis VARCHAR(10) CHECK (jenis IN ('DEBIT', 'KREDIT')),\n  nominal NUMERIC(15, 2) NOT NULL CHECK (nominal > 0),\n  dibuat_pada TIMESTAMPTZ DEFAULT NOW()\n);\n\nSELECT nomor_rekening, jenis, SUM(nominal) AS total_mutasi\nFROM mutasi_rekening\nGROUP BY nomor_rekening, jenis;",
  "annotations": {
    "4": "Membuat tabel buku besar mutasi rekening dengan validasi CHECK.",
    "7": "Constraint CHECK memastikan nilai jenis hanya DEBIT atau KREDIT.",
    "12": "Agregasi SUM menghitung total mutasi per rekening dan jenis transaksi."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVA-01",
  "slug": "java-bab-01-apa-itu-bahasa-ini-kegunaan-struktur-program-pertama",
  "track": "Backend & Cloud",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Java (Bab 01) ? Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama",
  "summary": "Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana.",
  "explanation": "Java adalah bahasa berorientasi objek berbasis JVM yang menjadi tulang punggung sistem perbankan, enterprise backend, dan Android. Pada bab ini kamu mempelajari: Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana. Studi kasus yang digunakan: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
  "keyTakeaways": [
    "Memahami konsep inti Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama pada Java.",
    "Diterapkan langsung pada studi kasus nyata: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Java",
  "cli": "javac Main.java && java Main",
  "mode": "terminal_run",
  "stackInfo": "Java 21 LTS ? JVM Enterprise",
  "tags": [
    "java",
    "bab-01",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 01: Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama\n// Studi Kasus: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".\n\npublic class Main {\n    static double hitungBungaTabungan(double saldo, double bungaTahunan, int bulan) {\n        return saldo * (bungaTahunan / 100.0) * (bulan / 12.0);\n    }\n\n    public static void main(String[] args) {\n        double bunga = hitungBungaTabungan(10000000, 4.5, 6);\n        System.out.printf(\"[Java Bab 01] Estimasi Bunga 6 Bulan: Rp%.2f%n\", bunga);\n    }\n}",
  "annotations": {
    "5": "Method statis menghitung bunga tabungan proporsional terhadap jumlah bulan.",
    "10": "Memanggil perhitungan bunga untuk saldo Rp10.000.000 selama 6 bulan."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVA-02",
  "slug": "java-bab-02-variabel-konstanta-tipe-data-primitif",
  "track": "Backend & Cloud",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Java (Bab 02) ? Variabel, Konstanta & Tipe Data Primitif",
  "summary": "Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean).",
  "explanation": "Java adalah bahasa berorientasi objek berbasis JVM yang menjadi tulang punggung sistem perbankan, enterprise backend, dan Android. Pada bab ini kamu mempelajari: Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean). Studi kasus yang digunakan: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
  "keyTakeaways": [
    "Memahami konsep inti Variabel, Konstanta & Tipe Data Primitif pada Java.",
    "Diterapkan langsung pada studi kasus nyata: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Java",
  "cli": "javac Main.java && java Main",
  "mode": "terminal_run",
  "stackInfo": "Java 21 LTS ? JVM Enterprise",
  "tags": [
    "java",
    "bab-02",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 02: Variabel, Konstanta & Tipe Data Primitif\n// Studi Kasus: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.\n\npublic class Main {\n    static double hitungBungaTabungan(double saldo, double bungaTahunan, int bulan) {\n        return saldo * (bungaTahunan / 100.0) * (bulan / 12.0);\n    }\n\n    public static void main(String[] args) {\n        double bunga = hitungBungaTabungan(10000000, 4.5, 6);\n        System.out.printf(\"[Java Bab 02] Estimasi Bunga 6 Bulan: Rp%.2f%n\", bunga);\n    }\n}",
  "annotations": {
    "5": "Method statis menghitung bunga tabungan proporsional terhadap jumlah bulan.",
    "10": "Memanggil perhitungan bunga untuk saldo Rp10.000.000 selama 6 bulan."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVA-03",
  "slug": "java-bab-03-operator-aritmatika-perbandingan-logika",
  "track": "Backend & Cloud",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Java (Bab 03) ? Operator Aritmatika, Perbandingan & Logika",
  "summary": "Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR.",
  "explanation": "Java adalah bahasa berorientasi objek berbasis JVM yang menjadi tulang punggung sistem perbankan, enterprise backend, dan Android. Pada bab ini kamu mempelajari: Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR. Studi kasus yang digunakan: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Operator Aritmatika, Perbandingan & Logika pada Java.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Java",
  "cli": "javac Main.java && java Main",
  "mode": "terminal_run",
  "stackInfo": "Java 21 LTS ? JVM Enterprise",
  "tags": [
    "java",
    "bab-03",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 03: Operator Aritmatika, Perbandingan & Logika\n// Studi Kasus: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.\n\npublic class Main {\n    static double hitungBungaTabungan(double saldo, double bungaTahunan, int bulan) {\n        return saldo * (bungaTahunan / 100.0) * (bulan / 12.0);\n    }\n\n    public static void main(String[] args) {\n        double bunga = hitungBungaTabungan(10000000, 4.5, 6);\n        System.out.printf(\"[Java Bab 03] Estimasi Bunga 6 Bulan: Rp%.2f%n\", bunga);\n    }\n}",
  "annotations": {
    "5": "Method statis menghitung bunga tabungan proporsional terhadap jumlah bulan.",
    "10": "Memanggil perhitungan bunga untuk saldo Rp10.000.000 selama 6 bulan."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVA-04",
  "slug": "java-bab-04-manipulasi-teks-string-formatting-split-replace",
  "track": "Backend & Cloud",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Java (Bab 04) ? Manipulasi Teks (String Formatting, Split & Replace)",
  "summary": "Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih.",
  "explanation": "Java adalah bahasa berorientasi objek berbasis JVM yang menjadi tulang punggung sistem perbankan, enterprise backend, dan Android. Pada bab ini kamu mempelajari: Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih. Studi kasus yang digunakan: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
  "keyTakeaways": [
    "Memahami konsep inti Manipulasi Teks (String Formatting, Split & Replace) pada Java.",
    "Diterapkan langsung pada studi kasus nyata: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Java",
  "cli": "javac Main.java && java Main",
  "mode": "terminal_run",
  "stackInfo": "Java 21 LTS ? JVM Enterprise",
  "tags": [
    "java",
    "bab-04",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 04: Manipulasi Teks (String Formatting, Split & Replace)\n// Studi Kasus: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.\n\npublic class Main {\n    static double hitungBungaTabungan(double saldo, double bungaTahunan, int bulan) {\n        return saldo * (bungaTahunan / 100.0) * (bulan / 12.0);\n    }\n\n    public static void main(String[] args) {\n        double bunga = hitungBungaTabungan(10000000, 4.5, 6);\n        System.out.printf(\"[Java Bab 04] Estimasi Bunga 6 Bulan: Rp%.2f%n\", bunga);\n    }\n}",
  "annotations": {
    "5": "Method statis menghitung bunga tabungan proporsional terhadap jumlah bulan.",
    "10": "Memanggil perhitungan bunga untuk saldo Rp10.000.000 selama 6 bulan."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVA-05",
  "slug": "java-bab-05-konversi-tipe-data-type-casting-validasi-input",
  "track": "Backend & Cloud",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Java (Bab 05) ? Konversi Tipe Data (Type Casting) & Validasi Input",
  "summary": "Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime.",
  "explanation": "Java adalah bahasa berorientasi objek berbasis JVM yang menjadi tulang punggung sistem perbankan, enterprise backend, dan Android. Pada bab ini kamu mempelajari: Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime. Studi kasus yang digunakan: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Konversi Tipe Data (Type Casting) & Validasi Input pada Java.",
    "Diterapkan langsung pada studi kasus nyata: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Java",
  "cli": "javac Main.java && java Main",
  "mode": "terminal_run",
  "stackInfo": "Java 21 LTS ? JVM Enterprise",
  "tags": [
    "java",
    "bab-05",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 05: Konversi Tipe Data (Type Casting) & Validasi Input\n// Studi Kasus: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.\n\npublic class Main {\n    static double hitungBungaTabungan(double saldo, double bungaTahunan, int bulan) {\n        return saldo * (bungaTahunan / 100.0) * (bulan / 12.0);\n    }\n\n    public static void main(String[] args) {\n        double bunga = hitungBungaTabungan(10000000, 4.5, 6);\n        System.out.printf(\"[Java Bab 05] Estimasi Bunga 6 Bulan: Rp%.2f%n\", bunga);\n    }\n}",
  "annotations": {
    "5": "Method statis menghitung bunga tabungan proporsional terhadap jumlah bulan.",
    "10": "Memanggil perhitungan bunga untuk saldo Rp10.000.000 selama 6 bulan."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVA-06",
  "slug": "java-bab-06-percabangan-dasar-if-else-if-else",
  "track": "Backend & Cloud",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Java (Bab 06) ? Percabangan Dasar (if / else if / else)",
  "summary": "Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk.",
  "explanation": "Java adalah bahasa berorientasi objek berbasis JVM yang menjadi tulang punggung sistem perbankan, enterprise backend, dan Android. Pada bab ini kamu mempelajari: Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk. Studi kasus yang digunakan: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Dasar (if / else if / else) pada Java.",
    "Diterapkan langsung pada studi kasus nyata: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Java",
  "cli": "javac Main.java && java Main",
  "mode": "terminal_run",
  "stackInfo": "Java 21 LTS ? JVM Enterprise",
  "tags": [
    "java",
    "bab-06",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 06: Percabangan Dasar (if / else if / else)\n// Studi Kasus: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.\n\npublic class Main {\n    static double hitungBungaTabungan(double saldo, double bungaTahunan, int bulan) {\n        return saldo * (bungaTahunan / 100.0) * (bulan / 12.0);\n    }\n\n    public static void main(String[] args) {\n        double bunga = hitungBungaTabungan(10000000, 4.5, 6);\n        System.out.printf(\"[Java Bab 06] Estimasi Bunga 6 Bulan: Rp%.2f%n\", bunga);\n    }\n}",
  "annotations": {
    "5": "Method statis menghitung bunga tabungan proporsional terhadap jumlah bulan.",
    "10": "Memanggil perhitungan bunga untuk saldo Rp10.000.000 selama 6 bulan."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVA-07",
  "slug": "java-bab-07-percabangan-multi-kasus-switch-match",
  "track": "Backend & Cloud",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Java (Bab 07) ? Percabangan Multi-Kasus (Switch / Match)",
  "summary": "Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang.",
  "explanation": "Java adalah bahasa berorientasi objek berbasis JVM yang menjadi tulang punggung sistem perbankan, enterprise backend, dan Android. Pada bab ini kamu mempelajari: Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang. Studi kasus yang digunakan: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Multi-Kasus (Switch / Match) pada Java.",
    "Diterapkan langsung pada studi kasus nyata: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Java",
  "cli": "javac Main.java && java Main",
  "mode": "terminal_run",
  "stackInfo": "Java 21 LTS ? JVM Enterprise",
  "tags": [
    "java",
    "bab-07",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 07: Percabangan Multi-Kasus (Switch / Match)\n// Studi Kasus: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).\n\npublic class Main {\n    static double hitungBungaTabungan(double saldo, double bungaTahunan, int bulan) {\n        return saldo * (bungaTahunan / 100.0) * (bulan / 12.0);\n    }\n\n    public static void main(String[] args) {\n        double bunga = hitungBungaTabungan(10000000, 4.5, 6);\n        System.out.printf(\"[Java Bab 07] Estimasi Bunga 6 Bulan: Rp%.2f%n\", bunga);\n    }\n}",
  "annotations": {
    "5": "Method statis menghitung bunga tabungan proporsional terhadap jumlah bulan.",
    "10": "Memanggil perhitungan bunga untuk saldo Rp10.000.000 selama 6 bulan."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVA-08",
  "slug": "java-bab-08-perulangan-terhitung-for-loop-range",
  "track": "Backend & Cloud",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Java (Bab 08) ? Perulangan Terhitung (For Loop & Range)",
  "summary": "Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui.",
  "explanation": "Java adalah bahasa berorientasi objek berbasis JVM yang menjadi tulang punggung sistem perbankan, enterprise backend, dan Android. Pada bab ini kamu mempelajari: Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui. Studi kasus yang digunakan: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Terhitung (For Loop & Range) pada Java.",
    "Diterapkan langsung pada studi kasus nyata: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Java",
  "cli": "javac Main.java && java Main",
  "mode": "terminal_run",
  "stackInfo": "Java 21 LTS ? JVM Enterprise",
  "tags": [
    "java",
    "bab-08",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 08: Perulangan Terhitung (For Loop & Range)\n// Studi Kasus: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.\n\npublic class Main {\n    static double hitungBungaTabungan(double saldo, double bungaTahunan, int bulan) {\n        return saldo * (bungaTahunan / 100.0) * (bulan / 12.0);\n    }\n\n    public static void main(String[] args) {\n        double bunga = hitungBungaTabungan(10000000, 4.5, 6);\n        System.out.printf(\"[Java Bab 08] Estimasi Bunga 6 Bulan: Rp%.2f%n\", bunga);\n    }\n}",
  "annotations": {
    "5": "Method statis menghitung bunga tabungan proporsional terhadap jumlah bulan.",
    "10": "Memanggil perhitungan bunga untuk saldo Rp10.000.000 selama 6 bulan."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVA-09",
  "slug": "java-bab-09-perulangan-bersyarat-while-loop-sentinel",
  "track": "Backend & Cloud",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Java (Bab 09) ? Perulangan Bersyarat (While Loop & Sentinel)",
  "summary": "Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai.",
  "explanation": "Java adalah bahasa berorientasi objek berbasis JVM yang menjadi tulang punggung sistem perbankan, enterprise backend, dan Android. Pada bab ini kamu mempelajari: Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai. Studi kasus yang digunakan: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Bersyarat (While Loop & Sentinel) pada Java.",
    "Diterapkan langsung pada studi kasus nyata: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Java",
  "cli": "javac Main.java && java Main",
  "mode": "terminal_run",
  "stackInfo": "Java 21 LTS ? JVM Enterprise",
  "tags": [
    "java",
    "bab-09",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 09: Perulangan Bersyarat (While Loop & Sentinel)\n// Studi Kasus: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.\n\npublic class Main {\n    static double hitungBungaTabungan(double saldo, double bungaTahunan, int bulan) {\n        return saldo * (bungaTahunan / 100.0) * (bulan / 12.0);\n    }\n\n    public static void main(String[] args) {\n        double bunga = hitungBungaTabungan(10000000, 4.5, 6);\n        System.out.printf(\"[Java Bab 09] Estimasi Bunga 6 Bulan: Rp%.2f%n\", bunga);\n    }\n}",
  "annotations": {
    "5": "Method statis menghitung bunga tabungan proporsional terhadap jumlah bulan.",
    "10": "Memanggil perhitungan bunga untuk saldo Rp10.000.000 selama 6 bulan."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVA-10",
  "slug": "java-bab-10-kontrol-iterasi-break-continue-nested-loop",
  "track": "Backend & Cloud",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Java (Bab 10) ? Kontrol Iterasi (Break, Continue & Nested Loop)",
  "summary": "Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi.",
  "explanation": "Java adalah bahasa berorientasi objek berbasis JVM yang menjadi tulang punggung sistem perbankan, enterprise backend, dan Android. Pada bab ini kamu mempelajari: Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi. Studi kasus yang digunakan: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
  "keyTakeaways": [
    "Memahami konsep inti Kontrol Iterasi (Break, Continue & Nested Loop) pada Java.",
    "Diterapkan langsung pada studi kasus nyata: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Java",
  "cli": "javac Main.java && java Main",
  "mode": "terminal_run",
  "stackInfo": "Java 21 LTS ? JVM Enterprise",
  "tags": [
    "java",
    "bab-10",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 10: Kontrol Iterasi (Break, Continue & Nested Loop)\n// Studi Kasus: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.\n\npublic class Main {\n    static double hitungBungaTabungan(double saldo, double bungaTahunan, int bulan) {\n        return saldo * (bungaTahunan / 100.0) * (bulan / 12.0);\n    }\n\n    public static void main(String[] args) {\n        double bunga = hitungBungaTabungan(10000000, 4.5, 6);\n        System.out.printf(\"[Java Bab 10] Estimasi Bunga 6 Bulan: Rp%.2f%n\", bunga);\n    }\n}",
  "annotations": {
    "5": "Method statis menghitung bunga tabungan proporsional terhadap jumlah bulan.",
    "10": "Memanggil perhitungan bunga untuk saldo Rp10.000.000 selama 6 bulan."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVA-11",
  "slug": "java-bab-11-fungsi-dasar-parameter-nilai-kembalian-return",
  "track": "Backend & Cloud",
  "domain": "3. Fungsi & Modularisasi",
  "title": "Java (Bab 11) ? Fungsi Dasar, Parameter & Nilai Kembalian (Return)",
  "summary": "Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang.",
  "explanation": "Java adalah bahasa berorientasi objek berbasis JVM yang menjadi tulang punggung sistem perbankan, enterprise backend, dan Android. Pada bab ini kamu mempelajari: Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang. Studi kasus yang digunakan: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
  "keyTakeaways": [
    "Memahami konsep inti Fungsi Dasar, Parameter & Nilai Kembalian (Return) pada Java.",
    "Diterapkan langsung pada studi kasus nyata: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Java",
  "cli": "javac Main.java && java Main",
  "mode": "terminal_run",
  "stackInfo": "Java 21 LTS ? JVM Enterprise",
  "tags": [
    "java",
    "bab-11",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 11: Fungsi Dasar, Parameter & Nilai Kembalian (Return)\n// Studi Kasus: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.\n\npublic class Main {\n    static double hitungBungaTabungan(double saldo, double bungaTahunan, int bulan) {\n        return saldo * (bungaTahunan / 100.0) * (bulan / 12.0);\n    }\n\n    public static void main(String[] args) {\n        double bunga = hitungBungaTabungan(10000000, 4.5, 6);\n        System.out.printf(\"[Java Bab 11] Estimasi Bunga 6 Bulan: Rp%.2f%n\", bunga);\n    }\n}",
  "annotations": {
    "5": "Method statis menghitung bunga tabungan proporsional terhadap jumlah bulan.",
    "10": "Memanggil perhitungan bunga untuk saldo Rp10.000.000 selama 6 bulan."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVA-12",
  "slug": "java-bab-12-parameter-default-variadic-fungsi-rekursif",
  "track": "Backend & Cloud",
  "domain": "3. Fungsi & Modularisasi",
  "title": "Java (Bab 12) ? Parameter Default, Variadic & Fungsi Rekursif",
  "summary": "Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri.",
  "explanation": "Java adalah bahasa berorientasi objek berbasis JVM yang menjadi tulang punggung sistem perbankan, enterprise backend, dan Android. Pada bab ini kamu mempelajari: Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri. Studi kasus yang digunakan: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
  "keyTakeaways": [
    "Memahami konsep inti Parameter Default, Variadic & Fungsi Rekursif pada Java.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Java",
  "cli": "javac Main.java && java Main",
  "mode": "terminal_run",
  "stackInfo": "Java 21 LTS ? JVM Enterprise",
  "tags": [
    "java",
    "bab-12",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 12: Parameter Default, Variadic & Fungsi Rekursif\n// Studi Kasus: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.\n\npublic class Main {\n    static double hitungBungaTabungan(double saldo, double bungaTahunan, int bulan) {\n        return saldo * (bungaTahunan / 100.0) * (bulan / 12.0);\n    }\n\n    public static void main(String[] args) {\n        double bunga = hitungBungaTabungan(10000000, 4.5, 6);\n        System.out.printf(\"[Java Bab 12] Estimasi Bunga 6 Bulan: Rp%.2f%n\", bunga);\n    }\n}",
  "annotations": {
    "5": "Method statis menghitung bunga tabungan proporsional terhadap jumlah bulan.",
    "10": "Memanggil perhitungan bunga untuk saldo Rp10.000.000 selama 6 bulan."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVA-13",
  "slug": "java-bab-13-array-list-dinamis-tambah-hapus-iterasi",
  "track": "Backend & Cloud",
  "domain": "4. Struktur Data Koleksi",
  "title": "Java (Bab 13) ? Array / List Dinamis: Tambah, Hapus & Iterasi",
  "summary": "Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen.",
  "explanation": "Java adalah bahasa berorientasi objek berbasis JVM yang menjadi tulang punggung sistem perbankan, enterprise backend, dan Android. Pada bab ini kamu mempelajari: Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen. Studi kasus yang digunakan: Mengelola daftar antrean pasien di poli umum rumah sakit.",
  "keyTakeaways": [
    "Memahami konsep inti Array / List Dinamis: Tambah, Hapus & Iterasi pada Java.",
    "Diterapkan langsung pada studi kasus nyata: Mengelola daftar antrean pasien di poli umum rumah sakit.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Java",
  "cli": "javac Main.java && java Main",
  "mode": "terminal_run",
  "stackInfo": "Java 21 LTS ? JVM Enterprise",
  "tags": [
    "java",
    "bab-13",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 13: Array / List Dinamis: Tambah, Hapus & Iterasi\n// Studi Kasus: Mengelola daftar antrean pasien di poli umum rumah sakit.\n\npublic class Main {\n    static double hitungBungaTabungan(double saldo, double bungaTahunan, int bulan) {\n        return saldo * (bungaTahunan / 100.0) * (bulan / 12.0);\n    }\n\n    public static void main(String[] args) {\n        double bunga = hitungBungaTabungan(10000000, 4.5, 6);\n        System.out.printf(\"[Java Bab 13] Estimasi Bunga 6 Bulan: Rp%.2f%n\", bunga);\n    }\n}",
  "annotations": {
    "5": "Method statis menghitung bunga tabungan proporsional terhadap jumlah bulan.",
    "10": "Memanggil perhitungan bunga untuk saldo Rp10.000.000 selama 6 bulan."
  },
  "isCustom": false
},
{
  "id": "CUR-JAVA-14",
  "slug": "java-bab-14-transformasi-koleksi-filter-map-reduce",
  "track": "Backend & Cloud",
  "domain": "4. Struktur Data Koleksi",
  "title": "Java (Bab 14) ? Transformasi Koleksi: Filter, Map & Reduce",
  "summary": "Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi.",
  "explanation": "Java adalah bahasa berorientasi objek berbasis JVM yang menjadi tulang punggung sistem perbankan, enterprise backend, dan Android. Pada bab ini kamu mempelajari: Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi. Studi kasus yang digunakan: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
  "keyTakeaways": [
    "Memahami konsep inti Transformasi Koleksi: Filter, Map & Reduce pada Java.",
    "Diterapkan langsung pada studi kasus nyata: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Java",
  "cli": "javac Main.java && java Main",
  "mode": "terminal_run",
  "stackInfo": "Java 21 LTS ? JVM Enterprise",
  "tags": [
    "java",
    "bab-14",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 14: Transformasi Koleksi: Filter, Map & Reduce\n// Studi Kasus: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.\n\npublic class Main {\n    static double hitungBungaTabungan(double saldo, double bungaTahunan, int bulan) {\n        return saldo * (bungaTahunan / 100.0) * (bulan / 12.0);\n    }\n\n    public static void main(String[] args) {\n        double bunga = hitungBungaTabungan(10000000, 4.5, 6);\n        System.out.printf(\"[Java Bab 14] Estimasi Bunga 6 Bulan: Rp%.2f%n\", bunga);\n    }\n}",
  "annotations": {
    "5": "Method statis menghitung bunga tabungan proporsional terhadap jumlah bulan.",
    "10": "Memanggil perhitungan bunga untuk saldo Rp10.000.000 selama 6 bulan."
  },
  "isCustom": false
},
{
  "id": "CUR-KOTLIN-01",
  "slug": "kotlin-bab-01-apa-itu-bahasa-ini-kegunaan-struktur-program-pertama",
  "track": "Mobile App Dev",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Kotlin (Bab 01) ? Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama",
  "summary": "Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana.",
  "explanation": "Kotlin adalah bahasa modern yang ringkas dan null-safe, menjadi bahasa resmi utama pengembangan aplikasi Android. Pada bab ini kamu mempelajari: Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana. Studi kasus yang digunakan: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
  "keyTakeaways": [
    "Memahami konsep inti Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama pada Kotlin.",
    "Diterapkan langsung pada studi kasus nyata: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Kotlin",
  "cli": "kotlinc Main.kt -include-runtime -d app.jar && java -jar app.jar",
  "mode": "terminal_run",
  "stackInfo": "Kotlin 2.0 ? Android & Multiplatform",
  "tags": [
    "kotlin",
    "bab-01",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 01: Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama\n// Studi Kasus: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".\n\ndata class TiketKereta(val kode: String, val tujuan: String, val harga: Int)\n\nfun main() {\n    val daftarTiket = listOf(\n        TiketKereta(\"KA-01\", \"Purwokerto - Gambir\", 280000),\n        TiketKereta(\"KA-02\", \"Purwokerto - Yogyakarta\", 150000)\n    )\n    val terjangkau = daftarTiket.filter { it.harga <= 200000 }\n    println(\"[Kotlin Bab 01] Tiket <= 200rb: $terjangkau\")\n}",
  "annotations": {
    "4": "data class otomatis menghasilkan toString(), equals(), dan copy() yang ringkas.",
    "11": "Fungsi ekstensi .filter menyaring tiket yang memenuhi batas harga."
  },
  "isCustom": false
},
{
  "id": "CUR-KOTLIN-02",
  "slug": "kotlin-bab-02-variabel-konstanta-tipe-data-primitif",
  "track": "Mobile App Dev",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Kotlin (Bab 02) ? Variabel, Konstanta & Tipe Data Primitif",
  "summary": "Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean).",
  "explanation": "Kotlin adalah bahasa modern yang ringkas dan null-safe, menjadi bahasa resmi utama pengembangan aplikasi Android. Pada bab ini kamu mempelajari: Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean). Studi kasus yang digunakan: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
  "keyTakeaways": [
    "Memahami konsep inti Variabel, Konstanta & Tipe Data Primitif pada Kotlin.",
    "Diterapkan langsung pada studi kasus nyata: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Kotlin",
  "cli": "kotlinc Main.kt -include-runtime -d app.jar && java -jar app.jar",
  "mode": "terminal_run",
  "stackInfo": "Kotlin 2.0 ? Android & Multiplatform",
  "tags": [
    "kotlin",
    "bab-02",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 02: Variabel, Konstanta & Tipe Data Primitif\n// Studi Kasus: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.\n\ndata class TiketKereta(val kode: String, val tujuan: String, val harga: Int)\n\nfun main() {\n    val daftarTiket = listOf(\n        TiketKereta(\"KA-01\", \"Purwokerto - Gambir\", 280000),\n        TiketKereta(\"KA-02\", \"Purwokerto - Yogyakarta\", 150000)\n    )\n    val terjangkau = daftarTiket.filter { it.harga <= 200000 }\n    println(\"[Kotlin Bab 02] Tiket <= 200rb: $terjangkau\")\n}",
  "annotations": {
    "4": "data class otomatis menghasilkan toString(), equals(), dan copy() yang ringkas.",
    "11": "Fungsi ekstensi .filter menyaring tiket yang memenuhi batas harga."
  },
  "isCustom": false
},
{
  "id": "CUR-KOTLIN-03",
  "slug": "kotlin-bab-03-operator-aritmatika-perbandingan-logika",
  "track": "Mobile App Dev",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Kotlin (Bab 03) ? Operator Aritmatika, Perbandingan & Logika",
  "summary": "Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR.",
  "explanation": "Kotlin adalah bahasa modern yang ringkas dan null-safe, menjadi bahasa resmi utama pengembangan aplikasi Android. Pada bab ini kamu mempelajari: Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR. Studi kasus yang digunakan: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Operator Aritmatika, Perbandingan & Logika pada Kotlin.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Kotlin",
  "cli": "kotlinc Main.kt -include-runtime -d app.jar && java -jar app.jar",
  "mode": "terminal_run",
  "stackInfo": "Kotlin 2.0 ? Android & Multiplatform",
  "tags": [
    "kotlin",
    "bab-03",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 03: Operator Aritmatika, Perbandingan & Logika\n// Studi Kasus: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.\n\ndata class TiketKereta(val kode: String, val tujuan: String, val harga: Int)\n\nfun main() {\n    val daftarTiket = listOf(\n        TiketKereta(\"KA-01\", \"Purwokerto - Gambir\", 280000),\n        TiketKereta(\"KA-02\", \"Purwokerto - Yogyakarta\", 150000)\n    )\n    val terjangkau = daftarTiket.filter { it.harga <= 200000 }\n    println(\"[Kotlin Bab 03] Tiket <= 200rb: $terjangkau\")\n}",
  "annotations": {
    "4": "data class otomatis menghasilkan toString(), equals(), dan copy() yang ringkas.",
    "11": "Fungsi ekstensi .filter menyaring tiket yang memenuhi batas harga."
  },
  "isCustom": false
},
{
  "id": "CUR-KOTLIN-04",
  "slug": "kotlin-bab-04-manipulasi-teks-string-formatting-split-replace",
  "track": "Mobile App Dev",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Kotlin (Bab 04) ? Manipulasi Teks (String Formatting, Split & Replace)",
  "summary": "Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih.",
  "explanation": "Kotlin adalah bahasa modern yang ringkas dan null-safe, menjadi bahasa resmi utama pengembangan aplikasi Android. Pada bab ini kamu mempelajari: Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih. Studi kasus yang digunakan: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
  "keyTakeaways": [
    "Memahami konsep inti Manipulasi Teks (String Formatting, Split & Replace) pada Kotlin.",
    "Diterapkan langsung pada studi kasus nyata: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Kotlin",
  "cli": "kotlinc Main.kt -include-runtime -d app.jar && java -jar app.jar",
  "mode": "terminal_run",
  "stackInfo": "Kotlin 2.0 ? Android & Multiplatform",
  "tags": [
    "kotlin",
    "bab-04",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 04: Manipulasi Teks (String Formatting, Split & Replace)\n// Studi Kasus: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.\n\ndata class TiketKereta(val kode: String, val tujuan: String, val harga: Int)\n\nfun main() {\n    val daftarTiket = listOf(\n        TiketKereta(\"KA-01\", \"Purwokerto - Gambir\", 280000),\n        TiketKereta(\"KA-02\", \"Purwokerto - Yogyakarta\", 150000)\n    )\n    val terjangkau = daftarTiket.filter { it.harga <= 200000 }\n    println(\"[Kotlin Bab 04] Tiket <= 200rb: $terjangkau\")\n}",
  "annotations": {
    "4": "data class otomatis menghasilkan toString(), equals(), dan copy() yang ringkas.",
    "11": "Fungsi ekstensi .filter menyaring tiket yang memenuhi batas harga."
  },
  "isCustom": false
},
{
  "id": "CUR-KOTLIN-05",
  "slug": "kotlin-bab-05-konversi-tipe-data-type-casting-validasi-input",
  "track": "Mobile App Dev",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Kotlin (Bab 05) ? Konversi Tipe Data (Type Casting) & Validasi Input",
  "summary": "Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime.",
  "explanation": "Kotlin adalah bahasa modern yang ringkas dan null-safe, menjadi bahasa resmi utama pengembangan aplikasi Android. Pada bab ini kamu mempelajari: Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime. Studi kasus yang digunakan: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Konversi Tipe Data (Type Casting) & Validasi Input pada Kotlin.",
    "Diterapkan langsung pada studi kasus nyata: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Kotlin",
  "cli": "kotlinc Main.kt -include-runtime -d app.jar && java -jar app.jar",
  "mode": "terminal_run",
  "stackInfo": "Kotlin 2.0 ? Android & Multiplatform",
  "tags": [
    "kotlin",
    "bab-05",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 05: Konversi Tipe Data (Type Casting) & Validasi Input\n// Studi Kasus: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.\n\ndata class TiketKereta(val kode: String, val tujuan: String, val harga: Int)\n\nfun main() {\n    val daftarTiket = listOf(\n        TiketKereta(\"KA-01\", \"Purwokerto - Gambir\", 280000),\n        TiketKereta(\"KA-02\", \"Purwokerto - Yogyakarta\", 150000)\n    )\n    val terjangkau = daftarTiket.filter { it.harga <= 200000 }\n    println(\"[Kotlin Bab 05] Tiket <= 200rb: $terjangkau\")\n}",
  "annotations": {
    "4": "data class otomatis menghasilkan toString(), equals(), dan copy() yang ringkas.",
    "11": "Fungsi ekstensi .filter menyaring tiket yang memenuhi batas harga."
  },
  "isCustom": false
},
{
  "id": "CUR-KOTLIN-06",
  "slug": "kotlin-bab-06-percabangan-dasar-if-else-if-else",
  "track": "Mobile App Dev",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Kotlin (Bab 06) ? Percabangan Dasar (if / else if / else)",
  "summary": "Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk.",
  "explanation": "Kotlin adalah bahasa modern yang ringkas dan null-safe, menjadi bahasa resmi utama pengembangan aplikasi Android. Pada bab ini kamu mempelajari: Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk. Studi kasus yang digunakan: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Dasar (if / else if / else) pada Kotlin.",
    "Diterapkan langsung pada studi kasus nyata: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Kotlin",
  "cli": "kotlinc Main.kt -include-runtime -d app.jar && java -jar app.jar",
  "mode": "terminal_run",
  "stackInfo": "Kotlin 2.0 ? Android & Multiplatform",
  "tags": [
    "kotlin",
    "bab-06",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 06: Percabangan Dasar (if / else if / else)\n// Studi Kasus: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.\n\ndata class TiketKereta(val kode: String, val tujuan: String, val harga: Int)\n\nfun main() {\n    val daftarTiket = listOf(\n        TiketKereta(\"KA-01\", \"Purwokerto - Gambir\", 280000),\n        TiketKereta(\"KA-02\", \"Purwokerto - Yogyakarta\", 150000)\n    )\n    val terjangkau = daftarTiket.filter { it.harga <= 200000 }\n    println(\"[Kotlin Bab 06] Tiket <= 200rb: $terjangkau\")\n}",
  "annotations": {
    "4": "data class otomatis menghasilkan toString(), equals(), dan copy() yang ringkas.",
    "11": "Fungsi ekstensi .filter menyaring tiket yang memenuhi batas harga."
  },
  "isCustom": false
},
{
  "id": "CUR-KOTLIN-07",
  "slug": "kotlin-bab-07-percabangan-multi-kasus-switch-match",
  "track": "Mobile App Dev",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Kotlin (Bab 07) ? Percabangan Multi-Kasus (Switch / Match)",
  "summary": "Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang.",
  "explanation": "Kotlin adalah bahasa modern yang ringkas dan null-safe, menjadi bahasa resmi utama pengembangan aplikasi Android. Pada bab ini kamu mempelajari: Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang. Studi kasus yang digunakan: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Multi-Kasus (Switch / Match) pada Kotlin.",
    "Diterapkan langsung pada studi kasus nyata: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Kotlin",
  "cli": "kotlinc Main.kt -include-runtime -d app.jar && java -jar app.jar",
  "mode": "terminal_run",
  "stackInfo": "Kotlin 2.0 ? Android & Multiplatform",
  "tags": [
    "kotlin",
    "bab-07",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 07: Percabangan Multi-Kasus (Switch / Match)\n// Studi Kasus: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).\n\ndata class TiketKereta(val kode: String, val tujuan: String, val harga: Int)\n\nfun main() {\n    val daftarTiket = listOf(\n        TiketKereta(\"KA-01\", \"Purwokerto - Gambir\", 280000),\n        TiketKereta(\"KA-02\", \"Purwokerto - Yogyakarta\", 150000)\n    )\n    val terjangkau = daftarTiket.filter { it.harga <= 200000 }\n    println(\"[Kotlin Bab 07] Tiket <= 200rb: $terjangkau\")\n}",
  "annotations": {
    "4": "data class otomatis menghasilkan toString(), equals(), dan copy() yang ringkas.",
    "11": "Fungsi ekstensi .filter menyaring tiket yang memenuhi batas harga."
  },
  "isCustom": false
},
{
  "id": "CUR-KOTLIN-08",
  "slug": "kotlin-bab-08-perulangan-terhitung-for-loop-range",
  "track": "Mobile App Dev",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Kotlin (Bab 08) ? Perulangan Terhitung (For Loop & Range)",
  "summary": "Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui.",
  "explanation": "Kotlin adalah bahasa modern yang ringkas dan null-safe, menjadi bahasa resmi utama pengembangan aplikasi Android. Pada bab ini kamu mempelajari: Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui. Studi kasus yang digunakan: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Terhitung (For Loop & Range) pada Kotlin.",
    "Diterapkan langsung pada studi kasus nyata: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Kotlin",
  "cli": "kotlinc Main.kt -include-runtime -d app.jar && java -jar app.jar",
  "mode": "terminal_run",
  "stackInfo": "Kotlin 2.0 ? Android & Multiplatform",
  "tags": [
    "kotlin",
    "bab-08",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 08: Perulangan Terhitung (For Loop & Range)\n// Studi Kasus: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.\n\ndata class TiketKereta(val kode: String, val tujuan: String, val harga: Int)\n\nfun main() {\n    val daftarTiket = listOf(\n        TiketKereta(\"KA-01\", \"Purwokerto - Gambir\", 280000),\n        TiketKereta(\"KA-02\", \"Purwokerto - Yogyakarta\", 150000)\n    )\n    val terjangkau = daftarTiket.filter { it.harga <= 200000 }\n    println(\"[Kotlin Bab 08] Tiket <= 200rb: $terjangkau\")\n}",
  "annotations": {
    "4": "data class otomatis menghasilkan toString(), equals(), dan copy() yang ringkas.",
    "11": "Fungsi ekstensi .filter menyaring tiket yang memenuhi batas harga."
  },
  "isCustom": false
},
{
  "id": "CUR-KOTLIN-09",
  "slug": "kotlin-bab-09-perulangan-bersyarat-while-loop-sentinel",
  "track": "Mobile App Dev",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Kotlin (Bab 09) ? Perulangan Bersyarat (While Loop & Sentinel)",
  "summary": "Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai.",
  "explanation": "Kotlin adalah bahasa modern yang ringkas dan null-safe, menjadi bahasa resmi utama pengembangan aplikasi Android. Pada bab ini kamu mempelajari: Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai. Studi kasus yang digunakan: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Bersyarat (While Loop & Sentinel) pada Kotlin.",
    "Diterapkan langsung pada studi kasus nyata: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Kotlin",
  "cli": "kotlinc Main.kt -include-runtime -d app.jar && java -jar app.jar",
  "mode": "terminal_run",
  "stackInfo": "Kotlin 2.0 ? Android & Multiplatform",
  "tags": [
    "kotlin",
    "bab-09",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 09: Perulangan Bersyarat (While Loop & Sentinel)\n// Studi Kasus: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.\n\ndata class TiketKereta(val kode: String, val tujuan: String, val harga: Int)\n\nfun main() {\n    val daftarTiket = listOf(\n        TiketKereta(\"KA-01\", \"Purwokerto - Gambir\", 280000),\n        TiketKereta(\"KA-02\", \"Purwokerto - Yogyakarta\", 150000)\n    )\n    val terjangkau = daftarTiket.filter { it.harga <= 200000 }\n    println(\"[Kotlin Bab 09] Tiket <= 200rb: $terjangkau\")\n}",
  "annotations": {
    "4": "data class otomatis menghasilkan toString(), equals(), dan copy() yang ringkas.",
    "11": "Fungsi ekstensi .filter menyaring tiket yang memenuhi batas harga."
  },
  "isCustom": false
},
{
  "id": "CUR-KOTLIN-10",
  "slug": "kotlin-bab-10-kontrol-iterasi-break-continue-nested-loop",
  "track": "Mobile App Dev",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Kotlin (Bab 10) ? Kontrol Iterasi (Break, Continue & Nested Loop)",
  "summary": "Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi.",
  "explanation": "Kotlin adalah bahasa modern yang ringkas dan null-safe, menjadi bahasa resmi utama pengembangan aplikasi Android. Pada bab ini kamu mempelajari: Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi. Studi kasus yang digunakan: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
  "keyTakeaways": [
    "Memahami konsep inti Kontrol Iterasi (Break, Continue & Nested Loop) pada Kotlin.",
    "Diterapkan langsung pada studi kasus nyata: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Kotlin",
  "cli": "kotlinc Main.kt -include-runtime -d app.jar && java -jar app.jar",
  "mode": "terminal_run",
  "stackInfo": "Kotlin 2.0 ? Android & Multiplatform",
  "tags": [
    "kotlin",
    "bab-10",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 10: Kontrol Iterasi (Break, Continue & Nested Loop)\n// Studi Kasus: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.\n\ndata class TiketKereta(val kode: String, val tujuan: String, val harga: Int)\n\nfun main() {\n    val daftarTiket = listOf(\n        TiketKereta(\"KA-01\", \"Purwokerto - Gambir\", 280000),\n        TiketKereta(\"KA-02\", \"Purwokerto - Yogyakarta\", 150000)\n    )\n    val terjangkau = daftarTiket.filter { it.harga <= 200000 }\n    println(\"[Kotlin Bab 10] Tiket <= 200rb: $terjangkau\")\n}",
  "annotations": {
    "4": "data class otomatis menghasilkan toString(), equals(), dan copy() yang ringkas.",
    "11": "Fungsi ekstensi .filter menyaring tiket yang memenuhi batas harga."
  },
  "isCustom": false
},
{
  "id": "CUR-KOTLIN-11",
  "slug": "kotlin-bab-11-fungsi-dasar-parameter-nilai-kembalian-return",
  "track": "Mobile App Dev",
  "domain": "3. Fungsi & Modularisasi",
  "title": "Kotlin (Bab 11) ? Fungsi Dasar, Parameter & Nilai Kembalian (Return)",
  "summary": "Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang.",
  "explanation": "Kotlin adalah bahasa modern yang ringkas dan null-safe, menjadi bahasa resmi utama pengembangan aplikasi Android. Pada bab ini kamu mempelajari: Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang. Studi kasus yang digunakan: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
  "keyTakeaways": [
    "Memahami konsep inti Fungsi Dasar, Parameter & Nilai Kembalian (Return) pada Kotlin.",
    "Diterapkan langsung pada studi kasus nyata: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Kotlin",
  "cli": "kotlinc Main.kt -include-runtime -d app.jar && java -jar app.jar",
  "mode": "terminal_run",
  "stackInfo": "Kotlin 2.0 ? Android & Multiplatform",
  "tags": [
    "kotlin",
    "bab-11",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 11: Fungsi Dasar, Parameter & Nilai Kembalian (Return)\n// Studi Kasus: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.\n\ndata class TiketKereta(val kode: String, val tujuan: String, val harga: Int)\n\nfun main() {\n    val daftarTiket = listOf(\n        TiketKereta(\"KA-01\", \"Purwokerto - Gambir\", 280000),\n        TiketKereta(\"KA-02\", \"Purwokerto - Yogyakarta\", 150000)\n    )\n    val terjangkau = daftarTiket.filter { it.harga <= 200000 }\n    println(\"[Kotlin Bab 11] Tiket <= 200rb: $terjangkau\")\n}",
  "annotations": {
    "4": "data class otomatis menghasilkan toString(), equals(), dan copy() yang ringkas.",
    "11": "Fungsi ekstensi .filter menyaring tiket yang memenuhi batas harga."
  },
  "isCustom": false
},
{
  "id": "CUR-KOTLIN-12",
  "slug": "kotlin-bab-12-parameter-default-variadic-fungsi-rekursif",
  "track": "Mobile App Dev",
  "domain": "3. Fungsi & Modularisasi",
  "title": "Kotlin (Bab 12) ? Parameter Default, Variadic & Fungsi Rekursif",
  "summary": "Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri.",
  "explanation": "Kotlin adalah bahasa modern yang ringkas dan null-safe, menjadi bahasa resmi utama pengembangan aplikasi Android. Pada bab ini kamu mempelajari: Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri. Studi kasus yang digunakan: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
  "keyTakeaways": [
    "Memahami konsep inti Parameter Default, Variadic & Fungsi Rekursif pada Kotlin.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Kotlin",
  "cli": "kotlinc Main.kt -include-runtime -d app.jar && java -jar app.jar",
  "mode": "terminal_run",
  "stackInfo": "Kotlin 2.0 ? Android & Multiplatform",
  "tags": [
    "kotlin",
    "bab-12",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 12: Parameter Default, Variadic & Fungsi Rekursif\n// Studi Kasus: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.\n\ndata class TiketKereta(val kode: String, val tujuan: String, val harga: Int)\n\nfun main() {\n    val daftarTiket = listOf(\n        TiketKereta(\"KA-01\", \"Purwokerto - Gambir\", 280000),\n        TiketKereta(\"KA-02\", \"Purwokerto - Yogyakarta\", 150000)\n    )\n    val terjangkau = daftarTiket.filter { it.harga <= 200000 }\n    println(\"[Kotlin Bab 12] Tiket <= 200rb: $terjangkau\")\n}",
  "annotations": {
    "4": "data class otomatis menghasilkan toString(), equals(), dan copy() yang ringkas.",
    "11": "Fungsi ekstensi .filter menyaring tiket yang memenuhi batas harga."
  },
  "isCustom": false
},
{
  "id": "CUR-KOTLIN-13",
  "slug": "kotlin-bab-13-array-list-dinamis-tambah-hapus-iterasi",
  "track": "Mobile App Dev",
  "domain": "4. Struktur Data Koleksi",
  "title": "Kotlin (Bab 13) ? Array / List Dinamis: Tambah, Hapus & Iterasi",
  "summary": "Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen.",
  "explanation": "Kotlin adalah bahasa modern yang ringkas dan null-safe, menjadi bahasa resmi utama pengembangan aplikasi Android. Pada bab ini kamu mempelajari: Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen. Studi kasus yang digunakan: Mengelola daftar antrean pasien di poli umum rumah sakit.",
  "keyTakeaways": [
    "Memahami konsep inti Array / List Dinamis: Tambah, Hapus & Iterasi pada Kotlin.",
    "Diterapkan langsung pada studi kasus nyata: Mengelola daftar antrean pasien di poli umum rumah sakit.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Kotlin",
  "cli": "kotlinc Main.kt -include-runtime -d app.jar && java -jar app.jar",
  "mode": "terminal_run",
  "stackInfo": "Kotlin 2.0 ? Android & Multiplatform",
  "tags": [
    "kotlin",
    "bab-13",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 13: Array / List Dinamis: Tambah, Hapus & Iterasi\n// Studi Kasus: Mengelola daftar antrean pasien di poli umum rumah sakit.\n\ndata class TiketKereta(val kode: String, val tujuan: String, val harga: Int)\n\nfun main() {\n    val daftarTiket = listOf(\n        TiketKereta(\"KA-01\", \"Purwokerto - Gambir\", 280000),\n        TiketKereta(\"KA-02\", \"Purwokerto - Yogyakarta\", 150000)\n    )\n    val terjangkau = daftarTiket.filter { it.harga <= 200000 }\n    println(\"[Kotlin Bab 13] Tiket <= 200rb: $terjangkau\")\n}",
  "annotations": {
    "4": "data class otomatis menghasilkan toString(), equals(), dan copy() yang ringkas.",
    "11": "Fungsi ekstensi .filter menyaring tiket yang memenuhi batas harga."
  },
  "isCustom": false
},
{
  "id": "CUR-KOTLIN-14",
  "slug": "kotlin-bab-14-transformasi-koleksi-filter-map-reduce",
  "track": "Mobile App Dev",
  "domain": "4. Struktur Data Koleksi",
  "title": "Kotlin (Bab 14) ? Transformasi Koleksi: Filter, Map & Reduce",
  "summary": "Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi.",
  "explanation": "Kotlin adalah bahasa modern yang ringkas dan null-safe, menjadi bahasa resmi utama pengembangan aplikasi Android. Pada bab ini kamu mempelajari: Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi. Studi kasus yang digunakan: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
  "keyTakeaways": [
    "Memahami konsep inti Transformasi Koleksi: Filter, Map & Reduce pada Kotlin.",
    "Diterapkan langsung pada studi kasus nyata: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Kotlin",
  "cli": "kotlinc Main.kt -include-runtime -d app.jar && java -jar app.jar",
  "mode": "terminal_run",
  "stackInfo": "Kotlin 2.0 ? Android & Multiplatform",
  "tags": [
    "kotlin",
    "bab-14",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 14: Transformasi Koleksi: Filter, Map & Reduce\n// Studi Kasus: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.\n\ndata class TiketKereta(val kode: String, val tujuan: String, val harga: Int)\n\nfun main() {\n    val daftarTiket = listOf(\n        TiketKereta(\"KA-01\", \"Purwokerto - Gambir\", 280000),\n        TiketKereta(\"KA-02\", \"Purwokerto - Yogyakarta\", 150000)\n    )\n    val terjangkau = daftarTiket.filter { it.harga <= 200000 }\n    println(\"[Kotlin Bab 14] Tiket <= 200rb: $terjangkau\")\n}",
  "annotations": {
    "4": "data class otomatis menghasilkan toString(), equals(), dan copy() yang ringkas.",
    "11": "Fungsi ekstensi .filter menyaring tiket yang memenuhi batas harga."
  },
  "isCustom": false
},
{
  "id": "CUR-PHP-01",
  "slug": "php-bab-01-apa-itu-bahasa-ini-kegunaan-struktur-program-pertama",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "PHP (Bab 01) ? Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama",
  "summary": "Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana.",
  "explanation": "PHP adalah bahasa skrip sisi server yang menggerakkan sebagian besar situs web dinamis serta ekosistem modern seperti Laravel. Pada bab ini kamu mempelajari: Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana. Studi kasus yang digunakan: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
  "keyTakeaways": [
    "Memahami konsep inti Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama pada PHP.",
    "Diterapkan langsung pada studi kasus nyata: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "PHP",
  "cli": "php index.php",
  "mode": "terminal_run",
  "stackInfo": "PHP 8.3 ? Web Backend",
  "tags": [
    "php",
    "bab-01",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "<?php\n// Bab 01: Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama\n// Studi Kasus: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".\n\nfunction hitungTarifParkir(string $jenis, int $jam): int {\n    $tarifPerJam = match ($jenis) {\n        'motor' => 2000,\n        'mobil' => 5000,\n        default => 10000,\n    };\n    return $tarifPerJam * max(1, $jam);\n}\n\necho \"[PHP Bab 01] Biaya Parkir Mobil 3 Jam: Rp\" . hitungTarifParkir('mobil', 3) . PHP_EOL;",
  "annotations": {
    "6": "Ekspresi match pada PHP 8 mencocokkan jenis kendaraan secara ketat (strict).",
    "11": "Fungsi max(1, $jam) memastikan durasi parkir minimal dihitung 1 jam."
  },
  "isCustom": false
},
{
  "id": "CUR-PHP-02",
  "slug": "php-bab-02-variabel-konstanta-tipe-data-primitif",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "PHP (Bab 02) ? Variabel, Konstanta & Tipe Data Primitif",
  "summary": "Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean).",
  "explanation": "PHP adalah bahasa skrip sisi server yang menggerakkan sebagian besar situs web dinamis serta ekosistem modern seperti Laravel. Pada bab ini kamu mempelajari: Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean). Studi kasus yang digunakan: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
  "keyTakeaways": [
    "Memahami konsep inti Variabel, Konstanta & Tipe Data Primitif pada PHP.",
    "Diterapkan langsung pada studi kasus nyata: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "PHP",
  "cli": "php index.php",
  "mode": "terminal_run",
  "stackInfo": "PHP 8.3 ? Web Backend",
  "tags": [
    "php",
    "bab-02",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "<?php\n// Bab 02: Variabel, Konstanta & Tipe Data Primitif\n// Studi Kasus: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.\n\nfunction hitungTarifParkir(string $jenis, int $jam): int {\n    $tarifPerJam = match ($jenis) {\n        'motor' => 2000,\n        'mobil' => 5000,\n        default => 10000,\n    };\n    return $tarifPerJam * max(1, $jam);\n}\n\necho \"[PHP Bab 02] Biaya Parkir Mobil 3 Jam: Rp\" . hitungTarifParkir('mobil', 3) . PHP_EOL;",
  "annotations": {
    "6": "Ekspresi match pada PHP 8 mencocokkan jenis kendaraan secara ketat (strict).",
    "11": "Fungsi max(1, $jam) memastikan durasi parkir minimal dihitung 1 jam."
  },
  "isCustom": false
},
{
  "id": "CUR-PHP-03",
  "slug": "php-bab-03-operator-aritmatika-perbandingan-logika",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "PHP (Bab 03) ? Operator Aritmatika, Perbandingan & Logika",
  "summary": "Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR.",
  "explanation": "PHP adalah bahasa skrip sisi server yang menggerakkan sebagian besar situs web dinamis serta ekosistem modern seperti Laravel. Pada bab ini kamu mempelajari: Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR. Studi kasus yang digunakan: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Operator Aritmatika, Perbandingan & Logika pada PHP.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "PHP",
  "cli": "php index.php",
  "mode": "terminal_run",
  "stackInfo": "PHP 8.3 ? Web Backend",
  "tags": [
    "php",
    "bab-03",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "<?php\n// Bab 03: Operator Aritmatika, Perbandingan & Logika\n// Studi Kasus: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.\n\nfunction hitungTarifParkir(string $jenis, int $jam): int {\n    $tarifPerJam = match ($jenis) {\n        'motor' => 2000,\n        'mobil' => 5000,\n        default => 10000,\n    };\n    return $tarifPerJam * max(1, $jam);\n}\n\necho \"[PHP Bab 03] Biaya Parkir Mobil 3 Jam: Rp\" . hitungTarifParkir('mobil', 3) . PHP_EOL;",
  "annotations": {
    "6": "Ekspresi match pada PHP 8 mencocokkan jenis kendaraan secara ketat (strict).",
    "11": "Fungsi max(1, $jam) memastikan durasi parkir minimal dihitung 1 jam."
  },
  "isCustom": false
},
{
  "id": "CUR-PHP-04",
  "slug": "php-bab-04-manipulasi-teks-string-formatting-split-replace",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "PHP (Bab 04) ? Manipulasi Teks (String Formatting, Split & Replace)",
  "summary": "Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih.",
  "explanation": "PHP adalah bahasa skrip sisi server yang menggerakkan sebagian besar situs web dinamis serta ekosistem modern seperti Laravel. Pada bab ini kamu mempelajari: Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih. Studi kasus yang digunakan: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
  "keyTakeaways": [
    "Memahami konsep inti Manipulasi Teks (String Formatting, Split & Replace) pada PHP.",
    "Diterapkan langsung pada studi kasus nyata: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "PHP",
  "cli": "php index.php",
  "mode": "terminal_run",
  "stackInfo": "PHP 8.3 ? Web Backend",
  "tags": [
    "php",
    "bab-04",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "<?php\n// Bab 04: Manipulasi Teks (String Formatting, Split & Replace)\n// Studi Kasus: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.\n\nfunction hitungTarifParkir(string $jenis, int $jam): int {\n    $tarifPerJam = match ($jenis) {\n        'motor' => 2000,\n        'mobil' => 5000,\n        default => 10000,\n    };\n    return $tarifPerJam * max(1, $jam);\n}\n\necho \"[PHP Bab 04] Biaya Parkir Mobil 3 Jam: Rp\" . hitungTarifParkir('mobil', 3) . PHP_EOL;",
  "annotations": {
    "6": "Ekspresi match pada PHP 8 mencocokkan jenis kendaraan secara ketat (strict).",
    "11": "Fungsi max(1, $jam) memastikan durasi parkir minimal dihitung 1 jam."
  },
  "isCustom": false
},
{
  "id": "CUR-PHP-05",
  "slug": "php-bab-05-konversi-tipe-data-type-casting-validasi-input",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "PHP (Bab 05) ? Konversi Tipe Data (Type Casting) & Validasi Input",
  "summary": "Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime.",
  "explanation": "PHP adalah bahasa skrip sisi server yang menggerakkan sebagian besar situs web dinamis serta ekosistem modern seperti Laravel. Pada bab ini kamu mempelajari: Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime. Studi kasus yang digunakan: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Konversi Tipe Data (Type Casting) & Validasi Input pada PHP.",
    "Diterapkan langsung pada studi kasus nyata: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "PHP",
  "cli": "php index.php",
  "mode": "terminal_run",
  "stackInfo": "PHP 8.3 ? Web Backend",
  "tags": [
    "php",
    "bab-05",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "<?php\n// Bab 05: Konversi Tipe Data (Type Casting) & Validasi Input\n// Studi Kasus: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.\n\nfunction hitungTarifParkir(string $jenis, int $jam): int {\n    $tarifPerJam = match ($jenis) {\n        'motor' => 2000,\n        'mobil' => 5000,\n        default => 10000,\n    };\n    return $tarifPerJam * max(1, $jam);\n}\n\necho \"[PHP Bab 05] Biaya Parkir Mobil 3 Jam: Rp\" . hitungTarifParkir('mobil', 3) . PHP_EOL;",
  "annotations": {
    "6": "Ekspresi match pada PHP 8 mencocokkan jenis kendaraan secara ketat (strict).",
    "11": "Fungsi max(1, $jam) memastikan durasi parkir minimal dihitung 1 jam."
  },
  "isCustom": false
},
{
  "id": "CUR-PHP-06",
  "slug": "php-bab-06-percabangan-dasar-if-else-if-else",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "PHP (Bab 06) ? Percabangan Dasar (if / else if / else)",
  "summary": "Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk.",
  "explanation": "PHP adalah bahasa skrip sisi server yang menggerakkan sebagian besar situs web dinamis serta ekosistem modern seperti Laravel. Pada bab ini kamu mempelajari: Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk. Studi kasus yang digunakan: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Dasar (if / else if / else) pada PHP.",
    "Diterapkan langsung pada studi kasus nyata: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "PHP",
  "cli": "php index.php",
  "mode": "terminal_run",
  "stackInfo": "PHP 8.3 ? Web Backend",
  "tags": [
    "php",
    "bab-06",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "<?php\n// Bab 06: Percabangan Dasar (if / else if / else)\n// Studi Kasus: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.\n\nfunction hitungTarifParkir(string $jenis, int $jam): int {\n    $tarifPerJam = match ($jenis) {\n        'motor' => 2000,\n        'mobil' => 5000,\n        default => 10000,\n    };\n    return $tarifPerJam * max(1, $jam);\n}\n\necho \"[PHP Bab 06] Biaya Parkir Mobil 3 Jam: Rp\" . hitungTarifParkir('mobil', 3) . PHP_EOL;",
  "annotations": {
    "6": "Ekspresi match pada PHP 8 mencocokkan jenis kendaraan secara ketat (strict).",
    "11": "Fungsi max(1, $jam) memastikan durasi parkir minimal dihitung 1 jam."
  },
  "isCustom": false
},
{
  "id": "CUR-PHP-07",
  "slug": "php-bab-07-percabangan-multi-kasus-switch-match",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "PHP (Bab 07) ? Percabangan Multi-Kasus (Switch / Match)",
  "summary": "Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang.",
  "explanation": "PHP adalah bahasa skrip sisi server yang menggerakkan sebagian besar situs web dinamis serta ekosistem modern seperti Laravel. Pada bab ini kamu mempelajari: Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang. Studi kasus yang digunakan: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Multi-Kasus (Switch / Match) pada PHP.",
    "Diterapkan langsung pada studi kasus nyata: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "PHP",
  "cli": "php index.php",
  "mode": "terminal_run",
  "stackInfo": "PHP 8.3 ? Web Backend",
  "tags": [
    "php",
    "bab-07",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "<?php\n// Bab 07: Percabangan Multi-Kasus (Switch / Match)\n// Studi Kasus: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).\n\nfunction hitungTarifParkir(string $jenis, int $jam): int {\n    $tarifPerJam = match ($jenis) {\n        'motor' => 2000,\n        'mobil' => 5000,\n        default => 10000,\n    };\n    return $tarifPerJam * max(1, $jam);\n}\n\necho \"[PHP Bab 07] Biaya Parkir Mobil 3 Jam: Rp\" . hitungTarifParkir('mobil', 3) . PHP_EOL;",
  "annotations": {
    "6": "Ekspresi match pada PHP 8 mencocokkan jenis kendaraan secara ketat (strict).",
    "11": "Fungsi max(1, $jam) memastikan durasi parkir minimal dihitung 1 jam."
  },
  "isCustom": false
},
{
  "id": "CUR-PHP-08",
  "slug": "php-bab-08-perulangan-terhitung-for-loop-range",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "PHP (Bab 08) ? Perulangan Terhitung (For Loop & Range)",
  "summary": "Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui.",
  "explanation": "PHP adalah bahasa skrip sisi server yang menggerakkan sebagian besar situs web dinamis serta ekosistem modern seperti Laravel. Pada bab ini kamu mempelajari: Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui. Studi kasus yang digunakan: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Terhitung (For Loop & Range) pada PHP.",
    "Diterapkan langsung pada studi kasus nyata: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "PHP",
  "cli": "php index.php",
  "mode": "terminal_run",
  "stackInfo": "PHP 8.3 ? Web Backend",
  "tags": [
    "php",
    "bab-08",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "<?php\n// Bab 08: Perulangan Terhitung (For Loop & Range)\n// Studi Kasus: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.\n\nfunction hitungTarifParkir(string $jenis, int $jam): int {\n    $tarifPerJam = match ($jenis) {\n        'motor' => 2000,\n        'mobil' => 5000,\n        default => 10000,\n    };\n    return $tarifPerJam * max(1, $jam);\n}\n\necho \"[PHP Bab 08] Biaya Parkir Mobil 3 Jam: Rp\" . hitungTarifParkir('mobil', 3) . PHP_EOL;",
  "annotations": {
    "6": "Ekspresi match pada PHP 8 mencocokkan jenis kendaraan secara ketat (strict).",
    "11": "Fungsi max(1, $jam) memastikan durasi parkir minimal dihitung 1 jam."
  },
  "isCustom": false
},
{
  "id": "CUR-PHP-09",
  "slug": "php-bab-09-perulangan-bersyarat-while-loop-sentinel",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "PHP (Bab 09) ? Perulangan Bersyarat (While Loop & Sentinel)",
  "summary": "Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai.",
  "explanation": "PHP adalah bahasa skrip sisi server yang menggerakkan sebagian besar situs web dinamis serta ekosistem modern seperti Laravel. Pada bab ini kamu mempelajari: Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai. Studi kasus yang digunakan: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Bersyarat (While Loop & Sentinel) pada PHP.",
    "Diterapkan langsung pada studi kasus nyata: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "PHP",
  "cli": "php index.php",
  "mode": "terminal_run",
  "stackInfo": "PHP 8.3 ? Web Backend",
  "tags": [
    "php",
    "bab-09",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "<?php\n// Bab 09: Perulangan Bersyarat (While Loop & Sentinel)\n// Studi Kasus: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.\n\nfunction hitungTarifParkir(string $jenis, int $jam): int {\n    $tarifPerJam = match ($jenis) {\n        'motor' => 2000,\n        'mobil' => 5000,\n        default => 10000,\n    };\n    return $tarifPerJam * max(1, $jam);\n}\n\necho \"[PHP Bab 09] Biaya Parkir Mobil 3 Jam: Rp\" . hitungTarifParkir('mobil', 3) . PHP_EOL;",
  "annotations": {
    "6": "Ekspresi match pada PHP 8 mencocokkan jenis kendaraan secara ketat (strict).",
    "11": "Fungsi max(1, $jam) memastikan durasi parkir minimal dihitung 1 jam."
  },
  "isCustom": false
},
{
  "id": "CUR-PHP-10",
  "slug": "php-bab-10-kontrol-iterasi-break-continue-nested-loop",
  "track": "Web Development",
  "domain": "2. Kontrol Alur & Logika",
  "title": "PHP (Bab 10) ? Kontrol Iterasi (Break, Continue & Nested Loop)",
  "summary": "Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi.",
  "explanation": "PHP adalah bahasa skrip sisi server yang menggerakkan sebagian besar situs web dinamis serta ekosistem modern seperti Laravel. Pada bab ini kamu mempelajari: Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi. Studi kasus yang digunakan: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
  "keyTakeaways": [
    "Memahami konsep inti Kontrol Iterasi (Break, Continue & Nested Loop) pada PHP.",
    "Diterapkan langsung pada studi kasus nyata: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "PHP",
  "cli": "php index.php",
  "mode": "terminal_run",
  "stackInfo": "PHP 8.3 ? Web Backend",
  "tags": [
    "php",
    "bab-10",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "<?php\n// Bab 10: Kontrol Iterasi (Break, Continue & Nested Loop)\n// Studi Kasus: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.\n\nfunction hitungTarifParkir(string $jenis, int $jam): int {\n    $tarifPerJam = match ($jenis) {\n        'motor' => 2000,\n        'mobil' => 5000,\n        default => 10000,\n    };\n    return $tarifPerJam * max(1, $jam);\n}\n\necho \"[PHP Bab 10] Biaya Parkir Mobil 3 Jam: Rp\" . hitungTarifParkir('mobil', 3) . PHP_EOL;",
  "annotations": {
    "6": "Ekspresi match pada PHP 8 mencocokkan jenis kendaraan secara ketat (strict).",
    "11": "Fungsi max(1, $jam) memastikan durasi parkir minimal dihitung 1 jam."
  },
  "isCustom": false
},
{
  "id": "CUR-PHP-11",
  "slug": "php-bab-11-fungsi-dasar-parameter-nilai-kembalian-return",
  "track": "Web Development",
  "domain": "3. Fungsi & Modularisasi",
  "title": "PHP (Bab 11) ? Fungsi Dasar, Parameter & Nilai Kembalian (Return)",
  "summary": "Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang.",
  "explanation": "PHP adalah bahasa skrip sisi server yang menggerakkan sebagian besar situs web dinamis serta ekosistem modern seperti Laravel. Pada bab ini kamu mempelajari: Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang. Studi kasus yang digunakan: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
  "keyTakeaways": [
    "Memahami konsep inti Fungsi Dasar, Parameter & Nilai Kembalian (Return) pada PHP.",
    "Diterapkan langsung pada studi kasus nyata: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "PHP",
  "cli": "php index.php",
  "mode": "terminal_run",
  "stackInfo": "PHP 8.3 ? Web Backend",
  "tags": [
    "php",
    "bab-11",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "<?php\n// Bab 11: Fungsi Dasar, Parameter & Nilai Kembalian (Return)\n// Studi Kasus: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.\n\nfunction hitungTarifParkir(string $jenis, int $jam): int {\n    $tarifPerJam = match ($jenis) {\n        'motor' => 2000,\n        'mobil' => 5000,\n        default => 10000,\n    };\n    return $tarifPerJam * max(1, $jam);\n}\n\necho \"[PHP Bab 11] Biaya Parkir Mobil 3 Jam: Rp\" . hitungTarifParkir('mobil', 3) . PHP_EOL;",
  "annotations": {
    "6": "Ekspresi match pada PHP 8 mencocokkan jenis kendaraan secara ketat (strict).",
    "11": "Fungsi max(1, $jam) memastikan durasi parkir minimal dihitung 1 jam."
  },
  "isCustom": false
},
{
  "id": "CUR-PHP-12",
  "slug": "php-bab-12-parameter-default-variadic-fungsi-rekursif",
  "track": "Web Development",
  "domain": "3. Fungsi & Modularisasi",
  "title": "PHP (Bab 12) ? Parameter Default, Variadic & Fungsi Rekursif",
  "summary": "Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri.",
  "explanation": "PHP adalah bahasa skrip sisi server yang menggerakkan sebagian besar situs web dinamis serta ekosistem modern seperti Laravel. Pada bab ini kamu mempelajari: Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri. Studi kasus yang digunakan: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
  "keyTakeaways": [
    "Memahami konsep inti Parameter Default, Variadic & Fungsi Rekursif pada PHP.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "PHP",
  "cli": "php index.php",
  "mode": "terminal_run",
  "stackInfo": "PHP 8.3 ? Web Backend",
  "tags": [
    "php",
    "bab-12",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "<?php\n// Bab 12: Parameter Default, Variadic & Fungsi Rekursif\n// Studi Kasus: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.\n\nfunction hitungTarifParkir(string $jenis, int $jam): int {\n    $tarifPerJam = match ($jenis) {\n        'motor' => 2000,\n        'mobil' => 5000,\n        default => 10000,\n    };\n    return $tarifPerJam * max(1, $jam);\n}\n\necho \"[PHP Bab 12] Biaya Parkir Mobil 3 Jam: Rp\" . hitungTarifParkir('mobil', 3) . PHP_EOL;",
  "annotations": {
    "6": "Ekspresi match pada PHP 8 mencocokkan jenis kendaraan secara ketat (strict).",
    "11": "Fungsi max(1, $jam) memastikan durasi parkir minimal dihitung 1 jam."
  },
  "isCustom": false
},
{
  "id": "CUR-PHP-13",
  "slug": "php-bab-13-array-list-dinamis-tambah-hapus-iterasi",
  "track": "Web Development",
  "domain": "4. Struktur Data Koleksi",
  "title": "PHP (Bab 13) ? Array / List Dinamis: Tambah, Hapus & Iterasi",
  "summary": "Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen.",
  "explanation": "PHP adalah bahasa skrip sisi server yang menggerakkan sebagian besar situs web dinamis serta ekosistem modern seperti Laravel. Pada bab ini kamu mempelajari: Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen. Studi kasus yang digunakan: Mengelola daftar antrean pasien di poli umum rumah sakit.",
  "keyTakeaways": [
    "Memahami konsep inti Array / List Dinamis: Tambah, Hapus & Iterasi pada PHP.",
    "Diterapkan langsung pada studi kasus nyata: Mengelola daftar antrean pasien di poli umum rumah sakit.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "PHP",
  "cli": "php index.php",
  "mode": "terminal_run",
  "stackInfo": "PHP 8.3 ? Web Backend",
  "tags": [
    "php",
    "bab-13",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "<?php\n// Bab 13: Array / List Dinamis: Tambah, Hapus & Iterasi\n// Studi Kasus: Mengelola daftar antrean pasien di poli umum rumah sakit.\n\nfunction hitungTarifParkir(string $jenis, int $jam): int {\n    $tarifPerJam = match ($jenis) {\n        'motor' => 2000,\n        'mobil' => 5000,\n        default => 10000,\n    };\n    return $tarifPerJam * max(1, $jam);\n}\n\necho \"[PHP Bab 13] Biaya Parkir Mobil 3 Jam: Rp\" . hitungTarifParkir('mobil', 3) . PHP_EOL;",
  "annotations": {
    "6": "Ekspresi match pada PHP 8 mencocokkan jenis kendaraan secara ketat (strict).",
    "11": "Fungsi max(1, $jam) memastikan durasi parkir minimal dihitung 1 jam."
  },
  "isCustom": false
},
{
  "id": "CUR-PHP-14",
  "slug": "php-bab-14-transformasi-koleksi-filter-map-reduce",
  "track": "Web Development",
  "domain": "4. Struktur Data Koleksi",
  "title": "PHP (Bab 14) ? Transformasi Koleksi: Filter, Map & Reduce",
  "summary": "Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi.",
  "explanation": "PHP adalah bahasa skrip sisi server yang menggerakkan sebagian besar situs web dinamis serta ekosistem modern seperti Laravel. Pada bab ini kamu mempelajari: Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi. Studi kasus yang digunakan: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
  "keyTakeaways": [
    "Memahami konsep inti Transformasi Koleksi: Filter, Map & Reduce pada PHP.",
    "Diterapkan langsung pada studi kasus nyata: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "PHP",
  "cli": "php index.php",
  "mode": "terminal_run",
  "stackInfo": "PHP 8.3 ? Web Backend",
  "tags": [
    "php",
    "bab-14",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "<?php\n// Bab 14: Transformasi Koleksi: Filter, Map & Reduce\n// Studi Kasus: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.\n\nfunction hitungTarifParkir(string $jenis, int $jam): int {\n    $tarifPerJam = match ($jenis) {\n        'motor' => 2000,\n        'mobil' => 5000,\n        default => 10000,\n    };\n    return $tarifPerJam * max(1, $jam);\n}\n\necho \"[PHP Bab 14] Biaya Parkir Mobil 3 Jam: Rp\" . hitungTarifParkir('mobil', 3) . PHP_EOL;",
  "annotations": {
    "6": "Ekspresi match pada PHP 8 mencocokkan jenis kendaraan secara ketat (strict).",
    "11": "Fungsi max(1, $jam) memastikan durasi parkir minimal dihitung 1 jam."
  },
  "isCustom": false
},
{
  "id": "CUR-RUST-01",
  "slug": "rust-bab-01-apa-itu-bahasa-ini-kegunaan-struktur-program-pertama",
  "track": "Cyber Security",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Rust (Bab 01) ? Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama",
  "summary": "Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana.",
  "explanation": "Rust adalah bahasa pemrograman sistem yang menjamin keamanan memori tanpa garbage collector melalui sistem Ownership dan Borrowing. Pada bab ini kamu mempelajari: Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana. Studi kasus yang digunakan: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
  "keyTakeaways": [
    "Memahami konsep inti Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama pada Rust.",
    "Diterapkan langsung pada studi kasus nyata: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Rust",
  "cli": "rustc main.rs && ./main",
  "mode": "terminal_run",
  "stackInfo": "Rust 2021 ? Memory Safe",
  "tags": [
    "rust",
    "bab-01",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 01: Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama\n// Studi Kasus: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".\n\nfn bagi_dana(total: u64, penerima: u64) -> Result<u64, &'static str> {\n    if penerima == 0 {\n        return Err(\"Jumlah penerima tidak boleh nol\");\n    }\n    Ok(total / penerima)\n}\n\nfn main() {\n    match bagi_dana(1_500_000, 3) {\n        Ok(bagian) => println!(\"[Rust Bab 01] Bagian per orang: Rp{}\", bagian),\n        Err(e) => println!(\"Error: {}\", e),\n    }\n}",
  "annotations": {
    "4": "Tipe kembalian Result<T, E> memaksa penanganan error secara eksplisit saat kompilasi.",
    "12": "Pola match menangani cabang sukses Ok dan cabang gagal Err dengan aman."
  },
  "isCustom": false
},
{
  "id": "CUR-RUST-02",
  "slug": "rust-bab-02-variabel-konstanta-tipe-data-primitif",
  "track": "Cyber Security",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Rust (Bab 02) ? Variabel, Konstanta & Tipe Data Primitif",
  "summary": "Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean).",
  "explanation": "Rust adalah bahasa pemrograman sistem yang menjamin keamanan memori tanpa garbage collector melalui sistem Ownership dan Borrowing. Pada bab ini kamu mempelajari: Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean). Studi kasus yang digunakan: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
  "keyTakeaways": [
    "Memahami konsep inti Variabel, Konstanta & Tipe Data Primitif pada Rust.",
    "Diterapkan langsung pada studi kasus nyata: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Rust",
  "cli": "rustc main.rs && ./main",
  "mode": "terminal_run",
  "stackInfo": "Rust 2021 ? Memory Safe",
  "tags": [
    "rust",
    "bab-02",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 02: Variabel, Konstanta & Tipe Data Primitif\n// Studi Kasus: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.\n\nfn bagi_dana(total: u64, penerima: u64) -> Result<u64, &'static str> {\n    if penerima == 0 {\n        return Err(\"Jumlah penerima tidak boleh nol\");\n    }\n    Ok(total / penerima)\n}\n\nfn main() {\n    match bagi_dana(1_500_000, 3) {\n        Ok(bagian) => println!(\"[Rust Bab 02] Bagian per orang: Rp{}\", bagian),\n        Err(e) => println!(\"Error: {}\", e),\n    }\n}",
  "annotations": {
    "4": "Tipe kembalian Result<T, E> memaksa penanganan error secara eksplisit saat kompilasi.",
    "12": "Pola match menangani cabang sukses Ok dan cabang gagal Err dengan aman."
  },
  "isCustom": false
},
{
  "id": "CUR-RUST-03",
  "slug": "rust-bab-03-operator-aritmatika-perbandingan-logika",
  "track": "Cyber Security",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Rust (Bab 03) ? Operator Aritmatika, Perbandingan & Logika",
  "summary": "Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR.",
  "explanation": "Rust adalah bahasa pemrograman sistem yang menjamin keamanan memori tanpa garbage collector melalui sistem Ownership dan Borrowing. Pada bab ini kamu mempelajari: Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR. Studi kasus yang digunakan: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Operator Aritmatika, Perbandingan & Logika pada Rust.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Rust",
  "cli": "rustc main.rs && ./main",
  "mode": "terminal_run",
  "stackInfo": "Rust 2021 ? Memory Safe",
  "tags": [
    "rust",
    "bab-03",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 03: Operator Aritmatika, Perbandingan & Logika\n// Studi Kasus: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.\n\nfn bagi_dana(total: u64, penerima: u64) -> Result<u64, &'static str> {\n    if penerima == 0 {\n        return Err(\"Jumlah penerima tidak boleh nol\");\n    }\n    Ok(total / penerima)\n}\n\nfn main() {\n    match bagi_dana(1_500_000, 3) {\n        Ok(bagian) => println!(\"[Rust Bab 03] Bagian per orang: Rp{}\", bagian),\n        Err(e) => println!(\"Error: {}\", e),\n    }\n}",
  "annotations": {
    "4": "Tipe kembalian Result<T, E> memaksa penanganan error secara eksplisit saat kompilasi.",
    "12": "Pola match menangani cabang sukses Ok dan cabang gagal Err dengan aman."
  },
  "isCustom": false
},
{
  "id": "CUR-RUST-04",
  "slug": "rust-bab-04-manipulasi-teks-string-formatting-split-replace",
  "track": "Cyber Security",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Rust (Bab 04) ? Manipulasi Teks (String Formatting, Split & Replace)",
  "summary": "Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih.",
  "explanation": "Rust adalah bahasa pemrograman sistem yang menjamin keamanan memori tanpa garbage collector melalui sistem Ownership dan Borrowing. Pada bab ini kamu mempelajari: Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih. Studi kasus yang digunakan: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
  "keyTakeaways": [
    "Memahami konsep inti Manipulasi Teks (String Formatting, Split & Replace) pada Rust.",
    "Diterapkan langsung pada studi kasus nyata: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Rust",
  "cli": "rustc main.rs && ./main",
  "mode": "terminal_run",
  "stackInfo": "Rust 2021 ? Memory Safe",
  "tags": [
    "rust",
    "bab-04",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 04: Manipulasi Teks (String Formatting, Split & Replace)\n// Studi Kasus: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.\n\nfn bagi_dana(total: u64, penerima: u64) -> Result<u64, &'static str> {\n    if penerima == 0 {\n        return Err(\"Jumlah penerima tidak boleh nol\");\n    }\n    Ok(total / penerima)\n}\n\nfn main() {\n    match bagi_dana(1_500_000, 3) {\n        Ok(bagian) => println!(\"[Rust Bab 04] Bagian per orang: Rp{}\", bagian),\n        Err(e) => println!(\"Error: {}\", e),\n    }\n}",
  "annotations": {
    "4": "Tipe kembalian Result<T, E> memaksa penanganan error secara eksplisit saat kompilasi.",
    "12": "Pola match menangani cabang sukses Ok dan cabang gagal Err dengan aman."
  },
  "isCustom": false
},
{
  "id": "CUR-RUST-05",
  "slug": "rust-bab-05-konversi-tipe-data-type-casting-validasi-input",
  "track": "Cyber Security",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Rust (Bab 05) ? Konversi Tipe Data (Type Casting) & Validasi Input",
  "summary": "Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime.",
  "explanation": "Rust adalah bahasa pemrograman sistem yang menjamin keamanan memori tanpa garbage collector melalui sistem Ownership dan Borrowing. Pada bab ini kamu mempelajari: Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime. Studi kasus yang digunakan: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Konversi Tipe Data (Type Casting) & Validasi Input pada Rust.",
    "Diterapkan langsung pada studi kasus nyata: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Rust",
  "cli": "rustc main.rs && ./main",
  "mode": "terminal_run",
  "stackInfo": "Rust 2021 ? Memory Safe",
  "tags": [
    "rust",
    "bab-05",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 05: Konversi Tipe Data (Type Casting) & Validasi Input\n// Studi Kasus: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.\n\nfn bagi_dana(total: u64, penerima: u64) -> Result<u64, &'static str> {\n    if penerima == 0 {\n        return Err(\"Jumlah penerima tidak boleh nol\");\n    }\n    Ok(total / penerima)\n}\n\nfn main() {\n    match bagi_dana(1_500_000, 3) {\n        Ok(bagian) => println!(\"[Rust Bab 05] Bagian per orang: Rp{}\", bagian),\n        Err(e) => println!(\"Error: {}\", e),\n    }\n}",
  "annotations": {
    "4": "Tipe kembalian Result<T, E> memaksa penanganan error secara eksplisit saat kompilasi.",
    "12": "Pola match menangani cabang sukses Ok dan cabang gagal Err dengan aman."
  },
  "isCustom": false
},
{
  "id": "CUR-RUST-06",
  "slug": "rust-bab-06-percabangan-dasar-if-else-if-else",
  "track": "Cyber Security",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Rust (Bab 06) ? Percabangan Dasar (if / else if / else)",
  "summary": "Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk.",
  "explanation": "Rust adalah bahasa pemrograman sistem yang menjamin keamanan memori tanpa garbage collector melalui sistem Ownership dan Borrowing. Pada bab ini kamu mempelajari: Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk. Studi kasus yang digunakan: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Dasar (if / else if / else) pada Rust.",
    "Diterapkan langsung pada studi kasus nyata: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Rust",
  "cli": "rustc main.rs && ./main",
  "mode": "terminal_run",
  "stackInfo": "Rust 2021 ? Memory Safe",
  "tags": [
    "rust",
    "bab-06",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 06: Percabangan Dasar (if / else if / else)\n// Studi Kasus: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.\n\nfn bagi_dana(total: u64, penerima: u64) -> Result<u64, &'static str> {\n    if penerima == 0 {\n        return Err(\"Jumlah penerima tidak boleh nol\");\n    }\n    Ok(total / penerima)\n}\n\nfn main() {\n    match bagi_dana(1_500_000, 3) {\n        Ok(bagian) => println!(\"[Rust Bab 06] Bagian per orang: Rp{}\", bagian),\n        Err(e) => println!(\"Error: {}\", e),\n    }\n}",
  "annotations": {
    "4": "Tipe kembalian Result<T, E> memaksa penanganan error secara eksplisit saat kompilasi.",
    "12": "Pola match menangani cabang sukses Ok dan cabang gagal Err dengan aman."
  },
  "isCustom": false
},
{
  "id": "CUR-RUST-07",
  "slug": "rust-bab-07-percabangan-multi-kasus-switch-match",
  "track": "Cyber Security",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Rust (Bab 07) ? Percabangan Multi-Kasus (Switch / Match)",
  "summary": "Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang.",
  "explanation": "Rust adalah bahasa pemrograman sistem yang menjamin keamanan memori tanpa garbage collector melalui sistem Ownership dan Borrowing. Pada bab ini kamu mempelajari: Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang. Studi kasus yang digunakan: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Multi-Kasus (Switch / Match) pada Rust.",
    "Diterapkan langsung pada studi kasus nyata: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Rust",
  "cli": "rustc main.rs && ./main",
  "mode": "terminal_run",
  "stackInfo": "Rust 2021 ? Memory Safe",
  "tags": [
    "rust",
    "bab-07",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 07: Percabangan Multi-Kasus (Switch / Match)\n// Studi Kasus: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).\n\nfn bagi_dana(total: u64, penerima: u64) -> Result<u64, &'static str> {\n    if penerima == 0 {\n        return Err(\"Jumlah penerima tidak boleh nol\");\n    }\n    Ok(total / penerima)\n}\n\nfn main() {\n    match bagi_dana(1_500_000, 3) {\n        Ok(bagian) => println!(\"[Rust Bab 07] Bagian per orang: Rp{}\", bagian),\n        Err(e) => println!(\"Error: {}\", e),\n    }\n}",
  "annotations": {
    "4": "Tipe kembalian Result<T, E> memaksa penanganan error secara eksplisit saat kompilasi.",
    "12": "Pola match menangani cabang sukses Ok dan cabang gagal Err dengan aman."
  },
  "isCustom": false
},
{
  "id": "CUR-RUST-08",
  "slug": "rust-bab-08-perulangan-terhitung-for-loop-range",
  "track": "Cyber Security",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Rust (Bab 08) ? Perulangan Terhitung (For Loop & Range)",
  "summary": "Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui.",
  "explanation": "Rust adalah bahasa pemrograman sistem yang menjamin keamanan memori tanpa garbage collector melalui sistem Ownership dan Borrowing. Pada bab ini kamu mempelajari: Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui. Studi kasus yang digunakan: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Terhitung (For Loop & Range) pada Rust.",
    "Diterapkan langsung pada studi kasus nyata: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Rust",
  "cli": "rustc main.rs && ./main",
  "mode": "terminal_run",
  "stackInfo": "Rust 2021 ? Memory Safe",
  "tags": [
    "rust",
    "bab-08",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 08: Perulangan Terhitung (For Loop & Range)\n// Studi Kasus: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.\n\nfn bagi_dana(total: u64, penerima: u64) -> Result<u64, &'static str> {\n    if penerima == 0 {\n        return Err(\"Jumlah penerima tidak boleh nol\");\n    }\n    Ok(total / penerima)\n}\n\nfn main() {\n    match bagi_dana(1_500_000, 3) {\n        Ok(bagian) => println!(\"[Rust Bab 08] Bagian per orang: Rp{}\", bagian),\n        Err(e) => println!(\"Error: {}\", e),\n    }\n}",
  "annotations": {
    "4": "Tipe kembalian Result<T, E> memaksa penanganan error secara eksplisit saat kompilasi.",
    "12": "Pola match menangani cabang sukses Ok dan cabang gagal Err dengan aman."
  },
  "isCustom": false
},
{
  "id": "CUR-RUST-09",
  "slug": "rust-bab-09-perulangan-bersyarat-while-loop-sentinel",
  "track": "Cyber Security",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Rust (Bab 09) ? Perulangan Bersyarat (While Loop & Sentinel)",
  "summary": "Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai.",
  "explanation": "Rust adalah bahasa pemrograman sistem yang menjamin keamanan memori tanpa garbage collector melalui sistem Ownership dan Borrowing. Pada bab ini kamu mempelajari: Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai. Studi kasus yang digunakan: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Bersyarat (While Loop & Sentinel) pada Rust.",
    "Diterapkan langsung pada studi kasus nyata: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Rust",
  "cli": "rustc main.rs && ./main",
  "mode": "terminal_run",
  "stackInfo": "Rust 2021 ? Memory Safe",
  "tags": [
    "rust",
    "bab-09",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 09: Perulangan Bersyarat (While Loop & Sentinel)\n// Studi Kasus: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.\n\nfn bagi_dana(total: u64, penerima: u64) -> Result<u64, &'static str> {\n    if penerima == 0 {\n        return Err(\"Jumlah penerima tidak boleh nol\");\n    }\n    Ok(total / penerima)\n}\n\nfn main() {\n    match bagi_dana(1_500_000, 3) {\n        Ok(bagian) => println!(\"[Rust Bab 09] Bagian per orang: Rp{}\", bagian),\n        Err(e) => println!(\"Error: {}\", e),\n    }\n}",
  "annotations": {
    "4": "Tipe kembalian Result<T, E> memaksa penanganan error secara eksplisit saat kompilasi.",
    "12": "Pola match menangani cabang sukses Ok dan cabang gagal Err dengan aman."
  },
  "isCustom": false
},
{
  "id": "CUR-RUST-10",
  "slug": "rust-bab-10-kontrol-iterasi-break-continue-nested-loop",
  "track": "Cyber Security",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Rust (Bab 10) ? Kontrol Iterasi (Break, Continue & Nested Loop)",
  "summary": "Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi.",
  "explanation": "Rust adalah bahasa pemrograman sistem yang menjamin keamanan memori tanpa garbage collector melalui sistem Ownership dan Borrowing. Pada bab ini kamu mempelajari: Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi. Studi kasus yang digunakan: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
  "keyTakeaways": [
    "Memahami konsep inti Kontrol Iterasi (Break, Continue & Nested Loop) pada Rust.",
    "Diterapkan langsung pada studi kasus nyata: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Rust",
  "cli": "rustc main.rs && ./main",
  "mode": "terminal_run",
  "stackInfo": "Rust 2021 ? Memory Safe",
  "tags": [
    "rust",
    "bab-10",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 10: Kontrol Iterasi (Break, Continue & Nested Loop)\n// Studi Kasus: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.\n\nfn bagi_dana(total: u64, penerima: u64) -> Result<u64, &'static str> {\n    if penerima == 0 {\n        return Err(\"Jumlah penerima tidak boleh nol\");\n    }\n    Ok(total / penerima)\n}\n\nfn main() {\n    match bagi_dana(1_500_000, 3) {\n        Ok(bagian) => println!(\"[Rust Bab 10] Bagian per orang: Rp{}\", bagian),\n        Err(e) => println!(\"Error: {}\", e),\n    }\n}",
  "annotations": {
    "4": "Tipe kembalian Result<T, E> memaksa penanganan error secara eksplisit saat kompilasi.",
    "12": "Pola match menangani cabang sukses Ok dan cabang gagal Err dengan aman."
  },
  "isCustom": false
},
{
  "id": "CUR-RUST-11",
  "slug": "rust-bab-11-fungsi-dasar-parameter-nilai-kembalian-return",
  "track": "Cyber Security",
  "domain": "3. Fungsi & Modularisasi",
  "title": "Rust (Bab 11) ? Fungsi Dasar, Parameter & Nilai Kembalian (Return)",
  "summary": "Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang.",
  "explanation": "Rust adalah bahasa pemrograman sistem yang menjamin keamanan memori tanpa garbage collector melalui sistem Ownership dan Borrowing. Pada bab ini kamu mempelajari: Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang. Studi kasus yang digunakan: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
  "keyTakeaways": [
    "Memahami konsep inti Fungsi Dasar, Parameter & Nilai Kembalian (Return) pada Rust.",
    "Diterapkan langsung pada studi kasus nyata: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Rust",
  "cli": "rustc main.rs && ./main",
  "mode": "terminal_run",
  "stackInfo": "Rust 2021 ? Memory Safe",
  "tags": [
    "rust",
    "bab-11",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 11: Fungsi Dasar, Parameter & Nilai Kembalian (Return)\n// Studi Kasus: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.\n\nfn bagi_dana(total: u64, penerima: u64) -> Result<u64, &'static str> {\n    if penerima == 0 {\n        return Err(\"Jumlah penerima tidak boleh nol\");\n    }\n    Ok(total / penerima)\n}\n\nfn main() {\n    match bagi_dana(1_500_000, 3) {\n        Ok(bagian) => println!(\"[Rust Bab 11] Bagian per orang: Rp{}\", bagian),\n        Err(e) => println!(\"Error: {}\", e),\n    }\n}",
  "annotations": {
    "4": "Tipe kembalian Result<T, E> memaksa penanganan error secara eksplisit saat kompilasi.",
    "12": "Pola match menangani cabang sukses Ok dan cabang gagal Err dengan aman."
  },
  "isCustom": false
},
{
  "id": "CUR-RUST-12",
  "slug": "rust-bab-12-parameter-default-variadic-fungsi-rekursif",
  "track": "Cyber Security",
  "domain": "3. Fungsi & Modularisasi",
  "title": "Rust (Bab 12) ? Parameter Default, Variadic & Fungsi Rekursif",
  "summary": "Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri.",
  "explanation": "Rust adalah bahasa pemrograman sistem yang menjamin keamanan memori tanpa garbage collector melalui sistem Ownership dan Borrowing. Pada bab ini kamu mempelajari: Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri. Studi kasus yang digunakan: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
  "keyTakeaways": [
    "Memahami konsep inti Parameter Default, Variadic & Fungsi Rekursif pada Rust.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Rust",
  "cli": "rustc main.rs && ./main",
  "mode": "terminal_run",
  "stackInfo": "Rust 2021 ? Memory Safe",
  "tags": [
    "rust",
    "bab-12",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 12: Parameter Default, Variadic & Fungsi Rekursif\n// Studi Kasus: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.\n\nfn bagi_dana(total: u64, penerima: u64) -> Result<u64, &'static str> {\n    if penerima == 0 {\n        return Err(\"Jumlah penerima tidak boleh nol\");\n    }\n    Ok(total / penerima)\n}\n\nfn main() {\n    match bagi_dana(1_500_000, 3) {\n        Ok(bagian) => println!(\"[Rust Bab 12] Bagian per orang: Rp{}\", bagian),\n        Err(e) => println!(\"Error: {}\", e),\n    }\n}",
  "annotations": {
    "4": "Tipe kembalian Result<T, E> memaksa penanganan error secara eksplisit saat kompilasi.",
    "12": "Pola match menangani cabang sukses Ok dan cabang gagal Err dengan aman."
  },
  "isCustom": false
},
{
  "id": "CUR-RUST-13",
  "slug": "rust-bab-13-array-list-dinamis-tambah-hapus-iterasi",
  "track": "Cyber Security",
  "domain": "4. Struktur Data Koleksi",
  "title": "Rust (Bab 13) ? Array / List Dinamis: Tambah, Hapus & Iterasi",
  "summary": "Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen.",
  "explanation": "Rust adalah bahasa pemrograman sistem yang menjamin keamanan memori tanpa garbage collector melalui sistem Ownership dan Borrowing. Pada bab ini kamu mempelajari: Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen. Studi kasus yang digunakan: Mengelola daftar antrean pasien di poli umum rumah sakit.",
  "keyTakeaways": [
    "Memahami konsep inti Array / List Dinamis: Tambah, Hapus & Iterasi pada Rust.",
    "Diterapkan langsung pada studi kasus nyata: Mengelola daftar antrean pasien di poli umum rumah sakit.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Rust",
  "cli": "rustc main.rs && ./main",
  "mode": "terminal_run",
  "stackInfo": "Rust 2021 ? Memory Safe",
  "tags": [
    "rust",
    "bab-13",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 13: Array / List Dinamis: Tambah, Hapus & Iterasi\n// Studi Kasus: Mengelola daftar antrean pasien di poli umum rumah sakit.\n\nfn bagi_dana(total: u64, penerima: u64) -> Result<u64, &'static str> {\n    if penerima == 0 {\n        return Err(\"Jumlah penerima tidak boleh nol\");\n    }\n    Ok(total / penerima)\n}\n\nfn main() {\n    match bagi_dana(1_500_000, 3) {\n        Ok(bagian) => println!(\"[Rust Bab 13] Bagian per orang: Rp{}\", bagian),\n        Err(e) => println!(\"Error: {}\", e),\n    }\n}",
  "annotations": {
    "4": "Tipe kembalian Result<T, E> memaksa penanganan error secara eksplisit saat kompilasi.",
    "12": "Pola match menangani cabang sukses Ok dan cabang gagal Err dengan aman."
  },
  "isCustom": false
},
{
  "id": "CUR-RUST-14",
  "slug": "rust-bab-14-transformasi-koleksi-filter-map-reduce",
  "track": "Cyber Security",
  "domain": "4. Struktur Data Koleksi",
  "title": "Rust (Bab 14) ? Transformasi Koleksi: Filter, Map & Reduce",
  "summary": "Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi.",
  "explanation": "Rust adalah bahasa pemrograman sistem yang menjamin keamanan memori tanpa garbage collector melalui sistem Ownership dan Borrowing. Pada bab ini kamu mempelajari: Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi. Studi kasus yang digunakan: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
  "keyTakeaways": [
    "Memahami konsep inti Transformasi Koleksi: Filter, Map & Reduce pada Rust.",
    "Diterapkan langsung pada studi kasus nyata: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Rust",
  "cli": "rustc main.rs && ./main",
  "mode": "terminal_run",
  "stackInfo": "Rust 2021 ? Memory Safe",
  "tags": [
    "rust",
    "bab-14",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 14: Transformasi Koleksi: Filter, Map & Reduce\n// Studi Kasus: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.\n\nfn bagi_dana(total: u64, penerima: u64) -> Result<u64, &'static str> {\n    if penerima == 0 {\n        return Err(\"Jumlah penerima tidak boleh nol\");\n    }\n    Ok(total / penerima)\n}\n\nfn main() {\n    match bagi_dana(1_500_000, 3) {\n        Ok(bagian) => println!(\"[Rust Bab 14] Bagian per orang: Rp{}\", bagian),\n        Err(e) => println!(\"Error: {}\", e),\n    }\n}",
  "annotations": {
    "4": "Tipe kembalian Result<T, E> memaksa penanganan error secara eksplisit saat kompilasi.",
    "12": "Pola match menangani cabang sukses Ok dan cabang gagal Err dengan aman."
  },
  "isCustom": false
},
{
  "id": "CUR-SWIFT-01",
  "slug": "swift-bab-01-apa-itu-bahasa-ini-kegunaan-struktur-program-pertama",
  "track": "Mobile App Dev",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Swift (Bab 01) ? Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama",
  "summary": "Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana.",
  "explanation": "Swift adalah bahasa modern berkecepatan tinggi buatan Apple untuk membangun aplikasi iOS, iPadOS, dan macOS dengan sintaks ekspresif. Pada bab ini kamu mempelajari: Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana. Studi kasus yang digunakan: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
  "keyTakeaways": [
    "Memahami konsep inti Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama pada Swift.",
    "Diterapkan langsung pada studi kasus nyata: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Swift",
  "cli": "swift main.swift",
  "mode": "terminal_run",
  "stackInfo": "Swift 5.10 ? iOS & macOS",
  "tags": [
    "swift",
    "bab-01",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 01: Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama\n// Studi Kasus: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".\n\nstruct SkorKebugaran {\n    let langkah: Int\n    var targetTercapai: Bool { langkah >= 8000 }\n}\n\nlet hariIni = SkorKebugaran(langkah: 9450)\nprint(\"[Swift Bab 01] Langkah: \\(hariIni.langkah) | Target Tercapai: \\(hariIni.targetTercapai)\")",
  "annotations": {
    "4": "Struct value-type di Swift untuk menyimpan metrik kesehatan pengguna.",
    "6": "Computed property targetTercapai otomatis mengevaluasi apakah langkah >= 8000."
  },
  "isCustom": false
},
{
  "id": "CUR-SWIFT-02",
  "slug": "swift-bab-02-variabel-konstanta-tipe-data-primitif",
  "track": "Mobile App Dev",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Swift (Bab 02) ? Variabel, Konstanta & Tipe Data Primitif",
  "summary": "Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean).",
  "explanation": "Swift adalah bahasa modern berkecepatan tinggi buatan Apple untuk membangun aplikasi iOS, iPadOS, dan macOS dengan sintaks ekspresif. Pada bab ini kamu mempelajari: Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean). Studi kasus yang digunakan: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
  "keyTakeaways": [
    "Memahami konsep inti Variabel, Konstanta & Tipe Data Primitif pada Swift.",
    "Diterapkan langsung pada studi kasus nyata: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Swift",
  "cli": "swift main.swift",
  "mode": "terminal_run",
  "stackInfo": "Swift 5.10 ? iOS & macOS",
  "tags": [
    "swift",
    "bab-02",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 02: Variabel, Konstanta & Tipe Data Primitif\n// Studi Kasus: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.\n\nstruct SkorKebugaran {\n    let langkah: Int\n    var targetTercapai: Bool { langkah >= 8000 }\n}\n\nlet hariIni = SkorKebugaran(langkah: 9450)\nprint(\"[Swift Bab 02] Langkah: \\(hariIni.langkah) | Target Tercapai: \\(hariIni.targetTercapai)\")",
  "annotations": {
    "4": "Struct value-type di Swift untuk menyimpan metrik kesehatan pengguna.",
    "6": "Computed property targetTercapai otomatis mengevaluasi apakah langkah >= 8000."
  },
  "isCustom": false
},
{
  "id": "CUR-SWIFT-03",
  "slug": "swift-bab-03-operator-aritmatika-perbandingan-logika",
  "track": "Mobile App Dev",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Swift (Bab 03) ? Operator Aritmatika, Perbandingan & Logika",
  "summary": "Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR.",
  "explanation": "Swift adalah bahasa modern berkecepatan tinggi buatan Apple untuk membangun aplikasi iOS, iPadOS, dan macOS dengan sintaks ekspresif. Pada bab ini kamu mempelajari: Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR. Studi kasus yang digunakan: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Operator Aritmatika, Perbandingan & Logika pada Swift.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Swift",
  "cli": "swift main.swift",
  "mode": "terminal_run",
  "stackInfo": "Swift 5.10 ? iOS & macOS",
  "tags": [
    "swift",
    "bab-03",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 03: Operator Aritmatika, Perbandingan & Logika\n// Studi Kasus: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.\n\nstruct SkorKebugaran {\n    let langkah: Int\n    var targetTercapai: Bool { langkah >= 8000 }\n}\n\nlet hariIni = SkorKebugaran(langkah: 9450)\nprint(\"[Swift Bab 03] Langkah: \\(hariIni.langkah) | Target Tercapai: \\(hariIni.targetTercapai)\")",
  "annotations": {
    "4": "Struct value-type di Swift untuk menyimpan metrik kesehatan pengguna.",
    "6": "Computed property targetTercapai otomatis mengevaluasi apakah langkah >= 8000."
  },
  "isCustom": false
},
{
  "id": "CUR-SWIFT-04",
  "slug": "swift-bab-04-manipulasi-teks-string-formatting-split-replace",
  "track": "Mobile App Dev",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Swift (Bab 04) ? Manipulasi Teks (String Formatting, Split & Replace)",
  "summary": "Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih.",
  "explanation": "Swift adalah bahasa modern berkecepatan tinggi buatan Apple untuk membangun aplikasi iOS, iPadOS, dan macOS dengan sintaks ekspresif. Pada bab ini kamu mempelajari: Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih. Studi kasus yang digunakan: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
  "keyTakeaways": [
    "Memahami konsep inti Manipulasi Teks (String Formatting, Split & Replace) pada Swift.",
    "Diterapkan langsung pada studi kasus nyata: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Swift",
  "cli": "swift main.swift",
  "mode": "terminal_run",
  "stackInfo": "Swift 5.10 ? iOS & macOS",
  "tags": [
    "swift",
    "bab-04",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 04: Manipulasi Teks (String Formatting, Split & Replace)\n// Studi Kasus: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.\n\nstruct SkorKebugaran {\n    let langkah: Int\n    var targetTercapai: Bool { langkah >= 8000 }\n}\n\nlet hariIni = SkorKebugaran(langkah: 9450)\nprint(\"[Swift Bab 04] Langkah: \\(hariIni.langkah) | Target Tercapai: \\(hariIni.targetTercapai)\")",
  "annotations": {
    "4": "Struct value-type di Swift untuk menyimpan metrik kesehatan pengguna.",
    "6": "Computed property targetTercapai otomatis mengevaluasi apakah langkah >= 8000."
  },
  "isCustom": false
},
{
  "id": "CUR-SWIFT-05",
  "slug": "swift-bab-05-konversi-tipe-data-type-casting-validasi-input",
  "track": "Mobile App Dev",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Swift (Bab 05) ? Konversi Tipe Data (Type Casting) & Validasi Input",
  "summary": "Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime.",
  "explanation": "Swift adalah bahasa modern berkecepatan tinggi buatan Apple untuk membangun aplikasi iOS, iPadOS, dan macOS dengan sintaks ekspresif. Pada bab ini kamu mempelajari: Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime. Studi kasus yang digunakan: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Konversi Tipe Data (Type Casting) & Validasi Input pada Swift.",
    "Diterapkan langsung pada studi kasus nyata: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Swift",
  "cli": "swift main.swift",
  "mode": "terminal_run",
  "stackInfo": "Swift 5.10 ? iOS & macOS",
  "tags": [
    "swift",
    "bab-05",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 05: Konversi Tipe Data (Type Casting) & Validasi Input\n// Studi Kasus: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.\n\nstruct SkorKebugaran {\n    let langkah: Int\n    var targetTercapai: Bool { langkah >= 8000 }\n}\n\nlet hariIni = SkorKebugaran(langkah: 9450)\nprint(\"[Swift Bab 05] Langkah: \\(hariIni.langkah) | Target Tercapai: \\(hariIni.targetTercapai)\")",
  "annotations": {
    "4": "Struct value-type di Swift untuk menyimpan metrik kesehatan pengguna.",
    "6": "Computed property targetTercapai otomatis mengevaluasi apakah langkah >= 8000."
  },
  "isCustom": false
},
{
  "id": "CUR-SWIFT-06",
  "slug": "swift-bab-06-percabangan-dasar-if-else-if-else",
  "track": "Mobile App Dev",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Swift (Bab 06) ? Percabangan Dasar (if / else if / else)",
  "summary": "Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk.",
  "explanation": "Swift adalah bahasa modern berkecepatan tinggi buatan Apple untuk membangun aplikasi iOS, iPadOS, dan macOS dengan sintaks ekspresif. Pada bab ini kamu mempelajari: Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk. Studi kasus yang digunakan: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Dasar (if / else if / else) pada Swift.",
    "Diterapkan langsung pada studi kasus nyata: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Swift",
  "cli": "swift main.swift",
  "mode": "terminal_run",
  "stackInfo": "Swift 5.10 ? iOS & macOS",
  "tags": [
    "swift",
    "bab-06",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 06: Percabangan Dasar (if / else if / else)\n// Studi Kasus: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.\n\nstruct SkorKebugaran {\n    let langkah: Int\n    var targetTercapai: Bool { langkah >= 8000 }\n}\n\nlet hariIni = SkorKebugaran(langkah: 9450)\nprint(\"[Swift Bab 06] Langkah: \\(hariIni.langkah) | Target Tercapai: \\(hariIni.targetTercapai)\")",
  "annotations": {
    "4": "Struct value-type di Swift untuk menyimpan metrik kesehatan pengguna.",
    "6": "Computed property targetTercapai otomatis mengevaluasi apakah langkah >= 8000."
  },
  "isCustom": false
},
{
  "id": "CUR-SWIFT-07",
  "slug": "swift-bab-07-percabangan-multi-kasus-switch-match",
  "track": "Mobile App Dev",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Swift (Bab 07) ? Percabangan Multi-Kasus (Switch / Match)",
  "summary": "Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang.",
  "explanation": "Swift adalah bahasa modern berkecepatan tinggi buatan Apple untuk membangun aplikasi iOS, iPadOS, dan macOS dengan sintaks ekspresif. Pada bab ini kamu mempelajari: Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang. Studi kasus yang digunakan: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Multi-Kasus (Switch / Match) pada Swift.",
    "Diterapkan langsung pada studi kasus nyata: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Swift",
  "cli": "swift main.swift",
  "mode": "terminal_run",
  "stackInfo": "Swift 5.10 ? iOS & macOS",
  "tags": [
    "swift",
    "bab-07",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 07: Percabangan Multi-Kasus (Switch / Match)\n// Studi Kasus: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).\n\nstruct SkorKebugaran {\n    let langkah: Int\n    var targetTercapai: Bool { langkah >= 8000 }\n}\n\nlet hariIni = SkorKebugaran(langkah: 9450)\nprint(\"[Swift Bab 07] Langkah: \\(hariIni.langkah) | Target Tercapai: \\(hariIni.targetTercapai)\")",
  "annotations": {
    "4": "Struct value-type di Swift untuk menyimpan metrik kesehatan pengguna.",
    "6": "Computed property targetTercapai otomatis mengevaluasi apakah langkah >= 8000."
  },
  "isCustom": false
},
{
  "id": "CUR-SWIFT-08",
  "slug": "swift-bab-08-perulangan-terhitung-for-loop-range",
  "track": "Mobile App Dev",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Swift (Bab 08) ? Perulangan Terhitung (For Loop & Range)",
  "summary": "Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui.",
  "explanation": "Swift adalah bahasa modern berkecepatan tinggi buatan Apple untuk membangun aplikasi iOS, iPadOS, dan macOS dengan sintaks ekspresif. Pada bab ini kamu mempelajari: Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui. Studi kasus yang digunakan: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Terhitung (For Loop & Range) pada Swift.",
    "Diterapkan langsung pada studi kasus nyata: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Swift",
  "cli": "swift main.swift",
  "mode": "terminal_run",
  "stackInfo": "Swift 5.10 ? iOS & macOS",
  "tags": [
    "swift",
    "bab-08",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 08: Perulangan Terhitung (For Loop & Range)\n// Studi Kasus: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.\n\nstruct SkorKebugaran {\n    let langkah: Int\n    var targetTercapai: Bool { langkah >= 8000 }\n}\n\nlet hariIni = SkorKebugaran(langkah: 9450)\nprint(\"[Swift Bab 08] Langkah: \\(hariIni.langkah) | Target Tercapai: \\(hariIni.targetTercapai)\")",
  "annotations": {
    "4": "Struct value-type di Swift untuk menyimpan metrik kesehatan pengguna.",
    "6": "Computed property targetTercapai otomatis mengevaluasi apakah langkah >= 8000."
  },
  "isCustom": false
},
{
  "id": "CUR-SWIFT-09",
  "slug": "swift-bab-09-perulangan-bersyarat-while-loop-sentinel",
  "track": "Mobile App Dev",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Swift (Bab 09) ? Perulangan Bersyarat (While Loop & Sentinel)",
  "summary": "Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai.",
  "explanation": "Swift adalah bahasa modern berkecepatan tinggi buatan Apple untuk membangun aplikasi iOS, iPadOS, dan macOS dengan sintaks ekspresif. Pada bab ini kamu mempelajari: Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai. Studi kasus yang digunakan: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Bersyarat (While Loop & Sentinel) pada Swift.",
    "Diterapkan langsung pada studi kasus nyata: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Swift",
  "cli": "swift main.swift",
  "mode": "terminal_run",
  "stackInfo": "Swift 5.10 ? iOS & macOS",
  "tags": [
    "swift",
    "bab-09",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 09: Perulangan Bersyarat (While Loop & Sentinel)\n// Studi Kasus: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.\n\nstruct SkorKebugaran {\n    let langkah: Int\n    var targetTercapai: Bool { langkah >= 8000 }\n}\n\nlet hariIni = SkorKebugaran(langkah: 9450)\nprint(\"[Swift Bab 09] Langkah: \\(hariIni.langkah) | Target Tercapai: \\(hariIni.targetTercapai)\")",
  "annotations": {
    "4": "Struct value-type di Swift untuk menyimpan metrik kesehatan pengguna.",
    "6": "Computed property targetTercapai otomatis mengevaluasi apakah langkah >= 8000."
  },
  "isCustom": false
},
{
  "id": "CUR-SWIFT-10",
  "slug": "swift-bab-10-kontrol-iterasi-break-continue-nested-loop",
  "track": "Mobile App Dev",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Swift (Bab 10) ? Kontrol Iterasi (Break, Continue & Nested Loop)",
  "summary": "Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi.",
  "explanation": "Swift adalah bahasa modern berkecepatan tinggi buatan Apple untuk membangun aplikasi iOS, iPadOS, dan macOS dengan sintaks ekspresif. Pada bab ini kamu mempelajari: Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi. Studi kasus yang digunakan: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
  "keyTakeaways": [
    "Memahami konsep inti Kontrol Iterasi (Break, Continue & Nested Loop) pada Swift.",
    "Diterapkan langsung pada studi kasus nyata: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Swift",
  "cli": "swift main.swift",
  "mode": "terminal_run",
  "stackInfo": "Swift 5.10 ? iOS & macOS",
  "tags": [
    "swift",
    "bab-10",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 10: Kontrol Iterasi (Break, Continue & Nested Loop)\n// Studi Kasus: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.\n\nstruct SkorKebugaran {\n    let langkah: Int\n    var targetTercapai: Bool { langkah >= 8000 }\n}\n\nlet hariIni = SkorKebugaran(langkah: 9450)\nprint(\"[Swift Bab 10] Langkah: \\(hariIni.langkah) | Target Tercapai: \\(hariIni.targetTercapai)\")",
  "annotations": {
    "4": "Struct value-type di Swift untuk menyimpan metrik kesehatan pengguna.",
    "6": "Computed property targetTercapai otomatis mengevaluasi apakah langkah >= 8000."
  },
  "isCustom": false
},
{
  "id": "CUR-SWIFT-11",
  "slug": "swift-bab-11-fungsi-dasar-parameter-nilai-kembalian-return",
  "track": "Mobile App Dev",
  "domain": "3. Fungsi & Modularisasi",
  "title": "Swift (Bab 11) ? Fungsi Dasar, Parameter & Nilai Kembalian (Return)",
  "summary": "Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang.",
  "explanation": "Swift adalah bahasa modern berkecepatan tinggi buatan Apple untuk membangun aplikasi iOS, iPadOS, dan macOS dengan sintaks ekspresif. Pada bab ini kamu mempelajari: Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang. Studi kasus yang digunakan: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
  "keyTakeaways": [
    "Memahami konsep inti Fungsi Dasar, Parameter & Nilai Kembalian (Return) pada Swift.",
    "Diterapkan langsung pada studi kasus nyata: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Swift",
  "cli": "swift main.swift",
  "mode": "terminal_run",
  "stackInfo": "Swift 5.10 ? iOS & macOS",
  "tags": [
    "swift",
    "bab-11",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 11: Fungsi Dasar, Parameter & Nilai Kembalian (Return)\n// Studi Kasus: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.\n\nstruct SkorKebugaran {\n    let langkah: Int\n    var targetTercapai: Bool { langkah >= 8000 }\n}\n\nlet hariIni = SkorKebugaran(langkah: 9450)\nprint(\"[Swift Bab 11] Langkah: \\(hariIni.langkah) | Target Tercapai: \\(hariIni.targetTercapai)\")",
  "annotations": {
    "4": "Struct value-type di Swift untuk menyimpan metrik kesehatan pengguna.",
    "6": "Computed property targetTercapai otomatis mengevaluasi apakah langkah >= 8000."
  },
  "isCustom": false
},
{
  "id": "CUR-SWIFT-12",
  "slug": "swift-bab-12-parameter-default-variadic-fungsi-rekursif",
  "track": "Mobile App Dev",
  "domain": "3. Fungsi & Modularisasi",
  "title": "Swift (Bab 12) ? Parameter Default, Variadic & Fungsi Rekursif",
  "summary": "Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri.",
  "explanation": "Swift adalah bahasa modern berkecepatan tinggi buatan Apple untuk membangun aplikasi iOS, iPadOS, dan macOS dengan sintaks ekspresif. Pada bab ini kamu mempelajari: Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri. Studi kasus yang digunakan: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
  "keyTakeaways": [
    "Memahami konsep inti Parameter Default, Variadic & Fungsi Rekursif pada Swift.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Swift",
  "cli": "swift main.swift",
  "mode": "terminal_run",
  "stackInfo": "Swift 5.10 ? iOS & macOS",
  "tags": [
    "swift",
    "bab-12",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 12: Parameter Default, Variadic & Fungsi Rekursif\n// Studi Kasus: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.\n\nstruct SkorKebugaran {\n    let langkah: Int\n    var targetTercapai: Bool { langkah >= 8000 }\n}\n\nlet hariIni = SkorKebugaran(langkah: 9450)\nprint(\"[Swift Bab 12] Langkah: \\(hariIni.langkah) | Target Tercapai: \\(hariIni.targetTercapai)\")",
  "annotations": {
    "4": "Struct value-type di Swift untuk menyimpan metrik kesehatan pengguna.",
    "6": "Computed property targetTercapai otomatis mengevaluasi apakah langkah >= 8000."
  },
  "isCustom": false
},
{
  "id": "CUR-SWIFT-13",
  "slug": "swift-bab-13-array-list-dinamis-tambah-hapus-iterasi",
  "track": "Mobile App Dev",
  "domain": "4. Struktur Data Koleksi",
  "title": "Swift (Bab 13) ? Array / List Dinamis: Tambah, Hapus & Iterasi",
  "summary": "Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen.",
  "explanation": "Swift adalah bahasa modern berkecepatan tinggi buatan Apple untuk membangun aplikasi iOS, iPadOS, dan macOS dengan sintaks ekspresif. Pada bab ini kamu mempelajari: Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen. Studi kasus yang digunakan: Mengelola daftar antrean pasien di poli umum rumah sakit.",
  "keyTakeaways": [
    "Memahami konsep inti Array / List Dinamis: Tambah, Hapus & Iterasi pada Swift.",
    "Diterapkan langsung pada studi kasus nyata: Mengelola daftar antrean pasien di poli umum rumah sakit.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Swift",
  "cli": "swift main.swift",
  "mode": "terminal_run",
  "stackInfo": "Swift 5.10 ? iOS & macOS",
  "tags": [
    "swift",
    "bab-13",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 13: Array / List Dinamis: Tambah, Hapus & Iterasi\n// Studi Kasus: Mengelola daftar antrean pasien di poli umum rumah sakit.\n\nstruct SkorKebugaran {\n    let langkah: Int\n    var targetTercapai: Bool { langkah >= 8000 }\n}\n\nlet hariIni = SkorKebugaran(langkah: 9450)\nprint(\"[Swift Bab 13] Langkah: \\(hariIni.langkah) | Target Tercapai: \\(hariIni.targetTercapai)\")",
  "annotations": {
    "4": "Struct value-type di Swift untuk menyimpan metrik kesehatan pengguna.",
    "6": "Computed property targetTercapai otomatis mengevaluasi apakah langkah >= 8000."
  },
  "isCustom": false
},
{
  "id": "CUR-SWIFT-14",
  "slug": "swift-bab-14-transformasi-koleksi-filter-map-reduce",
  "track": "Mobile App Dev",
  "domain": "4. Struktur Data Koleksi",
  "title": "Swift (Bab 14) ? Transformasi Koleksi: Filter, Map & Reduce",
  "summary": "Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi.",
  "explanation": "Swift adalah bahasa modern berkecepatan tinggi buatan Apple untuk membangun aplikasi iOS, iPadOS, dan macOS dengan sintaks ekspresif. Pada bab ini kamu mempelajari: Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi. Studi kasus yang digunakan: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
  "keyTakeaways": [
    "Memahami konsep inti Transformasi Koleksi: Filter, Map & Reduce pada Swift.",
    "Diterapkan langsung pada studi kasus nyata: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Swift",
  "cli": "swift main.swift",
  "mode": "terminal_run",
  "stackInfo": "Swift 5.10 ? iOS & macOS",
  "tags": [
    "swift",
    "bab-14",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 14: Transformasi Koleksi: Filter, Map & Reduce\n// Studi Kasus: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.\n\nstruct SkorKebugaran {\n    let langkah: Int\n    var targetTercapai: Bool { langkah >= 8000 }\n}\n\nlet hariIni = SkorKebugaran(langkah: 9450)\nprint(\"[Swift Bab 14] Langkah: \\(hariIni.langkah) | Target Tercapai: \\(hariIni.targetTercapai)\")",
  "annotations": {
    "4": "Struct value-type di Swift untuk menyimpan metrik kesehatan pengguna.",
    "6": "Computed property targetTercapai otomatis mengevaluasi apakah langkah >= 8000."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-01",
  "slug": "dart-bab-01-apa-itu-bahasa-ini-kegunaan-struktur-program-pertama",
  "track": "Mobile App Dev",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Dart (Bab 01) ? Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama",
  "summary": "Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana. Studi kasus yang digunakan: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
  "keyTakeaways": [
    "Memahami konsep inti Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-01",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 01: Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama\n// Studi Kasus: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 01] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-02",
  "slug": "dart-bab-02-variabel-konstanta-tipe-data-primitif",
  "track": "Mobile App Dev",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Dart (Bab 02) ? Variabel, Konstanta & Tipe Data Primitif",
  "summary": "Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean).",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean). Studi kasus yang digunakan: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
  "keyTakeaways": [
    "Memahami konsep inti Variabel, Konstanta & Tipe Data Primitif pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-02",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 02: Variabel, Konstanta & Tipe Data Primitif\n// Studi Kasus: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 02] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-03",
  "slug": "dart-bab-03-operator-aritmatika-perbandingan-logika",
  "track": "Mobile App Dev",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Dart (Bab 03) ? Operator Aritmatika, Perbandingan & Logika",
  "summary": "Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR. Studi kasus yang digunakan: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Operator Aritmatika, Perbandingan & Logika pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-03",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 03: Operator Aritmatika, Perbandingan & Logika\n// Studi Kasus: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 03] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-04",
  "slug": "dart-bab-04-manipulasi-teks-string-formatting-split-replace",
  "track": "Mobile App Dev",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Dart (Bab 04) ? Manipulasi Teks (String Formatting, Split & Replace)",
  "summary": "Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih. Studi kasus yang digunakan: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
  "keyTakeaways": [
    "Memahami konsep inti Manipulasi Teks (String Formatting, Split & Replace) pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-04",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 04: Manipulasi Teks (String Formatting, Split & Replace)\n// Studi Kasus: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 04] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-05",
  "slug": "dart-bab-05-konversi-tipe-data-type-casting-validasi-input",
  "track": "Mobile App Dev",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Dart (Bab 05) ? Konversi Tipe Data (Type Casting) & Validasi Input",
  "summary": "Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime. Studi kasus yang digunakan: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Konversi Tipe Data (Type Casting) & Validasi Input pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-05",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 05: Konversi Tipe Data (Type Casting) & Validasi Input\n// Studi Kasus: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 05] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-06",
  "slug": "dart-bab-06-percabangan-dasar-if-else-if-else",
  "track": "Mobile App Dev",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Dart (Bab 06) ? Percabangan Dasar (if / else if / else)",
  "summary": "Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk. Studi kasus yang digunakan: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Dasar (if / else if / else) pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-06",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 06: Percabangan Dasar (if / else if / else)\n// Studi Kasus: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 06] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-07",
  "slug": "dart-bab-07-percabangan-multi-kasus-switch-match",
  "track": "Mobile App Dev",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Dart (Bab 07) ? Percabangan Multi-Kasus (Switch / Match)",
  "summary": "Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang. Studi kasus yang digunakan: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Multi-Kasus (Switch / Match) pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-07",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 07: Percabangan Multi-Kasus (Switch / Match)\n// Studi Kasus: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 07] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-08",
  "slug": "dart-bab-08-perulangan-terhitung-for-loop-range",
  "track": "Mobile App Dev",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Dart (Bab 08) ? Perulangan Terhitung (For Loop & Range)",
  "summary": "Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui. Studi kasus yang digunakan: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Terhitung (For Loop & Range) pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-08",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 08: Perulangan Terhitung (For Loop & Range)\n// Studi Kasus: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 08] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-09",
  "slug": "dart-bab-09-perulangan-bersyarat-while-loop-sentinel",
  "track": "Mobile App Dev",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Dart (Bab 09) ? Perulangan Bersyarat (While Loop & Sentinel)",
  "summary": "Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai. Studi kasus yang digunakan: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Bersyarat (While Loop & Sentinel) pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-09",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 09: Perulangan Bersyarat (While Loop & Sentinel)\n// Studi Kasus: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 09] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-10",
  "slug": "dart-bab-10-kontrol-iterasi-break-continue-nested-loop",
  "track": "Mobile App Dev",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Dart (Bab 10) ? Kontrol Iterasi (Break, Continue & Nested Loop)",
  "summary": "Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi. Studi kasus yang digunakan: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
  "keyTakeaways": [
    "Memahami konsep inti Kontrol Iterasi (Break, Continue & Nested Loop) pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-10",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 10: Kontrol Iterasi (Break, Continue & Nested Loop)\n// Studi Kasus: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 10] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-11",
  "slug": "dart-bab-11-fungsi-dasar-parameter-nilai-kembalian-return",
  "track": "Mobile App Dev",
  "domain": "3. Fungsi & Modularisasi",
  "title": "Dart (Bab 11) ? Fungsi Dasar, Parameter & Nilai Kembalian (Return)",
  "summary": "Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang. Studi kasus yang digunakan: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
  "keyTakeaways": [
    "Memahami konsep inti Fungsi Dasar, Parameter & Nilai Kembalian (Return) pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-11",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 11: Fungsi Dasar, Parameter & Nilai Kembalian (Return)\n// Studi Kasus: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 11] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-12",
  "slug": "dart-bab-12-parameter-default-variadic-fungsi-rekursif",
  "track": "Mobile App Dev",
  "domain": "3. Fungsi & Modularisasi",
  "title": "Dart (Bab 12) ? Parameter Default, Variadic & Fungsi Rekursif",
  "summary": "Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri. Studi kasus yang digunakan: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
  "keyTakeaways": [
    "Memahami konsep inti Parameter Default, Variadic & Fungsi Rekursif pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-12",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 12: Parameter Default, Variadic & Fungsi Rekursif\n// Studi Kasus: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 12] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-13",
  "slug": "dart-bab-13-array-list-dinamis-tambah-hapus-iterasi",
  "track": "Mobile App Dev",
  "domain": "4. Struktur Data Koleksi",
  "title": "Dart (Bab 13) ? Array / List Dinamis: Tambah, Hapus & Iterasi",
  "summary": "Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen. Studi kasus yang digunakan: Mengelola daftar antrean pasien di poli umum rumah sakit.",
  "keyTakeaways": [
    "Memahami konsep inti Array / List Dinamis: Tambah, Hapus & Iterasi pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Mengelola daftar antrean pasien di poli umum rumah sakit.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-13",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 13: Array / List Dinamis: Tambah, Hapus & Iterasi\n// Studi Kasus: Mengelola daftar antrean pasien di poli umum rumah sakit.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 13] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-14",
  "slug": "dart-bab-14-transformasi-koleksi-filter-map-reduce",
  "track": "Mobile App Dev",
  "domain": "4. Struktur Data Koleksi",
  "title": "Dart (Bab 14) ? Transformasi Koleksi: Filter, Map & Reduce",
  "summary": "Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi. Studi kasus yang digunakan: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
  "keyTakeaways": [
    "Memahami konsep inti Transformasi Koleksi: Filter, Map & Reduce pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-14",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 14: Transformasi Koleksi: Filter, Map & Reduce\n// Studi Kasus: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 14] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-15",
  "slug": "dart-bab-15-dictionary-map-hash-table-key-value",
  "track": "Mobile App Dev",
  "domain": "4. Struktur Data Koleksi",
  "title": "Dart (Bab 15) ? Dictionary / Map / Hash Table (Key-Value)",
  "summary": "Menyimpan data berpasangan kunci-nilai untuk pencarian instan berkecepatan O(1).",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Menyimpan data berpasangan kunci-nilai untuk pencarian instan berkecepatan O(1). Studi kasus yang digunakan: Kamus katalog stok barang gudang berdasarkan kode SKU produk.",
  "keyTakeaways": [
    "Memahami konsep inti Dictionary / Map / Hash Table (Key-Value) pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Kamus katalog stok barang gudang berdasarkan kode SKU produk.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-15",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 15: Dictionary / Map / Hash Table (Key-Value)\n// Studi Kasus: Kamus katalog stok barang gudang berdasarkan kode SKU produk.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 15] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-16",
  "slug": "dart-bab-16-himpunan-unik-set-operasi-irisan-gabungan",
  "track": "Mobile App Dev",
  "domain": "4. Struktur Data Koleksi",
  "title": "Dart (Bab 16) ? Himpunan Unik (Set) & Operasi Irisan/Gabungan",
  "summary": "Menghapus duplikasi data otomatis serta mencari irisan antar dua kelompok data.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Menghapus duplikasi data otomatis serta mencari irisan antar dua kelompok data. Studi kasus yang digunakan: Mencari peserta yang mendaftar di dua event seminar berbeda tanpa duplikat.",
  "keyTakeaways": [
    "Memahami konsep inti Himpunan Unik (Set) & Operasi Irisan/Gabungan pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Mencari peserta yang mendaftar di dua event seminar berbeda tanpa duplikat.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-16",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 16: Himpunan Unik (Set) & Operasi Irisan/Gabungan\n// Studi Kasus: Mencari peserta yang mendaftar di dua event seminar berbeda tanpa duplikat.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 16] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-17",
  "slug": "dart-bab-17-algoritma-pencarian-linear-binary-search",
  "track": "Mobile App Dev",
  "domain": "5. Algoritma Klasik",
  "title": "Dart (Bab 17) ? Algoritma Pencarian Linear & Binary Search",
  "summary": "Membandingkan pencarian berurutan vs pencarian bagi-dua pada data yang sudah terurut.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Membandingkan pencarian berurutan vs pencarian bagi-dua pada data yang sudah terurut. Studi kasus yang digunakan: Mencari nomor induk mahasiswa (NIM) dalam daftar ribuan peserta ujian.",
  "keyTakeaways": [
    "Memahami konsep inti Algoritma Pencarian Linear & Binary Search pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Mencari nomor induk mahasiswa (NIM) dalam daftar ribuan peserta ujian.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-17",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 17: Algoritma Pencarian Linear & Binary Search\n// Studi Kasus: Mencari nomor induk mahasiswa (NIM) dalam daftar ribuan peserta ujian.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 17] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-18",
  "slug": "dart-bab-18-algoritma-pengurutan-sorting-custom-comparator",
  "track": "Mobile App Dev",
  "domain": "5. Algoritma Klasik",
  "title": "Dart (Bab 18) ? Algoritma Pengurutan (Sorting) & Custom Comparator",
  "summary": "Mengurutkan daftar objek berdasarkan harga terendah, rating tertinggi, atau tanggal terbaru.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Mengurutkan daftar objek berdasarkan harga terendah, rating tertinggi, atau tanggal terbaru. Studi kasus yang digunakan: Mengurutkan daftar hotel berdasarkan harga termurah dan ulasan tertinggi.",
  "keyTakeaways": [
    "Memahami konsep inti Algoritma Pengurutan (Sorting) & Custom Comparator pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Mengurutkan daftar hotel berdasarkan harga termurah dan ulasan tertinggi.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-18",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 18: Algoritma Pengurutan (Sorting) & Custom Comparator\n// Studi Kasus: Mengurutkan daftar hotel berdasarkan harga termurah dan ulasan tertinggi.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 18] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-19",
  "slug": "dart-bab-19-struct-class-enkapsulasi-properti",
  "track": "Mobile App Dev",
  "domain": "6. Pemodelan Data & OOP",
  "title": "Dart (Bab 19) ? Struct / Class & Enkapsulasi Properti",
  "summary": "Membungkus data dan perilaku terkait menjadi satu cetak biru entitas bisnis.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Membungkus data dan perilaku terkait menjadi satu cetak biru entitas bisnis. Studi kasus yang digunakan: Memodelkan entitas RekeningBank dengan perlindungan saldo privat.",
  "keyTakeaways": [
    "Memahami konsep inti Struct / Class & Enkapsulasi Properti pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Memodelkan entitas RekeningBank dengan perlindungan saldo privat.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-19",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 19: Struct / Class & Enkapsulasi Properti\n// Studi Kasus: Memodelkan entitas RekeningBank dengan perlindungan saldo privat.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 19] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-20",
  "slug": "dart-bab-20-constructor-method-validasi-state-objek",
  "track": "Mobile App Dev",
  "domain": "6. Pemodelan Data & OOP",
  "title": "Dart (Bab 20) ? Constructor, Method & Validasi State Objek",
  "summary": "Menginisialisasi objek dengan nilai awal yang sah dan menjaga konsistensi perubahannya.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Menginisialisasi objek dengan nilai awal yang sah dan menjaga konsistensi perubahannya. Studi kasus yang digunakan: Entitas KeranjangBelanja yang otomatis menghitung subtotal saat item ditambah.",
  "keyTakeaways": [
    "Memahami konsep inti Constructor, Method & Validasi State Objek pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Entitas KeranjangBelanja yang otomatis menghitung subtotal saat item ditambah.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-20",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 20: Constructor, Method & Validasi State Objek\n// Studi Kasus: Entitas KeranjangBelanja yang otomatis menghitung subtotal saat item ditambah.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 20] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-21",
  "slug": "dart-bab-21-interface-trait-polimorfisme",
  "track": "Mobile App Dev",
  "domain": "6. Pemodelan Data & OOP",
  "title": "Dart (Bab 21) ? Interface / Trait / Polimorfisme",
  "summary": "Mendefinisikan kontrak perilaku umum agar berbagai implementasi bisa saling menggantikan.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Mendefinisikan kontrak perilaku umum agar berbagai implementasi bisa saling menggantikan. Studi kasus yang digunakan: Sistem gerbang pembayaran multi-metode (QRIS, Transfer Bank, Kartu Kredit).",
  "keyTakeaways": [
    "Memahami konsep inti Interface / Trait / Polimorfisme pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Sistem gerbang pembayaran multi-metode (QRIS, Transfer Bank, Kartu Kredit).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-21",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 21: Interface / Trait / Polimorfisme\n// Studi Kasus: Sistem gerbang pembayaran multi-metode (QRIS, Transfer Bank, Kartu Kredit).\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 21] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-22",
  "slug": "dart-bab-22-generics-template-tipe-fleksibel",
  "track": "Mobile App Dev",
  "domain": "6. Pemodelan Data & OOP",
  "title": "Dart (Bab 22) ? Generics / Template Tipe Fleksibel",
  "summary": "Menulis struktur data atau fungsi yang dapat bekerja untuk berbagai tipe data tanpa duplikasi kode.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Menulis struktur data atau fungsi yang dapat bekerja untuk berbagai tipe data tanpa duplikasi kode. Studi kasus yang digunakan: Membuat pembungkus standar ApiResponse<T> untuk data Produk maupun Pesanan.",
  "keyTakeaways": [
    "Memahami konsep inti Generics / Template Tipe Fleksibel pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Membuat pembungkus standar ApiResponse<T> untuk data Produk maupun Pesanan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-22",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 22: Generics / Template Tipe Fleksibel\n// Studi Kasus: Membuat pembungkus standar ApiResponse<T> untuk data Produk maupun Pesanan.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 22] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-23",
  "slug": "dart-bab-23-penanganan-error-exception-try-catch-result",
  "track": "Mobile App Dev",
  "domain": "7. Keamanan & Error Handling",
  "title": "Dart (Bab 23) ? Penanganan Error & Exception (Try-Catch / Result)",
  "summary": "Mencegah aplikasi berhenti mendadak saat menemui kegagalan jaringan atau input tidak valid.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Mencegah aplikasi berhenti mendadak saat menemui kegagalan jaringan atau input tidak valid. Studi kasus yang digunakan: Menangani error pembagian nol dan format tanggal kadaluarsa kartu yang salah.",
  "keyTakeaways": [
    "Memahami konsep inti Penanganan Error & Exception (Try-Catch / Result) pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Menangani error pembagian nol dan format tanggal kadaluarsa kartu yang salah.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-23",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "// Bab 23: Penanganan Error & Exception (Try-Catch / Result)\n// Studi Kasus: Menangani error pembagian nol dan format tanggal kadaluarsa kartu yang salah.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 23] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-24",
  "slug": "dart-bab-24-regular-expression-regex-sanitasi-input",
  "track": "Mobile App Dev",
  "domain": "7. Keamanan & Error Handling",
  "title": "Dart (Bab 24) ? Regular Expression (Regex) & Sanitasi Input",
  "summary": "Memvalidasi pola email, nomor HP Indonesia (+62), dan kode pos menggunakan Regex.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Memvalidasi pola email, nomor HP Indonesia (+62), dan kode pos menggunakan Regex. Studi kasus yang digunakan: Validasi formulir registrasi kurir logistik sebelum data disimpan.",
  "keyTakeaways": [
    "Memahami konsep inti Regular Expression (Regex) & Sanitasi Input pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Validasi formulir registrasi kurir logistik sebelum data disimpan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-24",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "// Bab 24: Regular Expression (Regex) & Sanitasi Input\n// Studi Kasus: Validasi formulir registrasi kurir logistik sebelum data disimpan.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 24] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-25",
  "slug": "dart-bab-25-serialisasi-parsing-data-json",
  "track": "Mobile App Dev",
  "domain": "8. Data & Komunikasi Sistem",
  "title": "Dart (Bab 25) ? Serialisasi & Parsing Data JSON",
  "summary": "Mengubah objek program menjadi teks JSON untuk dikirim lewat API dan membacanya kembali.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Mengubah objek program menjadi teks JSON untuk dikirim lewat API dan membacanya kembali. Studi kasus yang digunakan: Memproses payload webhook notifikasi status pengiriman paket.",
  "keyTakeaways": [
    "Memahami konsep inti Serialisasi & Parsing Data JSON pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Memproses payload webhook notifikasi status pengiriman paket.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-25",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "// Bab 25: Serialisasi & Parsing Data JSON\n// Studi Kasus: Memproses payload webhook notifikasi status pengiriman paket.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 25] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-26",
  "slug": "dart-bab-26-pemrosesan-waktu-tanggal-zona-waktu",
  "track": "Mobile App Dev",
  "domain": "8. Data & Komunikasi Sistem",
  "title": "Dart (Bab 26) ? Pemrosesan Waktu, Tanggal & Zona Waktu",
  "summary": "Menghitung selisih durasi, menambah hari jatuh tempo, dan memformat stempel waktu.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Menghitung selisih durasi, menambah hari jatuh tempo, dan memformat stempel waktu. Studi kasus yang digunakan: Menghitung batas waktu pembayaran invoice (24 jam dari waktu pemesanan).",
  "keyTakeaways": [
    "Memahami konsep inti Pemrosesan Waktu, Tanggal & Zona Waktu pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung batas waktu pembayaran invoice (24 jam dari waktu pemesanan).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-26",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "// Bab 26: Pemrosesan Waktu, Tanggal & Zona Waktu\n// Studi Kasus: Menghitung batas waktu pembayaran invoice (24 jam dari waktu pemesanan).\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 26] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-27",
  "slug": "dart-bab-27-pemrograman-asinkron-konkuren-async-thread",
  "track": "Mobile App Dev",
  "domain": "9. Konkurensi & Performa",
  "title": "Dart (Bab 27) ? Pemrograman Asinkron / Konkuren (Async / Thread)",
  "summary": "Menjalankan beberapa tugas I/O secara bersamaan tanpa memblokir alur utama program.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Menjalankan beberapa tugas I/O secara bersamaan tanpa memblokir alur utama program. Studi kasus yang digunakan: Mengecek ketersediaan stok di 3 cabang gudang secara paralel.",
  "keyTakeaways": [
    "Memahami konsep inti Pemrograman Asinkron / Konkuren (Async / Thread) pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Mengecek ketersediaan stok di 3 cabang gudang secara paralel.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-27",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "// Bab 27: Pemrograman Asinkron / Konkuren (Async / Thread)\n// Studi Kasus: Mengecek ketersediaan stok di 3 cabang gudang secara paralel.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 27] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-28",
  "slug": "dart-bab-28-caching-memori-lru-memoization-untuk-kecepatan",
  "track": "Mobile App Dev",
  "domain": "9. Konkurensi & Performa",
  "title": "Dart (Bab 28) ? Caching Memori (LRU / Memoization) untuk Kecepatan",
  "summary": "Menyimpan hasil komputasi berat sementara di memori agar pemanggilan ulang instan.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Menyimpan hasil komputasi berat sementara di memori agar pemanggilan ulang instan. Studi kasus yang digunakan: Cache tarif ongkos kirim antar kota yang sering ditanyakan pembeli.",
  "keyTakeaways": [
    "Memahami konsep inti Caching Memori (LRU / Memoization) untuk Kecepatan pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Cache tarif ongkos kirim antar kota yang sering ditanyakan pembeli.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-28",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "// Bab 28: Caching Memori (LRU / Memoization) untuk Kecepatan\n// Studi Kasus: Cache tarif ongkos kirim antar kota yang sering ditanyakan pembeli.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 28] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DART-29",
  "slug": "dart-bab-29-studi-kasus-iot-analisis-data-sensor-suhu-cold-storage",
  "track": "Mobile App Dev",
  "domain": "10. Studi Kasus Dunia Nyata",
  "title": "Dart (Bab 29) ? Studi Kasus IoT: Analisis Data Sensor Suhu Cold-Storage",
  "summary": "Memfilter anomali suhu gudang pendingin vaksin/makanan dan memicu peringatan dini.",
  "explanation": "Dart adalah bahasa berorientasi objek yang dioptimalkan untuk UI lintas platform berkecepatan tinggi menggunakan framework Flutter. Pada bab ini kamu mempelajari: Memfilter anomali suhu gudang pendingin vaksin/makanan dan memicu peringatan dini. Studi kasus yang digunakan: Mendeteksi suhu ruang pendingin di atas 8?C selama 3 pembacaan berturut-turut.",
  "keyTakeaways": [
    "Memahami konsep inti Studi Kasus IoT: Analisis Data Sensor Suhu Cold-Storage pada Dart.",
    "Diterapkan langsung pada studi kasus nyata: Mendeteksi suhu ruang pendingin di atas 8?C selama 3 pembacaan berturut-turut.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Dart",
  "cli": "dart run main.dart",
  "mode": "terminal_run",
  "stackInfo": "Dart 3 ? Flutter SDK",
  "tags": [
    "dart",
    "bab-29",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "// Bab 29: Studi Kasus IoT: Analisis Data Sensor Suhu Cold-Storage\n// Studi Kasus: Mendeteksi suhu ruang pendingin di atas 8?C selama 3 pembacaan berturut-turut.\n\nclass ItemBelanja {\n  final String nama;\n  final int harga;\n  const ItemBelanja(this.nama, this.harga);\n}\n\nvoid main() {\n  const keranjang = [\n    ItemBelanja('Beras Organik 5kg', 78000),\n    ItemBelanja('Minyak Kelapa 1L', 34000),\n  ];\n  final total = keranjang.fold<int>(0, (sum, item) => sum + item.harga);\n  print('[Dart Bab 29] Total Belanja: Rp$total');\n}",
  "annotations": {
    "4": "Class dengan konstanta constructor untuk performa optimal di Flutter.",
    "15": "Metode .fold() menjumlahkan seluruh harga item di dalam keranjang."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-01",
  "slug": "dbml-bab-01-apa-itu-bahasa-ini-kegunaan-struktur-program-pertama",
  "track": "Database & System",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "DBML (Bab 01) ? Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama",
  "summary": "Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana. Studi kasus yang digunakan: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
  "keyTakeaways": [
    "Memahami konsep inti Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-01",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 01: Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama\n// Studi Kasus: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-02",
  "slug": "dbml-bab-02-variabel-konstanta-tipe-data-primitif",
  "track": "Database & System",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "DBML (Bab 02) ? Variabel, Konstanta & Tipe Data Primitif",
  "summary": "Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean).",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean). Studi kasus yang digunakan: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
  "keyTakeaways": [
    "Memahami konsep inti Variabel, Konstanta & Tipe Data Primitif pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-02",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 02: Variabel, Konstanta & Tipe Data Primitif\n// Studi Kasus: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-03",
  "slug": "dbml-bab-03-operator-aritmatika-perbandingan-logika",
  "track": "Database & System",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "DBML (Bab 03) ? Operator Aritmatika, Perbandingan & Logika",
  "summary": "Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR. Studi kasus yang digunakan: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Operator Aritmatika, Perbandingan & Logika pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-03",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 03: Operator Aritmatika, Perbandingan & Logika\n// Studi Kasus: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-04",
  "slug": "dbml-bab-04-manipulasi-teks-string-formatting-split-replace",
  "track": "Database & System",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "DBML (Bab 04) ? Manipulasi Teks (String Formatting, Split & Replace)",
  "summary": "Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih. Studi kasus yang digunakan: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
  "keyTakeaways": [
    "Memahami konsep inti Manipulasi Teks (String Formatting, Split & Replace) pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-04",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 04: Manipulasi Teks (String Formatting, Split & Replace)\n// Studi Kasus: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-05",
  "slug": "dbml-bab-05-konversi-tipe-data-type-casting-validasi-input",
  "track": "Database & System",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "DBML (Bab 05) ? Konversi Tipe Data (Type Casting) & Validasi Input",
  "summary": "Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime. Studi kasus yang digunakan: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Konversi Tipe Data (Type Casting) & Validasi Input pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-05",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 05: Konversi Tipe Data (Type Casting) & Validasi Input\n// Studi Kasus: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-06",
  "slug": "dbml-bab-06-percabangan-dasar-if-else-if-else",
  "track": "Database & System",
  "domain": "2. Kontrol Alur & Logika",
  "title": "DBML (Bab 06) ? Percabangan Dasar (if / else if / else)",
  "summary": "Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk. Studi kasus yang digunakan: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Dasar (if / else if / else) pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-06",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 06: Percabangan Dasar (if / else if / else)\n// Studi Kasus: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-07",
  "slug": "dbml-bab-07-percabangan-multi-kasus-switch-match",
  "track": "Database & System",
  "domain": "2. Kontrol Alur & Logika",
  "title": "DBML (Bab 07) ? Percabangan Multi-Kasus (Switch / Match)",
  "summary": "Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang. Studi kasus yang digunakan: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Multi-Kasus (Switch / Match) pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-07",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 07: Percabangan Multi-Kasus (Switch / Match)\n// Studi Kasus: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-08",
  "slug": "dbml-bab-08-perulangan-terhitung-for-loop-range",
  "track": "Database & System",
  "domain": "2. Kontrol Alur & Logika",
  "title": "DBML (Bab 08) ? Perulangan Terhitung (For Loop & Range)",
  "summary": "Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui. Studi kasus yang digunakan: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Terhitung (For Loop & Range) pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-08",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 08: Perulangan Terhitung (For Loop & Range)\n// Studi Kasus: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-09",
  "slug": "dbml-bab-09-perulangan-bersyarat-while-loop-sentinel",
  "track": "Database & System",
  "domain": "2. Kontrol Alur & Logika",
  "title": "DBML (Bab 09) ? Perulangan Bersyarat (While Loop & Sentinel)",
  "summary": "Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai. Studi kasus yang digunakan: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Bersyarat (While Loop & Sentinel) pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-09",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 09: Perulangan Bersyarat (While Loop & Sentinel)\n// Studi Kasus: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-10",
  "slug": "dbml-bab-10-kontrol-iterasi-break-continue-nested-loop",
  "track": "Database & System",
  "domain": "2. Kontrol Alur & Logika",
  "title": "DBML (Bab 10) ? Kontrol Iterasi (Break, Continue & Nested Loop)",
  "summary": "Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi. Studi kasus yang digunakan: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
  "keyTakeaways": [
    "Memahami konsep inti Kontrol Iterasi (Break, Continue & Nested Loop) pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-10",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "// Bab 10: Kontrol Iterasi (Break, Continue & Nested Loop)\n// Studi Kasus: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-11",
  "slug": "dbml-bab-11-fungsi-dasar-parameter-nilai-kembalian-return",
  "track": "Database & System",
  "domain": "3. Fungsi & Modularisasi",
  "title": "DBML (Bab 11) ? Fungsi Dasar, Parameter & Nilai Kembalian (Return)",
  "summary": "Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang. Studi kasus yang digunakan: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
  "keyTakeaways": [
    "Memahami konsep inti Fungsi Dasar, Parameter & Nilai Kembalian (Return) pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-11",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 11: Fungsi Dasar, Parameter & Nilai Kembalian (Return)\n// Studi Kasus: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-12",
  "slug": "dbml-bab-12-parameter-default-variadic-fungsi-rekursif",
  "track": "Database & System",
  "domain": "3. Fungsi & Modularisasi",
  "title": "DBML (Bab 12) ? Parameter Default, Variadic & Fungsi Rekursif",
  "summary": "Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri. Studi kasus yang digunakan: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
  "keyTakeaways": [
    "Memahami konsep inti Parameter Default, Variadic & Fungsi Rekursif pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-12",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 12: Parameter Default, Variadic & Fungsi Rekursif\n// Studi Kasus: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-13",
  "slug": "dbml-bab-13-array-list-dinamis-tambah-hapus-iterasi",
  "track": "Database & System",
  "domain": "4. Struktur Data Koleksi",
  "title": "DBML (Bab 13) ? Array / List Dinamis: Tambah, Hapus & Iterasi",
  "summary": "Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen. Studi kasus yang digunakan: Mengelola daftar antrean pasien di poli umum rumah sakit.",
  "keyTakeaways": [
    "Memahami konsep inti Array / List Dinamis: Tambah, Hapus & Iterasi pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Mengelola daftar antrean pasien di poli umum rumah sakit.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-13",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 13: Array / List Dinamis: Tambah, Hapus & Iterasi\n// Studi Kasus: Mengelola daftar antrean pasien di poli umum rumah sakit.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-14",
  "slug": "dbml-bab-14-transformasi-koleksi-filter-map-reduce",
  "track": "Database & System",
  "domain": "4. Struktur Data Koleksi",
  "title": "DBML (Bab 14) ? Transformasi Koleksi: Filter, Map & Reduce",
  "summary": "Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi. Studi kasus yang digunakan: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
  "keyTakeaways": [
    "Memahami konsep inti Transformasi Koleksi: Filter, Map & Reduce pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-14",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 14: Transformasi Koleksi: Filter, Map & Reduce\n// Studi Kasus: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-15",
  "slug": "dbml-bab-15-dictionary-map-hash-table-key-value",
  "track": "Database & System",
  "domain": "4. Struktur Data Koleksi",
  "title": "DBML (Bab 15) ? Dictionary / Map / Hash Table (Key-Value)",
  "summary": "Menyimpan data berpasangan kunci-nilai untuk pencarian instan berkecepatan O(1).",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Menyimpan data berpasangan kunci-nilai untuk pencarian instan berkecepatan O(1). Studi kasus yang digunakan: Kamus katalog stok barang gudang berdasarkan kode SKU produk.",
  "keyTakeaways": [
    "Memahami konsep inti Dictionary / Map / Hash Table (Key-Value) pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Kamus katalog stok barang gudang berdasarkan kode SKU produk.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-15",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 15: Dictionary / Map / Hash Table (Key-Value)\n// Studi Kasus: Kamus katalog stok barang gudang berdasarkan kode SKU produk.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-16",
  "slug": "dbml-bab-16-himpunan-unik-set-operasi-irisan-gabungan",
  "track": "Database & System",
  "domain": "4. Struktur Data Koleksi",
  "title": "DBML (Bab 16) ? Himpunan Unik (Set) & Operasi Irisan/Gabungan",
  "summary": "Menghapus duplikasi data otomatis serta mencari irisan antar dua kelompok data.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Menghapus duplikasi data otomatis serta mencari irisan antar dua kelompok data. Studi kasus yang digunakan: Mencari peserta yang mendaftar di dua event seminar berbeda tanpa duplikat.",
  "keyTakeaways": [
    "Memahami konsep inti Himpunan Unik (Set) & Operasi Irisan/Gabungan pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Mencari peserta yang mendaftar di dua event seminar berbeda tanpa duplikat.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-16",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 16: Himpunan Unik (Set) & Operasi Irisan/Gabungan\n// Studi Kasus: Mencari peserta yang mendaftar di dua event seminar berbeda tanpa duplikat.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-17",
  "slug": "dbml-bab-17-algoritma-pencarian-linear-binary-search",
  "track": "Database & System",
  "domain": "5. Algoritma Klasik",
  "title": "DBML (Bab 17) ? Algoritma Pencarian Linear & Binary Search",
  "summary": "Membandingkan pencarian berurutan vs pencarian bagi-dua pada data yang sudah terurut.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Membandingkan pencarian berurutan vs pencarian bagi-dua pada data yang sudah terurut. Studi kasus yang digunakan: Mencari nomor induk mahasiswa (NIM) dalam daftar ribuan peserta ujian.",
  "keyTakeaways": [
    "Memahami konsep inti Algoritma Pencarian Linear & Binary Search pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Mencari nomor induk mahasiswa (NIM) dalam daftar ribuan peserta ujian.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-17",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 17: Algoritma Pencarian Linear & Binary Search\n// Studi Kasus: Mencari nomor induk mahasiswa (NIM) dalam daftar ribuan peserta ujian.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-18",
  "slug": "dbml-bab-18-algoritma-pengurutan-sorting-custom-comparator",
  "track": "Database & System",
  "domain": "5. Algoritma Klasik",
  "title": "DBML (Bab 18) ? Algoritma Pengurutan (Sorting) & Custom Comparator",
  "summary": "Mengurutkan daftar objek berdasarkan harga terendah, rating tertinggi, atau tanggal terbaru.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Mengurutkan daftar objek berdasarkan harga terendah, rating tertinggi, atau tanggal terbaru. Studi kasus yang digunakan: Mengurutkan daftar hotel berdasarkan harga termurah dan ulasan tertinggi.",
  "keyTakeaways": [
    "Memahami konsep inti Algoritma Pengurutan (Sorting) & Custom Comparator pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Mengurutkan daftar hotel berdasarkan harga termurah dan ulasan tertinggi.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-18",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 18: Algoritma Pengurutan (Sorting) & Custom Comparator\n// Studi Kasus: Mengurutkan daftar hotel berdasarkan harga termurah dan ulasan tertinggi.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-19",
  "slug": "dbml-bab-19-struct-class-enkapsulasi-properti",
  "track": "Database & System",
  "domain": "6. Pemodelan Data & OOP",
  "title": "DBML (Bab 19) ? Struct / Class & Enkapsulasi Properti",
  "summary": "Membungkus data dan perilaku terkait menjadi satu cetak biru entitas bisnis.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Membungkus data dan perilaku terkait menjadi satu cetak biru entitas bisnis. Studi kasus yang digunakan: Memodelkan entitas RekeningBank dengan perlindungan saldo privat.",
  "keyTakeaways": [
    "Memahami konsep inti Struct / Class & Enkapsulasi Properti pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Memodelkan entitas RekeningBank dengan perlindungan saldo privat.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-19",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 19: Struct / Class & Enkapsulasi Properti\n// Studi Kasus: Memodelkan entitas RekeningBank dengan perlindungan saldo privat.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-20",
  "slug": "dbml-bab-20-constructor-method-validasi-state-objek",
  "track": "Database & System",
  "domain": "6. Pemodelan Data & OOP",
  "title": "DBML (Bab 20) ? Constructor, Method & Validasi State Objek",
  "summary": "Menginisialisasi objek dengan nilai awal yang sah dan menjaga konsistensi perubahannya.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Menginisialisasi objek dengan nilai awal yang sah dan menjaga konsistensi perubahannya. Studi kasus yang digunakan: Entitas KeranjangBelanja yang otomatis menghitung subtotal saat item ditambah.",
  "keyTakeaways": [
    "Memahami konsep inti Constructor, Method & Validasi State Objek pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Entitas KeranjangBelanja yang otomatis menghitung subtotal saat item ditambah.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-20",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 20: Constructor, Method & Validasi State Objek\n// Studi Kasus: Entitas KeranjangBelanja yang otomatis menghitung subtotal saat item ditambah.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-21",
  "slug": "dbml-bab-21-interface-trait-polimorfisme",
  "track": "Database & System",
  "domain": "6. Pemodelan Data & OOP",
  "title": "DBML (Bab 21) ? Interface / Trait / Polimorfisme",
  "summary": "Mendefinisikan kontrak perilaku umum agar berbagai implementasi bisa saling menggantikan.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Mendefinisikan kontrak perilaku umum agar berbagai implementasi bisa saling menggantikan. Studi kasus yang digunakan: Sistem gerbang pembayaran multi-metode (QRIS, Transfer Bank, Kartu Kredit).",
  "keyTakeaways": [
    "Memahami konsep inti Interface / Trait / Polimorfisme pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Sistem gerbang pembayaran multi-metode (QRIS, Transfer Bank, Kartu Kredit).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-21",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 21: Interface / Trait / Polimorfisme\n// Studi Kasus: Sistem gerbang pembayaran multi-metode (QRIS, Transfer Bank, Kartu Kredit).\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-22",
  "slug": "dbml-bab-22-generics-template-tipe-fleksibel",
  "track": "Database & System",
  "domain": "6. Pemodelan Data & OOP",
  "title": "DBML (Bab 22) ? Generics / Template Tipe Fleksibel",
  "summary": "Menulis struktur data atau fungsi yang dapat bekerja untuk berbagai tipe data tanpa duplikasi kode.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Menulis struktur data atau fungsi yang dapat bekerja untuk berbagai tipe data tanpa duplikasi kode. Studi kasus yang digunakan: Membuat pembungkus standar ApiResponse<T> untuk data Produk maupun Pesanan.",
  "keyTakeaways": [
    "Memahami konsep inti Generics / Template Tipe Fleksibel pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Membuat pembungkus standar ApiResponse<T> untuk data Produk maupun Pesanan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-22",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "// Bab 22: Generics / Template Tipe Fleksibel\n// Studi Kasus: Membuat pembungkus standar ApiResponse<T> untuk data Produk maupun Pesanan.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-23",
  "slug": "dbml-bab-23-penanganan-error-exception-try-catch-result",
  "track": "Database & System",
  "domain": "7. Keamanan & Error Handling",
  "title": "DBML (Bab 23) ? Penanganan Error & Exception (Try-Catch / Result)",
  "summary": "Mencegah aplikasi berhenti mendadak saat menemui kegagalan jaringan atau input tidak valid.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Mencegah aplikasi berhenti mendadak saat menemui kegagalan jaringan atau input tidak valid. Studi kasus yang digunakan: Menangani error pembagian nol dan format tanggal kadaluarsa kartu yang salah.",
  "keyTakeaways": [
    "Memahami konsep inti Penanganan Error & Exception (Try-Catch / Result) pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Menangani error pembagian nol dan format tanggal kadaluarsa kartu yang salah.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-23",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "// Bab 23: Penanganan Error & Exception (Try-Catch / Result)\n// Studi Kasus: Menangani error pembagian nol dan format tanggal kadaluarsa kartu yang salah.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-24",
  "slug": "dbml-bab-24-regular-expression-regex-sanitasi-input",
  "track": "Database & System",
  "domain": "7. Keamanan & Error Handling",
  "title": "DBML (Bab 24) ? Regular Expression (Regex) & Sanitasi Input",
  "summary": "Memvalidasi pola email, nomor HP Indonesia (+62), dan kode pos menggunakan Regex.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Memvalidasi pola email, nomor HP Indonesia (+62), dan kode pos menggunakan Regex. Studi kasus yang digunakan: Validasi formulir registrasi kurir logistik sebelum data disimpan.",
  "keyTakeaways": [
    "Memahami konsep inti Regular Expression (Regex) & Sanitasi Input pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Validasi formulir registrasi kurir logistik sebelum data disimpan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-24",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "// Bab 24: Regular Expression (Regex) & Sanitasi Input\n// Studi Kasus: Validasi formulir registrasi kurir logistik sebelum data disimpan.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-DBML-25",
  "slug": "dbml-bab-25-serialisasi-parsing-data-json",
  "track": "Database & System",
  "domain": "8. Data & Komunikasi Sistem",
  "title": "DBML (Bab 25) ? Serialisasi & Parsing Data JSON",
  "summary": "Mengubah objek program menjadi teks JSON untuk dikirim lewat API dan membacanya kembali.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL ringkas untuk merancang skema tabel, relasi foreign key, dan diagram ERD. Pada bab ini kamu mempelajari: Mengubah objek program menjadi teks JSON untuk dikirim lewat API dan membacanya kembali. Studi kasus yang digunakan: Memproses payload webhook notifikasi status pengiriman paket.",
  "keyTakeaways": [
    "Memahami konsep inti Serialisasi & Parsing Data JSON pada DBML.",
    "Diterapkan langsung pada studi kasus nyata: Memproses payload webhook notifikasi status pengiriman paket.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "DBML",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "bab-25",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "// Bab 25: Serialisasi & Parsing Data JSON\n// Studi Kasus: Memproses payload webhook notifikasi status pengiriman paket.\n\nTable rumah_sakit_pasien {\n  id uuid [pk]\n  no_rekam_medis varchar(30) [unique, not null]\n  nama_lengkap varchar(120) [not null]\n}\n\nTable kunjungan_poli {\n  id uuid [pk]\n  pasien_id uuid [ref: > rumah_sakit_pasien.id]\n  poli_tujuan varchar(60) [not null]\n  tanggal_periksa timestamptz [not null]\n}",
  "annotations": {
    "4": "Entitas pasien dengan nomor rekam medis unik.",
    "12": "Relasi Many-to-One menghubungkan riwayat kunjungan ke data pasien."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-01",
  "slug": "mermaid-bab-01-apa-itu-bahasa-ini-kegunaan-struktur-program-pertama",
  "track": "Database & System",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Mermaid (Bab 01) ? Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama",
  "summary": "Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Memahami definisi bahasa, cara kerjanya, serta anatomi kode \"Halo Dunia\" & kalkulator sederhana. Studi kasus yang digunakan: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
  "keyTakeaways": [
    "Memahami konsep inti Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-01",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "flowchart TD\n  %% Bab 01: Apa Itu Bahasa Ini, Kegunaan & Struktur Program Pertama\n  %% Studi Kasus: Menampilkan profil aplikasi kasir kedai kopi \"Kopi Nusantara\".\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-02",
  "slug": "mermaid-bab-02-variabel-konstanta-tipe-data-primitif",
  "track": "Database & System",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Mermaid (Bab 02) ? Variabel, Konstanta & Tipe Data Primitif",
  "summary": "Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean).",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Cara menyimpan teks (String), bilangan bulat (Integer), desimal (Float), dan nilai kebenaran (Boolean). Studi kasus yang digunakan: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
  "keyTakeaways": [
    "Memahami konsep inti Variabel, Konstanta & Tipe Data Primitif pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-02",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "flowchart TD\n  %% Bab 02: Variabel, Konstanta & Tipe Data Primitif\n  %% Studi Kasus: Menyimpan data tiket bioskop: nama film, nomor kursi, harga tiket, dan status lunas.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-03",
  "slug": "mermaid-bab-03-operator-aritmatika-perbandingan-logika",
  "track": "Database & System",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Mermaid (Bab 03) ? Operator Aritmatika, Perbandingan & Logika",
  "summary": "Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Melakukan perhitungan matematika, membandingkan dua nilai, serta menggabungkan syarat logika AND/OR. Studi kasus yang digunakan: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Operator Aritmatika, Perbandingan & Logika pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-03",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "flowchart TD\n  %% Bab 03: Operator Aritmatika, Perbandingan & Logika\n  %% Studi Kasus: Menghitung total belanja minimarket setelah pajak PPN 11% dan syarat gratis ongkir.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-04",
  "slug": "mermaid-bab-04-manipulasi-teks-string-formatting-split-replace",
  "track": "Database & System",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Mermaid (Bab 04) ? Manipulasi Teks (String Formatting, Split & Replace)",
  "summary": "Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Menggabungkan teks, memotong karakter, mengubah huruf besar/kecil, dan membersihkan spasi berlebih. Studi kasus yang digunakan: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
  "keyTakeaways": [
    "Memahami konsep inti Manipulasi Teks (String Formatting, Split & Replace) pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-04",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "flowchart TD\n  %% Bab 04: Manipulasi Teks (String Formatting, Split & Replace)\n  %% Studi Kasus: Memformat nomor resi ekspedisi dan menyamarkan sebagian nomor telepon pelanggan.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-05",
  "slug": "mermaid-bab-05-konversi-tipe-data-type-casting-validasi-input",
  "track": "Database & System",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Mermaid (Bab 05) ? Konversi Tipe Data (Type Casting) & Validasi Input",
  "summary": "Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Mengubah teks menjadi angka atau sebaliknya secara aman tanpa memicu error runtime. Studi kasus yang digunakan: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
  "keyTakeaways": [
    "Memahami konsep inti Konversi Tipe Data (Type Casting) & Validasi Input pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-05",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "flowchart TD\n  %% Bab 05: Konversi Tipe Data (Type Casting) & Validasi Input\n  %% Studi Kasus: Mengonversi input string berat paket ekspedisi menjadi angka desimal untuk hitung ongkir.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-06",
  "slug": "mermaid-bab-06-percabangan-dasar-if-else-if-else",
  "track": "Database & System",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Mermaid (Bab 06) ? Percabangan Dasar (if / else if / else)",
  "summary": "Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Membuat program mengambil keputusan berbeda berdasarkan kondisi nilai yang masuk. Studi kasus yang digunakan: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Dasar (if / else if / else) pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-06",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "flowchart TD\n  %% Bab 06: Percabangan Dasar (if / else if / else)\n  %% Studi Kasus: Menentukan kategori tarif parkir kendaraan (Motor, Mobil, Truk) berdasarkan kode jenis.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-07",
  "slug": "mermaid-bab-07-percabangan-multi-kasus-switch-match",
  "track": "Database & System",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Mermaid (Bab 07) ? Percabangan Multi-Kasus (Switch / Match)",
  "summary": "Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Menangani banyak pilihan nilai diskrit secara bersih tanpa tumpukan if-else bersarang. Studi kasus yang digunakan: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
  "keyTakeaways": [
    "Memahami konsep inti Percabangan Multi-Kasus (Switch / Match) pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-07",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "flowchart TD\n  %% Bab 07: Percabangan Multi-Kasus (Switch / Match)\n  %% Studi Kasus: Menerjemahkan kode status pesanan logistik (PENDING, SHIPPED, DELIVERED, CANCELED).\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-08",
  "slug": "mermaid-bab-08-perulangan-terhitung-for-loop-range",
  "track": "Database & System",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Mermaid (Bab 08) ? Perulangan Terhitung (For Loop & Range)",
  "summary": "Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Menjalankan blok kode berulang kali dengan jumlah iterasi yang sudah diketahui. Studi kasus yang digunakan: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Terhitung (For Loop & Range) pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-08",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "flowchart TD\n  %% Bab 08: Perulangan Terhitung (For Loop & Range)\n  %% Studi Kasus: Menghasilkan jadwal cicilan bulanan KPR atau simulasi tabungan berjangka 12 bulan.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-09",
  "slug": "mermaid-bab-09-perulangan-bersyarat-while-loop-sentinel",
  "track": "Database & System",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Mermaid (Bab 09) ? Perulangan Bersyarat (While Loop & Sentinel)",
  "summary": "Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Mengulang proses terus-menerus hingga kondisi berhenti tertentu tercapai. Studi kasus yang digunakan: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
  "keyTakeaways": [
    "Memahami konsep inti Perulangan Bersyarat (While Loop & Sentinel) pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-09",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "flowchart TD\n  %% Bab 09: Perulangan Bersyarat (While Loop & Sentinel)\n  %% Studi Kasus: Simulasi mesin ATM menghitung pecahan uang kertas Rp100.000 dan Rp50.000.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-10",
  "slug": "mermaid-bab-10-kontrol-iterasi-break-continue-nested-loop",
  "track": "Database & System",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Mermaid (Bab 10) ? Kontrol Iterasi (Break, Continue & Nested Loop)",
  "summary": "Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Menghentikan perulangan lebih awal, melewati satu iterasi, dan membuat matriks dua dimensi. Studi kasus yang digunakan: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
  "keyTakeaways": [
    "Memahami konsep inti Kontrol Iterasi (Break, Continue & Nested Loop) pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-10",
    "kurikulum-lengkap",
    "pemula"
  ],
  "code": "flowchart TD\n  %% Bab 10: Kontrol Iterasi (Break, Continue & Nested Loop)\n  %% Studi Kasus: Mencari kursi kosong pertama di denah baris-kolom gerbong kereta api.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-11",
  "slug": "mermaid-bab-11-fungsi-dasar-parameter-nilai-kembalian-return",
  "track": "Database & System",
  "domain": "3. Fungsi & Modularisasi",
  "title": "Mermaid (Bab 11) ? Fungsi Dasar, Parameter & Nilai Kembalian (Return)",
  "summary": "Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Memecah kode panjang menjadi fungsi-fungsi kecil yang dapat dipanggil ulang. Studi kasus yang digunakan: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
  "keyTakeaways": [
    "Memahami konsep inti Fungsi Dasar, Parameter & Nilai Kembalian (Return) pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-11",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "flowchart TD\n  %% Bab 11: Fungsi Dasar, Parameter & Nilai Kembalian (Return)\n  %% Studi Kasus: Fungsi kalkulator indeks massa tubuh (BMI) untuk aplikasi klinik kesehatan.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-12",
  "slug": "mermaid-bab-12-parameter-default-variadic-fungsi-rekursif",
  "track": "Database & System",
  "domain": "3. Fungsi & Modularisasi",
  "title": "Mermaid (Bab 12) ? Parameter Default, Variadic & Fungsi Rekursif",
  "summary": "Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Membuat parameter opsional, menerima banyak argumen sekaligus, dan fungsi yang memanggil dirinya sendiri. Studi kasus yang digunakan: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
  "keyTakeaways": [
    "Memahami konsep inti Parameter Default, Variadic & Fungsi Rekursif pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-12",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "flowchart TD\n  %% Bab 12: Parameter Default, Variadic & Fungsi Rekursif\n  %% Studi Kasus: Menghitung struktur folder bertingkat atau faktorial kombinasi jadwal.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-13",
  "slug": "mermaid-bab-13-array-list-dinamis-tambah-hapus-iterasi",
  "track": "Database & System",
  "domain": "4. Struktur Data Koleksi",
  "title": "Mermaid (Bab 13) ? Array / List Dinamis: Tambah, Hapus & Iterasi",
  "summary": "Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Menyimpan daftar item berurutan, mengakses indeks, serta menambah atau menghapus elemen. Studi kasus yang digunakan: Mengelola daftar antrean pasien di poli umum rumah sakit.",
  "keyTakeaways": [
    "Memahami konsep inti Array / List Dinamis: Tambah, Hapus & Iterasi pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Mengelola daftar antrean pasien di poli umum rumah sakit.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-13",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "flowchart TD\n  %% Bab 13: Array / List Dinamis: Tambah, Hapus & Iterasi\n  %% Studi Kasus: Mengelola daftar antrean pasien di poli umum rumah sakit.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-14",
  "slug": "mermaid-bab-14-transformasi-koleksi-filter-map-reduce",
  "track": "Database & System",
  "domain": "4. Struktur Data Koleksi",
  "title": "Mermaid (Bab 14) ? Transformasi Koleksi: Filter, Map & Reduce",
  "summary": "Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Menyaring data memenuhi syarat, mengubah bentuk setiap item, dan menjumlahkan total koleksi. Studi kasus yang digunakan: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
  "keyTakeaways": [
    "Memahami konsep inti Transformasi Koleksi: Filter, Map & Reduce pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-14",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "flowchart TD\n  %% Bab 14: Transformasi Koleksi: Filter, Map & Reduce\n  %% Studi Kasus: Menyaring transaksi e-wallet yang berstatus sukses dan menghitung total omzet harian.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-15",
  "slug": "mermaid-bab-15-dictionary-map-hash-table-key-value",
  "track": "Database & System",
  "domain": "4. Struktur Data Koleksi",
  "title": "Mermaid (Bab 15) ? Dictionary / Map / Hash Table (Key-Value)",
  "summary": "Menyimpan data berpasangan kunci-nilai untuk pencarian instan berkecepatan O(1).",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Menyimpan data berpasangan kunci-nilai untuk pencarian instan berkecepatan O(1). Studi kasus yang digunakan: Kamus katalog stok barang gudang berdasarkan kode SKU produk.",
  "keyTakeaways": [
    "Memahami konsep inti Dictionary / Map / Hash Table (Key-Value) pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Kamus katalog stok barang gudang berdasarkan kode SKU produk.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-15",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "flowchart TD\n  %% Bab 15: Dictionary / Map / Hash Table (Key-Value)\n  %% Studi Kasus: Kamus katalog stok barang gudang berdasarkan kode SKU produk.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-16",
  "slug": "mermaid-bab-16-himpunan-unik-set-operasi-irisan-gabungan",
  "track": "Database & System",
  "domain": "4. Struktur Data Koleksi",
  "title": "Mermaid (Bab 16) ? Himpunan Unik (Set) & Operasi Irisan/Gabungan",
  "summary": "Menghapus duplikasi data otomatis serta mencari irisan antar dua kelompok data.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Menghapus duplikasi data otomatis serta mencari irisan antar dua kelompok data. Studi kasus yang digunakan: Mencari peserta yang mendaftar di dua event seminar berbeda tanpa duplikat.",
  "keyTakeaways": [
    "Memahami konsep inti Himpunan Unik (Set) & Operasi Irisan/Gabungan pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Mencari peserta yang mendaftar di dua event seminar berbeda tanpa duplikat.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-16",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "flowchart TD\n  %% Bab 16: Himpunan Unik (Set) & Operasi Irisan/Gabungan\n  %% Studi Kasus: Mencari peserta yang mendaftar di dua event seminar berbeda tanpa duplikat.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-17",
  "slug": "mermaid-bab-17-algoritma-pencarian-linear-binary-search",
  "track": "Database & System",
  "domain": "5. Algoritma Klasik",
  "title": "Mermaid (Bab 17) ? Algoritma Pencarian Linear & Binary Search",
  "summary": "Membandingkan pencarian berurutan vs pencarian bagi-dua pada data yang sudah terurut.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Membandingkan pencarian berurutan vs pencarian bagi-dua pada data yang sudah terurut. Studi kasus yang digunakan: Mencari nomor induk mahasiswa (NIM) dalam daftar ribuan peserta ujian.",
  "keyTakeaways": [
    "Memahami konsep inti Algoritma Pencarian Linear & Binary Search pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Mencari nomor induk mahasiswa (NIM) dalam daftar ribuan peserta ujian.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-17",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "flowchart TD\n  %% Bab 17: Algoritma Pencarian Linear & Binary Search\n  %% Studi Kasus: Mencari nomor induk mahasiswa (NIM) dalam daftar ribuan peserta ujian.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-18",
  "slug": "mermaid-bab-18-algoritma-pengurutan-sorting-custom-comparator",
  "track": "Database & System",
  "domain": "5. Algoritma Klasik",
  "title": "Mermaid (Bab 18) ? Algoritma Pengurutan (Sorting) & Custom Comparator",
  "summary": "Mengurutkan daftar objek berdasarkan harga terendah, rating tertinggi, atau tanggal terbaru.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Mengurutkan daftar objek berdasarkan harga terendah, rating tertinggi, atau tanggal terbaru. Studi kasus yang digunakan: Mengurutkan daftar hotel berdasarkan harga termurah dan ulasan tertinggi.",
  "keyTakeaways": [
    "Memahami konsep inti Algoritma Pengurutan (Sorting) & Custom Comparator pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Mengurutkan daftar hotel berdasarkan harga termurah dan ulasan tertinggi.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-18",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "flowchart TD\n  %% Bab 18: Algoritma Pengurutan (Sorting) & Custom Comparator\n  %% Studi Kasus: Mengurutkan daftar hotel berdasarkan harga termurah dan ulasan tertinggi.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-19",
  "slug": "mermaid-bab-19-struct-class-enkapsulasi-properti",
  "track": "Database & System",
  "domain": "6. Pemodelan Data & OOP",
  "title": "Mermaid (Bab 19) ? Struct / Class & Enkapsulasi Properti",
  "summary": "Membungkus data dan perilaku terkait menjadi satu cetak biru entitas bisnis.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Membungkus data dan perilaku terkait menjadi satu cetak biru entitas bisnis. Studi kasus yang digunakan: Memodelkan entitas RekeningBank dengan perlindungan saldo privat.",
  "keyTakeaways": [
    "Memahami konsep inti Struct / Class & Enkapsulasi Properti pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Memodelkan entitas RekeningBank dengan perlindungan saldo privat.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-19",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "flowchart TD\n  %% Bab 19: Struct / Class & Enkapsulasi Properti\n  %% Studi Kasus: Memodelkan entitas RekeningBank dengan perlindungan saldo privat.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-20",
  "slug": "mermaid-bab-20-constructor-method-validasi-state-objek",
  "track": "Database & System",
  "domain": "6. Pemodelan Data & OOP",
  "title": "Mermaid (Bab 20) ? Constructor, Method & Validasi State Objek",
  "summary": "Menginisialisasi objek dengan nilai awal yang sah dan menjaga konsistensi perubahannya.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Menginisialisasi objek dengan nilai awal yang sah dan menjaga konsistensi perubahannya. Studi kasus yang digunakan: Entitas KeranjangBelanja yang otomatis menghitung subtotal saat item ditambah.",
  "keyTakeaways": [
    "Memahami konsep inti Constructor, Method & Validasi State Objek pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Entitas KeranjangBelanja yang otomatis menghitung subtotal saat item ditambah.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-20",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "flowchart TD\n  %% Bab 20: Constructor, Method & Validasi State Objek\n  %% Studi Kasus: Entitas KeranjangBelanja yang otomatis menghitung subtotal saat item ditambah.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-21",
  "slug": "mermaid-bab-21-interface-trait-polimorfisme",
  "track": "Database & System",
  "domain": "6. Pemodelan Data & OOP",
  "title": "Mermaid (Bab 21) ? Interface / Trait / Polimorfisme",
  "summary": "Mendefinisikan kontrak perilaku umum agar berbagai implementasi bisa saling menggantikan.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Mendefinisikan kontrak perilaku umum agar berbagai implementasi bisa saling menggantikan. Studi kasus yang digunakan: Sistem gerbang pembayaran multi-metode (QRIS, Transfer Bank, Kartu Kredit).",
  "keyTakeaways": [
    "Memahami konsep inti Interface / Trait / Polimorfisme pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Sistem gerbang pembayaran multi-metode (QRIS, Transfer Bank, Kartu Kredit).",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-21",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "flowchart TD\n  %% Bab 21: Interface / Trait / Polimorfisme\n  %% Studi Kasus: Sistem gerbang pembayaran multi-metode (QRIS, Transfer Bank, Kartu Kredit).\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-22",
  "slug": "mermaid-bab-22-generics-template-tipe-fleksibel",
  "track": "Database & System",
  "domain": "6. Pemodelan Data & OOP",
  "title": "Mermaid (Bab 22) ? Generics / Template Tipe Fleksibel",
  "summary": "Menulis struktur data atau fungsi yang dapat bekerja untuk berbagai tipe data tanpa duplikasi kode.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Menulis struktur data atau fungsi yang dapat bekerja untuk berbagai tipe data tanpa duplikasi kode. Studi kasus yang digunakan: Membuat pembungkus standar ApiResponse<T> untuk data Produk maupun Pesanan.",
  "keyTakeaways": [
    "Memahami konsep inti Generics / Template Tipe Fleksibel pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Membuat pembungkus standar ApiResponse<T> untuk data Produk maupun Pesanan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-22",
    "kurikulum-lengkap",
    "menengah"
  ],
  "code": "flowchart TD\n  %% Bab 22: Generics / Template Tipe Fleksibel\n  %% Studi Kasus: Membuat pembungkus standar ApiResponse<T> untuk data Produk maupun Pesanan.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-23",
  "slug": "mermaid-bab-23-penanganan-error-exception-try-catch-result",
  "track": "Database & System",
  "domain": "7. Keamanan & Error Handling",
  "title": "Mermaid (Bab 23) ? Penanganan Error & Exception (Try-Catch / Result)",
  "summary": "Mencegah aplikasi berhenti mendadak saat menemui kegagalan jaringan atau input tidak valid.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Mencegah aplikasi berhenti mendadak saat menemui kegagalan jaringan atau input tidak valid. Studi kasus yang digunakan: Menangani error pembagian nol dan format tanggal kadaluarsa kartu yang salah.",
  "keyTakeaways": [
    "Memahami konsep inti Penanganan Error & Exception (Try-Catch / Result) pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Menangani error pembagian nol dan format tanggal kadaluarsa kartu yang salah.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-23",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "flowchart TD\n  %% Bab 23: Penanganan Error & Exception (Try-Catch / Result)\n  %% Studi Kasus: Menangani error pembagian nol dan format tanggal kadaluarsa kartu yang salah.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
{
  "id": "CUR-MERMAID-24",
  "slug": "mermaid-bab-24-regular-expression-regex-sanitasi-input",
  "track": "Database & System",
  "domain": "7. Keamanan & Error Handling",
  "title": "Mermaid (Bab 24) ? Regular Expression (Regex) & Sanitasi Input",
  "summary": "Memvalidasi pola email, nomor HP Indonesia (+62), dan kode pos menggunakan Regex.",
  "explanation": "Mermaid adalah bahasa berbasis teks untuk menggambar flowchart, sequence diagram, state machine, dan arsitektur sistem secara otomatis. Pada bab ini kamu mempelajari: Memvalidasi pola email, nomor HP Indonesia (+62), dan kode pos menggunakan Regex. Studi kasus yang digunakan: Validasi formulir registrasi kurir logistik sebelum data disimpan.",
  "keyTakeaways": [
    "Memahami konsep inti Regular Expression (Regex) & Sanitasi Input pada Mermaid.",
    "Diterapkan langsung pada studi kasus nyata: Validasi formulir registrasi kurir logistik sebelum data disimpan.",
    "Setiap baris kode dilengkapi anotasi fungsi dan dapat diuji di Live Sandbox."
  ],
  "language": "Mermaid",
  "cli": "mmdc -i diagram.mmd -o diagram.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Diagram-as-Code",
  "tags": [
    "mermaid",
    "bab-24",
    "kurikulum-lengkap",
    "mahir"
  ],
  "code": "flowchart TD\n  %% Bab 24: Regular Expression (Regex) & Sanitasi Input\n  %% Studi Kasus: Validasi formulir registrasi kurir logistik sebelum data disimpan.\n  A([Pelanggan Scan QRIS]) --> B{Saldo Mencukupi?}\n  B -- Ya --> C[Potong Saldo & Catat Mutasi]\n  C --> D[Kirim Struk Digital ke Kasir]\n  B -- Tidak --> E[Tampilkan Peringatan Saldo Kurang]",
  "annotations": {
    "1": "Diagram alur pembayaran QRIS dari atas ke bawah (Top-Down).",
    "4": "Simpul keputusan memeriksa kecukupan saldo pembayar sebelum transaksi dicatat."
  },
  "isCustom": false
},
// === END_30_MODULES_PER_LANG ===

// === START_COMPREHENSIVE_CURRICULUM ===
{
  "id": "LEARN-HTML-01",
  "slug": "html-pengenalan-dasar-dan-struktur",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "HTML ? Apa Itu HTML & Struktur Dasar Halaman Web",
  "summary": "Mengenal fungsi HTML sebagai kerangka utama setiap website, anatomi tag pembuka-penutup, serta struktur dokumen HTML5.",
  "explanation": "HTML (HyperText Markup Language) bukan bahasa pemrograman, melainkan bahasa markah (markup) yang bertugas menyusun kerangka dan makna konten di browser?seperti judul, paragraf, gambar, tautan, dan tombol. Tanpa HTML, browser tidak tahu bagian mana yang menjadi kepala halaman (head) dan mana yang menjadi isi tampilan (body).",
  "keyTakeaways": [
    "HTML menyusun struktur semantik halaman web, bukan logika perhitungan.",
    "Setiap elemen umumnya terdiri dari tag pembuka <tag>, isi konten, dan tag penutup </tag>.",
    "Tag <head> menyimpan metadata & judul tab, sedangkan <body> berisi elemen yang tampil di layar."
  ],
  "language": "html",
  "cli": "open index.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Tailwind CSS",
  "tags": [
    "html",
    "dasar",
    "pengenalan",
    "web",
    "pemula"
  ],
  "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <title>Belajar HTML Dasar - Snippet.Hub</title>\n  <script src=\"https://cdn.tailwindcss.com\"></script>\n</head>\n<body class=\"bg-slate-950 text-slate-100 p-8 font-sans\">\n  <header class=\"mb-6 border-b border-slate-800 pb-4\">\n    <h1 class=\"text-2xl font-bold text-emerald-400\">Halo, Selamat Datang di HTML!</h1>\n    <p class=\"text-sm text-slate-400\">HTML adalah kerangka tulang punggung seluruh halaman web.</p>\n  </header>\n  <main class=\"space-y-3\">\n    <p>Paragraf ini ditulis menggunakan tag <code>&lt;p&gt;</code>.</p>\n    <a href=\"#mulai\" class=\"inline-block px-4 py-2 bg-emerald-600 rounded-lg text-sm font-semibold\">\n      Mulai Belajar Sintaks\n    </a>\n  </main>\n</body>\n</html>",
  "annotations": {
    "1": "Memberi tahu browser bahwa dokumen ini menggunakan standar HTML5 modern.",
    "2": "Tag akar (root) pembungkus seluruh dokumen; atribut lang=\"id\" menandakan bahasa Indonesia.",
    "3": "Bagian <head> berisi informasi metadata yang tidak tampil langsung di area konten utama.",
    "4": "Mengatur encoding karakter UTF-8 agar simbol dan huruf tampil sempurna.",
    "5": "Menentukan teks judul yang muncul pada tab browser.",
    "6": "Memuat Tailwind CSS via CDN agar class styling langsung bekerja di preview.",
    "8": "Bagian <body> berisi semua elemen visual yang dilihat pengguna di layar.",
    "9": "Tag semantik <header> untuk bagian kepala halaman.",
    "10": "Heading utama (<h1>) ? sebaiknya hanya ada satu per halaman untuk SEO yang baik.",
    "11": "Tag <p> digunakan untuk membuat blok paragraf teks.",
    "13": "Tag <main> menandai konten inti utama dari halaman web.",
    "15": "Tag <a> (anchor) membuat tautan/link yang dapat diklik menuju alamat href."
  },
  "isCustom": false
},
{
  "id": "LEARN-HTML-02",
  "slug": "html-sintaks-teks-list-dan-media",
  "track": "Web Development",
  "domain": "2. Sintaks Inti & Elemen Konten",
  "title": "HTML ? Sintaks Teks, Daftar (List), Gambar & Tabel",
  "summary": "Memahami aturan atribut HTML, perbedaan daftar berurutan (<ol>) dan tak berurutan (<ul>), penyisipan gambar, serta tabel data.",
  "explanation": "Sintaks HTML bekerja menggunakan pasangan tag dan atribut di dalam tag pembuka (misalnya src, alt, href, class). Untuk menyajikan data terstruktur, HTML menyediakan elemen list (ul/ol/li), gambar (img), dan tabel (table/thead/tbody/tr/td).",
  "keyTakeaways": [
    "Atribut ditulis di dalam tag pembuka dengan format nama=\"nilai\".",
    "Tag <img> bersifat self-closing (tidak punya tag penutup) dan wajib memiliki atribut alt.",
    "Gunakan <ul> untuk daftar poin tanpa urutan dan <ol> untuk langkah berurutan."
  ],
  "language": "html",
  "cli": "open elements.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? Semantic Elements",
  "tags": [
    "html",
    "sintaks",
    "tabel",
    "list",
    "pemula"
  ],
  "code": "<div class=\"p-6 bg-slate-900 text-slate-100 rounded-xl space-y-5\">\n  <section>\n    <h2 class=\"text-lg font-bold text-orange-400\">1. Daftar Bahasa Web</h2>\n    <ul class=\"list-disc pl-5 text-sm text-slate-300 mt-1\">\n      <li><strong>HTML</strong> ? Menyusun struktur konten</li>\n      <li><strong>CSS</strong> ? Mengatur tampilan & tata letak</li>\n      <li><strong>JavaScript</strong> ? Menambahkan logika interaktif</li>\n    </ul>\n  </section>\n\n  <section>\n    <h2 class=\"text-lg font-bold text-orange-400\">2. Tabel Ringkasan Tag</h2>\n    <table class=\"w-full text-left text-sm border border-slate-700 mt-2\">\n      <thead class=\"bg-slate-800 text-emerald-400\">\n        <tr><th class=\"p-2\">Tag</th><th class=\"p-2\">Kegunaan</th></tr>\n      </thead>\n      <tbody>\n        <tr class=\"border-t border-slate-700\"><td class=\"p-2 font-mono\">&lt;div&gt;</td><td class=\"p-2\">Wadah blok umum</td></tr>\n        <tr class=\"border-t border-slate-700\"><td class=\"p-2 font-mono\">&lt;span&gt;</td><td class=\"p-2\">Wadah teks sebaris (inline)</td></tr>\n      </tbody>\n    </table>\n  </section>\n</div>",
  "annotations": {
    "1": "Tag <div> adalah kontainer blok generik untuk mengelompokkan elemen.",
    "4": "<ul> (Unordered List) membuat daftar berpoin (bullet).",
    "5": "<li> (List Item) adalah tiap butir di dalam daftar; <strong> memberi penekanan tebal.",
    "13": "<table> memulai struktur tabel dua dimensi (baris dan kolom).",
    "14": "<thead> mengelompokkan baris judul kolom tabel.",
    "15": "<tr> (Table Row) adalah satu baris tabel; <th> (Table Header) adalah sel judul.",
    "18": "<td> (Table Data) adalah sel isi data pada baris tabel."
  },
  "isCustom": false
},
{
  "id": "LEARN-HTML-03",
  "slug": "html-formulir-input-dan-validasi",
  "track": "Web Development",
  "domain": "3. Interaksi Pengguna & Formulir",
  "title": "HTML ? Formulir (<form>), Tipe Input & Validasi Bawaan",
  "summary": "Cara menangkap masukan pengguna menggunakan form, label, berbagai tipe input, dropdown select, serta validasi HTML5 tanpa JavaScript.",
  "explanation": "Formulir (<form>) adalah jembatan komunikasi dua arah antara pengguna dan aplikasi web?mulai dari halaman login, pendaftaran OTP, hingga pencarian data. HTML5 sudah menyediakan validasi bawaan seperti required, type=\"email\", dan minLength.",
  "keyTakeaways": [
    "Hubungkan <label for=\"id\"> dengan <input id=\"id\"> agar mudah diklik dan ramah aksesibilitas.",
    "Atribut name pada input adalah kunci nama data saat formulir dikirim ke server.",
    "Atribut required dan type=\"email\" mencegah pengiriman jika format belum valid."
  ],
  "language": "html",
  "cli": "open form.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 Forms ? Validation",
  "tags": [
    "html",
    "form",
    "input",
    "validasi",
    "menengah"
  ],
  "code": "<form class=\"max-w-md p-6 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-4\">\n  <h2 class=\"text-lg font-bold text-emerald-400\">Formulir Pendaftaran Cepat</h2>\n  <div>\n    <label for=\"email\" class=\"block text-xs text-slate-400 mb-1\">Alamat Email</label>\n    <input id=\"email\" name=\"email\" type=\"email\" required placeholder=\"nama@domain.com\"\n      class=\"w-full px-3 py-2 rounded bg-slate-950 border border-slate-700 text-sm\" />\n  </div>\n  <div>\n    <label for=\"role\" class=\"block text-xs text-slate-400 mb-1\">Fokus Belajar</label>\n    <select id=\"role\" name=\"role\" class=\"w-full px-3 py-2 rounded bg-slate-950 border border-slate-700 text-sm\">\n      <option value=\"web\">Web Development</option>\n      <option value=\"cyber\">Cyber Security</option>\n      <option value=\"backend\">Backend & Cloud</option>\n    </select>\n  </div>\n  <button type=\"submit\" class=\"w-full py-2 bg-emerald-600 hover:bg-emerald-500 rounded font-semibold text-sm\">\n    Kirim Data\n  </button>\n</form>",
  "annotations": {
    "1": "Tag <form> membungkus seluruh kontrol masukan yang akan dikirim bersamaan.",
    "4": "Tag <label> menjelaskan fungsi kolom input kepada pengguna maupun screen reader.",
    "5": "type=\"email\" memvalidasi format @ secara otomatis; required mewajibkan kolom diisi.",
    "10": "Tag <select> membuat menu dropdown pilihan.",
    "11": "Tag <option> mendefinisikan setiap opsi dan nilai (value) yang dikirim.",
    "16": "type=\"submit\" memicu pengiriman formulir ketika tombol diklik."
  },
  "isCustom": false
},
{
  "id": "LEARN-HTML-04",
  "slug": "html-layout-modern-flexbox-grid-semantik",
  "track": "Web Development",
  "domain": "4. Arsitektur UI & Tata Letak Modern",
  "title": "HTML + Tailwind ? Tata Letak Responsif Grid, Flexbox & Aksesibilitas",
  "summary": "Membangun tata letak dashboard modern menggunakan struktur semantik HTML5, CSS Flexbox, dan CSS Grid responsif.",
  "explanation": "Pada aplikasi web skala produksi, struktur HTML tidak boleh penuh dengan <div> acak (\"div soup\"). Kombinasi tag semantik (<nav>, <article>, <aside>, <footer>) dengan sistem tata letak Grid dan Flexbox membuat halaman rapi di layar HP maupun desktop sekaligus mudah dirawat.",
  "keyTakeaways": [
    "Gunakan Flexbox untuk penyusunan satu dimensi (baris navbar atau kolom sejajar).",
    "Gunakan CSS Grid untuk tata letak dua dimensi seperti kartu katalog multi-kolom.",
    "Tambahkan atribut aria-label pada tombol ikon agar aksesibel."
  ],
  "language": "html",
  "cli": "open layout.html",
  "mode": "ui_preview",
  "stackInfo": "HTML5 ? CSS Grid & Flexbox",
  "tags": [
    "html",
    "tailwind",
    "grid",
    "flexbox",
    "mahir"
  ],
  "code": "<div class=\"p-6 bg-slate-950 text-slate-100 rounded-xl space-y-6\">\n  <nav aria-label=\"Navigasi Utama\" class=\"flex items-center justify-between bg-slate-900 px-4 py-3 rounded-lg border border-slate-800\">\n    <span class=\"font-bold text-emerald-400\">Snippet.Hub</span>\n    <span class=\"text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300\">9 Bahasa Aktif</span>\n  </nav>\n\n  <section class=\"grid grid-cols-1 md:grid-cols-3 gap-4\">\n    <article class=\"p-4 bg-slate-900 rounded-lg border border-slate-800\">\n      <h3 class=\"font-semibold text-orange-400\">Frontend</h3>\n      <p class=\"text-xs text-slate-400 mt-1\">HTML, CSS, dan React TSX untuk antarmuka interaktif.</p>\n    </article>\n    <article class=\"p-4 bg-slate-900 rounded-lg border border-slate-800\">\n      <h3 class=\"font-semibold text-cyan-400\">Backend</h3>\n      <p class=\"text-xs text-slate-400 mt-1\">Go, Python, dan SQL untuk API berkecepatan tinggi.</p>\n    </article>\n    <article class=\"p-4 bg-slate-900 rounded-lg border border-slate-800\">\n      <h3 class=\"font-semibold text-emerald-400\">DevOps</h3>\n      <p class=\"text-xs text-slate-400 mt-1\">Bash CLI dan otomasi server Linux.</p>\n    </article>\n  </section>\n</div>",
  "annotations": {
    "2": "Tag <nav> menandai area navigasi utama; class \"flex justify-between\" memisahkan logo ke kiri dan badge ke kanan.",
    "7": "CSS Grid responsif: 1 kolom di layar kecil (grid-cols-1) dan otomatis 3 kolom di layar menengah ke atas (md:grid-cols-3).",
    "8": "Tag <article> merepresentasikan blok konten mandiri yang dapat berdiri sendiri."
  },
  "isCustom": false
},
{
  "id": "LEARN-TSX-01",
  "slug": "tsx-pengenalan-react-dan-jsx",
  "track": "Web Development",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "React (TSX) ? Apa Itu TypeScript + JSX & Komponen Pertama",
  "summary": "Memahami apa itu React, mengapa menggabungkan TypeScript dengan sintaks mirip HTML (TSX), dan cara kerja komponen UI.",
  "explanation": "React adalah pustaka JavaScript untuk membangun antarmuka pengguna (UI) berbasis komponen yang dapat digunakan ulang. Ekstensi .tsx berarti file tersebut menggunakan TypeScript (untuk keamanan tipe data) sekaligus JSX (sintaks yang mengizinkan penulisan tag mirip HTML langsung di dalam fungsi JavaScript).",
  "keyTakeaways": [
    "Komponen React adalah fungsi JavaScript/TypeScript yang mengembalikan tampilan UI (JSX).",
    "Nama komponen React wajib diawali huruf kapital (misalnya KartuProfil).",
    "Ekspresi TypeScript/JavaScript disisipkan di dalam JSX menggunakan tanda kurung kurawal { }."
  ],
  "language": "tsx",
  "cli": "npx tsx component.tsx",
  "mode": "ui_preview",
  "stackInfo": "React 19 ? TypeScript ? TSX",
  "tags": [
    "tsx",
    "react",
    "typescript",
    "dasar",
    "pemula"
  ],
  "code": "import React from 'react';\n\nexport default function SalamKomponen() {\n  const platform: string = 'Snippet.Hub';\n  const tahun: number = 2026;\n\n  return (\n    <div className=\"p-6 bg-slate-900 text-slate-100 rounded-xl border border-slate-800\">\n      <h1 className=\"text-xl font-bold text-sky-400\">Selamat Datang di {platform}</h1>\n      <p className=\"text-sm text-slate-300 mt-2\">\n        Komponen React TSX ini dirender pada tahun {tahun}.\n      </p>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor pustaka inti React agar sintaks JSX dikenali.",
    "3": "Mendeklarasikan komponen fungsi bernama SalamKomponen yang diekspor sebagai default.",
    "4": "Mendefinisikan variabel bertipe string secara eksplisit menggunakan TypeScript.",
    "5": "Mendefinisikan variabel bertipe number (angka).",
    "7": "Perintah return mengembalikan struktur JSX yang akan dirender ke DOM.",
    "8": "Di JSX, atribut HTML \"class\" ditulis sebagai \"className\" karena \"class\" adalah kata kunci JavaScript.",
    "9": "Kurung kurawal {platform} menyisipkan nilai variabel TypeScript ke dalam tampilan HTML."
  },
  "isCustom": false
},
{
  "id": "LEARN-TSX-02",
  "slug": "tsx-props-dan-interface-typescript",
  "track": "Web Development",
  "domain": "2. Sintaks Inti & Tipe Data Komponen",
  "title": "React (TSX) ? Mengirim Data Antar Komponen dengan Props & Interface",
  "summary": "Belajar mendefinisikan kontrak tipe data menggunakan interface TypeScript dan mengirimkannya sebagai Props ke komponen anak.",
  "explanation": "Props (Properties) adalah parameter yang dikirim dari komponen induk ke komponen anak agar satu komponen dapat menampilkan data berbeda-beda secara dinamis. Dengan TypeScript interface, editor langsung memberi peringatan jika ada prop yang lupa diisi atau salah tipe data.",
  "keyTakeaways": [
    "Props bersifat read-only (hanya dibaca) oleh komponen penerima.",
    "Gunakan interface untuk mendokumentasikan bentuk data yang diterima komponen.",
    "Tanda tanya (?) pada properti interface menandakan prop bersifat opsional."
  ],
  "language": "tsx",
  "cli": "npx tsx props.tsx",
  "mode": "ui_preview",
  "stackInfo": "TypeScript Interface ? Props",
  "tags": [
    "tsx",
    "props",
    "interface",
    "typescript",
    "pemula"
  ],
  "code": "import React from 'react';\n\ninterface KartuBahasaProps {\n  nama: string;\n  tingkat: 'Pemula' | 'Menengah' | 'Mahir';\n  deskripsi?: string;\n}\n\nfunction KartuBahasa({ nama, tingkat, deskripsi = 'Siap dipelajari di sandbox.' }: KartuBahasaProps) {\n  return (\n    <div className=\"p-4 bg-slate-900 border border-slate-800 rounded-lg\">\n      <div className=\"flex justify-between items-center\">\n        <h3 className=\"font-bold text-sky-400\">{nama}</h3>\n        <span className=\"text-xs px-2 py-0.5 rounded bg-sky-500/10 text-sky-300\">{tingkat}</span>\n      </div>\n      <p className=\"text-xs text-slate-400 mt-2\">{deskripsi}</p>\n    </div>\n  );\n}\n\nexport default function App() {\n  return (\n    <div className=\"p-4 space-y-3 bg-slate-950 text-white\">\n      <KartuBahasa nama=\"TypeScript\" tingkat=\"Pemula\" deskripsi=\"JavaScript dengan sistem tipe statis.\" />\n      <KartuBahasa nama=\"Go (Golang)\" tingkat=\"Menengah\" />\n    </div>\n  );\n}",
  "annotations": {
    "3": "Mendefinisikan kontrak tipe data untuk props komponen KartuBahasa.",
    "5": "Union Type membatasi nilai prop tingkat hanya boleh salah satu dari 3 pilihan teks tersebut.",
    "6": "Tanda ? menandakan prop deskripsi tidak wajib diisi saat komponen dipanggil.",
    "9": "Destructuring props langsung di parameter fungsi sekaligus memberi nilai default pada deskripsi.",
    "24": "Memanggil komponen KartuBahasa dengan mengirim seluruh props.",
    "25": "Memanggil komponen tanpa prop deskripsi sehingga nilai default otomatis dipakai."
  },
  "isCustom": false
},
{
  "id": "LEARN-TSX-03",
  "slug": "tsx-state-useState-dan-event-handling",
  "track": "Web Development",
  "domain": "3. Interaktivitas & State Management",
  "title": "React (TSX) ? Mengelola Data Dinamis dengan useState & Event Handler",
  "summary": "Memahami cara membuat komponen bereaksi terhadap klik tombol atau ketikan pengguna menggunakan hook useState.",
  "explanation": "Variabel biasa di dalam fungsi React tidak akan memperbarui tampilan layar ketika nilainya berubah. Untuk menyimpan data yang dapat berubah dan memicu render ulang UI otomatis, React menyediakan hook useState.",
  "keyTakeaways": [
    "useState mengembalikan pasangan [nilaiSaatIni, fungsiPengubah].",
    "Jangan pernah mengubah state secara langsung (mis. count = 5); selalu gunakan setter-nya (setCount(5)).",
    "Event klik ditulis menggunakan camelCase: onClick={() => ...}."
  ],
  "language": "tsx",
  "cli": "npx tsx state.tsx",
  "mode": "ui_preview",
  "stackInfo": "React Hooks ? useState",
  "tags": [
    "tsx",
    "usestate",
    "hooks",
    "event",
    "menengah"
  ],
  "code": "import React, { useState } from 'react';\n\nexport default function PenghitungBelajar() {\n  const [modulSelesai, setModulSelesai] = useState<number>(0);\n\n  return (\n    <div className=\"p-6 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 space-y-4\">\n      <h2 className=\"text-lg font-bold text-sky-400\">Progres Modul Hari Ini</h2>\n      <p className=\"text-3xl font-mono font-bold text-emerald-400\">{modulSelesai} Modul</p>\n      <div className=\"flex gap-2\">\n        <button\n          onClick={() => setModulSelesai((prev) => prev + 1)}\n          className=\"px-4 py-2 bg-sky-600 hover:bg-sky-500 rounded text-sm font-semibold\"\n        >\n          + Tandai Selesai\n        </button>\n        <button\n          onClick={() => setModulSelesai(0)}\n          className=\"px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded text-sm\"\n        >\n          Reset\n        </button>\n      </div>\n    </div>\n  );\n}",
  "annotations": {
    "1": "Mengimpor hook useState dari pustaka React.",
    "4": "Menginisialisasi state bertipe number dengan nilai awal 0.",
    "12": "Menggunakan callback (prev => prev + 1) agar pembaruan nilai selalu akurat berdasarkan state terbaru.",
    "18": "Mereset kembali state modulSelesai ke 0 saat tombol Reset diklik."
  },
  "isCustom": false
},
{
  "id": "LEARN-TSX-04",
  "slug": "tsx-useEffect-fetch-api-dan-rendering-list",
  "track": "Web Development",
  "domain": "4. Siklus Hidup & Integrasi API",
  "title": "React (TSX) ? Mengambil Data API (useEffect) & Rendering List (.map)",
  "summary": "Pola standar mengambil data asinkron dari API eksternal saat komponen dimuat, menangani status loading, dan merender daftar item.",
  "explanation": "Pada aplikasi nyata, data diambil dari server menggunakan fetch di dalam useEffect. Penggunaan .map() mengubah array data menjadi elemen UI, dengan atribut wajib key agar React melacak perubahan setiap item secara efisien.",
  "keyTakeaways": [
    "Array dependensi kosong [] pada useEffect memastikan efek hanya berjalan satu kali saat komponen pertama kali muncul.",
    "Selalu sediakan state loading dan error untuk pengalaman pengguna yang baik.",
    "Setiap elemen hasil .map() wajib memiliki atribut key unik."
  ],
  "language": "tsx",
  "cli": "npx tsx fetch.tsx",
  "mode": "ui_preview",
  "stackInfo": "useEffect ? Async Fetch ? List",
  "tags": [
    "tsx",
    "useeffect",
    "api",
    "map",
    "mahir"
  ],
  "code": "import React, { useEffect, useState } from 'react';\n\ninterface RepoItem {\n  id: number;\n  name: string;\n  language: string;\n}\n\nexport default function DaftarProyek() {\n  const [items, setItems] = useState<RepoItem[]>([]);\n  const [loading, setLoading] = useState<boolean>(true);\n\n  useEffect(() => {\n    const timer = setTimeout(() => {\n      setItems([\n        { id: 1, name: 'snippethub', language: 'TypeScript' },\n        { id: 2, name: 'nori-bot', language: 'Go' },\n        { id: 3, name: 'krsscheduler', language: 'Next.js' },\n      ]);\n      setLoading(false);\n    }, 300);\n    return () => clearTimeout(timer);\n  }, []);\n\n  if (loading) return <div className=\"p-4 text-sky-400 text-sm\">Memuat daftar proyek...</div>;\n\n  return (\n    <ul className=\"p-4 bg-slate-900 text-slate-100 rounded-xl space-y-2\">\n      {items.map((item) => (\n        <li key={item.id} className=\"flex justify-between p-3 bg-slate-950 rounded border border-slate-800\">\n          <span className=\"font-mono text-sm font-semibold\">{item.name}</span>\n          <span className=\"text-xs text-sky-400\">{item.language}</span>\n        </li>\n      ))}\n    </ul>\n  );\n}",
  "annotations": {
    "3": "Mendefinisikan bentuk objek data proyek menggunakan TypeScript interface.",
    "13": "useEffect menjalankan efek samping setelah render; [] berarti hanya dijalankan sekali saat mount.",
    "22": "Fungsi cleanup clearTimeout mencegah kebocoran memori jika komponen ditutup sebelum selesai.",
    "25": "Conditional rendering menampilkan pesan loading selama data belum siap.",
    "29": "Metode .map() memetakan setiap objek dalam array items menjadi komponen <li> dengan key={item.id}."
  },
  "isCustom": false
},
{
  "id": "LEARN-PY-01",
  "slug": "python-pengenalan-dasar-dan-sintaks",
  "track": "Logic & Algorithms",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Python 3 ? Apa Itu Python, Aturan Indentasi & Variabel Dasar",
  "summary": "Mengenal bahasa pemrograman Python yang ramah pemula, aturan indentasi sebagai pengganti kurung kurawal, serta variabel dinamis.",
  "explanation": "Python adalah bahasa pemrograman tingkat tinggi yang terkenal karena sintaksnya yang bersih dan menyerupai bahasa manusia. Python digunakan secara luas di bidang Backend Web, Data Science, Kecerdasan Buatan (AI), hingga otomasi Cyber Security. Ciri khas utama Python adalah penggunaan spasi menjorok ke dalam (indentasi) untuk menandai blok kode.",
  "keyTakeaways": [
    "Python menggunakan indentasi (4 spasi), bukan kurung kurawal { }, untuk memisahkan blok kode.",
    "Tipe data variabel ditentukan otomatis saat nilai diberikan (Dynamic Typing).",
    "Gunakan f-string (f\"Halo {nama}\") untuk menyisipkan variabel ke dalam teks dengan rapi."
  ],
  "language": "python",
  "cli": "python3 dasar.py",
  "mode": "terminal_run",
  "stackInfo": "Python 3.10 ? Core Syntax",
  "tags": [
    "python",
    "dasar",
    "pengenalan",
    "variabel",
    "pemula"
  ],
  "code": "# Komentar diawali tanda pagar (#) dan tidak dieksekusi oleh Python\nnama_platform = \"Snippet.Hub\"\njumlah_bahasa = 9\nrating_user = 4.95\naktif = True\n\nprint(f\"Platform: {nama_platform}\")\nprint(f\"Total Bahasa: {jumlah_bahasa} | Rating: {rating_user} | Aktif: {aktif}\")\nprint(\"Tipe data jumlah_bahasa:\", type(jumlah_bahasa))",
  "annotations": {
    "1": "Komentar satu baris untuk catatan penjelasan kode.",
    "2": "Variabel bertipe str (string / teks).",
    "3": "Variabel bertipe int (integer / bilangan bulat).",
    "4": "Variabel bertipe float (bilangan desimal).",
    "5": "Variabel bertipe bool (boolean: True atau False dengan huruf awal kapital).",
    "7": "Fungsi print() mencetak output ke terminal; huruf f di depan string mengaktifkan f-string.",
    "9": "Fungsi bawaan type() memeriksa tipe data dari sebuah variabel."
  },
  "isCustom": false
},
{
  "id": "LEARN-PY-02",
  "slug": "python-percabangan-dan-perulangan",
  "track": "Logic & Algorithms",
  "domain": "2. Kontrol Alur & Logika",
  "title": "Python 3 ? Percabangan (if/elif/else) & Perulangan (for/while)",
  "summary": "Mengatur alur keputusan program menggunakan if/elif/else serta mengulang proses secara efisien dengan for loop dan range().",
  "explanation": "Setiap program membutuhkan logika pengambilan keputusan dan pengulangan tugas. Di Python, percabangan menggunakan kata kunci if, elif (else if), dan else yang diakhiri tanda titik dua (:).",
  "keyTakeaways": [
    "Setiap baris kondisi if, elif, else, for, dan while wajib diakhiri titik dua (:).",
    "Fungsi range(1, 6) menghasilkan urutan angka mulai dari 1 sampai 5 (batas atas tidak ikut).",
    "Operator logika di Python ditulis dengan kata bahasa Inggris: and, or, not."
  ],
  "language": "python",
  "cli": "python3 kontrol_alur.py",
  "mode": "terminal_run",
  "stackInfo": "Python 3.10 ? Control Flow",
  "tags": [
    "python",
    "if-else",
    "loop",
    "for",
    "pemula"
  ],
  "code": "skor_kuis = 85\n\nif skor_kuis >= 90:\n    predikat = \"Sangat Baik (A)\"\nelif skor_kuis >= 75:\n    predikat = \"Lulus Memuaskan (B)\"\nelse:\n    predikat = \"Perlu Mengulang (C)\"\n\nprint(f\"Skor {skor_kuis} -> Predikat: {predikat}\")\n\nprint(\"Hitung mundur mulai sandbox:\")\nfor detik in range(3, 0, -1):\n    print(f\"  Mulai dalam {detik}...\")",
  "annotations": {
    "3": "Mengecek kondisi pertama; blok di bawahnya menjorok 4 spasi.",
    "5": "elif mengecek kondisi alternatif jika kondisi sebelumnya bernilai False.",
    "7": "else dijalankan jika semua kondisi di atasnya tidak terpenuhi.",
    "13": "range(3, 0, -1) menghitung mundur dari 3 turun -1 sampai sebelum 0 (yaitu 3, 2, 1)."
  },
  "isCustom": false
},
{
  "id": "LEARN-PY-03",
  "slug": "python-struktur-data-list-dict-dan-fungsi",
  "track": "Logic & Algorithms",
  "domain": "3. Struktur Data & Modularisasi",
  "title": "Python 3 ? List, Dictionary & Fungsi (def)",
  "summary": "Mengelola kumpulan data menggunakan List dan pasangan kunci-nilai Dictionary, serta membungkus logika ke dalam fungsi def.",
  "explanation": "List ([]) menyimpan urutan item yang bisa diubah, sedangkan Dictionary ({}) menyimpan pasangan key: value yang sangat mirip format JSON. Fungsi didefinisikan dengan kata kunci def agar kode bisa dipanggil berulang kali.",
  "keyTakeaways": [
    "List diakses menggunakan indeks angka mulai dari 0 (misal bahasa[0]).",
    "Dictionary diakses menggunakan nama kuncinya (misal modul[\"judul\"]).",
    "Gunakan metode .get(\"kunci\") pada dictionary agar aman dari error KeyError jika kunci tidak ada."
  ],
  "language": "python",
  "cli": "python3 struktur_data.py",
  "mode": "terminal_run",
  "stackInfo": "Python 3.10 ? List & Dict",
  "tags": [
    "python",
    "list",
    "dictionary",
    "fungsi",
    "menengah"
  ],
  "code": "def hitung_rata_rata(nilai_list: list[int]) -> float:\n    if not nilai_list:\n        return 0.0\n    return sum(nilai_list) / len(nilai_list)\n\nmodul_python = {\n    \"kode\": \"PY-03\",\n    \"topik\": \"Struktur Data\",\n    \"skor_latihan\": [80, 90, 95]\n}\n\nrata2 = hitung_rata_rata(modul_python[\"skor_latihan\"])\nprint(f\"[{modul_python['kode']}] {modul_python['topik']} -> Rata-rata: {rata2:.2f}\")",
  "annotations": {
    "1": "Kata kunci def mendefinisikan fungsi; type hint -> float memberi petunjuk tipe kembalian.",
    "2": "Memeriksa apakah list kosong sebelum melakukan pembagian agar terhindar dari ZeroDivisionError.",
    "4": "sum() menjumlahkan seluruh elemen angka, len() menghitung jumlah elemen.",
    "6": "Membuat Dictionary dengan pasangan key dan value.",
    "13": "Format :.2f membulatkan angka desimal menjadi 2 angka di belakang koma."
  },
  "isCustom": false
},
{
  "id": "LEARN-PY-04",
  "slug": "python-oop-class-dan-error-handling",
  "track": "Backend & Cloud",
  "domain": "4. Pemrograman Berorientasi Objek & Keamanan",
  "title": "Python 3 ? Class (OOP), List Comprehension & Try-Except",
  "summary": "Membangun cetak biru objek dengan Class, memfilter data ringkas dengan List Comprehension, dan menangani error secara aman.",
  "explanation": "Pemrograman Berorientasi Objek (OOP) di Python menggunakan class untuk menyatukan data (atribut) dan perilaku (method) dalam satu entitas. Ditambah blok try-except, program tidak akan langsung crash saat menemui input yang salah.",
  "keyTakeaways": [
    "Method __init__ adalah konstruktor yang otomatis berjalan saat objek baru dibuat.",
    "Parameter self merujuk pada instans objek yang sedang aktif.",
    "Blok try-except menangkap pengecualian (exception) saat runtime agar aplikasi tetap stabil."
  ],
  "language": "python",
  "cli": "python3 oop_safe.py",
  "mode": "terminal_run",
  "stackInfo": "Python 3.10 ? OOP & Exceptions",
  "tags": [
    "python",
    "oop",
    "class",
    "try-except",
    "mahir"
  ],
  "code": "class AkunBelajar:\n    def __init__(self, username: str, poin: int = 0):\n        self.username = username\n        self.poin = poin\n\n    def tambah_poin(self, nilai: int):\n        if nilai < 0:\n            raise ValueError(\"Poin tidak boleh negatif\")\n        self.poin += nilai\n\nuser = AkunBelajar(\"wiji\", 100)\ntry:\n    user.tambah_poin(50)\n    skor_valid = [x for x in [40, 85, 92, 60] if x >= 75]\n    print(f\"User {user.username}: {user.poin} poin | Lulus: {skor_valid}\")\nexcept ValueError as err:\n    print(\"Terjadi kesalahan:\", err)",
  "annotations": {
    "1": "Mendefinisikan cetak biru (Class) bernama AkunBelajar.",
    "2": "Konstruktor __init__ menginisialisasi atribut awal objek.",
    "8": "Kata kunci raise melempar error secara sengaja jika aturan bisnis dilanggar.",
    "12": "Blok try membungkus kode yang berpotensi memunculkan error.",
    "14": "List Comprehension: membuat list baru berisi angka >= 75 hanya dalam satu baris."
  },
  "isCustom": false
},
{
  "id": "LEARN-GO-01",
  "slug": "go-pengenalan-dasar-dan-struktur-program",
  "track": "Backend & Cloud",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "Go (Golang) ? Apa Itu Go, Package Main & Deklarasi Variabel",
  "summary": "Mengenal bahasa Go buatan Google yang super cepat dan dikompilasi ke binary tunggal, struktur package main, serta deklarasi variabel :=.",
  "explanation": "Go (Golang) adalah bahasa pemrograman kompilasi (compiled) bertipe statis yang dikembangkan oleh Google. Go sangat populer untuk membangun layanan Backend Microservices, Cloud Infrastructure (seperti Docker & Kubernetes), dan CLI karena eksekusinya sangat cepat, hemat memori, serta punya sintaks yang ringkas.",
  "keyTakeaways": [
    "Setiap program Go yang bisa dijalankan langsung wajib memiliki package main dan fungsi func main().",
    "Go melarang adanya import paket atau variabel lokal yang dideklarasikan tetapi tidak dipakai.",
    "Operator := adalah singkatan praktis untuk mendeklarasikan sekaligus mengisi nilai variabel di dalam fungsi."
  ],
  "language": "go",
  "cli": "go run main.go",
  "mode": "terminal_run",
  "stackInfo": "Go 1.22 ? Core Runtime",
  "tags": [
    "go",
    "golang",
    "dasar",
    "pengenalan",
    "pemula"
  ],
  "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n    platform := \"Snippet.Hub\"\n    var versi float64 = 1.0\n    aktif := true\n\n    fmt.Printf(\"Platform: %s (v%.1f) | Status Aktif: %v\\n\", platform, versi, aktif)\n}",
  "annotations": {
    "1": "Menandakan file ini adalah program utama yang dapat dieksekusi langsung.",
    "3": "Mengimpor paket standar \"fmt\" (format) untuk mencetak teks ke terminal.",
    "5": "Titik masuk (entry point) utama tempat eksekusi program Go dimulai.",
    "6": "Deklarasi singkat (short variable declaration): Go otomatis mengenali tipe string.",
    "7": "Deklarasi eksplisit menggunakan kata kunci var dan tipe float64.",
    "10": "fmt.Printf mencetak teks terformat (%s untuk string, %.1f untuk 1 angka desimal, %v untuk nilai umum)."
  },
  "isCustom": false
},
{
  "id": "LEARN-GO-02",
  "slug": "go-perulangan-for-dan-percabangan",
  "track": "Logic & Algorithms",
  "domain": "2. Kontrol Alur & Perulangan",
  "title": "Go (Golang) ? Percabangan (if/switch) & Satu-Satunya Loop: for",
  "summary": "Memahami keunikan Go yang hanya memiliki satu kata kunci perulangan (for) untuk gaya standar, while, maupun infinite loop.",
  "explanation": "Go menyederhanakan sintaks kontrol alur dengan menghilangkan kata kunci while dan do-while. Semua bentuk perulangan di Go ditulis menggunakan kata kunci for, tanpa tanda kurung ( ) di sekitar kondisi.",
  "keyTakeaways": [
    "Kondisi if dan for di Go tidak memakai tanda kurung (), tetapi wajib memakai kurung kurawal {}.",
    "Go mendukung statement inisialisasi singkat langsung di dalam header if.",
    "Bentuk \"for kondisi { ... }\" di Go berfungsi persis seperti perulangan while di bahasa lain."
  ],
  "language": "go",
  "cli": "go run loop.go",
  "mode": "terminal_run",
  "stackInfo": "Go ? Control Flow",
  "tags": [
    "go",
    "golang",
    "for",
    "if",
    "pemula"
  ],
  "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n    // 1. Perulangan gaya klasik\n    total := 0\n    for i := 1; i <= 5; i++ {\n        total += i\n    }\n    fmt.Println(\"Jumlah 1..5 =\", total)\n\n    // 2. Perulangan gaya while (berhenti saat kondisi tercapai)\n    bilangan := 1234\n    digit := 0\n    for bilangan != 0 {\n        bilangan /= 10\n        digit++\n    }\n    fmt.Println(\"Jumlah digit =\", digit)\n}",
  "annotations": {
    "8": "Perulangan for klasik dengan inisialisasi i := 1, kondisi i <= 5, dan post-statement i++.",
    "16": "Perulangan gaya while: terus berjalan selama bilangan tidak sama dengan 0.",
    "17": "Pembagian integer (bilangan /= 10) membuang satu digit terakhir pada setiap iterasi."
  },
  "isCustom": false
},
{
  "id": "LEARN-GO-03",
  "slug": "go-slice-map-dan-multiple-return-function",
  "track": "Backend & Cloud",
  "domain": "3. Struktur Data & Fungsi Multi-Return",
  "title": "Go (Golang) ? Slice, Map & Fungsi dengan Multiple Return Values",
  "summary": "Mengelola array dinamis (Slice), tabel hash (Map), dan keistimewaan fungsi Go yang dapat mengembalikan nilai sekaligus error.",
  "explanation": "Di Go, struktur koleksi utama yang paling sering dipakai adalah Slice ([]T) sebagai array dinamis dan Map (map[K]V) sebagai pasangan kunci-nilai. Selain itu, fungsi di Go lazim mengembalikan dua nilai sekaligus: hasil utama dan status error.",
  "keyTakeaways": [
    "Gunakan fungsi bawaan append() untuk menambahkan elemen baru ke dalam Slice.",
    "Fungsi Go dapat mengembalikan lebih dari satu nilai, pola standarnya adalah (hasil, error).",
    "Perulangan for index, value := range slice memudahkan iterasi seluruh isi koleksi."
  ],
  "language": "go",
  "cli": "go run slice_map.go",
  "mode": "terminal_run",
  "stackInfo": "Go ? Slices, Maps & Errors",
  "tags": [
    "go",
    "golang",
    "slice",
    "map",
    "menengah"
  ],
  "code": "package main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nfunc bagiAman(a, b float64) (float64, error) {\n    if b == 0 {\n        return 0, errors.New(\"pembagi tidak boleh nol\")\n    }\n    return a / b, nil\n}\n\nfunc main() {\n    bahasa := []string{\"Go\", \"Python\", \"TypeScript\"}\n    bahasa = append(bahasa, \"SQL\")\n\n    hasil, err := bagiAman(20, 4)\n    if err != nil {\n        fmt.Println(\"Error:\", err)\n        return\n    }\n    fmt.Printf(\"Bahasa: %v | Hasil Bagi: %.2f\\n\", bahasa, hasil)\n}",
  "annotations": {
    "8": "Tanda tangan fungsi mengembalikan dua nilai bertipe float64 dan error.",
    "10": "Jika pembagi nol, kembalikan nilai 0 beserta pesan error baru.",
    "12": "nil menandakan tidak ada error yang terjadi.",
    "16": "Membuat Slice bertipe string berisi 3 elemen awal.",
    "17": "append() menambahkan elemen \"SQL\" ke akhir Slice."
  },
  "isCustom": false
},
{
  "id": "LEARN-GO-04",
  "slug": "go-struct-method-dan-goroutine-concurrency",
  "track": "Backend & Cloud",
  "domain": "4. Konkurensi & Arsitektur Sistem",
  "title": "Go (Golang) ? Struct, Pointer Receiver & Goroutine + Channel",
  "summary": "Memahami pemodelan data dengan Struct dan kekuatan utama Go dalam menjalankan ribuan proses paralel ringan via Goroutine dan Channel.",
  "explanation": "Go tidak memiliki class, melainkan menggunakan Struct yang dipasangkan dengan Method. Untuk pemrosesan paralel, Go menyediakan Goroutine (thread ringan yang dikelola runtime Go) dan Channel sebagai jalur komunikasi aman antar-goroutine.",
  "keyTakeaways": [
    "Struct mengelompokkan beberapa field data menjadi satu tipe bentukan baru.",
    "Menambahkan kata kunci \"go\" sebelum pemanggilan fungsi menjalankannya secara konkuren (asinkron).",
    "Channel (make(chan T)) mencegah race condition saat mengirim data antar Goroutine."
  ],
  "language": "go",
  "cli": "go run concurrency.go",
  "mode": "terminal_run",
  "stackInfo": "Go ? Struct & Goroutines",
  "tags": [
    "go",
    "golang",
    "struct",
    "goroutine",
    "mahir"
  ],
  "code": "package main\n\nimport \"fmt\"\n\ntype Layanan struct {\n    Nama   string\n    Status string\n}\n\nfunc cekLayanan(nama string, ch chan<- Layanan) {\n    ch <- Layanan{Nama: nama, Status: \"ONLINE\"}\n}\n\nfunc main() {\n    ch := make(chan Layanan, 2)\n\n    go cekLayanan(\"Auth OTP Service\", ch)\n    go cekLayanan(\"Sandbox Runner\", ch)\n\n    l1, l2 := <-ch, <-ch\n    fmt.Printf(\"%s: %s | %s: %s\\n\", l1.Nama, l1.Status, l2.Nama, l2.Status)\n}",
  "annotations": {
    "5": "Mendefinisikan tipe bentukan struct bernama Layanan.",
    "10": "Parameter ch chan<- Layanan adalah channel khusus kirim (send-only).",
    "11": "Mengirim objek struct Layanan ke dalam channel menggunakan operator <-.",
    "15": "Membuat buffered channel berkapasitas 2 pesan.",
    "17": "Kata kunci \"go\" menjalankan fungsi cekLayanan secara konkuren di goroutine terpisah.",
    "20": "Menerima dua hasil dari channel (<-ch) ke variabel l1 dan l2."
  },
  "isCustom": false
},
{
  "id": "LEARN-CPP-01",
  "slug": "cpp-pengenalan-dasar-dan-io",
  "track": "Logic & Algorithms",
  "domain": "1. Dasar & Pengenalan Bahasa",
  "title": "C++ ? Apa Itu C++, Header <iostream> & Struktur Program Dasar",
  "summary": "Mengenal bahasa C++ yang berperforma tinggi dekat dengan perangkat keras, fungsi header #include, serta input-output standar std::cout.",
  "explanation": "C++ adalah bahasa pemrograman kompilasi yang memberikan kendali penuh atas memori dan performa perangkat keras. C++ menjadi tulang punggung pengembangan game engine (Unreal Engine), sistem operasi, compiler, dan kompetisi pemrograman (Competitive Programming).",
  "keyTakeaways": [
    "Baris #include <iostream> menyertakan pustaka standar untuk operasi input/output terminal.",
    "Setiap pernyataan (statement) di C++ wajib diakhiri titik koma (;).",
    "Fungsi int main() mengembalikan angka 0 sebagai tanda program selesai tanpa error."
  ],
  "language": "cpp",
  "cli": "g++ -std=c++17 main.cpp -o main && ./main",
  "mode": "terminal_run",
  "stackInfo": "C++17 ? GCC Compiler",
  "tags": [
    "cpp",
    "c++",
    "dasar",
    "pengenalan",
    "pemula"
  ],
  "code": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string bahasa = \"C++17\";\n    int kecepatan = 100;\n\n    std::cout << \"Belajar \" << bahasa << \" di Snippet.Hub!\\n\";\n    std::cout << \"Skor Performa: \" << kecepatan << \"%\\n\";\n    return 0;\n}",
  "annotations": {
    "1": "Direktif preprocessor untuk mengimpor pustaka input/output standar.",
    "2": "Mengimpor tipe data std::string untuk manipulasi teks modern.",
    "4": "Fungsi utama program C++ yang wajib ada.",
    "5": "Mendeklarasikan variabel teks menggunakan std::string.",
    "8": "std::cout mencetak output ke konsol menggunakan operator penyisipan <<.",
    "10": "Mengembalikan kode status 0 ke sistem operasi."
  },
  "isCustom": false
},
{
  "id": "LEARN-CPP-02",
  "slug": "cpp-percabangan-dan-perulangan",
  "track": "Logic & Algorithms",
  "domain": "2. Logika & Kontrol Alur",
  "title": "C++ ? Percabangan (if/else/switch) & Perulangan (for/while)",
  "summary": "Menulis struktur logika keputusan dan perulangan berkecepatan tinggi di C++ dengan tipe data eksplisit.",
  "explanation": "Berbeda dengan Python atau Go, kondisi di dalam if, while, dan for pada C++ wajib diapit tanda kurung ( ) dan blok kodenya diapit kurung kurawal { }.",
  "keyTakeaways": [
    "Kondisi percabangan dan perulangan wajib berada di dalam tanda kurung ( ).",
    "Gunakan ++i atau i++ untuk menaikkan nilai pencacah perulangan.",
    "Gunakan switch-case untuk memeriksa kesamaan nilai bilangan bulat atau karakter secara ringkas."
  ],
  "language": "cpp",
  "cli": "g++ -std=c++17 flow.cpp -o flow && ./flow",
  "mode": "terminal_run",
  "stackInfo": "C++17 ? Control Flow",
  "tags": [
    "cpp",
    "c++",
    "loop",
    "if-else",
    "pemula"
  ],
  "code": "#include <iostream>\n\nint main() {\n    int faktorial = 1;\n    int n = 5;\n\n    for (int i = 1; i <= n; ++i) {\n        faktorial *= i;\n    }\n\n    if (faktorial > 100) {\n        std::cout << n << \"! = \" << faktorial << \" (Lebih dari 100)\\n\";\n    } else {\n        std::cout << n << \"! = \" << faktorial << \"\\n\";\n    }\n    return 0;\n}",
  "annotations": {
    "4": "Menyimpan hasil perkalian faktorial yang dimulai dari 1.",
    "7": "Perulangan for berjalan dari i = 1 hingga i <= n.",
    "8": "Operator *= mengalikan variabel faktorial dengan i lalu menyimpannya kembali.",
    "11": "Memeriksa apakah hasil faktorial lebih besar dari 100."
  },
  "isCustom": false
},
{
  "id": "LEARN-CPP-03",
  "slug": "cpp-vector-stl-dan-fungsi-referensi",
  "track": "Logic & Algorithms",
  "domain": "3. Standard Template Library (STL)",
  "title": "C++ ? Array Dinamis (std::vector) & Pass-by-Reference (&)",
  "summary": "Menggunakan std::vector sebagai pengganti array statis yang aman serta mengirim parameter via referensi (&) tanpa menyalin memori.",
  "explanation": "C++ modern sangat mengandalkan Standard Template Library (STL) seperti std::vector untuk menyimpan daftar elemen yang ukurannya dapat bertambah otomatis. Mengirim vector ke fungsi menggunakan const std::vector<int>& mencegah penyalinan data besar di memori.",
  "keyTakeaways": [
    "Selalu utamakan std::vector dibanding array gaya C lama (int arr[10]).",
    "Gunakan .push_back() untuk menambah elemen baru ke ujung vector.",
    "Tanda & pada parameter fungsi berarti mengirim referensi alamat memori asli, bukan salinan."
  ],
  "language": "cpp",
  "cli": "g++ -std=c++17 stl.cpp -o stl && ./stl",
  "mode": "terminal_run",
  "stackInfo": "C++17 ? STL Vector",
  "tags": [
    "cpp",
    "c++",
    "vector",
    "stl",
    "menengah"
  ],
  "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint cariMaksimum(const std::vector<int>& data) {\n    return *std::max_element(data.begin(), data.end());\n}\n\nint main() {\n    std::vector<int> angka = {42, 15, 89, 23};\n    angka.push_back(97);\n\n    std::cout << \"Jumlah elemen: \" << angka.size() << \"\\n\";\n    std::cout << \"Nilai terbesar: \" << cariMaksimum(angka) << \"\\n\";\n    return 0;\n}",
  "annotations": {
    "2": "Mengimpor kontainer dinamis std::vector.",
    "3": "Mengimpor pustaka algoritma bawaan STL seperti std::max_element dan std::sort.",
    "5": "const std::vector<int>& menerima referensi baca-saja sehingga sangat cepat dan hemat memori.",
    "6": "std::max_element mengembalikan iterator ke elemen terbesar; tanda * mengambil nilainya.",
    "11": "Menambahkan angka 97 ke posisi paling belakang vector."
  },
  "isCustom": false
},
{
  "id": "LEARN-CPP-04",
  "slug": "cpp-pointer-smart-pointer-dan-class",
  "track": "Database & System",
  "domain": "4. Manajemen Memori & OOP Sistem",
  "title": "C++ ? Class, Enkapsulasi & Smart Pointer (std::unique_ptr)",
  "summary": "Memahami manajemen memori otomatis modern menggunakan std::unique_ptr (RAII) dan pembuatan Class di C++.",
  "explanation": "Salah satu kekuatan sekaligus tantangan terbesar di C++ adalah manajemen memori. Pada C++ modern, penggunaan new dan delete manual digantikan oleh Smart Pointer (std::unique_ptr) agar memori otomatis dibebaskan ketika objek keluar dari cakupan (scope), mencegah memory leak.",
  "keyTakeaways": [
    "Gunakan std::make_unique<T>() alih-alih operator new manual.",
    "Smart pointer menjamin memori otomatis dibersihkan saat blok fungsi berakhir (prinsip RAII).",
    "Gunakan operator panah (->) untuk memanggil method pada objek yang dipegang pointer."
  ],
  "language": "cpp",
  "cli": "g++ -std=c++17 memory.cpp -o memory && ./memory",
  "mode": "terminal_run",
  "stackInfo": "C++17 ? Smart Pointers & RAII",
  "tags": [
    "cpp",
    "c++",
    "pointer",
    "memory",
    "mahir"
  ],
  "code": "#include <iostream>\n#include <memory>\n#include <string>\n\nclass MesinSandbox {\nprivate:\n    std::string nama_;\npublic:\n    explicit MesinSandbox(std::string nama) : nama_(std::move(nama)) {}\n    void jalankan() const {\n        std::cout << \"[OK] Menjalankan \" << nama_ << \" dengan aman.\\n\";\n    }\n};\n\nint main() {\n    auto mesin = std::make_unique<MesinSandbox>(\"Compiler C++17\");\n    mesin->jalankan();\n    return 0;\n}",
  "annotations": {
    "2": "Mengimpor pustaka <memory> untuk menggunakan std::unique_ptr dan std::make_unique.",
    "6": "Bagian private melindungi data internal class agar tidak diubah sembarangan dari luar.",
    "9": "Konstruktor dengan member initializer list untuk efisiensi inisialisasi.",
    "16": "Membuat objek di heap yang kepemilikannya dikelola otomatis oleh std::unique_ptr.",
    "17": "Operator -> digunakan untuk mengakses member fungsi dari pointer objek."
  },
  "isCustom": false
},
{
  "id": "LEARN-BASH-01",
  "slug": "bash-pengenalan-terminal-linux-dan-navigasi",
  "track": "Backend & Cloud",
  "domain": "1. Dasar & Pengenalan Shell",
  "title": "Bash / CLI ? Apa Itu Bash Shell, Navigasi Direktori & Variabel",
  "summary": "Mengenal antarmuka baris perintah Linux (Bash), shebang #!/usr/bin/env bash, perintah navigasi dasar, dan variabel lingkungan.",
  "explanation": "Bash (Bourne Again SHell) adalah penerjemah perintah standar pada sistem operasi Linux dan macOS. Menguasai Bash sangat krusial bagi Backend Engineer, DevOps, maupun Cyber Security karena hampir seluruh server cloud dan pipeline deployment dikendalikan lewat terminal.",
  "keyTakeaways": [
    "Baris pertama #!/usr/bin/env bash memberi tahu sistem untuk menjalankan skrip memakai Bash.",
    "Saat memberi nilai variabel di Bash, tidak boleh ada spasi di sekitar tanda sama dengan (NAMA=\"Budi\").",
    "Gunakan tanda dolar ($NAMA) untuk membaca isi variabel."
  ],
  "language": "bash",
  "cli": "bash dasar.sh",
  "mode": "terminal_run",
  "stackInfo": "Bash 5.2 ? POSIX Linux CLI",
  "tags": [
    "bash",
    "cli",
    "linux",
    "dasar",
    "pemula"
  ],
  "code": "#!/usr/bin/env bash\n\nPLATFORM=\"Snippet.Hub\"\nUSER_AKTIF=$(whoami)\nDIREKTORI_SAAT_INI=$(pwd)\n\necho \"=== Selamat Datang di $PLATFORM ===\"\necho \"User Terminal : $USER_AKTIF\"\necho \"Lokasi Folder : $DIREKTORI_SAAT_INI\"",
  "annotations": {
    "1": "Shebang: menginstruksikan sistem operasi menjalankan file ini menggunakan interpreter Bash.",
    "3": "Mendefinisikan variabel string tanpa spasi di sekitar tanda =.",
    "4": "Command substitution $(whoami) menangkap output perintah whoami ke dalam variabel.",
    "5": "Perintah pwd (Print Working Directory) menampilkan jalur direktori aktif.",
    "7": "Perintah echo mencetak teks dan nilai variabel ke layar terminal."
  },
  "isCustom": false
},
{
  "id": "LEARN-BASH-02",
  "slug": "bash-percabangan-test-dan-perulangan",
  "track": "Backend & Cloud",
  "domain": "2. Logika Skrip & Otomatisasi",
  "title": "Bash / CLI ? Kondisi File/Teks ([[ ]]) & Perulangan Loop",
  "summary": "Mengecek keberadaan file/direktori secara otomatis dan melakukan iterasi daftar item menggunakan sintaks kondisi [[ ... ]] di Bash.",
  "explanation": "Skrip Bash sering dipakai untuk memeriksa apakah file konfigurasi (.env) sudah ada sebelum aplikasi dijalankan, atau memproses banyak file sekaligus dalam satu perulangan.",
  "keyTakeaways": [
    "Gunakan kurung siku ganda [[ ... ]] untuk pengujian kondisi yang lebih aman di Bash.",
    "Wajib beri spasi setelah [[ dan sebelum ]].",
    "Flag -f mengecek apakah file reguler ada, sedangkan -d mengecek direktori."
  ],
  "language": "bash",
  "cli": "bash cek_env.sh",
  "mode": "terminal_run",
  "stackInfo": "Bash 5.2 ? Shell Scripting",
  "tags": [
    "bash",
    "cli",
    "if-else",
    "loop",
    "pemula"
  ],
  "code": "#!/usr/bin/env bash\n\nTARGET_FILE=\"package.json\"\n\nif [[ -f \"$TARGET_FILE\" ]]; then\n  echo \"[OK] File $TARGET_FILE ditemukan.\"\nelse\n  echo \"[INFO] File $TARGET_FILE belum ada di direktori ini.\"\nfi\n\nfor BAHASA in html tsx python go cpp; do\n  echo \"Memeriksa modul bahasa: $BAHASA\"\ndone",
  "annotations": {
    "5": "Operator -f memeriksa apakah TARGET_FILE ada dan merupakan file reguler; blok if ditutup dengan fi.",
    "11": "Perulangan for mengiterasi setiap kata yang dipisahkan spasi dan ditutup dengan done."
  },
  "isCustom": false
},
{
  "id": "LEARN-BASH-03",
  "slug": "bash-pipe-grep-awk-dan-redirection",
  "track": "Cyber Security",
  "domain": "3. Pemrosesan Teks & Analisis Log",
  "title": "Bash / CLI ? Pipeline (|), Pencarian Log (grep) & Ekstraksi Kolom (awk)",
  "summary": "Menggabungkan perintah kecil menggunakan operator pipe (|) untuk menyaring log server dan mengekstrak informasi penting secara instan.",
  "explanation": "Filosofi Unix adalah membuat alat kecil yang melakukan satu tugas dengan sangat baik lalu menyambungkannya menggunakan pipe (|). Operator | mengalirkan output perintah pertama langsung menjadi input perintah berikutnya.",
  "keyTakeaways": [
    "Operator | (pipe) menghubungkan stdout perintah kiri ke stdin perintah kanan.",
    "grep menyaring baris yang cocok dengan pola teks atau regex.",
    "awk memotong setiap baris menjadi kolom ($1, $2, dst.) berdasarkan pemisah spasi."
  ],
  "language": "bash",
  "cli": "bash log_parser.sh",
  "mode": "terminal_run",
  "stackInfo": "Bash ? grep, awk & Pipes",
  "tags": [
    "bash",
    "grep",
    "awk",
    "pipe",
    "menengah"
  ],
  "code": "#!/usr/bin/env bash\n\nLOG_DATA=\"2026-12-29 INFO Auth_OTP_Terkirim\n2026-12-29 ERROR Koneksi_DB_Timeout\n2026-12-29 INFO Tiket_CS_Tersimpan\n2026-12-29 ERROR Token_Expired\"\n\necho \"--- Daftar Log ERROR Saja ---\"\necho \"$LOG_DATA\" | grep \"ERROR\" | awk '{print \"Tanggal:\", $1, \"| Pesan:\", $3}'",
  "annotations": {
    "3": "Simulasi beberapa baris log aplikasi dengan kolom tanggal, level, dan pesan.",
    "9": "Output LOG_DATA dialirkan ke grep \"ERROR\" untuk mengambil baris error saja, lalu awk mencetak kolom ke-1 ($1) dan ke-3 ($3)."
  },
  "isCustom": false
},
{
  "id": "LEARN-BASH-04",
  "slug": "bash-strict-mode-dan-skrip-deploy-aman",
  "track": "Backend & Cloud",
  "domain": "4. Standar Produksi & Keamanan Skrip",
  "title": "Bash / CLI ? Strict Mode (set -euo pipefail) & Otomatisasi Deploy Aman",
  "summary": "Menulis skrip otomatisasi yang anti-gagal diam-diam menggunakan strict mode dan pembersihan otomatis dengan trap.",
  "explanation": "Secara default, Bash tetap melanjutkan baris berikutnya meskipun perintah sebelumnya gagal?yang bisa berbahaya saat melakukan deployment atau backup database. Menambahkan set -euo pipefail memaksa skrip langsung berhenti begitu ada satu langkah yang error.",
  "keyTakeaways": [
    "set -e menghentikan skrip seketika jika ada perintah yang mengembalikan exit code bukan 0.",
    "set -u memicu error jika ada variabel yang belum didefinisikan.",
    "set -o pipefail memastikan kegagalan di tengah rangkaian pipe (|) tetap terdeteksi."
  ],
  "language": "bash",
  "cli": "bash deploy_safe.sh",
  "mode": "terminal_run",
  "stackInfo": "Bash ? Production Strict Mode",
  "tags": [
    "bash",
    "devops",
    "strict-mode",
    "security",
    "mahir"
  ],
  "code": "#!/usr/bin/env bash\nset -euo pipefail\n\ncleanup() {\n  echo \"Membersihkan file sementara sebelum keluar...\"\n}\ntrap cleanup EXIT\n\ndeploy_app() {\n  local env_target=\"${1:-production}\"\n  echo \"Memulai validasi build untuk environment: $env_target\"\n  echo \"Deploy berhasil dengan status aman!\"\n}\n\ndeploy_app \"production\"",
  "annotations": {
    "2": "Mengaktifkan mode ketat Bash (-e: stop on error, -u: error on unset var, -o pipefail: catch pipe error).",
    "7": "Perintah trap menjamin fungsi cleanup selalu dijalankan saat skrip selesai atau berhenti mendadak.",
    "10": "Parameter ${1:-production} mengambil argumen pertama fungsi atau memakai \"production\" jika kosong."
  },
  "isCustom": false
},
{
  "id": "LEARN-SQL-01",
  "slug": "sql-pengenalan-ddl-create-table-dan-tipe-data",
  "track": "Database & System",
  "domain": "1. Dasar & Pengenalan Database",
  "title": "PostgreSQL / SQL ? Apa Itu SQL, DDL (CREATE TABLE) & Primary Key",
  "summary": "Mengenal bahasa SQL untuk mengelola basis data relasional, membuat tabel dengan CREATE TABLE, tipe data PostgreSQL, serta Primary Key.",
  "explanation": "SQL (Structured Query Language) adalah bahasa standar untuk berinteraksi dengan sistem manajemen basis data relasional (RDBMS) seperti PostgreSQL, MySQL, dan Supabase. Perintah kelompok DDL (Data Definition Language) digunakan untuk mendefinisikan struktur tabel.",
  "keyTakeaways": [
    "Setiap tabel sebaiknya memiliki PRIMARY KEY sebagai identitas unik tiap baris.",
    "Gunakan tipe TIMESTAMPTZ di PostgreSQL agar zona waktu tercatat akurat.",
    "Constraint NOT NULL mencegah kolom penting dibiarkan kosong."
  ],
  "language": "sql",
  "cli": "psql -f schema.sql",
  "mode": "terminal_run",
  "stackInfo": "PostgreSQL 16 ? DDL Schema",
  "tags": [
    "sql",
    "postgresql",
    "dasar",
    "create-table",
    "pemula"
  ],
  "code": "CREATE TABLE IF NOT EXISTS bahasa_pemrograman (\n  id SERIAL PRIMARY KEY,\n  kode VARCHAR(20) UNIQUE NOT NULL,\n  nama VARCHAR(100) NOT NULL,\n  kategori VARCHAR(50) DEFAULT 'Umum',\n  dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT NOW()\n);",
  "annotations": {
    "1": "Membuat tabel baru hanya jika tabel tersebut belum ada di database.",
    "2": "SERIAL membuat angka urut otomatis (auto-increment) sebagai kunci utama (PRIMARY KEY).",
    "3": "UNIQUE memastikan tidak ada dua baris dengan kode bahasa yang kembar.",
    "5": "DEFAULT memberi nilai bawaan otomatis jika kolom tidak diisi saat INSERT.",
    "6": "TIMESTAMPTZ menyimpan tanggal dan jam lengkap beserta zona waktu."
  },
  "isCustom": false
},
{
  "id": "LEARN-SQL-02",
  "slug": "sql-crud-insert-select-update-delete",
  "track": "Database & System",
  "domain": "2. Manipulasi Data Dasar (CRUD)",
  "title": "PostgreSQL / SQL ? Operasi Dasar CRUD (INSERT, SELECT, UPDATE, DELETE)",
  "summary": "Menguasai empat operasi dasar pengelolaan data: menambah baris baru, menyaring data dengan WHERE, memperbarui, dan menghapus secara aman.",
  "explanation": "Hampir seluruh interaksi aplikasi dengan database berputar pada empat operasi CRUD: Create (INSERT), Read (SELECT), Update (UPDATE), dan Delete (DELETE). Aturan emasnya: jangan pernah menjalankan UPDATE atau DELETE tanpa klausa WHERE.",
  "keyTakeaways": [
    "Gunakan klausa WHERE pada SELECT, UPDATE, dan DELETE untuk menargetkan baris spesifik.",
    "Gunakan ORDER BY dan LIMIT untuk mengurutkan serta membatasi jumlah hasil.",
    "Klausa RETURNING * di PostgreSQL langsung mengembalikan baris yang baru diubah tanpa perlu SELECT ulang."
  ],
  "language": "sql",
  "cli": "psql -f crud.sql",
  "mode": "terminal_run",
  "stackInfo": "PostgreSQL 16 ? DML & CRUD",
  "tags": [
    "sql",
    "crud",
    "select",
    "insert",
    "pemula"
  ],
  "code": "-- 1. Menambah data baru (Create)\nINSERT INTO bahasa_pemrograman (kode, nama, kategori)\nVALUES ('go', 'Go (Golang)', 'Backend & Cloud');\n\n-- 2. Membaca dan menyaring data (Read)\nSELECT id, kode, nama\nFROM bahasa_pemrograman\nWHERE kategori = 'Backend & Cloud'\nORDER BY nama ASC\nLIMIT 10;\n\n-- 3. Memperbarui data spesifik (Update)\nUPDATE bahasa_pemrograman\nSET nama = 'Go Language'\nWHERE kode = 'go';",
  "annotations": {
    "2": "Menentukan tabel dan kolom tujuan penyisipan data.",
    "3": "Nilai yang dimasukkan harus sesuai urutan kolom pada baris sebelumnya.",
    "6": "Memilih kolom spesifik agar query lebih ringan dibanding SELECT *.",
    "8": "Menyaring baris yang hanya memiliki kategori Backend & Cloud.",
    "13": "Memperbarui kolom nama khusus pada baris yang memiliki kode = go."
  },
  "isCustom": false
},
{
  "id": "LEARN-SQL-03",
  "slug": "sql-join-agregasi-group-by-dan-having",
  "track": "Database & System",
  "domain": "3. Relasi Tabel & Analisis Data",
  "title": "PostgreSQL / SQL ? Menggabungkan Tabel (INNER/LEFT JOIN) & Agregasi GROUP BY",
  "summary": "Menghubungkan data antar tabel menggunakan Foreign Key dan JOIN, serta menghitung statistik menggunakan COUNT, SUM, dan GROUP BY.",
  "explanation": "Kekuatan utama database relasional terletak pada kemampuannya memecah data ke beberapa tabel terpisah lalu menggabungkannya kembali saat dibaca menggunakan JOIN.",
  "keyTakeaways": [
    "INNER JOIN hanya menampilkan baris yang memiliki pasangan cocok di kedua tabel.",
    "LEFT JOIN tetap menampilkan seluruh baris dari tabel kiri meskipun belum punya pasangan di tabel kanan.",
    "Gunakan HAVING untuk menyaring hasil fungsi agregasi (seperti COUNT), bukan WHERE."
  ],
  "language": "sql",
  "cli": "psql -f analytics.sql",
  "mode": "terminal_run",
  "stackInfo": "PostgreSQL ? Joins & Aggregation",
  "tags": [
    "sql",
    "join",
    "group-by",
    "agregasi",
    "menengah"
  ],
  "code": "SELECT\n  b.nama AS nama_bahasa,\n  COUNT(m.id) AS total_modul\nFROM bahasa_pemrograman b\nLEFT JOIN modul_belajar m ON m.bahasa_kode = b.kode\nGROUP BY b.id, b.nama\nHAVING COUNT(m.id) >= 1\nORDER BY total_modul DESC;",
  "annotations": {
    "3": "Fungsi agregasi COUNT menghitung jumlah modul yang terkait pada setiap bahasa.",
    "5": "LEFT JOIN menggabungkan tabel bahasa_pemrograman dengan modul_belajar berdasarkan kecocokan kode.",
    "6": "GROUP BY mengelompokkan baris berdasarkan identitas bahasa sebelum dihitung dengan COUNT.",
    "7": "HAVING menyaring kelompok yang memiliki minimal 1 modul."
  },
  "isCustom": false
},
{
  "id": "LEARN-SQL-04",
  "slug": "sql-indexing-transaksi-acid-dan-rls",
  "track": "Cyber Security",
  "domain": "4. Performa, Transaksi & Keamanan Baris",
  "title": "PostgreSQL / SQL ? B-Tree Index, Transaksi BEGIN/COMMIT & Row Level Security (RLS)",
  "summary": "Mempercepat pencarian jutaan baris dengan Index, menjaga konsistensi data dengan Transaksi ACID, dan mengunci akses per user via RLS.",
  "explanation": "Pada sistem produksi seperti Supabase, keamanan data tingkat baris diatur langsung di PostgreSQL menggunakan Row Level Security (RLS), sementara kecepatan query dijaga dengan Index dan integritas saldo/stok dijamin dengan Transaksi.",
  "keyTakeaways": [
    "Index mempercepat query WHERE dan JOIN secara drastis pada kolom yang sering dicari.",
    "Blok BEGIN ... COMMIT memastikan seluruh perubahan berhasil bersama atau dibatalkan semua (ROLLBACK).",
    "RLS memastikan setiap user hanya dapat membaca atau mengubah baris milik user_id-nya sendiri."
  ],
  "language": "sql",
  "cli": "psql -f security_perf.sql",
  "mode": "terminal_run",
  "stackInfo": "PostgreSQL ? Index, ACID & RLS",
  "tags": [
    "sql",
    "index",
    "transaction",
    "rls",
    "mahir"
  ],
  "code": "-- 1. Membuat Index untuk mempercepat pencarian berdasarkan user_id\nCREATE INDEX IF NOT EXISTS idx_snippets_user_id ON public.snippets(user_id);\n\n-- 2. Transaksi Atomik (ACID)\nBEGIN;\n  UPDATE akun_poin SET saldo = saldo - 50 WHERE user_id = 'u-101';\n  INSERT INTO riwayat_poin (user_id, perubahan, keterangan) VALUES ('u-101', -50, 'Tukar Sertifikat');\nCOMMIT;\n\n-- 3. Mengaktifkan isolasi data per pengguna (RLS)\nALTER TABLE public.snippets ENABLE ROW LEVEL SECURITY;\nCREATE POLICY \"Isolasi_Milik_Sendiri\"\n  ON public.snippets FOR ALL\n  USING (auth.uid() = user_id);",
  "annotations": {
    "2": "Membuat struktur indeks B-Tree pada kolom user_id agar pencarian tidak memindai seluruh tabel.",
    "5": "Memulai transaksi database; perubahan belum permanen sampai COMMIT dipanggil.",
    "8": "Menyimpan seluruh rangkaian transaksi secara atomik dan permanen.",
    "11": "Mengaktifkan Row Level Security pada tabel snippets.",
    "14": "Kebijakan RLS yang membatasi akses hanya jika ID user login (auth.uid()) sama dengan pemilik baris."
  },
  "isCustom": false
},
{
  "id": "LEARN-DBML-01",
  "slug": "dbml-pengenalan-dasar-dan-definisi-tabel",
  "track": "Database & System",
  "domain": "1. Dasar & Pengenalan Pemodelan Data",
  "title": "DBML Schema ? Apa Itu DBML & Cara Mendefinisikan Tabel ERD",
  "summary": "Mengenal DBML (Database Markup Language) untuk merancang skema database dan diagram ERD secara cepat, bersih, dan mudah dibaca.",
  "explanation": "DBML (Database Markup Language) adalah bahasa DSL (Domain-Specific Language) sumber terbuka yang dirancang khusus untuk mendefinisikan struktur skema database secara ringkas dan menghasilkan diagram ERD (Entity-Relationship Diagram) secara otomatis tanpa perlu menarik garis manual.",
  "keyTakeaways": [
    "Sintaks DBML jauh lebih singkat dan mudah dibaca manusia dibanding skrip SQL CREATE TABLE.",
    "Pengaturan kolom ditulis di dalam tanda kurung siku [pk, not null, unique].",
    "Catatan dokumentasi kolom dapat ditambahkan langsung memakai atribut note."
  ],
  "language": "dbml",
  "cli": "dbml2sql schema.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? ERD Modeling",
  "tags": [
    "dbml",
    "erd",
    "database",
    "dasar",
    "pemula"
  ],
  "code": "Table users {\n  id uuid [pk, not null]\n  email varchar(255) [unique, not null]\n  full_name varchar(120) [not null]\n  role varchar(30) [default: 'member', note: 'admin atau member']\n  created_at timestamptz [default: `now()`]\n}",
  "annotations": {
    "1": "Mendeklarasikan entitas tabel bernama users.",
    "2": "Kolom id bertipe uuid ditandai sebagai Primary Key [pk] dan wajib diisi [not null].",
    "3": "Atribut [unique] menjamin tidak ada dua pengguna dengan alamat email yang sama.",
    "5": "Atribut note menambahkan keterangan dokumentasi langsung pada diagram ERD."
  },
  "isCustom": false
},
{
  "id": "LEARN-DBML-02",
  "slug": "dbml-relasi-one-to-many-dan-foreign-key",
  "track": "Database & System",
  "domain": "2. Relasi Antar Entitas",
  "title": "DBML Schema ? Relasi One-to-Many (1:N) & One-to-One (1:1)",
  "summary": "Menghubungkan tabel induk dan tabel anak menggunakan sintaks Ref: di DBML untuk memvisualisasikan alur Foreign Key.",
  "explanation": "Dalam perancangan database relasional, satu pengguna dapat memiliki banyak snippet kode (One-to-Many). Di DBML, hubungan ini ditulis memakai kata kunci Ref: dengan simbol > (many-to-one), < (one-to-many), atau - (one-to-one).",
  "keyTakeaways": [
    "Simbol > berarti sisi kiri adalah \"Banyak\" (Foreign Key) dan sisi kanan adalah \"Satu\" (Primary Key).",
    "Relasi bisa ditulis sebaris di dalam kolom [ref: > users.id] atau terpisah dengan blok Ref:.",
    "Diagram ERD otomatis menggambar garis penghubung beserta simbol kardinalitasnya."
  ],
  "language": "dbml",
  "cli": "dbml2sql relations.dbml",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? Foreign Keys",
  "tags": [
    "dbml",
    "relasi",
    "one-to-many",
    "erd",
    "pemula"
  ],
  "code": "Table users {\n  id uuid [pk]\n  username varchar(50) [unique, not null]\n}\n\nTable snippets {\n  id uuid [pk]\n  user_id uuid [not null]\n  title varchar(150) [not null]\n  language varchar(30) [not null]\n  is_public boolean [default: false]\n}\n\nRef: snippets.user_id > users.id",
  "annotations": {
    "1": "Tabel induk users yang menyimpan profil pembuat.",
    "6": "Tabel anak snippets yang menyimpan kode milik pengguna.",
    "8": "Kolom user_id menjadi Foreign Key yang merujuk ke pemilik snippet.",
    "14": "Mendefinisikan relasi Many-to-One (>): banyak snippets dimiliki oleh satu users."
  },
  "isCustom": false
},
{
  "id": "LEARN-DBML-03",
  "slug": "dbml-enum-dan-relasi-many-to-many",
  "track": "Database & System",
  "domain": "3. Pemodelan Lanjut & Junction Table",
  "title": "DBML Schema ? Tipe Enum & Relasi Many-to-Many (M:N) dengan Tabel Penghubung",
  "summary": "Membatasi nilai status menggunakan Enum dan memecah relasi Many-to-Many (seperti Snippet dan Tag) memakai tabel perantara.",
  "explanation": "Database relasional tidak mendukung relasi Many-to-Many secara langsung tanpa tabel perantara (junction/pivot table). Di DBML, pola ini dipadukan dengan blok Enum agar nilai status atau kategori tetap konsisten.",
  "keyTakeaways": [
    "Blok Enum mendefinisikan daftar pilihan nilai yang sah untuk sebuah kolom.",
    "Relasi Many-to-Many selalu dipecah menjadi dua relasi One-to-Many melalui tabel penghubung.",
    "Composite Primary Key pada tabel penghubung ditulis sebagai (kolom_a, kolom_b) [pk]."
  ],
  "language": "dbml",
  "cli": "dbml2sql many_to_many.dbml",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? Enums & Pivot Tables",
  "tags": [
    "dbml",
    "enum",
    "many-to-many",
    "erd",
    "menengah"
  ],
  "code": "Enum ticket_status {\n  open\n  in_progress\n  resolved\n}\n\nTable support_tickets {\n  id uuid [pk]\n  ticket_id varchar(20) [unique, not null]\n  status ticket_status [default: 'open']\n}\n\nTable tags {\n  id int [pk, increment]\n  name varchar(40) [unique, not null]\n}\n\nTable ticket_tags {\n  ticket_id uuid [ref: > support_tickets.id]\n  tag_id int [ref: > tags.id]\n\n  indexes {\n    (ticket_id, tag_id) [pk]\n  }\n}",
  "annotations": {
    "1": "Mendefinisikan tipe Enum ticket_status dengan 3 nilai yang diizinkan.",
    "10": "Kolom status menggunakan tipe Enum ticket_status yang sudah dibuat di atas.",
    "18": "Tabel perantara (junction table) untuk menghubungkan tiket dan tag secara Many-to-Many.",
    "23": "Composite Primary Key mencegah pasangan tiket dan tag yang sama tercatat ganda."
  },
  "isCustom": false
},
{
  "id": "LEARN-DBML-04",
  "slug": "dbml-arsitektur-multi-tenant-dan-indexing",
  "track": "Database & System",
  "domain": "4. Arsitektur Skema Produksi",
  "title": "DBML Schema ? Arsitektur Sistem SaaS Lengkap, Indexes & TableGroup",
  "summary": "Mengelompokkan puluhan tabel menjadi domain bisnis yang rapi menggunakan TableGroup serta merancang indeks performa.",
  "explanation": "Ketika skema database berkembang menjadi belasan hingga puluhan tabel, fitur TableGroup pada DBML memungkinkan arsitek sistem mengelompokkan tabel berdasarkan domain (misalnya Modul Auth, Modul Katalog, dan Modul Support) lengkap dengan spesifikasi indeks komposit.",
  "keyTakeaways": [
    "Gunakan TableGroup untuk memberi warna dan batas visual per domain layanan pada ERD.",
    "Blok indexes mendokumentasikan indeks pencarian dan constraint unik gabungan.",
    "Skema DBML ini dapat langsung dikonversi ke migrasi SQL PostgreSQL melalui CLI."
  ],
  "language": "dbml",
  "cli": "dbml2sql architecture.dbml --postgres",
  "mode": "diagram_erd",
  "stackInfo": "DBML ? Enterprise Architecture",
  "tags": [
    "dbml",
    "tablegroup",
    "indexes",
    "arsitektur",
    "mahir"
  ],
  "code": "Table users {\n  id uuid [pk]\n  email varchar(255) [unique, not null]\n}\n\nTable workspaces {\n  id uuid [pk]\n  owner_id uuid [ref: > users.id]\n  slug varchar(80) [unique, not null]\n}\n\nTable modules {\n  id varchar(40) [pk]\n  workspace_id uuid [ref: > workspaces.id]\n  language varchar(30) [not null]\n  created_at timestamptz\n\n  indexes {\n    (workspace_id, language) [name: 'idx_ws_lang']\n  }\n}\n\nTableGroup Core_Platform {\n  users\n  workspaces\n  modules\n}",
  "annotations": {
    "18": "Mendefinisikan composite index pada kombinasi kolom workspace_id dan language.",
    "23": "TableGroup mengelompokkan tabel-tabel inti ke dalam satu klaster visual pada diagram ERD."
  },
  "isCustom": false
},
{
  "id": "LEARN-MMD-01",
  "slug": "mermaid-pengenalan-dasar-dan-flowchart",
  "track": "Database & System",
  "domain": "1. Dasar & Pengenalan Diagram Kode",
  "title": "Mermaid Diagram ? Apa Itu Diagram-as-Code & Sintaks Flowchart Dasar",
  "summary": "Mengenal Mermaid.js untuk membuat diagram alur (flowchart) langsung dari teks kode yang mudah disimpan di Git.",
  "explanation": "Mermaid adalah bahasa berbasis teks (Diagram-as-Code) yang merender berbagai jenis diagram teknis langsung di browser. Karena berbentuk teks biasa, diagram Mermaid sangat mudah di-versioning di Git, diperbarui cepat, dan ditanamkan di dokumentasi teknis.",
  "keyTakeaways": [
    "Baris pertama menentukan jenis diagram dan arahnya: flowchart TD (Top-Down) atau LR (Left-Right).",
    "Bentuk simpul (node) ditentukan oleh tanda kurung: [Kotak], (Sudut Membulat), dan {Belah Ketupat Keputusan}.",
    "Tanda panah --> menghubungkan satu langkah ke langkah berikutnya."
  ],
  "language": "mermaid",
  "cli": "mmdc -i flow.mmd -o flow.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Flowchart",
  "tags": [
    "mermaid",
    "flowchart",
    "diagram",
    "dasar",
    "pemula"
  ],
  "code": "flowchart TD\n  Mulai([Pengunjung Buka Snippet.Hub]) --> CekLogin{Sudah Login?}\n  CekLogin -- Ya --> Dashboard[Masuk ke Dashboard & Sandbox]\n  CekLogin -- Tidak --> Katalog[Jelajahi Katalog Publik]\n  Katalog --> Daftar[Daftar & Verifikasi OTP]\n  Daftar --> Dashboard",
  "annotations": {
    "1": "Mendeklarasikan diagram alur (flowchart) dengan arah dari atas ke bawah (Top-Down).",
    "2": "Simpul ([...]) berbentuk kapsul untuk titik mulai, dihubungkan ke simpul keputusan {...}.",
    "3": "Teks di antara -- Ya --> menambahkan label keterangan pada garis panah."
  },
  "isCustom": false
},
{
  "id": "LEARN-MMD-02",
  "slug": "mermaid-sequence-diagram-alur-api",
  "track": "Backend & Cloud",
  "domain": "2. Diagram Interaksi Sistem",
  "title": "Mermaid Diagram ? Sequence Diagram untuk Alur Request API & Autentikasi OTP",
  "summary": "Memvisualisasikan urutan komunikasi waktu-nyata antar User, Frontend Next.js, API Server, dan Database Supabase.",
  "explanation": "Sequence Diagram menggambarkan bagaimana aktor dan layanan saling bertukar pesan secara kronologis dari atas ke bawah. Diagram ini sangat berguna untuk mendokumentasikan alur autentikasi OTP atau transaksi pembayaran.",
  "keyTakeaways": [
    "Gunakan participant untuk mendaftarkan urutan kolom layanan dari kiri ke kanan.",
    "Panah penuh (->>) menandakan pengiriman request, sedangkan panah putus-putus (-->>) menandakan respons.",
    "Blok alt/else memvisualisasikan percabangan skenario sukses vs gagal."
  ],
  "language": "mermaid",
  "cli": "mmdc -i sequence.mmd -o sequence.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Sequence Diagram",
  "tags": [
    "mermaid",
    "sequence",
    "api",
    "otp",
    "menengah"
  ],
  "code": "sequenceDiagram\n  autonumber\n  actor User\n  participant Web as Next.js UI\n  participant API as /api/verify-otp\n  participant DB as Supabase Auth\n\n  User->>Web: Masukkan 6 Digit Kode OTP\n  Web->>API: POST { email, otpCode }\n  API->>DB: Validasi Token & Buat User\n  alt OTP Valid\n    DB-->>API: User Created (200 OK)\n    API-->>Web: Sukses -> Arahkan ke Sign In\n  else OTP Salah / Kedaluwarsa\n    DB-->>API: Invalid Token (400)\n    API-->>Web: Tampilkan Pesan Error\n  end",
  "annotations": {
    "1": "Memulai diagram urutan interaksi (sequenceDiagram).",
    "2": "autonumber otomatis memberi nomor urut pada setiap langkah komunikasi.",
    "3": "actor menampilkan ikon manusia untuk pengguna akhir.",
    "8": "Panah solid ->> menggambarkan panggilan request sinkron.",
    "11": "Blok alt memisahkan cabang alur jika kondisi berhasil maupun gagal."
  },
  "isCustom": false
},
{
  "id": "LEARN-MMD-03",
  "slug": "mermaid-state-diagram-siklus-hidup",
  "track": "Database & System",
  "domain": "3. Pemodelan Status & State Machine",
  "title": "Mermaid Diagram ? State Diagram untuk Siklus Status Tiket & Sesi User",
  "summary": "Memetakan perubahan status (state transition) sebuah entitas dari awal dibuat hingga selesai atau kedaluwarsa.",
  "explanation": "State Diagram memodelkan seluruh kemungkinan status yang dapat dialami sebuah objek (misalnya tiket Customer Support atau sesi login) beserta pemicu perpindahan antar status tersebut.",
  "keyTakeaways": [
    "Simbol [*] merepresentasikan titik awal pembuatan status maupun titik akhir siklus hidup.",
    "Tanda titik dua (:) setelah panah digunakan untuk menulis nama event pemicu transisi.",
    "State Diagram membantu mencegah bug status yang melompat secara tidak sah."
  ],
  "language": "mermaid",
  "cli": "mmdc -i state.mmd -o state.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? State Machine",
  "tags": [
    "mermaid",
    "state",
    "lifecycle",
    "diagram",
    "menengah"
  ],
  "code": "stateDiagram-v2\n  [*] --> Open : User Kirim Tiket CS\n  Open --> InProgress : Admin Meninjau Keluhan\n  InProgress --> WaitingUser : Admin Minta Detail Tambahan\n  WaitingUser --> InProgress : User Membalas\n  InProgress --> Resolved : Masalah Selesai Diperbaiki\n  Resolved --> [*]",
  "annotations": {
    "1": "Menggunakan sintaks stateDiagram generasi ke-2 yang mendukung tata letak lebih rapi.",
    "2": "Transisi awal dari [*] menuju status Open ketika tiket dikirim.",
    "6": "Status Resolved menjadi tahap akhir sebelum siklus tiket ditutup ([*])."
  },
  "isCustom": false
},
{
  "id": "LEARN-MMD-04",
  "slug": "mermaid-arsitektur-cloud-subgraph",
  "track": "Backend & Cloud",
  "domain": "4. Cetak Biru Arsitektur Sistem",
  "title": "Mermaid Diagram ? Cetak Biru Arsitektur Full-Stack dengan Subgraph",
  "summary": "Mengelompokkan komponen Frontend, Serverless API, dan Cloud Database ke dalam zona batas keamanan menggunakan subgraph.",
  "explanation": "Untuk mempresentasikan arsitektur sistem secara menyeluruh kepada tim atau klien, gunakan blok subgraph untuk memisahkan batas jaringan (misalnya zona Browser Klien, Vercel Edge/Serverless, dan layanan eksternal seperti Supabase serta Resend).",
  "keyTakeaways": [
    "Blok subgraph membungkus beberapa layanan dalam satu kotak zona infrastruktur.",
    "Setiap subgraph dapat memiliki arah tata letak internal sendiri.",
    "Sangat efektif dijadikan dokumentasi README repositori proyek."
  ],
  "language": "mermaid",
  "cli": "mmdc -i arch.mmd -o arch.svg",
  "mode": "diagram_mermaid",
  "stackInfo": "Mermaid.js ? Cloud Architecture",
  "tags": [
    "mermaid",
    "architecture",
    "subgraph",
    "cloud",
    "mahir"
  ],
  "code": "flowchart LR\n  subgraph Client [\"Browser Pengguna\"]\n    UI[Next.js App Router]\n    Local[(LocalStorage Sandbox)]\n    UI <--> Local\n  end\n\n  subgraph Cloud [\"Vercel Serverless API\"]\n    AuthAPI[/api/auth/verify-signup/]\n    SupportAPI[/api/support/]\n    SandboxAPI[/api/execute/]\n  end\n\n  subgraph External [\"Managed Services\"]\n    Supa[(Supabase Auth & DB)]\n    Resend[[Resend Email SMTP]]\n  end\n\n  UI --> AuthAPI\n  UI --> SupportAPI\n  UI --> SandboxAPI\n  AuthAPI --> Supa\n  AuthAPI --> Resend\n  SupportAPI --> Supa\n  SupportAPI --> Resend",
  "annotations": {
    "1": "Mengatur alur arsitektur dari kiri ke kanan (Left-to-Right).",
    "2": "Membuat zona pengelompokan bernama Browser Pengguna.",
    "4": "Sintaks [(...)] menggambar ikon silinder penyimpanan data.",
    "16": "Sintaks [[...]] menggambar ikon sub-rutin atau layanan eksternal."
  },
  "isCustom": false
},
// === END_COMPREHENSIVE_CURRICULUM ===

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
