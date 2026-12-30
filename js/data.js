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
      en: 'Giang Son Property',
      vi: 'Bất Động Sản Giang Sơn'
    },
    legalName: 'GIANG SON PROPERTY INVESTMENT CO.,LTD',
    shortName: '越南江山',
    tagline: {
      tw: '越南精選公寓・海外置產顧問',
      cn: '越南精选公寓・海外置产顾问',
      en: 'Premier Property Viet Nam',
      vi: 'Tư vấn & Đầu tư BĐS TP.HCM'
    },
    lineUrl: 'https://lin.ee/85DWcn0',
    lineId: '@gsproperty',
    phoneDisplay: '+84 359 409 139',
    phoneHref: 'tel:+84359409139',
    office: {
      name: {
        tw: '江山不動產 辦公室（Citilight Tower）',
        cn: '江山不动产 办公室（Citilight Tower）',
        en: 'Giang Son Office (Citilight Tower)',
        vi: 'Văn phòng Giang Sơn (Citilight Tower)'
      },
      address: {
        tw: 'Citilight Tower・胡志明市第 1 郡',
        cn: 'Citilight Tower・胡志明市第 1 郡',
        en: 'Citilight Tower, District 1, Ho Chi Minh City',
        vi: 'Citilight Tower, Quận 1, TP. Hồ Chí Minh'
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
      name: { tw: '胡志明市', cn: '胡志明市', en: 'Ho Chi Minh City', vi: 'TP. Hồ Chí Minh' },
      center: [10.7955, 106.732],
      zoom: 12
    },
    {
      id: 'hanoi',
      name: { tw: '河內', cn: '河内', en: 'Hanoi', vi: 'Hà Nội' },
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
        en: '🏢 Masteri CT2', vi: '🏢 Masteri CT2'
      },
      name: {
        tw: 'Masteri CT2 – The Global City',
        cn: 'Masteri CT2 – The Global City',
        en: 'Masteri CT2 – The Global City',
        vi: 'Masteri CT2 – The Global City'
      },
      developer: 'Masterise Homes®',
      district: {
        tw: '第二郡',
        cn: '第二郡',
        en: 'District 2', vi: 'Quận 2'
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

      unitPriceVnd: 95000000,
      totalPriceMinVnd: 2890000000,
      totalPriceMaxVnd: 10680000000,
      areaMinSqm: 25.4,
      areaMaxSqm: 111.6,
      defaultCalcAreaSqm: 70,
      defaultCalcRentVnd: 22500000,

      handover: {
        tw: '2029年（以合約為準）',
        cn: '2029年（以合同为准）',
        en: '2029 (Subject to SPA)', vi: 'Dự kiến 2029 (Theo HĐMB)'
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
        en: 'Studio – 4BR (7 Layouts & Price Table)', vi: 'Studio – 4PN (7 mặt bằng & Bảng giá)'
      },
      areaRangeText: '25.4㎡ ～ 111.6㎡',
      pricePerSqmText: {
        tw: '約 8500 – 11000 萬越盾 / ㎡（視稅費與付款方案）',
        cn: '约 8500 – 11000 万越盾 / ㎡（视税费与付款方案）',
        en: 'Approx. 85M–110M VND / sqm'
      },
      totalPriceRangeText: {
        tw: '2,890,000,000 ～ 10,680,000,000 越南盾',
        cn: '2,890,000,000 ～ 10,680,000,000 越南盾',
        en: '2.89B – 10.68B VND'
      },
      tags: {
        tw: ['7大格局圖', '三大付款方案', '26項公設', '有外國人配額'],
        cn: ['7大格局图', '三大付款方案', '26项公设', '有外国人配额'],
        en: ['7 Floor Plans', '3 Payment Plans', '26 Amenities', 'Foreign Quota'],
        vi: ['7 Mặt bằng', '3 Lịch thanh toán', '26 Tiện ích', 'Room Ngoại']
      },
      summary: {
        tw: '坐落胡志明第 2 郡 The Global City 音樂噴泉湖畔，收錄 15 分鐘生活圈、B 棟樓層平面圖、7 大互動格局圖、26 項公設與三大付款方案。',
        cn: '坐落胡志明第 2 郡 The Global City 音乐喷泉湖畔，收录 15 分钟生活圈、B 栋楼层平面图、7 大互动格局图、26 项公设与三大付款方案。',
        en: 'Waterfront residences in The Global City with 7 floor plans, 26 amenities, pricing table & 3 payment policies.',
        vi: 'Tọa lạc bên hồ nhạc nước The Global City, Quận 2, TP.HCM. Đầy đủ tiện ích bán kính 15 phút, mặt bằng tầng tòa B, 7 thiết kế căn hộ tương tác, 26 tiện ích nội khu và 3 phương án thanh toán.'
      },
      images: [
        {
          src: './assets/projects/masteri-ct2/01-ct2-cover.jpg',
          caption: { tw: 'Masteri CT2 雙塔外觀與音樂噴泉湖景全景', cn: 'Masteri CT2 双塔外观与音乐喷泉湖景全景', en: 'Masteri CT2 Twin Towers & Musical Fountain' }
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
        en: '🌿 Sarene & Savila Sala', vi: '🌿 Sarene & Savila Sala'
      },
      name: {
        tw: 'Sarene & Savila Sala – 守添大光明豪宅',
        cn: 'Sarene & Savila Sala – 守添大光明豪宅',
        en: 'Sarene & Savila Sala – Thu Thiem',
        vi: 'Sarene & Savila Sala – Dinh Thự Cao Cấp Đại Quang Minh Thủ Thiêm'
      },
      developer: 'Đại Quang Minh (THACO)',
      district: {
        tw: '第二郡',
        cn: '第二郡',
        en: 'District 2', vi: 'Quận 2'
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
      defaultCalcRentVnd: 38000000,

      handover: {
        tw: '2026 指標新案（依合約為準）',
        cn: '2026 指标新案（依合同为准）',
        en: '2026 Launch (Subject to SPA)', vi: 'Dự kiến 2026 – 2027'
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
        en: '1–4BR Garden Residences & Sky Villas', vi: '1–4PN Garden Residences & Sky Villas'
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
        en: ['Private Sky Garden', 'Private-Lift Sky Villa', 'Metro Line 2', 'Sala Thu Thiem'],
        vi: ['Sân vườn trên cao', 'Thang máy riêng', 'Metro số 2', 'KĐT Sala Thủ Thiêm']
      },
      summary: {
        tw: '大光明集團（THACO）守添 Sala 雙旗艦：北區 Sarene 戶戶附私人花園，南區 Savila 一層 4 戶邊間＋私人電梯直達入戶。',
        cn: '大光明集团（THACO）守添 Sala 双旗舰：北区 Sarene 户户附私人花园，南区 Savila 一层 4 户边间＋私人电梯直达入户。',
        en: 'Twin flagship launches by Dai Quang Minh in Sala Thu Thiem: 100% garden apartments & 56 private-lift Sky Villas.',
        vi: 'Bộ đôi dự án biểu tượng tại khu đô thị Sala, Thủ Thiêm của Đại Quang Minh (THACO): Phân khu Bắc Sarene mỗi căn đều có sân vườn riêng; phân khu Nam Savila chỉ 4 căn góc mỗi tầng kèm thang máy riêng vào tận nhà.'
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
        en: '🚄 Metronas The Orbis', vi: '🚄 Metronas The Orbis'
      },
      name: {
        tw: 'Metronas Thủ Thiêm (The Orbis) – 守添超級車站',
        cn: 'Metronas Thủ Thiêm (The Orbis) – 守添超级车站',
        en: 'Metronas Thu Thiem (The Orbis) – TOD 5.0',
        vi: 'Metronas Thủ Thiêm (The Orbis) – Siêu Ga Kết Nối Thủ Thiêm'
      },
      developer: 'SonKim Land',
      district: {
        tw: '第二郡',
        cn: '第二郡',
        en: 'District 2', vi: 'Quận 2'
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
      defaultCalcRentVnd: 28000000,

      handover: {
        tw: '預計 2030 年 Q3（每季 5% 分期）',
        cn: '预计 2030 年 Q3（每季 5% 分期）',
        en: 'Est. Q3 2030 (5%/quarter)', vi: 'Dự kiến 2030 (Theo HĐMB)'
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
        en: '1BR – 4BR (13 Unit Layouts & Pricing)', vi: '1PN – 4PN (13 Unit Layouts & Pricing)'
      },
      areaRangeText: '44.8㎡ ～ 227.5㎡',
      pricePerSqmText: {
        tw: '預估約 178,000,000 越南盾 / ㎡',
        cn: '预估约 178,000,000 越南盾 / ㎡',
        en: 'Est. 178,000,000 VND / sqm'
      },
      totalPriceRangeText: {
        tw: '約 79.7 億 ～ 405 億越南盾',
        cn: '约 79.7 亿 ～ 405 亿越南盾',
        en: '7.97B – 40.50B VND'
      },
      tags: {
        tw: ['越南首座TOD 5.0', '三鐵共構樞紐', '13款戶型格局', '每季僅付5%'],
        cn: ['越南首座TOD 5.0', '三铁共构枢纽', '13款户型格局', '每季仅付5%'],
        en: ['TOD 5.0 Hub', '3-Rail Interchange', '13 Layouts', '5%/Quarter'],
        vi: ['Tâm điểm TOD 5.0', 'Giao 3 tuyến Metro', '13 Mặt bằng', '5%/Quý']
      },
      summary: {
        tw: 'SonKim Land 攜手日本日建設計打造 53–60 層地標雙塔，直連捷運 2 號線、隆城機場快線與南北高鐵，2027–2029 每季僅付 5%。',
        cn: 'SonKim Land 携手日本日建设计打造 53–60 层地标双塔，直连捷运 2 号线、隆城机场快线与南北高铁，2027–2029 每季仅付 5%。',
        en: '53–60F iconic towers by SonKim Land & Nikken Sekkei atop Thu Thiem Station (Metro 2 + Airport Rail + HSR).',
        vi: 'Tháp đôi biểu tượng cao 53–60 tầng do SonKim Land hợp tác cùng Nikken Sekkei (Nhật Bản) phát triển, kết nối trực tiếp Metro số 2, đường sắt sân bay Long Thành và đường sắt cao tốc Bắc – Nam; thanh toán chỉ 5%/quý giai đoạn 2027–2029.'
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
        en: '👑 CT6 LUMIÈRE', vi: '👑 CT6 LUMIÈRE'
      },
      name: {
        tw: 'CT6 LUMIÈRE Series – The Global City',
        cn: 'CT6 LUMIÈRE Series – The Global City',
        en: 'CT6 LUMIÈRE Series – The Global City',
        vi: 'CT6 LUMIÈRE Series – The Global City'
      },
      developer: 'Masterise Homes®',
      district: {
        tw: '第二郡',
        cn: '第二郡',
        en: 'District 2', vi: 'Quận 2'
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
      defaultCalcRentVnd: 31500000,

      handover: {
        tw: '籌備亮相・早鳥優先登記中',
        cn: '筹备亮相・早鸟优先登记中',
        en: 'Upcoming Launch (Early Registration)', vi: 'Đang mở bán (Theo HĐMB)'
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
        en: 'Luxury Suites & Private-Lift Units', vi: 'Luxury Suites & Private-Lift Units'
      },
      areaRangeText: '分棟規劃（依公告）',
      pricePerSqmText: {
        tw: '預計 16000 – 20000 萬越盾 / ㎡',
        cn: '预计 16000 – 20000 万越盾 / ㎡',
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
        en: ['LUMIÈRE Flagship', 'Private-Lift Tower C', 'Waterfront View', 'Pre-Launch'],
        vi: ['Dòng LUMIÈRE', 'Tháp C thang máy riêng', 'View sông & kênh đào', 'Sắp mở bán']
      },
      summary: {
        tw: 'The Global City 最高階高層豪宅分區，5 棟分層定位：B1–B2 約 160M、A1–A2 約 180M、臨河 VIP C 棟約 200M/㎡ 享私人電梯直達。',
        cn: 'The Global City 最高阶高层豪宅分区，5 栋分层定位：B1–B2 约 160M、A1–A2 约 180M、临河 VIP C 栋约 200M/㎡ 享私人电梯直达。',
        en: 'The Global City’s premier waterfront tower cluster by Masterise Homes with tiered B, A & VIP private-lift Tower C.',
        vi: 'Phân khu căn hộ hạng sang cao cấp nhất tại The Global City với 5 tòa tháp định vị phân tầng: B1–B2 khoảng 160 triệu, A1–A2 khoảng 180 triệu và tòa VIP C ven sông khoảng 200 triệu VNĐ/m² kèm thang máy riêng.'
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
      id: 'tt-genesis',
      cityId: 'hcmc',
      zoneId: 'nhabe',
      status: 'presale',
      featured: true,
      isFlagship: true,
      pinLabel: {
        tw: '🌅 TT GENESIS',
        cn: '🌅 TT GENESIS',
        en: '🌅 TT GENESIS', vi: '🌅 TT GENESIS'
      },
      name: {
        tw: 'TT GENESIS – 南西貢日式知性雙塔（近富美興）',
        cn: 'TT GENESIS – 南西贡日式知性双塔（近富美兴）',
        en: 'TT GENESIS – Japanese-Curated Residences South Saigon',
        vi: 'TT GENESIS – Tháp Đôi Phong Cách Nhật Tại Nam Sài Gòn (Gần Phú Mỹ Hưng)'
      },
      developer: 'TT Capital × RICONS（總包）',
      district: {
        tw: '芽皮縣',
        cn: '芽皮县',
        en: 'Nha Be', vi: 'H. Nhà Bè'
      },
      locationText: {
        tw: '胡志明市・南西貢陶師績大道（Phước Kiển・近富美興 3 分鐘）',
        cn: '胡志明市・南西贡陶师绩大道（Phước Kiển・近富美兴 3 分钟）',
        en: 'Dao Su Tich, Phuoc Kien, Nha Be (3 min to Phu My Hung)'
      },
      lat: 10.709224,
      lng: 106.695800,
      mapsUrl: 'https://maps.app.goo.gl/czwXNVZa2sGssd6z7',
      embedDetailUrl: './projects/tt-genesis.html?embed=1',
      detailPageUrl: './projects/tt-genesis.html',

      unitPriceVnd: 73000000,
      totalPriceMinVnd: 2500000000,
      totalPriceMaxVnd: 9800000000,
      areaMinSqm: 35.24,
      areaMaxSqm: 119.57,
      defaultCalcAreaSqm: 69,
      defaultCalcRentVnd: 16500000,

      handover: {
        tw: '首發 LUCIS 塔・預售籌備中（RICONS 總包）',
        cn: '首发 LUCIS 塔・预售筹备中（RICONS 总包）',
        en: 'LUCIS Tower Launch (RICONS Main Contractor)', vi: 'Đang mở bán (Theo HĐMB)'
      },
      ownership: {
        tw: '越南公民長期產權；外國人配額適用 50 年（期滿可申請續期一次，最長 50 年）。',
        cn: '越南公民长期产权；外国人配额适用 50 年（期满可申请续期一次，最长 50 年）。',
        en: 'Freehold for Vietnamese; 50-year tenure (renewable once up to 50 yrs) for foreign quota.'
      },
      scale: {
        tw: '1.9 公頃水岸基地・MARIS 與 LUCIS 雙 30 層高塔＋2 層地下室・共 1,438 戶・88 項全齡公設。',
        cn: '1.9 公顷水岸基地・MARIS 与 LUCIS 双 30 层高塔＋2 层地下室・共 1,438 户・88 项全龄公设。',
        en: '1.9 ha, 2 twin 30-storey towers (MARIS & LUCIS) + 2 basements, 1,438 units, 88 amenities.'
      },
      unitTypes: {
        tw: 'Studio ～ 3 房＋（含 7 款官方 3D 格局圖）',
        cn: 'Studio ～ 3 房＋（含 7 款官方 3D 格局图）',
        en: 'Studio – 3BR+ (7 Official 3D Layouts)', vi: 'Studio – 3PN+ (7 Official 3D Layouts)'
      },
      areaRangeText: '35.24㎡ ～ 119.57㎡',
      pricePerSqmText: {
        tw: '約 6900 – 8000 萬越盾 / ㎡',
        cn: '约 6900 – 8000 万越盾 / ㎡',
        en: 'Approx. 69M–80M VND / sqm'
      },
      totalPriceRangeText: {
        tw: '約 25 億 ～ 98 億越南盾',
        cn: '约 25 亿 ～ 98 亿越南盾',
        en: '2.5B – 9.8B VND'
      },
      tags: {
        tw: ['南西貢日式知性雙塔', '1.9公頃88項公設', '近富美興3分鐘', '7款官方3D格局'],
        cn: ['南西贡日式知性双塔', '1.9公顷88项公设', '近富美兴3分钟', '7款官方3D格局'],
        en: ['Japanese-Curated', '88 Amenities', '3 min to Phu My Hung', '7 Official Layouts'],
        vi: ['Chuẩn Nhật Bản', '88 Tiện ích', '3 phút Phú Mỹ Hưng', '7 Layout chính thức']
      },
      summary: {
        tw: '南西貢陶師績大道 1.9 公頃水岸雙塔名邸，打造 MARIS 與 LUCIS 雙 30 層高塔（1,438 戶）與四層立體 88 項度假公設，由 RICONS 承建、緊鄰富美興與 RMIT 國際大學。',
        cn: '南西贡陶师绩大道 1.9 公顷水岸双塔名邸，打造 MARIS 与 LUCIS 双 30 层高塔（1,438 户）与四层立体 88 项度假公设，由 RICONS 承建、紧邻富美兴与 RMIT 国际大学。',
        en: '1.9 ha Japanese-curated waterfront twin towers (1,438 units, 88 amenities) by TT Capital & RICONS, 3 min from Phu My Hung.',
        vi: 'Tổ hợp tháp đôi ven sông quy mô 1,9 ha trên trục đường Đào Sư Tích, Nam Sài Gòn, gồm 2 tòa MARIS & LUCIS cao 30 tầng (1.438 căn) cùng 88 tiện ích nghỉ dưỡng 4 tầng nổi. Tổng thầu RICONS, liền kề Phú Mỹ Hưng và Đại học Quốc tế RMIT.'
      },
      images: [
        {
          src: './assets/projects/tt-genesis/hero.jpg',
          caption: { tw: 'TT GENESIS 雙 30 層水岸高塔晨曦全景', cn: 'TT GENESIS 双 30 层水岸高塔晨曦全景', en: 'TT GENESIS Twin Towers Waterfront View' }
        }
      ],
      disclaimer: {
        tw: '本頁規格係依官網公開資料整理，參考單價與租金為階段性市場推算，實際價格與外國人配額以正式合約（SPA）為準。',
        cn: '本页规格系依官网公开资料整理，参考单价与租金为阶段性市场推算，实际价格与外国人配额以正式合同（SPA）为准。',
        en: 'Specs from official public site; ref pricing subject to official SPA.'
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
        en: '✨ Celesta Gold', vi: '✨ Celesta Gold'
      },
      name: {
        tw: 'Celesta Gold – 阮友壽大道（吉寶×野村）',
        cn: 'Celesta Gold – 阮友寿大道（吉宝×野村）',
        en: 'Celesta Gold – Keppel × Nomura',
        vi: 'Celesta Gold – Trục Đường Nguyễn Hữu Thọ (Keppel × Nomura)'
      },
      developer: 'Keppel × Phú Long × Nomura',
      district: {
        tw: '芽皮縣',
        cn: '芽皮县',
        en: 'Nha Be', vi: 'H. Nhà Bè'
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
      defaultCalcRentVnd: 19000000,

      handover: {
        tw: '預計 2027 年底（已動工興建）',
        cn: '预计 2027 年底（已动工兴建）',
        en: 'Est. Late 2027 (Under Construction)', vi: 'Dự kiến 2027 (Theo HĐMB)'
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
        en: '1BR – 4BR (Official Floor Plans)', vi: '1PN – 4PN (Official Floor Plans)'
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
        en: ['5% SPA / 20% Handover', '50m Saltwater Pool', 'Early Bird 2%', '5 min Phu My Hung'],
        vi: ['Ký HĐMB 5%', 'Hồ bơi muối khoáng 50m', 'Ưu đãi sớm 2%', '5 phút Phú Mỹ Hưng']
      },
      summary: {
        tw: '新加坡吉寶×富龍×日本野村三強打造，Coteccons 興建中！50+ 項公設、5% 簽買賣合約、快付享 7% 回饋並贈 2 年管理費。',
        cn: '新加坡吉宝×富龙×日本野村三强打造，Coteccons 兴建中！50+ 项公设、5% 签买卖合同、快付享 7% 回馈并赠 2 年管理费。',
        en: 'Joint venture by Keppel, Phu Long & Nomura; 50+ amenities, 5% SPA down payment, 7% fast-pay rebate.',
        vi: 'Liên doanh 3 tên tuổi Keppel (Singapore) × Phú Long × Nomura (Nhật Bản), Coteccons đang thi công! Hơn 50 tiện ích, ký HĐMB chỉ 5%, chiết khấu 7% khi thanh toán nhanh và tặng 2 năm phí quản lý.'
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
        en: '🏙️ Vinhomes Ky Hoa', vi: '🏙️ Vinhomes Ky Hoa'
      },
      name: {
        tw: 'Vinhomes Kỳ Hòa – 第 10 郡 3/2 大道 TOD',
        cn: 'Vinhomes Kỳ Hòa – 第 10 郡 3/2 大道 TOD',
        en: 'Vinhomes Ky Hoa – District 10 TOD',
        vi: 'Vinhomes Kỳ Hòa – Đại Đô Thị TOD Đường 3/2, Quận 10'
      },
      developer: 'Vingroup / Vinhomes',
      district: {
        tw: '第十郡',
        cn: '第十郡',
        en: 'District 10', vi: 'Quận 10'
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
      defaultCalcRentVnd: 29000000,

      handover: {
        tw: '規劃審核中・早鳥追蹤登記',
        cn: '规划审核中・早鸟追踪登记',
        en: 'Planning Review (Early Alert)', vi: 'Đang mở bán (Theo HĐMB)'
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
        en: 'Est. Studio – 3BR & Podium Retail', vi: 'Est. Studio – 3PN & Podium Retail'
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
        en: ['8.2ha Inner-City', 'Near Metro Line 2', '1.5ha Park', 'Vinhomes'],
        vi: ['KĐT 8,2 ha nội đô', 'Gần Metro số 2', 'Công viên 1,5 ha', 'Vinhomes']
      },
      summary: {
        tw: '胡志明第 10 郡 3/2 大道絕版 8.2 公頃核心基地，Vingroup 提案打造 45 層 TOD 旗艦大城，距捷運 2 號線民主站僅約 1 公里。',
        cn: '胡志明第 10 郡 3/2 大道绝版 8.2 公顷核心基地，Vingroup 提案打造 45 层 TOD 旗舰大城，距捷运 2 号线民主站仅约 1 公里。',
        en: 'Rare 8.2-ha inner-city TOD masterplan by Vingroup on 3 Thang 2 St., 1 km from Metro Line 2 Dan Chu Station.',
        vi: 'Quỹ đất lõi 8,2 ha hiếm có trên đường 3/2, Quận 10, TP.HCM được Vingroup đề xuất phát triển thành đại đô thị TOD 45 tầng đẳng cấp, cách ga Dân Chủ (Metro số 2) chỉ khoảng 1 km.'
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
      pinLabel: { tw: '🌿 LUMIÈRE Riverside', cn: '🌿 LUMIÈRE Riverside', en: '🌿 LUMIÈRE Riverside', vi: '🌿 LUMIÈRE Riverside' },
      name: {
        tw: 'LUMIÈRE Riverside – 草田綠意雙塔成屋',
        cn: 'LUMIÈRE Riverside – 草田绿意双塔现房',
        en: 'LUMIÈRE Riverside – Thao Dien Green Towers',
        vi: 'LUMIÈRE Riverside – Tháp Đôi Xanh Đã Bàn Giao Tại Thảo Điền'
      },
      developer: 'Masterise Homes®',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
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
      defaultCalcRentVnd: 35500000,
      handover: { tw: '成屋（2023 年底交屋・陸續核發粉紅書）', cn: '现房（2023 年底交房・陆续核发粉红书）', en: 'Ready to Move (Handed Over Late 2023)', vi: 'Đã bàn giao (Sẵn sàng ở)' },
      ownership: { tw: '越南公民長期產權；外國人配額轉售適用 50 年。', cn: '越南公民长期产权；外国人配额转售适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota resale.' },
      scale: { tw: '1.9 公頃・East 36 層＋West 44 層垂直綠化雙塔，約 1,030 戶。', cn: '1.9 公顷・East 36 层＋West 44 层垂直绿化双塔，约 1,030 户。', en: '1.9 ha, East 36F & West 44F Leafscape towers (~1,030 units).' },
      unitTypes: { tw: '1 房 ～ 3 房／頂樓 Penthouse', cn: '1 房 ～ 3 房／顶楼 Penthouse', en: '1BR – 3BR & Penthouse', vi: '1PN – 3PN & Penthouse' },
      areaRangeText: '49㎡ ～ 113㎡',
      pricePerSqmText: { tw: '約 14500 – 17500 萬越盾 / ㎡', cn: '约 14500 – 17500 万越盾 / ㎡', en: 'Approx. 145M – 175M VND / sqm' },
      totalPriceRangeText: { tw: '約 83 億 ～ 190 億越南盾', cn: '约 83 亿 ～ 190 亿越南盾', en: '8.3B – 19.0B VND' },
      tags: {
        tw: ['草田成屋', '近捷運1號線安富站', '葉影綠建築', '已發粉紅書'],
        cn: ['草田现房', '近捷运1号线安富站', '叶影绿建筑', '已发粉红书'],
        en: ['Thao Dien Ready', 'Near Metro 1', 'Leafscape', 'Pink Book'],
        vi: ['Đã bàn giao Thảo Điền', 'Gần Metro số 1', 'Kiến trúc Leafscape', 'Có Sổ Hồng']
      },
      summary: {
        tw: 'Masterise Homes 於草田富人區打造的壓軸綠建築成屋，2023 年底交屋，步行 5 分鐘達捷運 1 號線安富站，歐美外派租客指名度極高。',
        cn: 'Masterise Homes 于草田富人区打造的压轴绿建筑现房，2023 年底交房，步行 5 分钟达捷运 1 号线安富站，欧美外派租客指名度极高。',
        en: 'Iconic Leafscape twin towers in Thao Dien by Masterise Homes, 5 min walk to Metro Line 1 An Phu Station.',
        vi: 'Dự án kiến trúc xanh hoàn thiện cuối cùng của Masterise Homes tại khu nhà giàu Thảo Điền. Bàn giao cuối năm 2023, đi bộ 5 phút tới ga An Phú (Metro số 1), được khách thuê chuyên gia Âu Mỹ đặc biệt ưa chuộng.'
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
      pinLabel: { tw: '👑 Grand Marina', cn: '👑 Grand Marina', en: '👑 Grand Marina', vi: '👑 Grand Marina' },
      name: {
        tw: 'Grand Marina, Saigon – 第一郡萬豪品牌豪宅',
        cn: 'Grand Marina, Saigon – 第一郡万豪品牌豪宅',
        en: 'Grand Marina, Saigon – Marriott Branded Residences',
        vi: 'Grand Marina, Saigon – Bất Động Sản Hàng Hiệu Marriott Tại Quận 1'
      },
      developer: 'Masterise Homes® × Marriott',
      district: { tw: '第一郡', cn: '第一郡', en: 'District 1', vi: 'Quận 1' },
      locationText: {
        tw: '胡志明市・第 1 郡孫德勝街 2 號（巴松河岸・捷運巴松站直通）',
        cn: '胡志明市・第 1 郡孙德胜街 2 号（巴松河岸・捷运巴松站直通）',
        en: '2 Ton Duc Thang, Ba Son Waterfront, District 1, HCMC'
      },
      lat: 10.783341,
      lng: 106.707973,
      mapsUrl: 'https://maps.app.goo.gl/qyZmxQNdmJEUbh4r8',
      embedDetailUrl: './projects/grand-marina-saigon.html?embed=1',
      detailPageUrl: './projects/grand-marina-saigon.html',
      unitPriceVnd: 450000000,
      totalPriceMinVnd: 18500000000,
      totalPriceMaxVnd: 78000000000,
      areaMinSqm: 45,
      areaMaxSqm: 170,
      defaultCalcAreaSqm: 85,
      defaultCalcRentVnd: 70000000,
      handover: { tw: '成屋營運中（Lake／Sea 棟已啟用）', cn: '现房运营中（Lake／Sea 栋已启用）', en: 'Ready & Operating (Lake & Sea Towers)', vi: 'Đã bàn giao (Sẵn sàng ở)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.' },
      scale: { tw: '10 公頃巴松河岸・Lake／Sea／Cove／Lagoon 45–47 層萬豪品牌豪宅。', cn: '10 公顷巴松河岸・Lake／Sea／Cove／Lagoon 45–47 层万豪品牌豪宅。', en: '10 ha Ba Son waterfront, 45–47F Marriott & JW Marriott towers.' },
      unitTypes: { tw: 'Studio・1 房 ～ 3 房・Dual Key・Penthouse', cn: 'Studio・1 房 ～ 3 房・Dual Key・Penthouse', en: 'Studio, 1–3BR, Dual Key & Penthouse', vi: 'Studio, 1–3PN, Dual Key & Penthouse' },
      areaRangeText: '45㎡ ～ 170+㎡',
      pricePerSqmText: { tw: '約 42000 – 48000+ 萬越盾 / ㎡', cn: '约 42000 – 48000+ 万越盾 / ㎡', en: 'Approx. 420M – 480M+ VND / sqm' },
      totalPriceRangeText: { tw: '約 185 億 ～ 780+ 億越南盾', cn: '约 185 亿 ～ 780+ 亿越南盾', en: '18.5B – 78.0B+ VND' },
      tags: {
        tw: ['萬豪/JW萬豪管家', '第一郡河岸絕版', '捷運巴松站直通', '已啟用營運'],
        cn: ['万豪/JW万豪管家', '第一郡河岸绝版', '捷运巴松站直通', '已启用运营'],
        en: ['Marriott / JW', 'D1 Riverfront', 'Ba Son Metro', 'Operating'],
        vi: ['Marriott / JW Marriott', 'Mặt tiền sông Q.1', 'Ga Metro Ba Son', 'Đang vận hành']
      },
      summary: {
        tw: '全球最大萬豪與 JW 萬豪品牌住宅，雄踞第一郡巴松河岸並直通捷運 1 號線巴松站，Lake 與 Sea 棟已盛大啟用營運。',
        cn: '全球最大万豪与 JW 万豪品牌住宅，雄踞第一郡巴松河岸并直通捷运 1 号线巴松站，Lake 与 Sea 栋已盛大启用运营。',
        en: 'World’s largest Marriott & JW Marriott branded residences on District 1 Ba Son riverfront, connected directly to Metro 1.',
        vi: 'Khu căn hộ hàng hiệu Marriott & JW Marriott lớn nhất thế giới, tọa lạc bên bờ sông Ba Son, Quận 1 và kết nối trực tiếp ga Ba Son (Metro số 1). Tòa Lake và Sea đã chính thức vận hành.'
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
      pinLabel: { tw: 'VCP · The Central', cn: 'VCP · The Central', en: 'VCP · The Central', vi: 'VCP · The Central' },
      name: {
        tw: 'Vinhomes Central Park – The Central（C1–C3）',
        cn: 'Vinhomes Central Park – The Central（C1–C3）',
        en: 'Vinhomes Central Park – The Central (C1–C3)',
        vi: 'Vinhomes Central Park – Phân Khu The Central (C1–C3)'
      },
      developer: 'Vinhomes (Vingroup)',
      district: { tw: '平盛郡', cn: '平盛郡', en: 'Binh Thanh', vi: 'Q. Bình Thạnh' },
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
      unitPriceVnd: 115000000,
      totalPriceMinVnd: 5000000000,
      totalPriceMaxVnd: 23000000000,
      areaMinSqm: 50.5,
      areaMaxSqm: 187.7,
      defaultCalcAreaSqm: 78,
      defaultCalcRentVnd: 24000000,
      handover: { tw: '成熟成屋（已核發粉紅書）', cn: '成熟现房（已核发粉红书）', en: 'Mature Ready (Pink Book Issued)', vi: 'Đã bàn giao (Sẵn sàng ở)' },
      ownership: { tw: '越南公民長期產權；外國人配額轉售適用 50 年。', cn: '越南公民长期产权；外国人配额转售适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota resale.' },
      scale: { tw: 'C1（38 層）、C2（47 層）、C3（47 層）共 3 棟靜謐高塔。', cn: 'C1（38 层）、C2（47 层）、C3（47 层）共 3 栋静谧高塔。', en: '3 towers: Central 1 (38F), Central 2 (47F), Central 3 (47F).' },
      unitTypes: { tw: '1 房 ～ 4 房', cn: '1 房 ～ 4 房', en: '1BR – 4BR', vi: '1PN – 4PN' },
      areaRangeText: '50.5㎡ ～ 187.7㎡',
      pricePerSqmText: { tw: '約 9800 – 13000 萬越盾 / ㎡', cn: '约 9800 – 13000 万越盾 / ㎡', en: 'Approx. 98M–130M VND / sqm' },
      totalPriceRangeText: { tw: '約 50 億 ～ 230 億越南盾', cn: '约 50 亿 ～ 230 亿越南盾', en: '5B – 23B VND' },
      tags: {
        tw: ['Vinschool學區旁', 'Vinmec醫院步行2分', 'C1低密度', '已發粉紅書'],
        cn: ['Vinschool学区旁', 'Vinmec医院步行2分', 'C1低密度', '已发粉红书'],
        en: ['Vinschool Next Door', 'Vinmec Hospital', 'Quiet Zone', 'Pink Book'],
        vi: ['Sát trường Vinschool', 'BV Quốc tế Vinmec', 'Phân khu yên tĩnh', 'Có Sổ Hồng']
      },
      summary: {
        tw: 'Vinhomes Central Park 最安靜便利的西側門戶分區，下樓步行 2 分鐘即達 Vinschool 學校與 Vinmec 國際醫院，自住長租兩相宜。',
        cn: 'Vinhomes Central Park 最安静便利的西侧门户分区，下楼步行 2 分钟即达 Vinschool 学校与 Vinmec 国际医院，自住长租两相宜。',
        en: 'Quiet western gateway of Vinhomes Central Park right beside Vinschool and Vinmec International Hospital.',
        vi: 'Phân khu cửa ngõ phía Tây yên tĩnh và thuận tiện nhất của Vinhomes Central Park, đi bộ 2 phút tới trường Vinschool và Bệnh viện Quốc tế Vinmec, lý tưởng cho cả ở thực lẫn cho thuê dài hạn.'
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
      pinLabel: { tw: '🌳 VCP · The Park', cn: '🌳 VCP · The Park', en: '🌳 VCP · The Park', vi: '🌳 VCP · The Park' },
      name: {
        tw: 'Vinhomes Central Park – The Park（P1–P7）',
        cn: 'Vinhomes Central Park – The Park（P1–P7）',
        en: 'Vinhomes Central Park – The Park (P1–P7)',
        vi: 'Vinhomes Central Park – Phân Khu The Park (P1–P7)'
      },
      developer: 'Vinhomes (Vingroup)',
      district: { tw: '平盛郡', cn: '平盛郡', en: 'Binh Thanh', vi: 'Q. Bình Thạnh' },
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
      unitPriceVnd: 122000000,
      totalPriceMinVnd: 4500000000,
      totalPriceMaxVnd: 22000000000,
      areaMinSqm: 48,
      areaMaxSqm: 187,
      defaultCalcAreaSqm: 78,
      defaultCalcRentVnd: 25000000,
      handover: { tw: '成熟成屋（已核發粉紅書）', cn: '成熟现房（已核发粉红书）', en: 'Mature Ready (Pink Book Issued)', vi: 'Đã bàn giao (Sẵn sàng ở)' },
      ownership: { tw: '住宅長期產權（外國人 50 年）；P7 另有 50 年 Officetel。', cn: '住宅长期产权（外国人 50 年）；P7 另有 50 年 Officetel。', en: 'Freehold/50yr foreign quota; Officetel available in P7.' },
      scale: { tw: 'Park 1 至 Park 7 共 7 棟（38–50 層），擁抱 14 公頃河濱中央公園。', cn: 'Park 1 至 Park 7 共 7 栋（38–50 层），拥抱 14 公顷河滨中央公园。', en: '7 towers (Park 1–7, 38–50F) fronting the 14-ha riverfront park.' },
      unitTypes: { tw: 'Officetel・1 房 ～ 4 房', cn: 'Officetel・1 房 ～ 4 房', en: 'Officetel & 1BR – 4BR', vi: 'Officetel & 1PN – 4PN' },
      areaRangeText: '48㎡ ～ 187㎡',
      pricePerSqmText: { tw: '約 10500 – 14000 萬越盾 / ㎡', cn: '约 10500 – 14000 万越盾 / ㎡', en: 'Approx. 105M–140M VND / sqm' },
      totalPriceRangeText: { tw: '約 45 億 ～ 220 億越南盾', cn: '约 45 亿 ～ 220 亿越南盾', en: '4.5B – 22B VND' },
      tags: {
        tw: ['14公頃公園第一排', '西貢河永久棟距', 'Park 5鑽石棟', 'P7商住可選'],
        cn: ['14公顷公园第一排', '西贡河永久栋距', 'Park 5钻石栋', 'P7商住可选'],
        en: ['14ha Park Front', 'Saigon River View', 'Park 5 Gem', 'Ready'],
        vi: ['Mặt tiền CV 14 ha', 'View sông Sài Gòn', 'Tháp Park 5 đắt giá', 'Đã bàn giao']
      },
      summary: {
        tw: '緊貼 14 公頃西貢河濱中央公園的七塔綠意首排區，Park 5 一層僅 8 戶更是公認全大城最稀缺保值的景觀明星棟。',
        cn: '紧贴 14 公顷西贡河滨中央公园的七塔绿意首排区，Park 5 一层仅 8 户更是公认全大城最稀缺保值的景观明星栋。',
        en: 'Greenest front-row zone along the 14-ha Saigon River Park across 7 towers (P1–P7).',
        vi: '7 tòa tháp hàng đầu sát công viên trung tâm ven sông Sài Gòn rộng 14 ha; riêng tòa Park 5 chỉ 8 căn/tầng được công nhận là tòa tháp cảnh quan khan hiếm và giữ giá tốt nhất toàn khu đô thị.'
      },
      images: [
        { src: './assets/projects/vcp-the-park/hero.webp', caption: { tw: 'The Park P1–P7 臨河完工高塔與 14 公頃公園實景', cn: 'The Park P1–P7 临河完工高塔与 14 公顷公园实景', en: 'The Park P1–P7 Riverfront Towers' } }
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
      pinLabel: { tw: '🛍️ VCP · Landmark', cn: '🛍️ VCP · Landmark', en: '🛍️ VCP · Landmark', vi: '🛍️ VCP · Landmark' },
      name: {
        tw: 'Vinhomes Central Park – The Landmark（L1–L6・LP）',
        cn: 'Vinhomes Central Park – The Landmark（L1–L6・LP）',
        en: 'Vinhomes Central Park – The Landmark (L1–L6 & LP)',
        vi: 'Vinhomes Central Park – Phân Khu The Landmark (L1–L6, LP)'
      },
      developer: 'Vinhomes (Vingroup)',
      district: { tw: '平盛郡', cn: '平盛郡', en: 'Binh Thanh', vi: 'Q. Bình Thạnh' },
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
      unitPriceVnd: 130000000,
      totalPriceMinVnd: 5500000000,
      totalPriceMaxVnd: 24500000000,
      areaMinSqm: 50,
      areaMaxSqm: 159,
      defaultCalcAreaSqm: 76,
      defaultCalcRentVnd: 27000000,
      handover: { tw: '成熟成屋・胡志明最搶手收租商圈', cn: '成熟现房・胡志明最抢手收租商圈', en: 'Mature Ready (Top Rental Hub)', vi: 'Đã bàn giao (Sẵn sàng ở)' },
      ownership: { tw: 'L1–L6 含住宅長期產權（外國人 50 年）；LP 主打 50 年服務公寓。', cn: 'L1–L6 含住宅长期产权（外国人 50 年）；LP 主打 50 年服务公寓。', en: 'Residential & serviced apartments across 7 towers.' },
      scale: { tw: 'Landmark 1–6 與 Landmark Plus 共 7 棟（38–50 層）。', cn: 'Landmark 1–6 与 Landmark Plus 共 7 栋（38–50 层）。', en: '7 towers (L1–L6 & Landmark Plus, 38–50F) surrounding Vincom Center.' },
      unitTypes: { tw: '1 房 ～ 4 房／服務式公寓', cn: '1 房 ～ 4 房／服务式公寓', en: '1BR – 4BR & Serviced Suites', vi: '1PN – 4PN & Serviced Suites' },
      areaRangeText: '50㎡ ～ 159㎡',
      pricePerSqmText: { tw: '約 11000 – 15000 萬越盾 / ㎡', cn: '约 11000 – 15000 万越盾 / ㎡', en: 'Approx. 110M–150M VND / sqm' },
      totalPriceRangeText: { tw: '約 55 億 ～ 245 億越南盾', cn: '约 55 亿 ～ 245 亿越南盾', en: '5.5B – 24.5B VND' },
      tags: {
        tw: ['零距離Vincom商場', '近捷運1號線新港站', '高投報收租熱區', '7大明星高塔'],
        cn: ['零距离Vincom商场', '近捷运1号线新港站', '高投报收租热区', '7大明星高塔'],
        en: ['Vincom Plaza', 'Near Metro 1', 'High Rental Demand', '7 Towers'],
        vi: ['TTTM Vincom Plaza', 'Gần Metro số 1', 'Cho thuê cực tốt', '7 Tòa tháp']
      },
      summary: {
        tw: '環繞地標 81 與 Vincom 旗艦商場的 7 棟繁華核心高塔，最靠近捷運 1 號線新港站，商務長租周轉速度全胡志明數一數二。',
        cn: '环绕地标 81 与 Vincom 旗舰商场的 7 栋繁华核心高塔，最靠近捷运 1 号线新港站，商务长租周转速度全胡志明数一数二。',
        en: 'Vibrant central cluster of 7 towers directly framing Landmark 81, Vincom Center & Metro Line 1.',
        vi: '7 tòa tháp trung tâm sầm uất bao quanh Landmark 81 và TTTM Vincom flagship, gần ga Tân Cảng (Metro số 1) nhất với tốc độ lấp đầy khách thuê doanh nhân dài hạn hàng đầu TP.HCM.'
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
      pinLabel: { tw: '🏙️ Landmark 81', cn: '🏙️ Landmark 81', en: '🏙️ Landmark 81', vi: '🏙️ Landmark 81' },
      name: {
        tw: 'Landmark 81 – 越南第一高樓 461.2m 雲端豪宅',
        cn: 'Landmark 81 – 越南第一高楼 461.2m 云端豪宅',
        en: 'Landmark 81 – Vietnam’s Tallest Skyscraper Residences',
        vi: 'Landmark 81 – Dinh Thự Trên Mây Cao Nhất Việt Nam 461,2m'
      },
      developer: 'Vinhomes × Atkins',
      district: { tw: '平盛郡', cn: '平盛郡', en: 'Binh Thanh', vi: 'Q. Bình Thạnh' },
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
      defaultCalcRentVnd: 33500000,
      handover: { tw: '國家級地標成屋（營運成熟）', cn: '国家级地标现房（运营成熟）', en: 'Iconic Ready Landmark', vi: 'Đã bàn giao (Sẵn sàng ở)' },
      ownership: { tw: '複合式地標大樓（多為 50 年商用／服務住宅產權，外國人可持有）。', cn: '复合式地标大楼（多为 50 年商用／服务住宅产权，外国人可持有）。', en: 'Mixed-use landmark tower (typically 50-year commercial/serviced title).' },
      scale: { tw: '高 461.2m・81 層＋3 層地下室；6–40F 雲端豪宅、42–76F 萬豪五星酒店。', cn: '高 461.2m・81 层＋3 层地下室；6–40F 云端豪宅、42–76F 万豪五星酒店。', en: '461.2m, 81 floors: 6–40F Luxury Residences & Sky Villas, 42–76F Marriott Autograph Hotel.' },
      unitTypes: { tw: '1 房 ～ 4 房雲端豪宅・Sky Villa', cn: '1 房 ～ 4 房云端豪宅・Sky Villa', en: '1BR – 4BR & Sky Villas', vi: '1PN – 4PN & Sky Villas' },
      areaRangeText: '54㎡ ～ 186㎡+',
      pricePerSqmText: { tw: '約 16500 – 26000+ 萬越盾 / ㎡', cn: '约 16500 – 26000+ 万越盾 / ㎡', en: 'Approx. 165M – 260M+ VND / sqm' },
      totalPriceRangeText: { tw: '約 80 億 ～ 450+ 億越南盾', cn: '约 80 亿 ～ 450+ 亿越南盾', en: '8.0B – 45.0B+ VND' },
      tags: {
        tw: ['越南第一高樓461m', '萬豪五星酒店共生', '4F住戶專屬千坪會所', '頂級收藏地標'],
        cn: ['越南第一高楼461m', '万豪五星酒店共生', '4F住户专属千坪会所', '顶级收藏地标'],
        en: ['Tallest in VN', 'Marriott Hotel', '4F VIP Club', 'Trophy Asset'],
        vi: ['Cao nhất Việt Nam', 'Khách sạn Marriott', 'VIP Club tầng 4', 'Tài sản biểu tượng']
      },
      summary: {
        tw: '胡志明最具代表性的城市封面！461.2 公尺 81 層摩天奇蹟，6–40 樓限量雲端豪宅與萬豪五星酒店、Vincom 旗艦商場垂直共生。',
        cn: '胡志明最具代表性的城市封面！461.2 米 81 层摩天奇迹，6–40 楼限量云端豪宅与万豪五星酒店、Vincom 旗舰商场垂直共生。',
        en: 'Vietnam’s 461.2m architectural icon integrating 6–40F luxury sky residences with Marriott hotel & Vincom Center.',
        vi: 'Biểu tượng đường chân trời tiêu biểu nhất TP.HCM! Kỳ quan chọc trời 81 tầng cao 461,2m với các căn hộ giới hạn từ tầng 6–40 tích hợp cùng khách sạn 5 sao Marriott và TTTM Vincom flagship.'
      },
      images: [
        { src: './assets/projects/vcp-landmark-81/hero.jpg', caption: { tw: 'Landmark 81 461.2m 真實璀璨夜景航拍', cn: 'Landmark 81 461.2m 真实璀璨夜景航拍', en: 'Landmark 81 Real Night View' } }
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
      pinLabel: { tw: '🌈 VGP · Rainbow', cn: '🌈 VGP · Rainbow', en: '🌈 VGP · Rainbow', vi: '🌈 VGP · Rainbow' },
      name: {
        tw: 'Vinhomes Grand Park – The Rainbow（S1–S5）',
        cn: 'Vinhomes Grand Park – The Rainbow（S1–S5）',
        en: 'Vinhomes Grand Park – The Rainbow (S1–S5)',
        vi: 'Vinhomes Grand Park – Phân Khu The Rainbow (S1–S5)'
      },
      developer: 'Vinhomes (Vingroup)',
      district: { tw: '第九郡', cn: '第九郡', en: 'District 9', vi: 'Quận 9' },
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
      unitPriceVnd: 45000000,
      totalPriceMinVnd: 1400000000,
      totalPriceMaxVnd: 3400000000,
      areaMinSqm: 28,
      areaMaxSqm: 75,
      defaultCalcAreaSqm: 59,
      defaultCalcRentVnd: 9200000,
      handover: { tw: '成熟成屋（2020 年首發交屋・多具粉紅書）', cn: '成熟现房（2020 年首发交房・多具粉红书）', en: 'Mature Ready (Handed Over 2020)', vi: 'Đã bàn giao (Sẵn sàng ở)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.' },
      scale: { tw: '14 公頃・S1/S2/S3/S5 共 17 棟（25–35 層）、逾 10,300 戶。', cn: '14 公顷・S1/S2/S3/S5 共 17 栋（25–35 层）、逾 10,300 户。', en: '14 ha, 17 towers (25–35F) across S1, S2, S3 & S5.' },
      unitTypes: { tw: 'Studio・1PN+・2PN・3PN', cn: 'Studio・1PN+・2PN・3PN', en: 'Studio, 1BR+, 2BR, 3BR', vi: 'Studio, 1PN+, 2PN, 3PN' },
      areaRangeText: '28㎡ ～ 75㎡',
      pricePerSqmText: { tw: '約 4200 – 5200 萬越盾 / ㎡', cn: '约 4200 – 5200 万越盾 / ㎡', en: 'Approx. 42M–52M VND / sqm' },
      totalPriceRangeText: { tw: '約 14 億 ～ 34 億越南盾', cn: '约 14 亿 ～ 34 亿越南盾', en: '1.4B – 3.4B VND' },
      tags: {
        tw: ['VGP最親民入門', '2020首發最成熟', '近高科技園區', '多數具粉紅書'],
        cn: ['VGP最亲民入门', '2020首发最成熟', '近高科技园区', '多数具粉红书'],
        en: ['Most Affordable', 'Mature 2020', 'Near SHTP', 'Pink Book'],
        vi: ['Giá dễ tiếp cận nhất', 'Cộng đồng 2020', 'Gần Khu CNC', 'Có Sổ Hồng']
      },
      summary: {
        tw: 'Vinhomes Grand Park 最早完工入住的 17 棟成熟社區，一樓商舖最齊全、總價約 15 億越盾起，小資置產與收租入門首選。',
        cn: 'Vinhomes Grand Park 最早完工入住的 17 栋成熟社区，一楼商铺最齐全、总价约 15 亿越盾起，小资置产与收租入门首选。',
        en: 'First and most mature 17-tower cluster in Vinhomes Grand Park with vibrant ground retail and entry-level pricing.',
        vi: '17 tòa căn hộ hoàn thiện và bàn giao sớm nhất tại Vinhomes Grand Park với hệ thống shophouse khối đế sầm uất nhất, giá từ khoảng 1,5 tỷ VNĐ — lựa chọn hàng đầu cho người mua trẻ và nhà đầu tư cho thuê.'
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
      pinLabel: { tw: '⛩️ VGP · Origami', cn: '⛩️ VGP · Origami', en: '⛩️ VGP · Origami', vi: '⛩️ VGP · Origami' },
      name: {
        tw: 'Vinhomes Grand Park – The Origami（S6–S10）',
        cn: 'Vinhomes Grand Park – The Origami（S6–S10）',
        en: 'Vinhomes Grand Park – The Origami (S6–S10)',
        vi: 'Vinhomes Grand Park – Phân Khu The Origami (S6–S10)'
      },
      developer: 'Vinhomes × Mitsubishi',
      district: { tw: '第九郡', cn: '第九郡', en: 'District 9', vi: 'Quận 9' },
      locationText: {
        tw: '胡志明市・第 9 郡 VGP 雙日式庭園摺紙區（S6–S10 共 21 棟）',
        cn: '胡志明市・第 9 郡 VGP 双日式庭园折纸区（S6–S10 共 21 栋）',
        en: 'The Origami (S6–S10), Vinhomes Grand Park, District 9'
      },
      lat: 10.845052,
      lng: 106.837889,
      mapsUrl: 'https://maps.app.goo.gl/xFtH4oi4uQ84XYbq9',
      embedDetailUrl: './projects/vgp-the-origami.html?embed=1',
      detailPageUrl: './projects/vgp-the-origami.html',
      unitPriceVnd: 46000000,
      totalPriceMinVnd: 1600000000,
      totalPriceMaxVnd: 4900000000,
      areaMinSqm: 27,
      areaMaxSqm: 108,
      defaultCalcAreaSqm: 65,
      defaultCalcRentVnd: 9800000,
      handover: { tw: '成熟成屋（2021–2022 全面交屋）', cn: '成熟现房（2021–2022 全面交房）', en: 'Mature Ready (Handed Over 2021–2022)', vi: 'Đã bàn giao (Sẵn sàng ở)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.' },
      scale: { tw: '26 公頃・S6–S10 共 21 棟（21–35 層），配雙座日式錦鯉禪意庭園。', cn: '26 公顷・S6–S10 共 21 栋（21–35 层），配双座日式锦鲤禅意庭园。', en: '26 ha, 21 towers (S6–S10) with twin Japanese Zen Koi Gardens.' },
      unitTypes: { tw: 'Studio・1PN+・2PN・3PN（大戶達 108㎡）', cn: 'Studio・1PN+・2PN・3PN（大户达 108㎡）', en: 'Studio – 3BR (up to 108 sqm)', vi: 'Studio – 3PN (tới 108 m²)' },
      areaRangeText: '27㎡ ～ 108㎡',
      pricePerSqmText: { tw: '約 4200 – 5200 萬越盾 / ㎡', cn: '约 4200 – 5200 万越盾 / ㎡', en: 'Approx. 42M – 52M VND / sqm' },
      totalPriceRangeText: { tw: '約 16 億 ～ 49 億越南盾', cn: '约 16 亿 ～ 49 亿越南盾', en: '1.6B – 4.9B VND' },
      tags: {
        tw: ['日本三菱合資', '雙日式錦鯉庭園', '緊鄰三環線', '21棟成熟大區'],
        cn: ['日本三菱合资', '双日式锦鲤庭园', '紧邻三环线', '21栋成熟大区'],
        en: ['Mitsubishi JV', 'Japanese Gardens', 'Ring Road 3', '21 Towers'],
        vi: ['Liên doanh Mitsubishi', 'Bộ đôi Vườn Nhật', 'Gần Vành đai 3', '21 Tòa tháp']
      },
      summary: {
        tw: 'Vinhomes 與日本三菱合資打造的日式禪風 21 棟大社區，坐擁雙座羅漢松錦鯉庭園與紅木拱橋，兼具親民單價與極高顏值。',
        cn: 'Vinhomes 与日本三菱合资打造的日式禅风 21 栋大社区，坐拥双座罗汉松锦鲤庭园与红木拱桥，兼具亲民单价与极高颜值。',
        en: 'Japanese-inspired 21-tower district co-developed with Mitsubishi featuring twin Zen Koi Gardens.',
        vi: 'Đại phân khu 21 tòa phong cách Thiền Nhật Bản do Vinhomes hợp tác cùng Mitsubishi (Nhật Bản) phát triển, sở hữu bộ đôi vườn tùng La Hán – hồ cá Koi và cầu gỗ đỏ, kết hợp đơn giá dễ tiếp cận với cảnh quan ấn tượng.'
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
      pinLabel: { tw: '🦅 VGP · Solari', cn: '🦅 VGP · Solari', en: '🦅 VGP · Solari', vi: '🦅 VGP · Solari' },
      name: {
        tw: 'Vinhomes Grand Park – The Beverly Solari',
        cn: 'Vinhomes Grand Park – The Beverly Solari',
        en: 'Vinhomes Grand Park – The Beverly Solari',
        vi: 'Vinhomes Grand Park – The Beverly Solari'
      },
      developer: 'Vinhomes × Mitsubishi',
      district: { tw: '第九郡', cn: '第九郡', en: 'District 9', vi: 'Quận 9' },
      locationText: {
        tw: '胡志明市・第 9 郡 VGP 黃金老鷹廣場＆Rodeo 商業街旁（13 棟）',
        cn: '胡志明市・第 9 郡 VGP 黄金老鹰广场＆Rodeo 商业街旁（13 栋）',
        en: 'The Beverly Solari, Vinhomes Grand Park, District 9'
      },
      lat: 10.846306,
      lng: 106.842094,
      mapsUrl: 'https://maps.app.goo.gl/wpHcbUR1RSDa4hCT8',
      embedDetailUrl: './projects/vgp-beverly-solari.html?embed=1',
      detailPageUrl: './projects/vgp-beverly-solari.html',
      unitPriceVnd: 54000000,
      totalPriceMinVnd: 1950000000,
      totalPriceMaxVnd: 5900000000,
      areaMinSqm: 30,
      areaMaxSqm: 108,
      defaultCalcAreaSqm: 68,
      defaultCalcRentVnd: 10800000,
      handover: { tw: '已完工交屋（入住營運中）', cn: '已完工交房（入住运营中）', en: 'Ready to Move (Operating)', vi: 'Đã bàn giao (Sẵn sàng ở)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.' },
      scale: { tw: '8.78 公頃・Oasis／Tropical／Sunset 三大小區共 13 棟（25–39 層）。', cn: '8.78 公顷・Oasis／Tropical／Sunset 三大小区共 13 栋（25–39 层）。', en: '8.78 ha, 13 towers across The Oasis, Tropical & Sunset.' },
      unitTypes: { tw: 'Studio・1PN+・2PN・3PN', cn: 'Studio・1PN+・2PN・3PN', en: 'Studio – 3BR', vi: 'Studio – 3PN' },
      areaRangeText: '30㎡ ～ 108㎡',
      pricePerSqmText: { tw: '約 4800 – 6000 萬越盾 / ㎡', cn: '约 4800 – 6000 万越盾 / ㎡', en: 'Approx. 48M – 60M VND / sqm' },
      totalPriceRangeText: { tw: '約 19.5 億 ～ 59 億越南盾', cn: '约 19.5 亿 ～ 59 亿越南盾', en: '1.95B – 5.9B VND' },
      tags: {
        tw: ['黃金老鷹廣場', '500m Rodeo大道', '近Vincom商場', '美式熱帶泳池'],
        cn: ['黄金老鹰广场', '500m Rodeo大道', '近Vincom商场', '美式热带泳池'],
        en: ['Golden Eagle Sq', 'Rodeo Ave', 'Near Vincom Mall', 'California Style'],
        vi: ['Quảng trường Đại bàng', 'Đại lộ Rodeo', 'Cạnh Vincom Mega Mall', 'Phong cách Mỹ']
      },
      summary: {
        tw: '美式加州陽光風格 13 棟精品成屋，緊鄰黃金老鷹廣場、Rodeo 精品商業大道、VinBus 總站與南越最大 Vincom Mega Mall。',
        cn: '美式加州阳光风格 13 栋精品现房，紧邻黄金老鹰广场、Rodeo 精品商业大道、VinBus 总站与南越最大 Vincom Mega Mall。',
        en: 'California-inspired 13-tower cluster right next to Golden Eagle Square, Rodeo Avenue & Vincom Mega Mall.',
        vi: '13 tòa căn hộ phong cách nắng California đã hoàn thiện, kế cận Quảng trường Golden Eagle, đại lộ thương mại Rodeo, trạm trung tâm VinBus và Vincom Mega Mall lớn nhất miền Nam.'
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
      pinLabel: { tw: '🏖️ VGP · Beverly', cn: '🏖️ VGP · Beverly', en: '🏖️ VGP · Beverly', vi: '🏖️ VGP · Beverly' },
      name: {
        tw: 'Vinhomes Grand Park – The Beverly（公園首排）',
        cn: 'Vinhomes Grand Park – The Beverly（公园首排）',
        en: 'Vinhomes Grand Park – The Beverly',
        vi: 'Vinhomes Grand Park – The Beverly (Mặt Tiền Công Viên)'
      },
      developer: 'Vinhomes (Vingroup)',
      district: { tw: '第九郡', cn: '第九郡', en: 'District 9', vi: 'Quận 9' },
      locationText: {
        tw: '胡志明市・第 9 郡 VGP 36 公頃大公園與同奈河第一排（BE1–BE10）',
        cn: '胡志明市・第 9 郡 VGP 36 公顷大公园与同奈河第一排（BE1–BE10）',
        en: 'The Beverly (BE1–BE10), Fronting 36ha Grand Park, D9'
      },
      lat: 10.844597,
      lng: 106.845882,
      mapsUrl: 'https://maps.app.goo.gl/oJSZBzLyj5Xt2KTK8',
      embedDetailUrl: './projects/vgp-the-beverly.html?embed=1',
      detailPageUrl: './projects/vgp-the-beverly.html',
      unitPriceVnd: 65000000,
      totalPriceMinVnd: 2400000000,
      totalPriceMaxVnd: 7800000000,
      areaMinSqm: 32,
      areaMaxSqm: 101,
      defaultCalcAreaSqm: 78,
      defaultCalcRentVnd: 13500000,
      handover: { tw: '已完工交屋（公園第一排成屋）', cn: '已完工交房（公园第一排现房）', en: 'Ready to Move (Park Front Row)', vi: 'Đã bàn giao (Sẵn sàng ở)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.' },
      scale: { tw: '8 公頃・10 棟 32–34 層弧形觀景高塔，獨家 650㎡ 海水沙灘泳池。', cn: '8 公顷・10 栋 32–34 层弧形观景高塔，独家 650㎡ 海水沙滩泳池。', en: '8 ha, 10 towers (32–34F) with exclusive 650 sqm Marina saltwater beach pool.' },
      unitTypes: { tw: 'Studio・1PN+・2PN・3PN', cn: 'Studio・1PN+・2PN・3PN', en: 'Studio – 3BR', vi: 'Studio – 3PN' },
      areaRangeText: '32㎡ ～ 101㎡',
      pricePerSqmText: { tw: '約 5800 – 7500 萬越盾 / ㎡', cn: '约 5800 – 7500 万越盾 / ㎡', en: 'Approx. 58M – 75M VND / sqm' },
      totalPriceRangeText: { tw: '約 24 億 ～ 78 億越南盾', cn: '约 24 亿 ～ 78 亿越南盾', en: '2.4B – 7.8B VND' },
      tags: {
        tw: ['36公頃公園正首排', '獨家海水沙灘泳池', '直望同奈河景', '近Vincom商場'],
        cn: ['36公顷公园正首排', '独家海水沙滩泳池', '直望同奈河景', '近Vincom商场'],
        en: ['36ha Park Front', 'Saltwater Beach Pool', 'River View', 'Ready'],
        vi: ['Mặt tiền CV 36 ha', 'Hồ bơi nước mặn', 'View sông Đồng Nai', 'Đã bàn giao']
      },
      summary: {
        tw: '雄踞 36 公頃中央光雕大公園與同奈河第一排的 10 棟高階度假成屋，獨家配備 650㎡ 天然海水沙灘泳池與五星飯店式大廳。',
        cn: '雄踞 36 公顷中央光雕大公园与同奈河第一排的 10 栋高阶度假现房，独家配备 650㎡ 天然海水沙滩泳池与五星饭店式大厅。',
        en: 'Front-row luxury resort cluster facing the 36-ha Grand Park with an exclusive saltwater sand-beach pool.',
        vi: '10 tòa căn hộ nghỉ dưỡng cao cấp đã hoàn thiện tại vị trí hàng đầu công viên ánh sáng 36 ha và sông Đồng Nai, sở hữu độc quyền hồ bơi nước mặn cát trắng tự nhiên 650 m² cùng sảnh đón chuẩn khách sạn 5 sao.'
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
      pinLabel: { tw: '✨ Glory Heights', cn: '✨ Glory Heights', en: '✨ Glory Heights', vi: '✨ Glory Heights' },
      name: {
        tw: 'Vinhomes Grand Park – Glory Heights（商場正對面）',
        cn: 'Vinhomes Grand Park – Glory Heights（商场正对面）',
        en: 'Vinhomes Grand Park – Glory Heights',
        vi: 'Vinhomes Grand Park – Glory Heights (Đối Diện Trực Tiếp Vincom Mall)'
      },
      developer: 'Vinhomes × Mitsubishi',
      district: { tw: '第九郡', cn: '第九郡', en: 'District 9', vi: 'Quận 9' },
      locationText: {
        tw: '胡志明市・第 9 郡 VGP Rodeo 購物大道・Vincom Mega Mall 正對面',
        cn: '胡志明市・第 9 郡 VGP Rodeo 购物大道・Vincom Mega Mall 正对面',
        en: 'Rodeo Ave, Directly Opposite Vincom Mega Mall Grand Park, D9'
      },
      lat: 10.844290,
      lng: 106.841586,
      mapsUrl: 'https://maps.app.goo.gl/4hzUT9LcPFKxwZQq8',
      embedDetailUrl: './projects/vgp-glory-heights.html?embed=1',
      detailPageUrl: './projects/vgp-glory-heights.html',
      unitPriceVnd: 60000000,
      totalPriceMinVnd: 1800000000,
      totalPriceMaxVnd: 6200000000,
      areaMinSqm: 30,
      areaMaxSqm: 81.2,
      defaultCalcAreaSqm: 67,
      defaultCalcRentVnd: 12500000,
      handover: { tw: '全新完工交屋成屋', cn: '全新完工交房现房', en: 'Newly Handed Over (Ready)', vi: 'Đã bàn giao (Sẵn sàng ở)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.' },
      scale: { tw: '3.1 公頃・GH1/2/3/5/6 共 5 棟（24–39 層），全棟 LED 立面＋桑拿 Jacuzzi。', cn: '3.1 公顷・GH1/2/3/5/6 共 5 栋（24–39 层），全栋 LED 立面＋桑拿 Jacuzzi。', en: '3.1 ha, 5 LED-lit towers (24–39F) with Malibu pool, Jacuzzi & sauna.' },
      unitTypes: { tw: 'Studio・1PN+・2PN・2PN+・3PN', cn: 'Studio・1PN+・2PN・2PN+・3PN', en: 'Studio – 3BR', vi: 'Studio – 3PN' },
      areaRangeText: '30㎡ ～ 81.2㎡',
      pricePerSqmText: { tw: '約 5400 – 6800 萬越盾 / ㎡', cn: '约 5400 – 6800 万越盾 / ㎡', en: 'Approx. 54M–68M VND / sqm' },
      totalPriceRangeText: { tw: '約 18 億 ～ 62 億越南盾', cn: '约 18 亿 ～ 62 亿越南盾', en: '1.8B – 6.2B VND' },
      tags: {
        tw: ['Vincom商場正對面', '全棟LED星光地標', 'Jacuzzi桑拿KTV', '無框玻璃陽台'],
        cn: ['Vincom商场正对面', '全栋LED星光地标', 'Jacuzzi桑拿KTV', '无框玻璃阳台'],
        en: ['Opposite Vincom Mall', 'LED Facade', 'Jacuzzi & Sauna', 'Ready'],
        vi: ['Đối diện Vincom Mall', 'Mặt dựng LED', 'Jacuzzi & Sauna', 'Đã bàn giao']
      },
      summary: {
        tw: '「第九郡小 Landmark 81」全新完工！過馬路即達南越最大 Vincom 商場，全棟星光 LED、德國 Duravit 衛浴與室內三溫暖會館。',
        cn: '“第九郡小 Landmark 81”全新完工！过马路即达南越最大 Vincom 商场，全栋星光 LED、德国 Duravit 卫浴与室内桑拿会馆。',
        en: '5 LED-illuminated towers directly facing Vincom Mega Mall with panoramic glass balconies, Jacuzzi & sauna.',
        vi: '"Tiểu Landmark 81 của Quận 9" vừa hoàn thiện! Chỉ qua đường là tới Vincom Mall lớn nhất miền Nam, nổi bật với hệ thống đèn LED toàn tòa nhà, thiết bị vệ sinh Duravit (Đức) và phòng xông hơi nội khu.'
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
      pinLabel: { tw: '🔐 Masteri CP', cn: '🔐 Masteri CP', en: '🔐 Masteri CP', vi: '🔐 Masteri CP' },
      name: {
        tw: 'Masteri Centre Point – VGP 核心封閉精品社區',
        cn: 'Masteri Centre Point – VGP 核心封闭精品社区',
        en: 'Masteri Centre Point – Private Compound in VGP',
        vi: 'Masteri Centre Point – Khu Compound Khép Kín Tại Tâm Điểm VGP'
      },
      developer: 'Masterise Homes®',
      district: { tw: '第九郡', cn: '第九郡', en: 'District 9', vi: 'Quận 9' },
      locationText: {
        tw: '胡志明市・第 9 郡 VGP 正中央（Masterise 5 棟封閉式 Compound）',
        cn: '胡志明市・第 9 郡 VGP 正中央（Masterise 5 栋封闭式 Compound）',
        en: 'Central Core of Vinhomes Grand Park, District 9'
      },
      lat: 10.841826,
      lng: 106.840498,
      mapsUrl: 'https://maps.app.goo.gl/GYMbotWweaq7GpJy7',
      embedDetailUrl: './projects/vgp-masteri-centre-point.html?embed=1',
      detailPageUrl: './projects/vgp-masteri-centre-point.html',
      unitPriceVnd: 66000000,
      totalPriceMinVnd: 3200000000,
      totalPriceMaxVnd: 7600000000,
      areaMinSqm: 50.7,
      areaMaxSqm: 100.5,
      defaultCalcAreaSqm: 72,
      defaultCalcRentVnd: 13000000,
      handover: { tw: '成熟成屋（2023 Q4 已交屋）', cn: '成熟现房（2023 Q4 已交房）', en: 'Ready to Move (Handed Over Q4 2023)', vi: 'Đã bàn giao (Sẵn sàng ở)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.' },
      scale: { tw: '3.7 公頃・5 棟（32–39 層）封閉式社區，約 2,654 戶歐規全精裝。', cn: '3.7 公顷・5 栋（32–39 层）封闭式社区，约 2,654 户欧规全精装。', en: '3.7 ha, 5 private-compound towers (32–39F), European fitted handover.' },
      unitTypes: { tw: '1PN+・2PN・3PN・Duplex', cn: '1PN+・2PN・3PN・Duplex', en: '1BR+ – 3BR & Duplex', vi: '1PN+ – 3PN & Duplex' },
      areaRangeText: '50.7㎡ ～ 100.5㎡',
      pricePerSqmText: { tw: '約 6000 – 7800 萬越盾 / ㎡', cn: '约 6000 – 7800 万越盾 / ㎡', en: 'Approx. 60M – 78M VND / sqm' },
      totalPriceRangeText: { tw: '約 32 億 ～ 76 億越南盾', cn: '约 32 亿 ～ 76 亿越南盾', en: '3.2B – 7.6B VND' },
      tags: {
        tw: ['唯一封閉式社區', 'Masterise歐規精裝', '五星大廳與泳池', '已交屋實景'],
        cn: ['唯一封闭式社区', 'Masterise欧规精装', '五星大厅与泳池', '已交房实景'],
        en: ['Private Compound', 'European Handover', '5-Star Lobby', 'Ready'],
        vi: ['Compound khép kín', 'Nội thất châu Âu', 'Sảnh lễ tân 5 sao', 'Đã bàn giao']
      },
      summary: {
        tw: 'Masterise Homes 於 VGP 正核心打造的 5 棟封閉式精品社區，原裝德國 Häfele 廚房＋美國 Kohler 衛浴，2023 年底完工實景極佳。',
        cn: 'Masterise Homes 于 VGP 正核心打造的 5 栋封闭式精品社区，原装德国 Häfele 厨房＋美国 Kohler 卫浴，2023 年底完工实景极佳。',
        en: 'Private gated 5-tower compound by Masterise Homes with Häfele & Kohler finishes and exclusive resident facilities.',
        vi: 'Khu compound khép kín gồm 5 tòa tháp do Masterise Homes phát triển ngay trung tâm VGP, bàn giao bếp Häfele (Đức) và thiết bị vệ sinh Kohler (Mỹ) nhập khẩu nguyên chiếc, hoàn thiện cuối 2023 với chất lượng thực tế vượt trội.'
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
      pinLabel: { tw: '🌿 LUMIÈRE Blvd', cn: '🌿 LUMIÈRE Blvd', en: '🌿 LUMIÈRE Blvd', vi: '🌿 LUMIÈRE Blvd' },
      name: {
        tw: 'LUMIÈRE Boulevard – 3D 立體森林精品成屋',
        cn: 'LUMIÈRE Boulevard – 3D 立体森林精品现房',
        en: 'LUMIÈRE Boulevard – 3D Vertical Green Compound',
        vi: 'LUMIÈRE Boulevard – Khu Căn Hộ Rừng Xanh 3D Đã Bàn Giao'
      },
      developer: 'Masterise Homes®',
      district: { tw: '第九郡', cn: '第九郡', en: 'District 9', vi: 'Quận 9' },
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
      defaultCalcRentVnd: 14500000,
      handover: { tw: '已完工交屋・封閉式綠建築', cn: '已完工交房・封闭式绿建筑', en: 'Ready to Move (Completed)', vi: 'Đã bàn giao (Sẵn sàng ở)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.' },
      scale: { tw: '3.36 公頃・5 棟 22–30 層生態建築，24 座空中花園＋65m 太空船泳池。', cn: '3.36 公顷・5 栋 22–30 层生态建筑，24 座空中花园＋65m 太空船泳池。', en: '3.36 ha, 5 towers (22–30F) with 24 hanging gardens & 65m spaceship pool.' },
      unitTypes: { tw: '1PN+・2PN・3PN・花園 Duplex', cn: '1PN+・2PN・3PN・花园 Duplex', en: '1BR+ – 3BR & Garden Duplex', vi: '1PN+ – 3PN & Garden Duplex' },
      areaRangeText: '50㎡ ～ 100㎡',
      pricePerSqmText: { tw: '約 6500 – 8800 萬越盾 / ㎡', cn: '约 6500 – 8800 万越盾 / ㎡', en: 'Approx. 65M – 88M VND / sqm' },
      totalPriceRangeText: { tw: '約 34.5 億 ～ 82 億越南盾', cn: '约 34.5 亿 ～ 82 亿越南盾', en: '3.45B – 8.2B VND' },
      tags: {
        tw: ['胡志明最大3D綠建築', '65m太空船泳池', '戶外星空電影院', 'Masterise精裝'],
        cn: ['胡志明最大3D绿建筑', '65m太空船泳池', '户外星空电影院', 'Masterise精装'],
        en: ['3D Vertical Forest', '65m Pool', 'Outdoor Cinema', 'Ready'],
        vi: ['Rừng xanh 3D', 'Hồ bơi phi thuyền 65m', 'Rạp phim ngoài trời', 'Đã bàn giao']
      },
      summary: {
        tw: 'Masterise Homes 打造胡志明規模最大 3D 立體垂直綠化社區，24 座空中花園＋65 公尺泳池＋戶外星空影院，已完工交屋。',
        cn: 'Masterise Homes 打造胡志明规模最大 3D 立体垂直绿化社区，24 座空中花园＋65 米泳池＋户外星空影院，已完工交房。',
        en: 'Ho Chi Minh City’s largest 3D vertical green community with 24 hanging gardens, 65m pool & outdoor cinema.',
        vi: 'Khu đô thị kiến trúc xanh 3D lớn nhất TP.HCM do Masterise Homes phát triển, sở hữu 24 khu vườn trên không, hồ bơi 65m và rạp chiếu phim ngoài trời dưới ánh sao, đã hoàn thiện bàn giao.'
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
      pinLabel: { tw: '👑 The Opus One', cn: '👑 The Opus One', en: '👑 The Opus One', vi: '👑 The Opus One' },
      name: {
        tw: 'The Opus One – VGP TOP 1 頂級旗艦（日越合資）',
        cn: 'The Opus One – VGP TOP 1 顶级旗舰（日越合资）',
        en: 'The Opus One – VGP TOP 1 Flagship (Vinhomes × SAMTY)',
        vi: 'The Opus One – Phân Khu TOP 1 Đẳng Cấp Nhất VGP (Liên Doanh Nhật – Việt)'
      },
      developer: 'Vinhomes × SAMTY (日本)',
      district: { tw: '第九郡', cn: '第九郡', en: 'District 9', vi: 'Quận 9' },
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
      defaultCalcRentVnd: 16200000,
      handover: { tw: '已封頂・2026 年陸續交屋', cn: '已封顶・2026 年陆续交房', en: 'Topped Out · Handover from 2026', vi: 'Dự kiến 2026 – 2027' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.' },
      scale: { tw: '2.3 公頃・限量 4 棟（OS1/2/3/5・32–34 層）共 1,952 戶，三層無邊際泳池。', cn: '2.3 公顷・限量 4 栋（OS1/2/3/5・32–34 层）共 1,952 户，三层无边际泳池。', en: '2.3 ha, 4 luxury towers (1,952 units) with 3-tier infinity waterfall pool.' },
      unitTypes: { tw: 'Studio・1PN+・2PN・3PN', cn: 'Studio・1PN+・2PN・3PN', en: 'Studio – 3BR', vi: 'Studio – 3PN' },
      areaRangeText: '32㎡ ～ 110㎡',
      pricePerSqmText: { tw: '約 7000 – 9900 萬越盾 / ㎡', cn: '约 7000 – 9900 万越盾 / ㎡', en: 'Approx. 70M – 99M VND / sqm' },
      totalPriceRangeText: { tw: '約 26 億 ～ 99.6 億越南盾', cn: '约 26 亿 ～ 99.6 亿越南盾', en: '2.6B – 9.96B VND' },
      tags: {
        tw: ['VGP最頂級收官作', '日本SAMTY合資', '三層無邊際泳池', '2026交屋'],
        cn: ['VGP最顶级收官作', '日本SAMTY合资', '三层无边际泳池', '2026交房'],
        en: ['TOP 1 VGP', 'SAMTY Japan JV', '3-Tier Pool', '2026 Handover'],
        vi: ['TOP 1 Grand Park', 'Liên doanh SAMTY Nhật', 'Hồ bơi 3 tầng', 'Bàn giao 2026']
      },
      summary: {
        tw: 'Vinhomes 與日本 SAMTY 聯手打造的 VGP 壓軸 TOP 1 頂級分區，限量 4 棟坐擁 Vincom 商場與 36 公頃公園雙核心，2026 年交屋。',
        cn: 'Vinhomes 与日本 SAMTY 联手打造的 VGP 压轴 TOP 1 顶级分区，限量 4 栋坐拥 Vincom 商场与 36 公顷公园双核心，2026 年交房。',
        en: 'Ultra-luxury 4-tower finale of Vinhomes Grand Park co-developed with Japan’s SAMTY, handing over from 2026.',
        vi: 'Phân khu đỉnh cao TOP 1 cuối cùng tại VGP do Vinhomes hợp tác cùng SAMTY (Nhật Bản) phát triển: giới hạn 4 tòa tháp ôm trọn cả Vincom Mall lẫn công viên 36 ha, dự kiến bàn giao năm 2026.'
      },
      images: [
        { src: './assets/projects/vgp-the-opus-one/hero.jpg', caption: { tw: 'The Opus One 四塔流金立面', cn: 'The Opus One 四塔流金立面', en: 'The Opus One 4 Luxury Towers' } }
      ],
      disclaimer: { tw: '實際價格、付款方案與外國人配額依 Vinhomes × SAMTY 官方最新公告為準。', cn: '实际价格、付款方案与外国人配额依 Vinhomes × SAMTY 官方最新公告为准。', en: 'Pricing & payment terms subject to official Vinhomes × SAMTY release.' }
    },
    // === BATCH-37-START ===
    {
      id: 'empire-tilia',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🏛️ Empire · Tilia', cn: '🏛️ Empire · Tilia', en: '🏛️ Empire · Tilia', vi: '🏛️ Empire · Tilia' },
      name: {
        tw: 'Empire City – Tilia Residences（帝國城二期河景成屋）',
        cn: 'Empire City – Tilia Residences（帝国城二期河景现房）',
        en: 'Empire City – Tilia Residences',
        vi: 'Empire City – Tilia Residences'
      },
      developer: 'Keppel Land × Tiến Phước × Gaw Capital',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・守添帝國城 MU7・已交屋核發粉紅書',
        cn: '胡志明市・第二郡・守添帝国城 MU7・已交房核发粉红书',
        en: 'Tilia Residences - Empire City Thu Thiem, District 2, HCMC',
        vi: 'Tilia Residences - Empire City Thu Thiem, District 2, HCMC'
      },
      lat: 10.76926,
      lng: 106.712537,
      mapsUrl: 'https://maps.app.goo.gl/xYifdMwNwQaTboLN7',
      embedDetailUrl: './projects/empire-tilia.html?embed=1',
      detailPageUrl: './projects/empire-tilia.html',
      unitPriceVnd: 210000000,
      totalPriceMinVnd: 12500000000,
      totalPriceMaxVnd: 48000000000,
      areaMinSqm: 62,
      areaMaxSqm: 155,
      defaultCalcAreaSqm: 98,
      defaultCalcRentVnd: 43000000,
      handover: { tw: '成熟成屋（已交屋並核發粉紅書）', cn: '成熟现房（已交房并核发粉红书）', en: 'Ready (Pink Book Issued)', vi: 'Đã bàn giao (Có Sổ Hồng)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '2 棟 30 層・472 戶・已核發粉紅書', cn: '2 栋 30 层・472 户・已核发粉红书', en: 'Empire City – Tilia Residences — Keppel Land × Tiến Phước × Gaw Capital' },
      unitTypes: { tw: '1 房 ～ 3 房／複式 Duplex', cn: '1 房 ～ 3 房／复式 Duplex', en: '62㎡ ～ 155㎡', vi: '1PN – 3PN / Duplex Duplex' },
      areaRangeText: '62㎡ ～ 155㎡',
      pricePerSqmText: { tw: '約 18500 – 25000 萬越盾 / ㎡', cn: '约 18500 – 25000 万越盾 / ㎡', en: 'Approx. 210M VND / sqm', vi: '~210 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 125 億 ～ 480 億越南盾', cn: '约 125 亿 ～ 480 亿越南盾', en: '12.5B – 48B VND', vi: '~12.5 – 48 Tỷ VNĐ' },
      tags: {
        tw: ['守添核心帝國城', '已核發粉紅書', '吉寶新加坡監製', '直望第一郡天際線'],
        cn: ['守添核心帝国城', '已核发粉红书', '吉寶新加坡監製', '直望第一郡天际线'],
        en: ['Ready · Pink Book', 'Keppel Land', 'District 2'],
        vi: ['Đã bàn giao · Sổ Hồng', 'Keppel Land', 'Quận 2']
      },
      summary: {
        tw: '守添新金融中心最具代表性的新加坡吉寶（Keppel Land）合資鉅作 Empire City 二期 Tilia。規劃 T1C（30F）與 T2C（30F）雙塔共 472 戶，鄰近西貢河與守添隧道，已完工交屋並核發粉紅書。',
        cn: '守添新金融中心最具代表性的新加坡吉寶（Keppel Land）合资鉅作 Empire City 二期 Tilia。规划 T1C（30F）与 T2C（30F）双塔共 472 户，邻近西贡河与守添隧道，已完工交房並核发粉红书。',
        en: 'Empire City – Tilia Residences by Keppel Land × Tiến Phước × Gaw Capital in District 2, HCMC.',
        vi: 'Empire City – Tilia Residences — Chủ đầu tư Keppel Land × Tiến Phước × Gaw Capital tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/empire-tilia/hero.jpg', caption: { tw: 'Empire City – Tilia Residences', cn: 'Empire City – Tilia Residences', en: 'Empire City – Tilia Residences' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'empire-linden',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: false,
      isFlagship: true,
      pinLabel: { tw: '🏢 Empire · Linden', cn: '🏢 Empire · Linden', en: '🏢 Empire · Linden', vi: '🏢 Empire · Linden' },
      name: {
        tw: 'Empire City – Linden Residences（帝國城一期經典成屋）',
        cn: 'Empire City – Linden Residences（帝国城一期经典现房）',
        en: 'Empire City – Linden Residences',
        vi: 'Empire City – Linden Residences'
      },
      developer: 'Keppel Land × Tiến Phước × Gaw Capital',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・守添帝國城 MU4・首發經典成屋',
        cn: '胡志明市・第二郡・守添帝国城 MU4・首发经典现房',
        en: 'Linden Residences - Empire City Thu Thiem, District 2, HCMC',
        vi: 'Linden Residences - Empire City Thu Thiem, District 2, HCMC'
      },
      lat: 10.769514,
      lng: 106.713388,
      mapsUrl: 'https://maps.app.goo.gl/7vcv4mCwTUyybNANA',
      embedDetailUrl: './projects/empire-linden.html?embed=1',
      detailPageUrl: './projects/empire-linden.html',
      unitPriceVnd: 190000000,
      totalPriceMinVnd: 11000000000,
      totalPriceMaxVnd: 36000000000,
      areaMinSqm: 63,
      areaMaxSqm: 152,
      defaultCalcAreaSqm: 93,
      defaultCalcRentVnd: 39000000,
      handover: { tw: '成熟成屋（2020 交屋・已核發粉紅書）', cn: '成熟现房（2020 交房・已核发粉红书）', en: 'Ready (Pink Book Issued)', vi: 'Đã bàn giao (Có Sổ Hồng)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '4 棟（34F / 7F）・510 戶・粉紅書', cn: '4 栋（34F / 7F）・510 户・粉红书', en: 'Empire City – Linden Residences — Keppel Land × Tiến Phước × Gaw Capital' },
      unitTypes: { tw: '1 房 ～ 3 房／頂樓 Penthouse', cn: '1 房 ～ 3 房／顶楼 Penthouse', en: '63㎡ ～ 152㎡', vi: '1PN – 3PN / Penthouse Penthouse' },
      areaRangeText: '63㎡ ～ 152㎡',
      pricePerSqmText: { tw: '約 17000 – 22000 萬越盾 / ㎡', cn: '约 17000 – 22000 万越盾 / ㎡', en: 'Approx. 190M VND / sqm', vi: '~190 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 110 億 ～ 360 億越南盾', cn: '约 110 亿 ～ 360 亿越南盾', en: '11B – 36B VND', vi: '~11 – 36 Tỷ VNĐ' },
      tags: {
        tw: ['帝國城最高性價比', '2020成熟成屋', '已發粉紅書', '50米度假泳池'],
        cn: ['帝国城最高性价比', '2020成熟现房', '已发粉红书', '50米度假泳池'],
        en: ['Ready · Pink Book', 'Keppel Land', 'District 2'],
        vi: ['Đã bàn giao · Sổ Hồng', 'Keppel Land', 'Quận 2']
      },
      summary: {
        tw: '守添 Empire City 最先完工交屋（2020 年）的經典首發分區 Linden Residences。由 2 棟 34 層高塔與 2 棟 7 層低座組成共 510 戶，已全面核發粉紅書，為入主帝國城性價比最高的成屋門票。',
        cn: '守添 Empire City 最先完工交房（2020 年）的经典首发分区 Linden Residences。由 2 栋 34 层高塔与 2 栋 7 层低座組成共 510 户，已全面核发粉红书，为入主帝国城性价比最高的现房门票。',
        en: 'Empire City – Linden Residences by Keppel Land × Tiến Phước × Gaw Capital in District 2, HCMC.',
        vi: 'Empire City – Linden Residences — Chủ đầu tư Keppel Land × Tiến Phước × Gaw Capital tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/empire-linden/hero.jpg', caption: { tw: 'Empire City – Linden Residences', cn: 'Empire City – Linden Residences', en: 'Empire City – Linden Residences' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'empire-cove',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '👑 Empire · Cove', cn: '👑 Empire · Cove', en: '👑 Empire · Cove', vi: '👑 Empire · Cove' },
      name: {
        tw: 'Empire City – Cove Residences（西貢河首排超限量 136 戶）',
        cn: 'Empire City – Cove Residences（西贡河首排超限量 136 户）',
        en: 'Empire City – Cove Residences',
        vi: 'Empire City – Cove Residences'
      },
      developer: 'Keppel Land × Tiến Phước × Gaw Capital',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・守添帝國城 MU11・西貢河正第一排限量 136 戶',
        cn: '胡志明市・第二郡・守添帝国城 MU11・西贡河正第一排限量 136 户',
        en: 'Cove Residences - Empire City Thu Thiem, District 2, HCMC',
        vi: 'Cove Residences - Empire City Thu Thiem, District 2, HCMC'
      },
      lat: 10.767233,
      lng: 106.712746,
      mapsUrl: 'https://maps.app.goo.gl/GMSsbgayZjEvaffN6',
      embedDetailUrl: './projects/empire-cove.html?embed=1',
      detailPageUrl: './projects/empire-cove.html',
      unitPriceVnd: 290000000,
      totalPriceMinVnd: 25000000000,
      totalPriceMaxVnd: 75000000000,
      areaMinSqm: 83,
      areaMaxSqm: 228,
      defaultCalcAreaSqm: 155,
      defaultCalcRentVnd: 97000000,
      handover: { tw: '頂級成屋（已交屋並核發粉紅書）', cn: '顶级现房（已交房并核发粉红书）', en: 'Ultra-Luxury Ready (Pink Book)', vi: 'Đã bàn giao (Có Sổ Hồng)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '2 棟 16 層・僅 136 戶・私人電梯', cn: '2 栋 16 层・仅 136 户・私人电梯', en: 'Empire City – Cove Residences — Keppel Land × Tiến Phước × Gaw Capital' },
      unitTypes: { tw: '2 房 ～ 4 房／Duplex／Penthouse', cn: '2 房 ～ 4 房／Duplex／Penthouse', en: '83㎡ ～ 228㎡+', vi: '2PN – 4PN / Duplex / Penthouse' },
      areaRangeText: '83㎡ ～ 228㎡+',
      pricePerSqmText: { tw: '約 27000 – 31000 萬越盾 / ㎡', cn: '约 27000 – 31000 万越盾 / ㎡', en: 'Approx. 290M VND / sqm', vi: '~290 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 250 億 ～ 750 億越南盾', cn: '约 250 亿 ～ 750 亿越南盾', en: '25B – 75B VND', vi: '~25 – 75 Tỷ VNĐ' },
      tags: {
        tw: ['西貢河正第一排', '限量僅136戶', '私人電梯大戶', '收藏級傳世豪宅'],
        cn: ['西贡河正第一排', '限量仅136户', '私人电梯大户', '收藏级傳世豪宅'],
        en: ['Ready · Pink Book', 'Keppel Land', 'District 2'],
        vi: ['Đã bàn giao · Sổ Hồng', 'Keppel Land', 'Quận 2']
      },
      summary: {
        tw: '守添 Empire City 最靠近西貢河的正第一排傳世豪宅！僅 2 棟 16 層低密建築、全區限量 136 戶（多數配置私人電梯直達玄關），正對第一郡 Bitexco 與無邊河景，已交屋並核發粉紅書。',
        cn: '守添 Empire City 最靠近西贡河的正第一排傳世豪宅！仅 2 栋 16 层低密建築、全区限量 136 户（多数配置私人电梯直达玄关），正对第一郡 Bitexco 与无边河景，已交房並核发粉红书。',
        en: 'Empire City – Cove Residences by Keppel Land × Tiến Phước × Gaw Capital in District 2, HCMC.',
        vi: 'Empire City – Cove Residences — Chủ đầu tư Keppel Land × Tiến Phước × Gaw Capital tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/empire-cove/hero.jpg', caption: { tw: 'Empire City – Cove Residences 河岸首排', cn: 'Empire City – Cove Residences 河岸首排', en: 'Empire City – Cove Residences' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'lotte-eco-smart-city',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'presale',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '💎 Lotte Eco Smart', cn: '💎 Lotte Eco Smart', en: '💎 Lotte Eco Smart', vi: '💎 Lotte Eco Smart' },
      name: {
        tw: 'Lotte Eco Smart City Thủ Thiêm（韓國樂天守添 2A 超級智慧城）',
        cn: 'Lotte Eco Smart City Thủ Thiêm（韩国乐天守添 2A 超级智慧城）',
        en: 'Lotte Eco Smart City Thu Thiem',
        vi: 'Lotte Eco Smart City Thu Thiem'
      },
      developer: 'Lotte Group（韓國樂天集團）',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・守添功能區 2A 正核心・樂天 9 億美元智慧綜合體',
        cn: '胡志明市・第二郡・守添功能区 2A 正核心・乐天 9 亿美元智慧綜合体',
        en: 'Lotte Eco Smart City Thu Thiem, District 2, HCMC',
        vi: 'Lotte Eco Smart City Thu Thiem, District 2, HCMC'
      },
      lat: 10.772301,
      lng: 106.715521,
      mapsUrl: 'https://maps.app.goo.gl/T5MgWB2N5J2xPjpT8',
      embedDetailUrl: './projects/lotte-eco-smart-city.html?embed=1',
      detailPageUrl: './projects/lotte-eco-smart-city.html',
      unitPriceVnd: 280000000,
      totalPriceMinVnd: 15000000000,
      totalPriceMaxVnd: 52000000000,
      areaMinSqm: 60,
      areaMaxSqm: 180,
      defaultCalcAreaSqm: 95,
      defaultCalcRentVnd: 56000000,
      handover: { tw: '籌備與推進中（依樂天集團正式開盤公告）', cn: '筹备与推进中（依乐天集团正式开盘公告）', en: 'Upcoming Flagship Launch (Lotte Group)', vi: 'Đang mở bán' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '7.45 公頃・11 棟（最高 50 層）', cn: '7.45 公頃・11 栋（最高 50 层）', en: 'Lotte Eco Smart City Thu Thiem — Lotte Group' },
      unitTypes: { tw: '1 房 ～ 4 房豪宅・商辦・樂天百貨', cn: '1 房 ～ 4 房豪宅・商办・乐天百貨', en: '預計 60㎡ ～ 180㎡+', vi: '1PN – 4PN · Văn phòng · TTTM Lotte' },
      areaRangeText: '預計 60㎡ ～ 180㎡+',
      pricePerSqmText: { tw: '約 25000 – 32500 萬越盾 / ㎡', cn: '约 25000 – 32500 万越盾 / ㎡', en: 'Approx. 280M VND / sqm', vi: '~280 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 150 億 ～ 520 億越南盾', cn: '约 150 亿 ～ 520 亿越南盾', en: '15B – 52B VND', vi: '~15 – 52 Tỷ VNĐ' },
      tags: {
        tw: ['韓國樂天9億美元鉅作', '守添2A金融心臟', '50層地標＋樂天百貨', '早鳥優先追蹤'],
        cn: ['韩国乐天9亿美元鉅作', '守添2A金融心臟', '50层地标＋乐天百貨', '早鳥优先追蹤'],
        en: ['Presale', 'Lotte Group', 'District 2'],
        vi: ['Đang mở bán', 'Lotte Group', 'Quận 2']
      },
      summary: {
        tw: '韓國五大財閥 Lotte 樂天集團斥資約 9 億美元（逾 20 兆越盾）於守添最核心功能區 2A 打造的智慧生態大城！集結 50 層摩天地標塔、樂天旗艦百貨商場、五星級飯店、甲級商辦與頂級河景住宅。',
        cn: '韩国五大財閥 Lotte 乐天集团斥资约 9 亿美元（逾 20 兆越盾）於守添最核心功能区 2A 打造的智慧生态大城！集結 50 层摩天地标塔、乐天旗艦百貨商场、五星级飯店、甲级商办与顶级河景住宅。',
        en: 'Lotte Eco Smart City Thu Thiem by Lotte Group in District 2, HCMC.',
        vi: 'Lotte Eco Smart City Thu Thiem — Chủ đầu tư Lotte Group tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/lotte-eco-smart-city/hero.jpg', caption: { tw: 'Lotte Eco Smart City 守添核心 2A', cn: 'Lotte Eco Smart City 守添核心 2A', en: 'Lotte Eco Smart City Thu Thiem' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'metropole-galleria',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🎨 Metropole · Galleria', cn: '🎨 Metropole · Galleria', en: '🎨 Metropole · Galleria', vi: '🎨 Metropole · Galleria' },
      name: {
        tw: 'The Metropole Thủ Thiêm – The Galleria Residence（巴松橋首發藝術豪宅）',
        cn: 'The Metropole Thủ Thiêm – The Galleria Residence（巴松桥首发艺术豪宅）',
        en: 'The Metropole – The Galleria Residence',
        vi: 'The Metropole – The Galleria Residence'
      },
      developer: 'SonKim Land × Quốc Lộc Phát',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・守添都會一號 1-16 地塊・已交屋核發粉紅書',
        cn: '胡志明市・第二郡・守添都会一号 1-16 地塊・已交房核发粉红书',
        en: 'The Galleria Residence - Metropole Thu Thiem, District 2, HCMC',
        vi: 'The Galleria Residence - Metropole Thu Thiem, District 2, HCMC'
      },
      lat: 10.778989,
      lng: 106.713293,
      mapsUrl: 'https://maps.app.goo.gl/w86iGYUWTr7Jh1Vh8',
      embedDetailUrl: './projects/metropole-galleria.html?embed=1',
      detailPageUrl: './projects/metropole-galleria.html',
      unitPriceVnd: 260000000,
      totalPriceMinVnd: 11500000000,
      totalPriceMaxVnd: 45000000000,
      areaMinSqm: 50,
      areaMaxSqm: 170,
      defaultCalcAreaSqm: 76,
      defaultCalcRentVnd: 46500000,
      handover: { tw: '成熟成屋（2021 交屋・已核發粉紅書）', cn: '成熟现房（2021 交房・已核发粉红书）', en: 'Ready (Pink Book Issued)', vi: 'Đã bàn giao (Có Sổ Hồng)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '3 棟 12 層・456 戶・已發粉紅書', cn: '3 栋 12 层・456 户・已发粉红书', en: 'The Metropole – The Galleria Residence — SonKim Land × Quốc Lộc Phát' },
      unitTypes: { tw: '1 房 ～ 3 房／Loft／Penthouse', cn: '1 房 ～ 3 房／Loft／Penthouse', en: '50㎡ ～ 170㎡', vi: '1PN – 3PN / Loft / Penthouse' },
      areaRangeText: '50㎡ ～ 170㎡',
      pricePerSqmText: { tw: '約 23000 – 31000 萬越盾 / ㎡', cn: '约 23000 – 31000 万越盾 / ㎡', en: 'Approx. 260M VND / sqm', vi: '~260 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 115 億 ～ 450 億越南盾', cn: '约 115 亿 ～ 450 亿越南盾', en: '11.5B – 45B VND', vi: '~11.5 – 45 Tỷ VNĐ' },
      tags: {
        tw: ['巴松橋頭2分進一郡', 'SonKim Land精裝', '已核發粉紅書', '低密度12層藝術宅'],
        cn: ['巴松桥頭2分进一郡', 'SonKim Land精装', '已核发粉红书', '低密度12层艺术宅'],
        en: ['Ready · Pink Book', 'SonKim Land', 'District 2'],
        vi: ['Đã bàn giao · Sổ Hồng', 'SonKim Land', 'Quận 2']
      },
      summary: {
        tw: '胡志明頂級豪宅代名詞 The Metropole Thủ Thiêm 最先落成（2021 年交屋）且已核發粉紅書的藝術首發分區。3 棟 12 層低密度精品建築（Hermitage、Louvre、Prado 共 456 戶）坐落巴松大橋橋頭，過橋 2 分鐘直達第一郡。',
        cn: '胡志明顶级豪宅代名詞 The Metropole Thủ Thiêm 最先落成（2021 年交房）且已核发粉红书的艺术首发分区。3 栋 12 层低密度精品建築（Hermitage、Louvre、Prado 共 456 户）坐落巴松大桥桥頭，过桥 2 分鐘直达第一郡。',
        en: 'The Metropole – The Galleria Residence by SonKim Land × Quốc Lộc Phát in District 2, HCMC.',
        vi: 'The Metropole – The Galleria Residence — Chủ đầu tư SonKim Land × Quốc Lộc Phát tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/metropole-galleria/hero.png', caption: { tw: 'Metropole – The Galleria Residence', cn: 'Metropole – The Galleria Residence', en: 'The Metropole – The Galleria Residence' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'metropole-crest',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: false,
      isFlagship: true,
      pinLabel: { tw: '✨ Metropole · Crest', cn: '✨ Metropole · Crest', en: '✨ Metropole · Crest', vi: '✨ Metropole · Crest' },
      name: {
        tw: 'The Metropole Thủ Thiêm – The Crest Residence（二期智能商務豪宅）',
        cn: 'The Metropole Thủ Thiêm – The Crest Residence（二期智能商务豪宅）',
        en: 'The Metropole – The Crest Residence',
        vi: 'The Metropole – The Crest Residence'
      },
      developer: 'SonKim Land × Quốc Lộc Phát',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・守添都會一號 1-13 地塊・僅 240 戶智能豪宅',
        cn: '胡志明市・第二郡・守添都会一号 1-13 地塊・仅 240 户智能豪宅',
        en: 'The Crest Residence - Metropole Thu Thiem, District 2, HCMC',
        vi: 'The Crest Residence - Metropole Thu Thiem, District 2, HCMC'
      },
      lat: 10.778884,
      lng: 106.714364,
      mapsUrl: 'https://maps.app.goo.gl/p9ZemdZF9VXuwHdb6',
      embedDetailUrl: './projects/metropole-crest.html?embed=1',
      detailPageUrl: './projects/metropole-crest.html',
      unitPriceVnd: 285000000,
      totalPriceMinVnd: 13500000000,
      totalPriceMaxVnd: 48000000000,
      areaMinSqm: 47,
      areaMaxSqm: 151,
      defaultCalcAreaSqm: 85,
      defaultCalcRentVnd: 54000000,
      handover: { tw: '全新成屋（2023 年完工交屋）', cn: '全新现房（2023 年完工交房）', en: 'Ready (Handed Over 2023)', vi: 'Đã bàn giao (Ở ngay)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '1 棟 24 層・僅 240 戶・已完工交屋', cn: '1 栋 24 层・仅 240 户・已完工交房', en: 'The Metropole – The Crest Residence — SonKim Land × Quốc Lộc Phát' },
      unitTypes: { tw: 'Studio・1 房 ～ 3 房智能豪宅', cn: 'Studio・1 房 ～ 3 房智能豪宅', en: '47㎡ ～ 151㎡', vi: 'Studio · 1PN – 3PN' },
      areaRangeText: '47㎡ ～ 151㎡',
      pricePerSqmText: { tw: '約 26000 – 34000 萬越盾 / ㎡', cn: '约 26000 – 34000 万越盾 / ㎡', en: 'Approx. 285M VND / sqm', vi: '~285 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 135 億 ～ 480 億越南盾', cn: '约 135 亿 ～ 480 亿越南盾', en: '13.5B – 48B VND', vi: '~13.5 – 48 Tỷ VNĐ' },
      tags: {
        tw: ['僅240戶超低密', '360度懸空泳池', '全屋AI智能宅', '巴松橋2分進一郡'],
        cn: ['仅240户超低密', '360度懸空泳池', '全屋AI智能宅', '巴松桥2分进一郡'],
        en: ['Ready to Move', 'SonKim Land', 'District 2'],
        vi: ['Đã bàn giao', 'SonKim Land', 'Quận 2']
      },
      summary: {
        tw: 'Metropole 二期代表作 The Crest Residence（2023 年完工交屋），僅 1 棟 24 層住宅塔樓、限量 240 戶並整合雙棟甲級商辦大樓。主打 AI 智能居家、360° 懸空透明無邊際泳池與極致私密社群。',
        cn: 'Metropole 二期代表作 The Crest Residence（2023 年完工交房），仅 1 栋 24 层住宅塔楼、限量 240 户並整合双栋甲级商办大楼。主打 AI 智能居家、360° 懸空透明无边际泳池与极致私密社群。',
        en: 'The Metropole – The Crest Residence by SonKim Land × Quốc Lộc Phát in District 2, HCMC.',
        vi: 'The Metropole – The Crest Residence — Chủ đầu tư SonKim Land × Quốc Lộc Phát tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/metropole-crest/hero.jpg', caption: { tw: 'Metropole – The Crest 獨棟外觀', cn: 'Metropole – The Crest 独栋外观', en: 'The Metropole – The Crest Residence' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'metropole-opera',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🎭 Metropole · Opera', cn: '🎭 Metropole · Opera', en: '🎭 Metropole · Opera', vi: '🎭 Metropole · Opera' },
      name: {
        tw: 'The Metropole Thủ Thiêm – The Opera Residence（三期歌劇院河岸首排）',
        cn: 'The Metropole Thủ Thiêm – The Opera Residence（三期歌剧院河岸首排）',
        en: 'The Metropole – The Opera Residence',
        vi: 'The Metropole – The Opera Residence'
      },
      developer: 'SonKim Land × Quốc Lộc Phát',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・守添都會一號 1-17 地塊・歌劇院＆西貢河正首排',
        cn: '胡志明市・第二郡・守添都会一号 1-17 地塊・歌剧院＆西贡河正首排',
        en: 'The Opera Residence - Metropole Thu Thiem, District 2, HCMC',
        vi: 'The Opera Residence - Metropole Thu Thiem, District 2, HCMC'
      },
      lat: 10.777414,
      lng: 106.71233,
      mapsUrl: 'https://maps.app.goo.gl/D24myRFvZJKV9Hgi9',
      embedDetailUrl: './projects/metropole-opera.html?embed=1',
      detailPageUrl: './projects/metropole-opera.html',
      unitPriceVnd: 360000000,
      totalPriceMinVnd: 18000000000,
      totalPriceMaxVnd: 78000000000,
      areaMinSqm: 55,
      areaMaxSqm: 180,
      defaultCalcAreaSqm: 85,
      defaultCalcRentVnd: 62500000,
      handover: { tw: '全新旗艦成屋（2024 年完工交屋）', cn: '全新旗舰现房（2024 年完工交房）', en: 'Newly Ready (Handed Over 2024)', vi: 'Đã bàn giao (Ở ngay)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '2 棟 24 層・646 戶・2024 全新交屋', cn: '2 栋 24 层・646 户・2024 全新交房', en: 'The Metropole – The Opera Residence — SonKim Land × Quốc Lộc Phát' },
      unitTypes: { tw: '1 房 ～ 4 房／Loft／Sky Villa', cn: '1 房 ～ 4 房／Loft／Sky Villa', en: '55㎡ ～ 180㎡+', vi: '1PN – 4PN / Loft / Sky Villa' },
      areaRangeText: '55㎡ ～ 180㎡+',
      pricePerSqmText: { tw: '約 32000 – 41000+ 萬越盾 / ㎡', cn: '约 32000 – 41000+ 万越盾 / ㎡', en: 'Approx. 360M VND / sqm', vi: '~360 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 180 億 ～ 780 億越南盾', cn: '约 180 亿 ～ 780 亿越南盾', en: '18B – 78B VND', vi: '~18 – 78 Tỷ VNĐ' },
      tags: {
        tw: ['全玻璃帷幕外牆', '西貢河＆歌劇院首排', '室內高爾夫＋溫泉', '2024全新交屋'],
        cn: ['全玻璃帷幕外牆', '西贡河＆歌剧院首排', '室内高爾夫＋温泉', '2024全新交房'],
        en: ['Ready to Move', 'SonKim Land', 'District 2'],
        vi: ['Đã bàn giao', 'SonKim Land', 'Quận 2']
      },
      summary: {
        tw: 'Metropole 最具視覺震撼的臨河正首排交響鉅作！Scala 與 Massimo 兩棟 24 層全玻璃帷幕高塔（646 戶），正對未來胡志明新歌劇院與西貢河，2024 年全新完工交屋，獨享超過 90% 戶型無遮蔽河景。',
        cn: 'Metropole 最具视覺震撼的臨河正首排交響鉅作！Scala 与 Massimo 兩栋 24 层全玻璃帷幕高塔（646 户），正对未来胡志明新歌剧院与西贡河，2024 年全新完工交房，独享超过 90% 户型无遮蔽河景。',
        en: 'The Metropole – The Opera Residence by SonKim Land × Quốc Lộc Phát in District 2, HCMC.',
        vi: 'The Metropole – The Opera Residence — Chủ đầu tư SonKim Land × Quốc Lộc Phát tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/metropole-opera/hero.png', caption: { tw: 'Metropole – The Opera 玻璃雙塔', cn: 'Metropole – The Opera 玻璃双塔', en: 'The Metropole – The Opera Residence' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'metropole-opusk',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'construction',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '👑 Metropole · OpusK', cn: '👑 Metropole · OpusK', en: '👑 Metropole · OpusK', vi: '👑 Metropole · OpusK' },
      name: {
        tw: 'The Metropole Thủ Thiêm – The OpusK Residence（壓軸收官 190 戶超豪宅）',
        cn: 'The Metropole Thủ Thiêm – The OpusK Residence（壓軸收官 190 户超豪宅）',
        en: 'The Metropole – The OpusK Residence',
        vi: 'The Metropole – The OpusK Residence'
      },
      developer: 'SonKim Land × Quốc Lộc Phát',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・守添都會一號 1-14 地塊・限量 190 戶壓軸收官',
        cn: '胡志明市・第二郡・守添都会一号 1-14 地塊・限量 190 户壓軸收官',
        en: 'The OpusK Residence - Metropole Thu Thiem, District 2, HCMC',
        vi: 'The OpusK Residence - Metropole Thu Thiem, District 2, HCMC'
      },
      lat: 10.777039,
      lng: 106.713296,
      mapsUrl: 'https://maps.app.goo.gl/LZGHBXon6n2Y59eLA',
      embedDetailUrl: './projects/metropole-opusk.html?embed=1',
      detailPageUrl: './projects/metropole-opusk.html',
      unitPriceVnd: 440000000,
      totalPriceMinVnd: 33000000000,
      totalPriceMaxVnd: 130000000000,
      areaMinSqm: 85,
      areaMaxSqm: 230,
      defaultCalcAreaSqm: 110,
      defaultCalcRentVnd: 75500000,
      handover: { tw: '興建中（預計 2026–2027 年交屋）', cn: '兴建中（预计 2026–2027 年交房）', en: 'Under Construction (Est. 2026–2027)', vi: 'Dự kiến 2027' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '限量僅 190 戶・28–36 層地標', cn: '限量仅 190 户・28–36 层地标', en: 'The Metropole – The OpusK Residence — SonKim Land × Quốc Lộc Phát' },
      unitTypes: { tw: '2 房 ～ 4 房頂級大平層（無小套房）', cn: '2 房 ～ 4 房顶级大平层（无小套房）', en: '85㎡ ～ 230㎡+', vi: '2PN – 4PN（Studio）' },
      areaRangeText: '85㎡ ～ 230㎡+',
      pricePerSqmText: { tw: '約 40000 – 48000+ 萬越盾 / ㎡', cn: '约 40000 – 48000+ 万越盾 / ㎡', en: 'Approx. 440M VND / sqm', vi: '~440 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 330 億 ～ 1300 億越南盾', cn: '约 330 亿 ～ 1300 亿越南盾', en: '33B – 130B VND', vi: '~33 – 130 Tỷ VNĐ' },
      tags: {
        tw: ['Metropole壓軸收官', '限量僅190戶', '純大坪數無套房', '守添最高身價地標'],
        cn: ['Metropole壓軸收官', '限量仅190户', '純大坪数无套房', '守添最高身价地标'],
        en: ['Under Construction', 'SonKim Land', 'District 2'],
        vi: ['Đang xây dựng', 'SonKim Land', 'Quận 2']
      },
      summary: {
        tw: 'The Metropole Thủ Thiêm 最後一塊、也是身價最高的皇冠收官鉅作！樓高 28–36 層結合頂級甲級商辦與限量僅 190 戶藝術級住宅（每戶皆享大尺度挑高與訂製奢華交屋），單價站上守添之巔。',
        cn: 'The Metropole Thủ Thiêm 最後一塊、也是身价最高的皇冠收官鉅作！楼高 28–36 层結合顶级甲级商办与限量仅 190 户艺术级住宅（每户皆享大尺度挑高与订製奢华交房），单价站上守添之巔。',
        en: 'The Metropole – The OpusK Residence by SonKim Land × Quốc Lộc Phát in District 2, HCMC.',
        vi: 'The Metropole – The OpusK Residence — Chủ đầu tư SonKim Land × Quốc Lộc Phát tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/metropole-opusk/hero.webp', caption: { tw: 'Metropole – The OpusK 壓軸收官', cn: 'Metropole – The OpusK 壓軸收官', en: 'The Metropole – The OpusK Residence' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'the-river-thu-thiem',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🌊 The River 守添', cn: '🌊 The River 守添', en: '🌊 The River Thủ Thiêm', vi: '🌊 The River Thủ Thiêm' },
      name: {
        tw: 'The River Thủ Thiêm（守添水岸靜謐度假成屋・已發粉紅書）',
        cn: 'The River Thủ Thiêm（守添水岸静谧度假现房・已发粉红书）',
        en: 'The River Thu Thiem',
        vi: 'The River Thu Thiem'
      },
      developer: 'Refico × CII',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・守添 3.15 臨河地塊・守添一橋旁已發粉紅書',
        cn: '胡志明市・第二郡・守添 3.15 臨河地塊・守添一桥旁已发粉红书',
        en: 'The River Thu Thiem, District 2, HCMC',
        vi: 'The River Thu Thiem, District 2, HCMC'
      },
      lat: 10.782525,
      lng: 106.719391,
      mapsUrl: 'https://maps.app.goo.gl/wnBWdtVX3LoscvXE6',
      embedDetailUrl: './projects/the-river-thu-thiem.html?embed=1',
      detailPageUrl: './projects/the-river-thu-thiem.html',
      unitPriceVnd: 200000000,
      totalPriceMinVnd: 9500000000,
      totalPriceMaxVnd: 46000000000,
      areaMinSqm: 57,
      areaMaxSqm: 185,
      defaultCalcAreaSqm: 88,
      defaultCalcRentVnd: 41000000,
      handover: { tw: '成熟成屋（2022 交屋・已核發粉紅書）', cn: '成熟现房（2022 交房・已核发粉红书）', en: 'Ready (Pink Book Issued)', vi: 'Đã bàn giao (Có Sổ Hồng)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '3 棟（12–18F）・525 戶・粉紅書', cn: '3 栋（12–18F）・525 户・粉红书', en: 'The River Thu Thiem — Refico × CII' },
      unitTypes: { tw: '1 房 ～ 4 房／Pool Villa／Penthouse', cn: '1 房 ～ 4 房／Pool Villa／Penthouse', en: '57㎡ ～ 185㎡+', vi: '1PN – 4PN / Pool Villa / Penthouse' },
      areaRangeText: '57㎡ ～ 185㎡+',
      pricePerSqmText: { tw: '約 16500 – 23500 萬越盾 / ㎡', cn: '约 16500 – 23500 万越盾 / ㎡', en: 'Approx. 200M VND / sqm', vi: '~200 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 95 億 ～ 460 億越南盾', cn: '约 95 亿 ～ 460 亿越南盾', en: '9.5B – 46B VND', vi: '~9.5 – 46 Tỷ VNĐ' },
      tags: {
        tw: ['3.7公頃河濱綠岸', '已核發粉紅書', '3-4房私人電梯', '守添一橋旁'],
        cn: ['3.7公頃河滨绿岸', '已核发粉红书', '3-4房私人电梯', '守添一桥旁'],
        en: ['Ready · Pink Book', 'Refico × CII', 'District 2'],
        vi: ['Đã bàn giao · Sổ Hồng', 'Refico × CII', 'Quận 2']
      },
      summary: {
        tw: '由胡志明豪宅精品推手 Refico（City Garden 開發商）與 CII 打造，正對西貢河與 3.7 公頃河岸生態公園！規劃 Seine、Thames、Hudson 三棟 12–18 層低密豪宅共 525 戶，已交屋並核發粉紅書。',
        cn: '由胡志明豪宅精品推手 Refico（City Garden 开发商）与 CII 打造，正对西贡河与 3.7 公頃河岸生态公园！规划 Seine、Thames、Hudson 三栋 12–18 层低密豪宅共 525 户，已交房並核发粉红书。',
        en: 'The River Thu Thiem by Refico × CII in District 2, HCMC.',
        vi: 'The River Thu Thiem — Chủ đầu tư Refico × CII tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/the-river-thu-thiem/hero.webp', caption: { tw: 'The River Thủ Thiêm 三塔實景', cn: 'The River Thủ Thiêm 三塔实景', en: 'The River Thu Thiem' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'thu-thiem-zeit-river',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🇰🇷 Zeit River 守添', cn: '🇰🇷 Zeit River 守添', en: '🇰🇷 Zeit River Thủ Thiêm', vi: '🇰🇷 Zeit River Thủ Thiêm' },
      name: {
        tw: 'Thu Thiem Zeit River（韓國 GS E&C 守添全新韓系智慧豪宅）',
        cn: 'Thu Thiem Zeit River（韩国 GS E&C 守添全新韩系智慧豪宅）',
        en: 'Thu Thiem Zeit River',
        vi: 'Thu Thiem Zeit River'
      },
      developer: 'GS E&C（韓國 GS 建設集團）',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・守添 3.11 地塊・韓國 GS E&C 全新交屋',
        cn: '胡志明市・第二郡・守添 3.11 地塊・韩国 GS E&C 全新交房',
        en: 'Thu Thiem Zeit River, District 2, HCMC',
        vi: 'Thu Thiem Zeit River, District 2, HCMC'
      },
      lat: 10.781265,
      lng: 106.720126,
      mapsUrl: 'https://maps.app.goo.gl/gfGHQuHxSEf2oKNm9',
      embedDetailUrl: './projects/thu-thiem-zeit-river.html?embed=1',
      detailPageUrl: './projects/thu-thiem-zeit-river.html',
      unitPriceVnd: 235000000,
      totalPriceMinVnd: 11500000000,
      totalPriceMaxVnd: 48000000000,
      areaMinSqm: 60,
      areaMaxSqm: 200,
      defaultCalcAreaSqm: 92,
      defaultCalcRentVnd: 47500000,
      handover: { tw: '全新成屋（2024 年底起完工交屋）', cn: '全新现房（2024 年底起完工交房）', en: 'Newly Ready (Handed Over 2024–2025)', vi: 'Đã bàn giao (Ở ngay)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '2 棟（25F / 32F）・300 戶・全新成屋', cn: '2 栋（25F / 32F）・300 户・全新现房', en: 'Thu Thiem Zeit River — GS E&C' },
      unitTypes: { tw: '1 房 ～ 4 房／Duplex／Townhouse', cn: '1 房 ～ 4 房／Duplex／Townhouse', en: '60㎡ ～ 200㎡+', vi: '1PN – 4PN / Duplex / Townhouse' },
      areaRangeText: '60㎡ ～ 200㎡+',
      pricePerSqmText: { tw: '約 21000 – 26500 萬越盾 / ㎡', cn: '约 21000 – 26500 万越盾 / ㎡', en: 'Approx. 235M VND / sqm', vi: '~235 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 115 億 ～ 480 億越南盾', cn: '约 115 亿 ～ 480 亿越南盾', en: '11.5B – 48B VND', vi: '~11.5 – 48 Tỷ VNĐ' },
      tags: {
        tw: ['韓國GS建設精工', '限量300戶全新成屋', '20F空中景觀泳池', '韓系尖端智慧宅'],
        cn: ['韩国GS建设精工', '限量300户全新现房', '20F空中景观泳池', '韩系尖端智慧宅'],
        en: ['Ready to Move', 'GS E&C', 'District 2'],
        vi: ['Đã bàn giao', 'GS E&C', 'Quận 2']
      },
      summary: {
        tw: '韓國頂尖建築巨擘 GS E&C（XI 品牌）進軍守添的首發代表作！一期 T1（25F）與 T2（32F）雙塔限量僅 300 戶（含低層 Townhouse 連棟別墅），已於 2024 年底起全新完工交屋，導入韓系尖端智慧家電與花瓣造型建築美學。',
        cn: '韩国顶尖建築巨擘 GS E&C（XI 品牌）进軍守添的首发代表作！一期 T1（25F）与 T2（32F）双塔限量仅 300 户（含低层 Townhouse 连栋别墅），已於 2024 年底起全新完工交房，導入韩系尖端智慧家电与花瓣造型建築美学。',
        en: 'Thu Thiem Zeit River by GS E&C in District 2, HCMC.',
        vi: 'Thu Thiem Zeit River — Chủ đầu tư GS E&C tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/thu-thiem-zeit-river/hero.jpg', caption: { tw: 'Thu Thiem Zeit River 韓系智慧豪宅', cn: 'Thu Thiem Zeit River 韩系智慧豪宅', en: 'Thu Thiem Zeit River' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'new-city-thu-thiem',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: false,
      isFlagship: true,
      pinLabel: { tw: '🏙️ New City 守添', cn: '🏙️ New City 守添', en: '🏙️ New City Thủ Thiêm', vi: '🏙️ New City Thủ Thiêm' },
      name: {
        tw: 'New City Thủ Thiêm（梅志壽大道成熟親民守添成屋）',
        cn: 'New City Thủ Thiêm（梅志壽大道成熟亲民守添现房）',
        en: 'New City Thu Thiem',
        vi: 'New City Thu Thiem'
      },
      developer: 'Thuận Việt（順越建設）',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・17 梅志壽大道・守添親民成熟大社區',
        cn: '胡志明市・第二郡・17 梅志壽大道・守添亲民成熟大社区',
        en: 'New City Thu Thiem - Mai Chi Tho, District 2, HCMC',
        vi: 'New City Thu Thiem - Mai Chi Tho, District 2, HCMC'
      },
      lat: 10.78124,
      lng: 106.735614,
      mapsUrl: 'https://maps.app.goo.gl/75wokVme4R3ECHdj7',
      embedDetailUrl: './projects/new-city-thu-thiem.html?embed=1',
      detailPageUrl: './projects/new-city-thu-thiem.html',
      unitPriceVnd: 96000000,
      totalPriceMinVnd: 3500000000,
      totalPriceMaxVnd: 12500000000,
      areaMinSqm: 45,
      areaMaxSqm: 105,
      defaultCalcAreaSqm: 70,
      defaultCalcRentVnd: 18500000,
      handover: { tw: '成熟成屋（2018 交屋・社區滿住）', cn: '成熟现房（2018 交房・社区满住）', en: 'Mature Ready (Handed Over 2018)', vi: 'Đã bàn giao (Ở ngay)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '4 棟（25–28F）・1,229 戶成熟成屋', cn: '4 栋（25–28F）・1,229 户成熟现房', en: 'New City Thu Thiem — Thuận Việt' },
      unitTypes: { tw: '1 房 ～ 3 房／Duplex 花園戶', cn: '1 房 ～ 3 房／Duplex 花园户', en: '45㎡ ～ 105㎡', vi: '1PN – 3PN / Duplex Sân vườn' },
      areaRangeText: '45㎡ ～ 105㎡',
      pricePerSqmText: { tw: '約 8600 – 11500 萬越盾 / ㎡', cn: '约 8600 – 11500 万越盾 / ㎡', en: 'Approx. 96M VND / sqm', vi: '~96 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 35 億 ～ 125 億越南盾', cn: '约 35 亿 ～ 125 亿越南盾', en: '3.5B – 12.5B VND', vi: '~3.5 – 12.5 Tỷ VNĐ' },
      tags: {
        tw: ['守添親民單價', '梅志壽大道正門面', '近守添車站TOD', '成熟高綠覆社區'],
        cn: ['守添亲民单价', '梅志壽大道正门面', '近守添车站TOD', '成熟高绿覆社区'],
        en: ['Ready to Move', 'Thuận Việt', 'District 2'],
        vi: ['Đã bàn giao', 'Thuận Việt', 'Quận 2']
      },
      summary: {
        tw: '坐落胡志明市第二郡梅志壽大道 17 號（緊鄰 Sala 與守添超級車站），由順越建設打造 4 棟 25–28 層共 1,229 戶成熟社區。以遠低於鄰近豪宅的親民單價入主守添，享大片中庭公園、河景與 7 分鐘直達第一郡優勢。',
        cn: '坐落胡志明市第二郡梅志壽大道 17 号（紧邻 Sala 与守添超级车站），由順越建设打造 4 栋 25–28 层共 1,229 户成熟社区。以遠低於邻近豪宅的亲民单价入主守添，享大片中庭公园、河景与 7 分鐘直达第一郡优势。',
        en: 'New City Thu Thiem by Thuận Việt in District 2, HCMC.',
        vi: 'New City Thu Thiem — Chủ đầu tư Thuận Việt tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/new-city-thu-thiem/hero.jpg', caption: { tw: 'New City Thủ Thiêm 梅志壽大道', cn: 'New City Thủ Thiêm 梅志壽大道', en: 'New City Thu Thiem' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'the-sun-avenue',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: false,
      isFlagship: true,
      pinLabel: { tw: '☀️ The Sun Avenue', cn: '☀️ The Sun Avenue', en: '☀️ The Sun Avenue', vi: '☀️ The Sun Avenue' },
      name: {
        tw: 'The Sun Avenue（梅志壽大道 500 米門面・8 棟成熟商業大城）',
        cn: 'The Sun Avenue（梅志壽大道 500 米门面・8 栋成熟商业大城）',
        en: 'The Sun Avenue',
        vi: 'The Sun Avenue'
      },
      developer: 'Novaland Group',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・28 梅志壽大道・安富核心 8 棟地標',
        cn: '胡志明市・第二郡・28 梅志壽大道・安富核心 8 栋地标',
        en: 'The Sun Avenue - 28 Mai Chi Tho, District 2, HCMC',
        vi: 'The Sun Avenue - 28 Mai Chi Tho, District 2, HCMC'
      },
      lat: 10.785474,
      lng: 106.748144,
      mapsUrl: 'https://maps.app.goo.gl/hiiDb7etorYvrbgSA',
      embedDetailUrl: './projects/the-sun-avenue.html?embed=1',
      detailPageUrl: './projects/the-sun-avenue.html',
      unitPriceVnd: 86000000,
      totalPriceMinVnd: 2800000000,
      totalPriceMaxVnd: 8200000000,
      areaMinSqm: 35,
      areaMaxSqm: 109,
      defaultCalcAreaSqm: 73,
      defaultCalcRentVnd: 21000000,
      handover: { tw: '成熟成屋（2018 交屋・陸續辦理粉紅書）', cn: '成熟现房（2018 交房・陆续办理粉红书）', en: 'Mature Ready (Handed Over 2018)', vi: 'Đã bàn giao (Ở ngay)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '8 棟（28–30F）・1,400+ 戶成熟營運', cn: '8 栋（28–30F）・1,400+ 户成熟营运', en: 'The Sun Avenue — Novaland Group' },
      unitTypes: { tw: 'Officetel・1 房 ～ 3 房', cn: 'Officetel・1 房 ～ 3 房', en: '35㎡ ～ 109㎡', vi: 'Officetel · 1PN – 3PN' },
      areaRangeText: '35㎡ ～ 109㎡',
      pricePerSqmText: { tw: '約 8200 – 9000 萬越盾 / ㎡', cn: '约 8200 – 9000 万越盾 / ㎡', en: 'Approx. 86M VND / sqm', vi: '~86 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 28 億 ～ 82 億越南盾', cn: '约 28 亿 ～ 82 亿越南盾', en: '2.8B – 8.2B VND', vi: '~2.8 – 8.2 Tỷ VNĐ' },
      tags: {
        tw: ['500米大道門面', '緊鄰守添車站TOD', 'Officetel高投報', '8棟繁華底商街'],
        cn: ['500米大道门面', '紧邻守添车站TOD', 'Officetel高投报', '8栋繁华底商街'],
        en: ['Ready to Move', 'Novaland Group', 'District 2'],
        vi: ['Đã bàn giao', 'Novaland Group', 'Quận 2']
      },
      summary: {
        tw: '沿第二郡梅志壽大道門牌 28 號一字排開長達 500 公尺的 8 棟 28–30 層成熟大城（SAV1–SAV8）。緊鄰 An Phú 交流道與未來守添超級車站，集住宅、Officetel 商住與繁華商舖街於一體，租金投報率表現亮眼。',
        cn: '沿第二郡梅志壽大道门牌 28 号一字排开长达 500 公尺的 8 栋 28–30 层成熟大城（SAV1–SAV8）。紧邻 An Phú 交流道与未来守添超级车站，集住宅、Officetel 商住与繁华商舖街於一体，租金投报率表现亮眼。',
        en: 'The Sun Avenue by Novaland Group in District 2, HCMC.',
        vi: 'The Sun Avenue — Chủ đầu tư Novaland Group tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/the-sun-avenue/hero.jpg', caption: { tw: 'The Sun Avenue 梅志壽 8 棟大城', cn: 'The Sun Avenue 梅志壽 8 栋大城', en: 'The Sun Avenue' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'estella-heights',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🌴 Estella Heights', cn: '🌴 Estella Heights', en: '🌴 Estella Heights', vi: '🌴 Estella Heights' },
      name: {
        tw: 'Estella Heights（安富新加坡吉寶商場共構頂級成屋）',
        cn: 'Estella Heights（安富新加坡吉寶商场共構顶级现房）',
        en: 'Estella Heights',
        vi: 'Estella Heights'
      },
      developer: 'Keppel Land × Tiến Phước',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・88 平行大道・Estella Place 商場正樓上',
        cn: '胡志明市・第二郡・88 平行大道・Estella Place 商场正楼上',
        en: 'Estella Heights - 88 Song Hanh, District 2, HCMC',
        vi: 'Estella Heights - 88 Song Hanh, District 2, HCMC'
      },
      lat: 10.801539,
      lng: 106.748531,
      mapsUrl: 'https://maps.app.goo.gl/NH34LtPdQ91dZo6U7',
      embedDetailUrl: './projects/estella-heights.html?embed=1',
      detailPageUrl: './projects/estella-heights.html',
      unitPriceVnd: 138000000,
      totalPriceMinVnd: 7000000000,
      totalPriceMaxVnd: 29000000000,
      areaMinSqm: 59,
      areaMaxSqm: 180,
      defaultCalcAreaSqm: 98,
      defaultCalcRentVnd: 36500000,
      handover: { tw: '成熟成屋（已核發粉紅書・口碑冠軍）', cn: '成熟现房（已核发粉红书・口碑冠军）', en: 'Mature Ready (Pink Book Issued)', vi: 'Đã bàn giao (Có Sổ Hồng)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '4 棟（33–34F）・872 戶・粉紅書', cn: '4 栋（33–34F）・872 户・粉红书', en: 'Estella Heights — Keppel Land × Tiến Phước' },
      unitTypes: { tw: '1 房 ～ 4 房／特別版精裝', cn: '1 房 ～ 4 房／特别版精装', en: '59㎡ ～ 180㎡', vi: '1PN – 4PN' },
      areaRangeText: '59㎡ ～ 180㎡',
      pricePerSqmText: { tw: '約 13000 – 14600 萬越盾 / ㎡', cn: '约 13000 – 14600 万越盾 / ㎡', en: 'Approx. 138M VND / sqm', vi: '~138 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 70 億 ～ 290 億越南盾', cn: '约 70 亿 ～ 290 亿越南盾', en: '7B – 29B VND', vi: '~7 – 29 Tỷ VNĐ' },
      tags: {
        tw: ['Estella商場樓上', '吉寶新加坡品質', '雙50m泳池＋漂漂河', '近捷運安富站'],
        cn: ['Estella商场楼上', '吉寶新加坡品质', '双50m泳池＋漂漂河', '近地铁安富站'],
        en: ['Ready · Pink Book', 'Keppel Land × Tiến Phước', 'District 2'],
        vi: ['Đã bàn giao · Sổ Hồng', 'Keppel Land × Tiến Phước', 'Quận 2']
      },
      summary: {
        tw: '胡志明第二郡外派家庭心目中的「零缺點神級成屋」！由新加坡 Keppel Land 打造 4 棟 33–34 層共 872 戶，下樓即是 Estella Place 五層精品商場，步行可達捷運 1 號線安富站，已全面核發粉紅書。',
        cn: '胡志明第二郡外派家庭心目中的「零缺点神级现房」！由新加坡 Keppel Land 打造 4 栋 33–34 层共 872 户，下楼即是 Estella Place 五层精品商场，步行可达地铁 1 号线安富站，已全面核发粉红书。',
        en: 'Estella Heights by Keppel Land × Tiến Phước in District 2, HCMC.',
        vi: 'Estella Heights — Chủ đầu tư Keppel Land × Tiến Phước tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/estella-heights/hero.jpg', caption: { tw: 'Estella Heights 商場共構豪宅', cn: 'Estella Heights 商场共構豪宅', en: 'Estella Heights' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'the-estella',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: false,
      isFlagship: true,
      pinLabel: { tw: '🌳 The Estella', cn: '🌳 The Estella', en: '🌳 The Estella', vi: '🌳 The Estella' },
      name: {
        tw: 'The Estella（安富吉寶一期・大坪數低密度成熟豪宅）',
        cn: 'The Estella（安富吉寶一期・大坪数低密度成熟豪宅）',
        en: 'The Estella An Phu',
        vi: 'The Estella An Phu'
      },
      developer: 'Keppel Land × Tiến Phước',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・88 平行大道・吉寶一期大面積粉紅書社區',
        cn: '胡志明市・第二郡・88 平行大道・吉寶一期大面積粉红书社区',
        en: 'The Estella - An Phu District 2, District 2, HCMC',
        vi: 'The Estella - An Phu District 2, District 2, HCMC'
      },
      lat: 10.800326,
      lng: 106.748725,
      mapsUrl: 'https://maps.app.goo.gl/7P6Rji7fkkLdEzpYA',
      embedDetailUrl: './projects/the-estella.html?embed=1',
      detailPageUrl: './projects/the-estella.html',
      unitPriceVnd: 112000000,
      totalPriceMinVnd: 10500000000,
      totalPriceMaxVnd: 26000000000,
      areaMinSqm: 98,
      areaMaxSqm: 171,
      defaultCalcAreaSqm: 104,
      defaultCalcRentVnd: 30500000,
      handover: { tw: '成熟成屋（已全面核發粉紅書）', cn: '成熟现房（已全面核发粉红书）', en: 'Mature Ready (Pink Book Issued)', vi: 'Đã bàn giao (Có Sổ Hồng)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '8 棟連結 4 組團・719 戶・粉紅書', cn: '8 栋连結 4 組团・719 户・粉红书', en: 'The Estella An Phu — Keppel Land × Tiến Phước' },
      unitTypes: { tw: '大 2 房・大 3 房・頂樓 Penthouse', cn: '大 2 房・大 3 房・顶楼 Penthouse', en: '98㎡ ～ 171㎡', vi: '2PN · 3PN · Penthouse Penthouse' },
      areaRangeText: '98㎡ ～ 171㎡',
      pricePerSqmText: { tw: '約 9800 – 13200 萬越盾 / ㎡', cn: '约 9800 – 13200 万越盾 / ㎡', en: 'Approx. 112M VND / sqm', vi: '~112 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 105 億 ～ 260 億越南盾', cn: '约 105 亿 ～ 260 亿越南盾', en: '10.5B – 26B VND', vi: '~10.5 – 26 Tỷ VNĐ' },
      tags: {
        tw: ['4.8公頃僅719戶', '98㎡起大坪數', '已核發粉紅書', '步行2分到商場'],
        cn: ['4.8公頃仅719户', '98㎡起大坪数', '已核发粉红书', '步行2分到商场'],
        en: ['Ready · Pink Book', 'Keppel Land × Tiến Phước', 'District 2'],
        vi: ['Đã bàn giao · Sổ Hồng', 'Keppel Land × Tiến Phước', 'Quận 2']
      },
      summary: {
        tw: '新加坡吉寶於第二郡安富奠定頂級口碑的經典一期！4.8 公頃大基地僅規劃 719 戶，戶戶從 98㎡ 大兩房起跳，緊鄰 Estella Place 商場與 7 公頃中央公園，全區已核發粉紅書，單價比二期親民許多。',
        cn: '新加坡吉寶於第二郡安富奠定顶级口碑的经典一期！4.8 公頃大基地仅规划 719 户，户户從 98㎡ 大兩房起跳，紧邻 Estella Place 商场与 7 公頃中央公园，全区已核发粉红书，单价比二期亲民許多。',
        en: 'The Estella An Phu by Keppel Land × Tiến Phước in District 2, HCMC.',
        vi: 'The Estella An Phu — Chủ đầu tư Keppel Land × Tiến Phước tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/the-estella/hero.jpg', caption: { tw: 'The Estella 安富建築實景', cn: 'The Estella 安富建築实景', en: 'The Estella An Phu' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'feliz-en-vista',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '💎 Feliz en Vista', cn: '💎 Feliz en Vista', en: '💎 Feliz en Vista', vi: '💎 Feliz en Vista' },
      name: {
        tw: 'Feliz en Vista（凱德集團盛美利百項公設旗艦成屋）',
        cn: 'Feliz en Vista（凱德集团盛美利百项公设旗艦现房）',
        en: 'Feliz en Vista',
        vi: 'Feliz en Vista'
      },
      developer: 'CapitaLand（新加坡凱德集團）',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・盛美利同文貢大道・凱德 100 項度假公設',
        cn: '胡志明市・第二郡・盛美利同文贡大道・凱德 100 项度假公设',
        en: 'Feliz en Vista - Thanh My Loi, District 2, HCMC',
        vi: 'Feliz en Vista - Thanh My Loi, District 2, HCMC'
      },
      lat: 10.777842,
      lng: 106.755559,
      mapsUrl: 'https://maps.app.goo.gl/ZujD4B87rut73aAt5',
      embedDetailUrl: './projects/feliz-en-vista.html?embed=1',
      detailPageUrl: './projects/feliz-en-vista.html',
      unitPriceVnd: 120000000,
      totalPriceMinVnd: 7300000000,
      totalPriceMaxVnd: 24000000000,
      areaMinSqm: 58,
      areaMaxSqm: 240,
      defaultCalcAreaSqm: 85,
      defaultCalcRentVnd: 29500000,
      handover: { tw: '成熟成屋（2020 交屋・已核發粉紅書）', cn: '成熟现房（2020 交房・已核发粉红书）', en: 'Mature Ready (Pink Book Issued)', vi: 'Đã bàn giao (Có Sổ Hồng)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '4 棟 34 層・960 戶・已發粉紅書', cn: '4 栋 34 层・960 户・已发粉红书', en: 'Feliz en Vista — CapitaLand' },
      unitTypes: { tw: '1 房 ～ 4 房／樓中樓 Duplex', cn: '1 房 ～ 4 房／楼中楼 Duplex', en: '58㎡ ～ 240㎡', vi: '1PN – 4PN / Duplex Duplex' },
      areaRangeText: '58㎡ ～ 240㎡',
      pricePerSqmText: { tw: '約 11000 – 13500 萬越盾 / ㎡', cn: '约 11000 – 13500 万越盾 / ㎡', en: 'Approx. 120M VND / sqm', vi: '~120 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 73 億 ～ 240 億越南盾', cn: '约 73 亿 ～ 240 亿越南盾', en: '7.3B – 24B VND', vi: '~7.3 – 24 Tỷ VNĐ' },
      tags: {
        tw: ['逾100項度假公設', '凱德新加坡品質', '熱門樓中樓Duplex', '已核發粉紅書'],
        cn: ['逾100项度假公设', '凱德新加坡品质', '热门楼中楼Duplex', '已核发粉红书'],
        en: ['Ready · Pink Book', 'CapitaLand', 'District 2'],
        vi: ['Đã bàn giao · Sổ Hồng', 'CapitaLand', 'Quận 2']
      },
      summary: {
        tw: '新加坡不動產巨擘 CapitaLand（凱德集團）於第二郡盛美利打造的人氣代表作！規劃 Cruz、Berdaz、Altaz 與 Somerset 服務公寓共 4 棟 34 層，獨家打造 100 項五星度假公設（鹽水泳池、人工溫泉、露天影院），已全面核發粉紅書。',
        cn: '新加坡不动产巨擘 CapitaLand（凱德集团）於第二郡盛美利打造的人气代表作！规划 Cruz、Berdaz、Altaz 与 Somerset 服务公寓共 4 栋 34 层，独家打造 100 项五星度假公设（盐水泳池、人工温泉、露天影院），已全面核发粉红书。',
        en: 'Feliz en Vista by CapitaLand in District 2, HCMC.',
        vi: 'Feliz en Vista — Chủ đầu tư CapitaLand tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/feliz-en-vista/hero.jpg', caption: { tw: 'Feliz en Vista 凱德百項公設豪宅', cn: 'Feliz en Vista 凱德百项公设豪宅', en: 'Feliz en Vista' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'vista-verde',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: false,
      isFlagship: true,
      pinLabel: { tw: '🌿 Vista Verde', cn: '🌿 Vista Verde', en: '🌿 Vista Verde', vi: '🌿 Vista Verde' },
      name: {
        tw: 'Vista Verde（凱德盛美利高綠覆水岸成屋・已發粉紅書）',
        cn: 'Vista Verde（凱德盛美利高绿覆水岸现房・已发粉红书）',
        en: 'Vista Verde',
        vi: 'Vista Verde'
      },
      developer: 'CapitaLand × Thiên Đức',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・盛美利 2 潘文當大道・凱德四塔綠意社區',
        cn: '胡志明市・第二郡・盛美利 2 潘文当大道・凱德四塔绿意社区',
        en: 'Vista Verde - Thanh My Loi, District 2, HCMC',
        vi: 'Vista Verde - Thanh My Loi, District 2, HCMC'
      },
      lat: 10.776697,
      lng: 106.756407,
      mapsUrl: 'https://maps.app.goo.gl/VojMRGNB8GJGHNPq7',
      embedDetailUrl: './projects/vista-verde.html?embed=1',
      detailPageUrl: './projects/vista-verde.html',
      unitPriceVnd: 105000000,
      totalPriceMinVnd: 6300000000,
      totalPriceMaxVnd: 14000000000,
      areaMinSqm: 45,
      areaMaxSqm: 145,
      defaultCalcAreaSqm: 85,
      defaultCalcRentVnd: 23000000,
      handover: { tw: '成熟成屋（已全面核發粉紅書）', cn: '成熟现房（已全面核发粉红书）', en: 'Mature Ready (Pink Book Issued)', vi: 'Đã bàn giao (Có Sổ Hồng)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '4 棟（30–35F）・1,152 戶・粉紅書', cn: '4 栋（30–35F）・1,152 户・粉红书', en: 'Vista Verde — CapitaLand × Thiên Đức' },
      unitTypes: { tw: '1 房 ～ 3 房／Duplex 樓中樓', cn: '1 房 ～ 3 房／Duplex 楼中楼', en: '45㎡ ～ 145㎡', vi: '1PN – 3PN / Duplex Duplex' },
      areaRangeText: '45㎡ ～ 145㎡',
      pricePerSqmText: { tw: '約 9500 – 11500 萬越盾 / ㎡', cn: '约 9500 – 11500 万越盾 / ㎡', en: 'Approx. 105M VND / sqm', vi: '~105 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 63 億 ～ 140 億越南盾', cn: '约 63 亿 ～ 140 亿越南盾', en: '6.3B – 14B VND', vi: '~6.3 – 14 Tỷ VNĐ' },
      tags: {
        tw: ['盛美利最高性價比', '57項度假公設', '樓下Faifo商場', '已核發粉紅書'],
        cn: ['盛美利最高性价比', '57项度假公设', '楼下Faifo商场', '已核发粉红书'],
        en: ['Ready · Pink Book', 'CapitaLand × Thiên Đức', 'District 2'],
        vi: ['Đã bàn giao · Sổ Hồng', 'CapitaLand × Thiên Đức', 'Quận 2']
      },
      summary: {
        tw: '新加坡凱德（CapitaLand）於第二郡盛美利打造的得獎綠建築！4 棟 30–35 層共 1,152 戶（含 Tower 1、2、Orchid、Lotus），配備 57 項度假公設與樓下 Faifo Lane 精品商業街，已全面核發粉紅書，價格親民實惠。',
        cn: '新加坡凱德（CapitaLand）於第二郡盛美利打造的得獎绿建築！4 栋 30–35 层共 1,152 户（含 Tower 1、2、Orchid、Lotus），配备 57 项度假公设与楼下 Faifo Lane 精品商业街，已全面核发粉红书，价格亲民实惠。',
        en: 'Vista Verde by CapitaLand × Thiên Đức in District 2, HCMC.',
        vi: 'Vista Verde — Chủ đầu tư CapitaLand × Thiên Đức tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/vista-verde/hero.webp', caption: { tw: 'Vista Verde 凱德綠建築外觀', cn: 'Vista Verde 凱德绿建築外观', en: 'Vista Verde' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'define',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '👑 DEFINE 摩納哥豪宅', cn: '👑 DEFINE 摩納哥豪宅', en: '👑 DEFINE CapitaLand', vi: '👑 DEFINE CapitaLand' },
      name: {
        tw: 'DEFINE by CapitaLand（摩納哥奢華風格・限量 88 戶私人空中泳池豪宅）',
        cn: 'DEFINE by CapitaLand（摩納哥奢华风格・限量 88 户私人空中泳池豪宅）',
        en: 'DEFINE by CapitaLand',
        vi: 'DEFINE by CapitaLand'
      },
      developer: 'CapitaLand × Thiên Đức',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・盛美利 60-TML 街・限量 88 戶超頂級私人泳池豪宅',
        cn: '胡志明市・第二郡・盛美利 60-TML 街・限量 88 户超顶级私人泳池豪宅',
        en: 'DEFINE by CapitaLand - Thanh My Loi, District 2, HCMC',
        vi: 'DEFINE by CapitaLand - Thanh My Loi, District 2, HCMC'
      },
      lat: 10.775828,
      lng: 106.758374,
      mapsUrl: 'https://maps.app.goo.gl/kfkcf6AGENhk7ggp9',
      embedDetailUrl: './projects/define.html?embed=1',
      detailPageUrl: './projects/define.html',
      unitPriceVnd: 180000000,
      totalPriceMinVnd: 34500000000,
      totalPriceMaxVnd: 72000000000,
      areaMinSqm: 197,
      areaMaxSqm: 325,
      defaultCalcAreaSqm: 220,
      defaultCalcRentVnd: 129000000,
      handover: { tw: '全新頂級成屋（2024 年完工交屋）', cn: '全新顶级现房（2024 年完工交房）', en: 'Ultra-Luxury Ready (2024)', vi: 'Đã bàn giao (Ở ngay)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '1 棟 26 層・僅 88 戶・2024 已交屋', cn: '1 栋 26 层・仅 88 户・2024 已交房', en: 'DEFINE by CapitaLand — CapitaLand × Thiên Đức' },
      unitTypes: { tw: '3 房空中花園・4 房私人泳池・Penthouse', cn: '3 房空中花园・4 房私人泳池・Penthouse', en: '197㎡ ～ 325㎡（Penthouse 570㎡）', vi: '3PN · 4PN · Penthouse' },
      areaRangeText: '197㎡ ～ 325㎡（Penthouse 570㎡）',
      pricePerSqmText: { tw: '約 16000 – 21500+ 萬越盾 / ㎡', cn: '约 16000 – 21500+ 万越盾 / ㎡', en: 'Approx. 180M VND / sqm', vi: '~180 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 345 億 ～ 720 億越南盾', cn: '约 345 亿 ～ 720 亿越南盾', en: '34.5B – 72B VND', vi: '~34.5 – 72 Tỷ VNĐ' },
      tags: {
        tw: ['全棟限量僅88戶', '4房陽台私人泳池', '100%私人電梯', '越南首座超跑停車塔'],
        cn: ['全栋限量仅88户', '4房阳台私人泳池', '100%私人电梯', '越南首座超跑停车塔'],
        en: ['Ready to Move', 'CapitaLand × Thiên Đức', 'District 2'],
        vi: ['Đã bàn giao', 'CapitaLand × Thiên Đức', 'Quận 2']
      },
      summary: {
        tw: '新加坡凱德集團於胡志明打造的最高殿堂級傳世鉅作！獨棟 26 層僅限量 88 戶（一層僅 4 戶），靈感源自摩納哥蒙地卡羅，3 房附空中花園、4 房更直接內建陽台私人泳池，並創越南首例導入全自動超跑停車庫，2024 年已交屋。',
        cn: '新加坡凱德集团於胡志明打造的最高殿堂级傳世鉅作！独栋 26 层仅限量 88 户（一层仅 4 户），靈感源自摩納哥蒙地卡羅，3 房附空中花园、4 房更直接内建阳台私人泳池，並創越南首例導入全自动超跑停车庫，2024 年已交房。',
        en: 'DEFINE by CapitaLand by CapitaLand × Thiên Đức in District 2, HCMC.',
        vi: 'DEFINE by CapitaLand — Chủ đầu tư CapitaLand × Thiên Đức tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/define/hero.png', caption: { tw: 'DEFINE 限量 88 戶獨棟外觀', cn: 'DEFINE 限量 88 户独栋外观', en: 'DEFINE by CapitaLand' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'sunwah-pearl',
      cityId: 'hcmc',
      zoneId: 'binhthanh',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '💎 Sunwah Pearl', cn: '💎 Sunwah Pearl', en: '💎 Sunwah Pearl', vi: '💎 Sunwah Pearl' },
      name: {
        tw: 'Sunwah Pearl（香港新華集團・西貢河＆守添一橋旁頂級成屋）',
        cn: 'Sunwah Pearl（香港新华集团・西贡河＆守添一桥旁顶级现房）',
        en: 'Sunwah Pearl',
        vi: 'Sunwah Pearl'
      },
      developer: 'Sunwah Group（香港新華集團）',
      district: { tw: '平盛郡', cn: '平盛郡', en: 'Binh Thanh', vi: 'Q. Bình Thạnh' },
      locationText: {
        tw: '胡志明市・平盛郡・90 阮友景大道・守添一橋旁臨河三塔',
        cn: '胡志明市・平盛郡・90 阮友景大道・守添一桥旁臨河三塔',
        en: 'Sunwah Pearl - 90 Nguyen Huu Canh, Binh Thanh, HCMC',
        vi: 'Sunwah Pearl - 90 Nguyen Huu Canh, Binh Thanh, HCMC'
      },
      lat: 10.788255,
      lng: 106.717986,
      mapsUrl: 'https://maps.app.goo.gl/VVz5pCBFRtW8EKVA8',
      embedDetailUrl: './projects/sunwah-pearl.html?embed=1',
      detailPageUrl: './projects/sunwah-pearl.html',
      unitPriceVnd: 175000000,
      totalPriceMinVnd: 7900000000,
      totalPriceMaxVnd: 31500000000,
      areaMinSqm: 52,
      areaMaxSqm: 133,
      defaultCalcAreaSqm: 95,
      defaultCalcRentVnd: 38000000,
      handover: { tw: '成熟頂級成屋（2021 交屋・備受港台客愛戴）', cn: '成熟顶级现房（2021 交房・备受港台客爱戴）', en: 'Luxury Ready (Handed Over 2021)', vi: 'Đã bàn giao (Ở ngay)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '3 棟（45–50F）・約 1,342 戶成屋', cn: '3 栋（45–50F）・约 1,342 户现房', en: 'Sunwah Pearl — Sunwah Group' },
      unitTypes: { tw: '1 房 ～ 3 房／Duplex 河景戶', cn: '1 房 ～ 3 房／Duplex 河景户', en: '52㎡ ～ 133㎡', vi: '1PN – 3PN / Duplex' },
      areaRangeText: '52㎡ ～ 133㎡',
      pricePerSqmText: { tw: '約 14500 – 23000 萬越盾 / ㎡', cn: '约 14500 – 23000 万越盾 / ㎡', en: 'Approx. 175M VND / sqm', vi: '~175 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 79 億 ～ 315 億越南盾', cn: '约 79 亿 ～ 315 亿越南盾', en: '7.9B – 31.5B VND', vi: '~7.9 – 31.5 Tỷ VNĐ' },
      tags: {
        tw: ['香港新華精工', '守添一橋旁3分進一郡', '永久無遮蔽河景', '1000㎡河景泳池'],
        cn: ['香港新华精工', '守添一桥旁3分进一郡', '永久无遮蔽河景', '1000㎡河景泳池'],
        en: ['Ready to Move', 'Sunwah Group', 'Binh Thanh'],
        vi: ['Đã bàn giao', 'Sunwah Group', 'Q. Bình Thạnh']
      },
      summary: {
        tw: '香港 60 年財團 Sunwah Group（新華集團）繼 Saigon Pearl 後傾力打造的頂級河岸旗艦！坐落阮友景大道 90 號、守添一橋旁，White House、Silver House、Golden House 三棟 45–50 層直望第一郡與守添全景，已完工交屋。',
        cn: '香港 60 年財团 Sunwah Group（新华集团）繼 Saigon Pearl 後傾力打造的顶级河岸旗艦！坐落阮友景大道 90 号、守添一桥旁，White House、Silver House、Golden House 三栋 45–50 层直望第一郡与守添全景，已完工交房。',
        en: 'Sunwah Pearl by Sunwah Group in Binh Thanh, HCMC.',
        vi: 'Sunwah Pearl — Chủ đầu tư Sunwah Group tại Q. Bình Thạnh, TP.HCM.'
      },
      images: [
        { src: './assets/projects/sunwah-pearl/hero.jpg', caption: { tw: 'Sunwah Pearl 西貢河岸全景', cn: 'Sunwah Pearl 西贡河岸全景', en: 'Sunwah Pearl' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'vinhomes-golden-river',
      cityId: 'hcmc',
      zoneId: 'q1',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🌟 Vinhomes 巴松一郡', cn: '🌟 Vinhomes 巴松一郡', en: '🌟 Vinhomes Ba Son Q.1', vi: '🌟 Vinhomes Ba Son Q.1' },
      name: {
        tw: 'Vinhomes Golden River（第一郡巴松河岸・地鐵直通成屋大城）',
        cn: 'Vinhomes Golden River（第一郡巴松河岸・地铁直通现房大城）',
        en: 'Vinhomes Golden River (Ba Son)',
        vi: 'Vinhomes Golden River (Ba Son)'
      },
      developer: 'Vinhomes (Vingroup)',
      district: { tw: '第一郡', cn: '第一郡', en: 'District 1', vi: 'Quận 1' },
      locationText: {
        tw: '胡志明市・第一郡・第 1 郡孫德勝街 2 號・巴松河岸＆捷運巴松站',
        cn: '胡志明市・第一郡・第 1 郡孫德勝街 2 号・巴松河岸＆地铁巴松站',
        en: 'Vinhomes Golden River - Ba Son District 1, District 1, HCMC',
        vi: 'Vinhomes Golden River - Ba Son District 1, District 1, HCMC'
      },
      lat: 10.786291,
      lng: 106.710568,
      mapsUrl: 'https://maps.app.goo.gl/X9KV7Zy46RFTC6Dx6',
      embedDetailUrl: './projects/vinhomes-golden-river.html?embed=1',
      detailPageUrl: './projects/vinhomes-golden-river.html',
      unitPriceVnd: 190000000,
      totalPriceMinVnd: 7500000000,
      totalPriceMaxVnd: 36000000000,
      areaMinSqm: 46,
      areaMaxSqm: 160,
      defaultCalcAreaSqm: 78,
      defaultCalcRentVnd: 33500000,
      handover: { tw: '成熟指標成屋（已全面營運・陸續核發粉紅書）', cn: '成熟指标现房（已全面运营・陆续核发粉红书）', en: 'Mature Ready (District 1 Ba Son)', vi: 'Đã bàn giao (Ở ngay)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: 'Aqua 1–4・Lux 6・Vinschool・捷運巴松站', cn: 'Aqua 1–4・Lux 6・Vinschool・地铁巴松站', en: 'Vinhomes Golden River (Ba Son) — Vinhomes (Vingroup)' },
      unitTypes: { tw: '1 房 ～ 4 房／Officetel／別墅', cn: '1 房 ～ 4 房／Officetel／别墅', en: '46㎡ ～ 160㎡', vi: '1PN – 4PN / Officetel / Biệt thự' },
      areaRangeText: '46㎡ ～ 160㎡',
      pricePerSqmText: { tw: '約 15000 – 23000 萬越盾 / ㎡', cn: '约 15000 – 23000 万越盾 / ㎡', en: 'Approx. 190M VND / sqm', vi: '~190 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 75 億 ～ 360 億越南盾', cn: '约 75 亿 ～ 360 亿越南盾', en: '7.5B – 36B VND', vi: '~7.5 – 36 Tỷ VNĐ' },
      tags: {
        tw: ['第一郡絕版河岸', '捷運巴松站園區內', '鄰近萬豪Grand Marina', 'Vinschool校園內'],
        cn: ['第一郡絕版河岸', '地铁巴松站园区内', '邻近万豪Grand Marina', 'Vinschool校园内'],
        en: ['Ready to Move', 'Vinhomes (Vingroup)', 'District 1'],
        vi: ['Đã bàn giao', 'Vinhomes (Vingroup)', 'Quận 1']
      },
      summary: {
        tw: '胡志明市第一郡核心唯一 25.3 公頃臨河生態大城！坐落孫德勝大道 2 號（緊鄰 Grand Marina 萬豪豪宅），Aqua 1–4 與 Lux 6 五棟全玻璃帷幕成屋坐擁西貢河與動物園綠海，捷運 1 號線巴松站就在園區內。',
        cn: '胡志明市第一郡核心唯一 25.3 公頃臨河生态大城！坐落孫德勝大道 2 号（紧邻 Grand Marina 万豪豪宅），Aqua 1–4 与 Lux 6 五栋全玻璃帷幕现房坐拥西贡河与动物园绿海，地铁 1 号线巴松站就在园区内。',
        en: 'Vinhomes Golden River (Ba Son) by Vinhomes (Vingroup) in District 1, HCMC.',
        vi: 'Vinhomes Golden River (Ba Son) — Chủ đầu tư Vinhomes (Vingroup) tại Quận 1, TP.HCM.'
      },
      images: [
        { src: './assets/projects/vinhomes-golden-river/hero.jpg', caption: { tw: 'Vinhomes Golden River 第一郡巴松', cn: 'Vinhomes Golden River 第一郡巴松', en: 'Vinhomes Golden River (Ba Son)' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'the-marq',
      cityId: 'hcmc',
      zoneId: 'q1',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '👑 The MarQ 一郡', cn: '👑 The MarQ 一郡', en: '👑 The MarQ Q.1', vi: '👑 The MarQ Q.1' },
      name: {
        tw: 'The MarQ（香港置地第一郡多高坊・頂樓空中泳池奢華成屋）',
        cn: 'The MarQ（香港置地第一郡多高坊・顶楼空中泳池奢华现房）',
        en: 'The MarQ District 1',
        vi: 'The MarQ District 1'
      },
      developer: 'Hongkong Land（香港置地）× An Khang',
      district: { tw: '第一郡', cn: '第一郡', en: 'District 1', vi: 'Quận 1' },
      locationText: {
        tw: '胡志明市・第一郡・第 1 郡阮廷沼街 29B・香港置地已發粉紅書',
        cn: '胡志明市・第一郡・第 1 郡阮廷沼街 29B・香港置地已发粉红书',
        en: 'The MarQ - 29B Nguyen Dinh Chieu District 1, District 1, HCMC',
        vi: 'The MarQ - 29B Nguyen Dinh Chieu District 1, District 1, HCMC'
      },
      lat: 10.787393,
      lng: 106.698845,
      mapsUrl: 'https://maps.app.goo.gl/5SAF47eEY8dMzbtK9',
      embedDetailUrl: './projects/the-marq.html?embed=1',
      detailPageUrl: './projects/the-marq.html',
      unitPriceVnd: 220000000,
      totalPriceMinVnd: 9500000000,
      totalPriceMaxVnd: 36000000000,
      areaMinSqm: 45,
      areaMaxSqm: 146,
      defaultCalcAreaSqm: 78,
      defaultCalcRentVnd: 45000000,
      handover: { tw: '頂級成屋（2022 交屋・全面核發粉紅書）', cn: '顶级现房（2022 交房・全面核发粉红书）', en: 'Luxury Ready (Pink Book Issued)', vi: 'Đã bàn giao (Có Sổ Hồng)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '2 棟 26 層・515 戶・已發粉紅書', cn: '2 栋 26 层・515 户・已发粉红书', en: 'The MarQ District 1 — Hongkong Land× An Khang' },
      unitTypes: { tw: '1 房 ～ 4 房（3–4 房私人電梯）', cn: '1 房 ～ 4 房（3–4 房私人电梯）', en: '45㎡ ～ 146㎡', vi: '1PN – 4PN（3–4PN）' },
      areaRangeText: '45㎡ ～ 146㎡',
      pricePerSqmText: { tw: '約 19500 – 25500 萬越盾 / ㎡', cn: '约 19500 – 25500 万越盾 / ㎡', en: 'Approx. 220M VND / sqm', vi: '~220 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 95 億 ～ 360 億越南盾', cn: '约 95 亿 ～ 360 亿越南盾', en: '9.5B – 36B VND', vi: '~9.5 – 36 Tỷ VNĐ' },
      tags: {
        tw: ['香港置地百年工藝', '第一郡領事館核心', '已核發粉紅書', '頂樓Sky Club泳池'],
        cn: ['香港置地百年工艺', '第一郡領事馆核心', '已核发粉红书', '顶楼Sky Club泳池'],
        en: ['Ready · Pink Book', 'Hongkong Land× An Khang', 'District 1'],
        vi: ['Đã bàn giao · Sổ Hồng', 'Hongkong Land× An Khang', 'Quận 1']
      },
      summary: {
        tw: '百年香港頂級地產巨擘 Hongkong Land（香港置地）在胡志明第一郡核心門牌 29B 阮廷沼街打造的低調奢華傑作！雙塔 26 層共 515 戶，緊鄰各國領事館區，已全面完工交屋並核發粉紅書。',
        cn: '百年香港顶级地产巨擘 Hongkong Land（香港置地）在胡志明第一郡核心门牌 29B 阮廷沼街打造的低調奢华傑作！双塔 26 层共 515 户，紧邻各国領事馆区，已全面完工交房並核发粉红书。',
        en: 'The MarQ District 1 by Hongkong Land× An Khang in District 1, HCMC.',
        vi: 'The MarQ District 1 — Chủ đầu tư Hongkong Land× An Khang tại Quận 1, TP.HCM.'
      },
      images: [
        { src: './assets/projects/the-marq/hero.jpg', caption: { tw: 'The MarQ 第一郡香港置地豪宅', cn: 'The MarQ 第一郡香港置地豪宅', en: 'The MarQ District 1' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'thao-dien-pearl',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: false,
      isFlagship: true,
      pinLabel: { tw: '🚇 草田珍珠 Pearl', cn: '🚇 草田珍珠 Pearl', en: '🚇 Thảo Điền Pearl', vi: '🚇 Thảo Điền Pearl' },
      name: {
        tw: 'Thảo Điền Pearl（草田珍珠・天橋直通捷運草田站成屋）',
        cn: 'Thảo Điền Pearl（草田珍珠・天桥直通地铁草田站现房）',
        en: 'Thao Dien Pearl',
        vi: 'Thao Dien Pearl'
      },
      developer: 'SSG Group',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・12 國香街・天橋直連捷運 1 號線草田站',
        cn: '胡志明市・第二郡・12 国香街・天桥直连地铁 1 号线草田站',
        en: 'Thao Dien Pearl - 12 Quoc Huong, District 2, HCMC',
        vi: 'Thao Dien Pearl - 12 Quoc Huong, District 2, HCMC'
      },
      lat: 10.801492,
      lng: 106.733181,
      mapsUrl: 'https://maps.app.goo.gl/3rGuATJdRPWKu8ZJA',
      embedDetailUrl: './projects/thao-dien-pearl.html?embed=1',
      detailPageUrl: './projects/thao-dien-pearl.html',
      unitPriceVnd: 102000000,
      totalPriceMinVnd: 9000000000,
      totalPriceMaxVnd: 15000000000,
      areaMinSqm: 95,
      areaMaxSqm: 136,
      defaultCalcAreaSqm: 105,
      defaultCalcRentVnd: 27000000,
      handover: { tw: '成熟成屋（已核發粉紅書・捷運通車受惠）', cn: '成熟现房（已核发粉红书・捷运通车受惠）', en: 'Mature Ready (Direct Metro Link)', vi: 'Đã bàn giao (Ở ngay)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '2 棟 33 層・466 戶・已發粉紅書', cn: '2 栋 33 层・466 户・已发粉红书', en: 'Thao Dien Pearl — SSG Group' },
      unitTypes: { tw: '大 2 房（95–122㎡）・大 3 房（132–136㎡）', cn: '大 2 房（95–122㎡）・大 3 房（132–136㎡）', en: '95㎡ ～ 136㎡', vi: '2PN（95–122㎡） · 3PN（132–136㎡）' },
      areaRangeText: '95㎡ ～ 136㎡',
      pricePerSqmText: { tw: '約 9000 – 11500 萬越盾 / ㎡', cn: '约 9000 – 11500 万越盾 / ㎡', en: 'Approx. 102M VND / sqm', vi: '~102 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 90 億 ～ 150 億越南盾', cn: '约 90 亿 ～ 150 亿越南盾', en: '9B – 15B VND', vi: '~9 – 15 Tỷ VNĐ' },
      tags: {
        tw: ['直連捷運草田站', '草田最低單價', '樓下商場影城超市', '已核發粉紅書'],
        cn: ['直连地铁草田站', '草田最低单价', '楼下商场影城超市', '已核发粉红书'],
        en: ['Ready to Move', 'SSG Group', 'District 2'],
        vi: ['Đã bàn giao', 'SSG Group', 'Quận 2']
      },
      summary: {
        tw: '坐落草田富人區最熱鬧的國香街 12 號門戶！擁有胡志明極罕見的「專屬天橋直通捷運 1 號線草田站（Thảo Điền）」優勢，樓下就是購物商場、超市與電影院，大坪數 95–136㎡ 且單價不到周邊新案六折！',
        cn: '坐落草田富人区最热鬧的国香街 12 号门户！拥有胡志明极罕見的「专属天桥直通地铁 1 号线草田站（Thảo Điền）」优势，楼下就是購物商场、超市与电影院，大坪数 95–136㎡ 且单价不到周边新案六折！',
        en: 'Thao Dien Pearl by SSG Group in District 2, HCMC.',
        vi: 'Thao Dien Pearl — Chủ đầu tư SSG Group tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/thao-dien-pearl/hero.jpg', caption: { tw: 'Thảo Điền Pearl 捷運直通成屋', cn: 'Thảo Điền Pearl 地铁直通现房', en: 'Thao Dien Pearl' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'masteri-thao-dien',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🛍️ Masteri 草田', cn: '🛍️ Masteri 草田', en: '🛍️ Masteri Thảo Điền', vi: '🛍️ Masteri Thảo Điền' },
      name: {
        tw: 'Masteri Thảo Điền（草田最強人流成屋・Vincom 商場＋捷運安富站直通）',
        cn: 'Masteri Thảo Điền（草田最強人流现房・Vincom 商场＋地铁安富站直通）',
        en: 'Masteri Thao Dien',
        vi: 'Masteri Thao Dien'
      },
      developer: 'Masterise Homes®',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・159 武元甲大道・Vincom 商場＋捷運安富站旁',
        cn: '胡志明市・第二郡・159 武元甲大道・Vincom 商场＋地铁安富站旁',
        en: 'Masteri Thao Dien - District 2, District 2, HCMC',
        vi: 'Masteri Thao Dien - District 2, District 2, HCMC'
      },
      lat: 10.802273,
      lng: 106.741039,
      mapsUrl: 'https://maps.app.goo.gl/Q2Nra22qXeft6TPX8',
      embedDetailUrl: './projects/masteri-thao-dien.html?embed=1',
      detailPageUrl: './projects/masteri-thao-dien.html',
      unitPriceVnd: 110000000,
      totalPriceMinVnd: 5200000000,
      totalPriceMaxVnd: 19500000000,
      areaMinSqm: 45,
      areaMaxSqm: 148,
      defaultCalcAreaSqm: 68,
      defaultCalcRentVnd: 23500000,
      handover: { tw: '超成熟成屋（全面粉紅書・成交最熱絡）', cn: '超成熟现房（全面粉红书・成交最热络）', en: 'Mature Ready (Top Liquidity)', vi: 'Đã bàn giao (Ở ngay)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '5 棟（41–45F）・逾 3,000 戶・粉紅書', cn: '5 栋（41–45F）・逾 3,000 户・粉红书', en: 'Masteri Thao Dien — Masterise Homes®' },
      unitTypes: { tw: '1 房 ～ 3 房／Duplex／Penthouse', cn: '1 房 ～ 3 房／Duplex／Penthouse', en: '45㎡ ～ 148㎡', vi: '1PN – 3PN / Duplex / Penthouse' },
      areaRangeText: '45㎡ ～ 148㎡',
      pricePerSqmText: { tw: '約 9600 – 12600 萬越盾 / ㎡', cn: '约 9600 – 12600 万越盾 / ㎡', en: 'Approx. 110M VND / sqm', vi: '~110 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 52 億 ～ 195 億越南盾', cn: '约 52 亿 ～ 195 亿越南盾', en: '5.2B – 19.5B VND', vi: '~5.2 – 19.5 Tỷ VNĐ' },
      tags: {
        tw: ['正對捷運安富站', '樓下Vincom大商場', '草田成交量冠軍', '已核發粉紅書'],
        cn: ['正对地铁安富站', '楼下Vincom大商场', '草田成交量冠軍', '已核发粉红书'],
        en: ['Ready to Move', 'Masterise Homes®', 'District 2'],
        vi: ['Đã bàn giao', 'Masterise Homes®', 'Quận 2']
      },
      summary: {
        tw: 'Masterise Homes 打響全越南名號的經典起家旗艦！8 公頃大基地、5 棟 41–45 層高塔（T1–T5）直接結合 Vincom Mega Mall 草田旗艦商場並正對 捷運 1 號線安富站，是胡志明二手買賣與出租成交量最龐大的明星社區。',
        cn: 'Masterise Homes 打響全越南名号的经典起家旗艦！8 公頃大基地、5 栋 41–45 层高塔（T1–T5）直接結合 Vincom Mega Mall 草田旗艦商场並正对 地铁 1 号线安富站，是胡志明二手买卖与出租成交量最龐大的明星社区。',
        en: 'Masteri Thao Dien by Masterise Homes® in District 2, HCMC.',
        vi: 'Masteri Thao Dien — Chủ đầu tư Masterise Homes® tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/masteri-thao-dien/hero.jpg', caption: { tw: 'Masteri Thảo Điền 五塔與商場', cn: 'Masteri Thảo Điền 五塔与商场', en: 'Masteri Thao Dien' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'masteri-an-phu',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: false,
      isFlagship: true,
      pinLabel: { tw: '🏡 Masteri 安富', cn: '🏡 Masteri 安富', en: '🏡 Masteri An Phú', vi: '🏡 Masteri An Phú' },
      name: {
        tw: 'Masteri An Phú（安富雙塔精品成屋・緊鄰捷運安富站與草田）',
        cn: 'Masteri An Phú（安富双塔精品现房・紧邻地铁安富站与草田）',
        en: 'Masteri An Phu',
        vi: 'Masteri An Phu'
      },
      developer: 'Masterise Homes®',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・179 武元甲大道・捷運安富站旁精巧雙塔',
        cn: '胡志明市・第二郡・179 武元甲大道・地铁安富站旁精巧双塔',
        en: 'Masteri An Phu - 179 Vo Nguyen Giap, District 2, HCMC',
        vi: 'Masteri An Phu - 179 Vo Nguyen Giap, District 2, HCMC'
      },
      lat: 10.803581,
      lng: 106.747109,
      mapsUrl: 'https://maps.app.goo.gl/xkD6DKPKqjLSK7Ci9',
      embedDetailUrl: './projects/masteri-an-phu.html?embed=1',
      detailPageUrl: './projects/masteri-an-phu.html',
      unitPriceVnd: 102000000,
      totalPriceMinVnd: 5200000000,
      totalPriceMaxVnd: 12000000000,
      areaMinSqm: 48,
      areaMaxSqm: 100,
      defaultCalcAreaSqm: 70,
      defaultCalcRentVnd: 22500000,
      handover: { tw: '成熟成屋（2019 交屋・社區單純靜謐）', cn: '成熟现房（2019 交房・社区单纯静谧）', en: 'Mature Ready (Handed Over 2019)', vi: 'Đã bàn giao (Ở ngay)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '2 棟 33 層・1,100 戶・近捷運安富站', cn: '2 栋 33 层・1,100 户・近地铁安富站', en: 'Masteri An Phu — Masterise Homes®' },
      unitTypes: { tw: '1 房 ～ 3 房／Penthouse', cn: '1 房 ～ 3 房／Penthouse', en: '48㎡ ～ 100㎡', vi: '1PN – 3PN / Penthouse' },
      areaRangeText: '48㎡ ～ 100㎡',
      pricePerSqmText: { tw: '約 9200 – 12000 萬越盾 / ㎡', cn: '约 9200 – 12000 万越盾 / ㎡', en: 'Approx. 102M VND / sqm', vi: '~102 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 52 億 ～ 120 億越南盾', cn: '约 52 亿 ～ 120 亿越南盾', en: '5.2B – 12B VND', vi: '~5.2 – 12 Tỷ VNĐ' },
      tags: {
        tw: ['草田安富最親民', '步行3分捷運安富站', '雙塔單純靜謐', '高投報收租優選'],
        cn: ['草田安富最亲民', '步行3分地铁安富站', '双塔单純静谧', '高投报收租优选'],
        en: ['Ready to Move', 'Masterise Homes®', 'District 2'],
        vi: ['Đã bàn giao', 'Masterise Homes®', 'Quận 2']
      },
      summary: {
        tw: '緊鄰 Masteri Thảo Điền 與 LUMIÈRE Riverside 的精巧雙塔成屋！由 Masterise Homes 打造 Rio 與 Sol 兩棟 33 層高塔（約 1,100 戶），步行 3 分鐘即達捷運 1 號線安富站與 Vincom 商場，單價卻是全草田安富軸線最親民！',
        cn: '紧邻 Masteri Thảo Điền 与 LUMIÈRE Riverside 的精巧双塔现房！由 Masterise Homes 打造 Rio 与 Sol 兩栋 33 层高塔（约 1,100 户），步行 3 分鐘即达地铁 1 号线安富站与 Vincom 商场，单价卻是全草田安富軸线最亲民！',
        en: 'Masteri An Phu by Masterise Homes® in District 2, HCMC.',
        vi: 'Masteri An Phu — Chủ đầu tư Masterise Homes® tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/masteri-an-phu/hero.jpg', caption: { tw: 'Masteri An Phú 安富精品雙塔', cn: 'Masteri An Phú 安富精品双塔', en: 'Masteri An Phu' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'gateway-thao-dien',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '✨ Gateway 草田', cn: '✨ Gateway 草田', en: '✨ Gateway Thảo Điền', vi: '✨ Gateway Thảo Điền' },
      name: {
        tw: 'Gateway Thảo Điền（山金地產草田核心精品豪宅・已發粉紅書）',
        cn: 'Gateway Thảo Điền（山金地产草田核心精品豪宅・已发粉红书）',
        en: 'Gateway Thao Dien',
        vi: 'Gateway Thao Dien'
      },
      developer: 'SonKim Land × Hamon Developments',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・草田黎尺街 2 號・山金地產精品粉紅書豪宅',
        cn: '胡志明市・第二郡・草田黎尺街 2 号・山金地产精品粉红书豪宅',
        en: 'Gateway Thao Dien - 2 Le Thuoc, District 2, HCMC',
        vi: 'Gateway Thao Dien - 2 Le Thuoc, District 2, HCMC'
      },
      lat: 10.803467,
      lng: 106.746046,
      mapsUrl: 'https://maps.app.goo.gl/gWxpbWL6mYxYbq6CA',
      embedDetailUrl: './projects/gateway-thao-dien.html?embed=1',
      detailPageUrl: './projects/gateway-thao-dien.html',
      unitPriceVnd: 115000000,
      totalPriceMinVnd: 5500000000,
      totalPriceMaxVnd: 21000000000,
      areaMinSqm: 51,
      areaMaxSqm: 143,
      defaultCalcAreaSqm: 92,
      defaultCalcRentVnd: 37500000,
      handover: { tw: '成熟精品成屋（已核發粉紅書）', cn: '成熟精品现房（已核发粉红书）', en: 'Luxury Ready (Pink Book Issued)', vi: 'Đã bàn giao (Có Sổ Hồng)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '2 棟住宅（36–42F）・439 戶・粉紅書', cn: '2 栋住宅（36–42F）・439 户・粉红书', en: 'Gateway Thao Dien — SonKim Land × Hamon Developments' },
      unitTypes: { tw: '1 房 ～ 4 房／Garden Villa／Sky Villa', cn: '1 房 ～ 4 房／Garden Villa／Sky Villa', en: '51㎡ ～ 143㎡', vi: '1PN – 4PN / Garden Villa / Sky Villa' },
      areaRangeText: '51㎡ ～ 143㎡',
      pricePerSqmText: { tw: '約 9500 – 13000 萬越盾 / ㎡', cn: '约 9500 – 13000 万越盾 / ㎡', en: 'Approx. 115M VND / sqm', vi: '~115 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 55 億 ～ 210 億越南盾', cn: '约 55 亿 ～ 210 亿越南盾', en: '5.5B – 21B VND', vi: '~5.5 – 21 Tỷ VNĐ' },
      tags: {
        tw: ['山金地產品質保證', '草田核心靜謐巷', '已核發粉紅書', '近捷運安富站'],
        cn: ['山金地产品质保证', '草田核心静谧巷', '已核发粉红书', '近地铁安富站'],
        en: ['Ready · Pink Book', 'SonKim Land', 'District 2'],
        vi: ['Đã bàn giao · Sổ Hồng', 'SonKim Land', 'Quận 2']
      },
      summary: {
        tw: '由頂級豪宅開發商 SonKim Land（Metropole 開發商）攜手英國 Hamon 打造的草田指標名邸！規劃 Madison（36F）與 Aspen（42F）雙住宅塔＋Berkley 服務公寓（共 439 戶住宅），大面玻璃景觀與歐式美學深受外派高管喜愛，已核發粉紅書。',
        cn: '由顶级豪宅开发商 SonKim Land（Metropole 开发商）攜手英国 Hamon 打造的草田指标名邸！规划 Madison（36F）与 Aspen（42F）双住宅塔＋Berkley 服务公寓（共 439 户住宅），大面玻璃景观与欧式美学深受外派高管喜愛，已核发粉红书。',
        en: 'Gateway Thao Dien by SonKim Land × Hamon Developments in District 2, HCMC.',
        vi: 'Gateway Thao Dien — Chủ đầu tư SonKim Land × Hamon Developments tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/gateway-thao-dien/hero.jpg', caption: { tw: 'Gateway Thảo Điền 雙塔外觀', cn: 'Gateway Thảo Điền 双塔外观', en: 'Gateway Thao Dien' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'the-vista-an-phu',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: false,
      isFlagship: true,
      pinLabel: { tw: '🌿 The Vista 安富', cn: '🌿 The Vista 安富', en: '🌿 The Vista An Phú', vi: '🌿 The Vista An Phú' },
      name: {
        tw: 'The Vista An Phú（凱德安富大坪數經典成屋・捷運安富站旁）',
        cn: 'The Vista An Phú（凱德安富大坪数经典现房・地铁安富站旁）',
        en: 'The Vista An Phu',
        vi: 'The Vista An Phu'
      },
      developer: 'CapitaLand（新加坡凱德集團）',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・628C 武元甲大道・凱德大坪數經典社區',
        cn: '胡志明市・第二郡・628C 武元甲大道・凱德大坪数经典社区',
        en: 'The Vista An Phu - 628C Vo Nguyen Giap, District 2, HCMC',
        vi: 'The Vista An Phu - 628C Vo Nguyen Giap, District 2, HCMC'
      },
      lat: 10.805321,
      lng: 106.751137,
      mapsUrl: 'https://maps.app.goo.gl/zytdEcTbgdezhkB77',
      embedDetailUrl: './projects/the-vista-an-phu.html?embed=1',
      detailPageUrl: './projects/the-vista-an-phu.html',
      unitPriceVnd: 90000000,
      totalPriceMinVnd: 8300000000,
      totalPriceMaxVnd: 18500000000,
      areaMinSqm: 101,
      areaMaxSqm: 173,
      defaultCalcAreaSqm: 101,
      defaultCalcRentVnd: 29000000,
      handover: { tw: '成熟經典成屋（全面粉紅書・大坪數）', cn: '成熟经典现房（全面粉红书・大坪数）', en: 'Mature Ready (Spacious Layouts)', vi: 'Đã bàn giao (Ở ngay)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '5 棟 28 層・750 戶・全面粉紅書', cn: '5 栋 28 层・750 户・全面粉红书', en: 'The Vista An Phu — CapitaLand' },
      unitTypes: { tw: '大 2 房（101㎡）・大 3 房（135–142㎡）・4 房', cn: '大 2 房（101㎡）・大 3 房（135–142㎡）・4 房', en: '101㎡ ～ 173㎡', vi: '2PN（101㎡） · 3PN（135–142㎡） · 4PN' },
      areaRangeText: '101㎡ ～ 173㎡',
      pricePerSqmText: { tw: '約 7500 – 9800 萬越盾 / ㎡', cn: '约 7500 – 9800 万越盾 / ㎡', en: 'Approx. 90M VND / sqm', vi: '~90 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 83 億 ～ 185 億越南盾', cn: '约 83 亿 ～ 185 亿越南盾', en: '8.3B – 18.5B VND', vi: '~8.3 – 18.5 Tỷ VNĐ' },
      tags: {
        tw: ['101㎡起超大格局', '凱德新加坡精工', '全面核發粉紅書', '近捷運安富站'],
        cn: ['101㎡起超大格局', '凱德新加坡精工', '全面核发粉红书', '近地铁安富站'],
        en: ['Ready to Move', 'CapitaLand', 'District 2'],
        vi: ['Đã bàn giao', 'CapitaLand', 'Quận 2']
      },
      summary: {
        tw: '新加坡凱德（CapitaLand）進軍胡志明市的開山代表作！5 棟 28 層共 750 戶（另含 Somerset Vista 服務公寓），每戶從 101㎡ 大兩房起跳，配 50m 泳池、網球場與樓下 Vista Walk 商場，全區已核發粉紅書，單價極具親和力。',
        cn: '新加坡凱德（CapitaLand）进軍胡志明市的开山代表作！5 栋 28 层共 750 户（另含 Somerset Vista 服务公寓），每户從 101㎡ 大兩房起跳，配 50m 泳池、网球场与楼下 Vista Walk 商场，全区已核发粉红书，单价极具亲和力。',
        en: 'The Vista An Phu by CapitaLand in District 2, HCMC.',
        vi: 'The Vista An Phu — Chủ đầu tư CapitaLand tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/the-vista-an-phu/hero.jpg', caption: { tw: 'The Vista An Phú 凱德經典成屋', cn: 'The Vista An Phú 凱德经典现房', en: 'The Vista An Phu' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'q7-saigon-riverside',
      cityId: 'hcmc',
      zoneId: 'q7',
      status: 'ready',
      featured: false,
      isFlagship: true,
      pinLabel: { tw: '🌊 Q7 Riverside', cn: '🌊 Q7 Riverside', en: '🌊 Q7 Riverside', vi: '🌊 Q7 Riverside' },
      name: {
        tw: 'Q7 Saigon Riverside Complex（第七郡陶智河岸大社區成屋）',
        cn: 'Q7 Saigon Riverside Complex（第七郡陶智河岸大社区现房）',
        en: 'Q7 Saigon Riverside Complex',
        vi: 'Q7 Saigon Riverside Complex'
      },
      developer: 'Hưng Thịnh Land',
      district: { tw: '第七郡', cn: '第七郡', en: 'District 7', vi: 'Quận 7' },
      locationText: {
        tw: '胡志明市・第七郡・第七郡陶智大道 4 號・正臨西貢河寬闊河面',
        cn: '胡志明市・第七郡・第七郡陶智大道 4 号・正臨西贡河宽闊河面',
        en: 'Q7 Saigon Riverside Complex - Dao Tri D7, District 7, HCMC',
        vi: 'Q7 Saigon Riverside Complex - Dao Tri D7, District 7, HCMC'
      },
      lat: 10.722147,
      lng: 106.742245,
      mapsUrl: 'https://maps.app.goo.gl/Ei3gwNG1tXTecqfZ9',
      embedDetailUrl: './projects/q7-saigon-riverside.html?embed=1',
      detailPageUrl: './projects/q7-saigon-riverside.html',
      unitPriceVnd: 54000000,
      totalPriceMinVnd: 2700000000,
      totalPriceMaxVnd: 5400000000,
      areaMinSqm: 53,
      areaMaxSqm: 86,
      defaultCalcAreaSqm: 67,
      defaultCalcRentVnd: 13000000,
      handover: { tw: '成熟人氣成屋（高入住率・外國人友善）', cn: '成熟人气现房（高入住率・外国人友善）', en: 'Mature Ready (High Occupancy)', vi: 'Đã bàn giao (Ở ngay)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '4 棟 34 層（Uranus・Saturn・Mercury・Venus）・3,580 戶', cn: '4 栋 34 层（Uranus・Saturn・Mercury・Venus）・3,580 户', en: 'Q7 Saigon Riverside Complex — Hưng Thịnh Land' },
      unitTypes: { tw: '1 房・2 房・3 房・商業店面', cn: '1 房・2 房・3 房・商业店面', en: '53㎡ ～ 86㎡', vi: '1PN · 2PN · 3PN' },
      areaRangeText: '53㎡ ～ 86㎡',
      pricePerSqmText: { tw: '約 4800 – 6000 萬越盾 / ㎡', cn: '约 4800 – 6000 万越盾 / ㎡', en: 'Approx. 54M VND / sqm', vi: '~54 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 27 億 ～ 54 億越南盾', cn: '约 27 亿 ～ 54 亿越南盾', en: '2.7B – 5.4B VND', vi: '~2.7 – 5.4 Tỷ VNĐ' },
      tags: {
        tw: ['正臨西貢河大河景', '富美興旁一半單價', '50+項中庭公設', '高投報入門首選'],
        cn: ['正臨西贡河大河景', '富美兴旁一半单价', '50+项中庭公设', '高投报入门首选'],
        en: ['Ready to Move', 'Hưng Thịnh Land', 'District 7'],
        vi: ['Đã bàn giao', 'Hưng Thịnh Land', 'Quận 7']
      },
      summary: {
        tw: '第七郡陶智路最具人氣的臨河大社區！佔地 7.52 公頃、規劃 4 棟 34 層高塔，正對 1.5 公里寬闊西貢河灣，坐擁 50+ 項水景廣場與無邊際泳池公設，僅需富美興約一半單價即可入手大河景成屋。',
        cn: '第七郡陶智路最具人气的臨河大社区！佔地 7.52 公頃、规划 4 栋 34 层高塔，正对 1.5 公里宽闊西贡河湾，坐拥 50+ 项水景广场与无边际泳池公设，仅需富美兴约一半单价即可入手大河景现房。',
        en: 'Q7 Saigon Riverside Complex by Hưng Thịnh Land in District 7, HCMC.',
        vi: 'Q7 Saigon Riverside Complex — Chủ đầu tư Hưng Thịnh Land tại Quận 7, TP.HCM.'
      },
      images: [
        { src: './assets/projects/q7-saigon-riverside/hero.webp', caption: { tw: 'Q7 Saigon Riverside 河岸大社區', cn: 'Q7 Saigon Riverside 河岸大社区', en: 'Q7 Saigon Riverside Complex' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'an-gia-riverside',
      cityId: 'hcmc',
      zoneId: 'q7',
      status: 'ready',
      featured: false,
      isFlagship: true,
      pinLabel: { tw: '🌿 An Gia Riverside', cn: '🌿 An Gia Riverside', en: '🌿 An Gia Riverside', vi: '🌿 An Gia Riverside' },
      name: {
        tw: 'An Gia Riverside（安嘉日越合資・246 戶精質粉紅書河景社區）',
        cn: 'An Gia Riverside（安嘉日越合资・246 户精质粉红书河景社区）',
        en: 'An Gia Riverside',
        vi: 'An Gia Riverside'
      },
      developer: 'An Gia × Creed Group (日本)',
      district: { tw: '第七郡', cn: '第七郡', en: 'District 7', vi: 'Quận 7' },
      locationText: {
        tw: '胡志明市・第七郡・第七郡陶智 × 黃晉發交口・低密度粉紅書社區',
        cn: '胡志明市・第七郡・第七郡陶智 × 黃晉发交口・低密度粉红书社区',
        en: 'An Gia Riverside - District 7, District 7, HCMC',
        vi: 'An Gia Riverside - District 7, District 7, HCMC'
      },
      lat: 10.715078,
      lng: 106.742859,
      mapsUrl: 'https://maps.app.goo.gl/oSPhPov6hHtate3j8',
      embedDetailUrl: './projects/an-gia-riverside.html?embed=1',
      detailPageUrl: './projects/an-gia-riverside.html',
      unitPriceVnd: 61000000,
      totalPriceMinVnd: 3300000000,
      totalPriceMaxVnd: 6900000000,
      areaMinSqm: 51,
      areaMaxSqm: 115,
      defaultCalcAreaSqm: 69,
      defaultCalcRentVnd: 13500000,
      handover: { tw: '成熟成屋（已核發粉紅書）', cn: '成熟现房（已核发粉红书）', en: 'Mature Ready (Pink Book Issued)', vi: 'Đã bàn giao (Có Sổ Hồng)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '單棟 25 層・僅 246 戶・已發粉紅書', cn: '单栋 25 层・仅 246 户・已发粉红书', en: 'An Gia Riverside — An Gia × Creed Group' },
      unitTypes: { tw: '2 房・3 房（多為角間雙採光）', cn: '2 房・3 房（多为角間双采光）', en: '51㎡ ～ 115㎡', vi: '2PN · 3PN（）' },
      areaRangeText: '51㎡ ～ 115㎡',
      pricePerSqmText: { tw: '約 6000 – 6300 萬越盾 / ㎡', cn: '约 6000 – 6300 万越盾 / ㎡', en: 'Approx. 61M VND / sqm', vi: '~61 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 33 億 ～ 69 億越南盾', cn: '约 33 亿 ～ 69 亿越南盾', en: '3.3B – 6.9B VND', vi: '~3.3 – 6.9 Tỷ VNĐ' },
      tags: {
        tw: ['已核發粉紅書', '僅246戶超單純', '日本Creed合資', '5分鐘達富美興'],
        cn: ['已核发粉红书', '仅246户超单純', '日本Creed合资', '5分鐘达富美兴'],
        en: ['Ready · Pink Book', 'An Gia × Creed Group', 'District 7'],
        vi: ['Đã bàn giao · Sổ Hồng', 'An Gia × Creed Group', 'Quận 7']
      },
      summary: {
        tw: 'An Gia 與日本 Creed Group 聯手打造的口碑成屋！坐落陶智河岸核心，全棟僅 246 戶超單純規劃、擁 2 樓寬闊景觀泳池與迎賓大廳，已全面核發粉紅書，建築品質與安靜居住氛圍備受肯定。',
        cn: 'An Gia 与日本 Creed Group 联手打造的口碑现房！坐落陶智河岸核心，全栋仅 246 户超单純规划、拥 2 楼宽闊景观泳池与迎賓大厅，已全面核发粉红书，建築品质与安静居住氛圍备受肯定。',
        en: 'An Gia Riverside by An Gia × Creed Group in District 7, HCMC.',
        vi: 'An Gia Riverside — Chủ đầu tư An Gia × Creed Group tại Quận 7, TP.HCM.'
      },
      images: [
        { src: './assets/projects/an-gia-riverside/hero.jpg', caption: { tw: 'An Gia Riverside 精質河景成屋', cn: 'An Gia Riverside 精质河景现房', en: 'An Gia Riverside' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'an-gia-sky89',
      cityId: 'hcmc',
      zoneId: 'q7',
      status: 'ready',
      featured: false,
      isFlagship: true,
      pinLabel: { tw: '✨ An Gia Sky89', cn: '✨ An Gia Sky89', en: '✨ An Gia Sky89', vi: '✨ An Gia Sky89' },
      name: {
        tw: 'An Gia Sky89（第七郡頂樓無邊際泳池＋私人影院旗艦成屋）',
        cn: 'An Gia Sky89（第七郡顶楼无边际泳池＋私人影院旗艦现房）',
        en: 'An Gia Sky89',
        vi: 'An Gia Sky89'
      },
      developer: 'An Gia × Creed Group (日本)',
      district: { tw: '第七郡', cn: '第七郡', en: 'District 7', vi: 'Quận 7' },
      locationText: {
        tw: '胡志明市・第七郡・第七郡陶智 89 號・安嘉系列最頂級旗艦之作',
        cn: '胡志明市・第七郡・第七郡陶智 89 号・安嘉系列最顶级旗艦之作',
        en: 'An Gia Sky89 - 89 Hoang Quoc Viet D7, District 7, HCMC',
        vi: 'An Gia Sky89 - 89 Hoang Quoc Viet D7, District 7, HCMC'
      },
      lat: 10.714576,
      lng: 106.742356,
      mapsUrl: 'https://maps.app.goo.gl/4o9emDmZdyk3ur9e6',
      embedDetailUrl: './projects/an-gia-sky89.html?embed=1',
      detailPageUrl: './projects/an-gia-sky89.html',
      unitPriceVnd: 76000000,
      totalPriceMinVnd: 3950000000,
      totalPriceMaxVnd: 9000000000,
      areaMinSqm: 55,
      areaMaxSqm: 114,
      defaultCalcAreaSqm: 72,
      defaultCalcRentVnd: 16500000,
      handover: { tw: '精品成屋（五星飯店公設・已發粉紅書）', cn: '精品现房（五星酒店公设・已发粉红书）', en: 'Boutique Ready (Pink Book Issued)', vi: 'Đã bàn giao (Có Sổ Hồng)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '35 層・430 戶・已核發粉紅書', cn: '35 层・430 户・已核发粉红书', en: 'An Gia Sky89 — An Gia × Creed Group' },
      unitTypes: { tw: '1 房+・2 房・3 房河景大戶', cn: '1 房+・2 房・3 房河景大户', en: '55㎡ ～ 114㎡', vi: '1PN+ · 2PN · 3PNCăn lớn' },
      areaRangeText: '55㎡ ～ 114㎡',
      pricePerSqmText: { tw: '約 7000 – 8500 萬越盾 / ㎡', cn: '约 7000 – 8500 万越盾 / ㎡', en: 'Approx. 76M VND / sqm', vi: '~76 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 39.5 億 ～ 90 億越南盾', cn: '约 39.5 亿 ～ 90 亿越南盾', en: '3.95B – 9B VND', vi: '~3.95 – 9 Tỷ VNĐ' },
      tags: {
        tw: ['35樓頂樓無邊際泳池', '住戶專屬私人電影院', '五星飯店級迎賓大廳', '已核發粉紅書'],
        cn: ['35楼顶楼无边际泳池', '住户专属私人电影院', '五星飯店级迎賓大厅', '已核发粉红书'],
        en: ['Ready · Pink Book', 'An Gia × Creed Group', 'District 7'],
        vi: ['Đã bàn giao · Sổ Hồng', 'An Gia × Creed Group', 'Quận 7']
      },
      summary: {
        tw: 'An Gia 攜手日本 Creed Group 在第七郡打造的「最高規五星飯店式住宅」！樓高 35 層共 430 戶，配備 400㎡ 豪華五星大廳、私人電影院、KTV 室、水療三溫暖與 35 樓西貢河景無邊際泳池。',
        cn: 'An Gia 攜手日本 Creed Group 在第七郡打造的「最高规五星飯店式住宅」！楼高 35 层共 430 户，配备 400㎡ 豪华五星大厅、私人电影院、KTV 室、水療三温暖与 35 楼西贡河景无边际泳池。',
        en: 'An Gia Sky89 by An Gia × Creed Group in District 7, HCMC.',
        vi: 'An Gia Sky89 — Chủ đầu tư An Gia × Creed Group tại Quận 7, TP.HCM.'
      },
      images: [
        { src: './assets/projects/an-gia-sky89/hero.jpg', caption: { tw: 'An Gia Sky89 頂級公設成屋', cn: 'An Gia Sky89 顶级公设现房', en: 'An Gia Sky89' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'an-gia-river-panorama',
      cityId: 'hcmc',
      zoneId: 'q7',
      status: 'ready',
      featured: false,
      isFlagship: true,
      pinLabel: { tw: '🏊 River Panorama', cn: '🏊 River Panorama', en: '🏊 River Panorama', vi: '🏊 River Panorama' },
      name: {
        tw: 'An Gia River Panorama（135 公尺高空無邊際泳池河景成屋）',
        cn: 'An Gia River Panorama（135 公尺高空无边际泳池河景现房）',
        en: 'An Gia River Panorama',
        vi: 'An Gia River Panorama'
      },
      developer: 'An Gia × Creed Group (日本)',
      district: { tw: '第七郡', cn: '第七郡', en: 'District 7', vi: 'Quận 7' },
      locationText: {
        tw: '胡志明市・第七郡・第七郡黃國越 × 陶智・35 樓超長空中無邊際泳池',
        cn: '胡志明市・第七郡・第七郡黃国越 × 陶智・35 楼超长空中无边际泳池',
        en: 'River Panorama - Hoang Quoc Viet D7, District 7, HCMC',
        vi: 'River Panorama - Hoang Quoc Viet D7, District 7, HCMC'
      },
      lat: 10.715101,
      lng: 106.741396,
      mapsUrl: 'https://maps.app.goo.gl/2a7AV99JnYdc54499',
      embedDetailUrl: './projects/an-gia-river-panorama.html?embed=1',
      detailPageUrl: './projects/an-gia-river-panorama.html',
      unitPriceVnd: 72000000,
      totalPriceMinVnd: 4000000000,
      totalPriceMaxVnd: 7500000000,
      areaMinSqm: 55,
      areaMaxSqm: 114,
      defaultCalcAreaSqm: 65,
      defaultCalcRentVnd: 14500000,
      handover: { tw: '成熟精品成屋（高入住率）', cn: '成熟精品现房（高入住率）', en: 'Mature Ready (High Occupancy)', vi: 'Đã bàn giao (Ở ngay)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '2 棟（RP1・RP2）35 層・1,006 戶', cn: '2 栋（RP1・RP2）35 层・1,006 户', en: 'An Gia River Panorama — An Gia × Creed Group' },
      unitTypes: { tw: '2 房 1 衛・2 房 2 衛・3 房大景觀戶', cn: '2 房 1 卫・2 房 2 卫・3 房大景观户', en: '55㎡ ～ 114㎡', vi: '2PN 1 · 2PN 2 · 3PN' },
      areaRangeText: '55㎡ ～ 114㎡',
      pricePerSqmText: { tw: '約 7000 – 7500 萬越盾 / ㎡', cn: '约 7000 – 7500 万越盾 / ㎡', en: 'Approx. 72M VND / sqm', vi: '~72 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 40 億 ～ 75 億越南盾', cn: '约 40 亿 ～ 75 亿越南盾', en: '4B – 7.5B VND', vi: '~4 – 7.5 Tỷ VNĐ' },
      tags: {
        tw: ['35樓頂樓超長無邊際泳池', '1樓整層開放迎賓水景', '日本Creed合資', '5分鐘達富美興'],
        cn: ['35楼顶楼超长无边际泳池', '1楼整层开放迎賓水景', '日本Creed合资', '5分鐘达富美兴'],
        en: ['Ready to Move', 'An Gia × Creed Group', 'District 7'],
        vi: ['Đã bàn giao', 'An Gia × Creed Group', 'Quận 7']
      },
      summary: {
        tw: '以「新加坡濱海灣金沙式頂樓泳池」爆紅第七郡的質感成屋！由 An Gia × 日本 Creed Group 打造 2 棟 35 層共 1,006 戶，一樓整層捨棄店面改為 3,000㎡ 飯店度假迎賓水景廣場，頂樓坐擁超長面河空中無邊際泳池。',
        cn: '以「新加坡滨海湾金沙式顶楼泳池」爆红第七郡的质感现房！由 An Gia × 日本 Creed Group 打造 2 栋 35 层共 1,006 户，一楼整层捨棄店面改为 3,000㎡ 飯店度假迎賓水景广场，顶楼坐拥超长面河空中无边际泳池。',
        en: 'An Gia River Panorama by An Gia × Creed Group in District 7, HCMC.',
        vi: 'An Gia River Panorama — Chủ đầu tư An Gia × Creed Group tại Quận 7, TP.HCM.'
      },
      images: [
        { src: './assets/projects/an-gia-river-panorama/hero.jpg', caption: { tw: 'An Gia River Panorama 空中泳池宅', cn: 'An Gia River Panorama 空中泳池宅', en: 'An Gia River Panorama' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'midtown-grande',
      cityId: 'hcmc',
      zoneId: 'q7',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🌸 Midtown Grande', cn: '🌸 Midtown Grande', en: '🌸 Midtown Grande', vi: '🌸 Midtown Grande' },
      name: {
        tw: 'Midtown – The Grande（富美興櫻花公園首發日越合資豪宅・M5 棟）',
        cn: 'Midtown – The Grande（富美兴樱花公园首发日越合资豪宅・M5 栋）',
        en: 'Phu My Hung Midtown – The Grande (M5)',
        vi: 'Phu My Hung Midtown – The Grande (M5)'
      },
      developer: '富美興 × 日本三大地產（Daiwa・Nomura・Sumitomo）',
      district: { tw: '第七郡', cn: '第七郡', en: 'District 7', vi: 'Quận 7' },
      locationText: {
        tw: '胡志明市・第七郡・富美興 Midtown M5 棟・櫻花公園北端首發分區',
        cn: '胡志明市・第七郡・富美兴 Midtown M5 栋・樱花公园北端首发分区',
        en: 'The Grande Midtown Phu My Hung, District 7, HCMC',
        vi: 'The Grande Midtown Phu My Hung, District 7, HCMC'
      },
      lat: 10.722691,
      lng: 106.726125,
      mapsUrl: 'https://maps.app.goo.gl/531bkHS4o2sqrUx5A',
      embedDetailUrl: './projects/midtown-grande.html?embed=1',
      detailPageUrl: './projects/midtown-grande.html',
      unitPriceVnd: 105000000,
      totalPriceMinVnd: 6500000000,
      totalPriceMaxVnd: 24000000000,
      areaMinSqm: 69,
      areaMaxSqm: 249,
      defaultCalcAreaSqm: 85,
      defaultCalcRentVnd: 26000000,
      handover: { tw: '頂級成屋（已全面核發粉紅書）', cn: '顶级现房（已全面核发粉红书）', en: 'Luxury Ready (Pink Book Issued)', vi: 'Đã bàn giao (Có Sổ Hồng)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: 'M5 單棟 26 層・僅 309 戶・粉紅書', cn: 'M5 单栋 26 层・仅 309 户・粉红书', en: 'Phu My Hung Midtown – The Grande (M5) — Phú Mỹ Hưng × Daiwa · Nomura · Sumitomo' },
      unitTypes: { tw: '1 房・2 房・3 房・頂樓 Penthouse', cn: '1 房・2 房・3 房・顶楼 Penthouse', en: '69㎡ ～ 249㎡', vi: '1PN · 2PN · 3PN · Penthouse Penthouse' },
      areaRangeText: '69㎡ ～ 249㎡',
      pricePerSqmText: { tw: '約 9500 – 12400 萬越盾 / ㎡', cn: '约 9500 – 12400 万越盾 / ㎡', en: 'Approx. 105M VND / sqm', vi: '~105 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 65 億 ～ 240 億越南盾', cn: '约 65 亿 ～ 240 亿越南盾', en: '6.5B – 24B VND', vi: '~6.5 – 24 Tỷ VNĐ' },
      tags: {
        tw: ['日本三大地產聯手', 'Sakura Park櫻花公園', '已核發粉紅書', '台日韓外派首選'],
        cn: ['日本三大地产联手', 'Sakura Park樱花公园', '已核发粉红书', '台日韩外派首选'],
        en: ['Ready · Pink Book', 'Phú Mỹ Hưng', 'District 7'],
        vi: ['Đã bàn giao · Sổ Hồng', 'Phú Mỹ Hưng', 'Quận 7']
      },
      summary: {
        tw: '胡志明富美興最具代表性的「日本東京中城式」頂級河岸大城！由富美興攜手日本 Daiwa House、Nomura Real Estate、Sumitomo Forestry 聯手打造，The Grande（M5 棟）作為四大分區首發作，樓高 26 層僅 309 戶，下樓即漫步 Sakura Park 櫻花公園，已核發粉紅書。',
        cn: '胡志明富美兴最具代表性的「日本东京中城式」顶级河岸大城！由富美兴攜手日本 Daiwa House、Nomura Real Estate、Sumitomo Forestry 联手打造，The Grande（M5 栋）作为四大分区首发作，楼高 26 层仅 309 户，下楼即漫步 Sakura Park 樱花公园，已核发粉红书。',
        en: 'Phu My Hung Midtown – The Grande (M5) by Phú Mỹ Hưng × Daiwa · Nomura · Sumitomo in District 7, HCMC.',
        vi: 'Phu My Hung Midtown – The Grande (M5) — Chủ đầu tư Phú Mỹ Hưng × Daiwa · Nomura · Sumitomo tại Quận 7, TP.HCM.'
      },
      images: [
        { src: './assets/projects/midtown-grande/hero.jpg', caption: { tw: 'Midtown The Grande M5 建築外觀', cn: 'Midtown The Grande M5 建築外观', en: 'Phu My Hung Midtown – The Grande (M5)' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'midtown-symphony',
      cityId: 'hcmc',
      zoneId: 'q7',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🎼 Midtown Symphony', cn: '🎼 Midtown Symphony', en: '🎼 Midtown Symphony', vi: '🎼 Midtown Symphony' },
      name: {
        tw: 'Midtown – The Symphony（富美興國際學區旁・黃金雙塔 M6 棟）',
        cn: 'Midtown – The Symphony（富美兴国际学区旁・黃金双塔 M6 栋）',
        en: 'Phu My Hung Midtown – The Symphony (M6)',
        vi: 'Phu My Hung Midtown – The Symphony (M6)'
      },
      developer: '富美興 × 日本三大地產（Daiwa・Nomura・Sumitomo）',
      district: { tw: '第七郡', cn: '第七郡', en: 'District 7', vi: 'Quận 7' },
      locationText: {
        tw: '胡志明市・第七郡・富美興 Midtown M6 棟・緊鄰日本韓國台北國際學區',
        cn: '胡志明市・第七郡・富美兴 Midtown M6 栋・紧邻日本韩国台北国际学区',
        en: 'The Symphony Midtown Phu My Hung, District 7, HCMC',
        vi: 'The Symphony Midtown Phu My Hung, District 7, HCMC'
      },
      lat: 10.723181,
      lng: 106.727349,
      mapsUrl: 'https://maps.app.goo.gl/UPNKEMaQEmLuMpUH9',
      embedDetailUrl: './projects/midtown-symphony.html?embed=1',
      detailPageUrl: './projects/midtown-symphony.html',
      unitPriceVnd: 104000000,
      totalPriceMinVnd: 5600000000,
      totalPriceMaxVnd: 22000000000,
      areaMinSqm: 60,
      areaMaxSqm: 238,
      defaultCalcAreaSqm: 80,
      defaultCalcRentVnd: 27000000,
      handover: { tw: '頂級成屋（已全面核發粉紅書）', cn: '顶级现房（已全面核发粉红书）', en: 'Luxury Ready (Pink Book Issued)', vi: 'Đã bàn giao (Có Sổ Hồng)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: 'M6 四座連結（9–20F）・319 戶・粉紅書', cn: 'M6 四座连結（9–20F）・319 户・粉红书', en: 'Phu My Hung Midtown – The Symphony (M6) — Phú Mỹ Hưng × Daiwa · Nomura · Sumitomo' },
      unitTypes: { tw: '1 房・2 房・3 房・河景大戶', cn: '1 房・2 房・3 房・河景大户', en: '60㎡ ～ 238㎡', vi: '1PN · 2PN · 3PN · Căn lớn' },
      areaRangeText: '60㎡ ～ 238㎡',
      pricePerSqmText: { tw: '約 9200 – 12000 萬越盾 / ㎡', cn: '约 9200 – 12000 万越盾 / ㎡', en: 'Approx. 104M VND / sqm', vi: '~104 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 56 億 ～ 220 億越南盾', cn: '约 56 亿 ～ 220 亿越南盾', en: '5.6B – 22B VND', vi: '~5.6 – 22 Tỷ VNĐ' },
      tags: {
        tw: ['步行2分達國際學校', '櫻花公園正對面', '319戶精緻低密', '已核發粉紅書'],
        cn: ['步行2分达国际学校', '樱花公园正对面', '319户精緻低密', '已核发粉红书'],
        en: ['Ready · Pink Book', 'Phú Mỹ Hưng', 'District 7'],
        vi: ['Đã bàn giao · Sổ Hồng', 'Phú Mỹ Hưng', 'Quận 7']
      },
      summary: {
        tw: 'Midtown 第二分區 The Symphony（M6）坐擁最迷人的「低層 9–14 層＋高層 20 層」錯落建築韻律，僅 319 戶，正對櫻花公園並緊鄰日本、韓國與台北國際學校，是外派家庭租賃指名率最高的黃金分區。',
        cn: 'Midtown 第二分区 The Symphony（M6）坐拥最迷人的「低层 9–14 层＋高层 20 层」錯落建築韻律，仅 319 户，正对樱花公园並紧邻日本、韩国与台北国际学校，是外派家庭租赁指名率最高的黃金分区。',
        en: 'Phu My Hung Midtown – The Symphony (M6) by Phú Mỹ Hưng × Daiwa · Nomura · Sumitomo in District 7, HCMC.',
        vi: 'Phu My Hung Midtown – The Symphony (M6) — Chủ đầu tư Phú Mỹ Hưng × Daiwa · Nomura · Sumitomo tại Quận 7, TP.HCM.'
      },
      images: [
        { src: './assets/projects/midtown-symphony/hero.jpg', caption: { tw: 'Midtown The Symphony M6 實景', cn: 'Midtown The Symphony M6 实景', en: 'Phu My Hung Midtown – The Symphony (M6)' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'midtown-signature',
      cityId: 'hcmc',
      zoneId: 'q7',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🍃 Midtown Signature', cn: '🍃 Midtown Signature', en: '🍃 Midtown Signature', vi: '🍃 Midtown Signature' },
      name: {
        tw: 'Midtown – The Signature（櫻花公園正中軸・葉片天橋地標 M7 棟）',
        cn: 'Midtown – The Signature（樱花公园正中軸・葉片天桥地标 M7 栋）',
        en: 'Phu My Hung Midtown – The Signature (M7)',
        vi: 'Phu My Hung Midtown – The Signature (M7)'
      },
      developer: '富美興 × 日本三大地產（Daiwa・Nomura・Sumitomo）',
      district: { tw: '第七郡', cn: '第七郡', en: 'District 7', vi: 'Quận 7' },
      locationText: {
        tw: '胡志明市・第七郡・富美興 Midtown M7 正核心・標誌性葉片空中會館',
        cn: '胡志明市・第七郡・富美兴 Midtown M7 正核心・标誌性葉片空中会馆',
        en: 'The Signature Midtown Phu My Hung, District 7, HCMC',
        vi: 'The Signature Midtown Phu My Hung, District 7, HCMC'
      },
      lat: 10.723881,
      lng: 106.728216,
      mapsUrl: 'https://maps.app.goo.gl/VkQTgJ4ppEonawNY6',
      embedDetailUrl: './projects/midtown-signature.html?embed=1',
      detailPageUrl: './projects/midtown-signature.html',
      unitPriceVnd: 112000000,
      totalPriceMinVnd: 7800000000,
      totalPriceMaxVnd: 28000000000,
      areaMinSqm: 73,
      areaMaxSqm: 259,
      defaultCalcAreaSqm: 95,
      defaultCalcRentVnd: 28500000,
      handover: { tw: '頂級成屋（已全面核發粉紅書）', cn: '顶级现房（已全面核发粉红书）', en: 'Luxury Ready (Pink Book Issued)', vi: 'Đã bàn giao (Có Sổ Hồng)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: 'M7 雙塔（18F・27F）＋獨立葉片會館・516 戶', cn: 'M7 双塔（18F・27F）＋独立葉片会馆・516 户', en: 'Phu My Hung Midtown – The Signature (M7) — Phú Mỹ Hưng × Daiwa · Nomura · Sumitomo' },
      unitTypes: { tw: '2 房・3 房・大平層・頂樓 Penthouse', cn: '2 房・3 房・大平层・顶楼 Penthouse', en: '73㎡ ～ 259㎡', vi: '2PN · 3PN · · Penthouse Penthouse' },
      areaRangeText: '73㎡ ～ 259㎡',
      pricePerSqmText: { tw: '約 9800 – 13000 萬越盾 / ㎡', cn: '约 9800 – 13000 万越盾 / ㎡', en: 'Approx. 112M VND / sqm', vi: '~112 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 78 億 ～ 280 億越南盾', cn: '约 78 亿 ～ 280 亿越南盾', en: '7.8B – 28B VND', vi: '~7.8 – 28 Tỷ VNĐ' },
      tags: {
        tw: ['葉片空中會館地標', '櫻花公園正中央', '空橋串聯無邊際泳池', '已核發粉紅書'],
        cn: ['葉片空中会馆地标', '樱花公园正中央', '空桥串联无边际泳池', '已核发粉红书'],
        en: ['Ready · Pink Book', 'Phú Mỹ Hưng', 'District 7'],
        vi: ['Đã bàn giao · Sổ Hồng', 'Phú Mỹ Hưng', 'Quận 7']
      },
      summary: {
        tw: '坐落整個 Midtown 大城正中央的建築靈魂 The Signature（M7）！以凌空漂浮的「綠葉造型空中餐飲會館（F&B Building）」與四層立體空中天橋聞名全越南，樓高 18–27 層共 516 戶，正對 Sakura Park 櫻花公園最美主廣場。',
        cn: '坐落整个 Midtown 大城正中央的建築靈魂 The Signature（M7）！以凌空漂浮的「绿葉造型空中餐飲会馆（F&B Building）」与四层立体空中天桥聞名全越南，楼高 18–27 层共 516 户，正对 Sakura Park 樱花公园最美主广场。',
        en: 'Phu My Hung Midtown – The Signature (M7) by Phú Mỹ Hưng × Daiwa · Nomura · Sumitomo in District 7, HCMC.',
        vi: 'Phu My Hung Midtown – The Signature (M7) — Chủ đầu tư Phú Mỹ Hưng × Daiwa · Nomura · Sumitomo tại Quận 7, TP.HCM.'
      },
      images: [
        { src: './assets/projects/midtown-signature/hero.jpg', caption: { tw: 'Midtown The Signature M7 外觀', cn: 'Midtown The Signature M7 外观', en: 'Phu My Hung Midtown – The Signature (M7)' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'midtown-peak',
      cityId: 'hcmc',
      zoneId: 'q7',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '👑 Midtown Peak', cn: '👑 Midtown Peak', en: '👑 Midtown Peak', vi: '👑 Midtown Peak' },
      name: {
        tw: 'Midtown – The Peak（富美興壓軸最高規豪宅・M8 雙基地旗艦）',
        cn: 'Midtown – The Peak（富美兴壓軸最高规豪宅・M8 双基地旗艦）',
        en: 'Phu My Hung Midtown – The Peak (M8)',
        vi: 'Phu My Hung Midtown – The Peak (M8)'
      },
      developer: '富美興 × 日本三大地產（Daiwa・Nomura・Sumitomo）',
      district: { tw: '第七郡', cn: '第七郡', en: 'District 7', vi: 'Quận 7' },
      locationText: {
        tw: '胡志明市・第七郡・富美興 Midtown M8 壓軸旗艦・社區內藏壯麗人造瀑布',
        cn: '胡志明市・第七郡・富美兴 Midtown M8 壓軸旗艦・社区内藏壯丽人造瀑布',
        en: 'The Peak Midtown Phu My Hung, District 7, HCMC',
        vi: 'The Peak Midtown Phu My Hung, District 7, HCMC'
      },
      lat: 10.725587,
      lng: 106.728901,
      mapsUrl: 'https://maps.app.goo.gl/5uDobuTziwpdrhkJ8',
      embedDetailUrl: './projects/midtown-peak.html?embed=1',
      detailPageUrl: './projects/midtown-peak.html',
      unitPriceVnd: 125000000,
      totalPriceMinVnd: 8500000000,
      totalPriceMaxVnd: 45000000000,
      areaMinSqm: 70,
      areaMaxSqm: 300,
      defaultCalcAreaSqm: 95,
      defaultCalcRentVnd: 30000000,
      handover: { tw: '頂級旗艦成屋（已核發粉紅書・2021–2022 完工）', cn: '顶级旗舰现房（已核发粉红书・2021–2022 完工）', en: 'Ultra-Luxury Ready (Pink Book Issued)', vi: 'Đã bàn giao (Có Sổ Hồng)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: 'M8A＋M8B（9–30F）・981 戶・已發粉紅書', cn: 'M8A＋M8B（9–30F）・981 户・已发粉红书', en: 'Phu My Hung Midtown – The Peak (M8) — Phú Mỹ Hưng × Daiwa · Nomura · Sumitomo' },
      unitTypes: { tw: '2 房・3 房・大平層・頂級 Tophouse', cn: '2 房・3 房・大平层・顶级 Tophouse', en: '70㎡ ～ 300㎡', vi: '2PN · 3PN · · Tophouse' },
      areaRangeText: '70㎡ ～ 300㎡',
      pricePerSqmText: { tw: '約 10800 – 15000 萬越盾 / ㎡', cn: '约 10800 – 15000 万越盾 / ㎡', en: 'Approx. 125M VND / sqm', vi: '~125 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 85 億 ～ 450 億越南盾', cn: '约 85 亿 ～ 450 亿越南盾', en: '8.5B – 45B VND', vi: '~8.5 – 45 Tỷ VNĐ' },
      tags: {
        tw: ['Midtown最高規旗艦', '樓內壯麗人造瀑布', '雙基地無邊際泳池', '已核發粉紅書'],
        cn: ['Midtown最高规旗艦', '楼内壯丽人造瀑布', '双基地无边际泳池', '已核发粉红书'],
        en: ['Ready · Pink Book', 'Phú Mỹ Hưng', 'District 7'],
        vi: ['Đã bàn giao · Sổ Hồng', 'Phú Mỹ Hưng', 'Quận 7']
      },
      summary: {
        tw: '富美興 × 日本三大地產歷時數年淬鍊的「最頂級收官皇冠」！The Peak（M8）坐擁最靠近河灣彎道的風水寶地，分為 M8A・M8B 雙基地共 981 戶，社區內竟大手筆雕琢出多層次壯麗人造瀑布與水景森園，配備頂級歐洲進口石材與廚衛，是富美興公認第一豪宅。',
        cn: '富美兴 × 日本三大地产历時数年淬鍊的「最顶级收官皇冠」！The Peak（M8）坐拥最靠近河湾彎道的风水寶地，分为 M8A・M8B 双基地共 981 户，社区内竟大手筆雕琢出多层次壯丽人造瀑布与水景森园，配备顶级欧洲进口石材与厨卫，是富美兴公認第一豪宅。',
        en: 'Phu My Hung Midtown – The Peak (M8) by Phú Mỹ Hưng × Daiwa · Nomura · Sumitomo in District 7, HCMC.',
        vi: 'Phu My Hung Midtown – The Peak (M8) — Chủ đầu tư Phú Mỹ Hưng × Daiwa · Nomura · Sumitomo tại Quận 7, TP.HCM.'
      },
      images: [
        { src: './assets/projects/midtown-peak/hero.jpg', caption: { tw: 'Midtown The Peak M8 壓軸外觀', cn: 'Midtown The Peak M8 壓軸外观', en: 'Phu My Hung Midtown – The Peak (M8)' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'riviera-point',
      cityId: 'hcmc',
      zoneId: 'q7',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🏖️ Riviera Point', cn: '🏖️ Riviera Point', en: '🏖️ Riviera Point', vi: '🏖️ Riviera Point' },
      name: {
        tw: 'Riviera Point（新加坡吉寶第七郡河岸地標・粉紅書大社區）',
        cn: 'Riviera Point（新加坡吉寶第七郡河岸地标・粉红书大社区）',
        en: 'Riviera Point – Keppel Land',
        vi: 'Riviera Point – Keppel Land'
      },
      developer: 'Keppel Land (新加坡) × Tấn Trường',
      district: { tw: '第七郡', cn: '第七郡', en: 'District 7', vi: 'Quận 7' },
      locationText: {
        tw: '胡志明市・第七郡・第七郡阮文想 2 號・一橋之隔直入富美興核心',
        cn: '胡志明市・第七郡・第七郡阮文想 2 号・一桥之隔直入富美兴核心',
        en: 'Riviera Point - 2 Nguyen Van Tuong D7, District 7, HCMC',
        vi: 'Riviera Point - 2 Nguyen Van Tuong D7, District 7, HCMC'
      },
      lat: 10.731717,
      lng: 106.728846,
      mapsUrl: 'https://maps.app.goo.gl/uoQYQniyXERDeKVD9',
      embedDetailUrl: './projects/riviera-point.html?embed=1',
      detailPageUrl: './projects/riviera-point.html',
      unitPriceVnd: 74000000,
      totalPriceMinVnd: 5800000000,
      totalPriceMaxVnd: 16500000000,
      areaMinSqm: 90,
      areaMaxSqm: 188,
      defaultCalcAreaSqm: 100,
      defaultCalcRentVnd: 24000000,
      handover: { tw: '成熟頂級成屋（已核發粉紅書）', cn: '成熟顶级现房（已核发粉红书）', en: 'Mature Ready (Pink Book Issued)', vi: 'Đã bàn giao (Có Sổ Hồng)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '1A 期（T3–T5）＋1B 期 The View（T6–T8）・已發粉紅書', cn: '1A 期（T3–T5）＋1B 期 The View（T6–T8）・已发粉红书', en: 'Riviera Point – Keppel Land — Keppel Land × Tấn Trường' },
      unitTypes: { tw: '大 2 房（91㎡ 起）・大 3 房・樓中樓 Duplex', cn: '大 2 房（91㎡ 起）・大 3 房・楼中楼 Duplex', en: '90㎡ ～ 188㎡', vi: '2PN（91㎡ ） · 3PN · Duplex Duplex' },
      areaRangeText: '90㎡ ～ 188㎡',
      pricePerSqmText: { tw: '約 6600 – 8500 萬越盾 / ㎡', cn: '约 6600 – 8500 万越盾 / ㎡', en: 'Approx. 74M VND / sqm', vi: '~74 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 58 億 ～ 165 億越南盾', cn: '约 58 亿 ～ 165 亿越南盾', en: '5.8B – 16.5B VND', vi: '~5.8 – 16.5 Tỷ VNĐ' },
      tags: {
        tw: ['新加坡吉寶物業', '富美興一橋之隔', '已核發粉紅書', '雙50m度假泳池'],
        cn: ['新加坡吉寶物业', '富美兴一桥之隔', '已核发粉红书', '双50m度假泳池'],
        en: ['Ready · Pink Book', 'Keppel Land × Tấn Trường', 'District 7'],
        vi: ['Đã bàn giao · Sổ Hồng', 'Keppel Land × Tấn Trường', 'Quận 7']
      },
      summary: {
        tw: '新加坡 Keppel Land 深耕胡志明第七郡最成功的旗艦河岸大城！佔地 12 公頃、沿 Cả Cấm 河綿延 400 公尺私人河濱步道，經專屬富順橋 3 分鐘步行直達富美興，擁有雙座 50m 度假泳池與 The View 空中花園，已核發粉紅書。',
        cn: '新加坡 Keppel Land 深耕胡志明第七郡最成功的旗艦河岸大城！佔地 12 公頃、沿 Cả Cấm 河綿延 400 公尺私人河滨步道，经专属富順桥 3 分鐘步行直达富美兴，拥有双座 50m 度假泳池与 The View 空中花园，已核发粉红书。',
        en: 'Riviera Point – Keppel Land by Keppel Land × Tấn Trường in District 7, HCMC.',
        vi: 'Riviera Point – Keppel Land — Chủ đầu tư Keppel Land × Tấn Trường tại Quận 7, TP.HCM.'
      },
      images: [
        { src: './assets/projects/riviera-point/hero.jpg', caption: { tw: 'Riviera Point 吉寶臨河成屋', cn: 'Riviera Point 吉寶臨河现房', en: 'Riviera Point – Keppel Land' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'the-infiniti',
      cityId: 'hcmc',
      zoneId: 'q7',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🌺 The Infiniti', cn: '🌺 The Infiniti', en: '🌺 The Infiniti', vi: '🌺 The Infiniti' },
      name: {
        tw: 'The Infiniti（新加坡吉寶夏威夷水上樂園豪宅・全新交屋成屋）',
        cn: 'The Infiniti（新加坡吉寶夏威夷水上乐园豪宅・全新交房现房）',
        en: 'The Infiniti at Riviera Point',
        vi: 'The Infiniti at Riviera Point'
      },
      developer: 'Keppel Land (新加坡) × Tấn Trường',
      district: { tw: '第七郡', cn: '第七郡', en: 'District 7', vi: 'Quận 7' },
      locationText: {
        tw: '胡志明市・第七郡・第七郡阮文想 2 號・吉寶 1C 期夏威夷主題全新旗艦',
        cn: '胡志明市・第七郡・第七郡阮文想 2 号・吉寶 1C 期夏威夷主题全新旗艦',
        en: 'The Infiniti Riviera Point - District 7, District 7, HCMC',
        vi: 'The Infiniti Riviera Point - District 7, District 7, HCMC'
      },
      lat: 10.733834,
      lng: 106.728161,
      mapsUrl: 'https://maps.app.goo.gl/fwD8gYLVoHKAv9s58',
      embedDetailUrl: './projects/the-infiniti.html?embed=1',
      detailPageUrl: './projects/the-infiniti.html',
      unitPriceVnd: 98000000,
      totalPriceMinVnd: 5200000000,
      totalPriceMaxVnd: 22000000000,
      areaMinSqm: 54.6,
      areaMaxSqm: 177.6,
      defaultCalcAreaSqm: 85,
      defaultCalcRentVnd: 27500000,
      handover: { tw: '全新完工交屋成屋（屋齡最新・設施最頂級）', cn: '全新完工交房现房（屋龄最新・设施最顶级）', en: 'Brand New Ready (Latest Phase 1C)', vi: 'Đã bàn giao (Ở ngay)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '4 棟（T9–T12）39–40 層・801 戶・全新成屋', cn: '4 栋（T9–T12）39–40 层・801 户・全新现房', en: 'The Infiniti at Riviera Point — Keppel Land × Tấn Trường' },
      unitTypes: { tw: '1 房・2 房・3 房・雙層 Duplex', cn: '1 房・2 房・3 房・双层 Duplex', en: '54.6㎡ ～ 177.6㎡', vi: '1PN · 2PN · 3PN · Duplex' },
      areaRangeText: '54.6㎡ ～ 177.6㎡',
      pricePerSqmText: { tw: '約 8800 – 11500 萬越盾 / ㎡', cn: '约 8800 – 11500 万越盾 / ㎡', en: 'Approx. 98M VND / sqm', vi: '~98 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 52 億 ～ 220 億越南盾', cn: '约 52 亿 ～ 220 亿越南盾', en: '5.2B – 22B VND', vi: '~5.2 – 22 Tỷ VNĐ' },
      tags: {
        tw: ['南區最大私人水上樂園', '50m無氯鹽水無邊際池', '新加坡吉寶最新旗艦', '一橋直通富美興'],
        cn: ['南区最大私人水上乐园', '50m无氯盐水无边际池', '新加坡吉寶最新旗艦', '一桥直通富美兴'],
        en: ['Ready to Move', 'Keppel Land × Tấn Trường', 'District 7'],
        vi: ['Đã bàn giao', 'Keppel Land × Tấn Trường', 'Quận 7']
      },
      summary: {
        tw: '新加坡 Keppel Land 傾力打造的南西貢最新頂級巨作！以「夏威夷火山與熱帶雨林水上樂園」為靈感，規劃 4 棟 39–40 層共 801 戶，社區內建有南胡志明最大私人水上戲水樂園、20 公尺人工瀑布、50m 鹽水泳池與 6 層立體空中樹屋花園。',
        cn: '新加坡 Keppel Land 傾力打造的南西贡最新顶级巨作！以「夏威夷火山与热帶雨林水上乐园」为靈感，规划 4 栋 39–40 层共 801 户，社区内建有南胡志明最大私人水上戲水乐园、20 公尺人工瀑布、50m 盐水泳池与 6 层立体空中树屋花园。',
        en: 'The Infiniti at Riviera Point by Keppel Land × Tấn Trường in District 7, HCMC.',
        vi: 'The Infiniti at Riviera Point — Chủ đầu tư Keppel Land × Tấn Trường tại Quận 7, TP.HCM.'
      },
      images: [
        { src: './assets/projects/the-infiniti/hero.jpg', caption: { tw: 'The Infiniti 四塔實景外觀', cn: 'The Infiniti 四塔实景外观', en: 'The Infiniti at Riviera Point' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'sunshine-sky-city',
      cityId: 'hcmc',
      zoneId: 'q7',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '✨ Sunshine Sky City', cn: '✨ Sunshine Sky City', en: '✨ Sunshine Sky City', vi: '✨ Sunshine Sky City' },
      name: {
        tw: 'Sunshine Sky City（第七郡全玻璃幕牆 4.0 智慧豪宅大城）',
        cn: 'Sunshine Sky City（第七郡全玻璃幕牆 4.0 智慧豪宅大城）',
        en: 'Sunshine Sky City – District 7',
        vi: 'Sunshine Sky City – District 7'
      },
      developer: 'Sunshine Group',
      district: { tw: '第七郡', cn: '第七郡', en: 'District 7', vi: 'Quận 7' },
      locationText: {
        tw: '胡志明市・第七郡・第七郡富順街 23 號・全棟 Low-E 玻璃與智慧家居大城',
        cn: '胡志明市・第七郡・第七郡富順街 23 号・全栋 Low-E 玻璃与智慧家居大城',
        en: 'Sunshine Sky City - Phu Thuan D7, District 7, HCMC',
        vi: 'Sunshine Sky City - Phu Thuan D7, District 7, HCMC'
      },
      lat: 10.729569,
      lng: 106.729854,
      mapsUrl: 'https://maps.app.goo.gl/8AJXpFHtzvzSGnRC8',
      embedDetailUrl: './projects/sunshine-sky-city.html?embed=1',
      detailPageUrl: './projects/sunshine-sky-city.html',
      unitPriceVnd: 78000000,
      totalPriceMinVnd: 4500000000,
      totalPriceMaxVnd: 12000000000,
      areaMinSqm: 68,
      areaMaxSqm: 130,
      defaultCalcAreaSqm: 78,
      defaultCalcRentVnd: 18000000,
      handover: { tw: 'S1–S4 已交屋成屋（S1 已發粉紅書）＋新塔開發中', cn: 'S1–S4 已交房现房（S1 已发粉红书）＋新塔开发中', en: 'S1–S4 Ready (S1 Pink Book) + New Towers', vi: 'Đã bàn giao (Có Sổ Hồng)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '9.9 公頃・9 棟（26–38F）・S1–S4 成屋＋新分期', cn: '9.9 公頃・9 栋（26–38F）・S1–S4 现房＋新分期', en: 'Sunshine Sky City – District 7 — Sunshine Group' },
      unitTypes: { tw: '2 房・3 房・4 房・Sky Villa 空中別墅', cn: '2 房・3 房・4 房・Sky Villa 空中别墅', en: '68㎡ ～ 130㎡', vi: '2PN · 3PN · 4PN · Sky Villa Sky Villa' },
      areaRangeText: '68㎡ ～ 130㎡',
      pricePerSqmText: { tw: '約 7400 – 8200 萬越盾 / ㎡', cn: '约 7400 – 8200 万越盾 / ㎡', en: 'Approx. 78M VND / sqm', vi: '~78 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 45 億 ～ 120 億越南盾', cn: '约 45 亿 ～ 120 亿越南盾', en: '4.5B – 12B VND', vi: '~4.5 – 12 Tỷ VNĐ' },
      tags: {
        tw: ['全棟Low-E玻璃幕牆', '德國鍍金衛浴精裝', '12,000㎡水岸園林', '富美興旁3分鐘'],
        cn: ['全栋Low-E玻璃幕牆', '德国鍍金卫浴精装', '12,000㎡水岸园林', '富美兴旁3分鐘'],
        en: ['Ready · Pink Book', 'Sunshine Group', 'District 7'],
        vi: ['Đã bàn giao · Sổ Hồng', 'Sunshine Group', 'Quận 7']
      },
      summary: {
        tw: '第七郡視覺辨識度最高的「全棟雙層 Low-E 玻璃幕牆」奢華大城！佔地 9.9 公頃、規劃 9 座 26–38 層流金高塔，緊鄰富美興與 Cả Cấm 河畔，交屋豪配 德國 Duravit 鍍金衛浴、Häfele 廚具與全戶 4.0 智慧控制（S1 棟已發粉紅書、S2–S4 陸續交屋）。',
        cn: '第七郡视覺辨識度最高的「全栋双层 Low-E 玻璃幕牆」奢华大城！佔地 9.9 公頃、规划 9 座 26–38 层流金高塔，紧邻富美兴与 Cả Cấm 河畔，交房豪配 德国 Duravit 鍍金卫浴、Häfele 厨具与全户 4.0 智慧控制（S1 栋已发粉红书、S2–S4 陆續交房）。',
        en: 'Sunshine Sky City – District 7 by Sunshine Group in District 7, HCMC.',
        vi: 'Sunshine Sky City – District 7 — Chủ đầu tư Sunshine Group tại Quận 7, TP.HCM.'
      },
      images: [
        { src: './assets/projects/sunshine-sky-city/hero.jpg', caption: { tw: 'Sunshine Sky City 玻璃幕牆豪宅', cn: 'Sunshine Sky City 玻璃幕牆豪宅', en: 'Sunshine Sky City – District 7' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'eco-green-saigon',
      cityId: 'hcmc',
      zoneId: 'q7',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🌳 Eco Green Saigon', cn: '🌳 Eco Green Saigon', en: '🌳 Eco Green Saigon', vi: '🌳 Eco Green Saigon' },
      name: {
        tw: 'Eco Green Sài Gòn（第七郡門戶 14.36 公頃・22 公頃雙公園成屋大城）',
        cn: 'Eco Green Sài Gòn（第七郡门户 14.36 公頃・22 公頃双公园现房大城）',
        en: 'Eco Green Saigon',
        vi: 'Eco Green Saigon'
      },
      developer: 'Xuân Mai Sài Gòn',
      district: { tw: '第七郡', cn: '第七郡', en: 'District 7', vi: 'Quận 7' },
      locationText: {
        tw: '胡志明市・第七郡・第七郡阮文靈大道 107 號・10 分鐘直達第一郡門戶',
        cn: '胡志明市・第七郡・第七郡阮文靈大道 107 号・10 分鐘直达第一郡门户',
        en: 'Eco Green Saigon - 107 Nguyen Van Linh D7, District 7, HCMC',
        vi: 'Eco Green Saigon - 107 Nguyen Van Linh D7, District 7, HCMC'
      },
      lat: 10.748652,
      lng: 106.723404,
      mapsUrl: 'https://maps.app.goo.gl/3uQzhQLtQPNM2XVZ8',
      embedDetailUrl: './projects/eco-green-saigon.html?embed=1',
      detailPageUrl: './projects/eco-green-saigon.html',
      unitPriceVnd: 84000000,
      totalPriceMinVnd: 4000000000,
      totalPriceMaxVnd: 9500000000,
      areaMinSqm: 44,
      areaMaxSqm: 95,
      defaultCalcAreaSqm: 65,
      defaultCalcRentVnd: 19000000,
      handover: { tw: '成熟高人氣成屋（HR1・HR2・HR3・M2 均已交屋）', cn: '成熟高人气现房（HR1・HR2・HR3・M2 均已交房）', en: 'Mature Ready (HR1, HR2, HR3 & M2 Completed)', vi: 'Đã bàn giao (Ở ngay)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '14.36 公頃・HR1 / HR2 / HR3 / M2 已交屋成屋', cn: '14.36 公頃・HR1 / HR2 / HR3 / M2 已交房现房', en: 'Eco Green Saigon — Xuân Mai Sài Gòn' },
      unitTypes: { tw: '1 房・2 房（52–75㎡）・3 房大角間（80–95㎡）', cn: '1 房・2 房（52–75㎡）・3 房大角間（80–95㎡）', en: '44㎡ ～ 95㎡', vi: '1PN · 2PN（52–75㎡） · 3PN（80–95㎡）' },
      areaRangeText: '44㎡ ～ 95㎡',
      pricePerSqmText: { tw: '約 7800 – 9900 萬越盾 / ㎡', cn: '约 7800 – 9900 万越盾 / ㎡', en: 'Approx. 84M VND / sqm', vi: '~84 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 40 億 ～ 95 億越南盾', cn: '约 40 亿 ～ 95 亿越南盾', en: '4B – 9.5B VND', vi: '~4 – 9.5 Tỷ VNĐ' },
      tags: {
        tw: ['10分鐘直達第一郡', '22公頃香草公園旁', '90%雙面採光角間', '內設小學與凱悅飯店規劃'],
        cn: ['10分鐘直达第一郡', '22公頃香草公园旁', '90%双面采光角間', '内设小学与凱悅飯店规划'],
        en: ['Ready to Move', 'Xuân Mai Sài Gòn', 'District 7'],
        vi: ['Đã bàn giao', 'Xuân Mai Sài Gòn', 'Quận 7']
      },
      summary: {
        tw: '坐落第七郡最靠近第一郡的黃金門戶——阮文靈大道 107 號！佔地 14.36 公頃並直接坐擁 22 公頃香草中央公園＋3.5 公頃社區內公園雙綠肺，建築採獨特「三翼風車扇形設計」讓 90% 戶型都是雙面採光角間，配備德國／日本一線品牌精裝，車程 10 分鐘直達第一郡濱城！',
        cn: '坐落第七郡最靠近第一郡的黃金门户——阮文靈大道 107 号！佔地 14.36 公頃並直接坐拥 22 公頃香草中央公园＋3.5 公頃社区内公园双绿肺，建築采独特「三翼风车扇形设计」让 90% 户型都是双面采光角間，配备德国／日本一线品牌精装，车程 10 分鐘直达第一郡滨城！',
        en: 'Eco Green Saigon by Xuân Mai Sài Gòn in District 7, HCMC.',
        vi: 'Eco Green Saigon — Chủ đầu tư Xuân Mai Sài Gòn tại Quận 7, TP.HCM.'
      },
      images: [
        { src: './assets/projects/eco-green-saigon/hero.webp', caption: { tw: 'Eco Green Sài Gòn 雙公園大城', cn: 'Eco Green Sài Gòn 双公园大城', en: 'Eco Green Saigon' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'diamond-island',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '💎 Diamond Island', cn: '💎 Diamond Island', en: '💎 Diamond Island', vi: '💎 Diamond Island' },
      name: {
        tw: 'Diamond Island 鑽石島（胡志明唯一天然獨立島嶼度假豪宅）',
        cn: 'Diamond Island 鑽石岛（胡志明唯一天然独立岛嶼度假豪宅）',
        en: 'Diamond Island – District 2',
        vi: 'Diamond Island – District 2'
      },
      developer: 'Kusto Home（新加坡）',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・第二郡盛美利 104 號・三面環河 8 公頃天然獨立島嶼',
        cn: '胡志明市・第二郡・第二郡盛美利 104 号・三面环河 8 公頃天然独立岛嶼',
        en: 'Diamond Island - 01 Street 104 Binh Trung Tay D2, District 2, HCMC',
        vi: 'Diamond Island - 01 Street 104 Binh Trung Tay D2, District 2, HCMC'
      },
      lat: 10.778652,
      lng: 106.746536,
      mapsUrl: 'https://maps.app.goo.gl/V5sTbRbSp4hCmGJMA',
      embedDetailUrl: './projects/diamond-island.html?embed=1',
      detailPageUrl: './projects/diamond-island.html',
      unitPriceVnd: 140000000,
      totalPriceMinVnd: 7500000000,
      totalPriceMaxVnd: 45000000000,
      areaMinSqm: 55,
      areaMaxSqm: 240,
      defaultCalcAreaSqm: 90,
      defaultCalcRentVnd: 27000000,
      handover: { tw: '成熟頂級成屋（六棟全完工・已核發粉紅書）', cn: '成熟顶级现房（六栋全完工・已核发粉红书）', en: 'Mature Luxury Island Ready', vi: 'Đã bàn giao (Ở ngay)' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '8 公頃獨立島・6 棟（25–29F）・1,275 戶', cn: '8 公頃独立岛・6 栋（25–29F）・1,275 户', en: 'Diamond Island – District 2 — Kusto Home' },
      unitTypes: { tw: '1 房 ～ 4 房・Dual Key・Pool Villa 泳池別墅', cn: '1 房 ～ 4 房・Dual Key・Pool Villa 泳池别墅', en: '55㎡ ～ 240㎡+', vi: '1PN – 4PN · Dual Key · Pool Villa Biệt thự' },
      areaRangeText: '55㎡ ～ 240㎡+',
      pricePerSqmText: { tw: '約 11000 – 17500 萬越盾 / ㎡', cn: '约 11000 – 17500 万越盾 / ㎡', en: 'Approx. 140M VND / sqm', vi: '~140 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 75 億 ～ 450 億越南盾', cn: '约 75 亿 ～ 450 亿越南盾', en: '7.5B – 45B VND', vi: '~7.5 – 45 Tỷ VNĐ' },
      tags: {
        tw: ['唯一天然獨立島嶼', '86.5%超高綠覆', '2300㎡鹽水大泳池', '私人遊艇碼頭'],
        cn: ['唯一天然独立岛嶼', '86.5%超高绿覆', '2300㎡盐水大泳池', '私人遊艇碼頭'],
        en: ['Ready to Move', 'Kusto Home', 'District 2'],
        vi: ['Đã bàn giao', 'Kusto Home', 'Quận 2']
      },
      summary: {
        tw: '全胡志明市絕無僅有的「8 公頃天然沖積河心島」！由新加坡 Kusto Home 打造六座以世界頂級島嶼命名的度假塔樓（Brilliant、Hawaii、Bora Bora、Bahamas、Maldives、Canary，共 1,275 戶），高達 86.5% 綠地與水景占比、坐擁 2,300㎡ 鹽水度假泳池、私人遊艇碼頭與水上計程車。',
        cn: '全胡志明市絕无仅有的「8 公頃天然沖積河心岛」！由新加坡 Kusto Home 打造六座以世界顶级岛嶼命名的度假塔楼（Brilliant、Hawaii、Bora Bora、Bahamas、Maldives、Canary，共 1,275 户），高达 86.5% 绿地与水景占比、坐拥 2,300㎡ 盐水度假泳池、私人遊艇碼頭与水上计程车。',
        en: 'Diamond Island – District 2 by Kusto Home in District 2, HCMC.',
        vi: 'Diamond Island – District 2 — Chủ đầu tư Kusto Home tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/diamond-island/hero.png', caption: { tw: 'Diamond Island 鑽石島全景', cn: 'Diamond Island 鑽石岛全景', en: 'Diamond Island – District 2' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'imperia-sensa-park',
      cityId: 'hcmc',
      zoneId: 'q9',
      status: 'presale',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🌿 Imperia Sensa', cn: '🌿 Imperia Sensa', en: '🌿 Imperia Sensa', vi: '🌿 Imperia Sensa' },
      name: {
        tw: 'Imperia Sensa Park（MIK Group 武志公大道近 5 公頃生態新盤）',
        cn: 'Imperia Sensa Park（MIK Group 武志公大道近 5 公頃生态新盤）',
        en: 'Imperia Sensa Park – MIK Group',
        vi: 'Imperia Sensa Park – MIK Group'
      },
      developer: 'MIK Group',
      district: { tw: '第九郡', cn: '第九郡', en: 'District 9', vi: 'Quận 9' },
      locationText: {
        tw: '胡志明市・第九郡・守德市武志公大道（近 The Global City 與高科技園區）',
        cn: '胡志明市・第九郡・守德市武志公大道（近 The Global City 与高科技园区）',
        en: 'Imperia Sensa Park - Vo Chi Cong Thu Duc, District 9, HCMC',
        vi: 'Imperia Sensa Park - Vo Chi Cong Thu Duc, District 9, HCMC'
      },
      lat: 10.812947,
      lng: 106.789496,
      mapsUrl: 'https://maps.app.goo.gl/ZtchdcbEfW9W3Dux6',
      embedDetailUrl: './projects/imperia-sensa-park.html?embed=1',
      detailPageUrl: './projects/imperia-sensa-park.html',
      unitPriceVnd: 83000000,
      totalPriceMinVnd: 3400000000,
      totalPriceMaxVnd: 12000000000,
      areaMinSqm: 35.2,
      areaMaxSqm: 191.3,
      defaultCalcAreaSqm: 70,
      defaultCalcRentVnd: 17200000,
      handover: { tw: '熱門預售中（預計 2028 年 Q4 交屋）', cn: '热门预售中（预计 2028 年 Q4 交房）', en: 'Pre-Sale (Est. Handover Q4 2028)', vi: 'Dự kiến 2028' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '近 5 公頃（The Sensa A/B 塔）・預計 2028 Q4', cn: '近 5 公頃（The Sensa A/B 塔）・预计 2028 Q4', en: 'Imperia Sensa Park – MIK Group — MIK Group' },
      unitTypes: { tw: 'Studio・1PN+・2PN・2PN 大・3PN・Duplex', cn: 'Studio・1PN+・2PN・2PN 大・3PN・Duplex', en: '35.2㎡ ～ 191.3㎡', vi: 'Studio · 1PN+ · 2PN · 2PN · 3PN · Duplex' },
      areaRangeText: '35.2㎡ ～ 191.3㎡',
      pricePerSqmText: { tw: '約 7700 – 8800 萬越盾 / ㎡', cn: '约 7700 – 8800 万越盾 / ㎡', en: 'Approx. 83M VND / sqm', vi: '~83 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 34 億 ～ 120 億越南盾', cn: '约 34 亿 ～ 120 亿越南盾', en: '3.4B – 12B VND', vi: '~3.4 – 12 Tỷ VNĐ' },
      tags: {
        tw: ['MIK Group品牌新作', '早鳥34億越盾起', '先鋒客戶享最高6%折扣', '近Global City與高科技區'],
        cn: ['MIK Group品牌新作', '早鳥34亿越盾起', '先鋒客户享最高6%折扣', '近Global City与高科技区'],
        en: ['Presale', 'MIK Group', 'District 9'],
        vi: ['Đang mở bán', 'MIK Group', 'Quận 9']
      },
      summary: {
        tw: '河內與胡志明頂尖開發商 MIK Group 攜手打造東區焦點新盤！坐落武志公大道（二環線）黃金動脈、基地近 5 公頃，主打「感官生態公園宅」，涵蓋 Studio（35.2㎡）至 3 房大戶與 Duplex（191㎡），早鳥預售參考總價僅約 34 億越盾起，搶先卡位 2026–2030 東區基建紅利。',
        cn: '河内与胡志明顶尖开发商 MIK Group 攜手打造东区焦点新盤！坐落武志公大道（二环线）黃金动脉、基地近 5 公頃，主打「感官生态公园宅」，涵蓋 Studio（35.2㎡）至 3 房大户与 Duplex（191㎡），早鳥预售參考总价仅约 34 亿越盾起，抢先卡位 2026–2030 东区基建红利。',
        en: 'Imperia Sensa Park – MIK Group by MIK Group in District 9, HCMC.',
        vi: 'Imperia Sensa Park – MIK Group — Chủ đầu tư MIK Group tại Quận 9, TP.HCM.'
      },
      images: [
        { src: './assets/projects/imperia-sensa-park/hero.jpg', caption: { tw: 'Imperia Sensa Park 建築外觀', cn: 'Imperia Sensa Park 建築外观', en: 'Imperia Sensa Park – MIK Group' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'vlasta-premier',
      cityId: 'hcmc',
      zoneId: 'q7',
      status: 'construction',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '✨ Vlasta Premier', cn: '✨ Vlasta Premier', en: '✨ Vlasta Premier', vi: '✨ Vlasta Premier' },
      name: {
        tw: 'Vlasta Premier Phú Thuận（第七郡富美興旁雙塔新星・2027 Q4 交屋）',
        cn: 'Vlasta Premier Phú Thuận（第七郡富美兴旁双塔新星・2027 Q4 交房）',
        en: 'Vlasta Premier Phu Thuan – District 7',
        vi: 'Vlasta Premier Phu Thuan – District 7'
      },
      developer: 'Văn Phú – Invest（文富投資）',
      district: { tw: '第七郡', cn: '第七郡', en: 'District 7', vi: 'Quận 7' },
      locationText: {
        tw: '胡志明市・第七郡・第七郡富順大道・鄰近富美興與陶智西貢河岸',
        cn: '胡志明市・第七郡・第七郡富順大道・邻近富美兴与陶智西贡河岸',
        en: 'Vlasta Premier Phu Thuan - District 7, District 7, HCMC',
        vi: 'Vlasta Premier Phu Thuan - District 7, District 7, HCMC'
      },
      lat: 10.723672,
      lng: 106.74012,
      mapsUrl: 'https://maps.app.goo.gl/BguvV5econt4Zbj5A',
      embedDetailUrl: './projects/vlasta-premier.html?embed=1',
      detailPageUrl: './projects/vlasta-premier.html',
      unitPriceVnd: 84000000,
      totalPriceMinVnd: 3700000000,
      totalPriceMaxVnd: 15000000000,
      areaMinSqm: 50,
      areaMaxSqm: 262,
      defaultCalcAreaSqm: 75,
      defaultCalcRentVnd: 20500000,
      handover: { tw: '快速興建中（已蓋至 10–11F・預計 2027 Q4 交屋）', cn: '快速兴建中（已盖至 10–11F・预计 2027 Q4 交房）', en: 'Under Construction (Est. Q4 2027)', vi: 'Dự kiến 2027' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: 'A・B 雙塔興建中（10–11F）・2027 Q4 交屋', cn: 'A・B 双塔兴建中（10–11F）・2027 Q4 交房', en: 'Vlasta Premier Phu Thuan – District 7 — Văn Phú – Invest' },
      unitTypes: { tw: '1PN・1PN+ (58㎡)・2PN (72–80㎡)・3PN (101㎡)・Penthouse', cn: '1PN・1PN+ (58㎡)・2PN (72–80㎡)・3PN (101㎡)・Penthouse', en: '50㎡ ～ 262㎡', vi: '1PN · 1PN+ (58㎡) · 2PN (72–80㎡) · 3PN (101㎡) · Penthouse' },
      areaRangeText: '50㎡ ～ 262㎡',
      pricePerSqmText: { tw: '約 7500 – 9000 萬越盾 / ㎡', cn: '约 7500 – 9000 万越盾 / ㎡', en: 'Approx. 84M VND / sqm', vi: '~84 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 37 億 ～ 150 億越南盾', cn: '约 37 亿 ～ 150 亿越南盾', en: '3.7B – 15B VND', vi: '~3.7 – 15 Tỷ VNĐ' },
      tags: {
        tw: ['第七郡稀有合法新盤', '已蓋至10-11層安心看得見', '贈最高36個月管理費', '5分鐘接軌富美興'],
        cn: ['第七郡稀有合法新盤', '已蓋至10-11层安心看得見', '贈最高36个月管理費', '5分鐘接軌富美兴'],
        en: ['Under Construction', 'Văn Phú – Invest', 'District 7'],
        vi: ['Đang xây dựng', 'Văn Phú – Invest', 'Quận 7']
      },
      summary: {
        tw: '胡志明第七郡極罕見的合法新建雙塔精品宅！由上市名企 Văn Phú – Invest 打造 A 棟與 B 棟雙高塔，緊鄰富美興新市鎮與西貢河岸，2026 年底已飛速施工至 10–11 層結構體、預計 2027 年 Q4 交屋，更祭出贈送最高 36 個月管理費等重磅購屋禮遇！',
        cn: '胡志明第七郡极罕見的合法新建双塔精品宅！由上市名企 Văn Phú – Invest 打造 A 栋与 B 栋双高塔，紧邻富美兴新市鎮与西贡河岸，2026 年底已飞速施工至 10–11 层結構体、预计 2027 年 Q4 交房，更祭出贈送最高 36 个月管理費等重磅購屋禮遇！',
        en: 'Vlasta Premier Phu Thuan – District 7 by Văn Phú – Invest in District 7, HCMC.',
        vi: 'Vlasta Premier Phu Thuan – District 7 — Chủ đầu tư Văn Phú – Invest tại Quận 7, TP.HCM.'
      },
      images: [
        { src: './assets/projects/vlasta-premier/hero.jpg', caption: { tw: 'Vlasta Premier 第七郡雙塔新案', cn: 'Vlasta Premier 第七郡双塔新案', en: 'Vlasta Premier Phu Thuan – District 7' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'masteri-cosmo-central',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'presale',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🌌 Masteri Cosmo', cn: '🌌 Masteri Cosmo', en: '🌌 Masteri Cosmo', vi: '🌌 Masteri Cosmo' },
      name: {
        tw: 'Masteri Cosmo Central – The Global City（CT3+CT4 四面臨路中軸旗艦）',
        cn: 'Masteri Cosmo Central – The Global City（CT3+CT4 四面臨路中軸旗艦）',
        en: 'Masteri Cosmo Central – The Global City',
        vi: 'Masteri Cosmo Central – The Global City'
      },
      developer: 'Masterise Homes®',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・The Global City 正核心 CT3+CT4（四面臨路・運河與商場旁）',
        cn: '胡志明市・第二郡・The Global City 正核心 CT3+CT4（四面臨路・运河与商场旁）',
        en: 'Masteri Cosmo Central - The Global City D2, District 2, HCMC',
        vi: 'Masteri Cosmo Central - The Global City D2, District 2, HCMC'
      },
      lat: 10.80184,
      lng: 106.773484,
      mapsUrl: 'https://maps.app.goo.gl/x19tsXk4ELCfH8hD9',
      embedDetailUrl: './projects/masteri-cosmo-central.html?embed=1',
      detailPageUrl: './projects/masteri-cosmo-central.html',
      unitPriceVnd: 120000000,
      totalPriceMinVnd: 6900000000,
      totalPriceMaxVnd: 28000000000,
      areaMinSqm: 47.3,
      areaMaxSqm: 372.2,
      defaultCalcAreaSqm: 76,
      defaultCalcRentVnd: 25500000,
      handover: { tw: '預售熱銷中（地下室完工・預計 2028 Q3 交屋）', cn: '预售热销中（地下室完工・预计 2028 Q3 交房）', en: 'Pre-Sale (Est. Handover Q3 2028)', vi: 'Dự kiến 2028' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: 'CT3＋CT4 核心地塊・地下室完工・2028 Q3 交屋', cn: 'CT3＋CT4 核心地塊・地下室完工・2028 Q3 交房', en: 'Masteri Cosmo Central – The Global City — Masterise Homes®' },
      unitTypes: { tw: '1PN・1PN+・2PN・2PN+・3PN・4PN・Penthouse', cn: '1PN・1PN+・2PN・2PN+・3PN・4PN・Penthouse', en: '47.3㎡ ～ 372.2㎡', vi: '1PN · 1PN+ · 2PN · 2PN+ · 3PN · 4PN · Penthouse' },
      areaRangeText: '47.3㎡ ～ 372.2㎡',
      pricePerSqmText: { tw: '約 11500 – 12500 萬越盾 / ㎡', cn: '约 11500 – 12500 万越盾 / ㎡', en: 'Approx. 120M VND / sqm', vi: '~120 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 69 億 ～ 280 億越南盾', cn: '约 69 亿 ～ 280 亿越南盾', en: '6.9B – 28B VND', vi: '~6.9 – 28 Tỷ VNĐ' },
      tags: {
        tw: ['Global City正核心CT4', '四面臨路黃金中軸', '緊鄰12.3萬㎡大商場', '預計2028 Q3交屋'],
        cn: ['Global City正核心CT4', '四面臨路黃金中軸', '紧邻12.3万㎡大商场', '预计2028 Q3交房'],
        en: ['Presale', 'Masterise Homes®', 'District 2'],
        vi: ['Đang mở bán', 'Masterise Homes®', 'Quận 2']
      },
      summary: {
        tw: '雄踞 117.4 公頃國際新中心 The Global City 絕對中軸心臟（CT3＋CT4 地塊），坐享罕見「四面臨路」格局，緊鄰 123,000㎡ 旗艦購物中心、東南亞最大音樂噴泉運河與迪芝國家體育園區！目前已完工地下室基礎、預計 2028 年 Q3 交屋。',
        cn: '雄踞 117.4 公頃国际新中心 The Global City 絕对中軸心臟（CT3＋CT4 地塊），坐享罕見「四面臨路」格局，紧邻 123,000㎡ 旗艦購物中心、东南亚最大音乐噴泉运河与迪芝国家体育园区！目前已完工地下室基礎、预计 2028 年 Q3 交房。',
        en: 'Masteri Cosmo Central – The Global City by Masterise Homes® in District 2, HCMC.',
        vi: 'Masteri Cosmo Central – The Global City — Chủ đầu tư Masterise Homes® tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/masteri-cosmo-central/hero.jpg', caption: { tw: 'Masteri Cosmo Central 中軸旗艦', cn: 'Masteri Cosmo Central 中軸旗艦', en: 'Masteri Cosmo Central – The Global City' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'lumiere-midtown',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'construction',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '💎 LUMIÈRE Midtown', cn: '💎 LUMIÈRE Midtown', en: '💎 LUMIÈRE Midtown', vi: '💎 LUMIÈRE Midtown' },
      name: {
        tw: 'LUMIÈRE Midtown – The Global City（商場正對面・LUMIÈRE 頂級奢華系）',
        cn: 'LUMIÈRE Midtown – The Global City（商场正对面・LUMIÈRE 顶级奢华系）',
        en: 'LUMIÈRE Midtown – The Global City',
        vi: 'LUMIÈRE Midtown – The Global City'
      },
      developer: 'Masterise Homes®',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・The Global City 60m 聯坊大道首排・正對 12.3 萬㎡ 大商場',
        cn: '胡志明市・第二郡・The Global City 60m 联坊大道首排・正对 12.3 万㎡ 大商场',
        en: 'Lumiere Midtown - The Global City D2, District 2, HCMC',
        vi: 'Lumiere Midtown - The Global City D2, District 2, HCMC'
      },
      lat: 10.803706,
      lng: 106.775716,
      mapsUrl: 'https://maps.app.goo.gl/NSm1i9fkfiGYP25w9',
      embedDetailUrl: './projects/lumiere-midtown.html?embed=1',
      detailPageUrl: './projects/lumiere-midtown.html',
      unitPriceVnd: 152000000,
      totalPriceMinVnd: 7710000000,
      totalPriceMaxVnd: 28000000000,
      areaMinSqm: 48,
      areaMaxSqm: 150,
      defaultCalcAreaSqm: 76,
      defaultCalcRentVnd: 29500000,
      handover: { tw: '快速興建中（已達第 12 層・預計 2027 Q4 交屋）', cn: '快速兴建中（已达第 12 层・预计 2027 Q4 交房）', en: 'Under Construction (12F Built · Est. Q4 2027)', vi: 'Dự kiến 2027' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '已蓋至第 12 層主體・預計 2027 Q4 交屋', cn: '已蓋至第 12 层主体・预计 2027 Q4 交房', en: 'LUMIÈRE Midtown – The Global City — Masterise Homes®' },
      unitTypes: { tw: '1 房 ～ 4 房頂級全精裝（66–150㎡）', cn: '1 房 ～ 4 房顶级全精装（66–150㎡）', en: '48㎡ ～ 150㎡', vi: '1PN – 4PN（66–150㎡）' },
      areaRangeText: '48㎡ ～ 150㎡',
      pricePerSqmText: { tw: '約 14500 – 16800 萬越盾 / ㎡（約 77.1 億起）', cn: '约 14500 – 16800 万越盾 / ㎡（约 77.1 亿起）', en: 'Approx. 152M VND / sqm', vi: '~152 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 77.1 億 ～ 280 億越南盾', cn: '约 77.1 亿 ～ 280 亿越南盾', en: '7.71B – 28B VND', vi: '~7.71 – 28 Tỷ VNĐ' },
      tags: {
        tw: ['正對12.3萬㎡大商場', '旁英國溫布頓名校', '已蓋至12層高速推進', 'LUMIÈRE頂級精裝'],
        cn: ['正对12.3万㎡大商场', '旁英国温布頓名校', '已蓋至12层高速推进', 'LUMIÈRE顶级精装'],
        en: ['Under Construction', 'Masterise Homes®', 'District 2'],
        vi: ['Đang xây dựng', 'Masterise Homes®', 'Quận 2']
      },
      summary: {
        tw: 'Masterise Homes 旗下最高規格 LUMIÈRE Series 登陸 The Global City 的首發旗艦！坐擁 60 公尺聯坊大道正門面、過馬路即是 123,000㎡ 旗艦購物中心、音樂噴泉運河與英國名校 King\'s College School Wimbledon（2027/08 開學），實體大樓已蓋至 第 12 層，預計 2027 年 Q4 交屋！',
        cn: 'Masterise Homes 旗下最高规格 LUMIÈRE Series 登陆 The Global City 的首发旗艦！坐拥 60 公尺联坊大道正门面、过馬路即是 123,000㎡ 旗艦購物中心、音乐噴泉运河与英国名校 King\'s College School Wimbledon（2027/08 开学），实体大楼已蓋至 第 12 层，预计 2027 年 Q4 交房！',
        en: 'LUMIÈRE Midtown – The Global City by Masterise Homes® in District 2, HCMC.',
        vi: 'LUMIÈRE Midtown – The Global City — Chủ đầu tư Masterise Homes® tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/lumiere-midtown/hero.jpg', caption: { tw: 'LUMIÈRE Midtown 頂級玻璃雙塔', cn: 'LUMIÈRE Midtown 顶级玻璃双塔', en: 'LUMIÈRE Midtown – The Global City' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'the-prive',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'construction',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🏝️ The Privé 二郡', cn: '🏝️ The Privé 二郡', en: '🏝️ The Privé Q.2', vi: '🏝️ The Privé Q.2' },
      name: {
        tw: 'The Privé Quận 2（南迪芝三面環河 6.7 公頃・已封頂 2027 交屋）',
        cn: 'The Privé Quận 2（南迪芝三面环河 6.7 公頃・已封顶 2027 交房）',
        en: 'The Privé – District 2',
        vi: 'The Privé – District 2'
      },
      developer: 'Đất Xanh Group × BlueMarQ（和平總包）',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・第二郡安富南迪芝半島・三面環河 12 棟低密社區',
        cn: '胡志明市・第二郡・第二郡安富南迪芝半岛・三面环河 12 栋低密社区',
        en: 'The Prive - Nam Rach Chiec An Phu D2, District 2, HCMC',
        vi: 'The Prive - Nam Rach Chiec An Phu D2, District 2, HCMC'
      },
      lat: 10.791354,
      lng: 106.765784,
      mapsUrl: 'https://maps.app.goo.gl/3hGuJXR9MGYNCCMv6',
      embedDetailUrl: './projects/the-prive.html?embed=1',
      detailPageUrl: './projects/the-prive.html',
      unitPriceVnd: 118000000,
      totalPriceMinVnd: 5800000000,
      totalPriceMaxVnd: 24000000000,
      areaMinSqm: 49.8,
      areaMaxSqm: 201,
      defaultCalcAreaSqm: 71.5,
      defaultCalcRentVnd: 23000000,
      handover: { tw: '已封頂裝修中（2026/11 封頂・預計 2027 年交屋）', cn: '已封顶装修中（2026/11 封顶・预计 2027 年交房）', en: 'Topped Out Nov 2026 (Est. 2027)', vi: 'Dự kiến 2027' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '6.7 公頃・12 棟（32–34F）・已封頂 2027 交屋', cn: '6.7 公頃・12 栋（32–34F）・已封顶 2027 交房', en: 'The Privé – District 2 — Đất Xanh Group × BlueMarQ' },
      unitTypes: { tw: '1PN (49.8㎡)・2PN (71.5㎡)・3PN (98.5㎡)・Duplex・Penthouse', cn: '1PN (49.8㎡)・2PN (71.5㎡)・3PN (98.5㎡)・Duplex・Penthouse', en: '49.8㎡ ～ 201㎡', vi: '1PN (49.8㎡) · 2PN (71.5㎡) · 3PN (98.5㎡) · Duplex · Penthouse' },
      areaRangeText: '49.8㎡ ～ 201㎡',
      pricePerSqmText: { tw: '約 11500 – 12500 萬越盾 / ㎡', cn: '约 11500 – 12500 万越盾 / ㎡', en: 'Approx. 118M VND / sqm', vi: '~118 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 58 億 ～ 240 億越南盾', cn: '约 58 亿 ～ 240 亿越南盾', en: '5.8B – 24B VND', vi: '~5.8 – 24 Tỷ VNĐ' },
      tags: {
        tw: ['三面環河6.7公頃半島', '已於2026/11封頂', '一層僅9戶低密度', '贈5年管理費優惠'],
        cn: ['三面环河6.7公頃半岛', '已於2026/11封顶', '一层仅9户低密度', '贈5年管理費优惠'],
        en: ['Under Construction', 'Đất Xanh Group', 'District 2'],
        vi: ['Đang xây dựng', 'Đất Xanh Group', 'Quận 2']
      },
      summary: {
        tw: '胡志明第二郡安富最珍稀的「三面環河水岸半島」！基地廣達 6.7 公頃、規劃 12 棟 32–34 層高塔，由越南營造巨頭和平集團承建並已於 2026 年 11 月正式舉行封頂大典，主打一層僅 9 戶極致隱私、免 5 年管理費與交屋前僅需輕鬆分期，預計 2027 年交屋！',
        cn: '胡志明第二郡安富最珍稀的「三面环河水岸半岛」！基地广达 6.7 公頃、规划 12 栋 32–34 层高塔，由越南营造巨頭和平集团承建並已於 2026 年 11 月正式舉行封顶大典，主打一层仅 9 户极致隐私、免 5 年管理費与交房前仅需輕鬆分期，预计 2027 年交房！',
        en: 'The Privé – District 2 by Đất Xanh Group × BlueMarQ in District 2, HCMC.',
        vi: 'The Privé – District 2 — Chủ đầu tư Đất Xanh Group × BlueMarQ tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/the-prive/hero.jpg', caption: { tw: 'The Privé 三面環河半島豪宅', cn: 'The Privé 三面环河半岛豪宅', en: 'The Privé – District 2' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'the-9-stellars',
      cityId: 'hcmc',
      zoneId: 'q9',
      status: 'construction',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🚇 The 9 Stellars', cn: '🚇 The 9 Stellars', en: '🚇 The 9 Stellars', vi: '🚇 The 9 Stellars' },
      name: {
        tw: 'The 9 Stellars（山金地產 × Qualcomm 捷運 1 號線終點站 TOD 智慧大城）',
        cn: 'The 9 Stellars（山金地产 × Qualcomm 地铁 1 号线終点站 TOD 智慧大城）',
        en: 'The 9 Stellars – SonKim Land',
        vi: 'The 9 Stellars – SonKim Land'
      },
      developer: 'SonKim Land（山金地產）× Ngân Thạnh',
      district: { tw: '第九郡', cn: '第九郡', en: 'District 9', vi: 'Quận 9' },
      locationText: {
        tw: '胡志明市・第九郡・第九郡仙泉捷運 1 號線終點站旁・胡志明首座 TOD 智慧大城',
        cn: '胡志明市・第九郡・第九郡仙泉地铁 1 号线終点站旁・胡志明首座 TOD 智慧大城',
        en: 'The 9 Stellars - Hoang Huu Nam Thu Duc, District 9, HCMC',
        vi: 'The 9 Stellars - Hoang Huu Nam Thu Duc, District 9, HCMC'
      },
      lat: 10.874554,
      lng: 106.818143,
      mapsUrl: 'https://maps.app.goo.gl/DqMpwxGoSNvqLeNZ7',
      embedDetailUrl: './projects/the-9-stellars.html?embed=1',
      detailPageUrl: './projects/the-9-stellars.html',
      unitPriceVnd: 88000000,
      totalPriceMinVnd: 3700000000,
      totalPriceMaxVnd: 12000000000,
      areaMinSqm: 51,
      areaMaxSqm: 177,
      defaultCalcAreaSqm: 74,
      defaultCalcRentVnd: 14000000,
      handover: { tw: '分期建設與 Alta Height 預售中', cn: '分期建设与 Alta Height 预售中', en: 'Phased Development (Alta Height Open)', vi: 'Đang xây dựng' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '16.5 公頃 TOD 智慧城・高層 Alta Height＋別墅', cn: '16.5 公頃 TOD 智慧城・高层 Alta Height＋别墅', en: 'The 9 Stellars – SonKim Land — SonKim Land× Ngân Thạnh' },
      unitTypes: { tw: '1PN (51–66㎡)・2PN (70–79㎡)・3PN (95–98㎡)・Duplex・4 層別墅', cn: '1PN (51–66㎡)・2PN (70–79㎡)・3PN (95–98㎡)・Duplex・4 层别墅', en: '51㎡ ～ 177㎡', vi: '1PN (51–66㎡) · 2PN (70–79㎡) · 3PN (95–98㎡) · Duplex · 4 Biệt thự' },
      areaRangeText: '51㎡ ～ 177㎡',
      pricePerSqmText: { tw: '約 7000 – 11500 萬越盾 / ㎡', cn: '约 7000 – 11500 万越盾 / ㎡', en: 'Approx. 88M VND / sqm', vi: '~88 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 37 億 ～ 120 億越南盾', cn: '约 37 亿 ～ 120 亿越南盾', en: '3.7B – 12B VND', vi: '~3.7 – 12 Tỷ VNĐ' },
      tags: {
        tw: ['胡志明首座TOD大城', '山金地產×美國高通', '步行達捷運1號線總站', '70M/㎡入手山金品質'],
        cn: ['胡志明首座TOD大城', '山金地产×美国高通', '步行达地铁1号线总站', '70M/㎡入手山金品质'],
        en: ['Under Construction', 'SonKim Land× Ngân Thạnh', 'District 9'],
        vi: ['Đang xây dựng', 'SonKim Land× Ngân Thạnh', 'Quận 9']
      },
      summary: {
        tw: '胡志明頂級豪宅代名詞 SonKim Land（Metropole 開發商）攜手美國科技巨頭 Qualcomm（高通）與 Viettel 聯手打造的 16.5 公頃全智慧 TOD 大城！步行直達已通車的捷運 1 號線仙泉總站與新東部客運樞紐，只要約 7000 萬越盾/㎡ 即可擁有山金地產頂級工藝（Alta Height 公寓＋湖畔別墅）！',
        cn: '胡志明顶级豪宅代名詞 SonKim Land（Metropole 开发商）攜手美国科技巨頭 Qualcomm（高通）与 Viettel 联手打造的 16.5 公頃全智慧 TOD 大城！步行直达已通车的地铁 1 号线仙泉总站与新东部客运樞紐，只要约 7000 万越盾/㎡ 即可拥有山金地产顶级工艺（Alta Height 公寓＋湖畔别墅）！',
        en: 'The 9 Stellars – SonKim Land by SonKim Land× Ngân Thạnh in District 9, HCMC.',
        vi: 'The 9 Stellars – SonKim Land — Chủ đầu tư SonKim Land× Ngân Thạnh tại Quận 9, TP.HCM.'
      },
      images: [
        { src: './assets/projects/the-9-stellars/hero.jpg', caption: { tw: 'The 9 Stellars TOD 智慧城', cn: 'The 9 Stellars TOD 智慧城', en: 'The 9 Stellars – SonKim Land' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'masteri-grand-view',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'ready',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🏙️ Masteri Grand View', cn: '🏙️ Masteri Grand View', en: '🏙️ Masteri Grand View', vi: '🏙️ Masteri Grand View' },
      name: {
        tw: 'Masteri Grand View – The Global City（Glow＆Spark 首發雙塔・2026 Q4 率先交屋）',
        cn: 'Masteri Grand View – The Global City（Glow＆Spark 首发双塔・2026 Q4 率先交房）',
        en: 'Masteri Grand View – The Global City',
        vi: 'Masteri Grand View – The Global City'
      },
      developer: 'Masterise Homes®',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・The Global City 杜春合×聯坊雙大道首排・首發完工雙塔',
        cn: '胡志明市・第二郡・The Global City 杜春合×联坊双大道首排・首发完工双塔',
        en: 'Masteri Grand View - The Global City D2, District 2, HCMC',
        vi: 'Masteri Grand View - The Global City D2, District 2, HCMC'
      },
      lat: 10.803774,
      lng: 106.777442,
      mapsUrl: 'https://maps.app.goo.gl/WKuuT11hGTwF41N78',
      embedDetailUrl: './projects/masteri-grand-view.html?embed=1',
      detailPageUrl: './projects/masteri-grand-view.html',
      unitPriceVnd: 115000000,
      totalPriceMinVnd: 5800000000,
      totalPriceMaxVnd: 35000000000,
      areaMinSqm: 56,
      areaMaxSqm: 372,
      defaultCalcAreaSqm: 80,
      defaultCalcRentVnd: 23000000,
      handover: { tw: '率先完工點燈（2026 年 Q4 起交屋）', cn: '率先完工亮灯（2026 年 Q4 起交房）', en: 'Newly Completed & Handing Over Q4 2026', vi: 'Dự kiến 2026–2027' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: 'Glow・Spark 雙塔（25F）・616 戶・2026 Q4 交屋', cn: 'Glow・Spark 双塔（25F）・616 户・2026 Q4 交房', en: 'Masteri Grand View – The Global City — Masterise Homes®' },
      unitTypes: { tw: '1PN (56–61㎡)・2PN (77–84㎡)・3PN (114–144㎡)・4PN (137–181㎡)・Penthouse', cn: '1PN (56–61㎡)・2PN (77–84㎡)・3PN (114–144㎡)・4PN (137–181㎡)・Penthouse', en: '56㎡ ～ 372㎡', vi: '1PN (56–61㎡) · 2PN (77–84㎡) · 3PN (114–144㎡) · 4PN (137–181㎡) · Penthouse' },
      areaRangeText: '56㎡ ～ 372㎡',
      pricePerSqmText: { tw: '約 10000 – 13000 萬越盾 / ㎡', cn: '约 10000 – 13000 万越盾 / ㎡', en: 'Approx. 115M VND / sqm', vi: '~115 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 58 億 ～ 350 億越南盾', cn: '约 58 亿 ～ 350 亿越南盾', en: '5.8B – 35B VND', vi: '~5.8 – 35 Tỷ VNĐ' },
      tags: {
        tw: ['Global City最先交屋', '實體已亮燈完工', '限量僅616戶低密', '5樓獨享50㎡花園戶'],
        cn: ['Global City最先交房', '实体已亮燈完工', '限量仅616户低密', '5楼独享50㎡花园户'],
        en: ['Ready to Move', 'Masterise Homes®', 'District 2'],
        vi: ['Đã bàn giao', 'Masterise Homes®', 'Quận 2']
      },
      summary: {
        tw: '117.4 公頃國際新中心 The Global City 最先落成亮燈的高層旗艦地標！由 Glow 與 Spark 兩座 25 層曲線造型高塔組成、限量僅 616 戶（單邊走廊超低密度設計），雄踞杜春合與聯坊雙大道交匯門戶，2026 年底率先邁入完工交屋階段，現買即可搶先入住與收租！',
        cn: '117.4 公頃国际新中心 The Global City 最先落成亮燈的高层旗艦地标！由 Glow 与 Spark 兩座 25 层曲线造型高塔組成、限量仅 616 户（单边走廊超低密度设计），雄踞杜春合与联坊双大道交匯门户，2026 年底率先邁入完工交房階段，现买即可抢先入住与收租！',
        en: 'Masteri Grand View – The Global City by Masterise Homes® in District 2, HCMC.',
        vi: 'Masteri Grand View – The Global City — Chủ đầu tư Masterise Homes® tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/masteri-grand-view/hero.jpg', caption: { tw: 'Masteri Grand View 完工點燈雙塔', cn: 'Masteri Grand View 完工点燈双塔', en: 'Masteri Grand View – The Global City' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    },

    {
      id: 'eaton-park',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'construction',
      featured: true,
      isFlagship: true,
      pinLabel: { tw: '🌿 Eaton Park', cn: '🌿 Eaton Park', en: '🌿 Eaton Park', vi: '🌿 Eaton Park' },
      name: {
        tw: 'Eaton Park – Gamuda Land（梅志壽大道馬來西亞國寶級 6 塔・已封頂）',
        cn: 'Eaton Park – Gamuda Land（梅志壽大道馬来西亚国寶级 6 塔・已封顶）',
        en: 'Eaton Park – Gamuda Land (Mai Chi Tho)',
        vi: 'Eaton Park – Gamuda Land (Mai Chi Tho)'
      },
      developer: 'Gamuda Land（馬來西亞上市集團）',
      district: { tw: '第二郡', cn: '第二郡', en: 'District 2', vi: 'Quận 2' },
      locationText: {
        tw: '胡志明市・第二郡・第二郡安富梅志壽大道首排・正對迪芝國家體育園區',
        cn: '胡志明市・第二郡・第二郡安富梅志壽大道首排・正对迪芝国家体育园区',
        en: 'Eaton Park Gamuda Land - Mai Chi Tho D2, District 2, HCMC',
        vi: 'Eaton Park Gamuda Land - Mai Chi Tho D2, District 2, HCMC'
      },
      lat: 10.797629,
      lng: 106.753493,
      mapsUrl: 'https://maps.app.goo.gl/3YhmTaDJde9Qn3199',
      embedDetailUrl: './projects/eaton-park.html?embed=1',
      detailPageUrl: './projects/eaton-park.html',
      unitPriceVnd: 155000000,
      totalPriceMinVnd: 7800000000,
      totalPriceMaxVnd: 42000000000,
      areaMinSqm: 52,
      areaMaxSqm: 242,
      defaultCalcAreaSqm: 73,
      defaultCalcRentVnd: 29000000,
      handover: { tw: '6 塔已全面封頂（一期 2027 Q1・壓軸塔 2027 底–2028 初交屋）', cn: '6 塔已全面封顶（一期 2027 Q1・压轴塔 2027 底–2028 初交房）', en: 'All 6 Towers Topped Out (2027–2028)', vi: 'Dự kiến 2028' },
      ownership: { tw: '越南公民長期產權；外國人配額適用 50 年。', cn: '越南公民长期产权；外国人配额适用 50 年。', en: 'Freehold (VN) / 50-year foreign quota.', vi: 'Sở hữu lâu dài (Người Việt) / 50 năm (Người nước ngoài).' },
      scale: { tw: '6 棟（29–39F）全面封頂・2027 Q1–2028 陸續交屋', cn: '6 栋（29–39F）全面封顶・2027 Q1–2028 陆續交房', en: 'Eaton Park – Gamuda Land (Mai Chi Tho) — Gamuda Land' },
      unitTypes: { tw: '1PN (52–55㎡)・2PN (70–75㎡)・3PN (93–95㎡)・Duplex・Penthouse (195–242㎡)', cn: '1PN (52–55㎡)・2PN (70–75㎡)・3PN (93–95㎡)・Duplex・Penthouse (195–242㎡)', en: '52㎡ ～ 242㎡', vi: '1PN (52–55㎡) · 2PN (70–75㎡) · 3PN (93–95㎡) · Duplex · Penthouse (195–242㎡)' },
      areaRangeText: '52㎡ ～ 242㎡',
      pricePerSqmText: { tw: '約 14000 – 17500 萬越盾 / ㎡', cn: '约 14000 – 17500 万越盾 / ㎡', en: 'Approx. 155M VND / sqm', vi: '~155 triệu VNĐ / m²' },
      totalPriceRangeText: { tw: '約 78 億 ～ 420 億越南盾', cn: '约 78 亿 ～ 420 亿越南盾', en: '7.8B – 42B VND', vi: '~7.8 – 42 Tỷ VNĐ' },
      tags: {
        tw: ['6塔已全面封頂', '馬來西亞Gamuda精工', '交屋前僅付30%', '梅志壽首排＋寵物友善'],
        cn: ['6塔已全面封顶', '馬来西亚Gamuda精工', '交房前仅付30%', '梅志壽首排＋寵物友善'],
        en: ['Under Construction', 'Gamuda Land', 'District 2'],
        vi: ['Đang xây dựng', 'Gamuda Land', 'Quận 2']
      },
      summary: {
        tw: '胡志明第二郡近年開盤即秒殺的現象級神盤！由馬來西亞最大基礎建設與地產集團 Gamuda Land 打造，雄踞 梅志壽大道正首排、坐擁 1 公里生態運河步道與寵物友善社區。全部 6 座高塔（29–39 層）已於 2026 年底全面封頂進行外牆精裝！壓軸 Alpine (A1) ＆ Forest (A2) 更祭出交屋前僅付 30% 的超狂付款禮遇！',
        cn: '胡志明第二郡近年开盤即秒殺的现象级神盤！由馬来西亚最大基礎建设与地产集团 Gamuda Land 打造，雄踞 梅志壽大道正首排、坐拥 1 公里生态运河步道与寵物友善社区。全部 6 座高塔（29–39 层）已於 2026 年底全面封顶进行外牆精装！壓軸 Alpine (A1) ＆ Forest (A2) 更祭出交房前仅付 30% 的超狂付款禮遇！',
        en: 'Eaton Park – Gamuda Land (Mai Chi Tho) by Gamuda Land in District 2, HCMC.',
        vi: 'Eaton Park – Gamuda Land (Mai Chi Tho) — Chủ đầu tư Gamuda Land tại Quận 2, TP.HCM.'
      },
      images: [
        { src: './assets/projects/eaton-park/hero.jpg', caption: { tw: 'Eaton Park 六塔流線外觀', cn: 'Eaton Park 六塔流线外观', en: 'Eaton Park – Gamuda Land (Mai Chi Tho)' } }
      ],
      disclaimer: { tw: '市場行情與租金依 2025–2026 現況整理，實際價格與外國人配額以最新成交與合約為準。', cn: '市场行情与租金依 2025–2026 现况整理，实际价格与外国人配额以最新成交与合同为准。', en: 'Market estimates based on 2025–2026 listings; subject to actual unit & contract.', vi: 'Giá bán và giá thuê tham khảo theo thị trường 2025–2026; giá thực tế tùy căn hộ và hợp đồng.' }
    }
    // === BATCH-37-END ===
  ],

  // 4. 最新建案動態／優惠快訊（顯示於「買房指南」上方）
  updates: [
    {
      date: '2026 / 12',
      projectId: 'tt-genesis',
      badge: { tw: '全新上線', cn: '全新上线', en: 'New Launch', vi: 'Mới ra mắt' },
      title: {
        tw: 'TT GENESIS 南西貢日式雙塔首發 LUCIS 塔・88 項公設與 7 款 3D 格局上線',
        cn: 'TT GENESIS 南西贡日式双塔首发 LUCIS 塔・88 项公设与 7 款 3D 格局上线',
        en: 'TT GENESIS – LUCIS Tower Launch with 88 Amenities & 7 3D Layouts',
        vi: 'TT GENESIS – Ra mắt tháp LUCIS chuẩn Nhật với 88 tiện ích & 7 layout 3D'
      },
      desc: {
        tw: '鄰近富美興 3 分鐘，1.9 公頃雙 30 層高塔（1,438 戶）、RICONS 承建，市場參考單價約 6900 萬越盾/㎡起。',
        cn: '邻近富美兴 3 分钟，1.9 公顷双 30 层高塔（1,438 户）、RICONS 承建，市场参考单价约 6900 万越盾/㎡起。',
        en: '3 min to Phu My Hung, 1.9 ha twin 30F towers (1,438 units) by TT Capital & RICONS, ref from ~69M VND/sqm.',
        vi: 'Cách Phú Mỹ Hưng 3 phút, 2 tháp 30 tầng (1.438 căn) do RICONS tổng thầu, đơn giá tham khảo từ ~69 triệu/m².'
      }
    },
    {
      date: '2026 / 12',
      projectId: 'masteri-ct2-flagship',
      badge: { tw: '熱門開盤', cn: '热门开盘', en: 'Hot Launch', vi: 'Mở bán nổi bật' },
      title: {
        tw: 'Masteri CT2 – The Global City 7 大格局圖與三大付款方案上線',
        cn: 'Masteri CT2 – The Global City 7 大格局图与三大付款方案上线',
        en: 'Masteri CT2 – 7 Floor Plans & 3 Payment Policies Live',
        vi: 'Masteri CT2 – The Global City: Trọn bộ 7 mặt bằng & 3 phương án thanh toán'
      },
      desc: {
        tw: '胡志明第 2 郡核心大城，參考單價約 8500–11000 萬越盾/㎡，附贈 24 個月管理費與最高 12% 提前付款折扣。',
        cn: '胡志明第 2 郡核心大城，参考单价约 8500–11000 万越盾/㎡，附赠 24 个月管理费与最高 12% 提前付款折扣。',
        en: 'District 2 flagship with 85M–110M VND/sqm ref price, 24-month free management fee & up to 12% discount.',
        vi: 'Tọa lạc tại KĐT The Global City (Quận 2), tặng 24 tháng phí quản lý và chiết khấu thanh toán sớm đến 12%.'
      }
    },
    {
      date: '2026 / 12',
      projectId: 'metronas-thu-thiem',
      badge: { tw: 'TOD 5.0 指標', cn: 'TOD 5.0 指标', en: 'TOD 5.0 Flagship', vi: 'Biểu tượng TOD 5.0' },
      title: {
        tw: 'Metronas Thủ Thiêm (The Orbis) 守添超級車站雙塔・每季僅付 5%',
        cn: 'Metronas Thủ Thiêm (The Orbis) 守添超级车站双塔・每季仅付 5%',
        en: 'Metronas The Orbis – 53–60F Twin Towers at Thu Thiem Super-Station',
        vi: 'Metronas Thủ Thiêm (The Orbis) – Tháp đôi 53–60 tầng tại ga TOD, thanh toán 5%/quý'
      },
      desc: {
        tw: 'SonKim Land × 日建設計打造三鐵共構超級樞紐，完整收錄 13 款戶型格局與 2026–2030 超長分期表。',
        cn: 'SonKim Land × 日建设计打造三铁共构超级枢纽，完整收录 13 款户型格局与 2026–2030 超长分期表。',
        en: '13 unit layouts, 5% quarterly schedule through 2030, integrated with Metro 2, Airport Rail & HSR.',
        vi: 'SonKim Land × Nikken Sekkei phát triển, kết nối 3 tuyến đường sắt, trọn bộ 13 layout và lịch thanh toán giãn đến 2030.'
      }
    },
    {
      date: '2026 / 11',
      projectId: 'celesta-gold',
      badge: { tw: '早鳥折 2%', cn: '早鸟折 2%', en: '2% Early Bird', vi: 'Ưu đãi sớm 2%' },
      title: {
        tw: 'Celesta Gold（新加坡吉寶×日本野村）5% 簽約・交屋僅付 20%',
        cn: 'Celesta Gold（新加坡吉宝×日本野村）5% 签约・交房仅付 20%',
        en: 'Celesta Gold – 5% SPA & 20% Until Handover by Keppel & Nomura',
        vi: 'Celesta Gold (Keppel × Nomura) – Ký HĐMB 5%, thanh toán 20% đến khi nhận nhà'
      },
      desc: {
        tw: '南西貢阮友壽大道緊鄰富美興 5 分鐘，參考單價約 9800 萬越盾/㎡，快付享 7% 回饋並贈 2 年管理費。',
        cn: '南西贡阮友寿大道紧邻富美兴 5 分钟，参考单价约 9800 万越盾/㎡，快付享 7% 回馈并赠 2 年管理费。',
        en: '5 min from Phu My Hung, 50+ amenities, 98M VND/sqm est., 7% fast-payment rebate.',
        vi: 'Mặt tiền Nguyễn Hữu Thọ, cách Phú Mỹ Hưng 5 phút, hơn 50 tiện ích, ưu đãi thanh toán nhanh 7% & tặng 2 năm phí quản lý.'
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
