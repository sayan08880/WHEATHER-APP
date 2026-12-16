/**
 * ARS Router — hash-based page loading
 */
(function (global) {
  const ARS = global.ARS || (global.ARS = {});
  const routes = new Map();
  let currentRoute = null;
  let started = false;

  // Embedded fallbacks for file:// support
  const embedded = {
    location: null,
    world: null
  };

  function getHash() {
    const h = (location.hash || '').replace(/^#/, '').trim();
    return h || 'location';
  }

  function setActiveNav(name) {
    document.querySelectorAll('.nav-link').forEach((a) => {
      a.classList.toggle('active', a.getAttribute('data-route') === name);
    });
  }

  function runScripts(container) {
    const scripts = container.querySelectorAll('script');
    scripts.forEach((old) => {
      const s = document.createElement('script');
      if (old.src) s.src = old.src;
      else s.textContent = old.textContent;
      document.body.appendChild(s);
      old.remove();
      // keep reference for potential cleanup later
    });
  }

  async function loadRoute(name) {
    const t0 = performance.now();
    if (!routes.has(name) && !embedded[name]) {
      name = 'location';
    }
    currentRoute = name;
    if (ARS.Cache) ARS.Cache.set('ars:route', name);

    if (ARS.Preloader) {
      ARS.Preloader.show('Loading ' + name + '…');
      ARS.Preloader.setProgress(25);
    }

    const cacheKey = 'ars:page:' + name;
    let html = ARS.Cache && ARS.Cache.get(cacheKey);

    if (!html) {
      const path = routes.get(name);
      if (path && location.protocol !== 'file:') {
        try {
          if (ARS.Preloader) ARS.Preloader.setProgress(45);
          const res = await fetch(path);
          if (res.ok) {
            html = await res.text();
            if (ARS.Cache) ARS.Cache.set(cacheKey, html);
          }
        } catch (_) {}
      }
      if (!html && embedded[name]) html = embedded[name];
    }

    const app = document.getElementById('app');
    if (!app) {
      if (ARS.Preloader) ARS.Preloader.hide();
      return;
    }

    if (!html) {
      app.innerHTML = `
        <section class="page-center">
          <div class="glass box error-box">
            <h2>Page not found</h2>
            <p>Could not load route <code>${name}</code>. Use a local server for external page files.</p>
            <a href="#location" class="nav-link" data-route="location">Go to Location</a>
          </div>
        </section>`;
      if (ARS.Preloader) ARS.Preloader.hide();
      setActiveNav(name);
      return;
    }

    if (ARS.Preloader) ARS.Preloader.setProgress(80);
    app.innerHTML = html;
    runScripts(app);
    if (ARS.Renderer) ARS.Renderer.markRender();

    const duration = Math.round(performance.now() - t0);
    if (ARS.Cache) ARS.Cache.set('ars:load:' + name, duration);

    if (ARS.Preloader) {
      ARS.Preloader.setProgress(100);
      ARS.Preloader.hide();
    }
    setActiveNav(name);
    window.scrollTo(0, 0);
  }

  ARS.Router = {
    register(name, url) {
      routes.set(name, url);
    },
    start() {
      if (started) return;
      started = true;
      window.addEventListener('hashchange', () => loadRoute(getHash()));
      loadRoute(getHash()).then(() => {
        // background preload other routes
        if (location.protocol === 'file:') return;
        routes.forEach((url, name) => {
          if (name === currentRoute) return;
          if (ARS.Preloader) ARS.Preloader.preload(url, 'ars:page:' + name);
        });
      });
    },
    load(name) {
      if (location.hash !== '#' + name) location.hash = name;
      else loadRoute(name);
    },
    current() {
      return currentRoute;
    },
    pageCount() {
      const set = new Set([...routes.keys(), ...Object.keys(embedded).filter((k) => embedded[k])]);
      return set.size;
    }
  };
})(window);
