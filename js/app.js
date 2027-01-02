/**
 * 越南江山不動產 — 核心互動應用程式 (app.js)
 */
(function () {
  'use strict';

  const DATA = window.GS_DATA;
  const I18N = window.GS_I18N;
  const LAYERS_DATA = window.GS_MAP_LAYERS || null;
  const CURRENCIES = [
    { code: 'VND', decimals: 0 },
    { code: 'TWD', decimals: 0 },
    { code: 'CNY', decimals: 0 },
    { code: 'USD', decimals: 0 },
    { code: 'HKD', decimals: 0 }
  ];

  function getCurrencyFlagSvg(code, isSm) {
    const cls = isSm ? 'curr-flag-svg is-sm' : 'curr-flag-svg';
    if (code === 'VND') {
      return `<svg class="${cls}" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="18" fill="#DA251D"/><polygon fill="#FFCD00" points="18,7.8 20.4,15.2 28.2,15.2 21.9,19.8 24.3,27.2 18,22.6 11.7,27.2 14.1,19.8 7.8,15.2 15.6,15.2"/></svg>`;
    }
    if (code === 'TWD') {
      return `<svg class="${cls}" viewBox="0 0 36 36" aria-hidden="true"><defs><clipPath id="cf-tw"><circle cx="18" cy="18" r="18"/></clipPath></defs><g clip-path="url(#cf-tw)"><rect width="36" height="36" fill="#FE0000"/><rect width="19" height="19" fill="#000095"/><polygon fill="#FFF" points="10.2,4.2 11.4,7.6 14.5,5.6 13,8.9 16.5,9.5 13.5,11.4 15.8,14.2 12.2,13.6 12.2,17.2 10.2,14.3 8.2,17.2 8.2,13.6 4.6,14.2 6.9,11.4 3.9,9.5 7.4,8.9 5.9,5.6 9,7.6"/><circle cx="10.2" cy="10.7" r="3.4" fill="#000095"/><circle cx="10.2" cy="10.7" r="2.6" fill="#FFF"/></g></svg>`;
    }
    if (code === 'CNY') {
      return `<svg class="${cls}" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="18" fill="#EE1C25"/><polygon fill="#FFDE00" points="10.5,8.5 11.8,12.5 16,12.5 12.6,15 13.9,19 10.5,16.5 7.1,19 8.4,15 5,12.5 9.2,12.5"/><circle cx="18.8" cy="7.8" r="1.4" fill="#FFDE00"/><circle cx="21.6" cy="11.2" r="1.4" fill="#FFDE00"/><circle cx="21.4" cy="15.4" r="1.4" fill="#FFDE00"/><circle cx="18.6" cy="18.6" r="1.4" fill="#FFDE00"/></svg>`;
    }
    if (code === 'HKD') {
      return `<svg class="${cls}" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="18" fill="#DE2910"/><g fill="#FFF" transform="translate(18,18)"><ellipse cx="0" cy="-5.8" rx="2.4" ry="4.6" transform="rotate(0)"/><ellipse cx="0" cy="-5.8" rx="2.4" ry="4.6" transform="rotate(72)"/><ellipse cx="0" cy="-5.8" rx="2.4" ry="4.6" transform="rotate(144)"/><ellipse cx="0" cy="-5.8" rx="2.4" ry="4.6" transform="rotate(216)"/><ellipse cx="0" cy="-5.8" rx="2.4" ry="4.6" transform="rotate(288)"/></g><circle cx="18" cy="18" r="1.7" fill="#DE2910"/></svg>`;
    }
    return `<svg class="${cls}" viewBox="0 0 36 36" aria-hidden="true"><defs><clipPath id="cf-us"><circle cx="18" cy="18" r="18"/></clipPath></defs><g clip-path="url(#cf-us)"><rect width="36" height="36" fill="#FFF"/><rect y="0" width="36" height="4" fill="#B22234"/><rect y="8" width="36" height="4" fill="#B22234"/><rect y="16" width="36" height="4" fill="#B22234"/><rect y="24" width="36" height="4" fill="#B22234"/><rect y="32" width="36" height="4" fill="#B22234"/><rect width="19" height="19.5" fill="#3C3B6E"/><circle cx="5.5" cy="5.5" r="1.2" fill="#FFF"/><circle cx="10" cy="5.5" r="1.2" fill="#FFF"/><circle cx="14.5" cy="5.5" r="1.2" fill="#FFF"/><circle cx="7.8" cy="9.8" r="1.2" fill="#FFF"/><circle cx="12.2" cy="9.8" r="1.2" fill="#FFF"/><circle cx="5.5" cy="14" r="1.2" fill="#FFF"/><circle cx="10" cy="14" r="1.2" fill="#FFF"/><circle cx="14.5" cy="14" r="1.2" fill="#FFF"/></g></svg>`;
  }

  // 應用程式狀態
  const state = {
    lang: (function () {
      try {
        const ql = new URLSearchParams(window.location.search).get('lang');
        if (ql && ['tw', 'cn', 'en', 'vi'].includes(ql)) return ql;
      } catch (_) {}
      return localStorage.getItem('gs_lang') || 'tw';
    })(),
    activeTab: 'map',
    search: '',
    cityId: 'all',
    status: 'all',
    district: 'all',
    userLoc: null,
    mapTheme: localStorage.getItem('gs_map_theme') || 'dark',
    mobileListOpen: false,
    selectedProjectId: null,
    selectedZoneId: null,

    // 圖層開關狀態（預設全部開啟，讓客戶一眼看懂分郡、地標、捷運、高鐵與環線）
    layerVis: {
      zones: true,
      investmentZones: true,
      airports: true,
      metro1: true,
      metro2: true,
      metro4: true,
      'airport-rail': true,
      'cangio-hsr': true,
      ring2: true,
      ring3: true,
      ring4: true
    },

    // 匯率狀態（以 1 USD 為基準）
    rates: Object.assign({}, DATA.fallbackRatesPerUsd),
    rateSource: 'fallback', // 'live' | 'fallback' | 'custom'
    baseUsdAmount: 3000000000 / DATA.fallbackRatesPerUsd.VND, // 預設顯示 30 億越盾

    // 燈箱狀態
    lightboxImages: [],
    lightboxIndex: 0,

    // PWA 安裝事件
    deferredPrompt: null
  };

  // Leaflet 物件
  let map = null;
  let tileLayer = null;
  let markersLayer = null;
  let officeMarker = null;
  const projectMarkers = new Map();
  const overlayGroups = {};

  // DOM 輔助
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function t(path, vars) {
    const dict = I18N[state.lang] || I18N.tw;
    const val = path.split('.').reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : undefined), dict);
    if (typeof val !== 'string') return val;
    if (!vars) return val;
    return val.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : ''));
  }

  function fmtDeveloper(dev) {
    if (!dev) return '';
    if (state.lang === 'tw' || state.lang === 'cn') return dev;
    return String(dev)
      .replace(/富美興\s*×\s*日本三大地產（Daiwa・Nomura・Sumitomo）/g, 'Phú Mỹ Hưng × Daiwa · Nomura · Sumitomo')
      .replace(/[（(][^）)]*[\u4e00-\u9fff][^）)]*[）)]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }
  function Ltext(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    if (state.lang === 'vi') return obj.vi || obj.en || obj.tw || '';
    return obj[state.lang] || obj.tw || obj.en || '';
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2800);
  }

  function copyText(text, successMsg) {
    if (!text) return;
    const copiedSync = fallbackCopySync(text);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        if (successMsg) showToast(successMsg);
      }).catch(() => {
        if (copiedSync && successMsg) showToast(successMsg);
      });
      if (copiedSync && successMsg) showToast(successMsg);
    } else if (successMsg) {
      showToast(successMsg);
    }
  }

  function fallbackCopySync(text) {
    let ok = false;
    try {
      const prev = document.activeElement;
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none;';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      ok = Boolean(document.execCommand('copy'));
      document.body.removeChild(ta);
      if (prev && typeof prev.focus === 'function') {
        try { prev.focus({ preventScroll: true }); } catch (_) {}
      }
    } catch (_) {}
    return ok;
  }

  function getPublicBaseUrl() {
    try {
      if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
        return new URL('./', window.location.href).href.split('?')[0];
      }
    } catch (_) {}
    return 'https://giangsonproperty.github.io/giangson/';
  }

  function buildProjectSharePayload(p) {
    const pName = Ltext(p.name);
    const dist = Ltext(p.district);
    const dev = fmtDeveloper(p.developer);
    const ho = Ltext(p.handover);
    const ut = Ltext(p.unitTypes);
    const px = Ltext(p.pricePerSqmText);
    const tot = Ltext(p.totalPriceRangeText);
    const tags = (p.tags && (p.tags[state.lang] || (state.lang === 'vi' ? p.tags.en : null) || p.tags.tw) || []).slice(0, 4).join('・');
    const brand = Ltext(DATA.brand.name);

    if (state.lang === 'vi') {
      return {
        title: `[${brand}] ${pName}`,
        text: [
          `🏢 【${brand}｜Dự án nổi bật TP.HCM】`,
          `📌 Dự án: ${pName} (${dist})`,
          `🏗️ Chủ đầu tư: ${dev}`,
          `📅 Bàn giao: ${ho}`,
          `🛏️ Loại căn: ${ut} (${p.areaRangeText})`,
          `💰 Đơn giá tham khảo: ${px}`,
          `💎 Khoảng giá tổng: ${tot}`,
          tags ? `✨ Điểm nổi bật: ${tags}` : '',
          '',
          '👇 Nhấn xem mặt bằng, bảng giá & bản đồ chi tiết:'
        ].filter((x, i, a) => x !== '' || a[i - 1] !== '').join('\n')
      };
    }
    if (state.lang === 'en') {
      return {
        title: `[${brand}] ${pName}`,
        text: [
          `🏢 [${brand} | Curated HCMC Project]`,
          `📌 Project: ${pName} (${dist})`,
          `🏗️ Developer: ${dev}`,
          `📅 Handover: ${ho}`,
          `🛏️ Unit Types: ${ut} (${p.areaRangeText})`,
          `💰 Ref. Unit Price: ${px}`,
          `💎 Total Price Range: ${tot}`,
          tags ? `✨ Highlights: ${tags}` : '',
          '',
          '👇 Tap to view floor plans, pricing & interactive map:'
        ].filter((x, i, a) => x !== '' || a[i - 1] !== '').join('\n')
      };
    }
    const isCn = state.lang === 'cn';
    return {
      title: `【${brand}】${pName}`,
      text: [
        isCn ? `🏢 【${brand}｜胡志明精选项目】` : `🏢 【${brand}｜胡志明精選建案】`,
        isCn ? `📌 建案：${pName}（${dist}）` : `📌 建案：${pName}（${dist}）`,
        isCn ? `🏗️ 开发商：${dev}` : `🏗️ 開發商：${dev}`,
        isCn ? `📅 交房现况：${ho}` : `📅 交屋現況：${ho}`,
        isCn ? `🛏️ 房型与面积：${ut}（${p.areaRangeText}）` : `🛏️ 房型與面積：${ut}（${p.areaRangeText}）`,
        isCn ? `💰 参考单价：${px}` : `💰 參考單價：${px}`,
        isCn ? `💎 参考总价：${tot}` : `💎 參考總價：${tot}`,
        tags ? (isCn ? `✨ 亮点：${tags}` : `✨ 亮點：${tags}`) : '',
        '',
        isCn ? '👇 点击查看完整户型图、行情价格与现况资讯：' : '👇 點擊查看完整戶型圖、行情價格與現況資訊：'
      ].filter((x, i, a) => x !== '' || a[i - 1] !== '').join('\n')
    };
  }

  function fmtRentalWanOrYi(wan, isCn) {
    if (!wan) return '';
    if (wan >= 10000) return `${Number((wan / 10000).toFixed(2))} ${isCn ? '亿越盾 / 月' : '億越盾 / 月'}`;
    return `${Math.round(wan).toLocaleString()} ${isCn ? '万越盾 / 月' : '萬越盾 / 月'}`;
  }

  function buildRentalSharePayload(p, unitId) {
    const pName = Ltext(p.name).replace(/（[^）]*）/g, '').trim();
    const dist = Ltext(p.district);
    const brand = Ltext(DATA.brand.name);
    const db = window.GS_RENTALS;
    const units = db ? db.getActiveByProject(p.id) : [];
    const target = unitId ? units.find((u) => u.id === unitId) : (units.length === 1 ? units[0] : null);
    const meta = (db && db.communityMeta && db.communityMeta[p.id]) || {};
    const isCn = state.lang === 'cn';

    if (target) {
      const rentStr = target.rentWan
        ? (state.lang === 'vi' ? `${Number((target.rentWan / 100).toFixed(1))} Triệu VNĐ / tháng`
          : state.lang === 'en' ? `${Number((target.rentWan / 100).toFixed(1))}M VND / month`
          : fmtRentalWanOrYi(target.rentWan, isCn))
        : Ltext(target.rentText);
      const flrMap = {
        tw: { high: '高樓層', mid: '中樓層', low: '低樓層' },
        cn: { high: '高楼层', mid: '中楼层', low: '低楼层' },
        en: { high: 'High Floor', mid: 'Mid Floor', low: 'Low Floor' },
        vi: { high: 'Tầng cao', mid: 'Tầng trung', low: 'Tầng thấp' }
      }[state.lang] || { high: '高樓層', mid: '中樓層', low: '低樓層' };
      const flr = flrMap[target.floorTier] || '';

      if (state.lang === 'vi') {
        return {
          title: `[${brand}] Cho thuê ${pName} (${target.id})`,
          text: [
            `🔑 【${brand}｜Căn hộ thực tế đang cho thuê】`,
            `📌 Dự án: ${pName} (${dist}) · Mã ${target.id}`,
            `🏢 Khoảng tầng: ${flr} · ${Ltext(target.moveIn)}`,
            `🛏️ Loại căn: ${Ltext(target.roomType)}`,
            `📐 Diện tích: ${Ltext(target.areaSqm)}`,
            `💰 Giá thuê: ${rentStr} (${Ltext(target.mgmtFeeIncluded)})`,
            `🛋️ Nội thất: ${Ltext(target.furniture)}`,
            `📝 Điều kiện: ${Ltext(target.depositAndTerm)} · ${Ltext(target.petPolicy)} · ${Ltext(target.vatInvoice)}`,
            '',
            `👇 Nhấn xem ${target.photos.length} ảnh thực tế & đặt lịch xem nhà:`
          ].join('\n')
        };
      }
      if (state.lang === 'en') {
        return {
          title: `[${brand}] For Rent: ${pName} (${target.id})`,
          text: [
            `🔑 [${brand} | Curated Rental Listing]`,
            `📌 Project: ${pName} (${dist}) · Unit ${target.id}`,
            `🏢 Floor: ${flr} · ${Ltext(target.moveIn)}`,
            `🛏️ Layout: ${Ltext(target.roomType)}`,
            `📐 Area: ${Ltext(target.areaSqm)}`,
            `💰 Monthly Rent: ${rentStr} (${Ltext(target.mgmtFeeIncluded)})`,
            `🛋️ Furnishing: ${Ltext(target.furniture)}`,
            `📝 Terms: ${Ltext(target.depositAndTerm)} · ${Ltext(target.petPolicy)} · ${Ltext(target.vatInvoice)}`,
            '',
            `👇 Tap to view ${target.photos.length} actual photos & book a viewing:`
          ].join('\n')
        };
      }
      return {
        title: `【${brand}】${pName} 出租實屋（${target.id}）`,
        text: [
          isCn ? `🔑 【${brand}｜精选实屋出租】` : `🔑 【${brand}｜精選實屋出租】`,
          isCn ? `📌 建案：${pName}（${dist}）｜编号 ${target.id}` : `📌 建案：${pName}（${dist}）｜編號 ${target.id}`,
          `🏢 ${flr} · ${Ltext(target.moveIn)}`,
          isCn ? `🛏️ 房型：${Ltext(target.roomType)}` : `🛏️ 房型：${Ltext(target.roomType)}`,
          isCn ? `📐 面积：${Ltext(target.areaSqm)}` : `📐 面積：${Ltext(target.areaSqm)}`,
          isCn ? `💰 月租：${rentStr}（${Ltext(target.mgmtFeeIncluded)}）` : `💰 月租：${rentStr}（${Ltext(target.mgmtFeeIncluded)}）`,
          meta.mgmtFee ? (isCn ? `💡 管理费：${Ltext(meta.mgmtFee)}` : `💡 管理費：${Ltext(meta.mgmtFee)}`) : '',
          `🛋️ ${Ltext(target.furniture)}`,
          isCn ? `📝 条件：${Ltext(target.depositAndTerm)}・${Ltext(target.petPolicy)}・${Ltext(target.vatInvoice)}` : `📝 條件：${Ltext(target.depositAndTerm)}・${Ltext(target.petPolicy)}・${Ltext(target.vatInvoice)}`,
          '',
          isCn ? `👇 点击看 ${target.photos.length} 张实拍照片与预约看房：` : `👇 點擊看 ${target.photos.length} 張實拍照片與預約看房：`
        ].filter(Boolean).join('\n')
      };
    }

    // Multiple units or Option A community matching fallback
    const baseWan = Math.round((p.defaultCalcRentVnd || 28000000) / 1e4);
    const low = Math.round(baseWan * 0.85);
    const high = Math.round(baseWan * 1.2);
    const refRange = state.lang === 'vi'
      ? `~${Math.round(low / 100)} – ${Math.round(high / 100)} Triệu VNĐ / tháng`
      : state.lang === 'en'
      ? `Approx. ${Math.round(low / 100)}M – ${Math.round(high / 100)}M VND / mo`
      : `約 ${low >= 10000 ? Number((low / 10000).toFixed(2)) + (isCn ? ' 亿' : ' 億') : low + (isCn ? ' 万' : ' 萬')} – ${fmtRentalWanOrYi(high, isCn)}`;

    return {
      title: `【${brand}】${pName}`,
      text: state.lang === 'vi'
        ? `🔑 【${brand}｜Thông tin thuê căn hộ】\n📌 Dự án: ${pName} (${dist})\n💰 Giá thuê tham khảo: ${refRange}\n\n👇 Nhấn xem chi tiết & đăng ký tìm căn phù hợp:`
        : state.lang === 'en'
        ? `🔑 [${brand} | Community Rental Info]\n📌 Project: ${pName} (${dist})\n💰 Market Rent Ref.: ${refRange}\n\n👇 Tap to view rentals & request matching:`
        : `🔑 【${brand}｜${isCn ? '社区租房资讯' : '社區租屋資訊'}】\n📌 ${isCn ? '建案' : '建案'}：${pName}（${dist}）\n${units.length > 0 ? (isCn ? `🟢 现有 ${units.length} 户招租中` : `🟢 現有 ${units.length} 戶招租中`) : (isCn ? `💰 社区行情参考：${refRange}` : `💰 社區行情參考：${refRange}`)}\n\n👇 ${isCn ? '点击查看实拍照片、管理费与预约看房：' : '點擊查看實拍照片、管理費與預約看房：'}`
    };
  }

  function shareSiteItem(title, text, paramsObj) {
    const u = new URL(getPublicBaseUrl());
    Object.keys(paramsObj || {}).forEach((k) => {
      if (paramsObj[k]) u.searchParams.set(k, paramsObj[k]);
    });
    u.searchParams.set('lang', state.lang);
    u.searchParams.set('openExternalBrowser', '1');
    const urlStr = u.toString();
    const okMsg = state.lang === 'vi'
      ? '✅ Đã sao chép liên kết chia sẻ! Dán vào LINE/Zalo để gửi khách.'
      : state.lang === 'en'
      ? '✅ Share link copied — ready to paste!'
      : state.lang === 'cn'
      ? '✅ 已复制分享链接，可直接贴到 LINE 传给客户！'
      : '✅ 已複製分享連結，可直接貼到 LINE 傳給客戶！';
    const fullCopy = `${text}\n${urlStr}`;

    if (navigator.share) {
      navigator.share({ title: title, text: text, url: urlStr }).catch((err) => {
        if (err && err.name !== 'AbortError') copyText(fullCopy, okMsg);
      });
    } else {
      copyText(fullCopy, okMsg);
    }
  }

  // Grab 一鍵叫車深層連結（優先開啟 Grab App，未安裝自動導向官網下載）
  function buildGrabUrl(lat, lng, title) {
    const deepLink = `grab://open?screenType=BOOKING&dropOffLatitude=${lat}&dropOffLongitude=${lng}&dropOffTitle=${encodeURIComponent(title)}`;
    return `https://grab.onelink.me/2695613898?af_force_deeplink=true&af_web_dp=${encodeURIComponent('https://www.grab.com/vn/download/')}&af_dp=${encodeURIComponent(deepLink)}`;
  }

  // 兩點直線距離（公里）
  function haversineKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatVndShort(vnd) {
    if (state.lang === 'vi') {
      if (vnd >= 1e9) return `${Number((vnd / 1e9).toFixed(2)).toString().replace('.', ',')} tỷ`;
      return `${Math.round(vnd / 1e6)} triệu`;
    }
    if (state.lang === 'en') {
      return `${Math.round(vnd / 1e6)}M VND`;
    }
    const wan = Math.round(vnd / 1e4);
    if (wan >= 10000) {
      const yiUnit = state.lang === 'cn' ? '亿越盾' : '億越盾';
      return `${Number((wan / 10000).toFixed(2))} ${yiUnit}`;
    }
    const unit = state.lang === 'cn' ? '万越盾' : '萬越盾';
    return `${wan.toLocaleString()} ${unit}`;
  }

  // =========================================================================
  // 1. 初始化與語系套用
  // =========================================================================
  function isLargeFontActive() {
    return document.documentElement.classList.contains('font-xl');
  }

  function applyGlobalFont(isLarge, skipPost) {
    document.documentElement.classList.toggle('font-xl', Boolean(isLarge));
    try { localStorage.setItem('gs_font_lg', isLarge ? '1' : '0'); } catch (_) {}
    const btn = $('#global-font-btn');
    if (btn) {
      btn.classList.toggle('active', Boolean(isLarge));
      btn.setAttribute('aria-pressed', isLarge ? 'true' : 'false');
      btn.textContent = isLarge ? 'A-' : 'A+';
      btn.title = state.lang === 'vi'
        ? (isLarge ? 'Thu nhỏ cỡ chữ' : 'Phóng to chữ dễ đọc')
        : state.lang === 'en'
        ? (isLarge ? 'Reset font size' : 'Larger readable text')
        : state.lang === 'cn'
        ? (isLarge ? '恢复标准字体' : '放大字体（长辈友善）')
        : (isLarge ? '恢復標準字體' : '放大字體（長輩友善）');
    }
    if (!skipPost) {
      ['#modal-embed-frame', '#guide-ebook-frame'].forEach((sel) => {
        const ifr = $(sel);
        try {
          if (ifr && ifr.contentWindow) ifr.contentWindow.postMessage({ type: 'GS_SET_FONT', large: Boolean(isLarge) }, '*');
        } catch (_) {}
      });
    }
  }

  function bindGlobalFontToggle() {
    let wantLarge = false;
    try { wantLarge = localStorage.getItem('gs_font_lg') === '1'; } catch (_) {}
    applyGlobalFont(wantLarge, true);
    const btn = $('#global-font-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        applyGlobalFont(!isLargeFontActive());
      });
    }
    window.addEventListener('message', (e) => {
      if (e && e.data && e.data.type === 'GS_FONT_SYNC') {
        applyGlobalFont(Boolean(e.data.large), true);
      } else if (e && e.data && e.data.type === 'GS_OPEN_ROI_CUSTOM') {
        closeProjectModal();
        window._gsSwitchTab('roi');
        if (e.data.projectId) {
          state.selectedProjectId = e.data.projectId;
          const sel = $('#roi-project-select');
          if (sel) sel.value = e.data.projectId;
        }
        if (e.data.priceYi) {
          $('#roi-price').value = e.data.priceYi;
          $('#roi-price-range').value = Math.min(200, Math.max(15, e.data.priceYi));
        }
        if (e.data.area) $('#roi-area').value = e.data.area;
        if (e.data.rentWan) $('#roi-rent').value = e.data.rentWan;
        calculateRoi();
      }
    });
  }
  function init() {
    loadSavedRates();
    bindNavigation();
    bindGlobalFontToggle();
    bindLanguageSwitcher();
    bindMapControls();
    bindModalAndLightbox();
    bindRateEvents();
    bindRoiEvents();
    bindContactEvents();
    initPwaInstall();

    applyLanguage();
    try {
      initMap();
    } catch (e) {
      console.warn('Map init skipped:', e);
    }
    fetchLiveRates(false);

    // 若網址帶有 ?tab=xxx 或 ?project=xxx 參數，自動切換分頁或開啟指定建案
    try {
      const qs = new URLSearchParams(window.location.search);
      const tabParam = qs.get('tab');
      if (tabParam && $(`#view-${tabParam}`) && window._gsSwitchTab) {
        window._gsSwitchTab(tabParam);
      }
      if (tabParam === 'roi' && (qs.get('priceYi') || qs.get('area') || qs.get('rentWan'))) {
        if (qs.get('roiProj')) {
          state.selectedProjectId = qs.get('roiProj');
          const sel = $('#roi-project-select');
          if (sel) sel.value = state.selectedProjectId;
        }
        if (qs.get('priceYi')) {
          const py = parseFloat(qs.get('priceYi'));
          if (py > 0) {
            $('#roi-price').value = py;
            $('#roi-price-range').value = Math.min(200, Math.max(15, py));
          }
        }
        if (qs.get('area')) $('#roi-area').value = parseFloat(qs.get('area')) || 60;
        if (qs.get('rentWan')) $('#roi-rent').value = parseFloat(qs.get('rentWan')) || 1200;
        calculateRoi();
      }
      const statusParam = qs.get('status');
      if (statusParam && ['all', 'presale', 'construction', 'ready', 'rent', 'sale'].includes(statusParam)) {
        state.status = statusParam;
        renderStatusChips();
        renderProjectsAndMarkers();
        if ((statusParam === 'rent' || statusParam === 'sale') && map && typeof L !== 'undefined') {
          const rList = getFilteredProjects();
          if (rList.length > 1) {
            map.fitBounds(L.latLngBounds(rList.map((p) => [p.lat, p.lng])), { padding: [60, 60], maxZoom: 13.5 });
          } else if (rList.length === 1) {
            map.setView([rList[0].lat, rList[0].lng], 14);
          }
        }
      }
      const resolvePid = (raw) => {
        if (!raw) return '';
        const hit = DATA.projects.find((p) => p.id === raw || (p.detailPageUrl && p.detailPageUrl.includes(`/${raw}.html`)));
        return hit ? hit.id : '';
      };
      const salePid = resolvePid(qs.get('sale'));
      const rentPid = resolvePid(qs.get('rent'));
      const rentUnit = qs.get('unit') || '';
      const pid = resolvePid(qs.get('project'));
      if (salePid) {
        focusProjectOnMap(salePid);
        openSaleModal(salePid, rentUnit);
      } else if (rentPid) {
        const rp = DATA.projects.find((p) => p.id === rentPid);
        focusProjectOnMap(rentPid);
        const rUrl = `./rentals.html?id=${encodeURIComponent(rentPid)}${rentUnit ? `&unit=${encodeURIComponent(rentUnit)}` : ''}&embed=1`;
        openEmbeddedBrochure(rp, rUrl);
      } else if (pid) {
        focusProjectOnMap(pid);
        openProjectModal(pid);
      }
    } catch (_) {}

    // 淡出啟動畫面
    setTimeout(() => {
      $('#splash').classList.add('done');
    }, 350);
  }

  function applyLanguage() {
    document.documentElement.lang =
      state.lang === 'en' ? 'en' :
      state.lang === 'vi' ? 'vi' :
      state.lang === 'cn' ? 'zh-Hans' : 'zh-Hant';
    document.title = t('appTitle');

    $('#brand-name').textContent = Ltext(DATA.brand.name);
    $('#brand-tagline').textContent = Ltext(DATA.brand.tagline);
    const footerBrand = $('#contact-footer-brand');
    if (footerBrand) footerBrand.textContent = Ltext(DATA.brand.name);

    // 語系按鈕狀態
    $$('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });
    applyGlobalFont(isLargeFontActive(), true);

    // 所有靜態 data-i18n 元素
    $$('[data-i18n]').forEach((el) => {
      const val = t(el.dataset.i18n);
      if (typeof val === 'string') el.textContent = val;
    });

    $('#search-input').placeholder = t('map.searchPlaceholder');
    updateMapThemeButton();
    updateMobileToggleButton();

    renderCityChips();
    renderStatusChips();
    renderDistrictChips();
    renderProjectsAndMarkers();
    renderLayersPanel();
    renderMapOverlays();
    renderAboutSection();
    renderRateSection();
    renderRoiProjectPresets();
    calculateRoi();
    renderGuideSection();
    renderContactDynamic();

    const modalEl = $('#project-modal');
    if (modalEl && !modalEl.hidden) {
      const embedFrame = $('#modal-embed-frame');
      if (embedFrame) {
        const curSrc = embedFrame.getAttribute('src') || '';
        if (curSrc.includes('ebooks/')) {
          const eb = GS_EBOOKS.find((x) => curSrc.includes(x.url.replace(/^\.\//, '')) || (x.urlVi && curSrc.includes(x.urlVi.replace(/^\.\//, ''))));
          if (eb) openEbookModal(eb);
        } else {
          const backBtn = $('#modal-back-btn');
          const shareBtn = $('#modal-embed-share');
          const roiBtn = $('#modal-embed-roi');
          const titleEl = $('.modal-backbar .modal-back-title');
          if (backBtn) backBtn.textContent = `‹ ${state.lang === 'vi' ? 'Bản đồ' : state.lang === 'en' ? 'Back' : (state.lang === 'cn' ? '返回地图' : '返回地圖')}`;
          if (shareBtn) shareBtn.textContent = `🔗 ${state.lang === 'vi' ? 'Chia sẻ' : state.lang === 'en' ? 'Share' : '分享'}`;
          if (roiBtn) roiBtn.textContent = `🧮 ${state.lang === 'vi' ? 'ROI' : state.lang === 'en' ? 'ROI' : (state.lang === 'cn' ? '投报' : '投報')}`;
          if (titleEl && state.selectedProjectId) {
            const sp = DATA.projects.find((x) => x.id === state.selectedProjectId);
            if (sp) titleEl.textContent = Ltext(sp.name);
          }
          try { if (embedFrame.contentWindow) embedFrame.contentWindow.postMessage({ type: 'GS_SET_LANG', lang: state.lang }, '*'); } catch (_) {}
        }
      } else if (state.selectedProjectId) {
        openProjectModal(state.selectedProjectId);
      }
    }
  }

  function bindLanguageSwitcher() {
    $$('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lang = btn.dataset.lang;
        localStorage.setItem('gs_lang', state.lang);
        applyLanguage();
      });
    });
  }

  // =========================================================================
  // 2. 分頁導覽切換
  // =========================================================================
  function bindNavigation() {
    const switchTab = (tabName) => {
      // 切換任何分頁時自動關閉建案詳情視窗與圖片燈箱，確保隨時能順暢切頁
      closeProjectModal();
      const lb = $('#lightbox');
      if (lb) lb.hidden = true;

      state.activeTab = tabName;
      $$('.view').forEach((v) => {
        const isTarget = v.id === `view-${tabName}`;
        v.hidden = !isTarget;
        v.classList.toggle('active', isTarget);
      });
      $$('.nav-pill, .tab-item').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
      });
      if (tabName === 'map' && map) {
        setTimeout(() => map.invalidateSize(), 60);
      }
      if (tabName === 'roi') {
        calculateRoi();
      }
    };

    $$('.nav-pill, .tab-item').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    $('#brand-home').addEventListener('click', () => switchTab('map'));

    window._gsSwitchTab = switchTab;
  }

  // =========================================================================
  // 3. 互動公寓地圖（Leaflet + CARTO Dark/Light）
  // =========================================================================
  function initMap() {
    if (typeof L === 'undefined') {
      const mapEl = $('#map');
      if (mapEl) {
        const mapErr = state.lang === 'vi'
          ? 'Đang tải bản đồ, vui lòng kiểm tra kết nối mạng hoặc mở bằng trình duyệt.'
          : state.lang === 'en'
          ? 'Loading map tiles. Please check your internet connection.'
          : '地圖圖磚載入中，請確認網路連線或透過正式網址開啟。';
        mapEl.innerHTML = `<div style="height:100%;display:grid;place-items:center;padding:24px;text-align:center;color:#b4bdd6;"><div><div style="font-size:2rem;margin-bottom:8px;">🗺️</div><div>${mapErr}</div></div></div>`;
      }
      return;
    }
    const isMobile = window.innerWidth <= 920;
    map = L.map('map', {
      center: isMobile ? [10.75, 106.80] : [10.755, 106.805],
      zoom: isMobile ? 9.5 : 10,
      zoomSnap: 0.5,
      zoomControl: true
    });
    map.zoomControl.setPosition('bottomleft');

    applyMapTiles();
    markersLayer = L.layerGroup().addTo(map);
    renderMapOverlays();
    renderOfficeMarker();
    renderProjectsAndMarkers();

    // 縮放時自動控制重點重劃區標籤與建案智慧分群聚合（避免遠景擠成一團）
    map.on('zoomend', () => {
      updateInvestmentZoneLabels();
      renderMapMarkersOnly(getFilteredProjects());
    });
    updateInvestmentZoneLabels();
  }

  function updateInvestmentZoneLabels() {
    if (!map) return;
    const showLabels = map.getZoom() >= 12.5;
    $$('.iz-label-wrap').forEach((el) => {
      el.style.display = showLabels ? '' : 'none';
    });
  }

  // =========================================================================
  // 3B. 胡志明分郡邊界、隆城機場、捷運規劃、二三四環線圖層
  // =========================================================================
  function getProjectCountForZone(zone) {
    return DATA.projects.filter((p) => {
      if (p.zoneId && p.zoneId === zone.id) return true;
      const pDist = Ltext(p.district).replace(/\s+/g, '');
      const zName = Ltext(zone.name).replace(/\s+/g, '');
      return pDist && zName && (pDist === zName || pDist.includes(zName) || zName.includes(pDist));
    }).length;
  }

  function clearOverlayGroup(key) {
    if (overlayGroups[key] && map) {
      map.removeLayer(overlayGroups[key]);
    }
    delete overlayGroups[key];
  }

  function renderMapOverlays() {
    if (!map || !LAYERS_DATA) return;

    // 1. 行政區分郡色塊與標籤（含平陽、同奈）
    clearOverlayGroup('zones');
    if (state.layerVis.zones) {
      const grp = L.layerGroup();
      LAYERS_DATA.zones.forEach((zone) => {
        const count = getProjectCountForZone(zone);
        const isSelected = state.selectedZoneId === zone.id;
        const fillOpacity = zone.isProvince ? (isSelected ? 0.22 : 0.1) : (isSelected ? 0.36 : 0.2);
        const weight = isSelected ? 2.8 : (zone.isProvince ? 1.6 : 1.5);

        const poly = L.polygon(zone.polygons, {
          color: zone.color,
          weight: weight,
          opacity: zone.isProvince ? 0.72 : 0.88,
          fillColor: zone.color,
          fillOpacity: fillOpacity,
          dashArray: zone.isProvince ? '6 4' : null
        }).addTo(grp);

        const onZoneClick = () => {
          const zLabel = Ltext(zone.name);
          if (state.selectedZoneId === zone.id) {
            state.selectedZoneId = null;
            state.district = 'all';
          } else {
            state.selectedZoneId = zone.id;
            state.cityId = 'hcmc';
            state.district = zLabel;
            if (poly.getBounds) {
              map.fitBounds(poly.getBounds(), { padding: [45, 45], maxZoom: 13 });
            }
            showToast(t('map.zoneFilterOn', { name: zLabel }));
          }
          renderCityChips();
          renderDistrictChips();
          renderProjectsAndMarkers();
          renderMapOverlays();
        };

        poly.on('click', onZoneClick);

        // 郡別文字與建案數量標章
        const badgeHtml = count > 0 ? `<span class="zone-label-count" style="--zc:${zone.color}">${count}</span>` : '';
        const lblIcon = L.divIcon({
          className: 'zone-label-wrap',
          html: `<div class="zone-label ${zone.isProvince ? 'is-province' : ''}"><span class="zone-label-name">${Ltext(zone.name)}</span>${badgeHtml}</div>`,
          iconSize: [0, 0]
        });
        const lblMarker = L.marker(zone.label, { icon: lblIcon, interactive: true }).addTo(grp);
        lblMarker.on('click', onZoneClick);
      });
      grp.addTo(map);
      overlayGroups.zones = grp;
    }

    // 1B. 九大重點重劃區與核心腹地分布圖（富美興、VGP、高科技園區、VCP、VGR、Global City、守添IFC、守添TOD、草田）
    clearOverlayGroup('investmentZones');
    if (state.layerVis.investmentZones && LAYERS_DATA.investmentZones) {
      const grp = L.layerGroup();
      LAYERS_DATA.investmentZones.forEach((iz) => {
        const poly = L.polygon(iz.polygons, {
          color: iz.color,
          weight: 2.4,
          opacity: 0.95,
          fillColor: iz.color,
          fillOpacity: 0.34
        }).addTo(grp);

        const popupHtml = `
          <div class="popup-card">
            <h4>💎 ${Ltext(iz.name)}</h4>
            <p style="color:var(--gold-300);font-weight:700;margin-bottom:5px;">${Ltext(iz.district)} ・ ${Ltext(iz.area)}</p>
            <p>${Ltext(iz.desc)}</p>
          </div>
        `;
        poly.bindPopup(popupHtml);
        poly.bindTooltip(`💎 ${Ltext(iz.name)}`, { sticky: true });

        const shortMapName = Ltext(iz.shortName || iz.name);
        const lblIcon = L.divIcon({
          className: 'iz-label-wrap',
          html: `<div class="iz-label" style="--izc:${iz.color}"><i></i><span>${shortMapName}</span></div>`,
          iconSize: [0, 0]
        });
        L.marker(iz.label, { icon: lblIcon, zIndexOffset: 420 })
          .bindPopup(popupHtml)
          .addTo(grp);
      });
      grp.addTo(map);
      overlayGroups.investmentZones = grp;
      setTimeout(() => updateInvestmentZoneLabels(), 0);
    }

    // 2. 胡志明二環線、三環線、四環線（依 OSM 真實多段道路繪製）
    (LAYERS_DATA.ringRoads || []).forEach((ring) => {
      clearOverlayGroup(ring.id);
      if (!state.layerVis[ring.id]) return;
      const grp = L.layerGroup();

      const segs = ring.segments || (ring.path ? [ring.path] : []);
      const line = L.polyline(segs, {
        color: ring.color,
        weight: ring.id === 'ring4' ? 3 : 3.5,
        opacity: 0.9,
        dashArray: ring.dashed ? '9 6' : null
      }).addTo(grp);

      line.bindPopup(`
        <div class="popup-card">
          <h4>🛣️ ${Ltext(ring.name)}</h4>
          <p>${Ltext(ring.desc)}</p>
        </div>
      `);

      const shortTag = ring.id === 'ring2' ? '二環線' : ring.id === 'ring3' ? '三環線' : '四環線';
      const shortTagEn = ring.id === 'ring2' ? 'Ring 2' : ring.id === 'ring3' ? 'Ring 3' : 'Ring 4';
      const shortTagVi = ring.id === 'ring2' ? 'Vành đai 2' : ring.id === 'ring3' ? 'Vành đai 3' : 'Vành đai 4';
      const tagText = state.lang === 'vi' ? shortTagVi : (state.lang === 'en' ? shortTagEn : (state.lang === 'cn' ? shortTag.replace('環', '环').replace('線', '线') : shortTag));
      (ring.badges || []).forEach((pt) => {
        const badgeIcon = L.divIcon({
          className: 'route-badge-wrap',
          html: `<span class="route-badge" style="--rc:${ring.color}">${tagText}</span>`,
          iconSize: [0, 0]
        });
        L.marker(pt, { icon: badgeIcon, interactive: false }).addTo(grp);
      });

      grp.addTo(map);
      overlayGroups[ring.id] = grp;
    });

    // 3. 捷運 1/2 號線、守添－隆城機場捷運、檳城－芹蒢高鐵（依 OSM 真實軌道繪製）
    (LAYERS_DATA.metroLines || []).forEach((lineObj) => {
      clearOverlayGroup(lineObj.id);
      if (!state.layerVis[lineObj.id]) return;
      const grp = L.layerGroup();

      const segs = lineObj.segments && lineObj.segments.length
        ? lineObj.segments
        : [lineObj.stations.map((s) => [s.lat, s.lng])];

      const poly = L.polyline(segs, {
        color: lineObj.color,
        weight: lineObj.id === 'cangio-hsr' ? 4.5 : 4,
        opacity: 0.95,
        dashArray: lineObj.dashed ? '8 6' : null
      }).addTo(grp);

      const lineIcon = lineObj.id === 'cangio-hsr' ? '🚅' : '🚇';
      poly.bindPopup(`
        <div class="popup-card">
          <h4>${lineIcon} ${Ltext(lineObj.name)}</h4>
          <p>${Ltext(lineObj.status)}</p>
        </div>
      `);

      // 每個真實站點圓點（點擊可看站名與所屬路線）
      (lineObj.stations || []).forEach((st) => {
        L.circleMarker([st.lat, st.lng], {
          radius: 4.5,
          color: '#0c1222',
          weight: 1.5,
          fillColor: lineObj.color,
          fillOpacity: 1
        }).bindPopup(`
          <div class="popup-card">
            <h4>${lineIcon} ${st.name}</h4>
            <p>${Ltext(lineObj.name)}<br>${Ltext(lineObj.status)}</p>
          </div>
        `).addTo(grp);
      });

      // 路線簡稱標章
      const badgePt = lineObj.badgeAt || (lineObj.stations && lineObj.stations[Math.floor(lineObj.stations.length / 2)] ? [lineObj.stations[Math.floor(lineObj.stations.length / 2)].lat, lineObj.stations[Math.floor(lineObj.stations.length / 2)].lng] : null);
      if (badgePt) {
        const shortLbl = lineObj.id === 'metro1'
          ? (state.lang === 'vi' ? 'Metro số 1' : state.lang === 'en' ? 'Metro 1' : (state.lang === 'cn' ? '捷运1号线' : '捷運1號線'))
          : lineObj.id === 'metro2'
            ? (state.lang === 'vi' ? 'Metro số 2' : state.lang === 'en' ? 'Metro 2' : (state.lang === 'cn' ? '捷运2号线' : '捷運2號線'))
            : lineObj.id === 'metro4'
              ? (state.lang === 'vi' ? 'Metro số 4' : state.lang === 'en' ? 'Metro 4' : (state.lang === 'cn' ? '捷运4号线' : '捷運4號線'))
              : lineObj.id === 'cangio-hsr'
                ? (state.lang === 'vi' ? 'ĐSCT Cần Giờ' : state.lang === 'en' ? 'Can Gio HSR' : (state.lang === 'cn' ? '槟城-芹蒢高铁' : '檳城-芹蒢高鐵'))
                : (state.lang === 'vi' ? 'Metro Sân bay' : state.lang === 'en' ? 'Airport Rail' : (state.lang === 'cn' ? '守添-隆城机场捷运' : '守添-隆城機場捷運'));
        const badgeIcon = L.divIcon({
          className: 'route-badge-wrap',
          html: `<span class="route-badge" style="--rc:${lineObj.color}">${shortLbl}</span>`,
          iconSize: [0, 0]
        });
        L.marker([badgePt[0] + 0.008, badgePt[1]], { icon: badgeIcon, interactive: false }).addTo(grp);
      }

      grp.addTo(map);
      overlayGroups[lineObj.id] = grp;
    });

    // 4. 檳城市場、隆城國際機場、新山一機場地標
    clearOverlayGroup('airports');
    if (state.layerVis.airports) {
      const grp = L.layerGroup();
      const lmList = LAYERS_DATA.landmarks || LAYERS_DATA.airports || [];
      lmList.forEach((ap) => {
        const cls = ap.kind === 'landmark' ? 'landmark' : (ap.primary ? 'primary' : 'secondary');
        const ico = ap.icon || '✈️';
        const icon = L.divIcon({
          className: 'airport-pin-wrap',
          html: `<div class="airport-pin ${cls}">${ico} ${Ltext(ap.name)}</div>`,
          iconSize: [0, 0]
        });
        L.marker([ap.lat, ap.lng], { icon, zIndexOffset: ap.kind === 'landmark' ? 520 : 500 })
          .bindPopup(`
            <div class="popup-card">
              <h4>${ico} ${Ltext(ap.name)}</h4>
              <p>${Ltext(ap.desc)}</p>
            </div>
          `)
          .addTo(grp);
      });
      grp.addTo(map);
      overlayGroups.airports = grp;
    }

    // 確保建案地標與辦公室地標永遠在最上層
    if (markersLayer) markersLayer.eachLayer((l) => { if (l.setZIndexOffset) l.setZIndexOffset(600); });
    if (officeMarker && officeMarker.setZIndexOffset) officeMarker.setZIndexOffset(650);
  }

  function renderLayersPanel() {
    const panel = $('#layers-panel');
    if (!panel || !LAYERS_DATA) return;

    const metroRows = (LAYERS_DATA.metroLines || []).map((m) => `
      <label class="layer-toggle-row">
        <input type="checkbox" data-layer-key="${m.id}" ${state.layerVis[m.id] ? 'checked' : ''}>
        <span class="legend-swatch ${m.dashed ? 'dashed' : ''}" style="--lc:${m.color}"></span>
        <span>${Ltext(m.name)}</span>
      </label>
    `).join('');

    const ringRows = (LAYERS_DATA.ringRoads || []).map((r) => `
      <label class="layer-toggle-row">
        <input type="checkbox" data-layer-key="${r.id}" ${state.layerVis[r.id] ? 'checked' : ''}>
        <span class="legend-swatch ${r.dashed ? 'dashed' : ''}" style="--lc:${r.color}"></span>
        <span>${Ltext(r.name)}</span>
      </label>
    `).join('');

    const izQuickChips = (LAYERS_DATA.investmentZones || []).map((iz) =>
      `<button type="button" class="iz-quick-chip" data-fly-iz="${iz.id}" style="--izc:${iz.color}">${Ltext(iz.name).split('（')[0]}</button>`
    ).join('');

    panel.innerHTML = `
      <div class="layers-panel-head">
        <strong>🗺️ ${t('map.layersTitle')}</strong>
        <button type="button" id="layers-close-btn" class="layers-close" aria-label="關閉">✕</button>
      </div>
      <label class="layer-toggle-row">
        <input type="checkbox" data-layer-key="zones" ${state.layerVis.zones ? 'checked' : ''}>
        <span class="legend-box"></span>
        <span>${t('map.layerZones')}</span>
      </label>
      <label class="layer-toggle-row">
        <input type="checkbox" data-layer-key="investmentZones" ${state.layerVis.investmentZones ? 'checked' : ''}>
        <span>💎</span>
        <span>${t('map.layerInvestZones')}</span>
      </label>
      <label class="layer-toggle-row">
        <input type="checkbox" data-layer-key="airports" ${state.layerVis.airports ? 'checked' : ''}>
        <span>✈️</span>
        <span>${t('map.layerAirports')}</span>
      </label>
      <div class="layer-group-title">${t('map.layerInvestQuick')}</div>
      <div class="iz-quick-grid">${izQuickChips}</div>
      <div class="layer-group-title">${t('map.layerMetroGroup')}</div>
      ${metroRows}
      <div class="layer-group-title">${t('map.layerRingGroup')}</div>
      ${ringRows}
      <div class="layer-zoom-row">
        <button type="button" id="btn-zoom-core" class="layer-zoom-btn">🏙️ ${t('map.viewCityZoom')}</button>
        <button type="button" id="btn-zoom-region" class="layer-zoom-btn">✈️ ${t('map.viewRegionZoom')}</button>
      </div>
    `;

    $('#layers-close-btn').addEventListener('click', () => { panel.hidden = true; });
    panel.querySelectorAll('input[data-layer-key]').forEach((chk) => {
      chk.addEventListener('change', () => {
        state.layerVis[chk.dataset.layerKey] = chk.checked;
        renderMapOverlays();
      });
    });

    panel.querySelectorAll('[data-fly-iz]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const iz = (LAYERS_DATA.investmentZones || []).find((x) => x.id === btn.dataset.flyIz);
        if (!iz || !map) return;
        if (!state.layerVis.investmentZones) {
          state.layerVis.investmentZones = true;
          renderMapOverlays();
          renderLayersPanel();
        }
        const bounds = L.polygon(iz.polygons).getBounds();
        map.fitBounds(bounds, { padding: [55, 55], maxZoom: 14.5 });
        panel.hidden = true;
        showToast(`💎 ${Ltext(iz.name)}（${Ltext(iz.area)}）`);
      });
    });

    $('#btn-zoom-core').addEventListener('click', () => {
      if (map) map.flyTo([10.785, 106.715], 12, { duration: 0.7 });
      panel.hidden = true;
    });
    $('#btn-zoom-region').addEventListener('click', () => {
      if (map) map.fitBounds([[10.38, 106.42], [11.12, 107.12]], { padding: [25, 25] });
      panel.hidden = true;
    });
  }

  function applyMapTiles() {
    if (!map) return;
    if (tileLayer) map.removeLayer(tileLayer);

    const isDark = state.mapTheme === 'dark';
    const mapEl = $('#map');
    if (mapEl) mapEl.classList.toggle('map-theme-dark', isDark);

    tileLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 19
    }).addTo(map);
    updateMapThemeButton();
  }

  function updateMapThemeButton() {
    const isDark = state.mapTheme === 'dark';
    $('#map-theme-ico').textContent = isDark ? '☀️' : '🌙';
    $('#map-theme-label').textContent = isDark ? t('map.mapThemeLight') : t('map.mapThemeDark');
  }

  function renderOfficeMarker() {
    if (!map) return;
    if (officeMarker) map.removeLayer(officeMarker);
    const off = DATA.brand.office;
    const icon = L.divIcon({
      className: 'gs-pin-wrap',
      html: `<div class="gs-pin office-pin">🏢 ${t('map.office')}</div>`,
      iconSize: [0, 0]
    });
    const grabUrl = buildGrabUrl(off.lat, off.lng, 'Citilight Tower - Giang Son Property');
    officeMarker = L.marker([off.lat, off.lng], { icon })
      .addTo(map)
      .bindPopup(`
        <div class="popup-card">
          <h4>🏢 ${t('map.officePopupTitle')}</h4>
          <p>${Ltext(off.address)}<br>${t('map.officePopupSub')}</p>
          <div class="popup-actions">
            <a class="popup-btn" href="${off.mapsUrl}" target="_blank" rel="noopener">🧭 ${t('map.btnNavigate')}</a>
            <a class="popup-btn popup-btn-alt" href="${grabUrl}" target="_blank" rel="noopener">🚗 ${t('map.btnGrab')}</a>
          </div>
        </div>
      `);
  }

  function getFilteredProjects() {
    const q = state.search.trim().toLowerCase();
    let list = DATA.projects.filter((p) => {
      if (state.cityId !== 'all' && p.cityId !== state.cityId) return false;
      if (state.status === 'rent') {
        if (!window.GS_RENTALS || window.GS_RENTALS.getActiveByProject(p.id).length === 0) return false;
      } else if (state.status === 'sale') {
        if (!window.GS_SALES || window.GS_SALES.getActiveByProject(p.id).length === 0) return false;
      } else if (state.status !== 'all' && p.status !== state.status) return false;
      if (state.district !== 'all' && Ltext(p.district) !== state.district) return false;
      if (q) {
        const hay = [
          p.name.tw, p.name.cn, p.name.en,
          p.developer,
          p.district.tw, p.district.cn, p.district.en,
          p.locationText.tw, p.locationText.en,
          p.unitTypes.tw, p.unitTypes.en,
          ...(p.tags.tw || []), ...(p.tags.cn || []), ...(p.tags.en || [])
        ].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.userLoc) {
      list = list.map((p) => ({
        ...p,
        _distKm: haversineKm(state.userLoc.lat, state.userLoc.lng, p.lat, p.lng)
      })).sort((a, b) => a._distKm - b._distKm);
    }
    return list;
  }

  function renderCityChips() {
    const container = $('#city-chips');
    const total = DATA.projects.length;
    let html = `<button type="button" class="chip ${state.cityId === 'all' ? 'active' : ''}" data-city="all">${t('map.allCities')} <span class="chip-count">${total}</span></button>`;
    DATA.cities.forEach((c) => {
      const count = DATA.projects.filter((p) => p.cityId === c.id).length;
      html += `<button type="button" class="chip ${state.cityId === c.id ? 'active' : ''}" data-city="${c.id}">${Ltext(c.name)} <span class="chip-count">${count}</span></button>`;
    });
    container.innerHTML = html;

    container.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cityId = btn.dataset.city;
        state.district = 'all';
        renderCityChips();
        renderDistrictChips();
        renderProjectsAndMarkers();
        if (state.cityId !== 'all' && map) {
          const city = DATA.cities.find((c) => c.id === state.cityId);
          if (city) map.flyTo(city.center, city.zoom, { duration: 0.7 });
        }
      });
    });
  }

  function renderStatusChips() {
    const container = $('#status-chips');
    const statuses = ['all', 'presale', 'construction', 'ready', 'rent', 'sale'];
    const rentProjCnt = window.GS_RENTALS ? DATA.projects.filter((p) => window.GS_RENTALS.getActiveByProject(p.id).length > 0).length : 0;
    const saleProjCnt = window.GS_SALES ? DATA.projects.filter((p) => window.GS_SALES.getActiveByProject(p.id).length > 0).length : 0;
    container.innerHTML = statuses.map((s) => {
      const label = t(`status.${s}`);
      let cntHtml = '';
      if (s === 'rent' && rentProjCnt > 0) cntHtml = ` <span class="chip-count">${rentProjCnt}</span>`;
      if (s === 'sale' && saleProjCnt > 0) cntHtml = ` <span class="chip-count">${saleProjCnt}</span>`;
      return `<button type="button" class="chip ${state.status === s ? 'active' : ''}" data-status="${s}">${label}${cntHtml}</button>`;
    }).join('');

    container.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.status = btn.dataset.status;
        renderStatusChips();
        renderProjectsAndMarkers();
        if ((state.status === 'rent' || state.status === 'sale') && map && typeof L !== 'undefined') {
          const rList = getFilteredProjects();
          if (rList.length > 1) {
            const b = L.latLngBounds(rList.map((p) => [p.lat, p.lng]));
            map.flyToBounds(b, { padding: [60, 60], maxZoom: 13.5, duration: 0.65 });
          } else if (rList.length === 1) {
            map.flyTo([rList[0].lat, rList[0].lng], 14, { duration: 0.65 });
          }
        }
      });
    });
  }

  function renderDistrictChips() {
    const container = $('#district-chips');
    const pool = state.cityId === 'all' ? DATA.projects : DATA.projects.filter((p) => p.cityId === state.cityId);
    const districts = Array.from(new Set(pool.map((p) => Ltext(p.district)).filter(Boolean)));

    if (districts.length === 0) {
      container.hidden = true;
      return;
    }
    container.hidden = false;
    let html = `<button type="button" class="chip ${state.district === 'all' ? 'active' : ''}" data-dist="all">${t('map.allDistricts')}</button>`;
    districts.forEach((d) => {
      html += `<button type="button" class="chip ${state.district === d ? 'active' : ''}" data-dist="${d}">${d}</button>`;
    });
    container.innerHTML = html;

    container.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.district = btn.dataset.dist;
        renderDistrictChips();
        renderProjectsAndMarkers();
      });
    });
  }

  function fmtRentWanMap(wan, withPerMo) {
    if (!wan) return '';
    const isCn = state.lang === 'cn';
    if (state.lang === 'vi') {
      const tr = Number((wan / 100).toFixed(1)).toString().replace('.', ',');
      return `${tr} Tr${withPerMo ? '/tháng' : ''}`;
    }
    if (state.lang === 'en') {
      return `${Number((wan / 100).toFixed(1))}M${withPerMo ? ' VND/mo' : ''}`;
    }
    const base = wan >= 10000
      ? `${Number((wan / 10000).toFixed(2))} ${isCn ? '亿' : '億'}`
      : `${Math.round(wan).toLocaleString()} ${isCn ? '万' : '萬'}`;
    return withPerMo ? `${base}越盾 / 月` : base;
  }

  function summarizeUnitSpecShort(u) {
    const rtRaw = Ltext(u.roomType) || '';
    const rtShort = rtRaw.split('（')[0].split('(')[0].trim();
    const arRaw = Ltext(u.areaSqm) || '';
    const m = arRaw.match(/(\d+(?:[.,]\d+)?)\s*(?:㎡|m²)/);
    const arShort = m ? `${m[1]}㎡` : '';
    const mediaTag = `${u.kuulaUrl ? ' 🌐720°' : ''}${u.youtubeId ? ' 🎬' : ''}`;
    return [rtShort, arShort].filter(Boolean).join(' · ') + mediaTag;
  }

  function fmtSaleVndMap(priceVnd, shortOnly) {
    if (!priceVnd) return '';
    const isCn = state.lang === 'cn';
    if (state.lang === 'vi') {
      return `${Number((priceVnd / 1e9).toFixed(2)).toString().replace('.', ',')} Tỷ${shortOnly ? '' : ' VNĐ'}`;
    }
    if (state.lang === 'en') {
      return `${Number((priceVnd / 1e9).toFixed(2))}B${shortOnly ? '' : ' VND'}`;
    }
    return `${Number((priceVnd / 1e8).toFixed(2))} ${isCn ? '亿' : '億'}${shortOnly ? '' : '越盾'}`;
  }

  function renderProjectsAndMarkers() {
    const list = getFilteredProjects();
    const listEl = $('#project-list');
    const isRentMode = state.status === 'rent';
    const isSaleMode = state.status === 'sale';
    const hasFilter = state.search.trim() !== '' || state.cityId !== 'all' || state.status !== 'all' || state.district !== 'all';

    if (isRentMode && window.GS_RENTALS) {
      const totalUnits = list.reduce((acc, p) => acc + window.GS_RENTALS.getActiveByProject(p.id).length, 0);
      $('#project-count').textContent = state.lang === 'vi'
        ? `${list.length} dự án · ${totalUnits} căn thực tế đang cho thuê`
        : state.lang === 'en'
        ? `${list.length} communities · ${totalUnits} verified rentals`
        : state.lang === 'cn'
        ? `共 ${list.length} 个社区・${totalUnits} 户实屋招租中`
        : `共 ${list.length} 個社區・${totalUnits} 戶實屋招租中`;
    } else if (isSaleMode && window.GS_SALES) {
      const totalSale = list.reduce((acc, p) => acc + window.GS_SALES.getActiveByProject(p.id).length, 0);
      $('#project-count').textContent = state.lang === 'vi'
        ? `${list.length} dự án · ${totalSale} căn thực tế đang bán`
        : state.lang === 'en'
        ? `${list.length} communities · ${totalSale} verified units for sale`
        : state.lang === 'cn'
        ? `共 ${list.length} 个社区・${totalSale} 户精选实屋出售中`
        : `共 ${list.length} 個社區・${totalSale} 戶精選實屋出售中`;
    } else {
      $('#project-count').textContent = t('map.projectsCount', { n: list.length });
    }
    $('#reset-filters-btn').hidden = !hasFilter;

    // 重繪清單
    if (list.length === 0) {
      const subText = state.cityId !== 'all' && state.search === '' ? t('map.cityEmptyTip') : t('map.noResultsSub');
      listEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-ico">🏙️</div>
          <h4>${t('map.noResults')}</h4>
          <p>${subText}</p>
          <a href="${DATA.brand.lineUrl}" target="_blank" rel="noopener" class="btn-outline" style="margin-bottom:8px;">💬 ${t('map.btnLine')}</a>
        </div>
      `;
    } else if (isSaleMode && window.GS_SALES) {
      const projBtnLbl = state.lang === 'vi' ? 'Hồ sơ dự án' : state.lang === 'en' ? 'Project Info' : (state.lang === 'cn' ? '楼盘介绍' : '建案介紹');
      const openSaleLbl = state.lang === 'vi' ? 'Xem ảnh thật & Pháp lý' : state.lang === 'en' ? 'View Resale Details' : (state.lang === 'cn' ? '看实屋照片与产权' : '看實屋照片與產權');

      listEl.innerHTML = list.map((p) => {
        const sUnits = window.GS_SALES.getActiveByProject(p.id);
        const firstPhoto = (sUnits[0] && sUnits[0].photos && sUnits[0].photos[0] && sUnits[0].photos[0].src) || (p.images && p.images[0] ? p.images[0].src : './assets/icons/og-cover.jpg');
        const cover = firstPhoto.includes('?') ? firstPhoto : `${firstPhoto}?v=61`;
        const prices = sUnits.map((u) => u.priceVnd).filter(Boolean).sort((a, b) => a - b);
        const priceMain = sUnits.length === 1
          ? fmtSaleVndMap(prices[0], false)
          : `${fmtSaleVndMap(prices[0], true)} – ${fmtSaleVndMap(prices[prices.length - 1], false)}`;
        const priceSub = sUnits.length === 1
          ? (Ltext(sUnits[0].quotaType) || '').split('（')[0].split('(')[0].trim()
          : (state.lang === 'vi' ? `${sUnits.length} căn đang bán` : state.lang === 'en' ? `${sUnits.length} units for sale` : `現有 ${sUnits.length} 戶出售`);
        const distBadge = p._distKm !== undefined ? `<span class="badge badge-dist">${t('map.distanceKm', { d: p._distKm.toFixed(1) })}</span>` : '';
        const shortProjName = Ltext(p.name).replace(/（[^）]*）/g, '').trim();

        return `
          <article class="project-card is-rent-card ${state.selectedProjectId === p.id ? 'active' : ''}" data-id="${p.id}" role="button" tabindex="0">
            <div class="project-card-media">
              <img src="${cover}" alt="${shortProjName}" loading="lazy">
              <div class="card-badges">
                <span class="badge badge-sale">${t('map.saleAvailable', { n: sUnits.length })}</span>
                <span class="badge badge-dist">${Ltext(p.district)}</span>
                ${distBadge}
              </div>
              <div class="card-price-ribbon">
                <span class="card-price-main">💎 ${priceMain}</span>
                <span class="card-price-sub">${priceSub}</span>
              </div>
            </div>
            <div class="project-card-body">
              <h3 class="project-card-title">${shortProjName}</h3>
              <div class="rent-mini-list">
                ${sUnits.map((u) => `
                  <div class="rent-mini-unit" data-unit-id="${u.id}">
                    <div class="rmu-left">
                      <span class="rmu-id">${u.id}</span>
                      <span class="rmu-spec">${u.tower ? u.tower + ' · ' : ''}${summarizeUnitSpecShort(u)}</span>
                    </div>
                    <span class="rmu-rent">${fmtSaleVndMap(u.priceVnd, true)} ›</span>
                  </div>
                `).join('')}
              </div>
              <div class="card-footer-row">
                <button type="button" class="rent-card-proj-btn" data-open-proj="${p.id}">🏢 ${projBtnLbl}</button>
                <span class="card-detail-cta">💎 ${openSaleLbl} ›</span>
              </div>
            </div>
          </article>
        `;
      }).join('');

      listEl.querySelectorAll('.project-card.is-rent-card').forEach((card) => {
        const pid = card.dataset.id;
        card.addEventListener('click', () => {
          focusProjectOnMap(pid);
          openSaleModal(pid, '');
        });
        card.querySelectorAll('.rent-mini-unit').forEach((row) => {
          row.addEventListener('click', (e) => {
            e.stopPropagation();
            focusProjectOnMap(pid);
            openSaleModal(pid, row.dataset.unitId || '');
          });
        });
        card.querySelector('.rent-card-proj-btn')?.addEventListener('click', (e) => {
          e.stopPropagation();
          focusProjectOnMap(pid);
          openProjectModal(pid);
        });
      });
    } else if (isRentMode && window.GS_RENTALS) {
      const projBtnLbl = state.lang === 'vi' ? 'Hồ sơ dự án' : state.lang === 'en' ? 'Project Info' : (state.lang === 'cn' ? '楼盘介绍' : '建案介紹');
      const openRentLbl = state.lang === 'vi' ? 'Xem ảnh thật & Giá thuê' : state.lang === 'en' ? 'View Rental Photos' : (state.lang === 'cn' ? '看实屋照片与租约' : '看實屋照片與租約');

      listEl.innerHTML = list.map((p) => {
        const units = window.GS_RENTALS.getActiveByProject(p.id);
        const firstPhoto = (units[0] && units[0].photos && units[0].photos[0] && units[0].photos[0].src) || (p.images && p.images[0] ? p.images[0].src : './assets/icons/og-cover.jpg');
        const cover = firstPhoto.includes('?') ? firstPhoto : `${firstPhoto}?v=61`;
        const wans = units.map((u) => u.rentWan).filter(Boolean).sort((a, b) => a - b);
        let rentMain = '';
        let rentSub = '';
        if (units.length === 1) {
          rentMain = wans.length ? fmtRentWanMap(wans[0], true) : Ltext(units[0].rentText);
          rentSub = (Ltext(units[0].mgmtFeeIncluded) || '').split('（')[0].split('(')[0].trim();
        } else {
          if (wans.length >= 2 && wans[0] !== wans[wans.length - 1]) {
            rentMain = `${fmtRentWanMap(wans[0], false)} – ${fmtRentWanMap(wans[wans.length - 1], true)}`;
          } else if (wans.length) {
            rentMain = fmtRentWanMap(wans[0], true);
          }
          rentSub = state.lang === 'vi' ? `Chọn từ ${units.length} căn` : state.lang === 'en' ? `${units.length} units available` : (state.lang === 'cn' ? `现有 ${units.length} 户可选` : `現有 ${units.length} 戶可選`);
        }
        const hasVr = units.some((u) => Boolean(u.kuulaUrl));
        const hasVid = units.some((u) => Boolean(u.youtubeId));
        const mediaBadge = hasVr
          ? `<span class="badge badge-dist" style="border-color:rgba(56,189,248,.6);color:#7dd3fc;">🌐 720° VR</span>`
          : (hasVid ? `<span class="badge badge-dist" style="border-color:rgba(248,113,113,.6);color:#fca5a5;">🎬 Video</span>` : '');
        const distBadge = p._distKm !== undefined ? `<span class="badge badge-dist">${t('map.distanceKm', { d: p._distKm.toFixed(1) })}</span>` : '';
        const shortProjName = Ltext(p.name).replace(/（[^）]*）/g, '').trim();

        return `
          <article class="project-card is-rent-card ${state.selectedProjectId === p.id ? 'active' : ''}" data-id="${p.id}" role="button" tabindex="0">
            <div class="project-card-media">
              <img src="${cover}" alt="${shortProjName}" loading="lazy">
              <div class="card-badges">
                <span class="badge badge-rent">${t('map.rentAvailable', { n: units.length })}</span>
                <span class="badge badge-dist">${Ltext(p.district)}</span>
                ${mediaBadge}${distBadge}
              </div>
              <div class="card-price-ribbon">
                <span class="card-price-main">💰 ${rentMain}</span>
                <span class="card-price-sub">${rentSub}</span>
              </div>
            </div>
            <div class="project-card-body">
              <h3 class="project-card-title">${shortProjName}</h3>
              <div class="rent-mini-list">
                ${units.map((u) => `
                  <div class="rent-mini-unit" data-unit-id="${u.id}">
                    <div class="rmu-left">
                      <span class="rmu-id">${u.id}</span>
                      <span class="rmu-spec">${summarizeUnitSpecShort(u)}</span>
                    </div>
                    <span class="rmu-rent">${u.rentWan ? fmtRentWanMap(u.rentWan, false) : Ltext(u.rentText)} ›</span>
                  </div>
                `).join('')}
              </div>
              <div class="card-footer-row">
                <button type="button" class="rent-card-proj-btn" data-open-proj="${p.id}">🏢 ${projBtnLbl}</button>
                <span class="card-detail-cta">🔑 ${openRentLbl} ›</span>
              </div>
            </div>
          </article>
        `;
      }).join('');

      listEl.querySelectorAll('.project-card.is-rent-card').forEach((card) => {
        const pid = card.dataset.id;
        card.addEventListener('click', () => {
          focusProjectOnMap(pid);
          openRentalModal(pid, '');
        });
        card.querySelectorAll('.rent-mini-unit').forEach((row) => {
          row.addEventListener('click', (e) => {
            e.stopPropagation();
            focusProjectOnMap(pid);
            openRentalModal(pid, row.dataset.unitId || '');
          });
        });
        card.querySelector('.rent-card-proj-btn')?.addEventListener('click', (e) => {
          e.stopPropagation();
          focusProjectOnMap(pid);
          openProjectModal(pid);
        });
      });
    } else {
      listEl.innerHTML = list.map((p) => {
        const coverRaw = p.images && p.images[0] ? p.images[0].src : './assets/icons/og-cover.jpg';
        const cover = coverRaw.includes('?') ? coverRaw : `${coverRaw}?v=33`;
        const statusLabel = t(`status.${p.status}`);
        const distBadge = p._distKm !== undefined ? `<span class="badge badge-dist">${t('map.distanceKm', { d: p._distKm.toFixed(1) })}</span>` : '';
        const rentCnt = (window.GS_RENTALS && window.GS_RENTALS.getActiveByProject(p.id).length) || 0;
        const saleCnt = (window.GS_SALES && window.GS_SALES.getActiveByProject(p.id).length) || 0;
        const saleBadge = saleCnt > 0 ? `<span class="badge badge-sale js-card-sale-jump" data-sale-pid="${p.id}" title="點擊直接查看出售實屋">${t('map.saleAvailable', { n: saleCnt })}</span>` : '';
        const rentBadge = rentCnt > 0 ? `<span class="badge badge-rent js-card-rent-jump" data-rent-pid="${p.id}" title="點擊直接查看出租實屋">${t('map.rentAvailable', { n: rentCnt })}</span>` : '';
        const flagshipBadge = p.isFlagship ? `<span class="badge badge-flagship">${state.lang === 'vi' ? '✨ Chi tiết' : state.lang === 'en' ? '✨ Full Page' : (state.lang === 'cn' ? '✨ 完整专页' : '✨ 完整專頁')}</span>` : '';
        const tags = (p.tags[state.lang] || (state.lang === 'vi' ? p.tags.en : null) || p.tags.tw || []).slice(0, 3);

        return `
          <button type="button" class="project-card ${p.isFlagship ? 'is-flagship' : ''} ${state.selectedProjectId === p.id ? 'active' : ''}" data-id="${p.id}">
            <div class="project-card-media">
              <img src="${cover}" alt="${Ltext(p.name)}" loading="lazy">
              <div class="card-badges">
                <span class="badge badge-${p.status}">${statusLabel}</span>
                <span class="badge badge-dist">${Ltext(p.district)}</span>
                ${saleBadge}${rentBadge}${flagshipBadge}
                ${distBadge}
              </div>
              <div class="card-price-ribbon">
                <span class="card-price-main">${formatVndShort(p.unitPriceVnd)} / ㎡</span>
                <span class="card-price-sub">${p.areaRangeText}</span>
              </div>
            </div>
            <div class="project-card-body">
              <h3 class="project-card-title">${Ltext(p.name)}</h3>
              <div class="project-card-dev">
                <span>${fmtDeveloper(p.developer)}</span>
                <span>${Ltext(p.handover)}</span>
              </div>
              <div class="project-card-specs">
                ${tags.map((tag) => `<span class="spec-pill">${tag}</span>`).join('')}
              </div>
              <div class="card-footer-row">
                <span>${Ltext(p.unitTypes)}</span>
                <span class="card-detail-cta">${t('map.detailBtn')} ›</span>
              </div>
            </div>
          </button>
        `;
      }).join('');

      listEl.querySelectorAll('.project-card').forEach((card) => {
        card.addEventListener('click', () => {
          const pid = card.dataset.id;
          focusProjectOnMap(pid);
          openProjectModal(pid);
        });
      });
      listEl.querySelectorAll('.js-card-rent-jump').forEach((badge) => {
        badge.addEventListener('click', (e) => {
          e.stopPropagation();
          const pid = badge.dataset.rentPid;
          focusProjectOnMap(pid);
          openRentalModal(pid, '');
        });
      });
      listEl.querySelectorAll('.js-card-sale-jump').forEach((badge) => {
        badge.addEventListener('click', (e) => {
          e.stopPropagation();
          const pid = badge.dataset.salePid;
          focusProjectOnMap(pid);
          openSaleModal(pid, '');
        });
      });
    }

    // 重繪地圖地標（依縮放層級自動智慧分群聚合，遠景整潔不重疊）
    renderMapMarkersOnly(list);

    // 更新手機版底部快速預覽卡
    const peekEl = $('#mobile-peek');
    if (peekEl) {
      const target = list.find((item) => item.id === state.selectedProjectId) || list[0];
      if (!target) {
        peekEl.hidden = true;
      } else if (isSaleMode && window.GS_SALES) {
        const sUnits = window.GS_SALES.getActiveByProject(target.id);
        const firstPhoto = (sUnits[0] && sUnits[0].photos && sUnits[0].photos[0] && sUnits[0].photos[0].src) || (target.images && target.images[0] ? target.images[0].src : './assets/icons/og-cover.jpg');
        const cover = firstPhoto.includes('?') ? firstPhoto : `${firstPhoto}?v=61`;
        const prices = sUnits.map((u) => u.priceVnd).filter(Boolean).sort((a, b) => a - b);
        const salePriceTxt = prices.length ? `${fmtSaleVndMap(prices[0], false)}${sUnits.length > 1 ? '+' : ''}` : '';
        const goTxt = state.lang === 'vi' ? '💎 Xem bán ›' : state.lang === 'en' ? '💎 For Sale ›' : '💎 看實屋 ›';
        peekEl.hidden = false;
        peekEl.innerHTML = `
          <img src="${cover}" alt="${Ltext(target.name)}">
          <div class="mobile-peek-info">
            <div class="mobile-peek-title">${Ltext(target.name).replace(/（[^）]*）/g, '').trim()}</div>
            <div class="mobile-peek-sub">${Ltext(target.district)} ・ ${t('map.saleAvailable', { n: sUnits.length })}</div>
            <div class="mobile-peek-price">${salePriceTxt}</div>
          </div>
          <span class="mobile-peek-go">${goTxt}</span>
        `;
        peekEl.onclick = () => openSaleModal(target.id, '');
      } else if (isRentMode && window.GS_RENTALS) {
        const units = window.GS_RENTALS.getActiveByProject(target.id);
        const firstPhoto = (units[0] && units[0].photos && units[0].photos[0] && units[0].photos[0].src) || (target.images && target.images[0] ? target.images[0].src : './assets/icons/og-cover.jpg');
        const cover = firstPhoto.includes('?') ? firstPhoto : `${firstPhoto}?v=61`;
        const wans = units.map((u) => u.rentWan).filter(Boolean).sort((a, b) => a - b);
        const rentPriceTxt = wans.length ? `${fmtRentWanMap(wans[0], true)}${units.length > 1 ? '+' : ''}` : '';
        const goTxt = state.lang === 'vi' ? '🔑 Xem thuê ›' : state.lang === 'en' ? '🔑 Rentals ›' : (state.lang === 'cn' ? '🔑 看实屋 ›' : '🔑 看實屋 ›');
        peekEl.hidden = false;
        peekEl.innerHTML = `
          <img src="${cover}" alt="${Ltext(target.name)}">
          <div class="mobile-peek-info">
            <div class="mobile-peek-title">${Ltext(target.name).replace(/（[^）]*）/g, '').trim()}</div>
            <div class="mobile-peek-sub">${Ltext(target.district)} ・ ${t('map.rentAvailable', { n: units.length })}</div>
            <div class="mobile-peek-price">${rentPriceTxt}</div>
          </div>
          <span class="mobile-peek-go">${goTxt}</span>
        `;
        peekEl.onclick = () => openRentalModal(target.id, '');
      } else {
        const coverRaw = target.images && target.images[0] ? target.images[0].src : './assets/icons/og-cover.jpg';
        const cover = coverRaw.includes('?') ? coverRaw : `${coverRaw}?v=33`;
        peekEl.hidden = false;
        peekEl.innerHTML = `
          <img src="${cover}" alt="${Ltext(target.name)}">
          <div class="mobile-peek-info">
            <div class="mobile-peek-title">${Ltext(target.name)}</div>
            <div class="mobile-peek-sub">${Ltext(target.district)} ・ ${fmtDeveloper(target.developer)}</div>
            <div class="mobile-peek-price">${formatVndShort(target.unitPriceVnd)} / ㎡</div>
          </div>
          <span class="mobile-peek-go">${t('map.detailBtn')} ›</span>
        `;
        peekEl.onclick = () => openProjectModal(target.id);
      }
    }
  }

  function renderMapMarkersOnly(list) {
    if (!markersLayer || !map) return;
    markersLayer.clearLayers();
    projectMarkers.clear();
    renderOfficeMarker();
    if (!list || list.length === 0) return;

    const zoom = map.getZoom();
    const isRentMode = state.status === 'rent';
    const isSaleMode = state.status === 'sale';

    const addSinglePin = (p, compact) => {
      let pinText = p.pinLabel ? Ltext(p.pinLabel) : `🏢 ${Ltext(p.name).split('–')[0].trim()}`;
      if (isSaleMode && window.GS_SALES) {
        const sUnits = window.GS_SALES.getActiveByProject(p.id);
        const prices = sUnits.map((u) => u.priceVnd).filter(Boolean).sort((a, b) => a - b);
        const cleanBase = pinText.replace(/^[^\wA-Za-z\u00C0-\u024F\u1E00-\u1EFF\u4e00-\u9fff]+/, '').trim();
        if (prices.length) {
          const minTxt = fmtSaleVndMap(prices[0], true);
          const qTag = state.lang === 'vi' ? 'Suất ngoại' : state.lang === 'en' ? 'Foreign Quota' : (state.lang === 'cn' ? '外国配额' : '外國配額');
          pinText = sUnits.length > 1
            ? `💎 ${cleanBase}（${sUnits.length}${state.lang === 'en' ? 'u' : '戶'}・${minTxt}+）`
            : `💎 ${cleanBase}（${minTxt}・${qTag}）`;
        } else {
          pinText = `💎 ${cleanBase}`;
        }
      } else if (isRentMode && window.GS_RENTALS) {
        const units = window.GS_RENTALS.getActiveByProject(p.id);
        const wans = units.map((u) => u.rentWan).filter(Boolean).sort((a, b) => a - b);
        const cleanBase = pinText.replace(/^[^\wA-Za-z\u00C0-\u024F\u1E00-\u1EFF\u4e00-\u9fff]+/, '').trim();
        if (wans.length) {
          const minTxt = fmtRentWanMap(wans[0], false);
          if (units.length > 1) {
            const cntSuffix = state.lang === 'vi' ? `${units.length} căn · từ ${minTxt}` : state.lang === 'en' ? `${units.length}u · ${minTxt}+` : `${units.length}戶・${minTxt}起`;
            pinText = `🔑 ${cleanBase}（${cntSuffix}）`;
          } else {
            const moSuffix = state.lang === 'vi' ? '/th' : state.lang === 'en' ? '/mo' : '/月';
            pinText = `🔑 ${cleanBase}（${minTxt}${moSuffix}）`;
          }
        } else {
          pinText = `🔑 ${cleanBase}`;
        }
      }
      const icon = L.divIcon({
        className: 'gs-pin-wrap',
        html: `<div class="gs-pin ${p.isFlagship ? 'is-flagship' : ''} ${(isRentMode || isSaleMode) ? 'is-rent-pin' : ''} ${compact ? 'is-compact' : ''} ${state.selectedProjectId === p.id ? 'active' : ''}">${pinText}</div>`,
        iconSize: [0, 0]
      });
      const marker = L.marker([p.lat, p.lng], { icon, zIndexOffset: (isRentMode || isSaleMode) ? 650 : (p.isFlagship ? 540 : 480) }).addTo(markersLayer);
      marker.on('click', () => {
        focusProjectOnMap(p.id);
        if (isSaleMode) openSaleModal(p.id, '');
        else if (isRentMode) openRentalModal(p.id, '');
        else openProjectModal(p.id);
      });
      projectMarkers.set(p.id, marker);
    };

    // 1) 遠景與中距模式（租售直達模式下若社區數 <= 15 直接全數展開顯示，不收合成圓球！）
    if (zoom < 14.5 && list.length > ((isRentMode || isSaleMode) ? 15 : 4)) {
      const radiusPx = zoom < 11 ? 54 : (zoom < 12.5 ? 58 : (zoom < 13.5 ? 54 : 38));
      const visited = new Array(list.length).fill(false);
      const pts = list.map((p) => map.latLngToLayerPoint([p.lat, p.lng]));

      for (let i = 0; i < list.length; i++) {
        if (visited[i]) continue;
        visited[i] = true;
        const group = [list[i]];
        for (let j = i + 1; j < list.length; j++) {
          if (visited[j]) continue;
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          if (Math.hypot(dx, dy) <= radiusPx) {
            visited[j] = true;
            group.push(list[j]);
          }
        }
        if (group.length === 1) {
          addSinglePin(group[0], true);
        } else {
          let sumLat = 0;
          let sumLng = 0;
          const distSet = new Set();
          group.forEach((p) => {
            sumLat += p.lat;
            sumLng += p.lng;
            if (p.district) distSet.add(Ltext(p.district));
          });
          const cLat = sumLat / group.length;
          const cLng = sumLng / group.length;
          const distArr = Array.from(distSet);
          const singleDist = distArr.length === 1 ? distArr[0] : '';
          const sizeCls = group.length >= 20 ? 'is-lg' : (group.length >= 8 ? 'is-md' : 'is-sm');
          const subTxt = singleDist || (state.lang === 'vi' ? 'dự án' : state.lang === 'en' ? 'projects' : '案');
          const icon = L.divIcon({
            className: 'gs-cluster-wrap',
            html: `<div class="gs-cluster-ball ${sizeCls}" title="${group.map((x) => Ltext(x.name)).join(' / ')}"><strong>${group.length}</strong><span>${subTxt}</span></div>`,
            iconSize: [0, 0]
          });
          const m = L.marker([cLat, cLng], { icon, zIndexOffset: 620 + Math.min(group.length, 50) }).addTo(markersLayer);
          m.on('click', () => {
            const bounds = L.latLngBounds(group.map((p) => [p.lat, p.lng]));
            const targetZoom = zoom < 12 ? Math.min(13.5, zoom + 2.5) : Math.min(16, Math.max(zoom + 2, 15));
            if (bounds.getNorthEast().distanceTo(bounds.getSouthWest()) < 80) {
              map.flyTo([cLat, cLng], 16, { duration: 0.55 });
            } else {
              map.flyToBounds(bounds, { padding: [55, 55], maxZoom: targetZoom, duration: 0.6 });
            }
          });
        }
      }
      return;
    }

    // 3) 近距離放大模式（zoom >= 14.5）：展開顯示每一個獨立建案名稱標籤
    list.forEach((p) => addSinglePin(p, false));
  }

  function focusProjectOnMap(projectId) {
    state.selectedProjectId = projectId;
    const p = DATA.projects.find((item) => item.id === projectId);
    if (p && map) {
      map.flyTo([p.lat, p.lng], 15, { duration: 0.65 });
    }
    $$('.project-card').forEach((c) => c.classList.toggle('active', c.dataset.id === projectId));
  }

  function updateMobileToggleButton() {
    $('#mobile-toggle-ico').textContent = state.mobileListOpen ? '🗺️' : '📋';
    $('#mobile-toggle-label').textContent = state.mobileListOpen ? t('map.viewMap') : t('map.viewList');
    $('#view-map').classList.toggle('mobile-list-open', state.mobileListOpen);
  }

  function bindMapControls() {
    const searchInput = $('#search-input');
    const clearBtn = $('#search-clear');

    searchInput.addEventListener('input', () => {
      state.search = searchInput.value;
      clearBtn.hidden = !state.search;
      renderProjectsAndMarkers();
    });

    clearBtn.addEventListener('click', () => {
      state.search = '';
      searchInput.value = '';
      clearBtn.hidden = true;
      renderProjectsAndMarkers();
    });

    $('#reset-filters-btn').addEventListener('click', () => {
      state.search = '';
      state.cityId = 'all';
      state.status = 'all';
      state.district = 'all';
      state.selectedZoneId = null;
      searchInput.value = '';
      clearBtn.hidden = true;
      renderCityChips();
      renderStatusChips();
      renderDistrictChips();
      renderProjectsAndMarkers();
      renderMapOverlays();
    });

    const layersBtn = $('#btn-layers');
    if (layersBtn) {
      layersBtn.addEventListener('click', () => {
        const panel = $('#layers-panel');
        if (panel) panel.hidden = !panel.hidden;
      });
    }

    $('#btn-office').addEventListener('click', () => {
      state.mobileListOpen = false;
      updateMobileToggleButton();
      const off = DATA.brand.office;
      if (map) {
        map.flyTo([off.lat, off.lng], 15, { duration: 0.7 });
        setTimeout(() => {
          if (officeMarker) officeMarker.openPopup();
        }, 720);
      }
    });

    $('#btn-nearest').addEventListener('click', () => {
      if (!navigator.geolocation) {
        showToast(t('map.locationDenied'));
        return;
      }
      showToast(t('map.locating'));
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          state.userLoc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          renderProjectsAndMarkers();
          const sorted = getFilteredProjects();
          if (sorted.length > 0) {
            showToast(t('map.nearestDone', { name: Ltext(sorted[0].name) }));
            focusProjectOnMap(sorted[0].id);
          }
        },
        () => showToast(t('map.locationDenied')),
        { enableHighAccuracy: true, timeout: 8000 }
      );
    });

    $('#btn-map-theme').addEventListener('click', () => {
      state.mapTheme = state.mapTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('gs_map_theme', state.mapTheme);
      applyMapTiles();
    });

    $('#btn-mobile-toggle').addEventListener('click', () => {
      state.mobileListOpen = !state.mobileListOpen;
      updateMobileToggleButton();
    });
  }

  // =========================================================================
  // 4. 建案詳情彈窗與圖片全螢幕燈箱
  // =========================================================================
  function openEmbeddedBrochure(p, url) {
    const backdrop = $('#project-modal');
    if (backdrop) backdrop.classList.add('is-embed-backdrop');
    const sheet = $('#project-modal .modal-sheet');
    if (sheet) sheet.classList.add('modal-sheet-embed');
    const backLabel = state.lang === 'vi' ? 'Bản đồ' : state.lang === 'en' ? 'Back' : (state.lang === 'cn' ? '返回地图' : '返回地圖');
    const shareLabel = state.lang === 'vi' ? 'Chia sẻ' : state.lang === 'en' ? 'Share' : '分享';
    const roiLabel = state.lang === 'vi' ? 'ROI' : state.lang === 'en' ? 'ROI' : (state.lang === 'cn' ? '投报' : '投報');
    const baseEmbed = url.includes('embed=1') ? url : `${url}${url.includes('?') ? '&' : '?'}embed=1`;
    const xlFlag = isLargeFontActive() ? '1' : '0';
    const safeUrl = `${baseEmbed}&lang=${state.lang}&xl=${xlFlag}&v=61`;

    $('#modal-body').innerHTML = `
      <div class="modal-backbar">
        <button type="button" id="modal-back-btn" class="modal-back-btn">‹ ${backLabel}</button>
        <span class="modal-back-title">${Ltext(p.name)}</span>
        <div class="modal-back-actions">
          <button type="button" id="modal-embed-share" class="modal-back-btn modal-back-btn-share">🔗 ${shareLabel}</button>
          <button type="button" id="modal-embed-roi" class="modal-back-btn modal-back-btn-sub">🧮 ${roiLabel}</button>
        </div>
      </div>
      <iframe id="modal-embed-frame" class="embed-brochure-frame" src="${safeUrl}" title="${Ltext(p.name)}" allow="clipboard-write; fullscreen; xr-spatial-tracking; gyroscope; accelerometer"></iframe>
    `;

    const backBtn = $('#modal-back-btn');
    if (backBtn) backBtn.addEventListener('click', closeProjectModal);
    const shareBtn = $('#modal-embed-share');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        let isRentView = url.includes('rentals.html');
        let isSaleView = url.includes('mode=sale');
        let unitParam = '';
        try {
          const ifr = $('#modal-embed-frame');
          const ifrHref = ifr && ifr.contentWindow && ifr.contentWindow.location ? ifr.contentWindow.location.href : '';
          if (ifrHref && ifrHref.includes('rentals.html')) {
            isRentView = true;
            const uSearch = new URL(ifrHref).searchParams;
            unitParam = uSearch.get('unit') || '';
            if (uSearch.get('mode') === 'sale') isSaleView = true;
          } else if (ifrHref && ifrHref.includes('/projects/')) {
            isRentView = false;
            isSaleView = false;
          }
        } catch (_) {}

        if (isRentView && (isSaleView || (window.GS_SALES && window.GS_SALES.getActiveByProject(p.id).length > 0 && (!window.GS_RENTALS || window.GS_RENTALS.getActiveByProject(p.id).length === 0)))) {
          const sUnits = (window.GS_SALES && window.GS_SALES.getActiveByProject(p.id)) || [];
          const su = (unitParam && sUnits.find((x) => x.id === unitParam)) || (sUnits.length === 1 ? sUnits[0] : null);
          const brand = Ltext(DATA.brand.name);
          const pName = Ltext(p.name).replace(/（[^）]*）/g, '').trim();
          const dist = Ltext(p.district);
          const isCn = state.lang === 'cn';
          let sText = '';
          if (su) {
            const pStr = fmtSaleVndMap(su.priceVnd, false);
            sText = state.lang === 'vi'
              ? `💎 【${brand}｜Căn hộ chuyển nhượng thực tế】\n📌 Dự án: ${pName} (${dist}) · Mã ${su.id}\n🛏️ ${Ltext(su.roomType)} (${Ltext(su.areaSqm)})\n💰 Giá bán: ${pStr}\n⚖️ ${Ltext(su.quotaType)}\n🧾 ${Ltext(su.paymentDetail)}\n\n👇 Nhấn xem ${su.photos.length} ảnh thực tế & đặt lịch xem nhà:`
              : state.lang === 'en'
              ? `💎 [${brand} | Verified Resale Listing]\n📌 Project: ${pName} (${dist}) · Unit ${su.id}\n🛏️ ${Ltext(su.roomType)} (${Ltext(su.areaSqm)})\n💰 Asking Price: ${pStr}\n⚖️ ${Ltext(su.quotaType)}\n🧾 ${Ltext(su.paymentDetail)}\n\n👇 Tap to view ${su.photos.length} real photos & book viewing:`
              : `💎 【${brand}｜${isCn ? '精选实屋出售' : '精選實屋出售'}】\n📌 建案：${pName}（${dist}）｜${isCn ? '编号' : '編號'} ${su.id}\n🛏️ ${Ltext(su.roomType)}｜${Ltext(su.areaSqm)}\n💰 ${isCn ? '开价总价' : '開價總價'}：${pStr}\n⚖️ ${Ltext(su.quotaDetail)}\n🧾 ${Ltext(su.paymentDetail)}\n\n👇 ${isCn ? `点击查看 ${su.photos.length} 张实拍照片与预约看房：` : `點擊查看 ${su.photos.length} 張實拍照片與預約看屋：`}`;
          } else {
            sText = `💎 【${brand}｜${pName}（${dist}）】\n👇 點擊查看實屋出售詳情：`;
          }
          shareSiteItem(`【${brand}】${pName}`, sText, { sale: p.id, unit: su ? su.id : unitParam });
        } else if (isRentView) {
          const payload = buildRentalSharePayload(p, unitParam);
          shareSiteItem(payload.title, payload.text, { rent: p.id, unit: unitParam });
        } else {
          const payload = buildProjectSharePayload(p);
          shareSiteItem(payload.title, payload.text, { project: p.id });
        }
      });
    }
    const roiBtn = $('#modal-embed-roi');
    if (roiBtn) {
      roiBtn.addEventListener('click', () => {
        applyProjectToRoi(p);
        closeProjectModal();
        window._gsSwitchTab('roi');
      });
    }
    $('#project-modal').hidden = false;
  }

  function openSaleModal(projectId, unitId) {
    const p = DATA.projects.find((item) => item.id === projectId) || DATA.projects[0];
    if (!p) return;
    state.selectedProjectId = p.id;
    let sUrl = `./rentals.html?id=${encodeURIComponent(p.id)}&mode=sale`;
    if (unitId) sUrl += `&unit=${encodeURIComponent(unitId)}`;
    sUrl += '&embed=1';
    openEmbeddedBrochure(p, sUrl);
  }

  function openRentalModal(projectId, unitId, role) {
    const p = DATA.projects.find((item) => item.id === projectId) || DATA.projects.find((item) => item.id === 'define') || DATA.projects[0];
    if (!p) return;
    state.selectedProjectId = p.id;
    let rUrl = `./rentals.html?id=${encodeURIComponent(p.id)}`;
    if (unitId) rUrl += `&unit=${encodeURIComponent(unitId)}`;
    if (role) rUrl += `&role=${encodeURIComponent(role)}`;
    rUrl += '&embed=1';
    openEmbeddedBrochure(p, rUrl);
  }

  function openProjectModal(projectId) {
    const p = DATA.projects.find((item) => item.id === projectId);
    if (!p) return;
    state.selectedProjectId = projectId;

    // 若此建案設定為嵌入式完整旗艦專頁，直接於主網站內開啟（頂部與底部導覽列全程保留）
    if (p.embedDetailUrl) {
      openEmbeddedBrochure(p, p.embedDetailUrl);
      return;
    }

    const backdrop = $('#project-modal');
    if (backdrop) backdrop.classList.remove('is-embed-backdrop');
    const sheet = $('#project-modal .modal-sheet');
    if (sheet) sheet.classList.remove('modal-sheet-embed');

    const images = p.images || [];
    const activeImg = images[0] || { src: './assets/icons/og-cover.jpg', caption: { tw: '' } };
    const grabUrl = buildGrabUrl(p.lat, p.lng, Ltext(p.name));

    // 以目前匯率換算參考最低總價
    const usdMin = p.totalPriceMinVnd / state.rates.VND;
    const approxText = (state.lang === 'en' || state.lang === 'vi')
      ? t('map.approxConvert', {
          twd: ((usdMin * state.rates.TWD) / 1e6).toFixed(2),
          usd: Math.round(usdMin / 1000).toLocaleString()
        })
      : t('map.approxConvert', {
          twd: Math.round((usdMin * state.rates.TWD) / 10000).toLocaleString(),
          usd: (usdMin / 10000).toFixed(1)
        });

    const tags = p.tags[state.lang] || (state.lang === 'vi' ? p.tags.en : null) || p.tags.tw || [];

    const backLabel = state.lang === 'vi' ? 'Bản đồ' : state.lang === 'en' ? 'Back' : (state.lang === 'cn' ? '返回地图' : '返回地圖');
    $('#modal-body').innerHTML = `
      <div class="modal-backbar">
        <button type="button" id="modal-back-btn" class="modal-back-btn">‹ ${backLabel}</button>
        <span class="modal-back-title">${Ltext(p.name)}</span>
        <span style="width:62px;"></span>
      </div>
      <div class="modal-hero">
        <img id="modal-main-img" class="modal-hero-img" src="${activeImg.src}" alt="${Ltext(p.name)}">
        <div class="modal-hero-caption">
          <span id="modal-main-caption">${Ltext(activeImg.caption)}</span>
          <span class="zoom-pill">🔍 ${t('map.gallery').split('（')[0]}</span>
        </div>
      </div>

      ${images.length > 1 ? `
        <div class="thumb-strip" id="modal-thumbs">
          ${images.map((img, idx) => `
            <button type="button" class="thumb-item ${idx === 0 ? 'active' : ''}" data-idx="${idx}">
              <img src="${img.src}" alt="${Ltext(img.caption)}">
            </button>
          `).join('')}
        </div>
      ` : ''}

      <div class="modal-content">
        <div class="modal-title-row">
          <span class="badge badge-${p.status}">${t(`status.${p.status}`)}</span>
          <h2>${Ltext(p.name)}</h2>
        </div>
        <div class="modal-subtitle">${fmtDeveloper(p.developer)} ・ ${Ltext(p.locationText)}</div>

        <div class="kpi-grid">
          <div class="kpi-card">
            <small>${t('map.pricePerSqm')}</small>
            <strong>${Ltext(p.pricePerSqmText)}</strong>
          </div>
          <div class="kpi-card">
            <small>${t('map.totalPrice')}</small>
            <strong>${Ltext(p.totalPriceRangeText)}</strong>
          </div>
          <div class="kpi-card">
            <small>${t('map.area')}</small>
            <strong>${p.areaRangeText}</strong>
          </div>
          <div class="kpi-card">
            <small>${t('map.handover')}</small>
            <strong>${Ltext(p.handover)}</strong>
          </div>
        </div>
        <p class="fx-approx">≈ ${approxText}</p>

        <div class="modal-actions-grid">
          <a href="${DATA.brand.lineUrl}" target="_blank" rel="noopener" class="btn-line-primary">
            <span>💬</span><span>${t('map.btnLine')}</span>
          </a>
          <button type="button" id="modal-copy-inq" class="btn-outline">
            <span>📋</span><span>${t('map.btnCopyInquiry')}</span>
          </button>
          <a href="${p.mapsUrl}" target="_blank" rel="noopener" class="btn-outline">
            <span>🧭</span><span>${t('map.btnNavigate')}</span>
          </a>
          <a href="${grabUrl}" target="_blank" rel="noopener" class="btn-grab">
            <span>🚗</span><span>${t('map.btnGrab')}</span>
          </a>
        </div>
        ${p.detailPageUrl ? `
        <button type="button" id="modal-open-flagship" class="btn-gold-full" style="margin-bottom: 10px;">
          <span>📖</span><span>${t('map.btnFullPage')}</span>
        </button>
        ` : ''}
        <button type="button" id="modal-to-roi" class="btn-outline" style="width:100%;justify-content:center;margin-bottom: 18px;">
          <span>🧮</span><span>${t('map.btnCalc')}</span>
        </button>

        <div class="spec-table">
          <div class="spec-row"><span>${t('map.developer')}</span><div>${fmtDeveloper(p.developer)}</div></div>
          <div class="spec-row"><span>${t('map.district')}</span><div>${Ltext(p.locationText)}</div></div>
          <div class="spec-row"><span>${t('map.unitTypes')}</span><div>${Ltext(p.unitTypes)}</div></div>
          <div class="spec-row"><span>${t('map.ownership')}</span><div>${Ltext(p.ownership)}</div></div>
          <div class="spec-row"><span>${t('map.scale')}</span><div>${Ltext(p.scale)}</div></div>
        </div>

        <div class="modal-section">
          <h4>${t('map.highlights')}</h4>
          <div class="project-card-specs">
            ${tags.map((tag) => `<span class="spec-pill">${tag}</span>`).join('')}
          </div>
        </div>

        <div class="modal-section">
          <h4>${t('map.intro')}</h4>
          <p>${Ltext(p.summary)}</p>
        </div>

        <div class="disclaimer-box">
          <strong>${t('map.disclaimerTitle')}</strong>
          ${Ltext(p.disclaimer)}
        </div>
      </div>
    `;

    const backBtn = $('#modal-back-btn');
    if (backBtn) backBtn.addEventListener('click', closeProjectModal);

    let currentImgIdx = 0;
    const mainImg = $('#modal-main-img');
    const mainCap = $('#modal-main-caption');

    mainImg.addEventListener('click', () => openLightbox(images, currentImgIdx));

    $$('#modal-thumbs .thumb-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentImgIdx = Number(btn.dataset.idx);
        const target = images[currentImgIdx];
        mainImg.src = target.src;
        mainCap.textContent = Ltext(target.caption);
        $$('#modal-thumbs .thumb-item').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    $('#modal-copy-inq').addEventListener('click', () => {
      const msg = t('map.inquiryTemplate', { name: Ltext(p.name) });
      copyText(msg, t('map.copiedInquiry'));
    });

    const modalLineBtn = $('#modal-body .btn-line-primary');
    if (modalLineBtn) {
      modalLineBtn.addEventListener('click', (e) => {
        e.__gsAutoCopied = true;
        const msg = t('map.inquiryTemplate', { name: Ltext(p.name) });
        copyText(msg, t('map.copiedInquiry'));
      });
    }

    const openFlagshipBtn = $('#modal-open-flagship');
    if (openFlagshipBtn && p.detailPageUrl) {
      openFlagshipBtn.addEventListener('click', () => {
        openEmbeddedBrochure(p, p.detailPageUrl);
      });
    }

    $('#modal-to-roi').addEventListener('click', () => {
      applyProjectToRoi(p);
      closeProjectModal();
      window._gsSwitchTab('roi');
    });

    $('#project-modal').hidden = false;
  }

  function closeProjectModal() {
    const backdrop = $('#project-modal');
    if (backdrop) backdrop.classList.remove('is-embed-backdrop');
    const sheet = $('#project-modal .modal-sheet');
    if (sheet) sheet.classList.remove('modal-sheet-embed');
    if (backdrop) backdrop.hidden = true;
    document.title = t('appTitle');
  }

  function openLightbox(images, startIdx) {
    if (!images || images.length === 0) return;
    state.lightboxImages = images;
    state.lightboxIndex = startIdx;
    renderLightboxFrame();
    $('#lightbox').hidden = false;
  }

  function renderLightboxFrame() {
    const img = state.lightboxImages[state.lightboxIndex];
    if (!img) return;
    $('#lb-img').src = img.src;
    $('#lb-caption').textContent = `${state.lightboxIndex + 1} / ${state.lightboxImages.length}　${Ltext(img.caption)}`;
  }

  function bindModalAndLightbox() {
    $('#modal-close').addEventListener('click', closeProjectModal);
    $('#project-modal').addEventListener('click', (e) => {
      if (e.target.id === 'project-modal') closeProjectModal();
    });
    window.addEventListener('message', (e) => {
      if (e && e.data && e.data.type === 'GS_CLOSE_MODAL') {
        closeProjectModal();
      } else if (e && e.data && e.data.type === 'GS_JUMP_TAB' && e.data.tab) {
        closeProjectModal();
        if (window._gsSwitchTab) window._gsSwitchTab(e.data.tab);
      } else if (e && e.data && e.data.type === 'GS_SET_TITLE' && e.data.title) {
        document.title = e.data.title;
      } else if (e && e.data && e.data.type === 'GS_COPY_TEXT' && e.data.text) {
        copyText(e.data.text, e.data.toast || '');
      } else if (e && e.data && e.data.type === 'GS_LANG_SYNC' && e.data.lang) {
        const nl = String(e.data.lang).toLowerCase();
        if (['tw', 'cn', 'en', 'vi'].includes(nl) && state.lang !== nl) {
          state.lang = nl;
          try { localStorage.setItem('gs_lang', state.lang); } catch (_) {}
          applyLanguage();
        }
      }
    });

    $('#lb-close').addEventListener('click', () => { $('#lightbox').hidden = true; });
    $('#lightbox').addEventListener('click', (e) => {
      if (e.target.id === 'lightbox') $('#lightbox').hidden = true;
    });
    $('#lb-prev').addEventListener('click', () => {
      state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxImages.length) % state.lightboxImages.length;
      renderLightboxFrame();
    });
    $('#lb-next').addEventListener('click', () => {
      state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxImages.length;
      renderLightboxFrame();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!$('#lightbox').hidden) $('#lightbox').hidden = true;
        else if (!$('#project-modal').hidden) closeProjectModal();
      } else if (!$('#lightbox').hidden) {
        if (e.key === 'ArrowLeft') $('#lb-prev').click();
        if (e.key === 'ArrowRight') $('#lb-next').click();
      }
    });
  }

  // =========================================================================
  // 5. 跨國買房匯率換算（自動抓取即時匯率 + 離線快取 + 自訂微調）
  // =========================================================================
  function loadSavedRates() {
    try {
      const saved = JSON.parse(localStorage.getItem('gs_rates_v1') || 'null');
      if (saved && saved.rates && saved.rates.VND) {
        state.rates = Object.assign({}, DATA.fallbackRatesPerUsd, saved.rates);
        state.rateSource = saved.source || 'fallback';
      }
    } catch (_) {}
  }

  function saveRates() {
    try {
      localStorage.setItem('gs_rates_v1', JSON.stringify({
        rates: state.rates,
        source: state.rateSource,
        updatedAt: Date.now()
      }));
    } catch (_) {}
  }

  function fetchLiveRates(forceToast) {
    if (state.rateSource === 'custom' && !forceToast) return;
    fetch('https://open.er-api.com/v6/latest/USD')
      .then((res) => res.json())
      .then((json) => {
        if (json && json.result === 'success' && json.rates && json.rates.VND) {
          CURRENCIES.forEach((c) => {
            if (json.rates[c.code]) state.rates[c.code] = json.rates[c.code];
          });
          state.rateSource = 'live';
          saveRates();
          renderRateSection();
          calculateRoi();
          if (forceToast) showToast(t('rate.liveBadge'));
        }
      })
      .catch(() => {
        if (forceToast) showToast(t('rate.fallbackBadge'));
      });
  }

  function formatReadableUnit(code, amount) {
    if (!isFinite(amount) || amount <= 0) return '';
    if (code === 'VND') {
      if (state.lang === 'en') {
        if (amount < 1e9) return `≈ ${Number((amount / 1e6).toFixed(1))} Million VND`;
        return t('rate.readableVnd', { n: (amount / 1e9).toFixed(2) });
      }
      if (state.lang === 'vi') {
        if (amount < 1e9) return `≈ ${Number((amount / 1e6).toFixed(1)).toString().replace('.', ',')} Triệu VNĐ`;
        return t('rate.readableVnd', { n: (amount / 1e9).toFixed(2) });
      }
      if (amount < 1e8) {
        const wanVal = Math.round(amount / 1e4).toLocaleString();
        return state.lang === 'cn' ? `约 ${wanVal} 万越盾` : `約 ${wanVal} 萬越盾`;
      }
      return t('rate.readableVnd', { n: Number((amount / 1e8).toFixed(2)) });
    }
    if (state.lang !== 'en' && state.lang !== 'vi' && amount >= 10000) {
      return `${t('rate.readableWan', { n: (amount / 10000).toFixed(1) })} ${t(`rate.currencies.${code}.name`)}`;
    }
    return '';
  }

  function renderRateSection() {
    const badgeKey =
      state.rateSource === 'live' ? 'rate.liveBadge' :
      state.rateSource === 'custom' ? 'rate.customBadge' : 'rate.fallbackBadge';
    $('#rate-status-badge').textContent = t(badgeKey);

    // 快捷房產金額按鈕
    const presets = t('rate.presetLabels') || [];
    $('#rate-presets').innerHTML = presets.map((p, idx) =>
      `<button type="button" class="preset-btn" data-pidx="${idx}">${p.label}</button>`
    ).join('');
    $$('#rate-presets .preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = presets[Number(btn.dataset.pidx)];
        state.baseUsdAmount = p.val / state.rates[p.code];
        syncCurrencyInputs(null);
      });
    });

    // 自訂匯率欄位
    $('#custom-rate-inputs').innerHTML = CURRENCIES.filter((c) => c.code !== 'USD').map((c) => `
      <div class="custom-rate-item">
        <label>${getCurrencyFlagSvg(c.code, true)} ${c.code}</label>
        <input type="number" step="any" data-rate-code="${c.code}" value="${Number(state.rates[c.code].toFixed(2))}">
      </div>
    `).join('');
    $$('#custom-rate-inputs input').forEach((inp) => {
      inp.addEventListener('input', () => {
        const v = parseFloat(inp.value);
        if (v > 0) {
          state.rates[inp.dataset.rateCode] = v;
          state.rateSource = 'custom';
          saveRates();
          $('#rate-status-badge').textContent = t('rate.customBadge');
          syncCurrencyInputs(null);
          calculateRoi();
        }
      });
    });

    // 五大幣別輸入卡
    $('#currency-list').innerHTML = CURRENCIES.map((c) => {
      const info = t(`rate.currencies.${c.code}`);
      const val = state.baseUsdAmount * state.rates[c.code];
      return `
        <div class="currency-card">
          <div class="curr-code">
            <span class="curr-flag">${getCurrencyFlagSvg(c.code, false)}</span>
            <div>
              <strong>${c.code}</strong>
              <small>${info.name}</small>
            </div>
          </div>
          <div class="curr-input-wrap">
            <input class="curr-input" type="text" inputmode="decimal" data-curr="${c.code}" value="${Math.round(val).toLocaleString('en-US')}">
            <div class="curr-readable" data-readable="${c.code}">${formatReadableUnit(c.code, val)}</div>
          </div>
        </div>
      `;
    }).join('');

    $$('.curr-input').forEach((inp) => {
      inp.addEventListener('focus', () => {
        const raw = inp.value.replace(/,/g, '');
        inp.value = raw;
        inp.select();
      });
      inp.addEventListener('blur', () => {
        const num = parseFloat(inp.value.replace(/,/g, ''));
        if (isFinite(num)) inp.value = Math.round(num).toLocaleString('en-US');
      });
      inp.addEventListener('input', () => {
        const clean = parseFloat(inp.value.replace(/,/g, ''));
        if (!isFinite(clean) || clean < 0) return;
        const code = inp.dataset.curr;
        state.baseUsdAmount = clean / state.rates[code];
        syncCurrencyInputs(code);
      });
    });
  }

  function syncCurrencyInputs(skipCode) {
    CURRENCIES.forEach((c) => {
      const val = state.baseUsdAmount * state.rates[c.code];
      const inp = document.querySelector(`.curr-input[data-curr="${c.code}"]`);
      const readable = document.querySelector(`[data-readable="${c.code}"]`);
      if (inp && c.code !== skipCode) {
        inp.value = Math.round(val).toLocaleString('en-US');
      }
      if (readable) {
        readable.textContent = formatReadableUnit(c.code, val);
      }
    });
  }

  function bindRateEvents() {
    $('#btn-refresh-rate').addEventListener('click', () => {
      state.rateSource = 'fallback';
      fetchLiveRates(true);
    });
    $('#btn-toggle-custom-rate').addEventListener('click', () => {
      $('#custom-rate-panel').hidden = !$('#custom-rate-panel').hidden;
    });
    $('#btn-reset-rates').addEventListener('click', () => {
      state.rates = Object.assign({}, DATA.fallbackRatesPerUsd);
      state.rateSource = 'fallback';
      saveRates();
      renderRateSection();
      fetchLiveRates(true);
    });
  }

  // =========================================================================
  // 6. 房價／租金投報（ROI）試算器
  // =========================================================================
  function renderRoiProjectPresets() {
    const container = $('#roi-project-presets');
    if (!container) return;

    const searchPlaceholder = state.lang === 'vi'
      ? 'Tìm nhanh tên dự án hoặc quận (VD: Midtown, Eaton)…'
      : state.lang === 'en'
      ? 'Search project name or district...'
      : (state.lang === 'cn' ? '输入关键字快速筛选建案（如 Midtown、Eaton）' : '輸入關鍵字快速篩選建案（如 Midtown、Eaton）');
    const selectPlaceholder = state.lang === 'vi'
      ? `— Chọn dự án để áp dụng (${DATA.projects.length} dự án) —`
      : state.lang === 'en'
      ? `— Select from ${DATA.projects.length} projects —`
      : (state.lang === 'cn' ? `— 请选择要套用的建案（共 ${DATA.projects.length} 案）—` : `— 請選擇要套用的建案（共 ${DATA.projects.length} 案）—`);

    container.classList.remove('chip-row');
    container.classList.add('roi-preset-selector');
    container.innerHTML = `
      <div class="roi-preset-controls">
        <div class="roi-preset-search-wrap">
          <span class="roi-preset-ico">🔍</span>
          <input id="roi-preset-filter" type="search" class="roi-preset-search" placeholder="${searchPlaceholder}" autocomplete="off">
        </div>
        <select id="roi-project-select" class="roi-preset-select" aria-label="${selectPlaceholder}"></select>
      </div>
    `;

    const sel = $('#roi-project-select');
    const inp = $('#roi-preset-filter');

    const populateOptions = (q) => {
      const kw = (q || '').trim().toLowerCase();
      const filtered = DATA.projects.filter((p) => {
        if (!kw) return true;
        const hay = `${p.name.tw} ${p.name.cn} ${p.name.en} ${p.district.tw} ${p.district.en} ${p.developer}`.toLowerCase();
        return hay.includes(kw);
      });

      const byDist = new Map();
      const otherLbl = state.lang === 'vi' ? 'Khác' : state.lang === 'en' ? 'Other' : '其他';
      filtered.forEach((p) => {
        const d = Ltext(p.district) || otherLbl;
        if (!byDist.has(d)) byDist.set(d, []);
        byDist.get(d).push(p);
      });

      const foundLabel = state.lang === 'vi'
        ? `Tìm thấy ${filtered.length} dự án phù hợp (nhấn chọn)`
        : state.lang === 'en'
        ? `Found ${filtered.length} matching project(s)`
        : (state.lang === 'cn' ? `找到 ${filtered.length} 个符合建案（点击选择）` : `找到 ${filtered.length} 個符合建案（點擊選擇）`);
      let html = `<option value="">${kw ? foundLabel : selectPlaceholder}</option>`;
      byDist.forEach((items, dist) => {
        html += `<optgroup label="📍 ${dist}（${items.length}）">`;
        items.forEach((p) => {
          const priceShort = state.lang === 'vi'
            ? `${Math.round(p.unitPriceVnd / 1e6)} tr/m²`
            : state.lang === 'en'
            ? `${Math.round(p.unitPriceVnd / 1e6)}M/㎡`
            : `${Math.round(p.unitPriceVnd / 1e4)}${state.lang === 'cn' ? '万' : '萬'}/㎡`;
          html += `<option value="${p.id}">${Ltext(p.name)}（${priceShort}）</option>`;
        });
        html += `</optgroup>`;
      });
      sel.innerHTML = html;
      if (state.selectedProjectId && filtered.some((x) => x.id === state.selectedProjectId)) {
        sel.value = state.selectedProjectId;
      }
    };

    populateOptions('');

    sel.addEventListener('change', () => {
      const p = DATA.projects.find((item) => item.id === sel.value);
      if (p) applyProjectToRoi(p);
    });
    inp.addEventListener('input', () => populateOptions(inp.value));
  }

  function applyProjectToRoi(p) {
    const area = p.defaultCalcAreaSqm || 70;
    const estPriceBillion = Number(((p.unitPriceVnd * area) / 1e8).toFixed(1));
    const estRentWan = Math.round((p.defaultCalcRentVnd || 28000000) / 1e4);

    $('#roi-price').value = estPriceBillion;
    $('#roi-price-range').value = Math.min(200, Math.max(15, estPriceBillion));
    $('#roi-area').value = area;
    $('#roi-rent').value = estRentWan;
    calculateRoi();
    showToast(`${Ltext(p.name)}`);
  }

  function calculateRoi() {
    const priceBillion = parseFloat($('#roi-price').value) || 0; // 億越盾
    const totalVnd = priceBillion * 1e8;
    const areaSqm = parseFloat($('#roi-area').value) || 1;
    const monthlyRentWan = parseFloat($('#roi-rent').value) || 0;
    const monthlyRentVnd = monthlyRentWan * 1e4;
    const expensePct = Math.min(90, Math.max(0, parseFloat($('#roi-expense').value) || 0));

    // 匯率換算參考
    const totalUsd = totalVnd / state.rates.VND;
    const totalTwdWan = (totalUsd * state.rates.TWD) / 10000;
    const totalCnyWan = (totalUsd * state.rates.CNY) / 10000;
    const wanChar = state.lang === 'cn' ? '万' : '萬';
    const pingChar = state.lang === 'vi' ? 'bình' : state.lang === 'en' ? 'ping' : '坪';
    $('#roi-price-fx').textContent = state.lang === 'vi'
      ? `= ${Number((totalVnd / 1e9).toFixed(2))} Tỷ VNĐ ｜ ≈ US$ ${Math.round(totalUsd).toLocaleString()} ｜ NT$ ${(totalTwdWan / 100).toFixed(2)}M`
      : state.lang === 'en'
      ? `≈ US$ ${Math.round(totalUsd).toLocaleString()} | NT$ ${(totalTwdWan / 100).toFixed(2)}M | ¥ ${(totalCnyWan / 100).toFixed(2)}M`
      : `≈ NT$ ${Math.round(totalTwdWan).toLocaleString()} ${wanChar} ｜ ¥ ${Math.round(totalCnyWan).toLocaleString()} ${wanChar} ｜ US$ ${Math.round(totalUsd).toLocaleString()}`;

    const annualGrossVnd = monthlyRentVnd * 12;
    const annualNetVnd = annualGrossVnd * (1 - expensePct / 100);

    const grossYield = totalVnd > 0 ? (annualGrossVnd / totalVnd) * 100 : 0;
    const netYield = totalVnd > 0 ? (annualNetVnd / totalVnd) * 100 : 0;
    const payback = annualNetVnd > 0 ? totalVnd / annualNetVnd : 0;

    // 單價（每平米 & 每坪，1 坪 = 3.305785 ㎡）
    const pricePerSqmVnd = totalVnd / areaSqm;
    const pricePerPingTwdWan = ((pricePerSqmVnd * 3.305785) / state.rates.VND) * state.rates.TWD / 10000;

    // 全現金購屋：每月淨租金現金流
    const monthlyNetCashflowVnd = annualNetVnd / 12;

    // 更新畫面
    $('#res-gross-yield').textContent = `${grossYield.toFixed(2)}%`;
    $('#res-net-yield').textContent = `${netYield.toFixed(2)}%`;

    const annualNetTwdWan = ((annualNetVnd / state.rates.VND) * state.rates.TWD) / 10000;
    const annualNetUsd = annualNetVnd / state.rates.VND;
    $('#res-annual-net').textContent = state.lang === 'vi'
      ? `${Number((annualNetVnd / 1e6).toFixed(1))} Triệu VNĐ (≈ $${Math.round(annualNetUsd).toLocaleString()})`
      : state.lang === 'en'
      ? `${Number((annualNetVnd / 1e9).toFixed(2))}B VND (≈ $${Math.round(annualNetUsd).toLocaleString()})`
      : `${Number((annualNetVnd / 1e8).toFixed(2))} ${t('roi.billionVnd')}（≈ NT$${Number(annualNetTwdWan.toFixed(1))}${wanChar} / $${Math.round(annualNetUsd).toLocaleString()}）`;
    $('#res-payback').textContent = payback > 0 ? `${Number(payback.toFixed(1))} ${t('roi.yearsUnit')}` : '-';
    const sqmWan = Math.round(pricePerSqmVnd / 1e4);
    $('#res-unit-sqm').textContent = state.lang === 'vi'
      ? `${Math.round(pricePerSqmVnd / 1e6)} Triệu VNĐ / m²`
      : state.lang === 'en'
      ? `${Math.round(pricePerSqmVnd / 1e6)}M VND / m²`
      : (sqmWan >= 10000
        ? `${Number((sqmWan / 10000).toFixed(2))} ${t('roi.billionVnd')} / ㎡`
        : `${sqmWan.toLocaleString()} ${t('roi.millionVnd')} / ㎡`);
    const roiBtnLbl = $('#roi-line-label');
    if (roiBtnLbl) {
      roiBtnLbl.textContent = state.lang === 'vi'
        ? 'Tự động sao chép kết quả ROI & mở LINE tư vấn'
        : state.lang === 'en'
        ? 'Auto-Copy ROI Summary & Open LINE Advisor'
        : (state.lang === 'cn' ? '自动复制试算条件并开启 LINE 预约看房' : '自動複製試算條件並開啟 LINE 預約看房');
    }
    $('#res-unit-ping').textContent = (state.lang === 'en' || state.lang === 'vi')
      ? `≈ NT$ ${Math.round(pricePerPingTwdWan * 10000).toLocaleString()} / ${pingChar}`
      : `≈ NT$ ${Number(pricePerPingTwdWan.toFixed(1))} ${t('roi.wanTwd')} / ${pingChar}`;

    const cfTwd = ((monthlyNetCashflowVnd / state.rates.VND) * state.rates.TWD);
    const cfUsd = monthlyNetCashflowVnd / state.rates.VND;
    const cfWan = Math.round(monthlyNetCashflowVnd / 1e4);
    const cfStrZh = cfWan >= 10000
      ? `${Number((cfWan / 10000).toFixed(2))} ${t('roi.billionVnd')}`
      : `${cfWan} ${t('roi.millionVnd')}`;
    $('#res-cashflow').textContent = state.lang === 'vi'
      ? `${Number((monthlyNetCashflowVnd / 1e6).toFixed(1))} Triệu VNĐ (≈ $${Math.round(cfUsd).toLocaleString()})`
      : state.lang === 'en'
      ? `${cfWan.toLocaleString()} ${t('roi.millionVnd')} (≈ $${Math.round(cfUsd).toLocaleString()})`
      : `${cfStrZh}（≈ NT$${Math.round(cfTwd).toLocaleString()}）`;
  }

  function bindRoiEvents() {
    const priceInput = $('#roi-price');
    const priceRange = $('#roi-price-range');

    priceInput.addEventListener('input', () => {
      priceRange.value = Math.min(200, Math.max(15, parseFloat(priceInput.value) || 15));
      calculateRoi();
    });
    priceRange.addEventListener('input', () => {
      priceInput.value = priceRange.value;
      calculateRoi();
    });

    ['#roi-area', '#roi-rent', '#roi-expense'].forEach((id) => {
      const el = $(id);
      if (el) el.addEventListener('input', calculateRoi);
    });

    const roiLineBtn = $('#roi-line-link');
    if (roiLineBtn) {
      roiLineBtn.addEventListener('click', (e) => {
        e.__gsAutoCopied = true;
        const sel = $('#roi-project-select');
        const pObj = sel && sel.value ? DATA.projects.find((x) => x.id === sel.value) : null;
        const pTag = pObj ? `「${Ltext(pObj.name).replace(/（[^）]*）/g, '').trim()}」` : '';
        const pBil = $('#roi-price')?.value || '';
        const area = $('#roi-area')?.value || '';
        const rentW = $('#roi-rent')?.value || '';
        const gross = $('#res-gross-yield')?.textContent || '';
        const net = $('#res-net-yield')?.textContent || '';
        let msg = '';
        let okToast = '';
        if (state.lang === 'vi') {
          msg = `Xin chào BĐS Giang Sơn, tôi vừa tính thử ROI ${pTag ? `dự án ${pTag} ` : ''}(Tổng giá: ${Number((parseFloat(pBil || 0) / 10).toFixed(2))} Tỷ VNĐ, Diện tích: ${area}m², Giá thuê dự kiến: ${Math.round(parseFloat(rentW || 0) / 100)} Triệu/tháng → Tỷ suất gộp ${gross} / ròng ${net}). Nhờ chuyên viên tư vấn căn thực tế giúp tôi!`;
          okToast = '✅ Đã sao chép kết quả ROI! Hãy nhấn "Dán (Paste)" vào khung chat LINE.';
        } else if (state.lang === 'en') {
          msg = `Hi Giang Son Property, I ran an ROI estimate ${pTag ? `for ${pTag} ` : ''}(Price: ${Number((parseFloat(pBil || 0) / 10).toFixed(2))}B VND, Area: ${area}m², Est. Rent: ${Math.round(parseFloat(rentW || 0) / 100)}M VND/mo → Gross ${gross} / Net ${net}). Please share matching available units!`;
          okToast = '✅ ROI summary copied! Simply Paste it into the LINE chat.';
        } else if (state.lang === 'cn') {
          msg = `您好，我在越南江山不动产官网使用投报试算${pTag ? `（套用楼盘：${pTag}）` : ''}：总价 ${pBil} 亿越盾、面积 ${area}㎡、预估月租 ${rentW} 万越盾（毛投报 ${gross}／净投报 ${net}），想请顾问协助推荐符合预算的房源与预约看房！`;
          okToast = '✅ 已自动复制试算条件！开启 LINE 后直接「粘贴」即可发送给顾问';
        } else {
          msg = `您好，我在越南江山不動產官網使用投報試算${pTag ? `（套用建案：${pTag}）` : ''}：總價 ${pBil} 億越盾、面積 ${area}㎡、預估月租 ${rentW} 萬越盾（毛投報 ${gross}／淨投報 ${net}），想請顧問協助推薦符合預算的房源與預約看房！`;
          okToast = '✅ 已自動複製試算條件！開啟 LINE 後直接「貼上」即可傳送給顧問';
        }
        copyText(msg, okToast);
      });
    }
  }

  // =========================================================================
  // 7. 買房須知／稅費與法規指南（含江山精品電子書雙書架）
  // =========================================================================
  const GS_EBOOKS = [
    {
      id: 'hcmc-guide-2026',
      url: './ebooks/hcmc-property-guide-2026.html',
      urlVi: './ebooks/hcmc-property-guide-2026-vi.html',
      cover: './assets/ebooks/cover-guide-2026.jpg',
      miniTag: {
        tw: '2026–2027 旗艦版',
        cn: '2026–2027 旗舰版',
        en: '2026–2027 Flagship',
        vi: 'Phiên bản 2026–2027'
      },
      miniTitle: {
        tw: '胡志明市置產<br>入門完全指南',
        cn: '胡志明市置产<br>入门完全指南',
        en: 'HCMC Property<br>Buyer Guide',
        vi: 'Cẩm Nang Đầu Tư<br>BĐS TP.HCM'
      },
      title: {
        tw: '胡志明市置產入門完全指南 2026–2027',
        cn: '胡志明市置产入门完全指南 2026–2027',
        en: 'Ho Chi Minh City Property Guide 2026–2027',
        vi: 'Cẩm Nang Đầu Tư BĐS TP.HCM 2026–2027'
      },
      pills: {
        tw: ['10 大章節＋詞彙表', '約 15–20 分鐘', '免費全文'],
        cn: ['10 大章节＋词汇表', '约 15–20 分钟', '免费全文'],
        en: ['10 Chapters + Glossary', '15–20 min read', 'Free'],
        vi: ['10 Chương + Thuật ngữ', '15–20 phút đọc', 'Miễn phí']
      },
      desc: {
        tw: '涵蓋胡志明六大板塊單價圖表、外國人 30% 配額、資金合規匯出入、真實淨投報公式與買房實戰 8 步驟。',
        cn: '涵盖胡志明六大板块单价图表、外国人 30% 配额、资金合规汇出入、真实净投报公式与买房实战 8 步骤。',
        en: 'Full market breakdown across 6 core HCMC districts, foreign quota rules, net ROI formula, and 8 buying steps.',
        vi: 'Phân tích mặt bằng giá 6 khu vực trọng điểm TP.HCM, hạn mức 30%, công thức tính ROI ròng và quy trình mua nhà 8 bước.'
      }
    },
    {
      id: 'vietnam-tax-legal',
      url: './ebooks/vietnam-tax-legal-guide.html',
      urlVi: './ebooks/vietnam-tax-legal-guide-vi.html',
      cover: './assets/ebooks/cover-tax-legal.jpg',
      miniTag: {
        tw: '法規避坑必讀',
        cn: '法规避坑必读',
        en: 'Legal Must-Read',
        vi: 'Pháp lý thiết yếu'
      },
      miniTitle: {
        tw: '越南置產稅費與<br>法律合規手冊',
        cn: '越南置产税费与<br>法律合规手册',
        en: 'Vietnam Tax &<br>Legal Handbook',
        vi: 'Sổ Tay Thuế &<br>Pháp Lý BĐS'
      },
      title: {
        tw: '越南置產稅費、法規與合規避坑手冊',
        cn: '越南置产税费、法规与合规避坑手册',
        en: 'Vietnam Property Tax & Legal Handbook',
        vi: 'Sổ Tay Thuế, Pháp Lý & Phòng Tránh Rủi Ro BĐS'
      },
      pills: {
        tw: ['9 大圖卡章節', '約 8–10 分鐘', '速讀必備'],
        cn: ['9 大图卡章节', '约 8–10 分钟', '速读必备'],
        en: ['9 Visual Chapters', '8–10 min read', 'Quick Read'],
        vi: ['9 Chương trực quan', '8–10 phút đọc', 'Đọc nhanh']
      },
      desc: {
        tw: '10 分鐘秒懂 30% 配額圖解、全週期稅費表、銀行水單生命線、嚴防人頭借名紅線與粉紅書 4 項盡調清單。',
        cn: '10 分钟秒懂 30% 配额图解、全周期税费表、银行水单生命线、严防人头借名红线与粉红书 4 项尽调清单。',
        en: 'Visual quick-reference covering 30% foreign quota, full tax schedule, remittance rules, and Pink Book due diligence.',
        vi: 'Tóm tắt trực quan hạn mức 30% người nước ngoài, biểu thuế trọn vòng đời, quy chuẩn chuyển tiền ngân hàng và 4 bước kiểm tra Sổ Hồng.'
      }
    }
  ];

  function getEbookUrl(eb) {
    return (state.lang === 'vi' && eb.urlVi) ? eb.urlVi : eb.url;
  }

  function openEbookModal(eb, hash = '') {
    const backdrop = $('#project-modal');
    if (backdrop) backdrop.classList.add('is-embed-backdrop');
    const sheet = $('#project-modal .modal-sheet');
    if (sheet) sheet.classList.add('modal-sheet-embed');
    const backLabel = t('guide.ebookBackBtn') || '返回買房須知';
    const openNewLabel = t('guide.ebookOpenNew') || '獨立視窗';
    const cleanHash = hash ? (hash.startsWith('#') ? hash : `#${hash}`) : '';
    const targetUrl = getEbookUrl(eb);
    const xlFlag = isLargeFontActive() ? '1' : '0';
    const embedUrl = `${targetUrl}?embed=1&xl=${xlFlag}&v=61${cleanHash}`;
    const standaloneUrl = `${targetUrl}?openExternalBrowser=1&v=61${cleanHash}`;
    document.title = `${Ltext(eb.title)}｜${Ltext(DATA.brand.name)}`;

    $('#modal-body').innerHTML = `
      <div class="modal-backbar">
        <button type="button" id="modal-back-btn" class="modal-back-btn">‹ ${backLabel}</button>
        <span class="modal-back-title">📚 ${Ltext(eb.title)}</span>
        <a href="${standaloneUrl}" target="_blank" rel="noopener" class="modal-back-btn modal-back-btn-sub">↗ ${openNewLabel}</a>
      </div>
      <iframe id="modal-embed-frame" class="embed-brochure-frame" src="${embedUrl}" title="${Ltext(eb.title)}"></iframe>
    `;
    const backBtn = $('#modal-back-btn');
    if (backBtn) backBtn.addEventListener('click', closeProjectModal);
    $('#project-modal').hidden = false;
  }

  function renderGuideSection() {
    // 江山精品電子書雙書架
    const shelfEl = $('#ebooks-shelf');
    if (shelfEl) {
      shelfEl.innerHTML = GS_EBOOKS.map((eb) => {
        const pills = eb.pills[state.lang] || (state.lang === 'vi' ? eb.pills.en : null) || eb.pills.tw;
        return `
          <article class="ebook-shelf-card">
            <div class="ebook-mini-cover" data-open-ebook="${eb.id}" role="button" tabindex="0" aria-label="${Ltext(eb.title)}">
              <img src="${eb.cover}?v=33" alt="${Ltext(eb.title)}" loading="lazy">
              <div class="ebook-mini-overlay">
                <span class="ebook-mini-tag">${Ltext(eb.miniTag)}</span>
                <div class="ebook-mini-title">${Ltext(eb.miniTitle)}</div>
              </div>
            </div>
            <div class="ebook-card-body">
              <div>
                <div class="ebook-card-pills">
                  ${pills.map((p) => `<span class="ebook-pill">${p}</span>`).join('')}
                </div>
                <h4>${Ltext(eb.title)}</h4>
                <p>${Ltext(eb.desc)}</p>
              </div>
              <div class="ebook-card-actions">
                <button type="button" class="ebook-btn-read" data-open-ebook="${eb.id}">📖 ${t('guide.ebookReadBtn')}</button>
                <button type="button" class="ebook-btn-share" data-share-ebook="${eb.id}">🔗 ${t('guide.ebookShareBtn')}</button>
              </div>
            </div>
          </article>
        `;
      }).join('');

      shelfEl.querySelectorAll('[data-open-ebook]').forEach((el) => {
        el.addEventListener('click', () => {
          const eb = GS_EBOOKS.find((x) => x.id === el.dataset.openEbook);
          if (eb) openEbookModal(eb);
        });
      });
      shelfEl.querySelectorAll('[data-share-ebook]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const eb = GS_EBOOKS.find((x) => x.id === btn.dataset.shareEbook);
          if (!eb) return;
          const base = window.location.href.split('?')[0].split('#')[0].replace(/index\.html$/i, '');
          const cleanBase = base.endsWith('/') ? base : `${base}/`;
          const shareUrl = `${cleanBase}${getEbookUrl(eb).replace(/^\.\//, '')}?openExternalBrowser=1&v=61`;
          copyText(shareUrl, t('guide.ebookCopied'));
        });
      });
    }

    // 最新建案動態
    $('#updates-list').innerHTML = DATA.updates.map((u) => `
      <article class="update-card">
        <div class="update-meta">
          <span class="badge badge-presale">${Ltext(u.badge)}</span>
          <span style="font-size:0.78rem;color:var(--text-muted);">${u.date}</span>
        </div>
        <h4>${Ltext(u.title)}</h4>
        <p>${Ltext(u.desc)}</p>
        ${u.projectId ? `<button type="button" class="btn-outline-sm" data-goto-project="${u.projectId}">🗺️ ${t('guide.viewProject')}</button>` : ''}
      </article>
    `).join('');

    $$('[data-goto-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.gotoProject;
        window._gsSwitchTab('map');
        setTimeout(() => {
          focusProjectOnMap(pid);
          openProjectModal(pid);
        }, 120);
      });
    });

    // 買家最常問 6 大快問快答 FAQ ＋ 導讀電子書
    const items = t('guide.items') || [];
    const faqSub = t('guide.faqSub') || '';
    const faqCta = t('guide.faqCta') || null;
    const accEl = $('#guide-accordion');
    if (accEl) {
      accEl.innerHTML = `
        ${faqSub ? `<p class="faq-intro">${faqSub}</p>` : ''}
        ${items.map((item, idx) => `
          <details class="accordion-item faq-item" ${idx === 0 ? 'open' : ''}>
            <summary>
              <span class="faq-q-wrap">
                ${item.tag ? `<span class="faq-q-badge">${item.tag}</span>` : ''}
                <span class="faq-q-title">${item.icon ? `${item.icon} ` : ''}${item.title}</span>
              </span>
            </summary>
            <div class="accordion-body">
              ${item.lead ? `<p class="faq-answer-lead"><strong></strong>${item.lead}</p>` : ''}
              <ul>
                ${(item.bullets || []).map((b) => `<li>${b}</li>`).join('')}
              </ul>
              ${item.ebookId ? `
                <div class="faq-ebook-row">
                  <button type="button" class="faq-ebook-link" data-open-ebook="${item.ebookId}" data-ebook-hash="${item.ebookHash || ''}">
                    <span>📖 ${item.ebookLabel}</span>
                    <span class="faq-ebook-arrow">→</span>
                  </button>
                </div>
              ` : ''}
            </div>
          </details>
        `).join('')}
        ${faqCta ? `
          <div class="faq-ebook-banner">
            <span class="faq-banner-badge">${faqCta.badge}</span>
            <h4>${faqCta.title}</h4>
            <p>${faqCta.desc}</p>
            <div class="faq-banner-actions">
              <button type="button" class="ebook-btn-read" data-open-ebook="hcmc-guide-2026">${faqCta.btnGuide}</button>
              <button type="button" class="ebook-btn-read faq-btn-secondary" data-open-ebook="vietnam-tax-legal">${faqCta.btnTax}</button>
              <a href="${DATA.brand.lineUrl}" target="_blank" rel="noopener" class="faq-btn-line">${faqCta.btnLine}</a>
            </div>
          </div>
        ` : ''}
      `;

      // 更新英文 / 簡體 / 越南文版的快答標籤文字
      if (state.lang !== 'tw') {
        const prefix = state.lang === 'vi' ? '💡 Giải đáp nhanh: ' : state.lang === 'en' ? '💡 Quick Answer: ' : '💡 重点快答：';
        accEl.querySelectorAll('.faq-answer-lead strong').forEach((el) => { el.textContent = prefix; });
      }

      accEl.querySelectorAll('[data-open-ebook]').forEach((el) => {
        el.addEventListener('click', () => {
          const eb = GS_EBOOKS.find((x) => x.id === el.dataset.openEbook);
          if (eb) openEbookModal(eb, el.dataset.ebookHash || '');
        });
      });
    }
  }

  // =========================================================================
  // 7B. 關於江山精品品牌專頁（支援三語切換）
  // =========================================================================
  function renderAboutSection() {
    const root = $('#about-root');
    if (!root) return;
    const a = t('about');
    if (!a) return;

    const officeUrl = DATA.brand.office.mapsUrl;
    const lineUrl = DATA.brand.lineUrl;

    root.innerHTML = `
      <section class="about-hero">
        <img src="./assets/about/hero-bg.jpg" alt="" class="about-hero-bg">
        <div class="about-hero-overlay"></div>
        <div class="about-hero-inner">
          <img src="./assets/icons/logo-transparent.png" alt="${a.heroTitle}" class="about-hero-logo">
          <span class="about-eyebrow">${a.eyebrow}</span>
          <h2>${a.heroTitle}</h2>
          <p class="about-hero-sub">${a.heroSubtitle}</p>
          <div class="about-pill-row">
            ${(a.badges || []).map((b) => `<span class="about-pill">✦ ${b}</span>`).join('')}
          </div>
          <div class="about-hero-ctas">
            <button type="button" class="btn-gold-full about-go-map" style="width:auto;padding:12px 24px;">🗺️ ${a.ctaMap}</button>
            <a href="${lineUrl}" target="_blank" rel="noopener" class="btn-line-primary" style="padding:12px 22px;">💬 ${a.ctaLine}</a>
          </div>
        </div>
      </section>

      <div class="page-container about-container">
        <!-- 江山緣起 + 認識江山 -->
        <div class="about-story-grid">
          <article class="about-story-card">
            <div class="about-story-media">
              <img src="./assets/about/office-story.jpg?v=33" alt="${a.originTitle}" loading="lazy">
            </div>
            <div class="about-story-body">
              <span class="about-kicker">OUR ORIGIN</span>
              <h3>${a.originTitle}</h3>
              <div class="about-story-lead">${a.originSubtitle}</div>
              <p>${a.originBody}</p>
            </div>
          </article>

          <article class="about-story-card">
            <div class="about-story-media about-team-media">
              <img src="./assets/about/core-team.png" alt="${a.teamCaption}" loading="lazy">
            </div>
            <div class="about-story-body">
              <span class="about-kicker">WHO WE ARE</span>
              <h3>${a.meetTitle}</h3>
              <div class="about-story-lead">${a.meetSubtitle}</div>
              <p>${a.meetBody}</p>
            </div>
          </article>
        </div>

        <!-- 四大核心價值 -->
        <div class="about-values-band">
          <img src="./assets/about/skyline-bg.jpg" alt="" class="about-band-bg" loading="lazy">
          <div class="about-band-overlay"></div>
          <div class="about-band-content">
            <span class="about-kicker">${a.valuesKicker}</span>
            <h3 class="about-sec-title">${a.valuesTitle}</h3>
            <div class="about-values-grid">
              ${(a.values || []).map((v) => `
                <div class="about-val-card">
                  <span class="about-val-num">${v.num}</span>
                  <h4>${v.title}</h4>
                  <p>${v.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- 服務範圍 -->
        <div class="panel-card about-scope-card">
          <span class="about-kicker">${a.scopeKicker}</span>
          <h3 class="about-sec-title">${a.scopeTitle}</h3>
          <p class="panel-desc">${a.scopeDesc}</p>
          <div class="about-scope-grid">
            ${(a.scopeItems || []).map((it) => `
              <div class="about-scope-item">
                <span class="about-scope-ico">${it.ico}</span>
                <strong>${it.name}</strong>
                <small>${it.sub}</small>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- 一站式七大管家服務 -->
        <div class="panel-card about-concierge-card">
          <span class="about-kicker">${a.conciergeKicker}</span>
          <h3 class="about-sec-title">${a.conciergeTitle}</h3>
          <p class="panel-desc">${a.conciergeSub}</p>
          <div class="about-steps-grid">
            ${(a.services || []).map((s, idx) => `
              <div class="about-step-item">
                <span class="about-step-num">0${idx + 1}</span>
                <p>${s}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- 底部行動呼籲 -->
        <div class="about-cta-banner">
          <h3>${a.ctaBannerTitle}</h3>
          <p>${a.ctaBannerDesc}</p>
          <div class="about-cta-actions">
            <button type="button" class="btn-gold-full about-go-map" style="width:auto;padding:12px 22px;">🗺️ ${a.ctaMap}</button>
            <a href="${lineUrl}" target="_blank" rel="noopener" class="btn-line-primary" style="padding:12px 20px;">💬 ${a.ctaLine}</a>
            <a href="${officeUrl}" target="_blank" rel="noopener" class="btn-outline" style="padding:12px 18px;">🧭 ${a.ctaOffice}</a>
          </div>
        </div>

        <footer class="site-footer">
          © 2026–2027 GIANG SON PROPERTY INVESTMENT CO.,LTD ・ ${Ltext(DATA.brand.name)}
        </footer>
      </div>
    `;

    root.querySelectorAll('.about-go-map').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window._gsSwitchTab) window._gsSwitchTab('map');
      });
    });
  }

  // =========================================================================
  // 8. 聯絡我們（原地展開 3 步極速配對＆屋主委託工作台）與 PWA 手機桌面設定
  // =========================================================================
  const contactHubState = {
    role: 'tenant',
    projId: 'any',
    projFilter: '',
    f1Idx: 0,
    f2Idx: 0,
    f3Idx: 0,
    note: ''
  };

  const CONTACT_HUB_DICT = {
    tw: {
      title: '🤝 租售找房配對 ＆ 屋主委託專區（代租・代管・代售）',
      desc: '免跳頁、免打字！點選您的身分與條件，系統即時幫您組好專業需求單，一鍵自動複製並直通江山官方 LINE（@gsproperty）：',
      step1: 'STEP 1', step1Txt: '請選擇您的身分',
      step2: 'STEP 2', step2Txt: '選擇目標社區與條件（有實拍房源會自動亮燈提示）',
      step3: 'STEP 3', step3Txt: '即時預覽已組好的專屬訊息（點綠色按鈕自動複製並開啟 LINE，直接貼上即可傳送）',
      searchPh: '🔍 輸入關鍵字快篩社區（如 草田、Q7）…',
      anyProj: '✨ 不限社區（請江山顧問依我的區域與預算推薦）',
      otherProj: '✍️ 其他胡志明市社區（請於下方備註填寫社區名）',
      liveRentTag: '🔑實屋出租',
      liveSaleTag: '💎實屋出售',
      liveRentBanner: (n, nm) => `🔥 「${nm}」目前有 ${n} 戶江山 100% 室內實拍出租房源！`,
      liveSaleBanner: (n, nm) => `💎 「${nm}」目前有 ${n} 戶江山嚴審外國人配額實屋出售中！`,
      liveViewBtn: '👀 直接看實拍照片與價格 ›',
      btnSendLine: '💬 自動複製需求並開啟 LINE 傳給顧問',
      btnCopyOnly: '📋 僅複製需求文字',
      copiedToast: '✅ 已自動複製您的專屬需求單！開啟 LINE 後直接「貼上」傳送即可',
      officeSub: '45 Võ Thị Sáu, Phường Đa Kao, Quận 1, TP. Hồ Chí Minh（胡志明市第一郡直營實體辦公室・歡迎 LINE 預約來訪）',
      copyAddrBtn: '複製完整地址（給司機看）',
      copiedAddrToast: '✅ 已複製第一郡辦公室完整越文地址！',
      roles: {
        tenant: {
          ico: '🔑', title: '我要租房', sub: '租客找房・實拍＆退租優先配對',
          f1: '希望承租房型', o1: ['1 房 / Studio', '2 房主力戶', '3 房家庭大戶', '4 房 / Penthouse / 店面'],
          f2: '家具與配備偏好', o2: ['全套精美家具（拎包入住）', '基本冷氣廚櫃空屋（自備家具）', '皆可，優先看視野與屋況'],
          f3: '預計入住時間', o3: ['越快越好（隨時可看屋）', '1 個月內入住', '2～3 個月內入住', '先了解行情與即將釋出戶'],
          noteLbl: '月租預算、偏好區域或特殊需求（選填）', notePh: '例如：偏好第二郡草田或第七郡富美興、月租 2,500 萬內、需公司紅發票（VAT）、高樓層…',
          trust: ['🔍 內部即將退租好房優先媒合', '📸 100% 室內實拍＆管理費透明公開', '🌏 中英越三語帶看＆外國人暫住證協助']
        },
        buyer: {
          ico: '🏢', title: '我要買房', sub: '買家選戶・預售＆外國人30%配額',
          f1: '欲購房型格局', o1: ['1 房 / Studio', '2 房主力戶', '3 房景觀大戶', '4 房 / Penthouse / 商舖店面'],
          f2: '買方身分資格（影響配額）', o2: ['外國護照買家（需合法外國人 30% 配額戶）', '越南籍公民／越配身分（可購長期產權戶）', '外資／越南公司名義購置'],
          f3: '置產目的與階段偏好', o3: ['成屋現買現收租（看外國人配額二手屋）', '潛力預售／興建中新盤（分期輕鬆付）', '成屋與預售皆可比較・自住兼資產配置'],
          noteLbl: '總價預算、偏好分郡或樓層景觀（選填）', notePh: '例如：總價預算約 40～80 億越盾、偏好守添或第二郡捷運沿線、希望連租約一起買…',
          trust: ['⚖️ 嚴格把關外國人 30% 合法配額戶', '📑 SPA 合約與粉紅書產權盡職調查', '🏦 陪同越南銀行開戶與合法跨國匯款水單指導']
        },
        landlord: {
          ico: '🏠', title: '我有房要出租', sub: '房東委託・免費實拍＆長期代管',
          f1: '您持有的房型', o1: ['1 房 / Studio', '2 房', '3 房', '4 房 / Penthouse / 店面'],
          f2: '目前家具與屋況', o2: ['全套家具家電齊全（隨時可租）', '基本冷氣廚櫃空屋', '尚未裝潢（需江山協助軟硬裝統籌）', '即將交屋（提前委託招租）'],
          f3: '希望委託服務模式', o3: ['委託代租＋長期物業代管（收租／報修／暫住證全包）', '純委託代租（媒合優質外派高管房客）', '先請江山顧問評估本社區最新租金行情'],
          noteLbl: '棟別／面積／期望月租金（選填）', notePh: '例如：W 棟高樓層 48㎡、期望月租 3,000 萬越盾，或請顧問協助定價與預約實拍…',
          trust: ['📸 江山免費到府專業實拍＆浮水印保護', '🌏 台灣／外商高素質長租客源精準媒合', '🧾 合約簽署、每月收租對帳＆外籍租客暫住證代辦']
        },
        seller: {
          ico: '💎', title: '我有房要出售', sub: '屋主委託・實價估價＆買家對接',
          f1: '您欲出售的房型', o1: ['1 房 / Studio', '2 房', '3 房', '4 房 / Penthouse / 店面'],
          f2: '目前產權／合約類別', o2: ['外國人 50 年配額戶（SPA 合約／粉紅書）', '越南公民長期產權戶（已領粉紅書／SPA）', '預售／興建中合約轉讓（換約轉售）'],
          f3: '目前房屋現況', o3: ['空屋（可隨時安排看屋／免費專業實拍）', '目前帶租約穩定收租中（連租約轉售）', '興建中尚未交屋'],
          noteLbl: '棟別／面積／期望售價（選填）', notePh: '例如：GH6 棟中樓層 59㎡、期望售價 40 億越盾，或請江山提供最新成交行情估價…',
          trust: ['⚖️ 嚴謹法規審核與 2% 轉售稅費透明試算', '🤝 直通台灣、香港與國際全現金買家客群', '💸 完稅售屋款合法匯回海外流程全程指導']
        }
      }
    },
    cn: {
      title: '🤝 租售找房配对 ＆ 业主委托专区（代租・代管・代售）',
      desc: '免跳页、免打字！点选您的身份与条件，系统实时帮您组好专业需求单，一键自动复制并直通江山官方 LINE（@gsproperty）：',
      step1: 'STEP 1', step1Txt: '请选择您的身份',
      step2: 'STEP 2', step2Txt: '选择目标社区与条件（有实拍房源会自动亮灯提示）',
      step3: 'STEP 3', step3Txt: '实时预览已组好的专属信息（点绿色按钮自动复制并开启 LINE，直接粘贴即可发送）',
      searchPh: '🔍 输入关键字快筛社区（如 草田、Q7）…',
      anyProj: '✨ 不限社区（请江山顾问依我的区域与预算推荐）',
      otherProj: '✍️ 其他胡志明市社区（请于下方备注填写楼盘名）',
      liveRentTag: '🔑实屋出租',
      liveSaleTag: '💎实屋出售',
      liveRentBanner: (n, nm) => `🔥 「${nm}」目前有 ${n} 户江山 100% 室内实拍出租房源！`,
      liveSaleBanner: (n, nm) => `💎 「${nm}」目前有 ${n} 户江山严审外国人配额实屋出售中！`,
      liveViewBtn: '👀 直接看实拍照片与价格 ›',
      btnSendLine: '💬 自动复制需求并开启 LINE 传给顾问',
      btnCopyOnly: '📋 仅复制需求文字',
      copiedToast: '✅ 已自动复制您的专属需求单！开启 LINE 后直接「粘贴」发送即可',
      officeSub: '45 Võ Thị Sáu, Phường Đa Kao, Quận 1, TP. Hồ Chí Minh（胡志明市第一郡直营实体办公室・欢迎 LINE 预约来访）',
      copyAddrBtn: '复制完整地址（给司机看）',
      copiedAddrToast: '✅ 已复制第一郡办公室完整越文地址！',
      roles: {
        tenant: {
          ico: '🔑', title: '我要租房', sub: '租客找房・实拍＆退租优先配对',
          f1: '希望承租户型', o1: ['1 房 / Studio', '2 房主力户', '3 房家庭大户', '4 房 / Penthouse / 店面'],
          f2: '家具与配备偏好', o2: ['全套精美家具（拎包入住）', '基本冷气厨柜空房（自备家具）', '皆可，优先看视野与屋况'],
          f3: '预计入住时间', o3: ['越快越好（随时可看房）', '1 个月内入住', '2～3 个月内入住', '先了解行情与即将释出户'],
          noteLbl: '月租预算、偏好区域或特殊需求（选填）', notePh: '例如：偏好第二郡草田或第七郡富美兴、月租 2,500 万内、需公司红发票（VAT）、高楼层…',
          trust: ['🔍 内部即将退租好房优先媒合', '📸 100% 室内实拍＆物业费透明公开', '🌏 中英越三语带看＆外国人暂住证协助']
        },
        buyer: {
          ico: '🏢', title: '我要买房', sub: '买家选户・预售＆外国人30%配额',
          f1: '欲购户型格局', o1: ['1 房 / Studio', '2 房主力户', '3 房景观大户', '4 房 / Penthouse / 商铺店面'],
          f2: '买方身份资格（影响配额）', o2: ['外国护照买家（需合法外国人 30% 配额户）', '越南籍公民／越配身份（可购长期产权户）', '外资／越南公司名义购置'],
          f3: '置产目的与阶段偏好', o3: ['现房即买即收租（看外国人配额二手房）', '潜力预售／在建新盘（分期轻松付）', '现房与预售皆可比较・自住兼资产配置'],
          noteLbl: '总价预算、偏好分郡或楼层景观（选填）', notePh: '例如：总价预算约 40～80 亿越盾、偏好守添或第二郡地铁沿线、希望带租约购买…',
          trust: ['⚖️ 严格把关外国人 30% 合法配额户', '📑 SPA 合同与粉红书产权尽职调查', '🏦 陪同越南银行开户与合法跨国汇款水单指导']
        },
        landlord: {
          ico: '🏠', title: '我有房要出租', sub: '房东委托・免费实拍＆长期代管',
          f1: '您持有的户型', o1: ['1 房 / Studio', '2 房', '3 房', '4 房 / Penthouse / 店面'],
          f2: '目前家具与屋况', o2: ['全套家具家电齐全（随时可租）', '基本冷气厨柜空房', '尚未装修（需江山协助软硬装统筹）', '即将交房（提前委托招租）'],
          f3: '希望委托服务模式', o3: ['委托代租＋长期物业代管（收租／报修／暂住证全包）', '纯委托代租（媒合优质外派高管租客）', '先请江山顾问评估本社区最新租金行情'],
          noteLbl: '栋别／面积／期望月租金（选填）', notePh: '例如：W 栋高楼层 48㎡、期望月租 3,000 万越盾，或请顾问协助定价与预约实拍…',
          trust: ['📸 江山免费上门专业实拍＆水印保护', '🌏 华人／外企高素质长租客源精准媒合', '🧾 合同签署、每月收租对账＆外籍租客暂住证代办']
        },
        seller: {
          ico: '💎', title: '我有房要出售', sub: '业主委托・实价估价＆买家对接',
          f1: '您欲出售的户型', o1: ['1 房 / Studio', '2 房', '3 房', '4 房 / Penthouse / 店面'],
          f2: '目前产权／合同类别', o2: ['外国人 50 年配额户（SPA 合同／粉红书）', '越南公民长期产权户（已领粉红书／SPA）', '预售／在建合同转让（换约转售）'],
          f3: '目前房屋现况', o3: ['空房（可随时安排看房／免费专业实拍）', '目前带租约稳定收租中（带租约转售）', '在建尚未交房'],
          noteLbl: '栋别／面积／期望售价（选填）', notePh: '例如：GH6 栋中楼层 59㎡、期望售价 40 亿越盾，或请江山提供最新成交行情估价…',
          trust: ['⚖️ 严谨法规审核与 2% 转售税费透明试算', '🤝 直通华人与国际全款实力买家客群', '💸 完税售房款合法汇回海外流程全程指导']
        }
      }
    },
    en: {
      title: '🤝 Rent, Buy & Owner Consignment Workbench (Leasing · Management · Resale)',
      desc: 'No page redirects or typing needed! Pick your role and criteria below—your structured request is auto-composed and copied in 1 click as LINE (@gsproperty) opens:',
      step1: 'STEP 1', step1Txt: 'Select Your Role',
      step2: 'STEP 2', step2Txt: 'Choose Target Community & Preferences',
      step3: 'STEP 3', step3Txt: 'Live Message Preview (Click the green button to Auto-Copy & Open LINE, then Paste)',
      searchPh: '🔍 Filter community by name or district…',
      anyProj: '✨ Open to Recommendations (Match by my budget & preferred area)',
      otherProj: '✍️ Other HCMC Community (Specify project name in notes below)',
      liveRentTag: '🔑Verified Rental',
      liveSaleTag: '💎Verified Sale',
      liveRentBanner: (n, nm) => `🔥 "${nm}" currently has ${n} verified Giang Son rental listing(s)!`,
      liveSaleBanner: (n, nm) => `💎 "${nm}" currently has ${n} verified foreign-quota resale listing(s)!`,
      liveViewBtn: '👀 View Verified Photos & Pricing ›',
      btnSendLine: '💬 Auto-Copy Request & Open LINE Advisor',
      btnCopyOnly: '📋 Copy Text Only',
      copiedToast: '✅ Request copied! Simply Paste it into the LINE chat window.',
      officeSub: '45 Vo Thi Sau, Da Kao Ward, District 1, Ho Chi Minh City (Direct physical office — message on LINE to book a visit)',
      copyAddrBtn: 'Copy Full Address (for Grab/Taxi)',
      copiedAddrToast: '✅ District 1 office address copied!',
      roles: {
        tenant: {
          ico: '🔑', title: 'I Want to Rent', sub: 'Tenant Matching & Verified Units',
          f1: 'Preferred Layout', o1: ['Studio / 1BR', '2 Bedrooms', '3 Bedrooms (Family)', '4BR / Penthouse / Shophouse'],
          f2: 'Furnishing Preference', o2: ['Full Designer Furnished (Move-in ready)', 'Semi-Furnished (A/C & Kitchen only)', 'Flexible — Prioritize View & Condition'],
          f3: 'Target Move-in', o3: ['ASAP (Ready to View)', 'Within 1 Month', 'Within 2–3 Months', 'Exploring Market & Upcoming Releases'],
          noteLbl: 'Monthly Budget, Preferred District or Requests (Optional)', notePh: 'e.g. District 2 Thao Dien or District 7 PMH, under 25M VND/mo, corporate VAT invoice…',
          trust: ['🔍 Priority Off-Market Lease Releases', '📸 100% Real Photos & Transparent Mgmt Fees', '🌏 CN/EN/VN Viewing & Expat Police Reg.']
        },
        buyer: {
          ico: '🏢', title: 'I Want to Buy', sub: 'Presale & 30% Foreign Quota',
          f1: 'Target Unit Type', o1: ['Studio / 1BR', '2 Bedrooms', '3 Bedrooms (Prime View)', '4BR / Penthouse / Shophouse'],
          f2: 'Buyer Eligibility (Quota Type)', o2: ['Foreign Passport Buyer (Requires 30% Foreign Quota)', 'Vietnamese Citizen / Viet Spouse (Freehold)', 'Corporate Entity Purchase'],
          f3: 'Investment Goal & Stage', o3: ['Ready Condo for Immediate Rental Yield', 'Presale / Under-Construction Growth (Installments)', 'Compare Both Ready & Presale Options'],
          noteLbl: 'Total Budget, Preferred District or View (Optional)', notePh: 'e.g. Budget ~4B–8B VND, Thu Thiem or Metro Line 1 corridor, unit with active lease…',
          trust: ['⚖️ Verified 30% Legal Foreign Quota Units', '📑 Strict SPA & Pink Book Due Diligence', '🏦 Vietnam Bank Account & Remittance Guidance']
        },
        landlord: {
          ico: '🏠', title: 'Lease My Unit', sub: 'Landlord Leasing & Full Mgmt',
          f1: 'Your Unit Layout', o1: ['Studio / 1BR', '2 Bedrooms', '3 Bedrooms', '4BR / Penthouse / Shophouse'],
          f2: 'Current Furnishing Status', o2: ['Fully Furnished (Ready to Lease)', 'Semi-Furnished (Basic A/C & Kitchen)', 'Unfurnished (Need Turnkey Interior Advice)', 'Handing Over Soon (Pre-list Now)'],
          f3: 'Service Requested', o3: ['Leasing + Full Property Management (Rent/Repairs/Police Reg.)', 'Tenant Placement Only (Vetted Expat Tenants)', 'Request Market Rental Valuation First'],
          noteLbl: 'Tower / Area / Target Monthly Rent (Optional)', notePh: 'e.g. West Tower high floor 48m², target 30M VND/mo, or request free photo shoot…',
          trust: ['📸 Free Pro Photography & Watermark Protection', '🌏 Vetted Multinational Expat Tenant Network', '🧾 Lease Signing, Accounting & Expat Reg.']
        },
        seller: {
          ico: '💎', title: 'Sell My Unit', sub: 'Owner Valuation & Global Buyers',
          f1: 'Unit Layout to Sell', o1: ['Studio / 1BR', '2 Bedrooms', '3 Bedrooms', '4BR / Penthouse / Shophouse'],
          f2: 'Ownership / Contract Type', o2: ['Foreign 50-Year Quota Unit (SPA / Pink Book)', 'Vietnamese Freehold Unit (Pink Book / SPA)', 'Presale / Under-Construction SPA Assignment'],
          f3: 'Current Occupancy', o3: ['Vacant (Ready for Viewing / Free Photo Shoot)', 'Tenanted (Selling with Active Lease)', 'Under Construction (Pre-handover)'],
          noteLbl: 'Tower / Area / Asking Price (Optional)', notePh: 'e.g. GH6 mid-floor 59m², asking 4B VND, or request recent comp valuation…',
          trust: ['⚖️ Legal Review & 2% Transfer Tax Calculation', '🤝 Direct Overseas & Local Cash Buyer Network', '💸 Compliant Sale Proceeds Repatriation Guidance']
        }
      }
    },
    vi: {
      title: '🤝 Trung Tâm Tìm Thuê · Mua Bán & Ký Gửi Chủ Nhà (Cho Thuê · Quản Lý · Chuyển Nhượng)',
      desc: 'Không cần chuyển trang hay tự gõ phím! Chọn vai trò và nhu cầu bên dưới — hệ thống tự động soạn sẵn nội dung và sao chép ngay khi mở LINE (@gsproperty):',
      step1: 'BƯỚC 1', step1Txt: 'Chọn vai trò của bạn',
      step2: 'BƯỚC 2', step2Txt: 'Chọn dự án mục tiêu & tiêu chí chi tiết',
      step3: 'BƯỚC 3', step3Txt: 'Xem trước nội dung tự động (Nhấn nút màu xanh để Tự động sao chép & mở LINE gửi tư vấn)',
      searchPh: '🔍 Nhập tên dự án hoặc quận để lọc nhanh…',
      anyProj: '✨ Chưa cố định dự án (Nhờ cố vấn Giang Sơn gợi ý theo ngân sách & khu vực)',
      otherProj: '✍️ Dự án khác tại TP.HCM (Ghi rõ tên dự án ở ô ghi chú bên dưới)',
      liveRentTag: '🔑Có căn thuê',
      liveSaleTag: '💎Có căn bán',
      liveRentBanner: (n, nm) => `🔥 「${nm}」hiện có ${n} căn hộ chụp thực tế 100% đang cho thuê!`,
      liveSaleBanner: (n, nm) => `💎 「${nm}」hiện có ${n} căn suất người nước ngoài đang mở bán thực tế!`,
      liveViewBtn: '👀 Xem ngay ảnh thật & giá ›',
      btnSendLine: '💬 Tự động sao chép nhu cầu & Mở LINE gửi cố vấn',
      btnCopyOnly: '📋 Chỉ sao chép văn bản',
      copiedToast: '✅ Đã tự động sao chép nhu cầu! Khi LINE mở ra, bạn chỉ cần nhấn "Dán (Paste)" để gửi.',
      officeSub: '45 Võ Thị Sáu, Phường Đa Kao, Quận 1, TP. Hồ Chí Minh (Văn phòng trực tiếp tại Quận 1 — vui lòng hẹn trước qua LINE)',
      copyAddrBtn: 'Sao chép địa chỉ văn phòng',
      copiedAddrToast: '✅ Đã sao chép địa chỉ văn phòng Quận 1!',
      roles: {
        tenant: {
          ico: '🔑', title: 'Tôi muốn thuê', sub: 'Khách thuê · Ảnh thật & căn sắp trống',
          f1: 'Loại căn mong muốn', o1: ['Studio / 1 Phòng ngủ', '2 Phòng ngủ', '3 Phòng ngủ (gia đình)', '4PN / Penthouse / Shophouse'],
          f2: 'Tình trạng nội thất', o2: ['Đầy đủ nội thất cao cấp (vào ở ngay)', 'Nội thất cơ bản (máy lạnh, bếp)', 'Linh hoạt — ưu tiên view đẹp & giá tốt'],
          f3: 'Thời gian dự kiến dọn vào', o3: ['Càng sớm càng tốt (xem nhà ngay)', 'Trong vòng 1 tháng', 'Trong 2–3 tháng tới', 'Tham khảo giá & giỏ hàng sắp trống'],
          noteLbl: 'Ngân sách thuê, khu vực ưu tiên hoặc yêu cầu riêng (Tùy chọn)', notePh: 'VD: Khu Thảo Điền Q.2 hoặc Phú Mỹ Hưng Q.7, dưới 25 triệu/tháng, cần hóa đơn VAT…',
          trust: ['🔍 Ưu tiên ghép căn sắp trống nội bộ', '📸 Ảnh thật 100% & minh bạch phí quản lý', '🌏 Hỗ trợ song ngữ & đăng ký Tạm trú']
        },
        buyer: {
          ico: '🏢', title: 'Tôi muốn mua', sub: 'Người mua · Sơ cấp & Suất ngoại 30%',
          f1: 'Loại căn cần mua', o1: ['Studio / 1 Phòng ngủ', '2 Phòng ngủ', '3 Phòng ngủ (view đẹp)', '4PN / Penthouse / Shophouse'],
          f2: 'Đối tượng đứng tên mua', o2: ['Khách hộ chiếu nước ngoài (Cần suất ngoại 30%)', 'Công dân Việt Nam / Vợ chồng Việt (Sở hữu lâu dài)', 'Mua đứng tên doanh nghiệp'],
          f3: 'Mục tiêu & giai đoạn dự án', o3: ['Căn hộ đã bàn giao khai thác thuê ngay', 'Dự án mở bán mới / đang xây (trả góp giãn tiến độ)', 'So sánh cả nhà sẵn & dự án mới'],
          noteLbl: 'Ngân sách tổng, khu vực hoặc tầng / view mong muốn (Tùy chọn)', notePh: 'VD: Ngân sách 4–8 tỷ, ưu tiên Thủ Thiêm hoặc dọc Metro số 1, căn sẵn hợp đồng thuê…',
          trust: ['⚖️ Rà soát chuẩn hạn mức 30% người nước ngoài', '📑 Thẩm định kỹ HĐMB (SPA) & Sổ Hồng', '🏦 Đồng hành mở tài khoản & chuyển tiền hợp lệ']
        },
        landlord: {
          ico: '🏠', title: 'Ký gửi cho thuê', sub: 'Chủ nhà gửi thuê & Quản lý trọn gói',
          f1: 'Loại căn hộ của bạn', o1: ['Studio / 1 Phòng ngủ', '2 Phòng ngủ', '3 Phòng ngủ', '4PN / Penthouse / Shophouse'],
          f2: 'Hiện trạng nội thất', o2: ['Đầy đủ nội thất & điện máy (cho thuê ngay)', 'Nội thất cơ bản chủ đầu tư', 'Chưa làm nội thất (cần tư vấn trọn gói)', 'Sắp nhận bàn giao (ký gửi trước)'],
          f3: 'Dịch vụ mong muốn', o3: ['Ký gửi cho thuê + Quản lý vận hành dài hạn trọn gói', 'Chỉ ký gửi tìm khách thuê chuyên gia uy tín', 'Nhờ Giang Sơn thẩm định giá thuê thị trường trước'],
          noteLbl: 'Tòa / Diện tích / Giá thuê kỳ vọng (Tùy chọn)', notePh: 'VD: Tòa W tầng cao 48m², mong muốn 30 triệu/tháng, đặt lịch chụp ảnh thực tế…',
          trust: ['📸 Chụp ảnh thực tế & đóng dấu bảo vệ miễn phí', '🌏 Tệp khách thuê chuyên gia Đài Loan / Quốc tế', '🧾 Ký hợp đồng, thu hộ & khai báo Tạm trú']
        },
        seller: {
          ico: '💎', title: 'Ký gửi bán lại', sub: 'Chủ nhà gửi bán · Định giá & Kết nối khách',
          f1: 'Loại căn hộ cần bán', o1: ['Studio / 1 Phòng ngủ', '2 Phòng ngủ', '3 Phòng ngủ', '4PN / Penthouse / Shophouse'],
          f2: 'Loại pháp lý hiện tại', o2: ['Suất người nước ngoài 50 năm (HĐMB SPA / Sổ Hồng)', 'Suất người Việt sở hữu lâu dài (Sổ Hồng / SPA)', 'Chuyển nhượng HĐMB dự án đang xây dựng'],
          f3: 'Tình trạng căn hộ', o3: ['Nhà trống (thuận tiện xem nhà / chụp ảnh miễn phí)', 'Đang sẵn hợp đồng thuê ổn định', 'Đang xây dựng chưa bàn giao'],
          noteLbl: 'Tòa / Diện tích / Giá bán kỳ vọng (Tùy chọn)', notePh: 'VD: Tòa GH6 tầng trung 59m², giá mong muốn 4 tỷ, hoặc nhờ định giá giao dịch mới nhất…',
          trust: ['⚖️ Tư vấn pháp lý & tính thuế chuyển nhượng 2%', '🤝 Kết nối trực tiếp người mua Đài Loan & Quốc tế', '💸 Hướng dẫn chuyển tiền bán nhà hợp pháp ra nước ngoài']
        }
      }
    }
  };

  function composeContactHubMessage() {
    const d = CONTACT_HUB_DICT[state.lang] || CONTACT_HUB_DICT.tw;
    const r = d.roles[contactHubState.role] || d.roles.tenant;
    let targetName = '';
    if (contactHubState.projId === 'any') {
      targetName = state.lang === 'vi' ? 'Chưa cố định dự án (Nhờ gợi ý theo nhu cầu)' : state.lang === 'en' ? 'Open to Advisor Recommendations' : (state.lang === 'cn' ? '不限社区（请顾问依需求推荐）' : '不限社區（請顧問依需求推薦）');
    } else if (contactHubState.projId === 'other') {
      targetName = state.lang === 'vi' ? 'Dự án khác tại TP.HCM' : state.lang === 'en' ? 'Other HCMC Community' : (state.lang === 'cn' ? '其他胡志明市社区' : '其他胡志明市社區');
    } else {
      const pObj = DATA.projects.find((x) => x.id === contactHubState.projId);
      targetName = pObj ? `${Ltext(pObj.name).replace(/（[^）]*）/g, '').trim()} (${Ltext(pObj.district)})` : contactHubState.projId;
    }
    const v1 = r.o1[contactHubState.f1Idx] || r.o1[0];
    const v2 = r.o2[contactHubState.f2Idx] || r.o2[0];
    const v3 = r.o3[contactHubState.f3Idx] || r.o3[0];
    const note = (contactHubState.note || '').trim();
    const noteTail = note ? (state.lang === 'vi' ? ` | Ghi chú: ${note}` : state.lang === 'en' ? ` | Note: ${note}` : (state.lang === 'cn' ? `｜备注：${note}` : `｜備註：${note}`)) : '';

    if (state.lang === 'vi') {
      if (contactHubState.role === 'buyer') return `Xin chào BĐS Giang Sơn, tôi【MUỐN MUA】tại「${targetName}」｜Loại căn: ${v1}｜Đối tượng: ${v2}｜Mục tiêu: ${v3}${noteTail}. Nhờ cố vấn gợi ý giỏ hàng phù hợp!`;
      if (contactHubState.role === 'landlord') return `Xin chào BĐS Giang Sơn, tôi là chủ nhà【KÝ GỬI CHO THUÊ】tại「${targetName}」｜Loại căn: ${v1}｜Nội thất: ${v2}｜Dịch vụ: ${v3}${noteTail}. Nhờ đội ngũ Giang Sơn hỗ trợ!`;
      if (contactHubState.role === 'seller') return `Xin chào BĐS Giang Sơn, tôi là chủ nhà【KÝ GỬI BÁN LẠI】tại「${targetName}」｜Loại căn: ${v1}｜Pháp lý: ${v2}｜Hiện trạng: ${v3}${noteTail}. Nhờ Giang Sơn định giá & kết nối khách mua!`;
      return `Xin chào BĐS Giang Sơn, tôi【MUỐN THUÊ】tại「${targetName}」｜Loại căn: ${v1}｜Nội thất: ${v2}｜Dự kiến vào ở: ${v3}${noteTail}. Nhờ gửi giỏ hàng thực tế giúp tôi!`;
    }
    if (state.lang === 'en') {
      if (contactHubState.role === 'buyer') return `Hi Giang Son Property, I want to [BUY] at "${targetName}" | Layout: ${v1} | Eligibility: ${v2} | Goal: ${v3}${noteTail}. Please share matching available units!`;
      if (contactHubState.role === 'landlord') return `Hi Giang Son Property, I am an owner wishing to [LEASE OUT / CONSIGN] at "${targetName}" | Layout: ${v1} | Status: ${v2} | Service: ${v3}${noteTail}. Please assist!`;
      if (contactHubState.role === 'seller') return `Hi Giang Son Property, I am an owner wishing to [SELL / CONSIGN] at "${targetName}" | Layout: ${v1} | Title: ${v2} | Status: ${v3}${noteTail}. Please assist with valuation & resale!`;
      return `Hi Giang Son Property, I want to [RENT] at "${targetName}" | Layout: ${v1} | Furnishing: ${v2} | Move-in: ${v3}${noteTail}. Please share verified listings!`;
    }
    const isCn = state.lang === 'cn';
    if (contactHubState.role === 'buyer') {
      return isCn
        ? `您好，我想【买房置产】目标社区：「${targetName}」｜房型：【${v1}】｜买方资格：【${v2}】｜规划：【${v3}】${noteTail}，请江山顾问协助配对合法房源与报价！`
        : `您好，我想【買房置產】目標社區：「${targetName}」｜房型：【${v1}】｜買方資格：【${v2}】｜規劃：【${v3}】${noteTail}，請江山顧問協助配對合法房源與報價！`;
    }
    if (contactHubState.role === 'landlord') {
      return isCn
        ? `您好，我是业主【有房要委托出租】社区：「${targetName}」｜户型：【${v1}】｜屋况：【${v2}】｜委托服务：【${v3}】${noteTail}，想了解江山免费实拍招租与物业代管服务！`
        : `您好，我是屋主【有房要委託出租】社區：「${targetName}」｜房型：【${v1}】｜屋況：【${v2}】｜委託服務：【${v3}】${noteTail}，想了解江山免費實拍招租與物業代管服務！`;
    }
    if (contactHubState.role === 'seller') {
      return isCn
        ? `您好，我是业主【有房要委托出售】社区：「${targetName}」｜户型：【${v1}】｜产权类别：【${v2}】｜现况：【${v3}】${noteTail}，请江山顾问协助实价估价与买家媒合！`
        : `您好，我是屋主【有房要委託出售】社區：「${targetName}」｜房型：【${v1}】｜產權類別：【${v2}】｜現況：【${v3}】${noteTail}，請江山顧問協助實價估價與買家媒合！`;
    }
    return isCn
      ? `您好，我想【找租房】目标社区：「${targetName}」｜房型：【${v1}】｜配备：【${v2}】｜入住时间：【${v3}】${noteTail}，请江山顾问协助配对实拍房源！`
      : `您好，我想【找租屋】目標社區：「${targetName}」｜房型：【${v1}】｜配備：【${v2}】｜入住時間：【${v3}】${noteTail}，請江山顧問協助配對實拍房源！`;
  }

  function renderContactHubWorkbench() {
    const panel = $('#contact-hub-panel');
    if (!panel) return;
    const d = CONTACT_HUB_DICT[state.lang] || CONTACT_HUB_DICT.tw;
    const r = d.roles[contactHubState.role] || d.roles.tenant;
    const isOwner = contactHubState.role === 'landlord' || contactHubState.role === 'seller';
    if (isOwner && contactHubState.projId === 'any') {
      contactHubState.projId = 'lumiere-riverside';
    }

    const buildGroupedProjectOptions = (kwRaw) => {
      const kw = (kwRaw || '').trim().toLowerCase();
      let html = '';
      if (!isOwner) {
        html += `<option value="any" ${contactHubState.projId === 'any' ? 'selected' : ''}>${d.anyProj}</option>`;
      }
      const filtered = DATA.projects.filter((p) => {
        if (!kw) return true;
        const hay = `${p.name.tw} ${p.name.cn} ${p.name.en} ${p.district.tw} ${p.district.en} ${p.developer}`.toLowerCase();
        return hay.includes(kw);
      });
      const byDist = new Map();
      filtered.forEach((p) => {
        const dt = Ltext(p.district) || 'HCMC';
        if (!byDist.has(dt)) byDist.set(dt, []);
        byDist.get(dt).push(p);
      });
      byDist.forEach((items, dt) => {
        html += `<optgroup label="📍 ${dt}（${items.length}）">`;
        items.forEach((p) => {
          const nm = Ltext(p.name).replace(/（[^）]*）/g, '').trim();
          const rCnt = (window.GS_RENTALS && window.GS_RENTALS.getActiveByProject(p.id).length) || 0;
          const sCnt = (window.GS_SALES && window.GS_SALES.getActiveByProject(p.id).length) || 0;
          const tags = [
            sCnt > 0 ? `${d.liveSaleTag}×${sCnt}` : '',
            rCnt > 0 ? `${d.liveRentTag}×${rCnt}` : ''
          ].filter(Boolean).join(' ');
          html += `<option value="${p.id}" ${contactHubState.projId === p.id ? 'selected' : ''}>${nm}${tags ? ` 【${tags}】` : ''}</option>`;
        });
        html += `</optgroup>`;
      });
      html += `<option value="other" ${contactHubState.projId === 'other' ? 'selected' : ''}>${d.otherProj}</option>`;
      return html;
    };

    const selProjObj = (contactHubState.projId !== 'any' && contactHubState.projId !== 'other')
      ? DATA.projects.find((x) => x.id === contactHubState.projId)
      : null;
    const activeRentCnt = selProjObj && window.GS_RENTALS ? window.GS_RENTALS.getActiveByProject(selProjObj.id).length : 0;
    const activeSaleCnt = selProjObj && window.GS_SALES ? window.GS_SALES.getActiveByProject(selProjObj.id).length : 0;
    const shortSelName = selProjObj ? Ltext(selProjObj.name).replace(/（[^）]*）/g, '').trim() : '';

    let liveBannerHtml = '';
    if (selProjObj && (contactHubState.role === 'buyer' || contactHubState.role === 'seller') && activeSaleCnt > 0) {
      liveBannerHtml = `
        <div class="chub-live-banner">
          <span>${d.liveSaleBanner(activeSaleCnt, shortSelName)}</span>
          <button type="button" class="chub-live-btn" id="chub-jump-live" data-mode="sale" data-pid="${selProjObj.id}">${d.liveViewBtn}</button>
        </div>`;
    } else if (selProjObj && activeRentCnt > 0) {
      liveBannerHtml = `
        <div class="chub-live-banner">
          <span>${d.liveRentBanner(activeRentCnt, shortSelName)}</span>
          <button type="button" class="chub-live-btn" id="chub-jump-live" data-mode="rent" data-pid="${selProjObj.id}">${d.liveViewBtn}</button>
        </div>`;
    } else if (selProjObj && activeSaleCnt > 0) {
      liveBannerHtml = `
        <div class="chub-live-banner">
          <span>${d.liveSaleBanner(activeSaleCnt, shortSelName)}</span>
          <button type="button" class="chub-live-btn" id="chub-jump-live" data-mode="sale" data-pid="${selProjObj.id}">${d.liveViewBtn}</button>
        </div>`;
    }

    const previewMsg = composeContactHubMessage();

    panel.innerHTML = `
      <div class="chub-head">
        <h3 class="gold-heading">${d.title}</h3>
        <p class="panel-desc" style="margin-bottom:0;">${d.desc}</p>
      </div>

      <div class="chub-step-tag"><span class="chub-step-badge">${d.step1}</span><span>${d.step1Txt}</span></div>
      <div class="chub-roles" role="tablist">
        ${['tenant', 'buyer', 'landlord', 'seller'].map((rk) => {
          const item = d.roles[rk];
          const isAct = contactHubState.role === rk;
          return `
            <button type="button" class="chub-role-btn ${isAct ? 'active' : ''}" data-crole="${rk}" role="tab" aria-selected="${isAct}">
              <span class="chub-role-ico">${item.ico}</span>
              <span class="chub-role-txt">
                <strong>${item.title}</strong>
                <small>${item.sub}</small>
              </span>
              <span class="chub-role-check">✓</span>
            </button>
          `;
        }).join('')}
      </div>

      <div class="chub-trust-bar">
        ${r.trust.map((trItem) => `<span class="chub-trust-pill">${trItem}</span>`).join('')}
      </div>

      <div class="chub-workbench">
        <div class="chub-step-tag"><span class="chub-step-badge">${d.step2}</span><span>${d.step2Txt}</span></div>
        <div class="chub-proj-row">
          <input type="search" id="chub-proj-search" class="chub-input" value="${contactHubState.projFilter.replace(/"/g, '&quot;')}" placeholder="${d.searchPh}" autocomplete="off">
          <select id="chub-proj-select" class="chub-select">${buildGroupedProjectOptions(contactHubState.projFilter)}</select>
        </div>

        ${liveBannerHtml}

        <div class="chub-fields-grid">
          <div class="chub-field">
            <label for="chub-f1">${r.f1}</label>
            <select id="chub-f1" class="chub-select">
              ${r.o1.map((opt, idx) => `<option value="${idx}" ${contactHubState.f1Idx === idx ? 'selected' : ''}>${opt}</option>`).join('')}
            </select>
          </div>
          <div class="chub-field">
            <label for="chub-f2">${r.f2}</label>
            <select id="chub-f2" class="chub-select">
              ${r.o2.map((opt, idx) => `<option value="${idx}" ${contactHubState.f2Idx === idx ? 'selected' : ''}>${opt}</option>`).join('')}
            </select>
          </div>
          <div class="chub-field">
            <label for="chub-f3">${r.f3}</label>
            <select id="chub-f3" class="chub-select">
              ${r.o3.map((opt, idx) => `<option value="${idx}" ${contactHubState.f3Idx === idx ? 'selected' : ''}>${opt}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="chub-field chub-note-wrap">
          <label for="chub-note">${r.noteLbl}</label>
          <input type="text" id="chub-note" class="chub-input" value="${contactHubState.note.replace(/"/g, '&quot;')}" placeholder="${r.notePh}">
        </div>

        <div class="chub-preview-box">
          <div class="chub-preview-head">📝 ${d.step3}・${d.step3Txt}</div>
          <div class="chub-preview-text" id="chub-preview-msg">${previewMsg}</div>
        </div>

        <div class="chub-actions-row">
          <a href="${DATA.brand.lineUrl}" target="_blank" rel="noopener" class="chub-btn-line-send" id="chub-send-line">${d.btnSendLine}</a>
          <button type="button" class="chub-btn-copy-only" id="chub-copy-only">${d.btnCopyOnly}</button>
        </div>
      </div>
    `;

    const refreshPreviewOnly = () => {
      const box = $('#chub-preview-msg');
      if (box) box.textContent = composeContactHubMessage();
    };

    panel.querySelectorAll('[data-crole]').forEach((btn) => {
      btn.addEventListener('click', () => {
        contactHubState.role = btn.dataset.crole;
        contactHubState.f1Idx = 0;
        contactHubState.f2Idx = 0;
        contactHubState.f3Idx = 0;
        renderContactHubWorkbench();
      });
    });

    const searchInp = $('#chub-proj-search');
    const projSel = $('#chub-proj-select');
    if (searchInp && projSel) {
      searchInp.addEventListener('input', () => {
        contactHubState.projFilter = searchInp.value;
        projSel.innerHTML = buildGroupedProjectOptions(contactHubState.projFilter);
        contactHubState.projId = projSel.value || (isOwner ? 'lumiere-riverside' : 'any');
        refreshPreviewOnly();
      });
      projSel.addEventListener('change', () => {
        contactHubState.projId = projSel.value;
        renderContactHubWorkbench();
      });
    }

    $('#chub-f1')?.addEventListener('change', (e) => { contactHubState.f1Idx = Number(e.target.value) || 0; refreshPreviewOnly(); });
    $('#chub-f2')?.addEventListener('change', (e) => { contactHubState.f2Idx = Number(e.target.value) || 0; refreshPreviewOnly(); });
    $('#chub-f3')?.addEventListener('change', (e) => { contactHubState.f3Idx = Number(e.target.value) || 0; refreshPreviewOnly(); });
    $('#chub-note')?.addEventListener('input', (e) => { contactHubState.note = e.target.value; refreshPreviewOnly(); });

    $('#chub-jump-live')?.addEventListener('click', (e) => {
      const pid = e.currentTarget.dataset.pid;
      const mode = e.currentTarget.dataset.mode;
      if (mode === 'sale') openSaleModal(pid, '');
      else openRentalModal(pid, '');
    });

    const fireHubLead = (ch) => {
      try {
        if (window.GSAnalytics && window.GSAnalytics.track) {
          window.GSAnalytics.track('generate_lead', { lead_type: `contact_hub_${contactHubState.role}`, channel: ch, project_id: contactHubState.projId });
        }
      } catch (_) {}
    };

    $('#chub-send-line')?.addEventListener('click', (e) => {
      e.__gsAutoCopied = true;
      fireHubLead('line_auto_copy');
      copyText(composeContactHubMessage(), d.copiedToast);
    });
    $('#chub-copy-only')?.addEventListener('click', () => {
      fireHubLead('copy_only');
      copyText(composeContactHubMessage(), d.copiedToast);
    });
  }

  function renderContactDynamic() {
    const off = DATA.brand.office;
    $('#contact-office-addr').textContent = Ltext(off.address);
    $('#contact-office-nav').href = off.mapsUrl;
    $('#contact-office-grab').href = buildGrabUrl(off.lat, off.lng, 'Citilight Tower - Giang Son Property');

    const d = CONTACT_HUB_DICT[state.lang] || CONTACT_HUB_DICT.tw;
    const offSub = $('#contact-office-sub');
    if (offSub) offSub.textContent = d.officeSub;
    const offCopyLbl = $('#lbl-copy-office-addr');
    if (offCopyLbl) offCopyLbl.textContent = d.copyAddrBtn;

    renderContactHubWorkbench();

    const iosSteps = t('contact.iosSteps') || [];
    const androidSteps = t('contact.androidSteps') || [];
    $('#ios-steps').innerHTML = iosSteps.map((s) => `<li>${s}</li>`).join('');
    $('#android-steps').innerHTML = androidSteps.map((s) => `<li>${s}</li>`).join('');
  }

  function bindContactEvents() {
    $('#btn-copy-line').addEventListener('click', () => {
      copyText(DATA.brand.lineId, t('contact.copiedLineId'));
    });

    $('#btn-copy-office-addr')?.addEventListener('click', () => {
      const d = CONTACT_HUB_DICT[state.lang] || CONTACT_HUB_DICT.tw;
      copyText('Citilight Tower, 45 Võ Thị Sáu, Phường Đa Kao, Quận 1, TP. Hồ Chí Minh', d.copiedAddrToast);
    });

    $('#btn-copy-share').addEventListener('click', () => {
      const base = window.location.origin + window.location.pathname;
      const shareUrl = `${base}?openExternalBrowser=1`;
      copyText(shareUrl, t('contact.copiedShare'));
    });
  }

  function initPwaInstall() {
    // 註冊 Service Worker（僅在 http/https 環境，如 GitHub Pages）
    if ('serviceWorker' in navigator && /^https?:/.test(window.location.protocol)) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    const installBtn = $('#btn-pwa-install');
    // 永遠顯示「一鍵安裝到手機桌面」按鈕（支援 Android 原生一鍵安裝 + iPhone/LINE 專屬視覺彈窗引導）
    if (installBtn) installBtn.hidden = false;

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredPrompt = e;
      if (installBtn) installBtn.hidden = false;
    });

    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
        if (isStandalone) {
          showToast(t('contact.pwaAlreadyInstalled'));
          return;
        }
        if (state.deferredPrompt) {
          state.deferredPrompt.prompt();
          await state.deferredPrompt.userChoice;
          state.deferredPrompt = null;
          return;
        }
        // 偵測裝置類型（LINE 內建瀏覽器 / iPhone / Android）跳出對應圖文引導彈窗
        const ua = navigator.userAgent || '';
        const isLine = /Line\//i.test(ua);
        const isIos = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        const title = isLine ? t('contact.pwaLineWarnTitle') : (isIos ? t('contact.pwaIosGuideTitle') : t('contact.pwaAndroidGuideTitle'));
        const body  = isLine ? t('contact.pwaLineWarnBody')  : (isIos ? t('contact.pwaIosGuideBody')  : t('contact.pwaAndroidGuideBody'));

        const sheet = $('#project-modal .modal-sheet');
        if (sheet) sheet.classList.remove('modal-sheet-embed');
        $('#modal-body').innerHTML = `
          <div class="modal-content" style="text-align:center;padding:28px 22px 26px;">
            <img src="./assets/icons/logo-transparent.png" alt="越南江山不動產" style="width:150px;height:auto;margin-bottom:14px;">
            <h2 style="margin:0 0 12px;color:var(--gold-300);font-size:1.18rem;">📲 ${title}</h2>
            <p style="margin:0 0 20px;color:var(--text-main);font-size:0.92rem;line-height:1.75;text-align:left;background:rgba(12,18,34,0.55);border:1px solid var(--border);border-radius:12px;padding:14px 16px;">${body}</p>
            <button type="button" id="pwa-guide-ok" class="btn-gold-full">${t('contact.pwaGuideClose')}</button>
          </div>
        `;
        $('#project-modal').hidden = false;
        $('#pwa-guide-ok').addEventListener('click', closeProjectModal);
      });
    }
  }

  // 啟動
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
