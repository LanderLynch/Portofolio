(function () {
  "use strict";

  var STYLE_ID = "lb-crm-styles";
  var IMG_BASE = "../assets/lemon-bread/images/";

  var GROUPS = [
    {
      id: "Operations",
      label: "Operations",
      subtitle: "Alur kasir, pesanan, dan dapur harian",
      tone: "lemon",
    },
    {
      id: "Back-Office",
      label: "Back-Office",
      subtitle: "Resep, stok, supplier, pelanggan & shift",
      tone: "ice",
    },
    {
      id: "Intelligence",
      label: "Intelligence",
      subtitle: "Analitik bisnis & asisten AI read-only",
      tone: "ink",
    },
  ];

  var ARCH_SEPARATION = [
    {
      id: "operational",
      eyebrow: "Sistem 01 · Lokal",
      title: "Operational CRM",
      badge: "Terpisah Penuh",
      badgeTone: "ok",
      detail:
        "Aplikasi transaksi aktif dengan SQLite lokal via server/ dan REST API di localhost. Tidak dijalankan di halaman statis ini.",
      icon: "database",
    },
    {
      id: "showcase",
      eyebrow: "Sistem 02 · Halaman Ini",
      title: "Static Cloud Showcase",
      badge: "Ilustrasi Arsitektur",
      badgeTone: "info",
      detail:
        "Pratinjau interaktif 100% client-side untuk menjelaskan alur 11 modul CRM tanpa koneksi backend maupun pembacaan database.",
      icon: "layers",
    },
    {
      id: "game",
      eyebrow: "Sistem 03 · Edukasi",
      title: "Cashier Mini-Game",
      badge: "Simulasi Browser",
      badgeTone: "warn",
      detail:
        "Simulasi kasir terpisah di browser untuk latihan melayani pelanggan. Skor dan pesanan game tidak pernah masuk ke database CRM asli.",
      icon: "gamepad",
    },
  ];

  var ARCH_HIGHLIGHTS = [
    {
      id: "sqlite",
      label: "Database SQLite Persisten",
      detail:
        "Data operasional tersimpan terstruktur dan konsisten di server lokal.",
      icon: "database",
    },
    {
      id: "scope",
      label: "Pemisahan Data Live vs Demo",
      detail:
        "Filter scope All, Live, dan Demo menjaga transaksi nyata tetap bersih.",
      icon: "layers",
    },
    {
      id: "rbac",
      label: "Autentikasi & RBAC Fleksibel",
      detail:
        "Peran Owner, Manager, dan Staff dengan duty station Cashier/Kitchen/Both.",
      icon: "shield",
    },
  ];

  var WORKFLOW_STEPS = [
    {
      step: 1,
      title: "Pelanggan Datang",
      desc: "Pesan menu di booth Lemon Bread",
      moduleId: "pos",
      icon: "bag",
    },
    {
      step: 2,
      title: "POS Kasir",
      desc: "Input item, es, gula & member",
      moduleId: "pos",
      icon: "store",
    },
    {
      step: 3,
      title: "Konfirmasi Bayar",
      desc: "Validasi QRIS/Tunai & cetak struk",
      moduleId: "orders",
      icon: "receipt",
    },
    {
      step: 4,
      title: "Kitchen Display",
      desc: "Antrean KDS dari Baru hingga Siap",
      moduleId: "kitchen",
      icon: "chef",
    },
    {
      step: 5,
      title: "Update Stok & Resep",
      desc: "Pemotongan bahan otomatis per cup",
      moduleId: "inventory",
      icon: "package",
    },
    {
      step: 6,
      title: "Analitik & AI",
      desc: "Insight tren & asisten read-only",
      moduleId: "analytics",
      icon: "chart",
    },
  ];

  var SCOPE_META = {
    All: {
      label: "All",
      note: "Tampilan gabungan Live + Demo (Ilustrasi Arsitektur).",
    },
    Live: {
      label: "Live",
      note: "Contoh isolasi transaksi nyata terpisah dari data uji (Ilustrasi).",
    },
    Demo: {
      label: "Demo",
      note: "Contoh sandbox latihan staf tanpa memengaruhi laporan asli (Ilustrasi).",
    },
  };

  var MODULES = [
    {
      id: "dashboard",
      group: "Operations",
      title: "Executive Dashboard",
      shortTitle: "Dashboard",
      tagline:
        "Ringkasan performa harian sekaligus Rencana Strategi Bisnis 2027-2028.",
      description:
        "Pusat kendali bagi Owner dan Manager untuk memantau pendapatan, antrean pesanan aktif, dan stok kritis. Modul ini juga memuat tab terintegrasi Sumber Data 2: Rencana Strategi Bisnis 2027-2028 (statis) agar angka operasional nyata selalu berdampingan dengan arah strategis tanpa tercampur.",
      capabilities: [
        "Ringkasan KPI real-time terpisah berdasarkan scope All, Live, atau Demo",
        "Panel terintegrasi Rencana Strategi Bisnis 2027-2028 sebagai Sumber Data 2",
        "Indikator cepat antrean KDS aktif dan bahan baku mendekati batas minimum",
        "Tautan navigasi instan ke POS, Order Management, dan Business Analytics",
      ],
      connectedTo: [
        "POS / Kasir",
        "Order Management",
        "Business Analytics",
        "Inventory Management",
      ],
      previewStats: [
        { label: "Omzet Harian (Ilustrasi)", value: "Rp 684.000", tone: "lemon" },
        { label: "Cup Terjual (Ilustrasi)", value: "48 cup", tone: "ice" },
        { label: "Sumber Data 2", value: "2027-2028", tone: "ink" },
      ],
      previewRows: [
        {
          title: "Sumber Data 1 · Live Operasional",
          meta: "Transaksi harian di SQLite lokal",
          badge: "Terpisah",
          status: "ok",
        },
        {
          title: "Sumber Data 2 · Rencana Strategi Bisnis 2027-2028",
          meta: "Target fase ekspansi statis (read-only)",
          badge: "Referensi",
          status: "info",
        },
        {
          title: "Peringatan Stok Minimum",
          meta: "Perasan Lemon & Fresh Milk perlu restock",
          badge: "Pantau",
          status: "warn",
        },
      ],
      trendBars: [
        { label: "Sen", pct: 52 },
        { label: "Sel", pct: 64 },
        { label: "Rab", pct: 58 },
        { label: "Kam", pct: 76 },
        { label: "Jum", pct: 92 },
        { label: "Sab", pct: 84 },
      ],
      strategyPillars: [
        { year: "2027", label: "Validasi Booth & SOP Kasir" },
        { year: "2028", label: "Skala Menu & Kemitraan Kampus" },
      ],
      accentBadge: "Sumber Data 1 + 2",
      icon: "dashboard",
      previewType: "dashboard",
    },
    {
      id: "pos",
      group: "Operations",
      title: "POS / Kasir",
      shortTitle: "POS Kasir",
      tagline:
        "Layar transaksi cepat dengan varian es/gula, loyalitas member, dan pembayaran QRIS/Tunai.",
      description:
        "Dirancang untuk kecepatan antrean di balik meja booth Lemon Bread. Kasir dapat memilih produk favorit, menyesuaikan level es dan manis, menautkan nomor member, lalu mengonfirmasi pembayaran sebelum pesanan otomatis diteruskan ke Kitchen Display System.",
      capabilities: [
        "Katalog menu visual dengan harga, kategori, dan ketersediaan real-time",
        "Kalkulasi total otomatis, dukungan diskon loyalitas, serta pilihan QRIS/Tunai",
        "Pembuatan nomor antrean instan dan pengiriman langsung ke layar dapur (KDS)",
        "Dukungan switch duty station fleksibel (Cashier / Kitchen / Both)",
      ],
      connectedTo: [
        "Order Management",
        "Kitchen Display System (KDS)",
        "Inventory Management",
        "Customer Relationship Management",
      ],
      previewStats: [
        { label: "Rata-rata Checkout (Ilustrasi)", value: "18 dtk", tone: "lemon" },
        { label: "Metode Bayar", value: "QRIS · Tunai", tone: "ice" },
        { label: "Tersambung", value: "Auto KDS", tone: "ink" },
      ],
      previewRows: [
        {
          title: "Honey Lemon Tea (Less Ice)",
          meta: "2 x Rp 12.000",
          badge: "Rp 24.000",
          status: "ok",
        },
        {
          title: "Lemon Sunrise (Normal)",
          meta: "1 x Rp 15.000",
          badge: "Rp 15.000",
          status: "ok",
        },
        {
          title: "Brown Sugar Latte",
          meta: "1 x Rp 16.000",
          badge: "Rp 16.000",
          status: "ok",
        },
      ],
      posProducts: [
        {
          name: "Brown Sugar Latte",
          price: "Rp 16.000",
          img: IMG_BASE + "produk-1.png",
          tag: "Best Seller",
        },
        {
          name: "Cloud Matcha",
          price: "Rp 17.000",
          img: IMG_BASE + "produk-2.png",
          tag: "Creamy",
        },
        {
          name: "Honey Lemon Tea",
          price: "Rp 12.000",
          img: IMG_BASE + "produk-3.png",
          tag: "Fresh",
        },
        {
          name: "Lemon Sunrise",
          price: "Rp 15.000",
          img: IMG_BASE + "produk-4.png",
          tag: "Signature",
        },
      ],
      accentBadge: "Transaksi Cepat",
      icon: "store",
      previewType: "pos",
    },
    {
      id: "orders",
      group: "Operations",
      title: "Order Management",
      shortTitle: "Orders",
      tagline:
        "Riwayat lengkap setiap pesanan, status pembayaran, dan jejak pemrosesan.",
      description:
        "Semua transaksi dari POS tercatat rapi dengan nomor order unik, tag scope Live atau Demo, metode bayar, dan progres pemenuhan. Memudahkan Manager memeriksa kembali detail pesanan maupun melakukan rekonsiliasi shift harian.",
      capabilities: [
        "Pencarian dan filter pesanan berdasarkan status, tanggal, serta scope Live/Demo",
        "Pelacakan status lifecycle dari Pending, Preparing, Ready hingga Completed",
        "Audit metode pembayaran (QRIS atau Tunai) dan operator kasir penanggung jawab",
        "Rincian item pesanan lengkap dengan catatan kustomisasi pelanggan",
      ],
      connectedTo: [
        "POS / Kasir",
        "Kitchen Display System (KDS)",
        "Customer Relationship Management",
        "Business Analytics",
      ],
      previewStats: [
        { label: "Order Hari Ini (Ilustrasi)", value: "48 order", tone: "lemon" },
        { label: "Status Selesai", value: "44 selesai", tone: "ice" },
        { label: "Scope Aktif", value: "Live / Demo", tone: "ink" },
      ],
      previewRows: [
        {
          title: "#LB-1048 · Nadia R.",
          meta: "2 cup · QRIS · 13:42",
          badge: "Preparing",
          status: "warn",
        },
        {
          title: "#LB-1047 · Bima K.",
          meta: "1 cup · Tunai · 13:38",
          badge: "Ready",
          status: "info",
        },
        {
          title: "#LB-1046 · Sari P.",
          meta: "3 cup · QRIS · 13:31",
          badge: "Completed",
          status: "ok",
        },
        {
          title: "#LB-1045 · Raka D.",
          meta: "1 cup · QRIS · 13:24",
          badge: "Completed",
          status: "ok",
        },
      ],
      accentBadge: "Audit Transaksi",
      icon: "orders",
      previewType: "list",
    },
    {
      id: "kitchen",
      group: "Operations",
      title: "Kitchen Display System (KDS)",
      shortTitle: "Kitchen",
      tagline:
        "Papan antrean dapur real-time untuk mengurangi salah racik saat jam sibuk.",
      description:
        "Begitu kasir mengonfirmasi pembayaran, tiket pesanan langsung tampil di layar KDS sesuai urutan waktu masuk. Tim barista/dapur cukup mengetuk status tiket dari Baru, Disiapkan, hingga Siap Ambil agar ritme booth tetap gesit.",
      capabilities: [
        "Kolom tiket visual jelas: Baru, Disiapkan, dan Siap Ambil",
        "Menampilkan catatan khusus (less sugar, extra ice) dengan kontras tinggi",
        "Penghitung durasi tunggu per pesanan untuk menjaga SLA racikan",
        "Terintegrasi dengan pemotongan bahan otomatis berbasis resep produk",
      ],
      connectedTo: [
        "POS / Kasir",
        "Order Management",
        "Product & Recipe Management",
        "Inventory Management",
      ],
      previewStats: [
        { label: "Antrean Aktif (Ilustrasi)", value: "4 tiket", tone: "lemon" },
        { label: "Waktu Racik (Ilustrasi)", value: "1m 45d", tone: "ice" },
        { label: "Station Mode", value: "Kitchen", tone: "ink" },
      ],
      kdsColumns: [
        {
          stage: "Baru",
          tone: "warn",
          tickets: [
            {
              code: "#LB-1048",
              timer: "0m 42d",
              items: ["2x Honey Lemon Tea", "Less Ice · Normal Sugar"],
            },
          ],
        },
        {
          stage: "Disiapkan",
          tone: "info",
          tickets: [
            {
              code: "#LB-1047",
              timer: "1m 35d",
              items: ["1x Lemon Sunrise", "1x Cloud Matcha"],
            },
          ],
        },
        {
          stage: "Siap Ambil",
          tone: "ok",
          tickets: [
            {
              code: "#LB-1046",
              timer: "Siap",
              items: ["1x Brown Sugar Latte"],
            },
          ],
        },
      ],
      accentBadge: "Real-Time Queue",
      icon: "chef",
      previewType: "kitchen",
    },
    {
      id: "products",
      group: "Back-Office",
      title: "Product & Recipe Management",
      shortTitle: "Products",
      tagline:
        "Atur harga jual, kategori menu, serta takaran bahan baku per cup (BOM).",
      description:
        "Setiap minuman Lemon Bread terhubung langsung ke daftar resep atau Bill of Materials. Dengan memetakan gram/ml bahan per cup secara presisi, sistem mampu menghitung estimasi HPP dan memotong stok secara konsisten di setiap transaksi.",
      capabilities: [
        "Katalog menu lengkap dengan harga jual, status aktif, dan kategori rasa",
        "Pemetaan resep (takaran lemon, teh, susu, gula, cup, dan sedotan per porsi)",
        "Estimasi margin kotor per produk berbasis harga bahan baku terkini",
        "Perubahan menu langsung sinkron ke layar POS / Kasir",
      ],
      connectedTo: [
        "POS / Kasir",
        "Inventory Management",
        "Kitchen Display System (KDS)",
        "Business Analytics",
      ],
      previewStats: [
        { label: "Menu Aktif (Ilustrasi)", value: "4 utama", tone: "lemon" },
        { label: "Resep Terpetakan", value: "100% BOM", tone: "ice" },
        { label: "Sinkronisasi", value: "Auto POS", tone: "ink" },
      ],
      previewRows: [
        {
          title: "Honey Lemon Tea",
          meta: "Lemon 30ml · Madu 15ml · Teh 120ml · Cup 16oz",
          badge: "Rp 12.000",
          status: "ok",
        },
        {
          title: "Lemon Sunrise",
          meta: "Lemon 25ml · Sirup 20ml · Soda 120ml · Cup 16oz",
          badge: "Rp 15.000",
          status: "ok",
        },
        {
          title: "Brown Sugar Latte",
          meta: "Espresso 30ml · Susu 140ml · Aren 25ml",
          badge: "Rp 16.000",
          status: "ok",
        },
        {
          title: "Cloud Matcha",
          meta: "Matcha 8g · Susu 130ml · Foam 30ml",
          badge: "Rp 17.000",
          status: "info",
        },
      ],
      accentBadge: "Resep & HPP",
      icon: "coffee",
      previewType: "list",
    },
    {
      id: "inventory",
      group: "Back-Office",
      title: "Inventory Management",
      shortTitle: "Inventory",
      tagline:
        "Pantau sisa stok bahan baku, log mutasi keluar-masuk, dan batas aman restock.",
      description:
        "Menghindari kejadian kehabisan lemon atau cup di tengah jam ramai. Setiap transaksi terkonfirmasi mengurangi stok bahan secara proporsional sesuai resep, sementara penyesuaian manual dan stok opname tercatat rapi di riwayat mutasi.",
      capabilities: [
        "Indikator visual level stok (Aman, Menipis, Kritis) terhadap batas minimum",
        "Pengurangan otomatis mengikuti resep saat pesanan diproses dari POS",
        "Riwayat lengkap pergerakan stok masuk, pemakaian, dan penyesuaian opname",
        "Terhubung ke modul Purchasing saat bahan baku perlu dipesan ulang",
      ],
      connectedTo: [
        "Product & Recipe Management",
        "Purchasing Management",
        "Kitchen Display System (KDS)",
        "AI Business Assistant",
      ],
      previewStats: [
        { label: "Total SKU Bahan (Ilustrasi)", value: "18 item", tone: "lemon" },
        { label: "Perlu Restock", value: "2 bahan", tone: "warn" },
        { label: "Pemotongan", value: "By Recipe", tone: "ink" },
      ],
      inventoryBars: [
        { name: "Cup 16oz", level: "420 / 500 pcs", pct: 84, status: "ok" },
        { name: "Daun Teh Hitam", level: "680 / 1.000 g", pct: 68, status: "ok" },
        { name: "Perasan Lemon Segar", level: "900 / 2.500 ml", pct: 36, status: "warn" },
        { name: "Susu Fresh Milk", level: "1.2 / 6.0 L", pct: 20, status: "danger" },
      ],
      accentBadge: "Stok Otomatis",
      icon: "package",
      previewType: "inventory",
    },
    {
      id: "purchasing",
      group: "Back-Office",
      title: "Purchasing Management",
      shortTitle: "Purchasing",
      tagline:
        "Kelola supplier bahan baku, Purchase Order (PO), dan penerimaan barang.",
      description:
        "Merapikan siklus belanja operasional dari pencatatan supplier hingga status penerimaan barang. Ketika barang diterima sesuai Purchase Order, stok pada Inventory Management dapat diperbarui dengan jejak biaya yang jelas.",
      capabilities: [
        "Direktori supplier bahan minuman, buah segar, dan kemasan takeaway",
        "Pencatatan Purchase Order (Draft, Dipesan, Diterima) beserta estimasi biaya",
        "Penambahan stok otomatis ke Inventory saat barang dinyatakan diterima",
        "Riwayat belanja historis untuk membandingkan kestabilan harga bahan",
      ],
      connectedTo: [
        "Inventory Management",
        "Business Analytics",
        "Executive Dashboard",
      ],
      previewStats: [
        { label: "PO Aktif (Ilustrasi)", value: "2 PO", tone: "lemon" },
        { label: "Supplier Terdaftar", value: "5 mitra", tone: "ice" },
        { label: "Status Terima", value: "Auto Stok", tone: "ink" },
      ],
      previewRows: [
        {
          title: "PO-2027-014 · Kebun Citrus Segar",
          meta: "Lemon 5 kg · Estimasi tiba besok",
          badge: "Dipesan",
          status: "info",
        },
        {
          title: "PO-2027-013 · Mitra Cup Bandung",
          meta: "Cup 16oz 500 pcs · Lunas",
          badge: "Diterima",
          status: "ok",
        },
        {
          title: "PO-2027-012 · Susu Segar Jaya",
          meta: "Fresh Milk 6 L · Menunggu approval",
          badge: "Draft",
          status: "warn",
        },
      ],
      accentBadge: "PO & Supplier",
      icon: "truck",
      previewType: "list",
    },
    {
      id: "customers",
      group: "Back-Office",
      title: "Customer Relationship Management",
      shortTitle: "Customers",
      tagline:
        "Database pelanggan, poin loyalitas, dan pengenalan repeat buyer.",
      description:
        "Membangun kedekatan dengan pelanggan Lemon Bread di luar sekadar transaksi satu kali. Kasir dapat menautkan pembelian ke profil member agar sistem mencatat frekuensi kunjungan, menu favorit, dan progres poin loyalitas.",
      capabilities: [
        "Profil pelanggan dengan jumlah kunjungan, total belanja, dan poin aktif",
        "Identifikasi pelanggan setia (repeat buyer) dan preferensi minuman favorit",
        "Terintegrasi langsung ke layar POS untuk mempercepat pencatatan member",
        "Segmen data siap mendukung program promo dan kartu stempel digital",
      ],
      connectedTo: [
        "POS / Kasir",
        "Order Management",
        "Business Analytics",
        "AI Business Assistant",
      ],
      previewStats: [
        { label: "Member Aktif (Ilustrasi)", value: "64 orang", tone: "lemon" },
        { label: "Repeat Order", value: "38%", tone: "ice" },
        { label: "Loyalitas", value: "Poin Cup", tone: "ink" },
      ],
      previewRows: [
        {
          title: "Aulia Putri",
          meta: "9 kunjungan · Favorit: Honey Lemon Tea",
          badge: "90 pts",
          status: "ok",
        },
        {
          title: "Dimas Pratama",
          meta: "6 kunjungan · Favorit: Brown Sugar Latte",
          badge: "60 pts",
          status: "info",
        },
        {
          title: "Rani Wijaya",
          meta: "4 kunjungan · Favorit: Lemon Sunrise",
          badge: "40 pts",
          status: "info",
        },
        {
          title: "Fajar Hidayat",
          meta: "2 kunjungan · Member baru",
          badge: "20 pts",
          status: "warn",
        },
      ],
      accentBadge: "Loyalty & Member",
      icon: "users",
      previewType: "list",
    },
    {
      id: "employees",
      group: "Back-Office",
      title: "Employee & Shift Management",
      shortTitle: "Employees",
      tagline:
        "Pengaturan akun tim, peran RBAC, jadwal shift, dan tugas station.",
      description:
        "Mengatur siapa saja yang bertugas di booth dan akses modul apa yang mereka miliki. Mendukung pembagian shift yang fleksibel sehingga staf kecil sekalipun dapat berpindah peran antara Cashier, Kitchen, atau Both sesuai kondisi keramaian.",
      capabilities: [
        "Manajemen peran berbasis hak akses (Owner, Manager, Staff)",
        "Penjadwalan shift pagi/siang/sore dengan pencatatan status kehadiran",
        "Dukungan duty station fleksibel (Cashier / Kitchen / Both) untuk tim ramping",
        "Pemisahan akun yang menjaga keamanan perubahan harga, resep, dan PO",
      ],
      connectedTo: [
        "POS / Kasir",
        "Kitchen Display System (KDS)",
        "Executive Dashboard",
      ],
      previewStats: [
        { label: "Tim Terdaftar (Ilustrasi)", value: "4 orang", tone: "lemon" },
        { label: "Shift Aktif", value: "Siang", tone: "ice" },
        { label: "RBAC", value: "3 level", tone: "ink" },
      ],
      previewRows: [
        {
          title: "Jona · Owner",
          meta: "Station: Both · Akses penuh & strategi",
          badge: "Aktif",
          status: "ok",
        },
        {
          title: "Nisa · Manager",
          meta: "Station: Both · Stok, PO & laporan",
          badge: "Aktif",
          status: "ok",
        },
        {
          title: "Tama · Staff",
          meta: "Station: Cashier · Shift 10:00-15:00",
          badge: "Bertugas",
          status: "info",
        },
        {
          title: "Lia · Staff",
          meta: "Station: Kitchen · Shift 13:00-18:00",
          badge: "Terjadwal",
          status: "warn",
        },
      ],
      accentBadge: "Shift & RBAC",
      icon: "usercog",
      previewType: "list",
    },
    {
      id: "analytics",
      group: "Intelligence",
      title: "Business Analytics",
      shortTitle: "Analytics",
      tagline:
        "Visualisasi produk terlaris, jam puncak penjualan, dan komposisi pembayaran.",
      description:
        "Mengubah catatan transaksi harian menjadi wawasan yang mudah dibaca. Owner dapat membandingkan performa tiap rasa minuman, mengenali jam paling sibuk di booth, dan memisahkan analisis data Live dari simulasi Demo.",
      capabilities: [
        "Peringkat kontribusi penjualan dan margin per menu minuman",
        "Peta jam sibuk (peak hours) untuk membantu penjadwalan staf dan stok",
        "Perbandingan metode pembayaran (QRIS vs Tunai) dan filter scope data",
        "Dasar pengambilan keputusan berbasis fakta operasional SQLite",
      ],
      connectedTo: [
        "Executive Dashboard",
        "Order Management",
        "Product & Recipe Management",
        "AI Business Assistant",
      ],
      previewStats: [
        { label: "Menu Terlaris (Ilustrasi)", value: "Lemon Tea", tone: "lemon" },
        { label: "Jam Puncak (Ilustrasi)", value: "12:00-14:00", tone: "ice" },
        { label: "Rasio QRIS (Ilustrasi)", value: "68%", tone: "ink" },
      ],
      analyticsBars: [
        { label: "Honey Lemon Tea", value: "34%", pct: 88, tone: "lemon" },
        { label: "Brown Sugar Latte", value: "26%", pct: 68, tone: "bread" },
        { label: "Lemon Sunrise", value: "22%", pct: 58, tone: "ice" },
        { label: "Cloud Matcha", value: "18%", pct: 46, tone: "ink" },
      ],
      accentBadge: "Insight Data",
      icon: "chart",
      previewType: "analytics",
    },
    {
      id: "ai",
      group: "Intelligence",
      title: "AI Business Assistant",
      shortTitle: "AI Guide",
      tagline:
        "Asisten operasional read-only yang menjawab pertanyaan berdasarkan data CRM aktual.",
      description:
        "Dapat dibuka dari halaman AI Assistant maupun tombol melayang di dalam CRM. Asisten ini dirancang strictly read-only: hanya membaca fakta terstruktur dari scope Live/Demo serta referensi strategi 2027-2028 tanpa pernah mengubah atau menghapus catatan transaksi.",
      capabilities: [
        "Strictly read-only: tidak pernah memodifikasi order, stok, maupun harga",
        "Jawaban tergrounding pada konteks scope aktif (All / Live / Demo)",
        "Merangkum stok kritis, produk unggulan, dan perbandingan strategi 2027-2028",
        "Membantu staf baru memahami alur POS, KDS, dan pemotongan resep",
      ],
      connectedTo: [
        "Executive Dashboard",
        "Inventory Management",
        "Business Analytics",
        "Customer Relationship Management",
      ],
      previewStats: [
        { label: "Mode Akses", value: "Read-Only", tone: "lemon" },
        { label: "Grounding", value: "Live / Demo", tone: "ice" },
        { label: "Keamanan", value: "No Mutate", tone: "ink" },
      ],
      chatMessages: [
        {
          role: "user",
          text: "Bahan apa yang perlu dipesan ulang sebelum jam ramai besok?",
        },
        {
          role: "assistant",
          text: "Berdasarkan ilustrasi scope Live, ada 2 item di bawah batas aman: Susu Fresh Milk (sisa 1,2 L dari min 2,0 L) dan Perasan Lemon Segar (900 ml dari min 1.000 ml). Pertimbangkan membuat draft PO di modul Purchasing.",
          note: "Mode Read-Only · Jawaban hanya membaca data CRM, tidak membuat perubahan (No-Mutate).",
        },
      ],
      accentBadge: "Strictly Read-Only",
      icon: "bot",
      previewType: "ai",
    },
  ];

  var ICON_PATHS = {
    dashboard:
      '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
    store:
      '<path d="M4 7h16l-1.5 11.5a2 2 0 0 1-2 1.5h-9a2 2 0 0 1-2-1.5L4 7z"/><path d="M3 7l1.8-3.5A1 1 0 0 1 5.7 3h12.6a1 1 0 0 1 .9.5L21 7"/><path d="M9 11v2a3 3 0 0 0 6 0v-2"/>',
    orders:
      '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5h6a1 1 0 0 1 0 2H9a1 1 0 0 1 0-2z"/><path d="M9 11h6M9 15h4"/>',
    chef:
      '<path d="M6 13.8V10a4 4 0 0 1 4-4 3.5 3.5 0 0 1 4 0 4 4 0 0 1 4 4v3.8"/><path d="M6 13.8h12v4.2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-4.2z"/><path d="M9 16h6"/>',
    coffee:
      '<path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/><path d="M6 2v3M10 2v3M14 2v3"/>',
    package:
      '<path d="M12 2l8 4.5v11L12 22l-8-4.5v-11L12 2z"/><path d="M12 22V11.5M20 6.5l-8 5-8-5M8 4.2l8 4.6"/>',
    truck:
      '<rect x="2" y="6" width="13" height="11" rx="1.5"/><path d="M15 9h4l3 4v4h-7V9z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
    users:
      '<path d="M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20"/><circle cx="9" cy="7.5" r="3.5"/><path d="M22 20v-1.5a4 4 0 0 0-3-3.8"/><path d="M16.5 4.2a3.5 3.5 0 0 1 0 6.6"/>',
    usercog:
      '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="18.5" cy="13.5" r="2.5"/><path d="M18.5 9.5V11M18.5 16v1.5M14.5 13.5H16M21 13.5h1.5"/>',
    chart:
      '<path d="M4 20h16"/><rect x="6" y="12" width="3" height="6" rx="1"/><rect x="11" y="7" width="3" height="11" rx="1"/><rect x="16" y="10" width="3" height="8" rx="1"/>',
    bot:
      '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M8 4h8"/><circle cx="9.5" cy="14" r="1.2"/><circle cx="14.5" cy="14" r="1.2"/>',
    database:
      '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/><path d="M4 11.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    layers:
      '<path d="M12 3l9 4.8-9 4.8-9-4.8L12 3z"/><path d="M3 12.2l9 4.8 9-4.8"/><path d="M3 16.6l9 4.8 9-4.8"/>',
    shield:
      '<path d="M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6L12 3z"/><path d="M9 12.2l2 2 4-4.2"/>',
    bag:
      '<path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    receipt:
      '<path d="M6 3h12v18l-2-1.5L14 21l-2-1.5L10 21l-2-1.5L6 21V3z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    check:
      '<circle cx="12" cy="12" r="9"/><path d="M8.5 12.3l2.3 2.3 4.7-4.8"/>',
    info:
      '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    lock:
      '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    clock:
      '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    alert:
      '<path d="M10.3 3.9L2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    gamepad:
      '<rect x="2.5" y="7" width="19" height="10" rx="4.5"/><path d="M7 12h4M9 10v4"/><circle cx="15.5" cy="11" r=".9"/><circle cx="17.8" cy="13" r=".9"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowDown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  };

  function icon(name, className) {
    var path = ICON_PATHS[name] || ICON_PATHS.dashboard;
    return (
      '<svg class="lb-crm-ico ' +
      (className || "") +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      path +
      "</svg>"
    );
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = [
      ".lb-crm-root {",
      "  container-type: inline-size;",
      "  container-name: lb-crm;",
      "  display: grid;",
      "  gap: 1.15rem;",
      "  width: 100%;",
      "  min-width: 0;",
      "  font-family: var(--font-body, 'Nunito', sans-serif);",
      "  color: var(--ink, #4A2C1D);",
      "}",
      ".lb-crm-root *, .lb-crm-root *::before, .lb-crm-root *::after {",
      "  box-sizing: border-box;",
      "}",
      ".lb-crm-root button { font-family: inherit; cursor: pointer; }",
      ".lb-crm-root button:focus-visible, .lb-crm-root a:focus-visible {",
      "  outline: 3px solid var(--ice-blue, #7FCBEE);",
      "  outline-offset: 2px;",
      "}",
      ".lb-crm-ico { width: 1.05rem; height: 1.05rem; flex: 0 0 auto; display: block; }",
      ".lb-crm-ico--sm { width: 0.9rem; height: 0.9rem; }",
      ".lb-crm-ico--lg { width: 1.2rem; height: 1.2rem; }",

      /* Badge row */
      ".lb-crm-tags { display: flex; flex-wrap: wrap; gap: 0.45rem; align-items: center; }",
      ".lb-crm-tag {",
      "  display: inline-flex; align-items: center; gap: 0.35rem;",
      "  padding: 0.3rem 0.72rem; border-radius: 999px;",
      "  font-size: 0.75rem; font-weight: 800; line-height: 1.25;",
      "  border: 1.5px solid var(--cream-line, #EFE0B9);",
      "  background: var(--white, #FFFFFF); color: var(--ink, #4A2C1D);",
      "}",
      ".lb-crm-tag--ink { background: var(--ink, #4A2C1D); border-color: var(--ink, #4A2C1D); color: var(--lemon, #FEDA50); }",
      ".lb-crm-tag--lemon { background: var(--lemon-soft, #FFF1B8); border-color: var(--lemon-deep, #D9AD1C); color: var(--ink, #4A2C1D); }",
      ".lb-crm-tag--ice { background: var(--ice-soft, #E3F4FC); border-color: #5DAAD4; color: #144966; }",

      /* Semantic status pills */
      ".lb-crm-badge {",
      "  display: inline-flex; align-items: center; gap: 0.28rem;",
      "  padding: 0.2rem 0.56rem; border-radius: 999px;",
      "  font-size: 0.68rem; font-weight: 800; line-height: 1.2; white-space: nowrap;",
      "  border: 1.5px solid transparent;",
      "}",
      ".lb-crm-badge--ok { background: #E6F6EC; border-color: #56B47F; color: #165432; }",
      ".lb-crm-badge--info { background: var(--ice-soft, #E3F4FC); border-color: #5DAAD4; color: #144966; }",
      ".lb-crm-badge--warn { background: #FFF4DC; border-color: #D99B1E; color: #6B4208; }",
      ".lb-crm-badge--danger { background: #FDECEC; border-color: #DF6B6B; color: #7F1D1D; }",

      /* Separation Callout (3 columns) */
      ".lb-crm-sep {",
      "  background: var(--cream-soft, #FAF1DB);",
      "  border: 2px solid var(--cream-line, #EFE0B9);",
      "  border-radius: 18px;",
      "  padding: 0.95rem;",
      "}",
      ".lb-crm-sep-head {",
      "  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;",
      "  gap: 0.45rem 0.8rem; margin-bottom: 0.72rem;",
      "}",
      ".lb-crm-sep-title {",
      "  font-family: var(--font-display, 'Fredoka', sans-serif);",
      "  font-size: 0.96rem; font-weight: 700; color: var(--ink, #4A2C1D); margin: 0;",
      "}",
      ".lb-crm-sep-sub {",
      "  font-size: 0.74rem; font-weight: 700; color: var(--ink-mute, #6E5142); margin: 0;",
      "}",
      ".lb-crm-sep-grid {",
      "  display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.65rem;",
      "}",
      ".lb-crm-sep-card {",
      "  background: var(--white, #FFFFFF);",
      "  border: 1.5px solid var(--cream-line, #EFE0B9);",
      "  border-radius: 14px; padding: 0.78rem 0.85rem;",
      "  display: flex; flex-direction: column; gap: 0.32rem; min-width: 0;",
      "}",
      ".lb-crm-sep-card--active {",
      "  border-color: var(--ink, #4A2C1D);",
      "  background: #FFFDF6;",
      "}",
      ".lb-crm-sep-top {",
      "  display: flex; align-items: center; justify-content: space-between; gap: 0.45rem; flex-wrap: wrap;",
      "}",
      ".lb-crm-sep-eyebrow {",
      "  font-size: 0.66rem; font-weight: 800; text-transform: uppercase;",
      "  letter-spacing: 0.06em; color: var(--bread, #7B472C);",
      "}",
      ".lb-crm-sep-card h4 {",
      "  font-family: var(--font-display, 'Fredoka', sans-serif);",
      "  font-size: 0.92rem; font-weight: 700; color: var(--ink, #4A2C1D); margin: 0;",
      "  display: flex; align-items: center; gap: 0.4rem;",
      "}",
      ".lb-crm-sep-card p {",
      "  font-size: 0.78rem; font-weight: 600; color: var(--ink-mute, #6E5142);",
      "  line-height: 1.48; margin: 0;",
      "}",

      /* 3 Architectural highlights */
      ".lb-crm-highlights {",
      "  display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.65rem;",
      "}",
      ".lb-crm-hl-card {",
      "  background: var(--white, #FFFFFF);",
      "  border: 1.5px solid var(--cream-line, #EFE0B9);",
      "  border-radius: 16px; padding: 0.85rem;",
      "  display: flex; align-items: flex-start; gap: 0.7rem; min-width: 0;",
      "  box-shadow: 0 4px 14px rgba(74, 44, 29, 0.05);",
      "}",
      ".lb-crm-hl-icon {",
      "  width: 2.35rem; height: 2.35rem; border-radius: 12px;",
      "  background: var(--lemon-soft, #FFF1B8); border: 1.5px solid var(--lemon-deep, #D9AD1C);",
      "  color: var(--ink, #4A2C1D); display: grid; place-items: center; flex: 0 0 auto;",
      "}",
      ".lb-crm-hl-card h4 {",
      "  font-family: var(--font-display, 'Fredoka', sans-serif);",
      "  font-size: 0.88rem; font-weight: 700; color: var(--ink, #4A2C1D);",
      "  line-height: 1.25; margin: 0 0 0.2rem;",
      "}",
      ".lb-crm-hl-card p {",
      "  font-size: 0.77rem; font-weight: 600; color: var(--ink-mute, #6E5142);",
      "  line-height: 1.45; margin: 0;",
      "}",

      /* Interactive 6-step workflow */
      ".lb-crm-flow {",
      "  background: var(--white, #FFFFFF);",
      "  border: 2px solid var(--cream-line, #EFE0B9);",
      "  border-radius: 18px; padding: 0.95rem;",
      "  box-shadow: 0 6px 20px rgba(74, 44, 29, 0.06);",
      "}",
      ".lb-crm-flow-head {",
      "  display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between;",
      "  gap: 0.45rem 0.9rem; margin-bottom: 0.8rem;",
      "}",
      ".lb-crm-kicker {",
      "  font-size: 0.68rem; font-weight: 800; text-transform: uppercase;",
      "  letter-spacing: 0.07em; color: var(--bread, #7B472C); margin: 0 0 0.12rem;",
      "}",
      ".lb-crm-flow-head h3 {",
      "  font-family: var(--font-display, 'Fredoka', sans-serif);",
      "  font-size: 1.05rem; font-weight: 700; color: var(--ink, #4A2C1D); margin: 0;",
      "}",
      ".lb-crm-flow-hint {",
      "  font-size: 0.72rem; font-weight: 800; color: var(--ink-mute, #6E5142);",
      "  background: var(--cream, #FEF7E8); border: 1.5px solid var(--cream-line, #EFE0B9);",
      "  padding: 0.24rem 0.65rem; border-radius: 999px;",
      "}",
      ".lb-crm-flow-grid {",
      "  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.55rem;",
      "}",
      ".lb-crm-step-wrap { position: relative; display: flex; min-width: 0; }",
      ".lb-crm-step-btn {",
      "  width: 100%; min-height: 44px; text-align: left;",
      "  background: var(--cream, #FEF7E8);",
      "  border: 2px solid var(--cream-line, #EFE0B9);",
      "  border-radius: 14px; padding: 0.65rem 0.68rem;",
      "  display: flex; flex-direction: column; justify-content: space-between; gap: 0.42rem;",
      "  transition: background-color 0.16s ease, border-color 0.16s ease, transform 0.16s ease;",
      "}",
      ".lb-crm-step-btn:hover {",
      "  background: var(--white, #FFFFFF); border-color: var(--lemon-deep, #D9AD1C);",
      "}",
      ".lb-crm-step-btn.is-active {",
      "  background: var(--lemon-soft, #FFF1B8); border-color: var(--ink, #4A2C1D);",
      "  box-shadow: 0 4px 12px rgba(74, 44, 29, 0.1);",
      "}",
      ".lb-crm-step-top {",
      "  display: flex; align-items: center; justify-content: space-between; gap: 0.35rem;",
      "}",
      ".lb-crm-step-num {",
      "  width: 1.45rem; height: 1.45rem; border-radius: 999px;",
      "  background: var(--ink, #4A2C1D); color: var(--lemon, #FEDA50);",
      "  font-family: var(--font-display, 'Fredoka', sans-serif);",
      "  font-size: 0.74rem; font-weight: 700; display: grid; place-items: center; flex: 0 0 auto;",
      "}",
      ".lb-crm-step-ico { color: var(--bread, #7B472C); }",
      ".lb-crm-step-title {",
      "  font-family: var(--font-display, 'Fredoka', sans-serif);",
      "  font-size: 0.78rem; font-weight: 700; color: var(--ink, #4A2C1D);",
      "  line-height: 1.25; margin: 0;",
      "}",
      ".lb-crm-step-desc {",
      "  font-size: 0.69rem; font-weight: 600; color: var(--ink-mute, #6E5142);",
      "  line-height: 1.35; margin: 0.12rem 0 0;",
      "}",
      ".lb-crm-step-arrow { display: none; }",

      /* Filter Tabs */
      ".lb-crm-filters {",
      "  display: flex; flex-wrap: wrap; gap: 0.45rem; align-items: center;",
      "}",
      ".lb-crm-filter-btn {",
      "  min-height: 44px; padding: 0.45rem 0.9rem; border-radius: 999px;",
      "  border: 2px solid var(--cream-line, #EFE0B9);",
      "  background: var(--white, #FFFFFF); color: var(--ink, #4A2C1D);",
      "  font-family: var(--font-display, 'Fredoka', sans-serif);",
      "  font-size: 0.8rem; font-weight: 600;",
      "  transition: background-color 0.16s ease, border-color 0.16s ease, color 0.16s ease;",
      "}",
      ".lb-crm-filter-btn:hover { background: var(--lemon-soft, #FFF1B8); border-color: var(--lemon-deep, #D9AD1C); }",
      ".lb-crm-filter-btn.is-active {",
      "  background: var(--ink, #4A2C1D); border-color: var(--ink, #4A2C1D); color: var(--lemon, #FEDA50);",
      "}",

      /* Explorer Split Layout */
      ".lb-crm-explorer {",
      "  display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.95rem; align-items: start;",
      "}",
      ".lb-crm-sidebar {",
      "  min-width: 0; background: var(--white, #FFFFFF);",
      "  border: 2px solid var(--cream-line, #EFE0B9);",
      "  border-radius: 18px; padding: 0.72rem;",
      "  box-shadow: 0 6px 18px rgba(74, 44, 29, 0.06);",
      "}",
      ".lb-crm-sidebar-label {",
      "  font-size: 0.68rem; font-weight: 800; text-transform: uppercase;",
      "  letter-spacing: 0.07em; color: var(--ink-mute, #6E5142);",
      "  margin: 0 0 0.5rem 0.25rem;",
      "}",
      ".lb-crm-mod-list {",
      "  display: flex; flex-wrap: nowrap; gap: 0.45rem;",
      "  overflow-x: auto; padding-bottom: 0.25rem;",
      "  scrollbar-width: thin;",
      "}",
      ".lb-crm-mod-group { display: flex; flex-direction: row; gap: 0.45rem; flex: 0 0 auto; }",
      ".lb-crm-group-head { display: none; }",
      ".lb-crm-mod-btn {",
      "  min-height: 44px; flex: 0 0 auto; white-space: nowrap;",
      "  padding: 0.5rem 0.78rem; border-radius: 13px;",
      "  border: 2px solid var(--cream-line, #EFE0B9);",
      "  background: var(--cream, #FEF7E8); color: var(--ink, #4A2C1D);",
      "  display: flex; align-items: center; gap: 0.5rem; text-align: left;",
      "  transition: background-color 0.16s ease, border-color 0.16s ease, color 0.16s ease;",
      "}",
      ".lb-crm-mod-btn:hover { background: var(--lemon-soft, #FFF1B8); border-color: var(--lemon-deep, #D9AD1C); }",
      ".lb-crm-mod-btn.is-active {",
      "  background: var(--ink, #4A2C1D); border-color: var(--ink, #4A2C1D); color: var(--lemon, #FEDA50);",
      "}",
      ".lb-crm-mod-ico {",
      "  width: 1.85rem; height: 1.85rem; border-radius: 10px;",
      "  background: var(--white, #FFFFFF); border: 1.5px solid var(--cream-line, #EFE0B9);",
      "  color: var(--bread, #7B472C); display: grid; place-items: center; flex: 0 0 auto;",
      "}",
      ".lb-crm-mod-btn.is-active .lb-crm-mod-ico {",
      "  background: var(--lemon, #FEDA50); border-color: var(--lemon, #FEDA50); color: var(--ink, #4A2C1D);",
      "}",
      ".lb-crm-mod-text { display: flex; flex-direction: column; min-width: 0; }",
      ".lb-crm-mod-full { display: none; font-size: 0.78rem; font-weight: 800; line-height: 1.2; }",
      ".lb-crm-mod-short { font-size: 0.78rem; font-weight: 800; line-height: 1.2; }",
      ".lb-crm-mod-accent {",
      "  display: none; font-size: 0.66rem; font-weight: 700;",
      "  color: var(--ink-mute, #6E5142); margin-top: 0.1rem;",
      "}",
      ".lb-crm-mod-btn.is-active .lb-crm-mod-accent { color: #EFE4D4; }",

      /* Preview Window Frame */
      ".lb-crm-window {",
      "  min-width: 0; background: var(--white, #FFFFFF);",
      "  border: 2px solid var(--ink, #4A2C1D); border-radius: 20px;",
      "  overflow: hidden; box-shadow: 0 12px 30px rgba(74, 44, 29, 0.12);",
      "}",
      ".lb-crm-win-bar {",
      "  background: var(--ink, #4A2C1D); color: var(--cream, #FEF7E8);",
      "  padding: 0.68rem 0.9rem;",
      "  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem;",
      "}",
      ".lb-crm-win-left { display: flex; align-items: center; gap: 0.6rem; min-width: 0; }",
      ".lb-crm-dots { display: inline-flex; gap: 0.3rem; flex: 0 0 auto; }",
      ".lb-crm-dots span { width: 0.6rem; height: 0.6rem; border-radius: 999px; display: block; }",
      ".lb-crm-dot-r { background: #F07167; }",
      ".lb-crm-dot-y { background: var(--lemon, #FEDA50); }",
      ".lb-crm-dot-g { background: #59C387; }",
      ".lb-crm-win-title {",
      "  font-family: var(--font-display, 'Fredoka', sans-serif);",
      "  font-size: 0.8rem; font-weight: 700; color: var(--lemon, #FEDA50);",
      "  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;",
      "}",
      ".lb-crm-win-right { display: flex; flex-wrap: wrap; align-items: center; gap: 0.45rem; }",
      ".lb-crm-scope {",
      "  display: inline-flex; align-items: center; gap: 0.18rem;",
      "  padding: 0.16rem; border-radius: 10px;",
      "  background: rgba(254, 247, 232, 0.12); border: 1px solid rgba(254, 247, 232, 0.24);",
      "}",
      ".lb-crm-scope-btn {",
      "  min-height: 28px; padding: 0.18rem 0.5rem; border: 0; border-radius: 7px;",
      "  background: transparent; color: #F5EADA; font-size: 0.68rem; font-weight: 800;",
      "  transition: background-color 0.15s ease, color 0.15s ease;",
      "}",
      ".lb-crm-scope-btn:hover { background: rgba(254, 247, 232, 0.16); }",
      ".lb-crm-scope-btn.is-active { background: var(--lemon, #FEDA50); color: var(--ink, #4A2C1D); }",
      ".lb-crm-arch-pill {",
      "  display: inline-flex; align-items: center; gap: 0.3rem;",
      "  padding: 0.24rem 0.62rem; border-radius: 999px;",
      "  background: var(--lemon-soft, #FFF1B8); color: var(--ink, #4A2C1D);",
      "  font-size: 0.66rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.04em;",
      "}",

      /* Preview Body */
      ".lb-crm-panel {",
      "  padding: 1rem; display: grid; gap: 0.9rem;",
      "  animation: lbCrmIn 0.22s ease;",
      "}",
      "@keyframes lbCrmIn {",
      "  from { opacity: 0; transform: translateY(6px); }",
      "  to { opacity: 1; transform: translateY(0); }",
      "}",
      ".lb-crm-mod-head { display: flex; align-items: flex-start; gap: 0.72rem; min-width: 0; }",
      ".lb-crm-head-ico {",
      "  width: 2.65rem; height: 2.65rem; border-radius: 14px;",
      "  background: var(--lemon, #FEDA50); border: 2px solid var(--ink, #4A2C1D);",
      "  color: var(--ink, #4A2C1D); display: grid; place-items: center; flex: 0 0 auto;",
      "}",
      ".lb-crm-head-meta { min-width: 0; flex: 1; }",
      ".lb-crm-head-badges { display: flex; flex-wrap: wrap; align-items: center; gap: 0.38rem; margin-bottom: 0.2rem; }",
      ".lb-crm-group-label {",
      "  font-size: 0.66rem; font-weight: 800; text-transform: uppercase;",
      "  letter-spacing: 0.06em; color: var(--bread, #7B472C);",
      "}",
      ".lb-crm-accent-chip {",
      "  font-size: 0.66rem; font-weight: 800; padding: 0.14rem 0.5rem;",
      "  border-radius: 999px; background: var(--cream, #FEF7E8);",
      "  border: 1.5px solid var(--cream-line, #EFE0B9); color: var(--ink, #4A2C1D);",
      "}",
      ".lb-crm-head-meta h3 {",
      "  font-family: var(--font-display, 'Fredoka', sans-serif);",
      "  font-size: clamp(1.12rem, 2vw, 1.38rem); font-weight: 700;",
      "  color: var(--ink, #4A2C1D); line-height: 1.2; margin: 0;",
      "}",
      ".lb-crm-tagline {",
      "  font-size: 0.82rem; font-weight: 700; color: var(--bread, #7B472C); margin: 0.18rem 0 0;",
      "}",
      ".lb-crm-desc {",
      "  font-size: 0.86rem; font-weight: 600; color: var(--ink-mute, #6E5142);",
      "  line-height: 1.55; margin: 0;",
      "}",
      ".lb-crm-scope-note {",
      "  display: flex; align-items: center; gap: 0.38rem;",
      "  font-size: 0.72rem; font-weight: 700; color: #144966;",
      "  background: var(--ice-soft, #E3F4FC); border: 1px solid #93C9E8;",
      "  border-radius: 10px; padding: 0.38rem 0.62rem;",
      "}",

      /* KPI Stats */
      ".lb-crm-stats {",
      "  display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.55rem;",
      "}",
      ".lb-crm-stat {",
      "  border-radius: 13px; border: 1.5px solid transparent;",
      "  padding: 0.62rem 0.78rem; min-width: 0;",
      "}",
      ".lb-crm-stat--lemon { background: var(--lemon-soft, #FFF1B8); border-color: var(--lemon-deep, #D9AD1C); color: var(--ink, #4A2C1D); }",
      ".lb-crm-stat--ice { background: var(--ice-soft, #E3F4FC); border-color: #6DB7DF; color: var(--ink, #4A2C1D); }",
      ".lb-crm-stat--ink { background: var(--ink, #4A2C1D); border-color: var(--ink, #4A2C1D); color: var(--lemon, #FEDA50); }",
      ".lb-crm-stat--warn { background: #FFF4DC; border-color: #D99B1E; color: #6B4208; }",
      ".lb-crm-stat-label {",
      "  font-size: 0.64rem; font-weight: 800; text-transform: uppercase;",
      "  letter-spacing: 0.04em; opacity: 0.9; margin: 0;",
      "}",
      ".lb-crm-stat-val {",
      "  font-family: var(--font-display, 'Fredoka', sans-serif);",
      "  font-size: 1.06rem; font-weight: 700; line-height: 1.25; margin: 0.14rem 0 0;",
      "}",

      /* Tailored Mockups */
      ".lb-crm-mock-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.65rem; }",
      ".lb-crm-mock-box {",
      "  background: var(--cream, #FEF7E8); border: 1.5px solid var(--cream-line, #EFE0B9);",
      "  border-radius: 15px; padding: 0.8rem; min-width: 0;",
      "}",
      ".lb-crm-mock-dark {",
      "  background: var(--ink, #4A2C1D); color: var(--cream, #FEF7E8);",
      "  border-radius: 15px; padding: 0.82rem; min-width: 0;",
      "  display: flex; flex-direction: column; justify-content: space-between; gap: 0.65rem;",
      "}",
      ".lb-crm-mock-head {",
      "  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;",
      "  gap: 0.38rem; margin-bottom: 0.6rem;",
      "}",
      ".lb-crm-mock-title {",
      "  font-size: 0.78rem; font-weight: 800; color: var(--ink, #4A2C1D); margin: 0;",
      "  display: inline-flex; align-items: center; gap: 0.35rem;",
      "}",
      ".lb-crm-mini-pill {",
      "  font-size: 0.62rem; font-weight: 800; text-transform: uppercase;",
      "  letter-spacing: 0.04em; padding: 0.16rem 0.5rem; border-radius: 999px;",
      "  background: var(--white, #FFFFFF); border: 1px solid var(--cream-line, #EFE0B9);",
      "  color: var(--ink-mute, #6E5142);",
      "}",

      /* Dashboard bars + strategy */
      ".lb-crm-trend-bars {",
      "  height: 112px; display: flex; align-items: flex-end; justify-content: space-between;",
      "  gap: 0.42rem; padding: 0.25rem 0.1rem 0;",
      "}",
      ".lb-crm-trend-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 0.28rem; min-width: 0; }",
      ".lb-crm-trend-track {",
      "  width: 100%; height: 82px; border-radius: 8px 8px 4px 4px;",
      "  background: rgba(239, 224, 185, 0.55); display: flex; align-items: flex-end; overflow: hidden;",
      "}",
      ".lb-crm-trend-fill { width: 100%; border-radius: 8px 8px 0 0; background: #A9714E; }",
      ".lb-crm-trend-fill--peak { background: var(--lemon, #FEDA50); border-top: 2px solid var(--ink, #4A2C1D); }",
      ".lb-crm-trend-lbl { font-size: 0.66rem; font-weight: 800; color: var(--ink-mute, #6E5142); }",
      ".lb-crm-strat-title {",
      "  font-family: var(--font-display, 'Fredoka', sans-serif);",
      "  font-size: 0.94rem; font-weight: 700; color: var(--cream, #FEF7E8); margin: 0.35rem 0 0.2rem; line-height: 1.25;",
      "}",
      ".lb-crm-strat-desc { font-size: 0.72rem; font-weight: 600; color: #EFE4D4; line-height: 1.45; margin: 0; }",
      ".lb-crm-pillars { display: grid; gap: 0.38rem; }",
      ".lb-crm-pillar {",
      "  display: flex; align-items: center; gap: 0.5rem;",
      "  padding: 0.38rem 0.58rem; border-radius: 10px;",
      "  background: rgba(254, 247, 232, 0.12); border: 1px solid rgba(254, 247, 232, 0.2);",
      "  font-size: 0.72rem; font-weight: 700; color: var(--cream, #FEF7E8);",
      "}",
      ".lb-crm-pillar-yr { color: var(--lemon, #FEDA50); font-weight: 800; flex: 0 0 auto; }",

      /* POS mockup */
      ".lb-crm-pos-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.5rem; }",
      ".lb-crm-pos-card {",
      "  background: var(--cream, #FEF7E8); border: 1.5px solid var(--cream-line, #EFE0B9);",
      "  border-radius: 13px; padding: 0.5rem; display: flex; align-items: center; gap: 0.5rem; min-width: 0;",
      "}",
      ".lb-crm-pos-card img {",
      "  width: 44px; height: 44px; border-radius: 10px; object-fit: contain;",
      "  background: var(--white, #FFFFFF); border: 1px solid var(--cream-line, #EFE0B9);",
      "  padding: 2px; flex: 0 0 auto;",
      "}",
      ".lb-crm-pos-info { min-width: 0; }",
      ".lb-crm-pos-name {",
      "  font-size: 0.74rem; font-weight: 800; color: var(--ink, #4A2C1D);",
      "  line-height: 1.2; margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;",
      "}",
      ".lb-crm-pos-price { font-size: 0.7rem; font-weight: 800; color: var(--bread, #7B472C); margin: 0.1rem 0 0; }",
      ".lb-crm-pos-tag {",
      "  display: inline-block; font-size: 0.6rem; font-weight: 800; text-transform: uppercase;",
      "  color: var(--ink-mute, #6E5142); margin-top: 0.08rem;",
      "}",
      ".lb-crm-cart {",
      "  background: var(--white, #FFFFFF); border: 2px solid var(--cream-line, #EFE0B9);",
      "  border-radius: 15px; padding: 0.72rem; display: flex; flex-direction: column; justify-content: space-between; gap: 0.55rem;",
      "}",
      ".lb-crm-cart-row {",
      "  display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;",
      "  font-size: 0.72rem; padding: 0.2rem 0;",
      "}",
      ".lb-crm-cart-row span:first-child { font-weight: 700; color: var(--ink, #4A2C1D); min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }",
      ".lb-crm-cart-row span:last-child { font-weight: 800; color: var(--bread, #7B472C); flex: 0 0 auto; }",
      ".lb-crm-cart-foot {",
      "  border-top: 1.5px solid var(--cream-line, #EFE0B9); padding-top: 0.52rem;",
      "  display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; flex-wrap: wrap;",
      "}",
      ".lb-crm-cart-total { font-family: var(--font-display, 'Fredoka', sans-serif); font-size: 1.02rem; font-weight: 700; color: var(--ink, #4A2C1D); margin: 0; line-height: 1.1; }",
      ".lb-crm-cart-cta {",
      "  min-height: 36px; padding: 0.38rem 0.72rem; border-radius: 10px;",
      "  background: var(--lemon, #FEDA50); border: 1.5px solid var(--ink, #4A2C1D);",
      "  color: var(--ink, #4A2C1D); font-size: 0.72rem; font-weight: 800;",
      "  transition: transform 0.14s ease, background-color 0.14s ease;",
      "}",
      ".lb-crm-cart-cta:hover { background: var(--lemon-soft, #FFF1B8); }",

      /* KDS mockup */
      ".lb-crm-kds-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.55rem; }",
      ".lb-crm-kds-col {",
      "  background: var(--cream, #FEF7E8); border: 1.5px solid var(--cream-line, #EFE0B9);",
      "  border-radius: 14px; padding: 0.58rem; display: flex; flex-direction: column; gap: 0.45rem; min-width: 0;",
      "}",
      ".lb-crm-kds-head {",
      "  padding: 0.3rem 0.55rem; border-radius: 9px; border: 1.5px solid transparent;",
      "  font-size: 0.72rem; font-weight: 800;",
      "  display: flex; align-items: center; justify-content: space-between;",
      "}",
      ".lb-crm-kds-ticket {",
      "  background: var(--white, #FFFFFF); border: 1.5px solid var(--cream-line, #EFE0B9);",
      "  border-radius: 11px; padding: 0.55rem 0.6rem;",
      "}",
      ".lb-crm-kds-top {",
      "  display: flex; align-items: center; justify-content: space-between; gap: 0.4rem; margin-bottom: 0.3rem;",
      "}",
      ".lb-crm-kds-code { font-family: var(--font-display, 'Fredoka', sans-serif); font-size: 0.8rem; font-weight: 700; color: var(--ink, #4A2C1D); }",
      ".lb-crm-kds-time { display: inline-flex; align-items: center; gap: 0.22rem; font-size: 0.66rem; font-weight: 800; color: var(--ink-mute, #6E5142); }",
      ".lb-crm-kds-ticket ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.16rem; }",
      ".lb-crm-kds-ticket li { font-size: 0.71rem; font-weight: 700; color: var(--ink-mute, #6E5142); line-height: 1.35; }",

      /* Inventory & Analytics Bars */
      ".lb-crm-bars { display: grid; gap: 0.62rem; }",
      ".lb-crm-bar-row { display: grid; gap: 0.24rem; }",
      ".lb-crm-bar-meta {",
      "  display: flex; align-items: center; justify-content: space-between; gap: 0.45rem; flex-wrap: wrap;",
      "  font-size: 0.74rem;",
      "}",
      ".lb-crm-bar-meta strong { font-weight: 800; color: var(--ink, #4A2C1D); }",
      ".lb-crm-bar-right { display: inline-flex; align-items: center; gap: 0.4rem; }",
      ".lb-crm-bar-val { font-size: 0.71rem; font-weight: 700; color: var(--ink-mute, #6E5142); }",
      ".lb-crm-bar-track {",
      "  height: 9px; border-radius: 999px; background: var(--white, #FFFFFF);",
      "  border: 1px solid var(--cream-line, #EFE0B9); overflow: hidden;",
      "}",
      ".lb-crm-bar-fill { height: 100%; border-radius: 999px; }",
      ".lb-crm-bar-fill--ok { background: #2D9D62; }",
      ".lb-crm-bar-fill--warn { background: #E2A025; }",
      ".lb-crm-bar-fill--danger { background: #CF4646; }",
      ".lb-crm-bar-fill--lemon { background: var(--lemon, #FEDA50); border-right: 2px solid var(--ink, #4A2C1D); }",
      ".lb-crm-bar-fill--bread { background: var(--bread, #7B472C); }",
      ".lb-crm-bar-fill--ice { background: #4FAAD8; }",
      ".lb-crm-bar-fill--ink { background: var(--ink, #4A2C1D); }",
      ".lb-crm-pay-split {",
      "  height: 12px; border-radius: 999px; overflow: hidden; display: flex;",
      "  background: rgba(254, 247, 232, 0.2);",
      "}",
      ".lb-crm-pay-qris { width: 68%; background: var(--lemon, #FEDA50); }",
      ".lb-crm-pay-cash { width: 32%; background: var(--ice-blue, #7FCBEE); }",

      /* AI Chat Bubble */
      ".lb-crm-ai-head {",
      "  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem;",
      "  padding-bottom: 0.58rem; border-bottom: 1.5px solid var(--cream-line, #EFE0B9); margin-bottom: 0.65rem;",
      "}",
      ".lb-crm-ai-agent { display: flex; align-items: center; gap: 0.52rem; min-width: 0; }",
      ".lb-crm-ai-agent img {",
      "  width: 34px; height: 34px; border-radius: 999px; object-fit: contain;",
      "  background: var(--lemon, #FEDA50); border: 1.5px solid var(--ink, #4A2C1D); flex: 0 0 auto;",
      "}",
      ".lb-crm-ai-name { font-size: 0.78rem; font-weight: 800; color: var(--ink, #4A2C1D); margin: 0; line-height: 1.2; }",
      ".lb-crm-ai-sub { font-size: 0.67rem; font-weight: 700; color: var(--ink-mute, #6E5142); margin: 0; line-height: 1.25; }",
      ".lb-crm-chat { display: grid; gap: 0.55rem; }",
      ".lb-crm-msg-row { display: flex; }",
      ".lb-crm-msg-row--user { justify-content: flex-end; }",
      ".lb-crm-msg-row--assistant { justify-content: flex-start; }",
      ".lb-crm-bubble {",
      "  max-width: 94%; border-radius: 15px; padding: 0.62rem 0.78rem;",
      "  font-size: 0.78rem; line-height: 1.5;",
      "}",
      ".lb-crm-bubble--user { background: var(--ink, #4A2C1D); color: var(--cream, #FEF7E8); font-weight: 700; }",
      ".lb-crm-bubble--assistant {",
      "  background: var(--white, #FFFFFF); border: 1.5px solid var(--cream-line, #EFE0B9);",
      "  color: var(--ink, #4A2C1D); font-weight: 600;",
      "}",
      ".lb-crm-bubble p { margin: 0; }",
      ".lb-crm-bubble-note {",
      "  margin-top: 0.45rem; padding-top: 0.4rem; border-top: 1px solid var(--cream-line, #EFE0B9);",
      "  font-size: 0.68rem; font-weight: 800; color: var(--bread, #7B472C);",
      "  display: flex; align-items: flex-start; gap: 0.3rem;",
      "}",

      /* Structured Status Rows */
      ".lb-crm-rows { display: grid; gap: 0.42rem; }",
      ".lb-crm-row {",
      "  background: var(--white, #FFFFFF); border: 1.5px solid var(--cream-line, #EFE0B9);",
      "  border-radius: 12px; padding: 0.55rem 0.72rem;",
      "  display: flex; align-items: center; justify-content: space-between; gap: 0.6rem;",
      "}",
      ".lb-crm-row-main { min-width: 0; }",
      ".lb-crm-row-title {",
      "  font-size: 0.76rem; font-weight: 800; color: var(--ink, #4A2C1D); margin: 0;",
      "  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;",
      "}",
      ".lb-crm-row-meta {",
      "  font-size: 0.69rem; font-weight: 600; color: var(--ink-mute, #6E5142); margin: 0.08rem 0 0;",
      "}",

      /* Footer capabilities & links */
      ".lb-crm-details {",
      "  display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.85rem;",
      "  padding-top: 0.82rem; border-top: 1.5px solid var(--cream-line, #EFE0B9);",
      "}",
      ".lb-crm-subhead {",
      "  font-size: 0.68rem; font-weight: 800; text-transform: uppercase;",
      "  letter-spacing: 0.06em; color: var(--ink, #4A2C1D); margin: 0 0 0.45rem;",
      "}",
      ".lb-crm-caps { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.36rem; }",
      ".lb-crm-caps li {",
      "  display: flex; align-items: flex-start; gap: 0.42rem;",
      "  font-size: 0.78rem; font-weight: 600; color: var(--ink-mute, #6E5142); line-height: 1.42;",
      "}",
      ".lb-crm-caps .lb-crm-ico { color: #1E7A4B; margin-top: 0.1rem; }",
      ".lb-crm-conns { display: flex; flex-wrap: wrap; gap: 0.38rem; margin-bottom: 0.6rem; }",
      ".lb-crm-conn-btn {",
      "  min-height: 36px; padding: 0.28rem 0.64rem; border-radius: 10px;",
      "  background: var(--lemon-soft, #FFF1B8); border: 1.5px solid var(--lemon-deep, #D9AD1C);",
      "  color: var(--ink, #4A2C1D); font-size: 0.72rem; font-weight: 800;",
      "  transition: background-color 0.15s ease;",
      "}",
      ".lb-crm-conn-btn:hover { background: var(--lemon, #FEDA50); }",
      ".lb-crm-footnote {",
      "  font-size: 0.72rem; font-weight: 600; color: var(--ink-mute, #6E5142);",
      "  background: var(--cream, #FEF7E8); border: 1px solid var(--cream-line, #EFE0B9);",
      "  border-radius: 10px; padding: 0.48rem 0.65rem; margin: 0; line-height: 1.42;",
      "}",
      ".lb-crm-footnote strong { color: var(--ink, #4A2C1D); }",

      /* Bridge to Interactive Games */
      ".lb-crm-bridge {",
      "  background: var(--ink, #4A2C1D); color: var(--cream, #FEF7E8);",
      "  border: 2px solid var(--ink, #4A2C1D); border-radius: 18px;",
      "  padding: 1rem 1.1rem;",
      "  display: flex; flex-direction: column; align-items: flex-start; gap: 0.75rem;",
      "}",
      ".lb-crm-bridge-row { display: flex; align-items: center; gap: 0.85rem; min-width: 0; width: 100%; }",
      ".lb-crm-bridge-mascot {",
      "  width: 58px; height: 58px; border-radius: 16px; object-fit: contain;",
      "  background: var(--lemon, #FEDA50); border: 2px solid var(--cream, #FEF7E8);",
      "  padding: 4px; flex: 0 0 auto;",
      "}",
      ".lb-crm-bridge-text { min-width: 0; flex: 1; }",
      ".lb-crm-bridge-text h4 {",
      "  font-family: var(--font-display, 'Fredoka', sans-serif);",
      "  font-size: 1.02rem; font-weight: 700; color: var(--lemon, #FEDA50); margin: 0 0 0.2rem; line-height: 1.25;",
      "}",
      ".lb-crm-bridge-text p { font-size: 0.79rem; font-weight: 600; color: #F2E7D7; margin: 0; line-height: 1.45; }",
      ".lb-crm-bridge-cta {",
      "  min-height: 44px; padding: 0.56rem 1.05rem; border-radius: 12px;",
      "  background: var(--lemon, #FEDA50); border: 2px solid var(--lemon, #FEDA50);",
      "  color: var(--ink, #4A2C1D); text-decoration: none;",
      "  font-family: var(--font-display, 'Fredoka', sans-serif);",
      "  font-size: 0.86rem; font-weight: 700;",
      "  display: inline-flex; align-items: center; gap: 0.4rem; white-space: nowrap;",
      "  transition: background-color 0.15s ease;",
      "}",
      ".lb-crm-bridge-cta:hover { background: var(--lemon-soft, #FFF1B8); }",

      /* Container-query responsive breakpoints (adapts inside 2-col 1024px layout & 1280px desktop) */
      "@container lb-crm (min-width: 600px) {",
      "  .lb-crm-sep-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }",
      "  .lb-crm-highlights { grid-template-columns: repeat(3, minmax(0, 1fr)); }",
      "  .lb-crm-stats { grid-template-columns: repeat(3, minmax(0, 1fr)); }",
      "  .lb-crm-flow-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }",
      "  .lb-crm-mock-grid--split { grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); }",
      "  .lb-crm-kds-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }",
      "  .lb-crm-details { grid-template-columns: repeat(2, minmax(0, 1fr)); }",
      "  .lb-crm-bridge { flex-direction: row; align-items: center; justify-content: space-between; }",
      "}",
      "@container lb-crm (min-width: 820px) {",
      "  .lb-crm-flow-grid { grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 0.65rem; }",
      "  .lb-crm-step-arrow {",
      "    display: grid; place-items: center; position: absolute;",
      "    right: -0.68rem; top: 50%; transform: translateY(-50%); z-index: 2;",
      "    width: 1.15rem; height: 1.15rem; border-radius: 999px;",
      "    background: var(--white, #FFFFFF); border: 1.5px solid var(--cream-line, #EFE0B9);",
      "    color: var(--bread, #7B472C); pointer-events: none;",
      "  }",
      "  .lb-crm-explorer { grid-template-columns: minmax(220px, 260px) minmax(0, 1fr); gap: 1rem; }",
      "  .lb-crm-mod-list {",
      "    flex-direction: column; overflow-x: visible; gap: 0.72rem; padding-bottom: 0;",
      "  }",
      "  .lb-crm-mod-group { flex-direction: column; gap: 0.3rem; }",
      "  .lb-crm-group-head {",
      "    display: flex; align-items: center; justify-content: space-between;",
      "    padding: 0 0.25rem; margin-bottom: 0.1rem;",
      "  }",
      "  .lb-crm-group-name {",
      "    font-size: 0.67rem; font-weight: 800; text-transform: uppercase;",
      "    letter-spacing: 0.08em; color: var(--ink, #4A2C1D);",
      "  }",
      "  .lb-crm-mod-btn { width: 100%; white-space: normal; padding: 0.48rem 0.6rem; }",
      "  .lb-crm-mod-short { display: none; }",
      "  .lb-crm-mod-full { display: block; }",
      "  .lb-crm-mod-accent { display: block; }",
      "}",
      "@media (max-width: 599px) {",
      "  .lb-crm-conn-btn, .lb-crm-cart-cta, .lb-crm-scope-btn { min-height: 44px; }",
      "  .lb-crm-row { flex-direction: column; align-items: flex-start; gap: 0.35rem; }",
      "  .lb-crm-row-title { white-space: normal; }",
      "  .lb-crm-pos-cards { grid-template-columns: minmax(0, 1fr); }",
      "  .lb-crm-panel { padding: 0.85rem; }",
      "  .lb-crm-win-title { white-space: normal; }",
      "  .lb-crm-bridge-cta { width: 100%; justify-content: center; }",
      "}",
      "@media (prefers-reduced-motion: reduce) {",
      "  .lb-crm-panel { animation: none; }",
      "  .lb-crm-step-btn, .lb-crm-filter-btn, .lb-crm-mod-btn, .lb-crm-conn-btn, .lb-crm-cart-cta, .lb-crm-bridge-cta {",
      "    transition: none;",
      "  }",
      "}",
    ].join("\n");
    document.head.appendChild(style);
  }

  function renderStatusBadge(status, text) {
    var safeStatus =
      status === "ok" || status === "warn" || status === "danger"
        ? status
        : "info";
    return (
      '<span class="lb-crm-badge lb-crm-badge--' +
      safeStatus +
      '">' +
      esc(text) +
      "</span>"
    );
  }

  function renderRows(rows) {
    return (
      '<div class="lb-crm-rows">' +
      rows
        .map(function (r) {
          return (
            '<div class="lb-crm-row">' +
            '<div class="lb-crm-row-main">' +
            '<p class="lb-crm-row-title">' +
            esc(r.title) +
            "</p>" +
            '<p class="lb-crm-row-meta">' +
            esc(r.meta) +
            "</p>" +
            "</div>" +
            renderStatusBadge(r.status, r.badge) +
            "</div>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function renderTailoredPreview(mod) {
    if (mod.previewType === "dashboard") {
      var bars = mod.trendBars
        .map(function (b) {
          var peak = b.pct >= 80 ? " lb-crm-trend-fill--peak" : "";
          return (
            '<div class="lb-crm-trend-col">' +
            '<div class="lb-crm-trend-track" aria-hidden="true">' +
            '<div class="lb-crm-trend-fill' +
            peak +
            '" style="height:' +
            b.pct +
            '%"></div>' +
            "</div>" +
            '<span class="lb-crm-trend-lbl">' +
            esc(b.label) +
            "</span>" +
            "</div>"
          );
        })
        .join("");

      var pillars = mod.strategyPillars
        .map(function (p) {
          return (
            '<div class="lb-crm-pillar">' +
            '<span class="lb-crm-pillar-yr">' +
            esc(p.year) +
            "</span>" +
            "<span>" +
            esc(p.label) +
            "</span>" +
            "</div>"
          );
        })
        .join("");

      return (
        '<div class="lb-crm-mock-grid lb-crm-mock-grid--split">' +
        '<div class="lb-crm-mock-box">' +
        '<div class="lb-crm-mock-head">' +
        '<p class="lb-crm-mock-title">Tren Penjualan Mingguan</p>' +
        '<span class="lb-crm-mini-pill">Ilustrasi</span>' +
        "</div>" +
        '<div class="lb-crm-trend-bars">' +
        bars +
        "</div>" +
        "</div>" +
        '<div class="lb-crm-mock-dark">' +
        "<div>" +
        '<span class="lb-crm-tag lb-crm-tag--lemon" style="font-size:0.62rem;padding:0.16rem 0.5rem;">Sumber Data 2</span>' +
        '<p class="lb-crm-strat-title">Rencana Strategi Bisnis 2027-2028</p>' +
        '<p class="lb-crm-strat-desc">Referensi statis terpisah agar target masa depan tidak bercampur dengan transaksi Live.</p>' +
        "</div>" +
        '<div class="lb-crm-pillars">' +
        pillars +
        "</div>" +
        "</div>" +
        "</div>" +
        '<div class="lb-crm-mock-box">' +
        '<div class="lb-crm-mock-head">' +
        '<p class="lb-crm-mock-title">Pemisahan Sumber Data 1 vs Sumber Data 2</p>' +
        '<span class="lb-crm-mini-pill">Read-Only Ref</span>' +
        "</div>" +
        renderRows(mod.previewRows) +
        "</div>"
      );
    }

    if (mod.previewType === "pos") {
      var products = mod.posProducts
        .map(function (item) {
          return (
            '<div class="lb-crm-pos-card">' +
            '<img src="' +
            esc(item.img) +
            '" alt="' +
            esc(item.name) +
            '" width="44" height="44" loading="lazy" decoding="async" />' +
            '<div class="lb-crm-pos-info">' +
            '<p class="lb-crm-pos-name">' +
            esc(item.name) +
            "</p>" +
            '<p class="lb-crm-pos-price">' +
            esc(item.price) +
            "</p>" +
            '<span class="lb-crm-pos-tag">' +
            esc(item.tag) +
            "</span>" +
            "</div>" +
            "</div>"
          );
        })
        .join("");

      var cartRows = mod.previewRows
        .map(function (r) {
          return (
            '<div class="lb-crm-cart-row">' +
            "<span>" +
            esc(r.title) +
            "</span>" +
            "<span>" +
            esc(r.badge) +
            "</span>" +
            "</div>"
          );
        })
        .join("");

      return (
        '<div class="lb-crm-mock-grid lb-crm-mock-grid--split">' +
        '<div class="lb-crm-pos-cards">' +
        products +
        "</div>" +
        '<div class="lb-crm-cart">' +
        "<div>" +
        '<div class="lb-crm-mock-head" style="padding-bottom:0.42rem;border-bottom:1.5px solid var(--cream-line,#EFE0B9);">' +
        '<p class="lb-crm-mock-title">' +
        icon("receipt", "lb-crm-ico--sm") +
        " Keranjang Aktif</p>" +
        renderStatusBadge("info", "QRIS") +
        "</div>" +
        cartRows +
        "</div>" +
        '<div class="lb-crm-cart-foot">' +
        "<div>" +
        '<p class="lb-crm-stat-label" style="color:var(--ink-mute,#6E5142);">Total (Ilustrasi)</p>' +
        '<p class="lb-crm-cart-total">Rp 55.000</p>' +
        "</div>" +
        '<button type="button" class="lb-crm-cart-cta" data-lb-crm-jump="kitchen">Lihat di KDS</button>' +
        "</div>" +
        "</div>" +
        "</div>"
      );
    }

    if (mod.previewType === "kitchen") {
      var cols = mod.kdsColumns
        .map(function (col) {
          var badgeTone =
            col.tone === "ok"
              ? "lb-crm-badge--ok"
              : col.tone === "warn"
                ? "lb-crm-badge--warn"
                : "lb-crm-badge--info";
          var tickets = col.tickets
            .map(function (t) {
              return (
                '<div class="lb-crm-kds-ticket">' +
                '<div class="lb-crm-kds-top">' +
                '<span class="lb-crm-kds-code">' +
                esc(t.code) +
                "</span>" +
                '<span class="lb-crm-kds-time">' +
                icon("clock", "lb-crm-ico--sm") +
                " " +
                esc(t.timer) +
                "</span>" +
                "</div>" +
                "<ul>" +
                t.items
                  .map(function (it) {
                    return "<li>" + esc(it) + "</li>";
                  })
                  .join("") +
                "</ul>" +
                "</div>"
              );
            })
            .join("");

          return (
            '<div class="lb-crm-kds-col">' +
            '<div class="lb-crm-kds-head ' +
            badgeTone +
            '">' +
            "<span>" +
            esc(col.stage) +
            "</span>" +
            "<span>" +
            col.tickets.length +
            "</span>" +
            "</div>" +
            tickets +
            "</div>"
          );
        })
        .join("");

      return '<div class="lb-crm-kds-grid">' + cols + "</div>";
    }

    if (mod.previewType === "inventory") {
      var tagMap = { ok: "Aman", warn: "Menipis", danger: "Kritis" };
      var invBars = mod.inventoryBars
        .map(function (item) {
          return (
            '<div class="lb-crm-bar-row">' +
            '<div class="lb-crm-bar-meta">' +
            "<strong>" +
            esc(item.name) +
            "</strong>" +
            '<span class="lb-crm-bar-right">' +
            '<span class="lb-crm-bar-val">' +
            esc(item.level) +
            "</span>" +
            renderStatusBadge(item.status, tagMap[item.status] || "Pantau") +
            "</span>" +
            "</div>" +
            '<div class="lb-crm-bar-track" aria-hidden="true">' +
            '<div class="lb-crm-bar-fill lb-crm-bar-fill--' +
            esc(item.status) +
            '" style="width:' +
            item.pct +
            '%"></div>' +
            "</div>" +
            "</div>"
          );
        })
        .join("");

      return (
        '<div class="lb-crm-mock-box">' +
        '<div class="lb-crm-mock-head">' +
        '<p class="lb-crm-mock-title">' +
        icon("alert", "lb-crm-ico--sm") +
        " Monitor Level Stok Bahan Baku</p>" +
        '<span class="lb-crm-mini-pill">Auto-Deduct Resep</span>' +
        "</div>" +
        '<div class="lb-crm-bars">' +
        invBars +
        "</div>" +
        "</div>"
      );
    }

    if (mod.previewType === "analytics") {
      var rankBars = mod.analyticsBars
        .map(function (bar) {
          return (
            '<div class="lb-crm-bar-row">' +
            '<div class="lb-crm-bar-meta">' +
            "<strong>" +
            esc(bar.label) +
            "</strong>" +
            '<span class="lb-crm-bar-val" style="color:var(--bread,#7B472C);font-weight:800;">' +
            esc(bar.value) +
            "</span>" +
            "</div>" +
            '<div class="lb-crm-bar-track" aria-hidden="true">' +
            '<div class="lb-crm-bar-fill lb-crm-bar-fill--' +
            esc(bar.tone) +
            '" style="width:' +
            bar.pct +
            '%"></div>' +
            "</div>" +
            "</div>"
          );
        })
        .join("");

      return (
        '<div class="lb-crm-mock-grid lb-crm-mock-grid--split">' +
        '<div class="lb-crm-mock-box">' +
        '<div class="lb-crm-mock-head">' +
        '<p class="lb-crm-mock-title">Peringkat Penjualan per Menu (Ilustrasi)</p>' +
        "</div>" +
        '<div class="lb-crm-bars">' +
        rankBars +
        "</div>" +
        "</div>" +
        '<div class="lb-crm-mock-dark">' +
        "<div>" +
        '<p class="lb-crm-stat-label" style="color:var(--lemon,#FEDA50);">Distribusi Pembayaran</p>' +
        '<p class="lb-crm-strat-title" style="font-size:1.45rem;margin-top:0.25rem;">68% QRIS</p>' +
        '<p class="lb-crm-strat-desc">32% Tunai (Ilustrasi)</p>' +
        "</div>" +
        "<div>" +
        '<div class="lb-crm-pay-split" aria-hidden="true">' +
        '<div class="lb-crm-pay-qris"></div>' +
        '<div class="lb-crm-pay-cash"></div>' +
        "</div>" +
        '<p class="lb-crm-strat-desc" style="margin-top:0.45rem;">Filter All / Live / Demo memastikan laporan tidak tercampur data uji.</p>' +
        "</div>" +
        "</div>" +
        "</div>"
      );
    }

    if (mod.previewType === "ai") {
      var msgs = mod.chatMessages
        .map(function (m) {
          var isUser = m.role === "user";
          return (
            '<div class="lb-crm-msg-row ' +
            (isUser ? "lb-crm-msg-row--user" : "lb-crm-msg-row--assistant") +
            '">' +
            '<div class="lb-crm-bubble ' +
            (isUser ? "lb-crm-bubble--user" : "lb-crm-bubble--assistant") +
            '">' +
            "<p>" +
            esc(m.text) +
            "</p>" +
            (m.note
              ? '<div class="lb-crm-bubble-note">' +
                icon("info", "lb-crm-ico--sm") +
                "<span>" +
                esc(m.note) +
                "</span></div>"
              : "") +
            "</div>" +
            "</div>"
          );
        })
        .join("");

      return (
        '<div class="lb-crm-mock-box">' +
        '<div class="lb-crm-ai-head">' +
        '<div class="lb-crm-ai-agent">' +
        '<img src="' +
        esc(IMG_BASE + "mascot.png") +
        '" alt="Maskot asisten Lemon Bread" width="34" height="34" loading="lazy" decoding="async" />' +
        "<div>" +
        '<p class="lb-crm-ai-name">Asisten Operasional Lemon Bread</p>' +
        '<p class="lb-crm-ai-sub">Grounding data SQLite · Scope Live (Ilustrasi)</p>' +
        "</div>" +
        "</div>" +
        '<span class="lb-crm-badge lb-crm-badge--ok">' +
        icon("lock", "lb-crm-ico--sm") +
        " Strictly Read-Only</span>" +
        "</div>" +
        '<div class="lb-crm-chat">' +
        msgs +
        "</div>" +
        "</div>"
      );
    }

    return (
      '<div class="lb-crm-mock-box">' + renderRows(mod.previewRows) + "</div>"
    );
  }

  function findModuleById(id) {
    for (var i = 0; i < MODULES.length; i++) {
      if (MODULES[i].id === id) return MODULES[i];
    }
    return MODULES[0];
  }

  function findModuleByTitle(title) {
    var target = String(title || "").toLowerCase();
    for (var i = 0; i < MODULES.length; i++) {
      if (MODULES[i].title.toLowerCase() === target) return MODULES[i];
    }
    return null;
  }

  window.initLemonBreadCrmShowcase = function (rootEl) {
    if (!rootEl) return;
    injectStyles();

    var state = {
      activeGroup: "All",
      activeModuleId: "dashboard",
      activeScope: "All",
    };

    var wrapper = document.createElement("div");
    wrapper.className = "lb-crm-root";
    wrapper.setAttribute("data-testid", "crm-showcase-root");
    rootEl.innerHTML = "";
    rootEl.appendChild(wrapper);

    function visibleGroups() {
      if (state.activeGroup === "All") return GROUPS;
      return GROUPS.filter(function (g) {
        return g.id === state.activeGroup;
      });
    }

    function renderSeparationCallout() {
      return (
        '<section class="lb-crm-sep" aria-label="Pemisahan arsitektur sistem">' +
        '<div class="lb-crm-sep-head">' +
        '<h3 class="lb-crm-sep-title">Pemisahan Arsitektur (3 Sistem Berbeda)</h3>' +
        '<p class="lb-crm-sep-sub">Operasional Lokal · Showcase Statis · Mini-Game Edukasi</p>' +
        "</div>" +
        '<div class="lb-crm-sep-grid">' +
        ARCH_SEPARATION.map(function (item) {
          var isHere = item.id === "showcase";
          return (
            '<article class="lb-crm-sep-card' +
            (isHere ? " lb-crm-sep-card--active" : "") +
            '">' +
            '<div class="lb-crm-sep-top">' +
            '<span class="lb-crm-sep-eyebrow">' +
            esc(item.eyebrow) +
            "</span>" +
            renderStatusBadge(item.badgeTone, item.badge) +
            "</div>" +
            "<h4>" +
            icon(item.icon, "lb-crm-ico--sm") +
            " " +
            esc(item.title) +
            "</h4>" +
            "<p>" +
            esc(item.detail) +
            "</p>" +
            "</article>"
          );
        }).join("") +
        "</div>" +
        "</section>"
      );
    }

    function renderHighlights() {
      return (
        '<div class="lb-crm-highlights">' +
        ARCH_HIGHLIGHTS.map(function (item) {
          return (
            '<div class="lb-crm-hl-card">' +
            '<div class="lb-crm-hl-icon">' +
            icon(item.icon, "lb-crm-ico--lg") +
            "</div>" +
            "<div>" +
            "<h4>" +
            esc(item.label) +
            "</h4>" +
            "<p>" +
            esc(item.detail) +
            "</p>" +
            "</div>" +
            "</div>"
          );
        }).join("") +
        "</div>"
      );
    }

    function renderWorkflow() {
      return (
        '<section class="lb-crm-flow" aria-label="Alur operasional end-to-end 6 langkah">' +
        '<div class="lb-crm-flow-head">' +
        "<div>" +
        '<p class="lb-crm-kicker">Alur Operasional End-to-End</p>' +
        "<h3>Dari Pelanggan Datang hingga Analitik &amp; AI</h3>" +
        "</div>" +
        '<span class="lb-crm-flow-hint">Klik langkah untuk membuka modul</span>' +
        "</div>" +
        '<div class="lb-crm-flow-grid">' +
        WORKFLOW_STEPS.map(function (s, idx) {
          var active = state.activeModuleId === s.moduleId;
          return (
            '<div class="lb-crm-step-wrap">' +
            '<button type="button" class="lb-crm-step-btn' +
            (active ? " is-active" : "") +
            '" data-lb-crm-step="' +
            esc(s.moduleId) +
            '" aria-pressed="' +
            (active ? "true" : "false") +
            '">' +
            '<div class="lb-crm-step-top">' +
            '<span class="lb-crm-step-num">' +
            s.step +
            "</span>" +
            '<span class="lb-crm-step-ico">' +
            icon(s.icon, "lb-crm-ico--sm") +
            "</span>" +
            "</div>" +
            "<div>" +
            '<p class="lb-crm-step-title">' +
            esc(s.title) +
            "</p>" +
            '<p class="lb-crm-step-desc">' +
            esc(s.desc) +
            "</p>" +
            "</div>" +
            "</button>" +
            (idx < WORKFLOW_STEPS.length - 1
              ? '<span class="lb-crm-step-arrow" aria-hidden="true">' +
                icon("arrowRight", "lb-crm-ico--sm") +
                "</span>"
              : "") +
            "</div>"
          );
        }).join("") +
        "</div>" +
        "</section>"
      );
    }

    function renderFilterTabs() {
      var counts = {
        All: MODULES.length,
        Operations: MODULES.filter(function (m) {
          return m.group === "Operations";
        }).length,
        "Back-Office": MODULES.filter(function (m) {
          return m.group === "Back-Office";
        }).length,
        Intelligence: MODULES.filter(function (m) {
          return m.group === "Intelligence";
        }).length,
      };
      var items = [
        { id: "All", label: "Semua (" + counts.All + ")" },
        { id: "Operations", label: "Operations (" + counts.Operations + ")" },
        { id: "Back-Office", label: "Back-Office (" + counts["Back-Office"] + ")" },
        { id: "Intelligence", label: "Intelligence (" + counts.Intelligence + ")" },
      ];

      return (
        '<div class="lb-crm-filters" role="tablist" aria-label="Filter kelompok modul CRM">' +
        items
          .map(function (it) {
            var active = state.activeGroup === it.id;
            return (
              '<button type="button" role="tab" class="lb-crm-filter-btn' +
              (active ? " is-active" : "") +
              '" aria-selected="' +
              (active ? "true" : "false") +
              '" data-lb-crm-group="' +
              esc(it.id) +
              '">' +
              esc(it.label) +
              "</button>"
            );
          })
          .join("") +
        "</div>"
      );
    }

    function renderSidebar() {
      var groups = visibleGroups();
      return (
        '<aside class="lb-crm-sidebar" aria-label="Daftar modul Lemon Bread CRM">' +
        '<p class="lb-crm-sidebar-label">Pilih Modul (' +
        (state.activeGroup === "All"
          ? MODULES.length
          : MODULES.filter(function (m) {
              return m.group === state.activeGroup;
            }).length) +
        " Modul CRM)</p>" +
        '<div class="lb-crm-mod-list" role="tablist" aria-label="Modul CRM">' +
        groups
          .map(function (group) {
            var mods = MODULES.filter(function (m) {
              return m.group === group.id;
            });
            var toneCls =
              group.tone === "lemon"
                ? "lb-crm-tag--lemon"
                : group.tone === "ice"
                  ? "lb-crm-tag--ice"
                  : "lb-crm-tag--ink";
            return (
              '<div class="lb-crm-mod-group">' +
              '<div class="lb-crm-group-head">' +
              '<span class="lb-crm-group-name">' +
              esc(group.label) +
              "</span>" +
              '<span class="lb-crm-tag ' +
              toneCls +
              '" style="font-size:0.6rem;padding:0.12rem 0.45rem;">' +
              mods.length +
              " modul</span>" +
              "</div>" +
              mods
                .map(function (mod) {
                  var active = mod.id === state.activeModuleId;
                  return (
                    '<button type="button" role="tab" id="lb-crm-tab-' +
                    esc(mod.id) +
                    '" class="lb-crm-mod-btn' +
                    (active ? " is-active" : "") +
                    '" aria-selected="' +
                    (active ? "true" : "false") +
                    '" aria-controls="lb-crm-active-panel" data-lb-crm-mod="' +
                    esc(mod.id) +
                    '" data-testid="crm-showcase-mod-' +
                    esc(mod.id) +
                    '">' +
                    '<span class="lb-crm-mod-ico">' +
                    icon(mod.icon, "lb-crm-ico--sm") +
                    "</span>" +
                    '<span class="lb-crm-mod-text">' +
                    '<span class="lb-crm-mod-short">' +
                    esc(mod.shortTitle) +
                    "</span>" +
                    '<span class="lb-crm-mod-full">' +
                    esc(mod.title) +
                    "</span>" +
                    '<span class="lb-crm-mod-accent">' +
                    esc(mod.accentBadge) +
                    "</span>" +
                    "</span>" +
                    "</button>"
                  );
                })
                .join("") +
              "</div>"
            );
          })
          .join("") +
        "</div>" +
        "</aside>"
      );
    }

    function renderPreviewWindow() {
      var mod = findModuleById(state.activeModuleId);
      var scopeInfo = SCOPE_META[state.activeScope] || SCOPE_META.All;

      var scopeButtons = ["All", "Live", "Demo"]
        .map(function (s) {
          var active = state.activeScope === s;
          return (
            '<button type="button" class="lb-crm-scope-btn' +
            (active ? " is-active" : "") +
            '" data-lb-crm-scope="' +
            s +
            '" aria-pressed="' +
            (active ? "true" : "false") +
            '">' +
            s +
            "</button>"
          );
        })
        .join("");

      var statsHtml = mod.previewStats
        .map(function (st) {
          return (
            '<div class="lb-crm-stat lb-crm-stat--' +
            esc(st.tone || "lemon") +
            '">' +
            '<p class="lb-crm-stat-label">' +
            esc(st.label) +
            "</p>" +
            '<p class="lb-crm-stat-val">' +
            esc(st.value) +
            "</p>" +
            "</div>"
          );
        })
        .join("");

      var capsHtml = mod.capabilities
        .map(function (cap) {
          return (
            "<li>" +
            icon("check", "lb-crm-ico--sm") +
            "<span>" +
            esc(cap) +
            "</span></li>"
          );
        })
        .join("");

      var connsHtml = mod.connectedTo
        .map(function (name) {
          var target = findModuleByTitle(name);
          if (target) {
            return (
              '<button type="button" class="lb-crm-conn-btn" data-lb-crm-jump="' +
              esc(target.id) +
              '">' +
              esc(target.shortTitle) +
              " &rarr;</button>"
            );
          }
          return '<span class="lb-crm-accent-chip">' + esc(name) + "</span>";
        })
        .join("");

      return (
        '<div class="lb-crm-window">' +
        '<div class="lb-crm-win-bar">' +
        '<div class="lb-crm-win-left">' +
        '<span class="lb-crm-dots" aria-hidden="true">' +
        '<span class="lb-crm-dot-r"></span>' +
        '<span class="lb-crm-dot-y"></span>' +
        '<span class="lb-crm-dot-g"></span>' +
        "</span>" +
        '<span class="lb-crm-win-title">Lemon Bread CRM · Business Management System</span>' +
        "</div>" +
        '<div class="lb-crm-win-right">' +
        '<div class="lb-crm-scope" role="group" aria-label="Ilustrasi filter scope data">' +
        scopeButtons +
        "</div>" +
        '<span class="lb-crm-arch-pill">' +
        icon("info", "lb-crm-ico--sm") +
        " Ilustrasi Arsitektur</span>" +
        "</div>" +
        "</div>" +
        '<div class="lb-crm-panel" id="lb-crm-active-panel" role="tabpanel" aria-labelledby="lb-crm-tab-' +
        esc(mod.id) +
        '">' +
        '<div class="lb-crm-mod-head">' +
        '<div class="lb-crm-head-ico">' +
        icon(mod.icon, "lb-crm-ico--lg") +
        "</div>" +
        '<div class="lb-crm-head-meta">' +
        '<div class="lb-crm-head-badges">' +
        '<span class="lb-crm-group-label">' +
        esc(mod.group) +
        "</span>" +
        '<span class="lb-crm-accent-chip">' +
        esc(mod.accentBadge) +
        "</span>" +
        "</div>" +
        "<h3>" +
        esc(mod.title) +
        "</h3>" +
        '<p class="lb-crm-tagline">' +
        esc(mod.tagline) +
        "</p>" +
        "</div>" +
        "</div>" +
        '<p class="lb-crm-desc">' +
        esc(mod.description) +
        "</p>" +
        '<div class="lb-crm-scope-note">' +
        icon("layers", "lb-crm-ico--sm") +
        "<span><strong>Scope " +
        esc(scopeInfo.label) +
        ":</strong> " +
        esc(scopeInfo.note) +
        "</span></div>" +
        '<div class="lb-crm-stats">' +
        statsHtml +
        "</div>" +
        renderTailoredPreview(mod) +
        '<div class="lb-crm-details">' +
        "<div>" +
        '<p class="lb-crm-subhead">Kemampuan Utama</p>' +
        '<ul class="lb-crm-caps">' +
        capsHtml +
        "</ul>" +
        "</div>" +
        "<div>" +
        '<p class="lb-crm-subhead">Terhubung Dengan</p>' +
        '<div class="lb-crm-conns">' +
        connsHtml +
        "</div>" +
        '<p class="lb-crm-footnote">Catatan: Angka di jendela ini adalah <strong>ilustrasi arsitektur CRM</strong>, bukan data penjualan live.</p>' +
        "</div>" +
        "</div>" +
        "</div>" +
        "</div>"
      );
    }

    function renderBridge() {
      return (
        '<div class="lb-crm-bridge">' +
        '<div class="lb-crm-bridge-row">' +
        '<img class="lb-crm-bridge-mascot" src="' +
        esc(IMG_BASE + "mascot.png") +
        '" alt="Maskot Pinguin Lemon Bread" width="58" height="58" loading="lazy" decoding="async" />' +
        '<div class="lb-crm-bridge-text">' +
        "<h4>Sudah Lihat Sistemnya? Coba Simulasi Kasir &amp; Tycoon 3D</h4>" +
        "<p>Bagian berikutnya adalah <strong>Cashier Mini-Game</strong> dan <strong>Tycoon 3D</strong> untuk pengalaman interaktif terpisah. Skor dan pesanan game tidak masuk ke database CRM asli.</p>" +
        "</div>" +
        "</div>" +
        '<a class="lb-crm-bridge-cta" href="#sec-games">Lanjut ke Games ' +
        icon("arrowDown", "lb-crm-ico--sm") +
        "</a>" +
        "</div>"
      );
    }

    function render(focusSelector) {
      wrapper.innerHTML =
        '<div class="lb-crm-tags">' +
        '<span class="lb-crm-tag lb-crm-tag--ink">' +
        icon("shield", "lb-crm-ico--sm") +
        " Aplikasi Operasional Nyata (Bukan Game)</span>" +
        '<span class="lb-crm-tag lb-crm-tag--lemon">11 Modul Terintegrasi</span>' +
        '<span class="lb-crm-tag lb-crm-tag--ice">Live · Demo · Strategi 2027-2028</span>' +
        "</div>" +
        renderSeparationCallout() +
        renderHighlights() +
        renderWorkflow() +
        renderFilterTabs() +
        '<div class="lb-crm-explorer">' +
        renderSidebar() +
        renderPreviewWindow() +
        "</div>" +
        renderBridge();

      if (focusSelector) {
        var nextFocus = wrapper.querySelector(focusSelector);
        if (nextFocus && typeof nextFocus.focus === "function") {
          nextFocus.focus();
        }
      }
    }

    function activateModule(moduleId, options) {
      var opts = options || {};
      var target = findModuleById(moduleId);
      if (!target) return;
      state.activeModuleId = target.id;
      if (state.activeGroup !== "All" && target.group !== state.activeGroup) {
        state.activeGroup = "All";
      }
      render(opts.focusSelector || null);
      if (opts.scrollPreview) {
        var win = wrapper.querySelector(".lb-crm-window");
        if (win) {
          var rect = win.getBoundingClientRect();
          if (rect.top > window.innerHeight * 0.72 || rect.bottom < 80) {
            win.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        }
      }
    }

    wrapper.addEventListener("click", function (e) {
      var groupBtn = e.target.closest("[data-lb-crm-group]");
      if (groupBtn) {
        var nextGroup = groupBtn.getAttribute("data-lb-crm-group");
        state.activeGroup = nextGroup;
        if (nextGroup !== "All") {
          var activeMod = findModuleById(state.activeModuleId);
          if (activeMod.group !== nextGroup) {
            var firstInGroup = MODULES.find(function (m) {
              return m.group === nextGroup;
            });
            if (firstInGroup) state.activeModuleId = firstInGroup.id;
          }
        }
        render('[data-lb-crm-group="' + nextGroup + '"]');
        return;
      }

      var modBtn = e.target.closest("[data-lb-crm-mod]");
      if (modBtn) {
        var modId = modBtn.getAttribute("data-lb-crm-mod");
        activateModule(modId, {
          focusSelector: '[data-lb-crm-mod="' + modId + '"]',
        });
        return;
      }

      var stepBtn = e.target.closest("[data-lb-crm-step]");
      if (stepBtn) {
        var stepModId = stepBtn.getAttribute("data-lb-crm-step");
        activateModule(stepModId, {
          scrollPreview: true,
        });
        return;
      }

      var jumpBtn = e.target.closest("[data-lb-crm-jump]");
      if (jumpBtn) {
        var jumpId = jumpBtn.getAttribute("data-lb-crm-jump");
        activateModule(jumpId, {
          focusSelector: "#lb-crm-tab-" + jumpId,
          scrollPreview: true,
        });
        return;
      }

      var scopeBtn = e.target.closest("[data-lb-crm-scope]");
      if (scopeBtn) {
        var nextScope = scopeBtn.getAttribute("data-lb-crm-scope");
        if (SCOPE_META[nextScope]) {
          state.activeScope = nextScope;
          render('[data-lb-crm-scope="' + nextScope + '"]');
        }
      }
    });

    wrapper.addEventListener("keydown", function (e) {
      var tab = e.target.closest('[role="tab"]');
      if (!tab) return;

      var isGroupTab = tab.hasAttribute("data-lb-crm-group");
      var isModTab = tab.hasAttribute("data-lb-crm-mod");
      if (!isGroupTab && !isModTab) return;

      var selector = isGroupTab ? "[data-lb-crm-group]" : "[data-lb-crm-mod]";
      var tabs = Array.prototype.slice.call(wrapper.querySelectorAll(selector));
      var idx = tabs.indexOf(tab);
      if (idx === -1) return;

      var nextIdx = idx;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        nextIdx = (idx + 1) % tabs.length;
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        nextIdx = (idx - 1 + tabs.length) % tabs.length;
      } else if (e.key === "Home") {
        nextIdx = 0;
      } else if (e.key === "End") {
        nextIdx = tabs.length - 1;
      } else {
        return;
      }

      e.preventDefault();
      var targetTab = tabs[nextIdx];
      targetTab.click();
    });

    render(null);
  };
})();
