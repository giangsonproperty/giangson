/**
 * 越南江山不動產 — 中央資料設定檔 (data.js)
 * =====================================================================
 * 之後要新增公寓建案、修改辦公室聯絡方式、或更新最新動態，
 * 只需要修改這個檔案即可，完全不需要改動其他程式碼！
 * =====================================================================
 */

window.GS_DATA = {
  // 1. 品牌與聯絡資訊
  brand: {
    name: {
      tw: '越南江山不動產',
      cn: '越南江山不动产',
      en: 'Giang Son Property'
    },
    legalName: 'GIANG SON PROPERTY INVESTMENT CO.,LTD',
    shortName: '越南江山',
    tagline: {
      tw: '越南精選公寓・海外置產顧問',
      cn: '越南精选公寓・海外置产顾问',
      en: 'Premier Property Viet Nam'
    },
    lineUrl: 'https://lin.ee/85DWcn0',
    lineId: '@gsproperty',
    phoneDisplay: '+84 359 409 139',
    phoneHref: 'tel:+84359409139',
    office: {
      name: {
        tw: '江山不動產 辦公室（Citilight Tower）',
        cn: '江山不动产 办公室（Citilight Tower）',
        en: 'Giang Son Office (Citilight Tower)'
      },
      address: {
        tw: 'Citilight Tower・胡志明市第 1 郡',
        cn: 'Citilight Tower・胡志明市第 1 郡',
        en: 'Citilight Tower, District 1, Ho Chi Minh City'
      },
      lat: 10.7902778,
      lng: 106.6947222,
      mapsUrl: 'https://maps.app.goo.gl/cFdTVjBfBkUTK2Qq6'
    }
  },

  // 2. 支援城市清單（日後新增河內等越南城市建案會自動歸類）
  cities: [
    {
      id: 'hcmc',
      name: { tw: '胡志明市', cn: '胡志明市', en: 'Ho Chi Minh City' },
      center: [10.7955, 106.732],
      zoom: 12
    },
    {
      id: 'hanoi',
      name: { tw: '河內', cn: '河内', en: 'Hanoi' },
      center: [21.0285, 105.8542],
      zoom: 12
    }
  ],

  // 3. 公寓建案資料清單（共 6 座完整旗艦專頁建案）
  projects: [
    {
      id: 'masteri-ct2-flagship',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'presale',
      featured: true,
      isFlagship: true,
      pinLabel: {
        tw: '🏢 Masteri CT2',
        cn: '🏢 Masteri CT2',
        en: '🏢 Masteri CT2'
      },
      name: {
        tw: 'Masteri CT2 – The Global City',
        cn: 'Masteri CT2 – The Global City',
        en: 'Masteri CT2 – The Global City'
      },
      developer: 'Masterise Homes®',
      district: {
        tw: '第二郡',
        cn: '第二郡',
        en: 'District 2'
      },
      locationText: {
        tw: '胡志明市・第 2 郡 The Global City',
        cn: '胡志明市・第 2 郡 The Global City',
        en: 'The Global City, District 2, HCMC'
      },
      lat: 10.801482,
      lng: 106.770348,
      mapsUrl: 'https://maps.app.goo.gl/mwPTjdujTbTncEvKA',
      embedDetailUrl: './projects/masteri-ct2.html?embed=1',
      detailPageUrl: './projects/masteri-ct2.html',

      unitPriceVnd: 110000000,
      totalPriceMinVnd: 2890000000,
      totalPriceMaxVnd: 10680000000,
      areaMinSqm: 25.4,
      areaMaxSqm: 111.6,
      defaultCalcAreaSqm: 70,
      defaultCalcRentVnd: 28000000,

      handover: {
        tw: '2029年（以合約為準）',
        cn: '2029年（以合同为准）',
        en: '2029 (Subject to SPA)'
      },
      ownership: {
        tw: '長期所有權（適用於越南公民）；外國人適用 50 年。',
        cn: '长期所有权（适用于越南公民）；外国人适用 50 年。',
        en: 'Freehold for Vietnamese citizens; 50-year leasehold for foreigners.'
      },
      scale: {
        tw: '兩座 25-26 層塔樓、5 層商辦裙樓與兩層地下室。',
        cn: '两座 25-26 层塔楼、5 层商办裙楼与两层地下室。',
        en: 'Two 25–26 storey residential towers, 5-storey podium, 2 basements.'
      },
      unitTypes: {
        tw: '套房 ～ 四房（含 7 大格局圖與價目表）',
        cn: '套房 ～ 四房（含 7 大格局图与价目表）',
        en: 'Studio – 4BR (7 Layouts & Price Table)'
      },
      areaRangeText: '25.4㎡ ～ 111.6㎡',
      pricePerSqmText: {
        tw: '110,000,000 越南盾 / ㎡',
        cn: '110,000,000 越南盾 / ㎡',
        en: '110,000,000 VND / sqm'
      },
      totalPriceRangeText: {
        tw: '2,890,000,000 ～ 10,680,000,000 越南盾',
        cn: '2,890,000,000 ～ 10,680,000,000 越南盾',
        en: '2.89B – 10.68B VND'
      },
      tags: {
        tw: ['7大格局圖', '三大付款方案', '26項公設', '有外國人配額'],
        cn: ['7大格局图', '三大付款方案', '26项公设', '有外国人配额'],
        en: ['7 Floor Plans', '3 Payment Plans', '26 Amenities', 'Foreign Quota']
      },
      summary: {
        tw: '坐落胡志明第 2 郡 The Global City 音樂噴泉湖畔，收錄 15 分鐘生活圈、B 棟樓層平面圖、7 大互動格局圖、26 項公設與三大付款方案。',
        cn: '坐落胡志明第 2 郡 The Global City 音乐喷泉湖畔，收录 15 分钟生活圈、B 栋楼层平面图、7 大互动格局图、26 项公设与三大付款方案。',
        en: 'Waterfront residences in The Global City with 7 floor plans, 26 amenities, pricing table & 3 payment policies.'
      },
      images: [
        {
          src: './assets/projects/masteri-ct2/01-fountain-twilight.jpg',
          caption: { tw: '黃昏音樂噴泉水舞湖景實境示意', cn: '黄昏音乐喷泉水舞湖景实境示意', en: 'Twilight Musical Fountain View' }
        }
      ],
      disclaimer: {
        tw: '圖面與參考面積依 Masterise Homes 公開資料。實際格局、面積與銷售狀態以書面資料為準。',
        cn: '图面与参考面积依 Masterise Homes 公开资料。实际格局、面积与销售状态以书面资料为准。',
        en: 'Layouts and areas are based on Masterise Homes public materials.'
      }
    },

    {
      id: 'sarene-savila-sala',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'presale',
      featured: true,
      isFlagship: true,
      pinLabel: {
        tw: '🌿 Sarene & Savila Sala',
        cn: '🌿 Sarene & Savila Sala',
        en: '🌿 Sarene & Savila Sala'
      },
      name: {
        tw: 'Sarene & Savila Sala – 守添大光明豪宅',
        cn: 'Sarene & Savila Sala – 守添大光明豪宅',
        en: 'Sarene & Savila Sala – Thu Thiem'
      },
      developer: 'Đại Quang Minh (THACO)',
      district: {
        tw: '第二郡',
        cn: '第二郡',
        en: 'District 2'
      },
      locationText: {
        tw: '胡志明市・第 2 郡 守添 Sala 都會區（梅志壽大道）',
        cn: '胡志明市・第 2 郡 守添 Sala 都会区（梅志寿大道）',
        en: 'Sala Urban Area, Mai Chi Tho Blvd, District 2'
      },
      lat: 10.7751,
      lng: 106.7248,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.7751,106.7248',
      embedDetailUrl: './projects/sarene-savila-sala.html?embed=1',
      detailPageUrl: './projects/sarene-savila-sala.html',

      unitPriceVnd: 160000000,
      totalPriceMinVnd: 11000000000,
      totalPriceMaxVnd: 72000000000,
      areaMinSqm: 67.9,
      areaMaxSqm: 311.7,
      defaultCalcAreaSqm: 105,
      defaultCalcRentVnd: 52000000,

      handover: {
        tw: '2026 指標新案（依合約為準）',
        cn: '2026 指标新案（依合同为准）',
        en: '2026 Launch (Subject to SPA)'
      },
      ownership: {
        tw: '越南公民長期產權；外國人配額適用 50 年。',
        cn: '越南公民长期产权；外国人配额适用 50 年。',
        en: 'Freehold for Vietnamese; 50-year leasehold for foreign quota.'
      },
      scale: {
        tw: '北區 Sarene 4 棟（493 戶・100% 私人花園）＋南區 Savila 2 棟（限量 56 戶空中別墅）。',
        cn: '北区 Sarene 4 栋（493 户・100% 私人花园）＋南区 Savila 2 栋（限量 56 户空中别墅）。',
        en: 'North Sarene 4 towers (493 garden units) + South Savila 2 towers (56 Sky Villas).'
      },
      unitTypes: {
        tw: '1–4 房花園公寓 ｜ 限量空中別墅',
        cn: '1–4 房花园公寓 ｜ 限量空中别墅',
        en: '1–4BR Garden Residences & Sky Villas'
      },
      areaRangeText: '67.9㎡ ～ 311.7㎡',
      pricePerSqmText: {
        tw: '160,000,000 ～ 172,000,000 越南盾 / ㎡',
        cn: '160,000,000 ～ 172,000,000 越南盾 / ㎡',
        en: '160M – 172M VND / sqm'
      },
      totalPriceRangeText: {
        tw: '約 110 億 ～ 720 億越南盾',
        cn: '约 110 亿 ～ 720 亿越南盾',
        en: '11B – 72B VND'
      },
      tags: {
        tw: ['100%私人花園', '私人電梯空中別墅', '近捷運2號線雙站', '守添Sala核心'],
        cn: ['100%私人花园', '私人电梯空中别墅', '近捷运2号线双站', '守添Sala核心'],
        en: ['Private Sky Garden', 'Private-Lift Sky Villa', 'Metro Line 2', 'Sala Thu Thiem']
      },
      summary: {
        tw: '大光明集團（THACO）守添 Sala 雙旗艦：北區 Sarene 戶戶附私人花園，南區 Savila 一層 4 戶邊間＋私人電梯直達入戶。',
        cn: '大光明集团（THACO）守添 Sala 双旗舰：北区 Sarene 户户附私人花园，南区 Savila 一层 4 户边间＋私人电梯直达入户。',
        en: 'Twin flagship launches by Dai Quang Minh in Sala Thu Thiem: 100% garden apartments & 56 private-lift Sky Villas.'
      },
      images: [
        {
          src: './assets/projects/sarene-savila-sala/hero-sarene.jpg',
          caption: { tw: 'Sarene Residences 北 Sala 四塔外觀', cn: 'Sarene Residences 北 Sala 四塔外观', en: 'Sarene Residences North Sala' }
        }
      ],
      disclaimer: {
        tw: '依大光明集團公開資料整理，實際規格與報價以正式合約為準。',
        cn: '依大光明集团公开资料整理，实际规格与报价以正式合同为准。',
        en: 'Based on Dai Quang Minh public materials; subject to official SPA.'
      }
    },

    {
      id: 'metronas-thu-thiem',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'presale',
      featured: true,
      isFlagship: true,
      pinLabel: {
        tw: '🚄 Metronas 守添 TOD',
        cn: '🚄 Metronas 守添 TOD',
        en: '🚄 Metronas The Orbis'
      },
      name: {
        tw: 'Metronas Thủ Thiêm (The Orbis) – 守添超級車站',
        cn: 'Metronas Thủ Thiêm (The Orbis) – 守添超级车站',
        en: 'Metronas Thu Thiem (The Orbis) – TOD 5.0'
      },
      developer: 'SonKim Land',
      district: {
        tw: '第二郡',
        cn: '第二郡',
        en: 'District 2'
      },
      locationText: {
        tw: '胡志明市・第 2 郡 守添車站 TOD 5.0（梅志壽大道）',
        cn: '胡志明市・第 2 郡 守添车站 TOD 5.0（梅志寿大道）',
        en: 'Thu Thiem Station Complex, Mai Chi Tho, District 2'
      },
      lat: 10.785377,
      lng: 106.743250,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.785377,106.743250',
      embedDetailUrl: './projects/metronas-thu-thiem.html?embed=1',
      detailPageUrl: './projects/metronas-thu-thiem.html',

      unitPriceVnd: 178000000,
      totalPriceMinVnd: 7970000000,
      totalPriceMaxVnd: 40500000000,
      areaMinSqm: 44.8,
      areaMaxSqm: 227.5,
      defaultCalcAreaSqm: 64,
      defaultCalcRentVnd: 38000000,

      handover: {
        tw: '預計 2030 年 Q3（每季 5% 分期）',
        cn: '预计 2030 年 Q3（每季 5% 分期）',
        en: 'Est. Q3 2030 (5%/quarter)'
      },
      ownership: {
        tw: '越南公民長期產權；外國人配額適用 50 年。',
        cn: '越南公民长期产权；外国人配额适用 50 年。',
        en: 'Freehold for Vietnamese; 50-year leasehold for foreign quota.'
      },
      scale: {
        tw: '首發 The Orbis 雙塔（1 棟 53 層、2 棟 60 層），三鐵共構超級車站核心。',
        cn: '首发 The Orbis 双塔（1 栋 53 层、2 栋 60 层），三铁共构超级车站核心。',
        en: 'The Orbis twin towers (53F & 60F) integrated directly with Thu Thiem Super-Station.'
      },
      unitTypes: {
        tw: '1 房 ～ 4 房（含 13 款戶型價目與格局圖）',
        cn: '1 房 ～ 4 房（含 13 款户型价目与格局图）',
        en: '1BR – 4BR (13 Unit Layouts & Pricing)'
      },
      areaRangeText: '44.8㎡ ～ 227.5㎡',
      pricePerSqmText: {
        tw: '預估約 178,000,000 越南盾 / ㎡',
        cn: '预估约 178,000,000 越南盾 / ㎡',
        en: 'Est. 178,000,000 VND / sqm'
      },
      totalPriceRangeText: {
        tw: '約 79.7 億 ～ 405.0 億越南盾',
        cn: '约 79.7 亿 ～ 405.0 亿越南盾',
        en: '7.97B – 40.50B VND'
      },
      tags: {
        tw: ['越南首座TOD 5.0', '三鐵共構樞紐', '13款戶型格局', '每季僅付5%'],
        cn: ['越南首座TOD 5.0', '三铁共构枢纽', '13款户型格局', '每季仅付5%'],
        en: ['TOD 5.0 Hub', '3-Rail Interchange', '13 Layouts', '5%/Quarter']
      },
      summary: {
        tw: 'SonKim Land 攜手日本日建設計打造 53–60 層地標雙塔，直連捷運 2 號線、隆城機場快線與南北高鐵，2027–2029 每季僅付 5%。',
        cn: 'SonKim Land 携手日本日建设计打造 53–60 层地标双塔，直连捷运 2 号线、隆城机场快线与南北高铁，2027–2029 每季仅付 5%。',
        en: '53–60F iconic towers by SonKim Land & Nikken Sekkei atop Thu Thiem Station (Metro 2 + Airport Rail + HSR).'
      },
      images: [
        {
          src: './assets/projects/metronas-thu-thiem/hero.webp',
          caption: { tw: 'The Orbis 守添天際線外觀', cn: 'The Orbis 守添天际线外观', en: 'The Orbis Thu Thiem Skyline' }
        }
      ],
      disclaimer: {
        tw: '依 The Orbis 階段性公開簡報整理，最終價格與方案以 SonKim Land 正式公告為準。',
        cn: '依 The Orbis 阶段性公开简报整理，最终价格与方案以 SonKim Land 正式公告为准。',
        en: 'Based on preliminary materials; subject to official SonKim Land announcement.'
      }
    },

    {
      id: 'ct6-lumiere-global-city',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'presale',
      featured: true,
      isFlagship: true,
      pinLabel: {
        tw: '👑 CT6 LUMIÈRE',
        cn: '👑 CT6 LUMIÈRE',
        en: '👑 CT6 LUMIÈRE'
      },
      name: {
        tw: 'CT6 LUMIÈRE Series – The Global City',
        cn: 'CT6 LUMIÈRE Series – The Global City',
        en: 'CT6 LUMIÈRE Series – The Global City'
      },
      developer: 'Masterise Homes®',
      district: {
        tw: '第二郡',
        cn: '第二郡',
        en: 'District 2'
      },
      locationText: {
        tw: '胡志明市・第 2 郡 The Global City（臨河・SOLA 半島旁）',
        cn: '胡志明市・第 2 郡 The Global City（临河・SOLA 半岛旁）',
        en: 'The Global City Waterfront, District 2, HCMC'
      },
      lat: 10.807172,
      lng: 106.771272,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.807172,106.771272',
      embedDetailUrl: './projects/ct6-lumiere-global-city.html?embed=1',
      detailPageUrl: './projects/ct6-lumiere-global-city.html',

      unitPriceVnd: 160000000,
      totalPriceMinVnd: 12000000000,
      totalPriceMaxVnd: 32000000000,
      areaMinSqm: 75,
      areaMaxSqm: 160,
      defaultCalcAreaSqm: 85,
      defaultCalcRentVnd: 45000000,

      handover: {
        tw: '籌備亮相・早鳥優先登記中',
        cn: '筹备亮相・早鸟优先登记中',
        en: 'Upcoming Launch (Early Registration)'
      },
      ownership: {
        tw: '越南公民長期產權；外國人配額適用 50 年。',
        cn: '越南公民长期产权；外国人配额适用 50 年。',
        en: 'Freehold for Vietnamese; 50-year leasehold for foreign quota.'
      },
      scale: {
        tw: '5 座頂級塔樓（B1/B2/A1/A2/VIP C 棟），臨河 C 棟一層 8–10 戶並配私人電梯。',
        cn: '5 座顶级塔楼（B1/B2/A1/A2/VIP C 栋），临河 C 栋一层 8–10 户并配私人电梯。',
        en: '5 luxury towers (B1, B2, A1, A2 & Waterfront VIP Tower C with private lifts).'
      },
      unitTypes: {
        tw: '高階精品 ～ VIP 私人電梯大戶',
        cn: '高阶精品 ～ VIP 私人电梯大户',
        en: 'Luxury Suites & Private-Lift Units'
      },
      areaRangeText: '分棟規劃（依公告）',
      pricePerSqmText: {
        tw: '預計 160 – 200 百萬越盾 / ㎡',
        cn: '预计 160 – 200 百万越盾 / ㎡',
        en: 'Est. 160M – 200M VND / sqm'
      },
      totalPriceRangeText: {
        tw: 'B棟 160M ｜ A棟 180M ｜ C棟 200M/㎡',
        cn: 'B栋 160M ｜ A栋 180M ｜ C栋 200M/㎡',
        en: 'B: 160M | A: 180M | VIP C: 200M/sqm'
      },
      tags: {
        tw: ['LUMIÈRE頂級系列', 'VIP C棟私人電梯', '臨河SOLA半島景', '早鳥登記'],
        cn: ['LUMIÈRE顶级系列', 'VIP C栋私人电梯', '临河SOLA半岛景', '早鸟登记'],
        en: ['LUMIÈRE Flagship', 'Private-Lift Tower C', 'Waterfront View', 'Pre-Launch']
      },
      summary: {
        tw: 'The Global City 最高階高層豪宅分區，5 棟分層定位：B1–B2 約 160M、A1–A2 約 180M、臨河 VIP C 棟約 200M/㎡ 享私人電梯直達。',
        cn: 'The Global City 最高阶高层豪宅分区，5 栋分层定位：B1–B2 约 160M、A1–A2 约 180M、临河 VIP C 栋约 200M/㎡ 享私人电梯直达。',
        en: 'The Global City’s premier waterfront tower cluster by Masterise Homes with tiered B, A & VIP private-lift Tower C.'
      },
      images: [
        {
          src: './assets/projects/ct6-lumiere-global-city/hero.jpg',
          caption: { tw: 'CT6 LUMIÈRE Series 臨河半島鳥瞰', cn: 'CT6 LUMIÈRE Series 临河半岛鸟瞰', en: 'CT6 LUMIÈRE Waterfront View' }
        }
      ],
      disclaimer: {
        tw: '本案尚處籌備亮相期，各棟預估單價與規格以 Masterise Homes 正式官方公告為準。',
        cn: '本案尚处筹备亮相期，各栋预估单价与规格以 Masterise Homes 正式官方公告为准。',
        en: 'Pre-launch preliminary information; subject to official Masterise Homes release.'
      }
    },

    {
      id: 'celesta-gold',
      cityId: 'hcmc',
      zoneId: 'nhabe',
      status: 'construction',
      featured: true,
      isFlagship: true,
      pinLabel: {
        tw: '✨ Celesta Gold',
        cn: '✨ Celesta Gold',
        en: '✨ Celesta Gold'
      },
      name: {
        tw: 'Celesta Gold – 阮友壽大道（吉寶×野村）',
        cn: 'Celesta Gold – 阮友寿大道（吉宝×野村）',
        en: 'Celesta Gold – Keppel × Nomura'
      },
      developer: 'Keppel × Phú Long × Nomura',
      district: {
        tw: '芽皮縣',
        cn: '芽皮县',
        en: 'Nha Be'
      },
      locationText: {
        tw: '胡志明市・南西貢 阮友壽大道（近富美興 5 分鐘）',
        cn: '胡志明市・南西贡 阮友寿大道（近富美兴 5 分钟）',
        en: 'Nguyen Huu Tho Blvd, Nha Be (5 min to Phu My Hung)'
      },
      lat: 10.713882,
      lng: 106.705022,
      mapsUrl: 'https://maps.app.goo.gl/NZWTDbgXw14mvUeH7',
      embedDetailUrl: './projects/celesta-gold.html?embed=1',
      detailPageUrl: './projects/celesta-gold.html',

      unitPriceVnd: 98000000,
      totalPriceMinVnd: 5090000000,
      totalPriceMaxVnd: 14440000000,
      areaMinSqm: 51.9,
      areaMaxSqm: 147.3,
      defaultCalcAreaSqm: 82,
      defaultCalcRentVnd: 26000000,

      handover: {
        tw: '預計 2027 年底（已動工興建）',
        cn: '预计 2027 年底（已动工兴建）',
        en: 'Est. Late 2027 (Under Construction)'
      },
      ownership: {
        tw: '越南公民長期產權；外國人配額適用 50 年。',
        cn: '越南公民长期产权；外国人配额适用 50 年。',
        en: 'Freehold for Vietnamese; 50-year leasehold for foreign quota.'
      },
      scale: {
        tw: '1.28 公頃・25 層・限量 420 戶濱河公寓＋逾 4,500㎡ 商業空間，Coteccons 承建。',
        cn: '1.28 公顷・25 层・限量 420 户滨河公寓＋逾 4,500㎡ 商业空间，Coteccons 承建。',
        en: '1.28 ha, 25 storeys, 420 riverside units + 4,500 sqm retail by Coteccons.'
      },
      unitTypes: {
        tw: '1 房 ～ 4 房（含 4 大官方格局圖）',
        cn: '1 房 ～ 4 房（含 4 大官方格局图）',
        en: '1BR – 4BR (Official Floor Plans)'
      },
      areaRangeText: '51.9㎡ ～ 147.3㎡',
      pricePerSqmText: {
        tw: '預計約 98,000,000 越南盾 / ㎡',
        cn: '预计约 98,000,000 越南盾 / ㎡',
        en: 'Est. 98,000,000 VND / sqm'
      },
      totalPriceRangeText: {
        tw: '約 50.9 億 ～ 144.4 億越南盾',
        cn: '约 50.9 亿 ～ 144.4 亿越南盾',
        en: '5.09B – 14.44B VND'
      },
      tags: {
        tw: ['5%簽約20%交屋', '50m無氯鹽泳池', '早鳥折2%快付7%', '近富美興5分鐘'],
        cn: ['5%签约20%交屋', '50m无氯盐泳池', '早鸟折2%快付7%', '近富美兴5分钟'],
        en: ['5% SPA / 20% Handover', '50m Saltwater Pool', 'Early Bird 2%', '5 min Phu My Hung']
      },
      summary: {
        tw: '新加坡吉寶×富龍×日本野村三強打造，Coteccons 興建中！50+ 項公設、5% 簽買賣合約、快付享 7% 回饋並贈 2 年管理費。',
        cn: '新加坡吉宝×富龙×日本野村三强打造，Coteccons 兴建中！50+ 项公设、5% 签买卖合同、快付享 7% 回馈并赠 2 年管理费。',
        en: 'Joint venture by Keppel, Phu Long & Nomura; 50+ amenities, 5% SPA down payment, 7% fast-pay rebate.'
      },
      images: [
        {
          src: './assets/projects/celesta-gold/hero.jpg',
          caption: { tw: 'Celesta Gold 阮友壽大道建築全貌', cn: 'Celesta Gold 阮友寿大道建筑全貌', en: 'Celesta Gold Exterior Render' }
        }
      ],
      disclaimer: {
        tw: '依 Celesta Gold 公開簡報整理，最終售價與付款條件以正式買賣合約（SPA）為準。',
        cn: '依 Celesta Gold 公开简报整理，最终售价与付款条件以正式买卖合同（SPA）为准。',
        en: 'Based on Celesta Gold sales materials; subject to SPA.'
      }
    },

    {
      id: 'vinhomes-ky-hoa',
      cityId: 'hcmc',
      zoneId: 'q10',
      status: 'presale',
      featured: true,
      isFlagship: true,
      pinLabel: {
        tw: '🏙️ Vinhomes Kỳ Hòa',
        cn: '🏙️ Vinhomes Kỳ Hòa',
        en: '🏙️ Vinhomes Ky Hoa'
      },
      name: {
        tw: 'Vinhomes Kỳ Hòa – 第 10 郡 3/2 大道 TOD',
        cn: 'Vinhomes Kỳ Hòa – 第 10 郡 3/2 大道 TOD',
        en: 'Vinhomes Ky Hoa – District 10 TOD'
      },
      developer: 'Vingroup / Vinhomes',
      district: {
        tw: '第十郡',
        cn: '第十郡',
        en: 'District 10'
      },
      locationText: {
        tw: '胡志明市・第 10 郡 238 號 3 Tháng 2 大道',
        cn: '胡志明市・第 10 郡 238 号 3 Tháng 2 大道',
        en: '238 3 Thang 2 St., District 10, HCMC'
      },
      lat: 10.7712,
      lng: 106.6708,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.7712,106.6708',
      embedDetailUrl: './projects/vinhomes-ky-hoa.html?embed=1',
      detailPageUrl: './projects/vinhomes-ky-hoa.html',

      unitPriceVnd: 185000000,
      totalPriceMinVnd: 6000000000,
      totalPriceMaxVnd: 17600000000,
      areaMinSqm: 35,
      areaMaxSqm: 105,
      defaultCalcAreaSqm: 72,
      defaultCalcRentVnd: 34000000,

      handover: {
        tw: '規劃審核中・早鳥追蹤登記',
        cn: '规划审核中・早鸟追踪登记',
        en: 'Planning Review (Early Alert)'
      },
      ownership: {
        tw: '待主管機關核定與開發商正式開盤公告。',
        cn: '待主管机关核定与开发商正式开盘公告。',
        en: 'Subject to final planning approval & launch terms.'
      },
      scale: {
        tw: '市心絕版 8.2 公頃・最高 45 層 TOD 複合大城＋1.5 公頃公園＋9,394㎡ 校區。',
        cn: '市心绝版 8.2 公顷・最高 45 层 TOD 复合大城＋1.5 公顷公园＋9,394㎡ 校区。',
        en: '8.2-ha prime inner-city site, up to 45F TOD complex, 1.5-ha park & K-9 school.'
      },
      unitTypes: {
        tw: '預估套房 ～ 3 房＆裙樓商辦',
        cn: '预估套房 ～ 3 房＆裙楼商办',
        en: 'Est. Studio – 3BR & Podium Retail'
      },
      areaRangeText: '8.2 公頃核心基地',
      pricePerSqmText: {
        tw: '尚未開盤（市場參考 60 億起）',
        cn: '尚未开盘（市场参考 60 亿起）',
        en: 'Pre-Approval (Est. from 6B VND)'
      },
      totalPriceRangeText: {
        tw: '市場參考約 60 億 ～ 176 億越盾',
        cn: '市场参考约 60 亿 ～ 176 亿越盾',
        en: 'Est. 6B – 17.6B VND'
      },
      tags: {
        tw: ['市心絕版8.2公頃', '近捷運2號線民主站', '1.5公頃公園', 'Vinhomes品牌'],
        cn: ['市心绝版8.2公顷', '近捷运2号线民主站', '1.5公顷公园', 'Vinhomes品牌'],
        en: ['8.2ha Inner-City', 'Near Metro Line 2', '1.5ha Park', 'Vinhomes']
      },
      summary: {
        tw: '胡志明第 10 郡 3/2 大道絕版 8.2 公頃核心基地，Vingroup 提案打造 45 層 TOD 旗艦大城，距捷運 2 號線民主站僅約 1 公里。',
        cn: '胡志明第 10 郡 3/2 大道绝版 8.2 公顷核心基地，Vingroup 提案打造 45 层 TOD 旗舰大城，距捷运 2 号线民主站仅约 1 公里。',
        en: 'Rare 8.2-ha inner-city TOD masterplan by Vingroup on 3 Thang 2 St., 1 km from Metro Line 2 Dan Chu Station.'
      },
      images: [
        {
          src: './assets/projects/vinhomes-ky-hoa/hero.jpg',
          caption: { tw: 'Vinhomes Kỳ Hòa 3/2 大道規劃鳥瞰示意', cn: 'Vinhomes Kỳ Hòa 3/2 大道规划鸟瞰示意', en: 'Vinhomes Ky Hoa Masterplan Preview' }
        }
      ],
      disclaimer: {
        tw: '目前尚在 1/500 規劃調整審核期，尚未正式開盤與收訂，所有數據依 2026 公開資訊整理。',
        cn: '目前尚在 1/500 规划调整审核期，尚未正式开盘与收订，所有数据依 2026 公开资讯整理。',
        en: 'Currently under 1/500 planning review; not yet officially launched for deposit.'
      }
    },

    // ==================== 以下為 14 個精選成屋與指標分區旗艦專頁 ====================
    {
      id: 'lumiere-riverside',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🌿 LUMIÈRE Riverside', cn: '🌿 LUMIÈRE Riverside', en: '🌿 LUMIÈRE Riverside' },
      name: {
        tw: 'LUMIÈRE Riverside – 草田綠意雙塔成屋',
        cn: 'LUMIÈRE Riverside – 草田绿意双塔现房',
        en: 'LUMIÈRE Riverside – Thao Dien Green Towers'
      },
      developer: 'Masterise Homes®',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2' },
      locationText: {
        tw: '胡志明市・第 2 郡 Thảo Điền 草田門戶（近捷運 1 號線安富站）',
        cn: '胡志明市・第 2 郡 Thảo Điền 草田门户（近捷运 1 号线安富站）',
        en: '259 Vo Nguyen Giap, Thao Dien, District 2, HCMC'
      },
      lat: 10.804035,
      lng: 106.748843,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.804035,106.748843',
      embedDetailUrl: './projects/lumiere-riverside.html?embed=1',
      detailPageUrl: './projects/lumiere-riverside.html',
      unitPriceVnd: 160000000,
      totalPriceMinVnd: 8300000000,
      totalPriceMaxVnd: 19000000000,
      areaMinSqm: 49,
      areaMaxSqm: 113,
      defaultCalcAreaSqm: 72,
      defaultCalcRentVnd: 36000000,
      handover: { tw: '成屋（2023 年底交屋・陸續核發粉紅書）', cn: '现房（2023 年底交房・陆续核发粉红书）', en: 'Ready to Move (Handed Over Late 2023)' },
      ownership: { tw: '越南公民長期產權；外國人配額轉售適用 50 年。', cn: '越南公民长期产权；外国人配额转售适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota resale.' },
      scale: { tw: '1.9 公頃・East 36 層＋West 44 層垂直綠化雙塔，約 1,030 戶。', cn: '1.9 公顷・East 36 层＋West 44 层垂直绿化双塔，约 1,030 户。', en: '1.9 ha, East 36F & West 44F Leafscape towers (~1,030 units).' },
      unitTypes: { tw: '1 房 ～ 3 房／頂樓 Penthouse', cn: '1 房 ～ 3 房／顶楼 Penthouse', en: '1BR – 3BR & Penthouse' },
      areaRangeText: '49㎡ ～ 113㎡',
      pricePerSqmText: { tw: '約 145 – 175 百萬越盾 / ㎡', cn: '约 145 – 175 百万越盾 / ㎡', en: 'Approx. 145M – 175M VND / sqm' },
      totalPriceRangeText: { tw: '約 83 億 ～ 190 億越南盾', cn: '约 83 亿 ～ 190 亿越南盾', en: '8.3B – 19.0B VND' },
      tags: {
        tw: ['草田成屋', '近捷運1號線安富站', '葉影綠建築', '已發粉紅書'],
        cn: ['草田现房', '近捷运1号线安富站', '叶影绿建筑', '已发粉红书'],
        en: ['Thao Dien Ready', 'Near Metro 1', 'Leafscape', 'Pink Book']
      },
      summary: {
        tw: 'Masterise Homes 於草田富人區打造的壓軸綠建築成屋，2023 年底交屋，步行 5 分鐘達捷運 1 號線安富站，歐美外派租客指名度極高。',
        cn: 'Masterise Homes 于草田富人区打造的压轴绿建筑现房，2023 年底交房，步行 5 分钟达捷运 1 号线安富站，欧美外派租客指名度极高。',
        en: 'Iconic Leafscape twin towers in Thao Dien by Masterise Homes, 5 min walk to Metro Line 1 An Phu Station.'
      },
      images: [
        { src: './assets/projects/lumiere-riverside/hero.jpg', caption: { tw: 'LUMIÈRE Riverside 草田雙塔全景', cn: 'LUMIÈRE Riverside 草田双塔全景', en: 'LUMIÈRE Riverside Twin Towers' } }
      ],
      disclaimer: { tw: '二手行情與月租依現行市場資訊整理，實際以現房條件與正式合約為準。', cn: '二手行情与月租依现行市场信息整理，实际以现房条件与正式合同为准。', en: 'Resale & rent figures are market estimates; subject to actual unit & contract.' }
    },

    {
      id: 'grand-marina-saigon',
      cityId: 'hcmc',
      zoneId: 'q1',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '👑 Grand Marina', cn: '👑 Grand Marina', en: '👑 Grand Marina' },
      name: {
        tw: 'Grand Marina, Saigon – 第一郡萬豪品牌豪宅',
        cn: 'Grand Marina, Saigon – 第一郡万豪品牌豪宅',
        en: 'Grand Marina, Saigon – Marriott Branded Residences'
      },
      developer: 'Masterise Homes® × Marriott',
      district: { tw: '第一郡', cn: '第一郡', en: 'District 1' },
      locationText: {
        tw: '胡志明市・第 1 郡孫德勝街 2 號（巴松河岸・捷運巴松站直通）',
        cn: '胡志明市・第 1 郡孙德胜街 2 号（巴松河岸・捷运巴松站直通）',
        en: '2 Ton Duc Thang, Ba Son Waterfront, District 1, HCMC'
      },
      lat: 10.785371,
      lng: 106.709368,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.785371,106.709368',
      embedDetailUrl: './projects/grand-marina-saigon.html?embed=1',
      detailPageUrl: './projects/grand-marina-saigon.html',
      unitPriceVnd: 450000000,
      totalPriceMinVnd: 18500000000,
      totalPriceMaxVnd: 78000000000,
      areaMinSqm: 45,
      areaMaxSqm: 170,
      defaultCalcAreaSqm: 85,
      defaultCalcRentVnd: 120000000,
      handover: { tw: '成屋營運中（Lake／Sea 棟已啟用）', cn: '现房运营中（Lake／Sea 栋已启用）', en: 'Ready & Operating (Lake & Sea Towers)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.' },
      scale: { tw: '10 公頃巴松河岸・Lake／Sea／Cove／Lagoon 45–47 層萬豪品牌豪宅。', cn: '10 公顷巴松河岸・Lake／Sea／Cove／Lagoon 45–47 层万豪品牌豪宅。', en: '10 ha Ba Son waterfront, 45–47F Marriott & JW Marriott towers.' },
      unitTypes: { tw: 'Studio・1 房 ～ 3 房・Dual Key・Penthouse', cn: 'Studio・1 房 ～ 3 房・Dual Key・Penthouse', en: 'Studio, 1–3BR, Dual Key & Penthouse' },
      areaRangeText: '45㎡ ～ 170+㎡',
      pricePerSqmText: { tw: '約 420 – 480+ 百萬越盾 / ㎡', cn: '约 420 – 480+ 百万越盾 / ㎡', en: 'Approx. 420M – 480M+ VND / sqm' },
      totalPriceRangeText: { tw: '約 185 億 ～ 780+ 億越南盾', cn: '约 185 亿 ～ 780+ 亿越南盾', en: '18.5B – 78.0B+ VND' },
      tags: {
        tw: ['萬豪/JW萬豪管家', '第一郡河岸絕版', '捷運巴松站直通', '已啟用營運'],
        cn: ['万豪/JW万豪管家', '第一郡河岸绝版', '捷运巴松站直通', '已启用运营'],
        en: ['Marriott / JW', 'D1 Riverfront', 'Ba Son Metro', 'Operating']
      },
      summary: {
        tw: '全球最大萬豪與 JW 萬豪品牌住宅，雄踞第一郡巴松河岸並直通捷運 1 號線巴松站，Lake 與 Sea 棟已盛大啟用營運。',
        cn: '全球最大万豪与 JW 万豪品牌住宅，雄踞第一郡巴松河岸并直通捷运 1 号线巴松站，Lake 与 Sea 栋已盛大启用运营。',
        en: 'World’s largest Marriott & JW Marriott branded residences on District 1 Ba Son riverfront, connected directly to Metro 1.'
      },
      images: [
        { src: './assets/projects/grand-marina-saigon/hero.webp', caption: { tw: 'Grand Marina, Saigon 第一郡河岸暮色', cn: 'Grand Marina, Saigon 第一郡河岸暮色', en: 'Grand Marina Saigon Twilight' } }
      ],
      disclaimer: { tw: '價格依開發商特別版一手戶與二手轉售行情整理，實際以正式報價為準。', cn: '价格依开发商特别版一手户与二手转售行情整理，实际以正式报价为准。', en: 'Pricing reflects primary & resale market estimates.' }
    },

    {
      id: 'vcp-the-central',
      cityId: 'hcmc',
      zoneId: 'binhthanh',
      status: 'ready',
      featured: false,
      isFlagship: true,
      pinLabel: { tw: 'VCP · The Central', cn: 'VCP · The Central', en: 'VCP · The Central' },
      name: {
        tw: 'Vinhomes Central Park – The Central（C1–C3）',
        cn: 'Vinhomes Central Park – The Central（C1–C3）',
        en: 'Vinhomes Central Park – The Central (C1–C3)'
      },
      developer: 'Vinhomes (Vingroup)',
      district: { tw: '平盛郡', cn: '平盛郡', en: 'Binh Thanh' },
      locationText: {
        tw: '胡志明市・平盛郡 208 阮友景大道（西側門戶・Vinschool／Vinmec 旁）',
        cn: '胡志明市・平盛郡 208 阮友景大道（西侧门户・Vinschool／Vinmec 旁）',
        en: '208 Nguyen Huu Canh, Binh Thanh (Central 1–3)'
      },
      lat: 10.790412,
      lng: 106.721980,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.790412,106.721980',
      embedDetailUrl: './projects/vcp-the-central.html?embed=1',
      detailPageUrl: './projects/vcp-the-central.html',
      unitPriceVnd: 132000000,
      totalPriceMinVnd: 6400000000,
      totalPriceMaxVnd: 28000000000,
      areaMinSqm: 50.5,
      areaMaxSqm: 187.7,
      defaultCalcAreaSqm: 78,
      defaultCalcRentVnd: 28000000,
      handover: { tw: '成熟成屋（已核發粉紅書）', cn: '成熟现房（已核发粉红书）', en: 'Mature Ready (Pink Book Issued)' },
      ownership: { tw: '越南公民長期產權；外國人配額轉售適用 50 年。', cn: '越南公民长期产权；外国人配额转售适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota resale.' },
      scale: { tw: 'C1（38 層）、C2（47 層）、C3（47 層）共 3 棟靜謐高塔。', cn: 'C1（38 层）、C2（47 层）、C3（47 层）共 3 栋静谧高塔。', en: '3 towers: Central 1 (38F), Central 2 (47F), Central 3 (47F).' },
      unitTypes: { tw: '1 房 ～ 4 房', cn: '1 房 ～ 4 房', en: '1BR – 4BR' },
      areaRangeText: '50.5㎡ ～ 187.7㎡',
      pricePerSqmText: { tw: '約 115 – 145 百萬越盾 / ㎡', cn: '约 115 – 145 百万越盾 / ㎡', en: 'Approx. 115M – 145M VND / sqm' },
      totalPriceRangeText: { tw: '約 64 億 ～ 280 億越南盾', cn: '约 64 亿 ～ 280 亿越南盾', en: '6.4B – 28.0B VND' },
      tags: {
        tw: ['Vinschool學區旁', 'Vinmec醫院步行2分', 'C1低密度', '已發粉紅書'],
        cn: ['Vinschool学区旁', 'Vinmec医院步行2分', 'C1低密度', '已发粉红书'],
        en: ['Vinschool Next Door', 'Vinmec Hospital', 'Quiet Zone', 'Pink Book']
      },
      summary: {
        tw: 'Vinhomes Central Park 最安靜便利的西側門戶分區，下樓步行 2 分鐘即達 Vinschool 學校與 Vinmec 國際醫院，自住長租兩相宜。',
        cn: 'Vinhomes Central Park 最安静便利的西侧门户分区，下楼步行 2 分钟即达 Vinschool 学校与 Vinmec 国际医院，自住长租两相宜。',
        en: 'Quiet western gateway of Vinhomes Central Park right beside Vinschool and Vinmec International Hospital.'
      },
      images: [
        { src: './assets/projects/vcp-the-central/hero.jpg', caption: { tw: 'Vinhomes Central Park 暮色全景', cn: 'Vinhomes Central Park 暮色全景', en: 'Vinhomes Central Park Twilight' } }
      ],
      disclaimer: { tw: '二手轉售與月租行情依市場現況整理，實際依物件樓層與裝潢為準。', cn: '二手转售与月租行情依市场现况整理，实际依物件楼层与装潢为准。', en: 'Market estimates; subject to actual unit condition.' }
    },

    {
      id: 'vcp-the-park',
      cityId: 'hcmc',
      zoneId: 'binhthanh',
      status: 'ready',
      featured: false,
      isFlagship: true,
      pinLabel: { tw: '🌳 VCP · The Park', cn: '🌳 VCP · The Park', en: '🌳 VCP · The Park' },
      name: {
        tw: 'Vinhomes Central Park – The Park（P1–P7）',
        cn: 'Vinhomes Central Park – The Park（P1–P7）',
        en: 'Vinhomes Central Park – The Park (P1–P7)'
      },
      developer: 'Vinhomes (Vingroup)',
      district: { tw: '平盛郡', cn: '平盛郡', en: 'Binh Thanh' },
      locationText: {
        tw: '胡志明市・平盛郡 VCP 14 公頃河濱公園第一排（P1–P7 棟）',
        cn: '胡志明市・平盛郡 VCP 14 公顷河滨公园第一排（P1–P7 栋）',
        en: '14ha Riverside Park Front Row, VCP, Binh Thanh'
      },
      lat: 10.792164,
      lng: 106.722531,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.792164,106.722531',
      embedDetailUrl: './projects/vcp-the-park.html?embed=1',
      detailPageUrl: './projects/vcp-the-park.html',
      unitPriceVnd: 138000000,
      totalPriceMinVnd: 5500000000,
      totalPriceMaxVnd: 26000000000,
      areaMinSqm: 48,
      areaMaxSqm: 187,
      defaultCalcAreaSqm: 78,
      defaultCalcRentVnd: 30000000,
      handover: { tw: '成熟成屋（已核發粉紅書）', cn: '成熟现房（已核发粉红书）', en: 'Mature Ready (Pink Book Issued)' },
      ownership: { tw: '住宅長期產權（外國人 50 年）；P7 另有 50 年 Officetel。', cn: '住宅长期产权（外国人 50 年）；P7 另有 50 年 Officetel。', en: 'Freehold/50yr foreign quota; Officetel available in P7.' },
      scale: { tw: 'Park 1 至 Park 7 共 7 棟（38–50 層），擁抱 14 公頃河濱中央公園。', cn: 'Park 1 至 Park 7 共 7 栋（38–50 层），拥抱 14 公顷河滨中央公园。', en: '7 towers (Park 1–7, 38–50F) fronting the 14-ha riverfront park.' },
      unitTypes: { tw: 'Officetel・1 房 ～ 4 房', cn: 'Officetel・1 房 ～ 4 房', en: 'Officetel & 1BR – 4BR' },
      areaRangeText: '48㎡ ～ 187㎡',
      pricePerSqmText: { tw: '約 120 – 155 百萬越盾 / ㎡', cn: '约 120 – 155 百万越盾 / ㎡', en: 'Approx. 120M – 155M VND / sqm' },
      totalPriceRangeText: { tw: '約 55 億 ～ 260 億越南盾', cn: '约 55 亿 ～ 260 亿越南盾', en: '5.5B – 26.0B VND' },
      tags: {
        tw: ['14公頃公園第一排', '西貢河永久棟距', 'Park 5鑽石棟', 'P7商住可選'],
        cn: ['14公顷公园第一排', '西贡河永久栋距', 'Park 5钻石栋', 'P7商住可选'],
        en: ['14ha Park Front', 'Saigon River View', 'Park 5 Gem', 'Ready']
      },
      summary: {
        tw: '緊貼 14 公頃西貢河濱中央公園的七塔綠意首排區，Park 5 一層僅 8 戶更是公認全大城最稀缺保值的景觀明星棟。',
        cn: '紧贴 14 公顷西贡河滨中央公园的七塔绿意首排区，Park 5 一层仅 8 户更是公认全大城最稀缺保值的景观明星栋。',
        en: 'Greenest front-row zone along the 14-ha Saigon River Park across 7 towers (P1–P7).'
      },
      images: [
        { src: './assets/projects/vcp-the-park/hero.jpg', caption: { tw: '14 公頃河濱公園夜景噴泉', cn: '14 公顷河滨公园夜景喷泉', en: '14ha Riverside Park Night View' } }
      ],
      disclaimer: { tw: '二手轉售與月租行情依市場現況整理，實際依物件景觀與裝潢為準。', cn: '二手转售与月租行情依市场现况整理，实际依物件景观与装潢为准。', en: 'Market estimates; subject to actual unit condition.' }
    },

    {
      id: 'vcp-the-landmark',
      cityId: 'hcmc',
      zoneId: 'binhthanh',
      status: 'ready',
      featured: false,
      isFlagship: true,
      pinLabel: { tw: '🛍️ VCP · Landmark', cn: '🛍️ VCP · Landmark', en: '🛍️ VCP · Landmark' },
      name: {
        tw: 'Vinhomes Central Park – The Landmark（L1–L6・LP）',
        cn: 'Vinhomes Central Park – The Landmark（L1–L6・LP）',
        en: 'Vinhomes Central Park – The Landmark (L1–L6 & LP)'
      },
      developer: 'Vinhomes (Vingroup)',
      district: { tw: '平盛郡', cn: '平盛郡', en: 'Binh Thanh' },
      locationText: {
        tw: '胡志明市・平盛郡 VCP 商圈正核心（環繞 Landmark 81 與 Vincom）',
        cn: '胡志明市・平盛郡 VCP 商圈正核心（环绕 Landmark 81 与 Vincom）',
        en: 'Landmark 1–6 & Plus, Vinhomes Central Park, Binh Thanh'
      },
      lat: 10.794935,
      lng: 106.719547,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.794935,106.719547',
      embedDetailUrl: './projects/vcp-the-landmark.html?embed=1',
      detailPageUrl: './projects/vcp-the-landmark.html',
      unitPriceVnd: 140000000,
      totalPriceMinVnd: 6800000000,
      totalPriceMaxVnd: 26500000000,
      areaMinSqm: 50,
      areaMaxSqm: 159,
      defaultCalcAreaSqm: 76,
      defaultCalcRentVnd: 31000000,
      handover: { tw: '成熟成屋・胡志明最搶手收租商圈', cn: '成熟现房・胡志明最抢手收租商圈', en: 'Mature Ready (Top Rental Hub)' },
      ownership: { tw: 'L1–L6 含住宅長期產權（外國人 50 年）；LP 主打 50 年服務公寓。', cn: 'L1–L6 含住宅长期产权（外国人 50 年）；LP 主打 50 年服务公寓。', en: 'Residential & serviced apartments across 7 towers.' },
      scale: { tw: 'Landmark 1–6 與 Landmark Plus 共 7 棟（38–50 層）。', cn: 'Landmark 1–6 与 Landmark Plus 共 7 栋（38–50 层）。', en: '7 towers (L1–L6 & Landmark Plus, 38–50F) surrounding Vincom Center.' },
      unitTypes: { tw: '1 房 ～ 4 房／服務式公寓', cn: '1 房 ～ 4 房／服务式公寓', en: '1BR – 4BR & Serviced Suites' },
      areaRangeText: '50㎡ ～ 159㎡',
      pricePerSqmText: { tw: '約 125 – 160 百萬越盾 / ㎡', cn: '约 125 – 160 百万越盾 / ㎡', en: 'Approx. 125M – 160M VND / sqm' },
      totalPriceRangeText: { tw: '約 68 億 ～ 265 億越南盾', cn: '约 68 亿 ～ 265 亿越南盾', en: '6.8B – 26.5B VND' },
      tags: {
        tw: ['零距離Vincom商場', '近捷運1號線新港站', '高投報收租熱區', '7大明星高塔'],
        cn: ['零距离Vincom商场', '近捷运1号线新港站', '高投报收租热区', '7大明星高塔'],
        en: ['Vincom Plaza', 'Near Metro 1', 'High Rental Demand', '7 Towers']
      },
      summary: {
        tw: '環繞地標 81 與 Vincom 旗艦商場的 7 棟繁華核心高塔，最靠近捷運 1 號線新港站，商務長租周轉速度全胡志明數一數二。',
        cn: '环绕地标 81 与 Vincom 旗舰商场的 7 栋繁华核心高塔，最靠近捷运 1 号线新港站，商务长租周转速度全胡志明数一数二。',
        en: 'Vibrant central cluster of 7 towers directly framing Landmark 81, Vincom Center & Metro Line 1.'
      },
      images: [
        { src: './assets/projects/vcp-the-landmark/hero.webp', caption: { tw: 'The Landmark 正對 Vincom 廣場實景', cn: 'The Landmark 正对 Vincom 广场实景', en: 'The Landmark Overlooking Vincom Plaza' } }
      ],
      disclaimer: { tw: '二手轉售與月租行情依市場現況整理，實際依物件樓層與裝潢為準。', cn: '二手转售与月租行情依市场现况整理，实际依物件楼层与装潢为准。', en: 'Market estimates; subject to actual unit condition.' }
    },

    {
      id: 'vcp-landmark-81',
      cityId: 'hcmc',
      zoneId: 'binhthanh',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🏙️ Landmark 81', cn: '🏙️ Landmark 81', en: '🏙️ Landmark 81' },
      name: {
        tw: 'Landmark 81 – 越南第一高樓 461.2m 雲端豪宅',
        cn: 'Landmark 81 – 越南第一高楼 461.2m 云端豪宅',
        en: 'Landmark 81 – Vietnam’s Tallest Skyscraper Residences'
      },
      developer: 'Vinhomes × Atkins',
      district: { tw: '平盛郡', cn: '平盛郡', en: 'Binh Thanh' },
      locationText: {
        tw: '胡志明市・平盛郡 720A 奠邊府大道（461.2 公尺越南第一高樓）',
        cn: '胡志明市・平盛郡 720A 奠边府大道（461.2 米越南第一高楼）',
        en: '720A Dien Bien Phu, Binh Thanh, HCMC'
      },
      lat: 10.794978,
      lng: 106.721853,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.794978,106.721853',
      embedDetailUrl: './projects/vcp-landmark-81.html?embed=1',
      detailPageUrl: './projects/vcp-landmark-81.html',
      unitPriceVnd: 185000000,
      totalPriceMinVnd: 8000000000,
      totalPriceMaxVnd: 45000000000,
      areaMinSqm: 54,
      areaMaxSqm: 186,
      defaultCalcAreaSqm: 82,
      defaultCalcRentVnd: 45000000,
      handover: { tw: '國家級地標成屋（營運成熟）', cn: '国家级地标现房（运营成熟）', en: 'Iconic Ready Landmark' },
      ownership: { tw: '複合式地標大樓（多為 50 年商用／服務住宅產權，外國人可持有）。', cn: '复合式地标大楼（多为 50 年商用／服务住宅产权，外国人可持有）。', en: 'Mixed-use landmark tower (typically 50-year commercial/serviced title).' },
      scale: { tw: '高 461.2m・81 層＋3 層地下室；6–40F 雲端豪宅、42–76F 萬豪五星酒店。', cn: '高 461.2m・81 层＋3 层地下室；6–40F 云端豪宅、42–76F 万豪五星酒店。', en: '461.2m, 81 floors: 6–40F Luxury Residences & Sky Villas, 42–76F Marriott Autograph Hotel.' },
      unitTypes: { tw: '1 房 ～ 4 房雲端豪宅・Sky Villa', cn: '1 房 ～ 4 房云端豪宅・Sky Villa', en: '1BR – 4BR & Sky Villas' },
      areaRangeText: '54㎡ ～ 186㎡+',
      pricePerSqmText: { tw: '約 165 – 260+ 百萬越盾 / ㎡', cn: '约 165 – 260+ 百万越盾 / ㎡', en: 'Approx. 165M – 260M+ VND / sqm' },
      totalPriceRangeText: { tw: '約 80 億 ～ 450+ 億越南盾', cn: '约 80 亿 ～ 450+ 亿越南盾', en: '8.0B – 45.0B+ VND' },
      tags: {
        tw: ['越南第一高樓461m', '萬豪五星酒店共生', '4F住戶專屬千坪會所', '頂級收藏地標'],
        cn: ['越南第一高楼461m', '万豪五星酒店共生', '4F住户专属千坪会所', '顶级收藏地标'],
        en: ['Tallest in VN', 'Marriott Hotel', '4F VIP Club', 'Trophy Asset']
      },
      summary: {
        tw: '胡志明最具代表性的城市封面！461.2 公尺 81 層摩天奇蹟，6–40 樓限量雲端豪宅與萬豪五星酒店、Vincom 旗艦商場垂直共生。',
        cn: '胡志明最具代表性的城市封面！461.2 米 81 层摩天奇迹，6–40 楼限量云端豪宅与万豪五星酒店、Vincom 旗舰商场垂直共生。',
        en: 'Vietnam’s 461.2m architectural icon integrating 6–40F luxury sky residences with Marriott hotel & Vincom Center.'
      },
      images: [
        { src: './assets/projects/vcp-landmark-81/hero.jpg', caption: { tw: 'Landmark 81 西貢河畔 461.2m 天際線', cn: 'Landmark 81 西贡河畔 461.2m 天际线', en: 'Landmark 81 Saigon Skyline' } }
      ],
      disclaimer: { tw: '二手轉售與月租行情依市場現況整理，實際依樓層景觀與產權類別為準。', cn: '二手转售与月租行情依市场现况整理，实际依楼层景观与产权类别为准。', en: 'Market estimates; subject to floor, view & title type.' }
    },

    {
      id: 'vgp-the-rainbow',
      cityId: 'hcmc',
      zoneId: 'q9',
      status: 'ready',
      featured: false,
      isFlagship: true,
      pinLabel: { tw: '🌈 VGP · Rainbow', cn: '🌈 VGP · Rainbow', en: '🌈 VGP · Rainbow' },
      name: {
        tw: 'Vinhomes Grand Park – The Rainbow（S1–S5）',
        cn: 'Vinhomes Grand Park – The Rainbow（S1–S5）',
        en: 'Vinhomes Grand Park – The Rainbow (S1–S5)'
      },
      developer: 'Vinhomes (Vingroup)',
      district: { tw: '第九郡', cn: '第九郡', en: 'District 9' },
      locationText: {
        tw: '胡志明市・第 9 郡（守德市）VGP 西側門戶・S1–S5 彩虹區',
        cn: '胡志明市・第 9 郡（守德市）VGP 西侧门户・S1–S5 彩虹区',
        en: 'The Rainbow (S1–S5), Vinhomes Grand Park, District 9'
      },
      lat: 10.837761,
      lng: 106.831875,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.837761,106.831875',
      embedDetailUrl: './projects/vgp-the-rainbow.html?embed=1',
      detailPageUrl: './projects/vgp-the-rainbow.html',
      unitPriceVnd: 42000000,
      totalPriceMinVnd: 1450000000,
      totalPriceMaxVnd: 3800000000,
      areaMinSqm: 28,
      areaMaxSqm: 75,
      defaultCalcAreaSqm: 59,
      defaultCalcRentVnd: 10500000,
      handover: { tw: '成熟成屋（2020 年首發交屋・多具粉紅書）', cn: '成熟现房（2020 年首发交房・多具粉红书）', en: 'Mature Ready (Handed Over 2020)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.' },
      scale: { tw: '14 公頃・S1/S2/S3/S5 共 17 棟（25–35 層）、逾 10,300 戶。', cn: '14 公顷・S1/S2/S3/S5 共 17 栋（25–35 层）、逾 10,300 户。', en: '14 ha, 17 towers (25–35F) across S1, S2, S3 & S5.' },
      unitTypes: { tw: 'Studio・1PN+・2PN・3PN', cn: 'Studio・1PN+・2PN・3PN', en: 'Studio, 1BR+, 2BR, 3BR' },
      areaRangeText: '28㎡ ～ 75㎡',
      pricePerSqmText: { tw: '約 38 – 46 百萬越盾 / ㎡', cn: '约 38 – 46 百万越盾 / ㎡', en: 'Approx. 38M – 46M VND / sqm' },
      totalPriceRangeText: { tw: '約 14.5 億 ～ 38 億越南盾', cn: '约 14.5 亿 ～ 38 亿越南盾', en: '1.45B – 3.8B VND' },
      tags: {
        tw: ['VGP最親民入門', '2020首發最成熟', '近高科技園區', '多數具粉紅書'],
        cn: ['VGP最亲民入门', '2020首发最成熟', '近高科技园区', '多数具粉红书'],
        en: ['Most Affordable', 'Mature 2020', 'Near SHTP', 'Pink Book']
      },
      summary: {
        tw: 'Vinhomes Grand Park 最早完工入住的 17 棟成熟社區，一樓商舖最齊全、總價約 15 億越盾起，小資置產與收租入門首選。',
        cn: 'Vinhomes Grand Park 最早完工入住的 17 栋成熟社区，一楼商铺最齐全、总价约 15 亿越盾起，小资置产与收租入门首选。',
        en: 'First and most mature 17-tower cluster in Vinhomes Grand Park with vibrant ground retail and entry-level pricing.'
      },
      images: [
        { src: './assets/projects/vgp-the-rainbow/hero.jpg', caption: { tw: 'The Rainbow 彩虹廣場與社區中庭', cn: 'The Rainbow 彩虹广场与社区中庭', en: 'The Rainbow Plaza' } }
      ],
      disclaimer: { tw: '二手轉售與月租行情依市場現況整理，實際依物件與合約為準。', cn: '二手转售与月租行情依市场现况整理，实际依物件与合同为准。', en: 'Market estimates; subject to actual unit.' }
    },

    {
      id: 'vgp-the-origami',
      cityId: 'hcmc',
      zoneId: 'q9',
      status: 'ready',
      featured: false,
      isFlagship: true,
      pinLabel: { tw: '⛩️ VGP · Origami', cn: '⛩️ VGP · Origami', en: '⛩️ VGP · Origami' },
      name: {
        tw: 'Vinhomes Grand Park – The Origami（S6–S10）',
        cn: 'Vinhomes Grand Park – The Origami（S6–S10）',
        en: 'Vinhomes Grand Park – The Origami (S6–S10)'
      },
      developer: 'Vinhomes × Mitsubishi',
      district: { tw: '第九郡', cn: '第九郡', en: 'District 9' },
      locationText: {
        tw: '胡志明市・第 9 郡 VGP 雙日式庭園摺紙區（S6–S10 共 21 棟）',
        cn: '胡志明市・第 9 郡 VGP 双日式庭园折纸区（S6–S10 共 21 栋）',
        en: 'The Origami (S6–S10), Vinhomes Grand Park, District 9'
      },
      lat: 10.844200,
      lng: 106.836900,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.844200,106.836900',
      embedDetailUrl: './projects/vgp-the-origami.html?embed=1',
      detailPageUrl: './projects/vgp-the-origami.html',
      unitPriceVnd: 46000000,
      totalPriceMinVnd: 1600000000,
      totalPriceMaxVnd: 4900000000,
      areaMinSqm: 27,
      areaMaxSqm: 108,
      defaultCalcAreaSqm: 65,
      defaultCalcRentVnd: 11500000,
      handover: { tw: '成熟成屋（2021–2022 全面交屋）', cn: '成熟现房（2021–2022 全面交房）', en: 'Mature Ready (Handed Over 2021–2022)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.' },
      scale: { tw: '26 公頃・S6–S10 共 21 棟（21–35 層），配雙座日式錦鯉禪意庭園。', cn: '26 公顷・S6–S10 共 21 栋（21–35 层），配双座日式锦鲤禅意庭园。', en: '26 ha, 21 towers (S6–S10) with twin Japanese Zen Koi Gardens.' },
      unitTypes: { tw: 'Studio・1PN+・2PN・3PN（大戶達 108㎡）', cn: 'Studio・1PN+・2PN・3PN（大户达 108㎡）', en: 'Studio – 3BR (up to 108 sqm)' },
      areaRangeText: '27㎡ ～ 108㎡',
      pricePerSqmText: { tw: '約 42 – 52 百萬越盾 / ㎡', cn: '约 42 – 52 百万越盾 / ㎡', en: 'Approx. 42M – 52M VND / sqm' },
      totalPriceRangeText: { tw: '約 16 億 ～ 49 億越南盾', cn: '约 16 亿 ～ 49 亿越南盾', en: '1.6B – 4.9B VND' },
      tags: {
        tw: ['日本三菱合資', '雙日式錦鯉庭園', '緊鄰三環線', '21棟成熟大區'],
        cn: ['日本三菱合资', '双日式锦鲤庭园', '紧邻三环线', '21栋成熟大区'],
        en: ['Mitsubishi JV', 'Japanese Gardens', 'Ring Road 3', '21 Towers']
      },
      summary: {
        tw: 'Vinhomes 與日本三菱合資打造的日式禪風 21 棟大社區，坐擁雙座羅漢松錦鯉庭園與紅木拱橋，兼具親民單價與極高顏值。',
        cn: 'Vinhomes 与日本三菱合资打造的日式禅风 21 栋大社区，坐拥双座罗汉松锦鲤庭园与红木拱桥，兼具亲民单价与极高颜值。',
        en: 'Japanese-inspired 21-tower district co-developed with Mitsubishi featuring twin Zen Koi Gardens.'
      },
      images: [
        { src: './assets/projects/vgp-the-origami/hero.jpg', caption: { tw: 'The Origami 摺紙地標拱門', cn: 'The Origami 折纸地标拱门', en: 'The Origami Illuminated Gate' } }
      ],
      disclaimer: { tw: '二手轉售與月租行情依市場現況整理，實際依物件與合約為準。', cn: '二手转售与月租行情依市场现况整理，实际依物件与合同为准。', en: 'Market estimates; subject to actual unit.' }
    },

    {
      id: 'vgp-beverly-solari',
      cityId: 'hcmc',
      zoneId: 'q9',
      status: 'ready',
      featured: false,
      isFlagship: true,
      pinLabel: { tw: '🦅 VGP · Solari', cn: '🦅 VGP · Solari', en: '🦅 VGP · Solari' },
      name: {
        tw: 'Vinhomes Grand Park – The Beverly Solari',
        cn: 'Vinhomes Grand Park – The Beverly Solari',
        en: 'Vinhomes Grand Park – The Beverly Solari'
      },
      developer: 'Vinhomes × Mitsubishi',
      district: { tw: '第九郡', cn: '第九郡', en: 'District 9' },
      locationText: {
        tw: '胡志明市・第 9 郡 VGP 黃金老鷹廣場＆Rodeo 商業街旁（13 棟）',
        cn: '胡志明市・第 9 郡 VGP 黄金老鹰广场＆Rodeo 商业街旁（13 栋）',
        en: 'The Beverly Solari, Vinhomes Grand Park, District 9'
      },
      lat: 10.847169,
      lng: 106.845158,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.847169,106.845158',
      embedDetailUrl: './projects/vgp-beverly-solari.html?embed=1',
      detailPageUrl: './projects/vgp-beverly-solari.html',
      unitPriceVnd: 54000000,
      totalPriceMinVnd: 1950000000,
      totalPriceMaxVnd: 5900000000,
      areaMinSqm: 30,
      areaMaxSqm: 108,
      defaultCalcAreaSqm: 68,
      defaultCalcRentVnd: 13000000,
      handover: { tw: '已完工交屋（入住營運中）', cn: '已完工交房（入住运营中）', en: 'Ready to Move (Operating)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.' },
      scale: { tw: '8.78 公頃・Oasis／Tropical／Sunset 三大小區共 13 棟（25–39 層）。', cn: '8.78 公顷・Oasis／Tropical／Sunset 三大小区共 13 栋（25–39 层）。', en: '8.78 ha, 13 towers across The Oasis, Tropical & Sunset.' },
      unitTypes: { tw: 'Studio・1PN+・2PN・3PN', cn: 'Studio・1PN+・2PN・3PN', en: 'Studio – 3BR' },
      areaRangeText: '30㎡ ～ 108㎡',
      pricePerSqmText: { tw: '約 48 – 60 百萬越盾 / ㎡', cn: '约 48 – 60 百万越盾 / ㎡', en: 'Approx. 48M – 60M VND / sqm' },
      totalPriceRangeText: { tw: '約 19.5 億 ～ 59 億越南盾', cn: '约 19.5 亿 ～ 59 亿越南盾', en: '1.95B – 5.9B VND' },
      tags: {
        tw: ['黃金老鷹廣場', '500m Rodeo大道', '近Vincom商場', '美式熱帶泳池'],
        cn: ['黄金老鹰广场', '500m Rodeo大道', '近Vincom商场', '美式热带泳池'],
        en: ['Golden Eagle Sq', 'Rodeo Ave', 'Near Vincom Mall', 'California Style']
      },
      summary: {
        tw: '美式加州陽光風格 13 棟精品成屋，緊鄰黃金老鷹廣場、Rodeo 精品商業大道、VinBus 總站與南越最大 Vincom Mega Mall。',
        cn: '美式加州阳光风格 13 栋精品现房，紧邻黄金老鹰广场、Rodeo 精品商业大道、VinBus 总站与南越最大 Vincom Mega Mall。',
        en: 'California-inspired 13-tower cluster right next to Golden Eagle Square, Rodeo Avenue & Vincom Mega Mall.'
      },
      images: [
        { src: './assets/projects/vgp-beverly-solari/hero.jpg', caption: { tw: 'The Beverly Solari 臨河大城鳥瞰', cn: 'The Beverly Solari 临河大城鸟瞰', en: 'The Beverly Solari Aerial View' } }
      ],
      disclaimer: { tw: '市場行情與租金依現況整理，實際依物件與合約為準。', cn: '市场行情与租金依现况整理，实际依物件与合同为准。', en: 'Market estimates; subject to actual unit.' }
    },

    {
      id: 'vgp-the-beverly',
      cityId: 'hcmc',
      zoneId: 'q9',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🏖️ VGP · Beverly', cn: '🏖️ VGP · Beverly', en: '🏖️ VGP · Beverly' },
      name: {
        tw: 'Vinhomes Grand Park – The Beverly（公園首排）',
        cn: 'Vinhomes Grand Park – The Beverly（公园首排）',
        en: 'Vinhomes Grand Park – The Beverly'
      },
      developer: 'Vinhomes (Vingroup)',
      district: { tw: '第九郡', cn: '第九郡', en: 'District 9' },
      locationText: {
        tw: '胡志明市・第 9 郡 VGP 36 公頃大公園與同奈河第一排（BE1–BE10）',
        cn: '胡志明市・第 9 郡 VGP 36 公顷大公园与同奈河第一排（BE1–BE10）',
        en: 'The Beverly (BE1–BE10), Fronting 36ha Grand Park, D9'
      },
      lat: 10.844607,
      lng: 106.847053,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.844607,106.847053',
      embedDetailUrl: './projects/vgp-the-beverly.html?embed=1',
      detailPageUrl: './projects/vgp-the-beverly.html',
      unitPriceVnd: 65000000,
      totalPriceMinVnd: 2400000000,
      totalPriceMaxVnd: 7800000000,
      areaMinSqm: 32,
      areaMaxSqm: 101,
      defaultCalcAreaSqm: 78,
      defaultCalcRentVnd: 16500000,
      handover: { tw: '已完工交屋（公園第一排成屋）', cn: '已完工交房（公园第一排现房）', en: 'Ready to Move (Park Front Row)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.' },
      scale: { tw: '8 公頃・10 棟 32–34 層弧形觀景高塔，獨家 650㎡ 海水沙灘泳池。', cn: '8 公顷・10 栋 32–34 层弧形观景高塔，独家 650㎡ 海水沙滩泳池。', en: '8 ha, 10 towers (32–34F) with exclusive 650 sqm Marina saltwater beach pool.' },
      unitTypes: { tw: 'Studio・1PN+・2PN・3PN', cn: 'Studio・1PN+・2PN・3PN', en: 'Studio – 3BR' },
      areaRangeText: '32㎡ ～ 101㎡',
      pricePerSqmText: { tw: '約 58 – 75 百萬越盾 / ㎡', cn: '约 58 – 75 百万越盾 / ㎡', en: 'Approx. 58M – 75M VND / sqm' },
      totalPriceRangeText: { tw: '約 24 億 ～ 78 億越南盾', cn: '约 24 亿 ～ 78 亿越南盾', en: '2.4B – 7.8B VND' },
      tags: {
        tw: ['36公頃公園正首排', '獨家海水沙灘泳池', '直望同奈河景', '近Vincom商場'],
        cn: ['36公顷公园正首排', '独家海水沙滩泳池', '直望同奈河景', '近Vincom商场'],
        en: ['36ha Park Front', 'Saltwater Beach Pool', 'River View', 'Ready']
      },
      summary: {
        tw: '雄踞 36 公頃中央光雕大公園與同奈河第一排的 10 棟高階度假成屋，獨家配備 650㎡ 天然海水沙灘泳池與五星飯店式大廳。',
        cn: '雄踞 36 公顷中央光雕大公园与同奈河第一排的 10 栋高阶度假现房，独家配备 650㎡ 天然海水沙滩泳池与五星饭店式大厅。',
        en: 'Front-row luxury resort cluster facing the 36-ha Grand Park with an exclusive saltwater sand-beach pool.'
      },
      images: [
        { src: './assets/projects/vgp-the-beverly/hero.jpg', caption: { tw: 'The Beverly 坐擁 36 公頃公園首排', cn: 'The Beverly 坐拥 36 公顷公园首排', en: 'The Beverly 36ha Park Front' } }
      ],
      disclaimer: { tw: '市場行情與租金依現況整理，實際依物件景觀與合約為準。', cn: '市场行情与租金依现况整理，实际依物件景观与合同为准。', en: 'Market estimates; subject to actual unit.' }
    },

    {
      id: 'vgp-glory-heights',
      cityId: 'hcmc',
      zoneId: 'q9',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '✨ Glory Heights', cn: '✨ Glory Heights', en: '✨ Glory Heights' },
      name: {
        tw: 'Vinhomes Grand Park – Glory Heights（商場正對面）',
        cn: 'Vinhomes Grand Park – Glory Heights（商场正对面）',
        en: 'Vinhomes Grand Park – Glory Heights'
      },
      developer: 'Vinhomes × Mitsubishi',
      district: { tw: '第九郡', cn: '第九郡', en: 'District 9' },
      locationText: {
        tw: '胡志明市・第 9 郡 VGP Rodeo 購物大道・Vincom Mega Mall 正對面',
        cn: '胡志明市・第 9 郡 VGP Rodeo 购物大道・Vincom Mega Mall 正对面',
        en: 'Rodeo Ave, Directly Opposite Vincom Mega Mall Grand Park, D9'
      },
      lat: 10.843514,
      lng: 106.841781,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.843514,106.841781',
      embedDetailUrl: './projects/vgp-glory-heights.html?embed=1',
      detailPageUrl: './projects/vgp-glory-heights.html',
      unitPriceVnd: 58000000,
      totalPriceMinVnd: 2050000000,
      totalPriceMaxVnd: 5600000000,
      areaMinSqm: 30,
      areaMaxSqm: 81.2,
      defaultCalcAreaSqm: 67,
      defaultCalcRentVnd: 14500000,
      handover: { tw: '全新完工交屋成屋', cn: '全新完工交房现房', en: 'Newly Handed Over (Ready)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.' },
      scale: { tw: '3.1 公頃・GH1/2/3/5/6 共 5 棟（24–39 層），全棟 LED 立面＋桑拿 Jacuzzi。', cn: '3.1 公顷・GH1/2/3/5/6 共 5 栋（24–39 层），全栋 LED 立面＋桑拿 Jacuzzi。', en: '3.1 ha, 5 LED-lit towers (24–39F) with Malibu pool, Jacuzzi & sauna.' },
      unitTypes: { tw: 'Studio・1PN+・2PN・2PN+・3PN', cn: 'Studio・1PN+・2PN・2PN+・3PN', en: 'Studio – 3BR' },
      areaRangeText: '30㎡ ～ 81.2㎡',
      pricePerSqmText: { tw: '約 52 – 68 百萬越盾 / ㎡', cn: '约 52 – 68 百万越盾 / ㎡', en: 'Approx. 52M – 68M VND / sqm' },
      totalPriceRangeText: { tw: '約 20.5 億 ～ 56 億越南盾', cn: '约 20.5 亿 ～ 56 亿越南盾', en: '2.05B – 5.6B VND' },
      tags: {
        tw: ['Vincom商場正對面', '全棟LED星光地標', 'Jacuzzi桑拿KTV', '無框玻璃陽台'],
        cn: ['Vincom商场正对面', '全栋LED星光地标', 'Jacuzzi桑拿KTV', '无框玻璃阳台'],
        en: ['Opposite Vincom Mall', 'LED Facade', 'Jacuzzi & Sauna', 'Ready']
      },
      summary: {
        tw: '「第九郡小 Landmark 81」全新完工！過馬路即達南越最大 Vincom 商場，全棟星光 LED、德國 Duravit 衛浴與室內三溫暖會館。',
        cn: '“第九郡小 Landmark 81”全新完工！过马路即达南越最大 Vincom 商场，全栋星光 LED、德国 Duravit 卫浴与室内桑拿会馆。',
        en: '5 LED-illuminated towers directly facing Vincom Mega Mall with panoramic glass balconies, Jacuzzi & sauna.'
      },
      images: [
        { src: './assets/projects/vgp-glory-heights/hero.jpg', caption: { tw: 'Glory Heights 商場正核心全景', cn: 'Glory Heights 商场正核心全景', en: 'Glory Heights Panorama' } }
      ],
      disclaimer: { tw: '市場行情與租金依現況整理，實際依物件與合約為準。', cn: '市场行情与租金依现况整理，实际依物件与合同为准。', en: 'Market estimates; subject to actual unit.' }
    },

    {
      id: 'vgp-masteri-centre-point',
      cityId: 'hcmc',
      zoneId: 'q9',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🔐 Masteri CP', cn: '🔐 Masteri CP', en: '🔐 Masteri CP' },
      name: {
        tw: 'Masteri Centre Point – VGP 核心封閉精品社區',
        cn: 'Masteri Centre Point – VGP 核心封闭精品社区',
        en: 'Masteri Centre Point – Private Compound in VGP'
      },
      developer: 'Masterise Homes®',
      district: { tw: '第九郡', cn: '第九郡', en: 'District 9' },
      locationText: {
        tw: '胡志明市・第 9 郡 VGP 正中央（Masterise 5 棟封閉式 Compound）',
        cn: '胡志明市・第 9 郡 VGP 正中央（Masterise 5 栋封闭式 Compound）',
        en: 'Central Core of Vinhomes Grand Park, District 9'
      },
      lat: 10.839653,
      lng: 106.840424,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.839653,106.840424',
      embedDetailUrl: './projects/vgp-masteri-centre-point.html?embed=1',
      detailPageUrl: './projects/vgp-masteri-centre-point.html',
      unitPriceVnd: 66000000,
      totalPriceMinVnd: 3200000000,
      totalPriceMaxVnd: 7600000000,
      areaMinSqm: 50.7,
      areaMaxSqm: 100.5,
      defaultCalcAreaSqm: 72,
      defaultCalcRentVnd: 16500000,
      handover: { tw: '成熟成屋（2023 Q4 已交屋）', cn: '成熟现房（2023 Q4 已交房）', en: 'Ready to Move (Handed Over Q4 2023)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.' },
      scale: { tw: '3.7 公頃・5 棟（32–39 層）封閉式社區，約 2,654 戶歐規全精裝。', cn: '3.7 公顷・5 栋（32–39 层）封闭式社区，约 2,654 户欧规全精装。', en: '3.7 ha, 5 private-compound towers (32–39F), European fitted handover.' },
      unitTypes: { tw: '1PN+・2PN・3PN・Duplex', cn: '1PN+・2PN・3PN・Duplex', en: '1BR+ – 3BR & Duplex' },
      areaRangeText: '50.7㎡ ～ 100.5㎡',
      pricePerSqmText: { tw: '約 60 – 78 百萬越盾 / ㎡', cn: '约 60 – 78 百万越盾 / ㎡', en: 'Approx. 60M – 78M VND / sqm' },
      totalPriceRangeText: { tw: '約 32 億 ～ 76 億越南盾', cn: '约 32 亿 ～ 76 亿越南盾', en: '3.2B – 7.6B VND' },
      tags: {
        tw: ['唯一封閉式社區', 'Masterise歐規精裝', '五星大廳與泳池', '已交屋實景'],
        cn: ['唯一封闭式社区', 'Masterise欧规精装', '五星大厅与泳池', '已交房实景'],
        en: ['Private Compound', 'European Handover', '5-Star Lobby', 'Ready']
      },
      summary: {
        tw: 'Masterise Homes 於 VGP 正核心打造的 5 棟封閉式精品社區，原裝德國 Häfele 廚房＋美國 Kohler 衛浴，2023 年底完工實景極佳。',
        cn: 'Masterise Homes 于 VGP 正核心打造的 5 栋封闭式精品社区，原装德国 Häfele 厨房＋美国 Kohler 卫浴，2023 年底完工实景极佳。',
        en: 'Private gated 5-tower compound by Masterise Homes with Häfele & Kohler finishes and exclusive resident facilities.'
      },
      images: [
        { src: './assets/projects/vgp-masteri-centre-point/hero.jpg', caption: { tw: 'Masteri Centre Point 完工實景', cn: 'Masteri Centre Point 完工实景', en: 'Masteri Centre Point Completed' } }
      ],
      disclaimer: { tw: '市場行情與租金依現況整理，實際依物件與合約為準。', cn: '市场行情与租金依现况整理，实际依物件与合同为准。', en: 'Market estimates; subject to actual unit.' }
    },

    {
      id: 'vgp-lumiere-boulevard',
      cityId: 'hcmc',
      zoneId: 'q9',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🌿 LUMIÈRE Blvd', cn: '🌿 LUMIÈRE Blvd', en: '🌿 LUMIÈRE Blvd' },
      name: {
        tw: 'LUMIÈRE Boulevard – 3D 立體森林精品成屋',
        cn: 'LUMIÈRE Boulevard – 3D 立体森林精品现房',
        en: 'LUMIÈRE Boulevard – 3D Vertical Green Compound'
      },
      developer: 'Masterise Homes®',
      district: { tw: '第九郡', cn: '第九郡', en: 'District 9' },
      locationText: {
        tw: '胡志明市・第 9 郡 VGP 核心西側（24 座立體空中花園）',
        cn: '胡志明市・第 9 郡 VGP 核心西侧（24 座立体空中花园）',
        en: 'LUMIÈRE Boulevard, Vinhomes Grand Park, District 9'
      },
      lat: 10.839432,
      lng: 106.839509,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.839432,106.839509',
      embedDetailUrl: './projects/vgp-lumiere-boulevard.html?embed=1',
      detailPageUrl: './projects/vgp-lumiere-boulevard.html',
      unitPriceVnd: 72000000,
      totalPriceMinVnd: 3450000000,
      totalPriceMaxVnd: 8200000000,
      areaMinSqm: 50,
      areaMaxSqm: 100,
      defaultCalcAreaSqm: 72,
      defaultCalcRentVnd: 17500000,
      handover: { tw: '已完工交屋・封閉式綠建築', cn: '已完工交房・封闭式绿建筑', en: 'Ready to Move (Completed)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.' },
      scale: { tw: '3.36 公頃・5 棟 22–30 層生態建築，24 座空中花園＋65m 太空船泳池。', cn: '3.36 公顷・5 栋 22–30 层生态建筑，24 座空中花园＋65m 太空船泳池。', en: '3.36 ha, 5 towers (22–30F) with 24 hanging gardens & 65m spaceship pool.' },
      unitTypes: { tw: '1PN+・2PN・3PN・花園 Duplex', cn: '1PN+・2PN・3PN・花园 Duplex', en: '1BR+ – 3BR & Garden Duplex' },
      areaRangeText: '50㎡ ～ 100㎡',
      pricePerSqmText: { tw: '約 65 – 88 百萬越盾 / ㎡', cn: '约 65 – 88 百万越盾 / ㎡', en: 'Approx. 65M – 88M VND / sqm' },
      totalPriceRangeText: { tw: '約 34.5 億 ～ 82 億越南盾', cn: '约 34.5 亿 ～ 82 亿越南盾', en: '3.45B – 8.2B VND' },
      tags: {
        tw: ['胡志明最大3D綠建築', '65m太空船泳池', '戶外星空電影院', 'Masterise精裝'],
        cn: ['胡志明最大3D绿建筑', '65m太空船泳池', '户外星空电影院', 'Masterise精装'],
        en: ['3D Vertical Forest', '65m Pool', 'Outdoor Cinema', 'Ready']
      },
      summary: {
        tw: 'Masterise Homes 打造胡志明規模最大 3D 立體垂直綠化社區，24 座空中花園＋65 公尺泳池＋戶外星空影院，已完工交屋。',
        cn: 'Masterise Homes 打造胡志明规模最大 3D 立体垂直绿化社区，24 座空中花园＋65 米泳池＋户外星空影院，已完工交房。',
        en: 'Ho Chi Minh City’s largest 3D vertical green community with 24 hanging gardens, 65m pool & outdoor cinema.'
      },
      images: [
        { src: './assets/projects/vgp-lumiere-boulevard/hero.jpg', caption: { tw: 'LUMIÈRE Boulevard 立體森林外牆', cn: 'LUMIÈRE Boulevard 立体森林外墙', en: 'LUMIÈRE Boulevard Vertical Forest' } }
      ],
      disclaimer: { tw: '市場行情與租金依現況整理，實際依物件與合約為準。', cn: '市场行情与租金依现况整理，实际依物件与合同为准。', en: 'Market estimates; subject to actual unit.' }
    },

    {
      id: 'vgp-the-opus-one',
      cityId: 'hcmc',
      zoneId: 'q9',
      status: 'construction',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '👑 The Opus One', cn: '👑 The Opus One', en: '👑 The Opus One' },
      name: {
        tw: 'The Opus One – VGP TOP 1 頂級旗艦（日越合資）',
        cn: 'The Opus One – VGP TOP 1 顶级旗舰（日越合资）',
        en: 'The Opus One – VGP TOP 1 Flagship (Vinhomes × SAMTY)'
      },
      developer: 'Vinhomes × SAMTY (日本)',
      district: { tw: '第九郡', cn: '第九郡', en: 'District 9' },
      locationText: {
        tw: '胡志明市・第 9 郡 VGP 鑽石正核心（Vincom 商場與 36 公頃公園旁）',
        cn: '胡志明市・第 9 郡 VGP 钻石正核心（Vincom 商场与 36 公顷公园旁）',
        en: 'The Opus One, Heart of Vinhomes Grand Park, District 9'
      },
      lat: 10.843863,
      lng: 106.843838,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.843863,106.843838',
      embedDetailUrl: './projects/vgp-the-opus-one.html?embed=1',
      detailPageUrl: './projects/vgp-the-opus-one.html',
      unitPriceVnd: 82000000,
      totalPriceMinVnd: 2600000000,
      totalPriceMaxVnd: 9960000000,
      areaMinSqm: 32,
      areaMaxSqm: 110,
      defaultCalcAreaSqm: 80,
      defaultCalcRentVnd: 20000000,
      handover: { tw: '已封頂・2026 年陸續交屋', cn: '已封顶・2026 年陆续交房', en: 'Topped Out · Handover from 2026' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.' },
      scale: { tw: '2.3 公頃・限量 4 棟（OS1/2/3/5・32–34 層）共 1,952 戶，三層無邊際泳池。', cn: '2.3 公顷・限量 4 栋（OS1/2/3/5・32–34 层）共 1,952 户，三层无边际泳池。', en: '2.3 ha, 4 luxury towers (1,952 units) with 3-tier infinity waterfall pool.' },
      unitTypes: { tw: 'Studio・1PN+・2PN・3PN', cn: 'Studio・1PN+・2PN・3PN', en: 'Studio – 3BR' },
      areaRangeText: '32㎡ ～ 110㎡',
      pricePerSqmText: { tw: '約 70 – 99 百萬越盾 / ㎡', cn: '约 70 – 99 百万越盾 / ㎡', en: 'Approx. 70M – 99M VND / sqm' },
      totalPriceRangeText: { tw: '約 26 億 ～ 99.6 億越南盾', cn: '约 26 亿 ～ 99.6 亿越南盾', en: '2.6B – 9.96B VND' },
      tags: {
        tw: ['VGP最頂級收官作', '日本SAMTY合資', '三層無邊際泳池', '2026交屋'],
        cn: ['VGP最顶级收官作', '日本SAMTY合资', '三层无边际泳池', '2026交房'],
        en: ['TOP 1 VGP', 'SAMTY Japan JV', '3-Tier Pool', '2026 Handover']
      },
      summary: {
        tw: 'Vinhomes 與日本 SAMTY 聯手打造的 VGP 壓軸 TOP 1 頂級分區，限量 4 棟坐擁 Vincom 商場與 36 公頃公園雙核心，2026 年交屋。',
        cn: 'Vinhomes 与日本 SAMTY 联手打造的 VGP 压轴 TOP 1 顶级分区，限量 4 栋坐拥 Vincom 商场与 36 公顷公园双核心，2026 年交房。',
        en: 'Ultra-luxury 4-tower finale of Vinhomes Grand Park co-developed with Japan’s SAMTY, handing over from 2026.'
      },
      images: [
        { src: './assets/projects/vgp-the-opus-one/hero.jpg', caption: { tw: 'The Opus One 四塔流金立面', cn: 'The Opus One 四塔流金立面', en: 'The Opus One 4 Luxury Towers' } }
      ],
      disclaimer: { tw: '實際價格、付款方案與外國人配額依 Vinhomes × SAMTY 官方最新公告為準。', cn: '实际价格、付款方案与外国人配额依 Vinhomes × SAMTY 官方最新公告为准。', en: 'Pricing & payment terms subject to official Vinhomes × SAMTY release.' }
    }
  ],

  // 4. 最新建案動態／優惠快訊（顯示於「買房指南」上方）
  updates: [
    {
      date: '2026 / 12',
      projectId: 'masteri-ct2-flagship',
      badge: { tw: '熱門開盤', cn: '热门开盘', en: 'Hot Launch' },
      title: {
        tw: 'Masteri CT2 – The Global City 7 大格局圖與三大付款方案上線',
        cn: 'Masteri CT2 – The Global City 7 大格局图与三大付款方案上线',
        en: 'Masteri CT2 – 7 Floor Plans & 3 Payment Policies Live'
      },
      desc: {
        tw: '胡志明第 2 郡核心大城，參考單價約 1.1 億越盾/㎡，附贈 24 個月管理費與最高 12% 提前付款折扣。',
        cn: '胡志明第 2 郡核心大城，参考单价约 1.1 亿越盾/㎡，附赠 24 个月管理费与最高 12% 提前付款折扣。',
        en: 'District 2 flagship with 110M VND/sqm ref price, 24-month free management fee & up to 12% discount.'
      }
    },
    {
      date: '2026 / 12',
      projectId: 'metronas-thu-thiem',
      badge: { tw: 'TOD 5.0 指標', cn: 'TOD 5.0 指标', en: 'TOD 5.0 Flagship' },
      title: {
        tw: 'Metronas Thủ Thiêm (The Orbis) 守添超級車站雙塔・每季僅付 5%',
        cn: 'Metronas Thủ Thiêm (The Orbis) 守添超级车站双塔・每季仅付 5%',
        en: 'Metronas The Orbis – 53–60F Twin Towers at Thu Thiem Super-Station'
      },
      desc: {
        tw: 'SonKim Land × 日建設計打造三鐵共構超級樞紐，完整收錄 13 款戶型格局與 2026–2030 超長分期表。',
        cn: 'SonKim Land × 日建设计打造三铁共构超级枢纽，完整收录 13 款户型格局与 2026–2030 超长分期表。',
        en: '13 unit layouts, 5% quarterly schedule through 2030, integrated with Metro 2, Airport Rail & HSR.'
      }
    },
    {
      date: '2026 / 11',
      projectId: 'celesta-gold',
      badge: { tw: '早鳥折 2%', cn: '早鸟折 2%', en: '2% Early Bird' },
      title: {
        tw: 'Celesta Gold（新加坡吉寶×日本野村）5% 簽約・交屋僅付 20%',
        cn: 'Celesta Gold（新加坡吉宝×日本野村）5% 签约・交屋仅付 20%',
        en: 'Celesta Gold – 5% SPA & 20% Until Handover by Keppel & Nomura'
      },
      desc: {
        tw: '南西貢阮友壽大道緊鄰富美興 5 分鐘，參考單價約 98M/㎡，快付享 7% 回饋並贈 2 年管理費。',
        cn: '南西贡阮友寿大道紧邻富美兴 5 分钟，参考单价约 98M/㎡，快付享 7% 回馈并赠 2 年管理费。',
        en: '5 min from Phu My Hung, 50+ amenities, 98M VND/sqm est., 7% fast-payment rebate.'
      }
    }
  ],

  // 5. 內建預設參考匯率（以 1 USD 為基準，開啟網頁時會自動嘗試抓取即時匯率，無網路時自動使用此備用值）
  fallbackRatesPerUsd: {
    USD: 1,
    VND: 25450,
    TWD: 32.5,
    CNY: 7.25,
    HKD: 7.78
  }
};
