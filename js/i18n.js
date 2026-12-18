/**
 * ============================================================================
 * MENU TRANSLATE BAHASA INDONESIA <-> ENGLISH (js/i18n.js)
 * ============================================================================
 * Menambahkan menu translate ID | EN di navbar pada seluruh halaman
 * (index.html, katalog.html, detail-produk.html) beserta terjemahan dinamis
 * untuk elemen statis maupun konten yang dirender oleh JavaScript.
 * ============================================================================
 */

(function () {
  "use strict";

  const LANG_STORAGE_KEY = "bw_site_lang_v1";

  const EXACT_TRANSLATIONS = {
    // Navigasi & Umum
    "Beranda": "Home",
    "Profil Usaha": "About Us",
    "Profil": "Profile",
    "Katalog": "Catalog",
    "Cara Memesan": "How to Order",
    "Pesan": "Order",
    "Kontak": "Contact",
    "Hubungi Kami": "Contact Us",
    "Lewati ke konten utama": "Skip to main content",
    "Lewati ke daftar produk": "Skip to product list",
    "Lewati ke detail produk": "Skip to product details",

    // Hero Beranda
    "PT. BAMBU WULUNG ART • SLAWI, TEGAL": "PT. BAMBU WULUNG ART • SLAWI, TEGAL",
    "Kerajinan Bambu Bernilai Estetika dan Fungsional": "Bamboo Crafts of Aesthetic and Functional Value",
    "Hadirkan kehangatan alami dan kekuatan tradisional melalui berbagai kerajinan bambu, furnitur, gazebo, dan konstruksi bambu dari PT. Bambu Wulung Art.":
      "Bring natural warmth and traditional strength to your space with handcrafted bamboo crafts, furniture, gazebos, and bamboo constructions from PT. Bambu Wulung Art.",
    "Lihat Koleksi": "View Collection",
    "Profil Kami": "Our Profile",

    // Keunggulan
    "Produk Berkualitas": "Quality Products",
    "Bahan bambu pilihan dan sesuai kebutuhan.": "Selected bamboo materials tailored to your needs.",
    "Buatan Pengrajin Lokal": "Local Artisan Craft",
    "Karya kerajinan yang dikerjakan oleh pengrajin lokal.": "Handcrafted works made by skilled local artisans.",
    "Kuat dan Fungsional": "Strong & Functional",
    "Produk dirancang untuk memenuhi kebutuhan penggunaan.": "Designed to fulfill practical and lasting usage needs.",
    "Material Alami": "Natural Materials",
    "Memanfaatkan material bambu sebagai bahan utama.": "Utilizing natural bamboo as the primary material.",

    // Profil Usaha
    "Pendopo Joglo & Karya Konstruksi Tradisional": "Joglo Pavilion & Traditional Bamboo Construction",
    "Profil & Kisah Usaha": "Business Profile & Story",
    "Bangkit Bersama Melalui Karya Bambu Wulung": "Rising Together Through Bambu Wulung Craftsmanship",
    "Kemandirian Inklusif": "Inclusive Independence",
    "Didirikan oleh Indra Era Vani, pengrajin penyandang disabilitas fisik yang membuktikan ketekunan dan keahlian mampu melahirkan karya bambu berdaya saing.":
      "Founded by Indra Era Vani, a physically disabled artisan proving that dedication and skill produce competitive bamboo craftsmanship.",
    "Kolaborasi Pengrajin & Generasi Penerus": "Collaboration of Artisans & Next Generation",
    "Menggabungkan pengrajin berpengalaman dengan pemuda-pemudi desa agar seni anyaman bambu wulung terus lestari dan mandiri secara ekonomi.":
      "Uniting experienced craftsmen with local village youth so wulung bamboo weaving endures and thrives economically.",
    "Sentra Anyaman Dukuh Salam, Slawi": "Dukuh Salam Weaving Center, Slawi",
    "Berakar dari sentra pengrajin bambu Desa Dukuh Salam yang menghasilkan pyan plafon, gazebo, tirai, lampu, furnitur, hingga souvenir untuk berbagai daerah.":
      "Rooted in the bamboo artisan center of Dukuh Salam Village, producing woven bamboo ceilings, gazebos, blinds, lamps, furniture, and souvenirs for regions nationwide.",
    "Nama UMKM": "Business Name",
    "Pemilik Usaha": "Owner",
    "Alamat Usaha": "Workshop Address",
    "Produk & Layanan": "Products & Services",
    "Pyan Plafon Kulit Bambu, Gazebo, Furnitur, Konstruksi & Souvenir":
      "Woven Bamboo Ceiling, Gazebos, Furniture, Construction & Souvenirs",
    "Jelajahi Katalog Lengkap": "Explore Full Catalog",

    // Sosok Pendiri
    "Sosok di Balik Karya": "The Artisan Behind the Craft",
    "Mengenal CEO PT. Bambu Wulung Art": "Meet the CEO of PT. Bambu Wulung Art",
    "Desa Dukuh Salam, Slawi • Tegal": "Dukuh Salam Village, Slawi • Tegal",
    "CEO & Pengrajin Utama": "CEO & Master Artisan",
    "“Berangkat dari keahlian anyaman bambu wulung di Desa Dukuh Salam, kami berupaya bangkit bersama para pengrajin dan generasi muda untuk membangun kemandirian ekonomi yang kokoh bagi kepentingan bersama.”":
      "“Starting from the wulung bamboo weaving tradition in Dukuh Salam Village, we strive to rise together with local artisans and younger generations to build strong, shared economic independence.”",
    "Pengrajin anyaman bambu wulung & kayu asal Desa Dukuh Salam, Kecamatan Slawi, Kabupaten Tegal. Melayani pembuatan pyan plafon kulit bambu, gazebo, furnitur, konstruksi bambu, hingga souvenir custom dengan komunikasi langsung bersama pemilik.":
      "Wulung bamboo and wood artisan from Dukuh Salam Village, Slawi, Tegal Regency. Crafting bamboo skin ceilings, gazebos, furniture, bamboo constructions, and custom souvenirs with direct owner consultation.",
    "Konsultasi Langsung via WhatsApp": "Consult Directly via WhatsApp",

    // Katalog Unggulan & Kategori
    "Pilihan Utama": "Featured Selection",
    "Produk Unggulan": "Featured Products",
    "Cuplikan karya pilihan PT. Bambu Wulung Art dari kategori gazebo, furnitur, konstruksi, hingga souvenir bambu.":
      "Selected works by PT. Bambu Wulung Art spanning gazebos, furniture, constructions, and bamboo souvenirs.",
    "Semua Produk": "All Products",
    "Gazebo": "Gazebo",
    "Furnitur": "Furniture",
    "Konstruksi": "Construction",
    "Pyan & Plafon": "Ceiling & Woven",
    "Souvenir": "Souvenirs",
    "Lainnya": "Others",
    "Lihat Semua Produk di Katalog": "View All Products in Catalog",
    "Memuat Produk Unggulan...": "Loading Featured Products...",
    "Mohon tunggu sebentar.": "Please wait a moment.",

    // Cara Memesan
    "Alur Pemesanan": "Ordering Process",
    "Cara Memesan Produk": "How to Order",
    "Pemesanan dilakukan langsung bersama pemilik PT. Bambu Wulung Art agar spesifikasi, ukuran, dan harga dapat didiskusikan secara jelas.":
      "Orders are handled directly with the owner of PT. Bambu Wulung Art so specifications, dimensions, and pricing are discussed clearly.",
    "Pilih Produk yang Diinginkan": "Choose Your Desired Product",
    "Telusuri katalog produk dan gunakan filter kategori untuk menemukan kerajinan, furnitur, gazebo, atau konstruksi bambu yang sesuai.":
      "Browse the product catalog and use category filters to find the bamboo craft, furniture, gazebo, or construction that fits your needs.",
    "Lihat Detail Produk": "View Product Details",
    "Buka halaman detail produk untuk meninjau foto, deskripsi, bahan, serta informasi ketersediaan yang tersedia.":
      "Open the product detail page to review photos, descriptions, materials, and availability details.",
    "Hubungi Pemilik via WhatsApp": "Contact Owner via WhatsApp",
    "Tekan tombol WhatsApp pada halaman detail produk atau tombol Hubungi Kami untuk memulai percakapan dengan pesan otomatis.":
      "Click the WhatsApp button on any product detail page or Contact Us to start a conversation with a pre-filled message.",
    "Diskusikan & Sepakati Pesanan": "Discuss & Finalize Your Order",
    "Diskusikan harga, ukuran, spesifikasi bahan, waktu pengerjaan, dan kesepakatan pemesanan secara langsung dengan pemilik.":
      "Discuss pricing, custom dimensions, material specs, production timeline, and order terms directly with the owner.",
    "Informasi Penting: Website ini berfungsi sebagai profil usaha dan katalog digital. Seluruh komunikasi, negosiasi, kesepakatan, dan transaksi dilakukan secara langsung antara pelanggan dan pemilik PT. Bambu Wulung Art melalui WhatsApp.":
      "Important Note: This website serves as a business profile and digital catalog. All inquiries, negotiations, agreements, and transactions are conducted directly with the owner of PT. Bambu Wulung Art via WhatsApp.",
    "Informasi Penting:": "Important Note:",

    // Kontak
    "Informasi Kontak Usaha": "Business Contact Information",
    "Punya pertanyaan seputar produk kerajinan bambu atau kebutuhan khusus? Silakan hubungi PT. Bambu Wulung Art.":
      "Have questions about our bamboo crafts or custom requirements? Feel free to contact PT. Bambu Wulung Art.",
    "Lokasi Usaha": "Workshop Location",
    "WhatsApp Resmi": "Official WhatsApp",
    "Email Resmi": "Official Email",
    "Media Sosial": "Social Media",
    "Konsultasi Produk & Pemesanan": "Product & Order Consultation",
    "Ingin menanyakan ketersediaan produk, ukuran khusus gazebo, furnitur bambu, atau konstruksi bambu? Klik tombol di bawah untuk konsultasi umum melalui WhatsApp.":
      "Want to check product availability, custom gazebo dimensions, bamboo furniture, or bamboo construction? Click the button below for general WhatsApp consultation.",
    "Tanya Umum via WhatsApp": "General Inquiry via WhatsApp",
    "WhatsApp Resmi Aktif": "Official WhatsApp Active",
    "Alamat resmi terkonfirmasi oleh pemilik PT. Bambu Wulung Art (Slawi, Tegal).":
      "Official workshop address confirmed by the owner of PT. Bambu Wulung Art (Slawi, Tegal).",
    "Nomor resmi terkonfirmasi. Klik tombol WhatsApp untuk terhubung langsung.":
      "Official number confirmed. Click the WhatsApp button to connect directly.",

    // Footer
    "Kerajinan bambu lokal yang menghadirkan kehangatan alami dan kekuatan tradisional melalui furnitur, gazebo, konstruksi, dan karya bambu lainnya.":
      "Local bamboo craftsmanship bringing natural warmth and traditional strength through furniture, gazebos, constructions, and artisan works.",
    "Kerajinan bambu dan kayu lokal yang menghadirkan kehangatan alami dan kekuatan tradisional melalui furnitur, gazebo, pyan plafon, konstruksi, dan souvenir bambu.":
      "Local bamboo and wood craftsmanship bringing natural warmth and traditional strength through furniture, gazebos, woven ceilings, constructions, and bamboo souvenirs.",
    "Menu Cepat": "Quick Links",
    "Kategori Produk": "Product Categories",
    "© PT. Bambu Wulung Art. Hak Cipta Dilindungi.": "© PT. Bambu Wulung Art. All Rights Reserved.",
    "Kerajinan Bambu • Slawi, Kabupaten Tegal, Jawa Tengah":
      "Bamboo Crafts • Slawi, Tegal Regency, Central Java",

    // Halaman Katalog (katalog.html)
    "Katalog Digital • PT. Bambu Wulung Art": "Digital Catalog • PT. Bambu Wulung Art",
    "Koleksi Lengkap Kerajinan Bambu": "Complete Bamboo Craft Collection",
    "Temukan 69 pilihan produk resmi mulai dari gazebo, furnitur, konstruksi, pyan plafon kulit bambu, hingga souvenir khas buatan pengrajin Slawi, Tegal.":
      "Discover 69 official handcrafted items ranging from gazebos, furniture, constructions, woven bamboo ceilings, to signature souvenirs by Slawi, Tegal artisans.",
    "Pencarian cepat:": "Quick search:",
    "Peci": "Bamboo Cap",
    "Gelas": "Bamboo Cup",
    "Kursi": "Chair",
    "Plafon": "Ceiling",
    "Rumah Bambu": "Bamboo House",
    "Memuat katalog produk...": "Loading product catalog...",
    "Reset Filter & Pencarian": "Reset Filter & Search",
    "Memuat Koleksi Produk...": "Loading Product Collection...",
    "Mohon tunggu sebentar, daftar produk PT. Bambu Wulung Art sedang disiapkan.":
      "Please wait, PT. Bambu Wulung Art product catalog is being prepared.",
    "Tampilkan Lebih Banyak": "Load More",
    "Tampilkan Semua": "Show All",
    "Butuh Ukuran Khusus atau Paket Wisata Custom?": "Need Custom Sizes or Custom Tourism Packages?",
    "Seluruh spesifikasi ukuran gazebo, rumah bambu, pyan plafon, maupun pemesanan souvenir dalam jumlah banyak dapat didiskusikan langsung dengan pemilik PT. Bambu Wulung Art.":
      "All specifications for gazebo sizes, bamboo houses, woven ceilings, and bulk souvenir orders can be discussed directly with the owner of PT. Bambu Wulung Art.",
    "Konsultasi via WhatsApp": "Consult via WhatsApp",
    "Produk Tidak Ditemukan": "No Products Found",
    "Reset Pencarian & Filter": "Reset Search & Filter",
    "Tanya Produk Custom via WA": "Ask Custom Order via WA",

    // Halaman Detail Produk (detail-produk.html)
    "Kembali ke Katalog": "Back to Catalog",
    "Memuat...": "Loading...",
    "Memuat Informasi Produk...": "Loading Product Information...",
    "Jelajahi Lainnya": "Explore More",
    "Koleksi Produk Lainnya": "Other Product Collections",
    "Lihat Semua Katalog": "View Full Catalog",
    "Informasi Harga": "Price Information",
    "Spesifikasi & Informasi Bahan": "Specifications & Material Info",
    "Tanya Produk via WhatsApp": "Inquire About Product via WhatsApp",
    "Produk Tidak Ditemukan": "Product Not Found",

    // Kartu Produk Dinamis
    "Hubungi via WA": "Contact via WA",
    "Lihat Detail": "View Details",

    // Label Spesifikasi Umum Produk
    "Material Utama": "Main Material",
    "Ukuran": "Size",
    "Harga": "Price",
    "Pengerjaan": "Craftsmanship",
    "Pemesanan": "Ordering",
    "Kategori": "Category",
    "Model": "Model",
    "Kegunaan": "Usage",
    "Finishing": "Finishing",
    "Kapasitas": "Capacity",
    "Material": "Material",

    // Modal WhatsApp
    "Pratinjau Draf Pesan WhatsApp": "WhatsApp Message Draft Preview",
    "Draf Pesan Otomatis": "Automatic Message Draft",
    "Format Tautan wa.me (Encode URI)": "wa.me Link Format (Encoded URI)",
    "Format Tautan wa.me": "wa.me Link Format",
    "Tutup": "Close",
    "Salin Draf Pesan": "Copy Message Draft"
  };

  const PHRASE_REPLACEMENTS = [
    [/Pemesanan custom — konsultasi ukuran & lokasi via WhatsApp/g, "Custom order — consult size & location via WhatsApp"],
    [/Tersedia \/ Pesan buat sesuai kebutuhan — konfirmasi via WhatsApp/g, "Available / Made to order — confirm via WhatsApp"],
    [/Tersedia \/ Pesan Buat \(Pre-Order\)/g, "Available / Made to Order (Pre-Order)"],
    [/Konfirmasi ketersediaan & pemesanan via WhatsApp/g, "Confirm availability & order via WhatsApp"],
    [/Konsultasi ukuran & pemasangan via WhatsApp/g, "Consult size & installation via WhatsApp"],
    [/Konfirmasi ukuran & stok via WhatsApp/g, "Confirm size & stock via WhatsApp"],
    [/Custom \(menyesuaikan ukuran & spesifikasi via WA\)/g, "Custom (adjusted to size & specs via WA)"],
    [/Custom \(menyesuaikan ukuran, jumlah unit & lokasi\)/g, "Custom (adjusted to size, units & location)"],
    [/Pengrajin PT\. Bambu Wulung Art, Slawi, Tegal/g, "Artisans of PT. Bambu Wulung Art, Slawi, Tegal"],
    [/Bambu pilihan & rangka konstruksi bambu/g, "Selected bamboo & bamboo structural frame"],
    [/Bambu pilihan/g, "Selected bamboo"],
    [/Tombol di atas akan membuka WhatsApp resmi PT\. Bambu Wulung Art dengan pesan otomatis yang sudah terisi\./g,
      "The button above opens the official WhatsApp of PT. Bambu Wulung Art with a pre-filled inquiry message."],
    [/Seluruh kesepakatan harga, spesifikasi, dan pemesanan dilakukan langsung dengan pemilik usaha\./g,
      "All pricing agreements, specifications, and orders are handled directly with the business owner."]
  ];

  const ATTRIBUTE_TRANSLATIONS = {
    placeholder: {
      "Cari produk... (contoh: gazebo, peci, gelas, kursi, plafon)":
        "Search products... (e.g. gazebo, cap, cup, chair, ceiling)"
    }
  };

  const originalTextMap = new WeakMap();
  const originalAttrMap = new WeakMap();

  function getCurrentLang() {
    try {
      return localStorage.getItem(LANG_STORAGE_KEY) === "en" ? "en" : "id";
    } catch (_) {
      return "id";
    }
  }

  function setCurrentLang(lang) {
    const normalized = lang === "en" ? "en" : "id";
    try {
      localStorage.setItem(LANG_STORAGE_KEY, normalized);
    } catch (_) {}
    document.documentElement.lang = normalized;
    applyTranslations(normalized);
    updateSwitcherButtons(normalized);
    window.dispatchEvent(new CustomEvent("bw:langchange", { detail: { lang: normalized } }));
  }

  function translateDynamicSentence(text, lang) {
    if (lang !== "en" || !text) return text;

    const trimmed = text.trim();
    if (EXACT_TRANSLATIONS[trimmed]) {
      return EXACT_TRANSLATIONS[trimmed];
    }

    // Pola ringkasan katalog: "Menampilkan X dari Y produk (Kategori)..."
    const summaryMatch = trimmed.match(/^Menampilkan\s+(\d+)\s+dari\s+(\d+)\s+produk\s+\(([^)]+)\)(.*)$/i);
    if (summaryMatch) {
      const catTranslated = EXACT_TRANSLATIONS[summaryMatch[3]] || summaryMatch[3];
      let tail = summaryMatch[4] || "";
      tail = tail.replace(/^untuk pencarian\s+/i, "for search ");
      if (tail.startsWith(" untuk pencarian ")) {
        tail = " for search " + tail.slice(" untuk pencarian ".length);
      }
      return `Showing ${summaryMatch[1]} of ${summaryMatch[2]} products (${catTranslated})${tail}`;
    }

    // Pola tombol Muat Lebih Banyak: "Tampilkan X Produk Lagi (Sisa Y)"
    const moreMatch = trimmed.match(/^Tampilkan\s+(\d+)\s+Produk Lagi\s+\(Sisa\s+(\d+)\)$/i);
    if (moreMatch) {
      return `Show ${moreMatch[1]} More Products (${moreMatch[2]} left)`;
    }

    // Pola tombol Tampilkan Semua (X)
    const allMatch = trimmed.match(/^Tampilkan Semua\s+\((\d+)\)$/i);
    if (allMatch) {
      return `Show All (${allMatch[1]})`;
    }

    // Pola tidak ditemukan
    const notFoundCat = trimmed.match(/^Belum ada produk pada kategori\s+(.+)\.$/i);
    if (notFoundCat) {
      const catName = EXACT_TRANSLATIONS[notFoundCat[1]] || notFoundCat[1];
      return `No products found in category ${catName}.`;
    }

    let result = text;
    PHRASE_REPLACEMENTS.forEach(function ([regex, replacement]) {
      result = result.replace(regex, replacement);
    });

    return result;
  }

  function processElementTree(rootEl, lang) {
    if (!rootEl) return;

    // 1. Terjemahkan text node langsung pada elemen daun yang relevan
    const walker = document.createTreeWalker(
      rootEl,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: function (node) {
          if (!node.parentElement) return NodeFilter.FILTER_REJECT;
          const tag = node.parentElement.tagName;
          if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") {
            return NodeFilter.FILTER_REJECT;
          }
          // Jangan sentuh area chatbot karena punya i18n internal sendiri
          if (node.parentElement.closest("#bwChatRoot") || node.parentElement.closest("#langSwitcher")) {
            return NodeFilter.FILTER_REJECT;
          }
          if (!node.nodeValue || !node.nodeValue.trim()) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    const textNodes = [];
    let current;
    while ((current = walker.nextNode())) {
      textNodes.push(current);
    }

    textNodes.forEach(function (textNode) {
      if (!originalTextMap.has(textNode)) {
        originalTextMap.set(textNode, textNode.nodeValue);
      }
      const orig = originalTextMap.get(textNode);

      if (lang === "id") {
        if (textNode.nodeValue !== orig) {
          textNode.nodeValue = orig;
        }
        return;
      }

      const leadingSpace = (orig.match(/^\s*/) || [""])[0];
      const trailingSpace = (orig.match(/\s*$/) || [""])[0];
      const core = orig.trim();
      const translated = translateDynamicSentence(core, "en");
      if (translated && translated !== core) {
        textNode.nodeValue = `${leadingSpace}${translated}${trailingSpace}`;
      }
    });

    // 2. Terjemahkan blok gabungan seperti order-cta-note dan ringkasan hasil katalog
    const orderNoteEl = rootEl.querySelector ? rootEl.querySelector(".order-cta-note") : null;
    if (orderNoteEl) {
      if (!originalAttrMap.has(orderNoteEl)) {
        originalAttrMap.set(orderNoteEl, { html: orderNoteEl.innerHTML });
      }
      const savedNote = originalAttrMap.get(orderNoteEl);
      if (lang === "id" && savedNote && typeof savedNote.html === "string") {
        orderNoteEl.innerHTML = savedNote.html;
      } else if (lang === "en") {
        orderNoteEl.innerHTML =
          "<strong>Important Note:</strong> This website serves as a business profile and digital catalog. All communication, negotiation, agreements, and transactions are conducted directly between customers and the owner of PT. Bambu Wulung Art via WhatsApp.";
      }
    }

    const summaryEl = rootEl.querySelector ? rootEl.querySelector("#katalogResultSummary") : null;
    if (summaryEl) {
      const currentRaw = summaryEl.innerHTML;
      const isIndonesianSummary = /^(Menampilkan|Belum ada produk|Tidak ditemukan produk|Memuat katalog|Katalog produk)/i.test(
        summaryEl.textContent.trim()
      );
      if (isIndonesianSummary) {
        originalAttrMap.set(summaryEl, { html: currentRaw });
      }
      const savedSummary = originalAttrMap.get(summaryEl);
      if (lang === "id" && savedSummary && typeof savedSummary.html === "string") {
        summaryEl.innerHTML = savedSummary.html;
      } else if (lang === "en" && savedSummary && typeof savedSummary.html === "string") {
        const plain = savedSummary.html.replace(/<[^>]+>/g, "").trim();
        const translatedPlain = translateDynamicSentence(plain, "en");
        if (translatedPlain !== plain) {
          summaryEl.textContent = translatedPlain;
        }
      }
    }

    // 3. Terjemahkan atribut placeholder
    const inputs = rootEl.querySelectorAll ? rootEl.querySelectorAll("input[placeholder], textarea[placeholder]") : [];
    inputs.forEach(function (el) {
      if (el.closest("#bwChatRoot")) return;
      if (!originalAttrMap.has(el)) {
        originalAttrMap.set(el, { placeholder: el.getAttribute("placeholder") });
      }
      const origPlaceholder = originalAttrMap.get(el).placeholder;
      if (lang === "id") {
        el.setAttribute("placeholder", origPlaceholder);
      } else if (ATTRIBUTE_TRANSLATIONS.placeholder[origPlaceholder]) {
        el.setAttribute("placeholder", ATTRIBUTE_TRANSLATIONS.placeholder[origPlaceholder]);
      }
    });
  }

  let isApplying = false;

  function applyTranslations(lang) {
    if (isApplying) return;
    isApplying = true;
    try {
      processElementTree(document.body, lang);
    } finally {
      isApplying = false;
    }
  }

  function updateSwitcherButtons(lang) {
    const buttons = document.querySelectorAll(".lang-btn[data-lang]");
    buttons.forEach(function (btn) {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function injectLanguageSwitcher() {
    const actionsEl = document.querySelector(".navbar-actions");
    if (!actionsEl || document.getElementById("langSwitcher")) return;

    const switcher = document.createElement("div");
    switcher.id = "langSwitcher";
    switcher.className = "lang-switcher";
    switcher.setAttribute("role", "group");
    switcher.setAttribute("aria-label", "Pilih bahasa / Select language");
    switcher.innerHTML = `
      <span class="lang-switcher-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        </svg>
      </span>
      <button type="button" class="lang-btn" data-lang="id" aria-pressed="true" title="Bahasa Indonesia">ID</button>
      <button type="button" class="lang-btn" data-lang="en" aria-pressed="false" title="English">EN</button>
    `;

    // Sisipkan di awal .navbar-actions agar tampil rapi di sebelah tombol Hubungi Kami
    actionsEl.insertBefore(switcher, actionsEl.firstChild);

    switcher.addEventListener("click", function (e) {
      const btn = e.target.closest(".lang-btn[data-lang]");
      if (!btn) return;
      setCurrentLang(btn.dataset.lang);
    });
  }

  function setupDynamicObserver() {
    const targets = [
      "featuredCatalogGrid",
      "katalogPageGrid",
      "productDetailContainer",
      "relatedProductsGrid",
      "katalogResultSummary",
      "btnKatalogLoadMore",
      "btnKatalogShowAll",
      "mobileFloatingNav",
      "waModalBackdrop"
    ];

    const observer = new MutationObserver(function (mutations) {
      if (isApplying) return;
      const lang = getCurrentLang();
      if (lang === "id") return;

      mutations.forEach(function (mutation) {
        mutation.addedNodes.forEach(function (node) {
          if (node.nodeType === Node.ELEMENT_NODE && !node.closest("#bwChatRoot")) {
            processElementTree(node, lang);
          }
        });
      });
      applyTranslations(lang);
    });

    targets.forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el, { childList: true, subtree: true });
      }
    });
  }

  function initI18n() {
    injectLanguageSwitcher();
    const initialLang = getCurrentLang();
    document.documentElement.lang = initialLang;
    updateSwitcherButtons(initialLang);
    if (initialLang === "en") {
      applyTranslations("en");
    }
    setupDynamicObserver();
  }

  window.BW_I18N = {
    getLang: getCurrentLang,
    setLang: setCurrentLang
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initI18n);
  } else {
    initI18n();
  }
})();
