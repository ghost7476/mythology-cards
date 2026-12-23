// 神話故事館（stories.html）互動閱讀器＋防臉盲角色提示
(() => {
  const STATE_KEY = "mythology_stories_state_v1";
  const stories = window.MYTH_STORIES || [];
  const chars = window.MYTH_STORY_CHARS || {};

  const SOON_META = {
    NOR: { label: "❄️ 北歐神話", epicHash: "NOR", mythHash: "NOR/NOR-01", preview: "冰火創世、奧丁求知、巴德爾之死與諸神黃昏" },
    EGY: { label: "🏺 古埃及神話", epicHash: "EGY", mythHash: "EGY/EGY-01", preview: "歐西里斯復活、荷魯斯復仇與真理大廳秤心審判" },
    CEL: { label: "🍀 凱爾特神話", epicHash: "CEL", mythHash: "CEL/CEL-01", preview: "達努四神器、盧格破邪眼與庫胡林綁石之死" },
    MES: { label: "🧱 美索不達米亞", epicHash: "MES", mythHash: "MES/MES-01", preview: "伊南娜下冥界七重門與吉爾伽美什尋永生草" }
  };

  const $ = (id) => document.getElementById(id);
  const episodeStripEl = $("episodeStrip");
  const soonBannerEl = $("soonBanner");
  const readerEl = $("storyReader");
  const progressBarEl = $("storyProgressBar");

  const backdropEl = $("charBackdrop");
  const popoverEl = $("charPopover");
  const popCloseBtn = $("charPopClose");

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STATE_KEY) || "{}") || {};
      return {
        lastId: raw.lastId || (stories[0] ? stories[0].id : ""),
        readIds: Array.isArray(raw.readIds) ? raw.readIds : []
      };
    } catch {
      return { lastId: stories[0] ? stories[0].id : "", readIds: [] };
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch {}
  }

  const state = loadState();
  let activeId = stories[0] ? stories[0].id : "";

  // 支援網址 hash 直達，例如 stories.html#ST-GRK-02
  function resolveInitialStory() {
    const hash = window.location.hash.replace(/^#/, "");
    if (hash && stories.some((s) => s.id === hash)) {
      return hash;
    }
    if (state.lastId && stories.some((s) => s.id === state.lastId)) {
      return state.lastId;
    }
    return stories[0] ? stories[0].id : "";
  }

  // 解析內文 {{char:id|顯示名}} 成可點擊防臉盲晶片
  function renderRichText(text) {
    const escaped = esc(text);
    return escaped.replace(/\{\{char:([a-z0-9_-]+)\|([^}]+)\}\}/gi, (_, charId, label) => {
      const c = chars[charId];
      if (!c) return label;
      return `<button class="char-inline" type="button" data-char-id="${esc(charId)}" title="點擊查看 ${esc(c.name)} 角色提示">${label}</button>`;
    });
  }

  // 打開防臉盲角色小卡
  function openCharPopover(charId) {
    const c = chars[charId];
    if (!c) return;
    $("charPopEmoji").textContent = c.emoji || "✨";
    $("charPopName").textContent = c.name;
    $("charPopEn").textContent = c.en || "";
    $("charPopTag").textContent = c.tag || "";
    $("charPopRole").textContent = c.role || "";
    $("charPopRel").textContent = c.relation || "";
    $("charPopTip").textContent = c.tip || "";

    backdropEl.hidden = false;
    popoverEl.hidden = false;
    popCloseBtn.focus({ preventScroll: true });
  }

  function closeCharPopover() {
    backdropEl.hidden = true;
    popoverEl.hidden = true;
  }

  function markAsRead(storyId) {
    if (!storyId) return;
    if (!state.readIds.includes(storyId)) {
      state.readIds.push(storyId);
      saveState(state);
      renderEpisodeStrip();
    }
  }

  function renderEpisodeStrip() {
    episodeStripEl.innerHTML = stories
      .map((s) => {
        const isActive = s.id === activeId;
        const isRead = state.readIds.includes(s.id);
        return `
          <button class="episode-pill theme-${esc(s.system)} ${isActive ? "is-active" : ""}" type="button" data-story-id="${esc(s.id)}">
            <div class="ep-pill-top">
              <span>第 ${s.episode} 話 · ${esc(s.readTime)}</span>
              ${isRead ? `<span class="ep-read-badge">✓ 已讀</span>` : ""}
            </div>
            <div class="ep-pill-title">${esc(s.title)}</div>
          </button>`;
      })
      .join("");

    episodeStripEl.querySelectorAll("[data-story-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectStory(btn.dataset.storyId, true);
      });
    });
  }

  function renderStory() {
    const idx = stories.findIndex((s) => s.id === activeId);
    const story = stories[idx] || stories[0];
    if (!story) return;

    const prevStory = idx > 0 ? stories[idx - 1] : null;
    const nextStory = idx < stories.length - 1 ? stories[idx + 1] : null;
    const castList = (story.castIds || []).map((id) => chars[id]).filter(Boolean);

    readerEl.className = `story-reader theme-${story.system}`;
    readerEl.innerHTML = `
      <header class="story-header">
        <div class="story-meta-row">
          <span class="story-badge">${esc(story.sysLabel)} · 第 ${story.episode} / ${story.totalInSeries} 話</span>
          <span class="story-meta-chip">⏱️ ${esc(story.readTime)}</span>
          <span class="story-meta-chip">👥 登場 ${castList.length} 位角色</span>
          ${story.popTag ? `<span class="story-meta-chip">${esc(story.popTag)}</span>` : ""}
        </div>
        <h1 class="story-title">${esc(story.title)}</h1>
        <p class="story-subtitle">${esc(story.subtitle)}</p>
        <p class="story-hook">${esc(story.hook)}</p>
      </header>

      <section class="cast-box" aria-label="本篇登場核心角色">
        <div class="cast-head">
          <h2>先花 15 秒認臉：這篇只會出現這 ${castList.length} 個人</h2>
          <span class="cast-hint">💡 閱讀時忘記誰是誰？點文中畫線人名隨時看提示</span>
        </div>
        <div class="cast-grid">
          ${castList
            .map(
              (c) => `
            <button class="cast-card" type="button" data-char-id="${esc(c.id)}">
              <div class="cast-card-top">
                <span class="cast-emoji" aria-hidden="true">${c.emoji}</span>
                <span class="cast-name">${esc(c.name)}</span>
                <span class="cast-tag">${esc(c.tag)}</span>
              </div>
              <div class="cast-role">${esc(c.role)}</div>
            </button>`
            )
            .join("")}
        </div>
      </section>

      <div class="story-body">
        ${story.chapters
          .map(
            (ch) => `
          <section class="story-chapter">
            <h3>${esc(ch.heading)}</h3>
            ${ch.paragraphs.map((p) => `<p>${renderRichText(p)}</p>`).join("")}
            ${ch.quote ? `<blockquote class="story-quote">${esc(ch.quote)}</blockquote>` : ""}
          </section>`
          )
          .join("")}
      </div>

      <section class="story-outro" aria-label="故事重點收斂與心智圖銜接">
        <h2>✨ 看懂了！用 3 句話記住剛剛的故事</h2>
        <ul class="takeaway-list">
          ${(story.takeaways || []).map((t) => `<li>${esc(t)}</li>`).join("")}
        </ul>
        <div class="bridge-actions">
          <a class="bridge-btn is-primary" href="${esc(story.nextMindmap.url)}">🗺️ 用心智圖複習：${esc(story.nextMindmap.label)}</a>
          ${
            story.nextMindmap.genealogyUrl
              ? `<a class="bridge-btn" href="${esc(story.nextMindmap.genealogyUrl)}">🌳 展開希臘諸神關係圖</a>`
              : ""
          }
          ${
            story.nextMindmap.epicUrl
              ? `<a class="bridge-btn" href="${esc(story.nextMindmap.epicUrl)}">⚔️ 看原典史詩深入拆解</a>`
              : ""
          }
        </div>
      </section>

      <nav class="story-pager" aria-label="故事連載切換">
        ${
          prevStory
            ? `<button class="pager-btn" type="button" data-jump-id="${esc(prevStory.id)}">← 上一話：第 ${prevStory.episode} 話</button>`
            : `<span></span>`
        }
        ${
          nextStory
            ? `<button class="pager-btn is-next" type="button" data-jump-id="${esc(nextStory.id)}">下一話：${esc(nextStory.title.split("：")[0])} →</button>`
            : `<a class="pager-btn is-next" href="myth.html#GRK/GRK-01">🎉 三部曲完食！進希臘心智圖全覽 →</a>`
        }
      </nav>
    `;

    // 綁定角色小卡與文內人名點擊事件
    readerEl.querySelectorAll("[data-char-id]").forEach((el) => {
      el.addEventListener("click", () => openCharPopover(el.dataset.charId));
    });

    readerEl.querySelectorAll("[data-jump-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        markAsRead(story.id);
        selectStory(btn.dataset.jumpId, true);
      });
    });

    updateProgress();
  }

  function selectStory(storyId, scrollToTop) {
    activeId = storyId;
    state.lastId = storyId;
    saveState(state);
    if (window.location.hash !== "#" + storyId) {
      history.replaceState(null, "", "#" + storyId);
    }
    soonBannerEl.hidden = true;
    renderEpisodeStrip();
    renderStory();
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // 頂部體系切換（希臘試讀中，其餘顯示溫和籌備中卡片）
  document.querySelectorAll("[data-story-sys]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sys = btn.dataset.storySys;
      if (sys === "GRK") {
        soonBannerEl.hidden = true;
        return;
      }
      const info = SOON_META[sys];
      if (!info) return;
      soonBannerEl.hidden = false;
      soonBannerEl.innerHTML = `
        <div class="soon-banner-text">
          <strong>${esc(info.label)} 說書連載籌備中</strong>
          <p>目前 MVP 先開放「希臘神話三部曲」試讀。你也可以先看 ${esc(info.label)} 的重點場景（${esc(info.preview)}）：</p>
        </div>
        <div class="soon-banner-actions">
          <a class="soon-link" href="epics.html#${esc(info.epicHash)}">⚔️ 看史詩現場</a>
          <a class="soon-link" href="myth.html#${esc(info.mythHash)}">🗺️ 看心智圖</a>
        </div>`;
      soonBannerEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });

  // 捲動進度條＋讀到底部自動標記已讀
  function updateProgress() {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - window.innerHeight;
    if (maxScroll <= 0) {
      progressBarEl.style.width = "0%";
      return;
    }
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    progressBarEl.style.width = `${Math.round(ratio * 100)}%`;
    if (ratio > 0.78) {
      markAsRead(activeId);
    }
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  backdropEl.addEventListener("click", closeCharPopover);
  popCloseBtn.addEventListener("click", closeCharPopover);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !popoverEl.hidden) closeCharPopover();
  });

  window.addEventListener("hashchange", () => {
    const h = window.location.hash.replace(/^#/, "");
    if (h && h !== activeId && stories.some((s) => s.id === h)) {
      selectStory(h, true);
    }
  });

  activeId = resolveInitialStory();
  selectStory(activeId, false);
})();
