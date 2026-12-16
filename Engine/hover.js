/**
 * ARS Hover — simple hover statistics
 */
(function (global) {
  const ARS = global.ARS || (global.ARS = {});
  let started = false;
  let current = null;
  let hoverStart = 0;
  let totalTime = 0;
  let totalEvents = 0;
  const counts = new Map();
  let topTarget = '—';
  let topCount = 0;

  function signature(el) {
    if (!el || el === document || el === document.body) return null;
    const tag = (el.tagName || '').toLowerCase();
    const cls = (el.className && typeof el.className === 'string')
      ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.')
      : '';
    return tag + cls || tag;
  }

  function onOver(e) {
    const sig = signature(e.target);
    if (!sig) return;
    if (current) {
      totalTime += performance.now() - hoverStart;
    }
    current = sig;
    hoverStart = performance.now();
    totalEvents++;
    const n = (counts.get(sig) || 0) + 1;
    counts.set(sig, n);
    if (n > topCount) {
      topCount = n;
      topTarget = sig;
    }
  }

  function onOut() {
    if (current) {
      totalTime += performance.now() - hoverStart;
      current = null;
    }
  }

  ARS.Hover = {
    start() {
      if (started) return;
      started = true;
      document.addEventListener('mouseover', onOver, true);
      document.addEventListener('mouseout', onOut, true);
    },
    stats() {
      const live = current ? performance.now() - hoverStart : 0;
      return {
        target: current || '—',
        hoverTime: Math.round((totalTime + live) / 1000 * 10) / 10,
        totalHovers: totalEvents,
        topHovered: topTarget,
        elementsTracked: counts.size,
        average: totalEvents ? Math.round((totalTime / totalEvents) / 10) / 100 : 0
      };
    }
  };
})(window);
