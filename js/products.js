/**
 * ============================================================================
 * DATA KATALOG PRODUK RESMI TERPUSAT - PT. BAMBU WULUNG ART
 * ============================================================================
 * Berisi 69 produk resmi dari Daftar Nama Produk & Harga PT. Bambu Wulung Art
 * (Slawi, Kabupaten Tegal, Jawa Tengah).
 *
 * PANDUAN MEMPERBARUI KATALOG:
 * 1. Menambah produk baru: tambahkan objek baru ke array `PRODUCTS_DATA`
 *    dengan `id` unik (huruf kecil + tanda hubung).
 * 2. Mengganti foto produk: simpan foto di `assets/images/products/` lalu
 *    perbarui properti `image`.
 * 3. Memperbarui harga: ubah `price` dan pastikan `priceConfirmed: true`.
 *    Jika harga bersifat custom/menyesuaikan pesanan, isi `price: ""` dan
 *    `priceConfirmed: false` agar tampil "Hubungi via WA".
 * 4. Kategori yang tersedia: "Furnitur", "Gazebo", "Konstruksi", "Lainnya".
 * ============================================================================
 */

const PRODUCT_CATEGORIES = [
  { id: "Semua Produk", label: "Semua Produk" },
  { id: "Gazebo", label: "Gazebo" },
  { id: "Furnitur", label: "Furnitur" },
  { id: "Konstruksi", label: "Konstruksi" },
  { id: "Pyan & Plafon", label: "Pyan & Plafon" },
  { id: "Souvenir", label: "Souvenir" },
  { id: "Lainnya", label: "Lainnya" }
];

// ID 4 Produk Unggulan yang ditampilkan di Halaman Utama (1 Gazebo, 1 Furnitur, 1 Konstruksi, 1 Souvenir)
const FEATURED_PRODUCT_IDS = [
  "gazebo-bambu-2x2",
  "kursi-bambu-1-set",
  "rumah-bambu-omah-bambu",
  "peci-bambu"
];

const PRODUCTS_DATA = [
  {
    id: "rumah-bambu-omah-bambu",
    name: "Rumah Bambu (Omah Bambu)",
    category: "Konstruksi",
    image: "assets/images/products/rumah-bambu.jpg",
    imageAlt: "Rumah Bambu (Omah Bambu) karya PT. Bambu Wulung Art",
    description:
      "Konstruksi rumah bambu tradisional (Omah Bambu) bernuansa alami dan kokoh. Ukuran, tata ruang, spesifikasi material, serta lokasi pemasangan dapat disesuaikan dengan kebutuhan melalui konsultasi langsung bersama pemilik.",
    specifications: [
      { label: "Kategori", value: "Konstruksi Bangunan Bambu" },
      { label: "Material Utama", value: "Bambu pilihan & rangka konstruksi bambu" },
      { label: "Harga", value: "Custom (menyesuaikan ukuran & spesifikasi via WA)" },
      { label: "Pengerjaan", value: "Pengrajin PT. Bambu Wulung Art, Slawi, Tegal" }
    ],
    price: "",
    priceConfirmed: false,
    availability: "Pemesanan custom — konsultasi ukuran & lokasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "pagar-bambu-sasak-bambu",
    name: "Pagar Bambu (Sasak Bambu)",
    category: "Konstruksi",
    image: "assets/images/products/pagar-bambu.jpg",
    imageAlt: "Pagar Bambu Sasak Bambu karya PT. Bambu Wulung Art",
    description:
      "Pagar bambu model sasak bambu yang rapi, kokoh, dan bernuansa alami untuk pembatas halaman rumah, taman, kafe, maupun area wisata.",
    specifications: [
      { label: "Kategori", value: "Konstruksi & Pembatas Area" },
      { label: "Model", value: "Pagar bambu / Sasak bambu" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konsultasi ukuran & pemasangan via WhatsApp" }
    ],
    price: "Rp 200.000",
    priceConfirmed: false,
    availability: "Tersedia / Pesan buat sesuai kebutuhan — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "gazebo-wisata",
    name: "Gazebo Wisata",
    category: "Gazebo",
    image: "assets/images/products/Gazebo-wisata.jpg",
    imageAlt: "Gazebo Wisata karya PT. Bambu Wulung Art",
    description:
      "Gazebo bambu yang dirancang khusus untuk kawasan objek wisata, taman rekreasi, maupun area bersantai luar ruangan. Desain, jumlah unit, dan spesifikasi dapat disesuaikan dengan kebutuhan lokasi.",
    specifications: [
      { label: "Kategori", value: "Gazebo & Saung Wisata" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Harga", value: "Custom (menyesuaikan ukuran, jumlah unit & lokasi)" },
      { label: "Pengerjaan", value: "Pengrajin PT. Bambu Wulung Art, Slawi, Tegal" }
    ],
    price: "",
    priceConfirmed: false,
    availability: "Pemesanan custom — konsultasi ukuran & lokasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "bambu-tali-super",
    name: "Bambu Tali Super",
    category: "Lainnya",
    image: "assets/images/products/Bambu-Tali-super.jpg",
    imageAlt: "Bambu Tali Super berkualitas dari PT. Bambu Wulung Art",
    description:
      "Batang bambu tali kualitas super yang lentur dan kuat, cocok digunakan untuk bahan kerajinan, anyaman, konstruksi ringan, maupun kebutuhan proyek bambu lainnya.",
    specifications: [
      { label: "Jenis Bambu", value: "Bambu Tali (Apus) kualitas super" },
      { label: "Kegunaan", value: "Kerajinan, anyaman, dan bahan konstruksi" },
      { label: "Pemesanan", value: "Konfirmasi stok & jumlah kebutuhan via WhatsApp" }
    ],
    price: "Rp 15.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi ketersediaan stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "grandhouse-bambu",
    name: "Greenhouse Bambu",
    category: "Konstruksi",
    image: "assets/images/products/Grandhouse-Bambu.jpg",
    imageAlt: "Greenhouse Bambu karya PT. Bambu Wulung Art",
    description:
      "Konstruksi greenhouse (rumah tanaman) berbahan rangka bambu yang kuat dan ekonomis untuk budidaya pertanian, hortikultura, dan pembibitan tanaman.",
    specifications: [
      { label: "Kategori", value: "Konstruksi Pertanian Bambu" },
      { label: "Material Utama", value: "Rangka bambu pilihan" },
      { label: "Pemesanan", value: "Diskusi luas lahan & spesifikasi via WhatsApp" }
    ],
    price: "Rp 300.000",
    priceConfirmed: false,
    availability: "Tersedia / Pesan buat sesuai kebutuhan — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "bambu-petung-super",
    name: "Bambu Petung Super (Jos Gandos)",
    category: "Lainnya",
    image: "assets/images/products/Bambu-Petung-Super.jpg",
    imageAlt: "Bambu Petung Super berkualitas dari PT. Bambu Wulung Art",
    description:
      "Bambu petung pilihan berkualitas super berdiameter besar dan berdinding tebal, ideal untuk tiang utama gazebo, rangka rumah bambu, maupun konstruksi berat.",
    specifications: [
      { label: "Jenis Bambu", value: "Bambu Petung Super" },
      { label: "Karakter", value: "Besar, tebal, dan kuat untuk struktur utama" },
      { label: "Pemesanan", value: "Konfirmasi stok & pengiriman via WhatsApp" }
    ],
    price: "Rp 100.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi ketersediaan stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "tirai-bambu-wulung",
    name: "Tirai Bambu Wulung",
    category: "Furnitur",
    image: "assets/images/products/Tirai-bambu-wulung.jpg",
    imageAlt: "Tirai Bambu Wulung alami karya PT. Bambu Wulung Art",
    description:
      "Tirai (krey) dari bilah bambu wulung pilihan untuk peneduh teras, beranda, gazebo, atau warung dari terik matahari dan tampias hujan sekaligus menghadirkan kesan etnik alami.",
    specifications: [
      { label: "Material Utama", value: "Bambu wulung pilihan" },
      { label: "Fungsi", value: "Peneduh teras, gazebo, dan jendela luar" },
      { label: "Pemesanan", value: "Konfirmasi ukuran & stok via WhatsApp" }
    ],
    price: "Rp 250.000",
    priceConfirmed: false,
    availability: "Tersedia / Pesan buat — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "gapura-bambu",
    name: "Gapura Bambu",
    category: "Konstruksi",
    image: "assets/images/products/GAPURA-BAMBU.jpg",
    imageAlt: "Gapura Bambu karya PT. Bambu Wulung Art",
    description:
      "Konstruksi gapura berbahan bambu dengan tampilan megah dan artistik untuk pintu masuk desa wisata, kawasan kuliner, acara budaya, maupun area perumahan bernuansa alam.",
    specifications: [
      { label: "Kategori", value: "Konstruksi Gapura Bambu" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konsultasi ukuran & lokasi pemasangan via WhatsApp" }
    ],
    price: "Rp 5.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Pre-Order) — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "saung-limasan",
    name: "Saung Limasan",
    category: "Gazebo",
    image: "assets/images/products/Saung-limasan.jpg",
    imageAlt: "Saung Limasan karya PT. Bambu Wulung Art",
    description:
      "Saung bambu bergaya atap limasan tradisional yang teduh dan fungsional untuk halaman rumah, kebun, kolam ikan, maupun tempat bersantai keluarga.",
    specifications: [
      { label: "Model", value: "Saung Atap Limasan" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konfirmasi ukuran & pemasangan via WhatsApp" }
    ],
    price: "Rp 1.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Pre-Order) — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "welit-bulung",
    name: "Welit Bulung",
    category: "Konstruksi",
    image: "assets/images/products/Welit-Bulung.jpg",
    imageAlt: "Welit Bulung bahan atap tradisional dari PT. Bambu Wulung Art",
    description:
      "Atap welit (daun rumbia/bulung) tradisional yang sejuk dan alami, cocok untuk penutup atap saung, gazebo bambu, maupun bangunan bergaya pedesaan.",
    specifications: [
      { label: "Kategori", value: "Material Atap Tradisional" },
      { label: "Kegunaan", value: "Atap saung, gazebo, dan rumah bambu" },
      { label: "Pemesanan", value: "Konfirmasi jumlah lembar & stok via WhatsApp" }
    ],
    price: "Rp 5.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "rumah-kayu-antik",
    name: "Rumah Kayu Antik",
    category: "Konstruksi",
    image: "assets/images/products/Rumah-kayu-antik.jpg",
    imageAlt: "Rumah Kayu Antik karya PT. Bambu Wulung Art",
    description:
      "Konstruksi rumah kayu bergaya antik klasik dengan pengerjaan detail oleh pengrajin lokal, menghadirkan karakter tradisional yang kuat dan bernilai seni tinggi.",
    specifications: [
      { label: "Kategori", value: "Konstruksi Rumah Kayu" },
      { label: "Material Utama", value: "Kayu pilihan bergaya antik" },
      { label: "Pemesanan", value: "Konsultasi desain, ukuran & lokasi via WhatsApp" }
    ],
    price: "Rp 100.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Pre-Order) — konsultasi langsung via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "gapura-majapahit",
    name: "Gapura Majapahit (Budaya Indonesia)",
    category: "Konstruksi",
    image: "assets/images/products/GAPURA-MAJAPAHIT.jpg",
    imageAlt: "Gapura Majapahit Budaya Indonesia karya PT. Bambu Wulung Art",
    description:
      "Konstruksi gapura monumental bergaya arsitektur Majapahit yang kaya nilai budaya Indonesia, cocok untuk gerbang destinasi wisata, kawasan heritage, maupun fasilitas publik.",
    specifications: [
      { label: "Kategori", value: "Konstruksi Gapura Budaya" },
      { label: "Gaya Arsitektur", value: "Gapura Majapahit (Budaya Indonesia)" },
      { label: "Pemesanan", value: "Konsultasi ukuran & lokasi pemasangan via WhatsApp" }
    ],
    price: "Rp 70.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Pre-Order) — konsultasi langsung via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "gazebo-bambu-2x2",
    name: "Gazebo Bambu (Uk 2 m x 2 m)",
    category: "Gazebo",
    image: "assets/images/products/Gazebo-bambu.jpg",
    imageAlt: "Gazebo Bambu ukuran 2 m x 2 m karya PT. Bambu Wulung Art",
    description:
      "Gazebo bambu ukuran 2 m x 2 m yang nyaman untuk bersantai bersama keluarga di taman rumah, halaman belakang, maupun area usaha kuliner.",
    specifications: [
      { label: "Ukuran", value: "2 m x 2 m" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konfirmasi jadwal pengerjaan & pengiriman via WhatsApp" }
    ],
    price: "Rp 5.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Pre-Order) — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "kandang-kambing-modern",
    name: "Kandang Kambing Modern",
    category: "Konstruksi",
    image: "assets/images/products/KANDANG-KAMBING-MODERN.jpg",
    imageAlt: "Kandang Kambing Modern karya PT. Bambu Wulung Art",
    description:
      "Konstruksi kandang kambing modern sistem panggung yang rapi, kuat, dan berventilasi baik untuk mendukung pengelolaan peternakan yang bersih dan efisien.",
    specifications: [
      { label: "Kategori", value: "Konstruksi Peternakan" },
      { label: "Model", value: "Kandang kambing modern" },
      { label: "Pemesanan", value: "Konsultasi kapasitas & lokasi pemasangan via WhatsApp" }
    ],
    price: "Rp 70.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Pre-Order) — konsultasi langsung via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "gazebo-full-kayu-glugu",
    name: "Gazebo Full Kayu Glugu",
    category: "Gazebo",
    image: "assets/images/products/GAZEBO-FULL-KAYU-GLUGU.jpg",
    imageAlt: "Gazebo Full Kayu Glugu karya PT. Bambu Wulung Art",
    description:
      "Gazebo kokoh berbahan full kayu glugu (kayu kelapa tua pilihan) dengan serat kayu alami yang khas, tahan lama, dan elegan untuk taman maupun vila.",
    specifications: [
      { label: "Material Utama", value: "Full Kayu Glugu (Kayu Kelapa)" },
      { label: "Karakter", value: "Kokoh, serat alami khas, dan tahan lama" },
      { label: "Pemesanan", value: "Konfirmasi ukuran & pemasangan via WhatsApp" }
    ],
    price: "Rp 13.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Pre-Order) — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "greenhouse-bambu-melon",
    name: "Greenhouse Bambu (Untuk Melon dll)",
    category: "Konstruksi",
    image: "assets/images/products/GREND-HOUSE-BAMBU.jpg",
    imageAlt: "Greenhouse Bambu untuk budidaya melon karya PT. Bambu Wulung Art",
    description:
      "Paket konstruksi greenhouse bambu skala besar yang dirancang khusus untuk budidaya melon, sayuran hidroponik, maupun komoditas pertanian bernilai tinggi.",
    specifications: [
      { label: "Peruntukan", value: "Budidaya melon, hortikultura, dll" },
      { label: "Material Utama", value: "Konstruksi bambu struktural" },
      { label: "Pemesanan", value: "Konsultasi luas area & lokasi via WhatsApp" }
    ],
    price: "Rp 70.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Pre-Order) — konsultasi langsung via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "homestay-bambu",
    name: "Homestay Bambu",
    category: "Konstruksi",
    image: "assets/images/products/Home-stay-bambu.jpg",
    imageAlt: "Homestay Bambu karya PT. Bambu Wulung Art",
    description:
      "Bangunan homestay berbahan bambu yang hangat, estetik, dan nyaman untuk penginapan wisata alam, glamping, maupun vila pedesaan.",
    specifications: [
      { label: "Kategori", value: "Konstruksi Penginapan / Homestay" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konsultasi ukuran, denah & lokasi via WhatsApp" }
    ],
    price: "Rp 30.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Pre-Order) — konsultasi langsung via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "gazebo-tumpang-sari-kayu-ukir",
    name: "Gazebo Tumpang Sari (Kayu Ukir)",
    category: "Gazebo",
    image: "assets/images/products/Gazebo-Tumpang-sari.jpg",
    imageAlt: "Gazebo Tumpang Sari Kayu Ukir karya PT. Bambu Wulung Art",
    description:
      "Gazebo eksklusif bergaya tumpang sari dengan detail kayu ukir tradisional yang mewah, cocok untuk pendopo hunian, resort, maupun bangunan berkonsep budaya Jawa.",
    specifications: [
      { label: "Model", value: "Gazebo Tumpang Sari" },
      { label: "Material Utama", value: "Kayu ukir pilihan" },
      { label: "Pemesanan", value: "Konsultasi detail ukiran & lokasi via WhatsApp" }
    ],
    price: "Rp 150.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Pre-Order) — konsultasi langsung via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "gazebo-kayu-jati-dan-glugu",
    name: "Gazebo Kayu Jati dan Glugu",
    category: "Gazebo",
    image: "assets/images/products/Gazebo-kayu-jati-dan-Glugu.jpg",
    imageAlt: "Gazebo Kayu Jati dan Glugu karya PT. Bambu Wulung Art",
    description:
      "Gazebo perpaduan kayu jati dan kayu glugu yang memadukan keindahan serat kayu alami dengan konstruksi kokoh untuk area taman maupun tempat usaha.",
    specifications: [
      { label: "Material Utama", value: "Perpaduan Kayu Jati & Kayu Glugu" },
      { label: "Karakter", value: "Kuat, estetik, dan bernuansa alami" },
      { label: "Pemesanan", value: "Konfirmasi ukuran & pemasangan via WhatsApp" }
    ],
    price: "Rp 15.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Pre-Order) — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "lukisan-bambu",
    name: "Lukisan Bambu",
    category: "Souvenir",
    image: "assets/images/products/LUKISAN-BAMBU.jpg",
    imageAlt: "Lukisan Bambu hiasan dinding karya PT. Bambu Wulung Art",
    description:
      "Karya seni lukisan bermedia bambu yang unik dan artistik sebagai hiasan dinding ruang tamu, kantor, kafe, maupun cendera mata khas pengrajin lokal.",
    specifications: [
      { label: "Kategori", value: "Dekorasi & Karya Seni Bambu" },
      { label: "Material Utama", value: "Media bambu pilihan" },
      { label: "Pemesanan", value: "Konfirmasi motif & stok via WhatsApp" }
    ],
    price: "Rp 350.000",
    priceConfirmed: false,
    availability: "Tersedia / Pesan buat — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "peci-bambu",
    name: "Peci Bambu",
    category: "Souvenir",
    image: "assets/images/products/PECI-BAMBU.jpg",
    imageAlt: "Peci Bambu anyaman tangan karya PT. Bambu Wulung Art",
    description:
      "Peci berbahan anyaman bambu halus yang ringan, sejuk saat dikenakan, dan tampil unik dengan sentuhan kearifan kerajinan tradisional.",
    specifications: [
      { label: "Material Utama", value: "Anyaman bambu halus" },
      { label: "Karakter", value: "Ringan, berpori alami, dan nyaman dipakai" },
      { label: "Pemesanan", value: "Konfirmasi ukuran peci & stok via WhatsApp" }
    ],
    price: "Rp 150.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi ukuran & stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "paket-tumbler-dan-mug-bambu",
    name: "Paket Tumbler dan Mug Bambu",
    category: "Souvenir",
    image: "assets/images/products/PAKET-TUMBLER-DAN-MUG-BAMBU.jpg",
    imageAlt: "Paket Tumbler dan Mug Bambu karya PT. Bambu Wulung Art",
    description:
      "Paket perlengkapan minum alami berupa tumbler dan mug berbahan bambu yang ramah lingkungan, cocok untuk pemakaian pribadi, hadiah, maupun souvenir acara.",
    specifications: [
      { label: "Isi Paket", value: "Tumbler dan Mug Bambu" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Tersedia pembelian satuan maupun jumlah banyak via WA" }
    ],
    price: "Rp 75.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "lampion-bambu-hiasan-rumah",
    name: "Lampion Bambu (Hiasan Rumah)",
    category: "Furnitur",
    image: "assets/images/products/LAMPIONS-BAMBU.jpg",
    imageAlt: "Lampion Bambu Hiasan Rumah karya PT. Bambu Wulung Art",
    description:
      "Lampion hias berbahan bambu untuk pencahayaan dekoratif ruang tamu, teras, gazebo, atau kafe yang memancarkan suasana hangat dan estetik.",
    specifications: [
      { label: "Fungsi", value: "Lampion & lampu hias rumah" },
      { label: "Material Utama", value: "Kerajinan bambu pilihan" },
      { label: "Pemesanan", value: "Konfirmasi model & stok via WhatsApp" }
    ],
    price: "Rp 150.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "kursi-bambu",
    name: "Kursi Bambu",
    category: "Furnitur",
    image: "assets/images/products/KURSI-BAMBU.jpg",
    imageAlt: "Kursi Bambu karya PT. Bambu Wulung Art",
    description:
      "Furnitur kursi bambu buatan pengrajin lokal yang kuat, nyaman diduduki, dan cocok menghiasi ruang tamu, teras rumah, maupun tempat usaha bernuansa tradisional.",
    specifications: [
      { label: "Kategori", value: "Furnitur Bambu" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konfirmasi ketersediaan & pengiriman via WhatsApp" }
    ],
    price: "Rp 1.500.000",
    priceConfirmed: false,
    availability: "Tersedia / Pesan buat — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "mug-bambu",
    name: "Mug Bambu",
    category: "Souvenir",
    image: "assets/images/products/MUEG-BAMBU.jpg",
    imageAlt: "Mug Bambu alami karya PT. Bambu Wulung Art",
    description:
      "Mug minum unik berbahan bambu alami dengan pegangan nyaman dan tampilan etnik, cocok untuk koleksi pribadi, kafe tradisional, maupun hadiah.",
    specifications: [
      { label: "Kategori", value: "Peralatan Minum & Kerajinan Bambu" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konfirmasi stok & pemesanan via WhatsApp" }
    ],
    price: "Rp 75.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "gazebo-atap-ijuk-paranet-2x2",
    name: "Gazebo Atap Ijuk Paranet (Bambu Wulung Uk 2 x 2)",
    category: "Gazebo",
    image: "assets/images/products/GAZEBO-ATAP-IJUK-PARANET.jpg",
    imageAlt: "Gazebo Atap Ijuk Paranet Bambu Wulung ukuran 2 x 2 karya PT. Bambu Wulung Art",
    description:
      "Gazebo berbahan bambu wulung ukuran 2 m x 2 m dengan kombinasi atap ijuk dan lapisan paranet yang teduh, tahan cuaca, serta bernuansa alami.",
    specifications: [
      { label: "Ukuran", value: "2 m x 2 m" },
      { label: "Material Utama", value: "Bambu wulung" },
      { label: "Atap", value: "Atap ijuk & paranet" },
      { label: "Pemesanan", value: "Konfirmasi pemasangan & pengiriman via WhatsApp" }
    ],
    price: "Rp 5.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Pre-Order) — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "keranjang-bambu",
    name: "Keranjang Bambu",
    category: "Souvenir",
    image: "assets/images/products/KERANJANG-BAMBU.jpg",
    imageAlt: "Keranjang Bambu anyaman tangan karya PT. Bambu Wulung Art",
    description:
      "Keranjang anyaman bambu serbaguna yang ringan, ramah lingkungan, dan kuat untuk wadah buah, bingkisan, maupun kebutuhan rumah tangga sehari-hari.",
    specifications: [
      { label: "Material Utama", value: "Anyaman bambu alami" },
      { label: "Fungsi", value: "Wadah serbaguna & kemasan alami" },
      { label: "Pemesanan", value: "Konfirmasi stok & jumlah pesanan via WhatsApp" }
    ],
    price: "Rp 15.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "mushola-gazebo-6x7",
    name: "Mushola Gazebo (Uk 6 x 7)",
    category: "Gazebo",
    image: "assets/images/products/MUSHOLA-GAZEBO.jpg",
    imageAlt: "Mushola Gazebo ukuran 6 x 7 karya PT. Bambu Wulung Art",
    description:
      "Bangunan mushola berkonsep gazebo berukuran luas 6 m x 7 m yang sejuk dan nyaman, ideal untuk fasilitas ibadah di area wisata, rumah makan, maupun lingkungan terbuka.",
    specifications: [
      { label: "Ukuran", value: "6 m x 7 m" },
      { label: "Peruntukan", value: "Mushola area wisata, kafe, & taman" },
      { label: "Pemesanan", value: "Konsultasi lokasi & pemasangan via WhatsApp" }
    ],
    price: "Rp 15.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Pre-Order) — konsultasi langsung via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "paket-grandhouse-bambu-m2",
    name: "Paket Greenhouse Bambu (/m²)",
    category: "Konstruksi",
    image: "assets/images/products/Paket-Greenhouse-Bambu-m2.jpg",
    imageAlt: "Paket Greenhouse Bambu per meter persegi PT. Bambu Wulung Art",
    description:
      "Paket pengerjaan konstruksi greenhouse bambu dengan perhitungan harga per meter persegi (/m²), fleksibel menyesuaikan luas lahan pertanian atau pembibitan Anda.",
    specifications: [
      { label: "Satuan Harga", value: "Per meter persegi (/m²)" },
      { label: "Material Utama", value: "Rangka konstruksi bambu pilihan" },
      { label: "Pemesanan", value: "Konsultasi luas lahan & RAB via WhatsApp" }
    ],
    price: "Rp 300.000 /m²",
    priceConfirmed: false,
    availability: "Pesan buat — konsultasi luas lahan via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "paket-wisata-desa-religi",
    name: "Paket Wisata Desa Religi (Saung, Gazebo, Hall)",
    category: "Konstruksi",
    image: "assets/images/products/PAKET-WISATA-DESA-RELIGI.jpg",
    imageAlt: "Paket Wisata Desa Religi berupa saung, gazebo, dan hall karya PT. Bambu Wulung Art",
    description:
      "Paket lengkap pembangunan fasilitas wisata desa religi berbahan bambu mencakup saung, gazebo, dan hall serbaguna dengan rancangan menyeluruh dan harmonis.",
    specifications: [
      { label: "Cakupan Paket", value: "Saung, Gazebo, dan Hall" },
      { label: "Peruntukan", value: "Pengembangan kawasan wisata desa religi" },
      { label: "Pemesanan", value: "Konsultasi survei lokasi & detail paket via WhatsApp" }
    ],
    price: "Rp 150.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Proyek) — konsultasi langsung via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "paket-wisata-desa-14-unit",
    name: "Paket Wisata Desa (Bambu Wulung 14 Unit)",
    category: "Konstruksi",
    image: "assets/images/products/PAKET-WISATA-DESA.jpg",
    imageAlt: "Paket Wisata Desa Bambu Wulung 14 unit karya PT. Bambu Wulung Art",
    description:
      "Paket pembangunan kawasan wisata desa terdiri dari 14 unit bangunan/saung berbahan bambu wulung yang serasi, kokoh, dan siap menunjang daya tarik destinasi wisata.",
    specifications: [
      { label: "Spesifikasi", value: "Bambu wulung — 14 unit" },
      { label: "Peruntukan", value: "Kawasan wisata desa & taman kuliner" },
      { label: "Pemesanan", value: "Konsultasi denah & jadwal proyek via WhatsApp" }
    ],
    price: "Rp 150.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Proyek) — konsultasi langsung via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "paket-gazebo-untuk-wisata",
    name: "Paket Gazebo untuk Wisata (Gazebo & Saung)",
    category: "Gazebo",
    image: "assets/images/products/PAKET-GAZEBO-UNTUK-WISATA.jpg",
    imageAlt: "Paket Gazebo dan Saung untuk Wisata karya PT. Bambu Wulung Art",
    description:
      "Paket lengkap gazebo dan saung bambu skala kawasan wisata untuk tempat istirahat pengunjung, area makan keluarga, serta spot santai bernuansa alam.",
    specifications: [
      { label: "Cakupan Paket", value: "Gazebo dan Saung untuk area wisata" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konsultasi jumlah unit & lokasi via WhatsApp" }
    ],
    price: "Rp 200.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Proyek) — konsultasi langsung via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "souvenir-bambu",
    name: "Souvenir Bambu",
    category: "Souvenir",
    image: "assets/images/products/Sovenir-bambu.jpg",
    imageAlt: "Souvenir Bambu kerajinan tangan karya PT. Bambu Wulung Art",
    description:
      "Karya souvenir kerajinan bambu buatan pengrajin lokal yang bernilai estetika, cocok sebagai cendera mata instansi, hadiah spesial, maupun pajangan etnik.",
    specifications: [
      { label: "Kategori", value: "Souvenir & Cendera Mata Bambu" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konfirmasi model & stok via WhatsApp" }
    ],
    price: "Rp 750.000",
    priceConfirmed: false,
    availability: "Tersedia / Pesan buat — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "kincir-bambu",
    name: "Kincir Bambu",
    category: "Lainnya",
    image: "assets/images/products/Kincir-Bambu.jpg",
    imageAlt: "Kincir Bambu dekorasi taman dan kolam karya PT. Bambu Wulung Art",
    description:
      "Kincir air dekoratif berbahan bambu yang menghadirkan nuansa pedesaan asri dan suara gemericik air alami untuk kolam ikan, taman rumah, maupun restoran.",
    specifications: [
      { label: "Kategori", value: "Dekorasi Taman & Kolam" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konfirmasi ukuran & stok via WhatsApp" }
    ],
    price: "Rp 650.000",
    priceConfirmed: false,
    availability: "Tersedia / Pesan buat — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "pyan-plafon-motif-model-jeblos",
    name: "Pyan Plafon Motif Model Jeblos",
    category: "Pyan & Plafon",
    image: "assets/images/products/Plafon-model-jeblos.jpg",
    imageAlt: "Pyan Plafon Motif Model Jeblos dari kulit bambu karya PT. Bambu Wulung Art",
    description:
      "Pyan plafon kulit bambu bermotif dengan model jeblos yang menghadirkan tampilan langit-langit ruangan yang unik, hangat, dan berkarakter tradisional.",
    specifications: [
      { label: "Jenis", value: "Pyan / Plafon Kulit Bambu" },
      { label: "Model", value: "Motif Model Jeblos" },
      { label: "Pemesanan", value: "Konfirmasi kebutuhan luas & pemasangan via WhatsApp" }
    ],
    price: "Rp 150.000",
    priceConfirmed: false,
    availability: "Tersedia / Pesan buat — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "plafon-model-jeblos-motif",
    name: "Plafon Model Jeblos Motif",
    category: "Pyan & Plafon",
    image: "assets/images/products/Plafon-model-jeblos-motif.jpg",
    imageAlt: "Plafon Model Jeblos Motif karya PT. Bambu Wulung Art",
    description:
      "Varian pyan plafon kulit bambu model jeblos bermotif anyaman artistik untuk memperindah langit-langit rumah, pendopo, gazebo, maupun kafe.",
    specifications: [
      { label: "Jenis", value: "Pyan / Plafon Kulit Bambu" },
      { label: "Model", value: "Model Jeblos Motif" },
      { label: "Pemesanan", value: "Konsultasi ukuran & pemasangan via WhatsApp" }
    ],
    price: "Rp 150.000",
    priceConfirmed: false,
    availability: "Tersedia / Pesan buat — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "plafon-model-jeblos-motif-emas",
    name: "Plafon Model Jeblos Motif Emas",
    category: "Pyan & Plafon",
    image: "assets/images/products/Plafon-model-jeblos-motif-emas.jpg",
    imageAlt: "Plafon Model Jeblos Motif Emas karya PT. Bambu Wulung Art",
    description:
      "Varian pyan plafon kulit bambu model jeblos dengan sentuhan motif bernuansa emas yang elegan untuk interior bernuansa klasik dan hangat.",
    specifications: [
      { label: "Jenis", value: "Pyan / Plafon Kulit Bambu" },
      { label: "Model", value: "Model Jeblos Motif Emas" },
      { label: "Pemesanan", value: "Konsultasi ukuran & pemasangan via WhatsApp" }
    ],
    price: "Rp 150.000",
    priceConfirmed: false,
    availability: "Tersedia / Pesan buat — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "lampion-bambu",
    name: "Lampion Bambu",
    category: "Furnitur",
    image: "assets/images/products/Lampion-bambu.jpg",
    imageAlt: "Lampion Bambu karya PT. Bambu Wulung Art",
    description:
      "Lampion gantung berbahan bambu buatan tangan yang cocok untuk menghangatkan suasana teras, gazebo, ruang makan, maupun kafe bergaya natural.",
    specifications: [
      { label: "Kategori", value: "Lampu & Pencahayaan Dekoratif" },
      { label: "Material Utama", value: "Anyaman & bilah bambu" },
      { label: "Pemesanan", value: "Konfirmasi stok & model via WhatsApp" }
    ],
    price: "Rp 100.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "plafon-motif-bintang-hitam-putih",
    name: "Plafon Motif Bintang Hitam Putih",
    category: "Pyan & Plafon",
    image: "assets/images/products/Plafon-motif-bintang-hitam-putih.jpg",
    imageAlt: "Plafon kulit bambu Motif Bintang Hitam Putih karya PT. Bambu Wulung Art",
    description:
      "Pyan plafon anyaman kulit bambu motif bintang hitam putih yang artistik dan kontras, memberikan aksen elegan pada langit-langit pendopo, rumah, atau ruang usaha.",
    specifications: [
      { label: "Jenis", value: "Pyan / Plafon Kulit Bambu" },
      { label: "Motif", value: "Bintang Hitam Putih" },
      { label: "Pemesanan", value: "Konfirmasi ukuran & pemasangan via WhatsApp" }
    ],
    price: "Rp 1.350.000",
    priceConfirmed: false,
    availability: "Tersedia / Pesan buat — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "plafon-motif-emas",
    name: "Plafon Motif Emas",
    category: "Pyan & Plafon",
    image: "assets/images/products/Plafon-motif-emas.jpg",
    imageAlt: "Plafon kulit bambu Motif Emas karya PT. Bambu Wulung Art",
    description:
      "Pyan plafon kulit bambu eksklusif bermotif nuansa emas yang menghadirkan kesan mewah dan tradisional untuk ruang utama maupun pendopo.",
    specifications: [
      { label: "Jenis", value: "Pyan / Plafon Kulit Bambu" },
      { label: "Motif", value: "Motif Emas" },
      { label: "Pemesanan", value: "Konsultasi ukuran & pemasangan via WhatsApp" }
    ],
    price: "Rp 1.350.000",
    priceConfirmed: false,
    availability: "Pesan buat — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "aksesoris-dan-souvenir-bambu",
    name: "Aksesoris dan Souvenir Bambu",
    category: "Souvenir",
    image: "assets/images/products/Aksesoris-dan-souvenir-bambu.jpg",
    imageAlt: "Aksesoris dan Souvenir Bambu karya PT. Bambu Wulung Art",
    description:
      "Rangkaian aksesoris dan souvenir kerajinan tangan berbahan bambu untuk kebutuhan cendera mata acara, bingkisan, maupun dekorasi ruangan.",
    specifications: [
      { label: "Kategori", value: "Aksesoris & Souvenir Bambu" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konfirmasi motif & stok via WhatsApp" }
    ],
    price: "Rp 300.000",
    priceConfirmed: false,
    availability: "Tersedia / Pesan buat — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "gazebo-kerucut-unit",
    name: "Gazebo Kerucut (Unit)",
    category: "Gazebo",
    image: "assets/images/products/Gazebo-kerucut.jpg",
    imageAlt: "Gazebo Kerucut per unit karya PT. Bambu Wulung Art",
    description:
      "Gazebo bambu beratap kerucut yang ikonik dan estetik, sangat cocok dijadikan titik fokus taman rumah, kafe luar ruangan, maupun area wisata.",
    specifications: [
      { label: "Model", value: "Gazebo Atap Kerucut (Unit)" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konfirmasi ukuran & pemasangan via WhatsApp" }
    ],
    price: "Rp 8.500.000",
    priceConfirmed: false,
    availability: "Pesan buat (Pre-Order) — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "lampu-bambu-pcs",
    name: "Lampu Bambu (Pcs)",
    category: "Furnitur",
    image: "assets/images/products/Lampu-bambu.jpg",
    imageAlt: "Lampu Bambu dekoratif per pcs karya PT. Bambu Wulung Art",
    description:
      "Lampu hias berbahan bambu buatan tangan yang memancarkan cahaya hangat dan eksotis, cocok untuk kamar tidur, sudut ruang tamu, teras, maupun restoran.",
    specifications: [
      { label: "Satuan", value: "Per Pcs" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konfirmasi model & stok via WhatsApp" }
    ],
    price: "Rp 150.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "gazebo-custom",
    name: "Gazebo (Custom)",
    category: "Gazebo",
    image: "assets/images/products/Gazebo-custom.jpg",
    imageAlt: "Gazebo Custom PT. Bambu Wulung Art",
    description:
      "Layanan pembuatan gazebo bambu dan kayu custom sesuai ukuran lahan, model atap, serta desain yang diinginkan pelanggan. Harga disesuaikan spesifikasi dan lokasi pemasangan.",
    specifications: [
      { label: "Kategori", value: "Gazebo Custom" },
      { label: "Desain & Ukuran", value: "Menyesuaikan permintaan pelanggan" },
      { label: "Harga", value: "Custom (konsultasi via WhatsApp)" }
    ],
    price: "",
    priceConfirmed: false,
    availability: "Pemesanan custom — konsultasi ukuran & lokasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "hamper-bambu",
    name: "Hamper Bambu",
    category: "Souvenir",
    image: "assets/images/products/Hamper-Bambu.jpg",
    imageAlt: "Hamper Bambu anyaman tangan karya PT. Bambu Wulung Art",
    description:
      "Keranjang hamper anyaman bambu yang cantik dan ramah lingkungan untuk kemasan parsel hari raya, hantaran, maupun bingkisan acara spesial.",
    specifications: [
      { label: "Kategori", value: "Kemasan & Anyaman Bambu" },
      { label: "Material Utama", value: "Anyaman bambu pilihan" },
      { label: "Pemesanan", value: "Tersedia satuan & jumlah banyak via WhatsApp" }
    ],
    price: "Rp 70.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "rantang-bambu",
    name: "Rantang Bambu",
    category: "Souvenir",
    image: "assets/images/products/Rantang-Bambu.jpg",
    imageAlt: "Rantang Bambu anyaman tradisional karya PT. Bambu Wulung Art",
    description:
      "Rantang susun anyaman bambu tradisional yang rapi dan estetik untuk wadah makanan, hantaran, maupun bingkisan bernuansa klasik nusantara.",
    specifications: [
      { label: "Kategori", value: "Wadah & Anyaman Bambu" },
      { label: "Material Utama", value: "Anyaman bambu alami" },
      { label: "Pemesanan", value: "Konfirmasi stok & jumlah pesanan via WhatsApp" }
    ],
    price: "Rp 70.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "keranjang-bambu-varian-2",
    name: "Keranjang Bambu (Varian Besar)",
    category: "Souvenir",
    image: "assets/images/products/Keranjang-bambu-varian-2.jpg",
    imageAlt: "Keranjang Bambu varian ukuran lebih besar PT. Bambu Wulung Art",
    description:
      "Keranjang anyaman bambu varian ukuran lebih besar untuk kebutuhan wadah penyimpanan, bingkisan, maupun perlengkapan rumah tangga berbahan alami.",
    specifications: [
      { label: "Material Utama", value: "Anyaman bambu alami" },
      { label: "Fungsi", value: "Wadah serbaguna & bingkisan" },
      { label: "Pemesanan", value: "Konfirmasi stok & jumlah pesanan via WhatsApp" }
    ],
    price: "Rp 25.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "saji-bambu",
    name: "Saji Bambu",
    category: "Souvenir",
    image: "assets/images/products/Saji-Bambu.jpg",
    imageAlt: "Saji Bambu tudung saji anyaman karya PT. Bambu Wulung Art",
    description:
      "Tudung saji anyaman bambu buatan pengrajin lokal yang rapi, awet, dan menghadirkan sentuhan tradisional yang hangat di meja makan Anda.",
    specifications: [
      { label: "Kategori", value: "Perlengkapan Meja Makan Bambu" },
      { label: "Material Utama", value: "Anyaman bambu alami" },
      { label: "Pemesanan", value: "Konfirmasi ukuran & stok via WhatsApp" }
    ],
    price: "Rp 70.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "sedotan-bambu-ramah-lingkungan",
    name: "Sedotan Bambu Ramah Lingkungan",
    category: "Souvenir",
    image: "assets/images/products/Sedotan-bambu-ramah-lingkungan.jpg",
    imageAlt: "Sedotan Bambu ramah lingkungan karya PT. Bambu Wulung Art",
    description:
      "Sedotan alami berbahan bambu yang ramah lingkungan, dapat digunakan berulang kali, dan cocok untuk kafe, restoran, maupun gaya hidup bebas plastik.",
    specifications: [
      { label: "Material Utama", value: "Bambu alami ramah lingkungan" },
      { label: "Kegunaan", value: "Pengganti sedotan plastik untuk rumah & kafe" },
      { label: "Pemesanan", value: "Tersedia pembelian eceran maupun grosir via WA" }
    ],
    price: "Rp 1.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "pyan-bambu-model-minimalis",
    name: "Pyan Bambu Model Minimalis",
    category: "Pyan & Plafon",
    image: "assets/images/products/Pyan-bambu-model-minimalis.jpg",
    imageAlt: "Pyan Bambu Model Minimalis karya PT. Bambu Wulung Art",
    description:
      "Pyan plafon kulit bambu bermotif minimalis yang bersih dan modern-tradisional, cocok untuk plafon rumah tinggal, kafe, maupun homestay.",
    specifications: [
      { label: "Jenis", value: "Pyan / Plafon Kulit Bambu" },
      { label: "Model", value: "Minimalis" },
      { label: "Pemesanan", value: "Konfirmasi ukuran & kebutuhan luas via WhatsApp" }
    ],
    price: "Rp 170.000",
    priceConfirmed: false,
    availability: "Tersedia / Pesan buat — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "besek-bambu",
    name: "Besek Bambu",
    category: "Souvenir",
    image: "assets/images/products/Besek.jpg",
    imageAlt: "Besek Bambu anyaman tradisional karya PT. Bambu Wulung Art",
    description:
      "Wadah besek anyaman bambu tradisional yang alami dan ramah lingkungan, ideal untuk kemasan makanan tradisional, daging kurban, hantaran, maupun katering.",
    specifications: [
      { label: "Material Utama", value: "Anyaman bambu alami" },
      { label: "Kegunaan", value: "Kemasan makanan tradisional & ramah lingkungan" },
      { label: "Pemesanan", value: "Melayani pesanan jumlah banyak via WhatsApp" }
    ],
    price: "Rp 3.500",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi stok & ukuran via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "gazebo-apung",
    name: "Gazebo Apung",
    category: "Gazebo",
    image: "assets/images/products/Gazebo-apung.jpg",
    imageAlt: "Gazebo Apung di atas air karya PT. Bambu Wulung Art",
    description:
      "Gazebo bambu konsep apung yang unik dan menawan untuk ditempatkan di atas kolam ikan, telaga, pemancingan, maupun destinasi wisata air.",
    specifications: [
      { label: "Model", value: "Gazebo Apung" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konsultasi ukuran & kondisi kolam via WhatsApp" }
    ],
    price: "Rp 7.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Pre-Order) — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "tumbler-bambu",
    name: "Tumbler Bambu",
    category: "Souvenir",
    image: "assets/images/products/Tumbler-bambu.jpg",
    imageAlt: "Tumbler Bambu elegan karya PT. Bambu Wulung Art",
    description:
      "Botol minum tumbler berlapis bambu alami yang elegan dan praktis dibawa bepergian, cocok untuk penggunaan harian maupun souvenir eksklusif.",
    specifications: [
      { label: "Kategori", value: "Peralatan Minum & Souvenir" },
      { label: "Material Luar", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konfirmasi stok & pemesanan via WhatsApp" }
    ],
    price: "Rp 200.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "gazebo-kerucut-model-2",
    name: "Gazebo Kerucut (Model 2)",
    category: "Gazebo",
    image: "assets/images/products/Gazebo-kerucut2.jpg",
    imageAlt: "Gazebo Kerucut Model 2 karya PT. Bambu Wulung Art",
    description:
      "Gazebo atap kerucut varian besar/khusus berbahan bambu pilihan dengan tampilan megah dan teduh untuk taman luas, restoran, maupun resort.",
    specifications: [
      { label: "Model", value: "Gazebo Kerucut (Varian 2)" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konfirmasi spesifikasi & pemasangan via WhatsApp" }
    ],
    price: "Rp 10.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Pre-Order) — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "mangkok-bambu",
    name: "Mangkok Bambu",
    category: "Souvenir",
    image: "assets/images/products/Mangkok-bambu.jpg",
    imageAlt: "Mangkok Bambu kerajinan alami karya PT. Bambu Wulung Art",
    description:
      "Mangkok saji unik berbahan bambu alami dengan pengerjaan halus, cocok untuk penyajian kuliner tradisional, properti foto, maupun peralatan makan etnik.",
    specifications: [
      { label: "Kategori", value: "Peralatan Makan Bambu" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konfirmasi stok & jumlah pesanan via WhatsApp" }
    ],
    price: "Rp 50.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "gazebo-bambu-wulung-2x2",
    name: "Gazebo Bambu Wulung Ukuran 2 m x 2 m",
    category: "Gazebo",
    image: "assets/images/products/Gazebo-Bambu-wulung-ukuran-2 meter-X-2-Meter.jpg",
    imageAlt: "Gazebo Bambu Wulung ukuran 2 meter x 2 meter karya PT. Bambu Wulung Art",
    description:
      "Gazebo berbahan bambu wulung berukuran 2 meter x 2 meter dengan warna cokelat alami khas bambu wulung yang kuat, rapi, dan nyaman untuk taman rumah.",
    specifications: [
      { label: "Ukuran", value: "2 meter x 2 meter" },
      { label: "Material Utama", value: "Bambu wulung pilihan" },
      { label: "Pemesanan", value: "Konfirmasi pengiriman & pemasangan via WhatsApp" }
    ],
    price: "Rp 5.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Pre-Order) — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "lampion-bambu-besar",
    name: "Lampion Bambu (Varian Besar)",
    category: "Furnitur",
    image: "assets/images/products/Lampion-bambu-besar.jpg",
    imageAlt: "Lampion Bambu varian besar karya PT. Bambu Wulung Art",
    description:
      "Lampion bambu varian lebih besar untuk penerangan dekoratif utama pada pendopo, lobi, gazebo luas, maupun ruang makan bergaya etnik.",
    specifications: [
      { label: "Kategori", value: "Lampu & Lampion Dekoratif" },
      { label: "Material Utama", value: "Kerajinan bambu pilihan" },
      { label: "Pemesanan", value: "Konfirmasi model & stok via WhatsApp" }
    ],
    price: "Rp 300.000",
    priceConfirmed: false,
    availability: "Tersedia / Pesan buat — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "lonceng-bambu-nada",
    name: "Lonceng Bambu Nada (Sunda, Jawa, Bali)",
    category: "Souvenir",
    image: "assets/images/products/Lonceng-Bambu-nada-(sunda,jawa,Bali).jpg",
    imageAlt: "Lonceng Bambu nada Sunda, Jawa, Bali karya PT. Bambu Wulung Art",
    description:
      "Lonceng angin (klintingan) berbahan bambu yang menghasilkan alunan nada khas Sunda, Jawa, dan Bali saat tertiup angin. Cocok digantung di teras atau gazebo.",
    specifications: [
      { label: "Pilihan Nada", value: "Sunda, Jawa, Bali" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konfirmasi pilihan nada & stok via WhatsApp" }
    ],
    price: "Rp 150.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "pancuran-bambu",
    name: "Pancuran Bambu",
    category: "Lainnya",
    image: "assets/images/products/Pancuran-bambu.jpg",
    imageAlt: "Pancuran Bambu untuk taman dan kolam karya PT. Bambu Wulung Art",
    description:
      "Pancuran air dekoratif berbahan bambu alami yang mempercantik kolam ikan dan taman rumah serta menghadirkan suasana tenang khas pedesaan.",
    specifications: [
      { label: "Kategori", value: "Dekorasi Taman & Kolam" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konfirmasi model & stok via WhatsApp" }
    ],
    price: "Rp 500.000",
    priceConfirmed: false,
    availability: "Tersedia / Pesan buat — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "gazebo-cafe-3x7",
    name: "Gazebo Cafe Uk 3 x 7",
    category: "Gazebo",
    image: "assets/images/products/Gazebo-Cafe-uk-3-x-7.jpg",
    imageAlt: "Gazebo Cafe ukuran 3 x 7 karya PT. Bambu Wulung Art",
    description:
      "Gazebo berukuran panjang 3 m x 7 m yang dirancang khusus untuk kebutuhan kafe, rumah makan, kedai kopi outdoor, maupun tempat kumpul rombongan.",
    specifications: [
      { label: "Ukuran", value: "3 m x 7 m" },
      { label: "Peruntukan", value: "Kafe, rumah makan, & area berkumpul" },
      { label: "Pemesanan", value: "Konfirmasi jadwal & pemasangan via WhatsApp" }
    ],
    price: "Rp 8.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Pre-Order) — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "tirai-bambu",
    name: "Tirai Bambu",
    category: "Furnitur",
    image: "assets/images/products/Tirai-Bambu.jpg",
    imageAlt: "Tirai Bambu alami karya PT. Bambu Wulung Art",
    description:
      "Tirai bambu alami yang praktis dan ekonomis untuk peneduh teras, balkon, jendela, maupun warung dari sinar matahari dan percikan hujan.",
    specifications: [
      { label: "Kategori", value: "Tirai & Perlengkapan Teras" },
      { label: "Material Utama", value: "Bilah bambu pilihan" },
      { label: "Pemesanan", value: "Konfirmasi ukuran & stok via WhatsApp" }
    ],
    price: "Rp 70.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "souvenir-bambu-2",
    name: "Souvenir Bambu 2",
    category: "Souvenir",
    image: "assets/images/products/Sovenir-bambu2.jpg",
    imageAlt: "Souvenir Bambu 2 karya PT. Bambu Wulung Art",
    description:
      "Souvenir kerajinan bambu mungil dan unik yang cocok sebagai buah tangan, cendera mata pernikahan, seminar, maupun acara komunitas.",
    specifications: [
      { label: "Kategori", value: "Souvenir & Cendera Mata" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Tersedia eceran & jumlah banyak via WhatsApp" }
    ],
    price: "Rp 50.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "kursi-bambu-santai",
    name: "Kursi Bambu Santai",
    category: "Furnitur",
    image: "assets/images/products/Kursi-Bambu-Santai.jpg",
    imageAlt: "Kursi Bambu Santai karya PT. Bambu Wulung Art",
    description:
      "Kursi santai satuan berbahan bambu yang ringan dan nyaman untuk bersantai di beranda rumah, taman, pinggir kolam, maupun sudut baca.",
    specifications: [
      { label: "Kategori", value: "Furnitur Kursi Santai" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konfirmasi stok & pengiriman via WhatsApp" }
    ],
    price: "Rp 250.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "gelas-bambu",
    name: "Gelas Bambu",
    category: "Souvenir",
    image: "assets/images/products/Gelas-Bambu.jpg",
    imageAlt: "Gelas Bambu alami karya PT. Bambu Wulung Art",
    description:
      "Gelas minum berbahan bambu alami dengan tekstur organik yang unik, cocok untuk penyajian minuman tradisional di rumah, kafe, maupun sebagai souvenir.",
    specifications: [
      { label: "Kategori", value: "Peralatan Minum Bambu" },
      { label: "Material Utama", value: "Bambu alami pilihan" },
      { label: "Pemesanan", value: "Konfirmasi stok & jumlah pesanan via WhatsApp" }
    ],
    price: "Rp 50.000",
    priceConfirmed: false,
    availability: "Tersedia — konfirmasi stok via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "plafon-model-jeblos-3",
    name: "Plafon Model Jeblos 3",
    category: "Pyan & Plafon",
    image: "assets/images/products/Model-jeblos-3.jpg",
    imageAlt: "Plafon Model Jeblos 3 karya PT. Bambu Wulung Art",
    description:
      "Pyan plafon kulit bambu model jeblos seri 3 dengan pola anyaman rapi untuk mempercantik interior bangunan tradisional maupun modern etnik.",
    specifications: [
      { label: "Jenis", value: "Pyan / Plafon Kulit Bambu" },
      { label: "Model", value: "Model Jeblos 3" },
      { label: "Pemesanan", value: "Konfirmasi ukuran & kebutuhan luas via WhatsApp" }
    ],
    price: "Rp 170.000",
    priceConfirmed: false,
    availability: "Tersedia / Pesan buat — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "gazebo-mushola-2x2",
    name: "Gazebo Mushola Uk 2 m x 2 m",
    category: "Gazebo",
    image: "assets/images/products/Gazebo-mushola-uk-2-m-x-2-m.jpg",
    imageAlt: "Gazebo Mushola ukuran 2 m x 2 m karya PT. Bambu Wulung Art",
    description:
      "Gazebo mushola ringkas berukuran 2 m x 2 m berbahan bambu yang tenang, sejuk, dan rapi untuk ruang ibadah pribadi di halaman rumah maupun tempat usaha.",
    specifications: [
      { label: "Ukuran", value: "2 m x 2 m" },
      { label: "Peruntukan", value: "Mushola taman / halaman" },
      { label: "Pemesanan", value: "Konfirmasi pengiriman & pemasangan via WhatsApp" }
    ],
    price: "Rp 8.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Pre-Order) — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "gazebo-ukuran-2x2",
    name: "Gazebo Ukuran 2 m x 2 m",
    category: "Gazebo",
    image: "assets/images/products/Gazebo-ukuran-2-m-x-2-m.jpg",
    imageAlt: "Gazebo ukuran 2 m x 2 m karya PT. Bambu Wulung Art",
    description:
      "Gazebo bambu ukuran standar 2 m x 2 m dengan konstruksi kokoh dan tampilan natural untuk memperindah halaman rumah, taman, atau area santai.",
    specifications: [
      { label: "Ukuran", value: "2 m x 2 m" },
      { label: "Material Utama", value: "Bambu pilihan" },
      { label: "Pemesanan", value: "Konfirmasi jadwal & pemasangan via WhatsApp" }
    ],
    price: "Rp 5.000.000",
    priceConfirmed: false,
    availability: "Pesan buat (Pre-Order) — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "plafon-model-biasa-motif-bintang-kejora",
    name: "Plafon Model Biasa Motif Bintang Kejora",
    category: "Pyan & Plafon",
    image: "assets/images/products/Model-Biasa-Motif-Bintang-Kejora.jpg",
    imageAlt: "Plafon kulit bambu Model Biasa Motif Bintang Kejora karya PT. Bambu Wulung Art",
    description:
      "Pyan plafon kulit bambu model biasa dengan motif anyaman Bintang Kejora yang klasik, rapi, dan ekonomis untuk hunian maupun bangunan wisata.",
    specifications: [
      { label: "Jenis", value: "Pyan / Plafon Kulit Bambu" },
      { label: "Motif", value: "Model Biasa Motif Bintang Kejora" },
      { label: "Pemesanan", value: "Konfirmasi ukuran & pemasangan via WhatsApp" }
    ],
    price: "Rp 100.000",
    priceConfirmed: false,
    availability: "Tersedia / Pesan buat — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  },
  {
    id: "kursi-bambu-1-set",
    name: "Kursi Bambu 1 Set",
    category: "Furnitur",
    image: "assets/images/products/Kursi-bambu-1-set.jpg",
    imageAlt: "Kursi Bambu 1 Set karya PT. Bambu Wulung Art",
    description:
      "Satu set lengkap kursi dan meja bambu buatan pengrajin lokal yang kokoh, nyaman, dan siap melengkapi ruang tamu, teras keluarga, maupun ruang tunggu bernuansa alami.",
    specifications: [
      { label: "Kategori", value: "Set Furnitur Bambu" },
      { label: "Komposisi", value: "1 Set Kursi & Meja Bambu" },
      { label: "Pemesanan", value: "Konfirmasi ketersediaan & pengiriman via WhatsApp" }
    ],
    price: "Rp 1.950.000",
    priceConfirmed: false,
    availability: "Tersedia / Pesan buat — konfirmasi via WhatsApp",
    availabilityConfirmed: true,
    isDemo: false
  }
];

/**
 * Mengambil seluruh daftar produk dari data terpusat.
 * @returns {Array<Object>}
 */
function getAllProducts() {
  return Array.isArray(PRODUCTS_DATA) ? PRODUCTS_DATA : [];
}

/**
 * Mencari satu produk berdasarkan ID.
 * @param {string} id
 * @returns {Object|null}
 */
function getProductById(id) {
  if (!id) return null;
  return getAllProducts().find((item) => item.id === id) || null;
}

/**
 * Memformat tampilan harga produk sesuai status konfirmasi pemilik.
 * @param {Object} product
 * @returns {{ text: string, isConfirmed: boolean }}
 */
function formatProductPrice(product) {
  const allowShowPrices =
    typeof SITE_CONFIG === "undefined" || SITE_CONFIG.showProductPrices !== false;

  if (
    allowShowPrices &&
    product &&
    product.priceConfirmed &&
    product.price &&
    product.price.trim() !== ""
  ) {
    return {
      text: product.price.trim(),
      isConfirmed: true
    };
  }
  return {
    text: "Hubungi via WA",
    isConfirmed: false
  };
}

/**
 * Mengambil produk unggulan untuk ditampilkan di halaman utama (Beranda).
 * @returns {Array<Object>}
 */
function getFeaturedProducts() {
  const all = getAllProducts();
  if (!Array.isArray(FEATURED_PRODUCT_IDS) || FEATURED_PRODUCT_IDS.length === 0) {
    return all.slice(0, 4);
  }
  const picked = FEATURED_PRODUCT_IDS.map((id) => getProductById(id)).filter(Boolean);
  return picked.length > 0 ? picked : all.slice(0, 4);
}
