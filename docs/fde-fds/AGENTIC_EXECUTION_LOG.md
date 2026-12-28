# Agentic Execution Log — FDS + FDE Triad Walkthrough

Dokumen ini mencatat secara transparan **apa saja yang dilakukan oleh agen FDS (`fds-agent`) dan FDE (`fde-agent`)** saat membangun `D:\Portofolio\FDE-FDS-Roadmap`, agar Anda dapat mengevaluasi alur kerja agentic tersebut dan mengoreksi bagian yang dirasa kurang tepat atau kurang lengkap.

---

## 1. Persiapan Skill

- **Skill yang sudah terpasang:** `fde-agent`, `fds-agent`, `fde-fds-qa-orchestrator`, `ui-ux-pro-max`, `antislop`.
- **Skill tambahan yang di-install global (`npx skills add ... -g -y`):**
  1. `design-doc-mermaid` (`spillwavesolutions/design-doc-mermaid@design-doc-mermaid`) — digunakan oleh `fds-agent` untuk menghasilkan diagram Mermaid kontras tinggi pada dokumen FDS dan panduan roadmap.
  2. `improve-animations` (`emilkowalski/skills@improve-animations`) — tersedia untuk audit & peningkatan micro-interaction UI.

---

## 2. Tahap 1 — Eksekusi Agen FDS Specialist (`fds-agent`)

**Peran:** Menerjemahkan kebutuhan mentah menjadi spesifikasi sistem (FDS), Task Ticket terstandar (tool-agnostic), kontrak skema data, dan panduan kurikulum Markdown.

**Yang Dikerjakan FDS:**
1. Membaca `fds-agent/SKILL.md`, `references/ticket-templates.md`, dan `design-doc-mermaid/SKILL.md`.
2. Membuat [docs/01_FDS_SPEC_AND_TICKET.md](file:///D:/Portofolio/FDE-FDS-Roadmap/docs/01_FDS_SPEC_AND_TICKET.md):
   - Menyusun Task Ticket dengan format standar: `[Web App][FDE-FDS-Roadmap] Implementasi Platform Roadmap Interaktif & Panduan Kurikulum FDE dan FDS` (`Detail Kebutuhan`, `Scope Pekerjaan`, 7 `Expected Result` terukur).
   - Mendefinisikan arsitektur 3 mode (`FDE Track`, `FDS Track`, `Triad Playbook`), kontrak data `js/data/curriculum.js`, serta kontrak persistensi `localStorage` (`fde_fds_roadmap_progress_v1`, `schemaVersion: 1`).
   - Membuat 3 diagram Mermaid (Kolaborasi Triad, State Machine Tiket & Anti-Duplicate, dan Peta Progresi FDE vs FDS).
3. Membuat [ROADMAP_FDE_FDS.md](file:///D:/Portofolio/FDE-FDS-Roadmap/ROADMAP_FDE_FDS.md):
   - Panduan lengkap bahasa Indonesia: perbandingan FDE vs FDS vs QA, 5 Fase / 15 Modul FDE, 5 Fase / 15 Modul FDS, template praktis FDS (Bug, Task, Re-Open), 6 Playbook Triad, dan Checklist Evaluasi 30-60-90 Hari.
4. Menyerahkan **Outbound Handoff Contract** resmi ke `fde-agent`.

**Guardrail yang Dipatuhi FDS:**
- **TIDAK menulis satu baris pun kode HTML/CSS/JS** (detail implementasi didelegasikan sepenuhnya ke `fde-agent`).
- **TIDAK mengklaim QA Passed** dan menggunakan istilah tiket tool-agnostic (Plane/Jira/Taiga/Linear/Trello).

---

## 3. Tahap 2 — Eksekusi Agen FDE Engineer (`fde-agent`)

**Peran:** Menerima kontrak FDS, mengeksekusi implementasi teknis secara mandiri, menjalankan developer sanity check, lalu membuat kontrak handoff ke QA independen.

**Yang Dikerjakan FDE:**
1. Membaca `fde-agent/SKILL.md`, `docs/01_FDS_SPEC_AND_TICKET.md`, dan `ROADMAP_FDE_FDS.md`.
2. Menjalankan generator design system `ui-ux-pro-max` (`search.py --design-system --tokens css`) untuk merumuskan profil visual technical academy.
3. Membangun aplikasi web interaktif offline-ready (zero-bundler, jalan via `file://` maupun HTTP):
   - [index.html](file:///D:/Portofolio/FDE-FDS-Roadmap/index.html)
   - [css/tokens.css](file:///D:/Portofolio/FDE-FDS-Roadmap/css/tokens.css), [css/layout.css](file:///D:/Portofolio/FDE-FDS-Roadmap/css/layout.css), [css/components.css](file:///D:/Portofolio/FDE-FDS-Roadmap/css/components.css)
   - [js/data/curriculum.js](file:///D:/Portofolio/FDE-FDS-Roadmap/js/data/curriculum.js) (15 modul FDE, 15 modul FDS, 6 Triad workflow, 3 template FDS, evaluasi 30-60-90 hari, dan data Agent Trace)
   - [js/app.js](file:///D:/Portofolio/FDE-FDS-Roadmap/js/app.js) (router hash `#/fde`, `#/fds`, `#/triad`, `#/module/<id>` halaman detail khusus bukan modal berat, `#/roadmap-30-60-90`, `#/agent-trace`, filter komposabel, `Ctrl+K`, checklist + `localStorage` fallback, Export/Import JSON tervalidasi, Reset dengan konfirmasi, Light/Dark theme).
4. Menjalankan developer sanity checks:
   - `node --check js/data/curriculum.js` & `node --check js/app.js` → **PASS**.
   - Verifikasi integritas data kurikulum (30 ID unik, 0 duplikat, 0 em-dash) → **PASS**.
5. Menulis [docs/02_FDE_HANDOFF_TO_QA.md](file:///D:/Portofolio/FDE-FDS-Roadmap/docs/02_FDE_HANDOFF_TO_QA.md) berisi daftar perubahan, fokus verifikasi, risiko regresi, dan sample payload JSON valid/korup untuk QA.

**Guardrail yang Dipatuhi FDE:**
- **TIDAK self-certify `QA Passed`:** status dihentikan di **`Ready to Test`** menunggu verifikasi independen QA.
- **TIDAK mengubah business scope secara diam-diam:** seluruh struktur data mengikuti kontrak Section 2.5 FDS.
- Menggunakan **dedicated detail page** (`#/module/<id>`) alih-alih modal berat.

---

## 4. Tahap 3 — Audit `antislop` Mode 2 (AFTER)

- Karena Anda memilih **Mode 2 (AFTER)**, seluruh file UI diaudit setelah selesai tanpa diubah terlebih dahulu.
- Hasil audit bernomor tersimpan di [anti-slop/audit-001-2026-12-28.md](file:///D:/Portofolio/FDE-FDS-Roadmap/anti-slop/audit-001-2026-12-28.md) (7 temuan: 3 HIGH, 2 MEDIUM, 2 LOW).

---

## 5. Area yang Bisa Anda Koreksi / Evaluasi

1. **Isi Kurikulum FDE & FDS (`ROADMAP_FDE_FDS.md`):** Apakah ada topik spesifik kantor/proyek Anda (mis. stack tertentu, MCP tertentu, atau SOP PM tool tertentu) yang ingin ditambahkan atau diubah?
2. **Perilaku Agentic FDS & FDE:** Apakah alur pemisahan peran (FDS tulis spec + kontrak → FDE implementasi + sanity check → berhenti di `Ready to Test`) sudah sesuai ekspektasi Anda, atau ingin lanjut menjalankan **QA Agent independen** (`qa-agent-manual`) untuk tahap verifikasi?
3. **Temuan Audit `antislop` (#1–#7):** Nomor mana saja dari `audit-001-2026-12-28.md` yang ingin Anda perbaiki?
