// 共用輕量 SVG 視覺化學習元件庫（完整支援 8 大元件）
// 1. slots（語序槽位條）
// 2. collocations（搭配詞膠囊列）
// 3. matrix（動詞變形矩陣）
// 4. timeline（時態／體貌時間軸）
// 5. scale（語氣／禮貌度光譜尺）
// 6. venn（交集韋恩圖／替換邊界）
// 7. arrows（視角箭頭圖：空間＋授受人物方向）
// 8. accent（自他動詞／高低音標記分頁）

(() => {
  let uidSeq = 1;

  function nextUid(prefix) {
    return `${prefix}_${uidSeq++}`;
  }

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

  /**
   * 1. 語序槽位條（Slot Bar / 句型積木）
   */
  function renderSlotBar(slotData) {
    if (!slotData || !slotData.blocks) return "";

    const blocksHtml = slotData.blocks
      .map((b, idx) => {
        const block = `
          <div class="slot-block slot-${escapeHtml(b.kind || "core")}">
            <span class="slot-block-main">${escapeHtml(b.text)}</span>
            ${b.role ? `<span class="slot-block-role">${escapeHtml(b.role)}</span>` : ""}
          </div>
        `;
        return idx < slotData.blocks.length - 1
          ? `${block}<span class="slot-plus">＋</span>`
          : block;
      })
      .join("");

    const exampleHtml =
      slotData.exampleChips && slotData.exampleChips.length
        ? `
        <div class="slot-example-strip">
          <span>例句套入：</span>
          ${slotData.exampleChips
            .map(
              (c) =>
                `<span class="slot-ex-chip slot-${escapeHtml(c.kind || "core")}">${escapeHtml(c.text)}</span>`
            )
            .join("")}
          ${
            slotData.exampleSpeak
              ? `<button class="speak-btn" type="button" title="點擊朗讀例句" data-speak="${escapeHtml(
                  slotData.exampleSpeak
                )}">🔊</button>`
              : ""
          }
          ${slotData.exampleZh ? `<span class="zh-text">${escapeHtml(slotData.exampleZh)}</span>` : ""}
        </div>
      `
        : "";

    return `
      <section class="slot-bar-box" aria-label="語序槽位積木">
        <div class="slot-bar-head">
          <span class="slot-bar-label">🧱 ${escapeHtml(slotData.label || "語序積木條（接續規則）")}</span>
          ${slotData.hint ? `<span class="slot-bar-hint">${escapeHtml(slotData.hint)}</span>` : ""}
        </div>
        <div class="slot-track">${blocksHtml}</div>
        ${exampleHtml}
      </section>
    `;
  }

  /**
   * 2. 動詞變形矩陣（Conjugation Matrix）
   */
  function renderMatrix(matrix, helpers) {
    if (!matrix || !matrix.rows) return "";
    const formatKana = helpers && helpers.formatKana ? helpers.formatKana : (_, k) => escapeHtml(k);

    const rowsHtml = matrix.rows
      .map((r) => {
        const groupClass =
          r.groupType === "ex"
            ? "mg-ex"
            : r.groupType === "g2"
              ? "mg-g2"
              : r.groupType === "g3"
                ? "mg-g3"
                : "mg-g1";
        const rawSpeak = r.noSpeak
          ? ""
          : r.kana
            ? String(r.kana).replace(/[・／/]/g, "、")
            : r.speak || "";
        const plainSpeak = rawSpeak.trim();
        const exText = r.before
          ? `${escapeHtml(r.before)} → ${formatHighlight(r.after)}`
          : formatHighlight(r.after || "");
        return `
          <tr class="${r.isException ? "is-exception" : ""}">
            <td><span class="matrix-group-pill ${groupClass}">${escapeHtml(r.group)}</span></td>
            <td class="matrix-ending">${escapeHtml(r.ending)}</td>
            <td class="matrix-rule">${escapeHtml(r.rule)}</td>
            <td>
              <div class="matrix-ex-cell">
                <div>
                  <div class="matrix-ex-jp">${exText}</div>
                  ${r.kana ? `<div class="kana-text">${formatKana(stripMarkers(r.after), r.kana)}</div>` : ""}
                </div>
                ${
                  plainSpeak
                    ? `<button class="speak-btn" type="button" title="點擊朗讀" data-speak="${escapeHtml(
                        plainSpeak
                      )}">🔊</button>`
                    : ""
                }
              </div>
            </td>
            <td class="zh-text" title="點擊顯示/隱藏解析">${escapeHtml(r.zh || "")}</td>
          </tr>
        `;
      })
      .join("");

    const noteHtml = matrix.exceptionNote
      ? `<div class="matrix-note-bar">💡 <strong>歷史與神學重點提醒：</strong>${escapeHtml(matrix.exceptionNote)}</div>`
      : "";

    const hdrs = Array.isArray(matrix.headers) && matrix.headers.length === 5
      ? matrix.headers
      : ["分級", "項目 / 條件", "機轉 / 規則", "表現與影響", "處置重點"];

    return `
      <section class="visual-panel-card">
        <div class="visual-panel-title">📊 ${escapeHtml(matrix.title)}</div>
        <p class="visual-panel-sub">${escapeHtml(matrix.subtitle || "")}</p>
        <div class="matrix-table-wrap">
          <table class="matrix-table">
            <thead>
              <tr>
                <th>${escapeHtml(hdrs[0])}</th>
                <th>${escapeHtml(hdrs[1])}</th>
                <th>${escapeHtml(hdrs[2])}</th>
                <th>${escapeHtml(hdrs[3])}</th>
                <th>${escapeHtml(hdrs[4])}</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
        ${noteHtml}
      </section>
    `;
  }

  /**
   * 3. 時態／體貌時間軸（Timeline / Duration Track）
   */
  function renderTimeline(timeline, helpers) {
    if (!timeline || !timeline.tracks) return "";
    const formatKana = helpers && helpers.formatKana ? helpers.formatKana : (_, k) => escapeHtml(k);

    function drawTrackSvg(tr) {
      const color = tr.color || "#248A53";
      const nowX = tr.nowX ?? 300; // 0..600 axis, default center=300
      const segs = [];

      // Base horizontal time axis (x=40..560, y=46)
      segs.push(
        `<line x1="40" y1="46" x2="554" y2="46" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round" />`
      );
      segs.push(`<polygon points="562,46 550,40 550,52" fill="#94A3B8" />`);
      segs.push(`<text x="42" y="72" font-size="11" font-weight="700" fill="#94A3B8">${escapeHtml(tr.startLabel || "早期")}</text>`);
      segs.push(`<text x="558" y="72" text-anchor="end" font-size="11" font-weight="700" fill="#94A3B8">${escapeHtml(tr.endLabel || "後期")}</text>`);

      // Optional duration highlight band (x1..x2)
      if (tr.band) {
        const bx = tr.band.x1;
        const bw = Math.max(8, tr.band.x2 - tr.band.x1);
        segs.push(
          `<rect x="${bx}" y="34" width="${bw}" height="24" rx="12" fill="${color}" fill-opacity="0.22" stroke="${color}" stroke-width="1.6" ${
            tr.band.dashed ? 'stroke-dasharray="5 3"' : ""
          } />`
        );
        if (tr.band.label) {
          segs.push(
            `<text x="${bx + bw / 2}" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="${color}">${escapeHtml(
              tr.band.label
            )}</text>`
          );
        }
      }

      // Optional forward/prep arrow (x1 -> x2)
      if (tr.arrow) {
        const ax1 = tr.arrow.x1;
        const ax2 = tr.arrow.x2;
        segs.push(
          `<path d="M ${ax1} 36 Q ${(ax1 + ax2) / 2} 10 ${ax2 - 6} 34" fill="none" stroke="${color}" stroke-width="2.4" ${
            tr.arrow.dashed ? 'stroke-dasharray="5 3"' : ""
          } stroke-linecap="round" />`
        );
        segs.push(`<polygon points="${ax2},36 ${ax2 - 10},29 ${ax2 - 8},40" fill="${color}" />`);
        if (tr.arrow.label) {
          segs.push(
            `<text x="${(ax1 + ax2) / 2}" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="${color}">${escapeHtml(
              tr.arrow.label
            )}</text>`
          );
        }
      }

      // Event dot(s)
      (tr.points || []).forEach((pt) => {
        const px = pt.x;
        const fill = pt.hollow ? "#FFFFFF" : color;
        segs.push(`<circle cx="${px}" cy="46" r="7" fill="${fill}" stroke="${color}" stroke-width="2.8" />`);
        if (pt.label) {
          segs.push(
            `<text x="${px}" y="${pt.below ? 72 : 27}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${color}">${escapeHtml(
              pt.label
            )}</text>`
          );
        }
      });

      // Vertical NOW marker
      segs.push(
        `<line x1="${nowX}" y1="22" x2="${nowX}" y2="62" stroke="#0F172A" stroke-width="1.8" stroke-dasharray="3 3" />`
      );
      segs.push(`<circle cx="${nowX}" cy="46" r="4" fill="#0F172A" />`);
      segs.push(
        `<text x="${nowX}" y="76" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0F172A">▲ ${escapeHtml(tr.nowLabel || "關鍵轉折")}</text>`
      );

      return `<svg viewBox="0 0 600 84" role="img" aria-label="${escapeHtml(tr.tag)}">${segs.join("")}</svg>`;
    }

    const tracksHtml = timeline.tracks
      .map((tr) => {
        const plain = stripMarkers(tr.jp);
        return `
          <div class="timeline-track-card">
            <div class="timeline-track-head">
              <span class="timeline-tag" style="background:${escapeHtml(tr.color || "#248A53")}">${escapeHtml(tr.tag)}</span>
              <span class="timeline-nuance">${escapeHtml(tr.nuance)}</span>
            </div>
            <div class="timeline-svg-box">${drawTrackSvg(tr)}</div>
            <div class="timeline-ex-row">
              <div class="venn-ex-top">
                <div class="venn-ex-jp">${formatHighlight(tr.jp)}</div>
              </div>
              ${tr.kana ? `<div class="kana-text">${formatKana(plain, tr.kana)}</div>` : ""}
              ${tr.zh ? `<div class="zh-text" title="點擊顯示/隱藏翻譯">${escapeHtml(tr.zh)}</div>` : ""}
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <section class="visual-panel-card">
        <div class="visual-panel-title">⏱ ${escapeHtml(timeline.title)}</div>
        <p class="visual-panel-sub">${escapeHtml(timeline.subtitle || "")}</p>
        <div class="timeline-list">${tracksHtml}</div>
      </section>
    `;
  }

  /**
   * 4. 語氣／禮貌度光譜尺（Politeness & Nuance Scale）
   */
  function renderScale(scale, helpers) {
    if (!scale || !scale.steps) return "";
    const formatKana = helpers && helpers.formatKana ? helpers.formatKana : (_, k) => escapeHtml(k);
    const gradId = nextUid("scaleGrad");

    const count = scale.steps.length;
    const minX = 58;
    const maxX = 542;
    const stepSpan = count > 1 ? (maxX - minX) / (count - 1) : 0;

    const nodesSvg = scale.steps
      .map((st, idx) => {
        const x = count > 1 ? minX + idx * stepSpan : 300;
        const c = st.color || "#7B3FA0";
        return `
          <circle cx="${x.toFixed(1)}" cy="46" r="10" fill="#FFFFFF" stroke="${c}" stroke-width="3.2" />
          <text x="${x.toFixed(1)}" y="50" text-anchor="middle" font-size="11" font-weight="900" fill="${c}">${idx + 1}</text>
          <text x="${x.toFixed(1)}" y="74" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1E293B">${escapeHtml(st.shortLabel)}</text>
        `;
      })
      .join("");

    const scaleSvg = `
      <div class="scale-svg-wrap">
        <svg viewBox="0 0 600 88" role="img" aria-label="${escapeHtml(scale.title)}">
          <defs>
            <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#10B981" />
              <stop offset="50%" stop-color="#F59E0B" />
              <stop offset="100%" stop-color="#DC2626" />
            </linearGradient>
          </defs>
          <text x="20" y="20" font-size="11.5" font-weight="800" fill="#059669">← ${escapeHtml(scale.leftLabel || "口語隨意")}</text>
          <text x="300" y="20" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2563EB">${escapeHtml(scale.midLabel || "一般丁寧")}</text>
          <text x="580" y="20" text-anchor="end" font-size="11.5" font-weight="800" fill="#6D28D9">${escapeHtml(scale.rightLabel || "商務／最高敬語")} →</text>
          <rect x="44" y="41" width="512" height="10" rx="5" fill="url(#${gradId})" opacity="0.88" />
          ${nodesSvg}
        </svg>
      </div>
    `;

    const listHtml = scale.steps
      .map((st, idx) => {
        const plain = stripMarkers(st.jp);
        return `
          <div class="scale-item">
            <div class="scale-rank-badge" style="background:${escapeHtml(st.color || "#7B3FA0")}">
              Lv.${idx + 1}<br>${escapeHtml(st.levelTag)}
            </div>
            <div class="scale-item-body">
              <div class="scale-item-top">
                <div class="scale-item-jp">${formatHighlight(st.jp)}</div>
              </div>
              ${st.kana ? `<div class="kana-text">${formatKana(plain, st.kana)}</div>` : ""}
              ${st.zh ? `<div class="zh-text" title="點擊顯示/隱藏解析">${formatHighlight(st.zh)}</div>` : ""}
              ${st.scene ? `<span class="scale-scene-tag">🎯 ${escapeHtml(scale.scenePrefix || "歷史實例")}：${escapeHtml(st.scene)}</span>` : ""}
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <section class="visual-panel-card">
        <div class="visual-panel-title">🎚 ${escapeHtml(scale.title)}</div>
        <p class="visual-panel-sub">${escapeHtml(scale.subtitle || "")}</p>
        ${scaleSvg}
        <div class="scale-cards-list">${listHtml}</div>
      </section>
    `;
  }

  /**
   * 5. 交集韋恩圖 / 替換邊界卡（Overlap / Swap Diagram）
   */
  function renderVenn(venn, helpers) {
    if (!venn) return "";
    const formatKana = helpers && helpers.formatKana ? helpers.formatKana : (_, k) => escapeHtml(k);
    const leftGrad = nextUid("vennL");
    const rightGrad = nextUid("vennR");
    const leftClip = nextUid("vennC");

    const svgDiagram = `
      <div class="venn-svg-wrap">
        <svg viewBox="0 0 600 196" role="img" aria-label="${escapeHtml(venn.title)}">
          <defs>
            <linearGradient id="${leftGrad}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#DBEAFE" stop-opacity="0.88" />
              <stop offset="100%" stop-color="#BFDBFE" stop-opacity="0.72" />
            </linearGradient>
            <linearGradient id="${rightGrad}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#D1FAE5" stop-opacity="0.88" />
              <stop offset="100%" stop-color="#A7F3D0" stop-opacity="0.72" />
            </linearGradient>
            <clipPath id="${leftClip}">
              <ellipse cx="216" cy="98" rx="136" ry="86" />
            </clipPath>
          </defs>

          <ellipse cx="216" cy="98" rx="136" ry="86" fill="url(#${leftGrad})" stroke="#3B82F6" stroke-width="2.2" />
          <ellipse cx="384" cy="98" rx="136" ry="86" fill="url(#${rightGrad})" stroke="#10B981" stroke-width="2.2" />
          <ellipse cx="384" cy="98" rx="136" ry="86" clip-path="url(#${leftClip})" fill="#EDE9FE" fill-opacity="0.92" />
          <ellipse cx="216" cy="98" rx="136" ry="86" fill="none" stroke="#3B82F6" stroke-width="2.2" />
          <ellipse cx="384" cy="98" rx="136" ry="86" fill="none" stroke="#10B981" stroke-width="2.2" />

          <text x="164" y="76" text-anchor="middle" font-size="24" font-weight="900" fill="#1D4ED8">${escapeHtml(venn.left.symbol)}</text>
          <text x="164" y="104" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1E3A8A">${escapeHtml(venn.left.label)}</text>
          <text x="164" y="125" text-anchor="middle" font-size="11.5" font-weight="600" fill="#2563EB">${escapeHtml(venn.left.sub || "")}</text>

          <text x="300" y="92" text-anchor="middle" font-size="13.5" font-weight="900" fill="#6D28D9">${escapeHtml(venn.overlap.label)}</text>
          <text x="300" y="113" text-anchor="middle" font-size="11" font-weight="700" fill="#7C3AED">${escapeHtml(venn.overlap.sub || "")}</text>

          <text x="436" y="76" text-anchor="middle" font-size="24" font-weight="900" fill="#047857">${escapeHtml(venn.right.symbol)}</text>
          <text x="436" y="104" text-anchor="middle" font-size="13.5" font-weight="800" fill="#064E3B">${escapeHtml(venn.right.label)}</text>
          <text x="436" y="125" text-anchor="middle" font-size="11.5" font-weight="600" fill="#059669">${escapeHtml(venn.right.sub || "")}</text>
        </svg>
      </div>
    `;

    function renderZoneItems(items, isOverlap) {
      return (items || [])
        .map((it) => {
          const plain = stripMarkers(it.jp);
          return `
            <div class="venn-ex-card">
              <div class="venn-ex-top">
                <div class="venn-ex-jp">${formatHighlight(it.jp)}</div>
              </div>
              ${it.kana ? `<div class="kana-text">${formatKana(plain, it.kana)}</div>` : ""}
              ${it.zh ? `<div class="zh-text" title="點擊顯示/隱藏翻譯">${escapeHtml(it.zh)}</div>` : ""}
              ${it.bad ? `<div class="venn-ex-bad">✕ 常見混淆：${escapeHtml(it.bad)}</div>` : ""}
              ${isOverlap && it.tip ? `<div class="venn-ex-tip">💡 ${escapeHtml(it.tip)}</div>` : ""}
            </div>
          `;
        })
        .join("");
    }

    return `
      <section class="visual-panel-card">
        <div class="visual-panel-title">⚖️ ${escapeHtml(venn.title)}</div>
        <p class="visual-panel-sub">${escapeHtml(venn.subtitle || "")}</p>
        ${svgDiagram}
        <div class="venn-zones-grid">
          <div class="venn-zone zone-left">
            <div class="venn-zone-head">🔵 ${escapeHtml(venn.left.zoneTitle)}</div>
            ${renderZoneItems(venn.left.items, false)}
          </div>
          <div class="venn-zone zone-mid">
            <div class="venn-zone-head">🟣 ${escapeHtml(venn.overlap.zoneTitle)}</div>
            ${renderZoneItems(venn.overlap.items, true)}
          </div>
          <div class="venn-zone zone-right">
            <div class="venn-zone-head">🟢 ${escapeHtml(venn.right.zoneTitle)}</div>
            ${renderZoneItems(venn.right.items, false)}
          </div>
        </div>
      </section>
    `;
  }

  /**
   * 6. 視角箭頭圖（Direction / Spatial / Give-Receive Actor Arrows）
   */
  function renderArrows(arrowsData, helpers) {
    if (!arrowsData || !arrowsData.cards) return "";
    const formatKana = helpers && helpers.formatKana ? helpers.formatKana : (_, k) => escapeHtml(k);

    function drawMiniSvg(card) {
      const color = card.color || "#248A53";

      // Give/Receive actor perspective arrows:
      // pattern: "actor-right" (Left -> Right), "actor-left" (Right -> Left)
      if (card.pattern === "actor-right" || card.pattern === "actor-left") {
        const isRight = card.pattern === "actor-right";
        const leftHighlight = card.subjectSide === "left";
        const rightHighlight = card.subjectSide === "right";
        return `
          <svg viewBox="0 0 250 92" role="img" aria-label="${escapeHtml(card.title)}">
            <!-- Left Actor Box (我方 / 内) -->
            <rect x="8" y="16" width="76" height="54" rx="11"
              fill="${leftHighlight ? color : "#F1F5F9"}"
              fill-opacity="${leftHighlight ? "0.16" : "1"}"
              stroke="${leftHighlight ? color : "#94A3B8"}"
              stroke-width="${leftHighlight ? "2.4" : "1.5"}" />
            <text x="46" y="38" text-anchor="middle" font-size="13" font-weight="900" fill="${leftHighlight ? color : "#334155"}">${escapeHtml(card.leftActor || "私（内）")}</text>
            <text x="46" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="${leftHighlight ? color : "#64748B"}">${escapeHtml(card.leftRole || "")}</text>

            <!-- Arrow in center -->
            ${
              isRight
                ? `<line x1="90" y1="43" x2="152" y2="43" stroke="${color}" stroke-width="3.2" stroke-linecap="round" />
                   <polygon points="160,43 148,36 148,50" fill="${color}" />`
                : `<line x1="160" y1="43" x2="98" y2="43" stroke="${color}" stroke-width="3.2" stroke-linecap="round" />
                   <polygon points="90,43 102,36 102,50" fill="${color}" />`
            }
            <text x="125" y="31" text-anchor="middle" font-size="11" font-weight="900" fill="${color}">${escapeHtml(card.arrowText)}</text>
            <text x="125" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#64748B">${escapeHtml(card.arrowSub || "")}</text>

            <!-- Right Actor Box (對方 / 外) -->
            <rect x="166" y="16" width="76" height="54" rx="11"
              fill="${rightHighlight ? color : "#F1F5F9"}"
              fill-opacity="${rightHighlight ? "0.16" : "1"}"
              stroke="${rightHighlight ? color : "#94A3B8"}"
              stroke-width="${rightHighlight ? "2.4" : "1.5"}" />
            <text x="204" y="38" text-anchor="middle" font-size="13" font-weight="900" fill="${rightHighlight ? color : "#334155"}">${escapeHtml(card.rightActor || "相手（外）")}</text>
            <text x="204" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="${rightHighlight ? color : "#64748B"}">${escapeHtml(card.rightRole || "")}</text>

            <text x="125" y="86" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">${escapeHtml(card.caption || "")}</text>
          </svg>
        `;
      }

      if (card.pattern === "point") {
        return `
          <svg viewBox="0 0 240 84" role="img" aria-label="${escapeHtml(card.title)}">
            <rect x="14" y="16" width="68" height="52" rx="10" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1.6" />
            <text x="48" y="40" text-anchor="middle" font-size="13" font-weight="800" fill="#334155">${escapeHtml(card.fromLabel)}</text>
            <text x="48" y="56" text-anchor="middle" font-size="10" fill="#64748B">${escapeHtml(card.fromSub || "")}</text>

            <line x1="88" y1="42" x2="146" y2="42" stroke="${color}" stroke-width="3" stroke-linecap="round" />
            <polygon points="154,42 143,35 143,49" fill="${color}" />
            <text x="118" y="32" text-anchor="middle" font-size="11.5" font-weight="900" fill="${color}">${escapeHtml(card.arrowText)}</text>

            <circle cx="192" cy="42" r="26" fill="${color}" fill-opacity="0.14" stroke="${color}" stroke-width="2.2" />
            <circle cx="192" cy="42" r="6" fill="${color}" />
            <text x="192" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="${color}">${escapeHtml(card.toLabel)}</text>
          </svg>
        `;
      }

      if (card.pattern === "stage") {
        return `
          <svg viewBox="0 0 240 84" role="img" aria-label="${escapeHtml(card.title)}">
            <rect x="26" y="12" width="188" height="58" rx="12" fill="${color}" fill-opacity="0.1" stroke="${color}" stroke-width="2" stroke-dasharray="6 3" />
            <text x="120" y="34" text-anchor="middle" font-size="13" font-weight="900" fill="${color}">${escapeHtml(card.arrowText)}</text>
            <text x="120" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">${escapeHtml(card.toLabel)}</text>
            <text x="120" y="80" text-anchor="middle" font-size="10.5" fill="#64748B">${escapeHtml(card.fromLabel)}</text>
          </svg>
        `;
      }

      return `
        <svg viewBox="0 0 240 84" role="img" aria-label="${escapeHtml(card.title)}">
          <rect x="74" y="14" width="92" height="50" rx="10" fill="${color}" fill-opacity="0.12" stroke="${color}" stroke-width="1.8" />
          <text x="120" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="${color}">${escapeHtml(card.toLabel)}</text>
          <text x="120" y="54" text-anchor="middle" font-size="10.5" fill="#475569">${escapeHtml(card.fromSub || "")}</text>

          <path d="M 18 42 Q 120 10 212 42" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" />
          <polygon points="222,45 209,36 212,50" fill="${color}" />
          <text x="120" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="${color}">${escapeHtml(card.arrowText)}</text>
        </svg>
      `;
    }

    const cardsHtml = arrowsData.cards
      .map((c) => {
        const plain = stripMarkers(c.jp);
        return `
          <div class="arrow-card">
            <div class="arrow-card-head">
              <span class="arrow-badge" style="background:${escapeHtml(c.color || "#248A53")}">${escapeHtml(c.badge)}</span>
              <span style="font-size:12px;font-weight:700;color:#475569;">${escapeHtml(c.title)}</span>
            </div>
            <div class="arrow-svg-box">${drawMiniSvg(c)}</div>
            <div class="arrow-ex-box">
              <div class="venn-ex-top">
                <div class="venn-ex-jp">${formatHighlight(c.jp)}</div>
              </div>
              ${c.kana ? `<div class="kana-text">${formatKana(plain, c.kana)}</div>` : ""}
              ${c.zh ? `<div class="zh-text" title="點擊顯示/隱藏翻譯">${escapeHtml(c.zh)}</div>` : ""}
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <section class="visual-panel-card">
        <div class="visual-panel-title">🧭 ${escapeHtml(arrowsData.title)}</div>
        <p class="visual-panel-sub">${escapeHtml(arrowsData.subtitle || "")}</p>
        <div class="arrows-grid">${cardsHtml}</div>
      </section>
    `;
  }

  /**
   * 1B. 搭配詞膠囊列（Collocation Strip：名詞+動詞 / 副詞+形容詞）
   */
  function renderCollocations(colData) {
    if (!colData || !colData.items || !colData.items.length) return "";

    const chipsHtml = colData.items
      .map((it) => {
        const leftKind = escapeHtml(it.leftKind || "noun");
        const rightKind = escapeHtml(it.rightKind || "verb");
        const speakText = it.speak || `${it.left || ""}${it.right || ""}`;
        return `
          <div class="colloc-card">
            <div class="colloc-pill-row">
              <span class="colloc-pill">
                <span class="colloc-part colloc-${leftKind}">${escapeHtml(it.left)}</span>
                <span class="colloc-join">＋</span>
                <span class="colloc-part colloc-${rightKind}">${escapeHtml(it.right)}</span>
              </span>
              ${
                speakText
                  ? `<button class="speak-btn" type="button" title="點擊朗讀搭配詞" data-speak="${escapeHtml(
                      speakText
                    )}">🔊</button>`
                  : ""
              }
            </div>
            ${it.kana ? `<div class="colloc-kana">${escapeHtml(it.kana)}</div>` : ""}
            ${it.zh ? `<div class="colloc-zh zh-text" title="點擊顯示/隱藏翻譯">${escapeHtml(it.zh)}</div>` : ""}
          </div>
        `;
      })
      .join("");

    return `
      <section class="colloc-strip-box" aria-label="高頻搭配詞膠囊">
        <div class="colloc-strip-head">
          <span class="colloc-strip-label">💊 ${escapeHtml(colData.label || "高頻搭配詞膠囊（直接套用造句）")}</span>
          ${colData.hint ? `<span class="colloc-strip-hint">${escapeHtml(colData.hint)}</span>` : ""}
        </div>
        <div class="colloc-grid">${chipsHtml}</div>
      </section>
    `;
  }

  /**
   * 7. 自他動詞／高低音（アクセント）標記分頁
   */
  function getPitchBadgeMeta(pitch, moraCount) {
    if (pitch === 0) return { label: "平板型 [0]", cls: "pt-heiban", color: "#0E7C86" };
    if (pitch === 1) return { label: "頭高型 [1]", cls: "pt-atamadaka", color: "#C93B3B" };
    if (pitch === moraCount) return { label: `尾高型 [${pitch}]`, cls: "pt-odaka", color: "#D97724" };
    return { label: `中高型 [${pitch}]`, cls: "pt-nakadaka", color: "#7B3FA0" };
  }

  function drawPitchSvg(morae, pitch, particle, accentColor) {
    const list = Array.isArray(morae) ? morae : [];
    if (!list.length) return "";
    const color = accentColor || "#7B3FA0";
    const yHigh = 14;
    const yLow = 34;
    const yText = 54;

    const nodes = [];
    let curX = 14;
    list.forEach((m, idx) => {
      const w = m.length > 1 ? 34 : 25;
      const cx = curX + w / 2;
      let isHigh = false;
      if (pitch === 0) {
        isHigh = idx >= 1;
      } else if (pitch === 1) {
        isHigh = idx === 0;
      } else {
        isHigh = idx >= 1 && idx <= pitch - 1;
      }
      const isDrop = pitch > 0 && idx === pitch - 1;
      nodes.push({ text: m, cx, y: isHigh ? yHigh : yLow, isHigh, isDrop, isParticle: false });
      curX += w;
    });

    if (particle) {
      const w = 30;
      const cx = curX + w / 2;
      const pHigh = pitch === 0;
      nodes.push({ text: particle, cx, y: pHigh ? yHigh : yLow, isHigh: pHigh, isDrop: false, isParticle: true });
      curX += w;
    }

    const totalW = Math.max(curX + 12, 110);
    const segs = [];

    // Subtle baseline guide
    segs.push(`<line x1="8" y1="${yLow}" x2="${totalW - 8}" y2="${yLow}" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="3 3" />`);
    segs.push(`<line x1="8" y1="${yHigh}" x2="${totalW - 8}" y2="${yHigh}" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="3 3" />`);

    // Connector lines
    for (let i = 0; i < nodes.length - 1; i++) {
      const a = nodes[i];
      const b = nodes[i + 1];
      const dashed = b.isParticle ? 'stroke-dasharray="4 3"' : "";
      const strokeC = a.isDrop ? "#DC2626" : color;
      segs.push(
        `<line x1="${a.cx}" y1="${a.y}" x2="${b.cx}" y2="${b.y}" stroke="${strokeC}" stroke-width="2.6" stroke-linecap="round" ${dashed} />`
      );
    }

    // Nodes + mora labels
    nodes.forEach((n) => {
      if (n.isParticle) {
        segs.push(`<circle cx="${n.cx}" cy="${n.y}" r="4.5" fill="#FFFFFF" stroke="${color}" stroke-width="2" />`);
        segs.push(
          `<text x="${n.cx}" y="${yText}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#64748B">(${escapeHtml(
            n.text
          )})</text>`
        );
      } else if (n.isDrop) {
        segs.push(`<circle cx="${n.cx}" cy="${n.y}" r="5.5" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.5" />`);
        segs.push(
          `<text x="${n.cx}" y="${yText}" text-anchor="middle" font-size="13.5" font-weight="900" fill="#B91C1C">${escapeHtml(
            n.text
          )}</text>`
        );
      } else {
        segs.push(`<circle cx="${n.cx}" cy="${n.y}" r="4.5" fill="${color}" />`);
        segs.push(
          `<text x="${n.cx}" y="${yText}" text-anchor="middle" font-size="13" font-weight="700" fill="#1E293B">${escapeHtml(
            n.text
          )}</text>`
        );
      }
    });

    return `<svg class="pitch-svg" viewBox="0 0 ${totalW} 64" width="${totalW}" height="64" role="img" aria-label="高低音走勢">${segs.join("")}</svg>`;
  }

  function renderAccentSideCard(side, roleBadge, roleCls, helpers) {
    const formatKana = helpers && helpers.formatKana ? helpers.formatKana : (_, k) => escapeHtml(k);
    const meta = getPitchBadgeMeta(side.pitch, (side.morae || []).length);
    const speakWord = side.speak || (side.morae ? side.morae.join("") : side.word);
    const plainEx = side.ex ? stripMarkers(side.ex) : "";

    return `
      <div class="accent-side ${roleCls}">
        <div class="accent-side-head">
          <div class="accent-word-group">
            ${roleBadge ? `<span class="accent-role-pill ${roleCls}">${escapeHtml(roleBadge)}</span>` : ""}
            <span class="accent-word">${escapeHtml(side.word)}</span>
            <button class="speak-btn" type="button" title="點擊朗讀單字" data-speak="${escapeHtml(speakWord)}">🔊</button>
          </div>
          <span class="pitch-type-pill ${meta.cls}">${escapeHtml(side.pitchType || meta.label)}</span>
        </div>
        <div class="pitch-svg-wrap">
          ${drawPitchSvg(side.morae, side.pitch, side.particle, meta.color)}
        </div>
        ${side.zh ? `<div class="accent-zh zh-text" title="點擊顯示/隱藏翻譯">${escapeHtml(side.zh)}</div>` : ""}
        ${
          side.ex
            ? `
          <div class="accent-ex-box">
            <div class="venn-ex-top">
              <div class="accent-ex-jp">${formatHighlight(side.ex)}</div>
              <button class="speak-btn" type="button" title="點擊朗讀例句" data-speak="${escapeHtml(plainEx)}">🔊</button>
            </div>
            ${side.exKana ? `<div class="kana-text">${formatKana(plainEx, side.exKana)}</div>` : ""}
            ${side.exZh ? `<div class="zh-text" title="點擊顯示/隱藏翻譯">${escapeHtml(side.exZh)}</div>` : ""}
          </div>
        `
            : ""
        }
        ${side.note ? `<div class="accent-note">💡 ${escapeHtml(side.note)}</div>` : ""}
      </div>
    `;
  }

  function renderAccent(accentData, helpers) {
    if (!accentData) return "";

    const legendHtml = `
      <div class="accent-legend">
        <span><strong>紅點 ●</strong>＝重音核（該拍唸完後音高驟降 ↘）</span>
        <span><strong>(助詞)</strong>＝接助詞後的音高走向</span>
      </div>
    `;

    let bodyHtml = "";

    if (accentData.pairs && accentData.pairs.length) {
      bodyHtml += `
        <div class="accent-pairs-list">
          ${accentData.pairs
            .map(
              (p) => `
            <div class="accent-pair-row">
              ${p.concept ? `<div class="accent-pair-concept">${escapeHtml(p.concept)}</div>` : ""}
              <div class="accent-pair-grid">
                ${renderAccentSideCard(p.vi, "自動詞 · が", "role-vi", helpers)}
                ${renderAccentSideCard(p.vt, "他動詞 · を", "role-vt", helpers)}
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }

    if (accentData.items && accentData.items.length) {
      bodyHtml += `
        <div class="accent-items-grid">
          ${accentData.items
            .map((it) => renderAccentSideCard(it, it.badge || "", it.badgeCls || "role-neutral", helpers))
            .join("")}
        </div>
      `;
    }

    const tipHtml = accentData.tip
      ? `<div class="accent-tip-bar">🎯 <strong>聲調記憶訣竅：</strong>${escapeHtml(accentData.tip)}</div>`
      : "";

    return `
      <section class="visual-panel-card">
        <div class="visual-panel-title">🎵 ${escapeHtml(accentData.title)}</div>
        <p class="visual-panel-sub">${escapeHtml(accentData.subtitle || "")}</p>
        ${legendHtml}
        ${bodyHtml}
        ${tipHtml}
      </section>
    `;
  }

  /**
   * 9. 臨床參考與醫病溝通分頁（Clinical Reference & Vet Discussion Panel）
   */
  function renderClinicalPanel(c) {
    if (!c) return "";

    const ddxHtml = (c.ddx || [])
      .map((d) => `<span class="clinical-ddx-chip">${escapeHtml(d)}</span>`)
      .join("");

    const workupHtml = (c.workup || [])
      .map(
        (w) => `
        <tr>
          <td><strong>${escapeHtml(w.test)}</strong></td>
          <td>${escapeHtml(w.purpose)}</td>
        </tr>
      `
      )
      .join("");

    const treatmentHtml = (c.treatments || [])
      .map((t) => `<li><strong>${escapeHtml(t.phase)}：</strong>${escapeHtml(t.detail)}</li>`)
      .join("");

    const questionsHtml = (c.vetDiscussion || [])
      .map((q) => `<li>${escapeHtml(q)}</li>`)
      .join("");

    const contraHtml = (c.contraindications || [])
      .map((x) => `<li>${escapeHtml(x)}</li>`)
      .join("");

    const refsHtml = (c.references || []).map((r) => escapeHtml(r)).join(" ｜ ");

    return `
      <section class="visual-panel-card clinical-panel">
        <div class="clinical-header-box">
          <div class="clinical-title">🩺 ${escapeHtml(c.title || "臨床參考與醫病溝通指引")}</div>
          ${c.staging ? `<div class="clinical-staging"><strong>標準分期 / 量表：</strong>${escapeHtml(c.staging)}</div>` : ""}
          ${c.homeMetrics ? `<div class="clinical-staging" style="margin-top:4px;"><strong>建議帶給獸醫的居家量化數據：</strong>${escapeHtml(c.homeMetrics)}</div>` : ""}
        </div>

        <div class="clinical-grid">
          ${
            ddxHtml
              ? `<div class="clinical-box">
                  <div class="clinical-box-title">🔎 常見鑑別診斷（DDx）</div>
                  <div class="clinical-ddx-list">${ddxHtml}</div>
                </div>`
              : ""
          }
          ${
            treatmentHtml
              ? `<div class="clinical-box">
                  <div class="clinical-box-title">💊 常見臨床處置方向與照護取捨</div>
                  <ul class="clinical-list">${treatmentHtml}</ul>
                </div>`
              : ""
          }
        </div>

        ${
          workupHtml
            ? `<div class="clinical-box">
                <div class="clinical-box-title">🧪 常見建議檢查項目與目的（Diagnostic Workup）</div>
                <table class="clinical-workup-table">
                  <thead>
                    <tr><th style="width:32%;">檢查項目</th><th>臨床目的（為什麼要做）</th></tr>
                  </thead>
                  <tbody>${workupHtml}</tbody>
                </table>
              </div>`
            : ""
        }

        ${
          questionsHtml
            ? `<div class="clinical-box">
                <div class="clinical-box-title">💬 建議與獸醫討論的關鍵問題（Shared Decision-Making）</div>
                <ul class="clinical-list">${questionsHtml}</ul>
              </div>`
            : ""
        }

        ${
          contraHtml
            ? `<div class="clinical-contra-box">
                <div class="clinical-box-title">🚫 臨床禁忌與絕對禁止事項</div>
                <ul class="clinical-list">${contraHtml}</ul>
              </div>`
            : ""
        }

        <div class="clinical-ref-bar">
          ${refsHtml ? `<div><strong>📚 參考指引來源：</strong>${refsHtml}</div>` : ""}
          <div>⚠️ 本分頁供飼主看診溝通與臨床觀察參考，不提供居家自行用藥劑量，所有診斷與處方須由執業獸醫師評估決定。</div>
        </div>
      </section>
    `;
  }

  /**
   * 9. 穴位定位極簡 SVG 示意圖（Minimalist Acupoint Locator）
   */
  const BODY_TEMPLATES = {
    head_top: `
      <!-- 頭頂正面／俯視極簡輪廓 -->
      <ellipse cx="130" cy="78" rx="46" ry="56" class="ac-body-fill" />
      <path d="M84 68 C74 68, 72 88, 84 88" class="ac-line" />
      <path d="M176 68 C186 68, 188 88, 176 88" class="ac-line" />
      <path d="M122 23 Q130 16 138 23" class="ac-line-soft" />
      <line x1="78" y1="78" x2="182" y2="78" class="ac-guide" />
      <line x1="130" y1="16" x2="130" y2="140" class="ac-guide" />
      <text x="64" y="81" text-anchor="end" class="ac-lm">左耳尖</text>
      <text x="196" y="81" text-anchor="start" class="ac-lm">右耳尖</text>
      <text x="130" y="14" text-anchor="middle" class="ac-lm">前額中線</text>
    `,
    head_back: `
      <!-- 後腦勺與後頸極簡輪廓 -->
      <path d="M84 68 C84 26, 176 26, 176 68 C176 86, 166 96, 158 104 L162 144 L98 144 L102 104 C94 96, 84 86, 84 68 Z" class="ac-body-fill" />
      <path d="M84 66 C74 68, 74 88, 86 90" class="ac-line" />
      <path d="M176 66 C186 68, 186 88, 174 90" class="ac-line" />
      <!-- 枕骨下緣與兩條大筋 -->
      <path d="M96 92 Q130 100 164 92" class="ac-guide" />
      <path d="M118 96 L114 142 M142 96 L146 142" class="ac-line-soft" />
      <text x="130" y="138" text-anchor="middle" class="ac-lm">後頸兩大筋</text>
      <text x="72" y="81" text-anchor="end" class="ac-lm">耳垂</text>
      <text x="188" y="81" text-anchor="start" class="ac-lm">耳後乳突</text>
    `,
    face_front: `
      <!-- 正面臉部極簡輪廓 -->
      <path d="M84 56 C84 22, 176 22, 176 56 C176 106, 154 136, 130 138 C106 136, 84 106, 84 56 Z" class="ac-body-fill" />
      <!-- 眉毛 -->
      <path d="M98 60 Q110 54 122 59" class="ac-line" />
      <path d="M138 59 Q150 54 162 60" class="ac-line" />
      <!-- 眼睛 -->
      <path d="M101 71 Q111 66 120 71 Q111 75 101 71 Z" class="ac-line-soft" />
      <path d="M140 71 Q149 66 159 71 Q149 75 140 71 Z" class="ac-line-soft" />
      <!-- 鼻子與法令紋 -->
      <path d="M130 64 L130 92 M122 95 Q130 99 138 95" class="ac-line" />
      <path d="M117 94 Q112 106 114 116 M143 94 Q148 106 146 116" class="ac-guide" />
      <!-- 嘴唇 -->
      <path d="M118 114 Q130 120 142 114" class="ac-line-soft" />
    `,
    torso_front: `
      <!-- 胸腹正面極簡輪廓 -->
      <path d="M74 26 L98 18 L162 18 L186 26 L176 78 L172 142 L88 142 L84 78 Z" class="ac-body-fill" />
      <!-- 任脈正中線 -->
      <line x1="130" y1="20" x2="130" y2="140" class="ac-guide" />
      <!-- 兩乳參考線 -->
      <line x1="94" y1="48" x2="166" y2="48" class="ac-guide" />
      <circle cx="102" cy="48" r="2.6" class="ac-lm-dot" />
      <circle cx="158" cy="48" r="2.6" class="ac-lm-dot" />
      <!-- 胸骨下端(劍突) -->
      <path d="M114 60 L130 66 L146 60" class="ac-line-soft" />
      <!-- 肚臍 -->
      <circle cx="130" cy="100" r="4" class="ac-line" fill="none" />
      <text x="190" y="51" text-anchor="start" class="ac-lm">兩乳連線</text>
      <text x="190" y="103" text-anchor="start" class="ac-lm">肚臍(神闕)</text>
    `,
    hand_back: `
      <!-- 手背與五指極簡輪廓 -->
      <path d="M98 142 L94 94 L68 78 C62 74, 66 64, 74 68 L98 80 L102 32 C102 24, 112 24, 112 32 L114 70 L122 24 C122 16, 132 16, 132 24 L132 70 L142 28 C142 20, 152 20, 152 28 L148 74 L160 44 C162 36, 171 39, 169 47 L158 98 L152 142 Z" class="ac-body-fill" />
      <!-- 第一、二、三掌骨參考線 -->
      <line x1="78" y1="76" x2="106" y2="122" class="ac-guide" />
      <line x1="108" y1="68" x2="114" y2="124" class="ac-guide" />
      <line x1="127" y1="68" x2="128" y2="124" class="ac-guide" />
      <text x="64" y="60" text-anchor="end" class="ac-lm">大拇指</text>
      <text x="106" y="18" text-anchor="middle" class="ac-lm">食指</text>
      <text x="130" y="13" text-anchor="middle" class="ac-lm">中指</text>
    `,
    forearm_inner: `
      <!-- 前臂掌側與手掌極簡輪廓 -->
      <path d="M104 146 L100 84 L86 58 C82 50, 90 45, 95 52 L106 66 L108 26 C108 18, 117 18, 117 26 L119 56 L124 20 C124 12, 134 12, 134 20 L135 56 L142 24 C142 16, 151 16, 151 24 L149 60 L158 36 C160 28, 168 31, 166 39 L158 84 L152 146 Z" class="ac-body-fill" />
      <!-- 腕橫紋與兩條肌腱 -->
      <path d="M100 84 Q129 88 158 84" class="ac-line" />
      <line x1="124" y1="86" x2="124" y2="142" class="ac-guide" />
      <line x1="134" y1="86" x2="134" y2="142" class="ac-guide" />
      <text x="92" y="88" text-anchor="end" class="ac-lm">腕橫紋</text>
      <text x="166" y="42" text-anchor="start" class="ac-lm">小指側</text>
      <text x="80" y="54" text-anchor="end" class="ac-lm">拇指側</text>
    `,
    arm_outer: `
      <!-- 屈肘與前臂外側極簡輪廓 -->
      <path d="M52 38 L86 38 L94 90 L184 90 L196 82 C202 80, 206 88, 198 94 L184 116 L76 116 C62 116, 52 106, 52 92 Z" class="ac-body-fill" />
      <!-- 肘橫紋與腕橫紋 -->
      <path d="M94 90 L70 108" class="ac-guide" />
      <line x1="168" y1="90" x2="168" y2="116" class="ac-guide" />
      <text x="68" y="30" text-anchor="middle" class="ac-lm">上臂</text>
      <text x="106" y="82" text-anchor="middle" class="ac-lm">肘彎橫紋</text>
      <text x="172" y="82" text-anchor="middle" class="ac-lm">腕橫紋</text>
    `,
    leg_outer: `
      <!-- 小腿前外側與膝蓋極簡輪廓 -->
      <path d="M96 16 L154 16 L158 46 C164 56, 162 70, 154 84 L148 128 L168 142 L110 144 L112 126 L102 68 C94 54, 94 34, 96 16 Z" class="ac-body-fill" />
      <!-- 膝蓋骨與脛骨前緣 -->
      <ellipse cx="146" cy="40" rx="10" ry="12" class="ac-line-soft" />
      <line x1="142" y1="54" x2="136" y2="128" class="ac-guide" />
      <circle cx="136" cy="128" r="4.5" class="ac-line-soft" />
      <text x="166" y="44" text-anchor="start" class="ac-lm">外膝眼</text>
      <text x="156" y="132" text-anchor="start" class="ac-lm">外踝尖</text>
      <text x="90" y="92" text-anchor="end" class="ac-lm">小腿外側</text>
    `,
    leg_inner: `
      <!-- 膝蓋至內踝小腿內側極簡輪廓 -->
      <path d="M98 14 L156 14 L152 48 L156 76 L146 128 L162 144 L106 144 L108 124 L102 68 L98 14 Z" class="ac-body-fill" />
      <!-- 膝蓋內側與脛骨內側緣 -->
      <path d="M104 42 Q128 48 152 42" class="ac-line-soft" />
      <line x1="126" y1="48" x2="126" y2="126" class="ac-guide" />
      <circle cx="128" cy="126" r="5" class="ac-line" fill="none" />
      <text x="162" y="45" text-anchor="start" class="ac-lm">膝關節</text>
      <text x="160" y="130" text-anchor="start" class="ac-lm">內踝尖</text>
      <text x="92" y="90" text-anchor="end" class="ac-lm">脛骨後緣</text>
    `,
    foot_top: `
      <!-- 足背與五趾極簡輪廓 -->
      <path d="M100 144 L96 74 C94 42, 102 22, 112 22 C121 22, 123 42, 121 58 C124 30, 134 26, 137 40 L138 60 C142 36, 151 36, 151 54 L150 66 C155 46, 163 48, 162 64 L160 76 C166 60, 173 64, 170 80 L162 118 L152 144 Z" class="ac-body-fill" />
      <!-- 第一、二跖骨交會 -->
      <line x1="112" y1="54" x2="122" y2="112" class="ac-guide" />
      <line x1="131" y1="56" x2="127" y2="112" class="ac-guide" />
      <text x="92" y="34" text-anchor="end" class="ac-lm">大腳趾</text>
      <text x="148" y="28" text-anchor="start" class="ac-lm">二腳趾</text>
    `,
    foot_sole: `
      <!-- 足底極簡輪廓 -->
      <path d="M106 132 C100 112, 104 92, 98 68 C94 46, 104 22, 124 22 C146 22, 162 40, 158 66 C154 88, 152 108, 148 130 C144 144, 112 146, 106 132 Z" class="ac-body-fill" />
      <!-- 足底人字紋與前1/3線 -->
      <path d="M108 52 Q128 64 148 54" class="ac-line-soft" />
      <path d="M128 60 L124 88 M128 60 L136 86" class="ac-guide" />
      <line x1="88" y1="60" x2="170" y2="60" class="ac-guide" />
      <text x="174" y="63" text-anchor="start" class="ac-lm">前 1/3 凹窩</text>
      <text x="128" y="16" text-anchor="middle" class="ac-lm">捲趾足底</text>
    `,
    shoulder_back: `
      <!-- 後頸與雙肩背面極簡輪廓 -->
      <path d="M108 24 L152 24 L154 58 L206 74 C216 78, 220 92, 218 112 L212 142 L48 142 L42 112 C40 92, 44 78, 54 74 L106 58 Z" class="ac-body-fill" />
      <!-- 脊椎中線與大椎、肩峰參考點 -->
      <line x1="130" y1="24" x2="130" y2="140" class="ac-guide" />
      <circle cx="130" cy="64" r="3.2" class="ac-lm-dot" />
      <circle cx="56" cy="80" r="3" class="ac-lm-dot" />
      <circle cx="204" cy="80" r="3" class="ac-lm-dot" />
      <line x1="56" y1="80" x2="204" y2="80" class="ac-guide" />
      <text x="130" y="54" text-anchor="middle" class="ac-lm">大椎</text>
      <text x="44" y="72" text-anchor="end" class="ac-lm">左肩峰</text>
      <text x="216" y="72" text-anchor="start" class="ac-lm">右肩峰</text>
    `,
    ear_pinna: `
      <!-- 外耳廓與三角窩極簡輪廓 -->
      <path d="M104 34 C122 14, 166 18, 174 52 C180 78, 164 114, 146 134 C132 146, 110 144, 106 126 C104 114, 112 106, 108 92 C102 74, 92 50, 104 34 Z" class="ac-body-fill" />
      <!-- 內耳輪與三角窩 -->
      <path d="M114 44 C128 28, 158 32, 162 56 C164 76, 152 102, 138 118" class="ac-line-soft" />
      <!-- 對耳輪上下腳分叉形成三角窩 -->
      <path d="M124 88 C134 78, 144 68, 146 56 M146 56 L124 44 M146 56 L118 62" class="ac-line" />
      <polygon points="122,46 144,56 120,62" fill="rgba(30,86,94,0.12)" stroke="#7D7264" stroke-width="1" stroke-dasharray="2 2" />
      <text x="182" y="56" text-anchor="start" class="ac-lm">耳輪</text>
      <text x="90" y="56" text-anchor="end" class="ac-lm">三角窩</text>
      <text x="154" y="138" text-anchor="start" class="ac-lm">耳垂</text>
    `
  };

  function renderAcupointMap(mapData) {
    if (!mapData || !BODY_TEMPLATES[mapData.template]) return "";

    const points = Array.isArray(mapData.points) ? mapData.points : [];
    const pointsSvg = points
      .map((pt) => {
        const lx = pt.labelX ?? pt.x + 22;
        const ly = pt.labelY ?? pt.y - 10;
        const anchor = pt.anchor || (lx >= pt.x ? "start" : "end");
        return `
          <circle cx="${pt.x}" cy="${pt.y}" r="11" class="ac-pulse" />
          <circle cx="${pt.x}" cy="${pt.y}" r="5.2" class="ac-dot" />
          <circle cx="${pt.x}" cy="${pt.y}" r="2" fill="#FFFDF9" />
          ${
            pt.label
              ? `<line x1="${pt.x}" y1="${pt.y}" x2="${lx}" y2="${ly}" class="ac-callout-line" />
                 <text x="${anchor === "start" ? lx + 3 : anchor === "end" ? lx - 3 : lx}" y="${ly + 3.5}" text-anchor="${anchor}" class="ac-point-label">${escapeHtml(
                   pt.label
                 )}</text>`
              : ""
          }
        `;
      })
      .join("");

    const measureSvg = mapData.measure
      ? `
        <line x1="${mapData.measure.x1}" y1="${mapData.measure.y1}" x2="${mapData.measure.x2}" y2="${mapData.measure.y2}" class="ac-measure-line" />
        <text x="${mapData.measure.tx}" y="${mapData.measure.ty}" text-anchor="${mapData.measure.anchor || "start"}" class="ac-measure-text">${escapeHtml(
          mapData.measure.text
        )}</text>
      `
      : "";

    const warningHtml = mapData.caution
      ? `<div class="ac-caution-pill">⚠️ ${escapeHtml(mapData.caution)}</div>`
      : "";

    return `
      <section class="acupoint-locator-box" aria-label="穴位定位極簡 SVG 示意圖">
        <div class="ac-svg-col">
          <svg viewBox="0 0 260 156" role="img" aria-label="${escapeHtml(mapData.title || "穴位定位圖")}">
            ${BODY_TEMPLATES[mapData.template]}
            ${measureSvg}
            ${pointsSvg}
          </svg>
        </div>
        <div class="ac-info-col">
          <div class="ac-info-head">
            <span class="ac-info-badge">📍 極簡取穴定位圖</span>
            <span class="ac-meridian-pill">${escapeHtml(mapData.meridian || "")}</span>
          </div>
          <div class="ac-info-rows">
            <div class="ac-info-row"><strong>🦴 基準定位：</strong><span>${escapeHtml(mapData.landmark || "")}</span></div>
            <div class="ac-info-row"><strong>📏 同身寸尺：</strong><span>${escapeHtml(mapData.cun || "")}</span></div>
            <div class="ac-info-row"><strong>👆 施力要訣：</strong><span>${escapeHtml(mapData.technique || "")}</span></div>
          </div>
          ${warningHtml}
        </div>
      </section>
    `;
  }

  /**
   * 8. 極簡肌群解剖與發力軌跡 SVG 示意圖（Fitness Muscle Anatomy Locator）
   */
  const MUSCLE_BODY_TEMPLATES = {
    front: `
      <g class="ac-silhouette">
        <circle cx="130" cy="20" r="11" />
        <path d="M123 31 L123 38 L102 44 C95 46 92 52 90 60 L82 95 C80 100 86 103 89 98 L98 68 L103 68 L105 98 L100 146 C100 151 112 151 113 146 L124 106 L136 106 L147 146 C148 151 160 151 160 146 L155 98 L157 68 L162 68 L171 98 C174 103 180 100 178 95 L170 60 C168 52 165 46 158 44 L137 38 L137 31 Z" />
        <line x1="130" y1="42" x2="130" y2="98" class="ac-guide" />
        <line x1="104" y1="68" x2="156" y2="68" class="ac-guide" />
        <line x1="106" y1="96" x2="154" y2="96" class="ac-guide" />
      </g>
      <text x="16" y="18" class="ac-sub-lbl">正面視角 FRONT</text>
    `,
    back: `
      <g class="ac-silhouette">
        <circle cx="130" cy="20" r="11" />
        <path d="M123 31 L123 38 L102 44 C95 46 92 52 90 60 L82 95 C80 100 86 103 89 98 L98 68 L103 68 L105 98 L100 146 C100 151 112 151 113 146 L124 106 L136 106 L147 146 C148 151 160 151 160 146 L155 98 L157 68 L162 68 L171 98 C174 103 180 100 178 95 L170 60 C168 52 165 46 158 44 L137 38 L137 31 Z" />
        <line x1="130" y1="36" x2="130" y2="104" class="ac-guide" />
        <path d="M110 47 L122 58 L113 69 Z M150 47 L138 58 L147 69 Z" class="ac-guide" fill="none" />
      </g>
      <text x="16" y="18" class="ac-sub-lbl">背面視角 BACK</text>
    `
  };

  function renderMuscleMap(mapData) {
    if (!mapData) return "";

    let visualColHtml = "";
    if (mapData.image) {
      visualColHtml = `
        <div class="ac-svg-col muscle-img-col">
          <img class="muscle-anatomy-img" src="${escapeHtml(mapData.image)}" alt="${escapeHtml(mapData.title || "肌群解剖示意圖")}" loading="lazy" />
        </div>
      `;
    } else if (MUSCLE_BODY_TEMPLATES[mapData.view]) {
      const zonesSvg = (mapData.zones || [])
        .map((z) => {
          const fill = z.secondary ? "rgba(29, 78, 216, 0.36)" : "rgba(234, 88, 12, 0.62)";
          const stroke = z.secondary ? "#1D4ED8" : "#C2410C";
          return z.shape === "rect"
            ? `<rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="${z.rx || 5}" fill="${fill}" stroke="${stroke}" stroke-width="1.6" />`
            : `<ellipse cx="${z.cx}" cy="${z.cy}" rx="${z.rx}" ry="${z.ry}" transform="rotate(${z.rot || 0} ${z.cx} ${z.cy})" fill="${fill}" stroke="${stroke}" stroke-width="1.6" />`;
        })
        .join("");

      const labelsSvg = (mapData.labels || [])
        .map(
          (lb) => `
            <line x1="${lb.x1}" y1="${lb.y1}" x2="${lb.x2}" y2="${lb.y2}" class="ac-leader" />
            <circle cx="${lb.x1}" cy="${lb.y1}" r="3" fill="#EA580C" />
            <text x="${lb.tx}" y="${lb.ty}" text-anchor="${lb.anchor || "start"}" class="ac-pt-label">${escapeHtml(lb.text)}</text>
          `
        )
        .join("");

      visualColHtml = `
        <div class="ac-svg-col">
          <svg viewBox="0 0 260 156" role="img" aria-label="${escapeHtml(mapData.title || "肌群位置示意圖")}">
            ${MUSCLE_BODY_TEMPLATES[mapData.view]}
            ${zonesSvg}
            ${labelsSvg}
          </svg>
        </div>
      `;
    } else {
      return "";
    }

    const warningHtml = mapData.caution
      ? `<div class="ac-caution-pill">⚠️ ${escapeHtml(mapData.caution)}</div>`
      : "";

    return `
      <section class="acupoint-locator-box" aria-label="目標肌群解剖高亮示意圖">
        ${visualColHtml}
        <div class="ac-info-col">
          <div class="ac-info-head">
            <span class="ac-info-badge">🎯 目標肌群定位</span>
            <span class="ac-meridian-pill">${escapeHtml(mapData.region || "")}</span>
          </div>
          <div class="ac-info-rows">
            <div class="ac-info-row"><strong>🦴 肌束分區：</strong><span>${escapeHtml(mapData.anatomy || "")}</span></div>
            <div class="ac-info-row"><strong>📐 關節力線：</strong><span>${escapeHtml(mapData.jointAction || "")}</span></div>
            <div class="ac-info-row"><strong>💡 啟動口令：</strong><span>${escapeHtml(mapData.cue || "")}</span></div>
          </div>
          ${warningHtml}
        </div>
      </section>
    `;
  }

  function renderTheologyPanel(data) {
    if (!data) return "";
    const renderVerse = (ref) =>
      window.BibleVerseLinks ? window.BibleVerseLinks.renderBadge(ref) : escapeHtml(ref);

    const keyVersesHtml =
      data.keyVerses && data.keyVerses.length
        ? `
        <div class="bible-subcard">
          <div class="bible-subcard-title">📖 精選核心鑰節（點擊座標可外連讀整章）</div>
          <div class="key-verse-list">
            ${data.keyVerses
              .map(
                (v) => `
              <div class="key-verse-item">
                <div class="key-verse-meta">
                  <span style="display:inline-flex;flex-wrap:wrap;gap:6px;align-items:center;">${renderVerse(v.ref)}${window.BibleVerseLinks && window.BibleVerseLinks.renderStudyBadge ? window.BibleVerseLinks.renderStudyBadge(v.ref) : ""}</span>
                  ${v.version ? `<span class="key-verse-version">${escapeHtml(v.version)}</span>` : ""}
                </div>
                <div class="key-verse-text">${formatHighlight(v.text)}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
        : "";

    const termsHtml =
      data.originalTerms && data.originalTerms.length
        ? `
        <div class="bible-subcard">
          <div class="bible-subcard-title">🔤 原文關鍵字（希伯來文 / 希臘文）</div>
          <div class="original-terms-grid">
            ${data.originalTerms
              .map(
                (t) => `
              <div class="original-term-chip">
                <div class="original-term-word">${escapeHtml(t.word)}</div>
                <div class="original-term-meaning">${formatHighlight(t.meaning)}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
        : "";

    const pointsHtml =
      data.theologyPoints && data.theologyPoints.length
        ? `
        <div class="bible-subcard">
          <div class="bible-subcard-title">✝️ 核心神學解析與救贖脈絡</div>
          <div class="theology-points-list">
            ${data.theologyPoints
              .map(
                (p) => `
              <div class="theology-point-item">
                <strong>${escapeHtml(p.title)}</strong>
                <p>${formatHighlight(p.desc)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
        : "";

    const perspectivesHtml =
      data.perspectives && data.perspectives.length
        ? `
        <div class="bible-subcard">
          <div class="bible-subcard-title">⚖️ 不同傳統與宗派視角對照</div>
          <div class="perspectives-grid">
            ${data.perspectives
              .map(
                (ps) => `
              <div class="perspective-card">
                <span class="perspective-badge">${escapeHtml(ps.tradition)}</span>
                <div class="perspective-view">${formatHighlight(ps.view)}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
        : "";

    return `
      <section class="visual-panel-card">
        <div class="visual-panel-title">✝️ 經文鑰節與神學解析</div>
        <p class="visual-panel-sub">區分文本原意、救贖歷史神學主軸，並客觀並列不同傳統的詮釋觀點。</p>
        <div class="bible-overlay-grid">
          ${keyVersesHtml}
          ${termsHtml}
          ${pointsHtml}
          ${perspectivesHtml}
        </div>
      </section>
    `;
  }

  function renderReligionPanel(data) {
    if (!data) return "";

    const relBadges =
      data.religions && data.religions.length
        ? `<div class="related-rel-chips">${data.religions
            .map((r) => `<span class="related-rel-chip">🏛️ ${escapeHtml(r)}</span>`)
            .join("")}${(data.relatedCards || [])
            .map((id) => `<a class="related-rel-chip" href="themes.html#REL/${escapeHtml(id)}">→ 詳見宗教圖卡 ${escapeHtml(id)}</a>`)
            .join("")}</div>`
        : "";

    const contextHtml = data.context
      ? `
        <div class="bible-subcard">
          <div class="bible-subcard-title">🌍 同期鄰近宗教與文化歷史原貌</div>
          <p class="religion-context-text">${formatHighlight(data.context)}</p>
          ${relBadges}
        </div>
      `
      : "";

    const polemicHtml =
      data.polemicComparison && data.polemicComparison.length
        ? `
        <div class="bible-subcard">
          <div class="bible-subcard-title">⚔️ 跨宗教對照與聖經神學論戰（Polemic）</div>
          <div class="polemic-table-wrap">
            <table class="polemic-table">
              <thead>
                <tr>
                  <th>對照維度 / 事件</th>
                  <th>同期鄰近宗教與文化觀念</th>
                  <th>聖經敘事與神學回應</th>
                </tr>
              </thead>
              <tbody>
                ${data.polemicComparison
                  .map(
                    (row) => `
                  <tr>
                    <td>${escapeHtml(row.aspect)}</td>
                    <td>${formatHighlight(row.otherReligion)}</td>
                    <td>${formatHighlight(row.bibleResponse)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `
        : "";

    const archHtml =
      data.archaeology && data.archaeology.length
        ? `
        <div class="bible-subcard">
          <div class="bible-subcard-title">🏺 考古文獻與世俗史佐證</div>
          <ul class="archaeology-list">
            ${data.archaeology.map((item) => `<li>${formatHighlight(item)}</li>`).join("")}
          </ul>
        </div>
      `
        : "";

    return `
      <section class="visual-panel-card">
        <div class="visual-panel-title">🏛️ 跨宗教與古代歷史背景</div>
        <p class="visual-panel-sub">先還原同期古代宗教與帝國自身的歷史邏輯，再對照聖經如何回應與翻轉核心神觀。</p>
        <div class="bible-overlay-grid">
          ${contextHtml}
          ${polemicHtml}
          ${archHtml}
        </div>
      </section>
    `;
  }

  function renderBibleMap(data) {
    if (!data) return "";
    const arrowId = nextUid("mapArrow");

    const regionsSvg = (data.regions || [])
      .map(
        (r) => `
        <g>
          <ellipse cx="${r.cx}" cy="${r.cy}" rx="${r.rx}" ry="${r.ry}" fill="${escapeHtml(r.color)}" fill-opacity="0.14" stroke="${escapeHtml(r.color)}" stroke-width="1.4" stroke-dasharray="4 3" />
          <text x="${r.cx}" y="${r.cy + 4}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${escapeHtml(r.color)}">${escapeHtml(r.label)}</text>
        </g>
      `
      )
      .join("");

    const waterSvg = (data.waters || [])
      .map((w) => {
        if (w.kind === "path") {
          return `<path d="${escapeHtml(w.d)}" fill="${escapeHtml(w.fill || "none")}" stroke="#60A5FA" stroke-width="${w.strokeW || 2.2}" stroke-linecap="round" opacity="0.7" />`;
        }
        return `<rect x="${w.x}" y="${w.y}" width="${w.w}" height="${w.h}" rx="${w.rx || 10}" fill="#DBEAFE" opacity="0.55" />`;
      })
      .join("");

    const waterLabelsSvg = (data.waterLabels || [])
      .map(
        (wl) =>
          `<text x="${wl.x}" y="${wl.y}" text-anchor="middle" font-size="10.5" font-weight="700" font-style="italic" fill="#2563EB" opacity="0.85">${escapeHtml(wl.text)}</text>`
      )
      .join("");

    const routesSvg = (data.routes || [])
      .map(
        (rt) => `
        <path d="${escapeHtml(rt.d)}" fill="none" stroke="${escapeHtml(rt.color || "#B45309")}" stroke-width="${rt.width || 2.8}" stroke-linecap="round" ${
          rt.dashed ? 'stroke-dasharray="6 4"' : ""
        } marker-end="url(#${arrowId})" />
        ${
          rt.label
            ? `<text x="${rt.lx}" y="${rt.ly}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${escapeHtml(rt.color || "#B45309")}">${escapeHtml(rt.label)}</text>`
            : ""
        }
      `
      )
      .join("");

    const pointsSvg = (data.points || [])
      .map(
        (pt, idx) => `
        <g>
          <circle cx="${pt.x}" cy="${pt.y}" r="${pt.major ? 10 : 8}" fill="${escapeHtml(pt.color || "#7C4A2D")}" stroke="#FFFFFF" stroke-width="2" />
          <text x="${pt.x}" y="${pt.y + 3.8}" text-anchor="middle" font-size="9.5" font-weight="900" fill="#FFFFFF">${escapeHtml(pt.num != null ? pt.num : idx + 1)}</text>
          <text x="${pt.x + (pt.dx || 0)}" y="${pt.y + (pt.dy || -14)}" text-anchor="${pt.anchor || "middle"}" font-size="11.5" font-weight="800" fill="#1E293B" class="bmap-pt-label">${escapeHtml(pt.label)}</text>
        </g>
      `
      )
      .join("");

    const stopsHtml = (data.stops || [])
      .map(
        (s, idx) => `
        <div class="bmap-stop-card">
          <span class="bmap-stop-num" style="background:${escapeHtml(s.color || "#7C4A2D")}">${escapeHtml(s.num != null ? s.num : idx + 1)}</span>
          <div class="bmap-stop-body">
            <div class="bmap-stop-title">${escapeHtml(s.title)}</div>
            <div class="bmap-stop-desc">${formatHighlight(s.desc)}</div>
          </div>
        </div>
      `
      )
      .join("");

    return `
      <section class="visual-panel-card">
        <div class="visual-panel-title">🗺️ ${escapeHtml(data.title)}</div>
        <p class="visual-panel-sub">${escapeHtml(data.subtitle || "")}</p>
        <div class="bmap-svg-wrap">
          <svg viewBox="0 0 640 310" role="img" aria-label="${escapeHtml(data.title)}">
            <defs>
              <marker id="${arrowId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#7C4A2D" />
              </marker>
            </defs>
            <rect x="0" y="0" width="640" height="310" rx="14" class="bmap-land-bg" />
            ${waterSvg}
            ${waterLabelsSvg}
            ${regionsSvg}
            ${routesSvg}
            ${pointsSvg}
          </svg>
        </div>
        ${stopsHtml ? `<div class="bmap-stops-grid">${stopsHtml}</div>` : ""}
        ${data.note ? `<div class="matrix-note-bar">💡 <strong>地理神學重點：</strong>${escapeHtml(data.note)}</div>` : ""}
      </section>
    `;
  }

  function renderFamilyTree(data) {
    if (!data) return "";

    const tiersHtml = (data.tiers || [])
      .map(
        (tier) => `
        <div class="ftree-tier">
          <div class="ftree-tier-head">
            <span class="ftree-tier-badge" style="background:${escapeHtml(tier.color || "#7C4A2D")}">${escapeHtml(tier.badge)}</span>
            <span class="ftree-tier-title">${escapeHtml(tier.title)}</span>
          </div>
          <div class="ftree-nodes-grid">
            ${(tier.nodes || [])
              .map(
                (n) => `
              <div class="ftree-node ${n.highlight ? "is-highlight" : ""}">
                <div class="ftree-node-top">
                  <span class="ftree-node-name">${escapeHtml(n.name)}</span>
                  ${n.tag ? `<span class="ftree-node-tag">${escapeHtml(n.tag)}</span>` : ""}
                </div>
                ${n.era ? `<div class="ftree-node-era">${escapeHtml(n.era)}</div>` : ""}
                <div class="ftree-node-desc">${formatHighlight(n.desc)}</div>
                ${n.verse && window.BibleVerseLinks ? `<div class="ftree-node-verse">${window.BibleVerseLinks.renderBadge(n.verse)}</div>` : ""}
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
      )
      .join('<div class="ftree-connector" aria-hidden="true">▼</div>');

    return `
      <section class="visual-panel-card">
        <div class="visual-panel-title">🌳 ${escapeHtml(data.title)}</div>
        <p class="visual-panel-sub">${escapeHtml(data.subtitle || "")}</p>
        <div class="ftree-wrap">${tiersHtml}</div>
        ${data.tip ? `<div class="matrix-note-bar">💡 <strong>防臉盲口訣：</strong>${escapeHtml(data.tip)}</div>` : ""}
      </section>
    `;
  }

  function renderLorePanel(data) {
    if (!data) return "";

    const sourcesHtml =
      data.primarySources && data.primarySources.length
        ? `
        <div class="bible-subcard">
          <div class="bible-subcard-title">📜 經典原典出處</div>
          <div class="key-verse-list">
            ${data.primarySources
              .map(
                (s) => `
              <div class="key-verse-item">
                <div class="key-verse-meta">
                  <span class="perspective-badge">${escapeHtml(s.work)}</span>
                  ${s.era ? `<span class="key-verse-version">${escapeHtml(s.era)}</span>` : ""}
                </div>
                <div class="key-verse-text">${formatHighlight(s.note)}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
        : "";

    const termsHtml =
      data.keyTerms && data.keyTerms.length
        ? `
        <div class="bible-subcard">
          <div class="bible-subcard-title">🔤 原文關鍵字與詞源典故</div>
          <div class="original-terms-grid">
            ${data.keyTerms
              .map(
                (t) => `
              <div class="original-term-chip">
                <div class="original-term-word">${escapeHtml(t.word)}</div>
                <div class="original-term-meaning">${formatHighlight(t.meaning)}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
        : "";

    const popHtml =
      data.popCulture && data.popCulture.length
        ? `
        <div class="bible-subcard">
          <div class="bible-subcard-title">🎬 現代流行文化改編 vs 原典差異</div>
          <div class="perspectives-grid">
            ${data.popCulture
              .map(
                (pc) => `
              <div class="perspective-card">
                <span class="perspective-badge">${escapeHtml(pc.title)}</span>
                <div class="perspective-view">${formatHighlight(pc.diff)}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
        : "";

    const crossHtml =
      data.crossMythNote
        ? `
        <div class="bible-subcard">
          <div class="bible-subcard-title">🌍 跨文明神話連結</div>
          <p class="religion-context-text">${formatHighlight(data.crossMythNote)}</p>
        </div>
      `
        : "";

    return `
      <section class="visual-panel-card">
        <div class="visual-panel-title">📜 原典文獻、詞源與流行文化對照</div>
        <p class="visual-panel-sub">分清古典原典記載、語言詞源與現代電影／遊戲改編，建立立體的神話素養。</p>
        <div class="bible-overlay-grid">
          ${sourcesHtml}
          ${termsHtml}
          ${popHtml}
          ${crossHtml}
        </div>
      </section>
    `;
  }

  function renderMythGraph(data) {
    if (!data || !data.nodes) return "";
    const W = 880;
    const H = data.height || 510;
    const arrowChildId = nextUid("mg_child");
    const arrowConflictId = nextUid("mg_conf");

    const nodeMap = {};
    data.nodes.forEach((n) => {
      nodeMap[n.id] = n;
    });

    const tiersSvg = (data.tiers || [])
      .map(
        (t, idx) => `
        <g>
          <rect x="8" y="${t.y}" width="${W - 16}" height="${t.h}" rx="12" class="mgraph-tier-bg ${idx % 2 === 1 ? "alt" : ""}" />
          <text x="20" y="${t.y + 20}" font-size="11" font-weight="900" class="mgraph-tier-lbl">${escapeHtml(t.label)}</text>
        </g>
      `
      )
      .join("");

    const edgesSvg = (data.edges || [])
      .map((e) => {
        const a = nodeMap[e.from];
        const b = nodeMap[e.to];
        if (!a || !b) return "";

        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 1;
        const ux = dx / dist;
        const uy = dy / dist;

        const padA = Math.min(Math.abs((a.w / 2) / (ux || 0.001)), Math.abs((a.h / 2) / (uy || 0.001))) + 2;
        const padB = Math.min(Math.abs((b.w / 2) / (ux || 0.001)), Math.abs((b.h / 2) / (uy || 0.001))) + 5;

        const x1 = a.x + ux * padA;
        const y1 = a.y + uy * padA;
        const x2 = b.x - ux * padB;
        const y2 = b.y - uy * padB;

        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const curveOffset = e.kind === "conflict" ? -24 : 0;
        const cx = mx - uy * curveOffset;
        const cy = my + ux * curveOffset;

        let stroke = "#2563EB";
        let dash = "";
        let marker = `marker-end="url(#${arrowChildId})"`;
        if (e.kind === "spouse") {
          stroke = "#059669";
          dash = 'stroke-dasharray="5 4"';
          marker = "";
        } else if (e.kind === "conflict") {
          stroke = "#DC2626";
          dash = 'stroke-dasharray="6 3"';
          marker = `marker-end="url(#${arrowConflictId})"`;
        }

        const pathD =
          curveOffset !== 0
            ? `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`
            : `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;

        const lblX = curveOffset !== 0 ? (x1 + 2 * cx + x2) / 4 : mx;
        const lblY = (curveOffset !== 0 ? (y1 + 2 * cy + y2) / 4 : my) - 4;
        const labelSvg = e.label
          ? `<g>
               <rect x="${(lblX - e.label.length * 5.2 - 5).toFixed(1)}" y="${(lblY - 10).toFixed(1)}" width="${(e.label.length * 10.4 + 10).toFixed(1)}" height="15" rx="4" class="mgraph-edge-pill" />
               <text x="${lblX.toFixed(1)}" y="${(lblY + 1).toFixed(1)}" text-anchor="middle" font-size="9.8" font-weight="800" fill="${stroke}">${escapeHtml(e.label)}</text>
             </g>`
          : "";

        return `
          <g>
            <path d="${pathD}" fill="none" stroke="${stroke}" stroke-width="${e.kind === "conflict" ? 2.1 : 1.9}" ${dash} ${marker} opacity="0.88" />
            ${labelSvg}
          </g>
        `;
      })
      .join("");

    const nodesSvg = data.nodes
      .map((n) => {
        const rx = (n.x - n.w / 2).toFixed(1);
        const ry = (n.y - n.h / 2).toFixed(1);
        const hasSub = Boolean(n.sub);
        return `
          <g class="mgraph-node">
            <rect x="${rx}" y="${ry}" width="${n.w}" height="${n.h}" rx="10" fill="${escapeHtml(n.fill || "#FFFFFF")}" stroke="${escapeHtml(n.stroke || "#64748B")}" stroke-width="${n.bold ? 2.4 : 1.6}" />
            <text x="${n.x}" y="${hasSub ? n.y - 4 : n.y + 4}" text-anchor="middle" font-size="${n.bold ? 12.2 : 11.6}" font-weight="900" fill="#0F172A">${escapeHtml(n.name)}</text>
            ${hasSub ? `<text x="${n.x}" y="${n.y + 13}" text-anchor="middle" font-size="9.8" font-weight="600" fill="#475569">${escapeHtml(n.sub)}</text>` : ""}
          </g>
        `;
      })
      .join("");

    return `
      <section class="visual-panel-card mgraph-card">
        <div class="visual-panel-title">${escapeHtml(data.icon || "🌳")} ${escapeHtml(data.title)}</div>
        <p class="visual-panel-sub">${escapeHtml(data.subtitle || "")}</p>
        <div class="mgraph-legend">
          <span class="mgraph-leg-item"><span class="mgraph-leg-line child"></span> 血緣／生出（父子母女）</span>
          <span class="mgraph-leg-item"><span class="mgraph-leg-line spouse"></span> 配偶／結拜／師徒盟友</span>
          <span class="mgraph-leg-item"><span class="mgraph-leg-line conflict"></span> 宿敵／弒父／篡位對決</span>
        </div>
        <div class="mgraph-svg-wrap">
          <svg viewBox="0 0 ${W} ${H}" class="mgraph-svg" role="img" aria-label="${escapeHtml(data.title)}">
            <defs>
              <marker id="${arrowChildId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB" />
              </marker>
              <marker id="${arrowConflictId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626" />
              </marker>
            </defs>
            ${tiersSvg}
            ${edgesSvg}
            ${nodesSvg}
          </svg>
        </div>
        ${data.tip ? `<div class="matrix-note-bar">💡 <strong>防臉盲速記口訣：</strong>${escapeHtml(data.tip)}</div>` : ""}
      </section>
    `;
  }

  function renderTabPanel(tab, helpers) {
    if (!tab) return "";
    if (tab.type === "matrix") return renderMatrix(tab.data, helpers);
    if (tab.type === "timeline") return renderTimeline(tab.data, helpers);
    if (tab.type === "scale") return renderScale(tab.data, helpers);
    if (tab.type === "venn") return renderVenn(tab.data, helpers);
    if (tab.type === "arrows") return renderArrows(tab.data, helpers);
    if (tab.type === "accent") return renderAccent(tab.data, helpers);
    if (tab.type === "clinical") return renderClinicalPanel(tab.data);
    if (tab.type === "theology") return renderTheologyPanel(tab.data);
    if (tab.type === "religion") return renderReligionPanel(tab.data);
    if (tab.type === "lore") return renderLorePanel(tab.data);
    if (tab.type === "mythgraph") return renderMythGraph(tab.data);
    if (tab.type === "biblemap") return renderBibleMap(tab.data);
    if (tab.type === "familytree") return renderFamilyTree(tab.data);
    return "";
  }

  window.VisualComponents = {
    renderSlotBar,
    renderCollocations,
    renderMatrix,
    renderTimeline,
    renderScale,
    renderVenn,
    renderArrows,
    renderAccent,
    renderClinicalPanel,
    renderTheologyPanel,
    renderReligionPanel,
    renderLorePanel,
    renderMythGraph,
    renderBibleMap,
    renderFamilyTree,
    renderAcupointMap,
    renderMuscleMap,
    renderTabPanel
  };
})();
