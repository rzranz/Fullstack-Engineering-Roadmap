# [Web App][Engineering Academy] Perombakan Layout Learning Path, 2-Column Module Reader & Zero-Shift Mode Presentasi

Perubahan ini merupakan *Change Request (CR)* berbasis umpan balik pengguna nyata terhadap antarmuka **Engineering Academy (Fullstack Engineering Roadmap)** yang sebelumnya mengalami kepadatan pada header (*overcrowded header*), kebocoran sidebar pada tampilan yang tidak semestinya (*leaked sidebar*), hero multi-baris yang berantakan (*messy multi-row hero*), margin konten yang terlalu lebar/tidak proporsional (*wide margins*), serta bug keluar otomatis dari mode layar penuh (*fullscreen exit bug*) saat berpindah slide presentasi. Tujuan perombakan ini adalah menghadirkan pengalaman belajar dan presentasi yang tenang, terstruktur, lulus *3-Second Clarity Test*, serta konsisten di mode Light & Dark maupun perangkat desktop dan mobile.

---

**Detail Kebutuhan**

* **Target Aplikasi:** Web App — Engineering Academy (`Fullstack-Engineering-Roadmap`) pada modul Header Navigation, Learning Path Overview (Hero, Progress, Filter & Card Grid), Module Reader, dan Presentation Mode.
* **Pemicu / Kondisi:** Saat pengguna membuka halaman utama Learning Path, menyaring modul, membaca materi di Module Reader, berpindah tema Light/Dark, atau menjalankan Mode Presentasi (fullscreen) menggunakan navigasi Next/Prev (tombol maupun keyboard) di viewport Desktop (`1400px` / `1280x720`) dan Mobile (`375px`).
* **Aset / Referensi:**
  * Standar UI/UX: `ui-ux-fundamentals` (3-Second Clarity, 8pt Spacing Scale, 60-30-10 Color Restraint, Typography Measure `max-width: 60ch`, Optical `44px` CTA).
  * Area perubahan kode yang diinspeksi (`git diff --stat` — 6 file, `+2134 / -457` baris): `index.html`, `css/tokens.css`, `css/layout.css`, `css/components.css`, `js/app.js`, dan `js/ui.js`.

---

**Scope Pekerjaan**

1. **Penyederhanaan Header & Eliminasi Leaked Sidebar:** Merampingkan elemen header agar tidak penuh sesak serta memastikan sidebar tidak bocor (*leak*) atau menumpuk pada tampilan Learning Path maupun Mode Presentasi.
2. **Perombakan Hero, Progress/CTA & Single-Line Filter Strip:** Menata ulang area hero dari multi-baris yang berantakan menjadi hierarki baca yang tegas (`1 -> 2 -> 3`) dengan subjudul 1 baris yang ringkas, menyelaraskan indikator Progress dengan 1 Primary CTA utama, dan menyatukan kontrol filter ke dalam *single-line filter strip* yang rapi.
3. **Penyeimbangan Grid Kartu Learning Path (Light & Dark Mode):** Menyusun ulang grid kartu modul secara proporsional (2-kolom / 3-kolom adaptif) menggunakan ritme spasi 8pt (`8, 16, 24, 32, 48, 64px`), margin luar yang terjaga (tidak terlalu lebar/kosong di desktop `1400px`), serta kontras warna 60-30-10 yang konsisten di Light Mode dan Dark Mode.
4. **Implementasi 2-Column Module Reader dengan Sticky Sub-Section Rail:** Membangun tata letak pembaca modul 2 kolom dengan kolom konten utama berlebar baca nyaman (`max-width: 60ch`) dan *sticky sub-section navigation rail* yang tetap terlihat saat scroll untuk memudahkan lompatan antar sub-bagian materi.
5. **Perbaikan Zero-Shift Fullscreen Presentation Mode:** Memastikan transisi dan navigasi Next/Prev slide pada Mode Presentasi berjalan tanpa pergeseran tata letak (*zero layout shift*) serta tidak memicu keluar otomatis dari status *browser fullscreen* saat berpindah slide.
6. **Responsivitas & Kelengkapan UI States:** Memastikan keruntuhan grid ke 1 kolom yang bersih di Mobile (`375px`) tanpa *horizontal overflow*, serta menangani *edge cases* (hasil filter kosong / Empty State, status Loading/transisi, fallback Error, dan `prefers-reduced-motion`).

---

**Expected Result**

1. **3-Second Clarity & Hierarki Baca:** Pengunjung memahami tujuan halaman Learning Path dalam <= 3 detik dengan urutan baca jelas (`Heading -> 1-Line Subtitle -> Progress & Primary CTA`) dan konten utama mendarat bersih di *above the fold* (`1280x720` dan `1400px`).
2. **Header Ramping & Bebas Leaked Sidebar:** Header tampil ringkas tanpa kepadatan elemen berlebih, dan tidak ada elemen sidebar yang bocor atau tumpang tindih di luar konteks tampilannya.
3. **Hero 1-Baris & Alignment Progress/CTA:** Subjudul hero tampil ringkas (1 baris pada desktop, tanpa tumpukan multi-baris yang berantakan); indikator Progress sejajar rapi dengan 1 Primary CTA berdimensi ergonomis (`height` ~`44px`, rasio padding horizontal:vertikal ~`2:1`).
4. **Single-Line Filter Strip:** Baris filter modul tampil dalam satu jalur horizontal yang konsisten dan mudah dipindai tanpa pecah acak (*awkward wrapping*) di desktop, serta tetap mudah dijangkau di mobile.
5. **Kartu Learning Path Seimbang (Light & Dark Mode):** Kartu modul tersusun seimbang dalam grid 2-kolom/3-kolom sesuai lebar layar, menerapkan skala spasi 8pt (jarak dalam < jarak luar), palet 60-30-10 dengan maksimal 1 aksen fokus, serta kontras teks >= `4.5:1` (WCAG AA) pada Light Mode maupun Dark Mode.
6. **2-Column Module Reader & Sticky Sub-Section Rail:** Halaman Module Reader menampilkan 2 kolom terpisah (konten materi dengan panjang baris ideal `45–65ch` & `line-height: 1.6–1.72` + *sticky sub-section rail* di sampingnya) yang tetap melekat saat scroll dan menyorot bagian aktif dengan akurat.
7. **Zero-Shift Fullscreen Presentation (Anti Fullscreen-Exit Bug):** Saat Mode Presentasi aktif dalam fullscreen, menekan tombol atau shortcut keyboard **Next / Prev** berpindah slide secara mulus tanpa *layout shift* (elemen kontrol & kanvas tetap stabil) dan **tidak pernah keluar dari mode fullscreen** hingga pengguna sendiri menekan `Esc` atau tombol Exit.
8. **Responsivitas Desktop (`1400px`) & Mobile (`375px`):** Pada desktop `1400px`, kontainer memiliki margin luar yang proporsional (tidak terlalu sempit maupun terlalu lebar/melar); pada mobile `375px`, seluruh layout runtuh rapi ke 1 kolom dengan padding tepi minimal `16–24px`, tap target >= `44px`, dan `0px` *horizontal overflow*.
9. **Kelengkapan UI States & Zero Regression:** Kondisi Empty (filter tanpa hasil), Loading/transisi tenang (`220–320ms ease-out`, menghormati `prefers-reduced-motion`), dan Error fallback tertangani dengan jelas tanpa menimbulkan error konsol atau regresi pada progres belajar, perpindahan modul, maupun penyimpanan tema.

---

## FDS Guardrail & Handoff Note

* **Status Dokumen:** FDS Change Request & Acceptance Criteria telah disusun secara *tool-agnostic* dan siap diverifikasi (berdasarkan inspeksi read-only working tree; FDS tidak memodifikasi file HTML/CSS/JS).
* **Handoff ke QA Verifier:** Tiket CR ini diserahkan secara eksplisit kepada **QA Verifier** (`qa-agent-manual` / `qa-agent-automation`) untuk menjalankan pengujian independen terhadap seluruh 9 Acceptance Criteria di atas (Desktop `1400px` / `1280x720`, Mobile `375px`, Light & Dark Mode, 2-Column Module Reader, dan Fullscreen Presentation Next/Prev).
* **Quality Gate:** Tiket **dilarang** ditutup (*Closed / Done*) atau didorong ke rilis (*release push*) sebelum QA Verifier memberikan konfirmasi hasil verifikasi **PASS** yang didukung bukti pengujian aktual. Jika ditemukan kegagalan atau regresi, jalankan protokol **Re-Open** sesuai SOP `fds-agent`.
