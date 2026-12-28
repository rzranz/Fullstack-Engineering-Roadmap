/**
 * Extra Engineering Modules:
 * 1. Rust Systems Programming (5 Modules: rust01..rust05) based on https://rust-lang.org/learn/
 * 2. DevOps & CLI Cheatsheet (5 Modules: cs01..cs05) curated from practical CLI & engineering references
 */
window.EXTRA_MODULES = [
  // =========================================================================
  // TRACK 1: RUST SYSTEMS PROGRAMMING (rust01..rust05)
  // =========================================================================
  {
    id: 'rust01',
    mode: 'fullstack',
    order: 1,
    track: 'Rust Systems Programming',
    title: 'RUST-01: Dasar Fundamental Rust, Cargo & Memory Safety Tanpa Garbage Collector',
    level: 'Beginner',
    summary: 'Dasar Fundamental: Bayangkan gudang logistik yang setiap barangnya punya kartu pemilik jelas sehingga tidak butuh petugas kebersihan keliling untuk membuang barang tak bertuan. Penjelasan Teknis: Rust menjamin memory safety dan bebas data race pada saat kompilasi (compile-time) melalui Ownership dan Borrow Checker tanpa overhead Garbage Collector, dikelola secara terpadu dengan Cargo dan rustup.',
    concepts: [
      [
        'Dasar Fundamental: Memory Safety Tanpa GC',
        'Analogi Pemula: Bahasa seperti Java/Go memakai Garbage Collector seperti petugas kebersihan yang sesekali menghentikan aktivitas gudang untuk menyapu sampah, sedangkan C/C++ menyerahkan semua pembersihan ke pekerja secara manual sehingga rawan lupa atau membuang barang yang masih dipakai. Penjelasan Teknis: Rust menggunakan sistem Ownership di compile-time; setiap nilai dibebaskan secara deterministik (RAII/Drop) tepat ketika pemiliknya keluar dari scope tanpa runtime GC pause.'
      ],
      [
        'Toolchain Resmi: rustup, rustc & Cargo',
        'Rustup: Manajer versi toolchain untuk berpindah antara channel stable, beta, nightly, serta menambah target kompilasi (mis. wasm32-unknown-unknown). Cargo: Build system sekaligus package manager resmi Rust (mirip npm + Go CLI) untuk cargo new, cargo check, cargo test, cargo clippy, dan manajemen crate di Cargo.toml / Cargo.lock.'
      ],
      [
        'Immutability by Default & Shadowing',
        'Default Immutable: Variabel dengan let x = 5 tidak dapat diubah kecuali secara eksplisit diberi keyword mut (let mut x = 5). Shadowing: Mendeklarasikan ulang let x = x.len() memungkinkan transformasi nilai sekaligus mengubah tipe data secara aman tanpa membuat variabel menjadi mutable secara permanen.'
      ],
      [
        'Jalur Belajar Resmi rust-lang.org/learn',
        'The Rust Book: Buku resmi yang membangun pemahaman dari prinsip dasar hingga proyek CLI dan web server multithreaded. Rust by Example & Rustlings: Latihan interaktif berbasis kode dan compiler error untuk melatih intuisi membaca pesan rustc secara langsung.'
      ]
    ],
    compare: 'C/C++: Cepat tanpa GC tetapi rawan use-after-free, buffer overflow, dan data race di runtime. Go/Java: Aman memori dengan Garbage Collector tetapi memiliki overhead memori dan jeda GC pada workload ultra-low-latency. Rust: Menggabungkan performa native setara C/C++ dengan jaminan memory safety di waktu kompilasi.',
    tables: [
      {
        title: 'Perintah Inti Cargo & Rust Toolchain Sehari-hari',
        headers: ['Perintah', 'Fungsi Utama', 'Kapan Dipakai'],
        rows: [
          ['cargo new nama_proyek', 'Membuat kerangka proyek binary + Cargo.toml', 'Inisialisasi proyek baru'],
          ['cargo check', 'Memeriksa tipe & borrow checker tanpa menghasilkan binary penuh', 'Feedback super cepat saat coding'],
          ['cargo run --release', 'Kompilasi dengan optimasi penuh (-O) lalu jalankan', 'Benchmark atau produksi'],
          ['cargo test', 'Menjalankan unit test, integration test, dan doc test', 'Validasi perilaku & regresi'],
          ['cargo clippy && cargo fmt', 'Linter idiomatis Rust dan formatter kode standar', 'Quality gate sebelum commit']
        ]
      }
    ],
    code: {
      language: 'rust',
      content: `// src/main.rs — Immutability by default, shadowing, dan deterministic Drop
fn main() {
    let service_name = "order-engine"; // immutable by default
    let mut retries: u32 = 0;          // eksplisit mutable

    retries += 1;
    let retries = format!("attempt-{}", retries); // shadowing mengubah tipe u32 -> String

    {
        let temp_buffer = String::from("payload-sementara");
        println!("Memproses {} ({})", service_name, temp_buffer);
    } // temp_buffer otomatis di-drop (memori dibebaskan) tepat di sini, tanpa GC!

    println!("Status: {}", retries);
}`
    },
    practices: [
      'Gunakan cargo check selama iterasi cepat dan cargo clippy untuk menangkap anti-pattern idiomatis sebelum PR.',
      'Biasakan membaca pesan error compiler rustc secara utuh karena biasanya menyertakan saran perbaikan konkret.',
      'Jalankan rustup doc --book untuk membuka The Rust Book secara offline langsung dari mesin lokal.'
    ],
    case: 'Dasar Fundamental: Layanan proxy berkecepatan tinggi sering mengalami lonjakan latensi (tail latency P99) akibat jeda Garbage Collector saat trafik memuncak. Penjelasan Teknis: Migrasi worker pemroses paket ke Rust menghilangkan GC pause sepenuhnya, menurunkan konsumsi RAM hingga >60%, dan menangkap bug memori sebelum kode pernah menyentuh staging.',
    exercise: {
      scenario: 'Anda baru menginisialisasi proyek CLI baru menggunakan cargo new log-scanner dan ingin memastikan kode rapi serta lulus audit linter.',
      task: 'Tuliskan urutan perintah Cargo untuk membuat proyek, mengecek kompilasi cepat, menjalankan linter Clippy, memformat kode, dan membuat build rilis teroptimasi.'
    },
    quiz: {
      question: 'Bagaimana Rust menjamin memory safety tanpa menggunakan Garbage Collector?',
      options: [
        'Menyerahkan panggilan malloc() dan free() secara manual kepada programmer di setiap fungsi.',
        'Menegakkan aturan Ownership dan Borrow Checker pada waktu kompilasi serta membebaskan memori otomatis saat pemilik keluar dari scope.',
        'Menyimpan seluruh variabel di stack dan melarang alokasi heap sama sekali.'
      ],
      answer: 1,
      explanation: 'Rust menegakkan Ownership dan Borrowing di compile-time; ketika pemilik nilai keluar dari scope, trait Drop dipanggil otomatis untuk membebaskan memori secara deterministik.'
    }
  },
  {
    id: 'rust02',
    mode: 'fullstack',
    order: 2,
    track: 'Rust Systems Programming',
    title: 'RUST-02: Ownership, Borrowing (&T / &mut T) & Lifetimes',
    level: 'Intermediate',
    summary: 'Dasar Fundamental: Bayangkan sebuah buku catatan fisik di kantor—hanya satu orang yang memegang hak milik, banyak orang boleh meminjam untuk membaca bersamaan, tetapi saat satu orang meminjam untuk mengedit maka tidak boleh ada pembaca lain agar isinya tidak kacau. Penjelasan Teknis: Ownership mengatur alokasi heap (Move vs Copy), Borrowing menegakkan aturan Aliasing XOR Mutability (&T vs &mut T), dan Lifetimes (\'a) membuktikan ke compiler bahwa referensi tidak pernah hidup lebih lama dari datanya (mencegah dangling pointer).',
    concepts: [
      [
        'Dasar Fundamental: 3 Hukum Ownership & Move Semantics',
        'Analogi Pemula: Kunci mobil asli hanya bisa dipegang satu pengemudi pada satu waktu; jika diserahkan ke teman, Anda tidak lagi memegang kunci itu. Penjelasan Teknis: Setiap nilai di Rust memiliki tepat satu owner, hanya boleh ada satu owner pada satu waktu (Move memindahkan pointer heap agar tidak terjadi double-free), dan saat owner keluar dari scope nilai langsung di-drop. Tipe primitif stack (i32, bool, f64) mengimplementasikan trait Copy sehingga disalin murah.'
      ],
      [
        'Borrowing: Shared (&T) vs Mutable (&mut T)',
        'Aturan Emas (Aliasing XOR Mutability): Pada satu waktu dan scope yang sama, Anda boleh memiliki BANYAK immutable reference (&T) ATAU TEPAT SATU mutable reference (&mut T), tetapi tidak keduanya bersamaan. Manfaat Teknis: Aturan ini membasmi data race dan iterator invalidation langsung di waktu kompilasi.'
      ],
      [
        'Slices (&str dan &[T]) Tanpa Alokasi Ulang',
        'Konsep Slice: Referensi ke sebagian elemen berurutan dari koleksi (String atau Vec<T>) tanpa mengambil alih kepemilikan data. Praktik Idiomatis: Terima parameter fungsi sebagai &str daripada &String, dan &[T] daripada &Vec<T>, agar fungsi fleksibel menerima literal maupun potongan data tanpa clone.'
      ],
      [
        'Lifetimes (\'a) & Lifetime Elision',
        'Analogi Pemula: Stiker tanggal kedaluwarsa pada kartu pinjam perpustakaan memastikan peminjam mengembalikan kartu sebelum bukunya dimusnahkan. Penjelasan Teknis: Anotasi lifetime seperti fn longest<\'a>(x: &\'a str, y: &\'a str) -> &\'a str tidak mengubah umur nilai, melainkan memberi tahu borrow checker hubungan umur antara referensi input dan output agar tidak terjadi dangling reference.'
      ]
    ],
    compare: 'Clone Berlebihan: Memanggil .clone() di mana-mana memang membungkam borrow checker, tetapi menyalin memori heap berulang kali dan mengorbankan performa. Borrowing & Slices: Meminjam data secara zero-copy menjaga performa puncak sambil tetap dijamin aman oleh compiler.',
    tables: [
      {
        title: 'Ringkasan Jenis Akses Data di Rust',
        headers: ['Bentuk', 'Kepemilikan', 'Boleh Edit?', 'Jumlah Bersamaan', 'Kapan Dipakai'],
        rows: [
          ['T (Owned)', 'Pindah (Move)', 'Ya (jika mut)', '1 owner', 'Fungsi mengonsumsi/menyimpan data permanen'],
          ['&T (Shared Ref)', 'Pinjam', 'Tidak', 'Tak terbatas', 'Membaca data tanpa menyalin (read-only)'],
          ['&mut T (Mut Ref)', 'Pinjam', 'Ya', 'Maksimal 1', 'Memodifikasi data in-place secara eksklusif'],
          ['&str / &[T]', 'Pinjam potongan', 'Tidak', 'Tak terbatas', 'Parameter fungsi string/array yang idiomatis']
        ]
      }
    ],
    code: {
      language: 'rust',
      content: `// Contoh Ownership, Borrowing (&str / &mut), dan Explicit Lifetime ('a)
fn append_tag(target: &mut String, tag: &str) {
    target.push_str(" [");
    target.push_str(tag);
    target.push(']');
}

// Lifetime 'a menyatakan hasil pinjaman hidup selama referensi terpendek dari a atau b
fn longest<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}

fn main() {
    let mut title = String::from("Rust API");
    append_tag(&mut title, "v1"); // pinjam mutable sementara

    let r1 = &title;              // boleh banyak immutable borrow bersamaan
    let r2 = &title;
    println!("{} | {}", r1, r2);  // Non-Lexical Lifetimes (NLL): r1 & r2 selesai di sini

    let winner = longest(&title, "Go");
    println!("Terpanjang: {}", winner);
}`
    },
    practices: [
      'Gunakan &str dan &[T] pada signature fungsi read-only dibanding &String atau &Vec<T>.',
      'Saat baru belajar, prioritaskan desain data yang jelas kepemilikannya sebelum terburu-buru memakai lifetime kompleks pada struct.',
      'Pahami Non-Lexical Lifetimes (NLL): masa hidup referensi berakhir pada titik terakhir ia dipakai, bukan di akhir blok kurung kurawal.'
    ],
    case: 'Dasar Fundamental: Bug klasik di aplikasi C++ terjadi ketika sebuah pointer masih menunjuk ke baris teks yang sudah dihapus dari memori. Penjelasan Teknis: Di Rust, fungsi yang mencoba mengembalikan &String lokal akan langsung ditolak compiler dengan pesan "cannot return reference to local variable", memaksa developer mengembalikan owned String atau meminjam dari input yang hidup lebih lama.',
    exercise: {
      scenario: 'Sebuah fungsi menerima Vec<String> hanya untuk menghitung total karakter, tetapi pemanggil masih membutuhkan Vec tersebut setelah fungsi selesai.',
      task: 'Jelaskan mengapa menerima Vec<String> langsung akan menyebabkan error "value borrowed here after move" dan ubah signature parameternya menjadi idiomatis.'
    },
    quiz: {
      question: 'Manakah aturan Borrowing yang ditegakkan oleh Rust Borrow Checker pada scope yang sama?',
      options: [
        'Boleh memiliki banyak &mut T sekaligus asalkan berada di satu thread.',
        'Boleh memiliki banyak &T ATAU tepat satu &mut T, tetapi tidak keduanya secara bersamaan.',
        'Setiap referensi &T wajib diberi anotasi lifetime manual tanpa pengecualian.'
      ],
      answer: 1,
      explanation: 'Aturan Aliasing XOR Mutability mengizinkan banyak pembaca (&T) atau tepat satu penulis eksklusif (&mut T) pada satu waktu.'
    }
  },
  {
    id: 'rust03',
    mode: 'fullstack',
    order: 3,
    track: 'Rust Systems Programming',
    title: 'RUST-03: Structs, Enums, Pattern Matching (match) & Error Handling (Option/Result)',
    level: 'Intermediate',
    summary: 'Dasar Fundamental: Bayangkan formulir paket pengiriman yang tidak pernah membiarkan kolom "kosong misterius" (null)—paket wajib berstatus jelas AdaIsi(barang) atau Kosong, dan kurir wajib menandatangani penanganan untuk kedua kasus. Penjelasan Teknis: Rust mengganti null dan exception tak terduga dengan Algebraic Data Types (struct & enum), exhaustive pattern matching (match), serta tipe Option<T> dan Result<T, E> dengan operator propagasi ?.',
    concepts: [
      [
        'Dasar Fundamental: Tidak Ada Null, Hanya Option<T>',
        'Analogi Pemula: Daripada memberi kotak kosong tak bertanda yang bisa meledakkan program (NullPointerException), Rust membungkus nilai opsional dalam amplop berlabel Some(nilai) atau None. Penjelasan Teknis: Compiler memaksa kode membongkar Option<T> secara eksplisit lewat match, if let, atau combinator (.map, .unwrap_or_else) sebelum nilai di dalamnya boleh digunakan.'
      ],
      [
        'Structs & impl Blocks untuk Domain Modeling',
        'Data & Perilaku Terpisah: Struct mendefinisikan bentuk data (Named Struct, Tuple Struct, Unit Struct), sementara blok impl menambahkan method (&self, &mut self, self) dan associated constructor (Self::new). Newtype Pattern: Membungkus tipe primitif seperti struct UserId(u64) mencegah tertukarnya ID order dengan ID user secara tidak sengaja.'
      ],
      [
        'Rich Enums & Exhaustive Pattern Matching',
        'Enum Berdata (Tagged Union): Setiap varian enum Rust dapat menyimpan payload berbeda (mis. PaymentState::Pending, PaymentState::Paid { tx_id: String }, PaymentState::Failed(String)). Exhaustive match: Compiler menolak kompilasi jika ada satu pun varian enum yang lupa ditangani—sangat aman saat menambah status bisnis baru.'
      ],
      [
        'Recoverable vs Unrecoverable Errors (Result<T, E> & ?)',
        'Result<T, E>: Mengembalikan Ok(value) atau Err(error) untuk kegagalan yang bisa dipulihkan (I/O, parsing, validasi API). Operator ?: Meneruskan Err(e) secara ringkas ke pemanggil dengan konversi otomatis via trait From. Panic: Hanya dipakai untuk invariant rusak/bug fatal; hindari .unwrap() pada kode produksi.'
      ]
    ],
    compare: 'Try-Catch Exception (Java/JS): Error sering tersembunyi dari signature fungsi sehingga mudah lupa ditangkap sampai crash di produksi. Result<T, E> + match di Rust: Kemungkinan gagal menjadi bagian eksplisit dari kontrak tipe fungsi dan diverifikasi compiler.',
    tables: [
      {
        title: 'Pola Penanganan Option & Result yang Aman di Produksi',
        headers: ['Pola / Method', 'Perilaku', 'Rekomendasi Produksi'],
        rows: [
          ['expr?', 'Ekstrak Ok/Some atau return Err/None lebih awal', 'Pilihan utama di fungsi bisnis & handler'],
          ['match val { ... }', 'Tangani setiap cabang secara exhaustive', 'Wajib untuk state machine & domain enum'],
          ['unwrap_or_default() / map_err()', 'Fallback aman atau ubah tipe error', 'Sangat bersih untuk pipeline transformasi'],
          ['unwrap() / expect()', 'Langsung panic jika None/Err', 'Hanya di test, prototipe, atau invariant pasti']
        ]
      }
    ],
    code: {
      language: 'rust',
      content: `// Domain modeling dengan Enum berdata, Result<T, E>, dan operator ?
#[derive(Debug)]
enum OrderError {
    EmptyItem,
    InvalidAmount(i64),
}

struct Order {
    item: String,
    amount_idr: i64,
}

impl Order {
    fn new(item: &str, amount_idr: i64) -> Result<Self, OrderError> {
        if item.trim().is_empty() {
            return Err(OrderError::EmptyItem);
        }
        if amount_idr <= 0 {
            return Err(OrderError::InvalidAmount(amount_idr));
        }
        Ok(Self { item: item.to_string(), amount_idr })
    }
}

fn process_checkout(item: &str, amount: i64) -> Result<String, OrderError> {
    let order = Order::new(item, amount)?; // propagasi error bersih tanpa nested if
    Ok(format!("Order '{}' senilai Rp{} diproses", order.item, order.amount_idr))
}`
    },
    practices: [
      'Gunakan crate thiserror untuk mendefinisikan enum error library yang terstruktur, dan anyhow untuk aplikasi CLI/binary.',
      'Hindari .unwrap() pada input pengguna, jaringan, atau file sistem; ganti dengan operator ? atau match.',
      'Manfaatkan if let / let-else untuk mencocokkan satu pola penting tanpa boilerplate match panjang.'
    ],
    case: 'Dasar Fundamental: Pada sistem pembayaran, penambahan status baru Refunded sering terlewat di 1 dari 5 file switch-case sehingga memicu bug saldo. Penjelasan Teknis: Dengan Rust enum dan exhaustive match, menambahkan varian PaymentStatus::Refunded langsung memunculkan error kompilasi di setiap lokasi yang belum menanganinya.',
    exercise: {
      scenario: 'Anda memiliki enum AuthState { Guest, Authenticated { user_id: u64, role: String }, Suspended(String) }.',
      task: 'Tuliskan ekspresi match yang mengembalikan pesan akses untuk tiap varian, dan gunakan guard agar hanya role "admin" yang diizinkan mengakses panel audit.'
    },
    quiz: {
      question: 'Apa fungsi utama operator tanda tanya (?) pada ekspresi yang mengembalikan Result<T, E>?',
      options: [
        'Mengabaikan error dan menggantinya dengan nilai nol secara diam-diam.',
        'Mengambil nilai di dalam Ok(T), atau langsung mengembalikan Err(E) ke pemanggil fungsi jika gagal.',
        'Mematikan program (panic) segera setelah error pertama ditemukan.'
      ],
      answer: 1,
      explanation: 'Operator ? menyederhanakan propagasi error: jika Ok(v) ia mengevaluasi menjadi v, jika Err(e) ia langsung melakukan early return dengan mengonversi error melalui trait From.'
    }
  },
  {
    id: 'rust04',
    mode: 'fullstack',
    order: 4,
    track: 'Rust Systems Programming',
    title: 'RUST-04: Traits, Generics, Iterators & Zero-Cost Abstractions',
    level: 'Intermediate',
    summary: 'Dasar Fundamental: Bayangkan stopkontak listrik standar—perangkat apa pun (lampu, charger, kipas) bisa dicolok selama mematuhi bentuk colokan yang sama, tanpa perlu adaptor lambat di tengahnya. Penjelasan Teknis: Traits mendefinisikan perilaku bersama (composition over inheritance), Generics dengan Monomorphization menghasilkan kode mesin khusus per tipe tanpa biaya runtime, dan Iterators memproses koleksi secara lazy (zero-cost abstraction).',
    concepts: [
      [
        'Dasar Fundamental: Traits sebagai Kontrak Perilaku',
        'Analogi Pemula: Daripada memakai silsilah pewarisan kelas (inheritance) yang kaku, Rust memakai kontrak kemampuan seperti "BisaDicetak" atau "BisaDiserialisasi" yang bisa ditempelkan ke struct mana pun. Penjelasan Teknis: Trait mirip interface di Go/Java namun dapat membawa default implementation, associated types, dan diimplementasikan untuk tipe eksternal (selama memenuhi orphan rule).'
      ],
      [
        'Generics, Trait Bounds & Monomorphization',
        'Static Dispatch (impl Trait / <T: Trait>): Compiler menggandakan dan mengoptimalkan fungsi generik untuk setiap tipe konkret yang dipakai (Monomorphization), sehingga kecepatan eksekusinya sama persis dengan kode yang ditulis manual. Dynamic Dispatch (Box<dyn Trait>): Dipakai saat koleksi heterogen (berbeda tipe konkret) harus disimpan dalam satu Vec<Box<dyn Trait>> dengan biaya vtable kecil.'
      ],
      [
        'Iterators, Closures & Zero-Cost Abstractions',
        'Lazy Evaluation: Rantai .iter().filter(...).map(...) tidak mengalokasikan array sementara di tiap langkah; pekerjaan baru dieksekusi saat consumer (.collect(), .sum(), .fold()) dipanggil. Zero-Cost Abstraction: Kode deklaratif tingkat tinggi ini dikompilasi LLVM menjadi loop mesin secepat (atau bahkan lebih cepat dari) loop indeks manual.'
      ],
      [
        'Standard Library Traits yang Wajib Dikenal',
        'Derivable Traits: #[derive(Debug, Clone, PartialEq, Eq, Hash)] menghemat boilerplate secara aman. Conversion & Formatting: From/Into untuk konversi bebas gagal, TryFrom untuk konversi berisiko gagal, serta Display untuk output ramah pengguna.'
      ]
    ],
    compare: 'OOP Inheritance Mendalam: Sering memicu fragile base class dan vtable overhead tersembunyi. Trait Composition + Static Dispatch di Rust: Kode modular, mudah di-mock saat testing, dan tetap teroptimasi penuh di compile-time.',
    tables: [
      {
        title: 'Static Dispatch (Generics) vs Dynamic Dispatch (dyn Trait)',
        headers: ['Aspek', 'Static Dispatch (<T: Trait>)', 'Dynamic Dispatch (&dyn Trait / Box<dyn Trait>)'],
        rows: [
          ['Mekanisme', 'Monomorphization saat kompilasi', 'Vtable lookup saat runtime'],
          ['Performa', 'Maksimal (bisa di-inline compiler)', 'Sangat cepat, sedikit overhead indirection'],
          ['Ukuran Binary', 'Bisa lebih besar jika banyak tipe', 'Lebih ringkas'],
          ['Koleksi Heterogen', 'Tidak bisa campur tipe di satu Vec', 'Bisa (Vec<Box<dyn Notifier>>)']
        ]
      }
    ],
    code: {
      language: 'rust',
      content: `// Trait, Generic Bound, dan Lazy Iterator Pipeline (Zero-Cost Abstraction)
trait Scorable {
    fn score(&self) -> u32;
}

struct Task { name: String, weight: u32, done: bool }

impl Scorable for Task {
    fn score(&self) -> u32 { if self.done { self.weight } else { 0 } }
}

// Static dispatch: dikompilasi khusus per tipe T tanpa runtime vtable
fn total_score<T: Scorable>(items: &[T]) -> u32 {
    items.iter().map(Scorable::score).sum()
}

fn main() {
    let tasks = vec![
        Task { name: "Build".into(), weight: 40, done: true },
        Task { name: "Test".into(), weight: 60, done: true },
    ];
    let done_names: Vec<&str> = tasks.iter()
        .filter(|t| t.done)
        .map(|t| t.name.as_str())
        .collect();
    println!("Selesai: {:?} | Skor: {}", done_names, total_score(&tasks));
}`
    },
    practices: [
      'Pilih static dispatch (<T: Trait> atau impl Trait) sebagai default; gunakan dyn Trait hanya ketika benar-benar butuh tipe heterogen di runtime.',
      'Implementasikan From<A> for B daripada Into<B> for A karena Rust otomatis menyediakan implementasi Into secara gratis.',
      'Manfaatkan iterator combinator (.filter_map, .enumerate, .fold) daripada indexing manual vec[i] yang bisa panic jika out-of-bounds.'
    ],
    case: 'Dasar Fundamental: Pipeline ETL pemroses jutaan baris log sering lambat di bahasa scripting karena tiap operasi filter/map membuat list baru di memori. Penjelasan Teknis: Di Rust, rantai iterator memproses setiap baris secara streaming dalam satu pass CPU tanpa alokasi intermediate, mempercepat pemrosesan log hingga belasan kali lipat.',
    exercise: {
      scenario: 'Anda membangun sistem notifikasi yang mendukung Email, Slack, dan Webhook dalam satu daftar antrean yang sama.',
      task: 'Rancang trait Notifier dan jelaskan mengapa daftar antrean campuran tersebut memerlukan Vec<Box<dyn Notifier>> alih-alih Vec<impl Notifier>.'
    },
    quiz: {
      question: 'Apa yang dimaksud dengan Monomorphization pada generics Rust?',
      options: [
        'Mengubah seluruh tipe data menjadi satu objek dinamis di heap saat runtime.',
        'Proses compiler menghasilkan implementasi kode khusus untuk setiap tipe konkret yang digunakan sehingga tidak ada biaya runtime dispatch.',
        'Membatasi trait agar hanya bisa diimplementasikan oleh satu struct saja.'
      ],
      answer: 1,
      explanation: 'Monomorphization mengubah kode generik menjadi versi konkret untuk setiap tipe yang dipakai saat kompilasi, menghasilkan performa setara kode non-generik.'
    }
  },
  {
    id: 'rust05',
    mode: 'fullstack',
    order: 5,
    track: 'Rust Systems Programming',
    title: 'RUST-05: Fearless Concurrency (Send/Sync, Channels, Arc<Mutex>) & Async Rust (Tokio/Axum)',
    level: 'Advanced',
    summary: 'Dasar Fundamental: Bayangkan dapur restoran dengan banyak koki—jika mereka mengirim pesanan lewat jendela pesan (channel) atau memakai papan catatan yang dikunci bergiliran, tidak ada pesanan yang tertimpa secara misterius. Penjelasan Teknis: Rust mencegah data race lintas-thread di compile-time lewat marker trait Send dan Sync, menyediakan mpsc channels dan Arc<Mutex<T>>, serta mendukung konkurensi I/O masif via async/await dan runtime Tokio/Axum.',
    concepts: [
      [
        'Dasar Fundamental: Fearless Concurrency (Send & Sync)',
        'Analogi Pemula: Tidak semua barang aman dipindahkan antar ruangan oleh banyak orang; Rust memberi label otomatis mana data yang aman dikirim ke thread lain (Send) dan mana yang aman dibaca bersama lintas thread (Sync). Penjelasan Teknis: Tipe non-thread-safe seperti Rc<T> tidak mengimplementasikan Send, sehingga compiler langsung menolak jika Anda mencoba mengirimnya ke thread::spawn—menghilangkan race condition sebelum program berjalan.'
      ],
      [
        'Message Passing (Channels) vs Shared State (Arc<Mutex<T>>)',
        'Channels (std::sync::mpsc): "Jangan berkomunikasi dengan berbagi memori; berbagilah memori dengan berkomunikasi" via tx.send() dan rx.recv(). Shared State: Gunakan Arc<T> (Atomic Reference Counting) untuk berbagi kepemilikan lintas thread, dipadukan dengan Mutex<T> atau RwLock<T> agar mutasi tetap eksklusif.'
      ],
      [
        'Async/Await, Futures & Runtime Tokio',
        'Future yang Lazy: Fungsi async fn mengembalikan Future yang tidak melakukan apa-apa sampai di-.await dan di-poll oleh executor seperti Tokio. Kapan Async vs OS Thread: Gunakan Tokio async untuk I/O-bound tinggi (ribuan koneksi HTTP/WebSocket/DB), dan gunakan OS thread / rayon / spawn_blocking untuk komputasi CPU-bound berat.'
      ],
      [
        'Ekosistem Real-World: CLI, Web (Axum) & WebAssembly',
        'Web Backend: Axum + Tokio + SQLx + Serde menghadirkan API berlatensi mikrodetik dengan type-safe extractor. CLI & Wasm: Crate seperti clap (CLI) dan wasm-bindgen (WebAssembly) menjadikan Rust serbaguna dari sistem backend, tooling developer, hingga modul performa tinggi di browser.'
      ]
    ],
    compare: 'Multithreading Tradisional: Data race sering baru muncul acak di produksi saat beban tinggi dan sangat sulit direproduksi. Fearless Concurrency Rust: Pelanggaran akses paralel ditolak compiler sejak awal; developer tinggal fokus mencegah deadlock logis dan blocking di dalam async runtime.',
    tables: [
      {
        title: 'Panduan Memilih Primitif Concurrency di Rust',
        headers: ['Kebutuhan', 'Primitif Rust', 'Catatan Penting'],
        rows: [
          ['Komunikasi satu arah antar worker', 'std::sync::mpsc / tokio::sync::mpsc', 'Kepemilikan data berpindah bersih ke penerima'],
          ['Berbagi state mutable lintas thread', 'Arc<Mutex<T>> atau Arc<RwLock<T>>', 'Lepas lock sesingkat mungkin; hindari hold across .await'],
          ['Ribuan koneksi jaringan (I/O-bound)', 'Tokio async/await + tokio::spawn', 'Jangan panggil operasi blocking CPU langsung di task async'],
          ['Paralelisme data (CPU-bound)', 'Rayon (.par_iter()) / spawn_blocking', 'Memanfaatkan semua core CPU tanpa mengganggu reactor I/O']
        ]
      }
    ],
    code: {
      language: 'rust',
      content: `// Shared state aman lintas thread dengan Arc<Mutex<T>> + join
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let counter = Arc::new(Mutex::new(0_u32));
    let mut handles = Vec::new();

    for _ in 0..4 {
        let counter_ref = Arc::clone(&counter);
        let handle = thread::spawn(move || {
            let mut num = counter_ref.lock().expect("mutex poisoned");
            *num += 1;
        }); // MutexGuard otomatis unlock saat keluar scope!
        handles.push(handle);
    }

    for h in handles {
        h.join().expect("thread panicking");
    }
    println!("Total akhir: {}", *counter.lock().unwrap());
}`
    },
    practices: [
      'Jangan menahan std::sync::MutexGuard melewati titik .await di dalam kode async Tokio karena dapat memicu deadlock atau compiler error (!Send).',
      'Gunakan tokio::task::spawn_blocking untuk komputasi berat (mis. hashing Argon2/bcrypt, kompresi) di dalam server web Axum.',
      'Manfaatkan tokio::select! dan tokio::time::timeout agar setiap panggilan I/O eksternal memiliki batas waktu dan mendukung graceful shutdown.'
    ],
    case: 'Dasar Fundamental: Server API yang memproses 10.000 koneksi bersamaan dengan 1 OS thread per koneksi akan kehabisan RAM untuk stack thread. Penjelasan Teknis: Dengan Tokio async runtime dan Axum, ribuan koneksi ditangani secara kooperatif pada segelintir worker thread dengan footprint memori sangat kecil, sementara Rust memastikan tidak ada data race pada state bersama.',
    exercise: {
      scenario: 'Anda memiliki server async Axum yang perlu membaca konfigurasi cache bersama (sering dibaca, jarang diubah) dan menjalankan enkripsi file besar.',
      task: 'Tentukan primitif yang tepat untuk cache bersama tersebut serta cara mengeksekusi enkripsi CPU-bound agar tidak memblokir worker thread Tokio.'
    },
    quiz: {
      question: 'Mengapa Rc<T> ditolak oleh compiler saat dikirim ke thread lain melalui thread::spawn, sedangkan Arc<T> diizinkan?',
      options: [
        'Rc<T> menggunakan penghitung referensi non-atomik sehingga tidak mengimplementasikan trait Send, sedangkan Arc<T> menggunakan operasi atomik yang thread-safe.',
        'Rc<T> hanya bisa menyimpan angka integer sedangkan Arc<T> bisa menyimpan struct.',
        'Arc<T> secara otomatis mengunci seluruh data seperti Mutex tanpa perlu lock.'
      ],
      answer: 0,
      explanation: 'Rc<T> tidak thread-safe karena counter-nya non-atomik (!Send). Arc<T> memakai atomic reference counting sehingga aman dibagikan antar thread (Send + Sync jika T: Send + Sync).'
    }
  },

  // =========================================================================
  // TRACK 2: DEVOPS & CLI CHEATSHEET (cs01..cs05)
  // =========================================================================
  {
    id: 'cs01',
    mode: 'fullstack',
    order: 1,
    track: 'DevOps & CLI Cheatsheet (Git, Linux, Docker, K8s)',
    title: 'CS-01: Git Workflow & Recovery Cheatsheet (Branch, Rebase, Cherry-Pick, Stash, Reset, Reflog)',
    level: 'Beginner',
    summary: 'Dasar Fundamental: Bayangkan Git seperti mesin save-point video game—Anda bisa membuat jalur eksperimen (branch), menyimpan progres sementara di laci (stash), dan mengembalikan save-point yang tak sengaja terhapus lewat buku log waktu (reflog). Penjelasan Teknis: Cheatsheet ini merangkum siklus harian Git (status/add/commit), percabangan & integrasi (merge vs rebase, cherry-pick), pembatalan aman (reset vs revert), serta pemulihan darurat reflog dan Conventional Commits.',
    concepts: [
      [
        'Dasar Fundamental: 3 Area Git & Siklus Harian',
        'Analogi Pemula: Working Directory adalah meja kerja Anda, Staging Area adalah keranjang belanja barang yang siap dibayar, dan Repository adalah struk permanen yang tersimpan di arsip. Penjelasan Teknis: git status memeriksa perbedaan ketiga area, git add -p memilih perubahan per hunk secara presisi, git diff --staged meninjau perubahan siap commit, dan git log --oneline --graph --decorate memvisualisasikan riwayat commit.'
      ],
      [
        'Branching, Merge vs Rebase & Cherry-Pick',
        'Branching Modern: Gunakan git switch -c feat/nama-fitur untuk membuat & berpindah branch baru. Merge vs Rebase: git merge menjaga sejarah percabangan utuh (aman untuk branch bersama), sedangkan git rebase memindahkan commit fitur ke ujung main agar sejarah linear bersih (JANGAN rebase branch publik yang sudah di-push bersama). Cherry-Pick: git cherry-pick <hash> menyalin satu commit spesifik (mis. hotfix) ke branch lain.'
      ],
      [
        'Stashing untuk Ganti Konteks Cepat',
        'Simpan Sementara: Saat sedang mengedit fitur lalu harus segera memperbaiki bug di main, jalankan git stash push -u -m "wip: form validasi" (flag -u ikut menyimpan file untracked). Pemulihan: git stash list melihat daftar, git stash pop menerapkan sekaligus menghapus stash teratas, dan git stash apply menerapkan tanpa menghapus.'
      ],
      [
        'Reset vs Revert & Penyelamatan Darurat (Reflog)',
        'Reset vs Revert: git reset --soft HEAD~1 membatalkan commit tetapi perubahan tetap di staging; --mixed (default) mengembalikan ke working dir; --hard menghapus perubahan total (berbahaya). Untuk commit yang sudah di-push ke branch tim, SELALU pakai git revert <hash> yang membuat commit pembalik aman. Reflog: git reflog merekam setiap perpindahan HEAD lokal—jika salah reset --hard, cukup git reset --hard HEAD@{n} untuk memulihkan.'
      ]
    ],
    compare: 'git reset --hard pada branch bersama: Menulis ulang sejarah sehingga memicu konflik besar pada rekan tim dan butuh force push. git revert <hash>: Menambah commit baru yang membatalkan efek commit lama tanpa merusak sejarah tim.',
    tables: [
      {
        title: 'Matriks Cepat Perintah Git Workflow & Recovery',
        headers: ['Skenario', 'Perintah Git', 'Catatan Keamanan'],
        rows: [
          ['Cek riwayat pohon ringkas', 'git log --oneline --graph --decorate -n 15', 'Read-only, sangat cepat untuk audit branch'],
          ['Buat & pindah branch fitur', 'git switch -c feat/login-otp', 'Gunakan penamaan feat/, fix/, chore/'],
          ['Simpan kerjaan sementara', 'git stash push -u -m "wip: checkout"', 'Flag -u menyertakan file baru (untracked)'],
          ['Ambil 1 commit hotfix saja', 'git cherry-pick <commit-hash>', 'Cocok untuk backport bugfix ke release'],
          ['Batalkan commit terakhir (lokal)', 'git reset --soft HEAD~1', 'Perubahan tetap aman di staging area'],
          ['Batalkan commit yang sudah di-push', 'git revert <commit-hash>', 'Aman untuk branch bersama (tanpa force push)'],
          ['Pulihkan commit pasca salah reset', 'git reflog lalu git switch -c rescue <hash>', 'Penyelamat utama selama objek belum di-GC']
        ]
      }
    ],
    code: {
      language: 'bash',
      content: `# 1. Konfigurasi awal & siklus harian dengan Conventional Commits
git config --global user.name "Nama Lengkap"
git config --global user.email "email@domain.com"
git status
git add -p
git commit -m "feat(auth): tambah validasi expiry token JWT"

# 2. Update branch fitur dari main terbaru (linear history lokal)
git fetch origin
git switch feat/auth
git rebase origin/main

# 3. Recovery darurat jika salah git reset --hard
git reflog -n 10
git checkout -b recovery-branch HEAD@{2}`
    },
    practices: [
      'Gunakan Conventional Commits (feat:, fix:, refactor:, docs:, test:, chore:) agar changelog dan rilis otomatis tetap rapi.',
      'Jika terpaksa force-push pada branch fitur pribadi setelah rebase, gunakan --force-with-lease, bukan --force.',
      'Review perubahan sendiri dengan git diff --staged sebelum menjalankan git commit agar secret atau debug log tidak ikut masuk.'
    ],
    case: 'Dasar Fundamental: Seorang developer tidak sengaja menjalankan git reset --hard HEAD~3 sebelum sempat push ke remote dan panik mengira pekerjaannya seharian hilang. Penjelasan Teknis: Karena Git menyimpan log pergerakan HEAD di lokal selama ~90 hari, ia cukup menjalankan git reflog, menemukan hash commit sebelum reset, lalu memulihkannya dengan git switch -c rescue <hash> dalam 10 detik.',
    exercise: {
      scenario: 'Sebuah commit bug terlanjur di-push ke branch main dan sudah di-pull oleh 4 anggota tim lainnya.',
      task: 'Jelaskan mengapa Anda harus menggunakan git revert alih-alih git reset --hard + git push --force, lalu tuliskan perintah lengkapnya.'
    },
    quiz: {
      question: 'Perintah Git manakah yang paling aman untuk membatalkan commit yang sudah di-push ke branch main bersama tim?',
      options: [
        'git reset --hard HEAD~1 && git push --force',
        'git revert <commit-hash>',
        'git stash drop'
      ],
      answer: 1,
      explanation: 'git revert membuat commit baru yang membalikkan perubahan tanpa menulis ulang sejarah publik, sehingga tidak merusak repository rekan tim.'
    }
  },
  {
    id: 'cs02',
    mode: 'fullstack',
    order: 2,
    track: 'DevOps & CLI Cheatsheet (Git, Linux, Docker, K8s)',
    title: 'CS-02: Linux CLI, Permissions, Process & Systemd Cheatsheet (chmod, grep, awk, sed, journalctl, ss)',
    level: 'Beginner',
    summary: 'Dasar Fundamental: Bayangkan server Linux seperti gedung perkantoran besar—hak akses (chmod/chown) adalah kartu akses ruangan, grep/awk/sed adalah mesin pencari dokumen kilat, dan systemd/journalctl adalah ruang kontrol listrik serta CCTV gedung. Penjelasan Teknis: Cheatsheet ini merangkum navigasi file, kalkulasi izin oktal (r=4, w=2, x=1), pipeline teks (grep, awk, sed), diagnostik proses & port (ps, top, ss), serta manajemen service systemd dan log journalctl.',
    concepts: [
      [
        'Dasar Fundamental: Hak Akses Linux (r=4, w=2, x=1)',
        'Analogi Pemula: Setiap file memiliki 3 kelompok kunci pintu—Pemilik (Owner), Tim (Group), dan Tamu (Others)—di mana izin Baca bernilai 4, Tulis 2, dan Eksekusi 1. Penjelasan Teknis: chmod 755 berarti Owner rwx (4+2+1=7), Group r-x (5), Others r-x (5) untuk skrip/folder; chmod 600 (rw-------) wajib untuk kunci privat SSH (~/.ssh/id_ed25519) dan file .env sensitif; chown -R user:group mengubah kepemilikan.'
      ],
      [
        'Pencarian & Pemrosesan Log (grep, awk, sed)',
        'grep: Mencari baris cocok pola teks/regex (-i ignore case, -r rekursif, -n nomor baris, -C 3 tampilkan 3 baris konteks). awk: Memotong dan mengagregasi kolom terstruktur (mis. ambil IP dan hitung frekuensi error 500 dari log Nginx). sed: Mengedit teks secara streaming (mis. sed -i \'s/lama/baru/g\' file.conf).'
      ],
      [
        'Proses, Resource & Port Jaringan (ps, kill, df, ss)',
        'Inspeksi Proses: ps aux | grep node untuk mencari PID, htop/top memantau CPU/RAM, kill -15 <PID> (SIGTERM) menghentikan proses secara sopan sebelum terpaksa kill -9 (SIGKILL). Disk & Port: df -h cek kapasitas partisi, du -sh * cari folder terbesar, dan ss -tulpn melihat port TCP/UDP yang sedang listening beserta PID-nya.'
      ],
      [
        'Service Management (systemctl) & Log (journalctl)',
        'Systemd: systemctl status|start|stop|restart|reload nginx untuk mengelola daemon produksi, dan systemctl enable nginx agar otomatis menyala saat reboot. Journald: journalctl -u api.service -f --since "1 hour ago" memantau log service secara realtime lengkap dengan filter waktu dan prioritas (-p err).'
      ]
    ],
    compare: 'chmod 777: Memberi izin baca-tulis-eksekusi kepada seluruh user sistem—lubang keamanan fatal di produksi. Principle of Least Privilege (644 file, 755 direktori/script, 600 secret): Membatasi akses hanya pada pemilik/service yang berhak.',
    tables: [
      {
        title: 'Kalkulasi Izin Oktal Linux & Kombinasi Umum',
        headers: ['Kode Oktal', 'Simbolik', 'Arti', 'Penggunaan Umum'],
        rows: [
          ['600', 'rw-------', 'Hanya owner baca & tulis', 'Private SSH key, file .env / kredensial'],
          ['644', 'rw-r--r--', 'Owner edit, lainnya baca saja', 'File konfigurasi, HTML, source code'],
          ['755', 'rwxr-xr-x', 'Owner penuh, lainnya baca & eksekusi', 'Direktori publik, binary, shell script'],
          ['700', 'rwx------', 'Akses penuh eksklusif owner', 'Direktori ~/.ssh atau folder private']
        ]
      }
    ],
    code: {
      language: 'bash',
      content: `# 1. Navigasi, ukuran disk, dan izin akses aman
mkdir -p /var/www/app/logs
chmod 600 .env && chmod 755 scripts/deploy.sh
df -h && du -sh /var/log/* | sort -hr | head -n 5

# 2. Forensik log Nginx dengan grep + awk + sort (Top 5 IP penyebab 500)
grep " 500 " /var/log/nginx/access.log | awk '{print $1}' | sort | uniq -c | sort -nr | head -n 5

# 3. Cek port listening & pantau log systemd realtime
ss -tulpn | grep -E ':80|:443|:3000'
sudo systemctl reload nginx
sudo journalctl -u my-api.service -f -n 50 --no-pager`
    },
    practices: [
      'Selalu gunakan kill -15 (SIGTERM) terlebih dahulu agar aplikasi sempat menutup koneksi database dengan bersih sebelum kill -9.',
      'Hindari menjalankan rm -rf dengan variabel kosong tanpa pengecekan; uji target perintah dengan ls atau echo terlebih dahulu.',
      'Gunakan ss -tulpn sebagai pengganti netstat yang sudah usang di distro Linux modern.'
    ],
    case: 'Dasar Fundamental: Aplikasi backend gagal dijalankan dengan pesan "EADDRINUSE: address already in use :::3000" dan disk server mendadak penuh 100%. Penjelasan Teknis: Engineer menjalankan ss -tulpn | grep :3000 untuk menemukan PID proses zombie yang menahan port 3000 lalu menghentikannya via kill -15, sekaligus menjalankan du -sh /var/log/* untuk menemukan file log 18GB yang belum dirotasi logrotate.',
    exercise: {
      scenario: 'Server produksi melaporkan error 502 Bad Gateway pada layanan api.service dan Anda perlu mengecek apakah port 8080 masih aktif serta melihat 100 baris log error terakhir.',
      task: 'Tuliskan 3 perintah Linux (ss, systemctl, journalctl) untuk mendiagnosis status service, port listening, dan log error terakhir.'
    },
    quiz: {
      question: 'Kode izin chmod manakah yang paling tepat untuk file kunci privat SSH (~/.ssh/id_ed25519) atau file .env berisi secret?',
      options: [
        'chmod 777',
        'chmod 644',
        'chmod 600'
      ],
      answer: 2,
      explanation: 'chmod 600 (rw-------) memastikan hanya pemilik file yang dapat membaca dan menulis file sensitif; OpenSSH bahkan menolak kunci privat jika izinnya terlalu terbuka.'
    }
  },
  {
    id: 'cs03',
    mode: 'fullstack',
    order: 3,
    track: 'DevOps & CLI Cheatsheet (Git, Linux, Docker, K8s)',
    title: 'CS-03: Docker & Kubernetes Production Cheatsheet (Multi-stage Build, Compose, kubectl, Pods/Deployments/Logs)',
    level: 'Intermediate',
    summary: 'Dasar Fundamental: Bayangkan Docker seperti kontainer pengiriman standar yang memastikan aplikasi berjalan sama persis di laptop maupun server, sementara Kubernetes (K8s) adalah pelabuhan otomatis yang mengganti kontainer rusak dan mengatur jumlahnya sesuai beban. Penjelasan Teknis: Cheatsheet ini mencakup Docker CLI, Dockerfile multi-stage + layer caching, Docker Compose v2, arsitektur K8s (Control Plane vs Worker), serta perintah kubectl untuk inspeksi dan troubleshooting Pod produksi.',
    concepts: [
      [
        'Dasar Fundamental: Image vs Container & Multi-Stage Dockerfile',
        'Analogi Pemula: Docker Image adalah resep cetakan kue yang tidak berubah, sedangkan Container adalah kue yang sedang dipanggang/berjalan dari resep tersebut. Penjelasan Teknis: Multi-stage build memisahkan stage builder (berisi compiler/devDependencies) dari stage runner (image tipis seperti alpine/distroless + non-root USER), mengecilkan ukuran image hingga 80% dan mengurangi permukaan serangan CVE.'
      ],
      [
        'Docker CLI & Docker Compose v2 untuk Multi-Service',
        'Lifecycle Container: docker run -d -p 3000:3000 --name app, docker logs -f app, docker exec -it app sh, serta docker system prune untuk membersihkan artefak usang. Compose v2: docker compose up -d --build menjalankan stack (app + Postgres + Redis) dengan named volume persisten dan healthcheck.'
      ],
      [
        'Arsitektur Kubernetes & Objek Inti',
        'Control Plane vs Worker: kube-apiserver (pintu masuk REST/kubectl), etcd (penyimpan state cluster), scheduler (penempatan Pod), controller-manager (menjaga desired state); sedangkan Worker menjalankan kubelet dan kube-proxy. Objek Inti: Pod (unit terkecil), Deployment (replikasi & rolling update), Service (ClusterIP/NodePort/LoadBalancer), ConfigMap/Secret.'
      ],
      [
        'Troubleshooting K8s Produksi (kubectl & Health Probes)',
        'Probes: Readiness Probe menentukan kapan Pod siap menerima trafik Service, Liveness Probe me-restart Pod yang hang/deadlock. Diagnostik Crash: Gunakan kubectl describe pod <nama> untuk melihat Events (ImagePullBackOff, OOMKilled), dan kubectl logs <nama> --previous untuk membaca log tepat sebelum container crash (CrashLoopBackOff).'
      ]
    ],
    compare: 'Single-stage Dockerfile (image 1.2GB, root user): Lambat di-pull saat autoscaling dan membawa banyak tools berbahaya di produksi. Multi-stage Alpine/Distroless (image <50MB, non-root, resource limits + probes): Cepat start, hemat biaya registry, dan aman.',
    tables: [
      {
        title: 'Perintah Kubectl Esensial untuk Operasi & Debugging',
        headers: ['Tujuan', 'Perintah kubectl', 'Kapan Dipakai'],
        rows: [
          ['Cek status Pod semua namespace', 'kubectl get pods -A -o wide', 'Melihat status Ready, Restarts, dan Node'],
          ['Inspeksi alasan Pod gagal start', 'kubectl describe pod <pod> -n <ns>', 'Cek bagian Events (OOMKilled, Pending, ImagePull)'],
          ['Lihat log container yang crash', 'kubectl logs <pod> -n <ns> --previous', 'Mendiagnosis CrashLoopBackOff'],
          ['Masuk shell container aktif', 'kubectl exec -it <pod> -n <ns> -- sh', 'Inspeksi env/konektivitas dari dalam Pod'],
          ['Port-forward service lokal', 'kubectl port-forward svc/api 8080:80 -n <ns>', 'Akses aman ke service internal tanpa expose publik'],
          ['Rollback deployment bermasalah', 'kubectl rollout undo deployment/api -n <ns>', 'Pemulihan cepat saat rilis baru gagal']
        ]
      }
    ],
    code: {
      language: 'dockerfile',
      content: `# Multi-Stage Production Dockerfile (Layer Caching + Non-Root User)
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
RUN npm ci --omit=dev && addgroup -S app && adduser -S app -G app
USER app
EXPOSE 3000
CMD ["node", "dist/server.js"]`
    },
    practices: [
      'Selalu salin package*.json (atau go.mod/Cargo.toml) lebih dulu sebelum COPY . . agar Docker layer cache bekerja optimal.',
      'Tetapkan requests dan limits CPU/Memory pada manifest Deployment K8s untuk mencegah satu Pod menghabiskan resource seluruh Node.',
      'Gunakan tag image spesifik (mis. v1.4.2 atau commit SHA), hindari tag :latest pada cluster produksi.'
    ],
    case: 'Dasar Fundamental: Setelah deployment baru, Pod terus restart berulang kali dengan status CrashLoopBackOff dan exit code 137. Penjelasan Teknis: Exit code 137 pada kubectl describe pod menandakan OOMKilled (melebihi memory limit); engineer memeriksa log dengan --previous, menemukan memory leak pada buffer upload, menaikkan limit sementara, dan melakukan kubectl rollout undo agar layanan pulih dalam 1 menit.',
    exercise: {
      scenario: 'Sebuah Pod bernama payment-api-7f9b di namespace prod mengalami CrashLoopBackOff segera setelah rilis versi v2.3.0.',
      task: 'Tuliskan 3 perintah kubectl berurutan untuk memeriksa event Pod, melihat log container sebelum crash, dan melakukan rollback ke versi stabil sebelumnya.'
    },
    quiz: {
      question: 'Perintah kubectl manakah yang digunakan untuk membaca log container tepat sebelum container tersebut mati pada kasus CrashLoopBackOff?',
      options: [
        'kubectl get events --all',
        'kubectl logs <pod-name> --previous',
        'kubectl delete pod <pod-name>'
      ],
      answer: 1,
      explanation: 'Flag --previous menampilkan output log dari instance container sebelumnya yang baru saja crash sebelum di-restart oleh kubelet.'
    }
  },
  {
    id: 'cs04',
    mode: 'fullstack',
    order: 4,
    track: 'DevOps & CLI Cheatsheet (Git, Linux, Docker, K8s)',
    title: 'CS-04: Networking, HTTP API & Security Cheatsheet (DNS/TCP/TLS, curl, Status Codes, OWASP Headers, JWT)',
    level: 'Intermediate',
    summary: 'Dasar Fundamental: Bayangkan pengiriman surat tercatat antar kota—DNS adalah buku telepon pencari alamat IP, TCP/TLS adalah kurir bersegel anti-intip, HTTP Status Code adalah resi status pengiriman, dan OWASP Security Headers adalah kunci pengaman pintu rumah penerima. Penjelasan Teknis: Cheatsheet ini merangkum diagnostik jaringan (OSI/CIDR, dig, curl), semantik HTTP Methods & Status Codes, serta mitigasi OWASP Top 10, JWT, dan HTTP Security Headers.',
    concepts: [
      [
        'Dasar Fundamental: Jaringan, DNS, CIDR & TCP/TLS',
        'Analogi Pemula: IP Address adalah koordinat rumah, Subnet/CIDR adalah kode pos blok perumahan (jumlah host = 2^(32 - prefix) - 2), dan TLS Handshake adalah kesepakatan sandi rahasia sebelum berbicara. Penjelasan Teknis: Gunakan dig +short untuk audit DNS (A, AAAA, CNAME, TXT), nc -zv host port untuk tes konektivitas TCP, dan curl -vI https://domain untuk menginspeksi sertifikat TLS serta header respons.'
      ],
      [
        'HTTP Methods (Safe/Idempotent) & Status Codes',
        'Idempotency: GET, PUT, dan DELETE bersifat idempotent (dipanggil 1x atau 10x hasil akhir sama), sedangkan POST tidak idempotent. Status Code Kritis: 200 OK, 201 Created, 204 No Content; 400 Bad Request, 401 Unauthorized (belum login/token invalid), 403 Forbidden (sudah login tapi tidak punya izin), 404 Not Found, 409 Conflict, 429 Too Many Requests; 500 Internal Error, 502 Bad Gateway, 503 Service Unavailable, 504 Gateway Timeout.'
      ],
      [
        'OWASP Top 10 Mitigasi Inti (IDOR, SQLi, XSS, CSRF)',
        'A01 Broken Access Control (IDOR): Selalu verifikasi kepemilikan resource di server berdasarkan session/JWT user, jangan percaya user_id dari body/URL. A03 Injection (SQLi): Wajib gunakan Parameterized Queries / Prepared Statements, bukan string concatenation. XSS & CSRF: Escape output HTML + aktifkan Content-Security-Policy (CSP), serta gunakan cookie HttpOnly, Secure, SameSite=Lax/Strict.'
      ],
      [
        'JWT & HTTP Security Headers Produksi',
        'JWT Hygiene: Payload JWT hanya di-encode Base64 (BUKAN dienkripsi—jangan simpan password/PII di payload), validasi algoritma (tolak alg: none), dan pakai masa berlaku pendek (15m) + refresh token rotasi. Security Headers: Strict-Transport-Security (HSTS), Content-Security-Policy, X-Content-Type-Options: nosniff, Referrer-Policy.'
      ]
    ],
    compare: '401 Unauthorized vs 403 Forbidden: 401 berarti identitas belum terverifikasi (token kosong/kedaluwarsa, arahkan ke login), sedangkan 403 berarti identitas valid tetapi role/ownership tidak berhak mengakses resource tersebut.',
    tables: [
      {
        title: 'Matriks Cepat HTTP Status Codes & Security Headers',
        headers: ['Kode / Header', 'Makna Teknis', 'Tindakan / Nilai Rekomendasi'],
        rows: [
          ['401 vs 403', 'Belum terautentikasi vs Tidak berwenang', '401: refresh/login ulang; 403: cek RBAC & ownership'],
          ['429 Too Many Requests', 'Rate limit terlampaui', 'Hormati header Retry-After + exponential backoff'],
          ['502 / 504', 'Upstream crash / timeout di reverse proxy', 'Cek health backend & batas proxy_read_timeout'],
          ['Strict-Transport-Security', 'Paksa browser selalu memakai HTTPS', 'max-age=31536000; includeSubDomains'],
          ['X-Content-Type-Options', 'Cegah MIME-sniffing berbahaya', 'nosniff'],
          ['Set-Cookie Flags', 'Lindungi session/refresh token dari XSS & CSRF', 'HttpOnly; Secure; SameSite=Lax; Path=/']
        ]
      }
    ],
    code: {
      language: 'bash',
      content: `# 1. Diagnostik DNS, port TCP, dan inspeksi header + timing HTTP dengan curl
dig +short api.example.com A
nc -zv api.example.com 443
curl -sS -o /dev/null -w "DNS:%{time_namelookup}s TLS:%{time_appconnect}s TTFB:%{time_starttransfer}s Total:%{time_total}s Code:%{http_code}\n" https://api.example.com/health

# 2. Uji REST API POST dengan Bearer Token & JSON payload
curl -i -X POST https://api.example.com/v1/orders \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: ord-2026-0001" \
  -d '{"item_id":"sku-10","qty":2}'`
    },
    practices: [
      'Gunakan curl -w untuk memisahkan waktu DNS, TLS handshake, dan TTFB saat mendiagnosis API lambat.',
      'Jangan pernah menyimpan JWT atau refresh token di localStorage jika aplikasi rentan XSS; prioritaskan HttpOnly Secure cookie.',
      'Verifikasi ownership data di setiap endpoint detail/update/delete untuk menutup celah IDOR (OWASP A01).'
    ],
    case: 'Dasar Fundamental: Pengguna melaporkan bisa melihat invoice milik akun lain hanya dengan mengganti angka pada URL /api/invoices/1042 menjadi /api/invoices/1043. Penjelasan Teknis: Ini adalah kerentanan IDOR (OWASP A01); perbaikan dilakukan dengan menambahkan klausa WHERE id = $1 AND user_id = $2 menggunakan user_id dari JWT terverifikasi serta mengembalikan 403/404 jika tidak cocok.',
    exercise: {
      scenario: 'API produksi tiba-tiba mengembalikan status 502 Bad Gateway pada sebagian request dan header respons belum memiliki perlindungan HTTPS paksa.',
      task: 'Jelaskan arti 502 Bad Gateway dibanding 504 Gateway Timeout, serta sebutkan 3 HTTP Security Headers wajib yang harus ditambahkan di Nginx/Reverse Proxy.'
    },
    quiz: {
      question: 'Apa perbedaan utama antara HTTP status code 401 Unauthorized dan 403 Forbidden?',
      options: [
        '401 untuk error server database, 403 untuk error jaringan CDN.',
        '401 berarti klien belum terautentikasi (token tidak ada/tidak valid), sedangkan 403 berarti klien terautentikasi tetapi tidak memiliki hak akses ke resource tersebut.',
        'Keduanya identik dan dapat dipertukarkan secara bebas.'
      ],
      answer: 1,
      explanation: '401 menandakan masalah autentikasi (siapa Anda?), sedangkan 403 menandakan masalah otorisasi (Anda dikenali, tetapi dilarang mengakses ini).'
    }
  },
  {
    id: 'cs05',
    mode: 'fullstack',
    order: 5,
    track: 'DevOps & CLI Cheatsheet (Git, Linux, Docker, K8s)',
    title: 'CS-05: SQL Queries & Regex Cheatsheet (Joins, Window Functions, CTE, Indexing & Practical Regex Patterns)',
    level: 'Intermediate',
    summary: 'Dasar Fundamental: Bayangkan SQL seperti bahasa pemesanan laporan ke pustakawan super cepat yang bisa menggabungkan banyak rak buku sekaligus, sedangkan Regex adalah cetakan stensil pencocok pola teks untuk memvalidasi email, nomor telepon, atau ekstrak log. Penjelasan Teknis: Cheatsheet ini merangkum urutan eksekusi SQL, JOINs, CTE (WITH), Window Functions (ROW_NUMBER, RANK, LAG/LEAD), B-Tree Indexing + EXPLAIN ANALYZE, serta metakarakter, quantifiers, dan lookaround Regex siap pakai.',
    concepts: [
      [
        'Dasar Fundamental: Urutan Eksekusi SQL & Relasi JOIN',
        'Analogi Pemula: Meski kita menulis SELECT di baris paling atas, database sebenarnya membaca tabel dulu (FROM/JOIN), menyaring baris (WHERE), mengelompokkan (GROUP BY), menyaring kelompok (HAVING), baru memilih kolom (SELECT) dan mengurutkan (ORDER BY/LIMIT). Penjelasan Teknis: INNER JOIN mengambil irisan dua tabel; LEFT JOIN menjaga semua baris tabel kiri (dan mengisi NULL jika kanan tidak cocok—efektif untuk mencari data orphan dengan WHERE b.id IS NULL).'
      ],
      [
        'CTE (WITH) & Window Functions (OVER PARTITION BY)',
        'CTE (Common Table Expression): Memecah query bertingkat rumit menjadi langkah-langkah bernama yang mudah dibaca dan diaudit dibanding nested subquery. Window Functions: ROW_NUMBER(), DENSE_RANK(), SUM() OVER (PARTITION BY dept ORDER BY salary DESC) menghitung peringkat atau running total TANPA menciutkan jumlah baris seperti GROUP BY.'
      ],
      [
        'Indexing & Query Plan (EXPLAIN ANALYZE)',
        'Analogi Pemula: Index B-Tree adalah daftar isi di depan buku agar database tidak perlu membaca halaman 1 sampai 10.000 (Seq Scan). Penjelasan Teknis: Buat composite index mengikuti urutan kolom paling selektif/equality dulu baru range (WHERE tenant_id = ? AND created_at >= ?). Hindari membungkus kolom terindeks dengan fungsi (WHERE YEAR(created_at) = 2026) karena membuat index gagal dipakai (non-SARGable).'
      ],
      [
        'Regex Praktis: Metakarakter, Quantifiers & Lookahead',
        'Blok Dasar: \\d (digit), \\w (alphanumeric + _), \\s (spasi), ^ (awal string), $ (akhir string), + (1+), * (0+), ? (opsional), {m,n} (rentang). Non-greedy & Lookahead: Tambahkan ? setelah quantifier (.*?) agar tidak rakus; gunakan Positive Lookahead (?=...) untuk validasi multi-syarat seperti kekuatan password tanpa mengonsumsi karakter.'
      ]
    ],
    compare: 'GROUP BY vs Window Function: GROUP BY menggabungkan banyak baris menjadi 1 baris ringkasan per grup, sedangkan Window Function (OVER) mempertahankan setiap baris detail sambil menempelkan nilai agregat/peringkat grup di sampingnya.',
    tables: [
      {
        title: 'Resep Pola Regex Siap Pakai (Validasi & Parsing)',
        headers: ['Kebutuhan', 'Pola Regex', 'Penjelasan Singkat'],
        rows: [
          ['Nomor HP Indonesia', '^(\\+62|62|0)8[1-9][0-9]{7,10}$', 'Menerima awalan +62, 62, atau 08 diikuti 9-12 digit'],
          ['Slug URL Bersih', '^[a-z0-9]+(?:-[a-z0-9]+)*$', 'Huruf kecil, angka, dan tanda hubung tunggal di tengah'],
          ['Password Kuat (min 8)', '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{8,}$', 'Lookahead wajib huruf kecil, besar, dan angka'],
          ['ISO Date (YYYY-MM-DD)', '^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$', 'Validasi format tanggal standar API/SQL'],
          ['UUID v4', '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$', 'Mencocokkan format UUID versi 4 (flag i)']
        ]
      }
    ],
    code: {
      language: 'sql',
      content: `-- CTE + Window Function: Top 3 produk terlaris per kategori bulan ini
WITH ranked_sales AS (
    SELECT
        p.category,
        p.name AS product_name,
        SUM(oi.qty * oi.unit_price) AS revenue,
        DENSE_RANK() OVER (
            PARTITION BY p.category
            ORDER BY SUM(oi.qty * oi.unit_price) DESC
        ) AS rnk
    FROM order_items oi
    INNER JOIN products p ON p.id = oi.product_id
    WHERE oi.created_at >= DATE_TRUNC('month', CURRENT_DATE)
    GROUP BY p.category, p.name
)
SELECT category, product_name, revenue, rnk
FROM ranked_sales
WHERE rnk <= 3
ORDER BY category, rnk;

-- Verifikasi penggunaan index dengan EXPLAIN ANALYZE
EXPLAIN ANALYZE
SELECT id, status FROM orders WHERE user_id = 42 AND created_at >= '2026-01-01';`
    },
    practices: [
      'Gunakan WHERE untuk menyaring baris sebelum agregasi dan HAVING hanya untuk menyaring hasil agregasi (COUNT/SUM).',
      'Selalu jalankan EXPLAIN ANALYZE pada query lambat di dataset realistis untuk mendeteksi Seq Scan atau sort di disk.',
      'Waspadai Catastrophic Backtracking (ReDoS) pada Regex: hindari quantifier bersarang seperti (a+)+ pada input pengguna tak terbatas.'
    ],
    case: 'Dasar Fundamental: Halaman laporan transaksi memakan waktu 8 detik karena query memakai WHERE DATE(created_at) = \'2026-03-01\' sehingga database memindai seluruh 5 juta baris tabel. Penjelasan Teknis: Mengubah filter menjadi rentang SARGable (created_at >= \'2026-03-01\' AND created_at < \'2026-03-02\') memungkinkan PostgreSQL memakai B-Tree index dan memangkas waktu eksekusi dari 8.000ms menjadi 12ms.',
    exercise: {
      scenario: 'Anda memiliki tabel employees(id, name, dept, salary) dan diminta menampilkan 2 karyawan dengan gaji tertinggi di setiap departemen tanpa menghilangkan detail nama.',
      task: 'Tuliskan query SQL menggunakan CTE dan DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC), lalu tambahkan 1 pola Regex untuk memvalidasi kode karyawan format EMP-2026-0042.'
    },
    quiz: {
      question: 'Mengapa klausa WHERE YEAR(created_at) = 2026 sering menyebabkan query lambat meskipun kolom created_at sudah memiliki B-Tree index?',
      options: [
        'Karena SQL melarang penggunaan angka tahun 4 digit pada klausa WHERE.',
        'Karena membungkus kolom terindeks dengan fungsi membuat query menjadi non-SARGable sehingga database sering gagal memanfaatkan index dan melakukan full table scan.',
        'Karena B-Tree index hanya bekerja untuk kolom bertipe teks (VARCHAR).'
      ],
      answer: 1,
      explanation: 'Menjalankan fungsi pada kolom terindeks mencegah optimizer mencari rentang nilai langsung di B-Tree; ganti dengan perbandingan rentang >= dan < agar index dipakai.'
    }
  }
];
