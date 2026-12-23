// 首頁：今日精選神話卡、接著看／新手路線、五大神話體系
(() => {
  const SYSTEMS = [
    { id: "GRK", icon: "🏛️", label: "希臘與羅馬", count: 8, first: "GRK-01", hint: "混沌創世、奧林帕斯十二主神、英雄與特洛伊" },
    { id: "NOR", icon: "❄️", label: "北歐神話", count: 7, first: "NOR-01", hint: "世界樹九界、奧丁索爾洛基與諸神黃昏" },
    { id: "CEL", icon: "🍀", label: "凱爾特神話", count: 6, first: "CEL-01", hint: "達努神族、光之神盧格、庫胡林與異界妖精" },
    { id: "EGY", icon: "🏺", label: "古埃及神話", count: 7, first: "EGY-01", hint: "太陽神拉、奧西里斯復活與死後秤心審判" },
    { id: "MES", icon: "🧱", label: "美索不達米亞", count: 7, first: "MES-01", hint: "吉爾伽美什、提亞馬特、巴比倫與大洪水" }
  ];

  const SYS_MAP = Object.fromEntries(SYSTEMS.map((s) => [s.id, s]));
  const $ = (id) => document.getElementById(id);

  function readJson(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "{}") || {};
    } catch {
      return {};
    }
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripMarks(str) {
    return String(str || "").replace(/\[\[|\]\]/g, "");
  }

  function todayKey() {
    const d = new Date();
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  }

  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  const scripts = {};
  function loadScript(src) {
    scripts[src] = scripts[src] || new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = () => {
        delete scripts[src];
        resolve();
      };
      document.body.appendChild(s);
    });
    return scripts[src];
  }

  async function loadSystem(sysId) {
    await loadScript(`data/myth_${sysId.toLowerCase()}.js?v=20261221-2`);
    return window["MYTH_" + sysId] || [];
  }

  /* ---- 今日精選 ---- */
  function renderFeature(card, isToday) {
    const box = $("homeFeature");
    const sys = SYS_MAP[card.level];
    box.className = `home-feature theme-${card.level}`;
    box.innerHTML = `
      <p class="home-meta"><b>${esc(sys ? sys.label : card.level)}</b>${isToday ? "今日精選" : "隨機一張"}・${esc(card.id)}</p>
      <h2>${esc(card.title)}</h2>
      ${card.eraRange ? `<p class="home-feature-sub">${esc(card.eraRange)}</p>` : ""}
      <p class="home-feature-core">${esc(stripMarks(card.core))}</p>
      <div class="home-actions">
        <a class="home-btn is-main" href="myth.html#${card.level}/${card.id}">打開這張圖卡</a>
        <button class="home-btn" id="homeReroll" type="button">換一張看看</button>
      </div>`;
    $("homeReroll").addEventListener("click", async () => {
      const next = await pickCard(Math.floor(Math.random() * 1e6));
      if (next) {
        renderFeature(next, false);
        $("homeReroll").focus({ preventScroll: true });
      }
    });
  }

  async function pickCard(seed) {
    const total = SYSTEMS.reduce((sum, s) => sum + s.count, 0);
    let n = seed % total;
    const sys = SYSTEMS.find((s) => (n < s.count ? true : ((n -= s.count), false)));
    const list = await loadSystem(sys.id);
    return list[n] || list[0] || null;
  }

  async function initFeature() {
    const card = await pickCard(hashStr("myth-daily-card-" + todayKey()));
    if (card) renderFeature(card, true);
    else $("homeFeature").hidden = true;
  }

  /* ---- 故事入坑五大文明三部曲 ---- */
  function initStories() {
    const grid = $("homeStoriesGrid");
    const tabsWrap = $("homeStoryTabs");
    const stories = window.MYTH_STORIES || [];
    if (!grid || !stories.length) return;
    const storyState = readJson("mythology_stories_state_v1");
    const readIds = Array.isArray(storyState.readIds) ? storyState.readIds : [];

    // 預設顯示上次閱讀的文明，沒有記錄就從希臘開始
    let activeSys = "GRK";
    if (storyState.lastId) {
      const last = stories.find((s) => s.id === storyState.lastId);
      if (last) activeSys = last.system;
    }

    function renderGrid(sysId) {
      activeSys = sysId;
      if (tabsWrap) {
        tabsWrap.querySelectorAll("[data-home-sys]").forEach((btn) => {
          btn.classList.toggle("is-active", btn.dataset.homeSys === activeSys);
        });
      }
      const list = stories.filter((s) => s.system === activeSys);
      grid.innerHTML = list
        .map((s) => {
          const isRead = readIds.includes(s.id);
          return `
            <li class="home-story-card theme-${esc(s.system)}">
              <a href="stories.html#${esc(s.id)}">
                <div class="home-story-top">
                  <span>第 ${s.episode} 話 · ${esc(s.readTime)}</span>
                  ${isRead ? `<span class="home-story-read">✓ 已讀</span>` : `<span>👥 ${(s.castIds || []).length} 位角色</span>`}
                </div>
                <h3>${esc(s.title)}</h3>
                <p class="home-story-hook">${esc(s.hook)}</p>
                <div class="home-story-foot">
                  <span>${esc(s.popTag || s.sysLabel)}</span>
                  <span class="home-story-cta">${isRead ? "再讀一次 →" : "開始讀 →"}</span>
                </div>
              </a>
            </li>`;
        })
        .join("");
    }

    if (tabsWrap) {
      tabsWrap.querySelectorAll("[data-home-sys]").forEach((btn) => {
        btn.addEventListener("click", () => renderGrid(btn.dataset.homeSys));
      });
    }

    renderGrid(activeSys);
  }

  /* ---- 接著看 ／ 第一次逛 ---- */
  async function initNext() {
    const box = $("homeNext");
    const lastStory = readJson("mythology_stories_state_v1");
    const lastMyth = readJson("mythology_cards_state_myth_v1");
    const lastMotif = readJson("mythology_cards_state_motifs_v1");
    const stories = window.MYTH_STORIES || [];
    const rows = [];

    if (lastStory.lastId) {
      const st = stories.find((s) => s.id === lastStory.lastId);
      if (st) {
        rows.push([`stories.html#${st.id}`, `第 ${st.episode} 話：${st.title}`, "上次讀到一半的神話故事"]);
      }
    }

    if (lastMyth.cardId && /^[A-Z]{3}-\d+$/.test(lastMyth.cardId)) {
      const sysId = lastMyth.cardId.slice(0, 3);
      if (SYS_MAP[sysId]) {
        const card = (await loadSystem(sysId)).find((c) => c.id === lastMyth.cardId);
        if (card) {
          rows.push([`myth.html#${card.level}/${card.id}`, card.title, `上次看到的神話圖卡・${SYS_MAP[sysId].label}`]);
        }
      }
    }

    if (lastMotif.cardId) {
      rows.push([`motifs.html#${lastMotif.level || "ALL"}/${lastMotif.cardId}`, `回到跨文明母題（${lastMotif.cardId}）`, "接續上次閱讀的跨文明比較"]);
    }

    const isNew = rows.length === 0;
    if (isNew) {
      rows.push(
        ["stories.html#ST-GRK-01", "先聽第 1 話：宙斯如何靠一顆石頭翻盤", "3 分鐘白話說書，內建防臉盲角色提示"],
        ["myth.html#GRK/GRK-01", "看懂故事後，再看心智圖收斂", "把剛剛的人物恩怨與三代神王一次串起來"],
        ["reference.html", "對照五大神話人物關係圖", "誰生了誰、誰跟誰翻臉，一張圖秒懂"]
      );
    }

    box.innerHTML = `
      <h2 id="homeNextTitle">${isNew ? "第一次逛神話？照這 3 步" : "接著看"}</h2>
      <${isNew ? "ol" : "ul"} class="home-steps${isNew ? " is-new" : ""}">
        ${rows.map(([href, title, sub]) => `<li><a href="${href}"><strong>${esc(title)}</strong><span>${esc(sub)}</span></a></li>`).join("")}
      </${isNew ? "ol" : "ul"}>`;
  }

  /* ---- 五大神話 ---- */
  function initGrid() {
    $("homeGrid").innerHTML = SYSTEMS.map((s) => `
      <li class="theme-${s.id}">
        <a href="myth.html#${s.id}/${s.first}">
          <span class="home-grid-icon" aria-hidden="true">${s.icon}</span>
          <h3>${esc(s.label)}</h3>
          <p class="home-grid-hint">${esc(s.hint)}</p>
          <span class="home-grid-count">${s.count} 張主軸圖卡 →</span>
        </a>
      </li>`).join("");
  }

  initStories();
  initGrid();
  initNext();
  initFeature();
})();
