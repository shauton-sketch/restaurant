/**
 * EMBER & DOUGH — Interactive Script
 * Handles:
 *  1. Bilingual switching (zh / en) directly via HTML .lang-zh & .lang-en
 *  2. Menu category tabs + multi-tag dietary filtering
 *  3. Dish detail modal reading directly from HTML menu cards
 *  4. Accessible mobile drawer navigation
 */

(function () {
  const htmlEl = document.documentElement;
  const langToggleBtn = document.getElementById("lang-toggle");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  // ------------------------------------------------------------------------
  // 1. Bilingual Language Toggle
  // ------------------------------------------------------------------------
  const PAGE_TITLES = {
    zh: "EMBER & DOUGH | 暗黑街頭漢堡 × 義式小點",
    en: "EMBER & DOUGH | Street Smash Burgers × Italian Bites",
  };

  function getSavedLang() {
    try {
      const saved = localStorage.getItem("ember_dough_lang");
      if (saved === "zh" || saved === "en") return saved;
    } catch (_) {
      // Ignore storage errors on restricted file:// contexts
    }
    return "zh";
  }

  function applyLang(lang) {
    htmlEl.setAttribute("data-lang", lang);
    htmlEl.setAttribute("lang", lang === "zh" ? "zh-Hant" : "en");
    document.title = PAGE_TITLES[lang] || PAGE_TITLES.zh;
    if (langToggleBtn) {
      langToggleBtn.setAttribute(
        "aria-label",
        lang === "zh" ? "Switch to English" : "切換為繁體中文"
      );
    }
    try {
      localStorage.setItem("ember_dough_lang", lang);
    } catch (_) {}
  }

  applyLang(getSavedLang());

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      const current = htmlEl.getAttribute("data-lang") === "en" ? "en" : "zh";
      applyLang(current === "zh" ? "en" : "zh");
    });
  }

  // ------------------------------------------------------------------------
  // 2. Mobile Drawer Navigation
  // ------------------------------------------------------------------------
  function setDrawerOpen(isOpen) {
    if (!mobileDrawer || !mobileMenuBtn) return;
    mobileDrawer.classList.toggle("is-open", isOpen);
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("nav-open", isOpen);
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.contains("is-open");
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });
  }

  // ------------------------------------------------------------------------
  // 3. Menu Category Tabs & Dietary Tag Filtering
  // ------------------------------------------------------------------------
  const categoryTabs = document.querySelectorAll("[data-category-tab]");
  const tagPills = document.querySelectorAll("[data-tag-filter]");
  const resetTagsBtn = document.getElementById("reset-filters-btn");
  const resetEmptyBtn = document.getElementById("reset-empty-btn");
  const menuCards = document.querySelectorAll(".menu-card");
  const menuEmptyState = document.getElementById("menu-empty");

  let activeCategory = "all";
  const activeTags = new Set();

  function filterMenu() {
    let visibleCount = 0;

    menuCards.forEach((card) => {
      const cardCat = card.dataset.category || "";
      const cardTags = (card.dataset.tags || "").split(/\s+/).filter(Boolean);

      const matchesCategory =
        activeCategory === "all" ||
        (activeCategory === "chef" && cardTags.includes("chef")) ||
        cardCat === activeCategory;

      const matchesTags =
        activeTags.size === 0 ||
        Array.from(activeTags).every((tag) => cardTags.includes(tag));

      const shouldShow = matchesCategory && matchesTags;
      card.hidden = !shouldShow;
      if (shouldShow) visibleCount += 1;
    });

    if (menuEmptyState) {
      menuEmptyState.hidden = visibleCount > 0;
    }
    if (resetTagsBtn) {
      resetTagsBtn.hidden = activeTags.size === 0;
    }
  }

  categoryTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCategory = tab.dataset.categoryTab || "all";
      categoryTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      filterMenu();
    });
  });

  tagPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const tag = pill.dataset.tagFilter;
      if (!tag) return;
      if (activeTags.has(tag)) {
        activeTags.delete(tag);
        pill.classList.remove("is-active");
        pill.setAttribute("aria-pressed", "false");
      } else {
        activeTags.add(tag);
        pill.classList.add("is-active");
        pill.setAttribute("aria-pressed", "true");
      }
      filterMenu();
    });
  });

  function resetAllFilters() {
    activeCategory = "all";
    activeTags.clear();
    categoryTabs.forEach((t) => {
      const isAll = t.dataset.categoryTab === "all";
      t.classList.toggle("is-active", isAll);
      t.setAttribute("aria-selected", String(isAll));
    });
    tagPills.forEach((p) => {
      p.classList.remove("is-active");
      p.setAttribute("aria-pressed", "false");
    });
    filterMenu();
  }

  if (resetTagsBtn) resetTagsBtn.addEventListener("click", resetAllFilters);
  if (resetEmptyBtn) resetEmptyBtn.addEventListener("click", resetAllFilters);

  // ------------------------------------------------------------------------
  // 4. Dish Detail Modal (Reads HTML inside clicked .menu-card)
  // ------------------------------------------------------------------------
  const modalBackdrop = document.getElementById("dish-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalImg = document.getElementById("modal-img");
  const modalBadges = document.getElementById("modal-badges");
  const modalTitle = document.getElementById("modal-title");
  const modalPrice = document.getElementById("modal-price");
  const modalDesc = document.getElementById("modal-desc");
  const modalExtra = document.getElementById("modal-extra");
  let lastFocusedCard = null;

  function openDishModal(card) {
    if (!modalBackdrop) return;
    lastFocusedCard = card;

    const img = card.querySelector(".menu-card__media img");
    const badges = card.querySelector(".menu-card__badges");
    const title = card.querySelector(".menu-card__title");
    const price = card.querySelector(".menu-card__price");
    const desc = card.querySelector(".menu-card__desc");
    const detail = card.querySelector(".menu-card__detail");

    if (img && modalImg) {
      modalImg.src = img.getAttribute("src") || "";
      modalImg.alt = img.getAttribute("alt") || "";
    }
    if (badges && modalBadges) modalBadges.innerHTML = badges.innerHTML;
    if (title && modalTitle) modalTitle.innerHTML = title.innerHTML;
    if (price && modalPrice) modalPrice.textContent = price.textContent;
    if (desc && modalDesc) modalDesc.innerHTML = desc.innerHTML;
    if (detail && modalExtra) modalExtra.innerHTML = detail.innerHTML;

    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeDishModal() {
    if (!modalBackdrop || !modalBackdrop.classList.contains("is-open")) return;
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocusedCard) {
      lastFocusedCard.focus();
      lastFocusedCard = null;
    }
  }

  menuCards.forEach((card) => {
    card.addEventListener("click", () => openDishModal(card));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openDishModal(card);
      }
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeDishModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (event) => {
      if (event.target === modalBackdrop) closeDishModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeDishModal();
      setDrawerOpen(false);
    }
  });
})();
