/**
 * 越南江山不動產 — 精品房產電子書共用互動核心 (ebook-shared.js)
 * 功能：閱讀進度條、浮動章節目錄抽屜、日夜護眼切換、字體放大、列印存 PDF、分享、繁越切換與站內跳轉
 */
(function () {
  'use strict';

  const qs = new URLSearchParams(window.location.search);
  const isEmbedded = qs.get('embed') === '1';
  const isVi = (document.documentElement.lang || '').toLowerCase().startsWith('vi');
  if (isEmbedded) document.documentElement.classList.add('is-embedded');

  try {
    if (localStorage.getItem('gs_ebook_dark') === '1') {
      document.documentElement.classList.add('ebook-dark');
    }
    const hasXl = qs.has('xl');
    const wantLarge = hasXl
      ? (qs.get('xl') === '1')
      : (localStorage.getItem('gs_ebook_large') === '1' || localStorage.getItem('gs_font_lg') === '1');
    if (wantLarge) {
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
    document.querySelectorAll('.tbl').forEach((tbl) => {
      const ths = Array.from(tbl.querySelectorAll('thead th')).map((th) => th.textContent.trim());
      tbl.querySelectorAll('tbody tr').forEach((tr) => {
        Array.from(tr.children).forEach((td, i) => {
          if (ths[i]) td.setAttribute('data-label', ths[i]);
        });
      });
    });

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

    const themeBtn = document.getElementById('btn-toggle-theme');
    function syncThemeBtn() {
      if (!themeBtn) return;
      const isDark = document.documentElement.classList.contains('ebook-dark');
      if (isVi) {
        themeBtn.innerHTML = isDark
          ? '<span>☀️</span><span class="lbl-desk">Nền sáng</span>'
          : '<span>🌙</span><span class="lbl-desk">Nền tối</span>';
      } else {
        themeBtn.innerHTML = isDark
          ? '<span>☀️</span><span class="lbl-desk">米白紙感</span>'
          : '<span>🌙</span><span class="lbl-desk">夜間模式</span>';
      }
    }
    syncThemeBtn();
    themeBtn?.addEventListener('click', () => {
      const next = document.documentElement.classList.toggle('ebook-dark');
      try { localStorage.setItem('gs_ebook_dark', next ? '1' : '0'); } catch (_) {}
      syncThemeBtn();
      if (isVi) {
        showToast(next ? 'Đã chuyển sang chế độ đọc ban đêm' : 'Đã chuyển sang nền sáng dịu mắt');
      } else {
        showToast(next ? '已切換為深海軍藍夜間閱讀模式' : '已切換為溫潤象牙白紙感模式');
      }
    });

    const fontBtn = document.getElementById('btn-toggle-font');
    function syncFontBtn() {
      if (!fontBtn) return;
      const isLarge = document.documentElement.classList.contains('ebook-large');
      if (isVi) {
        fontBtn.innerHTML = isLarge
          ? '<span>A-</span><span class="lbl-desk">Cỡ chuẩn</span>'
          : '<span>A+</span><span class="lbl-desk">Chữ lớn</span>';
      } else {
        fontBtn.innerHTML = isLarge
          ? '<span>A-</span><span class="lbl-desk">標準字</span>'
          : '<span>A+</span><span class="lbl-desk">放大字</span>';
      }
    }
    syncFontBtn();
    fontBtn?.addEventListener('click', () => {
      const next = document.documentElement.classList.toggle('ebook-large');
      try {
        localStorage.setItem('gs_ebook_large', next ? '1' : '0');
        localStorage.setItem('gs_font_lg', next ? '1' : '0');
      } catch (_) {}
      syncFontBtn();
      if (isEmbedded) {
        try { window.parent.postMessage({ type: 'GS_FONT_SYNC', large: next }, '*'); } catch (_) {}
      }
      if (isVi) {
        showToast(next ? 'Đã phóng to cỡ chữ cho dễ đọc' : 'Đã khôi phục cỡ chữ tiêu chuẩn');
      } else {
        showToast(next ? '字體已放大，閱讀更輕鬆' : '已恢復標準閱讀字體');
      }
    });

    window.addEventListener('message', (e) => {
      if (e && e.data && e.data.type === 'GS_SET_FONT') {
        const next = Boolean(e.data.large);
        document.documentElement.classList.toggle('ebook-large', next);
        try {
          localStorage.setItem('gs_ebook_large', next ? '1' : '0');
          localStorage.setItem('gs_font_lg', next ? '1' : '0');
        } catch (_) {}
        syncFontBtn();
      }
    });

    if (isEmbedded) {
      try { window.parent.postMessage({ type: 'GS_SET_TITLE', title: document.title }, '*'); } catch (_) {}
    }
    document.querySelectorAll('.js-print-pdf').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (isEmbedded) {
          try { window.parent.postMessage({ type: 'GS_SET_TITLE', title: document.title }, '*'); } catch (_) {}
        }
        showToast(isVi
          ? 'Đang mở cửa sổ in — chọn "Lưu dưới dạng PDF" để tải về!'
          : '即將開啟列印視窗，目的地選「另存為 PDF」即可保存！');
        setTimeout(() => window.print(), 220);
      });
    });

    document.querySelectorAll('.js-share-ebook').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cleanUrl = window.location.origin + window.location.pathname + '?openExternalBrowser=1&v=47';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(cleanUrl).then(() => showToast(isVi
            ? 'Đã sao chép liên kết chia sẻ eBook, có thể dán trực tiếp vào LINE!'
            : '已複製電子書專屬分享連結，可直接貼到 LINE！'));
        } else {
          showToast(isVi ? 'Hãy sao chép đường dẫn trên thanh địa chỉ!' : '請複製網址列連結分享給親友！');
        }
      });
    });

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

    document.getElementById('btn-back-top')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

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
      document.querySelectorAll('a[href$=".html"]').forEach((a) => {
        const href = a.getAttribute('href') || '';
        if (href.startsWith('./') && !href.includes('embed=1')) {
          a.setAttribute('href', `${href}?embed=1&v=47`);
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
