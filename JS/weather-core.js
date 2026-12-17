/**
 * Shared weather helpers + OpenWeather integration
 * Used by Location and World page fragments.
 */
(function (global) {
  const API_KEY = 'fc876dbfbd909efaa5ce12573a542a22';

  const weatherIcons = {
    '01d': '☀️', '01n': '🌙', '02d': '⛅', '02n': '☁️',
    '03d': '☁️', '03n': '☁️', '04d': '☁️', '04n': '☁️',
    '09d': '🌧️', '09n': '🌧️', '10d': '🌦️', '10n': '🌧️',
    '11d': '⛈️', '11n': '⛈️', '13d': '❄️', '13n': '❄️',
    '50d': '🌫️', '50n': '🌫️'
  };

  /* 500 cities — defined in JS/cities.js (loaded before this file) */
  const WORLD_CITIES = global.WORLD_CITIES || [];

  const AQI_LABELS = {
    1: { text: 'Good', cls: 'aqi-1' },
    2: { text: 'Fair', cls: 'aqi-2' },
    3: { text: 'Moderate', cls: 'aqi-3' },
    4: { text: 'Poor', cls: 'aqi-4' },
    5: { text: 'Very Poor', cls: 'aqi-5' }
  };

  let unit = 'C';
  let mainData = null;
  let airData = null;
  let clockInterval = null;
  let worldWeatherData = {};
  let worldClockInterval = null;

  function cToF(c) { return Math.round(c * 9 / 5 + 32); }
  function mpsToKmh(ms) { return Math.round(ms * 3.6); }
  function getWeatherIcon(code) { return weatherIcons[code] || '🌡️'; }

  function formatLocalTime(unix, offsetSec) {
    const d = new Date((unix + offsetSec) * 1000);
    const h = String(d.getUTCHours()).padStart(2, '0');
    const m = String(d.getUTCMinutes()).padStart(2, '0');
    return h + ':' + m;
  }

  function getCityTime(tz) {
    try {
      return new Date().toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: tz
      });
    } catch {
      return '--:--';
    }
  }

  function showError(msg) {
    const el = document.getElementById('errorMsg');
    if (!el) return;
    el.style.display = msg ? 'block' : 'none';
    el.textContent = msg || '';
  }

  function setUnit(u) {
    unit = u;
    const btnC = document.getElementById('btn-c');
    const btnF = document.getElementById('btn-f');
    if (btnC) btnC.className = 'toggle-btn' + (u === 'C' ? ' active' : '');
    if (btnF) btnF.className = 'toggle-btn' + (u === 'F' ? ' active' : '');
    const disp = document.getElementById('tempUnitDisp');
    if (disp) disp.textContent = '°' + u;
    updateMainDisplay();
    renderWorldCards();
  }

  function updateMainDisplay() {
    if (!mainData) return;
    const d = mainData;
    const t = unit === 'C' ? Math.round(d.main.temp) : cToF(d.main.temp);
    const fl = unit === 'C' ? Math.round(d.main.feels_like) : cToF(d.main.feels_like);
    const tempVal = document.getElementById('tempVal');
    const feels = document.getElementById('feelsLike');
    if (tempVal) tempVal.textContent = t;
    if (feels) feels.textContent = 'Feels like ' + fl + '°' + unit;

    // Right sideinfo panel
    const sideTemp = document.getElementById('sideTemp');
    const sideUnit = document.getElementById('sideUnit');
    if (sideTemp) sideTemp.textContent = t;
    if (sideUnit) sideUnit.textContent = '°' + unit;
  }

  function updateSideInfo(d) {
    if (!d) return;
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    set('sideCity', d.name || '—');
    set('sideCountry', d.sys && d.sys.country ? d.sys.country : '—');
    set('sideIcon', d.weather && d.weather[0] ? getWeatherIcon(d.weather[0].icon) : '⏳');
    set('sideDesc', d.weather && d.weather[0] ? d.weather[0].description : '');
    updateMainDisplay();
  }

  function startClock(offsetSec) {
    if (clockInterval) clearInterval(clockInterval);
    function tick() {
      const now = new Date();
      const local = new Date(now.getTime() + offsetSec * 1000 + now.getTimezoneOffset() * 60000);
      const h = String(local.getHours()).padStart(2, '0');
      const m = String(local.getMinutes()).padStart(2, '0');
      const s = String(local.getSeconds()).padStart(2, '0');
      const timeStr = h + ':' + m + ':' + s;
      const dateStr = local.toDateString();
      const clockEl = document.getElementById('clockTime');
      const dateEl = document.getElementById('clockDate');
      if (clockEl) clockEl.textContent = timeStr;
      if (dateEl) dateEl.textContent = dateStr;
      const sideTime = document.getElementById('sideTime');
      const sideDate = document.getElementById('sideDate');
      if (sideTime) sideTime.textContent = timeStr;
      if (sideDate) sideDate.textContent = dateStr;
    }
    tick();
    clockInterval = setInterval(tick, 1000);
  }

  async function fetchAirQuality(lat, lon) {
    try {
      const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`;
      const res = await fetch(url);
      if (!res.ok) return null;
      const data = await res.json();
      return data;
    } catch {
      return null;
    }
  }

  function renderAirQuality(data) {
    const wrap = document.getElementById('airQuality');
    if (!wrap) return;
    if (!data || !data.list || !data.list[0]) {
      wrap.innerHTML = '<p style="color:var(--muted);font-size:13px;">Air quality unavailable</p>';
      return;
    }
    const item = data.list[0];
    const aqi = item.main.aqi;
    const components = item.components || {};
    const label = AQI_LABELS[aqi] || { text: 'Unknown', cls: 'aqi-3' };

    wrap.innerHTML = `
      <div class="air-card">
        <div class="stat-label">AQI Index</div>
        <div class="stat-value">${aqi}</div>
        <span class="aqi-badge ${label.cls}">${label.text}</span>
      </div>
      <div class="air-card">
        <div class="stat-label">PM2.5</div>
        <div class="stat-value">${(components.pm2_5 || 0).toFixed(1)}<span class="stat-unit"> µg/m³</span></div>
      </div>
      <div class="air-card">
        <div class="stat-label">PM10</div>
        <div class="stat-value">${(components.pm10 || 0).toFixed(1)}<span class="stat-unit"> µg/m³</span></div>
      </div>
      <div class="air-card">
        <div class="stat-label">CO</div>
        <div class="stat-value">${(components.co || 0).toFixed(0)}<span class="stat-unit"> µg/m³</span></div>
      </div>
      <div class="air-card">
        <div class="stat-label">NO₂</div>
        <div class="stat-value">${(components.no2 || 0).toFixed(1)}<span class="stat-unit"> µg/m³</span></div>
      </div>
      <div class="air-card">
        <div class="stat-label">O₃</div>
        <div class="stat-value">${(components.o3 || 0).toFixed(1)}<span class="stat-unit"> µg/m³</span></div>
      </div>
    `;
  }

  async function fetchWeather(lat, lon, cityOverride) {
    showError('');
    try {
      const url = lat !== null && lon !== null
        ? `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
        : `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityOverride)}&appid=${API_KEY}&units=metric`;

      const res = await fetch(url);
      if (!res.ok) throw new Error('City not found');
      const d = await res.json();
      mainData = d;

      const set = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };

      set('cityName', d.name);
      set('countryName', `${d.sys.country} • ${d.coord.lat.toFixed(2)}°, ${d.coord.lon.toFixed(2)}°`);
      set('weatherIcon', getWeatherIcon(d.weather[0].icon));
      set('weatherDesc', d.weather[0].description);
      set('humidity', d.main.humidity);
      set('wind', mpsToKmh(d.wind.speed));
      set('visibility', (d.visibility / 1000).toFixed(1));
      set('pressure', d.main.pressure);
      set('sunrise', formatLocalTime(d.sys.sunrise, d.timezone));
      set('sunset', formatLocalTime(d.sys.sunset, d.timezone));
      if (d.clouds) set('clouds', d.clouds.all);
      if (d.main.temp_min != null) {
        const mn = unit === 'C' ? Math.round(d.main.temp_min) : cToF(d.main.temp_min);
        const mx = unit === 'C' ? Math.round(d.main.temp_max) : cToF(d.main.temp_max);
        set('tempMin', mn);
        set('tempMax', mx);
      }

      updateMainDisplay();
      updateSideInfo(d);
      startClock(d.timezone);

      airData = await fetchAirQuality(d.coord.lat, d.coord.lon);
      renderAirQuality(airData);
    } catch (e) {
      showError('Could not fetch weather: ' + e.message + '. Check city name or try again.');
    }
  }

  async function getLocation() {
    if (!navigator.geolocation) {
      showError('Geolocation not supported by your browser.');
      return;
    }
    const nameEl = document.getElementById('cityName');
    if (nameEl) nameEl.textContent = 'Getting location…';
    navigator.geolocation.getCurrentPosition(
      (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude, null),
      () => {
        showError('Location access denied. Searching default city…');
        fetchWeather(null, null, 'Kolkata');
      },
      { enableHighAccuracy: true, timeout: 12000 }
    );
  }

  function searchCity() {
    const input = document.getElementById('searchInput');
    if (!input) return;
    const q = input.value.trim();
    if (!q) return;
    fetchWeather(null, null, q);
  }

  /* ---------- World tab: ONE centered scroll box, 6 x 6 cities visible ----------
     Only the rows currently in view (+1 above/below) are in the DOM. Scrolling
     the box swaps in the next cities; the page itself does not scroll. */

  const GAP = 8;
  const VIEW_ROWS = 6;
  const CACHE_TTL = 15 * 60 * 1000;
  const MAX_PER_MIN = 50;          // OpenWeather free tier = 60 calls / min
  const MAX_PARALLEL = 5;

  let worldFilter = '';
  let worldList = [];              // indexes into WORLD_CITIES after filtering
  let cols = 6;
  let rowH = 96;
  let lastStart = -1, lastEnd = -1;
  let worldQueue = [];
  let worldActive = 0;
  let worldPausedUntil = 0;
  let worldStamps = [];
  let worldRaf = 0;
  const worldData = {};            // index -> weather json
  const worldErr = {};             // index -> error text
  const worldTries = {};
  const clockFmt = {};

  function cacheGet(i) {
    try {
      const raw = localStorage.getItem('ars:wx:' + i);
      if (!raw) return null;
      const o = JSON.parse(raw);
      return Date.now() - o.t < CACHE_TTL ? o.data : null;
    } catch { return null; }
  }
  function cacheSet(i, data) {
    try { localStorage.setItem('ars:wx:' + i, JSON.stringify({ t: Date.now(), data })); } catch {}
  }

  function cityTime(tz) {
    try {
      if (!clockFmt[tz]) {
        clockFmt[tz] = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz });
      }
      return clockFmt[tz].format(new Date());
    } catch { return '--:--'; }
  }

  function cardHTML(i) {
    const c = WORLD_CITIES[i];
    const d = worldData[i];
    let icon = '', temp = '--°', desc = worldErr[i] ? worldErr[i] : 'Loading…', cls = worldErr[i] ? ' wc-error' : '';
    let tc = '';
    if (d) {
      const t = Math.round(d.main.temp);
      temp = (unit === 'C' ? t : cToF(t)) + '°' + unit;
      icon = getWeatherIcon(d.weather[0].icon);
      desc = d.weather[0].description;
      cls = '';
      tc = ' data-temp-c="' + t + '"';
    }
    return `<div class="world-card${cls}" data-i="${i}" data-tz="${c.tz}"${tc}>
      <div class="wc-top"><span class="wc-city">${c.flag} ${c.city}</span><span class="wc-icon">${icon}</span></div>
      <div class="wc-temp">${temp}</div>
      <div class="wc-desc">${desc}</div>
      <div class="wc-time">${cityTime(c.tz)}</div>
    </div>`;
  }

  function updateCard(i) {
    const card = document.querySelector('.world-card[data-i="' + i + '"]');
    if (!card) return;
    card.outerHTML = cardHTML(i);
  }

  // °C/°F toggle: refresh temperatures of cards currently in the DOM
  function renderWorldCards() {
    document.querySelectorAll('.world-card[data-temp-c]').forEach((card) => {
      const c = Number(card.dataset.tempC);
      card.querySelector('.wc-temp').textContent = (unit === 'C' ? c : cToF(c)) + '°' + unit;
    });
  }

  /* ---- weather fetching (only for cities that are on screen) ---- */

  function isRendered(i) {
    return !!document.querySelector('.world-card[data-i="' + i + '"]');
  }

  function pumpQueue() {
    if (!document.getElementById('worldGrid')) { worldQueue = []; return; }
    while (worldQueue.length && worldActive < MAX_PARALLEL) {
      const now = Date.now();
      worldStamps = worldStamps.filter((t) => now - t < 60000);
      if (now < worldPausedUntil) { setTimeout(pumpQueue, worldPausedUntil - now + 50); return; }
      if (worldStamps.length >= MAX_PER_MIN) {
        setTimeout(pumpQueue, 60000 - (now - worldStamps[0]) + 50);
        return;
      }
      const i = worldQueue.shift();
      if (worldData[i] || !isRendered(i)) continue;   // scrolled away or already loaded
      worldStamps.push(now);
      worldActive++;
      loadCity(i).finally(() => { worldActive--; pumpQueue(); });
    }
  }

  async function loadCity(i) {
    const c = WORLD_CITIES[i];
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(c.city + ',' + c.country)}&appid=${API_KEY}&units=metric`;
      const res = await fetch(url);
      if (res.status === 429) {
        worldQueue.unshift(i);
        worldPausedUntil = Date.now() + 15000;
        return;
      }
      const data = await res.json();
      if (res.ok && data && Number(data.cod) === 200 && data.main) {
        worldData[i] = data;
        delete worldErr[i];
        cacheSet(i, data);
      } else {
        worldErr[i] = res.status === 401 ? 'API key error' : res.status === 404 ? 'Not found' : 'Error ' + res.status;
      }
    } catch {
      worldErr[i] = 'Network error';
    }
    updateCard(i);
  }

  /* ---- windowed rendering ---- */

  function scrollEl() { return document.getElementById('worldScroll'); }

  function layout() {
    const sc = scrollEl();
    if (!sc) return;
    const w = sc.clientWidth;
    cols = w >= 760 ? 6 : w >= 520 ? 4 : w >= 340 ? 3 : 2;
    // fit 6 rows into the available height, never too cramped
    const avail = window.innerHeight - 320;
    rowH = Math.max(84, Math.min(104, Math.floor((avail - (VIEW_ROWS - 1) * GAP) / VIEW_ROWS)));
    const panelH = VIEW_ROWS * rowH + (VIEW_ROWS - 1) * GAP;
    sc.style.height = panelH + 'px';
    const grid = document.getElementById('worldGrid');
    grid.style.gridTemplateColumns = 'repeat(' + cols + ', 1fr)';
    grid.style.gridAutoRows = rowH + 'px';
    grid.style.gap = GAP + 'px';
    const rows = Math.ceil(worldList.length / cols);
    document.getElementById('worldSpacer').style.height = Math.max(0, rows * (rowH + GAP) - GAP) + 'px';
    lastStart = lastEnd = -1;
    renderWindow();
  }

  function renderWindow() {
    const sc = scrollEl();
    const grid = document.getElementById('worldGrid');
    if (!sc || !grid) return;
    const stride = rowH + GAP;
    const totalRows = Math.ceil(worldList.length / cols);
    const firstVisible = Math.floor(sc.scrollTop / stride);
    const start = Math.max(0, firstVisible - 1);
    const end = Math.min(totalRows, firstVisible + VIEW_ROWS + 1);   // exclusive

    // status text: which cities are on screen right now
    const meta = document.getElementById('worldMeta');
    if (meta) {
      if (!worldList.length) meta.textContent = 'No cities match';
      else {
        const from = firstVisible * cols + 1;
        const to = Math.min(worldList.length, (firstVisible + VIEW_ROWS) * cols);
        meta.textContent = 'Cities ' + from + '–' + to + ' of ' + worldList.length;
      }
    }

    if (start === lastStart && end === lastEnd) return;
    lastStart = start; lastEnd = end;

    grid.style.top = (start * stride) + 'px';
    const ids = worldList.slice(start * cols, end * cols);
    grid.innerHTML = worldList.length
      ? ids.map(cardHTML).join('')
      : '<div class="world-empty">No cities match your search.</div>';

    // queue weather for the cities now on screen (visible rows first)
    const fresh = [];
    ids.forEach((i) => {
      if (worldData[i]) return;
      const cached = cacheGet(i);
      if (cached) { worldData[i] = cached; updateCard(i); return; }
      if (worldErr[i] && (worldTries[i] = (worldTries[i] || 0) + 1) > 3) return;
      delete worldErr[i];
      fresh.push(i);
    });
    worldQueue = fresh.concat(worldQueue.filter((i) => !fresh.includes(i)));
    pumpQueue();
  }

  function onWorldScroll() {
    if (worldRaf) return;
    worldRaf = requestAnimationFrame(() => { worldRaf = 0; renderWindow(); });
  }

  function applyFilter() {
    const q = worldFilter.trim().toLowerCase();
    worldList = [];
    WORLD_CITIES.forEach((c, i) => {
      if (!q || c.city.toLowerCase().includes(q) || c.country.toLowerCase().includes(q) ||
          (COUNTRY_NAMES[c.country] || '').toLowerCase().includes(q)) worldList.push(i);
    });
    worldQueue = [];
    const sc = scrollEl();
    if (sc) sc.scrollTop = 0;
    layout();
  }

  const COUNTRY_NAMES = {
    US: 'United States', CA: 'Canada', MX: 'Mexico', GB: 'United Kingdom', IN: 'India', CN: 'China',
    JP: 'Japan', KR: 'South Korea', DE: 'Germany', FR: 'France', ES: 'Spain', IT: 'Italy', BR: 'Brazil',
    AR: 'Argentina', AU: 'Australia', NZ: 'New Zealand', RU: 'Russia', TR: 'Turkey', AE: 'UAE',
    SA: 'Saudi Arabia', ZA: 'South Africa', EG: 'Egypt', NG: 'Nigeria', KE: 'Kenya', PK: 'Pakistan',
    BD: 'Bangladesh', ID: 'Indonesia', TH: 'Thailand', VN: 'Vietnam', MY: 'Malaysia', PH: 'Philippines',
    SG: 'Singapore', NL: 'Netherlands', CH: 'Switzerland', SE: 'Sweden', NO: 'Norway', PL: 'Poland',
    UA: 'Ukraine', IR: 'Iran', IQ: 'Iraq', IL: 'Israel', LK: 'Sri Lanka', NP: 'Nepal', HK: 'Hong Kong',
    TW: 'Taiwan', CL: 'Chile', CO: 'Colombia', PE: 'Peru', MA: 'Morocco', DZ: 'Algeria', ET: 'Ethiopia'
  };

  function startWorldClocks() {
    if (worldClockInterval) clearInterval(worldClockInterval);
    worldClockInterval = setInterval(() => {
      if (!document.getElementById('worldGrid')) {
        clearInterval(worldClockInterval);
        worldClockInterval = null;
        return;
      }
      document.querySelectorAll('.world-card[data-tz]').forEach((card) => {
        const el = card.querySelector('.wc-time');
        if (el) el.textContent = cityTime(card.getAttribute('data-tz'));
      });
    }, 1000);
  }

  function initLocationPage() {
    const pending = sessionStorage.getItem('ars:pendingCity');
    if (pending) {
      sessionStorage.removeItem('ars:pendingCity');
      fetchWeather(null, null, pending);
    } else {
      getLocation();
    }

    const searchBtn = document.getElementById('searchBtn');
    const locBtn = document.getElementById('locBtn');
    const input = document.getElementById('searchInput');
    const btnC = document.getElementById('btn-c');
    const btnF = document.getElementById('btn-f');

    if (searchBtn) searchBtn.addEventListener('click', searchCity);
    if (locBtn) locBtn.addEventListener('click', getLocation);
    if (input) {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') searchCity();
      });
    }
    if (btnC) btnC.addEventListener('click', () => setUnit('C'));
    if (btnF) btnF.addEventListener('click', () => setUnit('F'));
  }

  function initWorldPage() {
    const btnC = document.getElementById('btn-c');
    const btnF = document.getElementById('btn-f');
    const filterInput = document.getElementById('worldFilter');
    const grid = document.getElementById('worldGrid');
    const sc = scrollEl();
    if (btnC) btnC.addEventListener('click', () => setUnit('C'));
    if (btnF) btnF.addEventListener('click', () => setUnit('F'));
    if (!grid || !sc) return;

    worldFilter = '';
    worldQueue = [];

    let t = null;
    if (filterInput) {
      filterInput.addEventListener('input', () => {
        clearTimeout(t);
        t = setTimeout(() => { worldFilter = filterInput.value; applyFilter(); }, 150);
      });
    }

    sc.addEventListener('scroll', onWorldScroll, { passive: true });
    window.addEventListener('resize', () => { if (document.getElementById('worldScroll')) layout(); });

    // open a city on the Location tab
    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.world-card[data-i]');
      if (!card) return;
      const c = WORLD_CITIES[Number(card.dataset.i)];
      if (global.ARS && ARS.Router) {
        sessionStorage.setItem('ars:pendingCity', c.city + ',' + c.country);
        ARS.Router.load('location');
      }
    });

    const countEl = document.getElementById('worldCount');
    if (countEl) countEl.textContent = WORLD_CITIES.length + ' cities';

    applyFilter();
    startWorldClocks();
  }

  // Expose for page scripts
  global.WeatherApp = {
    initLocationPage,
    initWorldPage,
    setUnit,
    getLocation,
    searchCity,
    WORLD_CITIES
  };
})(window);
