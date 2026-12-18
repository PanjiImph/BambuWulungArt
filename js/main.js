/**
 * ============================================================================
 * LOGIKA UTAMA WEBSITE - PT. BAMBU WULUNG ART
 * ============================================================================
 * Menangani:
 * 1. Navbar scroll state, active section indicator, & menu mobile
 * 2. Rendering katalog produk dinamis & filter kategori
 * 3. Penanganan gambar tidak tersedia (fallback SVG) & empty state
 * 4. Sinkronisasi data kontak & footer dari SITE_CONFIG (config.js)
 * 5. Integrasi tombol WhatsApp & Modal Pratinjau Draf Pesan
 * ============================================================================
 */

(function () {
  "use strict";

  const PLACEHOLDER_IMAGE = "assets/images/placeholder-produk.svg";

  /* --------------------------------------------------------------------------
     UTILITAS UMUM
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

  /**
   * Memasang fallback gambar secara aman agar gambar yang hilang/gagal muat
   * otomatis menampilkan ilustrasi placeholder tanpa infinite loop.
   */
  function attachImageFallback(imgEl) {
    if (!imgEl) return;
    imgEl.addEventListener("error", function () {
      if (imgEl.dataset.fallbackApplied === "true") return;
      imgEl.dataset.fallbackApplied = "true";
      imgEl.src = PLACEHOLDER_IMAGE;
    });
  }

  /* --------------------------------------------------------------------------
     1. MODAL PRATINJAU & AKSI WHATSAPP TERPUSAT
     -------------------------------------------------------------------------- */

  let lastFocusedElement = null;

  function openWhatsAppPreviewModal(productName) {
    const backdrop = document.getElementById("waModalBackdrop");
    if (!backdrop) return;

    const actionData = getWhatsAppActionData(productName);
    const titleEl = document.getElementById("waModalTitle");
    const messageEl = document.getElementById("waModalMessage");
    const urlEl = document.getElementById("waModalUrl");
    const feedbackEl = document.getElementById("waCopyFeedback");
    const copyBtn = document.getElementById("waCopyBtn");

    if (titleEl) {
      titleEl.textContent = productName
        ? `Pratinjau Pesan: ${productName}`
        : "Pratinjau Pesan Konsultasi WhatsApp";
    }
    if (messageEl) {
      messageEl.textContent = actionData.message;
    }
    if (urlEl) {
      urlEl.textContent = actionData.previewUrl;
    }
    if (feedbackEl) {
      feedbackEl.textContent = "";
    }
    if (copyBtn) {
      copyBtn.dataset.message = actionData.message;
    }

    lastFocusedElement = document.activeElement;
    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    const closeBtn = document.getElementById("waModalClose");
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeWhatsAppPreviewModal() {
    const backdrop = document.getElementById("waModalBackdrop");
    if (!backdrop) return;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  /**
   * Fungsi global yang dapat dipanggil dari halaman mana saja untuk memicu
   * aksi WhatsApp (membuka wa.me jika sudah dikonfirmasi, atau pratinjau draf).
   */
  window.handleWhatsAppAction = function (productName = null) {
    const actionData = getWhatsAppActionData(productName);
    if (actionData.isConfirmed && actionData.url) {
      window.open(actionData.url, "_blank", "noopener,noreferrer");
      return;
    }
    openWhatsAppPreviewModal(productName);
  };

  function initWhatsAppModalAndButtons() {
    const backdrop = document.getElementById("waModalBackdrop");
    const closeBtn = document.getElementById("waModalClose");
    const closeFooterBtn = document.getElementById("waModalCloseSecondary");
    const copyBtn = document.getElementById("waCopyBtn");
    const feedbackEl = document.getElementById("waCopyFeedback");

    if (closeBtn) {
      closeBtn.addEventListener("click", closeWhatsAppPreviewModal);
    }
    if (closeFooterBtn) {
      closeFooterBtn.addEventListener("click", closeWhatsAppPreviewModal);
    }
    if (backdrop) {
      backdrop.addEventListener("click", function (event) {
        if (event.target === backdrop) {
          closeWhatsAppPreviewModal();
        }
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && backdrop && backdrop.classList.contains("is-open")) {
        closeWhatsAppPreviewModal();
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        const text = copyBtn.dataset.message || "";
        if (!text) return;

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(text)
            .then(function () {
              if (feedbackEl) feedbackEl.textContent = "Draf pesan berhasil disalin.";
            })
            .catch(function () {
              fallbackCopyText(text, feedbackEl);
            });
        } else {
          fallbackCopyText(text, feedbackEl);
        }
      });
    }

    // Delegasi klik untuk seluruh tombol WhatsApp umum [data-wa-general]
    document.querySelectorAll("[data-wa-general]").forEach(function (trigger) {
      trigger.addEventListener("click", function (event) {
        event.preventDefault();
        window.handleWhatsAppAction(null);
      });
    });
  }

  function fallbackCopyText(text, feedbackEl) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      if (feedbackEl) feedbackEl.textContent = "Draf pesan berhasil disalin.";
    } catch (err) {
      if (feedbackEl) feedbackEl.textContent = "Silakan salin teks pesan secara manual.";
    }
    document.body.removeChild(textarea);
  }

  /* --------------------------------------------------------------------------
     2. NAVBAR, ACTIVE NAVIGATION STATE, & MENU MOBILE
     -------------------------------------------------------------------------- */

  function initNavbar() {
    const header = document.getElementById("siteHeader");
    const navToggle = document.getElementById("navToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    const iconMenu = document.getElementById("iconMenuOpen");
    const iconClose = document.getElementById("iconMenuClose");

    // Efek scroll navbar pada halaman utama
    if (header && !header.classList.contains("is-solid")) {
      const updateHeaderScroll = function () {
        if (window.scrollY > 12) {
          header.classList.add("is-scrolled");
        } else {
          header.classList.remove("is-scrolled");
        }
      };
      updateHeaderScroll();
      window.addEventListener("scroll", updateHeaderScroll, { passive: true });
    }

    // Menu mobile toggle
    function setMobileMenuState(open) {
      if (!mobileMenu || !navToggle) return;
      mobileMenu.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      mobileMenu.setAttribute("aria-hidden", String(!open));
      if (iconMenu && iconClose) {
        iconMenu.style.display = open ? "none" : "block";
        iconClose.style.display = open ? "block" : "none";
      }
    }

    if (navToggle && mobileMenu) {
      navToggle.addEventListener("click", function () {
        const isOpen = mobileMenu.classList.contains("is-open");
        setMobileMenuState(!isOpen);
      });

      mobileMenu.querySelectorAll("a, button").forEach(function (el) {
        el.addEventListener("click", function () {
          setMobileMenuState(false);
        });
      });

      document.addEventListener("click", function (event) {
        if (
          mobileMenu.classList.contains("is-open") &&
          !mobileMenu.contains(event.target) &&
          !navToggle.contains(event.target)
        ) {
          setMobileMenuState(false);
        }
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
          setMobileMenuState(false);
          navToggle.focus();
        }
      });
    }

    // Active section highlight saat scroll (hanya di halaman utama)
    const sectionIds = ["beranda", "profil", "katalog", "cara-memesan", "kontak"];
    const sections = sectionIds
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(Boolean);

    if (sections.length > 0) {
      function setActiveLink(activeId) {
        const navLinks = document.querySelectorAll(
          ".nav-link[data-section], .pill-nav-item[data-section]"
        );
        navLinks.forEach(function (link) {
          const isMatch = link.dataset.section === activeId;
          link.classList.toggle("active", isMatch);
          if (isMatch) {
            link.setAttribute("aria-current", "page");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      }

      const updateActiveSection = function () {
        const scrollPosition = window.scrollY + 140;
        let currentId = sectionIds[0];

        sections.forEach(function (section) {
          if (section.offsetTop <= scrollPosition) {
            currentId = section.id;
          }
        });

        setActiveLink(currentId);
      };

      updateActiveSection();
      window.addEventListener("scroll", updateActiveSection, { passive: true });
    }
  }

  /* --------------------------------------------------------------------------
     2B. FLOATING PILL MOBILE NAVIGATION (Nuansa Bambu Wulung)
     -------------------------------------------------------------------------- */

  function initFloatingMobileNav() {
    if (document.getElementById("mobileFloatingNav")) return;

    const path = (window.location.pathname || "").toLowerCase();
    const isKatalogPage = path.includes("katalog.html");
    const isDetailPage = path.includes("detail-produk.html");
    const isHomePage = !isKatalogPage && !isDetailPage;

    const prefix = isHomePage ? "" : "index.html";
    const nav = document.createElement("nav");
    nav.id = "mobileFloatingNav";
    nav.className = "mobile-floating-nav";
    nav.setAttribute("aria-label", "Navigasi mobile cepat");

    nav.innerHTML = `
      <div class="floating-pill-bar">
        <a class="pill-nav-item ${isHomePage ? "active" : ""}" href="${prefix}#beranda" data-section="beranda">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
          <span>Beranda</span>
        </a>

        <a class="pill-nav-item" href="${prefix}#profil" data-section="profil">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <span>Profil</span>
        </a>

        <a class="pill-nav-center ${isKatalogPage || isDetailPage ? "active" : ""}" href="katalog.html" aria-label="Buka Katalog Produk" ${isKatalogPage ? 'aria-current="page"' : ""}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="3" width="7" height="7" rx="1.5"></rect>
            <rect x="14" y="3" width="7" height="7" rx="1.5"></rect>
            <rect x="14" y="14" width="7" height="7" rx="1.5"></rect>
            <rect x="3" y="14" width="7" height="7" rx="1.5"></rect>
          </svg>
          <span>Katalog</span>
        </a>

        <a class="pill-nav-item" href="${prefix}#cara-memesan" data-section="cara-memesan">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M9 11l3 3L22 4"></path>
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
          </svg>
          <span>Pesan</span>
        </a>

        <a class="pill-nav-item" href="${prefix}#kontak" data-section="kontak">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
          </svg>
          <span>Kontak</span>
        </a>
      </div>
    `;

    document.body.appendChild(nav);
  }

  /* --------------------------------------------------------------------------
     2C. ANIMASI SCROLL BAMBU HIJAU DI PINGGIR KIRI & KANAN HALAMAN
     -------------------------------------------------------------------------- */

  function initBambooScrollAnimation() {
    if (document.getElementById("bambooScrollRight")) return;

    const leafThresholds = [0.16, 0.34, 0.54, 0.74, 0.9];

    // Sisi Kanan: Batang Bambu Hijau Tumbuh + Daun Bermekaran per Ruas
    const rightWrap = document.createElement("div");
    rightWrap.id = "bambooScrollRight";
    rightWrap.className = "bamboo-scroll-edge bamboo-scroll-right";
    rightWrap.setAttribute("aria-hidden", "true");

    const leavesHtml = leafThresholds
      .map(function (t, idx) {
        const topPercent = Math.round(t * 100);
        const flipY = idx % 2 === 1 ? "scaleY(-1)" : "";
        return `
          <svg class="bamboo-right-leaf" data-threshold="${t}" style="top:${topPercent}%;" viewBox="0 0 36 22" fill="none">
            <g style="transform-origin:center;${flipY ? "transform:" + flipY : ""}">
              <path d="M35 12 C24 3 11 2 1 8 C11 14 23 16 35 12 Z" fill="#5C872E" />
              <path d="M34 12 C24 10 14 9 5 9" stroke="#A6D16C" stroke-width="1.2" stroke-linecap="round" opacity="0.7" />
            </g>
          </svg>
        `;
      })
      .join("");

    rightWrap.innerHTML = `
      <div class="bamboo-stalk-track">
        <div class="bamboo-stalk-grow" id="bambooStalkGrow"></div>
        ${leavesHtml}
      </div>
    `;

    // Sisi Kiri: Garis Batang Halus & Rumpun Daun Bambu Hijau Parallax
    const leftWrap = document.createElement("div");
    leftWrap.id = "bambooScrollLeft";
    leftWrap.className = "bamboo-scroll-edge bamboo-scroll-left";
    leftWrap.setAttribute("aria-hidden", "true");
    leftWrap.innerHTML = `
      <div class="bamboo-left-rail"></div>
      <svg class="bamboo-left-cluster bamboo-left-cluster--top" id="bambooLeftTop" viewBox="0 0 64 90" fill="none">
        <path d="M8 0 L8 90" stroke="#5C872E" stroke-width="4" stroke-linecap="round" opacity="0.55" />
        <line x1="4" y1="32" x2="12" y2="32" stroke="#F4E5CE" stroke-width="2" />
        <line x1="4" y1="68" x2="12" y2="68" stroke="#F4E5CE" stroke-width="2" />
        <path d="M10 30 C24 18 42 18 58 26 C42 32 25 34 10 30 Z" fill="#5C872E" />
        <path d="M10 42 C24 44 38 52 50 64 C34 58 20 52 10 42 Z" fill="#4B7223" opacity="0.85" />
      </svg>
      <svg class="bamboo-left-cluster bamboo-left-cluster--bottom" id="bambooLeftBottom" viewBox="0 0 64 90" fill="none">
        <path d="M8 0 L8 90" stroke="#5C872E" stroke-width="4" stroke-linecap="round" opacity="0.55" />
        <line x1="4" y1="28" x2="12" y2="28" stroke="#F4E5CE" stroke-width="2" />
        <line x1="4" y1="64" x2="12" y2="64" stroke="#F4E5CE" stroke-width="2" />
        <path d="M10 26 C26 14 44 16 58 24 C42 30 24 32 10 26 Z" fill="#6D9B39" />
        <path d="M10 60 C24 52 38 52 52 58 C38 64 24 66 10 60 Z" fill="#5C872E" opacity="0.85" />
      </svg>
    `;

    document.body.appendChild(leftWrap);
    document.body.appendChild(rightWrap);

    const stalkEl = document.getElementById("bambooStalkGrow");
    const leafEls = rightWrap.querySelectorAll(".bamboo-right-leaf");
    const leftTopEl = document.getElementById("bambooLeftTop");
    const leftBottomEl = document.getElementById("bambooLeftBottom");

    let ticking = false;

    function updateBambooScroll() {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;

      if (stalkEl) {
        const scaleVal = Math.max(0.06, progress);
        stalkEl.style.transform = `scaleY(${scaleVal.toFixed(4)})`;
      }

      leafEls.forEach(function (leaf) {
        const threshold = parseFloat(leaf.dataset.threshold || "0.2");
        leaf.classList.toggle("is-bloomed", progress >= threshold);
      });

      const sway = Math.sin(progress * Math.PI * 5) * 4.5;
      if (leftTopEl) {
        const shiftTop = progress * 55;
        leftTopEl.style.transform = `translate3d(0, ${shiftTop.toFixed(1)}px, 0) rotate(${sway.toFixed(2)}deg)`;
      }
      if (leftBottomEl) {
        const shiftBot = -progress * 48;
        leftBottomEl.style.transform = `translate3d(0, ${shiftBot.toFixed(1)}px, 0) rotate(${(-sway).toFixed(2)}deg)`;
      }

      ticking = false;
    }

    function requestScrollTick() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateBambooScroll);
      }
    }

    updateBambooScroll();
    window.addEventListener("scroll", requestScrollTick, { passive: true });
    window.addEventListener("resize", requestScrollTick, { passive: true });
  }

  /* --------------------------------------------------------------------------
     3. SINKRONISASI DATA KONTAK & FOOTER DARI SITE_CONFIG
     -------------------------------------------------------------------------- */

  function getSocialIconSvg(platform) {
    const p = String(platform || "").toLowerCase();
    if (p.includes("instagram")) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
      </svg>`;
    }
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
    </svg>`;
  }

  function initSiteConfigBindings() {
    if (typeof SITE_CONFIG === "undefined") return;

    // Alamat di section Kontak
    const contactAddressEl = document.getElementById("contactAddressValue");
    const contactAddressNoteEl = document.getElementById("contactAddressNote");
    if (contactAddressEl) {
      if (SITE_CONFIG.addressConfirmed && SITE_CONFIG.fullAddress) {
        contactAddressEl.textContent = SITE_CONFIG.fullAddress;
        if (contactAddressNoteEl) contactAddressNoteEl.style.display = "none";
      } else {
        contactAddressEl.textContent = SITE_CONFIG.locationRegion;
        if (contactAddressNoteEl) {
          contactAddressNoteEl.textContent = SITE_CONFIG.addressPlaceholderNote;
        }
      }
    }

    // Nomor WhatsApp di section Kontak
    const contactWaValueEl = document.getElementById("contactWaValue");
    const contactWaNoteEl = document.getElementById("contactWaNote");
    const contactStatusDot = document.getElementById("contactStatusDot");
    const contactStatusText = document.getElementById("contactStatusText");

    if (contactWaValueEl) {
      if (SITE_CONFIG.whatsappConfirmed && SITE_CONFIG.whatsappNumber) {
        contactWaValueEl.textContent = SITE_CONFIG.whatsappDisplay || SITE_CONFIG.whatsappNumber;
        if (contactWaNoteEl) {
          contactWaNoteEl.textContent = "Terhubung langsung ke WhatsApp resmi pemilik.";
        }
      } else {
        contactWaValueEl.textContent = SITE_CONFIG.whatsappDisplay;
        if (contactWaNoteEl) {
          contactWaNoteEl.textContent =
            "Tombol WhatsApp saat ini menampilkan pratinjau draf pesan hingga nomor resmi disetujui pemilik.";
        }
      }
    }

    if (contactStatusDot && contactStatusText) {
      if (SITE_CONFIG.whatsappConfirmed && SITE_CONFIG.whatsappNumber) {
        contactStatusDot.classList.add("is-confirmed");
        contactStatusText.textContent = "WhatsApp Resmi Aktif";
      } else {
        contactStatusDot.classList.remove("is-confirmed");
        contactStatusText.textContent = "Mode Pratinjau (Menunggu Konfirmasi Nomor WA)";
      }
    }

    // Email resmi di section Kontak
    const contactEmailEl = document.getElementById("contactEmailValue");
    if (contactEmailEl) {
      if (SITE_CONFIG.emailConfirmed && SITE_CONFIG.email) {
        contactEmailEl.innerHTML = `<a href="mailto:${escapeHtml(SITE_CONFIG.email)}" style="text-decoration:underline;">${escapeHtml(SITE_CONFIG.email)}</a>`;
      } else {
        contactEmailEl.textContent = "Belum dipublikasikan";
      }
    }

    // Media sosial di section Kontak
    const contactSocialWrap = document.getElementById("contactSocialValue");
    if (contactSocialWrap) {
      if (
        SITE_CONFIG.socialMediaConfirmed &&
        Array.isArray(SITE_CONFIG.socialMedia) &&
        SITE_CONFIG.socialMedia.length > 0
      ) {
        contactSocialWrap.innerHTML = `<div style="display:flex;flex-direction:column;gap:8px;margin-top:4px;max-width:100%;">${SITE_CONFIG.socialMedia
          .map(function (soc) {
            return `<a href="${escapeHtml(soc.url)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:flex-start;gap:7px;text-decoration:underline;max-width:100%;overflow-wrap:anywhere;word-break:break-word;">
              <span style="display:inline-flex;width:16px;height:16px;flex-shrink:0;margin-top:3px;color:var(--color-bamboo-green-dark);">${getSocialIconSvg(soc.platform)}</span>
              <span>${escapeHtml(soc.platform)}: ${escapeHtml(soc.handle)}</span>
            </a>`;
          })
          .join("")}</div>`;
      } else {
        contactSocialWrap.textContent = "Belum dipublikasikan (menunggu konfirmasi akun resmi pemilik)";
      }
    }

    // Footer: Lokasi, WhatsApp, Email, & Media Sosial
    const footerLocationEl = document.getElementById("footerLocationText");
    if (footerLocationEl) {
      footerLocationEl.textContent =
        SITE_CONFIG.addressConfirmed && SITE_CONFIG.fullAddress
          ? SITE_CONFIG.fullAddress
          : SITE_CONFIG.locationRegion;
    }

    const footerWaLabel = document.getElementById("footerWaLabel");
    if (footerWaLabel) {
      footerWaLabel.textContent =
        SITE_CONFIG.whatsappConfirmed && SITE_CONFIG.whatsappNumber
          ? SITE_CONFIG.whatsappDisplay || SITE_CONFIG.whatsappNumber
          : "Tanya via WhatsApp (Pratinjau)";
    }

    const footerEmailContainer = document.getElementById("footerEmailContainer");
    if (footerEmailContainer) {
      if (SITE_CONFIG.emailConfirmed && SITE_CONFIG.email) {
        footerEmailContainer.innerHTML = `
          <a class="footer-contact-link" href="mailto:${escapeHtml(SITE_CONFIG.email)}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2"></rect>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
            </svg>
            <span>${escapeHtml(SITE_CONFIG.email)}</span>
          </a>
        `;
      } else {
        footerEmailContainer.innerHTML = "";
      }
    }

    const footerSocialContainer = document.getElementById("footerSocialContainer");
    if (footerSocialContainer) {
      if (
        SITE_CONFIG.socialMediaConfirmed &&
        Array.isArray(SITE_CONFIG.socialMedia) &&
        SITE_CONFIG.socialMedia.length > 0
      ) {
        footerSocialContainer.innerHTML = `<div class="footer-social-list">${SITE_CONFIG.socialMedia
          .map(function (soc) {
            return `<a class="footer-social-link" href="${escapeHtml(soc.url)}" target="_blank" rel="noopener noreferrer">
              ${getSocialIconSvg(soc.platform)}
              <span>${escapeHtml(soc.platform)}: ${escapeHtml(soc.handle)}</span>
            </a>`;
          })
          .join("")}</div>`;
      } else {
        footerSocialContainer.innerHTML = `<p class="footer-social-note">Media sosial resmi akan ditampilkan setelah dikonfirmasi pemilik UMKM.</p>`;
      }
    }
  }

  /* --------------------------------------------------------------------------
     4. RENDER KATALOG PRODUK & FILTER KATEGORI (Halaman Utama)
     -------------------------------------------------------------------------- */

  function createProductCardElement(product) {
    const article = document.createElement("article");
    article.className = "product-card";
    article.dataset.category = product.category;

    const priceInfo = formatProductPrice(product);
    const detailUrl = `detail-produk.html?id=${encodeURIComponent(product.id)}`;
    const demoBadgeHtml = product.isDemo
      ? `<span class="product-demo-badge">Data Demonstrasi</span>`
      : "";

    article.innerHTML = `
      <a class="product-card-media" href="${detailUrl}" aria-label="Lihat detail ${escapeHtml(product.name)}">
        <img
          src="${escapeHtml(product.image)}"
          alt="${escapeHtml(product.imageAlt || product.name)}"
          loading="lazy"
          decoding="async"
          width="480"
          height="360"
        />
        ${demoBadgeHtml}
      </a>
      <div class="product-card-body">
        <h3 class="product-card-title">
          <a href="${detailUrl}">${escapeHtml(product.name)}</a>
        </h3>
        <p class="product-card-category">Kategori: ${escapeHtml(product.category)}</p>
        <p class="product-card-price ${priceInfo.isConfirmed ? "" : "is-unconfirmed"}">
          ${escapeHtml(priceInfo.text)}
        </p>
        <div class="product-card-footer">
          <a class="btn-detail-card" href="${detailUrl}">
            <span>Lihat Detail</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </a>
        </div>
      </div>
    `;

    const img = article.querySelector("img");
    attachImageFallback(img);
    return article;
  }

  window.createProductCardElement = createProductCardElement;
  window.attachImageFallback = attachImageFallback;

  function initFeaturedCatalog() {
    const featuredGrid = document.getElementById("featuredCatalogGrid");
    if (!featuredGrid) return;

    const allProducts = typeof getAllProducts === "function" ? getAllProducts() : [];
    const featuredProducts =
      typeof getFeaturedProducts === "function"
        ? getFeaturedProducts()
        : allProducts.slice(0, 4);

    const totalCountBadge = document.getElementById("homeTotalCount");
    if (totalCountBadge) {
      totalCountBadge.textContent = String(allProducts.length);
    }

    const viewAllBtn = document.getElementById("homeViewAllCatalogBtn");
    if (viewAllBtn && allProducts.length > 0) {
      const span = viewAllBtn.querySelector("span");
      if (span) {
        span.textContent = `Lihat Semua ${allProducts.length} Produk di Katalog`;
      }
    }

    featuredGrid.innerHTML = "";
    if (!featuredProducts || featuredProducts.length === 0) {
      featuredGrid.innerHTML = `
        <div class="catalog-state" role="status">
          <h3>Produk Unggulan Belum Tersedia</h3>
          <p>Silakan buka halaman katalog lengkap atau hubungi kami via WhatsApp.</p>
          <a href="katalog.html" class="btn btn-primary">Buka Katalog</a>
        </div>
      `;
      return;
    }

    const fragment = document.createDocumentFragment();
    featuredProducts.forEach(function (product) {
      fragment.appendChild(createProductCardElement(product));
    });
    featuredGrid.appendChild(fragment);
  }

  function initCatalog() {
    const grid = document.getElementById("catalogGrid");
    const filterButtons = document.querySelectorAll(".filter-btn[data-category]");
    const summaryBar = document.getElementById("catalogSummaryBar");
    const demoBanner = document.getElementById("catalogDemoBanner");
    const loadMoreWrap = document.getElementById("catalogLoadMore");
    const btnLoadMore = document.getElementById("btnLoadMoreProducts");
    const btnShowAll = document.getElementById("btnShowAllProducts");

    if (!grid) return;

    const PAGE_SIZE = 12;
    const allProducts = typeof getAllProducts === "function" ? getAllProducts() : [];
    let activeCategory = "Semua Produk";
    let visibleCount = PAGE_SIZE;

    // Tampilkan catatan banner demonstrasi hanya jika masih ada produk isDemo
    if (demoBanner) {
      const hasDemoItems = allProducts.some(function (item) {
        return Boolean(item.isDemo);
      });
      demoBanner.hidden = !hasDemoItems;
    }

    // Tambahkan jumlah produk di masing-masing tombol filter kategori
    filterButtons.forEach(function (btn) {
      const cat = btn.dataset.category;
      const count =
        cat === "Semua Produk"
          ? allProducts.length
          : allProducts.filter(function (item) {
              return item.category.toLowerCase() === cat.toLowerCase();
            }).length;

      let badge = btn.querySelector(".filter-count");
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "filter-count";
        btn.appendChild(badge);
      }
      badge.textContent = String(count);
    });

    function getFilteredProducts(category) {
      if (category === "Semua Produk") return allProducts;
      return allProducts.filter(function (item) {
        return item.category.toLowerCase() === category.toLowerCase();
      });
    }

    function renderCatalogView() {
      grid.innerHTML = "";

      if (!allProducts || allProducts.length === 0) {
        if (loadMoreWrap) loadMoreWrap.hidden = true;
        if (summaryBar) summaryBar.textContent = "";
        grid.innerHTML = `
          <div class="catalog-state" role="status">
            <h3>Katalog Produk Belum Tersedia</h3>
            <p>Daftar produk PT. Bambu Wulung Art sedang dalam proses pembaruan. Silakan hubungi kami melalui WhatsApp untuk informasi ketersediaan produk terbaru.</p>
            <button type="button" class="btn btn-primary" data-wa-empty-trigger>Hubungi Kami</button>
          </div>
        `;
        const trigger = grid.querySelector("[data-wa-empty-trigger]");
        if (trigger) {
          trigger.addEventListener("click", function () {
            window.handleWhatsAppAction(null);
          });
        }
        return;
      }

      const filtered = getFilteredProducts(activeCategory);

      if (filtered.length === 0) {
        if (loadMoreWrap) loadMoreWrap.hidden = true;
        if (summaryBar) {
          summaryBar.textContent = `Tidak ditemukan produk pada kategori ${activeCategory}.`;
        }
        grid.innerHTML = `
          <div class="catalog-state" role="status">
            <h3>Belum Ada Produk di Kategori "${escapeHtml(activeCategory)}"</h3>
            <p>Saat ini belum ada produk yang ditampilkan pada kategori ini. Anda dapat melihat seluruh koleksi produk lainnya atau langsung bertanya melalui WhatsApp.</p>
            <button type="button" class="btn btn-outline-dark" id="resetFilterBtn">Lihat Semua Produk</button>
          </div>
        `;
        const resetBtn = document.getElementById("resetFilterBtn");
        if (resetBtn) {
          resetBtn.addEventListener("click", function () {
            applyCategorySelection("Semua Produk");
          });
        }
        return;
      }

      const itemsToShow = filtered.slice(0, visibleCount);
      const fragment = document.createDocumentFragment();
      itemsToShow.forEach(function (product) {
        fragment.appendChild(createProductCardElement(product));
      });
      grid.appendChild(fragment);

      if (summaryBar) {
        summaryBar.textContent = `Menampilkan ${itemsToShow.length} dari ${filtered.length} produk (${activeCategory}).`;
      }

      const remaining = filtered.length - itemsToShow.length;
      if (loadMoreWrap && btnLoadMore && btnShowAll) {
        if (remaining > 0) {
          loadMoreWrap.hidden = false;
          const nextStep = Math.min(PAGE_SIZE, remaining);
          btnLoadMore.textContent = `Tampilkan ${nextStep} Produk Lagi (Sisa ${remaining})`;
          btnShowAll.textContent = `Tampilkan Semua (${filtered.length})`;
        } else {
          loadMoreWrap.hidden = true;
        }
      }
    }

    function applyCategorySelection(category) {
      activeCategory = category;
      visibleCount = PAGE_SIZE;
      filterButtons.forEach(function (btn) {
        const isActive = btn.dataset.category === category;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
      renderCatalogView();
    }

    if (btnLoadMore) {
      btnLoadMore.addEventListener("click", function () {
        visibleCount += PAGE_SIZE;
        renderCatalogView();
      });
    }

    if (btnShowAll) {
      btnShowAll.addEventListener("click", function () {
        visibleCount = allProducts.length;
        renderCatalogView();
      });
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyCategorySelection(btn.dataset.category);
      });
    });

    // Tautan kategori di Footer langsung memfilter katalog & scroll ke katalog
    document.querySelectorAll("[data-footer-category]").forEach(function (link) {
      link.addEventListener("click", function () {
        const targetCategory = link.dataset.footerCategory;
        if (targetCategory) {
          applyCategorySelection(targetCategory);
        }
      });
    });

    // Periksa parameter URL ?kategori=... (misalnya navigasi dari halaman detail)
    const params = new URLSearchParams(window.location.search);
    const initialCategory = params.get("kategori");
    const validCategories = Array.from(filterButtons).map(function (b) {
      return b.dataset.category;
    });

    if (initialCategory && validCategories.includes(initialCategory)) {
      applyCategorySelection(initialCategory);
    } else {
      applyCategorySelection("Semua Produk");
    }
  }

  /* --------------------------------------------------------------------------
     INISIALISASI GLOBAL
     -------------------------------------------------------------------------- */

  document.addEventListener("DOMContentLoaded", function () {
    // Pasang fallback pada semua gambar statis (hero, profil, dll.)
    document.querySelectorAll("img[data-fallback]").forEach(attachImageFallback);

    initFloatingMobileNav();
    initBambooScrollAnimation();
    initNavbar();
    initSiteConfigBindings();
    initWhatsAppModalAndButtons();
    initFeaturedCatalog();
    initCatalog();
  });
})();
