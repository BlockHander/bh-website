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
  { key: 'frombork', name: "弗龍堡", lon: 19.68, lat: 54.36, y: 1543, who: "哥白尼：太陽居中心" },
  { key: 'prague', name: "布拉格", lon: 14.42, lat: 50.09, y: 1609, who: "克卜勒:軌道是橢圓" },
  { key: 'padua', name: "帕多瓦", lon: 11.88, lat: 45.41, y: 1610, who: "伽利略:望遠鏡" },
  { key: 'london', name: "倫敦", lon: -0.13, lat: 51.51, y: 1620, who: "培根;後來有牛頓和洛克" },
  { key: 'leiden', name: "萊頓", lon: 4.49, lat: 52.16, y: 1637, who: "笛卡兒發表他的《談方法》" },
  { key: 'bordeaux', name: "波爾多", lon: -0.58, lat: 44.84, y: 1748, who: "孟德斯鳩，《論法的精神》" },
  { key: 'geneva', name: "日內瓦", lon: 6.14, lat: 46.2, y: 1762, who: "盧梭在此出生;《社會契約論》" },
  { key: 'paris', name: "巴黎", lon: 2.35, lat: 48.86, y: 1751, who: "狄德羅的《百科全書》;伏爾泰與沙龍" },
];
export const EU = { run: 20, from: 1530, to: 1790 };
export const euYear = c => EU.from + (EU.to - EU.from) * clamp01((frac(c / EU.run) - 0.04) / 0.84);
export const placeOn = (p, c) => smooth(p.y - 3, p.y + 3, euYear(c)) * (1 - smooth(0.93, 0.99, frac(c / EU.run)));

// ---------- 13.1 Earth-centered and Sun-centered (sizes, distances and speeds not to scale) ----------
export const COPERNICUS = 1543, KEPLER = 1609, GALILEO = { scope: 1609, moons: 1610, trial: 1633 }, PTOLEMY = 150;
export const SKY = { run: 24 };
// 0: the Earth at the center (the old view); 1: the Sun at the center
export const helio = c => { const u = frac(c / SKY.run); return smooth(0.4, 0.55, u) * (1 - smooth(0.9, 1, u)); };
export const ORBITS = [["水銀", 1.3, 6], ["維納斯", 2.0, 4], ['Earth', 2.8, 3], ["火星", 3.7, 2]];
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
  ["第一定律", "運動中的物體會沿直線一直運動下去,除非有力作用在它上面"],
  ["第二定律", "力會改變物體的運動方式:力越大,改變越大"],
  ["第三定律", "每一個推力都有一個大小相等的反推力"],
  ['gravity', "每個質量都會吸引其他的質量:同一種力讓月球留在軌道上,也讓蘋果掉下來"],
];

// ---------- 13.3 the scientific method, a cycle ----------
export const METHOD = ["提出問題", "形成假說", "用實驗來檢驗", "觀察與測量", "得出結論並分享"];
export const METHOD_SHORT = ['question', 'hypothesis', 'experiment', "觀察與<br>測量", 'conclusion'];
export const BACON = 1620, DESCARTES = 1637, TORRICELLI = 1643;
export const CYC = { run: 20 };
export const cycU = c => frac(c / CYC.run);
export const cycStep = c => Math.floor(cycU(c) * METHOD.length) % METHOD.length;

// ---------- 13.4 the thinkers ----------
export const THINKERS = [
  { name: "約翰·洛克", book: "《政府二論》", y: 1689, idea: "生命、自由和財產的天賦權利;政府的權力來自被統治者的同意" },
  { name: "孟德斯鳩", book: "《論法的精神》", y: 1748, idea: "把政府的權力分開,不讓任何一方掌握全部" },
  { name: "伏爾泰", book: "論寬容", y: 1763, idea: "言論自由和宗教自由;寬容" },
  { name: "尚-雅克·盧梭", book: "社會契約論", y: 1762, idea: "人民全體應該制定自己生活所遵守的法律" },
];
export const VOLTAIRE = [1694, 1778];

// ---------- 13.5 separation of powers: three branches, each checking the others ----------
export const BRANCHES = [['legislative', "制定法律", "國會"], ['executive', "執行法律", "總統"], ['judicial', "依法律審理案件", "法院"]];
export const CHECKS = [
  [1, 0, "總統可以否決國會通過的法律"],
  [0, 1, "國會可以推翻否決,也可以彈劾總統"],
  [1, 2, "總統任命法官"],
  [0, 2, "參議院必須同意法官人選"],
  [2, 0, "法院可以裁定某項法律違反憲法"],
  [2, 1, "法院可以裁定總統的行為違法"],
];
export const CHK = { run: 18 };
export const chkI = c => Math.floor(frac(c / CHK.run) * CHECKS.length) % CHECKS.length;
export const chkU = c => frac(frac(c / CHK.run) * CHECKS.length);

// ---------- 13.6 ideas into government ----------
export const DOCS = [
  { y: 1689, name: "英國權利法案", what: "議會限制英國國王的權力" },
  { y: 1776, name: "《獨立宣言》", what: "天賦權利;經由同意而建立的政府" },
  { y: 1787, name: "美國憲法", what: "三個部門,彼此制衡" },
  { y: 1789, name: "人權宣言", what: "法國:自由,法律面前人人平等" },
  { y: 1791, name: "美國權利法案", what: "言論、宗教和出版自由" },
];
export const FED47 = 1788;
export const TL = { run: 20, from: 1530, to: 1800 };
export const tlYear = c => TL.from + (TL.to - TL.from) * clamp01((frac(c / TL.run) - 0.04) / 0.84);
export const EVENTS = [
  [COPERNICUS, "哥白尼：太陽居中心"], [GALILEO.moons, "伽利略看見木星的衛星"], [BACON, "培根:從實驗中學習"],
  [DESCARTES, "笛卡兒:「我思故我在」"], [NEWTON.principia, "牛頓的《原理》"], [1689, "洛克的《政府論兩篇》"],
  [1748, "孟德斯鳩，《論法的精神》"], [1762, "盧梭,《社會契約論》"], [1776, "《獨立宣言》"],
  [1787, "美國憲法"], [1791, "權利法案"],
];
export const eventAt = y => [...EVENTS].reverse().find(e => e[0] <= y) ?? null;
