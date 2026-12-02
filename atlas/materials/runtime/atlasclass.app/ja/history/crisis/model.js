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
  if (["チェコ", "スロバキア", "ハンガリー"].includes(c)) return 'austria';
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
  if (['United Kingdom', "アイルランド"].includes(c)) return 'britain';
  if (['Russia', "ベラルーシ", "リトアニア", "ラトビア", "エストニア", "モルドバ"].includes(c) || c === 'Ukraine') return 'russia';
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
  { y: D(1789, 7, 14), text: "バスティーユ陥落。フランスで革命" },
  { y: D(1792, 4, 20), text: "フランスがオーストリアに宣戦" },
  { y: D(1792, 9, 21), text: "王政廃止:フランスは共和国に" },
  { y: D(1795, 1, 19), text: "バタヴィア共和国、最初の姉妹共和国" },
  { y: D(1797, 10, 17), text: "カンポ・フォルミオ条約:オーストリアがベルギーを割譲" },
  { y: D(1799, 11, 9), text: "ブリュメール:ナポレオンが第一統領として権力を握る" },
  { y: D(1801, 7, 15), text: "教皇ピウス7世との政教協約" },
  { y: D(1804, 3, 21), text: "民法典の公布" },
  { y: D(1804, 12, 2), text: "ナポレオンが自ら皇帝の冠をかぶる" },
  { y: D(1805, 10, 21), text: "トラファルガー:イギリスが制海権を保つ" },
  { y: D(1805, 12, 2), text: "アウステルリッツ:オーストリアとロシアが敗れる" },
  { y: D(1806, 7, 12), text: "ライン同盟。神聖ローマ帝国の終わり(8月)" },
  { y: D(1806, 11, 21), text: "ベルリン勅令:大陸封鎖令" },
  { y: D(1807, 7, 7), text: "ロシア、プロイセンとのティルジット条約" },
  { y: D(1808, 5, 2), text: "マドリードの蜂起。スペイン戦争" },
  { y: D(1809, 7, 6), text: "ヴァグラム:オーストリアが再び敗れる" },
  { y: D(1810, 7, 9), text: "オランダを併合:帝国は頂点近くに" },
  { y: D(1812, 6, 24), text: "大陸軍がニーメン川を渡りロシアへ" },
  { y: D(1812, 9, 14), text: "ナポレオンがモスクワに入る" },
  { y: D(1812, 10, 19), text: "モスクワからの退却が始まる" },
  { y: D(1812, 11, 26), text: "ベレジナ川の渡河" },
  { y: D(1813, 10, 16), text: "ライプツィヒ、諸国民戦争" },
  { y: D(1814, 4, 6), text: "ナポレオン退位。エルバ島へ追放" },
  { y: D(1815, 3, 1), text: "ナポレオンが復帰:百日天下" },
  { y: D(1815, 6, 18), text: "ワーテルロー" },
];
export const empEvent = y => last(EMP_EVENTS, y);
// the battles, each pin rising in its year: red a French victory, blue a French defeat (or a rising against France)
export const BATTLES = [
  { key: 'marengo', name: "マレンゴ", y: D(1800, 6, 14), lon: 8.75, lat: 44.9, win: 1, text: "オーストリアがイタリアで敗れる" },
  { key: 'trafalgar', name: "トラファルガー", y: D(1805, 10, 21), lon: -6.04, lat: 36.18, win: 0, text: "ネルソンがフランスとスペインの艦隊を壊滅させる" },
  { key: 'austerlitz', name: "アウステルリッツ", y: D(1805, 12, 2), lon: 16.76, lat: 49.13, win: 1, text: "オーストリアとロシアが敗れる" },
  { key: 'jena', name: "イエナ", y: D(1806, 10, 14), lon: 11.59, lat: 50.93, win: 1, text: "プロイセンが粉砕される" },
  { key: 'friedland', name: "フリートラント", y: D(1807, 6, 14), lon: 21.0, lat: 54.45, win: 1, text: "ロシアが敗れる。ティルジットで講和" },
  { key: 'madrid', name: "マドリード", y: D(1808, 5, 2), lon: -3.7, lat: 40.42, win: 0, text: "5月2日の蜂起。ゲリラ戦" },
  { key: 'wagram', name: "ヴァグラム", y: D(1809, 7, 6), lon: 16.56, lat: 48.3, win: 1, text: "オーストリアが再び敗れる" },
  { key: 'borodino', name: "ボロジノ", y: D(1812, 9, 7), lon: 35.82, lat: 55.52, win: 1, text: "モスクワへの途上での、犠牲の大きな勝利" },
  { key: 'leipzig', name: "ライプツィヒ", y: D(1813, 10, 16), lon: 12.37, lat: 51.34, win: 0, text: "諸国民戦争" },
  { key: 'waterloo', name: "ワーテルロー", y: D(1815, 6, 18), lon: 4.41, lat: 50.68, win: 0, text: "ウェリントンとブリュッヒャーが百日天下を終わらせる" },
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
  { key: 'clergy', name: "第一身分", who: "聖職者", pop: 0.5, land: 10, deputies: 300, pal: 'blue' },
  { key: 'nobles', name: "第二身分", who: "貴族", pop: 1.5, land: 25, deputies: 300, pal: 'dark' },
  { key: 'third', name: "第三身分", who: "その他すべて:農民、労働者、ブルジョワジー", pop: 98, land: 65, deputies: 600, pal: 'red' },
];
export const EG = { opened: D(1789, 5, 5), doubled: D(1788, 12, 27), assembly: D(1789, 6, 17), oath: D(1789, 6, 20), perPawn: 50, peoplePawns: 200 };
// the estates' run: the people (0–.2), the land they own (.2–.35), their deputies seated (.35–.5), the vote by order
// (.5–.65), the Third Estate walking out to form the National Assembly (.65–.8); hold; then all back (.9–1)
export const ESTU = { people: [0.03, 0.2], land: [0.2, 0.35], seat: [0.35, 0.5], order: [0.5, 0.62], assembly: [0.65, 0.8] };
export const estPhase = c => { const u = frac(c / RUN); return u < ESTU.land[0] ? 'people' : u < ESTU.seat[0] ? 'land' : u < ESTU.order[0] ? 'seat' : u < ESTU.assembly[0] ? 'order' : u < 0.9 ? 'assembly' : 'back'; };
export const estBack = c => 1 - smooth(0.9, 0.99, frac(c / RUN));
export const CRISIS = { debtShare: "約半数", americanWar: "10億リーヴル以上", notables: 1787, breadPeak: D(1789, 7, 14) };

// ---------- 5.2 and 5.3: the world of the sea powers, 1650 → 1815 ----------
// kind: brit Britain (red), fr France (blue), dutch the Dutch Republic (dark). Each region's course: [year, kind]
export const OVERSEAS = [
  { key: 'thirteen', name: "13 植民地", where: t => ['NH', 'MA', 'ME', 'RI', 'CT', 'PA', 'DE', 'MD', 'VA', 'VT'].includes(t.state), steps: [[1650, 'brit'], [D(1783, 9, 3), null]] },
  { key: 'newneth', name: "ニューネーデルラント、のちのニューヨーク", where: t => ['NY', 'NJ'].includes(t.state), steps: [[1650, 'dutch'], [D(1664, 9, 8), 'brit'], [D(1783, 9, 3), null]] },
  { key: 'carolina', name: "カロライナとジョージア", where: t => ['NC', 'SC', 'GA'].includes(t.state), steps: [[1663, 'brit'], [D(1783, 9, 3), null]] },
  { key: 'ohio', name: "オハイオ地方と五大湖", where: t => ['OH', 'IN', 'IL', 'MI', 'WI', 'KY', 'TN', 'WV', 'AL', 'MS'].includes(t.state), steps: [[1682, 'fr'], [D(1763, 2, 10), 'brit'], [D(1783, 9, 3), null]] },
  { key: 'louisiana', name: "ルイジアナ", where: t => ['LA', 'AR', 'MO', 'IA', 'MN', 'KS', 'NE', 'OK', 'SD', 'ND', 'MT', 'WY', 'CO'].includes(t.state), steps: [[1682, 'fr'], [D(1762, 11, 3), null], [D(1800, 10, 1), 'fr'], [D(1803, 4, 30), null]] },
  { key: 'florida', name: "フロリダ", where: t => t.state === 'FL', steps: [[D(1763, 2, 10), 'brit'], [D(1783, 9, 3), null]] },
  { key: 'quebec', name: "カナダ(ヌーヴェル・フランス)", where: t => t.country === 'Canada' && t.lat < 52 && t.lon > -82 && t.lon < -62, steps: [[1650, 'fr'], [D(1763, 2, 10), 'brit']] },
  { key: 'acadia', name: "アカディア(ノヴァスコシア)", where: t => t.country === 'Canada' && t.lon >= -67 && t.lon < -59 && t.lat < 47.5, steps: [[1650, 'fr'], [D(1713, 4, 11), 'brit']] },
  { key: 'newfoundland', name: "ニューファンドランド", where: t => t.country === 'Canada' && t.lon >= -59.5 && t.lat > 46.5 && t.lat < 52, steps: [[1650, 'brit']] },
  { key: 'hudson', name: "ルパート・ランド(ハドソン湾会社)", where: t => t.country === 'Canada' && t.lat >= 52 && t.lat < 62 && t.lon > -105, steps: [[D(1670, 5, 2), 'brit']] },
  { key: 'guiana', name: "フランス領ギアナ", where: t => t.country === 'France' && t.lat < 10, steps: [[1664, 'fr']] },
  { key: 'suriname', name: 'Suriname', where: t => t.country === 'Suriname', steps: [[1667, 'dutch']] },
  { key: 'senegal', name: "セネガル(サン=ルイ)", where: t => t.country === 'Senegal', steps: [[1659, 'fr'], [D(1758, 5, 1), 'brit'], [D(1779, 1, 30), 'fr']] },
  { key: 'cape', name: "ケープ植民地", where: t => t.country === 'South Africa' && t.lat < -30 && t.lon < 26, steps: [[D(1652, 4, 6), 'dutch'], [D(1806, 1, 18), 'brit']] },
  { key: 'bengal', name: "ベンガル", where: t => (t.country === 'India' && t.lat > 21 && t.lon > 84.5) || t.country === 'Bangladesh', steps: [[D(1757, 6, 23), 'brit']] },
  { key: 'south', name: "南インド(カルナータカ)", where: t => t.country === 'India' && t.lat < 15, steps: [[1749, 'fr'], [D(1761, 1, 15), null], [D(1799, 5, 4), 'brit']] },
  { key: 'india', name: "1805年までのイギリス領インドの残り", where: t => t.country === 'India' && t.lat >= 15 && !(t.lat > 21 && t.lon > 84.5) && !(t.lon < 75.5 && t.lat > 21) && t.lat < 30, steps: [[D(1803, 9, 11), 'brit']] },
  { key: 'ceylon', name: "セイロン", where: t => t.country === 'Sri Lanka', steps: [[D(1658, 6, 1), 'dutch'], [D(1796, 2, 15), 'brit']] },
  { key: 'indies', name: "オランダ領東インド", where: t => t.country === 'Indonesia', steps: [[1650, 'dutch']] },
  { key: 'australia', name: "ニューサウスウェールズ", where: t => t.country === 'Australia' && t.lon > 141, steps: [[D(1788, 1, 26), 'brit']] },
];
export const overAt = (r, y) => { let k = null; for (const [a, v] of r.steps) if (a <= y) k = v; return k; };
export const GLOBE = { y0: 1650, y1: 1815 };
export const globeYear = c => GLOBE.y0 + (GLOBE.y1 - GLOBE.y0) * arc(frac(c / RUN), 0.04, 0.8, 0.9);
// 5.2: the trade routes, each its own power's colour (kind as above)
export const ROUTES = [
  { key: 'tri_brit', kind: 'brit', name: "イギリスの大西洋三角貿易:工業製品をアフリカへ、奴隷にされた人々をジャマイカへ、砂糖を本国へ", short: "イギリスの三角貿易", pts: [[-3, 53.4], [-10, 44], [-17, 21], [-8, 6], [2.5, 4.5], [-20, 6], [-45, 13], [-77, 17.5], [-74, 27], [-50, 41], [-20, 51], [-3, 53.4]] },
  { key: 'tri_fr', kind: 'fr', name: "フランスの大西洋三角貿易:ナントからセネガルとウイダへ、サン=ドマングへ、そして本国へ", short: "フランスの三角貿易", pts: [[-1.55, 47.2], [-14, 38], [-17.4, 14.7], [-6, 3], [2.1, 4.2], [-28, 8], [-60, 15], [-72.3, 19.8], [-58, 30], [-28, 43], [-1.55, 47.2]] },
  { key: 'voc', kind: 'dutch', name: "オランダ東インド会社:アムステルダム、ケープ、バタヴィア", short: "オランダからバタヴィアへ", pts: [[4.9, 52.4], [-6, 47], [-17, 28], [-24, 2], [2, -30], [18.4, -35.5], [40, -39], [80, -36], [100, -20], [106.8, -6.1]] },
  { key: 'eic', kind: 'brit', name: "イギリス東インド会社:ロンドンからボンベイ、マドラス、カルカッタ、広東へ", short: "イギリスからインドと中国へ", pts: [[0, 51.5], [-8, 46], [-21, 26], [-29, 0], [-5, -28], [18.4, -37], [48, -24], [60, 3], [72.8, 18.9], [78, 5.5], [80.3, 13.1], [88.3, 21.5], [93, 13], [98, 5], [104, 1.5], [110, 10], [113.3, 23.1]] },
];
// 5.2: the ports of the trade (pins; the sugar islands are too small for the map's tiles)
export const PORTS = [
  { name: "リヴァプール", lon: -3, lat: 53.4, kind: 'brit' }, { name: "ナント", lon: -1.55, lat: 47.2, kind: 'fr' }, { name: "アムステルダム", lon: 4.9, lat: 52.4, kind: 'dutch' },
  { name: "ウイダ", lon: 2.1, lat: 6.35, kind: 'fr' }, { name: "ジャマイカ", lon: -77.3, lat: 18.1, kind: 'brit' }, { name: "サン=ドマング", lon: -72.3, lat: 19.0, kind: 'fr' },
  { name: "バタヴィア", lon: 106.8, lat: -6.1, kind: 'dutch' }, { name: "カルカッタ", lon: 88.3, lat: 22.6, kind: 'brit' }, { name: "広東", lon: 113.3, lat: 23.1, kind: 'brit' },
];
// 5.3: the battles of the rivalry, red a British victory, blue a French (or French-allied) one
export const RIVAL_PINS = [
  { key: 'plassey', name: "プラッシー", y: D(1757, 6, 23), lon: 88.25, lat: 23.8, win: 'brit', text: "ロバート・クライヴが東インド会社のためにベンガルを獲得" },
  { key: 'louisbourg', name: "ルイブール", y: D(1758, 7, 26), lon: -60.0, lat: 45.9, win: 'brit', text: "セントローレンス川を守る要塞が陥落" },
  { key: 'quebec', name: "ケベック", y: D(1759, 9, 13), lon: -71.2, lat: 46.8, win: 'brit', text: "ウルフがアブラハム平原でモンカルムを破る" },
  { key: 'pondicherry', name: "ポンディシェリ", y: D(1761, 1, 15), lon: 79.8, lat: 11.9, win: 'brit', text: "フランスのインドの拠点が降伏" },
  { key: 'yorktown', name: "ヨークタウン", y: D(1781, 10, 19), lon: -76.5, lat: 37.2, win: 'fr', text: "ワシントンとロシャンボーが、フランス艦隊とともにコーンウォリスを降伏させる" },
  { key: 'nile', name: "ナイル川", y: D(1798, 8, 1), lon: 30.1, lat: 31.3, win: 'brit', text: "ネルソンがアブキール湾でナポレオンの艦隊を沈める" },
  { key: 'trafalgar', name: "トラファルガー", y: D(1805, 10, 21), lon: -6.04, lat: 36.18, win: 'brit', text: "ネルソンがフランスとスペインの艦隊を壊滅させる" },
];
// the wars of the "second Hundred Years' War" between Britain and France, and what each peace moved (Britannica)
export const WARS = [
  { a: 1688, b: 1697, name: "九年戦争(ウィリアム王戦争)", peace: "ライスワイク、1697年", moved: "海外ではほとんど動きなし。フランスはウィリアム3世を承認" },
  { a: 1701, b: 1714, name: "スペイン継承戦争", peace: "ユトレヒト、1713年", moved: "イギリスがジブラルタル、メノルカ、ノヴァスコシア、ニューファンドランド、ハドソン湾、アシエントを得る" },
  { a: 1740, b: 1748, name: "オーストリア継承戦争", peace: "アーヘン、1748年", moved: "征服地の返還:マドラスはイギリスへ、ルイブールはフランスへ" },
  { a: 1756, b: 1763, name: "七年戦争", peace: "パリ、1763年", moved: "イギリスがカナダとミシシッピ川以東の全土を得る。フランスはインドの交易拠点だけを保つ" },
  { a: 1778, b: 1783, name: "アメリカ独立戦争(フランスは1778年から参戦)", peace: "パリとヴェルサイユ、1783年", moved: "アメリカ合衆国が独立。フランスはほとんど得るものがなく、債務は急増" },
  { a: 1793, b: 1815, name: "革命戦争とナポレオン戦争(イギリスとの)", peace: "ウィーンとパリ、1815年", moved: "イギリスはケープ、セイロン、マルタなどの拠点を保つ" },
];
export const BRITAIN = { navAct: 1651, bank: 1694, union: 1707, union2: 1801, asientoYears: 30, hundredYears: [1689, 1815] };
// the Atlantic slave trade (the Slave Voyages database): about 12.5 million people embarked, 1501–1866
export const SLAVE_TRADE = { embarked: 12.5, from: 1501, to: 1866 };
export const rivalNow = y => last(RIVAL_PINS, y);
export const overNow = y => { let r = null, ry = -Infinity; for (const o of OVERSEAS) for (const [a] of o.steps) if (a <= y && a > ry && a > GLOBE.y0) { r = o; ry = a; } return r ? { o: r, y: ry, k: overAt(r, ry) } : null; };

// ---------- 5.4 the Revolution on one strip, 1789–1799, and the guillotine ----------
// phase: lib the liberal phase (blue), rad the radical republic and the Terror (red), dir Thermidor and the Directory (dark)
export const PHASES = [
  { key: 'lib', a: D(1789, 5, 5), b: D(1792, 8, 10), name: "自由主義の段階:立憲君主政" },
  { key: 'rad', a: D(1792, 8, 10), b: D(1794, 7, 27), name: "急進的な共和政と恐怖政治" },
  { key: 'dir', a: D(1794, 7, 27), b: D(1799, 11, 9), name: "テルミドールと総裁政府" },
];
export const phaseAt = y => PHASES.find(p => y >= p.a && y < p.b) || (y < PHASES[0].a ? null : PHASES[2]);
// up: acts of the assemblies and governments; down: the crowds, the women and the war
export const REV = [
  { y: D(1789, 5, 5), short: 'Estates-General', up: 1, text: "ヴェルサイユで全国三部会が開会(5月5日)" },
  { y: D(1789, 6, 20), short: "球戯場の誓い", up: 1, text: "国民議会が、フランスに憲法ができるまで解散しないと誓う(6月20日)" },
  { y: D(1789, 7, 14), short: "バスティーユ", up: -1, text: "パリの群衆がバスティーユを襲撃(7月14日)" },
  { y: D(1789, 8, 4), short: "8月4日", up: 1, text: "議会が封建的特権を廃止(8月4日の夜)" },
  { y: D(1789, 8, 26), short: "人権宣言", up: 1, text: "人間と市民の権利の宣言(人権宣言)(8月26日)" },
  { y: D(1789, 10, 5), short: "ヴェルサイユ行進", up: -1, text: "パリの女性たちがヴェルサイユへ行進し、国王をパリへ連れ戻す(10月5〜6日)" },
  { y: D(1790, 7, 12), short: "聖職者民事基本法", up: 1, text: "聖職者民事基本法(7月12日)" },
  { y: D(1791, 6, 20), short: "ヴァレンヌ", up: -1, text: "王一家が逃亡し、ヴァレンヌで捕らえられる(6月20〜21日)" },
  { y: D(1791, 9, 3), short: "憲法", up: 1, text: "1791年憲法:立憲君主政" },
  { y: D(1791, 9, 15), short: "ド・グージュ", up: -1, text: "オランプ・ド・グージュ『女性および女性市民の権利宣言』" },
  { y: D(1792, 4, 20), short: 'war', up: -1, text: "フランスがオーストリアに宣戦(4月20日)" },
  { y: D(1792, 9, 21), short: "共和政", up: 1, text: "国民公会が王政を廃止(9月21日)" },
  { y: D(1793, 1, 21), short: "ルイ16世", up: 1, text: "ルイ16世がギロチンで処刑される(1月21日)", blade: 1 },
  { y: D(1793, 4, 6), short: "委員会", up: 1, text: "公安委員会の設置(4月6日)" },
  { y: D(1793, 5, 10), short: "女性の協会", up: -1, text: "革命的共和主義女性市民協会の設立(5月10日)" },
  { y: D(1793, 8, 23), short: "国民総動員", up: -1, text: "国民総動員令:18歳から25歳の未婚の男性全員が召集される(8月23日)" },
  { y: D(1793, 9, 17), short: "反革命容疑者", up: 1, text: "反革命容疑者法(9月17日)。全般的最高価格令が物価と賃金を固定(9月29日)" },
  { y: D(1793, 10, 16), short: 'Marie-Antoinette', up: 1, text: "マリー・アントワネットがギロチンで処刑される(10月16日)", blade: 1 },
  { y: D(1793, 10, 30), short: "クラブ禁止", up: -1, text: "国民公会が女性の政治クラブを禁止(10月30日)" },
  { y: D(1793, 11, 10), short: "理性", up: -1, text: "ノートルダムでの理性の祭典:非キリスト教化(11月10日)" },
  { y: D(1794, 2, 4), short: "奴隷制廃止", up: 1, text: "国民公会が植民地での奴隷制を廃止(2月4日)" },
  { y: D(1794, 4, 5), short: "ダントン", up: 1, text: "ジョルジュ・ダントンがギロチンで処刑される(4月5日)", blade: 1 },
  { y: D(1794, 7, 28), short: "ロベスピエール", up: 1, text: "テルミドール:ロベスピエールが失脚(7月27日)し、ギロチンで処刑される(7月28日)", blade: 1 },
  { y: D(1795, 11, 2), short: "総裁政府", up: 1, text: "共和暦3年憲法のもとで総裁政府が権力を握る" },
  { y: D(1799, 11, 9), short: "ブリュメール", up: 1, text: "ブリュメール18日:ナポレオンのクーデタ" },
];
export const TERROR = { y0: 1789, y1: 1800 };
export const terrorYear = c => TERROR.y0 + (TERROR.y1 - TERROR.y0) * arc(frac(c / RUN), 0.03, 0.85, 0.9);
export const revNow = y => last(REV, y);
// the blade falls in the half-year after each of the four executions marked, then is hauled back up
export const bladeDown = y => { let d = 0; for (const e of REV) if (e.blade) d = Math.max(d, smooth(e.y, e.y + 0.04, y) * (1 - smooth(e.y + 0.12, e.y + 0.3, y))); return d; };
// the Terror's death sentences carried out, by class (Donald Greer, The Incidence of the Terror, 1935, Table VI;
// summary executions and most of the Vendée's dead are not counted; the rest of the 100% are of unknown class)
export const GREER = { total: 16594, rows: [["労働者階級", 31.25], ['peasants', 28], ["上層中産階級", 14], ["下層中産階級", 10.5], ['nobility', 8.25], ['clergy', 6.5]] };
export const DEPARTMENTS = 83;
export const LEVEE = { ages: [18, 25] };

// ---------- 5.5 the debate: the Revolution's friends and critics in print; Haiti ----------
export const DEBATE = [
  { key: 'sieyes', who: "シエイエス神父", title: "『第三身分とは何か』", y: D(1789, 1, 15), side: 1, idea: "第三身分こそ国民である" },
  { key: 'burke', who: "エドマンド・バーク", title: "『フランス革命の省察』", y: D(1790, 11, 1), side: 0, idea: "社会を支えるのは、抽象的な権利ではなく伝統である" },
  { key: 'wollmen', who: "メアリ・ウルストンクラフト", title: "『人間の権利の擁護』", y: D(1790, 11, 29), side: 1, idea: "バークへの反論:権利は理性に基づく" },
  { key: 'paine', who: "トマス・ペイン", title: "人権宣言", y: D(1791, 3, 13), side: 1, idea: "世代ごとに政府をつくり直してよい" },
  { key: 'gouges', who: "オランプ・ド・グージュ", title: "『女性および女性市民の権利宣言』", y: D(1791, 9, 15), side: 1, idea: "女性は自由に生まれ、権利において平等である" },
  { key: 'wollwoman', who: "メアリ・ウルストンクラフト", title: "女性の権利の擁護", y: D(1792, 1, 15), side: 1, idea: "女性の教育と平等な権利" },
  { key: 'regicide', who: "エドマンド・バーク", title: "『弑逆者との和平に関する書簡』", y: D(1796, 10, 20), side: 0, idea: "国王殺しの共和国との和平はありえない" },
  { key: 'maistre', who: "ジョゼフ・ド・メーストル", title: "『フランスについての考察』", y: D(1796, 12, 1), side: 0, idea: "革命は神の罰であり、王座と祭壇が戻らねばならない" },
  { key: 'barruel', who: "オーギュスタン・バリュエル", title: "『ジャコバン主義の歴史に資する覚書』", y: D(1797, 6, 1), side: 0, idea: "革命は陰謀だった" },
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
  { key: 'russia', who: 'Russia', what: "ワルシャワ公国の大部分を、皇帝のもとのポーランド王国として。フィンランド(1809年に獲得)", at: 0.08,
    where: t => t.country === 'Finland' || (t.country === 'Poland' && ['warsaw', 'wgalicia'].includes(region(t))) },
  { key: 'prussia', who: "プロイセン", what: "ラインラントとヴェストファーレン、ザクセンの5分の2、ポーゼン、スウェーデン領ポンメルン", at: 0.17,
    where: t => { const r = region(t); return r === 'posen' || r === 'swpom' || (r === 'leftbank' && (t.lat > 49.6 || t.lon < 7.3)) || (r === 'westphalia' && t.lat > 50.3 && t.lat < 52.4 && t.lon < 9.5) || (r === 'saxony' && t.lat > 51.15); } },
  { key: 'austria', who: 'Austria', what: "ロンバルディアとヴェネツィア、イリュリアとダルマチア、チロルとザルツブルク", at: 0.26,
    where: t => { const r = region(t); return r === 'venetia' || (r === 'cisalpine' && t.lat > 44.95 && t.lon > 8.7) || r === 'illyria' || r === 'dalmatia' || r === 'tyrol'; } },
  { key: 'netherlands', who: "オランダ", what: "オーストリア領ネーデルラント(ベルギー):フランスの北進を阻む1つの王国", at: 0.35, where: t => region(t) === 'belgium' },
  { key: 'sardinia', who: 'Piedmont-Sardinia', what: "ジェノヴァ、そしてサヴォイアとニースが戻る:フランスの南東の防壁", at: 0.44, where: t => ['liguria', 'savoy'].includes(region(t)) },
  { key: 'sweden', who: 'Sweden', what: "ノルウェー、デンマークから(キール条約、1814年)", at: 0.53, where: t => t.country === 'Norway' },
];
// Britain took no land in Europe but bases at sea: pins (the Cape and Ceylon are off this map)
export const BRIT_BASES = [{ name: "マルタ", lon: 14.4, lat: 35.9 }, { name: "イオニア諸島", lon: 19.9, lat: 39.6 }, { name: "ヘルゴラント", lon: 7.9, lat: 54.18 }];
export const BRIT_AT = 0.62;
// legitimacy: the dynasties restored, pins rising last
export const RESTORED = [
  { name: "パリ", who: "ルイ18世", lon: 2.35, lat: 48.86 },
  { name: "マドリード", who: "フェルナンド7世", lon: -3.7, lat: 40.42 },
  { name: 'Naples', who: "フェルディナンド4世(両シチリア王フェルディナンド1世)", lon: 14.27, lat: 40.85 },
  { name: "トリノ", who: "ヴィットーリオ・エマヌエーレ1世", lon: 7.69, lat: 45.07 },
  { name: 'Rome', who: "教皇ピウス7世", lon: 12.5, lat: 41.9 },
];
export const REST_AT = 0.7;
// the great powers' own lands (dark): Britain, Russia, Austria, Prussia
export const powerOf = t => { const r = region(t); return r === 'britain' ? "イギリス" : r === 'russia' ? 'Russia' : ['austria', 'galicia'].includes(r) ? 'Austria' : r === 'prussia' ? "プロイセン" : null; };
export const vienU = (c, at) => { const u = frac(c / RUN); return smooth(at, at + 0.07, u) * (1 - smooth(0.9, 0.98, u)); };
export const VIENNA = { open: D(1814, 9, 1), finalAct: D(1815, 6, 9), paris1: D(1814, 5, 30), paris2: D(1815, 11, 20), holy: D(1815, 9, 26), quadruple: D(1815, 11, 20), indemnity: 700, occupationYears: 5, confed: 39, carlsbad: 1819, aixla: 1818 };
export const vienNow = c => { const u = frac(c / RUN); let g = null; for (const x of GAINS) if (u >= x.at + 0.03 && u < 0.9) g = x; if (u >= BRIT_AT + 0.03 && u < 0.9) g = { who: "イギリス", what: "マルタ、イオニア諸島、ヘルゴラント、ケープ、セイロン" }; if (u >= REST_AT + 0.03 && u < 0.9) g = { who: "正統主義", what: "旧来の王朝の復活" }; return g; };

// ---------- 5.8 Romanticism and revival ----------
export const ROMANTIC = [
  { y: 1738, who: "ジョン・ウェスレー", what: "オルダーズゲイトでの回心(5月24日)。そこからメソジズムが広がる" },
  { y: 1761, who: "ジャン=ジャック・ルソー", what: "『ジュリ、または新エロイーズ』、感情の小説" },
  { y: 1762, who: "ジャン=ジャック・ルソー", what: "『エミール』:自然と感情を通じて子どもを教育する" },
  { y: 1774, who: "ヨハン・ヴォルフガング・フォン・ゲーテ", what: "『若きヴェルターの悩み』" },
  { y: 1798, who: "ウィリアム・ワーズワースとサミュエル・テイラー・コールリッジ", what: "『抒情歌謡集』" },
  { y: 1802, who: "フランソワ=ルネ・ド・シャトーブリアン", what: "『キリスト教精髄』" },
  { y: 1804, who: "ルートヴィヒ・ヴァン・ベートーヴェン", what: "交響曲「英雄」(第3番)、最初はナポレオンに捧げるつもりだった" },
  { y: 1814, who: "フランシスコ・ゴヤ", what: "『1808年5月3日』:マドリードの蜂起者を銃殺するフランス軍" },
  { y: 1818, who: "カスパー・ダーヴィト・フリードリヒ", what: "『雲海の上の旅人』(1818年ごろ)" },
];
export const WESLEY = { born: 1703, aldersgate: 1738, fieldPreaching: 1739, died: 1791 };
export const ROMAN = { fog: RUN / 3, sway: RUN / 10 };   // the fog crosses three times a run; the crowd sways ten

// ---------- 5.9 the period on one strip, 1648–1815 ----------
export const LONG = { from: 1640, to: 1820 };
export const longYear = c => LONG.from + (LONG.to - LONG.from) * arc(frac(c / RUN), 0.03, 0.85, 0.9);
// kind: war wars and revolutions (red, above), order treaties, settlements and reforms (blue, below)
export const LONG_EVENTS = [
  { y: 1648, kind: 'order', short: "ウェストファリア", text: "ウェストファリア条約:主権国家とパワー・バランス" },
  { y: 1651, kind: 'order', short: "航海法", text: "イギリスの航海法:植民地との貿易はイギリス船で" },
  { y: 1652, kind: 'war', short: "英蘭戦争", text: "第1次英蘭戦争(1652〜1654年)" },
  { y: 1688, kind: 'war', short: "名誉革命", text: "名誉革命:王冠に対する議会の優位" },
  { y: 1713, kind: 'order', short: "ユトレヒト", text: "ユトレヒト条約" },
  { y: 1740, kind: 'war', short: "オーストリア継承", text: "プロイセンのフリードリヒ2世がシュレジエンを奪う" },
  { y: 1756, kind: 'war', short: "七年戦争", text: "七年戦争が始まる" },
  { y: 1763, kind: 'order', short: "パリ", text: "パリ条約:イギリスがカナダを得る" },
  { y: 1772, kind: 'war', short: "ポーランド分割", text: "第1次ポーランド分割(1772年。1793年、1795年にも)" },
  { y: 1776, kind: 'war', short: "アメリカ独立", text: "アメリカ独立宣言" },
  { y: 1789, kind: 'war', short: "フランス革命", text: "フランス革命" },
  { y: 1793, kind: 'war', short: "恐怖政治", text: "ルイ16世の処刑。恐怖政治" },
  { y: 1801, kind: 'order', short: "政教協約", text: "ナポレオンと教皇の政教協約" },
  { y: 1804, kind: 'order', short: "民法典", text: "ナポレオン法典" },
  { y: 1804, kind: 'war', short: "ハイチ", text: "ハイチが独立" },
  { y: 1812, kind: 'war', short: 'Russia', text: "ロシア遠征" },
  { y: 1815, kind: 'order', short: "ウィーン", text: "ウィーン会議の最終議定書" },
];
export const longNow = y => last(LONG_EVENTS, y);
export const LONG_SPANS = [
  { a: 1701, b: 1714, name: "スペイン継承戦争", kind: 'war' }, { a: 1756, b: 1763, name: "七年戦争", kind: 'war' },
  { a: 1789, b: 1799, name: "フランス革命", kind: 'war' }, { a: 1799, b: 1815, name: "ナポレオン", kind: 'war' },
];
export const PRACTICE = {};   // the paid questions are in problems/crisis.mjs
