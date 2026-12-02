// Conflict, crisis and reaction, c. 1648–1815: every date, number and name the pages, plates, readouts and questions
// use, and the clock of each scene. Pure functions; every run is 30 s and every loop closes on it. Dates: Britannica
// throughout; where historians' estimates differ (the estates' shares, the Terror's victims, the Grande Armée) the pages
// say "about" and name the estimate. Historical states are drawn on today's countries (europe/world hex maps), split
// by [lon, lat] rules: a schematic of who held what when, not a survey of borders.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.78, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const lerpTable = (xs, ys, x) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return ys[i - 1] + (ys[i] - ys[i - 1]) * (x - xs[i - 1]) / (xs[i] - xs[i - 1]); return ys[ys.length - 1]; };
// a date as a decimal year (1 January = .0)
export const D = (y, m = 1, d = 1) => y + (m - 1) / 12 + (d - 1) / 365;
const last = (list, y) => { let e = null; for (const v of list) if (v.y <= y + 1e-6) e = v; return e; };

export const PERIOD = { from: 1648, to: 1815, examShare: '10–15%' };
export const RUN = 30;

// ---------- the map rules: which old state a tile of today's Europe belonged to ----------
// the Rhine's longitude by latitude, Basel to the Dutch border: west of it is the "left bank"
export const rhine = lat => lerpTable([47.6, 49.0, 49.5, 50.0, 50.36, 50.94, 51.23, 51.85], [7.6, 8.2, 8.45, 8.27, 7.6, 6.96, 6.77, 6.1], lat);
export function region(t) {
  const c = t.country, { lon, lat } = t;
  if (c === 'France') return (lon > 5.8 && lat > 45.05 && lat < 46.5) || (lon > 6.85 && lat < 44.4) ? 'savoy' : 'france';
  if (c === 'Belgium') return 'belgium';
  if (c === 'Netherlands') return 'holland';
  if (c === 'Switzerland') return 'swiss';
  if (c === 'Germany') {
    if (lat > 49.0 && lon < rhine(lat)) return 'leftbank';
    if (lat > 53.75 && lon < 11.2) return 'holstein';
    if (lat > 53.9 && lon > 12.4 && lon < 14.5) return 'swpom';
    if (lat > 52.6 && lon < 11.0) return 'hanse';
    if (lon > 11.6 && lat > 51.6) return 'prussia';
    if (lat > 50.15 && lat < 51.6 && lon > 11.8) return 'saxony';
    if (lat < 50.4) return 'south';
    return 'westphalia';
  }
  if (c === 'Poland') {
    if (lat > 53.25 || (lon < 18.6 && lat < 51.35)) return 'prussia';
    if (lat < 50.3 && lon > 19.0) return 'galicia';
    if (lat < 51.3 && lon > 19.3) return 'wgalicia';
    return lon < 18.6 ? 'posen' : 'warsaw';
  }
  if (c === 'Russia' && lon < 23 && lat < 56) return 'prussia';
  if (c === 'Austria') return lon < 12.9 ? 'tyrol' : lat < 47.0 ? 'illyria' : 'austria';
  if (c === 'Slovenia') return 'illyria';
  if (c === 'Croatia') return lat < 44.6 ? 'dalmatia' : lon < 15.8 ? 'illyria' : 'austria';
  if (["捷克", "斯洛伐克", "匈牙利"].includes(c)) return 'austria';
  if (c === 'Ukraine' && lon < 26.4 && lat > 47.8) return 'austria';
  if (c === 'Romania' && lat > 45.6 && lon < 26) return 'austria';
  if (c === 'Serbia' && lat > 44.85) return 'austria';
  if (c === 'Italy') {
    if (lat < 38.35 && lon > 12) return 'sicily';
    if (lon < 9.9 && lat < 41.4) return 'sardinia';
    if (lat < 44.45 && lat > 43.7 && lon > 7.5 && lon < 10.0) return 'liguria';
    if (lon < 8.7 && lat >= 44.0) return 'piedmont';
    if (lat > 44.75 && lon > 10.9) return 'venetia';
    if (lat > 44.45 || (lat > 43.9 && lon > 11.3)) return 'cisalpine';
    if (lat > 42.3 && lon < 11.9) return 'tuscany';
    if (lat > 42.75 && lon > 12.6) return 'marches';
    if (lat > 41.25 && lon < 13.5) return 'rome';
    return 'naples';
  }
  if (c === 'Spain') return lon > 0.3 && lat > 40.6 ? 'catalonia' : 'spain';
  if (c === 'Portugal') return 'portugal';
  if (c === 'Denmark' || c === 'Norway') return c === 'Norway' ? 'norway' : 'denmark';
  if (['United Kingdom', "爱尔兰"].includes(c)) return 'britain';
  if (['Russia', "白俄罗斯", "立陶宛", "拉脱维亚", "爱沙尼亚", "摩尔多瓦"].includes(c) || c === 'Ukraine') return 'russia';
  if (c === 'Finland') return 'finland';
  if (c === 'Sweden') return 'sweden';
  return null;
}

// ---------- the cover and 5.6: France's Europe, 1789 → 1815, year by year ----------
// kind: emp France and the lands annexed to it (ruled from Paris), sat the dependent states (sister republics, kingdoms
// under Napoleon's family, the Confederation of the Rhine, the Duchy of Warsaw), ally states bound to France by defeat
// or treaty. Each region's course: [year from, kind] (null: not under France)
export const HOLD = {
  france: [[1789, 'emp']],
  savoy: [[D(1792, 11, 27), 'emp'], [D(1814, 5, 30), null]],
  belgium: [[D(1795, 10, 1), 'emp'], [D(1814, 2, 1), null]],
  leftbank: [[D(1797, 10, 17), 'emp'], [D(1814, 1, 15), null]],
  holland: [[D(1795, 1, 19), 'sat'], [D(1810, 7, 9), 'emp'], [D(1813, 11, 20), null]],
  swiss: [[D(1798, 4, 12), 'sat'], [D(1813, 12, 20), null]],
  piedmont: [[D(1798, 12, 9), 'sat'], [D(1799, 5, 26), null], [D(1800, 6, 14), 'sat'], [D(1802, 9, 11), 'emp'], [D(1814, 4, 20), null]],
  liguria: [[D(1797, 6, 14), 'sat'], [D(1805, 6, 4), 'emp'], [D(1814, 4, 20), null]],
  cisalpine: [[D(1797, 6, 29), 'sat'], [D(1799, 4, 28), null], [D(1800, 6, 14), 'sat'], [D(1814, 4, 20), null]],
  venetia: [[D(1805, 12, 26), 'sat'], [D(1814, 4, 20), null]],
  tuscany: [[D(1801, 3, 21), 'sat'], [D(1807, 12, 10), 'emp'], [D(1814, 4, 20), null]],
  marches: [[D(1808, 4, 2), 'sat'], [D(1814, 4, 20), null]],
  rome: [[D(1798, 2, 15), 'sat'], [D(1799, 9, 30), null], [D(1809, 5, 17), 'emp'], [D(1814, 4, 20), null]],
  naples: [[D(1799, 1, 23), 'sat'], [D(1799, 6, 13), null], [D(1806, 2, 15), 'sat'], [D(1815, 5, 20), null]],
  spain: [[D(1808, 6, 6), 'sat'], [D(1813, 6, 21), null]],
  catalonia: [[D(1808, 6, 6), 'sat'], [D(1812, 1, 26), 'emp'], [D(1814, 4, 20), null]],
  portugal: [[D(1807, 11, 30), 'sat'], [D(1808, 8, 30), null]],
  south: [[D(1805, 10, 1), 'ally'], [D(1806, 7, 12), 'sat'], [D(1813, 10, 19), null]],
  tyrol: [[D(1805, 12, 26), 'sat'], [D(1813, 10, 19), null]],
  westphalia: [[D(1806, 10, 27), 'sat'], [D(1813, 10, 19), null]],
  hanse: [[D(1806, 11, 19), 'sat'], [D(1810, 12, 13), 'emp'], [D(1814, 5, 30), null]],
  saxony: [[D(1806, 12, 11), 'sat'], [D(1813, 10, 19), null]],
  prussia: [[D(1807, 7, 9), 'ally'], [D(1813, 2, 28), null]],
  posen: [[D(1807, 7, 9), 'sat'], [D(1813, 2, 1), null]],
  warsaw: [[D(1807, 7, 9), 'sat'], [D(1813, 2, 1), null]],
  wgalicia: [[D(1809, 10, 14), 'sat'], [D(1813, 2, 1), null]],
  austria: [[D(1810, 3, 11), 'ally'], [D(1813, 8, 12), null]],
  illyria: [[D(1809, 10, 14), 'emp'], [D(1813, 10, 1), null]],
  dalmatia: [[D(1805, 12, 26), 'sat'], [D(1809, 10, 14), 'emp'], [D(1813, 12, 1), null]],
  denmark: [[D(1807, 10, 31), 'ally'], [D(1814, 1, 14), null]],
  norway: [[D(1807, 10, 31), 'ally'], [D(1814, 1, 14), null]],
  holstein: [[D(1807, 10, 31), 'ally'], [D(1814, 1, 14), null]],
};
export const holdAt = (key, y) => { const s = HOLD[key]; if (!s) return null; let k = null; for (const [a, v] of s) if (a <= y) k = v; return k; };
// the empire's clock: the years run fast to 1811, slow through 1812 (the march on Moscow), then on to Waterloo
const EMP_U = [0.04, 0.3, 0.42, 0.62, 0.8], EMP_Y = [1789, 1806, D(1812, 6, 1), D(1813, 1, 1), D(1815, 7, 1)];
export const EMP = { y0: 1789, y1: EMP_Y[4] };
export const empYear = c => { const u = frac(c / RUN); return u < 0.9 ? lerpTable(EMP_U, EMP_Y, u) : EMP.y1 + (EMP.y0 - EMP.y1) * smooth(0.9, 1, u); };
export const EMP_EVENTS = [
  { y: D(1789, 7, 14), text: "巴士底狱陷落；法国爆发革命" },
  { y: D(1792, 4, 20), text: "法国对奥地利宣战" },
  { y: D(1792, 9, 21), text: "君主制被废除：法国成为共和国" },
  { y: D(1795, 1, 19), text: "巴达维亚共和国，第一个姊妹共和国" },
  { y: D(1797, 10, 17), text: "《坎波福尔米奥条约》：奥地利割让比利时" },
  { y: D(1799, 11, 9), text: "雾月：拿破仑夺取政权，任第一执政" },
  { y: D(1801, 7, 15), text: "与教皇庇护七世订立《教务专约》" },
  { y: D(1804, 3, 21), text: "颁布《民法典》" },
  { y: D(1804, 12, 2), text: "拿破仑为自己加冕称帝" },
  { y: D(1805, 10, 21), text: "特拉法尔加：英国保持制海权" },
  { y: D(1805, 12, 2), text: "奥斯特利茨：奥地利和俄国战败" },
  { y: D(1806, 7, 12), text: "莱茵邦联；神圣罗马帝国终结（8月）" },
  { y: D(1806, 11, 21), text: "《柏林敕令》：大陆封锁体系" },
  { y: D(1807, 7, 7), text: "与俄国和普鲁士签订《提尔西特和约》" },
  { y: D(1808, 5, 2), text: "马德里起义；西班牙战争" },
  { y: D(1809, 7, 6), text: "瓦格拉姆：奥地利再次战败" },
  { y: D(1810, 7, 9), text: "吞并荷兰：帝国接近鼎盛" },
  { y: D(1812, 6, 24), text: "大军团渡过涅曼河进入俄国" },
  { y: D(1812, 9, 14), text: "拿破仑进入莫斯科" },
  { y: D(1812, 10, 19), text: "从莫斯科撤退开始" },
  { y: D(1812, 11, 26), text: "渡过别列津纳河" },
  { y: D(1813, 10, 16), text: "莱比锡，民族大会战" },
  { y: D(1814, 4, 6), text: "拿破仑退位；流放厄尔巴岛" },
  { y: D(1815, 3, 1), text: "拿破仑返回：百日王朝" },
  { y: D(1815, 6, 18), text: "滑铁卢" },
];
export const empEvent = y => last(EMP_EVENTS, y);
// the battles, each pin rising in its year: red a French victory, blue a French defeat (or a rising against France)
export const BATTLES = [
  { key: 'marengo', name: "马伦哥", y: D(1800, 6, 14), lon: 8.75, lat: 44.9, win: 1, text: "奥地利在意大利战败" },
  { key: 'trafalgar', name: "特拉法尔加", y: D(1805, 10, 21), lon: -6.04, lat: 36.18, win: 0, text: "纳尔逊摧毁法西舰队" },
  { key: 'austerlitz', name: "奥斯特利茨", y: D(1805, 12, 2), lon: 16.76, lat: 49.13, win: 1, text: "奥地利和俄国战败" },
  { key: 'jena', name: "耶拿", y: D(1806, 10, 14), lon: 11.59, lat: 50.93, win: 1, text: "普鲁士被击溃" },
  { key: 'friedland', name: "弗里德兰", y: D(1807, 6, 14), lon: 21.0, lat: 54.45, win: 1, text: "俄国战败；在提尔西特议和" },
  { key: 'madrid', name: "马德里", y: D(1808, 5, 2), lon: -3.7, lat: 40.42, win: 0, text: "五月二日起义；游击战争" },
  { key: 'wagram', name: "瓦格拉姆", y: D(1809, 7, 6), lon: 16.56, lat: 48.3, win: 1, text: "奥地利再次战败" },
  { key: 'borodino', name: "博罗季诺", y: D(1812, 9, 7), lon: 35.82, lat: 55.52, win: 1, text: "通往莫斯科的路上付出高昂代价的一场胜利" },
  { key: 'leipzig', name: "莱比锡", y: D(1813, 10, 16), lon: 12.37, lat: 51.34, win: 0, text: "民族大会战" },
  { key: 'waterloo', name: "滑铁卢", y: D(1815, 6, 18), lon: 4.41, lat: 50.68, win: 0, text: "惠灵顿和布吕歇尔结束百日王朝" },
];
// the march on Moscow and back, 1812, with the Grande Armée's strength as Charles Minard drew it (1869): about 422,000
// crossed the Niemen, about 100,000 reached Moscow, about 10,000 recrossed it
export const MARCH = { pts: [[23.9, 54.9], [25.3, 54.7], [28.0, 55.0], [30.2, 55.2], [32.05, 54.78], [35.8, 55.5], [37.6, 55.75]],
  go: [D(1812, 6, 24), D(1812, 9, 14)], back: [D(1812, 10, 19), D(1812, 12, 14)], out: 422000, moscow: 100000, home: 10000 };
// how far along the road the army is (0 the Niemen, 1 Moscow), and how many are left
export const marchU = y => y < MARCH.back[0] ? smooth(MARCH.go[0], MARCH.go[1], y) : 1 - smooth(MARCH.back[0], MARCH.back[1], y);
export const marchMen = y => y < MARCH.go[0] ? MARCH.out : y < MARCH.back[0] ? MARCH.out + (MARCH.moscow - MARCH.out) * smooth(MARCH.go[0], MARCH.go[1], y) : MARCH.moscow + (MARCH.home - MARCH.moscow) * smooth(MARCH.back[0], MARCH.back[1], y);
export const marchOn = y => y >= MARCH.go[0] - 0.02 && y <= MARCH.back[1] + 0.04;
export const CAPITALS = { paris: [2.35, 48.86], moscow: [37.6, 55.75], elba: [10.3, 42.78] };

// ---------- 5.1 the society of orders: France's three estates on the eve of 1789 (estimates; historians' figures vary) ----------
export const FRANCE_POP = 28;   // million, about, 1789
export const ESTATES = [
  { key: 'clergy', name: "第一等级", who: "教士", pop: 0.5, land: 10, deputies: 300, pal: 'blue' },
  { key: 'nobles', name: "第二等级", who: "贵族", pop: 1.5, land: 25, deputies: 300, pal: 'dark' },
  { key: 'third', name: "第三等级", who: "其余所有人：农民、工人、资产阶级", pop: 98, land: 65, deputies: 600, pal: 'red' },
];
export const EG = { opened: D(1789, 5, 5), doubled: D(1788, 12, 27), assembly: D(1789, 6, 17), oath: D(1789, 6, 20), perPawn: 50, peoplePawns: 200 };
// the estates' run: the people (0–.2), the land they own (.2–.35), their deputies seated (.35–.5), the vote by order
// (.5–.65), the Third Estate walking out to form the National Assembly (.65–.8); hold; then all back (.9–1)
export const ESTU = { people: [0.03, 0.2], land: [0.2, 0.35], seat: [0.35, 0.5], order: [0.5, 0.62], assembly: [0.65, 0.8] };
export const estPhase = c => { const u = frac(c / RUN); return u < ESTU.land[0] ? 'people' : u < ESTU.seat[0] ? 'land' : u < ESTU.order[0] ? 'seat' : u < ESTU.assembly[0] ? 'order' : u < 0.9 ? 'assembly' : 'back'; };
export const estBack = c => 1 - smooth(0.9, 0.99, frac(c / RUN));
export const CRISIS = { debtShare: "约一半", americanWar: "超过十亿里弗尔", notables: 1787, breadPeak: D(1789, 7, 14) };

// ---------- 5.2 and 5.3: the world of the sea powers, 1650 → 1815 ----------
// kind: brit Britain (red), fr France (blue), dutch the Dutch Republic (dark). Each region's course: [year, kind]
export const OVERSEAS = [
  { key: 'thirteen', name: "十三个殖民地", where: t => ['NH', 'MA', 'ME', 'RI', 'CT', 'PA', 'DE', 'MD', 'VA', 'VT'].includes(t.state), steps: [[1650, 'brit'], [D(1783, 9, 3), null]] },
  { key: 'newneth', name: "新尼德兰，后来的纽约", where: t => ['NY', 'NJ'].includes(t.state), steps: [[1650, 'dutch'], [D(1664, 9, 8), 'brit'], [D(1783, 9, 3), null]] },
  { key: 'carolina', name: "卡罗来纳和佐治亚", where: t => ['NC', 'SC', 'GA'].includes(t.state), steps: [[1663, 'brit'], [D(1783, 9, 3), null]] },
  { key: 'ohio', name: "俄亥俄地区和五大湖", where: t => ['OH', 'IN', 'IL', 'MI', 'WI', 'KY', 'TN', 'WV', 'AL', 'MS'].includes(t.state), steps: [[1682, 'fr'], [D(1763, 2, 10), 'brit'], [D(1783, 9, 3), null]] },
  { key: 'louisiana', name: "路易斯安那", where: t => ['LA', 'AR', 'MO', 'IA', 'MN', 'KS', 'NE', 'OK', 'SD', 'ND', 'MT', 'WY', 'CO'].includes(t.state), steps: [[1682, 'fr'], [D(1762, 11, 3), null], [D(1800, 10, 1), 'fr'], [D(1803, 4, 30), null]] },
  { key: 'florida', name: "佛罗里达", where: t => t.state === 'FL', steps: [[D(1763, 2, 10), 'brit'], [D(1783, 9, 3), null]] },
  { key: 'quebec', name: "加拿大（新法兰西）", where: t => t.country === 'Canada' && t.lat < 52 && t.lon > -82 && t.lon < -62, steps: [[1650, 'fr'], [D(1763, 2, 10), 'brit']] },
  { key: 'acadia', name: "阿卡迪亚（新斯科舍）", where: t => t.country === 'Canada' && t.lon >= -67 && t.lon < -59 && t.lat < 47.5, steps: [[1650, 'fr'], [D(1713, 4, 11), 'brit']] },
  { key: 'newfoundland', name: "纽芬兰", where: t => t.country === 'Canada' && t.lon >= -59.5 && t.lat > 46.5 && t.lat < 52, steps: [[1650, 'brit']] },
  { key: 'hudson', name: "鲁珀特地（哈得孙湾公司）", where: t => t.country === 'Canada' && t.lat >= 52 && t.lat < 62 && t.lon > -105, steps: [[D(1670, 5, 2), 'brit']] },
  { key: 'guiana', name: "法属圭亚那", where: t => t.country === 'France' && t.lat < 10, steps: [[1664, 'fr']] },
  { key: 'suriname', name: 'Suriname', where: t => t.country === 'Suriname', steps: [[1667, 'dutch']] },
  { key: 'senegal', name: "塞内加尔（圣路易）", where: t => t.country === 'Senegal', steps: [[1659, 'fr'], [D(1758, 5, 1), 'brit'], [D(1779, 1, 30), 'fr']] },
  { key: 'cape', name: "开普殖民地", where: t => t.country === 'South Africa' && t.lat < -30 && t.lon < 26, steps: [[D(1652, 4, 6), 'dutch'], [D(1806, 1, 18), 'brit']] },
  { key: 'bengal', name: "孟加拉", where: t => (t.country === 'India' && t.lat > 21 && t.lon > 84.5) || t.country === 'Bangladesh', steps: [[D(1757, 6, 23), 'brit']] },
  { key: 'south', name: "南印度（卡纳蒂克）", where: t => t.country === 'India' && t.lat < 15, steps: [[1749, 'fr'], [D(1761, 1, 15), null], [D(1799, 5, 4), 'brit']] },
  { key: 'india', name: "到1805年英属印度的其余部分", where: t => t.country === 'India' && t.lat >= 15 && !(t.lat > 21 && t.lon > 84.5) && !(t.lon < 75.5 && t.lat > 21) && t.lat < 30, steps: [[D(1803, 9, 11), 'brit']] },
  { key: 'ceylon', name: "锡兰", where: t => t.country === 'Sri Lanka', steps: [[D(1658, 6, 1), 'dutch'], [D(1796, 2, 15), 'brit']] },
  { key: 'indies', name: "荷属东印度", where: t => t.country === 'Indonesia', steps: [[1650, 'dutch']] },
  { key: 'australia', name: "新南威尔士", where: t => t.country === 'Australia' && t.lon > 141, steps: [[D(1788, 1, 26), 'brit']] },
];
export const overAt = (r, y) => { let k = null; for (const [a, v] of r.steps) if (a <= y) k = v; return k; };
export const GLOBE = { y0: 1650, y1: 1815 };
export const globeYear = c => GLOBE.y0 + (GLOBE.y1 - GLOBE.y0) * arc(frac(c / RUN), 0.04, 0.8, 0.9);
// 5.2: the trade routes, each its own power's colour (kind as above)
export const ROUTES = [
  { key: 'tri_brit', kind: 'brit', name: "英国的大西洋三角贸易：制成品运往非洲，被奴役的人运往牙买加，蔗糖运回本国", short: "英国的三角贸易", pts: [[-3, 53.4], [-10, 44], [-17, 21], [-8, 6], [2.5, 4.5], [-20, 6], [-45, 13], [-77, 17.5], [-74, 27], [-50, 41], [-20, 51], [-3, 53.4]] },
  { key: 'tri_fr', kind: 'fr', name: "法国的大西洋三角贸易：从南特到塞内加尔和维达，再到圣多明各，然后运回本国", short: "法国的三角贸易", pts: [[-1.55, 47.2], [-14, 38], [-17.4, 14.7], [-6, 3], [2.1, 4.2], [-28, 8], [-60, 15], [-72.3, 19.8], [-58, 30], [-28, 43], [-1.55, 47.2]] },
  { key: 'voc', kind: 'dutch', name: "荷兰东印度公司：阿姆斯特丹、好望角和巴达维亚", short: "荷兰人前往巴达维亚", pts: [[4.9, 52.4], [-6, 47], [-17, 28], [-24, 2], [2, -30], [18.4, -35.5], [40, -39], [80, -36], [100, -20], [106.8, -6.1]] },
  { key: 'eic', kind: 'brit', name: "英国东印度公司：从伦敦到孟买、马德拉斯、加尔各答和广州", short: "英国人前往印度和中国", pts: [[0, 51.5], [-8, 46], [-21, 26], [-29, 0], [-5, -28], [18.4, -37], [48, -24], [60, 3], [72.8, 18.9], [78, 5.5], [80.3, 13.1], [88.3, 21.5], [93, 13], [98, 5], [104, 1.5], [110, 10], [113.3, 23.1]] },
];
// 5.2: the ports of the trade (pins; the sugar islands are too small for the map's tiles)
export const PORTS = [
  { name: "利物浦", lon: -3, lat: 53.4, kind: 'brit' }, { name: "南特", lon: -1.55, lat: 47.2, kind: 'fr' }, { name: "阿姆斯特丹", lon: 4.9, lat: 52.4, kind: 'dutch' },
  { name: "维达", lon: 2.1, lat: 6.35, kind: 'fr' }, { name: "牙买加", lon: -77.3, lat: 18.1, kind: 'brit' }, { name: "圣多明各", lon: -72.3, lat: 19.0, kind: 'fr' },
  { name: "巴达维亚", lon: 106.8, lat: -6.1, kind: 'dutch' }, { name: "加尔各答", lon: 88.3, lat: 22.6, kind: 'brit' }, { name: "广州", lon: 113.3, lat: 23.1, kind: 'brit' },
];
// 5.3: the battles of the rivalry, red a British victory, blue a French (or French-allied) one
export const RIVAL_PINS = [
  { key: 'plassey', name: "普拉西", y: D(1757, 6, 23), lon: 88.25, lat: 23.8, win: 'brit', text: "罗伯特·克莱武为东印度公司赢得孟加拉" },
  { key: 'louisbourg', name: "路易斯堡", y: D(1758, 7, 26), lon: -60.0, lat: 45.9, win: 'brit', text: "守卫圣劳伦斯河的要塞陷落" },
  { key: 'quebec', name: "魁北克", y: D(1759, 9, 13), lon: -71.2, lat: 46.8, win: 'brit', text: "沃尔夫在亚伯拉罕平原击败蒙卡尔姆" },
  { key: 'pondicherry', name: "本地治里", y: D(1761, 1, 15), lon: 79.8, lat: 11.9, win: 'brit', text: "法国在印度的基地投降" },
  { key: 'yorktown', name: "约克镇", y: D(1781, 10, 19), lon: -76.5, lat: 37.2, win: 'fr', text: "华盛顿和罗尚博在法国舰队的配合下迫使康沃利斯投降" },
  { key: 'nile', name: "尼罗河", y: D(1798, 8, 1), lon: 30.1, lat: 31.3, win: 'brit', text: "纳尔逊在阿布基尔湾击沉拿破仑的舰队" },
  { key: 'trafalgar', name: "特拉法尔加", y: D(1805, 10, 21), lon: -6.04, lat: 36.18, win: 'brit', text: "纳尔逊摧毁法西舰队" },
];
// the wars of the "second Hundred Years' War" between Britain and France, and what each peace moved (Britannica)
export const WARS = [
  { a: 1688, b: 1697, name: "九年战争（威廉王之战）", peace: "赖斯韦克，1697年", moved: "海外几乎没有变化；法国承认威廉三世" },
  { a: 1701, b: 1714, name: "西班牙王位继承战争", peace: "乌得勒支，1713年", moved: "英国获得直布罗陀、梅诺卡、新斯科舍、纽芬兰、哈得孙湾和奴隶贸易专营权" },
  { a: 1740, b: 1748, name: "奥地利王位继承战争", peace: "亚琛，1748年", moved: "归还征服的土地：马德拉斯归英国，路易斯堡归法国" },
  { a: 1756, b: 1763, name: "七年战争", peace: "巴黎，1763年", moved: "英国获得加拿大和密西西比河以东的全部土地；法国在印度只保留商站" },
  { a: 1778, b: 1783, name: "美国独立战争（法国自1778年起参战）", peace: "巴黎与凡尔赛，1783年", moved: "美国独立；法国所获甚少，债务激增" },
  { a: 1793, b: 1815, name: "大革命与拿破仑战争（对英国）", peace: "维也纳与巴黎，1815年", moved: "英国保留好望角、锡兰、马耳他和其他基地" },
];
export const BRITAIN = { navAct: 1651, bank: 1694, union: 1707, union2: 1801, asientoYears: 30, hundredYears: [1689, 1815] };
// the Atlantic slave trade (the Slave Voyages database): about 12.5 million people embarked, 1501–1866
export const SLAVE_TRADE = { embarked: 12.5, from: 1501, to: 1866 };
export const rivalNow = y => last(RIVAL_PINS, y);
export const overNow = y => { let r = null, ry = -Infinity; for (const o of OVERSEAS) for (const [a] of o.steps) if (a <= y && a > ry && a > GLOBE.y0) { r = o; ry = a; } return r ? { o: r, y: ry, k: overAt(r, ry) } : null; };

// ---------- 5.4 the Revolution on one strip, 1789–1799, and the guillotine ----------
// phase: lib the liberal phase (blue), rad the radical republic and the Terror (red), dir Thermidor and the Directory (dark)
export const PHASES = [
  { key: 'lib', a: D(1789, 5, 5), b: D(1792, 8, 10), name: "自由主义阶段：君主立宪制" },
  { key: 'rad', a: D(1792, 8, 10), b: D(1794, 7, 27), name: "激进共和国与恐怖统治" },
  { key: 'dir', a: D(1794, 7, 27), b: D(1799, 11, 9), name: "热月与督政府" },
];
export const phaseAt = y => PHASES.find(p => y >= p.a && y < p.b) || (y < PHASES[0].a ? null : PHASES[2]);
// up: acts of the assemblies and governments; down: the crowds, the women and the war
export const REV = [
  { y: D(1789, 5, 5), short: 'Estates-General', up: 1, text: "三级会议在凡尔赛开幕（5月5日）" },
  { y: D(1789, 6, 20), short: "网球场宣誓", up: 1, text: "国民议会宣誓，在法国有宪法之前决不解散（6月20日）" },
  { y: D(1789, 7, 14), short: "巴士底狱", up: -1, text: "巴黎民众攻占巴士底狱（7月14日）" },
  { y: D(1789, 8, 4), short: "8月4日", up: 1, text: "议会废除封建特权（8月4日夜）" },
  { y: D(1789, 8, 26), short: "人权", up: 1, text: "《人权和公民权宣言》（8月26日）" },
  { y: D(1789, 10, 5), short: "向凡尔赛进军", up: -1, text: "巴黎妇女向凡尔赛进军，把国王带回巴黎（10月5日至6日）" },
  { y: D(1790, 7, 12), short: "《教士公民组织法》", up: 1, text: "《教士公民组织法》（7月12日）" },
  { y: D(1791, 6, 20), short: "瓦雷纳", up: -1, text: "王室出逃，在瓦雷纳被抓获（6月20日至21日）" },
  { y: D(1791, 9, 3), short: "宪法", up: 1, text: "1791年宪法：君主立宪制" },
  { y: D(1791, 9, 15), short: "德古热", up: -1, text: "奥兰普·德·古热，《女权和女公民权宣言》" },
  { y: D(1792, 4, 20), short: 'war', up: -1, text: "法国对奥地利宣战（4月20日）" },
  { y: D(1792, 9, 21), short: "共和国", up: 1, text: "国民公会废除君主制（9月21日）" },
  { y: D(1793, 1, 21), short: "路易十六", up: 1, text: "路易十六被送上断头台（1月21日）", blade: 1 },
  { y: D(1793, 4, 6), short: "委员会", up: 1, text: "公安委员会成立（4月6日）" },
  { y: D(1793, 5, 10), short: "妇女团体", up: -1, text: "革命共和女公民协会成立（5月10日）" },
  { y: D(1793, 8, 23), short: "全民征兵", up: -1, text: "全民征兵令：所有18至25岁的未婚男子被征召入伍（8月23日）" },
  { y: D(1793, 9, 17), short: "嫌疑犯", up: 1, text: "《嫌疑犯法》（9月17日）；《总限价法》规定物价和工资（9月29日）" },
  { y: D(1793, 10, 16), short: 'Marie-Antoinette', up: 1, text: "玛丽·安托瓦内特被送上断头台（10月16日）", blade: 1 },
  { y: D(1793, 10, 30), short: "禁止俱乐部", up: -1, text: "国民公会禁止妇女政治俱乐部（10月30日）" },
  { y: D(1793, 11, 10), short: "理性", up: -1, text: "巴黎圣母院举行理性节：去基督教化（11月10日）" },
  { y: D(1794, 2, 4), short: "废除奴隶制", up: 1, text: "国民公会废除殖民地的奴隶制（2月4日）" },
  { y: D(1794, 4, 5), short: "丹东", up: 1, text: "乔治·丹东被送上断头台（4月5日）", blade: 1 },
  { y: D(1794, 7, 28), short: "罗伯斯庇尔", up: 1, text: "热月：罗伯斯庇尔倒台（7月27日），并被送上断头台（7月28日）", blade: 1 },
  { y: D(1795, 11, 2), short: "督政府", up: 1, text: "督政府根据共和三年宪法掌权" },
  { y: D(1799, 11, 9), short: "雾月", up: 1, text: "雾月18日：拿破仑政变" },
];
export const TERROR = { y0: 1789, y1: 1800 };
export const terrorYear = c => TERROR.y0 + (TERROR.y1 - TERROR.y0) * arc(frac(c / RUN), 0.03, 0.85, 0.9);
export const revNow = y => last(REV, y);
// the blade falls in the half-year after each of the four executions marked, then is hauled back up
export const bladeDown = y => { let d = 0; for (const e of REV) if (e.blade) d = Math.max(d, smooth(e.y, e.y + 0.04, y) * (1 - smooth(e.y + 0.12, e.y + 0.3, y))); return d; };
// the Terror's death sentences carried out, by class (Donald Greer, The Incidence of the Terror, 1935, Table VI;
// summary executions and most of the Vendée's dead are not counted; the rest of the 100% are of unknown class)
export const GREER = { total: 16594, rows: [["劳动阶级", 31.25], ['peasants', 28], ["上层中产阶级", 14], ["下层中产阶级", 10.5], ['nobility', 8.25], ['clergy', 6.5]] };
export const DEPARTMENTS = 83;
export const LEVEE = { ages: [18, 25] };

// ---------- 5.5 the debate: the Revolution's friends and critics in print; Haiti ----------
export const DEBATE = [
  { key: 'sieyes', who: "西哀耶斯神父", title: "《什么是第三等级？》", y: D(1789, 1, 15), side: 1, idea: "第三等级就是国民" },
  { key: 'burke', who: "埃德蒙·伯克", title: "《法国革命论》", y: D(1790, 11, 1), side: 0, idea: "维系社会的是传统，而非抽象的权利" },
  { key: 'wollmen', who: "玛丽·沃斯通克拉夫特", title: "《为人权辩护》", y: D(1790, 11, 29), side: 1, idea: "对伯克的回应：权利建立在理性之上" },
  { key: 'paine', who: "托马斯·潘恩", title: "人权", y: D(1791, 3, 13), side: 1, idea: "每一代人都可以重建自己的政府" },
  { key: 'gouges', who: "奥兰普·德古热", title: "《女权和女公民权宣言》", y: D(1791, 9, 15), side: 1, idea: "女性生而自由，在权利上与男性平等" },
  { key: 'wollwoman', who: "玛丽·沃斯通克拉夫特", title: "《女权辩护》", y: D(1792, 1, 15), side: 1, idea: "教育和女性的平等权利" },
  { key: 'regicide', who: "埃德蒙·伯克", title: "《论弑君的和平》", y: D(1796, 10, 20), side: 0, idea: "不与弑君的共和国议和" },
  { key: 'maistre', who: "约瑟夫·德·迈斯特", title: "《论法国》", y: D(1796, 12, 1), side: 0, idea: "革命是神的惩罚；王权和教会必须回归" },
  { key: 'barruel', who: "奥古斯丹·巴吕埃尔", title: "《雅各宾主义史回忆录》", y: D(1797, 6, 1), side: 0, idea: "革命是一场阴谋" },
];
export const DEB = { y0: 1788.5, y1: 1805 };
export const debYear = c => DEB.y0 + (DEB.y1 - DEB.y0) * arc(frac(c / RUN), 0.03, 0.82, 0.9);
export const debNow = y => last(DEBATE, y);
// Saint-Domingue in 1789 (Britannica; estimates vary), and the revolution there
export const SAINT_DOMINGUE = { enslaved: 500000, white: 30000, free: 28000 };
export const HAITI = { revolt: D(1791, 8, 22), abolition: D(1794, 2, 4), leclerc: D(1802, 2, 1), toussaintDied: D(1803, 4, 7), flag: D(1803, 5, 18), independence: D(1804, 1, 1) };

// ---------- 5.6 Napoleon's France ----------
export const NAPOLEON = { born: 1769, brumaire: D(1799, 11, 9), concordat: D(1801, 7, 15), code: D(1804, 3, 21), emperor: D(1804, 12, 2), berlin: D(1806, 11, 21), hre: D(1806, 8, 6), tilsit: D(1807, 7, 7), abdicate: D(1814, 4, 6), waterloo: D(1815, 6, 18), died: 1821, plebiscite: 1802 };

// ---------- 5.7 the Congress of Vienna: the 1815 map, gain by gain (Britannica) ----------
// who: the power that gained, what: the lands, where(t): its tiles; at: when its tiles rise in the run (fraction)
export const GAINS = [
  { key: 'russia', who: 'Russia', what: "华沙公国的大部分，作为沙皇治下的波兰王国；芬兰（1809年夺取）", at: 0.08,
    where: t => t.country === 'Finland' || (t.country === 'Poland' && ['warsaw', 'wgalicia'].includes(region(t))) },
  { key: 'prussia', who: "普鲁士", what: "莱茵兰和威斯特伐利亚、萨克森的五分之二、波森和瑞典属波美拉尼亚", at: 0.17,
    where: t => { const r = region(t); return r === 'posen' || r === 'swpom' || (r === 'leftbank' && (t.lat > 49.6 || t.lon < 7.3)) || (r === 'westphalia' && t.lat > 50.3 && t.lat < 52.4 && t.lon < 9.5) || (r === 'saxony' && t.lat > 51.15); } },
  { key: 'austria', who: 'Austria', what: "伦巴第和威尼托、伊利里亚和达尔马提亚、蒂罗尔和萨尔茨堡", at: 0.26,
    where: t => { const r = region(t); return r === 'venetia' || (r === 'cisalpine' && t.lat > 44.95 && t.lon > 8.7) || r === 'illyria' || r === 'dalmatia' || r === 'tyrol'; } },
  { key: 'netherlands', who: "荷兰", what: "奥属尼德兰（比利时）：设一个王国挡住法国北进的道路", at: 0.35, where: t => region(t) === 'belgium' },
  { key: 'sardinia', who: 'Piedmont-Sardinia', what: "热那亚，以及归还的萨瓦和尼斯：法国东南方的屏障", at: 0.44, where: t => ['liguria', 'savoy'].includes(region(t)) },
  { key: 'sweden', who: 'Sweden', what: "挪威，来自丹麦（《基尔条约》，1814年）", at: 0.53, where: t => t.country === 'Norway' },
];
// Britain took no land in Europe but bases at sea: pins (the Cape and Ceylon are off this map)
export const BRIT_BASES = [{ name: "马耳他", lon: 14.4, lat: 35.9 }, { name: "爱奥尼亚群岛", lon: 19.9, lat: 39.6 }, { name: "黑尔戈兰岛", lon: 7.9, lat: 54.18 }];
export const BRIT_AT = 0.62;
// legitimacy: the dynasties restored, pins rising last
export const RESTORED = [
  { name: "巴黎", who: "路易十八", lon: 2.35, lat: 48.86 },
  { name: "马德里", who: "费尔南多七世", lon: -3.7, lat: 40.42 },
  { name: 'Naples', who: "费迪南多四世（两西西里的费迪南多一世）", lon: 14.27, lat: 40.85 },
  { name: "都灵", who: "维托里奥·埃马努埃莱一世", lon: 7.69, lat: 45.07 },
  { name: 'Rome', who: "教皇庇护七世", lon: 12.5, lat: 41.9 },
];
export const REST_AT = 0.7;
// the great powers' own lands (dark): Britain, Russia, Austria, Prussia
export const powerOf = t => { const r = region(t); return r === 'britain' ? "英国" : r === 'russia' ? 'Russia' : ['austria', 'galicia'].includes(r) ? 'Austria' : r === 'prussia' ? "普鲁士" : null; };
export const vienU = (c, at) => { const u = frac(c / RUN); return smooth(at, at + 0.07, u) * (1 - smooth(0.9, 0.98, u)); };
export const VIENNA = { open: D(1814, 9, 1), finalAct: D(1815, 6, 9), paris1: D(1814, 5, 30), paris2: D(1815, 11, 20), holy: D(1815, 9, 26), quadruple: D(1815, 11, 20), indemnity: 700, occupationYears: 5, confed: 39, carlsbad: 1819, aixla: 1818 };
export const vienNow = c => { const u = frac(c / RUN); let g = null; for (const x of GAINS) if (u >= x.at + 0.03 && u < 0.9) g = x; if (u >= BRIT_AT + 0.03 && u < 0.9) g = { who: "英国", what: "马耳他、爱奥尼亚群岛、黑尔戈兰岛、好望角和锡兰" }; if (u >= REST_AT + 0.03 && u < 0.9) g = { who: "正统主义", what: "旧王朝复辟" }; return g; };

// ---------- 5.8 Romanticism and revival ----------
export const ROMANTIC = [
  { y: 1738, who: "约翰·卫斯理", what: "他在奥尔德斯盖特的皈依（5月24日）；卫理公会由此发展而来" },
  { y: 1761, who: "让-雅克·卢梭", what: "《新爱洛漪丝》，一部抒发情感的小说" },
  { y: 1762, who: "让-雅克·卢梭", what: "《爱弥儿》：通过自然和情感来教育孩子" },
  { y: 1774, who: "约翰·沃尔夫冈·冯·歌德", what: "《少年维特之烦恼》" },
  { y: 1798, who: "威廉·华兹华斯和塞缪尔·泰勒·柯勒律治", what: "《抒情歌谣集》" },
  { y: 1802, who: "弗朗索瓦–勒内·德·夏多布里昂", what: "《基督教真谛》" },
  { y: 1804, who: "路德维希·范·贝多芬", what: "《英雄》交响曲（第3号），最初是为拿破仑而作" },
  { y: 1814, who: "弗朗西斯科·戈雅", what: "《1808年5月3日》：法军枪决马德里起义者" },
  { y: 1818, who: "卡斯帕·大卫·弗里德里希", what: "《雾海上的漫游者》（约1818年）" },
];
export const WESLEY = { born: 1703, aldersgate: 1738, fieldPreaching: 1739, died: 1791 };
export const ROMAN = { fog: RUN / 3, sway: RUN / 10 };   // the fog crosses three times a run; the crowd sways ten

// ---------- 5.9 the period on one strip, 1648–1815 ----------
export const LONG = { from: 1640, to: 1820 };
export const longYear = c => LONG.from + (LONG.to - LONG.from) * arc(frac(c / RUN), 0.03, 0.85, 0.9);
// kind: war wars and revolutions (red, above), order treaties, settlements and reforms (blue, below)
export const LONG_EVENTS = [
  { y: 1648, kind: 'order', short: "威斯特伐利亚", text: "《威斯特伐利亚和约》：主权国家与势力均衡" },
  { y: 1651, kind: 'order', short: "《航海条例》", text: "英国《航海条例》：殖民地贸易须用英国船只" },
  { y: 1652, kind: 'war', short: "英荷战争", text: "第一次英荷战争（1652–1654年）" },
  { y: 1688, kind: 'war', short: "光荣革命", text: "光荣革命：议会高于王权" },
  { y: 1713, kind: 'order', short: "乌得勒支", text: "《乌得勒支和约》" },
  { y: 1740, kind: 'war', short: "奥地利王位继承", text: "普鲁士的腓特烈二世夺取西里西亚" },
  { y: 1756, kind: 'war', short: "七年战争", text: "七年战争爆发" },
  { y: 1763, kind: 'order', short: "巴黎", text: "《巴黎条约》：英国获得加拿大" },
  { y: 1772, kind: 'war', short: "波兰被瓜分", text: "第一次瓜分波兰（1772年；1793年、1795年再次瓜分）" },
  { y: 1776, kind: 'war', short: "美国独立", text: "美国《独立宣言》" },
  { y: 1789, kind: 'war', short: "法国大革命", text: "法国大革命" },
  { y: 1793, kind: 'war', short: "恐怖统治", text: "路易十六被处决；恐怖统治" },
  { y: 1801, kind: 'order', short: "《教务专约》", text: "拿破仑与教皇签订《教务专约》" },
  { y: 1804, kind: 'order', short: "《民法典》", text: "《拿破仑法典》" },
  { y: 1804, kind: 'war', short: "海地", text: "海地独立" },
  { y: 1812, kind: 'war', short: 'Russia', text: "入侵俄国" },
  { y: 1815, kind: 'order', short: "维也纳", text: "维也纳会议《最后议定书》" },
];
export const longNow = y => last(LONG_EVENTS, y);
export const LONG_SPANS = [
  { a: 1701, b: 1714, name: "西班牙王位继承战争", kind: 'war' }, { a: 1756, b: 1763, name: "七年战争", kind: 'war' },
  { a: 1789, b: 1799, name: "法国大革命", kind: 'war' }, { a: 1799, b: 1815, name: "拿破仑", kind: 'war' },
];
export const PRACTICE = {};   // the paid questions are in problems/crisis.mjs
