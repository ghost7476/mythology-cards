// Overlay Layer 1: Inline SVG Visual Components (slots, matrix, timeline, scale, venn, arrows)
window.MYTH_VISUALS = {
  "GRK-01": {
    slots: {
      label: "希臘神代三代神王「弒父奪權」結構鏈",
      hint: "每一代神王都試圖用暴力防堵子女，反而親手加速預言應驗",
      blocks: [
        { text: "卡俄斯 Chaos", role: "原初虛空裂隙", kind: "sub" },
        { text: "烏拉諾斯", role: "第 1 代：塞子入腹", kind: "warn" },
        { text: "克洛諾斯", role: "第 2 代：吞子防叛", kind: "danger" },
        { text: "宙斯（朱庇特）", role: "第 3 代：泰坦之戰登基", kind: "core" },
        { text: "吞下墨提斯", role: "終結弒父循環", kind: "ok" }
      ]
    },
    tabs: [
      {
        id: "matrix",
        icon: "⚖️",
        label: "希臘 × 羅馬主神速查矩陣",
        badge: "對照矩陣",
        type: "matrix",
        data: {
          title: "希臘原型 vs 羅馬轉譯：核心神祇名稱、職能與性格差異",
          subtitle: "羅馬並非原封不動照抄希臘神話，而是將其融入帝國軍政秩序與太陽系行星命名。",
          headers: ["神祇角色", "希臘名", "羅馬名（行星／月分）", "掌管與象徵物", "文化性格差異"],
          rows: [
            {
              group: "眾神之王",
              groupType: "g1",
              ending: "宙斯（Zeus）",
              rule: "朱庇特（Jupiter／木星）",
              after: "天空、雷霆、[[老鷹與閃電]]",
              zh: "希臘宙斯風流多情；羅馬朱庇特莊嚴法制，代表國家誓約"
            },
            {
              group: "海洋之神",
              groupType: "g2",
              ending: "波賽頓（Poseidon）",
              rule: "尼普頓（Neptune／海王星）",
              after: "海洋、地震、[[三叉戟與駿馬]]",
              zh: "希臘靠海故波賽頓地位極高；羅馬早期重農，尼普頓原為淡水神"
            },
            {
              group: "戰神",
              groupType: "ex",
              isException: true,
              ending: "阿瑞斯（Ares）",
              rule: "瑪爾斯（Mars／火星・三月）",
              after: "戰爭、血氣、[[長矛與狼]]",
              zh: "希臘人鄙視阿瑞斯魯莽殘暴；羅馬人卻極度尊崇瑪爾斯為建國之父！"
            },
            {
              group: "智慧與工藝",
              groupType: "g3",
              ending: "雅典娜（Athena）",
              rule: "密涅瓦（Minerva）",
              after: "戰略智慧、[[貓頭鷹與橄欖樹]]",
              zh: "希臘雅典娜兼掌戰略；羅馬密涅瓦較偏重工藝、商業與學術"
            },
            {
              group: "二代神王",
              groupType: "g2",
              ending: "克洛諾斯（Cronus）",
              rule: "薩圖爾努斯（Saturn／土星）",
              after: "鐮刀、收穫、[[農神節]]",
              zh: "希臘視其為吞子暴君；羅馬洗白為帶來黃金時代的仁慈農神"
            }
          ],
          exceptionNote: "最大反差記住「戰神」：希臘人最討厭阿瑞斯（愛雅典娜），羅馬人卻把瑪爾斯奉為僅次於朱庇特的護國神！"
        }
      }
    ]
  },

  "NOR-07": {
    slots: {
      label: "諸神黃昏（Ragnarök）六階段宿命公式",
      hint: "北歐神話不是線性徹底滅絕，而是『預兆 → 終戰 → 焚毀 → 新生』",
      blocks: [
        { text: "巴德爾之死", role: "信任崩潰導火線", kind: "warn" },
        { text: "芬布爾之冬", role: "三年嚴冬道德崩解", kind: "danger" },
        { text: "雙狼吞日月", role: "束縛掙脫・魔軍出動", kind: "danger" },
        { text: "維格利德終戰", role: "奧丁・索爾・洛基全戰死", kind: "core" },
        { text: "蘇爾特焚九界", role: "火焰與海水淹沒大地", kind: "warn" },
        { text: "新綠地重生", role: "巴德爾復活・人類延續", kind: "ok" }
      ]
    },
    tabs: [
      {
        id: "timeline",
        icon: "⏱️",
        label: "諸神黃昏雙軌進程軸",
        badge: "時間軸",
        type: "timeline",
        data: {
          title: "諸神黃昏：神界備戰軌 × 混沌反撲軌",
          subtitle: "從洛基受縛到新世界誕生，一次看懂北歐終極決戰的因果節奏。",
          tracks: [
            {
              tag: "阿薩神族軌",
              nuance: "預知宿命 → 廣納英靈 → 吹響號角 → 昂首赴死 → 後代重建",
              color: "#4338CA",
              startLabel: "預言降臨",
              endLabel: "新世界",
              nowX: 340,
              nowLabel: "維格利德平原決戰",
              band: { x1: 80, x2: 260, label: "英靈殿集結備戰期" },
              points: [
                { x: 110, label: "女武神招收英靈" },
                { x: 265, label: "海姆達爾吹響號角", below: true },
                { x: 350, label: "奧丁戰芬里爾・索爾戰巨蟒" },
                { x: 510, label: "巴德爾與年輕神祇重生" }
              ],
              jp: "奧丁明知[[必被芬里爾吞噬]]，仍率領英靈戰士衝向維格利德平原。",
              zh: "索爾斬殺塵世巨蟒耶夢加得後，僅走九步便因劇毒倒地。"
            },
            {
              tag: "洛基與巨人軌",
              nuance: "巴德爾之死 → 芬布爾之冬 → 納吉爾法亡靈船 → 蘇爾特焚界",
              color: "#B91C1C",
              startLabel: "巴德爾之死",
              endLabel: "灰燼落幕",
              nowX: 340,
              nowLabel: "彩虹橋崩塌",
              band: { x1: 180, x2: 430, label: "混沌勢力全面反撲" },
              arrow: { x1: 230, x2: 420, label: "霜巨人・亡靈・火巨人合圍" },
              points: [
                { x: 120, label: "洛基遭縛受毒刑" },
                { x: 230, label: "芬布爾之冬三年", below: true },
                { x: 435, label: "蘇爾特炎劍焚毀九界" }
              ],
              jp: "洛基掙脫束縛，駕駛由[[死者指甲打造的納吉爾法巨船]]率領亡靈軍團進攻。",
              zh: "洛基與守護神海姆達爾最終在戰場上同歸於盡。"
            }
          ]
        }
      },
      {
        id: "venn",
        icon: "⚖️",
        label: "北歐末日 vs 亞伯拉罕末世",
        badge: "韋恩圖",
        type: "venn",
        data: {
          title: "末世觀跨文明比較：北歐諸神黃昏 vs 亞伯拉罕終末審判",
          subtitle: "同樣有天象異變、終極善惡大戰與新天新地，背後的神觀與命運觀卻截然不同。",
          left: {
            symbol: "北歐",
            label: "循環宿命論",
            sub: "眾神必死・無上命運",
            zoneTitle: "北歐諸神黃昏獨有",
            items: [
              {
                jp: "[[神祇並非全能永生]]，至高神奧丁與索爾皆在終戰中陣亡",
                zh: "真正凌駕萬物之上的是不可改寫的『命運（Wyrd／諾倫三女神）』。",
                bad: "誤把北歐神明套用成永生不滅的至高全能神"
              },
              {
                jp: "沒有善惡大審判，戰場勝敗純屬[[榮譽與命運的對決]]",
                zh: "重點不在懲罰罪人，而在展現維京英雄面對必然毀滅的氣魄。"
              }
            ]
          },
          overlap: {
            label: "共同母題",
            sub: "末日與更新",
            zoneTitle: "兩大傳統的結構交集",
            items: [
              {
                jp: "皆包含[[末日前的道德崩壞、號角吹響、巨獸肆虐與烈火淨化]]",
                zh: "許多學者認為 13 世紀基督教化後的冰島史官斯諾里在記錄《埃達》時，可能微微融合了聖經啟示錄的文學筆法。",
                tip: "比較神話學的魅力：看見文化交流的痕跡，同時保留各自核心世界觀的差異！"
              },
              {
                jp: "毀滅後皆迎來[[潔淨無痛的新大地與光明重生]]",
                zh: "終結不是虛無，而是秩序重新啟動的起點。"
              }
            ]
          },
          right: {
            symbol: "亞伯拉罕",
            label: "線性救贖史",
            sub: "獨一神必勝・公義審判",
            zoneTitle: "亞伯拉罕傳統獨有",
            items: [
              {
                jp: "[[獨一真神絕對超越且必勝]]，邪惡勢力不可能威脅神的存有",
                zh: "歷史由神主導走向終點（線性時間），而非無盡宿命輪迴。"
              },
              {
                jp: "核心目的在於[[公義的最終審判與受造界永恆救贖]]",
                zh: "善惡報應分明，信徒與義人進入永不消逝的新天新地。"
              }
            ]
          }
        }
      }
    ]
  },

  "CEL-04": {
    slots: {
      label: "庫胡林「蓋亞斯（Geas）」雙重禁忌宿命鏈",
      hint: "凱爾特悲劇的核心：不是英雄變弱，而是『兩條榮譽誓約互相矛盾』",
      blocks: [
        { text: "受封「庫蘭猛犬」", role: "立誓不可吃狗肉", kind: "core" },
        { text: "戰士待客禮節", role: "不可拒絕女人款待", kind: "sub" },
        { text: "三巫婆端烤狗肉", role: "兩條禁忌正面衝突", kind: "danger" },
        { text: "被迫吃肉破戒", role: "左身麻痺・氣運潰散", kind: "warn" },
        { text: "綁石站立而死", role: "摩莉甘烏鴉落下", kind: "ok" }
      ]
    },
    tabs: [
      {
        id: "venn",
        icon: "⚖️",
        label: "凱爾特異界 vs 希臘／北歐冥界",
        badge: "韋恩圖",
        type: "venn",
        data: {
          title: "凱爾特「異界（Otherworld）」與古典冥界的根本差異",
          subtitle: "凱爾特神話沒有陰暗懲罰的地獄，死後世界其實是一座與人間平行的奇幻仙境！",
          left: {
            symbol: "凱爾特",
            label: "平行異界",
            sub: "常青島・無懲罰地獄",
            zoneTitle: "凱爾特異界（Tír na nÓg）特色",
            items: [
              {
                jp: "沒有陰森地獄或道德審判，而是[[青春永駐、歌舞豐饒的平行仙境]]",
                zh: "異界位於西方海島、湖底或地下古塚（Sídhe），活著的英雄偶爾也能誤闖其中。",
                bad: "把凱爾特『薩溫節（Samhain）』當成邪惡鬼節——其實它是異界與人間薄霧變薄、迎接新年的交界日"
              },
              {
                jp: "深信[[靈魂轉世輪迴]]，甚至連英雄與動物都能多次轉生",
                zh: "古羅馬凱撒在《高盧戰記》中記載，德魯伊教導靈魂不滅轉生，使凱爾特戰士無懼死亡。"
              }
            ]
          },
          overlap: {
            label: "共同點",
            sub: "生者與死者交界",
            zoneTitle: "跨文明死後世界交集",
            items: [
              {
                jp: "皆有[[英雄活著闖入異界／冥界]]取得寶物或知識的冒險母題",
                zh: "例如庫胡林遠征影之國學藝、奧德修斯下冥界問卜、奧丁深入海拉冥界探問巴德爾命運。"
              }
            ]
          },
          right: {
            symbol: "希臘・北歐",
            label: "陰暗冥府",
            sub: "階層分明・與生隔絕",
            zoneTitle: "希臘冥界＆北歐海拉冥界特色",
            items: [
              {
                jp: "希臘冥界分[[極樂淨土／水仙平原／塔耳塔洛斯深淵]]三層審判",
                zh: "凡人大多成為無知無覺的遊魂，唯有大英雄或大惡人有特殊歸宿。"
              },
              {
                jp: "北歐依死法分流：[[戰死進英靈殿，病老死入冰冷的海拉冥界]]",
                zh: "海拉冥界寒冷幽暗，生者幾乎無法輕易進出。"
              }
            ]
          }
        }
      }
    ]
  },

  "EGY-04": {
    slots: {
      label: "古埃及亡靈「永生通關」五步驟",
      hint: "從木乃伊防腐到進入蘆葦原，每一步都離不開《亡靈之書》與瑪特真理",
      blocks: [
        { text: "1. 木乃伊防腐", role: "留心臟・去大腦", kind: "sub" },
        { text: "2. 開口儀式", role: "恢復亡靈感官", kind: "sub" },
        { text: "3. 穿越杜阿特", role: "憑咒語過十二門", kind: "warn" },
        { text: "4. 42 條否定懺悔", role: "真理大廳宣誓清白", kind: "core" },
        { text: "5. 瑪特之羽秤心", role: "輕於羽→蘆葦原永生", kind: "ok" }
      ]
    },
    tabs: [
      {
        id: "scale",
        icon: "🎚️",
        label: "古埃及宇宙秩序（Ma'at）光譜",
        badge: "光譜尺",
        type: "scale",
        data: {
          title: "從「瑪特（Ma'at 秩序）」到「伊斯菲特（Isfet 混沌）」的古埃及世界觀",
          subtitle: "古埃及宗教不講抽象的善惡，而是強調宇宙每一天都必須主動維護秩序，對抗混沌吞噬。",
          leftLabel: "最高宇宙秩序（Ma'at）",
          midLabel: "人間與自然平衡",
          rightLabel: "徹底混沌虛無（Isfet）",
          scenePrefix: "神話代表",
          steps: [
            {
              shortLabel: "蘆葦原永生",
              levelTag: "圓滿秩序",
              color: "#15803D",
              jp: "[[瑪特真理之羽]]與心臟平衡，亡靈進入永恆豐饒的蘆葦原（Aaru）",
              zh: "代表個人生前完全符合真理、誠信與社會和諧，獲得與神同行的永生。",
              scene: "歐西里斯坐鎮蘆葦原，尼羅河永恆規律氾濫"
            },
            {
              shortLabel: "法老治世",
              levelTag: "維護秩序",
              color: "#0369A1",
              jp: "法老身為[[活神荷魯斯]]，首要職責是獻上瑪特女神小像、維持律法與灌溉",
              zh: "埃及人相信只要法老公正、神廟祭祀不斷，尼羅河就會準時氾濫帶來豐收。",
              scene: "荷魯斯擊敗賽特奪回王權，恢復雙地統一"
            },
            {
              shortLabel: "賽特（Set）",
              levelTag: "必要之亂",
              color: "#D97706",
              jp: "沙漠風暴神[[賽特]]既篡位殺兄，每晚卻又站在太陽船頭替拉刺殺阿佩普",
              zh: "古埃及人深刻理解：混亂與暴力雖危險，但受控的狂暴力量有時反而能保護秩序！",
              scene: "白天是反派篡位者，夜晚是太陽船最強保鑣"
            },
            {
              shortLabel: "吞噬獸阿米特",
              levelTag: "抹除存在",
              color: "#EA580C",
              jp: "心臟因罪惡過重下沉，遭[[阿米特]]吞噬迎來「第二次死亡」",
              zh: "不是下地獄受苦，而是直接失去存在資格，回歸無形混沌。",
              scene: "真理大廳天平下方虎視眈眈的鱷獅河馬混血獸"
            },
            {
              shortLabel: "巨蛇阿佩普",
              levelTag: "極致混沌",
              color: "#DC2626",
              jp: "混沌巨蛇[[阿佩普（Apophis）]]每晚企圖吞噬太陽船，讓世界重返黑暗原水",
              zh: "阿佩普永遠無法被徹底消滅，象徵秩序必須每天不懈奮戰才能維繫。",
              scene: "拉神太陽船每晚第 7 小時與阿佩普的永恆死戰"
            }
          ]
        }
      }
    ]
  },

  "MES-01": {
    slots: {
      label: "古代近東創世觀的「典範翻轉」對比",
      hint: "相同詞彙（深淵、水分上下、泥土造人），截然相反的神觀與人觀",
      blocks: [
        { text: "巴比倫：多神廝殺", role: "馬爾杜克斬提亞馬特", kind: "danger" },
        { text: "巴比倫：叛神血造人", role: "人類＝眾神的勞役苦力", kind: "warn" },
        { text: "⚡ 價值翻轉", role: "反神話 Polemic", kind: "accent" },
        { text: "亞伯拉罕：話語造世", role: "獨一神和平建立秩序", kind: "core" },
        { text: "亞伯拉罕：神之形像", role: "全體男女皆為尊貴管家", kind: "ok" }
      ]
    },
    tabs: [
      {
        id: "matrix",
        icon: "⚖️",
        label: "巴比倫 × 亞伯拉罕創世矩陣",
        badge: "跨文明對照",
        type: "matrix",
        data: {
          title: "《埃努瑪·埃利什》vs《創世記》：五大核心維度對照表",
          subtitle: "將兩河流域泥板與希伯來經典並列，立刻看懂古代近東文化如何互相對話與分岔。",
          headers: ["對照維度", "巴比倫《埃努瑪·埃利什》", "亞伯拉罕《創世記》", "翻轉核心", "文化意義"],
          rows: [
            {
              group: "創世方式",
              groupType: "g1",
              ending: "屠龍分屍（暴力）",
              rule: "馬爾杜克劈開海怪提亞馬特屍身造天地",
              after: "獨一神[[以話語和平造世]]，無對手可戰",
              zh: "宇宙本質是良善與秩序，而非暴力戰利品"
            },
            {
              group: "原初深淵",
              groupType: "g2",
              ending: "提亞馬特（Tiamat）",
              rule: "具位格、生出十一魔獸的恐怖鹹海母神",
              after: "降格為無位格的[[「淵面（Tehom）」]]",
              zh: "去神話化：自然界深淵只是受造物質，非神怪"
            },
            {
              group: "天體星辰",
              groupType: "g3",
              ending: "眾神居所與占星神",
              rule: "馬爾杜克規劃星座、太陽神沙瑪什掌命運",
              after: "僅稱[[「大光、小光」]]作記號定節令",
              zh: "破除巴比倫占星宿命論，肯定人的道德自由"
            },
            {
              group: "人類價值",
              groupType: "ex",
              isException: true,
              ending: "叛神血捏成的奴隸",
              rule: "人類受造只為替懶惰眾神挖運河與獻祭",
              after: "全體男女皆按[[神形像（Imago Dei）]]受造",
              zh: "古代世界最激進的人權宣言：人人皆具王室尊嚴"
            },
            {
              group: "洪水母題",
              groupType: "g2",
              ending: "眾神嫌人類太吵",
              rule: "《阿特拉哈西斯》稱人類繁殖太吵打擾恩利爾睡覺",
              after: "《創世記》指向[[世上滿了強暴]]與公義審判",
              zh: "從神明任性情緒轉化為道德倫理秩序"
            }
          ],
          exceptionNote: "延伸閱讀：想深入了解這段對照與後續以色列歷史脈絡，可點擊上方導覽列「📜 聖經歷史對照 ↗」交叉查閱！"
        }
      },
      {
        id: "arrows",
        icon: "🧭",
        label: "古代近東創世神話演變流向",
        badge: "箭頭流向圖",
        type: "arrows",
        data: {
          title: "從蘇美泥板到亞伯拉罕傳統：神話原型的三階段轉化",
          subtitle: "觀察「水、海怪、泥土造人」等共同元素如何在三個文化層中重組。",
          cards: [
            {
              badge: "階段 1",
              title: "蘇美—巴比倫：政治神學化",
              color: "#9A3412",
              pattern: "point",
              fromLabel: "兩河原初神話",
              fromSub: "淡水×鹹水",
              arrowText: "馬爾杜克奪權",
              toLabel: "巴比倫帝國中心",
              jp: "巴比倫崛起後改寫蘇美神話，讓城邦神[[馬爾杜克]]躍升為創世主宰。",
              zh: "神話成為合理化巴比倫帝國霸權與神廟稅收的政治合法性工具。"
            },
            {
              badge: "階段 2",
              title: "迦南文化：自然循環神話",
              color: "#D97706",
              pattern: "point",
              fromLabel: "巴力（Baal）",
              fromSub: "風暴與雨神",
              arrowText: "斬海怪雅姆",
              toLabel: "農耕季節循環",
              jp: "烏加里特泥板記載風暴神巴力戰勝海神[[雅姆（Yam）]]與死神莫特。",
              zh: "反映地中海東岸農耕民族對旱季死亡與雨季復甦的焦慮與祈願。"
            },
            {
              badge: "階段 3",
              title: "亞伯拉罕傳統：徹底去神話化",
              color: "#15803D",
              pattern: "give",
              dir: "right",
              highlight: "right",
              leftActor: "古代近東詞彙",
              leftRole: "深淵・大水・泥土",
              rightActor: "倫理一神論",
              rightRole: "話語造世・神形像",
              arrowText: "反神話重寫",
              arrowSub: "價值大翻轉",
              caption: "借用時代語言，宣告獨一神主權與人類尊嚴",
              jp: "保留熟悉宇宙架構，卻將多神暴力徹底改寫為[[和平話語創造]]。",
              zh: "奠定日後猶太教、基督教與伊斯蘭教共同的一神創世根基。"
            }
          ]
        }
      }
    ]
  }
};
