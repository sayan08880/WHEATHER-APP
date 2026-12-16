/**
 * ARS App boot — weather shell
 */
(function () {
  const FALLBACK_PAGES = [
    { name: 'location', title: 'Location', path: 'page/location.html' },
    { name: 'world', title: 'World', path: 'page/world.html' }
  ];

  const NAV_ICONS = {
    location: '📍',
    world: '🌍'
  };

  function buildNav(pages) {
    const nav = document.getElementById('nav-links');
    if (!nav) return;
    nav.innerHTML = '';
    pages.forEach((p) => {
      const a = document.createElement('a');
      a.href = '#' + p.name;
      a.className = 'nav-link';
      a.setAttribute('data-route', p.name);
      const icon = NAV_ICONS[p.name] || '•';
      a.innerHTML = '<span class="nav-icon">' + icon + '</span><span class="nav-label">' + (p.title || p.name) + '</span>';
      nav.appendChild(a);
    });
  }

  async function boot() {
    if (ARS.Renderer) ARS.Renderer.start();
    if (ARS.Hover) ARS.Hover.start();
    if (ARS.Cache) ARS.Cache.set('ars:boot', Date.now());

    let pages = FALLBACK_PAGES;
    if (location.protocol !== 'file:') {
      try {
        const res = await fetch('pages.json');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length) pages = data;
        }
      } catch (_) {}
    }

    pages.forEach((p) => {
      if (p.name && p.path) ARS.Router.register(p.name, p.path);
    });
    buildNav(pages);
    ARS.Router.start();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
