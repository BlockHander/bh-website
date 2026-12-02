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
  { key: 'frombork', name: "프롬보르크", lon: 19.68, lat: 54.36, y: 1543, who: "코페르니쿠스: 태양이 중심" },
  { key: 'prague', name: "프라하", lon: 14.42, lat: 50.09, y: 1609, who: "케플러: 궤도는 타원" },
  { key: 'padua', name: "파도바", lon: 11.88, lat: 45.41, y: 1610, who: "갈릴레이: 망원경" },
  { key: 'london', name: "런던", lon: -0.13, lat: 51.51, y: 1620, who: "베이컨, 이어서 뉴턴과 로크" },
  { key: 'leiden', name: "레이던", lon: 4.49, lat: 52.16, y: 1637, who: "데카르트가 《방법서설》을 펴냄" },
  { key: 'bordeaux', name: "보르도", lon: -0.58, lat: 44.84, y: 1748, who: "몽테스키외, 《법의 정신》" },
  { key: 'geneva', name: "제네바", lon: 6.14, lat: 46.2, y: 1762, who: "루소가 태어난 곳, 《사회계약론》" },
  { key: 'paris', name: "파리", lon: 2.35, lat: 48.86, y: 1751, who: "디드로의 《백과전서》, 볼테르와 살롱" },
];
export const EU = { run: 20, from: 1530, to: 1790 };
export const euYear = c => EU.from + (EU.to - EU.from) * clamp01((frac(c / EU.run) - 0.04) / 0.84);
export const placeOn = (p, c) => smooth(p.y - 3, p.y + 3, euYear(c)) * (1 - smooth(0.93, 0.99, frac(c / EU.run)));

// ---------- 13.1 Earth-centered and Sun-centered (sizes, distances and speeds not to scale) ----------
export const COPERNICUS = 1543, KEPLER = 1609, GALILEO = { scope: 1609, moons: 1610, trial: 1633 }, PTOLEMY = 150;
export const SKY = { run: 24 };
// 0: the Earth at the center (the old view); 1: the Sun at the center
export const helio = c => { const u = frac(c / SKY.run); return smooth(0.4, 0.55, u) * (1 - smooth(0.9, 1, u)); };
export const ORBITS = [["수은", 1.3, 6], ["비너스", 2.0, 4], ['Earth', 2.8, 3], ["화성", 3.7, 2]];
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
  ["제1법칙", "움직이는 물체는 힘이 작용하지 않으면 계속 직선으로 움직입니다"],
  ["제2법칙", "힘은 물체가 움직이는 방식을 바꿉니다. 힘이 클수록 변화도 큽니다"],
  ["제3법칙", "모든 밀기에는 같은 크기의 반대 밀기가 있습니다"],
  ['gravity', "모든 질량은 다른 모든 질량을 끌어당깁니다. 같은 힘이 달을 궤도에 붙들고 사과를 떨어뜨립니다"],
];

// ---------- 13.3 the scientific method, a cycle ----------
export const METHOD = ["질문하기", "가설 세우기", "실험으로 시험하기", "관찰하고 측정하기", "결론을 내리고 알리기"];
export const METHOD_SHORT = ['question', 'hypothesis', 'experiment', "관찰하고<br>측정하기", 'conclusion'];
export const BACON = 1620, DESCARTES = 1637, TORRICELLI = 1643;
export const CYC = { run: 20 };
export const cycU = c => frac(c / CYC.run);
export const cycStep = c => Math.floor(cycU(c) * METHOD.length) % METHOD.length;

// ---------- 13.4 the thinkers ----------
export const THINKERS = [
  { name: "존 로크", book: "통치론", y: 1689, idea: "생명, 자유, 재산에 대한 자연권. 피치자의 동의에 따른 정부" },
  { name: "몽테스키외", book: "법의 정신", y: 1748, idea: "아무도 모든 권력을 쥐지 못하도록 정부의 권력을 나눔" },
  { name: "볼테르", book: "관용론", y: 1763, idea: "언론의 자유와 종교의 자유. 관용" },
  { name: "장 자크 루소", book: "사회계약론", y: 1762, idea: "국민 전체가 자신이 살아가는 법을 만들어야 함" },
];
export const VOLTAIRE = [1694, 1778];

// ---------- 13.5 separation of powers: three branches, each checking the others ----------
export const BRANCHES = [['legislative', "법을 만들어요", "의회"], ['executive', "법을 집행함", "대통령"], ['judicial', "법에 따라 재판함", "법원"]];
export const CHECKS = [
  [1, 0, "대통령은 의회가 통과시킨 법에 거부권을 행사할 수 있음"],
  [0, 1, "의회는 거부권을 뒤집을 수 있고 대통령을 탄핵할 수 있음"],
  [1, 2, "대통령이 판사를 임명함"],
  [0, 2, "상원이 판사를 승인해야 함"],
  [2, 0, "법원은 법이 헌법을 어긴다고 판결할 수 있음"],
  [2, 1, "법원은 대통령의 행위가 법을 어긴다고 판결할 수 있음"],
];
export const CHK = { run: 18 };
export const chkI = c => Math.floor(frac(c / CHK.run) * CHECKS.length) % CHECKS.length;
export const chkU = c => frac(frac(c / CHK.run) * CHECKS.length);

// ---------- 13.6 ideas into government ----------
export const DOCS = [
  { y: 1689, name: "영국 권리 장전", what: "의회가 영국 왕의 권한을 제한함" },
  { y: 1776, name: "독립선언문", what: "자연권. 동의에 따른 정부" },
  { y: 1787, name: "미국 헌법", what: "견제와 균형이 있는 삼권" },
  { y: 1789, name: "인간과 시민의 권리 선언", what: "프랑스: 자유, 법 앞의 평등" },
  { y: 1791, name: "미국 권리 장전", what: "언론, 종교, 출판의 자유" },
];
export const FED47 = 1788;
export const TL = { run: 20, from: 1530, to: 1800 };
export const tlYear = c => TL.from + (TL.to - TL.from) * clamp01((frac(c / TL.run) - 0.04) / 0.84);
export const EVENTS = [
  [COPERNICUS, "코페르니쿠스: 태양이 중심"], [GALILEO.moons, "갈릴레이가 목성의 위성을 봄"], [BACON, "베이컨: 실험으로 배우라"],
  [DESCARTES, "데카르트: “나는 생각한다, 고로 존재한다”"], [NEWTON.principia, "뉴턴의 《프린키피아》"], [1689, "로크의 《통치론》"],
  [1748, "몽테스키외, 《법의 정신》"], [1762, "루소, 《사회계약론》"], [1776, "독립 선언"],
  [1787, "미국 헌법"], [1791, "권리 장전"],
];
export const eventAt = y => [...EVENTS].reverse().find(e => e[0] <= y) ?? null;
