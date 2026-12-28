# Functional Design Specification (FDS) & Standardized Task Ticket
## Platform Roadmap Interaktif & Panduan Kurikulum FDE dan FDS

| Atribut Dokumen | Detail |
| :--- | :--- |
| **ID Dokumen** | `FDS-ROADMAP-001` |
| **Versi** | `1.0.0` |
| **Status** | `Ready for Dev (DoR Passed)` |
| **Author** | `fds-agent` (Forward Deployed Systems & Delivery) |
| **Target Implementasi** | `fde-agent` (Forward Deployed Engineer) |
| **Target Verifikasi** | QA Agents (`qa-agent-manual`, `qa-agent-automation`) |
| **Referensi Kurikulum** | `ROADMAP_FDE_FDS.md` |

---

## Bagian 1: Standardized Task Ticket (Tool-Agnostic)

### Judul Tiket
`[Web App][FDE-FDS-Roadmap] Implementasi Platform Roadmap Interaktif & Panduan Kurikulum FDE dan FDS`

### Body Tiket

Kebutuhan pengembangan talenta teknik dan delivery menuntut panduan belajar yang terstruktur untuk peran **Forward Deployed Engineer (FDE)** dan **Forward Deployed Systems & Delivery (FDS)**, beserta batas kolaborasi yang tegas dengan **Quality Assurance (QA)** dalam pola kerja Triad. Diperlukan sebuah aplikasi web interaktif (*client-side*, tanpa ketergantungan backend wajib) yang memvisualisasikan kurikulum 5 fase untuk masing-masing jalur (total 30 modul), menyediakan 6 playbook kolaborasi Triad, serta memungkinkan pengguna melacak progres belajar secara persisten di browser.

**Detail Kebutuhan**

* **Target Aplikasi:** Web App `FDE-FDS-Roadmap` (Desktop & Mobile Responsive)
* **Pemicu / Kondisi:** Pengguna mengakses platform untuk mempelajari jalur FDE, jalur FDS, atau Playbook Triad, mencari/memfilter modul, menandai progres belajar (checklist/status modul), serta mengekspor atau mereset progres lokal.
* **Aset / Referensi:**
  * Dokumen FDS ini (`docs/01_FDS_SPEC_AND_TICKET.md`) — kontrak arsitektur, mode, diagram alur, dan skema data `js/data/curriculum.js`.
  * Panduan kurikulum lengkap (`ROADMAP_FDE_FDS.md`) — sumber konten resmi 15 modul FDE, 15 modul FDS, 6 Triad Playbook, dan evaluasi 30-60-90 hari.

**Scope Pekerjaan**

1. Implementasi struktur data kurikulum pada `js/data/curriculum.js` sesuai **Data Schema Contract** pada Bagian 2.5 dokumen ini (mencakup 5 Fase / 15 Modul FDE, 5 Fase / 15 Modul FDS, 6 Triad Playbook, serta daftar template standar FDS).
2. Implementasi navigasi 3 mode utama: **FDE Track**, **FDS Track**, dan **Triad Playbook**, lengkap dengan ringkasan progres keseluruhan dan per fase.
3. Implementasi fitur pencarian (*search*) dan penyaringan (*filter*) modul berdasarkan kata kunci (judul, kompetensi, tools), tingkat kesulitan (`Foundation`, `Intermediate`, `Advanced`), dan status penyelesaian (`All`, `Not Started`, `In Progress`, `Completed`).
4. Implementasi tampilan detail modul (panel/drawer/modal interaktif) yang menampilkan deskripsi, durasi estimasi, kompetensi inti, daftar tools, deliverables, proyek portofolio, indikator lulus (*exit criteria*), dan checklist interaktif per modul.
5. Implementasi persistensi progres di `localStorage` (dengan manajemen *namespace* versi skema), termasuk fitur **Export Progress (JSON)**, **Import Progress (JSON)** dengan validasi aman, dan **Reset Progress** dengan konfirmasi eksplisit.
6. Implementasi visualisasi **Triad Playbook** (6 alur kerja end-to-end FDS + FDE + QA beserta batas tanggung jawab dan artefak handoff) serta penanganan responsivitas lintas ukuran layar (Desktop, Tablet, Mobile) dan aksesibilitas dasar (navigasi keyboard, kontras warna, label semantik).

**Expected Result**

1. Pengguna dapat berpindah antara 3 mode utama (`FDE Track`, `FDS Track`, `Triad Playbook`) tanpa reload halaman dan tanpa error pada console browser.
2. Mode `FDE Track` menampilkan tepat **5 Fase dan 15 Modul** (`FDE-1.1` s.d. `FDE-5.3`), dan mode `FDS Track` menampilkan tepat **5 Fase dan 15 Modul** (`FDS-1.1` s.d. `FDS-5.3`), dengan data yang bersumber sepenuhnya dari `js/data/curriculum.js`.
3. Mode `Triad Playbook` menampilkan tepat **6 alur kolaborasi end-to-end** (`TRIAD-01` s.d. `TRIAD-06`) lengkap dengan pemicu (*trigger*), langkah berurutan per aktor (`FDS`, `FDE`, `QA`), artefak handoff, dan aturan batas kewenangan (*boundaries*).
4. Pencarian dan filter modul memperbarui daftar modul secara akurat; ketika kombinasi filter tidak menghasilkan data, sistem menampilkan *empty state* yang informatif beserta aksi cepat untuk mereset filter.
5. Perubahan checklist atau status penyelesaian modul langsung memperbarui indikator persentase progres (global, per track, dan per fase) serta tetap tersimpan setelah halaman di-refresh (`localStorage`).
6. Fitur Export menghasilkan file JSON valid sesuai skema penyimpanan; fitur Import memulihkan state valid dan menolak payload korup/tidak valid dengan pesan error yang jelas tanpa merusak data existing; fitur Reset membersihkan progres hanya setelah konfirmasi pengguna.
7. Seluruh antarmuka dapat digunakan dengan baik pada viewport Desktop (`>=1280px`), Tablet (`768px`), dan Mobile (`375px`) tanpa horizontal overflow yang merusak tata letak, serta seluruh tombol/tab interaktif dapat diakses menggunakan keyboard (`Tab`, `Enter`, `Escape`).

---

## Bagian 2: Functional Design Specification (FDS)

### 2.1 Actors & Roles

| Actor / Role | Tujuan Utama di Platform | Hak Akses & Kapabilitas Fungsional | Batas Peran (Boundary) |
| :--- | :--- | :--- | :--- |
| **Learner / Engineer** | Mempelajari jalur karier FDE/FDS secara mandiri dan memantau kemajuan belajar 30-60-90 hari. | Menjelajahi 3 mode, mencari/memfilter modul, mencentang checklist modul, mengubah status modul, export/import/reset progres lokal. | Hanya memodifikasi state belajar di `localStorage` perangkat sendiri; tidak mengubah master kurikulum. |
| **FDS Practitioner** | Menggunakan kurikulum FDS, template tiket tool-agnostic, dan Triad Playbook sebagai acuan delivery & penyusunan spesifikasi. | Mengakses seluruh 15 modul FDS, merujuk pola Anti-Duplicate & Re-Open, meninjau kontrak handoff FDS → FDE dan FDS → QA. | Tidak melakukan verifikasi QA independen atau menandai tiket `QA Passed` sendiri. |
| **FDE Practitioner** | Merujuk kompetensi teknis lapangan, integrasi API/Webhook/MCP, forensik root-cause, dan kontrak handoff teknis. | Mengakses seluruh 15 modul FDE, melihat proyek portofolio dan indikator lulus fase, memverifikasi batas tanggung jawab saat menerima tiket FDS. | Tidak mengubah ruang lingkup bisnis (*scope*) secara sepihak tanpa sinkronisasi FDS; tidak men-certify rilis tanpa QA. |
| **QA Reviewer** | Memverifikasi bahwa implementasi platform memenuhi seluruh Acceptance Criteria pada FDS dan bebas regresi. | Menguji seluruh alur fungsional, edge case state `localStorage`, responsivitas, aksesibilitas, dan kesesuaian jumlah/isi data kurikulum. | Pemilik tunggal keputusan `QA Passed`, `Re-Open`, dan `Release Sign-Off`. |

---

### 2.2 System Architecture & Modes

Platform dibangun sebagai aplikasi web *single-page* berbasis data deklaratif (`js/data/curriculum.js`) dengan pemisahan tegas antara lapisan data kurikulum, state progres pengguna (`localStorage`), dan lapisan presentasi UI. Detail arsitektur teknis internal (CSS framework/vanilla, DOM rendering pattern, bundling) diserahkan sepenuhnya kepada `fde-agent`.

#### Mode 1: `FDE Track` (5 Phases, 15 Modules)

| Fase | Kode & Nama Fase | Modul (Kode & Judul) | Fokus Utama |
| :--- | :--- | :--- | :--- |
| **Fase 1** | `FDE-P1`: Field Engineering Foundations | `FDE-1.1` Mindset & Operating Model Forward Deployed Engineer<br>`FDE-1.2` Environment Mastery, Git Hygiene & Local Reproducibility<br>`FDE-1.3` Membaca FDS, Acceptance Criteria & Technical Scoping | Pondasi kerja lapangan, disiplin repo, dan menerjemahkan FDS menjadi rencana eksekusi teknis. |
| **Fase 2** | `FDE-P2`: Rapid Prototyping & Fullstack Craft | `FDE-2.1` Rapid Prototyping & Architecture Spike untuk Validasi Klien<br>`FDE-2.2` Frontend Craftsmanship, State Management & A11y Baseline<br>`FDE-2.3` Backend Services, Data Modeling & Defensive Error Handling | Kecepatan membangun prototipe hingga kode produksi yang terstruktur dan tahan gagal. |
| **Fase 3** | `FDE-P3`: API/Webhook/Bot & MCP Engineering | `FDE-3.1` REST/GraphQL Integration, Auth Flows & Idempotency<br>`FDE-3.2` Event-Driven Webhooks, Retry Queue & Signature Verification<br>`FDE-3.3` Bot Automation & MCP Server Engineering (PM/Chat/Client Tools) | Integrasi ekosistem klien: API pihak ketiga, webhook andal, bot, dan MCP server. |
| **Fase 4** | `FDE-P4`: Root-Cause Forensics & Production Readiness | `FDE-4.1` Structured Logging, Tracing & Root-Cause Analysis (RCA)<br>`FDE-4.2` Performance Profiling, Query Tuning & Resilience Guardrails<br>`FDE-4.3` Pre-QA Self-Check, Unit/Integration Test & Build Packaging | Kemampuan investigasi insiden mendalam dan menyiapkan build yang layak uji QA. |
| **Fase 5** | `FDE-P5`: Client Deployment & Field Excellence | `FDE-5.1` CI/CD Pipelines, Environment Parity & Zero-Downtime Rollout<br>`FDE-5.2` Live Pilot Support, Hotfix Triage & Rollback Playbook<br>`FDE-5.3` Technical Handover, Runbook & Client Engineering Enablement | Eksekusi rilis di lingkungan klien, dukungan pilot, dan serah terima operasional yang bersih. |

#### Mode 2: `FDS Track` (5 Phases, 15 Modules)

| Fase | Kode & Nama Fase | Modul (Kode & Judul) | Fokus Utama |
| :--- | :--- | :--- | :--- |
| **Fase 1** | `FDS-P1`: Discovery & Business Translation | `FDS-1.1` Peran FDS & Pemetaan Masalah Bisnis ke Kebutuhan Sistem<br>`FDS-1.2` Stakeholder Interview, Workshop & Scoping Tanpa Ambiguitas<br>`FDS-1.3` Memisahkan Defect, Enhancement & Missed Requirement | Mengubah permintaan mentah klien menjadi kebutuhan terstruktur tanpa bias solusi prematur. |
| **Fase 2** | `FDS-P2`: Functional Design Spec & System Modeling | `FDS-2.1` Menyusun FDS Lengkap: Actors, RBAC & Business Rules<br>`FDS-2.2` End-to-End Flow, State Machine & Diagram Mermaid Standar<br>`FDS-2.3` Data/API Contract, Edge Cases & Verifiable Acceptance Criteria | Merancang spesifikasi fungsional yang lolos Definition of Ready (DoR) sebelum masuk engineering. |
| **Fase 3** | `FDS-P3`: Tool-Agnostic Ticket Lifecycle & Anti-Duplicate Governance | `FDS-3.1` Penulisan Tiket Standar Tool-Agnostic (Bug & Task/Enhancement)<br>`FDS-3.2` Protokol Anti-Duplicate Search Lintas Semua Status Board<br>`FDS-3.3` Board Hygiene, Prioritization & Sinkronisasi PM MCP Tools | Tata kelola backlog bersih di Plane, Jira, Taiga, Linear, maupun Trello tanpa duplikasi tiket. |
| **Fase 4** | `FDS-P4`: Re-Open Protocol & Defect Triage | `FDS-4.1` Triage Temuan QA/Pilot: Severity, Priority & Evidence Audit<br>`FDS-4.2` Eksekusi Protokol Re-Open Tanpa Menimpa Histori Tiket<br>`FDS-4.3` Standar Notifikasi Tim (`[Issues Re-Open]`) & Eskalasi Terukur | Menangani regresi dan gagal retest QA secara disiplin, transparan, dan berbasis bukti. |
| **Fase 5** | `FDS-P5`: Client Delivery, UAT & Stakeholder Management | `FDS-5.1` Koordinasi Pilot Test, UAT Readiness & Demo Terstruktur<br>`FDS-5.2` Change Request Governance, Risk Register & Trade-off Matrix<br>`FDS-5.3` Release Coordination, Sign-Off Gate & Post-Launch Handover | Memastikan pengiriman nilai bisnis ke klien berjalan tertib tanpa melompati gerbang QA. |

#### Mode 3: `Triad Playbook` (6 End-to-End Collaboration Workflows)

| ID | Nama Workflow | Pemicu (Trigger) | Urutan Aktor & Artefak Utama |
| :--- | :--- | :--- | :--- |
| `TRIAD-01` | **Discovery to Ready-for-Dev (DoR Gate)** | Permintaan fitur baru atau perubahan proses dari klien/produk. | `FDS` (FDS + Task Ticket + AC) → `QA` (Shift-Left Testability Review) → `FDE` (Technical Feasibility Check) → Status `Ready for Dev`. |
| `TRIAD-02` | **Build to Independent QA Handoff** | Tiket `Ready for Dev` mulai dikerjakan oleh FDE. | `FDE` (Implementasi + Pre-QA Sanity + Build/PR Notes) → Status `Ready to Test` → `QA` (Eksekusi SIT/UAT & Automated Suite). |
| `TRIAD-03` | **Anti-Duplicate Defect Intake** | Laporan bug masuk dari Pilot Test, UAT, QA, atau pengguna. | `QA` (Verifikasi reproduksi + bukti) → `FDS` (Cek duplikat lintas semua status) → Append Comment / Re-Open / Tiket Bug Baru → `FDE` (Fix). |
| `TRIAD-04` | **QA Retest & Re-Open Escalation Loop** | Tiket berstatus `Dev Done` / `Ready to Test` diuji ulang oleh QA. | `QA` (Retest pada build terbaru) → Jika gagal: bukti baru ke `FDS` → `FDS` (Ubah state ke `Re-Open` + komentar baru + notif tim) → `FDE` (RCA & perbaikan). |
| `TRIAD-05` | **Missed Requirement vs Bug Separation** | Ditemukan perilaku sistem yang tidak sesuai ekspektasi klien namun tidak ada di FDS awal. | `QA` (Tandai sebagai potensi *Missed Requirement*) → `FDS` (Audit FDS & pisahkan menjadi Task/CR baru, bukan Bug) → `FDE` (Estimasi & implementasi di sprint/slot tepat). |
| `TRIAD-06` | **UAT & Production Release Sign-Off** | Seluruh tiket rilis telah selesai diimplementasikan dan lulus SIT. | `QA` (Eksekusi regresi & UAT sign-off) → `FDS` (Koordinasi jadwal rilis & komunikasi klien) → `FDE` (Deployment, monitoring & rollback readiness). |

---

### 2.3 Functional Behavior & Edge Cases

1. **Perhitungan Progres:**
   - Setiap modul memiliki status eksplisit: `not_started`, `in_progress`, atau `completed`, serta array `checkedItems[]` (indeks checklist modul).
   - Jika pengguna mencentang seluruh item checklist pada suatu modul, sistem dapat otomatis menyarankan atau menandai modul sebagai `completed` (atau pengguna dapat mengubah status modul langsung secara manual; keduanya harus sinkron dengan persentase progres).
   - Persentase progres fase = `(jumlah modul completed pada fase / total modul pada fase) * 100`.
   - Persentase progres track = `(jumlah modul completed pada track / 15) * 100`.
2. **Persistensi & Recovery `localStorage`:**
   - Menggunakan key ter-namespace: `fde_fds_roadmap_progress_v1`.
   - Jika `localStorage` korup (JSON invalid) atau tidak tersedia (mode private ketat), aplikasi tidak boleh crash; sistem melakukan fallback aman ke state default in-memory dan menampilkan pemberitahuan non-blocking.
3. **Import/Export Safety:**
   - Import JSON wajib memvalidasi keberadaan properti `schemaVersion` dan struktur `modules` sebelum menimpa state yang ada.
   - ID modul yang tidak dikenal saat import diabaikan secara aman (*graceful ignore*) tanpa menghentikan pemulihan ID modul yang valid.
4. **Filter & Search Determinism:**
   - Pencarian bersifat *case-insensitive* dan mencocokkan `code`, `title`, `summary`, `competencies`, dan `tools`.
   - Filter fase/kesulitan/status bersifat *composable* (AND logic) dan berlaku pada track yang sedang aktif (`FDE` atau `FDS`).

---

### 2.4 High-Contrast Mermaid Diagrams

#### Diagram 1: FDE + FDS + QA Triad Collaboration Flowchart

```mermaid
flowchart LR
    Client(["👤 Client / Stakeholder Need"]) --> FDS_Spec["📋 FDS: Discovery, FDS & Task Ticket"]
    FDS_Spec --> QA_ShiftLeft["🔍 QA: Shift-Left Testability Review"]
    QA_ShiftLeft -->|"Gap / Ambiguity"| FDS_Spec
    QA_ShiftLeft -->|"DoR Passed"| FDE_Build["⚙️ FDE: Implement, Integrate & Package Build"]
    FDE_Build -->|"Ready to Test"| QA_Verify{"🧪 QA: Independent Verification"}
    QA_Verify -->|"Pass"| Release(["🚀 FDS + FDE: Release & Handover"])
    QA_Verify -->|"Defect Found"| FDS_Triage["🛡️ FDS: Anti-Duplicate & Re-Open Protocol"]
    FDS_Triage -->|"Bug / Re-Open Ticket"| FDE_Build
    QA_Verify -->|"Scope Gap"| FDS_CR["📝 FDS: Log Missed Requirement / CR"]
    FDS_CR --> FDS_Spec

    classDef client fill:#E6E6FA,stroke:#333,stroke-width:2px,color:#1a1a2e
    classDef fds fill:#87CEEB,stroke:#333,stroke-width:2px,color:#002b5c
    classDef fde fill:#90EE90,stroke:#333,stroke-width:2px,color:#003d00
    classDef qa fill:#FFD700,stroke:#333,stroke-width:2px,color:#1a1a1a
    classDef release fill:#D8F3DC,stroke:#1B4332,stroke-width:2px,color:#081c15

    class Client client
    class FDS_Spec,FDS_Triage,FDS_CR fds
    class FDE_Build fde
    class QA_ShiftLeft,QA_Verify qa
    class Release release
```

#### Diagram 2: Ticket & Anti-Duplicate State Machine

```mermaid
flowchart TD
    Start(["📥 Temuan Masuk dari QA / Pilot / UAT"]) --> Classify{"Jenis Temuan?"}
    Classify -->|"Kebutuhan Baru / Tidak Ada di FDS"| MissedReq["📝 Buat Tiket Task / Missed Requirement"]
    Classify -->|"Perilaku Menyimpang dari FDS"| SearchAll["🔎 Cek Tiket Existing di SEMUA Status"]

    SearchAll --> MatchCheck{"Tiket Sama Ditemukan?"}
    MatchCheck -->|"Tidak / Beda App / Beda Root Cause"| NewBug["🐞 Buat Tiket Bug Baru"]
    MatchCheck -->|"Ya, di Todo / In Progress"| AppendComment["💬 Append Komentar & Bukti Baru"]
    MatchCheck -->|"Ya, di Dev Done / Ready to Test / Done"| ReOpen["🔄 Ubah State ke Re-Open + Komentar Baru"]

    ReOpen --> Notify["📢 Kirim Notifikasi Issues Re-Open"]
    Notify --> DevWork["⚙️ FDE: Perbaikan & Build Baru"]
    NewBug --> DevWork
    AppendComment --> DevWork

    DevWork --> ReadyTest["📦 Status: Ready to Test"]
    ReadyTest --> QARetest{"🧪 QA Retest Independen"}
    QARetest -->|"Gagal / Regresi"| ReOpen
    QARetest -->|"Lulus Semua AC"| Closed(["✅ Status: Done / Verified by QA"])

    classDef startend fill:#E6E6FA,stroke:#333,stroke-width:2px,color:#1a1a2e
    classDef decision fill:#FFD700,stroke:#333,stroke-width:2px,color:#1a1a1a
    classDef fdsAction fill:#87CEEB,stroke:#333,stroke-width:2px,color:#002b5c
    classDef reopenAction fill:#FFB6C1,stroke:#B22222,stroke-width:2px,color:#1a1a1a
    classDef fdeAction fill:#90EE90,stroke:#333,stroke-width:2px,color:#003d00
    classDef doneState fill:#D8F3DC,stroke:#1B4332,stroke-width:2px,color:#081c15

    class Start startend
    class Classify,MatchCheck,QARetest decision
    class MissedReq,SearchAll,NewBug,AppendComment,Notify fdsAction
    class ReOpen reopenAction
    class DevWork,ReadyTest fdeAction
    class Closed doneState
```

#### Diagram 3: FDE vs FDS Learning Progression Map

```mermaid
flowchart LR
    subgraph FDE_Path["⚙️ FDE Track - Technical Field Execution"]
        direction LR
        FDE1["Fase 1: Field Foundations"] --> FDE2["Fase 2: Rapid Prototyping"]
        FDE2 --> FDE3["Fase 3: API, Webhook & MCP"]
        FDE3 --> FDE4["Fase 4: Forensics & Readiness"]
        FDE4 --> FDE5["Fase 5: Client Deployment"]
    end

    subgraph FDS_Path["📋 FDS Track - Systems & Delivery Governance"]
        direction LR
        FDS1["Fase 1: Discovery & Scoping"] --> FDS2["Fase 2: FDS & Modeling"]
        FDS2 --> FDS3["Fase 3: Ticket & Anti-Duplicate"]
        FDS3 --> FDS4["Fase 4: Re-Open & Triage"]
        FDS4 --> FDS5["Fase 5: Delivery & UAT"]
    end

    FDE5 --> Triad["🤝 Triad Mastery: FDS + FDE + QA End-to-End"]
    FDS5 --> Triad

    classDef fdeNode fill:#90EE90,stroke:#2E7D32,stroke-width:2px,color:#003300
    classDef fdsNode fill:#87CEEB,stroke:#1565C0,stroke-width:2px,color:#002244
    classDef triadNode fill:#FFD700,stroke:#333,stroke-width:2px,color:#1a1a1a

    class FDE1,FDE2,FDE3,FDE4,FDE5 fdeNode
    class FDS1,FDS2,FDS3,FDS4,FDS5 fdsNode
    class Triad triadNode
```

---

### 2.5 Data Schema Contract (`js/data/curriculum.js`)

Kontrak berikut mendefinisikan struktur data yang wajib diekspor oleh `js/data/curriculum.js` (ES Module `export const CURRICULUM_DATA = { ... };` atau kompatibel dengan arsitektur JS pilihan FDE). `fde-agent` tidak perlu menebak nama field atau tipe data.

```js
/**
 * @typedef {'Foundation' | 'Intermediate' | 'Advanced'} DifficultyLevel
 * @typedef {'not_started' | 'in_progress' | 'completed'} ModuleStatus
 * @typedef {'FDS' | 'FDE' | 'QA'} TriadActor
 */

/**
 * Root contract exported by js/data/curriculum.js
 */
export const CURRICULUM_DATA = {
  meta: {
    version: "1.0.0",
    storageKey: "fde_fds_roadmap_progress_v1",
    title: "FDE & FDS Interactive Roadmap",
    subtitle: "Panduan Kurikulum Forward Deployed Engineer, Forward Deployed Systems & Triad Playbook",
    lastUpdated: "2026-12-28"
  },

  tracks: {
    fde: {
      id: "fde",
      label: "FDE Track",
      fullName: "Forward Deployed Engineer",
      tagline: "Rapid technical execution, integration craft, root-cause forensics & field deployment",
      accentToken: "fde",
      phases: [
        {
          id: "fde-p1",
          phaseNumber: 1,
          code: "FDE-P1",
          title: "Field Engineering Foundations",
          goal: "Membangun fondasi teknis, disiplin Git, dan kemampuan membaca FDS secara akurat.",
          exitIndicator: "Mampu setup environment lokal deterministik dan memecah FDS menjadi task teknis siap eksekusi.",
          modules: [
            {
              id: "fde-1-1",
              code: "FDE-1.1",
              title: "Mindset & Operating Model Forward Deployed Engineer",
              summary: "Memahami peran FDE di persimpangan rekayasa perangkat lunak dan implementasi langsung di klien.",
              durationHours: 4,
              difficulty: "Foundation",
              competencies: [
                "Membedakan FDE, Product Engineer, dan FDS",
                "Menyeimbangkan kecepatan lapangan dengan kualitas kode",
                "Mengelola batas kewenangan dalam Triad FDS + FDE + QA"
              ],
              tools: ["Git", "VS Code / IDE", "Terminal / CLI", "Markdown"],
              deliverables: [
                "Catatan Operating Model pribadi untuk proyek lapangan",
                "Pemetaan tanggung jawab FDE vs FDS vs QA pada studi kasus"
              ],
              checklist: [
                "Memahami 5 fase utama jalur FDE",
                "Membuat ringkasan batas kewenangan FDE vs QA",
                "Menyusun checklist readiness sebelum mulai coding"
              ],
              portfolioProject: "Field Readiness Starter Kit (repo template + PR checklist + env template)",
              exitCriteria: "Dapat menjelaskan kapan FDE harus eskalasi ke FDS dan kapan wajib menyerahkan build ke QA."
            }
            // ... total 3 modules per phase, 5 phases = 15 modules (fde-1-1 s.d. fde-5-3)
          ]
        }
      ]
    },

    fds: {
      id: "fds",
      label: "FDS Track",
      fullName: "Forward Deployed Systems & Delivery",
      tagline: "System design, FDS authoring, tool-agnostic ticket governance & client delivery",
      accentToken: "fds",
      phases: [
        {
          id: "fds-p1",
          phaseNumber: 1,
          code: "FDS-P1",
          title: "Discovery & Business Translation",
          goal: "Menerjemahkan kebutuhan mentah klien menjadi ruang lingkup sistem yang jernih dan terukur.",
          exitIndicator: "Mampu menyusun problem statement dan memisahkan defect vs enhancement tanpa ambiguitas.",
          modules: [
            {
              id: "fds-1-1",
              code: "FDS-1.1",
              title: "Peran FDS & Pemetaan Masalah Bisnis ke Kebutuhan Sistem",
              summary: "Memahami mandat FDS sebagai jembatan antara kebutuhan bisnis klien, desain sistem, dan eksekusi teknis.",
              durationHours: 4,
              difficulty: "Foundation",
              competencies: [
                "Menggali akar masalah bisnis sebelum menentukan solusi teknis",
                "Memetakan aktor, alur bisnis, dan dampak operasional",
                "Menjaga wording dokumen tetap tool-agnostic"
              ],
              tools: ["Markdown", "Mermaid", "PM Board (Plane/Jira/Taiga/Linear)", "Spreadsheet"],
              deliverables: [
                "Dokumen Problem Framing 1 halaman dari studi kasus klien",
                "Daftar aktor & tujuan bisnis terverifikasi"
              ],
              checklist: [
                "Memahami perbedaan FDS vs FDE vs QA",
                "Membuat problem statement tanpa bias implementasi",
                "Mengidentifikasi minimal 3 risiko ambiguitas kebutuhan"
              ],
              portfolioProject: "Client Discovery Brief & System Scope Canvas",
              exitCriteria: "Kebutuhan klien terpetakan menjadi daftar requirement terukur yang siap masuk tahap FDS."
            }
            // ... total 3 modules per phase, 5 phases = 15 modules (fds-1-1 s.d. fds-5-3)
          ]
        }
      ]
    }
  },

  triadPlaybook: [
    {
      id: "triad-01",
      code: "TRIAD-01",
      title: "Discovery to Ready-for-Dev (DoR Gate)",
      trigger: "Permintaan fitur baru, perubahan alur bisnis, atau kebutuhan pilot klien.",
      goal: "Memastikan spesifikasi jernih, dapat diuji, dan layak secara teknis sebelum kode ditulis.",
      steps: [
        {
          order: 1,
          actor: "FDS",
          action: "Menyusun FDS, diagram alur, dan Task Ticket dengan Expected Result bernomor.",
          artifact: "FDS Document + Standardized Task Ticket"
        },
        {
          order: 2,
          actor: "QA",
          action: "Melakukan Shift-Left Testability Review untuk mendeteksi edge case dan celah AC.",
          artifact: "Testability Review Notes & Draft Test Scenarios"
        },
        {
          order: 3,
          actor: "FDE",
          action: "Meninjau kelayakan teknis, kontrak data, dan memecah implementasi.",
          artifact: "Technical Implementation Plan"
        }
      ],
      boundaries: [
        "FDS tidak mendikte struktur kode internal FDE.",
        "FDE tidak mulai coding sebelum Acceptance Criteria disepakati.",
        "QA berhak menahan DoR jika Expected Result tidak terukur."
      ]
    }
    // ... total 6 workflows (triad-01 s.d. triad-06)
  ],

  evaluationPlan: {
    days30: { title: "30 Hari — Fondasi & Tata Kelola Dasar", fdeFocus: "...", fdsFocus: "...", triadFocus: "..." },
    days60: { title: "60 Hari — Eksekusi Terintegrasi & Triage", fdeFocus: "...", fdsFocus: "...", triadFocus: "..." },
    days90: { title: "90 Hari — Kemandirian Lapangan & Delivery Penuh", fdeFocus: "...", fdsFocus: "...", triadFocus: "..." }
  }
};
```

#### LocalStorage Progress Schema (`fde_fds_roadmap_progress_v1`)

```json
{
  "schemaVersion": 1,
  "updatedAt": "2026-12-28T04:00:00.000Z",
  "activeMode": "fde",
  "modules": {
    "fde-1-1": {
      "status": "in_progress",
      "checkedItems": [0, 1]
    },
    "fds-1-1": {
      "status": "completed",
      "checkedItems": [0, 1, 2]
    }
  }
}
```

---

### 2.6 Explicit FDS Guardrails (Separation of Duties)

| Dimensi | Yang Menjadi Hak & Kewajiban FDS | Yang DILARANG Dilakukan FDS |
| :--- | :--- | :--- |
| **Spesifikasi & Desain** | Menentukan *what* dan *why* (aktor, alur, state machine, kontrak data, Acceptance Criteria bernomor). | Mendikte detail internal implementasi (struktur fungsi JS, nama class CSS, optimasi low-level) yang menjadi ranah `fde-agent`. |
| **Verifikasi Kualitas** | Menyiapkan FDS, AC, dan ID tiket agar QA dapat melakukan Shift-Left review, SIT/UAT, dan retest. | Menandai tiket sebagai `QA Passed`, `Verified`, atau menyetujui rilis tanpa konfirmasi independen dari QA. |
| **Pelaporan Defect** | Menjalankan cek Anti-Duplicate lintas semua status, memisahkan Bug vs Missed Requirement, dan mengelola protokol `Re-Open`. | Mengarang bukti runtime (*evidence*), menimpa deskripsi tiket lama saat Re-Open, atau mencatat permintaan baru klien sebagai Bug. |
| **Tooling PM** | Menjaga template tiket dan SOP tetap **tool-agnostic** (kompatibel dengan Plane, Jira, Taiga, Linear, Trello). | Mengunci dokumen spesifikasi standar ke satu nama tool PM tertentu kecuali diminta eksplisit oleh klien. |

---

## Bagian 3: Outbound Handoff Contract

* **Ke `fde-agent`:** Dokumen `docs/01_FDS_SPEC_AND_TICKET.md` (Task Ticket + FDS + Data Schema Contract) dan `ROADMAP_FDE_FDS.md` (sumber konten lengkap 30 modul & 6 Triad Playbook) siap digunakan untuk implementasi web app.
* **Ke QA (`qa-agent-manual` / `qa-agent-automation`):** 7 Acceptance Criteria pada Bagian 1 (*Expected Result*) dan kontrak perilaku Bagian 2.3 menjadi acuan pengujian fungsional, validasi data, persistensi `localStorage`, responsivitas, dan aksesibilitas setelah `fde-agent` menyerahkan build `Ready to Test`.
