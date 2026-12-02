// Transoceanic interconnections, c. 1450–1750: every date, number and name the pages, plates, readouts and questions
// use, and the clock of each scene. Pure functions; every loop closes on its scene's run (40 s each). Sources are noted
// line by line (Britannica unless said); where historians disagree the page says "about" or "estimates vary".
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const RUN = 40;
export const PERIOD = { from: 1450, to: 1750 };
export const EXAM = '12–15%';

// ---------- the cover: who held what, year by year, on the world map ----------
// pow: pt Portugal, es Spain (red: the Iberian maritime empires); nl the Dutch, en England, fr France (blue: the
// northern Europeans and their companies); land: the great land-based states (dark). Each region spreads from its seed
// between d0 and d1; `lost: [year, pow]` hands it on. near: tiles within that many degrees of the seed (a post).
// Regions and dates are approximate: a schematic of control and claims, not a survey.
export const COVER = { run: RUN };
export const coverYear = c => PERIOD.from + (PERIOD.to - PERIOD.from) * arc(frac(c / COVER.run));
const US = (...s) => t => s.includes(t.state) && t.lon > -81.5;
export const RULE = [
  // Iberia and its posts
  { pow: 'pt', name: 'Portugal', d0: 1400, d1: 1400, seed: [-9.1, 38.7], where: t => t.country === 'Portugal' },
  { pow: 'es', name: "Castile dan Aragon", d0: 1400, d1: 1400, seed: [-3.7, 40.4], where: t => t.country === 'Spain' },
  { pow: 'pt', name: "Elmina", d0: 1482, d1: 1482, seed: [-1.35, 5.1], near: 2.6, lost: [1637, 'nl'] },   // Dutch take it, 1637
  { pow: 'pt', name: "Sofala dan Mozambique", d0: 1505, d1: 1510, seed: [40.7, -15.0], near: 4 },          // Sofala 1505, Mozambique Island 1507
  { pow: 'pt', name: "Goa", d0: 1510, d1: 1510, seed: [73.8, 15.5], near: 2.4 },                           // Albuquerque, 1510
  { pow: 'pt', name: "Melaka", d0: 1511, d1: 1511, seed: [102.25, 2.2], near: 2.4, lost: [1641, 'nl'] },
  { pow: 'pt', name: "Hormuz", d0: 1515, d1: 1515, seed: [56.3, 27.1], near: 2.4, lost: [1622, 'land'] },  // to Safavid Persia with English ships
  { pow: 'pt', name: "Pantai Ceylon", d0: 1517, d1: 1530, seed: [79.9, 6.9], near: 2.6, lost: [1658, 'nl'] },
  { pow: 'pt', name: "Macau", d0: 1557, d1: 1557, seed: [113.5, 22.2], near: 1.8 },
  { pow: 'pt', name: 'Angola', d0: 1576, d1: 1620, seed: [13.2, -8.8], near: 4.5 },                       // Luanda, 1576
  { pow: 'pt', name: "Brazil (pantai)", d0: 1500, d1: 1600, seed: [-39.1, -16.4], where: t => t.country === 'Brazil' && t.lon > -46.5 },
  { pow: 'pt', name: "Brazil (pedalaman)", d0: 1600, d1: 1750, seed: [-46.6, -23.5], where: t => t.country === 'Brazil' },   // bandeirantes; Treaty of Madrid, 1750
  { pow: 'es', name: 'Cuba', d0: 1511, d1: 1514, seed: [-77.9, 21.4], where: t => t.country === 'Cuba' },
  { pow: 'es', name: 'Panama', d0: 1510, d1: 1519, seed: [-79.5, 9], where: t => t.country === 'Panama' || t.country === 'Costa Rica' },
  { pow: 'es', name: "Mexico Tengah", d0: 1519, d1: 1525, seed: [-96.1, 19.2], where: t => t.country === 'Mexico' && t.lat < 22.5 },
  { pow: 'es', name: "Amerika Tengah", d0: 1523, d1: 1530, seed: [-90.5, 14.6], where: t => ["Guatemala", "El Salvador", "Honduras", "Nicaragua"].includes(t.country) },
  { pow: 'es', name: "New Spain Utara", d0: 1530, d1: 1600, seed: [-102.6, 22.8], where: t => t.country === 'Mexico' },
  { pow: 'es', name: "Peru dan Andes", d0: 1532, d1: 1545, seed: [-78.5, -7.2], where: t => ["Peru", "Ecuador", "Bolivia"].includes(t.country) },
  { pow: 'es', name: "New Granada dan Venezuela", d0: 1525, d1: 1570, seed: [-74.2, 11.2], where: t => t.country === 'Colombia' || t.country === 'Venezuela' },
  { pow: 'es', name: 'Chile', d0: 1541, d1: 1560, seed: [-70.65, -33.45], where: t => t.country === 'Chile' && t.lat > -38 },
  { pow: 'es', name: "Río de la Plata", d0: 1537, d1: 1580, seed: [-57.6, -25.3], where: t => t.country === 'Paraguay' || (t.country === 'Argentina' && t.lat > -35) },
  { pow: 'es', name: "Florida", d0: 1565, d1: 1570, seed: [-81.3, 29.9], where: t => t.state === 'FL' },
  { pow: 'es', name: "New Mexico", d0: 1598, d1: 1610, seed: [-106.3, 35.5], where: t => t.state === 'NM' },
  { pow: 'es', name: "Texas", d0: 1690, d1: 1720, seed: [-98.5, 29.4], where: t => t.state === 'TX' },
  { pow: 'es', name: "Filipina", d0: 1565, d1: 1600, seed: [123.9, 10.3], where: t => t.country === 'Philippines' },   // Cebu 1565, Manila 1571
  // the northern Europeans: homes, then colonies and company posts
  { pow: 'en', name: "England", d0: 1400, d1: 1400, seed: [-0.1, 51.5], where: t => t.country === 'United Kingdom' },
  { pow: 'nl', name: "Belanda", d0: 1400, d1: 1400, seed: [4.9, 52.4], where: t => t.country === 'Netherlands' },
  { pow: 'fr', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.85], where: t => t.country === 'France' && t.lat > 40 },
  { pow: 'en', name: "Virginia dan Maryland", d0: 1607, d1: 1640, seed: [-76.8, 37.2], where: US('VA', 'MD') },
  { pow: 'en', name: "New England", d0: 1620, d1: 1640, seed: [-70.7, 42], where: US('MA', 'CT', 'RI', 'NH', 'ME', 'VT') },
  { pow: 'nl', name: "New Netherland", d0: 1624, d1: 1630, seed: [-74, 40.7], where: US('NY', 'NJ', 'DE'), lost: [1664, 'en'] },
  { pow: 'en', name: "Pennsylvania", d0: 1681, d1: 1690, seed: [-75.2, 40], where: US('PA') },
  { pow: 'en', name: "Carolina", d0: 1663, d1: 1700, seed: [-79.9, 32.8], where: US('NC', 'SC') },
  { pow: 'en', name: "Georgia", d0: 1733, d1: 1740, seed: [-81.1, 32.1], where: US('GA') },
  { pow: 'en', name: "Syarikat Teluk Hudson", d0: 1670, d1: 1690, seed: [-80, 51.3], where: t => t.country === 'Canada' && t.lon > -96 && t.lon < -76 && t.lat > 50 && t.lat < 61 },
  { pow: 'fr', name: "New France", d0: 1608, d1: 1670, seed: [-71.2, 46.8], where: t => t.country === 'Canada' && t.lon > -82 && t.lon < -60 && t.lat > 43 && t.lat <= 50 },
  { pow: 'fr', name: "Louisiana", d0: 1699, d1: 1720, seed: [-90.1, 30], where: t => t.state === 'LA' || t.state === 'MS' },
  { pow: 'nl', name: "Guyana dan Suriname", d0: 1616, d1: 1670, seed: [-58.2, 6.8], where: t => t.country === 'Guyana' || t.country === 'Suriname' },
  { pow: 'fr', name: "Guiana Perancis", d0: 1664, d1: 1670, seed: [-52.3, 4.9], where: t => t.country === 'France' && t.lat < 10 },
  { pow: 'nl', name: "Kepulauan Maluku", d0: 1605, d1: 1621, seed: [128.2, -3.7], near: 4 },                  // Ambon 1605, Banda 1621
  { pow: 'nl', name: "Jawa", d0: 1619, d1: 1750, seed: [106.8, -6.2], where: t => t.country === 'Indonesia' && t.lat < -5.5 && t.lon < 115 },   // Batavia, 1619
  { pow: 'nl', name: 'Taiwan', d0: 1624, d1: 1630, seed: [120.2, 23], where: t => t.country === 'Taiwan', lost: [1662, 'land'] },   // Koxinga, 1662
  { pow: 'nl', name: "Tanjung Harapan", d0: 1652, d1: 1750, seed: [18.4, -33.9], where: t => t.country === 'South Africa' && t.lon < 23 && t.lat < -30 },
  { pow: 'en', name: "Madras, Bombay, Calcutta", d0: 1639, d1: 1690, seed: [80.3, 13.1], where: t => [[80.3, 13.1], [72.9, 19.1], [88.4, 22.6]].some(([lo, la]) => Math.hypot(t.lon - lo, t.lat - la) < 1.8) },
  { pow: 'fr', name: "Pondicherry", d0: 1674, d1: 1674, seed: [79.8, 11.9], near: 1.4 },
  // the land-based states
  { pow: 'land', name: "Empayar Uthmaniyah", d0: 1400, d1: 1400, seed: [28.98, 41.0], where: t => ["Turki", "Greece", "Bulgaria", "Serbia", "Bosnia & Herz.", "Albania", "Montenegro"].includes(t.country) },
  { pow: 'land', name: "Syria, Mesir dan Arab Uthmaniyah", d0: 1516, d1: 1520, seed: [36.3, 33.5], where: t => ["Syria", "Jordan", "Mesir"].includes(t.country) || (t.country === 'Saudi Arabia' && t.lon < 41 && t.lat > 19) },
  { pow: 'land', name: "Iraq Uthmaniyah", d0: 1534, d1: 1536, seed: [44.4, 33.3], where: t => t.country === 'Iraq' },
  { pow: 'land', name: "Hungary Uthmaniyah", d0: 1526, d1: 1541, seed: [19, 47.5], where: t => t.country === 'Hungary' },
  { pow: 'land', name: "Afrika Utara Uthmaniyah", d0: 1516, d1: 1574, seed: [3, 36.7], where: t => ["Algeria", "Tunisia", "Libya"].includes(t.country) && t.lat > 31 },
  { pow: 'land', name: "Parsi Safawi", d0: 1501, d1: 1510, seed: [46.3, 38.1], where: t => ['Iran', "Azerbaijan", "Armenia"].includes(t.country) },
  { pow: 'land', name: "Utara Mughal", d0: 1526, d1: 1576, seed: [77, 29.4], where: t => ["Pakistan", "Bangladesh"].includes(t.country) || (t.country === 'India' && t.lat > 22) },   // Panipat 1526; Bengal 1576
  { pow: 'land', name: "Deccan Mughal", d0: 1595, d1: 1690, seed: [75.3, 19.9], where: t => t.country === 'India' && t.lat > 11 },   // Golconda falls 1687
  { pow: 'land', name: "China zaman Ming, kemudian Qing", d0: 1400, d1: 1400, seed: [116.4, 39.9], where: t => t.country === 'China' },
  { pow: 'land', name: 'Japan', d0: 1400, d1: 1400, seed: [139.7, 35.7], where: t => t.country === 'Japan' },
  { pow: 'land', name: "Muscovy", d0: 1400, d1: 1400, seed: [37.6, 55.75], where: t => t.country === 'Russia' && t.lon < 45 },
  { pow: 'land', name: "Kazan dan Astrakhan", d0: 1552, d1: 1556, seed: [49.1, 55.8], where: t => t.country === 'Russia' && t.lon < 62 },
  { pow: 'land', name: "Siberia", d0: 1582, d1: 1649, seed: [65.5, 58], where: t => t.country === 'Russia' },   // Yermak 1582; Okhotsk, on the Pacific, 1647
];
export const POW = { pt: 'Portugal', es: 'Spain', nl: "Belanda", en: "England", fr: 'France', land: "empayar daratan" };
export const HUE = { pt: 'red', es: 'red', nl: 'blue', en: 'blue', fr: 'blue', land: 'dark' };
// the cover's moments (the readout): year → what happened
export const EVENTS = [
  { y: 1453, text: "Uthmaniyah menawan Constantinople" },
  { y: 1482, text: "Portugal membina Elmina di Pantai Emas" },
  { y: 1488, text: "Dias mengelilingi Tanjung Harapan" },
  { y: 1492, text: "Columbus menyeberangi Atlantik untuk Castile" },
  { y: 1498, text: "da Gama sampai ke Calicut melalui laut" },
  { y: 1510, text: "Albuquerque menawan Goa" },
  { y: 1521, text: "Tenochtitlan jatuh; Magellan terbunuh di Filipina" },
  { y: 1526, text: "Babur menubuhkan Empayar Mughal di Panipat" },
  { y: 1545, text: "perak ditemui di Potosí" },
  { y: 1571, text: "Sepanyol menubuhkan Manila; galiun menghubungkan Acapulco dan Asia" },
  { y: 1582, text: "Kosak Yermak menyeberangi Ural ke Siberia" },
  { y: 1600, text: "Syarikat Hindia Timur Inggeris diberi piagam" },
  { y: 1602, text: "Syarikat Hindia Timur Belanda (VOC) ditubuhkan" },
  { y: 1619, text: "VOC menubuhkan Batavia di Jawa" },
  { y: 1639, text: "Jepun mengusir orang Portugis" },
  { y: 1644, text: "Qing Manchu menawan Beijing" },
  { y: 1652, text: "VOC menempatkan penduduk di Tanjung Harapan" },
  { y: 1664, text: "England merampas New Netherland" },
  { y: 1701, text: "Osei Tutu menubuhkan kerajaan Asante" },
  { y: 1736, text: "dinasti Safawi berakhir" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
// pins on the cover: the hubs of the new world economy, rising in their founding years
export const HUBS = [
  { key: 'elmina', name: "Elmina", y: 1482, lon: -1.35, lat: 5.1, pow: 'pt' },
  { key: 'goa', name: "Goa", y: 1510, lon: 73.8, lat: 15.5, pow: 'pt' },
  { key: 'potosi', name: "Potosí", y: 1545, lon: -65.75, lat: -19.6, pow: 'es' },
  { key: 'macau', name: "Macau", y: 1557, lon: 113.5, lat: 22.2, pow: 'pt' },
  { key: 'manila', name: 'Manila', y: 1571, lon: 121, lat: 14.6, pow: 'es' },
  { key: 'batavia', name: "Batavia", y: 1619, lon: 106.8, lat: -6.2, pow: 'nl' },
  { key: 'jamestown', name: "Jamestown", y: 1607, lon: -76.8, lat: 37.2, pow: 'en' },
  { key: 'quebec', name: "Quebec", y: 1608, lon: -71.2, lat: 46.8, pow: 'fr' },
  { key: 'cape-town', name: "Cape Town", y: 1652, lon: 18.4, lat: -33.9, pow: 'nl' },
];

// ---------- 4.1 technology: a caravel running south, its astrolabe finding the latitude ----------
// At an equinox the noon sun stands at the zenith over the equator, so its altitude is 90° − |latitude|: a navigator
// who measured the noon sun with an astrolabe (and a table of the sun's declination on other days) knew his latitude.
export const TECH = { run: RUN, lat0: 38.7, lat1: -34.4 };   // Lisbon to the Cape of Good Hope (34.4° S)
export const techLat = c => sweep(c, TECH.lat0, TECH.lat1, TECH.run);
export const sunAlt = lat => 90 - Math.abs(lat);
export const latText = lat => `${Math.abs(lat).toFixed(1)}° ${lat >= 0 ? 'N' : 'S'}`;
export const SHIPS = [
  { key: 'caravel', name: "Karavel", when: '1400s', text: "kecil dan laju; layar lateen (segi tiga) membolehkannya melawan angin" },
  { key: 'carrack', name: "Karak", when: '1400s–1500s', text: "besar, dengan kubu di hadapan dan belakang serta layar segi empat: kapal kargo untuk pelayaran jauh" },
  { key: 'fluyt', name: "Fluyt", when: "sekitar 1595", text: "Belanda: panjang, sempit dan murah anak kapalnya, dibina untuk membawa kargo pukal" },
];
// where the tools came from
export const ORIGINS = [
  { key: 'compass', name: "kompas magnet", from: "China (digunakan di laut sekitar 1100)" },
  { key: 'astrolabe', name: 'astrolabe', from: "astronomi Yunani, kemudian Islam; versi laut yang lebih ringkas pada akhir 1400-an" },
  { key: 'lateen', name: "layar lateen", from: "Lautan Hindi dan Laut Mediterranean" },
];

// ---------- 4.2 voyages, on the world map (lon may run past −180: the drawing splits a route at the map's edge) ----------
export const VOY = [
  { key: 'dias', who: "Bartolomeu Dias", pow: 'Portugal', pal: 'red', years: '1487–1488', y: 1488, what: "mengelilingi Tanjung Harapan", u: [0.02, 0.12],
    pts: [[-9.1, 38.7], [-17, 28], [-19, 15], [-13, 5], [0, 2.5], [8, -2], [11, -15], [13.5, -26], [16.5, -34], [20, -36.5], [26.5, -34.5]] },
  { key: 'columbus', who: "Christopher Columbus", pow: "Castile", pal: 'blue', years: '1492', y: 1492, what: "menyeberang ke Caribbean", u: [0.12, 0.22],
    pts: [[-6.9, 37.2], [-15.5, 28.1], [-35, 27], [-55, 25.5], [-74.5, 24], [-76, 21.5]] },
  { key: 'cabot', who: "John Cabot", pow: "England", pal: 'dark', years: '1497', y: 1497, what: "tiba di Newfoundland atau Cape Breton", u: [0.22, 0.3],
    pts: [[-2.6, 51.4], [-12, 52], [-30, 53], [-45, 52], [-55.5, 49.5]] },
  { key: 'gama', who: "Vasco da Gama", pow: 'Portugal', pal: 'red', years: '1497–1499', y: 1498, what: "belayar mengelilingi Afrika ke Calicut, India", u: [0.3, 0.44],
    pts: [[-9.1, 38.7], [-21, 16], [-26, -5], [-22, -27], [0, -38], [18, -37], [33, -30], [41, -15], [40.5, -3.2], [55, 6], [75.8, 11.25]] },
  { key: 'magellan', who: "Ferdinand Magellan dan Juan Sebastián Elcano", pow: 'Spain', pal: 'blue', years: '1519–1522', y: 1519, what: "pelayaran pertama mengelilingi dunia", u: [0.44, 0.7],
    pts: [[-6.35, 36.8], [-16, 28], [-26, 5], [-35, -8], [-43.2, -22.9], [-57, -36], [-67.7, -49.3], [-70, -52.6], [-77, -51], [-80, -35], [-100, -20], [-140, -12], [-180, 5],
      [-215.3, 13.4], [-236.1, 10.3], [-232.6, 0.8], [-235, -9], [-270, -22], [-310, -35], [-340, -36.5], [-352, -22], [-368, 8], [-372, 25], [-366.35, 36.8]] },
  { key: 'hudson', who: "Henry Hudson", pow: "Syarikat Hindia Timur Belanda", pal: 'dark', years: '1609', y: 1609, what: "mencari laluan ke Asia; belayar menyusuri Sungai Hudson", u: [0.7, 0.8],
    pts: [[4.9, 52.4], [-4, 58.5], [-25, 57], [-45, 50], [-62, 43.5], [-74, 40.6], [-73.9, 42.6]] },
];
export const VOY_WIPE = [0.9, 0.98];
export const voyU = (c, i) => { const [a, b] = VOY[i].u; return smooth(a, b, frac(c / RUN)); };
export const voyWipe = c => smooth(...VOY_WIPE, frac(c / RUN));
export const voyNow = c => { const u = frac(c / RUN); let k = 0; VOY.forEach((v, i) => { if (u >= v.u[0]) k = i; }); return VOY[k]; };
export const MAGELLAN = { crew0: 270, ships0: 5, crew1: 18, mactan: 1521 };   // about 270 sailed in five ships; Victoria brought 18 home, 1522

// ---------- 4.3 the Columbian Exchange, worldwide: out of the Americas (red) and into them (blue) ----------
// when: the first sure date or the usual textbook dating (approximate)
export const EXCH = [
  { key: 'pox', name: "cacar", to: 'am', when: "1520 di Mexico", pts: [[-6, 37], [-40, 28], [-75, 22], [-96.1, 19.2]] },
  { key: 'potato', name: "ubi kentang", to: 'ow', when: "Sepanyol menjelang 1570-an", pts: [[-72, -13.5], [-79, -5], [-79.5, 9], [-60, 25], [-30, 36], [-6, 37]] },
  { key: 'horse', name: "kuda", to: 'am', when: "Mexico 1519; Dataran menjelang kira-kira 1700", pts: [[-6, 37], [-45, 27], [-96.1, 19.2], [-104, 30], [-100, 40]] },
  { key: 'maize', name: 'maize', to: 'ow', when: "Afrika Barat pada 1500-an", pts: [[-38.5, -13], [-25, -3], [-10, 3], [-1.35, 5.1]] },
  { key: 'cane', name: "tebu", to: 'am', when: "Brazil menjelang 1530-an", pts: [[6.7, 0.3], [-10, -5], [-25, -8], [-35, -8]] },
  { key: 'cassava', name: 'cassava', to: 'ow', when: "Kongo dan Angola pada akhir 1500-an", pts: [[-38.5, -13], [-15, -12], [5, -9], [13.2, -8.8]] },
  { key: 'rice', name: "padi (kepakaran Afrika)", to: 'am', when: "Carolina menjelang 1690-an", pts: [[-16, 13], [-35, 20], [-60, 28], [-79.9, 32.8]] },
  { key: 'chili', name: "cili", to: 'ow', when: "India dan Asia pada 1500-an", pts: [[-38.5, -13], [-15, -30], [18, -38], [45, -20], [65, 5], [73.8, 15.5]] },
  { key: 'fever', name: "demam kuning dan malaria", to: 'am', when: "wabak demam kuning Barbados, 1647", pts: [[-1.35, 5.1], [-30, 10], [-59.6, 13.1]] },
  { key: 'sweet', name: "keledek", to: 'ow', when: "Fujian, China, pada 1590-an", pts: [[-99.9, 16.8], [-150, 13], [-210, 13], [-239, 14.6], [-240.7, 24.5]] },
  { key: 'coffee', name: 'coffee', to: 'am', when: "Suriname 1718; Brazil 1727", pts: [[4.9, 52.4], [-10, 40], [-35, 18], [-55.2, 5.8]] },
];
export const EX_T = { first: 0.03, step: 0.066, fly: 0.1 };
export const exU = (c, i) => { const s = EX_T.first + EX_T.step * i; return smooth(s, s + EX_T.fly, frac(c / RUN)); };
export const exNow = c => { const u = frac(c / RUN); let k = -1; EXCH.forEach((_, i) => { if (u >= EX_T.first + EX_T.step * i) k = i; }); return k < 0 ? null : EXCH[k]; };
export const exWipe = c => smooth(0.9, 0.98, frac(c / RUN));
export const YELLOW_FEVER = 1647;

// ---------- 4.4 maritime empires established: trading posts on the Afro-Eurasian map ----------
// pow as on the cover; end/to: lost to whom (Britannica)
export const POSTS = [
  { key: 'elmina', name: "Elmina", pow: 'pt', y: 1482, lon: -1.35, lat: 5.1, end: 1637, to: "Belanda" },
  { key: 'sofala', name: "Sofala", pow: 'pt', y: 1505, lon: 34.8, lat: -20.2 },
  { key: 'mozambique', name: "Mozambique", pow: 'pt', y: 1507, lon: 40.7, lat: -15.0 },
  { key: 'goa', name: "Goa", pow: 'pt', y: 1510, lon: 73.8, lat: 15.5 },
  { key: 'malacca', name: "Melaka", pow: 'pt', y: 1511, lon: 102.25, lat: 2.2, end: 1641, to: "Belanda" },
  { key: 'hormuz', name: "Hormuz", pow: 'pt', y: 1515, lon: 56.3, lat: 27.1, end: 1622, to: "Parsi Safawi" },
  { key: 'colombo', name: "Colombo", pow: 'pt', y: 1517, lon: 79.9, lat: 6.9, end: 1656, to: "Belanda" },
  { key: 'diu', name: "Diu", pow: 'pt', y: 1535, lon: 71, lat: 20.7 },
  { key: 'macau', name: "Macau", pow: 'pt', y: 1557, lon: 113.5, lat: 22.2 },
  { key: 'manila', name: 'Manila', pow: 'es', y: 1571, lon: 121, lat: 14.6 },
  { key: 'luanda', name: "Luanda", pow: 'pt', y: 1576, lon: 13.2, lat: -8.8 },
  { key: 'mombasa', name: "Mombasa", pow: 'pt', y: 1593, lon: 39.7, lat: -4.05, end: 1698, to: "Oman" },   // Fort Jesus
  { key: 'ambon', name: "Ambon", pow: 'nl', y: 1605, lon: 128.2, lat: -3.7 },
  { key: 'surat', name: "Surat", pow: 'en', y: 1613, lon: 72.8, lat: 21.2 },      // the English factory, by the Mughal emperor's leave
  { key: 'batavia', name: "Batavia", pow: 'nl', y: 1619, lon: 106.8, lat: -6.2 },
  { key: 'zeelandia-taiwan', name: "Zeelandia (Taiwan)", pow: 'nl', y: 1624, lon: 120.2, lat: 23, end: 1662, to: "Zheng Chenggong (Koxinga)" },
  { key: 'madras', name: "Madras", pow: 'en', y: 1639, lon: 80.3, lat: 13.1 },
  { key: 'dejima', name: "Dejima", pow: 'nl', y: 1641, lon: 129.87, lat: 32.74 },  // the one Dutch post Japan allowed
  { key: 'cape-town', name: "Cape Town", pow: 'nl', y: 1652, lon: 18.4, lat: -33.9 },
  { key: 'bombay', name: "Bombay", pow: 'en', y: 1668, lon: 72.9, lat: 19.1 },     // Portuguese dowry to Charles II, 1661; to the company, 1668
  { key: 'pondicherry', name: "Pondicherry", pow: 'fr', y: 1674, lon: 79.8, lat: 11.9 },
  { key: 'calcutta', name: "Calcutta", pow: 'en', y: 1690, lon: 88.4, lat: 22.6 },
];
export const POSTS_T = { run: RUN, from: 1480, to: 1750 };
export const postYear = c => POSTS_T.from + (POSTS_T.to - POSTS_T.from) * arc(frac(c / POSTS_T.run), 0.03, 0.82, 0.9);
export const postNow = y => { let p = null; for (const v of POSTS) if (v.y <= y + 1e-6) p = v; return p; };
export const postsHeld = (y, pow) => POSTS.filter(p => (pow.includes(p.pow)) && p.y <= y && !(p.end && p.end <= y)).length;
// the African and Asian states that set the terms (dark)
export const STATES = [
  { key: 'kongo', name: "Kerajaan Kongo", d0: 1400, sub: "rajanya Nzinga a Nkuwu dibaptis 1491; Afonso I (m. sekitar 1506–1543) pemerintah Katolik", seed: [14.3, -5.9],
    where: t => (t.country === 'Angola' && t.lat > -9.5 && t.lon < 17) || (t.country === 'Dem. Rep. Congo' && t.lat < -4 && t.lon < 16.5) },
  { key: 'asante', name: "Asante", d0: 1701, sub: "diasaskan oleh Osei Tutu, sekitar 1701; menjadi kaya dengan emas dan perdagangan hamba", seed: [-1.6, 6.7],
    where: t => t.country === 'Ghana' && t.lat > 5.5 && t.lat < 9 },
  { key: 'japan', name: "Jepun zaman Tokugawa", d0: 1633, sub: "dekri pengasingan, 1633–1639: agama Kristian diharamkan, orang Portugis diusir", seed: [139.7, 35.7], where: t => t.country === 'Japan' },
  { key: 'china', name: "China zaman Ming dan Qing", d0: 1400, sub: "perdagangan hanya dibenarkan atas syarat negara; perak mengalir masuk", seed: [116.4, 39.9], where: t => t.country === 'China' },
];
export const JAPAN = { christianBan: 1614, edicts: [1633, 1639], portugueseOut: 1639, dejima: 1641 };
export const CHINA = { haijinLifted: 1567, qing: 1644, kangxiOpen: 1684, canton: 1757 };   // Ming eased the sea ban 1567; Kangxi reopened trade 1684; the Canton system 1757
// the two fleets on the map: the Portuguese Carreira da Índia and a VOC ship to Batavia
export const LANES = {
  pt: [[-9.4, 38.6], [-18, 20], [-16, 0], [-5, -25], [15, -38], [32, -32], [40.7, -15.0], [55, -3], [73.8, 15.5]],
  nl: [[4.5, 53], [-8, 47], [-18, 20], [-14, -10], [10, -36], [18.4, -33.9], [40, -38], [80, -38], [100, -20], [106.8, -6.2]],
};
export const LANE_PERIOD = 20;   // s, out and back: two a run

// ---------- 4.5 maintained and developed: the trade routes of the world economy ----------
export const ROUTES = [
  { key: 'galleon', name: "Galiun Manila", pal: 'red', from: "Acapulco", to: 'Manila', period: 20, years: '1565–1815',
    pts: [[-99.9, 16.8], [-130, 13], [-180, 12.5], [-215, 13.4], [-239, 14.6], [-226, 26], [-215, 36], [-180, 41], [-140, 40], [-122, 36], [-110, 24], [-99.9, 16.8]] },
  { key: 'fleet', name: "armada harta karun", pal: 'red', from: "Veracruz", to: 'Seville', period: 20, years: '1560s–1700s',
    pts: [[-96.1, 19.2], [-88, 22.5], [-82.4, 23.4], [-79, 27], [-60, 35], [-30, 38.5], [-6.3, 36.6], [-20, 28], [-45, 18], [-63, 15.5], [-80, 17], [-96.1, 19.2]] },
  { key: 'triangle', name: "Segi tiga Atlantik", pal: 'blue', from: "Eropah", to: "pantai Afrika Barat dan Caribbean", period: 20, years: '1600s–1700s',
    pts: [[-3, 51], [-12, 40], [-20, 20], [-10, 5], [2.1, 6.0], [-20, 8], [-45, 14], [-76.8, 17.6], [-70, 30], [-45, 42], [-20, 49], [-3, 51]] },
  { key: 'southatl', name: "Laluan Atlantik Selatan", pal: 'blue', from: "Luanda", to: "Salvador dan Rio", period: 20, years: '1570s–1800s',
    pts: [[13.2, -8.8], [0, -14], [-20, -16], [-38.5, -13], [-30, -22], [-10, -22], [5, -15], [13.2, -8.8]] },
  { key: 'voc', name: "Kapal VOC", pal: 'dark', from: "Amsterdam", to: "Batavia", period: 40, years: '1602–1799',
    pts: [[4.9, 52.4], [-8, 47], [-20, 20], [-15, -10], [10, -36], [18.4, -33.9], [40, -38], [80, -38], [100, -20], [106.8, -6.2], [95, 0], [75, -10], [50, -28], [25, -37], [5, -20], [-14, 5], [-25, 30], [-8, 47], [4.9, 52.4]] },
];
// silver on the last legs: Manila's Chinese junks to Fujian, and the Potosí mule trains to the Pacific
// a route's legs: [point index where the leg ends, what it carried]; legOf finds the leg at u (by length, in degrees)
export const LEGS = {
  galleon: [[4, "Acapulco → Manila: perak Amerika ke barat"], [11, "Manila → Acapulco: sutera dan porselin China ke timur"]],
  fleet: [[6, "Veracruz → Havana → Seville: perak ke Sepanyol"], [11, "Seville → Veracruz: barangan dan orang Eropah"]],
  triangle: [[4, "Eropah → Afrika Barat: kain, senjata api, besi, minuman keras"], [7, "Middle Passage: hamba Afrika ke Caribbean"], [11, "pulang: gula, rum, tembakau"]],
  southatl: [[3, "Luanda → Salvador: hamba Afrika ke Brazil"], [7, "Brazil → Luanda: tembakau, rum (cachaça), emas"]],
  voc: [[9, "Amsterdam → Tanjung Harapan → Batavia: perak ke timur"], [18, "Batavia → Amsterdam: lada hitam, buah pala, cengkih, tekstil"]],
};
const cumOf = pts => pts.reduce((a, p, i) => (a.push(i ? a[i - 1] + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), a), []);
export const routeU = (key, c) => { const r = ROUTES.find(q => q.key === key); return frac(c / r.period + (key === 'southatl' ? 0.5 : 0)); };
export const legOf = (key, c) => {
  const r = ROUTES.find(q => q.key === key), cum = cumOf(r.pts), d = routeU(key, c) * cum[cum.length - 1];
  return LEGS[key].find(([i]) => d <= cum[i] + 1e-9)[1];
};
export const SILVER = { china: [[121, 14.6], [119.5, 19], [118, 24.4]], potosi: [[-65.75, -19.6], [-70.3, -18.5], [-77, -12], [-79.5, 8.9]] };
export const SILVER_T = { period: 10 };
// the global numbers (estimates vary widely)
export const SILVER_FACTS = { potosi: 1545, zacatecas: 1546, singleWhip: 1581, americasShare: "kira-kira 80 peratus", manilaFounded: 1571 };
export const COMPANIES = [
  { key: 'eic', name: "Syarikat Hindia Timur Inggeris", chartered: 1600, date: "31 Disember 1600", end: 1874 },
  { key: 'voc', name: "Syarikat Hindia Timur Belanda (VOC)", chartered: 1602, date: "20 Mac 1602", end: 1799, capital: "6.4 juta guilder" },
  { key: 'hbc', name: "Syarikat Teluk Hudson", chartered: 1670, date: "2 Mei 1670", end: null },
  { key: 'cif', name: "Syarikat Hindia Timur Perancis", chartered: 1664, date: '1664', end: 1769 },
];
// the period's coerced labor systems (4.5)
export const LABOR = [
  { key: 'chattel', name: "perhambaan harta alih", where: "Brazil, Caribbean, Selatan Amerika", who: "hamba Afrika dan anak-anak mereka, dimiliki sebagai harta" },
  { key: 'mita', name: "mit’a", where: "Andes (Potosí), dari 1573", who: "lelaki Orang Asal dikerah secara bergilir; disesuaikan daripada cukai tenaga kerja Inca" },
  { key: 'encomienda', name: 'encomienda', where: "Amerika Sepanyol, 1500-an", who: "Orang Asal yang berhutang ufti dan tenaga kepada pemegang pemberian" },
  { key: 'hacienda', name: 'hacienda', where: "Amerika Sepanyol, 1600-an dan seterusnya", who: "estet besar; buruh Orang Asal dan kacukan, sering terikat dengan hutang" },
  { key: 'indenture', name: "perhambaan terikat kontrak", where: "tanah jajahan Inggeris", who: "orang Eropah yang bekerja empat hingga tujuh tahun untuk tambang pelayaran mereka" },
];

// ---------- 4.6 challenges to state power: a chart of years, revolts above the line, wars between states below ----------
export const CHAL = { run: RUN, from: 1500, to: 1750 };   // nothing on the chart starts before 1514
export const chalYear = c => CHAL.from + (CHAL.to - CHAL.from) * arc(frac(c / CHAL.run), 0.03, 0.85, 0.9);
// internal: a = start, b = end (Britannica). against: the state challenged
export const REVOLTS = [
  { key: 'palmares', a: 1605, b: 1694, name: "Palmares", against: "Brazil Portugis", text: "negara maroon hamba yang melarikan diri di Brazil, dimusnahkan 1694" },
  { key: 'nzinga', a: 1624, b: 1663, name: "Ratu Nzinga", against: 'Portugal', text: "Nzinga dari Ndongo dan Matamba menentang Portugal di Angola, 1620-an–1663" },
  { key: 'lizicheng', a: 1630, b: 1645, name: "Li Zicheng", against: "Ming", text: "pemberontak petani Li Zicheng menawan Beijing, 1644; maharaja Ming yang terakhir menggantung diri" },
  { key: 'shimabara', a: 1637, b: 1638, name: "Shimabara", against: "Tokugawa", text: "pemberontakan petani yang kebanyakannya beragama Kristian di Jepun, dihancurkan 1638" },
  { key: 'fronde', a: 1648, b: 1653, name: "Fronde", against: "mahkota Perancis", text: "bangsawan dan Parlement Paris menentang kerajaan Louis XIV yang masih muda" },
  { key: 'khmel', a: 1648, b: 1657, name: "Khmelnytsky", against: 'Poland–Lithuania', text: "pemberontakan Kosak Bohdan Khmelnytsky di Ukraine" },
  { key: 'razin', a: 1670, b: 1671, name: "Stenka Razin", against: "tsar", text: "Kosak dan petani bangkit di sepanjang Sungai Volga; Razin dihukum bunuh 1671" },
  { key: 'metacom', a: 1675, b: 1676, name: "Perang Metacom", against: "New England", text: "pemimpin Wampanoag Metacom (Raja Philip) menentang tanah jajahan Inggeris" },
  { key: 'pueblo', a: 1680, b: 1692, name: "Pemberontakan Pueblo", against: "New Mexico Sepanyol", text: "diketuai Popé, orang Pueblo menghalau orang Sepanyol, yang kembali pada 1692" },
  { key: 'maratha', a: 1674, b: 1707, name: "Maratha", against: "Mughal", text: "Shivaji dimahkotakan 1674; perang Aurangzeb di Deccan menghabiskan tenaga empayar hingga 1707" },
  { key: 'maroon', a: 1728, b: 1739, name: "Maroon Jamaica", against: "Jamaica Britain", text: "Perang Maroon Pertama berakhir dengan perjanjian yang mengiktiraf kampung Maroon" },
];
// external: rivalries and wars between states
export const WARS = [
  { key: 'chaldiran', a: 1514, b: 1515, name: "Chaldiran", text: "meriam Uthmaniyah menewaskan Safawi, 1514" },
  { key: 'ottsaf', a: 1532, b: 1555, name: "Perang Uthmaniyah–Safawi", text: "perang merebut Iraq dan Caucasus; Perdamaian Amasya, 1555" },
  { key: 'armada', a: 1585, b: 1604, name: "Perang Inggeris–Sepanyol", text: "Armada Sepanyol gagal, 1588" },
  { key: 'imjin', a: 1592, b: 1598, name: "Perang Imjin", text: "Toyotomi Hideyoshi menyerang Korea; Korea dan China zaman Ming menghalau Jepun" },
  { key: 'dutchpt', a: 1602, b: 1663, name: "Perang Belanda–Portugal", text: "VOC merampas pos Portugal dari Elmina ke Melaka dan Ceylon" },
  { key: 'thirty', a: 1618, b: 1648, name: "Perang Tiga Puluh Tahun", text: "perang agama dan dinasti Eropah, ditamatkan oleh Perdamaian Westphalia" },
  { key: 'ottsaf2', a: 1623, b: 1639, name: "Uthmaniyah–Safawi", text: "Perjanjian Zuhab, 1639, menetapkan sempadan yang hampir dengan garisan Iran–Iraq hari ini" },
  { key: 'qing', a: 1644, b: 1683, name: "Penaklukan Qing", text: "orang Manchu menawan Beijing, 1644, dan Taiwan, 1683" },
  { key: 'kandahar', a: 1649, b: 1653, name: "Mughal–Safawi", text: "perang Mughal–Safawi merebut Kandahar" },
  { key: 'anglodutch', a: 1652, b: 1674, name: "Perang Inggeris–Belanda", text: "tiga perang laut merebut perdagangan, 1652–1654, 1665–1667, 1672–1674" },
  { key: 'vienna', a: 1683, b: 1699, name: "Perang Turki Besar", text: "pengepungan Vienna oleh Uthmaniyah gagal, 1683; Hungary hilang, 1699" },
];
export const chalNow = y => { const on = [...REVOLTS, ...WARS].filter(e => e.a <= y && y <= e.b + 0.5); return on; };

// ---------- 4.7 social hierarchies: three states, each a stepped pyramid (rulers, the group used but held down, the many) ----------
export const HIER = { run: RUN };
export const PYRAMIDS = [
  { key: 'qing', name: "China Qing", tiers: [
    { name: "petani, tukang dan pedagang Han", short: "majoriti Han", pal: 'paper', n: 14 },
    { name: "sarjana-pegawai Han", short: "pegawai Han", pal: 'blue', n: 8 },
    { name: "maharaja Manchu dan panji-panji", short: "pemerintah Manchu", pal: 'red', n: 3 }] },
  { key: 'ottoman', name: "Empayar Uthmaniyah", tiers: [
    { name: "reaya: petani dan penduduk bandar yang membayar cukai", short: "reaya (pembayar cukai)", pal: 'paper', n: 14 },
    { name: "millet Kristian dan Yahudi: pedagang, jurubank, jurubahasa", short: "millet", pal: 'blue', n: 8 },
    { name: "sultan dan askeri: pegawai, janisari, ulama", short: "sultan dan askeri", pal: 'red', n: 3 }] },
  { key: 'spain', name: "Amerika Sepanyol", tiers: [
    { name: "Orang Asal, orang berketurunan campuran, hamba Afrika", short: "casta, indio, golongan hamba", pal: 'paper', n: 14 },
    { name: "criollo: orang Sepanyol yang lahir di benua Amerika", short: 'criollos', pal: 'blue', n: 8 },
    { name: "peninsulare: orang Sepanyol yang lahir di Sepanyol", short: 'peninsulares', pal: 'red', n: 3 }] },
];
export const tierU = (c, i) => { const u = frac(c / HIER.run); return smooth(0.03 + 0.1 * i, 0.12 + 0.1 * i, u) * (1 - smooth(0.93, 0.99, u)); };
// a climber: one of the middle tier steps toward the top and is turned back, four times a run
export const CLIMB = 10;
export const climbU = c => { const u = frac(c / CLIMB); return smooth(0.1, 0.45, u) * (1 - smooth(0.6, 0.9, u)); };
export const MANCHU = { share: "mungkin 2 peratus" };   // of Qing China's people: estimates vary

// ---------- 4.8 continuity and change: the Atlantic slave trade grows; the land empires endure ----------
// enslaved Africans embarked, by quarter century (SlaveVoyages estimates, legacy.slavevoyages.org)
export const EMBARKED = [[1501, 1525, 13363], [1526, 1550, 50762], [1551, 1575, 61007], [1576, 1600, 152373], [1601, 1625, 352844],
  [1626, 1650, 315050], [1651, 1675, 488065], [1676, 1700, 719675], [1701, 1725, 1088909], [1726, 1750, 1471725]];
export const EMBARKED_SUM = EMBARKED.reduce((a, r) => a + r[2], 0);
export const EMBARKED_ALL = 12521337;   // 1501–1875, the same estimates
// whole-trade totals by the flag of the carrying ship, 1501–1875 (same source)
export const FLAGS = [["Portugal dan Brazil", 5848266], ["Great Britain", 3259441], ['France', 1381404], ["Sepanyol dan Uruguay", 1061524], ["Belanda", 554336], ["Amerika Syarikat", 305326], ["Denmark dan Baltik", 111040]];
export const CC = { run: RUN, from: 1450, to: 1750 };
export const ccYear = c => CC.from + (CC.to - CC.from) * arc(frac(c / CC.run), 0.03, 0.82, 0.9);
export const embarkedIn = y => { const r = EMBARKED.find(([a, b]) => y >= a && y <= b + 0.999); return r || null; };
// the states and companies, as rows on the chart (founding and end, Britannica); kind: land (dark) or sea (blue)
export const DYNASTIES = [
  { name: "Empayar Uthmaniyah", a: 1299, b: 1922, kind: 'land' },
  { name: "Parsi Safawi", a: 1501, b: 1736, kind: 'land' },
  { name: "Empayar Mughal", a: 1526, b: 1857, kind: 'land' },
  { name: "Ming", a: 1368, b: 1644, kind: 'land' },
  { name: "Qing", a: 1644, b: 1912, kind: 'land' },
  { name: "Keshogunan Tokugawa", a: 1603, b: 1868, kind: 'land' },
  { name: "Estado da Índia Portugal", a: 1505, b: 1961, kind: 'sea' },
  { name: "Syarikat Hindia Timur Inggeris", a: 1600, b: 1874, kind: 'sea' },
  { name: "Syarikat Hindia Timur Belanda", a: 1602, b: 1799, kind: 'sea' },
];
