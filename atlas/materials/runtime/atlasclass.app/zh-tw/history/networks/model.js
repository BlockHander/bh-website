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
  silk: { name: "絲路", routes: [
    R('changan', 'lanzhou', 'dunhuang', 'turfan', 'kucha', 'kashgar', 'samarkand', 'bukhara', 'merv', 'nishapur', 'rayy', 'tabriz', 'trebizond', [33, 41.9], 'constantinople'),
    R('otrar', [60, 45.5], 'sarai', 'tana', 'caffa'),
    R('rayy', [48.5, 34.8], 'baghdad', 'aleppo'),
    R('constantinople', [26.2, 40.1], [24.3, 37.9], [21.6, 36.6], [19.5, 39.7], [17.2, 42.2], 'venice'),
  ] },
  ocean: { name: "印度洋", routes: [
    R('kilwa', 'mombasa', 'malindi', 'mogadishu', [51.2, 11.9], 'aden'),
    R('aden', [52, 14.6], [58.6, 20.6], [59, 23.6], 'hormuz'),
    R('aden', [55, 12.5], [65, 12.3], 'calicut'),
    R('calicut', [77, 7.2], [80.5, 5.4], [92, 6.2], [98.5, 5.3], 'malacca'),
    R('malacca', [105, 3], [108.6, 9.5], [110.4, 16], [114, 21.3], 'quanzhou'),
    R('aden', [43.3, 12.8], [40, 17], [37.3, 22.5], [34.5, 26.4], [32.6, 29.9]),
  ] },
  sahara: { name: "橫越撒哈拉的路線", routes: [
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
  { key: 'changan', name: "長安", what: "陸路的東端" },
  { key: 'kaifeng', name: "開封", what: "北宋的都城，至1127年" },
  { key: 'hangzhou', name: "杭州", what: "南宋的都城，1138–1276年" },
  { key: 'dunhuang', name: "敦煌", what: "塔克拉瑪干邊緣的綠洲；佛教石窟" },
  { key: 'kashgar', name: "喀什", what: "環繞塔克拉瑪干的路線交會的綠洲" },
  { key: 'samarkand', name: "撒馬爾罕", what: "粟特人的商業城市；造紙；1370年起為帖木兒的首都" },
  { key: 'bukhara', name: "布哈拉", what: "河中地區的伊斯蘭學術與貿易中心" },
  { key: 'tabriz', name: "大不里士", what: "伊兒汗國的首都與市場，1200年代晚期" },
  { key: 'baghdad', name: "巴格達", what: "阿拔斯王朝的首都，1258年被洗劫" },
  { key: 'constantinople', name: "君士坦丁堡", what: "位於博斯普魯斯海峽的拜占庭首都" },
  { key: 'caffa', name: "卡法", what: "熱那亞人在克里米亞的港口" },
  { key: 'venice', name: "威尼斯", what: "義大利的商人共和國" },
];
// a caravanserai a day's travel apart (about 30–40 km): the figure stands one at each of these fractions of the main route
export const SERAI = { every: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9], km: '30–40' };
// goods each way on the Silk Roads (westbound: red loads; eastbound: blue)
export const SILK_GOODS = { west: ['silk', 'porcelain', 'paper', 'tea'], east: ['horses', 'silver', 'glass', "羊毛與棉織品"] };
// commercial practices (2.1): China's paper money and credit; Muslim and Italian banking (Britannica)
export const MONEY = { flying: "800年代", jiaozi: 1024, yuanChao: 1260, medici: 1397, camelKg: '150–250' };

// ---------- 2.2 the Mongol Empire, conquered region by region (approximate; a schematic of control, not a survey) ----------
// kh: the khanate it fell to after the empire split (yuan, chagatai, ilkhanate, horde). Order matters: the first region
// that holds a tile claims it.
export const MON = { run: RUN, y0: 1200, y1: 1300, split: 1260, kublai: 1294 };
export const monYear = c => lerpYear(c, MON.run, MON.y0, MON.y1, 0.04, 0.8);
export const KHANATES = [
  { key: 'yuan', name: "元朝", capital: "汗八里（北京）", ruled: "中國、蒙古、高麗（附庸）、西藏", end: "1368年（被明朝逐出中國）" },
  { key: 'chagatai', name: "察合台汗國", capital: "阿力麻里", ruled: "中亞", end: "1340年代分裂；其東部延續到1600年代" },
  { key: 'ilkhanate', name: "伊兒汗國", capital: "大不里士", ruled: "波斯、伊拉克、高加索、安那托利亞東部", end: "1335年後瓦解" },
  { key: 'horde', name: "金帳汗國", capital: "薩萊", ruled: "西部草原；羅斯諸公國向其納貢", end: '1502' },
];
const C = (t, ...n) => n.includes(t.country);
export const MONGOL = [
  { name: "蒙古本土", kh: 'yuan', d0: 1204, d1: 1206, seed: PL.karakorum, where: t => C(t, "蒙古") || (C(t, 'Russia') && t.lat < 53 && t.lon > 88 && t.lon < 120) },
  { name: "党項人的西夏王國", kh: 'yuan', d0: 1209, d1: 1227, seed: [106.3, 38.5], where: t => C(t, 'China') && t.lon >= 96 && t.lon < 110 && t.lat >= 34 },
  { name: "華北的金", kh: 'yuan', d0: 1211, d1: 1234, seed: PL.khanbaliq, where: t => C(t, 'China') && t.lon >= 110 && t.lat >= 33 },
  { name: "西遼", kh: 'chagatai', d0: 1218, d1: 1219, seed: [75.2, 42.75], where: t => (C(t, 'China') && t.lon < 96 && t.lat >= 35) || C(t, "吉爾吉斯") || (C(t, "哈薩克") && t.lat < 46 && t.lon > 68) },
  { name: "花剌子模：河中地區", kh: 'chagatai', d0: 1219, d1: 1221, seed: PL.otrar, where: t => C(t, "烏茲別克", "塔吉克") || (C(t, "哈薩克") && t.lat < 46) },
  { name: "花剌子模：呼羅珊", kh: 'ilkhanate', d0: 1220, d1: 1222, seed: PL.merv, where: t => C(t, "土庫曼", "阿富汗") || (C(t, 'Iran') && t.lon >= 54) },
  { name: "波斯與高加索", kh: 'ilkhanate', d0: 1231, d1: 1240, seed: PL.tabriz, where: t => C(t, 'Iran', "亞塞拜然", "亞美尼亞", "喬治亞") },
  { name: "高麗（附庸）", kh: 'yuan', d0: 1231, d1: 1259, seed: [126.55, 37.97], where: t => C(t, "北韓", "南韓") },
  { name: "西部草原與羅斯", kh: 'horde', d0: 1236, d1: 1241, seed: [49.1, 54.98], where: t => C(t, "烏克蘭", "哈薩克") || (C(t, 'Russia') && t.lat < 58 && t.lon > 30 && t.lon < 88) },
  { name: "安那托利亞（羅姆的塞爾柱人，附庸）", kh: 'ilkhanate', d0: 1243, d1: 1244, seed: [39.5, 40.2], where: t => C(t, "土耳其") && t.lon >= 31 },
  { name: "西藏", kh: 'yuan', d0: 1247, d1: 1252, seed: [91.1, 29.65], where: t => C(t, 'China') && t.lon < 100 && t.lat < 35 && t.lat > 27.5 },
  { name: "大理（雲南）", kh: 'yuan', d0: 1253, d1: 1254, seed: [100.2, 25.6], where: t => C(t, 'China') && t.lon < 106 && t.lat < 29 },
  { name: "伊拉克與巴格達", kh: 'ilkhanate', d0: 1258, d1: 1259, seed: PL.baghdad, where: t => C(t, "伊拉克") },
  { name: "南宋", kh: 'yuan', d0: 1268, d1: 1279, seed: [112.1, 32.0], where: t => C(t, 'China') && t.lon >= 100 && t.lat < 34 },
];
export const monNow = y => { let r = null; for (const m of MONGOL) if (m.d0 <= y + 1e-6) r = m; return r; };
// states that held the Mongols off (blue), each from the year it did
export const RESIST = [
  { key: 'mamluk', name: "馬木留克王朝統治的埃及與敘利亞", y: 1260, what: "1260年在艾因賈魯特獲勝", where: t => C(t, "埃及", "以色列", "巴勒斯坦", "黎巴嫩", "約旦", "敘利亞") },
  { key: 'delhi', name: "德里蘇丹國", y: 1206, what: "1290年代–1300年代擊退蒙古人的入侵", where: t => (C(t, 'India') && t.lat > 21.5) || C(t, "巴基斯坦") },
  { key: 'japan', name: "日本", y: 1274, what: "入侵失敗，1274與1281年", where: t => C(t, "日本") },
  { key: 'viet', name: "大越", y: 1258, what: "擊退入侵，1258、1285與1288年", where: t => C(t, "越南") && t.lat > 16 },
];
// the places that rise as the year reaches them (pal: red the Mongols' doing; blue a defeat of them)
export const MPLACES = [
  { key: 'karakorum', name: "哈剌和林", y: 1220, lon: 102.8, lat: 47.2, pal: 'red', text: "蒙古首都，約1220年建立" },
  { key: 'zhongdu', name: "中都", y: 1215, lon: 116.4, lat: 39.9, pal: 'red', text: "金的首都（北京）陷落，1215年" },
  { key: 'samarkand', name: "撒馬爾罕", y: 1220, lon: 67.0, lat: 39.65, pal: 'red', text: "1220年占領布哈拉與撒馬爾罕" },
  { key: 'kyiv', name: "基輔", y: 1240, lon: 30.5, lat: 50.45, pal: 'red', text: "1240年12月被洗劫" },
  { key: 'baghdad', name: "巴格達", y: 1258, lon: 44.4, lat: 33.3, pal: 'red', text: "1258年2月被旭烈兀洗劫；阿拔斯哈里發國終結" },
  { key: 'ain-jalut', name: "艾因賈魯特", y: 1260, lon: 35.35, lat: 32.55, pal: 'blue', text: "馬木留克人擊敗蒙古人，1260年9月" },
  { key: 'hakata-bay', name: "博多灣", y: 1274, lon: 130.4, lat: 33.6, pal: 'blue', text: "入侵日本失敗，1274與1281年" },
  { key: 'hangzhou', name: "杭州", y: 1276, lon: 120.15, lat: 30.25, pal: 'red', text: "宋的首都投降，1276年" },
];
export const MON_FACTS = { area: "23–24百萬平方公里", chinggis: 1206, died: 1227, legnica: 1241, yuan: 1271, song: 1279, maragha: 1259, ghazan: 1295, ming: 1368, paper: 1260 };

// ---------- 2.3 the Indian Ocean: a year of monsoons; ships out and back with them; Zheng He ----------
// The southwest monsoon blows from about June to September, the northeast from about December to March (NOAA, IMD).
// Month m runs 0–12 over the run; wind(m) > 0 blows from the southwest (toward India and China), < 0 from the northeast.
export const IND = { run: RUN };
export const month = c => 12 * frac(c / IND.run);
export const wind = c => Math.sin(TAU * (month(c) - 4) / 12);                   // +1 in July, −1 in January
export const sailU = c => (1 - Math.cos(TAU * (month(c) - 4) / 12)) / 2;       // 0 at the south-west end in April, 1 at the north-east end in October
export const MONTHS = ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"];
export const windText = c => { const w = wind(c); return Math.abs(w) < 0.35 ? "風向轉變" : w > 0 ? "西南季風：船隻駛往印度與中國" : "東北季風：船隻駛往阿拉伯與非洲"; };
// the ships' routes, each from its south-west end to its north-east end; kind: dhow (one mast) or junk (three)
export const LANES = [
  { key: 'swahili', kind: 'dhow', from: "基爾瓦", to: "卡利卡特", pts: R('kilwa', 'mombasa', 'malindi', [48, 2], [60, 7.5], 'calicut') },
  { key: 'arabia', kind: 'dhow', from: "亞丁", to: "坎貝", pts: R('aden', [52, 14.6], [62, 18.5], [70.8, 21.2], 'cambay') },
  { key: 'bengal', kind: 'dhow', from: "卡利卡特", to: "麻六甲", pts: R('calicut', [77, 7.2], [80.5, 5.4], [92, 6.2], [98.5, 5.3], 'malacca') },
  { key: 'china', kind: 'junk', from: "麻六甲", to: "泉州", pts: R('malacca', [105, 3], [108.6, 9.5], [110.4, 16], [114, 21.3], 'quanzhou') },
];
export const PORTS = [
  { key: 'kilwa', name: "基爾瓦", what: "斯瓦希里城邦；來自大辛巴威的黃金經此輸出" },
  { key: 'mombasa', name: "蒙巴薩", what: "斯瓦希里港口" }, { key: 'mogadishu', name: "摩加迪休", what: "索馬利的港口與蘇丹國" },
  { key: 'aden', name: "亞丁", what: "通往紅海與埃及的門戶" }, { key: 'hormuz', name: "荷莫茲", what: "波斯灣口的島嶼港口" },
  { key: 'cambay', name: "坎貝", what: "古吉拉特的棉織品港口" }, { key: 'calicut', name: "卡利卡特", what: "馬拉巴爾海岸的胡椒港" },
  { key: 'malacca', name: "麻六甲", what: "海峽上的蘇丹國，約1400年建立" }, { key: 'quanzhou', name: "泉州", what: "中國的大港；穆斯林與印度教商人在此居住" },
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
export const STATES = { gujarat: 1407, malacca: 1400, zimbabwe: '1200–1450', zimPop: "10,000以上" };

// ---------- 2.4 the trans-Saharan trade: Mali growing, caravans each way, Mansa Musa's hajj ----------
// the year runs to the hajj (1324), holds there while the hajj draws, then runs on to Ibn Battuta's visit and 1360
export const SAH = { run: RUN, y0: 1220, hajj: 1324, y1: 1360 };
export const sahYear = c => { const u = frac(c / SAH.run);
  return SAH.y0 + ((SAH.hajj - SAH.y0) * smooth(0.04, 0.4, u) + smooth(0.4, 0.72, u) + (SAH.y1 - SAH.hajj - 1) * smooth(0.72, 0.85, u)) * (1 - smooth(0.9, 1, u)); };
// Mali at its height, about 1350 (approximate), spreading from Niani after Sundiata's victory at Kirina (c. 1235)
export const MALI = { kirina: 1235, peak: 1340, seed: PL.niani,
  poly: [[-17.3, 14.8], [-16.6, 12.3], [-13.5, 11.2], [-11, 9.3], [-8, 8.8], [-5.5, 10], [-3.5, 11], [-1, 12.6], [1.2, 13.6], [2.6, 15.5], [1.8, 17.4], [-1, 18.2], [-4, 19.2], [-7, 18.4], [-10, 17.6], [-13.5, 17], [-16.4, 16.5]] };
export const MUSA = { reign: "約1312–1337年", hajj: 1324, back: 1325, mosque: 1327, route: R('niani', 'walata', 'tuat', [12, 28.3], [22, 29.6], 'cairo', [33.6, 28.4], [36.6, 25.3], 'mecca') };
export const MUSA_T = { start: 0.42, grow: 0.28, wipe: [0.9, 0.97] };   // the hajj draws while the year holds at 1324–1325
export const musaU = c => smooth(MUSA_T.start, MUSA_T.start + MUSA_T.grow, frac(c / SAH.run));
export const musaWipe = c => smooth(...MUSA_T.wipe, frac(c / SAH.run));
export const TRADE = { north: ['gold', 'ivory', "奴隸", "可樂果"], south: ['salt', 'copper', 'horses', 'cloth', 'books'] };
export const STOWNS = [
  { key: 'timbuktu', name: "廷巴克圖", what: "尼日河上的港口與伊斯蘭學術中心" }, { key: 'gao', name: "加奧", what: "尼日河畔的城鎮，約1325年起屬馬利" },
  { key: 'djenne', name: "傑內", what: "尼日河內陸三角洲的市場" }, { key: 'niani', name: "尼亞尼", what: "一般認為是馬利的首都（位置尚有爭議）" },
  { key: 'walata', name: "瓦拉塔", what: "沙漠邊緣的終點站" }, { key: 'sijilmasa', name: "西吉爾馬薩", what: "北端的終點站，位於摩洛哥" },
  { key: 'fez', name: "非斯", what: "馬林王朝的首都" }, { key: 'tunis', name: "突尼斯", what: "哈夫斯王朝的首都" }, { key: 'tripoli', name: "的黎波里", what: 'port' },
  { key: 'cairo', name: "開羅", what: "馬木留克王朝的首都" }, { key: 'mecca', name: "麥加", what: "朝覲的目的地" },
];
export const IBN_MALI = { y: 1352, back: 1353 };

// ---------- 2.5 travellers: Ibn Battuta, Marco Polo, Margery Kempe (Britannica; routes simplified) ----------
// each stop: [lon, lat, year, place]; the traveller rides his route in his own slot of the run
export const TRAV = [
  { key: 'ibn', who: "伊本·巴圖塔", pal: 'red', years: '1325–1354', from: "丹吉爾", km: "約120,000公里（估計不一）", book: "《遊記》，1355年口述給伊本·朱扎伊",
    stops: [[-5.8, 35.77, 1325, "丹吉爾"], [10.18, 36.8, 1325, "突尼斯"], [31.24, 30.04, 1326, "開羅"], [36.3, 33.5, 1326, "大馬士革"], [39.83, 21.42, 1326, "麥加"],
      [44.4, 33.3, 1327, "巴格達"], [45.0, 12.8, 1330, "亞丁"], [45.34, 2.04, 1331, "摩加迪休"], [39.5, -8.96, 1331, "基爾瓦"], [56.3, 27.1, 1332, "荷莫茲"],
      [28.98, 41.0, 1332, "君士坦丁堡"], [47.5, 47.4, 1333, "薩萊"], [67.0, 39.65, 1333, "撒馬爾罕"], [77.2, 28.6, 1334, "德里"], [75.78, 11.25, 1342, "卡利卡特"],
      [73.5, 4.2, 1343, "馬爾地夫"], [91.8, 22.3, 1345, "孟加拉"], [97.1, 5.2, 1345, "蘇門答臘"], [118.6, 24.9, 1345, "泉州"],
      [97.1, 5.2, 1347, "蘇門答臘"], [75.78, 11.25, 1347, "卡利卡特"], [56.3, 27.1, 1347, "荷莫茲"], [36.3, 33.5, 1348, "大馬士革"], [-5.0, 34.03, 1349, "非斯"],
      [-4.98, 23.6, 1352, "塔加扎"], [-8.4, 11.4, 1352, "馬利"], [-3.0, 16.77, 1353, "廷巴克圖"], [-5.0, 34.03, 1354, "非斯"]] },
  { key: 'polo', who: "馬可波羅", pal: 'blue', years: '1271–1295', from: "威尼斯", book: "他的《遊記》，約1298年在熱那亞的監獄中口述給比薩的魯斯蒂謙",
    stops: [[12.3, 45.4, 1271, "威尼斯"], [35.07, 32.93, 1271, "阿克"], [46.3, 38.1, 1272, "大不里士"], [56.3, 27.1, 1272, "荷莫茲"], [66.9, 36.76, 1273, "巴爾赫"],
      [76.0, 39.5, 1274, "喀什"], [94.7, 40.1, 1274, "敦煌"], [116.2, 42.36, 1275, "上都"], [116.4, 39.9, 1276, "汗八里"], [118.6, 24.9, 1291, "泉州"],
      [109.2, 13.8, 1292, "占婆"], [97.1, 5.2, 1292, "蘇門答臘"], [80.0, 7.0, 1293, "斯里蘭卡"], [56.3, 27.1, 1293, "荷莫茲"], [46.3, 38.1, 1294, "大不里士"],
      [39.7, 41.0, 1295, "特拉布宗"], [28.98, 41.0, 1295, "君士坦丁堡"], [12.3, 45.4, 1295, "威尼斯"]] },
  { key: 'kempe', who: "瑪傑里·肯普", pal: 'dark', years: '1413–1415', from: "金斯林", book: "《瑪傑里·肯普之書》，1430年代口述",
    stops: [[0.4, 52.75, 1413, "金斯林"], [9.17, 47.66, 1413, "康斯坦茨"], [12.3, 45.4, 1414, "威尼斯"], [34.75, 32.05, 1414, "雅法"], [35.23, 31.78, 1414, "耶路撒冷"],
      [12.3, 45.4, 1414, "威尼斯"], [12.6, 43.07, 1414, "亞西西"], [12.5, 41.9, 1414, "羅馬"], [0.4, 52.75, 1415, "金斯林"]] },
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
export const PLAGUE = { run: RUN, y0: 1336, y1: 1354, caffa: 1346, messina: 1347, europe: "三分之一至一半（有些估計高達60%）", egypt: "約三分之一" };
export const plagueYear = c => lerpYear(c, PLAGUE.run, PLAGUE.y0, PLAGUE.y1, 0.04, 0.8);
export const SPREAD = [
  { name: "伊塞克湖附近", d0: 1338, d1: 1340, seed: [75.5, 42.6], where: t => C(t, "吉爾吉斯") || (C(t, "哈薩克") && t.lat < 46 && t.lon > 66) },
  { name: "窩瓦河下游（金帳汗國）", d0: 1345, d1: 1346.5, seed: PL.sarai, where: t => C(t, "哈薩克") || (C(t, 'Russia') && t.lat < 52 && t.lon > 38 && t.lon < 60) },
  { name: "克里米亞的卡法", d0: 1346, d1: 1346.6, seed: PL.caffa, where: t => C(t, "烏克蘭") && t.lat < 46.4 },
  { name: "君士坦丁堡與巴爾幹", d0: 1347, d1: 1348.5, seed: PL.constantinople, where: t => C(t, "土耳其", "希臘", "保加利亞", "馬其頓", "阿爾巴尼亞", "塞爾維亞", "蒙特內哥羅", "科索沃", "波士尼亞與赫塞哥維納", "賽普勒斯", "羅馬尼亞", "摩爾多瓦") },
  { name: "西西里與義大利", d0: 1347.8, d1: 1348.7, seed: [15.55, 38.19], where: t => C(t, "義大利", "斯洛維尼亞", "克羅埃西亞") },
  { name: "埃及", d0: 1347.8, d1: 1349, seed: PL.alexandria, where: t => C(t, "埃及") || (C(t, "利比亞") && t.lon > 20 && t.lat > 29) },
  { name: "法國", d0: 1347.9, d1: 1349, seed: [5.37, 43.3], where: t => C(t, "法國", "瑞士", "比利時", "盧森堡") },
  { name: "敘利亞、巴勒斯坦與伊拉克", d0: 1348, d1: 1349.5, seed: [34.45, 31.5], where: t => C(t, "以色列", "巴勒斯坦", "黎巴嫩", "敘利亞", "約旦", "伊拉克") },
  { name: "西班牙與葡萄牙", d0: 1348, d1: 1349.3, seed: [2.65, 39.57], where: t => C(t, "西班牙", "葡萄牙") },
  { name: "北非", d0: 1348, d1: 1349.5, seed: PL.tunis, where: t => (C(t, "突尼西亞")) || (C(t, "阿爾及利亞") && t.lat > 33.5) || (C(t, "利比亞") && t.lat > 30.5) || (C(t, "摩洛哥") && t.lat > 31) },
  { name: "英格蘭與愛爾蘭", d0: 1348.5, d1: 1350, seed: [-2.46, 50.6], where: t => C(t, 'United Kingdom', "愛爾蘭") },
  { name: "德國與中歐", d0: 1348.5, d1: 1350.5, seed: [11, 47.5], where: t => C(t, "德國", "奧地利", "捷克", "匈牙利", "斯洛伐克", "荷蘭", "丹麥") },
  { name: "麥加", d0: 1349, d1: 1349.5, seed: PL.mecca, where: t => C(t, "沙烏地阿拉伯") && t.lon < 42 && t.lat > 19 },
  { name: "挪威與瑞典", d0: 1349.3, d1: 1350.5, seed: [5.32, 60.39], where: t => C(t, "挪威", "瑞典") },
  { name: "波蘭、波羅的海地區與羅斯", d0: 1350.5, d1: 1353.5, seed: [28.3, 57.8], where: t => C(t, "波蘭", "立陶宛", "拉脫維亞", "愛沙尼亞", "白俄羅斯", "芬蘭", "烏克蘭") || (C(t, 'Russia') && t.lat >= 52 && t.lon < 45) },
];
export const spreadNow = y => { let r = null; for (const s of SPREAD) if (s.d0 <= y + 1e-6) r = s; return r; };
// crops that moved along the same routes (blue), drawn growing in turn over the run
export const CROPS = [
  { key: 'champa', name: "占城稻", what: "從占婆（越南）傳到宋代中國；耐旱、成熟快、一年兩熟", y: 1012,
    pts: R([108.6, 13.8], [109.8, 16.5], [109.6, 19.6], [113, 21.8], [117, 23.6], [119.3, 26.1], [119.6, 29.5], [118.8, 32.06]) },
  { key: 'banana', name: "香蕉", what: "從東南亞越過印度洋傳到東非，再深入內陸", y: null,
    pts: R([104, -3], [92, -6], [75, -9], [58, -13.5], [47.8, -15.2], [41.5, -11], [39.3, -6.8], [34, -4], [30, -1.5]) },
  { key: 'citrus', name: 'citrus', what: "酸橙、檸檬與萊姆，由穆斯林農民與商人向西帶到西西里與安達魯斯", y: null,
    pts: R([73, 22.5], [61, 25.5], [53, 31], [44.4, 33.3], [36.3, 33.5], [30.5, 30.6], [20, 32.2], [10.18, 36.8], [13.4, 37.6], [3, 37.2], [-4.8, 37.9]) },
];
export const CROP_T = { start: 0.05, step: 0.24, grow: 0.2, wipe: [0.9, 0.97] };
export const cropU = (c, i) => { const s = CROP_T.start + CROP_T.step * i; return smooth(s, s + CROP_T.grow, frac(c / RUN)); };
export const cropWipe = c => smooth(...CROP_T.wipe, frac(c / RUN));
export const CHAMPA = { y: 1012, emperor: "宋真宗", chinaPop: "100 百萬" };

// ---------- 2.7 the period on one strip, coloured by network ----------
// net: mon (the Mongols and the Silk Roads, red), ocean (blue), sahara (dark), cul (travel, plague and ideas, ink)
export const TIME = { run: RUN, from: 1200, to: 1450 };
export const timeYear = c => lerpYear(c, TIME.run, TIME.from, TIME.to, 0.03, 0.85);
export const EVENTS = [
  { y: 1206, net: 'mon', short: "成吉思汗", text: "鐵木真被擁立為蒙古人的成吉思汗" },
  { y: 1220, net: 'mon', short: "撒馬爾罕", text: "蒙古人攻占布哈拉與撒馬爾罕" },
  { y: 1235, net: 'sahara', short: "基里納", text: "松迪亞塔·凱塔在基里納獲勝；馬利帝國興起（約1235年）" },
  { y: 1240, net: 'mon', short: "基輔", text: "蒙古人洗劫基輔" },
  { y: 1258, net: 'mon', short: "巴格達", text: "旭烈兀洗劫巴格達；阿拔斯哈里發國終結" },
  { y: 1260, net: 'mon', short: "艾因賈魯特", text: "馬木留克人在艾因賈魯特擊敗蒙古人" },
  { y: 1271, net: 'mon', short: "元", text: "忽必烈宣布建立元朝" },
  { y: 1279, net: 'mon', short: "宋亡", text: "元朝完成對南宋的征服" },
  { y: 1295, net: 'cul', short: "波羅返鄉", text: "馬可波羅回到威尼斯" },
  { y: 1324, net: 'sahara', short: "曼薩·穆薩", text: "馬利的曼薩·穆薩在朝覲途中經過開羅" },
  { y: 1325, net: 'cul', short: "伊本·巴圖塔", text: "伊本·巴圖塔離開丹吉爾；他的旅行持續到1354年" },
  { y: 1347, net: 'cul', short: "黑死病", text: "瘟疫傳到君士坦丁堡與地中海" },
  { y: 1368, net: 'mon', short: "明", text: "明朝把元朝逐出中國" },
  { y: 1400, net: 'ocean', short: "麻六甲", text: "麻六甲建立（約1400年）" },
  { y: 1405, net: 'ocean', short: "鄭和", text: "鄭和七次下西洋的第一次" },
  { y: 1413, net: 'cul', short: "肯普", text: "瑪傑里·肯普啟程前往耶路撒冷" },
  { y: 1433, net: 'ocean', short: "航行結束", text: "鄭和最後一次航行返航；明朝終止下西洋" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1250, b: 1350, name: "蒙古和平（大約）", net: 'mon' }, { a: 1235, b: 1450, name: "馬利帝國", net: 'sahara' },
  { a: 1346, b: 1353, name: "黑死病", net: 'cul' }, { a: 1405, b: 1433, name: "鄭和下西洋", net: 'ocean' },
];
// the comparison (2.7): the three networks, row by row
export const COMPARE = [
  { row: "運送方式", silk: "駱駝與馬匹商隊", ocean: "單桅帆船與帆船，借季風之力", sahara: "駱駝商隊" },
  { row: 'technology', silk: "商隊旅館、紙幣、匯票", ocean: "羅盤、星盤、三角帆、有舵與水密艙的帆船", sahara: "駱駝鞍" },
  { row: 'goods', silk: "絲綢、瓷器、馬匹、白銀", ocean: "紡織品、香料、瓷器、黃金、象牙、木材、稻米", sahara: "黃金、鹽、象牙、奴隸" },
  { row: "興起的國家", silk: "蒙古諸汗國；威尼斯與熱那亞", ocean: "斯瓦希里城邦、古吉拉特、麻六甲", sahara: "馬利（後來為桑海）" },
  { row: "傳播的事物", silk: "佛教、伊斯蘭、紙、火藥、瘟疫", ocean: "伊斯蘭、印度教與佛教、商人離散社群", sahara: "伊斯蘭與阿拉伯學術" },
];
export const NET_PAL = { mon: 'red', silk: 'red', ocean: 'blue', sahara: 'dark', cul: 'ink' };
