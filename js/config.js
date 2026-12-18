/**
 * ============================================================================
 * KONFIGURASI TERPUSAT WEBSITE - PT. BAMBU WULUNG ART
 * ============================================================================
 * Menyimpan identitas kontak resmi, nomor WhatsApp, email, alamat, dan media
 * sosial yang digunakan di seluruh halaman website.
 * ============================================================================
 */

const SITE_CONFIG = {
  // Identitas Dasar UMKM
  brandName: "PT. Bambu Wulung Art",
  tagline: "Kerajinan Bambu Bernilai Estetika dan Fungsional",
  businessField: "Kerajinan Bambu & Kayu",
  locationShort: "Slawi, Tegal",
  locationRegion: "Slawi, Kabupaten Tegal, Jawa Tengah",

  // Informasi Pemilik & Alamat Resmi
  ownerName: "Indra Era Vani",
  ownerConfirmed: true,

  fullAddress: "Jl. Pemali, RT 2 RW 5 Dukuh Salam, Kec. Slawi, Kab. Tegal, Jawa Tengah",
  addressConfirmed: true,
  addressPlaceholderNote: "",

  // Konfigurasi WhatsApp Resmi
  whatsappNumber: "6285740795471",
  whatsappDisplay: "0857 4079 5471 (Indra Era Vani)",
  whatsappConfirmed: true,

  // Email Resmi
  email: "bambuwulungart@gmail.com",
  emailConfirmed: true,

  // Jam Operasional (opsional)
  operationalHours: "",
  operationalHoursConfirmed: false,

  // Media Sosial Resmi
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
  ],
  socialMediaConfirmed: true,

  // Teks Pesan WhatsApp Otomatis
  messages: {
    generalInquiry:
      "Halo PT. Bambu Wulung Art, saya ingin bertanya lebih lanjut mengenai produk kerajinan bambu dan pemesanan. Apakah bisa dibantu?",
    productInquiryTemplate:
      "Halo PT. Bambu Wulung Art, saya ingin bertanya mengenai produk {productName}. Bisa diberikan informasi lebih lanjut?"
  },

  // Pengaturan Tampilan Harga Produk di Website
  // Bernilai false sesuai revisi pemilik UMKM agar seluruh harga tidak ditampilkan publik
  // (tampil "Hubungi via WA"). Ubah ke true bila suatu saat ingin menampilkan harga
  // produk yang memiliki priceConfirmed: true di js/products.js.
  showProductPrices: false,

  // Pengaturan Tampilan Status Demonstrasi
  showDemoNotice: false,

  // Konfigurasi Chatbot Bambu Wulung AI (Groq AI API)
  // Dapatkan API Key di Groq Console: https://console.groq.com/keys
  // Catatan keamanan: Untuk website produksi publik, disarankan memakai proxyUrl backend.
  groqAI: {
    botName: "Bambu Wulung AI",
    logoUrl: "assets/images/logo-chatbot-bambu-wulung.jpg",
    model: "openai/gpt-oss-20b",
    proxyUrl: ""
  }
};

/**
 * Membentuk teks pesan WhatsApp (khusus produk atau konsultasi umum).
 * @param {string|null} productName
 * @returns {string}
 */
function buildWhatsAppMessage(productName = null) {
  if (productName && typeof productName === "string" && productName.trim() !== "") {
    return SITE_CONFIG.messages.productInquiryTemplate.replace(
      "{productName}",
      productName.trim()
    );
  }
  return SITE_CONFIG.messages.generalInquiry;
}

/**
 * Membentuk URL wa.me menggunakan encodeURIComponent.
 * @param {string|null} productName
 * @returns {{ isConfirmed: boolean, message: string, url: string, previewUrl: string }}
 */
function getWhatsAppActionData(productName = null) {
  const message = buildWhatsAppMessage(productName);
  const encodedMessage = encodeURIComponent(message);
  const cleanNumber = (SITE_CONFIG.whatsappNumber || "").replace(/[^0-9]/g, "");
  const isReady = Boolean(SITE_CONFIG.whatsappConfirmed && cleanNumber.length >= 10);

  return {
    isConfirmed: isReady,
    message,
    url: isReady ? `https://wa.me/${cleanNumber}?text=${encodedMessage}` : "",
    previewUrl: `https://wa.me/62XXXXXXXXXXX?text=${encodedMessage}`
  };
}
