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
        tw: '約 1.1 – 1.21 萬越盾 / ㎡ / 月（本社區現有上架物件已含管理費）',
        cn: '约 1.1 – 1.21 万越盾 / ㎡ / 月（本社区现有上架房源已含管理费）',
        en: 'Approx. 11,000 – 12,100 VND / m² / month (included in active listing GS-Q7R01)',
        vi: 'Khoảng 11.000 – 12.100 VNĐ / m² / tháng (căn GS-Q7R01 đã bao gồm phí QL)'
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
