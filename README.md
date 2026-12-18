# Website Profil & Katalog Digital — PT. Bambu Wulung Art

Website profil usaha dan katalog digital untuk **PT. Bambu Wulung Art**, UMKM kerajinan bambu lokal yang berlokasi di **Slawi, Kabupaten Tegal, Jawa Tengah**.

Website ini dikembangkan sebagai proyek kelompok mata kuliah **Kewirausahaan Digital** dengan ruang lingkup MVP yang terfokus pada penyajian profil usaha, katalog produk berbasis kategori, halaman detail produk, dan penghubung komunikasi langsung ke pemilik usaha melalui WhatsApp (tanpa sistem login, keranjang belanja, checkout, maupun pembayaran online).

---

## Teknologi yang Digunakan

- **HTML5** — Struktur semantik yang aksesibel.
- **CSS3** — Sistem warna berbasis CSS Variables, Flexbox/Grid, dan desain responsif (*mobile-first* & adaptif).
- **Vanilla JavaScript (ES6)** — Render katalog dinamis, filter kategori, halaman detail produk, fallback gambar, dan integrasi draf pesan WhatsApp tanpa framework berat atau database.

---

## Struktur Folder Proyek

```text
bambu-wulung-art/
├── index.html                  # Halaman utama (Hero, Keunggulan, Profil, Produk Unggulan, Cara Memesan, Kontak, Footer)
├── katalog.html                # Halaman katalog lengkap 69 produk dengan Search Bar & filter 6 kategori
├── detail-produk.html          # Halaman detail produk dinamis berdasarkan parameter ?id=
├── README.md                   # Panduan penggunaan, pengelolaan konten, dan deployment
├── DOKUMENTASI.md              # Catatan versi, daftar aset, status izin, konfirmasi mitra, dan hasil pengujian
│
├── assets/
│   ├── images/
│   │   ├── logo-bambu-wulung.svg          # Logo bersih untuk navbar & favicon
│   │   ├── logo-bambu-wulung-asli.jpg     # File referensi logo asli dari mitra
│   │   ├── placeholder-produk.svg         # Gambar fallback jika foto produk tidak ditemukan
│   │   ├── hero/
│   │   │   └── hero-gazebo.jpg            # Foto latar utama hero
│   │   ├── profile/
│   │   │   └── profil-kerajinan-bambu.jpg # Foto section Profil Usaha
│   │   └── products/                      # Foto-foto produk katalog resmi
│   └── icons/                             # Folder opsional untuk ikon tambahan
│
├── css/
│   ├── style.css               # Stylesheet utama & sistem warna (CSS variables)
│   ├── katalog.css             # Stylesheet khusus halaman katalog modern (search bar, garis & siluet bambu)
│   ├── detail.css              # Stylesheet khusus halaman detail produk
│   └── responsive.css          # Aturan responsif (desktop, tablet, mobile)
│
└── js/
    ├── config.js               # Konfigurasi terpusat (identitas, nomor WhatsApp, email, Instagram, Facebook)
    ├── products.js             # Data terpusat 69 produk resmi & daftar 4 produk unggulan beranda
    ├── main.js                 # Interaksi navbar, Floating Pill mobile nav, animasi bambu, kontak, footer & WA
    ├── katalog.js              # Logika search bar real-time, filter 6 kategori, dan muat bertahap katalog.html
    └── product-detail.js       # Pengelolaan tampilan detail produk dan produk terkait
```

---

## Cara Membuka & Menjalankan Website

Website ini **100% statis (HTML5, CSS3, Vanilla JavaScript)** tanpa framework, tanpa `npm install`, dan tanpa proses *build*.

### Apakah `index.html` Bisa Dibuka Langsung?
**Ya, bisa dibuka langsung!** Anda cukup mengekstrak file ZIP, lalu **klik ganda file `index.html`** di File Explorer / Finder. Seluruh halaman (*Beranda, Katalog 69 produk + Search Bar, Detail Produk, dan tombol WhatsApp*) langsung berjalan normal di browser (Chrome, Edge, Firefox, atau Safari) tanpa perintah terminal apa pun.

### Opsi Tambahan — Menjalankan dengan Server Lokal (Opsional)
Jika ingin membuka lewat alamat `http://localhost:8080` (misalnya untuk pengujian di jaringan lokal):
- **Menggunakan Python:** buka terminal di dalam folder proyek lalu jalankan:
  ```bash
  python -m http.server 8080
  ```
  Kemudian buka `http://localhost:8080` di browser. Tekan `Ctrl + C` untuk mematikan.
- **Menggunakan VS Code Live Server:** buka folder proyek di VS Code → klik kanan `index.html` → pilih **Open with Live Server**.

---

## Panduan Pengelolaan Konten

### 1. Cara Mengganti Logo
- Logo yang ditampilkan pada navbar menggunakan `assets/images/logo-bambu-wulung.svg`.
- Jika pemilik UMKM telah menyediakan file logo PNG/SVG transparan terbaru (tanpa nomor pribadi yang belum disetujui), simpan file tersebut di `assets/images/` (misalnya `assets/images/logo-bambu-wulung.png`).
- Perbarui atribut `src` pada tag `<img>` di dalam `<a class="navbar-brand">` pada `index.html` dan `detail-produk.html`.

### 2. Cara Mengganti Foto Produk, Hero, atau Profil
- Siapkan foto berformat `.jpg` atau `.webp` yang sudah dikompresi agar ringan (disarankan lebar 800–1200px, rasio 4:3 untuk produk dan profil, serta 16:9 untuk hero).
- Simpan foto produk ke dalam folder `assets/images/products/`.
- Untuk foto hero, ganti file `assets/images/hero/hero-gazebo.jpg`.
- Untuk foto profil usaha, ganti file `assets/images/profile/profil-kerajinan-bambu.jpg` dan hapus badge `"Foto Demonstrasi"` pada `index.html` bila sudah menggunakan dokumentasi asli.

### 3. Cara Memperbarui Katalog Produk & Produk Unggulan
Seluruh data 69 produk disimpan terpusat pada file **`js/products.js`** di dalam array `PRODUCTS_DATA`.

- **Mengubah 4 Produk Unggulan di Halaman Utama:** edit daftar ID pada `FEATURED_PRODUCT_IDS` di bagian atas `js/products.js`.
- **Menambah produk baru:** salin blok berikut ke dalam `PRODUCTS_DATA`:
```javascript
{
  id: "nama-unik-produk",            // Huruf kecil, gunakan tanda hubung (-), tanpa spasi
  name: "Nama Produk Resmi",
  category: "Souvenir",              // Pilihan: "Gazebo", "Furnitur", "Konstruksi", "Pyan & Plafon", "Souvenir", "Lainnya"
  image: "assets/images/products/nama-file-foto.jpg",
  imageAlt: "Deskripsi singkat foto produk untuk aksesibilitas",
  description: "Deskripsi lengkap mengenai kegunaan dan keunggulan produk.",
  specifications: [
    { label: "Material Utama", value: "Bambu wulung pilihan" },
    { label: "Ukuran", value: "Menyesuaikan permintaan" }
  ],
  price: "Rp 1.500.000",             // Kosongkan ("") dan set priceConfirmed: false agar tampil "Hubungi via WA"
  priceConfirmed: true,
  availability: "Tersedia / Pesan Buat (Pre-Order)",
  availabilityConfirmed: true,
  isDemo: false
}
```
- **Mengubah harga / deskripsi / menghapus produk:** edit atau hapus langsung objek produk di `js/products.js`. Halaman Beranda (`index.html`), Katalog (`katalog.html`), dan Detail Produk (`detail-produk.html`) akan otomatis menyesuaikan.

### 4. Cara Mengubah Nomor WhatsApp, Email, Alamat, & Tautan Toko / Media Sosial
Buka file **`js/config.js`**, lalu sesuaikan nilai pada objek `SITE_CONFIG`:
```javascript
// Pengaturan Tampilan Harga Produk
// false = seluruh harga disembunyikan (tampil "Hubungi via WA") sesuai permintaan mitra
// true  = tampilkan harga untuk produk yang memiliki priceConfirmed: true di js/products.js
showProductPrices: false,

// Nomor WhatsApp Resmi (angka 0 di depan diganti 62, tanpa '+' atau spasi)
whatsappNumber: "6285740795471",
whatsappDisplay: "0857 4079 5471 (Indra Era Vani)",
whatsappConfirmed: true,

// Alamat & Email Resmi
fullAddress: "Jl. Pemali, RT 2 RW 5 Dukuh Salam, Kec. Slawi, Kab. Tegal, Jawa Tengah",
email: "bambuwulungart@gmail.com",

// Tautan Media Sosial / Tautan Toko Online (Instagram, Facebook, Shopee, Tokopedia, dll.)
socialMedia: [
  {
    platform: "Instagram",
    handle: "@pusat_kerajinanbambuslawitegal",
    url: "https://www.instagram.com/pusat_kerajinanbambuslawitegal?jplx=MW9uc2tvYnFtcnh1ag=="
  },
  {
    platform: "Facebook",
    handle: "Indra Pyan Kulit Bambu",
    url: "https://www.facebook.com/indra.pyankulitbambu/"
  }
  // Anda bisa menambah tautan toko lain (misalnya Shopee / Tokopedia / Google Maps) di sini:
  // { platform: "Shopee", handle: "PT. Bambu Wulung Art", url: "https://shopee.co.id/..." }
]
```
Setiap perubahan di `js/config.js` langsung berlaku di section **Kontak**, **Footer**, dan seluruh tombol **WhatsApp** di ketiga halaman website.

---

## Cara Melakukan Deployment (Gratis)

Karena proyek ini murni HTML, CSS, dan JavaScript statis, website dapat di-deploy secara gratis melalui:

### 1. GitHub Pages
1. Unggah seluruh isi folder proyek ke repositori GitHub.
2. Buka **Settings → Pages** pada repositori tersebut.
3. Pada bagian **Source**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
4. Website akan aktif pada tautan `https://<username>.github.io/<nama-repo>/`.

### 2. Netlify (Drag & Drop)
1. Masuk ke [Netlify](https://www.netlify.com/).
2. Pada menu **Sites**, tarik dan lepas (*drag and drop*) folder proyek ke area unggah.
3. Website langsung dapat diakses secara publik melalui tautan Netlify yang diberikan.

### 3. Vercel
1. Hubungkan repositori GitHub ke [Vercel](https://vercel.com/) atau jalankan `npx vercel` pada folder proyek.
2. Pilih preset **Other** (Static Site) tanpa perintah build.
