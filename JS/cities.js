/**
 * World city list (500 cities).
 * Compact format:  CC|default timezone|City, City@Other/Timezone, ...
 * Expanded at load into window.WORLD_CITIES = [{ city, country, tz, flag }]
 */
(function (global) {
  const RAW = `
US|America/New_York|New York, Los Angeles@America/Los_Angeles, Chicago@America/Chicago, Houston@America/Chicago, Phoenix@America/Phoenix, Philadelphia, San Antonio@America/Chicago, San Diego@America/Los_Angeles, Dallas@America/Chicago, San Francisco@America/Los_Angeles, Seattle@America/Los_Angeles, Denver@America/Denver, Boston, Miami, Atlanta, Washington, Las Vegas@America/Los_Angeles, Detroit@America/Detroit, Portland@America/Los_Angeles, Anchorage@America/Anchorage, Honolulu@Pacific/Honolulu, Austin@America/Chicago, Nashville@America/Chicago, New Orleans@America/Chicago, Minneapolis@America/Chicago, Orlando, Charlotte, Pittsburgh, Salt Lake City@America/Denver, St. Louis@America/Chicago, Kansas City@America/Chicago, Baltimore, Tampa, Sacramento@America/Los_Angeles, Cleveland, Columbus, Indianapolis@America/Indiana/Indianapolis, Oklahoma City@America/Chicago, Albuquerque@America/Denver
CA|America/Toronto|Toronto, Vancouver@America/Vancouver, Montreal, Calgary@America/Edmonton, Ottawa, Edmonton@America/Edmonton, Winnipeg@America/Winnipeg, Halifax@America/Halifax, Quebec City, Victoria@America/Vancouver, Saskatoon@America/Regina, St. John's@America/St_Johns
MX|America/Mexico_City|Mexico City, Guadalajara, Monterrey@America/Monterrey, Cancun@America/Cancun, Tijuana@America/Tijuana, Puebla, Merida@America/Merida, Leon, Veracruz, Chihuahua@America/Chihuahua
PA|America/Panama|Panama City
CR|America/Costa_Rica|San Jose
CU|America/Havana|Havana
GT|America/Guatemala|Guatemala City
HN|America/Tegucigalpa|Tegucigalpa
SV|America/El_Salvador|San Salvador
NI|America/Managua|Managua
DO|America/Santo_Domingo|Santo Domingo
JM|America/Jamaica|Kingston
PR|America/Puerto_Rico|San Juan
HT|America/Port-au-Prince|Port-au-Prince
BS|America/Nassau|Nassau
TT|America/Port_of_Spain|Port of Spain
BB|America/Barbados|Bridgetown
BR|America/Sao_Paulo|Sao Paulo, Rio de Janeiro, Brasilia, Salvador@America/Bahia, Fortaleza@America/Fortaleza, Belo Horizonte, Manaus@America/Manaus, Curitiba, Recife@America/Recife, Porto Alegre, Belem@America/Belem, Goiania, Natal@America/Fortaleza, Florianopolis
AR|America/Argentina/Buenos_Aires|Buenos Aires, Cordoba@America/Argentina/Cordoba, Rosario, Mendoza@America/Argentina/Mendoza, Ushuaia@America/Argentina/Ushuaia
CL|America/Santiago|Santiago, Valparaiso, Punta Arenas@America/Punta_Arenas
CO|America/Bogota|Bogota, Medellin, Cali, Cartagena
PE|America/Lima|Lima, Cusco, Arequipa
VE|America/Caracas|Caracas, Maracaibo
EC|America/Guayaquil|Quito, Guayaquil
BO|America/La_Paz|La Paz, Santa Cruz
UY|America/Montevideo|Montevideo
PY|America/Asuncion|Asuncion
GY|America/Guyana|Georgetown
SR|America/Paramaribo|Paramaribo
GB|Europe/London|London, Manchester, Birmingham, Edinburgh, Glasgow, Liverpool, Leeds, Bristol, Cardiff, Belfast, Newcastle, Sheffield
IE|Europe/Dublin|Dublin, Cork, Galway
FR|Europe/Paris|Paris, Marseille, Lyon, Toulouse, Nice, Bordeaux, Lille, Strasbourg, Nantes, Montpellier
DE|Europe/Berlin|Berlin, Munich, Hamburg, Frankfurt, Cologne, Stuttgart, Dusseldorf, Leipzig, Dresden, Nuremberg, Hanover
ES|Europe/Madrid|Madrid, Barcelona, Valencia, Seville, Bilbao, Malaga, Zaragoza, Las Palmas@Atlantic/Canary, Granada
IT|Europe/Rome|Rome, Milan, Naples, Venice, Turin, Florence, Bologna, Palermo, Genoa, Verona
PT|Europe/Lisbon|Lisbon, Porto, Faro
NL|Europe/Amsterdam|Amsterdam, Rotterdam, The Hague, Utrecht
BE|Europe/Brussels|Brussels, Antwerp, Bruges
CH|Europe/Zurich|Zurich, Geneva, Bern, Basel
AT|Europe/Vienna|Vienna, Salzburg, Innsbruck
SE|Europe/Stockholm|Stockholm, Gothenburg, Malmo
NO|Europe/Oslo|Oslo, Bergen, Tromso
DK|Europe/Copenhagen|Copenhagen, Aarhus, Odense
FI|Europe/Helsinki|Helsinki, Tampere, Turku
IS|Atlantic/Reykjavik|Reykjavik
PL|Europe/Warsaw|Warsaw, Krakow, Gdansk, Wroclaw, Poznan
CZ|Europe/Prague|Prague, Brno
SK|Europe/Bratislava|Bratislava
HU|Europe/Budapest|Budapest, Debrecen
RO|Europe/Bucharest|Bucharest, Cluj-Napoca, Timisoara
BG|Europe/Sofia|Sofia, Varna
GR|Europe/Athens|Athens, Thessaloniki, Heraklion
HR|Europe/Zagreb|Zagreb, Split, Dubrovnik
RS|Europe/Belgrade|Belgrade, Novi Sad
SI|Europe/Ljubljana|Ljubljana
BA|Europe/Sarajevo|Sarajevo
AL|Europe/Tirane|Tirana
MK|Europe/Skopje|Skopje
ME|Europe/Podgorica|Podgorica
MD|Europe/Chisinau|Chisinau
LU|Europe/Luxembourg|Luxembourg
MT|Europe/Malta|Valletta
CY|Asia/Nicosia|Nicosia
LT|Europe/Vilnius|Vilnius
LV|Europe/Riga|Riga
EE|Europe/Tallinn|Tallinn
UA|Europe/Kyiv|Kyiv, Odesa, Lviv, Kharkiv
BY|Europe/Minsk|Minsk
RU|Europe/Moscow|Moscow, Saint Petersburg, Kazan, Sochi, Novosibirsk@Asia/Novosibirsk, Yekaterinburg@Asia/Yekaterinburg, Krasnoyarsk@Asia/Krasnoyarsk, Vladivostok@Asia/Vladivostok
TR|Europe/Istanbul|Istanbul, Ankara, Izmir, Antalya, Bursa, Konya
AE|Asia/Dubai|Dubai, Abu Dhabi, Sharjah
SA|Asia/Riyadh|Riyadh, Jeddah, Mecca, Dammam, Medina
QA|Asia/Qatar|Doha
KW|Asia/Kuwait|Kuwait City
BH|Asia/Bahrain|Manama
OM|Asia/Muscat|Muscat, Salalah
IR|Asia/Tehran|Tehran, Mashhad, Isfahan, Shiraz
IQ|Asia/Baghdad|Baghdad, Basra, Erbil
IL|Asia/Jerusalem|Tel Aviv, Jerusalem, Haifa
JO|Asia/Amman|Amman
LB|Asia/Beirut|Beirut
SY|Asia/Damascus|Damascus
YE|Asia/Aden|Sanaa
AM|Asia/Yerevan|Yerevan
GE|Asia/Tbilisi|Tbilisi
AZ|Asia/Baku|Baku
KZ|Asia/Almaty|Almaty, Astana
UZ|Asia/Tashkent|Tashkent
KG|Asia/Bishkek|Bishkek
TJ|Asia/Dushanbe|Dushanbe
TM|Asia/Ashgabat|Ashgabat
AF|Asia/Kabul|Kabul
MN|Asia/Ulaanbaatar|Ulaanbaatar
IN|Asia/Kolkata|Mumbai, Delhi, Bangalore, Hyderabad, Chennai, Kolkata, Pune, Ahmedabad, Jaipur, Lucknow, Surat, Kanpur, Nagpur, Indore, Bhopal, Patna, Chandigarh, Kochi, Thiruvananthapuram, Visakhapatnam, Guwahati, Bhubaneswar, Coimbatore, Varanasi, Agra, Amritsar, Panaji, Jodhpur, Mysore, Ranchi, Dehradun, Srinagar
PK|Asia/Karachi|Karachi, Lahore, Islamabad, Faisalabad, Rawalpindi, Peshawar, Multan
BD|Asia/Dhaka|Dhaka, Chittagong, Khulna
LK|Asia/Colombo|Colombo, Kandy
NP|Asia/Kathmandu|Kathmandu, Pokhara
BT|Asia/Thimphu|Thimphu
MV|Indian/Maldives|Male
CN|Asia/Shanghai|Beijing, Shanghai, Guangzhou, Shenzhen, Chengdu, Chongqing, Tianjin, Wuhan, Xi'an, Hangzhou, Nanjing, Shenyang, Harbin, Kunming, Urumqi@Asia/Urumqi, Qingdao, Dalian, Xiamen, Changsha
JP|Asia/Tokyo|Tokyo, Osaka, Kyoto, Sapporo, Nagoya, Fukuoka, Yokohama, Hiroshima, Sendai, Kobe
KR|Asia/Seoul|Seoul, Busan, Incheon, Daegu, Gwangju
KP|Asia/Pyongyang|Pyongyang
TW|Asia/Taipei|Taipei, Kaohsiung, Taichung
HK|Asia/Hong_Kong|Hong Kong
MO|Asia/Macau|Macau
TH|Asia/Bangkok|Bangkok, Chiang Mai, Phuket, Pattaya
VN|Asia/Ho_Chi_Minh|Ho Chi Minh City, Hanoi, Da Nang, Hue
ID|Asia/Jakarta|Jakarta, Surabaya, Bandung, Medan, Denpasar@Asia/Makassar, Makassar@Asia/Makassar, Yogyakarta
MY|Asia/Kuala_Lumpur|Kuala Lumpur, George Town, Johor Bahru, Kota Kinabalu@Asia/Kuching
SG|Asia/Singapore|Singapore
PH|Asia/Manila|Manila, Cebu, Davao, Quezon City
MM|Asia/Yangon|Yangon, Mandalay
KH|Asia/Phnom_Penh|Phnom Penh, Siem Reap
LA|Asia/Vientiane|Vientiane
BN|Asia/Brunei|Bandar Seri Begawan
TL|Asia/Dili|Dili
AU|Australia/Sydney|Sydney, Melbourne@Australia/Melbourne, Brisbane@Australia/Brisbane, Perth@Australia/Perth, Adelaide@Australia/Adelaide, Canberra, Hobart@Australia/Hobart, Darwin@Australia/Darwin, Gold Coast@Australia/Brisbane, Cairns@Australia/Brisbane, Townsville@Australia/Brisbane
NZ|Pacific/Auckland|Auckland, Wellington, Christchurch, Queenstown
FJ|Pacific/Fiji|Suva
PG|Pacific/Port_Moresby|Port Moresby
NC|Pacific/Noumea|Noumea
WS|Pacific/Apia|Apia
TO|Pacific/Tongatapu|Nukualofa
VU|Pacific/Efate|Port Vila
PF|Pacific/Tahiti|Papeete
EG|Africa/Cairo|Cairo, Alexandria, Giza, Luxor, Aswan
MA|Africa/Casablanca|Casablanca, Marrakesh, Rabat, Fes
DZ|Africa/Algiers|Algiers, Oran
TN|Africa/Tunis|Tunis, Sfax
LY|Africa/Tripoli|Tripoli
NG|Africa/Lagos|Lagos, Abuja, Kano, Ibadan, Port Harcourt
GH|Africa/Accra|Accra, Kumasi
SN|Africa/Dakar|Dakar
CI|Africa/Abidjan|Abidjan
ML|Africa/Bamako|Bamako
BF|Africa/Ouagadougou|Ouagadougou
NE|Africa/Niamey|Niamey
SL|Africa/Freetown|Freetown
LR|Africa/Monrovia|Monrovia
GN|Africa/Conakry|Conakry
TG|Africa/Lome|Lome
BJ|Africa/Porto-Novo|Cotonou
ET|Africa/Addis_Ababa|Addis Ababa, Dire Dawa
KE|Africa/Nairobi|Nairobi, Mombasa, Kisumu, Nakuru
TZ|Africa/Dar_es_Salaam|Dar es Salaam, Dodoma, Zanzibar
UG|Africa/Kampala|Kampala
RW|Africa/Kigali|Kigali
CD|Africa/Kinshasa|Kinshasa, Lubumbashi@Africa/Lubumbashi
CM|Africa/Douala|Douala, Yaounde
AO|Africa/Luanda|Luanda
ZM|Africa/Lusaka|Lusaka
ZW|Africa/Harare|Harare, Bulawayo
MZ|Africa/Maputo|Maputo
MG|Indian/Antananarivo|Antananarivo
MU|Indian/Mauritius|Port Louis
MW|Africa/Blantyre|Lilongwe
ZA|Africa/Johannesburg|Johannesburg, Cape Town, Durban, Pretoria, Port Elizabeth, Bloemfontein
NA|Africa/Windhoek|Windhoek
BW|Africa/Gaborone|Gaborone
SD|Africa/Khartoum|Khartoum
SO|Africa/Mogadishu|Mogadishu
DJ|Africa/Djibouti|Djibouti
SS|Africa/Juba|Juba
GA|Africa/Libreville|Libreville
CG|Africa/Brazzaville|Brazzaville
`;

  function flagOf(cc) {
    return String.fromCodePoint(...cc.split('').map((ch) => 0x1F1E6 + ch.charCodeAt(0) - 65));
  }

  const list = [];
  RAW.trim().split('\n').forEach((line) => {
    const [cc, defTz, cities] = line.split('|');
    cities.split(/,\s*/).forEach((token) => {
      const [name, tz] = token.split('@');
      list.push({ city: name.trim(), country: cc, tz: tz || defTz, flag: flagOf(cc) });
    });
  });

  global.WORLD_CITIES = list;
})(window);
