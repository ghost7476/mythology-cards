// Overlay Layer 1: Inline SVG Visual Components (slots, matrix, timeline, scale, venn, arrows)
// Coverage: 16 flagship cards across GRK, NOR, CEL, EGY, MES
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
            { group: "眾神之王", groupType: "g1", ending: "宙斯（Zeus）", rule: "朱庇特（Jupiter／木星）", after: "天空、雷霆、[[老鷹與閃電]]", zh: "希臘宙斯風流多情；羅馬朱庇特莊嚴法制，代表國家誓約" },
            { group: "海洋之神", groupType: "g2", ending: "波賽頓（Poseidon）", rule: "尼普頓（Neptune／海王星）", after: "海洋、地震、[[三叉戟與駿馬]]", zh: "希臘靠海故波賽頓地位極高；羅馬早期重農，尼普頓原為淡水神" },
            { group: "戰神", groupType: "ex", isException: true, ending: "阿瑞斯（Ares）", rule: "瑪爾斯（Mars／火星・三月）", after: "戰爭、血氣、[[長矛與狼]]", zh: "希臘人鄙視阿瑞斯魯莽殘暴；羅馬人卻極度尊崇瑪爾斯為建國之父！" },
            { group: "智慧與工藝", groupType: "g3", ending: "雅典娜（Athena）", rule: "密涅瓦（Minerva）", after: "戰略智慧、[[貓頭鷹與橄欖樹]]", zh: "希臘雅典娜兼掌戰略；羅馬密涅瓦較偏重工藝、商業與學術" },
            { group: "二代神王", groupType: "g2", ending: "克洛諾斯（Cronus）", rule: "薩圖爾努斯（Saturn／土星）", after: "鐮刀、收穫、[[農神節]]", zh: "希臘視其為吞子暴君；羅馬洗白為帶來黃金時代的仁慈農神" }
          ],
          exceptionNote: "最大反差記住「戰神」：希臘人最討厭阿瑞斯（愛雅典娜），羅馬人卻把瑪爾斯奉為僅次於朱庇特的護國神！"
        }
      }
    ]
  },

  "GRK-03": {
    tabs: [
      {
        id: "venn",
        icon: "⚖️",
        label: "希臘神話 vs 羅馬神話韋恩圖",
        badge: "韋恩圖",
        type: "venn",
        data: {
          title: "希臘原型 vs 羅馬國家神話：同源異流的文化靈魂",
          subtitle: "外表神譜幾乎一一對應，內核價值觀卻從『個人哲思』轉向『帝國責任』。",
          left: {
            symbol: "希臘",
            label: "城邦藝術哲思",
            sub: "人性弱點・個人榮譽",
            zoneTitle: "希臘神話獨有氣質",
            items: [
              { jp: "神祇高度[[擬人化與情緒化]]，充滿嫉妒、外遇與任性", zh: "詩人與劇作家藉神話探索人性幽微、自由意志與悲劇命運。" },
              { jp: "英雄重視[[個人榮耀（Kleos）]]，如阿基里斯寧為尊嚴拒絕出戰", zh: "城邦林立、強調個人競技與哲學思辨。" }
            ]
          },
          overlap: {
            label: "共同神譜",
            sub: "古典神話主幹",
            zoneTitle: "兩者共享的核心資產",
            items: [
              { jp: "共享[[十二主神架構、特洛伊史詩圈與英雄殺怪故事]]", zh: "經由羅馬詩人奧維德《變形記》整合後，成為文藝復興與現代西方藝術共同語彙。", tip: "現代英文行星名與月份名多採羅馬名，但現代電影動畫多採希臘名！" }
            ]
          },
          right: {
            symbol: "羅馬",
            label: "帝國軍政秩序",
            sub: "虔誠責任・國家正統",
            zoneTitle: "羅馬神話獨有改造",
            items: [
              { jp: "保留本土神靈[[雙面神雅努斯、家灶神維斯塔、家神拉瑞斯]]", zh: "極度重視契約、儀式精準與家族／國家守護。" },
              { jp: "英雄最高美德是[[虔誠與義務（Pietas）]]，如埃涅阿斯為建國割捨愛情", zh: "戰神瑪爾斯從『莽夫』升格為『護國慈父』，服務帝國統治正當性。" }
            ]
          }
        }
      }
    ]
  },

  "GRK-07": {
    tabs: [
      {
        id: "scale",
        icon: "🎚️",
        label: "希臘冥界三層歸宿光譜",
        badge: "光譜尺",
        type: "scale",
        data: {
          title: "古希臘靈魂死後去處分層光譜（從永春樂土到無盡深淵）",
          subtitle: "並非二分法的天堂與地獄，大多數凡人其實落在中間平淡無奇的水仙平原。",
          leftLabel: "最高榮耀永春",
          midLabel: "凡人平淡遊魂",
          rightLabel: "僭越神明極刑",
          scenePrefix: "代表居民",
          steps: [
            { shortLabel: "福島", levelTag: "三次善終", color: "#15803D", jp: "[[福島（Isles of the Blessed）]]：極樂淨土中的至高聖境", zh: "若靈魂選擇轉世三次皆過著極度高潔的一生，便能獲准定居永恆福島。", scene: "極少數歷代聖賢與無瑕英雄" },
            { shortLabel: "極樂淨土", levelTag: "英雄與善人", color: "#0369A1", jp: "[[極樂淨土（Elysium）]]：永春花開、無病無痛的英雄樂園", zh: "神明眷顧的半神英雄與高尚之人在此享受宴會、音樂與競技。", scene: "阿基里斯、海倫、正義國王（法文香榭麗舍 Champs-Élysées 字源）" },
            { shortLabel: "水仙平原", levelTag: "絕大多數凡人", color: "#64748B", jp: "[[水仙平原（Asphodel Meadows）]]：灰濛安靜的無記憶漫遊地", zh: "沒有懲罰也沒有狂喜，普通凡人化為模糊陰影在灰白花叢中平淡度日。", scene: "生前既無大功也無大惡的絕大多數普通人" },
            { shortLabel: "哀悼原野", levelTag: "為情所困", color: "#D97706", jp: "[[哀悼原野（Mourning Fields）]]：生前為愛心碎自盡者的幽林", zh: "維吉爾《埃涅阿斯紀》描寫迦太基女王狄多即徘徊於此。", scene: "因愛受苦或早逝的悲劇戀人" },
            { shortLabel: "塔耳塔洛斯", levelTag: "永恆酷刑", color: "#DC2626", jp: "[[塔耳塔洛斯（Tartarus）]]：比冥界更深的青銅牆無底監獄", zh: "專門囚禁戰敗泰坦神族，以及膽敢戲弄、背叛或冒犯眾神的狂妄凡人。", scene: "西西弗斯（推巨石）、坦塔羅斯（永渴永餓）、泰坦諸神" }
          ]
        }
      }
    ]
  },

  "GRK-08": {
    slots: {
      label: "希臘悲劇宿命公式（萬用解讀鍵）",
      hint: "從《伊底帕斯王》到伊卡洛斯墜海，幾乎所有希臘悲劇都遵循這套四步鏈",
      blocks: [
        { text: "神諭 / 命運絲線", role: "摩伊賴既定命數", kind: "sub" },
        { text: "Hubris 傲慢僭越", role: "過度自信・試圖逆天", kind: "warn" },
        { text: "Ate 盲目犯錯", role: "認知盲點加速應驗", kind: "danger" },
        { text: "Nemesis 報應降臨", role: "秩序恢復・觀眾淨化", kind: "core" }
      ]
    }
  },

  "NOR-02": {
    tabs: [
      {
        id: "matrix",
        icon: "🌳",
        label: "世界樹九大世界方位矩陣",
        badge: "對照矩陣",
        type: "matrix",
        data: {
          title: "北歐世界樹（Yggdrasil）九大世界分層總覽",
          subtitle: "依上中下三層記憶九界住民、統治者與關鍵神話座標，從此不再混淆！",
          headers: ["層級", "世界名稱", "主要住民與統治者", "代表地標／特色", "關鍵神話連結"],
          rows: [
            { group: "上層", groupType: "g1", ending: "阿斯嘉德 Asgard", rule: "阿薩神族（奧丁、索爾）", after: "[[英靈殿 Valhalla]] 與彩虹橋", zh: "神界政治與軍事核心，末日決戰出發點" },
            { group: "上層", groupType: "g1", ending: "華納海姆 / 亞爾夫海姆", rule: "華納神族 / 光精靈（弗雷管轄）", after: "豐饒自然與[[光明魔法]]之境", zh: "提供神界豐收、愛情與自然預知力" },
            { group: "中層", groupType: "g2", ending: "米德加爾特 Midgard", rule: "人類世界（中庭）", after: "尤彌爾睫毛城牆、外海[[耶夢加得]]", zh: "經由彩虹橋與阿斯嘉德相連" },
            { group: "中層", groupType: "g2", ending: "約頓海姆 / 矮人國", rule: "霜巨人 / 矮人巧匠", after: "冰雪荒原與[[地下鍛造爐]]", zh: "霜巨人是神族世仇；矮人打造雷神之錘與岡格尼爾" },
            { group: "中層", groupType: "ex", isException: true, ending: "穆斯貝爾海姆", rule: "火巨人（蘇爾特 Surtr）", after: "原初烈焰與[[焚世炎劍]]", zh: "創世火源，亦是諸神黃昏焚毀九界的終結者" },
            { group: "下層", groupType: "g3", ending: "尼福爾海姆 / 海爾海姆", rule: "原初冰霧 / 女王海拉（Hel）", after: "[[毒龍尼德霍格]]啃食樹根", zh: "非戰死亡靈歸宿，幽暗寒冷非烈火地獄" }
          ],
          exceptionNote: "注意：古代原典對「九界」確切名單略有微調（如暗精靈與矮人常合併計數），但上神、中人巨矮火、下冰冥的立體三層結構最為核心。"
        }
      }
    ]
  },

  "NOR-03": {
    tabs: [
      {
        id: "venn",
        icon: "⚖️",
        label: "阿薩神族 vs 華納神族韋恩圖",
        badge: "韋恩圖",
        type: "venn",
        data: {
          title: "北歐兩大神族對照：阿薩（Æsir）vs 華納（Vanir）",
          subtitle: "從世界第一場神戰到交換人質融合，看見兩種文明性格的交會。",
          left: {
            symbol: "阿薩",
            label: "戰爭與秩序派",
            sub: "天界王權・武力律法",
            zoneTitle: "阿薩神族核心特徵",
            items: [
              { jp: "代表神祇：[[奧丁、索爾、提爾、海姆達爾、弗麗嘉]]", zh: "居於高聳城牆環繞的阿斯嘉德，主掌天空、戰爭、智慧與契約。" },
              { jp: "擅長[[盧恩符文魔法]]與正面武力征服", zh: "反映印歐武士階層崇尚榮耀與王權秩序的文化性格。" }
            ]
          },
          overlap: {
            label: "融合共存",
            sub: "人質交換和平",
            zoneTitle: "兩族停戰後的共同遺產",
            items: [
              { jp: "共同吐唾液造出全知智者克瓦希爾，演變為[[詩歌蜜酒]]", zh: "象徵武力與豐饒融合後誕生了藝術與文化！", tip: "芙蕾雅與奧丁更約定『平分戰場上的陣亡英靈』，成為彼此最緊密的盟友。" }
            ]
          },
          right: {
            symbol: "華納",
            label: "豐饒與自然派",
            sub: "農耕海洋・預知魔法",
            zoneTitle: "華納神族核心特徵",
            items: [
              { jp: "代表神祇：[[尼奧爾德、弗雷、芙蕾雅]]", zh: "主掌海洋貿易、土地豐收、財富、性愛與自然生機。" },
              { jp: "精通神秘的[[自然預知魔法（Seiðr）]]", zh: "後來芙蕾雅將此術傳授給奧丁，使奧丁獲得窺探命運的強大能力。" }
            ]
          }
        }
      }
    ]
  },

  "NOR-06": {
    tabs: [
      {
        id: "scale",
        icon: "🎚️",
        label: "北歐死後四大歸宿光譜",
        badge: "光譜尺",
        type: "scale",
        data: {
          title: "北歐生死觀：依『死亡方式與誠信』分流的死後世界",
          subtitle: "不問一生是否溫良恭儉讓，關鍵在於是否英勇戰死與堅守誓言！",
          leftLabel: "戰場最高榮耀",
          midLabel: "平靜日常亡者",
          rightLabel: "背信罪人極刑",
          scenePrefix: "歸宿特色",
          steps: [
            { shortLabel: "英靈殿", levelTag: "半數戰死者", color: "#4338CA", jp: "奧丁的[[英靈殿（Valhalla）]]：白天互砍特訓、晚上吃肉喝蜜酒", zh: "專為諸神黃昏儲備的終極精銳軍團，由女武神從戰場親自挑選。", scene: "持劍戰死的無畏武士" },
            { shortLabel: "弗爾克萬格", levelTag: "另一半戰死者", color: "#059669", jp: "芙蕾雅的[[弗爾克萬格（Fólkvangr）]]：女神優先挑選一半英靈", zh: "愛與戰女神芙蕾雅擁有一半英靈的優先選擇權，地位與英靈殿並駕齊驅。", scene: "受芙蕾雅青睞的陣亡勇士" },
            { shortLabel: "蘭之海廳", levelTag: "海上溺亡者", color: "#0369A1", jp: "海神妻[[蘭（Rán）]]的深海網廳：維京水手隨身帶金幣作見面禮", zh: "航海民族對大海的敬畏，溺水者被巨網撈往海底宴廳。", scene: "遠航遇難的維京水手" },
            { shortLabel: "海拉冥界", levelTag: "老病自然死", color: "#64748B", jp: "海拉掌管的[[海爾海姆（Helheim）]]：幽暗寒冷卻平靜的亡者國度", zh: "絕大多數善良平民與連光明神巴德爾死後都住在此處，並非懲罰地獄。", scene: "老死、病死或意外身亡的絕大多數人" },
            { shortLabel: "屍體海岸", levelTag: "背信與謀殺", color: "#DC2626", jp: "[[納斯特隆德（Náströnd）]]：毒蛇編殿、毒龍尼德霍格啃食屍體", zh: "唯獨犯下『違背誓言、背後謀殺、通姦』者受此重刑。", scene: "破壞維京社會誠信基石的重罪者" }
          ]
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
              { jp: "[[神祇並非全能永生]]，至高神奧丁與索爾皆在終戰中陣亡", zh: "真正凌駕萬物之上的是不可改寫的『命運（Wyrd／諾倫三女神）』。", bad: "誤把北歐神明套用成永生不滅的至高全能神" },
              { jp: "沒有善惡大審判，戰場勝敗純屬[[榮譽與命運的對決]]", zh: "重點不在懲罰罪人，而在展現維京英雄面對必然毀滅的氣魄。" }
            ]
          },
          overlap: {
            label: "共同母題",
            sub: "末日與更新",
            zoneTitle: "兩大傳統的結構交集",
            items: [
              { jp: "皆包含[[末日前的道德崩壞、號角吹響、巨獸肆虐與烈火淨化]]", zh: "許多學者認為 13 世紀基督教化後的冰島史官斯諾里在記錄《埃達》時，可能微微融合了聖經啟示錄的文學筆法。", tip: "比較神話學的魅力：看見文化交流的痕跡，同時保留各自核心世界觀的差異！" },
              { jp: "毀滅後皆迎來[[潔淨無痛的新大地與光明重生]]", zh: "終結不是虛無，而是秩序重新啟動的起點。" }
            ]
          },
          right: {
            symbol: "亞伯拉罕",
            label: "線性救贖史",
            sub: "獨一神必勝・公義審判",
            zoneTitle: "亞伯拉罕傳統獨有",
            items: [
              { jp: "[[獨一真神絕對超越且必勝]]，邪惡勢力不可能威脅神的存有", zh: "歷史由神主導走向終點（線性時間），而非無盡宿命輪迴。" },
              { jp: "核心目的在於[[公義的最終審判與受造界永恆救贖]]", zh: "善惡報應分明，信徒與義人進入永不消逝的新天新地。" }
            ]
          }
        }
      }
    ]
  },

  "CEL-01": {
    slots: {
      label: "愛爾蘭神話「四大循環」時間軸結構",
      hint: "從太古神族登島、鐵器英雄悲歌、森林騎士冒險，一路走到歷史諸王",
      blocks: [
        { text: "1. 神話循環", role: "達努神族 × 弗摩爾海妖", kind: "core" },
        { text: "2. 阿爾斯特循環", role: "庫胡林 × 奪牛長征記", kind: "danger" },
        { text: "3. 費尼安循環", role: "芬恩 × 智慧鮭魚與騎士團", kind: "ok" },
        { text: "4. 列王循環", role: "王權聖婚 × 半史實諸王", kind: "sub" }
      ]
    }
  },

  "CEL-02": {
    slots: {
      label: "達努神族四大魔法至寶（對應歐洲四元素與塔羅原型）",
      hint: "四神器分別來自北方四座魔法城市，象徵王權、武力、光明與豐饒",
      blocks: [
        { text: "命運之石 Lia Fáil", role: "土／錢幣・真王雷鳴", kind: "sub" },
        { text: "光輝之劍", role: "風／寶劍・努阿達必勝劍", kind: "core" },
        { text: "盧格魔槍", role: "火／權杖・自動索敵不敗", kind: "danger" },
        { text: "達格達大鍋", role: "水／聖杯・永不枯竭豐饒", kind: "ok" }
      ]
    }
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
              { jp: "沒有陰森地獄或道德審判，而是[[青春永駐、歌舞豐饒的平行仙境]]", zh: "異界位於西方海島、湖底或地下古塚（Sídhe），活著的英雄偶爾也能誤闖其中。", bad: "把凱爾特『薩溫節（Samhain）』當成邪惡鬼節——其實它是異界與人間薄霧變薄、迎接新年的交界日" },
              { jp: "深信[[靈魂轉世輪迴]]，甚至連英雄與動物都能多次轉生", zh: "古羅馬凱撒在《高盧戰記》中記載，德魯伊教導靈魂不滅轉生，使凱爾特戰士無懼死亡。" }
            ]
          },
          overlap: {
            label: "共同點",
            sub: "生者與死者交界",
            zoneTitle: "跨文明死後世界交集",
            items: [
              { jp: "皆有[[英雄活著闖入異界／冥界]]取得寶物或知識的冒險母題", zh: "例如庫胡林遠征影之國學藝、奧德修斯下冥界問卜、奧丁深入海拉冥界探問巴德爾命運。" }
            ]
          },
          right: {
            symbol: "希臘・北歐",
            label: "陰暗冥府",
            sub: "階層分明・與生隔絕",
            zoneTitle: "希臘冥界＆北歐海拉冥界特色",
            items: [
              { jp: "希臘冥界分[[極樂淨土／水仙平原／塔耳塔洛斯深淵]]三層審判", zh: "凡人大多成為無知無覺的遊魂，唯有大英雄或大惡人有特殊歸宿。" },
              { jp: "北歐依死法分流：[[戰死進英靈殿，病老死入冰冷的海拉冥界]]", zh: "海拉冥界寒冷幽暗，生者幾乎無法輕易進出。" }
            ]
          }
        }
      }
    ]
  },

  "EGY-02": {
    tabs: [
      {
        id: "timeline",
        icon: "☀️",
        label: "太陽船 24 小時晝夜循環軸",
        badge: "時間軸",
        type: "timeline",
        data: {
          title: "太陽神拉（Ra）每日 24 小時宇宙航行與阿佩普之戰",
          subtitle: "從黎明聖甲蟲新生、黃昏墜入冥界、午夜死戰巨蛇到再度升起。",
          tracks: [
            {
              tag: "太陽船航線",
              nuance: "黎明凱布利（新生）→ 正午拉神（全盛）→ 黃昏阿圖姆（衰老）→ 冥界 12 小時死戰",
              color: "#D97706",
              startLabel: "06:00 日出",
              endLabel: "次日 06:00",
              nowX: 300,
              nowLabel: "18:00 進入杜阿特冥界",
              band: { x1: 300, x2: 530, label: "冥界十二關險途（黑夜船）" },
              points: [
                { x: 75, label: "凱布利滾日出" },
                { x: 185, label: "正午全盛拉神", below: true },
                { x: 385, label: "第 6 時合體歐西里斯" },
                { x: 455, label: "第 7 時賽特刺殺阿佩普", below: true }
              ],
              jp: "每晚第七小時，[[賽特站在船頭刺穿混沌巨蛇阿佩普]]，保護太陽船穿越最黑暗的冥河。",
              zh: "清晨天空女神努特再次誕下紅日，朝霞即是阿佩普流下的鮮血。"
            }
          ]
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
            { shortLabel: "蘆葦原永生", levelTag: "圓滿秩序", color: "#15803D", jp: "[[瑪特真理之羽]]與心臟平衡，亡靈進入永恆豐饒的蘆葦原（Aaru）", zh: "代表個人生前完全符合真理、誠信與社會和諧，獲得與神同行的永生。", scene: "歐西里斯坐鎮蘆葦原，尼羅河永恆規律氾濫" },
            { shortLabel: "法老治世", levelTag: "維護秩序", color: "#0369A1", jp: "法老身為[[活神荷魯斯]]，首要職責是獻上瑪特女神小像、維持律法與灌溉", zh: "埃及人相信只要法老公正、神廟祭祀不斷，尼羅河就會準時氾濫帶來豐收。", scene: "荷魯斯擊敗賽特奪回王權，恢復雙地統一" },
            { shortLabel: "賽特（Set）", levelTag: "必要之亂", color: "#D97706", jp: "沙漠風暴神[[賽特]]既篡位殺兄，每晚卻又站在太陽船頭替拉刺殺阿佩普", zh: "古埃及人深刻理解：混亂與暴力雖危險，但受控的狂暴力量有時反而能保護秩序！", scene: "白天是反派篡位者，夜晚是太陽船最強保鑣" },
            { shortLabel: "吞噬獸阿米特", levelTag: "抹除存在", color: "#EA580C", jp: "心臟因罪惡過重下沉，遭[[阿米特]]吞噬迎來「第二次死亡」", zh: "不是下地獄受苦，而是直接失去存在資格，回歸無形混沌。", scene: "真理大廳天平下方虎視眈眈的鱷獅河馬混血獸" },
            { shortLabel: "巨蛇阿佩普", levelTag: "極致混沌", color: "#DC2626", jp: "混沌巨蛇[[阿佩普（Apophis）]]每晚企圖吞噬太陽船，讓世界重返黑暗原水", zh: "阿佩普永遠無法被徹底消滅，象徵秩序必須每天不懈奮戰才能維繫。", scene: "拉神太陽船每晚第 7 小時與阿佩普的永恆死戰" }
          ]
        }
      }
    ]
  },

  "EGY-05": {
    tabs: [
      {
        id: "matrix",
        icon: "🏺",
        label: "埃及神祇 × 聖獸視覺密碼表",
        badge: "速查矩陣",
        type: "matrix",
        data: {
          title: "看懂博物館古埃及壁畫：主神 × 動物頭像 × 自然觀察密碼",
          subtitle: "記住動物在尼羅河畔的自然習性，就能秒認所有古埃及神祇！",
          headers: ["神祇名稱", "代表動物頭", "掌管領域", "為何選這種動物？", "必認標誌"],
          rows: [
            { group: "阿努比斯", groupType: "g1", ending: "黑色胡狼頭", rule: "防腐、木乃伊、秤心引路", after: "胡狼常出沒[[沙漠墓地]]；黑毛象徵肥沃再生", zh: "手持天平或安卡，全身漆黑" },
            { group: "托特", groupType: "g2", ending: "朱鷺 / 狒狒", rule: "文字、智慧、曆法、審判書記", after: "朱鷺彎喙形似[[書記蘆葦筆與新月]]", zh: "手持書寫板與筆記錄秤心結果" },
            { group: "荷魯斯", groupType: "g3", ending: "遊隼（鷹頭）", rule: "天空、王權、法老活神化身", after: "隼鷹翱翔高空、[[視力極其敏銳]]", zh: "頭戴上下埃及雙冠，象徵荷魯斯之眼" },
            { group: "塞赫邁特", groupType: "ex", isException: true, ending: "母獅頭", rule: "戰爭、瘟疫、太陽之眼怒火", after: "沙漠母獅狩獵極具[[致命毀滅力]]", zh: "頭頂日盤聖蛇，溫馴面即貓頭女神巴斯特" },
            { group: "塔沃里特", groupType: "g2", ending: "直立大肚母河馬", rule: "孕婦、分娩與嬰兒守護", after: "母河馬在尼羅河畔[[極度兇猛護崽]]", zh: "外型雖兇悍卻是古埃及最慈愛的安產神" }
          ],
          exceptionNote: "口訣：胡狼守墓、朱鷺拿筆、隼鷹當王、貓獅雙面、河馬護產——走進大英博物館或羅浮宮立刻變專家！"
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
            { group: "創世方式", groupType: "g1", ending: "屠龍分屍（暴力）", rule: "馬爾杜克劈開海怪提亞馬特屍身造天地", after: "獨一神[[以話語和平造世]]，無對手可戰", zh: "宇宙本質是良善與秩序，而非暴力戰利品" },
            { group: "原初深淵", groupType: "g2", ending: "提亞馬特（Tiamat）", rule: "具位格、生出十一魔獸的恐怖鹹海母神", after: "降格為無位格的[[「淵面（Tehom）」]]", zh: "去神話化：自然界深淵只是受造物質，非神怪" },
            { group: "天體星辰", groupType: "g3", ending: "眾神居所與占星神", rule: "馬爾杜克規劃星座、太陽神沙瑪什掌命運", after: "僅稱[[「大光、小光」]]作記號定節令", zh: "破除巴比倫占星宿命論，肯定人的道德自由" },
            { group: "人類價值", groupType: "ex", isException: true, ending: "叛神血捏成的奴隸", rule: "人類受造只為替懶惰眾神挖運河與獻祭", after: "全體男女皆按[[神形像（Imago Dei）]]受造", zh: "古代世界最激進的人權宣言：人人皆具王室尊嚴" },
            { group: "洪水母題", groupType: "g2", ending: "眾神嫌人類太吵", rule: "《阿特拉哈西斯》稱人類繁殖太吵打擾恩利爾睡覺", after: "《創世記》指向[[世上滿了強暴]]與公義審判", zh: "從神明任性情緒轉化為道德倫理秩序" }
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
            { badge: "階段 1", title: "蘇美—巴比倫：政治神學化", color: "#9A3412", pattern: "point", fromLabel: "兩河原初神話", fromSub: "淡水×鹹水", arrowText: "馬爾杜克奪權", toLabel: "巴比倫帝國中心", jp: "巴比倫崛起後改寫蘇美神話，讓城邦神[[馬爾杜克]]躍升為創世主宰。", zh: "神話成為合理化巴比倫帝國霸權與神廟稅收的政治合法性工具。" },
            { badge: "階段 2", title: "迦南文化：自然循環神話", color: "#D97706", pattern: "point", fromLabel: "巴力（Baal）", fromSub: "風暴與雨神", arrowText: "斬海怪雅姆", toLabel: "農耕季節循環", jp: "烏加里特泥板記載風暴神巴力戰勝海神[[雅姆（Yam）]]與死神莫特。", zh: "反映地中海東岸農耕民族對旱季死亡與雨季復甦的焦慮與祈願。" },
            { badge: "階段 3", title: "亞伯拉罕傳統：徹底去神話化", color: "#15803D", pattern: "give", dir: "right", highlight: "right", leftActor: "古代近東詞彙", leftRole: "深淵・大水・泥土", rightActor: "倫理一神論", rightRole: "話語造世・神形像", arrowText: "反神話重寫", arrowSub: "價值大翻轉", caption: "借用時代語言，宣告獨一神主權與人類尊嚴", jp: "保留熟悉宇宙架構，卻將多神暴力徹底改寫為[[和平話語創造]]。", zh: "奠定日後猶太教、基督教與伊斯蘭教共同的一神創世根基。" }
          ]
        }
      }
    ]
  },

  "MES-04": {
    tabs: [
      {
        id: "matrix",
        icon: "🌊",
        label: "大洪水三版本細節對照矩陣",
        badge: "比較矩陣",
        type: "matrix",
        data: {
          title: "蘇美《朱蘇德拉》× 巴比倫《吉爾伽美什》× 希伯來《創世記》大洪水對照",
          subtitle: "一樣的瀝青方舟與放鳥探水，卻藏著天差地遠的神觀差異。",
          headers: ["對照項目", "巴比倫《吉爾伽美什》", "希伯來《創世記》", "核心轉折", "比較神話意義"],
          rows: [
            { group: "洪水起因", groupType: "ex", isException: true, ending: "人類太吵打擾睡眠", rule: "世上滿了[[強暴與敗壞]]", after: "從[[神明任性]]轉為[[道德公義]]", zh: "關鍵分水嶺：世界受審不是因為吵鬧，而是因不義" },
            { group: "洩密／呼召", groupType: "g1", ending: "恩基隔蘆葦牆偷洩密", rule: "耶和華主動曉諭義人挪亞", after: "眾神內鬨 vs [[獨一神主權與憐憫]]", zh: "挪亞獲救源於義行與恩典，而非神明窩裡反" },
            { group: "方舟與放鳥", groupType: "g2", ending: "60m 立方船・放鴿／燕／烏鴉", rule: "長方木舟・放烏鴉與三次鴿子", after: "高度共享[[古代近東航海敘事]]", zh: "兩者顯然源自共同的古代兩河流域特大洪災記憶" },
            { group: "洪水結局", groupType: "g3", ending: "眾神餓如蒼蠅聚祭壇", rule: "神以[[雲中彩虹]]與萬物立永約", after: "人養神明 vs [[神以恩典維繫萬物]]", zh: "彩虹原意為『掛起的戰弓』，象徵永不再以洪水滅世" }
          ],
          exceptionNote: "1872 年洪水泥板破譯成功時，震驚整個維多利亞時代學界，成為比較神話學最具代表性的里程碑。"
        }
      }
    ]
  },

  "MES-07": {
    slots: {
      label: "西方「天使與墮落」意象的三層演變疊加",
      hint: "電影與遊戲裡的天使惡魔世界觀，其實是三層不同時代文獻疊加的產物",
      blocks: [
        { text: "1. 早期希伯來聖經", role: "無名使者・控告者職位", kind: "sub" },
        { text: "2. 兩約間天啟文獻", role: "四大天使長・以諾書守望者", kind: "core" },
        { text: "3. 中世紀與文藝復興", role: "《神曲》《失樂園》路西法定型", kind: "warn" },
        { text: "現代奇幻與 ACG", role: "融合三層成經典天使惡魔譜系", kind: "accent" }
      ]
    }
  },

  // ===== Motif Cards SVG Visual Overlays (MOT-01 ~ MOT-15) =====
  "MOT-01": {
    slots: {
      label: "五大文明「創世模式」三大分類公式",
      hint: "暴力分屍 vs 自然演化 vs 話語創造，一秒歸類全球創世神話",
      blocks: [
        { text: "暴力分屍造世", role: "巴比倫提亞馬特・北歐尤彌爾", kind: "danger" },
        { text: "自然湧現演化", role: "希臘卡俄斯・埃及原水努恩", kind: "sub" },
        { text: "話語和平創造", role: "亞伯拉罕創世記・孟菲斯普塔", kind: "ok" }
      ]
    }
  },

  "MOT-05": {
    tabs: [
      {
        id: "matrix",
        icon: "⚡",
        label: "五大文明雷霆／天空主神矩陣",
        badge: "跨文明對照",
        type: "matrix",
        data: {
          title: "跨文明雷霆與天空神格對照表",
          subtitle: "氣候與地理決定誰坐上神王寶座：多雨區尊雷神，沙漠區尊太陽神。",
          headers: ["神話體系", "代表神祇", "神器／象徵", "神界地位", "文化特色"],
          rows: [
            { group: "希臘・羅馬", groupType: "g1", ending: "宙斯 / 朱庇特", rule: "雷霆閃電・老鷹", after: "[[最高神王兼雷神]]", zh: "掌天空、誓約與城邦／帝國法制" },
            { group: "北歐", groupType: "g2", ending: "索爾（Thor）", rule: "雷神之錘 Mjölnir", after: "[[第一戰將（神王是奧丁）]]", zh: "最受平民農夫愛戴，專斬霜巨人" },
            { group: "迦南", groupType: "g3", ending: "巴力（Baal）", rule: "閃電戰棍・駕雲", after: "[[農耕雨神（在父神伊勒下）]]", zh: "旱季死於莫特、雨季復活帶來豐收" },
            { group: "兩河流域", groupType: "g1", ending: "恩利爾 → 馬爾杜克", rule: "暴風・命運泥板", after: "[[眾神議會最高主宰]]", zh: "風暴既毀城邦亦立帝國王權" },
            { group: "古埃及", groupType: "ex", isException: true, ending: "賽特（風暴）vs 拉（太陽）", rule: "太陽船・長矛", after: "[[少雨故太陽神拉為最高王]]", zh: "風暴神賽特反而帶有沙漠混亂色彩" }
          ],
          exceptionNote: "印歐語系古詞根 *Dyēus（光明之父）同時演化出希臘 Zeus、羅馬 Jupiter 與北歐 Tyr！"
        }
      }
    ]
  },

  "MOT-09": {
    tabs: [
      {
        id: "matrix",
        icon: "💀",
        label: "五大冥界與異界全景矩陣",
        badge: "全景對照",
        type: "matrix",
        data: {
          title: "死後世界五種截然不同的風景：從兩河吃土到凱爾特仙境",
          subtitle: "打破單一『天堂 vs 地獄』刻板印象，看懂古人對死亡的多元想像。",
          headers: ["神話體系", "冥界／異界名", "統治者", "決定去處標準", "死後風景"],
          rows: [
            { group: "美索不達米亞", groupType: "g1", ending: "埃爾卡拉（不歸之地）", rule: "艾蕾什基伽勒", after: "[[無差別（不分善惡貴賤）]]", zh: "長出鳥羽、在黑暗洞穴中吃塵土喝泥水" },
            { group: "古埃及", groupType: "g2", ending: "杜阿特 → 蘆葦原", rule: "歐西里斯", after: "[[瑪特之羽秤心道德審判]]", zh: "過關享永恆豐收農莊；失敗遭阿米特吞噬抹除" },
            { group: "希臘・羅馬", groupType: "g3", ending: "黑帝斯冥界（三層）", rule: "黑帝斯・泊瑟芬", after: "[[冥界三王裁決功過]]", zh: "極樂淨土／水仙平原（多數人）／塔耳塔洛斯" },
            { group: "北歐", groupType: "g2", ending: "英靈殿 vs 海爾海姆", rule: "奧丁・芙蕾雅・海拉", after: "[[死亡方式（戰死 vs 老病）]]", zh: "戰死備戰末日；老病歸幽暗平靜的海拉冥界" },
            { group: "凱爾特", groupType: "ex", isException: true, ending: "常青島 / 阿瓦隆", rule: "海神瑪納南・精靈王", after: "[[無地獄懲罰・伴隨輪迴]]", zh: "青春永駐、歌舞美酒的平行奇幻仙境" }
          ],
          exceptionNote: "唯有古埃及率先把『個人道德誠信』與『永生資格』直接掛鉤，比希臘與後世早了上千年！"
        }
      }
    ]
  },

  "MOT-13": {
    slots: {
      label: "神話神兵的三大來源原型",
      hint: "奇幻遊戲傳說武器的設計基因，幾乎都逃不出這三類",
      blocks: [
        { text: "地底怪匠鍛造", role: "獨眼巨人雷霆・矮人雷神錘", kind: "core" },
        { text: "異界／湖水賜予", role: "達努四至寶・湖中王者之劍", kind: "ok" },
        { text: "致命詛咒附身", role: "安德瓦利魔戒・死棘海獸槍", kind: "danger" }
      ]
    }
  },

  "MOT-15": {
    tabs: [
      {
        id: "arrows",
        icon: "🐉",
        label: "Chaoskampf 屠龍建秩序流向",
        badge: "原型箭頭",
        type: "arrows",
        data: {
          title: "泛歐亞共通母題：風暴／光明神斬殺深淵巨怪（Chaoskampf）",
          subtitle: "對照三大代表決戰，看懂西方『屠龍』為何總是英雄與秩序的最高象徵。",
          cards: [
            { badge: "古代近東", title: "巴比倫：馬爾杜克斬提亞馬特", color: "#9A3412", pattern: "point", fromLabel: "馬爾杜克", fromSub: "暴風神箭", arrowText: "劈屍創世", toLabel: "提亞馬特", jp: "斬殺鹹海母神建立宇宙秩序，此原型亦流向[[迦南巴力斬雅姆與舊約破利維坦]]。", zh: "象徵文明城邦戰勝無常洪荒深淵。" },
            { badge: "古典希臘", title: "希臘：宙斯雷霆鎮壓堤豐", color: "#1D4ED8", pattern: "point", fromLabel: "宙斯", fromSub: "雷霆閃電", arrowText: "鎮壓火山底", toLabel: "百頭怪堤豐", jp: "宙斯戰勝蓋亞最後王牌[[堤豐]]，才真正穩固奧林帕斯永恆統治。", zh: "埃特納火山噴發被視為堤豐在底下的怒吼。" },
            { badge: "悲壯北歐", title: "北歐：索爾死戰耶夢加得", color: "#4338CA", pattern: "give", dir: "right", highlight: "right", leftActor: "雷神索爾", leftRole: "雷神之錘", rightActor: "耶夢加得", rightRole: "塵世巨蟒", arrowText: "同歸於盡", arrowSub: "九步毒發", caption: "五大神話中最悲壯的屠龍結局", jp: "索爾擊碎巨蟒頭顱卻也因劇毒陣亡，展現[[明知必死仍捍衛世界]]的維京精神。", zh: "屠龍不必毫髮無傷，勇於迎戰本身就是最高榮耀。" }
          ]
        }
      }
    ]
  }
};
