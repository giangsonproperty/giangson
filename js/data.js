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
      lat: 10.713996,
      lng: 106.706683,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.713996,106.706683',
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
