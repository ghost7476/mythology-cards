// Global Site UX Module for World Mythology Mindmap Cards:
// 1. PWA Service Worker registration + Install App button
// 2. Dark Mode toggle + Font Size toggle
// 3. Collapsible Mobile Toolbar Drawer + Dynamic Scroll-Shrink Sticky Header (Desktop & Mobile)
// 4. Global Cross-Page Search Command Palette (Ctrl+K / Cmd+K)

(() => {
  const DARK_KEY = "mythology_dark_mode_v1";
  const FONT_KEY = "mythology_font_scale_v1";

  let isDark = false;
  let isLargeFont = false;
  try {
    isDark = localStorage.getItem(DARK_KEY) === "1";
    isLargeFont = localStorage.getItem(FONT_KEY) === "lg";
  } catch {}

  document.documentElement.classList.toggle("dark-mode", isDark);
  document.documentElement.classList.toggle("font-scale-lg", isLargeFont);

  if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  let deferredInstallPrompt = null;
  let installBtnEl = null;

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (installBtnEl) installBtnEl.hidden = false;
  });

  const toolbarActions = document.querySelector(".toolbar-actions");
  if (toolbarActions) {
    const isStandalone =
      window.matchMedia?.("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;

    const group = document.createElement("div");
    group.className = "ux-mini-group";
    group.innerHTML = `
      <button id="uxSearchBtn" class="ux-icon-btn" type="button" aria-label="開啟全站搜尋 (Ctrl+K)" aria-haspopup="dialog" title="全站搜尋（五大神話・神祇・原典）">
        🔍 <span class="ux-kbd">Ctrl K</span>
      </button>
      <button id="uxFontBtn" class="ux-icon-btn" type="button" aria-label="切換標準／大字體" aria-pressed="${isLargeFont ? "true" : "false"}" title="切換標準／大字體">${isLargeFont ? "A-" : "A+"}</button>
      <button id="uxDarkBtn" class="ux-icon-btn" type="button" aria-label="切換深色／淺色護眼模式" aria-pressed="${isDark ? "true" : "false"}" title="切換深色／淺色護眼模式">${isDark ? "☀️" : "🌙"}</button>
      <button id="uxInstallBtn" class="ux-icon-btn ux-install-btn" type="button" aria-label="安裝為離線 App" ${isStandalone ? "hidden" : ""} title="安裝為離線 App">📲 安裝</button>
    `;
    toolbarActions.appendChild(group);

    // Clean 2-Tier Desktop Toolbar Organizer (zero-FOUC pre-rendered aware)
    const toolbarInnerEl = document.querySelector(".app-toolbar .toolbar-inner");
    const rowTopEl = toolbarInnerEl?.querySelector(".toolbar-row-top");
    const pageNavEl = rowTopEl?.querySelector(".page-nav-group");
    if (toolbarInnerEl && rowTopEl && pageNavEl) {
      toolbarInnerEl.classList.add("is-two-tier");
      rowTopEl.classList.add("toolbar-nav-row");
      pageNavEl.classList.add("nav-links-group");
      rowTopEl.appendChild(group);

      const existingSubRow = toolbarInnerEl.querySelector(".toolbar-sub-row");
      if (existingSubRow) {
        if (toolbarActions.children.length === 0) {
          toolbarActions.remove();
          if (existingSubRow.children.length === 0) existingSubRow.remove();
        }
      } else {
        const filterRowEl = toolbarInnerEl.querySelector(".species-filter-row");
        const hasPageActions = toolbarActions.children.length > 0;
        if (filterRowEl || hasPageActions) {
          const subRow = document.createElement("div");
          subRow.className = "toolbar-sub-row";
          if (filterRowEl) subRow.appendChild(filterRowEl);
          if (hasPageActions) subRow.appendChild(toolbarActions);
          else toolbarActions.remove();
          toolbarInnerEl.appendChild(subRow);
        } else {
          toolbarActions.remove();
        }
      }
    }

    installBtnEl = document.getElementById("uxInstallBtn");

    const darkBtn = document.getElementById("uxDarkBtn");
    darkBtn.addEventListener("click", () => {
      isDark = !isDark;
      document.documentElement.classList.toggle("dark-mode", isDark);
      darkBtn.textContent = isDark ? "☀️" : "🌙";
      darkBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
      try {
        localStorage.setItem(DARK_KEY, isDark ? "1" : "0");
      } catch {}
    });

    const fontBtn = document.getElementById("uxFontBtn");
    fontBtn.addEventListener("click", () => {
      isLargeFont = !isLargeFont;
      document.documentElement.classList.toggle("font-scale-lg", isLargeFont);
      fontBtn.textContent = isLargeFont ? "A-" : "A+";
      fontBtn.setAttribute("aria-pressed", isLargeFont ? "true" : "false");
      try {
        localStorage.setItem(FONT_KEY, isLargeFont ? "lg" : "md");
      } catch {}
      window.dispatchEvent(new Event("resize"));
    });

    document.getElementById("uxSearchBtn").addEventListener("click", openCmdk);

    installBtnEl.addEventListener("click", async () => {
      if (deferredInstallPrompt) {
        try {
          await deferredInstallPrompt.prompt();
          const choice = await deferredInstallPrompt.userChoice;
          if (choice && choice.outcome === "accepted") installBtnEl.hidden = true;
          deferredInstallPrompt = null;
          return;
        } catch {}
      }
      alert("📱 安裝離線 App 方式：\n點選瀏覽器選單（⋮ 或分享鈕），選擇「安裝應用程式」或「加入主畫面」，離線也能隨時查閱五大神話心智圖卡！");
    });
  }

  // Mobile Compact Toolbar Drawer + Dynamic Auto-Shrink on Scroll (Mobile & Desktop)
  const appToolbar = document.querySelector(".app-toolbar");
  const toolbarRowTop = document.querySelector(".toolbar-row-top");
  const pageNavGroup = document.querySelector(".page-nav-group");
  if (appToolbar && toolbarRowTop && pageNavGroup) {
    const mobileHeaderRow = document.createElement("div");
    mobileHeaderRow.className = "mobile-nav-shell";
    toolbarRowTop.insertBefore(mobileHeaderRow, pageNavGroup);
    mobileHeaderRow.appendChild(pageNavGroup);

    const mobileControls = document.createElement("div");
    mobileControls.className = "mobile-nav-controls";
    const hasCardStage = Boolean(document.getElementById("cardStage"));
    const COMPACT_BRANCH_KEY = "mythology_mobile_branch_compact_v1";
    let isBranchCompact = false;
    try {
      isBranchCompact = localStorage.getItem(COMPACT_BRANCH_KEY) === "1";
    } catch {}
    document.documentElement.classList.toggle("mobile-branch-compact", isBranchCompact);

    const uxMiniGroup = document.querySelector(".ux-mini-group");
    if (hasCardStage && uxMiniGroup) {
      const accBtn = document.createElement("button");
      accBtn.id = "uxMobileAccordionBtn";
      accBtn.className = `ux-icon-btn ux-mobile-only-btn ${isBranchCompact ? "active" : ""}`;
      accBtn.type = "button";
      accBtn.title = "切換精簡折疊／完整展開分支";
      accBtn.textContent = isBranchCompact ? "📖 展開分支" : "📑 折疊分支";
      accBtn.addEventListener("click", () => {
        isBranchCompact = !isBranchCompact;
        document.documentElement.classList.toggle("mobile-branch-compact", isBranchCompact);
        accBtn.classList.toggle("active", isBranchCompact);
        accBtn.textContent = isBranchCompact ? "📖 展開分支" : "📑 折疊分支";
        try {
          localStorage.setItem(COMPACT_BRANCH_KEY, isBranchCompact ? "1" : "0");
        } catch {}
      });
      uxMiniGroup.appendChild(accBtn);
    }

    mobileControls.innerHTML = `
      <button id="uxMobileSearchBtn" class="mobile-pill-btn" type="button" title="全站搜尋" aria-label="全站搜尋">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      </button>
      <span class="mobile-pill-divider" aria-hidden="true"></span>
      <button id="uxMobileToolsBtn" class="mobile-pill-btn" type="button" aria-expanded="false" title="展開工具選單" aria-label="展開工具選單">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
      </button>
    `;
    mobileHeaderRow.appendChild(mobileControls);

    const activeNavTab = pageNavGroup.querySelector(".nav-link-btn.active-page");
    if (activeNavTab && window.innerWidth <= 760) {
      requestAnimationFrame(() => {
        activeNavTab.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
      });
    }

    const disclaimerBar = document.querySelector(".med-disclaimer-bar");
    if (disclaimerBar) {
      const DISC_KEY = "mythology_disclaimer_dismissed_v1";
      let dismissed = false;
      try {
        dismissed = localStorage.getItem(DISC_KEY) === "1";
      } catch {}
      if (dismissed) {
        disclaimerBar.classList.add("disclaimer-dismissed");
      } else {
        disclaimerBar.classList.add("disclaimer-collapsible");
      }
      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "disclaimer-close-btn";
      closeBtn.title = "隱藏提示列";
      closeBtn.setAttribute("aria-label", "隱藏提示列");
      closeBtn.textContent = "✕";
      closeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        disclaimerBar.classList.add("disclaimer-dismissed");
        try {
          localStorage.setItem(DISC_KEY, "1");
        } catch {}
      });
      disclaimerBar.appendChild(closeBtn);
      disclaimerBar.addEventListener("click", () => {
        if (window.innerWidth <= 760) {
          disclaimerBar.classList.toggle("disclaimer-expanded");
        }
      });
    }

    document.getElementById("uxMobileSearchBtn").addEventListener("click", openCmdk);
    const mobileToolsBtn = document.getElementById("uxMobileToolsBtn");
    mobileToolsBtn.addEventListener("click", () => {
      const isOpen = appToolbar.classList.toggle("mobile-tools-open");
      mobileToolsBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      mobileToolsBtn.classList.toggle("active", isOpen);
      if (isOpen) appToolbar.classList.remove("toolbar-compact");
    });

    let lastScrollY = window.scrollY || 0;
    let scrollTicking = false;
    let toggleLockUntil = 0;

    function setCompact(nextCompact) {
      const isCompact = appToolbar.classList.contains("toolbar-compact");
      if (isCompact === nextCompact) return;
      appToolbar.classList.toggle("toolbar-compact", nextCompact);
      toggleLockUntil = Date.now() + 280;
      requestAnimationFrame(() => {
        lastScrollY = window.scrollY || 0;
      });
    }

    function handleScroll() {
      scrollTicking = false;
      const curY = window.scrollY || 0;

      if (Date.now() < toggleLockUntil) {
        lastScrollY = curY;
        return;
      }
      if (appToolbar.classList.contains("mobile-tools-open")) {
        lastScrollY = curY;
        return;
      }
      const activeTag = document.activeElement?.tagName;
      if (activeTag === "INPUT" || activeTag === "SELECT") {
        lastScrollY = curY;
        return;
      }

      const delta = curY - lastScrollY;
      if (curY <= 36) {
        setCompact(false);
      } else if (delta > 20 && curY > 150) {
        setCompact(true);
      } else if (delta < -28) {
        setCompact(false);
      }
      lastScrollY = curY;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!scrollTicking) {
          scrollTicking = true;
          requestAnimationFrame(handleScroll);
        }
      },
      { passive: true }
    );
  }

  // Global Command Palette (Ctrl+K)
  let indexBuilt = false;
  let searchItems = [];
  let activeFilter = "ALL";
  let activeIdx = 0;

  const SYSTEM_BADGES = {
    GRK: "🏛️ 希臘羅馬",
    NOR: "❄️ 北歐",
    CEL: "🍀 凱爾特",
    EGY: "🏺 古埃及",
    MES: "🧱 美索不達米亞",
    COS: "🔥 創世滅世母題",
    GOD: "⚡ 跨文明神格",
    UND: "💀 冥界靈魂母題",
    REL: "⚔️ 神器神獸禁忌"
  };

  function loadScriptOnce(src) {
    return new Promise((resolve) => {
      if (document.querySelector(`script[src^="${src}"]`)) {
        resolve();
        return;
      }
      const s = document.createElement("script");
      s.src = `${src}?v=20261221-3`;
      s.onload = resolve;
      s.onerror = resolve;
      document.head.appendChild(s);
    });
  }

  async function ensureAllDataLoaded() {
    if (indexBuilt) return;
    if (!window.MYTH_CARDS) {
      await Promise.all([
        loadScriptOnce("data/myth_grk.js"),
        loadScriptOnce("data/myth_nor.js"),
        loadScriptOnce("data/myth_cel.js"),
        loadScriptOnce("data/myth_egy.js"),
        loadScriptOnce("data/myth_mes.js")
      ]);
      await loadScriptOnce("data/myth_cards.js");
    }
    if (!window.MYTH_MOTIF_CARDS) {
      await loadScriptOnce("data/myth_motifs.js");
    }
    if (!window.MYTH_EPIC_SCENES) {
      await loadScriptOnce("data/epic_scenes.js");
    }
    if (!window.MYTH_LORE) {
      await loadScriptOnce("data/lore_overlay.js");
    }

    searchItems = [];
    (window.MYTH_CARDS || []).forEach((c) => {
      const lore = window.MYTH_LORE ? window.MYTH_LORE[c.id] : null;
      const loreText = lore
        ? [
            ...(lore.primarySources || []).map((s) => `${s.work} ${s.note}`),
            ...(lore.keyTerms || []).map((t) => `${t.word} ${t.meaning}`),
            ...(lore.popCulture || []).map((p) => `${p.title} ${p.diff}`)
          ].join(" ")
        : "";
      searchItems.push({
        type: c.level,
        badge: `${SYSTEM_BADGES[c.level] || c.level} · ${c.id}`,
        title: c.title,
        sub: String(c.core || "").replace(/\[\[|\]\]/g, ""),
        url: `myth.html#${c.level}/${c.id}`,
        haystack: `${c.id} ${c.level} ${c.eraRange || ""} ${c.title} ${c.core} ${c.memory || ""} ${(c.keywords || []).join(" ")} ${loreText}`.toLowerCase()
      });
    });
    (window.MYTH_MOTIF_CARDS || []).forEach((c) => {
      searchItems.push({
        type: "MOTIFS",
        badge: `${SYSTEM_BADGES[c.level] || "✨ 母題"} · ${c.id}`,
        title: c.title,
        sub: String(c.core || "").replace(/\[\[|\]\]/g, ""),
        url: `motifs.html#${c.level}/${c.id}`,
        haystack: `${c.id} ${c.level} ${c.eraRange || ""} ${c.title} ${c.core} ${c.memory || ""} ${(c.keywords || []).join(" ")}`.toLowerCase()
      });
    });
    (window.MYTH_EPIC_SCENES || []).forEach((s) => {
      searchItems.push({
        type: "EPICS",
        badge: `⚔️ 史詩現場 · ${s.id}`,
        title: s.title,
        sub: s.summary || "",
        url: `epics.html#${s.id}`,
        haystack: `${s.id} ${s.system} ${s.sysLabel} ${s.era || ""} ${s.title} ${s.summary || ""}`.toLowerCase()
      });
    });
    indexBuilt = true;
  }

  let backdropEl = null;
  let lastFocusedEl = null;
  let inputEl = null;
  let listEl = null;

  function ensureModal() {
    if (backdropEl) return;
    backdropEl = document.createElement("div");
    backdropEl.className = "cmdk-backdrop";
    backdropEl.innerHTML = `
      <div class="cmdk-dialog" role="dialog" aria-modal="true" aria-label="全站神話搜尋">
        <div class="cmdk-head">
          <input id="cmdkInput" class="cmdk-input" type="search" aria-label="全站搜尋關鍵字" placeholder="搜尋五大神話、跨文明母題、神祇、詞源或流行文化（如：宙斯、大洪水、蓋亞斯、詭計之神、屠龍）..." />
          <button id="cmdkClose" class="cmdk-close" type="button" aria-label="關閉全站搜尋">Esc</button>
        </div>
        <div class="cmdk-filters">
          <button class="cmdk-filter active" data-filter="ALL" type="button">全部</button>
          <button class="cmdk-filter" data-filter="GRK" type="button">🏛️ 希臘羅馬</button>
          <button class="cmdk-filter" data-filter="NOR" type="button">❄️ 北歐</button>
          <button class="cmdk-filter" data-filter="CEL" type="button">🍀 凱爾特</button>
          <button class="cmdk-filter" data-filter="EGY" type="button">🏺 古埃及</button>
          <button class="cmdk-filter" data-filter="MES" type="button">🧱 美索不達米亞</button>
          <button class="cmdk-filter" data-filter="MOTIFS" type="button">✨ 跨文明母題</button>
          <button class="cmdk-filter" data-filter="EPICS" type="button">⚔️ 史詩現場</button>
        </div>
        <div id="cmdkList" class="cmdk-list" role="status" aria-live="polite"></div>
      </div>
    `;
    document.body.appendChild(backdropEl);
    inputEl = backdropEl.querySelector("#cmdkInput");
    listEl = backdropEl.querySelector("#cmdkList");

    backdropEl.addEventListener("click", (e) => {
      if (e.target === backdropEl) closeCmdk();
    });
    backdropEl.querySelector("#cmdkClose").addEventListener("click", closeCmdk);
    backdropEl.querySelectorAll(".cmdk-filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        activeIdx = 0;
        backdropEl.querySelectorAll(".cmdk-filter").forEach((b) => b.classList.toggle("active", b === btn));
        renderResults();
      });
    });
    inputEl.addEventListener("input", () => {
      activeIdx = 0;
      renderResults();
    });
    inputEl.addEventListener("keydown", (e) => {
      const items = listEl.querySelectorAll(".cmdk-item");
      if (e.key === "Escape") {
        closeCmdk();
      } else if (e.key === "ArrowDown" && items.length) {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % items.length;
        updateActive(items);
      } else if (e.key === "ArrowUp" && items.length) {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + items.length) % items.length;
        updateActive(items);
      } else if (e.key === "Enter" && !e.isComposing && e.keyCode !== 229 && items[activeIdx]) {
        e.preventDefault();
        window.location.href = items[activeIdx].dataset.url;
        closeCmdk();
      }
    });
  }

  function updateActive(items) {
    items.forEach((el, idx) => {
      el.classList.toggle("active", idx === activeIdx);
      if (idx === activeIdx) el.scrollIntoView({ block: "nearest" });
    });
  }

  function escapeHtml(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

  function renderResults() {
    const q = (inputEl.value || "").trim().toLowerCase();
    const matched = searchItems
      .filter((it) => (activeFilter === "ALL" || it.type === activeFilter) && (!q || it.haystack.includes(q)))
      .slice(0, 30);

    if (!matched.length) {
      listEl.innerHTML = `<div class="cmdk-empty">找不到符合「${escapeHtml(q)}」的神話卡片</div>`;
      return;
    }

    listEl.innerHTML = matched
      .map(
        (it, idx) => `
        <a class="cmdk-item ${idx === activeIdx ? "active" : ""}" href="${it.url}" data-url="${it.url}">
          <div class="cmdk-item-top">
            <span class="cmdk-badge">${it.badge}</span>
            <span class="cmdk-title">${it.title}</span>
          </div>
          <div class="cmdk-sub">${it.sub}</div>
        </a>
      `
      )
      .join("");
  }

  async function openCmdk() {
    
    lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    ensureModal();
    backdropEl.classList.add("open");
    inputEl.value = "";
    activeIdx = 0;
    listEl.innerHTML = `<div class="cmdk-empty">載入全站神話索引中...</div>`;
    inputEl.focus();
    await ensureAllDataLoaded();
    renderResults();
  }

  function closeCmdk() {
    if (backdropEl) backdropEl.classList.remove("open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") { try { lastFocusedEl.focus(); } catch {} lastFocusedEl = null; }
  }

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openCmdk();
    } else if (e.key === "Escape" && backdropEl && backdropEl.classList.contains("open")) {
      closeCmdk();
    }
  });

  // UI/UX Pro Max a11y helpers: focus trap & active tab sync
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Tab" || !backdropEl || !backdropEl.classList.contains("open")) return;
    const dlg = backdropEl.querySelector(".cmdk-dialog");
    if (!dlg) return;
    const focusable = [...dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter((el) => el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  document.addEventListener("click", (e) => {
    const tab = e.target.closest?.('.level-tab[role="tab"], [role="tablist"] .level-tab');
    if (!tab) return;
    const list = tab.closest('[role="tablist"]');
    if (!list) return;
    setTimeout(() => {
      list.querySelectorAll(".level-tab").forEach((b) => {
        b.setAttribute("aria-selected", b.classList.contains("active") ? "true" : "false");
      });
    }, 0);
  });
})();
