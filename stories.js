// 神話故事館（stories.html）全套五大文明 15 話互動閱讀器＋防臉盲角色提示
(() => {
  const STATE_KEY = "mythology_stories_state_v1";
  const RATE_KEY = "mythology_stories_tts_rate_v1";
  const SYS_ORDER = ["GRK", "NOR", "EGY", "CEL", "MES"];
  const SYS_META = {
    GRK: { label: "🏛️ 希臘神話", mythUrl: "myth.html#GRK/GRK-01", nextSys: "NOR" },
    NOR: { label: "❄️ 北歐神話", mythUrl: "myth.html#NOR/NOR-01", nextSys: "EGY" },
    EGY: { label: "🏺 古埃及神話", mythUrl: "myth.html#EGY/EGY-01", nextSys: "CEL" },
    CEL: { label: "🍀 凱爾特神話", mythUrl: "myth.html#CEL/CEL-01", nextSys: "MES" },
    MES: { label: "🧱 美索不達米亞", mythUrl: "myth.html#MES/MES-01", nextSys: "GRK" }
  };

  const stories = window.MYTH_STORIES || [];
  const chars = window.MYTH_STORY_CHARS || {};
  const ttsSupported = typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

  let ttsRate = 1.0;
  try {
    const savedRate = parseFloat(localStorage.getItem(RATE_KEY) || "1");
    if ([0.85, 1, 1.2].includes(savedRate)) ttsRate = savedRate;
  } catch {}

  let ttsVoice = null;
  let ttsSegments = [];
  let ttsIndex = 0;
  let ttsState = "idle"; // idle | playing | paused
  let ttsSessionId = 0;

  function pickZhVoice() {
    if (!ttsSupported) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    return (
      voices.find((v) => /zh[-_]?tw/i.test(v.lang) && /hsiaochen|yunjhe|google|natural|online/i.test(v.name)) ||
      voices.find((v) => /zh[-_]?tw/i.test(v.lang)) ||
      voices.find((v) => /zh[-_]?(hk|hant)/i.test(v.lang)) ||
      voices.find((v) => /^zh/i.test(v.lang)) ||
      null
    );
  }

  if (ttsSupported) {
    ttsVoice = pickZhVoice();
    window.speechSynthesis.onvoiceschanged = () => {
      ttsVoice = pickZhVoice();
    };
  }

  function clearSpeakingHighlight() {
    readerEl.querySelectorAll(".is-speaking").forEach((el) => el.classList.remove("is-speaking"));
  }

  function updateAudioUi() {
    const playBtn = $("storyAudioPlay");
    const stopBtn = $("storyAudioStop");
    const statusEl = $("storyAudioStatus");
    if (!playBtn || !stopBtn || !statusEl) return;

    if (ttsState === "playing") {
      playBtn.textContent = "⏸ 暫停朗讀";
      stopBtn.hidden = false;
      statusEl.textContent = `正在朗讀：第 ${Math.min(ttsIndex + 1, ttsSegments.length)} / ${ttsSegments.length} 段`;
    } else if (ttsState === "paused") {
      playBtn.textContent = "▶ 繼續朗讀";
      stopBtn.hidden = false;
      statusEl.textContent = `已暫停：第 ${Math.min(ttsIndex + 1, ttsSegments.length)} / ${ttsSegments.length} 段`;
    } else {
      playBtn.textContent = "🔊 朗讀這篇故事";
      stopBtn.hidden = true;
      statusEl.textContent = "支援語音說書，可隨時暫停或調整語速";
    }
  }

  function stopTts() {
    ttsSessionId++;
    ttsState = "idle";
    ttsIndex = 0;
    if (ttsSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
    clearSpeakingHighlight();
    updateAudioUi();
  }

  function collectSegments() {
    const nodes = readerEl.querySelectorAll("[data-tts-seg]");
    return Array.from(nodes)
      .map((el) => ({
        el,
        text: (el.textContent || "").replace(/\s+/g, " ").trim()
      }))
      .filter((seg) => seg.text.length > 0);
  }

  function speakAt(index) {
    if (!ttsSupported) return;
    if (!ttsSegments.length) ttsSegments = collectSegments();
    if (index >= ttsSegments.length) {
      stopTts();
      const statusEl = $("storyAudioStatus");
      if (statusEl) statusEl.textContent = "✓ 本篇朗讀完畢";
      return;
    }

    ttsIndex = index;
    ttsState = "playing";
    const mySession = ++ttsSessionId;

    try {
      window.speechSynthesis.cancel();
    } catch {}

    clearSpeakingHighlight();
    const seg = ttsSegments[index];
    if (seg.el) {
      seg.el.classList.add("is-speaking");
      seg.el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    updateAudioUi();

    const utter = new SpeechSynthesisUtterance(seg.text);
    utter.lang = "zh-TW";
    utter.rate = ttsRate;
    if (!ttsVoice) ttsVoice = pickZhVoice();
    if (ttsVoice) utter.voice = ttsVoice;

    utter.onend = () => {
      if (mySession !== ttsSessionId) return;
      if (ttsState !== "playing") return;
      speakAt(index + 1);
    };
    utter.onerror = () => {
      if (mySession !== ttsSessionId) return;
      stopTts();
    };

    window.speechSynthesis.speak(utter);
  }

  function togglePlayPause() {
    if (!ttsSupported) return;
    if (ttsState === "idle") {
      ttsSegments = collectSegments();
      speakAt(0);
    } else if (ttsState === "playing") {
      ttsState = "paused";
      try {
        window.speechSynthesis.pause();
      } catch {}
      updateAudioUi();
    } else if (ttsState === "paused") {
      ttsState = "playing";
      try {
        window.speechSynthesis.resume();
      } catch {}
      // 若瀏覽器 resume 無回應則從當前段重新念
      if (!window.speechSynthesis.speaking) {
        speakAt(ttsIndex);
      } else {
        updateAudioUi();
      }
    }
  }

  const $ = (id) => document.getElementById(id);
  const episodeStripEl = $("episodeStrip");
  const readerEl = $("storyReader");
  const progressBarEl = $("storyProgressBar");
  const sysBtns = document.querySelectorAll("[data-story-sys]");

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
  let activeSystem = "GRK";
  let activeId = stories[0] ? stories[0].id : "";

  function getStoriesBySys(sys) {
    return stories.filter((s) => s.system === sys);
  }

  // 支援 stories.html#ST-NOR-02 或 stories.html#NOR 直達
  function resolveInitialStory() {
    const hash = window.location.hash.replace(/^#/, "").toUpperCase();
    if (hash && stories.some((s) => s.id === hash)) {
      return hash;
    }
    if (hash && SYS_ORDER.includes(hash)) {
      const first = getStoriesBySys(hash)[0];
      if (first) return first.id;
    }
    if (state.lastId && stories.some((s) => s.id === state.lastId)) {
      return state.lastId;
    }
    return stories[0] ? stories[0].id : "";
  }

  function renderRichText(text) {
    const escaped = esc(text);
    return escaped.replace(/\{\{char:([a-z0-9_-]+)\|([^}]+)\}\}/gi, (_, charId, label) => {
      const c = chars[charId];
      if (!c) return label;
      return `<button class="char-inline" type="button" data-char-id="${esc(charId)}" title="點擊查看 ${esc(c.name)} 角色提示">${label}</button>`;
    });
  }

  function openCharPopover(charId) {
    const c = chars[charId];
    if (!c) return;
    popoverEl.className = `char-popover theme-${activeSystem}`;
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

  function syncSysTabs() {
    sysBtns.forEach((b) => {
      b.classList.toggle("active", b.dataset.storySys === activeSystem);
    });
  }

  function renderEpisodeStrip() {
    const list = getStoriesBySys(activeSystem);
    episodeStripEl.innerHTML = list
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
    const list = getStoriesBySys(activeSystem);
    const idx = list.findIndex((s) => s.id === activeId);
    const story = list[idx] || list[0];
    if (!story) return;

    const prevStory = idx > 0 ? list[idx - 1] : null;
    const nextStory = idx < list.length - 1 ? list[idx + 1] : null;
    const sysInfo = SYS_META[story.system] || SYS_META.GRK;
    const nextSysFirst = getStoriesBySys(sysInfo.nextSys)[0];
    const nextSysInfo = SYS_META[sysInfo.nextSys];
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
        <h1 class="story-title" data-tts-seg="1">${esc(story.title)}</h1>
        <p class="story-subtitle">${esc(story.subtitle)}</p>
        <p class="story-hook" data-tts-seg="1">${esc(story.hook)}</p>
      </header>

      ${
        ttsSupported
          ? `
      <div class="story-audio-bar" aria-label="語音朗讀控制列">
        <div class="audio-controls">
          <button class="audio-btn is-primary" id="storyAudioPlay" type="button">🔊 朗讀這篇故事</button>
          <button class="audio-btn" id="storyAudioStop" type="button" hidden>⏹ 停止</button>
          <div class="audio-speed-group" role="group" aria-label="朗讀語速">
            ${[0.85, 1, 1.2]
              .map(
                (r) =>
                  `<button class="audio-speed-btn ${ttsRate === r ? "is-active" : ""}" type="button" data-tts-rate="${r}">${r === 1 ? "1.0x" : r + "x"}</button>`
              )
              .join("")}
          </div>
        </div>
        <span class="audio-status" id="storyAudioStatus" aria-live="polite">支援語音說書，可隨時暫停或調整語速</span>
      </div>`
          : ""
      }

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
            <h3 data-tts-seg="1">${esc(ch.heading)}</h3>
            ${ch.paragraphs.map((p) => `<p data-tts-seg="1">${renderRichText(p)}</p>`).join("")}
            ${ch.quote ? `<blockquote class="story-quote" data-tts-seg="1">${esc(ch.quote)}</blockquote>` : ""}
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
              ? `<a class="bridge-btn" href="${esc(story.nextMindmap.genealogyUrl)}">🌳 展開諸神人物關係圖</a>`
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
            : `<a class="pager-btn" href="${esc(sysInfo.mythUrl)}">🗺️ 看${esc(sysInfo.label)}心智圖</a>`
        }
        ${
          nextStory
            ? `<button class="pager-btn is-next" type="button" data-jump-id="${esc(nextStory.id)}">下一話：${esc(nextStory.title.split("：")[0])} →</button>`
            : nextSysFirst
              ? `<button class="pager-btn is-next" type="button" data-jump-id="${esc(nextSysFirst.id)}">📖 本篇讀完！接著閱讀 ${esc(nextSysInfo.label)} →</button>`
              : `<a class="pager-btn is-next" href="${esc(sysInfo.mythUrl)}">🗺️ 進心智圖全覽 →</a>`
        }
      </nav>
    `;

    readerEl.querySelectorAll("[data-char-id]").forEach((el) => {
      el.addEventListener("click", () => openCharPopover(el.dataset.charId));
    });

    readerEl.querySelectorAll("[data-jump-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        markAsRead(story.id);
        selectStory(btn.dataset.jumpId, true);
      });
    });

    if (ttsSupported) {
      const playBtn = $("storyAudioPlay");
      const stopBtn = $("storyAudioStop");
      if (playBtn) playBtn.addEventListener("click", togglePlayPause);
      if (stopBtn) stopBtn.addEventListener("click", stopTts);
      readerEl.querySelectorAll("[data-tts-rate]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const nextRate = parseFloat(btn.dataset.ttsRate);
          if (!nextRate) return;
          ttsRate = nextRate;
          try {
            localStorage.setItem(RATE_KEY, String(ttsRate));
          } catch {}
          readerEl.querySelectorAll("[data-tts-rate]").forEach((b) => {
            b.classList.toggle("is-active", parseFloat(b.dataset.ttsRate) === ttsRate);
          });
          if (ttsState === "playing") {
            speakAt(ttsIndex);
          }
        });
      });
    }

    updateProgress();
  }

  function selectStory(storyId, scrollToTop) {
    stopTts();
    const target = stories.find((s) => s.id === storyId) || stories[0];
    if (!target) return;
    activeId = target.id;
    activeSystem = target.system;
    state.lastId = target.id;
    saveState(state);
    if (window.location.hash !== "#" + target.id) {
      history.replaceState(null, "", "#" + target.id);
    }
    syncSysTabs();
    renderEpisodeStrip();
    renderStory();
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  sysBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const sys = btn.dataset.storySys;
      const list = getStoriesBySys(sys);
      if (!list.length) return;
      // 優先跳到該文明第一篇未讀的故事，都讀過就開第 1 話
      const unread = list.find((s) => !state.readIds.includes(s.id)) || list[0];
      selectStory(unread.id, true);
    });
  });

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
    const h = window.location.hash.replace(/^#/, "").toUpperCase();
    if (h && h !== activeId) {
      if (stories.some((s) => s.id === h)) {
        selectStory(h, true);
      } else if (SYS_ORDER.includes(h)) {
        const first = getStoriesBySys(h)[0];
        if (first) selectStory(first.id, true);
      }
    }
  });

  window.addEventListener("beforeunload", stopTts);
  window.addEventListener("pagehide", stopTts);

  activeId = resolveInitialStory();
  selectStory(activeId, false);
})();
