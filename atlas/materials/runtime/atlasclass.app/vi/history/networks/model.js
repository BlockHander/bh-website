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
  silk: { name: "Con đường Tơ lụa", routes: [
    R('changan', 'lanzhou', 'dunhuang', 'turfan', 'kucha', 'kashgar', 'samarkand', 'bukhara', 'merv', 'nishapur', 'rayy', 'tabriz', 'trebizond', [33, 41.9], 'constantinople'),
    R('otrar', [60, 45.5], 'sarai', 'tana', 'caffa'),
    R('rayy', [48.5, 34.8], 'baghdad', 'aleppo'),
    R('constantinople', [26.2, 40.1], [24.3, 37.9], [21.6, 36.6], [19.5, 39.7], [17.2, 42.2], 'venice'),
  ] },
  ocean: { name: "Ấn Độ Dương", routes: [
    R('kilwa', 'mombasa', 'malindi', 'mogadishu', [51.2, 11.9], 'aden'),
    R('aden', [52, 14.6], [58.6, 20.6], [59, 23.6], 'hormuz'),
    R('aden', [55, 12.5], [65, 12.3], 'calicut'),
    R('calicut', [77, 7.2], [80.5, 5.4], [92, 6.2], [98.5, 5.3], 'malacca'),
    R('malacca', [105, 3], [108.6, 9.5], [110.4, 16], [114, 21.3], 'quanzhou'),
    R('aden', [43.3, 12.8], [40, 17], [37.3, 22.5], [34.5, 26.4], [32.6, 29.9]),
  ] },
  sahara: { name: "các tuyến xuyên Sahara", routes: [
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
  { key: 'changan', name: "Trường An", what: "điểm cuối phía đông của các tuyến đường bộ" },
  { key: 'kaifeng', name: "Khai Phong", what: "kinh đô Bắc Tống, đến 1127" },
  { key: 'hangzhou', name: "Hàng Châu", what: "kinh đô Nam Tống, 1138–1276" },
  { key: 'dunhuang', name: "Đôn Hoàng", what: "ốc đảo ở rìa sa mạc Taklamakan; các hang động Phật giáo" },
  { key: 'kashgar', name: "Kashgar", what: "ốc đảo nơi các tuyến quanh Taklamakan gặp nhau" },
  { key: 'samarkand', name: "Samarkand", what: "thành phố buôn bán của người Sogd; nghề làm giấy; kinh đô của Timur từ 1370" },
  { key: 'bukhara', name: "Bukhara", what: "học vấn và thương mại Hồi giáo ở Transoxiana" },
  { key: 'tabriz', name: "Tabriz", what: "kinh đô và chợ của Hãn quốc Y Nhi, cuối những năm 1200" },
  { key: 'baghdad', name: "Baghdad", what: "kinh đô Abbasid, bị cướp phá năm 1258" },
  { key: 'constantinople', name: "Constantinople", what: "kinh đô Byzantine bên eo biển Bosporus" },
  { key: 'caffa', name: "Caffa", what: "cảng của người Genoa ở Crimea" },
  { key: 'venice', name: "Venice", what: "nước cộng hòa thương nhân Ý" },
];
// a caravanserai a day's travel apart (about 30–40 km): the figure stands one at each of these fractions of the main route
export const SERAI = { every: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9], km: '30–40' };
// goods each way on the Silk Roads (westbound: red loads; eastbound: blue)
export const SILK_GOODS = { west: ['silk', 'porcelain', 'paper', 'tea'], east: ['horses', 'silver', 'glass', "vải len và vải bông"] };
// commercial practices (2.1): China's paper money and credit; Muslim and Italian banking (Britannica)
export const MONEY = { flying: "những năm 800", jiaozi: 1024, yuanChao: 1260, medici: 1397, camelKg: '150–250' };

// ---------- 2.2 the Mongol Empire, conquered region by region (approximate; a schematic of control, not a survey) ----------
// kh: the khanate it fell to after the empire split (yuan, chagatai, ilkhanate, horde). Order matters: the first region
// that holds a tile claims it.
export const MON = { run: RUN, y0: 1200, y1: 1300, split: 1260, kublai: 1294 };
export const monYear = c => lerpYear(c, MON.run, MON.y0, MON.y1, 0.04, 0.8);
export const KHANATES = [
  { key: 'yuan', name: "Triều Nguyên", capital: "Khanbaliq (Bắc Kinh)", ruled: "Trung Quốc, Mông Cổ, Triều Tiên (chư hầu), Tây Tạng", end: "1368 (bị nhà Minh đuổi khỏi Trung Quốc)" },
  { key: 'chagatai', name: "Hãn quốc Sát Hợp Đài", capital: "Almaliq", ruled: "Trung Á", end: "chia tách vào những năm 1340; phần phía đông kéo dài đến những năm 1600" },
  { key: 'ilkhanate', name: "Hãn quốc Y Nhi", capital: "Tabriz", ruled: "Ba Tư, Iraq, Kavkaz, đông Anatolia", end: "tan rã sau 1335" },
  { key: 'horde', name: "Hãn quốc Kim Trướng", capital: "Sarai", ruled: "thảo nguyên phía tây; các công quốc Rus’ nộp cống cho họ", end: '1502' },
];
const C = (t, ...n) => n.includes(t.country);
export const MONGOL = [
  { name: "quê hương của người Mông Cổ", kh: 'yuan', d0: 1204, d1: 1206, seed: PL.karakorum, where: t => C(t, "Mông Cổ") || (C(t, 'Russia') && t.lat < 53 && t.lon > 88 && t.lon < 120) },
  { name: "vương quốc Tangut Tây Hạ", kh: 'yuan', d0: 1209, d1: 1227, seed: [106.3, 38.5], where: t => C(t, 'China') && t.lon >= 96 && t.lon < 110 && t.lat >= 34 },
  { name: "nhà Kim ở miền bắc Trung Quốc", kh: 'yuan', d0: 1211, d1: 1234, seed: PL.khanbaliq, where: t => C(t, 'China') && t.lon >= 110 && t.lat >= 33 },
  { name: "Tây Liêu", kh: 'chagatai', d0: 1218, d1: 1219, seed: [75.2, 42.75], where: t => (C(t, 'China') && t.lon < 96 && t.lat >= 35) || C(t, "Kyrgyzstan") || (C(t, "Kazakhstan") && t.lat < 46 && t.lon > 68) },
  { name: "Khwarazm: Transoxiana", kh: 'chagatai', d0: 1219, d1: 1221, seed: PL.otrar, where: t => C(t, "Uzbekistan", "Tajikistan") || (C(t, "Kazakhstan") && t.lat < 46) },
  { name: "Khwarazm: Khorasan", kh: 'ilkhanate', d0: 1220, d1: 1222, seed: PL.merv, where: t => C(t, "Turkmenistan", "Afghanistan") || (C(t, 'Iran') && t.lon >= 54) },
  { name: "Ba Tư và Kavkaz", kh: 'ilkhanate', d0: 1231, d1: 1240, seed: PL.tabriz, where: t => C(t, 'Iran', "Azerbaijan", "Armenia", "Georgia") },
  { name: "Triều Tiên (chư hầu)", kh: 'yuan', d0: 1231, d1: 1259, seed: [126.55, 37.97], where: t => C(t, "Triều Tiên", "Hàn Quốc") },
  { name: "thảo nguyên phía tây và các công quốc Rus’", kh: 'horde', d0: 1236, d1: 1241, seed: [49.1, 54.98], where: t => C(t, "Ukraine", "Kazakhstan") || (C(t, 'Russia') && t.lat < 58 && t.lon > 30 && t.lon < 88) },
  { name: "Anatolia (người Seljuk xứ Rum, chư hầu)", kh: 'ilkhanate', d0: 1243, d1: 1244, seed: [39.5, 40.2], where: t => C(t, "Thổ Nhĩ Kỳ") && t.lon >= 31 },
  { name: "Tây Tạng", kh: 'yuan', d0: 1247, d1: 1252, seed: [91.1, 29.65], where: t => C(t, 'China') && t.lon < 100 && t.lat < 35 && t.lat > 27.5 },
  { name: "Đại Lý (Vân Nam)", kh: 'yuan', d0: 1253, d1: 1254, seed: [100.2, 25.6], where: t => C(t, 'China') && t.lon < 106 && t.lat < 29 },
  { name: "Iraq và Baghdad", kh: 'ilkhanate', d0: 1258, d1: 1259, seed: PL.baghdad, where: t => C(t, "Iraq") },
  { name: "Nam Tống", kh: 'yuan', d0: 1268, d1: 1279, seed: [112.1, 32.0], where: t => C(t, 'China') && t.lon >= 100 && t.lat < 34 },
];
export const monNow = y => { let r = null; for (const m of MONGOL) if (m.d0 <= y + 1e-6) r = m; return r; };
// states that held the Mongols off (blue), each from the year it did
export const RESIST = [
  { key: 'mamluk', name: "Mamluk ở Ai Cập và Syria", y: 1260, what: "thắng ở Ain Jalut, 1260", where: t => C(t, "Ai Cập", "Israel", "Palestine", "Lebanon", "Jordan", "Syria") },
  { key: 'delhi', name: "Vương quốc Hồi giáo Delhi", y: 1206, what: "đẩy lùi các cuộc xâm lược của Mông Cổ, những năm 1290–1300", where: t => (C(t, 'India') && t.lat > 21.5) || C(t, "Pakistan") },
  { key: 'japan', name: "Nhật Bản", y: 1274, what: "các cuộc xâm lược thất bại, 1274 và 1281", where: t => C(t, "Nhật Bản") },
  { key: 'viet', name: "Đại Việt", y: 1258, what: "đánh lui các cuộc xâm lược, 1258, 1285 và 1288", where: t => C(t, "Việt Nam") && t.lat > 16 },
];
// the places that rise as the year reaches them (pal: red the Mongols' doing; blue a defeat of them)
export const MPLACES = [
  { key: 'karakorum', name: "Karakorum", y: 1220, lon: 102.8, lat: 47.2, pal: 'red', text: "kinh đô Mông Cổ, lập khoảng 1220" },
  { key: 'zhongdu', name: "Trung Đô", y: 1215, lon: 116.4, lat: 39.9, pal: 'red', text: "kinh đô nhà Kim (Bắc Kinh) thất thủ, 1215" },
  { key: 'samarkand', name: "Samarkand", y: 1220, lon: 67.0, lat: 39.65, pal: 'red', text: "Bukhara và Samarkand bị chiếm, 1220" },
  { key: 'kyiv', name: "Kyiv", y: 1240, lon: 30.5, lat: 50.45, pal: 'red', text: "bị cướp phá, tháng 12 năm 1240" },
  { key: 'baghdad', name: "Baghdad", y: 1258, lon: 44.4, lat: 33.3, pal: 'red', text: "bị Hülegü cướp phá, tháng 2 năm 1258; triều đại caliph Abbasid chấm dứt" },
  { key: 'ain-jalut', name: "Ain Jalut", y: 1260, lon: 35.35, lat: 32.55, pal: 'blue', text: "quân Mamluk đánh bại quân Mông Cổ, tháng 9 năm 1260" },
  { key: 'hakata-bay', name: "Vịnh Hakata", y: 1274, lon: 130.4, lat: 33.6, pal: 'blue', text: "các cuộc xâm lược Nhật Bản thất bại, 1274 và 1281" },
  { key: 'hangzhou', name: "Hàng Châu", y: 1276, lon: 120.15, lat: 30.25, pal: 'red', text: "kinh đô nhà Tống đầu hàng, 1276" },
];
export const MON_FACTS = { area: "23–24 triệu km²", chinggis: 1206, died: 1227, legnica: 1241, yuan: 1271, song: 1279, maragha: 1259, ghazan: 1295, ming: 1368, paper: 1260 };

// ---------- 2.3 the Indian Ocean: a year of monsoons; ships out and back with them; Zheng He ----------
// The southwest monsoon blows from about June to September, the northeast from about December to March (NOAA, IMD).
// Month m runs 0–12 over the run; wind(m) > 0 blows from the southwest (toward India and China), < 0 from the northeast.
export const IND = { run: RUN };
export const month = c => 12 * frac(c / IND.run);
export const wind = c => Math.sin(TAU * (month(c) - 4) / 12);                   // +1 in July, −1 in January
export const sailU = c => (1 - Math.cos(TAU * (month(c) - 4) / 12)) / 2;       // 0 at the south-west end in April, 1 at the north-east end in October
export const MONTHS = ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"];
export const windText = c => { const w = wind(c); return Math.abs(w) < 0.35 ? "gió đổi hướng" : w > 0 ? "gió mùa tây nam: tàu đi Ấn Độ và Trung Quốc" : "gió mùa đông bắc: tàu đi Ả Rập và châu Phi"; };
// the ships' routes, each from its south-west end to its north-east end; kind: dhow (one mast) or junk (three)
export const LANES = [
  { key: 'swahili', kind: 'dhow', from: "Kilwa", to: "Calicut", pts: R('kilwa', 'mombasa', 'malindi', [48, 2], [60, 7.5], 'calicut') },
  { key: 'arabia', kind: 'dhow', from: "Aden", to: "Cambay", pts: R('aden', [52, 14.6], [62, 18.5], [70.8, 21.2], 'cambay') },
  { key: 'bengal', kind: 'dhow', from: "Calicut", to: "Malacca", pts: R('calicut', [77, 7.2], [80.5, 5.4], [92, 6.2], [98.5, 5.3], 'malacca') },
  { key: 'china', kind: 'junk', from: "Malacca", to: "Tuyền Châu", pts: R('malacca', [105, 3], [108.6, 9.5], [110.4, 16], [114, 21.3], 'quanzhou') },
];
export const PORTS = [
  { key: 'kilwa', name: "Kilwa", what: "thành bang Swahili; vàng từ Great Zimbabwe đi qua đây" },
  { key: 'mombasa', name: "Mombasa", what: "cảng Swahili" }, { key: 'mogadishu', name: "Mogadishu", what: "cảng và vương quốc Hồi giáo của người Somali" },
  { key: 'aden', name: "Aden", what: "cửa ngõ vào Biển Đỏ và Ai Cập" }, { key: 'hormuz', name: "Hormuz", what: "cảng trên đảo ở cửa vịnh Ba Tư" },
  { key: 'cambay', name: "Cambay", what: "cảng của Gujarat cho vải bông" }, { key: 'calicut', name: "Calicut", what: "cảng hồ tiêu trên bờ biển Malabar" },
  { key: 'malacca', name: "Malacca", what: "vương quốc Hồi giáo bên eo biển, lập khoảng 1400" }, { key: 'quanzhou', name: "Tuyền Châu", what: "cảng lớn của Trung Quốc; thương nhân Hồi giáo và Ấn Độ giáo sống ở đó" },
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
export const STATES = { gujarat: 1407, malacca: 1400, zimbabwe: '1200–1450', zimPop: "10,000 trở lên" };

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
export const TRADE = { north: ['gold', 'ivory', "người bị bắt làm nô lệ", "hạt cola"], south: ['salt', 'copper', 'horses', 'cloth', 'books'] };
export const STOWNS = [
  { key: 'timbuktu', name: "Timbuktu", what: "cảng trên sông Niger và trung tâm học vấn Hồi giáo" }, { key: 'gao', name: "Gao", what: "thị trấn bên sông Niger, thuộc Mali từ khoảng 1325" },
  { key: 'djenne', name: "Djenné", what: "chợ nội địa ở châu thổ sông Niger" }, { key: 'niani', name: "Niani", what: "được cho là kinh đô của Mali (vị trí còn tranh cãi)" },
  { key: 'walata', name: "Walata", what: "điểm cuối ở rìa sa mạc" }, { key: 'sijilmasa', name: "Sijilmasa", what: "điểm cuối phía bắc, Maroc" },
  { key: 'fez', name: "Fez", what: "kinh đô nhà Marinid" }, { key: 'tunis', name: "Tunis", what: "kinh đô nhà Hafsid" }, { key: 'tripoli', name: "Tripoli", what: 'port' },
  { key: 'cairo', name: "Cairo", what: "kinh đô Mamluk" }, { key: 'mecca', name: "Mecca", what: "đích đến của cuộc hành hương hajj" },
];
export const IBN_MALI = { y: 1352, back: 1353 };

// ---------- 2.5 travellers: Ibn Battuta, Marco Polo, Margery Kempe (Britannica; routes simplified) ----------
// each stop: [lon, lat, year, place]; the traveller rides his route in his own slot of the run
export const TRAV = [
  { key: 'ibn', who: "Ibn Battuta", pal: 'red', years: '1325–1354', from: "Tangier", km: "khoảng 120,000 km (ước tính khác nhau)", book: "Rihla, được đọc cho Ibn Juzayy chép, 1355",
    stops: [[-5.8, 35.77, 1325, "Tangier"], [10.18, 36.8, 1325, "Tunis"], [31.24, 30.04, 1326, "Cairo"], [36.3, 33.5, 1326, "Damascus"], [39.83, 21.42, 1326, "Mecca"],
      [44.4, 33.3, 1327, "Baghdad"], [45.0, 12.8, 1330, "Aden"], [45.34, 2.04, 1331, "Mogadishu"], [39.5, -8.96, 1331, "Kilwa"], [56.3, 27.1, 1332, "Hormuz"],
      [28.98, 41.0, 1332, "Constantinople"], [47.5, 47.4, 1333, "Sarai"], [67.0, 39.65, 1333, "Samarkand"], [77.2, 28.6, 1334, "Delhi"], [75.78, 11.25, 1342, "Calicut"],
      [73.5, 4.2, 1343, "Maldives"], [91.8, 22.3, 1345, "Bengal"], [97.1, 5.2, 1345, "Sumatra"], [118.6, 24.9, 1345, "Tuyền Châu"],
      [97.1, 5.2, 1347, "Sumatra"], [75.78, 11.25, 1347, "Calicut"], [56.3, 27.1, 1347, "Hormuz"], [36.3, 33.5, 1348, "Damascus"], [-5.0, 34.03, 1349, "Fez"],
      [-4.98, 23.6, 1352, "Taghaza"], [-8.4, 11.4, 1352, "Mali"], [-3.0, 16.77, 1353, "Timbuktu"], [-5.0, 34.03, 1354, "Fez"]] },
  { key: 'polo', who: "Marco Polo", pal: 'blue', years: '1271–1295', from: "Venice", book: "Hành trình của ông, kể cho Rustichello xứ Pisa trong một nhà tù ở Genoa, khoảng 1298",
    stops: [[12.3, 45.4, 1271, "Venice"], [35.07, 32.93, 1271, "Acre"], [46.3, 38.1, 1272, "Tabriz"], [56.3, 27.1, 1272, "Hormuz"], [66.9, 36.76, 1273, "Balkh"],
      [76.0, 39.5, 1274, "Kashgar"], [94.7, 40.1, 1274, "Đôn Hoàng"], [116.2, 42.36, 1275, "Thượng Đô"], [116.4, 39.9, 1276, "Khanbaliq"], [118.6, 24.9, 1291, "Tuyền Châu"],
      [109.2, 13.8, 1292, "Champa"], [97.1, 5.2, 1292, "Sumatra"], [80.0, 7.0, 1293, "Sri Lanka"], [56.3, 27.1, 1293, "Hormuz"], [46.3, 38.1, 1294, "Tabriz"],
      [39.7, 41.0, 1295, "Trebizond"], [28.98, 41.0, 1295, "Constantinople"], [12.3, 45.4, 1295, "Venice"]] },
  { key: 'kempe', who: "Margery Kempe", pal: 'dark', years: '1413–1415', from: "King’s Lynn", book: "Sách của Margery Kempe, đọc cho người khác chép vào những năm 1430",
    stops: [[0.4, 52.75, 1413, "King’s Lynn"], [9.17, 47.66, 1413, "Constance"], [12.3, 45.4, 1414, "Venice"], [34.75, 32.05, 1414, "Jaffa"], [35.23, 31.78, 1414, "Jerusalem"],
      [12.3, 45.4, 1414, "Venice"], [12.6, 43.07, 1414, "Assisi"], [12.5, 41.9, 1414, "Roma"], [0.4, 52.75, 1415, "King’s Lynn"]] },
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
export const PLAGUE = { run: RUN, y0: 1336, y1: 1354, caffa: 1346, messina: 1347, europe: "từ một phần ba đến một nửa (có ước tính lên đến 60%)", egypt: "khoảng một phần ba" };
export const plagueYear = c => lerpYear(c, PLAGUE.run, PLAGUE.y0, PLAGUE.y1, 0.04, 0.8);
export const SPREAD = [
  { name: "gần hồ Issyk-Kul", d0: 1338, d1: 1340, seed: [75.5, 42.6], where: t => C(t, "Kyrgyzstan") || (C(t, "Kazakhstan") && t.lat < 46 && t.lon > 66) },
  { name: "hạ lưu sông Volga (Hãn quốc Kim Trướng)", d0: 1345, d1: 1346.5, seed: PL.sarai, where: t => C(t, "Kazakhstan") || (C(t, 'Russia') && t.lat < 52 && t.lon > 38 && t.lon < 60) },
  { name: "Caffa, ở Crimea", d0: 1346, d1: 1346.6, seed: PL.caffa, where: t => C(t, "Ukraine") && t.lat < 46.4 },
  { name: "Constantinople và Balkan", d0: 1347, d1: 1348.5, seed: PL.constantinople, where: t => C(t, "Thổ Nhĩ Kỳ", "Hy Lạp", "Bulgaria", "Macedonia", "Albania", "Serbia", "Montenegro", "Kosovo", "Bosnia và Herz.", "Síp", "Romania", "Moldova") },
  { name: "Sicilia và Ý", d0: 1347.8, d1: 1348.7, seed: [15.55, 38.19], where: t => C(t, "Ý", "Slovenia", "Croatia") },
  { name: "Ai Cập", d0: 1347.8, d1: 1349, seed: PL.alexandria, where: t => C(t, "Ai Cập") || (C(t, "Libya") && t.lon > 20 && t.lat > 29) },
  { name: "Pháp", d0: 1347.9, d1: 1349, seed: [5.37, 43.3], where: t => C(t, "Pháp", "Thụy Sĩ", "Bỉ", "Luxembourg") },
  { name: "Syria, Palestine và Iraq", d0: 1348, d1: 1349.5, seed: [34.45, 31.5], where: t => C(t, "Israel", "Palestine", "Lebanon", "Syria", "Jordan", "Iraq") },
  { name: "Tây Ban Nha và Bồ Đào Nha", d0: 1348, d1: 1349.3, seed: [2.65, 39.57], where: t => C(t, "Tây Ban Nha", "Bồ Đào Nha") },
  { name: "Bắc Phi", d0: 1348, d1: 1349.5, seed: PL.tunis, where: t => (C(t, "Tunisia")) || (C(t, "Algeria") && t.lat > 33.5) || (C(t, "Libya") && t.lat > 30.5) || (C(t, "Morocco") && t.lat > 31) },
  { name: "Anh và Ireland", d0: 1348.5, d1: 1350, seed: [-2.46, 50.6], where: t => C(t, 'United Kingdom', "Ireland") },
  { name: "Đức và Trung Âu", d0: 1348.5, d1: 1350.5, seed: [11, 47.5], where: t => C(t, "Đức", "Áo", "Séc", "Hungary", "Slovakia", "Hà Lan", "Đan Mạch") },
  { name: "Mecca", d0: 1349, d1: 1349.5, seed: PL.mecca, where: t => C(t, "Ả Rập Xê Út") && t.lon < 42 && t.lat > 19 },
  { name: "Na Uy và Thụy Điển", d0: 1349.3, d1: 1350.5, seed: [5.32, 60.39], where: t => C(t, "Na Uy", "Thụy Điển") },
  { name: "Ba Lan, vùng Baltic và các công quốc Rus’", d0: 1350.5, d1: 1353.5, seed: [28.3, 57.8], where: t => C(t, "Ba Lan", "Litva", "Latvia", "Estonia", "Belarus", "Phần Lan", "Ukraine") || (C(t, 'Russia') && t.lat >= 52 && t.lon < 45) },
];
export const spreadNow = y => { let r = null; for (const s of SPREAD) if (s.d0 <= y + 1e-6) r = s; return r; };
// crops that moved along the same routes (blue), drawn growing in turn over the run
export const CROPS = [
  { key: 'champa', name: "lúa Chiêm", what: "từ Champa (Việt Nam) đến nhà Tống; chịu hạn, chín nhanh, hai vụ một năm", y: 1012,
    pts: R([108.6, 13.8], [109.8, 16.5], [109.6, 19.6], [113, 21.8], [117, 23.6], [119.3, 26.1], [119.6, 29.5], [118.8, 32.06]) },
  { key: 'banana', name: "chuối", what: "từ Đông Nam Á qua Ấn Độ Dương đến Đông Phi, rồi vào nội địa", y: null,
    pts: R([104, -3], [92, -6], [75, -9], [58, -13.5], [47.8, -15.2], [41.5, -11], [39.3, -6.8], [34, -4], [30, -1.5]) },
  { key: 'citrus', name: 'citrus', what: "cam chua, chanh vàng và chanh xanh, được nông dân và thương nhân Hồi giáo mang về phía tây đến Sicilia và al-Andalus", y: null,
    pts: R([73, 22.5], [61, 25.5], [53, 31], [44.4, 33.3], [36.3, 33.5], [30.5, 30.6], [20, 32.2], [10.18, 36.8], [13.4, 37.6], [3, 37.2], [-4.8, 37.9]) },
];
export const CROP_T = { start: 0.05, step: 0.24, grow: 0.2, wipe: [0.9, 0.97] };
export const cropU = (c, i) => { const s = CROP_T.start + CROP_T.step * i; return smooth(s, s + CROP_T.grow, frac(c / RUN)); };
export const cropWipe = c => smooth(...CROP_T.wipe, frac(c / RUN));
export const CHAMPA = { y: 1012, emperor: "Chân Tông", chinaPop: "100 triệu" };

// ---------- 2.7 the period on one strip, coloured by network ----------
// net: mon (the Mongols and the Silk Roads, red), ocean (blue), sahara (dark), cul (travel, plague and ideas, ink)
export const TIME = { run: RUN, from: 1200, to: 1450 };
export const timeYear = c => lerpYear(c, TIME.run, TIME.from, TIME.to, 0.03, 0.85);
export const EVENTS = [
  { y: 1206, net: 'mon', short: "Thành Cát Tư Hãn", text: "Temüjin được tôn là Thành Cát Tư Hãn của người Mông Cổ" },
  { y: 1220, net: 'mon', short: "Samarkand", text: "người Mông Cổ chiếm Bukhara và Samarkand" },
  { y: 1235, net: 'sahara', short: "Kirina", text: "Sundiata Keita thắng ở Kirina; Đế quốc Mali trỗi dậy (c. 1235)" },
  { y: 1240, net: 'mon', short: "Kyiv", text: "người Mông Cổ cướp phá Kyiv" },
  { y: 1258, net: 'mon', short: "Baghdad", text: "Hülegü cướp phá Baghdad; triều đại caliph Abbasid chấm dứt" },
  { y: 1260, net: 'mon', short: "Ain Jalut", text: "quân Mamluk đánh bại quân Mông Cổ ở Ain Jalut" },
  { y: 1271, net: 'mon', short: "Nguyên", text: "Hốt Tất Liệt tuyên bố thành lập nhà Nguyên" },
  { y: 1279, net: 'mon', short: "Tống sụp đổ", text: "nhà Nguyên hoàn tất việc chinh phục Nam Tống" },
  { y: 1295, net: 'cul', short: "Polo về nhà", text: "Marco Polo trở về Venice" },
  { y: 1324, net: 'sahara', short: "Mansa Musa", text: "Mansa Musa của Mali đi qua Cairo trong chuyến hajj" },
  { y: 1325, net: 'cul', short: "Ibn Battuta", text: "Ibn Battuta rời Tangier; ông đi cho đến 1354" },
  { y: 1347, net: 'cul', short: "Cái Chết Đen", text: "dịch hạch đến Constantinople và Địa Trung Hải" },
  { y: 1368, net: 'mon', short: "Minh", text: "nhà Minh đuổi nhà Nguyên khỏi Trung Quốc" },
  { y: 1400, net: 'ocean', short: "Malacca", text: "Malacca được lập (c. 1400)" },
  { y: 1405, net: 'ocean', short: "Trịnh Hòa", text: "chuyến đầu tiên trong bảy chuyến đi của Trịnh Hòa" },
  { y: 1413, net: 'cul', short: "Kempe", text: "Margery Kempe lên đường đến Jerusalem" },
  { y: 1433, net: 'ocean', short: "các chuyến đi kết thúc", text: "Chuyến đi cuối của Trịnh Hòa trở về; nhà Minh chấm dứt các chuyến đi" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1250, b: 1350, name: "Pax Mongolica (khoảng)", net: 'mon' }, { a: 1235, b: 1450, name: "Đế quốc Mali", net: 'sahara' },
  { a: 1346, b: 1353, name: "Cái Chết Đen", net: 'cul' }, { a: 1405, b: 1433, name: "Các chuyến đi của Trịnh Hòa", net: 'ocean' },
];
// the comparison (2.7): the three networks, row by row
export const COMPARE = [
  { row: "chuyên chở bằng", silk: "đoàn lạc đà và ngựa", ocean: "thuyền dhow và thuyền buồm junk, theo gió mùa", sahara: "đoàn lạc đà" },
  { row: 'technology', silk: "caravanserai, tiền giấy, hối phiếu", ocean: "la bàn, astrolabe, buồm tam giác, thuyền junk có bánh lái và vách ngăn", sahara: "yên lạc đà" },
  { row: 'goods', silk: "tơ lụa, đồ sứ, ngựa, bạc", ocean: "vải vóc, gia vị, đồ sứ, vàng, ngà voi, gỗ, gạo", sahara: "vàng, muối, ngà voi, người bị bắt làm nô lệ" },
  { row: "các quốc gia lớn mạnh", silk: "các hãn quốc Mông Cổ; Venice và Genoa", ocean: "các thành bang Swahili, Gujarat, Malacca", sahara: "Mali (sau này là Songhai)" },
  { row: "những gì lan truyền", silk: "Phật giáo, Hồi giáo, giấy, thuốc súng, dịch hạch", ocean: "Hồi giáo, Ấn Độ giáo và Phật giáo, các cộng đồng thương nhân hải ngoại", sahara: "Hồi giáo và học vấn Ả Rập" },
];
export const NET_PAL = { mon: 'red', silk: 'red', ocean: 'blue', sahara: 'dark', cul: 'ink' };
