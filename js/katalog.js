/**
 * ============================================================================
 * LOGIKA HALAMAN KATALOG LENGKAP - PT. BAMBU WULUNG ART (katalog.html)
 * ============================================================================
 * Menangani:
 * 1. Pencarian real-time (Search Bar) berdasarkan nama, kategori, & deskripsi
 * 2. Filter kategori (Semua Produk, Gazebo, Furnitur, Konstruksi, Pyan & Plafon,
 *    Souvenir, Lainnya) + penghitung jumlah produk otomatis
 * 3. Chip kata kunci cepat & parameter URL (?kategori=...&cari=...)
 * 4. Kontrol Muat Lebih Banyak (12 per tahap) & Tampilkan Semua
 * 5. Empty state pencarian/filter & reset filter cepat
 * ============================================================================
 */

(function () {
  "use strict";

  function escapeHtml(str) {
    if (typeof str !== "string") return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  document.addEventListener("DOMContentLoaded", function () {
    const grid = document.getElementById("katalogPageGrid");
    if (!grid) return;

    const searchInput = document.getElementById("katalogSearchInput");
    const clearSearchBtn = document.getElementById("katalogSearchClear");
    const filterButtons = document.querySelectorAll("#katalogFilters .filter-btn[data-category]");
    const quickTagButtons = document.querySelectorAll(".quick-tag-btn[data-query]");
    const summaryEl = document.getElementById("katalogResultSummary");
    const resetInlineBtn = document.getElementById("katalogResetInline");
    const loadMoreWrap = document.getElementById("katalogLoadMore");
    const btnLoadMore = document.getElementById("btnKatalogLoadMore");
    const btnShowAll = document.getElementById("btnKatalogShowAll");

    const PAGE_SIZE = 12;
    const allProducts = typeof getAllProducts === "function" ? getAllProducts() : [];

    let activeCategory = "Semua Produk";
    let searchQuery = "";
    let visibleCount = PAGE_SIZE;

    function normalizeText(value) {
      return String(value || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
    }

    function matchesSearch(product, query) {
      if (!query) return true;
      const tokens = normalizeText(query)
        .split(/\s+/)
        .filter(Boolean);
      if (tokens.length === 0) return true;

      const specsText = Array.isArray(product.specifications)
        ? product.specifications.map((s) => `${s.label} ${s.value}`).join(" ")
        : "";
      const visiblePrice =
        typeof formatProductPrice === "function" && formatProductPrice(product).isConfirmed
          ? product.price || ""
          : "";
      const haystack = normalizeText(
        `${product.name} ${product.category} ${product.description} ${visiblePrice} ${specsText}`
      );

      return tokens.every((token) => haystack.includes(token));
    }

    function updateFilterCounts() {
      filterButtons.forEach(function (btn) {
        const cat = btn.dataset.category;
        const count = allProducts.filter(function (item) {
          const inCat =
            cat === "Semua Produk" ||
            item.category.toLowerCase() === cat.toLowerCase();
          return inCat && matchesSearch(item, searchQuery);
        }).length;

        let badge = btn.querySelector(".filter-count");
        if (!badge) {
          badge = document.createElement("span");
          badge.className = "filter-count";
          btn.appendChild(badge);
        }
        badge.textContent = String(count);
      });
    }

    function getFilteredProducts() {
      return allProducts.filter(function (item) {
        const inCat =
          activeCategory === "Semua Produk" ||
          item.category.toLowerCase() === activeCategory.toLowerCase();
        return inCat && matchesSearch(item, searchQuery);
      });
    }

    function renderKatalog() {
      grid.innerHTML = "";
      updateFilterCounts();

      const hasFilter = activeCategory !== "Semua Produk" || searchQuery.trim() !== "";
      if (resetInlineBtn) {
        resetInlineBtn.hidden = !hasFilter;
      }
      if (clearSearchBtn) {
        clearSearchBtn.hidden = searchQuery.trim() === "";
      }

      if (!allProducts || allProducts.length === 0) {
        if (loadMoreWrap) loadMoreWrap.hidden = true;
        if (summaryEl) summaryEl.textContent = "Katalog produk belum tersedia.";
        grid.innerHTML = `
          <div class="catalog-state" role="status">
            <h3>Katalog Produk Belum Tersedia</h3>
            <p>Daftar produk PT. Bambu Wulung Art sedang dalam proses pembaruan. Silakan hubungi kami via WhatsApp untuk informasi produk terbaru.</p>
            <button type="button" class="btn btn-primary" data-wa-empty-trigger>Hubungi Kami</button>
          </div>
        `;
        const trigger = grid.querySelector("[data-wa-empty-trigger]");
        if (trigger) {
          trigger.addEventListener("click", function () {
            if (typeof window.handleWhatsAppAction === "function") {
              window.handleWhatsAppAction(null);
            }
          });
        }
        return;
      }

      const filtered = getFilteredProducts();

      if (filtered.length === 0) {
        if (loadMoreWrap) loadMoreWrap.hidden = true;
        if (summaryEl) {
          summaryEl.innerHTML = searchQuery
            ? `Tidak ditemukan produk untuk kata kunci <strong>"${escapeHtml(searchQuery)}"</strong> pada kategori <strong>${escapeHtml(activeCategory)}</strong>.`
            : `Belum ada produk pada kategori <strong>${escapeHtml(activeCategory)}</strong>.`;
        }

        grid.innerHTML = `
          <div class="catalog-state" role="status">
            <h3>Produk Tidak Ditemukan</h3>
            <p>Maaf, tidak ada produk yang cocok dengan pencarian Anda. Coba gunakan kata kunci lain (misalnya <em>gazebo</em>, <em>peci</em>, <em>gelas</em>, <em>kursi</em>, atau <em>plafon</em>) atau konsultasikan kebutuhan custom Anda langsung via WhatsApp.</p>
            <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">
              <button type="button" class="btn btn-outline-dark" id="katalogEmptyResetBtn">Reset Pencarian &amp; Filter</button>
              <button type="button" class="btn btn-whatsapp" id="katalogEmptyWaBtn">Tanya Produk Custom via WA</button>
            </div>
          </div>
        `;

        const resetBtn = document.getElementById("katalogEmptyResetBtn");
        if (resetBtn) {
          resetBtn.addEventListener("click", resetAllFilters);
        }
        const waBtn = document.getElementById("katalogEmptyWaBtn");
        if (waBtn) {
          waBtn.addEventListener("click", function () {
            if (typeof window.handleWhatsAppAction === "function") {
              window.handleWhatsAppAction(searchQuery ? `permintaan "${searchQuery}"` : null);
            }
          });
        }
        return;
      }

      const itemsToShow = filtered.slice(0, visibleCount);
      const fragment = document.createDocumentFragment();
      itemsToShow.forEach(function (product) {
        if (typeof window.createProductCardElement === "function") {
          fragment.appendChild(window.createProductCardElement(product));
        }
      });
      grid.appendChild(fragment);

      if (summaryEl) {
        const searchPart = searchQuery.trim()
          ? ` untuk pencarian <strong>"${escapeHtml(searchQuery.trim())}"</strong>`
          : "";
        summaryEl.innerHTML = `Menampilkan <strong>${itemsToShow.length}</strong> dari <strong>${filtered.length}</strong> produk (${escapeHtml(activeCategory)})${searchPart}.`;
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

    function setCategory(category) {
      activeCategory = category;
      visibleCount = PAGE_SIZE;
      filterButtons.forEach(function (btn) {
        const isActive = btn.dataset.category === category;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
      renderKatalog();
    }

    function resetAllFilters() {
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      setCategory("Semua Produk");
    }

    // Event Search Bar real-time
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        searchQuery = searchInput.value;
        visibleCount = PAGE_SIZE;
        renderKatalog();
      });
    }

    if (clearSearchBtn) {
      clearSearchBtn.addEventListener("click", function () {
        searchQuery = "";
        if (searchInput) {
          searchInput.value = "";
          searchInput.focus();
        }
        visibleCount = PAGE_SIZE;
        renderKatalog();
      });
    }

    // Event Quick Tag Chips
    quickTagButtons.forEach(function (chip) {
      chip.addEventListener("click", function () {
        const query = chip.dataset.query || "";
        searchQuery = query;
        if (searchInput) searchInput.value = query;
        // Set ke Semua Produk agar hasil pencarian kata kunci langsung luas
        setCategory("Semua Produk");
      });
    });

    // Event Filter Kategori
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setCategory(btn.dataset.category);
      });
    });

    // Event Footer kategori (di halaman katalog sendiri)
    document.querySelectorAll("[data-footer-category]").forEach(function (link) {
      link.addEventListener("click", function (event) {
        const targetCategory = link.dataset.footerCategory;
        if (targetCategory) {
          event.preventDefault();
          setCategory(targetCategory);
          const workspace = document.getElementById("daftar-produk");
          if (workspace) workspace.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    if (resetInlineBtn) {
      resetInlineBtn.addEventListener("click", resetAllFilters);
    }

    if (btnLoadMore) {
      btnLoadMore.addEventListener("click", function () {
        visibleCount += PAGE_SIZE;
        renderKatalog();
      });
    }

    if (btnShowAll) {
      btnShowAll.addEventListener("click", function () {
        visibleCount = allProducts.length;
        renderKatalog();
      });
    }

    // Inisialisasi dari query URL (?kategori=...&cari=...)
    const params = new URLSearchParams(window.location.search);
    const paramCat = params.get("kategori");
    const paramQuery = params.get("cari");

    if (paramQuery) {
      searchQuery = paramQuery;
      if (searchInput) searchInput.value = paramQuery;
    }

    const validCategories = Array.from(filterButtons).map((b) => b.dataset.category);
    if (paramCat && validCategories.includes(paramCat)) {
      setCategory(paramCat);
    } else {
      setCategory("Semua Produk");
    }
  });
})();
