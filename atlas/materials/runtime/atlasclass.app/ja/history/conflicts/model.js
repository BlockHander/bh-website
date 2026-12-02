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
const AH_LANDS = ["オーストリア", "ハンガリー", 'Czechia', "スロバキア", "スロベニア", 'Croatia', "ボスニア・ヘルツェゴビナ"];
const RU_LANDS = ['Russia', "フィンランド", "エストニア", 'Latvia', 'Lithuania', 'Belarus', 'Ukraine', "モルドバ", "ジョージア", "アルメニア", "アゼルバイジャン", "カザフスタン"];
const YUGO = ["スロベニア", 'Croatia', "ボスニア・ヘルツェゴビナ", 'Serbia', 'Montenegro', 'Kosovo', 'Macedonia'];
const BALTIC = ["エストニア", 'Latvia', 'Lithuania'];
const USSR = ['Russia', 'Ukraine', 'Belarus', "カザフスタン", "ジョージア", "アルメニア", "アゼルバイジャン"];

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
  if (["シリア", "イラク", "ヨルダン", "レバノン"].includes(c)) return 'ot';
  if (c === 'Greece') return lon > 24.6 && lat > 40.75 && lat < 41.8 ? 'bg' : 'gr';
  if (c === 'Bulgaria') return lat > 43.4 && lon > 26.8 ? 'ro' : 'bg';
  if (RU_LANDS.includes(c)) return 'ru';
  if (['United Kingdom', "アイルランド"].includes(c)) return 'uk';
  return { Belgium: 'be', Portugal: 'pt' }[c] || null;
}
// each state's course: [date, side, level] (red: the Central Powers' bloc; blue: the Entente's; 0.4 allied in peace,
// 1 at war). Italy, in the Triple Alliance, stays out in 1914 and joins the Allies in 1915; Russia leaves in 1918. The
// defeated stay red to the armistice, so the end of the run shows both blocs.
export const SIDES = {
  de: { name: 'Germany', cap: [13.4, 52.5], steps: [[1914, 'red', 0.4], [D(1914, 8, 1), 'red', 1]] },
  ah: { name: "オーストリア=ハンガリー", cap: [16.4, 48.2], steps: [[1914, 'red', 0.4], [D(1914, 7, 28), 'red', 1]] },
  it: { name: 'Italy', cap: [12.5, 41.9], steps: [[1914, 'red', 0.4], [D(1914, 8, 3), null, 0], [D(1915, 5, 23), 'blue', 1]] },
  ot: { name: "オスマン帝国", cap: [28.97, 41.0], steps: [[D(1914, 8, 2), 'red', 0.4], [D(1914, 10, 29), 'red', 1]] },
  bg: { name: 'Bulgaria', cap: [23.3, 42.7], steps: [[D(1915, 10, 14), 'red', 1]] },
  fr: { name: 'France', cap: [2.35, 48.86], steps: [[1914, 'blue', 0.4], [D(1914, 8, 3), 'blue', 1]] },
  ru: { name: 'Russia', cap: [30.3, 59.9], steps: [[1914, 'blue', 0.4], [D(1914, 8, 1), 'blue', 1], [D(1918, 3, 3), null, 0]] },
  uk: { name: "イギリス", cap: [-0.13, 51.5], steps: [[1914, 'blue', 0.4], [D(1914, 8, 4), 'blue', 1]] },
  rs: { name: 'Serbia', cap: [20.46, 44.8], steps: [[D(1914, 7, 28), 'blue', 1]] },
  me: { name: 'Montenegro', cap: [18.9, 42.4], steps: [[D(1914, 8, 6), 'blue', 1]] },
  be: { name: "ベルギー", cap: [4.35, 50.85], steps: [[D(1914, 8, 4), 'blue', 1]] },
  pt: { name: "ポルトガル", cap: [-9.1, 38.7], steps: [[D(1916, 3, 9), 'blue', 1]] },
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
  { year: 1879, name: "二国同盟", who: "ドイツとオーストリア＝ハンガリー" },
  { year: 1882, name: "三国同盟", who: "イタリアがドイツとオーストリア＝ハンガリーに加わる" },
  { year: 1894, name: "露仏同盟", who: "フランスとロシア" },
  { year: 1904, name: "英仏協商", who: "イギリスとフランスが植民地をめぐる争いを解決する" },
  { year: 1907, name: "英露協商", who: "三国協商が完成する" },
];
export const FRONT_EVENTS = [
  { t: D(1914, 6, 28), text: "サライェヴォでフランツ・フェルディナント大公が暗殺される" },
  { t: D(1914, 7, 5), text: "ドイツがオーストリア＝ハンガリーへの支持を約束する（「白紙小切手」）" },
  { t: D(1914, 7, 23), text: "オーストリア=ハンガリーがセルビアに最後通牒" },
  { t: D(1914, 7, 28), text: "オーストリア=ハンガリーがセルビアに宣戦" },
  { t: D(1914, 7, 30), text: "ロシアが総動員令を発する" },
  { t: D(1914, 8, 1), text: "ドイツがロシアに宣戦" },
  { t: D(1914, 8, 3), text: "ドイツがフランスに宣戦。イタリアは中立を保つ" },
  { t: D(1914, 8, 4), text: "ドイツがベルギーに侵攻。イギリスがドイツに宣戦" },
  { t: D(1914, 8, 26), text: "タンネンベルク：ドイツが東プロイセンでロシア軍を壊滅させる" },
  { t: D(1914, 9, 6), text: "第1次マルヌ会戦がドイツ軍をパリの手前で止める" },
  { t: D(1914, 10, 29), text: "オスマン帝国が参戦" },
  { t: D(1914, 11, 22), text: "塹壕が英仏海峡からスイスまで延びる" },
  { t: D(1915, 4, 22), text: "ドイツがイープルで塩素ガスを放出する" },
  { t: D(1915, 4, 25), text: "連合軍がガリポリに上陸(1916年1月まで)" },
  { t: D(1915, 5, 23), text: "イタリアがオーストリア=ハンガリーに宣戦" },
  { t: D(1915, 10, 14), text: "ブルガリアが同盟国側で参戦" },
  { t: D(1916, 2, 21), text: "ヴェルダン(1916年12月まで)" },
  { t: D(1916, 4, 24), text: "ダブリンでイースター蜂起" },
  { t: D(1916, 7, 1), text: "ソンム（1916年11月まで）" },
  { t: D(1916, 8, 27), text: "ルーマニアが連合国側で参戦" },
  { t: D(1917, 3, 15), text: "ニコライ2世が退位する" },
  { t: D(1917, 4, 6), text: "アメリカがドイツに宣戦" },
  { t: D(1917, 5, 1), text: "反乱がフランス軍に広がる" },
  { t: D(1917, 10, 24), text: "カポレット：イタリア戦線が崩れる" },
  { t: D(1917, 11, 7), text: "ボリシェヴィキがロシアで権力を握る" },
  { t: D(1918, 3, 3), text: "ブレスト・リトフスク条約：ロシアが戦争から離脱" },
  { t: D(1918, 3, 21), text: "ドイツの春季攻勢：戦線が再び動く" },
  { t: D(1918, 7, 15), text: "第2次マルヌ：ドイツ最後の攻撃が失敗する" },
  { t: D(1918, 8, 8), text: "アミアン：連合国の百日攻勢が始まる" },
  { t: D(1918, 9, 29), text: "ブルガリアが休戦協定に署名する" },
  { t: D(1918, 11, 3), text: "オーストリア＝ハンガリーが休戦協定に署名する。キールで水兵が反乱を起こす" },
  { t: D(1918, 11, 9), text: "ヴィルヘルム2世が退位し、ドイツ共和国が宣言される" },
  { t: D(1918, 11, 11), text: "休戦" },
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
  { key: 'tannenberg', name: "タンネンベルク", t: D(1914, 8, 26), lon: 20.1, lat: 53.5 },
  { key: 'marne', name: "マルヌ", t: D(1914, 9, 6), lon: 3.3, lat: 48.95 },
  { key: 'gallipoli', name: "ガリポリ", t: D(1915, 4, 25), end: D(1916, 1, 9), lon: 26.3, lat: 40.2 },
  { key: 'verdun', name: "ヴェルダン", t: D(1916, 2, 21), lon: 5.39, lat: 49.16 },
  { key: 'dublin', name: "ダブリン", t: D(1916, 4, 24), lon: -6.26, lat: 53.35 },
  { key: 'somme', name: "ソンム", t: D(1916, 7, 1), lon: 2.7, lat: 50.0 },
  { key: 'caporetto', name: "カポレット", t: D(1917, 10, 24), lon: 13.55, lat: 46.25 },
  { key: 'petrograd', name: "ペトログラード", t: D(1917, 3, 12), lon: 30.3, lat: 59.9 },
];
// the armed forces mobilized and killed, 1914–1918 (Britannica's table; later estimates differ, notably higher for the
// Ottoman Empire, and the civilian dead are not counted)
export const WW1_TABLE = [
  { name: 'Russia', mob: 12000000, killed: 1700000 },
  { name: 'Germany', mob: 11000000, killed: 1773700 },
  { name: 'France', mob: 8410000, killed: 1357800 },
  { name: "イギリス帝国", mob: 8904467, killed: 908371 },
  { name: "オーストリア=ハンガリー", mob: 7800000, killed: 1200000 },
  { name: 'Italy', mob: 5615000, killed: 650000 },
  { name: "アメリカ合衆国", mob: 4355000, killed: 116516 },
  { name: "オスマン帝国", mob: 2850000, killed: 325000 },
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
  { key: 'mg', name: "機関銃", text: "機関銃、鉄条網、砲兵が防御側に有利をもたらした" },
  { key: 'gas', name: "毒ガス", text: "塩素ガス。1915年4月22日にドイツがイープルで初めて放出した" },
  { key: 'tank', name: 'tank', text: "戦車。1916年9月15日、フレール＝クールスレット（ソンム）で初めて戦闘に使われた" },
];
export const trenchPhase = c => { const u = frac(c / RUN); return u >= TRENCH.tank[0] + 0.04 && u < TRENCH.tank[1] ? WEAPONS[2] : u >= TRENCH.gas[0] && u < TRENCH.gas[1] ? WEAPONS[1] : WEAPONS[0]; };
// the battles the page's table gives (Britannica; casualties are killed, wounded, missing and captured, rounded)
export const BATTLES = [
  { name: "ヴェルダン", when: "1916年2月〜12月", cas: "フランス軍とドイツ軍で約700,000人" },
  { name: "ソンム", when: "1916年7月〜11月", cas: "双方で1百万人以上" },
  { name: "ソンム、初日", when: "1916年7月1日", cas: "イギリス軍の約57,000人（うち約19,000人が死亡）" },
  { name: "パッシェンデール（第3次イープル）", when: "1917年7月〜11月", cas: "双方で約500,000人（推定値には幅がある）" },
];

// ---------- 8.3 the Russian Revolution and civil war, 1917–1921 (the European map, east) ----------
export const RUSSIA = { y0: D(1917, 3, 1), y1: D(1921, 4, 1) };
export const russiaYear = c => RUSSIA.y0 + (RUSSIA.y1 - RUSSIA.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
export const R17 = { feb: D(1917, 3, 8), abdic: D(1917, 3, 15), oct: D(1917, 11, 7), brest: D(1918, 3, 3), armistice: D(1918, 11, 11), nep: D(1921, 3, 21), kronstadt: D(1921, 3, 1), riga: D(1921, 3, 18), ussr: D(1922, 12, 30), lenin: D(1924, 1, 21) };
// who held each region, step by step: red the Bolsheviks; blue the Whites and the Allied interventions; dark the
// Central Powers' occupation; base the Provisional Government (1917) and the new independent states. First match wins.
// Approximate: the civil war's fronts moved constantly; these are the main swings.
export const RU_REGIONS = [
  { key: 'finland', name: "フィンランド", where: isIn("フィンランド"), steps: [[1917, 'base'], [D(1917, 12, 6), 'base']] },
  { key: 'baltic-w', name: "リトアニアとクールラント", where: t => t.country === 'Lithuania' || (t.country === 'Latvia' && t.lon < 24.3), steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'baltic-e', name: "リヴォニアとエストニア", where: isIn('Latvia', "エストニア"), steps: [[1917, 'base'], [D(1918, 2, 25), 'dark'], [R17.armistice, 'base']] },
  { key: 'poland', name: 'Poland', where: t => t.country === 'Poland' && !(t.lon > 21.5 && t.lat > 51), steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'poland-e', name: "ポーランド東部", where: isIn('Poland'), steps: [[1917, 'dark'], [R17.armistice, 'base'], [D(1920, 7, 25), 'red'], [D(1920, 8, 25), 'base']] },
  { key: 'belarus-w', name: "ベラルーシ西部", where: t => t.country === 'Belarus' && t.lon < 28.6, steps: [[1917, 'base'], [R17.oct, 'red'], [R17.brest, 'dark'], [D(1918, 12, 15), 'red'], [D(1919, 8, 8), 'base'], [D(1920, 7, 11), 'red'], [D(1920, 10, 12), 'base']] },
  { key: 'belarus', name: "ベラルーシ東部", where: isIn('Belarus'), steps: [[1917, 'base'], [R17.oct, 'red'], [R17.brest, 'dark'], [D(1918, 12, 15), 'red']] },
  { key: 'crimea', name: "クリミア", where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4, steps: [[1917, 'base'], [R17.brest, 'dark'], [R17.armistice, 'blue'], [D(1920, 11, 16), 'red']] },
  { key: 'ukraine-se', name: "ウクライナ南部・東部", where: t => t.country === 'Ukraine' && (t.lon > 33 || t.lat < 47.5), steps: [[1917, 'base'], [D(1918, 1, 20), 'red'], [R17.brest, 'dark'], [D(1919, 2, 5), 'red'], [D(1919, 6, 25), 'blue'], [D(1920, 1, 5), 'red']] },
  { key: 'ukraine-w', name: "ウクライナ西部", where: t => t.country === 'Ukraine' && t.lon < 26.4, steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'ukraine', name: 'Ukraine', where: isIn('Ukraine'), steps: [[1917, 'base'], [D(1918, 2, 8), 'red'], [R17.brest, 'dark'], [D(1919, 2, 5), 'red'], [D(1919, 8, 31), 'blue'], [D(1919, 12, 16), 'red'], [D(1920, 5, 7), 'base'], [D(1920, 6, 12), 'red']] },
  { key: 'north', name: "北部（アルハンゲリスク）", where: t => t.country === 'Russia' && t.lat > 61.5 && t.lon > 33, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1918, 8, 2), 'blue'], [D(1920, 2, 21), 'red']] },
  { key: 'yudenich', name: "ペトログラードへの接近路", where: t => t.country === 'Russia' && t.lon < 30.8 && t.lat > 57.6 && t.lat < 59.8, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1919, 10, 12), 'blue'], [D(1919, 11, 14), 'red']] },
  { key: 'moscow-drive', name: "デニーキンのモスクワ進撃", where: t => t.country === 'Russia' && t.lat >= 51.4 && t.lat < 53.2 && t.lon > 34 && t.lon < 41, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1919, 9, 20), 'blue'], [D(1919, 11, 15), 'red']] },
  { key: 'south', name: "ドン川とクバン川", where: t => (t.country === 'Russia' && t.lat < 51.4 && t.lon > 36) || ["ジョージア", "アルメニア", "アゼルバイジャン"].includes(t.country), steps: [[1917, 'base'], [D(1918, 1, 1), 'blue'], [D(1920, 3, 27), 'red']] },
  { key: 'russia', name: "ソヴィエト・ロシア", where: t => t.country === 'Russia' && !(t.lon < 23 && t.lat < 56), steps: [[1917, 'base'], [R17.oct, 'red']] },
];
export const RU_PINS = [
  { key: 'petrograd', name: "ペトログラード", t: R17.feb, lon: 30.3, lat: 59.9, pal: 'red', what: "二月革命と十月革命（1917年）" },
  { key: 'brest', name: "ブレスト＝リトフスク", t: R17.brest, lon: 23.7, lat: 52.1, pal: 'dark', what: "ロシアと中央同盟国との講和（1918年3月3日）" },
  { key: 'moscow', name: "モスクワ", t: D(1918, 3, 12), lon: 37.6, lat: 55.75, pal: 'red', what: "1918年3月からのボリシェヴィキの首都" },
  { key: 'archangel', name: "アルハンゲリスクへ", t: D(1918, 8, 2), lon: 40.5, lat: 63.4, pal: 'blue', what: "イギリス、フランス、アメリカの軍が上陸（1918年8月）" },
  { key: 'odessa', name: "オデッサ", t: D(1918, 12, 18), lon: 30.7, lat: 46.5, pal: 'blue', what: "フランス軍が上陸（1918年12月〜1919年4月）" },
  { key: 'warsaw', name: "ワルシャワ", t: D(1920, 8, 13), lon: 21.0, lat: 52.2, pal: 'ink', what: "ポーランドが赤軍を止める（1920年8月）" },
  { key: 'kronstadt', name: "クロンシュタット", t: R17.kronstadt, lon: 29.77, lat: 60.0, pal: 'ink', what: "水兵の反乱が鎮圧される（1921年3月）" },
];
export const RU_EVENTS = [
  { t: R17.feb, text: "ペトログラード：パン暴動、ストライキ、守備隊の反乱" },
  { t: D(1917, 3, 12), text: "ペトログラード・ソビエトと臨時政府がともに権力を主張する" },
  { t: R17.abdic, text: "ニコライ2世が退位する" },
  { t: D(1917, 4, 16), text: "レーニンが帰国する：四月テーゼ" },
  { t: D(1917, 7, 1), text: "臨時政府の攻勢が失敗する" },
  { t: D(1917, 9, 9), text: "コルニーロフの未遂クーデター。ボリシェヴィキが武装する" },
  { t: R17.oct, text: "ボリシェヴィキが権力を握る（十月革命）" },
  { t: D(1917, 12, 20), text: "秘密警察チェカーが創設される" },
  { t: D(1918, 1, 19), text: "ボリシェヴィキが選挙で選ばれた憲法制定会議を閉鎖する" },
  { t: R17.brest, text: "ブレスト＝リトフスク条約：ロシアはポーランド、バルト地域、ウクライナを手放す" },
  { t: D(1918, 7, 17), text: "ツァーリとその家族がエカテリンブルクで銃殺される" },
  { t: D(1918, 8, 2), text: "連合国軍がアルハンゲリスクに上陸する" },
  { t: R17.armistice, text: "ドイツの敗北：ブレスト＝リトフスクは無効となり、新しい国々が生まれる" },
  { t: D(1919, 2, 5), text: "赤軍がキエフを占領する" },
  { t: D(1919, 7, 3), text: "デニーキンが白軍にモスクワ進撃を命じる" },
  { t: D(1919, 10, 14), text: "デニーキンの白軍がオリョールを占領する。モスクワから400 km足らず" },
  { t: D(1919, 10, 21), text: "ユデーニチがペトログラードの郊外に達する" },
  { t: D(1920, 5, 7), text: "ポーランド軍がキエフを占領する" },
  { t: D(1920, 8, 13), text: "ワルシャワの戦いが赤軍を押し戻す" },
  { t: D(1920, 11, 16), text: "ウランゲリの最後の白軍がクリミアから撤退する" },
  { t: R17.kronstadt, text: "クロンシュタットの水兵が反乱を起こす" },
  { t: R17.riga, text: "ポーランドとのリガ条約。新経済政策（3月21日）" },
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
  { key: 'versailles', name: "ヴェルサイユ", with: 'Germany', t: D(1919, 6, 28) },
  { key: 'stgermain', name: "サン＝ジェルマン", with: "オーストリア", t: D(1919, 9, 10) },
  { key: 'neuilly', name: "ヌイイ", with: 'Bulgaria', t: D(1919, 11, 27) },
  { key: 'trianon', name: "トリアノン", with: "ハンガリー", t: D(1920, 6, 4) },
  { key: 'sevres', name: "セーヴル", with: "オスマン帝国（批准されず）", t: D(1920, 8, 10) },
  { key: 'lausanne', name: "ローザンヌ", with: "トルコ（セーヴルに代わる）", t: D(1923, 7, 24) },
];
const T = Object.fromEntries(TREATIES.map(x => [x.key, x.t]));
// each region's steps: blue a new (successor) state; red land taken from the defeated (by a neighbour, a plebiscite,
// the League, or as a mandate); dark the defeated states; first match wins (Britannica, by treaty)
export const PEACE_REGIONS = [
  { key: 'alsace', name: "アルザス＝ロレーヌ、フランスへ", where: t => t.country === 'France' && t.lon > 5.9 && t.lat > 47.4 && t.lat < 49.6, steps: [[1918, null], [D(1918, 11, 22), 'red']] },
  { key: 'schleswig', name: "北シュレスヴィヒ、住民投票でデンマークへ", where: t => t.country === 'Denmark' && t.lat < 55.5 && t.lon < 10, steps: [[1918, null], [D(1920, 2, 10), 'red']] },
  { key: 'silesia', name: "上シュレジエン東部、ポーランドへ", where: t => t.country === 'Poland' && t.lat < 50.8 && t.lon > 18 && t.lon < 19.2, steps: [[1918, null], [D(1922, 6, 20), 'red']] },
  { key: 'corridor', name: "ポーゼンと西プロイセン（「ポーランド回廊」）、ポーランドへ", where: t => t.country === 'Poland' && polity1914(t) === 'de', steps: [[1918, null], [T.versailles, 'red']] },
  { key: 'memel', name: "メーメル、国際連盟管理下、1923年にリトアニアが奪取", where: t => t.country === 'Lithuania' && t.lon < 21.6 && t.lat > 55.3, steps: [[1918, null], [D(1920, 2, 15), 'red']] },
  { key: 'saar', name: "ザール、1935年まで国際連盟管理下", where: t => t.country === 'Germany' && t.lon < 7.4 && t.lat < 49.65 && t.lat > 49.1, steps: [[1918, 'dark'], [D(1920, 1, 10), 'red']] },
  { key: 'rhineland', name: "ラインラント、非武装化され占領", where: t => t.country === 'Germany' && t.lon < 7.9 && t.lat > 49.0 && t.lat < 51.8, steps: [[1918, 'dark'], [D(1918, 12, 1), 'base']] },
  { key: 'germany', name: "ドイツ（ヴァイマル共和国）", where: isIn('Germany'), steps: [[1918, 'dark']] },
  { key: 'tyrol', name: "南チロル、トリエステ、イストリア、イタリアへ", where: t => t.country === 'Italy' && polity1914(t) === 'ah', steps: [[1918, null], [T.stgermain, 'red']] },
  { key: 'istria', name: "イストリア、イタリアへ", where: t => t.country === 'Croatia' && t.lon < 14.3 && t.lat < 45.5, steps: [[1918, null], [T.stgermain, 'red']] },
  { key: 'transylvania', name: "トランシルヴァニア、ルーマニアへ", where: t => t.country === 'Romania' && polity1914(t) === 'ah', steps: [[1918, null], [T.trianon, 'red']] },
  { key: 'bessarabia', name: "ベッサラビア、ルーマニアへ", where: isIn("モルドバ"), steps: [[1918, null], [D(1918, 4, 9), 'red']] },
  { key: 'thrace', name: "西トラキア、ギリシアへ", where: t => t.country === 'Greece' && t.lon > 24.6 && t.lat > 40.75 && t.lat < 41.8, steps: [[1918, 'dark'], [T.neuilly, 'red']] },
  { key: 'bulgaria', name: 'Bulgaria', where: isIn('Bulgaria'), steps: [[1918, 'dark']] },
  { key: 'syria', name: "シリアとレバノン、フランスの委任統治", where: isIn("シリア", "レバノン"), steps: [[1918, 'dark'], [D(1920, 4, 25), 'red']] },
  { key: 'iraq', name: "イラクとトランスヨルダン、イギリスの委任統治", where: isIn("イラク", "ヨルダン"), steps: [[1918, 'dark'], [D(1920, 4, 25), 'red']] },
  { key: 'turkey', name: "トルコ、国境がローザンヌで承認された", where: isIn('Turkey'), steps: [[1918, 'dark'], [T.lausanne, 'blue']] },
  { key: 'czech', name: "チェコスロバキア", where: isIn('Czechia', "スロバキア"), steps: [[1918, null], [D(1918, 10, 28), 'blue']] },
  { key: 'austria', name: "オーストリア", where: isIn("オーストリア"), steps: [[1918, null], [D(1918, 11, 12), 'blue']] },
  { key: 'hungary', name: "ハンガリー", where: isIn("ハンガリー"), steps: [[1918, null], [D(1918, 11, 16), 'blue']] },
  { key: 'poland', name: 'Poland', where: isIn('Poland'), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'yugo', name: "ユーゴスラヴィア(セルブ=クロアート=スロヴェーヌ王国)", where: t => YUGO.includes(t.country), steps: [[1918, null], [D(1918, 12, 1), 'blue']] },
  { key: 'finland', name: "フィンランド", where: isIn("フィンランド"), steps: [[1918, 'blue']] },
  { key: 'estonia', name: "エストニア", where: isIn("エストニア"), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'latvia', name: 'Latvia', where: isIn('Latvia'), steps: [[1918, null], [D(1918, 11, 18), 'blue']] },
  { key: 'lithuania', name: 'Lithuania', where: isIn('Lithuania'), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'ireland', name: "アイルランド自由国", where: isIn("アイルランド"), steps: [[1918, null], [D(1922, 12, 6), 'blue']] },
];
export const PEACE_PINS = [
  { key: 'versailles', name: "ヴェルサイユ", t: T.versailles, lon: 2.13, lat: 48.8, what: "ドイツが条約に署名（1919年6月28日）" },
  { key: 'geneva', name: "ジュネーヴ", t: D(1920, 11, 15), lon: 6.14, lat: 46.2, what: "国際連盟の第1回総会（1920年11月）" },
  { key: 'fiume', name: "フィウメ", t: D(1919, 9, 12), lon: 14.44, lat: 45.33, what: "ダンヌンツィオがイタリアのためにこの都市を奪取（1919年9月）" },
  { key: 'ruhr', name: "ルール", t: D(1923, 1, 11), lon: 7.1, lat: 51.45, what: "賠償金の未払いを理由にフランスとベルギーが占領（1923年1月）" },
];
export const PEACE_EVENTS = [
  { t: D(1918, 10, 28), text: "チェコスロヴァキアが独立を宣言する" },
  { t: D(1918, 11, 11), text: "休戦。ポーランドが復活する" },
  { t: D(1918, 12, 1), text: "セルブ＝クロアート＝スロヴェーン王国が宣言される" },
  { t: D(1919, 1, 18), text: "パリ講和会議が始まる" },
  { t: T.versailles, text: "ヴェルサイユ条約" },
  { t: T.stgermain, text: "サン＝ジェルマン：オーストリアはドイツと合同してはならない" },
  { t: D(1919, 11, 19), text: "アメリカ上院が条約と国際連盟を否決する" },
  { t: T.neuilly, text: "ヌイイ：ブルガリアがエーゲ海沿岸を失う" },
  { t: D(1920, 1, 10), text: "国際連盟が発足" },
  { t: D(1920, 4, 25), text: "サン・レモ：シリアとレバノンはフランスへ、イラクとパレスチナはイギリスへ" },
  { t: T.trianon, text: "トリアノン：ハンガリーが領土の四分の三近くを失う" },
  { t: D(1921, 5, 5), text: "ロンドン支払い計画：賠償金は132十億金マルク" },
  { t: D(1922, 12, 6), text: "アイルランド自由国" },
  { t: D(1923, 1, 11), text: "フランスとベルギーがルールを占領する" },
  { t: T.lausanne, text: "ローザンヌ：トルコの国境が承認される" },
  { t: D(1923, 10, 29), text: "トルコ共和国が宣言される" },
  { t: D(1923, 11, 15), text: "ドイツのハイパーインフレがピークに達する：1ドルが4.2兆マルク" },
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
  { year: 1921, plan: "ロンドン支払い計画", what: "総額は132十億金マルクと決定", total: 132 },
  { year: 1924, plan: "ドーズ案", what: "支払いが組み直され、年1十億から2.5十億に増える。アメリカがドイツに融資", total: null },
  { year: 1929, plan: "ヤング案", what: "総額は約112十億に削減され、59年間で支払う", total: 112 },
  { year: 1931, plan: "フーヴァー・モラトリアム", what: "すべての戦債と賠償の支払いを1年間猶予", total: null },
  { year: 1932, plan: "ローザンヌ会議", what: "最終的な3十億。支払われることはなかった", total: 3 },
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
    { key: 'de', name: 'Germany', pal: 'red', v: [13.3, 22.7, 34.3, 43.8, 36.2], of: "労働組合員" },
    { key: 'uk', name: "イギリス", pal: 'blue', v: [10.4, 16.1, 21.3, 22.1, 19.9], of: "被保険労働者" },
    { key: 'us', name: "アメリカ合衆国", pal: 'dark', v: [3.2, 8.7, 15.9, 23.6, 24.9], of: "労働力人口" },
  ],
};
// Germany's registered unemployed, annual averages, millions (Statistisches Jahrbuch)
export const DE_REGISTERED = [1.9, 3.1, 4.5, 5.6, 4.8];
export const slumpYear = c => 1929 + 4.999 * arc(frac(c / RUN), 0.04, 0.8, 0.9);   // runs 1929 → the end of 1933
export const unempAt = (s, y) => { const i = UNEMP.years.indexOf(y); return s.v[i]; };
export const DEP = { crash: D(1929, 10, 24), creditAnstalt: D(1931, 5, 11), hoover: D(1931, 6, 20), ukGold: D(1931, 9, 21), nationalGov: D(1931, 8, 24), popFront: D(1936, 6, 4), keynes: 1936, smoot: D(1930, 6, 17) };
export const SLUMP_EVENTS = [
  { t: 1929, text: "1929年10月のニューヨーク株の暴落。アメリカのドイツへの融資が枯渇する" },
  { t: 1930, text: "アメリカのスムート＝ホーリー関税法（1930年6月）。ほかの国々が報復する" },
  { t: 1931, text: "オーストリアのクレディット・アンシュタルトが破綻（1931年5月）。イギリスが金本位制を離脱（9月）" },
  { t: 1932, text: "ドイツの失業率がピークに達する。ナチ党が第一党になる（1932年7月）" },
  { t: 1933, text: "ヒトラーが首相に就任（1933年1月）。ローズヴェルトのニューディール" },
];

// ---------- 8.6 the retreat of democracy, 1919–1939 (the European map) ----------
export const DICT = { y0: D(1919, 1, 1), y1: D(1939, 4, 15) };
export const dictYear = c => DICT.y0 + (DICT.y1 - DICT.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
// each state's turn from a parliamentary government (blue) to a dictatorship (red): who and when (Britannica). The
// Soviet Union (dark) was a one-party communist dictatorship throughout. Spain is red under Primo de Rivera, blue in the
// Second Republic, and red again as Franco's Nationalists spread from 1936.
export const DICTS = [
  { key: 'hungary', name: "ハンガリー", t: D(1920, 3, 1), who: "ホルティ提督、摂政", lon: 19.2, lat: 47.1 },
  { key: 'italy', name: 'Italy', t: D(1922, 10, 31), who: "ローマ進軍後のムッソリーニ。1926年までに一党国家", lon: 13, lat: 42.6 },
  { key: 'albania', name: "アルバニア", t: D(1925, 1, 31), who: "アフメド・ゾグ（1928年から国王ゾグ）", lon: 20.1, lat: 41.1 },
  { key: 'poland', name: 'Poland', t: D(1926, 5, 12), who: "ピウスツキのクーデター", lon: 19.5, lat: 52.2 },
  { key: 'portugal', name: "ポルトガル", t: D(1926, 5, 28), who: "軍事クーデター。1933年からサラザールの新国家体制", lon: -8.2, lat: 39.6 },
  { key: 'lithuania', name: 'Lithuania', t: D(1926, 12, 17), who: "スメトナのクーデター", lon: 23.9, lat: 55.3 },
  { key: 'yugo', name: "ユーゴスラビア", t: D(1929, 1, 6), who: "アレクサンダル国王の王の独裁", lon: 19.5, lat: 44.2 },
  { key: 'germany', name: 'Germany', t: D(1933, 1, 30), who: "ヒトラーが首相に就任。1933年3月の全権委任法", lon: 10.3, lat: 51.2 },
  { key: 'austria', name: "オーストリア", t: D(1933, 3, 4), who: "ドルフスが議会なしで統治する", lon: 14.2, lat: 47.4 },
  { key: 'estonia', name: "エストニア", t: D(1934, 3, 12), who: "パッツ", lon: 25.8, lat: 58.7 },
  { key: 'latvia', name: 'Latvia', t: D(1934, 5, 15), who: "ウルマニス", lon: 25, lat: 56.9 },
  { key: 'bulgaria', name: 'Bulgaria', t: D(1934, 5, 19), who: "軍事クーデター。その後ボリス3世", lon: 25.2, lat: 42.6 },
  { key: 'greece', name: 'Greece', t: D(1936, 8, 4), who: "メタクサス", lon: 22.2, lat: 39.4 },
  { key: 'romania', name: 'Romania', t: D(1938, 2, 10), who: "カロル2世の王の独裁", lon: 25, lat: 45.9 },
  { key: 'czech', name: "チェコスロバキア", t: D(1939, 3, 15), who: "ドイツに占領され、分割された", lon: 16.5, lat: 49.6 },
];
export const SPAIN = { primo: D(1923, 9, 13), republic: D(1931, 4, 14), war: D(1936, 7, 17), franco: D(1939, 4, 1), seed: [-3.7, 42.3] };
export const DICT_STATES = { hungary: ["ハンガリー"], italy: ['Italy'], albania: ["アルバニア"], poland: ['Poland'], portugal: ["ポルトガル"], lithuania: ['Lithuania'], yugo: YUGO, germany: ['Germany'], austria: ["オーストリア"], estonia: ["エストニア"], latvia: ['Latvia'], bulgaria: ['Bulgaria'], greece: ['Greece'], romania: ['Romania', "モルドバ"], czech: ['Czechia', "スロバキア"] };
// the democracies that lasted to 1939
export const STAYED = ['United Kingdom', "アイルランド", 'France', "ベルギー", "オランダ", "スイス", 'Denmark', "ノルウェー", "スウェーデン", "フィンランド"];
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
  { name: "イギリス", where: isIn('United Kingdom'), steps: [[1936, 'blue']] },
  { name: "非占領地域(ヴィシー)のフランス", where: t => t.country === 'France' && inPoly(VICHY, t.lon, t.lat), steps: [[1936, 'blue'], [D(1940, 6, 22), 'dark'], [D(1944, 8, 20), 'blue']] },
  { name: 'France', where: isIn('France'), steps: [[1936, 'blue']] },
  { name: "フランス領北アフリカ", where: isIn("アルジェリア", "モロッコ", "チュニジア"), steps: [[1936, 'blue'], [D(1940, 6, 22), 'dark'], [D(1942, 11, 8), 'blue']] },
  { name: "ポーランド東部、1939年9月からソ連領", where: KRESY, steps: [[1936, null], [D(1939, 9, 17), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "ソ連", where: t => USSR.includes(t.country), steps: [[1936, 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "ソ連に併合されたバルト諸国", where: t => BALTIC.includes(t.country), steps: [[1936, null], [D(1940, 6, 15), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "ソ連に併合されたベッサラビア", where: isIn("モルドバ"), steps: [[1936, null], [D(1940, 6, 28), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: 'Poland', where: isIn('Poland'), steps: [[1936, null], [D(1939, 9, 1), 'blue']] },
  { name: "ノルウェーとデンマーク", where: isIn("ノルウェー", 'Denmark'), steps: [[1936, null], [D(1940, 4, 9), 'blue']] },
  { name: "低地諸国", where: isIn("オランダ", "ベルギー"), steps: [[1936, null], [D(1940, 5, 10), 'blue']] },
  { name: 'Greece', where: isIn('Greece'), steps: [[1936, null], [D(1940, 10, 28), 'blue']] },
  { name: "ユーゴスラビア", where: t => YUGO.includes(t.country), steps: [[1936, null], [D(1941, 4, 6), 'blue']] },
  { name: "チェコスロバキア", where: isIn('Czechia', "スロバキア"), steps: [[1936, null], [D(1945, 1, 1), 'blue']] },
  { name: "イタリア、陣営を変えた", where: isIn('Italy'), steps: [[1936, null], [D(1943, 10, 13), 'blue']] },
  { name: "ルーマニア、陣営を変えた", where: isIn('Romania'), steps: [[1936, null], [D(1944, 8, 23), 'blue']] },
  { name: "ブルガリア、陣営を変えた", where: isIn('Bulgaria'), steps: [[1936, null], [D(1944, 9, 9), 'blue']] },
  { name: "アルバニア", where: isIn("アルバニア"), steps: [[1936, null], [D(1944, 11, 29), 'blue']] },
  { name: "ドイツとオーストリア、占領された", where: isIn('Germany', "オーストリア"), steps: [[1936, null], [D(1945, 3, 25), 'blue']] },
];
// Axis rule (red): each region taken from `seed` over `on` and lost over `off` (from `back`, or toward `seed` when
// `inward`). The aggressors' homelands are red from the start. Dates: Britannica, by campaign.
export const AXIS_RULE = [
  { key: 'germany', name: 'Germany', where: isIn('Germany'), on: [1933, 1933], off: [D(1945, 1, 12), D(1945, 5, 8)], seed: [13.4, 52.5], inward: true },
  { key: 'italy-s', name: "南イタリア", where: t => t.country === 'Italy' && t.lat < 41.5, on: [1936, 1936], off: [D(1943, 7, 10), D(1943, 10, 1)], back: [14.5, 37.3] },
  { key: 'italy-c', name: "中部イタリア", where: t => t.country === 'Italy' && t.lat < 44, on: [1936, 1936], off: [D(1944, 6, 4), D(1944, 9, 1)], back: [12.5, 41.9] },
  { key: 'italy-n', name: "北イタリア", where: isIn('Italy'), on: [1936, 1936], off: [D(1945, 4, 9), D(1945, 5, 2)], back: [11, 44] },
  { key: 'austria', name: "オーストリア", where: isIn("オーストリア"), on: [D(1938, 3, 12), D(1938, 3, 13)], seed: [13, 48], off: [D(1945, 3, 29), D(1945, 5, 8)], back: [17, 48] },
  { key: 'sudeten', name: "ズデーテン地方", where: t => t.country === 'Czechia' && (t.lat > 50.3 || t.lon < 13.7 || (t.lat < 49 && t.lon < 15)), on: [D(1938, 10, 1), D(1938, 10, 10)], seed: [14, 50.6], off: [D(1945, 4, 15), D(1945, 5, 9)], back: [17, 49.5] },
  { key: 'czech', name: "ボヘミア、モラヴィア、スロヴァキア", where: isIn('Czechia', "スロバキア"), on: [D(1939, 3, 15), D(1939, 3, 16)], seed: [14.4, 50.1], off: [D(1944, 12, 1), D(1945, 5, 9)], back: [21, 48.7] },
  { key: 'memel', name: "メーメル", where: t => t.country === 'Lithuania' && t.lon < 21.6 && t.lat > 55.3, on: [D(1939, 3, 23), D(1939, 3, 24)], seed: [21.1, 55.7], off: [D(1945, 1, 20), D(1945, 1, 28)], back: [22, 55.5] },
  { key: 'albania', name: "アルバニア", where: isIn("アルバニア"), on: [D(1939, 4, 7), D(1939, 4, 12)], seed: [19.4, 41.3], off: [D(1944, 10, 1), D(1944, 11, 29)], back: [20, 40] },
  { key: 'poland', name: "ポーランド西部と中部", where: t => t.country === 'Poland' && !BIALYSTOK(t), on: [D(1939, 9, 1), D(1939, 10, 6)], seed: [15.5, 52.5], off: [D(1944, 7, 20), D(1945, 2, 1)], back: [24, 51.5] },
  { key: 'kresy', name: "ポーランド東部(1939年9月からソ連領)", where: KRESY, on: [D(1941, 6, 22), D(1941, 7, 10)], seed: [23.5, 52], off: [D(1944, 3, 20), D(1944, 7, 28)], back: [28, 50] },
  { key: 'denmark', name: 'Denmark', where: isIn('Denmark'), on: [D(1940, 4, 9), D(1940, 4, 10)], seed: [9.5, 55], off: [D(1945, 5, 4), D(1945, 5, 6)], back: [12, 56] },
  { key: 'norway', name: "ノルウェー", where: isIn("ノルウェー"), on: [D(1940, 4, 9), D(1940, 6, 10)], seed: [10.7, 59.9], off: [D(1945, 5, 7), D(1945, 5, 9)], back: [10.7, 59.9] },
  { key: 'lowc', name: "オランダとベルギー", where: isIn("オランダ", "ベルギー"), on: [D(1940, 5, 10), D(1940, 5, 28)], seed: [6.2, 50.8], off: [D(1944, 9, 3), D(1945, 5, 5)], back: [3.2, 50.6] },
  { key: 'france', name: "占領下のフランス", where: t => t.country === 'France' && !inPoly(VICHY, t.lon, t.lat), on: [D(1940, 5, 13), D(1940, 6, 22)], seed: [4.95, 49.7], off: [D(1944, 6, 6), D(1944, 9, 15)], back: [-0.6, 49.3] },
  { key: 'vichy', name: "ヴィシー・フランス、占領下", where: t => t.country === 'France', on: [D(1942, 11, 11), D(1942, 11, 12)], seed: [3, 46], off: [D(1944, 8, 15), D(1944, 9, 10)], back: [6.5, 43.2] },
  { key: 'tunisia', name: "チュニジア", where: isIn("チュニジア"), on: [D(1942, 11, 9), D(1942, 11, 25)], seed: [10.2, 36.8], off: [D(1943, 3, 20), D(1943, 5, 13)], back: [10, 33] },
  { key: 'hungary', name: "ハンガリー", where: isIn("ハンガリー"), on: [D(1940, 11, 20), D(1940, 11, 21)], seed: [19, 47.5], off: [D(1944, 10, 1), D(1945, 4, 4)], back: [22, 47] },
  { key: 'romania', name: 'Romania', where: isIn('Romania'), on: [D(1940, 11, 23), D(1940, 11, 24)], seed: [26.1, 44.4], off: [D(1944, 8, 20), D(1944, 9, 5)], back: [28, 47] },
  { key: 'bulgaria', name: 'Bulgaria', where: isIn('Bulgaria'), on: [D(1941, 3, 1), D(1941, 3, 2)], seed: [23.3, 42.7], off: [D(1944, 9, 5), D(1944, 9, 16)], back: [28, 43.5] },
  { key: 'yugo', name: "ユーゴスラビア", where: t => YUGO.includes(t.country), on: [D(1941, 4, 6), D(1941, 4, 17)], seed: [15, 46], off: [D(1944, 9, 20), D(1945, 5, 15)], back: [22.5, 44] },
  { key: 'greece', name: 'Greece', where: isIn('Greece'), on: [D(1941, 4, 6), D(1941, 6, 1)], seed: [22.5, 41.3], off: [D(1944, 9, 20), D(1944, 11, 4)], back: [23.7, 38] },
  { key: 'crimea', name: "クリミア", where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4, on: [D(1941, 9, 26), D(1942, 7, 4)], seed: [33.5, 46.1], off: [D(1944, 4, 8), D(1944, 5, 12)], back: [34.5, 46.1] },
  { key: 'baltic', name: "バルト諸国", where: t => BALTIC.includes(t.country), on: [D(1941, 6, 22), D(1941, 8, 28)], seed: [21.5, 55.5], off: [D(1944, 7, 13), D(1944, 10, 15)], back: [28, 56] },
  { key: 'moldova', name: "ベッサラビア", where: isIn("モルドバ"), on: [D(1941, 7, 2), D(1941, 7, 26)], seed: [27.5, 47.5], off: [D(1944, 4, 1), D(1944, 8, 24)], back: [30, 47] },
  { key: 'east41w', name: "ベラルーシとウクライナ西部", where: t => ['Russia', 'Ukraine', 'Belarus'].includes(t.country) && inPoly(EAST41, t.lon, t.lat) && t.lon < 30.6, on: [D(1941, 6, 22), D(1941, 9, 19)], seed: [24, 52], off: [D(1943, 12, 24), D(1944, 7, 28)], back: [31, 51] },
  { key: 'east41e', name: "ロシア西部とウクライナ東部", where: t => ['Russia', 'Ukraine', 'Belarus'].includes(t.country) && inPoly(EAST41, t.lon, t.lat), on: [D(1941, 7, 10), D(1941, 12, 5)], seed: [30.5, 52], off: [D(1943, 2, 16), D(1943, 12, 1)], back: [39, 50] },
  { key: 'east42', name: "スターリングラードとカフカスへ", where: t => ['Russia', 'Ukraine'].includes(t.country) && inPoly(EAST42, t.lon, t.lat), on: [D(1942, 6, 28), D(1942, 9, 13)], seed: [38.5, 49.5], off: [D(1942, 11, 19), D(1943, 3, 1)], back: [45, 48] },
  { key: 'finland', name: "フィンランド(ソ連と交戦中)", where: isIn("フィンランド"), on: [D(1941, 6, 25), D(1941, 6, 26)], seed: [25, 61], off: [D(1944, 9, 19), D(1944, 9, 20)], back: [30, 62] },
];
// the Axis's greatest extent in Europe: November 1942 (the front at Stalingrad and in the Caucasus; Vichy occupied)
export const AXIS_PEAK = D(1942, 11, 19);   // the day the Soviet counteroffensive at Stalingrad began
export const AXIS_PINS = [
  { key: 'rhine', name: "ラインラント", t: D(1936, 3, 7), lon: 7.0, lat: 50.6, pal: 'red', what: "ヒトラーがラインラントを再軍備化" },
  { key: 'guernica', name: "ゲルニカ", t: D(1937, 4, 26), lon: -2.68, lat: 43.31, pal: 'ink', what: "ドイツとイタリアの爆撃機がフランコのために町を破壊した" },
  { key: 'munich', name: "ミュンヘン", t: D(1938, 9, 30), lon: 11.6, lat: 48.1, pal: 'ink', what: "ミュンヘン協定：ズデーテン地方がドイツへ" },
  { key: 'pact', name: "モスクワ", t: D(1939, 8, 23), lon: 37.6, lat: 55.75, pal: 'dark', what: "独ソ不可侵条約" },
  { key: 'dunkirk', name: "ダンケルク", t: D(1940, 5, 26), lon: 2.37, lat: 51.03, pal: 'blue', what: "約338,000人の連合国軍兵士がイギリスへ撤退した" },
  { key: 'london', name: "ロンドン", t: D(1940, 9, 7), lon: -0.13, lat: 51.5, pal: 'blue', what: "ロンドン大空襲（1940年9月〜1941年5月）" },
  { key: 'stalingrad', name: "スターリングラード", t: D(1943, 2, 2), lon: 44.5, lat: 48.7, pal: 'blue', what: "ドイツ第6軍が降伏" },
  { key: 'kursk', name: "クルスク", t: D(1943, 7, 5), lon: 36.2, lat: 51.7, pal: 'blue', what: "東部戦線でドイツ最後の攻勢が失敗する" },
  { key: 'normandy', name: "ノルマンディー", t: D(1944, 6, 6), lon: -0.6, lat: 49.3, pal: 'blue', what: "Dデー:連合軍がフランスに上陸" },
  { key: 'berlin', name: "ベルリン", t: D(1945, 4, 16), lon: 13.4, lat: 52.5, pal: 'blue', what: "ソ連軍がベルリンを占領する。ヒトラー自殺（4月30日）" },
];
export const AXIS_EVENTS = [
  ...AXIS_PINS.map(p => ({ t: p.t, text: p.what })),
  { t: D(1935, 10, 3), text: "イタリアがエチオピアに侵攻。連盟の制裁は失敗" },
  { t: D(1936, 7, 17), text: "スペイン内戦が始まる。ドイツとイタリアがフランコを支援する" },
  { t: D(1936, 10, 25), text: "ローマ＝ベルリン枢軸" },
  { t: D(1938, 3, 12), text: "ドイツがオーストリアを併合(アンシュルス)" },
  { t: D(1939, 3, 15), text: "ドイツがプラハを占領する：ミュンヘン協定が破られる" },
  { t: D(1939, 3, 31), text: "イギリスとフランスがポーランドの安全を保障する" },
  { t: D(1939, 4, 7), text: "イタリアがアルバニアに侵攻する" },
  { t: D(1939, 9, 1), text: "ドイツがポーランドに侵攻。イギリスとフランスが宣戦(9月3日)" },
  { t: D(1939, 9, 17), text: "ソ連がポーランド東部に侵攻" },
  { t: D(1940, 4, 9), text: "ドイツがデンマークとノルウェーに侵攻" },
  { t: D(1940, 5, 10), text: "ドイツが低地諸国とフランスを攻撃する。チャーチルが首相に就任" },
  { t: D(1940, 6, 22), text: "フランスが休戦協定に調印。ヴィシーが南部を統治" },
  { t: D(1940, 7, 10), text: "バトル・オブ・ブリテンが始まる" },
  { t: D(1941, 4, 6), text: "ドイツがユーゴスラヴィアとギリシアに侵攻" },
  { t: D(1941, 6, 22), text: "バルバロッサ作戦:ドイツがソ連に侵攻" },
  { t: D(1941, 12, 5), text: "モスクワ前面でのソ連の反攻" },
  { t: D(1941, 12, 11), text: "ドイツがアメリカに宣戦する" },
  { t: D(1942, 11, 8), text: "連合国軍が北アフリカに上陸する。ドイツがヴィシー・フランスを占領する" },
  { t: D(1943, 7, 10), text: "連合国軍がシチリアに上陸する" },
  { t: D(1943, 9, 8), text: "イタリアが降伏する。ドイツが北部を占領する" },
  { t: D(1944, 6, 22), text: "バグラチオン作戦がドイツ中央軍集団を壊滅させる" },
  { t: D(1944, 8, 25), text: "パリ解放" },
  { t: D(1945, 5, 8), text: "ドイツが無条件降伏する" },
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
  { key: 'chelmno', name: "ヘウムノ", t: D(1941, 12, 8), when: "1941年12月", lon: 18.73, lat: 52.15, n: "少なくとも152,000人" },
  { key: 'belzec', name: "ベウジェツ", t: D(1942, 3, 17), when: "1942年3月", lon: 23.46, lat: 50.37, n: "約435,000人" },
  { key: 'sobibor', name: "ソビボル", t: D(1942, 5, 1), when: "1942年5月", lon: 23.59, lat: 51.45, n: "少なくとも167,000人" },
  { key: 'treblinka', name: "トレブリンカ", t: D(1942, 7, 23), when: "1942年7月", lon: 22.05, lat: 52.63, n: "約925,000人" },
  { key: 'auschwitz', name: "アウシュヴィッツ＝ビルケナウ", t: D(1942, 3, 1), when: "1942年初め", lon: 19.18, lat: 50.03, n: "約1百万人" },
];
export const CENTERS_TOTAL = 2.7;   // million (USHMM)
// the steps the page traces, and where they happened (USHMM; Britannica)
export const HOLO_PINS = [
  { key: 'nuremberg', name: "ニュルンベルク", t: D(1935, 9, 15), lon: 11.08, lat: 49.45, pal: 'ink', what: "ニュルンベルク法がユダヤ人から市民権を奪う" },
  { key: 'vienna', name: "ウィーン", t: D(1938, 11, 9), lon: 16.37, lat: 48.21, pal: 'ink', what: "水晶の夜：ドイツとオーストリア各地でシナゴーグが焼かれる" },
  { key: 'lodz', name: "ウッチ", t: D(1940, 4, 30), lon: 19.46, lat: 51.76, pal: 'ink', what: "ウッチ・ゲットーが封鎖される" },
  { key: 'warsaw', name: "ワルシャワ", t: D(1940, 11, 15), lon: 21.0, lat: 52.23, pal: 'ink', what: "ワルシャワ・ゲットーが封鎖される。1943年4月に蜂起" },
  { key: 'babyn', name: "バビ・ヤール", t: D(1941, 9, 29), lon: 30.45, lat: 50.47, pal: 'ink', what: "ドイツ軍部隊が二日間でキーウのユダヤ人33,771人を射殺する" },
  { key: 'wannsee', name: "ヴァンゼー", t: D(1942, 1, 20), lon: 13.17, lat: 52.43, pal: 'ink', what: "官僚たちが「最終解決」を調整する" },
  { key: 'copenhagen', name: "コペンハーゲン", t: D(1943, 10, 1), lon: 12.57, lat: 55.68, pal: 'blue', what: "デンマーク人が約7,200人のユダヤ人を船でスウェーデンへ逃がす" },
];
export const HOLO_EVENTS = [
  { t: D(1933, 1, 30), text: "ヒトラーが首相に就任する" },
  { t: D(1933, 4, 1), text: "ユダヤ人商店の全国的なボイコット。ユダヤ人が公務員から追放される" },
  { t: D(1935, 9, 15), text: "ニュルンベルク法" },
  { t: D(1938, 11, 9), text: "水晶の夜。約30,000人のユダヤ人男性が強制収容所に送られる" },
  { t: D(1939, 9, 1), text: "ドイツがポーランドに侵攻する：約2百万人のユダヤ人がドイツの支配下に入る" },
  { t: D(1939, 10, 1), text: "「T4作戦」：障害者の殺害が始まる" },
  { t: D(1940, 4, 30), text: "ウッチ・ゲットーが封鎖される" },
  { t: D(1940, 11, 15), text: "ワルシャワ・ゲットーが封鎖される" },
  { t: D(1941, 6, 22), text: "ソ連侵攻：アインザッツグルッペンが前線の背後でユダヤ人を射殺する" },
  { t: D(1941, 9, 29), text: "バビ・ヤール" },
  { t: D(1941, 12, 8), text: "ヘウムノでガス殺が始まる" },
  { t: D(1942, 1, 20), text: "ヴァンゼー会議" },
  { t: D(1942, 3, 17), text: "ラインハルト作戦：ベウジェツ、続いてソビボルとトレブリンカ" },
  { t: D(1942, 7, 22), text: "ワルシャワ・ゲットーからトレブリンカへの移送が始まる" },
  { t: D(1943, 4, 19), text: "ワルシャワ・ゲットー蜂起" },
  { t: D(1943, 10, 1), text: "デンマークのユダヤ人の救出" },
  { t: D(1944, 5, 15), text: "約437,000人のユダヤ人がハンガリーから移送される。大半はアウシュヴィッツへ" },
  { t: D(1944, 7, 23), text: "ソ連軍がマイダネクに到達する" },
  { t: D(1945, 1, 27), text: "ソ連軍がアウシュヴィッツを解放する" },
  { t: D(1945, 4, 15), text: "イギリス軍がベルゲン＝ベルゼンに入る" },
  { t: D(1945, 5, 8), text: "ドイツが降伏" },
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
  { row: 0, y: 1900, name: "プランク：エネルギーは量子として存在する" },
  { row: 0, y: 1905, name: "アインシュタイン：特殊相対性理論" },
  { row: 0, y: 1911, name: "ラザフォード：原子核" },
  { row: 0, y: 1913, name: "ボーアの原子模型" },
  { row: 0, y: 1915, name: "アインシュタイン：一般相対性理論" },
  { row: 0, y: 1926, name: "シュレーディンガーの波動方程式" },
  { row: 0, y: 1927, name: "ハイゼンベルク：不確定性原理" },
  { row: 0, y: 1938, name: "ハーンとシュトラスマンがウラン原子核を分裂させる" },
  { row: 0, y: 1942, name: "フェルミの原子炉：最初の連鎖反応" },
  { row: 0, y: 1945, name: "原子爆弾" },
  { row: 1, y: 1900, name: "フロイト『夢判断』" },
  { row: 1, y: 1907, name: "ピカソ『アヴィニョンの娘たち』：キュビスム" },
  { row: 1, y: 1916, name: "チューリッヒのキャバレー・ヴォルテールでのダダ" },
  { row: 1, y: 1919, name: "バウハウス、ヴァイマル" },
  { row: 1, y: 1922, name: "ジョイスの『ユリシーズ』、エリオットの『荒地』" },
  { row: 1, y: 1924, name: "ブルトンの『シュルレアリスム宣言』" },
  { row: 1, y: 1929, name: "レマルク『西部戦線異状なし』" },
  { row: 1, y: 1937, name: "ピカソ『ゲルニカ』" },
  { row: 1, y: 1943, name: "サルトル『存在と無』" },
  { row: 2, y: 1906, name: "フィンランド：女性が投票権を得る、ヨーロッパ初" },
  { row: 2, y: 1913, name: "ノルウェー：女性が投票権を得る" },
  { row: 2, y: 1918, name: "イギリス（30歳以上の女性）、ドイツ：女性が投票権を得る" },
  { row: 2, y: 1928, name: "イギリス：女性に平等な条件で選挙権" },
  { row: 2, y: 1944, name: "フランス：女性が選挙権を獲得する" },
];
export const ROWS = ['science', "思想と芸術", "女性と社会"];
export const cultureNow = (y, row) => { let e = null; for (const x of CULTURE) if (x.row === row && x.y <= y + 1e-6) e = x; return e; };
// women's work in the First World War (Britannica; Imperial War Museums): Britain's munitions workers
export const WOMEN = { munitions: "百万人近く" };

// ---------- 8.11 one conflict causing the next: the chain, built a link at a time ----------
// col: column left to right; kind: war (red), economic (blue), political (dark), result (paper)
export const CHAIN = [
  { key: 'imperial', name: "帝国間の対立", col: 0, row: 0, kind: 'political' },
  { key: 'alliances', name: "同盟システム", col: 0, row: 1, kind: 'political' },
  { key: 'militarism', name: "軍国主義と戦争計画", col: 0, row: 2, kind: 'political' },
  { key: 'nationalism', name: 'nationalism', col: 0, row: 3, kind: 'political' },
  { key: 'ww1', name: "第一次世界大戦", col: 1, row: 1.5, kind: 'war' },
  { key: 'russia', name: "ロシア革命", col: 2, row: 0, kind: 'political' },
  { key: 'versailles', name: "ヴェルサイユ体制", col: 2, row: 1.5, kind: 'political' },
  { key: 'debts', name: "戦債と賠償", col: 2, row: 3, kind: 'economic' },
  { key: 'appease', name: "宥和政策", col: 3, row: 0, kind: 'political' },
  { key: 'fascism', name: "ファシズムとナチズム", col: 3, row: 1.5, kind: 'political' },
  { key: 'depression', name: "世界恐慌", col: 3, row: 3, kind: 'economic' },
  { key: 'ww2', name: "第二次世界大戦", col: 4, row: 1.5, kind: 'war' },
  { key: 'holocaust', name: "ホロコースト", col: 5, row: 0.5, kind: 'result' },
  { key: 'coldwar', name: "分断されたヨーロッパ", col: 5, row: 2.5, kind: 'result' },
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
