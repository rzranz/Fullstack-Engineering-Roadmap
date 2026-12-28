/**
 * Curated Technical Glossary with Everyday Analogies (Indonesian)
 * Powers both Contextual Mini Glossary (right rail inside modules) and Full Glossary (#/glossary).
 */
window.TECH_GLOSSARY = [
  // --- Jaringan & Keamanan ---
  {
    term: 'DNS',
    keywords: ['dns', 'nameserver', 'domain', 'anycast'],
    category: 'Jaringan & Keamanan',
    analogy: 'Buku kontak internet yang menerjemahkan nama domain (mis. google.com) menjadi alamat IP server.',
    meaning: 'Sistem penamaan hierarkis agar browser tahu ke mesin mana request harus dikirim.'
  },
  {
    term: 'DNS Anycast',
    keywords: ['anycast', 'geodns'],
    category: 'Jaringan & Keamanan',
    analogy: 'Nomor darurat 112 yang sama di seluruh kota, tapi otomatis tersambung ke kantor terdekat dari posisi Anda.',
    meaning: 'Satu alamat IP diumumkan dari banyak lokasi global sehingga paket otomatis menuju server terdekat.'
  },
  {
    term: 'HTTP/2 & HTTP/3 (QUIC)',
    keywords: ['http/2', 'http/3', 'quic', 'hol blocking'],
    category: 'Jaringan & Keamanan',
    analogy: 'Jalan tol berlajur banyak: satu mobil mogok tidak lagi memacetkan semua lajur di belakangnya.',
    meaning: 'Protokol web modern yang mengirim banyak data paralel dengan latensi rendah dan tahan pindah jaringan.'
  },
  {
    term: 'SSL / TLS Offloading',
    keywords: ['ssl', 'tls', 'offloading', 'https', 'mtls'],
    category: 'Jaringan & Keamanan',
    analogy: 'Petugas resepsionis yang membuka amplop tersegel di pintu depan agar staf inti di dalam tidak kelelahan.',
    meaning: 'Proses dekripsi koneksi HTTPS dipindahkan ke Load Balancer/Proxy agar CPU server aplikasi tetap ringan.'
  },
  {
    term: 'WAF (Web Application Firewall)',
    keywords: ['waf', 'firewall', 'bot', 'cloudflare'],
    category: 'Jaringan & Keamanan',
    analogy: 'Satpam pintu gerbang yang memeriksa setiap tamu dan langsung menolak penyusup berbahaya.',
    meaning: 'Lapisan keamanan yang menyaring trafik HTTP berbahaya (SQLi, XSS, bot jahat) sebelum menyentuh aplikasi.'
  },
  {
    term: 'Rate Limiting',
    keywords: ['rate limit', 'rate limiting', '429', 'throttling', 'waiting room'],
    category: 'Jaringan & Keamanan',
    analogy: 'Batas jumlah pembeli yang boleh masuk kasir per menit agar toko tidak roboh saat diskon besar.',
    meaning: 'Pembatasan jumlah request per user/IP dalam rentang waktu tertentu untuk melindungi server dari overload.'
  },
  {
    term: 'Load Balancer',
    keywords: ['load balancer', 'l4', 'l7', 'nginx', 'haproxy'],
    category: 'Jaringan & Keamanan',
    analogy: 'Petugas pengatur antrean bank yang membagi nasabah secara merata ke beberapa teller yang kosong.',
    meaning: 'Komponen yang mendistribusikan trafik masuk ke banyak server aplikasi agar tidak ada satu mesin yang tumbang.'
  },
  {
    term: 'Least Connections',
    keywords: ['least connections', 'round robin', 'routing'],
    category: 'Jaringan & Keamanan',
    analogy: 'Selalu mengarahkan tamu baru ke kasir yang saat ini sedang melayani paling sedikit pelanggan.',
    meaning: 'Algoritma Load Balancer yang mengirim request baru ke server dengan jumlah koneksi aktif paling sedikit.'
  },
  {
    term: 'CDN (Content Delivery Network)',
    keywords: ['cdn', 'edge', 'cache-control'],
    category: 'Jaringan & Keamanan',
    analogy: 'Cabang minimarket di dekat rumah sehingga Anda tidak perlu pergi ke gudang pusat di luar kota.',
    meaning: 'Jaringan server tersebar global yang menyimpan salinan aset statis dekat dengan lokasi pengguna.'
  },
  {
    term: 'API Gateway & Reverse Proxy',
    keywords: ['api gateway', 'reverse proxy', 'bff'],
    category: 'Jaringan & Keamanan',
    analogy: 'Meja resepsionis gedung perkantoran: semua tamu masuk lewat satu pintu lalu diarahkan ke divisi tepat.',
    meaning: 'Pintu masuk tunggal yang menangani autentikasi, routing, logging, dan menyembunyikan server internal.'
  },
  {
    term: 'CORS & CSRF',
    keywords: ['cors', 'csrf', 'same-origin'],
    category: 'Jaringan & Keamanan',
    analogy: 'Aturan izin akses: situs asing tidak boleh diam-diam mengambil data atau menekan tombol atas nama Anda.',
    meaning: 'Mekanisme keamanan browser untuk membatasi domain mana yang boleh memanggil API dan memvalidasi keaslian aksi.'
  },
  {
    term: 'JWT (JSON Web Token)',
    keywords: ['jwt', 'bearer', 'oauth', 'oidc', 'token'],
    category: 'Jaringan & Keamanan',
    analogy: 'Gelang tiket konser berstempel resmi: petugas cukup cek stempelnya tanpa menelepon kantor pusat setiap saat.',
    meaning: 'Token terenkripsi/bertanda tangan digital yang membawa identitas dan hak akses pengguna secara stateless.'
  },

  // --- Arsitektur & Data ---
  {
    term: 'Stateless',
    keywords: ['stateless', 'horizontal scaling', 'session'],
    category: 'Arsitektur & Data',
    analogy: 'Kasir yang tidak menghafal pesanan di kepala—semua catatan ada di sistem kasir bersama sehingga siapa pun bisa melayani.',
    meaning: 'Server tidak menyimpan data sesi di memorinya sendiri, sehingga mudah ditambah jumlah servernya (scale out).'
  },
  {
    term: 'Storage & Cache (Redis)',
    keywords: ['cache', 'redis', 'storage', 'ttl'],
    category: 'Arsitektur & Data',
    analogy: 'Meja kerja (Cache) vs lemari arsip (Database): berkas yang sering dipakai ditaruh di meja agar diambil dalam 1 detik.',
    meaning: 'Penyimpanan sementara berkecepatan sangat tinggi di RAM untuk memangkas beban baca ke database utama.'
  },
  {
    term: 'Cache Stampede & Singleflight',
    keywords: ['stampede', 'singleflight', 'thundering herd'],
    category: 'Arsitektur & Data',
    analogy: 'Daripada 1.000 orang serempak mengetuk pintu gudang, cukup 1 wakil yang masuk lalu membagikan hasilnya ke semua.',
    meaning: 'Singleflight menggabungkan ribuan cache-miss bersamaan menjadi 1 query tunggal ke database.'
  },
  {
    term: 'ACID Transaction',
    keywords: ['acid', 'transaction', 'commit', 'rollback', 'isolation'],
    category: 'Arsitektur & Data',
    analogy: 'Transfer bank: uang tidak boleh terpotong dari pengirim jika gagal masuk ke penerima—semua sukses atau semua batal.',
    meaning: 'Jaminan keandalan transaksi database (Atomicity, Consistency, Isolation, Durability).'
  },
  {
    term: 'Sharding & Read Replica',
    keywords: ['sharding', 'shard', 'replica', 'quorum'],
    category: 'Arsitektur & Data',
    analogy: 'Memecah buku telepon raksasa menjadi jilid A–M dan N–Z (Sharding) serta mencetak salinan untuk dibaca bersama (Replica).',
    meaning: 'Teknik membagi data ke banyak server database agar kapasitas tulis dan baca bisa tumbuh horizontal.'
  },
  {
    term: 'B-Tree vs LSM-Tree',
    keywords: ['b-tree', 'lsm-tree', 'index', 'indexing'],
    category: 'Arsitektur & Data',
    analogy: 'Daftar isi buku yang rapi untuk baca cepat (B-Tree) vs buku catatan harian yang selalu menulis di halaman terakhir (LSM-Tree).',
    meaning: 'Dua struktur mesin penyimpanan database: B-Tree unggul di baca acak, LSM-Tree unggul di tulis berkecepatan tinggi.'
  },
  {
    term: 'Circuit Breaker & Bulkhead',
    keywords: ['circuit breaker', 'bulkhead', 'fallback'],
    category: 'Arsitektur & Data',
    analogy: 'Sekring listrik rumah (Circuit Breaker) dan sekat kedap air kapal (Bulkhead) agar satu kerusakan tidak menenggelamkan seluruh sistem.',
    meaning: 'Pola ketahanan sistem yang memutus panggilan ke layanan bermasalah dan mengisolasi sumber daya per fitur.'
  },
  {
    term: 'Idempotency',
    keywords: ['idempotency', 'idempotent', 'event_id', 'retry'],
    category: 'Arsitektur & Data',
    analogy: 'Tombol panggil lift: ditekan 1 kali atau 5 kali hasilnya tetap sama, lift hanya datang sekali.',
    meaning: 'Sifat operasi/API yang aman diulang berkali-kali tanpa menimbulkan efek ganda (mis. saldo terpotong dua kali).'
  },
  {
    term: 'Transactional Outbox & CDC',
    keywords: ['outbox', 'cdc', 'debezium', 'dual-write', 'wal'],
    category: 'Arsitektur & Data',
    analogy: 'Menaruh surat di kotak keluar resmi di dalam kantor, lalu kurir khusus mengambilnya agar tidak ada surat hilang saat sinyal putus.',
    meaning: 'Menyimpan data dan event dalam 1 transaksi DB lalu mengalirkannya ke Kafka via log database (WAL) tanpa kehilangan event.'
  },
  {
    term: 'Message Queue (Kafka)',
    keywords: ['kafka', 'queue', 'message queue', 'load leveler'],
    category: 'Arsitektur & Data',
    analogy: 'Ban berjalan di pabrik: barang datang serentak ditampung dulu lalu diproses stabil sesuai kecepatan mesin.',
    meaning: 'Antrean pesan asinkron untuk meratakan lonjakan beban dan memisahkan pengirim dari penerima.'
  },
  {
    term: 'Webhook, SSE & WebSocket',
    keywords: ['webhook', 'sse', 'websocket', 'polling', 'grpc'],
    category: 'Arsitektur & Data',
    analogy: 'Webhook = kurir menelepon saat paket tiba; SSE = siaran radio 1 arah; WebSocket = panggilan telepon 2 arah.',
    meaning: 'Pola komunikasi real-time dan event-driven sesuai arah aliran data antara server dan klien.'
  },
  {
    term: 'SSR, CSR & Hydration',
    keywords: ['ssr', 'csr', 'hydration', 'nuxt', 'next.js', 'rendering'],
    category: 'Arsitektur & Data',
    analogy: 'SSR = makanan sudah matang dari dapur lalu disajikan; CSR = bahan dikirim dan dimasak di meja tamu.',
    meaning: 'Strategi merender halaman web di server (cepat tampil & ramah SEO) dibanding di browser klien.'
  },

  // --- QA & Performa ---
  {
    term: 'Shift-Left Testing',
    keywords: ['shift-left', 'dor', 'testability'],
    category: 'QA & Performa',
    analogy: 'Mengecek cetak biru rumah sebelum semen dicor—jauh lebih murah daripada membongkar tembok yang sudah jadi.',
    meaning: 'Melibatkan QA sejak tahap desain/FDS untuk menangkap celah requirement sebelum kode ditulis.'
  },
  {
    term: 'Core Web Vitals (TTFB, LCP, INP, CLS)',
    keywords: ['ttfb', 'lcp', 'inp', 'cls', 'web vitals', 'lighthouse', 'crux'],
    category: 'QA & Performa',
    analogy: 'TTFB = waktu pelayan merespons; LCP = menu utama tersaji; INP = kecepatan tombol merespons; CLS = meja tidak tiba-tiba bergeser.',
    meaning: 'Metrik standar pengalaman pengguna web nyata yang mengukur kecepatan muat, responsivitas, dan stabilitas visual.'
  },
  {
    term: 'Page Object Model (POM)',
    keywords: ['pom', 'playwright', 'selenium', 'locator'],
    category: 'QA & Performa',
    analogy: 'Menaruh semua tombol remote TV di satu kelas khusus agar jika tombol pindah posisi, cukup ubah di 1 tempat.',
    meaning: 'Pola desain test automation yang memisahkan selector UI halaman dari skenario pengujian.'
  },

  // --- Rust & DevOps ---
  {
    term: 'Ownership & Borrowing (Rust)',
    keywords: ['ownership', 'borrowing', 'lifetime', 'rust', 'cargo'],
    category: 'Rust & DevOps',
    analogy: 'Satu buku hanya punya 1 pemilik sah (Ownership), boleh dipinjam baca ramai-ramai (&T) atau dipinjam edit oleh 1 orang (&mut T).',
    meaning: 'Aturan memori Rust pada waktu kompilasi agar bebas memory leak dan data race tanpa Garbage Collector.'
  },
  {
    term: 'Docker & Container',
    keywords: ['docker', 'container', 'image', 'dockerfile', 'compose'],
    category: 'Rust & DevOps',
    analogy: 'Kontainer kargo standar: isi di dalamnya rapi dan berjalan persis sama di kapal, truk, maupun gudang mana pun.',
    meaning: 'Membungkus aplikasi beserta seluruh dependensinya agar berjalan konsisten di laptop, staging, dan produksi.'
  },
  {
    term: 'Kubernetes (K8s)',
    keywords: ['kubernetes', 'k8s', 'kubectl', 'pod', 'deployment'],
    category: 'Rust & DevOps',
    analogy: 'Manajer pelabuhan otomatis yang menyalakan kontainer cadangan jika ada yang rusak dan menambah armada saat ramai.',
    meaning: 'Orkestrator container untuk otomatisasi deployment, self-healing, dan scaling di produksi.'
  },
  {
    term: 'Git Rebase & Reflog',
    keywords: ['git', 'rebase', 'reflog', 'cherry-pick', 'stash'],
    category: 'Rust & DevOps',
    analogy: 'Rebase = menyusun ulang riwayat catatan jadi 1 garis lurus rapi; Reflog = kotak hitam penyelamat jika salah hapus.',
    meaning: 'Perintah Git tingkat lanjut untuk merapikan riwayat commit dan memulihkan perubahan yang tak sengaja hilang.'
  },

  // --- FDE & FDS Triad ---
  {
    term: 'FDE (Forward Deployed Engineer)',
    keywords: ['fde', 'forward deployed engineer'],
    category: 'FDE & FDS Triad',
    analogy: 'Teknisi & builder Fullstack+ yang turun langsung ke lokasi klien membangun solusi sampai jalan.',
    meaning: 'Engineer lintas disiplin (FE/UI-UX, BE, DB, DevOps, Integrasi MCP/API, dasar QA) untuk eksekusi teknis lapangan.'
  },
  {
    term: 'FDS (Forward Deployed Systems)',
    keywords: ['fds', 'functional design', 'uat'],
    category: 'FDE & FDS Triad',
    analogy: 'Arsitek cetak biru + manajer pengiriman yang mengubah masalah klien menjadi spesifikasi dan tiket jelas.',
    meaning: 'Jembatan BA + SA + UI/UX Flow + Delivery Governance dari tahap discovery hingga UAT klien.'
  },
  {
    term: 'MCP (Model Context Protocol)',
    keywords: ['mcp', 'model context protocol'],
    category: 'FDE & FDS Triad',
    analogy: 'Colokan USB-C standar untuk AI Agent agar bisa terhubung aman ke Jira, Plane, Slack, atau database.',
    meaning: 'Protokol terbuka yang menghubungkan AI host ke tool dan sumber data eksternal secara terkontrol.'
  },
  {
    term: 'Anti-Duplicate & Re-Open',
    keywords: ['anti-duplicate', 're-open', 'reopen'],
    category: 'FDE & FDS Triad',
    analogy: 'Cek semua arsip dulu sebelum membuat berkas baru; jika masalah lama kambuh, buka lagi berkas aslinya tanpa merobek halaman lama.',
    meaning: 'Tata kelola tiket wajib lintas semua status board (Todo hingga Done) agar histori regresi tetap utuh.'
  }
];
