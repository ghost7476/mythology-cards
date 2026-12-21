// Reference Toolbox Database:
// 1. pantheonMatrix — Cross-Mythology Deity Roles Comparison
// 2. cosmosCompare — 6 Traditions Worldview & Afterlife Matrix
// 3. sourcesTimeline — Primary Mythological Texts Chronology
window.MYTH_REFERENCE_DB = {
  pantheonMatrix: [
    {
      cat: "sky",
      role: "⚡ 天空・雷霆・神王",
      greek: "宙斯（Zeus）",
      roman: "朱庇特（Jupiter）",
      norse: "奧丁（神王）／索爾（雷神）",
      celtic: "達格達（眾神之父）／塔拉尼斯（雷）",
      egypt: "阿蒙—拉（至高神）／荷魯斯（天空）",
      meso: "安努（天）／恩利爾→馬爾杜克（風暴王權）",
      link: "motifs.html#GOD/MOT-05"
    },
    {
      cat: "sun",
      role: "☀️ 太陽・光明・正義",
      greek: "赫利俄斯 → 阿波羅",
      roman: "索爾（Sol）→ 阿波羅",
      norse: "蘇爾（Sól，女神）／巴德爾（光明）",
      celtic: "盧格（Lugh，全能光明神）",
      egypt: "拉（Ra）／凱布利／阿頓",
      meso: "烏圖／沙瑪什（太陽與司法）",
      link: "motifs.html#GOD/MOT-06"
    },
    {
      cat: "sea",
      role: "🌊 海洋・水域・風暴",
      greek: "波賽頓（Poseidon）",
      roman: "尼普頓（Neptune）",
      norse: "尼奧爾德（海）／艾吉爾（深海）",
      celtic: "瑪納南（Manannán mac Lir）",
      egypt: "努恩（原水）／哈比（尼羅河氾濫）",
      meso: "恩基／伊亞（淡水智慧）／提亞馬特（鹹海）",
      link: "index.html#GRK/GRK-02"
    },
    {
      cat: "war",
      role: "⚔️ 戰爭・武勇・戰略",
      greek: "雅典娜（戰略）／阿瑞斯（狂暴）",
      roman: "瑪爾斯（護國戰神）／密涅瓦",
      norse: "奧丁／提爾（勇氣）／芙蕾雅",
      celtic: "摩莉甘（戰爭烏鴉）／努阿達",
      egypt: "塞赫邁特（母獅）／蒙圖／荷魯斯",
      meso: "伊南娜／伊絲塔／尼努爾塔",
      link: "motifs.html#GOD/MOT-07"
    },
    {
      cat: "love",
      role: "💘 愛・美・豐饒・生育",
      greek: "阿芙蘿黛蒂（Aphrodite）",
      roman: "維納斯（Venus）",
      norse: "芙蕾雅（Freyja）／弗雷（豐饒）",
      celtic: "安格斯（愛）／布莉姬（生育詩歌）",
      egypt: "哈索爾（愛與樂）／伊西斯／巴斯特",
      meso: "伊南娜／伊絲塔（金星愛與戰）",
      link: "motifs.html#GOD/MOT-07"
    },
    {
      cat: "wisdom",
      role: "🦉 智慧・文字・工藝",
      greek: "雅典娜（智慧）／赫菲斯托斯（鍛造）",
      roman: "密涅瓦（工藝）／伏爾甘（火匠）",
      norse: "奧丁（符文）／密米爾／矮人巧匠",
      celtic: "盧格（全能）／奧格瑪（文字）／戈布紐（鍛造）",
      egypt: "托特（朱鷺文字智慧）／普塔（工藝創世）",
      meso: "恩基（智慧工藝）／納布（書記之神）",
      link: "index.html#NOR/NOR-04"
    },
    {
      cat: "death",
      role: "💀 冥界・死亡・審判",
      greek: "黑帝斯（Hades）／泊瑟芬",
      roman: "普魯托（Pluto）／奧庫斯",
      norse: "海拉（Hel）／奧丁（英靈殿）",
      celtic: "唐恩（Donn）／異界諸王（無懲罰地獄）",
      egypt: "歐西里斯（冥王）／阿努比斯（秤心引路）",
      meso: "艾蕾什基伽勒（冥后）／內爾伽勒（瘟疫死神）",
      link: "motifs.html#UND/MOT-09"
    },
    {
      cat: "trickster",
      role: "🎭 詭計・混亂・邊界使者",
      greek: "赫密士（信使小偷）／普羅米修斯",
      roman: "墨丘利（Mercury，商旅信使）",
      norse: "洛基（Loki，變形詭計之神）",
      celtic: "布里克留（挑撥舌毒）／瑪納南（幻術）",
      egypt: "賽特（沙漠混亂＋太陽船保鑣）",
      meso: "恩基（巧鑽漏洞護人類）",
      link: "motifs.html#GOD/MOT-08"
    },
    {
      cat: "fate",
      role: "🧵 命運・宇宙秩序・時間",
      greek: "命運三女神摩伊賴（Moirai）／涅墨西斯",
      roman: "帕耳開（Parcae）／福爾圖娜",
      norse: "諾倫三女神（烏爾德、薇兒丹蒂、詩寇蒂）",
      celtic: "摩莉甘（戰場命運）／蓋亞斯禁忌法則",
      egypt: "瑪特（Ma'at，真理羽毛與宇宙平衡）",
      meso: "命運泥板（Me／Tablet of Destinies）",
      link: "index.html#GRK/GRK-08"
    },
    {
      cat: "earth",
      role: "🌾 大地・農業・四季",
      greek: "蓋亞（大地）／狄蜜特（農業四季）",
      roman: "泰盧斯（地）／刻瑞斯（Ceres，穀物字源）",
      norse: "嬌德（大地）／西芙（金髮麥穗）／弗雷",
      celtic: "達努（大地河母）／科爾努諾斯（鹿角自然神）",
      egypt: "蓋布（男大地神）／歐西里斯（再生農耕）",
      meso: "寧胡爾薩格（大地母神）／杜木茲（牧神四季）",
      link: "index.html#EGY/EGY-01"
    },
    {
      cat: "moon",
      role: "🌙 月亮・狩獵・荒野",
      greek: "阿提米絲（狩獵與月）／塞勒涅",
      roman: "黛安娜（Diana）／露娜（Luna）",
      norse: "瑪尼（Máni，男月神）／絲卡蒂（冬山狩獵）",
      celtic: "凱爾特荒野女神（艾波娜馬神／芙莉達絲）",
      egypt: "孔蘇（月神）／托特（月曆）",
      meso: "南納／辛（Sin，烏爾月神）",
      link: "index.html#GRK/GRK-02"
    },
    {
      cat: "dragon",
      role: "🐉 原初海怪・末日巨龍",
      greek: "堤豐（百頭怪）／九頭蛇海德拉",
      roman: "同希臘（堤豐鎮壓於埃特納火山）",
      norse: "耶夢加得（塵世巨蟒）／芬里爾／尼德霍格",
      celtic: "弗摩爾海妖王巴羅爾（邪眼）／威爾斯紅白雙龍",
      egypt: "阿佩普（混沌巨蛇）／吞噬獸阿米特",
      meso: "提亞馬特（鹹海母神）／迦南洛坦（利維坦）",
      link: "motifs.html#REL/MOT-15"
    }
  ],

  cosmosCompare: [
    {
      system: "🏛️ 希臘與羅馬",
      creation: "卡俄斯虛空自然湧現 → 三代神王弒父更迭確立秩序",
      worldModel: "奧林帕斯山（天）× 地中海人間 × 地下冥界與塔耳塔洛斯",
      deityNature: "高度擬人化大家族（希臘重人性悲劇；羅馬重帝國法制）",
      afterlife: "口含銀幣渡河 → 三王審判分流（極樂淨土／水仙平原／深淵）",
      eschatology: "黃金到黑鐵五時代退化論（無全面宇宙重生敘事）",
      keyword: "Hubris（傲慢）× 命運絲線 × 人文悲劇",
      link: "index.html#GRK/GRK-01"
    },
    {
      system: "❄️ 北歐神話",
      creation: "冰火交融於金倫加鴻溝 → 奧丁三兄弟斬尤彌爾以屍造天地",
      worldModel: "參天梣樹「世界樹（Yggdrasil）」支撐上中下九大世界",
      deityNature: "非全能永生、會流血戰死的悲劇武士神族",
      afterlife: "看死法分流：戰死進英靈殿／芙蕾雅草地，老病歸海拉冥界",
      eschatology: "諸神黃昏（Ragnarök）：眾神全亡、烈火焚界後新綠地重生",
      keyword: "悲壯宿命 × 榮譽名聲 × 循環重生",
      link: "index.html#NOR/NOR-02"
    },
    {
      system: "🍀 凱爾特神話",
      creation: "因德魯伊禁文字而失傳；愛爾蘭以「六次登島史」取代創世",
      worldModel: "地表人間與平行奇幻「異界（常青島／地下仙丘）」薄霧相隔",
      deityNature: "達努神族退隱地底化為高貴精靈（Aos Sí），充滿自然魔幻",
      afterlife: "無懲罰地獄！死後赴青春永駐的平行異界，並伴隨輪迴轉世",
      eschatology: "四季火節自然循環（無終末審判或滅世預言）",
      keyword: "Geas（蓋亞斯禁忌）× 平行異界 × 自然輪迴",
      link: "index.html#CEL/CEL-01"
    },
    {
      system: "🏺 古埃及神話",
      creation: "原初之水努恩升起土丘 → 阿圖姆—拉演化赫里奧波里斯九柱神",
      worldModel: "天空女神努特拱起穹蒼 × 男性大地蓋布 × 地下杜阿特冥界",
      deityNature: "獸頭人身視覺神學符號，神格可動態融合（如阿蒙—拉）",
      afterlife: "持《亡靈之書》過關 → 瑪特之羽秤心 → 過關進蘆葦原／失敗遭抹除",
      eschatology: "著重每日太陽船擊退阿佩普，維持宇宙秩序永不墜落",
      keyword: "Ma'at（真理秩序）vs Isfet（混沌）",
      link: "index.html#EGY/EGY-07"
    },
    {
      system: "🧱 美索不達米亞",
      creation: "《埃努瑪·埃利什》：馬爾杜克斬提亞馬特劈屍造天地、叛神血造苦力人",
      worldModel: "穹蒼天庭 × 兩河城邦與金字形神塔（Ziggurat）× 地下不歸之地",
      deityNature: "宛如城邦議會、喜怒無常且高不可攀的威嚴統治者",
      afterlife: "無差別灰暗陰間（埃爾卡拉），亡靈長鳥羽吃塵土喝泥水",
      eschatology: "著重現世城邦興衰與洪災記憶，極度重視占星避禍",
      keyword: "凡人必死 × 城邦神權 × 屠龍建序",
      link: "index.html#MES/MES-01"
    },
    {
      system: "📜 亞伯拉罕傳統",
      creation: "獨一神超越自然「以話語和平造世」，全體男女具神的形像",
      worldModel: "受造天地萬物皆為神的宇宙聖殿（自然界徹底去神格化）",
      deityNature: "絕對超越、公義慈愛、拒絕偶像雕刻的立約獨一真神",
      afterlife: "發展出死人復活、終末公義大審判與永恆新天新地",
      eschatology: "線性救贖歷史：有起點、有立約方向、終極必勝與更新",
      keyword: "去神話化 × 線性歷史 × 倫理立約",
      link: "index.html#MES/MES-06"
    }
  ],

  sourcesTimeline: [
    { era: "約 BC 2400", sys: "EGY", sysLabel: "🏺 古埃及", work: "《金字塔銘文（Pyramid Texts）》", desc: "人類現存最古老的宗教喪葬文獻，刻於古王國法老金字塔內牆，記載九柱神與法老升天咒語。", link: "index.html#EGY/EGY-01" },
    { era: "約 BC 2100", sys: "MES", sysLabel: "🧱 美索不達米亞", work: "蘇美《吉爾伽美什》詩歌與《伊南娜下冥界》", desc: "刻於泥板上的最早英雄史詩與下冥界原型文本，奠定兩河流域千年的文學傳統。", link: "index.html#MES/MES-03" },
    { era: "約 BC 1800–1600", sys: "MES", sysLabel: "🧱 美索不達米亞", work: "古巴比倫《阿特拉哈西斯》與《漢摩拉比法典》", desc: "完整記載眾神嫌人太吵發大洪水與恩基洩密；法典頂端銘刻太陽神沙瑪什授法。", link: "index.html#MES/MES-04" },
    { era: "約 BC 1550 起", sys: "EGY", sysLabel: "🏺 古埃及", work: "新王國《亡靈之書（Book of the Dead）》", desc: "第 125 章詳載 42 條否定懺悔與阿努比斯瑪特之羽秤心審判，代表卷軸為《阿尼紙草卷》。", link: "index.html#EGY/EGY-04" },
    { era: "約 BC 1400–1200", sys: "MES", sysLabel: "🧱 迦南／兩河", work: "敘利亞《烏加里特泥板（巴力循環）》", desc: "1929 年出土，重現風暴神巴力斬海怪雅姆、死於莫特又復活的迦南神話原貌。", link: "index.html#MES/MES-05" },
    { era: "約 BC 1200", sys: "MES", sysLabel: "🧱 美索不達米亞", work: "《埃努瑪·埃利什》與標準版 12 泥板《吉爾伽美什》", desc: "巴比倫新年慶典朗誦的馬爾杜克創世史詩，以及尼尼微圖書館出土的完整大洪水方舟章節。", link: "index.html#MES/MES-01" },
    { era: "約 BC 1000–500", sys: "MES", sysLabel: "📜 亞伯拉罕", work: "希伯來聖經《創世記》與先知書成書脈絡", desc: "在古代近東文化語境中完成徹底的去神話化創世、彩虹永約與倫理一神論宣告。", link: "index.html#MES/MES-06" },
    { era: "約 BC 800–700", sys: "GRK", sysLabel: "🏛️ 古希臘", work: "荷馬《伊利亞德》《奧德賽》與赫西俄德《神譜》", desc: "奠定整個西方神話與文學根基：三代神王更迭、普羅米修斯、特洛伊十年戰火與奧德修斯返鄉。", link: "index.html#GRK/GRK-01" },
    { era: "BC 5 世紀", sys: "GRK", sysLabel: "🏛️ 古希臘", work: "雅典三大悲劇家（《被縛的普羅米修斯》《伊底帕斯王》）", desc: "將神話昇華為探討命運、傲慢（Hubris）與人性尊嚴的殿堂級悲劇藝術。", link: "index.html#GRK/GRK-08" },
    { era: "BC 300–AD 95", sys: "MES", sysLabel: "📜 兩約之間", work: "《但以理書》《以諾一書》與《啟示錄》", desc: "天啟文學大爆發，確立天使長命名、守望天使墮落傳說與線性終末審判異象。", link: "index.html#MES/MES-07" },
    { era: "BC 19–AD 8", sys: "GRK", sysLabel: "🏛️ 古羅馬", work: "維吉爾《埃涅阿斯紀》與奧維德《變形記》", desc: "完成希臘神話的羅馬轉譯與帝國化重塑，成為文藝復興畫家與歐洲文學最常引用的標準版。", link: "index.html#GRK/GRK-03" },
    { era: "約 10–12 世紀", sys: "CEL", sysLabel: "🍀 凱爾特", work: "愛爾蘭《褐牛之書（奪牛長征記）》與《愛爾蘭入侵記》", desc: "由中世紀愛爾蘭修道士搶救性抄錄，完整保存達努神族四神器與庫胡林蓋亞斯悲歌。", link: "index.html#CEL/CEL-01" },
    { era: "約 12–13 世紀", sys: "CEL", sysLabel: "🍀 威爾斯凱爾特", work: "威爾斯《馬比諾吉昂（Mabinogion）》", desc: "收錄最早的凱爾特豪傑版亞瑟王、復活魔鍋與異界傳奇，孕育中世紀騎士與聖杯文學。", link: "index.html#CEL/CEL-06" },
    { era: "約 AD 1220–1270", sys: "NOR", sysLabel: "❄️ 北歐冰島", work: "斯諾里《散文埃達》與《詩體埃達（皇家手稿）》", desc: "在北歐基督教化後於冰島搶救保存下來的維京口傳神話總庫，涵蓋冰火創世、九界與諸神黃昏。", link: "index.html#NOR/NOR-07" }
  ]
};
