window.LEMON_BREAD_SHOWCASE_DATA = {
  showcaseMeta: {
    eyebrow: "Complete Brand & Business Case Study",
    title: "LEMON BREAD",
    subtitle: "Complete Brand & Business Development",
    intro:
      "Dokumentasi lengkap pengembangan Lemon Bread—dari sistem identitas visual, riset pasar 31 responden, evolusi konsep bisnis, arsitektur kios mikro 2 × 2 meter, jadwal peralatan & spesifikasi material tropis, alur operasional 1 vs 2 staf, hingga simulasi interaktif 3D Tycoon.",
    metadata: [
      { label: "Kiosk Tapak", value: "2,000 × 2,000 mm (4.00 m²)" },
      { label: "Riset Pasar", value: "n = 31 Responden (25 Pertanyaan)" },
      { label: "Artefak Interaktif", value: "2D CAD · 3D Interior · 3D Exterior · Tycoon 3D" },
      { label: "Laporan Teknis", value: "18-Halaman (Phase 5–7 & Dev Log)" }
    ]
  },

  brandPalette: [
    { name: "Lemon Yellow", hex: "#FEDA50", role: "Aksen fasia kios, tombol utama, & energi brand" },
    { name: "Cream Ivory", hex: "#FEF7E8", role: "Kanvas editorial & panel ACP eksterior" },
    { name: "Bread Brown", hex: "#4A2C1D", role: "Teks utama, outline maskot, & rangka baja Duco" },
    { name: "Penguin Gray", hex: "#858496", role: "Elemen karakter pinguin & aksen sekunder" },
    { name: "Ice Blue", hex: "#7FCBEE", role: "Pickup ledge minuman dingin & highlight status" }
  ],

  brandGalleryAssets: [
    {
      id: "logo",
      title: "Main Brand Logo",
      category: "Brand Lockup",
      src: "../assets/lemon-bread/images/logo.png",
      dimensions: "528 × 325 px",
      role: 'Logo utama "Lemon Bread · Bakery & More" untuk signage, header situs, dan kemasan takeaway.'
    },
    {
      id: "mascot",
      title: "Penguin Mascot",
      category: "Character Identity",
      src: "../assets/lemon-bread/images/mascot.png",
      dimensions: "855 × 728 px",
      role: "Maskot pinguin dengan outline Bread Brown (#4A2C1D) yang menjembatani minuman es dan roti hangat."
    },
    {
      id: "produk-4",
      title: "Lemon Sunrise",
      category: "Proposed Signature",
      src: "../assets/lemon-bread/images/produk-4.png",
      dimensions: "486 × 512 px",
      role: "Minuman citrus lemon segar sebagai identitas utama minuman dingin Lemon Bread."
    },
    {
      id: "produk-3",
      title: "Honey Lemon Tea",
      category: "Proposed Signature",
      src: "../assets/lemon-bread/images/produk-3.png",
      dimensions: "485 × 510 px",
      role: "Teh lemon dengan madu alami untuk segmen rasa asam-manis yang menyegarkan."
    },
    {
      id: "produk-1",
      title: "Brown Sugar Latte",
      category: "Brand Recommendation",
      src: "../assets/lemon-bread/images/produk-1.png",
      dimensions: "476 × 484 px",
      role: "Espresso, susu, dan gula aren berbasis konsentrat untuk penyajian cepat di kios."
    },
    {
      id: "produk-2",
      title: "Cloud Matcha",
      category: "Brand Recommendation",
      src: "../assets/lemon-bread/images/produk-2.png",
      dimensions: "485 × 480 px",
      role: "Matcha creamy yang menyeimbangkan portofolio minuman non-kopi."
    }
  ],

  packagingConcepts: [
    {
      title: "Paper Bag & Kotak Takeaway",
      detail: "Pegangan praktis agar mudah dibawa bersama barang bawaan komuter; dilabeli stiker segel maskot.",
      status: "Konsep Identitas"
    },
    {
      title: "Cup Bening Berstiker Maskot",
      detail: "Cup minuman dengan penutup rapat (atau segel cup sealer opsional untuk pesanan delivery/ojol).",
      status: "Konsep Identitas"
    },
    {
      title: "Pemisahan Panas vs Dingin",
      detail: "SOP pengemasan memisahkan roti hangat dan minuman dingin agar kelembapan es tidak membuat roti lembek.",
      status: "SOP Operasional Phase 7"
    }
  ],

  conceptEvolution: {
    eyebrow: "Business Concept & Positioning Evolution",
    title: "Dari Transit Refreshment Stop menuju Everyday Signature Bakery",
    summary:
      "Dokumentasi ini mempertahankan narasi awal website sebagai arsip brand, sekaligus memetakan evolusi arah pengembangan kios mikro 2 × 2 m menjadi bakery-led micro kiosk.",
    stages: [
      {
        stage: "Stage 01 · Earlier Website Positioning",
        name: "Transit Refreshment Stop",
        tagline: "Your Affordable Stop Before You Go.",
        format: "Booth singgah area transit (rencana awal menyebut 4–6 kursi bila ruang & izin memungkinkan)",
        leadFocus: "Beverage-led visual catalog (4 minuman beraset + kategori Quick Bread & Road Snacks terencana)",
        locationNote: "Lokasi belum dikonfirmasi (menunggu validasi titik transit/stasiun)",
        tone: "cream"
      },
      {
        stage: "Stage 02 · Kiosk Development Direction",
        name: "Everyday Signature Bakery",
        tagline: "Fresh Micro Bakery & Drinks · Everyday Bakery • Made to Go",
        format: 'Kios outdoor modular 2.000 × 2.000 mm, takeaway-only ("Tanpa area dine-in")',
        leadFocus: "Bakery-led small-batch (convection oven 4 tray + mixer 7 L + etalase kaca tertutup) + minuman konsentrat",
        locationNote: "Arah studi teknis mengacu ke iklim & perizinan Kelapa Dua / Gading Serpong, Tangerang",
        tone: "lemon"
      }
    ],
    implications: [
      {
        dimension: "Fokus Produk & Dapur",
        earlier: "Minuman tampil lebih dulu; kategori roti/snack baru berupa rencana kategori.",
        later: "Produksi roti (par-bake/adonan siap panggang) menjadi pusat dinding belakang (oven 4 tray + mixer 7 L + rak cooling 4 tingkat)."
      },
      {
        dimension: "Tata Ruang & Duduk",
        earlier: "Rencana awal menyisakan kemungkinan 4–6 kursi singkat.",
        later: "Tapak ketat 2 × 2 m (3,61 m² bersih) difokuskan 100% pada efisiensi takeaway satu arah tanpa area dine-in."
      },
      {
        dimension: "Kesiapan Teknis",
        earlier: "Narasi pengalaman pelanggan secara umum di portal brand & strategi.",
        later: "Menuntut jadwal peralatan rinci (595 mm oven recess), daya PLN 4.400–5.500 VA, serta sekat basah vs listrik."
      },
      {
        dimension: "Pemosisian Harga",
        earlier: "Referensi awal minuman Rp18.000–Rp24.000 dan roti ±Rp15.000 (menunggu HPP).",
        later: "Survei (n = 31) menguji sensitivitas harga (mayoritas wajar <Rp15rb/item & combo Rp15rb–35rb), menuntut validasi paket bundel."
      }
    ]
  },

  marketResearchData: {
    sampleSize: 31,
    questionCount: 25,
    sourceFile: "SURVEI RISET PASAR LEMON BREAD.csv",
    limitations: [
      "Ukuran sampel hanya 31 responden (riset eksploratif awal, bukan bukti pasar yang representatif secara statistik).",
      "Sebaran responden tidak terbatas di satu lokasi target: tersebar di Jabodetabek hingga luar Jawa; wilayah Tangerang (Kota/Kabupaten/Tangsel) hanya 4 dari 31 responden (12,9%).",
      "Temuan mencerminkan niat/preferensi yang dilaporkan responden, bukan konversi pembelian aktual di lokasi kios.",
      "Angka harga merupakan hipotesis preferensi awal, bukan harga jual final yang sudah tervalidasi HPP dan margin.",
      "Riset lokasi spesifik (traffic kaki, pesaing radius 500 m, dan uji rasa langsung) tetap diperlukan sebelum peluncuran."
    ],
    headlineMetrics: [
      { value: "54.8%", label: "Usia 17–25 Tahun", detail: "17/31 responden (17–20 thn: 25,8% · 21–25 thn: 29,0%)" },
      { value: "80.6%", label: "Mahasiswa & Karyawan Swasta", detail: "25/31 responden (Karyawan 45,2% · Mahasiswa 35,5%)" },
      { value: "87.1%", label: "Beli Jajan ≥ 2–3×/Minggu", detail: "27/31 responden (Setiap hari 51,6% · 4–6× 16,1% · 2–3× 19,4%)" },
      { value: "45.2%", label: "Tertarik Paket Kombo", detail: "14/31 memilih kombinasi minuman + makanan ringan sebagai kategori paling menarik" },
      { value: "61.3%", label: "Budget Kombo Rp15rb–35rb", detail: "19/31 responden (Rp15rb–25rb: 32,3% · Rp25rb–35rb: 29,0%)" },
      { value: "80.6%", label: "Faktor Repeat Order Utama", detail: "Rasa konsisten (45,2%) + Harga sesuai kualitas (35,5%)" }
    ],
    demographics: {
      age: [
        { label: "21–25 tahun", count: 9, pct: 29.0 },
        { label: "17–20 tahun", count: 8, pct: 25.8 },
        { label: "31–40 tahun", count: 8, pct: 25.8 },
        { label: "26–30 tahun", count: 4, pct: 12.9 },
        { label: "Di atas 40 tahun", count: 2, pct: 6.5 }
      ],
      occupation: [
        { label: "Karyawan swasta", count: 14, pct: 45.2 },
        { label: "Mahasiswa", count: 11, pct: 35.5 },
        { label: "Freelancer", count: 2, pct: 6.5 },
        { label: "Pelajar", count: 2, pct: 6.5 },
        { label: "PNS / ASN", count: 1, pct: 3.2 },
        { label: "Gap year", count: 1, pct: 3.2 }
      ],
      frequency: [
        { label: "Setiap hari", count: 16, pct: 51.6 },
        { label: "2–3 kali seminggu", count: 6, pct: 19.4 },
        { label: "4–6 kali seminggu", count: 5, pct: 16.1 },
        { label: "Sekali seminggu", count: 2, pct: 6.5 },
        { label: "Jarang", count: 2, pct: 6.5 }
      ],
      dailySpend: [
        { label: "Rp30.001–Rp50.000", count: 12, pct: 38.7 },
        { label: "Rp50.001–Rp75.000", count: 6, pct: 19.4 },
        { label: "Rp15.000–Rp30.000", count: 6, pct: 19.4 },
        { label: "Di atas Rp75.000", count: 5, pct: 16.1 },
        { label: "Di bawah Rp15.000", count: 2, pct: 6.5 }
      ],
      geography: [
        { label: "Bekasi & Cikarang", count: 9, pct: 29.0 },
        { label: "Jakarta / DKI Jakarta", count: 6, pct: 19.4 },
        { label: "Tangerang / Tangsel / Kab. Tangerang", count: 4, pct: 12.9 },
        { label: "Bogor & Karawang", count: 3, pct: 9.7 },
        { label: "Kota Lain (Surabaya, Surakarta, Palembang, Batam, dll.)", count: 9, pct: 29.0 }
      ]
    },
    productDemand: {
      mostAttractive: [
        { label: "Kombinasi minuman & makanan ringan", count: 14, pct: 45.2 },
        { label: "Kopi", count: 6, pct: 19.4 },
        { label: "Roti / bakery", count: 5, pct: 16.1 },
        { label: "Lemon drink", count: 3, pct: 9.7 },
        { label: "Teh", count: 3, pct: 9.7 }
      ],
      frequentlyBoughtMulti: [
        { label: "Makanan berat", count: 22, pct: 71.0 },
        { label: "Kopi", count: 15, pct: 48.4 },
        { label: "Snack ringan", count: 13, pct: 41.9 },
        { label: "Teh", count: 11, pct: 35.5 },
        { label: "Roti dan pastry", count: 8, pct: 25.8 },
        { label: "Minuman berbasis lemon / buah", count: 6, pct: 19.4 },
        { label: "Matcha", count: 4, pct: 12.9 }
      ],
      drinkFactors: [
        { label: "Rasa", count: 20, pct: 64.5 },
        { label: "Harga", count: 6, pct: 19.4 },
        { label: "Ukuran / volume", count: 3, pct: 9.7 },
        { label: "Brand", count: 1, pct: 3.2 },
        { label: "Tampilan produk", count: 1, pct: 3.2 }
      ],
      bakeryFactors: [
        { label: "Variasi rasa", count: 9, pct: 29.0 },
        { label: "Rasa", count: 8, pct: 25.8 },
        { label: "Kesegaran", count: 5, pct: 16.1 },
        { label: "Harga", count: 4, pct: 12.9 },
        { label: "Tekstur", count: 3, pct: 9.7 },
        { label: "Ukuran / porsi", count: 1, pct: 3.2 },
        { label: "Bahan yang digunakan", count: 1, pct: 3.2 }
      ],
      channels: [
        { label: "Pedagang kaki lima", count: 10, pct: 32.3 },
        { label: "Minimarket", count: 7, pct: 22.6 },
        { label: "Kedai / toko fisik", count: 6, pct: 19.4 },
        { label: "Aplikasi pesan antar", count: 3, pct: 9.7 },
        { label: "Kafe", count: 2, pct: 6.5 },
        { label: "Kantin / Warteg / Bakery (masing-masing 1)", count: 3, pct: 9.7 }
      ],
      channelReasonsMulti: [
        { label: "Harga terjangkau", count: 21, pct: 67.7 },
        { label: "Lokasi dekat", count: 15, pct: 48.4 },
        { label: "Rasa produk", count: 14, pct: 45.2 },
        { label: "Banyak pilihan menu", count: 12, pct: 38.7 },
        { label: "Pelayanan cepat", count: 5, pct: 16.1 },
        { label: "Kualitas bahan", count: 5, pct: 16.1 }
      ],
      newBrandInterest: [
        { label: "Tertarik", count: 14, pct: 45.2 },
        { label: "Netral", count: 14, pct: 45.2 },
        { label: "Sangat tertarik", count: 2, pct: 6.5 },
        { label: "Kurang tertarik", count: 1, pct: 3.2 }
      ]
    },
    pricingHypotheses: {
      coffeeTea: [
        { label: "Di bawah Rp10.000", count: 11, pct: 35.5 },
        { label: "Rp10.000–Rp15.000", count: 11, pct: 35.5 },
        { label: "Rp15.001–Rp20.000", count: 8, pct: 25.8 },
        { label: "Rp20.001–Rp25.000", count: 1, pct: 3.2 }
      ],
      lemonMatcha: [
        { label: "Rp10.000–Rp15.000", count: 13, pct: 41.9 },
        { label: "Di bawah Rp10.000", count: 11, pct: 35.5 },
        { label: "Rp15.001–Rp20.000", count: 4, pct: 12.9 },
        { label: "Rp20.001–Rp25.000", count: 3, pct: 9.7 }
      ],
      bakery: [
        { label: "Rp10.001–Rp15.000", count: 12, pct: 38.7 },
        { label: "Rp5.000–Rp10.000", count: 9, pct: 29.0 },
        { label: "Rp15.001–Rp20.000", count: 5, pct: 16.1 },
        { label: "Di bawah Rp5.000", count: 4, pct: 12.9 },
        { label: "Di atas Rp20.000", count: 1, pct: 3.2 }
      ],
      combo: [
        { label: "Rp15.000–Rp25.000", count: 10, pct: 32.3 },
        { label: "Rp25.001–Rp35.000", count: 9, pct: 29.0 },
        { label: "Rp35.001–Rp50.000", count: 6, pct: 19.4 },
        { label: "Di bawah Rp15.000", count: 3, pct: 9.7 },
        { label: "Di atas Rp50.000", count: 3, pct: 9.7 }
      ],
      pricingTensionNote:
        "Referensi harga konsep awal di website (Rp18.000–Rp24.000 untuk minuman) berada di atas ekspektasi harga wajar mayoritas responden survei (71,0% memilih ≤Rp15.000 untuk kopi/teh dan 77,4% memilih ≤Rp15.000 untuk lemon/matcha). Sementara untuk paket kombo, 61,3% memilih rentang Rp15.000–Rp35.000—menjadikan paket bundling dan peninjauan HPP krusial sebelum penetapan harga final."
    },
    discoveryAndLoyalty: {
      discovery: [
        { label: "TikTok", count: 9, pct: 29.0 },
        { label: "Melihat toko secara langsung", count: 7, pct: 22.6 },
        { label: "Instagram", count: 7, pct: 22.6 },
        { label: "Teman / keluarga", count: 6, pct: 19.4 },
        { label: "Google Maps", count: 1, pct: 3.2 },
        { label: "Aplikasi pesan antar", count: 1, pct: 3.2 }
      ],
      trialTriggersMulti: [
        { label: "Review pelanggan", count: 17, pct: 54.8 },
        { label: "Tampilan produk", count: 16, pct: 51.6 },
        { label: "Rekomendasi teman", count: 15, pct: 48.4 },
        { label: "Konten media sosial", count: 10, pct: 32.3 },
        { label: "Lokasi toko", count: 8, pct: 25.8 },
        { label: "Rasa penasaran", count: 8, pct: 25.8 },
        { label: "Promo pembelian pertama", count: 7, pct: 22.6 }
      ],
      repeatDrivers: [
        { label: "Rasa konsisten", count: 14, pct: 45.2 },
        { label: "Harga sesuai kualitas", count: 11, pct: 35.5 },
        { label: "Pelayanan baik", count: 3, pct: 9.7 },
        { label: "Lokasi mudah dijangkau", count: 2, pct: 6.5 },
        { label: "Pengalaman pembelian menyenangkan", count: 1, pct: 3.2 }
      ],
      preferredLocations: [
        { label: "Pusat perbelanjaan", count: 10, pct: 32.3 },
        { label: "Area perumahan", count: 9, pct: 29.0 },
        { label: "Dekat kampus / sekolah", count: 8, pct: 25.8 },
        { label: "Dekat perkantoran", count: 2, pct: 6.5 },
        { label: "Dekat rumah (jawaban bebas)", count: 2, pct: 6.5 }
      ]
    },
    qualitativeThemes: [
      {
        topic: "Ketidakpuasan Utama Pelanggan (Q23)",
        summary:
          "Keluhan paling berulang mencakup rasa yang berubah-ubah antar kunjungan, pelayanan yang cuek/lambat, harga yang dirasa tidak sebanding dengan porsi, serta isu higienitas dan kemasan yang mudah bocor/rusak.",
        samples: ['"Rasa tidak konsisten dan bahan yang digunakan"', '"Pelayanan yang cuek dan lambat"', '"Kemasan buruk"', '"Harga tidak sesuai dengan kualitas"']
      },
      {
        topic: "Kebutuhan Menu & Peluang Produk (Q14)",
        summary:
          "Responden menyebut pastry, roti porsi kecil mengenyangkan, vanilla choux/soes, sourdough, lemon cheesecake, roti mochi, serta minuman lemon atau kopi dengan harga bersahabat.",
        samples: ['"Roti porsi kecil dengan cita rasa classic"', '"Yang bisa bikin kenyang porsi kecil"', '"Pastry / lemon cheese cake"', '"Sea salt latte, setup cake"']
      },
      {
        topic: "Saran Peluncuran & Retensi (Q24–Q25)",
        summary:
          "Responden menyarankan menu yang ramping namun khas, menjaga SOP agar rasa konsisten, menyediakan paket kombo hemat, serta mendukung pembayaran digital yang cepat.",
        samples: ['"Mulai dengan menu yang ramping, strategi harga psikologis, prioritaskan kecepatan & keramahtamahan"', '"Tawarkan paket kombo makanan + minuman & pembayaran digital lengkap"', '"Ikutin SOP aja"']
      }
    ]
  },

  kioskArchitectureData: {
    views: [
      {
        id: "floor-plan",
        label: "2D CAD Floor Plan",
        badge: "Scale 1:12.5 · Top-Down SVG",
        src: "../assets/lemon-bread/architecture/floor-plan.html",
        hint: "Pilih tab Dimensioned Plan, Equipment Placement, atau Workflow & Collisions; klik zona atau CP-1..CP-3 di dalam denah.",
        height: "700px",
        is3D: false
      },
      {
        id: "interior-3d",
        label: "3D Interior Cutaway",
        badge: "Three.js WebGL · U-Asimetris",
        src: "../assets/lemon-bread/architecture/interior-3d.html",
        hint: "Aktifkan mode interaksi untuk orbit 360°, pindah kamera (Top-Down / Isometrik / Staf), atau klik peralatan untuk melihat dimensi mm.",
        height: "600px",
        is3D: true
      },
      {
        id: "exterior-3d",
        label: "3D Exterior Kiosk",
        badge: "Three.js WebGL · Siang & Malam",
        src: "../assets/lemon-bread/architecture/exterior-3d.html",
        hint: "Uji 5 sudut pandang (Depan, 3/4, Samping, Belakang/Servis, Interaksi Pelanggan) dan sakelar pencahayaan Siang ↔ Malam.",
        height: "600px",
        is3D: true
      }
    ],
    keySpecs: [
      { label: "Tapak Luar", value: "2,000 × 2,000 mm", note: "4.00 m² gross · Dinding 50 mm" },
      { label: "Interior Bersih", value: "1,900 × 1,900 mm", note: "3.61 m² net · Tata letak U-asimetris" },
      { label: "Koridor Kerja Staf", value: "1,450 × 800 mm", note: "1.16 m² ruang gerak bebas tengah" },
      { label: "Tinggi & Kanopi", value: "2,450 mm · 700 mm", note: "Overhang depan 700 mm + 3 downlight" },
      { label: "Pintu Staf Timur", value: "700 mm Bukaan Luar", note: "Menjaga lantai dalam bebas hambatan" }
    ],
    zones: [
      {
        zone: "Utara (Belakang) — Zona Produksi & Higienitas (1,900 × 600 mm)",
        items: "Wastafel cuci tangan (350 × 350 mm) + sekat akrilik + tangki 2 × 20 L, Meja Preparasi SS 304 (800 × 600 mm) + Planetary Mixer 7 L (240 × 380 mm), Rak Pendingin gantung 4 tingkat, serta Convection Oven 4-Tray di sudut kanan-belakang dengan celah aman & exhaust."
      },
      {
        zone: "Barat (Kiri) — Zona Minuman & Dingin (450 × 800 mm)",
        items: "Ice bin stainless insulated (300 × 400 mm), Drink Prep Station (500 × 400 mm), rak gantung cup/lid 2 tingkat, dan Undercounter Compact Chiller 46 L di bawah meja."
      },
      {
        zone: "Selatan (Depan) — Counter Pelanggan Satu Arah (1,900 × 500 mm)",
        items: "Alur pelanggan dari Kanan → Kiri: Kasir/POS & Kemasan (650 × 500 mm) → Etalase Kaca Bakery Tertutup (750 × 450 mm) → Pickup Ledge beraksen Ice Blue (450 × 500 mm). Tanpa area dine-in."
      }
    ],
    collisionPoints: [
      {
        code: "CP-1",
        title: "Ayunan Pintu Oven (Proyeksi 400 mm)",
        detail: 'Pintu convection oven membuka 400 mm ke Selatan ke koridor 800 mm, memotong separuh lebar lintasan sementara. Wajib aba-aba "Oven buka!" saat mode 2 staf.'
      },
      {
        code: "CP-2",
        title: "Celah Pintu Staf Timur × Area Kasir",
        detail: "Staf yang masuk melalui pintu Timur (700 mm) melintas tepat di belakang operator POS. Lantai harus bebas tumpukan dus dan restocking dilakukan bertahap."
      },
      {
        code: "CP-3",
        title: "Batas Percikan Wastafel & Ice Bin",
        detail: "Wastafel cuci tangan berada di sebelah Utara ice bin minuman. Memerlukan sekat akrilik pelindung cipratan dan protokol penutupan ice well saat mencuci tangan."
      }
    ],
    auditNotes: [
      "Ketiga berkas arsitektur mempertahankan model interaktif asli dan dipetakan ke project/assets/lemon-bread/architecture/ tanpa mengubah geometri ataupun skrip internal.",
      "Catatan sinkronisasi lintas dokumen: kedalaman oven di denah awal (550 mm) diperbarui di Phase 5 menjadi 595 mm (VERIFIED), menuntut ceruk ventilasi belakang 50–80 mm.",
      "Penomoran staf pada file 2D floor plan (Staff 1 Bake, Staff 2 POS) dibalik pada model 3D Interior & Laporan Phase 7 (Staf 1 Front/POS/Minuman, Staf 2 Produksi/Oven/Etalase)."
    ]
  },

  equipmentTechnicalData: {
    mandatory: [
      {
        name: "Countertop Convection Oven (4 Tray)",
        ref: "Ref: GETRA SC-4A / Fomac BOV-MT90",
        qty: "1 unit",
        dims: "600 × 595 × 570 mm",
        power: "2.600–2.670 W / 220V",
        status: "VERIFIED",
        priority: "Wajib (Kritis)",
        function: "Memanggang small-batch roti, quick bread, & re-baking/finishing."
      },
      {
        name: "Small Planetary Mixer (7 L)",
        ref: "Ref: Fomac DMX-B7",
        qty: "1 unit",
        dims: "233 × 410 × 430 mm",
        power: "350 W / 220V · kap. 0,75 kg tepung",
        status: "VERIFIED",
        priority: "Wajib (Kritis)",
        function: "Mengaduk adonan quick bread, batter, isian, & glaze skala kecil."
      },
      {
        name: "Undercounter Compact Chiller (46 L)",
        ref: "Ref: GEA RS-06DR",
        qty: "1 unit",
        dims: "439 × 470 × 510 mm",
        power: "50–60 W · 0°C s.d. +8°C",
        status: "VERIFIED",
        priority: "Wajib (Kritis)",
        function: "Menyimpan susu, konsentrat kopi, sirup, bahan lemon, & isian roti dingin di bawah meja minuman."
      },
      {
        name: "Baking Trays (Loyang Aluminium)",
        ref: "Sesuai chamber GETRA SC-4A",
        qty: "8 pcs",
        dims: "435 × 315 mm",
        power: "4 di oven + 4 rotasi/cooling",
        status: "VERIFIED",
        priority: "Wajib",
        function: "Loyang pemanggangan standar untuk rotasi batch tanpa jeda tunggu lama."
      },
      {
        name: "Meja Preparasi Stainless Steel 304",
        ref: "Fabrikasi custom + rak bawah",
        qty: "1 unit",
        dims: "800 × 600 × 850 mm",
        power: "Food-grade SS 304",
        status: "ESTIMATED",
        priority: "Wajib (Kritis)",
        function: "Permukaan kerja higienis untuk mixer, finishing, & penyimpanan bahan kering di bawah meja."
      },
      {
        name: "Etalase Kaca Bakery Tertutup",
        ref: "Custom tempered glass + LED 3000K",
        qty: "1 unit",
        dims: "750 × 450 × 500 mm",
        power: "LED Strip 3000K CRI ≥90",
        status: "ESTIMATED",
        priority: "Wajib (Kritis)",
        function: "Menampilkan produk roti secara higienis (anti debu/serangga) dengan pintu geser belakang untuk staf."
      },
      {
        name: "Handwashing Sink + Sistem Tangki",
        ref: "Sink SS 304 + sekat akrilik + 2 tangki 20 L + pompa mini 12V/220V",
        qty: "1 set",
        dims: "Sink 350 × 350 × 200 mm · Tangki 2 × 20 L",
        power: "Pompa mini 12V/220V",
        status: "ESTIMATED",
        priority: "Wajib (Kritis)",
        function: "Fasilitas cuci tangan khusus staf terpisah dari area listrik/oven; mandiri tanpa pipa lokasi."
      },
      {
        name: "Sistem POS & Pembayaran",
        ref: 'Tablet 10", printer struk 58mm, stand QRIS, laci kas mini',
        qty: "1 set",
        dims: "Zona kasir 650 × 500 mm",
        power: "Jalur non-oven",
        status: "ESTIMATED",
        priority: "Wajib (Kritis)",
        function: "Transaksi cepat tunai & non-tunai (QRIS/e-wallet) serta pencetakan struk/label pesanan delivery."
      },
      {
        name: "Wall-Mounted Cooling Rack (4 Tingkat)",
        ref: "Stainless steel gantung dinding belakang",
        qty: "1 unit",
        dims: "750 × 350 × 600 mm",
        power: "Pasif (dinding Utara)",
        status: "ESTIMATED",
        priority: "Wajib",
        function: "Mendinginkan roti pasca-panggang secara vertikal tanpa memakan luas meja kerja."
      },
      {
        name: "Rak Penyimpanan & Kontainer",
        ref: "Rak gantung cup/lid + kontainer kedap udara + rak paper bag",
        qty: "1 set",
        dims: "Rak cup 450 × 200 × 500 mm · Kontainer 4 × 10 L",
        power: "—",
        status: "ESTIMATED",
        priority: "Wajib",
        function: "Menyimpan gelas, tutup, sedotan, tepung/gula kedap udara, & kemasan takeaway secara rapi."
      },
      {
        name: "Peralatan Minuman (Beverage Tools)",
        ref: "Ice bin SS insulated, shaker 500 ml (2), jigger (2), sendok bar, scoop es, botol sirup + pump",
        qty: "1 set",
        dims: "Ice bin 300 × 400 × 300 mm",
        power: "Manual",
        status: "ESTIMATED",
        priority: "Wajib",
        function: "Meracik Lemon Sunrise, Honey Lemon Tea, Cloud Matcha, & Brown Sugar Latte (berbasis konsentrat)."
      },
      {
        name: "Manajemen Sampah (Waste Management)",
        ref: "Tempat sampah injak tertutup 15–20 L + kantong plastik",
        qty: "1 unit",
        dims: "260 × 300 × 420 mm",
        power: "Pedal injak (hands-free)",
        status: "ESTIMATED",
        priority: "Wajib",
        function: "Pembuangan limbah organik/kemasan higienis tanpa sentuhan tangan, diletakkan di bawah wastafel."
      },
      {
        name: "Komponen Listrik, Ventilasi & Pencahayaan",
        ref: 'Box MCB + ELCB 30mA, stopkontak IP65 (6 titik), exhaust fan 8", 3 downlight kanopi IP65, LED etalase 3000K, backlight signage',
        qty: "1 paket",
        dims: "Panel box 250 × 200 × 100 mm · Exhaust Ø 200 mm",
        power: "Proteksi IP65 / 30mA",
        status: "ESTIMATED",
        priority: "Wajib (Kritis)",
        function: "Proteksi arus bocor (outdoor), pembuangan panas oven, & visibilitas brand siang-malam."
      }
    ],
    optional: [
      {
        name: "Cup Sealer Manual / Semi-Auto",
        ref: "Opsional Delivery",
        qty: "1 unit",
        dims: "210 × 270 × 480 mm",
        power: "~300 W",
        status: "ESTIMATED",
        priority: "Opsional (Tinggi untuk Delivery)",
        function: "Menyegel gelas minuman anti-tumpah untuk pesanan ojol/delivery; menggantikan sebagian area shaker jika dipasang."
      },
      {
        name: "Blender Komersial Kompak",
        ref: "Khusus ekspansi menu",
        qty: "1 unit",
        dims: "200 × 220 × 450 mm",
        power: "800–1.200 W",
        status: "ESTIMATED",
        priority: "Opsional (Rendah)",
        function: "Hanya diperlukan jika menambah menu ice blended/frappe. Tidak wajib untuk 4 menu minuman saat ini."
      },
      {
        name: "Timbangan Digital Presisi (5 kg)",
        ref: "Kontrol gramasi HPP",
        qty: "1 unit",
        dims: "160 × 200 × 35 mm",
        power: "Baterai / USB",
        status: "ESTIMATED",
        priority: "Opsional (Direkomendasikan)",
        function: "Menjaga konsistensi gramasi adonan & topping sesuai SOP HPP; disimpan di rak bawah meja."
      },
      {
        name: 'Kipas Angin Dinding Mini (8–10")',
        ref: "Kenyamanan termal staf",
        qty: "1 unit",
        dims: "280 × 180 × 300 mm",
        power: "30–40 W",
        status: "ESTIMATED",
        priority: "Opsional (Direkomendasikan)",
        function: "Menjaga kenyamanan termal staf di iklim panas Tangerang (pasang di sudut depan-kanan, jangan mengarah ke etalase terbuka)."
      },
      {
        name: "Stabilizer / Surge Protector",
        ref: "Proteksi POS & Chiller",
        qty: "1 unit",
        dims: "200 × 150 × 120 mm",
        power: "Proteksi fluktuasi outdoor",
        status: "ESTIMATED",
        priority: "Opsional",
        function: "Melindungi perangkat elektronik dan kompresor chiller dari fluktuasi tegangan listrik outdoor."
      }
    ],
    fabricatorNotes: [
      "Oven konveksi 4-tray aktual (GETRA SC-4A / Fomac BOV-MT90) memiliki kedalaman 595 mm—lebih dalam 45 mm dari estimasi awal 550 mm di Phase 2. Karena meja belakang sedalam 600 mm, dinding belakang oven wajib diberi recess ventilasi atau celah aman 50–80 mm agar sirkulasi panas kipas belakang tidak terhambat.",
      "Undercounter chiller komersial 2-pintu standar (seperti GEA M-RW6T2DD ukuran 1.420 × 700 mm) tidak mungkin masuk ke kios 2 × 2 m, sehingga penggunaan compact chiller 46 L (GEA RS-06DR, 439 × 470 mm) bersifat wajib."
    ],
    electricalLoad: {
      status: "ESTIMATED / TO BE CONFIRMED",
      items: [
        { load: "Countertop Convection Oven (4 Tray)", watts: "2.600 – 2.670 W", maxNum: 2670, pattern: "Ya (siklus pemanas)" },
        { load: "Planetary Mixer 7 L", watts: "350 W", maxNum: 350, pattern: "Intermiten (10–15 menit/batch)" },
        { load: "Undercounter Compact Chiller (46 L)", watts: "60 W", maxNum: 60, pattern: "Kontinu" },
        { load: "Exhaust Fan + Mini Water Pump + Kipas Staf", watts: "~100 W", maxNum: 100, pattern: "Kontinu / Intermiten" },
        { load: "POS Tablet + Printer + Lampu Kanopi + Signage + Etalase", watts: "~150 W", maxNum: 150, pattern: "Kontinu" }
      ],
      totalPeak: "~3.260 – 3.330 W",
      plnRecommendation: "Minimal 4.400 VA atau 5.500 VA (1 Phase, 220V) — TO BE CONFIRMED",
      safetyNote:
        "Wajib jalur khusus oven (MCB 16A, NYM 3 × 2,5 mm²) terpisah dari jalur chiller/POS (10A) dan mixer/lampu/exhaust (10A), dilengkapi ELCB/RCCB 30 mA serta kabel grounding (arde) khusus area outdoor basah."
    },
    constructionMaterials: [
      { component: "1. Rangka Struktur (Frame)", material: "Besi Hollow Galvanis 50 × 50 mm (min. 1,4–1,6 mm) rangka utama & 40 × 40 mm rangka meja/kanopi.", finish: "Cat epoxy primer anti-karat + powder coating / Duco matte Bread Brown (#4A2C1D).", status: "TO BE CONFIRMED" },
      { component: "2. Permukaan Meja (Countertop)", material: "Zona Produksi/Sink/Beverage: Stainless Steel 304 (1,0–1,2 mm) + backsplash 100 mm. Counter Depan: Multiplex 18 mm phenolic + HPL.", finish: "SS brushed interior; HPL Bread (#7B472C) & aksen Ice Blue (#7FCBEE) di pickup.", status: "ESTIMATED" },
      { component: "3. Panel Dinding (Wall Panels)", material: "Eksterior: ACP grade PVDF outdoor 4 mm. Interior Basah/Panas: PVC Board 8–10 mm atau SS 304 belakang oven & wastafel.", finish: "Cream Ivory (#FEF7E8) + fasia Lemon Yellow (#FEDA50); interior putih/krem washable.", status: "VERIFIED (Warna) / ESTIMATED" },
      { component: "4. Kanopi & Atap (Canopy)", material: "Atap UPVC berongga (Alderon / setara) 10 mm kemiringan 5–10° ke belakang + overhang depan 700 mm & samping 300 mm.", finish: "Atas putih/terang pantul panas; lis fasia ACP Lemon Yellow + rangka #4A2C1D.", status: "ESTIMATED" },
      { component: "5. Lantai (Flooring)", material: "Rangka hollow + GRC/Kalsifloor 20 mm atau phenolic plywood 18 mm + Vinyl Komersial Anti-Slip (R10/R11) atau Epoxy Anti-Slip.", finish: "Abu-abu hangat / terrazzo netral (matte).", status: "ESTIMATED" },
      { component: "6. Kaca Etalase (Display Glass)", material: "Clear Tempered Glass 6–8 mm depan/samping/atas dengan sliding door belakang & rangka aluminium tipis.", finish: "Bening transparan (low-iron opsional) + rangka #4A2C1D.", status: "ESTIMATED" },
      { component: "7. Pencahayaan (Lighting)", material: "Bawah kanopi: 3× Downlight IP65 (9–12W, 4000K). Etalase: LED Strip 3000K CRI ≥90. Kerja: 2× LED Batten IP65. Signage: Backlight IP67.", finish: "Hangat 3000K di etalase roti; netral 4000K di area kerja & kanopi.", status: "ESTIMATED" },
      { component: "8. Kedap Air (Waterproofing)", material: "Silicone sealant netral weather-seal seluruh sambungan ACP/rangka + talang belakang + leveling feet naik 50–100 mm dari tanah.", finish: "Tersembunyi / senada warna rangka #4A2C1D.", status: "ESTIMATED" },
      { component: "9. Proteksi Listrik (Electrical)", material: "Panel MCB outdoor IP65 (1× ELCB 30 mA + 3× MCB: 16A Oven, 10A Chiller/POS, 10A Light/Exhaust) + stopkontak IP54/IP65 min. 300 mm di atas meja.", finish: "Box panel di dinding dalam sisi Timur (kanan, jauh dari air).", status: "TO BE CONFIRMED" },
      { component: "10. Ventilasi & Manajemen Panas", material: 'Exhaust Fan Industri 8" di atas oven + hood sederhana + louver anti-hujan, intake louver berkasa nyamuk, insulasi aluminium foil bubble.', finish: "Kisi luar powder-coated #4A2C1D berkasa nyamuk stainless.", status: "ESTIMATED" }
    ],
    overnightSecurity: [
      {
        option: "Opsi A (Direkomendasikan — Hemat Ruang)",
        title: "Jendela Lipat Atas (Awning / Flip-Up Shutter)",
        detail: "Menggunakan gas spring hidrolik: saat buka menjadi tambahan kanopi hujan, saat tutup dikunci dari dalam / gembok stainless untuk menutup bukaan 1.900 mm."
      },
      {
        option: "Opsi B",
        title: "Rolling Door Aluminium / Perforated",
        detail: "Digulung ke dalam kotak fasia atas, membutuhkan ruang headroom tambahan ±250 mm di atas bukaan counter."
      }
    ],
    verificationCheckpoints: [
      "Instalasi Listrik (PUIL / PLN): Konfirmasi kapasitas 4.400–5.500 VA dan sistem grounding (arde) berfungsi sebelum menyambungkan ELCB 30 mA.",
      "Standar Higienitas Pangan (SLHS — Dinkes Kab. Tangerang): Pastikan permukaan kontak pangan memakai SS 304 (tahan asam lemon) dan tersedia titik buang resmi greywater tangki 20 L.",
      "Izin Lokasi & Estetika Pengelola: Konfirmasi batas tinggi maksimal kios (2,45 m), aturan signage menyala, dan izin overhang kanopi 700 mm di batas tapak 2 × 2 m."
    ],
    disclaimer:
      "Disclaimer Teknis: Seluruh spesifikasi di atas merupakan referensi perencanaan konseptual (Phase 5 & Phase 6). Dimensi fabrikasi, kapasitas kelistrikan PUIL/PLN, sistem pembuangan panas, dan perizinan lokasi wajib diverifikasi langsung oleh fabrikator kios, teknisi listrik bersertifikat, dan pengelola lokasi sebelum produksi atau instalasi."
  },

  operationalWorkflowData: {
    timingNote:
      "Semua durasi waktu proses (termasuk siklus panggang ±12–20 menit dan target perakitan pesanan <3 menit) berstatus ESTIMATED dan wajib divalidasi melalui trial run resep di lokasi.",
    scenarios: {
      oneStaff: {
        label: "Skenario A · 1 Staf (Jam Normal / Off-Peak)",
        summary:
          "Satu staf berperan sebagai all-rounder dengan pola gerak poros putar (pivot) di tengah koridor 1.450 × 800 mm. Produksi roti dilakukan secara batch sebelum jam ramai agar tidak bertabrakan dengan transaksi."
      },
      twoStaff: {
        label: "Skenario B · 2 Staf (Jam Ramai / Peak — Split-Zone)",
        summary:
          "Ruang kerja dibagi tegas menjadi dua zona tanpa lintas jalur di koridor 800 mm: Staf 1 (Zona Selatan + Barat: POS, Minuman, Chiller, Pickup) dan Staf 2 (Zona Utara: Preparasi, Mixer, Oven, Cooling Rack, Etalase)."
      }
    },
    steps: [
      {
        num: "01",
        stage: "Preparasi (Preparation)",
        duration: "Batch Pra-Peak (ESTIMATED)",
        oneStaff: "Menyiapkan adonan quick bread/glaze di Meja Preparasi Belakang (800 × 600 mm) dengan Mixer 7 L dan menata ke 4 loyang (435 × 315 mm). Bahan kering dari rak bawah meja; susu/isian dingin dari Chiller 46 L.",
        twoStaffOwner: "Staf 2 (Utara)",
        twoStaff: "Menimbang, mengaduk adonan di mixer, dan menyiapkan 4 loyang rotasi berikutnya di meja belakang tanpa mengganggu area kasir.",
        hygiene: "Pisahkan bahan kering di kontainer kedap udara dan bahan dingin di chiller."
      },
      {
        num: "02",
        stage: "Pemanggangan (Baking)",
        duration: "±12–20 menit (ESTIMATED)",
        oneStaff: 'Memasukkan 4 loyang ke Convection Oven (kanan-belakang) dengan exhaust fan 8" wajib menyala; memanfaatkan jeda tunggu untuk melayani pelanggan atau menyiapkan bahan minuman.',
        twoStaffOwner: "Staf 2 (Utara)",
        twoStaff: 'Mengatur siklus oven. Sebelum membuka pintu oven yang menjorok ±350–400 mm ke koridor (CP-1), Staf 2 wajib memberi aba-aba lisan: "Oven buka!".',
        hygiene: 'Wajib memakai sarung tangan tahan panas (oven mitt) & nyalakan exhaust 8".'
      },
      {
        num: "03",
        stage: "Pendinginan (Cooling)",
        duration: "Pasca-Oven (ESTIMATED)",
        oneStaff: "Mengeluarkan loyang panas ke area kosong meja preparasi, lalu memindahkan ke Wall-Mounted Cooling Rack 4 tingkat di atas meja.",
        twoStaffOwner: "Staf 2 (Utara)",
        twoStaff: "Mengangkat loyang ke rak pendingin dinding vertikal tanpa perlu berpindah ke sisi kiri atau counter depan.",
        hygiene: "Menghindari uap panas masuk ke etalase kaca yang membuat roti lembek/berembun."
      },
      {
        num: "04",
        stage: "Pengisian Etalase (Display)",
        duration: "Kontinu (FIFO)",
        oneStaff: "Memindahkan roti yang sudah turun suhunya menggunakan penjepit (tongs) melalui pintu geser belakang Etalase Kaca Tertutup.",
        twoStaffOwner: "Staf 2 (Utara)",
        twoStaff: "Mengisi ulang etalase dari pintu geser belakang saat stok menipis sambil menginformasikan ketersediaan batch baru ke Staf 1.",
        hygiene: "Terapkan FIFO (First-In, First-Out) dan wajib pakai penjepit food-grade."
      },
      {
        num: "05",
        stage: "Pemesanan (Ordering)",
        duration: "Walk-in / Ojol",
        oneStaff: "Pelanggan melihat etalase & menu board dalam alur satu arah Kanan → Kiri, lalu staf mencatat pesanan pada tablet POS (kanan-depan).",
        twoStaffOwner: "Staf 1 (Selatan + Barat)",
        twoStaff: "Menerima pesanan walk-in dan delivery pada tablet POS di ujung kanan counter.",
        hygiene: "Alur pelanggan satu arah Kanan (Pesan) → Kiri (Ambil) mencegah antrean menumpuk di etalase."
      },
      {
        num: "06",
        stage: "Pembayaran (Payment)",
        duration: "Instan (QRIS Prioritas)",
        oneStaff: "Memprioritaskan QRIS/e-wallet agar tangan tidak menyentuh uang tunai; jika tunai, wajib cuci tangan di wastafel atau pakai hand sanitizer + penjepit setelah transaksi.",
        twoStaffOwner: "Staf 1 (Selatan + Barat)",
        twoStaff: "Memproses pembayaran QRIS/tunai dan mencetak struk serta label pesanan delivery (printer 58 mm).",
        hygiene: "Pembayaran non-tunai memangkas jeda cuci tangan (Bottleneck 1)."
      },
      {
        num: "07",
        stage: "Peracikan Minuman (Beverage)",
        duration: "Berbasis Konsentrat",
        oneStaff: "Berputar 90° ke kiri menuju Beverage Station (Barat): ambil es dari ice bin, susu/konsentrat dari chiller 46 L, takar & kocok di shaker, tuang ke cup.",
        twoStaffOwner: "Staf 1 (Selatan + Barat)",
        twoStaff: "Bergeser ke sisi Barat untuk meracik minuman dingin berbasis konsentrat dari ice bin & chiller di bawah meja.",
        hygiene: "Tutup cup rapat atau gunakan cup sealer opsional untuk pesanan delivery."
      },
      {
        num: "08",
        stage: "Pengemasan (Packaging)",
        duration: "Total Rakit <3 menit (ESTIMATED)",
        oneStaff: "Mengambil roti dari etalase belakang dengan penjepit, memasukkan ke paper bag/kotak takeaway dari rak bawah kasir, lalu menyegel stiker brand.",
        twoStaffOwner: "Staf 1 & Staf 2",
        twoStaff: "Staf 2 membantu memasukkan roti ke paper bag di belakang etalase, sementara Staf 1 menyatukannya dengan minuman di area pickup.",
        hygiene: "Pisahkan kemasan minuman dingin dan roti hangat agar roti tetap renyah."
      },
      {
        num: "09",
        stage: "Pengambilan (Pickup)",
        duration: "Handoff Kiri-Depan",
        oneStaff: "Menyerahkan pesanan di Pickup Ledge (kiri-depan, aksen Ice Blue) persis di sebelah beverage station agar area kasir langsung kosong.",
        twoStaffOwner: "Staf 1 (Selatan + Barat)",
        twoStaff: "Memanggil nama/nomor pesanan dan menyerahkan paket final di Pickup Ledge sisi Barat.",
        hygiene: "Pisahkan titik tunggu kurir delivery di sisi kiri agar visibilitas etalase tetap terbuka."
      },
      {
        num: "10",
        stage: "Pembersihan & Tutup Kios",
        duration: "Berkala (2–3 Jam) & Akhir Hari",
        oneStaff: "Berkala: lap meja SS 304, cek air bersih 20 L tiap 2–3 jam. Tutup: buang greywater 20 L, cuci loyang, pel lantai anti-slip, matikan MCB (kecuali chiller bila perlu).",
        twoStaffOwner: "Paralel (Staf 1 & 2)",
        twoStaff: "Staf 1 membersihkan area minuman, counter depan, & mengganti tangki air 20 L; Staf 2 membersihkan oven, mixer, loyang, & lantai zona belakang.",
        hygiene: "Pisahkan kain lap meja makanan dari kain lap area kasir/sampah."
      }
    ],
    bottlenecks: [
      {
        title: "Bottleneck 1 · Jeda Transisi Higienitas (1 Staf)",
        impact: "Pelanggan menunggu lebih lama bila staf harus mencuci tangan setelah menerima uang tunai sebelum menyentuh minuman/roti.",
        mitigation: "Dorong pembayaran QRIS (tanpa sentuh uang) dan wajibkan penggunaan penjepit (tongs) untuk seluruh produk roti."
      },
      {
        title: "Bottleneck 2 · Kapasitas Oven 4 Tray & Waktu Cooling",
        impact: "Jika permintaan jam ramai melebihi 4 loyang sekaligus, etalase dapat kosong sementara.",
        mitigation: "Gunakan sistem par-bake / adonan siap panggang dari dapur persiapan (bukan proofing dari nol di kios) + siapkan 4 loyang cadangan."
      },
      {
        title: "Bottleneck 3 · Antrean Kurir Delivery vs Walk-in",
        impact: "Kurir ojol yang menunggu dapat menumpuk di depan counter selebar 2 meter dan menghalangi visibilitas etalase.",
        mitigation: "Pisahkan penanda titik tunggu kurir di sisi kiri (Pickup Ledge) dan siapkan paket bundle agar perakitan <3 menit (ESTIMATED)."
      },
      {
        title: "Bottleneck 4 · Kapasitas Tangki Air Mandiri 20 L",
        impact: "Tangki air bersih cepat habis atau tangki greywater meluap saat jam ramai.",
        mitigation: "Sediakan 1 jeriken cadangan 20 L di gudang lokasi dan jadwalkan pengurasan greywater setiap pergantian shift."
      }
    ],
    safetyRisks: [
      {
        title: "Risiko 1 · Luka Bakar & Tabrakan Pintu Oven (CP-1)",
        impact: "Pintu oven menjorok 400 mm ke koridor 800 mm dan berisiko menyenggol staf saat jam sibuk.",
        mitigation: 'Wajib aba-aba "Oven buka!", pakai sarung tangan tahan panas, dan pastikan area pendaratan loyang selalu kosong.'
      },
      {
        title: "Risiko 2 · Sengatan Listrik Area Outdoor / Basah",
        impact: "Percikan air wastafel/es atau tampias hujan mengenai titik listrik.",
        mitigation: "Pertahankan pemisahan ketat Basah (Barat) vs Listrik (Timur), pasang sekat akrilik sink, dan uji ELCB 30 mA + grounding bulanan (TO BE CONFIRMED teknisi)."
      },
      {
        title: "Risiko 3 · Panas Berlebih (Heat Stress) di Ruang 4 m²",
        impact: "Panas oven 2.600 W dan kompresor chiller membuat staf cepat lelah serta berisiko merusak adonan/bahan.",
        mitigation: 'Exhaust fan 8" wajib hidup setiap oven aktif, jaga intake louver bawah tidak tertutup barang, dan gunakan atap UPVC berinsulasi.'
      },
      {
        title: "Risiko 4 · Lantai Licin & Kontaminasi Silang",
        impact: "Tumpahan es, sirup, atau tepung di koridor sempit dapat menyebabkan staf terpeleset.",
        mitigation: "Gunakan lantai anti-slip (R10/R11), terapkan clean-as-you-go seketika, dan pisahkan lap zona makanan dari kasir/sampah."
      }
    ]
  },

  tycoonShowcaseData: {
    gameSrc: "../assets/lemon-bread/game/lemon-bread-tycoon-3d.html",
    title: "Lemon Bread Tycoon 3D — Tahu Bulat Portrait Edition",
    description:
      "Simulasi bisnis 3D interaktif yang menerjemahkan rencana pengembangan Lemon Bread menjadi game idle-clicker bergaya potret mobile. Setiap upgrade tempat, peralatan dapur, hingga riset resep menu secara nyata muncul dan berevolusi di dalam panggung WebGL 3D.",
    controlsGuide: [
      "Ketuk layar 3D untuk memanggang cepat, memantulkan bangunan & maskot Pinguin, serta memanggil pembeli 3D.",
      "Geser horizontal di panggung 3D untuk memiringkan sudut kamera; gunakan tombol Interior untuk mengintip dapur.",
      "Ubah pencahayaan Siang / Sore / Malam, unggah Logo kustom ke papan nama 3D, atau buka World Map.",
      "Progres otomatis tersimpan di localStorage browser (gunakan Pengaturan untuk reset logo atau reset progres)."
    ],
    venues: [
      { lvl: "Lv.1", name: "Meja Home-Made Bread", base: "Rp 600/dtk · 0,9 plg/dtk", cost: "Mulai Gratis" },
      { lvl: "Lv.2", name: "Stand Kios 2×2m", base: "Rp 3.400/dtk · 2,6 plg/dtk", cost: "Rp 25.000 · 40 Plg" },
      { lvl: "Lv.3", name: "Ruko Toko", base: "Rp 18.500/dtk · 7,0 plg/dtk", cost: "Rp 195.000 · 210 Plg" },
      { lvl: "Lv.4", name: "Bakery & Beverage Hub", base: "Rp 95.000/dtk · 19,5 plg/dtk", cost: "Rp 1,35 M · 980 Plg" },
      { lvl: "Lv.5", name: "Flagship Plaza (Kubah Emas)", base: "Rp 480.000/dtk · 52,0 plg/dtk", cost: "Rp 10,5 M · 4.400 Plg" }
    ],
    worlds: [
      { code: "W1", name: "Jalanan Komplek Rumah", mult: "1,0× Hasil · 1,0× Plg" },
      { code: "W2", name: "Pasar Ramai", mult: "1,5× Hasil · 1,3× Plg" },
      { code: "W3", name: "Blok M (MRT & Lampion)", mult: "2,5× Hasil · 1,8× Plg" },
      { code: "W4", name: "Antara Gedung (CBD)", mult: "4,0× Hasil · 2,5× Plg" }
    ],
    businessUpgrades: [
      { name: "Butter & Tepung Premium", effect: "+20% Penghasilan / lv (Maks Lv.10)" },
      { name: "Box & Stiker Brand", effect: "+20% Penghasilan / lv (Maks Lv.10)" },
      { name: "Pelatihan Baker & Barista", effect: "+20% Penghasilan / lv (Maks Lv.10)" },
      { name: "Maskot Pinguin & Dekor", effect: "+20% Customer / lv (Maks Lv.10)" },
      { name: "Promo Komuter Serpong", effect: "+20% Customer / lv (Maks Lv.10)" },
      { name: "Kasir Kilat QRIS & Ojol", effect: "+20% Customer / lv (Maks Lv.10)" }
    ],
    equipmentUpgrades: [
      { name: "Convection Oven 4-Tray", effect: "+25% Hasil · Cahaya panggangan & tudung Pro Emas di 3D" },
      { name: "Planetary Mixer 7L", effect: "+20% Tap & +15% Hasil · Pengaduk berputar di 3D" },
      { name: "Etalase Kaca LED", effect: "+20% Customer · Showcase bertingkat & LED hangat di 3D" },
      { name: "Undercounter Chiller 46L", effect: "+20% Hasil · Pintu kaca frost & botol dingin di 3D" },
      { name: "Beverage & Ice Station", effect: "+25% Customer · Bar Ice Blue, sirup, & tap Pro di 3D" },
      { name: "Wall Cooling Rack 4-Tier", effect: "+15% Hasil & +10% Plg · Rak roti dinding terisi kue" },
      { name: "Cup Sealer Delivery", effect: "+30% Hasil · Mesin segel & kotak delivery termal di 3D" }
    ],
    recipes: [
      "Quick Bread Original (3 dtk) — Roti rak 3D",
      "Road Snacks Pastry (4 dtk) — Croissant 3D",
      "Lemon Sunrise (4,5 dtk) — Minuman layer pickup 3D",
      "Honey Lemon Tea (5 dtk) — Minuman madu pickup 3D",
      "Cloud Matcha (5,5 dtk) — Cup matcha berlapis 3D",
      "Brown Sugar Latte (6 dtk) — Latte pickup 3D",
      "Bread + Drink Bundle (7 dtk) — Paket paper bag 3D",
      "Seasonal Lemon Special (8 dtk) — Kue signature lemon 3D"
    ],
    rebirthSystem: {
      formula: "Target Total Level = 15 + (Jumlah Rebirth × 12)",
      multiplier: "Pengali permanen 2× lipat Penghasilan & 2× lipat Customer setiap Rebirth (independen dari Upgrade Tempat).",
      preserved: "Logo kustom papan nama 3D dan World yang sudah terbuka tetap tersimpan lintas Rebirth."
    },
    devIterations: [
      { phase: "Iterasi 1 · Core Idle Loop", note: "Game 3D idle clicker awal dengan Upload Logo kustom, 5 tahap Tempat, 6 Upgrade Bisnis (biaya uang + pelanggan), dan Rebirth 2×." },
      { phase: "Iterasi 2 · Visual & Equipment", note: "Penyetelan ACESFilmicToneMapping (Siang/Sore/Malam), tekstur prosedural, tombol Intip Interior, tab Alat (7 item), & Riset Menu (8 resep)." },
      { phase: "Iterasi 3 · Tahu Bulat Portrait", note: "Tata letak split-screen potret 430 px tampak depan lurus, LEMON TV marquee, dan kartu catatan spiral." },
      { phase: "Iterasi 4 · 4 Sequential Worlds", note: "Penambahan World 1–4 (Komplek, Pasar, Blok M, CBD), panel kiri dengan status kunci, modal Peta World, dan slot teaser Kompetitor." },
      { phase: "Iterasi 5 · 3-Tier Visual Evolution", note: "Evolusi 3D 3 tingkat (Dasar → Komersial → Pro Emas) sejak Lv.1 Meja Home-Made & pengisian fisik model roti/minuman hasil riset." }
    ]
  },

  conclusionData: {
    pipeline: [
      { step: "01", title: "Brand Identity", detail: "Logo, maskot pinguin, palet 5 warna, tipografi Fredoka & Nunito." },
      { step: "02", title: "Market Research", detail: "Survei eksploratif n = 31 responden & uji hipotesis harga." },
      { step: "03", title: "Concept Strategy", detail: "Evolusi dari Transit Refreshment Stop ke Everyday Signature Bakery." },
      { step: "04", title: "2 × 2 m Architecture", detail: "Denah CAD 2D, Interior 3D cutaway, dan Eksterior 3D Siang/Malam." },
      { step: "05", title: "Equipment & Tech", detail: "Jadwal peralatan VERIFIED/ESTIMATED, daya 4,4–5,5 kVA, material tropis." },
      { step: "06", title: "Operations & Safety", detail: "SOP 10 tahap (1 vs 2 staf), mitigasi CP-1..CP-3, & ELCB/hygiene." },
      { step: "07", title: "Tycoon 3D Sim", detail: "Simulasi interaktif 3D yang memvisualisasikan seluruh rencana bisnis." }
    ],
    documentsList: [
      {
        name: "Lemon Bread Kiosk Analysis Report (18 Halaman)",
        scope: "Phase 5 Equipment Schedule, Phase 6 Material & Construction, Phase 7 Operational Workflow, dan Log Pengembangan Tycoon 3D.",
        status: "VERIFIED — Konten lengkap terintegrasi di Bab 05–07."
      },
      {
        name: "SURVEI RISET PASAR LEMON BREAD.csv (31 Responden)",
        scope: "Data mentah 25 pertanyaan dari 31 responden beserta jawaban terbuka.",
        status: "VERIFIED — Seluruh distribusi & batasan riset terintegrasi di Bab 03."
      },
      {
        name: "4 Berkas HTML Interaktif (2D CAD, 3D Interior, 3D Exterior, Tycoon 3D)",
        scope: "Seluruh artefak visual & simulasi asli dari commit 9e65ac8.",
        status: "VERIFIED — Aktif di project/assets/lemon-bread/."
      }
    ],
    externalLinks: [
      { label: "Live Brand Website", href: "https://lemon-scroll-story.vercel.app/", note: "Situs utama Lemon Bread (/)", primary: true },
      { label: "Strategy Portal", href: "https://lemon-scroll-story.vercel.app/strategy", note: "Portal strategi & catatan operasional (/strategy)", primary: false },
      { label: "Live Showcase Mirror", href: "https://lemon-scroll-story.vercel.app/showcase/lemon-bread", note: "Rute showcase pada repo sumber (/showcase/lemon-bread)", primary: false },
      { label: "Business Feasibility Simulator", href: "lemon-bread-business-analysis.html", note: "Kalkulator BMC, BEP & sensitivitas internal portofolio", primary: false }
    ]
  },

  chapterContext: {
    "sec-overview": {
      kicker: "01 · Identitas Brand",
      metrics: [
        { label: "Palet Utama", value: "5 Warna" },
        { label: "Tipografi", value: "Fredoka + Nunito" },
        { label: "Aset Resmi", value: "6 PNG Aktif" }
      ],
      statusBadge: { text: "VERIFIED", tone: "verified" },
      note: "Logo (528×325), Maskot (855×728), dan 4 produk minuman berasal langsung dari aset resmi. 3 konsep kemasan tetap ditandai sebagai panduan identitas & SOP."
    },
    "sec-concept": {
      kicker: "02 · Evolusi Konsep",
      metrics: [
        { label: "Format Baru", value: "2 × 2 m Takeaway" },
        { label: "Area Dine-In", value: "0 Kursi (Removed)" },
        { label: "Studi Iklim", value: "Kelapa Dua / Serpong" }
      ],
      statusBadge: { text: "VERIFIED", tone: "verified" },
      note: "Peralihan dari wacana 4–6 kursi (Transit Refreshment Stop) ke Everyday Signature Bakery didorong oleh keterbatasan tapak 3,61 m² bersih."
    },
    "sec-research": {
      kicker: "03 · Survei Pasar (n = 31)",
      metrics: [
        { label: "Responden", value: "31 · 25 Soal" },
        { label: "Tangerang", value: "4 / 31 (12,9%)" },
        { label: "Kombo 15–35rb", value: "61,3%" }
      ],
      statusBadge: { text: "EXPLORATORY", tone: "estimated" },
      note: "Sampel eksploratif lintas kota (n = 31) — bukan bukti statistik konversi aktual. Validasi traffic radius 500 m & HPP final tetap wajib."
    },
    "sec-architecture": {
      kicker: "04 · Arsitektur 2 × 2 m",
      metrics: [
        { label: "Tapak Kotor / Bersih", value: "4,00 / 3,61 m²" },
        { label: "Koridor Staf", value: "1,450 × 800 mm" },
        { label: "Titik Benturan", value: "CP-1 · CP-2 · CP-3" }
      ],
      statusBadge: { text: "VERIFIED", tone: "verified" },
      note: "Gunakan toggle interaksi pada mode 3D agar scroll halaman tidak terhambat OrbitControls. Kedalaman oven telah disinkronkan ke 595 mm."
    },
    "sec-equipment": {
      kicker: "05 · Alat, Daya & Material",
      metrics: [
        { label: "Beban Puncak", value: "~3,26–3,33 kW" },
        { label: "Saran PLN", value: "4.400 / 5.500 VA" },
        { label: "Proteksi", value: "3 MCB + ELCB 30 mA" }
      ],
      statusBadge: { text: "TO BE CONFIRMED", tone: "confirmed" },
      note: "Dimensi Oven, Mixer 7L, Chiller 46L, dan Loyang berstatus VERIFIED; fabrikasi meja, kapasitas PLN, dan grounding berstatus TO BE CONFIRMED oleh teknisi/fabrikator."
    },
    "sec-workflow": {
      kicker: "06 · Alur Operasional",
      metrics: [
        { label: "Siklus Oven", value: "±12–20 menit" },
        { label: "Target Rakit", value: "<3 menit (Est.)" },
        { label: "Tangki Air", value: "2 × 20 L Mandiri" }
      ],
      statusBadge: { text: "ESTIMATED", tone: "estimated" },
      note: "Seluruh durasi waktu adalah ESTIMATED. Pada mode 2 staf peak, Staf 1 memegang Selatan+Barat (Front/POS/Drink) dan Staf 2 memegang Utara (Produksi/Oven)."
    },
    "sec-tycoon": {
      kicker: "07 · Lemon Bread Tycoon 3D",
      metrics: [
        { label: "World / Venue", value: "4 World · 5 Venue" },
        { label: "Alat & Menu", value: "7 Alat · 8 Resep" },
        { label: "Rebirth", value: "2× Permanen" }
      ],
      statusBadge: { text: "LIVE PLAYABLE", tone: "verified" },
      note: "Ketuk kanvas 3D untuk memanggang cepat & memanggil pelanggan. Progres dan logo kustom tersimpan di localStorage browser."
    },
    "sec-links": {
      kicker: "08 · Rangkuman & Tautan",
      metrics: [
        { label: "Pipeline", value: "7 Tahap End-to-End" },
        { label: "Artefak Aktif", value: "4 HTML + 6 PNG" },
        { label: "Status", value: "Showcase Lengkap" }
      ],
      statusBadge: { text: "VERIFIED", tone: "verified" },
      note: "Seluruh aset interaktif (2D CAD, 3D Interior, 3D Exterior, dan Tycoon 3D) dapat diinspeksi langsung atau dibuka dalam mode layar penuh."
    }
  }
};
