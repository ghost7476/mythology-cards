(() => {
  const mode = window.APP_MODE || "myth";
  const cards =
    mode === "motifs"
      ? window.MYTH_MOTIF_CARDS || []
      : window.MYTH_CARDS || [];

  const STORAGE_KEY = `mythology_cards_state_${mode}_v1`;
  const VALID_LEVELS =
    mode === "motifs"
      ? ["ALL", "COS", "GOD", "UND", "REL"]
      : ["ALL", "GRK", "NOR", "CEL", "EGY", "MES"];

  const LEVEL_LABELS = {
    GRK: "🏛️ 希臘與羅馬神話",
    NOR: "❄️ 北歐神話",
    CEL: "🍀 凱爾特神話",
    EGY: "🏺 古埃及神話",
    MES: "🧱 美索不達米亞／亞伯拉罕",
    COS: "🔥 創世與滅世母題",
    GOD: "⚡ 跨文明神格對照",
    UND: "💀 冥界與靈魂歸宿",
    REL: "⚔️ 神器、神獸與禁忌"
  };

  const state = {
    level: "ALL",
    query: "",
    currentIndex: 0,
    hideDetail: false,
    initialTab: ""
  };

  const BRANCH_COLORS = {
    1: "#1D4ED8",
    2: "#4F46E5",
    3: "#059669",
    4: "#D97706",
    5: "#B45309"
  };

  const ICONS = {
    formula: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
    target: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>`,
    briefcase: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
    spark: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/></svg>`,
    compare: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3l4 4-4 4"/><path d="M20 7H4"/><path d="M8 21l-4-4 4-4"/><path d="M4 17h16"/></svg>`,
    warning: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    pin: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`
  };

  const DEFAULT_BRANCH_ICONS = {
    1: "formula",
    2: "target",
    3: "briefcase",
    4: "spark",
    5: "compare"
  };

  const stageEl = document.getElementById("cardStage");
  const selectEl = document.getElementById("cardSelect");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const searchInput = document.getElementById("searchInput");
  const toggleZhBtn = document.getElementById("toggleZhBtn");
  const exportPngBtn = document.getElementById("exportPngBtn");
  const exportMenu = document.getElementById("exportMenu");
  const exportQuizBadge = document.getElementById("exportQuizBadge");
  const printBtn = document.getElementById("printBtn");
  const levelTabs = document.querySelectorAll(".level-tab");

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripMarkers(str) {
    return String(str || "").replace(/\[\[|\]\]/g, "");
  }

  function formatHighlight(str) {
    return escapeHtml(str).replace(/\[\[(.+?)\]\]/g, `<mark class="grammar-hl">$1</mark>`);
  }

  function getTagClass(tag) {
    if (!tag) return "tag-info";
    if (/禁忌|宿命|審判|毀滅|末日|衝突|反叛/.test(tag)) return "tag-danger";
    if (/轉折|代價|試煉|演變|羅馬/.test(tag)) return "tag-warn";
    if (/秩序|重生|救贖|榮耀|創造/.test(tag)) return "tag-ok";
    if (/神格|原型|結構|機制|原典/.test(tag)) return "tag-clinical";
    if (/跨文明|比較|文化|對話/.test(tag)) return "tag-senior";
    return "tag-info";
  }

  function saveState(cardId) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ level: state.level, cardId: cardId || "" }));
    } catch {}
    if (cardId) {
      const targetHash = `#${state.level}/${cardId}`;
      if (window.location.hash.split("?")[0] !== targetHash) {
        history.replaceState(null, "", targetHash);
      }
    }
  }

  function restoreState() {
    let savedLevel = "";
    let savedCardId = "";

    const rawHash = window.location.hash.replace(/^#/, "");
    const [hashPath, hashQuery] = rawHash.split("?");
    if (hashQuery) {
      const params = new URLSearchParams(hashQuery);
      state.initialTab = params.get("tab") || "";
    } else if (window.location.search) {
      const params = new URLSearchParams(window.location.search);
      state.initialTab = params.get("tab") || "";
    }

    if (hashPath) {
      const [hLevel, hCard] = hashPath.split("/");
      if (VALID_LEVELS.includes(hLevel)) {
        savedLevel = hLevel;
        savedCardId = hCard || "";
      }
    }

    if (!savedLevel) {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (VALID_LEVELS.includes(parsed.level)) {
            savedLevel = parsed.level;
            savedCardId = parsed.cardId || "";
          }
        }
      } catch {}
    }

    if (savedLevel) {
      state.level = savedLevel;
      levelTabs.forEach((t) => {
        t.classList.toggle("active", t.dataset.level === state.level);
      });
    }

    const filtered = getFilteredCards();
    if (savedCardId) {
      const foundIdx = filtered.findIndex((c) => c.id === savedCardId);
      if (foundIdx >= 0) state.currentIndex = foundIdx;
    }
  }

  function getFilteredCards() {
    return cards.filter((c) => {
      if (state.level !== "ALL" && c.level !== state.level) return false;
      if (!state.query.trim()) return true;
      const q = state.query.trim().toLowerCase();
      const lore = window.MYTH_LORE ? window.MYTH_LORE[c.id] : null;
      const haystack = [
        c.id,
        c.level,
        LEVEL_LABELS[c.level] || "",
        c.eraRange || "",
        c.title,
        c.core,
        c.memory || "",
        ...(c.keywords || []),
        c.mistake?.wrong || "",
        c.mistake?.right || "",
        ...(lore?.primarySources || []).map((s) => `${s.work} ${s.note}`),
        ...(lore?.keyTerms || []).map((t) => `${t.word} ${t.meaning}`),
        ...(lore?.popCulture || []).map((p) => `${p.title} ${p.diff}`),
        lore?.crossMythNote || "",
        ...c.branches.flatMap((b) => [
          b.title,
          b.note || "",
          ...b.items.flatMap((it) => [it.tag || "", stripMarkers(it.main), it.detail || ""])
        ])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderBranchCard(branch) {
    const iconKey = branch.icon || DEFAULT_BRANCH_ICONS[branch.num] || "spark";
    const iconSvg = ICONS[iconKey] || "";

    const itemsHtml = branch.items
      .map((item) => {
        const tagHtml = item.tag
          ? `<span class="pet-tag ${getTagClass(item.tag)}">${escapeHtml(item.tag)}</span>`
          : "";
        return `
          <div class="branch-item">
            <div class="jp-row">
              <div class="jp-text">${tagHtml}${formatHighlight(item.main)}</div>
            </div>
            ${item.detail ? `<div class="zh-text" title="點擊顯示/隱藏解析">${formatHighlight(item.detail)}</div>` : ""}
          </div>
        `;
      })
      .join("");

    const noteHtml = branch.note ? `<div class="branch-note">${escapeHtml(branch.note)}</div>` : "";

    return `
      <section class="branch-card branch-${branch.num}" data-branch="${branch.num}">
        <div class="branch-head">
          <div class="branch-head-left">
            <span class="branch-num">${branch.num}</span>
            <span>${escapeHtml(branch.title)}</span>
          </div>
          ${iconSvg}
        </div>
        <div class="branch-body">
          ${itemsHtml}
          ${noteHtml}
        </div>
      </section>
    `;
  }

  function drawConnectors() {
    const wrapper = document.querySelector(".mindmap-wrapper");
    const svg = document.querySelector(".mindmap-svg");
    const hub = document.querySelector(".hub-outer");
    if (!wrapper || !svg || !hub) return;

    if (window.getComputedStyle(svg).display === "none") {
      svg.innerHTML = "";
      return;
    }

    const wrapRect = wrapper.getBoundingClientRect();
    const hubRect = hub.getBoundingClientRect();
    const hubLeftX = hubRect.left - wrapRect.left;
    const hubRightX = hubRect.right - wrapRect.left;
    const hubMidY = hubRect.top - wrapRect.top + hubRect.height / 2;

    const paths = [];
    wrapper.querySelectorAll(".branch-card").forEach((el) => {
      const num = Number(el.dataset.branch);
      const color = BRANCH_COLORS[num] || "#64748B";
      const rect = el.getBoundingClientRect();
      const headEl = el.querySelector(".branch-head");
      const headH = headEl ? headEl.getBoundingClientRect().height : 32;

      const isLeft = num <= 2;
      const startX = isLeft ? rect.right - wrapRect.left : rect.left - wrapRect.left;
      const startY = rect.top - wrapRect.top + headH * 0.55;

      let endX, endY;
      if (isLeft) {
        endX = hubLeftX;
        endY = num === 1 ? hubMidY - 12 : hubMidY + 12;
      } else {
        endX = hubRightX;
        endY = num === 3 ? hubMidY - 18 : num === 4 ? hubMidY : hubMidY + 18;
      }

      const dx = Math.abs(endX - startX);
      const ctrl1X = isLeft ? startX + dx * 0.48 : startX - dx * 0.48;
      const ctrl2X = isLeft ? endX - dx * 0.42 : endX + dx * 0.42;

      paths.push(
        `<path d="M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${ctrl1X.toFixed(1)} ${startY.toFixed(
          1
        )}, ${ctrl2X.toFixed(1)} ${endY.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(
          1
        )}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" />`
      );
    });

    svg.setAttribute("viewBox", `0 0 ${wrapRect.width} ${wrapRect.height}`);
    svg.innerHTML = paths.join("");
  }

  function render() {
    const filtered = getFilteredCards();

    if (selectEl) {
      selectEl.innerHTML = filtered
        .map(
          (c, idx) =>
            `<option value="${idx}" ${idx === state.currentIndex ? "selected" : ""}>[${c.id}] ${escapeHtml(
              c.title
            )}</option>`
        )
        .join("");
    }

    if (filtered.length === 0) {
      stageEl.innerHTML = `<div class="empty-state">目前此分類或關鍵字尚無卡片（內容持續擴充中），請切換「全部」或試試其他關鍵字！</div>`;
      if (prevBtn) prevBtn.disabled = true;
      if (nextBtn) nextBtn.disabled = true;
      return;
    }

    if (state.currentIndex >= filtered.length) state.currentIndex = 0;

    const card = filtered[state.currentIndex];
    if (prevBtn) prevBtn.disabled = state.currentIndex <= 0;
    if (nextBtn) nextBtn.disabled = state.currentIndex >= filtered.length - 1;
    saveState(card.id);

    const leftBranches = card.branches.filter((b) => b.num <= 2);
    const rightBranches = card.branches.filter((b) => b.num >= 3);

    const visual = window.MYTH_VISUALS ? window.MYTH_VISUALS[card.id] : null;
    const lore = window.MYTH_LORE ? window.MYTH_LORE[card.id] : null;
    const mythGraph =
      mode === "myth" && window.MYTH_GENEALOGY_GRAPHS ? window.MYTH_GENEALOGY_GRAPHS[card.level] : null;
    const vc = window.VisualComponents;

    const combinedTabs = [];
    if (mythGraph) {
      combinedTabs.push({
        id: "graph",
        icon: "🌳",
        label: "人物關係圖",
        badge: "神譜圖解",
        type: "mythgraph",
        data: mythGraph
      });
    }
    if (visual && visual.tabs && visual.tabs.length) {
      combinedTabs.push(...visual.tabs);
    }
    if (lore) {
      combinedTabs.push({
        id: "lore",
        icon: "📜",
        label: "原典與流行文化",
        badge: "詞源・改編",
        type: "lore",
        data: lore
      });
    }

    const hasTabs = Boolean(vc && combinedTabs.length > 0);
    const slotBarHtml = visual && vc && visual.slots ? vc.renderSlotBar(visual.slots) : "";

    const mindmapContentHtml = `
      <div class="mindmap-wrapper">
        <svg class="mindmap-svg" aria-hidden="true"></svg>
        <div class="mindmap-col">
          ${leftBranches.map(renderBranchCard).join("")}
        </div>
        <div class="mindmap-center">
          <div class="hub-outer">
            <div class="hub-inner">
              ${(card.hubLines || [card.title]).map((line) => escapeHtml(line)).join("<br>")}
            </div>
          </div>
        </div>
        <div class="mindmap-col">
          ${rightBranches.map(renderBranchCard).join("")}
        </div>
      </div>
    `;

    let mainVisualAreaHtml = mindmapContentHtml;
    if (hasTabs) {
      const tabButtonsHtml = `
        <button class="card-view-tab active" data-view-tab="mindmap" type="button">
          <span>🧠 心智圖總覽</span>
        </button>
        ${combinedTabs
          .map(
            (t) => `
          <button class="card-view-tab" data-view-tab="${escapeHtml(t.id)}" type="button">
            <span>${escapeHtml(t.icon || "📐")} ${escapeHtml(t.label)}</span>
            ${t.badge ? `<span class="card-view-badge">${escapeHtml(t.badge)}</span>` : ""}
          </button>
        `
          )
          .join("")}
      `;

      const totalExportSections = 1 + combinedTabs.length;
      const extraPanelsHtml = combinedTabs
        .map(
          (t, idx) => `
        <div class="card-view-panel" data-panel="${escapeHtml(t.id)}">
          <div class="export-section-divider">
            <span class="export-divider-title">${escapeHtml(t.icon || "📐")} ${escapeHtml(t.label)}</span>
            <span class="export-divider-meta">${escapeHtml(card.id)} · ${idx + 2} / ${totalExportSections}</span>
          </div>
          ${vc.renderTabPanel(t)}
        </div>
      `
        )
        .join("");

      mainVisualAreaHtml = `
        <div class="card-view-tabs" role="tablist" aria-label="卡片視圖切換">
          <div class="card-view-tab-group">${tabButtonsHtml}</div>
        </div>
        <div class="card-view-panel active" data-panel="mindmap">
          <div class="export-section-divider">
            <span class="export-divider-title">🧠 心智圖總覽</span>
            <span class="export-divider-meta">${escapeHtml(card.id)} · 1 / ${totalExportSections}</span>
          </div>
          ${mindmapContentHtml}
        </div>
        ${extraPanelsHtml}
      `;
    }

    const mistakeHtml = card.mistake
      ? `
        <div class="callout-box mistake-box">
          <div class="callout-title">${ICONS.warning}<span>常見誤區／改編迷思</span></div>
          <div class="mistake-row">
            <span class="badge-x">✕</span>
            <span class="mistake-text">${escapeHtml(card.mistake.wrong)}</span>
          </div>
          <div class="mistake-row">
            <span class="badge-ok">✓</span>
            <span class="mistake-text">${formatHighlight(card.mistake.right)}</span>
          </div>
          ${card.mistake.reason ? `<div class="mistake-why">${escapeHtml(card.mistake.reason)}</div>` : ""}
        </div>
      `
      : "";

    const memoryHtml = card.memory
      ? `
        <div class="callout-box memory-box">
          <div class="callout-title">${ICONS.pin}<span>一句話記住</span></div>
          <div class="memory-text">${formatHighlight(card.memory)}</div>
        </div>
      `
      : "";

    const levelLabel = LEVEL_LABELS[card.level] || card.level;

    stageEl.innerHTML = `
      <article class="card-sheet theme-${escapeHtml(card.level)} ${state.hideDetail ? "hide-zh" : ""}" id="activeStudyCard" data-has-tabs="${hasTabs ? "1" : "0"}">
        <header class="card-header">
          <div class="level-badge">${escapeHtml(levelLabel)}</div>
          <div class="header-titles">
            <div class="header-sub">${escapeHtml(card.id)}${card.eraRange ? ` · ⏳ ${escapeHtml(card.eraRange)}` : ""}</div>
            <h1 class="header-main">${escapeHtml(card.title)}</h1>
          </div>
        </header>

        <section class="core-bar">
          <span class="core-pill">核心邏輯</span>
          <span class="core-text">${formatHighlight(card.core)}</span>
        </section>

        ${slotBarHtml}

        <div class="card-body">
          ${mainVisualAreaHtml}
        </div>

        <footer class="bottom-grid">
          ${mistakeHtml}
          ${memoryHtml}
        </footer>
      </article>
    `;

    stageEl.querySelectorAll(".branch-head").forEach((head) => {
      head.addEventListener("click", () => {
        if (window.innerWidth <= 760 && document.documentElement.classList.contains("mobile-branch-compact")) {
          head.closest(".branch-card")?.classList.toggle("branch-open");
        }
      });
    });

    const viewTabs = stageEl.querySelectorAll(".card-view-tab");
    const viewPanels = stageEl.querySelectorAll(".card-view-panel");

    function activateTab(tabId) {
      viewTabs.forEach((b) => b.classList.toggle("active", b.dataset.viewTab === tabId));
      viewPanels.forEach((p) => p.classList.toggle("active", p.dataset.panel === tabId));
      if (tabId === "mindmap") {
        requestAnimationFrame(drawConnectors);
      }
    }

    viewTabs.forEach((btn) => {
      btn.addEventListener("click", () => activateTab(btn.dataset.viewTab));
    });

    stageEl.querySelectorAll(".zh-text").forEach((el) => {
      el.addEventListener("click", () => {
        if (state.hideDetail) el.classList.toggle("revealed");
      });
    });

    if (state.initialTab && combinedTabs.some((t) => t.id === state.initialTab)) {
      activateTab(state.initialTab);
      state.initialTab = "";
    }

    requestAnimationFrame(() => {
      drawConnectors();
      setTimeout(drawConnectors, 120);
    });
  }

  levelTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.level = tab.dataset.level;
      state.currentIndex = 0;
      levelTabs.forEach((t) => t.classList.toggle("active", t === tab));
      render();
    });
  });

  if (selectEl) {
    selectEl.addEventListener("change", () => {
      state.currentIndex = Number(selectEl.value) || 0;
      render();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (state.currentIndex > 0) {
        state.currentIndex -= 1;
        render();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const filtered = getFilteredCards();
      if (state.currentIndex < filtered.length - 1) {
        state.currentIndex += 1;
        render();
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      state.query = searchInput.value;
      state.currentIndex = 0;
      render();
    });
  }

  if (toggleZhBtn) {
    toggleZhBtn.addEventListener("click", () => {
      state.hideDetail = !state.hideDetail;
      toggleZhBtn.classList.toggle("active", state.hideDetail);
      toggleZhBtn.textContent = state.hideDetail ? "👀 顯示解析" : "🙈 隱藏解析自測";
      if (exportQuizBadge) exportQuizBadge.hidden = !state.hideDetail;
      const cardEl = document.getElementById("activeStudyCard");
      if (cardEl) cardEl.classList.toggle("hide-zh", state.hideDetail);
    });
  }

  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  if (exportPngBtn && exportMenu) {
    exportPngBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      exportMenu.classList.toggle("open");
    });

    document.addEventListener("click", () => exportMenu.classList.remove("open"));

    exportMenu.querySelectorAll(".export-menu-item").forEach((item) => {
      item.addEventListener("click", async () => {
        exportMenu.classList.remove("open");
        const exportMode = item.dataset.exportMode;
        const filtered = getFilteredCards();
        const card = filtered[state.currentIndex];
        if (!card) return;

        if (exportMode === "anki-card" || exportMode === "anki-level") {
          const targetCards = exportMode === "anki-card" ? [card] : filtered;
          exportAnkiTsv(targetCards, exportMode === "anki-card" ? card.id : state.level);
          return;
        }

        if (typeof window.html2canvas !== "function") {
          alert("PNG 匯出元件尚未載入完成（離線模式請使用「🖨 列印 / PDF」）。");
          return;
        }

        const cardEl = document.getElementById("activeStudyCard");
        if (!cardEl) return;

        if (exportMode === "full") {
          cardEl.classList.add("export-all-panels");
          requestAnimationFrame(drawConnectors);
        }

        try {
          const canvas = await window.html2canvas(cardEl, {
            scale: 2,
            useCORS: true,
            backgroundColor: "#FFFFFF"
          });
          const link = document.createElement("a");
          link.download = `mythology-${card.id}-${exportMode}.png`;
          link.href = canvas.toDataURL("image/png");
          link.click();
        } finally {
          cardEl.classList.remove("export-all-panels");
          requestAnimationFrame(drawConnectors);
        }
      });
    });
  }

  function exportAnkiTsv(targetCards, suffix) {
    const rows = [];
    targetCards.forEach((c) => {
      const front = `[${c.id}] ${c.title}（${c.eraRange || c.level}）<br>核心問題：請回想核心邏輯、關鍵脈絡與常見誤區。`;
      const branchesSummary = c.branches
        .map((b) => `<b>${b.num}. ${b.title}</b>：${b.items.map((it) => stripMarkers(it.main)).join("；")}`)
        .join("<br>");
      const back = `<b>核心邏輯：</b>${stripMarkers(c.core)}<br>${branchesSummary}<br><b>一句話記住：</b>${stripMarkers(c.memory || "")}`;
      const tags = `world-mythology ${c.level} ${c.id}`;
      rows.push(`${front.replace(/\t/g, " ")}\t${back.replace(/\t/g, " ")}\t${tags}`);
    });
    const blob = new Blob(["\uFEFF" + rows.join("\n")], { type: "text/tab-separated-values;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mythology-anki-${suffix}.tsv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  window.addEventListener("resize", () => requestAnimationFrame(drawConnectors));
  window.addEventListener("hashchange", () => {
    restoreState();
    render();
  });

  restoreState();
  render();
})();
