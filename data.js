window.GARDEN_ATLAS = {
  title: "一座園林的家族記憶",
  subtitle: "譜牒視野下盧廉若公園的建構、流散與存續（1870–2025）",
  minYear: 1870,
  maxYear: 2025,
  defaultYear: 1925,
  baseMap: {
    image: "macau-fixed-base",
    title: "澳門半島地形圖",
    note: "全時段共用一幅多級地形底圖；每次僅顯示該時期對應園界與事件點位。邊界為研究疊合，不作測繪引用。",
    bounds: [113.510, 22.180, 113.600, 22.223],
    regionBounds: [112.25, 22.10, 114.45, 23.25],
    tileUrl: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
    credit: "Tiles © Esri — Esri, DeLorme, NAVTEQ"
  },
  categories: {
    family: { label: "家族與譜牒", short: "譜", color: "#7d5944" },
    garden: { label: "園景營建", short: "園", color: "#2f6650" },
    property: { label: "產權與使用", short: "地", color: "#b35c43" },
    heritage: { label: "遺產化", short: "遺", color: "#b28734" }
  },
  periods: [
    {
      from: 1870,
      to: 1903,
      title: "園址奠基",
      label: "1870—1903",
      argument: "龍田村的農地先被買下，園林尚不是已經完成的建築總體。",
      plan: "plan-1925",
      planTitle: "1925 私園研究重繪總平面",
      planCaption: "用於查看園內空間結構；不能反推 1870 年的地物。"
    },
    {
      from: 1904,
      to: 1911,
      title: "動工營園",
      label: "1904—1911",
      argument: "園地從購得的地塊轉入持續營建，池亭竹石漸次成形。",
      plan: "plan-1925",
      planTitle: "私園時期研究重繪總平面",
      planCaption: "據歷史地圖、1960 年代記錄與現場研究重繪。"
    },
    {
      from: 1912,
      to: 1926,
      title: "園林鼎盛",
      label: "1912—1926",
      argument: "春草堂接待孫中山，池橋廳堂與假山構成家族交往和身份展示的空間。",
      plan: "plan-1925",
      planTitle: "1925 私園研究重繪總平面",
      planCaption: "對應園景全部建成的時點，底圖依據見來源說明。"
    },
    {
      from: 1927,
      to: 1937,
      title: "家族轉折",
      label: "1927—1937",
      argument: "盧廉若去世後，宅園由盛轉衰，產權開始進入分割與讓渡階段。",
      plan: "plan-1925",
      planTitle: "私園後期總平面參照",
      planCaption: "用於比較整體園界與後來公共園林邊界。"
    },
    {
      from: 1938,
      to: 1972,
      title: "校園與記憶記錄",
      label: "1938—1972",
      argument: "花園被學校租用、購買，舊園由家族空間轉化為校園與城市記認對象。",
      plan: "plan-1925",
      planTitle: "私園後期總平面參照",
      planCaption: "公開版不轉載未獲明確公開授權的出版物附圖；此處以私園研究重繪平面作結構參照。"
    },
    {
      from: 1973,
      to: 1991,
      title: "購園與開放",
      label: "1973—1991",
      argument: "政府購入後花園、修復並開放，園地第一次以公共公園身份穩定下來。",
      plan: "plan-2026",
      planTitle: "公共園林研究重繪總平面",
      planCaption: "用於查看公園內部的當代空間關係。"
    },
    {
      from: 1992,
      to: 2011,
      title: "遺產展示",
      label: "1992—2011",
      argument: "公園進入八景、專題陳列與遺產展示語境，家族記憶被重新公共化。",
      plan: "plan-2026",
      planTitle: "公共園林研究重繪總平面",
      planCaption: "用於查看公園內部的當代空間關係。"
    },
    {
      from: 2012,
      to: 2025,
      title: "家族記憶陳列",
      label: "2012—2025",
      argument: "養心堂的家族專題陳列與茶文化館並置，家族記憶被納入當代公共文化展示。",
      plan: "plan-2026",
      planTitle: "公共園林研究重繪總平面",
      planCaption: "用於查看公園內部的當代空間關係。"
    }
  ],
  events: [
    {
      id: "purchase-1870",
      year: 1870,
      date: "1870",
      category: "garden",
      evidence: "A",
      title: "購得龍田村園址，園名娛園",
      placeId: "garden",
      person: "盧華紹（盧九）",
      summary: "盧華紹購入龍田村一片土地，作為娛園的起點。此時是園地形成，而非1925年式完整園林的竣工。",
      sourceId: "sm008"
    },
    {
      id: "lianruo-born",
      year: 1878,
      date: "1878",
      category: "family",
      evidence: "B",
      title: "盧廉若出生",
      placeId: "lu-residence",
      person: "盧廉若",
      summary: "盧廉若（諱鴻翔）出生於盧華紹家族。正式傳記資料與譜牒此後共同構成人物信息。",
      sourceId: "shao2021"
    },
    {
      id: "mansion-1889",
      year: 1889,
      date: "約 1889",
      category: "garden",
      evidence: "B",
      title: "盧家大屋約落成",
      placeId: "lu-residence",
      person: "盧華紹（盧九）",
      summary: "今日培正中學行政樓所屬的盧家私邸，是娛園的主建築與居住核心。",
      sourceId: "tourism"
    },
    {
      id: "honors-1897",
      year: 1897,
      date: "1897-04",
      category: "family",
      evidence: "B",
      title: "盧氏四代獲覃恩封贈",
      placeId: null,
      placeText: "族譜所載家族事務，非園址現場",
      person: "盧華紹家族",
      summary: "族譜制誥載光緒二十三年四月二十日、二十三日覃恩，盧華紹一系曾祖盧芳翰、祖盧英喆、父盧位配及盧華紹本人四代獲封贈。",
      sourceId: "genealogy"
    },
    {
      id: "honor-1901",
      year: 1901,
      date: "1901-09-16",
      category: "family",
      evidence: "B",
      title: "李鴻章奏獎盧華紹以道員分發廣西補用",
      placeId: null,
      placeText: "族譜所載跨地政治事務，非園址現場",
      person: "盧華紹、李鴻章",
      summary: "族譜制誥載直隸總督李鴻章於光緒二十七年九月十六日奏獎盧華紹，理由包括報效順直賑捐銀一萬兩。",
      sourceId: "genealogy"
    },
    {
      id: "building-1904",
      year: 1904,
      date: "1904",
      category: "garden",
      evidence: "A",
      title: "娛園動工，池亭竹石漸次成形",
      placeId: "garden",
      person: "盧廉若、劉光廉、李大全",
      summary: "盧廉若斥資營建娛園；劉光廉參與規畫，李大全參與營建。它不是一次完成，而是跨越多年逐步定型。",
      sourceId: "peizheng"
    },
    {
      id: "lujiu-death",
      year: 1907,
      date: "1907",
      category: "family",
      evidence: "B",
      title: "盧華紹（盧九）逝世",
      placeId: "lu-residence",
      person: "盧華紹（盧九）",
      summary: "家族第一代核心人物去世。園林營建仍在盧廉若主持下繼續。",
      sourceId: "macaumemory-lujiu"
    },
    {
      id: "genealogy-compile-1909",
      year: 1909,
      date: "1909",
      category: "family",
      evidence: "B",
      title: "邦鼎倡首修譜，盧廉若等以先人名義捐資",
      placeId: null,
      placeText: "跨地宗族編纂事務，非園址現場",
      person: "邦鼎、盧廉若、盧宗璜",
      summary: "增修本家傳譜記宣統初年由邦鼎倡首修譜，盧廉若、盧宗璜等參與，並以先人名義捐巨資，明言“善則歸親”。",
      sourceId: "genealogy"
    },
    {
      id: "yiruo-society-1910",
      year: 1910,
      date: "1910",
      category: "family",
      evidence: "B",
      title: "盧怡若註冊成立濠鏡閱書報社",
      placeId: null,
      placeText: "澳門城區社團活動，非園址現場",
      person: "盧怡若",
      summary: "盧九第三子盧怡若向澳葡政府註冊成立濠鏡閱書報社，以書報社為掩護從事革命活動，被稱為“革命肇基”之一。",
      sourceId: "tourism"
    },
    {
      id: "genealogy-role-1911",
      year: 1911,
      date: "1911年譜載",
      category: "family",
      evidence: "B",
      title: "盧廉若列名修譜職事",
      placeId: null,
      placeText: "跨地宗族編纂事務，非園址現場",
      person: "盧廉若",
      summary: "宣統三年本職事銜名記“二十一世孫鴻翔”，即盧廉若；園主身份由此直接寫入族譜編纂組織。",
      sourceId: "genealogy"
    },
    {
      id: "genealogy-donation-1911",
      year: 1911,
      date: "1911年譜載",
      category: "family",
      evidence: "B",
      title: "盧廉若昆仲以先人名義捐資修譜",
      placeId: null,
      placeText: "跨地宗族編纂事務，非園址現場",
      person: "盧廉若昆仲",
      summary: "宣統三年本捐資記載稱“廉若君昆仲繼之，亦為其父焯之公營繕捐壹仟員”，把兄弟捐資轉寫為對亡父的紀念。",
      sourceId: "genealogy"
    },
    {
      id: "genealogy-1911",
      year: 1911,
      date: "1911",
      category: "family",
      evidence: "B",
      title: "宣統三年本族譜完成",
      placeId: null,
      placeText: "跨地宗族編纂事務，非園址現場",
      person: "盧子駿、盧廉若",
      summary: "宣統三年本族譜刊成，保存職事銜名、捐資記録及澳門一支世系。",
      sourceId: "genealogy"
    },
    {
      id: "sun-1912",
      year: 1912,
      date: "1912-05",
      category: "garden",
      evidence: "A",
      title: "孫中山下榻春草堂",
      placeId: "spring-hall",
      person: "孫中山、盧廉若",
      summary: "孫中山來澳時在園中接見中葡知名人士並下榻春草堂，私園由此進入近代政治記憶。",
      sourceId: "sm008"
    },
    {
      id: "complete-1925",
      year: 1925,
      date: "1925",
      category: "garden",
      evidence: "A",
      title: "娛園全部建造完成",
      placeId: "garden",
      person: "盧廉若",
      summary: "官方遺產文本以1925年為娛園全部建造完成之年；這一節點適合作為私園空間的總覽。",
      sourceId: "peizheng"
    },
    {
      id: "lianruo-death",
      year: 1927,
      date: "1927",
      category: "family",
      evidence: "B",
      title: "盧廉若逝世，宅院開始出售",
      placeId: "lu-residence",
      person: "盧廉若",
      summary: "盧廉若去世後，家族衰落與宅院析售並行，園林從此進入長期的分割與轉換。",
      sourceId: "shao2021"
    },
    {
      id: "funeral-1927",
      year: 1927,
      date: "1927",
      category: "family",
      evidence: "B",
      title: "盧廉若葬禮行列經澳門街區",
      placeId: null,
      placeText: "澳門葬禮行列，非單一園址",
      person: "盧廉若家族、澳門各界",
      summary: "澳門記憶所藏葬禮影像記錄盧廉若出殯及送葬行列，顯示園主之死成為澳門城市層面的家族公共事件。",
      sourceId: "macaumemory-funeral"
    },
    {
      id: "peizheng-rent-1938",
      year: 1938,
      date: "1938",
      category: "property",
      evidence: "A",
      title: "培正中學租用園地辦學",
      placeId: "campus",
      person: "培正中學",
      summary: "抗戰南遷使園地轉入校園用途，園與校的空間關係由此長期重疊。",
      sourceId: "peizheng"
    },
    {
      id: "genealogy-1947",
      year: 1947,
      date: "1947",
      category: "family",
      evidence: "B",
      title: "二十六卷本族譜增修",
      placeId: null,
      placeText: "跨地宗族編纂事務，非園址現場",
      person: "盧子駿",
      summary: "1947年增修二十六卷本，擴展制誥、家傳與藝文等部類，把園主與家族記憶再次寫入譜系。",
      sourceId: "genealogy"
    },
    {
      id: "genealogy-preface-1947",
      year: 1947,
      date: "1947",
      category: "family",
      evidence: "B",
      title: "盧興原為增修族譜作序",
      placeId: null,
      placeText: "跨地宗族編纂事務，非園址現場",
      person: "盧興原",
      summary: "民國三十六年增修族譜由盧興原作序，顯示盧九後代繼續參與跨地宗族文獻的編纂。",
      sourceId: "genealogy"
    },
    {
      id: "genealogy-print-1949",
      year: 1949,
      date: "1949",
      category: "family",
      evidence: "B",
      title: "二十六卷增修本鉛印",
      placeId: null,
      placeText: "跨地宗族編纂事務，非園址現場",
      person: "盧子駿、盧興原",
      summary: "1947年增修本於1949年印行；盧興原作序，藝文譜收錄娛園雅集詩題與春草堂詩句。",
      sourceId: "genealogy"
    },
    {
      id: "genealogy-biography-1949",
      year: 1949,
      date: "1949年譜載",
      category: "family",
      evidence: "B",
      title: "家傳譜載盧華紹字號與澳門創業",
      placeId: null,
      placeText: "譜牒文本所記家族歷史，非園址事件",
      person: "盧華紹",
      summary: "增修本家傳譜記盧華紹“諱華紹，字育諾，號焯之”，並敘其弱冠來澳、經營錢銀找換與寶行錢號的經歷。",
      sourceId: "genealogy"
    },
    {
      id: "genealogy-garden-poetry-1949",
      year: 1949,
      date: "1949年譜載",
      category: "family",
      evidence: "B",
      title: "藝文譜收錄娛園雅集詩題與春草堂詩句",
      placeId: null,
      placeText: "譜牒所記園景文本，非園址事件",
      person: "盧煊仲",
      summary: "增修本藝文譜載《題盧煊仲娛園雅集圖》，同頁詩句並寫春草堂、迴欄、奇石與亭，園景由此進入家族文學記憶。",
      sourceId: "genealogy"
    },
    {
      id: "peizheng-buy-1952",
      year: 1952,
      date: "1952",
      category: "property",
      evidence: "A",
      title: "培正中學購入部分園地",
      placeId: "campus",
      person: "培正中學",
      summary: "部分園地由租用轉為校方永久校址，宅園整體性繼續收縮。",
      sourceId: "peizheng"
    },
    {
      id: "ho-yin-1960s",
      year: 1963,
      date: "1960 年代",
      category: "property",
      evidence: "B",
      title: "後花園等園地主要業權歸何賢",
      placeId: "garden",
      person: "何賢",
      summary: "原文只能確定在1960年代，故時間軸以區間顯示，不偽造精確年份。",
      sourceId: "heritage20c"
    },
    {
      id: "amaro-1967",
      year: 1967,
      date: "1967",
      category: "garden",
      evidence: "B",
      title: "Amaro 據盧榮錫憶述記錄舊園",
      placeId: "garden",
      person: "Amaro、盧榮錫",
      summary: "花園仍作嶺南中學小學部校園；同年出版的葡文著述留下舊園布局與景物的重要記憶。",
      sourceId: "heritage20c"
    },
    {
      id: "government-buy-1973",
      year: 1973,
      date: "1973",
      category: "property",
      evidence: "B",
      title: "政府經何賢購入後花園",
      placeId: "garden",
      person: "澳葡政府、何賢",
      summary: "政府購入娛園一部分，隨後拆除校園增建並修復舊園，產權與用途開始向公共公園轉換。",
      sourceId: "heritage20c"
    },
    {
      id: "restoration-1973",
      year: 1973,
      date: "1973—1974",
      category: "heritage",
      evidence: "B",
      title: "修復工程展開並重建養心堂",
      placeId: "yangxin-hall",
      person: "澳葡政府、修復團隊",
      summary: "1973至1974年修復期間拆除校園增建、修復舊園並重建養心堂，逐步恢復可辨識的園林格局。",
      sourceId: "heritage20c"
    },
    {
      id: "open-1974",
      year: 1974,
      date: "1974-09-28",
      category: "heritage",
      evidence: "A",
      title: "盧廉若公園正式向公眾開放",
      placeId: "park-gate",
      person: "澳葡政府",
      summary: "修復後開放，正式稱盧廉若公園。舊園空間由此獲得穩定的公共身份。",
      sourceId: "sm008"
    },
    {
      id: "heritage-1976",
      year: 1976,
      date: "1976",
      category: "heritage",
      evidence: "B",
      title: "評定為文化財產",
      placeId: "garden",
      person: "澳門政府",
      summary: "公園被納入文化財產制度，園林的價值判斷從家族地產轉向公共遺產。",
      sourceId: "heritage20c"
    },
    {
      id: "award-1982",
      year: 1982,
      date: "1982",
      category: "heritage",
      evidence: "B",
      title: "獲亞太旅遊組織文物保護大獎",
      placeId: "garden",
      person: "澳門政府",
      summary: "公園修復與荷蘭園馬路建築群修復同獲國際獎項，遺產化獲得更廣傳播。",
      sourceId: "heritage20c"
    },
    {
      id: "eight-views-1992",
      year: 1992,
      date: "1992",
      category: "heritage",
      evidence: "B",
      title: "“盧園探勝”入選澳門八景",
      placeId: "garden",
      person: "澳門八景評議會",
      summary: "公園從市政公共空間進一步進入城市景觀敍事與旅遊想象。",
      sourceId: "shao2021"
    },
    {
      id: "gallery-2012",
      year: 2012,
      date: "2012-01-20",
      category: "heritage",
      evidence: "A",
      title: "養心堂成為盧九家族專題陳列館",
      placeId: "yangxin-hall",
      person: "民政總署",
      summary: "官方新聞稿明確記載養心堂已為澳門唯一以盧九家族為專題的文物陳列館。",
      sourceId: "iacm2012"
    },
    {
      id: "tea-2012",
      year: 2012,
      date: "2012",
      category: "heritage",
      evidence: "A",
      title: "養心堂兼具澳門茶文化館功能",
      placeId: "yangxin-hall",
      person: "澳門文化局",
      summary: "現行遺產文本把澳門茶文化館列為園內文化設施。歷史展示與當代公共文化功能疊加於同一空間。",
      sourceId: "sm008"
    },
    {
      id: "transfer-2016",
      year: 2016,
      date: "2016-01-01",
      category: "heritage",
      evidence: "A",
      title: "養心堂、春草堂等空間移交文化局",
      placeId: "spring-hall",
      person: "民政總署、澳門文化局",
      summary: "原由民政總署管理的養心堂、春草堂等文化空間及設施，自2016年1月1日起移交文化局管理。",
      sourceId: "icm2016"
    }
  ],
  places: [
    {
      id: "lu-residence",
      name: "盧家私邸／培正行政樓",
      x: 21,
      y: 62,
      description: "今培正中學行政樓，昔日盧家私邸與娛園主建築，採用折衷主義風格。",
      outlineRadius: 16,
      outlineNote: "盧家私邸位置近似範圍；現存行政樓獨立輪廓未取得"
    },
    {
      id: "spring-hall",
      name: "春草堂",
      x: 55,
      y: 50,
      description: "主體水榭，黃色外牆、白色線腳、六角形凸出檐廊與綠色琉璃披檐並置。",
      outlineId: "spring-hall",
      outlineNote: "現存春草堂建築輪廓"
    },
    {
      id: "nine-bend-bridge",
      name: "九曲橋",
      x: 64,
      y: 57,
      description: "組織水上游線與觀景視點。橋折數與具體形制據歷史照片和1960年代布局校核。",
      outlineId: "nine-bend-bridge",
      outlineNote: "現存九曲橋中心線，橋寬未表示"
    },
    {
      id: "rockery",
      name: "假山與雲淙",
      x: 73,
      y: 38,
      description: "疊石、山洞、平台與植物共同形成可登臨的園景高點。",
      outlineRadius: 26,
      outlineNote: "假山與雲淙位置近似範圍"
    },
    {
      id: "yangxin-hall",
      name: "養心堂",
      x: 48,
      y: 43,
      description: "1973—74年修復時重建；2012年官方文本稱其已作盧九家族專題陳列空間。",
      outlineId: "yangxin-hall",
      outlineNote: "現存養心堂建築輪廓"
    },
    {
      id: "campus",
      name: "校園佔用區",
      x: 27,
      y: 52,
      description: "1938年後培正租用園地，1952年購入部分土地；校園與園林長期疊合。",
      outlineId: "pui-ching",
      outlineNote: "今培正中學校園範圍；作事件定位參照，非1938／1952年產權邊界實測"
    },
    {
      id: "park-gate",
      name: "公共入口",
      x: 43,
      y: 82,
      description: "1974年以公園身份開放後，遊覽動線與公共入口重新定義舊園。",
      outlineRadius: 12,
      outlineNote: "羅利老馬路公共入口位置近似範圍"
    },
    {
      id: "garden",
      name: "園地整體",
      x: 53,
      y: 68,
      description: "娛園／盧廉若公園的園地範圍。各期面積口徑不完全一致，圖中只作關係示意。"
    }
  ],
  people: [
    { id: "lujiu", name: "盧華紹｜盧九", generation: 20, dates: "1848—1907", start: 1848, end: 1907, role: "購地者、家族第一代核心" },
    { id: "lianruo", name: "盧廉若｜鴻翔", generation: 21, dates: "1878—1927", start: 1878, end: 1927, role: "娛園主要營建者、1911年修譜職事" },
    { id: "xuanzhong", name: "盧煊仲", generation: 21, dates: "生卒待考", start: null, end: null, markerYear: 1878, role: "盧廉若之弟，園中雅集題詠" },
    { id: "yiruo", name: "盧怡若", generation: 21, dates: "1884—1985", start: 1884, end: 1985, role: "盧九第三子，革命活動家" },
    { id: "xingyuan", name: "盧興原", generation: 21, dates: "生卒待考", start: null, end: null, markerYear: 1947, role: "法學家，1947年修譜作序" }
  ],
  familyPlaces: [
    {
      id: "chaolian",
      name: "新會潮連",
      detail: "蘆鞭盧氏祖籍與譜牒源頭；具體村址不作精確定位",
      lon: 113.116553,
      lat: 22.626315,
      from: 1870,
      to: 2025,
      kind: "origin",
      evidence: "B",
      sourceId: "genealogy"
    },
    {
      id: "macau",
      name: "澳門",
      detail: "盧華紹購地、盧廉若營園及家族公共活動的核心地點",
      lon: 113.5485,
      lat: 22.2006,
      from: 1870,
      to: 2025,
      kind: "core",
      evidence: "A",
      sourceId: "sm008"
    },
    {
      id: "guangzhou",
      name: "廣州",
      detail: "1947年修譜始末記列“駐廣州”協理；亦為培正學校網絡來源",
      lon: 113.258958,
      lat: 23.128843,
      from: 1911,
      to: 1949,
      kind: "network",
      evidence: "B",
      sourceId: "genealogy"
    },
    {
      id: "hong-kong",
      name: "香港",
      detail: "1947年修譜始末記列“駐香港”協理；反映跨地族務網絡",
      lon: 114.185778,
      lat: 22.349236,
      from: 1911,
      to: 1949,
      kind: "network",
      evidence: "B",
      sourceId: "genealogy"
    }
  ],
  familyRoutes: [
    { from: "chaolian", to: "macau", label: "祖籍—定居", fromYear: 1870, evidence: "B" },
    { from: "macau", to: "guangzhou", label: "修譜聯絡", fromYear: 1911, evidence: "B" },
    { from: "macau", to: "hong-kong", label: "族務網絡", fromYear: 1911, evidence: "B" }
  ],
  sources: {
    sm008: {
      short: "文化局 SM008 評定文本",
      citation: "澳門特別行政區政府文化局：《盧廉若公園》SM008 評定文本。",
      url: "https://www.culturalheritage.mo/gb/detail/99950",
      level: "A"
    },
    peizheng: {
      short: "文化局：培正中學行政樓",
      citation: "澳門特別行政區政府文化局：《培正中學行政樓》。",
      url: "https://www.culturalheritage.mo/plans/21000/32023",
      level: "A"
    },
    heritage20c: {
      short: "呂澤強《二十世紀澳門建築遺產保護沿革》",
      citation: "呂澤強：《二十世紀澳門建築遺產保護沿革》，澳門虛擬圖書館，專書圖3-6至圖3-8。",
      url: "https://www.macaudata.mo/showbook?bno=p000006",
      level: "B"
    },
    genealogy: {
      short: "《新會潮連蘆鞭盧氏族譜》",
      citation: "《新會潮連蘆鞭盧氏族譜》宣統三年本；民國三十六年增修、三十八年印本。",
      url: "",
      level: "B"
    },
    lin2013: {
      short: "林廣志《盧九家族研究》",
      citation: "林廣志：《盧九家族研究》，北京：社會科學文獻出版社，2013，第一章、第四章。",
      url: "",
      level: "B"
    },
    shao2021: {
      short: "邵婕《劉光廉生卒年考》",
      citation: "邵婕：《劉光廉生卒年考》，《澳門研究》2021年第2期，第68—69頁。",
      url: "",
      level: "B"
    },
    tourism: {
      short: "澳門旅遊局《認識澳門·盧九家族》",
      citation: "澳門特別行政區政府旅遊局：《認識澳門·盧九家族》導覽冊。",
      url: "",
      level: "B"
    },
    iacm2012: {
      short: "民政總署 2012-01-20 新聞稿",
      citation: "民政總署：《民政總署轄下博物館新春期間免費開放》，2012-01-20。",
      url: "https://www.gcs.gov.mo/archive/showNews.php?PageLang=C&DataUcn=58921",
      level: "A"
    },
    icm2016: {
      short: "文化局 2016-01-07 新聞稿",
      citation: "澳門特別行政區政府文化局：《譚俊榮主持文化局新主管就任 文化資源統一整合納文化局管理》，2016-01-07。",
      url: "https://www.icm.gov.mo/cn/news/detail/13126",
      level: "A"
    },
    "macaumemory-lujiu": {
      short: "澳門記憶：盧九條目",
      citation: "澳門記憶條目「盧九，1848-1907」。",
      url: "https://www.macaumemory.mo/",
      level: "B"
    },
    "macaumemory-funeral": {
      short: "澳門記憶：1927 葬禮影像",
      citation: "澳門記憶館藏盧廉若葬禮及送葬行列影像，館藏編號 p0007318—p0007322。",
      url: "https://www.macaumemory.mo/",
      level: "B",
      rights: "發表前須向圖片權利人另行確認授權。"
    },
    zhou2026: {
      short: "Zhou et al. (2026) Fig. 6",
      citation: "Zhou J., Wang S., Xie X., Chen X., Hu L., Liu K., Xie L. F. (2026). Comparative study on spatial morphology of Lou Lim Ioc Park in Macau based on space syntax. Frontiers in Built Environment, 12:1810085.",
      url: "https://doi.org/10.3389/fbuil.2026.1810085",
      level: "B",
      rights: "兩期重繪總平面使用許可：CC BY 4.0。"
    },
    archives: {
      short: "澳門檔案館 10323 號",
      citation: "澳門檔案館 MO/AH/AC/SA/01/10323，1925年龍田村地段申請卷，第9頁平面圖。",
      url: "https://www.archives.gov.mo/webas/C/detail/28520",
      level: "A"
    },
    "osm-context": {
      short: "Esri 地形底圖／Nominatim",
      citation: "地形底圖 Tiles © Esri — Esri, DeLorme, NAVTEQ；培正中學校園、春草堂、養心堂及九曲橋輪廓取自 OpenStreetMap；新會潮連、廣州、香港與澳門定位點由 OpenStreetMap Nominatim 查詢，僅用於區域關係示意。",
      url: "https://www.openstreetmap.org/copyright",
      level: "B"
    },
    "historic-maps": {
      short: "澳門百年歷史地圖",
      citation: "中央研究院GIS專題中心「澳門百年歷史地圖」：1904、1912、1931、1945、1986、1991、2005、2012年圖層；1889年圖為美國國會圖書館藏《Planta da península de Macau》。",
      url: "https://gis.sinica.edu.tw/macau/",
      level: "A"
    }
  }
};
