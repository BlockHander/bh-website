// Networks of exchange, c. 1200–1450: every date, number, name and route the pages, plates, readouts and questions use,
// and the clock of each scene. Pure functions; every loop closes on its scene's run (30 s each). Places are [lon, lat];
// routes are drawn through the towns named, a schematic of the main ways, not a survey. Sources are noted line by line
// (Britannica unless named); where historians disagree (tolls, populations, dates of founding) the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.78, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
const lerpYear = (c, run, y0, y1, a, b) => y0 + (y1 - y0) * arc(frac(c / run), a, b);
// great-circle distance, km, along a polyline of [lon, lat]
const R_EARTH = 6371;
const hav = ([a, b], [c, d]) => { const r = Math.PI / 180, x = Math.sin((d - b) * r / 2) ** 2 + Math.cos(b * r) * Math.cos(d * r) * Math.sin((c - a) * r / 2) ** 2; return 2 * R_EARTH * Math.asin(Math.sqrt(x)); };
export const pathKm = pts => pts.slice(1).reduce((s, p, i) => s + hav(pts[i], p), 0);

export const PERIOD = { from: 1200, to: 1450 };
export const RUN = 30;

// ---------- places: [lon, lat] ----------
export const PL = {
  changan: [108.9, 34.3], lanzhou: [103.8, 36.1], dunhuang: [94.7, 40.1], turfan: [89.2, 42.9], kucha: [82.96, 41.7], kashgar: [76.0, 39.5],
  samarkand: [67.0, 39.65], bukhara: [64.4, 39.8], merv: [62.2, 37.6], nishapur: [58.8, 36.2], rayy: [51.4, 35.6], tabriz: [46.3, 38.1],
  trebizond: [39.7, 41.0], constantinople: [28.98, 41.0], venice: [12.3, 45.4], caffa: [35.4, 45.0], tana: [39.4, 47.1], sarai: [47.5, 47.4],
  otrar: [68.3, 42.85], baghdad: [44.4, 33.3], aleppo: [37.2, 36.2], hangzhou: [120.15, 30.25], kaifeng: [114.3, 34.8], khanbaliq: [116.4, 39.9],
  karakorum: [102.8, 47.2], quanzhou: [118.6, 24.9], malacca: [102.25, 2.2], calicut: [75.78, 11.25], cambay: [72.6, 22.3], hormuz: [56.3, 27.1],
  aden: [45.0, 12.8], mogadishu: [45.34, 2.04], malindi: [40.1, -3.2], mombasa: [39.67, -4.05], kilwa: [39.5, -8.96], sofala: [34.8, -20.2],
  zimbabwe: [30.93, -20.27], cairo: [31.24, 30.04], alexandria: [29.9, 31.2], mecca: [39.83, 21.42], damascus: [36.3, 33.5],
  timbuktu: [-3.0, 16.77], gao: [0.05, 16.27], djenne: [-4.55, 13.9], niani: [-8.4, 11.4], walata: [-7.0, 17.3], taghaza: [-4.98, 23.6],
  sijilmasa: [-4.27, 31.28], fez: [-5.0, 34.03], tunis: [10.18, 36.8], tripoli: [13.18, 32.9], ghadames: [9.5, 30.13], tadmekka: [1.6, 18.6],
  tuat: [-0.28, 27.87], bilma: [12.9, 18.7], murzuk: [13.9, 25.9], kanem: [14.5, 13.5], tangier: [-5.8, 35.77], delhi: [77.2, 28.6],
  nanjing: [118.8, 32.06], bambuk: [-11.3, 13.6], bure: [-9.2, 11.6], lynn: [0.4, 52.75], jerusalem: [35.23, 31.78], rome: [12.5, 41.9],
};
const R = (...k) => k.map(x => Array.isArray(x) ? x : PL[x]);

// ---------- the three networks (cover; 2.1, 2.3, 2.4, 2.7) ----------
// net: silk (the Silk Roads), ocean (the Indian Ocean), sahara (the trans-Saharan routes)
export const NETS = {
  silk: { name: "las Rutas de la Seda", routes: [
    R('changan', 'lanzhou', 'dunhuang', 'turfan', 'kucha', 'kashgar', 'samarkand', 'bukhara', 'merv', 'nishapur', 'rayy', 'tabriz', 'trebizond', [33, 41.9], 'constantinople'),
    R('otrar', [60, 45.5], 'sarai', 'tana', 'caffa'),
    R('rayy', [48.5, 34.8], 'baghdad', 'aleppo'),
    R('constantinople', [26.2, 40.1], [24.3, 37.9], [21.6, 36.6], [19.5, 39.7], [17.2, 42.2], 'venice'),
  ] },
  ocean: { name: "el océano Índico", routes: [
    R('kilwa', 'mombasa', 'malindi', 'mogadishu', [51.2, 11.9], 'aden'),
    R('aden', [52, 14.6], [58.6, 20.6], [59, 23.6], 'hormuz'),
    R('aden', [55, 12.5], [65, 12.3], 'calicut'),
    R('calicut', [77, 7.2], [80.5, 5.4], [92, 6.2], [98.5, 5.3], 'malacca'),
    R('malacca', [105, 3], [108.6, 9.5], [110.4, 16], [114, 21.3], 'quanzhou'),
    R('aden', [43.3, 12.8], [40, 17], [37.3, 22.5], [34.5, 26.4], [32.6, 29.9]),
  ] },
  sahara: { name: "las rutas transaharianas", routes: [
    R('timbuktu', [-3.53, 18.9], 'taghaza', 'sijilmasa', 'fez'),
    R('gao', 'tadmekka', 'ghadames', 'tunis'),
    R('kanem', 'bilma', 'murzuk', 'tripoli'),
  ] },
};
export const SILK_KM = Math.round(pathKm(NETS.silk.routes[0]) / 100) * 100;   // Chang'an to Constantinople, along the drawn route
// the movers: on each network, caravans or ships per route, out and back, a trip per half run
export const MOVE = { trip: RUN / 2, camels: 3 };
export const tripU = (c, k) => frac(c / MOVE.trip + k);

// trading cities on the Silk Roads (2.1): the pins, and what each was
export const CITIES = [
  { key: 'changan', name: "Chang’an", what: "extremo oriental de las rutas terrestres" },
  { key: 'kaifeng', name: "Kaifeng", what: "capital de los Song del Norte, hasta 1127" },
  { key: 'hangzhou', name: "Hangzhou", what: "capital de los Song del Sur, 1138–1276" },
  { key: 'dunhuang', name: "Dunhuang", what: "oasis en el borde del Taklamakán; cuevas budistas" },
  { key: 'kashgar', name: "Kashgar", what: "oasis donde se encuentran las rutas que rodean el Taklamakán" },
  { key: 'samarkand', name: "Samarcanda", what: "ciudad comercial sogdiana; fabricación de papel; capital de Tamerlán desde 1370" },
  { key: 'bukhara', name: "Bujará", what: "saber islámico y comercio en Transoxiana" },
  { key: 'tabriz', name: "Tabriz", what: "capital y mercado del Ilcanato, finales de los 1200" },
  { key: 'baghdad', name: "Bagdad", what: "capital abasí, saqueada en 1258" },
  { key: 'constantinople', name: "Constantinopla", what: "capital bizantina en el Bósforo" },
  { key: 'caffa', name: "Caffa", what: "puerto genovés en Crimea" },
  { key: 'venice', name: "Venecia", what: "república mercantil italiana" },
];
// a caravanserai a day's travel apart (about 30–40 km): the figure stands one at each of these fractions of the main route
export const SERAI = { every: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9], km: '30–40' };
// goods each way on the Silk Roads (westbound: red loads; eastbound: blue)
export const SILK_GOODS = { west: ['silk', 'porcelain', 'paper', 'tea'], east: ['horses', 'silver', 'glass', "telas de lana y algodón"] };
// commercial practices (2.1): China's paper money and credit; Muslim and Italian banking (Britannica)
export const MONEY = { flying: "los años 800", jiaozi: 1024, yuanChao: 1260, medici: 1397, camelKg: '150–250' };

// ---------- 2.2 the Mongol Empire, conquered region by region (approximate; a schematic of control, not a survey) ----------
// kh: the khanate it fell to after the empire split (yuan, chagatai, ilkhanate, horde). Order matters: the first region
// that holds a tile claims it.
export const MON = { run: RUN, y0: 1200, y1: 1300, split: 1260, kublai: 1294 };
export const monYear = c => lerpYear(c, MON.run, MON.y0, MON.y1, 0.04, 0.8);
export const KHANATES = [
  { key: 'yuan', name: "Dinastía Yuan", capital: "Janbalic (Pekín)", ruled: "China, Mongolia, Corea (vasalla), Tíbet", end: "1368 (expulsados de China por los Ming)" },
  { key: 'chagatai', name: "Janato de Chagatai", capital: "Almaliq", ruled: "Asia Central", end: "se dividió en los años 1340; su parte oriental duró hasta los 1600" },
  { key: 'ilkhanate', name: "Ilcanato", capital: "Tabriz", ruled: "Persia, Irak, el Cáucaso, el oriente de Anatolia", end: "se desintegró después de 1335" },
  { key: 'horde', name: "Horda de Oro", capital: "Sarai", ruled: "la estepa occidental; los príncipes de la Rus le pagaban tributo", end: '1502' },
];
const C = (t, ...n) => n.includes(t.country);
export const MONGOL = [
  { name: "la patria de los mongoles", kh: 'yuan', d0: 1204, d1: 1206, seed: PL.karakorum, where: t => C(t, "Mongolia") || (C(t, 'Russia') && t.lat < 53 && t.lon > 88 && t.lon < 120) },
  { name: "el reino tangut de Xi Xia", kh: 'yuan', d0: 1209, d1: 1227, seed: [106.3, 38.5], where: t => C(t, 'China') && t.lon >= 96 && t.lon < 110 && t.lat >= 34 },
  { name: "los Jin del norte de China", kh: 'yuan', d0: 1211, d1: 1234, seed: PL.khanbaliq, where: t => C(t, 'China') && t.lon >= 110 && t.lat >= 33 },
  { name: "Qara Khitai", kh: 'chagatai', d0: 1218, d1: 1219, seed: [75.2, 42.75], where: t => (C(t, 'China') && t.lon < 96 && t.lat >= 35) || C(t, "Kirguistán") || (C(t, "Kazajistán") && t.lat < 46 && t.lon > 68) },
  { name: "Joresmia: Transoxiana", kh: 'chagatai', d0: 1219, d1: 1221, seed: PL.otrar, where: t => C(t, "Uzbekistán", "Tayikistán") || (C(t, "Kazajistán") && t.lat < 46) },
  { name: "Joresmia: Jorasán", kh: 'ilkhanate', d0: 1220, d1: 1222, seed: PL.merv, where: t => C(t, "Turkmenistán", "Afganistán") || (C(t, 'Iran') && t.lon >= 54) },
  { name: "Persia y el Cáucaso", kh: 'ilkhanate', d0: 1231, d1: 1240, seed: PL.tabriz, where: t => C(t, 'Iran', "Azerbaiyán", "Armenia", "Georgia") },
  { name: "Corea (vasalla)", kh: 'yuan', d0: 1231, d1: 1259, seed: [126.55, 37.97], where: t => C(t, "Corea del Norte", "Corea del Sur") },
  { name: "la estepa occidental y la Rus", kh: 'horde', d0: 1236, d1: 1241, seed: [49.1, 54.98], where: t => C(t, "Ucrania", "Kazajistán") || (C(t, 'Russia') && t.lat < 58 && t.lon > 30 && t.lon < 88) },
  { name: "Anatolia (los selyúcidas de Rum, vasallos)", kh: 'ilkhanate', d0: 1243, d1: 1244, seed: [39.5, 40.2], where: t => C(t, "Turquía") && t.lon >= 31 },
  { name: "Tíbet", kh: 'yuan', d0: 1247, d1: 1252, seed: [91.1, 29.65], where: t => C(t, 'China') && t.lon < 100 && t.lat < 35 && t.lat > 27.5 },
  { name: "Dali (Yunnan)", kh: 'yuan', d0: 1253, d1: 1254, seed: [100.2, 25.6], where: t => C(t, 'China') && t.lon < 106 && t.lat < 29 },
  { name: "Irak y Bagdad", kh: 'ilkhanate', d0: 1258, d1: 1259, seed: PL.baghdad, where: t => C(t, "Irak") },
  { name: "los Song del Sur", kh: 'yuan', d0: 1268, d1: 1279, seed: [112.1, 32.0], where: t => C(t, 'China') && t.lon >= 100 && t.lat < 34 },
];
export const monNow = y => { let r = null; for (const m of MONGOL) if (m.d0 <= y + 1e-6) r = m; return r; };
// states that held the Mongols off (blue), each from the year it did
export const RESIST = [
  { key: 'mamluk', name: "el Egipto y la Siria mamelucos", y: 1260, what: "vencieron en Ain Yalut, 1260", where: t => C(t, "Egipto", "Israel", "Palestina", "Líbano", "Jordania", "Siria") },
  { key: 'delhi', name: "el Sultanato de Delhi", y: 1206, what: "rechazó las invasiones mongolas, años 1290–1300", where: t => (C(t, 'India') && t.lat > 21.5) || C(t, "Pakistán") },
  { key: 'japan', name: "Japón", y: 1274, what: "las invasiones fracasaron, 1274 y 1281", where: t => C(t, "Japón") },
  { key: 'viet', name: "Đại Việt", y: 1258, what: "repelió las invasiones, 1258, 1285 y 1288", where: t => C(t, "Vietnam") && t.lat > 16 },
];
// the places that rise as the year reaches them (pal: red the Mongols' doing; blue a defeat of them)
export const MPLACES = [
  { key: 'karakorum', name: "Karakórum", y: 1220, lon: 102.8, lat: 47.2, pal: 'red', text: "capital mongola, fundada hacia 1220" },
  { key: 'zhongdu', name: "Zhongdu", y: 1215, lon: 116.4, lat: 39.9, pal: 'red', text: "cae la capital de los Jin (Pekín), 1215" },
  { key: 'samarkand', name: "Samarcanda", y: 1220, lon: 67.0, lat: 39.65, pal: 'red', text: "Bujará y Samarcanda tomadas, 1220" },
  { key: 'kyiv', name: "Kiev", y: 1240, lon: 30.5, lat: 50.45, pal: 'red', text: "saqueada, diciembre de 1240" },
  { key: 'baghdad', name: "Bagdad", y: 1258, lon: 44.4, lat: 33.3, pal: 'red', text: "saqueada por Hülegü, febrero de 1258; termina el califato abasí" },
  { key: 'ain-jalut', name: "Ain Yalut", y: 1260, lon: 35.35, lat: 32.55, pal: 'blue', text: "los mamelucos derrotan a los mongoles, septiembre de 1260" },
  { key: 'hakata-bay', name: "Bahía de Hakata", y: 1274, lon: 130.4, lat: 33.6, pal: 'blue', text: "las invasiones de Japón fracasan, 1274 y 1281" },
  { key: 'hangzhou', name: "Hangzhou", y: 1276, lon: 120.15, lat: 30.25, pal: 'red', text: "la capital de los Song se rinde, 1276" },
];
export const MON_FACTS = { area: "23–24 millones de km²", chinggis: 1206, died: 1227, legnica: 1241, yuan: 1271, song: 1279, maragha: 1259, ghazan: 1295, ming: 1368, paper: 1260 };

// ---------- 2.3 the Indian Ocean: a year of monsoons; ships out and back with them; Zheng He ----------
// The southwest monsoon blows from about June to September, the northeast from about December to March (NOAA, IMD).
// Month m runs 0–12 over the run; wind(m) > 0 blows from the southwest (toward India and China), < 0 from the northeast.
export const IND = { run: RUN };
export const month = c => 12 * frac(c / IND.run);
export const wind = c => Math.sin(TAU * (month(c) - 4) / 12);                   // +1 in July, −1 in January
export const sailU = c => (1 - Math.cos(TAU * (month(c) - 4) / 12)) / 2;       // 0 at the south-west end in April, 1 at the north-east end in October
export const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
export const windText = c => { const w = wind(c); return Math.abs(w) < 0.35 ? "los vientos cambian" : w > 0 ? "monzón del suroeste: los barcos zarpan hacia la India y China" : "monzón del noreste: los barcos zarpan hacia Arabia y África"; };
// the ships' routes, each from its south-west end to its north-east end; kind: dhow (one mast) or junk (three)
export const LANES = [
  { key: 'swahili', kind: 'dhow', from: "Kilwa", to: "Calicut", pts: R('kilwa', 'mombasa', 'malindi', [48, 2], [60, 7.5], 'calicut') },
  { key: 'arabia', kind: 'dhow', from: "Adén", to: "Cambay", pts: R('aden', [52, 14.6], [62, 18.5], [70.8, 21.2], 'cambay') },
  { key: 'bengal', kind: 'dhow', from: "Calicut", to: "Malaca", pts: R('calicut', [77, 7.2], [80.5, 5.4], [92, 6.2], [98.5, 5.3], 'malacca') },
  { key: 'china', kind: 'junk', from: "Malaca", to: "Quanzhou", pts: R('malacca', [105, 3], [108.6, 9.5], [110.4, 16], [114, 21.3], 'quanzhou') },
];
export const PORTS = [
  { key: 'kilwa', name: "Kilwa", what: "ciudad-estado suajili; el oro de Gran Zimbabue pasaba por ella" },
  { key: 'mombasa', name: "Mombasa", what: "puerto suajili" }, { key: 'mogadishu', name: "Mogadiscio", what: "puerto y sultanato somalí" },
  { key: 'aden', name: "Adén", what: "puerta de entrada al mar Rojo y a Egipto" }, { key: 'hormuz', name: "Ormuz", what: "puerto en una isla a la entrada del golfo Pérsico" },
  { key: 'cambay', name: "Cambay", what: "puerto de Guyarat para los textiles de algodón" }, { key: 'calicut', name: "Calicut", what: "puerto de la pimienta en la costa de Malabar" },
  { key: 'malacca', name: "Malaca", what: "sultanato en el estrecho, fundado hacia 1400" }, { key: 'quanzhou', name: "Quanzhou", what: "el gran puerto de China; allí vivían mercaderes musulmanes e hindúes" },
];
// Zheng He's seven voyages, 1405–1433 (Britannica; Mingshi for the first fleet: 62 large ships, about 27,800 men; other
// accounts give over 300 ships in all). The figure draws the route of the later voyages, and the branch to East Africa (1417–1419).
export const ZHENG = { y0: 1405, y1: 1433, voyages: 7, ships: 62, men: 27800,
  main: R('nanjing', [122, 30.5], [120.5, 26], [116, 22], [109.6, 13.8], [106.5, 5], 'malacca', [97.5, 5.8], [88, 6], [80.3, 5.7], [77, 7.2], 'calicut', [66, 18], [60, 23], 'hormuz'),
  africa: R('calicut', [62, 8], [52, 3.8], 'mogadishu', 'malindi') };
export const ZH = { start: 0.06, main: 0.5, africa: 0.18, wipe: [0.9, 0.98] };
export const zhMain = c => smooth(ZH.start, ZH.start + ZH.main, frac(c / IND.run));
export const zhAfrica = c => smooth(ZH.start + ZH.main, ZH.start + ZH.main + ZH.africa, frac(c / IND.run));
export const zhWipe = c => smooth(...ZH.wipe, frac(c / IND.run));
// the states that grew with the trade (dark): Swahili coast, Gujarat, Malacca
export const SWAHILI_COAST = R('mogadishu', 'malindi', 'mombasa', [39.2, -6.16], 'kilwa', 'sofala');
export const STATES = { gujarat: 1407, malacca: 1400, zimbabwe: '1200–1450', zimPop: "10,000 o más" };

// ---------- 2.4 the trans-Saharan trade: Mali growing, caravans each way, Mansa Musa's hajj ----------
// the year runs to the hajj (1324), holds there while the hajj draws, then runs on to Ibn Battuta's visit and 1360
export const SAH = { run: RUN, y0: 1220, hajj: 1324, y1: 1360 };
export const sahYear = c => { const u = frac(c / SAH.run);
  return SAH.y0 + ((SAH.hajj - SAH.y0) * smooth(0.04, 0.4, u) + smooth(0.4, 0.72, u) + (SAH.y1 - SAH.hajj - 1) * smooth(0.72, 0.85, u)) * (1 - smooth(0.9, 1, u)); };
// Mali at its height, about 1350 (approximate), spreading from Niani after Sundiata's victory at Kirina (c. 1235)
export const MALI = { kirina: 1235, peak: 1340, seed: PL.niani,
  poly: [[-17.3, 14.8], [-16.6, 12.3], [-13.5, 11.2], [-11, 9.3], [-8, 8.8], [-5.5, 10], [-3.5, 11], [-1, 12.6], [1.2, 13.6], [2.6, 15.5], [1.8, 17.4], [-1, 18.2], [-4, 19.2], [-7, 18.4], [-10, 17.6], [-13.5, 17], [-16.4, 16.5]] };
export const MUSA = { reign: "c. 1312–1337", hajj: 1324, back: 1325, mosque: 1327, route: R('niani', 'walata', 'tuat', [12, 28.3], [22, 29.6], 'cairo', [33.6, 28.4], [36.6, 25.3], 'mecca') };
export const MUSA_T = { start: 0.42, grow: 0.28, wipe: [0.9, 0.97] };   // the hajj draws while the year holds at 1324–1325
export const musaU = c => smooth(MUSA_T.start, MUSA_T.start + MUSA_T.grow, frac(c / SAH.run));
export const musaWipe = c => smooth(...MUSA_T.wipe, frac(c / SAH.run));
export const TRADE = { north: ['gold', 'ivory', "personas esclavizadas", "nueces de cola"], south: ['salt', 'copper', 'horses', 'cloth', 'books'] };
export const STOWNS = [
  { key: 'timbuktu', name: "Tombuctú", what: "puerto del Níger y centro del saber islámico" }, { key: 'gao', name: "Gao", what: "ciudad del Níger, bajo Malí desde cerca de 1325" },
  { key: 'djenne', name: "Djenné", what: "mercado del delta interior del Níger" }, { key: 'niani', name: "Niani", what: "se cree que fue la capital de Malí (su ubicación se discute)" },
  { key: 'walata', name: "Walata", what: "término del camino en el borde del desierto" }, { key: 'sijilmasa', name: "Sijilmasa", what: "término norte, Marruecos" },
  { key: 'fez', name: "Fez", what: "capital de los benimerines" }, { key: 'tunis', name: "Túnez", what: "capital de los hafsíes" }, { key: 'tripoli', name: "Trípoli", what: 'port' },
  { key: 'cairo', name: "El Cairo", what: "capital de los mamelucos" }, { key: 'mecca', name: "La Meca", what: "meta del hach" },
];
export const IBN_MALI = { y: 1352, back: 1353 };

// ---------- 2.5 travellers: Ibn Battuta, Marco Polo, Margery Kempe (Britannica; routes simplified) ----------
// each stop: [lon, lat, year, place]; the traveller rides his route in his own slot of the run
export const TRAV = [
  { key: 'ibn', who: "Ibn Battuta", pal: 'red', years: '1325–1354', from: "Tánger", km: "unos 120,000 km (las estimaciones varían)", book: "la Rihla, dictada a Ibn Yuzayy, 1355",
    stops: [[-5.8, 35.77, 1325, "Tánger"], [10.18, 36.8, 1325, "Túnez"], [31.24, 30.04, 1326, "El Cairo"], [36.3, 33.5, 1326, "Damasco"], [39.83, 21.42, 1326, "La Meca"],
      [44.4, 33.3, 1327, "Bagdad"], [45.0, 12.8, 1330, "Adén"], [45.34, 2.04, 1331, "Mogadiscio"], [39.5, -8.96, 1331, "Kilwa"], [56.3, 27.1, 1332, "Ormuz"],
      [28.98, 41.0, 1332, "Constantinopla"], [47.5, 47.4, 1333, "Sarai"], [67.0, 39.65, 1333, "Samarcanda"], [77.2, 28.6, 1334, "Delhi"], [75.78, 11.25, 1342, "Calicut"],
      [73.5, 4.2, 1343, "las Maldivas"], [91.8, 22.3, 1345, "Bengala"], [97.1, 5.2, 1345, "Sumatra"], [118.6, 24.9, 1345, "Quanzhou"],
      [97.1, 5.2, 1347, "Sumatra"], [75.78, 11.25, 1347, "Calicut"], [56.3, 27.1, 1347, "Ormuz"], [36.3, 33.5, 1348, "Damasco"], [-5.0, 34.03, 1349, "Fez"],
      [-4.98, 23.6, 1352, "Taghaza"], [-8.4, 11.4, 1352, "Malí"], [-3.0, 16.77, 1353, "Tombuctú"], [-5.0, 34.03, 1354, "Fez"]] },
  { key: 'polo', who: "Marco Polo", pal: 'blue', years: '1271–1295', from: "Venecia", book: "su Libro de las maravillas, contado a Rustichello de Pisa en una cárcel de Génova, hacia 1298",
    stops: [[12.3, 45.4, 1271, "Venecia"], [35.07, 32.93, 1271, "Acre"], [46.3, 38.1, 1272, "Tabriz"], [56.3, 27.1, 1272, "Ormuz"], [66.9, 36.76, 1273, "Balj"],
      [76.0, 39.5, 1274, "Kashgar"], [94.7, 40.1, 1274, "Dunhuang"], [116.2, 42.36, 1275, "Shangdu"], [116.4, 39.9, 1276, "Janbalic"], [118.6, 24.9, 1291, "Quanzhou"],
      [109.2, 13.8, 1292, "Champa"], [97.1, 5.2, 1292, "Sumatra"], [80.0, 7.0, 1293, "Sri Lanka"], [56.3, 27.1, 1293, "Ormuz"], [46.3, 38.1, 1294, "Tabriz"],
      [39.7, 41.0, 1295, "Trebisonda"], [28.98, 41.0, 1295, "Constantinopla"], [12.3, 45.4, 1295, "Venecia"]] },
  { key: 'kempe', who: "Margery Kempe", pal: 'dark', years: '1413–1415', from: "King’s Lynn", book: "El libro de Margery Kempe, dictado en los años 1430",
    stops: [[0.4, 52.75, 1413, "King’s Lynn"], [9.17, 47.66, 1413, "Constanza"], [12.3, 45.4, 1414, "Venecia"], [34.75, 32.05, 1414, "Jafa"], [35.23, 31.78, 1414, "Jerusalén"],
      [12.3, 45.4, 1414, "Venecia"], [12.6, 43.07, 1414, "Asís"], [12.5, 41.9, 1414, "Roma"], [0.4, 52.75, 1415, "King’s Lynn"]] },
];
TRAV.forEach(t => { t.pts = t.stops.map(s => [s[0], s[1]]); });
export const TRAV_T = { start: 0.03, step: 0.28, grow: 0.25, wipe: [0.9, 0.97] };
export const travU = (c, i) => { const s = TRAV_T.start + TRAV_T.step * i; return smooth(s, s + TRAV_T.grow, frac(c / RUN)); };
export const travWipe = c => smooth(...TRAV_T.wipe, frac(c / RUN));
// the stop a traveller has reached at u ∈ [0, 1] (stops evenly along the route's points)
export const stopAt = (t, u) => t.stops[Math.min(t.stops.length - 1, Math.floor(u * (t.stops.length - 1) + 1e-6))];
export const travNow = c => { const u = frac(c / RUN); let k = 0; TRAV.forEach((t, i) => { if (u >= TRAV_T.start + TRAV_T.step * i) k = i; }); return { t: TRAV[k], s: stopAt(TRAV[k], travU(c, k)) }; };

// ---------- 2.6 the Black Death, region by region, and crops on the move ----------
// Dates: Benedictow (2004) and Britannica; the origin near Lake Issyk-Kul, Kyrgyzstan, 1338–1339 (Spyrou et al., Nature, 2022).
// Whether the same plague struck China and India then is debated, so the figure leaves them out.
export const PLAGUE = { run: RUN, y0: 1336, y1: 1354, caffa: 1346, messina: 1347, europe: "entre un tercio y la mitad (algunas estimaciones llegan al 60%)", egypt: "cerca de un tercio" };
export const plagueYear = c => lerpYear(c, PLAGUE.run, PLAGUE.y0, PLAGUE.y1, 0.04, 0.8);
export const SPREAD = [
  { name: "cerca del lago Issyk-Kul", d0: 1338, d1: 1340, seed: [75.5, 42.6], where: t => C(t, "Kirguistán") || (C(t, "Kazajistán") && t.lat < 46 && t.lon > 66) },
  { name: "el bajo Volga (la Horda de Oro)", d0: 1345, d1: 1346.5, seed: PL.sarai, where: t => C(t, "Kazajistán") || (C(t, 'Russia') && t.lat < 52 && t.lon > 38 && t.lon < 60) },
  { name: "Caffa, en Crimea", d0: 1346, d1: 1346.6, seed: PL.caffa, where: t => C(t, "Ucrania") && t.lat < 46.4 },
  { name: "Constantinopla y los Balcanes", d0: 1347, d1: 1348.5, seed: PL.constantinople, where: t => C(t, "Turquía", "Grecia", "Bulgaria", "Macedonia", "Albania", "Serbia", "Montenegro", "Kosovo", "Bosnia y Herz.", "Chipre", "Rumania", "Moldavia") },
  { name: "Sicilia e Italia", d0: 1347.8, d1: 1348.7, seed: [15.55, 38.19], where: t => C(t, "Italia", "Eslovenia", "Croacia") },
  { name: "Egipto", d0: 1347.8, d1: 1349, seed: PL.alexandria, where: t => C(t, "Egipto") || (C(t, "Libia") && t.lon > 20 && t.lat > 29) },
  { name: "Francia", d0: 1347.9, d1: 1349, seed: [5.37, 43.3], where: t => C(t, "Francia", "Suiza", "Bélgica", "Luxemburgo") },
  { name: "Siria, Palestina e Irak", d0: 1348, d1: 1349.5, seed: [34.45, 31.5], where: t => C(t, "Israel", "Palestina", "Líbano", "Siria", "Jordania", "Irak") },
  { name: "España y Portugal", d0: 1348, d1: 1349.3, seed: [2.65, 39.57], where: t => C(t, "España", "Portugal") },
  { name: "Norte de África", d0: 1348, d1: 1349.5, seed: PL.tunis, where: t => (C(t, "Túnez")) || (C(t, "Argelia") && t.lat > 33.5) || (C(t, "Libia") && t.lat > 30.5) || (C(t, "Marruecos") && t.lat > 31) },
  { name: "Inglaterra e Irlanda", d0: 1348.5, d1: 1350, seed: [-2.46, 50.6], where: t => C(t, 'United Kingdom', "Irlanda") },
  { name: "Alemania y Europa central", d0: 1348.5, d1: 1350.5, seed: [11, 47.5], where: t => C(t, "Alemania", "Austria", "Chequia", "Hungría", "Eslovaquia", "Países Bajos", "Dinamarca") },
  { name: "La Meca", d0: 1349, d1: 1349.5, seed: PL.mecca, where: t => C(t, "Arabia Saudita") && t.lon < 42 && t.lat > 19 },
  { name: "Noruega y Suecia", d0: 1349.3, d1: 1350.5, seed: [5.32, 60.39], where: t => C(t, "Noruega", "Suecia") },
  { name: "Polonia, el Báltico y la Rus", d0: 1350.5, d1: 1353.5, seed: [28.3, 57.8], where: t => C(t, "Polonia", "Lituania", "Letonia", "Estonia", "Bielorrusia", "Finlandia", "Ucrania") || (C(t, 'Russia') && t.lat >= 52 && t.lon < 45) },
];
export const spreadNow = y => { let r = null; for (const s of SPREAD) if (s.d0 <= y + 1e-6) r = s; return r; };
// crops that moved along the same routes (blue), drawn growing in turn over the run
export const CROPS = [
  { key: 'champa', name: "arroz de Champa", what: "de Champa (Vietnam) a la China de los Song; resistente a la sequía, de maduración rápida, dos cosechas al año", y: 1012,
    pts: R([108.6, 13.8], [109.8, 16.5], [109.6, 19.6], [113, 21.8], [117, 23.6], [119.3, 26.1], [119.6, 29.5], [118.8, 32.06]) },
  { key: 'banana', name: "plátanos", what: "del sudeste de Asia, a través del océano Índico, a África Oriental y luego tierra adentro", y: null,
    pts: R([104, -3], [92, -6], [75, -9], [58, -13.5], [47.8, -15.2], [41.5, -11], [39.3, -6.8], [34, -4], [30, -1.5]) },
  { key: 'citrus', name: 'citrus', what: "naranjas agrias, limones y limas, llevados al oeste por agricultores y comerciantes musulmanes a Sicilia y al-Ándalus", y: null,
    pts: R([73, 22.5], [61, 25.5], [53, 31], [44.4, 33.3], [36.3, 33.5], [30.5, 30.6], [20, 32.2], [10.18, 36.8], [13.4, 37.6], [3, 37.2], [-4.8, 37.9]) },
];
export const CROP_T = { start: 0.05, step: 0.24, grow: 0.2, wipe: [0.9, 0.97] };
export const cropU = (c, i) => { const s = CROP_T.start + CROP_T.step * i; return smooth(s, s + CROP_T.grow, frac(c / RUN)); };
export const cropWipe = c => smooth(...CROP_T.wipe, frac(c / RUN));
export const CHAMPA = { y: 1012, emperor: "Zhenzong", chinaPop: "100 millones" };

// ---------- 2.7 the period on one strip, coloured by network ----------
// net: mon (the Mongols and the Silk Roads, red), ocean (blue), sahara (dark), cul (travel, plague and ideas, ink)
export const TIME = { run: RUN, from: 1200, to: 1450 };
export const timeYear = c => lerpYear(c, TIME.run, TIME.from, TIME.to, 0.03, 0.85);
export const EVENTS = [
  { y: 1206, net: 'mon', short: "Gengis Kan", text: "Temujin es proclamado Gengis Kan de los mongoles" },
  { y: 1220, net: 'mon', short: "Samarcanda", text: "los mongoles toman Bujará y Samarcanda" },
  { y: 1235, net: 'sahara', short: "Kirina", text: "Sundiata Keita vence en Kirina; surge el Imperio de Malí (c. 1235)" },
  { y: 1240, net: 'mon', short: "Kiev", text: "los mongoles saquean Kiev" },
  { y: 1258, net: 'mon', short: "Bagdad", text: "Hülegü saquea Bagdad; termina el califato abasí" },
  { y: 1260, net: 'mon', short: "Ain Yalut", text: "los mamelucos derrotan a los mongoles en Ain Yalut" },
  { y: 1271, net: 'mon', short: "Yuan", text: "Kublai Kan proclama la dinastía Yuan" },
  { y: 1279, net: 'mon', short: "caen los Song", text: "los Yuan completan la conquista de los Song del Sur" },
  { y: 1295, net: 'cul', short: "Polo regresa", text: "Marco Polo vuelve a Venecia" },
  { y: 1324, net: 'sahara', short: "Mansa Musa", text: "Mansa Musa de Malí pasa por El Cairo en su hach" },
  { y: 1325, net: 'cul', short: "Ibn Battuta", text: "Ibn Battuta sale de Tánger; viaja hasta 1354" },
  { y: 1347, net: 'cul', short: "Peste negra", text: "la peste llega a Constantinopla y al Mediterráneo" },
  { y: 1368, net: 'mon', short: "Ming", text: "los Ming expulsan a los Yuan de China" },
  { y: 1400, net: 'ocean', short: "Malaca", text: "Se funda Malaca (c. 1400)" },
  { y: 1405, net: 'ocean', short: "Zheng He", text: "el primero de los siete viajes de Zheng He" },
  { y: 1413, net: 'cul', short: "Kempe", text: "Margery Kempe parte hacia Jerusalén" },
  { y: 1433, net: 'ocean', short: "fin de los viajes", text: "regresa el último viaje de Zheng He; los Ming ponen fin a los viajes" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1250, b: 1350, name: "la Pax Mongolica (aprox.)", net: 'mon' }, { a: 1235, b: 1450, name: "el Imperio de Malí", net: 'sahara' },
  { a: 1346, b: 1353, name: "la peste negra", net: 'cul' }, { a: 1405, b: 1433, name: "los viajes de Zheng He", net: 'ocean' },
];
// the comparison (2.7): the three networks, row by row
export const COMPARE = [
  { row: "transportado por", silk: "caravanas de camellos y caballos", ocean: "dhows y juncos, con los vientos monzónicos", sahara: "caravanas de camellos" },
  { row: 'technology', silk: "caravasares, papel moneda, letras de cambio", ocean: "brújula, astrolabio, velas latinas, juncos con timón y mamparos", sahara: "la silla de camello" },
  { row: 'goods', silk: "seda, porcelana, caballos, plata", ocean: "textiles, especias, porcelana, oro, marfil, madera, arroz", sahara: "oro, sal, marfil, personas esclavizadas" },
  { row: "estados que crecieron", silk: "los janatos mongoles; Venecia y Génova", ocean: "las ciudades-estado suajilis, Guyarat, Malaca", sahara: "Malí (después Songhai)" },
  { row: "lo que se difundió", silk: "budismo, islam, papel, pólvora, la peste", ocean: "islam, hinduismo y budismo, diásporas de mercaderes", sahara: "el islam y el saber árabe" },
];
export const NET_PAL = { mon: 'red', silk: 'red', ocean: 'blue', sahara: 'dark', cul: 'ink' };
