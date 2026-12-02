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
  silk: { name: "비단길", routes: [
    R('changan', 'lanzhou', 'dunhuang', 'turfan', 'kucha', 'kashgar', 'samarkand', 'bukhara', 'merv', 'nishapur', 'rayy', 'tabriz', 'trebizond', [33, 41.9], 'constantinople'),
    R('otrar', [60, 45.5], 'sarai', 'tana', 'caffa'),
    R('rayy', [48.5, 34.8], 'baghdad', 'aleppo'),
    R('constantinople', [26.2, 40.1], [24.3, 37.9], [21.6, 36.6], [19.5, 39.7], [17.2, 42.2], 'venice'),
  ] },
  ocean: { name: "인도양", routes: [
    R('kilwa', 'mombasa', 'malindi', 'mogadishu', [51.2, 11.9], 'aden'),
    R('aden', [52, 14.6], [58.6, 20.6], [59, 23.6], 'hormuz'),
    R('aden', [55, 12.5], [65, 12.3], 'calicut'),
    R('calicut', [77, 7.2], [80.5, 5.4], [92, 6.2], [98.5, 5.3], 'malacca'),
    R('malacca', [105, 3], [108.6, 9.5], [110.4, 16], [114, 21.3], 'quanzhou'),
    R('aden', [43.3, 12.8], [40, 17], [37.3, 22.5], [34.5, 26.4], [32.6, 29.9]),
  ] },
  sahara: { name: "사하라 종단 교역로", routes: [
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
  { key: 'changan', name: "장안", what: "육상 교역로의 동쪽 끝" },
  { key: 'kaifeng', name: "개봉", what: "북송의 수도, 1127년까지" },
  { key: 'hangzhou', name: "항저우", what: "남송의 수도, 1138–1276" },
  { key: 'dunhuang', name: "둔황", what: "타클라마칸 가장자리의 오아시스; 불교 석굴" },
  { key: 'kashgar', name: "카슈가르", what: "타클라마칸을 도는 길들이 만나는 오아시스" },
  { key: 'samarkand', name: "사마르칸트", what: "소그드인의 교역 도시; 제지; 1370년부터 티무르의 수도" },
  { key: 'bukhara', name: "부하라", what: "트란스옥시아나의 이슬람 학문과 교역" },
  { key: 'tabriz', name: "타브리즈", what: "일 칸국의 수도이자 시장, 1200년대 후반" },
  { key: 'baghdad', name: "바그다드", what: "아바스 왕조의 수도, 1258년 약탈당함" },
  { key: 'constantinople', name: "콘스탄티노폴리스", what: "보스포루스 해협의 비잔티움 수도" },
  { key: 'caffa', name: "카파", what: "크림의 제노바 항구" },
  { key: 'venice', name: "베네치아", what: "이탈리아의 상인 공화국" },
];
// a caravanserai a day's travel apart (about 30–40 km): the figure stands one at each of these fractions of the main route
export const SERAI = { every: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9], km: '30–40' };
// goods each way on the Silk Roads (westbound: red loads; eastbound: blue)
export const SILK_GOODS = { west: ['silk', 'porcelain', 'paper', 'tea'], east: ['horses', 'silver', 'glass', "양모와 면직물"] };
// commercial practices (2.1): China's paper money and credit; Muslim and Italian banking (Britannica)
export const MONEY = { flying: "800년대", jiaozi: 1024, yuanChao: 1260, medici: 1397, camelKg: '150–250' };

// ---------- 2.2 the Mongol Empire, conquered region by region (approximate; a schematic of control, not a survey) ----------
// kh: the khanate it fell to after the empire split (yuan, chagatai, ilkhanate, horde). Order matters: the first region
// that holds a tile claims it.
export const MON = { run: RUN, y0: 1200, y1: 1300, split: 1260, kublai: 1294 };
export const monYear = c => lerpYear(c, MON.run, MON.y0, MON.y1, 0.04, 0.8);
export const KHANATES = [
  { key: 'yuan', name: "원 왕조", capital: "칸발릭 (베이징)", ruled: "중국, 몽골, 고려 (속국), 티베트", end: "1368 (명에게 중국에서 쫓겨남)" },
  { key: 'chagatai', name: "차가타이 칸국", capital: "알말리크", ruled: "중앙아시아", end: "1340년대에 분열; 동쪽은 1600년대까지 존속" },
  { key: 'ilkhanate', name: "일 칸국", capital: "타브리즈", ruled: "페르시아, 이라크, 캅카스, 아나톨리아 동부", end: "1335년 이후 해체" },
  { key: 'horde', name: "킵차크 칸국", capital: "사라이", ruled: "서쪽 스텝; 루시의 공후들이 조공을 바침", end: '1502' },
];
const C = (t, ...n) => n.includes(t.country);
export const MONGOL = [
  { name: "몽골의 고향", kh: 'yuan', d0: 1204, d1: 1206, seed: PL.karakorum, where: t => C(t, "몽골") || (C(t, 'Russia') && t.lat < 53 && t.lon > 88 && t.lon < 120) },
  { name: "탕구트의 왕국 서하", kh: 'yuan', d0: 1209, d1: 1227, seed: [106.3, 38.5], where: t => C(t, 'China') && t.lon >= 96 && t.lon < 110 && t.lat >= 34 },
  { name: "중국 북부의 금", kh: 'yuan', d0: 1211, d1: 1234, seed: PL.khanbaliq, where: t => C(t, 'China') && t.lon >= 110 && t.lat >= 33 },
  { name: "서요", kh: 'chagatai', d0: 1218, d1: 1219, seed: [75.2, 42.75], where: t => (C(t, 'China') && t.lon < 96 && t.lat >= 35) || C(t, "키르기스스탄") || (C(t, "카자흐스탄") && t.lat < 46 && t.lon > 68) },
  { name: "호라즘: 트란스옥시아나", kh: 'chagatai', d0: 1219, d1: 1221, seed: PL.otrar, where: t => C(t, "우즈베키스탄", "타지키스탄") || (C(t, "카자흐스탄") && t.lat < 46) },
  { name: "호라즘: 호라산", kh: 'ilkhanate', d0: 1220, d1: 1222, seed: PL.merv, where: t => C(t, "투르크메니스탄", "아프가니스탄") || (C(t, 'Iran') && t.lon >= 54) },
  { name: "페르시아와 캅카스", kh: 'ilkhanate', d0: 1231, d1: 1240, seed: PL.tabriz, where: t => C(t, 'Iran', "아제르바이잔", "아르메니아", "조지아") },
  { name: "고려 (속국)", kh: 'yuan', d0: 1231, d1: 1259, seed: [126.55, 37.97], where: t => C(t, "북한", "대한민국") },
  { name: "서쪽 스텝과 루시", kh: 'horde', d0: 1236, d1: 1241, seed: [49.1, 54.98], where: t => C(t, "우크라이나", "카자흐스탄") || (C(t, 'Russia') && t.lat < 58 && t.lon > 30 && t.lon < 88) },
  { name: "아나톨리아 (룸 셀주크, 속국)", kh: 'ilkhanate', d0: 1243, d1: 1244, seed: [39.5, 40.2], where: t => C(t, "튀르키예") && t.lon >= 31 },
  { name: "티베트", kh: 'yuan', d0: 1247, d1: 1252, seed: [91.1, 29.65], where: t => C(t, 'China') && t.lon < 100 && t.lat < 35 && t.lat > 27.5 },
  { name: "대리 (윈난)", kh: 'yuan', d0: 1253, d1: 1254, seed: [100.2, 25.6], where: t => C(t, 'China') && t.lon < 106 && t.lat < 29 },
  { name: "이라크와 바그다드", kh: 'ilkhanate', d0: 1258, d1: 1259, seed: PL.baghdad, where: t => C(t, "이라크") },
  { name: "남송", kh: 'yuan', d0: 1268, d1: 1279, seed: [112.1, 32.0], where: t => C(t, 'China') && t.lon >= 100 && t.lat < 34 },
];
export const monNow = y => { let r = null; for (const m of MONGOL) if (m.d0 <= y + 1e-6) r = m; return r; };
// states that held the Mongols off (blue), each from the year it did
export const RESIST = [
  { key: 'mamluk', name: "맘루크 이집트와 시리아", y: 1260, what: "1260년 아인 잘루트에서 승리", where: t => C(t, "이집트", "이스라엘", "팔레스타인", "레바논", "요르단", "시리아") },
  { key: 'delhi', name: "델리 술탄국", y: 1206, what: "1290년대–1300년대 몽골의 침입을 막아냄", where: t => (C(t, 'India') && t.lat > 21.5) || C(t, "파키스탄") },
  { key: 'japan', name: "일본", y: 1274, what: "침입 실패, 1274년과 1281년", where: t => C(t, "일본") },
  { key: 'viet', name: "다이비엣", y: 1258, what: "침입을 물리침, 1258년, 1285년, 1288년", where: t => C(t, "베트남") && t.lat > 16 },
];
// the places that rise as the year reaches them (pal: red the Mongols' doing; blue a defeat of them)
export const MPLACES = [
  { key: 'karakorum', name: "카라코룸", y: 1220, lon: 102.8, lat: 47.2, pal: 'red', text: "몽골의 수도, 1220년경 건설" },
  { key: 'zhongdu', name: "중도", y: 1215, lon: 116.4, lat: 39.9, pal: 'red', text: "금의 수도(베이징) 함락, 1215" },
  { key: 'samarkand', name: "사마르칸트", y: 1220, lon: 67.0, lat: 39.65, pal: 'red', text: "부하라와 사마르칸트 점령, 1220" },
  { key: 'kyiv', name: "키이우", y: 1240, lon: 30.5, lat: 50.45, pal: 'red', text: "약탈당함, 1240년 12월" },
  { key: 'baghdad', name: "바그다드", y: 1258, lon: 44.4, lat: 33.3, pal: 'red', text: "훌라구에게 약탈당함, 1258년 2월; 아바스 칼리프 왕조의 종말" },
  { key: 'ain-jalut', name: "아인 잘루트", y: 1260, lon: 35.35, lat: 32.55, pal: 'blue', text: "맘루크가 몽골을 격파함, 1260년 9월" },
  { key: 'hakata-bay', name: "하카타만", y: 1274, lon: 130.4, lat: 33.6, pal: 'blue', text: "일본 침입 실패, 1274년과 1281년" },
  { key: 'hangzhou', name: "항저우", y: 1276, lon: 120.15, lat: 30.25, pal: 'red', text: "송의 수도 항복, 1276" },
];
export const MON_FACTS = { area: "23–24백만 km²", chinggis: 1206, died: 1227, legnica: 1241, yuan: 1271, song: 1279, maragha: 1259, ghazan: 1295, ming: 1368, paper: 1260 };

// ---------- 2.3 the Indian Ocean: a year of monsoons; ships out and back with them; Zheng He ----------
// The southwest monsoon blows from about June to September, the northeast from about December to March (NOAA, IMD).
// Month m runs 0–12 over the run; wind(m) > 0 blows from the southwest (toward India and China), < 0 from the northeast.
export const IND = { run: RUN };
export const month = c => 12 * frac(c / IND.run);
export const wind = c => Math.sin(TAU * (month(c) - 4) / 12);                   // +1 in July, −1 in January
export const sailU = c => (1 - Math.cos(TAU * (month(c) - 4) / 12)) / 2;       // 0 at the south-west end in April, 1 at the north-east end in October
export const MONTHS = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];
export const windText = c => { const w = wind(c); return Math.abs(w) < 0.35 ? "바람이 바뀐다" : w > 0 ? "남서 계절풍: 배가 인도와 중국으로 향한다" : "북동 계절풍: 배가 아라비아와 아프리카로 향한다"; };
// the ships' routes, each from its south-west end to its north-east end; kind: dhow (one mast) or junk (three)
export const LANES = [
  { key: 'swahili', kind: 'dhow', from: "킬와", to: "캘리컷", pts: R('kilwa', 'mombasa', 'malindi', [48, 2], [60, 7.5], 'calicut') },
  { key: 'arabia', kind: 'dhow', from: "아덴", to: "캄베이", pts: R('aden', [52, 14.6], [62, 18.5], [70.8, 21.2], 'cambay') },
  { key: 'bengal', kind: 'dhow', from: "캘리컷", to: "말라카", pts: R('calicut', [77, 7.2], [80.5, 5.4], [92, 6.2], [98.5, 5.3], 'malacca') },
  { key: 'china', kind: 'junk', from: "말라카", to: "취안저우", pts: R('malacca', [105, 3], [108.6, 9.5], [110.4, 16], [114, 21.3], 'quanzhou') },
];
export const PORTS = [
  { key: 'kilwa', name: "킬와", what: "스와힐리 도시 국가; 그레이트 짐바브웨의 금이 이곳을 거쳤다" },
  { key: 'mombasa', name: "몸바사", what: "스와힐리 항구" }, { key: 'mogadishu', name: "모가디슈", what: "소말리 항구이자 술탄국" },
  { key: 'aden', name: "아덴", what: "홍해와 이집트로 가는 관문" }, { key: 'hormuz', name: "호르무즈", what: "페르시아만 입구의 섬 항구" },
  { key: 'cambay', name: "캄베이", what: "면직물을 수출한 구자라트의 항구" }, { key: 'calicut', name: "캘리컷", what: "말라바르 해안의 후추 항구" },
  { key: 'malacca', name: "말라카", what: "해협의 술탄국, 1400년경 건국" }, { key: 'quanzhou', name: "취안저우", what: "중국의 대항구; 무슬림과 힌두 상인이 살았다" },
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
export const STATES = { gujarat: 1407, malacca: 1400, zimbabwe: '1200–1450', zimPop: "10,000 이상" };

// ---------- 2.4 the trans-Saharan trade: Mali growing, caravans each way, Mansa Musa's hajj ----------
// the year runs to the hajj (1324), holds there while the hajj draws, then runs on to Ibn Battuta's visit and 1360
export const SAH = { run: RUN, y0: 1220, hajj: 1324, y1: 1360 };
export const sahYear = c => { const u = frac(c / SAH.run);
  return SAH.y0 + ((SAH.hajj - SAH.y0) * smooth(0.04, 0.4, u) + smooth(0.4, 0.72, u) + (SAH.y1 - SAH.hajj - 1) * smooth(0.72, 0.85, u)) * (1 - smooth(0.9, 1, u)); };
// Mali at its height, about 1350 (approximate), spreading from Niani after Sundiata's victory at Kirina (c. 1235)
export const MALI = { kirina: 1235, peak: 1340, seed: PL.niani,
  poly: [[-17.3, 14.8], [-16.6, 12.3], [-13.5, 11.2], [-11, 9.3], [-8, 8.8], [-5.5, 10], [-3.5, 11], [-1, 12.6], [1.2, 13.6], [2.6, 15.5], [1.8, 17.4], [-1, 18.2], [-4, 19.2], [-7, 18.4], [-10, 17.6], [-13.5, 17], [-16.4, 16.5]] };
export const MUSA = { reign: "1312–1337년경", hajj: 1324, back: 1325, mosque: 1327, route: R('niani', 'walata', 'tuat', [12, 28.3], [22, 29.6], 'cairo', [33.6, 28.4], [36.6, 25.3], 'mecca') };
export const MUSA_T = { start: 0.42, grow: 0.28, wipe: [0.9, 0.97] };   // the hajj draws while the year holds at 1324–1325
export const musaU = c => smooth(MUSA_T.start, MUSA_T.start + MUSA_T.grow, frac(c / SAH.run));
export const musaWipe = c => smooth(...MUSA_T.wipe, frac(c / SAH.run));
export const TRADE = { north: ['gold', 'ivory', "노예", "콜라 열매"], south: ['salt', 'copper', 'horses', 'cloth', 'books'] };
export const STOWNS = [
  { key: 'timbuktu', name: "팀북투", what: "니제르강의 항구이자 이슬람 학문의 중심" }, { key: 'gao', name: "가오", what: "니제르강의 도시, 1325년경부터 말리 지배" },
  { key: 'djenne', name: "젠네", what: "니제르강 내륙 삼각주의 시장" }, { key: 'niani', name: "니아니", what: "말리의 수도로 추정(위치는 논란)" },
  { key: 'walata', name: "왈라타", what: "사막 가장자리의 종착지" }, { key: 'sijilmasa', name: "시질마사", what: "북쪽 종착지, 모로코" },
  { key: 'fez', name: "페스", what: "마린 왕조의 수도" }, { key: 'tunis', name: "튀니스", what: "하프스 왕조의 수도" }, { key: 'tripoli', name: "트리폴리", what: 'port' },
  { key: 'cairo', name: "카이로", what: "맘루크의 수도" }, { key: 'mecca', name: "메카", what: "하지의 목적지" },
];
export const IBN_MALI = { y: 1352, back: 1353 };

// ---------- 2.5 travellers: Ibn Battuta, Marco Polo, Margery Kempe (Britannica; routes simplified) ----------
// each stop: [lon, lat, year, place]; the traveller rides his route in his own slot of the run
export const TRAV = [
  { key: 'ibn', who: "이븐 바투타", pal: 'red', years: '1325–1354', from: "탕헤르", km: "약 120,000 km(추정치는 다양하다)", book: "1355년 이븐 주자이에게 구술한 《리흘라》",
    stops: [[-5.8, 35.77, 1325, "탕헤르"], [10.18, 36.8, 1325, "튀니스"], [31.24, 30.04, 1326, "카이로"], [36.3, 33.5, 1326, "다마스쿠스"], [39.83, 21.42, 1326, "메카"],
      [44.4, 33.3, 1327, "바그다드"], [45.0, 12.8, 1330, "아덴"], [45.34, 2.04, 1331, "모가디슈"], [39.5, -8.96, 1331, "킬와"], [56.3, 27.1, 1332, "호르무즈"],
      [28.98, 41.0, 1332, "콘스탄티노폴리스"], [47.5, 47.4, 1333, "사라이"], [67.0, 39.65, 1333, "사마르칸트"], [77.2, 28.6, 1334, "델리"], [75.78, 11.25, 1342, "캘리컷"],
      [73.5, 4.2, 1343, "몰디브"], [91.8, 22.3, 1345, "벵골"], [97.1, 5.2, 1345, "수마트라"], [118.6, 24.9, 1345, "취안저우"],
      [97.1, 5.2, 1347, "수마트라"], [75.78, 11.25, 1347, "캘리컷"], [56.3, 27.1, 1347, "호르무즈"], [36.3, 33.5, 1348, "다마스쿠스"], [-5.0, 34.03, 1349, "페스"],
      [-4.98, 23.6, 1352, "타가자"], [-8.4, 11.4, 1352, "말리"], [-3.0, 16.77, 1353, "팀북투"], [-5.0, 34.03, 1354, "페스"]] },
  { key: 'polo', who: "마르코 폴로", pal: 'blue', years: '1271–1295', from: "베네치아", book: "피사의 루스티켈로에게 제노바 감옥에서 들려준 《동방견문록》, 1298년경",
    stops: [[12.3, 45.4, 1271, "베네치아"], [35.07, 32.93, 1271, "아크레"], [46.3, 38.1, 1272, "타브리즈"], [56.3, 27.1, 1272, "호르무즈"], [66.9, 36.76, 1273, "발흐"],
      [76.0, 39.5, 1274, "카슈가르"], [94.7, 40.1, 1274, "둔황"], [116.2, 42.36, 1275, "상도"], [116.4, 39.9, 1276, "칸발릭"], [118.6, 24.9, 1291, "취안저우"],
      [109.2, 13.8, 1292, "참파"], [97.1, 5.2, 1292, "수마트라"], [80.0, 7.0, 1293, "스리랑카"], [56.3, 27.1, 1293, "호르무즈"], [46.3, 38.1, 1294, "타브리즈"],
      [39.7, 41.0, 1295, "트레비존드"], [28.98, 41.0, 1295, "콘스탄티노폴리스"], [12.3, 45.4, 1295, "베네치아"]] },
  { key: 'kempe', who: "마저리 켐프", pal: 'dark', years: '1413–1415', from: "킹스린", book: "1430년대에 구술한 《마저리 켐프의 책》",
    stops: [[0.4, 52.75, 1413, "킹스린"], [9.17, 47.66, 1413, "콘스탄츠"], [12.3, 45.4, 1414, "베네치아"], [34.75, 32.05, 1414, "야파"], [35.23, 31.78, 1414, "예루살렘"],
      [12.3, 45.4, 1414, "베네치아"], [12.6, 43.07, 1414, "아시시"], [12.5, 41.9, 1414, "로마"], [0.4, 52.75, 1415, "킹스린"]] },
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
export const PLAGUE = { run: RUN, y0: 1336, y1: 1354, caffa: 1346, messina: 1347, europe: "삼분의 일에서 절반 사이(일부 추정은 60%에 이름)", egypt: "약 삼분의 일" };
export const plagueYear = c => lerpYear(c, PLAGUE.run, PLAGUE.y0, PLAGUE.y1, 0.04, 0.8);
export const SPREAD = [
  { name: "이식쿨호 근처", d0: 1338, d1: 1340, seed: [75.5, 42.6], where: t => C(t, "키르기스스탄") || (C(t, "카자흐스탄") && t.lat < 46 && t.lon > 66) },
  { name: "볼가강 하류 (킵차크 칸국)", d0: 1345, d1: 1346.5, seed: PL.sarai, where: t => C(t, "카자흐스탄") || (C(t, 'Russia') && t.lat < 52 && t.lon > 38 && t.lon < 60) },
  { name: "크림의 카파", d0: 1346, d1: 1346.6, seed: PL.caffa, where: t => C(t, "우크라이나") && t.lat < 46.4 },
  { name: "콘스탄티노플과 발칸", d0: 1347, d1: 1348.5, seed: PL.constantinople, where: t => C(t, "튀르키예", "그리스", "불가리아", "마케도니아", "알바니아", "세르비아", "몬테네그로", "코소보", "보스니아 헤르체고비나", "키프로스", "루마니아", "몰도바") },
  { name: "시칠리아와 이탈리아", d0: 1347.8, d1: 1348.7, seed: [15.55, 38.19], where: t => C(t, "이탈리아", "슬로베니아", "크로아티아") },
  { name: "이집트", d0: 1347.8, d1: 1349, seed: PL.alexandria, where: t => C(t, "이집트") || (C(t, "리비아") && t.lon > 20 && t.lat > 29) },
  { name: "프랑스", d0: 1347.9, d1: 1349, seed: [5.37, 43.3], where: t => C(t, "프랑스", "스위스", "벨기에", "룩셈부르크") },
  { name: "시리아, 팔레스타인, 이라크", d0: 1348, d1: 1349.5, seed: [34.45, 31.5], where: t => C(t, "이스라엘", "팔레스타인", "레바논", "시리아", "요르단", "이라크") },
  { name: "에스파냐와 포르투갈", d0: 1348, d1: 1349.3, seed: [2.65, 39.57], where: t => C(t, "스페인", "포르투갈") },
  { name: "북아프리카", d0: 1348, d1: 1349.5, seed: PL.tunis, where: t => (C(t, "튀니지")) || (C(t, "알제리") && t.lat > 33.5) || (C(t, "리비아") && t.lat > 30.5) || (C(t, "모로코") && t.lat > 31) },
  { name: "잉글랜드와 아일랜드", d0: 1348.5, d1: 1350, seed: [-2.46, 50.6], where: t => C(t, 'United Kingdom', "아일랜드") },
  { name: "독일과 중부 유럽", d0: 1348.5, d1: 1350.5, seed: [11, 47.5], where: t => C(t, "독일", "오스트리아", "체코", "헝가리", "슬로바키아", "네덜란드", "덴마크") },
  { name: "메카", d0: 1349, d1: 1349.5, seed: PL.mecca, where: t => C(t, "사우디아라비아") && t.lon < 42 && t.lat > 19 },
  { name: "노르웨이와 스웨덴", d0: 1349.3, d1: 1350.5, seed: [5.32, 60.39], where: t => C(t, "노르웨이", "스웨덴") },
  { name: "폴란드, 발트해, 루시", d0: 1350.5, d1: 1353.5, seed: [28.3, 57.8], where: t => C(t, "폴란드", "리투아니아", "라트비아", "에스토니아", "벨라루스", "핀란드", "우크라이나") || (C(t, 'Russia') && t.lat >= 52 && t.lon < 45) },
];
export const spreadNow = y => { let r = null; for (const s of SPREAD) if (s.d0 <= y + 1e-6) r = s; return r; };
// crops that moved along the same routes (blue), drawn growing in turn over the run
export const CROPS = [
  { key: 'champa', name: "참파쌀", what: "참파(베트남)에서 송나라로; 가뭄에 강하고 빨리 여물며 한 해 두 번 수확", y: 1012,
    pts: R([108.6, 13.8], [109.8, 16.5], [109.6, 19.6], [113, 21.8], [117, 23.6], [119.3, 26.1], [119.6, 29.5], [118.8, 32.06]) },
  { key: 'banana', name: "바나나", what: "동남아시아에서 인도양을 건너 동아프리카로, 그리고 내륙으로", y: null,
    pts: R([104, -3], [92, -6], [75, -9], [58, -13.5], [47.8, -15.2], [41.5, -11], [39.3, -6.8], [34, -4], [30, -1.5]) },
  { key: 'citrus', name: 'citrus', what: "광귤, 레몬, 라임, 무슬림 농부와 상인이 서쪽의 시칠리아와 알안달루스로 전함", y: null,
    pts: R([73, 22.5], [61, 25.5], [53, 31], [44.4, 33.3], [36.3, 33.5], [30.5, 30.6], [20, 32.2], [10.18, 36.8], [13.4, 37.6], [3, 37.2], [-4.8, 37.9]) },
];
export const CROP_T = { start: 0.05, step: 0.24, grow: 0.2, wipe: [0.9, 0.97] };
export const cropU = (c, i) => { const s = CROP_T.start + CROP_T.step * i; return smooth(s, s + CROP_T.grow, frac(c / RUN)); };
export const cropWipe = c => smooth(...CROP_T.wipe, frac(c / RUN));
export const CHAMPA = { y: 1012, emperor: "진종", chinaPop: "100 million" };

// ---------- 2.7 the period on one strip, coloured by network ----------
// net: mon (the Mongols and the Silk Roads, red), ocean (blue), sahara (dark), cul (travel, plague and ideas, ink)
export const TIME = { run: RUN, from: 1200, to: 1450 };
export const timeYear = c => lerpYear(c, TIME.run, TIME.from, TIME.to, 0.03, 0.85);
export const EVENTS = [
  { y: 1206, net: 'mon', short: "칭기즈 칸", text: "테무진이 몽골의 칭기즈 칸으로 추대됨" },
  { y: 1220, net: 'mon', short: "사마르칸트", text: "몽골, 부하라와 사마르칸트 점령" },
  { y: 1235, net: 'sahara', short: "키리나", text: "순디아타 케이타가 키리나에서 승리; 말리 제국의 흥기(c. 1235)" },
  { y: 1240, net: 'mon', short: "키이우", text: "몽골, 키이우 약탈" },
  { y: 1258, net: 'mon', short: "바그다드", text: "훌라구가 바그다드를 약탈; 아바스 칼리프 왕조의 종말" },
  { y: 1260, net: 'mon', short: "아인 잘루트", text: "맘루크가 아인 잘루트에서 몽골을 격파" },
  { y: 1271, net: 'mon', short: "원", text: "쿠빌라이 칸이 원 왕조를 선포" },
  { y: 1279, net: 'mon', short: "송의 멸망", text: "원이 남송 정복을 완료" },
  { y: 1295, net: 'cul', short: "폴로 귀향", text: "마르코 폴로가 베네치아로 돌아옴" },
  { y: 1324, net: 'sahara', short: "만사 무사", text: "말리의 만사 무사가 하지 길에 카이로를 지남" },
  { y: 1325, net: 'cul', short: "이븐 바투타", text: "이븐 바투타가 탕헤르를 떠남; 1354년까지 여행" },
  { y: 1347, net: 'cul', short: "흑사병", text: "흑사병이 콘스탄티노플과 지중해에 이름" },
  { y: 1368, net: 'mon', short: "명", text: "명이 원을 중국에서 몰아냄" },
  { y: 1400, net: 'ocean', short: "말라카", text: "말라카 건설(c. 1400)" },
  { y: 1405, net: 'ocean', short: "정화", text: "정화의 일곱 차례 항해 가운데 첫 항해" },
  { y: 1413, net: 'cul', short: "켐프", text: "마저리 켐프가 예루살렘으로 떠남" },
  { y: 1433, net: 'ocean', short: "항해의 끝", text: "정화의 마지막 항해가 돌아옴; 명이 항해를 끝냄" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1250, b: 1350, name: "팍스 몽골리카(대략)", net: 'mon' }, { a: 1235, b: 1450, name: "말리 제국", net: 'sahara' },
  { a: 1346, b: 1353, name: "흑사병", net: 'cul' }, { a: 1405, b: 1433, name: "정화의 항해", net: 'ocean' },
];
// the comparison (2.7): the three networks, row by row
export const COMPARE = [
  { row: "운반 수단", silk: "낙타와 말의 대상", ocean: "계절풍을 탄 다우선과 정크선", sahara: "낙타 대상" },
  { row: 'technology', silk: "카라반세라이, 지폐, 환어음", ocean: "나침반, 아스트롤라베, 삼각돛, 키와 격벽을 갖춘 정크선", sahara: "낙타 안장" },
  { row: 'goods', silk: "비단, 도자기, 말, 은", ocean: "직물, 향신료, 도자기, 금, 상아, 목재, 쌀", sahara: "금, 소금, 상아, 노예" },
  { row: "성장한 국가", silk: "몽골 칸국; 베네치아와 제노바", ocean: "스와힐리 도시 국가, 구자라트, 말라카", sahara: "말리 (이후 송가이)" },
  { row: "퍼진 것", silk: "불교, 이슬람, 종이, 화약, 흑사병", ocean: "이슬람, 힌두교와 불교, 상인 디아스포라", sahara: "이슬람과 아랍 학문" },
];
export const NET_PAL = { mon: 'red', silk: 'red', ocean: 'blue', sahara: 'dark', cul: 'ink' };
