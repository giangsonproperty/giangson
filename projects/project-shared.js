/**
 * 越南江山不動產 — 建案旗艦專頁共用互動核心 (project-shared.js)
 */
window.GSProjectShared = (function () {
  'use strict';

  const rates = { USD: 1, VND: 25450, TWD: 32.5 };
  let toastTimer = null;

  function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
  }

  function buildGrabUrl(lat, lng, title) {
    const deep = `grab://open?screenType=BOOKING&dropOffLatitude=${lat}&dropOffLongitude=${lng}&dropOffTitle=${encodeURIComponent(title)}`;
    return `https://grab.onelink.me/2695613898?af_force_deeplink=true&af_web_dp=${encodeURIComponent('https://www.grab.com/vn/download/')}&af_dp=${encodeURIComponent(deep)}`;
  }

  function fmtBillion(billionVnd, curr) {
    const vnd = billionVnd * 1e9;
    if (curr === 'VND') {
      const yi = Number((billionVnd * 10).toFixed(1));
      return `${yi} 億越盾`;
    }
    const usd = vnd / rates.VND;
    if (curr === 'TWD') {
      const twdWan = Math.round((usd * rates.TWD) / 10000);
      return `約 NT$ ${twdWan.toLocaleString()} 萬`;
    }
    return `約 US$ ${Number((usd / 10000).toFixed(1))} 萬`;
  }

  function fmtMPerSqm(millionVnd, curr) {
    const vnd = millionVnd * 1e6;
    if (curr === 'VND') return `${Math.round(millionVnd * 100)} 萬越盾 / ㎡`;
    const usd = vnd / rates.VND;
    if (curr === 'TWD') return `約 NT$ ${Math.round((usd * rates.TWD) / 10000).toLocaleString()} 萬 / ㎡`;
    return `約 US$ ${Math.round(usd).toLocaleString()} / ㎡`;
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
      const headers = Array.from(table.querySelectorAll('thead th')).map((th) => th.textContent.trim());
      if (headers.length === 0 || headers.length > 7) return;
      wrap.classList.add('is-mobile-cards');

      const stampRows = () => {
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
        const obs = new MutationObserver(() => stampRows());
        obs.observe(tbody, { childList: true });
      }
    });
  }

  function initCommon(cfg) {
    enhanceMobileTables();
    const grabUrl = buildGrabUrl(cfg.lat, cfg.lng, cfg.grabTitle);
    document.querySelectorAll('.js-grab-btn').forEach((el) => { el.href = grabUrl; });

    // 地圖初始化（支援繁體中文周邊地標、捷運路線與距離圈）
    if (typeof L !== 'undefined' && document.getElementById('loc-map')) {
      const lmap = L.map('loc-map', { center: [cfg.lat, cfg.lng], zoom: cfg.zoom || 14, scrollWheelZoom: false });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap', maxZoom: 19
      }).addTo(lmap);

      // 距離參考圈（公尺）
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

      // 交通路線（如捷運線）
      (cfg.lines || []).forEach((ln) => {
        L.polyline(ln.points, {
          color: ln.color || '#ef4444',
          weight: 4,
          opacity: 0.9,
          dashArray: ln.dashed ? '8 6' : null
        }).addTo(lmap).bindPopup(`<strong>${ln.label}</strong>`);
      });

      // 周邊繁體中文地標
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
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const msg = cfg.inquiryMsg || `您好，我在越南江山不動產網站看到「${cfg.pinText}」完整專頁，想索取最新戶型價目表、外國人配額與預約看房資訊。`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(msg).then(() => showToast('已複製預約訊息，可直接貼到 LINE！'));
        } else {
          showToast('請加入 LINE @gsproperty 直接諮詢！');
        }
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
    const tocLinks = Array.from(document.querySelectorAll('.toc-pill'));
    const sections = tocLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    window.addEventListener('scroll', () => {
      const y = window.scrollY + 135;
      let current = sections[0];
      for (const s of sections) { if (s.offsetTop <= y) current = s; }
      tocLinks.forEach((a) => a.classList.toggle('active', current && a.getAttribute('href') === '#' + current.id));
    }, { passive: true });

    // 自動抓最新匯率
    fetch('https://open.er-api.com/v6/latest/USD')
      .then((r) => r.json())
      .then((j) => {
        if (j && j.result === 'success' && j.rates && j.rates.VND) {
          rates.VND = j.rates.VND;
          if (j.rates.TWD) rates.TWD = j.rates.TWD;
          if (typeof cfg.onRatesUpdate === 'function') cfg.onRatesUpdate(rates);
        }
      })
      .catch(() => {});

    const rescanZoom = bindLightbox();
    return { rates, rescanZoom, showToast, fmtBillion, fmtMPerSqm };
  }

  return { initCommon, rates, fmtBillion, fmtMPerSqm, showToast };
})();
