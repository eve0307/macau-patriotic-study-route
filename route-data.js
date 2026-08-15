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
      detailTable: [
        { label: "歷史性質", value: "明清時期澳門與內地之間的邊界關卡，中國對澳門行使管治權的重要地理象徵" },
        { label: "開設時間", value: "明朝萬曆二年（1574年）始建木閘；萬曆四十年（1612年）壘石為關；清康熙十二年（1673年）重修" },
        { label: "歷史地址", value: "澳門半島最北端，毗鄰珠海市拱北口岸（古關閘原位於關閘馬路中段蓮花莖上）" },
        { label: "相關人物", value: "龐尚鵬（倡建者）、張鳴岡（壘石為關者）、申良翰（重修者）、林則徐（1839年經此巡閱澳門）、亞馬留（João Maria Ferreira do Amaral，1849年被刺於關閘附近）" },
        { label: "介紹", value: "關閘作為明清時期澳門與內地之間的邊界關卡，見證澳門在晚清至民國之際的思想啟蒙、人物往來與革命網絡形成。古關閘石匾額關閘門現存市政署大樓，是明清中國對澳門行使主權及近代殖民擴張的重要歷史見證，關閘拱門建築本身亦為澳門城市發展的實物史料。" },
      ],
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
      children: [],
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
      intro: "",
      cardSummary:
        "以禁煙、主權與地方社會記憶作為切入點，打開晚清危機與近代中國轉型的歷史場景。",
      detailLead: "",
      detailTable: [
        { label: "歷史性質", value: "清代中國官員巡視澳門時的正式駐節公所（官廟），林則徐禁煙運動與宣示主權的歷史現場" },
        { label: "開設時間", value: "蓮峰廟約建於明萬曆年間（約1592年），古名天妃廟；林則徐紀念館1997年11月落成" },
        { label: "歷史地址", value: "澳門罅些喇提督大馬路，蓮峰廟前廣場左側（望廈山北麓）" },
        { label: "相關人物", value: "林則徐（欽差大臣，1839年9月3日巡閱澳門）、鄧廷楨（兩廣總督）、羅復晉（雍正元年撰鼎建記事碑）、鍾英（嘉慶年間海防軍民同知）" },
        { label: "介紹", value: "林則徐巡閱澳門是虎門銷煙後中國政府對澳門行使主權的重要延續行動；蓮峰廟內清代碑刻及亭台遺跡為禁煙禦侮歷史的直接物證；林則徐紀念館為大陸以外第一家民間團體所建的林則徐專題館。林則徐紀念館及蓮峰廟也讓人更清楚理解澳門如何成為連接國家敘事與地方歷史記憶的重要場域。" },
      ],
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
      detailTable: [
        { label: "歷史性質", value: "紀念澳門之子冼星海的專題紀念館，屬國家級抗戰紀念設施" },
        { label: "開設時間", value: "原建築建於1950年代；2019年11月開館；2020年列入國家級抗戰紀念設施名錄" },
        { label: "歷史地址", value: "澳門俾利喇街151-153號" },
        { label: "相關人物", value: "冼星海、拜卡達莫娃" },
        { label: "介紹", value: "冼星海紀念館位於澳門俾利喇街151-153號，原為一座帶花園的兩層西式別墅，曾作為高級公務員寓所。作為紀念澳門之子冼星海的專題紀念館，它呈現了澳門在抗戰救亡、社會動員與回歸認同中的歷史角色，也讓文化如何凝聚民族情感變得更可感知。" },
      ],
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
      detailTable: [
        { label: "歷史性質", value: "葉挺在澳門韜晦時期的故居，兼具革命人物紀念與愛國主義教育場所性質" },
        { label: "開設時間", value: "建築始建於1920年代；1932年葉挺購入居住；2014年對外開放為故居展館" },
        { label: "歷史地址", value: "澳門賈伯樂提督街76號" },
        { label: "相關人物", value: "葉挺、李秀文" },
        { label: "介紹", value: "葉挺將軍故居作為葉挺在澳門韜晦時期的故居，體現了澳門在抗戰救亡、社會動員與回歸認同中的歷史角色。它既是葉挺將軍及其家庭在澳門生活的真實空間，也把革命人物的生命史與家國命運緊密連接起來。" },
      ],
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
      detailTable: [
        { label: "歷史性質", value: "展示鏡湖醫院慈善救濟與抗戰貢獻的歷史紀念館" },
        { label: "開設時間", value: "1989年落成；2001年擴建；2025年列入國家級抗戰紀念設施名錄" },
        { label: "歷史地址", value: "澳門連勝街68號鏡湖慈善會大院內" },
        { label: "相關人物", value: "柯麟、孫中山、何賢、林炳炎、馬萬祺" },
        { label: "介紹", value: "鏡湖醫院成立於一八七一年，是澳門歷史最悠久的華人醫療機構和慈善組織。鏡湖歷史紀念館把這一傳統與抗戰時期的醫療救助、社會動員和愛國實踐連接起來，讓澳門在民族危機中的實際貢獻得到更具體的呈現。" },
      ],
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
      detailTable: [
        { label: "歷史性質", value: "孫中山在澳門開設的西醫藥局及贈醫診所，澳門華人西醫事業的重要起點" },
        { label: "開設時間", value: "1892年12月18日（光緒十八年）" },
        { label: "歷史地址", value: "澳門草堆街80號（另有記載為84號）" },
        { label: "相關人物", value: "孫中山（孫逸仙，1866–1925）、吳節薇（借款擔保人）、陳席儒（資助者，華僑富商陳芳次子）、陸皓東、楊鶴齡、楊心如（早期革命同志）、陳孔屏（託付代理人，後為革命烈士）" },
        { label: "介紹", value: "中西藥局舊址是孫中山從「醫人」到「醫國」思想轉變的關鍵場所，也是澳門第一位華人西醫行醫的歷史現場。它不只承載醫療史意義，也讓近代革命如何從城市生活、知識流動與人物交往中逐步成形變得更加清晰。" },
      ],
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
        "鄭家大屋及鄭觀應紀念館不只是人物紀念地，也承擔了把澳門放回近代中國知識史與改革史的重要任務。",
      detailTable: [
        { label: "歷史性質", value: "鄭觀應家族故居，為澳門規模最大的院落式民居，唯一榮祿大夫第，中西並存，2005年列入世界遺產" },
        { label: "開設時間", value: "1869年始建；2010年開放" },
        { label: "歷史地址", value: "龍頭左巷10號（亞婆井前地對面）" },
        { label: "相關人物", value: "鄭文瑞（始建者）、鄭觀應（思想家，《盛世危言》作者）、康有為（維新領袖）" },
        { label: "介紹", value: "鄭家大屋作為鄭觀應家族故居，不但是澳門規模最大的院落式民居，也是近代實業救國與維新思想啟蒙的重要空間。它把家族居所、思想史與澳門的中西建築文化並置在同一場域中，讓近代中國變革的地方根基更具體可見。" },
      ],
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
      detailTable: [
        { label: "歷史性質", value: "宣傳憲法與澳門基本法、展示回歸後制度實踐的重要專題紀念館" },
        { label: "開設時間", value: "2007年設基本法常設展；2013年開館；2025年全面重整後重開" },
        { label: "歷史地址", value: "澳門新口岸畢仕達大馬路綜藝館正門左側" },
        { label: "相關人物", value: "吳邦國、崔世安、岑浩輝、鄭新聰、劉顯法" },
        { label: "介紹", value: "澳門基本法紀念館是宣傳憲法與澳門基本法、展示回歸後制度實踐的重要專題紀念館。紀念館所在地綜藝館本身就是一九九九年澳門回歸政權交接的重要見證地，因此這一站既指向制度建構，也指向回歸後澳門身份認同的公共記憶。" },
      ],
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
      detailTable: [
        { label: "歷史性質", value: "集回歸賀禮展示與青少年愛國愛澳教育於一體的主題場館" },
        { label: "開設時間", value: "2003年動工；2004年12月開館；2020年12月教育基地揭幕" },
        { label: "歷史地址", value: "澳門新口岸冼星海大馬路澳門文化中心廣場側" },
        { label: "介紹", value: "青少年愛國愛澳教育基地及澳門回歸賀禮陳列館把回歸賀禮展示、國家關懷記憶與青年教育實踐收束在同一終點。這一站不只是回望一九九九年後的歷史節點，也把愛國愛澳傳統轉化為面向下一代的公共教育資源。" },
      ],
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
