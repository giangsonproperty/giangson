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

  // 3. Global SEM Conversion Event Delegation (LINE CTA, Phone Call, Copy Inquiry, Grab, Google Maps, Share, PDF)
  document.addEventListener('click', function (e) {
    var target = e.target && e.target.closest ? e.target.closest('a, button') : null;
    if (!target) return;
    var href = (target.getAttribute('href') || '').trim();
    var id = target.id || '';
    var cls = target.className || '';
    var label = (target.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);

    // A. Primary Conversion: Click LINE Consultation Link
    if (href.includes('lin.ee') || href.includes('line.me')) {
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
  }, true);

  window.GSAnalytics = {
    track: track,
    getAttribution: getAttribution,
    gtmId: GTM_ID,
    ga4Id: GA4_ID
  };
})();
