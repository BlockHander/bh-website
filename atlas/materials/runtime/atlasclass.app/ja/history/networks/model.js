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
  silk: { name: "シルクロード", routes: [
    R('changan', 'lanzhou', 'dunhuang', 'turfan', 'kucha', 'kashgar', 'samarkand', 'bukhara', 'merv', 'nishapur', 'rayy', 'tabriz', 'trebizond', [33, 41.9], 'constantinople'),
    R('otrar', [60, 45.5], 'sarai', 'tana', 'caffa'),
    R('rayy', [48.5, 34.8], 'baghdad', 'aleppo'),
    R('constantinople', [26.2, 40.1], [24.3, 37.9], [21.6, 36.6], [19.5, 39.7], [17.2, 42.2], 'venice'),
  ] },
  ocean: { name: "インド洋", routes: [
    R('kilwa', 'mombasa', 'malindi', 'mogadishu', [51.2, 11.9], 'aden'),
    R('aden', [52, 14.6], [58.6, 20.6], [59, 23.6], 'hormuz'),
    R('aden', [55, 12.5], [65, 12.3], 'calicut'),
    R('calicut', [77, 7.2], [80.5, 5.4], [92, 6.2], [98.5, 5.3], 'malacca'),
    R('malacca', [105, 3], [108.6, 9.5], [110.4, 16], [114, 21.3], 'quanzhou'),
    R('aden', [43.3, 12.8], [40, 17], [37.3, 22.5], [34.5, 26.4], [32.6, 29.9]),
  ] },
  sahara: { name: "サハラ縦断の道", routes: [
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
  { key: 'changan', name: "長安", what: "陸路の東の端" },
  { key: 'kaifeng', name: "開封", what: "北宋の都、1127年まで" },
  { key: 'hangzhou', name: "杭州", what: "南宋の都、1138〜1276年" },
  { key: 'dunhuang', name: "敦煌", what: "タクラマカン砂漠の縁のオアシス;仏教の石窟" },
  { key: 'kashgar', name: "カシュガル", what: "タクラマカン砂漠を回る道が合流するオアシス" },
  { key: 'samarkand', name: "サマルカンド", what: "ソグド人の交易都市;製紙;1370年からティムールの都" },
  { key: 'bukhara', name: "ブハラ", what: "トランスオクシアナのイスラームの学問と交易" },
  { key: 'tabriz', name: "タブリーズ", what: "イル=ハン国の都であり市場、1200年代後半" },
  { key: 'baghdad', name: "バグダード", what: "アッバース朝の都、1258年に略奪された" },
  { key: 'constantinople', name: "コンスタンティノープル", what: "ボスフォラス海峡に面するビザンツ帝国の都" },
  { key: 'caffa', name: "カッファ", what: "クリミアのジェノヴァ人の港" },
  { key: 'venice', name: "ヴェネツィア", what: "イタリアの商人共和国" },
];
// a caravanserai a day's travel apart (about 30–40 km): the figure stands one at each of these fractions of the main route
export const SERAI = { every: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9], km: '30–40' };
// goods each way on the Silk Roads (westbound: red loads; eastbound: blue)
export const SILK_GOODS = { west: ['silk', 'porcelain', 'paper', 'tea'], east: ['horses', 'silver', 'glass', "毛織物と綿織物"] };
// commercial practices (2.1): China's paper money and credit; Muslim and Italian banking (Britannica)
export const MONEY = { flying: "800年代", jiaozi: 1024, yuanChao: 1260, medici: 1397, camelKg: '150–250' };

// ---------- 2.2 the Mongol Empire, conquered region by region (approximate; a schematic of control, not a survey) ----------
// kh: the khanate it fell to after the empire split (yuan, chagatai, ilkhanate, horde). Order matters: the first region
// that holds a tile claims it.
export const MON = { run: RUN, y0: 1200, y1: 1300, split: 1260, kublai: 1294 };
export const monYear = c => lerpYear(c, MON.run, MON.y0, MON.y1, 0.04, 0.8);
export const KHANATES = [
  { key: 'yuan', name: "元朝", capital: "大都(北京)", ruled: "中国、モンゴル、高麗(属国)、チベット", end: "1368年(明に中国から追われた)" },
  { key: 'chagatai', name: "チャガタイ=ハン国", capital: "アルマリク", ruled: "中央アジア", end: "1340年代に分裂;東部は1600年代まで続いた" },
  { key: 'ilkhanate', name: "イル=ハン国", capital: "タブリーズ", ruled: "ペルシア、イラク、コーカサス、アナトリア東部", end: "1335年以降に崩壊" },
  { key: 'horde', name: "キプチャク=ハン国", capital: "サライ", ruled: "西のステップ;ルーシの諸公が貢納した", end: '1502' },
];
const C = (t, ...n) => n.includes(t.country);
export const MONGOL = [
  { name: "モンゴルの故地", kh: 'yuan', d0: 1204, d1: 1206, seed: PL.karakorum, where: t => C(t, "モンゴル") || (C(t, 'Russia') && t.lat < 53 && t.lon > 88 && t.lon < 120) },
  { name: "タングートの西夏", kh: 'yuan', d0: 1209, d1: 1227, seed: [106.3, 38.5], where: t => C(t, 'China') && t.lon >= 96 && t.lon < 110 && t.lat >= 34 },
  { name: "華北の金", kh: 'yuan', d0: 1211, d1: 1234, seed: PL.khanbaliq, where: t => C(t, 'China') && t.lon >= 110 && t.lat >= 33 },
  { name: "カラ=キタイ", kh: 'chagatai', d0: 1218, d1: 1219, seed: [75.2, 42.75], where: t => (C(t, 'China') && t.lon < 96 && t.lat >= 35) || C(t, "キルギス") || (C(t, "カザフスタン") && t.lat < 46 && t.lon > 68) },
  { name: "ホラズム:トランスオクシアナ", kh: 'chagatai', d0: 1219, d1: 1221, seed: PL.otrar, where: t => C(t, "ウズベキスタン", "タジキスタン") || (C(t, "カザフスタン") && t.lat < 46) },
  { name: "ホラズム:ホラーサーン", kh: 'ilkhanate', d0: 1220, d1: 1222, seed: PL.merv, where: t => C(t, "トルクメニスタン", "アフガニスタン") || (C(t, 'Iran') && t.lon >= 54) },
  { name: "ペルシアとコーカサス", kh: 'ilkhanate', d0: 1231, d1: 1240, seed: PL.tabriz, where: t => C(t, 'Iran', "アゼルバイジャン", "アルメニア", "ジョージア") },
  { name: "高麗(属国)", kh: 'yuan', d0: 1231, d1: 1259, seed: [126.55, 37.97], where: t => C(t, "北朝鮮", "韓国") },
  { name: "西のステップとルーシ", kh: 'horde', d0: 1236, d1: 1241, seed: [49.1, 54.98], where: t => C(t, "ウクライナ", "カザフスタン") || (C(t, 'Russia') && t.lat < 58 && t.lon > 30 && t.lon < 88) },
  { name: "アナトリア(ルーム=セルジューク朝、属国)", kh: 'ilkhanate', d0: 1243, d1: 1244, seed: [39.5, 40.2], where: t => C(t, "トルコ") && t.lon >= 31 },
  { name: "チベット", kh: 'yuan', d0: 1247, d1: 1252, seed: [91.1, 29.65], where: t => C(t, 'China') && t.lon < 100 && t.lat < 35 && t.lat > 27.5 },
  { name: "大理(雲南)", kh: 'yuan', d0: 1253, d1: 1254, seed: [100.2, 25.6], where: t => C(t, 'China') && t.lon < 106 && t.lat < 29 },
  { name: "イラクとバグダード", kh: 'ilkhanate', d0: 1258, d1: 1259, seed: PL.baghdad, where: t => C(t, "イラク") },
  { name: "南宋", kh: 'yuan', d0: 1268, d1: 1279, seed: [112.1, 32.0], where: t => C(t, 'China') && t.lon >= 100 && t.lat < 34 },
];
export const monNow = y => { let r = null; for (const m of MONGOL) if (m.d0 <= y + 1e-6) r = m; return r; };
// states that held the Mongols off (blue), each from the year it did
export const RESIST = [
  { key: 'mamluk', name: "マムルーク朝のエジプトとシリア", y: 1260, what: "1260年にアイン=ジャールートで勝利", where: t => C(t, "エジプト", "イスラエル", "パレスチナ", "レバノン", "ヨルダン", "シリア") },
  { key: 'delhi', name: "デリー=スルタン朝", y: 1206, what: "1290〜1300年代にモンゴルの侵攻を退けた", where: t => (C(t, 'India') && t.lat > 21.5) || C(t, "パキスタン") },
  { key: 'japan', name: "日本", y: 1274, what: "1274年と1281年の侵攻は失敗", where: t => C(t, "日本") },
  { key: 'viet', name: "大越", y: 1258, what: "1258年、1285年、1288年の侵攻を撃退", where: t => C(t, "ベトナム") && t.lat > 16 },
];
// the places that rise as the year reaches them (pal: red the Mongols' doing; blue a defeat of them)
export const MPLACES = [
  { key: 'karakorum', name: "カラコルム", y: 1220, lon: 102.8, lat: 47.2, pal: 'red', text: "1220年ごろに築かれたモンゴルの都" },
  { key: 'zhongdu', name: "中都", y: 1215, lon: 116.4, lat: 39.9, pal: 'red', text: "金の都(北京)、1215年に陥落" },
  { key: 'samarkand', name: "サマルカンド", y: 1220, lon: 67.0, lat: 39.65, pal: 'red', text: "ブハラとサマルカンドが1220年に占領される" },
  { key: 'kyiv', name: "キエフ", y: 1240, lon: 30.5, lat: 50.45, pal: 'red', text: "1240年12月に略奪された" },
  { key: 'baghdad', name: "バグダード", y: 1258, lon: 44.4, lat: 33.3, pal: 'red', text: "1258年2月にフレグが略奪;アッバース朝のカリフ制が終わる" },
  { key: 'ain-jalut', name: "アイン=ジャールート", y: 1260, lon: 35.35, lat: 32.55, pal: 'blue', text: "1260年9月、マムルーク朝がモンゴルを破る" },
  { key: 'hakata-bay', name: "博多湾", y: 1274, lon: 130.4, lat: 33.6, pal: 'blue', text: "1274年と1281年の日本侵攻は失敗" },
  { key: 'hangzhou', name: "杭州", y: 1276, lon: 120.15, lat: 30.25, pal: 'red', text: "1276年に南宋の都が降伏" },
];
export const MON_FACTS = { area: "23–24百万km²", chinggis: 1206, died: 1227, legnica: 1241, yuan: 1271, song: 1279, maragha: 1259, ghazan: 1295, ming: 1368, paper: 1260 };

// ---------- 2.3 the Indian Ocean: a year of monsoons; ships out and back with them; Zheng He ----------
// The southwest monsoon blows from about June to September, the northeast from about December to March (NOAA, IMD).
// Month m runs 0–12 over the run; wind(m) > 0 blows from the southwest (toward India and China), < 0 from the northeast.
export const IND = { run: RUN };
export const month = c => 12 * frac(c / IND.run);
export const wind = c => Math.sin(TAU * (month(c) - 4) / 12);                   // +1 in July, −1 in January
export const sailU = c => (1 - Math.cos(TAU * (month(c) - 4) / 12)) / 2;       // 0 at the south-west end in April, 1 at the north-east end in October
export const MONTHS = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
export const windText = c => { const w = wind(c); return Math.abs(w) < 0.35 ? "風が変わる" : w > 0 ? "南西モンスーン:船がインドと中国へ向かう" : "北東モンスーン:船がアラビアとアフリカへ向かう"; };
// the ships' routes, each from its south-west end to its north-east end; kind: dhow (one mast) or junk (three)
export const LANES = [
  { key: 'swahili', kind: 'dhow', from: "キルワ", to: "カリカット", pts: R('kilwa', 'mombasa', 'malindi', [48, 2], [60, 7.5], 'calicut') },
  { key: 'arabia', kind: 'dhow', from: "アデン", to: "カンベイ", pts: R('aden', [52, 14.6], [62, 18.5], [70.8, 21.2], 'cambay') },
  { key: 'bengal', kind: 'dhow', from: "カリカット", to: "マラッカ", pts: R('calicut', [77, 7.2], [80.5, 5.4], [92, 6.2], [98.5, 5.3], 'malacca') },
  { key: 'china', kind: 'junk', from: "マラッカ", to: "泉州", pts: R('malacca', [105, 3], [108.6, 9.5], [110.4, 16], [114, 21.3], 'quanzhou') },
];
export const PORTS = [
  { key: 'kilwa', name: "キルワ", what: "スワヒリの都市国家;グレート=ジンバブエの金がここを通った" },
  { key: 'mombasa', name: "モンバサ", what: "スワヒリの港" }, { key: 'mogadishu', name: "モガディシュ", what: "ソマリの港とスルタン国" },
  { key: 'aden', name: "アデン", what: "紅海とエジプトへの玄関" }, { key: 'hormuz', name: "ホルムズ", what: "ペルシア湾口の島の港" },
  { key: 'cambay', name: "カンベイ", what: "綿織物を扱うグジャラートの港" }, { key: 'calicut', name: "カリカット", what: "マラバール海岸の胡椒の港" },
  { key: 'malacca', name: "マラッカ", what: "1400年ごろに建てられた海峡のスルタン国" }, { key: 'quanzhou', name: "泉州", what: "中国の大港;ムスリムとヒンドゥー教徒の商人が住んでいた" },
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
export const STATES = { gujarat: 1407, malacca: 1400, zimbabwe: '1200–1450', zimPop: "10,000人以上" };

// ---------- 2.4 the trans-Saharan trade: Mali growing, caravans each way, Mansa Musa's hajj ----------
// the year runs to the hajj (1324), holds there while the hajj draws, then runs on to Ibn Battuta's visit and 1360
export const SAH = { run: RUN, y0: 1220, hajj: 1324, y1: 1360 };
export const sahYear = c => { const u = frac(c / SAH.run);
  return SAH.y0 + ((SAH.hajj - SAH.y0) * smooth(0.04, 0.4, u) + smooth(0.4, 0.72, u) + (SAH.y1 - SAH.hajj - 1) * smooth(0.72, 0.85, u)) * (1 - smooth(0.9, 1, u)); };
// Mali at its height, about 1350 (approximate), spreading from Niani after Sundiata's victory at Kirina (c. 1235)
export const MALI = { kirina: 1235, peak: 1340, seed: PL.niani,
  poly: [[-17.3, 14.8], [-16.6, 12.3], [-13.5, 11.2], [-11, 9.3], [-8, 8.8], [-5.5, 10], [-3.5, 11], [-1, 12.6], [1.2, 13.6], [2.6, 15.5], [1.8, 17.4], [-1, 18.2], [-4, 19.2], [-7, 18.4], [-10, 17.6], [-13.5, 17], [-16.4, 16.5]] };
export const MUSA = { reign: "1312年ごろ〜1337年", hajj: 1324, back: 1325, mosque: 1327, route: R('niani', 'walata', 'tuat', [12, 28.3], [22, 29.6], 'cairo', [33.6, 28.4], [36.6, 25.3], 'mecca') };
export const MUSA_T = { start: 0.42, grow: 0.28, wipe: [0.9, 0.97] };   // the hajj draws while the year holds at 1324–1325
export const musaU = c => smooth(MUSA_T.start, MUSA_T.start + MUSA_T.grow, frac(c / SAH.run));
export const musaWipe = c => smooth(...MUSA_T.wipe, frac(c / SAH.run));
export const TRADE = { north: ['gold', 'ivory', "奴隷にされた人びと", "コーラの実"], south: ['salt', 'copper', 'horses', 'cloth', 'books'] };
export const STOWNS = [
  { key: 'timbuktu', name: "トンブクトゥ", what: "ニジェール川の港でイスラームの学問の中心" }, { key: 'gao', name: "ガオ", what: "ニジェール川の町、1325年ごろからマリ領" },
  { key: 'djenne', name: "ジェンネ", what: "ニジェール内陸デルタの市場" }, { key: 'niani', name: "ニアニ", what: "マリの都と考えられる(場所は議論がある)" },
  { key: 'walata', name: "ワラタ", what: "砂漠の縁の終点" }, { key: 'sijilmasa', name: "シジルマサ", what: "北の終点、モロッコ" },
  { key: 'fez', name: "フェズ", what: "マリーン朝の都" }, { key: 'tunis', name: "チュニス", what: "ハフス朝の都" }, { key: 'tripoli', name: "トリポリ", what: 'port' },
  { key: 'cairo', name: "カイロ", what: "マムルーク朝の都" }, { key: 'mecca', name: "メッカ", what: "巡礼の目的地" },
];
export const IBN_MALI = { y: 1352, back: 1353 };

// ---------- 2.5 travellers: Ibn Battuta, Marco Polo, Margery Kempe (Britannica; routes simplified) ----------
// each stop: [lon, lat, year, place]; the traveller rides his route in his own slot of the run
export const TRAV = [
  { key: 'ibn', who: "イブン=バットゥータ", pal: 'red', years: '1325–1354', from: "タンジール", km: "約120,000km(推定は分かれる)", book: "『旅行記(リフラ)』、イブン=ジュザイイに口述、1355年",
    stops: [[-5.8, 35.77, 1325, "タンジール"], [10.18, 36.8, 1325, "チュニス"], [31.24, 30.04, 1326, "カイロ"], [36.3, 33.5, 1326, "ダマスクス"], [39.83, 21.42, 1326, "メッカ"],
      [44.4, 33.3, 1327, "バグダード"], [45.0, 12.8, 1330, "アデン"], [45.34, 2.04, 1331, "モガディシュ"], [39.5, -8.96, 1331, "キルワ"], [56.3, 27.1, 1332, "ホルムズ"],
      [28.98, 41.0, 1332, "コンスタンティノープル"], [47.5, 47.4, 1333, "サライ"], [67.0, 39.65, 1333, "サマルカンド"], [77.2, 28.6, 1334, "デリー"], [75.78, 11.25, 1342, "カリカット"],
      [73.5, 4.2, 1343, "モルディブ"], [91.8, 22.3, 1345, "ベンガル"], [97.1, 5.2, 1345, "スマトラ"], [118.6, 24.9, 1345, "泉州"],
      [97.1, 5.2, 1347, "スマトラ"], [75.78, 11.25, 1347, "カリカット"], [56.3, 27.1, 1347, "ホルムズ"], [36.3, 33.5, 1348, "ダマスクス"], [-5.0, 34.03, 1349, "フェズ"],
      [-4.98, 23.6, 1352, "タガザ"], [-8.4, 11.4, 1352, "マリ"], [-3.0, 16.77, 1353, "トンブクトゥ"], [-5.0, 34.03, 1354, "フェズ"]] },
  { key: 'polo', who: "マルコ=ポーロ", pal: 'blue', years: '1271–1295', from: "ヴェネツィア", book: "『東方見聞録』、1298年ごろ、ジェノヴァの牢獄でピサのルスティケロに語った",
    stops: [[12.3, 45.4, 1271, "ヴェネツィア"], [35.07, 32.93, 1271, "アッコ"], [46.3, 38.1, 1272, "タブリーズ"], [56.3, 27.1, 1272, "ホルムズ"], [66.9, 36.76, 1273, "バルフ"],
      [76.0, 39.5, 1274, "カシュガル"], [94.7, 40.1, 1274, "敦煌"], [116.2, 42.36, 1275, "上都"], [116.4, 39.9, 1276, "大都"], [118.6, 24.9, 1291, "泉州"],
      [109.2, 13.8, 1292, "チャンパ"], [97.1, 5.2, 1292, "スマトラ"], [80.0, 7.0, 1293, "スリランカ"], [56.3, 27.1, 1293, "ホルムズ"], [46.3, 38.1, 1294, "タブリーズ"],
      [39.7, 41.0, 1295, "トレビゾンド"], [28.98, 41.0, 1295, "コンスタンティノープル"], [12.3, 45.4, 1295, "ヴェネツィア"]] },
  { key: 'kempe', who: "マージェリー=ケンプ", pal: 'dark', years: '1413–1415', from: "キングズ=リン", book: "『マージェリー=ケンプの書』、1430年代に口述",
    stops: [[0.4, 52.75, 1413, "キングズ=リン"], [9.17, 47.66, 1413, "コンスタンツ"], [12.3, 45.4, 1414, "ヴェネツィア"], [34.75, 32.05, 1414, "ヤッファ"], [35.23, 31.78, 1414, "エルサレム"],
      [12.3, 45.4, 1414, "ヴェネツィア"], [12.6, 43.07, 1414, "アッシジ"], [12.5, 41.9, 1414, "ローマ"], [0.4, 52.75, 1415, "キングズ=リン"]] },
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
export const PLAGUE = { run: RUN, y0: 1336, y1: 1354, caffa: 1346, messina: 1347, europe: "3分の1から2分の1(60%に達するという推定もある)", egypt: "約3分の1" };
export const plagueYear = c => lerpYear(c, PLAGUE.run, PLAGUE.y0, PLAGUE.y1, 0.04, 0.8);
export const SPREAD = [
  { name: "イシク=クル湖付近", d0: 1338, d1: 1340, seed: [75.5, 42.6], where: t => C(t, "キルギス") || (C(t, "カザフスタン") && t.lat < 46 && t.lon > 66) },
  { name: "ヴォルガ川下流(キプチャク=ハン国)", d0: 1345, d1: 1346.5, seed: PL.sarai, where: t => C(t, "カザフスタン") || (C(t, 'Russia') && t.lat < 52 && t.lon > 38 && t.lon < 60) },
  { name: "クリミアのカッファ", d0: 1346, d1: 1346.6, seed: PL.caffa, where: t => C(t, "ウクライナ") && t.lat < 46.4 },
  { name: "コンスタンティノープルとバルカン", d0: 1347, d1: 1348.5, seed: PL.constantinople, where: t => C(t, "トルコ", "ギリシャ", "ブルガリア", "マケドニア", "アルバニア", "セルビア", "モンテネグロ", "コソボ", "ボスニア・ヘルツェゴビナ", "キプロス", "ルーマニア", "モルドバ") },
  { name: "シチリアとイタリア", d0: 1347.8, d1: 1348.7, seed: [15.55, 38.19], where: t => C(t, "イタリア", "スロベニア", "クロアチア") },
  { name: "エジプト", d0: 1347.8, d1: 1349, seed: PL.alexandria, where: t => C(t, "エジプト") || (C(t, "リビア") && t.lon > 20 && t.lat > 29) },
  { name: "フランス", d0: 1347.9, d1: 1349, seed: [5.37, 43.3], where: t => C(t, "フランス", "スイス", "ベルギー", "ルクセンブルク") },
  { name: "シリア、パレスチナ、イラク", d0: 1348, d1: 1349.5, seed: [34.45, 31.5], where: t => C(t, "イスラエル", "パレスチナ", "レバノン", "シリア", "ヨルダン", "イラク") },
  { name: "スペインとポルトガル", d0: 1348, d1: 1349.3, seed: [2.65, 39.57], where: t => C(t, "スペイン", "ポルトガル") },
  { name: "北アフリカ", d0: 1348, d1: 1349.5, seed: PL.tunis, where: t => (C(t, "チュニジア")) || (C(t, "アルジェリア") && t.lat > 33.5) || (C(t, "リビア") && t.lat > 30.5) || (C(t, "モロッコ") && t.lat > 31) },
  { name: "イングランドとアイルランド", d0: 1348.5, d1: 1350, seed: [-2.46, 50.6], where: t => C(t, 'United Kingdom', "アイルランド") },
  { name: "ドイツと中央ヨーロッパ", d0: 1348.5, d1: 1350.5, seed: [11, 47.5], where: t => C(t, "ドイツ", "オーストリア", "チェコ", "ハンガリー", "スロバキア", "オランダ", "デンマーク") },
  { name: "メッカ", d0: 1349, d1: 1349.5, seed: PL.mecca, where: t => C(t, "サウジアラビア") && t.lon < 42 && t.lat > 19 },
  { name: "ノルウェーとスウェーデン", d0: 1349.3, d1: 1350.5, seed: [5.32, 60.39], where: t => C(t, "ノルウェー", "スウェーデン") },
  { name: "ポーランド、バルト海沿岸、ルーシ", d0: 1350.5, d1: 1353.5, seed: [28.3, 57.8], where: t => C(t, "ポーランド", "リトアニア", "ラトビア", "エストニア", "ベラルーシ", "フィンランド", "ウクライナ") || (C(t, 'Russia') && t.lat >= 52 && t.lon < 45) },
];
export const spreadNow = y => { let r = null; for (const s of SPREAD) if (s.d0 <= y + 1e-6) r = s; return r; };
// crops that moved along the same routes (blue), drawn growing in turn over the run
export const CROPS = [
  { key: 'champa', name: "占城稲(チャンパ米)", what: "チャンパ(ベトナム)から宋の中国へ;干ばつに強く、早く実り、年に二度収穫できる", y: 1012,
    pts: R([108.6, 13.8], [109.8, 16.5], [109.6, 19.6], [113, 21.8], [117, 23.6], [119.3, 26.1], [119.6, 29.5], [118.8, 32.06]) },
  { key: 'banana', name: "バナナ", what: "東南アジアからインド洋を越えて東アフリカへ、さらに内陸へ", y: null,
    pts: R([104, -3], [92, -6], [75, -9], [58, -13.5], [47.8, -15.2], [41.5, -11], [39.3, -6.8], [34, -4], [30, -1.5]) },
  { key: 'citrus', name: 'citrus', what: "ムスリムの農民と商人によって西のシチリアとアンダルスに運ばれた、ダイダイ、レモン、ライム", y: null,
    pts: R([73, 22.5], [61, 25.5], [53, 31], [44.4, 33.3], [36.3, 33.5], [30.5, 30.6], [20, 32.2], [10.18, 36.8], [13.4, 37.6], [3, 37.2], [-4.8, 37.9]) },
];
export const CROP_T = { start: 0.05, step: 0.24, grow: 0.2, wipe: [0.9, 0.97] };
export const cropU = (c, i) => { const s = CROP_T.start + CROP_T.step * i; return smooth(s, s + CROP_T.grow, frac(c / RUN)); };
export const cropWipe = c => smooth(...CROP_T.wipe, frac(c / RUN));
export const CHAMPA = { y: 1012, emperor: "真宗", chinaPop: "100百万" };

// ---------- 2.7 the period on one strip, coloured by network ----------
// net: mon (the Mongols and the Silk Roads, red), ocean (blue), sahara (dark), cul (travel, plague and ideas, ink)
export const TIME = { run: RUN, from: 1200, to: 1450 };
export const timeYear = c => lerpYear(c, TIME.run, TIME.from, TIME.to, 0.03, 0.85);
export const EVENTS = [
  { y: 1206, net: 'mon', short: "チンギス=ハン", text: "テムジンがモンゴルのチンギス=ハンとして推戴される" },
  { y: 1220, net: 'mon', short: "サマルカンド", text: "モンゴル軍、ブハラとサマルカンドを占領" },
  { y: 1235, net: 'sahara', short: "キリナ", text: "スンジャータ=ケイタがキリナで勝利;マリ帝国が興る(1235年ごろ)" },
  { y: 1240, net: 'mon', short: "キエフ", text: "モンゴル軍、キエフを略奪" },
  { y: 1258, net: 'mon', short: "バグダード", text: "フレグがバグダードを略奪;アッバース朝のカリフ制が終わる" },
  { y: 1260, net: 'mon', short: "アイン=ジャールート", text: "マムルーク朝がアイン=ジャールートでモンゴルを破る" },
  { y: 1271, net: 'mon', short: "元", text: "フビライ=ハン、元朝を建てる" },
  { y: 1279, net: 'mon', short: "宋の滅亡", text: "元が南宋の征服を完了する" },
  { y: 1295, net: 'cul', short: "ポーロ帰国", text: "マルコ=ポーロ、ヴェネツィアに帰る" },
  { y: 1324, net: 'sahara', short: "マンサ=ムーサ", text: "マリのマンサ=ムーサ、メッカ巡礼の途中でカイロを通る" },
  { y: 1325, net: 'cul', short: "イブン=バットゥータ", text: "イブン=バットゥータがタンジールを出発;1354年まで旅を続ける" },
  { y: 1347, net: 'cul', short: "黒死病", text: "疫病がコンスタンティノープルと地中海に達する" },
  { y: 1368, net: 'mon', short: "明", text: "明が元を中国から追い出す" },
  { y: 1400, net: 'ocean', short: "マラッカ", text: "マラッカの建設(1400年ごろ)" },
  { y: 1405, net: 'ocean', short: "鄭和", text: "鄭和の七度の航海の最初" },
  { y: 1413, net: 'cul', short: "ケンプ", text: "マージェリー=ケンプ、エルサレムへ出発" },
  { y: 1433, net: 'ocean', short: "航海の終わり", text: "鄭和の最後の航海が帰還;明が航海を打ち切る" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1250, b: 1350, name: "パクス=モンゴリカ(おおよそ)", net: 'mon' }, { a: 1235, b: 1450, name: "マリ帝国", net: 'sahara' },
  { a: 1346, b: 1353, name: "黒死病", net: 'cul' }, { a: 1405, b: 1433, name: "鄭和の航海", net: 'ocean' },
];
// the comparison (2.7): the three networks, row by row
export const COMPARE = [
  { row: "運ぶもの", silk: "ラクダと馬の隊商", ocean: "ダウ船とジャンク船、モンスーンの風で", sahara: "ラクダの隊商" },
  { row: 'technology', silk: "隊商宿、紙幣、為替手形", ocean: "羅針盤、アストロラーベ、三角帆、舵と隔壁を備えたジャンク船", sahara: "ラクダの鞍" },
  { row: 'goods', silk: "絹、磁器、馬、銀", ocean: "織物、香辛料、磁器、金、象牙、木材、米", sahara: "金、塩、象牙、奴隷にされた人びと" },
  { row: "成長した国家", silk: "モンゴルのハン国;ヴェネツィアとジェノヴァ", ocean: "スワヒリの都市国家、グジャラート、マラッカ", sahara: "マリ(のちにソンガイ)" },
  { row: "広まったもの", silk: "仏教、イスラーム、紙、火薬、疫病", ocean: "イスラーム、ヒンドゥー教と仏教、商人のディアスポラ", sahara: "イスラームとアラビア語の学問" },
];
export const NET_PAL = { mon: 'red', silk: 'red', ocean: 'blue', sahara: 'dark', cul: 'ink' };
