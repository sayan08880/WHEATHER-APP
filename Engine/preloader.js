/**
 * ARS Preloader — overlay + background page fetch
 */
(function (global) {
  const ARS = global.ARS || (global.ARS = {});

  function el(id) {
    return document.getElementById(id);
  }

  ARS.Preloader = {
    show(text) {
      const overlay = el('ars-preloader');
      if (!overlay) return;
      overlay.classList.add('visible');
      const msg = el('ars-preloader-text');
      if (msg && text) msg.textContent = text;
      const bar = el('ars-preloader-bar');
      if (bar) bar.style.width = '15%';
    },
    setProgress(percent) {
      const bar = el('ars-preloader-bar');
      if (!bar) return;
      const p = Math.max(0, Math.min(100, Number(percent) || 0));
      bar.style.width = p + '%';
    },
    hide() {
      const overlay = el('ars-preloader');
      if (!overlay) return;
      const bar = el('ars-preloader-bar');
      if (bar) bar.style.width = '100%';
      setTimeout(() => {
        overlay.classList.remove('visible');
        if (bar) bar.style.width = '0%';
      }, 180);
    },
    async preload(url, cacheKey) {
      try {
        if (location.protocol === 'file:') return false;
        const res = await fetch(url);
        if (!res.ok) return false;
        const html = await res.text();
        if (cacheKey && ARS.Cache) ARS.Cache.set(cacheKey, html);
        return true;
      } catch {
        return false;
      }
    }
  };
})(window);
