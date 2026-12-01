(() => {
  "use strict";

  const TC_TO_SC = {
    "並": "并",
    "亞": "亚",
    "佈": "布",
    "佔": "占",
    "來": "来",
    "係": "系",
    "偽": "伪",
    "傳": "传",
    "僅": "仅",
    "價": "价",
    "內": "内",
    "兩": "两",
    "冊": "册",
    "別": "别",
    "劉": "刘",
    "動": "动",
    "務": "务",
    "勝": "胜",
    "區": "区",
    "協": "协",
    "參": "参",
    "呂": "吕",
    "國": "国",
    "圍": "围",
    "園": "园",
    "圖": "图",
    "場": "场",
    "塊": "块",
    "娛": "娱",
    "孫": "孙",
    "學": "学",
    "實": "实",
    "寫": "写",
    "專": "专",
    "對": "对",
    "導": "导",
    "層": "层",
    "屬": "属",
    "島": "岛",
    "嶺": "岭",
    "幹": "干",
    "廣": "广",
    "廳": "厅",
    "強": "强",
    "後": "后",
    "徑": "径",
    "從": "从",
    "復": "复",
    "徵": "征",
    "憶": "忆",
    "應": "应",
    "戰": "战",
    "採": "采",
    "換": "换",
    "擇": "择",
    "擔": "担",
    "據": "据",
    "擬": "拟",
    "擴": "扩",
    "數": "数",
    "斷": "断",
    "於": "于",
    "時": "时",
    "暫": "暂",
    "書": "书",
    "會": "会",
    "條": "条",
    "業": "业",
    "榮": "荣",
    "構": "构",
    "樓": "楼",
    "標": "标",
    "橋": "桥",
    "檔": "档",
    "欄": "栏",
    "權": "权",
    "歷": "历",
    "歸": "归",
    "沒": "没",
    "涼": "凉",
    "測": "测",
    "準": "准",
    "滾": "滚",
    "漸": "渐",
    "澤": "泽",
    "為": "为",
    "營": "营",
    "牆": "墙",
    "獎": "奖",
    "獲": "获",
    "獻": "献",
    "現": "现",
    "產": "产",
    "畫": "画",
    "當": "当",
    "疊": "叠",
    "發": "发",
    "盧": "卢",
    "眾": "众",
    "確": "确",
    "稱": "称",
    "積": "积",
    "穩": "稳",
    "節": "节",
    "範": "范",
    "築": "筑",
    "簽": "签",
    "紀": "纪",
    "約": "约",
    "納": "纳",
    "級": "级",
    "細": "细",
    "紹": "绍",
    "組": "组",
    "結": "结",
    "絡": "络",
    "統": "统",
    "經": "经",
    "綠": "绿",
    "網": "网",
    "線": "线",
    "緣": "缘",
    "編": "编",
    "縮": "缩",
    "總": "总",
    "織": "织",
    "繪": "绘",
    "繼": "继",
    "續": "续",
    "義": "义",
    "聞": "闻",
    "聯": "联",
    "職": "职",
    "腳": "脚",
    "臨": "临",
    "與": "与",
    "興": "兴",
    "舊": "旧",
    "華": "华",
    "蘆": "芦",
    "蘭": "兰",
    "處": "处",
    "虛": "虚",
    "號": "号",
    "補": "补",
    "製": "制",
    "複": "复",
    "見": "见",
    "規": "规",
    "視": "视",
    "親": "亲",
    "覽": "览",
    "觀": "观",
    "記": "记",
    "設": "设",
    "許": "许",
    "註": "注",
    "評": "评",
    "詠": "咏",
    "詢": "询",
    "詳": "详",
    "認": "认",
    "語": "语",
    "說": "说",
    "請": "请",
    "諱": "讳",
    "諸": "诸",
    "證": "证",
    "識": "识",
    "譜": "谱",
    "議": "议",
    "護": "护",
    "讀": "读",
    "變": "变",
    "讓": "让",
    "財": "财",
    "買": "买",
    "費": "费",
    "資": "资",
    "賢": "贤",
    "購": "购",
    "軸": "轴",
    "較": "较",
    "載": "载",
    "輩": "辈",
    "輪": "轮",
    "輸": "输",
    "轄": "辖",
    "轉": "转",
    "辦": "办",
    "農": "农",
    "這": "这",
    "連": "连",
    "進": "进",
    "遊": "游",
    "適": "适",
    "遷": "迁",
    "選": "选",
    "遺": "遗",
    "邊": "边",
    "釋": "释",
    "錄": "录",
    "錫": "锡",
    "鍵": "键",
    "鏈": "链",
    "長": "长",
    "門": "门",
    "閉": "闭",
    "開": "开",
    "間": "间",
    "關": "关",
    "陳": "陈",
    "階": "阶",
    "際": "际",
    "隨": "随",
    "雲": "云",
    "頁": "页",
    "項": "项",
    "須": "须",
    "頭": "头",
    "題": "题",
    "類": "类",
    "顯": "显",
    "風": "风",
    "養": "养",
    "館": "馆",
    "馬": "马",
    "駐": "驻",
    "駿": "骏",
    "體": "体",
    "鴻": "鸿",
    "黃": "黄",
    "點": "点",
    "龍": "龙",
    "則": "则",
    "創": "创",
    "員": "员",
    "單": "单",
    "團": "团",
    "報": "报",
    "寶": "宝",
    "敗": "败",
    "敘": "叙",
    "殯": "殡",
    "禮": "礼",
    "緒": "绪",
    "繕": "缮",
    "萬": "万",
    "藝": "艺",
    "詩": "诗",
    "該": "该",
    "誥": "诰",
    "諾": "诺",
    "譚": "谭",
    "賑": "赈",
    "贈": "赠",
    "迴": "回",
    "鉛": "铅",
    "銀": "银",
    "銜": "衔",
    "錢": "钱",
    "録": "录",
    "鏡": "镜",
    "閱": "阅",
    "隊": "队",
    "隸": "隶",
    "順": "顺",
    "獨": "独",
    "寬": "宽",
    "羅": "罗"
  };

  const EN = {
    "一座園林的家族記憶：譜牒視野下盧廉若公園的建構、流散與存續（1870–2025）":
      "The Family Memory of a Garden: The Construction, Dispersal, and Survival of Lou Lim Ioc Park through Genealogy (1870–2025)",
    "《一座園林的家族記憶：譜牒視野下盧廉若公園的建構、流散與存續（1870–2025）》互動時序圖。":
      "Interactive timeline for “The Family Memory of a Garden: The Construction, Dispersal, and Survival of Lou Lim Ioc Park through Genealogy (1870–2025)”.",
    "一座園林的家族記憶": "The Family Memory of a Garden",
    "譜牒視野下盧廉若公園的建構、流散與存續（1870–2025）":
      "The Construction, Dispersal, and Survival of Lou Lim Ioc Park through Genealogy (1870–2025)",

    "家族與譜牒": "Family and genealogy",
    "園景營建": "Garden construction",
    "產權與使用": "Ownership and use",
    "遺產化": "Heritage designation",
    "譜": "Gen.",
    "園": "Garden",
    "地": "Land",
    "遺": "Heritage",

    "園址奠基": "Founding the garden site",
    "龍田村的農地先被買下，園林尚不是已經完成的建築總體。":
      "Agricultural land in Long Tin Village was purchased first; the garden was not yet a completed architectural ensemble.",
    "動工營園": "Construction begins",
    "園地從購得的地塊轉入持續營建，池亭竹石漸次成形。":
      "The purchased site entered a sustained phase of construction as ponds, pavilions, bamboo, and rockwork gradually took shape.",
    "園林鼎盛": "The garden at its height",
    "春草堂接待孫中山，池橋廳堂與假山構成家族交往和身份展示的空間。":
      "Chuncao Hall received Sun Yat-sen, while the pond, bridges, halls, and rockery became a setting for family exchange and the display of status.",
    "家族轉折": "A family turning point",
    "盧廉若去世後，宅園由盛轉衰，產權開始進入分割與讓渡階段。":
      "After Lou Lim Ioc died, the residence and garden declined and the property entered a long phase of subdivision and transfer.",
    "校園與記憶記錄": "School use and memory records",
    "花園被學校租用、購買，舊園由家族空間轉化為校園與城市記認對象。":
      "The garden was rented and later partly purchased by a school, transforming from a family space into a campus and an object of urban memory.",
    "購園與開放": "Public purchase and opening",
    "政府購入後花園、修復並開放，園地第一次以公共公園身份穩定下來。":
      "After the government purchased the rear garden, restored it, and opened it to the public, the site acquired a stable identity as a public park.",
    "遺產展示": "Heritage display",
    "公園進入八景、專題陳列與遺產展示語境，家族記憶被重新公共化。":
      "The park entered the contexts of the Eight Views, thematic displays, and heritage interpretation, bringing family memory back into public life.",
    "家族記憶陳列": "Family-memory display",
    "養心堂的家族專題陳列與茶文化館並置，家族記憶被納入當代公共文化展示。":
      "The family exhibition in Yangxin Hall sits alongside the tea-culture gallery, incorporating family memory into contemporary public interpretation.",

    "澳門半島地形圖": "Topographic map of the Macao Peninsula",
    "嶺南與港澳固定地理底圖": "Fixed base map of Lingnan, Macao and Hong Kong",
    "全時段共用一幅多級地形底圖；每次僅顯示該時期對應園界與事件點位。邊界為研究疊合，不作測繪引用。":
      "One multi-scale topographic base map is shared across the full timeline; only the boundary and event markers relevant to the selected period are shown. The overlay is a research construction, not a survey boundary.",
    "空間關係示意": "Schematic spatial relationships",
    "1889 年澳門半島圖": "Macao Peninsula map, 1889",
    "購地後十九年、娛園大規模動工前的全半島底圖。園界為研究疊合。":
      "A peninsula-wide map from 19 years after the land purchase and before major construction at Lou Lim Ioc Garden. The garden boundary is a research overlay.",
    "1904 年澳門半島圖": "Macao Peninsula map, 1904",
    "早於娛園全部建成，是全半島城市格局的同代底圖。園界為研究疊合。":
      "This contemporary map records the peninsula before Lou Lim Ioc Garden was completed. The garden boundary is a research overlay.",
    "1912 年澳門半島圖": "Macao Peninsula map, 1912",
    "以辛亥革命後澳門半島圖作城市背景，園界為研究疊合。":
      "The post-1911 Macao Peninsula map supplies the urban context; the garden boundary is a research overlay.",
    "1931 年澳門歷史地圖": "Historical map of Macao, 1931",
    "後於階段起點，作城市空間參照；宅園邊界的實際細分位置仍不完整。":
      "Later than the start of this period, the map serves only as urban context; the precise subdivision of the residence and garden remains incompletely documented.",
    "1945 年澳門都市圖": "Urban map of Macao, 1945",
    "校園使用期城市底圖；園內詳細布局另見可打開的1960年代總平面。":
      "An urban base map from the school-use period; the detailed 1960s layout can be opened separately.",
    "1986 年澳門半島圖": "Macao Peninsula map, 1986",
    "公共開放後城市底圖。褐色虛線保留舊宅園輪廓，綠色實線為現園邊界。":
      "Urban base map after public opening. The brown dashed line marks the former residence-garden outline; the green line marks the present park boundary.",
    "2005 年澳門半島圖": "Macao Peninsula map, 2005",
    "世遺城市語境形成期的全半島底圖；邊界為資料層疊合。":
      "A peninsula map from the period when the World Heritage urban context took shape; boundaries are layered research data.",
    "2012 年澳門半島圖": "Macao Peninsula map, 2012",
    "城市底圖與現園邊界疊加；邊界疊合為關係示意，不作測繪引用。":
      "The urban base map and present park boundary are superimposed as a relational diagram, not a survey boundary.",

    "1925 私園研究重繪總平面": "Reconstructed general plan of the private garden, 1925",
    "用於查看園內空間結構；不能反推 1870 年的地物。":
      "For examining internal spatial structure; it cannot be used to infer the 1870 landscape.",
    "私園時期研究重繪總平面": "Reconstructed general plan of the private-garden period",
    "據歷史地圖、1960 年代記錄與現場研究重繪。":
      "Reconstructed from historical maps, 1960s records, and site research.",
    "對應園景全部建成的時點，底圖依據見來源說明。":
      "Corresponds to the completion of the garden; see the source notes for the base map.",
    "私園後期總平面參照": "Reference plan for the later private-garden period",
    "用於比較整體園界與後來公共園林邊界。":
      "For comparing the overall estate boundary with the later public garden boundary.",
    "1960年代盧廉若花園布局": "Layout of Lou Lim Ioc Garden, 1960s",
    "圖源：呂澤強《二十世紀澳門建築遺產保護沿革》圖3-6。":
      "Source: Lü Zeqiang, The Evolution of Architectural Heritage Conservation in Twentieth-Century Macao, Fig. 3-6.",
    "公開版不轉載未獲明確公開授權的出版物附圖；此處以私園研究重繪平面作結構參照。":
      "The public edition does not reproduce publication figures without explicit public-reuse permission; a reconstructed private-garden plan is used here as a structural reference.",
    "公共園林研究重繪總平面": "Reconstructed general plan of the public garden",
    "用於查看公園內部的當代空間關係。":
      "For examining contemporary spatial relationships inside the park.",

    "購得龍田村園址，園名娛園": "Purchase of the Long Tin Village site and naming of Lou Lim Ioc Garden",
    "盧華紹購入龍田村一片土地，作為娛園的起點。此時是園地形成，而非1925年式完整園林的竣工。":
      "Lou Huashao bought land in Long Tin Village as the starting point of Lou Lim Ioc Garden. This marked the formation of the site, not the completion of the mature garden of 1925.",
    "盧廉若出生": "Birth of Lou Lim Ioc",
    "盧廉若（諱鴻翔）出生於盧華紹家族。正式傳記資料與譜牒此後共同構成人物信息。":
      "Lou Lim Ioc (personal name Hongxiang) was born into Lou Huashao’s family. Biographical sources and the clan genealogy together inform later records.",
    "盧家大屋約落成": "Completion of the Lou family mansion, c. 1889",
    "今日培正中學行政樓所屬的盧家私邸，是娛園的主建築與居住核心。":
      "The Lou family residence, now the administration building of Pui Ching Middle School, was the principal building and residential core of Lou Lim Ioc Garden.",
    "盧氏四代獲覃恩封贈": "Four generations of the Lou family receive imperial honours",
    "1897年4月": "April 1897",
    "族譜所載家族事務，非園址現場":
      "A family matter recorded in the genealogy, not an event at the garden site",
    "盧華紹家族": "Lou Huashao family",
    "族譜制誥載光緒二十三年四月二十日、二十三日覃恩，盧華紹一系曾祖盧芳翰、祖盧英喆、父盧位配及盧華紹本人四代獲封贈。":
      "Genealogical records of imperial honours date the Guangxu 23 bestowals to 20 and 23 April 1897. Four generations of Lou Huashao’s line received honours: his great-grandfather Lou Fanghan, grandfather Lou Yingzhe, father Lou Weipei, and Lou Huashao himself.",
    "李鴻章奏獎盧華紹以道員分發廣西補用":
      "Li Hongzhang recommends Lou Huashao for appointment as a circuit intendant in Guangxi",
    "族譜所載跨地政治事務，非園址現場":
      "A cross-regional political matter recorded in the genealogy, not an event at the garden site",
    "盧華紹、李鴻章": "Lou Huashao; Li Hongzhang",
    "族譜制誥載直隸總督李鴻章於光緒二十七年九月十六日奏獎盧華紹，理由包括報效順直賑捐銀一萬兩。":
      "The genealogy records that Zhili Governor-General Li Hongzhang submitted a commendation for Lou Huashao on 16 September 1901, citing his contribution of 10,000 taels to the Shunzhi relief fund.",
    "娛園動工，池亭竹石漸次成形": "Construction begins at Lou Lim Ioc Garden",
    "盧廉若斥資營建娛園；劉光廉參與規畫，李大全參與營建。它不是一次完成，而是跨越多年逐步定型。":
      "Lou Lim Ioc financed the construction of Lou Lim Ioc Garden; Liu Guanglian participated in planning and Li Daquan in building. It took shape over many years rather than in a single campaign.",
    "盧華紹（盧九）逝世": "Death of Lou Huashao (Lou Kau)",
    "家族第一代核心人物去世。園林營建仍在盧廉若主持下繼續。":
      "The first-generation family leader died, while garden construction continued under Lou Lim Ioc.",
    "宣統元年盧子駿增修族譜": "Lou Zijun begins expanding the genealogy in 1909",
    "邦鼎倡首修譜，盧廉若等以先人名義捐資":
      "Bangding initiates a genealogy revision; Lou Lim Ioc and others donate in their ancestors’ names",
    "跨地宗族編纂事務，非園址現場":
      "A cross-regional clan compilation matter, not an event at the garden site",
    "邦鼎、盧廉若、盧宗璜": "Bangding; Lou Lim Ioc; Lou Zonghuang",
    "增修本家傳譜記宣統初年由邦鼎倡首修譜，盧廉若、盧宗璜等參與，並以先人名義捐巨資，明言“善則歸親”。":
      "The expanded family-biography section records that Bangding led the genealogy revision in the early Xuantong reign, with Lou Lim Ioc, Lou Zonghuang, and others participating and donating substantial funds in their ancestors’ names, explicitly stating that “good deeds are attributed to one’s kin.”",
    "盧怡若註冊成立濠鏡閱書報社": "Lou Yiruo registers the Macao Reading and Newspaper Society",
    "澳門城區社團活動，非園址現場": "A civic association in Macao, not an event at the garden site",
    "盧九第三子盧怡若向澳葡政府註冊成立濠鏡閱書報社，以書報社為掩護從事革命活動，被稱為“革命肇基”之一。":
      "Lou Yiruo, third son of Lou Kau, registered the Macao Reading and Newspaper Society with the Portuguese Macao government. The society served as cover for revolutionary activity and has been described as one of the foundations of the revolutionary movement in Macao.",
    "1911年譜載": "Recorded in the 1911 genealogy",
    "盧廉若列名修譜職事": "Lou Lim Ioc is listed among the genealogy officers",
    "宣統三年本職事銜名記“二十一世孫鴻翔”，即盧廉若；園主身份由此直接寫入族譜編纂組織。":
      "The list of genealogy officers in the 1911 edition records “twenty-first-generation descendant Hongxiang,” namely Lou Lim Ioc, directly inscribing the garden owner within the genealogy’s editorial organisation.",
    "盧廉若昆仲以先人名義捐資修譜":
      "Lou Lim Ioc and his brothers donate to the genealogy in their ancestors’ names",
    "盧廉若昆仲": "Lou Lim Ioc and his brothers",
    "宣統三年本捐資記載稱“廉若君昆仲繼之，亦為其父焯之公營繕捐壹仟員”，把兄弟捐資轉寫為對亡父的紀念。":
      "The donation record in the 1911 edition states that Lou Lim Ioc and his brothers contributed one thousand yuan in their father’s name, turning the donation into a memorial to their deceased father.",
    "盧子駿": "Lou Zijun",
    "據林廣志所引修譜源流，宣統元年盧子駿開始增修族譜；現存宣統三年本於1911年成書。":
      "According to the genealogy’s compilation history cited by Lin Guangzhi, Lou Zijun began expanding the genealogy in 1909; the extant Xuantong third-year edition was completed in 1911.",
    "宣統三年本族譜完成": "Completion of the 1911 clan genealogy",
    "宣統三年本族譜刊成，保存職事銜名、捐資記録及澳門一支世系。":
      "The 1911 genealogy was printed, preserving the list of genealogy officers, donation records, and the Macao branch’s lineage.",
    "譜內職事名錄列“二十一世系鴻翔”；盧廉若同時是園主與修譜參與者。":
      "The genealogy’s list of officeholders records “the twenty-first generation, Hongxiang”; Lou Lim Ioc was both garden owner and a participant in compiling the genealogy.",
    "孫中山下榻春草堂": "Sun Yat-sen stays at Chuncao Hall",
    "孫中山來澳時在園中接見中葡知名人士並下榻春草堂，私園由此進入近代政治記憶。":
      "During a visit to Macao, Sun Yat-sen met prominent Chinese and Portuguese figures in the garden and stayed at Chuncao Hall, bringing the private garden into modern political memory.",
    "娛園全部建造完成": "Completion of Lou Lim Ioc Garden",
    "官方遺產文本以1925年為娛園全部建造完成之年；這一節點適合作為私園空間的總覽。":
      "The official heritage text gives 1925 as the year Lou Lim Ioc Garden was completed; this date serves as an overview of the private-garden space.",
    "盧廉若逝世，宅院開始出售": "Death of Lou Lim Ioc and the beginning of property sales",
    "盧廉若去世後，家族衰落與宅院析售並行，園林從此進入長期的分割與轉換。":
      "After Lou Lim Ioc’s death, family decline coincided with the subdivision and sale of the residence, beginning a long process of partition and conversion.",
    "盧廉若葬禮行列經澳門街區": "Lou Lim Ioc’s funeral procession passes through Macao",
    "澳門葬禮行列，非單一園址": "A funeral procession through Macao, not a single garden location",
    "盧廉若家族、澳門各界": "Lou Lim Ioc family and Macao community",
    "澳門記憶所藏葬禮影像記錄盧廉若出殯及送葬行列，顯示園主之死成為澳門城市層面的家族公共事件。":
      "Funeral photographs held by Macau Memory document Lou Lim Ioc’s cortege, showing that the garden owner’s death became a public family event at the scale of the city.",
    "培正中學租用園地辦學": "Pui Ching Middle School rents the garden for a campus",
    "抗戰南遷使園地轉入校園用途，園與校的空間關係由此長期重疊。":
      "Wartime relocation turned the site to educational use, creating a long overlap between garden and school.",
    "二十六卷本增修、印行": "Revision and printing of the twenty-six-volume genealogy",
    "二十六卷本族譜增修": "Expansion of the twenty-six-volume genealogy",
    "1947年增修二十六卷本，擴展制誥、家傳與藝文等部類，把園主與家族記憶再次寫入譜系。":
      "The twenty-six-volume edition expanded in 1947 added sections for imperial honours, family biographies, and literature, reinscribing the garden owner and family memory in the genealogy.",
    "盧興原為增修族譜作序": "Lou Xingyuan writes a preface for the expanded genealogy",
    "民國三十六年增修族譜由盧興原作序，顯示盧九後代繼續參與跨地宗族文獻的編纂。":
      "Lou Xingyuan wrote a preface for the 1947 expanded genealogy, showing that Lou Kau’s descendants continued to participate in compiling the clan’s cross-regional documentary record.",
    "1949年譜載": "Recorded in the 1949 genealogy",
    "家傳譜載盧華紹字號與澳門創業":
      "The family-biography section records Lou Huashao’s names and his career in Macao",
    "譜牒文本所記家族歷史，非園址事件":
      "Family history recorded in the genealogy, not an event at the garden site",
    "增修本家傳譜記盧華紹“諱華紹，字育諾，號焯之”，並敘其弱冠來澳、經營錢銀找換與寶行錢號的經歷。":
      "The expanded genealogy’s family biography records Lou Huashao’s personal name, courtesy name Yunuo, and style name Zhuozhi, and narrates his move to Macao as a young man and his work in currency exchange and the Baohang money house.",
    "藝文譜收錄娛園雅集詩題與春草堂詩句":
      "The literature section includes a garden-gathering poem title and verses on Chuncao Hall",
    "譜牒所記園景文本，非園址事件":
      "A garden description in the genealogy, not an event at the garden site",
    "增修本藝文譜載《題盧煊仲娛園雅集圖》，同頁詩句並寫春草堂、迴欄、奇石與亭，園景由此進入家族文學記憶。":
      "The expanded genealogy’s literature section includes “Inscription on Lou Xuanzhong’s Garden Gathering Painting”; its verses mention Chuncao Hall, winding balustrades, extraordinary rocks, and pavilions, bringing the garden into the family’s literary memory.",
    "二十六卷增修本鉛印": "Printing of the expanded twenty-six-volume genealogy",
    "盧子駿、盧興原": "Lou Zijun; Lou Xingyuan",
    "1947年增修本於1949年印行；盧興原作序，藝文譜收錄娛園雅集詩題與春草堂詩句。":
      "The edition expanded in 1947 was printed in 1949. Lou Xingyuan wrote a preface, and the literature section includes a poetry title on a gathering at the garden and verses about Chuncao Hall.",
    "1947年增修、1949年印行。新修譜牒擴展了家族文獻結構，也把園主與家族記憶再次寫入譜系。":
      "Revised in 1947 and printed in 1949, the new genealogy expanded the family’s documentary structure and reinscribed the garden owner within clan memory.",
    "培正中學購入部分園地": "Pui Ching Middle School purchases part of the garden",
    "部分園地由租用轉為校方永久校址，宅園整體性繼續收縮。":
      "Part of the garden changed from rented premises to a permanent school site, further reducing the integrity of the former estate.",
    "後花園等園地主要業權歸何賢": "Ho Yin acquires the principal interest in the rear garden",
    "原文只能確定在1960年代，故時間軸以區間顯示，不偽造精確年份。":
      "The source establishes only the 1960s, so the timeline uses a range rather than inventing a precise year.",
    "Amaro 據盧榮錫憶述記錄舊園": "Amaro records the old garden from Lou Rongxi’s recollections",
    "花園仍作嶺南中學小學部校園；同年出版的葡文著述留下舊園布局與景物的重要記憶。":
      "The garden still served as the primary section of Lingnan Middle School; a Portuguese publication issued that year preserves important memories of its layout and scenery.",
    "政府經何賢購入後花園": "Government purchase of the rear garden through Ho Yin",
    "政府購入娛園一部分，隨後拆除校園增建並修復舊園，產權與用途開始向公共公園轉換。":
      "The government bought part of Lou Lim Ioc Garden, then removed school additions and restored the old garden, beginning its conversion into a public park.",
    "修復工程展開並重建養心堂": "Restoration begins and Yangxin Hall is rebuilt",
    "澳葡政府、修復團隊": "Portuguese Macao government and restoration team",
    "1973至1974年修復期間拆除校園增建、修復舊園並重建養心堂，逐步恢復可辨識的園林格局。":
      "During the 1973–74 restoration, school additions were removed, the old garden was repaired, and Yangxin Hall was rebuilt, gradually restoring a recognisable garden layout.",
    "盧廉若公園正式向公眾開放": "Lou Lim Ioc Park opens to the public",
    "修復後開放，正式稱盧廉若公園。舊園空間由此獲得穩定的公共身份。":
      "Following restoration, the site opened as Lou Lim Ioc Park and acquired a stable public identity.",
    "評定為文化財產": "Listed as cultural property",
    "公園被納入文化財產制度，園林的價值判斷從家族地產轉向公共遺產。":
      "The park entered the cultural-property system, shifting its valuation from family real estate to public heritage.",
    "獲亞太旅遊組織文物保護大獎": "Receives the PATA heritage-conservation award",
    "公園修復與荷蘭園馬路建築群修復同獲國際獎項，遺產化獲得更廣傳播。":
      "The park restoration and the restoration of the buildings on Avenida do Conselheiro Ferreira de Almeida received an international award, broadening the reach of the heritage narrative.",
    "“盧園探勝”入選澳門八景": "“Exploring Lou Garden” is selected as one of Macao’s Eight Views",
    "公園從市政公共空間進一步進入城市景觀敍事與旅遊想象。":
      "The park moved from a municipal public space into the city’s landscape narrative and tourist imagination.",
    "養心堂成為盧九家族專題陳列館": "Yangxin Hall becomes a gallery devoted to the Lou Kau family",
    "官方新聞稿明確記載養心堂已為澳門唯一以盧九家族為專題的文物陳列館。":
      "An official press release states that Yangxin Hall is Macao’s only heritage gallery dedicated to the Lou Kau family.",
    "養心堂兼具澳門茶文化館功能": "Yangxin Hall also serves as Macao Tea Culture House",
    "現行遺產文本把澳門茶文化館列為園內文化設施。歷史展示與當代公共文化功能疊加於同一空間。":
      "The current heritage text lists Macao Tea Culture House among the park’s cultural facilities, layering contemporary public functions onto the historical display.",
    "養心堂、春草堂等空間移交文化局": "Yangxin Hall and Chuncao Hall transfer to the Cultural Affairs Bureau",
    "民政總署、澳門文化局": "IACM; Cultural Affairs Bureau",
    "原由民政總署管理的養心堂、春草堂等文化空間及設施，自2016年1月1日起移交文化局管理。":
      "Yangxin Hall, Chuncao Hall, and other cultural spaces and facilities formerly managed by IACM were transferred to the Cultural Affairs Bureau on 1 January 2016.",

    "園地整體": "Garden site",
    "盧家私邸／培正行政樓": "Lou Family Mansion / Pui Ching Administration Building",
    "今培正中學行政樓，昔日盧家私邸與娛園主建築，採用折衷主義風格。":
      "Now the administration building of Pui Ching Middle School, formerly the Lou family residence and principal building of Lou Lim Ioc Garden, in an eclectic style.",
    "盧家私邸位置近似範圍；現存行政樓獨立輪廓未取得":
      "Approximate location area of the Lou family residence; a separate footprint for the present administration building could not be obtained.",
    "春草堂": "Chuncao Hall",
    "主體水榭，黃色外牆、白色線腳、六角形凸出檐廊與綠色琉璃披檐並置。":
      "The principal waterside hall combines yellow walls, white mouldings, a projecting hexagonal veranda, and green glazed eaves.",
    "現存春草堂建築輪廓": "Footprint of the present Chuncao Hall",
    "九曲橋": "Nine-Bend Bridge",
    "組織水上游線與觀景視點。橋折數與具體形制據歷史照片和1960年代布局校核。":
      "The bridge organises movement across the water and frames views. Its number of bends and form are checked against historical photographs and the 1960s layout.",
    "現存九曲橋中心線，橋寬未表示": "Centreline of the present Nine-Bend Bridge; bridge width is not represented",
    "假山與雲淙": "Rockery and Yuncong",
    "疊石、山洞、平台與植物共同形成可登臨的園景高點。":
      "Stacked rocks, grottoes, platforms, and planting form a climbable focal point in the garden.",
    "假山與雲淙位置近似範圍": "Approximate location area of the rockery and Yuncong",
    "養心堂": "Yangxin Hall",
    "1973—74年修復時重建；2012年官方文本稱其已作盧九家族專題陳列空間。":
      "Rebuilt during the 1973–74 restoration; the 2012 official text identifies it as the thematic display space for the Lou Kau family.",
    "現存養心堂建築輪廓": "Footprint of the present Yangxin Hall",
    "校園佔用區": "School-use area",
    "1938年後培正租用園地，1952年購入部分土地；校園與園林長期疊合。":
      "Pui Ching rented the site after 1938 and bought part of it in 1952, producing a long overlap between campus and garden.",
    "今培正中學校園範圍；作事件定位參照，非1938／1952年產權邊界實測":
      "Current Pui Ching campus extent; used as an event-location reference, not as a measured 1938 or 1952 property boundary.",
    "公共入口": "Public entrance",
    "1974年以公園身份開放後，遊覽動線與公共入口重新定義舊園。":
      "After the site opened as a public park in 1974, visitor routes and entrances redefined the old garden.",
    "羅利老馬路公共入口位置近似範圍":
      "Approximate location area of the public entrance on Estrada de Adolfo Loureiro",
    "娛園／盧廉若公園的園地範圍。各期面積口徑不完全一致，圖中只作關係示意。":
      "The site of Lou Lim Ioc Garden and Lou Lim Ioc Park. Because area measurements differ between periods, the diagram is relational rather than measured.",

    "盧華紹｜盧九": "Lou Huashao | Lou Kau",
    "盧廉若｜鴻翔": "Lou Lim Ioc | Hongxiang",
    "盧煊仲": "Lou Xuanzhong",
    "盧怡若": "Lou Yiruo",
    "盧興原": "Lou Xingyuan",
    "購地者、家族第一代核心": "Land purchaser and first-generation family leader",
    "娛園主要營建者、1911年修譜職事": "Principal builder of Lou Lim Ioc Garden and officeholder in the 1911 genealogy",
    "盧廉若之弟，園中雅集題詠": "Younger brother of Lou Lim Ioc; composed poems at garden gatherings",
    "盧九第三子，革命活動家": "Third son of Lou Kau and a revolutionary activist",
    "法學家，1947年修譜作序": "Jurist who wrote a preface for the 1947 genealogy",
    "生卒待考": "Dates unknown",

    "新會潮連": "Chaolian, Xinhui",
    "澳門": "Macao",
    "廣州": "Guangzhou",
    "香港": "Hong Kong",
    "蘆鞭盧氏祖籍與譜牒源頭；具體村址不作精確定位":
      "Ancestral home of the Lubian Lou clan and origin of the genealogy; no precise village point is asserted.",
    "盧華紹購地、盧廉若營園及家族公共活動的核心地點":
      "Core location of Lou Huashao’s land purchase, Lou Lim Ioc’s garden building, and the family’s public activities.",
    "1947年修譜始末記列“駐廣州”協理；亦為培正學校網絡來源":
      "The 1947 genealogy account lists a Guangzhou-based coordinator; the city is also a node in the Pui Ching school network.",
    "1947年修譜始末記列“駐香港”協理；反映跨地族務網絡":
      "The 1947 genealogy account lists a Hong Kong-based coordinator, indicating a cross-territorial clan network.",
    "祖籍—定居": "Ancestral home to settlement",
    "修譜聯絡": "Genealogy liaison",
    "族務網絡": "Clan-network link",

    "文化局 SM008 評定文本": "Cultural Affairs Bureau SM008 listing text",
    "文化局：培正中學行政樓": "Cultural Affairs Bureau: Pui Ching Middle School Administration Building",
    "呂澤強《二十世紀澳門建築遺產保護沿革》":
      "Lü Zeqiang, The Evolution of Architectural Heritage Conservation in Twentieth-Century Macao",
    "《新會潮連蘆鞭盧氏族譜》": "Genealogy of the Lou Clan of Lubian, Chaolian, Xinhui",
    "林廣志《盧九家族研究》": "Lin Guangzhi, A Study of the Lou Kau Family",
    "邵婕《劉光廉生卒年考》": "Shao Jie, “A Study of Liu Guanglian’s Dates of Birth and Death”",
    "澳門旅遊局《認識澳門·盧九家族》": "Macao Government Tourism Office, Meet Macao: The Lou Kau Family",
    "民政總署 2012-01-20 新聞稿": "IACM press release, 20 January 2012",
    "澳門記憶：1927 葬禮影像": "Macau Memory: 1927 funeral photographs",
    "文化局 2016-01-07 新聞稿": "Cultural Affairs Bureau press release, 7 January 2016",
    "澳門記憶歷史影像": "Macau Memory historical images",
    "澳門記憶：盧九條目": "Macau Memory: Lou Kau entry",
    "澳門檔案館 10323 號": "Macao Archives No. 10323",
    "澳門百年歷史地圖": "A Century of Macao Maps",
    "澳門特別行政區政府文化局：《盧廉若公園》SM008 評定文本。":
      "Cultural Affairs Bureau, Macao SAR Government: Lou Lim Ioc Park, SM008 assessment text.",
    "澳門特別行政區政府文化局：《培正中學行政樓》。":
      "Cultural Affairs Bureau, Macao SAR Government: Administration Building of Pui Ching Middle School.",
    "呂澤強：《二十世紀澳門建築遺產保護沿革》，澳門虛擬圖書館，專書圖3-6至圖3-8。":
      "Lü Zeqiang, The Evolution of Architectural Heritage Conservation in Twentieth-Century Macao, Macao Virtual Library, Figs. 3-6 to 3-8.",
    "《新會潮連蘆鞭盧氏族譜》宣統三年本；民國三十六年增修、三十八年印本。":
      "Genealogy of the Lou Clan of Lubian, Chaolian, Xinhui, 1911 edition; revised in 1947 and printed in 1949.",
    "林廣志：《盧九家族研究》，北京：社會科學文獻出版社，2013，第一章、第四章。":
      "Lin Guangzhi, A Study of the Lou Kau Family, Beijing: Social Sciences Academic Press, 2013, chs. 1 and 4.",
    "邵婕：《劉光廉生卒年考》，《澳門研究》2021年第2期，第68—69頁。":
      "Shao Jie, “A Study of Liu Guanglian’s Dates of Birth and Death,” Macao Studies, No. 2 (2021), pp. 68–69.",
    "澳門特別行政區政府旅遊局：《認識澳門·盧九家族》導覽冊。":
      "Macao Government Tourism Office, Meet Macao: The Lou Kau Family, guidebook.",
    "民政總署：《民政總署轄下博物館新春期間免費開放》，2012-01-20。":
      "IACM, “Museums under IACM Open Free of Charge during the Lunar New Year,” 20 January 2012.",
    "澳門記憶館藏歷史照片。圖片權利人及授權條件見各條目，正式發表前須另行確認。":
      "Historical photographs in the Macau Memory collection. Rights holders and permissions are stated in each item and must be confirmed separately before publication.",
    "澳門記憶條目「盧九，1848-1907」。": "Macau Memory entry, “Lou Kau, 1848–1907.”",
    "澳門記憶館藏盧廉若葬禮及送葬行列影像，館藏編號 p0007318—p0007322。":
      "Photographs of Lou Lim Ioc’s funeral and cortège in the Macau Memory collection, items p0007318–p0007322.",
    "發表前須向圖片權利人另行確認授權。":
      "Permission must be confirmed separately with the rights holders before publication.",
    "澳門特別行政區政府文化局：《譚俊榮主持文化局新主管就任 文化資源統一整合納文化局管理》，2016-01-07。":
      "Cultural Affairs Bureau, Macao SAR Government: “Tam Chon Weng Presides over the Inauguration of New Cultural Affairs Bureau Directors as Cultural Resources Are Integrated under the Bureau,” 7 January 2016.",
    "Esri 地形底圖／Nominatim": "Esri topographic base map / Nominatim",
    "地形底圖 Tiles © Esri — Esri, DeLorme, NAVTEQ；培正中學校園、春草堂、養心堂及九曲橋輪廓取自 OpenStreetMap；新會潮連、廣州、香港與澳門定位點由 OpenStreetMap Nominatim 查詢，僅用於區域關係示意。":
      "Topographic base map: Tiles © Esri — Esri, DeLorme, NAVTEQ. Outlines of the Pui Ching campus, Chuncao Hall, Yangxin Hall, and the Nine-Bend Bridge are from OpenStreetMap. Location points for Chaolian, Guangzhou, Hong Kong, and Macao were queried through OpenStreetMap Nominatim and are used only for the regional relational diagram.",
    "中央研究院GIS專題中心「澳門百年歷史地圖」：1904、1912、1931、1945、1986、1991、2005、2012年圖層；1889年圖為美國國會圖書館藏《Planta da península de Macau》。":
      "Academia Sinica GIS Research Center, “A Century of Macao Maps”: layers for 1904, 1912, 1931, 1945, 1986, 1991, 2005, and 2012; the 1889 map is the Library of Congress copy of Planta da península de Macau.",
    "兩期重繪總平面使用許可：CC BY 4.0。": "The redrawn plans for the two periods are used under CC BY 4.0.",
    "澳門檔案館 MO/AH/AC/SA/01/10323，1925年龍田村地段申請卷，第9頁平面圖。":
      "Macao Archives MO/AH/AC/SA/01/10323, 1925 Long Tin Village lot application file, plan on p. 9.",
    "澳門記憶 p0004306；發表前需確認授權": "Macau Memory p0004306; permission must be confirmed before publication",
    "澳門記憶 p0004308；發表前需確認授權": "Macau Memory p0004308; permission must be confirmed before publication",
    "澳門記憶 p0007734；發表前需確認授權": "Macau Memory p0007734; permission must be confirmed before publication",
    "澳門記憶 p0010682；發表前需確認授權": "Macau Memory p0010682; permission must be confirmed before publication",
    "孫中山在娛園春草堂前門廊與澳門友人合影（歷史照片）":
      "Sun Yat-sen with Macao friends at the entrance veranda of Chuncao Hall in Lou Lim Ioc Garden (historical photograph)",
    "盧廉若公園春草堂與荷花池歷史照片":
      "Historical photograph of Chuncao Hall and the lotus pond in Lou Lim Ioc Park",
    "盧家大宅成為培正中學校舍歷史照片":
      "Historical photograph of the Lou family mansion used as a Pui Ching campus",
    "盧廉若公園九曲橋與涼亭歷史照片":
      "Historical photograph of the Nine-Bend Bridge and pavilion in Lou Lim Ioc Park",

    "約 1889": "c. 1889",
    "1960 年代": "1960s",
    "盧華紹（盧九）": "Lou Huashao (Lou Kau)",
    "盧華紹": "Lou Huashao",
    "盧廉若": "Lou Lim Ioc",
    "盧子駿": "Lou Zijun",
    "盧子駿、盧廉若": "Lou Zijun; Lou Lim Ioc",
    "盧廉若、劉光廉、李大全": "Lou Lim Ioc; Liu Guanglian; Li Daquan",
    "孫中山、盧廉若": "Sun Yat-sen; Lou Lim Ioc",
    "Amaro、盧榮錫": "Amaro; Lou Rongxi",
    "培正中學": "Pui Ching Middle School",
    "何賢": "Ho Yin",
    "澳葡政府": "Portuguese Macao government",
    "澳葡政府、何賢": "Portuguese Macao government; Ho Yin",
    "澳門政府": "Macao government",
    "民政總署": "IACM",
    "澳門八景評議會": "Macao Eight Views Selection Committee",
    "澳門文化局": "Cultural Affairs Bureau",

    "跳到主圖": "Skip to main map",
    "盧": "L",
    "回到《一座園林的家族記憶》首頁": "Return to the homepage of “The Family Memory of a Garden”",
    "圖層": "Layers",
    "譜系": "Genealogy",
    "來源": "Sources",
    "分享": "Share",
    "地圖圖層": "Map layers",
    "事件點位": "Event markers",
    "地點名稱": "Place labels",
    "時期園界": "Period boundary",
    "史料照片": "Historical photographs",
    "宅園範圍（推定）": "Estate boundary (reconstructed)",
    "現園邊界": "Present park boundary",
    "親緣、修譜與教育網絡 · 空間關係示意":
      "Kinship, genealogy, and education network · schematic spatial relations",
    "推定宅園範圍": "Reconstructed estate boundary",
    "營建與鼎盛": "Construction and zenith",
    "1904 年澳門半島圖": "Macao Peninsula map, 1904",
    "點位位置示意": "Marker positions are schematic",
    "澳門全圖": "Macao overview",
    "嶺南家族網絡": "Lingnan family network",
    "底圖隨年代切換 · 邊界為研究疊合 · 滾輪縮放 · ← → 逐事件 · 空格播放":
      "Map changes by period · boundaries are research overlays · scroll to zoom · ← → step through events · Space to play",
    "固定展陳視野 · 年份切換園界與點位 · ← → 逐事件 · 空格播放":
      "Fixed presentation view · year controls boundaries and markers · ← → step through events · Space to play",
    "收起編年": "Hide chronicle",
    "關聯人物": "People",
    "空間節點": "Place",
    "資料依據": "Source",
    "查看出處": "View source",
    "查看出處 ↗": "View source ↗",
    "澳門記憶 ↗": "Macau Memory ↗",
    "此年在世人物": "People alive in this year",
    "完整譜系": "Full genealogy",
    "本時期事件": "Events in this period",
    "讀圖說明": "Reading note",
    "1925、1960年代與2025三套底圖承擔不同證據任務。空間點位為關係示意，不是測繪成果。":
      "The 1925, 1960s, and 2025 maps serve different evidentiary purposes. Marker positions are relational diagrams, not survey results.",
    "全時段共用一幅澳門半島底圖；年份只切換園界與事件點位。空間疊合為關係示意，不是測繪成果。":
      "All periods share one Macao Peninsula base map; the year controls only the garden boundary and event markers. The spatial overlay is relational, not a survey result.",
    "1925年 · 娛園全部建造完成": "1925 · Completion of Lou Lim Ioc Garden",
    "盧氏譜系主線": "Lou family main line",
    "生卒年已知者以生命區間表示；待考者只標修譜或生活節點":
      "Known lifespans appear as intervals; uncertain dates are shown only at documented genealogy or life events.",
    "輸入年份": "Enter year",
    "年": "year",
    "族譜依據": "Genealogical basis",
    "盧氏父系主線與關鍵同輩": "Lou family patriline and key contemporaries",
    "譜中可見盧廉若名諱“鴻翔”、世次二十一世。生卒待考者不補擬，佚名諸子不據排行造名。":
      "The genealogy records Lou Lim Ioc under the personal name Hongxiang in the twenty-first generation. No dates or names are invented for uncertain or unnamed sons.",
    "證據與授權": "Evidence and permissions",
    "史料總平面": "Historical general plan",
    "盧廉若公園互動地形圖": "Interactive topographic map of Lou Lim Ioc Park",
    "可縮放和拖動的澳門半島地形圖": "Zoomable and draggable topographic map of the Macao Peninsula",
    "澳門半島歷史地圖": "Historical map of the Macao Peninsula",
    "盧氏家族在嶺南與港澳的活動地點示意":
      "Schematic of Lou family activity sites in Lingnan, Macao, and Hong Kong",
    "查看史料總平面": "Open historical general plan",
    "1925宅園範圍與2025公園範圍示意":
      "Schematic comparison of the 1925 estate boundary and the 2025 park boundary",
    "搜人物、園景、產權或年份": "Search people, places, property, or year",
    "搜索人物、園景、產權或年份": "Search people, places, property, or year",
    "事件類別圖例": "Event-category legend",
    "放大地圖": "Zoom in",
    "縮小地圖": "Zoom out",
    "復位地圖": "Reset map",
    "地圖範圍": "Map scale",
    "關閉浮簽": "Close event card",
    "時期與事件詳情": "Period and event details",
    "盧園家族與園景時間軸": "Lou family and garden timeline",
    "播放": "Play",
    "暫停": "Pause",
    "播放速度": "Playback speed",
    "年份滑塊": "Year slider",
    "上一事件": "Previous event",
    "下一事件": "Next event",
    "關閉譜系": "Close genealogy",
    "關閉來源": "Close sources",
    "關閉總平面": "Close general plan",
    "盧廉若花園史料總平面": "Historical general plan of Lou Lim Ioc Garden",
    "圖譜控制": "Atlas controls",
    "語言": "Language",
    "選擇語言": "Choose language",
    "總平面：": "General plans:",
    "照片：": "Photographs:",
    "空間邊界：": "Spatial boundaries:",
    "1960年代布局圖見呂澤強《二十世紀澳門建築遺產保護沿革》圖3-6；私園／公共園林兩期平面見 Zhou et al. (2026), Fig. 6，CC BY 4.0。兩圖承擔不同證據任務，不作為同一時期實測圖混用。":
      "The 1960s layout appears in Lü Zeqiang, The Evolution of Architectural Heritage Conservation in Twentieth-Century Macao, Fig. 3-6. The plans for the private and public garden phases appear in Zhou et al. (2026), Fig. 6, CC BY 4.0. The two plans serve different evidentiary purposes and are not presented as measured surveys of the same period.",
    "私園／公共園林兩期重繪平面見 Zhou et al. (2026), Fig. 6，CC BY 4.0。公開版不轉載未獲明確公開授權的出版物附圖，也不把示意圖作為同一時期實測圖使用。":
      "The reconstructed plans for the private and public garden phases appear in Zhou et al. (2026), Fig. 6, CC BY 4.0. The public edition does not reproduce publication figures without explicit public-reuse permission and does not present the diagrams as measured surveys of the same period.",
    "澳門記憶館藏歷史照片僅作研究展示。圖片來源頁註明“如需使用有關資料，需徵得有關版權實體的同意”，正式公開發佈前須逐件確認授權。本原型不把照片視為自由許可素材。":
      "Historical photographs from the Macau Memory collection are shown for research only. The source pages state that permission must be obtained from the relevant rights holder before reuse. Permission must therefore be confirmed for each image before public release; this prototype does not treat the photographs as freely licensed material.",
    "圖中點位和色塊用於解釋人物、事件與空間的關係。1967年工程準照第106號附圖仍未取得，內部布局與精確邊界存在不確定性。":
      "Markers and shaded areas explain relationships among people, events, and space. The drawing attached to engineering permit No. 106 of 1967 has not yet been obtained, so the internal layout and precise boundaries remain uncertain."
  };

  const UI_EN = {
    "選擇語言": "Choose language",
    "嶺南家族活動網絡（示意）": "Lingnan family network (schematic)",
    "{mapTitle}。{mapNote}": "{mapTitle}. {mapNote}",
    "{level} 級證據": "Evidence level {level}",
    "園地整體": "Garden site",
    "來源待補": "Source to be added",
    "來源待核": "Source to be verified",
    "{name}：{detail}": "{name}: {detail}",
    "{level}級 · {detail}": "Level {level} · {detail}",
    "{name}｜{detail}｜{source}": "{name} | {detail} | {source}",
    "{name}：{title}": "{name}: {title}",
    "盧廉若公園·邊界隨時間變化": "Lou Lim Ioc Park · boundary changes over time",
    "{year}年 · {title}": "{year} · {title}",
    "{count} 條": "{count} items",
    "此年沒有可確認的在世主幹人物": "No confirmed living main-line family member is recorded for this year.",
    "{generation}世": "Gen. {generation}",
    "生卒年待考": "Dates unknown",
    "1947修譜": "Genealogy revised, 1947",
    "生卒待考": "Dates unknown",
    "譜系人物": "Family member",
    "空間節點": "Place",
    "沒有找到相關人物、園景或事件": "No matching people, places, or events.",
    "事件": "Event",
    "人物": "Person",
    "地點": "Place",
    "當前時間與事件鏈接已複製": "The current year and event link has been copied.",
    "請從地址欄複製當前鏈接": "Copy the current link from the address bar.",
    "播放速度 {speed} 倍": "Playback speed {speed}×",
    "地形底圖載入失敗，已顯示本地研究底圖":
      "The terrain tiles could not be loaded; the local research base map is displayed.",
    "展開編年": "Show chronicle",
    "收起編年": "Hide chronicle"
  };

  const locales = ["tc", "sc", "en"];

  function normalizeLocale(value) {
    if (!value) return null;
    const normalized = String(value).trim().toLowerCase();
    if (["tc", "zh-hant", "zh-tw", "zh-hk", "traditional"].includes(normalized)) return "tc";
    if (["sc", "zh-hans", "zh-cn", "simplified"].includes(normalized)) return "sc";
    if (["en", "en-us", "en-gb", "english"].includes(normalized)) return "en";
    return null;
  }

  function toSimplified(value) {
    return String(value).replace(/[\u3400-\u9fff]/g, (character) => TC_TO_SC[character] || character);
  }

  function localizeText(value, locale) {
    const text = String(value ?? "");
    if (normalizeLocale(locale) === "en") return EN[text] || UI_EN[text] || text;
    if (normalizeLocale(locale) === "sc") return toSimplified(text);
    return text;
  }

  function localize(value, locale) {
    if (typeof value === "string") return localizeText(value, locale);
    if (Array.isArray(value)) return value.map((item) => localize(item, locale));
    if (value && typeof value === "object") {
      return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localize(item, locale)]));
    }
    return value;
  }

  function t(locale, source, variables = {}) {
    const template =
      normalizeLocale(locale) === "en"
        ? UI_EN[source] || EN[source] || source
        : localizeText(source, locale);
    return template.replace(/\{(\w+)\}/g, (match, key) =>
      Object.prototype.hasOwnProperty.call(variables, key) ? String(variables[key]) : match
    );
  }

  window.GARDEN_I18N = {
    defaultLocale: "tc",
    locales,
    normalizeLocale,
    localize,
    localizeText,
    t
  };
})();
