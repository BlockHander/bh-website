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
const MONTHS = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];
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
const AH_LANDS = ["오스트리아", "헝가리", 'Czechia', "슬로바키아", "슬로베니아", 'Croatia', "보스니아 헤르체고비나"];
const RU_LANDS = ['Russia', "핀란드", "에스토니아", 'Latvia', 'Lithuania', 'Belarus', 'Ukraine', "몰도바", "조지아", "아르메니아", "아제르바이잔", "카자흐스탄"];
const YUGO = ["슬로베니아", 'Croatia', "보스니아 헤르체고비나", 'Serbia', 'Montenegro', 'Kosovo', 'Macedonia'];
const BALTIC = ["에스토니아", 'Latvia', 'Lithuania'];
const USSR = ['Russia', 'Ukraine', 'Belarus', "카자흐스탄", "조지아", "아르메니아", "아제르바이잔"];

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
  if (["시리아", "이라크", "요르단", "레바논"].includes(c)) return 'ot';
  if (c === 'Greece') return lon > 24.6 && lat > 40.75 && lat < 41.8 ? 'bg' : 'gr';
  if (c === 'Bulgaria') return lat > 43.4 && lon > 26.8 ? 'ro' : 'bg';
  if (RU_LANDS.includes(c)) return 'ru';
  if (['United Kingdom', "아일랜드"].includes(c)) return 'uk';
  return { Belgium: 'be', Portugal: 'pt' }[c] || null;
}
// each state's course: [date, side, level] (red: the Central Powers' bloc; blue: the Entente's; 0.4 allied in peace,
// 1 at war). Italy, in the Triple Alliance, stays out in 1914 and joins the Allies in 1915; Russia leaves in 1918. The
// defeated stay red to the armistice, so the end of the run shows both blocs.
export const SIDES = {
  de: { name: 'Germany', cap: [13.4, 52.5], steps: [[1914, 'red', 0.4], [D(1914, 8, 1), 'red', 1]] },
  ah: { name: "오스트리아-헝가리", cap: [16.4, 48.2], steps: [[1914, 'red', 0.4], [D(1914, 7, 28), 'red', 1]] },
  it: { name: 'Italy', cap: [12.5, 41.9], steps: [[1914, 'red', 0.4], [D(1914, 8, 3), null, 0], [D(1915, 5, 23), 'blue', 1]] },
  ot: { name: "오스만 제국", cap: [28.97, 41.0], steps: [[D(1914, 8, 2), 'red', 0.4], [D(1914, 10, 29), 'red', 1]] },
  bg: { name: 'Bulgaria', cap: [23.3, 42.7], steps: [[D(1915, 10, 14), 'red', 1]] },
  fr: { name: 'France', cap: [2.35, 48.86], steps: [[1914, 'blue', 0.4], [D(1914, 8, 3), 'blue', 1]] },
  ru: { name: 'Russia', cap: [30.3, 59.9], steps: [[1914, 'blue', 0.4], [D(1914, 8, 1), 'blue', 1], [D(1918, 3, 3), null, 0]] },
  uk: { name: "영국", cap: [-0.13, 51.5], steps: [[1914, 'blue', 0.4], [D(1914, 8, 4), 'blue', 1]] },
  rs: { name: 'Serbia', cap: [20.46, 44.8], steps: [[D(1914, 7, 28), 'blue', 1]] },
  me: { name: 'Montenegro', cap: [18.9, 42.4], steps: [[D(1914, 8, 6), 'blue', 1]] },
  be: { name: "벨기에", cap: [4.35, 50.85], steps: [[D(1914, 8, 4), 'blue', 1]] },
  pt: { name: "포르투갈", cap: [-9.1, 38.7], steps: [[D(1916, 3, 9), 'blue', 1]] },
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
  { year: 1879, name: "이중 동맹", who: "독일과 오스트리아-헝가리" },
  { year: 1882, name: "삼국 동맹", who: "이탈리아가 독일, 오스트리아-헝가리와 손잡다" },
  { year: 1894, name: "프랑스-러시아 동맹", who: "프랑스와 러시아" },
  { year: 1904, name: "영불 협상", who: "브리튼과 프랑스가 식민지 분쟁을 해결하다" },
  { year: 1907, name: "영러 협상", who: "삼국 협상을 완성하다" },
];
export const FRONT_EVENTS = [
  { t: D(1914, 6, 28), text: "프란츠 페르디난트 대공이 사라예보에서 암살되다" },
  { t: D(1914, 7, 5), text: "독일이 오스트리아-헝가리에 지지를 약속하다(“백지 수표”)" },
  { t: D(1914, 7, 23), text: "오스트리아-헝가리가 세르비아에 최후통첩을 보내다" },
  { t: D(1914, 7, 28), text: "오스트리아-헝가리가 세르비아에 선전 포고하다" },
  { t: D(1914, 7, 30), text: "러시아가 총동원령을 내리다" },
  { t: D(1914, 8, 1), text: "독일이 러시아에 선전 포고하다" },
  { t: D(1914, 8, 3), text: "독일이 프랑스에 선전 포고하다; 이탈리아는 중립을 지키다" },
  { t: D(1914, 8, 4), text: "독일이 벨기에를 침공하다; 영국이 독일에 선전 포고하다" },
  { t: D(1914, 8, 26), text: "탄넨베르크: 독일이 동프로이센에서 러시아군 한 개 군을 섬멸하다" },
  { t: D(1914, 9, 6), text: "제1차 마른 전투가 독일군을 파리 앞에서 멈춰 세우다" },
  { t: D(1914, 10, 29), text: "오스만 제국이 참전하다" },
  { t: D(1914, 11, 22), text: "참호가 영국 해협에서 스위스까지 이어지다" },
  { t: D(1915, 4, 22), text: "독일이 이프르에서 염소 가스를 쓰다" },
  { t: D(1915, 4, 25), text: "연합군이 갈리폴리에 상륙하다(1916년 1월까지)" },
  { t: D(1915, 5, 23), text: "이탈리아가 오스트리아-헝가리에 선전 포고하다" },
  { t: D(1915, 10, 14), text: "불가리아가 동맹국 편에 서다" },
  { t: D(1916, 2, 21), text: "베르됭(1916년 12월까지)" },
  { t: D(1916, 4, 24), text: "더블린의 부활절 봉기" },
  { t: D(1916, 7, 1), text: "솜 전투(1916년 11월까지)" },
  { t: D(1916, 8, 27), text: "루마니아가 연합국에 가담하다" },
  { t: D(1917, 3, 15), text: "니콜라이 2세가 퇴위하다" },
  { t: D(1917, 4, 6), text: "미국이 독일에 선전 포고하다" },
  { t: D(1917, 5, 1), text: "프랑스군에 항명이 번지다" },
  { t: D(1917, 10, 24), text: "카포레토: 이탈리아 전선이 무너지다" },
  { t: D(1917, 11, 7), text: "볼셰비키가 러시아에서 권력을 잡다" },
  { t: D(1918, 3, 3), text: "브레스트리토프스크 조약: 러시아가 전쟁에서 이탈" },
  { t: D(1918, 3, 21), text: "독일의 춘계 공세: 전선이 다시 움직이다" },
  { t: D(1918, 7, 15), text: "제2차 마른 전투: 독일의 마지막 공격이 실패하다" },
  { t: D(1918, 8, 8), text: "아미앵: 연합군의 백일 공세가 시작되다" },
  { t: D(1918, 9, 29), text: "불가리아가 휴전에 서명하다" },
  { t: D(1918, 11, 3), text: "오스트리아-헝가리가 휴전에 서명하다; 킬에서 수병이 반란을 일으키다" },
  { t: D(1918, 11, 9), text: "빌헬름 2세가 퇴위하다; 독일 공화국이 선포되다" },
  { t: D(1918, 11, 11), text: "휴전" },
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
  { key: 'tannenberg', name: "탄넨베르크", t: D(1914, 8, 26), lon: 20.1, lat: 53.5 },
  { key: 'marne', name: "마른", t: D(1914, 9, 6), lon: 3.3, lat: 48.95 },
  { key: 'gallipoli', name: "갈리폴리", t: D(1915, 4, 25), end: D(1916, 1, 9), lon: 26.3, lat: 40.2 },
  { key: 'verdun', name: "베르됭", t: D(1916, 2, 21), lon: 5.39, lat: 49.16 },
  { key: 'dublin', name: "더블린", t: D(1916, 4, 24), lon: -6.26, lat: 53.35 },
  { key: 'somme', name: "솜", t: D(1916, 7, 1), lon: 2.7, lat: 50.0 },
  { key: 'caporetto', name: "카포레토", t: D(1917, 10, 24), lon: 13.55, lat: 46.25 },
  { key: 'petrograd', name: "페트로그라드", t: D(1917, 3, 12), lon: 30.3, lat: 59.9 },
];
// the armed forces mobilized and killed, 1914–1918 (Britannica's table; later estimates differ, notably higher for the
// Ottoman Empire, and the civilian dead are not counted)
export const WW1_TABLE = [
  { name: 'Russia', mob: 12000000, killed: 1700000 },
  { name: 'Germany', mob: 11000000, killed: 1773700 },
  { name: 'France', mob: 8410000, killed: 1357800 },
  { name: "대영제국", mob: 8904467, killed: 908371 },
  { name: "오스트리아-헝가리", mob: 7800000, killed: 1200000 },
  { name: 'Italy', mob: 5615000, killed: 650000 },
  { name: "미국", mob: 4355000, killed: 116516 },
  { name: "오스만 제국", mob: 2850000, killed: 325000 },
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
  { key: 'mg', name: "기관총", text: "기관총, 철조망, 포병이 방어자에게 유리함을 주었다" },
  { key: 'gas', name: "독가스", text: "독일이 1915년 4월 22일 이프르에서 처음 쓴 염소 가스" },
  { key: 'tank', name: 'tank', text: "1916년 9월 15일 플레르쿠르셀레트(솜)에서 처음 전투에 쓰인 탱크" },
];
export const trenchPhase = c => { const u = frac(c / RUN); return u >= TRENCH.tank[0] + 0.04 && u < TRENCH.tank[1] ? WEAPONS[2] : u >= TRENCH.gas[0] && u < TRENCH.gas[1] ? WEAPONS[1] : WEAPONS[0]; };
// the battles the page's table gives (Britannica; casualties are killed, wounded, missing and captured, rounded)
export const BATTLES = [
  { name: "베르됭", when: "1916년 2월–12월", cas: "프랑스군과 독일군 약 700,000명" },
  { name: "솜", when: "1916년 7월–11월", cas: "양측 합쳐 1백만 명이 넘음" },
  { name: "솜 전투 첫날", when: "1916년 7월 1일", cas: "영국군 약 57,000명(전사 약 19,000명)" },
  { name: "파스샹달(제3차 이프르)", when: "1917년 7월–11월", cas: "양측 합쳐 약 500,000명(추정치는 다양함)" },
];

// ---------- 8.3 the Russian Revolution and civil war, 1917–1921 (the European map, east) ----------
export const RUSSIA = { y0: D(1917, 3, 1), y1: D(1921, 4, 1) };
export const russiaYear = c => RUSSIA.y0 + (RUSSIA.y1 - RUSSIA.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
export const R17 = { feb: D(1917, 3, 8), abdic: D(1917, 3, 15), oct: D(1917, 11, 7), brest: D(1918, 3, 3), armistice: D(1918, 11, 11), nep: D(1921, 3, 21), kronstadt: D(1921, 3, 1), riga: D(1921, 3, 18), ussr: D(1922, 12, 30), lenin: D(1924, 1, 21) };
// who held each region, step by step: red the Bolsheviks; blue the Whites and the Allied interventions; dark the
// Central Powers' occupation; base the Provisional Government (1917) and the new independent states. First match wins.
// Approximate: the civil war's fronts moved constantly; these are the main swings.
export const RU_REGIONS = [
  { key: 'finland', name: "핀란드", where: isIn("핀란드"), steps: [[1917, 'base'], [D(1917, 12, 6), 'base']] },
  { key: 'baltic-w', name: "리투아니아와 쿠를란트", where: t => t.country === 'Lithuania' || (t.country === 'Latvia' && t.lon < 24.3), steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'baltic-e', name: "리보니아와 에스토니아", where: isIn('Latvia', "에스토니아"), steps: [[1917, 'base'], [D(1918, 2, 25), 'dark'], [R17.armistice, 'base']] },
  { key: 'poland', name: 'Poland', where: t => t.country === 'Poland' && !(t.lon > 21.5 && t.lat > 51), steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'poland-e', name: "동폴란드", where: isIn('Poland'), steps: [[1917, 'dark'], [R17.armistice, 'base'], [D(1920, 7, 25), 'red'], [D(1920, 8, 25), 'base']] },
  { key: 'belarus-w', name: "서벨라루스", where: t => t.country === 'Belarus' && t.lon < 28.6, steps: [[1917, 'base'], [R17.oct, 'red'], [R17.brest, 'dark'], [D(1918, 12, 15), 'red'], [D(1919, 8, 8), 'base'], [D(1920, 7, 11), 'red'], [D(1920, 10, 12), 'base']] },
  { key: 'belarus', name: "동벨라루스", where: isIn('Belarus'), steps: [[1917, 'base'], [R17.oct, 'red'], [R17.brest, 'dark'], [D(1918, 12, 15), 'red']] },
  { key: 'crimea', name: "크림반도", where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4, steps: [[1917, 'base'], [R17.brest, 'dark'], [R17.armistice, 'blue'], [D(1920, 11, 16), 'red']] },
  { key: 'ukraine-se', name: "우크라이나 남부와 동부", where: t => t.country === 'Ukraine' && (t.lon > 33 || t.lat < 47.5), steps: [[1917, 'base'], [D(1918, 1, 20), 'red'], [R17.brest, 'dark'], [D(1919, 2, 5), 'red'], [D(1919, 6, 25), 'blue'], [D(1920, 1, 5), 'red']] },
  { key: 'ukraine-w', name: "서우크라이나", where: t => t.country === 'Ukraine' && t.lon < 26.4, steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'ukraine', name: 'Ukraine', where: isIn('Ukraine'), steps: [[1917, 'base'], [D(1918, 2, 8), 'red'], [R17.brest, 'dark'], [D(1919, 2, 5), 'red'], [D(1919, 8, 31), 'blue'], [D(1919, 12, 16), 'red'], [D(1920, 5, 7), 'base'], [D(1920, 6, 12), 'red']] },
  { key: 'north', name: "북부(아르한겔스크)", where: t => t.country === 'Russia' && t.lat > 61.5 && t.lon > 33, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1918, 8, 2), 'blue'], [D(1920, 2, 21), 'red']] },
  { key: 'yudenich', name: "페트로그라드 접근로", where: t => t.country === 'Russia' && t.lon < 30.8 && t.lat > 57.6 && t.lat < 59.8, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1919, 10, 12), 'blue'], [D(1919, 11, 14), 'red']] },
  { key: 'moscow-drive', name: "데니킨의 모스크바 진격", where: t => t.country === 'Russia' && t.lat >= 51.4 && t.lat < 53.2 && t.lon > 34 && t.lon < 41, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1919, 9, 20), 'blue'], [D(1919, 11, 15), 'red']] },
  { key: 'south', name: "돈강과 쿠반", where: t => (t.country === 'Russia' && t.lat < 51.4 && t.lon > 36) || ["조지아", "아르메니아", "아제르바이잔"].includes(t.country), steps: [[1917, 'base'], [D(1918, 1, 1), 'blue'], [D(1920, 3, 27), 'red']] },
  { key: 'russia', name: "소비에트 러시아", where: t => t.country === 'Russia' && !(t.lon < 23 && t.lat < 56), steps: [[1917, 'base'], [R17.oct, 'red']] },
];
export const RU_PINS = [
  { key: 'petrograd', name: "페트로그라드", t: R17.feb, lon: 30.3, lat: 59.9, pal: 'red', what: "2월 혁명과 10월 혁명(1917)" },
  { key: 'brest', name: "브레스트-리톱스크", t: R17.brest, lon: 23.7, lat: 52.1, pal: 'dark', what: "러시아와 동맹국의 강화(1918년 3월 3일)" },
  { key: 'moscow', name: "모스크바", t: D(1918, 3, 12), lon: 37.6, lat: 55.75, pal: 'red', what: "1918년 3월부터 볼셰비키의 수도" },
  { key: 'archangel', name: "아르한겔스크 쪽으로", t: D(1918, 8, 2), lon: 40.5, lat: 63.4, pal: 'blue', what: "영국, 프랑스, 미국 군대 상륙(1918년 8월)" },
  { key: 'odessa', name: "오데사", t: D(1918, 12, 18), lon: 30.7, lat: 46.5, pal: 'blue', what: "프랑스군 상륙(1918년 12월 – 1919년 4월)" },
  { key: 'warsaw', name: "바르샤바", t: D(1920, 8, 13), lon: 21.0, lat: 52.2, pal: 'ink', what: "폴란드가 붉은 군대를 막다(1920년 8월)" },
  { key: 'kronstadt', name: "크론시타트", t: R17.kronstadt, lon: 29.77, lat: 60.0, pal: 'ink', what: "수병의 반란, 진압됨(1921년 3월)" },
];
export const RU_EVENTS = [
  { t: R17.feb, text: "페트로그라드: 빵 폭동, 파업, 수비대 항명" },
  { t: D(1917, 3, 12), text: "페트로그라드 소비에트와 임시 정부가 둘 다 권력을 주장하다" },
  { t: R17.abdic, text: "니콜라이 2세가 퇴위하다" },
  { t: D(1917, 4, 16), text: "레닌이 돌아오다: 4월 테제" },
  { t: D(1917, 7, 1), text: "임시 정부의 공세가 실패하다" },
  { t: D(1917, 9, 9), text: "코르닐로프의 쿠데타 시도; 볼셰비키가 무장하다" },
  { t: R17.oct, text: "볼셰비키가 권력을 장악하다(10월 혁명)" },
  { t: D(1917, 12, 20), text: "비밀경찰 체카가 창설되다" },
  { t: D(1918, 1, 19), text: "볼셰비키가 선출된 제헌 의회를 폐쇄하다" },
  { t: R17.brest, text: "브레스트-리톱스크 조약: 러시아가 폴란드, 발트, 우크라이나를 내놓다" },
  { t: D(1918, 7, 17), text: "차르와 그 가족이 예카테린부르크에서 총살되다" },
  { t: D(1918, 8, 2), text: "연합군이 아르한겔스크에 상륙하다" },
  { t: R17.armistice, text: "독일의 패배: 브레스트-리톱스크 조약이 무효가 되고 새 국가들이 일어나다" },
  { t: D(1919, 2, 5), text: "붉은 군대가 키이우를 점령하다" },
  { t: D(1919, 7, 3), text: "데니킨이 백군에게 모스크바로 진군하라고 명령하다" },
  { t: D(1919, 10, 14), text: "데니킨의 백군이 모스크바에서 400 km도 안 되는 오룔을 점령하다" },
  { t: D(1919, 10, 21), text: "유데니치가 페트로그라드 외곽에 이르다" },
  { t: D(1920, 5, 7), text: "폴란드군이 키이우를 점령하다" },
  { t: D(1920, 8, 13), text: "바르샤바 전투가 붉은 군대를 되돌리다" },
  { t: D(1920, 11, 16), text: "브란겔의 마지막 백군이 크림반도에서 철수하다" },
  { t: R17.kronstadt, text: "크론시타트 수병이 반란을 일으키다" },
  { t: R17.riga, text: "폴란드와 리가 강화; 신경제 정책(3월 21일)" },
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
  { key: 'versailles', name: "베르사유", with: 'Germany', t: D(1919, 6, 28) },
  { key: 'stgermain', name: "생제르맹", with: "오스트리아", t: D(1919, 9, 10) },
  { key: 'neuilly', name: "뇌이", with: 'Bulgaria', t: D(1919, 11, 27) },
  { key: 'trianon', name: "트리아농", with: "헝가리", t: D(1920, 6, 4) },
  { key: 'sevres', name: "세브르", with: "오스만 제국(비준되지 않음)", t: D(1920, 8, 10) },
  { key: 'lausanne', name: "로잔", with: "튀르키예(세브르 조약을 대체)", t: D(1923, 7, 24) },
];
const T = Object.fromEntries(TREATIES.map(x => [x.key, x.t]));
// each region's steps: blue a new (successor) state; red land taken from the defeated (by a neighbour, a plebiscite,
// the League, or as a mandate); dark the defeated states; first match wins (Britannica, by treaty)
export const PEACE_REGIONS = [
  { key: 'alsace', name: "알자스-로렌, 프랑스로", where: t => t.country === 'France' && t.lon > 5.9 && t.lat > 47.4 && t.lat < 49.6, steps: [[1918, null], [D(1918, 11, 22), 'red']] },
  { key: 'schleswig', name: "북슐레스비히, 주민 투표로 덴마크로", where: t => t.country === 'Denmark' && t.lat < 55.5 && t.lon < 10, steps: [[1918, null], [D(1920, 2, 10), 'red']] },
  { key: 'silesia', name: "동상부 실레시아, 폴란드로", where: t => t.country === 'Poland' && t.lat < 50.8 && t.lon > 18 && t.lon < 19.2, steps: [[1918, null], [D(1922, 6, 20), 'red']] },
  { key: 'corridor', name: "포젠과 서프로이센(“폴란드 회랑”), 폴란드로", where: t => t.country === 'Poland' && polity1914(t) === 'de', steps: [[1918, null], [T.versailles, 'red']] },
  { key: 'memel', name: "국제 연맹 관할의 메멜, 1923년 리투아니아가 점령", where: t => t.country === 'Lithuania' && t.lon < 21.6 && t.lat > 55.3, steps: [[1918, null], [D(1920, 2, 15), 'red']] },
  { key: 'saar', name: "국제 연맹 관할의 자르, 1935년까지", where: t => t.country === 'Germany' && t.lon < 7.4 && t.lat < 49.65 && t.lat > 49.1, steps: [[1918, 'dark'], [D(1920, 1, 10), 'red']] },
  { key: 'rhineland', name: "비무장화되고 점령된 라인란트", where: t => t.country === 'Germany' && t.lon < 7.9 && t.lat > 49.0 && t.lat < 51.8, steps: [[1918, 'dark'], [D(1918, 12, 1), 'base']] },
  { key: 'germany', name: "독일(바이마르 공화국)", where: isIn('Germany'), steps: [[1918, 'dark']] },
  { key: 'tyrol', name: "남티롤, 트리에스테, 이스트리아, 이탈리아로", where: t => t.country === 'Italy' && polity1914(t) === 'ah', steps: [[1918, null], [T.stgermain, 'red']] },
  { key: 'istria', name: "이스트리아, 이탈리아로", where: t => t.country === 'Croatia' && t.lon < 14.3 && t.lat < 45.5, steps: [[1918, null], [T.stgermain, 'red']] },
  { key: 'transylvania', name: "트란실바니아, 루마니아로", where: t => t.country === 'Romania' && polity1914(t) === 'ah', steps: [[1918, null], [T.trianon, 'red']] },
  { key: 'bessarabia', name: "베사라비아, 루마니아로", where: isIn("몰도바"), steps: [[1918, null], [D(1918, 4, 9), 'red']] },
  { key: 'thrace', name: "서트라키아, 그리스로", where: t => t.country === 'Greece' && t.lon > 24.6 && t.lat > 40.75 && t.lat < 41.8, steps: [[1918, 'dark'], [T.neuilly, 'red']] },
  { key: 'bulgaria', name: 'Bulgaria', where: isIn('Bulgaria'), steps: [[1918, 'dark']] },
  { key: 'syria', name: "시리아와 레바논, 프랑스 위임 통치", where: isIn("시리아", "레바논"), steps: [[1918, 'dark'], [D(1920, 4, 25), 'red']] },
  { key: 'iraq', name: "이라크와 트랜스요르단, 영국 위임 통치", where: isIn("이라크", "요르단"), steps: [[1918, 'dark'], [D(1920, 4, 25), 'red']] },
  { key: 'turkey', name: "튀르키예, 로잔에서 국경이 승인됨", where: isIn('Turkey'), steps: [[1918, 'dark'], [T.lausanne, 'blue']] },
  { key: 'czech', name: "체코슬로바키아", where: isIn('Czechia', "슬로바키아"), steps: [[1918, null], [D(1918, 10, 28), 'blue']] },
  { key: 'austria', name: "오스트리아", where: isIn("오스트리아"), steps: [[1918, null], [D(1918, 11, 12), 'blue']] },
  { key: 'hungary', name: "헝가리", where: isIn("헝가리"), steps: [[1918, null], [D(1918, 11, 16), 'blue']] },
  { key: 'poland', name: 'Poland', where: isIn('Poland'), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'yugo', name: "유고슬라비아(세르비아·크로아티아·슬로베니아 왕국)", where: t => YUGO.includes(t.country), steps: [[1918, null], [D(1918, 12, 1), 'blue']] },
  { key: 'finland', name: "핀란드", where: isIn("핀란드"), steps: [[1918, 'blue']] },
  { key: 'estonia', name: "에스토니아", where: isIn("에스토니아"), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'latvia', name: 'Latvia', where: isIn('Latvia'), steps: [[1918, null], [D(1918, 11, 18), 'blue']] },
  { key: 'lithuania', name: 'Lithuania', where: isIn('Lithuania'), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'ireland', name: "아일랜드 자유국", where: isIn("아일랜드"), steps: [[1918, null], [D(1922, 12, 6), 'blue']] },
];
export const PEACE_PINS = [
  { key: 'versailles', name: "베르사유", t: T.versailles, lon: 2.13, lat: 48.8, what: "독일이 조약에 서명하다(1919년 6월 28일)" },
  { key: 'geneva', name: "제네바", t: D(1920, 11, 15), lon: 6.14, lat: 46.2, what: "국제 연맹 제1회 총회(1920년 11월)" },
  { key: 'fiume', name: "피우메", t: D(1919, 9, 12), lon: 14.44, lat: 45.33, what: "단눈치오가 이탈리아를 위해 이 도시를 점령하다(1919년 9월)" },
  { key: 'ruhr', name: "루르", t: D(1923, 1, 11), lon: 7.1, lat: 51.45, what: "미지급 배상금을 이유로 프랑스와 벨기에가 점령하다(1923년 1월)" },
];
export const PEACE_EVENTS = [
  { t: D(1918, 10, 28), text: "체코슬로바키아가 독립을 선언하다" },
  { t: D(1918, 11, 11), text: "휴전; 폴란드가 되살아나다" },
  { t: D(1918, 12, 1), text: "세르비아인·크로아티아인·슬로베니아인 왕국이 선포되다" },
  { t: D(1919, 1, 18), text: "파리 강화 회의가 열리다" },
  { t: T.versailles, text: "베르사유 조약" },
  { t: T.stgermain, text: "생제르맹: 오스트리아는 독일과 합칠 수 없다" },
  { t: D(1919, 11, 19), text: "미국 상원이 조약과 국제 연맹을 거부하다" },
  { t: T.neuilly, text: "뇌이: 불가리아가 에게해 연안을 잃다" },
  { t: D(1920, 1, 10), text: "국제 연맹이 출범하다" },
  { t: D(1920, 4, 25), text: "산레모: 시리아와 레바논은 프랑스로, 이라크와 팔레스타인은 브리튼으로" },
  { t: T.trianon, text: "트리아농: 헝가리가 영토의 4분의 3 가까이를 잃다" },
  { t: D(1921, 5, 5), text: "런던 일정: 132십억 금 마르크의 배상금" },
  { t: D(1922, 12, 6), text: "아일랜드 자유국" },
  { t: D(1923, 1, 11), text: "프랑스와 벨기에가 루르를 점령하다" },
  { t: T.lausanne, text: "로잔: 튀르키예의 국경이 승인되다" },
  { t: D(1923, 10, 29), text: "튀르키예 공화국이 선포되다" },
  { t: D(1923, 11, 15), text: "독일의 초인플레이션이 정점에 이르다: 1달러가 4.2조 마르크" },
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
  { year: 1921, plan: "런던 지불 일정", what: "총액이 132십억 금 마르크로 정해짐", total: 132 },
  { year: 1924, plan: "도스 안", what: "지불이 재조정되어 해마다 1에서 2.5십억으로 늘어남; 미국이 독일에 대출", total: null },
  { year: 1929, plan: "영 안", what: "총액이 약 112십억으로 줄고 59년에 걸쳐 지불", total: 112 },
  { year: 1931, plan: "후버 모라토리엄", what: "모든 전쟁 부채와 배상금의 1년 유예", total: null },
  { year: 1932, plan: "로잔 회의", what: "마지막 3십억, 끝내 지불되지 않음", total: 3 },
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
    { key: 'de', name: 'Germany', pal: 'red', v: [13.3, 22.7, 34.3, 43.8, 36.2], of: "노동조합원" },
    { key: 'uk', name: "영국", pal: 'blue', v: [10.4, 16.1, 21.3, 22.1, 19.9], of: "보험 가입 노동자" },
    { key: 'us', name: "미국", pal: 'dark', v: [3.2, 8.7, 15.9, 23.6, 24.9], of: "노동력" },
  ],
};
// Germany's registered unemployed, annual averages, millions (Statistisches Jahrbuch)
export const DE_REGISTERED = [1.9, 3.1, 4.5, 5.6, 4.8];
export const slumpYear = c => 1929 + 4.999 * arc(frac(c / RUN), 0.04, 0.8, 0.9);   // runs 1929 → the end of 1933
export const unempAt = (s, y) => { const i = UNEMP.years.indexOf(y); return s.v[i]; };
export const DEP = { crash: D(1929, 10, 24), creditAnstalt: D(1931, 5, 11), hoover: D(1931, 6, 20), ukGold: D(1931, 9, 21), nationalGov: D(1931, 8, 24), popFront: D(1936, 6, 4), keynes: 1936, smoot: D(1930, 6, 17) };
export const SLUMP_EVENTS = [
  { t: 1929, text: "1929년 10월 뉴욕 증시 폭락; 미국의 독일 대출이 끊김" },
  { t: 1930, text: "미국 스무트-홀리 관세(1930년 6월); 다른 나라들이 보복" },
  { t: 1931, text: "오스트리아의 크레디트안슈탈트가 파산(1931년 5월); 브리튼이 금본위제를 떠남(9월)" },
  { t: 1932, text: "독일의 실업이 정점에 이름; 나치가 최대 정당이 됨(1932년 7월)" },
  { t: 1933, text: "히틀러가 총리가 됨(1933년 1월); 루스벨트의 뉴딜" },
];

// ---------- 8.6 the retreat of democracy, 1919–1939 (the European map) ----------
export const DICT = { y0: D(1919, 1, 1), y1: D(1939, 4, 15) };
export const dictYear = c => DICT.y0 + (DICT.y1 - DICT.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
// each state's turn from a parliamentary government (blue) to a dictatorship (red): who and when (Britannica). The
// Soviet Union (dark) was a one-party communist dictatorship throughout. Spain is red under Primo de Rivera, blue in the
// Second Republic, and red again as Franco's Nationalists spread from 1936.
export const DICTS = [
  { key: 'hungary', name: "헝가리", t: D(1920, 3, 1), who: "호르티 제독, 섭정", lon: 19.2, lat: 47.1 },
  { key: 'italy', name: 'Italy', t: D(1922, 10, 31), who: "로마 진군 이후의 무솔리니; 1926년에 일당 국가", lon: 13, lat: 42.6 },
  { key: 'albania', name: "알바니아", t: D(1925, 1, 31), who: "아흐메트 조구(1928년부터 조구 왕)", lon: 20.1, lat: 41.1 },
  { key: 'poland', name: 'Poland', t: D(1926, 5, 12), who: "피우수트스키의 쿠데타", lon: 19.5, lat: 52.2 },
  { key: 'portugal', name: "포르투갈", t: D(1926, 5, 28), who: "군사 쿠데타; 1933년부터 살라자르의 신국가", lon: -8.2, lat: 39.6 },
  { key: 'lithuania', name: 'Lithuania', t: D(1926, 12, 17), who: "스메토나의 쿠데타", lon: 23.9, lat: 55.3 },
  { key: 'yugo', name: "유고슬라비아", t: D(1929, 1, 6), who: "알렉산다르 왕의 왕권 독재", lon: 19.5, lat: 44.2 },
  { key: 'germany', name: 'Germany', t: D(1933, 1, 30), who: "히틀러, 총리; 1933년 3월 수권법", lon: 10.3, lat: 51.2 },
  { key: 'austria', name: "오스트리아", t: D(1933, 3, 4), who: "돌푸스가 의회 없이 통치하다", lon: 14.2, lat: 47.4 },
  { key: 'estonia', name: "에스토니아", t: D(1934, 3, 12), who: "패츠", lon: 25.8, lat: 58.7 },
  { key: 'latvia', name: 'Latvia', t: D(1934, 5, 15), who: "울마니스", lon: 25, lat: 56.9 },
  { key: 'bulgaria', name: 'Bulgaria', t: D(1934, 5, 19), who: "군사 쿠데타; 이어 보리스 3세 왕", lon: 25.2, lat: 42.6 },
  { key: 'greece', name: 'Greece', t: D(1936, 8, 4), who: "메탁사스", lon: 22.2, lat: 39.4 },
  { key: 'romania', name: 'Romania', t: D(1938, 2, 10), who: "카롤 2세 왕의 왕권 독재", lon: 25, lat: 45.9 },
  { key: 'czech', name: "체코슬로바키아", t: D(1939, 3, 15), who: "독일에 점령되고 분할됨", lon: 16.5, lat: 49.6 },
];
export const SPAIN = { primo: D(1923, 9, 13), republic: D(1931, 4, 14), war: D(1936, 7, 17), franco: D(1939, 4, 1), seed: [-3.7, 42.3] };
export const DICT_STATES = { hungary: ["헝가리"], italy: ['Italy'], albania: ["알바니아"], poland: ['Poland'], portugal: ["포르투갈"], lithuania: ['Lithuania'], yugo: YUGO, germany: ['Germany'], austria: ["오스트리아"], estonia: ["에스토니아"], latvia: ['Latvia'], bulgaria: ['Bulgaria'], greece: ['Greece'], romania: ['Romania', "몰도바"], czech: ['Czechia', "슬로바키아"] };
// the democracies that lasted to 1939
export const STAYED = ['United Kingdom', "아일랜드", 'France', "벨기에", "네덜란드", "스위스", 'Denmark', "노르웨이", "스웨덴", "핀란드"];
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
  { name: "영국", where: isIn('United Kingdom'), steps: [[1936, 'blue']] },
  { name: "비점령 지역(비시) 프랑스", where: t => t.country === 'France' && inPoly(VICHY, t.lon, t.lat), steps: [[1936, 'blue'], [D(1940, 6, 22), 'dark'], [D(1944, 8, 20), 'blue']] },
  { name: 'France', where: isIn('France'), steps: [[1936, 'blue']] },
  { name: "프랑스령 북아프리카", where: isIn("알제리", "모로코", "튀니지"), steps: [[1936, 'blue'], [D(1940, 6, 22), 'dark'], [D(1942, 11, 8), 'blue']] },
  { name: "동폴란드, 1939년 9월부터 소련령", where: KRESY, steps: [[1936, null], [D(1939, 9, 17), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "소련", where: t => USSR.includes(t.country), steps: [[1936, 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "소련에 병합된 발트 3국", where: t => BALTIC.includes(t.country), steps: [[1936, null], [D(1940, 6, 15), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "소련에 병합된 베사라비아", where: isIn("몰도바"), steps: [[1936, null], [D(1940, 6, 28), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: 'Poland', where: isIn('Poland'), steps: [[1936, null], [D(1939, 9, 1), 'blue']] },
  { name: "노르웨이와 덴마크", where: isIn("노르웨이", 'Denmark'), steps: [[1936, null], [D(1940, 4, 9), 'blue']] },
  { name: "저지대 국가들", where: isIn("네덜란드", "벨기에"), steps: [[1936, null], [D(1940, 5, 10), 'blue']] },
  { name: 'Greece', where: isIn('Greece'), steps: [[1936, null], [D(1940, 10, 28), 'blue']] },
  { name: "유고슬라비아", where: t => YUGO.includes(t.country), steps: [[1936, null], [D(1941, 4, 6), 'blue']] },
  { name: "체코슬로바키아", where: isIn('Czechia', "슬로바키아"), steps: [[1936, null], [D(1945, 1, 1), 'blue']] },
  { name: "이탈리아, 편을 바꿈", where: isIn('Italy'), steps: [[1936, null], [D(1943, 10, 13), 'blue']] },
  { name: "루마니아, 편을 바꿈", where: isIn('Romania'), steps: [[1936, null], [D(1944, 8, 23), 'blue']] },
  { name: "불가리아, 편을 바꿈", where: isIn('Bulgaria'), steps: [[1936, null], [D(1944, 9, 9), 'blue']] },
  { name: "알바니아", where: isIn("알바니아"), steps: [[1936, null], [D(1944, 11, 29), 'blue']] },
  { name: "독일과 오스트리아, 점령됨", where: isIn('Germany', "오스트리아"), steps: [[1936, null], [D(1945, 3, 25), 'blue']] },
];
// Axis rule (red): each region taken from `seed` over `on` and lost over `off` (from `back`, or toward `seed` when
// `inward`). The aggressors' homelands are red from the start. Dates: Britannica, by campaign.
export const AXIS_RULE = [
  { key: 'germany', name: 'Germany', where: isIn('Germany'), on: [1933, 1933], off: [D(1945, 1, 12), D(1945, 5, 8)], seed: [13.4, 52.5], inward: true },
  { key: 'italy-s', name: "이탈리아 남부", where: t => t.country === 'Italy' && t.lat < 41.5, on: [1936, 1936], off: [D(1943, 7, 10), D(1943, 10, 1)], back: [14.5, 37.3] },
  { key: 'italy-c', name: "이탈리아 중부", where: t => t.country === 'Italy' && t.lat < 44, on: [1936, 1936], off: [D(1944, 6, 4), D(1944, 9, 1)], back: [12.5, 41.9] },
  { key: 'italy-n', name: "이탈리아 북부", where: isIn('Italy'), on: [1936, 1936], off: [D(1945, 4, 9), D(1945, 5, 2)], back: [11, 44] },
  { key: 'austria', name: "오스트리아", where: isIn("오스트리아"), on: [D(1938, 3, 12), D(1938, 3, 13)], seed: [13, 48], off: [D(1945, 3, 29), D(1945, 5, 8)], back: [17, 48] },
  { key: 'sudeten', name: "주데텐란트", where: t => t.country === 'Czechia' && (t.lat > 50.3 || t.lon < 13.7 || (t.lat < 49 && t.lon < 15)), on: [D(1938, 10, 1), D(1938, 10, 10)], seed: [14, 50.6], off: [D(1945, 4, 15), D(1945, 5, 9)], back: [17, 49.5] },
  { key: 'czech', name: "보헤미아, 모라비아, 슬로바키아", where: isIn('Czechia', "슬로바키아"), on: [D(1939, 3, 15), D(1939, 3, 16)], seed: [14.4, 50.1], off: [D(1944, 12, 1), D(1945, 5, 9)], back: [21, 48.7] },
  { key: 'memel', name: "메멜", where: t => t.country === 'Lithuania' && t.lon < 21.6 && t.lat > 55.3, on: [D(1939, 3, 23), D(1939, 3, 24)], seed: [21.1, 55.7], off: [D(1945, 1, 20), D(1945, 1, 28)], back: [22, 55.5] },
  { key: 'albania', name: "알바니아", where: isIn("알바니아"), on: [D(1939, 4, 7), D(1939, 4, 12)], seed: [19.4, 41.3], off: [D(1944, 10, 1), D(1944, 11, 29)], back: [20, 40] },
  { key: 'poland', name: "서폴란드와 중부 폴란드", where: t => t.country === 'Poland' && !BIALYSTOK(t), on: [D(1939, 9, 1), D(1939, 10, 6)], seed: [15.5, 52.5], off: [D(1944, 7, 20), D(1945, 2, 1)], back: [24, 51.5] },
  { key: 'kresy', name: "폴란드 동부(1939년 9월부터 소련령)", where: KRESY, on: [D(1941, 6, 22), D(1941, 7, 10)], seed: [23.5, 52], off: [D(1944, 3, 20), D(1944, 7, 28)], back: [28, 50] },
  { key: 'denmark', name: 'Denmark', where: isIn('Denmark'), on: [D(1940, 4, 9), D(1940, 4, 10)], seed: [9.5, 55], off: [D(1945, 5, 4), D(1945, 5, 6)], back: [12, 56] },
  { key: 'norway', name: "노르웨이", where: isIn("노르웨이"), on: [D(1940, 4, 9), D(1940, 6, 10)], seed: [10.7, 59.9], off: [D(1945, 5, 7), D(1945, 5, 9)], back: [10.7, 59.9] },
  { key: 'lowc', name: "네덜란드와 벨기에", where: isIn("네덜란드", "벨기에"), on: [D(1940, 5, 10), D(1940, 5, 28)], seed: [6.2, 50.8], off: [D(1944, 9, 3), D(1945, 5, 5)], back: [3.2, 50.6] },
  { key: 'france', name: "점령된 프랑스", where: t => t.country === 'France' && !inPoly(VICHY, t.lon, t.lat), on: [D(1940, 5, 13), D(1940, 6, 22)], seed: [4.95, 49.7], off: [D(1944, 6, 6), D(1944, 9, 15)], back: [-0.6, 49.3] },
  { key: 'vichy', name: "비시 프랑스, 점령됨", where: t => t.country === 'France', on: [D(1942, 11, 11), D(1942, 11, 12)], seed: [3, 46], off: [D(1944, 8, 15), D(1944, 9, 10)], back: [6.5, 43.2] },
  { key: 'tunisia', name: "튀니지", where: isIn("튀니지"), on: [D(1942, 11, 9), D(1942, 11, 25)], seed: [10.2, 36.8], off: [D(1943, 3, 20), D(1943, 5, 13)], back: [10, 33] },
  { key: 'hungary', name: "헝가리", where: isIn("헝가리"), on: [D(1940, 11, 20), D(1940, 11, 21)], seed: [19, 47.5], off: [D(1944, 10, 1), D(1945, 4, 4)], back: [22, 47] },
  { key: 'romania', name: 'Romania', where: isIn('Romania'), on: [D(1940, 11, 23), D(1940, 11, 24)], seed: [26.1, 44.4], off: [D(1944, 8, 20), D(1944, 9, 5)], back: [28, 47] },
  { key: 'bulgaria', name: 'Bulgaria', where: isIn('Bulgaria'), on: [D(1941, 3, 1), D(1941, 3, 2)], seed: [23.3, 42.7], off: [D(1944, 9, 5), D(1944, 9, 16)], back: [28, 43.5] },
  { key: 'yugo', name: "유고슬라비아", where: t => YUGO.includes(t.country), on: [D(1941, 4, 6), D(1941, 4, 17)], seed: [15, 46], off: [D(1944, 9, 20), D(1945, 5, 15)], back: [22.5, 44] },
  { key: 'greece', name: 'Greece', where: isIn('Greece'), on: [D(1941, 4, 6), D(1941, 6, 1)], seed: [22.5, 41.3], off: [D(1944, 9, 20), D(1944, 11, 4)], back: [23.7, 38] },
  { key: 'crimea', name: "크림반도", where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4, on: [D(1941, 9, 26), D(1942, 7, 4)], seed: [33.5, 46.1], off: [D(1944, 4, 8), D(1944, 5, 12)], back: [34.5, 46.1] },
  { key: 'baltic', name: "발트 3국", where: t => BALTIC.includes(t.country), on: [D(1941, 6, 22), D(1941, 8, 28)], seed: [21.5, 55.5], off: [D(1944, 7, 13), D(1944, 10, 15)], back: [28, 56] },
  { key: 'moldova', name: "베사라비아", where: isIn("몰도바"), on: [D(1941, 7, 2), D(1941, 7, 26)], seed: [27.5, 47.5], off: [D(1944, 4, 1), D(1944, 8, 24)], back: [30, 47] },
  { key: 'east41w', name: "벨라루스와 우크라이나 서부", where: t => ['Russia', 'Ukraine', 'Belarus'].includes(t.country) && inPoly(EAST41, t.lon, t.lat) && t.lon < 30.6, on: [D(1941, 6, 22), D(1941, 9, 19)], seed: [24, 52], off: [D(1943, 12, 24), D(1944, 7, 28)], back: [31, 51] },
  { key: 'east41e', name: "러시아 서부와 우크라이나 동부", where: t => ['Russia', 'Ukraine', 'Belarus'].includes(t.country) && inPoly(EAST41, t.lon, t.lat), on: [D(1941, 7, 10), D(1941, 12, 5)], seed: [30.5, 52], off: [D(1943, 2, 16), D(1943, 12, 1)], back: [39, 50] },
  { key: 'east42', name: "스탈린그라드와 캅카스 방면", where: t => ['Russia', 'Ukraine'].includes(t.country) && inPoly(EAST42, t.lon, t.lat), on: [D(1942, 6, 28), D(1942, 9, 13)], seed: [38.5, 49.5], off: [D(1942, 11, 19), D(1943, 3, 1)], back: [45, 48] },
  { key: 'finland', name: "핀란드(소련과 교전 중)", where: isIn("핀란드"), on: [D(1941, 6, 25), D(1941, 6, 26)], seed: [25, 61], off: [D(1944, 9, 19), D(1944, 9, 20)], back: [30, 62] },
];
// the Axis's greatest extent in Europe: November 1942 (the front at Stalingrad and in the Caucasus; Vichy occupied)
export const AXIS_PEAK = D(1942, 11, 19);   // the day the Soviet counteroffensive at Stalingrad began
export const AXIS_PINS = [
  { key: 'rhine', name: "라인란트", t: D(1936, 3, 7), lon: 7.0, lat: 50.6, pal: 'red', what: "히틀러가 라인란트를 재무장하다" },
  { key: 'guernica', name: "게르니카", t: D(1937, 4, 26), lon: -2.68, lat: 43.31, pal: 'ink', what: "독일과 이탈리아 폭격기가 프랑코를 위해 도시를 파괴하다" },
  { key: 'munich', name: "뮌헨", t: D(1938, 9, 30), lon: 11.6, lat: 48.1, pal: 'ink', what: "뮌헨 협정: 주데텐란트가 독일로" },
  { key: 'pact', name: "모스크바", t: D(1939, 8, 23), lon: 37.6, lat: 55.75, pal: 'dark', what: "독소 불가침 조약" },
  { key: 'dunkirk', name: "됭케르크", t: D(1940, 5, 26), lon: 2.37, lat: 51.03, pal: 'blue', what: "연합군 약 338,000명이 브리튼으로 철수" },
  { key: 'london', name: "런던", t: D(1940, 9, 7), lon: -0.13, lat: 51.5, pal: 'blue', what: "런던 대공습(1940년 9월 – 1941년 5월)" },
  { key: 'stalingrad', name: "스탈린그라드", t: D(1943, 2, 2), lon: 44.5, lat: 48.7, pal: 'blue', what: "독일 제6군이 항복하다" },
  { key: 'kursk', name: "쿠르스크", t: D(1943, 7, 5), lon: 36.2, lat: 51.7, pal: 'blue', what: "동부에서 독일의 마지막 공세가 실패하다" },
  { key: 'normandy', name: "노르망디", t: D(1944, 6, 6), lon: -0.6, lat: 49.3, pal: 'blue', what: "D-데이: 연합군이 프랑스에 상륙하다" },
  { key: 'berlin', name: "베를린", t: D(1945, 4, 16), lon: 13.4, lat: 52.5, pal: 'blue', what: "소련군이 베를린을 점령하다; 히틀러 자살(4월 30일)" },
];
export const AXIS_EVENTS = [
  ...AXIS_PINS.map(p => ({ t: p.t, text: p.what })),
  { t: D(1935, 10, 3), text: "이탈리아가 에티오피아를 침공하다; 국제 연맹의 제재가 실패하다" },
  { t: D(1936, 7, 17), text: "에스파냐 내전이 시작되다; 독일과 이탈리아가 프랑코를 지지하다" },
  { t: D(1936, 10, 25), text: "로마-베를린 추축" },
  { t: D(1938, 3, 12), text: "독일이 오스트리아를 병합하다(안슐루스)" },
  { t: D(1939, 3, 15), text: "독일이 프라하를 점령하다: 뮌헨 협정이 깨지다" },
  { t: D(1939, 3, 31), text: "브리튼과 프랑스가 폴란드의 안전을 보장하다" },
  { t: D(1939, 4, 7), text: "이탈리아가 알바니아를 침공하다" },
  { t: D(1939, 9, 1), text: "독일이 폴란드를 침공하다; 영국과 프랑스가 선전 포고하다(9월 3일)" },
  { t: D(1939, 9, 17), text: "소련이 폴란드 동부를 침공하다" },
  { t: D(1940, 4, 9), text: "독일이 덴마크와 노르웨이를 침공하다" },
  { t: D(1940, 5, 10), text: "독일이 저지대 국가와 프랑스를 공격하다; 처칠이 총리가 되다" },
  { t: D(1940, 6, 22), text: "프랑스가 휴전 협정에 서명하다; 비시 정부가 남부를 통치하다" },
  { t: D(1940, 7, 10), text: "영국 본토 항공전이 시작되다" },
  { t: D(1941, 4, 6), text: "독일이 유고슬라비아와 그리스를 침공하다" },
  { t: D(1941, 6, 22), text: "바르바로사 작전: 독일이 소련을 침공하다" },
  { t: D(1941, 12, 5), text: "모스크바 앞의 소련 반격" },
  { t: D(1941, 12, 11), text: "독일이 미국에 선전 포고하다" },
  { t: D(1942, 11, 8), text: "연합군이 북아프리카에 상륙하다; 독일이 비시 프랑스를 점령하다" },
  { t: D(1943, 7, 10), text: "연합군이 시칠리아에 상륙하다" },
  { t: D(1943, 9, 8), text: "이탈리아가 항복하다; 독일이 북부를 점령하다" },
  { t: D(1944, 6, 22), text: "바그라티온 작전이 독일 중앙 집단군을 괴멸시키다" },
  { t: D(1944, 8, 25), text: "파리가 해방되다" },
  { t: D(1945, 5, 8), text: "독일이 무조건 항복하다" },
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
  { key: 'chelmno', name: "헤움노", t: D(1941, 12, 8), when: "1941년 12월", lon: 18.73, lat: 52.15, n: "최소 152,000명" },
  { key: 'belzec', name: "벨제츠", t: D(1942, 3, 17), when: "1942년 3월", lon: 23.46, lat: 50.37, n: "약 435,000명" },
  { key: 'sobibor', name: "소비보르", t: D(1942, 5, 1), when: "1942년 5월", lon: 23.59, lat: 51.45, n: "최소 167,000명" },
  { key: 'treblinka', name: "트레블링카", t: D(1942, 7, 23), when: "1942년 7월", lon: 22.05, lat: 52.63, n: "약 925,000명" },
  { key: 'auschwitz', name: "아우슈비츠-비르케나우", t: D(1942, 3, 1), when: "1942년 초", lon: 19.18, lat: 50.03, n: "약 1백만 명" },
];
export const CENTERS_TOTAL = 2.7;   // million (USHMM)
// the steps the page traces, and where they happened (USHMM; Britannica)
export const HOLO_PINS = [
  { key: 'nuremberg', name: "뉘른베르크", t: D(1935, 9, 15), lon: 11.08, lat: 49.45, pal: 'ink', what: "뉘른베르크 법이 유대인에게서 시민권을 박탈하다" },
  { key: 'vienna', name: "빈", t: D(1938, 11, 9), lon: 16.37, lat: 48.21, pal: 'ink', what: "수정의 밤: 독일과 오스트리아 전역에서 유대교 회당이 불타다" },
  { key: 'lodz', name: "우치", t: D(1940, 4, 30), lon: 19.46, lat: 51.76, pal: 'ink', what: "우치 게토가 봉쇄되다" },
  { key: 'warsaw', name: "바르샤바", t: D(1940, 11, 15), lon: 21.0, lat: 52.23, pal: 'ink', what: "바르샤바 게토가 봉쇄되다; 그 봉기, 1943년 4월" },
  { key: 'babyn', name: "바비 야르", t: D(1941, 9, 29), lon: 30.45, lat: 50.47, pal: 'ink', what: "독일 부대가 이틀 동안 키이우 유대인 33,771명을 총살하다" },
  { key: 'wannsee', name: "반제", t: D(1942, 1, 20), lon: 13.17, lat: 52.43, pal: 'ink', what: "관리들이 “최종 해결책”을 조율하다" },
  { key: 'copenhagen', name: "코펜하겐", t: D(1943, 10, 1), lon: 12.57, lat: 55.68, pal: 'blue', what: "덴마크인들이 유대인 약 7,200명을 배로 스웨덴의 안전한 곳으로 옮기다" },
];
export const HOLO_EVENTS = [
  { t: D(1933, 1, 30), text: "히틀러가 총리가 되다" },
  { t: D(1933, 4, 1), text: "유대인 상점에 대한 전국적 불매; 유대인이 공무원직에서 숙청되다" },
  { t: D(1935, 9, 15), text: "뉘른베르크 법" },
  { t: D(1938, 11, 9), text: "수정의 밤; 유대인 남성 약 30,000명이 강제 수용소로 보내지다" },
  { t: D(1939, 9, 1), text: "독일이 폴란드를 침공하다: 약 2백만 명의 유대인이 독일 지배 아래 놓이다" },
  { t: D(1939, 10, 1), text: "“T4 작전”: 장애인 살해가 시작되다" },
  { t: D(1940, 4, 30), text: "우치 게토가 봉쇄되다" },
  { t: D(1940, 11, 15), text: "바르샤바 게토가 봉쇄되다" },
  { t: D(1941, 6, 22), text: "소련 침공: 특별 기동대가 전선 뒤에서 유대인을 총살하다" },
  { t: D(1941, 9, 29), text: "바비 야르" },
  { t: D(1941, 12, 8), text: "헤움노에서 가스 학살이 시작되다" },
  { t: D(1942, 1, 20), text: "반제 회의" },
  { t: D(1942, 3, 17), text: "라인하르트 작전: 벨제츠, 이어 소비보르와 트레블링카" },
  { t: D(1942, 7, 22), text: "바르샤바 게토에서 트레블링카로의 이송이 시작되다" },
  { t: D(1943, 4, 19), text: "바르샤바 게토 봉기" },
  { t: D(1943, 10, 1), text: "덴마크 유대인의 구출" },
  { t: D(1944, 5, 15), text: "헝가리 유대인 약 437,000명이 이송됨, 대부분 아우슈비츠로" },
  { t: D(1944, 7, 23), text: "소련군이 마이다네크에 이르다" },
  { t: D(1945, 1, 27), text: "소련군이 아우슈비츠를 해방하다" },
  { t: D(1945, 4, 15), text: "영국군이 베르겐-벨젠에 들어가다" },
  { t: D(1945, 5, 8), text: "독일이 항복하다" },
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
  { row: 0, y: 1900, name: "플랑크: 에너지는 양자로 존재한다" },
  { row: 0, y: 1905, name: "아인슈타인: 특수 상대성 이론" },
  { row: 0, y: 1911, name: "러더퍼드: 원자의 핵" },
  { row: 0, y: 1913, name: "보어의 원자 모형" },
  { row: 0, y: 1915, name: "아인슈타인: 일반 상대성 이론" },
  { row: 0, y: 1926, name: "슈뢰딩거의 파동 방정식" },
  { row: 0, y: 1927, name: "하이젠베르크: 불확정성 원리" },
  { row: 0, y: 1938, name: "한과 슈트라스만이 우라늄 원자핵을 쪼개다" },
  { row: 0, y: 1942, name: "페르미의 원자로: 최초의 연쇄 반응" },
  { row: 0, y: 1945, name: "원자 폭탄" },
  { row: 1, y: 1900, name: "프로이트, 꿈의 해석" },
  { row: 1, y: 1907, name: "피카소, 아비뇽의 처녀들: 입체주의" },
  { row: 1, y: 1916, name: "다다, 취리히의 카바레 볼테르에서" },
  { row: 1, y: 1919, name: "바우하우스, 바이마르" },
  { row: 1, y: 1922, name: "조이스의 율리시스; 엘리엇의 황무지" },
  { row: 1, y: 1924, name: "브르통의 초현실주의 선언" },
  { row: 1, y: 1929, name: "레마르크, 서부 전선 이상 없다" },
  { row: 1, y: 1937, name: "피카소, 게르니카" },
  { row: 1, y: 1943, name: "사르트르, 존재와 무" },
  { row: 2, y: 1906, name: "핀란드: 여성 참정권, 유럽 최초" },
  { row: 2, y: 1913, name: "노르웨이: 여성 참정권" },
  { row: 2, y: 1918, name: "브리튼(30세 이상 여성), 독일: 여성 참정권" },
  { row: 2, y: 1928, name: "브리튼: 동등한 조건의 여성 참정권" },
  { row: 2, y: 1944, name: "프랑스: 여성이 참정권을 얻다" },
];
export const ROWS = ['science', "사상과 예술", "여성과 사회"];
export const cultureNow = (y, row) => { let e = null; for (const x of CULTURE) if (x.row === row && x.y <= y + 1e-6) e = x; return e; };
// women's work in the First World War (Britannica; Imperial War Museums): Britain's munitions workers
export const WOMEN = { munitions: "거의 1백만 명" };

// ---------- 8.11 one conflict causing the next: the chain, built a link at a time ----------
// col: column left to right; kind: war (red), economic (blue), political (dark), result (paper)
export const CHAIN = [
  { key: 'imperial', name: "제국 간 경쟁", col: 0, row: 0, kind: 'political' },
  { key: 'alliances', name: "동맹 체제", col: 0, row: 1, kind: 'political' },
  { key: 'militarism', name: "군국주의와 전쟁 계획", col: 0, row: 2, kind: 'political' },
  { key: 'nationalism', name: 'nationalism', col: 0, row: 3, kind: 'political' },
  { key: 'ww1', name: "제1차 세계 대전", col: 1, row: 1.5, kind: 'war' },
  { key: 'russia', name: "러시아 혁명", col: 2, row: 0, kind: 'political' },
  { key: 'versailles', name: "베르사유 체제", col: 2, row: 1.5, kind: 'political' },
  { key: 'debts', name: "전쟁 부채와 배상금", col: 2, row: 3, kind: 'economic' },
  { key: 'appease', name: "유화 정책", col: 3, row: 0, kind: 'political' },
  { key: 'fascism', name: "파시즘과 나치즘", col: 3, row: 1.5, kind: 'political' },
  { key: 'depression', name: "대공황", col: 3, row: 3, kind: 'economic' },
  { key: 'ww2', name: "제2차 세계 대전", col: 4, row: 1.5, kind: 'war' },
  { key: 'holocaust', name: "홀로코스트", col: 5, row: 0.5, kind: 'result' },
  { key: 'coldwar', name: "분단된 유럽", col: 5, row: 2.5, kind: 'result' },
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
