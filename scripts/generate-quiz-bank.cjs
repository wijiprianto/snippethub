const fs = require('fs');

const SPECS = [
  {
    track: 'Web Development',
    code: 'WEB',
    languages: [
      {
        name: 'HTML/CSS',
        tag: 'CSS',
        seeds: [
          ['Flexbox Layout', '.box { display: flex; justify-content: space-between; align-items: center; }',
            'Properti Flexbox manakah yang mengatur distribusi ruang di sepanjang sumbu utama (main axis)?',
            'justify-content', ['align-items', 'align-self', 'flex-wrap'],
            'justify-content mengatur perataan dan jarak antar item di sepanjang main axis kontainer flex.',
            'Apa efek `flex: 1 1 0%` pada item di dalam kontainer Flex?',
            'Item dapat membesar dan menyusut secara proporsional dari basis awal 0% untuk membagi sisa ruang merata',
            ['Item terkunci pada lebar 0px dan tersembunyi', 'Item tidak pernah menyusut saat layar mengecil', 'Item berpindah ke baris baru secara paksa'],
            'flex-grow: 1, flex-shrink: 1, dan flex-basis: 0% membuat semua item berbagi ruang tersedia secara sama rata.',
            'Mengapa `min-width: 0` sering diperlukan pada flex child yang berisi teks panjang dengan `truncate`?',
            'Karena default min-width: auto mencegah flex item menyusut lebih kecil dari lebar konten intrinsiknya',
            ['Karena overflow: hidden tidak berfungsi di dalam Flexbox', 'Untuk menonaktifkan hardware acceleration', 'Agar flex-direction berubah menjadi column'],
            'Secara bawaan flex item memiliki min-width: auto sehingga teks tidak mau mengecil; min-width: 0 mengizinkan penyusutan dan elipsis.'],
          ['CSS Grid & Responsive', '.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }',
            'Fungsi CSS Grid manakah yang menetapkan batas lebar minimum dan maksimum track kolom?',
            'minmax(min, max)', ['clamp-track(min, max)', 'fit-content(min, max)', 'grid-range(min, max)'],
            'minmax(240px, 1fr) menjaga kolom tidak lebih sempit dari 240px sambil tetap fleksibel melebar.',
            'Apa perbedaan `auto-fit` dan `auto-fill` pada `repeat()` saat jumlah item lebih sedikit dari lebar kontainer?',
            'auto-fit menciutkan track kosong menjadi 0px agar item yang ada melebar penuh, sedangkan auto-fill mempertahankan ruang track kosong',
            ['auto-fill hanya berlaku untuk grid-template-rows', 'auto-fit membatasi maksimal 3 kolom', 'Keduanya menghasilkan tata letak identik'],
            'auto-fit menggabungkan track kosong sehingga item yang ada mengisi seluruh lebar kontainer.',
            'Bagaimana cara membuat elemen anak CSS Grid membentang dari kolom pertama hingga garis kolom paling akhir tanpa tahu jumlah kolom pastinya?',
            'grid-column: 1 / -1', ['grid-column: 1 / all', 'grid-column: span full', 'grid-column: 0 / auto'],
            'Indeks garis negatif -1 selalu merujuk pada garis eksplisit paling akhir dari grid.'],
          ['Semantic HTML & A11y', '<button type="button" aria-expanded="false" aria-controls="menu-panel">Menu</button>',
            'Elemen HTML5 semantik manakah yang paling tepat untuk membungkus navigasi utama tautan situs?',
            '<nav>', ['<aside>', '<article>', '<figure>'],
            '<nav> menandai blok tautan navigasi utama bagi browser dan pembaca layar (screen reader).',
            'Apa fungsi atribut `aria-live="polite"` pada elemen notifikasi status (toast/alert)?',
            'Memberi tahu screen reader untuk membacakan perubahan teks secara otomatis saat pengguna selesai berinteraksi tanpa memotong ucapan aktif',
            ['Mengubah elemen menjadi modal dialog', 'Memblokir klik mouse di luar elemen', 'Menjalankan polling API setiap 1 detik'],
            'aria-live="polite" memastikan pembaruan dinamis tetap aksesibel bagi pengguna tunanetra.',
            'Mengapa `<button type="button">` jauh lebih disarankan daripada `<div onClick={...}>` untuk tombol interaktif?',
            'Button bawaan sudah memiliki fokus keyboard (Tab), aktivasi Enter/Space, dan peran aksesibilitas native tanpa kode tambahan',
            ['Div tidak mendukung event onClick di React', 'Button otomatis memiliki styling Tailwind lengkap', 'Div tidak bisa memuat ikon SVG'],
            'Elemen <button> mendukung aksesibilitas keyboard dan assistive technology secara native sesuai standar WAI-ARIA.'],
          ['Specificity & Cascade', '@layer base, components, utilities;',
            'Manakah selektor CSS dengan tingkat spesifisitas paling tinggi di antara pilihan berikut?',
            '#header-nav', ['.nav-item', 'header nav a', 'button[type="button"]'],
            'ID selector (#header-nav) memiliki bobot spesifisitas (1,0,0) yang jauh lebih tinggi dibanding class atau elemen.',
            'Apa fungsi aturan `@layer` (Cascade Layers) pada CSS modern seperti Tailwind v4?',
            'Mengelompokkan aturan CSS ke dalam lapisan prioritas eksplisit sehingga urutan layer mengalahkan spesifisitas selektor di dalamnya',
            ['Mengompresi file CSS menjadi format WebAssembly', 'Menonaktifkan media queries pada perangkat mobile', 'Membuat variabel CSS tidak bisa di-override'],
            'Cascade Layers mencegah perang spesifisitas (!important) dengan menentukan hierarki layer secara deterministik.',
            'Bagaimana cara kerja properti `isolation: isolate` dalam mengatasi konflik `z-index` antar komponen?',
            'Menciptakan stacking context baru pada kontainer sehingga z-index elemen di dalamnya tidak bocor keluar',
            ['Menghapus seluruh z-index elemen anak', 'Memaksa elemen selalu berada di atas modal', 'Mengubah posisi elemen menjadi fixed'],
            'isolation: isolate membentuk stacking context bersih tanpa perlu memanipulasi opacity atau transform.'],
          ['Modern CSS Units & Functions', '.hero-title { font-size: clamp(1.5rem, 2.5vw + 1rem, 3rem); }',
            'Apa fungsi fungsi CSS `clamp(min, val, max)`?',
            'Membatasi nilai ukuran agar tetap berada di antara batas minimum dan maksimum secara responsif',
            ['Menggabungkan dua warna gradien', 'Menghitung sudut rotasi 3D', 'Mengulang background image'],
            'clamp() menyederhanakan fluid typography tanpa perlu banyak breakpoint media query.',
            'Kapan satuan viewport dinamis `100dvh` lebih unggul daripada `100vh` pada browser mobile?',
            'Saat address bar browser mobile muncul atau menyusut sehingga tinggi layar tidak terpotong di bagian bawah',
            ['Saat mencetak halaman ke PDF A4', 'Ketika elemen berada di dalam iframe tersembunyi', 'Hanya saat orientasi layar landscape'],
            'dvh (Dynamic Viewport Height) menyesuaikan tinggi secara real-time mengikuti tampilan toolbar browser mobile.',
            'Apa kegunaan pseudo-class `:has()` (parent selector) pada CSS modern?',
            'Memilih elemen induk berdasarkan kondisi atau keberadaan elemen anak/saudara di dalamnya tanpa JavaScript',
            ['Mengecek apakah browser mendukung WebGL', 'Menghapus class CSS saat hover', 'Mengimpor font eksternal secara asinkron'],
            ':has() memungkinkan styling kontainer induk secara kondisional berdasarkan state elemen di dalamnya (misalnya :has(input:invalid)).']
        ]
      },
      {
        name: 'JavaScript',
        tag: 'JS',
        seeds: [
          ['Async & Event Loop', 'Promise.allSettled([fetchUser(), fetchStats()]).then(console.log);',
            'Metode array manakah yang mengembalikan array baru hasil transformasi setiap elemen tanpa memodifikasi array asal?',
            'map()', ['forEach()', 'push()', 'splice()'],
            'map() selalu menghasilkan array baru berukuran sama berdasarkan nilai return callback.',
            'Apa perbedaan `Promise.all()` dan `Promise.allSettled()` saat salah satu Promise mengalami reject?',
            'Promise.all langsung reject begitu ada satu kegagalan, sedangkan Promise.allSettled menunggu semua selesai dan mengembalikan status tiap Promise',
            ['Promise.allSettled hanya menerima maksimal 3 Promise', 'Promise.all berjalan secara sinkron', 'Tidak ada perbedaan di antara keduanya'],
            'Promise.allSettled ideal untuk dashboard agregasi di mana kegagalan satu widget tidak boleh menggagalkan seluruh halaman.',
            'Mengapa `structuredClone(obj)` lebih unggul daripada `JSON.parse(JSON.stringify(obj))` untuk deep clone di JavaScript modern?',
            'structuredClone mendukung tipe seperti Date, Map, Set, RegExp, dan referensi sirkular tanpa menghilangkan data',
            ['structuredClone mengubah semua fungsi menjadi string', 'JSON.stringify lebih cepat 100x untuk objek Map', 'structuredClone hanya bekerja pada array angka'],
            'structuredClone menggunakan algoritma HTML structured clone yang menjaga tipe data kompleks dan siklus referensi.'],
          ['Closures & Scope', 'function createCounter() { let count = 0; return () => ++count; }',
            'Apa yang dimaksud dengan Closure dalam JavaScript?',
            'Kemampuan fungsi untuk mengingat dan mengakses variabel dari lexical scope luarnya meskipun fungsi luar sudah selesai dieksekusi',
            ['Menutup koneksi WebSocket secara otomatis', 'Menghapus variabel global saat halaman dimuat', 'Mengubah fungsi asinkron menjadi sinkron'],
            'Closure mempertahankan referensi ke lingkungan leksikal tempat fungsi tersebut didefinisikan.',
            'Apa hasil perbandingan `Object.is(NaN, NaN)` dibandingkan `NaN === NaN`?',
            'Object.is(NaN, NaN) bernilai true, sedangkan NaN === NaN bernilai false',
            ['Keduanya bernilai false', 'Keduanya bernilai true', 'Object.is melemparkan TypeError'],
            'Object.is menggunakan algoritma SameValue yang memperlakukan NaN sama dengan NaN dan membedakan +0 dengan -0.',
            'Bagaimana cara menghindari memory leak saat menyimpan metadata sementara pada objek DOM menggunakan struktur koleksi JS?',
            'Gunakan WeakMap atau WeakSet karena referensinya bersifat lemah dan tidak mencegah garbage collection',
            ['Gunakan Array global dengan indeks numerik', 'Gunakan Object.freeze pada window', 'Simpan di dalam localStorage'],
            'WeakMap memegang referensi lemah terhadap key objek sehingga entri otomatis dibersihkan GC saat objek DOM dihapus.'],
          ['Array & Functional Patterns', 'const grouped = Object.groupBy(items, (item) => item.category);',
            'Operator manakah yang menggabungkan elemen-elemen array menjadi argumen terpisah atau menyalin properti objek?',
            'Spread operator (...)', ['Nullish operator (??)', 'Bitwise OR (|)', 'Optional chaining (?.)'],
            'Spread operator (...) menyebarkan elemen iterable atau properti enumerable ke dalam array/objek baru.',
            'Apa keuntungan menggunakan `Set` dibanding `Array.includes()` untuk mengecek keanggotaan pada 10.000 item?',
            'Set.has() berjalan dalam waktu rata-rata O(1), sedangkan Array.includes() memerlukan pencarian linear O(n)',
            ['Set otomatis mengurutkan string secara alfabetis', 'Array.includes tidak bekerja untuk tipe number', 'Set menggunakan lebih sedikit RAM daripada boolean'],
            'Set berbasis tabel hash sehingga lookup keanggotaan tetap konstan meski ukuran data membesar.',
            'Apa peran `AbortController` saat membatalkan permintaan `fetch()` yang sudah usang pada fitur autocomplete?',
            'Mengirim sinyal abort ke fetch yang sedang berjalan agar koneksi jaringan dibatalkan dan race condition terhindar',
            ['Menghapus cache DNS browser', 'Mengompresi payload request menjadi Gzip', 'Mengulang request secara otomatis 5 kali'],
            'AbortController.abort() membatalkan request jaringan yang tertunda sehingga respons lama tidak menimpa hasil ketikan terbaru.']
        ]
      },
      {
        name: 'TypeScript',
        tag: 'TS',
        seeds: [
          ['Type Narrowing & Safety', 'type ApiState = { status: "ok"; data: string[] } | { status: "err"; message: string };',
            'Kata kunci TypeScript manakah yang digunakan untuk mendefinisikan struktur bentuk objek atau kontrak tipe?',
            'interface (atau type)', ['enum', 'namespace', 'declare'],
            'interface dan type alias mendefinisikan kontrak tipe statis yang diperiksa saat kompilasi.',
            'Apa yang dimaksud dengan Discriminated Union di TypeScript?',
            'Gabungan beberapa tipe objek yang memiliki satu properti literal pembeda (tag) agar TypeScript bisa menyempitkan tipe otomatis di blok switch/if',
            ['Union tipe yang hanya berisi string dan number', 'Menggabungkan dua class dengan pewarisan ganda', 'Menghapus pengecekan null pada seluruh file'],
            'Discriminated union memungkinkan exhaustive type checking dengan bantuan tipe never.',
            'Bagaimana cara memastikan seluruh cabang Discriminated Union sudah ditangani saat compile-time menggunakan tipe `never`?',
            'Menetapkan nilai sisa ke variabel bertipe `never` di cabang default switch sehingga muncul error kompilasi bila ada varian baru yang terlewat',
            ['Menggunakan `@ts-ignore` di akhir switch', 'Mengubah semua varian menjadi `any`', 'Menambahkan `as unknown` pada setiap case'],
            'Exhaustiveness check dengan never menjamin penambahan varian union baru langsung terdeteksi oleh compiler.'],
          ['Generics & Utility Types', 'function pickProp<T, K extends keyof T>(obj: T, key: K): T[K] { return obj[key]; }',
            'Utility type manakah yang memilih hanya sebagian properti K dari tipe objek T?',
            'Pick<T, K>', ['Omit<T, K>', 'Partial<T>', 'Required<T>'],
            'Pick<T, K> membentuk tipe baru yang hanya memuat properti yang disebutkan pada K.',
            'Apa perbedaan `satisfies` operator dengan type annotation `: Type` di TypeScript?',
            '`satisfies` memvalidasi kesesuaian tipe tanpa menghilangkan informasi tipe literal spesifik dari nilai aslinya',
            ['`satisfies` menjalankan validasi skema saat runtime', '`satisfies` hanya berlaku untuk tipe primitif', 'Tidak ada perbedaan sama sekali'],
            'Operator satisfies menjaga autocomplete dan tipe literal yang sempit sekaligus memastikan kontrak tipe terpenuhi.',
            'Apa fungsi Mapped Type modifier `-readonly` atau `-?` pada definisi tipe TypeScript?',
            'Menghapus atribut readonly atau sifat opsional (?) dari seluruh properti tipe sumber',
            ['Menambahkan prefix tanda minus pada nama properti', 'Mengubah tipe number menjadi bilangan negatif', 'Menghapus properti dari objek saat runtime'],
            'Modifier -readonly dan -? membalikkan sifat immutable atau opsional saat mentransformasi tipe dengan Mapped Types.']
        ]
      },
      {
        name: 'React / Next.js',
        tag: 'NEXT',
        seeds: [
          ['Hooks & Rendering', 'const [isPending, startTransition] = useTransition();',
            'Hook React manakah yang digunakan untuk menyimpan nilai state lokal di dalam komponen fungsional?',
            'useState', ['useId', 'useDebugValue', 'useImperativeHandle'],
            'useState mengembalikan pasangan nilai state saat ini dan fungsi updater untuk memicu render ulang.',
            'Apa fungsi `useTransition` pada React 18/19 saat memperbarui filter daftar besar?',
            'Menandai pembaruan state sebagai transisi non-urgent agar input ketikan pengguna tetap responsif tanpa terblokir render berat',
            ['Menjalankan animasi CSS keyframes otomatis', 'Menyimpan state ke sessionStorage', 'Menggantikan fungsi fetch()'],
            'useTransition menjaga responsivitas UI dengan memprioritaskan interaksi mendesak di atas pembaruan tampilan berat.',
            'Mengapa `useEffect` tidak disarankan untuk sekadar menghitung nilai turunan dari props atau state yang sudah ada?',
            'Karena memicu siklus render kedua yang tidak perlu; nilai turunan sebaiknya dihitung langsung saat render atau dengan useMemo',
            ['Karena useEffect tidak berjalan di browser Chrome', 'Karena useEffect menghapus state sebelumnya', 'Karena useEffect hanya berjalan sekali saat build'],
            'Menghindari state sinkronisasi redundan di useEffect membuat alur data lebih sederhana, cepat, dan bebas bug render ganda.'],
          ['Next.js App Router', 'export async function generateMetadata({ params }): Promise<Metadata> { ... }',
            'File konvensi khusus di folder route Next.js App Router manakah yang otomatis menampilkan UI saat terjadi error tak tertangani?',
            'error.tsx', ['loading.tsx', 'not-found.tsx', 'route.ts'],
            'error.tsx bertindak sebagai React Error Boundary otomatis untuk segmen route tersebut.',
            'Apa perbedaan utama `loading.tsx` dan `<Suspense>` manual di Next.js App Router?',
            'loading.tsx membungkus seluruh page.tsx dalam Suspense boundary otomatis, sedangkan <Suspense> memungkinkan streaming granular per komponen',
            ['loading.tsx hanya bekerja di Pages Router', '<Suspense> tidak mendukung Server Components', 'loading.tsx menonaktifkan caching sepenuhnya'],
            'Kombinasi Server Components dan <Suspense> memungkinkan bagian halaman yang cepat langsung tampil sambil menunggu bagian yang lambat.',
            'Apa fungsi Route Handler (`route.ts`) di Next.js App Router?',
            'Membuat endpoint API HTTP kustom (GET, POST, PUT, DELETE) menggunakan standar Web Request dan Response API',
            ['Menggantikan file next.config.ts', 'Mengatur tema warna Tailwind CSS', 'Menjalankan migrasi database otomatis saat dev'],
            'route.ts menyediakan backend API endpoint terintegrasi langsung di dalam struktur folder app/.']
        ]
      }
    ]
  },
  {
    track: 'Mobile App Dev',
    code: 'MOB',
    languages: [
      {
        name: 'Dart',
        tag: 'DART',
        seeds: [
          ['Null Safety & Async', 'Future<String> fetchTitle() async { return await api.getTitle(); }',
            'Operator Dart manakah yang memberikan nilai cadangan apabila ekspresi di sebelah kirinya bernilai `null`?',
            '?? (if-null operator)', ['?. (null-aware access)', '! (null assertion)', '.. (cascade)'],
            'Operator ?? mengevaluasi ekspresi kanan hanya jika ekspresi kiri bernilai null.',
            'Apa perbedaan `Future` dan `Stream` dalam pemrograman asinkron Dart?',
            'Future menghasilkan satu nilai (atau error) di masa depan, sedangkan Stream mengirimkan rangkaian banyak event secara bertahap seiring waktu',
            ['Stream hanya berjalan secara sinkron', 'Future tidak mendukung blok try-catch', 'Stream hanya bisa digunakan untuk membaca file gambar'],
            'Stream cocok untuk data berkelanjutan seperti input real-time, WebSocket, atau event lokasi.',
            'Apa keunggulan `sealed class` di Dart 3 saat dipadukan dengan `switch` expression?',
            'Compiler memaksa seluruh subclass ditangani secara lengkap (exhaustive) tanpa memerlukan cabang default',
            ['Membuat class dapat di-instantiate dari luar library', 'Menonaktifkan pengecekan tipe statis', 'Mengubah class menjadi singleton otomatis'],
            'sealed class membatasi hierarki pewarisan dalam satu library sehingga pattern matching switch terjamin aman.'],
          ['Flutter Widget Tree', 'ListView.builder(itemCount: items.length, itemBuilder: (ctx, i) => ItemTile(items[i]))',
            'Widget Flutter manakah yang menyusun anak-anaknya secara horizontal dari kiri ke kanan?',
            'Row', ['Column', 'Stack', 'ListView'],
            'Row mengatur children sepanjang sumbu horizontal (main axis = horizontal).',
            'Mengapa `ListView.builder` jauh lebih efisien daripada `ListView(children: ...)` untuk ratusan item?',
            'ListView.builder membangun widget secara lazy hanya untuk item yang sedang masuk area pandang (viewport)',
            ['ListView.builder otomatis mengurutkan data dari server', 'ListView biasa tidak bisa di-scroll', 'ListView.builder mengompresi gambar menjadi WebP'],
            'Lazy builder mencegah alokasi ribuan widget di awal sehingga konsumsi memori tetap rendah.',
            'Apa peran `BuildContext` dalam siklus hidup widget Flutter?',
            'Merupakan pegangan lokasi spesifik sebuah widget di dalam Element Tree untuk mencari ancestor seperti Theme.of(context) atau MediaQuery',
            ['Menyimpan seluruh database SQLite aplikasi', 'Mengatur konfigurasi Gradle Android', 'Menjalankan thread Isolate baru'],
            'Setiap widget memiliki Element sendiri yang mengimplementasikan BuildContext untuk navigasi pohon widget.']
        ]
      },
      {
        name: 'React Native',
        tag: 'RN',
        seeds: [
          ['Core Components & Layout', '<Pressable onPress={handleTap} style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })} />',
            'Komponen React Native manakah yang direkomendasikan untuk menangkap interaksi sentuhan dengan feedback state `pressed` yang fleksibel?',
            'Pressable', ['Text', 'ImageBackground', 'StatusBar'],
            'Pressable adalah API interaksi sentuhan modern yang menggantikan TouchableOpacity dengan kontrol state lebih lengkap.',
            'Bagaimana cara menerapkan styling bersyarat berdasarkan platform Android atau iOS di React Native?',
            'Menggunakan `Platform.OS` atau `Platform.select({ ios: ..., android: ... })`',
            ['Menggunakan media query `@media android` di CSS', 'Membuat dua repository Git terpisah', 'Menggunakan `window.navigator.platform`'],
            'Modul Platform bawaan React Native menyediakan deteksi OS dan versi sistem secara langsung.',
            'Mengapa `useCallback` pada prop `renderItem` dan `keyExtractor` penting saat mengoptimalkan `FlatList` besar?',
            'Mencegah pembuatan ulang referensi fungsi setiap render sehingga item baris yang di-memo tidak dirender ulang tanpa alasan',
            ['Agar FlatList berubah menjadi tampilan grid 3 kolom', 'Untuk menyimpan data FlatList ke SQLite', 'Agar keyboard otomatis tertutup saat scroll'],
            'Stabilitas referensi callback mencegah re-render berlebih pada komponen sel di dalam daftar virtual.']
        ]
      },
      {
        name: 'Kotlin',
        tag: 'KT',
        seeds: [
          ['Null Safety & Collections', 'val length = username?.trim()?.length ?: 0',
            'Operator Kotlin manakah (`?:`) yang mengembalikan nilai default ketika ekspresi di sebelah kirinya bernilai `null`?',
            'Elvis operator (?:)', ['Safe call (?.)', 'Not-null assertion (!!)', 'Range operator (..)'],
            'Elvis operator menyediakan fallback ringkas dan aman tanpa blok if-else panjang.',
            'Apa perbedaan `StateFlow` dan `SharedFlow` pada arsitektur Android MVVM dengan Kotlin Coroutines?',
            'StateFlow selalu menyimpan nilai state terakhir (hot state holder) dan langsung memancarkannya ke collector baru, sedangkan SharedFlow memancarkan event tanpa harus punya nilai awal',
            ['SharedFlow hanya berjalan di thread UI', 'StateFlow tidak mendukung operator map/filter', 'Keduanya otomatis menyimpan data ke Room Database'],
            'StateFlow ideal untuk UI State layar, sedangkan SharedFlow cocok untuk one-time event seperti navigasi atau snackbar.',
            'Apa fungsi keyword `reified` pada fungsi `inline fun <reified T>` di Kotlin?',
            'Mempertahankan informasi tipe generic T saat runtime agar bisa dilakukan pengecekan `is T` atau `T::class.java` tanpa type erasure',
            ['Menonaktifkan inlining fungsi oleh compiler', 'Mengubah class menjadi serializable otomatis', 'Memaksa fungsi berjalan di Dispatchers.IO'],
            'Kombinasi inline + reified menyisipkan bytecode fungsi langsung di titik pemanggilan sehingga tipe generic tetap tersedia saat runtime.']
        ]
      }
    ]
  },
  {
    track: 'Cyber Security',
    code: 'SEC',
    languages: [
      {
        name: 'SQL / Web',
        tag: 'WEBSEC',
        seeds: [
          ['Injection & Auth Defense', 'const res = await db.query("SELECT id FROM users WHERE email = $1", [email]);',
            'Kerentanan di mana penyerang memanipulasi ID objek di URL (misal `/api/orders/102` menjadi `/api/orders/103`) tanpa otorisasi disebut?',
            'IDOR (Insecure Direct Object Reference)', ['Clickjacking', 'DNS Spoofing', 'Buffer Overflow'],
            'IDOR terjadi saat backend gagal memverifikasi apakah pengguna aktif berhak mengakses resource ID yang diminta.',
            'Bagaimana cara kerja PKCE (Proof Key for Code Exchange) dalam mengamankan alur OAuth 2.0 pada SPA dan aplikasi mobile?',
            'Klien membuat code_verifier acak dan mengirim hash code_challenge saat otorisasi sehingga authorization code yang dicuri tidak bisa ditukar token tanpa verifier asli',
            ['Mengenkripsi seluruh database dengan kunci publik', 'Menyimpan client_secret di dalam kode JavaScript', 'Menonaktifkan HTTPS pada callback URL'],
            'PKCE mencegah serangan authorization code interception pada public client yang tidak dapat menyimpan secret dengan aman.',
            'Mengapa validasi akses hanya di sisi UI/frontend (menyembunyikan tombol admin) tidak pernah cukup untuk keamanan aplikasi?',
            'Karena penyerang dapat memanggil endpoint API backend secara langsung menggunakan curl, Postman, atau skrip otomasi',
            ['Karena CSS bisa mengubah warna tombol menjadi terlihat', 'Karena browser otomatis menampilkan semua route tersembunyi', 'Karena React menghapus validasi saat production build'],
            'Otorisasi wajib selalu ditegakkan di server/API dan lapisan database (RLS) pada setiap permintaan.']
        ]
      },
      {
        name: 'Cryptography',
        tag: 'CRYPTO',
        seeds: [
          ['Hashing, HMAC & TLS', 'const sig = crypto.createHmac("sha256", webhookSecret).update(rawBody).digest("hex");',
            'Apa tujuan utama menambahkan **Salt** acak yang unik pada setiap password sebelum di-hash?',
            'Mencegah serangan precomputed Rainbow Table dan memastikan dua pengguna dengan password sama memiliki hash berbeda',
            ['Memperpendek panjang hash menjadi 8 karakter', 'Memungkinkan admin melihat password asli pengguna', 'Mempercepat proses login tanpa verifikasi'],
            'Salt unik menggagalkan kamus hash siap pakai dan memaksa penyerang menghitung ulang hash per akun.',
            'Apa fungsi verifikasi tanda tangan **HMAC** pada payload webhook (seperti payment gateway atau GitHub webhook)?',
            'Memastikan integritas dan keaslian pesan bahwa webhook benar-benar dikirim oleh pemilik secret key dan tidak diubah di tengah jalan',
            ['Mengompresi payload JSON menjadi biner', 'Mengenkripsi alamat IP pengirim', 'Menghapus kebutuhan HTTPS'],
            'HMAC menggabungkan kunci rahasia dan isi pesan ke dalam fungsi hash kriptografis untuk memverifikasi autentikasi pesan.',
            'Mengapa perbandingan token atau HMAC digest di backend sebaiknya menggunakan `crypto.timingSafeEqual()` dibanding operator `===`?',
            'Untuk mencegah Timing Attack yang memanfaatkan selisih waktu eksekusi perbandingan karakter per karakter guna menebak nilai secret',
            ['Karena operator === tidak mendukung tipe string', 'Agar perbandingan berjalan secara asinkron', 'Untuk mengabaikan perbedaan huruf besar dan kecil'],
            'Constant-time comparison selalu memakan waktu konstan terlepas dari posisi karakter pertama yang berbeda.']
        ]
      },
      {
        name: 'Network & Linux',
        tag: 'NET',
        seeds: [
          ['Hardening & TLS', 'ufw default deny incoming && ufw allow 22/tcp && ufw allow 443/tcp',
            'Port standar default yang digunakan oleh protokol HTTPS (HTTP over TLS) adalah?',
            '443', ['80', '22', '5432'],
            'Port 443 adalah port standar untuk komunikasi web terenkripsi TLS/HTTPS.',
            'Apa fungsi HTTP Strict Transport Security (`Strict-Transport-Security` / HSTS)?',
            'Memaksa browser untuk selalu terhubung menggunakan HTTPS dan menolak koneksi HTTP tidak terenkripsi guna mencegah SSL stripping',
            ['Menyembunyikan versi server Nginx', 'Membatasi ukuran upload file maksimal 10MB', 'Mengaktifkan kompresi Brotli'],
            'HSTS menginstruksikan browser mengubah semua tautan HTTP ke HTTPS secara otomatis selama periode max-age.',
            'Dalam prinsip Least Privilege pada container Linux/Docker, mengapa image produksi sebaiknya tidak dijalankan sebagai user `root`?',
            'Jika terjadi kerentanan RCE di dalam aplikasi, penyerang tidak langsung mendapatkan hak akses root penuh di dalam container maupun potensi container escape',
            ['Karena Docker melarang user root menjalankan Node.js', 'Karena user non-root memiliki akses jaringan lebih cepat', 'Agar ukuran Docker image berkurang 50%'],
            'Menjalankan proses dengan user non-root membatasi dampak eksploitasi (blast radius) pada sistem operasi.']
        ]
      }
    ]
  },
  {
    track: 'Backend & Cloud',
    code: 'BE',
    languages: [
      {
        name: 'Go',
        tag: 'GO',
        seeds: [
          ['Concurrency & Error Handling', 'if errors.Is(err, sql.ErrNoRows) { return nil, ErrNotFound }',
            'Bagaimana cara idiomatik menangani kesalahan (error) pada fungsi di bahasa Go?',
            'Mengembalikan nilai bertipe `error` sebagai nilai kembalian terakhir dan memeriksanya secara eksplisit (`if err != nil`)',
            ['Menggunakan blok try-catch-finally', 'Mengabaikan semua error dengan garis bawah', 'Menggunakan macro panic! di setiap fungsi'],
            'Go memperlakukan error sebagai nilai eksplisit agar alur penanganan kegagalan mudah dibaca dan diprediksi.',
            'Apa fungsi `errors.Is()` dan `errors.As()` pada Go modern dibanding perbandingan `err == targetErr`?',
            'Mampu menelusuri rantai error yang dibungkus (wrapped dengan %w) untuk mencocokkan nilai atau tipe error tertentu',
            ['Otomatis menulis ulang log error ke file JSON', 'Mengubah error menjadi HTTP 500 secara langsung', 'Menjalankan retry otomatis 3 kali'],
            'Error wrapping (%w) mempertahankan konteks panggilan sekaligus memungkinkan inspeksi penyebab akar via errors.Is/As.',
            'Apa fungsi `errgroup.WithContext` dari paket `golang.org/x/sync/errgroup`?',
            'Menjalankan sekumpulan goroutine secara paralel dan membatalkan context bersama secara otomatis jika salah satu goroutine mengembalikan error',
            ['Mengurutkan slice string secara konkuren', 'Membatasi ukuran memori heap Go', 'Menggantikan fungsi main()'],
            'errgroup menyederhanakan sinkronisasi fan-out goroutine dengan propagasi error dan pembatalan terkoordinasi.']
        ]
      },
      {
        name: 'Node.js / API',
        tag: 'NODE',
        seeds: [
          ['REST, Streams & Auth', 'res.setHeader("Cache-Control", "private, max-age=60");',
            'Metode HTTP manakah yang secara semantik digunakan untuk memperbarui sebagian field pada resource yang sudah ada?',
            'PATCH', ['GET', 'OPTIONS', 'HEAD'],
            'PATCH menerapkan modifikasi parsial, sedangkan PUT menggantikan representasi resource secara keseluruhan.',
            'Apa keuntungan menggunakan Node.js Streams (`pipeline`) saat memproses ekspor file CSV/ZIP berukuran ratusan megabyte?',
            'Data diproses dan dikirim secara bertahap per potongan (chunk) sehingga penggunaan RAM server tetap kecil dan konstan',
            ['File otomatis tersimpan di Google Drive', 'Mengubah CSV menjadi database PostgreSQL', 'Menonaktifkan event loop Node.js'],
            'Streaming menghindari pemuatan seluruh file ke dalam memori sekaligus (out-of-memory).',
            'Apa fungsi mekanisme Graceful Shutdown saat server Node.js menerima sinyal `SIGTERM` dari orchestrator cloud?',
            'Berhenti menerima koneksi baru, menyelesaikan request yang sedang berjalan, lalu menutup koneksi database secara bersih sebelum proses keluar',
            ['Menghapus seluruh log aplikasi', 'Langsung mematikan proses dengan process.exit(1)', 'Mengosongkan tabel sesi pengguna'],
            'Graceful shutdown mencegah request pengguna terputus tiba-tiba (502 Bad Gateway) saat proses deployment atau auto-scaling.']
        ]
      },
      {
        name: 'Python',
        tag: 'PYBE',
        seeds: [
          ['APIs & Background Workers', 'background_tasks.add_task(send_receipt_email, user.email)',
            'Apa tujuan utama memindahkan pengiriman email atau pembuatan laporan PDF ke Background Task / Message Queue (seperti Celery/RQ)?',
            'Agar endpoint API dapat segera mengembalikan respons cepat ke pengguna tanpa menunggu proses lambat selesai',
            ['Untuk menghapus kebutuhan koneksi internet', 'Agar kode Python tidak perlu di-indentasi', 'Untuk mengurangi ukuran tabel database'],
            'Pemrosesan asinkron di latar belakang menjaga latensi API tetap rendah dan meningkatkan throughput.',
            'Apa peran Connection Pooling (seperti SQLAlchemy pool atau PgBouncer) pada layanan backend Python?',
            'Menggunakan kembali koneksi database yang sudah terbuka daripada membuat handshake TCP/TLS baru pada setiap request',
            ['Menghapus data lama setiap malam', 'Mengenkripsi kolom JSON otomatis', 'Menggantikan index database'],
            'Connection pooling memangkas overhead pembukaan koneksi baru dan mencegah database kehabisan slot koneksi saat trafik tinggi.',
            'Mengapa Global Interpreter Lock (GIL) pada CPython memengaruhi tugas CPU-bound tetapi tidak menghambat tugas I/O-bound?',
            'Karena CPython melepaskan GIL saat menunggu operasi jaringan/disk (I/O), sedangkan thread CPU-bound bersaing memperebutkan satu GIL sehingga butuh multiprocessing',
            ['Karena GIL hanya aktif pada sistem operasi Windows', 'Karena Python tidak mendukung tipe float', 'Karena semua fungsi I/O ditulis dalam JavaScript'],
            'Untuk beban CPU berat di Python, gunakan ProcessPoolExecutor/multiprocessing; untuk I/O jaringan, gunakan asyncio.']
        ]
      }
    ]
  },
  {
    track: 'Logic & Algorithms',
    code: 'ALG',
    languages: [
      {
        name: 'Python',
        tag: 'PY',
        seeds: [
          ['Data Structures & Complexity', 'from collections import Counter\nfreq = Counter(tokens)',
            'Struktur data antrean dua ujung di modul `collections` Python yang mendukung `append` dan `popleft` dalam O(1) adalah?',
            'deque', ['list', 'tuple', 'frozenset'],
            'collections.deque diimplementasikan sebagai doubly-linked block list sehingga popleft() berjalan dalam O(1), berbeda dengan list.pop(0) yang O(n).',
            'Kapan teknik Sliding Window digunakan pada persoalan array atau string?',
            'Untuk mencari subarray atau substring optimal (misalnya panjang maksimal/minimal dengan syarat tertentu) dalam satu lintasan linear O(n)',
            ['Untuk mencari jalur terpendek pada graf berbobot negatif', 'Untuk mengurutkan matriks 2D', 'Untuk menyeimbangkan pohon AVL'],
            'Sliding window menggeser batas kiri dan kanan jendela secara dinamis tanpa menghitung ulang elemen di tengahnya dari awal.',
            'Apa kompleksitas waktu rata-rata algoritma Quickselect untuk mencari elemen terkecil ke-k (k-th smallest) pada array tak terurut?',
            'O(n) rata-rata', ['O(n log n) selalu', 'O(n^2) rata-rata', 'O(log n)'],
            'Quickselect hanya merekursi ke satu sisi partisi yang memuat indeks ke-k, sehingga rata-rata total kerjanya n + n/2 + n/4 + ... = O(n).']
        ]
      },
      {
        name: 'TypeScript',
        tag: 'TSALG',
        seeds: [
          ['Trees, Graphs & Sorting', 'const mid = left + ((right - left) >> 1);',
            'Urutan penelusuran Binary Tree manakah yang mengunjungi sub-pohon kiri, lalu node akar (root), lalu sub-pohon kanan?',
            'In-order traversal', ['Pre-order traversal', 'Post-order traversal', 'Level-order traversal'],
            'Pada Binary Search Tree (BST), in-order traversal menghasilkan elemen-elemen dalam urutan menaik (sorted).',
            'Algoritma apa yang digunakan untuk mengurutkan simpul pada Directed Acyclic Graph (DAG) sesuai urutan dependensi (seperti urutan build modul)?',
            'Topological Sort (Kahn BFS atau DFS post-order)', ['Prim Minimum Spanning Tree', 'Bellman-Ford', 'Floyd-Warshall'],
            'Topological sort memastikan setiap simpul prasyarat muncul sebelum simpul yang bergantung padanya.',
            'Bagaimana cara mendeteksi siklus (cycle) pada Linked List hanya dengan memori tambahan O(1)?',
            'Algoritma Floyd Tortoise and Hare menggunakan dua pointer dengan kecepatan 1 langkah dan 2 langkah hingga keduanya bertemu',
            ['Menyimpan semua alamat node ke dalam Set', 'Membalik seluruh pointer linked list', 'Menghitung jumlah node dengan rekursi'],
            'Jika terdapat siklus, pointer cepat akan menyusul dan bertemu pointer lambat di dalam loop dalam waktu O(n) dan ruang O(1).']
        ]
      },
      {
        name: 'C++',
        tag: 'CPP',
        seeds: [
          ['STL & Competitive Algos', 'priority_queue<int, vector<int>, greater<int>> minHeap;',
            'Kontainer C++ STL manakah yang menyimpan elemen unik dalam urutan terurut menggunakan Balanced BST (Red-Black Tree) dengan operasi O(log N)?',
            'std::set', ['std::vector', 'std::stack', 'std::queue'],
            'std::set menjaga elemen tetap unik dan terurut secara otomatis dengan pencarian, penyisipan, dan penghapusan O(log N).',
            'Apa perbedaan utama `std::lower_bound` dan `std::upper_bound` pada array terurut di C++?',
            'lower_bound menunjuk elemen pertama yang >= target, sedangkan upper_bound menunjuk elemen pertama yang > target',
            ['upper_bound hanya bekerja pada array menurun', 'lower_bound mencari dari belakang ke depan', 'Keduanya mengembalikan nilai boolean saja'],
            'Selisih iterator upper_bound - lower_bound langsung menghitung frekuensi kemunculan nilai target dalam O(log N).',
            'Apa fungsi struktur data Disjoint Set Union (DSU / Union-Find) dengan optimasi Path Compression dan Union by Rank?',
            'Mengelola komponen terhubung dinamis dan mengecek apakah dua simpul berada dalam himpunan yang sama dalam waktu hampir konstan O(α(N))',
            ['Mengurutkan string berdasarkan panjang karakter', 'Menghitung bilangan prima hingga 10^9', 'Mengompresi struktur pohon biner'],
            'DSU sangat efisien untuk algoritma Kruskal MST dan pengecekan konektivitas graf dinamis.']
        ]
      }
    ]
  },
  {
    track: 'Database & System',
    code: 'DB',
    languages: [
      {
        name: 'PostgreSQL',
        tag: 'PG',
        seeds: [
          ['Indexing & Query Tuning', 'EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM snippets WHERE user_id = $1;',
            'Perintah PostgreSQL manakah yang menampilkan rencana eksekusi query beserta waktu aktual dan penggunaan blok memori?',
            'EXPLAIN ANALYZE', ['DESCRIBE TABLE', 'SHOW PLAN_ONLY', 'VACUUM FULL'],
            'EXPLAIN ANALYZE mengeksekusi query dan menampilkan perbandingan estimasi planner vs waktu serta baris aktual.',
            'Kapan Composite Index `(user_id, created_at DESC)` paling efektif digunakan oleh planner PostgreSQL?',
            'Saat query memfilter berdasarkan `user_id` lalu mengurutkan atau memfilter rentang pada `created_at`',
            ['Saat query hanya memfilter berdasarkan `created_at` tanpa `user_id`', 'Saat tabel hanya memiliki kurang dari 10 baris', 'Saat melakukan operasi TRUNCATE TABLE'],
            'Urutan kolom leftmost prefix pada composite B-Tree index sangat menentukan apakah index dapat dipakai untuk filter dan sort.',
            'Apa fungsi perintah `INSERT ... ON CONFLICT (user_id, question_id) DO UPDATE` di PostgreSQL?',
            'Melakukan operasi UPSERT atomik (insert jika belum ada, atau update jika melanggar unique constraint) tanpa race condition',
            ['Menghapus seluruh baris duplikat di tabel', 'Menonaktifkan unique constraint sementara', 'Membuat tabel partisi otomatis'],
            'ON CONFLICT menjamin atomisitas operasi upsert di bawah konkurensi tinggi dibanding pola SELECT lalu INSERT terpisah.']
        ]
      },
      {
        name: 'SQL / Web',
        tag: 'SQL',
        seeds: [
          ['Normalization & Aggregations', 'SELECT track, AVG(points_earned) OVER (PARTITION BY track) FROM quiz_progress;',
            'Fungsi agregasi SQL manakah yang menghitung jumlah baris tidak-null dalam suatu kelompok?',
            'COUNT()', ['SUM()', 'MAX()', 'COALESCE()'],
            'COUNT(column) menghitung seluruh baris yang memiliki nilai non-null pada kolom tersebut.',
            'Apa keunggulan Window Function (`OVER (PARTITION BY ...)`) dibanding `GROUP BY` biasa?',
            'Window function menghitung nilai agregat atau peringkat per partisi tanpa menciutkan detail baris individual hasil query',
            ['Window function menghapus baris yang bernilai NULL', 'GROUP BY tidak bisa dipakai bersama WHERE', 'Window function hanya bekerja pada kolom teks'],
            'Window function memungkinkan kalkulasi seperti ROW_NUMBER(), LAG(), dan running total berdampingan dengan kolom detail baris.',
            'Apa tujuan normalisasi database hingga Bentuk Normal Ketiga (3NF)?',
            'Menghilangkan anomali update/insert/delete dengan memastikan setiap atribut non-key bergantung sepenuhnya hanya pada primary key (tanpa dependensi transitif)',
            ['Menggabungkan seluruh tabel aplikasi menjadi satu tabel besar', 'Menghapus semua foreign key demi kecepatan', 'Mengubah semua kolom menjadi tipe TEXT'],
            '3NF menjaga integritas referensial dan mencegah duplikasi data yang tidak konsisten.']
        ]
      },
      {
        name: 'Redis / System',
        tag: 'SYS',
        seeds: [
          ['Caching & Distributed Systems', 'SET lock:job:42 "worker-1" NX PX 10000',
            'Apa fungsi parameter `EX 300` pada perintah Redis `SET key value EX 300`?',
            'Menetapkan masa berlaku (Time-To-Live / TTL) key selama 300 detik sebelum dihapus otomatis oleh Redis',
            ['Menggandakan key ke 300 server', 'Mengenkripsi value dengan kunci 300-bit', 'Membatasi ukuran value maksimal 300 byte'],
            'TTL mencegah memori cache penuh oleh data kedaluwarsa dan menjaga kesegaran data secara otomatis.',
            'Apa arti opsi `NX` pada perintah `SET key value NX` di Redis?',
            'Hanya menetapkan nilai apabila key tersebut belum ada (Not eXists), sering dipakai untuk distributed lock sederhana',
            ['Menghapus key sebelum menulis nilai baru', 'Menjalankan perintah tanpa logging', 'Mengubah tipe data menjadi Sorted Set'],
            'Operasi atomik SET ... NX memastikan hanya satu klien yang berhasil mengklaim kunci pada saat bersamaan.',
            'Menurut Teorema CAP dalam sistem terdistribusi, ketika terjadi Network Partition (P), sistem harus memilih antara?',
            'Consistency (C) dan Availability (A)', ['Latency dan Throughput', 'Encryption dan Compression', 'SQL dan NoSQL'],
            'Saat jaringan terpartisi, sistem terdistribusi harus memilih menolak tulis/baca demi konsistensi ketat (CP) atau tetap melayani dengan potensi data sementara tertinggal (AP).']
        ]
      }
    ]
  }
];

const SCENARIO_CONTEXTS = [
  { tag: 'Modul Dashboard Analitik', scale: '10.000 pengguna aktif', detail: 'memuat ringkasan metrik harian' },
  { tag: 'Fitur Live Search & Filter', scale: '50.000 entri katalog', detail: 'menyaring hasil secara instan' },
  { tag: 'Pipeline Autentikasi & Sesi', scale: '2.500 request/detik', detail: 'memvalidasi kredensial pengguna' },
  { tag: 'Sistem Antrean & Notifikasi', scale: '100.000 event/jam', detail: 'memproses tugas latar belakang' },
  { tag: 'Editor & Workspace Kolaboratif', scale: '500 sesi bersamaan', detail: 'menyinkronkan perubahan state' },
  { tag: 'Layanan Ekspor & Laporan', scale: '250.000 baris data', detail: 'menghasilkan arsip terstruktur' },
  { tag: 'Gateway Pembayaran & Webhook', scale: '1.200 transaksi/menit', detail: 'menjaga konsistensi mutasi' },
  { tag: 'Katalog Modul & Evaluasi Kuis', scale: '3.000 soal interaktif', detail: 'melacak progres dan skor akun' },
  { tag: 'Layanan Sinkronisasi Offline-First', scale: '15.000 perangkat mobile', detail: 'menggabungkan pembaruan lokal' },
  { tag: 'Sistem Audit Log & Observabilitas', scale: '1 juta log/hari', detail: 'menelusuri anomali latensi' }
];

const LEVELS = [
  { key: 'Pemula', code: 'BEG', points: 10 },
  { key: 'Menengah', code: 'MID', points: 20 },
  { key: 'Mahir', code: 'ADV', points: 30 }
];

const output = [];

for (const trackSpec of SPECS) {
  for (const langSpec of trackSpec.languages) {
    for (const lvl of LEVELS) {
      for (let i = 1; i <= 50; i++) {
        const seed = langSpec.seeds[(i - 1) % langSpec.seeds.length];
        const ctx = SCENARIO_CONTEXTS[(i - 1) % SCENARIO_CONTEXTS.length];
        const offset = lvl.key === 'Pemula' ? 2 : lvl.key === 'Menengah' ? 6 : 10;
        const topic = seed[0];
        const snippet = seed[1];
        const qText = seed[offset];
        const correctOpt = seed[offset + 1];
        const wrongOpts = seed[offset + 2];
        const explanation = seed[offset + 3];

        // Rotasi posisi jawaban benar (0..3) secara deterministik agar seimbang A, B, C, D
        const correctPos = (i + lvl.points) % 4;
        const options = [];
        let wIdx = 0;
        for (let slot = 0; slot < 4; slot++) {
          if (slot === correctPos) {
            options.push(correctOpt);
          } else {
            options.push(wrongOpts[wIdx++] || 'Opsi alternatif standar');
          }
        }

        const variantPrefix =
          i <= langSpec.seeds.length
            ? ''
            : `[Kasus #${String(i).padStart(2, '0')} • ${ctx.tag} (${ctx.scale})] `;

        output.push({
          id: `${trackSpec.code}-${langSpec.tag}-${lvl.code}-${String(i).padStart(2, '0')}`,
          track: trackSpec.track,
          language: langSpec.name,
          level: lvl.key,
          points: lvl.points,
          question: `${variantPrefix}${qText}`,
          options,
          correctIndex: correctPos,
          codeSnippet: `// Topik: ${topic} | Konteks: ${ctx.detail}\n${snippet}`,
          simpleExplanation: `${explanation} (Konteks penerapan: ${ctx.tag} saat ${ctx.detail}).`
        });
      }
    }
  }
}

const fileBody = [
  '// Auto-generated expanded quiz bank: 50 questions per (Track x Language x Level)',
  `// Total questions: ${output.length}`,
  '',
  "import type { CareerTrack } from './csVaultData';", '', 'export interface ExpandedQuizQuestion {',
  '  id: string;',
  '  track: CareerTrack;',
  '  language: string;',
  "  level: 'Pemula' | 'Menengah' | 'Mahir';",
  '  points: number;',
  '  question: string;',
  '  options: string[];',
  '  correctIndex: number;',
  '  codeSnippet?: string;',
  '  simpleExplanation: string;',
  '}',
  '',
  'export const EXPANDED_QUIZ_BANK = (' + JSON.stringify(output, null, 2) + ') as unknown as ExpandedQuizQuestion[];',
  ''
].join('\n');

fs.writeFileSync('src/lib/quizBankExpanded.ts', fileBody, 'utf8');
console.log('Generated src/lib/quizBankExpanded.ts with', output.length, 'questions!');

