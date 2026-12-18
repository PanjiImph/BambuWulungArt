/**
 * ============================================================================
 * BAMBU WULUNG AI — CHATBOT BUBBLE DRAGGABLE + GROQ AI API
 * ============================================================================
 * Fitur:
 * 1. Bubble chat & jendela chat yang bisa digeser bebas (mouse & sentuh/mobile)
 * 2. Posisi bubble tersimpan di localStorage antar halaman (Beranda/Katalog/Detail)
 * 3. Terintegrasi dengan Groq AI API (via js/config.js atau Pengaturan UI)
 * 4. Rekomendasi chat Ukuran & Harga, serta arahan WhatsApp untuk kustom ukuran & harga
 * 5. Menggunakan logo resmi PT. Bambu Wulung Art pada bubble & header chatbox
 * ============================================================================
 */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    BUBBLE_POS: "bw_ai_bubble_pos_v1",
    HISTORY: "bw_ai_groq_chat_history_v1"
  };

  const DEFAULT_MODEL = "openai/gpt-oss-20b";
  const PREFERRED_MODELS = [
    "openai/gpt-oss-20b",
    "openai/gpt-oss-120b",
    "qwen/qwen3.8-27b",
    "llama-3.3-70b-versatile",
    "llama-3.1-8b-instant",
    "allam-2-7b"
  ];
  const DEFAULT_LOGO = "assets/images/logo-chatbot-bambu-wulung.jpg";
  let resolvedGroqModel = null;

  // Rekomendasi chat seputar Ukuran, Harga, Kustom Ukuran, & Konsultasi Produk
  const QUICK_PROMPTS_BY_LANG = {
    id: [
      "Rekomendasi ukuran produk",
      "Info harga produk bambu",
      "Mau kustom ukuran produk",
      "Ukuran gazebo bambu tersedia?"
    ],
    en: [
      "Product size recommendations",
      "Bamboo product pricing info",
      "Request custom product size",
      "Available bamboo gazebo sizes?"
    ]
  };

  function getSiteLang() {
    try {
      return localStorage.getItem("bw_site_lang_v1") === "en" ? "en" : "id";
    } catch (_) {
      return "id";
    }
  }

  /* --------------------------------------------------------------------------
     UTILITAS KEAMANAN & FORMAT TEKS
     -------------------------------------------------------------------------- */

  function escapeHtml(str) {
    if (typeof str !== "string") return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isSafeHref(url) {
    if (typeof url !== "string") return false;
    const trimmed = url.trim();
    return (
      trimmed.startsWith("https://") ||
      trimmed.startsWith("http://") ||
      trimmed.startsWith("detail-produk.html") ||
      trimmed.startsWith("katalog.html") ||
      trimmed.startsWith("index.html") ||
      trimmed.startsWith("#")
    );
  }

  function formatInlineMarkdown(escapedText) {
    let html = escapedText;
    // Link markdown: [label](url)
    html = html.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, label, url) {
      if (!isSafeHref(url)) return label;
      const isExternal = url.startsWith("http://") || url.startsWith("https://");
      const targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${url}"${targetAttr}>${label}</a>`;
    });
    // Inline code
    html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
    // Bold **text**
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    // Italic *text*
    html = html.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
    return html;
  }

  /**
   * Konversi markdown sederhana dari jawaban Groq AI menjadi HTML aman.
   */
  function renderMarkdownSafe(rawText) {
    const escaped = escapeHtml(String(rawText || "").trim());
    if (!escaped) return "";

    const lines = escaped.split(/\r?\n/);
    const output = [];
    let listType = null;

    function closeList() {
      if (listType) {
        output.push(`</${listType}>`);
        listType = null;
      }
    }

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) {
        closeList();
        continue;
      }

      const ulMatch = line.match(/^[-*•]\s+(.+)$/);
      const olMatch = line.match(/^\d+[.)]\s+(.+)$/);

      if (ulMatch) {
        if (listType !== "ul") {
          closeList();
          listType = "ul";
          output.push("<ul>");
        }
        output.push(`<li>${formatInlineMarkdown(ulMatch[1])}</li>`);
      } else if (olMatch) {
        if (listType !== "ol") {
          closeList();
          listType = "ol";
          output.push("<ol>");
        }
        output.push(`<li>${formatInlineMarkdown(olMatch[1])}</li>`);
      } else {
        closeList();
        output.push(`<p>${formatInlineMarkdown(line)}</p>`);
      }
    }
    closeList();
    return output.join("");
  }

  function formatTime(isoOrDate) {
    const d = isoOrDate ? new Date(isoOrDate) : new Date();
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  }

  /* --------------------------------------------------------------------------
     KONFIGURASI GROQ AI & KONTEKS PRODUK
     -------------------------------------------------------------------------- */

  function getSiteConfig() {
    return typeof SITE_CONFIG !== "undefined" ? SITE_CONFIG : {};
  }

  function getGroqConfig() {
    const cfg = getSiteConfig();
    const groqCfg = cfg.groqAI || {};
    const configKey = typeof groqCfg.apiKey === "string" ? groqCfg.apiKey.trim() : "";
    const configModel = typeof groqCfg.model === "string" ? groqCfg.model.trim() : "";
    const proxyUrl = typeof groqCfg.proxyUrl === "string" ? groqCfg.proxyUrl.trim() : "";

    return {
      botName: groqCfg.botName || "Bambu Wulung AI",
      logoUrl: groqCfg.logoUrl || DEFAULT_LOGO,
      apiKey: configKey,
      model: resolvedGroqModel || configModel || DEFAULT_MODEL,
      proxyUrl
    };
  }

  function getCurrentViewedProductContext() {
    try {
      if (!window.location.pathname.includes("detail-produk")) return "";
      const params = new URLSearchParams(window.location.search);
      const id = params.get("id");
      if (!id || typeof PRODUCTS_DATA === "undefined") return "";
      const prod = PRODUCTS_DATA.find((item) => item.id === id);
      if (!prod) return "";
      const specs = Array.isArray(prod.specifications)
        ? prod.specifications.map((s) => `${s.label}: ${s.value}`).join("; ")
        : "";
      return `\nPengunjung saat ini sedang membuka halaman detail produk: "${prod.name}" (Kategori: ${prod.category}, ID: ${prod.id}). Deskripsi: ${prod.description}${specs ? ` Spesifikasi: ${specs}.` : ""}`;
    } catch (_) {
      return "";
    }
  }

  function buildCatalogSummary() {
    if (typeof PRODUCTS_DATA === "undefined" || !Array.isArray(PRODUCTS_DATA)) {
      return "Data katalog produk belum dimuat.";
    }
    const grouped = {};

    PRODUCTS_DATA.forEach((p) => {
      const cat = p.category || "Lainnya";
      if (!grouped[cat]) grouped[cat] = [];
      const sizeOrSpec = Array.isArray(p.specifications)
        ? p.specifications
            .filter((s) => /ukuran|model|dimensi|ketentuan/i.test(s.label || ""))
            .map((s) => `${s.label}: ${s.value}`)
            .join(", ")
        : "";
      let entry = `- ${p.name} (link: detail-produk.html?id=${p.id})`;
      if (sizeOrSpec) {
        entry += ` [${sizeOrSpec}]`;
      }
      grouped[cat].push(entry);
    });

    return Object.keys(grouped)
      .map((cat) => `### Kategori ${cat} (${grouped[cat].length} produk)\n${grouped[cat].join("\n")}`)
      .join("\n\n");
  }

  function buildSystemInstruction() {
    const cfg = getSiteConfig();
    const brandName = cfg.brandName || "PT. Bambu Wulung Art";
    const ownerName = cfg.ownerName || "Indra Era Vani";
    const address = cfg.fullAddress || "Jl. Pemali, RT 2 RW 5 Dukuh Salam, Kec. Slawi, Kab. Tegal, Jawa Tengah";
    const waDisplay = cfg.whatsappDisplay || "0857 4079 5471";
    const waNumber = (cfg.whatsappNumber || "6285740795471").replace(/[^0-9]/g, "");
    const email = cfg.email || "bambuwulungart@gmail.com";
    const currentPageNote = getCurrentViewedProductContext();
    const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(
      "Halo PT. Bambu Wulung Art, saya ingin konsultasi mengenai ukuran, kustom ukuran, dan harga produk kerajinan bambu."
    )}`;

    const lang = getSiteLang();
    const langInstruction =
      lang === "en"
        ? "5. **Language:** Reply in natural, polite, concise **English** (unless the user explicitly writes in Indonesian)."
        : "5. **Gaya Bahasa:** Jawab selalu dalam Bahasa Indonesia yang hangat, ringkas, rapi (gunakan poin bila perlu), dan mudah dipahami (kecuali pengguna bertanya dalam Bahasa Inggris).";

    return [
      `Anda adalah **Bambu Wulung AI**, asisten virtual resmi yang ramah, sopan, dan membantu dari **${brandName}**, UMKM kerajinan bambu & kayu di ${cfg.locationRegion || "Slawi, Kabupaten Tegal, Jawa Tengah"}.`,
      "",
      "INFORMASI USAHA:",
      `- Nama Usaha: ${brandName}`,
      `- Pemilik / Pengrajin Utama: ${ownerName}`,
      `- Bidang: ${cfg.businessField || "Kerajinan Bambu & Kayu"}`,
      `- Alamat Workshop: ${address}`,
      `- WhatsApp Resmi: ${waDisplay} (${waLink})`,
      `- Email: ${email}`,
      "- Cara Memesan: (1) Konsultasi produk, ukuran & harga via WhatsApp, (2) Penentuan desain & ukuran (bisa standar atau kustom), (3) Konfirmasi kesepakatan, (4) Pengerjaan pengrajin & pengiriman/pemasangan.",
      "",
      "ATURAN KHUSUS UKURAN, KUSTOM UKURAN, & HARGA (WAJIB DIPATUHI):",
      "1. **Rekomendasi Ukuran:** Jika pelanggan bertanya tentang ukuran, jelaskan pilihan ukuran standar yang ada di katalog (misalnya Gazebo Bambu 2x2, Gazebo Bambu 2x3, dll.) beserta fungsi dan rekomendasi kecocokan ruangnya.",
      `2. **Kustom Ukuran:** Jika pelanggan ingin **kustom ukuran** (ukuran khusus/custom di luar standar, atau menyesuaikan luas lahan/ruangan), sampaikan bahwa kami melayani pembuatan kustom ukuran dan **arahkan pelanggan untuk menghubungi lebih lanjut melalui WhatsApp resmi** ([Hubungi WhatsApp ${waDisplay}](${waLink})) agar bisa berkonsultasi langsung mengenai dimensi, desain, dan lokasi pemasangan.`,
      `3. **Informasi Harga:** Seluruh harga produk tidak ditampilkan secara publik di website karena menyesuaikan ukuran, model, bahan, jumlah pesanan, serta ongkos kirim/pemasangan. Jika pelanggan bertanya tentang **harga**, jangan mengarang angka harga; jelaskan dengan ramah dan **arahkan pelanggan untuk menghubungi lebih lanjut via WhatsApp resmi** ([Tanya Harga via WhatsApp ${waDisplay}](${waLink})) untuk mendapatkan penawaran harga terbaik.`,
      "4. **Tautan Produk:** Saat merekomendasikan produk dari katalog, sertakan tautan markdown ke halaman detailnya menggunakan path relatif persis seperti ini: [Gazebo Bambu 2x2](detail-produk.html?id=gazebo-bambu-2x2).",
      "5. **Format Rapi:** Jangan membuat tabel Markdown dan jangan mengarang email/link lain. Gunakan daftar poin singkat agar mudah dibaca di jendela chat.",
      langInstruction.replace("5.", "6."),
      currentPageNote,
      "",
      `DAFTAR KATALOG RESMI (${typeof PRODUCTS_DATA !== "undefined" ? PRODUCTS_DATA.length : 0} PRODUK):`,
      buildCatalogSummary()
    ].join("\n");
  }

  /* --------------------------------------------------------------------------
     KOMUNIKASI KE GROQ AI API (OpenAI-compatible Chat Completions)
     -------------------------------------------------------------------------- */

  function isModelAccessError(status, message) {
    if (status !== 400 && status !== 404) return false;
    return /does not exist|not have access|model_not_found|decommissioned/i.test(message || "");
  }

  async function discoverAvailableGroqModel(apiKey, failedModel) {
    const res = await fetch("https://api.groq.com/openai/v1/models", {
      headers: { Authorization: `Bearer ${apiKey}` }
    });
    if (!res.ok) return null;
    const json = await res.json().catch(() => null);
    const list = json && Array.isArray(json.data) ? json.data : [];
    const usable = list.filter((m) => {
      if (!m || !m.id || m.id === failedModel || m.active === false) return false;
      const id = m.id.toLowerCase();
      if (/whisper|guard|safeguard|orpheus|tts/.test(id)) return false;
      const outMods = Array.isArray(m.output_modalities) ? m.output_modalities : ["text"];
      return outMods.includes("text");
    });
    if (usable.length === 0) return null;

    for (let i = 0; i < PREFERRED_MODELS.length; i++) {
      const match = usable.find((m) => m.id === PREFERRED_MODELS[i]);
      if (match) return match.id;
    }
    return usable[0].id;
  }

  async function sendGroqChatCompletion(endpoint, headers, model, systemPrompt, recentMessages) {
    const payload = {
      model,
      messages: [
        { role: "system", content: systemPrompt },
        ...recentMessages
      ],
      temperature: 0.65,
      max_completion_tokens: 2048
    };

    const response = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(payload)
    });

    const data = await response.json().catch(() => ({}));
    return { response, data };
  }

  async function requestGroqReply(historyMessages) {
    const groq = getGroqConfig();
    if (!groq.proxyUrl && !groq.apiKey) {
      const err = new Error("MISSING_API_KEY");
      err.code = "MISSING_API_KEY";
      throw err;
    }

    // Ambil maksimal 16 pesan terakhir untuk konteks percakapan
    const recent = historyMessages
      .filter((m) => m.role === "user" || m.role === "assistant")
      .slice(-16)
      .map((m) => ({
        role: m.role,
        content: m.text
      }));

    const endpoint = groq.proxyUrl
      ? groq.proxyUrl
      : "https://api.groq.com/openai/v1/chat/completions";

    const headers = {
      "Content-Type": "application/json"
    };
    if (!groq.proxyUrl && groq.apiKey) {
      headers.Authorization = `Bearer ${groq.apiKey}`;
    }

    const systemPrompt = buildSystemInstruction();
    let activeModel = groq.model || DEFAULT_MODEL;
    let { response, data } = await sendGroqChatCompletion(
      endpoint,
      headers,
      activeModel,
      systemPrompt,
      recent
    );

    // Jika model tidak tersedia untuk API key ini, otomatis cari model aktif dari Groq
    if (!response.ok && !groq.proxyUrl) {
      const firstErrMsg =
        data && data.error && data.error.message ? data.error.message : "";
      if (isModelAccessError(response.status, firstErrMsg)) {
        const fallbackModel = await discoverAvailableGroqModel(groq.apiKey, activeModel);
        if (fallbackModel) {
          resolvedGroqModel = fallbackModel;
          activeModel = fallbackModel;
          ({ response, data } = await sendGroqChatCompletion(
            endpoint,
            headers,
            activeModel,
            systemPrompt,
            recent
          ));
        }
      }
    }

    if (!response.ok) {
      const apiMsg = data && data.error && data.error.message ? data.error.message : `HTTP ${response.status}`;
      const error = new Error(apiMsg);
      error.status = response.status;
      throw error;
    }

    const choice = data && Array.isArray(data.choices) ? data.choices[0] : null;
    const rawContent = choice && choice.message && typeof choice.message.content === "string"
      ? choice.message.content
      : "";
    // Hilangkan tag <think>...</think> jika memakai model reasoning
    const cleaned = rawContent.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();

    if (!cleaned) {
      throw new Error("Respons dari Groq AI kosong.");
    }

    return cleaned;
  }

  /* --------------------------------------------------------------------------
     STATE & PEMBENTUKAN UI CHATBOT
     -------------------------------------------------------------------------- */

  function createWidgetDom() {
    const groq = getGroqConfig();
    const logoUrl = escapeHtml(groq.logoUrl || DEFAULT_LOGO);
    const lang = getSiteLang();
    const prompts = QUICK_PROMPTS_BY_LANG[lang] || QUICK_PROMPTS_BY_LANG.id;
    const root = document.createElement("div");
    root.className = "bw-chat-root";
    root.id = "bwChatRoot";

    const chipsHtml = prompts.map(
      (q) => `<button type="button" class="bw-chat-chip" data-bw-prompt="${escapeHtml(q)}">${escapeHtml(q)}</button>`
    ).join("");

    root.innerHTML = `
      <button
        type="button"
        class="bw-chat-bubble"
        id="bwChatBubble"
        aria-label="Buka chat Bambu Wulung AI (dapat digeser)"
        aria-expanded="false"
        aria-controls="bwChatWindow"
        title="Klik untuk chat atau geser posisi bubble"
      >
        <span class="bw-chat-bubble-avatar">
          <img
            src="${logoUrl}"
            alt="Logo Bambu Wulung AI"
            class="bw-chat-bubble-logo"
          />
          <span class="bw-chat-bubble-dot" id="bwBubbleDot"></span>
        </span>
        <span class="bw-chat-bubble-text">
          <span class="bw-chat-bubble-name">Bambu Wulung AI</span>
          <span class="bw-chat-bubble-sub">Tanya Ukuran &amp; Harga</span>
        </span>
        <span class="bw-chat-bubble-grip" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <circle cx="9" cy="6" r="1.6"></circle>
            <circle cx="15" cy="6" r="1.6"></circle>
            <circle cx="9" cy="12" r="1.6"></circle>
            <circle cx="15" cy="12" r="1.6"></circle>
            <circle cx="9" cy="18" r="1.6"></circle>
            <circle cx="15" cy="18" r="1.6"></circle>
          </svg>
        </span>
      </button>

      <section
        class="bw-chat-window"
        id="bwChatWindow"
        role="dialog"
        aria-label="Asisten Virtual Bambu Wulung AI"
        aria-hidden="true"
      >
        <header class="bw-chat-header" id="bwChatHeader" title="Geser header untuk memindahkan jendela chat">
          <div class="bw-chat-header-info">
            <div class="bw-chat-header-avatar">
              <img
                src="${logoUrl}"
                alt="Logo PT. Bambu Wulung Art"
                class="bw-chat-header-logo"
              />
            </div>
            <div class="bw-chat-header-titles">
              <h3 class="bw-chat-header-title">Bambu Wulung AI</h3>
              <div class="bw-chat-header-status">
                <span class="bw-chat-status-pill" id="bwStatusDot"></span>
                <span id="bwStatusLabel">Groq AI • Aktif</span>
              </div>
            </div>
          </div>

          <div class="bw-chat-header-actions">
            <button
              type="button"
              class="bw-chat-icon-btn"
              id="bwBtnClearChat"
              title="Mulai percakapan baru"
              aria-label="Mulai percakapan baru"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 6h18"></path>
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
              </svg>
            </button>

            <button
              type="button"
              class="bw-chat-icon-btn"
              id="bwBtnCloseChat"
              title="Tutup chat"
              aria-label="Tutup chat"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </header>

        <div class="bw-chat-messages" id="bwChatMessages" aria-live="polite"></div>

        <div class="bw-chat-suggestions" id="bwChatSuggestions">
          ${chipsHtml}
        </div>

        <footer class="bw-chat-footer">
          <form class="bw-chat-form" id="bwChatForm">
            <textarea
              id="bwChatInput"
              class="bw-chat-textarea"
              rows="1"
              placeholder="Tanya ukuran, kustom ukuran, harga, atau produk bambu..."
              aria-label="Tulis pesan untuk Bambu Wulung AI"
            ></textarea>
            <button type="submit" class="bw-chat-send-btn" id="bwSendBtn" aria-label="Kirim pesan">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </form>
          <div class="bw-chat-meta-bar">
            <span>Powered by Groq AI</span>
            <button type="button" class="bw-chat-wa-link" id="bwQuickWaBtn">
              Konsultasi WhatsApp &rarr;
            </button>
          </div>
        </footer>
      </section>
    `;

    document.body.appendChild(root);
    return root;
  }

  /* --------------------------------------------------------------------------
     INISIALISASI & LOGIKA INTERAKSI
     -------------------------------------------------------------------------- */

  function initBambuWulungAI() {
    if (document.getElementById("bwChatRoot")) return;

    createWidgetDom();

    const bubbleEl = document.getElementById("bwChatBubble");
    const windowEl = document.getElementById("bwChatWindow");
    const headerEl = document.getElementById("bwChatHeader");
    const bubbleDot = document.getElementById("bwBubbleDot");
    const statusDot = document.getElementById("bwStatusDot");
    const statusLabel = document.getElementById("bwStatusLabel");

    const btnClearChat = document.getElementById("bwBtnClearChat");
    const btnCloseChat = document.getElementById("bwBtnCloseChat");

    const messagesEl = document.getElementById("bwChatMessages");
    const suggestionsEl = document.getElementById("bwChatSuggestions");
    const formEl = document.getElementById("bwChatForm");
    const inputEl = document.getElementById("bwChatInput");
    const sendBtn = document.getElementById("bwSendBtn");
    const quickWaBtn = document.getElementById("bwQuickWaBtn");

    let isOpen = false;
    let isLoading = false;
    let windowManuallyDragged = false;
    let bubblePos = { left: 0, top: 0 };
    let windowPos = { left: 0, top: 0 };
    let chatHistory = [];

    /* --- 1. Utilitas Batas Viewport & Posisi --- */

    function getSafeBottomMargin() {
      return window.innerWidth <= 960 ? 90 : 18;
    }

    function clampBubblePos(left, top) {
      const rect = bubbleEl.getBoundingClientRect();
      const bw = rect.width || 225;
      const bh = rect.height || 58;
      const margin = 10;
      const maxLeft = Math.max(margin, window.innerWidth - bw - margin);
      const maxTop = Math.max(margin, window.innerHeight - bh - margin);
      return {
        left: Math.min(Math.max(margin, left), maxLeft),
        top: Math.min(Math.max(margin, top), maxTop)
      };
    }

    function applyBubblePos(left, top) {
      bubblePos = clampBubblePos(left, top);
      bubbleEl.style.left = `${Math.round(bubblePos.left)}px`;
      bubbleEl.style.top = `${Math.round(bubblePos.top)}px`;
    }

    function getDefaultBubblePos() {
      const rect = bubbleEl.getBoundingClientRect();
      const bw = rect.width || 225;
      const bh = rect.height || 58;
      const rightMargin = window.innerWidth <= 640 ? 14 : 24;
      const bottomMargin = getSafeBottomMargin();
      return {
        left: window.innerWidth - bw - rightMargin,
        top: window.innerHeight - bh - bottomMargin
      };
    }

    function loadInitialBubblePos() {
      let saved = null;
      try {
        const raw = localStorage.getItem(STORAGE_KEYS.BUBBLE_POS);
        if (raw) saved = JSON.parse(raw);
      } catch (_) {
        saved = null;
      }

      if (saved && typeof saved.left === "number" && typeof saved.top === "number") {
        applyBubblePos(saved.left, saved.top);
      } else {
        const def = getDefaultBubblePos();
        applyBubblePos(def.left, def.top);
      }
    }

    function saveBubblePos() {
      try {
        localStorage.setItem(STORAGE_KEYS.BUBBLE_POS, JSON.stringify(bubblePos));
      } catch (_) {}
    }

    function clampWindowPos(left, top) {
      const winW = windowEl.offsetWidth || Math.min(390, window.innerWidth - 20);
      const winH = windowEl.offsetHeight || Math.min(560, window.innerHeight - 32);
      const margin = window.innerWidth <= 640 ? 10 : 14;
      const maxLeft = Math.max(margin, window.innerWidth - winW - margin);
      const maxTop = Math.max(margin, window.innerHeight - winH - margin);
      return {
        left: Math.min(Math.max(margin, left), maxLeft),
        top: Math.min(Math.max(margin, top), maxTop)
      };
    }

    function applyWindowPos(left, top) {
      windowPos = clampWindowPos(left, top);
      windowEl.style.left = `${Math.round(windowPos.left)}px`;
      windowEl.style.top = `${Math.round(windowPos.top)}px`;
    }

    function anchorWindowNearBubble() {
      const bRect = bubbleEl.getBoundingClientRect();
      const winW = windowEl.offsetWidth || Math.min(390, window.innerWidth - 20);
      const winH = windowEl.offsetHeight || Math.min(560, window.innerHeight - 32);
      const gap = 12;

      const bubbleCenterX = bRect.left + bRect.width / 2;
      const targetLeft =
        bubbleCenterX > window.innerWidth / 2
          ? bRect.right - winW
          : bRect.left;

      const spaceAbove = bRect.top - gap;
      const spaceBelow = window.innerHeight - bRect.bottom - gap;
      const targetTop =
        spaceAbove >= winH || spaceAbove >= spaceBelow
          ? bRect.top - winH - gap
          : bRect.bottom + gap;

      applyWindowPos(targetLeft, targetTop);
    }

    /* --- 2. Drag Handler (Bubble & Window Header) --- */

    function setupBubbleDragging() {
      let dragging = false;
      let hasMoved = false;
      let pointerId = null;
      let startX = 0;
      let startY = 0;
      let originLeft = 0;
      let originTop = 0;

      bubbleEl.addEventListener("pointerdown", function (e) {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        dragging = true;
        hasMoved = false;
        pointerId = e.pointerId;
        startX = e.clientX;
        startY = e.clientY;
        originLeft = bubblePos.left;
        originTop = bubblePos.top;

        try {
          bubbleEl.setPointerCapture(pointerId);
        } catch (_) {}
      });

      bubbleEl.addEventListener("pointermove", function (e) {
        if (!dragging || e.pointerId !== pointerId) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        if (!hasMoved && Math.hypot(dx, dy) > 6) {
          hasMoved = true;
          bubbleEl.classList.add("is-dragging");
        }

        if (hasMoved) {
          applyBubblePos(originLeft + dx, originTop + dy);
          if (isOpen && !windowManuallyDragged) {
            anchorWindowNearBubble();
          }
        }
      });

      function endDrag(e) {
        if (!dragging || e.pointerId !== pointerId) return;
        dragging = false;
        bubbleEl.classList.remove("is-dragging");
        try {
          bubbleEl.releasePointerCapture(pointerId);
        } catch (_) {}

        if (hasMoved) {
          saveBubblePos();
        } else {
          toggleChatWindow();
        }
      }

      bubbleEl.addEventListener("pointerup", endDrag);
      bubbleEl.addEventListener("pointercancel", endDrag);

      bubbleEl.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleChatWindow();
        }
      });
    }

    function setupWindowDragging() {
      let dragging = false;
      let pointerId = null;
      let startX = 0;
      let startY = 0;
      let originLeft = 0;
      let originTop = 0;

      headerEl.addEventListener("pointerdown", function (e) {
        if (e.target.closest("button")) return;
        if (e.button !== 0 && e.pointerType === "mouse") return;
        dragging = true;
        pointerId = e.pointerId;
        startX = e.clientX;
        startY = e.clientY;
        originLeft = windowPos.left;
        originTop = windowPos.top;
        windowEl.classList.add("is-dragging");
        try {
          headerEl.setPointerCapture(pointerId);
        } catch (_) {}
      });

      headerEl.addEventListener("pointermove", function (e) {
        if (!dragging || e.pointerId !== pointerId) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.hypot(dx, dy) > 4) {
          windowManuallyDragged = true;
        }
        applyWindowPos(originLeft + dx, originTop + dy);
      });

      function endWindowDrag(e) {
        if (!dragging || e.pointerId !== pointerId) return;
        dragging = false;
        windowEl.classList.remove("is-dragging");
        try {
          headerEl.releasePointerCapture(pointerId);
        } catch (_) {}
      }

      headerEl.addEventListener("pointerup", endWindowDrag);
      headerEl.addEventListener("pointercancel", endWindowDrag);
    }

    /* --- 3. Status Groq AI --- */

    function refreshStatusUI() {
      const groq = getGroqConfig();
      const isReady = Boolean(groq.apiKey || groq.proxyUrl);
      const lang = getSiteLang();

      bubbleDot.classList.toggle("is-unconfigured", !isReady);
      statusDot.classList.toggle("is-unconfigured", !isReady);

      if (isReady) {
        statusLabel.textContent = lang === "en" ? "Groq AI • Online" : "Groq AI • Siap Melayani";
      } else {
        statusLabel.textContent = lang === "en" ? "Service Unavailable" : "Layanan Belum Aktif";
      }
    }

    /* --- 4. Render & Riwayat Pesan --- */

    function saveHistory() {
      try {
        sessionStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(chatHistory.slice(-30)));
      } catch (_) {}
    }

    function loadHistory() {
      try {
        const raw = sessionStorage.getItem(STORAGE_KEYS.HISTORY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) {
            chatHistory = parsed;
            return;
          }
        }
      } catch (_) {}
      chatHistory = [];
    }

    function getWelcomeMessage() {
      const cfg = getSiteConfig();
      const lang = getSiteLang();
      const waDisplay = cfg.whatsappDisplay || "0857 4079 5471";
      const waNumber = (cfg.whatsappNumber || "6285740795471").replace(/[^0-9]/g, "");
      const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(
        lang === "en"
          ? "Hello PT. Bambu Wulung Art, I would like to consult about standard sizes, custom sizes, and product prices."
          : "Halo PT. Bambu Wulung Art, saya ingin konsultasi mengenai ukuran, kustom ukuran, dan harga produk."
      )}`;

      if (lang === "en") {
        return (
          "Hello! I'm **Bambu Wulung AI**, the official assistant of **PT. Bambu Wulung Art** (Slawi, Tegal Regency).\n\n" +
          "Feel free to ask about **size recommendations**, bamboo craft options, or **price estimates**. " +
          `For **custom sizes** and **exact pricing**, please contact us directly via [WhatsApp ${waDisplay}](${waUrl}).`
        );
      }

      return (
        "Halo! Saya **Bambu Wulung AI**, asisten resmi **PT. Bambu Wulung Art** (Slawi, Kab. Tegal).\n\n" +
        "Silakan tanya seputar **rekomendasi ukuran**, pilihan produk kerajinan bambu, maupun **estimasi harga**. " +
        `Untuk pemesanan **kustom ukuran** dan info **harga lengkap**, Anda juga dapat langsung menghubungi kami melalui [WhatsApp ${waDisplay}](${waUrl}).`
      );
    }

    function appendMessageRow(msg, isError) {
      const row = document.createElement("div");
      row.className = `bw-msg-row ${msg.role === "user" ? "is-user" : "is-bot"}${isError ? " is-error" : ""}`;

      const bubble = document.createElement("div");
      bubble.className = "bw-msg-bubble";
      if (msg.role === "user") {
        bubble.textContent = msg.text;
      } else {
        bubble.innerHTML = renderMarkdownSafe(msg.text);
      }

      const time = document.createElement("span");
      time.className = "bw-msg-time";
      time.textContent = formatTime(msg.time);

      row.appendChild(bubble);
      row.appendChild(time);
      messagesEl.appendChild(row);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function renderAllMessages() {
      messagesEl.innerHTML = "";
      if (chatHistory.length === 0) {
        appendMessageRow({
          role: "assistant",
          text: getWelcomeMessage(),
          time: new Date().toISOString()
        });
        suggestionsEl.style.display = "flex";
      } else {
        chatHistory.forEach((m) => appendMessageRow(m, Boolean(m.isError)));
        suggestionsEl.style.display = chatHistory.some((m) => m.role === "user") ? "none" : "flex";
      }
    }

    function showTypingIndicator() {
      const row = document.createElement("div");
      row.className = "bw-msg-row is-bot";
      row.id = "bwTypingRow";
      row.innerHTML = `
        <div class="bw-msg-bubble">
          <div class="bw-typing-dots" aria-label="Bambu Wulung AI sedang mengetik">
            <span></span><span></span><span></span>
          </div>
        </div>
      `;
      messagesEl.appendChild(row);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function removeTypingIndicator() {
      const row = document.getElementById("bwTypingRow");
      if (row) row.remove();
    }

    /* --- 5. Kirim Pesan ke Groq AI --- */

    async function handleSendPrompt(rawPrompt) {
      const text = (rawPrompt || "").trim();
      if (!text || isLoading) return;

      const userMsg = {
        role: "user",
        text,
        time: new Date().toISOString()
      };

      chatHistory.push(userMsg);
      saveHistory();
      appendMessageRow(userMsg);
      suggestionsEl.style.display = "none";

      inputEl.value = "";
      inputEl.style.height = "auto";
      isLoading = true;
      sendBtn.disabled = true;
      showTypingIndicator();

      try {
        const replyText = await requestGroqReply(chatHistory);
        removeTypingIndicator();
        const botMsg = {
          role: "assistant",
          text: replyText,
          time: new Date().toISOString()
        };
        chatHistory.push(botMsg);
        saveHistory();
        appendMessageRow(botMsg);
      } catch (err) {
        removeTypingIndicator();
        let friendlyMsg = "";
        if (err.code === "MISSING_API_KEY" || err.status === 401 || err.status === 403) {
          friendlyMsg =
            getSiteLang() === "en"
              ? "Sorry, the AI service is currently unavailable. Please contact us directly via **Consult on WhatsApp →** below."
              : "Maaf, layanan AI sedang mengalami gangguan konfigurasi. Silakan langsung hubungi kami melalui tombol **Konsultasi WhatsApp →** di bawah.";
        } else if (err.status === 429) {
          friendlyMsg =
            getSiteLang() === "en"
              ? "Groq AI request limit reached. Please wait a few seconds and try again."
              : "Batas permintaan Groq AI sedang tercapai. Silakan tunggu beberapa detik lalu coba lagi.";
        } else {
          friendlyMsg =
            getSiteLang() === "en"
              ? `Sorry, unable to connect to Groq AI (${err.message || "network error"}). You can still reach us directly via **Consult on WhatsApp →** below.`
              : `Maaf, gagal terhubung ke Groq AI (${err.message || "gangguan jaringan"}). Anda tetap dapat langsung berkonsultasi via tombol **Konsultasi WhatsApp →** di bawah.`;
        }

        const errMsg = {
          role: "assistant",
          text: friendlyMsg,
          time: new Date().toISOString(),
          isError: true
        };
        appendMessageRow(errMsg, true);
      } finally {
        isLoading = false;
        sendBtn.disabled = false;
        inputEl.focus();
      }
    }

    /* --- 6. Buka / Tutup Jendela Chat --- */

    function openChatWindow() {
      isOpen = true;
      windowManuallyDragged = false;
      anchorWindowNearBubble();
      windowEl.classList.add("is-open");
      windowEl.setAttribute("aria-hidden", "false");
      bubbleEl.classList.add("is-open");
      bubbleEl.setAttribute("aria-expanded", "true");
      refreshStatusUI();
      setTimeout(() => {
        if (isOpen) inputEl.focus();
      }, 120);
    }

    function closeChatWindow() {
      isOpen = false;
      windowEl.classList.remove("is-open");
      windowEl.setAttribute("aria-hidden", "true");
      bubbleEl.classList.remove("is-open");
      bubbleEl.setAttribute("aria-expanded", "false");
    }

    function toggleChatWindow() {
      if (isOpen) {
        closeChatWindow();
      } else {
        openChatWindow();
      }
    }

    /* --- 7. Binding Event Listeners --- */

    loadInitialBubblePos();
    refreshStatusUI();
    loadHistory();
    renderAllMessages();
    setupBubbleDragging();
    setupWindowDragging();

    btnCloseChat.addEventListener("click", closeChatWindow);

    btnClearChat.addEventListener("click", function () {
      chatHistory = [];
      saveHistory();
      renderAllMessages();
    });

    formEl.addEventListener("submit", function (e) {
      e.preventDefault();
      handleSendPrompt(inputEl.value);
    });

    inputEl.addEventListener("input", function () {
      inputEl.style.height = "auto";
      inputEl.style.height = `${Math.min(inputEl.scrollHeight, 108)}px`;
    });

    inputEl.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSendPrompt(inputEl.value);
      }
    });

    suggestionsEl.addEventListener("click", function (e) {
      const chip = e.target.closest("[data-bw-prompt]");
      if (!chip) return;
      handleSendPrompt(chip.getAttribute("data-bw-prompt"));
    });

    quickWaBtn.addEventListener("click", function () {
      if (typeof getWhatsAppActionData === "function") {
        const wa = getWhatsAppActionData();
        if (wa.isConfirmed && wa.url) {
          window.open(wa.url, "_blank", "noopener,noreferrer");
          return;
        }
      }
      const waBtn = document.querySelector("[data-wa-general]");
      if (waBtn) waBtn.click();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen) {
        closeChatWindow();
      }
    });

    function applyChatbotLanguage() {
      const lang = getSiteLang();
      refreshStatusUI();
      const bubbleSub = bubbleEl.querySelector(".bw-chat-bubble-sub");
      if (bubbleSub) {
        bubbleSub.textContent = lang === "en" ? "Ask Sizes & Prices" : "Tanya Ukuran & Harga";
      }
      if (inputEl) {
        inputEl.placeholder =
          lang === "en"
            ? "Ask sizes, custom dimensions, prices, or bamboo crafts..."
            : "Tanya ukuran, kustom ukuran, harga, atau produk bambu...";
      }
      if (quickWaBtn) {
        quickWaBtn.innerHTML =
          lang === "en" ? "Consult on WhatsApp &rarr;" : "Konsultasi WhatsApp &rarr;";
      }
      const prompts = QUICK_PROMPTS_BY_LANG[lang] || QUICK_PROMPTS_BY_LANG.id;
      suggestionsEl.innerHTML = prompts
        .map(
          (q) =>
            `<button type="button" class="bw-chat-chip" data-bw-prompt="${escapeHtml(q)}">${escapeHtml(q)}</button>`
        )
        .join("");
      if (chatHistory.length === 0) {
        renderAllMessages();
      }
    }

    window.addEventListener("bw:langchange", applyChatbotLanguage);
    applyChatbotLanguage();

    window.addEventListener("resize", function () {
      applyBubblePos(bubblePos.left, bubblePos.top);
      if (isOpen) {
        if (windowManuallyDragged) {
          applyWindowPos(windowPos.left, windowPos.top);
        } else {
          anchorWindowNearBubble();
        }
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBambuWulungAI);
  } else {
    initBambuWulungAI();
  }
})();
