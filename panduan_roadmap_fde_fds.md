# Roadmap FDE & FDS: Panduan Ringkas & Skrip Speaker

> **Untuk Speaker & Pengguna:** Dokumen ini disusun khusus agar mudah dipindai dalam hitungan detik saat presentasi, demo, maupun sesi belajar mandiri.

---

## 1. Pitch 60 Detik (Cara Jelaskan ke Audiens)

Proyek klien jarang gagal karena tim tidak bisa coding. Proyek gagal karena jarak antara **masalah bisnis**, **eksekusi teknis**, dan **uji kualitas**.

Gunakan analogi rumah ini untuk menjelaskan tiga peran utama (**Triad**):

* **FDS (Arsitek & Delivery Lead):** Menerjemahkan masalah klien jadi desain sistem, tiket jelas, dan alur rilis yang rapi.
* **FDE (Teknisi Lapangan / Builder):** Membangun kode, integrasi API/MCP/Bot, dan bereskan masalah teknis langsung di lapangan.
* **QA (Penguji Independen):** Memastikan hasil kerja benar-benar lolos uji nyata sebelum sampai ke klien.

> **Catatan Speaker:** Buka presentasi dengan kalimat ini: *"FDS menggambar denah, FDE membangun rumah, dan QA menguji apakah atapnya bocor sebelum kunci diserahkan ke klien."*

| Aspek | FDS (Arsitek & Delivery) | FDE (Teknisi Lapangan) | QA (Penguji Independen) |
| :--- | :--- | :--- | :--- |
| **Fokus Utama** | *What & Why* (kebutuhan, desain, jadwal rilis) | *How* (kode, integrasi, perbaikan cepat) | *Proof* (uji nyata, bebas bug dan regresi) |
| **Output Utama** | Dokumen FDS, tiket rapi, rencana UAT | Kode jalan, integrasi API/Bot/MCP, rilis | Skenario uji, bukti bug, status `QA Passed` |
| **Analogi** | Arsitek & Manajer Proyek | Insinyur & Teknisi Lapangan | Inspektur Bangunan Independen |
| **Larangan Keras** | Tidak boleh self-claim `QA Passed` | Tidak boleh ubah scope atau self-claim lulus | Tidak boleh menulis kode fitur yang diuji sendiri |

---

## 2. Peta Besar Alur Kerja Triad (Baca dalam 5 Detik)

Alur ini adalah satu-satunya gambar yang perlu Anda tampilkan saat menjelaskan cara kerja tim.

```mermaid
flowchart LR
    FDS1["1. FDS\nDesain & Tiket"] --> QA1["2. QA\nCek Kelayakan"]
    QA1 --> FDE["3. FDE\nBangun & Integrasi"]
    FDE --> QA2{"4. QA\nUji Independen"}
    QA2 -->|"Lolos"| FDS2["5. FDS\nRilis & Serah Terima"]
    QA2 -->|"Gagal / Bug"| FDS_RE["FDS\nRe-Open Tiket"]
    FDS_RE --> FDE

    classDef fds fill:#E0F2FE,stroke:#0369A1,stroke-width:2px,color:#0C4A6E
    classDef fde fill:#DCFCE7,stroke:#15803D,stroke-width:2px,color:#14532D
    classDef qa fill:#FEF3C7,stroke:#B45309,stroke-width:2px,color:#78350F
    classDef reopen fill:#FEE2E2,stroke:#B91C1C,stroke-width:2px,color:#7F1D1D

    class FDS1,FDS2 fds
    class FDE fde
    class QA1,QA2 qa
    class FDS_RE reopen
```

> **Catatan Speaker:** Tunjuk kotak kuning (`QA`) di awal dan di akhir. Tekankan bahwa QA masuk **sebelum** coding (mencegah salah paham) dan **sesudah** coding (menjaga kualitas).

---

## 3. Roadmap FDE (5 Fase, 15 Modul)

Jalur belajar **Forward Deployed Engineer (FDE)** dari persiapan lingkungan kerja hingga rilis produksi di lapangan.

### Fase 1: Field Engineering Foundations (`FDE-P1`)

| Kode | Judul Modul | Inti Materi | Output Nyata |
| :--- | :--- | :--- | :--- |
| `FDE-1.1` | Mindset & Operating Model FDE | Pahami batas peran Triad, kecepatan prototipe, dan disiplin komunikasi teknis. | Peta peran & aturan kerja tim |
| `FDE-1.2` | Environment & Git Hygiene | Atur Git bersih, file `.env` aman, dan container lokal yang konsisten. | Repo starter siap pakai `<10 menit` |
| `FDE-1.3` | Membaca FDS & Technical Scoping | Pecah dokumen FDS dan kriteria lulus jadi daftar tugas teknis terukur. | Daftar subtask teknis tanpa asumsi |

> **Catatan Speaker:** Jelaskan bahwa di Fase 1, FDE belajar **siap tempur**: lingkungan kerja rapi dan tidak pernah coding sebelum paham FDS.

### Fase 2: Rapid Prototyping & Fullstack Craft (`FDE-P2`)

| Kode | Judul Modul | Inti Materi | Output Nyata |
| :--- | :--- | :--- | :--- |
| `FDE-2.1` | Rapid Prototyping & Spike | Bangun prototipe cepat dalam 1 hingga 2 hari untuk validasi klien. | Demo prototipe interaktif |
| `FDE-2.2` | Frontend Craft & A11y Baseline | Buat tampilan responsif lintas layar dengan state error dan aksesibilitas jelas. | UI responsif bebas error console |
| `FDE-2.3` | Backend & Defensive Handling | Rancang skema data aman, validasi input ketat, dan kode error konsisten. | API backend tahan edge case |

> **Catatan Speaker:** Di Fase 2, FDE membuktikan ide klien bisa dilihat dan dicoba cepat, bukan cuma jadi slide presentasi.

### Fase 3: API, Webhook, Bot & MCP Engineering (`FDE-P3`)

| Kode | Judul Modul | Inti Materi | Output Nyata |
| :--- | :--- | :--- | :--- |
| `FDE-3.1` | REST/GraphQL & Idempotency | Hubungkan API dengan autentikasi aman, batas rate, dan pencegah transaksi ganda. | Integrasi API aman & idempoten |
| `FDE-3.2` | Event-Driven Webhooks & Retry | Verifikasi signature webhook, cegah duplikasi event, dan antrekan ulang saat gagal. | Layanan webhook anti-gagal |
| `FDE-3.3` | Bot & MCP Server Engineering | Bangun bot chat dan MCP Server untuk menyambungkan AI ke tool klien. | Connector Bot/MCP aktif |

> **Catatan Speaker:** Ini adalah **jantung pekerjaan FDE**: menyambungkan sistem klien dengan API, webhook, bot chat, dan AI (MCP).

### Fase 4: Root-Cause Forensics & Readiness (`FDE-P4`)

| Kode | Judul Modul | Inti Materi | Output Nyata |
| :--- | :--- | :--- | :--- |
| `FDE-4.1` | Logging, Tracing & RCA | Lacak akar masalah lewat log terstruktur dan tulis laporan analisa 5-Whys. | Dokumen RCA berbasis bukti |
| `FDE-4.2` | Profiling & Resilience | Temukan bottleneck performa, kebocoran memori, lalu pasang batas timeout dan cache. | Aplikasi lebih cepat & stabil |
| `FDE-4.3` | Pre-QA Check & Build Packaging | Jalankan unit test, cek cepat lokal, dan tulis catatan rilis untuk QA. | Build siap uji + PR Notes |

> **Catatan Speaker:** Tekankan bahwa FDE tidak melempar kode mentah ke QA; setiap bug dicari akar masalahnya dan diuji dasar dulu.

### Fase 5: Client Deployment & Field Excellence (`FDE-P5`)

| Kode | Judul Modul | Inti Materi | Output Nyata |
| :--- | :--- | :--- | :--- |
| `FDE-5.1` | CI/CD & Zero-Downtime Rollout | Otomatiskan build dan rilis aman di staging, pilot, hingga produksi. | Pipeline CI/CD otomatis |
| `FDE-5.2` | Live Pilot Support & Rollback | Tangani insiden saat pilot dan eksekusi rollback cepat jika metrik jatuh. | Playbook hotfix & rollback |
| `FDE-5.3` | Technical Handover & Runbook | Tulis panduan operasional dan transfer pengetahuan ke tim internal klien. | Runbook operasional lengkap |

> **Catatan Speaker:** Di fase terakhir, FDE memastikan sistem hidup stabil di tempat klien dan bisa dilanjutkan tim klien tanpa ketergantungan.

---

## 4. Roadmap FDS (5 Fase, 15 Modul)

Jalur belajar **Forward Deployed Systems & Delivery (FDS)** dari menerjemahkan kebutuhan klien hingga mengawal serah terima UAT.

### Fase 1: Discovery & Business Translation (`FDS-P1`)

| Kode | Judul Modul | Inti Materi | Output Nyata |
| :--- | :--- | :--- | :--- |
| `FDS-1.1` | Pemetaan Masalah Bisnis | Gali tujuan bisnis di balik permintaan fitur agar solusi tepat sasaran. | Ringkasan masalah & tujuan |
| `FDS-1.2` | Interview & Scoping Jelas | Wawancara stakeholder dan kunci batas In-Scope serta Out-of-Scope secara tertulis. | Dokumen batas scope disepakati |
| `FDS-1.3` | Pisah Bug vs Missed Requirement | Bedakan error sistem, fitur baru, dan kebutuhan yang lupa ditulis. | Klasifikasi temuan tanpa debat |

> **Catatan Speaker:** Fase 1 adalah filter utama agar masalah klien yang masih kabur berubah jadi tujuan yang tajam sebelum menyentuh kode.

### Fase 2: Functional Design Spec & Modeling (`FDS-P2`)

| Kode | Judul Modul | Inti Materi | Output Nyata |
| :--- | :--- | :--- | :--- |
| `FDS-2.1` | Actors, RBAC & Business Rules | Tetapkan siapa boleh melakukan apa serta aturan bisnis di semua platform. | Matriks hak akses & aturan |
| `FDS-2.2` | End-to-End Flow & Mermaid | Gambar alur proses dan perubahan status lewat diagram visual yang ringkas. | Diagram alur & state Mermaid |
| `FDS-2.3` | Data Contract & Acceptance Criteria | Susun kontrak data, skenario error, dan kriteria lulus bernomor untuk QA. | Dokumen FDS siap uji (DoR) |

> **Catatan Speaker:** Jelaskan bahwa dokumen FDS yang baik membuat QA bisa langsung menulis skenario tes tanpa perlu menebak-nebak.

### Fase 3: Ticket Lifecycle & Anti-Duplicate (`FDS-P3`)

| Kode | Judul Modul | Inti Materi | Output Nyata |
| :--- | :--- | :--- | :--- |
| `FDS-3.1` | Tiket Standar Tool-Agnostic | Tulis judul dan isi tiket baku yang rapi di Plane, Jira, atau Taiga. | Tiket Bug/Task siap dikerjakan |
| `FDS-3.2` | Protokol Anti-Duplicate Search | Cari tiket lama di semua status board sebelum membuat laporan bug baru. | Backlog bersih tanpa tiket ganda |
| `FDS-3.3` | Board Hygiene & PM MCP | Jaga status board akurat dan otomatisasi pembaruan tiket via MCP tool. | Board proyek selalu mutakhir |

> **Catatan Speaker:** Soroti aturan **Anti-Duplicate**: sebelum bikin tiket bug baru, wajib cek semua kolom board agar developer tidak kerja dua kali.

### Fase 4: Re-Open Protocol & Defect Triage (`FDS-P4`)

| Kode | Judul Modul | Inti Materi | Output Nyata |
| :--- | :--- | :--- | :--- |
| `FDS-4.1` | Triage Severity & Audit Bukti | Cek kelengkapan bukti nyata (video, Jam.dev, versi build, dan data tes). | Laporan bug valid & bisa diulang |
| `FDS-4.2` | Protokol Re-Open Jaga Histori | Ubah status gagal uji ke `Re-Open` dan tambah komentar tanpa hapus histori lama. | Jejak audit tiket tetap utuh |
| `FDS-4.3` | Notifikasi Tim & Eskalasi | Kirim pesan `[Issues Re-Open]` berisi alasan spesifik dan mention tim terkait. | Notifikasi eskalasi cepat & jelas |

> **Catatan Speaker:** Di Fase 4, FDS menjaga disiplin: tiket gagal retest tidak dibuat baru, tapi di-**Re-Open** dengan bukti aktual vs ekspektasi.

### Fase 5: Client Delivery, UAT & Stakeholder (`FDS-P5`)

| Kode | Judul Modul | Inti Materi | Output Nyata |
| :--- | :--- | :--- | :--- |
| `FDS-5.1` | Pilot Test & UAT Readiness | Pandu demo berbasis nilai bisnis dan kawal pengujian langsung bersama klien. | Lembar hasil UAT terstruktur |
| `FDS-5.2` | Change Request & Risk Register | Nilai dampak perubahan ke jadwal dan sajikan opsi keputusan bagi stakeholder. | Log risiko & keputusan CR |
| `FDS-5.3` | Release Gate & Handover | Pastikan ada QA Sign-Off sebelum rilis, lalu serahkan release notes ke klien. | Rilis resmi & catatan rilis |

> **Catatan Speaker:** Fase 5 menutup lingkaran: memastikan klien puas, risiko terkendali, dan tidak ada rilis yang melompati persetujuan QA.

---

## 5. Cara Kerja Triad di Dunia Nyata (3 Skenario Demo Audiens)

Gunakan tiga cerita singkat ini saat audiens bertanya: *"Di lapangan sehari-hari, bagaimana mereka bekerja sama?"*

### Skenario 1: Fitur Baru dari Klien

1. **FDS:** Wawancara klien, tulis FDS singkat, gambar diagram alur, dan buat Task Ticket bernomor.
2. **QA:** Review FDS sebelum coding dimulai (Shift-Left) dan siapkan skenario pengujian.
3. **FDE:** Bangun fitur sesuai FDS, cek lokal, lalu pindahkan tiket ke `Ready to Test`.
4. **QA:** Uji fitur secara independen lalu terbitkan status `QA Passed`.
5. **FDS:** Demo fitur ke klien dan kawal rilis bersama FDE.

### Skenario 2: Bug Ditemukan saat Pilot / UAT (Anti-Duplicate & Re-Open)

1. **QA:** Verifikasi bug dengan bukti nyata (video/Jam.dev, versi build, dan langkah reproduksi).
2. **FDS:** Cari tiket lama di semua status board agar tidak membuat tiket duplikat.
3. **FDS:** Jika tiket lama sudah `Done`/`Ready to Test`, ubah ke `Re-Open`, tambah komentar baru, dan kirim notif `[Issues Re-Open]`.
4. **FDE:** Investigasi akar masalah (RCA), perbaiki kode, tambah unit test, dan kirim build baru.
5. **QA:** Uji ulang pada build terbaru hingga benar-benar lolos dan bebas regresi.

### Skenario 3: Integrasi API / Bot / MCP

1. **FDS:** Kunci kontrak data, alur notifikasi, dan skenario gagal (timeout/offline) bersama klien.
2. **FDE:** Bangun integrasi API/Webhook/MCP dengan keamanan signature dan pencegah duplikasi data.
3. **QA:** Uji skenario normal, payload ganda, signature palsu, dan simulasi server down.
4. **FDE:** Siapkan pipeline rilis, monitoring, dan langkah rollback cepat.
5. **FDS:** Serahkan runbook operasional dan jadwal go-live ke tim klien.

> **Catatan Speaker:** Cukup pilih 1 dari 3 skenario di atas yang paling dekat dengan latar belakang audiens Anda saat sesi tanya jawab.

---

## 6. Target 30-60-90 Hari

Gunakan tabel ini untuk menyimpulkan target kemampuan di akhir sesi.

| Periode | Target FDE (Builder) | Target FDS (Arsitek & Delivery) |
| :--- | :--- | :--- |
| **30 Hari (Fondasi)** | Environment lokal siap `<10 menit`, Git bersih, dan bisa memecah FDS tanpa asumsi. | Menulis 1 FDS lengkap lolos review QA, tiket standar, dan selalu cek Anti-Duplicate. |
| **60 Hari (Eksekusi)** | Membangun 1 integrasi API/Webhook/MCP tahan error plus RCA dan unit test. | Konsisten pisah Bug vs Missed Requirement serta eksekusi protokol `Re-Open` rapi. |
| **90 Hari (Mandiri)** | Memimpin rilis CI/CD dengan prosedur rollback teruji dan runbook serah terima. | Mengawal Pilot/UAT klien, Change Request, dan rilis resmi hingga QA Sign-Off. |

> **Catatan Speaker:** Tutup presentasi dengan pesan ini: *"Dalam 90 hari, FDS, FDE, dan QA bukan lagi tiga tim yang saling menunggu, melainkan satu mesin delivery yang cepat dan terukur."*
