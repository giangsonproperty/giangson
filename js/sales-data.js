/**
 * ============================================================================
 * 越南江山不動產 — 精選社區實屋出售（二手／轉售）資料庫 (js/sales-data.js)
 * ============================================================================
 * 【日後如何新增 / 下架 / 修改出售物件？（只需改這個檔案）】
 *  1. 複製下方 items 陣列裡的任一筆 { ... } 區塊貼在後面，換一個新編號（如 GS-GH02）。
 *  2. projectId 填寫建案代號（與 projects/xxx.html 檔名一致，如 'vgp-glory-heights'）。
 *  3. status：
 *     - 'available' = 🟢 空置／隨時可看屋過戶
 *     - 'tenanted'  = 🟡 帶租約出售（現成收租）
 *     - 'sold'      = ⚪ 已售出（設為 sold 後，地圖與建案頁會自動隱藏在售計數）
 *  4. priceVnd 填寫總價越盾數字（如 4000000000 代表 40 億越盾），系統會自動換算每 ㎡ 單價、新台幣與美金！
 *  5. 修改後執行打包腳本並推上 GitHub 即刻全站生效！
 * ============================================================================
 */

window.GS_SALES = {
  items: [
    {
      id: 'GS-GH01',
      projectId: 'vgp-glory-heights',
      status: 'available', // 'available' | 'tenanted' | 'sold'
      floorTier: 'mid',    // 'low' | 'mid' | 'high'
      tower: 'GH6',
      areaGsa: 59.2,
      areaNsa: 54.4,
      priceVnd: 4000000000, // 40 億越盾 (4.0B VND / 4,0 Tỷ VNĐ)
      estRentWan: 1200,     // 帶入 ROI 投報試算之參考月租（萬越盾）
      priceText: {
        tw: '40 億越盾',
        cn: '40 亿越盾',
        en: '4.0B VND',
        vi: '4,0 Tỷ VNĐ'
      },
      taxBadgeShort: {
        tw: '含稅費過戶費（不含最後 5% 粉紅書款）',
        cn: '含税费过户费（不含最后 5% 粉红书款）',
        en: 'Incl. Transfer Taxes & Fees (excl. 5% Pink Book)',
        vi: 'Bao thuế phí sang tên (chưa gồm 5% Sổ Hồng)'
      },
      availabilityText: {
        tw: '空置隨時可看屋過戶',
        cn: '空置随时可看房过户',
        en: 'Vacant · Ready to View & Transfer',
        vi: 'Nhà trống · Xem nhà & sang tên ngay'
      },
      title: {
        tw: 'Glory Heights（GH6 棟中樓層）・正對 Vincom 商場＆36 公頃大公園精裝 2 房 2 衛【外國人合法配額】',
        cn: 'Glory Heights（GH6 栋中楼层）・正对 Vincom 商场＆36 公顷大公园精装 2 房 2 卫【外国人合法配额】',
        en: 'Glory Heights (GH6 Mid-Floor) · Mall & 36-Ha Park View Furnished 2BR/2BA [Foreign Quota SPA]',
        vi: 'Glory Heights (Tòa GH6 Tầng Trung) · Căn 2PN 2WC Full Nội Thất View Vincom & Công Viên 36ha [Suất Ngoại]'
      },
      roomType: {
        tw: '2 房 2 衛（GH6 棟 CH03 戶・雙陽台＋中島吧台廚房）',
        cn: '2 房 2 卫（GH6 栋 CH03 户・双阳台＋中岛吧台厨房）',
        en: '2BR / 2BA (Tower GH6 Unit CH03 · Dual Balconies + Island Kitchen)',
        vi: '2PN 2WC (Tòa GH6 Căn CH03 · 2 Logia + Bếp bàn đảo quầy bar)'
      },
      areaSqm: {
        tw: '權狀 59.2 ㎡ ／ 室內淨面積 54.4 ㎡',
        cn: '权状 59.2 ㎡ ／ 室内净面积 54.4 ㎡',
        en: '59.2 m² GSA / 54.4 m² NSA',
        vi: '59,2 m² tim tường / 54,4 m² thông thủy'
      },
      quotaType: {
        tw: '外國人 50 年配額戶（SPA 合約・外國人可買）',
        cn: '外国人 50 年配额户（SPA 合同・外国人可买）',
        en: 'Foreign 50-Yr Quota (SPA · Eligible for Foreigners)',
        vi: 'Suất người nước ngoài 50 năm (HĐMB SPA)'
      },
      quotaDetail: {
        tw: '外國人 50 年合法配額戶（SPA 買賣合約／外國人與越南籍買家皆可合法購買），下一手買家過戶完成後可立即向開發商遞交申請粉紅書！',
        cn: '外国人 50 年合法配额户（SPA 买卖合同／外国人与越南籍买家皆可合法购买），下一手买家过户完成后可立即向开发商递交申请粉红书！',
        en: 'Verified Foreign 50-Year Quota Unit (SPA Contract — eligible for both Foreign Passport & Vietnamese buyers). The new buyer can immediately submit the Pink Book application to the developer upon transfer!',
        vi: 'Căn hộ thuộc quỹ suất người nước ngoài 50 năm hợp pháp (HĐMB SPA — cả khách nước ngoài và khách Việt Nam đều mua được). Chủ mới sau khi nhận chuyển nhượng có thể nộp hồ sơ làm Sổ Hồng ngay với Chủ đầu tư!'
      },
      paymentDetail: {
        tw: '總價 40 億越盾「已包含稅費與過戶費」，目前原屋主已付給開發商 95%；「不含最後一筆 5% 粉紅書尾款：1.9 億越盾（190,000,000 VNĐ）」，買家去申辦粉紅書時再自行繳交給開發商。',
        cn: '总价 40 亿越盾「已包含税费与过户费」，目前原业主已付给开发商 95%；「不含最后一笔 5% 粉红书尾款：1.9 亿越盾（190,000,000 VNĐ）」，买家去申办粉红书时再自行缴交给开发商。',
        en: 'Total asking price of 4.0B VND INCLUDES transfer taxes & closing fees (95% already paid to developer); EXCLUDES the final 5% Pink Book installment of 190,000,000 VND (payable directly by the buyer to the developer when applying for the Pink Book).',
        vi: 'Tổng giá 4,0 Tỷ VNĐ ĐÃ BAO GỒM thuế phí sang tên chuyển nhượng (đã thanh toán 95% cho CĐT); CHƯA BAO GỒM đợt cuối 5% nhận Sổ Hồng là 190.000.000 VNĐ (người mua tự đóng trực tiếp cho CĐT khi làm thủ tục cấp Sổ Hồng).'
      },
      furniture: {
        tw: '全套精裝家具家電（少住約 9 成新・空置隨時可看屋過戶）',
        cn: '全套精装家具家电（少住约 9 成新・空置随时可看房过户）',
        en: 'Full Furnished & Appliances (~90% New, Lightly Used · Vacant & Ready)',
        vi: 'Full nội thất & điện máy đẹp (Ít ở mới ~90% · Nhà trống sang tên ngay)'
      },
      viewFacing: {
        tw: '陽台正對 Vincom Mega Mall 商場、金鷹廣場與 36 公頃大公園湖景',
        cn: '阳台正对 Vincom Mega Mall 商场、金鹰广场与 36 公顷大公园湖景',
        en: 'Balcony Facing Vincom Mega Mall, Golden Eagle Plaza & 36-Ha Central Park',
        vi: 'Ban công trực diện TTTM Vincom Mega Mall, Quảng trường Golden Eagle & Công viên 36ha'
      },
      highlights: {
        tw: ['外國人 50 年配額', '含稅費過戶費', '可立即遞交辦粉紅書', '正對商場＆36公頃公園', '少住 9 成新精裝'],
        cn: ['外国人 50 年配额', '含税费过户费', '可立即递交办粉红书', '正对商场＆36公顷公园', '少住 9 成新精装'],
        en: ['Foreign 50-Yr Quota', 'Incl. Transfer Taxes', 'Ready for Pink Book App', 'Direct Mall & 36ha Park View', '~90% New Furnished'],
        vi: ['Suất người nước ngoài', 'Bao thuế phí sang tên', 'Nộp hồ sơ Sổ Hồng ngay', 'View Vincom & Công viên 36ha', 'Full nội thất mới 90%']
      },
      appliances: {
        tw: '全屋冷氣空調、客廳雙人布藝沙發、大理石紋茶几、間接燈帶電視背牆＋壁掛大電視＋落地三抽電視櫃、L 型石紋中島吧台餐桌＋皮革高腳椅、Samsung 三星雙門黑色鏡面冰箱、上下系統廚櫃（含玻璃展示吊櫃與流理台燈帶）、嵌入式雙口電磁爐、抽油煙機、到頂玄關收納鞋櫃、大門智能電子鎖、主次臥雙人床架與床墊組（次臥含床底雙大收納抽屜）、主次臥兩組到頂系統大衣櫃、主臥懸浮圓鏡梳妝台、全室溫潤木地板與雙層遮光窗簾',
        cn: '全屋冷气空调、客厅双人布艺沙发、大理石纹茶几、间接灯带电视背墙＋壁挂大电视＋落地三抽电视柜、L 型石纹中岛吧台餐桌＋皮革高脚椅、Samsung 三星双门黑色镜面冰箱、上下系统厨柜（含玻璃展示吊柜与流理台灯带）、嵌入式双口电磁炉、抽油烟机、到顶玄关收纳鞋柜、大门智能电子锁、主次卧双人床架与床垫组（次卧含床底双大收纳抽屉）、主次卧两组到顶系统大衣柜、主卧悬浮圆镜梳妆台、全室温润木地板与双层遮光窗帘',
        en: 'Full air-conditioning in all rooms, 2-seater fabric sofa, marble-top coffee table, backlit TV feature wall + wall-mounted TV + media console, L-shape stone island dining bar + leather bar stools, Samsung 2-door black mirror refrigerator, upper & lower fitted kitchen cabinets (with glass display cabinet & LED strip), 2-zone induction hob, range hood, full-height entry shoe cabinet, smart digital door lock, double beds & mattresses in both bedrooms (under-bed storage drawers in BR2), full-height built-in wardrobes in both bedrooms, master floating round-mirror vanity desk, full wood flooring & double-layer blackout curtains',
        vi: 'Máy lạnh toàn căn, sofa vải phòng khách, bàn trà mặt đá, vách TV đèn hắt + TV treo tường + kệ tủ TV, bàn đảo bếp quầy bar mặt đá chữ L + ghế bar bọc da, tủ lạnh Samsung 2 cánh mặt gương đen, hệ tủ bếp trên dưới (có tủ kính trưng bày & đèn LED), bếp từ đôi, máy hút mùi, tủ giày kịch trần cửa vào, khóa cửa điện tử thông minh, giường đôi & nệm cả 2 phòng ngủ (phòng ngủ 2 có ngăn kéo lớn gầm giường), hệ tủ quần áo kịch trần 2 phòng, bàn trang điểm gương tròn phòng Master, sàn gỗ toàn căn & rèm cửa 2 lớp cản sáng'
      },
      advisorNote: {
        tw: '江山實看點評：Vinhomes Grand Park 最核心地王區位 Glory Heights（GH6 棟中樓層 CH03 戶）超稀有「外國人 50 年合法配額」精裝轉售戶！下樓過馬路就是 Vincom Mega Mall 大型購物商場，站在陽台即可正面俯瞰商場正門、金鷹水景廣場與 36 公頃中央大公園湖景白沙灘，視野與生活便利度無可挑剔。屋主少住惜售、屋況高達 9 成新，全屋冷氣與中島精裝家具家電一應俱全，目前空置隨時可看屋過戶。總價 40 億越盾已含轉讓稅費與過戶費（已繳 95%，買家過戶後可立即向開發商遞交申請粉紅書，屆時再自繳最後 5% 領證款 1.9 億越盾予開發商），無論外國買家自住收租或資產配置都是首選！',
        cn: '江山实看点评：Vinhomes Grand Park 最核心地王区位 Glory Heights（GH6 栋中楼层 CH03 户）超稀有「外国人 50 年合法配额」精装转售户！下楼过马路就是 Vincom Mega Mall 大型购物商场，站在阳台即可正面俯瞰商场正门、金鹰水景广场与 36 公顷中央大公园湖景白沙滩，视野与生活便利度无可挑剔。业主少住惜售、屋况高达 9 成新，全屋冷气与中岛精装家具家电一应俱全，目前空置随时可看房过户。总价 40 亿越盾已含转让税费与过户费（已缴 95%，买家过户后可立即向开发商递交申请粉红书，届时再自缴最后 5% 领证款 1.9 亿越盾予开发商），无论外国买家自住收租或资产配置都是首选！',
        en: 'Advisor Note: Rare Foreign 50-Year Quota resale unit in Glory Heights Tower GH6 (Unit CH03, mid-floor) — the absolute crown-jewel location of Vinhomes Grand Park directly opposite Vincom Mega Mall! The balcony commands a direct frontline view over Vincom Mega Mall, Golden Eagle Water Plaza, and the 36-hectare Central Park lake & white-sand beach. Lightly used (~90% new) with full air-conditioning and tasteful custom island kitchen & bedroom furnishings, currently vacant for immediate viewing and transfer. Asking 4.0B VND inclusive of transfer taxes & fees (95% paid; buyer can immediately apply for the Pink Book with the developer and pay the final 5% / 190M VND upon issuance)!',
        vi: 'Đánh giá từ Giang Sơn: Căn chuyển nhượng Suất Người Nước Ngoài cực hiếm tại tòa GH6 (căn CH03 tầng trung) phân khu trung tâm Glory Heights — vị trí kim cương đối diện trực tiếp TTTM Vincom Mega Mall! Từ ban công nhìn thẳng xuống cổng chính Vincom, Quảng trường Golden Eagle và mặt hồ Công viên ánh sáng 36ha tuyệt đẹp. Nhà chủ ít ở còn mới ~90%, trang bị sẵn máy lạnh toàn căn cùng full nội thất gỗ ấm cúng, hiện đang để trống có thể xem nhà và sang tên ngay. Giá 4,0 Tỷ VNĐ đã bao toàn bộ thuế phí chuyển nhượng (đã đóng 95%, chủ mới sang tên xong nộp hồ sơ xin cấp Sổ Hồng ngay và tự đóng 5% cuối 190 triệu cho CĐT)!'
      },
      photos: [
        { src: './assets/sales/GloryHeights-01/01-view-mall-park.jpg', cat: 'living', cap: { tw: '陽台實拍視野一：正對 Vincom Mega Mall 購物中心與 36 公頃大公園湖景沙灘', cn: '阳台实拍视野一：正对 Vincom Mega Mall 购物中心与 36 公顷大公园湖景沙滩', en: 'Balcony Real View 1: Directly Facing Vincom Mega Mall & 36-Ha Central Park Lake', vi: 'Tầm nhìn thực tế từ ban công 1: Trực diện Vincom Mega Mall & hồ Công viên 36ha' } },
        { src: './assets/sales/GloryHeights-01/02-living-dining-1.jpg', cat: 'living', cap: { tw: '客餐廳與 L 型中島廚房全景（少住約 9 成新溫馨木質精裝）', cn: '客餐厅与 L 型中岛厨房全景（少住约 9 成新温馨木质精装）', en: 'Open-Plan Living, Dining & L-Shape Island Kitchen (~90% New Interior)', vi: 'Toàn cảnh phòng khách nối liền bếp bàn đảo chữ L (nội thất mới ~90%)' } },
        { src: './assets/sales/GloryHeights-01/03-living-dining-2.jpg', cat: 'living', cap: { tw: '石紋中島吧台餐桌、皮革高腳椅與高採光落地景觀陽台', cn: '石纹中岛吧台餐桌、皮革高脚椅与高采光落地景观阳台', en: 'Stone-Top Island Dining Bar, Leather Stools & Bright Scenic Balcony', vi: 'Quầy bar bàn ăn mặt đá, ghế da cao cấp và cửa kính lớn ra ban công' } },
        { src: './assets/sales/GloryHeights-01/04-living-sofa.jpg', cat: 'living', cap: { tw: '客廳雙人布藝沙發、大理石紋茶几、Samsung 雙門黑色鏡面冰箱與全室木地板', cn: '客厅双人布艺沙发、大理石纹茶几、Samsung 双门黑色镜面冰箱与全室木地板', en: 'Living Sofa Lounge, Marble Coffee Table, Samsung 2-Door Fridge & Wood Floor', vi: 'Sofa phòng khách ấm cúng, bàn trà mặt đá, tủ lạnh Samsung 2 cánh & sàn gỗ' } },
        { src: './assets/sales/GloryHeights-01/05-living-tv.jpg', cat: 'living', cap: { tw: '客廳間接燈帶造型電視牆、壁掛大電視、落地三抽電視櫃與雙層遮光窗簾', cn: '客厅间接灯带造型电视墙、壁挂大电视、落地三抽电视柜与双层遮光窗帘', en: 'Backlit TV Feature Wall, Wall-Mounted TV, 3-Drawer Console & Blackout Curtains', vi: 'Vách TV đèn LED hắt sáng, TV treo tường, kệ tủ 3 ngăn & rèm cản sáng 2 lớp' } },
        { src: './assets/sales/GloryHeights-01/06-kitchen-bar.jpg', cat: 'living', cap: { tw: 'L 型系統廚房流理台、雙口電磁爐、抽油煙機與入戶智能電子鎖大門', cn: 'L 型系统厨房流理台、双口电磁炉、抽油烟机与入户智能电子锁大门', en: 'Fitted Kitchen with 2-Zone Induction Hob, Range Hood & Smart Digital Door Lock', vi: 'Hệ bếp chữ L kèm bếp từ đôi, máy hút mùi và cửa chính khóa điện tử thông minh' } },
        { src: './assets/sales/GloryHeights-01/07-kitchen-foyer.jpg', cat: 'living', cap: { tw: '玻璃展示吊櫃廚房與玄關整面到頂收納鞋櫃（附中空暖光置物格）', cn: '玻璃展示吊柜厨房与玄关整面到顶收纳鞋柜（附中空暖光置物格）', en: 'Glass-Door Upper Kitchen Cabinets & Full-Height Entryway Shoe Cabinet', vi: 'Tủ bếp cánh kính sang trọng nối liền hệ tủ giày kịch trần ngay sảnh vào' } },
        { src: './assets/sales/GloryHeights-01/08-view-eagle-plaza.jpg', cat: 'living', cap: { tw: '陽台實拍視野二：俯瞰 Golden Eagle 金鷹水景廣場與遠方同奈河開闊景致', cn: '阳台实拍视野二：俯瞰 Golden Eagle 金鹰水景广场与远方同奈河开阔景致', en: 'Balcony Real View 2: Overlooking Golden Eagle Water Plaza & Dong Nai River', vi: 'Tầm nhìn thực tế từ ban công 2: Quảng trường Golden Eagle & sông Đồng Nai' } },
        { src: './assets/sales/GloryHeights-01/09-master-1.jpg', cat: 'master', cap: { tw: '主臥室實拍一：大面景觀採光窗、雙人床組、雙層窗簾與懸浮圓鏡梳妝台', cn: '主卧室实拍一：大面景观采光窗、双人床组、双层窗帘与悬浮圆镜梳妆台', en: 'Master Bedroom 1: Large Window, Double Bed, Curtains & Floating Mirror Vanity', vi: 'Phòng ngủ Master 1: Cửa sổ lớn thoáng sáng, giường đôi & bàn trang điểm gương tròn' } },
        { src: './assets/sales/GloryHeights-01/10-master-2.jpg', cat: 'master', cap: { tw: '主臥室實拍二：間接燈帶床頭背板、質感掛畫與梳妝台細節', cn: '主卧室实拍二：间接灯带床头背板、质感挂画与梳妆台细节', en: 'Master Bedroom 2: Backlit Headboard, Framed Art & Vanity Desk Detail', vi: 'Phòng ngủ Master 2: Đầu giường đèn hắt ấm áp và góc bàn trang điểm tinh tế' } },
        { src: './assets/sales/GloryHeights-01/11-master-3.jpg', cat: 'master', cap: { tw: '主臥室實拍三：整面到頂滑門大衣櫃、壁掛變頻冷氣與主臥獨立衛浴入口', cn: '主卧室实拍三：整面到顶滑门大衣柜、壁挂变频冷气与主卧独立卫浴入口', en: 'Master Bedroom 3: Full-Height Sliding Wardrobe, Wall A/C & En-Suite Bath Door', vi: 'Phòng ngủ Master 3: Tủ áo cửa lùa kịch trần, máy lạnh & lối vào WC riêng' } },
        { src: './assets/sales/GloryHeights-01/12-master-4.jpg', cat: 'master', cap: { tw: '主臥室實拍四：床尾懸浮收納電視櫃與寬敞走道空間', cn: '主卧室实拍四：床尾悬浮收纳电视柜与宽敞走道空间', en: 'Master Bedroom 4: Floating Wall Media Console & Spacious Layout', vi: 'Phòng ngủ Master 4: Kệ treo tường gọn gàng và lối đi rộng rãi' } },
        { src: './assets/sales/GloryHeights-01/13-bedroom2-1.jpg', cat: 'bed', cap: { tw: '次臥室實拍一：雙人床組（床底附兩組大容量收納抽屜）、到頂衣櫃與窗簾', cn: '次卧室实拍一：双人床组（床底附两组大容量收纳抽屉）、到顶衣柜与窗帘', en: 'Bedroom 2 View 1: Double Bed with Large Under-Bed Storage Drawers & Tall Wardrobe', vi: 'Phòng ngủ 2 góc 1: Giường đôi tích hợp 2 ngăn kéo lớn tiện lợi & tủ áo kịch trần' } },
        { src: './assets/sales/GloryHeights-01/14-bedroom2-2.jpg', cat: 'bed', cap: { tw: '次臥室實拍二：訂製到頂雙門大衣櫃結合圓弧開放展示層架', cn: '次卧室实拍二：定制到顶双门大衣柜结合圆弧开放展示层架', en: 'Bedroom 2 View 2: Custom Full-Height Wardrobe with Curved Open Display Shelving', vi: 'Phòng ngủ 2 góc 2: Hệ tủ quần áo kịch trần kết hợp kệ trang trí bo cong thẩm mỹ' } },
        { src: './assets/sales/GloryHeights-01/15-floorplan-unit.jpg', cat: 'plan', cap: { tw: '2 房 2 衛室內格局配置圖（權狀 59.2 ㎡ ／ 室內淨面積 54.4 ㎡・雙陽台）', cn: '2 房 2 卫室内户型配置图（权状 59.2 ㎡ ／ 室内净面积 54.4 ㎡・双阳台）', en: '2BR / 2BA Unit Layout Plan (59.2 m² GSA / 54.4 m² NSA · Dual Balconies)', vi: 'Mặt bằng chi tiết căn hộ 2PN 2WC (59,2 m² tim tường / 54,4 m² thông thủy)' } },
        { src: './assets/sales/GloryHeights-01/16-floorplan-gh6.jpg', cat: 'plan', cap: { tw: 'GH6 棟標準層平面圖（紅框 CH03 戶：正朝西南面 Vincom 商場與大公園）', cn: 'GH6 栋标准层平面图（红框 CH03 户：正朝西南面 Vincom 商场与大公园）', en: 'Tower GH6 Typical Floor Plan (Red Box Unit CH03 Facing Vincom Mall & Park)', vi: 'Mặt bằng tầng điển hình tòa GH6 (Khung đỏ căn CH03 hướng trực diện Vincom)' } },
        { src: './assets/sales/GloryHeights-01/17-map-masterplan.jpg', cat: 'facility', cap: { tw: 'Glory Heights 全區總平面圖：GH6 棟正臨 Rodeo 購物大道、商場與金鷹廣場', cn: 'Glory Heights 全区总平面图：GH6 栋正临 Rodeo 购物大道、商场与金鹰广场', en: 'Glory Heights Master Plan: GH6 Fronting Rodeo Shopping Ave, Mall & Eagle Plaza', vi: 'Tổng mặt bằng Glory Heights: Tòa GH6 nằm ngay mặt tiền Đại lộ Rodeo & Vincom' } },
        { src: './assets/sales/GloryHeights-01/18-aerial-mall.jpg', cat: 'facility', cap: { tw: 'Glory Heights 與正對面 Vincom Mega Mall、36 公頃大公園區位鳥瞰圖', cn: 'Glory Heights 与正对面 Vincom Mega Mall、36 公顷大公园区位鸟瞰图', en: 'Aerial Perspective of Glory Heights Directly Opposite Vincom Mega Mall', vi: 'Phối cảnh tổng thể Glory Heights đối diện trực tiếp TTTM Vincom Mega Mall' } },
        { src: './assets/sales/GloryHeights-01/19-pool-malibu.jpg', cat: 'facility', cap: { tw: '社區中庭美式 Malibu 度假風瀑布泳池與熱帶棕櫚花園實拍', cn: '社区中庭美式 Malibu 度假风瀑布泳池与热带棕榈花园实拍', en: 'Residents Malibu-Style Resort Swimming Pool & Tropical Courtyard Real Photo', vi: 'Hồ bơi thác tràn phong cách Malibu nội khu Glory Heights thực tế' } }
      ]
    }
  ],

  getByProject: function (projectId) {
    return (this.items || []).filter((x) => x.projectId === projectId);
  },
  getActiveByProject: function (projectId) {
    return (this.items || []).filter((x) => x.projectId === projectId && x.status !== 'sold');
  },
  getTotalActiveCount: function () {
    return (this.items || []).filter((x) => x.status !== 'sold').length;
  },
  getActiveProjectIds: function () {
    return Array.from(new Set((this.items || []).filter((x) => x.status !== 'sold').map((x) => x.projectId)));
  }
};
