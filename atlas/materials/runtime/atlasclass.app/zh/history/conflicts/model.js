// 20th-Century Global Conflicts, c. 1914–present: every date, number and name the pages, plates, readouts and
// questions use, and the clock of each scene. Pure functions; every run is 30 s and every loop closes on it. Dates are
// fractional years (D). Borders are drawn on modern countries' tiles, so every map is a schematic of who held what, not
// a survey; where historians' estimates differ (death tolls above all) the range is kept and the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.78, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
// a date as a fractional year, and back
export const D = (y, m = 1, d = 1) => y + (Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 1)) / (Date.UTC(y + 1, 0, 1) - Date.UTC(y, 0, 1));
const MONTHS = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
const ymd = t => { const y = Math.floor(t), ms = Date.UTC(y, 0, 1) + (t - y) * (Date.UTC(y + 1, 0, 1) - Date.UTC(y, 0, 1)), d = new Date(ms); return [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()]; };
export const dayText = t => { const [y, m, d] = ymd(t); return `${d} ${MONTHS[m]} ${y}`; };
export const monthText = t => { const [y, m] = ymd(t); return `${MONTHS[m]} ${y}`; };
export const RUN = 30;
// the moment a reader with reduced motion sees (and the still): 0.85 of every run, when every scene is fully drawn
export const STILL = 0.85 * RUN;
export const last = (list, t) => { let e = null; for (const v of list) if (v.t <= t + 1e-6) e = v; return e; };
// even–odd point in polygon on [lon, lat] pairs (maps.js has the same; this file must not load three.js)
export function inPoly(poly, lon, lat) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  return c;
}
const isIn = (...names) => t => names.includes(t.country);
// a status (a palette name or null) from dated steps [[date, status], …], eased over w years: how much of `s` at t
export const status = (steps, s, t, w = 0.05) => { let v = 0, prev = 0; for (const [d, st] of steps) { const now = st === s ? 1 : 0; v += (now - prev) * smooth(d, d + w, t); prev = now; } return v; };

export const UNIT = { share: '10–15%', from: 1914 };
const AH_LANDS = ["奥地利", "匈牙利", 'Czechia', "斯洛伐克", "斯洛文尼亚", 'Croatia', "波黑"];
const RU_LANDS = ['Russia', "芬兰", "爱沙尼亚", 'Latvia', 'Lithuania', 'Belarus', 'Ukraine', "摩尔多瓦", "佐治亚", "亚美尼亚", "阿塞拜疆", "哈萨克斯坦"];
const YUGO = ["斯洛文尼亚", 'Croatia', "波黑", 'Serbia', 'Montenegro', 'Kosovo', 'Macedonia'];
const BALTIC = ["爱沙尼亚", 'Latvia', 'Lithuania'];
const USSR = ['Russia', 'Ukraine', 'Belarus', "哈萨克斯坦", "佐治亚", "亚美尼亚", "阿塞拜疆"];

// ---------- 8.1 Europe goes to war: the blocs, the July crisis, the Western Front, 1914–1918 ----------
// the clock: the first part of the arc runs Sarajevo to the front's setting (late November 1914), the rest the war
export const FRONTCLOCK = { a0: D(1914, 6, 28), a1: D(1914, 11, 22), b1: D(1918, 11, 11), split: 0.42 };
export const frontDate = c => { const k = arc(frac(c / RUN), 0.03, 0.8, 0.9), s = FRONTCLOCK.split; return k < s ? FRONTCLOCK.a0 + (FRONTCLOCK.a1 - FRONTCLOCK.a0) * k / s : FRONTCLOCK.a1 + (FRONTCLOCK.b1 - FRONTCLOCK.a1) * (k - s) / (1 - s); };
// which state held a tile in 1914 (modern countries split where 1914's borders ran; approximate)
export function polity1914(t) {
  const c = t.country, { lon, lat } = t;
  if (c === 'Germany' || (c === 'Russia' && lon < 23 && lat < 56)) return 'de';
  if (c === 'Poland') return (lat > 53.2 && lon < 22.8) || lon < 17.8 || (lat < 51.3 && lon < 19.2) ? 'de' : lat < 50.4 && lon >= 19.2 ? 'ah' : 'ru';
  if (c === 'Lithuania' && lon < 21.6 && lat > 55.3) return 'de';   // Memel
  if (AH_LANDS.includes(c)) return 'ah';
  if (c === 'Ukraine') return (lon < 26.4 && lat > 47.8) || (lon < 24.2 && lat < 48.8) ? 'ah' : 'ru';
  if (c === 'Romania') return (lat > 45.6 && lon < 26) || lon < 22.4 ? 'ah' : 'ro';
  if (c === 'Serbia') return lat > 44.85 ? 'ah' : 'rs';
  if (c === 'Kosovo' || c === 'Macedonia') return 'rs';
  if (c === 'Montenegro') return 'me';
  if (c === 'Italy') return (lat > 45.75 && lon > 10.5 && lon < 12.3) || (lon > 13.3 && lat > 45.5) ? 'ah' : 'it';
  if (c === 'France') return lon > 5.9 && lat > 47.4 && lat < 49.6 ? 'de' : 'fr';
  if (c === 'Denmark') return lat < 55.5 && lon < 10 ? 'de' : 'dk';
  if (c === 'Turkey') return lon > 41.6 && lat > 40.2 ? 'ru' : 'ot';
  if (["叙利亚", "伊拉克", "约旦", "黎巴嫩"].includes(c)) return 'ot';
  if (c === 'Greece') return lon > 24.6 && lat > 40.75 && lat < 41.8 ? 'bg' : 'gr';
  if (c === 'Bulgaria') return lat > 43.4 && lon > 26.8 ? 'ro' : 'bg';
  if (RU_LANDS.includes(c)) return 'ru';
  if (['United Kingdom', "爱尔兰"].includes(c)) return 'uk';
  return { Belgium: 'be', Portugal: 'pt' }[c] || null;
}
// each state's course: [date, side, level] (red: the Central Powers' bloc; blue: the Entente's; 0.4 allied in peace,
// 1 at war). Italy, in the Triple Alliance, stays out in 1914 and joins the Allies in 1915; Russia leaves in 1918. The
// defeated stay red to the armistice, so the end of the run shows both blocs.
export const SIDES = {
  de: { name: 'Germany', cap: [13.4, 52.5], steps: [[1914, 'red', 0.4], [D(1914, 8, 1), 'red', 1]] },
  ah: { name: "奥匈帝国", cap: [16.4, 48.2], steps: [[1914, 'red', 0.4], [D(1914, 7, 28), 'red', 1]] },
  it: { name: 'Italy', cap: [12.5, 41.9], steps: [[1914, 'red', 0.4], [D(1914, 8, 3), null, 0], [D(1915, 5, 23), 'blue', 1]] },
  ot: { name: "奥斯曼帝国", cap: [28.97, 41.0], steps: [[D(1914, 8, 2), 'red', 0.4], [D(1914, 10, 29), 'red', 1]] },
  bg: { name: 'Bulgaria', cap: [23.3, 42.7], steps: [[D(1915, 10, 14), 'red', 1]] },
  fr: { name: 'France', cap: [2.35, 48.86], steps: [[1914, 'blue', 0.4], [D(1914, 8, 3), 'blue', 1]] },
  ru: { name: 'Russia', cap: [30.3, 59.9], steps: [[1914, 'blue', 0.4], [D(1914, 8, 1), 'blue', 1], [D(1918, 3, 3), null, 0]] },
  uk: { name: "英国", cap: [-0.13, 51.5], steps: [[1914, 'blue', 0.4], [D(1914, 8, 4), 'blue', 1]] },
  rs: { name: 'Serbia', cap: [20.46, 44.8], steps: [[D(1914, 7, 28), 'blue', 1]] },
  me: { name: 'Montenegro', cap: [18.9, 42.4], steps: [[D(1914, 8, 6), 'blue', 1]] },
  be: { name: "比利时", cap: [4.35, 50.85], steps: [[D(1914, 8, 4), 'blue', 1]] },
  pt: { name: "葡萄牙", cap: [-9.1, 38.7], steps: [[D(1916, 3, 9), 'blue', 1]] },
  ro: { name: 'Romania', cap: [26.1, 44.4], steps: [[D(1916, 8, 27), 'blue', 1], [D(1918, 5, 7), null, 0], [D(1918, 11, 10), 'blue', 1]] },
  gr: { name: 'Greece', cap: [23.7, 37.98], steps: [[D(1917, 6, 30), 'blue', 1]] },
};
// a side's level for a state at date t: each step eases in over w years from its date
export function sideLevel(steps, side, t, w = 0.012) {
  let v = 0, prev = 0;
  for (const [d, s, l] of steps) { const now = s === side ? l : 0; v += (now - prev) * smooth(d, d + w, t); prev = now; }
  return v;
}
// the alliances behind the blocs (Britannica)
export const ALLIANCES = [
  { year: 1879, name: "德奥同盟", who: "德国和奥匈帝国" },
  { year: 1882, name: "三国同盟", who: "意大利加入德国和奥匈帝国" },
  { year: 1894, name: "法俄同盟", who: "法国和俄国" },
  { year: 1904, name: "英法协约", who: "英国和法国解决殖民地争端" },
  { year: 1907, name: "英俄协约", who: "完成三国协约" },
];
export const FRONT_EVENTS = [
  { t: D(1914, 6, 28), text: "斐迪南大公在萨拉热窝遇刺" },
  { t: D(1914, 7, 5), text: "德国承诺支持奥匈帝国（“空白支票”）" },
  { t: D(1914, 7, 23), text: "奥匈帝国向塞尔维亚发出最后通牒" },
  { t: D(1914, 7, 28), text: "奥匈帝国向塞尔维亚宣战" },
  { t: D(1914, 7, 30), text: "俄国下令总动员" },
  { t: D(1914, 8, 1), text: "德国向俄国宣战" },
  { t: D(1914, 8, 3), text: "德国向法国宣战;意大利保持中立" },
  { t: D(1914, 8, 4), text: "德国入侵比利时;英国向德国宣战" },
  { t: D(1914, 8, 26), text: "坦能堡：德国在东普鲁士歼灭一支俄国军队" },
  { t: D(1914, 9, 6), text: "第一次马恩河战役阻止德军逼近巴黎" },
  { t: D(1914, 10, 29), text: "奥斯曼帝国参战" },
  { t: D(1914, 11, 22), text: "战壕从英吉利海峡延伸到瑞士" },
  { t: D(1915, 4, 22), text: "德国在伊普尔释放氯气" },
  { t: D(1915, 4, 25), text: "协约国在加利波利登陆(至 1916 年 1 月)" },
  { t: D(1915, 5, 23), text: "意大利向奥匈帝国宣战" },
  { t: D(1915, 10, 14), text: "保加利亚加入同盟国" },
  { t: D(1916, 2, 21), text: "凡尔登(至 1916 年 12 月)" },
  { t: D(1916, 4, 24), text: "都柏林复活节起义" },
  { t: D(1916, 7, 1), text: "索姆河战役（至1916年11月）" },
  { t: D(1916, 8, 27), text: "罗马尼亚加入协约国" },
  { t: D(1917, 3, 15), text: "尼古拉二世退位" },
  { t: D(1917, 4, 6), text: "美国向德国宣战" },
  { t: D(1917, 5, 1), text: "兵变在法国军队中蔓延" },
  { t: D(1917, 10, 24), text: "卡波雷托：意大利战线崩溃" },
  { t: D(1917, 11, 7), text: "布尔什维克在俄国夺取政权" },
  { t: D(1918, 3, 3), text: "《布列斯特-立陶夫斯克条约》:俄国退出战争" },
  { t: D(1918, 3, 21), text: "德国春季攻势：战线再次移动" },
  { t: D(1918, 7, 15), text: "第二次马恩河战役：德军最后一次进攻失败" },
  { t: D(1918, 8, 8), text: "亚眠：协约国的百日攻势开始" },
  { t: D(1918, 9, 29), text: "保加利亚签署停战协定" },
  { t: D(1918, 11, 3), text: "奥匈帝国签署停战协定；水兵在基尔哗变" },
  { t: D(1918, 11, 9), text: "威廉二世退位；德意志共和国宣告成立" },
  { t: D(1918, 11, 11), text: "停战" },
];
export const frontEvent = t => last(FRONT_EVENTS, t);
export const SARAJEVO = { lon: 18.41, lat: 43.86, t: D(1914, 6, 28) };
// Germany's sweep through Belgium (the Schlieffen Plan, as carried out), 4 August to 5 September 1914
export const SWEEP = { t0: D(1914, 8, 4), t1: D(1914, 9, 5), pts: [[6.9, 50.9], [5.6, 50.65], [4.4, 50.6], [3.4, 50.1], [2.9, 49.4], [2.6, 48.95]] };
// the Western Front, approximate: as it set in late 1914; at the Germans' deepest, mid-July 1918; at the armistice.
// The same nine points each, so the line can move from one to the next
export const FRONT = {
  set: [D(1914, 9, 15), D(1914, 11, 22)],
  spring: [D(1918, 3, 21), D(1918, 7, 15)],
  hundred: [D(1918, 8, 8), D(1918, 11, 11)],
  l1914: [[2.75, 51.13], [2.88, 50.85], [2.78, 50.29], [2.95, 49.58], [4.03, 49.25], [5.38, 49.16], [5.6, 48.85], [6.6, 48.4], [7.15, 47.55]],
  l1918: [[2.75, 51.13], [2.75, 50.68], [2.5, 49.85], [2.95, 49.45], [3.4, 49.05], [4.3, 49.12], [5.6, 48.85], [6.6, 48.4], [7.15, 47.55]],
  lArm: [[3.7, 51.2], [3.8, 50.8], [3.95, 50.45], [4.3, 50.1], [4.85, 49.75], [5.4, 49.5], [5.8, 48.95], [6.6, 48.4], [7.15, 47.55]],
};
// the front's points at date t (null before it starts to set), and how much of it is drawn
export function frontAt(t) {
  if (t < FRONT.set[0]) return null;
  const a = smooth(...FRONT.spring, t), b = smooth(...FRONT.hundred, t);
  const pts = FRONT.l1914.map((p, i) => { const q = FRONT.l1918[i], r = FRONT.lArm[i]; return [p[0] + (q[0] - p[0]) * a + (r[0] - q[0]) * b, p[1] + (q[1] - p[1]) * a + (r[1] - q[1]) * b]; });
  return { pts, grown: smooth(...FRONT.set, t) };
}
export const FRONT_PINS = [
  { key: 'tannenberg', name: "坦能堡", t: D(1914, 8, 26), lon: 20.1, lat: 53.5 },
  { key: 'marne', name: "马恩河", t: D(1914, 9, 6), lon: 3.3, lat: 48.95 },
  { key: 'gallipoli', name: "加利波利", t: D(1915, 4, 25), end: D(1916, 1, 9), lon: 26.3, lat: 40.2 },
  { key: 'verdun', name: "凡尔登", t: D(1916, 2, 21), lon: 5.39, lat: 49.16 },
  { key: 'dublin', name: "都柏林", t: D(1916, 4, 24), lon: -6.26, lat: 53.35 },
  { key: 'somme', name: "索姆河", t: D(1916, 7, 1), lon: 2.7, lat: 50.0 },
  { key: 'caporetto', name: "卡波雷托", t: D(1917, 10, 24), lon: 13.55, lat: 46.25 },
  { key: 'petrograd', name: "彼得格勒", t: D(1917, 3, 12), lon: 30.3, lat: 59.9 },
];
// the armed forces mobilized and killed, 1914–1918 (Britannica's table; later estimates differ, notably higher for the
// Ottoman Empire, and the civilian dead are not counted)
export const WW1_TABLE = [
  { name: 'Russia', mob: 12000000, killed: 1700000 },
  { name: 'Germany', mob: 11000000, killed: 1773700 },
  { name: 'France', mob: 8410000, killed: 1357800 },
  { name: "大英帝国", mob: 8904467, killed: 908371 },
  { name: "奥匈帝国", mob: 7800000, killed: 1200000 },
  { name: 'Italy', mob: 5615000, killed: 650000 },
  { name: "美国", mob: 4355000, killed: 116516 },
  { name: "奥斯曼帝国", mob: 2850000, killed: 325000 },
];
export const WW1_DEAD = { military: 8.5, mobilized: 65 };   // millions, rounded (Britannica: 8,528,831 killed of 65,038,810 mobilized)

// ---------- 8.2 the trench, in cross-section: the defender's war and the weapons meant to break it ----------
// x along the section (m, west to east), y up; the ground's top, west to east: the Allied trench, craters in no man's
// land, the German trench. A schematic: real lines were hundreds of metres apart, with support and reserve trenches behind.
export const TRENCH = {
  top: [[-9, 0], [-6.5, 0], [-6.5, -1.5], [-5.9, -1.5], [-5.9, -0.9], [-5.6, -0.9], [-5.6, 0], [-2.8, 0], [-2.3, -0.35], [-1.6, -0.45], [-1.0, 0],
    [1.3, 0], [1.8, -0.4], [2.5, -0.35], [3.0, 0], [5.6, 0], [5.6, -0.9], [5.9, -0.9], [5.9, -1.5], [6.5, -1.5], [6.5, 0], [9, 0]],
  depth: 2.6, width: 3,
  gas: [0.08, 0.55],      // the cloud drifts west over the run's first half
  tank: [0.42, 0.96], tankX: [-8.4, 4.4],
  shell: 5, mg: 1.5, plane: 15,   // s: a shell every 5 s, a burst every 1.5 s, the aircraft circles twice a run
};
export const groundY = x => { const T = TRENCH.top; if (x <= T[0][0]) return 0; for (let i = 1; i < T.length; i++) { const [a, ya] = T[i - 1], [b, yb] = T[i]; if (x <= b) return b - a < 1e-9 ? Math.max(ya, yb) : ya + (yb - ya) * (x - a) / (b - a); } return 0; };
// what the readout says while each weapon is in play (dates: Britannica)
export const WEAPONS = [
  { key: 'mg', name: "机枪", text: "机枪、铁丝网和火炮使防守方占据优势" },
  { key: 'gas', name: "毒气", text: "氯气，1915年4月22日由德国在伊普尔首次释放" },
  { key: 'tank', name: 'tank', text: "坦克，1916年9月15日在弗莱尔-库尔瑟莱特（索姆河）首次投入战斗" },
];
export const trenchPhase = c => { const u = frac(c / RUN); return u >= TRENCH.tank[0] + 0.04 && u < TRENCH.tank[1] ? WEAPONS[2] : u >= TRENCH.gas[0] && u < TRENCH.gas[1] ? WEAPONS[1] : WEAPONS[0]; };
// the battles the page's table gives (Britannica; casualties are killed, wounded, missing and captured, rounded)
export const BATTLES = [
  { name: "凡尔登", when: "1916年2月–12月", cas: "法军和德军共约 700,000 人" },
  { name: "索姆河", when: "1916年7月–11月", cas: "双方合计超过 1 百万人" },
  { name: "索姆河战役，第一天", when: "1916年7月1日", cas: "英军约 57,000 人（其中约 19,000 人阵亡）" },
  { name: "帕斯尚尔（第三次伊普尔战役）", when: "1917年7月–11月", cas: "双方合计约 500,000 人（估计数不一）" },
];

// ---------- 8.3 the Russian Revolution and civil war, 1917–1921 (the European map, east) ----------
export const RUSSIA = { y0: D(1917, 3, 1), y1: D(1921, 4, 1) };
export const russiaYear = c => RUSSIA.y0 + (RUSSIA.y1 - RUSSIA.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
export const R17 = { feb: D(1917, 3, 8), abdic: D(1917, 3, 15), oct: D(1917, 11, 7), brest: D(1918, 3, 3), armistice: D(1918, 11, 11), nep: D(1921, 3, 21), kronstadt: D(1921, 3, 1), riga: D(1921, 3, 18), ussr: D(1922, 12, 30), lenin: D(1924, 1, 21) };
// who held each region, step by step: red the Bolsheviks; blue the Whites and the Allied interventions; dark the
// Central Powers' occupation; base the Provisional Government (1917) and the new independent states. First match wins.
// Approximate: the civil war's fronts moved constantly; these are the main swings.
export const RU_REGIONS = [
  { key: 'finland', name: "芬兰", where: isIn("芬兰"), steps: [[1917, 'base'], [D(1917, 12, 6), 'base']] },
  { key: 'baltic-w', name: "立陶宛和库尔兰", where: t => t.country === 'Lithuania' || (t.country === 'Latvia' && t.lon < 24.3), steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'baltic-e', name: "利沃尼亚和爱沙尼亚", where: isIn('Latvia', "爱沙尼亚"), steps: [[1917, 'base'], [D(1918, 2, 25), 'dark'], [R17.armistice, 'base']] },
  { key: 'poland', name: 'Poland', where: t => t.country === 'Poland' && !(t.lon > 21.5 && t.lat > 51), steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'poland-e', name: "波兰东部", where: isIn('Poland'), steps: [[1917, 'dark'], [R17.armistice, 'base'], [D(1920, 7, 25), 'red'], [D(1920, 8, 25), 'base']] },
  { key: 'belarus-w', name: "白俄罗斯西部", where: t => t.country === 'Belarus' && t.lon < 28.6, steps: [[1917, 'base'], [R17.oct, 'red'], [R17.brest, 'dark'], [D(1918, 12, 15), 'red'], [D(1919, 8, 8), 'base'], [D(1920, 7, 11), 'red'], [D(1920, 10, 12), 'base']] },
  { key: 'belarus', name: "白俄罗斯东部", where: isIn('Belarus'), steps: [[1917, 'base'], [R17.oct, 'red'], [R17.brest, 'dark'], [D(1918, 12, 15), 'red']] },
  { key: 'crimea', name: "克里米亚", where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4, steps: [[1917, 'base'], [R17.brest, 'dark'], [R17.armistice, 'blue'], [D(1920, 11, 16), 'red']] },
  { key: 'ukraine-se', name: "乌克兰南部和东部", where: t => t.country === 'Ukraine' && (t.lon > 33 || t.lat < 47.5), steps: [[1917, 'base'], [D(1918, 1, 20), 'red'], [R17.brest, 'dark'], [D(1919, 2, 5), 'red'], [D(1919, 6, 25), 'blue'], [D(1920, 1, 5), 'red']] },
  { key: 'ukraine-w', name: "乌克兰西部", where: t => t.country === 'Ukraine' && t.lon < 26.4, steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'ukraine', name: 'Ukraine', where: isIn('Ukraine'), steps: [[1917, 'base'], [D(1918, 2, 8), 'red'], [R17.brest, 'dark'], [D(1919, 2, 5), 'red'], [D(1919, 8, 31), 'blue'], [D(1919, 12, 16), 'red'], [D(1920, 5, 7), 'base'], [D(1920, 6, 12), 'red']] },
  { key: 'north', name: "北方（阿尔汉格尔斯克）", where: t => t.country === 'Russia' && t.lat > 61.5 && t.lon > 33, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1918, 8, 2), 'blue'], [D(1920, 2, 21), 'red']] },
  { key: 'yudenich', name: "通往彼得格勒的要道", where: t => t.country === 'Russia' && t.lon < 30.8 && t.lat > 57.6 && t.lat < 59.8, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1919, 10, 12), 'blue'], [D(1919, 11, 14), 'red']] },
  { key: 'moscow-drive', name: "邓尼金进军莫斯科", where: t => t.country === 'Russia' && t.lat >= 51.4 && t.lat < 53.2 && t.lon > 34 && t.lon < 41, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1919, 9, 20), 'blue'], [D(1919, 11, 15), 'red']] },
  { key: 'south', name: "顿河和库班", where: t => (t.country === 'Russia' && t.lat < 51.4 && t.lon > 36) || ["佐治亚", "亚美尼亚", "阿塞拜疆"].includes(t.country), steps: [[1917, 'base'], [D(1918, 1, 1), 'blue'], [D(1920, 3, 27), 'red']] },
  { key: 'russia', name: "苏维埃俄国", where: t => t.country === 'Russia' && !(t.lon < 23 && t.lat < 56), steps: [[1917, 'base'], [R17.oct, 'red']] },
];
export const RU_PINS = [
  { key: 'petrograd', name: "彼得格勒", t: R17.feb, lon: 30.3, lat: 59.9, pal: 'red', what: "二月革命和十月革命（1917年）" },
  { key: 'brest', name: "布列斯特-立托夫斯克", t: R17.brest, lon: 23.7, lat: 52.1, pal: 'dark', what: "俄国与同盟国媾和（1918年3月3日）" },
  { key: 'moscow', name: "莫斯科", t: D(1918, 3, 12), lon: 37.6, lat: 55.75, pal: 'red', what: "1918年3月起为布尔什维克的首都" },
  { key: 'archangel', name: "向阿尔汉格尔斯克进发", t: D(1918, 8, 2), lon: 40.5, lat: 63.4, pal: 'blue', what: "英、法、美军队登陆（1918年8月）" },
  { key: 'odessa', name: "敖德萨", t: D(1918, 12, 18), lon: 30.7, lat: 46.5, pal: 'blue', what: "法军登陆（1918年12月–1919年4月）" },
  { key: 'warsaw', name: "华沙", t: D(1920, 8, 13), lon: 21.0, lat: 52.2, pal: 'ink', what: "波兰阻止红军（1920年8月）" },
  { key: 'kronstadt', name: "喀琅施塔得", t: R17.kronstadt, lon: 29.77, lat: 60.0, pal: 'ink', what: "水兵叛乱，被镇压（1921年3月）" },
];
export const RU_EVENTS = [
  { t: R17.feb, text: "彼得格勒：面包骚乱、罢工、卫戍部队哗变" },
  { t: D(1917, 3, 12), text: "彼得格勒苏维埃和临时政府都宣称掌握权力" },
  { t: R17.abdic, text: "尼古拉二世退位" },
  { t: D(1917, 4, 16), text: "列宁归来：《四月提纲》" },
  { t: D(1917, 7, 1), text: "临时政府的攻势失败" },
  { t: D(1917, 9, 9), text: "科尔尼洛夫试图发动政变；布尔什维克武装起来" },
  { t: R17.oct, text: "布尔什维克夺取政权（十月革命）" },
  { t: D(1917, 12, 20), text: "秘密警察契卡成立" },
  { t: D(1918, 1, 19), text: "布尔什维克关闭了经选举产生的制宪会议" },
  { t: R17.brest, text: "《布列斯特-立托夫斯克条约》：俄国放弃波兰、波罗的海地区和乌克兰" },
  { t: D(1918, 7, 17), text: "沙皇及其家人在叶卡捷琳堡被枪决" },
  { t: D(1918, 8, 2), text: "协约国军队在阿尔汉格尔斯克登陆" },
  { t: R17.armistice, text: "德国战败：《布列斯特-立托夫斯克条约》作废；新国家兴起" },
  { t: D(1919, 2, 5), text: "红军攻占基辅" },
  { t: D(1919, 7, 3), text: "邓尼金命令他的白军向莫斯科进军" },
  { t: D(1919, 10, 14), text: "邓尼金的白军攻占奥廖尔，距莫斯科不到 400 公里" },
  { t: D(1919, 10, 21), text: "尤登尼奇抵达彼得格勒近郊" },
  { t: D(1920, 5, 7), text: "波兰军队攻占基辅" },
  { t: D(1920, 8, 13), text: "华沙战役将红军击退" },
  { t: D(1920, 11, 16), text: "弗兰格尔的最后一批白军撤出克里米亚" },
  { t: R17.kronstadt, text: "喀琅施塔得水兵叛乱" },
  { t: R17.riga, text: "与波兰签订《里加和约》；新经济政策（3月21日）" },
].sort((a, b) => a.t - b.t);
export const russiaEvent = t => last(RU_EVENTS, t);
// what Brest-Litovsk cost the old empire (Britannica): shares of its population, farmland and coal mines, %
export const BREST = { pop: 34, farmland: 32, coal: 89 };
// the Constituent Assembly election, November 1917 (Britannica; percent of the vote, rounded)
export const ASSEMBLY = { sr: 40, bolshevik: 24, seats: 707, bolSeats: 175 };

// ---------- 8.4 the peace of Paris, 1919–1923 (the European map) ----------
export const PEACE = { y0: D(1918, 10, 1), y1: D(1923, 11, 15) };
export const peaceYear = c => PEACE.y0 + (PEACE.y1 - PEACE.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
export const TREATIES = [
  { key: 'versailles', name: "凡尔赛宫", with: 'Germany', t: D(1919, 6, 28) },
  { key: 'stgermain', name: "圣日耳曼", with: "奥地利", t: D(1919, 9, 10) },
  { key: 'neuilly', name: "讷伊", with: 'Bulgaria', t: D(1919, 11, 27) },
  { key: 'trianon', name: "特里亚农", with: "匈牙利", t: D(1920, 6, 4) },
  { key: 'sevres', name: "色佛尔", with: "奥斯曼帝国（从未获批准）", t: D(1920, 8, 10) },
  { key: 'lausanne', name: "洛桑", with: "土耳其（取代《色佛尔条约》）", t: D(1923, 7, 24) },
];
const T = Object.fromEntries(TREATIES.map(x => [x.key, x.t]));
// each region's steps: blue a new (successor) state; red land taken from the defeated (by a neighbour, a plebiscite,
// the League, or as a mandate); dark the defeated states; first match wins (Britannica, by treaty)
export const PEACE_REGIONS = [
  { key: 'alsace', name: "阿尔萨斯-洛林，归法国", where: t => t.country === 'France' && t.lon > 5.9 && t.lat > 47.4 && t.lat < 49.6, steps: [[1918, null], [D(1918, 11, 22), 'red']] },
  { key: 'schleswig', name: "石勒苏益格北部，经公民投票归丹麦", where: t => t.country === 'Denmark' && t.lat < 55.5 && t.lon < 10, steps: [[1918, null], [D(1920, 2, 10), 'red']] },
  { key: 'silesia', name: "上西里西亚东部，归波兰", where: t => t.country === 'Poland' && t.lat < 50.8 && t.lon > 18 && t.lon < 19.2, steps: [[1918, null], [D(1922, 6, 20), 'red']] },
  { key: 'corridor', name: "波森和西普鲁士（“波兰走廊”），归波兰", where: t => t.country === 'Poland' && polity1914(t) === 'de', steps: [[1918, null], [T.versailles, 'red']] },
  { key: 'memel', name: "梅梅尔，由国际联盟管辖，1923年被立陶宛夺取", where: t => t.country === 'Lithuania' && t.lon < 21.6 && t.lat > 55.3, steps: [[1918, null], [D(1920, 2, 15), 'red']] },
  { key: 'saar', name: "萨尔，1935年前由国际联盟管辖", where: t => t.country === 'Germany' && t.lon < 7.4 && t.lat < 49.65 && t.lat > 49.1, steps: [[1918, 'dark'], [D(1920, 1, 10), 'red']] },
  { key: 'rhineland', name: "莱茵兰，非军事化并被占领", where: t => t.country === 'Germany' && t.lon < 7.9 && t.lat > 49.0 && t.lat < 51.8, steps: [[1918, 'dark'], [D(1918, 12, 1), 'base']] },
  { key: 'germany', name: "德国（魏玛共和国）", where: isIn('Germany'), steps: [[1918, 'dark']] },
  { key: 'tyrol', name: "南蒂罗尔、的里雅斯特和伊斯特拉，归意大利", where: t => t.country === 'Italy' && polity1914(t) === 'ah', steps: [[1918, null], [T.stgermain, 'red']] },
  { key: 'istria', name: "伊斯特拉，归意大利", where: t => t.country === 'Croatia' && t.lon < 14.3 && t.lat < 45.5, steps: [[1918, null], [T.stgermain, 'red']] },
  { key: 'transylvania', name: "特兰西瓦尼亚，归罗马尼亚", where: t => t.country === 'Romania' && polity1914(t) === 'ah', steps: [[1918, null], [T.trianon, 'red']] },
  { key: 'bessarabia', name: "比萨拉比亚，归罗马尼亚", where: isIn("摩尔多瓦"), steps: [[1918, null], [D(1918, 4, 9), 'red']] },
  { key: 'thrace', name: "西色雷斯，归希腊", where: t => t.country === 'Greece' && t.lon > 24.6 && t.lat > 40.75 && t.lat < 41.8, steps: [[1918, 'dark'], [T.neuilly, 'red']] },
  { key: 'bulgaria', name: 'Bulgaria', where: isIn('Bulgaria'), steps: [[1918, 'dark']] },
  { key: 'syria', name: "叙利亚和黎巴嫩，法国委任统治地", where: isIn("叙利亚", "黎巴嫩"), steps: [[1918, 'dark'], [D(1920, 4, 25), 'red']] },
  { key: 'iraq', name: "伊拉克和外约旦，英国委任统治地", where: isIn("伊拉克", "约旦"), steps: [[1918, 'dark'], [D(1920, 4, 25), 'red']] },
  { key: 'turkey', name: "土耳其，其边界在洛桑得到承认", where: isIn('Turkey'), steps: [[1918, 'dark'], [T.lausanne, 'blue']] },
  { key: 'czech', name: "捷克斯洛伐克", where: isIn('Czechia', "斯洛伐克"), steps: [[1918, null], [D(1918, 10, 28), 'blue']] },
  { key: 'austria', name: "奥地利", where: isIn("奥地利"), steps: [[1918, null], [D(1918, 11, 12), 'blue']] },
  { key: 'hungary', name: "匈牙利", where: isIn("匈牙利"), steps: [[1918, null], [D(1918, 11, 16), 'blue']] },
  { key: 'poland', name: 'Poland', where: isIn('Poland'), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'yugo', name: "南斯拉夫(塞尔维亚人、克罗地亚人和斯洛文尼亚人王国)", where: t => YUGO.includes(t.country), steps: [[1918, null], [D(1918, 12, 1), 'blue']] },
  { key: 'finland', name: "芬兰", where: isIn("芬兰"), steps: [[1918, 'blue']] },
  { key: 'estonia', name: "爱沙尼亚", where: isIn("爱沙尼亚"), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'latvia', name: 'Latvia', where: isIn('Latvia'), steps: [[1918, null], [D(1918, 11, 18), 'blue']] },
  { key: 'lithuania', name: 'Lithuania', where: isIn('Lithuania'), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'ireland', name: "爱尔兰自由邦", where: isIn("爱尔兰"), steps: [[1918, null], [D(1922, 12, 6), 'blue']] },
];
export const PEACE_PINS = [
  { key: 'versailles', name: "凡尔赛宫", t: T.versailles, lon: 2.13, lat: 48.8, what: "德国签署条约（1919年6月28日）" },
  { key: 'geneva', name: "日内瓦", t: D(1920, 11, 15), lon: 6.14, lat: 46.2, what: "国际联盟第一届大会（1920年11月）" },
  { key: 'fiume', name: "阜姆", t: D(1919, 9, 12), lon: 14.44, lat: 45.33, what: "邓南遮为意大利夺取该城（1919年9月）" },
  { key: 'ruhr', name: "鲁尔", t: D(1923, 1, 11), lon: 7.1, lat: 51.45, what: "法国和比利时因德国未付赔款而占领该地（1923年1月）" },
];
export const PEACE_EVENTS = [
  { t: D(1918, 10, 28), text: "捷克斯洛伐克宣布独立" },
  { t: D(1918, 11, 11), text: "停战协定；波兰复国" },
  { t: D(1918, 12, 1), text: "塞尔维亚人、克罗地亚人和斯洛文尼亚人王国宣告成立" },
  { t: D(1919, 1, 18), text: "巴黎和会开幕" },
  { t: T.versailles, text: "《凡尔赛条约》" },
  { t: T.stgermain, text: "圣日耳曼：奥地利不得与德国合并" },
  { t: D(1919, 11, 19), text: "美国参议院否决条约和国际联盟" },
  { t: T.neuilly, text: "讷伊：保加利亚失去爱琴海沿岸" },
  { t: D(1920, 1, 10), text: "国际联盟成立" },
  { t: D(1920, 4, 25), text: "圣雷莫：叙利亚和黎巴嫩归法国；伊拉克和巴勒斯坦归英国" },
  { t: T.trianon, text: "特里亚农：匈牙利失去近四分之三的土地" },
  { t: D(1921, 5, 5), text: "伦敦偿付计划：赔款 132 十亿金马克" },
  { t: D(1922, 12, 6), text: "爱尔兰自由邦" },
  { t: D(1923, 1, 11), text: "法国和比利时占领鲁尔" },
  { t: T.lausanne, text: "洛桑：土耳其的边界得到承认" },
  { t: D(1923, 10, 29), text: "土耳其共和国宣告成立" },
  { t: D(1923, 11, 15), text: "德国恶性通货膨胀达到顶点：一美元值 4.2 万亿马克" },
].sort((a, b) => a.t - b.t);
export const peaceEvent = t => last(PEACE_EVENTS, t);
// the Treaty of Versailles (Britannica): land and people lost, the army capped, Article 231
export const VERSAILLES = { signed: T.versailles, landLost: 13, popLost: 10, army: 100000, article: 231 };   // %, %, men
// Trianon: the share of the prewar kingdom (with Croatia) that Hungary lost, land and people (Britannica; figures vary
// with what is counted)
export const TRIANON = { land: 72, pop: 64 };   // % lost
// reparations, billions of gold marks (London Schedule 1921; Young Plan 1929, about 112 billion over 59 years;
// Lausanne 1932: a final 3 billion, never paid). Germany paid in all roughly 20 billion (estimates vary).
export const REPARATIONS = [
  { year: 1921, plan: "伦敦偿付计划", what: "总额定为 132 十亿金马克", total: 132 },
  { year: 1924, plan: "道威斯计划", what: "偿付重新安排，由每年 1 十亿升至 2.5 十亿；美国向德国贷款", total: null },
  { year: 1929, plan: "杨格计划", what: "总额削减至约 112 十亿，分 59 年付清", total: 112 },
  { year: 1931, plan: "胡佛延期偿付令", what: "所有战争债务和赔款暂停一年", total: null },
  { year: 1932, plan: "洛桑会议", what: "最后的 3 十亿，从未支付", total: 3 },
];
export const PAID = 20;   // billion gold marks, roughly
export const HYPER = { t: D(1923, 11, 15), marks: 4.2e12, prewar: 4.2 };   // marks to the dollar: November 1923, and 1914

// ---------- 8.5 the slump: unemployment, 1929–1933 ----------
// Germany: trade-union members unemployed; Britain: insured workers unemployed; United States: the civilian labor force
// (Eichengreen and Hatton, Interwar Unemployment in International Perspective, 1988, table 1.1, from Galenson and
// Zellner; US: Lebergott). Measured differently, so compare each country's rise, not the levels across countries.
export const UNEMP = {
  years: [1929, 1930, 1931, 1932, 1933],
  series: [
    { key: 'de', name: 'Germany', pal: 'red', v: [13.3, 22.7, 34.3, 43.8, 36.2], of: "工会会员" },
    { key: 'uk', name: "英国", pal: 'blue', v: [10.4, 16.1, 21.3, 22.1, 19.9], of: "参保工人" },
    { key: 'us', name: "美国", pal: 'dark', v: [3.2, 8.7, 15.9, 23.6, 24.9], of: "劳动力" },
  ],
};
// Germany's registered unemployed, annual averages, millions (Statistisches Jahrbuch)
export const DE_REGISTERED = [1.9, 3.1, 4.5, 5.6, 4.8];
export const slumpYear = c => 1929 + 4.999 * arc(frac(c / RUN), 0.04, 0.8, 0.9);   // runs 1929 → the end of 1933
export const unempAt = (s, y) => { const i = UNEMP.years.indexOf(y); return s.v[i]; };
export const DEP = { crash: D(1929, 10, 24), creditAnstalt: D(1931, 5, 11), hoover: D(1931, 6, 20), ukGold: D(1931, 9, 21), nationalGov: D(1931, 8, 24), popFront: D(1936, 6, 4), keynes: 1936, smoot: D(1930, 6, 17) };
export const SLUMP_EVENTS = [
  { t: 1929, text: "1929年10月纽约股灾；美国对德贷款中断" },
  { t: 1930, text: "美国《斯穆特-霍利关税法》（1930年6月）；他国报复" },
  { t: 1931, text: "奥地利信贷银行倒闭（1931年5月）；英国放弃金本位（9月）" },
  { t: 1932, text: "德国失业人数达到顶峰；纳粹成为第一大党（1932年7月）" },
  { t: 1933, text: "希特勒出任总理（1933年1月）；罗斯福新政" },
];

// ---------- 8.6 the retreat of democracy, 1919–1939 (the European map) ----------
export const DICT = { y0: D(1919, 1, 1), y1: D(1939, 4, 15) };
export const dictYear = c => DICT.y0 + (DICT.y1 - DICT.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
// each state's turn from a parliamentary government (blue) to a dictatorship (red): who and when (Britannica). The
// Soviet Union (dark) was a one-party communist dictatorship throughout. Spain is red under Primo de Rivera, blue in the
// Second Republic, and red again as Franco's Nationalists spread from 1936.
export const DICTS = [
  { key: 'hungary', name: "匈牙利", t: D(1920, 3, 1), who: "霍尔蒂海军上将，摄政王", lon: 19.2, lat: 47.1 },
  { key: 'italy', name: 'Italy', t: D(1922, 10, 31), who: "墨索里尼，进军罗马之后；1926年成为一党制国家", lon: 13, lat: 42.6 },
  { key: 'albania', name: "阿尔巴尼亚", t: D(1925, 1, 31), who: "艾哈迈德·佐古（1928年起称佐古国王）", lon: 20.1, lat: 41.1 },
  { key: 'poland', name: 'Poland', t: D(1926, 5, 12), who: "毕苏斯基政变", lon: 19.5, lat: 52.2 },
  { key: 'portugal', name: "葡萄牙", t: D(1926, 5, 28), who: "军事政变；1933年起为萨拉查的新国家体制", lon: -8.2, lat: 39.6 },
  { key: 'lithuania', name: 'Lithuania', t: D(1926, 12, 17), who: "斯梅托纳政变", lon: 23.9, lat: 55.3 },
  { key: 'yugo', name: "南斯拉夫", t: D(1929, 1, 6), who: "亚历山大国王的王室独裁", lon: 19.5, lat: 44.2 },
  { key: 'germany', name: 'Germany', t: D(1933, 1, 30), who: "希特勒出任总理；《授权法》，1933年3月", lon: 10.3, lat: 51.2 },
  { key: 'austria', name: "奥地利", t: D(1933, 3, 4), who: "陀尔富斯不经议会而统治", lon: 14.2, lat: 47.4 },
  { key: 'estonia', name: "爱沙尼亚", t: D(1934, 3, 12), who: "帕茨", lon: 25.8, lat: 58.7 },
  { key: 'latvia', name: 'Latvia', t: D(1934, 5, 15), who: "乌尔马尼斯", lon: 25, lat: 56.9 },
  { key: 'bulgaria', name: 'Bulgaria', t: D(1934, 5, 19), who: "军事政变；随后是鲍里斯三世国王", lon: 25.2, lat: 42.6 },
  { key: 'greece', name: 'Greece', t: D(1936, 8, 4), who: "梅塔克萨斯", lon: 22.2, lat: 39.4 },
  { key: 'romania', name: 'Romania', t: D(1938, 2, 10), who: "卡罗尔二世国王的王室独裁", lon: 25, lat: 45.9 },
  { key: 'czech', name: "捷克斯洛伐克", t: D(1939, 3, 15), who: "被德国占领并瓜分", lon: 16.5, lat: 49.6 },
];
export const SPAIN = { primo: D(1923, 9, 13), republic: D(1931, 4, 14), war: D(1936, 7, 17), franco: D(1939, 4, 1), seed: [-3.7, 42.3] };
export const DICT_STATES = { hungary: ["匈牙利"], italy: ['Italy'], albania: ["阿尔巴尼亚"], poland: ['Poland'], portugal: ["葡萄牙"], lithuania: ['Lithuania'], yugo: YUGO, germany: ['Germany'], austria: ["奥地利"], estonia: ["爱沙尼亚"], latvia: ['Latvia'], bulgaria: ['Bulgaria'], greece: ['Greece'], romania: ['Romania', "摩尔多瓦"], czech: ['Czechia', "斯洛伐克"] };
// the democracies that lasted to 1939
export const STAYED = ['United Kingdom', "爱尔兰", 'France', "比利时", "荷兰", "瑞士", 'Denmark', "挪威", "瑞典", "芬兰"];
export const SOVIET = USSR;
export const dictNow = y => last(DICTS.map(d => ({ ...d })), y);
// the Soviet state in numbers the page quotes (Britannica; estimates)
export const STALIN = { plan1: 1928, collectives: [D(1929, 12, 27), 1937], purge: [1936, 1938], purgeShot: 0.68, gulag1939: 1.3, holodomor: [3.5, 5] };   // millions: shot in 1937–1938 (NKVD records, about 680,000); gulag population about 1.3 million in 1939; Ukrainian famine dead, most estimates

// ---------- 8.7, 8.8 and the cover: the Axis rise and fall in Europe, 1936–1945 ----------
export const AXIS = { a0: D(1936, 3, 1), a1: D(1939, 10, 6), b0: D(1939, 8, 25), b1: D(1945, 5, 9) };
// the cover (peak) runs from the Rhineland to the height of conquest; 8.7 to the outbreak and the partition of Poland; 8.8 the war
export const axisWindow = look => look.pre > 0.5 ? [AXIS.a0, AXIS.a1] : look.war > 0.5 ? [AXIS.b0, AXIS.b1] : look.peak > 0.5 ? [AXIS.a0, AXIS_PEAK] : [AXIS.a0, AXIS.b1];
// the date the map last drew (set by world.js each frame), for the plates, which see only the clock
export const NOW = { axis: AXIS.a0 };
export const axisDate = (c, look = {}) => { const [a, b] = axisWindow(look); return a + (b - a) * arc(frac(c / RUN), 0.03, 0.82, 0.9); };
// unoccupied (Vichy) France, July 1940 to November 1942 (approximate demarcation line)
const VICHY = [[0.2, 47.1], [2.5, 46.9], [6.1, 46.4], [7.7, 43.8], [3.2, 42.4], [-0.2, 42.7], [-0.4, 44.6], [0.1, 46.4]];
// what the Axis held by December 1941 in the Soviet Union, and the 1942 drive to Stalingrad and the Caucasus
const EAST41 = [[20, 60], [30.6, 60.2], [33, 58], [35, 56.6], [36.4, 55.6], [36, 54], [36.2, 52.5], [37.6, 50.6], [39, 48.5], [39.8, 47.1], [38, 45], [33, 44], [28, 45], [20, 45]];
const EAST42 = [[37.6, 50.6], [39.3, 51.8], [41.5, 50], [44.6, 48.8], [46.5, 46], [46.6, 43.3], [44.5, 43], [40, 43.3], [37.5, 44.6], [38, 45], [39.8, 47.1], [39, 48.5]];
const BIALYSTOK = t => t.country === 'Poland' && t.lon > 22.3 && t.lat > 52.6;
const KRESY = t => BIALYSTOK(t) || (t.country === 'Belarus' && t.lon < 27.6) || (t.country === 'Ukraine' && t.lon < 26.4 && t.lat > 48.3);
// the Allied and neutral ground (blue the Allies and the liberated; dark the Soviet Union while it was Germany's partner,
// with what it annexed, and Vichy France): a status from each date, first match wins
export const AXIS_BASE = [
  { name: "英国", where: isIn('United Kingdom'), steps: [[1936, 'blue']] },
  { name: "未被占领的维希法国", where: t => t.country === 'France' && inPoly(VICHY, t.lon, t.lat), steps: [[1936, 'blue'], [D(1940, 6, 22), 'dark'], [D(1944, 8, 20), 'blue']] },
  { name: 'France', where: isIn('France'), steps: [[1936, 'blue']] },
  { name: "法属北非", where: isIn("阿尔及利亚", "摩洛哥", "突尼斯"), steps: [[1936, 'blue'], [D(1940, 6, 22), 'dark'], [D(1942, 11, 8), 'blue']] },
  { name: "波兰东部，1939年9月起归苏联", where: KRESY, steps: [[1936, null], [D(1939, 9, 17), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "苏联", where: t => USSR.includes(t.country), steps: [[1936, 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "波罗的海国家,被苏联吞并", where: t => BALTIC.includes(t.country), steps: [[1936, null], [D(1940, 6, 15), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "比萨拉比亚,被苏联吞并", where: isIn("摩尔多瓦"), steps: [[1936, null], [D(1940, 6, 28), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: 'Poland', where: isIn('Poland'), steps: [[1936, null], [D(1939, 9, 1), 'blue']] },
  { name: "挪威和丹麦", where: isIn("挪威", 'Denmark'), steps: [[1936, null], [D(1940, 4, 9), 'blue']] },
  { name: "低地国家", where: isIn("荷兰", "比利时"), steps: [[1936, null], [D(1940, 5, 10), 'blue']] },
  { name: 'Greece', where: isIn('Greece'), steps: [[1936, null], [D(1940, 10, 28), 'blue']] },
  { name: "南斯拉夫", where: t => YUGO.includes(t.country), steps: [[1936, null], [D(1941, 4, 6), 'blue']] },
  { name: "捷克斯洛伐克", where: isIn('Czechia', "斯洛伐克"), steps: [[1936, null], [D(1945, 1, 1), 'blue']] },
  { name: "意大利，倒戈", where: isIn('Italy'), steps: [[1936, null], [D(1943, 10, 13), 'blue']] },
  { name: "罗马尼亚，倒戈", where: isIn('Romania'), steps: [[1936, null], [D(1944, 8, 23), 'blue']] },
  { name: "保加利亚，倒戈", where: isIn('Bulgaria'), steps: [[1936, null], [D(1944, 9, 9), 'blue']] },
  { name: "阿尔巴尼亚", where: isIn("阿尔巴尼亚"), steps: [[1936, null], [D(1944, 11, 29), 'blue']] },
  { name: "德国和奥地利，被占领", where: isIn('Germany', "奥地利"), steps: [[1936, null], [D(1945, 3, 25), 'blue']] },
];
// Axis rule (red): each region taken from `seed` over `on` and lost over `off` (from `back`, or toward `seed` when
// `inward`). The aggressors' homelands are red from the start. Dates: Britannica, by campaign.
export const AXIS_RULE = [
  { key: 'germany', name: 'Germany', where: isIn('Germany'), on: [1933, 1933], off: [D(1945, 1, 12), D(1945, 5, 8)], seed: [13.4, 52.5], inward: true },
  { key: 'italy-s', name: "意大利南部", where: t => t.country === 'Italy' && t.lat < 41.5, on: [1936, 1936], off: [D(1943, 7, 10), D(1943, 10, 1)], back: [14.5, 37.3] },
  { key: 'italy-c', name: "意大利中部", where: t => t.country === 'Italy' && t.lat < 44, on: [1936, 1936], off: [D(1944, 6, 4), D(1944, 9, 1)], back: [12.5, 41.9] },
  { key: 'italy-n', name: "意大利北部", where: isIn('Italy'), on: [1936, 1936], off: [D(1945, 4, 9), D(1945, 5, 2)], back: [11, 44] },
  { key: 'austria', name: "奥地利", where: isIn("奥地利"), on: [D(1938, 3, 12), D(1938, 3, 13)], seed: [13, 48], off: [D(1945, 3, 29), D(1945, 5, 8)], back: [17, 48] },
  { key: 'sudeten', name: "苏台德地区", where: t => t.country === 'Czechia' && (t.lat > 50.3 || t.lon < 13.7 || (t.lat < 49 && t.lon < 15)), on: [D(1938, 10, 1), D(1938, 10, 10)], seed: [14, 50.6], off: [D(1945, 4, 15), D(1945, 5, 9)], back: [17, 49.5] },
  { key: 'czech', name: "波希米亚、摩拉维亚和斯洛伐克", where: isIn('Czechia', "斯洛伐克"), on: [D(1939, 3, 15), D(1939, 3, 16)], seed: [14.4, 50.1], off: [D(1944, 12, 1), D(1945, 5, 9)], back: [21, 48.7] },
  { key: 'memel', name: "梅梅尔", where: t => t.country === 'Lithuania' && t.lon < 21.6 && t.lat > 55.3, on: [D(1939, 3, 23), D(1939, 3, 24)], seed: [21.1, 55.7], off: [D(1945, 1, 20), D(1945, 1, 28)], back: [22, 55.5] },
  { key: 'albania', name: "阿尔巴尼亚", where: isIn("阿尔巴尼亚"), on: [D(1939, 4, 7), D(1939, 4, 12)], seed: [19.4, 41.3], off: [D(1944, 10, 1), D(1944, 11, 29)], back: [20, 40] },
  { key: 'poland', name: "波兰西部和中部", where: t => t.country === 'Poland' && !BIALYSTOK(t), on: [D(1939, 9, 1), D(1939, 10, 6)], seed: [15.5, 52.5], off: [D(1944, 7, 20), D(1945, 2, 1)], back: [24, 51.5] },
  { key: 'kresy', name: "波兰东部(1939 年 9 月起归苏联)", where: KRESY, on: [D(1941, 6, 22), D(1941, 7, 10)], seed: [23.5, 52], off: [D(1944, 3, 20), D(1944, 7, 28)], back: [28, 50] },
  { key: 'denmark', name: 'Denmark', where: isIn('Denmark'), on: [D(1940, 4, 9), D(1940, 4, 10)], seed: [9.5, 55], off: [D(1945, 5, 4), D(1945, 5, 6)], back: [12, 56] },
  { key: 'norway', name: "挪威", where: isIn("挪威"), on: [D(1940, 4, 9), D(1940, 6, 10)], seed: [10.7, 59.9], off: [D(1945, 5, 7), D(1945, 5, 9)], back: [10.7, 59.9] },
  { key: 'lowc', name: "荷兰和比利时", where: isIn("荷兰", "比利时"), on: [D(1940, 5, 10), D(1940, 5, 28)], seed: [6.2, 50.8], off: [D(1944, 9, 3), D(1945, 5, 5)], back: [3.2, 50.6] },
  { key: 'france', name: "被占领的法国", where: t => t.country === 'France' && !inPoly(VICHY, t.lon, t.lat), on: [D(1940, 5, 13), D(1940, 6, 22)], seed: [4.95, 49.7], off: [D(1944, 6, 6), D(1944, 9, 15)], back: [-0.6, 49.3] },
  { key: 'vichy', name: "维希法国,被占领", where: t => t.country === 'France', on: [D(1942, 11, 11), D(1942, 11, 12)], seed: [3, 46], off: [D(1944, 8, 15), D(1944, 9, 10)], back: [6.5, 43.2] },
  { key: 'tunisia', name: "突尼斯", where: isIn("突尼斯"), on: [D(1942, 11, 9), D(1942, 11, 25)], seed: [10.2, 36.8], off: [D(1943, 3, 20), D(1943, 5, 13)], back: [10, 33] },
  { key: 'hungary', name: "匈牙利", where: isIn("匈牙利"), on: [D(1940, 11, 20), D(1940, 11, 21)], seed: [19, 47.5], off: [D(1944, 10, 1), D(1945, 4, 4)], back: [22, 47] },
  { key: 'romania', name: 'Romania', where: isIn('Romania'), on: [D(1940, 11, 23), D(1940, 11, 24)], seed: [26.1, 44.4], off: [D(1944, 8, 20), D(1944, 9, 5)], back: [28, 47] },
  { key: 'bulgaria', name: 'Bulgaria', where: isIn('Bulgaria'), on: [D(1941, 3, 1), D(1941, 3, 2)], seed: [23.3, 42.7], off: [D(1944, 9, 5), D(1944, 9, 16)], back: [28, 43.5] },
  { key: 'yugo', name: "南斯拉夫", where: t => YUGO.includes(t.country), on: [D(1941, 4, 6), D(1941, 4, 17)], seed: [15, 46], off: [D(1944, 9, 20), D(1945, 5, 15)], back: [22.5, 44] },
  { key: 'greece', name: 'Greece', where: isIn('Greece'), on: [D(1941, 4, 6), D(1941, 6, 1)], seed: [22.5, 41.3], off: [D(1944, 9, 20), D(1944, 11, 4)], back: [23.7, 38] },
  { key: 'crimea', name: "克里米亚", where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4, on: [D(1941, 9, 26), D(1942, 7, 4)], seed: [33.5, 46.1], off: [D(1944, 4, 8), D(1944, 5, 12)], back: [34.5, 46.1] },
  { key: 'baltic', name: "波罗的海国家", where: t => BALTIC.includes(t.country), on: [D(1941, 6, 22), D(1941, 8, 28)], seed: [21.5, 55.5], off: [D(1944, 7, 13), D(1944, 10, 15)], back: [28, 56] },
  { key: 'moldova', name: "比萨拉比亚", where: isIn("摩尔多瓦"), on: [D(1941, 7, 2), D(1941, 7, 26)], seed: [27.5, 47.5], off: [D(1944, 4, 1), D(1944, 8, 24)], back: [30, 47] },
  { key: 'east41w', name: "白俄罗斯和乌克兰西部", where: t => ['Russia', 'Ukraine', 'Belarus'].includes(t.country) && inPoly(EAST41, t.lon, t.lat) && t.lon < 30.6, on: [D(1941, 6, 22), D(1941, 9, 19)], seed: [24, 52], off: [D(1943, 12, 24), D(1944, 7, 28)], back: [31, 51] },
  { key: 'east41e', name: "俄罗斯西部和乌克兰东部", where: t => ['Russia', 'Ukraine', 'Belarus'].includes(t.country) && inPoly(EAST41, t.lon, t.lat), on: [D(1941, 7, 10), D(1941, 12, 5)], seed: [30.5, 52], off: [D(1943, 2, 16), D(1943, 12, 1)], back: [39, 50] },
  { key: 'east42', name: "向斯大林格勒和高加索推进", where: t => ['Russia', 'Ukraine'].includes(t.country) && inPoly(EAST42, t.lon, t.lat), on: [D(1942, 6, 28), D(1942, 9, 13)], seed: [38.5, 49.5], off: [D(1942, 11, 19), D(1943, 3, 1)], back: [45, 48] },
  { key: 'finland', name: "芬兰(与苏联交战)", where: isIn("芬兰"), on: [D(1941, 6, 25), D(1941, 6, 26)], seed: [25, 61], off: [D(1944, 9, 19), D(1944, 9, 20)], back: [30, 62] },
];
// the Axis's greatest extent in Europe: November 1942 (the front at Stalingrad and in the Caucasus; Vichy occupied)
export const AXIS_PEAK = D(1942, 11, 19);   // the day the Soviet counteroffensive at Stalingrad began
export const AXIS_PINS = [
  { key: 'rhine', name: "莱茵兰", t: D(1936, 3, 7), lon: 7.0, lat: 50.6, pal: 'red', what: "希特勒在莱茵兰重新武装" },
  { key: 'guernica', name: "格尔尼卡", t: D(1937, 4, 26), lon: -2.68, lat: 43.31, pal: 'ink', what: "德国和意大利轰炸机为佛朗哥摧毁该镇" },
  { key: 'munich', name: "慕尼黑", t: D(1938, 9, 30), lon: 11.6, lat: 48.1, pal: 'ink', what: "《慕尼黑协定》：苏台德地区归德国" },
  { key: 'pact', name: "莫斯科", t: D(1939, 8, 23), lon: 37.6, lat: 55.75, pal: 'dark', what: "《苏德互不侵犯条约》" },
  { key: 'dunkirk', name: "敦刻尔克", t: D(1940, 5, 26), lon: 2.37, lat: 51.03, pal: 'blue', what: "约 338,000 名盟军士兵撤往英国" },
  { key: 'london', name: "伦敦", t: D(1940, 9, 7), lon: -0.13, lat: 51.5, pal: 'blue', what: "伦敦大轰炸（1940年9月–1941年5月）" },
  { key: 'stalingrad', name: "斯大林格勒", t: D(1943, 2, 2), lon: 44.5, lat: 48.7, pal: 'blue', what: "德国第六集团军投降" },
  { key: 'kursk', name: "库尔斯克", t: D(1943, 7, 5), lon: 36.2, lat: 51.7, pal: 'blue', what: "德国在东线的最后一次攻势失败" },
  { key: 'normandy', name: "诺曼底", t: D(1944, 6, 6), lon: -0.6, lat: 49.3, pal: 'blue', what: "诺曼底登陆日:盟军在法国登陆" },
  { key: 'berlin', name: "柏林", t: D(1945, 4, 16), lon: 13.4, lat: 52.5, pal: 'blue', what: "苏军攻占柏林；希特勒自杀（4月30日）" },
];
export const AXIS_EVENTS = [
  ...AXIS_PINS.map(p => ({ t: p.t, text: p.what })),
  { t: D(1935, 10, 3), text: "意大利入侵埃塞俄比亚;国联的制裁失败" },
  { t: D(1936, 7, 17), text: "西班牙内战爆发；德国和意大利支持佛朗哥" },
  { t: D(1936, 10, 25), text: "罗马-柏林轴心" },
  { t: D(1938, 3, 12), text: "德国吞并奥地利(德奥合并)" },
  { t: D(1939, 3, 15), text: "德国占领布拉格：《慕尼黑协定》被撕毁" },
  { t: D(1939, 3, 31), text: "英国和法国保证波兰的安全" },
  { t: D(1939, 4, 7), text: "意大利入侵阿尔巴尼亚" },
  { t: D(1939, 9, 1), text: "德国入侵波兰;英国和法国宣战(9 月 3 日)" },
  { t: D(1939, 9, 17), text: "苏联入侵波兰东部" },
  { t: D(1940, 4, 9), text: "德国入侵丹麦和挪威" },
  { t: D(1940, 5, 10), text: "德国进攻低地国家和法国；丘吉尔出任首相" },
  { t: D(1940, 6, 22), text: "法国签署停战协定;维希政府统治南部" },
  { t: D(1940, 7, 10), text: "不列颠之战开始" },
  { t: D(1941, 4, 6), text: "德国入侵南斯拉夫和希腊" },
  { t: D(1941, 6, 22), text: "巴巴罗萨行动:德国入侵苏联" },
  { t: D(1941, 12, 5), text: "苏军在莫斯科城下反攻" },
  { t: D(1941, 12, 11), text: "德国对美国宣战" },
  { t: D(1942, 11, 8), text: "盟军在北非登陆；德国占领维希法国" },
  { t: D(1943, 7, 10), text: "盟军在西西里登陆" },
  { t: D(1943, 9, 8), text: "意大利投降；德国占领北部" },
  { t: D(1944, 6, 22), text: "巴格拉季昂行动摧毁了德国中央集团军群" },
  { t: D(1944, 8, 25), text: "巴黎解放" },
  { t: D(1945, 5, 8), text: "德国无条件投降" },
].sort((a, b) => a.t - b.t);
export const axisEvent = t => last(AXIS_EVENTS, t);
// the war's toll, rounded; every figure is an estimate and the ranges are wide (Britannica; USHMM; Our World in Data)
export const WW2 = { dead: [70, 85], ussr: [24, 27], germany: [6.6, 8.8], poland: [5.6, 5.8], yugo: [1.0, 1.7], uk: [0.45, 0.45], france: [0.55, 0.6], italy: [0.45, 0.5], dunkirk: 338000, blitz: 43000 };   // millions; Dunkirk men; Blitz dead (about 43,000 civilians)

// ---------- 8.9 the Holocaust, 1933–1945 (the European map, centre and east) ----------
export const HOLO = { y0: D(1933, 1, 1), y1: D(1945, 5, 9) };
export const holoYear = c => HOLO.y0 + (HOLO.y1 - HOLO.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
// the five killing centers in occupied Poland, with the USHMM's estimates of the Jews murdered in each; when the
// killing began. (USHMM: about 2.7 million Jews were murdered at the killing centers.)
export const CENTERS = [
  { key: 'chelmno', name: "海乌姆诺", t: D(1941, 12, 8), when: "1941年12月", lon: 18.73, lat: 52.15, n: "至少 152,000 人" },
  { key: 'belzec', name: "贝乌热茨", t: D(1942, 3, 17), when: "1942年3月", lon: 23.46, lat: 50.37, n: "约 435,000 人" },
  { key: 'sobibor', name: "索比堡", t: D(1942, 5, 1), when: "1942年5月", lon: 23.59, lat: 51.45, n: "至少 167,000 人" },
  { key: 'treblinka', name: "特雷布林卡", t: D(1942, 7, 23), when: "1942年7月", lon: 22.05, lat: 52.63, n: "约 925,000 人" },
  { key: 'auschwitz', name: "奥斯维辛-比克瑙", t: D(1942, 3, 1), when: "1942年初", lon: 19.18, lat: 50.03, n: "约 1 百万人" },
];
export const CENTERS_TOTAL = 2.7;   // million (USHMM)
// the steps the page traces, and where they happened (USHMM; Britannica)
export const HOLO_PINS = [
  { key: 'nuremberg', name: "纽伦堡", t: D(1935, 9, 15), lon: 11.08, lat: 49.45, pal: 'ink', what: "《纽伦堡法》剥夺犹太人的公民权" },
  { key: 'vienna', name: "维也纳", t: D(1938, 11, 9), lon: 16.37, lat: 48.21, pal: 'ink', what: "水晶之夜：德国和奥地利各地的犹太会堂被焚毁" },
  { key: 'lodz', name: "罗兹", t: D(1940, 4, 30), lon: 19.46, lat: 51.76, pal: 'ink', what: "罗兹隔都被封闭" },
  { key: 'warsaw', name: "华沙", t: D(1940, 11, 15), lon: 21.0, lat: 52.23, pal: 'ink', what: "华沙隔都被封闭；1943年4月隔都起义" },
  { key: 'babyn', name: "娘子谷", t: D(1941, 9, 29), lon: 30.45, lat: 50.47, pal: 'ink', what: "德国部队在两天内枪杀基辅的 33,771 名犹太人" },
  { key: 'wannsee', name: "万湖", t: D(1942, 1, 20), lon: 13.17, lat: 52.43, pal: 'ink', what: "官员们协调“最终解决方案”" },
  { key: 'copenhagen', name: "哥本哈根", t: D(1943, 10, 1), lon: 12.57, lat: 55.68, pal: 'blue', what: "丹麦人用船把约 7,200 名犹太人送往瑞典避难" },
];
export const HOLO_EVENTS = [
  { t: D(1933, 1, 30), text: "希特勒出任总理" },
  { t: D(1933, 4, 1), text: "全国抵制犹太人商店；犹太人被清除出公务员队伍" },
  { t: D(1935, 9, 15), text: "《纽伦堡法》" },
  { t: D(1938, 11, 9), text: "水晶之夜；约 30,000 名犹太男子被送入集中营" },
  { t: D(1939, 9, 1), text: "德国入侵波兰：约 2 百万犹太人落入德国统治之下" },
  { t: D(1939, 10, 1), text: "“T4行动”：开始杀害残疾人" },
  { t: D(1940, 4, 30), text: "罗兹隔都被封闭" },
  { t: D(1940, 11, 15), text: "华沙隔都被封闭" },
  { t: D(1941, 6, 22), text: "入侵苏联：别动队在前线后方枪杀犹太人" },
  { t: D(1941, 9, 29), text: "娘子谷" },
  { t: D(1941, 12, 8), text: "海乌姆诺开始使用毒气杀人" },
  { t: D(1942, 1, 20), text: "万湖会议" },
  { t: D(1942, 3, 17), text: "莱因哈德行动：贝乌热茨，随后是索比堡和特雷布林卡" },
  { t: D(1942, 7, 22), text: "开始把犹太人从华沙隔都遣送到特雷布林卡" },
  { t: D(1943, 4, 19), text: "华沙隔都起义" },
  { t: D(1943, 10, 1), text: "营救丹麦的犹太人" },
  { t: D(1944, 5, 15), text: "约 437,000 名犹太人从匈牙利被遣送，大多送往奥斯维辛" },
  { t: D(1944, 7, 23), text: "苏军抵达马伊达内克" },
  { t: D(1945, 1, 27), text: "苏军解放奥斯维辛" },
  { t: D(1945, 4, 15), text: "英军进入贝尔根-贝尔森" },
  { t: D(1945, 5, 8), text: "德国投降" },
];
export const holoEvent = t => last(HOLO_EVENTS, t);
// the Holocaust's toll (USHMM): about 6 million Jews, about two of every three of the 9 million Jews of prewar Europe;
// the Nazis' other victims, estimates (millions)
export const HOLOCAUST = { jews: 6, prewar: 9, roma: [0.25, 0.5], disabled: 0.25, sovietPOW: 3, poles: 1.8, hungary: 437000, danes: 7200, babyn: 33771 };

// ---------- 8.10 the new physics, the arts, and women's lives, 1895–1950 (a timeline) ----------
export const TL = { from: 1895, to: 1950 };
export const tlYear = c => TL.from + (TL.to - TL.from) * arc(frac(c / RUN), 0.04, 0.8, 0.9);
// row 0 science (red), 1 thought and the arts (blue), 2 society (dark) (Britannica)
export const CULTURE = [
  { row: 0, y: 1900, name: "普朗克：能量以量子形式存在" },
  { row: 0, y: 1905, name: "爱因斯坦：狭义相对论" },
  { row: 0, y: 1911, name: "卢瑟福：原子核" },
  { row: 0, y: 1913, name: "玻尔的原子模型" },
  { row: 0, y: 1915, name: "爱因斯坦：广义相对论" },
  { row: 0, y: 1926, name: "薛定谔的波动方程" },
  { row: 0, y: 1927, name: "海森堡：不确定性原理" },
  { row: 0, y: 1938, name: "哈恩和施特拉斯曼使铀原子核裂变" },
  { row: 0, y: 1942, name: "费米的反应堆：第一次链式反应" },
  { row: 0, y: 1945, name: "原子弹" },
  { row: 1, y: 1900, name: "弗洛伊德，《梦的解析》" },
  { row: 1, y: 1907, name: "毕加索，《亚维农少女》：立体主义" },
  { row: 1, y: 1916, name: "达达主义，苏黎世伏尔泰酒馆" },
  { row: 1, y: 1919, name: "魏玛的包豪斯" },
  { row: 1, y: 1922, name: "乔伊斯的《尤利西斯》；艾略特的《荒原》" },
  { row: 1, y: 1924, name: "布勒东的《超现实主义宣言》" },
  { row: 1, y: 1929, name: "雷马克，《西线无战事》" },
  { row: 1, y: 1937, name: "毕加索，《格尔尼卡》" },
  { row: 1, y: 1943, name: "萨特，《存在与虚无》" },
  { row: 2, y: 1906, name: "芬兰：妇女获得选举权，欧洲首例" },
  { row: 2, y: 1913, name: "挪威：妇女获得选举权" },
  { row: 2, y: 1918, name: "英国（30岁以上妇女）、德国：妇女获得选举权" },
  { row: 2, y: 1928, name: "英国：妇女获得平等的选举权" },
  { row: 2, y: 1944, name: "法国：妇女赢得选举权" },
];
export const ROWS = ['science', "思想与艺术", "妇女与社会"];
export const cultureNow = (y, row) => { let e = null; for (const x of CULTURE) if (x.row === row && x.y <= y + 1e-6) e = x; return e; };
// women's work in the First World War (Britannica; Imperial War Museums): Britain's munitions workers
export const WOMEN = { munitions: "近百万" };

// ---------- 8.11 one conflict causing the next: the chain, built a link at a time ----------
// col: column left to right; kind: war (red), economic (blue), political (dark), result (paper)
export const CHAIN = [
  { key: 'imperial', name: "帝国间的争夺", col: 0, row: 0, kind: 'political' },
  { key: 'alliances', name: "同盟体系", col: 0, row: 1, kind: 'political' },
  { key: 'militarism', name: "军国主义与战争计划", col: 0, row: 2, kind: 'political' },
  { key: 'nationalism', name: 'nationalism', col: 0, row: 3, kind: 'political' },
  { key: 'ww1', name: "第一次世界大战", col: 1, row: 1.5, kind: 'war' },
  { key: 'russia', name: "俄国革命", col: 2, row: 0, kind: 'political' },
  { key: 'versailles', name: "凡尔赛安排", col: 2, row: 1.5, kind: 'political' },
  { key: 'debts', name: "战争债务与赔款", col: 2, row: 3, kind: 'economic' },
  { key: 'appease', name: "绥靖政策", col: 3, row: 0, kind: 'political' },
  { key: 'fascism', name: "法西斯主义与纳粹主义", col: 3, row: 1.5, kind: 'political' },
  { key: 'depression', name: "大萧条", col: 3, row: 3, kind: 'economic' },
  { key: 'ww2', name: "第二次世界大战", col: 4, row: 1.5, kind: 'war' },
  { key: 'holocaust', name: "大屠杀", col: 5, row: 0.5, kind: 'result' },
  { key: 'coldwar', name: "分裂的欧洲", col: 5, row: 2.5, kind: 'result' },
];
export const LINKS = [
  ['imperial', 'ww1'], ['alliances', 'ww1'], ['militarism', 'ww1'], ['nationalism', 'ww1'],
  ['ww1', 'russia'], ['ww1', 'versailles'], ['ww1', 'debts'],
  ['russia', 'appease'], ['versailles', 'appease'], ['russia', 'fascism'], ['versailles', 'fascism'], ['debts', 'depression'],
  ['depression', 'fascism'], ['fascism', 'ww2'], ['appease', 'ww2'], ['ww2', 'holocaust'], ['ww2', 'coldwar'],
];
const STEP = 0.045;   // each link grows in its own slot; the chain stands by 0.82, then sinks away (0.9–0.98)
export const linkU = (c, i) => { const u = frac(c / RUN), s = 0.04 + STEP * i; return smooth(s, s + 0.05, u) * (1 - smooth(0.9, 0.98, u)); };
// a box stands from the start (a first cause) or rises as the first arrow into it arrives
export const nodeU = (c, key) => { const i = LINKS.findIndex(l => l[1] === key), u = frac(c / RUN), s = i < 0 ? 0.01 : 0.04 + STEP * i + 0.045; return smooth(s, s + 0.03, u) * (1 - smooth(0.9, 0.98, u)); };
export const linkNow = c => { const u = frac(c / RUN); let k = -1; LINKS.forEach((_, i) => { if (u >= 0.04 + STEP * i) k = i; }); return k; };
export const nodeOf = key => CHAIN.find(n => n.key === key);
