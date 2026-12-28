/**
 * Causal Isometric 3D System Design Simulator (Orthographic Isometric Projection)
 * Covers ALL behind-the-scenes System Design topics (11 Interactive Scenarios):
 *  01. Flash Sale & Inventory Lock (Waiting Room + Redis Lua + Kafka)
 *  02. Cache Stampede / Thundering Herd (Singleflight Coalescing + TTL Jitter)
 *  03. Circuit Breaker & Bulkhead (Cascading Timeout vs Fail-Fast + Fallback)
 *  04. Dual-Write vs Transactional Outbox + CDC (PostgreSQL WAL -> Debezium -> Kafka)
 *  05. DNS, HTTP/1.1 HoL Blocking vs HTTP/3 QUIC + SSL Offload + mTLS
 *  06. Fleet Real-Time: Short Polling vs gRPC + HTTP/2 SSE
 *  07. NAT IP Hash Hotspot vs Stateless Redis + Least Connections
 *  08. B-Tree 6-Index Saturation vs LSM-Tree Sequential Append (85k IoT/s)
 *  09. Hotspot Shard vs Consistent Hash Sharding + Read Replicas
 *  10. GC Pause Double-Debit vs Distributed Lock + Fencing Tokens
 *  11. Blind Local Logs vs OpenTelemetry Trace-ID + Edge WAF + Canary 5%
 */

(function (window) {
  'use strict';

  const COS30 = Math.cos(Math.PI / 6);
  const SIN30 = Math.sin(Math.PI / 6);

  function drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function shadeHex(hex, percent) {
    const clean = String(hex || '#3b82f6').replace('#', '');
    const num = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
    const r = Math.min(255, Math.max(0, ((num >> 16) & 255) + Math.round(2.55 * percent)));
    const g = Math.min(255, Math.max(0, ((num >> 8) & 255) + Math.round(2.55 * percent)));
    const b = Math.min(255, Math.max(0, (num & 255) + Math.round(2.55 * percent)));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  const TECH_STACK_CATALOG = {
    client: [
      { id: 'web_browser', name: 'Web Browser (Next/Nuxt)', short: 'Web Browser', shape: 'laptop', capacity: 25000, accent: '#2563eb', analogy: 'Pengguna membuka web dari laptop/desktop' },
      { id: 'mobile_app', name: 'Mobile App (iOS/Android)', short: 'Mobile App', shape: 'smartphone', capacity: 30000, accent: '#0ea5e9', analogy: 'Pengguna mengakses lewat aplikasi HP di jaringan 4G/5G' },
      { id: 'iot_fleet', name: 'IoT Sensor Fleet', short: 'IoT Fleet', shape: 'iot_hub', capacity: 50000, accent: '#10b981', analogy: 'Ribuan perangkat sensor mengirim telemetri otomatis' }
    ],
    edge: [
      { id: 'cloudflare_waf', name: 'Cloudflare WAF + Edge', short: 'Cloudflare WAF', shape: 'shield_gate', capacity: 12000, accent: '#f97316', analogy: 'Gerbang keamanan global & rate limit di tepi internet' },
      { id: 'nginx_proxy', name: 'Nginx Reverse Proxy', short: 'Nginx Proxy', shape: 'router_box', capacity: 8500, accent: '#059669', analogy: 'Pengatur antrean & proxy ringan berkecepatan tinggi' },
      { id: 'kong_gateway', name: 'API Gateway (Kong/Envoy)', short: 'Kong Gateway', shape: 'hex_gateway', capacity: 9500, accent: '#6366f1', analogy: 'Pintu masuk terpusat untuk auth, routing & circuit breaker' }
    ],
    compute: [
      { id: 'go_http', name: 'Go (net/http)', short: 'Go HTTP', shape: 'server_compact', capacity: 9000, accent: '#06b6d4', analogy: 'Server goroutine ringan dengan throughput tinggi' },
      { id: 'rust_axum', name: 'Rust (Actix / Axum)', short: 'Rust Axum', shape: 'server_blade', capacity: 12000, accent: '#ea580c', analogy: 'Server native super cepat tanpa jeda Garbage Collector' },
      { id: 'node_express', name: 'Node.js (Express/Fastify)', short: 'Node.js', shape: 'server_rack', capacity: 4800, accent: '#16a34a', analogy: 'Event-loop non-blocking ideal untuk I/O & real-time' },
      { id: 'java_spring', name: 'Java Spring Boot', short: 'Spring Boot', shape: 'server_enterprise', capacity: 6800, accent: '#d97706', analogy: 'Server enterprise multi-thread matang untuk skala besar' },
      { id: 'php_laravel', name: 'PHP Laravel', short: 'PHP Laravel', shape: 'server_rack', capacity: 3200, accent: '#e11d48', analogy: 'Framework fullstack produktif, butuh cache/queue saat spike' }
    ],
    cache_queue: [
      { id: 'redis', name: 'Redis (In-Memory)', short: 'Redis', shape: 'memory_chip', capacity: 15000, accent: '#dc2626', analogy: 'Memori RAM super cepat untuk cache & atomic lock' },
      { id: 'memcached', name: 'Memcached', short: 'Memcached', shape: 'ram_stick', capacity: 14000, accent: '#0284c7', analogy: 'Cache key-value multi-thread sederhana & ringan' },
      { id: 'kafka', name: 'Apache Kafka', short: 'Kafka', shape: 'pipeline', capacity: 12000, accent: '#7c3aed', analogy: 'Pipa conveyor event berkapasitas masif' },
      { id: 'rabbitmq', name: 'RabbitMQ', short: 'RabbitMQ', shape: 'exchange_box', capacity: 6500, accent: '#f97316', analogy: 'Kantor pos pintar untuk routing pesan antar-worker' }
    ],
    storage: [
      { id: 'postgres', name: 'PostgreSQL (ACID)', short: 'PostgreSQL', shape: 'cylinder_db', capacity: 1800, accent: '#2563eb', analogy: 'Database relasional ACID kokoh untuk transaksi presisi' },
      { id: 'mysql', name: 'MySQL / InnoDB', short: 'MySQL', shape: 'cylinder_db', capacity: 1600, accent: '#0d9488', analogy: 'Database relasional populer untuk aplikasi web' },
      { id: 'mongodb', name: 'MongoDB (Document)', short: 'MongoDB', shape: 'hex_vault', capacity: 3800, accent: '#16a34a', analogy: 'Penyimpanan dokumen JSON fleksibel untuk baca/tulis cepat' },
      { id: 'cassandra', name: 'Cassandra / ScyllaDB (LSM)', short: 'Cassandra', shape: 'cluster_rings', capacity: 9500, accent: '#0284c7', analogy: 'Klaster 3 node terdistribusi untuk tulis masif tanpa henti' },
      { id: 'sqlite_wal', name: 'SQLite (WAL Local)', short: 'SQLite WAL', shape: 'disk_cube', capacity: 1200, accent: '#475569', analogy: 'Database 1 file lokal ultra-ringkas tanpa loncatan jaringan' }
    ]
  };

  const ROLE_TO_STACK_GROUP = {
    traffic_source: 'client',
    rate_limiter: 'edge',
    circuit_breaker: 'edge',
    stateless_compute: 'compute',
    external_api: 'compute',
    fallback_service: 'compute',
    memory_lock: 'cache_queue',
    load_leveler: 'cache_queue',
    coalescer: 'cache_queue',
    acid_storage: 'storage'
  };

  const STACK_GROUP_META = {
    client: { label: 'Client / Sumber Trafik' },
    edge: { label: 'Edge / Gateway / Proteksi' },
    compute: { label: 'Compute / Server Aplikasi' },
    cache_queue: { label: 'Cache & Message Queue' },
    storage: { label: 'Database / Storage' }
  };

  const SHAPE_LABELS = {
    laptop: 'Laptop 3D',
    smartphone: 'Smartphone 3D',
    iot_hub: 'IoT Sensor Hub',
    shield_gate: 'Shield Gate',
    router_box: 'Router Box',
    hex_gateway: 'Hex Gateway',
    server_compact: 'Compact Twin',
    server_blade: 'Finned Blade',
    server_rack: 'Server Rack',
    server_enterprise: '5-Bay Tower',
    memory_chip: 'Silicon Chip',
    ram_stick: 'DIMM RAM',
    pipeline: 'Conveyor Pipe',
    exchange_box: 'Exchange Cube',
    cylinder_db: 'Cylinder DB',
    hex_vault: 'Hex Vault',
    cluster_rings: '3-Node Cluster',
    disk_cube: 'Disk Cube',
    fallback_node: 'Fallback Node'
  };

  function getStackGroupForRole(role) {
    return ROLE_TO_STACK_GROUP[role] || 'compute';
  }

  function getDefaultShapeForRole(role) {
    switch (role) {
      case 'traffic_source': return 'laptop';
      case 'stateless_compute':
      case 'external_api': return 'server_rack';
      case 'acid_storage': return 'cylinder_db';
      case 'memory_lock': return 'memory_chip';
      case 'rate_limiter':
      case 'circuit_breaker': return 'shield_gate';
      case 'load_leveler':
      case 'coalescer': return 'pipeline';
      case 'fallback_service': return 'fallback_node';
      default: return 'server_rack';
    }
  }

  const SCENARIOS = {
    flash_sale: {
      id: 'flash_sale',
      shortTitle: '01. Flash Sale',
      title: '01. Flash Sale & Inventory Lock',
      subtitle: '20.000 stok tiket diperebutkan lonjakan trafik ekstrem tanpa overselling',
      slaTargetP99Ms: 150,
      defaultRps: 3600,
      maxRps: 12000,
      actionLabel: '⚡ Spike 10.000 RPS',
      fundamentalExplain: 'Bayangkan kasir toko hanya bisa melayani 1 orang per detik, tapi 10.000 pembeli menyerbu pintu bersamaan. Sebelum masuk ke brankas stok (Database), kita butuh satpam antrean (Waiting Room) dan papan tulis cepat (Redis) agar kasir tidak pingsan dan stok tidak terjual ganda.',
      unhandledExplain: 'Semua request menembus App Server langsung berebut baris stok di Primary DB (kapasitas 800 RPS). DB mengantre (Row Lock), paket melambat & menumpuk merah.',
      handledExplain: 'Waiting Room/Rate Limiter memantulkan kelebihan RPS (HTTP 429 Fail-Fast). Redis Lua mengunci stok atomik di RAM (15k/s), lalu Kafka meratakan penulisan ke Primary DB.',
      unhandled: {
        desc: 'Tanpa proteksi: seluruh trafik menembus App Servers dan mengantre di Primary DB (Row Lock kapasitas 800 RPS).',
        nodes: [
          { id: 'client', label: 'Clients', pos: [-5.5, 0, 0], capacity: 25000, role: 'traffic_source' },
          { id: 'app', label: 'App Servers', pos: [-0.5, 0, 0], capacity: 6000, role: 'stateless_compute' },
          { id: 'db', label: 'Primary DB (Row Lock)', pos: [4.8, 0, 0], capacity: 800, role: 'acid_storage' }
        ],
        edges: [
          { from: 'client', to: 'app' },
          { from: 'app', to: 'db' }
        ]
      },
      handled: {
        desc: 'Best Practice: Waiting Room + Rate Limit (Fail-Fast 429), Redis Lua Atomic (15k/s), & Kafka Load Leveler menjaga Primary DB tetap aman.',
        nodes: [
          { id: 'client', label: 'Clients', pos: [-6.8, 0, 0], capacity: 25000, role: 'traffic_source' },
          { id: 'gate', label: 'Waiting Room + Limit', pos: [-2.8, 0, 0], capacity: 4500, role: 'rate_limiter' },
          { id: 'redis', label: 'Redis (Lua Atomic)', pos: [1.2, 0, -2.2], capacity: 15000, role: 'memory_lock' },
          { id: 'kafka', label: 'Kafka Load Leveler', pos: [1.2, 0, 2.2], capacity: 12000, role: 'load_leveler', maxDrainRate: 1250 },
          { id: 'db', label: 'Primary DB (ACID)', pos: [5.5, 0, 0], capacity: 1500, role: 'acid_storage' }
        ],
        edges: [
          { from: 'client', to: 'gate' },
          { from: 'gate', to: 'redis' },
          { from: 'redis', to: 'kafka' },
          { from: 'kafka', to: 'db' }
        ]
      }
    },

    cache_stampede: {
      id: 'cache_stampede',
      shortTitle: '02. Cache Stampede',
      subtitle: 'Kunci Redis populer kedaluwarsa saat ribuan user meminta produk bersamaan',
      slaTargetP99Ms: 120,
      defaultRps: 4200,
      maxRps: 10000,
      actionLabel: '💥 Expire Hot Cache Key',
      fundamentalExplain: 'Cache itu seperti catatan contekan di meja agar tidak perlu bolak-balik ke perpustakaan (Database). Jika catatan contekan tiba-tiba hilang saat ribuan murid bertanya soal yang sama, semua orang berlari ke perpustakaan bersamaan dan membuat macet total.',
      unhandledExplain: 'Saat TTL kunci Redis habis, ribuan request cache-miss langsung menembus ke Primary DB secara serentak (Thundering Herd) hingga DB tumbang.',
      handledExplain: 'Singleflight Coalescing menahan ribuan miss di memori App, mengirim hanya 1 Leader Packet emas ke DB, lalu mengisi ulang Redis dengan TTL Jitter.',
      unhandled: {
        desc: 'Tanpa Singleflight: saat key Redis expired, ribuan request cache-miss menghantam Primary DB serentak.',
        nodes: [
          { id: 'client', label: 'Clients', pos: [-5.6, 0, 0], capacity: 15000, role: 'traffic_source' },
          { id: 'app', label: 'App Cluster', pos: [-1.2, 0, 0], capacity: 8000, role: 'stateless_compute' },
          { id: 'redis', label: 'Redis (TTL Expired)', pos: [2.5, 0, -2.2], capacity: 15000, role: 'memory_lock' },
          { id: 'db', label: 'Primary DB', pos: [4.8, 0, 1.8], capacity: 900, role: 'acid_storage' }
        ],
        edges: [
          { from: 'client', to: 'app' },
          { from: 'app', to: 'redis', mode: 'miss_check' },
          { from: 'app', to: 'db', mode: 'stampede_bypass' }
        ]
      },
      handled: {
        desc: 'Best Practice: Singleflight Coalescing + TTL Jitter menggabungkan ribuan miss menjadi 1 Leader Packet ke Primary DB.',
        nodes: [
          { id: 'client', label: 'Clients', pos: [-5.6, 0, 0], capacity: 15000, role: 'traffic_source' },
          { id: 'app', label: 'App + Singleflight', pos: [-1.2, 0, 0], capacity: 8000, role: 'coalescer' },
          { id: 'redis', label: 'Redis (TTL Jitter)', pos: [2.5, 0, -2.2], capacity: 15000, role: 'memory_lock' },
          { id: 'db', label: 'Primary DB (1 Leader)', pos: [4.8, 0, 1.8], capacity: 900, role: 'acid_storage' }
        ],
        edges: [
          { from: 'client', to: 'app' },
          { from: 'app', to: 'redis', mode: 'miss_check' },
          { from: 'app', to: 'db', mode: 'coalesced_leader' }
        ]
      }
    },

    circuit_breaker: {
      id: 'circuit_breaker',
      shortTitle: '03. Circuit Breaker',
      subtitle: 'Mencegah kegagalan berantai saat API Pajak eksternal melambat ke 28 detik',
      slaTargetP99Ms: 250,
      defaultRps: 3000,
      maxRps: 8000,
      actionLabel: '🔥 Toggle Degradasi Tax API',
      fundamentalExplain: 'Sama seperti sekring listrik (MCB) di rumah: saat satu alat korsleting, sekring langsung memutus arus bagian itu saja supaya seluruh rumah tidak ikut padam. Di backend, Circuit Breaker memutus panggilan ke API luar yang macet agar fitur lain tetap hidup.',
      unhandledExplain: 'Timeout 30s tanpa isolasi thread: seluruh thread pool Checkout tersandera menunggu External Tax API yang lambat hingga fitur login ikut lumpuh.',
      handledExplain: 'Bulkhead mengisolasi pool + Timeout 2s + Circuit Breaker terbuka (OPEN <1ms) mengalirkan request ke Fallback Tax Estimator hijau agar Checkout tetap sehat.',
      unhandled: {
        desc: 'Tanpa Bulkhead & Circuit Breaker: perlambatan Tax API menyandera seluruh thread pool Checkout.',
        nodes: [
          { id: 'client', label: 'Clients', pos: [-5.5, 0, 0], capacity: 10000, role: 'traffic_source' },
          { id: 'checkout', label: 'Checkout (Shared Pool)', pos: [-0.4, 0, 0], capacity: 5000, role: 'stateless_compute' },
          { id: 'tax', label: 'External Tax API', pos: [4.8, 0, 0], capacity: 4500, role: 'external_api' }
        ],
        edges: [
          { from: 'client', to: 'checkout' },
          { from: 'checkout', to: 'tax' }
        ]
      },
      handled: {
        desc: 'Best Practice: Bulkhead + Timeout 2s + Circuit Breaker OPEN mengalihkan trafik ke Fallback Estimator hijau.',
        nodes: [
          { id: 'client', label: 'Clients', pos: [-6.4, 0, 0], capacity: 10000, role: 'traffic_source' },
          { id: 'checkout', label: 'Checkout + Bulkhead', pos: [-2.0, 0, 0], capacity: 5500, role: 'stateless_compute' },
          { id: 'breaker', label: 'Circuit Breaker (2s)', pos: [1.8, 0, -1.8], capacity: 5000, role: 'circuit_breaker' },
          { id: 'tax', label: 'External Tax API', pos: [5.6, 0, -2.2], capacity: 4500, role: 'external_api' },
          { id: 'fallback', label: 'Fallback Estimator', pos: [3.6, 0, 2.5], capacity: 8000, role: 'fallback_service' }
        ],
        edges: [
          { from: 'client', to: 'checkout' },
          { from: 'checkout', to: 'breaker' },
          { from: 'breaker', to: 'tax', mode: 'primary_dep' },
          { from: 'breaker', to: 'fallback', mode: 'fallback_path' }
        ]
      }
    },

    dual_write_outbox: {
      id: 'dual_write_outbox',
      shortTitle: '04. Outbox CDC',
      subtitle: 'Mengatasi kehilangan event Kafka akibat Dual-Write pada layanan Order',
      slaTargetP99Ms: 180,
      defaultRps: 2400,
      maxRps: 6000,
      actionLabel: '🌐 Toggle Glitch Jaringan',
      fundamentalExplain: 'Menulis ke dua tempat terpisah (Database lalu Kafka) ibarat mencatat transaksi di buku kas lalu menelepon gudang secara manual—kalau sinyal putus di tengah jalan, uang sudah masuk tapi barang tidak pernah dikirim. Pola Outbox memastikan keduanya selalu sinkron.',
      unhandledExplain: 'Aplikasi menulis ke PostgreSQL lalu memanggil Kafka secara terpisah. Saat jaringan berkedip, paket ke Kafka rontok merah -> pesanan tersimpan tapi gudang tidak tahu!',
      handledExplain: 'Order + catatan Outbox ditulis dalam 1 transaksi ACID DB yang sama. Debezium CDC membaca WAL log lalu mengirim At-Least-Once ke Kafka (0 hilang).',
      unhandled: {
        desc: 'Naive Dual-Write: glitch jaringan menyebabkan paket event ke Kafka hilang setelah COMMIT database.',
        nodes: [
          { id: 'client', label: 'Clients', pos: [-5.6, 0, 0], capacity: 8000, role: 'traffic_source' },
          { id: 'api', label: 'Order Service', pos: [-1.4, 0, 0], capacity: 4500, role: 'stateless_compute' },
          { id: 'db', label: 'PostgreSQL', pos: [4.2, 0, -2.2], capacity: 3500, role: 'acid_storage' },
          { id: 'kafka', label: 'Kafka (Direct Call)', pos: [4.2, 0, 2.2], capacity: 8000, role: 'load_leveler' }
        ],
        edges: [
          { from: 'client', to: 'api' },
          { from: 'api', to: 'db' },
          { from: 'api', to: 'kafka', mode: 'lossy_dual_write' }
        ]
      },
      handled: {
        desc: 'Best Practice: Transactional Outbox (1 ACID) + Debezium CDC (WAL) + Idempotent Consumer (0 Event Loss).',
        nodes: [
          { id: 'client', label: 'Clients', pos: [-6.4, 0, 0], capacity: 8000, role: 'traffic_source' },
          { id: 'api', label: 'Order Service', pos: [-2.6, 0, 0], capacity: 4500, role: 'stateless_compute' },
          { id: 'db', label: 'PG + Outbox (ACID)', pos: [1.2, 0, -1.8], capacity: 3500, role: 'acid_storage' },
          { id: 'cdc', label: 'Debezium CDC (WAL)', pos: [1.6, 0, 2.0], capacity: 5000, role: 'coalescer' },
          { id: 'kafka', label: 'Kafka + Idempotent', pos: [5.4, 0, 0], capacity: 8000, role: 'load_leveler' }
        ],
        edges: [
          { from: 'client', to: 'api' },
          { from: 'api', to: 'db' },
          { from: 'db', to: 'cdc' },
          { from: 'cdc', to: 'kafka' }
        ]
      }
    },

    network_http3: {
      id: 'network_http3',
      shortTitle: '05. HTTP/3 & TLS',
      subtitle: 'Head-of-Line Blocking & beban dekripsi TLS di App Server vs Edge QUIC & SSL Offload',
      slaTargetP99Ms: 110,
      defaultRps: 3200,
      maxRps: 8000,
      actionLabel: '📶 Simulasi Packet Loss Mobile',
      fundamentalExplain: 'Bayangkan jalan tol satu lajur: jika 1 mobil mogok di depan, semua mobil di belakang ikut macet (Head-of-Line Blocking). HTTP/3 membuka banyak lajur independen sekaligus, sementara Edge Proxy membantu memeriksa tiket enkripsi (SSL) di gerbang depan agar server utama tidak kelelahan.',
      unhandledExplain: 'HTTP/1.1 + dekripsi TLS dilakukan langsung di CPU App Server: satu paket lambat menahan antrean di belakangnya (HoL Blocking) dan CPU habis mendekripsi SSL.',
      handledExplain: 'Anycast Edge + HTTP/3 QUIC (UDP 0-RTT) membebaskan koneksi dari HoL Blocking, melakukan SSL Offloading di L7 Proxy, lalu memakai mTLS aman di internal.',
      unhandled: {
        desc: 'HTTP/1.1 + TLS di App Server: mengalami Head-of-Line Blocking & kelelahan CPU dekripsi SSL.',
        nodes: [
          { id: 'client', label: 'Mobile Clients', pos: [-5.6, 0, 0], capacity: 12000, role: 'traffic_source' },
          { id: 'dns', label: 'Single Origin DNS', pos: [-1.4, 0, 0], capacity: 8000, role: 'stateless_compute' },
          { id: 'app', label: 'App (CPU TLS + HoL)', pos: [4.2, 0, 0], capacity: 1800, role: 'stateless_compute' }
        ],
        edges: [
          { from: 'client', to: 'dns' },
          { from: 'dns', to: 'app' }
        ]
      },
      handled: {
        desc: 'Best Practice: Anycast DNS + HTTP/3 QUIC (0-RTT) + SSL Offload di Edge Proxy + mTLS Zero-Trust internal.',
        nodes: [
          { id: 'client', label: 'Mobile (QUIC 0-RTT)', pos: [-6.4, 0, 0], capacity: 12000, role: 'traffic_source' },
          { id: 'edge', label: 'Anycast Edge + SSL Offload', pos: [-1.8, 0, 0], capacity: 10000, role: 'rate_limiter' },
          { id: 'app1', label: 'App Node A (mTLS)', pos: [3.8, 0, -2.0], capacity: 3500, role: 'fallback_service' },
          { id: 'app2', label: 'App Node B (mTLS)', pos: [3.8, 0, 2.0], capacity: 3500, role: 'fallback_service' }
        ],
        edges: [
          { from: 'client', to: 'edge' },
          { from: 'edge', to: 'app1' },
          { from: 'edge', to: 'app2' }
        ]
      }
    },

    realtime_fleet: {
      id: 'realtime_fleet',
      shortTitle: '06. Fleet gRPC+SSE',
      subtitle: 'Dashboard 50.000 kurir GPS + 2.000 operator: Short Polling vs gRPC & HTTP/2 SSE',
      slaTargetP99Ms: 140,
      defaultRps: 4500,
      maxRps: 10000,
      actionLabel: '🛰️ Burst GPS 8.000 RPS',
      fundamentalExplain: 'Short Polling itu seperti penumpang yang bertanya "sudah sampai?" setiap 1 detik meski tidak ada perubahan—boros tenaga dan bikin server penuh. Dengan gRPC dan SSE, data dikirim ringkas dan server cukup mengirim kabar otomatis hanya saat posisi kurir benar-benar bergerak.',
      unhandledExplain: 'Operator memakai Short Polling tiap 1 detik dan kurir mengirim JSON besar berulang: Load Balancer & server penuh oleh ribuan respons kosong dan overhead header.',
      handledExplain: 'Kurir mengirim biner ringan via gRPC (HTTP/2), diproses Location Engine, lalu dialirkan satu arah dengan HTTP/2 Server-Sent Events (SSE) ke browser operator.',
      unhandled: {
        desc: 'HTTP Short Polling 1s + JSON Polling: ribuan request kosong membanjiri API & LB.',
        nodes: [
          { id: 'client', label: '50k Kurir + 2k Op', pos: [-5.6, 0, 0], capacity: 15000, role: 'traffic_source' },
          { id: 'lb', label: 'LB (Poll Overhead)', pos: [-0.8, 0, 0], capacity: 2600, role: 'stateless_compute' },
          { id: 'api', label: 'Monolith Polling DB', pos: [4.5, 0, 0], capacity: 2200, role: 'acid_storage' }
        ],
        edges: [
          { from: 'client', to: 'lb' },
          { from: 'lb', to: 'api' }
        ]
      },
      handled: {
        desc: 'Best Practice: gRPC Protobuf (Ingesti Kurir) + Redis Geo Engine + HTTP/2 SSE (Stream 1-Arah ke Operator).',
        nodes: [
          { id: 'client', label: '50k Kurir (gRPC)', pos: [-6.4, 0, 0], capacity: 15000, role: 'traffic_source' },
          { id: 'grpc', label: 'gRPC Ingest (Protobuf)', pos: [-2.0, 0, 0], capacity: 9000, role: 'rate_limiter' },
          { id: 'geo', label: 'Redis Geo Engine', pos: [2.0, 0, -1.8], capacity: 12000, role: 'memory_lock' },
          { id: 'sse', label: 'HTTP/2 SSE Stream', pos: [5.4, 0, 1.4], capacity: 8000, role: 'fallback_service' }
        ],
        edges: [
          { from: 'client', to: 'grpc' },
          { from: 'grpc', to: 'geo' },
          { from: 'geo', to: 'sse' }
        ]
      }
    },

    sticky_lb_stateless: {
      id: 'sticky_lb_stateless',
      shortTitle: '07. LB & Stateless',
      subtitle: 'Ketimpangan IP Hash Sticky Session (1 IP NAT) vs Stateless Redis + Least Connections',
      slaTargetP99Ms: 130,
      defaultRps: 3800,
      maxRps: 8000,
      actionLabel: '📱 Gelombang User 1 IP NAT',
      fundamentalExplain: 'Jika data login disimpan di memori satu server tertentu, ribuan pengguna dari Wi-Fi kantor/operator yang sama (1 IP NAT) akan dipaksa masuk ke satu loket saja sampai jebol, sementara loket lain kosong. Dengan memindah sesi ke Redis bersama, semua loket bisa melayani secara adil.',
      unhandledExplain: 'Sesi tersimpan di RAM lokal sehingga LB memakai IP Hash: ribuan user seluler dari 1 IP NAT publik semuanya dilempar ke App-1 (100% OVERLOAD) sementara App-2 & App-3 menganggur!',
      handledExplain: 'Sesi dipindah ke klaster Redis eksternal sehingga App menjadi Stateless. LB memakai Least Connections dan membagi paket merata ke ketiga server (~45% beban masing-masing).',
      unhandled: {
        desc: 'IP Hash Sticky Session: seluruh trafik NAT menumpuk di App-1 (Overload), App-2 & App-3 nganggur.',
        nodes: [
          { id: 'client', label: 'NAT Public IP Users', pos: [-6.0, 0, 0], capacity: 12000, role: 'traffic_source' },
          { id: 'lb', label: 'L7 LB (IP Hash)', pos: [-1.8, 0, 0], capacity: 10000, role: 'rate_limiter' },
          { id: 'app1', label: 'App-1 (RAM Session)', pos: [3.6, 0, -2.6], capacity: 2000, role: 'stateless_compute' },
          { id: 'app2', label: 'App-2 (Idle)', pos: [3.6, 0, 0], capacity: 2000, role: 'stateless_compute' },
          { id: 'app3', label: 'App-3 (Idle)', pos: [3.6, 0, 2.6], capacity: 2000, role: 'stateless_compute' }
        ],
        edges: [
          { from: 'client', to: 'lb' },
          { from: 'lb', to: 'app1' },
          { from: 'lb', to: 'app2' },
          { from: 'lb', to: 'app3' }
        ]
      },
      handled: {
        desc: 'Best Practice: Stateless App + Least Connections LB membagi beban merata + Shared Redis Session Cluster.',
        nodes: [
          { id: 'client', label: 'NAT Public IP Users', pos: [-6.5, 0, 0], capacity: 12000, role: 'traffic_source' },
          { id: 'lb', label: 'L7 LB (Least Conn)', pos: [-2.4, 0, 0], capacity: 12000, role: 'rate_limiter' },
          { id: 'app1', label: 'App-1 (Stateless)', pos: [1.8, 0, -2.4], capacity: 2500, role: 'fallback_service' },
          { id: 'app2', label: 'App-2 (Stateless)', pos: [1.8, 0, 0], capacity: 2500, role: 'fallback_service' },
          { id: 'app3', label: 'App-3 (Stateless)', pos: [1.8, 0, 2.4], capacity: 2500, role: 'fallback_service' },
          { id: 'redis', label: 'Redis Session Cluster', pos: [5.8, 0, 0], capacity: 15000, role: 'memory_lock' }
        ],
        edges: [
          { from: 'client', to: 'lb' },
          { from: 'lb', to: 'app1' },
          { from: 'lb', to: 'app2' },
          { from: 'lb', to: 'app3' },
          { from: 'app1', to: 'redis' },
          { from: 'app2', to: 'redis' },
          { from: 'app3', to: 'redis' }
        ]
      }
    },

    storage_btree_lsm: {
      id: 'storage_btree_lsm',
      shortTitle: '08. B-Tree vs LSM',
      subtitle: 'Ingesti Sensor IoT Masif: B-Tree Random Disk I/O vs LSM-Tree Sequential Append',
      slaTargetP99Ms: 100,
      defaultRps: 5000,
      maxRps: 10000,
      actionLabel: '📡 Lonjakan Sensor 9.000/s',
      fundamentalExplain: 'Menulis data sensor ke Database B-Tree biasa ibarat merapikan buku ke 6 rak abjad berbeda setiap kali 1 halaman datang—sangat lambat karena bolak-balik disk. LSM-Tree cukup menumpuk catatan berurutan di kertas cepat (RAM) dulu, baru dirapikan ke rak secara berkala.',
      unhandledExplain: 'PostgreSQL tunggal dengan 6 secondary index harus memperbarui 7 struktur pohon B-Tree secara acak di disk di tiap INSERT -> Disk I/O jenuh & antrean meluap!',
      handledExplain: 'Mesin LSM-Tree (Cassandra/TimescaleDB) menulis cepat secara berurutan ke MemTable (RAM) + WAL, lalu menggabungkan SSTables secara periodik di latar belakang.',
      unhandled: {
        desc: 'Single B-Tree + 6 Secondary Indexes: Random Disk I/O jenuh saat menerima ribuan append/detik.',
        nodes: [
          { id: 'client', label: 'IoT Smart Meters', pos: [-5.6, 0, 0], capacity: 20000, role: 'traffic_source' },
          { id: 'ingest', label: 'Ingest Gateway', pos: [-1.0, 0, 0], capacity: 12000, role: 'stateless_compute' },
          { id: 'db', label: 'B-Tree DB (6 Indexes)', pos: [4.4, 0, 0], capacity: 1800, role: 'acid_storage' }
        ],
        edges: [
          { from: 'client', to: 'ingest' },
          { from: 'ingest', to: 'db' }
        ]
      },
      handled: {
        desc: 'Best Practice: LSM-Tree Engine (Sequential MemTable + WAL) -> Async SSTable Compaction (Kapasitas Write Tinggi).',
        nodes: [
          { id: 'client', label: 'IoT Smart Meters', pos: [-6.4, 0, 0], capacity: 20000, role: 'traffic_source' },
          { id: 'ingest', label: 'Ingest Gateway', pos: [-2.4, 0, 0], capacity: 12000, role: 'stateless_compute' },
          { id: 'mem', label: 'MemTable + WAL (RAM)', pos: [1.6, 0, -1.4], capacity: 14000, role: 'memory_lock' },
          { id: 'sstable', label: 'SSTables (LSM Disk)', pos: [5.4, 0, 1.2], capacity: 12000, role: 'acid_storage' }
        ],
        edges: [
          { from: 'client', to: 'ingest' },
          { from: 'ingest', to: 'mem' },
          { from: 'mem', to: 'sstable' }
        ]
      }
    },

    sharding_quorum: {
      id: 'sharding_quorum',
      shortTitle: '09. Sharding & Replica',
      subtitle: 'Celebrity Hotspot / Single DB vs Consistent Hash Sharding + Read Replicas (Quorum)',
      slaTargetP99Ms: 140,
      defaultRps: 4500,
      maxRps: 9000,
      actionLabel: '🌟 Simulasi Celebrity Hotspot',
      fundamentalExplain: 'Jika semua pelanggan satu kota hanya belanja di 1 kasir (Single DB / Hotspot), antrean pasti meledak. Sharding memecah data secara merata ke banyak kasir paralel, dan Read Replica menyediakan layar informasi terpisah agar orang yang sekadar membaca tidak mengganggu antrean bayar.',
      unhandledExplain: 'Range-based sharding atau 1 Primary DB menyebabkan seluruh trafik baca & tulis terpusat di Shard-1 (OVERLOAD 100%+) sementara Shard-2 hampir kosong.',
      handledExplain: 'Consistent Hashing dengan Virtual Nodes memecah tulis merata ke 3 Shard, sementara Read Replicas menyerap mayoritas kueri baca dengan konsistensi Quorum (R+W>N).',
      unhandled: {
        desc: 'Single Primary / Range Hotspot: Shard-1 kewalahan menanggung baca+tulis, Shard-2 menganggur.',
        nodes: [
          { id: 'client', label: 'Read+Write Traffic', pos: [-6.0, 0, 0], capacity: 15000, role: 'traffic_source' },
          { id: 'router', label: 'Range Router', pos: [-1.8, 0, 0], capacity: 10000, role: 'stateless_compute' },
          { id: 's1', label: 'Shard-1 (Hotspot)', pos: [3.8, 0, -1.8], capacity: 1900, role: 'acid_storage' },
          { id: 's2', label: 'Shard-2 (Idle)', pos: [3.8, 0, 2.0], capacity: 1900, role: 'acid_storage' }
        ],
        edges: [
          { from: 'client', to: 'router' },
          { from: 'router', to: 's1' },
          { from: 'router', to: 's2' }
        ]
      },
      handled: {
        desc: 'Best Practice: Consistent Hash Router -> Shard 1/2/3 Terdistribusi + Read Replicas.',
        nodes: [
          { id: 'client', label: 'Read+Write Traffic', pos: [-6.4, 0, 0], capacity: 15000, role: 'traffic_source' },
          { id: 'router', label: 'Consistent Hash Router', pos: [-2.2, 0, 0], capacity: 12000, role: 'rate_limiter' },
          { id: 's1', label: 'Shard-1 (Quorum)', pos: [2.4, 0, -2.4], capacity: 3200, role: 'acid_storage' },
          { id: 's2', label: 'Shard-2 (Quorum)', pos: [2.4, 0, 0], capacity: 3200, role: 'acid_storage' },
          { id: 's3', label: 'Shard-3 + Replica', pos: [2.4, 0, 2.4], capacity: 3200, role: 'fallback_service' }
        ],
        edges: [
          { from: 'client', to: 'router' },
          { from: 'router', to: 's1' },
          { from: 'router', to: 's2' },
          { from: 'router', to: 's3' }
        ]
      }
    },

    fencing_locks: {
      id: 'fencing_locks',
      shortTitle: '10. Fencing Tokens',
      subtitle: 'Jeda Garbage Collection (GC Pause) Double-Debit vs Monotonic Fencing Token',
      slaTargetP99Ms: 160,
      defaultRps: 2000,
      maxRps: 5000,
      actionLabel: '⏸️ Simulasikan GC Pause 14s',
      fundamentalExplain: 'Bayangkan kunci kamar hotel yang otomatis kedaluwarsa: tamu pertama tertidur lama (GC Pause), lalu tamu kedua sudah masuk memakai kunci baru. Tanpa nomor urut izin (Fencing Token), tamu pertama yang tiba-tiba terbangun bisa mengacak-acak kamar yang sama dan memicu transfer dana ganda.',
      unhandledExplain: 'Worker-1 kena GC Pause 14s melampaui TTL Lock 10s. Worker-2 masuk & transfer dana, lalu Worker-1 bangun dan menulis transfer ke-2 -> DOUBLE DEBIT!',
      handledExplain: 'Lock menerbitkan Fencing Token monotonik (#33, #34). Saat Worker-1 bangun membawa token lama #33, Storage langsung menolak (FAIL-FAST) karena #33 < #34!',
      unhandled: {
        desc: 'Redis Lock tanpa Fencing Token: Worker yang bangun dari GC Pause memicu eksekusi saldo ganda!',
        nodes: [
          { id: 'client', label: 'Transfer Requests', pos: [-6.0, 0, 0], capacity: 8000, role: 'traffic_source' },
          { id: 'w1', label: 'Worker-1 (GC Pause!)', pos: [-1.2, 0, -2.0], capacity: 3000, role: 'stateless_compute' },
          { id: 'w2', label: 'Worker-2 (Active)', pos: [-1.2, 0, 2.0], capacity: 3000, role: 'stateless_compute' },
          { id: 'db', label: 'Ledger DB (Double Hit)', pos: [4.6, 0, 0], capacity: 4000, role: 'acid_storage' }
        ],
        edges: [
          { from: 'client', to: 'w1' },
          { from: 'client', to: 'w2' },
          { from: 'w1', to: 'db' },
          { from: 'w2', to: 'db' }
        ]
      },
      handled: {
        desc: 'Best Practice: Distributed Lock + Monotonic Fencing Token (#33 vs #34) divalidasi atomik oleh Ledger Storage.',
        nodes: [
          { id: 'client', label: 'Transfer Requests', pos: [-6.6, 0, 0], capacity: 8000, role: 'traffic_source' },
          { id: 'lock', label: 'Lock + Token (#33->#34)', pos: [-2.6, 0, 0], capacity: 6000, role: 'memory_lock' },
          { id: 'w1', label: 'Worker-1 (Stale #33)', pos: [1.2, 0, -2.1], capacity: 3000, role: 'stateless_compute' },
          { id: 'w2', label: 'Worker-2 (Valid #34)', pos: [1.2, 0, 2.1], capacity: 3000, role: 'fallback_service' },
          { id: 'db', label: 'Ledger Guard (Tolak #33)', pos: [5.4, 0, 0], capacity: 5000, role: 'acid_storage' }
        ],
        edges: [
          { from: 'client', to: 'lock' },
          { from: 'lock', to: 'w1' },
          { from: 'lock', to: 'w2' },
          { from: 'w1', to: 'db', mode: 'stale_token_check' },
          { from: 'w2', to: 'db' }
        ]
      }
    },

    observability_otel: {
      id: 'observability_otel',
      shortTitle: '11. OTel & Canary',
      subtitle: 'Diagnosis Latensi 9s di Microservices, Edge WAF & Strategi Rilis Canary',
      slaTargetP99Ms: 180,
      defaultRps: 3000,
      maxRps: 7000,
      actionLabel: '🕵️ Lacak Trace-ID & Bot WAF',
      fundamentalExplain: 'Mencari penyebab lemot di puluhan microservice tanpa Trace-ID ibarat melacak paket hilang tanpa nomor resi. OpenTelemetry menempelkan satu nomor resi (Trace-ID) dari depan sampai belakang, sementara WAF menyaring bot nakal di pagar depan dan Canary menguji rilis baru ke 5% user dulu.',
      unhandledExplain: 'Log teks terpisah di tiap service tanpa Trace-ID membuat bottleneck N+1 di Service B tersembunyi (latensi 9s walau CPU < 30%), serta bot menembus origin.',
      handledExplain: 'Cloudflare WAF memantulkan bot di edge (FAIL-FAST), Canary Router mengirim 5% trafik ke v2 aman, dan OpenTelemetry Trace-ID menyorot span lambat secara instan.',
      unhandled: {
        desc: 'Blind Local Logs + Tanpa WAF: bot menembus origin & bottleneck tersembunyi di Service B->DB.',
        nodes: [
          { id: 'client', label: 'Users + Bot Traffic', pos: [-6.0, 0, 0], capacity: 10000, role: 'traffic_source' },
          { id: 'svcA', label: 'Service A (No Trace)', pos: [-1.8, 0, 0], capacity: 5000, role: 'stateless_compute' },
          { id: 'svcB', label: 'Service B (N+1 Wait)', pos: [2.2, 0, 0], capacity: 1600, role: 'stateless_compute' },
          { id: 'db', label: 'Report DB', pos: [5.6, 0, 0], capacity: 1500, role: 'acid_storage' }
        ],
        edges: [
          { from: 'client', to: 'svcA' },
          { from: 'svcA', to: 'svcB' },
          { from: 'svcB', to: 'db' }
        ]
      },
      handled: {
        desc: 'Best Practice: Edge WAF (Blok Bot) + OpenTelemetry Trace-ID + Canary 5% + Read Cache.',
        nodes: [
          { id: 'client', label: 'Users + Bot Traffic', pos: [-6.6, 0, 0], capacity: 10000, role: 'traffic_source' },
          { id: 'waf', label: 'Edge WAF + Trace-ID', pos: [-2.8, 0, 0], capacity: 5500, role: 'rate_limiter' },
          { id: 'v1', label: 'Service v1 (95%)', pos: [1.4, 0, -2.0], capacity: 5000, role: 'fallback_service' },
          { id: 'v2', label: 'Canary v2 (5%)', pos: [1.4, 0, 2.2], capacity: 2500, role: 'memory_lock' },
          { id: 'otel', label: 'OTel Collector + DB', pos: [5.4, 0, 0], capacity: 6000, role: 'acid_storage' }
        ],
        edges: [
          { from: 'client', to: 'waf' },
          { from: 'waf', to: 'v1' },
          { from: 'waf', to: 'v2' },
          { from: 'v1', to: 'otel' },
          { from: 'v2', to: 'otel' }
        ]
      }
    }
  };

  class Iso3DSimulator {
    constructor(mountEl, initialScenario = 'flash_sale') {
      this.mountEl = mountEl;
      this.scenarioId = SCENARIOS[initialScenario] ? initialScenario : 'flash_sale';
      this.archMode = 'unhandled'; // 'unhandled' | 'handled'
      this.incomingRps = SCENARIOS[this.scenarioId].defaultRps;
      this.running = true;

      // Dynamic scenario states
      this.cacheExpiredTimer = 0;
      this.taxDegraded = true;
      this.networkGlitch = true;
      this.gcPauseActive = true;
      this.breakerState = 'CLOSED';
      this.breakerTimer = 0;

      // Queues & Live Node Metrics
      this.nodeStates = new Map();
      this.packets = [];
      this.spawnAccumulator = 0;
      this.lostEventsCount = 0;
      this.rejectedCount = 0;
      this.hoveredNodeId = null;
      this.selectedNodeId = null;
      this.customNodeOverrides = new Map();

      // Camera Zoom & Pan state
      this.userZoom = 1.0;
      this.panX = 0;
      this.panY = 0;
      this.isDragging = false;
      this.dragMoved = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.panStartX = 0;
      this.panStartY = 0;
      this.pinchStartDist = 0;
      this.pinchStartZoom = 1.0;
      this.suppressNextClick = false;

      this.rafId = null;
      this.lastTime = performance.now();
      this.animTime = 0;

      this.renderShell();
      this.resetSimulationState();
      this.bindEvents();
      this.handleResize();
      this.startLoop();
    }

    getCurrentScenario() {
      return SCENARIOS[this.scenarioId];
    }

    getCurrentTopology() {
      return this.getCurrentScenario()[this.archMode];
    }

    renderShell() {
      const scenario = this.getCurrentScenario();

      const scenarioButtons = Object.values(SCENARIOS).map(sc => `
        <button class="sim-scenario-btn ${sc.id === this.scenarioId ? 'active' : ''}" data-sim-scenario="${sc.id}" title="${sc.title}">
          ${sc.shortTitle}
        </button>
      `).join('');

      this.mountEl.innerHTML = `
        <div class="sim-studio-card">
          <div class="sim-studio-head">
            <div>
              <div class="sim-eyebrow">
                <span class="sim-live-dot"></span>
                INTERACTIVE CAUSAL 3D SYSTEM TOPOLOGY LAB (11 SKENARIO NYATA)
              </div>
              <h3 class="sim-title" id="simTitle">${scenario.title}</h3>
              <p class="sim-subtitle" id="simSubtitle">${scenario.subtitle}</p>
            </div>
            <div class="sim-arch-toggle" role="group" aria-label="Pilih Arsitektur">
              <button class="sim-arch-btn ${this.archMode === 'unhandled' ? 'active bad' : ''}" data-sim-arch="unhandled">
                ⚠ Masalah (Unhandled)
              </button>
              <button class="sim-arch-btn ${this.archMode === 'handled' ? 'active good' : ''}" data-sim-arch="handled">
                ✓ Best Practice (Handled)
              </button>
            </div>
          </div>

          <div class="sim-scenario-tabs" aria-label="Pilih topik System Design">
            ${scenarioButtons}
          </div>

          <!-- Step 1: Dasar Fundamental (Pemula) -> Step 2: Penjelasan Teknis Kausal -->
          <div class="sim-fundamental-box">
            <div class="sim-fundamental-head">
              <span class="sim-fundamental-badge">1. DASAR FUNDAMENTAL (PEMULA)</span>
              <span class="sim-fundamental-sub">Analogi sederhana sebelum masuk ke arsitektur teknis</span>
            </div>
            <p class="sim-fundamental-text">${scenario.fundamentalExplain || ''}</p>
          </div>

          <div class="sim-tech-divider">
            <span>2. PENJELASAN TEKNIS KAUSAL (UNHANDLED VS BEST PRACTICE)</span>
          </div>

          <!-- Behind-the-Scenes Explanation Comparison -->
          <div class="sim-explain-grid">
            <div class="sim-explain-box ${this.archMode === 'unhandled' ? 'is-focused-bad' : ''}">
              <div class="sim-explain-head bad">⚠ Apa yang Terjadi Tanpa Handling:</div>
              <p>${scenario.unhandledExplain}</p>
            </div>
            <div class="sim-explain-box ${this.archMode === 'handled' ? 'is-focused-good' : ''}">
              <div class="sim-explain-head good">✓ Visual Best Practice &amp; Handling:</div>
              <p>${scenario.handledExplain}</p>
            </div>
          </div>

          <!-- Controls & Causal Parameters -->
          <div class="sim-controls-row">
            <div class="sim-slider-group">
              <div class="sim-slider-label">
                <span>Incoming Traffic Load:</span>
                <strong id="simRpsDisplay">${this.incomingRps.toLocaleString('id-ID')} RPS</strong>
              </div>
              <input type="range" id="simRpsSlider" min="400" max="${scenario.maxRps}" step="200" value="${this.incomingRps}">
            </div>
            <div class="sim-action-btns">
              <button class="btn btn-primary btn-sm" id="simTriggerActionBtn">${scenario.actionLabel}</button>
              <button class="btn btn-outline btn-sm" id="simPlayPauseBtn">⏸ Pause</button>
            </div>
          </div>

          <!-- Isometric 3D Canvas Viewport -->
          <div class="sim-canvas-wrap" id="simCanvasWrap">
            <canvas id="simIsoCanvas"></canvas>
            <div class="sim-zoom-controls" role="group" aria-label="Kontrol Zoom dan Posisi Kamera 3D">
              <button type="button" class="sim-zoom-btn" id="simZoomOutBtn" aria-label="Zoom Out" title="Zoom Out (−)">−</button>
              <button type="button" class="sim-zoom-btn sim-zoom-reset" id="simZoomResetBtn" aria-label="Reset Zoom dan Posisi Kamera" title="Reset Fit (100%)">${Math.round(this.userZoom * 100)}%</button>
              <button type="button" class="sim-zoom-btn" id="simZoomInBtn" aria-label="Zoom In" title="Zoom In (+)">+</button>
            </div>
            <div class="sim-node-inspector sim-hover-inspector" id="simInspector" hidden></div>
          </div>

          <!-- Interactive Mix & Match Tech Stack Mixer -->
          <div class="sim-mixer-panel" id="simMixerPanel">
            <div class="sim-mixer-bar" id="simMixerBar" aria-label="Pilih node untuk mengganti tech stack"></div>
            <div class="sim-swap-tray" id="simSwapTray" hidden></div>
          </div>

          <!-- Compact Visual Asset Legend -->
          <div class="sim-asset-legend" aria-label="Legenda Bentuk Aset 3D" style="display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;padding:7px 12px;margin:-6px 0 12px;border-radius:8px;background:var(--color-surface-soft);border:1px solid var(--color-border-subtle);font-size:11px;font-weight:600;color:var(--color-ink-muted, var(--color-muted));">
            <span style="display:inline-flex;align-items:center;gap:5px;"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="3" y="2.5" width="10" height="7" rx="1.2" fill="#0ea5e9" stroke="#0284c7" stroke-width="1"/><path d="M1.5 11.5h13l-1 2h-11l-1-2z" fill="#64748b"/></svg><span><strong style="color:var(--color-ink, inherit);">Laptop</strong> = Client/User</span></span>
            <span style="display:inline-flex;align-items:center;gap:5px;"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="3.5" y="1.5" width="9" height="13" rx="1.4" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1"/><line x1="5.5" y1="4.5" x2="10.5" y2="4.5" stroke="#e0f2fe" stroke-width="1.2"/><line x1="5.5" y1="7.5" x2="10.5" y2="7.5" stroke="#e0f2fe" stroke-width="1.2"/><line x1="5.5" y1="10.5" x2="10.5" y2="10.5" stroke="#e0f2fe" stroke-width="1.2"/></svg><span><strong style="color:var(--color-ink, inherit);">Tower</strong> = Server/API</span></span>
            <span style="display:inline-flex;align-items:center;gap:5px;"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><ellipse cx="8" cy="4" rx="5" ry="2.2" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1"/><path d="M3 4v8c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2V4" fill="#2563eb" stroke="#1d4ed8" stroke-width="1"/><path d="M3 8c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2" stroke="#93c5fd" stroke-width="1"/></svg><span><strong style="color:var(--color-ink, inherit);">Silinder</strong> = Database</span></span>
            <span style="display:inline-flex;align-items:center;gap:5px;"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="3.5" y="3.5" width="9" height="9" rx="1.5" fill="#ec4899" stroke="#9d174d" stroke-width="1"/><rect x="5.5" y="5.5" width="5" height="5" rx="0.6" fill="#0f172a"/><path d="M6 1.5v2M10 1.5v2M6 12.5v2M10 12.5v2M1.5 6h2M1.5 10h2M12.5 6h2M12.5 10h2" stroke="#f59e0b" stroke-width="1.2" stroke-linecap="round"/></svg><span><strong style="color:var(--color-ink, inherit);">Chip</strong> = Redis Cache</span></span>
            <span style="display:inline-flex;align-items:center;gap:5px;"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.5L13.5 3.8v4.2c0 3.2-2.4 5.4-5.5 6.5-3.1-1.1-5.5-3.3-5.5-6.5V3.8L8 1.5z" fill="#8b5cf6" stroke="#5b21b6" stroke-width="1"/><path d="M5.8 8l1.6 1.6L10.6 6.2" stroke="#ecfdf5" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span><strong style="color:var(--color-ink, inherit);">Gerbang</strong> = Limiter/Breaker</span></span>
            <span style="display:inline-flex;align-items:center;gap:5px;"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="1.5" y="4.5" width="13" height="7" rx="3.5" fill="#a855f7" stroke="#6b21a8" stroke-width="1"/><rect x="4" y="6.6" width="2.4" height="2.8" rx="0.6" fill="#38bdf8"/><rect x="7.2" y="6.6" width="2.4" height="2.8" rx="0.6" fill="#34d399"/><rect x="10.4" y="6.6" width="2.2" height="2.8" rx="0.6" fill="#fbbf24"/></svg><span><strong style="color:var(--color-ink, inherit);">Pipa</strong> = Queue/Kafka</span></span>
          </div>

          <!-- Live Queuing Telemetry HUD -->
          <div class="sim-telemetry-grid">
            <div class="sim-metric-box">
              <span class="sim-metric-label">Status Kausal</span>
              <strong class="sim-metric-val" id="simMetricStatus">NORMAL</strong>
            </div>
            <div class="sim-metric-box">
              <span class="sim-metric-label">Throughput Efektif</span>
              <strong class="sim-metric-val" id="simMetricThroughput">0 RPS</strong>
            </div>
            <div class="sim-metric-box">
              <span class="sim-metric-label">Est. Latensi P99 (SLA &le; ${scenario.slaTargetP99Ms}ms)</span>
              <strong class="sim-metric-val" id="simMetricP99">0 ms</strong>
            </div>
            <div class="sim-metric-box">
              <span class="sim-metric-label" id="simMetricFourthLabel">Dampak / Antrean</span>
              <strong class="sim-metric-val" id="simMetricFourthVal">0</strong>
            </div>
          </div>

          <!-- Visual Causality Legend -->
          <div class="sim-legend-bar">
            <span class="sim-legend-item"><i style="background:#38bdf8;"></i> Normal (Load &le; 80%)</span>
            <span class="sim-legend-item"><i style="background:#f59e0b;"></i> Warning / Coalescing</span>
            <span class="sim-legend-item"><i style="background:#ef4444;"></i> Fail-Fast Reject / Overload &gt; 100%</span>
            <span class="sim-legend-item"><i style="background:#10b981;"></i> Fallback / Terlindungi</span>
          </div>
        </div>
      `;

      this.canvas = this.mountEl.querySelector('#simIsoCanvas');
      this.ctx = this.canvas.getContext('2d');
      this.updateHeaderControls();
    }

    getOverrideKey(nodeId) {
      return `${this.scenarioId}:${this.archMode}:${nodeId}`;
    }

    resetSimulationState() {
      const topology = this.getCurrentTopology();
      this.nodeStates.clear();
      topology.nodes.forEach(baseNode => {
        const override = this.customNodeOverrides.get(this.getOverrideKey(baseNode.id));
        const node = override
          ? {
              ...baseNode,
              baseLabel: baseNode.label,
              label: override.short,
              capacity: override.capacity,
              customShape: override.shape,
              customAccent: override.accent,
              stackId: override.id,
              stackName: override.name,
              stackAnalogy: override.analogy
            }
          : { ...baseNode, baseLabel: baseNode.label };

        this.nodeStates.set(node.id, {
          node,
          incomingRps: 0,
          effectiveCap: node.capacity,
          loadRatio: 0,
          queueDepth: 0,
          status: 'NORMAL',
          pulsePhase: 0,
          screenPos: { x: 0, y: 0 },
          centerPos: { x: 0, y: 0 }
        });
      });

      if (this.selectedNodeId && !this.nodeStates.has(this.selectedNodeId)) {
        this.selectedNodeId = null;
      }

      this.packets = [];
      this.lostEventsCount = 0;
      this.rejectedCount = 0;
      this.breakerState = 'CLOSED';
      this.breakerTimer = 0;
      this.cacheExpiredTimer = this.scenarioId === 'cache_stampede' ? 4.5 : 0;
      this.taxDegraded = true;
      this.networkGlitch = true;
      this.gcPauseActive = true;
      this.renderMixerUI();
    }

    applyStackToNode(nodeId, stackId) {
      const st = this.nodeStates.get(nodeId);
      if (!st) return;
      const group = getStackGroupForRole(st.node.role);
      const list = TECH_STACK_CATALOG[group] || [];
      const stack = list.find(item => item.id === stackId);
      if (!stack) return;

      this.customNodeOverrides.set(this.getOverrideKey(nodeId), stack);
      st.node.label = stack.short;
      st.node.capacity = stack.capacity;
      st.node.customShape = stack.shape;
      st.node.customAccent = stack.accent;
      st.node.stackId = stack.id;
      st.node.stackName = stack.name;
      st.node.stackAnalogy = stack.analogy;
      st.effectiveCap = stack.capacity;
      st.loadRatio = stack.capacity > 0 ? st.incomingRps / stack.capacity : 0;
      if (st.loadRatio <= 1.0) st.queueDepth = Math.min(st.queueDepth, 2);

      this.renderMixerUI();
      this.updateInspector();
    }

    resetStackOverrides() {
      const prefix = `${this.scenarioId}:${this.archMode}:`;
      for (const key of Array.from(this.customNodeOverrides.keys())) {
        if (key.startsWith(prefix)) this.customNodeOverrides.delete(key);
      }
      const topology = this.getCurrentTopology();
      topology.nodes.forEach(baseNode => {
        const st = this.nodeStates.get(baseNode.id);
        if (!st) return;
        st.node = { ...baseNode, baseLabel: baseNode.label };
        st.effectiveCap = baseNode.capacity;
        st.loadRatio = baseNode.capacity > 0 ? st.incomingRps / baseNode.capacity : 0;
      });
      this.renderMixerUI();
      this.updateInspector();
    }

    findNodeAtCanvasPoint(mx, my) {
      let closest = null;
      let minDist = Math.max(34, Math.min(76, 48 * this.userZoom));
      for (const [id, st] of this.nodeStates.entries()) {
        const dTop = Math.hypot(mx - st.screenPos.x, my - (st.screenPos.y - 14));
        const dMid = st.centerPos ? Math.hypot(mx - st.centerPos.x, my - st.centerPos.y) : Infinity;
        const d = Math.min(dTop, dMid);
        if (d < minDist) {
          minDist = d;
          closest = id;
        }
      }
      return closest;
    }

    setZoom(nextZoom) {
      this.userZoom = Math.max(0.55, Math.min(1.85, Math.round(nextZoom * 100) / 100));
      this.updateZoomLabel();
    }

    resetCamera() {
      this.userZoom = 1.0;
      this.panX = 0;
      this.panY = 0;
      this.updateZoomLabel();
    }

    updateZoomLabel() {
      const btn = this.mountEl.querySelector('#simZoomResetBtn');
      if (btn) btn.textContent = `${Math.round(this.userZoom * 100)}%`;
    }

    renderMixerUI() {
      const barEl = this.mountEl.querySelector('#simMixerBar');
      const trayEl = this.mountEl.querySelector('#simSwapTray');
      if (!barEl || !trayEl) return;

      const topo = this.getCurrentTopology();
      const prefix = `${this.scenarioId}:${this.archMode}:`;
      let hasCustom = false;
      for (const key of this.customNodeOverrides.keys()) {
        if (key.startsWith(prefix)) { hasCustom = true; break; }
      }

      const pillsHtml = topo.nodes.map(baseNode => {
        const st = this.nodeStates.get(baseNode.id);
        const node = st ? st.node : baseNode;
        const isSelected = this.selectedNodeId === baseNode.id;
        const isSwapped = Boolean(node.stackId);
        const dotColor = node.customAccent || '#2563eb';
        const rolePrefix = node.baseLabel || baseNode.label;
        const display = isSwapped ? `${rolePrefix.split(' ')[0]}: ${node.label}` : node.label;
        return `
          <button type="button" class="sim-mixer-node-btn ${isSelected ? 'is-selected' : ''} ${isSwapped ? 'is-swapped' : ''}" data-sim-mixer-node="${baseNode.id}" title="Klik untuk ganti tech stack ${rolePrefix}">
            <span class="sim-mixer-dot" style="background:${dotColor};"></span>
            <span>${display}</span>
          </button>
        `;
      }).join('');

      barEl.innerHTML = `
        <span class="sim-mixer-label">Mix &amp; Match Stack:</span>
        <div class="sim-mixer-pills">${pillsHtml}</div>
        ${hasCustom ? '<button type="button" class="sim-mixer-reset-btn" id="simMixerResetBtn">↺ Reset Default</button>' : '<span class="sim-mixer-hint">Klik objek 3D atau node untuk swap stack</span>'}
      `;

      if (!this.selectedNodeId || !this.nodeStates.has(this.selectedNodeId)) {
        trayEl.hidden = true;
        trayEl.innerHTML = '';
        return;
      }

      const st = this.nodeStates.get(this.selectedNodeId);
      const group = getStackGroupForRole(st.node.role);
      const groupMeta = STACK_GROUP_META[group] || { label: 'Tech Stack' };
      const options = TECH_STACK_CATALOG[group] || [];
      const activeShape = st.node.customShape || getDefaultShapeForRole(st.node.role);
      const capText = st.node.capacity >= 1000 ? `${(st.node.capacity / 1000).toFixed(1)}k RPS` : `${st.node.capacity} RPS`;

      const chipsHtml = options.map(opt => {
        const isActive = st.node.stackId === opt.id;
        const optCap = opt.capacity >= 1000 ? `${(opt.capacity / 1000).toFixed(1)}k RPS` : `${opt.capacity} RPS`;
        const shapeTag = SHAPE_LABELS[opt.shape] || opt.shape;
        return `
          <button type="button" class="sim-stack-chip ${isActive ? 'active' : ''}" data-sim-stack-id="${opt.id}" data-sim-target-node="${st.node.id}" title="${opt.analogy}">
            <span class="sim-stack-chip-top">
              <i class="sim-stack-dot" style="background:${opt.accent};"></i>
              <strong>${opt.name}</strong>
            </span>
            <span class="sim-stack-chip-meta">
              <span>${optCap}</span>
              <span class="sim-stack-shape-tag">${shapeTag}</span>
            </span>
          </button>
        `;
      }).join('');

      trayEl.hidden = false;
      trayEl.innerHTML = `
        <div class="sim-swap-tray-head">
          <div class="sim-swap-tray-title">
            <span class="sim-swap-badge">${groupMeta.label}</span>
            <strong>${st.node.baseLabel || st.node.label}</strong>
            <span class="sim-swap-current">Aktif: <b>${st.node.stackName || st.node.label}</b> (${capText} &middot; ${SHAPE_LABELS[activeShape] || activeShape})</span>
          </div>
          <button type="button" class="sim-swap-close" id="simSwapCloseBtn" aria-label="Tutup panel ganti stack">&times;</button>
        </div>
        ${st.node.stackAnalogy ? `<p class="sim-swap-analogy">${st.node.stackAnalogy}</p>` : ''}
        <div class="sim-stack-chips">${chipsHtml}</div>
      `;
    }

    bindEvents() {
      this.mountEl.addEventListener('click', e => {
        const scBtn = e.target.closest('[data-sim-scenario]');
        if (scBtn) {
          this.scenarioId = scBtn.dataset.simScenario;
          const sc = this.getCurrentScenario();
          this.incomingRps = sc.defaultRps;
          this.userZoom = 1.0;
          this.panX = 0;
          this.panY = 0;
          this.renderShell();
          this.resetSimulationState();
          this.handleResize();
          return;
        }

        const archBtn = e.target.closest('[data-sim-arch]');
        if (archBtn) {
          this.archMode = archBtn.dataset.simArch;
          this.userZoom = 1.0;
          this.panX = 0;
          this.panY = 0;
          this.renderShell();
          this.resetSimulationState();
          this.handleResize();
          return;
        }

        if (e.target.closest('#simZoomInBtn')) {
          this.setZoom(this.userZoom + 0.15);
          return;
        }

        if (e.target.closest('#simZoomOutBtn')) {
          this.setZoom(this.userZoom - 0.15);
          return;
        }

        if (e.target.closest('#simZoomResetBtn')) {
          this.resetCamera();
          return;
        }

        if (e.target.id === 'simPlayPauseBtn') {
          this.running = !this.running;
          e.target.textContent = this.running ? '⏸ Pause' : '▶ Resume';
          return;
        }

        if (e.target.id === 'simTriggerActionBtn') {
          this.triggerScenarioAction();
          return;
        }

        const mixerNodeBtn = e.target.closest('[data-sim-mixer-node]');
        if (mixerNodeBtn) {
          const id = mixerNodeBtn.dataset.simMixerNode;
          this.selectedNodeId = this.selectedNodeId === id ? null : id;
          this.renderMixerUI();
          return;
        }

        const stackChip = e.target.closest('[data-sim-stack-id]');
        if (stackChip) {
          this.applyStackToNode(stackChip.dataset.simTargetNode, stackChip.dataset.simStackId);
          return;
        }

        if (e.target.id === 'simMixerResetBtn') {
          this.resetStackOverrides();
          return;
        }

        if (e.target.id === 'simSwapCloseBtn') {
          this.selectedNodeId = null;
          this.renderMixerUI();
          return;
        }

        if (e.target === this.canvas) {
          if (this.suppressNextClick) {
            this.suppressNextClick = false;
            return;
          }
          const rect = this.canvas.getBoundingClientRect();
          const hit = this.findNodeAtCanvasPoint(e.clientX - rect.left, e.clientY - rect.top);
          this.selectedNodeId = hit === this.selectedNodeId ? null : hit;
          this.renderMixerUI();
        }
      });

      this.mountEl.addEventListener('input', e => {
        if (e.target.id === 'simRpsSlider') {
          this.incomingRps = Number(e.target.value);
          const disp = this.mountEl.querySelector('#simRpsDisplay');
          if (disp) disp.textContent = `${this.incomingRps.toLocaleString('id-ID')} RPS`;
        }
      });

      this.mountEl.addEventListener('mousedown', e => {
        if (e.target !== this.canvas || e.button !== 0) return;
        this.isDragging = true;
        this.dragMoved = false;
        this.dragStartX = e.clientX;
        this.dragStartY = e.clientY;
        this.panStartX = this.panX;
        this.panStartY = this.panY;
      });

      this._windowMouseMoveHandler = e => {
        if (!this.isDragging) return;
        const dx = e.clientX - this.dragStartX;
        const dy = e.clientY - this.dragStartY;
        if (!this.dragMoved && Math.hypot(dx, dy) > 5) {
          this.dragMoved = true;
        }
        if (this.dragMoved) {
          this.panX = this.panStartX + dx;
          this.panY = this.panStartY + dy;
          if (this.canvas) this.canvas.style.cursor = 'grabbing';
        }
      };
      window.addEventListener('mousemove', this._windowMouseMoveHandler);

      this._windowMouseUpHandler = () => {
        if (!this.isDragging) return;
        if (this.dragMoved) {
          this.suppressNextClick = true;
        }
        this.isDragging = false;
        this.dragMoved = false;
        if (this.canvas) this.canvas.style.cursor = this.hoveredNodeId ? 'pointer' : 'grab';
      };
      window.addEventListener('mouseup', this._windowMouseUpHandler);

      this.mountEl.addEventListener('touchstart', e => {
        if (e.touches.length === 1 && e.target === this.canvas) {
          const t = e.touches[0];
          this.isDragging = true;
          this.dragMoved = false;
          this.dragStartX = t.clientX;
          this.dragStartY = t.clientY;
          this.panStartX = this.panX;
          this.panStartY = this.panY;
          this.pinchStartDist = 0;
        } else if (e.touches.length === 2 && (e.target === this.canvas || this.isDragging || this.pinchStartDist > 0)) {
          e.preventDefault();
          this.isDragging = false;
          this.dragMoved = true;
          this.suppressNextClick = true;
          this.pinchStartDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          this.pinchStartZoom = this.userZoom;
        }
      }, { passive: false });

      this.mountEl.addEventListener('touchmove', e => {
        if (e.touches.length === 2 && this.pinchStartDist > 0) {
          e.preventDefault();
          const dist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          if (dist > 0) {
            this.setZoom(this.pinchStartZoom * (dist / this.pinchStartDist));
          }
          return;
        }
        if (e.touches.length === 1 && this.isDragging) {
          const t = e.touches[0];
          const dx = t.clientX - this.dragStartX;
          const dy = t.clientY - this.dragStartY;
          if (!this.dragMoved && Math.hypot(dx, dy) > 5) {
            this.dragMoved = true;
          }
          if (this.dragMoved) {
            e.preventDefault();
            this.panX = this.panStartX + dx;
            this.panY = this.panStartY + dy;
          }
        }
      }, { passive: false });

      const endTouch = e => {
        if (e.touches.length < 2) {
          this.pinchStartDist = 0;
        }
        if (e.touches.length === 0) {
          if (this.dragMoved) this.suppressNextClick = true;
          this.isDragging = false;
          this.dragMoved = false;
        }
      };
      this.mountEl.addEventListener('touchend', endTouch);
      this.mountEl.addEventListener('touchcancel', endTouch);

      this.mountEl.addEventListener('mousemove', e => {
        if (!this.canvas || this.isDragging) return;
        const rect = this.canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;

        this.hoveredNodeId = this.findNodeAtCanvasPoint(mx, my);
        this.canvas.style.cursor = this.hoveredNodeId ? 'pointer' : 'grab';
        this.updateInspector();
      });

      this.mountEl.addEventListener('mouseleave', () => {
        this.hoveredNodeId = null;
        this.updateInspector();
      });

      this._resizeHandler = () => this.handleResize();
      window.addEventListener('resize', this._resizeHandler);
    }

    updateHeaderControls() {
      const scenario = this.getCurrentScenario();
      const label4 = this.mountEl.querySelector('#simMetricFourthLabel');
      if (label4) {
        if (this.scenarioId === 'dual_write_outbox') label4.textContent = 'Event Hilang (Drift)';
        else if (this.scenarioId === 'fencing_locks') label4.textContent = 'Double-Debit / Guard';
        else if (this.scenarioId === 'circuit_breaker') label4.textContent = 'Breaker / Antrean';
        else label4.textContent = 'Fail-Fast / Antrean';
      }
      const p99El = this.mountEl.querySelector('#simMetricP99');
      if (p99El && p99El.previousElementSibling) {
        p99El.previousElementSibling.textContent = `Est. Latensi P99 (SLA ≤ ${scenario.slaTargetP99Ms}ms)`;
      }
    }

    triggerScenarioAction() {
      const sc = this.getCurrentScenario();
      if (['flash_sale', 'realtime_fleet', 'sticky_lb_stateless', 'storage_btree_lsm', 'sharding_quorum'].includes(this.scenarioId)) {
        const spikeVal = Math.min(sc.maxRps, Math.round(sc.maxRps * 0.85));
        this.incomingRps = spikeVal;
        const slider = this.mountEl.querySelector('#simRpsSlider');
        const disp = this.mountEl.querySelector('#simRpsDisplay');
        if (slider) slider.value = spikeVal;
        if (disp) disp.textContent = `${spikeVal.toLocaleString('id-ID')} RPS`;
      } else if (this.scenarioId === 'cache_stampede') {
        this.cacheExpiredTimer = 5.0;
      } else if (this.scenarioId === 'circuit_breaker') {
        this.taxDegraded = !this.taxDegraded;
        if (!this.taxDegraded) {
          this.breakerState = 'HALF_OPEN';
          this.breakerTimer = 1.2;
        }
      } else if (this.scenarioId === 'dual_write_outbox') {
        this.networkGlitch = !this.networkGlitch;
      } else if (this.scenarioId === 'fencing_locks') {
        this.gcPauseActive = !this.gcPauseActive;
      } else if (this.scenarioId === 'network_http3' || this.scenarioId === 'observability_otel') {
        this.incomingRps = Math.min(sc.maxRps, Math.round(sc.maxRps * 0.82));
        const slider = this.mountEl.querySelector('#simRpsSlider');
        const disp = this.mountEl.querySelector('#simRpsDisplay');
        if (slider) slider.value = this.incomingRps;
        if (disp) disp.textContent = `${this.incomingRps.toLocaleString('id-ID')} RPS`;
      }
    }

    handleResize() {
      const wrap = this.mountEl.querySelector('#simCanvasWrap');
      if (!wrap || !this.canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = wrap.clientWidth || 600;
      const height = Math.max(300, Math.min(430, Math.round(width * 0.54)));

      this.canvas.width = width * dpr;
      this.canvas.height = height * dpr;
      this.canvas.style.width = `${width}px`;
      this.canvas.style.height = `${height}px`;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.viewW = width;
      this.viewH = height;
    }

    // --- Real Causal Queuing Physics Update ---
    stepPhysics(dt) {
      const topo = this.getCurrentTopology();
      const rps = this.incomingRps;

      if (this.scenarioId === 'cache_stampede') {
        if (this.cacheExpiredTimer > 0) this.cacheExpiredTimer = Math.max(0, this.cacheExpiredTimer - dt);
        else if (Math.random() < dt * 0.14) this.cacheExpiredTimer = 4.0;
      }

      if (this.scenarioId === 'circuit_breaker' && this.archMode === 'handled') {
        if (this.taxDegraded) {
          this.breakerTimer += dt;
          if (this.breakerState === 'CLOSED' && this.breakerTimer > 1.2) { this.breakerState = 'OPEN'; this.breakerTimer = 0; }
          else if (this.breakerState === 'OPEN' && this.breakerTimer > 3.5) { this.breakerState = 'HALF_OPEN'; this.breakerTimer = 0; }
          else if (this.breakerState === 'HALF_OPEN' && this.breakerTimer > 0.9) { this.breakerState = 'OPEN'; this.breakerTimer = 0; }
        } else {
          this.breakerState = 'CLOSED';
          this.breakerTimer = 0;
        }
      }

      let dbQueueTotal = 0;
      let rejectedRps = 0;
      let throughputRps = rps;
      let estP99 = 45;
      let globalStatus = 'NORMAL';

      if (this.scenarioId === 'flash_sale') {
        if (this.archMode === 'unhandled') {
          this.updateNodeLoad('client', rps, dt);
          this.updateNodeLoad('app', rps, dt);
          const dbSt = this.updateNodeLoad('db', rps, dt);
          dbQueueTotal = dbSt.queueDepth;
          throughputRps = Math.min(rps, dbSt.effectiveCap);
          estP99 = 65 + (dbSt.loadRatio > 0.8 ? Math.pow(dbSt.loadRatio, 2.5) * 420 : 20) + dbSt.queueDepth * 35;
          globalStatus = dbSt.loadRatio > 1.0 ? 'SATURATED / OVERLOAD' : (dbSt.loadRatio > 0.8 ? 'HIGH LOAD' : 'NORMAL');
        } else {
          this.updateNodeLoad('client', rps, dt);
          const gateSt = this.updateNodeLoad('gate', rps, dt);
          const admitted = Math.min(rps, gateSt.effectiveCap);
          rejectedRps = Math.max(0, rps - gateSt.effectiveCap);
          this.updateNodeLoad('redis', admitted, dt);
          const kafkaSt = this.updateNodeLoad('kafka', admitted, dt);
          const dbSt = this.updateNodeLoad('db', Math.min(admitted, kafkaSt.node.maxDrainRate || 1250), dt);
          dbQueueTotal = dbSt.queueDepth;
          throughputRps = admitted;
          estP99 = 28 + gateSt.loadRatio * 45 + (rejectedRps > 0 ? 15 : 0);
          globalStatus = rejectedRps > 0 ? 'FAIL-FAST ACTIVE' : 'NORMAL';
        }
      } else if (this.scenarioId === 'cache_stampede') {
        const exp = this.cacheExpiredTimer > 0;
        this.updateNodeLoad('client', rps, dt);
        this.updateNodeLoad('app', rps, dt);
        if (this.archMode === 'unhandled') {
          this.updateNodeLoad('redis', exp ? rps * 0.1 : rps, dt);
          const dbSt = this.updateNodeLoad('db', exp ? rps : rps * 0.03, dt);
          dbQueueTotal = dbSt.queueDepth;
          throughputRps = exp ? Math.min(rps, dbSt.effectiveCap) : rps;
          estP99 = exp ? 140 + Math.pow(Math.max(1, dbSt.loadRatio), 2.5) * 620 + dbSt.queueDepth * 40 : 24;
          if (dbSt.loadRatio > 1.0) globalStatus = 'SATURATED / OVERLOAD';
        } else {
          this.updateNodeLoad('redis', exp ? rps * 0.1 : rps, dt);
          const dbSt = this.updateNodeLoad('db', exp ? 40 : rps * 0.02, dt);
          const appSt = this.nodeStates.get('app');
          if (appSt) appSt.status = exp ? 'COALESCING' : 'NORMAL';
          dbQueueTotal = dbSt.queueDepth;
          throughputRps = rps;
          estP99 = exp ? 52 : 22;
          globalStatus = exp ? 'COALESCING (Singleflight)' : 'NORMAL';
        }
      } else if (this.scenarioId === 'circuit_breaker') {
        this.updateNodeLoad('client', rps, dt);
        const taxCap = this.taxDegraded ? 260 : 4500;
        if (this.archMode === 'unhandled') {
          const taxSt = this.updateNodeLoad('tax', rps, dt, taxCap);
          const coCap = this.taxDegraded ? Math.max(300, 5000 * (taxCap / rps)) : 5000;
          const coSt = this.updateNodeLoad('checkout', rps, dt, coCap);
          dbQueueTotal = coSt.queueDepth + taxSt.queueDepth;
          throughputRps = Math.min(rps, taxCap);
          estP99 = this.taxDegraded ? 4800 + coSt.queueDepth * 90 : 65;
          globalStatus = this.taxDegraded ? 'CASCADING OVERLOAD' : 'NORMAL';
        } else {
          this.updateNodeLoad('checkout', rps, dt);
          const brSt = this.updateNodeLoad('breaker', rps, dt);
          if (brSt) brSt.status = this.breakerState === 'OPEN' ? 'FAIL-FAST' : 'NORMAL';
          const toTax = this.breakerState === 'OPEN' ? 0 : (this.breakerState === 'HALF_OPEN' ? 120 : rps);
          this.updateNodeLoad('tax', toTax, dt, taxCap);
          this.updateNodeLoad('fallback', rps - toTax, dt);
          throughputRps = rps;
          estP99 = this.breakerState === 'OPEN' ? 42 : 75;
          globalStatus = this.breakerState === 'OPEN' ? 'BREAKER OPEN (FALLBACK)' : (this.breakerState === 'HALF_OPEN' ? 'HALF-OPEN PROBE' : 'NORMAL');
        }
      } else if (this.scenarioId === 'dual_write_outbox') {
        this.updateNodeLoad('client', rps, dt);
        this.updateNodeLoad('api', rps, dt);
        this.updateNodeLoad('db', rps, dt);
        if (this.archMode === 'unhandled') {
          const lossRate = this.networkGlitch ? 0.2 : 0;
          this.updateNodeLoad('kafka', rps * (1 - lossRate), dt);
          if (this.networkGlitch) this.lostEventsCount += rps * lossRate * dt;
          throughputRps = rps * (1 - lossRate);
          estP99 = 68;
          globalStatus = this.networkGlitch ? 'DATA DRIFT (LOSSY)' : 'NORMAL';
        } else {
          this.updateNodeLoad('cdc', rps, dt);
          this.updateNodeLoad('kafka', rps, dt);
          throughputRps = rps;
          estP99 = 84;
          globalStatus = 'ACID SYNCED (0 LOSS)';
        }
      } else if (this.scenarioId === 'network_http3') {
        this.updateNodeLoad('client', rps, dt);
        if (this.archMode === 'unhandled') {
          this.updateNodeLoad('dns', rps, dt);
          const appSt = this.updateNodeLoad('app', rps, dt);
          dbQueueTotal = appSt.queueDepth;
          throughputRps = Math.min(rps, appSt.effectiveCap);
          estP99 = 85 + (appSt.loadRatio > 0.8 ? Math.pow(appSt.loadRatio, 2.2) * 320 : 20);
          globalStatus = appSt.loadRatio > 1.0 ? 'HoL BLOCKING & CPU TLS' : 'NORMAL';
        } else {
          this.updateNodeLoad('edge', rps, dt);
          const a1 = this.updateNodeLoad('app1', rps * 0.5, dt);
          this.updateNodeLoad('app2', rps * 0.5, dt);
          throughputRps = rps;
          estP99 = 24 + a1.loadRatio * 30;
          globalStatus = 'QUIC 0-RTT & OFFLOADED';
        }
      } else if (this.scenarioId === 'realtime_fleet') {
        this.updateNodeLoad('client', rps, dt);
        if (this.archMode === 'unhandled') {
          const lbSt = this.updateNodeLoad('lb', rps, dt);
          const apiSt = this.updateNodeLoad('api', rps, dt);
          dbQueueTotal = lbSt.queueDepth + apiSt.queueDepth;
          throughputRps = Math.min(rps, apiSt.effectiveCap);
          estP99 = 95 + (apiSt.loadRatio > 0.85 ? Math.pow(apiSt.loadRatio, 2.3) * 350 : 30);
          globalStatus = apiSt.loadRatio > 1.0 ? 'POLLING OVERLOAD' : 'NORMAL';
        } else {
          this.updateNodeLoad('grpc', rps, dt);
          this.updateNodeLoad('geo', rps, dt);
          this.updateNodeLoad('sse', rps * 0.35, dt);
          throughputRps = rps;
          estP99 = 38;
          globalStatus = 'gRPC + HTTP/2 SSE OPTIMAL';
        }
      } else if (this.scenarioId === 'sticky_lb_stateless') {
        this.updateNodeLoad('client', rps, dt);
        this.updateNodeLoad('lb', rps, dt);
        if (this.archMode === 'unhandled') {
          // 92% of NAT users hit App-1, 4% each to App-2 and App-3!
          const a1 = this.updateNodeLoad('app1', rps * 0.92, dt);
          this.updateNodeLoad('app2', rps * 0.04, dt);
          this.updateNodeLoad('app3', rps * 0.04, dt);
          dbQueueTotal = a1.queueDepth;
          throughputRps = Math.min(rps, a1.effectiveCap / 0.92);
          estP99 = 50 + (a1.loadRatio > 1.0 ? Math.pow(a1.loadRatio, 2.4) * 410 : 25);
          globalStatus = a1.loadRatio > 1.0 ? 'HOTSPOT APP-1 OVERLOAD' : 'UNBALANCED';
        } else {
          const a1 = this.updateNodeLoad('app1', rps / 3, dt);
          this.updateNodeLoad('app2', rps / 3, dt);
          this.updateNodeLoad('app3', rps / 3, dt);
          this.updateNodeLoad('redis', rps, dt);
          dbQueueTotal = a1.queueDepth;
          throughputRps = rps;
          estP99 = 34 + a1.loadRatio * 28;
          globalStatus = 'BALANCED (LEAST CONN)';
        }
      } else if (this.scenarioId === 'storage_btree_lsm') {
        this.updateNodeLoad('client', rps, dt);
        this.updateNodeLoad('ingest', rps, dt);
        if (this.archMode === 'unhandled') {
          const dbSt = this.updateNodeLoad('db', rps, dt);
          dbQueueTotal = dbSt.queueDepth;
          throughputRps = Math.min(rps, dbSt.effectiveCap);
          estP99 = 60 + (dbSt.loadRatio > 0.8 ? Math.pow(dbSt.loadRatio, 2.4) * 390 : 25);
          globalStatus = dbSt.loadRatio > 1.0 ? 'DISK I/O SATURATED' : 'NORMAL';
        } else {
          this.updateNodeLoad('mem', rps, dt);
          this.updateNodeLoad('sstable', rps * 0.65, dt);
          throughputRps = rps;
          estP99 = 26;
          globalStatus = 'LSM SEQUENTIAL APPEND';
        }
      } else if (this.scenarioId === 'sharding_quorum') {
        this.updateNodeLoad('client', rps, dt);
        this.updateNodeLoad('router', rps, dt);
        if (this.archMode === 'unhandled') {
          const s1 = this.updateNodeLoad('s1', rps * 0.9, dt);
          this.updateNodeLoad('s2', rps * 0.1, dt);
          dbQueueTotal = s1.queueDepth;
          throughputRps = Math.min(rps, s1.effectiveCap / 0.9);
          estP99 = 55 + (s1.loadRatio > 1.0 ? Math.pow(s1.loadRatio, 2.3) * 370 : 20);
          globalStatus = s1.loadRatio > 1.0 ? 'SHARD-1 HOTSPOT' : 'NORMAL';
        } else {
          const s1 = this.updateNodeLoad('s1', rps / 3, dt);
          this.updateNodeLoad('s2', rps / 3, dt);
          this.updateNodeLoad('s3', rps / 3, dt);
          throughputRps = rps;
          estP99 = 38 + s1.loadRatio * 24;
          globalStatus = 'SHARDED + QUORUM R+W>N';
        }
      } else if (this.scenarioId === 'fencing_locks') {
        this.updateNodeLoad('client', rps, dt);
        if (this.archMode === 'unhandled') {
          this.updateNodeLoad('w1', rps * 0.5, dt);
          this.updateNodeLoad('w2', rps * 0.5, dt);
          this.updateNodeLoad('db', rps, dt);
          if (this.gcPauseActive) this.lostEventsCount += (rps * 0.08) * dt;
          throughputRps = rps;
          estP99 = 90;
          globalStatus = this.gcPauseActive ? 'GC PAUSE DOUBLE-DEBIT' : 'NORMAL';
        } else {
          this.updateNodeLoad('lock', rps, dt);
          this.updateNodeLoad('w1', rps * 0.35, dt);
          this.updateNodeLoad('w2', rps * 0.65, dt);
          const dbSt = this.updateNodeLoad('db', rps * 0.65, dt);
          if (dbSt && this.gcPauseActive) rejectedRps = rps * 0.35;
          throughputRps = rps * 0.65;
          estP99 = 54;
          globalStatus = this.gcPauseActive ? 'TOKEN #33 REJECTED (SAFE)' : 'NORMAL';
        }
      } else if (this.scenarioId === 'observability_otel') {
        this.updateNodeLoad('client', rps, dt);
        if (this.archMode === 'unhandled') {
          this.updateNodeLoad('svcA', rps, dt);
          const bSt = this.updateNodeLoad('svcB', rps, dt);
          const dbSt = this.updateNodeLoad('db', rps, dt);
          dbQueueTotal = bSt.queueDepth + dbSt.queueDepth;
          throughputRps = Math.min(rps, dbSt.effectiveCap);
          estP99 = 110 + (dbSt.loadRatio > 0.85 ? Math.pow(dbSt.loadRatio, 2.2) * 540 : 40);
          globalStatus = dbSt.loadRatio > 1.0 ? 'BLIND N+1 BOTTLENECK' : 'NORMAL';
        } else {
          const wafSt = this.updateNodeLoad('waf', rps, dt);
          const cleanRps = Math.min(rps, wafSt.effectiveCap * 0.85);
          rejectedRps = Math.max(0, rps - cleanRps);
          this.updateNodeLoad('v1', cleanRps * 0.95, dt);
          this.updateNodeLoad('v2', cleanRps * 0.05, dt);
          this.updateNodeLoad('otel', cleanRps, dt);
          throughputRps = cleanRps;
          estP99 = 46;
          globalStatus = 'WAF + OTel TRACE + CANARY 5%';
        }
      }

      // Packet Spawning proportional to RPS
      const visualSpawnRate = Math.min(48, Math.max(4, rps / 220));
      this.spawnAccumulator += visualSpawnRate * dt;
      while (this.spawnAccumulator >= 1) {
        this.spawnAccumulator -= 1;
        this.spawnPacket(topo);
      }

      this.updatePackets(dt, topo);
      this.updateTelemetryHUD(globalStatus, throughputRps, estP99, dbQueueTotal, rejectedRps);
    }

    updateNodeLoad(nodeId, incomingRps, dt, overrideCapacity = null) {
      const st = this.nodeStates.get(nodeId);
      if (!st) return { loadRatio: 0, queueDepth: 0, effectiveCap: 1000 };
      const cap = overrideCapacity !== null ? overrideCapacity : st.node.capacity;
      st.effectiveCap = cap;
      st.incomingRps = incomingRps;
      st.loadRatio = cap > 0 ? incomingRps / cap : 0;

      if (st.loadRatio > 1.0) {
        const excess = Math.min(30, (st.loadRatio - 1.0) * 6);
        st.queueDepth = Math.min(18, st.queueDepth + excess * dt);
        st.status = 'OVERLOAD';
        st.pulsePhase += dt * 7;
      } else {
        st.queueDepth = Math.max(0, st.queueDepth - 4.5 * dt);
        st.status = st.loadRatio > 0.8 ? 'WARNING' : 'NORMAL';
        st.pulsePhase = 0;
      }

      if (st.node.role === 'rate_limiter' && st.loadRatio > 1.0) {
        st.status = 'FAIL-FAST';
        st.queueDepth = 0;
      }
      return st;
    }

    spawnPacket(topo) {
      const startNode = topo.nodes[0];
      if (!startNode) return;
      this.packets.push({
        fromId: startNode.id,
        toId: topo.edges[0]?.to,
        t: 0,
        color: '#38bdf8',
        rejected: false,
        coalesced: false,
        lost: false,
        size: 4.5
      });
    }

    updatePackets(dt, topo) {
      const nextPackets = [];

      for (const p of this.packets) {
        const targetState = this.nodeStates.get(p.toId);
        let speed = 1.35;
        if (targetState && !p.rejected) {
          if (targetState.loadRatio > 1.0 && targetState.node.role !== 'rate_limiter') {
            speed = Math.max(0.28, 1.2 / targetState.loadRatio);
          } else if (targetState.loadRatio > 0.75) {
            speed = 1.05;
          }
        }
        if (p.rejected) speed = 1.9;

        p.t += speed * dt;

        if (p.lost && p.t >= 0.55) continue;

        if (p.t >= 1.0) {
          if (p.rejected) continue;
          const currentId = p.toId;
          const st = this.nodeStates.get(currentId);

          // 1. Rate Limiter / WAF Fail-Fast Bounce
          if (st && st.node.role === 'rate_limiter' && (st.loadRatio > 1.0 || (this.scenarioId === 'observability_otel' && Math.random() < 0.18))) {
            const rejectChance = st.loadRatio > 1.0 ? (st.incomingRps - st.effectiveCap) / st.incomingRps : 0.18;
            if (Math.random() < rejectChance) {
              p.rejected = true;
              p.color = '#ef4444';
              const prev = p.fromId;
              p.fromId = currentId;
              p.toId = prev;
              p.t = 0;
              nextPackets.push(p);
              continue;
            }
          }

          // 2. Cache Stampede
          if (this.scenarioId === 'cache_stampede' && currentId === 'app') {
            if (this.cacheExpiredTimer <= 0) {
              nextPackets.push({ fromId: 'app', toId: 'redis', t: 0, color: '#38bdf8', size: 4.5 });
            } else if (this.archMode === 'unhandled') {
              nextPackets.push({ fromId: 'app', toId: 'db', t: 0, color: '#f97316', size: 4.5 });
            } else if (Math.random() < 0.05) {
              nextPackets.push({ fromId: 'app', toId: 'db', t: 0, color: '#facc15', size: 7.5, coalesced: true });
            }
            continue;
          }

          // 3. Circuit Breaker
          if (this.scenarioId === 'circuit_breaker' && currentId === 'breaker') {
            if (this.breakerState === 'OPEN' || (this.breakerState === 'HALF_OPEN' && Math.random() > 0.1)) {
              nextPackets.push({ fromId: 'breaker', toId: 'fallback', t: 0, color: '#10b981', size: 4.5 });
            } else {
              nextPackets.push({ fromId: 'breaker', toId: 'tax', t: 0, color: this.taxDegraded ? '#ef4444' : '#38bdf8', size: 4.5 });
            }
            continue;
          }

          // 4. Dual-Write Split
          if (this.scenarioId === 'dual_write_outbox' && this.archMode === 'unhandled' && currentId === 'api') {
            nextPackets.push({ fromId: 'api', toId: 'db', t: 0, color: '#38bdf8', size: 4.2 });
            const isDropped = this.networkGlitch && Math.random() < 0.25;
            nextPackets.push({ fromId: 'api', toId: 'kafka', t: 0, color: isDropped ? '#ef4444' : '#a855f7', lost: isDropped, size: 4.2 });
            continue;
          }

          // 5. Sticky LB NAT Hotspot vs Least Conn
          if (this.scenarioId === 'sticky_lb_stateless' && currentId === 'lb') {
            let target = 'app1';
            if (this.archMode === 'unhandled') {
              const r = Math.random();
              target = r < 0.92 ? 'app1' : (r < 0.96 ? 'app2' : 'app3');
            } else {
              const targets = ['app1', 'app2', 'app3'];
              target = targets[Math.floor(Math.random() * 3)];
            }
            nextPackets.push({ fromId: 'lb', toId: target, t: 0, color: '#38bdf8', size: 4.5 });
            continue;
          }

          // 6. Sharding Router
          if (this.scenarioId === 'sharding_quorum' && currentId === 'router') {
            const target = this.archMode === 'unhandled'
              ? (Math.random() < 0.9 ? 's1' : 's2')
              : ['s1', 's2', 's3'][Math.floor(Math.random() * 3)];
            nextPackets.push({ fromId: 'router', toId: target, t: 0, color: '#38bdf8', size: 4.5 });
            continue;
          }

          // 7. Fencing Locks (Stale Worker-1 Rejected!)
          if (this.scenarioId === 'fencing_locks') {
            if (this.archMode === 'unhandled' && currentId === 'client') {
              const target = Math.random() < 0.5 ? 'w1' : 'w2';
              nextPackets.push({ fromId: 'client', toId: target, t: 0, color: target === 'w1' && this.gcPauseActive ? '#ef4444' : '#38bdf8', size: 4.5 });
              continue;
            }
            if (this.archMode === 'handled' && currentId === 'lock') {
              const target = Math.random() < 0.35 ? 'w1' : 'w2';
              nextPackets.push({ fromId: 'lock', toId: target, t: 0, color: target === 'w1' ? '#f59e0b' : '#10b981', size: 4.5 });
              continue;
            }
            if (this.archMode === 'handled' && currentId === 'w1' && this.gcPauseActive) {
              // Bounces back rejected by Fencing Guard!
              nextPackets.push({ fromId: 'db', toId: 'w1', t: 0, rejected: true, color: '#ef4444', size: 4.8 });
              continue;
            }
          }

          // 8. HTTP/3 SSL Offload & Canary Routing
          if (this.scenarioId === 'network_http3' && this.archMode === 'handled' && currentId === 'edge') {
            const target = Math.random() < 0.5 ? 'app1' : 'app2';
            nextPackets.push({ fromId: 'edge', toId: target, t: 0, color: '#10b981', size: 4.5 });
            continue;
          }
          if (this.scenarioId === 'observability_otel' && this.archMode === 'handled' && currentId === 'waf') {
            const target = Math.random() < 0.9 ? 'v1' : 'v2';
            nextPackets.push({ fromId: 'waf', toId: target, t: 0, color: target === 'v2' ? '#ec4899' : '#38bdf8', size: 4.5 });
            continue;
          }

          // Default edge forward
          const outEdge = topo.edges.find(e => e.from === currentId);
          if (outEdge) {
            const nextSt = this.nodeStates.get(outEdge.to);
            nextPackets.push({
              fromId: currentId,
              toId: outEdge.to,
              t: 0,
              color: (nextSt && nextSt.loadRatio > 1.0 && nextSt.node.role !== 'rate_limiter') ? '#f97316' : '#38bdf8',
              size: 4.5
            });
          }
        } else {
          nextPackets.push(p);
        }
      }

      this.packets = nextPackets.slice(-140);
    }

    updateTelemetryHUD(status, throughput, p99, dbQueue, rejectedRps) {
      const stEl = this.mountEl.querySelector('#simMetricStatus');
      const tpEl = this.mountEl.querySelector('#simMetricThroughput');
      const p99El = this.mountEl.querySelector('#simMetricP99');
      const f4El = this.mountEl.querySelector('#simMetricFourthVal');

      if (stEl) {
        stEl.textContent = status;
        stEl.className = 'sim-metric-val ' + (
          status.includes('OVERLOAD') || status.includes('DRIFT') || status.includes('HOTSPOT') || status.includes('BLOCKING') || status.includes('DOUBLE') || status.includes('SATURATED') || status.includes('BOTTLENECK') ? 'bad' :
          status.includes('FAIL-FAST') || status.includes('COALESCING') || status.includes('OPEN') || status.includes('REJECTED') ? 'warn' : 'good'
        );
      }
      if (tpEl) tpEl.textContent = `${Math.round(throughput).toLocaleString('id-ID')} RPS`;
      if (p99El) {
        const sla = this.getCurrentScenario().slaTargetP99Ms;
        p99El.textContent = `${Math.round(p99).toLocaleString('id-ID')} ms`;
        p99El.className = 'sim-metric-val ' + (p99 > sla ? 'bad' : 'good');
      }
      if (f4El) {
        if (this.scenarioId === 'dual_write_outbox') {
          f4El.textContent = this.archMode === 'unhandled' ? `${Math.floor(this.lostEventsCount)} Event Hilang` : '0 Hilang (Synced)';
          f4El.className = 'sim-metric-val ' + (this.archMode === 'unhandled' && this.networkGlitch ? 'bad' : 'good');
        } else if (this.scenarioId === 'fencing_locks') {
          f4El.textContent = this.archMode === 'unhandled' ? `${Math.floor(this.lostEventsCount)} Double-Debit!` : `Tolak Token #33 (${Math.round(rejectedRps)}/s)`;
          f4El.className = 'sim-metric-val ' + (this.archMode === 'unhandled' && this.gcPauseActive ? 'bad' : 'good');
        } else if (this.scenarioId === 'circuit_breaker') {
          f4El.textContent = this.archMode === 'handled' ? `${this.breakerState}` : `Queue: ${Math.round(dbQueue * 120)}`;
        } else {
          f4El.textContent = rejectedRps > 0 ? `Reject: ${Math.round(rejectedRps).toLocaleString('id-ID')}/s` : `Antrean: ${Math.round(dbQueue * 150)}`;
        }
      }
    }

    getRoleFriendlyName(role) {
      const names = {
        traffic_source: 'Client / Pengguna (Monitor)',
        stateless_compute: 'Server Aplikasi (Server Rack)',
        external_api: 'External API Server (Cloud Rack)',
        acid_storage: 'Database Utama (Silinder DB)',
        memory_lock: 'Cache / Memori RAM (Chip)',
        rate_limiter: 'Gerbang Proteksi / Rate Limiter',
        circuit_breaker: 'Sekring Circuit Breaker (Gate)',
        load_leveler: 'Antrean Pesan / Pipeline',
        coalescer: 'Pipeline Penggabung (Coalescer)',
        fallback_service: 'Node Cadangan / Replika (✓)'
      };
      return names[role] || role;
    }

    updateInspector() {
      const box = this.mountEl.querySelector('#simInspector');
      if (!box) return;
      if (!this.hoveredNodeId) { box.hidden = true; return; }
      const st = this.nodeStates.get(this.hoveredNodeId);
      if (!st) return;
      box.hidden = false;
      const loadPct = Math.round(st.loadRatio * 100);
      const shapeKey = st.node.customShape || getDefaultShapeForRole(st.node.role);
      const shapeName = SHAPE_LABELS[shapeKey] || this.getRoleFriendlyName(st.node.role);
      box.innerHTML = `
        <strong>${st.node.stackName || st.node.label}</strong>
        <span>Bentuk 3D: ${shapeName}</span>
        <span>Kapasitas: ${st.effectiveCap.toLocaleString('id-ID')} RPS</span>
        <span>Beban: <b style="color:${loadPct > 100 ? '#fb7185' : (loadPct > 80 ? '#f59e0b' : '#10b981')}">${loadPct}%</b></span>
        ${st.node.stackAnalogy ? `<span style="opacity:0.85;font-size:10px;">${st.node.stackAnalogy}</span>` : ''}
        <span style="color:#38bdf8;font-size:10px;font-weight:700;">Klik untuk ganti tech stack</span>
      `;
    }

    // --- Orthographic Isometric 3D Rendering ---

    getCanvasTheme() {
      const isDark = document.body.classList.contains('dark');
      if (isDark) {
        return {
          isDark: true,
          bgInner: '#0f1a36',
          bgOuter: '#060c1d',
          gridLine: 'rgba(56, 189, 248, 0.085)',
          gridAxis: 'rgba(56, 189, 248, 0.16)',
          shadowCore: 'rgba(2, 6, 23, 0.56)',
          shadowMid: 'rgba(2, 6, 23, 0.24)',
          edgeNormal: 'rgba(56, 189, 248, 0.34)',
          edgeFallback: 'rgba(16, 185, 129, 0.52)',
          edgeDanger: 'rgba(239, 68, 68, 0.56)',
          labelBg: 'rgba(11, 19, 43, 0.92)',
          labelText: '#f8fafc',
          labelHoverStroke: '#ffffff',
          packetStroke: 'rgba(255, 255, 255, 0.65)'
        };
      }
      return {
        isDark: false,
        bgInner: '#ffffff',
        bgOuter: '#e8eef7',
        gridLine: 'rgba(15, 23, 42, 0.075)',
        gridAxis: 'rgba(2, 132, 199, 0.16)',
        shadowCore: 'rgba(15, 23, 42, 0.22)',
        shadowMid: 'rgba(15, 23, 42, 0.09)',
        edgeNormal: 'rgba(2, 132, 199, 0.42)',
        edgeFallback: 'rgba(5, 150, 105, 0.55)',
        edgeDanger: 'rgba(220, 38, 38, 0.55)',
        labelBg: 'rgba(255, 255, 255, 0.94)',
        labelText: '#0f172a',
        labelHoverStroke: '#0284c7',
        packetStroke: 'rgba(15, 23, 42, 0.38)'
      };
    }

    isoProject(wx, wy, wz) {
      const widthDivisor = this.viewW < 640 ? 19.6 : 19.0;
      const baseScale = Math.min(this.viewW / widthDivisor, this.viewH / 10.8);
      const scale = baseScale * this.userZoom;
      const cx = this.viewW * 0.5 + this.panX;
      const cy = this.viewH * 0.56 + 22 + this.panY;
      return {
        x: cx + (wx - wz) * COS30 * scale,
        y: cy + (wx + wz) * SIN30 * scale - wy * scale,
        scale
      };
    }

    drawGroundShadow(wx, wz, radiusX = 0.95, radiusZ = 0.9) {
      const ctx = this.ctx;
      const theme = this._theme || this.getCanvasTheme();
      const c = this.isoProject(wx, 0, wz);
      const rx = Math.max(10, radiusX * c.scale * 1.15);
      const ry = Math.max(5, radiusZ * c.scale * 0.56);

      ctx.save();
      ctx.translate(c.x + 2, c.y + 4);
      ctx.scale(1, ry / rx);
      const grad = ctx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
      grad.addColorStop(0, theme.shadowCore);
      grad.addColorStop(0.58, theme.shadowMid);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    drawIsoFloorGrid() {
      const ctx = this.ctx;
      const theme = this._theme || this.getCanvasTheme();
      ctx.save();
      ctx.lineWidth = 1;

      for (let x = -8; x <= 8; x += 1.5) {
        const p1 = this.isoProject(x, 0, -5);
        const p2 = this.isoProject(x, 0, 5);
        ctx.strokeStyle = Math.abs(x) < 0.01 ? theme.gridAxis : theme.gridLine;
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
      }
      for (let z = -5; z <= 5; z += 1.5) {
        const p1 = this.isoProject(-8, 0, z);
        const p2 = this.isoProject(8, 0, z);
        ctx.strokeStyle = Math.abs(z) < 0.01 ? theme.gridAxis : theme.gridLine;
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
      }
      ctx.restore();
    }

    drawEdges(topo) {
      const ctx = this.ctx;
      const theme = this._theme || this.getCanvasTheme();
      for (const edge of topo.edges) {
        const nFrom = topo.nodes.find(n => n.id === edge.from);
        const nTo = topo.nodes.find(n => n.id === edge.to);
        if (!nFrom || !nTo) continue;

        const p1 = this.isoProject(nFrom.pos[0], 0.14, nFrom.pos[2]);
        const p2 = this.isoProject(nTo.pos[0], 0.14, nTo.pos[2]);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = edge.mode === 'fallback_path'
          ? theme.edgeFallback
          : ((edge.mode === 'lossy_dual_write' && this.networkGlitch) || edge.mode === 'stale_token_check' ? theme.edgeDanger : theme.edgeNormal);
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        if (edge.mode === 'fallback_path' || edge.mode === 'lossy_dual_write' || edge.mode === 'stale_token_check') {
          ctx.setLineDash([6, 5]);
        }
        ctx.stroke();
        ctx.restore();
      }
    }

    drawIsoBox(wx, wy, wz, w, h, d, colors, castShadow = false) {
      const ctx = this.ctx;
      const hw = w / 2;
      const hd = d / 2;

      const pTop = [
        this.isoProject(wx - hw, wy + h, wz - hd),
        this.isoProject(wx + hw, wy + h, wz - hd),
        this.isoProject(wx + hw, wy + h, wz + hd),
        this.isoProject(wx - hw, wy + h, wz + hd)
      ];
      const pBot = [
        this.isoProject(wx - hw, wy, wz - hd),
        this.isoProject(wx + hw, wy, wz - hd),
        this.isoProject(wx + hw, wy, wz + hd),
        this.isoProject(wx - hw, wy, wz + hd)
      ];

      ctx.save();
      if (castShadow) {
        const theme = this._theme || this.getCanvasTheme();
        ctx.fillStyle = theme.shadowMid;
        ctx.beginPath();
        ctx.moveTo(pBot[0].x + 3, pBot[0].y + 3);
        ctx.lineTo(pBot[1].x + 3, pBot[1].y + 3);
        ctx.lineTo(pBot[2].x + 3, pBot[2].y + 3);
        ctx.lineTo(pBot[3].x + 3, pBot[3].y + 3);
        ctx.closePath();
        ctx.fill();
      }

      ctx.lineJoin = 'round';

      // Front-left face (+z)
      ctx.fillStyle = colors.left;
      ctx.beginPath();
      ctx.moveTo(pTop[3].x, pTop[3].y);
      ctx.lineTo(pTop[2].x, pTop[2].y);
      ctx.lineTo(pBot[2].x, pBot[2].y);
      ctx.lineTo(pBot[3].x, pBot[3].y);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Front-right face (+x)
      ctx.fillStyle = colors.right;
      ctx.beginPath();
      ctx.moveTo(pTop[2].x, pTop[2].y);
      ctx.lineTo(pTop[1].x, pTop[1].y);
      ctx.lineTo(pBot[1].x, pBot[1].y);
      ctx.lineTo(pBot[2].x, pBot[2].y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Top face (+y)
      ctx.fillStyle = colors.top;
      ctx.beginPath();
      ctx.moveTo(pTop[0].x, pTop[0].y);
      ctx.lineTo(pTop[1].x, pTop[1].y);
      ctx.lineTo(pTop[2].x, pTop[2].y);
      ctx.lineTo(pTop[3].x, pTop[3].y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.restore();
      return pTop[0];
    }

    // 3D Database Drum: stacked platter tiers + specular cylindrical sheen
    drawIsoCylinder(wx, wy, wz, radius, height, colors, st) {
      const ctx = this.ctx;
      this.drawGroundShadow(wx, wz, radius * 1.45, radius * 1.45);

      const centerBot = this.isoProject(wx, wy, wz);
      const centerTop = this.isoProject(wx, wy + height, wz);
      const rx = radius * centerBot.scale * 1.16;
      const ry = rx * 0.50;

      ctx.save();

      // Main cylindrical body with subtle horizontal specular sheen
      const bodyGrad = ctx.createLinearGradient(centerBot.x - rx, 0, centerBot.x + rx, 0);
      bodyGrad.addColorStop(0, colors.left);
      bodyGrad.addColorStop(0.28, colors.right);
      bodyGrad.addColorStop(0.48, colors.top);
      bodyGrad.addColorStop(0.75, colors.right);
      bodyGrad.addColorStop(1, colors.left);

      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.ellipse(centerBot.x, centerBot.y, rx, ry, 0, 0, Math.PI);
      ctx.lineTo(centerTop.x - rx, centerTop.y);
      ctx.lineTo(centerTop.x + rx, centerTop.y);
      ctx.closePath();
      ctx.fill();

      // Subtle vertical highlight sheen band
      const sheenGrad = ctx.createLinearGradient(centerBot.x - rx * 0.55, 0, centerBot.x + rx * 0.15, 0);
      sheenGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      sheenGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.24)');
      sheenGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = sheenGrad;
      ctx.fill();

      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 1.15;
      ctx.stroke();

      // Two crisp stacked platter tier seams (creates 3 unmistakable database platters)
      for (const frac of [0.33, 0.66]) {
        const ring = this.isoProject(wx, wy + height * frac, wz);
        ctx.beginPath();
        ctx.ellipse(ring.x, ring.y, rx, ry, 0, 0.04, Math.PI - 0.04);
        ctx.strokeStyle = 'rgba(9, 17, 36, 0.65)';
        ctx.lineWidth = 3.0;
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(ring.x, ring.y + 2.1, rx * 0.985, ry * 0.96, 0, 0.08, Math.PI - 0.08);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      // Per-tier glowing status LEDs along the front curve
      for (let i = 0; i < 3; i++) {
        const frac = 0.17 + i * 0.33;
        const blink = Math.sin(this.animTime * (st.status === 'OVERLOAD' ? 11 : 4) + i * 1.4) > -0.35;
        const led = this.isoProject(wx + radius * 0.25, wy + height * frac, wz + radius * 0.86);
        ctx.fillStyle = blink ? colors.led : 'rgba(255, 255, 255, 0.32)';
        ctx.shadowColor = colors.led;
        ctx.shadowBlur = blink ? 6 : 0;
        ctx.beginPath();
        ctx.arc(led.x, led.y, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // Top elliptical platter cap with subtle metallic gradient
      const topGrad = ctx.createLinearGradient(centerTop.x - rx, centerTop.y - ry, centerTop.x + rx, centerTop.y + ry);
      topGrad.addColorStop(0, colors.top);
      topGrad.addColorStop(1, colors.right);
      ctx.fillStyle = topGrad;
      ctx.beginPath();
      ctx.ellipse(centerTop.x, centerTop.y, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Concentric platter spindle rings
      ctx.beginPath();
      ctx.ellipse(centerTop.x, centerTop.y, rx * 0.66, ry * 0.66, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(centerTop.x, centerTop.y, rx * 0.24, ry * 0.24, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.stroke();

      ctx.restore();
    }

    // 1. traffic_source: Sleek 3D Isometric Laptop/Workstation (angled lid + bright UI + 3 window dots + keyboard deck + user avatar)
    drawClientWorkstation(wx, wy, wz, colors, st) {
      const ctx = this.ctx;
      this.drawGroundShadow(wx, wz, 1.12, 0.96);

      const deckColors = { top: '#cbd5e1', left: '#475569', right: '#64748b', stroke: '#334155' };

      // Sleek aluminum keyboard deck base
      this.drawIsoBox(wx + 0.04, wy, wz + 0.12, 1.46, 0.11, 0.98, deckColors);

      ctx.save();
      // Keyboard well + 3 rows of crisp key strips
      const kb1 = this.isoProject(wx - 0.56, wy + 0.115, wz - 0.24);
      const kb2 = this.isoProject(wx + 0.64, wy + 0.115, wz - 0.24);
      const kb3 = this.isoProject(wx + 0.64, wy + 0.115, wz + 0.22);
      const kb4 = this.isoProject(wx - 0.56, wy + 0.115, wz + 0.22);
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.moveTo(kb1.x, kb1.y); ctx.lineTo(kb2.x, kb2.y); ctx.lineTo(kb3.x, kb3.y); ctx.lineTo(kb4.x, kb4.y);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(226, 232, 240, 0.45)';
      ctx.lineWidth = 1.2;
      for (let r = 0; r < 3; r++) {
        const zRow = wz - 0.15 + r * 0.14;
        const rL = this.isoProject(wx - 0.48, wy + 0.12, zRow);
        const rR = this.isoProject(wx + 0.56, wy + 0.12, zRow);
        ctx.beginPath(); ctx.moveTo(rL.x, rL.y); ctx.lineTo(rR.x, rR.y); ctx.stroke();
      }

      // Subtle trackpad in front of keyboard
      const tp1 = this.isoProject(wx - 0.18, wy + 0.115, wz + 0.30);
      const tp2 = this.isoProject(wx + 0.26, wy + 0.115, wz + 0.30);
      const tp3 = this.isoProject(wx + 0.26, wy + 0.115, wz + 0.50);
      const tp4 = this.isoProject(wx - 0.18, wy + 0.115, wz + 0.50);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
      ctx.strokeStyle = 'rgba(51, 65, 85, 0.45)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(tp1.x, tp1.y); ctx.lineTo(tp2.x, tp2.y); ctx.lineTo(tp3.x, tp3.y); ctx.lineTo(tp4.x, tp4.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Angled 3D Laptop Lid (tilted gently backward along -z)
      const xL = wx - 0.68, xR = wx + 0.76;
      const yBot = wy + 0.11, yTop = wy + 1.08;
      const zBot = wz - 0.35, zTop = wz - 0.56;
      const thick = 0.08;

      const fTL = this.isoProject(xL, yTop, zTop);
      const fTR = this.isoProject(xR, yTop, zTop);
      const fBR = this.isoProject(xR, yBot, zBot);
      const fBL = this.isoProject(xL, yBot, zBot);

      const bTL = this.isoProject(xL, yTop, zTop - thick);
      const bTR = this.isoProject(xR, yTop, zTop - thick);
      const bBR = this.isoProject(xR, yBot, zBot - thick);

      // Lid top bevel thickness
      ctx.fillStyle = colors.top;
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 1;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(bTL.x, bTL.y); ctx.lineTo(bTR.x, bTR.y); ctx.lineTo(fTR.x, fTR.y); ctx.lineTo(fTL.x, fTL.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Lid right bevel thickness
      ctx.fillStyle = colors.right;
      ctx.beginPath();
      ctx.moveTo(fTR.x, fTR.y); ctx.lineTo(bTR.x, bTR.y); ctx.lineTo(bBR.x, bBR.y); ctx.lineTo(fBR.x, fBR.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Front bezel frame
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(fTL.x, fTL.y); ctx.lineTo(fTR.x, fTR.y); ctx.lineTo(fBR.x, fBR.y); ctx.lineTo(fBL.x, fBL.y);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Bright UI display screen inset
      const lerp2D = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      const bilerp = (u, v) => {
        const top = lerp2D(fTL, fTR, u);
        const bot = lerp2D(fBL, fBR, u);
        return lerp2D(top, bot, v);
      };

      const scTL = bilerp(0.06, 0.08);
      const scTR = bilerp(0.94, 0.08);
      const scBR = bilerp(0.94, 0.90);
      const scBL = bilerp(0.06, 0.90);

      const scrGrad = ctx.createLinearGradient(scTL.x, scTL.y, scBR.x, scBR.y);
      scrGrad.addColorStop(0, '#0ea5e9');
      scrGrad.addColorStop(0.28, '#0c4a6e');
      scrGrad.addColorStop(1, '#082f49');
      ctx.fillStyle = scrGrad;
      ctx.beginPath();
      ctx.moveTo(scTL.x, scTL.y); ctx.lineTo(scTR.x, scTR.y); ctx.lineTo(scBR.x, scBR.y); ctx.lineTo(scBL.x, scBL.y);
      ctx.closePath();
      ctx.fill();

      // 3 crisp mini window dots (red / amber / emerald) in top-left of screen
      const dotColors = ['#fb7185', '#fbbf24', '#34d399'];
      for (let d = 0; d < 3; d++) {
        const dp = bilerp(0.14 + d * 0.08, 0.19);
        ctx.fillStyle = dotColors[d];
        ctx.beginPath();
        ctx.arc(dp.x, dp.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Crisp UI content bars on the bright display
      const uiBars = [
        { v: 0.40, u1: 0.14, u2: 0.62, col: '#e0f2fe' },
        { v: 0.57, u1: 0.14, u2: 0.84, col: '#7dd3fc' },
        { v: 0.74, u1: 0.14, u2: 0.52, col: colors.led }
      ];
      ctx.lineCap = 'round';
      for (const bar of uiBars) {
        const pA = bilerp(bar.u1, bar.v);
        const pB = bilerp(bar.u2, bar.v);
        ctx.strokeStyle = bar.col;
        ctx.lineWidth = 2.1;
        ctx.beginPath(); ctx.moveTo(pA.x, pA.y); ctx.lineTo(pB.x, pB.y); ctx.stroke();
      }

      // Subtle User Avatar Icon badge at top-right of laptop lid
      const badge = this.isoProject(wx + 0.56, wy + 1.24, wz - 0.52);
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = colors.top;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(badge.x, badge.y, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Head & shoulders silhouette
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(badge.x, badge.y - 2.3, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(badge.x, badge.y + 4.4, 4.4, Math.PI, 0);
      ctx.fill();
      ctx.restore();
    }

    // 2. stateless_compute / external_api: 3D Server Tower (beveled chassis, 4 blade bays + glowing LEDs, top intake vents)
    drawServerRack(wx, wy, wz, colors, st) {
      const ctx = this.ctx;
      this.drawGroundShadow(wx, wz, 0.96, 0.96);

      const w = 1.22, h = 1.66, d = 1.22;
      const hw = w / 2, hd = d / 2;
      const metalDark = { top: '#334155', left: '#0f172a', right: '#1e293b', stroke: colors.stroke };

      // Grounded dark metallic plinth
      this.drawIsoBox(wx, wy, wz, w + 0.08, 0.11, d + 0.08, metalDark);
      // Main tall isometric server chassis
      this.drawIsoBox(wx, wy + 0.11, wz, w, h, d, colors);
      // Beveled top cap
      this.drawIsoBox(wx, wy + 0.11 + h, wz, w + 0.04, 0.08, d + 0.04, {
        top: colors.top, left: colors.right, right: colors.left, stroke: colors.stroke
      });

      ctx.save();
      // Top intake vents (4 crisp parallel louvered slots on top face)
      const topY = wy + 0.11 + h + 0.085;
      ctx.strokeStyle = 'rgba(9, 17, 36, 0.52)';
      ctx.lineWidth = 1.8;
      ctx.lineCap = 'round';
      for (let v = 0; v < 4; v++) {
        const zOff = -0.36 + v * 0.24;
        const v1 = this.isoProject(wx - 0.42, topY, wz + zOff);
        const v2 = this.isoProject(wx + 0.42, topY, wz + zOff);
        ctx.beginPath(); ctx.moveTo(v1.x, v1.y); ctx.lineTo(v2.x, v2.y); ctx.stroke();
      }

      // 4 distinct horizontal server blade bays on the front-left face (+z)
      for (let i = 0; i < 4; i++) {
        const yBot = wy + 0.21 + i * 0.37;
        const yTop = yBot + 0.27;
        const yMid = (yBot + yTop) * 0.5;

        const p1 = this.isoProject(wx - hw + 0.09, yTop, wz + hd + 0.01);
        const p2 = this.isoProject(wx + hw - 0.09, yTop, wz + hd + 0.01);
        const p3 = this.isoProject(wx + hw - 0.09, yBot, wz + hd + 0.01);
        const p4 = this.isoProject(wx - hw + 0.09, yBot, wz + hd + 0.01);

        ctx.fillStyle = 'rgba(9, 17, 36, 0.80)';
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.lineTo(p4.x, p4.y);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 0.85;
        ctx.stroke();

        // Blade drive bay handle bar on left side
        const h1 = this.isoProject(wx - hw + 0.18, yMid, wz + hd + 0.015);
        const h2 = this.isoProject(wx + 0.04, yMid, wz + hd + 0.015);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.48)';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(h1.x, h1.y); ctx.lineTo(h2.x, h2.y); ctx.stroke();

        // Crisp glowing LEDs on right side of each bay
        const blink = Math.sin(this.animTime * (st.status === 'OVERLOAD' ? 12 : 4.5) + i * 1.6) > -0.25;
        const led1 = this.isoProject(wx + hw - 0.21, yMid, wz + hd + 0.02);
        const led2 = this.isoProject(wx + hw - 0.36, yMid, wz + hd + 0.02);

        ctx.fillStyle = blink ? colors.led : 'rgba(255, 255, 255, 0.24)';
        ctx.shadowColor = colors.led;
        ctx.shadowBlur = blink ? 7 : 0;
        ctx.beginPath();
        ctx.arc(led1.x, led1.y, 2.3, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(led2.x, led2.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Side ventilation grille on front-right face (+x)
      for (let i = 0; i < 5; i++) {
        const yLine = wy + 0.30 + i * 0.28;
        const v1 = this.isoProject(wx + hw + 0.01, yLine, wz - hd + 0.18);
        const v2 = this.isoProject(wx + hw + 0.01, yLine, wz + hd - 0.18);
        ctx.strokeStyle = 'rgba(9, 17, 36, 0.44)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(v1.x, v1.y); ctx.lineTo(v2.x, v2.y);
        ctx.stroke();
      }

      // External API cloud/globe badge on top
      if (st.node.role === 'external_api') {
        const topC = this.isoProject(wx, topY + 0.14, wz);
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = colors.stroke;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.ellipse(topC.x, topC.y, 10, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(topC.x - 10, topC.y); ctx.lineTo(topC.x + 10, topC.y);
        ctx.stroke();
      }

      ctx.restore();
    }

    // 3. memory_lock: 3D Silicon RAM/Cache Chip (gold/silver IC pins on both sides, dark die cap, bright RAM bar)
    drawMemoryChip(wx, wy, wz, colors, st) {
      const ctx = this.ctx;
      this.drawGroundShadow(wx, wz, 1.18, 1.18);

      const w = 1.44, h = 0.42, d = 1.44;
      const hw = w / 2, hd = d / 2;

      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Distinct metallic gold/silver IC gull-wing pins protruding cleanly on BOTH visible sides (+z and +x)
      for (let i = 0; i < 5; i++) {
        const off = -0.48 + i * 0.24;

        // Front-left pins (+z)
        const zIn = this.isoProject(wx + off, wy + 0.20, wz + hd - 0.02);
        const zKnee = this.isoProject(wx + off, wy + 0.20, wz + hd + 0.14);
        const zTip = this.isoProject(wx + off, wy + 0.02, wz + hd + 0.24);
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 3.8;
        ctx.beginPath(); ctx.moveTo(zIn.x, zIn.y); ctx.lineTo(zKnee.x, zKnee.y); ctx.lineTo(zTip.x, zTip.y); ctx.stroke();
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2.1;
        ctx.beginPath(); ctx.moveTo(zIn.x, zIn.y); ctx.lineTo(zKnee.x, zKnee.y); ctx.lineTo(zTip.x, zTip.y); ctx.stroke();

        // Front-right pins (+x)
        const xIn = this.isoProject(wx + hw - 0.02, wy + 0.20, wz + off);
        const xKnee = this.isoProject(wx + hw + 0.14, wy + 0.20, wz + off);
        const xTip = this.isoProject(wx + hw + 0.24, wy + 0.02, wz + off);
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 3.8;
        ctx.beginPath(); ctx.moveTo(xIn.x, xIn.y); ctx.lineTo(xKnee.x, xKnee.y); ctx.lineTo(xTip.x, xTip.y); ctx.stroke();
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2.1;
        ctx.beginPath(); ctx.moveTo(xIn.x, xIn.y); ctx.lineTo(xKnee.x, xKnee.y); ctx.lineTo(xTip.x, xTip.y); ctx.stroke();
      }
      ctx.restore();

      // Main IC package body elevated slightly above pins
      this.drawIsoBox(wx, wy + 0.14, wz, w, h, d, colors);

      // Raised dark silicon die cap on top
      this.drawIsoBox(wx, wy + 0.56, wz, 0.94, 0.11, 0.94, {
        top: '#1e293b', left: '#091124', right: '#0f172a', stroke: 'rgba(226, 232, 240, 0.45)'
      });

      ctx.save();
      // Gold Pin-1 orientation dot on top corner of die
      const pin1 = this.isoProject(wx - 0.34, wy + 0.68, wz + 0.34);
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(pin1.x, pin1.y, 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Dark track + bright glowing RAM utilization bar across the die cap
      const tStart = this.isoProject(wx - 0.34, wy + 0.68, wz - 0.04);
      const tEnd = this.isoProject(wx + 0.34, wy + 0.68, wz - 0.04);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.lineWidth = 5.5;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(tStart.x, tStart.y); ctx.lineTo(tEnd.x, tEnd.y); ctx.stroke();

      const fillFrac = Math.max(0.28, Math.min(1, st.loadRatio > 0 ? st.loadRatio : 0.48));
      const bEnd = this.isoProject(wx - 0.34 + 0.68 * fillFrac, wy + 0.68, wz - 0.04);
      ctx.strokeStyle = colors.led;
      ctx.shadowColor = colors.led;
      ctx.shadowBlur = 9;
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.moveTo(tStart.x, tStart.y);
      ctx.lineTo(bEnd.x, bEnd.y);
      ctx.stroke();
      ctx.restore();
    }

    // 4. rate_limiter / circuit_breaker: 3D Traffic/Shield Gate (twin pillars, shield crest, status energy barrier)
    drawSecurityGate(wx, wy, wz, colors, st) {
      const ctx = this.ctx;
      this.drawGroundShadow(wx, wz, 0.85, 1.18);

      const isBlocked = st.status === 'FAIL-FAST' || st.status === 'OVERLOAD' || (st.node.role === 'circuit_breaker' && this.breakerState === 'OPEN');
      const isWarn = !isBlocked && (st.status === 'WARNING' || (st.node.role === 'circuit_breaker' && this.breakerState === 'HALF_OPEN'));
      const beamColor = isBlocked ? '#ef4444' : (isWarn ? '#f59e0b' : '#10b981');
      const beamFill = isBlocked ? 'rgba(239, 68, 68, 0.34)' : (isWarn ? 'rgba(245, 158, 11, 0.28)' : 'rgba(16, 185, 129, 0.24)');
      const footColors = { top: '#334155', left: '#0f172a', right: '#1e293b', stroke: colors.stroke };

      // Back pillar footing + solid column (-z)
      this.drawIsoBox(wx, wy, wz - 0.58, 0.48, 0.14, 0.44, footColors);
      this.drawIsoBox(wx, wy + 0.14, wz - 0.58, 0.36, 1.38, 0.34, colors);

      // Glowing energy barrier curtain between twin pillars
      const bTL = this.isoProject(wx, wy + 1.42, wz - 0.41);
      const bTR = this.isoProject(wx, wy + 1.42, wz + 0.41);
      const bBR = this.isoProject(wx, wy + 0.12, wz + 0.41);
      const bBL = this.isoProject(wx, wy + 0.12, wz - 0.41);

      ctx.save();
      const pulse = 0.78 + 0.22 * Math.sin(this.animTime * (isBlocked ? 10 : 4));
      ctx.globalAlpha = pulse;
      ctx.fillStyle = beamFill;
      ctx.beginPath();
      ctx.moveTo(bTL.x, bTL.y); ctx.lineTo(bTR.x, bTR.y); ctx.lineTo(bBR.x, bBR.y); ctx.lineTo(bBL.x, bBL.y);
      ctx.closePath();
      ctx.fill();

      // 3 crisp glowing horizontal laser barrier beams
      ctx.globalAlpha = 1;
      ctx.strokeStyle = beamColor;
      ctx.shadowColor = beamColor;
      ctx.shadowBlur = 9;
      ctx.lineWidth = isBlocked ? 2.6 : 1.9;
      for (const fy of [0.36, 0.78, 1.18]) {
        const l1 = this.isoProject(wx, wy + fy, wz - 0.41);
        const l2 = this.isoProject(wx, wy + fy, wz + 0.41);
        ctx.beginPath(); ctx.moveTo(l1.x, l1.y); ctx.lineTo(l2.x, l2.y); ctx.stroke();
      }
      ctx.restore();

      // Front pillar footing + solid column (+z)
      this.drawIsoBox(wx, wy, wz + 0.58, 0.48, 0.14, 0.44, footColors);
      this.drawIsoBox(wx, wy + 0.14, wz + 0.58, 0.36, 1.38, 0.34, colors);

      // Solid archway top lintel spanning both pillars
      this.drawIsoBox(wx, wy + 1.50, wz, 0.46, 0.24, 1.58, colors);

      // Crisp 2-tone Shield Crest mounted on top center of archway
      const sh = this.isoProject(wx, wy + 1.84, wz);
      ctx.save();
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = beamColor;
      ctx.lineWidth = 1.9;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y - 10);
      ctx.lineTo(sh.x + 8.5, sh.y - 6);
      ctx.lineTo(sh.x + 7, sh.y + 3.5);
      ctx.lineTo(sh.x, sh.y + 9.5);
      ctx.lineTo(sh.x - 7, sh.y + 3.5);
      ctx.lineTo(sh.x - 8.5, sh.y - 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Inner shield emblem (X when blocked, check when passing)
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 1.8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (isBlocked) {
        ctx.moveTo(sh.x - 3.2, sh.y - 2.6); ctx.lineTo(sh.x + 3.2, sh.y + 3.4);
        ctx.moveTo(sh.x + 3.2, sh.y - 2.6); ctx.lineTo(sh.x - 3.2, sh.y + 3.4);
      } else {
        ctx.moveTo(sh.x - 3.6, sh.y + 0.5); ctx.lineTo(sh.x - 1, sh.y + 3.2); ctx.lineTo(sh.x + 3.8, sh.y - 2.6);
      }
      ctx.stroke();
      ctx.restore();
    }

    // 5. load_leveler / coalescer: 3D Kafka/Queue Conveyor Pipe (cylinder pipe + cutout window + animated colored message blocks)
    drawMessagePipeline(wx, wy, wz, colors, st) {
      const ctx = this.ctx;
      this.drawGroundShadow(wx, wz, 1.24, 0.86);

      const cradleColors = { top: '#334155', left: '#0f172a', right: '#1e293b', stroke: colors.stroke };

      // Twin support cradles under cylinder pipe
      this.drawIsoBox(wx - 0.54, wy, wz, 0.24, 0.34, 0.86, cradleColors);
      this.drawIsoBox(wx + 0.54, wy, wz, 0.24, 0.34, 0.86, cradleColors);

      const pipeY = wy + 0.68;
      const pL = this.isoProject(wx - 0.82, pipeY, wz);
      const pR = this.isoProject(wx + 0.82, pipeY, wz);
      const rx = 0.24 * pL.scale;
      const ry = 0.42 * pL.scale;

      ctx.save();
      // Compute cylinder axis angle so top & bottom edges connect cleanly
      const dx = pR.x - pL.x;
      const dy = pR.y - pL.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const rad = ry * 0.92;

      // Cylindrical pipe body with vertical specular gradient sheen
      const pipeGrad = ctx.createLinearGradient(
        pL.x - nx * rad, pL.y - ny * rad,
        pL.x + nx * rad, pL.y + ny * rad
      );
      pipeGrad.addColorStop(0, colors.left);
      pipeGrad.addColorStop(0.28, colors.top);
      pipeGrad.addColorStop(0.65, colors.right);
      pipeGrad.addColorStop(1, colors.left);

      ctx.fillStyle = pipeGrad;
      ctx.beginPath();
      ctx.moveTo(pL.x - nx * rad, pL.y - ny * rad);
      ctx.lineTo(pR.x - nx * rad, pR.y - ny * rad);
      ctx.ellipse(pR.x, pR.y, rx, rad, 0, -Math.PI / 2, Math.PI / 2);
      ctx.lineTo(pL.x + nx * rad, pL.y + ny * rad);
      ctx.ellipse(pL.x, pL.y, rx, rad, 0, Math.PI / 2, -Math.PI / 2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 1.15;
      ctx.stroke();

      // Right hollow pipe flange bore
      ctx.fillStyle = colors.right;
      ctx.beginPath();
      ctx.ellipse(pR.x, pR.y, rx * 1.12, rad * 1.06, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = '#071022';
      ctx.beginPath();
      ctx.ellipse(pR.x, pR.y, rx * 0.68, rad * 0.68, 0, 0, Math.PI * 2);
      ctx.fill();

      // Cutout inspection window along the front of the cylinder
      const winHalfH = rad * 0.46;
      const wStart = { x: pL.x + dx * 0.14, y: pL.y + dy * 0.14 };
      const wEnd = { x: pL.x + dx * 0.84, y: pL.y + dy * 0.84 };

      ctx.beginPath();
      ctx.moveTo(wStart.x - nx * winHalfH, wStart.y - ny * winHalfH);
      ctx.lineTo(wEnd.x - nx * winHalfH, wEnd.y - ny * winHalfH);
      ctx.lineTo(wEnd.x + nx * winHalfH, wEnd.y + ny * winHalfH);
      ctx.lineTo(wStart.x + nx * winHalfH, wStart.y + ny * winHalfH);
      ctx.closePath();
      ctx.fillStyle = 'rgba(7, 16, 34, 0.86)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Clip inside cutout window and slide animated colored message blocks
      ctx.clip();
      const flowSpeed = st.status === 'OVERLOAD' ? 0.32 : 0.78;
      const msgPalette = ['#38bdf8', '#34d399', '#fbbf24', '#f472b6', '#a78bfa'];
      for (let i = 0; i < 5; i++) {
        const prog = ((this.animTime * flowSpeed) + i * 0.20) % 1;
        const t = -0.05 + prog * 1.10;
        const cx = wStart.x + (wEnd.x - wStart.x) * t;
        const cy = wStart.y + (wEnd.y - wStart.y) * t;
        const bw = (wEnd.x - wStart.x) * 0.13;
        const bh = (wEnd.y - wStart.y) * 0.13;
        const hSpan = winHalfH * 0.64;

        ctx.fillStyle = st.status === 'OVERLOAD' ? '#fb7185' : msgPalette[i % msgPalette.length];
        ctx.beginPath();
        ctx.moveTo(cx - bw * 0.5 - nx * hSpan, cy - bh * 0.5 - ny * hSpan);
        ctx.lineTo(cx + bw * 0.5 - nx * hSpan, cy + bh * 0.5 - ny * hSpan);
        ctx.lineTo(cx + bw * 0.5 + nx * hSpan, cy + bh * 0.5 + ny * hSpan);
        ctx.lineTo(cx - bw * 0.5 + nx * hSpan, cy - bh * 0.5 + ny * hSpan);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // 6. fallback_service: 3D Compact Backup Node with Checkmark Badge
    drawFallbackNode(wx, wy, wz, colors, st) {
      const ctx = this.ctx;
      this.drawGroundShadow(wx, wz, 0.90, 0.90);

      // Compact main chassis + top accent cap
      this.drawIsoBox(wx, wy, wz, 1.16, 0.84, 1.16, colors);
      this.drawIsoBox(wx, wy + 0.84, wz, 0.96, 0.16, 0.96, {
        top: colors.top, left: colors.right, right: colors.left, stroke: colors.stroke
      });

      // Crisp circular Checkmark Badge on top
      const topC = this.isoProject(wx, wy + 1.06, wz);
      ctx.save();
      ctx.fillStyle = '#064e3b';
      ctx.strokeStyle = colors.led;
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.arc(topC.x, topC.y, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Checkmark stroke
      ctx.strokeStyle = '#ecfdf5';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(topC.x - 4, topC.y + 0.5);
      ctx.lineTo(topC.x - 1, topC.y + 3.5);
      ctx.lineTo(topC.x + 4.5, topC.y - 3);
      ctx.stroke();
      ctx.restore();
    }

    // Pulsing Cobalt selection halo under active 3D node
    drawSelectionHalo(wx, wz) {
      const ctx = this.ctx;
      const c = this.isoProject(wx, 0.02, wz);
      const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 5.2);
      const rx = (1.18 + pulse * 0.14) * c.scale * 1.15;
      const ry = rx * 0.5;

      ctx.save();
      ctx.beginPath();
      ctx.ellipse(c.x, c.y, rx, ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(37, 99, 235, ${0.14 + pulse * 0.10})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(56, 189, 248, ${0.72 + pulse * 0.28})`;
      ctx.lineWidth = 2.2;
      ctx.setLineDash([6, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.ellipse(c.x, c.y, rx * 0.78, ry * 0.78, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(37, 99, 235, 0.55)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    }

    // Shared 3D Isometric Hexagonal Prism helper (for hex_gateway & hex_vault)
    drawIsoHexPrism(wx, wy, wz, radius, height, colors) {
      const ctx = this.ctx;
      const topPts = [];
      const botPts = [];
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI / 3) * i + Math.PI / 6;
        const vx = wx + Math.cos(ang) * radius;
        const vz = wz + Math.sin(ang) * radius;
        topPts.push(this.isoProject(vx, wy + height, vz));
        botPts.push(this.isoProject(vx, wy, vz));
      }

      ctx.save();
      ctx.lineJoin = 'round';
      // Draw front-facing side quads (indices where midpoint is toward camera)
      const faces = [
        { a: 0, b: 1, col: colors.left },
        { a: 1, b: 2, col: colors.left },
        { a: 2, b: 3, col: colors.right },
        { a: 5, b: 0, col: colors.right }
      ];
      for (const f of faces) {
        ctx.fillStyle = f.col;
        ctx.beginPath();
        ctx.moveTo(topPts[f.a].x, topPts[f.a].y);
        ctx.lineTo(topPts[f.b].x, topPts[f.b].y);
        ctx.lineTo(botPts[f.b].x, botPts[f.b].y);
        ctx.lineTo(botPts[f.a].x, botPts[f.a].y);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = colors.stroke;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Top hexagon face
      ctx.fillStyle = colors.top;
      ctx.beginPath();
      topPts.forEach((p, idx) => idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 1.15;
      ctx.stroke();
      ctx.restore();

      return topPts;
    }

    // 7. smartphone: Sleek angled 3D mobile phone with screen cards & home indicator
    drawSmartphone(wx, wy, wz, colors, st) {
      const ctx = this.ctx;
      this.drawGroundShadow(wx, wz, 0.78, 0.72);

      // Compact stand dock
      this.drawIsoBox(wx, wy, wz + 0.04, 0.72, 0.10, 0.56, {
        top: '#475569', left: '#0f172a', right: '#1e293b', stroke: colors.stroke
      });

      const xL = wx - 0.36, xR = wx + 0.38;
      const yBot = wy + 0.10, yTop = wy + 1.48;
      const zBot = wz + 0.04, zTop = wz - 0.22;
      const thick = 0.10;

      const fTL = this.isoProject(xL, yTop, zTop);
      const fTR = this.isoProject(xR, yTop, zTop);
      const fBR = this.isoProject(xR, yBot, zBot);
      const fBL = this.isoProject(xL, yBot, zBot);
      const bTL = this.isoProject(xL, yTop, zTop - thick);
      const bTR = this.isoProject(xR, yTop, zTop - thick);
      const bBR = this.isoProject(xR, yBot, zBot - thick);

      ctx.save();
      ctx.lineJoin = 'round';
      // Phone body bevels
      ctx.fillStyle = colors.top;
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(bTL.x, bTL.y); ctx.lineTo(bTR.x, bTR.y); ctx.lineTo(fTR.x, fTR.y); ctx.lineTo(fTL.x, fTL.y);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.fillStyle = colors.right;
      ctx.beginPath();
      ctx.moveTo(fTR.x, fTR.y); ctx.lineTo(bTR.x, bTR.y); ctx.lineTo(bBR.x, bBR.y); ctx.lineTo(fBR.x, fBR.y);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Front glass bezel
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(fTL.x, fTL.y); ctx.lineTo(fTR.x, fTR.y); ctx.lineTo(fBR.x, fBR.y); ctx.lineTo(fBL.x, fBL.y);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      const lerp2D = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      const bilerp = (u, v) => lerp2D(lerp2D(fTL, fTR, u), lerp2D(fBL, fBR, u), v);

      // Screen display
      const sTL = bilerp(0.08, 0.06), sTR = bilerp(0.92, 0.06), sBR = bilerp(0.92, 0.93), sBL = bilerp(0.08, 0.93);
      const scrGrad = ctx.createLinearGradient(sTL.x, sTL.y, sBR.x, sBR.y);
      scrGrad.addColorStop(0, colors.top);
      scrGrad.addColorStop(0.5, '#0c4a6e');
      scrGrad.addColorStop(1, '#082f49');
      ctx.fillStyle = scrGrad;
      ctx.beginPath();
      ctx.moveTo(sTL.x, sTL.y); ctx.lineTo(sTR.x, sTR.y); ctx.lineTo(sBR.x, sBR.y); ctx.lineTo(sBL.x, sBL.y);
      ctx.closePath(); ctx.fill();

      // Dynamic Island / notch pill
      const n1 = bilerp(0.36, 0.11), n2 = bilerp(0.64, 0.11);
      ctx.strokeStyle = '#020617';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(n1.x, n1.y); ctx.lineTo(n2.x, n2.y); ctx.stroke();

      // Two crisp app UI cards on phone screen
      for (const [v1, v2, fill] of [[0.22, 0.48, 'rgba(224,242,254,0.85)'], [0.55, 0.78, 'rgba(125,211,252,0.65)']]) {
        const c1 = bilerp(0.16, v1), c2 = bilerp(0.84, v1), c3 = bilerp(0.84, v2), c4 = bilerp(0.16, v2);
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.moveTo(c1.x, c1.y); ctx.lineTo(c2.x, c2.y); ctx.lineTo(c3.x, c3.y); ctx.lineTo(c4.x, c4.y);
        ctx.closePath(); ctx.fill();
      }

      // Home indicator bar
      const h1 = bilerp(0.32, 0.88), h2 = bilerp(0.68, 0.88);
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(h1.x, h1.y); ctx.lineTo(h2.x, h2.y); ctx.stroke();
      ctx.restore();
    }

    // 8. iot_hub: Compact isometric sensor cube with antenna + animated concentric radio waves
    drawIotHub(wx, wy, wz, colors, st) {
      const ctx = this.ctx;
      this.drawGroundShadow(wx, wz, 0.86, 0.86);

      // Sensor cube chassis
      this.drawIsoBox(wx, wy, wz, 1.04, 0.72, 1.04, colors);
      this.drawIsoBox(wx, wy + 0.72, wz, 0.74, 0.14, 0.74, {
        top: '#1e293b', left: '#0f172a', right: '#091124', stroke: colors.stroke
      });

      ctx.save();
      // Vertical antenna mast
      const antBase = this.isoProject(wx, wy + 0.86, wz);
      const antTip = this.isoProject(wx, wy + 1.56, wz);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(antBase.x, antBase.y); ctx.lineTo(antTip.x, antTip.y); ctx.stroke();

      // Glowing transmitter orb
      ctx.fillStyle = colors.led;
      ctx.shadowColor = colors.led;
      ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(antTip.x, antTip.y, 3.8, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;

      // Animated concentric radio waves expanding from antenna tip
      for (let i = 0; i < 3; i++) {
        const prog = (this.animTime * 0.9 + i * 0.33) % 1;
        const rad = 6 + prog * 22;
        ctx.strokeStyle = colors.top;
        ctx.globalAlpha = (1 - prog) * 0.85;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(antTip.x, antTip.y, rad, rad * 0.55, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Front telemetry LEDs
      for (let i = 0; i < 3; i++) {
        const led = this.isoProject(wx - 0.24 + i * 0.24, wy + 0.36, wz + 0.53);
        const on = Math.sin(this.animTime * 6 + i * 2.1) > -0.2;
        ctx.fillStyle = on ? colors.led : 'rgba(255,255,255,0.28)';
        ctx.beginPath(); ctx.arc(led.x, led.y, 2.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // 9. router_box: Low-profile network router chassis with front port LEDs & dual antennas
    drawRouterBox(wx, wy, wz, colors, st) {
      const ctx = this.ctx;
      this.drawGroundShadow(wx, wz, 1.12, 0.88);

      // Dual rear antennas
      ctx.save();
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      for (const xOff of [-0.46, 0.46]) {
        const a1 = this.isoProject(wx + xOff, wy + 0.38, wz - 0.38);
        const a2 = this.isoProject(wx + xOff * 1.18, wy + 1.28, wz - 0.48);
        ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(a2.x, a2.y); ctx.stroke();
        ctx.fillStyle = colors.top;
        ctx.beginPath(); ctx.arc(a2.x, a2.y, 2.6, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      // Main router chassis
      this.drawIsoBox(wx, wy, wz, 1.48, 0.44, 0.96, colors);

      // Dark front panel + 4 blinking Ethernet port LEDs
      ctx.save();
      const fp1 = this.isoProject(wx - 0.62, wy + 0.32, wz + 0.49);
      const fp2 = this.isoProject(wx + 0.62, wy + 0.32, wz + 0.49);
      const fp3 = this.isoProject(wx + 0.62, wy + 0.12, wz + 0.49);
      const fp4 = this.isoProject(wx - 0.62, wy + 0.12, wz + 0.49);
      ctx.fillStyle = 'rgba(9, 17, 36, 0.84)';
      ctx.beginPath();
      ctx.moveTo(fp1.x, fp1.y); ctx.lineTo(fp2.x, fp2.y); ctx.lineTo(fp3.x, fp3.y); ctx.lineTo(fp4.x, fp4.y);
      ctx.closePath(); ctx.fill();

      for (let i = 0; i < 4; i++) {
        const p = this.isoProject(wx - 0.42 + i * 0.28, wy + 0.22, wz + 0.50);
        const blink = Math.sin(this.animTime * 9 + i * 1.7) > -0.3;
        ctx.fillStyle = blink ? colors.led : 'rgba(255,255,255,0.22)';
        ctx.shadowColor = colors.led;
        ctx.shadowBlur = blink ? 6 : 0;
        ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.shadowBlur = 0;

      // Top routing arrows emblem
      const tc = this.isoProject(wx, wy + 0.45, wz);
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(tc.x - 10, tc.y); ctx.lineTo(tc.x + 10, tc.y);
      ctx.moveTo(tc.x + 5, tc.y - 3.5); ctx.lineTo(tc.x + 10, tc.y); ctx.lineTo(tc.x + 5, tc.y + 3.5);
      ctx.stroke();
      ctx.restore();
    }

    // 10. hex_gateway: Isometric 3D hexagonal prism with glowing top ring
    drawHexGateway(wx, wy, wz, colors, st) {
      const ctx = this.ctx;
      this.drawGroundShadow(wx, wz, 1.05, 1.05);
      this.drawIsoHexPrism(wx, wy, wz, 0.84, 1.18, colors);

      const topC = this.isoProject(wx, wy + 1.20, wz);
      const pulse = 0.75 + 0.25 * Math.sin(this.animTime * 5);
      ctx.save();
      ctx.strokeStyle = colors.led;
      ctx.shadowColor = colors.led;
      ctx.shadowBlur = 10;
      ctx.lineWidth = 2.4;
      ctx.globalAlpha = pulse;
      ctx.beginPath();
      ctx.ellipse(topC.x, topC.y, 16, 8.5, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.globalAlpha = 1;
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.ellipse(topC.x, topC.y, 8, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 11. server_compact: Slim twin-unit microservice server (Go net/http)
    drawServerCompact(wx, wy, wz, colors, st) {
      const ctx = this.ctx;
      this.drawGroundShadow(wx, wz, 0.96, 0.90);

      this.drawIsoBox(wx, wy, wz, 1.24, 0.42, 1.04, colors);
      this.drawIsoBox(wx, wy + 0.50, wz, 1.24, 0.42, 1.04, colors);

      ctx.save();
      for (const yMid of [wy + 0.21, wy + 0.71]) {
        const s1 = this.isoProject(wx - 0.46, yMid, wz + 0.53);
        const s2 = this.isoProject(wx + 0.22, yMid, wz + 0.53);
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(s1.x, s1.y); ctx.lineTo(s2.x, s2.y); ctx.stroke();

        const led = this.isoProject(wx + 0.42, yMid, wz + 0.54);
        ctx.fillStyle = colors.led;
        ctx.shadowColor = colors.led;
        ctx.shadowBlur = 6;
        ctx.beginPath(); ctx.arc(led.x, led.y, 2.4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // 12. server_blade: Sharp carbon-accented finned vertical blade (Rust Actix/Axum)
    drawServerBlade(wx, wy, wz, colors, st) {
      const ctx = this.ctx;
      this.drawGroundShadow(wx, wz, 0.92, 0.92);

      const carbon = { top: '#334155', left: '#0f172a', right: '#1e293b', stroke: colors.stroke };
      this.drawIsoBox(wx, wy, wz, 1.12, 0.14, 1.12, carbon);
      // Three thin vertical cooling blade fins with glowing gaps
      for (let i = -1; i <= 1; i++) {
        this.drawIsoBox(wx + i * 0.34, wy + 0.14, wz, 0.22, 1.38, 1.04, i === 0 ? colors : carbon);
      }
      // Top glowing accent spine
      ctx.save();
      const sp1 = this.isoProject(wx, wy + 1.54, wz - 0.46);
      const sp2 = this.isoProject(wx, wy + 1.54, wz + 0.46);
      ctx.strokeStyle = colors.top;
      ctx.shadowColor = colors.top;
      ctx.shadowBlur = 9;
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sp1.x, sp1.y); ctx.lineTo(sp2.x, sp2.y); ctx.stroke();
      ctx.restore();
    }

    // 13. server_enterprise: Tall 5-bay enterprise monolith tower (Java Spring Boot)
    drawServerEnterprise(wx, wy, wz, colors, st) {
      const ctx = this.ctx;
      this.drawGroundShadow(wx, wz, 1.04, 1.04);

      const dark = { top: '#334155', left: '#0f172a', right: '#1e293b', stroke: colors.stroke };
      this.drawIsoBox(wx, wy, wz, 1.34, 0.14, 1.34, dark);
      this.drawIsoBox(wx, wy + 0.14, wz, 1.26, 1.98, 1.26, colors);
      this.drawIsoBox(wx, wy + 2.12, wz, 1.30, 0.09, 1.30, dark);

      ctx.save();
      for (let i = 0; i < 5; i++) {
        const yBot = wy + 0.22 + i * 0.37;
        const yTop = yBot + 0.26;
        const yMid = (yBot + yTop) * 0.5;
        const p1 = this.isoProject(wx - 0.54, yTop, wz + 0.64);
        const p2 = this.isoProject(wx + 0.54, yTop, wz + 0.64);
        const p3 = this.isoProject(wx + 0.54, yBot, wz + 0.64);
        const p4 = this.isoProject(wx - 0.54, yBot, wz + 0.64);
        ctx.fillStyle = 'rgba(9, 17, 36, 0.82)';
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.lineTo(p4.x, p4.y);
        ctx.closePath(); ctx.fill();

        const blink = Math.sin(this.animTime * 5 + i * 1.3) > -0.3;
        const led = this.isoProject(wx + 0.42, yMid, wz + 0.65);
        ctx.fillStyle = blink ? colors.led : 'rgba(255,255,255,0.24)';
        ctx.beginPath(); ctx.arc(led.x, led.y, 2.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // 14. ram_stick: Sleek elongated dual-channel DIMM memory stick with gold edge connectors
    drawRamStick(wx, wy, wz, colors, st) {
      const ctx = this.ctx;
      this.drawGroundShadow(wx, wz, 1.18, 0.52);

      // Gold edge-connector pins along the bottom
      ctx.save();
      for (let i = 0; i < 8; i++) {
        const xOff = -0.66 + i * 0.19;
        const g1 = this.isoProject(wx + xOff, wy + 0.16, wz + 0.10);
        const g2 = this.isoProject(wx + xOff, wy + 0.02, wz + 0.10);
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(g1.x, g1.y); ctx.lineTo(g2.x, g2.y); ctx.stroke();
      }
      ctx.restore();

      // Main vertical PCB body
      this.drawIsoBox(wx, wy + 0.14, wz, 1.62, 0.66, 0.24, colors);
      // Glowing top heatspreader bar
      this.drawIsoBox(wx, wy + 0.80, wz, 1.66, 0.12, 0.28, {
        top: colors.led, left: colors.top, right: colors.right, stroke: colors.stroke
      });

      // 4 dark DRAM IC modules on front face
      ctx.save();
      for (let i = 0; i < 4; i++) {
        const cx = wx - 0.54 + i * 0.36;
        const m1 = this.isoProject(cx - 0.11, wy + 0.66, wz + 0.13);
        const m2 = this.isoProject(cx + 0.11, wy + 0.66, wz + 0.13);
        const m3 = this.isoProject(cx + 0.11, wy + 0.28, wz + 0.13);
        const m4 = this.isoProject(cx - 0.11, wy + 0.28, wz + 0.13);
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.moveTo(m1.x, m1.y); ctx.lineTo(m2.x, m2.y); ctx.lineTo(m3.x, m3.y); ctx.lineTo(m4.x, m4.y);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }

    // 15. exchange_box: Isometric postal-routing cube with 3 outgoing routing arrows on top
    drawExchangeBox(wx, wy, wz, colors, st) {
      const ctx = this.ctx;
      this.drawGroundShadow(wx, wz, 0.96, 0.96);

      this.drawIsoBox(wx, wy, wz, 1.24, 0.94, 1.24, colors);

      ctx.save();
      const tc = this.isoProject(wx, wy + 0.96, wz);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.9;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // 3 fan-out routing arrows on top face
      const targets = [
        this.isoProject(wx + 0.42, wy + 0.96, wz - 0.34),
        this.isoProject(wx + 0.46, wy + 0.96, wz),
        this.isoProject(wx + 0.42, wy + 0.96, wz + 0.34)
      ];
      const origin = this.isoProject(wx - 0.38, wy + 0.96, wz);
      for (const t of targets) {
        ctx.beginPath();
        ctx.moveTo(origin.x, origin.y);
        ctx.lineTo(t.x, t.y);
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(t.x, t.y, 2.2, 0, Math.PI * 2); ctx.fill();
      }

      // Front mail-slot indicator
      const s1 = this.isoProject(wx - 0.34, wy + 0.56, wz + 0.63);
      const s2 = this.isoProject(wx + 0.34, wy + 0.56, wz + 0.63);
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(s1.x, s1.y); ctx.lineTo(s2.x, s2.y); ctx.stroke();
      ctx.restore();
    }

    // 16. hex_vault: Emerald 3D hexagonal document vault with leaf/doc emblem
    drawHexVault(wx, wy, wz, colors, st) {
      const ctx = this.ctx;
      this.drawGroundShadow(wx, wz, 1.04, 1.04);
      this.drawIsoHexPrism(wx, wy, wz, 0.80, 1.38, colors);

      // Leaf / JSON document emblem on top face
      const topC = this.isoProject(wx, wy + 1.40, wz);
      ctx.save();
      ctx.fillStyle = '#052e16';
      ctx.strokeStyle = '#bbf7d0';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(topC.x, topC.y, 11, 6.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(topC.x - 5, topC.y + 2);
      ctx.quadraticCurveTo(topC.x, topC.y - 5, topC.x + 6, topC.y - 1);
      ctx.stroke();
      ctx.restore();
    }

    // 17. cluster_rings: 3 mini isometric cylinders arranged in a triangle connected by sync lines
    drawClusterRings(wx, wy, wz, colors, st) {
      const ctx = this.ctx;
      this.drawGroundShadow(wx, wz, 1.22, 1.15);

      const offsets = [
        [0, -0.52],
        [-0.52, 0.38],
        [0.52, 0.38]
      ];

      // Sync ring connecting all 3 nodes
      ctx.save();
      const pts = offsets.map(([ox, oz]) => this.isoProject(wx + ox, wy + 0.45, wz + oz));
      ctx.strokeStyle = colors.led;
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      ctx.lineTo(pts[1].x, pts[1].y);
      ctx.lineTo(pts[2].x, pts[2].y);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // Draw 3 mini cylinders sorted back-to-front
      const sorted = offsets
        .map(([ox, oz]) => ({ x: wx + ox, z: wz + oz }))
        .sort((a, b) => (a.x + a.z) - (b.x + b.z));

      for (const n of sorted) {
        this.drawIsoCylinder(n.x, wy, n.z, 0.34, 0.96, colors, st);
      }
    }

    // 18. disk_cube: Compact metallic single-file storage cube with crisp disk icon on top
    drawDiskCube(wx, wy, wz, colors, st) {
      const ctx = this.ctx;
      this.drawGroundShadow(wx, wz, 0.84, 0.84);

      this.drawIsoBox(wx, wy, wz, 0.96, 0.88, 0.96, colors);

      const topC = this.isoProject(wx, wy + 0.90, wz);
      ctx.save();
      // Platter disc ring on top
      ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(topC.x, topC.y, 13, 6.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.ellipse(topC.x, topC.y, 3.6, 2, 0, 0, Math.PI * 2);
      ctx.fill();

      // Single front activity LED
      const led = this.isoProject(wx + 0.28, wy + 0.24, wz + 0.49);
      ctx.fillStyle = colors.led;
      ctx.shadowColor = colors.led;
      ctx.shadowBlur = 6;
      ctx.beginPath(); ctx.arc(led.x, led.y, 2.3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    getNodeColors(st) {
      const role = st.node.role;
      if (st.status === 'OVERLOAD') {
        const pulse = 0.5 + 0.5 * Math.sin(st.pulsePhase);
        return { top: pulse > 0.5 ? '#ef4444' : '#dc2626', left: '#991b1b', right: '#b91c1c', stroke: '#fca5a5', led: '#ef4444' };
      }
      if (st.status === 'WARNING') {
        return { top: '#f59e0b', left: '#92400e', right: '#b45309', stroke: '#fde68a', led: '#f59e0b' };
      }
      if (st.status === 'FAIL-FAST') {
        return { top: '#f59e0b', left: '#92400e', right: '#b45309', stroke: '#fde68a', led: '#f59e0b' };
      }
      if (st.status === 'COALESCING') {
        return { top: '#facc15', left: '#854d0e', right: '#ca8a04', stroke: '#fef08a', led: '#facc15' };
      }

      if (st.node.customAccent) {
        const base = st.node.customAccent;
        return {
          top: shadeHex(base, 14),
          left: shadeHex(base, -28),
          right: shadeHex(base, -12),
          stroke: shadeHex(base, 36),
          led: '#10b981'
        };
      }

      // Healthy state (load <= 80%): distinct role identity + crisp contrast in Light & Dark Mode
      switch (role) {
        case 'traffic_source': return { top: '#38bdf8', left: '#0369a1', right: '#0284c7', stroke: '#7dd3fc', led: '#10b981' };
        case 'rate_limiter':
        case 'circuit_breaker': return { top: '#8b5cf6', left: '#4c1d95', right: '#6d28d9', stroke: '#c4b5fd', led: '#10b981' };
        case 'memory_lock': return { top: '#ec4899', left: '#831843', right: '#be185d', stroke: '#f9a8d4', led: '#10b981' };
        case 'load_leveler':
        case 'coalescer': return { top: '#a855f7', left: '#581c87', right: '#7e22ce', stroke: '#d8b4fe', led: '#10b981' };
        case 'acid_storage': return { top: '#3b82f6', left: '#1e3a8a', right: '#1d4ed8', stroke: '#93c5fd', led: '#10b981' };
        case 'fallback_service': return { top: '#10b981', left: '#064e3b', right: '#047857', stroke: '#6ee7b7', led: '#34d399' };
        case 'external_api':
          return this.taxDegraded
            ? { top: '#ef4444', left: '#7f1d1d', right: '#991b1b', stroke: '#fca5a5', led: '#ef4444' }
            : { top: '#06b6d4', left: '#164e63', right: '#0e7490', stroke: '#67e8f9', led: '#10b981' };
        default: return { top: '#3b82f6', left: '#1e3a8a', right: '#1d4ed8', stroke: '#93c5fd', led: '#10b981' };
      }
    }

    drawPhysicalQueue(st) {
      const qCount = Math.floor(st.queueDepth);
      if (qCount <= 0) return;
      const [wx, , wz] = st.node.pos;
      const maxCols = 3;
      for (let i = 0; i < Math.min(qCount, 12); i++) {
        const col = i % maxCols;
        const layer = Math.floor(i / maxCols);
        const qx = wx - 1.35 - (col * 0.34);
        const qz = wz + 0.55 - (col * 0.15);
        const qy = layer * 0.32;
        this.drawIsoBox(qx, qy, qz, 0.25, 0.26, 0.25, {
          top: '#fb7185', left: '#9f1239', right: '#e11d48', stroke: '#fecdd3'
        }, layer === 0);
      }
    }

    drawPackets(topo) {
      const ctx = this.ctx;
      const theme = this._theme || this.getCanvasTheme();
      for (const p of this.packets) {
        const nFrom = topo.nodes.find(n => n.id === p.fromId);
        const nTo = topo.nodes.find(n => n.id === p.toId);
        if (!nFrom || !nTo) continue;

        const wx = nFrom.pos[0] + (nTo.pos[0] - nFrom.pos[0]) * p.t;
        const wz = nFrom.pos[2] + (nTo.pos[2] - nFrom.pos[2]) * p.t;
        const wy = 0.45 + Math.sin(p.t * Math.PI) * 0.45;
        const sp = this.isoProject(wx, wy, wz);

        ctx.save();
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.coalesced ? 14 : (theme.isDark ? 8 : 5);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = theme.packetStroke;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }
    }

    drawNodeLabel(st, topProj) {
      const ctx = this.ctx;
      const theme = this._theme || this.getCanvasTheme();
      const loadPct = Math.round(st.loadRatio * 100);
      const badgeColor = st.status === 'OVERLOAD'
        ? '#ef4444'
        : (st.status === 'FAIL-FAST' || st.status === 'COALESCING'
          ? '#d97706'
          : (theme.isDark ? '#38bdf8' : '#0284c7'));

      ctx.save();
      ctx.font = '700 10.5px Montserrat, sans-serif';
      const labelText = st.node.label;
      const metricsText = `${loadPct}% (${st.effectiveCap >= 1000 ? (st.effectiveCap / 1000).toFixed(1) + 'k' : st.effectiveCap})`;

      const textW = Math.max(ctx.measureText(labelText).width, ctx.measureText(metricsText).width) + 18;
      const boxX = topProj.x - textW / 2;
      const boxY = topProj.y - 44;

      if (!theme.isDark) {
        ctx.shadowColor = 'rgba(15, 23, 42, 0.14)';
        ctx.shadowBlur = 8;
        ctx.shadowOffsetY = 2;
      }

      const isSelected = this.selectedNodeId === st.node.id;
      const isHovered = this.hoveredNodeId === st.node.id;
      ctx.fillStyle = theme.labelBg;
      ctx.strokeStyle = isSelected ? '#2563eb' : (isHovered ? theme.labelHoverStroke : badgeColor);
      ctx.lineWidth = isSelected ? 2.2 : (isHovered ? 1.8 : 1.1);
      drawRoundRect(ctx, boxX, boxY, textW, 34, 6);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = theme.labelText;
      ctx.fillText(labelText, topProj.x, boxY + 13);

      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.fillStyle = badgeColor;
      ctx.fillText(metricsText, topProj.x, boxY + 26);

      ctx.restore();
    }

    renderFrame() {
      const ctx = this.ctx;
      if (!ctx || !this.viewW) return;

      const topo = this.getCurrentTopology();
      const theme = this.getCanvasTheme();
      this._theme = theme;

      const bgGrad = ctx.createRadialGradient(
        this.viewW * 0.5, this.viewH * 0.48, this.viewW * 0.08,
        this.viewW * 0.5, this.viewH * 0.5, this.viewW * 0.72
      );
      bgGrad.addColorStop(0, theme.bgInner);
      bgGrad.addColorStop(1, theme.bgOuter);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, this.viewW, this.viewH);

      this.drawIsoFloorGrid();
      this.drawEdges(topo);

      const sortedNodes = [...topo.nodes].sort((a, b) => (a.pos[0] + a.pos[2]) - (b.pos[0] + b.pos[2]));

      for (const node of sortedNodes) {
        const st = this.nodeStates.get(node.id);
        if (!st) continue;

        const [wx, , wz] = node.pos;
        const colors = this.getNodeColors(st);
        const shape = st.node.customShape || getDefaultShapeForRole(node.role);
        let labelHeight = 1.4;

        if (this.selectedNodeId === node.id) {
          this.drawSelectionHalo(wx, wz);
        }

        this.drawPhysicalQueue(st);

        switch (shape) {
          case 'laptop':
            this.drawClientWorkstation(wx, 0, wz, colors, st);
            labelHeight = 1.65;
            break;
          case 'smartphone':
            this.drawSmartphone(wx, 0, wz, colors, st);
            labelHeight = 1.72;
            break;
          case 'iot_hub':
            this.drawIotHub(wx, 0, wz, colors, st);
            labelHeight = 1.78;
            break;
          case 'shield_gate':
            this.drawSecurityGate(wx, 0, wz, colors, st);
            labelHeight = 1.82;
            break;
          case 'router_box':
            this.drawRouterBox(wx, 0, wz, colors, st);
            labelHeight = 1.42;
            break;
          case 'hex_gateway':
            this.drawHexGateway(wx, 0, wz, colors, st);
            labelHeight = 1.56;
            break;
          case 'server_compact':
            this.drawServerCompact(wx, 0, wz, colors, st);
            labelHeight = 1.28;
            break;
          case 'server_blade':
            this.drawServerBlade(wx, 0, wz, colors, st);
            labelHeight = 1.74;
            break;
          case 'server_enterprise':
            this.drawServerEnterprise(wx, 0, wz, colors, st);
            labelHeight = 2.24;
            break;
          case 'server_rack':
            this.drawServerRack(wx, 0, wz, colors, st);
            labelHeight = 1.82;
            break;
          case 'memory_chip':
            this.drawMemoryChip(wx, 0, wz, colors, st);
            labelHeight = 0.92;
            break;
          case 'ram_stick':
            this.drawRamStick(wx, 0, wz, colors, st);
            labelHeight = 1.22;
            break;
          case 'pipeline':
            this.drawMessagePipeline(wx, 0, wz, colors, st);
            labelHeight = 1.25;
            break;
          case 'exchange_box':
            this.drawExchangeBox(wx, 0, wz, colors, st);
            labelHeight = 1.28;
            break;
          case 'cylinder_db':
            this.drawIsoCylinder(wx, 0, wz, 0.72, 1.65, colors, st);
            labelHeight = 1.72;
            break;
          case 'hex_vault':
            this.drawHexVault(wx, 0, wz, colors, st);
            labelHeight = 1.68;
            break;
          case 'cluster_rings':
            this.drawClusterRings(wx, 0, wz, colors, st);
            labelHeight = 1.38;
            break;
          case 'disk_cube':
            this.drawDiskCube(wx, 0, wz, colors, st);
            labelHeight = 1.22;
            break;
          case 'fallback_node':
            this.drawFallbackNode(wx, 0, wz, colors, st);
            labelHeight = 1.22;
            break;
          default:
            this.drawIsoBox(wx, 0, wz, 1.35, 1.15, 1.35, colors);
            labelHeight = 1.25;
            break;
        }

        const topProj = this.isoProject(wx, labelHeight, wz);
        st.screenPos = topProj;
        st.centerPos = this.isoProject(wx, labelHeight * 0.45, wz);
      }

      this.drawPackets(topo);

      for (const node of sortedNodes) {
        const st = this.nodeStates.get(node.id);
        if (st) this.drawNodeLabel(st, st.screenPos);
      }
    }

    startLoop() {
      const loop = (now) => {
        const dt = Math.min(0.05, (now - this.lastTime) / 1000);
        this.lastTime = now;
        if (this.running) {
          this.animTime += dt;
          this.stepPhysics(dt);
        }
        this.renderFrame();
        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    }

    destroy() {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      if (this._resizeHandler) window.removeEventListener('resize', this._resizeHandler);
      if (this._windowMouseMoveHandler) window.removeEventListener('mousemove', this._windowMouseMoveHandler);
      if (this._windowMouseUpHandler) window.removeEventListener('mouseup', this._windowMouseUpHandler);
    }
  }

  window.Iso3DSimulator = Iso3DSimulator;
})(window);
