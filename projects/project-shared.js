/**
 * 越南江山不動產 — 建案旗艦專頁共用互動核心 (project-shared.js v34)
 * 支援繁體中文與越南文 (?lang=vi) 完整切換、單位換算與行動版卡片化表格
 */
window.GSProjectShared = (function () {
  'use strict';

  const rates = { USD: 1, VND: 25450, TWD: 32.5 };
  let toastTimer = null;

  function detectLang() {
    try {
      const qs = new URLSearchParams(window.location.search);
      const q = qs.get('lang');
      if (q) return q.toLowerCase();
      const saved = localStorage.getItem('gs_lang');
      if (saved) return saved.toLowerCase();
    } catch (_) {}
    return 'tw';
  }

  const pageLang = detectLang();
  const isVi = pageLang === 'vi';

  if (isVi) {
    document.documentElement.lang = 'vi';
    try {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap';
      document.head.appendChild(link);
      const st = document.createElement('style');
      st.textContent = "body, button, input, select { font-family: 'Be Vietnam Pro', 'Segoe UI', system-ui, sans-serif; }";
      document.head.appendChild(st);
    } catch (_) {}
  }

  function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
  }

  function copyText(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(okMsg || (isVi ? 'Đã sao chép!' : '已複製！')));
    } else {
      showToast(isVi ? 'Vui lòng liên hệ LINE @gsproperty!' : '請加入 LINE @gsproperty 直接諮詢！');
    }
  }

  function buildGrabUrl(lat, lng, title) {
    const deep = `grab://open?screenType=BOOKING&dropOffLatitude=${lat}&dropOffLongitude=${lng}&dropOffTitle=${encodeURIComponent(title)}`;
    return `https://grab.onelink.me/2695613898?af_force_deeplink=true&af_web_dp=${encodeURIComponent('https://www.grab.com/vn/download/')}&af_dp=${encodeURIComponent(deep)}`;
  }

  function fmtBillion(billionVnd, curr) {
    const vnd = billionVnd * 1e9;
    if (curr === 'VND') {
      if (isVi) {
        const b = Number(billionVnd.toFixed(2));
        return `${b} Tỷ VNĐ`;
      }
      const yi = Number((billionVnd * 10).toFixed(1));
      return `${yi} 億越盾`;
    }
    const usd = vnd / rates.VND;
    if (curr === 'TWD') {
      if (isVi) {
        const twdM = Number(((usd * rates.TWD) / 1e6).toFixed(2));
        return `~NT$ ${twdM} Tr`;
      }
      const twdWan = Math.round((usd * rates.TWD) / 10000);
      return `約 NT$ ${twdWan.toLocaleString()} 萬`;
    }
    if (isVi) return `~US$ ${Math.round(usd).toLocaleString()}`;
    return `約 US$ ${Number((usd / 10000).toFixed(1))} 萬`;
  }

  function fmtMPerSqm(millionVnd, curr) {
    const vnd = millionVnd * 1e6;
    if (curr === 'VND') {
      if (isVi) return `${Math.round(millionVnd)} Triệu VNĐ / m²`;
      return `${Math.round(millionVnd * 100)} 萬越盾 / ㎡`;
    }
    const usd = vnd / rates.VND;
    if (curr === 'TWD') {
      if (isVi) return `~NT$ ${Math.round(usd * rates.TWD).toLocaleString()} / m²`;
      return `約 NT$ ${Math.round((usd * rates.TWD) / 10000).toLocaleString()} 萬 / ㎡`;
    }
    return isVi ? `~US$ ${Math.round(usd).toLocaleString()} / m²` : `約 US$ ${Math.round(usd).toLocaleString()} / ㎡`;
  }

  // ===== Vietnamese text helpers for dynamic price / cashflow / chrome =====
  function fmtNumVi(n) {
    const rounded = Math.round(n * 10) / 10;
    return Number.isInteger(rounded) ? String(rounded) : String(rounded).replace('.', ',');
  }

  function convertWanToTriVi(str) {
    if (!str) return '';
    let s = String(str);
    // Range: 1500 – 1850 萬(越盾) => 15 – 18,5 Triệu VNĐ
    s = s.replace(/(\d+(?:\.\d+)?)\s*[–\-~～]\s*(\d+(?:\.\d+)?)\s*萬(?:越盾|越南盾)?/g, (_, a, b) => {
      return `${fmtNumVi(parseFloat(a) / 100)} – ${fmtNumVi(parseFloat(b) / 100)} Triệu VNĐ`;
    });
    // Single: 約 2600 萬越盾 / 月 => ~26 Triệu VNĐ / tháng
    s = s.replace(/約\s*(\d+(?:\.\d+)?)\s*萬(?:越盾|越南盾)?\s*\/\s*月/g, (_, a) => {
      return `~${fmtNumVi(parseFloat(a) / 100)} Triệu VNĐ / tháng`;
    });
    s = s.replace(/(\d+(?:\.\d+)?)\s*萬(?:越盾|越南盾)?\s*\/\s*㎡/g, (_, a) => {
      return `${fmtNumVi(parseFloat(a) / 100)} Triệu VNĐ / m²`;
    });
    s = s.replace(/(\d+(?:\.\d+)?)\s*萬(?:越盾|越南盾)?/g, (_, a) => {
      return `${fmtNumVi(parseFloat(a) / 100)} Triệu VNĐ`;
    });
    // Annual billion (億越盾 = 0.1 Tỷ = 100 Triệu)
    s = s.replace(/年收約\s*(\d+(?:\.\d+)?)\s*億(?:越盾|越南盾)?/g, (_, a) => {
      const m = Math.round(parseFloat(a) * 100);
      return m >= 1000 ? `Thu nhập năm ~${fmtNumVi(m / 1000)} Tỷ VNĐ` : `Thu nhập năm ~${m} Triệu VNĐ`;
    });
    // Tab label: （約 38 億） => (~3,8 Tỷ)
    s = s.replace(/[（(]約\s*(\d+(?:\.\d+)?)\s*億[）)]/g, (_, a) => {
      return `(~${fmtNumVi(parseFloat(a) / 10)} Tỷ)`;
    });
    s = s.replace(/(\d+(?:\.\d+)?)\s*億(?:越盾|越南盾)?/g, (_, a) => {
      return `${fmtNumVi(parseFloat(a) / 10)} Tỷ VNĐ`;
    });
    return s;
  }

  function translateCellVi(text) {
    if (!text) return text;
    let s = convertWanToTriVi(text);
    const map = [
      ['預估', 'Ước tính'],
      ['專案評估', 'Liên hệ'],
      ['電洽評估', 'Liên hệ'],
      ['洽詢報價', 'Liên hệ báo giá'],
      ['套房 Studio', 'Studio'],
      ['套房', 'Studio'],
      ['1 房 1 衛', '1PN 1WC'],
      ['1 房標準', '1PN Tiêu chuẩn'],
      ['1 房＋', '1PN+'],
      ['1 房+', '1PN+'],
      ['1 房', '1PN'],
      ['2 房標準', '2PN Tiêu chuẩn'],
      ['2 房邊間', '2PN Căn góc'],
      ['2 房 2 衛', '2PN 2WC'],
      ['2 房＋', '2PN+'],
      ['2 房+', '2PN+'],
      ['2 房', '2PN'],
      ['3 房標準', '3PN Tiêu chuẩn'],
      ['3 房旗艦大戶', '3PN Cao cấp'],
      ['3 房＋旗艦大戶', '3PN+ Cao cấp'],
      ['3 房＋', '3PN+'],
      ['3 房+', '3PN+'],
      ['3 房', '3PN'],
      ['4 房旗艦', '4PN Cao cấp'],
      ['4 房', '4PN'],
      ['雙鑰匙', 'Dual Key'],
      ['樓中樓', 'Duplex'],
      ['複式', 'Duplex'],
      ['頂樓豪宅', 'Penthouse'],
      ['商住', 'Officetel'],
      ['約 ', '~'],
      [' / 年', ' / năm'],
      [' / 月', ' / tháng'],
      ['～', ' – '],
      ['㎡', 'm²']
    ];
    for (const [k, v] of map) {
      if (s.includes(k)) s = s.split(k).join(v);
    }
    return s;
  }

  (function initProjFont() {
    try {
      var qx = new URLSearchParams(window.location.search).get('xl');
      if (qx === '1' || (qx !== '0' && localStorage.getItem('gs_font_lg') === '1')) {
        document.documentElement.classList.add('font-xl');
      }
      window.addEventListener('message', function (e) {
        if (e && e.data && e.data.type === 'GS_SET_FONT') {
          document.documentElement.classList.toggle('font-xl', Boolean(e.data.large));
          try { localStorage.setItem('gs_font_lg', e.data.large ? '1' : '0'); } catch (_) {}
          var fb = document.querySelector('.btn-font-proj');
          if (fb) fb.textContent = e.data.large ? 'A-' : 'A+';
        }
      });
    } catch (_) {}
  })();
  function injectLangToggle() {
    const actions = document.querySelector('.header-actions');
    if (!actions || actions.querySelector('.btn-lang-proj')) return;
    const btn = document.createElement('a');
    btn.className = 'btn-back-map btn-lang-proj';
    const url = new URL(window.location.href);
    url.searchParams.set('lang', isVi ? 'tw' : 'vi');
    btn.href = url.toString();
    btn.textContent = isVi ? '🌐 繁中' : '🌐 VN';
    btn.title = isVi ? '切換回繁體中文' : 'Chuyển sang Tiếng Việt';
    btn.style.cssText = 'border-color:rgba(223,197,123,.55);color:#dfc57b;font-weight:700;';
    if (!actions.querySelector('.btn-font-proj')) {
      const fb = document.createElement('button');
      fb.type = 'button';
      fb.className = 'btn-back-map btn-font-proj';
      fb.textContent = document.documentElement.classList.contains('font-xl') ? 'A-' : 'A+';
      fb.title = isVi ? 'Cỡ chữ lớn' : '放大字體';
      fb.style.cssText = 'border-color:rgba(223,197,123,.45);color:#dfc57b;font-weight:800;';
      fb.addEventListener('click', () => {
        const on = document.documentElement.classList.toggle('font-xl');
        fb.textContent = on ? 'A-' : 'A+';
        try { localStorage.setItem('gs_font_lg', on ? '1' : '0'); } catch (_) {}
        try { window.parent.postMessage({ type: 'GS_FONT_SYNC', large: on }, '*'); } catch (_) {}
      });
      actions.insertBefore(fb, actions.firstChild);
    }
    actions.insertBefore(btn, actions.firstChild);
  }

  function fmtWanOrYiZh(numWan) {
    if (numWan >= 10000) return `${Number((numWan / 10000).toFixed(2))} 億`;
    return `${Math.round(numWan)} 萬`;
  }

  function normalizeRentWanToYiZh(text) {
    if (!text) return text;
    let s = String(text);
    // Range with 萬/萬越盾: e.g. 12400 – 14000 萬越盾 => 1.24 億 – 1.4 億越盾; 8600 – 11800 萬 => 8600 萬 – 1.18 億
    s = s.replace(/(\d+(?:\.\d+)?)\s*([–\-~～])\s*(\d+(?:\.\d+)?)\s*萬((?:越盾|越南盾)?)/g, (_, a, sep, b, unit) => {
      const na = parseFloat(a), nb = parseFloat(b);
      if (na < 10000 && nb < 10000) return _;
      return `${fmtWanOrYiZh(na)} ${sep} ${fmtWanOrYiZh(nb)}${unit}`;
    });
    // Single with 萬: e.g. 約 12900 萬越盾 / 月 => 約 1.29 億越盾 / 月
    s = s.replace(/(\d+(?:\.\d+)?)\s*萬((?:越盾|越南盾)?)/g, (_, a, unit) => {
      const na = parseFloat(a);
      if (na < 10000) return _;
      return `${fmtWanOrYiZh(na)}${unit}`;
    });
    return s;
  }

  function localizeRentUnitsBothModes() {
    if (isVi) {
      localizeTableBodyVi();
      localizeCfVi();
      return;
    }
    const tbody = document.getElementById('price-tbody');
    if (tbody) {
      tbody.querySelectorAll('tr').forEach((tr) => {
        const cells = tr.querySelectorAll('td');
        if (cells[4]) cells[4].textContent = normalizeRentWanToYiZh(cells[4].textContent);
      });
    }
    const grid = document.getElementById('cf-grid');
    if (grid) {
      grid.querySelectorAll('.cf-box strong').forEach((el) => {
        if (el.textContent.includes('萬')) el.textContent = normalizeRentWanToYiZh(el.textContent);
      });
    }
  }
  function localizeTableBodyVi() {
    if (!isVi) return;
    const tbody = document.getElementById('price-tbody');
    if (tbody) {
      tbody.querySelectorAll('tr').forEach((tr) => {
        const cells = tr.querySelectorAll('td');
        if (cells[0]) cells[0].innerHTML = `<strong>${translateCellVi(cells[0].textContent)}</strong>`;
        if (cells[1]) cells[1].textContent = translateCellVi(cells[1].textContent);
        if (cells[3]) cells[3].textContent = cells[3].textContent.replace(/～/g, ' – ');
        if (cells[4]) cells[4].textContent = translateCellVi(cells[4].textContent);
      });
    }
    const fx = document.getElementById('fx-hint');
    if (fx && fx.textContent.includes('匯率基準')) {
      fx.textContent = fx.textContent.replace('匯率基準：', 'Tỷ giá tham khảo: ');
    }
  }

  function localizeCfVi() {
    if (!isVi) return;
    document.querySelectorAll('#cf-tabs .tab-pill').forEach((b) => {
      b.textContent = translateCellVi(b.textContent);
    });
    const grid = document.getElementById('cf-grid');
    if (!grid) return;
    const labelMap = {
      '參考全現金總價': 'Tổng giá tiền mặt tham khảo',
      '市場預估月租金': 'Giá thuê dự kiến / tháng',
      '預估毛租金投報率': 'Tỷ suất thuê gộp ước tính',
      '預估淨投報參考（扣 15% 稅費）': 'Tỷ suất ròng tham khảo (-15% chi phí)',
      '依現行市場租金行情推算': 'Tính theo giá thuê thị trường hiện hành',
      '依鄰近富美興行情推算': 'Ước tính theo mặt bằng Phú Mỹ Hưng lân cận',
      '實際依空置率與租約為準': 'Thực tế tùy tỷ lệ lấp đầy & hợp đồng thuê'
    };
    grid.querySelectorAll('.cf-box small, .cf-box strong, .cf-box span').forEach((el) => {
      const raw = (el.textContent || '').trim();
      if (labelMap[raw]) {
        el.textContent = labelMap[raw];
      } else {
        el.textContent = translateCellVi(raw);
      }
    });
  }

  function applyProjectViChrome(cfg) {
    if (!isVi) return;
    // Header brand & buttons
    const bStrong = document.querySelector('.brand-text strong');
    const bSmall = document.querySelector('.brand-text small');
    if (bStrong) bStrong.textContent = 'Bất Động Sản Giang Sơn';
    if (bSmall) bSmall.textContent = 'GIANG SON PROPERTY · HỒ SƠ DỰ ÁN';

    document.querySelectorAll('.btn-back-map:not(.btn-lang-proj)').forEach((el) => {
      el.textContent = '‹ Về Bản đồ Dự án';
    });
    document.querySelectorAll('.btn-header-line').forEach((el) => {
      el.textContent = '💬 LINE Đặt lịch xem nhà';
    });

    // TOC pills
    const tocMap = {
      '#sec-overview': 'Tổng quan',
      '#sec-gallery': 'Hình ảnh & Tòa tháp',
      '#sec-layout': 'Mặt bằng căn hộ',
      '#sec-features': 'Tiện ích nổi bật',
      '#sec-location': 'Vị trí & Bản đồ',
      '#sec-price': 'Giá bán & Giá thuê',
      '#sec-payment': 'Thanh toán',
      '#sec-amenities': 'Tiện ích nội khu',
      '#sec-layouts': 'Mặt bằng & Layout',
      '#sec-towers': 'Tòa tháp & Mặt bằng',
      '#sec-masterplan': 'Tổng mặt bằng',
      '#sec-handover': 'Tiêu chuẩn bàn giao',
      '#sec-faq': 'Hỏi đáp & Liên hệ'
    };
    document.querySelectorAll('.toc-pill').forEach((a) => {
      const h = a.getAttribute('href');
      if (tocMap[h]) a.textContent = tocMap[h];
    });

    // Hero CTAs & zoom badges
    document.querySelectorAll('.btn-primary-line').forEach((el) => {
      if (el.textContent.includes('官方帳號')) el.textContent = '💬 Kết nối LINE chính thức (@gsproperty)';
      else el.textContent = '💬 LINE nhận giỏ hàng & bảng giá mới nhất';
    });
    document.querySelectorAll('.btn-outline-gold').forEach((el) => {
      const tx = el.textContent;
      if (tx.includes('Google')) el.textContent = '🧭 Chỉ đường Google Maps';
      else if (tx.includes('+84')) el.textContent = '📞 Gọi +84 359 409 139';
      else if (tx.includes('地圖')) el.textContent = '🗺️ Về Bản đồ Dự án TP.HCM';
    });
    document.querySelectorAll('.js-grab-btn').forEach((el) => {
      if (el.classList.contains('bb-btn')) el.textContent = '🚗 Grab';
      else el.textContent = '🚗 Đặt xe Grab xem nhà';
    });
    document.querySelectorAll('.media-cap span, .hero-visual-cap .pill-navy').forEach((el) => {
      if (el.textContent.includes('放大')) el.textContent = '🔍 Phóng to';
    });

    // Common section titles & sub-headings
    const titleMap = {
      '建築實景與分棟規劃總覽': 'Hình ảnh thực tế & Quy hoạch tòa tháp',
      '🏢 分棟樓高與配置一覽表': '🏢 Bảng thông số phân khu & tòa tháp',
      '核心優勢與專屬公設配套': 'Ưu điểm nổi bật & Hệ tiện ích nội khu',
      '精準區位與周邊生活圈互動地圖': 'Vị trí chính xác & Bản đồ tiện ích xung quanh',
      '🚗 核心通勤與生活機能': '🚗 Kết nối giao thông & Tiện ích lân cận',
      '各房型參考行情與全現金租金報酬試算': 'Bảng giá bán, giá thuê & Tỷ suất sinh lời tham khảo',
      '🧮 外國人全現金置產・快速租金毛投報試算': '🧮 Tính nhanh tỷ suất cho thuê tham khảo (Mua tiền mặt)',
      '🧮 外國人全現金置產・快速租金投報試算': '🧮 Tính nhanh tỷ suất cho thuê tham khảo (Mua tiền mặt)',
      '外國人買房常見問答與專人預約': 'Câu hỏi thường gặp & Đặt lịch tư vấn'
    };
    document.querySelectorAll('h2.sec-title, .card h3').forEach((el) => {
      const t = el.textContent.trim();
      if (titleMap[t]) el.textContent = titleMap[t];
    });

    // Table headers
    const thMap = {
      '棟別／分區': 'Tòa / Phân khu',
      '樓高配置': 'Chiều cao / Tầng',
      '產品與密度': 'Quy mô & Mật độ',
      '核心景觀與特色': 'Tầm nhìn & Đặc điểm',
      '規劃房型': 'Loại căn hộ',
      '參考面積': 'Diện tích',
      '權狀 GSA / 淨面積 NSA': 'Diện tích GSA / NSA',
      '市場參考單價': 'Đơn giá tham khảo',
      '參考總價區間': 'Khoảng giá tổng',
      '市場月租參考': 'Giá thuê / tháng',
      '戶型重點': 'Điểm nổi bật'
    };
    document.querySelectorAll('thead th').forEach((th) => {
      const t = th.textContent.trim();
      if (thMap[t]) th.textContent = thMap[t];
    });

    // Currency buttons
    document.querySelectorAll('#price-curr-tabs .tab-pill').forEach((b) => {
      const c = b.dataset.pcurr;
      if (c === 'VND') b.textContent = '🇻🇳 Việt Nam Đồng (VNĐ)';
      if (c === 'TWD') b.textContent = '🇹🇼 Đài tệ (TWD)';
      if (c === 'USD') b.textContent = '🇺🇸 Đô la Mỹ (USD)';
    });

    // Map footer coords
    const mapSpan = document.querySelector('.map-foot > span');
    if (mapSpan && mapSpan.textContent.includes('精準定位')) {
      mapSpan.textContent = mapSpan.textContent.replace('📍 精準定位：', '📍 Tọa độ chính xác: ');
    }

    // Price table footnote
    const priceSec = document.getElementById('sec-price');
    if (priceSec) {
      priceSec.querySelectorAll('p').forEach((p) => {
        if (p.textContent.includes('Full nội thất')) {
          p.textContent = '※ Giá thuê tham khảo tính theo căn hộ bàn giao đầy đủ nội thất (Full nội thất); giá mua bán tổng hợp theo tin đăng thị trường (nhà thô & hoàn thiện), giá thực tế tùy tầng, hướng view và nội thất.';
        }
      });
    }

    // Consult card & Disclaimer
    const cCard = document.querySelector('.consult-card');
    if (cCard) {
      const h2 = cCard.querySelector('h2');
      const p = cCard.querySelector('p');
      const cp = cCard.querySelector('#btn-copy-inquiry');
      if (h2) h2.textContent = `Đặt lịch xem nhà「${cfg.pinText || ''}」· Nhận giỏ hàng mua bán & cho thuê mới nhất`;
      if (p) p.textContent = 'Đội ngũ tư vấn Bất Động Sản Giang Sơn hỗ trợ chọn căn đẹp, kiểm tra pháp lý & room người nước ngoài, dẫn xem thực tế và quản lý cho thuê trọn gói tại TP.HCM.';
      if (cp) cp.textContent = '📋 Sao chép tin nhắn đặt lịch';
    }
    const disc = document.querySelector('.disclaimer-box');
    if (disc) {
      disc.innerHTML = `<strong>Lưu ý miễn trừ trách nhiệm</strong> Thông số kỹ thuật, diện tích, giá mua bán thứ cấp / chủ đầu tư và giá thuê ước tính của「${cfg.pinText || ''}」được tổng hợp từ nguồn thông tin thị trường để tham khảo, không cấu thành cam kết lợi nhuận. Giá bán, diện tích thông thủy, hạn mức người nước ngoài và điều khoản giao dịch thực tế căn cứ theo văn bản chính thức và Hợp đồng mua bán (HĐMB / SPA).`;
    }

    // Mobile bottom bar
    document.querySelectorAll('.bottom-bar .bb-btn').forEach((el) => {
      const t = el.textContent;
      if (t.includes('地圖')) el.textContent = '‹ Bản đồ';
      else if (t.includes('導航')) el.textContent = '🧭 Chỉ đường';
      else if (t.includes('LINE')) el.textContent = '💬 LINE đặt lịch';
    });

    // Hero metric labels (clean full-phrase mapping + numeric unit conversion only)
    const metricLabelMap = [
      ['市場公開參考單價（階段參考）', 'Đơn giá tham khảo (theo giai đoạn)'],
      ['市場參考單價', 'Đơn giá tham khảo'],
      ['預估參考單價', 'Đơn giá dự kiến'],
      ['建築與公設規模', 'Quy mô dự án & Tiện ích'],
      ['建築與社區規模', 'Quy mô & Phân khu'],
      ['社區規模與樓高', 'Quy mô & Số tầng'],
      ['交屋年份與產權', 'Bàn giao & Pháp lý']
    ];
    document.querySelectorAll('.hero-metric small').forEach((el) => {
      const t = el.textContent.trim();
      const hit = metricLabelMap.find(([k]) => t === k || t.includes(k));
      if (hit) el.textContent = hit[1];
    });
    document.querySelectorAll('.hero-metric strong').forEach((el) => {
      el.textContent = convertWanToTriVi(el.textContent).replace(/㎡/g, 'm²').replace(/約 /g, '~');
    });
  }

  function bindLightbox() {
    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lb-img');
    const lbCap = document.getElementById('lb-cap');
    if (!lb || !lbImg) return;

    function scan() {
      document.querySelectorAll('[data-zoom]').forEach((el) => {
        if (el.dataset.zoomBound) return;
        el.dataset.zoomBound = '1';
        el.addEventListener('click', () => {
          lbImg.src = el.dataset.zoom;
          lbImg.classList.toggle('light-bg', el.dataset.light === '1');
          lbCap.textContent = el.dataset.cap || '';
          lb.hidden = false;
        });
      });
    }
    scan();
    document.getElementById('lb-close')?.addEventListener('click', () => { lb.hidden = true; });
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.hidden = true; });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lb.hidden = true; });
    return scan;
  }

  function enhanceMobileTables() {
    document.querySelectorAll('.table-wrap').forEach((wrap) => {
      const table = wrap.querySelector('table');
      if (!table) return;
      const getHeaders = () => Array.from(table.querySelectorAll('thead th')).map((th) => th.textContent.trim());
      if (getHeaders().length === 0 || getHeaders().length > 7) return;
      wrap.classList.add('is-mobile-cards');

      const stampRows = () => {
        const headers = getHeaders();
        table.querySelectorAll('tbody tr').forEach((tr) => {
          Array.from(tr.children).forEach((td, idx) => {
            if (headers[idx]) td.setAttribute('data-label', headers[idx]);
            const txt = (td.textContent || '').trim();
            if (idx > 0 && txt.length >= 16) td.classList.add('is-long-cell');
            else td.classList.remove('is-long-cell');
          });
        });
      };
      stampRows();
      const tbody = table.querySelector('tbody');
      if (tbody && !tbody.dataset.mobileCardsObserved && typeof MutationObserver !== 'undefined') {
        tbody.dataset.mobileCardsObserved = '1';
        const obs = new MutationObserver(() => {
          obs.disconnect();
          if (tbody.id === 'price-tbody') localizeRentUnitsBothModes();
          stampRows();
          obs.observe(tbody, { childList: true });
        });
        obs.observe(tbody, { childList: true });
      }
    });
  }

  function initCommon(cfg) {
    injectLangToggle();
    applyProjectViChrome(cfg);
    enhanceMobileTables();

    // Observe dynamic CF & price containers when in Vietnamese mode
    if (typeof MutationObserver !== 'undefined') {
      const cfGrid = document.getElementById('cf-grid');
      if (cfGrid) {
        const cfObs = new MutationObserver(() => {
          cfObs.disconnect();
          localizeCfVi();
          cfObs.observe(cfGrid, { childList: true });
        });
        cfObs.observe(cfGrid, { childList: true });
      }
      const cfTabs = document.getElementById('cf-tabs');
      if (cfTabs) {
        const ctObs = new MutationObserver(() => {
          ctObs.disconnect();
          localizeCfVi();
          ctObs.observe(cfTabs, { childList: true });
        });
        ctObs.observe(cfTabs, { childList: true });
      }
      setTimeout(() => { localizeRentUnitsBothModes(); }, 0);
    }

    const grabUrl = buildGrabUrl(cfg.lat, cfg.lng, cfg.grabTitle);
    document.querySelectorAll('.js-grab-btn').forEach((el) => { el.href = grabUrl; });

    // 地圖初始化
    if (typeof L !== 'undefined' && document.getElementById('loc-map')) {
      const lmap = L.map('loc-map', { center: [cfg.lat, cfg.lng], zoom: cfg.zoom || 14, scrollWheelZoom: false });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap', maxZoom: 19
      }).addTo(lmap);

      (cfg.rings || []).forEach((r) => {
        L.circle([cfg.lat, cfg.lng], {
          radius: r.meters,
          color: r.color || '#dfc57b',
          weight: 1.5,
          dashArray: '6 6',
          fillColor: r.color || '#dfc57b',
          fillOpacity: 0.04
        }).addTo(lmap);
      });

      (cfg.lines || []).forEach((ln) => {
        L.polyline(ln.points, {
          color: ln.color || '#ef4444',
          weight: 4,
          opacity: 0.9,
          dashArray: ln.dashed ? '8 6' : null
        }).addTo(lmap).bindPopup(`<strong>${ln.label}</strong>`);
      });

      (cfg.landmarks || []).forEach((lm) => {
        const cls = lm.type ? `pin-poi ${lm.type}` : 'pin-poi';
        const icon = L.divIcon({ className: '', html: `<div class="${cls}">${lm.label}</div>`, iconSize: [0, 0] });
        L.marker([lm.lat, lm.lng], { icon, zIndexOffset: 200 })
          .addTo(lmap)
          .bindPopup(`<strong>${lm.label}</strong>${lm.desc ? '<br>' + lm.desc : ''}`);
      });

      const pinIcon = L.divIcon({
        className: '',
        html: `<div class="pin-gold">🏢 ${cfg.pinText}</div>`,
        iconSize: [0, 0]
      });
      L.marker([cfg.lat, cfg.lng], { icon: pinIcon, zIndexOffset: 600 }).addTo(lmap)
        .bindPopup(`<strong>${cfg.pinText}</strong><br>${cfg.pinSub || ''}`);
    }

    // 複製預約訊息
    const copyBtn = document.getElementById('btn-copy-inquiry');
    if (copyBtn && !copyBtn.dataset.inquiryBound) {
      copyBtn.dataset.inquiryBound = '1';
      copyBtn.addEventListener('click', () => {
        const msg = isVi
          ? `Xin chào BĐS Giang Sơn, tôi xem hồ sơ dự án「${cfg.pinText}」trên website và muốn nhận bảng giá mới nhất, giỏ hàng & đặt lịch xem nhà.`
          : (cfg.inquiryMsg || `您好，我在越南江山不動產網站看到「${cfg.pinText}」完整專頁，想索取最新戶型價目表、外國人配額與預約看房資訊。`);
        copyText(msg, isVi ? 'Đã sao chép tin nhắn! Hãy dán vào LINE nhé.' : '已複製預約訊息，可直接貼到 LINE！');
      });
    }

    // 嵌入主網站模式：返回地圖通知父層關閉視窗
    if (document.documentElement.classList.contains('is-embedded')) {
      document.querySelectorAll('.js-back-map, a[href="../index.html"]').forEach((link) => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          try { window.parent.postMessage({ type: 'GS_CLOSE_MODAL' }, '*'); } catch (_) {}
        });
      });
    }

    // 目錄捲動高亮
    const tocLinks = Array.from(document.querySelectorAll('.toc-pill')).filter((a) => (a.getAttribute('href') || '').startsWith('#'));
    const sections = tocLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    window.addEventListener('scroll', () => {
      const y = window.scrollY + 135;
      let current = sections[0];
      for (const s of sections) { if (s.offsetTop <= y) current = s; }
      tocLinks.forEach((a) => a.classList.toggle('active', current && a.getAttribute('href') === '#' + current.id));
    }, { passive: true });

    injectProjectShareButtons(cfg.pinText);

    // 自動注入「社區現有出租物件」入口（適用於全部 50 個已交屋成屋建案）
    injectRentalEntry(cfg);

    // 自動抓最新匯率
    fetch('https://open.er-api.com/v6/latest/USD')
      .then((r) => r.json())
      .then((j) => {
        if (j && j.result === 'success' && j.rates && j.rates.VND) {
          rates.VND = j.rates.VND;
          if (j.rates.TWD) rates.TWD = j.rates.TWD;
          if (typeof cfg.onRatesUpdate === 'function') cfg.onRatesUpdate(rates);
          localizeRentUnitsBothModes();
        }
      })
      .catch(() => {});

    const rescanZoom = bindLightbox();
    return { rates, rescanZoom, showToast, copyText, fmtBillion, fmtMPerSqm, isVi };
  }

  function renderRentalWidgets(cfg, slug, db) {
    if (!db || !db.isReadyProject(slug)) return;
    const units = db.getActiveByProject(slug);
    const cnt = units.length;
    const isEmbed = document.documentElement.classList.contains('is-embedded');
    const xlFlag = document.documentElement.classList.contains('font-xl') ? '1' : '0';
    const rentHref = `../rentals.html?id=${encodeURIComponent(slug)}&lang=${encodeURIComponent(pageLang)}${isEmbed ? '&embed=1' : ''}&xl=${xlFlag}&v=46`;

    const txt = pageLang === 'vi' ? {
      heroHot: `🔑 Đang có ${cnt} căn cho thuê | Xem nhà thật →`,
      heroMatch: '🔑 Tìm thuê căn hộ tại dự án này',
      toc: cnt > 0 ? `🔑 Cho thuê (${cnt})` : '🔑 Thuê căn hộ',
      bannerTitle: cnt > 0
        ? `🏠 Bạn muốn thuê căn hộ「${cfg.pinText || slug}」? Hiện có ${cnt} căn thực tế sẵn sàng xem nhà!`
        : `🏠 Bạn đang tìm thuê căn hộ tại「${cfg.pinText || slug}」?`,
      bannerSub: cnt > 0
        ? 'Xem đầy đủ ảnh thật từng phòng, phí quản lý, điều kiện cọc & đặt lịch xem nhà ngay.'
        : 'Xem mức giá thuê thực tế theo loại căn và gửi nhu cầu để đội ngũ Giang Sơn tìm đúng căn phù hợp.',
      bannerBtn: cnt > 0 ? `🔑 Xem ${cnt} căn đang cho thuê →` : '🔑 Xem giá thuê & Đăng ký tìm căn →'
    } : pageLang === 'en' ? {
      heroHot: `🔑 ${cnt} Rental(s) Available | View Photos →`,
      heroMatch: '🔑 Rentals & Matching Inquiry',
      toc: cnt > 0 ? `🔑 For Rent (${cnt})` : '🔑 Rentals',
      bannerTitle: cnt > 0
        ? `🏠 Looking to rent at "${cfg.pinText || slug}"? ${cnt} verified unit(s) available now!`
        : `🏠 Looking to rent at "${cfg.pinText || slug}"?`,
      bannerSub: cnt > 0
        ? 'Inspect real interior photos, building management fees, lease terms & book a viewing.'
        : 'Check community rental rates and let Giang Son match upcoming landlord releases for you.',
      bannerBtn: cnt > 0 ? `🔑 View ${cnt} Available Rental(s) →` : '🔑 Check Rentals & Request Match →'
    } : pageLang === 'cn' ? {
      heroHot: `🔑 现有 ${cnt} 户出租中｜看实屋与租金 →`,
      heroMatch: '🔑 查询社区租房／预约找房',
      toc: cnt > 0 ? `🔑 现有出租 (${cnt})` : '🔑 社区租房',
      bannerTitle: cnt > 0
        ? `🏠 想直接承租「${cfg.pinText || slug}」吗？江山现有 ${cnt} 户实景房源开放预约！`
        : `🏠 想在「${cfg.pinText || slug}」找租房或委托配对吗？`,
      bannerSub: cnt > 0
        ? '查看多张室内实拍照片、管理费明细、押金租期与直接预约看房。'
        : '点击查看该社区真实月租行情，并一键请江山顾问为您配对最新待租户。',
      bannerBtn: cnt > 0 ? `🔑 查看 ${cnt} 户现成出租物件 →` : '🔑 查询社区租房／预约找房 →'
    } : {
      heroHot: `🔑 現有 ${cnt} 戶出租中｜看實屋與租金 →`,
      heroMatch: '🔑 查詢社區租屋／預約找房',
      toc: cnt > 0 ? `🔑 現有出租 (${cnt})` : '🔑 社區租屋',
      bannerTitle: cnt > 0
        ? `🏠 想直接承租「${cfg.pinText || slug}」嗎？江山現有 ${cnt} 戶實景房源開放預約！`
        : `🏠 想在「${cfg.pinText || slug}」找租屋或委託配對嗎？`,
      bannerSub: cnt > 0
        ? '查看多張室內實拍照片、管理費明細、押金租期與直接預約看房。'
        : '點擊查看該社區真實月租行情，並一鍵請江山顧問為您配對最新待租戶。',
      bannerBtn: cnt > 0 ? `🔑 查看 ${cnt} 戶現成出租物件 →` : '🔑 查詢社區租屋／預約找房 →'
    };

    // 1. Hero CTA Button
    const heroCtas = document.querySelector('.hero-ctas');
    if (heroCtas && !heroCtas.querySelector('.js-rental-entry')) {
      const a = document.createElement('a');
      a.href = rentHref;
      a.className = (cnt > 0 ? 'btn-primary-gold' : 'btn-outline-gold') + ' js-rental-entry';
      a.textContent = cnt > 0 ? txt.heroHot : txt.heroMatch;
      heroCtas.appendChild(a);
    }

    // 2. Top TOC Pill
    const tocInner = document.querySelector('.toc-inner');
    if (tocInner && !tocInner.querySelector('.js-rental-toc')) {
      const pill = document.createElement('a');
      pill.href = rentHref;
      pill.className = 'toc-pill js-rental-toc';
      pill.textContent = txt.toc;
      pill.style.cssText = cnt > 0
        ? 'background:linear-gradient(135deg,rgba(223,197,123,.22),rgba(201,155,70,.16));border-color:rgba(223,197,123,.65);color:#f3dea0;font-weight:700;'
        : 'border-color:rgba(223,197,123,.38);color:#dfc57b;';
      const pricePill = tocInner.querySelector('a[href="#sec-price"]');
      if (pricePill && pricePill.nextSibling) tocInner.insertBefore(pill, pricePill.nextSibling);
      else tocInner.appendChild(pill);
    }

    // 3. Rental Banner inside Price Section
    const secPrice = document.getElementById('sec-price');
    if (secPrice && !secPrice.querySelector('.js-rental-banner')) {
      const card = document.createElement('div');
      card.className = 'card js-rental-banner';
      card.style.cssText = 'margin:14px 0 18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;border-color:rgba(223,197,123,.5);background:linear-gradient(135deg,rgba(223,197,123,.12),rgba(14,23,45,.88));';
      card.innerHTML = `
        <div style="min-width:220px;flex:1;">
          <div style="font-size:1.02rem;font-weight:700;color:var(--gold-300);margin-bottom:4px;">${txt.bannerTitle}</div>
          <div style="font-size:0.84rem;color:var(--text-sub);line-height:1.5;">${txt.bannerSub}</div>
        </div>
        <a href="${rentHref}" class="${cnt > 0 ? 'btn-primary-gold' : 'btn-outline-gold'}" style="flex:none;">${txt.bannerBtn}</a>
      `;
      const cfHeading = secPrice.querySelector('.card');
      if (cfHeading) secPrice.insertBefore(card, cfHeading);
      else secPrice.appendChild(card);
    }
  }

  function getProjectShareUrl(slug) {
    let baseRoot = 'https://giangsonproperty.github.io/giangson/';
    try {
      if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
        baseRoot = new URL('../', window.location.href).href.split('?')[0];
      }
    } catch (_) {}
    const u = new URL(baseRoot);
    u.searchParams.set('project', slug || 'masteri-ct2');
    u.searchParams.set('lang', pageLang);
    u.searchParams.set('openExternalBrowser', '1');
    return u.toString();
  }

  function buildRichProjectShareText(pinText) {
    const docName = (document.title || '').split('｜')[0].trim();
    const h1El = document.querySelector('.hero h1');
    const titleTxt = (docName || pinText || (h1El ? h1El.textContent : '')).replace(/\s+/g, ' ').trim();
    const badges = Array.from(document.querySelectorAll('.hero-badges span'))
      .map((s) => (s.textContent || '').trim()).filter(Boolean).slice(0, 4).join('・');
    const metrics = Array.from(document.querySelectorAll('.hero-metric')).map((m) => {
      const k = (m.querySelector('small')?.textContent || '').trim();
      const v = (m.querySelector('strong')?.textContent || '').trim();
      return k && v ? `${k}：${v}` : v;
    }).filter(Boolean);
    const roomRows = Array.from(document.querySelectorAll('#price-tbody tr')).slice(0, 3).map((tr) => {
      const tds = tr.querySelectorAll('td');
      if (tds.length < 4) return '';
      const rName = (tds[0].textContent || '').trim();
      const rArea = (tds[1].textContent || '').trim();
      const rTot  = (tds[3].textContent || '').trim();
      return `  • ${rName}（${rArea}）：${rTot}`;
    }).filter(Boolean);

    if (pageLang === 'vi') {
      return [
        `🏢 【Bất Động Sản Giang Sơn｜Hồ Sơ Dự Án】`,
        `📌 Dự án: ${titleTxt}`,
        badges ? `✨ Nổi bật: ${badges}` : '',
        ...metrics.map((m) => `💎 ${m}`),
        roomRows.length ? '🛏️ Loại căn & Tổng giá tham khảo:' : '',
        ...roomRows,
        '',
        '👇 Nhấn xem mặt bằng, bảng giá & bản đồ chi tiết:'
      ].filter((x, i, a) => x !== '' || a[i - 1] !== '').join('\n');
    }
    if (pageLang === 'en') {
      return [
        `🏢 [Giang Son Property | HCMC Project Showcase]`,
        `📌 Project: ${titleTxt}`,
        badges ? `✨ Highlights: ${badges}` : '',
        ...metrics.map((m) => `💎 ${m}`),
        roomRows.length ? '🛏️ Layouts & Price Reference:' : '',
        ...roomRows,
        '',
        '👇 Tap to view floor plans, pricing & interactive map:'
      ].filter((x, i, a) => x !== '' || a[i - 1] !== '').join('\n');
    }
    const isCn = pageLang === 'cn';
    return [
      isCn ? `🏢 【越南江山不动产｜精选建案推荐】` : `🏢 【越南江山不動產｜精選建案推薦】`,
      `📌 建案：${titleTxt}`,
      badges ? (isCn ? `✨ 亮点：${badges}` : `✨ 亮點：${badges}`) : '',
      ...metrics.map((m) => `💎 ${m}`),
      roomRows.length ? (isCn ? '🛏️ 主力户型与参考总价：' : '🛏️ 主力房型與參考總價：') : '',
      ...roomRows,
      '',
      isCn ? '👇 点击查看完整户型图、行情价格与现况资讯：' : '👇 點擊查看完整戶型圖、行情價格與現況資訊：'
    ].filter((x, i, a) => x !== '' || a[i - 1] !== '').join('\n');
  }

  function injectProjectShareButtons(pinText) {
    const m = window.location.pathname.match(/\/([^\/]+)\.html$/i);
    let slug = m ? m[1] : '';
    if (slug === 'masteri-ct2') slug = 'masteri-ct2-flagship';
    if (!slug || slug === 'rentals') return;

    const urlStr = getProjectShareUrl(slug);
    const docName = (document.title || '').split('｜')[0].trim();
    const shareTitle = pageLang === 'vi'
      ? `[BĐS Giang Sơn] ${docName || pinText || slug}`
      : pageLang === 'en'
      ? `[Giang Son Property] ${docName || pinText || slug}`
      : `【越南江山不動產】${docName || pinText || slug}`;
    const btnLblHero = pageLang === 'vi' ? '🔗 Chia sẻ dự án' : pageLang === 'en' ? '🔗 Share Project' : (pageLang === 'cn' ? '🔗 分享此建案' : '🔗 分享此建案');
    const okMsg = pageLang === 'vi'
      ? '✅ Đã sao chép liên kết chia sẻ dự án!'
      : pageLang === 'en'
      ? '✅ Project share link copied!'
      : pageLang === 'cn'
      ? '✅ 已复制建案分享链接，可直接贴给客户！'
      : '✅ 已複製建案分享連結，可直接貼給客戶！';

    const onShareClick = () => {
      const shareText = buildRichProjectShareText(pinText);
      const fullCopy = `${shareText}\n${urlStr}`;
      if (navigator.share) {
        navigator.share({ title: shareTitle, text: shareText, url: urlStr }).catch((err) => {
          if (err && err.name !== 'AbortError') copyText(fullCopy, okMsg);
        });
      } else {
        copyText(fullCopy, okMsg);
      }
    };

    const heroCtas = document.querySelector('.hero-ctas');
    if (heroCtas && !heroCtas.querySelector('.js-share-proj')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-outline-gold js-share-proj';
      btn.textContent = btnLblHero;
      btn.addEventListener('click', onShareClick);
      heroCtas.appendChild(btn);
    }

    const consultActs = document.querySelector('.consult-actions');
    if (consultActs && !consultActs.querySelector('.js-share-proj')) {
      const btn2 = document.createElement('button');
      btn2.type = 'button';
      btn2.className = 'btn-outline-gold js-share-proj';
      btn2.textContent = btnLblHero;
      btn2.addEventListener('click', onShareClick);
      consultActs.appendChild(btn2);
    }
  }
  function injectRentalEntry(cfg) {
    try {
      const m = window.location.pathname.match(/\/([^\/]+)\.html$/i);
      const slug = m ? m[1] : '';
      if (!slug || slug === 'rentals') return;
      if (window.GS_RENTALS) {
        renderRentalWidgets(cfg, slug, window.GS_RENTALS);
        return;
      }
      const s = document.createElement('script');
      s.src = '../js/rentals-data.js?v=46';
      s.onload = () => { if (window.GS_RENTALS) renderRentalWidgets(cfg, slug, window.GS_RENTALS); };
      document.head.appendChild(s);
    } catch (_) {}
  }

  function applyStandaloneVi(pinText) {
    injectLangToggle();
    injectProjectShareButtons(pinText);
    if (!isVi) return;
    applyProjectViChrome({ pinText: pinText || '' });
    localizeTableBodyVi();
    localizeCfVi();
    const tbody = document.getElementById('price-tbody');
    if (tbody && typeof MutationObserver !== 'undefined') {
      const obs = new MutationObserver(() => {
        obs.disconnect();
        localizeTableBodyVi();
        obs.observe(tbody, { childList: true });
      });
      obs.observe(tbody, { childList: true });
    }
    const cfGrid = document.getElementById('cf-grid') || document.getElementById('cashflow-grid');
    if (cfGrid && typeof MutationObserver !== 'undefined') {
      const cObs = new MutationObserver(() => {
        cObs.disconnect();
        localizeCfVi();
        cObs.observe(cfGrid, { childList: true });
      });
      cObs.observe(cfGrid, { childList: true });
    }
  }

  return { initCommon, applyStandaloneVi, rates, fmtBillion, fmtMPerSqm, showToast, copyText, isVi };
})();
