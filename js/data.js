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

  // 3. 公寓建案資料清單（要新增建案時，直接複製一組 { ... } 貼在下面即可）
  projects: [
    {
      id: 'masteri-ct2-flagship',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'presale',
      featured: true,
      isFlagship: true,
      pinLabel: {
        tw: '👑 Masteri CT2 旗艦版',
        cn: '👑 Masteri CT2 旗舰版',
        en: '👑 Masteri CT2 Full'
      },
      name: {
        tw: 'Masteri CT2 – The Global City（完整旗艦專頁）',
        cn: 'Masteri CT2 – The Global City（完整旗舰专页）',
        en: 'Masteri CT2 – The Global City (Full Brochure)'
      },
      developer: 'Masterise Homes®',
      district: {
        tw: '第二郡',
        cn: '第二郡',
        en: 'District 2'
      },
      locationText: {
        tw: '胡志明市・第 2 郡 The Global City（新精準定位）',
        cn: '胡志明市・第 2 郡 The Global City（新精准定位）',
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
        tw: '兩座 25-26 層高的塔樓，一個 5 層高的裙樓，以及兩層地下室。',
        cn: '两座 25-26 层高的塔楼，一个 5 层高的裙楼，以及两层地下室。',
        en: 'Two 25–26 storey residential towers, a 5-storey commercial podium, and 2 basements.'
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
        tw: ['7大格局圖', '開盤價目表', '三大付款方案', '26項公設', '有外國人配額'],
        cn: ['7大格局图', '开盘价目表', '三大付款方案', '26项公设', '有外国人配额'],
        en: ['7 Floor Plans', 'Price Table', '3 Payment Plans', '26 Amenities', 'Foreign Quota']
      },
      summary: {
        tw: '完整旗艦建案專頁：收錄 15 分鐘生活圈交通、B 棟樓層平面圖、7 大房型互動格局圖、26 項公設、各房型參考均價表、三大付款優惠方案與 30% 自備款資金試算。',
        cn: '完整旗舰建案专页：收录 15 分钟生活圈交通、B 栋楼层平面图、7 大房型互动格局图、26 项公设、各房型参考均价表、三大付款优惠方案与 30% 自备款资金试算。',
        en: 'Full flagship brochure with 15-min connectivity, Tower B floor plan, 7 unit layouts, 26 amenities, pricing table, 3 payment policies & cashflow calculator.'
      },
      images: [
        {
          src: './assets/projects/masteri-ct2/01-fountain-twilight.jpg',
          caption: {
            tw: '黃昏音樂噴泉水舞湖景實境示意',
            cn: '黄昏音乐喷泉水舞湖景实境示意',
            en: 'Twilight Musical Fountain Lake View'
          }
        }
      ],
      disclaimer: {
        tw: '圖面與參考面積依 Masterise Homes 公開資料。總面積（GSA）以牆體中心線計算，室內淨面積（NSA）依室內淨空計算。實際格局、面積與銷售狀態以書面資料為準。',
        cn: '图面与参考面积依 Masterise Homes 公开资料。总面积（GSA）以墙体中心线计算，室内净面积（NSA）依室内净空计算。实际格局、面積与销售状态以书面资料为准。',
        en: 'Layouts and reference areas are based on public materials from Masterise Homes.'
      }
    },
    {
      id: 'masteri-ct2-global-city',
      cityId: 'hcmc',
      zoneId: 'q2',
      status: 'presale', // 可填：'presale'(預售屋) | 'construction'(興建中) | 'ready'(成屋)
      featured: true,
      pinLabel: {
        tw: '🏢 Masteri CT2 精簡版',
        cn: '🏢 Masteri CT2 精简版',
        en: '🏢 Masteri CT2 Brief'
      },
      name: {
        tw: 'Masteri CT2 – The Global City（精簡簡介版）',
        cn: 'Masteri CT2 – The Global City（精简简介版）',
        en: 'Masteri CT2 – The Global City (Brief)'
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
      lat: 10.800912,
      lng: 106.770578,
      mapsUrl: 'https://maps.app.goo.gl/XUgbPh9bEXTH1meP7',
      detailPageUrl: './projects/masteri-ct2.html',

      // 價格與投資參考數值（供顯示與一鍵帶入投報試算）
      unitPriceVnd: 110000000,           // 每平米單價（越盾）：1.1 億 VND/㎡
      totalPriceMinVnd: 2890000000,      // 最低總價（越盾）：28.9 億 VND
      totalPriceMaxVnd: 10680000000,     // 最高總價（越盾）：106.8 億 VND
      areaMinSqm: 25.4,                  // 最小面積（㎡）
      areaMaxSqm: 111.6,                 // 最大面積（㎡）
      defaultCalcAreaSqm: 70,            // 帶入試算時的預設參考面積（㎡）
      defaultCalcRentVnd: 28000000,      // 帶入試算時的預估參考月租（越盾，僅供試算起點可自行修改）

      // 建案詳細規格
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
        tw: '兩座 25-26 層高的塔樓，一個 5 層高的裙樓（用於商業、服務和辦公空間），以及兩層地下室。',
        cn: '两座 25-26 层高的塔楼，一个 5 层高的裙楼（用于商业、服务和办公空间），以及两层地下室。',
        en: 'Two 25–26 storey residential towers, a 5-storey commercial, service & office podium, and 2 basement levels.'
      },
      unitTypes: {
        tw: '套房 ～ 四房',
        cn: '套房 ～ 四房',
        en: 'Studio – 4 Bedroom'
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

      // 亮點特色標籤
      tags: {
        tw: ['近未來機場捷運', '國際學校', '有外國人配額', '音樂噴泉湖景', '26項室內外公設'],
        cn: ['近未来机场捷运', '国际学校', '有外国人配额', '音乐喷泉湖景', '26项室内外公设'],
        en: ['Near Future Metro', 'International Schools', 'Foreign Quota', 'Musical Fountain View', '26 Amenities']
      },

      // 簡短介紹
      summary: {
        tw: '坐落於胡志明市第 2 郡國際指標大城 The Global City 核心區，由知名品牌開發商 Masterise Homes® 打造。緊鄰亞洲指標音樂噴泉水舞湖景與大型商場規劃，結合 5 層商辦裙樓與 26 項室內外度假級公設（7 項室內＋19 項戶外），並提供外國人購屋配額，兼具自住質感與長期增值潛力。',
        cn: '坐落于胡志明市第 2 郡国际指标大城 The Global City 核心区，由知名品牌开发商 Masterise Homes® 打造。紧邻亚洲指标音乐喷泉水舞湖景与大型商场规划，结合 5 层商办裙楼与 26 项室内外度假级公设（7 项室内＋19 项户外），并提供外国人购房配额，兼具自住质感与长期增值潜力。',
        en: 'Located in the heart of The Global City in District 2, Ho Chi Minh City, developed by Masterise Homes®. Overlooking the iconic musical fountain canal and planned mega-mall, featuring a 5-storey commercial podium, 26 indoor & outdoor resort amenities, and foreign buyer quota.'
      },

      // 圖片清單（支援點擊全螢幕放大檢視）
      images: [
        {
          src: './assets/projects/masteri-ct2/01-fountain-twilight.jpg',
          caption: {
            tw: '黃昏音樂噴泉水舞湖景實境示意',
            cn: '黄昏音乐喷泉水舞湖景实境示意',
            en: 'Twilight Musical Fountain Lake View'
          }
        },
        {
          src: './assets/projects/masteri-ct2/02-exterior-render.png',
          caption: {
            tw: 'Masteri CT2 雙塔建築外觀透視',
            cn: 'Masteri CT2 双塔建筑外观透视',
            en: 'Masteri CT2 Twin Towers Exterior Render'
          }
        },
        {
          src: './assets/projects/masteri-ct2/03-masterplan.jpg',
          caption: {
            tw: 'The Global City 全區總平面分區圖（01 為 CT2 位置）',
            cn: 'The Global City 全区总平面分区图（01 为 CT2 位置）',
            en: 'The Global City Master Plan (Zone 01: CT2)'
          }
        },
        {
          src: './assets/projects/masteri-ct2/04-facilities.jpg',
          caption: {
            tw: '公設配置示意：室內 7 項＋戶外 19 項設施',
            cn: '公设配置示意：室内 7 项＋户外 19 项设施',
            en: 'Amenities Map: 7 Indoor + 19 Outdoor Facilities'
          }
        },
        {
          src: './assets/projects/masteri-ct2/05-floorplan-b.jpg',
          caption: {
            tw: 'B 棟標準層平面圖（7/8A 至 24 樓・共 27 戶）',
            cn: 'B 栋标准层平面图（7/8A 至 24 楼・共 27 户）',
            en: 'Tower B Typical Floor Plan (Floors 7/8A – 24)'
          }
        }
      ],

      // 專屬免責聲明
      disclaimer: {
        tw: '圖面與參考面積依 Masterise Homes 公開資料。總面積（GSA）以牆體中心線計算，室內淨面積（NSA）依室內淨空計算。實際格局、面積與銷售狀態以書面資料為準。',
        cn: '图面与参考面积依 Masterise Homes 公开资料。总面积（GSA）以墙体中心线计算，室内净面积（NSA）依室内净空计算。实际格局、面积与销售状态以书面资料为准。',
        en: 'Layouts and reference areas are based on public materials from Masterise Homes. Gross Sellable Area (GSA) is measured to wall centerlines; Net Sellable Area (NSA) is measured by interior clear area. Actual floor plans, areas, and availability are subject to written contract documents.'
      }
    }
  ],

  // 4. 最新建案動態／優惠快訊（顯示於「買房指南」上方）
  updates: [
    {
      date: '2026',
      projectId: 'masteri-ct2-flagship',
      badge: { tw: '旗艦完整版', cn: '旗舰完整版', en: 'Full Brochure' },
      title: {
        tw: 'Masteri CT2 – The Global City 完整建案專頁上線（含格局圖與價目表）',
        cn: 'Masteri CT2 – The Global City 完整建案专页上线（含格局图与价目表）',
        en: 'Masteri CT2 – The Global City Full Brochure Now Live'
      },
      desc: {
        tw: '胡志明第 2 郡核心大城，參考單價約 1.1 億越盾/㎡，完整收錄 7 大格局圖、開盤均價表與三大付款優惠方案。點選即可於網站內直接瀏覽！',
        cn: '胡志明第 2 郡核心大城，参考单价约 1.1 亿越盾/㎡，完整收录 7 大格局图、开盘均价表与三大付款优惠方案。点选即可于网站内直接浏览！',
        en: 'Located in District 2 The Global City, starting around 110M VND/sqm with 7 floor plans, pricing table & 3 payment plans.'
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
