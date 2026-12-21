// 5 Visual SVG Genealogy & Relationship Graphs (GRK, NOR, CEL, EGY, MES)
// Edge kinds: "child" (實線箭頭：生出/血緣), "spouse" (綠虛線：夫妻/配偶/結拜), "conflict" (紅虛線箭頭：宿敵/弒父/對決)
window.MYTH_GENEALOGY_GRAPHS = {
  GRK: {
    id: "GRK",
    cardId: "GRK-01",
    icon: "🏛️",
    title: "希臘與羅馬神話：四代神譜與核心人物關係圖",
    subtitle: "一次看懂「原初神 → 泰坦舊神 → 奧林帕斯三兄弟 → 下一代主神」誰生了誰、誰推翻了誰！",
    height: 520,
    tiers: [
      { y: 20, h: 78, label: "原初神" },
      { y: 122, h: 86, label: "泰坦代" },
      { y: 232, h: 108, label: "三巨頭" },
      { y: 364, h: 136, label: "主神代" }
    ],
    nodes: [
      // Tier 1: Primordial
      { id: "chaos", x: 145, y: 58, w: 128, h: 48, name: "卡俄斯 Chaos", sub: "原初虛空裂隙", fill: "#F1F5F9", stroke: "#475569" },
      { id: "gaia", x: 385, y: 58, w: 130, h: 48, name: "蓋亞（大地）", sub: "眾神之母", fill: "#ECFDF5", stroke: "#059669" },
      { id: "uranus", x: 625, y: 58, w: 140, h: 48, name: "烏拉諾斯（天）", sub: "第 1 代神王", fill: "#EFF6FF", stroke: "#1D4ED8" },

      // Tier 2: Titans
      { id: "cronus", x: 300, y: 165, w: 144, h: 48, name: "克洛諾斯（農神）", sub: "第 2 代神王・吞子", fill: "#FFF7ED", stroke: "#C2410C" },
      { id: "rhea", x: 520, y: 165, w: 126, h: 48, name: "瑞亞（時母）", sub: "調包石頭救宙斯", fill: "#FFF7ED", stroke: "#D97706" },
      { id: "aphrodite", x: 755, y: 165, w: 142, h: 48, name: "阿芙蘿黛蒂（維納斯）", sub: "烏拉諾斯血沫誕生", fill: "#FDF2F8", stroke: "#DB2777" },
      { id: "prometheus", x: 110, y: 165, w: 136, h: 48, name: "普羅米修斯", sub: "泰坦・盜火救人類", fill: "#FEF3C7", stroke: "#B45309" },

      // Tier 3: Olympian Big 3 + Sisters
      { id: "hades", x: 115, y: 285, w: 130, h: 50, name: "黑帝斯（冥王）", sub: "掌冥界・不列十二神", fill: "#F5F3FF", stroke: "#6D28D9" },
      { id: "demeter", x: 270, y: 285, w: 122, h: 50, name: "狄蜜特", sub: "農業與四季", fill: "#ECFDF5", stroke: "#15803D" },
      { id: "poseidon", x: 420, y: 285, w: 130, h: 50, name: "波賽頓（海王）", sub: "三叉戟・海洋地震", fill: "#EFF6FF", stroke: "#0284C7" },
      { id: "zeus", x: 585, y: 285, w: 140, h: 50, name: "宙斯（朱庇特）", sub: "第 3 代神王・雷霆", fill: "#DBEAFE", stroke: "#1D4ED8", bold: true },
      { id: "hera", x: 760, y: 285, w: 130, h: 50, name: "赫拉（天后）", sub: "婚姻與王后", fill: "#FCE7F3", stroke: "#BE185D" },

      // Tier 4: Second-Gen Olympians
      { id: "persephone", x: 185, y: 425, w: 132, h: 50, name: "泊瑟芬（冥后）", sub: "狄蜜特女・吃石榴籽", fill: "#F5F3FF", stroke: "#7C3AED" },
      { id: "athena", x: 350, y: 425, w: 130, h: 50, name: "雅典娜", sub: "宙斯頭顱誕生・智慧", fill: "#EFF6FF", stroke: "#2563EB" },
      { id: "apollo_artemis", x: 520, y: 425, w: 152, h: 50, name: "阿波羅 ＆ 阿提米絲", sub: "雙胞胎：光明與狩獵", fill: "#FFFBEB", stroke: "#D97706" },
      { id: "ares_heph", x: 705, y: 425, w: 146, h: 50, name: "阿瑞斯 ＆ 赫菲斯托斯", sub: "戰神 ＆ 火匠神", fill: "#FEF2F2", stroke: "#DC2626" },
      { id: "hermes", x: 520, y: 486, w: 290, h: 30, name: "＋ 赫密士（神使）、海克力斯（半神英雄）皆宙斯之子", sub: "", fill: "#F8FAFC", stroke: "#64748B" }
    ],
    edges: [
      { from: "chaos", to: "gaia", kind: "child", label: "自然湧現" },
      { from: "gaia", to: "uranus", kind: "child", label: "單性生出＆結為配偶" },
      { from: "gaia", to: "cronus", kind: "child", label: "生泰坦" },
      { from: "uranus", to: "aphrodite", kind: "child", label: "鮮血海沫" },
      { from: "cronus", to: "uranus", kind: "conflict", label: "鐮刀閹割奪權" },
      { from: "cronus", to: "rhea", kind: "spouse", label: "夫妻" },
      { from: "cronus", to: "hades", kind: "child" },
      { from: "cronus", to: "demeter", kind: "child" },
      { from: "cronus", to: "poseidon", kind: "child" },
      { from: "rhea", to: "zeus", kind: "child", label: "石頭調包救子" },
      { from: "rhea", to: "hera", kind: "child" },
      { from: "zeus", to: "cronus", kind: "conflict", label: "泰坦之戰推翻" },
      { from: "zeus", to: "hera", kind: "spouse", label: "兄妹夫妻" },
      { from: "zeus", to: "prometheus", kind: "conflict", label: "盜火懲罰" },
      { from: "demeter", to: "persephone", kind: "child", label: "母女" },
      { from: "hades", to: "persephone", kind: "spouse", label: "冥王夫妻" },
      { from: "zeus", to: "athena", kind: "child", label: "頭顱誕生" },
      { from: "zeus", to: "apollo_artemis", kind: "child", label: "與勒托生" },
      { from: "hera", to: "ares_heph", kind: "child", label: "與宙斯生" }
    ],
    tip: "防臉盲口訣：『烏拉諾斯 → 克洛諾斯 → 宙斯』是爺孫三代；黑帝斯、波賽頓、宙斯、赫拉、狄蜜特全都是克洛諾斯的親兄妹；雅典娜、阿波羅、阿提米絲、阿瑞斯、赫密士全都是宙斯的下一代！"
  },

  NOR: {
    id: "NOR",
    cardId: "NOR-01",
    icon: "❄️",
    title: "北歐神話：神族血緣、結拜與諸神黃昏宿命圖",
    subtitle: "徹底破除漫威誤解：看清「洛基是奧丁結拜兄弟（非索爾弟弟）」、「海拉是洛基之女（非奧丁女兒）」！",
    height: 510,
    tiers: [
      { y: 18, h: 78, label: "原初祖" },
      { y: 118, h: 102, label: "阿薩×華納" },
      { y: 244, h: 110, label: "核心神代" },
      { y: 378, h: 112, label: "魔子×末日" }
    ],
    nodes: [
      // Tier 1
      { id: "ymir", x: 175, y: 56, w: 154, h: 48, name: "尤彌爾（霜巨人祖）", sub: "冰火交融・屍身造天地", fill: "#F1F5F9", stroke: "#475569" },
      { id: "buri", x: 465, y: 56, w: 162, h: 48, name: "布里 → 包爾（神祖）", sub: "神牛舔冰誕生・娶巨人女", fill: "#EEF2FF", stroke: "#4338CA" },
      { id: "njord", x: 750, y: 56, w: 146, h: 48, name: "尼奧爾德（海神）", sub: "華納神族領袖・人質", fill: "#ECFDF5", stroke: "#059669" },

      // Tier 2
      { id: "loki", x: 175, y: 168, w: 152, h: 52, name: "洛基（詭計之神）", sub: "巨人血統・奧丁結拜兄弟", fill: "#FEF2F2", stroke: "#DC2626", bold: true },
      { id: "odin", x: 445, y: 168, w: 148, h: 52, name: "奧丁（眾神之父）", sub: "阿薩神王・獻眼求智", fill: "#E0E7FF", stroke: "#3730A3", bold: true },
      { id: "frigg", x: 615, y: 168, w: 122, h: 52, name: "弗麗嘉（天后）", sub: "婚姻與母愛", fill: "#FCE7F3", stroke: "#BE185D" },
      { id: "frey_freyja", x: 775, y: 168, w: 146, h: 52, name: "弗雷 ＆ 芙蕾雅", sub: "華納雙胞胎・豐饒愛戰", fill: "#ECFDF5", stroke: "#047857" },

      // Tier 3
      { id: "thor", x: 370, y: 298, w: 146, h: 52, name: "索爾（雷神）", sub: "奧丁＋大地嬌德之子", fill: "#DBEAFE", stroke: "#1D4ED8", bold: true },
      { id: "baldr", x: 545, y: 298, w: 136, h: 52, name: "巴德爾（光明神）", sub: "死於槲寄生・末日復活", fill: "#FFFBEB", stroke: "#D97706" },
      { id: "hodr", x: 705, y: 298, w: 124, h: 52, name: "霍德爾（盲神）", sub: "遭洛基騙射殺兄長", fill: "#F8FAFC", stroke: "#64748B" },
      { id: "tyr", x: 825, y: 298, w: 96, h: 52, name: "提爾", sub: "斷手戰神", fill: "#FFF7ED", stroke: "#C2410C" },

      // Tier 4: Loki's 3 Monster Children
      { id: "fenrir", x: 145, y: 432, w: 152, h: 52, name: "巨狼芬里爾", sub: "洛基之子・咬斷提爾手", fill: "#FEE2E2", stroke: "#B91C1C" },
      { id: "jorm", x: 350, y: 432, w: 164, h: 52, name: "塵世巨蟒耶夢加得", sub: "洛基之子・環繞中庭", fill: "#FEE2E2", stroke: "#B91C1C" },
      { id: "hel", x: 560, y: 432, w: 150, h: 52, name: "冥界女王海拉（Hel）", sub: "洛基之女・掌海爾海姆", fill: "#F3E8FF", stroke: "#7E22CE" },
      { id: "surtr", x: 760, y: 432, w: 142, h: 52, name: "火巨人蘇爾特", sub: "穆斯貝爾海姆・焚九界", fill: "#FFEDD5", stroke: "#EA580C" }
    ],
    edges: [
      { from: "odin", to: "ymir", kind: "conflict", label: "斬殺造天地" },
      { from: "buri", to: "odin", kind: "child", label: "祖孫血脈" },
      { from: "njord", to: "frey_freyja", kind: "child", label: "父與雙子" },
      { from: "odin", to: "loki", kind: "spouse", label: "滴血結拜兄弟！" },
      { from: "odin", to: "frigg", kind: "spouse", label: "夫妻" },
      { from: "odin", to: "thor", kind: "child", label: "與嬌德生" },
      { from: "frigg", to: "baldr", kind: "child" },
      { from: "frigg", to: "hodr", kind: "child" },
      { from: "loki", to: "baldr", kind: "conflict", label: "設計害死" },
      { from: "loki", to: "fenrir", kind: "child", label: "與女巨人安格爾伯達生" },
      { from: "loki", to: "jorm", kind: "child" },
      { from: "loki", to: "hel", kind: "child" },
      { from: "fenrir", to: "odin", kind: "conflict", label: "黃昏吞噬奧丁" },
      { from: "jorm", to: "thor", kind: "conflict", label: "黃昏同歸於盡" }
    ],
    tip: "防臉盲口訣：原典裡『洛基＝奧丁結拜兄弟（索爾的叔叔輩！）』；『芬里爾（狼）、耶夢加得（蛇）、海拉（冥后）』全都是洛基的三個孩子！"
  },

  CEL: {
    id: "CEL",
    cardId: "CEL-01",
    icon: "🍀",
    title: "凱爾特（愛爾蘭）神話：達努神族 × 弗摩爾 × 英雄庫胡林關係圖",
    subtitle: "看懂光明神盧格如何串起「達努神族、宿敵邪眼王巴羅爾、與半神英雄庫胡林」三代恩怨！",
    height: 490,
    tiers: [
      { y: 20, h: 92, label: "兩大陣營" },
      { y: 136, h: 92, label: "跨族聯姻" },
      { y: 252, h: 98, label: "全能新王" },
      { y: 374, h: 98, label: "英雄時代" }
    ],
    nodes: [
      // Tier 1
      { id: "dagda", x: 140, y: 66, w: 148, h: 50, name: "達格達（眾神之父）", sub: "達努神族・豐饒大鍋", fill: "#ECFDF5", stroke: "#047857" },
      { id: "nuada", x: 325, y: 66, w: 146, h: 50, name: "銀手王努阿達", sub: "達努初王・光輝之劍", fill: "#ECFDF5", stroke: "#059669" },
      { id: "morrigan", x: 515, y: 66, w: 142, h: 50, name: "摩莉甘（戰爭烏鴉）", sub: "命運與戰場女神", fill: "#F5F3FF", stroke: "#6D28D9" },
      { id: "balor", x: 745, y: 66, w: 158, h: 50, name: "邪眼王巴羅爾", sub: "弗摩爾海妖暴君", fill: "#FEE2E2", stroke: "#B91C1C", bold: true },

      // Tier 2
      { id: "cian", x: 380, y: 182, w: 142, h: 48, name: "基安（Cian）", sub: "達努神族・醫神之子", fill: "#D1FAE5", stroke: "#047857" },
      { id: "ethniu", x: 640, y: 182, w: 154, h: 48, name: "艾絲妮（Ethniu）", sub: "巴羅爾獨生女・囚玻璃塔", fill: "#FFE4E6", stroke: "#BE123C" },

      // Tier 3
      { id: "lugh", x: 460, y: 300, w: 184, h: 54, name: "全能光明神盧格（Lugh）", sub: "混血新王・樣樣精通者", fill: "#FEF3C7", stroke: "#D97706", bold: true },
      { id: "manannan", x: 185, y: 300, w: 156, h: 50, name: "海神瑪納南", sub: "異界守護者・盧格養父", fill: "#EFF6FF", stroke: "#0284C7" },
      { id: "deichtine", x: 725, y: 300, w: 148, h: 48, name: "黛赫提妮", sub: "阿爾斯特國王之妹", fill: "#F8FAFC", stroke: "#64748B" },

      // Tier 4
      { id: "scathach", x: 180, y: 424, w: 158, h: 50, name: "影之國女王斯卡哈", sub: "武術師父・贈死棘之槍", fill: "#F3E8FF", stroke: "#7E22CE" },
      { id: "cuchulainn", x: 460, y: 424, w: 176, h: 54, name: "庫胡林（庫蘭猛犬）", sub: "阿爾斯特無敵英雄・守蓋亞斯", fill: "#DCFCE7", stroke: "#15803D", bold: true },
      { id: "medb", x: 745, y: 424, w: 154, h: 50, name: "康諾特女王梅芙", sub: "奪牛長征記敵軍統帥", fill: "#FEE2E2", stroke: "#DC2626" }
    ],
    edges: [
      { from: "balor", to: "nuada", kind: "conflict", label: "邪眼擊殺銀手王" },
      { from: "balor", to: "ethniu", kind: "child", label: "父女（囚禁防預言）" },
      { from: "cian", to: "ethniu", kind: "spouse", label: "潛入玻璃塔相戀" },
      { from: "cian", to: "lugh", kind: "child", label: "達努父血" },
      { from: "ethniu", to: "lugh", kind: "child", label: "弗摩爾母血" },
      { from: "manannan", to: "lugh", kind: "spouse", label: "救起撫養" },
      { from: "lugh", to: "balor", kind: "conflict", label: "外孫一石擊穿邪眼！" },
      { from: "lugh", to: "cuchulainn", kind: "child", label: "神血生父" },
      { from: "deichtine", to: "cuchulainn", kind: "child", label: "人間生母" },
      { from: "scathach", to: "cuchulainn", kind: "spouse", label: "傳授武藝＆死棘之槍" },
      { from: "cuchulainn", to: "medb", kind: "conflict", label: "獨守河口抗大軍" },
      { from: "morrigan", to: "cuchulainn", kind: "conflict", label: "愛恨交織・烏鴉見證其死" }
    ],
    tip: "防臉盲口訣：『巴羅爾 → 艾絲妮 → 盧格 → 庫胡林』是一條貫穿神話與英雄時代的四代直線！盧格殺死外祖父巴羅爾，又生下大英雄庫胡林。"
  },

  EGY: {
    id: "EGY",
    cardId: "EGY-01",
    icon: "🏺",
    title: "古埃及神話：赫里奧波里斯九柱神與法老王權關係圖",
    subtitle: "記住『女天努特 × 男地蓋布』，一路看懂四代九柱神如何演變成歐西里斯復活與荷魯斯復仇！",
    height: 510,
    tiers: [
      { y: 16, h: 74, label: "第 1 代" },
      { y: 110, h: 74, label: "第 2 代" },
      { y: 204, h: 74, label: "第 3 代" },
      { y: 298, h: 88, label: "第 4 代" },
      { y: 408, h: 86, label: "第 5 代" }
    ],
    nodes: [
      // Tier 1
      { id: "nun", x: 185, y: 52, w: 138, h: 44, name: "原水努恩（Nun）", sub: "混沌黑暗原初之水", fill: "#F1F5F9", stroke: "#475569" },
      { id: "ra", x: 455, y: 52, w: 172, h: 46, name: "阿圖姆—拉（太陽神）", sub: "九柱神之首・創世太陽", fill: "#FEF3C7", stroke: "#D97706", bold: true },
      { id: "apep", x: 750, y: 52, w: 154, h: 46, name: "巨蛇阿佩普（Apophis）", sub: "極致混沌・夜襲太陽船", fill: "#FEE2E2", stroke: "#B91C1C" },

      // Tier 2
      { id: "shu", x: 335, y: 146, w: 144, h: 44, name: "舒（空氣與光）", sub: "伸手撐開天地", fill: "#EFF6FF", stroke: "#0284C7" },
      { id: "tefnut", x: 575, y: 146, w: 144, h: 44, name: "泰芙努特（濕氣）", sub: "母獅頭・水氣秩序", fill: "#EFF6FF", stroke: "#0284C7" },

      // Tier 3
      { id: "geb", x: 335, y: 240, w: 152, h: 46, name: "蓋布（大地・男性！）", sub: "綠色皮膚躺臥下方", fill: "#ECFDF5", stroke: "#059669" },
      { id: "nut", x: 575, y: 240, w: 158, h: 46, name: "努特（天空・女性！）", sub: "星辰拱身・日吞晨生", fill: "#EEF2FF", stroke: "#4338CA" },

      // Tier 4: The 4 Siblings
      { id: "osiris", x: 150, y: 342, w: 146, h: 50, name: "歐西里斯（冥王）", sub: "初代神王・第一具木乃伊", fill: "#DCFCE7", stroke: "#15803D", bold: true },
      { id: "isis", x: 350, y: 342, w: 138, h: 50, name: "伊西斯（魔法后）", sub: "尋屍復活丈夫", fill: "#FCE7F3", stroke: "#BE185D" },
      { id: "set", x: 560, y: 342, w: 148, h: 50, name: "賽特（沙漠風暴）", sub: "篡位殺兄・夜護太陽船", fill: "#FEE2E2", stroke: "#DC2626", bold: true },
      { id: "nephthys", x: 760, y: 342, w: 146, h: 50, name: "奈芙蒂斯（哀悼）", sub: "助姊尋屍・暗生阿努比斯", fill: "#F5F3FF", stroke: "#6D28D9" },

      // Tier 5
      { id: "horus", x: 250, y: 452, w: 170, h: 50, name: "荷魯斯（鷹頭天空王）", sub: "奪回王權・在位法老化身", fill: "#FEF3C7", stroke: "#B45309", bold: true },
      { id: "anubis", x: 545, y: 452, w: 162, h: 50, name: "阿努比斯（胡狼頭）", sub: "防腐之神・真理大廳秤心", fill: "#F1F5F9", stroke: "#334155" },
      { id: "thoth", x: 765, y: 452, w: 142, h: 50, name: "托特（朱鷺智慧神）", sub: "修好荷魯斯之眼・審判書記", fill: "#EFF6FF", stroke: "#1D4ED8" }
    ],
    edges: [
      { from: "nun", to: "ra", kind: "child", label: "升起創世丘" },
      { from: "ra", to: "apep", kind: "conflict", label: "每晚太陽船死戰" },
      { from: "ra", to: "shu", kind: "child" },
      { from: "ra", to: "tefnut", kind: "child" },
      { from: "shu", to: "tefnut", kind: "spouse", label: "夫妻" },
      { from: "shu", to: "geb", kind: "child" },
      { from: "tefnut", to: "nut", kind: "child" },
      { from: "geb", to: "nut", kind: "spouse", label: "夫妻" },
      { from: "geb", to: "osiris", kind: "child" },
      { from: "geb", to: "isis", kind: "child" },
      { from: "nut", to: "set", kind: "child" },
      { from: "nut", to: "nephthys", kind: "child" },
      { from: "osiris", to: "isis", kind: "spouse", label: "兄妹夫妻" },
      { from: "set", to: "nephthys", kind: "spouse", label: "兄妹夫妻" },
      { from: "set", to: "osiris", kind: "conflict", label: "分屍篡位" },
      { from: "set", to: "apep", kind: "conflict", label: "船頭刺巨蛇！" },
      { from: "osiris", to: "horus", kind: "child", label: "復活生子" },
      { from: "isis", to: "horus", kind: "child" },
      { from: "horus", to: "set", kind: "conflict", label: "八十年王位復仇" },
      { from: "nephthys", to: "anubis", kind: "child", label: "與歐西里斯生（主流版）" }
    ],
    tip: "防臉盲口訣：九柱神＝拉(1)＋舒・泰芙努特(2)＋蓋布・努特(2)＋歐西里斯・伊西斯・賽特・奈芙蒂斯(4)＝正好 9 位！下一代『荷魯斯』接管人間王位，『阿努比斯』掌管木乃伊與秤心。"
  },

  MES: {
    id: "MES",
    cardId: "MES-02",
    icon: "🧱",
    title: "美索不達米亞神譜：蘇美／巴比倫眾神與史詩人物關係圖",
    subtitle: "一次分清『原初雙水 → 至高三巨頭 → 馬爾杜克／伊絲塔／沙瑪什 → 吉爾伽美什』的上下代與對立關係！",
    height: 500,
    tiers: [
      { y: 18, h: 78, label: "原初雙水" },
      { y: 120, h: 88, label: "三巨頭" },
      { y: 232, h: 108, label: "城邦主神" },
      { y: 364, h: 114, label: "英雄史詩" }
    ],
    nodes: [
      // Tier 1
      { id: "apsu", x: 260, y: 56, w: 162, h: 48, name: "阿勃祖（原初淡水）", sub: "遭恩基先發制人斬殺", fill: "#EFF6FF", stroke: "#0284C7" },
      { id: "tiamat", x: 580, y: 56, w: 176, h: 48, name: "提亞馬特（原初鹹海）", sub: "生十一魔獸・遭劈屍造天地", fill: "#FEE2E2", stroke: "#B91C1C", bold: true },

      // Tier 2
      { id: "anu", x: 420, y: 162, w: 146, h: 48, name: "安努（至高天神）", sub: "天庭議會名義領袖", fill: "#EEF2FF", stroke: "#4338CA" },
      { id: "enlil", x: 200, y: 162, w: 156, h: 48, name: "恩利爾（風暴主神）", sub: "掌命運泥板・嫌吵發洪水", fill: "#FFF7ED", stroke: "#C2410C" },
      { id: "enki", x: 660, y: 162, w: 168, h: 48, name: "恩基／伊亞（智慧水神）", sub: "偷洩密救人類・造人", fill: "#ECFDF5", stroke: "#047857", bold: true },

      // Tier 3
      { id: "nanna", x: 140, y: 285, w: 140, h: 50, name: "南納／辛（月神）", sub: "烏爾城守護神", fill: "#F8FAFC", stroke: "#475569" },
      { id: "shamash", x: 320, y: 285, w: 150, h: 50, name: "烏圖／沙瑪什", sub: "太陽與司法・頒漢摩拉比法典", fill: "#FFFBEB", stroke: "#D97706" },
      { id: "inanna", x: 505, y: 285, w: 156, h: 50, name: "伊南娜／伊絲塔", sub: "金星愛與戰女神・下冥界", fill: "#FDF2F8", stroke: "#DB2777", bold: true },
      { id: "ereshkigal", x: 690, y: 285, w: 150, h: 50, name: "艾蕾什基伽勒", sub: "伊南娜之姊・冥界女王", fill: "#F5F3FF", stroke: "#6D28D9" },
      { id: "marduk", x: 820, y: 162, w: 112, h: 48, name: "馬爾杜克", sub: "巴比倫新神王", fill: "#FEF3C7", stroke: "#B45309", bold: true },

      // Tier 4: Epic Heroes
      { id: "gilgamesh", x: 250, y: 422, w: 168, h: 52, name: "吉爾伽美什（烏魯克王）", sub: "2/3 神血・追尋永生失敗", fill: "#FFEDD5", stroke: "#9A3412", bold: true },
      { id: "enkidu", x: 485, y: 422, w: 152, h: 52, name: "恩奇杜（泥造野人）", sub: "生死摯友・替罪病死", fill: "#DCFCE7", stroke: "#15803D" },
      { id: "utnapishtim", x: 730, y: 422, w: 170, h: 52, name: "烏特納比什提姆", sub: "大洪水方舟老祖・唯一永生", fill: "#E0F2FE", stroke: "#0369A1" }
    ],
    edges: [
      { from: "apsu", to: "tiamat", kind: "spouse", label: "原初雙水交融" },
      { from: "enki", to: "apsu", kind: "conflict", label: "先發制人斬殺" },
      { from: "anu", to: "enlil", kind: "child" },
      { from: "anu", to: "enki", kind: "child" },
      { from: "enki", to: "marduk", kind: "child", label: "父子" },
      { from: "marduk", to: "tiamat", kind: "conflict", label: "斬殺劈屍登基！" },
      { from: "enlil", to: "nanna", kind: "child", label: "父子" },
      { from: "nanna", to: "shamash", kind: "child" },
      { from: "nanna", to: "inanna", kind: "child", label: "兄妹" },
      { from: "inanna", to: "ereshkigal", kind: "conflict", label: "下冥界奪權遭剝衣" },
      { from: "gilgamesh", to: "enkidu", kind: "spouse", label: "生死摯友" },
      { from: "inanna", to: "gilgamesh", kind: "conflict", label: "求婚遭拒派天牛" },
      { from: "enki", to: "utnapishtim", kind: "spouse", label: "蘆葦牆洩密救方舟" },
      { from: "gilgamesh", to: "utnapishtim", kind: "spouse", label: "遠征求永生" }
    ],
    tip: "防臉盲口訣：蘇美名／巴比倫名對照記 3 組就通——『恩基＝伊亞（好人智神，生出新神王馬爾杜克）』、『烏圖＝沙瑪什（太陽司法）』、『伊南娜＝伊絲塔（愛戰女神，姊姊是冥后）』！"
  }
};
