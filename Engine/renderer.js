/**
 * ARS Renderer — FPS / frame-time monitor
 */
(function (global) {
  const ARS = global.ARS || (global.ARS = {});
  let running = false;
  let rafId = null;
  let last = 0;
  let frames = 0;
  let fps = 0;
  let frameTime = 0;
  let renderCount = 0;
  const startTs = performance.now();
  const listeners = new Set();

  function loop(now) {
    if (!running) return;
    frames++;
    frameTime = now - last;
    last = now;
    if (frames >= 30) {
      fps = Math.round(1000 / (frameTime || 16));
      frames = 0;
    }
    const payload = { fps, frameTime: Math.round(frameTime * 10) / 10, now };
    listeners.forEach((fn) => {
      try { fn(payload); } catch (_) {}
    });
    rafId = requestAnimationFrame(loop);
  }

  ARS.Renderer = {
    start() {
      if (running) return;
      running = true;
      last = performance.now();
      rafId = requestAnimationFrame(loop);
    },
    stop() {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
    },
    stats() {
      return {
        fps,
        frameTime: Math.round(frameTime * 10) / 10,
        renders: renderCount,
        uptime: Math.round((performance.now() - startTs) / 1000),
        running
      };
    },
    onFrame(fn) {
      if (typeof fn === 'function') listeners.add(fn);
    },
    offFrame(fn) {
      listeners.delete(fn);
    },
    markRender() {
      renderCount++;
    }
  };
})(window);
