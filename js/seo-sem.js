/**
 * 越南江山不動產 (GIANG SON PROPERTY) — 全站 SEM 廣告追蹤、GA4/GTM 轉換事件與 UTM 歸因核心 (seo-sem.js v48)
 * GTM Container: GTM-MWGZ3SHG | GA4 Measurement ID: G-0JXYKYGNDJ
 */
(function () {
  'use strict';

  var GTM_ID = 'GTM-MWGZ3SHG';
  var GA4_ID = 'G-0JXYKYGNDJ';
  var UTM_KEY = 'gs_sem_attribution_v1';
  var isEmbed = false;
  try {
    var qs = new URLSearchParams(window.location.search);
    isEmbed = qs.get('embed') === '1';
  } catch (_) {}

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  // 1. Capture & persist UTM / Google Ads gclid / Meta fbclid attribution (30 days)
  function captureAttribution() {
    try {
      var p = new URLSearchParams(window.location.search);
      var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid', 'wbraid', 'gbraid'];
      var found = {};
      var hasNew = false;
      for (var i = 0; i < keys.length; i++) {
        var val = p.get(keys[i]);
        if (val) { found[keys[i]] = val; hasNew = true; }
      }
      if (hasNew) {
        found.landing_page = window.location.pathname + window.location.search;
        found.ts = Date.now();
        localStorage.setItem(UTM_KEY, JSON.stringify(found));
        sessionStorage.setItem(UTM_KEY, JSON.stringify(found));
      } else if (document.referrer && !sessionStorage.getItem(UTM_KEY) && !localStorage.getItem(UTM_KEY)) {
        try {
          var refHost = new URL(document.referrer).hostname;
          if (refHost && refHost !== window.location.hostname) {
            var refData = { utm_source: refHost, utm_medium: 'referral', landing_page: window.location.pathname, ts: Date.now() };
            sessionStorage.setItem(UTM_KEY, JSON.stringify(refData));
          }
        } catch (_) {}
      }
    } catch (_) {}
  }

  function getAttribution() {
    try {
      var raw = sessionStorage.getItem(UTM_KEY) || localStorage.getItem(UTM_KEY);
      if (!raw) return {};
      var obj = JSON.parse(raw);
      if (obj && obj.ts && (Date.now() - obj.ts > 30 * 86400 * 1000)) {
        localStorage.removeItem(UTM_KEY);
        return {};
      }
      return obj || {};
    } catch (_) { return {}; }
  }

  captureAttribution();

  // 2. Load Google Tag Manager & GA4 (avoid duplicate injection; inside embed iframe push virtual view to parent if same-origin)
  if (!isEmbed) {
    // Initialize GA4 gtag directly so analytics works immediately out-of-the-box even before GTM workspace publish
    gtag('js', new Date());
    gtag('config', GA4_ID, {
      send_page_view: true,
      anonymize_ip: true
    });

    var gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID;
    document.head.appendChild(gaScript);

    // Initialize Google Tag Manager (GTM-MWGZ3SHG)
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
    document.head.appendChild(gtmScript);
  }

  function detectProjectSlug() {
    try {
      var m = window.location.pathname.match(/\/projects\/([^\/]+)\.html$/i);
      if (m) return m[1];
      var q = new URLSearchParams(window.location.search);
      return q.get('project') || q.get('rent') || q.get('id') || '';
    } catch (_) { return ''; }
  }

  function track(eventName, params) {
    var attr = getAttribution();
    var payload = Object.assign({
      page_path: window.location.pathname + window.location.search,
      page_title: document.title || '',
      project_slug: detectProjectSlug(),
      ui_lang: document.documentElement.lang || 'zh-Hant',
      utm_source: attr.utm_source || '',
      utm_medium: attr.utm_medium || '',
      utm_campaign: attr.utm_campaign || '',
      utm_term: attr.utm_term || '',
      gclid: attr.gclid || ''
    }, params || {});

    // If inside an embedded modal iframe on the same site, forward event to top window so GTM/GA4 fires once cleanly
    if (isEmbed && window.parent && window.parent !== window) {
      try {
        window.parent.postMessage({ type: 'GS_ANALYTICS_EVENT', eventName: eventName, payload: payload }, '*');
        return;
      } catch (_) {}
    }

    try {
      window.dataLayer.push(Object.assign({ event: eventName }, payload));
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, payload);
      }
    } catch (_) {}
  }

  // Listen for forwarded iframe conversion/view events in parent window
  if (!isEmbed) {
    window.addEventListener('message', function (e) {
      if (e && e.data && e.data.type === 'GS_ANALYTICS_EVENT' && e.data.eventName) {
        track(e.data.eventName, e.data.payload || {});
      }
    });
  } else {
    // Notify parent that a specific embedded project/rental/ebook page was opened
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        track('view_project_detail', { content_type: window.location.pathname.includes('rentals') ? 'rental' : (window.location.pathname.includes('ebooks') ? 'ebook' : 'project') });
      });
    } else {
      track('view_project_detail', { content_type: window.location.pathname.includes('rentals') ? 'rental' : (window.location.pathname.includes('ebooks') ? 'ebook' : 'project') });
    }
  }

  function showGlobalAutoCopyToast(msg) {
    try {
      var existing = document.getElementById('toast');
      if (existing) {
        existing.textContent = msg;
        existing.hidden = false;
        setTimeout(function () { existing.hidden = true; }, 3200);
        return;
      }
      var el = document.getElementById('gs-global-autocopy-toast');
      if (!el) {
        el = document.createElement('div');
        el.id = 'gs-global-autocopy-toast';
        el.style.cssText = 'position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:99999;background:rgba(15,23,42,0.96);color:#f8fafc;border:1px solid #dfc57b;padding:10px 18px;border-radius:999px;font-size:14px;font-weight:700;box-shadow:0 12px 28px rgba(0,0,0,0.45);pointer-events:none;white-space:nowrap;max-width:92vw;overflow:hidden;text-overflow:ellipsis;';
        document.body.appendChild(el);
      }
      el.textContent = msg;
      el.style.display = 'block';
      clearTimeout(el.__t);
      el.__t = setTimeout(function () { el.style.display = 'none'; }, 3200);
    } catch (_) {}
  }

  function autoCopyFallbackForLineCta(target) {
    try {
      var docLang = (document.documentElement.lang || '').toLowerCase();
      var savedLang = '';
      try { savedLang = (localStorage.getItem('gs_lang') || '').toLowerCase(); } catch (_) {}
      var langMode = docLang === 'vi' || savedLang === 'vi' ? 'vi'
        : docLang === 'en' || savedLang === 'en' ? 'en'
        : (docLang === 'zh-hans' || savedLang === 'cn' ? 'cn' : 'tw');

      var path = window.location.pathname || '';
      var pageTitle = (document.title || '').split('｜')[0].split('|')[0].trim();
      var msg = '';
      var toast = '';

      if (path.indexOf('/ebooks/') !== -1) {
        if (langMode === 'vi') {
          msg = 'Xin chào BĐS Giang Sơn, tôi đang đọc sách điện tử「' + pageTitle + '」trên website và muốn nhờ chuyên viên tư vấn thêm về đầu tư & pháp lý BĐS TP.HCM!';
          toast = '✅ Đã tự động sao chép nội dung! Hãy nhấn Dán vào khung chat LINE.';
        } else if (langMode === 'en') {
          msg = 'Hi Giang Son Property, I am reading "' + pageTitle + '" on your website and would like 1-on-1 advisory on HCMC property & legal rules!';
          toast = '✅ Inquiry copied! Simply Paste into the LINE chat.';
        } else if (langMode === 'cn') {
          msg = '您好，我正在阅读江山不动产电子书《' + pageTitle + '》，想向顾问咨询越南房地产买房法规与胡志明市精选房源！';
          toast = '✅ 已自动复制询问内容！开启 LINE 后直接粘贴即可发送';
        } else {
          msg = '您好，我正在閱讀江山不動產電子書《' + pageTitle + '》，想向顧問諮詢越南房地產買房法規與胡志明市精選房源！';
          toast = '✅ 已自動複製詢問內容！開啟 LINE 後直接「貼上」即可傳送';
        }
      } else {
        var inGuide = Boolean(target && target.closest && target.closest('#view-guide'));
        var inAbout = Boolean(target && target.closest && target.closest('#view-about'));
        if (langMode === 'vi') {
          msg = 'Xin chào BĐS Giang Sơn, tôi đang xem website chính thức của Giang Sơn và muốn nhờ chuyên viên tư vấn 1-1 về mua bán / thuê BĐS tại TP.HCM!';
          toast = '✅ Đã tự động sao chép lời nhắn! Hãy nhấn Dán vào khung chat LINE.';
        } else if (langMode === 'en') {
          msg = 'Hi Giang Son Property, I am browsing your HCMC real estate portal and would like 1-on-1 consultation on buying / renting / property management!';
          toast = '✅ Inquiry copied! Simply Paste into the LINE chat.';
        } else if (langMode === 'cn') {
          msg = inGuide
            ? '您好，我在越南江山不动产官网浏览「买房须知与法规指南」，想向顾问一对一咨询越南置产细节与推荐楼盘！'
            : inAbout
            ? '您好，我在越南江山不动产官网了解贵司的一站式管家服务，想与顾问咨询胡志明市买房／租屋与实地看房安排！'
            : '您好，我在越南江山不动产官网浏览胡志明市房产资讯，想请顾问协助一对一咨询与房源配对！';
          toast = '✅ 已自动复制询问内容！开启 LINE 后直接粘贴即可发送';
        } else {
          msg = inGuide
            ? '您好，我在越南江山不動產官網瀏覽「買房須知與法規指南」，想向顧問一對一諮詢越南置產細節與推薦建案！'
            : inAbout
            ? '您好，我在越南江山不動產官網了解貴司的一站式管家服務，想與顧問諮詢胡志明市買房／租屋與實地看房安排！'
            : '您好，我在越南江山不動產官網瀏覽胡志明市房產資訊，想請顧問協助一對一諮詢與房源配對！';
          toast = '✅ 已自動複製詢問內容！開啟 LINE 後直接「貼上」即可傳送';
        }
      }

      var ta = document.createElement('textarea');
      ta.value = msg;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none;';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, msg.length);
      try { document.execCommand('copy'); } catch (_) {}
      document.body.removeChild(ta);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg).catch(function () {});
      }
      if (window.parent && window.parent !== window) {
        try { window.parent.postMessage({ type: 'GS_COPY_TEXT', text: msg, toast: '' }, '*'); } catch (_) {}
      }
      showGlobalAutoCopyToast(toast);
    } catch (_) {}
  }

  // 3. Global SEM Conversion Event Delegation + Universal LINE Auto-Copy Safety Net
  document.addEventListener('click', function (e) {
    var target = e.target && e.target.closest ? e.target.closest('a, button') : null;
    if (!target) return;
    var href = (target.getAttribute('href') || '').trim();
    var id = target.id || '';
    var cls = target.className || '';
    var label = (target.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);

    // A. Primary Conversion: Click LINE Consultation Link (with universal auto-copy fallback!)
    if (href.includes('lin.ee') || href.includes('line.me')) {
      if (!e.__gsAutoCopied) {
        e.__gsAutoCopied = true;
        autoCopyFallbackForLineCta(target);
      }
      track('generate_lead', { method: 'LINE_Click', cta_label: label, link_url: href, value: 1, currency: 'USD' });
      track('click_line_cta', { cta_label: label, link_url: href });
      return;
    }

    // B. Primary Conversion: Click Phone Call
    if (href.startsWith('tel:')) {
      track('generate_lead', { method: 'Phone_Call', cta_label: label, link_url: href, value: 1, currency: 'USD' });
      track('click_phone_cta', { cta_label: label, phone: href.replace('tel:', '') });
      return;
    }

    // C. Primary Conversion: Copy Inquiry Message / Copy LINE ID
    if (id === 'btn-copy-inquiry' || id === 'copy-line-id' || id === 'm-copy-btn' || /copy/i.test(id) || /copy/i.test(cls)) {
      if (!/share/i.test(id) && !/share/i.test(cls)) {
        track('generate_lead', { method: 'Copy_Inquiry', cta_label: label, value: 1, currency: 'USD' });
        track('copy_inquiry_cta', { cta_label: label });
        return;
      }
    }

    // D. High-Intent Micro-Conversion: Grab Ride / Google Maps Navigation
    if (href.includes('grab.onelink.me') || /grab/i.test(cls)) {
      track('click_navigation', { provider: 'Grab', cta_label: label });
      return;
    }
    if (href.includes('maps.app.goo.gl') || href.includes('google.com/maps')) {
      track('click_navigation', { provider: 'GoogleMaps', cta_label: label });
      return;
    }

    // E. Engagement: Share Project / Rental / eBook or Save PDF
    if (/share/i.test(id) || /share/i.test(cls) || target.hasAttribute('data-share-ebook')) {
      track('share', { method: 'WebShare_or_Copy', cta_label: label });
      return;
    }
    if (/js-print-pdf/.test(cls)) {
      track('download_ebook_pdf', { cta_label: label });
    }
  }, false);

  window.GSAnalytics = {
    track: track,
    getAttribution: getAttribution,
    gtmId: GTM_ID,
    ga4Id: GA4_ID
  };
})();
