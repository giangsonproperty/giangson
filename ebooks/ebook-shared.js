/**
 * 越南江山不動產 — 精品房產電子書共用互動核心 (ebook-shared.js)
 * 功能：閱讀進度條、浮動章節目錄抽屜、日夜護眼切換、字體放大、列印存 PDF、分享與站內跳轉
 */
(function () {
  'use strict';

  const qs = new URLSearchParams(window.location.search);
  const isEmbedded = qs.get('embed') === '1';
  if (isEmbedded) document.documentElement.classList.add('is-embedded');

  // 恢復使用者偏好的日夜模式與字體大小
  try {
    if (localStorage.getItem('gs_ebook_dark') === '1') {
      document.documentElement.classList.add('ebook-dark');
    }
    if (localStorage.getItem('gs_ebook_large') === '1') {
      document.documentElement.classList.add('ebook-large');
    }
  } catch (_) {}

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('eb-toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  function init() {
    // 0. 手機版表格自動標記欄位名稱，轉為免左右滑動卡片
    document.querySelectorAll('.tbl').forEach((tbl) => {
      const ths = Array.from(tbl.querySelectorAll('thead th')).map((th) => th.textContent.trim());
      tbl.querySelectorAll('tbody tr').forEach((tr) => {
        Array.from(tr.children).forEach((td, i) => {
          if (ths[i]) td.setAttribute('data-label', ths[i]);
        });
      });
    });

    // 1. 頂部閱讀進度條 + 目錄章節高亮
    const progBar = document.querySelector('.rprog i');
    const chapters = Array.from(document.querySelectorAll('section.ch[id]'));
    const drawerLinks = Array.from(document.querySelectorAll('#toc-drawer-list a'));

    function onScroll() {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      if (progBar) progBar.style.width = pct.toFixed(1) + '%';

      const y = window.scrollY + 120;
      let activeId = chapters[0] ? chapters[0].id : '';
      for (const ch of chapters) {
        if (ch.offsetTop <= y) activeId = ch.id;
      }
      drawerLinks.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + activeId);
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // 2. 日夜閱讀模式切換
    const themeBtn = document.getElementById('btn-toggle-theme');
    function syncThemeBtn() {
      if (!themeBtn) return;
      const isDark = document.documentElement.classList.contains('ebook-dark');
      themeBtn.innerHTML = isDark
        ? '<span>☀️</span><span class="lbl-desk">米白紙感</span>'
        : '<span>🌙</span><span class="lbl-desk">夜間模式</span>';
    }
    syncThemeBtn();
    themeBtn?.addEventListener('click', () => {
      const next = document.documentElement.classList.toggle('ebook-dark');
      try { localStorage.setItem('gs_ebook_dark', next ? '1' : '0'); } catch (_) {}
      syncThemeBtn();
      showToast(next ? '已切換為深海軍藍夜間閱讀模式' : '已切換為溫潤象牙白紙感模式');
    });

    // 3. 字體大小切換（標準 / 放大）
    const fontBtn = document.getElementById('btn-toggle-font');
    function syncFontBtn() {
      if (!fontBtn) return;
      const isLarge = document.documentElement.classList.contains('ebook-large');
      fontBtn.innerHTML = isLarge
        ? '<span>A-</span><span class="lbl-desk">標準字</span>'
        : '<span>A+</span><span class="lbl-desk">放大字</span>';
    }
    syncFontBtn();
    fontBtn?.addEventListener('click', () => {
      const next = document.documentElement.classList.toggle('ebook-large');
      try { localStorage.setItem('gs_ebook_large', next ? '1' : '0'); } catch (_) {}
      syncFontBtn();
      showToast(next ? '字體已放大，閱讀更輕鬆' : '已恢復標準閱讀字體');
    });

    // 4. 一鍵列印 / 另存 PDF（同步通知父層切換網頁標題，讓內嵌存 PDF 檔名即為正確書名）
    if (isEmbedded) {
      try { window.parent.postMessage({ type: 'GS_SET_TITLE', title: document.title }, '*'); } catch (_) {}
    }
    document.querySelectorAll('.js-print-pdf').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (isEmbedded) {
          try { window.parent.postMessage({ type: 'GS_SET_TITLE', title: document.title }, '*'); } catch (_) {}
        }
        showToast('即將開啟列印視窗，目的地選「另存為 PDF」即可保存！');
        setTimeout(() => window.print(), 220);
      });
    });

    // 5. 複製 LINE 分享連結
    document.querySelectorAll('.js-share-ebook').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cleanUrl = window.location.origin + window.location.pathname + '?openExternalBrowser=1&v=29';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(cleanUrl).then(() => showToast('已複製電子書專屬分享連結，可直接貼到 LINE！'));
        } else {
          showToast('請複製網址列連結分享給親友！');
        }
      });
    });

    // 6. 浮動目錄抽屜開關
    const drawerBg = document.getElementById('toc-drawer-bg');
    document.getElementById('btn-open-toc')?.addEventListener('click', () => {
      if (drawerBg) drawerBg.hidden = false;
    });
    document.getElementById('btn-close-toc')?.addEventListener('click', () => {
      if (drawerBg) drawerBg.hidden = true;
    });
    drawerBg?.addEventListener('click', (e) => {
      if (e.target === drawerBg) drawerBg.hidden = true;
    });
    drawerLinks.forEach((a) => {
      a.addEventListener('click', () => { if (drawerBg) drawerBg.hidden = true; });
    });

    // 7. 回到頂部
    document.getElementById('btn-back-top')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 8. 站內嵌入模式：返回與跳轉主站分頁（公寓地圖 / 投報試算）
    if (isEmbedded) {
      document.querySelectorAll('.js-back-site').forEach((el) => {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          try { window.parent.postMessage({ type: 'GS_CLOSE_MODAL' }, '*'); } catch (_) {}
        });
      });
      document.querySelectorAll('[data-jump-tab]').forEach((el) => {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          const tab = el.dataset.jumpTab;
          try { window.parent.postMessage({ type: 'GS_JUMP_TAB', tab }, '*'); } catch (_) {}
        });
      });
      // 內嵌模式下點「續讀另一本電子書」保留 embed=1 與最新版號，避免跑出獨立頁
      document.querySelectorAll('a[href$=".html"]').forEach((a) => {
        const href = a.getAttribute('href') || '';
        if (href.startsWith('./') && !href.includes('embed=1')) {
          a.setAttribute('href', `${href}?embed=1&v=29`);
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
