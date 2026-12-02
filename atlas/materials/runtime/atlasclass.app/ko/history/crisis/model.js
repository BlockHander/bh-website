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
  if (["체코", "슬로바키아", "헝가리"].includes(c)) return 'austria';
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
  if (['United Kingdom', "아일랜드"].includes(c)) return 'britain';
  if (['Russia', "벨라루스", "리투아니아", "라트비아", "에스토니아", "몰도바"].includes(c) || c === 'Ukraine') return 'russia';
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
  { y: D(1789, 7, 14), text: "바스티유가 함락됨. 프랑스 혁명" },
  { y: D(1792, 4, 20), text: "프랑스가 오스트리아에 선전 포고" },
  { y: D(1792, 9, 21), text: "군주제가 폐지됨: 프랑스는 공화국" },
  { y: D(1795, 1, 19), text: "바타비아 공화국, 최초의 자매 공화국" },
  { y: D(1797, 10, 17), text: "캄포포르미오 조약: 오스트리아가 벨기에를 넘김" },
  { y: D(1799, 11, 9), text: "브뤼메르 쿠데타: 나폴레옹이 제1통령으로 권력을 잡음" },
  { y: D(1801, 7, 15), text: "교황 비오 7세와의 정교 협약" },
  { y: D(1804, 3, 21), text: "민법전 공포" },
  { y: D(1804, 12, 2), text: "나폴레옹이 스스로 황제 관을 씀" },
  { y: D(1805, 10, 21), text: "트라팔가르: 영국이 제해권을 지킴" },
  { y: D(1805, 12, 2), text: "아우스터리츠: 오스트리아와 러시아가 패배" },
  { y: D(1806, 7, 12), text: "라인 연방, 신성 로마 제국의 종말(8월)" },
  { y: D(1806, 11, 21), text: "베를린 칙령: 대륙 봉쇄령" },
  { y: D(1807, 7, 7), text: "러시아 및 프로이센과의 틸지트 조약" },
  { y: D(1808, 5, 2), text: "마드리드 봉기, 에스파냐 전쟁" },
  { y: D(1809, 7, 6), text: "바그람: 오스트리아가 다시 패배" },
  { y: D(1810, 7, 9), text: "네덜란드 병합: 제국이 절정에 가까움" },
  { y: D(1812, 6, 24), text: "대육군이 네만강을 건너 러시아로 진입" },
  { y: D(1812, 9, 14), text: "나폴레옹이 모스크바에 입성" },
  { y: D(1812, 10, 19), text: "모스크바에서 퇴각 시작" },
  { y: D(1812, 11, 26), text: "베레지나강 도하" },
  { y: D(1813, 10, 16), text: "라이프치히, 제국민 전투" },
  { y: D(1814, 4, 6), text: "나폴레옹이 퇴위하고 엘바섬으로 유배" },
  { y: D(1815, 3, 1), text: "나폴레옹의 귀환: 백일천하" },
  { y: D(1815, 6, 18), text: "워털루" },
];
export const empEvent = y => last(EMP_EVENTS, y);
// the battles, each pin rising in its year: red a French victory, blue a French defeat (or a rising against France)
export const BATTLES = [
  { key: 'marengo', name: "마렝고", y: D(1800, 6, 14), lon: 8.75, lat: 44.9, win: 1, text: "오스트리아가 이탈리아에서 패배" },
  { key: 'trafalgar', name: "트라팔가르", y: D(1805, 10, 21), lon: -6.04, lat: 36.18, win: 0, text: "넬슨이 프랑스와 에스파냐 함대를 격파" },
  { key: 'austerlitz', name: "아우스터리츠", y: D(1805, 12, 2), lon: 16.76, lat: 49.13, win: 1, text: "오스트리아와 러시아가 패배" },
  { key: 'jena', name: "예나", y: D(1806, 10, 14), lon: 11.59, lat: 50.93, win: 1, text: "프로이센이 궤멸" },
  { key: 'friedland', name: "프리틀란트", y: D(1807, 6, 14), lon: 21.0, lat: 54.45, win: 1, text: "러시아가 패배, 틸지트에서 강화" },
  { key: 'madrid', name: "마드리드", y: D(1808, 5, 2), lon: -3.7, lat: 40.42, win: 0, text: "5월 2일 봉기, 게릴라전" },
  { key: 'wagram', name: "바그람", y: D(1809, 7, 6), lon: 16.56, lat: 48.3, win: 1, text: "오스트리아가 다시 패배" },
  { key: 'borodino', name: "보로디노", y: D(1812, 9, 7), lon: 35.82, lat: 55.52, win: 1, text: "모스크바로 가는 길의 값비싼 승리" },
  { key: 'leipzig', name: "라이프치히", y: D(1813, 10, 16), lon: 12.37, lat: 51.34, win: 0, text: "제국민 전투" },
  { key: 'waterloo', name: "워털루", y: D(1815, 6, 18), lon: 4.41, lat: 50.68, win: 0, text: "웰링턴과 블뤼허가 백일천하를 끝냄" },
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
  { key: 'clergy', name: "제1신분", who: "성직자", pop: 0.5, land: 10, deputies: 300, pal: 'blue' },
  { key: 'nobles', name: "제2신분", who: "귀족", pop: 1.5, land: 25, deputies: 300, pal: 'dark' },
  { key: 'third', name: "제3신분", who: "나머지 모두: 농민, 노동자, 부르주아", pop: 98, land: 65, deputies: 600, pal: 'red' },
];
export const EG = { opened: D(1789, 5, 5), doubled: D(1788, 12, 27), assembly: D(1789, 6, 17), oath: D(1789, 6, 20), perPawn: 50, peoplePawns: 200 };
// the estates' run: the people (0–.2), the land they own (.2–.35), their deputies seated (.35–.5), the vote by order
// (.5–.65), the Third Estate walking out to form the National Assembly (.65–.8); hold; then all back (.9–1)
export const ESTU = { people: [0.03, 0.2], land: [0.2, 0.35], seat: [0.35, 0.5], order: [0.5, 0.62], assembly: [0.65, 0.8] };
export const estPhase = c => { const u = frac(c / RUN); return u < ESTU.land[0] ? 'people' : u < ESTU.seat[0] ? 'land' : u < ESTU.order[0] ? 'seat' : u < ESTU.assembly[0] ? 'order' : u < 0.9 ? 'assembly' : 'back'; };
export const estBack = c => 1 - smooth(0.9, 0.99, frac(c / RUN));
export const CRISIS = { debtShare: "약 절반", americanWar: "십억 리브르가 넘음", notables: 1787, breadPeak: D(1789, 7, 14) };

// ---------- 5.2 and 5.3: the world of the sea powers, 1650 → 1815 ----------
// kind: brit Britain (red), fr France (blue), dutch the Dutch Republic (dark). Each region's course: [year, kind]
export const OVERSEAS = [
  { key: 'thirteen', name: "열세 식민지", where: t => ['NH', 'MA', 'ME', 'RI', 'CT', 'PA', 'DE', 'MD', 'VA', 'VT'].includes(t.state), steps: [[1650, 'brit'], [D(1783, 9, 3), null]] },
  { key: 'newneth', name: "뉴네덜란드, 이후 뉴욕", where: t => ['NY', 'NJ'].includes(t.state), steps: [[1650, 'dutch'], [D(1664, 9, 8), 'brit'], [D(1783, 9, 3), null]] },
  { key: 'carolina', name: "캐롤라이나와 조지아", where: t => ['NC', 'SC', 'GA'].includes(t.state), steps: [[1663, 'brit'], [D(1783, 9, 3), null]] },
  { key: 'ohio', name: "오하이오 지방과 오대호", where: t => ['OH', 'IN', 'IL', 'MI', 'WI', 'KY', 'TN', 'WV', 'AL', 'MS'].includes(t.state), steps: [[1682, 'fr'], [D(1763, 2, 10), 'brit'], [D(1783, 9, 3), null]] },
  { key: 'louisiana', name: "루이지애나", where: t => ['LA', 'AR', 'MO', 'IA', 'MN', 'KS', 'NE', 'OK', 'SD', 'ND', 'MT', 'WY', 'CO'].includes(t.state), steps: [[1682, 'fr'], [D(1762, 11, 3), null], [D(1800, 10, 1), 'fr'], [D(1803, 4, 30), null]] },
  { key: 'florida', name: "플로리다", where: t => t.state === 'FL', steps: [[D(1763, 2, 10), 'brit'], [D(1783, 9, 3), null]] },
  { key: 'quebec', name: "캐나다(뉴프랑스)", where: t => t.country === 'Canada' && t.lat < 52 && t.lon > -82 && t.lon < -62, steps: [[1650, 'fr'], [D(1763, 2, 10), 'brit']] },
  { key: 'acadia', name: "아카디아(노바스코샤)", where: t => t.country === 'Canada' && t.lon >= -67 && t.lon < -59 && t.lat < 47.5, steps: [[1650, 'fr'], [D(1713, 4, 11), 'brit']] },
  { key: 'newfoundland', name: "뉴펀들랜드", where: t => t.country === 'Canada' && t.lon >= -59.5 && t.lat > 46.5 && t.lat < 52, steps: [[1650, 'brit']] },
  { key: 'hudson', name: "루퍼츠랜드(허드슨 베이 회사)", where: t => t.country === 'Canada' && t.lat >= 52 && t.lat < 62 && t.lon > -105, steps: [[D(1670, 5, 2), 'brit']] },
  { key: 'guiana', name: "프랑스령 기아나", where: t => t.country === 'France' && t.lat < 10, steps: [[1664, 'fr']] },
  { key: 'suriname', name: 'Suriname', where: t => t.country === 'Suriname', steps: [[1667, 'dutch']] },
  { key: 'senegal', name: "세네갈(생루이)", where: t => t.country === 'Senegal', steps: [[1659, 'fr'], [D(1758, 5, 1), 'brit'], [D(1779, 1, 30), 'fr']] },
  { key: 'cape', name: "케이프 식민지", where: t => t.country === 'South Africa' && t.lat < -30 && t.lon < 26, steps: [[D(1652, 4, 6), 'dutch'], [D(1806, 1, 18), 'brit']] },
  { key: 'bengal', name: "벵골", where: t => (t.country === 'India' && t.lat > 21 && t.lon > 84.5) || t.country === 'Bangladesh', steps: [[D(1757, 6, 23), 'brit']] },
  { key: 'south', name: "남인도(카르나타카)", where: t => t.country === 'India' && t.lat < 15, steps: [[1749, 'fr'], [D(1761, 1, 15), null], [D(1799, 5, 4), 'brit']] },
  { key: 'india', name: "1805년까지의 나머지 영국령 인도", where: t => t.country === 'India' && t.lat >= 15 && !(t.lat > 21 && t.lon > 84.5) && !(t.lon < 75.5 && t.lat > 21) && t.lat < 30, steps: [[D(1803, 9, 11), 'brit']] },
  { key: 'ceylon', name: "실론", where: t => t.country === 'Sri Lanka', steps: [[D(1658, 6, 1), 'dutch'], [D(1796, 2, 15), 'brit']] },
  { key: 'indies', name: "네덜란드령 동인도", where: t => t.country === 'Indonesia', steps: [[1650, 'dutch']] },
  { key: 'australia', name: "뉴사우스웨일스", where: t => t.country === 'Australia' && t.lon > 141, steps: [[D(1788, 1, 26), 'brit']] },
];
export const overAt = (r, y) => { let k = null; for (const [a, v] of r.steps) if (a <= y) k = v; return k; };
export const GLOBE = { y0: 1650, y1: 1815 };
export const globeYear = c => GLOBE.y0 + (GLOBE.y1 - GLOBE.y0) * arc(frac(c / RUN), 0.04, 0.8, 0.9);
// 5.2: the trade routes, each its own power's colour (kind as above)
export const ROUTES = [
  { key: 'tri_brit', kind: 'brit', name: "영국의 대서양 삼각 무역: 공산품은 아프리카로, 노예로 잡힌 사람들은 자메이카로, 설탕은 본국으로", short: "영국의 삼각 무역", pts: [[-3, 53.4], [-10, 44], [-17, 21], [-8, 6], [2.5, 4.5], [-20, 6], [-45, 13], [-77, 17.5], [-74, 27], [-50, 41], [-20, 51], [-3, 53.4]] },
  { key: 'tri_fr', kind: 'fr', name: "프랑스의 대서양 삼각 무역: 낭트에서 세네갈과 위다로, 생도맹그로, 그리고 본국으로", short: "프랑스의 삼각 무역", pts: [[-1.55, 47.2], [-14, 38], [-17.4, 14.7], [-6, 3], [2.1, 4.2], [-28, 8], [-60, 15], [-72.3, 19.8], [-58, 30], [-28, 43], [-1.55, 47.2]] },
  { key: 'voc', kind: 'dutch', name: "네덜란드 동인도 회사: 암스테르담, 케이프, 바타비아", short: "바타비아로 가는 네덜란드", pts: [[4.9, 52.4], [-6, 47], [-17, 28], [-24, 2], [2, -30], [18.4, -35.5], [40, -39], [80, -36], [100, -20], [106.8, -6.1]] },
  { key: 'eic', kind: 'brit', name: "영국 동인도 회사: 런던에서 봄베이, 마드라스, 캘커타, 광저우로", short: "인도와 중국으로 가는 영국", pts: [[0, 51.5], [-8, 46], [-21, 26], [-29, 0], [-5, -28], [18.4, -37], [48, -24], [60, 3], [72.8, 18.9], [78, 5.5], [80.3, 13.1], [88.3, 21.5], [93, 13], [98, 5], [104, 1.5], [110, 10], [113.3, 23.1]] },
];
// 5.2: the ports of the trade (pins; the sugar islands are too small for the map's tiles)
export const PORTS = [
  { name: "리버풀", lon: -3, lat: 53.4, kind: 'brit' }, { name: "낭트", lon: -1.55, lat: 47.2, kind: 'fr' }, { name: "암스테르담", lon: 4.9, lat: 52.4, kind: 'dutch' },
  { name: "위다", lon: 2.1, lat: 6.35, kind: 'fr' }, { name: "자메이카", lon: -77.3, lat: 18.1, kind: 'brit' }, { name: "생도맹그", lon: -72.3, lat: 19.0, kind: 'fr' },
  { name: "바타비아", lon: 106.8, lat: -6.1, kind: 'dutch' }, { name: "캘커타", lon: 88.3, lat: 22.6, kind: 'brit' }, { name: "광저우", lon: 113.3, lat: 23.1, kind: 'brit' },
];
// 5.3: the battles of the rivalry, red a British victory, blue a French (or French-allied) one
export const RIVAL_PINS = [
  { key: 'plassey', name: "플라시", y: D(1757, 6, 23), lon: 88.25, lat: 23.8, win: 'brit', text: "로버트 클라이브가 동인도 회사를 위해 벵골을 차지" },
  { key: 'louisbourg', name: "루이스부르", y: D(1758, 7, 26), lon: -60.0, lat: 45.9, win: 'brit', text: "세인트로렌스강을 지키던 요새가 함락" },
  { key: 'quebec', name: "퀘벡", y: D(1759, 9, 13), lon: -71.2, lat: 46.8, win: 'brit', text: "울프가 에이브러햄 평원에서 몽칼름을 격파" },
  { key: 'pondicherry', name: "퐁디셰리", y: D(1761, 1, 15), lon: 79.8, lat: 11.9, win: 'brit', text: "프랑스의 인도 거점이 항복" },
  { key: 'yorktown', name: "요크타운", y: D(1781, 10, 19), lon: -76.5, lat: 37.2, win: 'fr', text: "워싱턴과 로샹보가 프랑스 함대와 함께 콘윌리스의 항복을 받아 냄" },
  { key: 'nile', name: "나일강", y: D(1798, 8, 1), lon: 30.1, lat: 31.3, win: 'brit', text: "넬슨이 아부키르만에서 나폴레옹의 함대를 격침" },
  { key: 'trafalgar', name: "트라팔가르", y: D(1805, 10, 21), lon: -6.04, lat: 36.18, win: 'brit', text: "넬슨이 프랑스와 에스파냐 함대를 격파" },
];
// the wars of the "second Hundred Years' War" between Britain and France, and what each peace moved (Britannica)
export const WARS = [
  { a: 1688, b: 1697, name: "9년 전쟁(윌리엄 왕 전쟁)", peace: "라이스바이크, 1697", moved: "해외에서는 거의 없음. 프랑스가 윌리엄 3세를 인정" },
  { a: 1701, b: 1714, name: "에스파냐 왕위 계승 전쟁", peace: "위트레흐트, 1713", moved: "영국이 지브롤터, 미노르카, 노바스코샤, 뉴펀들랜드, 허드슨만, 아시엔토를 얻음" },
  { a: 1740, b: 1748, name: "오스트리아 왕위 계승 전쟁", peace: "엑스라샤펠, 1748", moved: "정복지를 돌려줌: 마드라스는 영국에, 루이스버그는 프랑스에" },
  { a: 1756, b: 1763, name: "7년 전쟁", peace: "파리, 1763", moved: "영국이 캐나다와 미시시피강 동쪽의 모든 땅을 얻음. 프랑스는 인도의 무역 거점만 유지" },
  { a: 1778, b: 1783, name: "미국 독립 전쟁(프랑스는 1778년부터 참전)", peace: "파리와 베르사유, 1783", moved: "미국이 독립. 프랑스는 얻은 것이 거의 없고 부채가 치솟음" },
  { a: 1793, b: 1815, name: "혁명 전쟁과 나폴레옹 전쟁(영국과의)", peace: "빈과 파리, 1815", moved: "영국이 케이프, 실론, 몰타 등의 기지를 유지" },
];
export const BRITAIN = { navAct: 1651, bank: 1694, union: 1707, union2: 1801, asientoYears: 30, hundredYears: [1689, 1815] };
// the Atlantic slave trade (the Slave Voyages database): about 12.5 million people embarked, 1501–1866
export const SLAVE_TRADE = { embarked: 12.5, from: 1501, to: 1866 };
export const rivalNow = y => last(RIVAL_PINS, y);
export const overNow = y => { let r = null, ry = -Infinity; for (const o of OVERSEAS) for (const [a] of o.steps) if (a <= y && a > ry && a > GLOBE.y0) { r = o; ry = a; } return r ? { o: r, y: ry, k: overAt(r, ry) } : null; };

// ---------- 5.4 the Revolution on one strip, 1789–1799, and the guillotine ----------
// phase: lib the liberal phase (blue), rad the radical republic and the Terror (red), dir Thermidor and the Directory (dark)
export const PHASES = [
  { key: 'lib', a: D(1789, 5, 5), b: D(1792, 8, 10), name: "자유주의 국면: 입헌 군주제" },
  { key: 'rad', a: D(1792, 8, 10), b: D(1794, 7, 27), name: "급진 공화국과 공포 정치" },
  { key: 'dir', a: D(1794, 7, 27), b: D(1799, 11, 9), name: "테르미도르와 총재 정부" },
];
export const phaseAt = y => PHASES.find(p => y >= p.a && y < p.b) || (y < PHASES[0].a ? null : PHASES[2]);
// up: acts of the assemblies and governments; down: the crowds, the women and the war
export const REV = [
  { y: D(1789, 5, 5), short: 'Estates-General', up: 1, text: "삼부회가 베르사유에서 개회(5월 5일)" },
  { y: D(1789, 6, 20), short: "테니스 코트의 서약", up: 1, text: "국민의회가 프랑스에 헌법이 생길 때까지 해산하지 않겠다고 맹세(6월 20일)" },
  { y: D(1789, 7, 14), short: "바스티유", up: -1, text: "파리 군중이 바스티유를 습격(7월 14일)" },
  { y: D(1789, 8, 4), short: "8월 4일", up: 1, text: "의회가 봉건적 특권을 폐지(8월 4일 밤)" },
  { y: D(1789, 8, 26), short: "인권", up: 1, text: "인간과 시민의 권리 선언(8월 26일)" },
  { y: D(1789, 10, 5), short: "베르사유 행진", up: -1, text: "파리의 여성들이 베르사유로 행진해 왕을 파리로 데려옴(10월 5–6일)" },
  { y: D(1790, 7, 12), short: "성직자 기본법", up: 1, text: "성직자 기본법(7월 12일)" },
  { y: D(1791, 6, 20), short: "바렌", up: -1, text: "왕실 가족이 도주하다 바렌에서 붙잡힘(6월 20–21일)" },
  { y: D(1791, 9, 3), short: "헌법", up: 1, text: "1791년 헌법: 입헌 군주제" },
  { y: D(1791, 9, 15), short: "드 구주", up: -1, text: "올랭프 드 구주, 여성과 여성 시민의 권리 선언" },
  { y: D(1792, 4, 20), short: 'war', up: -1, text: "프랑스가 오스트리아에 선전 포고(4월 20일)" },
  { y: D(1792, 9, 21), short: "공화국", up: 1, text: "국민공회가 군주제를 폐지(9월 21일)" },
  { y: D(1793, 1, 21), short: "루이 16세", up: 1, text: "루이 16세가 단두대에서 처형됨(1월 21일)", blade: 1 },
  { y: D(1793, 4, 6), short: "위원회", up: 1, text: "공안 위원회가 설치됨(4월 6일)" },
  { y: D(1793, 5, 10), short: "여성 협회", up: -1, text: "혁명 공화파 여성 협회가 창설됨(5월 10일)" },
  { y: D(1793, 8, 23), short: "국민 총동원령", up: -1, text: "국민 총동원령: 18세부터 25세까지의 미혼 남성 모두가 징집됨(8월 23일)" },
  { y: D(1793, 9, 17), short: "용의자", up: 1, text: "반혁명 용의자 법(9월 17일), 일반 최고가격제가 물가와 임금을 고정(9월 29일)" },
  { y: D(1793, 10, 16), short: 'Marie-Antoinette', up: 1, text: "마리 앙투아네트가 단두대에서 처형됨(10월 16일)", blade: 1 },
  { y: D(1793, 10, 30), short: "클럽 금지", up: -1, text: "국민공회가 여성의 정치 클럽을 금지(10월 30일)" },
  { y: D(1793, 11, 10), short: "이성", up: -1, text: "노트르담에서 이성 축제: 탈그리스도교화(11월 10일)" },
  { y: D(1794, 2, 4), short: "노예제 폐지", up: 1, text: "국민공회가 식민지의 노예제를 폐지(2월 4일)" },
  { y: D(1794, 4, 5), short: "당통", up: 1, text: "조르주 당통이 단두대에서 처형됨(4월 5일)", blade: 1 },
  { y: D(1794, 7, 28), short: "로베스피에르", up: 1, text: "테르미도르: 로베스피에르가 실각(7월 27일)하고 단두대에서 처형됨(7월 28일)", blade: 1 },
  { y: D(1795, 11, 2), short: "총재 정부", up: 1, text: "총재 정부가 공화력 III년 헌법에 따라 권력을 잡음" },
  { y: D(1799, 11, 9), short: "브뤼메르", up: 1, text: "브뤼메르 18일: 나폴레옹의 쿠데타" },
];
export const TERROR = { y0: 1789, y1: 1800 };
export const terrorYear = c => TERROR.y0 + (TERROR.y1 - TERROR.y0) * arc(frac(c / RUN), 0.03, 0.85, 0.9);
export const revNow = y => last(REV, y);
// the blade falls in the half-year after each of the four executions marked, then is hauled back up
export const bladeDown = y => { let d = 0; for (const e of REV) if (e.blade) d = Math.max(d, smooth(e.y, e.y + 0.04, y) * (1 - smooth(e.y + 0.12, e.y + 0.3, y))); return d; };
// the Terror's death sentences carried out, by class (Donald Greer, The Incidence of the Terror, 1935, Table VI;
// summary executions and most of the Vendée's dead are not counted; the rest of the 100% are of unknown class)
export const GREER = { total: 16594, rows: [["노동 계급", 31.25], ['peasants', 28], ["상층 중간 계급", 14], ["하층 중간 계급", 10.5], ['nobility', 8.25], ['clergy', 6.5]] };
export const DEPARTMENTS = 83;
export const LEVEE = { ages: [18, 25] };

// ---------- 5.5 the debate: the Revolution's friends and critics in print; Haiti ----------
export const DEBATE = [
  { key: 'sieyes', who: "시에예스 신부", title: "제3신분이란 무엇인가?", y: D(1789, 1, 15), side: 1, idea: "제3신분이 곧 국민이다" },
  { key: 'burke', who: "에드먼드 버크", title: "프랑스 혁명에 관한 성찰", y: D(1790, 11, 1), side: 0, idea: "사회를 하나로 묶는 것은 추상적 권리가 아니라 전통이다" },
  { key: 'wollmen', who: "메리 울스턴크래프트", title: "인간의 권리 옹호", y: D(1790, 11, 29), side: 1, idea: "버크에 대한 답변: 권리는 이성에 근거한다" },
  { key: 'paine', who: "토머스 페인", title: "인권", y: D(1791, 3, 13), side: 1, idea: "세대마다 자신의 정부를 새로 만들 수 있다" },
  { key: 'gouges', who: "올랭프 드 구주", title: "여성과 여성 시민의 권리 선언", y: D(1791, 9, 15), side: 1, idea: "여성은 자유롭게 태어나며 권리에서 평등하다" },
  { key: 'wollwoman', who: "메리 울스턴크래프트", title: "여권의 옹호", y: D(1792, 1, 15), side: 1, idea: "여성의 교육과 평등한 권리" },
  { key: 'regicide', who: "에드먼드 버크", title: "국왕 시해 평화에 관한 편지", y: D(1796, 10, 20), side: 0, idea: "국왕을 시해한 공화국과는 평화가 없다" },
  { key: 'maistre', who: "조제프 드 메스트르", title: "프랑스에 관한 고찰", y: D(1796, 12, 1), side: 0, idea: "혁명은 신의 징벌이다. 왕좌와 제단이 돌아와야 한다" },
  { key: 'barruel', who: "오귀스탱 바뤼엘", title: "자코뱅주의 역사에 관한 회고록", y: D(1797, 6, 1), side: 0, idea: "혁명은 음모였다" },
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
  { key: 'russia', who: 'Russia', what: "바르샤바 공국 대부분이 러시아 황제 아래 폴란드 왕국으로, 핀란드(1809년 획득)", at: 0.08,
    where: t => t.country === 'Finland' || (t.country === 'Poland' && ['warsaw', 'wgalicia'].includes(region(t))) },
  { key: 'prussia', who: "프로이센", what: "라인란트와 베스트팔렌, 작센의 오분의 이, 포젠, 스웨덴령 포메른", at: 0.17,
    where: t => { const r = region(t); return r === 'posen' || r === 'swpom' || (r === 'leftbank' && (t.lat > 49.6 || t.lon < 7.3)) || (r === 'westphalia' && t.lat > 50.3 && t.lat < 52.4 && t.lon < 9.5) || (r === 'saxony' && t.lat > 51.15); } },
  { key: 'austria', who: 'Austria', what: "롬바르디아와 베네치아, 일리리아와 달마티아, 티롤과 잘츠부르크", at: 0.26,
    where: t => { const r = region(t); return r === 'venetia' || (r === 'cisalpine' && t.lat > 44.95 && t.lon > 8.7) || r === 'illyria' || r === 'dalmatia' || r === 'tyrol'; } },
  { key: 'netherlands', who: "네덜란드", what: "오스트리아령 네덜란드(벨기에): 프랑스의 북진을 막는 하나의 왕국", at: 0.35, where: t => region(t) === 'belgium' },
  { key: 'sardinia', who: 'Piedmont-Sardinia', what: "제노바, 그리고 되찾은 사보이와 니스: 프랑스 남동쪽의 방벽", at: 0.44, where: t => ['liguria', 'savoy'].includes(region(t)) },
  { key: 'sweden', who: 'Sweden', what: "노르웨이, 덴마크로부터(1814년 킬 조약)", at: 0.53, where: t => t.country === 'Norway' },
];
// Britain took no land in Europe but bases at sea: pins (the Cape and Ceylon are off this map)
export const BRIT_BASES = [{ name: "몰타", lon: 14.4, lat: 35.9 }, { name: "이오니아 제도", lon: 19.9, lat: 39.6 }, { name: "헬골란트", lon: 7.9, lat: 54.18 }];
export const BRIT_AT = 0.62;
// legitimacy: the dynasties restored, pins rising last
export const RESTORED = [
  { name: "파리", who: "루이 18세", lon: 2.35, lat: 48.86 },
  { name: "마드리드", who: "페르난도 7세", lon: -3.7, lat: 40.42 },
  { name: 'Naples', who: "페르디난도 4세(양시칠리아의 1세)", lon: 14.27, lat: 40.85 },
  { name: "토리노", who: "비토리오 에마누엘레 1세", lon: 7.69, lat: 45.07 },
  { name: 'Rome', who: "교황 비오 7세", lon: 12.5, lat: 41.9 },
];
export const REST_AT = 0.7;
// the great powers' own lands (dark): Britain, Russia, Austria, Prussia
export const powerOf = t => { const r = region(t); return r === 'britain' ? "영국" : r === 'russia' ? 'Russia' : ['austria', 'galicia'].includes(r) ? 'Austria' : r === 'prussia' ? "프로이센" : null; };
export const vienU = (c, at) => { const u = frac(c / RUN); return smooth(at, at + 0.07, u) * (1 - smooth(0.9, 0.98, u)); };
export const VIENNA = { open: D(1814, 9, 1), finalAct: D(1815, 6, 9), paris1: D(1814, 5, 30), paris2: D(1815, 11, 20), holy: D(1815, 9, 26), quadruple: D(1815, 11, 20), indemnity: 700, occupationYears: 5, confed: 39, carlsbad: 1819, aixla: 1818 };
export const vienNow = c => { const u = frac(c / RUN); let g = null; for (const x of GAINS) if (u >= x.at + 0.03 && u < 0.9) g = x; if (u >= BRIT_AT + 0.03 && u < 0.9) g = { who: "영국", what: "몰타, 이오니아 제도, 헬골란트, 케이프, 실론" }; if (u >= REST_AT + 0.03 && u < 0.9) g = { who: "정통성", what: "복위한 옛 왕조들" }; return g; };

// ---------- 5.8 Romanticism and revival ----------
export const ROMANTIC = [
  { y: 1738, who: "존 웨슬리", what: "올더스게이트에서의 회심(5월 24일). 감리교가 여기서 자라남" },
  { y: 1761, who: "장 자크 루소", what: "줄리, 또는 새로운 엘로이즈, 감정의 소설" },
  { y: 1762, who: "장 자크 루소", what: "에밀: 자연과 감정을 통해 아이를 교육하라" },
  { y: 1774, who: "요한 볼프강 폰 괴테", what: "젊은 베르터의 슬픔" },
  { y: 1798, who: "윌리엄 워즈워스와 새뮤얼 테일러 콜리지", what: "서정 민요집" },
  { y: 1802, who: "프랑수아르네 드 샤토브리앙", what: "그리스도교의 정수" },
  { y: 1804, who: "루트비히 판 베토벤", what: "영웅 교향곡(3번), 처음에는 나폴레옹에게 바치려 했음" },
  { y: 1814, who: "프란시스코 고야", what: "1808년 5월 3일: 마드리드 봉기자들을 총살하는 프랑스군" },
  { y: 1818, who: "카스파르 다비트 프리드리히", what: "안개 바다 위의 방랑자(1818년경)" },
];
export const WESLEY = { born: 1703, aldersgate: 1738, fieldPreaching: 1739, died: 1791 };
export const ROMAN = { fog: RUN / 3, sway: RUN / 10 };   // the fog crosses three times a run; the crowd sways ten

// ---------- 5.9 the period on one strip, 1648–1815 ----------
export const LONG = { from: 1640, to: 1820 };
export const longYear = c => LONG.from + (LONG.to - LONG.from) * arc(frac(c / RUN), 0.03, 0.85, 0.9);
// kind: war wars and revolutions (red, above), order treaties, settlements and reforms (blue, below)
export const LONG_EVENTS = [
  { y: 1648, kind: 'order', short: "베스트팔렌", text: "베스트팔렌 조약: 주권 국가와 세력 균형" },
  { y: 1651, kind: 'order', short: "항해법", text: "영국의 항해법: 식민지 무역은 영국 선박으로" },
  { y: 1652, kind: 'war', short: "영국-네덜란드 전쟁", text: "제1차 영국-네덜란드 전쟁(1652–1654)" },
  { y: 1688, kind: 'war', short: "명예혁명", text: "명예혁명: 왕권 위의 의회" },
  { y: 1713, kind: 'order', short: "위트레흐트", text: "위트레흐트 조약" },
  { y: 1740, kind: 'war', short: "오스트리아 왕위 계승", text: "프로이센의 프리드리히 2세가 슐레지엔을 차지" },
  { y: 1756, kind: 'war', short: "7년 전쟁", text: "7년 전쟁 시작" },
  { y: 1763, kind: 'order', short: "파리", text: "파리 조약: 영국이 캐나다를 얻음" },
  { y: 1772, kind: 'war', short: "폴란드 분할", text: "폴란드 제1차 분할(1772, 이후 1793, 1795)" },
  { y: 1776, kind: 'war', short: "미국의 독립", text: "미국 독립 선언" },
  { y: 1789, kind: 'war', short: "프랑스 혁명", text: "프랑스 혁명" },
  { y: 1793, kind: 'war', short: "공포 정치", text: "루이 16세 처형, 공포 정치" },
  { y: 1801, kind: 'order', short: "정교 협약", text: "나폴레옹과 교황의 정교 협약" },
  { y: 1804, kind: 'order', short: "민법전", text: "나폴레옹 법전" },
  { y: 1804, kind: 'war', short: "아이티", text: "아이티 독립" },
  { y: 1812, kind: 'war', short: 'Russia', text: "러시아 침공" },
  { y: 1815, kind: 'order', short: "빈", text: "빈 회의 최종 의정서" },
];
export const longNow = y => last(LONG_EVENTS, y);
export const LONG_SPANS = [
  { a: 1701, b: 1714, name: "에스파냐 왕위 계승 전쟁", kind: 'war' }, { a: 1756, b: 1763, name: "7년 전쟁", kind: 'war' },
  { a: 1789, b: 1799, name: "프랑스 혁명", kind: 'war' }, { a: 1799, b: 1815, name: "나폴레옹", kind: 'war' },
];
export const PRACTICE = {};   // the paid questions are in problems/crisis.mjs
