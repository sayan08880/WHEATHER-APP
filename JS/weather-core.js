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

  /* 160+ major cities worldwide */
  const WORLD_CITIES = [
    { city: 'New York', country: 'US', tz: 'America/New_York', flag: '🇺🇸' },
    { city: 'Los Angeles', country: 'US', tz: 'America/Los_Angeles', flag: '🇺🇸' },
    { city: 'Chicago', country: 'US', tz: 'America/Chicago', flag: '🇺🇸' },
    { city: 'Houston', country: 'US', tz: 'America/Chicago', flag: '🇺🇸' },
    { city: 'Phoenix', country: 'US', tz: 'America/Phoenix', flag: '🇺🇸' },
    { city: 'Philadelphia', country: 'US', tz: 'America/New_York', flag: '🇺🇸' },
    { city: 'San Antonio', country: 'US', tz: 'America/Chicago', flag: '🇺🇸' },
    { city: 'San Diego', country: 'US', tz: 'America/Los_Angeles', flag: '🇺🇸' },
    { city: 'Dallas', country: 'US', tz: 'America/Chicago', flag: '🇺🇸' },
    { city: 'San Francisco', country: 'US', tz: 'America/Los_Angeles', flag: '🇺🇸' },
    { city: 'Seattle', country: 'US', tz: 'America/Los_Angeles', flag: '🇺🇸' },
    { city: 'Denver', country: 'US', tz: 'America/Denver', flag: '🇺🇸' },
    { city: 'Boston', country: 'US', tz: 'America/New_York', flag: '🇺🇸' },
    { city: 'Miami', country: 'US', tz: 'America/New_York', flag: '🇺🇸' },
    { city: 'Atlanta', country: 'US', tz: 'America/New_York', flag: '🇺🇸' },
    { city: 'Washington', country: 'US', tz: 'America/New_York', flag: '🇺🇸' },
    { city: 'Las Vegas', country: 'US', tz: 'America/Los_Angeles', flag: '🇺🇸' },
    { city: 'Detroit', country: 'US', tz: 'America/Detroit', flag: '🇺🇸' },
    { city: 'Portland', country: 'US', tz: 'America/Los_Angeles', flag: '🇺🇸' },
    { city: 'Anchorage', country: 'US', tz: 'America/Anchorage', flag: '🇺🇸' },
    { city: 'Honolulu', country: 'US', tz: 'Pacific/Honolulu', flag: '🇺🇸' },
    { city: 'Toronto', country: 'CA', tz: 'America/Toronto', flag: '🇨🇦' },
    { city: 'Vancouver', country: 'CA', tz: 'America/Vancouver', flag: '🇨🇦' },
    { city: 'Montreal', country: 'CA', tz: 'America/Toronto', flag: '🇨🇦' },
    { city: 'Calgary', country: 'CA', tz: 'America/Edmonton', flag: '🇨🇦' },
    { city: 'Ottawa', country: 'CA', tz: 'America/Toronto', flag: '🇨🇦' },
    { city: 'Mexico City', country: 'MX', tz: 'America/Mexico_City', flag: '🇲🇽' },
    { city: 'Guadalajara', country: 'MX', tz: 'America/Mexico_City', flag: '🇲🇽' },
    { city: 'Monterrey', country: 'MX', tz: 'America/Monterrey', flag: '🇲🇽' },
    { city: 'Cancun', country: 'MX', tz: 'America/Cancun', flag: '🇲🇽' },
    { city: 'Sao Paulo', country: 'BR', tz: 'America/Sao_Paulo', flag: '🇧🇷' },
    { city: 'Rio de Janeiro', country: 'BR', tz: 'America/Sao_Paulo', flag: '🇧🇷' },
    { city: 'Brasilia', country: 'BR', tz: 'America/Sao_Paulo', flag: '🇧🇷' },
    { city: 'Salvador', country: 'BR', tz: 'America/Bahia', flag: '🇧🇷' },
    { city: 'Buenos Aires', country: 'AR', tz: 'America/Argentina/Buenos_Aires', flag: '🇦🇷' },
    { city: 'Cordoba', country: 'AR', tz: 'America/Argentina/Cordoba', flag: '🇦🇷' },
    { city: 'Santiago', country: 'CL', tz: 'America/Santiago', flag: '🇨🇱' },
    { city: 'Lima', country: 'PE', tz: 'America/Lima', flag: '🇵🇪' },
    { city: 'Bogota', country: 'CO', tz: 'America/Bogota', flag: '🇨🇴' },
    { city: 'Medellin', country: 'CO', tz: 'America/Bogota', flag: '🇨🇴' },
    { city: 'Caracas', country: 'VE', tz: 'America/Caracas', flag: '🇻🇪' },
    { city: 'Quito', country: 'EC', tz: 'America/Guayaquil', flag: '🇪🇨' },
    { city: 'Montevideo', country: 'UY', tz: 'America/Montevideo', flag: '🇺🇾' },
    { city: 'Asuncion', country: 'PY', tz: 'America/Asuncion', flag: '🇵🇾' },
    { city: 'La Paz', country: 'BO', tz: 'America/La_Paz', flag: '🇧🇴' },
    { city: 'Havana', country: 'CU', tz: 'America/Havana', flag: '🇨🇺' },
    { city: 'San Jose', country: 'CR', tz: 'America/Costa_Rica', flag: '🇨🇷' },
    { city: 'Panama City', country: 'PA', tz: 'America/Panama', flag: '🇵🇦' },
    { city: 'London', country: 'GB', tz: 'Europe/London', flag: '🇬🇧' },
    { city: 'Manchester', country: 'GB', tz: 'Europe/London', flag: '🇬🇧' },
    { city: 'Birmingham', country: 'GB', tz: 'Europe/London', flag: '🇬🇧' },
    { city: 'Edinburgh', country: 'GB', tz: 'Europe/London', flag: '🇬🇧' },
    { city: 'Paris', country: 'FR', tz: 'Europe/Paris', flag: '🇫🇷' },
    { city: 'Marseille', country: 'FR', tz: 'Europe/Paris', flag: '🇫🇷' },
    { city: 'Lyon', country: 'FR', tz: 'Europe/Paris', flag: '🇫🇷' },
    { city: 'Berlin', country: 'DE', tz: 'Europe/Berlin', flag: '🇩🇪' },
    { city: 'Munich', country: 'DE', tz: 'Europe/Berlin', flag: '🇩🇪' },
    { city: 'Hamburg', country: 'DE', tz: 'Europe/Berlin', flag: '🇩🇪' },
    { city: 'Frankfurt', country: 'DE', tz: 'Europe/Berlin', flag: '🇩🇪' },
    { city: 'Madrid', country: 'ES', tz: 'Europe/Madrid', flag: '🇪🇸' },
    { city: 'Barcelona', country: 'ES', tz: 'Europe/Madrid', flag: '🇪🇸' },
    { city: 'Valencia', country: 'ES', tz: 'Europe/Madrid', flag: '🇪🇸' },
    { city: 'Seville', country: 'ES', tz: 'Europe/Madrid', flag: '🇪🇸' },
    { city: 'Rome', country: 'IT', tz: 'Europe/Rome', flag: '🇮🇹' },
    { city: 'Milan', country: 'IT', tz: 'Europe/Rome', flag: '🇮🇹' },
    { city: 'Naples', country: 'IT', tz: 'Europe/Rome', flag: '🇮🇹' },
    { city: 'Venice', country: 'IT', tz: 'Europe/Rome', flag: '🇮🇹' },
    { city: 'Amsterdam', country: 'NL', tz: 'Europe/Amsterdam', flag: '🇳🇱' },
    { city: 'Rotterdam', country: 'NL', tz: 'Europe/Amsterdam', flag: '🇳🇱' },
    { city: 'Brussels', country: 'BE', tz: 'Europe/Brussels', flag: '🇧🇪' },
    { city: 'Zurich', country: 'CH', tz: 'Europe/Zurich', flag: '🇨🇭' },
    { city: 'Geneva', country: 'CH', tz: 'Europe/Zurich', flag: '🇨🇭' },
    { city: 'Vienna', country: 'AT', tz: 'Europe/Vienna', flag: '🇦🇹' },
    { city: 'Lisbon', country: 'PT', tz: 'Europe/Lisbon', flag: '🇵🇹' },
    { city: 'Porto', country: 'PT', tz: 'Europe/Lisbon', flag: '🇵🇹' },
    { city: 'Dublin', country: 'IE', tz: 'Europe/Dublin', flag: '🇮🇪' },
    { city: 'Stockholm', country: 'SE', tz: 'Europe/Stockholm', flag: '🇸🇪' },
    { city: 'Oslo', country: 'NO', tz: 'Europe/Oslo', flag: '🇳🇴' },
    { city: 'Copenhagen', country: 'DK', tz: 'Europe/Copenhagen', flag: '🇩🇰' },
    { city: 'Helsinki', country: 'FI', tz: 'Europe/Helsinki', flag: '🇫🇮' },
    { city: 'Warsaw', country: 'PL', tz: 'Europe/Warsaw', flag: '🇵🇱' },
    { city: 'Krakow', country: 'PL', tz: 'Europe/Warsaw', flag: '🇵🇱' },
    { city: 'Prague', country: 'CZ', tz: 'Europe/Prague', flag: '🇨🇿' },
    { city: 'Budapest', country: 'HU', tz: 'Europe/Budapest', flag: '🇭🇺' },
    { city: 'Bucharest', country: 'RO', tz: 'Europe/Bucharest', flag: '🇷🇴' },
    { city: 'Athens', country: 'GR', tz: 'Europe/Athens', flag: '🇬🇷' },
    { city: 'Istanbul', country: 'TR', tz: 'Europe/Istanbul', flag: '🇹🇷' },
    { city: 'Ankara', country: 'TR', tz: 'Europe/Istanbul', flag: '🇹🇷' },
    { city: 'Moscow', country: 'RU', tz: 'Europe/Moscow', flag: '🇷🇺' },
    { city: 'Saint Petersburg', country: 'RU', tz: 'Europe/Moscow', flag: '🇷🇺' },
    { city: 'Kyiv', country: 'UA', tz: 'Europe/Kyiv', flag: '🇺🇦' },
    { city: 'Minsk', country: 'BY', tz: 'Europe/Minsk', flag: '🇧🇾' },
    { city: 'Reykjavik', country: 'IS', tz: 'Atlantic/Reykjavik', flag: '🇮🇸' },
    { city: 'Dubai', country: 'AE', tz: 'Asia/Dubai', flag: '🇦🇪' },
    { city: 'Abu Dhabi', country: 'AE', tz: 'Asia/Dubai', flag: '🇦🇪' },
    { city: 'Riyadh', country: 'SA', tz: 'Asia/Riyadh', flag: '🇸🇦' },
    { city: 'Jeddah', country: 'SA', tz: 'Asia/Riyadh', flag: '🇸🇦' },
    { city: 'Doha', country: 'QA', tz: 'Asia/Qatar', flag: '🇶🇦' },
    { city: 'Kuwait City', country: 'KW', tz: 'Asia/Kuwait', flag: '🇰🇼' },
    { city: 'Manama', country: 'BH', tz: 'Asia/Bahrain', flag: '🇧🇭' },
    { city: 'Muscat', country: 'OM', tz: 'Asia/Muscat', flag: '🇴🇲' },
    { city: 'Tehran', country: 'IR', tz: 'Asia/Tehran', flag: '🇮🇷' },
    { city: 'Baghdad', country: 'IQ', tz: 'Asia/Baghdad', flag: '🇮🇶' },
    { city: 'Tel Aviv', country: 'IL', tz: 'Asia/Jerusalem', flag: '🇮🇱' },
    { city: 'Jerusalem', country: 'IL', tz: 'Asia/Jerusalem', flag: '🇮🇱' },
    { city: 'Amman', country: 'JO', tz: 'Asia/Amman', flag: '🇯🇴' },
    { city: 'Beirut', country: 'LB', tz: 'Asia/Beirut', flag: '🇱🇧' },
    { city: 'Cairo', country: 'EG', tz: 'Africa/Cairo', flag: '🇪🇬' },
    { city: 'Alexandria', country: 'EG', tz: 'Africa/Cairo', flag: '🇪🇬' },
    { city: 'Casablanca', country: 'MA', tz: 'Africa/Casablanca', flag: '🇲🇦' },
    { city: 'Marrakesh', country: 'MA', tz: 'Africa/Casablanca', flag: '🇲🇦' },
    { city: 'Algiers', country: 'DZ', tz: 'Africa/Algiers', flag: '🇩🇿' },
    { city: 'Tunis', country: 'TN', tz: 'Africa/Tunis', flag: '🇹🇳' },
    { city: 'Lagos', country: 'NG', tz: 'Africa/Lagos', flag: '🇳🇬' },
    { city: 'Abuja', country: 'NG', tz: 'Africa/Lagos', flag: '🇳🇬' },
    { city: 'Nairobi', country: 'KE', tz: 'Africa/Nairobi', flag: '🇰🇪' },
    { city: 'Addis Ababa', country: 'ET', tz: 'Africa/Addis_Ababa', flag: '🇪🇹' },
    { city: 'Accra', country: 'GH', tz: 'Africa/Accra', flag: '🇬🇭' },
    { city: 'Dakar', country: 'SN', tz: 'Africa/Dakar', flag: '🇸🇳' },
    { city: 'Johannesburg', country: 'ZA', tz: 'Africa/Johannesburg', flag: '🇿🇦' },
    { city: 'Cape Town', country: 'ZA', tz: 'Africa/Johannesburg', flag: '🇿🇦' },
    { city: 'Durban', country: 'ZA', tz: 'Africa/Johannesburg', flag: '🇿🇦' },
    { city: 'Dar es Salaam', country: 'TZ', tz: 'Africa/Dar_es_Salaam', flag: '🇹🇿' },
    { city: 'Kampala', country: 'UG', tz: 'Africa/Kampala', flag: '🇺🇬' },
    { city: 'Kigali', country: 'RW', tz: 'Africa/Kigali', flag: '🇷🇼' },
    { city: 'Mumbai', country: 'IN', tz: 'Asia/Kolkata', flag: '🇮🇳' },
    { city: 'Delhi', country: 'IN', tz: 'Asia/Kolkata', flag: '🇮🇳' },
    { city: 'Bangalore', country: 'IN', tz: 'Asia/Kolkata', flag: '🇮🇳' },
    { city: 'Hyderabad', country: 'IN', tz: 'Asia/Kolkata', flag: '🇮🇳' },
    { city: 'Chennai', country: 'IN', tz: 'Asia/Kolkata', flag: '🇮🇳' },
    { city: 'Kolkata', country: 'IN', tz: 'Asia/Kolkata', flag: '🇮🇳' },
    { city: 'Pune', country: 'IN', tz: 'Asia/Kolkata', flag: '🇮🇳' },
    { city: 'Ahmedabad', country: 'IN', tz: 'Asia/Kolkata', flag: '🇮🇳' },
    { city: 'Jaipur', country: 'IN', tz: 'Asia/Kolkata', flag: '🇮🇳' },
    { city: 'Lucknow', country: 'IN', tz: 'Asia/Kolkata', flag: '🇮🇳' },
    { city: 'Karachi', country: 'PK', tz: 'Asia/Karachi', flag: '🇵🇰' },
    { city: 'Lahore', country: 'PK', tz: 'Asia/Karachi', flag: '🇵🇰' },
    { city: 'Islamabad', country: 'PK', tz: 'Asia/Karachi', flag: '🇵🇰' },
    { city: 'Dhaka', country: 'BD', tz: 'Asia/Dhaka', flag: '🇧🇩' },
    { city: 'Colombo', country: 'LK', tz: 'Asia/Colombo', flag: '🇱🇰' },
    { city: 'Kathmandu', country: 'NP', tz: 'Asia/Kathmandu', flag: '🇳🇵' },
    { city: 'Bangkok', country: 'TH', tz: 'Asia/Bangkok', flag: '🇹🇭' },
    { city: 'Singapore', country: 'SG', tz: 'Asia/Singapore', flag: '🇸🇬' },
    { city: 'Kuala Lumpur', country: 'MY', tz: 'Asia/Kuala_Lumpur', flag: '🇲🇾' },
    { city: 'Jakarta', country: 'ID', tz: 'Asia/Jakarta', flag: '🇮🇩' },
    { city: 'Denpasar', country: 'ID', tz: 'Asia/Makassar', flag: '🇮🇩' },
    { city: 'Manila', country: 'PH', tz: 'Asia/Manila', flag: '🇵🇭' },
    { city: 'Ho Chi Minh City', country: 'VN', tz: 'Asia/Ho_Chi_Minh', flag: '🇻🇳' },
    { city: 'Hanoi', country: 'VN', tz: 'Asia/Bangkok', flag: '🇻🇳' },
    { city: 'Yangon', country: 'MM', tz: 'Asia/Yangon', flag: '🇲🇲' },
    { city: 'Phnom Penh', country: 'KH', tz: 'Asia/Phnom_Penh', flag: '🇰🇭' },
    { city: 'Tokyo', country: 'JP', tz: 'Asia/Tokyo', flag: '🇯🇵' },
    { city: 'Osaka', country: 'JP', tz: 'Asia/Tokyo', flag: '🇯🇵' },
    { city: 'Kyoto', country: 'JP', tz: 'Asia/Tokyo', flag: '🇯🇵' },
    { city: 'Sapporo', country: 'JP', tz: 'Asia/Tokyo', flag: '🇯🇵' },
    { city: 'Seoul', country: 'KR', tz: 'Asia/Seoul', flag: '🇰🇷' },
    { city: 'Busan', country: 'KR', tz: 'Asia/Seoul', flag: '🇰🇷' },
    { city: 'Beijing', country: 'CN', tz: 'Asia/Shanghai', flag: '🇨🇳' },
    { city: 'Shanghai', country: 'CN', tz: 'Asia/Shanghai', flag: '🇨🇳' },
    { city: 'Guangzhou', country: 'CN', tz: 'Asia/Shanghai', flag: '🇨🇳' },
    { city: 'Shenzhen', country: 'CN', tz: 'Asia/Shanghai', flag: '🇨🇳' },
    { city: 'Hong Kong', country: 'HK', tz: 'Asia/Hong_Kong', flag: '🇭🇰' },
    { city: 'Taipei', country: 'TW', tz: 'Asia/Taipei', flag: '🇹🇼' },
    { city: 'Sydney', country: 'AU', tz: 'Australia/Sydney', flag: '🇦🇺' },
    { city: 'Melbourne', country: 'AU', tz: 'Australia/Melbourne', flag: '🇦🇺' },
    { city: 'Brisbane', country: 'AU', tz: 'Australia/Brisbane', flag: '🇦🇺' },
    { city: 'Perth', country: 'AU', tz: 'Australia/Perth', flag: '🇦🇺' },
    { city: 'Adelaide', country: 'AU', tz: 'Australia/Adelaide', flag: '🇦🇺' },
    { city: 'Auckland', country: 'NZ', tz: 'Pacific/Auckland', flag: '🇳🇿' },
    { city: 'Wellington', country: 'NZ', tz: 'Pacific/Auckland', flag: '🇳🇿' },
    { city: 'Suva', country: 'FJ', tz: 'Pacific/Fiji', flag: '🇫🇯' }
  ];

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

  let worldFilter = '';

  function updateWorldMeta(loaded, total) {
    const el = document.getElementById('worldMeta');
    if (!el) return;
    el.textContent = loaded + ' / ' + total + ' cities loaded';
  }

  async function fetchWorldCities() {
    const grid = document.getElementById('worldGrid');
    if (!grid) return;

    const total = WORLD_CITIES.length;
    const BATCH = 20;
    let loaded = 0;
    updateWorldMeta(0, total);

    // Show placeholders immediately
    renderWorldCards();

    for (let i = 0; i < total; i += BATCH) {
      const batch = WORLD_CITIES.slice(i, i + BATCH);
      await Promise.all(batch.map(async (c) => {
        try {
          const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(c.city + ',' + c.country)}&appid=${API_KEY}&units=metric`;
          const res = await fetch(url);
          const data = await res.json();
          worldWeatherData[c.city] = { data, meta: c };
        } catch {
          worldWeatherData[c.city] = { data: null, meta: c };
        }
        loaded++;
      }));
      updateWorldMeta(loaded, total);
      renderWorldCards();
      // short pause between batches to stay under free-tier rate limits
      if (i + BATCH < total) await new Promise((r) => setTimeout(r, 350));
    }
  }

  function filteredCities() {
    const q = (worldFilter || '').trim().toLowerCase();
    if (!q) return WORLD_CITIES;
    return WORLD_CITIES.filter((c) =>
      c.city.toLowerCase().includes(q) ||
      c.country.toLowerCase().includes(q)
    );
  }

  function renderWorldCards() {
    const grid = document.getElementById('worldGrid');
    if (!grid) return;
    const list = filteredCities();
    grid.innerHTML = list.map((c) => {
      const entry = worldWeatherData[c.city];
      if (!entry || !entry.data || entry.data.cod !== 200) {
        return `<div class="world-card" data-city="${c.city}" data-country="${c.country}" data-tz="${c.tz}">
          <div class="wc-top"><span class="wc-city">${c.flag} ${c.city}</span></div>
          <div class="wc-temp">--°</div>
          <div class="wc-desc">Loading…</div>
          <div class="wc-time">--:--</div>
        </div>`;
      }
      const d = entry.data;
      const tempC = Math.round(d.main.temp);
      const tempDisp = unit === 'C' ? tempC : cToF(tempC);
      const icon = getWeatherIcon(d.weather[0].icon);
      const localTime = getCityTime(c.tz);
      return `
        <div class="world-card" data-city="${c.city}" data-country="${c.country}" data-tz="${c.tz}">
          <div class="wc-top">
            <span class="wc-city">${c.flag} ${c.city}</span>
            <span class="wc-icon">${icon}</span>
          </div>
          <div class="wc-temp">${tempDisp}°${unit}</div>
          <div class="wc-desc">${d.weather[0].description}</div>
          <div class="wc-time">${localTime}</div>
        </div>`;
    }).join('');

    grid.querySelectorAll('.world-card[data-city]').forEach((card) => {
      card.addEventListener('click', () => {
        const city = card.getAttribute('data-city');
        const country = card.getAttribute('data-country');
        if (global.ARS && ARS.Router) {
          sessionStorage.setItem('ars:pendingCity', city + ',' + country);
          ARS.Router.load('location');
        }
      });
    });
  }

  function startWorldClocks() {
    if (worldClockInterval) clearInterval(worldClockInterval);
    worldClockInterval = setInterval(() => {
      document.querySelectorAll('.world-card[data-tz]').forEach((card) => {
        const tz = card.getAttribute('data-tz');
        const timeEl = card.querySelector('.wc-time');
        if (timeEl && tz) timeEl.textContent = getCityTime(tz);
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
    if (btnC) btnC.addEventListener('click', () => setUnit('C'));
    if (btnF) btnF.addEventListener('click', () => setUnit('F'));
    if (filterInput) {
      filterInput.addEventListener('input', () => {
        worldFilter = filterInput.value;
        renderWorldCards();
      });
    }
    const countEl = document.getElementById('worldCount');
    if (countEl) countEl.textContent = WORLD_CITIES.length + ' cities';
    fetchWorldCities().then(startWorldClocks);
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
