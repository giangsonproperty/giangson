/**
 * 越南江山不動產 — 建案旗艦專頁共用互動核心 (project-shared.js v47)
 * 支援四語即時無縫切換（繁體中文 / 簡體中文 / English / Tiếng Việt）、字體同步、租屋入口與行動版卡片表格
 */
window.GSProjectShared = (function () {
  'use strict';

  const rates = { USD: 1, VND: 25450, TWD: 32.5 };
  let toastTimer = null;

  function normalizeLang(l) {
    const s = String(l || '').toLowerCase();
    return ['tw', 'cn', 'en', 'vi'].includes(s) ? s : 'tw';
  }

  function detectLang() {
    try {
      const qs = new URLSearchParams(window.location.search);
      const q = qs.get('lang');
      if (q) return normalizeLang(q);
      const saved = localStorage.getItem('gs_lang');
      if (saved) return normalizeLang(saved);
    } catch (_) {}
    return 'tw';
  }

  let currentLang = detectLang();
  let activeCfg = null;
  let activePinText = '';
  let origDocTitle = document.title || '';
  const origNodeText = new WeakMap();
  const origCapMap = new WeakMap();
  const poiDomRefs = [];
  let isApplyingDom = false;
  let domObserverStarted = false;

  function ensureFontForLang(lang) {
    document.documentElement.lang =
      lang === 'vi' ? 'vi' :
      lang === 'en' ? 'en' :
      lang === 'cn' ? 'zh-Hans' : 'zh-Hant';
    if (lang === 'vi' && !document.getElementById('gs-be-vietnam-font')) {
      try {
        const link = document.createElement('link');
        link.id = 'gs-be-vietnam-font';
        link.rel = 'stylesheet';
        link.href = 'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap';
        document.head.appendChild(link);
        const st = document.createElement('style');
        st.textContent = "html[lang='vi'] body, html[lang='vi'] button, html[lang='vi'] input, html[lang='vi'] select { font-family: 'Be Vietnam Pro', 'Segoe UI', system-ui, sans-serif; }";
        document.head.appendChild(st);
      } catch (_) {}
    }
  }

  let i18nLoading = false;
  const i18nWaiters = [];
  function ensureI18nDictLoaded(cb) {
    if (window.GS_PROJ_I18N) {
      if (cb) cb();
      return;
    }
    if (cb) i18nWaiters.push(cb);
    if (i18nLoading) return;
    i18nLoading = true;
    try {
      const s = document.createElement('script');
      s.src = '../js/project-i18n.js?v=60';
      s.onload = () => {
        i18nLoading = false;
        while (i18nWaiters.length) {
          const fn = i18nWaiters.shift();
          try { fn(); } catch (_) {}
        }
      };
      s.onerror = () => { i18nLoading = false; };
      document.head.appendChild(s);
    } catch (_) { i18nLoading = false; }
  }

  ensureFontForLang(currentLang);
  if (currentLang !== 'tw') ensureI18nDictLoaded();

  function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
  }

  function copyText(text, okMsg) {
    if (!text) return;
    const defOk = currentLang === 'vi' ? '✅ Đã sao chép! Hãy dán vào khung chat LINE.' : currentLang === 'en' ? '✅ Copied! Paste into LINE chat.' : (currentLang === 'cn' ? '✅ 已自动复制！开启 LINE 后直接粘贴发送即可' : '✅ 已自動複製！開啟 LINE 後直接貼上傳送即可');
    let syncOk = false;
    try {
      const prev = document.activeElement;
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none;';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      syncOk = Boolean(document.execCommand('copy'));
      document.body.removeChild(ta);
      if (prev && typeof prev.focus === 'function') {
        try { prev.focus({ preventScroll: true }); } catch (_) {}
      }
    } catch (_) {}
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    if (window.parent && window.parent !== window) {
      try { window.parent.postMessage({ type: 'GS_COPY_TEXT', text: text, toast: '' }, '*'); } catch (_) {}
    }
    showToast(okMsg || (syncOk ? defOk : defOk));
  }

  function getSmallCurrFlagSvg(code) {
    const st = 'width:15px;height:15px;border-radius:50%;vertical-align:-2.5px;margin-right:5px;border:1px solid rgba(255,255,255,.25);display:inline-block;';
    if (code === 'VND') return `<svg style="${st}" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="18" fill="#DA251D"/><polygon fill="#FFCD00" points="18,7.8 20.4,15.2 28.2,15.2 21.9,19.8 24.3,27.2 18,22.6 11.7,27.2 14.1,19.8 7.8,15.2 15.6,15.2"/></svg>`;
    if (code === 'TWD') return `<svg style="${st}" viewBox="0 0 36 36" aria-hidden="true"><defs><clipPath id="pf-tw"><circle cx="18" cy="18" r="18"/></clipPath></defs><g clip-path="url(#pf-tw)"><rect width="36" height="36" fill="#FE0000"/><rect width="19" height="19" fill="#000095"/><circle cx="10.2" cy="10.7" r="4.3" fill="#FFF"/><circle cx="10.2" cy="10.7" r="3.1" fill="#000095"/><circle cx="10.2" cy="10.7" r="2.3" fill="#FFF"/></g></svg>`;
    return `<svg style="${st}" viewBox="0 0 36 36" aria-hidden="true"><defs><clipPath id="pf-us"><circle cx="18" cy="18" r="18"/></clipPath></defs><g clip-path="url(#pf-us)"><rect width="36" height="36" fill="#FFF"/><rect y="0" width="36" height="4" fill="#B22234"/><rect y="8" width="36" height="4" fill="#B22234"/><rect y="16" width="36" height="4" fill="#B22234"/><rect y="24" width="36" height="4" fill="#B22234"/><rect y="32" width="36" height="4" fill="#B22234"/><rect width="19" height="19.5" fill="#3C3B6E"/><circle cx="6.5" cy="6.5" r="1.4" fill="#FFF"/><circle cx="12.5" cy="6.5" r="1.4" fill="#FFF"/><circle cx="9.5" cy="12" r="1.4" fill="#FFF"/></g></svg>`;
  }

  let lineAutoCopyBound = false;
  function bindUniversalProjectLineAutoCopy() {
    if (lineAutoCopyBound) return;
    lineAutoCopyBound = true;
    document.addEventListener('click', (e) => {
      const a = e.target && e.target.closest ? e.target.closest('a[href*="lin.ee"], a[href*="line.me"]') : null;
      if (!a || e.__gsAutoCopied) return;
      e.__gsAutoCopied = true;
      const docName = (document.title || '').split('｜')[0].split('|')[0].trim();
      const projTitle = docName || trStr(activePinText, currentLang) || 'HCMC Project';
      const btnTxt = (a.textContent || '').replace(/\s+/g, ' ').trim();
      let extra = '';
      if (btnTxt && !/LINE\s*(預約|预约|索取|官方|諮詢|咨询|Tư vấn|Đặt Lịch|Book|Consult|Inquire)/i.test(btnTxt)) {
        extra = `（${btnTxt.replace(/^💬\s*/, '')}）`;
      } else if (/詢問|询问|索取|Yêu cầu|Hỏi giỏ hàng|Request Full|Inquire Units/i.test(btnTxt)) {
        extra = `（${btnTxt.replace(/^💬\s*/, '')}）`;
      }
      let msg = '';
      if (currentLang === 'vi') {
        msg = `Xin chào BĐS Giang Sơn, tôi đang xem chuyên trang dự án「${projTitle}」${extra}, muốn nhận bảng giá, mặt bằng giỏ hàng mới nhất và đặt lịch xem nhà thực tế!`;
      } else if (currentLang === 'en') {
        msg = `Hi Giang Son Property, I am viewing "${projTitle}"${extra} on your website and would like the latest available units, pricing, and viewing schedule!`;
      } else if (currentLang === 'cn') {
        msg = `您好，我在越南江山不动产网站看到「${projTitle}」完整专页${extra}，想了解最新释出户型、实价行情与预约看房资讯！`;
      } else {
        msg = `您好，我在越南江山不動產網站看到「${projTitle}」完整專頁${extra}，想了解最新釋出戶型、實價行情與預約看房資訊！`;
      }
      copyText(msg);
    });
  }

  function buildGrabUrl(lat, lng, title) {
    const deep = `grab://open?screenType=BOOKING&dropOffLatitude=${lat}&dropOffLongitude=${lng}&dropOffTitle=${encodeURIComponent(title)}`;
    return `https://grab.onelink.me/2695613898?af_force_deeplink=true&af_web_dp=${encodeURIComponent('https://www.grab.com/vn/download/')}&af_dp=${encodeURIComponent(deep)}`;
  }

  function fmtNumLocale(n, comma) {
    const rounded = Math.round(n * 10) / 10;
    const str = Number.isInteger(rounded) ? String(rounded) : String(rounded);
    return comma ? str.replace('.', ',') : str;
  }

  // Note: Always returns normalized TW base format when project-i18n is active,
  // or directly formats in target lang when converting numbers dynamically.
  function fmtBillionRaw(billionVnd, curr, lang) {
    const vnd = billionVnd * 1e9;
    if (curr === 'VND') {
      if (lang === 'vi') return `${Number(billionVnd.toFixed(2)).toString().replace('.', ',')} Tỷ VNĐ`;
      if (lang === 'en') return `${Number(billionVnd.toFixed(2))}B VND`;
      const yi = Number((billionVnd * 10).toFixed(1));
      return lang === 'cn' ? `${yi} 亿越盾` : `${yi} 億越盾`;
    }
    const usd = vnd / rates.VND;
    if (curr === 'TWD') {
      if (lang === 'vi') return `~NT$ ${Number(((usd * rates.TWD) / 1e6).toFixed(2))} Tr`;
      if (lang === 'en') return `~NT$ ${Number(((usd * rates.TWD) / 1e6).toFixed(2))}M`;
      const twdWan = Math.round((usd * rates.TWD) / 10000);
      return lang === 'cn' ? `约 NT$ ${twdWan.toLocaleString()} 万` : `約 NT$ ${twdWan.toLocaleString()} 萬`;
    }
    if (lang === 'vi' || lang === 'en') return `~US$ ${Math.round(usd).toLocaleString()}`;
    return lang === 'cn'
      ? `约 US$ ${Number((usd / 10000).toFixed(1))} 万`
      : `約 US$ ${Number((usd / 10000).toFixed(1))} 萬`;
  }

  function fmtBillion(billionVnd, curr) {
    return fmtBillionRaw(billionVnd, curr, 'tw');
  }

  function fmtMPerSqmRaw(millionVnd, curr, lang) {
    const vnd = millionVnd * 1e6;
    if (curr === 'VND') {
      if (lang === 'vi') return `${Math.round(millionVnd)} Triệu VNĐ / m²`;
      if (lang === 'en') return `${Math.round(millionVnd)}M VND / m²`;
      const wanSqm = Math.round(millionVnd * 100);
      if (wanSqm >= 10000) {
        const yiVal = Number((wanSqm / 10000).toFixed(2));
        return lang === 'cn' ? `${yiVal} 亿越盾 / ㎡` : `${yiVal} 億越盾 / ㎡`;
      }
      return lang === 'cn'
        ? `${wanSqm.toLocaleString()} 万越盾 / ㎡`
        : `${wanSqm.toLocaleString()} 萬越盾 / ㎡`;
    }
    const usd = vnd / rates.VND;
    if (curr === 'TWD') {
      if (lang === 'vi' || lang === 'en') return `~NT$ ${Math.round(usd * rates.TWD).toLocaleString()} / m²`;
      return lang === 'cn'
        ? `约 NT$ ${Math.round((usd * rates.TWD) / 10000).toLocaleString()} 万 / ㎡`
        : `約 NT$ ${Math.round((usd * rates.TWD) / 10000).toLocaleString()} 萬 / ㎡`;
    }
    if (lang === 'vi' || lang === 'en') return `~US$ ${Math.round(usd).toLocaleString()} / m²`;
    return `約 US$ ${Math.round(usd).toLocaleString()} / ㎡`;
  }

  function fmtMPerSqm(millionVnd, curr) {
    return fmtMPerSqmRaw(millionVnd, curr, 'tw');
  }

  function fmtWanOrYiZh(numWan, isCn) {
    if (numWan >= 10000) return `${Number((numWan / 10000).toFixed(2))} ${isCn ? '亿' : '億'}`;
    return `${Math.round(numWan)} ${isCn ? '万' : '萬'}`;
  }

  function normalizeRentWanToYiZh(text, isCn) {
    if (!text) return text;
    let s = String(text);
    s = s.replace(/(\d+(?:\.\d+)?)\s*([–\-~～])\s*(\d+(?:\.\d+)?)\s*[萬万]((?:越盾|越南盾)?)/g, (_, a, sep, b, unit) => {
      const na = parseFloat(a), nb = parseFloat(b);
      if (na < 10000 && nb < 10000) return _;
      return `${fmtWanOrYiZh(na, isCn)} ${sep} ${fmtWanOrYiZh(nb, isCn)}${unit}`;
    });
    s = s.replace(/(\d+(?:\.\d+)?)\s*[萬万]((?:越盾|越南盾)?)/g, (_, a, unit) => {
      const na = parseFloat(a);
      if (na < 10000) return _;
      return `${fmtWanOrYiZh(na, isCn)}${unit}`;
    });
    return s;
  }

  // ===== Traditional -> Simplified / English / Vietnamese Core Translation =====
  function toSimplified(str) {
    if (!str || !/[\u4e00-\u9fff]/.test(str)) return str;
    const db = window.GS_PROJ_I18N;
    let s = String(str);
    if (db && Array.isArray(db.cnTerms)) {
      for (const [k, v] of db.cnTerms) {
        if (s.includes(k)) s = s.split(k).join(v);
      }
    }
    if (db && db.tc2sc) {
      let out = '';
      for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        out += db.tc2sc[ch] || ch;
      }
      s = out;
    }
    return s;
  }

  function convertDynamicCurrencyFallback(str, lang) {
    const isViMode = lang === 'vi';
    let s = String(str);
    // Currency ranges / numbers formatted dynamically (e.g. from live rates or CT2 custom script)
    s = s.replace(/[約≈]\s*NT\$\s*([\d,]+(?:\.\d+)?)\s*萬/g, (_, a) => {
      const wan = parseFloat(String(a).replace(/,/g, ''));
      const m = Number((wan / 100).toFixed(2));
      return isViMode ? `~NT$ ${String(m).replace('.', ',')} Tr` : `~NT$ ${m}M`;
    });
    s = s.replace(/[約≈]\s*US\$\s*([\d,]+(?:\.\d+)?)\s*萬\s*\/\s*㎡/g, (_, a) => {
      const wan = parseFloat(String(a).replace(/,/g, ''));
      return `~US$ ${Math.round(wan * 10000).toLocaleString()} / m²`;
    });
    s = s.replace(/[約≈]\s*US\$\s*([\d,]+(?:\.\d+)?)\s*萬/g, (_, a) => {
      const wan = parseFloat(String(a).replace(/,/g, ''));
      return `~US$ ${Math.round(wan * 10000).toLocaleString()}`;
    });
    s = s.replace(/(\d+(?:\.\d+)?)\s*[–\-~～]\s*(\d+(?:\.\d+)?)\s*萬(?:越盾|越南盾)?\s*\/\s*㎡/g, (_, a, b) => {
      return isViMode
        ? `${fmtNumLocale(parseFloat(a) / 100, true)} – ${fmtNumLocale(parseFloat(b) / 100, true)} Triệu VNĐ / m²`
        : `${fmtNumLocale(parseFloat(a) / 100, false)}–${fmtNumLocale(parseFloat(b) / 100, false)}M VND / m²`;
    });
    s = s.replace(/(\d+(?:\.\d+)?)\s*[–\-~～]\s*(\d+(?:\.\d+)?)\s*萬(?:越盾|越南盾)?/g, (_, a, b) => {
      return isViMode
        ? `${fmtNumLocale(parseFloat(a) / 100, true)} – ${fmtNumLocale(parseFloat(b) / 100, true)} Triệu VNĐ`
        : `${fmtNumLocale(parseFloat(a) / 100, false)}–${fmtNumLocale(parseFloat(b) / 100, false)}M VND`;
    });
    s = s.replace(/約?\s*(\d+(?:\.\d+)?)\s*萬(?:越盾|越南盾)?\s*\/\s*月/g, (_, a) => {
      return isViMode
        ? `~${fmtNumLocale(parseFloat(a) / 100, true)} Triệu VNĐ / tháng`
        : `~${fmtNumLocale(parseFloat(a) / 100, false)}M VND / mo`;
    });
    s = s.replace(/(\d+(?:\.\d+)?)\s*萬(?:越盾|越南盾)?\s*\/\s*㎡/g, (_, a) => {
      return isViMode
        ? `${fmtNumLocale(parseFloat(a) / 100, true)} Triệu VNĐ / m²`
        : `${fmtNumLocale(parseFloat(a) / 100, false)}M VND / m²`;
    });
    s = s.replace(/(\d+(?:\.\d+)?)\s*萬(?:越盾|越南盾)?/g, (_, a) => {
      return isViMode
        ? `${fmtNumLocale(parseFloat(a) / 100, true)} Triệu VNĐ`
        : `${fmtNumLocale(parseFloat(a) / 100, false)}M VND`;
    });
    s = s.replace(/年收約\s*(\d+(?:\.\d+)?)\s*億(?:越盾|越南盾)?/g, (_, a) => {
      const m = Math.round(parseFloat(a) * 100);
      if (isViMode) return m >= 1000 ? `Thu nhập năm ~${fmtNumLocale(m / 1000, true)} Tỷ VNĐ` : `Thu nhập năm ~${m} Triệu VNĐ`;
      return m >= 1000 ? `Annual rent ~${fmtNumLocale(m / 1000, false)}B VND` : `Annual rent ~${m}M VND`;
    });
    s = s.replace(/[（(]約\s*(\d+(?:\.\d+)?)\s*億[）)]/g, (_, a) => {
      return isViMode ? `(~${fmtNumLocale(parseFloat(a) / 10, true)} Tỷ)` : `(~${fmtNumLocale(parseFloat(a) / 10, false)}B)`;
    });
    s = s.replace(/(\d+(?:\.\d+)?)\s*億(?:越盾|越南盾)?/g, (_, a) => {
      return isViMode ? `${fmtNumLocale(parseFloat(a) / 10, true)} Tỷ VNĐ` : `${fmtNumLocale(parseFloat(a) / 10, false)}B VND`;
    });

    const tokenMap = isViMode ? [
      ['目前換算匯率參考：', 'Tỷ giá quy đổi tham khảo: '],
      ['預估淨投報參考（抓 20% 成本）', 'Tỷ suất ròng tham khảo (-20% chi phí)'],
      ['預估淨投報參考（扣 15% 稅費）', 'Tỷ suất ròng tham khảo (-15% chi phí)'],
      ['含空置、仲介、修繕與管理費參考', 'Đã gồm dự phòng trống phòng, môi giới, bảo trì & phí QL'],
      ['串聯 SOHO 餐飲商圈、City Park 與 King\'s College Wimbledon', 'Kết nối khu ẩm thực SOHO, City Park & trường quốc tế King\'s College Wimbledon'],
      ['位於北 Sala 核心 Lô 6.8，直面梅志壽大道並緊鄰國際商業大道與地下捷運站。以「Holistic Wellbeing Living 身心平衡生活」為核心，由 Ong & Ong／Thadidesign 設計、Central 營造承建。', 'Tọa lạc tại lõi Bắc Sala Lô 6.8, mặt tiền đại lộ Mai Chí Thọ, liền kề trục thương mại quốc tế và ga Metro ngầm. Thiết kế theo triết lý "Holistic Wellbeing Living" bởi Ong & Ong / Thadidesign, nhà thầu Central.'],
      ['坐落靜謐低密度的南 Sala 遊艇碼頭大道（Hoàng Thế Thiện），由 DP Consulting 規劃設計、Sol E&C 承建。全案僅 2 棟 11 層建築、限量', 'Tọa lạc trên đại lộ du thuyền Nam Sala yên tĩnh mật độ thấp (đường Hoàng Thế Thiện), thiết kế bởi DP Consulting, tổng thầu Sol E&C. Quy mô chỉ 2 tháp 11 tầng, giới hạn'],
      ['市場參考總價（階段參考）', 'Tổng giá thị trường (tham khảo)'],
      ['步驟 2・簽約前累計 30% 自備款', 'Bước 2 · Tự có 30% đến khi ký HĐMB'],
      ['步驟 3・其餘 70% 分期或貸款', 'Bước 3 · 70% còn lại trả góp / nhận nhà'],
      ['步驟 1・預約選戶訂金', 'Bước 1 · Tiền giữ chỗ chọn căn'],
      ['2027–2029 每年累計（20%）', 'Lũy kế mỗi năm 2027–2029 (20%)'],
      ['其餘 70% 分期／交屋款', '70% còn lại trả góp / nhận nhà'],
      ['THACO 0.2% 禮券價值', 'Giá trị Voucher THACO 0,2%'],
      ['可用於 EMART / THACO 體系', 'Dùng tại hệ thống EMART / THACO'],
      ['依據最新市場行情與實價整理', 'Tổng hợp theo dữ liệu giá thị trường mới nhất'],
      ['依現行市場租金行情推算', 'Ước tính theo giá thuê thị trường hiện hành'],
      ['實際依空置率與租約為準', 'Thực tế tùy tỷ lệ lấp đầy & hợp đồng thuê'],
      ['依鄰近富美興行情推算', 'Ước tính theo mặt bằng Phú Mỹ Hưng lân cận'],
      ['🔍 點擊放大檢視格局細節', '🔍 Nhấn để phóng to xem chi tiết mặt bằng'],
      ['🔍 點擊放大檢視細節', '🔍 Nhấn để phóng to xem chi tiết'],
      ['🔍 點擊放大細看格局', '🔍 Nhấn để phóng to xem mặt bằng'],
      ['🔍 點擊放大細看尺寸', '🔍 Nhấn để phóng to xem kích thước'],
      ['🧮 查看付款與自備款', '🧮 Xem tiến độ & Vốn tự có'],
      ['簽買賣合約 SPA（5%）', 'Ký HĐMB SPA (5%)'],
      ['2 個月後再付（5%）', 'Sau 2 tháng trả tiếp (5%)'],
      ['交屋累計自備（20%）', 'Lũy kế tự có đến nhận nhà (20%)'],
      ['每季輕鬆分期（5%）', 'Trả góp nhẹ mỗi quý (5%)'],
      ['（含交屋 10%）', ' (gồm 10% nhận nhà)'],
      ['（可退機制）', ' (có hoàn trả)'],
      ['守添車站 TOD & 國際金融中心', 'Siêu ga TOD Thủ Thiêm & Trung tâm tài chính quốc tế'],
      ['MARIS & LUCIS 雙 30 層水岸雙塔', 'Tháp đôi ven sông 30 tầng MARIS & LUCIS'],
      ['Vạn Hạnh Mall & 越南國寺', 'Vạn Hạnh Mall & Việt Nam Quốc Tự'],
      ['預估毛租金投報率', 'Tỷ suất thuê gộp ước tính'],
      ['參考含稅總價合計', 'Tổng giá tham khảo gồm thuế'],
      ['參考房屋總價（未稅）', 'Tổng giá căn hộ tham khảo (chưa VAT)'],
      ['預估前期 30% 自備款', 'Ước tính vốn tự có 30% ban đầu'],
      ['預估 30% 前期自備款', 'Ước tính vốn tự có 30% ban đầu'],
      ['預估 70% 分期／交屋款', 'Ước tính 70% trả góp / nhận nhà'],
      ['預估未稅房屋總價', 'Tổng giá dự kiến chưa VAT'],
      ['Keppel × Nomura 精工規劃', 'Thiết kế tinh hoa Keppel × Nomura'],
      ['THE LUCIS 官方 3D 格局', 'Mặt bằng 3D chính thức THE LUCIS'],
      ['HEALING GARDEN 療癒花園', 'Khu vườn trị liệu Healing Garden'],
      ['室內淨面積（NSA）', 'Diện tích thông thủy (NSA)'],
      ['權狀總面積（GSA）', 'Diện tích tim tường (GSA)'],
      ['參考總價（98M/㎡）', 'Giá tổng tham khảo (98 triệu/m²)'],
      ['參考總價（98M/m²）', 'Giá tổng tham khảo (98 triệu/m²)'],
      ['選快付方案 7% 回饋', 'Chọn thanh toán nhanh ưu đãi 7%'],
      ['省約 ', 'Tiết kiệm ~'],
      ['（分期繳至 2027/10）', ' (trả góp đến 10/2027)'],
      ['（分 9 期＋交屋尾款）', ' (chia 9 đợt + nhận nhà)'],
      ['2030 Q3 交屋款（25%）', 'Thanh toán nhận nhà Q3/2030 (25%)'],
      ['參考全現金總價', 'Tổng giá tiền mặt tham khảo'],
      ['市場預估月租金', 'Giá thuê dự kiến / tháng'],
      ['諮詢優先登記金', 'Tư vấn phí giữ chỗ ưu tiên'],
      ['參考未稅均價', 'Đơn giá TB tham khảo (chưa VAT)'],
      ['參考未稅總價', 'Tổng giá tham khảo (chưa VAT)'],
      ['對應樓層戶別', 'Tầng & Mã căn tương ứng'],
      ['單層配置比例', 'Mật độ mặt bằng tầng'],
      ['／每季', ' / quý'], ['／每年', ' / năm'],
      ['（4 款）', ' (4 mẫu)'], ['2 房標準', '2PN Tiêu chuẩn'], ['3 房標準', '3PN Tiêu chuẩn'], ['1 房標準', '1PN Tiêu chuẩn'], ['標準', 'Tiêu chuẩn'],
      ['預估', 'Ước tính'], ['專案評估', 'Liên hệ'], ['電洽評估', 'Liên hệ'], ['洽詢報價', 'Liên hệ báo giá'],
      ['套房 Studio', 'Studio'], ['套房', 'Studio'], ['1 房', '1PN'], ['2 房', '2PN'], ['3 房', '3PN'], ['4 房', '4PN'],
      [' / 年', ' / năm'], [' / 月', ' / tháng'], ['～', ' – '], ['㎡', 'm²'],
      ['匯率基準：', 'Tỷ giá tham khảo: ']
    ] : [
      ['目前換算匯率參考：', 'FX Ref: '],
      ['預估淨投報參考（抓 20% 成本）', 'Ref. Net Yield (-20% costs)'],
      ['預估淨投報參考（扣 15% 稅費）', 'Ref. Net Yield (-15% costs)'],
      ['含空置、仲介、修繕與管理費參考', 'Incl. est. vacancy, brokerage, maintenance & mgmt'],
      ['串聯 SOHO 餐飲商圈、City Park 與 King\'s College Wimbledon', 'Direct link to SOHO dining hub, City Park & King\'s College Wimbledon'],
      ['位於北 Sala 核心 Lô 6.8，直面梅志壽大道並緊鄰國際商業大道與地下捷運站。以「Holistic Wellbeing Living 身心平衡生活」為核心，由 Ong & Ong／Thadidesign 設計、Central 營造承建。', 'Located at North Sala Core Lot 6.8 facing Mai Chi Tho Blvd beside the International Commercial Boulevard and underground Metro station. Designed under "Holistic Wellbeing Living" by Ong & Ong / Thadidesign, built by Central.'],
      ['坐落靜謐低密度的南 Sala 遊艇碼頭大道（Hoàng Thế Thiện），由 DP Consulting 規劃設計、Sol E&C 承建。全案僅 2 棟 11 層建築、限量', 'Nestled on the quiet low-density South Sala Marina Boulevard (Hoang The Thien), planned by DP Consulting and built by Sol E&C. Features only two 11-story buildings with a limited'],
      ['市場參考總價（階段參考）', 'Ref. Market Price (Phased)'],
      ['步驟 2・簽約前累計 30% 自備款', 'Step 2 · 30% Cumul. up to SPA'],
      ['步驟 3・其餘 70% 分期或貸款', 'Step 3 · Remaining 70% Installments'],
      ['步驟 1・預約選戶訂金', 'Step 1 · Booking Deposit'],
      ['2027–2029 每年累計（20%）', '2027–2029 Annual Cumul. (20%)'],
      ['其餘 70% 分期／交屋款', 'Remaining 70% Installments / Handover'],
      ['THACO 0.2% 禮券價值', 'THACO 0.2% Voucher Value'],
      ['可用於 EMART / THACO 體系', 'Redeemable at EMART / THACO'],
      ['依據最新市場行情與實價整理', 'Compiled from latest market listings & transaction data'],
      ['依現行市場租金行情推算', 'Estimated from current market rental rates'],
      ['實際依空置率與租約為準', 'Actual return depends on occupancy & lease terms'],
      ['依鄰近富美興行情推算', 'Estimated from nearby Phu My Hung benchmarks'],
      ['🔍 點擊放大檢視格局細節', '🔍 Click to zoom floor plan details'],
      ['🔍 點擊放大檢視細節', '🔍 Click to zoom details'],
      ['🔍 點擊放大細看格局', '🔍 Click to zoom floor plan'],
      ['🔍 點擊放大細看尺寸', '🔍 Click to zoom dimensions'],
      ['🧮 查看付款與自備款', '🧮 View Payment & Equity Schedule'],
      ['簽買賣合約 SPA（5%）', 'SPA Signing (5%)'],
      ['2 個月後再付（5%）', '2 Months Later (5%)'],
      ['交屋累計自備（20%）', 'Cumul. Equity by Handover (20%)'],
      ['每季輕鬆分期（5%）', 'Light Quarterly Plan (5%)'],
      ['（含交屋 10%）', ' (incl. 10% handover)'],
      ['（可退機制）', ' (refundable)'],
      ['守添車站 TOD & 國際金融中心', 'Thu Thiem TOD Hub & International Financial Center'],
      ['MARIS & LUCIS 雙 30 層水岸雙塔', 'MARIS & LUCIS Dual 30-Story Waterfront Towers'],
      ['Vạn Hạnh Mall & 越南國寺', 'Van Hanh Mall & Viet Nam Quoc Tu Pagoda'],
      ['預估毛租金投報率', 'Est. Gross Yield'],
      ['參考含稅總價合計', 'Ref. Total (incl. tax)'],
      ['參考房屋總價（未稅）', 'Ref. Property Price (Excl. Tax)'],
      ['預估前期 30% 自備款', 'Est. 30% Initial Down Payment'],
      ['預估 30% 前期自備款', 'Est. 30% Initial Down Payment'],
      ['預估 70% 分期／交屋款', 'Est. 70% Installments / Handover'],
      ['預估未稅房屋總價', 'Est. Property Price (Excl. Tax)'],
      ['Keppel × Nomura 精工規劃', 'Keppel × Nomura Precision Masterplan'],
      ['THE LUCIS 官方 3D 格局', 'THE LUCIS Official 3D Layouts'],
      ['HEALING GARDEN 療癒花園', 'HEALING GARDEN'],
      ['室內淨面積（NSA）', 'Net Usable Area (NSA)'],
      ['權狀總面積（GSA）', 'Gross Strata Area (GSA)'],
      ['參考總價（98M/㎡）', 'Ref. Total Price (98M/m²)'],
      ['參考總價（98M/m²）', 'Ref. Total Price (98M/m²)'],
      ['選快付方案 7% 回饋', 'Fast-Pay 7% Rebate Plan'],
      ['省約 ', 'Save ~'],
      ['（分期繳至 2027/10）', ' (installments to Oct 2027)'],
      ['（分 9 期＋交屋尾款）', ' (9 installments + handover)'],
      ['2030 Q3 交屋款（25%）', '2030 Q3 Handover Balance (25%)'],
      ['參考全現金總價', 'Ref. Cash Total'],
      ['市場預估月租金', 'Est. Monthly Rent'],
      ['諮詢優先登記金', 'Inquire Priority Booking Deposit'],
      ['參考未稅均價', 'Ref. Avg Price (Excl. Tax)'],
      ['參考未稅總價', 'Ref. Total (Excl. Tax)'],
      ['對應樓層戶別', 'Floors & Units'],
      ['單層配置比例', 'Floor Density / Units'],
      ['／每季', ' / quarter'], ['／每年', ' / yr'],
      ['（4 款）', ' (4 layouts)'], ['2 房標準', '2BR Standard'], ['3 房標準', '3BR Standard'], ['1 房標準', '1BR Standard'], ['標準', 'Standard'],
      ['預估', 'Est.'], ['專案評估', 'Upon Request'], ['電洽評估', 'Upon Request'], ['洽詢報價', 'Inquire'],
      ['套房 Studio', 'Studio'], ['套房', 'Studio'], ['1 房', '1BR'], ['2 房', '2BR'], ['3 房', '3BR'], ['4 房', '4BR'],
      [' / 年', ' / yr'], [' / 月', ' / mo'], ['～', ' – '], ['㎡', 'm²'],
      ['匯率基準：', 'FX Ref: ']
    ];
    for (const [k, v] of tokenMap) {
      if (s.includes(k)) s = s.split(k).join(v);
    }
    s = s.replace(/(^|[\s（(])約\s+(?=\d|NT\$|US\$|VND)/g, '$1~');
    s = s.replace(/💬\s*索取\s*(.+?)\s*完整高清圖檔/, (_, x) => isViMode ? `💬 Yêu cầu bản vẽ HD (${x})` : `💬 Request Full HD Layouts (${x})`);
    s = s.replace(/💬\s*詢問\s*(.+?)\s*(?:最新餘戶|餘戶報價)/, (_, x) => isViMode ? `💬 Hỏi giỏ hàng & báo giá (${x})` : `💬 Inquire Units & Quotes (${x})`);
    return s;
  }

  function trStr(rawTw, lang) {
    if (!rawTw) return rawTw;
    const str = String(rawTw);
    if (lang === 'tw') return normalizeRentWanToYiZh(str, false);
    if (lang === 'cn') return toSimplified(normalizeRentWanToYiZh(str, true));
    if (!/[\u4e00-\u9fff]/.test(str)) return str;

    const m = str.match(/^(\s*)(.*?)(\s*)$/s);
    const lead = m ? m[1] : '';
    const core = m ? m[2] : str;
    const trail = m ? m[3] : '';
    const norm = core.replace(/\s+/g, ' ').trim();

    const db = window.GS_PROJ_I18N;
    if (db && db.dict) {
      const legacyTitleNorm = norm.includes('｜越南房地產・越南江山不動產')
        ? norm.replace('｜越南房地產・越南江山不動產', '｜越南江山不動產')
        : '';
      const pair = db.dict[norm] || db.dict[norm.replace(/&/g, '&amp;')] || (legacyTitleNorm && db.dict[legacyTitleNorm]);
      if (pair) {
        const hit = lang === 'en' ? pair[0] : pair[1];
        if (hit) return `${lead}${hit}${trail}`;
      }
    }
    // Partial fallback for dynamic strings like price cells / FX rates
    return `${lead}${convertDynamicCurrencyFallback(core, lang)}${trail}`;
  }

  // ===== Live DOM Tree Translator with Original Text Memory =====
  function shouldSkipNode(node) {
    const el = node.parentElement;
    if (!el) return true;
    const tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEXTAREA') return true;
    if (el.closest('.proj-lang-switch, .btn-font-proj, .gs-shared-ui, .leaflet-control-attribution')) return true;
    return false;
  }

  function needsBoundarySpace(node, targetText) {
    if ((currentLang !== 'en' && currentLang !== 'vi') || !targetText) return targetText;
    const p = node.parentElement;
    if (!p) return targetText;
    const tag = p.tagName;
    // Inline highlight boundary spacing between text & <strong> / <span> in prose
    const isInlineTextRun = (tag === 'P' || tag === 'LI' || tag === 'STRONG' || tag === 'EM' || tag === 'SPAN');
    if (!isInlineTextRun) return targetText;
    let res = targetText;
    const prev = node.previousSibling;
    const prevStr = prev ? (prev.textContent || '') : (p.previousSibling && tag === 'STRONG' ? (p.previousSibling.textContent || '') : '');
    if (prevStr && /[A-Za-zÀ-ỹ0-9)]$/.test(prevStr) && /^[A-Za-zÀ-ỹ0-9(]/.test(res)) {
      res = ' ' + res;
    }
    const next = node.nextSibling;
    const nextStr = next ? (next.textContent || '') : (p.nextSibling && tag === 'STRONG' ? (p.nextSibling.textContent || '') : '');
    if (nextStr && /[A-Za-zÀ-ỹ0-9)]$/.test(res) && /^[A-Za-zÀ-ỹ0-9(]/.test(nextStr)) {
      res = res + ' ';
    }
    return res;
  }

  function recordAndTranslateNode(node) {
    if (shouldSkipNode(node)) return;
    const cur = node.nodeValue || '';
    if (!origNodeText.has(node)) {
      if (!/[\u4e00-\u9fff]/.test(cur)) return;
      origNodeText.set(node, cur);
    }
    const orig = origNodeText.get(node);
    const target = needsBoundarySpace(node, trStr(orig, currentLang));
    if (cur !== target) node.nodeValue = target;
  }

  function translateSubtree(root) {
    if (!root) return;
    isApplyingDom = true;
    try {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      let n;
      while ((n = walker.nextNode())) {
        recordAndTranslateNode(n);
      }
      if (root.querySelectorAll) {
        root.querySelectorAll('[data-cap]').forEach((el) => {
          if (!origCapMap.has(el)) origCapMap.set(el, el.getAttribute('data-cap') || '');
          const origCap = origCapMap.get(el);
          if (origCap) el.setAttribute('data-cap', trStr(origCap, currentLang));
        });
      }
    } finally {
      isApplyingDom = false;
    }
  }

  function updateSharedUiStrings() {
    document.querySelectorAll('.proj-lang-switch button').forEach((b) => {
      b.classList.toggle('active', b.dataset.plang === currentLang);
    });
    const fb = document.querySelector('.btn-font-proj');
    if (fb) {
      const isXl = document.documentElement.classList.contains('font-xl');
      fb.textContent = isXl ? 'A-' : 'A+';
      fb.title = currentLang === 'vi' ? 'Cỡ chữ lớn' : currentLang === 'en' ? 'Large text' : (currentLang === 'cn' ? '放大字体' : '放大字體');
    }

    const slug = getSlug();
    const isEmbed = document.documentElement.classList.contains('is-embedded');
    const xlFlag = document.documentElement.classList.contains('font-xl') ? '1' : '0';
    const rentHref = `../rentals.html?id=${encodeURIComponent(slug)}&lang=${encodeURIComponent(currentLang)}${isEmbed ? '&embed=1' : ''}&xl=${xlFlag}&v=60`;

    const shareBtnLbl = currentLang === 'vi' ? '🔗 Chia sẻ dự án' : currentLang === 'en' ? '🔗 Share Project' : (currentLang === 'cn' ? '🔗 分享此楼盘' : '🔗 分享此建案');
    document.querySelectorAll('.js-share-proj').forEach((el) => { el.textContent = shareBtnLbl; });

    // Upgrade #price-curr-tabs flag emojis to crisp circular SVGs on Windows/Mac/Mobile
    const pTabLabels = {
      tw: { VND: '越南盾 VND', TWD: '新台幣 TWD', USD: '美元 USD' },
      cn: { VND: '越南盾 VND', TWD: '新台币 TWD', USD: '美元 USD' },
      en: { VND: 'VND', TWD: 'TWD', USD: 'USD' },
      vi: { VND: 'Việt Nam Đồng (VND)', TWD: 'Đài tệ (TWD)', USD: 'Đô la Mỹ (USD)' }
    }[currentLang] || { VND: '越南盾 VND', TWD: '新台幣 TWD', USD: '美元 USD' };
    document.querySelectorAll('#price-curr-tabs [data-pcurr]').forEach((btn) => {
      const c = btn.getAttribute('data-pcurr');
      if (c && pTabLabels[c]) {
        btn.classList.add('gs-shared-ui');
        btn.innerHTML = `${getSmallCurrFlagSvg(c)}<span>${pTabLabels[c]}</span>`;
      }
    });
    bindUniversalProjectLineAutoCopy();

    // Rental, Sale & Consignment widgets live strings (active on ALL 67 projects!)
    const db = window.GS_RENTALS;
    const sdb = window.GS_SALES;
    if (db && slug && slug !== 'rentals') {
      const cnt = db.getActiveByProject(slug).length;
      const saleCnt = sdb ? sdb.getActiveByProject(slug).length : 0;
      const isReady = db.isReadyProject(slug);
      const modeHint = saleCnt > 0 && cnt === 0 ? '&mode=sale' : (cnt === 0 && saleCnt === 0 && !isReady ? '&role=buyer' : '');
      const fullHref = `${rentHref}${modeHint}`;
      const pinTitle = trStr(activePinText || slug, currentLang);
      const rTxt = getRentalStrings(cnt, isReady, pinTitle, saleCnt);
      const heroR = document.querySelector('.js-rental-entry');
      if (heroR) {
        heroR.href = fullHref;
        heroR.className = ((cnt > 0 || saleCnt > 0) ? 'btn-primary-gold' : 'btn-outline-gold') + ' js-rental-entry gs-shared-ui';
        heroR.textContent = (cnt > 0 || saleCnt > 0) ? rTxt.heroHot : rTxt.heroMatch;
      }
      const tocR = document.querySelector('.js-rental-toc');
      if (tocR) { tocR.href = fullHref; tocR.textContent = rTxt.toc; }
      const ban = document.querySelector('.js-rental-banner');
      if (ban) {
        const tEl = ban.querySelector('.js-rb-title');
        const sEl = ban.querySelector('.js-rb-sub');
        const bEl = ban.querySelector('.js-rb-btn');
        if (tEl) tEl.textContent = rTxt.bannerTitle;
        if (sEl) sEl.textContent = rTxt.bannerSub;
        if (bEl) {
          bEl.href = fullHref;
          bEl.className = ((cnt > 0 || saleCnt > 0) ? 'btn-primary-gold' : 'btn-outline-gold') + ' js-rb-btn';
          bEl.textContent = rTxt.bannerBtn;
        }
      }
    }

    // Consult copy button dynamic fallback & labels
    if (origDocTitle) {
      document.title = trStr(origDocTitle, currentLang);
      if (isEmbed) {
        try { window.parent.postMessage({ type: 'GS_SET_TITLE', title: document.title }, '*'); } catch (_) {}
      }
    }
  }

  function applyLanguageAll() {
    ensureFontForLang(currentLang);
    if (!origDocTitle) origDocTitle = document.title || '';
    if (currentLang !== 'tw' && !window.GS_PROJ_I18N) {
      updateSharedUiStrings();
      ensureI18nDictLoaded(() => applyLanguageAll());
      return;
    }
    translateSubtree(document.body);
    updateSharedUiStrings();
  }

  function setLanguage(lang, skipPost) {
    const nl = normalizeLang(lang);
    currentLang = nl;
    try { localStorage.setItem('gs_lang', nl); } catch (_) {}
    try {
      const u = new URL(window.location.href);
      u.searchParams.set('lang', nl);
      window.history.replaceState({}, '', u.toString());
    } catch (_) {}
    if (!skipPost) {
      try { window.parent.postMessage({ type: 'GS_LANG_SYNC', lang: nl }, '*'); } catch (_) {}
    }
    applyLanguageAll();
  }

  function startDomObserver() {
    if (domObserverStarted || typeof MutationObserver === 'undefined' || !document.body) return;
    domObserverStarted = true;
    const obs = new MutationObserver((muts) => {
      if (isApplyingDom) return;
      isApplyingDom = true;
      try {
        for (const m of muts) {
          if (m.type === 'childList' && m.addedNodes) {
            m.addedNodes.forEach((n) => {
              if (n.nodeType === 3) recordAndTranslateNode(n);
              else if (n.nodeType === 1) translateSubtree(n);
            });
          } else if (m.type === 'characterData' && m.target) {
            recordAndTranslateNode(m.target);
          }
        }
      } finally {
        isApplyingDom = false;
      }
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  (function initProjListeners() {
    try {
      var qx = new URLSearchParams(window.location.search).get('xl');
      if (qx === '1' || (qx !== '0' && localStorage.getItem('gs_font_lg') === '1')) {
        document.documentElement.classList.add('font-xl');
      }
      window.addEventListener('message', function (e) {
        if (!e || !e.data) return;
        if (e.data.type === 'GS_SET_FONT') {
          document.documentElement.classList.toggle('font-xl', Boolean(e.data.large));
          try { localStorage.setItem('gs_font_lg', e.data.large ? '1' : '0'); } catch (_) {}
          var fb = document.querySelector('.btn-font-proj');
          if (fb) fb.textContent = e.data.large ? 'A-' : 'A+';
        } else if (e.data.type === 'GS_SET_LANG' && e.data.lang) {
          setLanguage(e.data.lang, true);
        }
      });
    } catch (_) {}
  })();

  function injectLangToggle() {
    const actions = document.querySelector('.header-actions');
    if (!actions) return;
    if (!actions.querySelector('.btn-font-proj')) {
      const fb = document.createElement('button');
      fb.type = 'button';
      fb.className = 'btn-back-map btn-font-proj gs-shared-ui';
      fb.textContent = document.documentElement.classList.contains('font-xl') ? 'A-' : 'A+';
      fb.style.cssText = 'border-color:rgba(223,197,123,.45);color:#dfc57b;font-weight:800;';
      fb.addEventListener('click', () => {
        const on = document.documentElement.classList.toggle('font-xl');
        fb.textContent = on ? 'A-' : 'A+';
        try { localStorage.setItem('gs_font_lg', on ? '1' : '0'); } catch (_) {}
        try { window.parent.postMessage({ type: 'GS_FONT_SYNC', large: on }, '*'); } catch (_) {}
      });
      actions.insertBefore(fb, actions.firstChild);
    }
    if (!actions.querySelector('.proj-lang-switch')) {
      const sw = document.createElement('div');
      sw.className = 'proj-lang-switch gs-shared-ui';
      sw.setAttribute('role', 'group');
      sw.setAttribute('aria-label', 'Language');
      [['tw', '繁'], ['cn', '简'], ['en', 'EN'], ['vi', 'VN']].forEach(([code, lbl]) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.plang = code;
        b.textContent = lbl;
        b.classList.toggle('active', currentLang === code);
        b.addEventListener('click', () => setLanguage(code, false));
        sw.appendChild(b);
      });
      actions.insertBefore(sw, actions.firstChild);
    }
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
          stampRows();
          obs.observe(tbody, { childList: true });
        });
        obs.observe(tbody, { childList: true });
      }
    });
  }

  function getSlug() {
    const m = window.location.pathname.match(/\/([^\/]+)\.html$/i);
    let slug = m ? m[1] : '';
    if (slug === 'masteri-ct2') slug = 'masteri-ct2-flagship';
    return slug;
  }

  function getRentalStrings(cnt, isReady, pinTitle, saleCnt = 0) {
    if (saleCnt > 0) {
      const both = cnt > 0;
      if (currentLang === 'vi') {
        return {
          heroHot: both ? `💎 ${saleCnt} căn bán · 🔑 ${cnt} căn thuê | Xem nhà thật →` : `💎 Đang có ${saleCnt} căn bán chuyển nhượng | Xem ảnh thật & Pháp lý →`,
          heroMatch: '',
          toc: both ? `💎 Bán (${saleCnt}) · 🔑 Thuê (${cnt})` : `💎 Đang bán (${saleCnt}) · Ký gửi`,
          bannerTitle: both
            ? `💎「${pinTitle}」đang có ${saleCnt} căn bán chuyển nhượng & ${cnt} căn cho thuê thực tế!`
            : `💎 Bạn muốn mua căn hộ「${pinTitle}」? Giang Sơn đang có ${saleCnt} căn thực tế bán chuyển nhượng (Suất người nước ngoài)!`,
          bannerSub: 'Hình ảnh thực tế 100%, minh bạch suất người nước ngoài SPA, bao thuế phí chuyển nhượng & khoản 5% nhận Sổ Hồng — hỗ trợ nhận ký gửi chủ nhà.',
          bannerBtn: both ? `💎 Xem ${saleCnt} căn bán & ${cnt} căn thuê →` : `💎 Xem ${saleCnt} căn đang bán chuyển nhượng →`
        };
      }
      if (currentLang === 'en') {
        return {
          heroHot: both ? `💎 ${saleCnt} For Sale · 🔑 ${cnt} For Rent | View Units →` : `💎 ${saleCnt} Verified Unit(s) For Sale (Foreign Quota) →`,
          heroMatch: '',
          toc: both ? `💎 Sale (${saleCnt}) · 🔑 Rent (${cnt})` : `💎 For Sale (${saleCnt}) · Consign`,
          bannerTitle: both
            ? `💎 "${pinTitle}" — ${saleCnt} verified unit(s) for sale & ${cnt} rental(s) available!`
            : `💎 Looking to buy at "${pinTitle}"? ${saleCnt} verified Foreign-Quota resale unit(s) available now!`,
          bannerSub: '100% real interior & view photos, transparent SPA foreign quota eligibility, transfer tax inclusion & remaining 5% Pink Book balance breakdown.',
          bannerBtn: both ? `💎 View ${saleCnt} Sale & ${cnt} Rental Unit(s) →` : `💎 View ${saleCnt} Verified Resale Unit(s) →`
        };
      }
      if (currentLang === 'cn') {
        return {
          heroHot: both ? `💎 ${saleCnt} 户出售・🔑 ${cnt} 户出租｜看实屋 →` : `💎 现有 ${saleCnt} 户实屋出售中（外国人配额）｜看实拍 →`,
          heroMatch: '',
          toc: both ? `💎 出售 (${saleCnt})・🔑 出租 (${cnt})` : `💎 现有出售 (${saleCnt})・租售委托`,
          bannerTitle: both
            ? `💎「${pinTitle}」现有 ${saleCnt} 户实屋出售 ＆ ${cnt} 户实屋出租开放预约！`
            : `💎 想直接入手「${pinTitle}」现成实屋吗？江山现有 ${saleCnt} 户稀有外国人配额实屋出售中！`,
          bannerSub: '100% 现场与阳台景观实拍、含税费过户费、95% 已缴与 5% 粉红书尾款结构透明公开；同页提供租售与业主委托服务。',
          bannerBtn: both ? `💎 查看 ${saleCnt} 户出售＆${cnt} 户出租 →` : `💎 查看 ${saleCnt} 户实屋出售详情 →`
        };
      }
      return {
        heroHot: both ? `💎 ${saleCnt} 戶出售・🔑 ${cnt} 戶出租｜看實屋 →` : `💎 現有 ${saleCnt} 戶實屋出售中（外國人配額）｜看實拍 →`,
        heroMatch: '',
        toc: both ? `💎 出售 (${saleCnt})・🔑 出租 (${cnt})` : `💎 現有出售 (${saleCnt})・租售委託`,
        bannerTitle: both
          ? `💎「${pinTitle}」現有 ${saleCnt} 戶實屋出售 ＆ ${cnt} 戶實屋出租開放預約！`
          : `💎 想直接入手「${pinTitle}」現成實屋嗎？江山現有 ${saleCnt} 戶稀有外國人配額實屋出售中！`,
        bannerSub: '100% 現場與陽台景觀實拍、含稅費過戶費、95% 已繳與 5% 粉紅書尾款結構透明公開；同頁提供租售與屋主委託服務。',
        bannerBtn: both ? `💎 查看 ${saleCnt} 戶出售＆${cnt} 戶出租 →` : `💎 查看 ${saleCnt} 戶實屋出售詳情 →`
      };
    }
    if (currentLang === 'vi') {
      if (!isReady && cnt === 0) {
        return {
          heroHot: '',
          heroMatch: '🤝 Mua bán chọn căn / Ký gửi chuyển nhượng & Cho thuê',
          toc: '🤝 Mua bán & Ký gửi',
          bannerTitle: `🤝 Bạn muốn mua căn hộ「${pinTitle}」hoặc chủ nhà cần ký gửi chuyển nhượng / quản lý cho thuê?`,
          bannerSub: 'Hỗ trợ trọn gói 4 nhu cầu: Người mua chọn căn suất ngoại giao · Chủ nhà ký gửi bán lại · Đặt trước quản lý cho thuê khi bàn giao.',
          bannerBtn: '🤝 Trung tâm Mua bán & Ký gửi chủ nhà →'
        };
      }
      return {
        heroHot: `🔑 Đang có ${cnt} căn cho thuê | Mua bán & Ký gửi →`,
        heroMatch: '🏠 Thuê & Mua bán căn hộ / Ký gửi chủ nhà',
        toc: cnt > 0 ? `🔑 Cho thuê (${cnt}) · Ký gửi` : '🏠 Thuê · Mua · Ký gửi',
        bannerTitle: cnt > 0
          ? `🏠「${pinTitle}」đang có ${cnt} căn thực tế cho thuê · Hỗ trợ mua chuyển nhượng & nhận ký gửi chủ nhà!`
          : `🏠 Bạn muốn Thuê, Mua căn hộ tại「${pinTitle}」hoặc có nhà cần Ký gửi cho thuê / bán lại?`,
        bannerSub: cnt > 0
          ? 'Xem ảnh thật từng phòng, phí quản lý & đặt lịch xem nhà; đồng thời hỗ trợ tìm mua căn suất người nước ngoài và nhận ký gửi cho thuê / bán lại.'
          : 'Chọn ngay 1 trong 4 vai trò: Tìm thuê · Tìm mua · Chủ nhà gửi cho thuê · Chủ nhà gửi bán lại để đội ngũ Giang Sơn hỗ trợ 1-1!',
        bannerBtn: cnt > 0 ? `🔑 Xem ${cnt} căn thật & Ký gửi mua bán →` : '🏠 Mở Trung tâm Thuê · Mua & Ký gửi →'
      };
    }
    if (currentLang === 'en') {
      if (!isReady && cnt === 0) {
        return {
          heroHot: '',
          heroMatch: '🤝 Buy / Resale Matching & Owner Consignment',
          toc: '🤝 Buy · Sell · Consign',
          bannerTitle: `🤝 Looking to buy at "${pinTitle}" or an owner wishing to consign for resale / handover leasing?`,
          bannerSub: 'Dedicated 4-role hub for Buyers (foreign quota & prime units), Resale Sellers, and Landlords planning post-handover property management.',
          bannerBtn: '🤝 Open Sales & Owner Consignment Hub →'
        };
      }
      return {
        heroHot: `🔑 ${cnt} Rental(s) Live | Buy, Rent & Owner Consign →`,
        heroMatch: '🏠 Rent / Buy Inquiry & Owner Consignment',
        toc: cnt > 0 ? `🔑 For Rent (${cnt}) · Consign` : '🏠 Rent · Buy · Consign',
        bannerTitle: cnt > 0
          ? `🏠 "${pinTitle}" — ${cnt} verified rental(s) available + Resale Buyer Matching & Owner Consignment!`
          : `🏠 Looking to Rent or Buy at "${pinTitle}", or an Owner with a unit to Lease / Sell?`,
        bannerSub: cnt > 0
          ? 'Inspect real photos, management fees & lease terms — plus 1-click matching for resale buyers and landlords/sellers consigning their property.'
          : 'Switch seamlessly between Tenant, Buyer, Landlord (Lease Out), and Seller (Resale) to connect 1-on-1 with Giang Son advisors.',
        bannerBtn: cnt > 0 ? `🔑 View ${cnt} Rental(s) & Consignment Hub →` : '🏠 Open Rent / Buy & Owner Hub →'
      };
    }
    if (currentLang === 'cn') {
      if (!isReady && cnt === 0) {
        return {
          heroHot: '',
          heroMatch: '🤝 预约选户买卖／业主委托转售・交房代管',
          toc: '🤝 买卖＆业主委托',
          bannerTitle: `🤝 想入手「${pinTitle}」外国人配额户，或已购业主想委托转售／预约交房代租？`,
          bannerSub: '涵盖「买家选户配对・已购业主合约转售估价・交房前预约软装代租代管」，江山团队全程法规把关。',
          bannerBtn: '🤝 前往买卖配对＆业主委托中心 →'
        };
      }
      return {
        heroHot: `🔑 现有 ${cnt} 户出租中｜租售＆业主委托 →`,
        heroMatch: '🏠 社区租售查询／业主委托（租房・买房・代租代售）',
        toc: cnt > 0 ? `🔑 现有出租 (${cnt})・租售委托` : '🏠 租售＆业主委托',
        bannerTitle: cnt > 0
          ? `🏠 想承租、购买「${pinTitle}」或有房想委托出租／出售吗？现有 ${cnt} 户实屋招租中！`
          : `🏠 想在「${pinTitle}」租房、买二手释出户，或有房想委托江山出租／出售？`,
        bannerSub: cnt > 0
          ? '查看多张室内实拍照片、物业费明细与租约重点；同页提供买家配对、房东免费实拍代租代管与业主转售估价委托。'
          : '一键切换「我要租房・我要买房・我有房要出租・我有房要出售」四大身份，由江山顾问一对一精准媒合！',
        bannerBtn: cnt > 0 ? `🔑 查看 ${cnt} 户实屋＆租售委托 →` : '🏠 前往社区租售＆业主委托中心 →'
      };
    }
    if (!isReady && cnt === 0) {
      return {
        heroHot: '',
        heroMatch: '🤝 預約選戶買賣／屋主委託轉售・交屋代管',
        toc: '🤝 買賣＆屋主委託',
        bannerTitle: `🤝 想入手「${pinTitle}」外國人配額戶，或已購屋主想委託轉售／預約交屋代租？`,
        bannerSub: '涵蓋「買家選戶配對・已購屋主合約轉售估價・交屋前預約軟裝代租代管」，江山團隊全程法規把關。',
        bannerBtn: '🤝 前往買賣配對＆屋主委託中心 →'
      };
    }
    return {
      heroHot: `🔑 現有 ${cnt} 戶出租中｜租售＆屋主委託 →`,
      heroMatch: '🏠 社區租售查詢／屋主委託（租屋・買房・代租代售）',
      toc: cnt > 0 ? `🔑 現有出租 (${cnt})・租售委託` : '🏠 租售＆屋主委託',
      bannerTitle: cnt > 0
        ? `🏠 想承租、購買「${pinTitle}」或有房想委託出租／出售嗎？現有 ${cnt} 戶實屋招租中！`
        : `🏠 想在「${pinTitle}」租屋、買二手釋出戶，或有房想委託江山出租／出售？`,
      bannerSub: cnt > 0
        ? '查看多張室內實拍照片、管理費明細與租約重點；同頁提供買家配對、房東免費實拍代租代管與屋主轉售估價委託。'
        : '一鍵切換「我要租房・我要買房・我有房要出租・我有房要出售」四大身分，由江山顧問一對一精準媒合！',
      bannerBtn: cnt > 0 ? `🔑 查看 ${cnt} 戶實屋＆租售委託 →` : '🏠 前往社區租售＆屋主委託中心 →'
    };
  }

  function renderRentalWidgets(cfg, slug, db) {
    if (!db || !slug || slug === 'rentals') return;
    const units = db.getActiveByProject(slug);
    const cnt = units.length;
    const saleCnt = window.GS_SALES ? window.GS_SALES.getActiveByProject(slug).length : 0;
    const hasActive = cnt > 0 || saleCnt > 0;
    const isReady = db.isReadyProject(slug);
    const isEmbed = document.documentElement.classList.contains('is-embedded');
    const xlFlag = document.documentElement.classList.contains('font-xl') ? '1' : '0';
    const modeHint = saleCnt > 0 && cnt === 0 ? '&mode=sale' : (cnt === 0 && saleCnt === 0 && !isReady ? '&role=buyer' : '');
    const rentHref = `../rentals.html?id=${encodeURIComponent(slug)}&lang=${encodeURIComponent(currentLang)}${isEmbed ? '&embed=1' : ''}&xl=${xlFlag}${modeHint}&v=60`;
    const txt = getRentalStrings(cnt, isReady, trStr((cfg && cfg.pinText) || activePinText || slug, currentLang), saleCnt);

    const heroCtas = document.querySelector('.hero-ctas, .hero-cta-row');
    if (heroCtas && !heroCtas.querySelector('.js-rental-entry')) {
      const a = document.createElement('a');
      a.href = rentHref;
      a.className = (hasActive ? 'btn-primary-gold' : 'btn-outline-gold') + ' js-rental-entry gs-shared-ui';
      a.textContent = hasActive ? txt.heroHot : txt.heroMatch;
      heroCtas.appendChild(a);
    }

    const tocInner = document.querySelector('.toc-inner');
    if (tocInner && !tocInner.querySelector('.js-rental-toc')) {
      const pill = document.createElement('a');
      pill.href = rentHref;
      pill.className = 'toc-pill js-rental-toc gs-shared-ui';
      pill.textContent = txt.toc;
      pill.style.cssText = hasActive
        ? 'background:linear-gradient(135deg,rgba(223,197,123,.22),rgba(201,155,70,.16));border-color:rgba(223,197,123,.65);color:#f3dea0;font-weight:700;'
        : 'border-color:rgba(223,197,123,.38);color:#dfc57b;';
      const pricePill = tocInner.querySelector('a[href="#sec-price"], a[href="#sec-pricing"], a[href="#sec-strategy"], a[href="#sec-policy"]');
      if (pricePill && pricePill.nextSibling) tocInner.insertBefore(pill, pricePill.nextSibling);
      else tocInner.appendChild(pill);
    }

    const secPrice = document.getElementById('sec-price')
      || document.getElementById('sec-pricing')
      || document.getElementById('sec-strategy')
      || document.getElementById('sec-policy')
      || document.querySelector('main section:last-of-type');
    if (secPrice && !secPrice.querySelector('.js-rental-banner')) {
      const card = document.createElement('div');
      card.className = 'card js-rental-banner gs-shared-ui';
      card.style.cssText = 'margin:16px 0 18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;border-color:rgba(223,197,123,.5);background:linear-gradient(135deg,rgba(223,197,123,.12),rgba(14,23,45,.88));';
      card.innerHTML = `
        <div style="min-width:220px;flex:1;">
          <div class="js-rb-title" style="font-size:1.02rem;font-weight:700;color:var(--gold-300);margin-bottom:4px;">${txt.bannerTitle}</div>
          <div class="js-rb-sub" style="font-size:0.84rem;color:var(--text-sub);line-height:1.5;">${txt.bannerSub}</div>
        </div>
        <a href="${rentHref}" class="${hasActive ? 'btn-primary-gold' : 'btn-outline-gold'} js-rb-btn" style="flex:none;">${txt.bannerBtn}</a>
      `;
      const cfHeading = secPrice.querySelector('.card');
      if (cfHeading && cfHeading.parentElement === secPrice) secPrice.insertBefore(card, cfHeading);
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
    u.searchParams.set('lang', currentLang);
    u.searchParams.set('openExternalBrowser', '1');
    return u.toString();
  }

  function buildRichProjectShareText(pinText) {
    const docName = (document.title || '').split('｜')[0].trim();
    const h1El = document.querySelector('.hero h1');
    const titleTxt = (docName || trStr(pinText, currentLang) || (h1El ? h1El.textContent : '')).replace(/\s+/g, ' ').trim();
    const badges = Array.from(document.querySelectorAll('.hero-badges span'))
      .map((s) => (s.textContent || '').trim()).filter(Boolean).slice(0, 4).join('・');
    const metrics = Array.from(document.querySelectorAll('.hero-metric, .hero-stat')).map((m) => {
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

    if (currentLang === 'vi') {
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
    if (currentLang === 'en') {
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
    const isCn = currentLang === 'cn';
    return [
      isCn ? `🏢 【越南江山不动产｜精选楼盘推荐】` : `🏢 【越南江山不動產｜精選建案推薦】`,
      `${isCn ? '📌 楼盘：' : '📌 建案：'}${titleTxt}`,
      badges ? (isCn ? `✨ 亮点：${badges}` : `✨ 亮點：${badges}`) : '',
      ...metrics.map((m) => `💎 ${m}`),
      roomRows.length ? (isCn ? '🛏️ 主力户型与参考总价：' : '🛏️ 主力房型與參考總價：') : '',
      ...roomRows,
      '',
      isCn ? '👇 点击查看完整户型图、行情价格与现况资讯：' : '👇 點擊查看完整戶型圖、行情價格與現況資訊：'
    ].filter((x, i, a) => x !== '' || a[i - 1] !== '').join('\n');
  }

  function injectProjectShareButtons(pinText) {
    const slug = getSlug();
    if (!slug || slug === 'rentals') return;
    const urlStr = getProjectShareUrl(slug);
    const docName = (document.title || '').split('｜')[0].trim();
    const shareTitle = currentLang === 'vi'
      ? `[BĐS Giang Sơn] ${docName || pinText || slug}`
      : currentLang === 'en'
      ? `[Giang Son Property] ${docName || pinText || slug}`
      : (currentLang === 'cn' ? `【越南江山不动产】${docName || pinText || slug}` : `【越南江山不動產】${docName || pinText || slug}`);
    const btnLblHero = currentLang === 'vi' ? '🔗 Chia sẻ dự án' : currentLang === 'en' ? '🔗 Share Project' : (currentLang === 'cn' ? '🔗 分享此楼盘' : '🔗 分享此建案');
    const okMsg = currentLang === 'vi'
      ? '✅ Đã sao chép liên kết chia sẻ dự án!'
      : currentLang === 'en'
      ? '✅ Project share link copied!'
      : currentLang === 'cn'
      ? '✅ 已复制楼盘分享链接，可直接发给客户！'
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

    const heroCtas = document.querySelector('.hero-ctas, .hero-cta-row');
    if (heroCtas && !heroCtas.querySelector('.js-share-proj')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-outline-gold js-share-proj gs-shared-ui';
      btn.textContent = btnLblHero;
      btn.addEventListener('click', onShareClick);
      heroCtas.appendChild(btn);
    }

    const consultActs = document.querySelector('.consult-actions');
    if (consultActs && !consultActs.querySelector('.js-share-proj')) {
      const btn2 = document.createElement('button');
      btn2.type = 'button';
      btn2.className = 'btn-outline-gold js-share-proj gs-shared-ui';
      btn2.textContent = btnLblHero;
      btn2.addEventListener('click', onShareClick);
      consultActs.appendChild(btn2);
    }
  }

  function injectRentalEntry(cfg) {
    try {
      const slug = getSlug();
      if (!slug || slug === 'rentals') return;
      const done = () => { if (window.GS_RENTALS) renderRentalWidgets(cfg, slug, window.GS_RENTALS); };
      const ensureSales = (next) => {
        if (window.GS_SALES) { next(); return; }
        const s2 = document.createElement('script');
        s2.src = '../js/sales-data.js?v=60';
        s2.onload = next;
        s2.onerror = next;
        document.head.appendChild(s2);
      };
      if (window.GS_RENTALS) {
        ensureSales(done);
        return;
      }
      const s = document.createElement('script');
      s.src = '../js/rentals-data.js?v=60';
      s.onload = () => ensureSales(done);
      document.head.appendChild(s);
    } catch (_) {}
  }

  function initCommon(cfg) {
    activeCfg = cfg;
    activePinText = cfg.pinText || '';
    injectLangToggle();
    enhanceMobileTables();
    applyLanguageAll();
    startDomObserver();
    setTimeout(applyLanguageAll, 0);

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
        }).addTo(lmap).bindPopup(() => `<strong>${trStr(ln.label, currentLang)}</strong>`);
      });

      (cfg.landmarks || []).forEach((lm) => {
        const cls = lm.type ? `pin-poi ${lm.type}` : 'pin-poi';
        const icon = L.divIcon({ className: '', html: `<div class="${cls}">${lm.label}</div>`, iconSize: [0, 0] });
        const marker = L.marker([lm.lat, lm.lng], { icon, zIndexOffset: 200 })
          .addTo(lmap)
          .bindPopup(() => `<strong>${trStr(lm.label, currentLang)}</strong>${lm.desc ? '<br>' + trStr(lm.desc, currentLang) : ''}`);
        poiDomRefs.push({ marker, lm });
      });

      const pinIcon = L.divIcon({
        className: '',
        html: `<div class="pin-gold">🏢 ${cfg.pinText}</div>`,
        iconSize: [0, 0]
      });
      L.marker([cfg.lat, cfg.lng], { icon: pinIcon, zIndexOffset: 600 }).addTo(lmap)
        .bindPopup(() => `<strong>${trStr(cfg.pinText, currentLang)}</strong><br>${trStr(cfg.pinSub || '', currentLang)}`);
      applyLanguageAll();
    }

    // 複製預約訊息
    const copyBtn = document.getElementById('btn-copy-inquiry');
    if (copyBtn && !copyBtn.dataset.inquiryBound) {
      copyBtn.dataset.inquiryBound = '1';
      copyBtn.addEventListener('click', () => {
        const pname = trStr(cfg.pinText || '', currentLang);
        const msg = currentLang === 'vi'
          ? `Xin chào BĐS Giang Sơn, tôi xem hồ sơ dự án「${pname}」trên website và muốn nhận bảng giá mới nhất, giỏ hàng & đặt lịch xem nhà.`
          : currentLang === 'en'
          ? `Hello Giang Son Property, I viewed "${pname}" on your website and would like the latest floor plans, price list, foreign quota details & viewing schedule.`
          : currentLang === 'cn'
          ? `您好，我在越南江山不动产网站看到「${pname}」完整专页，想索取最新户型价目表、外国人配额与预约看房资讯。`
          : (cfg.inquiryMsg || `您好，我在越南江山不動產網站看到「${cfg.pinText}」完整專頁，想索取最新戶型價目表、外國人配額與預約看房資訊。`);
        let finalMsg = msg;
        try {
          if (window.GSAnalytics && typeof window.GSAnalytics.getAttribution === 'function') {
            const attr = window.GSAnalytics.getAttribution();
            const tag = attr.utm_campaign || (attr.gclid ? 'GoogleAds' : (attr.fbclid ? 'MetaAds' : ''));
            if (tag) finalMsg += ` [Ref: ${tag}]`;
          }
        } catch (_) {}
        copyText(finalMsg);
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
    injectRentalEntry(cfg);

    fetch('https://open.er-api.com/v6/latest/USD')
      .then((r) => r.json())
      .then((j) => {
        if (j && j.result === 'success' && j.rates && j.rates.VND) {
          rates.VND = j.rates.VND;
          if (j.rates.TWD) rates.TWD = j.rates.TWD;
          if (typeof cfg.onRatesUpdate === 'function') cfg.onRatesUpdate(rates);
          setTimeout(applyLanguageAll, 0);
        }
      })
      .catch(() => {});

    const rescanZoom = bindLightbox();
    return {
      rates, rescanZoom, showToast, copyText, fmtBillion, fmtMPerSqm,
      get isVi() { return currentLang === 'vi'; },
      get lang() { return currentLang; },
      setLanguage,
      trStr
    };
  }

  function applyStandaloneVi(pinText) {
    activePinText = pinText || '';
    injectLangToggle();
    injectProjectShareButtons(pinText);
    injectRentalEntry({ pinText: activePinText });
    enhanceMobileTables();
    applyLanguageAll();
    startDomObserver();
    setTimeout(applyLanguageAll, 0);
  }

  return {
    initCommon, applyStandaloneVi, rates, fmtBillion, fmtMPerSqm, showToast, copyText,
    get isVi() { return currentLang === 'vi'; },
    setLanguage,
    trStr
  };
})();
