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
  readyProjectIds: ['hcmc', 'grand-marina-saigon', 'vcp-the-central', 'vcp-the-park', 'vcp-the-landmark', 'vcp-landmark-81', 'vgp-the-rainbow', 'vgp-the-origami', 'vgp-beverly-solari', 'vgp-the-beverly', 'vgp-glory-heights', 'vgp-masteri-centre-point', 'vgp-lumiere-boulevard', 'vgp-the-opus-one', 'empire-linden', 'empire-cove', 'lotte-eco-smart-city', 'metropole-crest', 'metropole-opera', 'metropole-opusk', 'thu-thiem-zeit-river', 'new-city-thu-thiem', 'the-sun-avenue', 'estella-heights', 'the-estella', 'feliz-en-vista', 'vista-verde', 'define', 'sunwah-pearl', 'vinhomes-golden-river', 'the-marq', 'thao-dien-pearl', 'masteri-thao-dien', 'masteri-an-phu', 'gateway-thao-dien', 'the-vista-an-phu', 'q7-saigon-riverside', 'an-gia-riverside', 'an-gia-sky89', 'an-gia-river-panorama', 'midtown-grande', 'midtown-symphony', 'midtown-signature', 'midtown-peak', 'riviera-point', 'the-infiniti', 'sunshine-sky-city', 'eco-green-saigon', 'diamond-island', 'imperia-sensa-park'],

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
    }
  },

  /** 上架中出租物件清單 */
  items: [
    {
      id: 'GS-DEF01',
      projectId: 'define',
      status: 'available', // 'available' | 'soon' | 'rented'
      floorTier: 'high',   // 'low' | 'mid' | 'high'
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
        tw: ['空中花園露台', '高樓層視野', '私人電梯入戶', '可開紅發票'],
        cn: ['空中花园露台', '高楼层视野', '私人电梯入户', '可开发票'],
        en: ['Private Sky Garden', 'High Floor', 'Private Lift Lobby', 'VAT Invoice'],
        vi: ['Vườn trên không', 'Tầng cao', 'Thang máy riêng', 'Xuất hóa đơn VAT']
      },
      appliances: {
        tw: '義大利 Poliform 訂製系統櫃、瑞士 V-ZUG 嵌壁廚電、中島吧台＋中式熱炒內廚、大尺寸液晶電視、全屋空調、主臥獨立景觀浴缸與雙面盆、各室完整床組書桌衣櫃',
        cn: '意大利 Poliform 定制系统柜、瑞士 V-ZUG 嵌壁厨电、中岛吧台＋中式热炒内厨、大尺寸液晶电视、全屋空调、主卧独立景观浴缸与双面盆、各室完整床组书桌衣柜',
        en: 'Poliform wardrobes, Swiss V-ZUG kitchen appliances, wet + dry island kitchen, large Smart TV, ducted A/C, freestanding master bathtub with double vanity, fully outfitted 3 bedrooms',
        vi: 'Hệ tủ Poliform (Ý), bếp từ/lò nướng V-ZUG (Thụy Sĩ), bếp đảo kết hợp bếp kín nấu ăn, Smart TV lớn, điều hòa âm trần, bồn tắm nằm đôi & nội thất 3 phòng ngủ đầy đủ'
      },
      advisorNote: {
        tw: '江山實看點評：全棟僅 88 戶的超隱私摩納哥豪宅！本戶為高樓層 3 房 4 衛 Jardin 格局，屋主全新精裝、實木地板配大理石客餐廳極具質感，專屬私人電梯直接入戶，另有獨立內外雙廚房與空中花園露台，非常適合跨國高管家庭或企業主直接拎包入住。',
        cn: '江山实看点评：全栋仅 88 户的超隐私摩纳哥豪宅！本户为高楼层 3 房 4 卫 Jardin 户型，屋主全新精装、实木地板配大理石客餐厅极具质感，专属私人电梯直接入户，另有独立内外双厨房与空中花园露台，非常适合跨国高管家庭或企业主直接拎包入住。',
        en: 'Advisor Note: Ultra-private 88-unit Monaco-inspired residence on a high floor. Brand-new custom interior with marble living/dining area, private elevator access into the foyer, dual wet/dry kitchens, and sky garden terrace — ideal for expat executives and families.',
        vi: 'Đánh giá từ Giang Sơn: Dự án siêu riêng tư chỉ 88 căn hộ phong cách Monaco. Căn hộ tầng cao layout Jardin 3PN 4WC bàn giao nội thất thiết kế mới tinh, thang máy riêng lên tận sảnh nhà, 2 bếp khô/ướt tiện nghi và sân vườn trên không.'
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
