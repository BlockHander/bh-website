// The Scientific Revolution and the Enlightenment (World History 6–7, chapter 13; the usual grade 7 units on the
// Scientific Revolution and the Age of Reason, e.g. CA HSS 7.10 and 7.11): every date, place and number the pages,
// plates, readouts and figure use, and the clock of each scene. Pure functions of the clock (seconds); every loop
// closes on its scene's run. Sources (Britannica unless noted): Copernicus, De revolutionibus, 1543; Kepler's
// Astronomia nova, 1609; Galileo's telescope 1609, Sidereus nuncius 1610, his trial 1633; Bacon's Novum organum 1620;
// Descartes's Discourse on Method 1637 ("I think, therefore I am"); Torricelli's barometer 1643;
// Newton's Principia 1687, and the cannon on a mountain he imagined in A Treatise of the System of the World
// (1728); Locke's Two Treatises of Government, 1689 (its title page says 1690), Second Treatise §123: "lives,
// liberties and estates, which I call by the general name, property"; Montesquieu's The Spirit of the Laws 1748;
// Voltaire 1694–1778, Treatise on Tolerance 1763; the first volume of Diderot's Encyclopedia 1751; Rousseau's The Social Contract 1762, opening "Man is born free, and everywhere he is in chains";
// the Declaration of Independence, 4 July 1776 (National Archives transcript); the Constitution signed 17 September
// 1787; the Bill of Rights ratified 1791; the French Declaration of the Rights of Man, August 1789; Madison, The
// Federalist No. 47, 1 February 1788: "The oracle who is always consulted and cited on this subject is the celebrated
// Montesquieu" (Avalon Project, Yale).
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };

// ---------- the map: where the new ideas were written ([lon, lat], the year, who) ----------
export const PLACES = [
  { key: 'frombork', name: "フロムボルク", lon: 19.68, lat: 54.36, y: 1543, who: "コペルニクス:太陽が中心" },
  { key: 'prague', name: "プラハ", lon: 14.42, lat: 50.09, y: 1609, who: "ケプラー：軌道はだ円" },
  { key: 'padua', name: "パドヴァ", lon: 11.88, lat: 45.41, y: 1610, who: "ガリレオ：望遠鏡" },
  { key: 'london', name: "ロンドン", lon: -0.13, lat: 51.51, y: 1620, who: "ベーコン、のちにニュートンとロック" },
  { key: 'leiden', name: "ライデン", lon: 4.49, lat: 52.16, y: 1637, who: "デカルトが『方法序説』を出版" },
  { key: 'bordeaux', name: "ボルドー", lon: -0.58, lat: 44.84, y: 1748, who: "モンテスキュー『法の精神』" },
  { key: 'geneva', name: "ジュネーヴ", lon: 6.14, lat: 46.2, y: 1762, who: "ルソーの生地。『社会契約論』" },
  { key: 'paris', name: "パリ", lon: 2.35, lat: 48.86, y: 1751, who: "ディドロの『百科全書』。ヴォルテールとサロン" },
];
export const EU = { run: 20, from: 1530, to: 1790 };
export const euYear = c => EU.from + (EU.to - EU.from) * clamp01((frac(c / EU.run) - 0.04) / 0.84);
export const placeOn = (p, c) => smooth(p.y - 3, p.y + 3, euYear(c)) * (1 - smooth(0.93, 0.99, frac(c / EU.run)));

// ---------- 13.1 Earth-centered and Sun-centered (sizes, distances and speeds not to scale) ----------
export const COPERNICUS = 1543, KEPLER = 1609, GALILEO = { scope: 1609, moons: 1610, trial: 1633 }, PTOLEMY = 150;
export const SKY = { run: 24 };
// 0: the Earth at the center (the old view); 1: the Sun at the center
export const helio = c => { const u = frac(c / SKY.run); return smooth(0.4, 0.55, u) * (1 - smooth(0.9, 1, u)); };
export const ORBITS = [["水銀", 1.3, 6], ["ヴィーナス", 2.0, 4], ['Earth', 2.8, 3], ["火星", 3.7, 2]];
export const orbitAngle = (turns, c, k) => TAU * (turns * c / SKY.run + 0.21 * k);

// ---------- 13.2 Newton's cannon: faster shots fall farther round the Earth, until one never lands ----------
export const NEWTON = { principia: 1687, born: 1643, died: 1727, cannon: 1728 };
export const CANNON = { R: 3, H: 0.5, run: 20, shots: [0.55, 0.75, 0.9, 1.0] };   // launch speed as a share of the speed for an orbit
// a shot's path, integrated once at build time (GM = 1, launched sideways from the mountaintop); stops at the ground
// or after one full turn
export function path(f) {
  const r0 = CANNON.R + CANNON.H, v0 = f / Math.sqrt(r0), dt = 0.01, pts = [];
  let x = 0, y = r0, vx = v0, vy = 0, turned = 0, last = Math.PI / 2;
  for (let i = 0; i < 20000; i++) {
    pts.push([x, y]);
    const r = Math.hypot(x, y); if (r < CANNON.R) break;
    const a = -1 / (r * r * r); vx += a * x * dt; vy += a * y * dt; x += vx * dt; y += vy * dt;
    const ang = Math.atan2(y, x); let d = last - ang; if (d < -Math.PI) d += TAU; turned += d; last = ang;
    if (turned >= TAU) { pts.push([0, r0]); break; }
  }
  return pts;
}
export const shotOf = c => Math.min(CANNON.shots.length - 1, Math.floor(frac(c / CANNON.run) * CANNON.shots.length));
export const shotU = c => { const u = frac(frac(c / CANNON.run) * CANNON.shots.length); return smooth(0.05, 0.85, u); };
export const LAWS = [
  ["第1法則", "動いているものは、力がはたらかないかぎり、まっすぐ動きつづける"],
  ["第2法則", "力はものの動き方を変える。力が大きいほど、変わり方も大きい"],
  ["第3法則", "おすと、同じ大きさでおし返される"],
  ['gravity', "どんな質量も、ほかのすべての質量を引く。同じ力が月を軌道にとどめ、リンゴを落とす"],
];

// ---------- 13.3 the scientific method, a cycle ----------
export const METHOD = ["問いを立てる", "仮説を立てる", "実験でたしかめる", "観察して測る", "結論を出して伝える"];
export const METHOD_SHORT = ['question', 'hypothesis', 'experiment', "観察して<br>測る", 'conclusion'];
export const BACON = 1620, DESCARTES = 1637, TORRICELLI = 1643;
export const CYC = { run: 20 };
export const cycU = c => frac(c / CYC.run);
export const cycStep = c => Math.floor(cycU(c) * METHOD.length) % METHOD.length;

// ---------- 13.4 the thinkers ----------
export const THINKERS = [
  { name: "ジョン・ロック", book: "『統治二論』", y: 1689, idea: "生命、自由、財産への自然権。政府は人民の同意で成り立つ" },
  { name: "モンテスキュー", book: "『法の精神』", y: 1748, idea: "政府の権力を分け、1人がすべてをにぎらないようにする" },
  { name: "ヴォルテール", book: "寛容論", y: 1763, idea: "言論と宗教の自由。寛容" },
  { name: "ジャン=ジャック・ルソー", book: "社会契約論", y: 1762, idea: "自分たちが従う法律は、人民全体がつくるべきだ" },
];
export const VOLTAIRE = [1694, 1778];

// ---------- 13.5 separation of powers: three branches, each checking the others ----------
export const BRANCHES = [['legislative', "法律をつくる", "連邦議会"], ['executive', "法律を実行する", "大統領"], ['judicial', "法律にもとづいて裁判をする", "裁判所"]];
export const CHECKS = [
  [1, 0, "大統領は、議会が通した法律を拒否できる"],
  [0, 1, "議会は拒否を覆せる。大統領を弾劾することもできる"],
  [1, 2, "大統領が裁判官を指名する"],
  [0, 2, "上院が裁判官を承認しなければならない"],
  [2, 0, "裁判所は、その法律が憲法に違反すると判断できる"],
  [2, 1, "裁判所は、大統領の行為が法に違反すると判断できる"],
];
export const CHK = { run: 18 };
export const chkI = c => Math.floor(frac(c / CHK.run) * CHECKS.length) % CHECKS.length;
export const chkU = c => frac(frac(c / CHK.run) * CHECKS.length);

// ---------- 13.6 ideas into government ----------
export const DOCS = [
  { y: 1689, name: "イギリス権利章典", what: "議会がイギリス王の力をおさえる" },
  { y: 1776, name: "独立宣言", what: "自然権。同意による政府" },
  { y: 1787, name: "アメリカ合衆国憲法", what: "抑制と均衡のある三権" },
  { y: 1789, name: "人間と市民の権利の宣言", what: "フランス：自由、法の前の平等" },
  { y: 1791, name: "アメリカ権利章典", what: "言論、宗教、出版の自由" },
];
export const FED47 = 1788;
export const TL = { run: 20, from: 1530, to: 1800 };
export const tlYear = c => TL.from + (TL.to - TL.from) * clamp01((frac(c / TL.run) - 0.04) / 0.84);
export const EVENTS = [
  [COPERNICUS, "コペルニクス:太陽が中心"], [GALILEO.moons, "ガリレオが木星の衛星を見る"], [BACON, "ベーコン：実験で学ぶ"],
  [DESCARTES, "デカルト：「われ思う、ゆえにわれあり」"], [NEWTON.principia, "ニュートンの『プリンキピア』"], [1689, "ロックの『統治二論』"],
  [1748, "モンテスキュー『法の精神』"], [1762, "ルソーの『社会契約論』"], [1776, "独立宣言"],
  [1787, "アメリカ合衆国憲法"], [1791, "権利章典"],
];
export const eventAt = y => [...EVENTS].reverse().find(e => e[0] <= y) ?? null;
