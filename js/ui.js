/**
 * UI Rendering Engine for Full-Stack, QA & System Architect Academy
 * Aesthetic: Design Playground Layout + iCraft Luminous Color Theme
 * Separated Modes: Fullstack | QA Engineer | System Architect (SA)
 */

(function (window) {
  'use strict';

  const { escapeHTML } = window.academySearch;

  let activeSimInstance = null;

  function cleanupActiveSim() {
    if (activeSimInstance && typeof activeSimInstance.destroy === 'function') {
      activeSimInstance.destroy();
    }
    activeSimInstance = null;
  }

  const EXACT_SIM_MAP = {
    // All 14 System Architect (SA) Modules — 100% Coverage
    sam01: 'network_http3',
    sam02: 'realtime_fleet',
    sam03: 'sticky_lb_stateless',
    sam04: 'storage_btree_lsm',
    sam05: 'sharding_quorum',
    sam06: 'cache_stampede',
    sam07: 'fencing_locks',
    sam08: 'dual_write_outbox',
    sam09: 'circuit_breaker',
    sam10: 'observability_otel',
    sam11: 'sharding_quorum',
    sam12: 'flash_sale',
    sam13: 'circuit_breaker',
    sam14: 'flash_sale',
    // Fullstack Behind-the-Scenes System Design & Architecture Modules
    w01: 'network_http3',
    s32: 'sticky_lb_stateless',
    s33: 'sticky_lb_stateless',
    s34: 'flash_sale',
    s35: 'sharding_quorum',
    s36: 'circuit_breaker',
    s37: 'circuit_breaker',
    s38: 'observability_otel',
    s39: 'cache_stampede',
    s40: 'dual_write_outbox',
    s41: 'flash_sale',
    arch02: 'sticky_lb_stateless',
    arch03: 'circuit_breaker',
    db03: 'storage_btree_lsm',
    sql63: 'storage_btree_lsm',
    sql64: 'sharding_quorum',
    rt01: 'realtime_fleet',
    rt02: 'realtime_fleet',
    rt03: 'realtime_fleet',
    pay01: 'dual_write_outbox',
    pay02: 'fencing_locks',
    pay03: 'dual_write_outbox',
    lab01: 'fencing_locks',
    lab02: 'dual_write_outbox',
    lab03: 'flash_sale',
    lab04: 'cache_stampede',
    qam17: 'flash_sale'
  };

  function getScenarioForModule(module) {
    if (!module) return null;
    if (EXACT_SIM_MAP[module.id]) return EXACT_SIM_MAP[module.id];
    const track = (module.track || '').toLowerCase();
    if (track.includes('cloudflare')) return 'observability_otel';
    if (track.includes('system design') || track.includes('architecture')) return 'flash_sale';
    if (track.includes('api design') || track.includes('security')) return 'network_http3';
    return null;
  }

  const LESSON_STEPS = [
    { id: 'overview', label: 'Ringkasan', short: 'Tujuan Belajar', icon: '01' },
    { id: 'concepts', label: 'Konsep Inti', short: 'Teori & Tabel', icon: '02' },
    { id: 'architecture', label: 'Komparasi', short: 'Trade-off & Analisa', icon: '03' },
    { id: 'code', label: 'Kode & Visual', short: 'Specimen & Alur', icon: '04' },
    { id: 'practices', label: 'Best Practices', short: 'Standar Industri', icon: '05' },
    { id: 'cases', label: 'Kasus Nyata', short: 'Studi Kasus Produksi', icon: '06' },
    { id: 'exercise', label: 'Langkah Impl.', short: 'Sederhana → Pro', icon: '07' },
    { id: 'quiz', label: 'Uji & Kuis', short: 'Live Test & Evaluasi', icon: '08' }
  ];

  const selectedCategoryByMode = {
    fullstack: 'all',
    qa: 'all',
    sa: 'all',
    fdefds: 'all'
  };

  let activeTriadStep = 1;
  let activePresentationKeyHandler = null;

  function cleanupPresentationKeys() {
    if (activePresentationKeyHandler) {
      document.removeEventListener('keydown', activePresentationKeyHandler);
      activePresentationKeyHandler = null;
    }
  }

  const MODE_CONFIG = {
    fullstack: {
      id: 'fullstack',
      label: 'Fullstack',
      directoryLabel: 'FULLSTACK ROADMAP DIRECTORY',
      directoryDesc: 'Pilih salah satu dari 29 jalur kurikulum Full-Stack dari fondasi web hingga edge security.',
      kicker: 'FULL-STACK ENGINEERING ACADEMY / 29 JALUR · 156 MODUL · PRODUCTION GRADE',
      heading: 'Full-Stack Engineering Roadmap',
      quote: '“From Clean Code to Enterprise Scalability & Edge Security”',
      lead: '29 jalur terstruktur dari fondasi web dan backend multi-bahasa hingga keamanan produksi.',
      meta: [
        { label: 'Fokus Rekayasa', value: 'Web to Enterprise Scale' },
        { label: 'Cakupan Kurikulum', value: '29 Jalur · 156 Modul' },
        { label: 'Teknologi Utama', value: 'TypeScript · Go · Java · C# · Cloudflare' },
        { label: 'Akses Belajar', value: '100% Gratis · Offline Ready' }
      ],
      methodologyTitle: 'UNDERSTAND → EXPLORE → BUILD → SHIP',
      methodologySub: 'Bangun intuisi sistem dari siklus request dasar, uji trade-off arsitektur, buat implementasi kode riil, lalu amankan di production edge.',
      stages: [
        { num: 'Stage 01', pill: 'UNDERSTAND', title: 'Fondasi Web', desc: 'Pahami request lifecycle, batas tanggung jawab frontend vs backend, DNS, TLS, dan integritas data persisten.' },
        { num: 'Stage 02', pill: 'EXPLORE', title: 'Arsitektur & Stack', desc: 'Bandingkan framework frontend & backend, REST contract, SQL indexing, dan pola modular monolith vs microservices.' },
        { num: 'Stage 03', pill: 'BUILD', title: 'Implementasi Riil', desc: 'Pelajari contoh kode specimen multi-bahasa, tangani skenario kegagalan, dan bangun fitur transaksi andal.' },
        { num: 'Stage 04', pill: 'SHIP & SECURE', title: 'Keamanan & Edge', desc: 'Lindungi origin dengan Cloudflare WAF, Turnstile, bot protection, webhook idempotency, dan observabilitas.', dark: true }
      ]
    },
    qa: {
      id: 'qa',
      label: 'QA Engineer',
      directoryLabel: 'QA ENGINEER BLUEPRINT DIRECTORY',
      directoryDesc: '5 Fase terstruktur (8 Jalur · 30 Modul): SDLC/STLC, DevTools, Postman, Playwright, Web Vitals, k6 & Studi Kasus Nyata OpenMRS/Java/CLI.',
      kicker: 'QA SOFTWARE ENGINEER ROADMAP / 5 FASE · 8 JALUR · 30 MODUL',
      heading: 'QA Software Engineer Roadmap',
      quote: '“From SDLC, DevTools & Postman to Playwright, Java Selenium, Web Vitals & k6 Trend”',
      lead: '5 fase terarah dari fundamental QA dan Postman API hingga Playwright, Web Vitals, dan k6.',
      meta: [
        { label: 'Struktur Belajar', value: '5 Fase Terarah + Case Study' },
        { label: 'Cakupan Materi', value: '8 Jalur · 30 Modul Lengkap' },
        { label: 'Tools Industri', value: 'Postman · Playwright · Selenium · k6 · Lighthouse' },
        { label: 'Target Praktik', value: 'SauceDemo · Herokuapp · ReqRes · OpenMRS' }
      ],
      methodologyTitle: 'DESIGN → INSPECT → AUTOMATE → BENCHMARK',
      methodologySub: 'Setiap fase disusun bertahap agar tidak membingungkan: kuasai analisis manual & API dulu sebelum menulis skrip automasi dan CI/CD.',
      stages: [
        { num: 'Fase 01', pill: 'FUNDAMENTAL', title: 'SDLC, STLC & Desain Uji', desc: 'Pahami SDLC vs STLC, 5 tipe testing, EP/BVA, Decision Table, Test Case TC-AUTH-001, dan Severity vs Priority.' },
        { num: 'Fase 02', pill: 'WEB & API', title: 'DevTools, Postman & SQL', desc: 'Inspeksi Network/Console/Storage, Post-response assertions, Auto-JWT, Jira Gherkin/Bug Report, SQL & OWASP.' },
        { num: 'Fase 03', pill: 'AUTOMATION', title: 'Playwright POM E2E', desc: 'TypeScript async/await, Locator user-facing, LoginPage & CheckoutPage POM, API seeding & Fault Injection 503.' },
        { num: 'Fase 04', pill: 'PERF & CI/CD', title: 'Web Vitals, k6 & Actions', desc: 'Audit & perbaikan kode LCP/INP/CLS, Load Test k6 P95/P99, serta pipeline GitHub Actions + Artifact Report.', dark: true }
      ],
      quickActionModuleId: 'qam19',
      quickActionLabel: 'Buka Peta Jalan Terpadu'
    },
    sa: {
      id: 'sa',
      label: 'System Architect',
      directoryLabel: 'SYSTEM DESIGN BLUEPRINT DIRECTORY',
      directoryDesc: '6 jalur menyeluruh: 9 Modul Inti, 5 Pilar Handling, 9 Studi Kasus Trade-Off & Simulasi.',
      kicker: 'SYSTEM DESIGN & ARCHITECTURE / 6 JALUR · 14 MODUL · 9 TRADE-OFF CASES',
      heading: 'System Design &amp; Architecture',
      quote: '“From L4/L7 & Storage Internals to Consensus, Outbox CDC & Chaos Handling”',
      lead: '6 jalur inti system design dari protokol jaringan dan database hingga sistem terdistribusi.',
      meta: [
        { label: 'Kerangka Kerja', value: '4-Step Design & QPS Estimation' },
        { label: 'Cakupan Kurikulum', value: '9 Modul Inti · 5 Pilar Handling' },
        { label: 'Bank Studi Kasus', value: '9 Trade-Off Cases + 8 Classic Systems' },
        { label: 'Simulasi Kausal', value: 'Unhandled vs Handled Spec' }
      ],
      methodologyTitle: 'CLARIFY → ARCHITECT → HANDLE → TRADE-OFF',
      methodologySub: 'Setiap keputusan arsitektur memiliki harga. Hitung kapasitas QPS, rancang high-level design, mitigasi bottleneck, dan jelaskan trade-off-nya.',
      stages: [
        { num: 'Stage 01', pill: 'NETWORK & SCALE', title: 'Jaringan & Trafik', desc: 'Kuasai L4/L7, DNS Anycast, HTTP/3 QUIC, gRPC/SSE, Stateless Horizontal Scaling, LB, API Gateway & CDN.' },
        { num: 'Stage 02', pill: 'DATA & CACHE', title: 'Storage & Caching', desc: 'ACID isolation, B-Tree vs LSM-Tree, Quorum R+W>N, Sharding, Singleflight, Bloom Filter & TTL Jitter.' },
        { num: 'Stage 03', pill: 'DISTRIBUTED', title: 'Konsensus & Event', desc: 'CAP/PACELC, Raft, Fencing Tokens atasi GC pause, Snowflake ID, Transactional Outbox & Debezium CDC.' },
        { num: 'Stage 04', pill: 'RESILIENCE & OPS', title: 'Ketahanan & Handling', desc: 'Saga, Circuit Breaker, Bulkhead, 5 Pilar Operational Handling, OpenTelemetry & topologi kausal Flash Sale.', dark: true }
      ],
      quickActionModuleId: 'sam14',
      quickActionLabel: 'Topologi Simulasi Kausal'
    },
    fdefds: {
      id: 'fdefds',
      label: 'FDE & FDS',
      directoryLabel: 'FDE & FDS ROADMAP DIRECTORY',
      directoryDesc: '6 Jalur · 16 Modul: Forward Deployed Engineer (Builder), Forward Deployed Systems (Arsitek & Delivery), Triad Playbook & Mode Presentasi Speaker.',
      kicker: 'FDE & FDS TRIAD ACADEMY / 6 JALUR · 16 MODUL · SPEAKER READY',
      heading: 'Forward Deployed Engineer &amp; Systems',
      quote: '“FDS Merancang & Mengawal Delivery, FDE Membangun di Lapangan, QA Memverifikasi Independen”',
      lead: '6 jalur praktis menguasai peran FDE (Builder), FDS (Arsitek & Delivery), dan kolaborasi Triad.',
      meta: [
        { label: 'Struktur Belajar', value: 'Jalur FDE + Jalur FDS + Triad' },
        { label: 'Cakupan Materi', value: '6 Jalur · 16 Modul Ringkas' },
        { label: 'Fitur Speaker', value: 'Pitch 60 Detik · 7 Slide Presentasi' },
        { label: 'Tata Kelola', value: 'Tool-Agnostic (Plane/Jira/Taiga)' }
      ],
      methodologyTitle: 'DISCOVER → ARCHITECT → BUILD → VERIFY → DELIVER',
      methodologySub: 'Setiap tahap memiliki pemilik jelas dan batas kewenangan tegas agar kecepatan lapangan tetap berjalan seiring dengan mutu independen.',
      stages: [
        { num: 'Stage 01', pill: 'FDS SPEC', title: 'Discovery & FDS', desc: 'Terjemahkan masalah klien menjadi FDS, diagram Mermaid, dan Task Ticket yang memenuhi DoR.' },
        { num: 'Stage 02', pill: 'FDE BUILD', title: 'Prototipe & Integrasi', desc: 'Bangun kode bersih (KISS/YAGNI), Webhook idempotent, Bot/MCP aman, lalu jalankan sanity check.' },
        { num: 'Stage 03', pill: 'QA GATE', title: 'Verifikasi Independen', desc: 'Uji SIT/UAT/regresi berbasis bukti nyata. FDE dan FDS dilarang self-certify QA Passed.' },
        { num: 'Stage 04', pill: 'DELIVERY', title: 'UAT & Anti-Duplicate', desc: 'Kawal UAT + runbook klien jika lolos, atau jalankan protokol Re-Open non-destruktif jika gagal.', dark: true }
      ],
      quickActionHash: '#/present',
      quickActionLabel: 'Buka Mode Presentasi (7 Slide)'
    }
  };

  function getModeMeta(mode) {
    return MODE_CONFIG[mode] || MODE_CONFIG.fullstack;
  }

  function getLevelClass(level) {
    const l = (level || '').toLowerCase();
    if (l.includes('beginner') || l.includes('dasar')) return 'beginner';
    if (l.includes('advanced') || l.includes('mahir')) return 'advanced';
    return 'intermediate';
  }

  function renderModePillBadge(mode) {
    const m = mode || 'fullstack';
    const label = m === 'qa' ? 'QA' : (m === 'sa' ? 'SA' : (m === 'fdefds' ? 'FDE/FDS' : 'FULLSTACK'));
    return `<span class="mode-pill-badge ${m}">${label}</span>`;
  }

  function renderTablesHTML(tables) {
    if (!Array.isArray(tables) || !tables.length) return '';
    return tables.map(table => `
      <div class="data-table-wrap">
        ${table.title ? `<div class="data-table-caption">● ${escapeHTML(table.title)}</div>` : ''}
        <table class="data-table">
          <thead>
            <tr>
              ${(table.headers || []).map(h => `<th>${escapeHTML(h)}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${(table.rows || []).map(row => `
              <tr>
                ${row.map(cell => `<td>${escapeHTML(cell)}</td>`).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `).join('');
  }

  // --- Visual Architectural Thumbnail Generator (Offline-Ready, Crisp Dark/Light Studio Style) ---

  function renderCardVisualThumb(index, badgeLabel, statusPillHTML, visualSubtitle = '') {
    const num = String(index + 1).padStart(2, '0');
    const caption = visualSubtitle || badgeLabel;
    const shortCap = caption.length > 28 ? caption.slice(0, 27) + '…' : caption;
    const variant = index % 3;

    let body = '';
    if (variant === 0) {
      body = `
        <div class="lp-thumb-graphic is-tone-a">
          <div class="lp-thumb-headline">${escapeHTML(shortCap)}</div>
          <div class="lp-thumb-bar"><span style="width:65%"></span></div>
        </div>`;
    } else if (variant === 1) {
      body = `
        <div class="lp-thumb-graphic is-tone-b">
          <div class="lp-thumb-headline">${escapeHTML(shortCap)}</div>
          <div class="lp-thumb-nodes"><span>Spec</span><span>→</span><span>Build</span><span>→</span><span>Verify</span></div>
        </div>`;
    } else {
      body = `
        <div class="lp-thumb-graphic is-tone-c">
          <div class="lp-thumb-headline">${escapeHTML(shortCap)}</div>
          <div class="lp-thumb-bar"><span style="width:45%"></span></div>
        </div>`;
    }

    return `
      <div class="lp-card-thumb">
        <div class="lp-thumb-top-bar">
          <span class="lp-thumb-tag">${num} · ${escapeHTML(badgeLabel)}</span>
          ${statusPillHTML}
        </div>
        ${body}
      </div>
    `;
  }

  function renderModuleCard(module, index, showModeBadge = false, isUpNext = false) {
    const state = window.academyState;
    const isDone = state.isCompleted(module.id);
    const shortTag = (module.level || 'Modul').slice(0, 14);
    const statusPill = isDone
      ? `<span class="lp-pill-done">✓ Selesai</span>`
      : isUpNext
      ? `<span class="lp-pill-upnext">✦ Up Next</span>`
      : `<span class="lp-pill-meta">${escapeHTML(module.level || 'Modul')}</span>`;

    const tags = (module.concepts || []).slice(0, 3).map(([t]) =>
      `<span class="lp-topic-tag">${escapeHTML(t.length > 22 ? t.slice(0, 21) + '…' : t)}</span>`
    ).join('');

    return `
      <article class="lp-card ${isUpNext ? 'is-upnext' : ''} ${isDone ? 'is-done' : ''}" 
               tabindex="0" 
               role="button" 
               data-open-module="${module.id}" 
               aria-label="Buka materi ${escapeHTML(module.title)}">
        ${renderCardVisualThumb(index, shortTag, statusPill, (module.title || '').replace(/^[A-Z]+-\d+:\s*/i, ''))}
        <div class="lp-card-body">
          <div class="lp-card-meta-row">
            <span>Step ${String(index + 1).padStart(2, '0')} · Modul ${String(index + 1).padStart(2, '0')}</span>
            <span>${(module.concepts || []).length} topik</span>
          </div>
          <h4 class="lp-card-title">${escapeHTML(module.title)}</h4>
          <p class="lp-card-desc">${escapeHTML(module.summary)}</p>
          ${tags ? `<div class="lp-card-tags">${tags}</div>` : ''}
        </div>
        <div class="lp-card-foot">
          <span>${isUpNext ? 'Lanjutkan Materi' : 'Buka Modul'}</span>
          <span class="lp-card-arrow">→</span>
        </div>
      </article>
    `;
  }

  function renderTrackCard(track, index, isUpNext = false) {
    const state = window.academyState;
    const counts = state.getTrackStats(track.id);
    const isDone = counts.total > 0 && counts.completed === counts.total;
    const shortTag = (track.icon || 'Track').slice(0, 14);
    const statusPill = isDone
      ? `<span class="lp-pill-done">✓ Selesai</span>`
      : isUpNext
      ? `<span class="lp-pill-upnext">✦ Up Next</span>`
      : `<span class="lp-pill-meta">${counts.total} modul</span>`;

    const trackModules = (window.MODULES || []).filter(m => m.track === track.id).slice(0, 3);
    const tags = trackModules.map(m => {
      const clean = (m.title || '').replace(/^[A-Z]+-\d+:\s*/i, '').replace(/^Modul\s+\w+:\s*/i, '');
      return `<span class="lp-topic-tag">${escapeHTML(clean.length > 22 ? clean.slice(0, 21) + '…' : clean)}</span>`;
    }).join('');

    return `
      <article class="lp-card ${isUpNext ? 'is-upnext' : ''} ${isDone ? 'is-done' : ''}" 
               tabindex="0" 
               role="button" 
               data-open-track="${escapeHTML(track.id)}" 
               aria-label="Buka jalur ${escapeHTML(track.name)}">
        ${renderCardVisualThumb(index, shortTag, statusPill, (track.name || '').replace(/^[A-Z]+\s*[\d-]+:\s*/i, ''))}
        <div class="lp-card-body">
          <div class="lp-card-meta-row">
            <span>Step ${String(index + 1).padStart(2, '0')} · Jalur ${String(index + 1).padStart(2, '0')}</span>
            <span>${counts.completed}/${counts.total} selesai</span>
          </div>
          <h4 class="lp-card-title">${escapeHTML(track.name)}</h4>
          <p class="lp-card-desc">${escapeHTML(track.desc)}</p>
          ${tags ? `<div class="lp-card-tags">${tags}</div>` : ''}
        </div>
        <div class="lp-card-foot">
          <span>${isUpNext ? 'Lanjutkan Jalur' : 'Buka Jalur'}</span>
          <span class="lp-card-arrow">→</span>
        </div>
      </article>
    `;
  }

  // --- Views ---

  function renderHome(container, modeOverride = null) {
    cleanupActiveSim();
    cleanupPresentationKeys();
    const state = window.academyState;
    const mode = modeOverride || state.getMode();
    const cfg = getModeMeta(mode);

    const allTracks = window.TRACKS || [];
    const allModules = window.MODULES || [];

    const modeTracks = allTracks.filter(t => (t.mode || 'fullstack') === mode);
    const modeModules = allModules.filter(m => (m.mode || 'fullstack') === mode);

    const categories = [...new Set(modeTracks.map(t => t.category))];
    if (selectedCategoryByMode[mode] !== 'all' && !categories.includes(selectedCategoryByMode[mode])) {
      selectedCategoryByMode[mode] = 'all';
    }
    const activeCategory = selectedCategoryByMode[mode];
    const visibleCategories = activeCategory === 'all' ? categories : categories.filter(c => c === activeCategory);
    const nextModule = modeModules.find(m => !state.isCompleted(m.id)) || modeModules[0];

    const phasePillsHTML = [
      `<button class="roadmap-phase-pill ${activeCategory === 'all' ? 'active' : ''}" data-phase-filter="all">Semua</button>`,
      ...categories.map(cat => `<button class="roadmap-phase-pill ${activeCategory === cat ? 'active' : ''}" data-phase-filter="${escapeHTML(cat)}">${escapeHTML(cat)}</button>`)
    ].join('');

    const qaPracticeTargetsHTML = mode === 'qa' ? `
      <div class="practice-targets-strip">
        <a class="practice-target-card" href="https://www.saucedemo.com/" target="_blank" rel="noopener">
          <span class="practice-target-type">UI Practice Target</span>
          <span class="practice-target-name">SauceDemo ↗</span>
          <span class="practice-target-desc">E-commerce login, cart &amp; checkout E2E (standard_user).</span>
        </a>
        <a class="practice-target-card" href="https://the-internet.herokuapp.com/" target="_blank" rel="noopener">
          <span class="practice-target-type">UI Practice Target</span>
          <span class="practice-target-name">The Internet Herokuapp ↗</span>
          <span class="practice-target-desc">Dynamic UI elements, upload file, shadow DOM &amp; modal.</span>
        </a>
        <a class="practice-target-card" href="https://restful-booker.herokuapp.com/" target="_blank" rel="noopener">
          <span class="practice-target-type">API Practice Target</span>
          <span class="practice-target-name">Restful-Booker &amp; ReqRes ↗</span>
          <span class="practice-target-desc">CRUD booking, auth chaining &amp; RestAssured API (reqres.in).</span>
        </a>
        <a class="practice-target-card" href="https://o3.openmrs.org/openmrs/" target="_blank" rel="noopener">
          <span class="practice-target-type">Real Project Case Study</span>
          <span class="practice-target-name">OpenMRS 3 &amp; Legacy UI ↗</span>
          <span class="practice-target-desc">BVA klinis, XSS double encoding, Selenium 4 POM &amp; CSRFGuard.</span>
        </a>
      </div>
    ` : '';

    const modeStats = state.getProgressStats(modeModules);
    const firstIncompleteTrack = modeTracks.find(t => {
      const st = state.getTrackStats(t.id);
      return st.completed < st.total;
    }) || modeTracks[0];

    const clustersHTML = visibleCategories.map((category, catIdx) => {
      const groupTracks = modeTracks.filter(t => t.category === category);
      const cardsHTML = groupTracks.map(t => {
        const idx = modeTracks.findIndex(item => item.id === t.id);
        return renderTrackCard(t, idx, firstIncompleteTrack && t.id === firstIncompleteTrack.id);
      }).join('');

      const companionHTML = (mode === 'fdefds' && catIdx === visibleCategories.length - 1 && groupTracks.length % 3 !== 0) ? `
        <article class="lp-companion-card">
          <div class="lp-companion-kicker">MODE PRESENTASI</div>
          <h4 class="lp-companion-title">Presentasikan ke Audiens</h4>
          <p class="lp-companion-desc">Buka 7 slide siap proyektor lengkap dengan navigasi keyboard panah kiri/kanan dan mode layar penuh.</p>
          <div class="lp-companion-actions">
            <a class="lp-companion-btn-primary" href="#/present">
              <span>Buka Mode Presentasi</span>
              <span>→</span>
            </a>
          </div>
        </article>
      ` : '';

      const rightLinkHTML = mode === 'fdefds'
        ? `<a class="lp-section-link" href="#/present">Buka Mode Presentasi →</a>`
        : `<button class="lp-section-link" data-action="search" type="button">Cari Cepat (⌘K) →</button>`;

      const totalCardsInSection = groupTracks.length + (companionHTML ? 1 : 0);
      const gridColsClass = totalCardsInSection === 1
        ? 'lp-card-grid cols-1'
        : totalCardsInSection === 2
        ? 'lp-card-grid cols-2'
        : 'lp-card-grid';

      return `
        <section class="lp-section-block">
          <div class="lp-section-head">
            <div>
              <div class="lp-section-kicker">LEARNING PATH / ${String(catIdx + 1).padStart(2, '0')} ${escapeHTML(cfg.label.toUpperCase())}</div>
              <h2 class="lp-section-title">${escapeHTML(category)}</h2>
            </div>
            ${rightLinkHTML}
          </div>
          <div class="${gridColsClass}">
            ${cardsHTML}
            ${companionHTML}
          </div>
        </section>
      `;
    }).join('');

    const stagesHTML = cfg.stages.map(s => `
      <div class="stage-card ${s.dark ? 'dark-highlight' : ''}">
        <div class="stage-card-head">
          <span class="stage-card-label">${escapeHTML(s.num)}</span>
          <span class="stage-card-pill">${escapeHTML(s.pill)}</span>
        </div>
        <h4 class="stage-card-title">${escapeHTML(s.title)}</h4>
        <p class="stage-card-desc">${escapeHTML(s.desc)}</p>
      </div>
    `).join('');

    const metaHTML = cfg.meta.map(m => `
      <div class="meta-strip-col">
        <span class="meta-strip-label">${escapeHTML(m.label)}</span>
        <span class="meta-strip-value">${escapeHTML(m.value)}</span>
      </div>
    `).join('');

    const thirdButtonHTML = cfg.quickActionHash
      ? `<a class="btn btn-outline" href="${cfg.quickActionHash}">
           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--color-brand-blue);"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
           ${escapeHTML(cfg.quickActionLabel)}
         </a>`
      : cfg.quickActionModuleId
      ? `<button class="btn btn-outline" data-open-module="${cfg.quickActionModuleId}">
           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--color-brand-purple);"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
           ${escapeHTML(cfg.quickActionLabel)}
         </button>`
      : `<button class="btn btn-outline" id="quickSearchBtn" data-action="search">
           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--color-brand-cyan);"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
           Cari Cepat (⌘K)
         </button>`;

    const fdeFdsOverviewHTML = mode === 'fdefds' && window.FDE_FDS_PRESENTATION ? (() => {
      const pres = window.FDE_FDS_PRESENTATION;
      const pitchCols = pres.pitch60.map(item => `
        <div class="minimal-role-col">
          <div class="minimal-role-title">${escapeHTML(item.role)} <span class="minimal-role-sub">· ${escapeHTML(item.badge)}</span></div>
          <p class="minimal-role-desc">${escapeHTML(item.oneLiner)}</p>
          <p class="minimal-role-rule"><strong>Batas:</strong> ${escapeHTML(item.mustNotDo)}</p>
        </div>
      `).join('');

      const activeStepObj = pres.triadSteps.find(s => s.step === activeTriadStep) || pres.triadSteps[0];
      const triadBtns = pres.triadSteps.map(s => `
        <button class="minimal-step-btn ${s.step === activeStepObj.step ? 'active' : ''}" data-triad-step="${s.step}">
          <span>${s.step}. ${escapeHTML(s.actor)}</span>
        </button>
      `).join('');

      return `
        <section class="minimal-panel" aria-label="Ringkasan Singkat FDE dan FDS">
          <div class="minimal-panel-head">
            <h2 class="minimal-panel-title">Ringkasan Peran (60 Detik)</h2>
          </div>
          ${state.isSpeakerMode() ? `
            <div class="minimal-speaker-note">
              <strong>Catatan Pembicara (Tekan T untuk sembunyikan):</strong> Jelaskan 3 peran ini secara singkat (FDS = Arsitek, FDE = Builder, QA = Penguji) sebelum membuka daftar jalur di bawah.
            </div>
          ` : ''}
          <div class="minimal-role-grid">${pitchCols}</div>

          <div class="minimal-triad-divider"></div>

          <div class="minimal-triad-wrap">
            <div class="minimal-triad-label">Alur Kerja Triad (klik langkah untuk melihat detail):</div>
            <div class="minimal-step-bar">${triadBtns}</div>
            <div class="minimal-step-detail">
              <div class="minimal-step-detail-title">${activeStepObj.step}. ${escapeHTML(activeStepObj.actor)} — ${escapeHTML(activeStepObj.title)}</div>
              <p class="minimal-step-detail-text">${escapeHTML(activeStepObj.action)} <strong>Artefak:</strong> ${escapeHTML(activeStepObj.artifact)}.</p>
            </div>
          </div>
        </section>
      `;
    })() : '';

    container.innerHTML = `
      <!-- Learning Path Header (Clean 2-Row Split: Title+CTA aligned, Single-Line Filter Strip below) -->
      <header class="lp-header">
        <div class="lp-header-top">
          <div class="lp-header-left">
            <h1 class="lp-title">${cfg.heading}</h1>
            <p class="lp-subtitle">${escapeHTML(cfg.lead)}</p>
          </div>

          <div class="lp-header-right">
            <div class="lp-progress-box">
              <div class="lp-progress-meta">
                <span>Progress</span>
                <strong>${modeStats.completed}/${modeStats.total}</strong>
              </div>
              <div class="lp-progress-bar">
                <div class="lp-progress-fill" style="width:${Math.max(modeStats.percent, modeStats.completed > 0 ? 4 : 0)}%"></div>
              </div>
            </div>
            <button class="lp-primary-pill-cta" id="startLearningBtn" data-open-module="${nextModule?.id || 'w01'}">
              <span>Mulai Modul 01</span>
              <span>→</span>
            </button>
          </div>
        </div>

        <div class="lp-filter-carousel" aria-label="Filter Kategori">
          <button class="lp-scroll-btn" id="filterScrollLeft" type="button" aria-label="Geser filter ke kiri">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <div class="lp-filter-pills" id="lpFilterPills">
            ${phasePillsHTML}
          </div>
          <button class="lp-scroll-btn" id="filterScrollRight" type="button" aria-label="Geser filter ke kanan">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
      </header>

      <!-- FDE & FDS Compact Overview (Only in FDE/FDS Mode) -->
      ${fdeFdsOverviewHTML}

      <!-- Interactive Isometric 3D Causal System Design Studio (SA Mode) -->
      ${mode === 'sa' ? '<div id="saIso3DSimMount"></div>' : ''}

      <!-- Practice Targets (QA Mode) -->
      ${qaPracticeTargetsHTML ? `<div style="margin-bottom:32px;">${qaPracticeTargetsHTML}</div>` : ''}

      <!-- 3-Column Learning Path Sections -->
      <div id="tracksDirectory">
        ${clustersHTML}
      </div>
    `;

    container.querySelectorAll('[data-phase-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedCategoryByMode[mode] = btn.dataset.phaseFilter;
        renderHome(container, mode);
      });
    });

    // Left/Right arrow controls for filter strip
    const filterTrack = container.querySelector('#lpFilterPills');
    const scrollLeftBtn = container.querySelector('#filterScrollLeft');
    const scrollRightBtn = container.querySelector('#filterScrollRight');
    if (filterTrack && scrollLeftBtn && scrollRightBtn) {
      const updateScrollArrows = () => {
        const hasOverflow = filterTrack.scrollWidth > filterTrack.clientWidth + 4;
        scrollLeftBtn.hidden = !hasOverflow;
        scrollRightBtn.hidden = !hasOverflow;
        scrollLeftBtn.disabled = filterTrack.scrollLeft <= 2;
        scrollRightBtn.disabled = filterTrack.scrollLeft + filterTrack.clientWidth >= filterTrack.scrollWidth - 2;
      };
      scrollLeftBtn.addEventListener('click', () => {
        filterTrack.scrollBy({ left: -280, behavior: 'smooth' });
      });
      scrollRightBtn.addEventListener('click', () => {
        filterTrack.scrollBy({ left: 280, behavior: 'smooth' });
      });
      filterTrack.addEventListener('scroll', updateScrollArrows, { passive: true });
      window.requestAnimationFrame(updateScrollArrows);
    }

    container.querySelectorAll('[data-triad-step]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTriadStep = Number(btn.dataset.triadStep) || 1;
        const pres = window.FDE_FDS_PRESENTATION;
        const stepObj = pres?.triadSteps?.find(s => s.step === activeTriadStep);
        if (!stepObj) return;
        container.querySelectorAll('[data-triad-step]').forEach(b => {
          b.classList.toggle('active', Number(b.dataset.triadStep) === activeTriadStep);
        });
        const titleEl = container.querySelector('.minimal-step-detail-title');
        const textEl = container.querySelector('.minimal-step-detail-text');
        if (titleEl) titleEl.textContent = `${stepObj.step}. ${stepObj.actor} — ${stepObj.title}`;
        if (textEl) textEl.innerHTML = `${escapeHTML(stepObj.action)} <strong>Artefak:</strong> ${escapeHTML(stepObj.artifact)}.`;
      });
    });

    const homeSpeakerBtn = container.querySelector('#homeSpeakerToggleBtn');
    if (homeSpeakerBtn) {
      homeSpeakerBtn.addEventListener('click', () => {
        state.toggleSpeakerMode();
        renderHome(container, mode);
      });
    }

    const companionSpeakerBtn = container.querySelector('#companionSpeakerBtn');
    if (companionSpeakerBtn) {
      companionSpeakerBtn.addEventListener('click', () => {
        state.toggleSpeakerMode();
        renderHome(container, mode);
      });
    }

    const browseBtn = container.querySelector('#browseTracksBtn');
    if (browseBtn) {
      browseBtn.addEventListener('click', () => {
        const nav = container.querySelector('.roadmap-navigator-card') || container.querySelector('#tracksDirectory');
        if (nav) nav.scrollIntoView({ behavior: 'smooth' });
      });
    }

    if (mode === 'sa' && typeof window.Iso3DSimulator === 'function') {
      const simMount = container.querySelector('#saIso3DSimMount');
      if (simMount) {
        activeSimInstance = new window.Iso3DSimulator(simMount, 'flash_sale');
      }
    }
  }

  function renderTrack(container, trackId) {
    cleanupActiveSim();
    cleanupPresentationKeys();
    const tracks = window.TRACKS || [];
    const modules = window.MODULES || [];
    const track = tracks.find(t => t.id === trackId);
    if (!track) return renderHome(container);

    const state = window.academyState;
    const trackMode = track.mode || 'fullstack';
    const trackModules = modules.filter(m => m.track === trackId).sort((a, b) => (a.order || 999) - (b.order || 999));
    const counts = state.getTrackStats(trackId, modules);

    const cardsHTML = trackModules.map((m, i) => renderModuleCard(m, i)).join('');

    container.innerHTML = `
      <div class="reader-wrapper">
        <div class="reader-breadcrumb">
          <span class="breadcrumb-back-btn" data-action="mode-home" data-mode="${trackMode}">
            ← Kembali ke Beranda ${escapeHTML(getModeMeta(trackMode).label)}
          </span>
          <span style="font-family:var(--font-mono); font-size:12px; color:var(--color-muted);">${counts.completed}/${counts.total} Selesai</span>
        </div>

        <section class="minimal-hero">
          <h1 class="minimal-hero-title">${escapeHTML(track.name)}</h1>
          <p class="minimal-hero-lead">${escapeHTML(track.desc)} ${escapeHTML(track.outcome || '')}</p>
        </section>

        <div class="section-cluster">
          <div class="section-cluster-head">
            <h3 class="cluster-title">Daftar Modul</h3>
            <span class="cluster-meta">${counts.total} Modul</span>
          </div>
          <div class="lp-card-grid">
            ${cardsHTML}
          </div>
        </div>
      </div>
    `;
  }

  function formatScannableText(text) {
    if (!text || typeof text !== 'string') return '';
    const cleaned = text.trim();
    if (!cleaned) return '';

    const sentences = cleaned
      .split(/(?<=[.!?])\s+(?=[A-Z0-9])/)
      .map(s => s.trim())
      .filter(Boolean);

    const termClauseRegex = /^([^:]{2,42}):\s+(.+)$/;
    const termMatches = sentences.filter(s => termClauseRegex.test(s)).length;
    const shouldList = termMatches >= 2 || (sentences.length >= 2 && cleaned.length > 140);

    if (!shouldList) {
      const singleMatch = cleaned.match(termClauseRegex);
      if (singleMatch) {
        return `<p class="scannable-paragraph"><strong>${escapeHTML(singleMatch[1])}:</strong> ${escapeHTML(singleMatch[2])}</p>`;
      }
      return `<p class="scannable-paragraph">${escapeHTML(cleaned)}</p>`;
    }

    const itemsHTML = sentences.map((item, idx) => {
      const match = item.match(termClauseRegex);
      const bodyHTML = match
        ? `<strong>${escapeHTML(match[1])}:</strong> ${escapeHTML(match[2])}`
        : escapeHTML(item);
      return `
        <li class="scannable-item">
          <span class="scannable-num">${idx + 1}</span>
          <span class="scannable-text">${bodyHTML}</span>
        </li>
      `;
    }).join('');

    return `<ol class="scannable-list">${itemsHTML}</ol>`;
  }

  function formatScannableInline(text) {
    const cleaned = (text || '').trim();
    const match = cleaned.match(/^([^:]{2,42}):\s+(.+)$/);
    if (match) {
      return `<strong>${escapeHTML(match[1])}:</strong> ${escapeHTML(match[2])}`;
    }
    return escapeHTML(cleaned);
  }

  function renderLessonStepContent(module, stepIndex) {
    const state = window.academyState;
    const step = LESSON_STEPS[stepIndex] || LESSON_STEPS[0];
    const { renderVisualFlow } = window.academyVisuals;

    switch (step.id) {
      case 'overview': {
        const objectives = (module.concepts || []).map(([title], i) => `
          <li class="scannable-item">
            <span class="scannable-num">${i + 1}</span>
            <span class="scannable-text"><strong>${escapeHTML(title)}</strong></span>
          </li>
        `).join('');

        const previewCards = [];
        if (module.case) {
          previewCards.push(`
            <div class="editorial-callout-card">
              <div class="editorial-callout-label">Di Lapangan</div>
              <p class="editorial-callout-body">${escapeHTML(module.case)}</p>
            </div>
          `);
        }
        if (module.practices && module.practices[0]) {
          previewCards.push(`
            <div class="editorial-callout-card">
              <div class="editorial-callout-label">Fokus Praktik</div>
              <p class="editorial-callout-body">${formatScannableInline(module.practices[0])}</p>
            </div>
          `);
        }

        const refs = (module.refs || []).map(r =>
          `<li><a href="${escapeHTML(r)}" target="_blank" rel="noopener" class="editorial-ref-link">${escapeHTML(r)}</a></li>`
        ).join('');

        return `
          <div class="stage-section-head">
            <span class="stage-number">01</span>
            <h3 class="stage-heading">Tujuan &amp; Gambaran Pembelajaran</h3>
          </div>
          <p class="editorial-lead">
            ${escapeHTML(module.summary)}
          </p>

          <div class="editorial-block">
            <div class="editorial-section-label">Target Pemahaman</div>
            <ol class="scannable-list">
              ${objectives || `
                <li class="scannable-item">
                  <span class="scannable-num">1</span>
                  <span class="scannable-text">Memahami implementasi praktis materi ini.</span>
                </li>
              `}
            </ol>
          </div>

          ${previewCards.length ? `
            <div class="editorial-callout-grid">
              ${previewCards.join('')}
            </div>
          ` : ''}

          ${refs ? `
            <div class="editorial-refs-block">
              <div class="editorial-section-label">Referensi Dokumentasi &amp; Spesifikasi</div>
              <ul class="editorial-refs-list">${refs}</ul>
            </div>
          ` : ''}
        `;
      }

      case 'concepts': {
        const conceptItems = (module.concepts || []).map(([title, desc], i) => `
          <article class="concept-editorial-item">
            <div class="concept-editorial-head">
              <span class="concept-editorial-kicker">${String(i + 1).padStart(2, '0')}</span>
              <h4 class="concept-editorial-title">${escapeHTML(title)}</h4>
            </div>
            ${formatScannableText(desc)}
          </article>
        `).join('');

        const tablesHTML = renderTablesHTML(module.tables);

        return `
          <div class="stage-section-head">
            <span class="stage-number">02</span>
            <h3 class="stage-heading">Konsep Inti &amp; Matriks Referensi</h3>
          </div>
          <p class="editorial-intro">
            Pahami prinsip-prinsip dasar beserta parameter atau ambang batas standarnya secara menyeluruh:
          </p>
          <div class="concept-editorial-list">
            ${conceptItems || '<p class="scannable-paragraph">Tidak ada konsep tambahan untuk modul ini.</p>'}
          </div>
          ${tablesHTML}
        `;
      }

      case 'architecture': {
        const compareText = module.compare || 'Di arsitektur modern, setiap framework atau pola memiliki perbandingan trade-off antara kesederhanaan, skalabilitas, dan biaya operasional.';
        const archCallouts = [];
        if (module.case) {
          archCallouts.push(`
            <div class="editorial-callout-card">
              <div class="editorial-callout-label">Konteks Produksi</div>
              <p class="editorial-callout-body">${escapeHTML(module.case)}</p>
            </div>
          `);
        }
        if (module.practices && module.practices[0]) {
          archCallouts.push(`
            <div class="editorial-callout-card">
              <div class="editorial-callout-label">Praktik Kunci</div>
              <p class="editorial-callout-body">${formatScannableInline(module.practices[0])}</p>
            </div>
          `);
        }

        return `
          <div class="stage-section-head">
            <span class="stage-number">03</span>
            <h3 class="stage-heading">Arsitektur &amp; Komparasi Trade-Off</h3>
          </div>
          <div class="editorial-block">
            <div class="editorial-section-label">Trade-Off &amp; Hubungan Antar Ekosistem</div>
            ${formatScannableText(compareText)}
          </div>
          ${archCallouts.length ? `
            <div class="editorial-callout-grid">
              ${archCallouts.join('')}
            </div>
          ` : ''}
        `;
      }

      case 'code': {
        const lang = module.code?.language || 'plaintext';
        const codeContent = module.code?.content || '// Tidak ada contoh kode.';
        const visual = renderVisualFlow(module);

        const extraCodesHTML = (module.extraCodes || []).map((extra, idx) => `
          <div class="code-specimen-box ${extra.variant === 'bad' ? 'variant-bad' : ''}">
            ${extra.title ? `<div class="code-specimen-title-bar">${extra.variant === 'bad' ? '⚠ ' : '✦ '}${escapeHTML(extra.title)}</div>` : ''}
            <div class="code-specimen-header">
              <span class="code-lang-tag">● ${escapeHTML(extra.language || 'code')} SPECIMEN</span>
              <button class="copy-code-btn" data-copy-extra="${module.id}:${idx}">
                Salin Kode
              </button>
            </div>
            <pre class="code-specimen-pre"><code>${escapeHTML(extra.content)}</code></pre>
          </div>
        `).join('');

        const simMountHTML = getScenarioForModule(module)
          ? '<div id="moduleIso3DSimMount" style="margin:20px 0;"></div>'
          : '';

        return `
          <div class="stage-section-head">
            <span class="stage-number">04</span>
            <h3 class="stage-heading">Specimen Kode &amp; Visualisasi Alur</h3>
          </div>
          ${visual}
          ${simMountHTML}
          <div class="code-specimen-box">
            ${module.code?.extraTitle ? `<div class="code-specimen-title-bar">✦ ${escapeHTML(module.code.extraTitle)}</div>` : ''}
            <div class="code-specimen-header">
              <span class="code-lang-tag">● ${escapeHTML(lang)} SPECIMEN</span>
              <button class="copy-code-btn" data-copy="${module.id}">
                Salin Kode
              </button>
            </div>
            <pre class="code-specimen-pre"><code>${escapeHTML(codeContent)}</code></pre>
          </div>
          ${extraCodesHTML}
        `;
      }

      case 'practices': {
        const practices = (module.practices || []).map((p, i) => `
          <li class="scannable-item">
            <span class="scannable-num">${i + 1}</span>
            <span class="scannable-text">${formatScannableInline(p)}</span>
          </li>
        `).join('');

        return `
          <div class="stage-section-head">
            <span class="stage-number">05</span>
            <h3 class="stage-heading">Best Practices &amp; Standar Industri</h3>
          </div>
          <p class="editorial-intro">
            Kebiasaan dan pola yang membedakan implementasi amatir dari rekayasa perangkat lunak tingkat senior:
          </p>
          <ol class="scannable-list">
            ${practices || `
              <li class="scannable-item">
                <span class="scannable-num">1</span>
                <span class="scannable-text">Terapkan clean code, error handling yang aman, dan penulisan pengujian otomatis.</span>
              </li>
            `}
          </ol>
        `;
      }

      case 'cases': {
        const caseText = module.case || 'Studi kasus ini menggambarkan bagaimana teknologi diterapkan dalam memecahkan masalah skala besar, integritas data, atau proteksi sistem di dunia kerja riil.';
        const caseCallouts = [];
        if (module.compare) {
          caseCallouts.push(`
            <div class="editorial-callout-card">
              <div class="editorial-callout-label">Trade-Off Arsitektur</div>
              <p class="editorial-callout-body">${escapeHTML(module.compare)}</p>
            </div>
          `);
        }
        if (module.summary) {
          caseCallouts.push(`
            <div class="editorial-callout-card">
              <div class="editorial-callout-label">Key Takeaway</div>
              <p class="editorial-callout-body">${escapeHTML(module.summary)}</p>
            </div>
          `);
        }

        return `
          <div class="stage-section-head">
            <span class="stage-number">06</span>
            <h3 class="stage-heading">Studi Kasus Dunia Nyata</h3>
          </div>
          <div class="editorial-block">
            <div class="editorial-section-label">Skenario Produksi</div>
            ${formatScannableText(caseText)}
          </div>
          ${caseCallouts.length ? `
            <div class="editorial-callout-grid">
              ${caseCallouts.join('')}
            </div>
          ` : ''}
        `;
      }

      case 'exercise': {
        const scenario = module.exercise?.scenario || (typeof module.exercise === 'string' ? module.exercise : '');
        const task = module.exercise?.task || '';
        const guide = window.academyLabs ? window.academyLabs.getImplementationGuide(module) : null;
        const checkedSet = state.getImplChecks(module.id);

        let ladderHTML = '';
        if (guide) {
          const tiers = [
            { key: 'simple', cls: 'tier-simple', data: guide.simple },
            { key: 'intermediate', cls: 'tier-mid', data: guide.intermediate },
            { key: 'pro', cls: 'tier-pro', data: guide.pro }
          ];
          const totalSteps = tiers.reduce((sum, t) => sum + (t.data?.steps?.length || 0), 0);
          const doneSteps = checkedSet.size;

          const tiersHTML = tiers.map(t => {
            if (!t.data) return '';
            const stepsHTML = t.data.steps.map((s, idx) => {
              const stepKey = `${t.key}:${idx}`;
              const isChecked = checkedSet.has(stepKey);
              return `
                <label class="impl-step-item ${isChecked ? 'checked' : ''}">
                  <input type="checkbox" class="impl-step-checkbox" data-impl-check="${stepKey}" ${isChecked ? 'checked' : ''}>
                  <div class="impl-step-copy">
                    <strong>Langkah ${idx + 1}. ${escapeHTML(s.title)}</strong>
                    <p>${escapeHTML(s.detail)}</p>
                    ${s.cmd ? `<code class="impl-cmd-chip">${escapeHTML(s.cmd)}</code>` : ''}
                  </div>
                </label>
              `;
            }).join('');

            return `
              <div class="impl-tier-card ${t.cls}">
                <div class="impl-tier-head">
                  <div class="impl-tier-title">${escapeHTML(t.data.title)}</div>
                  <div class="impl-tier-goal">Goal: ${escapeHTML(t.data.goal)}</div>
                </div>
                <div class="impl-steps-list">${stepsHTML}</div>
              </div>
            `;
          }).join('');

          ladderHTML = `
            <div class="impl-ladder-wrap">
              <div class="impl-progress-header">
                <span>✦ Panduan Implementasi Bertahap (Sederhana → Menengah → Profesional)</span>
                <span id="implProgressCount" style="font-family:var(--font-mono); color:var(--color-brand-blue);">${doneSteps}/${totalSteps} Langkah Selesai</span>
              </div>
              ${tiersHTML}
            </div>
          `;
        }

        return `
          <div class="stage-section-head">
            <span class="stage-number">07</span>
            <h3 class="stage-heading">Langkah Implementasi Detail (Sederhana → Profesional)</h3>
          </div>
          ${ladderHTML}
          <div class="callout-block exercise">
            <div class="callout-head">Tantangan Praktik Mandiri:</div>
            <p class="callout-body" style="margin-bottom:12px;">
              ${escapeHTML(scenario || 'Buka editor kodemu, implementasikan modul ini secara mandiri, lalu lakukan verifikasi request dan penanganan kasus gagal.')}
            </p>
            ${task ? `<div style="font-weight:700; font-size:13px; color:var(--color-ink); border-top:1px dashed var(--color-border-strong); padding-top:10px;">Tugas: ${escapeHTML(task)}</div>` : ''}
          </div>
        `;
      }

      case 'quiz': {
        const quiz = module.quiz;
        const tests = window.academyLabs ? window.academyLabs.getImplementationTests(module) : null;
        const labStatus = state.getLabPassed(module.id);

        let labRunnerHTML = '';
        if (tests) {
          const activeLab = tests.simple;
          labRunnerHTML = `
            <div class="lab-runner-card" id="labRunnerCard" data-active-lab="simple">
              <div class="lab-runner-header">
                <div>
                  <div style="font-family:var(--font-mono); font-size:10px; font-weight:800; color:var(--color-brand-blue); text-transform:uppercase; letter-spacing:0.06em; margin-bottom:4px;">
                    ● DIRECT IMPLEMENTATION TEST RUNNER
                  </div>
                  <h4 style="font-family:var(--font-display); font-size:15px; font-weight:800; color:var(--color-ink); margin:0;" id="labTitle">
                    ${escapeHTML(activeLab.title)}
                  </h4>
                </div>
                <div class="lab-tier-tabs">
                  <button class="lab-tier-btn active" data-lab-tier="simple">
                    ${labStatus.simple ? '✓ ' : ''}1. Uji Sederhana
                  </button>
                  <button class="lab-tier-btn" data-lab-tier="pro">
                    ${labStatus.pro ? '✓ ' : ''}2. Uji Profesional
                  </button>
                </div>
              </div>
              <p style="font-size:12.5px; color:var(--color-muted); margin-bottom:12px;" id="labDesc">
                ${escapeHTML(activeLab.description)}
              </p>
              <textarea class="lab-editor-textarea" id="labCodeEditor" spellcheck="false" aria-label="Editor kode uji implementasi">${escapeHTML(activeLab.starterCode)}</textarea>
              <div class="lab-toolbar">
                <div class="lab-toolbar-left">
                  <button class="btn btn-primary btn-sm" id="runLabTestBtn">▶ Jalankan Uji Implementasi</button>
                  <button class="btn btn-outline btn-sm" id="toggleLabSolutionBtn">💡 Lihat Solusi Pro</button>
                  <button class="btn btn-outline btn-sm" id="resetLabCodeBtn">↺ Reset Kode</button>
                </div>
                <span style="font-family:var(--font-mono); font-size:10.5px; color:var(--color-muted);" id="labLangTag">
                  LANG: ${escapeHTML((activeLab.language || 'code').toUpperCase())}
                </span>
              </div>
              <div class="lab-console-output" id="labConsoleOutput" hidden></div>
            </div>
          `;
        }

        let quizHTML = '';
        if (quiz) {
          const savedAnswer = state.getAnswer(module.id);
          const hasAnswered = savedAnswer !== null;
          const isCorrect = savedAnswer === quiz.answer;

          const optionsHTML = quiz.options.map((option, idx) => `
            <label class="quiz-option-label ${savedAnswer === idx ? 'selected' : ''}">
              <input type="radio" name="quizChoice" value="${idx}" ${savedAnswer === idx ? 'checked' : ''}>
              <span>${escapeHTML(option)}</span>
            </label>
          `).join('');

          quizHTML = `
            <div class="quiz-container">
              <div style="font-family:var(--font-mono); font-size:10px; font-weight:800; color:var(--color-brand-purple); text-transform:uppercase; letter-spacing:0.06em; margin-bottom:6px;">
                ● EVALUASI KONSEP &amp; TRADE-OFF
              </div>
              <div class="quiz-question-text">${escapeHTML(quiz.question)}</div>
              <div class="quiz-options-list">
                ${optionsHTML}
              </div>
              <button class="btn btn-primary" id="submitQuizBtn">
                Periksa Jawaban
              </button>
              <div class="quiz-feedback-box ${hasAnswered ? 'show ' + (isCorrect ? 'correct' : 'wrong') : ''}" id="quizFeedback">
                ${hasAnswered ? `
                  <strong>${isCorrect ? '✓ Tepat Sekali!' : '✕ Belum Tepat.'}</strong>
                  <span>${escapeHTML(quiz.explanation)}</span>
                ` : ''}
              </div>
            </div>
          `;
        }

        return `
          <div class="stage-section-head">
            <span class="stage-number">08</span>
            <h3 class="stage-heading">Uji Langsung Implementasi &amp; Evaluasi</h3>
          </div>
          ${labRunnerHTML}
          ${quizHTML}
        `;
      }

      default:
        return '';
    }
  }

  function getModuleGlossaryTerms(module) {
    const all = window.TECH_GLOSSARY || [];
    if (!module || !all.length) return [];
    const blob = [
      module.title || '',
      module.track || '',
      module.summary || '',
      module.compare || '',
      module.case || '',
      (module.concepts || []).flat().join(' '),
      (module.practices || []).join(' '),
      module.code?.content || '',
      'dns quic ssl waf rate limiting least connections stateless storage cache'
    ].join(' ').toLowerCase();

    return all.filter(item =>
      (item.keywords || []).some(kw => blob.includes(kw.toLowerCase()))
    ).slice(0, 8);
  }

  function renderModule(container, moduleId, requestedStep = null) {
    cleanupActiveSim();
    cleanupPresentationKeys();
    const modules = window.MODULES || [];
    const module = modules.find(m => m.id === moduleId);
    if (!module) return renderHome(container);

    const state = window.academyState;
    const modMode = module.mode || 'fullstack';
    const isDone = state.isCompleted(moduleId);
    const isSaved = state.isBookmarked(moduleId);

    const trackModules = modules.filter(m => m.track === module.track).sort((a, b) => (a.order || 999) - (b.order || 999));
    const trackIdx = trackModules.findIndex(m => m.id === moduleId);

    const currentStepIndex = requestedStep !== null 
      ? requestedStep 
      : state.getLessonStep(moduleId);
    const safeStepIndex = Math.min(Math.max(currentStepIndex, 0), LESSON_STEPS.length - 1);
    state.setLessonStep(moduleId, safeStepIndex);

    const stepPercent = Math.round(((safeStepIndex + 1) / LESSON_STEPS.length) * 100);
    const modeLabel = getModeMeta(modMode).label;

    const railStepsHTML = LESSON_STEPS.map((step, idx) => {
      const isActive = idx === safeStepIndex;
      const isVisited = idx < safeStepIndex;
      return `
        <button class="reader-rail-step ${isActive ? 'is-active' : ''} ${isVisited ? 'is-visited' : ''}" 
                data-step-tab="${idx}"
                type="button"
                aria-current="${isActive ? 'step' : 'false'}">
          <span class="reader-rail-dot" aria-hidden="true">${isVisited ? '✓' : ''}</span>
          <span class="reader-rail-text">
            <span class="reader-rail-title">${escapeHTML(step.label)}</span>
            <span class="reader-rail-sub">${escapeHTML(step.short)}</span>
          </span>
        </button>
      `;
    }).join('');

    const siblingLinksHTML = trackModules.map((tm, i) => `
      <a class="reader-sibling-link ${tm.id === moduleId ? 'is-current' : ''}" href="#/module/${tm.id}">
        <span>${String(i + 1).padStart(2, '0')}. ${escapeHTML(tm.title)}</span>
      </a>
    `).join('');

    const glossaryTerms = getModuleGlossaryTerms(module);
    const glossaryRailHTML = glossaryTerms.length ? `
      <details class="reader-rail-glossary">
        <summary>
          <span>Kamus Istilah (${glossaryTerms.length})</span>
          <span class="rail-chevron" aria-hidden="true">▾</span>
        </summary>
        <div class="rail-glossary-list">
          ${glossaryTerms.map(g => `
            <div class="rail-glossary-item">
              <div class="rail-glossary-term">${escapeHTML(g.term)}</div>
              <p class="rail-glossary-analogy"><strong>Analogi:</strong> ${escapeHTML(g.analogy)}</p>
              <p class="rail-glossary-meaning">${escapeHTML(g.meaning)}</p>
            </div>
          `).join('')}
          <a class="rail-glossary-all-link" href="#/glossary">Buka Kamus Lengkap (A–Z) →</a>
        </div>
      </details>
    ` : '';

    container.innerHTML = `
      <div class="reader-split-shell">
        <div class="reader-main-col">
          <nav class="reader-crumb-line" aria-label="Breadcrumb">
            <a href="#/${modMode === 'fullstack' ? '' : modMode}">${escapeHTML(modeLabel)}</a>
            <span>/</span>
            <a href="#/track/${encodeURIComponent(module.track)}">${escapeHTML(module.track)}</a>
            <span>/</span>
            <strong>Modul ${trackIdx + 1}</strong>
          </nav>

          <header class="reader-doc-head">
            <h1 class="reader-doc-title">${escapeHTML(module.title)}</h1>
            <p class="reader-doc-summary">${escapeHTML(module.summary)}</p>
            <div class="reader-doc-actions">
              ${getScenarioForModule(module) ? `<button class="btn btn-outline btn-sm" id="jumpSim3DBtn" type="button">Visual 3D</button>` : ''}
              <button class="btn btn-outline btn-sm" id="toggleBookmarkBtn" type="button">
                ${isSaved ? '★ Tersimpan' : '☆ Simpan'}
              </button>
              <button class="btn ${isDone ? 'btn-outline' : 'btn-primary'} btn-sm" id="toggleDoneBtn" type="button">
                ${isDone ? '✓ Selesai' : 'Tandai Selesai'}
              </button>
            </div>
          </header>

          ${module.speakerNote && state.isSpeakerMode() ? `
            <div class="module-speaker-box is-open">
              <p class="module-speaker-text"><strong>Catatan Pembicara (T):</strong> ${escapeHTML(module.speakerNote)}</p>
            </div>
          ` : ''}

          <div class="reader-stage-body">
            ${renderLessonStepContent(module, safeStepIndex)}
          </div>

          <div class="reader-doc-footer">
            <button class="nav-pill-btn nav-pill-prev" id="prevStepBtn" type="button" ${safeStepIndex === 0 ? 'disabled' : ''}>
              <svg class="nav-arrow-left" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
              <span>Sebelumnya</span>
            </button>
            <div style="display:flex; flex-wrap:wrap; gap:10px;">
              ${safeStepIndex === LESSON_STEPS.length - 1 ? `
                <button class="nav-pill-btn nav-pill-prev" id="finishModuleBtn" type="button">
                  <span>${isDone ? '✓ Sudah Selesai' : 'Selesaikan Modul'}</span>
                </button>
              ` : ''}
              <button class="nav-pill-btn nav-pill-next" id="nextStepBtn" type="button">
                <span>${safeStepIndex === LESSON_STEPS.length - 1 ? (trackIdx < trackModules.length - 1 ? 'Modul Berikutnya' : 'Kembali ke Jalur') : 'Berikutnya'}</span>
                <svg class="nav-arrow-right" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </button>
            </div>
          </div>
        </div>

        <aside class="reader-outline-rail" aria-label="Sub-bagian Modul">
          <div class="reader-rail-progress">
            <div class="lp-progress-bar">
              <div class="lp-progress-fill" style="width:${stepPercent}%"></div>
            </div>
            <span class="reader-rail-pct">${stepPercent}%</span>
          </div>

          <div class="reader-rail-list">
            ${railStepsHTML}
          </div>

          <details class="reader-rail-siblings">
            <summary>Modul di Jalur Ini (${trackModules.length})</summary>
            <div class="reader-sibling-list">
              ${siblingLinksHTML}
            </div>
          </details>
          ${glossaryRailHTML}
        </aside>
      </div>
    `;

    setTimeout(() => {
      const activeTab = container.querySelector('.step-tab-btn.active');
      if (activeTab && typeof activeTab.scrollIntoView === 'function') {
        activeTab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }, 40);

    container.querySelectorAll('[data-step-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        renderModule(container, moduleId, Number(btn.dataset.stepTab));
      });
    });

    const prevBtn = container.querySelector('#prevStepBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (safeStepIndex > 0) renderModule(container, moduleId, safeStepIndex - 1);
      });
    }

    const nextBtn = container.querySelector('#nextStepBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (safeStepIndex < LESSON_STEPS.length - 1) {
          renderModule(container, moduleId, safeStepIndex + 1);
        } else if (trackIdx < trackModules.length - 1) {
          renderModule(container, trackModules[trackIdx + 1].id, 0);
        } else {
          renderTrack(container, module.track);
        }
      });
    }

    const modSpeakerBtn = container.querySelector('#moduleSpeakerToggleBtn');
    if (modSpeakerBtn) {
      modSpeakerBtn.addEventListener('click', () => {
        state.toggleSpeakerMode();
        renderModule(container, moduleId, safeStepIndex);
      });
    }

    const bookmarkBtn = container.querySelector('#toggleBookmarkBtn');
    if (bookmarkBtn) {
      bookmarkBtn.addEventListener('click', () => {
        state.toggleBookmark(moduleId);
        renderModule(container, moduleId, safeStepIndex);
      });
    }

    const doneBtn = container.querySelector('#toggleDoneBtn');
    if (doneBtn) {
      doneBtn.addEventListener('click', () => {
        state.toggleCompleted(moduleId);
        renderModule(container, moduleId, safeStepIndex);
      });
    }

    const finishBtn = container.querySelector('#finishModuleBtn');
    if (finishBtn) {
      finishBtn.addEventListener('click', () => {
        state.setCompleted(moduleId, true);
        renderModule(container, moduleId, safeStepIndex);
      });
    }

    const quizSubmitBtn = container.querySelector('#submitQuizBtn');
    if (quizSubmitBtn && module.quiz) {
      quizSubmitBtn.addEventListener('click', () => {
        const checked = container.querySelector('input[name="quizChoice"]:checked');
        const feedback = container.querySelector('#quizFeedback');
        if (!checked) {
          feedback.className = 'quiz-feedback-box show wrong';
          feedback.innerHTML = 'Pilih salah satu jawaban terlebih dahulu.';
          return;
        }

        const chosen = Number(checked.value);
        state.setAnswer(moduleId, chosen);
        const correct = chosen === module.quiz.answer;
        feedback.className = `quiz-feedback-box show ${correct ? 'correct' : 'wrong'}`;
        feedback.innerHTML = `
          <strong>${correct ? '✓ Tepat Sekali!' : '✕ Belum Tepat.'}</strong>
          <span>${escapeHTML(module.quiz.explanation)}</span>
        `;
      });
    }

    const jumpSimBtn = container.querySelector('#jumpSim3DBtn');
    if (jumpSimBtn) {
      jumpSimBtn.addEventListener('click', () => {
        renderModule(container, moduleId, 3);
      });
    }

    // Implementation Step Checkboxes (Step 07)
    const implBoxes = container.querySelectorAll('[data-impl-check]');
    if (implBoxes.length) {
      implBoxes.forEach(cb => {
        cb.addEventListener('change', () => {
          const isChecked = state.toggleImplCheck(moduleId, cb.dataset.implCheck);
          const parentItem = cb.closest('.impl-step-item');
          if (parentItem) parentItem.classList.toggle('checked', isChecked);
          const countEl = container.querySelector('#implProgressCount');
          if (countEl) {
            countEl.textContent = `${state.getImplChecks(moduleId).size}/${implBoxes.length} Langkah Selesai`;
          }
        });
      });
    }

    // Interactive Implementation Code Test Runner (Step 08)
    const labCard = container.querySelector('#labRunnerCard');
    if (labCard && window.academyLabs) {
      const tests = window.academyLabs.getImplementationTests(module);
      let currentTier = 'simple';
      const editor = container.querySelector('#labCodeEditor');
      const consoleOut = container.querySelector('#labConsoleOutput');
      const titleEl = container.querySelector('#labTitle');
      const descEl = container.querySelector('#labDesc');
      const langEl = container.querySelector('#labLangTag');

      const switchTier = (tier) => {
        currentTier = tier;
        const spec = tests[tier] || tests.simple;
        labCard.querySelectorAll('[data-lab-tier]').forEach(b => {
          b.classList.toggle('active', b.dataset.labTier === tier);
        });
        if (titleEl) titleEl.textContent = spec.title;
        if (descEl) descEl.textContent = spec.description;
        if (langEl) langEl.textContent = `LANG: ${(spec.language || 'code').toUpperCase()}`;
        if (editor) editor.value = spec.starterCode;
        if (consoleOut) { consoleOut.hidden = true; consoleOut.innerHTML = ''; }
      };

      labCard.querySelectorAll('[data-lab-tier]').forEach(btn => {
        btn.addEventListener('click', () => switchTier(btn.dataset.labTier));
      });

      if (editor) {
        editor.addEventListener('keydown', (e) => {
          if (e.key === 'Tab') {
            e.preventDefault();
            const start = editor.selectionStart;
            const end = editor.selectionEnd;
            editor.value = editor.value.substring(0, start) + '  ' + editor.value.substring(end);
            editor.selectionStart = editor.selectionEnd = start + 2;
          }
        });
      }

      const runBtn = container.querySelector('#runLabTestBtn');
      if (runBtn && editor && consoleOut) {
        runBtn.addEventListener('click', () => {
          const spec = tests[currentTier] || tests.simple;
          const results = spec.run(editor.value);
          const passedCount = results.filter(r => r.pass).length;
          const allPassed = results.length > 0 && passedCount === results.length;

          if (allPassed) {
            state.setLabPassed(moduleId, currentTier, true);
            const activeTierBtn = labCard.querySelector(`[data-lab-tier="${currentTier}"]`);
            if (activeTierBtn && !activeTierBtn.textContent.trim().startsWith('✓')) {
              activeTierBtn.textContent = `✓ ${activeTierBtn.textContent.trim()}`;
            }
          }

          consoleOut.hidden = false;
          consoleOut.innerHTML = `
            <div class="lab-console-summary ${allPassed ? 'all-pass' : 'has-fail'}">
              <span>${allPassed ? '✓ ALL ASSERTIONS PASSED' : '✕ SOME ASSERTIONS FAILED'}</span>
              <span>${passedCount}/${results.length} Lolos</span>
            </div>
            ${results.map(r => `
              <div class="lab-test-row">
                <span class="lab-test-status ${r.pass ? 'pass' : 'fail'}">${r.pass ? '✓ PASS' : '✕ FAIL'} · ${escapeHTML(r.label)}</span>
                ${!r.pass && r.hint ? `<span class="lab-test-hint">Hint: ${escapeHTML(r.hint)}</span>` : ''}
              </div>
            `).join('')}
          `;
        });
      }

      const solBtn = container.querySelector('#toggleLabSolutionBtn');
      if (solBtn && editor) {
        solBtn.addEventListener('click', () => {
          const spec = tests[currentTier] || tests.simple;
          editor.value = spec.solutionCode;
        });
      }

      const resetBtn = container.querySelector('#resetLabCodeBtn');
      if (resetBtn && editor && consoleOut) {
        resetBtn.addEventListener('click', () => {
          const spec = tests[currentTier] || tests.simple;
          editor.value = spec.starterCode;
          consoleOut.hidden = true;
          consoleOut.innerHTML = '';
        });
      }
    }

    const modSimMount = container.querySelector('#moduleIso3DSimMount');
    const simScenario = getScenarioForModule(module);
    if (modSimMount && simScenario && typeof window.Iso3DSimulator === 'function') {
      activeSimInstance = new window.Iso3DSimulator(modSimMount, simScenario);
    }
  }

  function renderBookmarksPage(container, filterMode = 'all') {
    cleanupActiveSim();
    cleanupPresentationKeys();
    const state = window.academyState;
    const modules = window.MODULES || [];
    let bookmarkedModules = modules.filter(m => state.isBookmarked(m.id));
    if (filterMode !== 'all') {
      bookmarkedModules = bookmarkedModules.filter(m => (m.mode || 'fullstack') === filterMode);
    }

    const cardsHTML = bookmarkedModules.length
      ? bookmarkedModules.map((m, i) => renderModuleCard(m, i, true)).join('')
      : `
        <div class="minimal-empty-box">
          <h4 class="simple-card-title">Belum Ada Materi Tersimpan</h4>
          <p class="simple-card-desc" style="margin:8px auto 20px;">
            Saat membaca modul di mode mana pun, klik "Simpan Materi" agar mudah dibuka kembali di halaman ini.
          </p>
          <button class="btn btn-primary" data-action="home">Kembali ke Beranda</button>
        </div>
      `;

    container.innerHTML = `
      <div class="reader-wrapper">
        <div class="reader-breadcrumb">
          <span class="breadcrumb-back-btn" data-action="home">← Kembali ke Beranda</span>
          <span style="font-family:var(--font-mono); font-size:12px; color:var(--color-muted);">${bookmarkedModules.length} Tersimpan</span>
        </div>

        <section class="minimal-hero">
          <h1 class="minimal-hero-title">Materi Tersimpan</h1>
          <p class="minimal-hero-lead">Daftar modul yang kamu simpan dari seluruh mode Fullstack, QA, System Architect, dan FDE &amp; FDS.</p>
        </section>

        <div class="minimal-filter-bar">
          <div class="roadmap-phase-strip" id="bookmarkFilterRow">
            <button class="roadmap-phase-pill ${filterMode === 'all' ? 'active' : ''}" data-bm-filter="all">Semua</button>
            <button class="roadmap-phase-pill ${filterMode === 'fullstack' ? 'active' : ''}" data-bm-filter="fullstack">Fullstack</button>
            <button class="roadmap-phase-pill ${filterMode === 'qa' ? 'active' : ''}" data-bm-filter="qa">QA</button>
            <button class="roadmap-phase-pill ${filterMode === 'sa' ? 'active' : ''}" data-bm-filter="sa">System Architect</button>
            <button class="roadmap-phase-pill ${filterMode === 'fdefds' ? 'active' : ''}" data-bm-filter="fdefds">FDE &amp; FDS</button>
          </div>
        </div>

        <div class="section-cluster">
          <div class="simple-card-grid">
            ${cardsHTML}
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-bm-filter]').forEach(btn => {
      btn.addEventListener('click', () => renderBookmarksPage(container, btn.dataset.bmFilter));
    });
  }

  function renderSearchPage(container, query, filterMode = 'all') {
    cleanupActiveSim();
    cleanupPresentationKeys();
    const { searchModules } = window.academySearch;
    const modeArg = filterMode === 'all' ? null : filterMode;
    const results = searchModules(query, null, null, modeArg);

    const resultsHTML = results.length
      ? results.map(r => `
          <div class="search-result-item" tabindex="0" role="button" data-open-module="${r.module.id}">
            <div class="search-result-header">
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                ${renderModePillBadge(r.module.mode)}
                <span class="search-match-chip">${escapeHTML(r.matchType)}</span>
              </div>
              <span style="font-size:11px; color:var(--color-muted); font-weight:600;">${escapeHTML(r.module.track)} · ${escapeHTML(r.module.level)}</span>
            </div>
            <h4 class="search-item-title">${escapeHTML(r.module.title)}</h4>
            <p style="font-size:12px; color:var(--color-muted); margin:0;">${escapeHTML(r.module.summary)}</p>
            <div class="search-item-snippet">
              <span style="font-size:9px; text-transform:uppercase; letter-spacing:0.05em; color:var(--color-brand-blue); font-weight:700;">Cocok Pada:</span>
              <code>${escapeHTML(r.snippet)}</code>
            </div>
          </div>
        `).join('')
      : `
        <div style="background:var(--color-elevated); border:1px solid var(--color-border-ice); border-radius:var(--radius-md); padding:40px; text-align:center; box-shadow:var(--shadow-sm);">
          <h4 style="font-family:var(--font-display); font-size:16px; font-weight:800; margin-bottom:8px; color:var(--color-ink);">Tidak ditemukan hasil untuk "${escapeHTML(query)}"</h4>
          <p style="font-size:13px; color:var(--color-muted);">Coba gunakan istilah seperti 'Playwright', 'LCP', 'k6', 'Fencing', 'Outbox', 'REST', atau 'JWT'.</p>
        </div>
      `;

    container.innerHTML = `
      <div class="reader-wrapper">
        <div class="reader-breadcrumb">
          <span class="breadcrumb-back-btn" data-action="home">← Kembali ke Beranda</span>
          <span style="font-family:var(--font-mono); font-weight:700;">${results.length} Hasil Ditemukan</span>
        </div>

        <div class="lesson-hero-box playground-grid-bg">
          <div class="lesson-eyebrow">
            <span>●</span> PENCARIAN GLOBAL LINTAS KURIKULUM
          </div>
          <h1 class="lesson-main-title">Hasil Pencarian: "${escapeHTML(query)}"</h1>
          <p class="lesson-main-summary">
            Menelusuri judul, konsep, tabel referensi, contoh kode, best practices, dan studi kasus di seluruh mode Fullstack, QA Engineer, dan System Architect.
          </p>
        </div>

        <div class="mode-filter-row">
          <button class="mode-filter-btn ${filterMode === 'all' ? 'active' : ''}" data-search-filter="all">Semua Mode</button>
          <button class="mode-filter-btn ${filterMode === 'fullstack' ? 'active' : ''}" data-search-filter="fullstack">Fullstack</button>
          <button class="mode-filter-btn ${filterMode === 'qa' ? 'active' : ''}" data-search-filter="qa">QA Engineer</button>
          <button class="mode-filter-btn ${filterMode === 'sa' ? 'active' : ''}" data-search-filter="sa">System Architect</button>
        </div>

        <div style="display:flex; flex-direction:column; gap:12px; margin-top:6px;">
          ${resultsHTML}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-search-filter]').forEach(btn => {
      btn.addEventListener('click', () => renderSearchPage(container, query, btn.dataset.searchFilter));
    });
  }

  function renderSidebar(sidebarContainer, modeOverride = null) {
    if (!sidebarContainer) return;
    const tracks = window.TRACKS || [];
    const state = window.academyState;
    const mode = modeOverride || state.getMode();
    const cfg = getModeMeta(mode);

    const dirLabelEl = document.getElementById('sidebarDirectoryLabel');
    const dirDescEl = document.getElementById('sidebarDirectoryDesc');
    if (dirLabelEl) dirLabelEl.textContent = `● ${cfg.directoryLabel}`;
    if (dirDescEl) dirDescEl.textContent = cfg.directoryDesc;

    const modeTracks = tracks.filter(t => (t.mode || 'fullstack') === mode);
    const categories = [...new Set(modeTracks.map(t => t.category))];

    const html = categories.map(category => {
      const groupTracks = modeTracks.filter(t => t.category === category);
      const itemsHTML = groupTracks.map(track => {
        const counts = state.getTrackStats(track.id);
        return `
          <button class="sidebar-track-btn" data-action="track" data-track-id="${escapeHTML(track.id)}">
            <div class="sidebar-track-left">
              <span class="sidebar-track-icon">${escapeHTML(track.icon || '❖')}</span>
              <span class="sidebar-track-name">${escapeHTML(track.name)}</span>
            </div>
            <span class="sidebar-track-count">${counts.completed}/${counts.total}</span>
          </button>
        `;
      }).join('');

      return `
        <div class="sidebar-category-group">
          <div class="sidebar-category-label">
            <span>${escapeHTML(category)}</span>
            <span>${groupTracks.length}</span>
          </div>
          <div class="sidebar-nav-list">
            ${itemsHTML}
          </div>
        </div>
      `;
    }).join('');

    sidebarContainer.innerHTML = html;
  }

  function renderPresentation(container, slideIdx = 0) {
    cleanupActiveSim();
    cleanupPresentationKeys();
    const state = window.academyState;
    const pres = window.FDE_FDS_PRESENTATION;
    if (!pres || !Array.isArray(pres.slides) || !pres.slides.length) {
      return renderHome(container, 'fdefds');
    }

    const total = pres.slides.length;
    let currentIdx = Math.min(Math.max(Number(slideIdx) || 0, 0), total - 1);

    function buildSlideBody(slide) {
      if (slide.type === 'pitch') {
        return `<div class="pitch-grid-3">${pres.pitch60.map(item => `
          <div class="pitch-role-card">
            <div class="pitch-role-head">
              <span class="pitch-role-code">${escapeHTML(item.role)}</span>
              <span class="pitch-role-badge">${escapeHTML(item.badge)}</span>
            </div>
            <div class="pitch-role-analogy">Analogi: <strong>${escapeHTML(item.analogy)}</strong></div>
            <p class="pitch-role-lead">${escapeHTML(item.oneLiner)}</p>
            <div class="pitch-role-guard"><strong>Larangan:</strong> ${escapeHTML(item.mustNotDo)}</div>
          </div>
        `).join('')}</div>`;
      }
      if (slide.type === 'steps') {
        return `<div class="slide-steps-grid">${slide.steps.map(st => `
          <div class="slide-step-card">
            <span class="slide-step-num">${escapeHTML(st.num)}</span>
            <h3 class="slide-step-title">${escapeHTML(st.title)}</h3>
            <p class="slide-step-desc">${escapeHTML(st.desc)}</p>
          </div>
        `).join('')}</div>`;
      }
      if (slide.type === 'triad') {
        return `<div class="slide-triad-flow">${pres.triadSteps.map(s => `
          <div class="slide-triad-node">
            <div class="slide-triad-top">
              <span>0${s.step}</span>
              <strong>${escapeHTML(s.actor)}</strong>
            </div>
            <h4>${escapeHTML(s.title)}</h4>
            <p>${escapeHTML(s.artifact)}</p>
          </div>
        `).join('')}</div>`;
      }
      return `<div class="slide-bullets-list">${(slide.points || []).map(pt => `
        <div class="slide-bullet-card">
          <div class="slide-bullet-label">${escapeHTML(pt.label)}</div>
          <p class="slide-bullet-text">${escapeHTML(pt.text)}</p>
        </div>
      `).join('')}</div>`;
    }

    // Mount shell ONCE so fullscreen element is NEVER destroyed when changing slides
    container.innerHTML = `
      <section class="presentation-shell" id="presentationDeckRoot" aria-label="Mode Presentasi Speaker">
        <div class="presentation-inner">
          <div class="presentation-topbar">
            <div class="presentation-meta">
              <a class="btn btn-outline btn-sm" href="#/fdefds" id="exitPresentationLink">← Kembali ke Roadmap</a>
              <span class="presentation-counter" id="slideCounter">Slide 1 / ${total}</span>
            </div>
            <div class="presentation-controls">
              <button class="btn btn-outline btn-sm" id="slideFullscreenBtn" type="button">⛶ Layar Penuh</button>
            </div>
          </div>

          <article class="presentation-stage-card" id="slideStageMount"></article>

          <aside class="speaker-cue-banner presentation-cue" id="slideCueMount" aria-label="Catatan Pembicara" hidden></aside>

          <div class="presentation-bottombar">
            <button class="nav-pill-btn nav-pill-prev" id="slidePrevBtn" type="button">
              <svg class="nav-arrow-left" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
              <span>Sebelumnya</span>
            </button>
            <div class="slide-dots-row" id="slideDotsMount"></div>
            <button class="nav-pill-btn nav-pill-next" id="slideNextBtn" type="button">
              <span>Berikutnya</span>
              <svg class="nav-arrow-right" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </button>
          </div>
        </div>
      </section>
    `;

    const rootEl = container.querySelector('#presentationDeckRoot');
    const counterEl = container.querySelector('#slideCounter');
    const stageEl = container.querySelector('#slideStageMount');
    const cueEl = container.querySelector('#slideCueMount');
    const dotsEl = container.querySelector('#slideDotsMount');
    const prevBtn = container.querySelector('#slidePrevBtn');
    const nextBtn = container.querySelector('#slideNextBtn');
    const notesBtn = container.querySelector('#slideNotesToggleBtn');
    const fsBtn = container.querySelector('#slideFullscreenBtn');

    function updateSlideView() {
      const slide = pres.slides[currentIdx];
      const showNotes = state.isSpeakerMode();

      if (counterEl) counterEl.textContent = `Slide ${currentIdx + 1} / ${total}`;
      if (notesBtn) notesBtn.textContent = showNotes ? 'Catatan Speaker: ON' : 'Catatan Speaker: OFF';

      if (stageEl) {
        stageEl.classList.remove('is-entering');
        void stageEl.offsetWidth;
        stageEl.innerHTML = `
          <div class="slide-kicker">${escapeHTML(slide.kicker)}</div>
          <h1 class="slide-title">${escapeHTML(slide.title)}</h1>
          <p class="slide-subtitle">${escapeHTML(slide.subtitle)}</p>
          <div class="slide-content-body">${buildSlideBody(slide)}</div>
        `;
        stageEl.classList.add('is-entering');
        stageEl.scrollTop = 0;
      }

      if (cueEl) {
        if (showNotes && slide.speakerNote) {
          cueEl.innerHTML = `<strong>Catatan Pembicara:</strong> ${escapeHTML(slide.speakerNote)}`;
          cueEl.hidden = false;
        } else {
          cueEl.hidden = true;
          cueEl.innerHTML = '';
        }
      }

      if (dotsEl) {
        dotsEl.innerHTML = pres.slides.map((s, i) => `
          <button class="slide-dot-btn ${i === currentIdx ? 'active' : ''}" type="button" data-go-slide="${i}" aria-label="Slide ${i + 1}: ${escapeHTML(s.title)}">
            ${i + 1}
          </button>
        `).join('');
        dotsEl.querySelectorAll('[data-go-slide]').forEach(btn => {
          btn.addEventListener('click', () => goTo(Number(btn.dataset.goSlide)));
        });
      }

      if (prevBtn) prevBtn.disabled = currentIdx === 0;
      if (nextBtn) nextBtn.disabled = currentIdx === total - 1;
    }

    function goTo(nextIdx) {
      if (nextIdx >= 0 && nextIdx < total && nextIdx !== currentIdx) {
        currentIdx = nextIdx;
        updateSlideView();
      }
    }

    prevBtn?.addEventListener('click', () => goTo(currentIdx - 1));
    nextBtn?.addEventListener('click', () => goTo(currentIdx + 1));
    notesBtn?.addEventListener('click', () => {
      state.toggleSpeakerMode();
      updateSlideView();
    });

    const syncFsLabel = () => {
      if (!fsBtn) return;
      fsBtn.textContent = document.fullscreenElement ? '✕ Keluar Layar Penuh' : '⛶ Layar Penuh';
    };

    fsBtn?.addEventListener('click', () => {
      if (!document.fullscreenElement && rootEl && rootEl.requestFullscreen) {
        rootEl.requestFullscreen().catch(() => {});
      } else if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    });

    rootEl?.addEventListener('fullscreenchange', syncFsLabel);

    activePresentationKeyHandler = (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goTo(currentIdx + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goTo(currentIdx - 1);
      } else if (e.key.toLowerCase() === 't' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        state.toggleSpeakerMode();
        updateSlideView();
      }
    };
    document.addEventListener('keydown', activePresentationKeyHandler);

    updateSlideView();
  }

  function renderGlossaryPage(container, activeCategory = 'all', searchQuery = '') {
    cleanupActiveSim();
    cleanupPresentationKeys();
    const all = window.TECH_GLOSSARY || [];
    const categories = [...new Set(all.map(g => g.category))];
    const q = (searchQuery || '').trim().toLowerCase();

    const filtered = all.filter(item => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (q) {
        const hay = `${item.term} ${item.analogy} ${item.meaning} ${(item.keywords || []).join(' ')}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    }).sort((a, b) => a.term.localeCompare(b.term));

    const pillsHTML = [
      `<button class="roadmap-phase-pill ${activeCategory === 'all' ? 'active' : ''}" data-gl-cat="all">Semua (${all.length})</button>`,
      ...categories.map(cat => `<button class="roadmap-phase-pill ${activeCategory === cat ? 'active' : ''}" data-gl-cat="${escapeHTML(cat)}">${escapeHTML(cat)}</button>`)
    ].join('');

    const cardsHTML = filtered.length ? filtered.map(g => `
      <article class="glossary-card">
        <div class="glossary-card-cat">${escapeHTML(g.category)}</div>
        <h3 class="glossary-card-term">${escapeHTML(g.term)}</h3>
        <div class="glossary-card-analogy"><strong>Analogi:</strong> ${escapeHTML(g.analogy)}</div>
        <p class="glossary-card-meaning">${escapeHTML(g.meaning)}</p>
      </article>
    `).join('') : `
      <div class="minimal-empty-box">
        <h4 class="simple-card-title">Istilah tidak ditemukan</h4>
        <p class="simple-card-desc" style="margin:8px auto 0;">Coba kata kunci lain seperti DNS, WAF, SSL, ACID, atau Ownership.</p>
      </div>
    `;

    container.innerHTML = `
      <div class="reader-wrapper">
        <div class="reader-breadcrumb">
          <span class="breadcrumb-back-btn" data-action="home">← Kembali ke Beranda</span>
          <span style="font-family:var(--font-mono); font-size:12px; color:var(--color-muted);">${filtered.length} dari ${all.length} Istilah</span>
        </div>

        <header class="lp-header">
          <div class="lp-header-top">
            <div class="lp-header-left">
              <h1 class="lp-title">Kamus Istilah Teknis</h1>
              <p class="lp-subtitle">Penjelasan bahasa manusia dan analogi sehari-hari untuk istilah teknis di seluruh kurikulum.</p>
            </div>
            <div class="glossary-search-wrap">
              <input type="search" id="glossarySearchInput" class="glossary-search-input" placeholder="Cari istilah (mis: DNS, WAF, SSL, MCP)..." value="${escapeHTML(searchQuery)}" autocomplete="off">
            </div>
          </div>
          <div class="lp-filter-pills">${pillsHTML}</div>
        </header>

        <div class="glossary-card-grid">${cardsHTML}</div>
      </div>
    `;

    const inputEl = container.querySelector('#glossarySearchInput');
    if (inputEl) {
      inputEl.addEventListener('input', (e) => {
        const val = e.target.value;
        renderGlossaryPage(container, activeCategory, val);
        const nextInput = container.querySelector('#glossarySearchInput');
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(val.length, val.length);
        }
      });
    }

    container.querySelectorAll('[data-gl-cat]').forEach(btn => {
      btn.addEventListener('click', () => renderGlossaryPage(container, btn.dataset.glCat, searchQuery));
    });
  }

  window.academyUI = {
    renderHome,
    renderTrack,
    renderModule,
    renderPresentation,
    renderBookmarksPage,
    renderGlossaryPage,
    renderSearchPage,
    renderSidebar,
    renderModePillBadge,
    getModeMeta
  };
})(window);
