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
  silk: { name: "as Rotas da Seda", routes: [
    R('changan', 'lanzhou', 'dunhuang', 'turfan', 'kucha', 'kashgar', 'samarkand', 'bukhara', 'merv', 'nishapur', 'rayy', 'tabriz', 'trebizond', [33, 41.9], 'constantinople'),
    R('otrar', [60, 45.5], 'sarai', 'tana', 'caffa'),
    R('rayy', [48.5, 34.8], 'baghdad', 'aleppo'),
    R('constantinople', [26.2, 40.1], [24.3, 37.9], [21.6, 36.6], [19.5, 39.7], [17.2, 42.2], 'venice'),
  ] },
  ocean: { name: "o oceano Índico", routes: [
    R('kilwa', 'mombasa', 'malindi', 'mogadishu', [51.2, 11.9], 'aden'),
    R('aden', [52, 14.6], [58.6, 20.6], [59, 23.6], 'hormuz'),
    R('aden', [55, 12.5], [65, 12.3], 'calicut'),
    R('calicut', [77, 7.2], [80.5, 5.4], [92, 6.2], [98.5, 5.3], 'malacca'),
    R('malacca', [105, 3], [108.6, 9.5], [110.4, 16], [114, 21.3], 'quanzhou'),
    R('aden', [43.3, 12.8], [40, 17], [37.3, 22.5], [34.5, 26.4], [32.6, 29.9]),
  ] },
  sahara: { name: "as rotas transaarianas", routes: [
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
  { key: 'changan', name: "Chang’an", what: "extremo oriental das rotas terrestres" },
  { key: 'kaifeng', name: "Kaifeng", what: "capital da dinastia Song do Norte, até 1127" },
  { key: 'hangzhou', name: "Hangzhou", what: "capital da dinastia Song do Sul, 1138–1276" },
  { key: 'dunhuang', name: "Dunhuang", what: "oásis na borda do Taklamakan; grutas budistas" },
  { key: 'kashgar', name: "Kashgar", what: "oásis onde se encontram as rotas que contornam o Taklamakan" },
  { key: 'samarkand', name: "Samarcanda", what: "cidade comercial sogdiana; fabricação de papel; capital de Tamerlão a partir de 1370" },
  { key: 'bukhara', name: "Bucara", what: "ensino islâmico e comércio na Transoxiana" },
  { key: 'tabriz', name: "Tabriz", what: "capital e mercado do Ilcanato, final dos anos 1200" },
  { key: 'baghdad', name: "Bagdá", what: "capital abássida, saqueada em 1258" },
  { key: 'constantinople', name: "Constantinopla", what: "capital bizantina no Bósforo" },
  { key: 'caffa', name: "Caffa", what: "porto genovês na Crimeia" },
  { key: 'venice', name: "Veneza", what: "república mercantil italiana" },
];
// a caravanserai a day's travel apart (about 30–40 km): the figure stands one at each of these fractions of the main route
export const SERAI = { every: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9], km: '30–40' };
// goods each way on the Silk Roads (westbound: red loads; eastbound: blue)
export const SILK_GOODS = { west: ['silk', 'porcelain', 'paper', 'tea'], east: ['horses', 'silver', 'glass', "tecidos de lã e algodão"] };
// commercial practices (2.1): China's paper money and credit; Muslim and Italian banking (Britannica)
export const MONEY = { flying: "os anos 800", jiaozi: 1024, yuanChao: 1260, medici: 1397, camelKg: '150–250' };

// ---------- 2.2 the Mongol Empire, conquered region by region (approximate; a schematic of control, not a survey) ----------
// kh: the khanate it fell to after the empire split (yuan, chagatai, ilkhanate, horde). Order matters: the first region
// that holds a tile claims it.
export const MON = { run: RUN, y0: 1200, y1: 1300, split: 1260, kublai: 1294 };
export const monYear = c => lerpYear(c, MON.run, MON.y0, MON.y1, 0.04, 0.8);
export const KHANATES = [
  { key: 'yuan', name: "Dinastia Yuan", capital: "Khanbaliq (Pequim)", ruled: "China, Mongólia, Coreia (vassala), Tibete", end: "1368 (expulsa da China pelos Ming)" },
  { key: 'chagatai', name: "Canato de Chagatai", capital: "Almaliq", ruled: "Ásia Central", end: "dividiu-se nos anos 1340; sua parte oriental durou até os anos 1600" },
  { key: 'ilkhanate', name: "Ilcanato", capital: "Tabriz", ruled: "Pérsia, Iraque, Cáucaso, leste da Anatólia", end: "desintegrou-se depois de 1335" },
  { key: 'horde', name: "Horda Dourada", capital: "Sarai", ruled: "a estepe ocidental; os príncipes da Rus’ lhe pagavam tributo", end: '1502' },
];
const C = (t, ...n) => n.includes(t.country);
export const MONGOL = [
  { name: "a terra natal dos mongóis", kh: 'yuan', d0: 1204, d1: 1206, seed: PL.karakorum, where: t => C(t, "Mongólia") || (C(t, 'Russia') && t.lat < 53 && t.lon > 88 && t.lon < 120) },
  { name: "o reino tangute de Xi Xia", kh: 'yuan', d0: 1209, d1: 1227, seed: [106.3, 38.5], where: t => C(t, 'China') && t.lon >= 96 && t.lon < 110 && t.lat >= 34 },
  { name: "os Jin do norte da China", kh: 'yuan', d0: 1211, d1: 1234, seed: PL.khanbaliq, where: t => C(t, 'China') && t.lon >= 110 && t.lat >= 33 },
  { name: "Kara Khitai", kh: 'chagatai', d0: 1218, d1: 1219, seed: [75.2, 42.75], where: t => (C(t, 'China') && t.lon < 96 && t.lat >= 35) || C(t, "Quirguistão") || (C(t, "Cazaquistão") && t.lat < 46 && t.lon > 68) },
  { name: "Corásmia: Transoxiana", kh: 'chagatai', d0: 1219, d1: 1221, seed: PL.otrar, where: t => C(t, "Uzbequistão", "Tajiquistão") || (C(t, "Cazaquistão") && t.lat < 46) },
  { name: "Corásmia: Coraçane", kh: 'ilkhanate', d0: 1220, d1: 1222, seed: PL.merv, where: t => C(t, "Turcomenistão", "Afeganistão") || (C(t, 'Iran') && t.lon >= 54) },
  { name: "Pérsia e Cáucaso", kh: 'ilkhanate', d0: 1231, d1: 1240, seed: PL.tabriz, where: t => C(t, 'Iran', "Azerbaijão", "Armênia", "Geórgia") },
  { name: "Coreia (vassala)", kh: 'yuan', d0: 1231, d1: 1259, seed: [126.55, 37.97], where: t => C(t, "Coreia do Norte", "Coreia do Sul") },
  { name: "a estepe ocidental e a Rus’", kh: 'horde', d0: 1236, d1: 1241, seed: [49.1, 54.98], where: t => C(t, "Ucrânia", "Cazaquistão") || (C(t, 'Russia') && t.lat < 58 && t.lon > 30 && t.lon < 88) },
  { name: "Anatólia (os seljúcidas de Rum, vassalos)", kh: 'ilkhanate', d0: 1243, d1: 1244, seed: [39.5, 40.2], where: t => C(t, "Turquia") && t.lon >= 31 },
  { name: "Tibete", kh: 'yuan', d0: 1247, d1: 1252, seed: [91.1, 29.65], where: t => C(t, 'China') && t.lon < 100 && t.lat < 35 && t.lat > 27.5 },
  { name: "Dali (Yunnan)", kh: 'yuan', d0: 1253, d1: 1254, seed: [100.2, 25.6], where: t => C(t, 'China') && t.lon < 106 && t.lat < 29 },
  { name: "Iraque e Bagdá", kh: 'ilkhanate', d0: 1258, d1: 1259, seed: PL.baghdad, where: t => C(t, "Iraque") },
  { name: "os Song do Sul", kh: 'yuan', d0: 1268, d1: 1279, seed: [112.1, 32.0], where: t => C(t, 'China') && t.lon >= 100 && t.lat < 34 },
];
export const monNow = y => { let r = null; for (const m of MONGOL) if (m.d0 <= y + 1e-6) r = m; return r; };
// states that held the Mongols off (blue), each from the year it did
export const RESIST = [
  { key: 'mamluk', name: "Egito e Síria mamelucos", y: 1260, what: "venceram em Ain Jalut, 1260", where: t => C(t, "Egito", "Israel", "Palestina", "Líbano", "Jordânia", "Síria") },
  { key: 'delhi', name: "o Sultanato de Délhi", y: 1206, what: "repeliu as invasões mongóis, anos 1290 a 1300", where: t => (C(t, 'India') && t.lat > 21.5) || C(t, "Paquistão") },
  { key: 'japan', name: "Japão", y: 1274, what: "invasões fracassaram, 1274 e 1281", where: t => C(t, "Japão") },
  { key: 'viet', name: "Đại Việt", y: 1258, what: "repeliu invasões, 1258, 1285 e 1288", where: t => C(t, "Vietnã") && t.lat > 16 },
];
// the places that rise as the year reaches them (pal: red the Mongols' doing; blue a defeat of them)
export const MPLACES = [
  { key: 'karakorum', name: "Caracórum", y: 1220, lon: 102.8, lat: 47.2, pal: 'red', text: "capital mongol, fundada por volta de 1220" },
  { key: 'zhongdu', name: "Zhongdu", y: 1215, lon: 116.4, lat: 39.9, pal: 'red', text: "a capital Jin (Pequim) cai, 1215" },
  { key: 'samarkand', name: "Samarcanda", y: 1220, lon: 67.0, lat: 39.65, pal: 'red', text: "Bucara e Samarcanda tomadas, 1220" },
  { key: 'kyiv', name: "Kiev", y: 1240, lon: 30.5, lat: 50.45, pal: 'red', text: "saqueada em dezembro de 1240" },
  { key: 'baghdad', name: "Bagdá", y: 1258, lon: 44.4, lat: 33.3, pal: 'red', text: "saqueada por Hulagu em fevereiro de 1258; o califado abássida chega ao fim" },
  { key: 'ain-jalut', name: "Ain Jalut", y: 1260, lon: 35.35, lat: 32.55, pal: 'blue', text: "os mamelucos derrotam os mongóis em setembro de 1260" },
  { key: 'hakata-bay', name: "Baía de Hakata", y: 1274, lon: 130.4, lat: 33.6, pal: 'blue', text: "as invasões do Japão fracassam, 1274 e 1281" },
  { key: 'hangzhou', name: "Hangzhou", y: 1276, lon: 120.15, lat: 30.25, pal: 'red', text: "a capital Song se rende, 1276" },
];
export const MON_FACTS = { area: "23–24 milhões de km²", chinggis: 1206, died: 1227, legnica: 1241, yuan: 1271, song: 1279, maragha: 1259, ghazan: 1295, ming: 1368, paper: 1260 };

// ---------- 2.3 the Indian Ocean: a year of monsoons; ships out and back with them; Zheng He ----------
// The southwest monsoon blows from about June to September, the northeast from about December to March (NOAA, IMD).
// Month m runs 0–12 over the run; wind(m) > 0 blows from the southwest (toward India and China), < 0 from the northeast.
export const IND = { run: RUN };
export const month = c => 12 * frac(c / IND.run);
export const wind = c => Math.sin(TAU * (month(c) - 4) / 12);                   // +1 in July, −1 in January
export const sailU = c => (1 - Math.cos(TAU * (month(c) - 4) / 12)) / 2;       // 0 at the south-west end in April, 1 at the north-east end in October
export const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
export const windText = c => { const w = wind(c); return Math.abs(w) < 0.35 ? "os ventos mudam" : w > 0 ? "monção de sudoeste: os navios partem para a Índia e a China" : "monção de nordeste: os navios partem para a Arábia e a África"; };
// the ships' routes, each from its south-west end to its north-east end; kind: dhow (one mast) or junk (three)
export const LANES = [
  { key: 'swahili', kind: 'dhow', from: "Kilwa", to: "Calicute", pts: R('kilwa', 'mombasa', 'malindi', [48, 2], [60, 7.5], 'calicut') },
  { key: 'arabia', kind: 'dhow', from: "Áden", to: "Cambaia", pts: R('aden', [52, 14.6], [62, 18.5], [70.8, 21.2], 'cambay') },
  { key: 'bengal', kind: 'dhow', from: "Calicute", to: "Malaca", pts: R('calicut', [77, 7.2], [80.5, 5.4], [92, 6.2], [98.5, 5.3], 'malacca') },
  { key: 'china', kind: 'junk', from: "Malaca", to: "Quanzhou", pts: R('malacca', [105, 3], [108.6, 9.5], [110.4, 16], [114, 21.3], 'quanzhou') },
];
export const PORTS = [
  { key: 'kilwa', name: "Kilwa", what: "cidade-Estado suaíli; o ouro do Grande Zimbábue passava por ela" },
  { key: 'mombasa', name: "Mombaça", what: "porto suaíli" }, { key: 'mogadishu', name: "Mogadíscio", what: "porto e sultanato somali" },
  { key: 'aden', name: "Áden", what: "porta de entrada para o mar Vermelho e o Egito" }, { key: 'hormuz', name: "Ormuz", what: "porto insular na entrada do golfo Pérsico" },
  { key: 'cambay', name: "Cambaia", what: "porto do Guzerate para tecidos de algodão" }, { key: 'calicut', name: "Calicute", what: "porto da pimenta na costa do Malabar" },
  { key: 'malacca', name: "Malaca", what: "sultanato no estreito, fundado por volta de 1400" }, { key: 'quanzhou', name: "Quanzhou", what: "o grande porto da China; mercadores muçulmanos e hindus viviam ali" },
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
export const STATES = { gujarat: 1407, malacca: 1400, zimbabwe: '1200–1450', zimPop: "10,000 ou mais" };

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
export const TRADE = { north: ['gold', 'ivory', "pessoas escravizadas", "nozes de cola"], south: ['salt', 'copper', 'horses', 'cloth', 'books'] };
export const STOWNS = [
  { key: 'timbuktu', name: "Tombuctu", what: "porto no Níger e centro do saber islâmico" }, { key: 'gao', name: "Gao", what: "cidade do Níger, sob o Mali desde cerca de 1325" },
  { key: 'djenne', name: "Djenné", what: "mercado do delta interior do Níger" }, { key: 'niani', name: "Niani", what: "considerada a capital do Mali (localização debatida)" },
  { key: 'walata', name: "Walata", what: "término na borda do deserto" }, { key: 'sijilmasa', name: "Sijilmasa", what: "término setentrional, Marrocos" },
  { key: 'fez', name: "Fez", what: "capital merínida" }, { key: 'tunis', name: "Túnis", what: "capital hafsida" }, { key: 'tripoli', name: "Trípoli", what: 'port' },
  { key: 'cairo', name: "Cairo", what: "capital mameluca" }, { key: 'mecca', name: "Meca", what: "destino do hajj" },
];
export const IBN_MALI = { y: 1352, back: 1353 };

// ---------- 2.5 travellers: Ibn Battuta, Marco Polo, Margery Kempe (Britannica; routes simplified) ----------
// each stop: [lon, lat, year, place]; the traveller rides his route in his own slot of the run
export const TRAV = [
  { key: 'ibn', who: "Ibn Battuta", pal: 'red', years: '1325–1354', from: "Tânger", km: "cerca de 120,000 km (as estimativas variam)", book: "a Rihla, ditada a Ibn Juzayy, 1355",
    stops: [[-5.8, 35.77, 1325, "Tânger"], [10.18, 36.8, 1325, "Túnis"], [31.24, 30.04, 1326, "Cairo"], [36.3, 33.5, 1326, "Damasco"], [39.83, 21.42, 1326, "Meca"],
      [44.4, 33.3, 1327, "Bagdá"], [45.0, 12.8, 1330, "Áden"], [45.34, 2.04, 1331, "Mogadíscio"], [39.5, -8.96, 1331, "Kilwa"], [56.3, 27.1, 1332, "Ormuz"],
      [28.98, 41.0, 1332, "Constantinopla"], [47.5, 47.4, 1333, "Sarai"], [67.0, 39.65, 1333, "Samarcanda"], [77.2, 28.6, 1334, "Délhi"], [75.78, 11.25, 1342, "Calicute"],
      [73.5, 4.2, 1343, "as Maldivas"], [91.8, 22.3, 1345, "Bengala"], [97.1, 5.2, 1345, "Sumatra"], [118.6, 24.9, 1345, "Quanzhou"],
      [97.1, 5.2, 1347, "Sumatra"], [75.78, 11.25, 1347, "Calicute"], [56.3, 27.1, 1347, "Ormuz"], [36.3, 33.5, 1348, "Damasco"], [-5.0, 34.03, 1349, "Fez"],
      [-4.98, 23.6, 1352, "Taghaza"], [-8.4, 11.4, 1352, "Mali"], [-3.0, 16.77, 1353, "Tombuctu"], [-5.0, 34.03, 1354, "Fez"]] },
  { key: 'polo', who: "Marco Polo", pal: 'blue', years: '1271–1295', from: "Veneza", book: "suas Viagens, contadas a Rustichello de Pisa em uma prisão genovesa, por volta de 1298",
    stops: [[12.3, 45.4, 1271, "Veneza"], [35.07, 32.93, 1271, "Acre"], [46.3, 38.1, 1272, "Tabriz"], [56.3, 27.1, 1272, "Ormuz"], [66.9, 36.76, 1273, "Balkh"],
      [76.0, 39.5, 1274, "Kashgar"], [94.7, 40.1, 1274, "Dunhuang"], [116.2, 42.36, 1275, "Shangdu"], [116.4, 39.9, 1276, "Khanbaliq"], [118.6, 24.9, 1291, "Quanzhou"],
      [109.2, 13.8, 1292, "Champa"], [97.1, 5.2, 1292, "Sumatra"], [80.0, 7.0, 1293, "Sri Lanka"], [56.3, 27.1, 1293, "Ormuz"], [46.3, 38.1, 1294, "Tabriz"],
      [39.7, 41.0, 1295, "Trebizonda"], [28.98, 41.0, 1295, "Constantinopla"], [12.3, 45.4, 1295, "Veneza"]] },
  { key: 'kempe', who: "Margery Kempe", pal: 'dark', years: '1413–1415', from: "King’s Lynn", book: "O Livro de Margery Kempe, ditado nos anos 1430",
    stops: [[0.4, 52.75, 1413, "King’s Lynn"], [9.17, 47.66, 1413, "Constança"], [12.3, 45.4, 1414, "Veneza"], [34.75, 32.05, 1414, "Jafa"], [35.23, 31.78, 1414, "Jerusalém"],
      [12.3, 45.4, 1414, "Veneza"], [12.6, 43.07, 1414, "Assis"], [12.5, 41.9, 1414, "Roma"], [0.4, 52.75, 1415, "King’s Lynn"]] },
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
export const PLAGUE = { run: RUN, y0: 1336, y1: 1354, caffa: 1346, messina: 1347, europe: "entre um terço e metade (algumas estimativas chegam a 60%)", egypt: "cerca de um terço" };
export const plagueYear = c => lerpYear(c, PLAGUE.run, PLAGUE.y0, PLAGUE.y1, 0.04, 0.8);
export const SPREAD = [
  { name: "perto do lago Issyk-Kul", d0: 1338, d1: 1340, seed: [75.5, 42.6], where: t => C(t, "Quirguistão") || (C(t, "Cazaquistão") && t.lat < 46 && t.lon > 66) },
  { name: "o baixo Volga (a Horda Dourada)", d0: 1345, d1: 1346.5, seed: PL.sarai, where: t => C(t, "Cazaquistão") || (C(t, 'Russia') && t.lat < 52 && t.lon > 38 && t.lon < 60) },
  { name: "Caffa, na Crimeia", d0: 1346, d1: 1346.6, seed: PL.caffa, where: t => C(t, "Ucrânia") && t.lat < 46.4 },
  { name: "Constantinopla e os Bálcãs", d0: 1347, d1: 1348.5, seed: PL.constantinople, where: t => C(t, "Turquia", "Grécia", "Bulgária", "Macedônia", "Albânia", "Sérvia", "Montenegro", "Kosovo", "Bósnia e Herz.", "Chipre", "Romênia", "Moldávia") },
  { name: "Sicília e Itália", d0: 1347.8, d1: 1348.7, seed: [15.55, 38.19], where: t => C(t, "Itália", "Eslovênia", "Croácia") },
  { name: "Egito", d0: 1347.8, d1: 1349, seed: PL.alexandria, where: t => C(t, "Egito") || (C(t, "Líbia") && t.lon > 20 && t.lat > 29) },
  { name: "França", d0: 1347.9, d1: 1349, seed: [5.37, 43.3], where: t => C(t, "França", "Suíça", "Bélgica", "Luxemburgo") },
  { name: "Síria, Palestina e Iraque", d0: 1348, d1: 1349.5, seed: [34.45, 31.5], where: t => C(t, "Israel", "Palestina", "Líbano", "Síria", "Jordânia", "Iraque") },
  { name: "Espanha e Portugal", d0: 1348, d1: 1349.3, seed: [2.65, 39.57], where: t => C(t, "Espanha", "Portugal") },
  { name: "Norte da África", d0: 1348, d1: 1349.5, seed: PL.tunis, where: t => (C(t, "Tunísia")) || (C(t, "Argélia") && t.lat > 33.5) || (C(t, "Líbia") && t.lat > 30.5) || (C(t, "Marrocos") && t.lat > 31) },
  { name: "Inglaterra e Irlanda", d0: 1348.5, d1: 1350, seed: [-2.46, 50.6], where: t => C(t, 'United Kingdom', "Irlanda") },
  { name: "Alemanha e Europa central", d0: 1348.5, d1: 1350.5, seed: [11, 47.5], where: t => C(t, "Alemanha", "Áustria", "Tchéquia", "Hungria", "Eslováquia", "Países Baixos", "Dinamarca") },
  { name: "Meca", d0: 1349, d1: 1349.5, seed: PL.mecca, where: t => C(t, "Arábia Saudita") && t.lon < 42 && t.lat > 19 },
  { name: "Noruega e Suécia", d0: 1349.3, d1: 1350.5, seed: [5.32, 60.39], where: t => C(t, "Noruega", "Suécia") },
  { name: "Polônia, Báltico e a Rus’", d0: 1350.5, d1: 1353.5, seed: [28.3, 57.8], where: t => C(t, "Polônia", "Lituânia", "Letônia", "Estônia", "Bielorrússia", "Finlândia", "Ucrânia") || (C(t, 'Russia') && t.lat >= 52 && t.lon < 45) },
];
export const spreadNow = y => { let r = null; for (const s of SPREAD) if (s.d0 <= y + 1e-6) r = s; return r; };
// crops that moved along the same routes (blue), drawn growing in turn over the run
export const CROPS = [
  { key: 'champa', name: "arroz de Champa", what: "de Champa (Vietnã) para a China Song; resistente à seca, de amadurecimento rápido, duas colheitas por ano", y: 1012,
    pts: R([108.6, 13.8], [109.8, 16.5], [109.6, 19.6], [113, 21.8], [117, 23.6], [119.3, 26.1], [119.6, 29.5], [118.8, 32.06]) },
  { key: 'banana', name: "bananas", what: "do Sudeste Asiático pelo oceano Índico até a África Oriental e depois para o interior", y: null,
    pts: R([104, -3], [92, -6], [75, -9], [58, -13.5], [47.8, -15.2], [41.5, -11], [39.3, -6.8], [34, -4], [30, -1.5]) },
  { key: 'citrus', name: 'citrus', what: "laranjas-azedas, limões e limas, levados para o oeste por agricultores e comerciantes muçulmanos até a Sicília e Al-Andalus", y: null,
    pts: R([73, 22.5], [61, 25.5], [53, 31], [44.4, 33.3], [36.3, 33.5], [30.5, 30.6], [20, 32.2], [10.18, 36.8], [13.4, 37.6], [3, 37.2], [-4.8, 37.9]) },
];
export const CROP_T = { start: 0.05, step: 0.24, grow: 0.2, wipe: [0.9, 0.97] };
export const cropU = (c, i) => { const s = CROP_T.start + CROP_T.step * i; return smooth(s, s + CROP_T.grow, frac(c / RUN)); };
export const cropWipe = c => smooth(...CROP_T.wipe, frac(c / RUN));
export const CHAMPA = { y: 1012, emperor: "Zhenzong", chinaPop: "100 milhões" };

// ---------- 2.7 the period on one strip, coloured by network ----------
// net: mon (the Mongols and the Silk Roads, red), ocean (blue), sahara (dark), cul (travel, plague and ideas, ink)
export const TIME = { run: RUN, from: 1200, to: 1450 };
export const timeYear = c => lerpYear(c, TIME.run, TIME.from, TIME.to, 0.03, 0.85);
export const EVENTS = [
  { y: 1206, net: 'mon', short: "Gengis Khan", text: "Temujin é proclamado Gengis Khan dos mongóis" },
  { y: 1220, net: 'mon', short: "Samarcanda", text: "os mongóis tomam Bucara e Samarcanda" },
  { y: 1235, net: 'sahara', short: "Kirina", text: "Sundiata Keita vence em Kirina; o Império do Mali surge (c. 1235)" },
  { y: 1240, net: 'mon', short: "Kiev", text: "os mongóis saqueiam Kiev" },
  { y: 1258, net: 'mon', short: "Bagdá", text: "Hulagu saqueia Bagdá; o califado abássida chega ao fim" },
  { y: 1260, net: 'mon', short: "Ain Jalut", text: "os mamelucos derrotam os mongóis em Ain Jalut" },
  { y: 1271, net: 'mon', short: "Yuan", text: "Kublai Khan proclama a dinastia Yuan" },
  { y: 1279, net: 'mon', short: "queda dos Song", text: "os Yuan completam a conquista dos Song do Sul" },
  { y: 1295, net: 'cul', short: "Polo em casa", text: "Marco Polo volta a Veneza" },
  { y: 1324, net: 'sahara', short: "Mansa Musa", text: "Mansa Musa, do Mali, passa pelo Cairo em seu hajj" },
  { y: 1325, net: 'cul', short: "Ibn Battuta", text: "Ibn Battuta deixa Tânger; viaja até 1354" },
  { y: 1347, net: 'cul', short: "Peste Negra", text: "a peste chega a Constantinopla e ao Mediterrâneo" },
  { y: 1368, net: 'mon', short: "Ming", text: "os Ming expulsam os Yuan da China" },
  { y: 1400, net: 'ocean', short: "Malaca", text: "Malaca é fundada (c. 1400)" },
  { y: 1405, net: 'ocean', short: "Zheng He", text: "a primeira das sete viagens de Zheng He" },
  { y: 1413, net: 'cul', short: "Kempe", text: "Margery Kempe parte para Jerusalém" },
  { y: 1433, net: 'ocean', short: "fim das viagens", text: "a última viagem de Zheng He termina; os Ming encerram as viagens" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1250, b: 1350, name: "a Pax Mongolica (aproximada)", net: 'mon' }, { a: 1235, b: 1450, name: "o Império do Mali", net: 'sahara' },
  { a: 1346, b: 1353, name: "a Peste Negra", net: 'cul' }, { a: 1405, b: 1433, name: "as viagens de Zheng He", net: 'ocean' },
];
// the comparison (2.7): the three networks, row by row
export const COMPARE = [
  { row: "transportado por", silk: "caravanas de camelos e cavalos", ocean: "dhows e juncos, com as monções", sahara: "caravanas de camelos" },
  { row: 'technology', silk: "caravançarais, papel-moeda, letras de câmbio", ocean: "bússola, astrolábio, velas latinas, juncos com lemes e anteparas", sahara: "a sela de camelo" },
  { row: 'goods', silk: "seda, porcelana, cavalos, prata", ocean: "tecidos, especiarias, porcelana, ouro, marfim, madeira, arroz", sahara: "ouro, sal, marfim, pessoas escravizadas" },
  { row: "Estados que cresceram", silk: "os canatos mongóis; Veneza e Gênova", ocean: "cidades-Estado suaílis, Guzerate, Malaca", sahara: "Mali (depois, Songai)" },
  { row: "o que se espalhou", silk: "budismo, islã, papel, pólvora, a peste", ocean: "islã, hinduísmo e budismo, diásporas de mercadores", sahara: "islã e o saber árabe" },
];
export const NET_PAL = { mon: 'red', silk: 'red', ocean: 'blue', sahara: 'dark', cul: 'ink' };
