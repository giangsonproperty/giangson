/**
 * ============================================================================
 * 越南江山不動產 — 精選社區出租房源資料庫 (js/rentals-data.js)
 * ============================================================================
 * 【日後如何新增 / 下架 / 修改出租物件？（只需改這個檔案）】
 *  1. 複製下方 items 陣列裡的任一筆 { ... } 區塊貼在後面，換一個新編號（如 GS-DEF02）。
 *  2. projectId 填寫建案代號（與 projects/xxx.html 檔名一致，如 'define'、'lumiere-riverside'）。
 *  3. status：
 *     - 'available' = 🟢 隨時可看房／立即入住
 *     - 'soon'      = 🟡 即將釋出（於 moveIn 字段寫時間）
 *     - 'rented'    = ⚪ 已出租（設為 rented 後，建案頁面與地圖會自動隱藏招租計數）
 *  4. 若房源已確定實租金額（以「萬越盾」為單位），填寫 rentWan: 13000（代表 13,000 萬越盾/月）；
 *     若需洽詢最新實租，設為 rentWan: null 並填寫 rentText。
 *  5. 修改後請同步 index.html（或執行打包腳本），並推上 GitHub 即刻生效！
 * ============================================================================
 */

window.GS_RENTALS = {
  /** 全部已交屋成屋建案（共 50 案，自動開啟建案頁「社區租屋」入口） */
  readyProjectIds: ['lumiere-riverside', 'grand-marina-saigon', 'vcp-the-central', 'vcp-the-park', 'vcp-the-landmark', 'vcp-landmark-81', 'vgp-the-rainbow', 'vgp-the-origami', 'vgp-beverly-solari', 'vgp-the-beverly', 'vgp-glory-heights', 'vgp-masteri-centre-point', 'vgp-lumiere-boulevard', 'vgp-the-opus-one', 'empire-linden', 'empire-cove', 'lotte-eco-smart-city', 'metropole-crest', 'metropole-opera', 'metropole-opusk', 'thu-thiem-zeit-river', 'new-city-thu-thiem', 'the-sun-avenue', 'estella-heights', 'the-estella', 'feliz-en-vista', 'vista-verde', 'define', 'sunwah-pearl', 'vinhomes-golden-river', 'the-marq', 'thao-dien-pearl', 'masteri-thao-dien', 'masteri-an-phu', 'gateway-thao-dien', 'the-vista-an-phu', 'q7-saigon-riverside', 'an-gia-riverside', 'an-gia-sky89', 'an-gia-river-panorama', 'midtown-grande', 'midtown-symphony', 'midtown-signature', 'midtown-peak', 'riviera-point', 'the-infiniti', 'sunshine-sky-city', 'eco-green-saigon', 'diamond-island', 'imperia-sensa-park'],

  /** 各社區共通物業與雜費備註（選填，未填者顯示通用標準說明） */
  communityMeta: {
    define: {
      mgmtFee: {
        tw: '約 900 萬越盾 / 月（實際依管委會每月帳單，水電網路按國營／電信帳單實付）',
        cn: '约 900 万越盾 / 月（实际依管委会每月账单，水电网络按国营／电信账单实付）',
        en: 'Approx. 9M VND / month (per monthly Management Office bill; utilities billed separately)',
        vi: 'Khoảng 9 Triệu VNĐ / tháng (theo hóa đơn Ban quản lý hằng tháng; điện nước internet theo hóa đơn nhà cung cấp)'
      },
      utilities: {
        tw: '電費、水費與網路費按國營／電信帳單實付',
        cn: '电费、水费与网络费按国营／电信账单实付',
        en: 'Electricity, water & internet billed separately per official utility invoices',
        vi: 'Điện, nước và internet thanh toán theo hóa đơn thực tế nhà cung cấp'
      },
      parkingNote: {
        tw: '全自動智慧車庫（車位另租，依管委會規定）',
        cn: '全自动智慧车库（车位另租，依管委会规定）',
        en: 'Automated smart garage (parking rented separately per management rules)',
        vi: 'Hầm đỗ xe thông minh tự động (thuê chỗ đỗ riêng theo quy định BQL)'
      }
    },
    'q7-saigon-riverside': {
      mgmtFee: {
        tw: '約 1.1 – 1.21 萬越盾 / ㎡ / 月（本社區另有「含管理費」與「不含管理費」物件可選）',
        cn: '约 1.1 – 1.21 万越盾 / ㎡ / 月（本社区另有「含管理费」与「不含管理费」房源可选）',
        en: 'Approx. 11,000 – 12,100 VND / m² / month (listings specify whether included)',
        vi: 'Khoảng 11.000 – 12.100 VNĐ / m² / tháng (tùy căn đã gồm hoặc chưa gồm)'
      },
      utilities: {
        tw: '電費、水費與網路費按國營／電信帳單實付',
        cn: '电费、水费与网络费按国营／电信账单实付',
        en: 'Electricity, water & internet billed separately per official utility invoices',
        vi: 'Điện, nước và internet thanh toán theo hóa đơn thực tế nhà cung cấp'
      },
      parkingNote: {
        tw: '車位另租（依社區管委會收費規定）',
        cn: '车位另租（依社区管委会收费规定）',
        en: 'Parking rented separately (per building management fee schedule)',
        vi: 'Thuê chỗ đỗ xe riêng (theo biểu phí Ban quản lý)'
      }
    },
    'lumiere-riverside': {
      mgmtFee: {
        tw: '五星級飯店標準物業管理（本社區另有「含管理費」物件可選，實際依屋主租約為準）',
        cn: '五星级酒店标准物业管理（本社区另有「含管理费」房源可选，实际依房东租约为准）',
        en: '5-star hotel-standard property management (listings specify whether management fee is included)',
        vi: 'Quản lý vận hành chuẩn khách sạn 5 sao (tùy căn đã bao gồm phí quản lý trong giá thuê)'
      },
      utilities: {
        tw: '電費、水費與網路費按國營／電信帳單實付',
        cn: '电费、水费与网络费按国营／电信账单实付',
        en: 'Electricity, water & internet billed separately per official utility invoices',
        vi: 'Điện, nước và internet thanh toán theo hóa đơn thực tế nhà cung cấp'
      },
      parkingNote: {
        tw: '車位另租（依社區管委會收費規定）',
        cn: '车位另租（依社区管委会收费规定）',
        en: 'Parking rented separately (per building management fee schedule)',
        vi: 'Thuê chỗ đỗ xe riêng (theo biểu phí Ban quản lý)'
      }
    },
    'eco-green-saigon': {
      mgmtFee: {
        tw: '約 1.5 – 1.65 萬越盾 / ㎡ / 月（實際依管委會每月帳單為準）',
        cn: '约 1.5 – 1.65 万越盾 / ㎡ / 月（实际依管委会每月账单为准）',
        en: 'Approx. 15,000 – 16,500 VND / m² / month (per monthly Management Office bill)',
        vi: 'Khoảng 15.000 – 16.500 VNĐ / m² / tháng (theo hóa đơn Ban quản lý hằng tháng)'
      },
      utilities: {
        tw: '水、電、網路費按國營／電信帳單實付',
        cn: '水、电、网络费按国营／电信账单实付',
        en: 'Water, electricity & internet billed separately per official utility invoices',
        vi: 'Nước, điện và internet thanh toán theo hóa đơn thực tế nhà cung cấp'
      },
      parkingNote: {
        tw: '車位另租（依社區管委會收費規定）',
        cn: '车位另租（依社区管委会收费规定）',
        en: 'Parking rented separately (per building management fee schedule)',
        vi: 'Thuê chỗ đỗ xe riêng (theo biểu phí Ban quản lý)'
      }
    }
  },

  /** 上架中出租物件清單 */
  items: [
    {
      id: 'GS-DEF01',
      projectId: 'define',
      status: 'available', // 'available' | 'soon' | 'rented'
      floorTier: 'high',   // 'low' | 'mid' | 'high'
      kuulaUrl: 'https://giangsonproperty.github.io/giangson-vr-media/vr.html?unit=GS-Define-01',
      moveIn: {
        tw: '隨時可入住',
        cn: '随时可入住',
        en: 'Ready to Move In Now',
        vi: 'Dọn vào ở ngay'
      },
      title: {
        tw: 'DEFINE 高樓層・Jardin 3 房 4 衛私人電梯空中花園美宅',
        cn: 'DEFINE 高楼层・Jardin 3 房 4 卫私人电梯空中花园美宅',
        en: 'DEFINE High Floor · Jardin 3BR/4BA Private-Lift Sky Garden Residence',
        vi: 'DEFINE Tầng Cao · Căn hộ Jardin 3PN 4WC Thang Máy Riêng & Vườn Trên Không'
      },
      roomType: {
        tw: '3 房 4 衛（Jardin 空中花園戶＋雙廚房＋私人電梯廳）',
        cn: '3 房 4 卫（Jardin 空中花园户＋双厨房＋私人电梯厅）',
        en: '3BR / 4BA (Jardin Sky Garden + Wet & Dry Kitchen + Private Lift)',
        vi: '3PN 4WC (Căn Jardin Vườn Trên Không + 2 Bếp + Thang Máy Riêng)'
      },
      areaSqm: {
        tw: '權狀 220 ㎡ ／ 室內淨面積 197 ㎡',
        cn: '权状 220 ㎡ ／ 室内净面积 197 ㎡',
        en: '220 m² GSA / 197 m² NSA',
        vi: '220 m² tim tường / 197 m² thông thủy'
      },
      furniture: {
        tw: '全套設計師精裝家具（Full nội thất）',
        cn: '全套设计师精装家具（Full nội thất）',
        en: 'Full Designer Furnished (Move-in quality interior)',
        vi: 'Đầy đủ nội thất cao cấp thiết kế sẵn (Full nội thất)'
      },
      rentWan: 12000, // 120,000,000 VND / 月 = 1.2 億越盾 / 月
      rentText: {
        tw: '1.2 億越盾 / 月',
        cn: '1.2 亿越盾 / 月',
        en: '120M VND / month',
        vi: '120 Triệu VNĐ / tháng'
      },
      mgmtFeeIncluded: {
        tw: '不含管理費（水電網另計）',
        cn: '不含管理费（水电网另计）',
        en: 'Excl. management fee & utilities',
        vi: 'Chưa bao gồm phí quản lý & điện nước'
      },
      mgmtFeeDetail: {
        tw: '不含管理費（管理費約 900 萬越盾 / 月，實際依管委會每月帳單，水電網路按國營／電信帳單實付）',
        cn: '不含管理费（管理费约 900 万越盾 / 月，实际依管委会每月账单，水电网络按国营／电信账单实付）',
        en: 'Excl. mgmt fee (~9M VND / mo, per monthly Management bill; utilities by official invoices)',
        vi: 'Chưa gồm phí quản lý (~9 Triệu VNĐ / tháng theo hóa đơn BQL; điện nước net theo hóa đơn thực tế)'
      },
      depositAndTerm: {
        tw: '押三付一・最短租期 1 年',
        cn: '押三付一・最短租期 1 年',
        en: '3 months deposit, 1 month advance · Min. 1-year lease',
        vi: 'Đặt cọc 3 tháng, thanh toán 1 tháng · Hợp đồng tối thiểu 1 năm'
      },
      petPolicy: {
        tw: '禁止養寵物',
        cn: '禁止养宠物',
        en: 'No pets allowed',
        vi: 'Không nuôi thú cưng'
      },
      parking: {
        tw: '車位另租（社區全自動智慧車庫系統）',
        cn: '车位另租（社区全自动智慧车库系统）',
        en: 'Parking rented separately (Automated smart car garage)',
        vi: 'Thuê chỗ đỗ xe riêng (Hầm đỗ xe thông minh tự động)'
      },
      tempResidence: {
        tw: '可協助外國住戶辦理合法暫住證登記（Tạm trú）',
        cn: '可协助外国住户办理合法暂住证登记（Tạm trú）',
        en: 'Temporary Residence Registration (Tạm trú) support for expats',
        vi: 'Hỗ trợ đăng ký Tạm trú hợp pháp cho người nước ngoài'
      },
      vatInvoice: {
        tw: '可以開立公司報帳紅發票（VAT）',
        cn: '可以开立公司报账红发票（VAT）',
        en: 'Corporate Red VAT Invoice available',
        vi: 'Xuất hóa đơn đỏ (VAT) cho công ty'
      },
      highlights: {
        tw: ['空中花園露台', '高樓層視野', '私人電梯入戶', '可開紅發票', '🌐 720° 全景看房'],
        cn: ['空中花园露台', '高楼层视野', '私人电梯入户', '可开发票', '🌐 720° 全景看房'],
        en: ['Private Sky Garden', 'High Floor', 'Private Lift Lobby', 'VAT Invoice', '🌐 720° VR Tour'],
        vi: ['Vườn trên không', 'Tầng cao', 'Thang máy riêng', 'Xuất hóa đơn VAT', '🌐 Toàn cảnh 720°']
      },
      appliances: {
        tw: '義大利 Poliform 訂製系統櫃、瑞士 V-ZUG 嵌壁廚電、中島吧台＋中式熱炒內廚、大尺寸液晶電視、全屋空調、主臥獨立景觀浴缸與雙面盆、各室完整床組書桌衣櫃',
        cn: '意大利 Poliform 定制系统柜、瑞士 V-ZUG 嵌壁厨电、中岛吧台＋中式热炒内厨、大尺寸液晶电视、全屋空调、主卧独立景观浴缸与双面盆、各室完整床组书桌衣柜',
        en: 'Poliform wardrobes, Swiss V-ZUG kitchen appliances, wet + dry island kitchen, large Smart TV, ducted A/C, freestanding master bathtub with double vanity, fully outfitted 3 bedrooms',
        vi: 'Hệ tủ Poliform (Ý), bếp từ/lò nướng V-ZUG (Thụy Sĩ), bếp đảo kết hợp bếp kín nấu ăn, Smart TV lớn, điều hòa âm trần, bồn tắm nằm đôi & nội thất 3 phòng ngủ đầy đủ'
      },
      advisorNote: {
        tw: '江山實看點評：全棟僅 88 戶的超隱私摩納哥豪宅！本戶為高樓層 3 房 4 衛 Jardin 格局，屋主全新精裝、實木地板配大理石客餐廳極具質感，專屬私人電梯直接入戶，另有獨立內外雙廚房與空中花園露台，並支援 720° 線上實景全景賞屋，非常適合跨國高管家庭或企業主直接拎包入住。',
        cn: '江山实看点评：全栋仅 88 户的超隐私摩纳哥豪宅！本户为高楼层 3 房 4 卫 Jardin 户型，屋主全新精装、实木地板配大理石客餐厅极具质感，专属私人电梯直接入户，另有独立内外双厨房与空中花园露台，并支持 720° 在线实景全景看房，非常适合跨国高管家庭或企业主直接拎包入住。',
        en: 'Advisor Note: Ultra-private 88-unit Monaco-inspired residence on a high floor. Brand-new custom interior with marble living/dining area, private elevator access into the foyer, dual wet/dry kitchens, sky garden terrace, and an interactive 720° VR walkthrough — ideal for expat executives and families.',
        vi: 'Đánh giá từ Giang Sơn: Dự án siêu riêng tư chỉ 88 căn hộ phong cách Monaco. Căn hộ tầng cao layout Jardin 3PN 4WC bàn giao nội thất thiết kế mới tinh, thang máy riêng lên tận sảnh nhà, 2 bếp khô/ướt tiện nghi, sân vườn trên không và hỗ trợ xem nhà thực tế ảo Toàn cảnh 720° VR trực tuyến.'
      },
      photos: [
        { src: './assets/rentals/Define-01/01-living-1.jpg', cat: 'living', cap: { tw: '高挑高客廳實景（採光極佳）', cn: '高挑高客厅实景（采光极佳）', en: 'Bright High-Ceiling Living Room', vi: 'Phòng khách trần cao thoáng sáng' } },
        { src: './assets/rentals/Define-01/02-living-2.jpg', cat: 'living', cap: { tw: '客廳全景與客餐廳軸線', cn: '客厅全景与客餐厅轴线', en: 'Open Living & Dining Axis', vi: 'Không gian phòng khách & bàn ăn' } },
        { src: './assets/rentals/Define-01/03-dining-bar.jpg', cat: 'living', cap: { tw: '大理石餐廳與輕食中島吧台', cn: '大理石餐厅与轻食中岛吧台', en: 'Marble Dining & Dry Kitchen Bar', vi: 'Bàn ăn đá cẩm thạch & quầy bar' } },
        { src: './assets/rentals/Define-01/04-dining-living.jpg', cat: 'living', cap: { tw: '客餐廳開放大尺度視角', cn: '客餐厅开放大尺度视角', en: 'Spacious Dining & Living View', vi: 'Góc nhìn rộng phòng ăn & khách' } },
        { src: './assets/rentals/Define-01/05-sofa-detail.jpg', cat: 'living', cap: { tw: '真皮沙發與精裝細節質感', cn: '真皮沙发与精装细节质感', en: 'Leather Sofa & Interior Finishes', vi: 'Sofa da & chi tiết hoàn thiện' } },
        { src: './assets/rentals/Define-01/06-master-1.jpg', cat: 'master', cap: { tw: '主臥室實景（落地採光＋實木地板）', cn: '主卧室实景（落地采光＋实木地板）', en: 'Master Bedroom (Floor-to-Ceiling Glass)', vi: 'Phòng ngủ Master lát sàn gỗ tự nhiên' } },
        { src: './assets/rentals/Define-01/07-master-2.jpg', cat: 'master', cap: { tw: '主臥室與獨立化妝梳妝區', cn: '主卧室与独立化妆梳妆区', en: 'Master Suite & Vanity Desk', vi: 'Phòng ngủ Master & bàn trang điểm' } },
        { src: './assets/rentals/Define-01/08-master-3.jpg', cat: 'master', cap: { tw: '主臥步入式衣帽間入口', cn: '主卧步入式衣帽间入口', en: 'Master Bedroom & Walk-in Wardrobe', vi: 'Phòng ngủ Master & phòng thay đồ' } },
        { src: './assets/rentals/Define-01/09-master-bath.jpg', cat: 'bath', cap: { tw: '主臥豪宅衛浴（景觀獨立浴缸＋雙面盆）', cn: '主卧豪宅卫浴（景观独立浴缸＋双面盆）', en: 'Master Bath (Freestanding Tub & Double Sink)', vi: 'Phòng tắm Master (bồn tắm & 2 lavabo)' } },
        { src: './assets/rentals/Define-01/10-bedroom2-1.jpg', cat: 'bed', cap: { tw: '次臥二實景（溫潤木質套房）', cn: '次卧二实景（温润木质套房）', en: 'Bedroom 2 (Warm Wood En-suite)', vi: 'Phòng ngủ 2 phong cách gỗ ấm áp' } },
        { src: './assets/rentals/Define-01/11-bedroom2-2.jpg', cat: 'bed', cap: { tw: '次臥二落地窗與梳妝台', cn: '次卧二落地窗与梳妆台', en: 'Bedroom 2 Window & Vanity', vi: 'Phòng ngủ 2 cửa sổ kính & bàn trang điểm' } },
        { src: './assets/rentals/Define-01/12-bedroom2-3.jpg', cat: 'bed', cap: { tw: '次臥二大型頂天立地衣櫃', cn: '次卧二大型顶天立地衣柜', en: 'Bedroom 2 Built-in Wardrobe', vi: 'Phòng ngủ 2 hệ tủ quần áo cao trần' } },
        { src: './assets/rentals/Define-01/13-bedroom3-1.jpg', cat: 'bed', cap: { tw: '次臥三實景（含書桌與收納床架）', cn: '次卧三实景（含书桌与收纳床架）', en: 'Bedroom 3 with Study Desk', vi: 'Phòng ngủ 3 kèm bàn học & hộc tủ' } },
        { src: './assets/rentals/Define-01/14-bedroom3-2.jpg', cat: 'bed', cap: { tw: '次臥三柔粉色訂製臥榻書桌區', cn: '次卧三柔粉色定制卧榻书桌区', en: 'Bedroom 3 Custom Desk & Daylight', vi: 'Phòng ngủ 3 bàn học & ánh sáng tự nhiên' } },
        { src: './assets/rentals/Define-01/15-bedroom3-3.jpg', cat: 'bed', cap: { tw: '次臥三完整雙人床視角', cn: '次卧三完整双人床视角', en: 'Bedroom 3 Full Room Angle', vi: 'Phòng ngủ 3 góc nhìn toàn cảnh' } },
        { src: './assets/rentals/Define-01/16-floorplan.jpg', cat: 'plan', cap: { tw: 'Jardin 3 房 4 衛私人電梯＋空中花園平面圖', cn: 'Jardin 3 房 4 卫私人电梯＋空中花园平面图', en: 'Jardin 3BR Private-Lift Floor Plan', vi: 'Mặt bằng căn hộ Jardin 3PN thang máy riêng' } },
        { src: './assets/rentals/Define-01/17-exterior.jpg', cat: 'facility', cap: { tw: 'DEFINE 大樓建築外觀實景', cn: 'DEFINE 大楼建筑外观实景', en: 'DEFINE Tower Exterior', vi: 'Phối cảnh thực tế tòa nhà DEFINE' } },
        { src: './assets/rentals/Define-01/18-lobby.jpg', cat: 'facility', cap: { tw: '六星級挑高迎賓接待大廳', cn: '六星级挑高迎宾接待大厅', en: 'Grand Double-Height Arrival Lobby', vi: 'Sảnh đón lễ tân đẳng cấp 6 sao' } },
        { src: './assets/rentals/Define-01/19-lounge.jpg', cat: 'facility', cap: { tw: '住戶專屬奢華會客等候區', cn: '住户专属奢华会客等候区', en: 'Private Residents Lounge', vi: 'Phòng chờ tiếp khách sang trọng' } },
        { src: './assets/rentals/Define-01/20-pool.jpg', cat: 'facility', cap: { tw: '25 公尺鹽水無邊際泳池夜景實拍', cn: '25 米盐水无边际泳池夜景实拍', en: '25m Saltwater Infinity Pool (Night)', vi: 'Hồ bơi tràn bờ nước mặn 25m ban đêm' } }
      ]
    },

    {
      id: 'GS-Q7R01',
      projectId: 'q7-saigon-riverside',
      status: 'available',
      floorTier: 'high',
      youtubeId: 'VNrX0sxJOZ4',
      youtubeUrl: 'https://youtube.com/shorts/VNrX0sxJOZ4?feature=share',
      moveIn: {
        tw: '隨時可入住',
        cn: '随时可入住',
        en: 'Ready to Move In Now',
        vi: 'Dọn vào ở ngay'
      },
      title: {
        tw: 'Q7 Saigon Riverside 高樓層邊間・2 房 2 衛中庭景觀質感美宅',
        cn: 'Q7 Saigon Riverside 高楼层边间・2 房 2 卫中庭景观质感美宅',
        en: 'Q7 Saigon Riverside High Floor Corner · 2BR/2BA Courtyard View',
        vi: 'Q7 Saigon Riverside Tầng Cao Căn Góc · 2PN 2WC View Nội Khu Thoáng Mát'
      },
      roomType: {
        tw: '2 房 2 衛（邊間採光通風極佳格局）',
        cn: '2 房 2 卫（边间采光通风极佳户型）',
        en: '2BR / 2BA (Corner Unit · Bright & Cross-Ventilated)',
        vi: '2PN 2WC (Căn góc cực thoáng sáng & đón gió)'
      },
      areaSqm: {
        tw: '權狀 73.49 ㎡ ／ 室內淨面積 65.5 ㎡',
        cn: '权状 73.49 ㎡ ／ 室内净面积 65.5 ㎡',
        en: '73.49 m² GSA / 65.5 m² NSA',
        vi: '73,49 m² tim tường / 65,5 m² thông thủy'
      },
      furniture: {
        tw: '全屋訂製系統裝潢＋家電齊全（Full nội thất）',
        cn: '全屋定制系统装修＋家电齐全（Full nội thất）',
        en: 'Full Warm-Wood Custom Interior & Appliances',
        vi: 'Đầy đủ nội thất gỗ thiết kế & thiết bị gia dụng'
      },
      rentWan: 1500, // 15,000,000 VND / 月 = 1,500 萬越盾 / 月
      rentText: {
        tw: '1,500 萬越盾 / 月',
        cn: '1,500 万越盾 / 月',
        en: '15M VND / month',
        vi: '15 Triệu VNĐ / tháng'
      },
      mgmtFeeIncluded: {
        tw: '含管理費（水電網按帳單實付）',
        cn: '含管理费（水电网按账单实付）',
        en: 'Incl. Management Fee (Utilities billed separately)',
        vi: 'Đã bao gồm phí quản lý (Điện nước net theo hóa đơn)'
      },
      mgmtFeeDetail: {
        tw: '租金已含社區管理費；水電費與網路費按國營／電信帳單實付',
        cn: '租金已含社区管理费；水电费与网络费按国营／电信账单实付',
        en: 'Rent includes monthly mgmt fee; electricity, water & internet by official bills',
        vi: 'Giá thuê đã gồm phí QL; điện, nước, internet thanh toán theo hóa đơn thực tế'
      },
      depositAndTerm: {
        tw: '押二付一・最短租期 1 年',
        cn: '押二付一・最短租期 1 年',
        en: '2 months deposit, 1 month advance · Min. 1-year lease',
        vi: 'Đặt cọc 2 tháng, thanh toán 1 tháng · Hợp đồng tối thiểu 1 năm'
      },
      petPolicy: {
        tw: '禁止養寵物',
        cn: '禁止养宠物',
        en: 'No pets allowed',
        vi: 'Không nuôi thú cưng'
      },
      parking: {
        tw: '車位另租（依社區管委會收費）',
        cn: '车位另租（依社区管委会收费）',
        en: 'Parking rented separately (per Management Office rates)',
        vi: 'Thuê chỗ đỗ xe riêng (theo biểu phí Ban quản lý)'
      },
      tempResidence: {
        tw: '可協助外國住戶辦理合法暫住證登記（Tạm trú）',
        cn: '可协助外国住户办理合法暂住证登记（Tạm trú）',
        en: 'Temporary Residence Registration (Tạm trú) support for expats',
        vi: 'Hỗ trợ đăng ký Tạm trú hợp pháp cho người nước ngoài'
      },
      vatInvoice: {
        tw: '公司報帳發票費用另計（可協助配合開立）',
        cn: '公司报账发票费用另计（可协助配合开立）',
        en: 'Corporate tax invoice available (tax fee charged separately)',
        vi: 'Hỗ trợ xuất hóa đơn công ty (phí thuế tính riêng)'
      },
      highlights: {
        tw: ['高樓層邊間', '面中庭景觀', '含管理費', '附帶看影片'],
        cn: ['高楼层边间', '面中庭景观', '含管理费', '附带看视频'],
        en: ['High Floor Corner', 'Courtyard View', 'Incl. Mgmt Fee', 'Video Tour'],
        vi: ['Tầng cao căn góc', 'View nội khu', 'Bao phí quản lý', 'Có video thực tế']
      },
      appliances: {
        tw: '全屋訂製系統裝潢、壁掛電視、雙門冰箱、全屋冷氣空調、洗衣機、電磁爐、抽油煙機、熱水器、訂製玄關鞋櫃鏡、餐桌椅組、完整床組與收納衣櫃...等',
        cn: '全屋定制系统装修、壁挂电视、双门冰箱、全屋冷气空调、洗衣机、电磁炉、抽油烟机、热水器、定制玄关鞋柜镜、餐桌椅组、完整床组与收纳衣柜...等',
        en: 'Custom warm-wood cabinetry, Smart TV, double-door fridge, A/C, washing machine, induction hob, range hood, water heater, foyer shoe cabinet & mirror, dining set, bedroom sets & wardrobes, etc.',
        vi: 'Nội thất gỗ đồng bộ, Smart TV, tủ lạnh 2 cánh, điều hòa, máy giặt, bếp từ, máy hút mùi, máy nước nóng, tủ giày & gương sảnh vào, bàn ăn, giường tủ đầy đủ 2 phòng ngủ...'
      },
      advisorNote: {
        tw: '江山實看點評：稀有的「邊間高樓層」2 房 2 衛格局，全室雙面採光、通風涼爽且不西曬，窗外正對中庭花園與水舞景觀，視野開闊安靜！屋內採舒心原木奶油風訂製收納，家電從洗衣機、電磁爐、油煙機到熱水器一應俱全，且月租已貼心包含社區管理費，非常適合重視生活質感的外派白領或小家庭隨時拎包入住。',
        cn: '江山实看点评：稀有的「边间高楼层」2 房 2 卫户型，全室双面采光、通风凉爽且不西晒，窗外正对中庭花园与水舞景观，视野开阔安静！屋内采用舒心原木奶油风定制收纳，家电从洗衣机、电磁炉、油烟机到热水器一应俱全，且月租已贴心包含社区管理费，非常适合重视生活质感的外派白领或小家庭随时拎包入住。',
        en: 'Advisor Note: Desirable high-floor corner 2BR/2BA unit enjoying dual-aspect daylight, natural cross-breeze, and peaceful courtyard garden & fountain views. Warm minimalist wood cabinetry with full kitchen & laundry appliances, plus management fee included in rent — ready for immediate move-in.',
        vi: 'Đánh giá từ Giang Sơn: Căn góc 2PN 2WC tầng cao cực hiếm với 2 mặt thoáng đón gió tự nhiên, view trực diện vườn hoa nội khu và nhạc nước yên tĩnh. Nội thất gỗ tông kem ấm cúng, đầy đủ bếp từ, máy hút mùi, máy giặt, máy nước nóng và giá thuê đã bao gồm phí quản lý.'
      },
      photos: [
        { src: './assets/rentals/Q7Riverside-01/01-living-dining-1.jpg', cat: 'living', cap: { tw: '奶油原木風客廳與餐廳大空間（邊間採光佳）', cn: '奶油原木风客厅与餐厅大空间（边间采光佳）', en: 'Cream-Wood Living & Dining Room (Bright Corner)', vi: 'Phòng khách & bàn ăn tông gỗ kem thoáng sáng' } },
        { src: './assets/rentals/Q7Riverside-01/02-living-dining-2.jpg', cat: 'living', cap: { tw: '客廳沙發區延伸至餐桌與玄關視角', cn: '客厅沙发区延伸至餐桌与玄关视角', en: 'Living Lounge to Dining & Entry Axis', vi: 'Góc nhìn từ sofa ra bàn ăn và sảnh vào' } },
        { src: './assets/rentals/Q7Riverside-01/03-living-dining-3.jpg', cat: 'living', cap: { tw: '餐廳望向客廳陽台落地窗（通風採光極佳）', cn: '餐厅望向客厅阳台落地窗（通风采光极佳）', en: 'Dining Area Facing Balcony Floor-to-Ceiling Glass', vi: 'Bàn ăn hướng cửa kính ban công đón sáng' } },
        { src: './assets/rentals/Q7Riverside-01/04-living-tv.jpg', cat: 'living', cap: { tw: '壁掛電視、懸浮木質電視櫃、冷氣與雙門冰箱', cn: '壁挂电视、悬浮木质电视柜、冷气与双门冰箱', en: 'Wall-Mounted TV, A/C & Double-Door Fridge', vi: 'TV treo tường, điều hòa & tủ lạnh 2 cánh' } },
        { src: './assets/rentals/Q7Riverside-01/05-dining.jpg', cat: 'living', cap: { tw: '四人質感實木石面餐桌椅組', cn: '四人质感实木石面餐桌椅组', en: '4-Seater Stone-Top Dining Set', vi: 'Bộ bàn ăn mặt đá 4 ghế gỗ ấm áp' } },
        { src: './assets/rentals/Q7Riverside-01/06-foyer.jpg', cat: 'living', cap: { tw: '訂製入戶玄關收納鞋櫃與造型穿衣鏡', cn: '定制入户玄关收纳鞋柜与造型穿衣镜', en: 'Custom Foyer Shoe Cabinet & Styling Mirror', vi: 'Tủ giày sảnh vào & gương soi thiết kế riêng' } },
        { src: './assets/rentals/Q7Riverside-01/07-master.jpg', cat: 'master', cap: { tw: '主臥室實景（藤編質感床頭＋雙開景觀大窗）', cn: '主卧室实景（藤编质感床头＋双开景观大窗）', en: 'Master Bedroom (Rattan Headboard & Large Window)', vi: 'Phòng ngủ Master cửa sổ kính lớn thoáng mát' } },
        { src: './assets/rentals/Q7Riverside-01/08-bedroom2-1.jpg', cat: 'bed', cap: { tw: '次臥實景一（原木訂製床架＋拱門造型大衣櫃＋梳妝台）', cn: '次卧实景一（原木定制床架＋拱门造型大衣柜＋梳妆台）', en: 'Bedroom 2 (Custom Storage Bed, Arch Wardrobe & Vanity)', vi: 'Phòng ngủ 2 (giường hộc kéo, tủ áo vòm & bàn trang điểm)' } },
        { src: './assets/rentals/Q7Riverside-01/09-bedroom2-2.jpg', cat: 'bed', cap: { tw: '次臥實景二（邊間大窗引光與收納空間）', cn: '次卧实景二（边间大窗引光与收纳空间）', en: 'Bedroom 2 Corner Window & Built-in Storage', vi: 'Phòng ngủ 2 cửa sổ rộng & hộc tủ tiện lợi' } },
        { src: './assets/rentals/Q7Riverside-01/10-bedroom2-3.jpg', cat: 'bed', cap: { tw: '次臥實景三（書桌化妝台、冷氣與壁面收納台）', cn: '次卧实景三（书桌化妆台、冷气与壁面收纳台）', en: 'Bedroom 2 Study Vanity, A/C & Wall Shelf', vi: 'Phòng ngủ 2 bàn làm việc, điều hòa & kệ trang trí' } },
        { src: './assets/rentals/Q7Riverside-01/11-floorplan.jpg', cat: 'plan', cap: { tw: '2 房 2 衛 邊間標準格局圖（含陽台與工作陽台）', cn: '2 房 2 卫 边间标准户型图（含阳台与生活阳台）', en: '2BR / 2BA Corner Unit Floor Plan', vi: 'Mặt bằng căn góc 2PN 2WC chuẩn dự án' } },
        { src: './assets/rentals/Q7Riverside-01/12-exterior-1.jpg', cat: 'facility', cap: { tw: 'Q7 Saigon Riverside 社區外觀實景', cn: 'Q7 Saigon Riverside 社区外观实景', en: 'Q7 Saigon Riverside Exterior View', vi: 'Phối cảnh thực tế dự án Q7 Saigon Riverside' } },
        { src: './assets/rentals/Q7Riverside-01/13-exterior-2.jpg', cat: 'facility', cap: { tw: '陶智大道 4 號臨河大社區建築全景', cn: '陶智大道 4 号临河大社区建筑全景', en: 'Full Complex View Along Dao Tri Blvd', vi: 'Toàn cảnh khu căn hộ mặt tiền Đào Trí' } },
        { src: './assets/rentals/Q7Riverside-01/14-pool.jpg', cat: 'facility', cap: { tw: '社區空中景觀無邊際泳池實拍', cn: '社区空中景观无边际泳池实拍', en: 'Elevated Infinity Swimming Pool', vi: 'Hồ bơi tràn bờ trên cao nội khu' } },
        { src: './assets/rentals/Q7Riverside-01/15-courtyard-1.jpg', cat: 'facility', cap: { tw: '本戶窗外對應之綠意中庭水景花園', cn: '本户窗外对应之绿意中庭水景花园', en: 'Lush Landscaped Courtyard (Unit View)', vi: 'Công viên cảnh quan nội khu (View từ căn hộ)' } },
        { src: './assets/rentals/Q7Riverside-01/16-courtyard-2.jpg', cat: 'facility', cap: { tw: '夜間中庭散步步道與水景造景', cn: '夜间中庭散步步道与水景造景', en: 'Evening Courtyard Garden & Walkway', vi: 'Đường dạo bộ và tiểu cảnh nội khu ban đêm' } },
        { src: './assets/rentals/Q7Riverside-01/17-fountain.jpg', cat: 'facility', cap: { tw: '高樓層窗外可賞之中央音樂水舞廣場', cn: '高楼层窗外可赏之中央音乐水舞广场', en: 'Musical Water Fountain Plaza (Courtyard View)', vi: 'Quảng trường nhạc nước trung tâm (View nội khu)' } },
        { src: './assets/rentals/Q7Riverside-01/18-lobby.jpg', cat: 'facility', cap: { tw: '社區原木大理石飯店式迎賓大廳', cn: '社区原木大理石酒店式迎宾大厅', en: 'Warm Wood & Marble Main Lobby', vi: 'Sảnh lễ tân sang trọng chuẩn khách sạn' } },
        { src: './assets/rentals/Q7Riverside-01/19-elevator-hall.jpg', cat: 'facility', cap: { tw: '挑高金屬飾條住戶電梯梯廳', cn: '挑高金属饰条住户电梯梯厅', en: 'High-Ceiling Residential Elevator Lobby', vi: 'Sảnh thang máy cư dân thoáng rộng' } }
      ]
    },

    {
      id: 'GS-Q7R02',
      projectId: 'q7-saigon-riverside',
      status: 'available',
      floorTier: 'mid',
      moveIn: {
        tw: '隨時可入住',
        cn: '随时可入住',
        en: 'Ready to Move In Now',
        vi: 'Dọn vào ở ngay'
      },
      title: {
        tw: 'Q7 Saigon Riverside 中樓層邊間・2 房 2 衛面富美興安靜景觀',
        cn: 'Q7 Saigon Riverside 中楼层边间・2 房 2 卫面富美兴安静景观',
        en: 'Q7 Saigon Riverside Mid Floor Corner · 2BR/2BA Quiet Phu My Hung View',
        vi: 'Q7 Saigon Riverside Tầng Trung Căn Góc · 2PN 2WC View Phú Mỹ Hưng Yên Tĩnh'
      },
      roomType: {
        tw: '2 房 2 衛（邊間採光通風極佳格局）',
        cn: '2 房 2 卫（边间采光通风极佳户型）',
        en: '2BR / 2BA (Corner Unit · Bright & Cross-Ventilated)',
        vi: '2PN 2WC (Căn góc cực thoáng sáng & đón gió)'
      },
      areaSqm: {
        tw: '權狀 69.19 ㎡ ／ 室內淨面積 61.33 ㎡',
        cn: '权状 69.19 ㎡ ／ 室内净面积 61.33 ㎡',
        en: '69.19 m² GSA / 61.33 m² NSA',
        vi: '69,19 m² tim tường / 61,33 m² thông thủy'
      },
      furniture: {
        tw: '全屋訂製家具＋家電齊全（Full nội thất）',
        cn: '全屋定制家具＋家电齐全（Full nội thất）',
        en: 'Full Custom Wardrobes & Complete Appliances',
        vi: 'Đầy đủ nội thất thiết kế & thiết bị gia dụng (Full nội thất)'
      },
      rentWan: 1200, // 12,000,000 VND / 月 = 1,200 萬越盾 / 月
      rentText: {
        tw: '1,200 萬越盾 / 月',
        cn: '1,200 万越盾 / 月',
        en: '12M VND / month',
        vi: '12 Triệu VNĐ / tháng'
      },
      mgmtFeeIncluded: {
        tw: '不含管理費（水電網按帳單實付）',
        cn: '不含管理费（水电网按账单实付）',
        en: 'Excl. Management Fee (Utilities billed separately)',
        vi: 'Chưa gồm phí quản lý (Điện nước net theo hóa đơn)'
      },
      mgmtFeeDetail: {
        tw: '不含管理費（社區約 1.1–1.21 萬/㎡/月，以室內 61.33 ㎡ 計約 68–74 萬/月）；水電網路按國營／電信帳單實付',
        cn: '不含管理费（社区约 1.1–1.21 万/㎡/月，以室内 61.33 ㎡ 计约 68–74 万/月）；水电网络按国营／电信账单实付',
        en: 'Excl. mgmt fee (~11,000–12,100 VND/m²/mo ≈ 680k–740k VND on 61.33 m² NSA) · Utilities by invoice',
        vi: 'Chưa gồm phí QL (~11.000–12.100đ/m² ≈ 680–740k/tháng theo 61,33 m² thông thủy) · Điện nước net theo hóa đơn'
      },
      depositAndTerm: {
        tw: '押二付一・最短租期 1 年',
        cn: '押二付一・最短租期 1 年',
        en: '2 months deposit, 1 month advance · Min. 1-year lease',
        vi: 'Đặt cọc 2 tháng, thanh toán 1 tháng · Hợp đồng tối thiểu 1 năm'
      },
      petPolicy: {
        tw: '禁止養寵物',
        cn: '禁止养宠物',
        en: 'No pets allowed',
        vi: 'Không nuôi thú cưng'
      },
      parking: {
        tw: '車位另租（依社區管委會收費）',
        cn: '车位另租（依社区管委会收费）',
        en: 'Parking rented separately (per Management Office rates)',
        vi: 'Thuê chỗ đỗ xe riêng (theo biểu phí Ban quản lý)'
      },
      tempResidence: {
        tw: '可協助外國住戶辦理合法暫住證登記（Tạm trú）',
        cn: '可协助外国住户办理合法暂住证登记（Tạm trú）',
        en: 'Temporary Residence Registration (Tạm trú) support for expats',
        vi: 'Hỗ trợ đăng ký Tạm trú hợp pháp cho người nước ngoài'
      },
      vatInvoice: {
        tw: '公司報帳發票費用另計（可協助配合開立）',
        cn: '公司报账发票费用另计（可协助配合开立）',
        en: 'Corporate tax invoice available (tax fee charged separately)',
        vi: 'Hỗ trợ xuất hóa đơn công ty (phí thuế tính riêng)'
      },
      highlights: {
        tw: ['中樓層邊間', '面富美興安靜', 'CP 值高', '通風採光佳'],
        cn: ['中楼层边间', '面富美兴安静', '性价比高', '通风采光佳'],
        en: ['Mid Floor Corner', 'Quiet PMH View', 'Great Value', 'Dual-Aspect Light'],
        vi: ['Tầng trung căn góc', 'View Phú Mỹ Hưng', 'Giá tốt', 'Thoáng sáng tự nhiên']
      },
      appliances: {
        tw: '訂製衣櫃、床墊、電視、冰箱、全屋冷氣、訂製玄關鞋櫃、餐桌椅組、洗衣機、電磁爐、抽油煙機、熱水器、晾衣架...等',
        cn: '定制衣柜、床垫、电视、冰箱、全屋冷气、定制玄关鞋柜、餐桌椅组、洗衣机、电磁炉、抽油烟机、热水器、晾衣架...等',
        en: 'Custom wardrobes, mattresses, TV, fridge, full A/C, custom foyer shoe cabinet, dining set, washing machine, induction hob, range hood, water heater, drying rack, etc.',
        vi: 'Tủ áo thiết kế, nệm, TV, tủ lạnh, điều hòa các phòng, tủ giày sảnh vào, bàn ăn, máy giặt, bếp từ, máy hút mùi, máy nước nóng, giàn phơi đồ...'
      },
      advisorNote: {
        tw: '江山實看點評：社區最搶手的平價優質「邊間 2 房 2 衛」！位於中樓層、雙面採光通風極佳，且窗外正對富美興方向，環境安靜清幽不吵雜；屋內已配好訂製玄關鞋櫃、衣櫃、全屋冷氣、書桌及陽台洗衣機與晾衣架，月租僅 1,200 萬越盾，性價比極高，適合重視安靜生活圈的上班族與小家庭！',
        cn: '江山实看点评：社区最抢手的平价优质「边间 2 房 2 卫」！位于中楼层、双面采光通风极佳，且窗外正对富美兴方向，环境安静清幽不吵杂；屋内已配好定制玄关鞋柜、衣柜、全屋冷气、书桌及阳台洗衣机与晾衣架，月租仅 1,200 万越盾，性价比极高，适合重视安静生活圈的上班族与小家庭！',
        en: 'Advisor Note: High-value mid-floor corner 2BR/2BA unit facing quiet Phu My Hung. Dual-aspect daylight and cross-breeze, complete custom storage & appliances including study desk and balcony drying rack — an unbeatable 12M VND/mo option.',
        vi: 'Đánh giá từ Giang Sơn: Căn góc 2PN 2WC tầng trung giá tốt nhất phân khu! Hướng về Phú Mỹ Hưng cực kỳ yên tĩnh, hai mặt thoáng đón gió, đầy đủ nội thất thiết kế, bàn làm việc, máy giặt và giàn phơi thông minh.'
      },
      photos: [
        { src: './assets/rentals/Q7Riverside-02/01-living-dining.jpg', cat: 'living', cap: { tw: '邊間採光客廳與藤編餐桌區', cn: '边间采光客厅与藤编餐桌区', en: 'Corner Living Room & Rattan Dining Area', vi: 'Phòng khách căn góc sáng thoáng & bàn ăn' } },
        { src: './assets/rentals/Q7Riverside-02/02-living-sofa.jpg', cat: 'living', cap: { tw: '焦糖色沙發、電視櫃與大面採光陽台', cn: '焦糖色沙发、电视柜与大面采光阳台', en: 'Leather Sofa, TV Console & Sunny Balcony', vi: 'Sofa da, kệ TV & ban công đón ánh sáng tự nhiên' } },
        { src: './assets/rentals/Q7Riverside-02/03-dining.jpg', cat: 'living', cap: { tw: '大理石餐桌椅組與全屋寬敞動線', cn: '大理石餐桌椅组与全屋宽敞动线', en: 'Marble Dining Table & Open Circulation', vi: 'Bộ bàn ăn mặt đá & không gian sinh hoạt rộng rãi' } },
        { src: './assets/rentals/Q7Riverside-02/04-foyer.jpg', cat: 'living', cap: { tw: '頂天立地訂製玄關鞋櫃與安全防盜主門', cn: '顶天立地定制玄关鞋柜与安全防盗主门', en: 'Built-in Floor-to-Ceiling Foyer Shoe Cabinet', vi: 'Tủ giày thiết kế cao kịch trần & cửa khóa thông minh' } },
        { src: './assets/rentals/Q7Riverside-02/05-kitchen-balcony.jpg', cat: 'living', cap: { tw: '流理台、電磁爐、抽油煙機、雙門冰箱與後工作陽台', cn: '流理台、电磁炉、抽油烟机、双门冰箱与后工作阳台', en: 'Kitchenette, Induction Hob, Fridge & Laundry Balcony', vi: 'Khu bếp đầy đủ bếp từ, máy hút mùi, tủ lạnh & logia' } },
        { src: './assets/rentals/Q7Riverside-02/06-master-1.jpg', cat: 'master', cap: { tw: '主臥室大窗採光＋床組與冷氣空調', cn: '主卧室大窗采光＋床组与冷气空调', en: 'Master Bedroom with Wide Window & A/C', vi: 'Phòng ngủ Master cửa sổ rộng & máy lạnh' } },
        { src: './assets/rentals/Q7Riverside-02/07-master-2.jpg', cat: 'master', cap: { tw: '主臥訂製系統大衣櫃與床側收納', cn: '主卧定制系统大衣柜与床侧收纳', en: 'Master Built-in Wardrobe & Bedside Console', vi: 'Tủ quần áo thiết kế phòng ngủ Master' } },
        { src: './assets/rentals/Q7Riverside-02/08-master-3.jpg', cat: 'master', cap: { tw: '主臥完整採光與獨立衛浴門位置', cn: '主卧完整采光与独立卫浴门位置', en: 'Master Suite & Private Bathroom Access', vi: 'Toàn cảnh phòng ngủ Master có WC riêng' } },
        { src: './assets/rentals/Q7Riverside-02/09-master-bath.jpg', cat: 'bath', cap: { tw: '主臥乾濕分離玻璃淋浴間與鏡櫃', cn: '主卧干湿分离玻璃淋浴间与镜柜', en: 'Master En-suite Shower Enclosure & Vanity', vi: 'Phòng tắm Master vách kính & tủ gương' } },
        { src: './assets/rentals/Q7Riverside-02/10-bedroom2-1.jpg', cat: 'bed', cap: { tw: '次臥實景一（舒適大床與訂製大衣櫃）', cn: '次卧实景一（舒适大床与定制大衣柜）', en: 'Bedroom 2 with Bed & Full Wardrobe', vi: 'Phòng ngủ 2 với giường & tủ áo thiết kế' } },
        { src: './assets/rentals/Q7Riverside-02/11-bedroom2-2.jpg', cat: 'bed', cap: { tw: '次臥實景二（邊間景觀窗＋工作書桌＋冷氣）', cn: '次卧实景二（边间景观窗＋工作书桌＋冷气）', en: 'Bedroom 2 Window, Study Desk & A/C', vi: 'Phòng ngủ 2 cửa sổ thoáng, bàn làm việc & máy lạnh' } },
        { src: './assets/rentals/Q7Riverside-02/20-bedroom2-desk.jpg', cat: 'bed', cap: { tw: '實木辦公書桌與人體工學轉椅', cn: '实木办公书桌与人体工学转椅', en: 'Dedicated Home-Office Desk & Chair', vi: 'Góc bàn làm việc gỗ & ghế xoay êm ái' } },
        { src: './assets/rentals/Q7Riverside-02/21-common-bath.jpg', cat: 'bath', cap: { tw: '客用衛浴（乾濕分離淋浴與通風採光）', cn: '客用卫浴（干湿分离淋浴与通风采光）', en: 'Second Bathroom with Glass Shower', vi: 'Phòng tắm chung vách kính đứng sạch đẹp' } },
        { src: './assets/rentals/Q7Riverside-02/22-floorplan.jpg', cat: 'plan', cap: { tw: '2 房 2 衛（權狀 69.19㎡／室內 61.33㎡）標準格局圖', cn: '2 房 2 卫（权状 69.19㎡／室内 61.33㎡）标准户型图', en: '2BR / 2BA Corner Floor Plan (69.19 m²)', vi: 'Mặt bằng căn góc 2PN 2WC (69,19 m²)' } },
        { src: './assets/rentals/Q7Riverside-02/12-exterior-1.jpg', cat: 'facility', cap: { tw: 'Q7 Saigon Riverside 社區外觀實景', cn: 'Q7 Saigon Riverside 社区外观实景', en: 'Q7 Saigon Riverside Exterior View', vi: 'Phối cảnh thực tế dự án Q7 Saigon Riverside' } },
        { src: './assets/rentals/Q7Riverside-02/13-exterior-2.jpg', cat: 'facility', cap: { tw: '陶智大道臨河大社區建築全景', cn: '陶智大道临河大社区建筑全景', en: 'Full Complex View Along Dao Tri Blvd', vi: 'Toàn cảnh khu căn hộ mặt tiền Đào Trí' } },
        { src: './assets/rentals/Q7Riverside-02/14-pool.jpg', cat: 'facility', cap: { tw: '社區空中景觀無邊際泳池實拍', cn: '社区空中景观无边际泳池实拍', en: 'Elevated Infinity Swimming Pool', vi: 'Hồ bơi tràn bờ trên cao nội khu' } },
        { src: './assets/rentals/Q7Riverside-02/15-courtyard-1.jpg', cat: 'facility', cap: { tw: '社區綠意中庭水景花園', cn: '社区绿意中庭水景花园', en: 'Lush Landscaped Courtyard Garden', vi: 'Công viên cảnh quan nội khu xanh mát' } },
        { src: './assets/rentals/Q7Riverside-02/16-courtyard-2.jpg', cat: 'facility', cap: { tw: '夜間中庭散步步道與水景造景', cn: '夜间中庭散步步道与水景造景', en: 'Evening Courtyard Garden & Walkway', vi: 'Đường dạo bộ và tiểu cảnh nội khu ban đêm' } },
        { src: './assets/rentals/Q7Riverside-02/17-fountain.jpg', cat: 'facility', cap: { tw: '社區中央音樂水舞廣場', cn: '社区中央音乐水舞广场', en: 'Musical Water Fountain Plaza', vi: 'Quảng trường nhạc nước trung tâm' } },
        { src: './assets/rentals/Q7Riverside-02/18-lobby.jpg', cat: 'facility', cap: { tw: '社區原木大理石飯店式迎賓大廳', cn: '社区原木大理石酒店式迎宾大厅', en: 'Warm Wood & Marble Main Lobby', vi: 'Sảnh lễ tân sang trọng chuẩn khách sạn' } },
        { src: './assets/rentals/Q7Riverside-02/19-elevator-hall.jpg', cat: 'facility', cap: { tw: '挑高金屬飾條住戶電梯梯廳', cn: '挑高金属饰条住户电梯梯厅', en: 'High-Ceiling Residential Elevator Lobby', vi: 'Sảnh thang máy cư dân thoáng rộng' } }
      ]
    },

    {
      id: 'GS-Q7R03',
      projectId: 'q7-saigon-riverside',
      status: 'available',
      floorTier: 'high',
      moveIn: {
        tw: '隨時可入住',
        cn: '随时可入住',
        en: 'Ready to Move In Now',
        vi: 'Dọn vào ở ngay'
      },
      title: {
        tw: 'Q7 Saigon Riverside 高樓層・2 房 2 衛面富美興清幽景觀（雙電視配置）',
        cn: 'Q7 Saigon Riverside 高楼层・2 房 2 卫面富美兴清幽景观（双电视配置）',
        en: 'Q7 Saigon Riverside High Floor · 2BR/2BA Quiet Phu My Hung View (Dual TVs)',
        vi: 'Q7 Saigon Riverside Tầng Cao · 2PN 2WC View Phú Mỹ Hưng Yên Tĩnh (2 TV)'
      },
      roomType: {
        tw: '2 房 2 衛（方正高坪效格局＋雙陽台）',
        cn: '2 房 2 卫（方正高坪效户型＋双阳台）',
        en: '2BR / 2BA (Efficient Square Layout + Dual Balconies)',
        vi: '2PN 2WC (Thiết kế vuông vức tối ưu + 2 ban công/logia)'
      },
      areaSqm: {
        tw: '權狀 67.61 ㎡ ／ 室內淨面積 61.81 ㎡',
        cn: '权状 67.61 ㎡ ／ 室内净面积 61.81 ㎡',
        en: '67.61 m² GSA / 61.81 m² NSA',
        vi: '67,61 m² tim tường / 61,81 m² thông thủy'
      },
      furniture: {
        tw: '全屋訂製家具＋家電齊全（Full nội thất）',
        cn: '全屋定制家具＋家电齐全（Full nội thất）',
        en: 'Full Custom Wardrobes & Complete Appliances',
        vi: 'Đầy đủ nội thất & thiết bị gia dụng (Full nội thất)'
      },
      rentWan: 1250, // 12,500,000 VND / 月 = 1,250 萬越盾 / 月
      rentText: {
        tw: '1,250 萬越盾 / 月',
        cn: '1,250 万越盾 / 月',
        en: '12.5M VND / month',
        vi: '12,5 Triệu VNĐ / tháng'
      },
      mgmtFeeIncluded: {
        tw: '不含管理費（水電網按帳單實付）',
        cn: '不含管理费（水电网按账单实付）',
        en: 'Excl. Management Fee (Utilities billed separately)',
        vi: 'Chưa gồm phí quản lý (Điện nước net theo hóa đơn)'
      },
      mgmtFeeDetail: {
        tw: '不含管理費（社區約 1.1–1.21 萬/㎡/月，以室內 61.81 ㎡ 計約 68–75 萬/月）；水電網路按國營／電信帳單實付',
        cn: '不含管理费（社区约 1.1–1.21 万/㎡/月，以室内 61.81 ㎡ 计约 68–75 万/月）；水电网络按国营／电信账单实付',
        en: 'Excl. mgmt fee (~11,000–12,100 VND/m²/mo ≈ 680k–750k VND on 61.81 m² NSA) · Utilities by invoice',
        vi: 'Chưa gồm phí QL (~11.000–12.100đ/m² ≈ 680–750k/tháng theo 61,81 m² thông thủy) · Điện nước net theo hóa đơn'
      },
      depositAndTerm: {
        tw: '押二付一・最短租期 1 年',
        cn: '押二付一・最短租期 1 年',
        en: '2 months deposit, 1 month advance · Min. 1-year lease',
        vi: 'Đặt cọc 2 tháng, thanh toán 1 tháng · Hợp đồng tối thiểu 1 năm'
      },
      petPolicy: {
        tw: '禁止養寵物',
        cn: '禁止养宠物',
        en: 'No pets allowed',
        vi: 'Không nuôi thú cưng'
      },
      parking: {
        tw: '車位另租（依社區管委會收費）',
        cn: '车位另租（依社区管委会收费）',
        en: 'Parking rented separately (per Management Office rates)',
        vi: 'Thuê chỗ đỗ xe riêng (theo biểu phí Ban quản lý)'
      },
      tempResidence: {
        tw: '可協助外國住戶辦理合法暫住證登記（Tạm trú）',
        cn: '可协助外国住户办理合法暂住证登记（Tạm trú）',
        en: 'Temporary Residence Registration (Tạm trú) support for expats',
        vi: 'Hỗ trợ đăng ký Tạm trú hợp pháp cho người nước ngoài'
      },
      vatInvoice: {
        tw: '公司報帳發票費用另計（可協助配合開立）',
        cn: '公司报账发票费用另计（可协助配合开立）',
        en: 'Corporate tax invoice available (tax fee charged separately)',
        vi: 'Hỗ trợ xuất hóa đơn công ty (phí thuế tính riêng)'
      },
      highlights: {
        tw: ['高樓層視野', '面富美興安靜', '客廳＋主臥雙電視', '家電齊全'],
        cn: ['高楼层视野', '面富美兴安静', '客厅＋主卧双电视', '家电齐全'],
        en: ['High Floor', 'Quiet PMH View', 'Dual TVs (Living + Master)', 'Full Appliances'],
        vi: ['Tầng cao thoáng mát', 'View Phú Mỹ Hưng', '2 TV (Khách & Master)', 'Đủ nội thất']
      },
      appliances: {
        tw: '訂製衣櫃、床墊、雙電視（客廳大電視＋主臥壁掛電視）、雙門冰箱、全屋冷氣、主臥化妝台、玄關鞋櫃與全身穿衣鏡、實木餐桌椅組、洗衣機、電磁爐、抽油煙機、熱水器、晾衣架...等',
        cn: '定制衣柜、床垫、双电视（客厅大电视＋主卧壁挂电视）、双门冰箱、全屋冷气、主卧化妆台、玄关鞋柜与全身穿衣镜、实木餐桌椅组、洗衣机、电磁炉、抽油烟机、热水器、晾衣架...等',
        en: 'Custom wardrobes, mattresses, 2 TVs (living room + master bedroom wall TV), double-door fridge, full A/C, master vanity table, foyer shoe cabinet & full-length mirror, solid-wood dining set, washing machine, induction hob, range hood, water heater, drying rack, etc.',
        vi: 'Tủ áo thiết kế, nệm, 2 TV (phòng khách & TV treo tường phòng Master), tủ lạnh 2 cánh, điều hòa các phòng, bàn trang điểm, tủ giày & gương toàn thân sảnh vào, bộ bàn ăn gỗ, máy giặt, bếp từ, máy hút mùi, máy nước nóng, giàn phơi đồ...'
      },
      advisorNote: {
        tw: '江山實看點評：高樓層面富美興方向，環境相當安靜清幽且通風採光舒適！標準方正 2 房 2 衛雙陽台格局，屋況乾淨溫馨；除了玄關雙層鞋櫃與全身穿衣鏡、實木餐桌椅與全套廚衛洗衣家電外，主臥室更貼心多配了一台「壁掛電視」與「圓鏡化妝台組」（客廳＋主臥雙電視），月租僅 1,250 萬越盾，隨時可拎包入住！',
        cn: '江山实看点评：高楼层面富美兴方向，环境相当安静清幽且通风采光舒适！标准方正 2 房 2 卫双阳台户型，屋况干净温馨；除了玄关双层鞋柜与全身穿衣镜、实木餐桌椅与全套厨卫洗衣家电外，主卧室更贴心多配了一台「壁挂电视」与「圆镜化妆台组」（客厅＋主卧双电视），月租仅 1,250 万越盾，随时可拎包入住！',
        en: 'Advisor Note: High-floor 2BR/2BA facing peaceful Phu My Hung with refreshing breeze and bright natural light. Well-kept square dual-balcony layout upgraded with a foyer shoe cabinet & full-length mirror, solid-wood dining set, complete kitchen/laundry appliances, plus a bonus wall-mounted TV and vanity table in the master suite — 12.5M VND/mo ready now!',
        vi: 'Đánh giá từ Giang Sơn: Căn 2PN 2WC tầng cao hướng về Phú Mỹ Hưng yên tĩnh, gió mát quanh năm. Mặt bằng vuông vức sạch đẹp, trang bị sẵn tủ giày kèm gương toàn thân, bộ bàn ăn gỗ, đầy đủ bếp từ, máy giặt, giàn phơi và đặc biệt có thêm TV treo tường + bàn trang điểm riêng trong phòng ngủ Master — giá thuê chỉ 12,5 triệu/tháng, dọn vào ở ngay!'
      },
      photos: [
        { src: './assets/rentals/Q7Riverside-03/01-living-balcony.jpg', cat: 'living', cap: { tw: '高樓層明亮客廳、電視櫃與落地景觀陽台', cn: '高楼层明亮客厅、电视柜与落地景观阳台', en: 'High-Floor Bright Living Room & Balcony Access', vi: 'Phòng khách tầng cao sáng thoáng nối liền ban công' } },
        { src: './assets/rentals/Q7Riverside-03/02-living-dining.jpg', cat: 'living', cap: { tw: '方正寬敞客餐廳一體動線（布藝沙發＋實木餐桌長凳組）', cn: '方正宽敞客餐厅一体动线（布艺沙发＋实木餐桌长凳组）', en: 'Spacious Open Living & Solid-Wood Dining Area', vi: 'Không gian phòng khách & bàn ăn gỗ rộng rãi' } },
        { src: './assets/rentals/Q7Riverside-03/03-dining-living.jpg', cat: 'living', cap: { tw: '餐廳望向客廳大面落地窗與空調配置', cn: '餐厅望向客厅大面落地窗与空调配置', en: 'Dining Table Overlooking Bright Living Lounge', vi: 'Góc nhìn từ bàn ăn ra cửa kính lớn đón sáng' } },
        { src: './assets/rentals/Q7Riverside-03/04-living-evening.jpg', cat: 'living', cap: { tw: '客餐廳柔和嵌燈與造型主燈夜間氛圍', cn: '客餐厅柔和嵌灯与造型主灯夜间氛围', en: 'Warm Evening Recessed & Ceiling Lighting', vi: 'Ánh sáng đèn trần ấm cúng vào buổi tối' } },
        { src: './assets/rentals/Q7Riverside-03/05-living-tv.jpg', cat: 'living', cap: { tw: '舒適三人座沙發、木質茶几與大尺寸液晶電視', cn: '舒适三人座沙发、木质茶几与大尺寸液晶电视', en: '3-Seater Sofa, Wood Coffee Table & Large TV', vi: 'Sofa êm ái, bàn trà gỗ & TV màn hình lớn' } },
        { src: './assets/rentals/Q7Riverside-03/06-dining-kitchen.jpg', cat: 'living', cap: { tw: '實木餐桌區連接獨立廚房（雙門冰箱、電磁爐、抽油煙機）', cn: '实木餐桌区连接独立厨房（双门冰箱、电磁炉、抽油烟机）', en: 'Dining Area & Kitchen (Double-Door Fridge & Induction Hob)', vi: 'Bàn ăn kết nối khu bếp (tủ lạnh 2 cánh, bếp từ, hút mùi)' } },
        { src: './assets/rentals/Q7Riverside-03/07-foyer-1.jpg', cat: 'living', cap: { tw: '入戶玄關雙層大容量鞋櫃與全身穿衣鏡', cn: '入户玄关双层大容量鞋柜与全身穿衣镜', en: 'Entry Foyer Two-Tier Shoe Cabinet & Full-Length Mirror', vi: 'Tủ giày 2 tầng & gương soi toàn thân ngay sảnh vào' } },
        { src: './assets/rentals/Q7Riverside-03/08-foyer-2.jpg', cat: 'living', cap: { tw: '智慧電子鎖大門、玄關收納區與臥室動線', cn: '智慧电子锁大门、玄关收纳区与卧室动线', en: 'Smart Lock Main Entrance & Foyer Storage', vi: 'Cửa chính khóa điện tử thông minh & sảnh đón rộng' } },
        { src: './assets/rentals/Q7Riverside-03/09-master-1.jpg', cat: 'master', cap: { tw: '主臥室實景（附專屬壁掛電視、圓鏡化妝台與收納展示衣櫃）', cn: '主卧室实景（附专属壁挂电视、圆镜化妆台与收纳展示衣柜）', en: 'Master Bedroom with Wall-Mounted TV, Vanity & Wardrobe', vi: 'Phòng ngủ Master có sẵn TV treo tường, bàn trang điểm & tủ kệ' } },
        { src: './assets/rentals/Q7Riverside-03/10-master-2.jpg', cat: 'master', cap: { tw: '主臥大窗採光與獨立乾濕分離主衛浴', cn: '主卧大窗采光与独立干湿分离主卫浴', en: 'Master Suite Window & Private En-suite Bathroom', vi: 'Phòng ngủ Master cửa sổ thoáng & phòng tắm kính riêng' } },
        { src: './assets/rentals/Q7Riverside-03/11-bedroom2-1.jpg', cat: 'bed', cap: { tw: '次臥實景一（雙人床墊、訂製大衣櫃與獨立冷氣）', cn: '次卧实景一（双人床垫、定制大衣柜与独立冷气）', en: 'Bedroom 2 with Double Bed, Custom Wardrobe & A/C', vi: 'Phòng ngủ 2 đầy đủ giường nệm, tủ áo lớn & máy lạnh' } },
        { src: './assets/rentals/Q7Riverside-03/20-bedroom2-2.jpg', cat: 'bed', cap: { tw: '次臥實景二（溫潤木地板與雙人床架組）', cn: '次卧实景二（温润木地板与双人床架组）', en: 'Bedroom 2 Warm Wood Flooring & Bed Frame', vi: 'Phòng ngủ 2 lát sàn gỗ ấm áp sạch sẽ' } },
        { src: './assets/rentals/Q7Riverside-03/21-common-bath.jpg', cat: 'bath', cap: { tw: '客用衛浴（玻璃乾濕分離淋浴間與質感圓角鏡台）', cn: '客用卫浴（玻璃干湿分离淋浴间与质感圆角镜台）', en: 'Guest Bathroom with Glass Shower & Vanity Mirror', vi: 'Phòng tắm chung vách kính tắm đứng sạch đẹp' } },
        { src: './assets/rentals/Q7Riverside-03/22-floorplan.jpg', cat: 'plan', cap: { tw: '2 房 2 衛（權狀 67.61㎡／室內 61.81㎡）方正雙陽台格局圖', cn: '2 房 2 卫（权状 67.61㎡／室内 61.81㎡）方正双阳台户型图', en: '2BR / 2BA Floor Plan (67.61 m² GSA / 61.81 m² NSA)', vi: 'Mặt bằng căn hộ 2PN 2WC (67,61 m² / 61,81 m²)' } },
        { src: './assets/rentals/Q7Riverside-03/12-exterior-1.jpg', cat: 'facility', cap: { tw: 'Q7 Saigon Riverside 社區外觀實景', cn: 'Q7 Saigon Riverside 社区外观实景', en: 'Q7 Saigon Riverside Exterior View', vi: 'Phối cảnh thực tế dự án Q7 Saigon Riverside' } },
        { src: './assets/rentals/Q7Riverside-03/13-exterior-2.jpg', cat: 'facility', cap: { tw: '陶智大道臨河大社區建築全景', cn: '陶智大道临河大社区建筑全景', en: 'Full Complex View Along Dao Tri Blvd', vi: 'Toàn cảnh khu căn hộ mặt tiền Đào Trí' } },
        { src: './assets/rentals/Q7Riverside-03/14-pool.jpg', cat: 'facility', cap: { tw: '社區空中景觀無邊際泳池實拍', cn: '社区空中景观无边际泳池实拍', en: 'Elevated Infinity Swimming Pool', vi: 'Hồ bơi tràn bờ trên cao nội khu' } },
        { src: './assets/rentals/Q7Riverside-03/15-courtyard-1.jpg', cat: 'facility', cap: { tw: '社區綠意中庭水景花園', cn: '社区绿意中庭水景花园', en: 'Lush Landscaped Courtyard Garden', vi: 'Công viên cảnh quan nội khu xanh mát' } },
        { src: './assets/rentals/Q7Riverside-03/16-courtyard-2.jpg', cat: 'facility', cap: { tw: '夜間中庭散步步道與水景造景', cn: '夜间中庭散步步道与水景造景', en: 'Evening Courtyard Garden & Walkway', vi: 'Đường dạo bộ và tiểu cảnh nội khu ban đêm' } },
        { src: './assets/rentals/Q7Riverside-03/17-fountain.jpg', cat: 'facility', cap: { tw: '社區中央音樂水舞廣場', cn: '社区中央音乐水舞广场', en: 'Musical Water Fountain Plaza', vi: 'Quảng trường nhạc nước trung tâm' } },
        { src: './assets/rentals/Q7Riverside-03/18-lobby.jpg', cat: 'facility', cap: { tw: '社區原木大理石飯店式迎賓大廳', cn: '社区原木大理石酒店式迎宾大厅', en: 'Warm Wood & Marble Main Lobby', vi: 'Sảnh lễ tân sang trọng chuẩn khách sạn' } },
        { src: './assets/rentals/Q7Riverside-03/19-elevator-hall.jpg', cat: 'facility', cap: { tw: '挑高金屬飾條住戶電梯梯廳', cn: '挑高金属饰条住户电梯梯厅', en: 'High-Ceiling Residential Elevator Lobby', vi: 'Sảnh thang máy cư dân thoáng rộng' } }
      ]
    },

    {
      id: 'GS-Q7R04',
      projectId: 'q7-saigon-riverside',
      status: 'available',
      floorTier: 'high',
      moveIn: {
        tw: '隨時可入住',
        cn: '随时可入住',
        en: 'Ready to Move In Now',
        vi: 'Dọn vào ở ngay'
      },
      title: {
        tw: 'Q7 Saigon Riverside 高樓層絕美西貢河景・2 房 2 衛精裝基本配（大金冷氣）',
        cn: 'Q7 Saigon Riverside 高楼层绝美西贡河景・2 房 2 卫精装基本配（大金冷气）',
        en: 'Q7 Saigon Riverside High Floor Panoramic Saigon River View · 2BR/2BA Semi-Furnished',
        vi: 'Q7 Saigon Riverside Tầng Cao View Trực Diện Sông Sài Gòn · 2PN 2WC Nội Thất Cơ Bản'
      },
      roomType: {
        tw: '2 房 2 衛（方正高坪效格局＋雙陽台）',
        cn: '2 房 2 卫（方正高坪效户型＋双阳台）',
        en: '2BR / 2BA (Efficient Square Layout + Dual Balconies)',
        vi: '2PN 2WC (Thiết kế vuông vức tối ưu + 2 ban công/logia)'
      },
      areaSqm: {
        tw: '權狀 66.66 ㎡ ／ 室內淨面積 61.21 ㎡',
        cn: '权状 66.66 ㎡ ／ 室内净面积 61.21 ㎡',
        en: '66.66 m² GSA / 61.21 m² NSA',
        vi: '66,66 m² tim tường / 61,21 m² thông thủy'
      },
      furniture: {
        tw: '基本精裝＋冷氣廚衛窗簾（Nội thất cơ bản・適合自備家具）',
        cn: '基本精装＋冷气厨卫窗帘（Nội thất cơ bản・适合自备家具）',
        en: 'Semi-Furnished w/ Daikin A/C, Kitchen & Curtains (Nội thất cơ bản)',
        vi: 'Nội thất cơ bản (Máy lạnh Daikin, bếp, rèm cửa · Phù hợp khách có sẵn đồ rời)'
      },
      rentWan: 1050, // 10,500,000 VND / 月 = 1,050 萬越盾 / 月
      rentText: {
        tw: '1,050 萬越盾 / 月',
        cn: '1,050 万越盾 / 月',
        en: '10.5M VND / month',
        vi: '10,5 Triệu VNĐ / tháng'
      },
      mgmtFeeIncluded: {
        tw: '不含管理費（水電網按帳單實付）',
        cn: '不含管理费（水电网按账单实付）',
        en: 'Excl. Management Fee (Utilities billed separately)',
        vi: 'Chưa gồm phí quản lý (Điện nước net theo hóa đơn)'
      },
      mgmtFeeDetail: {
        tw: '不含管理費（社區約 1.1–1.21 萬/㎡/月，以室內 61.21 ㎡ 計約 67–74 萬/月）；水電網路按國營／電信帳單實付',
        cn: '不含管理费（社区约 1.1–1.21 万/㎡/月，以室内 61.21 ㎡ 计约 67–74 万/月）；水电网络按国营／电信账单实付',
        en: 'Excl. mgmt fee (~11,000–12,100 VND/m²/mo ≈ 670k–740k VND on 61.21 m² NSA) · Utilities by invoice',
        vi: 'Chưa gồm phí QL (~11.000–12.100đ/m² ≈ 670–740k/tháng theo 61,21 m² thông thủy) · Điện nước net theo hóa đơn'
      },
      depositAndTerm: {
        tw: '押二付一・最短租期 1 年',
        cn: '押二付一・最短租期 1 年',
        en: '2 months deposit, 1 month advance · Min. 1-year lease',
        vi: 'Đặt cọc 2 tháng, thanh toán 1 tháng · Hợp đồng tối thiểu 1 năm'
      },
      petPolicy: {
        tw: '禁止養寵物',
        cn: '禁止养宠物',
        en: 'No pets allowed',
        vi: 'Không nuôi thú cưng'
      },
      parking: {
        tw: '車位另租（依社區管委會收費）',
        cn: '车位另租（依社区管委会收费）',
        en: 'Parking rented separately (per Management Office rates)',
        vi: 'Thuê chỗ đỗ xe riêng (theo biểu phí Ban quản lý)'
      },
      tempResidence: {
        tw: '可協助外國住戶辦理合法暫住證登記（Tạm trú）',
        cn: '可协助外国住户办理合法暂住证登记（Tạm trú）',
        en: 'Temporary Residence Registration (Tạm trú) support for expats',
        vi: 'Hỗ trợ đăng ký Tạm trú hợp pháp cho người nước ngoài'
      },
      vatInvoice: {
        tw: '公司報帳發票費用另計（可協助配合開立）',
        cn: '公司报账发票费用另计（可协助配合开立）',
        en: 'Corporate tax invoice available (tax fee charged separately)',
        vi: 'Hỗ trợ xuất hóa đơn công ty (phí thuế tính riêng)'
      },
      highlights: {
        tw: ['高樓層河景', '正對西貢河絕美視野', '全屋大金冷氣', '超值 1,050 萬'],
        cn: ['高楼层河景', '正对西贡河绝美视野', '全屋大金冷气', '超值 1,050 万'],
        en: ['High-Floor River View', 'Panoramic Saigon River', 'Daikin Inverter A/C', '10.5M Best Value'],
        vi: ['Tầng cao view sông', 'Trực diện sông Sài Gòn', 'Máy lạnh Daikin', 'Giá chỉ 10,5 triệu']
      },
      appliances: {
        tw: '全屋 Daikin 大金變頻冷氣、上下系統廚櫃、電磁爐、抽油煙機、熱水器、雙層窗簾與遮光羅馬簾、工作陽台晾衣架（本戶為基本精裝空屋，不含床組、沙發、冰箱、洗衣機等活動家具）',
        cn: '全屋 Daikin 大金变频冷气、上下系统厨柜、电磁炉、抽油烟机、热水器、双层窗帘与遮光罗马帘、生活阳台晾衣架（本户为基本精装空屋，不含床组、沙发、冰箱、洗衣机等活动家具）',
        en: 'Full Daikin Inverter A/C units, upper & lower kitchen cabinets, induction hob, range hood, water heater, sheer/blackout curtains & Roman blind, balcony drying rack (semi-furnished unit without loose furniture/fridge/washer)',
        vi: 'Full máy lạnh Daikin Inverter các phòng, tủ bếp trên dưới, bếp từ, máy hút mùi, máy nước nóng, rèm cửa 2 lớp & rèm cuốn cản sáng, giàn phơi thông minh (nhà nội thất cơ bản, chưa gồm giường sofa tủ lạnh máy giặt)'
      },
      advisorNote: {
        tw: '江山實看點評：超稀有的「高樓層無遮蔽正西貢河景」2 房 2 衛！站在客廳陽台即可飽覽遼闊壯麗的西貢河面與藍天景色，通風與採光極度舒暢；全室屋況極新、已裝妥高品質 Daikin 大金變頻冷氣、完整系統流理台、電磁爐、油煙機、熱水器、窗簾與晾衣架，月租僅 1,050 萬越盾，特別適合自備家具或喜歡自由規劃居家風格的家庭與長租客！',
        cn: '江山实看点评：超稀有的「高楼层无遮蔽正西贡河景」2 房 2 卫！站在客厅阳台即可饱览辽阔壮丽的西贡河面与蓝天景色，通风与采光极度舒畅；全室屋况极新、已装妥高品质 Daikin 大金变频冷气、完整系统流理台、电磁炉、油烟机、热水器、窗帘与晾衣架，月租仅 1,050 万越盾，特别适合自备家具或喜欢自由规划居家风格的家庭与长租客！',
        en: 'Advisor Note: Rare high-floor 2BR/2BA boasting an unobstructed panoramic view of the wide Saigon River right from the balcony! Pristine interior pre-equipped with premium Daikin Inverter A/Cs, fitted kitchen with induction hob & hood, water heater, full curtains, and drying rack at just 10.5M VND/mo — ideal for tenants bringing their own furniture.',
        vi: 'Đánh giá từ Giang Sơn: Căn 2PN 2WC tầng cao sở hữu tầm nhìn trực diện sông Sài Gòn rộng mênh mông không chắn view cực hiếm! Nhà mới sạch tinh tươm, chủ nhà đã lắp sẵn dàn máy lạnh Daikin xịn, bếp từ, máy hút mùi, máy nước nóng, rèm cửa và giàn phơi với giá chỉ 10,5 triệu/tháng — lựa chọn hoàn hảo cho gia đình có sẵn nội thất rời!'
      },
      photos: [
        { src: './assets/rentals/Q7Riverside-04/01-river-view.jpg', cat: 'living', cap: { tw: '高樓層陽台實拍：無遮蔽超寬闊西貢河景與藍天視野', cn: '高楼层阳台实拍：无遮蔽超宽阔西贡河景与蓝天视野', en: 'Balcony Real View: Unobstructed Panoramic Saigon River', vi: 'View thực tế từ ban công tầng cao: Trực diện sông Sài Gòn thoáng rộng' } },
        { src: './assets/rentals/Q7Riverside-04/02-living.jpg', cat: 'living', cap: { tw: '明亮方正客餐廳空間（附 Daikin 大金冷氣與雙層落地窗簾）', cn: '明亮方正客餐厅空间（附 Daikin 大金冷气与双层落地窗帘）', en: 'Bright Living & Dining Space with Daikin A/C & Sheer Curtains', vi: 'Phòng khách vuông vức sáng thoáng kèm máy lạnh Daikin & rèm 2 lớp' } },
        { src: './assets/rentals/Q7Riverside-04/03-kitchen-foyer.jpg', cat: 'living', cap: { tw: '入戶玄關、上下系統廚櫃（含電磁爐／抽油煙機）與後工作陽台', cn: '入户玄关、上下系统厨柜（含电磁炉／抽油烟机）与后生活阳台', en: 'Entry Foyer, Fitted Kitchen (Induction Hob & Hood) & Laundry Loggia', vi: 'Sảnh vào, hệ tủ bếp (bếp từ, hút mùi) nối liền sân phơi riêng' } },
        { src: './assets/rentals/Q7Riverside-04/04-master-1.jpg', cat: 'master', cap: { tw: '主臥室實景一（溫潤木地板、大面景觀窗與雙層窗簾）', cn: '主卧室实景一（温润木地板、大面景观窗与双层窗帘）', en: 'Master Bedroom with Wood Flooring, Wide Window & Curtains', vi: 'Phòng ngủ Master lát sàn gỗ ấm áp, cửa sổ lớn kèm rèm 2 lớp' } },
        { src: './assets/rentals/Q7Riverside-04/05-master-2.jpg', cat: 'master', cap: { tw: '主臥室實景二（已安裝 Daikin 大金變頻冷氣）', cn: '主卧室实景二（已安装 Daikin 大金变频冷气）', en: 'Master Bedroom Equipped with Daikin Inverter A/C', vi: 'Phòng ngủ Master trang bị sẵn máy lạnh Daikin tiết kiệm điện' } },
        { src: './assets/rentals/Q7Riverside-04/06-master-bath.jpg', cat: 'bath', cap: { tw: '主臥獨立衛浴（乾濕分離玻璃淋浴間、對外通風窗與熱水器）', cn: '主卧独立卫浴（干湿分离玻璃淋浴间、对外通风窗与热水器）', en: 'Master En-suite Bathroom with Glass Shower & Ventilation Window', vi: 'Phòng tắm riêng phòng Master có vách kính & cửa sổ thoáng khí' } },
        { src: './assets/rentals/Q7Riverside-04/07-bedroom2-1.jpg', cat: 'bed', cap: { tw: '次臥實景一（方正木地板格局，可自由擺放床組或規劃書房）', cn: '次卧实景一（方正木地板户型，可自由摆放床组或规划书房）', en: 'Bedroom 2 Square Wood-Floor Room (Flexible Bedroom or Study)', vi: 'Phòng ngủ 2 sàn gỗ vuông vức, dễ bố trí phòng ngủ hoặc phòng làm việc' } },
        { src: './assets/rentals/Q7Riverside-04/08-bedroom2-2.jpg', cat: 'bed', cap: { tw: '次臥實景二（獨立 Daikin 大金變頻冷氣）', cn: '次卧实景二（独立 Daikin 大金变频冷气）', en: 'Bedroom 2 with Dedicated Daikin Inverter A/C', vi: 'Phòng ngủ 2 lắp sẵn máy lạnh Daikin Inverter riêng' } },
        { src: './assets/rentals/Q7Riverside-04/09-bedroom2-3.jpg', cat: 'bed', cap: { tw: '次臥采光窗與質感遮光羅馬捲簾', cn: '次卧采光窗与质感遮光罗马卷帘', en: 'Bedroom 2 Window Fitted with Blackout Roman Blind', vi: 'Cửa sổ phòng ngủ 2 gắn sẵn rèm Roman cản sáng gọn đẹp' } },
        { src: './assets/rentals/Q7Riverside-04/10-common-bath.jpg', cat: 'bath', cap: { tw: '客用衛浴（乾濕分離玻璃淋浴間與質感圓角鏡台）', cn: '客用卫浴（干湿分离玻璃淋浴间与质感圆角镜台）', en: 'Guest Bathroom with Glass Shower Enclosure & Vanity', vi: 'Phòng tắm chung vách kính tắm đứng sạch mới' } },
        { src: './assets/rentals/Q7Riverside-04/11-floorplan.jpg', cat: 'plan', cap: { tw: '2 房 2 衛（權狀 66.66㎡／室內 61.21㎡）方正雙陽台格局圖', cn: '2 房 2 卫（权状 66.66㎡／室内 61.21㎡）方正双阳台户型图', en: '2BR / 2BA Floor Plan (66.66 m² GSA / 61.21 m² NSA)', vi: 'Mặt bằng căn hộ 2PN 2WC (66,66 m² / 61,21 m²)' } },
        { src: './assets/rentals/Q7Riverside-04/12-exterior-1.jpg', cat: 'facility', cap: { tw: 'Q7 Saigon Riverside 社區外觀實景', cn: 'Q7 Saigon Riverside 社区外观实景', en: 'Q7 Saigon Riverside Exterior View', vi: 'Phối cảnh thực tế dự án Q7 Saigon Riverside' } },
        { src: './assets/rentals/Q7Riverside-04/13-exterior-2.jpg', cat: 'facility', cap: { tw: '陶智大道臨河大社區建築全景', cn: '陶智大道临河大社区建筑全景', en: 'Full Complex View Along Dao Tri Blvd', vi: 'Toàn cảnh khu căn hộ mặt tiền Đào Trí' } },
        { src: './assets/rentals/Q7Riverside-04/14-pool.jpg', cat: 'facility', cap: { tw: '社區空中景觀無邊際泳池實拍', cn: '社区空中景观无边际泳池实拍', en: 'Elevated Infinity Swimming Pool', vi: 'Hồ bơi tràn bờ trên cao nội khu' } },
        { src: './assets/rentals/Q7Riverside-04/15-courtyard-1.jpg', cat: 'facility', cap: { tw: '社區綠意中庭水景花園', cn: '社区绿意中庭水景花园', en: 'Lush Landscaped Courtyard Garden', vi: 'Công viên cảnh quan nội khu xanh mát' } },
        { src: './assets/rentals/Q7Riverside-04/16-courtyard-2.jpg', cat: 'facility', cap: { tw: '夜間中庭散步步道與水景造景', cn: '夜间中庭散步步道与水景造景', en: 'Evening Courtyard Garden & Walkway', vi: 'Đường dạo bộ và tiểu cảnh nội khu ban đêm' } },
        { src: './assets/rentals/Q7Riverside-04/17-fountain.jpg', cat: 'facility', cap: { tw: '社區中央音樂水舞廣場', cn: '社区中央音乐水舞广场', en: 'Musical Water Fountain Plaza', vi: 'Quảng trường nhạc nước trung tâm' } },
        { src: './assets/rentals/Q7Riverside-04/18-lobby.jpg', cat: 'facility', cap: { tw: '社區原木大理石飯店式迎賓大廳', cn: '社区原木大理石酒店式迎宾大厅', en: 'Warm Wood & Marble Main Lobby', vi: 'Sảnh lễ tân sang trọng chuẩn khách sạn' } },
        { src: './assets/rentals/Q7Riverside-04/19-elevator-hall.jpg', cat: 'facility', cap: { tw: '挑高金屬飾條住戶電梯梯廳', cn: '挑高金属饰条住户电梯梯厅', en: 'High-Ceiling Residential Elevator Lobby', vi: 'Sảnh thang máy cư dân thoáng rộng' } }
      ]
    },
    {
      id: 'GS-LUM01',
      projectId: 'lumiere-riverside',
      status: 'available',
      floorTier: 'high',
      moveIn: {
        tw: '隨時可入住',
        cn: '随时可入住',
        en: 'Ready to Move In Now',
        vi: 'Dọn vào ở ngay'
      },
      title: {
        tw: 'LUMIÈRE Riverside 西塔高樓層・愛馬仕橘輕奢 1 房 1 衛（人字拼木地板＋面絕美城景）',
        cn: 'LUMIÈRE Riverside 西塔高楼层・爱马仕橘轻奢 1 房 1 卫（人字拼木地板＋面绝美城景）',
        en: 'LUMIÈRE Riverside West Tower High-Floor · Designer Luxury 1BR/1BA (City View & Smart Bidet)',
        vi: 'LUMIÈRE Riverside Tháp West Tầng Cao · Căn 1PN 1WC Nội Thất Cao Cấp (View Thành Phố Đẹp)'
      },
      roomType: {
        tw: '1 房 1 衛（West 西塔・獨立景觀陽台＋洗烘工作陽台＋L 型廚房）',
        cn: '1 房 1 卫（West 西塔・独立景观阳台＋洗烘生活阳台＋L 型厨房）',
        en: '1BR / 1BA (West Tower · Scenic Balcony + Separate Laundry Loggia + L-Shape Kitchen)',
        vi: '1PN 1WC (Tháp West · Ban công ngắm cảnh + Logia giặt phơi riêng + Bếp chữ L)'
      },
      areaSqm: {
        tw: '權狀 48.20 ㎡ ／ 室內淨面積 43.20 ㎡',
        cn: '权状 48.20 ㎡ ／ 室内净面积 43.20 ㎡',
        en: '48.20 m² GSA / 43.20 m² NSA',
        vi: '48,20 m² tim tường / 43,20 m² thông thủy'
      },
      furniture: {
        tw: '設計師愛馬仕橘輕奢精裝＋頂級家電齊全（Full nội thất）',
        cn: '设计师爱马仕橘轻奢精装＋顶级家电齐全（Full nội thất）',
        en: 'Full Designer Luxury Furnished + Premium Appliances (Full nội thất)',
        vi: 'Đầy đủ nội thất thiết kế cao cấp & điện máy đồng bộ (Full nội thất)'
      },
      rentWan: 3000, // 30,000,000 VND / 月 = 3,000 萬越盾 / 月
      rentText: {
        tw: '3,000 萬越盾 / 月',
        cn: '3,000 万越盾 / 月',
        en: '30M VND / month',
        vi: '30 Triệu VNĐ / tháng'
      },
      mgmtFeeIncluded: {
        tw: '含管理費（水電網另計）',
        cn: '含管理费（水电网另计）',
        en: 'Incl. management fee (utilities excl.)',
        vi: 'Đã bao gồm phí quản lý (chưa gồm điện nước net)'
      },
      mgmtFeeDetail: {
        tw: '本戶租金已含管理費（社區五星級飯店標準物業管理；不包括水電網路，按國營／電信帳單實付）',
        cn: '本户租金已含管理费（社区五星级酒店标准物业管理；不包括水电网络，按国营／电信账单实付）',
        en: 'Monthly rent includes building management fee (5-star hotel-grade management; electricity, water & internet billed per official utility receipts)',
        vi: 'Giá thuê đã bao gồm phí quản lý (dịch vụ chuẩn khách sạn 5 sao; chưa gồm điện, nước, internet thanh toán theo hóa đơn thực tế nhà cung cấp)'
      },
      depositAndTerm: {
        tw: '押金 2 個月（押二付一）・最短租期 1 年',
        cn: '押金 2 个月（押二付一）・最短租期 1 年',
        en: '2 Months Security Deposit (Pay 1, Deposit 2) · Min. 1-Year Lease',
        vi: 'Đặt cọc 2 tháng (Cọc 2 thanh toán 1) · Hợp đồng tối thiểu 1 năm'
      },
      petPolicy: {
        tw: '禁止飼養寵物',
        cn: '禁止饲养宠物',
        en: 'No Pets Allowed',
        vi: 'Không nuôi thú cưng'
      },
      parking: {
        tw: '車位另租（依社區管委會收費規定）',
        cn: '车位另租（依社区管委会收费规定）',
        en: 'Parking rented separately (per building management fee schedule)',
        vi: 'Thuê chỗ đỗ xe riêng (theo biểu phí Ban quản lý)'
      },
      tempResidence: {
        tw: '可協助外國住戶辦理合法暫住證登記（Tạm trú）',
        cn: '可协助外国住户办理合法暂住证登记（Tạm trú）',
        en: 'Temporary Residence Registration (Tạm trú) support for expats',
        vi: 'Hỗ trợ đăng ký Tạm trú hợp pháp cho người nước ngoài'
      },
      vatInvoice: {
        tw: '可協助開立公司報帳紅發票（VAT，相關條件另談）',
        cn: '可协助开立公司报账红发票（VAT，相关条件另谈）',
        en: 'Corporate Red VAT Invoice available (terms negotiable)',
        vi: 'Hỗ trợ xuất hóa đơn đỏ VAT công ty (thỏa thuận)'
      },
      highlights: {
        tw: ['高樓層城景', '含管理費', '愛馬仕橘輕奢精裝', '洗烘雙機＋免治馬桶'],
        cn: ['高楼层城景', '含管理费', '爱马仕橘轻奢精装', '洗烘双机＋智能马桶'],
        en: ['High-Floor City View', 'Incl. Mgmt Fee', 'Designer Luxury Interior', 'Washer+Dryer & Smart Bidet'],
        vi: ['Tầng cao view đẹp', 'Đã gồm phí QL', 'Nội thất sang trọng', 'Giặt sấy riêng & WC thông minh']
      },
      appliances: {
        tw: '全屋空調、溫潤人字拼木地板、客廳 Samsung 三星 50 吋壁掛電視、LG 雙門黑色鏡面冰箱、Electrolux 伊萊克斯洗衣機、Electrolux 伊萊克斯獨立烘乾機、嵌入式烤箱、電磁爐、抽油煙機、衛浴智能免治馬桶、熱水器、雙層窗簾、工作陽台晾衣架、大理石紋餐桌椅組、黑玻系統衣櫃與 LED 圓鏡梳妝書桌...等',
        cn: '全屋空调、温润人字拼木地板、客厅 Samsung 三星 50 寸壁挂电视、LG 双门黑色镜面冰箱、Electrolux 伊莱克斯洗衣机、Electrolux 伊莱克斯独立烘干机、嵌入式烤箱、电磁炉、抽油烟机、卫浴智能免治马桶、热水器、双层窗帘、生活阳台晾衣架、大理石纹餐桌椅组、黑玻系统衣柜与 LED 圆镜梳妆书桌...等',
        en: 'Full air-conditioning, herringbone wood parquet flooring, living room wall-mounted Samsung 50" TV, LG 2-door black mirror refrigerator, Electrolux washing machine, Electrolux separate tumble dryer, built-in oven, induction hob, range hood, smart bidet toilet, water heater, double-layer curtains, laundry drying rack, marble dining table set, smoked-glass wardrobe & backlit LED round mirror desk',
        vi: 'Máy lạnh toàn căn, sàn gỗ xương cá sang trọng, TV Samsung 50 inch treo tường phòng khách, tủ lạnh LG 2 cánh mặt gương đen, máy giặt Electrolux, máy sấy riêng Electrolux, lò nướng âm tủ, bếp từ, máy hút mùi, bồn cầu thông minh, máy nước nóng, rèm cửa 2 lớp, giàn phơi đồ, bộ bàn ăn mặt đá, tủ áo kính đen & bàn trang điểm gương tròn LED'
      },
      advisorNote: {
        tw: '江山實看點評：草田安富捷運站旁指標綠建築 LUMIÈRE Riverside（West 西塔）高樓層精品 1 房 1 衛！室內以搶眼俐落的愛馬仕橘造型牆搭配溫潤人字拼木地板與黑大理石地磚，空間質感宛如五星精品套房；高樓層陽台享有絕美開闊城市景觀。家電配置極具誠意——配備三星 50 吋電視、LG 冰箱、Electrolux 洗衣機＋獨立烘乾機、嵌入式烤箱，衛浴更升級智能免治馬桶！月租 3,000 萬已含管理費，盡享西塔空中無邊際泳池、全景健身房、網球場、共享辦公空間與 VIP 會議室，單身外派高管或情侶拎包即可舒適入住！',
        cn: '江山实看点评：草田安富地铁站旁指标绿建筑 LUMIÈRE Riverside（West 西塔）高楼层精品 1 房 1 卫！室内以抢眼利落的爱马仕橘造型墙搭配温润人字拼木地板与黑大理石地砖，空间质感宛如五星精品套房；高楼层阳台享有绝美开阔城市景观。家电配置极具诚意——配备三星 50 寸电视、LG 冰箱、Electrolux 洗衣机＋独立烘干机、嵌入式烤箱，卫浴更升级智能免治马桶！月租 3,000 万已含管理费，尽享西塔空中无边际泳池、全景健身房、网球场、共享办公空间与 VIP 会议室，单身外派高管或情侣拎包即可舒适入住！',
        en: 'Advisor Note: Stylish high-floor 1BR/1BA in LUMIÈRE Riverside West Tower right beside An Phu Metro Station! Finished in an eye-catching designer orange accent palette with herringbone wood parquet and dark marble tiling, this residence feels like a 5-star boutique suite with open city views from the high-floor balcony. Generously equipped with a Samsung 50" TV, LG fridge, separate Electrolux washer & dryer, built-in oven, and smart bidet toilet. At 30M VND/mo including management fee, enjoy full access to West Tower sky infinity pool, gym, tennis court, co-working lounge & VIP meeting rooms!',
        vi: 'Đánh giá từ Giang Sơn: Căn hộ 1PN 1WC tầng cao cực đẹp tại tháp West dự án biểu tượng LUMIÈRE Riverside ngay cạnh ga Metro An Phú! Nội thất thiết kế ấn tượng với tông cam sang trọng kết hợp sàn gỗ xương cá và gạch vân đá đen đẳng cấp như suite khách sạn 5 sao, ban công tầng cao view thành phố tuyệt đẹp. Trang bị đầy đủ điện máy cao cấp gồm TV Samsung 50 inch, tủ lạnh LG, máy giặt & máy sấy riêng Electrolux, lò nướng âm tủ cùng bồn cầu thông minh. Giá 30 triệu/tháng đã gồm phí quản lý, tận hưởng trọn vẹn hồ bơi tràn bờ trên cao, gym, tennis và khu làm việc chuẩn 5 sao!'
      },
      photos: [
        { src: './assets/rentals/LumiereRiverside-01/01-living-dining.jpg', cat: 'living', cap: { tw: '客餐廳全景：愛馬仕橘輕奢設計、溫潤人字拼木地板、分子吊燈與大理石餐桌椅', cn: '客餐厅全景：爱马仕橘轻奢设计、温润人字拼木地板、分子吊灯与大理石餐桌椅', en: 'Living & Dining Overview: Designer Orange Accents, Herringbone Floor & Marble Dining Set', vi: 'Toàn cảnh phòng khách & bếp: Thiết kế tông cam sang trọng, sàn gỗ xương cá & bàn ăn mặt đá' } },
        { src: './assets/rentals/LumiereRiverside-01/02-living-1.jpg', cat: 'living', cap: { tw: '高樓層客廳與落地景觀陽台實拍（雙層遮光窗簾與灰橘跳色沙發）', cn: '高楼层客厅与落地景观阳台实拍（双层遮光窗帘与灰橘跳色沙发）', en: 'High-Floor Living Lounge & Floor-to-Ceiling Balcony with Double-Layer Curtains', vi: 'Phòng khách tầng cao với cửa kính lớn ra ban công, rèm 2 lớp & sofa hiện đại' } },
        { src: './assets/rentals/LumiereRiverside-01/03-living-tv.jpg', cat: 'living', cap: { tw: '圓角原木造型電視牆、Samsung 三星 50 吋壁掛電視與懸浮收納電視櫃', cn: '圆角原木造型电视墙、Samsung 三星 50 寸壁挂电视与悬浮收纳电视柜', en: 'Curved Wood-Grain Feature Wall with Wall-Mounted Samsung 50" TV & Media Console', vi: 'Vách TV bo cong tinh tế gắn TV Samsung 50 inch và kệ tủ hiện đại' } },
        { src: './assets/rentals/LumiereRiverside-01/04-kitchen-dining.jpg', cat: 'living', cap: { tw: 'L 型黑大理石紋流理台廚房（電磁爐、油煙機、嵌入式烤箱）與四人餐桌區', cn: 'L 型黑大理石纹流理台厨房（电磁炉、油烟机、嵌入式烤箱）与四人餐桌区', en: 'L-Shape Dark Marble Kitchen (Induction Hob, Hood, Built-in Oven) & 4-Seater Dining Area', vi: 'Khu bếp chữ L ốp đá sang trọng (bếp từ, hút mùi, lò nướng âm tủ) & bàn ăn 4 ghế' } },
        { src: './assets/rentals/LumiereRiverside-01/05-foyer-dining.jpg', cat: 'living', cap: { tw: '入戶訂製玄關鞋櫃、LG 雙門黑色鏡面冰箱與黑白大理石地磚分區', cn: '入户定制玄关鞋柜、LG 双门黑色镜面冰箱与黑白大理石地砖分区', en: 'Custom Entry Shoe Cabinet, LG 2-Door Mirror Fridge & Marble Flooring Transition', vi: 'Tủ giày âm tường cửa vào, tủ lạnh LG mặt gương đen & nền đá cẩm thạch nổi bật' } },
        { src: './assets/rentals/LumiereRiverside-01/06-master-1.jpg', cat: 'master', cap: { tw: '主臥室實景一：愛馬仕橘軟包床頭、黑玻系統衣櫃與背光 LED 圓鏡梳妝桌', cn: '主卧室实景一：爱马仕橘软包床头、黑玻系统衣柜与背光 LED 圆镜梳妆桌', en: 'Master Bedroom 1: Upholstered Headboard, Smoked-Glass Wardrobe & LED Mirror Vanity Desk', vi: 'Phòng ngủ 1: Đầu giường bọc nỉ cam sang trọng, tủ áo kính đen & bàn trang điểm gương LED' } },
        { src: './assets/rentals/LumiereRiverside-01/07-master-2.jpg', cat: 'master', cap: { tw: '主臥室實景二：高樓層大面落地窗飽覽開闊城市景觀與充足採光', cn: '主卧室实景二：高楼层大面落地窗饱览开阔城市景观与充足采光', en: 'Master Bedroom 2: High-Floor Wide City-View Window with Abundant Natural Light', vi: 'Phòng ngủ 2: Cửa sổ tầng cao đón ánh sáng tự nhiên và tầm nhìn thành phố thoáng rộng' } },
        { src: './assets/rentals/LumiereRiverside-01/08-master-3.jpg', cat: 'master', cap: { tw: '主臥室實景三：雙層質感落地窗簾、LED 梳妝書桌與質感人字拼木地板', cn: '主卧室实景三：双层质感落地窗帘、LED 梳妆书桌与质感人字拼木地板', en: 'Master Bedroom 3: Double-Layer Curtains, Study/Vanity Desk & Herringbone Wood Floor', vi: 'Phòng ngủ 3: Rèm 2 lớp, góc làm việc/trang điểm & sàn gỗ xương cá ấm áp' } },
        { src: './assets/rentals/LumiereRiverside-01/09-master-4.jpg', cat: 'master', cap: { tw: '主臥室實景四：金屬懸吊展示層架與精緻愛馬仕橘幾何飾板牆面', cn: '主卧室实景四：金属悬吊展示层架与精致爱马仕橘几何饰板墙面', en: 'Master Bedroom 4: Hanging Metal Display Shelves & Geometric Accent Paneling', vi: 'Phòng ngủ 4: Hệ kệ treo kim loại trang trí và vách ốp thiết kế tinh tế' } },
        { src: './assets/rentals/LumiereRiverside-01/10-master-5.jpg', cat: 'master', cap: { tw: '主臥室實景五：溫馨床邊空間與高樓層城市窗景細節', cn: '主卧室实景五：温馨床边空间与高楼层城市窗景细节', en: 'Master Bedroom 5: Cozy Bedside Detail & Bright High-Floor Window', vi: 'Phòng ngủ 5: Góc đầu giường tinh tế đón nắng sớm qua khung cửa sổ lớn' } },
        { src: './assets/rentals/LumiereRiverside-01/11-bath.jpg', cat: 'bath', cap: { tw: '精品衛浴實拍：溫潤木紋與深色石材、乾濕分離玻璃淋浴間與智能免治馬桶', cn: '精品卫浴实拍：温润木纹与深色石材、干湿分离玻璃淋浴间与智能免治马桶', en: 'Designer Bathroom: Wood & Dark Stone Finishes, Glass Shower Enclosure & Smart Bidet Toilet', vi: 'Phòng tắm thực tế: Ốp gỗ & đá tối màu sang trọng, vách kính tắm đứng & bồn cầu thông minh' } },
        { src: './assets/rentals/LumiereRiverside-01/12-floorplan.jpg', cat: 'plan', cap: { tw: 'West 西塔 1 房 1 衛平面配置圖（權狀 48.20 ㎡ ／ 室內淨面積 43.20 ㎡）', cn: 'West 西塔 1 房 1 卫平面户型图（权状 48.20 ㎡ ／ 室内净面积 43.20 ㎡）', en: 'West Tower 1BR / 1BA Floor Plan (48.20 m² GSA / 43.20 m² NSA)', vi: 'Mặt bằng căn 1PN 1WC Tháp West (48,20 m² tim tường / 43,20 m² thông thủy)' } },
        { src: './assets/rentals/LumiereRiverside-01/13-exterior-night.jpg', cat: 'facility', cap: { tw: 'LUMIÈRE Riverside 璀璨雙塔建築外觀與捷運 1 號線夜景', cn: 'LUMIÈRE Riverside 璀璨双塔建筑外观与地铁 1 号线夜景', en: 'LUMIÈRE Riverside Illuminated Twin Towers & Metro Line 1 Night View', vi: 'Phối cảnh đêm lung linh của tháp đôi LUMIÈRE Riverside ngay tuyến Metro số 1' } },
        { src: './assets/rentals/LumiereRiverside-01/14-exterior-day.jpg', cat: 'facility', cap: { tw: 'LUMIÈRE Riverside 垂直森林建築全景（遠眺地標 Landmark 81 與西貢河灣）', cn: 'LUMIÈRE Riverside 垂直森林建筑全景（远眺地标 Landmark 81 与西贡河湾）', en: 'LUMIÈRE Riverside Leafscape Architecture Overlooking Landmark 81 & Saigon River', vi: 'Toàn cảnh kiến trúc vườn treo LUMIÈRE Riverside hướng Landmark 81 & sông Sài Gòn' } },
        { src: './assets/rentals/LumiereRiverside-01/15-exterior-podium.jpg', cat: 'facility', cap: { tw: '社區精品商業裙樓與五星級迎賓入口廣場', cn: '社区精品商业裙楼与五星级迎宾入口广场', en: 'Luxury Commercial Podium & 5-Star Entrance Drop-Off Plaza', vi: 'Khối đế thương mại cao cấp và cổng chào đón khách chuẩn 5 sao' } },
        { src: './assets/rentals/LumiereRiverside-01/16-pool-aerial.jpg', cat: 'facility', cap: { tw: 'West 西塔專屬空中度假花園與立體景觀泳池全景', cn: 'West 西塔专属空中度假花园与立体景观泳池全景', en: 'West Tower Elevated Resort Garden & Sky Swimming Pool Deck', vi: 'Toàn cảnh khu vườn nhiệt đới và hồ bơi trên không tháp West' } },
        { src: './assets/rentals/LumiereRiverside-01/17-pool-infinity.jpg', cat: 'facility', cap: { tw: 'West 西塔五星級無邊際泳池與水療按摩池（Jacuzzi）', cn: 'West 西塔五星级无边际泳池与水疗按摩池（Jacuzzi）', en: 'West Tower 5-Star Infinity Pool & Hydromassage Jacuzzi Deck', vi: 'Hồ bơi tràn bờ 5 sao kèm bể sục Jacuzzi thư giãn tại tháp West' } },
        { src: './assets/rentals/LumiereRiverside-01/18-gym-1.jpg', cat: 'facility', cap: { tw: 'West 西塔五星級住戶專屬健身房（落地採光窗＋頂級 Matrix 器材）一', cn: 'West 西塔五星级住户专属健身房（落地采光窗＋顶级 Matrix 器材）一', en: 'West Tower 5-Star Residents Gym with Matrix Cardio Equipment View 1', vi: 'Phòng Gym chuẩn 5 sao tháp West trang bị dàn máy Matrix cao cấp (góc 1)' } },
        { src: './assets/rentals/LumiereRiverside-01/19-gym-2.jpg', cat: 'facility', cap: { tw: 'West 西塔大理石牆面專業重訓區與有氧健身中心二', cn: 'West 西塔大理石墙面专业重训区与有氧健身中心二', en: 'West Tower Marble-Clad Strength & Conditioning Fitness Center View 2', vi: 'Khu tập tạ & thể hình chuyên nghiệp tháp West (góc 2)' } },
        { src: './assets/rentals/LumiereRiverside-01/20-tennis.jpg', cat: 'facility', cap: { tw: '社區戶外標準網球場（住戶可預約使用）', cn: '社区户外标准网球场（住户可预约使用）', en: 'Outdoor Standard Tennis Court (Reservable for Residents)', vi: 'Sân tennis ngoài trời chuẩn quốc tế dành cho cư dân đặt lịch' } },
        { src: './assets/rentals/LumiereRiverside-01/21-concierge.jpg', cat: 'facility', cap: { tw: '專業禮賓接待前台與全天候五星級物業安管服務', cn: '专业礼宾接待前台与全天候五星级物业安管服务', en: '24/7 Five-Star Concierge Reception Desk & Property Security', vi: 'Quầy lễ tân Concierge chuyên nghiệp phục vụ cư dân 24/7' } },
        { src: './assets/rentals/LumiereRiverside-01/22-mailbox-1.jpg', cat: 'facility', cap: { tw: 'West 西塔五星飯店規格金屬雕花住戶信箱廳一', cn: 'West 西塔五星酒店规格金属雕花住户信箱厅一', en: 'West Tower 5-Star Hotel-Style Private Residents Mailbox Hall View 1', vi: 'Phòng hộp thư cư dân thiết kế sang trọng tháp West (góc 1)' } },
        { src: './assets/rentals/LumiereRiverside-01/23-mailbox-2.jpg', cat: 'facility', cap: { tw: 'West 西塔大理石與古銅金屬飾條信箱廊道二', cn: 'West 西塔大理石与古铜金属饰条信箱廊道二', en: 'West Tower Marble & Bronze Mailbox Gallery View 2', vi: 'Hành lang khu hộp thư ốp đá cẩm thạch & kim loại đồng tháp West (góc 2)' } },
        { src: './assets/rentals/LumiereRiverside-01/24-coworking-1.jpg', cat: 'facility', cap: { tw: '住戶專屬全景落地窗商務交誼與共享辦公空間一', cn: '住户专属全景落地窗商务交谊与共享办公空间一', en: 'Residents Panoramic Business Lounge & Co-Working Space View 1', vi: 'Không gian làm việc chung Business & Co-working Lounge thoáng rộng (góc 1)' } },
        { src: './assets/rentals/LumiereRiverside-01/25-coworking-2.jpg', cat: 'facility', cap: { tw: '半包廂式靜謐共享辦公卡座與遠距工作區二', cn: '半包厢式静谧共享办公卡座与远程工作区二', en: 'Semi-Private Co-Working Booths & Quiet Remote Work Lounge View 2', vi: 'Khu bàn làm việc riêng tư yên tĩnh cho chuyên gia & cư dân (góc 2)' } },
        { src: './assets/rentals/LumiereRiverside-01/26-meeting-1.jpg', cat: 'facility', cap: { tw: '社區 VIP 住戶專屬商務會議室一（可預約開會接待）', cn: '社区 VIP 住户专属商务会议室一（可预约开会接待）', en: 'Private VIP Meeting Room 1 (Reservable for Residents)', vi: 'Phòng họp VIP doanh nghiệp cho cư dân đặt lịch (góc 1)' } },
        { src: './assets/rentals/LumiereRiverside-01/27-meeting-2.jpg', cat: 'facility', cap: { tw: '社區 VIP 原木大理石獨立會議室二（可預約使用）', cn: '社区 VIP 原木大理石独立会议室二（可预约使用）', en: 'Private Wood & Marble VIP Boardroom 2 (Reservable for Residents)', vi: 'Phòng họp VIP riêng tư sang trọng cho cư dân (góc 2)' } }
      ]
    },
    {
      id: 'GS-LUM02',
      projectId: 'lumiere-riverside',
      status: 'available',
      floorTier: 'mid',
      kuulaUrl: 'https://kuula.co/share/collection/7c08F?logo=1&info=1&fs=1&vr=0&sd=1&thumbs=1',
      moveIn: {
        tw: '隨時可入住',
        cn: '随时可入住',
        en: 'Ready to Move In Now',
        vi: 'Dọn vào ở ngay'
      },
      title: {
        tw: 'LUMIÈRE Riverside 東塔中樓層・高定輕奢 2 房 2 衛（面地標 81 絕美城景＋衣帽間）',
        cn: 'LUMIÈRE Riverside 东塔中楼层・高定轻奢 2 房 2 卫（面地标 81 绝美城景＋衣帽间）',
        en: 'LUMIÈRE Riverside East Tower Mid-Floor · Designer 2BR/2BA (Landmark 81 Skyline View & Walk-in Closet)',
        vi: 'LUMIÈRE Riverside Tháp East Tầng Trung · Căn 2PN 2WC Nội Thất Sang Trọng (View Landmark 81 & Phòng Thay Đồ)'
      },
      roomType: {
        tw: '2 房 2 衛（East 東塔・主臥玻璃步入式衣帽間＋景觀陽台）',
        cn: '2 房 2 卫（East 东塔・主卧玻璃步入式衣帽间＋景观阳台）',
        en: '2BR / 2BA (East Tower · Master Glass Walk-in Closet + Scenic Balcony)',
        vi: '2PN 2WC (Tháp East · Phòng thay đồ kính Walk-in Closet + Ban công ngắm cảnh)'
      },
      areaSqm: {
        tw: '權狀 75.40 ㎡ ／ 室內淨面積 69.60 ㎡',
        cn: '权状 75.40 ㎡ ／ 室内净面积 69.60 ㎡',
        en: '75.40 m² GSA / 69.60 m² NSA',
        vi: '75,40 m² tim tường / 69,60 m² thông thủy'
      },
      furniture: {
        tw: '設計師高定輕奢精裝＋頂級家電齊全（Full nội thất）',
        cn: '设计师高定轻奢精装＋顶级家电齐全（Full nội thất）',
        en: 'Full Luxury Designer Furnished + Premium Appliances (Full nội thất)',
        vi: 'Đầy đủ nội thất thiết kế sang trọng & điện máy cao cấp (Full nội thất)'
      },
      rentWan: 4400, // 44,000,000 VND / 月 = 4,400 萬越盾 / 月
      rentText: {
        tw: '4,400 萬越盾 / 月',
        cn: '4,400 万越盾 / 月',
        en: '44M VND / month',
        vi: '44 Triệu VNĐ / tháng'
      },
      mgmtFeeIncluded: {
        tw: '含管理費（水電網另計）',
        cn: '含管理费（水电网另计）',
        en: 'Incl. management fee (utilities excl.)',
        vi: 'Đã bao gồm phí quản lý (chưa gồm điện nước net)'
      },
      mgmtFeeDetail: {
        tw: '本戶租金已含管理費（社區五星級飯店標準物業管理；不包括水電網路，按國營／電信帳單實付）',
        cn: '本户租金已含管理费（社区五星级酒店标准物业管理；不包括水电网络，按国营／电信账单实付）',
        en: 'Monthly rent includes building management fee (5-star hotel-grade management; electricity, water & internet billed per official utility receipts)',
        vi: 'Giá thuê đã bao gồm phí quản lý (tiêu chuẩn khách sạn 5 sao; chưa gồm điện, nước, internet thanh toán theo hóa đơn thực tế nhà cung cấp)'
      },
      depositAndTerm: {
        tw: '押金 2 個月（押二付一）・最短租期 1 年',
        cn: '押金 2 个月（押二付一）・最短租期 1 年',
        en: '2 Months Security Deposit (Pay 1, Deposit 2) · Min. 1-Year Lease',
        vi: 'Đặt cọc 2 tháng (Cọc 2 thanh toán 1) · Hợp đồng tối thiểu 1 năm'
      },
      petPolicy: {
        tw: '禁止飼養寵物',
        cn: '禁止饲养宠物',
        en: 'No Pets Allowed',
        vi: 'Không nuôi thú cưng'
      },
      parking: {
        tw: '車位另租（依社區管委會收費規定）',
        cn: '车位另租（依社区管委会收费规定）',
        en: 'Parking rented separately (per building management fee schedule)',
        vi: 'Thuê chỗ đỗ xe riêng (theo biểu phí Ban quản lý)'
      },
      tempResidence: {
        tw: '可協助外國住戶辦理合法暫住證登記（Tạm trú）',
        cn: '可协助外国住户办理合法暂住证登记（Tạm trú）',
        en: 'Temporary Residence Registration (Tạm trú) support for expats',
        vi: 'Hỗ trợ đăng ký Tạm trú hợp pháp cho người nước ngoài'
      },
      vatInvoice: {
        tw: '可開立公司報帳紅發票（VAT）',
        cn: '可开立公司报账红发票（VAT）',
        en: 'Corporate Red VAT Invoice Available',
        vi: 'Có thể xuất hóa đơn đỏ công ty (VAT)'
      },
      highlights: {
        tw: ['含管理費', '面地標 81 絕美城景', '可開公司紅發票', '🌐 720° 全景看房'],
        cn: ['含管理费', '面地标 81 绝美城景', '可开公司红发票', '🌐 720° 全景看房'],
        en: ['Incl. Mgmt Fee', 'Landmark 81 Skyline View', 'VAT Invoice Ready', '🌐 720° VR Tour'],
        vi: ['Đã gồm phí QL', 'View Landmark 81 tuyệt đẹp', 'Xuất hóa đơn VAT', '🌐 Toàn cảnh 720°']
      },
      appliances: {
        tw: '全屋空調、溫潤人字拼木地板、客廳 Samsung 三星 55 吋電視、主臥 Samsung 三星 50 吋壁掛電視、Samsung 三星 4 門冰箱、Electrolux 伊萊克斯洗衣機、Electrolux 伊萊克斯獨立烘乾機、嵌入式烤箱、電磁爐、抽油煙機、主客雙衛浴智能免治馬桶、熱水器、主臥玻璃步入式衣帽間（Walk-in Closet）、大理石餐桌椅組、雙層窗簾、工作陽台晾衣架...等',
        cn: '全屋空调、温润人字拼木地板、客厅 Samsung 三星 55 寸电视、主卧 Samsung 三星 50 寸壁挂电视、Samsung 三星 4 门冰箱、Electrolux 伊莱克斯洗衣机、Electrolux 伊莱克斯独立烘干机、嵌入式烤箱、电磁炉、抽油烟机、主客双卫浴智能免治马桶、热水器、主卧玻璃步入式衣帽间（Walk-in Closet）、大理石餐桌椅组、双层窗帘、生活阳台晾衣架...等',
        en: 'Full air-conditioning, herringbone wood parquet flooring, living room Samsung 55" TV, master bedroom wall-mounted Samsung 50" TV, Samsung 4-door refrigerator, Electrolux washing machine, Electrolux separate tumble dryer, built-in oven, induction hob, range hood, smart bidet toilets in both bathrooms, water heater, master glass walk-in closet, marble dining table set, double-layer curtains & laundry drying rack',
        vi: 'Máy lạnh toàn căn, sàn gỗ xương cá sang trọng, TV Samsung 55 inch phòng khách, TV Samsung 50 inch phòng ngủ Master, tủ lạnh Samsung 4 cánh, máy giặt Electrolux, máy sấy riêng Electrolux, lò nướng âm tủ, bếp từ, máy hút mùi, bồn cầu nắp rửa thông minh ở cả 2 WC, máy nước nóng, phòng thay đồ kính Walk-in Closet, bộ bàn ăn mặt đá, rèm cửa 2 lớp & giàn phơi đồ'
      },
      advisorNote: {
        tw: '江山實看點評：安富草田捷運站旁指標垂直綠建築豪宅 LUMIÈRE Riverside（East 東塔）稀釋高定輕奢 2 房 2 衛！陽台面城市景觀與地標 Landmark 81 大樓風景絕美；室內鋪設質感人字拼木地板與黑玻精品展示櫃，配備雙三星大電視（客廳 55 吋＋主臥 50 吋）、三星 4 門大冰箱、Electrolux 洗衣機＋獨立烘乾機、嵌入式烤箱與雙衛浴智能免治馬桶，主臥更擁有獨立玻璃步入式衣帽間。月租 4,400 萬已含管理費並可開立公司報帳紅發票（VAT），社區提供五星級飯店標準無邊際泳池、景觀健身房、網球場與商務會議室，並支援 720° 線上實景看房，外派高管拎包即可入住！',
        cn: '江山实看点评：安富草田地铁站旁指标垂直绿建筑豪宅 LUMIÈRE Riverside（East 东塔）稀释高定轻奢 2 房 2 卫！阳台面城市景观与地标 Landmark 81 大楼风景绝美；室内铺设质感人字拼木地板与黑玻精品展示柜，配备双三星大电视（客厅 55 寸＋主卧 50 寸）、三星 4 门大冰箱、Electrolux 洗衣机＋独立烘干机、嵌入式烤箱与双卫浴智能免治马桶，主卧更拥有独立玻璃步入式衣帽间。月租 4,400 万已含管理费并可开立公司报账红发票（VAT），社区提供五星级酒店标准无边际泳池、景观健身房、网球场与商务会议室，并支持 720° 在线实景看房，外派高管拎包即可入住！',
        en: 'Advisor Note: Rare designer-appointed 2BR/2BA in LUMIÈRE Riverside East Tower right beside An Phu Metro Station! Enjoy a stunning city skyline and Landmark 81 view from the balcony, herringbone wood floors, custom smoked-glass display cabinets & walk-in closet, dual Samsung TVs (55" + 50"), Samsung 4-door fridge, separate Electrolux washer & dryer, built-in oven, and smart bidet toilets in both baths. Monthly rent of 44M VND includes management fee with corporate red VAT invoice available, backed by 5-star hotel-standard resort facilities and an interactive 720° VR tour!',
        vi: 'Đánh giá từ Giang Sơn: Căn hộ 2PN 2WC nội thất thiết kế sang trọng tại tháp East dự án LUMIÈRE Riverside ngay cạnh ga Metro An Phú! Ban công sở hữu tầm nhìn thành phố và tòa tháp Landmark 81 tuyệt đẹp; bên trong lát sàn gỗ xương cá ấm cúng, tủ trưng bày kính đen & phòng thay đồ Walk-in Closet riêng ở phòng Master, trang bị sẵn 2 TV Samsung (55" & 50"), tủ lạnh Samsung 4 cánh, máy giặt & máy sấy Electrolux riêng biệt, lò nướng âm tủ cùng bồn cầu thông minh cho cả 2 phòng tắm. Giá thuê 44 triệu/tháng đã bao gồm phí quản lý, xuất được hóa đơn đỏ (VAT) công ty và hưởng trọn tiện ích chuẩn khách sạn 5 sao!'
      },
      photos: [
        { src: './assets/rentals/LumiereRiverside-02/01-living-1.jpg', cat: 'living', cap: { tw: '客廳實景一：格柵電視主牆、溫潤人字拼木地板與落地景觀陽台', cn: '客厅实景一：格栅电视主墙、温润人字拼木地板与落地景观阳台', en: 'Living Room 1: Fluted Feature Wall, Herringbone Wood Floor & Scenic Balcony', vi: 'Phòng khách 1: Vách TV lam gỗ, sàn gỗ xương cá & ban công cửa kính lớn' } },
        { src: './assets/rentals/LumiereRiverside-02/02-living-2.jpg', cat: 'living', cap: { tw: '客廳實景二：配備 Samsung 三星 55 吋電視與黑玻精品展示櫃', cn: '客厅实景二：配备 Samsung 三星 55 寸电视与黑玻精品展示柜', en: 'Living Room 2: Equipped with Samsung 55" TV & Smoked-Glass Display Cabinet', vi: 'Phòng khách 2: Trang bị TV Samsung 55 inch & hệ tủ kính trưng bày sang trọng' } },
        { src: './assets/rentals/LumiereRiverside-02/03-living-3.jpg', cat: 'living', cap: { tw: '客廳望向餐廳與入戶玄關寬敞通透動線', cn: '客厅望向餐厅与入户玄关宽敞通透动线', en: 'Open-Plan View from Living Lounge Toward Dining Area & Entry Foyer', vi: 'Góc nhìn thoáng rộng từ sofa phòng khách về bàn ăn và sảnh vào' } },
        { src: './assets/rentals/LumiereRiverside-02/04-living-dining.jpg', cat: 'living', cap: { tw: '客餐廳一體開闊格局（人字拼木地板與石紋地磚分區設計）', cn: '客餐厅一体开阔户型（人字拼木地板与石纹地砖分区设计）', en: 'Spacious Living & Dining Layout with Herringbone Wood & Stone Tile Transition', vi: 'Không gian phòng khách nối liền bàn ăn rộng rãi, sang trọng' } },
        { src: './assets/rentals/LumiereRiverside-02/05-dining-kitchen.jpg', cat: 'living', cap: { tw: '黑石紋四人餐桌椅組、灰鏡造型牆與開放式廚房', cn: '黑石纹四人餐桌椅组、灰镜造型墙与开放式厨房', en: 'Black Marble 4-Seater Dining Table, Tinted Mirror Wall & Open Kitchen', vi: 'Bộ bàn ăn mặt đá đen 4 ghế, tường kính trang trí và khu bếp mở' } },
        { src: './assets/rentals/LumiereRiverside-02/06-dining-foyer-1.jpg', cat: 'living', cap: { tw: '餐廳線型吊燈與智慧電子鎖大門玄關', cn: '餐厅线型吊灯与智慧电子锁大门玄关', en: 'Dining Linear Pendant Light & Smart-Lock Main Entrance', vi: 'Khu vực bàn ăn cùng cửa chính trang bị khóa điện tử thông minh' } },
        { src: './assets/rentals/LumiereRiverside-02/07-dining-foyer-2.jpg', cat: 'living', cap: { tw: '餐廳與客製化收納櫃體細節實拍', cn: '餐厅与定制化收纳柜体细节实拍', en: 'Custom Built-in Cabinetry & Dining Space Detail', vi: 'Chi tiết hệ tủ âm tường thiết kế đồng bộ quanh khu bàn ăn' } },
        { src: './assets/rentals/LumiereRiverside-02/08-foyer-fridge.jpg', cat: 'living', cap: { tw: '入戶玄關鞋櫃、Samsung 三星 4 門大冰箱與通往洗烘工作陽台動線', cn: '入户玄关鞋柜、Samsung 三星 4 门大冰箱与通往洗烘生活阳台动线', en: 'Entry Shoe Cabinet, Samsung 4-Door Fridge & Corridor to Laundry Loggia', vi: 'Tủ giày cửa vào, tủ lạnh Samsung 4 cánh lớn & lối ra sân phơi máy giặt sấy' } },
        { src: './assets/rentals/LumiereRiverside-02/09-kitchen.jpg', cat: 'living', cap: { tw: '一字型石紋檯面廚房（附電磁爐、抽油煙機、雙水槽與嵌入式烤箱）', cn: '一字型石纹台面厨房（附电磁炉、抽油烟机、双水槽与嵌入式烤箱）', en: 'Stone-Countertop Kitchen with Induction Hob, Range Hood, Double Sink & Built-in Oven', vi: 'Bếp mặt đá cao cấp kèm bếp từ, máy hút mùi, chậu rửa đôi & lò nướng âm tủ' } },
        { src: './assets/rentals/LumiereRiverside-02/10-master-1.jpg', cat: 'master', cap: { tw: '主臥室實景一：大面景觀採光窗、雙人床組與梳妝書桌', cn: '主卧室实景一：大面景观采光窗、双人床组与梳妆书桌', en: 'Master Bedroom 1: Large City-View Window, Double Bed & Vanity/Study Desk', vi: 'Phòng ngủ Master 1: Cửa sổ lớn đón sáng, giường đôi êm ái & bàn trang điểm' } },
        { src: './assets/rentals/LumiereRiverside-02/11-master-tv.jpg', cat: 'master', cap: { tw: '主臥室實景二：整牆系統收納櫃與 Samsung 三星 50 吋壁掛電視', cn: '主卧室实景二：整墙系统收纳柜与 Samsung 三星 50 寸壁挂电视', en: 'Master Bedroom 2: Full-Wall Storage & Wall-Mounted Samsung 50" TV', vi: 'Phòng ngủ Master 2: Hệ tủ kệ đầu giường và TV Samsung 50 inch treo tường' } },
        { src: './assets/rentals/LumiereRiverside-02/12-master-closet-1.jpg', cat: 'master', cap: { tw: '主臥獨立黑玻步入式衣帽間（Walk-in Closet）望向臥室區', cn: '主卧独立黑玻步入式衣帽间（Walk-in Closet）望向卧室区', en: 'Master Suite Smoked-Glass Walk-in Closet Looking Toward Sleeping Area', vi: 'Khu vực tủ quần áo kính Walk-in Closet sang trọng trong phòng Master' } },
        { src: './assets/rentals/LumiereRiverside-02/13-master-closet-2.jpg', cat: 'master', cap: { tw: '主臥雙排玻璃步入式衣帽間連接主臥獨立衛浴', cn: '主卧双排玻璃步入式衣帽间连接主卧独立卫浴', en: 'Dual-Side Glass Walk-in Closet Leading to Master En-suite Bathroom', vi: 'Hệ tủ áo kính hai bên dẫn vào phòng tắm riêng Master' } },
        { src: './assets/rentals/LumiereRiverside-02/14-master-bath.jpg', cat: 'bath', cap: { tw: '主臥獨立衛浴（深色石紋磚、乾濕分離淋浴間與智能免治馬桶）', cn: '主卧独立卫浴（深色石纹砖、干湿分离淋浴间与智能免治马桶）', en: 'Master En-suite Bathroom with Dark Stone Tiles, Glass Shower & Smart Bidet Toilet', vi: 'Phòng tắm riêng Master ốp đá tối màu, vách kính tắm đứng & bồn cầu thông minh' } },
        { src: './assets/rentals/LumiereRiverside-02/15-bedroom2-1.jpg', cat: 'bed', cap: { tw: '次臥室實景一：雙人床組、床邊梳妝書桌與大面採光落地窗', cn: '次卧室实景一：双人床组、床边梳妆书桌与大面采光落地窗', en: 'Bedroom 2 View 1: Double Bed, Bedside Desk & Floor-to-Ceiling Window', vi: 'Phòng ngủ 2 góc 1: Giường đôi, bàn làm việc/trang điểm & cửa kính lớn thoáng sáng' } },
        { src: './assets/rentals/LumiereRiverside-02/16-bedroom2-2.jpg', cat: 'bed', cap: { tw: '次臥室實景二：溫暖燈帶床頭背牆與高空城市景觀窗', cn: '次卧室实景二：温暖灯带床头背墙与高空城市景观窗', en: 'Bedroom 2 View 2: Warm Backlit Headboard & Open City View Window', vi: 'Phòng ngủ 2 góc 2: Vách đầu giường đèn hắt ấm cúng & tầm nhìn thành phố' } },
        { src: './assets/rentals/LumiereRiverside-02/17-common-bath.jpg', cat: 'bath', cap: { tw: '客用衛浴（乾濕分離玻璃淋浴間、鏡櫃收納與智能免治馬桶）', cn: '客用卫浴（干湿分离玻璃淋浴间、镜柜收纳与智能免治马桶）', en: 'Second Bathroom with Glass Shower Enclosure, Mirror Cabinet & Smart Bidet Toilet', vi: 'Phòng tắm thứ 2 trang bị vách kính tắm đứng, tủ gương & nắp bồn cầu thông minh' } },
        { src: './assets/rentals/LumiereRiverside-02/18-floorplan.jpg', cat: 'plan', cap: { tw: 'East 東塔 2 房 2 衛平面配置圖（權狀 75.40 ㎡ ／ 室內淨面積 69.60 ㎡）', cn: 'East 东塔 2 房 2 卫平面户型图（权状 75.40 ㎡ ／ 室内净面积 69.60 ㎡）', en: 'East Tower 2BR / 2BA Floor Plan (75.40 m² GSA / 69.60 m² NSA)', vi: 'Mặt bằng căn 2PN 2WC Tháp East (75,40 m² tim tường / 69,60 m² thông thủy)' } },
        { src: './assets/rentals/LumiereRiverside-02/19-exterior-night.jpg', cat: 'facility', cap: { tw: 'LUMIÈRE Riverside 璀璨雙塔建築外觀與捷運 1 號線夜景', cn: 'LUMIÈRE Riverside 璀璨双塔建筑外观与地铁 1 号线夜景', en: 'LUMIÈRE Riverside Illuminated Twin Towers & Metro Line 1 Night View', vi: 'Phối cảnh đêm lung linh của tháp đôi LUMIÈRE Riverside ngay tuyến Metro số 1' } },
        { src: './assets/rentals/LumiereRiverside-02/20-exterior-day.jpg', cat: 'facility', cap: { tw: 'LUMIÈRE Riverside 垂直森林建築全景（遠眺地標 Landmark 81 與西貢河灣）', cn: 'LUMIÈRE Riverside 垂直森林建筑全景（远眺地标 Landmark 81 与西贡河湾）', en: 'LUMIÈRE Riverside Leafscape Architecture Overlooking Landmark 81 & Saigon River', vi: 'Toàn cảnh kiến trúc vườn treo LUMIÈRE Riverside hướng Landmark 81 & sông Sài Gòn' } },
        { src: './assets/rentals/LumiereRiverside-02/21-exterior-podium.jpg', cat: 'facility', cap: { tw: '社區精品商業裙樓與五星級迎賓車道廣場', cn: '社区精品商业裙楼与五星级迎宾车道广场', en: 'Luxury Commercial Podium & 5-Star Drop-Off Entrance Plaza', vi: 'Khối đế thương mại cao cấp và quảng trường đón khách chuẩn 5 sao' } },
        { src: './assets/rentals/LumiereRiverside-02/22-pool-1.jpg', cat: 'facility', cap: { tw: '社區五星級度假風無邊際景觀泳池實拍一', cn: '社区五星级度假风无边际景观泳池实拍一', en: '5-Star Resort-Style Infinity Swimming Pool View 1', vi: 'Hồ bơi tràn bờ phong cách resort 5 sao nội khu (góc 1)' } },
        { src: './assets/rentals/LumiereRiverside-02/23-pool-2.jpg', cat: 'facility', cap: { tw: '社區五星級無邊際泳池與池畔發呆亭實拍二', cn: '社区五星级无边际泳池与池畔休闲亭实拍二', en: 'Infinity Pool Deck & Poolside Cabana Loungers View 2', vi: 'Hồ bơi tràn bờ và chòi nghỉ thư giãn dưới tán cây xanh (góc 2)' } },
        { src: './assets/rentals/LumiereRiverside-02/24-gym-1.jpg', cat: 'facility', cap: { tw: '五星級全景落地窗健身房（配備頂級 Matrix 專業重訓與有氧器材）', cn: '五星级全景落地窗健身房（配备顶级 Matrix 专业重训与有氧器材）', en: 'Panoramic Fitness Center Equipped with Matrix Cardio & Strength Machines', vi: 'Phòng Gym kính tràn tầm nhìn hồ bơi với dàn máy Matrix cao cấp (góc 1)' } },
        { src: './assets/rentals/LumiereRiverside-02/25-gym-2.jpg', cat: 'facility', cap: { tw: '俯瞰泳池綠意之寬敞住戶專屬健身中心', cn: '俯瞰泳池绿意之宽敞住户专属健身中心', en: 'Residents-Only Gym Overlooking Lush Poolside Gardens', vi: 'Không gian tập luyện rộng thoáng nhìn thẳng ra hồ bơi xanh mát (góc 2)' } },
        { src: './assets/rentals/LumiereRiverside-02/26-tennis.jpg', cat: 'facility', cap: { tw: '社區戶外標準網球場（住戶可免費預約使用）', cn: '社区户外标准网球场（住户可免费预约使用）', en: 'Outdoor Standard Tennis Court for Residents', vi: 'Sân tennis ngoài trời dành riêng cho cư dân đặt lịch sử dụng' } },
        { src: './assets/rentals/LumiereRiverside-02/27-lobby.jpg', cat: 'facility', cap: { tw: '五星級飯店規格挑高大理石住戶交誼迎賓大廳', cn: '五星级酒店规格挑高大理石住户交谊迎宾大厅', en: '5-Star Hotel-Grade Marble Reception & Residents Lounge Lobby', vi: 'Sảnh đón khách ốp đá cẩm thạch sang trọng chuẩn khách sạn 5 sao' } },
        { src: './assets/rentals/LumiereRiverside-02/28-concierge.jpg', cat: 'facility', cap: { tw: '專業禮賓接待櫃檯與全天候五星級物業安管服務', cn: '专业礼宾接待柜台与全天候五星级物业安管服务', en: '24/7 Five-Star Concierge Desk & Property Security Service', vi: 'Quầy lễ tân Concierge chuyên nghiệp phục vụ cư dân 24/7' } },
        { src: './assets/rentals/LumiereRiverside-02/29-elevator-hall.jpg', cat: 'facility', cap: { tw: '挑高石材金屬飾面住戶專屬電梯梯廳', cn: '挑高石材金属饰面住户专属电梯梯厅', en: 'High-Ceiling Stone & Bronze Residential Elevator Hall', vi: 'Sảnh thang máy cư dân trần cao ốp đá tinh tế' } },
        { src: './assets/rentals/LumiereRiverside-02/30-coworking-1.jpg', cat: 'facility', cap: { tw: '住戶專屬商務閱覽室與共享辦公空間（Co-working Lounge）一', cn: '住户专属商务阅览室与共享办公空间（Co-working Lounge）一', en: 'Residents Business Lounge & Co-Working Space View 1', vi: 'Phòng làm việc chung Business & Co-working Lounge yên tĩnh (góc 1)' } },
        { src: './assets/rentals/LumiereRiverside-02/31-coworking-2.jpg', cat: 'facility', cap: { tw: '半包廂式共享辦公卡座與遠距工作空間二', cn: '半包厢式共享办公卡座与远程工作空间二', en: 'Semi-Private Co-Working Booths & Study Lounge View 2', vi: 'Khu ghế sofa làm việc riêng tư cho chuyên gia & cư dân (góc 2)' } },
        { src: './assets/rentals/LumiereRiverside-02/32-meeting-1.jpg', cat: 'facility', cap: { tw: '社區 VIP 住戶專屬商務會議室一（可預約開會接待）', cn: '社区 VIP 住户专属商务会议室一（可预约开会接待）', en: 'Private VIP Meeting Room 1 (Reservable for Residents)', vi: 'Phòng họp VIP riêng tư trang bị màn hình trình chiếu cho cư dân (góc 1)' } },
        { src: './assets/rentals/LumiereRiverside-02/33-meeting-2.jpg', cat: 'facility', cap: { tw: '社區 VIP 多人大型會議廳二（附投影電視與景觀落地窗）', cn: '社区 VIP 多人大型会议厅二（附投影电视与景观落地窗）', en: 'Large Boardroom-Style VIP Meeting Room 2 with Presentation Display', vi: 'Phòng họp lớn chuẩn doanh nghiệp dành cho cư dân LUMIÈRE Riverside (góc 2)' } }
      ]
    },
    {
      id: 'GS-ECO01',
      projectId: 'eco-green-saigon',
      status: 'available',
      floorTier: 'high',
      moveIn: {
        tw: '隨時可入住',
        cn: '随时可入住',
        en: 'Ready to Move In Now',
        vi: 'Dọn vào ở ngay'
      },
      title: {
        tw: 'Eco Green Sài Gòn 高樓層（HR2 棟）・景觀採光 2 房 2 衛精裝美宅（全室木地板＋雙陽台）',
        cn: 'Eco Green Sài Gòn 高楼层（HR2 栋）・景观采光 2 房 2 卫精装美宅（全室木地板＋双阳台）',
        en: 'Eco Green Saigon High-Floor (HR2 Tower) · Bright City-View 2BR/2BA Semi-Furnished Residence',
        vi: 'Eco Green Sài Gòn Tầng Cao (Tòa HR2) · Căn 2PN 2WC Sáng Thoáng View Thành Phố Đẹp'
      },
      roomType: {
        tw: '2 房 2 衛（HR2 棟・雙陽台＋獨立廚房＋次臥 L 型轉角落地景觀窗）',
        cn: '2 房 2 卫（HR2 栋・双阳台＋独立厨房＋次卧 L 型转角落地景观窗）',
        en: '2BR / 2BA (HR2 Tower · Dual Balconies + Separate Kitchen + Corner Window in BR2)',
        vi: '2PN 2WC (Tòa HR2 · 2 Ban công/Logia + Bếp riêng + Cửa kính góc chữ L phòng ngủ 2)'
      },
      areaSqm: {
        tw: '權狀 65.11 ㎡ ／ 室內淨面積 60.25 ㎡',
        cn: '权状 65.11 ㎡ ／ 室内净面积 60.25 ㎡',
        en: '65.11 m² GSA / 60.25 m² NSA',
        vi: '65,11 m² tim tường / 60,25 m² thông thủy'
      },
      furniture: {
        tw: '基本精裝（附全屋冷氣、系統廚櫃、主臥到頂大衣櫃；不含活動家具）',
        cn: '基本精装（附全屋冷气、系统厨柜、主卧到顶大衣柜；不含活动家具）',
        en: 'Semi-Furnished (Full A/C, Fitted Kitchen & Master Built-in Wardrobe; excl. loose furniture)',
        vi: 'Nội thất cơ bản (Full máy lạnh, tủ bếp, bếp từ, tủ áo lớn phòng Master; chưa gồm nội thất rời)'
      },
      rentWan: 1400, // 14,000,000 VND / 月 = 1,400 萬越盾 / 月
      rentText: {
        tw: '1,400 萬越盾 / 月',
        cn: '1,400 万越盾 / 月',
        en: '14M VND / month',
        vi: '14 Triệu VNĐ / tháng'
      },
      mgmtFeeIncluded: {
        tw: '不含管理費（水電網另計）',
        cn: '不含管理费（水电网另计）',
        en: 'Excl. management fee & utilities',
        vi: 'Chưa bao gồm phí quản lý & điện nước'
      },
      mgmtFeeDetail: {
        tw: '不含管理費（管理費約 1.5 – 1.65 萬越盾 / ㎡ / 月，依管委會每月帳單；水、電、網路按國營／電信帳單實付）',
        cn: '不含管理费（管理费约 1.5 – 1.65 万越盾 / ㎡ / 月，依管委会每月账单；水、电、网络按国营／电信账单实付）',
        en: 'Excl. management fee (~15,000 – 16,500 VND / m² / mo per Management bill; water, electricity & internet billed per official utility receipts)',
        vi: 'Chưa bao gồm phí quản lý (~15.000 – 16.500 VNĐ / m² / tháng theo BQL; nước, điện, internet thanh toán theo hóa đơn nhà nước/nhà mạng thực tế)'
      },
      depositAndTerm: {
        tw: '押金 2 個月（押二付一）・最短租期 1 年',
        cn: '押金 2 个月（押二付一）・最短租期 1 年',
        en: '2 Months Security Deposit (Pay 1, Deposit 2) · Min. 1-Year Lease',
        vi: 'Đặt cọc 2 tháng (Cọc 2 thanh toán 1) · Hợp đồng tối thiểu 1 năm'
      },
      petPolicy: {
        tw: '禁止飼養寵物',
        cn: '禁止饲养宠物',
        en: 'No Pets Allowed',
        vi: 'Không nuôi thú cưng'
      },
      parking: {
        tw: '車位另租（依社區管委會收費規定）',
        cn: '车位另租（依社区管委会收费规定）',
        en: 'Parking rented separately (per building management fee schedule)',
        vi: 'Thuê chỗ đỗ xe riêng (theo biểu phí Ban quản lý)'
      },
      tempResidence: {
        tw: '可協助外國住戶辦理合法暫住證登記（Tạm trú）',
        cn: '可协助外国住户办理合法暂住证登记（Tạm trú）',
        en: 'Temporary Residence Registration (Tạm trú) support for expats',
        vi: 'Hỗ trợ đăng ký Tạm trú hợp pháp cho người nước ngoài'
      },
      vatInvoice: {
        tw: '可協助開立公司報帳紅發票（VAT，相關條件另談）',
        cn: '可协助开立公司报账红发票（VAT，相关条件另谈）',
        en: 'Corporate Red VAT Invoice available (terms negotiable)',
        vi: 'Hỗ trợ xuất hóa đơn đỏ VAT công ty (thỏa thuận)'
      },
      highlights: {
        tw: ['HR2 棟高樓層城景', '全室溫潤木地板', '次臥 L 型大景觀窗', '超值 1,400 萬'],
        cn: ['HR2 栋高楼层城景', '全室温润木地板', '次卧 L 型大景观窗', '超值 1,400 万'],
        en: ['HR2 High-Floor View', 'Full Wood Flooring', 'Corner Window BR2', '14M Great Value'],
        vi: ['Tòa HR2 tầng cao', 'Full sàn gỗ ấm áp', 'Cửa kính góc thoáng sáng', 'Giá tốt 14 triệu']
      },
      appliances: {
        tw: '全屋空調（客餐廳隱藏式吊隱冷氣＋臥室壁掛變頻冷氣）、全室溫潤木地板、雙排上下系統廚櫃、電磁爐、抽油煙機、熱水器、主臥整面白色到頂滑門大衣櫃、雙衛浴乾濕分離玻璃淋浴間、大門智能電子鎖與影像對講機（本戶為基本精裝屋，不含沙發、床組、冰箱、洗衣機、窗簾等活動家具家電）',
        cn: '全屋空调（客餐厅隐藏式吊隐冷气＋卧室壁挂变频冷气）、全室温润木地板、双排上下系统厨柜、电磁炉、抽油烟机、热水器、主卧整面白色到顶滑门大衣柜、双卫浴干湿分离玻璃淋浴间、大门智能电子锁与可视对讲机（本户为基本精装屋，不含沙发、床组、冰箱、洗衣机、窗帘等活动家具家电）',
        en: 'Full air-conditioning (concealed ducted A/C in living/dining + wall-mounted A/C in bedrooms), full wood flooring, dual-row fitted kitchen cabinets, induction hob, range hood, water heater, full-height sliding-door wardrobe in master bedroom, glass shower enclosures in both baths, smart digital door lock & video intercom (semi-furnished unit without loose furniture, fridge, washer or curtains)',
        vi: 'Máy lạnh toàn căn (máy lạnh âm trần phòng khách + máy lạnh treo tường phòng ngủ), sàn gỗ toàn bộ phòng khách & phòng ngủ, hệ tủ bếp trên dưới hai bên, bếp từ, máy hút mùi, máy nước nóng, tủ quần áo kịch trần cửa lùa phòng Master, vách kính tắm đứng 2 WC, khóa vân tay điện tử & chuông hình (nhà nội thất cơ bản, chưa gồm sofa, giường, tủ lạnh, máy giặt, rèm)'
      },
      advisorNote: {
        tw: '江山實看點評：第七郡門戶指標大城 Eco Green Sài Gòn（HR2 棟）高樓層採光 2 房 2 衛！約 10 分鐘直達第一郡與富美興核心，社區坐擁 3.5 公頃中央生態公園、日夜度假泳池與完善商業機能。本戶位於高樓層，客廳大面落地陽台與次臥 L 型轉角景觀窗帶來極佳採光與開闊城市視野；全室鋪設溫潤木地板，配備客廳吊隱式冷氣、全屋空調、獨立廚房（含電磁爐／抽油煙機）、熱水器與主臥到頂大衣櫃，屋況乾淨明亮，月租僅 1,400 萬越盾，非常適合自備家具或喜歡自由佈置居家風格的家庭與外派長租客！',
        cn: '江山实看点评：第七郡门户指标大城 Eco Green Sài Gòn（HR2 栋）高楼层采光 2 房 2 卫！约 10 分钟直达第一郡与富美兴核心，社区坐拥 3.5 公顷中央生态公园、日夜度假泳池与完善商业机能。本户位于高楼层，客厅大面落地阳台与次卧 L 型转角景观窗带来极佳采光与开阔城市视野；全室铺设温润木地板，配备客厅吊隐式冷气、全屋空调、独立厨房（含电磁炉／抽油烟机）、热水器与主卧到顶大衣柜，屋况干净明亮，月租仅 1,400 万越盾，非常适合自备家具或喜欢自由布置居家风格的家庭与外派长租客！',
        en: 'Advisor Note: Bright high-floor 2BR/2BA in Eco Green Saigon (HR2 Tower), ideally positioned at District 7’s gateway just ~10 minutes from District 1 and Phu My Hung! Surrounded by a lush 3.5-hectare central park and resort pools, this clean semi-furnished unit features full wood flooring throughout, floor-to-ceiling balcony doors, a corner panoramic window in Bedroom 2, concealed ducted A/C in the living room, fitted kitchen with induction hob & hood, water heater, and a full-height master wardrobe — superb value at 14M VND/month for tenants bringing their own furniture!',
        vi: 'Đánh giá từ Giang Sơn: Căn hộ 2PN 2WC tầng cao thoáng sáng tại tòa HR2 khu đô thị xanh Eco Green Sài Gòn — vị trí cửa ngõ Quận 7 chỉ khoảng 10 phút kết nối Quận 1 và Phú Mỹ Hưng! Căn hộ sở hữu ban công kính tràn đón nắng gió, phòng ngủ phụ có cửa kính góc chữ L view thành phố rộng mở; toàn bộ sàn lát gỗ ấm cúng, trang bị sẵn máy lạnh âm trần phòng khách, máy lạnh các phòng, bếp riêng (bếp từ, hút mùi), máy nước nóng và hệ tủ áo lớn phòng Master. Nhà sạch đẹp, giá chỉ 14 triệu/tháng cực kỳ hợp lý cho gia đình có sẵn nội thất rời!'
      },
      photos: [
        { src: './assets/rentals/EcoGreenSaigon-01/01-living-1.jpg', cat: 'living', cap: { tw: '高樓層客餐廳實拍一：整面落地玻璃景觀陽台、吊隱式冷氣與全室溫潤木地板', cn: '高楼层客餐厅实拍一：整面落地玻璃景观阳台、吊隐式冷气与全室温润木地板', en: 'High-Floor Living & Dining 1: Floor-to-Ceiling Balcony, Concealed Ducted A/C & Wood Floor', vi: 'Phòng khách tầng cao 1: Cửa kính lớn ra ban công view thoáng, máy lạnh âm trần & sàn gỗ' } },
        { src: './assets/rentals/EcoGreenSaigon-01/02-living-2.jpg', cat: 'living', cap: { tw: '客餐廳實拍二：寬敞方正格局連接獨立廚房區與乾濕分離客用衛浴', cn: '客餐厅实拍二：宽敞方正户型连接独立厨房区与干湿分离客用卫浴', en: 'Living & Dining 2: Spacious Layout Connecting to Separate Kitchen & Guest Bathroom', vi: 'Phòng khách 2: Không gian vuông vức nối liền khu bếp riêng và phòng tắm chung vách kính' } },
        { src: './assets/rentals/EcoGreenSaigon-01/03-living-3.jpg', cat: 'living', cap: { tw: '客餐廳實拍三：望向入戶玄關與智能電子鎖大門，陽光灑落採光極佳', cn: '客餐厅实拍三：望向入户玄关与智能电子锁大门，阳光洒落采光极佳', en: 'Living & Dining 3: Sunlit Space Looking Toward Entry Foyer & Smart Digital Door Lock', vi: 'Phòng khách 3: Ánh nắng tự nhiên ngập tràn, hướng về cửa chính gắn khóa điện tử thông minh' } },
        { src: './assets/rentals/EcoGreenSaigon-01/04-kitchen.jpg', cat: 'living', cap: { tw: '獨立雙排系統廚房（附雙槽流理台、電磁爐、抽油煙機）外接通風工作陽台', cn: '独立双排系统厨房（附双槽流理台、电磁炉、抽油烟机）外接通风生活阳台', en: 'Separate Dual-Row Kitchen (Double Sink, Induction Hob & Range Hood) with Laundry Loggia', vi: 'Khu bếp riêng hai dãy tủ (bồn rửa đôi, bếp từ, máy hút mùi) thông ra sân phơi thoáng gió' } },
        { src: './assets/rentals/EcoGreenSaigon-01/05-master-1.jpg', cat: 'master', cap: { tw: '主臥室實拍一：高樓層大面落地城市景觀窗、壁掛冷氣與整面到頂滑門大衣櫃', cn: '主卧室实拍一：高楼层大面落地城市景观窗、壁挂冷气与整面到顶滑门大衣柜', en: 'Master Bedroom 1: High-Floor City-View Window, Wall A/C & Full-Height Sliding Wardrobe', vi: 'Phòng ngủ Master 1: Cửa kính lớn view thành phố tầng cao, máy lạnh & tủ áo kịch trần' } },
        { src: './assets/rentals/EcoGreenSaigon-01/06-master-2.jpg', cat: 'master', cap: { tw: '主臥室實拍二：溫潤木地板空間、系統衣櫃與主臥獨立乾濕分離衛浴入口', cn: '主卧室实拍二：温润木地板空间、系统衣柜与主卧独立干湿分离卫浴入口', en: 'Master Bedroom 2: Warm Wood Flooring, Built-in Wardrobe & En-suite Bathroom Entrance', vi: 'Phòng ngủ Master 2: Không gian rộng thoáng lát sàn gỗ kèm phòng tắm riêng bên trong' } },
        { src: './assets/rentals/EcoGreenSaigon-01/07-bedroom2.jpg', cat: 'bed', cap: { tw: '次臥室實拍：L 型轉角大面落地玻璃景觀窗，採光與高空視野極為通透', cn: '次卧室实拍：L 型转角大面落地玻璃景观窗，采光与高空视野极为通透', en: 'Bedroom 2: L-Shape Corner Floor-to-Ceiling Window with Bright Open City View', vi: 'Phòng ngủ 2: Cửa kính góc chữ L tràn viền đón trọn ánh sáng tự nhiên và tầm nhìn thoáng' } },
        { src: './assets/rentals/EcoGreenSaigon-01/08-floorplan.jpg', cat: 'plan', cap: { tw: 'HR2 棟 A4 戶型 2 房 2 衛平面配置圖（權狀 65.11 ㎡ ／ 室內淨面積 60.25 ㎡）', cn: 'HR2 栋 A4 户型 2 房 2 卫平面配置图（权状 65.11 ㎡ ／ 室内净面积 60.25 ㎡）', en: 'HR2 Tower Unit A4 2BR / 2BA Floor Plan (65.11 m² GSA / 60.25 m² NSA)', vi: 'Mặt bằng căn A4 Tòa HR2 2PN 2WC (65,11 m² tim tường / 60,25 m² thông thủy)' } },
        { src: './assets/rentals/EcoGreenSaigon-01/09-park-view.jpg', cat: 'facility', cap: { tw: '社區 3.5 公頃中央生態公園水景廣場（高樓層遠眺第一郡與 Landmark 81 天際線）', cn: '社区 3.5 公顷中央生态公园水景广场（高楼层远眺第一郡与 Landmark 81 天际线）', en: '3.5-Hectare Central Eco Park Plaza Overlooking District 1 & Landmark 81 Skyline', vi: 'Công viên nội khu Eco Green rộng 3,5ha với tầm nhìn hướng Quận 1 & Landmark 81' } },
        { src: './assets/rentals/EcoGreenSaigon-01/10-pool-day.jpg', cat: 'facility', cap: { tw: '社區戶外度假風陽光泳池與池畔躺椅實景', cn: '社区户外度假风阳光泳池与池畔躺椅实景', en: 'Outdoor Resort-Style Swimming Pool & Sun Lounger Deck', vi: 'Hồ bơi tràn ngoài trời xanh mát và ghế tắm nắng dành riêng cho cư dân' } },
        { src: './assets/rentals/EcoGreenSaigon-01/11-pool-night.jpg', cat: 'facility', cap: { tw: '社區夜間燈光景觀泳池與熱帶棕櫚中庭夜景', cn: '社区夜间灯光景观泳池与热带棕榈中庭夜景', en: 'Illuminated Resort Swimming Pool & Palm Courtyard at Night', vi: 'Khung cảnh lung linh về đêm tại hồ bơi nội khu Eco Green Sài Gòn' } }
      ]
    }
  ],

  getByProject: function (projectId) {
    return (this.items || []).filter((x) => x.projectId === projectId);
  },
  getActiveByProject: function (projectId) {
    return (this.items || []).filter((x) => x.projectId === projectId && x.status !== 'rented');
  },
  getTotalActiveCount: function () {
    return (this.items || []).filter((x) => x.status !== 'rented').length;
  },
  isReadyProject: function (projectId) {
    return (this.readyProjectIds || []).includes(projectId) || this.getActiveByProject(projectId).length > 0;
  },
  getActiveProjectIds: function () {
    return Array.from(new Set((this.items || []).filter((x) => x.status !== 'rented').map((x) => x.projectId)));
  }
};
