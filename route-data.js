window.RouteSiteData = {
  map: {
    initialView: {
      center: [22.1995, 113.5452],
      zoom: 13.7,
    },
    tileUrl: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
    tileAttribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
  },
  routeOrder: [
    "guanzha",
    "lin-zexu-lianfeng",
    "xian-xinghai",
    "ye-ting",
    "kiang-wu-hospital-museum",
    "chong-sai-yeuk-kuk",
    "zheng-family-house",
    "basic-law",
    "handover-youth",
  ],
  segments: [
    {
      id: "segment-1",
      title: "第一段：口岸入澳與近代開篇",
      subtitle: "關閘 → 林則徐紀念館及蓮峰廟",
      summary:
        "關閘既是現實中的入境口岸，也是澳門與內地聯繫的重要門戶；進入林則徐相關點位後，路線自然開啟晚清中國面對鴉片問題、國家危機與近代轉型的歷史起點。",
      stopIds: ["guanzha", "lin-zexu-lianfeng"],
    },
    {
      id: "segment-2",
      title: "第二段：民族精神與革命抗戰",
      subtitle: "林則徐紀念館及蓮峰廟 → 冼星海紀念館 → 葉挺將軍故居",
      summary:
        "這一段從國家危機意識推進到救亡圖存與民族抗戰。冼星海偏向文化動員與民族文藝，葉挺偏向革命實踐與軍事鬥爭，兩者共同構成抗戰歲月中的家國擔當。",
      stopIds: ["lin-zexu-lianfeng", "xian-xinghai", "ye-ting"],
    },
    {
      id: "segment-3",
      title: "第三段：思想啟蒙與近代中國變革",
      subtitle: "葉挺將軍故居 → 鏡湖歷史紀念館 → 中西藥局舊址 → 鄭家大屋及鄭觀應紀念館",
      summary:
        "此段把澳門放回近代中國轉型史，從葉挺所代表的革命實踐，回望孫中山、鏡湖歷史紀念館所映現的抗戰醫療與社會救助網絡，以及鄭觀應所代表的思想啟蒙、社會變革與家國探索。",
      stopIds: ["ye-ting", "kiang-wu-hospital-museum", "chong-sai-yeuk-kuk", "zheng-family-house"],
    },
    {
      id: "segment-4",
      title: "第四段：回歸後的現代澳門收束",
      subtitle:
        "鄭家大屋及鄭觀應紀念館 → 澳門基本法紀念館 → 澳門回歸賀禮陳列館＋青少年愛國愛澳教育基地",
      summary:
        "先由澳門基本法紀念館完成從歷史中國到當代制度秩序的轉入，再以回歸賀禮陳列館與青少年愛國愛澳教育基地作為情感與教育上的終點，收束為國家關懷、回歸記憶與價值傳承。",
      stopIds: ["zheng-family-house", "basic-law", "handover-youth"],
    },
  ],
  stops: [
    {
      id: "guanzha",
      order: 1,
      title: "關閘",
      shortTitle: "關閘",
      segmentId: "segment-1",
      category: "入口起點",
      location: [22.215, 113.55],
      focusZoom: 16.2,
      intro:
        "作為進入澳門的重要門戶，關閘不只是空間起點，也象徵澳門與內地之間長期而緊密的歷史聯繫。",
      cardSummary:
        "從入境口岸切入，為整條路線建立「由現實空間進入近代中國歷史」的開篇視角。",
      detailLead:
        "在研學路線中，關閘承擔的是「進入」與「轉場」的雙重功能。它既讓參與者在身體感受上完成由內地進入澳門的轉換，也提示澳門歷史從來不是孤立於中國之外的。",
      bullets: [
        "作為整條主線的現實入澳起點，便於從城市空間層面開場。",
        "可用來引入邊界、門戶、往來與主權等核心關鍵詞。",
        "適合在正式出發前完成導言、分組與安全說明。",
      ],
      homeImages: [
        "./assets/stops/guanzha/1.jpg",
        "./assets/stops/guanzha/2.JPG",
        "./assets/stops/guanzha/3.jpg",
      ],
      mediaVideo: "./assets/videos/guanzha.mp4",
      detailImages: [
        "./assets/stops/guanzha/1.jpg",
        "./assets/stops/guanzha/2.JPG",
        "./assets/stops/guanzha/3.jpg",
      ],
      placeholders: ["場域照片占位", "口岸動線示意占位", "導入短片占位"],
      children: [
        {
          title: "關閘現場導入",
          summary:
            "建議以 3 至 5 分鐘的現場導言說明澳門與內地之間的聯繫，並把整條研學路線的問題意識交代清楚。",
        },
      ],
    },
    {
      id: "lin-zexu-lianfeng",
      order: 2,
      title: "林則徐紀念館及蓮峰廟",
      shortTitle: "林則徐館及蓮峰廟",
      segmentId: "segment-1",
      category: "合併主點位",
      location: [22.20825, 113.54825],
      focusZoom: 17,
      intro:
        "此站在路線上作為一個合併主點位呈現，但詳情中分開介紹林則徐紀念館與蓮峰廟，並強調兩者在澳門近代歷史中的相互關聯。",
      cardSummary:
        "以禁煙、主權與地方社會記憶作為切入點，打開晚清危機與近代中國轉型的歷史場景。",
      detailLead:
        "林則徐紀念館與蓮峰廟地理位置相近，適合在路線上合併規劃。進入詳情頁後則分別展開，一方面呈現林則徐禁煙與主權意識的國家敘事，另一方面也保留蓮峰廟作為地方信仰與歷史記憶場域的層次。",
      bullets: [
        "首頁與地圖上作為一個主點位，降低路線節奏的割裂感。",
        "詳情頁拆分為兩個子模組，方便後續分別補充史料與展陳內容。",
        "可在共通解讀中強調林則徐巡視澳門時與蓮峰廟相關的歷史連結。",
      ],
      placeholders: ["紀念館照片占位", "蓮峰廟照片占位", "雙點位關係圖占位", "館內影片占位"],
      children: [
        {
          title: "林則徐紀念館",
          summary:
            "以禁煙運動、國家危機與主權宣示為核心，呈現林則徐在澳門相關歷史中的關鍵意義，適合作為近代中國問題意識的正式開篇。",
        },
        {
          title: "蓮峰廟",
          summary:
            "作為地方信仰與社會記憶空間，蓮峰廟不僅承載澳門社區生活，也能與晚清邊界、地方社會與國家危機的敘事互相勾連。",
        },
        {
          title: "共通解讀",
          summary:
            "兩者相鄰，便於把國家層面的禁煙與主權問題，和地方層面的民間記憶、社會生活、歷史感知放到同一站中處理，形成由大歷史進入具體場域的過渡。",
        },
      ],
    },
    {
      id: "xian-xinghai",
      order: 3,
      title: "冼星海紀念館",
      shortTitle: "冼星海紀念館",
      segmentId: "segment-2",
      category: "抗戰精神",
      location: [22.201, 113.547],
      focusZoom: 16.8,
      intro:
        "冼星海代表文化動員、民族文藝與抗戰精神，是這條路線中把家國情感推向高點的重要站位。",
      cardSummary:
        "以音樂、民族情感與抗戰記憶，將「救亡圖存」從思想層面推向文化動員與精神感召。",
      detailLead:
        "冼星海紀念館適合作為抗戰段落中的情感節點。它不只是人物紀念空間，也能讓參與者理解文化如何成為民族抗戰的一部分。",
      bullets: [
        "可作為革命實踐與文化救亡之間的銜接點。",
        "後續適合補入音訊、影片與互動媒體內容。",
        "有利於把抽象的民族精神轉化為可感知的聽覺與情感經驗。",
      ],
      homeImages: [
        "./assets/stops/xian-xinghai/1.JPG",
        "./assets/stops/xian-xinghai/2.JPG",
        "./assets/stops/xian-xinghai/3.jpg",
      ],
      mediaVideo: "./assets/videos/xian-xinghai.mp4",
      detailImages: [
        "./assets/stops/xian-xinghai/1.JPG",
        "./assets/stops/xian-xinghai/2.JPG",
        "./assets/stops/xian-xinghai/3.jpg",
        "./assets/stops/xian-xinghai/4.JPG",
        "./assets/stops/xian-xinghai/正门 (2).JPG",
        "./assets/stops/xian-xinghai/黄河大合唱手稿.JPG",
      ],
      placeholders: ["人物照片占位", "音樂影音模組占位", "展陳亮點占位"],
      children: [
        {
          title: "人物與抗戰文藝",
          summary:
            "聚焦冼星海在抗戰年代以音樂投入民族救亡的歷史意義，說明文藝並非革命之外的附屬物，而是凝聚共同體的重要方式。",
        },
      ],
    },
    {
      id: "ye-ting",
      order: 4,
      title: "葉挺將軍故居",
      shortTitle: "葉挺故居",
      segmentId: "segment-2",
      category: "革命實踐",
      location: [22.1995, 113.545],
      focusZoom: 16.8,
      intro:
        "葉挺將軍故居偏重革命實踐、軍事鬥爭與家國擔當，與冼星海紀念館一起構成抗戰段落的雙核心。",
      cardSummary:
        "由文化救亡轉入革命行動，強化人物生命史與國家命運之間的關聯。",
      detailLead:
        "葉挺將軍故居可把研學敘事從抽象的歷史危機推進到具體的革命實踐，讓參與者看見個人、家庭與國家之間如何在動盪時代彼此牽動。",
      bullets: [
        "是路線中最能體現革命實踐與家國擔當的核心場館之一。",
        "適合搭配人物生平時間軸與重大事件節點圖示。",
        "後續可擴充口述史、視頻訪談與導覽音訊。",
      ],
      homeImages: [
        "./assets/stops/ye-ting/1.JPG",
        "./assets/stops/ye-ting/2.JPG",
        "./assets/stops/ye-ting/3.JPG",
      ],
      mediaVideo: "./assets/videos/yeting.mp4",
      detailImages: [
        "./assets/stops/ye-ting/1.JPG",
        "./assets/stops/ye-ting/2.JPG",
        "./assets/stops/ye-ting/3.JPG",
        "./assets/stops/ye-ting/4.JPG",
        "./assets/stops/ye-ting/5.JPG",
        "./assets/stops/ye-ting/6.JPG",
      ],
      placeholders: ["故居外觀占位", "人物生平占位", "影片模組占位"],
      children: [
        {
          title: "故居與革命歲月",
          summary:
            "以葉挺在澳門的生活痕跡與革命經歷為線索，建立由地方空間通向國家歷史的敘事橋樑。",
        },
      ],
    },
    {
      id: "kiang-wu-hospital-museum",
      order: 5,
      title: "鏡湖歷史紀念館",
      shortTitle: "鏡湖歷史紀念館",
      segmentId: "segment-3",
      category: "抗戰醫療與救助",
      location: [22.199, 113.542],
      focusZoom: 16.9,
      intro:
        "鏡湖歷史紀念館是這條主線中新加入的重要節點，既可承接近代中國的思想與社會變革，也能把澳門在抗戰醫療、社會救助與香港大營救中的角色具體呈現出來。",
      cardSummary:
        "從鏡湖醫院的歷史出發，補足澳門在戰時醫療救助、革命實踐與社會網絡中的多重角色。",
      detailLead:
        "在這條研學路線中，鏡湖歷史紀念館不只是醫療慈善史的展示空間，更是理解澳門如何在民族危機中承擔救助、接應與社會支援功能的重要場域。它讓近代中國的變革不只停留於人物與思想，也落到具體機構、社會組織與城市網絡的層面。",
      bullets: [
        "可補足整條路線中較少被看見的抗戰醫療與社會救助面向。",
        "適合結合柯麟、香港大營救與鏡湖醫院慈善網絡來展開解讀。",
        "能作為葉挺故居與中西藥局之間的過渡點，把革命、社會與思想三條線索連接起來。",
      ],
      homeImages: [
        "./assets/stops/kiang-wu-hospital-museum/1.JPG",
        "./assets/stops/kiang-wu-hospital-museum/2.JPG",
        "./assets/stops/kiang-wu-hospital-museum/3.JPG",
      ],
      mediaVideo: "./assets/videos/jinghu.mp4",
      detailImages: [
        "./assets/stops/kiang-wu-hospital-museum/1.JPG",
        "./assets/stops/kiang-wu-hospital-museum/2.JPG",
        "./assets/stops/kiang-wu-hospital-museum/3.JPG",
        "./assets/stops/kiang-wu-hospital-museum/4.JPG",
        "./assets/stops/kiang-wu-hospital-museum/5.JPG",
        "./assets/stops/kiang-wu-hospital-museum/IMG_6861.JPG",
        "./assets/stops/kiang-wu-hospital-museum/IMG_7769-1.png",
      ],
      placeholders: ["紀念館背景影片占位", "館內歷史照片占位", "醫療救助史料占位", "香港大營救線索占位"],
      children: [
        {
          title: "鏡湖醫院與慈善醫療傳統",
          summary:
            "可從鏡湖醫院的創辦、慈善醫療與城市公共服務角色切入，說明澳門近代社會組織如何在日常中形成面向國家危機的支撐力量。",
        },
        {
          title: "抗戰救助與香港大營救",
          summary:
            "可圍繞抗戰時期鏡湖醫院參與救助難民、支援香港大營救及相關醫療網絡的歷史，呈現澳門在民族危機中的實際貢獻。",
        },
        {
          title: "柯麟與革命實踐",
          summary:
            "可進一步把鏡湖歷史紀念館中的人物線索與澳門本地革命實踐串聯起來，使其與整條研學主線中的革命、救亡與家國敘事互相呼應。",
        },
      ],
    },
    {
      id: "chong-sai-yeuk-kuk",
      order: 6,
      title: "中西藥局舊址",
      shortTitle: "中西藥局舊址",
      segmentId: "segment-3",
      category: "思想轉折",
      location: [22.1945, 113.54],
      focusZoom: 16.8,
      intro:
        "中西藥局舊址聚焦孫中山在澳門由行醫轉向革命的關鍵節點，是近代思想與社會變革的重要轉折空間。",
      cardSummary:
        "從醫者、知識與城市網絡切入，展示近代中國變革不只發生於戰場，也孕育於社會與思想空間中。",
      detailLead:
        "在整條研學主線中，中西藥局舊址負責承接第三段的思想啟蒙主題，讓革命不只被看作結果，也被理解為長期積累的思想與社會條件。",
      bullets: [
        "有助於把革命史補足為思想史與社會史。",
        "可與鄭觀應形成前後呼應，搭建近代中國變革的人物鏈條。",
        "適合後續加入地圖、街區與城市生活的歷史材料。",
      ],
      homeImages: [
        "./assets/stops/chong-sai-yeuk-kuk/1.jpeg",
        "./assets/stops/chong-sai-yeuk-kuk/2.jpeg",
        "./assets/stops/chong-sai-yeuk-kuk/3.JPG",
      ],
      mediaVideo: "./assets/videos/chong-sai-yeuk-kuk.mp4",
      detailImages: [
        "./assets/stops/chong-sai-yeuk-kuk/1.jpeg",
        "./assets/stops/chong-sai-yeuk-kuk/2.jpeg",
        "./assets/stops/chong-sai-yeuk-kuk/3.JPG",
        "./assets/stops/chong-sai-yeuk-kuk/4.jpeg",
        "./assets/stops/chong-sai-yeuk-kuk/5.JPG",
        "./assets/stops/chong-sai-yeuk-kuk/内部场景（1楼.JPG",
        "./assets/stops/chong-sai-yeuk-kuk/大门（横板.JPG",
        "./assets/stops/chong-sai-yeuk-kuk/大门（竖版.JPG",
        "./assets/stops/chong-sai-yeuk-kuk/灰塑工艺.JPG",
      ],
      placeholders: ["舊址照片占位", "城市街區資料占位", "互動時間軸占位"],
      children: [
        {
          title: "由行醫到革命",
          summary:
            "可圍繞孫中山在澳門的活動與思想轉變，呈現近代中國革命如何從醫療、社會接觸與城市經驗中逐漸成形。",
        },
      ],
    },
    {
      id: "zheng-family-house",
      order: 7,
      title: "鄭家大屋及鄭觀應紀念館",
      shortTitle: "鄭家大屋及鄭觀應館",
      segmentId: "segment-3",
      category: "思想啟蒙",
      location: [22.1861, 113.536],
      focusZoom: 16.6,
      intro:
        "鄭家大屋及鄭觀應紀念館是思想啟蒙段落的壓軸，以鄭觀應與《盛世危言》帶出近代中國的自強、改革與救亡圖存。",
      cardSummary:
        "把澳門納入近代中國轉型史之中，讓思想資源與地方空間之間形成清晰對應。",
      detailLead:
        "作為第三段的關鍵終點，鄭家大屋及鄭觀應紀念館不只是人物紀念地，也承擔了把澳門放回近代中國知識史與改革史的重要任務。",
      bullets: [
        "適合做較完整的文獻、人物與時代背景補充。",
        "可與中西藥局舊址共同構成思想啟蒙段的主體。",
        "未來很適合擴充為深度閱讀、原文摘錄與研究延伸入口。",
      ],
      homeImages: [
        "./assets/stops/zheng-family-house/1.png",
        "./assets/stops/zheng-family-house/2.jpg",
        "./assets/stops/zheng-family-house/3.jpg",
      ],
      mediaVideo: "./assets/videos/zheng-family-house.mp4",
      detailImages: [
        "./assets/zheng/background.jpg",
        "./assets/stops/zheng-family-house/1.png",
        "./assets/stops/zheng-family-house/2.jpg",
        "./assets/stops/zheng-family-house/3.jpg",
        "./assets/stops/zheng-family-house/4.jpeg",
        "./assets/stops/zheng-family-house/5.jpg",
        "./assets/stops/zheng-family-house/大屋内部.jpg",
        "./assets/stops/zheng-family-house/纪念馆内部.jpg",
        "./assets/stops/zheng-family-house/纪念馆内部 (2).jpg",
        "./assets/stops/zheng-family-house/郑观应纪念馆.jpg",
        "./assets/stops/zheng-family-house/郑观应纪念馆 (2).jpg",
      ],
      placeholders: ["大屋外觀占位", "紀念館展陳占位", "文獻資料占位"],
      children: [
        {
          title: "鄭家大屋",
          summary:
            "從建築與家族空間切入，可讓參與者感受澳門近代知識與社會網絡的具體生活場景。",
        },
        {
          title: "鄭觀應紀念館",
          summary:
            "以鄭觀應的思想與《盛世危言》為核心，呈現近代知識人如何思考國家困境、自強與制度變革。",
        },
      ],
    },
    {
      id: "basic-law",
      order: 8,
      title: "澳門基本法紀念館",
      shortTitle: "基本法紀念館",
      segmentId: "segment-4",
      category: "制度轉入",
      location: [22.1915, 113.553],
      focusZoom: 17,
      intro:
        "澳門基本法紀念館承接回歸段落中的制度敘事，完成從歷史中國走向當代澳門治理秩序的轉入。",
      cardSummary:
        "將回歸後的現代澳門放入制度與法治框架中理解，而不只是停留於歷史事件本身。",
      detailLead:
        "在整條主線中，澳門基本法紀念館提供的是制度視角。它讓前面累積的歷史情感與國家敘事，最終落到當代澳門如何被理解與治理的現實框架中。",
      bullets: [
        "適合承接主權回歸後的制度安排與法治表述。",
        "可與回歸賀禮館形成「制度 + 記憶」的雙結尾。",
        "後續可加入法條導覽、互動問答或教學模組。",
      ],
      placeholders: ["館內展牆占位", "制度解讀圖卡占位", "影片占位"],
      children: [
        {
          title: "制度敘事",
          summary:
            "以澳門基本法為核心，說明回歸後的澳門如何在國家框架之下維持並發展自身制度秩序。",
        },
      ],
    },
    {
      id: "handover-youth",
      order: 9,
      title: "澳門回歸賀禮陳列館＋青少年愛國愛澳教育基地",
      shortTitle: "回歸館＋教育基地",
      segmentId: "segment-4",
      category: "合併主點位",
      location: [22.191, 113.552],
      focusZoom: 17,
      intro:
        "這是整條主線的情感與教育終點，路線上作為合併主點位呈現，詳情頁內則分開介紹回歸賀禮陳列館與青少年愛國愛澳教育基地。",
      cardSummary:
        "由國家關懷、回歸記憶與青年教育傳承共同收束，形成完整的愛國愛澳敘事結尾。",
      detailLead:
        "當路線走到最後，回歸賀禮陳列館與青少年愛國愛澳教育基地共同承擔起情感昇華與價值轉譯的任務。前者偏向歷史見證與國家關懷，後者偏向教育實踐與代際傳承。",
      bullets: [
        "首頁與地圖上合併呈現，便於收束終點氣氛。",
        "詳情頁拆分為兩個子模組，方便後續分別補足展陳與活動內容。",
        "非常適合放置影片、回歸史料、青年活動照片與教學成果。",
      ],
      placeholders: ["回歸賀禮照片占位", "教育基地活動占位", "終章影片占位", "情感收束圖版占位"],
      children: [
        {
          title: "澳門回歸賀禮陳列館",
          summary:
            "可聚焦回歸儀式、賀禮象徵與國家關懷，將主權回歸的歷史記憶轉化為可視化、可感知的參觀經驗。",
        },
        {
          title: "青少年愛國愛澳教育基地",
          summary:
            "可作為整條路線的價值教育終點，把歷史理解延伸到今日的青年培養、身份認同與實踐行動。",
        },
        {
          title: "共通解讀",
          summary:
            "兩者共同構成「回歸記憶 + 青年傳承」的終章結構，使整條路線不只是回望歷史，也面向當代與未來。",
        },
      ],
    },
  ],
};
