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
const MONTHS = ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"];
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
const AH_LANDS = ["奧地利", "匈牙利", 'Czechia', "斯洛伐克", "斯洛維尼亞", 'Croatia', "波士尼亞與赫塞哥維納"];
const RU_LANDS = ['Russia', "芬蘭", "愛沙尼亞", 'Latvia', 'Lithuania', 'Belarus', 'Ukraine', "摩爾多瓦", "喬治亞", "亞美尼亞", "亞塞拜然", "哈薩克"];
const YUGO = ["斯洛維尼亞", 'Croatia', "波士尼亞與赫塞哥維納", 'Serbia', 'Montenegro', 'Kosovo', 'Macedonia'];
const BALTIC = ["愛沙尼亞", 'Latvia', 'Lithuania'];
const USSR = ['Russia', 'Ukraine', 'Belarus', "哈薩克", "喬治亞", "亞美尼亞", "亞塞拜然"];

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
  if (["敘利亞", "伊拉克", "約旦", "黎巴嫩"].includes(c)) return 'ot';
  if (c === 'Greece') return lon > 24.6 && lat > 40.75 && lat < 41.8 ? 'bg' : 'gr';
  if (c === 'Bulgaria') return lat > 43.4 && lon > 26.8 ? 'ro' : 'bg';
  if (RU_LANDS.includes(c)) return 'ru';
  if (['United Kingdom', "愛爾蘭"].includes(c)) return 'uk';
  return { Belgium: 'be', Portugal: 'pt' }[c] || null;
}
// each state's course: [date, side, level] (red: the Central Powers' bloc; blue: the Entente's; 0.4 allied in peace,
// 1 at war). Italy, in the Triple Alliance, stays out in 1914 and joins the Allies in 1915; Russia leaves in 1918. The
// defeated stay red to the armistice, so the end of the run shows both blocs.
export const SIDES = {
  de: { name: 'Germany', cap: [13.4, 52.5], steps: [[1914, 'red', 0.4], [D(1914, 8, 1), 'red', 1]] },
  ah: { name: "奧匈帝國", cap: [16.4, 48.2], steps: [[1914, 'red', 0.4], [D(1914, 7, 28), 'red', 1]] },
  it: { name: 'Italy', cap: [12.5, 41.9], steps: [[1914, 'red', 0.4], [D(1914, 8, 3), null, 0], [D(1915, 5, 23), 'blue', 1]] },
  ot: { name: "鄂圖曼帝國", cap: [28.97, 41.0], steps: [[D(1914, 8, 2), 'red', 0.4], [D(1914, 10, 29), 'red', 1]] },
  bg: { name: 'Bulgaria', cap: [23.3, 42.7], steps: [[D(1915, 10, 14), 'red', 1]] },
  fr: { name: 'France', cap: [2.35, 48.86], steps: [[1914, 'blue', 0.4], [D(1914, 8, 3), 'blue', 1]] },
  ru: { name: 'Russia', cap: [30.3, 59.9], steps: [[1914, 'blue', 0.4], [D(1914, 8, 1), 'blue', 1], [D(1918, 3, 3), null, 0]] },
  uk: { name: "英國", cap: [-0.13, 51.5], steps: [[1914, 'blue', 0.4], [D(1914, 8, 4), 'blue', 1]] },
  rs: { name: 'Serbia', cap: [20.46, 44.8], steps: [[D(1914, 7, 28), 'blue', 1]] },
  me: { name: 'Montenegro', cap: [18.9, 42.4], steps: [[D(1914, 8, 6), 'blue', 1]] },
  be: { name: "比利時", cap: [4.35, 50.85], steps: [[D(1914, 8, 4), 'blue', 1]] },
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
  { year: 1879, name: "德奧同盟", who: "德國與奧匈帝國" },
  { year: 1882, name: "三方同盟", who: "義大利加入德國與奧匈帝國" },
  { year: 1894, name: "法俄同盟", who: "法國與俄羅斯" },
  { year: 1904, name: "英法協約", who: "英國與法國解決殖民地爭端" },
  { year: 1907, name: "英俄協約", who: "完成三國協約" },
];
export const FRONT_EVENTS = [
  { t: D(1914, 6, 28), text: "斐迪南大公在塞拉耶佛遇刺" },
  { t: D(1914, 7, 5), text: "德國承諾支持奧匈帝國（「空白支票」）" },
  { t: D(1914, 7, 23), text: "奧匈帝國向塞爾維亞發出最後通牒" },
  { t: D(1914, 7, 28), text: "奧匈帝國向塞爾維亞宣戰" },
  { t: D(1914, 7, 30), text: "俄國下令總動員" },
  { t: D(1914, 8, 1), text: "德國向俄國宣戰" },
  { t: D(1914, 8, 3), text: "德國向法國宣戰；義大利保持中立" },
  { t: D(1914, 8, 4), text: "德國入侵比利時；英國向德國宣戰" },
  { t: D(1914, 8, 26), text: "坦能堡：德國在東普魯士殲滅一支俄軍" },
  { t: D(1914, 9, 6), text: "第一次馬恩河戰役阻止德軍逼近巴黎" },
  { t: D(1914, 10, 29), text: "鄂圖曼帝國參戰" },
  { t: D(1914, 11, 22), text: "戰壕從英吉利海峽延伸到瑞士" },
  { t: D(1915, 4, 22), text: "德國在伊珀爾釋放氯氣" },
  { t: D(1915, 4, 25), text: "協約國在加里波利登陸（至 1916 年 1 月）" },
  { t: D(1915, 5, 23), text: "義大利向奧匈帝國宣戰" },
  { t: D(1915, 10, 14), text: "保加利亞加入同盟國" },
  { t: D(1916, 2, 21), text: "凡爾登（至 1916 年 12 月）" },
  { t: D(1916, 4, 24), text: "都柏林的復活節起義" },
  { t: D(1916, 7, 1), text: "索姆河戰役（至 1916 年 11 月）" },
  { t: D(1916, 8, 27), text: "羅馬尼亞加入協約國" },
  { t: D(1917, 3, 15), text: "尼古拉二世退位" },
  { t: D(1917, 4, 6), text: "美國向德國宣戰" },
  { t: D(1917, 5, 1), text: "兵變在法國軍隊中蔓延" },
  { t: D(1917, 10, 24), text: "卡波雷托：義大利戰線崩潰" },
  { t: D(1917, 11, 7), text: "布爾什維克在俄國掌權" },
  { t: D(1918, 3, 3), text: "《布列斯特-立陶夫斯克條約》:俄國退出戰爭" },
  { t: D(1918, 3, 21), text: "德國春季攻勢：戰線再度移動" },
  { t: D(1918, 7, 15), text: "第二次馬恩河戰役：德軍最後一次進攻失敗" },
  { t: D(1918, 8, 8), text: "亞眠：協約國的百日攻勢開始" },
  { t: D(1918, 9, 29), text: "保加利亞簽署停戰協定" },
  { t: D(1918, 11, 3), text: "奧匈帝國簽署停戰協定；水兵在基爾兵變" },
  { t: D(1918, 11, 9), text: "威廉二世退位；德意志共和國宣告成立" },
  { t: D(1918, 11, 11), text: "停戰" },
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
  { key: 'marne', name: "馬恩河", t: D(1914, 9, 6), lon: 3.3, lat: 48.95 },
  { key: 'gallipoli', name: "加利波利", t: D(1915, 4, 25), end: D(1916, 1, 9), lon: 26.3, lat: 40.2 },
  { key: 'verdun', name: "凡爾登", t: D(1916, 2, 21), lon: 5.39, lat: 49.16 },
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
  { name: "大英帝國", mob: 8904467, killed: 908371 },
  { name: "奧匈帝國", mob: 7800000, killed: 1200000 },
  { name: 'Italy', mob: 5615000, killed: 650000 },
  { name: "美國", mob: 4355000, killed: 116516 },
  { name: "鄂圖曼帝國", mob: 2850000, killed: 325000 },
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
  { key: 'mg', name: "機關槍", text: "機關槍、鐵絲網與火砲使防守方占優勢" },
  { key: 'gas', name: "毒氣", text: "氯氣，1915 年 4 月 22 日德國首次在伊珀爾釋放" },
  { key: 'tank', name: 'tank', text: "坦克，1916 年 9 月 15 日首次在弗萊爾–古瑟萊特（索姆河）投入戰鬥" },
];
export const trenchPhase = c => { const u = frac(c / RUN); return u >= TRENCH.tank[0] + 0.04 && u < TRENCH.tank[1] ? WEAPONS[2] : u >= TRENCH.gas[0] && u < TRENCH.gas[1] ? WEAPONS[1] : WEAPONS[0]; };
// the battles the page's table gives (Britannica; casualties are killed, wounded, missing and captured, rounded)
export const BATTLES = [
  { name: "凡爾登", when: "1916 年 2 月至 12 月", cas: "法德雙方合計約 700,000 人" },
  { name: "索姆河", when: "1916 年 7 月至 11 月", cas: "雙方合計超過 1 百萬人" },
  { name: "索姆河戰役，第一天", when: "1916 年 7 月 1 日", cas: "英軍約 57,000 人（其中約 19,000 人陣亡）" },
  { name: "帕森達勒（第三次伊珀爾戰役）", when: "1917 年 7 月至 11 月", cas: "雙方合計約 500,000 人（估計不一）" },
];

// ---------- 8.3 the Russian Revolution and civil war, 1917–1921 (the European map, east) ----------
export const RUSSIA = { y0: D(1917, 3, 1), y1: D(1921, 4, 1) };
export const russiaYear = c => RUSSIA.y0 + (RUSSIA.y1 - RUSSIA.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
export const R17 = { feb: D(1917, 3, 8), abdic: D(1917, 3, 15), oct: D(1917, 11, 7), brest: D(1918, 3, 3), armistice: D(1918, 11, 11), nep: D(1921, 3, 21), kronstadt: D(1921, 3, 1), riga: D(1921, 3, 18), ussr: D(1922, 12, 30), lenin: D(1924, 1, 21) };
// who held each region, step by step: red the Bolsheviks; blue the Whites and the Allied interventions; dark the
// Central Powers' occupation; base the Provisional Government (1917) and the new independent states. First match wins.
// Approximate: the civil war's fronts moved constantly; these are the main swings.
export const RU_REGIONS = [
  { key: 'finland', name: "芬蘭", where: isIn("芬蘭"), steps: [[1917, 'base'], [D(1917, 12, 6), 'base']] },
  { key: 'baltic-w', name: "立陶宛與庫爾蘭", where: t => t.country === 'Lithuania' || (t.country === 'Latvia' && t.lon < 24.3), steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'baltic-e', name: "利沃尼亞與愛沙尼亞", where: isIn('Latvia', "愛沙尼亞"), steps: [[1917, 'base'], [D(1918, 2, 25), 'dark'], [R17.armistice, 'base']] },
  { key: 'poland', name: 'Poland', where: t => t.country === 'Poland' && !(t.lon > 21.5 && t.lat > 51), steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'poland-e', name: "波蘭東部", where: isIn('Poland'), steps: [[1917, 'dark'], [R17.armistice, 'base'], [D(1920, 7, 25), 'red'], [D(1920, 8, 25), 'base']] },
  { key: 'belarus-w', name: "白俄羅斯西部", where: t => t.country === 'Belarus' && t.lon < 28.6, steps: [[1917, 'base'], [R17.oct, 'red'], [R17.brest, 'dark'], [D(1918, 12, 15), 'red'], [D(1919, 8, 8), 'base'], [D(1920, 7, 11), 'red'], [D(1920, 10, 12), 'base']] },
  { key: 'belarus', name: "白俄羅斯東部", where: isIn('Belarus'), steps: [[1917, 'base'], [R17.oct, 'red'], [R17.brest, 'dark'], [D(1918, 12, 15), 'red']] },
  { key: 'crimea', name: "克里米亞", where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4, steps: [[1917, 'base'], [R17.brest, 'dark'], [R17.armistice, 'blue'], [D(1920, 11, 16), 'red']] },
  { key: 'ukraine-se', name: "烏克蘭南部與東部", where: t => t.country === 'Ukraine' && (t.lon > 33 || t.lat < 47.5), steps: [[1917, 'base'], [D(1918, 1, 20), 'red'], [R17.brest, 'dark'], [D(1919, 2, 5), 'red'], [D(1919, 6, 25), 'blue'], [D(1920, 1, 5), 'red']] },
  { key: 'ukraine-w', name: "烏克蘭西部", where: t => t.country === 'Ukraine' && t.lon < 26.4, steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'ukraine', name: 'Ukraine', where: isIn('Ukraine'), steps: [[1917, 'base'], [D(1918, 2, 8), 'red'], [R17.brest, 'dark'], [D(1919, 2, 5), 'red'], [D(1919, 8, 31), 'blue'], [D(1919, 12, 16), 'red'], [D(1920, 5, 7), 'base'], [D(1920, 6, 12), 'red']] },
  { key: 'north', name: "北方（阿爾漢格爾斯克）", where: t => t.country === 'Russia' && t.lat > 61.5 && t.lon > 33, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1918, 8, 2), 'blue'], [D(1920, 2, 21), 'red']] },
  { key: 'yudenich', name: "通往彼得格勒的各條進路", where: t => t.country === 'Russia' && t.lon < 30.8 && t.lat > 57.6 && t.lat < 59.8, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1919, 10, 12), 'blue'], [D(1919, 11, 14), 'red']] },
  { key: 'moscow-drive', name: "鄧尼金進攻莫斯科", where: t => t.country === 'Russia' && t.lat >= 51.4 && t.lat < 53.2 && t.lon > 34 && t.lon < 41, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1919, 9, 20), 'blue'], [D(1919, 11, 15), 'red']] },
  { key: 'south', name: "頓河與庫班", where: t => (t.country === 'Russia' && t.lat < 51.4 && t.lon > 36) || ["喬治亞", "亞美尼亞", "亞塞拜然"].includes(t.country), steps: [[1917, 'base'], [D(1918, 1, 1), 'blue'], [D(1920, 3, 27), 'red']] },
  { key: 'russia', name: "蘇維埃俄國", where: t => t.country === 'Russia' && !(t.lon < 23 && t.lat < 56), steps: [[1917, 'base'], [R17.oct, 'red']] },
];
export const RU_PINS = [
  { key: 'petrograd', name: "彼得格勒", t: R17.feb, lon: 30.3, lat: 59.9, pal: 'red', what: "二月革命與十月革命（1917 年）" },
  { key: 'brest', name: "布列斯特–立陶夫斯克", t: R17.brest, lon: 23.7, lat: 52.1, pal: 'dark', what: "俄國與同盟國媾和（1918 年 3 月 3 日）" },
  { key: 'moscow', name: "莫斯科", t: D(1918, 3, 12), lon: 37.6, lat: 55.75, pal: 'red', what: "1918 年 3 月起的布爾什維克首都" },
  { key: 'archangel', name: "向阿爾漢格爾斯克推進", t: D(1918, 8, 2), lon: 40.5, lat: 63.4, pal: 'blue', what: "英、法、美軍登陸（1918 年 8 月）" },
  { key: 'odessa', name: "敖德薩", t: D(1918, 12, 18), lon: 30.7, lat: 46.5, pal: 'blue', what: "法軍登陸（1918 年 12 月至 1919 年 4 月）" },
  { key: 'warsaw', name: "華沙", t: D(1920, 8, 13), lon: 21.0, lat: 52.2, pal: 'ink', what: "波蘭阻止紅軍（1920 年 8 月）" },
  { key: 'kronstadt', name: "喀琅施塔得", t: R17.kronstadt, lon: 29.77, lat: 60.0, pal: 'ink', what: "水兵叛變，遭到鎮壓（1921 年 3 月）" },
];
export const RU_EVENTS = [
  { t: R17.feb, text: "彼得格勒：麵包暴動、罷工、駐軍兵變" },
  { t: D(1917, 3, 12), text: "彼得格勒蘇維埃與臨時政府都宣稱掌權" },
  { t: R17.abdic, text: "尼古拉二世退位" },
  { t: D(1917, 4, 16), text: "列寧歸來：《四月提綱》" },
  { t: D(1917, 7, 1), text: "臨時政府的攻勢失敗" },
  { t: D(1917, 9, 9), text: "科爾尼洛夫企圖政變；布爾什維克武裝起來" },
  { t: R17.oct, text: "布爾什維克奪取政權（十月革命）" },
  { t: D(1917, 12, 20), text: "契卡，即祕密警察，成立" },
  { t: D(1918, 1, 19), text: "布爾什維克關閉經選舉產生的制憲會議" },
  { t: R17.brest, text: "《布列斯特–立陶夫斯克條約》：俄國放棄波蘭、波羅的海地區、烏克蘭" },
  { t: D(1918, 7, 17), text: "沙皇及其家人在葉卡捷琳堡被槍決" },
  { t: D(1918, 8, 2), text: "協約國軍隊在阿爾漢格爾斯克登陸" },
  { t: R17.armistice, text: "德國戰敗：布列斯特–立陶夫斯克條約作廢；新國家興起" },
  { t: D(1919, 2, 5), text: "紅軍攻占基輔" },
  { t: D(1919, 7, 3), text: "鄧尼金命令他的白軍向莫斯科進軍" },
  { t: D(1919, 10, 14), text: "鄧尼金的白軍攻占奧廖爾，距莫斯科不到 400 km" },
  { t: D(1919, 10, 21), text: "尤登尼奇抵達彼得格勒近郊" },
  { t: D(1920, 5, 7), text: "波蘭軍隊攻占基輔" },
  { t: D(1920, 8, 13), text: "華沙戰役擊退紅軍" },
  { t: D(1920, 11, 16), text: "弗蘭格爾最後的白軍撤出克里米亞" },
  { t: R17.kronstadt, text: "喀琅施塔得水兵叛變" },
  { t: R17.riga, text: "與波蘭簽訂《里加和約》；新經濟政策（3 月 21 日）" },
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
  { key: 'versailles', name: "凡爾賽", with: 'Germany', t: D(1919, 6, 28) },
  { key: 'stgermain', name: "聖日耳曼", with: "奧地利", t: D(1919, 9, 10) },
  { key: 'neuilly', name: "訥伊", with: 'Bulgaria', t: D(1919, 11, 27) },
  { key: 'trianon', name: "特里亞農", with: "匈牙利", t: D(1920, 6, 4) },
  { key: 'sevres', name: "色佛爾", with: "鄂圖曼帝國（從未批准）", t: D(1920, 8, 10) },
  { key: 'lausanne', name: "洛桑", with: "土耳其（取代色佛爾條約）", t: D(1923, 7, 24) },
];
const T = Object.fromEntries(TREATIES.map(x => [x.key, x.t]));
// each region's steps: blue a new (successor) state; red land taken from the defeated (by a neighbour, a plebiscite,
// the League, or as a mandate); dark the defeated states; first match wins (Britannica, by treaty)
export const PEACE_REGIONS = [
  { key: 'alsace', name: "亞爾薩斯–洛林，歸法國", where: t => t.country === 'France' && t.lon > 5.9 && t.lat > 47.4 && t.lat < 49.6, steps: [[1918, null], [D(1918, 11, 22), 'red']] },
  { key: 'schleswig', name: "北什列斯威，經公民投票歸丹麥", where: t => t.country === 'Denmark' && t.lat < 55.5 && t.lon < 10, steps: [[1918, null], [D(1920, 2, 10), 'red']] },
  { key: 'silesia', name: "上西利西亞東部，歸波蘭", where: t => t.country === 'Poland' && t.lat < 50.8 && t.lon > 18 && t.lon < 19.2, steps: [[1918, null], [D(1922, 6, 20), 'red']] },
  { key: 'corridor', name: "波森與西普魯士（「波蘭走廊」），歸波蘭", where: t => t.country === 'Poland' && polity1914(t) === 'de', steps: [[1918, null], [T.versailles, 'red']] },
  { key: 'memel', name: "梅梅爾，由國際聯盟管理，1923 年被立陶宛奪取", where: t => t.country === 'Lithuania' && t.lon < 21.6 && t.lat > 55.3, steps: [[1918, null], [D(1920, 2, 15), 'red']] },
  { key: 'saar', name: "薩爾，由國際聯盟管理至 1935 年", where: t => t.country === 'Germany' && t.lon < 7.4 && t.lat < 49.65 && t.lat > 49.1, steps: [[1918, 'dark'], [D(1920, 1, 10), 'red']] },
  { key: 'rhineland', name: "萊茵蘭，非軍事化並被占領", where: t => t.country === 'Germany' && t.lon < 7.9 && t.lat > 49.0 && t.lat < 51.8, steps: [[1918, 'dark'], [D(1918, 12, 1), 'base']] },
  { key: 'germany', name: "德國（威瑪共和國）", where: isIn('Germany'), steps: [[1918, 'dark']] },
  { key: 'tyrol', name: "南蒂羅爾、的里雅斯特與伊斯特拉，歸義大利", where: t => t.country === 'Italy' && polity1914(t) === 'ah', steps: [[1918, null], [T.stgermain, 'red']] },
  { key: 'istria', name: "伊斯特拉，歸義大利", where: t => t.country === 'Croatia' && t.lon < 14.3 && t.lat < 45.5, steps: [[1918, null], [T.stgermain, 'red']] },
  { key: 'transylvania', name: "特蘭西瓦尼亞，歸羅馬尼亞", where: t => t.country === 'Romania' && polity1914(t) === 'ah', steps: [[1918, null], [T.trianon, 'red']] },
  { key: 'bessarabia', name: "比薩拉比亞，歸羅馬尼亞", where: isIn("摩爾多瓦"), steps: [[1918, null], [D(1918, 4, 9), 'red']] },
  { key: 'thrace', name: "西色雷斯，歸希臘", where: t => t.country === 'Greece' && t.lon > 24.6 && t.lat > 40.75 && t.lat < 41.8, steps: [[1918, 'dark'], [T.neuilly, 'red']] },
  { key: 'bulgaria', name: 'Bulgaria', where: isIn('Bulgaria'), steps: [[1918, 'dark']] },
  { key: 'syria', name: "敘利亞與黎巴嫩，法國託管地", where: isIn("敘利亞", "黎巴嫩"), steps: [[1918, 'dark'], [D(1920, 4, 25), 'red']] },
  { key: 'iraq', name: "伊拉克與外約旦，英國託管地", where: isIn("伊拉克", "約旦"), steps: [[1918, 'dark'], [D(1920, 4, 25), 'red']] },
  { key: 'turkey', name: "土耳其，邊界在洛桑獲得承認", where: isIn('Turkey'), steps: [[1918, 'dark'], [T.lausanne, 'blue']] },
  { key: 'czech', name: "捷克斯洛伐克", where: isIn('Czechia', "斯洛伐克"), steps: [[1918, null], [D(1918, 10, 28), 'blue']] },
  { key: 'austria', name: "奧地利", where: isIn("奧地利"), steps: [[1918, null], [D(1918, 11, 12), 'blue']] },
  { key: 'hungary', name: "匈牙利", where: isIn("匈牙利"), steps: [[1918, null], [D(1918, 11, 16), 'blue']] },
  { key: 'poland', name: 'Poland', where: isIn('Poland'), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'yugo', name: "南斯拉夫（塞爾維亞-克羅埃西亞-斯洛維尼亞王國）", where: t => YUGO.includes(t.country), steps: [[1918, null], [D(1918, 12, 1), 'blue']] },
  { key: 'finland', name: "芬蘭", where: isIn("芬蘭"), steps: [[1918, 'blue']] },
  { key: 'estonia', name: "愛沙尼亞", where: isIn("愛沙尼亞"), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'latvia', name: 'Latvia', where: isIn('Latvia'), steps: [[1918, null], [D(1918, 11, 18), 'blue']] },
  { key: 'lithuania', name: 'Lithuania', where: isIn('Lithuania'), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'ireland', name: "愛爾蘭自由邦", where: isIn("愛爾蘭"), steps: [[1918, null], [D(1922, 12, 6), 'blue']] },
];
export const PEACE_PINS = [
  { key: 'versailles', name: "凡爾賽", t: T.versailles, lon: 2.13, lat: 48.8, what: "德國簽署條約（1919 年 6 月 28 日）" },
  { key: 'geneva', name: "日內瓦", t: D(1920, 11, 15), lon: 6.14, lat: 46.2, what: "國際聯盟第一次大會（1920 年 11 月）" },
  { key: 'fiume', name: "阜姆", t: D(1919, 9, 12), lon: 14.44, lat: 45.33, what: "鄧南遮為義大利奪取該城（1919 年 9 月）" },
  { key: 'ruhr', name: "魯爾", t: D(1923, 1, 11), lon: 7.1, lat: 51.45, what: "法國與比利時因賠款未付而占領（1923 年 1 月）" },
];
export const PEACE_EVENTS = [
  { t: D(1918, 10, 28), text: "捷克斯洛伐克宣布獨立" },
  { t: D(1918, 11, 11), text: "停戰；波蘭復國" },
  { t: D(1918, 12, 1), text: "塞爾維亞–克羅埃西亞–斯洛維尼亞王國宣告成立" },
  { t: D(1919, 1, 18), text: "巴黎和會開幕" },
  { t: T.versailles, text: "《凡爾賽條約》" },
  { t: T.stgermain, text: "聖日耳曼：奧地利不得與德國合併" },
  { t: D(1919, 11, 19), text: "美國參議院否決條約與國際聯盟" },
  { t: T.neuilly, text: "訥伊：保加利亞失去愛琴海海岸" },
  { t: D(1920, 1, 10), text: "國際聯盟成立" },
  { t: D(1920, 4, 25), text: "聖雷莫：敘利亞與黎巴嫩歸法國；伊拉克與巴勒斯坦歸英國" },
  { t: T.trianon, text: "特里亞農：匈牙利失去近四分之三的土地" },
  { t: D(1921, 5, 5), text: "倫敦賠款時間表：賠款 132 十億金馬克" },
  { t: D(1922, 12, 6), text: "愛爾蘭自由邦" },
  { t: D(1923, 1, 11), text: "法國與比利時占領魯爾" },
  { t: T.lausanne, text: "洛桑：土耳其邊界獲得承認" },
  { t: D(1923, 10, 29), text: "土耳其共和國宣告成立" },
  { t: D(1923, 11, 15), text: "德國惡性通貨膨脹達到頂點：一美元值 4.2 兆馬克" },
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
  { year: 1921, plan: "倫敦賠款支付時間表", what: "總額定為 132 十億金馬克", total: 132 },
  { year: 1924, plan: "道威斯計畫", what: "重新安排付款，每年從 1 增至 2.5 十億；美國對德國貸款", total: null },
  { year: 1929, plan: "楊格計畫", what: "總額減為約 112 十億，分 59 年付清", total: 112 },
  { year: 1931, plan: "胡佛延期償付", what: "所有戰債與賠款暫停一年", total: null },
  { year: 1932, plan: "洛桑會議", what: "最後一筆 3 十億，從未支付", total: 3 },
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
    { key: 'de', name: 'Germany', pal: 'red', v: [13.3, 22.7, 34.3, 43.8, 36.2], of: "工會會員" },
    { key: 'uk', name: "英國", pal: 'blue', v: [10.4, 16.1, 21.3, 22.1, 19.9], of: "投保工人" },
    { key: 'us', name: "美國", pal: 'dark', v: [3.2, 8.7, 15.9, 23.6, 24.9], of: "勞動力" },
  ],
};
// Germany's registered unemployed, annual averages, millions (Statistisches Jahrbuch)
export const DE_REGISTERED = [1.9, 3.1, 4.5, 5.6, 4.8];
export const slumpYear = c => 1929 + 4.999 * arc(frac(c / RUN), 0.04, 0.8, 0.9);   // runs 1929 → the end of 1933
export const unempAt = (s, y) => { const i = UNEMP.years.indexOf(y); return s.v[i]; };
export const DEP = { crash: D(1929, 10, 24), creditAnstalt: D(1931, 5, 11), hoover: D(1931, 6, 20), ukGold: D(1931, 9, 21), nationalGov: D(1931, 8, 24), popFront: D(1936, 6, 4), keynes: 1936, smoot: D(1930, 6, 17) };
export const SLUMP_EVENTS = [
  { t: 1929, text: "1929 年 10 月紐約股市崩盤；美國對德國的貸款枯竭" },
  { t: 1930, text: "美國《斯穆特–霍利關稅法》（1930 年 6 月）；他國報復" },
  { t: 1931, text: "奧地利信貸銀行倒閉（1931 年 5 月）；英國放棄金本位（9 月）" },
  { t: 1932, text: "德國失業率達到高峰；納粹成為最大政黨（1932 年 7 月）" },
  { t: 1933, text: "希特勒出任總理（1933 年 1 月）；羅斯福的新政" },
];

// ---------- 8.6 the retreat of democracy, 1919–1939 (the European map) ----------
export const DICT = { y0: D(1919, 1, 1), y1: D(1939, 4, 15) };
export const dictYear = c => DICT.y0 + (DICT.y1 - DICT.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
// each state's turn from a parliamentary government (blue) to a dictatorship (red): who and when (Britannica). The
// Soviet Union (dark) was a one-party communist dictatorship throughout. Spain is red under Primo de Rivera, blue in the
// Second Republic, and red again as Franco's Nationalists spread from 1936.
export const DICTS = [
  { key: 'hungary', name: "匈牙利", t: D(1920, 3, 1), who: "霍爾蒂海軍上將，攝政", lon: 19.2, lat: 47.1 },
  { key: 'italy', name: 'Italy', t: D(1922, 10, 31), who: "墨索里尼，進軍羅馬之後；1926 年成為一黨國家", lon: 13, lat: 42.6 },
  { key: 'albania', name: "阿爾巴尼亞", t: D(1925, 1, 31), who: "艾哈邁德·索古（1928 年起為索古國王）", lon: 20.1, lat: 41.1 },
  { key: 'poland', name: 'Poland', t: D(1926, 5, 12), who: "畢蘇斯基政變", lon: 19.5, lat: 52.2 },
  { key: 'portugal', name: "葡萄牙", t: D(1926, 5, 28), who: "軍事政變；薩拉查的新國家體制自 1933 年起", lon: -8.2, lat: 39.6 },
  { key: 'lithuania', name: 'Lithuania', t: D(1926, 12, 17), who: "斯梅托納政變", lon: 23.9, lat: 55.3 },
  { key: 'yugo', name: "南斯拉夫", t: D(1929, 1, 6), who: "亞歷山大國王的王室獨裁", lon: 19.5, lat: 44.2 },
  { key: 'germany', name: 'Germany', t: D(1933, 1, 30), who: "希特勒，總理；《授權法》，1933 年 3 月", lon: 10.3, lat: 51.2 },
  { key: 'austria', name: "奧地利", t: D(1933, 3, 4), who: "多爾富斯不經議會統治", lon: 14.2, lat: 47.4 },
  { key: 'estonia', name: "愛沙尼亞", t: D(1934, 3, 12), who: "佩茨", lon: 25.8, lat: 58.7 },
  { key: 'latvia', name: 'Latvia', t: D(1934, 5, 15), who: "烏爾馬尼斯", lon: 25, lat: 56.9 },
  { key: 'bulgaria', name: 'Bulgaria', t: D(1934, 5, 19), who: "軍事政變；隨後是鮑里斯三世國王", lon: 25.2, lat: 42.6 },
  { key: 'greece', name: 'Greece', t: D(1936, 8, 4), who: "梅塔克薩斯", lon: 22.2, lat: 39.4 },
  { key: 'romania', name: 'Romania', t: D(1938, 2, 10), who: "卡羅爾二世國王的王室獨裁", lon: 25, lat: 45.9 },
  { key: 'czech', name: "捷克斯洛伐克", t: D(1939, 3, 15), who: "被德國占領並瓜分", lon: 16.5, lat: 49.6 },
];
export const SPAIN = { primo: D(1923, 9, 13), republic: D(1931, 4, 14), war: D(1936, 7, 17), franco: D(1939, 4, 1), seed: [-3.7, 42.3] };
export const DICT_STATES = { hungary: ["匈牙利"], italy: ['Italy'], albania: ["阿爾巴尼亞"], poland: ['Poland'], portugal: ["葡萄牙"], lithuania: ['Lithuania'], yugo: YUGO, germany: ['Germany'], austria: ["奧地利"], estonia: ["愛沙尼亞"], latvia: ['Latvia'], bulgaria: ['Bulgaria'], greece: ['Greece'], romania: ['Romania', "摩爾多瓦"], czech: ['Czechia', "斯洛伐克"] };
// the democracies that lasted to 1939
export const STAYED = ['United Kingdom', "愛爾蘭", 'France', "比利時", "荷蘭", "瑞士", 'Denmark', "挪威", "瑞典", "芬蘭"];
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
  { name: "英國", where: isIn('United Kingdom'), steps: [[1936, 'blue']] },
  { name: "未被占領的（維琪）法國", where: t => t.country === 'France' && inPoly(VICHY, t.lon, t.lat), steps: [[1936, 'blue'], [D(1940, 6, 22), 'dark'], [D(1944, 8, 20), 'blue']] },
  { name: 'France', where: isIn('France'), steps: [[1936, 'blue']] },
  { name: "法屬北非", where: isIn("阿爾及利亞", "摩洛哥", "突尼西亞"), steps: [[1936, 'blue'], [D(1940, 6, 22), 'dark'], [D(1942, 11, 8), 'blue']] },
  { name: "波蘭東部，1939 年 9 月起歸蘇聯", where: KRESY, steps: [[1936, null], [D(1939, 9, 17), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "蘇聯", where: t => USSR.includes(t.country), steps: [[1936, 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "波羅的海國家，被蘇聯併吞", where: t => BALTIC.includes(t.country), steps: [[1936, null], [D(1940, 6, 15), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "比薩拉比亞，被蘇聯併吞", where: isIn("摩爾多瓦"), steps: [[1936, null], [D(1940, 6, 28), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: 'Poland', where: isIn('Poland'), steps: [[1936, null], [D(1939, 9, 1), 'blue']] },
  { name: "挪威與丹麥", where: isIn("挪威", 'Denmark'), steps: [[1936, null], [D(1940, 4, 9), 'blue']] },
  { name: "低地國家", where: isIn("荷蘭", "比利時"), steps: [[1936, null], [D(1940, 5, 10), 'blue']] },
  { name: 'Greece', where: isIn('Greece'), steps: [[1936, null], [D(1940, 10, 28), 'blue']] },
  { name: "南斯拉夫", where: t => YUGO.includes(t.country), steps: [[1936, null], [D(1941, 4, 6), 'blue']] },
  { name: "捷克斯洛伐克", where: isIn('Czechia', "斯洛伐克"), steps: [[1936, null], [D(1945, 1, 1), 'blue']] },
  { name: "義大利，倒戈", where: isIn('Italy'), steps: [[1936, null], [D(1943, 10, 13), 'blue']] },
  { name: "羅馬尼亞，倒戈", where: isIn('Romania'), steps: [[1936, null], [D(1944, 8, 23), 'blue']] },
  { name: "保加利亞，倒戈", where: isIn('Bulgaria'), steps: [[1936, null], [D(1944, 9, 9), 'blue']] },
  { name: "阿爾巴尼亞", where: isIn("阿爾巴尼亞"), steps: [[1936, null], [D(1944, 11, 29), 'blue']] },
  { name: "德國與奧地利，被占領", where: isIn('Germany', "奧地利"), steps: [[1936, null], [D(1945, 3, 25), 'blue']] },
];
// Axis rule (red): each region taken from `seed` over `on` and lost over `off` (from `back`, or toward `seed` when
// `inward`). The aggressors' homelands are red from the start. Dates: Britannica, by campaign.
export const AXIS_RULE = [
  { key: 'germany', name: 'Germany', where: isIn('Germany'), on: [1933, 1933], off: [D(1945, 1, 12), D(1945, 5, 8)], seed: [13.4, 52.5], inward: true },
  { key: 'italy-s', name: "義大利南部", where: t => t.country === 'Italy' && t.lat < 41.5, on: [1936, 1936], off: [D(1943, 7, 10), D(1943, 10, 1)], back: [14.5, 37.3] },
  { key: 'italy-c', name: "義大利中部", where: t => t.country === 'Italy' && t.lat < 44, on: [1936, 1936], off: [D(1944, 6, 4), D(1944, 9, 1)], back: [12.5, 41.9] },
  { key: 'italy-n', name: "義大利北部", where: isIn('Italy'), on: [1936, 1936], off: [D(1945, 4, 9), D(1945, 5, 2)], back: [11, 44] },
  { key: 'austria', name: "奧地利", where: isIn("奧地利"), on: [D(1938, 3, 12), D(1938, 3, 13)], seed: [13, 48], off: [D(1945, 3, 29), D(1945, 5, 8)], back: [17, 48] },
  { key: 'sudeten', name: "蘇台德區", where: t => t.country === 'Czechia' && (t.lat > 50.3 || t.lon < 13.7 || (t.lat < 49 && t.lon < 15)), on: [D(1938, 10, 1), D(1938, 10, 10)], seed: [14, 50.6], off: [D(1945, 4, 15), D(1945, 5, 9)], back: [17, 49.5] },
  { key: 'czech', name: "波希米亞、摩拉維亞與斯洛伐克", where: isIn('Czechia', "斯洛伐克"), on: [D(1939, 3, 15), D(1939, 3, 16)], seed: [14.4, 50.1], off: [D(1944, 12, 1), D(1945, 5, 9)], back: [21, 48.7] },
  { key: 'memel', name: "梅梅爾", where: t => t.country === 'Lithuania' && t.lon < 21.6 && t.lat > 55.3, on: [D(1939, 3, 23), D(1939, 3, 24)], seed: [21.1, 55.7], off: [D(1945, 1, 20), D(1945, 1, 28)], back: [22, 55.5] },
  { key: 'albania', name: "阿爾巴尼亞", where: isIn("阿爾巴尼亞"), on: [D(1939, 4, 7), D(1939, 4, 12)], seed: [19.4, 41.3], off: [D(1944, 10, 1), D(1944, 11, 29)], back: [20, 40] },
  { key: 'poland', name: "波蘭西部與中部", where: t => t.country === 'Poland' && !BIALYSTOK(t), on: [D(1939, 9, 1), D(1939, 10, 6)], seed: [15.5, 52.5], off: [D(1944, 7, 20), D(1945, 2, 1)], back: [24, 51.5] },
  { key: 'kresy', name: "波蘭東部（1939 年 9 月起歸蘇聯）", where: KRESY, on: [D(1941, 6, 22), D(1941, 7, 10)], seed: [23.5, 52], off: [D(1944, 3, 20), D(1944, 7, 28)], back: [28, 50] },
  { key: 'denmark', name: 'Denmark', where: isIn('Denmark'), on: [D(1940, 4, 9), D(1940, 4, 10)], seed: [9.5, 55], off: [D(1945, 5, 4), D(1945, 5, 6)], back: [12, 56] },
  { key: 'norway', name: "挪威", where: isIn("挪威"), on: [D(1940, 4, 9), D(1940, 6, 10)], seed: [10.7, 59.9], off: [D(1945, 5, 7), D(1945, 5, 9)], back: [10.7, 59.9] },
  { key: 'lowc', name: "荷蘭與比利時", where: isIn("荷蘭", "比利時"), on: [D(1940, 5, 10), D(1940, 5, 28)], seed: [6.2, 50.8], off: [D(1944, 9, 3), D(1945, 5, 5)], back: [3.2, 50.6] },
  { key: 'france', name: "被占領的法國", where: t => t.country === 'France' && !inPoly(VICHY, t.lon, t.lat), on: [D(1940, 5, 13), D(1940, 6, 22)], seed: [4.95, 49.7], off: [D(1944, 6, 6), D(1944, 9, 15)], back: [-0.6, 49.3] },
  { key: 'vichy', name: "維琪法國，被占領", where: t => t.country === 'France', on: [D(1942, 11, 11), D(1942, 11, 12)], seed: [3, 46], off: [D(1944, 8, 15), D(1944, 9, 10)], back: [6.5, 43.2] },
  { key: 'tunisia', name: "突尼西亞", where: isIn("突尼西亞"), on: [D(1942, 11, 9), D(1942, 11, 25)], seed: [10.2, 36.8], off: [D(1943, 3, 20), D(1943, 5, 13)], back: [10, 33] },
  { key: 'hungary', name: "匈牙利", where: isIn("匈牙利"), on: [D(1940, 11, 20), D(1940, 11, 21)], seed: [19, 47.5], off: [D(1944, 10, 1), D(1945, 4, 4)], back: [22, 47] },
  { key: 'romania', name: 'Romania', where: isIn('Romania'), on: [D(1940, 11, 23), D(1940, 11, 24)], seed: [26.1, 44.4], off: [D(1944, 8, 20), D(1944, 9, 5)], back: [28, 47] },
  { key: 'bulgaria', name: 'Bulgaria', where: isIn('Bulgaria'), on: [D(1941, 3, 1), D(1941, 3, 2)], seed: [23.3, 42.7], off: [D(1944, 9, 5), D(1944, 9, 16)], back: [28, 43.5] },
  { key: 'yugo', name: "南斯拉夫", where: t => YUGO.includes(t.country), on: [D(1941, 4, 6), D(1941, 4, 17)], seed: [15, 46], off: [D(1944, 9, 20), D(1945, 5, 15)], back: [22.5, 44] },
  { key: 'greece', name: 'Greece', where: isIn('Greece'), on: [D(1941, 4, 6), D(1941, 6, 1)], seed: [22.5, 41.3], off: [D(1944, 9, 20), D(1944, 11, 4)], back: [23.7, 38] },
  { key: 'crimea', name: "克里米亞", where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4, on: [D(1941, 9, 26), D(1942, 7, 4)], seed: [33.5, 46.1], off: [D(1944, 4, 8), D(1944, 5, 12)], back: [34.5, 46.1] },
  { key: 'baltic', name: "波羅的海國家", where: t => BALTIC.includes(t.country), on: [D(1941, 6, 22), D(1941, 8, 28)], seed: [21.5, 55.5], off: [D(1944, 7, 13), D(1944, 10, 15)], back: [28, 56] },
  { key: 'moldova', name: "比薩拉比亞", where: isIn("摩爾多瓦"), on: [D(1941, 7, 2), D(1941, 7, 26)], seed: [27.5, 47.5], off: [D(1944, 4, 1), D(1944, 8, 24)], back: [30, 47] },
  { key: 'east41w', name: "白俄羅斯與烏克蘭西部", where: t => ['Russia', 'Ukraine', 'Belarus'].includes(t.country) && inPoly(EAST41, t.lon, t.lat) && t.lon < 30.6, on: [D(1941, 6, 22), D(1941, 9, 19)], seed: [24, 52], off: [D(1943, 12, 24), D(1944, 7, 28)], back: [31, 51] },
  { key: 'east41e', name: "俄羅斯西部與烏克蘭東部", where: t => ['Russia', 'Ukraine', 'Belarus'].includes(t.country) && inPoly(EAST41, t.lon, t.lat), on: [D(1941, 7, 10), D(1941, 12, 5)], seed: [30.5, 52], off: [D(1943, 2, 16), D(1943, 12, 1)], back: [39, 50] },
  { key: 'east42', name: "朝史達林格勒與高加索進軍", where: t => ['Russia', 'Ukraine'].includes(t.country) && inPoly(EAST42, t.lon, t.lat), on: [D(1942, 6, 28), D(1942, 9, 13)], seed: [38.5, 49.5], off: [D(1942, 11, 19), D(1943, 3, 1)], back: [45, 48] },
  { key: 'finland', name: "芬蘭（與蘇聯交戰）", where: isIn("芬蘭"), on: [D(1941, 6, 25), D(1941, 6, 26)], seed: [25, 61], off: [D(1944, 9, 19), D(1944, 9, 20)], back: [30, 62] },
];
// the Axis's greatest extent in Europe: November 1942 (the front at Stalingrad and in the Caucasus; Vichy occupied)
export const AXIS_PEAK = D(1942, 11, 19);   // the day the Soviet counteroffensive at Stalingrad began
export const AXIS_PINS = [
  { key: 'rhine', name: "萊茵蘭", t: D(1936, 3, 7), lon: 7.0, lat: 50.6, pal: 'red', what: "希特勒重新武裝萊茵蘭" },
  { key: 'guernica', name: "格爾尼卡", t: D(1937, 4, 26), lon: -2.68, lat: 43.31, pal: 'ink', what: "德國與義大利轟炸機為佛朗哥摧毀該鎮" },
  { key: 'munich', name: "慕尼黑", t: D(1938, 9, 30), lon: 11.6, lat: 48.1, pal: 'ink', what: "《慕尼黑協定》：蘇台德地區歸德國" },
  { key: 'pact', name: "莫斯科", t: D(1939, 8, 23), lon: 37.6, lat: 55.75, pal: 'dark', what: "《德蘇互不侵犯條約》" },
  { key: 'dunkirk', name: "敦克爾克", t: D(1940, 5, 26), lon: 2.37, lat: 51.03, pal: 'blue', what: "約 338,000 名盟軍士兵撤回英國" },
  { key: 'london', name: "倫敦", t: D(1940, 9, 7), lon: -0.13, lat: 51.5, pal: 'blue', what: "倫敦大轟炸（1940 年 9 月至 1941 年 5 月）" },
  { key: 'stalingrad', name: "史達林格勒", t: D(1943, 2, 2), lon: 44.5, lat: 48.7, pal: 'blue', what: "德國第六軍團投降" },
  { key: 'kursk', name: "庫爾斯克", t: D(1943, 7, 5), lon: 36.2, lat: 51.7, pal: 'blue', what: "德軍在東線的最後一次攻勢失敗" },
  { key: 'normandy', name: "諾曼第", t: D(1944, 6, 6), lon: -0.6, lat: 49.3, pal: 'blue', what: "D 日：盟軍在法國登陸" },
  { key: 'berlin', name: "柏林", t: D(1945, 4, 16), lon: 13.4, lat: 52.5, pal: 'blue', what: "蘇聯軍隊攻占柏林；希特勒自殺（4 月 30 日）" },
];
export const AXIS_EVENTS = [
  ...AXIS_PINS.map(p => ({ t: p.t, text: p.what })),
  { t: D(1935, 10, 3), text: "義大利入侵衣索比亞；國際聯盟的制裁失敗" },
  { t: D(1936, 7, 17), text: "西班牙內戰爆發；德國與義大利支持佛朗哥" },
  { t: D(1936, 10, 25), text: "羅馬–柏林軸心" },
  { t: D(1938, 3, 12), text: "德國併吞奧地利（德奧合併）" },
  { t: D(1939, 3, 15), text: "德國占領布拉格：慕尼黑協定被撕毀" },
  { t: D(1939, 3, 31), text: "英國與法國保證波蘭安全" },
  { t: D(1939, 4, 7), text: "義大利入侵阿爾巴尼亞" },
  { t: D(1939, 9, 1), text: "德國入侵波蘭；英國與法國宣戰（9 月 3 日）" },
  { t: D(1939, 9, 17), text: "蘇聯入侵波蘭東部" },
  { t: D(1940, 4, 9), text: "德國入侵丹麥與挪威" },
  { t: D(1940, 5, 10), text: "德國進攻低地國家與法國；邱吉爾出任首相" },
  { t: D(1940, 6, 22), text: "法國簽署停戰協定；維琪政府統治南部" },
  { t: D(1940, 7, 10), text: "不列顛之戰開始" },
  { t: D(1941, 4, 6), text: "德國入侵南斯拉夫與希臘" },
  { t: D(1941, 6, 22), text: "巴巴羅薩行動：德國入侵蘇聯" },
  { t: D(1941, 12, 5), text: "蘇軍在莫斯科城下的反攻" },
  { t: D(1941, 12, 11), text: "德國對美國宣戰" },
  { t: D(1942, 11, 8), text: "盟軍在北非登陸；德國占領維琪法國" },
  { t: D(1943, 7, 10), text: "盟軍在西西里登陸" },
  { t: D(1943, 9, 8), text: "義大利投降；德國占領北部" },
  { t: D(1944, 6, 22), text: "巴格拉基昂行動摧毀德國中央集團軍" },
  { t: D(1944, 8, 25), text: "巴黎解放" },
  { t: D(1945, 5, 8), text: "德國無條件投降" },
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
  { key: 'chelmno', name: "海烏姆諾", t: D(1941, 12, 8), when: "1941 年 12 月", lon: 18.73, lat: 52.15, n: "至少 152,000 人" },
  { key: 'belzec', name: "貝烏熱茨", t: D(1942, 3, 17), when: "1942 年 3 月", lon: 23.46, lat: 50.37, n: "約 435,000 人" },
  { key: 'sobibor', name: "索比堡", t: D(1942, 5, 1), when: "1942 年 5 月", lon: 23.59, lat: 51.45, n: "至少 167,000 人" },
  { key: 'treblinka', name: "特雷布林卡", t: D(1942, 7, 23), when: "1942 年 7 月", lon: 22.05, lat: 52.63, n: "約 925,000 人" },
  { key: 'auschwitz', name: "奧許維茨–比克瑙", t: D(1942, 3, 1), when: "1942 年初", lon: 19.18, lat: 50.03, n: "約 1 百萬人" },
];
export const CENTERS_TOTAL = 2.7;   // million (USHMM)
// the steps the page traces, and where they happened (USHMM; Britannica)
export const HOLO_PINS = [
  { key: 'nuremberg', name: "紐倫堡", t: D(1935, 9, 15), lon: 11.08, lat: 49.45, pal: 'ink', what: "《紐倫堡法》剝奪猶太人的公民身分" },
  { key: 'vienna', name: "維也納", t: D(1938, 11, 9), lon: 16.37, lat: 48.21, pal: 'ink', what: "水晶之夜：德國與奧地利各地的猶太會堂被燒毀" },
  { key: 'lodz', name: "羅茲", t: D(1940, 4, 30), lon: 19.46, lat: 51.76, pal: 'ink', what: "羅茲隔離區被封鎖" },
  { key: 'warsaw', name: "華沙", t: D(1940, 11, 15), lon: 21.0, lat: 52.23, pal: 'ink', what: "華沙隔離區被封鎖；1943 年 4 月起義" },
  { key: 'babyn', name: "娘子谷", t: D(1941, 9, 29), lon: 30.45, lat: 50.47, pal: 'ink', what: "德軍部隊在兩天內槍殺基輔的 33,771 名猶太人" },
  { key: 'wannsee', name: "萬湖", t: D(1942, 1, 20), lon: 13.17, lat: 52.43, pal: 'ink', what: "官員協調「最終解決方案」" },
  { key: 'copenhagen', name: "哥本哈根", t: D(1943, 10, 1), lon: 12.57, lat: 55.68, pal: 'blue', what: "丹麥人用船將約 7,200 名猶太人送往瑞典避難" },
];
export const HOLO_EVENTS = [
  { t: D(1933, 1, 30), text: "希特勒出任總理" },
  { t: D(1933, 4, 1), text: "全國抵制猶太商店；猶太人被逐出公務員體系" },
  { t: D(1935, 9, 15), text: "《紐倫堡法》" },
  { t: D(1938, 11, 9), text: "水晶之夜；約 30,000 名猶太男子被送入集中營" },
  { t: D(1939, 9, 1), text: "德國入侵波蘭：約 2 百萬猶太人處於德國統治之下" },
  { t: D(1939, 10, 1), text: "「T4 行動」：開始謀殺身心障礙者" },
  { t: D(1940, 4, 30), text: "羅茲隔離區被封鎖" },
  { t: D(1940, 11, 15), text: "華沙隔離區被封鎖" },
  { t: D(1941, 6, 22), text: "入侵蘇聯：特別行動隊在前線後方槍殺猶太人" },
  { t: D(1941, 9, 29), text: "娘子谷" },
  { t: D(1941, 12, 8), text: "海烏姆諾開始使用毒氣殺人" },
  { t: D(1942, 1, 20), text: "萬湖會議" },
  { t: D(1942, 3, 17), text: "萊因哈德行動：貝烏熱茨，然後是索比堡與特雷布林卡" },
  { t: D(1942, 7, 22), text: "開始把猶太人從華沙隔離區驅逐到特雷布林卡" },
  { t: D(1943, 4, 19), text: "華沙隔離區起義" },
  { t: D(1943, 10, 1), text: "營救丹麥的猶太人" },
  { t: D(1944, 5, 15), text: "約 437,000 名猶太人從匈牙利被驅逐，大多數送往奧許維茨" },
  { t: D(1944, 7, 23), text: "蘇聯軍隊抵達馬伊達內克" },
  { t: D(1945, 1, 27), text: "蘇聯軍隊解放奧許維茨" },
  { t: D(1945, 4, 15), text: "英國軍隊進入貝爾根–貝爾森" },
  { t: D(1945, 5, 8), text: "德國投降" },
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
  { row: 0, y: 1905, name: "愛因斯坦：狹義相對論" },
  { row: 0, y: 1911, name: "拉塞福：原子核" },
  { row: 0, y: 1913, name: "波耳的原子模型" },
  { row: 0, y: 1915, name: "愛因斯坦：廣義相對論" },
  { row: 0, y: 1926, name: "薛丁格的波動方程式" },
  { row: 0, y: 1927, name: "海森堡：測不準原理" },
  { row: 0, y: 1938, name: "哈恩與施特拉斯曼使鈾原子核分裂" },
  { row: 0, y: 1942, name: "費米的反應爐：第一次連鎖反應" },
  { row: 0, y: 1945, name: "原子彈" },
  { row: 1, y: 1900, name: "佛洛伊德，《夢的解析》" },
  { row: 1, y: 1907, name: "畢卡索，《亞維農的少女》：立體主義" },
  { row: 1, y: 1916, name: "達達主義，蘇黎世伏爾泰酒館" },
  { row: 1, y: 1919, name: "包浩斯，威瑪" },
  { row: 1, y: 1922, name: "喬伊斯的《尤利西斯》；艾略特的《荒原》" },
  { row: 1, y: 1924, name: "布賀東的《超現實主義宣言》" },
  { row: 1, y: 1929, name: "雷馬克，《西線無戰事》" },
  { row: 1, y: 1937, name: "畢卡索，《格爾尼卡》" },
  { row: 1, y: 1943, name: "沙特，《存在與虛無》" },
  { row: 2, y: 1906, name: "芬蘭：婦女獲得投票權，為歐洲首例" },
  { row: 2, y: 1913, name: "挪威：婦女獲得投票權" },
  { row: 2, y: 1918, name: "英國（30 歲以上婦女）、德國：婦女獲得投票權" },
  { row: 2, y: 1928, name: "英國：婦女獲得平等的投票權" },
  { row: 2, y: 1944, name: "法國：婦女贏得投票權" },
];
export const ROWS = ['science', "思想與藝術", "婦女與社會"];
export const cultureNow = (y, row) => { let e = null; for (const x of CULTURE) if (x.row === row && x.y <= y + 1e-6) e = x; return e; };
// women's work in the First World War (Britannica; Imperial War Museums): Britain's munitions workers
export const WOMEN = { munitions: "近 1 百萬" };

// ---------- 8.11 one conflict causing the next: the chain, built a link at a time ----------
// col: column left to right; kind: war (red), economic (blue), political (dark), result (paper)
export const CHAIN = [
  { key: 'imperial', name: "帝國主義競爭", col: 0, row: 0, kind: 'political' },
  { key: 'alliances', name: "同盟體系", col: 0, row: 1, kind: 'political' },
  { key: 'militarism', name: "軍國主義與作戰計畫", col: 0, row: 2, kind: 'political' },
  { key: 'nationalism', name: 'nationalism', col: 0, row: 3, kind: 'political' },
  { key: 'ww1', name: "第一次世界大戰", col: 1, row: 1.5, kind: 'war' },
  { key: 'russia', name: "俄國革命", col: 2, row: 0, kind: 'political' },
  { key: 'versailles', name: "凡爾賽和約體系", col: 2, row: 1.5, kind: 'political' },
  { key: 'debts', name: "戰債與賠款", col: 2, row: 3, kind: 'economic' },
  { key: 'appease', name: "綏靖政策", col: 3, row: 0, kind: 'political' },
  { key: 'fascism', name: "法西斯主義與納粹主義", col: 3, row: 1.5, kind: 'political' },
  { key: 'depression', name: "經濟大蕭條", col: 3, row: 3, kind: 'economic' },
  { key: 'ww2', name: "第二次世界大戰", col: 4, row: 1.5, kind: 'war' },
  { key: 'holocaust', name: "大屠殺", col: 5, row: 0.5, kind: 'result' },
  { key: 'coldwar', name: "分裂的歐洲", col: 5, row: 2.5, kind: 'result' },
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
