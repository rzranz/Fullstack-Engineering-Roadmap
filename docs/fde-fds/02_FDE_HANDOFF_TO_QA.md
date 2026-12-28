# FDE Engineering Handoff to QA (`khusus pengecekan`)
## Platform Roadmap Interaktif & Panduan Kurikulum FDE dan FDS

| Atribut Handoff | Detail |
| :--- | :--- |
| **Referensi FDS / Tiket** | `FDS-ROADMAP-001` (`docs/01_FDS_SPEC_AND_TICKET.md`) |
| **Author (Engineering)** | `fde-agent` (Forward Deployed Engineer) |
| **Target Verifikasi** | QA Agents (`qa-agent-manual`, `qa-agent-automation`) |
| **Status Build** | **Ready to Test (NOT QA Passed)** |
| **Tanggal Handoff** | `2026-12-28` |

> **Separation of Duties Notice:** Dokumen ini adalah hasil *developer sanity check* dari `fde-agent`. Status saat ini adalah **Ready to Test (NOT QA Passed)**. Verifikasi fungsional, responsivitas, aksesibilitas, dan keputusan `QA Passed` / `Re-Open` sepenuhnya menjadi kewenangan independen tim QA.

---

## 1. Target Environment & Build

- **Target Workspace:** `D:\Portofolio\FDE-FDS-Roadmap`
- **Build Type:** Static Client-Side Web App (Offline-ready, zero bundler, zero third-party runtime dependencies)
- **Cara Menjalankan untuk Pengujian QA:**
  1. **Direct File (`file://`):** Buka `D:\Portofolio\FDE-FDS-Roadmap\index.html` langsung di Chrome / Edge / Firefox.
  2. **Local HTTP Server (opsional untuk Playwright/DevTools):** Jalankan `npx serve "D:\Portofolio\FDE-FDS-Roadmap"` atau `python -m http.server 8080` di direktori proyek, lalu akses `http://localhost:8080`.
- **Browser Target:** Chromium / Edge / Firefox terbaru pada viewport Desktop (`>=1280px`), Tablet (`768px`), dan Mobile (`375px`).

---

## 2. Summary of Changes

Seluruh implementasi dibangun dari awal sesuai kontrak data Bagian 2.5 dan 7 Expected Result pada `docs/01_FDS_SPEC_AND_TICKET.md`:

| File | Ringkasan Implementasi |
| :--- | :--- |
| `index.html` | Shell semantik HTML5 (`<html lang="id">`, `<header>`, `<nav>`, `<main>`, `<footer>`, skip-link, mobile navigation drawer, lightweight confirmation dialog untuk Reset Progress, input file tersembunyi untuk Import JSON, dan live toast region). |
| `css/tokens.css` | Design tokens berbasis profil technical academy (`ui-ux-pro-max`), mendukung Light & Dark themes dengan kontras warna WCAG AA, serta dukungan `prefers-reduced-motion: reduce`. |
| `css/layout.css` | Reset, tipografi, baseline affordance (`cursor: pointer` / `not-allowed`, `:focus-visible`), sticky header, mobile drawer, dan breakpoint responsif hingga `375px`. |
| `css/components.css` | Komponen UI (hero + progress bars, filter toolbar dengan custom select, phase sections, module cards, dedicated module detail page, Triad Playbook cards & tables, 30-60-90 evaluation cards, Agent Trace cards, empty/error states, confirmation dialog, dan toast). |
| `js/data/curriculum.js` | Data kurikulum terstruktur mengikuti kontrak `CURRICULUM_DATA` (kompatibel browser via `window.CURRICULUM_DATA` dan Node via `module.exports`): 5 Fase / 15 Modul FDE (`FDE-1.1`..`FDE-5.3`), 5 Fase / 15 Modul FDS (`FDS-1.1`..`FDS-5.3`), 6 Triad Playbook (`TRIAD-01`..`TRIAD-06`), 3 template praktis FDS, rencana evaluasi 30-60-90 hari, dan data Agent Trace. |
| `js/app.js` | Hash router (`#/`, `#/fde`, `#/fds`, `#/triad`, `#/module/<id>`, `#/roadmap-30-60-90`, `#/agent-trace`, plus 404 fallback), filter komposabel (keyword, fase, difficulty, status), persistensi `localStorage` (`fde_fds_roadmap_progress_v1`, `schemaVersion: 1`) dengan fallback aman, Export/Import JSON tervalidasi, Reset terkonfirmasi, Theme toggle (`fde_fds_roadmap_theme_v1`), mobile drawer, dan shortcut keyboard (`Escape`, `Ctrl+K`). |

---

## 3. Verification Focus & Regression Risk

### Area Verifikasi Utama (Mapping 7 Expected Result FDS)
1. **Navigasi Mode & Routing:** Perpindahan antar `#/fde`, `#/fds`, `#/triad`, `#/module/<id>`, `#/roadmap-30-60-90`, `#/agent-trace`, serta rute tidak dikenal (`#/unknown-route`) tanpa reload dan tanpa console error.
2. **Integritas Data Kurikulum:**
   - `FDE Track`: tepat 5 Fase dan 15 Modul (`FDE-1.1` s.d. `FDE-5.3`).
   - `FDS Track`: tepat 5 Fase dan 15 Modul (`FDS-1.1` s.d. `FDS-5.3`).
   - `Triad Playbook`: tepat 6 Workflow (`TRIAD-01` s.d. `TRIAD-06`) lengkap dengan pemicu, langkah per aktor, artefak, dan guardrails.
3. **Composable Search & Filter:** Kombinasi keyword (case-insensitive) + Fase + Difficulty + Status bekerja dengan logika AND, memperbarui hitungan modul secara instan, menjaga fokus input saat mengetik, dan menampilkan empty state + tombol Reset Filter saat hasil 0.
4. **Halaman Detail Modul & Sinkronisasi Progres:**
   - Klik judul atau `Buka Detail` membuka `#/module/<id>` (bukan modal berat) dengan breadcrumbs, tombol kembali, dan navigasi Sebelumnya/Berikutnya.
   - Centang seluruh item checklist otomatis memperbarui status ke `completed`; mengubah status manual via dropdown atau tombol cepat sinkron dengan persentase progres fase, track, dan global serta bertahan setelah refresh.
5. **Persistensi, Export/Import & Reset:**
   - Export menghasilkan JSON valid sesuai skema `schemaVersion: 1`.
   - Import memulihkan state valid, mengabaikan ID modul tidak dikenal secara aman, dan menolak payload korup/skema salah tanpa merusak progres existing.
   - Reset hanya menghapus progres setelah konfirmasi di dialog (Batal / `Escape` / klik backdrop membatalkan reset).
6. **Tema, Responsivitas & Aksesibilitas:**
   - Toggle Light/Dark bekerja di seluruh halaman dan persisten setelah refresh.
   - Tidak ada horizontal overflow pada viewport `375px`, `768px`, dan `1280px`.
   - Navigasi keyboard (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, `Ctrl+K`) dan focus ring terlihat jelas.

### Potensi Risiko Regresi
- Pengetikan cepat di kolom search pada `#/fde` atau `#/fds` (memastikan input tidak kehilangan fokus saat daftar modul di-render ulang).
- Akses langsung via `file://` di browser dengan kebijakan storage ketat atau `localStorage` berisi string korup.
- Navigasi mobile drawer pada layar sempit `375px` saat dialog Reset atau Import dipicu dari footer drawer.

---

## 4. Test Data / Preconditions

### A. Payload JSON Valid untuk Import (Termasuk Unknown Module ID untuk Uji Graceful Ignore)
Simpan sebagai `valid-import.json`:
```json
{
  "schemaVersion": 1,
  "updatedAt": "2026-12-28T05:00:00.000Z",
  "activeMode": "fde",
  "modules": {
    "fde-1-1": {
      "status": "completed",
      "checkedItems": [0, 1, 2]
    },
    "fds-2-2": {
      "status": "in_progress",
      "checkedItems": [0]
    },
    "unknown-module-999": {
      "status": "completed",
      "checkedItems": [0]
    }
  },
  "evalChecked": ["eval-30-1", "eval-30-3"]
}
```
**Ekspektasi:** `fde-1-1` dan `fds-2-2` terpulihkan, `unknown-module-999` diabaikan aman dengan pesan toast jumlah ID yang diabaikan, dan progres bar langsung terbarui.

### B. Payload JSON Skema Tidak Valid (Salah `schemaVersion` / Tanpa `modules`)
Simpan sebagai `invalid-schema.json`:
```json
{
  "schemaVersion": 99,
  "modules": []
}
```
**Ekspektasi:** Import ditolak dengan toast error jelas; progres existing sebelum import tidak berubah.

### C. Payload JSON Korup (Syntax Error)
Simpan sebagai `corrupt.json`:
```text
{ "schemaVersion": 1, "modules": { BROKEN_JSON
```
**Ekspektasi:** Import ditolak dengan toast error bahwa file bukan JSON valid; progres existing tetap utuh.

### D. Simulasi Corrupt `localStorage` via DevTools Console
```js
localStorage.setItem("fde_fds_roadmap_progress_v1", "{corrupt_json");
location.reload();
```
**Ekspektasi:** Aplikasi tidak crash, menampilkan banner peringatan non-blocking di bagian atas, dan memuat state awal secara aman.

---

## 5. Developer Sanity Check Results

Pemeriksaan lokal yang dijalankan oleh `fde-agent` sebelum handoff:

| Pemeriksaan | Perintah / Metode | Hasil |
| :--- | :--- | :--- |
| Design System Grounding | `python search.py "developer engineering curriculum roadmap technical academy" --design-system --tokens css -p "FDE-FDS Roadmap"` | **PASS** (token warna & tipografi dihasilkan dan dipetakan ke `css/tokens.css` dengan kontras WCAG AA Light/Dark) |
| JS Syntax Check (`curriculum.js`) | `node --check "D:\Portofolio\FDE-FDS-Roadmap\js\data\curriculum.js"` | **PASS** (exit code 0) |
| JS Syntax Check (`app.js`) | `node --check "D:\Portofolio\FDE-FDS-Roadmap\js\app.js"` | **PASS** (exit code 0) |
| Curriculum Data Integrity | Node verification script terhadap `CURRICULUM_DATA` | **PASS**: `fdePhases=5`, `fdeModules=15`, `fdsPhases=5`, `fdsModules=15`, `triadWorkflows=6`, `totalIds=30`, `uniqueIds=30`, `duplicateIds=0`, `evalKeys=["days30","days60","days90"]`, `storageKey="fde_fds_roadmap_progress_v1"` |
| Copywriting Hygiene Check | Pemeriksaan karakter em-dash (`\u2014`) pada `index.html`, `js/data/curriculum.js`, `js/app.js` | **PASS**: 0 kemunculan |

**Status Akhir FDE:** **Ready to Test — NOT QA Passed**. Menunggu verifikasi independen dari tim QA.
