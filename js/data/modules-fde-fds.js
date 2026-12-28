/**
 * FDE (Forward Deployed Engineer) & FDS (Forward Deployed Systems & Delivery) Modules
 * 16 Structured Modules across 6 Tracks + Speaker Notes & Presentation Slides Data
 */
window.FDE_FDS_MODULES = [
  {
    id: 'fdefds01',
    mode: 'fdefds',
    order: 1,
    track: 'FDE Fase 1-2: Fondasi Lapangan & Prototyping',
    title: 'FDE-01: Peran Forward Deployed Engineer & Mindset Lapangan',
    level: 'Beginner',
    summary: 'Pahami apa itu Forward Deployed Engineer (FDE), bedanya dengan Software Engineer biasa, dan mengapa prinsip KISS, DRY, dan YAGNI menjadi senjata utama di proyek klien.',
    speakerNote: 'Jelaskan ke audiens dengan analogi: jika FDS adalah arsitek yang menggambar cetak biru rumah sesuai mau pemilik, maka FDE adalah teknisi lapangan yang turun langsung membangun, memasang listrik/pipa, dan memastikan rumah bisa dipakai hari itu juga.',
    concepts: [
      ['Definisi Forward Deployed Engineer (FDE)', 'Engineer "Fullstack+" lintas disiplin yang terjun langsung ke masalah klien: menguasai Frontend/UI-UX, Backend, Database, Integrasi API/Webhook/MCP, DevOps/Deploy, dasar QA/Testing, serta peka terhadap konteks bisnis & sistem.'],
      ['FDE vs SWE Konvensional', 'SWE produk fokus pada roadmap jangka panjang di balik layar; FDE fokus pada dampak langsung klien (time-to-value cepat) sambil menjaga kode tetap bersih dan aman.'],
      ['KISS, DRY & YAGNI di Lapangan', 'Selesaikan masalah klien yang nyata hari ini. Hindari abstraksi spekulatif atau framework berlapis yang memperlambat iterasi dan menyulitkan tim penerus.'],
      ['Batas Kewenangan FDE (Guardrail)', 'FDE wajib menjalankan developer sanity check (build, lint, unit/smoke test), tetapi TIDAK BOLEH menyatakan pekerjaannya QA Passed. Perubahan scope bisnis wajib dikembalikan ke FDS.']
    ],
    compare: 'Tanpa mindset FDE, tim sering membangun arsitektur rumit selama 3 bulan padahal klien butuh solusi kerja dalam 1 minggu. Sebaliknya, tanpa batas kewenangan Triad, kode cepat mudah memicu regresi karena tidak diuji QA secara independen.',
    tables: [
      {
        title: 'Perbandingan Cepat Peran FDE vs FDS vs QA',
        headers: ['Aspek', 'FDE (Builder Lapangan)', 'FDS (Arsitek & Delivery)', 'QA (Penguji Independen)'],
        rows: [
          ['Fokus Utama', 'Membangun kode, integrasi API/MCP, fix root-cause', 'Terjemahkan kebutuhan klien ke FDS, tiket & delivery', 'Verifikasi independen (SIT/UAT/Auto/Perf) berbasis bukti'],
          ['Analogi', 'Teknisi & builder lapangan', 'Arsitek sistem & manajer rilis', 'Inspektor mutu independen'],
          ['Output Utama', 'Kode bersih, integrasi jalan, Handoff ke QA', 'Dokumen FDS, Task/Bug/Re-Open Ticket, UAT sign-off', 'Test scenario, bukti bug (Jam/log), Pass/Fail Gate'],
          ['Larangan Keras', 'Dilarang self-certify QA Passed / ubah scope diam-diam', 'Dilarang menutup tiket tanpa QA Pass / karang bukti', 'Dilarang melaporkan bug tanpa langkah & bukti nyata']
        ]
      }
    ],
    code: {
      language: 'markdown',
      content: `# Checklist Harian FDE Sebelum Mulai Coding
1. Pastikan tiket FDS memenuhi DoR (Detail Kebutuhan, Scope, Expected Result).
2. Jika ada aturan bisnis ambigu -> kembalikan ke FDS (Need Info), jangan menebak.
3. Pilih solusi paling sederhana yang menjawab 100% Acceptance Criteria (KISS/YAGNI).
4. Selesai coding -> jalankan build + smoke test lokal -> serahkan ke QA via Handoff Contract.`
    },
    practices: [
      'Selalu baca FDS dan Acceptance Criteria sampai tuntas sebelum membuat satu baris kode pun.',
      'Catat asumsi teknis secara eksplisit; jika kendala teknis mengubah alur UX/bisnis, eskalasi ke FDS terlebih dahulu.',
      'Biasakan bekerja dalam commit kecil per fitur agar mudah direview dan di-rollback.'
    ],
    case: 'Seorang FDE diminta klien menambahkan notifikasi audio saat order masuk. Alih-alih membangun microservice streaming audio baru, ia memanfaatkan aset audio klien langsung pada handler notifikasi existing dan selesai dalam 1 hari dengan nol regresi.',
    exercise: {
      scenario: 'Klien meminta perubahan alur approval mendadak lewat chat pribadi saat Anda sedang fixing bug.',
      task: 'Jelaskan langkah komunikasi FDE yang benar kepada klien dan FDS agar scope tetap terkendali.'
    },
    quiz: {
      question: 'Apa batas kewenangan keras yang TIDAK BOLEH dilanggar oleh seorang FDE?',
      options: [
        'Menjalankan unit test atau build check di mesin lokal.',
        'Menandai tiket atau perbaikannya sendiri sebagai QA Passed / UAT Approved tanpa verifikasi QA independen.',
        'Meminta klarifikasi kepada FDS ketika Acceptance Criteria belum jelas.'
      ],
      answer: 1,
      explanation: 'FDE hanya menjalankan developer sanity check dan menyerahkan build berstatus Ready to Test. Keputusan QA Passed sepenuhnya milik tim QA independen.'
    }
  },
  {
    id: 'fdefds02',
    mode: 'fdefds',
    order: 2,
    track: 'FDE Fase 1-2: Fondasi Lapangan & Prototyping',
    title: 'FDE-02: Membaca FDS & Merancang Eksekusi Teknis Cepat',
    level: 'Beginner',
    summary: 'Teknik membedah dokumen FDS menjadi rencana eksekusi modular: memetakan state, kontrak data, edge case, dan estimasi risiko sebelum menyentuh editor.',
    speakerNote: 'Tekankan pada audiens: 15 menit membedah FDS sebelum coding bisa menghemat 2 hari debugging akibat salah paham requirement.',
    concepts: [
      ['Anatomi Inbound Handoff dari FDS', 'FDE menerima Task Ticket (Detail Kebutuhan, Scope Pekerjaan, Expected Result) atau Ready-for-Dev Bug Ticket (Steps to Reproduce, Expected vs Actual, Environment, Evidence).'],
      ['Validasi DoR (Definition of Ready)', 'Cek apakah aktor, state transition, format payload, dan edge case (empty, error, offline, mobile) sudah jelas. Jika belum, tandai Need Info.'],
      ['Dekomposisi Scope ke Slice Kecil', 'Pecah fitur menjadi lapisan data, logika state, dan antarmuka agar bisa diuji dan di-push per fitur secara bersih.'],
      ['Identifikasi Risiko Regresi Sejak Awal', 'Tandai modul existing yang tersentuh agar sejak awal FDE tahu area mana yang wajib ditulis di Outbound Handoff ke QA.']
    ],
    compare: 'Langsung coding dari chat mentah menghasilkan tambal-sulam. Membedah kontrak FDS menghasilkan struktur kode yang selaras 1-banding-1 dengan Acceptance Criteria QA.',
    code: {
      language: 'text',
      content: `Peta Translasi FDS -> Rencana Teknis FDE:
[FDS: Aktor & RBAC]         -> Middleware auth & visibilitas tombol UI
[FDS: State Machine]        -> Enum status + guard transisi valid
[FDS: Data/API Contract]    -> Schema validasi input & response mapper
[FDS: Expected Result #1-7] -> Daftar Developer Sanity Check sebelum handoff QA`
    },
    practices: [
      'Ubah setiap poin Expected Result di FDS menjadi 1 item cek lokal sebelum status diubah ke Ready to Test.',
      'Pisahkan perubahan data/schema, logika bisnis, dan tampilan UI dalam commit terpisah.',
      'Dokumentasikan keterbatasan teknis (trade-off) sejak awal ke FDS sebelum tenggat.'
    ],
    case: 'Pada proyek roadmap interaktif, FDS menetapkan schemaVersion: 1 dan fallback bila localStorage korup. Karena FDE membacanya di awal, fungsi sanitasi JSON langsung dibangun sejak hari pertama tanpa perlu refactor ulang.',
    exercise: {
      scenario: 'Anda menerima tiket bug yang hanya menulis: "Halaman checkout error saat klik bayar" tanpa screenshot, payload, maupun versi build.',
      task: 'Tuliskan 4 informasi minimum yang harus Anda minta balik ke FDS/QA sebelum mulai debugging.'
    },
    quiz: {
      question: 'Apa tindakan tepat FDE ketika menemukan aturan bisnis di tiket FDS bertentangan dengan API backend existing?',
      options: [
        'Mengubah aturan bisnis diam-diam agar cocok dengan API lalu langsung deploy.',
        'Menghentikan perubahan scope sepihak dan mengeskalasikan trade-off teknis ke FDS untuk penyelarasan spesifikasi.',
        'Menghapus fitur terkait tanpa memberi tahu siapa pun.'
      ],
      answer: 1,
      explanation: 'FDE tidak boleh mengubah scope bisnis secara diam-diam. Setiap penyesuaian aturan bisnis atau UX wajib disepakati melalui FDS.'
    }
  },
  {
    id: 'fdefds03',
    mode: 'fdefds',
    order: 3,
    track: 'FDE Fase 1-2: Fondasi Lapangan & Prototyping',
    title: 'FDE-03: Rapid Prototyping & Standar Craft UI/UX Siap Klien',
    level: 'Intermediate',
    summary: 'Membangun prototipe Web/App yang tidak terlihat seperti wireframe generik: hierarki visual jelas, kontras WCAG AA, responsif 375px, dan halaman detail khusus.',
    speakerNote: 'Ingatkan audiens bahwa klien menilai kualitas rekayasa pertama kali dari apa yang mereka lihat dan klik. UI yang rapi, lega, dan bebas tombol mati langsung membangun kepercayaan.',
    concepts: [
      ['Design System First, Bukan Tebak Warna', 'Tentukan palet terbatas (2 aksen inti + netral), tipografi mudah dibaca (body >= 15px, line-height >= 1.65), dan skala spasi sebelum menyusun komponen.'],
      ['Dedicated Detail Page > Modal Berat', 'Hindari menjejalkan detail entitas atau form panjang di dalam modal popup berat. Gunakan route halaman detail khusus (#/module/<id>) dengan breadcrumb dan tombol kembali.'],
      ['Zero Dead Controls & 3 UI States', 'Setiap tombol, filter, dan tautan harus benar-benar bekerja. Selalu siapkan Empty State, Loading State, dan Error State.'],
      ['Aksesibilitas & Mobile 375px', 'Pastikan tap target minimal 44px, navigasi keyboard (Tab, Enter, Escape) berjalan mulus, kontras minimal 4.5:1, dan nol horizontal overflow di layar 375px.']
    ],
    compare: 'Prototipe asal jadi penuh teks padat membuat audiens dan klien pusing dalam 10 detik. Prototipe dengan progressive disclosure (tampilkan 1 tahap fokus dulu) membuat presentasi mengalir mulus.',
    code: {
      language: 'css',
      content: `/* Standar Keterbacaan & Tap Target Ramah Pengguna */
:root {
  --font-body: 'Plus Jakarta Sans', system-ui, sans-serif;
  --measure-prose: 68ch;
}
body {
  font-family: var(--font-body);
  font-size: 15.5px;
  line-height: 1.72;
}
button, .nav-link, .mode-tab {
  min-height: 44px; /* Standar tap target mobile & aksesibilitas */
}`
    },
    practices: [
      'Gunakan progressive disclosure: tampilkan ringkasan 60 detik lebih dulu, lalu detail per fase saat diklik.',
      'Verifikasi mode terang dan mode gelap secara bersamaan agar tidak ada teks pudar di salah satu tema.',
      'Hormati prefers-reduced-motion: reduce pada setiap transisi animasi.'
    ],
    case: 'Saat demo roadmap ke audiens, halaman yang memajang 15 kartu teks panjang sekaligus membuat peserta kehilangan fokus. Setelah diubah memakai ringkasan 60 detik dan filter per fase dengan tipografi lega, audiens langsung memahami alur dalam 2 menit.',
    exercise: {
      scenario: 'Anda diminta membuat demo multi-role (Admin, Operator, Customer) untuk klien.',
      task: 'Rancang cara berpindah role yang bersih tanpa merusak navbar utama dan tetap nyaman di layar mobile 375px.'
    },
    quiz: {
      question: 'Mengapa FDE dianjurkan memakai Dedicated Detail Page dibanding Modal Popup berat untuk informasi detail modul/produk?',
      options: [
        'Agar pengguna tidak bisa kembali ke halaman sebelumnya.',
        'Lebih ringan di perangkat mobile, mendukung deep-link URL, memiliki breadcrumb jelas, dan lebih nyaman dibaca.',
        'Karena browser modern melarang penggunaan elemen dialog.'
      ],
      answer: 1,
      explanation: 'Halaman detail khusus jauh lebih nyaman dibaca, ramah mobile/low-end device, dan bisa dibagikan langsung via tautan.'
    }
  },
  {
    id: 'fdefds04',
    mode: 'fdefds',
    order: 4,
    track: 'FDE Fase 3: API, Webhook, Bot & MCP Engineering',
    title: 'FDE-04: Integrasi REST API, Webhook Idempotent & Retry Aman',
    level: 'Intermediate',
    summary: 'Pola lapangan menghubungkan layanan klien via REST/Webhook: verifikasi signature HMAC, idempotency key agar tidak proses ganda, timeout, dan exponential backoff.',
    speakerNote: 'Sampaikan ke audiens: di dunia nyata jaringan selalu bisa putus di tengah jalan. FDE yang baik selalu berasumsi webhook bisa datang dua kali.',
    concepts: [
      ['Webhook Signature Verification', 'Validasi header HMAC-SHA256 menggunakan raw body dan timing-safe comparison sebelum memproses event agar endpoint tidak bisa dipalsukan.'],
      ['Idempotency Key', 'Simpan event_id unik dengan constraint UNIQUE di database/Redis. Jika webhook yang sama dikirim ulang, balas 200 OK tanpa menjalankan transaksi dua kali.'],
      ['Timeout & Exponential Backoff', 'Setiap pemanggilan API eksternal wajib punya timeout ketat (mis. 5-10 detik) dan retry dengan backoff + jitter hanya untuk error transient (429/5xx).'],
      ['Dead-Letter Queue & Audit Log', 'Event yang gagal berkali-kali disimpan ke DLQ lengkap dengan correlation ID agar bisa di-replay aman setelah masalah teratasi.']
    ],
    compare: 'Integrasi tanpa idempotency menyebabkan saldo terpotong dua kali atau tiket ganda saat provider melakukan retry otomatis.',
    code: {
      language: 'javascript',
      content: `// Handler Webhook Idempotent Ringkas
async function handleClientWebhook(req, res) {
  if (!verifyHmacSignature(req.rawBody, req.headers['x-signature'], process.env.WEBHOOK_SECRET)) {
    return res.status(401).json({ error: 'Invalid signature' });
  }
  const eventId = req.body.event_id;
  const inserted = await db.tryInsertProcessedEvent(eventId);
  if (!inserted) {
    return res.status(200).json({ status: 'duplicate_ignored' });
  }
  await processOrderUpdate(req.body);
  return res.status(200).json({ status: 'processed' });
}`
    },
    practices: [
      'Jangan pernah hardcode API key atau webhook secret di kode; wajib lewat .env atau secret manager.',
      'Log correlation_id dan status HTTP, tetapi selalu mask token/PII sebelum menulis log.',
      'Sediakan endpoint healthcheck dan mode dry-run saat pilot integrasi dengan sistem klien.'
    ],
    case: 'Webhook pembayaran klien sempat timeout di gateway sehingga provider mengirim ulang 3 kali. Berkat cek idempotency pada event_id, order hanya terbayar sekali dan laporan keuangan tetap sinkron 100%.',
    exercise: {
      scenario: 'Sistem ERP klien mengirim webhook update stok setiap menit, kadang urutannya tertukar.',
      task: 'Rancang cara mencegah update stok lama menimpa update stok yang lebih baru.'
    },
    quiz: {
      question: 'Apa respons paling tepat saat endpoint webhook menerima event_id yang sudah pernah diproses sebelumnya?',
      options: [
        'Memproses ulang transaksi dari awal agar data selalu segar.',
        'Mengabaikan pemrosesan ulang dan mengembalikan HTTP 200 OK agar pengirim menghentikan retry.',
        'Mengembalikan HTTP 500 agar pengirim terus mencoba setiap menit.'
      ],
      answer: 1,
      explanation: 'Mengembalikan 200 OK untuk duplikat yang sudah sukses diproses memberi tahu pengirim bahwa event aman diterima tanpa memicu proses ganda.'
    }
  },
  {
    id: 'fdefds05',
    mode: 'fdefds',
    order: 5,
    track: 'FDE Fase 3: API, Webhook, Bot & MCP Engineering',
    title: 'FDE-05: Membangun Bot Operasional & MCP Server (Plane/Jira/Taiga/Slack)',
    level: 'Advanced',
    summary: 'Menghubungkan AI Agent dan tim ke ekosistem kerja klien via Model Context Protocol (MCP) dan Bot Slack/Messaging secara aman dengan prinsip least-privilege.',
    speakerNote: 'Ini bagian yang paling menarik bagi audiens modern: tunjukkan bahwa MCP adalah "USB-C" bagi AI Agent agar bisa membaca dan membuat tiket Plane/Jira/Taiga secara terstruktur.',
    concepts: [
      ['Arsitektur MCP (Model Context Protocol)', 'Standar terbuka yang memisahkan AI Client (host) dari MCP Server (penyedia tools & resources) untuk akses terkontrol ke Plane, Jira, Taiga, Slack, atau database klien.'],
      ['Keamanan Secret & Access Allowlist', 'Simpan token di .env (gitignored), terapkan ALLOWED_USER_ID / workspace allowlist pada bot privat, dan batasi scope token sesuai kebutuhan minimum.'],
      ['Desain Tool MCP yang Deterministik', 'Setiap tool harus punya schema input jelas, pesan error informatif, serta memisahkan operasi read-only (list/search) dari mutasi (create/reopen).'],
      ['Audit Trail Aksi Agentic', 'Catat siapa memicu tool apa, kapan, dan ID tiket apa yang berubah agar operasional bot selalu dapat diaudit.']
    ],
    compare: 'Integrasi ad-hoc lewat skrip terpisah sulit dirawat lintas proyek. Dengan MCP tool-agnostic, agen FDS dan FDE bisa bekerja di Plane, Jira, maupun Taiga dengan protokol kerja yang sama.',
    code: {
      language: 'json',
      content: `{
  "mcpServers": {
    "client-pm-board": {
      "command": "node",
      "args": ["./mcp/pm-server.mjs"],
      "env": {
        "PM_API_BASE_URL": "https://pm.client.internal/api",
        "PM_API_TOKEN": "\${PM_API_TOKEN}",
        "ALLOWED_WORKSPACE": "project-alpha"
      }
    }
  }
}`
    },
    practices: [
      'Selalu sediakan tool pencarian tiket across all statuses agar agen FDS dapat menjalankan Anti-Duplicate Check otomatis.',
      'Jangan pernah mencetak variabel env/token ke stdout/stderr MCP server.',
      'Uji kasus negative path: user tidak terdaftar di allowlist wajib ditolak dengan pesan aman.'
    ],
    case: 'Tim FDE membangun MCP server untuk board tiket klien. Agen FDS kini bisa otomatis mengecek duplikasi tiket lintas status (Todo hingga Done) sebelum membuat tiket bug baru atau menjalankan Re-Open.',
    exercise: {
      scenario: 'Klien ingin bot Slack yang bisa membuat tiket bug langsung ke Jira/Plane hanya untuk tim QA dan PM.',
      task: 'Tentukan 3 kontrol keamanan minimum yang wajib dipasang sebelum bot dinyalakan di workspace klien.'
    },
    quiz: {
      question: 'Mengapa bot privat atau MCP server integrasi klien wajib menerapkan allowlist user/workspace dan penyimpanan token via .env?',
      options: [
        'Agar ukuran repository menjadi lebih besar.',
        'Mencegah kebocoran kredensial ke Git dan memastikan hanya pihak berwenang yang dapat memicu mutasi data klien.',
        'Supaya semua pengguna publik bisa mengakses board internal klien.'
      ],
      answer: 1,
      explanation: 'Prinsip least-privilege, .env yang ter-gitignore, dan allowlist mencegah akses tidak sah serta kebocoran secret.'
    }
  },
  {
    id: 'fdefds06',
    mode: 'fdefds',
    order: 6,
    track: 'FDE Fase 4-5: Forensics, Production & Field Excellence',
    title: 'FDE-06: Root-Cause Forensics & Memperbaiki Bug Tanpa Menambal Gejala',
    level: 'Intermediate',
    summary: 'Metode investigasi sistematis dari laporan bug/Re-Open QA: reproduksi deterministik, tracing stack trace & network payload, perbaikan akar masalah, dan uji regresi lokal.',
    speakerNote: 'Tekankan kalimat kunci ini ke audiens: "Menambal gejala membuat bug kembali sebagai tiket Re-Open minggu depan. Forensik mencari sebab paling hulu."',
    concepts: [
      ['Reproduksi Deterministik Pertama', 'Jangan pernah menebak fix sebelum berhasil mereproduksi bug secara konsisten dengan data tes & environment dari laporan QA.'],
      ['Isolasi Layer Masalah', 'Telusuri dari UI State -> Network Request/Response -> Backend Handler -> Event/Notifikasi -> Database untuk menemukan titik penyimpangan pertama.'],
      ['Perbaikan Akar Masalah vs Tambal Gejala', 'Jika status order tampil salah karena race condition webhook, perbaiki state transition guard di backend, bukan sekadar hardcode label di frontend.'],
      ['Menangani Tiket Re-Open Secara Profesional', 'Baca komentar retest QA dan bukti terbaru (video/Jam/log), bandingkan asumsi fix lama dengan kondisi aktual, lalu tutup celah edge case yang terlewat.']
    ],
    compare: 'Quick-patch di UI mungkin menyembunyikan error sementara, tetapi bug akan muncul lagi di platform lain (Android/iOS/API). Root-cause fix menyelesaikan masalah di semua klien sekaligus.',
    code: {
      language: 'text',
      content: `Alur Forensik FDE (5 Langkah):
1. Reproduce  -> Jalankan Steps to Reproduce QA dengan data tes asli
2. Trace      -> Cek Console, Network HAR/payload, & server stack trace
3. Pinpoint   -> Temukan baris/state pertama tempat Actual != Expected
4. Fix Root   -> Perbaiki sumber masalah + tambahkan guard edge case
5. Sanity Run -> Uji ulang kasus bug + cek fitur tetangga yang berisiko regresi`
    },
    practices: [
      'Selalu periksa konsistensi lintas platform (Web, Android, iOS) saat memperbaiki state/notifikasi.',
      'Tambahkan unit test atau skrip verifikasi otomatis agar bug yang sama tidak pernah regresi.',
      'Jelaskan akar masalah secara singkat di Outbound Handoff agar QA tahu area regresi yang perlu dicek.'
    ],
    case: 'Tiket status pesanan menampilkan "Siap" padahal sistem masih mencari driver. Forensik menunjukkan mapper enum frontend jatuh ke default fallback saat status baru "SEARCHING_DRIVER" ditambahkan backend. FDE memperbarui kontrak enum + fallback defensif.',
    exercise: {
      scenario: 'Tiket bug yang sudah Anda perbaiki dikembalikan QA dengan status Re-Open karena gagal setelah aplikasi di-kill dan dibuka ulang.',
      task: 'Jelaskan komponen state/persistensi apa saja yang pertama kali Anda periksa.'
    },
    quiz: {
      question: 'Apa langkah pertama paling krusial bagi FDE saat menerima tiket Bug atau Re-Open dari QA?',
      options: [
        'Langsung mengubah kode berdasarkan dugaan dari judul tiket.',
        'Mereproduksi masalah secara deterministik memakai environment, data tes, dan bukti dari QA.',
        'Menutup tiket sebagai Won\'t Fix tanpa investigasi.'
      ],
      answer: 1,
      explanation: 'Reproduksi deterministik memastikan FDE benar-benar melihat kegagalan yang sama dan dapat membuktikan bahwa fix-nya efektif.'
    }
  },
  {
    id: 'fdefds07',
    mode: 'fdefds',
    order: 7,
    track: 'FDE Fase 4-5: Forensics, Production & Field Excellence',
    title: 'FDE-07: Kesiapan Rilis, Rollback & Outbound Handoff Contract ke QA',
    level: 'Advanced',
    summary: 'Menyiapkan build yang reproducible (Local/Dev/Staging/Pilot), rencana rollback cepat, serta menyusun Outbound Handoff Contract lengkap agar QA bisa menguji tanpa hambatan.',
    speakerNote: 'Tunjukkan ke audiens bahwa pekerjaan FDE tidak berakhir saat kode jalan di laptop sendiri, melainkan saat QA menerima build + data tes + fokus regresi yang siap diuji.',
    concepts: [
      ['Reproducible Environment', 'Pastikan konfigurasi environment (Local, Dev, Staging, Pilot) terdokumentasi jelas tanpa ketergantungan tersembunyi di mesin developer.'],
      ['4 Elemen Wajib Outbound Handoff ke QA', '(1) Target Environment & Build/Commit, (2) Ringkasan Perubahan modul/endpoint, (3) Fokus Verifikasi & Risiko Regresi, (4) Data Tes & Preconditions.'],
      ['Rencana Rollback Sebelum Rilis', 'Siapkan langkah balik cepat (revert commit, feature flag off, migrasi backward-compatible) sebelum perubahan masuk Pilot/Production.'],
      ['Transisi Status yang Jujur', 'FDE memindahkan tiket ke Ready to Test (bukan Done/QA Passed), lalu mendukung QA jika ditemukan temuan baru.']
    ],
    compare: 'Handoff berbunyi "sudah beres, silakan cek" membuat QA membuang waktu menebak area terdampak. Handoff terstruktur mempercepat siklus QA hingga 2x lebih efisien.',
    code: {
      language: 'markdown',
      content: `## Outbound Handoff Contract (FDE -> QA)
1. **Target Env & Build:** Staging — commit \`a1b2c3d\` (v1.4.2)
2. **Summary of Changes:** Modul filter & persistensi \`localStorage\` (\`js/app.js\`)
3. **Verification Focus & Regression Risk:**
   - Fokus: Import JSON valid/korup, Reset dengan konfirmasi, Light/Dark mode
   - Risiko Regresi: Navigasi hash \`#/module/<id>\` dan drawer mobile 375px
4. **Test Data / Preconditions:** Sample payload valid & korup terlampir di \`docs/02_FDE_HANDOFF_TO_QA.md\`
5. **Status:** Ready to Test (BELUM QA Passed)`
    },
    practices: [
      'Jalankan syntax check, lint, dan smoke test sebelum membuat dokumen handoff.',
      'Sertakan akun tes, sample payload valid & invalid, serta flag yang harus aktif.',
      'Pastikan tidak ada file sementara, kredensial, atau log debug terbawa dalam commit.'
    ],
    case: 'Pada proyek ini sendiri, FDE menulis dokumen docs/fde-fds/02_FDE_HANDOFF_TO_QA.md lengkap dengan hasil node --check, 30 ID unik terverifikasi, dan contoh payload JSON korup, lalu berhenti jujur di status Ready to Test.',
    exercise: {
      scenario: 'Anda baru selesai memperbaiki bug kalkulasi diskon pada API checkout.',
      task: 'Tuliskan 4 poin Outbound Handoff Contract singkat untuk diserahkan kepada QA.'
    },
    quiz: {
      question: 'Status tiket apa yang tepat diberikan oleh FDE setelah menyelesaikan coding dan local sanity check?',
      options: [
        'Done / Released',
        'QA Passed',
        'Ready to Test (menunggu verifikasi independen QA)'
      ],
      answer: 2,
      explanation: 'FDE menyerahkan build pada status Ready to Test; hanya QA independen yang berwenang menerbitkan QA Passed.'
    }
  },
  {
    id: 'fdefds08',
    mode: 'fdefds',
    order: 8,
    track: 'FDS Fase 1-2: Discovery, FDS Spec & System Modeling',
    title: 'FDS-01: Peran Forward Deployed Systems & Discovery Kebutuhan Klien',
    level: 'Beginner',
    summary: 'Memahami peran FDS sebagai jembatan bisnis dan rekayasa: menggali akar masalah klien, memisahkan kebutuhan inti dari keinginan sesaat, dan menjaga kejernihan scope.',
    speakerNote: 'Sampaikan ke audiens: sering kali klien datang membawa "solusi" ("buatin tombol X"), tugas FDS adalah bertanya "masalah apa yang ingin diselesaikan?" agar sistem tidak penuh fitur salah sasaran.',
    concepts: [
      ['Definisi Forward Deployed Systems (FDS)', 'Jembatan Business Analyst (BA), System Analyst (SA), Arsitektur Informasi UI/UX, dan Delivery Lead: menerjemahkan kebutuhan klien mentah menjadi FDS, kontrak sistem/API, tiket terstandar, dan pengiriman UAT yang terukur.'],
      ['Problem Discovery vs Order Taking', 'Gali konteks operasional, frekuensi kejadian, aktor terdampak, dan dampak bisnis sebelum menulis spesifikasi fitur.'],
      ['Memisahkan Bug vs Missed Requirement', 'Permintaan baru atau aturan yang belum pernah disepakati BUKAN Bug; catat sebagai Task / Enhancement atau Missed Requirement agar metrik kualitas tetap adil.'],
      ['Guardrail FDS', 'FDS menentukan APA yang harus dilakukan sistem dan MENGAPA; detail teknis implementasi (BAGAIMANA) diserahkan ke FDE, dan verifikasi lulus tetap milik QA.']
    ],
    compare: 'Tim tanpa FDS sering langsung menerjemahkan pesan WhatsApp klien ke coding, berujung revisi berulang dan saling menyalahkan saat UAT.',
    code: {
      language: 'markdown',
      content: `# 5 Pertanyaan Discovery Wajib FDS
1. Aktor siapa saja yang menggunakan alur ini (dan apa hak akses/RBAC-nya)?
2. Pemicu (trigger) apa yang memulai proses ini?
3. Kondisi sukses yang bisa diukur seperti apa (Expected Result)?
4. Apa yang terjadi saat gagal, kosong, offline, atau data duplikat (Edge Case)?
5. Platform mana saja yang harus konsisten (Web, Android, iOS, API)?`
    },
    practices: [
      'Rangkum hasil diskusi klien menjadi poin tertulis dan konfirmasi ulang sebelum masuk sprint.',
      'Selalu kelompokkan temuan lapangan ke 2 keranjang terpisah: Defect (Bug) vs Scope Gap (Enhancement/Missed Requirement).',
      'Gunakan bahasa yang jelas untuk klien sekaligus cukup presisi untuk FDE dan QA.'
    ],
    case: 'Klien melapor "Bug: tidak ada tombol ekspor PDF di halaman laporan". FDS memeriksa kontrak awal dan menemukan fitur ekspor PDF memang belum pernah masuk scope, lalu mencatatnya rapi sebagai Task Enhancement alih-alih menyalahkan developer.',
    exercise: {
      scenario: 'Klien berkata: "Aplikasi lambat dan bikin pusing, tolong dirapikan biar gampang dipresentasikan."',
      task: 'Ubah masukan umum tersebut menjadi 3 pertanyaan klarifikasi spesifik agar bisa ditulis menjadi FDS terukur.'
    },
    quiz: {
      question: 'Jika klien meminta fitur baru yang belum pernah ada di spesifikasi awal saat sesi UAT, bagaimana FDS harus mencatatnya?',
      options: [
        'Sebagai Bug Prioritas Kritis agar developer langsung dimarahi.',
        'Sebagai Task / Enhancement atau Missed Requirement terpisah dari daftar Bug.',
        'Diabaikan tanpa catatan apa pun.'
      ],
      answer: 1,
      explanation: 'Memisahkan Defect (ketidaksesuaian dengan spec) dari Missed Requirement / Enhancement menjaga kejujuran pelacakan kualitas dan scope.'
    }
  },
  {
    id: 'fdefds09',
    mode: 'fdefds',
    order: 9,
    track: 'FDS Fase 1-2: Discovery, FDS Spec & System Modeling',
    title: 'FDS-02: Menulis Functional Design Specification (FDS) & Acceptance Criteria',
    level: 'Intermediate',
    summary: 'Menyusun dokumen FDS yang memenuhi Definition of Ready (DoR): aktor/RBAC, state machine, kontrak data/API, edge cases, platform parity, dan Expected Result bernomor.',
    speakerNote: 'Berikan tips praktis ke audiens: ciri Acceptance Criteria yang bagus adalah QA bisa langsung mengubah setiap nomornya menjadi 1 Test Case tanpa harus bertanya ulang.',
    concepts: [
      ['Struktur FDS Minimalis namun Lengkap', 'Cukup memuat: Konteks & Tujuan, Aktor/RBAC, Alur End-to-End & State Machine, Kontrak Data/API, Edge Cases & Platform Parity, serta Expected Result bernomor.'],
      ['Acceptance Criteria Terukur (Testable)', 'Hindari kata kabur seperti "cepat" atau "bagus". Tulis terukur: "Filter menyaring kartu dalam < 200ms dan menampilkan Empty State + tombol Reset jika 0 hasil."'],
      ['Definition of Ready (DoR) & Shift-Left QA', 'Sebelum FDE mulai coding, QA melakukan Shift-Left Review atas FDS untuk menangkap celah edge case sejak tahap desain (biaya perbaikan 1x vs 100x di produksi).'],
      ['Kontrak Data Deklaratif', 'Cantumkan struktur field wajib (mis. id, status, schemaVersion) agar FDE dan QA memiliki sumber kebenaran tunggal.']
    ],
    compare: 'FDS sepanjang 40 halaman bertele-tele tidak akan dibaca siapa pun. FDS 2-4 halaman berisi tabel kontrak, diagram alur, dan Expected Result bernomor langsung bisa dieksekusi FDE dan QA.',
    code: {
      language: 'markdown',
      content: `## Contoh Expected Result (Terukur & Siap Diuji QA)
1. Pengguna dapat berpindah mode Fullstack, QA, SA, dan FDE & FDS tanpa reload halaman.
2. Pencarian (Ctrl+K) menyaring judul, ringkasan, konsep, dan kode lintas semua mode.
3. Progres selesai tersimpan ke localStorage dan tetap bertahan setelah browser di-refresh.
4. Pada viewport 375px, seluruh tombol navigasi memiliki tinggi minimal 44px dan 0 horizontal overflow.`
    },
    practices: [
      'Tulis setiap Expected Result sebagai kalimat aktif yang bisa dijawab tegas: PASS atau FAIL.',
      'Selalu sertakan perilaku saat aplikasi di-refresh, di-kill/reopen, atau saat data kosong/korup.',
      'Libatkan QA pada Shift-Left review sebelum tiket dipindahkan ke kolom In Progress.'
    ],
    case: 'Dalam proyek FDE-FDS Roadmap ini, agen FDS menyusun docs/fde-fds/01_FDS_SPEC_AND_TICKET.md berisi 7 Expected Result bernomor dan kontrak JSON lengkap sebelum FDE menulis satu baris kode pun.',
    exercise: {
      scenario: 'Fitur: "Toggle Mode Presentasi untuk Speaker".',
      task: 'Tulis 4 poin Acceptance Criteria yang deterministik dan bisa diuji langsung oleh QA.'
    },
    quiz: {
      question: 'Mengapa QA perlu dilibatkan dalam Shift-Left Review terhadap dokumen FDS sebelum FDE mulai coding?',
      options: [
        'Agar QA yang menulis kode frontend dan backend.',
        'Untuk memastikan Acceptance Criteria dapat diuji dan menangkap celah edge case sebelum biaya perbaikan membengkak.',
        'Supaya FDS tidak perlu menulis dokumen spesifikasi.'
      ],
      answer: 1,
      explanation: 'Shift-Left QA memvalidasi testability dan kelengkapan edge case di tahap desain, mencegah rework mahal saat coding sudah selesai.'
    }
  },
  {
    id: 'fdefds10',
    mode: 'fdefds',
    order: 10,
    track: 'FDS Fase 1-2: Discovery, FDS Spec & System Modeling',
    title: 'FDS-03: System Modeling dengan Diagram Mermaid (Flowchart, Sequence & State)',
    level: 'Intermediate',
    summary: 'Memvisualisasikan alur bisnis, interaksi API, dan state machine dengan Mermaid berkontras tinggi agar klien, FDE, dan QA langsung melihat gambar besar dalam 5 detik.',
    speakerNote: 'Sampaikan ke audiens: satu diagram alur yang rapi menggantikan 5 paragraf penjelasan. Selalu gunakan prinsip 1 diagram = 1 konsep agar tidak ruwet.',
    concepts: [
      ['1 Diagram = 1 Konsep', 'Pisahkan diagram alur bisnis (flowchart), diagram interaksi API (sequenceDiagram), dan transisi status (stateDiagram-v2). Jangan campur semua dalam satu kanvas raksasa.'],
      ['High-Contrast Styling Wajib', 'Setiap classDef di Mermaid wajib mencantumkan properti color: yang kontras (latar terang -> teks gelap; latar gelap -> teks terang) agar terbaca di GitHub maupun proyektor.'],
      ['State Machine untuk Lifecycle Kritis', 'Gunakan stateDiagram-v2 untuk memetakan status tiket (Todo -> In Progress -> Ready to Test -> Done / Re-Open) atau siklus order agar tidak ada transisi ilegal.'],
      ['Validasi Sebelum Publikasi', 'Pastikan sintaks Mermaid valid (tanpa tanda kurung/karakter khusus tak dikutip) sebelum digabungkan ke wiki atau dokumen klien.']
    ],
    compare: 'Penjelasan alur order 8 status dalam paragraf teks hampir pasti ditafsirkan berbeda oleh FE, BE, dan QA. Diagram state machine membuat semua pihak menyepakati transisi yang persis sama.',
    code: {
      language: 'mermaid',
      content: `flowchart LR
    FDS["1. FDS: Susun Spec & Tiket"] --> QA1["2. QA: Shift-Left DoR"]
    QA1 --> FDE["3. FDE: Build & Sanity Check"]
    FDE --> QA2{"4. QA: Verifikasi"}
    QA2 -- "Gagal" --> RE["5a. FDS: Re-Open Tiket"] --> FDE
    QA2 -- "Lolos" --> DLV["5b. FDS: Delivery & Close"]

    classDef fds fill:#EFF6FF,stroke:#1D4ED8,stroke-width:2px,color:#1E3A8A
    classDef fde fill:#ECFDF5,stroke:#047857,stroke-width:2px,color:#064E3B
    classDef qa fill:#F5F3FF,stroke:#6D28D9,stroke-width:2px,color:#4C1D95
    class FDS,RE,DLV fds
    class FDE fde
    class QA1,QA2 qa`
    },
    practices: [
      'Kutip label node yang mengandung tanda kurung atau titik dua: A["Label (Info)"].',
      'Batasi 6-10 node per diagram agar tetap enak dibaca saat presentasi.',
      'Untuk Confluence/PDF, selalu ekspor diagram Mermaid ke PNG/SVG selain menyimpan blok kodenya.'
    ],
    case: 'Saat mempresentasikan alur kerja Triad ke stakeholder non-teknis, satu diagram 5 langkah ini langsung menjelaskan mengapa tiket tidak boleh ditutup sebelum melewati kotak QA.',
    exercise: {
      scenario: 'Anda perlu menjelaskan alur Anti-Duplicate Check tiket di board PM.',
      task: 'Rancang 4 node flowchart dari "Cari Tiket Existing" hingga 3 cabang aksi (Komentar, Re-Open, Buat Baru).'
    },
    quiz: {
      question: 'Apa aturan styling wajib agar diagram Mermaid selalu terbaca jelas baik di layar maupun proyektor?',
      options: [
        'Menggunakan teks putih di atas latar kuning muda.',
        'Menyertakan properti color: berkontras tinggi pada setiap classDef dan menjaga 1 diagram = 1 konsep.',
        'Memasukkan seluruh tabel database dan alur UI dalam satu diagram.'
      ],
      answer: 1,
      explanation: 'Kontras warna eksplisit (color:) dan cakupan 1 konsep per diagram menjamin keterbacaan di berbagai tema dan layar presentasi.'
    }
  },
  {
    id: 'fdefds11',
    mode: 'fdefds',
    order: 11,
    track: 'FDS Fase 3-5: Tiket Tool-Agnostic, Re-Open & Client Delivery',
    title: 'FDS-04: Standar Tiket Tool-Agnostic (Plane, Jira, Taiga, Linear)',
    level: 'Beginner',
    summary: 'Menulis Judul dan Body Task Ticket maupun Bug Ticket yang konsisten lintas PM tool agar mudah dicari, bebas ambigu, dan siap dieksekusi FDE.',
    speakerNote: 'Jelaskan ke audiens: proyek klien bisa memakai Jira, Plane, Taiga, atau Linear. Standar penulisan tiket FDS dibuat tool-agnostic agar kualitas komunikasi tidak pernah turun meski alatnya berganti.',
    concepts: [
      ['Konvensi Judul Konsisten', 'Bug: [<Tag Opsional>][<Target App>][<Modul>] <Ringkasan Masalah>. Task: [<Target App>][<Modul>] <Ringkasan Kebutuhan>. Tag sumber ([PILOT TEST]/[UAT]/[SIT]) opsional sesuai konteks.'],
      ['Anatomi Task / Enhancement Ticket', 'Wajib memuat: Konteks singkat, Detail Kebutuhan (Target App, Pemicu, Aset/Referensi), Scope Pekerjaan bernomor, dan Expected Result terukur.'],
      ['Anatomi Bug Report Ticket', 'Wajib memuat: Kondisi Aktual vs Seharusnya + Dampak, Steps to Reproduce deterministik (jangan campur Actual Result di langkah terakhir), Expected Result, Actual Result, dan Environment & Evidence.'],
      ['Tool-Agnostic Wording', 'Hindari mengunci SOP pada nama tombol satu PM tool tertentu kecuali proyek aktif sudah menentukannya.']
    ],
    compare: 'Tiket berjudul "Error di halaman login" memaksa 3 orang saling bertanya di Slack. Tiket berjudul "[UAT][Web App][Auth] Login Gagal 500 Saat Email Mengandung Huruf Kapital" langsung bisa ditindaklanjuti dalam 30 detik.',
    code: {
      language: 'markdown',
      content: `Judul: [Web App][Roadmap] Implementasi Mode Presentasi Speaker dengan Navigasi Keyboard

**Detail Kebutuhan**
* **Target Aplikasi:** Engineering Academy Web App
* **Pemicu / Kondisi:** Saat speaker mengklik tombol "Mode Presentasi" di header
* **Aset / Referensi:** panduan_roadmap_fde_fds.md

**Scope Pekerjaan**
1. Tampilkan 7 slide ringkas berhuruf besar yang nyaman dibaca audiens.
2. Dukung navigasi tombol panah kiri/kanan, tombol Layar Penuh, dan toggle Catatan Speaker.

**Expected Result**
* Speaker dapat berpindah slide 1-7 memakai klik maupun keyboard ArrowLeft/ArrowRight.
* Catatan Speaker tersembunyi secara default dan tampil rapi saat diaktifkan.`
    },
    practices: [
      'Jangan pernah mencampur Actual Result ke dalam langkah terakhir Steps to Reproduce.',
      'Lampirkan bukti nyata (Jam.dev, video, screenshot, Order ID, versi build) sebelum tiket diserahkan ke FDE.',
      'Tulis ringkasan judul spesifik agar pencarian Anti-Duplicate mudah menemukan tiket tersebut di masa depan.'
    ],
    case: 'Dengan menerapkan format judul [App][Modul] secara disiplin, waktu triase harian tim berkurang drastis karena semua tiket langsung terkelompok berdasarkan aplikasi dan modul.',
    exercise: {
      scenario: 'QA menemukan tombol "Simpan" pada halaman profil tidak merespons di iOS Build 2.1.0.',
      task: 'Tuliskan judul tiket Bug yang sesuai standar konvensi FDS.'
    },
    quiz: {
      question: 'Kesalahan umum apa yang harus dihindari saat menulis bagian Steps to Reproduce pada Bug Ticket?',
      options: [
        'Menuliskan nomor urut langkah 1, 2, 3.',
        'Mencampurkan Actual Result ke dalam langkah terakhir Steps to Reproduce.',
        'Mencantumkan akun tes atau role yang dipakai.'
      ],
      answer: 1,
      explanation: 'Steps to Reproduce berisi aksi deterministik saja; hasil yang menyimpang ditulis terpisah di bagian Actual Result.'
    }
  },
  {
    id: 'fdefds12',
    mode: 'fdefds',
    order: 12,
    track: 'FDS Fase 3-5: Tiket Tool-Agnostic, Re-Open & Client Delivery',
    title: 'FDS-05: Protokol Anti-Duplicate Check & Re-Open Non-Destruktif',
    level: 'Intermediate',
    summary: 'Aturan emas mencegah banjir tiket duplikat lintas seluruh status board serta menjalankan protokol Re-Open secara akurat dan berjejak saat QA menemukan kegagalan ulang.',
    speakerNote: 'Ini aturan favorit di lapangan! Tunjukkan tabel 3 baris Anti-Duplicate ke audiens: selalu cari di SEMUA status (termasuk Done), bukan hanya Open.',
    concepts: [
      ['Anti-Duplicate Across ALL Statuses', 'Sebelum membuat bug baru, wajib cari [Target App] + 1-2 kata kunci unik di SEMUA status board: Todo, In Progress, Dev Done, Ready to Test, Done, hingga Backlog.'],
      ['3 Cabang Keputusan Anti-Duplicate', 'Ketemu di Todo/In Progress -> tambah komentar bukti baru. Ketemu di Dev Done/Ready to Test/Done -> jalankan Re-Open. Tidak ketemu / beda root cause -> buat tiket baru.'],
      ['Protokol Re-Open Non-Destruktif', 'Hanya dipicu saat QA menguji ulang tiket dan masih gagal/regresi. Ubah status ke Re-Open, tambahkan KOMENTAR BARU (jangan timpa deskripsi awal!) berisi tanggal retest, versi build, bukti baru, dan Actual vs Expected.'],
      ['Notifikasi Tim Standar', 'Kirim notifikasi terstruktur ([Issues Re-Open] #ID - [Env] - [Stack] - [Modul] - Judul + cc: @Dev @PM) agar cepat ditangani.']
    ],
    compare: 'Membuat tiket baru untuk bug yang sudah pernah di-Done membuat riwayat regresi hilang dan mengacaukan prioritas tim. Re-Open menjaga jejak forensik tetap utuh dalam 1 tiket.',
    tables: [
      {
        title: 'Tabel Keputusan Anti-Duplicate Lintas Status Board',
        headers: ['Hasil Pencarian Tiket Existing', 'Aksi Wajib FDS', 'Alasan Tata Kelola'],
        rows: [
          ['Ditemukan di Todo / In Progress', 'JANGAN buat baru -> tambah komentar bukti/device/data tes terbaru', 'Menjaga seluruh konteks dalam 1 tiket aktif'],
          ['Ditemukan di Dev Done / Ready to Test / Done', 'JANGAN buat baru -> jalankan protokol Re-Open pada tiket tersebut', 'Melacak regresi secara jujur tanpa menghapus riwayat lama'],
          ['Tidak ditemukan / beda app / beda root cause', 'Buat tiket Bug baru sesuai template standar', 'Masalah baru yang memang membutuhkan penanganan terpisah']
        ]
      }
    ],
    code: {
      language: 'text',
      content: `[Issues Re-Open] #142 - [Staging] - [FE] - [Checkout] - Total Diskon Tidak Berubah Saat Kupon Dihapus

Dari pengetesan 28 12 2026 (Build v1.8.3):
https://jam.dev/c/sample-evidence-link

Re-Open karena: Setelah klik hapus kupon dan refresh halaman, nilai potongan Rp25.000 masih muncul di ringkasan pembayaran (Expected: kembali ke Rp0 dan total normal).

cc: @AssigneeDev @PM`
    },
    practices: [
      'Jangan pernah menulis alasan Re-Open yang kabur seperti "masih error"; jelaskan spesifik Actual vs Expected.',
      'Jangan menimpa deskripsi asli tiket agar histori perubahan dari sprint awal tetap bisa diaudit.',
      'Pastikan bukti retest (Jam.dev/video/screenshot + nomor build terbaru) selalu terlampir.'
    ],
    case: 'Saat pilot test, bug notifikasi muncul kembali di build v2.1. Alih-alih membuat tiket baru, FDS mencari board hingga kolom Done, menemukan tiket #88, melakukan Re-Open dengan video bukti baru, sehingga FDE langsung melihat commit lama yang menyebabkan regresi.',
    exercise: {
      scenario: 'QA melaporkan bug yang sama persis dengan tiket #205 yang minggu lalu sudah berstatus Done.',
      task: 'Tuliskan urutan 3 aksi FDS yang benar beserta contoh kalimat notifikasi Re-Open.'
    },
    quiz: {
      question: 'Ketika pencarian Anti-Duplicate menemukan tiket yang sama pada status "Done", apa aksi wajib FDS?',
      options: [
        'Membuat tiket bug baru agar board terlihat aktif.',
        'Menimpa seluruh isi deskripsi tiket lama dengan teks baru.',
        'Tidak membuat tiket baru, melainkan menjalankan protokol Re-Open dengan menambahkan komentar baru + bukti retest.'
      ],
      answer: 2,
      explanation: 'Protokol Re-Open bersifat non-destruktif: tidak membuat duplikat dan tidak menimpa deskripsi asli, melainkan menambah komentar retest baru.'
    }
  },
  {
    id: 'fdefds13',
    mode: 'fdefds',
    order: 13,
    track: 'FDS Fase 3-5: Tiket Tool-Agnostic, Re-Open & Client Delivery',
    title: 'FDS-06: Client Delivery, Koordinasi UAT & Release Sign-Off',
    level: 'Advanced',
    summary: 'Mengawal hasil kerja dari status QA Passed hingga diterima klien: menyusun catatan rilis, memandu sesi UAT, menyusun runbook operasional, dan menutup tiket secara tertib.',
    speakerNote: 'Sampaikan ke audiens: teknologi terbaik pun tidak bernilai jika klien bingung memakainya. FDS menutup lingkaran dengan demo yang tenang, runbook jelas, dan bukti QA Passed.',
    concepts: [
      ['Syarat Mutlak Sebelum UAT Klien', 'Tidak ada fitur yang boleh didemokan sebagai "siap rilis" sebelum memperoleh konfirmasi QA Passed berbasis bukti nyata.'],
      ['Struktur Demo & UAT yang Efektif', 'Mulai dari masalah bisnis klien -> demo skenario sukses utama -> tunjukkan penanganan error/edge case -> catat feedback secara terbuka (pisah Bug vs Enhancement).'],
      ['Operational Runbook', 'Untuk integrasi bot, MCP, atau fitur operasional baru, FDS menyusun panduan ringkas: cara pakai, syarat akses, kontak eskalasi, dan langkah saat gangguan.'],
      ['Penutupan Tiket & Retro Delivery', 'Lampirkan tautan bukti QA Passed dan persetujuan UAT sebelum memindahkan tiket ke Done/Closed.']
    ],
    compare: 'Rilis tanpa runbook dan UAT terstruktur memicu banjir pertanyaan ke tim engineering pasca go-live. Delivery rapi oleh FDS membuat transisi ke klien berjalan mulus.',
    code: {
      language: 'markdown',
      content: `# Checklist Delivery FDS Sebelum Close Tiket
- [ ] Bukti QA Passed independen sudah terlampir di tiket
- [ ] Release notes singkat (bahasa bisnis, bukan jargon kode) siap dikirim
- [ ] Skenario UAT sudah diverifikasi bersama PIC klien
- [ ] Temuan baru selama UAT dipisah jelas: Bug vs Enhancement
- [ ] Runbook operasional diserahkan (khusus integrasi API/Bot/MCP)`
    },
    practices: [
      'Gunakan bahasa manfaat bisnis saat menyampaikan release notes ke klien.',
      'Simpan persetujuan UAT secara tertulis di tiket/dokumen proyek.',
      'Pastikan seluruh tiket anak/subtask selesai sebelum menutup Epic delivery.'
    ],
    case: 'Setelah QA menyatakan integrasi bot Slack lulus uji positif dan negatif (allowlist), FDS menyerahkan runbook 1 halaman kepada admin klien sehingga tim klien bisa mandiri mengoperasikannya sejak hari pertama.',
    exercise: {
      scenario: 'Fitur baru sudah berstatus QA Passed di Staging dan siap masuk sesi UAT dengan klien besok pagi.',
      task: 'Susun agenda sesi UAT berdurasi 30 menit agar berjalan fokus dan menghasilkan keputusan sign-off jelas.'
    },
    quiz: {
      question: 'Kapan FDS diperbolehkan menutup tiket sebagai Done / Delivered?',
      options: [
        'Segera setelah FDE selesai menulis kode.',
        'Hanya setelah ada bukti verifikasi QA Passed independen dan (jika berlaku) persetujuan UAT klien.',
        'Sebelum fitur diuji agar grafik burndown terlihat bagus.'
      ],
      answer: 1,
      explanation: 'Aturan non-negotiable Triad: tidak ada tiket yang ditutup sebagai selesai tanpa melewati gerbang verifikasi QA independen.'
    }
  },
  {
    id: 'fdefds14',
    mode: 'fdefds',
    order: 14,
    track: 'Kolaborasi Triad (FDS + FDE + QA) & Rencana 30-60-90 Hari',
    title: 'TRIAD-01: Alur End-to-End Fitur Baru & Change Request',
    level: 'Intermediate',
    summary: 'Membedah skenario kolaborasi Triad paling sering terjadi di proyek nyata: dari permintaan klien hingga rilis sukses tanpa saling tumpang tindih peran.',
    speakerNote: 'Gunakan urutan 5 langkah ini saat presentasi di depan tim atau klien: FDS (Desain) -> QA (Cek Testability) -> FDE (Bangun) -> QA (Uji Independen) -> FDS (Rilis).',
    concepts: [
      ['Langkah 1 — FDS: Draft Spec & Task Ticket', 'FDS menerjemahkan permintaan klien menjadi FDS dan Task Ticket standar (Detail Kebutuhan, Scope, Expected Result).'],
      ['Langkah 2 — QA: Shift-Left DoR Review', 'QA memeriksa apakah Acceptance Criteria dapat diuji dan edge case/parity lintas platform sudah tertutup.'],
      ['Langkah 3 — FDE: Implementasi & Sanity Check', 'FDE membangun fitur, menjalankan build/unit/smoke check lokal, lalu menyerahkan Outbound Handoff Contract berstatus Ready to Test.'],
      ['Langkah 4 & 5 — QA Verification -> FDS Delivery', 'QA menguji independen (SIT/UAT/Auto/Perf). Jika gagal -> FDS + QA log bug/kembalikan ke FDE. Jika lolos -> FDS update board, kawal UAT, dan tutup tiket.']
    ],
    compare: 'Tanpa urutan ini, bug sering lolos ke klien karena developer merangkap penguji. Dengan Triad, kecepatan FDE tetap tinggi sementara mutu dijaga ketat oleh QA independen.',
    code: {
      language: 'text',
      content: `Alur Fitur Baru / Change Request (Triad):
[1. FDS] Susun FDS + Task Ticket (DoR)
   |
[2. QA ] Shift-Left Review (cek testability & edge cases)
   |
[3. FDE] Coding + Local Sanity Check -> Status: Ready to Test
   |
[4. QA ] Independent Verification (SIT/UAT/Auto/Perf)
   |-- Gagal --> [5a. FDS + QA] Log Bug / Kembalikan ke FDE
   +-- Lolos --> [5b. FDS] Lampirkan Bukti QA Pass & Delivery Klien`
    },
    practices: [
      'Selalu pastikan setiap perpindahan tahap disertai artefak nyata (Spec, Handoff Contract, atau Bukti Uji).',
      'Gunakan delegasi peran terpisah saat memakai AI Agent (FDS Specialist, FDE Engineer, QA Verifier) agar verifikasi tetap objektif.',
      'Jangan lewati Shift-Left QA meski fitur terlihat kecil.'
    ],
    case: 'Saat membangun fitur FDE & FDS di Engineering Academy ini, agen FDS membuat spesifikasi dan kontrak data terlebih dahulu tanpa menulis kode, lalu FDE membangun dan menjalankan sanity check tanpa mengklaim QA Passed.',
    exercise: {
      scenario: 'Tim Anda sering mengalami konflik antara PM, Developer, dan QA saat mendekati tanggal rilis.',
      task: 'Jelaskan 2 titik handoff terpenting dari alur Triad yang akan langsung mengurangi konflik tersebut.'
    },
    quiz: {
      question: 'Apa fungsi utama pemisahan peran antara FDE dan QA pada alur Triad?',
      options: [
        'Memperlambat jadwal rilis proyek.',
        'Menjaga agar implementasi tetap cepat di tangan FDE sekaligus diverifikasi secara objektif dan independen oleh QA.',
        'Menghilangkan kebutuhan dokumentasi FDS.'
      ],
      answer: 1,
      explanation: 'Separation of duties mencegah bias self-certification sehingga rilis berlangsung cepat namun tetap berkualitas.'
    }
  },
  {
    id: 'fdefds15',
    mode: 'fdefds',
    order: 15,
    track: 'Kolaborasi Triad (FDS + FDE + QA) & Rencana 30-60-90 Hari',
    title: 'TRIAD-02: Alur Penanganan Bug Pilot Test & Integrasi MCP/Bot',
    level: 'Intermediate',
    summary: 'Dua playbook krusial di lapangan: menuntaskan temuan bug pilot/produksi lewat Anti-Duplicate & Re-Open, serta mengamankan setup integrasi MCP/Bot klien.',
    speakerNote: 'Sampaikan ke audiens: di sinilah disiplin Triad paling diuji. Saat pilot test memanas, aturan Anti-Duplicate dan bukti nyata membuat tim tetap tenang dan terarah.',
    concepts: [
      ['Playbook Bug Pilot / Produksi', '1) QA reproduksi & rekam bukti -> 2) FDS cek Anti-Duplicate lintas semua status & buat Bug/Re-Open -> 3) FDE forensik & fix -> 4) QA retest & regresi -> 5) FDS tutup atau Re-Open lagi.'],
      ['Playbook Integrasi MCP / Bot', '1) FDS klarifikasi target tool, privasi & kriteria sukses -> 2) FDE bangun integrasi + .env + allowlist -> 3) QA uji batas auth, user tak berwenang & E2E -> 4) FDS serahkan runbook.'],
      ['Anti-Hallucination & Evidence First', 'Baik agen AI maupun manusia dilarang mengarang bukti runtime, angka performa, atau status lulus tanpa eksekusi nyata.'],
      ['Autonomous Execution dengan Pagar Aman', 'Eksekusi FDS/FDE/QA dilakukan tuntas end-to-end; hanya berhenti meminta izin bila kredensial penting hilang atau menyentuh aksi destruktif produksi.']
    ],
    compare: 'Di situasi insiden, tim tanpa playbook cenderung panik membuat 5 tiket duplikat untuk 1 bug. Playbook Triad menjaga komunikasi tetap satu pintu dan terukur.',
    code: {
      language: 'text',
      content: `Playbook Bug Pilot Test:
QA (Repro + Bukti) -> FDS (Anti-Duplicate -> Bug/Re-Open) -> FDE (Root-Cause Fix) -> QA (Retest) -> FDS (Close / Re-Open)

Playbook Integrasi MCP / Bot:
FDS (Scope & Privasi) -> FDE (Build + .env + Allowlist) -> QA (Auth + Negative Case + E2E) -> FDS (Runbook)`
    },
    practices: [
      'Selalu uji negative case (user tidak berwenang, token kadaluarsa, payload rusak) pada setiap integrasi MCP/Bot.',
      'Simpan tautan bukti Jam.dev/video/log di tiket agar tidak hilang tertimbun chat.',
      'Pisahkan temuan "tidak sesuai spec" (Bug) dari "klien baru terpikir" (Missed Requirement).'
    ],
    case: 'Saat pilot test aplikasi kurir, 3 tester melaporkan isu audio notifikasi yang sama. Karena FDS menjalankan Anti-Duplicate Check, laporan kedua dan ketiga cukup ditambahkan sebagai komentar bukti device di tiket pertama.',
    exercise: {
      scenario: 'Tim baru saja menghubungkan MCP server Jira untuk pembuatan tiket otomatis.',
      task: 'Sebutkan 3 skenario uji (positif & negatif) yang wajib dijalankan QA sebelum MCP dipakai tim.'
    },
    quiz: {
      question: 'Pada Playbook Integrasi MCP/Bot, apa yang wajib diuji oleh QA secara independen sebelum runbook diserahkan ke klien?',
      options: [
        'Hanya mengecek apakah file README ada.',
        'Batas otentikasi, kasus user tidak berwenang (negative case), dan eksekusi tool end-to-end.',
        'Cukup percaya pada laporan verbal FDE.'
      ],
      answer: 1,
      explanation: 'QA wajib menguji auth boundary, negative/unauthorized case, dan eksekusi end-to-end secara nyata.'
    }
  },
  {
    id: 'fdefds16',
    mode: 'fdefds',
    order: 16,
    track: 'Kolaborasi Triad (FDS + FDE + QA) & Rencana 30-60-90 Hari',
    title: 'TRIAD-03: Rencana Evaluasi 30-60-90 Hari & Panduan Presentasi Speaker',
    level: 'Beginner',
    summary: 'Peta target terukur 30, 60, dan 90 hari untuk menguasai FDE & FDS sekaligus panduan ringkas bagi speaker saat memaparkan roadmap ini di hadapan tim atau audiens.',
    speakerNote: 'Tutup presentasi Anda dengan slide 30-60-90 hari ini agar audiens pulang membawa langkah aksi konkret yang bisa langsung dimulai besok pagi.',
    concepts: [
      ['30 Hari Pertama (Fondasi & Disiplin)', 'FDE: Kuasai baca FDS, KISS/YAGNI, bangun 1 prototipe bersih + sanity check. FDS: Kuasai template Task/Bug, diagram Mermaid dasar, dan Anti-Duplicate Check.'],
      ['60 Hari (Integrasi & Tata Kelola Nyata)', 'FDE: Bangun 1 integrasi Webhook idempotent atau MCP Server aman (.env + allowlist). FDS: Pimpin 1 siklus Shift-Left QA hingga protokol Re-Open non-destruktif.'],
      ['90 Hari (Mandiri & Siap Field Leadership)', 'FDE: Tuntaskan root-cause forensics produksi + rollback plan + Outbound Handoff tanpa celah. FDS: Kawal UAT end-to-end, runbook klien, dan presentasi Triad ke stakeholder.'],
      ['Tips Speaker Membawakan Materi Ini', 'Gunakan Mode Presentasi (tombol Presentasi di atas), mulai dari Pitch 60 Detik (analogi Arsitek vs Builder vs Inspektor), lalu demo 1 skenario Triad secara interaktif.']
    ],
    compare: 'Belajar tanpa milestone 30-60-90 hari mudah kehilangan arah di tengah jalan. Evaluasi berkala memastikan teori langsung berubah menjadi portofolio nyata.',
    tables: [
      {
        title: 'Target Konkret 30-60-90 Hari (FDE + FDS + Triad)',
        headers: ['Periode', 'Target FDE (Builder)', 'Target FDS (Arsitek & Delivery)', 'Indikator Triad'],
        rows: [
          ['Hari 1–30 (Fondasi)', '1 prototipe Web/API bersih dari FDS + local sanity check', '1 dokumen FDS + 1 diagram Mermaid + 3 tiket standar', 'Nol self-certify QA Passed; 100% tiket lolos DoR'],
          ['Hari 31–60 (Integrasi)', '1 Webhook idempotent atau MCP Server dengan .env & allowlist', 'Anti-Duplicate Check disiplin + 1 simulasi Re-Open rapi', 'Shift-Left QA aktif sebelum coding dimulai'],
          ['Hari 61–90 (Field Ready)', 'Root-cause fix + rollback note + Outbound Handoff lengkap', 'Pimpin UAT klien + serahkan runbook operasional 1 halaman', 'Siklus FDS -> QA -> FDE -> QA -> FDS berjalan mulus']
        ]
      }
    ],
    code: {
      language: 'text',
      content: `Struktur Presentasi 10 Menit untuk Speaker:
Menit 0-2 : Pitch 60 Detik — Analogi FDS (Arsitek), FDE (Builder), QA (Inspektor)
Menit 2-5 : Peta 5 Fase FDE vs 5 Fase FDS (tunjukkan fokus berbeda tapi saling melengkapi)
Menit 5-8 : Demo Interaktif Alur Triad (Fitur Baru & Anti-Duplicate/Re-Open)
Menit 8-10: Ajak audiens pilih langkah pertama dari Target 30-60-90 Hari`
    },
    practices: [
      'Gunakan tombol "Mode Presentasi" di kanan atas saat tampil di proyektor atau screen-share.',
      'Aktifkan "Catatan Speaker" hanya saat latihan atau di layar pribadi agar tampilan audiens tetap bersih.',
      'Ajak audiens berdiskusi lewat 1 studi kasus nyata dari proyek yang sedang mereka jalani.'
    ],
    case: 'Dalam workshop internal 30 menit, speaker menggunakan Mode Presentasi 7 slide + demo 1 klik alur Triad sehingga tim non-teknis maupun engineer langsung sepakat menerapkan format tiket dan gerbang QA mulai sprint berikutnya.',
    exercise: {
      scenario: 'Anda diundang menjelaskan perbedaan FDE dan FDS selama 5 menit di depan tim baru.',
      task: 'Buka Mode Presentasi (#/present), latih Slide 1 hingga Slide 5 menggunakan tombol panah keyboard, dan siapkan 1 contoh kasus dari tim Anda.'
    },
    quiz: {
      question: 'Urutan pembukaan presentasi mana yang paling efektif untuk menjelaskan FDE & FDS kepada audiens baru?',
      options: [
        'Langsung membacakan 30 daftar modul dari atas sampai bawah.',
        'Mulai dari Pitch 60 Detik dengan analogi sederhana (Arsitek vs Builder vs Inspektor), lanjut peta fase, lalu demo 1 alur nyata Triad.',
        'Menampilkan potongan kode panjang tanpa konteks masalah bisnis.'
      ],
      answer: 1,
      explanation: 'Audiens jauh lebih cepat menangkap konsep ketika diberi gambaran besar dan analogi sederhana dulu sebelum masuk ke detail fase dan teknis.'
    }
  }
];

/**
 * Speaker Presentation Slides & 60-Second Visual Pitch Data
 * Used in FDE & FDS Home Overview and Dedicated Presentation Mode (#/present)
 */
window.FDE_FDS_PRESENTATION = {
  pitch60: [
    {
      role: 'FDS',
      badge: 'Arsitek & Delivery',
      accent: 'blue',
      analogy: 'Arsitek Cetak Biru & Manajer Rilis',
      oneLiner: 'Jembatan BA + SA + UI/UX Flow + Delivery: menerjemahkan masalah klien menjadi FDS jelas, tiket rapi, dan UAT tenang.',
      owns: ['Functional Design Spec & Mermaid', 'Tiket tool-agnostic & Anti-Duplicate', 'Protokol Re-Open & UAT klien'],
      mustNotDo: 'Tidak boleh menutup tiket sebagai selesai tanpa verifikasi QA Passed.'
    },
    {
      role: 'FDE',
      badge: 'Builder Lapangan',
      accent: 'emerald',
      analogy: 'Teknisi & Builder Lapangan',
      oneLiner: 'Engineer Fullstack+ (FE/UI-UX, BE, DB, DevOps, Integrasi MCP/API, dasar QA & peka bisnis) yang membangun solusi dan bereskan bug sampai akar.',
      owns: ['Prototipe cepat (KISS/DRY/YAGNI)', 'Integrasi API, Bot & MCP aman', 'Root-cause forensics & Handoff QA'],
      mustNotDo: 'Tidak boleh self-certify QA Passed atau mengubah scope bisnis diam-diam.'
    },
    {
      role: 'QA',
      badge: 'Penguji Independen',
      accent: 'purple',
      analogy: 'Inspektor Mutu Independen',
      oneLiner: 'Gerbang verifikasi independen wajib dalam Agentic AI Team: memastikan setiap fitur dan fix benar-benar lulus uji nyata sebelum ke klien.',
      owns: ['Shift-Left review DoR & edge cases', 'Uji SIT/UAT/Automation/Performance', 'Keputusan Pass/Fail berbasis bukti'],
      mustNotDo: 'Tidak boleh melaporkan bug tanpa bukti nyata atau melewatkan regresi.'
    }
  ],
  triadSteps: [
    {
      step: 1,
      actor: 'FDS',
      accent: 'blue',
      title: 'Terjemahkan Masalah & Tulis FDS',
      action: 'FDS menggali kebutuhan klien, membuat diagram alur, dan menulis Task Ticket dengan Expected Result bernomor.',
      artifact: 'Dokumen FDS + Task Ticket (DoR)',
      guardrail: 'FDS fokus pada APA & MENGAPA, tidak mendikte detail kode FDE.'
    },
    {
      step: 2,
      actor: 'QA',
      accent: 'purple',
      title: 'Shift-Left Cek Testability',
      action: 'QA meninjau FDS sebelum coding dimulai untuk memastikan kriteria bisa diuji dan edge case sudah tertutup.',
      artifact: 'Review DoR & Daftar Edge Cases',
      guardrail: 'Mencegah bug lahir sejak tahap desain (biaya 1x vs 100x di produksi).'
    },
    {
      step: 3,
      actor: 'FDE',
      accent: 'emerald',
      title: 'Bangun Solusi & Sanity Check',
      action: 'FDE membangun fitur/integrasi secara bersih, menjalankan build & smoke test lokal, lalu menyiapkan data tes.',
      artifact: 'Build Ready to Test + Outbound Handoff Contract',
      guardrail: 'FDE dilarang mengklaim QA Passed; wajib menyerahkan ke QA.'
    },
    {
      step: 4,
      actor: 'QA',
      accent: 'purple',
      title: 'Verifikasi Independen & Regresi',
      action: 'QA menguji fungsionalitas, kasus negatif, dan area regresi secara independen serta merekam bukti nyata.',
      artifact: 'Bukti Uji (Pass / Fail + Jam/Log)',
      guardrail: 'Keputusan lulus mutlak berbasis bukti runtime, bukan asumsi.'
    },
    {
      step: 5,
      actor: 'FDS',
      accent: 'blue',
      title: 'Delivery Klien atau Re-Open',
      action: 'Jika QA Lolos -> FDS kawal UAT & tutup tiket. Jika Gagal -> FDS cek Anti-Duplicate dan jalankan Re-Open non-destruktif.',
      artifact: 'UAT Sign-Off & Runbook / Tiket Re-Open',
      guardrail: 'Deskripsi tiket lama tidak pernah ditimpa saat Re-Open.'
    }
  ],
  slides: [
    {
      id: 1,
      kicker: 'SLIDE 01 · KONTEKS',
      title: 'Kenapa Proyek Klien Butuh FDE & FDS?',
      subtitle: 'Kecepatan di lapangan sering gagal bukan karena tim tidak bisa coding, melainkan karena kebutuhan kabur dan peran tumpang tindih.',
      type: 'bullets',
      points: [
        { label: 'Masalah 1: Requirement Kabur', text: 'Permintaan klien masuk lewat chat mentah, langsung dikerjakan tanpa kontrak jelas, berujung revisi berulang.' },
        { label: 'Masalah 2: Integrasi Terhambat', text: 'Sistem klien butuh koneksi cepat ke API, Webhook, Bot, atau PM Board (Plane/Jira/Taiga) secara aman.' },
        { label: 'Solusi Triad', text: 'Pisahkan peran secara tegas: FDS merancang & mengawal delivery, FDE membangun & bereskan teknis, QA memverifikasi secara independen.' }
      ],
      speakerNote: 'Buka dengan pertanyaan ke audiens: "Siapa di sini yang pernah mengerjakan fitur 1 minggu, lalu saat demo klien bilang: bukan ini maksud saya?" Itulah alasan FDS dan FDE dipisahkan perannya.'
    },
    {
      id: 2,
      kicker: 'SLIDE 02 · PITCH 60 DETIK',
      title: 'FDE vs FDS vs QA dalam 60 Detik',
      subtitle: 'Tiga peran saling melengkapi dengan batas kewenangan yang tidak boleh dilanggar.',
      type: 'pitch',
      speakerNote: 'Gunakan 3 analogi singkat: FDS = Arsitek & Manajer Rilis, FDE = Builder Lapangan, QA = Inspektor Mutu. Tunjuk bagian "Larangan Keras" di tiap kartu.'
    },
    {
      id: 3,
      kicker: 'SLIDE 03 · JALUR FDE',
      title: 'Roadmap FDE: Dari Fondasi ke Field Excellence',
      subtitle: '5 tahap membangun kemampuan Forward Deployed Engineer yang cepat, bersih, dan aman.',
      type: 'steps',
      accent: 'emerald',
      steps: [
        { num: '01', title: 'Mindset & KISS/YAGNI', desc: 'Pahami FDS, validasi DoR, hindari over-engineering.' },
        { num: '02', title: 'Rapid Prototyping', desc: 'UI/UX rapi, dedicated detail page, aksesibel & responsif 375px.' },
        { num: '03', title: 'API, Webhook & MCP', desc: 'HMAC, idempotency key, Bot & MCP Server dengan .env + allowlist.' },
        { num: '04', title: 'Root-Cause Forensics', desc: 'Reproduksi deterministik, telusuri akar masalah, bukan tambal gejala.' },
        { num: '05', title: 'Release & Handoff QA', desc: 'Rollback plan + Outbound Handoff Contract berstatus Ready to Test.' }
      ],
      speakerNote: 'Tekankan bahwa FDE bukan sekadar "tukang coding cepat", tetapi engineer yang paham keamanan integrasi (Fase 3) dan disiplin handoff ke QA (Fase 5).'
    },
    {
      id: 4,
      kicker: 'SLIDE 04 · JALUR FDS',
      title: 'Roadmap FDS: Dari Discovery ke Client Delivery',
      subtitle: '5 tahap menguasai Forward Deployed Systems & Delivery secara tool-agnostic.',
      type: 'steps',
      accent: 'blue',
      steps: [
        { num: '01', title: 'Discovery Masalah', desc: 'Gali akar kebutuhan klien, pisahkan Bug vs Missed Requirement.' },
        { num: '02', title: 'FDS & Mermaid', desc: 'Aktor, RBAC, state machine, diagram kontras tinggi & Expected Result.' },
        { num: '03', title: 'Tiket Tool-Agnostic', desc: 'Format seragam lintas Plane, Jira, Taiga, dan Linear.' },
        { num: '04', title: 'Anti-Duplicate & Re-Open', desc: 'Cek semua status board (Todo-Done), Re-Open non-destruktif.' },
        { num: '05', title: 'UAT & Runbook', desc: 'Demo terstruktur, runbook 1 halaman, close hanya setelah QA Pass.' }
      ],
      speakerNote: 'Highlight Fase 4 (Anti-Duplicate & Re-Open): ini adalah kebiasaan kecil yang langsung menghilangkan 80% kekacauan board tiket di proyek klien.'
    },
    {
      id: 5,
      kicker: 'SLIDE 05 · CARA KERJA TRIAD',
      title: 'Alur Kolaborasi Triad: FDS → QA → FDE → QA → FDS',
      subtitle: 'Setiap perpindahan tahap selalu membawa artefak nyata dan menghormati gerbang QA independen.',
      type: 'triad',
      speakerNote: 'Arahkan audiens melihat langkah 2 (Shift-Left QA) dan langkah 4 (Verifikasi Independen). Jelaskan bahwa QA hadir di awal dan akhir, bukan cuma di ujung.'
    },
    {
      id: 6,
      kicker: 'SLIDE 06 · DISIPLIN TIKET',
      title: 'Aturan Emas Anti-Duplicate & Re-Open',
      subtitle: 'Satu aturan sederhana untuk menjaga board Plane/Jira/Taiga tetap bersih saat Pilot Test.',
      type: 'bullets',
      points: [
        { label: 'Ketemu di Todo / In Progress', text: 'JANGAN buat tiket baru. Cukup tambahkan komentar berisi bukti, device, dan data tes terbaru.' },
        { label: 'Ketemu di Dev Done / Ready to Test / Done', text: 'JANGAN buat tiket baru. Jalankan Re-Open + komentar baru + notifikasi [Issues Re-Open] tanpa menimpa deskripsi awal.' },
        { label: 'Tidak Ditemukan / Beda Root Cause', text: 'Buat tiket Bug baru lengkap dengan Steps to Reproduce deterministik dan bukti runtime nyata.' }
      ],
      speakerNote: 'Berikan contoh nyata: jika tiket yang sudah Done gagal lagi saat pilot, Re-Open menjaga histori agar FDE tahu perbaikan mana yang regresi.'
    },
    {
      id: 7,
      kicker: 'SLIDE 07 · RENCANA AKSI',
      title: 'Target Konkret 30 · 60 · 90 Hari',
      subtitle: 'Mulai bertahap dari fondasi hingga siap memimpin delivery di proyek klien nyata.',
      type: 'bullets',
      points: [
        { label: 'Hari 1–30 (Fondasi)', text: 'Bangun 1 prototipe bersih dari FDS + tulis 1 dokumen FDS berdiagram Mermaid + biasakan zero self-certify.' },
        { label: 'Hari 31–60 (Integrasi & Tata Kelola)', text: 'Bangun 1 Webhook idempotent atau MCP Server aman + jalankan Shift-Left QA dan Anti-Duplicate Check.' },
        { label: 'Hari 61–90 (Field Leadership)', text: 'Kuasai root-cause forensics, rollback plan, UAT klien, dan serahkan runbook operasional 1 halaman.' }
      ],
      speakerNote: 'Tutup dengan ajakan diskusi: "Dari 3 tahap 30-60-90 hari ini, kebiasaan mana yang paling dibutuhkan tim kita minggu ini?"'
    }
  ]
};
