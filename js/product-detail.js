/**
 * ============================================================================
 * LOGIKA HALAMAN DETAIL PRODUK - PT. BAMBU WULUNG ART
 * ============================================================================
 * Membaca parameter `?id=` dari URL, mencari produk pada PRODUCTS_DATA,
 * merender informasi detail, menyiapkan pesan WhatsApp otomatis dengan nama
 * produk, serta menampilkan produk lainnya dari katalog.
 * ============================================================================
 */

(function () {
  "use strict";

  const PLACEHOLDER_IMAGE = "assets/images/placeholder-produk.svg";

  function escapeHtml(str) {
    if (typeof str !== "string") return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderNotFound(container) {
    document.title = "Produk Tidak Ditemukan — PT. Bambu Wulung Art";
    const breadcrumbCurrent = document.getElementById("breadcrumbProductName");
    if (breadcrumbCurrent) breadcrumbCurrent.textContent = "Produk Tidak Ditemukan";

    container.innerHTML = `
      <div class="detail-not-found" role="alert">
        <h1>Produk Tidak Ditemukan</h1>
        <p>Maaf, data produk yang Anda cari tidak tersedia atau tautan sudah berubah. Silakan kembali ke katalog untuk melihat koleksi kerajinan bambu PT. Bambu Wulung Art.</p>
        <a href="katalog.html" class="btn btn-primary">Kembali ke Katalog</a>
      </div>
    `;
  }

  function renderProductDetail(container, product) {
    document.title = `${product.name} — PT. Bambu Wulung Art`;

    const breadcrumbCurrent = document.getElementById("breadcrumbProductName");
    if (breadcrumbCurrent) breadcrumbCurrent.textContent = product.name;

    const priceInfo = formatProductPrice(product);
    const specs = Array.isArray(product.specifications) ? product.specifications : [];
    const waAction = getWhatsAppActionData(product.name);

    const demoBadgeHtml = product.isDemo
      ? `<span class="demo-pill">Data Demonstrasi</span>`
      : "";

    const specsHtml =
      specs.length > 0
        ? `
          <h2 class="detail-specs-heading">Spesifikasi &amp; Informasi Bahan</h2>
          <dl class="detail-specs-list">
            ${specs
              .map(function (spec) {
                return `
                  <div class="detail-specs-item">
                    <dt class="detail-specs-key">${escapeHtml(spec.label)}</dt>
                    <dd class="detail-specs-val">${escapeHtml(spec.value)}</dd>
                  </div>
                `;
              })
              .join("")}
          </dl>
        `
        : "";

    const ctaHelperNote = waAction.isConfirmed
      ? "Tombol di atas akan membuka WhatsApp resmi PT. Bambu Wulung Art dengan pesan otomatis yang sudah terisi."
      : "Nomor WhatsApp resmi sedang menunggu konfirmasi pemilik. Menekan tombol akan menampilkan pratinjau draf pesan otomatis untuk produk ini.";

    container.innerHTML = `
      <article class="detail-layout">
        <div class="detail-media-wrap">
          <div class="detail-image-frame">
            <img
              id="detailProductImage"
              src="${escapeHtml(product.image)}"
              alt="${escapeHtml(product.imageAlt || product.name)}"
              width="800"
              height="600"
            />
          </div>
          ${
            product.isDemo
              ? `<p class="detail-media-note">Catatan: Foto dan rincian di halaman ini merupakan <strong>data demonstrasi</strong> yang siap diperbarui dengan dokumentasi asli dari pemilik PT. Bambu Wulung Art.</p>`
              : ""
          }
        </div>

        <div class="detail-info">
          <div class="detail-badges">
            <span class="category-badge">${escapeHtml(product.category)}</span>
            ${demoBadgeHtml}
          </div>

          <h1 class="detail-title">${escapeHtml(product.name)}</h1>

          <div class="detail-price-box">
            <span class="detail-price-label">Informasi Harga</span>
            <p class="detail-price-value ${priceInfo.isConfirmed ? "" : "is-unconfirmed"}">
              ${escapeHtml(priceInfo.text)}
            </p>
            <div class="detail-availability">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
              <span>${escapeHtml(product.availability || "Informasi ketersediaan dapat dikonfirmasi melalui WhatsApp.")}</span>
            </div>
          </div>

          <p class="detail-description">${escapeHtml(product.description)}</p>

          ${specsHtml}

          <div class="detail-cta-area">
            <button type="button" id="productWhatsAppBtn" class="btn btn-whatsapp">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
              <span>Tanya Produk via WhatsApp</span>
            </button>
            <p class="detail-order-disclaimer">${escapeHtml(ctaHelperNote)} Seluruh kesepakatan harga, spesifikasi, dan pemesanan dilakukan langsung dengan pemilik usaha.</p>
          </div>
        </div>
      </article>
    `;

    // Pasang fallback gambar jika gambar produk tidak ditemukan
    const imgEl = document.getElementById("detailProductImage");
    if (imgEl) {
      if (typeof window.attachImageFallback === "function") {
        window.attachImageFallback(imgEl);
      } else {
        imgEl.addEventListener("error", function () {
          if (imgEl.dataset.fallbackApplied === "true") return;
          imgEl.dataset.fallbackApplied = "true";
          imgEl.src = PLACEHOLDER_IMAGE;
        });
      }
    }

    // Handler tombol WhatsApp khusus produk
    const waBtn = document.getElementById("productWhatsAppBtn");
    if (waBtn) {
      waBtn.addEventListener("click", function () {
        if (typeof window.handleWhatsAppAction === "function") {
          window.handleWhatsAppAction(product.name);
        }
      });
    }
  }

  function renderRelatedProducts(currentProductId) {
    const relatedSection = document.getElementById("relatedProductsSection");
    const relatedGrid = document.getElementById("relatedProductsGrid");
    if (!relatedSection || !relatedGrid) return;

    const allProducts = typeof getAllProducts === "function" ? getAllProducts() : [];
    const others = allProducts
      .filter(function (item) {
        return item.id !== currentProductId;
      })
      .slice(0, 4);

    if (others.length === 0) {
      relatedSection.hidden = true;
      return;
    }

    relatedGrid.innerHTML = "";
    const fragment = document.createDocumentFragment();
    others.forEach(function (item) {
      if (typeof window.createProductCardElement === "function") {
        fragment.appendChild(window.createProductCardElement(item));
      }
    });
    relatedGrid.appendChild(fragment);
  }

  document.addEventListener("DOMContentLoaded", function () {
    const container = document.getElementById("productDetailContainer");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");
    const product = typeof getProductById === "function" ? getProductById(productId) : null;

    if (!product) {
      renderNotFound(container);
      renderRelatedProducts(null);
      return;
    }

    renderProductDetail(container, product);
    renderRelatedProducts(product.id);
  });
})();
