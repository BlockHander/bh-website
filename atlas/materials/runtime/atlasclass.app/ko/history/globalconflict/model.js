// Global conflict, c. 1900–present: every date, number and name the pages, plates, readouts and questions use, and the
// clock of each scene. Pure functions; every run is 30 s and every loop closes on it. Dates are fractional years (D).
// Borders are drawn on modern countries' tiles, so every map is a schematic of who held what, not a survey; where
// historians' estimates differ (death tolls above all) the range is kept and the pages say so.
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
const last = (list, t) => { let e = null; for (const v of list) if (v.t <= t + 1e-6) e = v; return e; };

// even–odd point in polygon on [lon, lat] pairs (maps.js has the same; this file must not load three.js)
export function inPoly(poly, lon, lat) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  return c;
}
const isIn = (...names) => t => names.includes(t.country);

export const UNIT = { from: 1900, share: '8–10%' };

// ---------- 7.1 the old regimes fall (Britannica, by country). The world map, 1900–1924 ----------
export const FALL = { y0: 1900, y1: 1924 };
export const fallYear = c => FALL.y0 + (FALL.y1 - FALL.y0) * arc(frac(c / RUN));
const RU_LANDS = ['Russia', "핀란드", "에스토니아", "라트비아", "리투아니아", 'Belarus', 'Ukraine', "몰도바", "조지아", "아르메니아", "아제르바이잔", "카자흐스탄", "우즈베키스탄", "투르크메니스탄", "키르기스스탄", "타지키스탄"];
const AH_LANDS = ["오스트리아", "헝가리", 'Czechia', "슬로바키아", "슬로베니아", "크로아티아", "보스니아 헤르체고비나"];
const OT_ARAB = ["시리아", "이라크", "요르단", "레바논", "이스라엘", "팔레스타인"];
// where each old regime stood, and when it fell: tiles turn red from `seed` between fell[0] and fell[1]
export const REGIMES = [
  { key: 'mexico', name: "포르피리오 디아스의 멕시코", after: 'Mexico', fell: [D(1910, 11, 20), D(1911, 5, 25)], seed: [-106.1, 28.6], where: isIn('Mexico'),
    text: "마데로가 봉기를 호소하다(1910년 11월 20일); 디아스가 사임하다(1911년 5월 25일)" },
  { key: 'qing', name: "청나라", after: "중화민국", fell: [D(1911, 10, 10), D(1912, 2, 12)], seed: [114.3, 30.6], where: isIn('China', "몽골"),
    text: "우창 봉기(1911년 10월 10일); 마지막 황제 푸이가 퇴위하다(1912년 2월 12일)" },
  { key: 'libya', name: "오스만령 리비아", after: "이탈리아령 리비아", fell: [D(1911, 9, 29), D(1912, 10, 18)], seed: [13.2, 32.9], where: isIn("리비아"),
    text: "이탈리아가 오스만에서 리비아를 빼앗다(1911–1912)" },
  { key: 'russia', name: "러시아 제국", after: "소비에트 러시아", fell: [D(1917, 3, 8), D(1917, 11, 7)], seed: [30.3, 59.9],
    where: t => RU_LANDS.includes(t.country) || (t.country === 'Poland' && t.lon > 18.5 && t.lat > 50.3 && t.lat < 53.3),
    text: "2월 혁명: 차르 니콜라이 2세가 퇴위하다(1917년 3월); 볼셰비키가 권력을 잡다(1917년 11월 7일)" },
  { key: 'arab', name: "오스만의 아랍 지방들", after: "영국과 프랑스의 지배", fell: [D(1917, 3, 11), D(1918, 10, 30)], seed: [47.8, 30.5],
    where: t => OT_ARAB.includes(t.country) || (t.country === 'Saudi Arabia' && t.lon < 41) || t.country === 'Yemen',
    text: "영국군과 아랍군이 바그다드(1917년 3월), 예루살렘(1917년 12월), 다마스쿠스(1918년 10월)를 점령하다" },
  { key: 'austria', name: "오스트리아-헝가리", after: "새 민족 국가들", fell: [D(1918, 10, 28), D(1918, 11, 13)], seed: [16.4, 48.2],
    where: t => AH_LANDS.includes(t.country) || (t.country === 'Poland' && t.lat <= 50.3 && t.lon > 19) || (t.country === 'Ukraine' && t.lon < 26 && t.lat > 47.8) || (t.country === 'Romania' && t.lat > 45.6 && t.lon < 26),
    text: "체코슬로바키아가 독립을 선언하다(1918년 10월 28일); 마지막 합스부르크 황제가 물러나다(1918년 11월 11일)" },
  { key: 'germany', name: "독일 제국", after: "바이마르 공화국", fell: [D(1918, 11, 3), D(1918, 11, 9)], seed: [10.1, 54.3],
    where: t => t.country === 'Germany' || (t.country === 'Poland' && (t.lon <= 18.5 || t.lat >= 53.3)),
    text: "킬에서 수병이 반란을 일으키다(1918년 11월 3일); 황제 빌헬름 2세가 퇴위하다(1918년 11월 9일)" },
  { key: 'turkey', name: "오스만 술탄제", after: "튀르키예 공화국", fell: [D(1922, 11, 1), D(1923, 10, 29)], seed: [32.9, 39.9], where: isIn('Turkey'),
    text: "술탄제가 폐지되다(1922년 11월 1일); 무스타파 케말이 튀르키예 공화국을 선포하다(1923년 10월 29일)" },
];
export const regimeKeys = ['mexico', 'qing', 'russia', 'turkey'];   // the four the page follows; the others are context
// Japan's empire (blue): Taiwan from 1895; Korea a protectorate from November 1905, annexed 22 August 1910
export const JAPAN = { taiwan: 1895, korea: [D(1905, 11, 17), D(1910, 8, 22)], tsushima: D(1905, 5, 27), portsmouth: D(1905, 9, 5) };
// the empires that held on (dark): Western Europe's, with their colonies (Britannica, 1914 holdings)
export const HELD = {
  uk: ['United Kingdom', "아일랜드", "캐나다", "오스트레일리아", "뉴질랜드", "남아프리카 공화국", "레소토", 'eSwatini', "보츠와나", "짐바브웨", "잠비아", "말라위", "케냐", "우간다", "수단", "남수단", 'Egypt',
    'Nigeria', "가나", "시에라리온", "감비아", "인도", "파키스탄", "방글라데시", "미얀마", "스리랑카", "말레이시아", "소말릴란드", "가이아나", "키프로스", "쿠웨이트", "카타르", "아랍에미리트"],
  fr: ['France', "알제리", "튀니지", 'Morocco', "모리타니", "세네갈", "말리", "기니", "코트디부아르", "부르키나파소", "니제르", "베냉", "차드", "중앙아프리카 공화국", "콩고", "가봉",
    "마다가스카르", "베트남", "라오스", "캄보디아", "지부티"],
  other: ["네덜란드", "인도네시아", "수리남", "벨기에", "콩고민주공화국", "포르투갈", "앙골라", "모잠비크"],
};
// the places that rise as the year reaches them. pal: red revolution, blue Japan, ink foreign intervention
export const FALL_PINS = [
  { key: 'beijing', name: "베이징", y: D(1900, 6, 20), lon: 116.4, lat: 39.9, pal: 'ink', what: "의화단 운동; 여덟 열강이 군대를 보내다(1900)" },
  { key: 'tsushima', name: "쓰시마", y: JAPAN.tsushima, lon: 129.5, lat: 34.3, pal: 'blue', what: "일본이 러시아 함대를 격침하다(1905년 5월 27–28일)" },
  { key: 'mexico', name: 'Mexico', y: D(1910, 11, 20), lon: -102, lat: 23.5, pal: 'red', what: "멕시코 혁명이 시작되다(1910)" },
  { key: 'wuchang', name: "우창", y: D(1911, 10, 10), lon: 114.3, lat: 30.6, pal: 'red', what: "1911년 신해혁명이 시작되다" },
  { key: 'petrograd', name: "페트로그라드", y: D(1917, 3, 8), lon: 30.3, lat: 59.9, pal: 'red', what: "러시아 혁명(1917)" },
  { key: 'ankara', name: "앙카라", y: D(1923, 10, 29), lon: 32.9, lat: 39.9, pal: 'red', what: "튀르키예 공화국(1923)" },
];
export const FALL_EVENTS = [
  { t: D(1900, 6, 20), text: "의화단 운동이 베이징의 외국 공사관을 포위하다" },
  { t: D(1904, 2, 8), text: "러일 전쟁이 시작되다" },
  { t: D(1905, 1, 22), text: "피의 일요일: 러시아 혁명; 차르가 두마를 양보하다" },
  { t: JAPAN.tsushima, text: "일본이 쓰시마에서 러시아 함대를 격파하다" },
  { t: D(1908, 7, 24), text: "청년 튀르크당이 오스만 술탄에게 헌법 부활을 강요하다" },
  { t: JAPAN.korea[1], text: "일본이 한국을 병합하다" },
  ...REGIMES.map(r => ({ t: r.fell[0], text: r.text })),
  { t: D(1917, 2, 5), text: "멕시코의 새 헌법: 토지 개혁, 노동권, 국가의 지하자원" },
  { t: D(1920, 5, 21), text: "멕시코 혁명의 전투가 대체로 끝나다" },
  { t: D(1921, 7, 1), text: "중국 공산당이 상하이에서 창당되다" },
  { t: D(1922, 12, 30), text: "소비에트 사회주의 공화국 연방이 수립되다" },
].sort((a, b) => a.t - b.t);
export const fallEvent = y => last(FALL_EVENTS, y);
export const regimeFallen = (r, y) => y >= r.fell[1];

// ---------- 7.2 the July crisis and the war's spread, on the map of Europe ----------
// the clock: the first half of the arc runs the crisis day by day (Sarajevo to the Marne), the second the war's spread
export const JULY = { a0: D(1914, 6, 28), a1: D(1914, 9, 12), b1: D(1917, 7, 15), split: 0.55 };
export const julyDate = c => { const k = arc(frac(c / RUN), 0.03, 0.8, 0.9), s = JULY.split; return k < s ? JULY.a0 + (JULY.a1 - JULY.a0) * k / s : JULY.a1 + (JULY.b1 - JULY.a1) * (k - s) / (1 - s); };
// which state held a tile in 1914 (modern countries split where 1914's borders ran; approximate)
export function polity1914(t) {
  const c = t.country, { lon, lat } = t;
  if (c === 'Germany' || (c === 'Russia' && lon < 23 && lat < 56)) return 'de';
  if (c === 'Poland') return (lat > 53.2 && lon < 22.8) || lon < 17.8 || (lat < 51.3 && lon < 19.2) ? 'de' : lat < 50.4 && lon >= 19.2 ? 'ah' : 'ru';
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
  if (OT_ARAB.includes(c)) return 'ot';
  if (c === 'Greece') return lon > 24.6 && lat > 40.75 && lat < 41.8 ? 'bg' : 'gr';
  if (c === 'Bulgaria') return lat > 43.4 && lon > 26.8 ? 'ro' : 'bg';
  if (RU_LANDS.includes(c)) return 'ru';
  if (['United Kingdom', "아일랜드", "키프로스", "북키프로스"].includes(c)) return 'uk';
  if (c === 'Morocco' && lat > 34.9 && lon < -2) return 'es';
  if (["알제리", "튀니지", 'Morocco'].includes(c)) return 'fr';
  return { Belgium: 'be', Netherlands: 'nl', Portugal: 'pt', Spain: 'es', Switzerland: 'ch', Norway: 'no', Sweden: 'se', Albania: 'al', Iran: 'ir' }[c] || null;
}
// each state's course: [date, side, level] from that date (side red: the Central Powers' bloc; blue: the Entente's;
// level 0.4 allied in peace, 1 at war). Italy, in the Triple Alliance, stays out in 1914 and joins the Allies in 1915.
export const SIDES = {
  de: { name: 'Germany', steps: [[1914, 'red', 0.4], [D(1914, 8, 1), 'red', 1]] },
  ah: { name: "오스트리아-헝가리", steps: [[1914, 'red', 0.4], [D(1914, 7, 28), 'red', 1]] },
  it: { name: 'Italy', steps: [[1914, 'red', 0.4], [D(1914, 8, 3), null, 0], [D(1915, 5, 23), 'blue', 1]] },
  ot: { name: "오스만 제국", steps: [[D(1914, 8, 2), 'red', 0.4], [D(1914, 10, 29), 'red', 1]] },
  bg: { name: 'Bulgaria', steps: [[D(1915, 10, 14), 'red', 1]] },
  fr: { name: 'France', steps: [[1914, 'blue', 0.4], [D(1914, 8, 3), 'blue', 1]] },
  ru: { name: 'Russia', steps: [[1914, 'blue', 0.4], [D(1914, 8, 1), 'blue', 1]] },
  uk: { name: "영국", steps: [[1914, 'blue', 0.4], [D(1914, 8, 4), 'blue', 1]] },
  rs: { name: 'Serbia', steps: [[D(1914, 7, 28), 'blue', 1]] },
  me: { name: 'Montenegro', steps: [[D(1914, 8, 6), 'blue', 1]] },
  be: { name: "벨기에", steps: [[D(1914, 8, 4), 'blue', 1]] },
  pt: { name: "포르투갈", steps: [[D(1916, 3, 9), 'blue', 1]] },
  ro: { name: 'Romania', steps: [[D(1916, 8, 27), 'blue', 1]] },
  gr: { name: 'Greece', steps: [[D(1917, 6, 30), 'blue', 1]] },
};
// a side's level for a state at date t: each step eases in over w years from its date
export function sideLevel(steps, side, t, w = 0.012) {
  let v = 0, prev = 0;
  for (const [d, s, l] of steps) { const now = s === side ? l : 0; v += (now - prev) * smooth(d, d + w, t); prev = now; }
  return v;
}
export const JULY_EVENTS = [
  { t: D(1914, 6, 28), text: "프란츠 페르디난트 대공이 사라예보에서 암살되다" },
  { t: D(1914, 7, 5), text: "독일이 오스트리아-헝가리에 지지를 약속하다(“백지 수표”)" },
  { t: D(1914, 7, 23), text: "오스트리아-헝가리가 세르비아에 최후통첩을 보내다" },
  { t: D(1914, 7, 28), text: "오스트리아-헝가리가 세르비아에 선전 포고하다" },
  { t: D(1914, 7, 30), text: "러시아가 총동원령을 내리다" },
  { t: D(1914, 8, 1), text: "독일이 러시아에 선전 포고하다" },
  { t: D(1914, 8, 3), text: "독일이 프랑스에 선전 포고하다; 이탈리아는 중립을 지키다" },
  { t: D(1914, 8, 4), text: "독일이 벨기에를 침공하다; 영국이 독일에 선전 포고하다" },
  { t: D(1914, 9, 6), text: "제1차 마른 전투가 독일군을 파리 앞에서 막다" },
  { t: D(1914, 10, 29), text: "오스만 제국이 참전하다" },
  { t: D(1915, 5, 23), text: "이탈리아가 오스트리아-헝가리에 선전 포고하다" },
  { t: D(1915, 10, 14), text: "불가리아가 동맹국 편에 서다" },
  { t: D(1916, 3, 9), text: "독일이 포르투갈에 선전 포고하다" },
  { t: D(1916, 8, 27), text: "루마니아가 연합국에 가담하다" },
  { t: D(1917, 4, 6), text: "미국이 독일에 선전 포고하다" },
  { t: D(1917, 6, 30), text: "그리스가 연합국에 가담하다" },
];
export const julyEvent = t => last(JULY_EVENTS, t);
export const SARAJEVO = { lon: 18.41, lat: 43.86, t: D(1914, 6, 28) };
// Germany's sweep through Belgium toward Paris (the Schlieffen Plan, as carried out), 4 August to 5 September 1914
export const SWEEP = { t0: D(1914, 8, 4), t1: D(1914, 9, 5), pts: [[6.9, 50.9], [5.6, 50.65], [4.4, 50.6], [3.4, 50.1], [2.9, 49.4], [2.6, 48.95]] };
// the Western Front as it set in late 1914, from the Channel to Switzerland (trench line, approximate)
export const FRONT = { t0: D(1914, 9, 15), t1: D(1914, 11, 22), pts: [[2.75, 51.13], [2.88, 50.85], [2.78, 50.29], [2.95, 49.58], [4.03, 49.25], [5.38, 49.16], [5.6, 48.85], [6.6, 48.4], [7.15, 47.55]] };

// ---------- 7.3 the world at war, 1914–1918, and the men brought from the colonies ----------
export const WW1 = { t0: D(1914, 7, 28), t1: D(1918, 11, 11) };
export const ww1Date = c => WW1.t0 + (WW1.t1 - WW1.t0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
// who was in the war where, by modern country (colonies with their rulers; Britannica). steps as in SIDES.
const CP = (...s) => ({ steps: s });
export const WORLD14 = [
  { key: 'de', name: 'Germany', where: t => t.country === 'Germany' || (t.country === 'Poland' && (t.lon <= 18.5 || t.lat >= 53.3)), ...CP([1914, 'red', 1]) },
  { key: 'ah', name: "오스트리아-헝가리", where: t => AH_LANDS.includes(t.country) || (t.country === 'Poland' && t.lat <= 50.3 && t.lon > 19) || (t.country === 'Ukraine' && t.lon < 26 && t.lat > 47.8) || (t.country === 'Romania' && t.lat > 45.6 && t.lon < 26), ...CP([1914, 'red', 1]) },
  { key: 'ot', name: "오스만 제국", where: t => t.country === 'Turkey' || OT_ARAB.includes(t.country) || (t.country === 'Saudi Arabia' && t.lon < 41) || t.country === 'Yemen', ...CP([D(1914, 10, 29), 'red', 1]) },
  { key: 'bg', name: 'Bulgaria', where: isIn('Bulgaria'), ...CP([D(1915, 10, 14), 'red', 1]) },
  // Germany's colonies: Central Powers' ground until taken
  { key: 'togo', name: "토고란트", where: isIn("토고"), ...CP([1914, 'red', 1], [D(1914, 8, 26), 'blue', 1]) },
  { key: 'newguinea', name: "독일령 뉴기니", where: t => t.country === 'Papua New Guinea' && t.lat > -6, ...CP([1914, 'red', 1], [D(1914, 9, 17), 'blue', 1]) },
  { key: 'swa', name: "독일령 남서아프리카", where: isIn("나미비아"), ...CP([1914, 'red', 1], [D(1915, 7, 9), 'blue', 1]) },
  { key: 'kamerun', name: "카메룬", where: isIn("카메룬"), ...CP([1914, 'red', 1], [D(1916, 2, 18), 'blue', 1]) },
  { key: 'gea', name: "독일령 동아프리카", where: isIn("탄자니아", "르완다", "부룬디"), ...CP([1914, 'red', 1]) },   // Lettow-Vorbeck surrendered on 25 November 1918, after the armistice
  { key: 'ru', name: 'Russia', where: t => RU_LANDS.includes(t.country) || (t.country === 'Poland' && t.lon > 18.5 && t.lat > 50.3 && t.lat < 53.3), ...CP([D(1914, 8, 1), 'blue', 1], [D(1918, 3, 3), null, 0]) },
  { key: 'rs', name: "세르비아와 몬테네그로", where: isIn('Serbia', 'Montenegro', 'Kosovo', 'Macedonia'), ...CP([D(1914, 7, 28), 'blue', 1]) },
  { key: 'fr', name: "프랑스와 그 제국", where: t => HELD.fr.includes(t.country), ...CP([D(1914, 8, 3), 'blue', 1]) },
  { key: 'uk', name: "영국과 그 제국", where: t => HELD.uk.includes(t.country) || (t.country === 'Papua New Guinea' && t.lat <= -6), ...CP([D(1914, 8, 4), 'blue', 1]) },
  { key: 'be', name: "벨기에와 콩고", where: isIn("벨기에", "콩고민주공화국"), ...CP([D(1914, 8, 4), 'blue', 1]) },
  { key: 'jp', name: "일본과 그 제국", where: isIn("일본", 'North Korea', 'South Korea', "타이완"), ...CP([D(1914, 8, 23), 'blue', 1]) },
  { key: 'it', name: "이탈리아와 그 식민지", where: isIn('Italy', "리비아", "에리트레아", "소말리아"), ...CP([D(1915, 5, 23), 'blue', 1]) },
  { key: 'pt', name: "포르투갈과 그 식민지", where: isIn("포르투갈", "앙골라", "모잠비크", 'Guinea-Bissau', 'Timor-Leste'), ...CP([D(1916, 3, 9), 'blue', 1]) },
  { key: 'ro', name: 'Romania', where: isIn('Romania', "몰도바"), ...CP([D(1916, 8, 27), 'blue', 1], [D(1918, 5, 7), null, 0], [D(1918, 11, 10), 'blue', 1]) },
  { key: 'us', name: "미국", where: isIn('USA', "필리핀", "쿠바", "파나마"), ...CP([D(1917, 4, 6), 'blue', 1]) },
  { key: 'gr', name: 'Greece', where: isIn('Greece'), ...CP([D(1917, 6, 30), 'blue', 1]) },
  { key: 'th', name: "시암", where: isIn("태국"), ...CP([D(1917, 7, 22), 'blue', 1]) },
  { key: 'lr', name: "라이베리아", where: isIn("라이베리아"), ...CP([D(1917, 8, 4), 'blue', 1]) },
  { key: 'cn', name: 'China', where: isIn('China'), ...CP([D(1917, 8, 14), 'blue', 1]) },
  { key: 'br', name: "브라질", where: isIn("브라질"), ...CP([D(1917, 10, 26), 'blue', 1]) },
];
// the men brought to the war by sea: a route each, a ship sailing it from the year it began. Numbers are rounded and
// approximate (Britannica; Commonwealth War Graves Commission; estimates vary).
const SUEZ = [[51, 12.3], [43.5, 12.6], [38.5, 20], [34, 27.5], [32.5, 31.2]];
export const ROUTES = [
  { key: 'india', name: "인도", from: D(1914, 8, 24), who: "인도인 병사와 노동자", n: "1백만 명 이상이 해외에서 복무했다", pts: [[72.8, 18.9], [62, 14], ...SUEZ, [25, 33.8], [15, 36.6], [8.5, 40.5], [5.4, 43.3]] },
  { key: 'wafrica', name: "서아프리카", from: D(1914, 9, 1), who: "프랑스령 서아프리카 출신의 세네갈 보병(티라이외르)", n: "약 200,000명 징집", pts: [[-17.4, 14.7], [-19, 22], [-12, 31], [-7.5, 35.6], [-2, 36.3], [3, 39], [5.4, 43.3]] },
  { key: 'anzac', name: "오스트레일리아와 뉴질랜드", from: D(1914, 11, 1), who: "오스트레일리아·뉴질랜드 군단(ANZAC)", n: "1915년 갈리폴리, 이어서 서부 전선", pts: [[117.9, -35.0], [100, -22], [80, -6], [62, 9], ...SUEZ, [28, 35.5], [26.3, 40.1]] },
  { key: 'canada', name: "캐나다", from: D(1914, 10, 3), who: "캐나다군", n: "약 620,000명 입대", pts: [[-63.6, 44.6], [-48, 47.5], [-28, 50.6], [-10, 50.4], [-1.4, 50.6]] },
  { key: 'china', name: 'China', from: D(1917, 1, 1), who: "중국인 노동 부대", n: "프랑스의 노동자 약 140,000명", pts: [[122.1, 37.5], [124, 30], [117.5, 20], [109, 10], [103.8, 1.6], [95, 5.6], [80, 5.8], [62, 12], ...SUEZ, [20, 34.3], [9, 38.6], [5.4, 43.3]] },
  { key: 'usa', name: "미국", from: D(1917, 6, 1), who: "미국 원정군", n: "약 2백만 명이 프랑스에 도착했다", pts: [[-74, 40.5], [-52, 42.5], [-26, 46.5], [-4.5, 48.4]] },
];
export const ROUTE_TRIP = 7.5;   // s per crossing: four a run
export const WW1_EVENTS = [
  { t: WW1.t0, text: "오스트리아-헝가리가 세르비아에 선전 포고하다" },
  { t: D(1914, 8, 23), text: "일본이 독일에 선전 포고하다" },
  { t: D(1914, 9, 6), text: "마른: 독일군의 진격이 멈추고 참호전이 자리 잡다" },
  { t: D(1914, 10, 29), text: "오스만 제국이 참전하다" },
  { t: D(1915, 4, 22), text: "독일이 이프르에서 독가스(염소)를 쓰다" },
  { t: D(1915, 4, 25), text: "연합군이 갈리폴리에 상륙하다(1916년 1월까지)" },
  { t: D(1915, 5, 7), text: "독일 잠수함이 루시타니아호를 침몰시키다" },
  { t: D(1916, 2, 21), text: "베르됭(1916년 12월까지)" },
  { t: D(1916, 7, 1), text: "솜(1916년 11월까지); 9월에 전차가 처음 쓰이다" },
  { t: D(1917, 4, 6), text: "미국이 독일에 선전 포고하다" },
  { t: D(1917, 11, 7), text: "볼셰비키가 러시아에서 권력을 잡다" },
  { t: D(1918, 3, 3), text: "브레스트리토프스크 조약: 러시아가 전쟁에서 이탈" },
  { t: D(1918, 3, 21), text: "독일의 봄 대공세, 마지막 공세" },
  { t: D(1918, 11, 11), text: "휴전" },
];
export const ww1Event = t => last(WW1_EVENTS, t);
export const WW1_PINS = [
  { name: "서부 전선", lon: 3.5, lat: 49.8, t: D(1914, 9, 15) },
  { name: 'Gallipoli', lon: 26.3, lat: 40.2, t: D(1915, 4, 25), end: D(1916, 1, 9) },
];
// the war's toll, rounded (Britannica: about 8.5 million military dead; civilian estimates vary widely)
export const WW1_DEAD = { military: 8.5, mobilized: 65 };   // millions

// ---------- 7.4 the contracting spiral of world trade (Kindleberger, The World in Depression, 1973, from the League
// of Nations): total imports of 75 countries in January of each year, millions of US gold dollars a month ----------
export const SPIRAL = [[1929, 2997.7], [1930, 2738.9], [1931, 1838.9], [1932, 1206.0], [1933, 992.4]];
export const TRADE_FALL = 1 - SPIRAL[4][1] / SPIRAL[0][1];
// between the Januaries the curve is joined log-linearly (the months in between are not drawn from data)
export const tradeAt = y => {
  if (y <= SPIRAL[0][0]) return SPIRAL[0][1];
  for (let i = 1; i < SPIRAL.length; i++) if (y <= SPIRAL[i][0]) { const [a, pa] = SPIRAL[i - 1], [b, pb] = SPIRAL[i]; return pa * (pb / pa) ** ((y - a) / (b - a)); }
  return SPIRAL[SPIRAL.length - 1][1];
};
export const spiralYear = c => SPIRAL[0][0] + (SPIRAL[4][0] - SPIRAL[0][0]) * arc(frac(c / RUN), 0.05, 0.8, 0.9);
// the depression in numbers the page quotes (US: BLS/Lebergott; Germany: registered unemployed; Dow Jones)
export const DEP = { usUnemp1933: 24.9, germanyUnemp1932: 6, dowPeak: 381.17, dowLow: 41.22, smoot: D(1930, 6, 17), creditAnstalt: D(1931, 5, 11), ukGold: D(1931, 9, 21) };
export const DOW_FALL = 1 - DEP.dowLow / DEP.dowPeak;
// what governments did: the page's table and the figure's ring of responses
export const RESPONSES = [
  { key: 'newdeal', who: "미국", what: "뉴딜(1933년부터): 구제 일자리, 은행과 주식 규제, 사회 보장" },
  { key: 'soviet', who: "소련", what: "5개년 계획(1928년부터)과 농장의 강제 집단화" },
  { key: 'fascist', who: "이탈리아, 독일", what: "국가가 이끄는 조합주의 경제, 공공사업, 재무장" },
  { key: 'latin', who: "브라질, 멕시코", what: "바르가스의 신국가 체제(1937); 카르데나스가 멕시코의 석유를 국유화하다(1938)" },
  { key: 'japan', who: "일본", what: "적자 재정, 더 싸진 엔화, 군사비 지출과 팽창" },
];

// ---------- 7.5 the peace settlement and what it left unresolved, 1918–1932 (the Afro-Eurasian map) ----------
export const PEACE = { y0: D(1917, 11, 1), y1: D(1932, 12, 1) };
export const peaceYear = c => PEACE.y0 + (PEACE.y1 - PEACE.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
// new nation-states (blue), each from its declaration (Britannica)
export const NEWSTATES = [
  { name: "핀란드", y: D(1917, 12, 6), seed: [24.9, 60.2], where: isIn("핀란드") },
  { name: "리투아니아", y: D(1918, 2, 16), seed: [25.3, 54.7], where: isIn("리투아니아") },
  { name: "에스토니아", y: D(1918, 2, 24), seed: [24.7, 59.4], where: isIn("에스토니아") },
  { name: "체코슬로바키아", y: D(1918, 10, 28), seed: [14.4, 50.1], where: isIn('Czechia', "슬로바키아") },
  { name: 'Poland', y: D(1918, 11, 11), seed: [21.0, 52.2], where: isIn('Poland') },
  { name: "오스트리아", y: D(1918, 11, 12), seed: [16.4, 48.2], where: isIn("오스트리아") },
  { name: "헝가리", y: D(1918, 11, 16), seed: [19.0, 47.5], where: isIn("헝가리") },
  { name: "라트비아", y: D(1918, 11, 18), seed: [24.1, 56.9], where: isIn("라트비아") },
  { name: "유고슬라비아(세르비아·크로아티아·슬로베니아 왕국)", short: "유고슬라비아", y: D(1918, 12, 1), seed: [20.5, 44.8], where: isIn("슬로베니아", "크로아티아", "보스니아 헤르체고비나", 'Serbia', 'Montenegro', 'Kosovo', 'Macedonia') },
  { name: "아프가니스탄(완전한 독립)", short: "아프가니스탄", y: D(1919, 8, 8), seed: [69.2, 34.5], where: isIn("아프가니스탄") },
  { name: "이집트(명목상의 독립)", short: 'Egypt', y: D(1922, 2, 28), seed: [31.2, 30.0], where: isIn('Egypt'), level: 0.5 },
  { name: "아일랜드 자유국", short: "아일랜드 자유국", y: D(1922, 12, 6), seed: [-6.3, 53.3], where: isIn("아일랜드") },
  { name: 'Turkey', y: D(1923, 10, 29), seed: [32.9, 39.9], where: isIn('Turkey') },
  { name: "이라크(위임 통치 종료)", short: "이라크", y: D(1932, 10, 3), seed: [44.4, 33.3], where: isIn("이라크") },
];
// League of Nations mandates (red): territory taken from Germany and the Ottoman Empire, governed by the victors
// "until such time as they are able to stand alone". Middle East: San Remo, April 1920; Africa: allotted May 1919
export const MANDATES = [
  { key: 'syria', name: "시리아와 레바논", power: 'France', y: D(1920, 4, 25), seed: [36.3, 33.5], where: isIn("시리아", "레바논") },
  { key: 'iraq', name: "이라크", power: "영국", y: D(1920, 4, 25), end: D(1932, 10, 3), seed: [44.4, 33.3], where: isIn("이라크") },
  { key: 'palestine', name: "팔레스타인과 트랜스요르단", power: "영국", y: D(1920, 4, 25), seed: [35.2, 31.8], where: isIn("이스라엘", "팔레스타인", "요르단") },
  { key: 'tanganyika', name: "탕가니카", power: "영국", y: D(1919, 6, 28), seed: [39.3, -6.8], where: isIn("탄자니아") },
  { key: 'rwanda', name: "루안다우룬디", power: "벨기에", y: D(1919, 6, 28), seed: [29.9, -2.0], where: isIn("르완다", "부룬디") },
  { key: 'cameroon', name: "카메룬과 토고란트", power: "프랑스와 영국", y: D(1919, 6, 28), seed: [11.5, 3.9], where: isIn("카메룬", "토고") },
  { key: 'swa', name: "남서아프리카", power: "남아프리카 공화국", y: D(1919, 6, 28), seed: [17.1, -22.6], where: isIn("나미비아") },
  { key: 'newguinea', name: "뉴기니", power: "오스트레일리아", y: D(1919, 6, 28), seed: [145.8, -5.2], where: t => t.country === 'Papua New Guinea' && t.lat > -6 },
];
// Japan's empire (dark): Korea and Taiwan; Germany's rights in Shandong, given to Japan at Versailles and handed back
// under the Shandong treaty (4 February 1922); Manchuria, seized from September 1931 (Manchukuo, 18 February 1932)
export const JAPAN_EMPIRE = [
  { name: "일본, 한국, 타이완", y: 1900, where: isIn("일본", 'North Korea', 'South Korea', "타이완"), seed: [139.7, 35.7] },
  { name: "산둥(옛 독일의 권익)", y: D(1919, 6, 28), end: D(1922, 2, 4), seed: [120.3, 36.1], near: 2.4 },
  { name: "만주(만주국)", y: D(1931, 9, 18), y1: D(1932, 2, 18), seed: [123.4, 41.8], where: t => t.country === 'China' && t.lon >= 119.5 && t.lat >= 41 },
];
// where people rose against empire, each in the year it happened (Britannica)
export const PROTESTS = [
  { key: 'cairo', name: "카이로", y: D(1919, 3, 9), lon: 31.24, lat: 30.04, what: "영국 지배에 맞선 1919년 이집트 혁명" },
  { key: 'seoul', name: "서울", y: D(1919, 3, 1), lon: 126.98, lat: 37.57, what: "한국 독립을 위한 3·1 운동" },
  { key: 'amritsar', name: "암리차르", y: D(1919, 4, 13), lon: 74.87, lat: 31.63, what: "영국군이 암리차르에서 군중에게 발포하다: 수백 명 사망" },
  { key: 'beijing', name: "베이징", y: D(1919, 5, 4), lon: 116.4, lat: 39.9, what: "산둥 결정에 반대한 5·4 운동" },
  { key: 'versailles', name: 'Versailles', y: D(1919, 6, 28), lon: 2.13, lat: 48.8, what: "독일이 베르사유 조약에 서명하다", pal: 'dark' },
  { key: 'dandi', name: "단디", y: D(1930, 4, 6), lon: 72.8, lat: 20.9, what: "간디의 소금 행진이 바다에 닿다" },
];
export const PEACE_EVENTS = [
  { t: D(1918, 1, 8), text: "윌슨의 14개조: 공개 외교, 민족 자결, 국제 연맹" },
  { t: D(1918, 11, 11), text: "휴전; 무너진 제국에서 신생 국가들이 일어나다" },
  ...PROTESTS.map(p => ({ t: p.y, text: p.what })),
  { t: D(1920, 1, 10), text: "국제 연맹이 출범하다" },
  { t: D(1920, 4, 25), text: "산레모: 오스만의 아랍 영토가 영국과 프랑스의 위임 통치령이 되다" },
  { t: D(1922, 2, 4), text: "일본이 산둥을 중국에 반환하기로 합의하다" },
  { t: D(1922, 10, 30), text: "로마 진군 뒤 무솔리니가 이탈리아 총리가 되다" },
  { t: D(1923, 7, 24), text: "로잔 조약: 튀르키예의 국경이 인정되다" },
  { t: D(1931, 9, 18), text: "펑톈 사건: 일본이 만주를 점령하다" },
  { t: D(1932, 10, 3), text: "최초로 독립한 위임 통치령 이라크가 국제 연맹에 가입하다" },
].sort((a, b) => a.t - b.t);
export const peaceEvent = t => last(PEACE_EVENTS, t);
// the Treaty of Versailles, 28 June 1919 (Britannica): land and people lost, the army capped, reparations set in 1921
export const VERSAILLES = { signed: D(1919, 6, 28), landLost: 13, popLost: 10, army: 100000, reparations: 132, article: 231 };   // %, %, men, billion gold marks (London Schedule, May 1921)

// ---------- 7.6, 7.7 the Axis rise and fall, 1931–1945 (the Afro-Eurasian map, east to Japan) ----------
// a page picks its window of the clock by look: 7.6 to the outbreak, 7.7 the war, the cover the whole
export const AXIS = { a0: D(1931, 9, 1), a1: D(1939, 10, 1), b0: D(1939, 8, 25), b1: D(1945, 9, 2) };
export const axisWindow = look => look.pre > 0.5 ? [AXIS.a0, AXIS.a1] : look.war > 0.5 ? [AXIS.b0, AXIS.b1] : [AXIS.a0, AXIS.b1];
// the date the map last drew (set by world.js each frame), for the plates, which see only the clock
export const NOW = { axis: AXIS.a0 };
export const axisDate = (c, look = {}) => { const [a, b] = axisWindow(look); return a + (b - a) * arc(frac(c / RUN), 0.03, 0.82, 0.9); };
const USSR = ['Russia', 'Ukraine', 'Belarus', "카자흐스탄", "조지아", "아르메니아", "아제르바이잔", "우즈베키스탄", "투르크메니스탄", "키르기스스탄", "타지키스탄"];
const YUGO = ["슬로베니아", "크로아티아", "보스니아 헤르체고비나", 'Serbia', 'Montenegro', 'Kosovo', 'Macedonia'];
const BALTIC = ["에스토니아", "라트비아", "리투아니아"];
// unoccupied (Vichy) France, July 1940 to November 1942 (approximate demarcation line)
const VICHY = [[0.2, 47.1], [2.5, 46.9], [6.1, 46.4], [7.7, 43.8], [3.2, 42.4], [-0.2, 42.7], [-0.4, 44.6], [0.1, 46.4]];
// what the Axis held by December 1941 in the Soviet Union, and the 1942 drive to Stalingrad and the Caucasus
const EAST41 = [[20, 60], [30.6, 60.2], [33, 58], [35, 56.6], [36.4, 55.6], [36, 54], [36.2, 52.5], [37.6, 50.6], [39, 48.5], [39.8, 47.1], [38, 45], [33, 44], [28, 45], [20, 45]];
const EAST42 = [[37.6, 50.6], [39.3, 51.8], [41.5, 50], [44.6, 48.8], [46.5, 46], [46.6, 43.3], [44.5, 43], [40, 43.3], [37.5, 44.6], [38, 45], [39.8, 47.1], [39, 48.5]];
// Japan's China: the northeast and the coast and rivers, taken 1937–1938; Canton (October 1938)
const CHINA38 = [[110, 42.5], [118, 42.5], [119.5, 41], [125, 39], [123, 36], [122.5, 30], [121.5, 28.8], [118, 29], [116, 29.2], [114, 29.6], [113, 30.8], [112.6, 32], [113.6, 34.6], [111.8, 35.2], [110.8, 37.2], [110.2, 39.5]];
const CANTON = [[112.3, 21.5], [115.5, 21.5], [115, 23.8], [112.8, 24], [112.3, 23]];
// the Allied and neutral ground (blue the Allies and their Asian empires, dark the Soviet Union while it was Germany's
// partner and Vichy France): a status from each date, first match wins
export const AXIS_BASE = [
  { name: "영국", where: isIn('United Kingdom'), steps: [[1931, 'blue']] },
  { name: "영국의 아시아 제국과 이집트", where: isIn("인도", "파키스탄", "방글라데시", "미얀마", "스리랑카", "말레이시아", 'Egypt'), steps: [[1931, 'blue']] },
  { name: "비점령 지역(비시) 프랑스", where: t => t.country === 'France' && inPoly(VICHY, t.lon, t.lat), steps: [[1931, 'blue'], [D(1940, 6, 22), 'dark'], [D(1944, 8, 20), 'blue']] },
  { name: 'France', where: isIn('France'), steps: [[1931, 'blue']] },
  { name: "프랑스령 북아프리카", where: isIn("알제리", 'Morocco', "튀니지"), steps: [[1931, 'blue'], [D(1940, 6, 22), 'dark'], [D(1942, 11, 8), 'blue']] },
  { name: "프랑스령 인도차이나", where: isIn("베트남", "라오스", "캄보디아"), steps: [[1931, 'blue'], [D(1940, 6, 22), 'dark']] },
  { name: "소련", where: t => USSR.includes(t.country), steps: [[1931, 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "몽골", where: isIn("몽골"), steps: [[1931, 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "소련에 병합된 발트 3국", where: t => BALTIC.includes(t.country), steps: [[D(1940, 6, 15), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "소련에 병합된 베사라비아", where: isIn("몰도바"), steps: [[D(1940, 6, 28), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: 'China', where: isIn('China', "타이완"), steps: [[1931, 'blue']] },
  { name: 'Poland', where: isIn('Poland'), steps: [[D(1939, 9, 1), 'blue']] },
  { name: "노르웨이와 덴마크", where: isIn("노르웨이", 'Denmark'), steps: [[D(1940, 4, 9), 'blue']] },
  { name: "저지대 국가들", where: isIn("네덜란드", "벨기에", "룩셈부르크"), steps: [[D(1940, 5, 10), 'blue']] },
  { name: 'Greece', where: isIn('Greece'), steps: [[D(1940, 10, 28), 'blue']] },
  { name: "유고슬라비아", where: t => YUGO.includes(t.country), steps: [[D(1941, 4, 6), 'blue']] },
  { name: "에티오피아", where: isIn("에티오피아"), steps: [[D(1935, 10, 3), 'blue']] },
  { name: "체코슬로바키아", where: isIn('Czechia', "슬로바키아"), steps: [[1931, null], [D(1945, 5, 8), 'blue']] },
  { name: "네덜란드령 동인도", where: isIn("인도네시아", 'Timor-Leste'), steps: [[D(1941, 12, 8), 'blue']] },
  { name: "필리핀", where: isIn("필리핀"), steps: [[D(1941, 12, 8), 'blue']] },
  { name: "파푸아와 뉴기니", where: isIn('Papua New Guinea'), steps: [[D(1941, 12, 8), 'blue']] },
  { name: "독일, 점령됨", where: isIn('Germany', "오스트리아"), steps: [[D(1945, 5, 8), 'blue']] },
  { name: "일본, 점령됨", where: isIn("일본"), steps: [[D(1945, 8, 28), 'blue']] },
];
// Axis rule (red): each region taken from `seed` over [on0, on1] and lost over [off0, off1] (from `back`, or toward
// `seed` when `inward`). The aggressors' homelands are red from the start. Dates: Britannica, by campaign.
export const AXIS_RULE = [
  { key: 'germany', name: 'Germany', where: isIn('Germany'), on: [1931, 1931], off: [D(1945, 1, 12), D(1945, 5, 8)], seed: [13.4, 52.5], inward: true },
  { key: 'italy-s', name: "이탈리아 남부", where: t => t.country === 'Italy' && t.lat < 41.5, on: [1931, 1931], off: [D(1943, 7, 10), D(1943, 10, 1)], back: [14.5, 37.3] },
  { key: 'italy-c', name: "이탈리아 중부", where: t => t.country === 'Italy' && t.lat < 44, on: [1931, 1931], off: [D(1944, 6, 4), D(1944, 9, 1)], back: [12.5, 41.9] },
  { key: 'italy-n', name: "이탈리아 북부", where: isIn('Italy'), on: [1931, 1931], off: [D(1945, 4, 9), D(1945, 5, 2)], back: [11, 44] },
  { key: 'libya', name: "이탈리아령 리비아", where: isIn("리비아"), on: [1931, 1931], off: [D(1942, 11, 4), D(1943, 1, 23)], back: [25, 31.5] },
  { key: 'ieast', name: "이탈리아령 동아프리카", where: isIn("에리트레아", "소말리아"), on: [1931, 1931], off: [D(1941, 1, 19), D(1941, 5, 19)], back: [38, 16] },
  { key: 'japan', name: "일본", where: isIn("일본"), on: [1931, 1931], off: [D(1945, 8, 15), D(1945, 8, 28)], seed: [139.7, 35.7] },
  { key: 'korea', name: "한국과 타이완", where: isIn('North Korea', 'South Korea', "타이완"), on: [1931, 1931], off: [D(1945, 8, 9), D(1945, 9, 2)], back: [129, 42.5] },
  { key: 'manchuria', name: "만주(만주국)", where: t => t.country === 'China' && t.lon >= 119.5 && t.lat >= 41, on: [D(1931, 9, 18), D(1932, 2, 18)], seed: [123.4, 41.8], off: [D(1945, 8, 9), D(1945, 8, 20)], back: [131, 46] },
  { key: 'jehol', name: "러허", where: t => t.country === 'China' && t.lon >= 116.5 && t.lat >= 40.4 && !inPoly(CHINA38, t.lon, t.lat), on: [D(1933, 2, 23), D(1933, 3, 10)], seed: [119.5, 41.5], off: [D(1945, 8, 9), D(1945, 8, 20)], back: [131, 46] },
  { key: 'ethiopia', name: "에티오피아", where: isIn("에티오피아"), on: [D(1935, 10, 3), D(1936, 5, 5)], seed: [39.5, 14.4], off: [D(1941, 1, 19), D(1941, 5, 5)], back: [36, 13] },
  { key: 'china', name: "점령된 중국", where: t => t.country === 'China' && (inPoly(CHINA38, t.lon, t.lat) || inPoly(CANTON, t.lon, t.lat)), on: [D(1937, 7, 7), D(1938, 10, 27)], seed: [116.2, 39.85], off: [D(1945, 8, 15), D(1945, 9, 2)], back: [106.5, 29.6] },
  { key: 'austria', name: "오스트리아", where: isIn("오스트리아"), on: [D(1938, 3, 12), D(1938, 3, 13)], seed: [13, 48], off: [D(1945, 3, 29), D(1945, 5, 8)], back: [17, 48] },
  { key: 'sudeten', name: "주데텐란트", where: t => t.country === 'Czechia' && (t.lat > 50.3 || t.lon < 13.7 || (t.lat < 49 && t.lon < 15)), on: [D(1938, 10, 1), D(1938, 10, 10)], seed: [14, 50.6], off: [D(1945, 4, 15), D(1945, 5, 9)], back: [17, 49.5] },
  { key: 'czech', name: "보헤미아, 모라비아, 슬로바키아", where: isIn('Czechia', "슬로바키아"), on: [D(1939, 3, 15), D(1939, 3, 16)], seed: [14.4, 50.1], off: [D(1944, 12, 1), D(1945, 5, 9)], back: [21, 48.7] },
  { key: 'albania', name: "알바니아", where: isIn("알바니아"), on: [D(1939, 4, 7), D(1939, 4, 12)], seed: [19.4, 41.3], off: [D(1944, 10, 1), D(1944, 11, 29)], back: [20, 40] },
  { key: 'poland', name: 'Poland', where: isIn('Poland'), on: [D(1939, 9, 1), D(1939, 10, 6)], seed: [15.5, 52.5], off: [D(1944, 7, 20), D(1945, 2, 1)], back: [24, 51.5] },
  { key: 'kresy', name: "폴란드 동부(1939년 9월부터 소련령)", where: t => (t.country === 'Belarus' && t.lon < 27.6) || (t.country === 'Ukraine' && t.lon < 26.4 && t.lat > 48.3), on: [D(1941, 6, 22), D(1941, 7, 10)], seed: [23.5, 52], off: [D(1944, 3, 20), D(1944, 7, 28)], back: [28, 50] },
  { key: 'denmark', name: 'Denmark', where: isIn('Denmark'), on: [D(1940, 4, 9), D(1940, 4, 10)], seed: [9.5, 55], off: [D(1945, 5, 4), D(1945, 5, 6)], back: [12, 56] },
  { key: 'norway', name: "노르웨이", where: isIn("노르웨이"), on: [D(1940, 4, 9), D(1940, 6, 10)], seed: [10.7, 59.9], off: [D(1945, 5, 7), D(1945, 5, 9)], back: [10.7, 59.9] },
  { key: 'lowc', name: "네덜란드, 벨기에, 룩셈부르크", where: isIn("네덜란드", "벨기에", "룩셈부르크"), on: [D(1940, 5, 10), D(1940, 5, 28)], seed: [6.2, 50.8], off: [D(1944, 9, 3), D(1945, 5, 5)], back: [3.2, 50.6] },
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
  { key: 'egypt', name: "이집트 서부", where: t => t.country === 'Egypt' && t.lon < 29.2, on: [D(1942, 6, 21), D(1942, 7, 1)], seed: [25, 31.5], off: [D(1942, 10, 23), D(1942, 11, 11)], back: [29, 30.8] },
  { key: 'indochina-n', name: "인도차이나 북부", where: t => ["베트남", "라오스"].includes(t.country) && t.lat > 19, on: [D(1940, 9, 22), D(1940, 9, 26)], seed: [106, 22], off: [D(1945, 8, 15), D(1945, 9, 2)], back: [106, 21] },
  { key: 'indochina', name: "인도차이나 남부", where: isIn("베트남", "라오스", "캄보디아"), on: [D(1941, 7, 28), D(1941, 7, 31)], seed: [106.7, 10.8], off: [D(1945, 8, 15), D(1945, 9, 2)], back: [106.7, 10.8] },
  { key: 'thailand', name: "타이(일본의 동맹국)", where: isIn("태국"), on: [D(1941, 12, 8), D(1941, 12, 21)], seed: [100.5, 13.75], off: [D(1945, 8, 15), D(1945, 8, 20)], back: [100.5, 13.75] },
  { key: 'malaya', name: "말라야와 싱가포르", where: isIn("말레이시아"), on: [D(1941, 12, 8), D(1942, 2, 15)], seed: [102.2, 6.1], off: [D(1945, 8, 15), D(1945, 9, 12)], back: [103.8, 1.35] },
  { key: 'philippines', name: "필리핀", where: isIn("필리핀"), on: [D(1941, 12, 8), D(1942, 5, 6)], seed: [120.6, 16.4], off: [D(1944, 10, 20), D(1945, 7, 5)], back: [125, 11] },
  { key: 'indies', name: "네덜란드령 동인도", where: isIn("인도네시아", 'Timor-Leste'), on: [D(1942, 1, 11), D(1942, 3, 9)], seed: [117.6, 3.3], off: [D(1945, 8, 15), D(1945, 9, 2)], back: [106.8, -6.2] },
  { key: 'burma', name: "버마", where: isIn("미얀마"), on: [D(1942, 1, 15), D(1942, 5, 20)], seed: [98.6, 12.5], off: [D(1944, 12, 1), D(1945, 5, 3)], back: [96, 25] },
  { key: 'guinea', name: "뉴기니 북부", where: t => t.country === 'Papua New Guinea' && t.lat > -7, on: [D(1942, 1, 23), D(1942, 7, 21)], seed: [152, -4.2], off: [D(1943, 1, 22), D(1944, 9, 1)], back: [147.2, -9.4] },
];
// the turning points the map pins, each rising at its date. pal: red Axis, blue Allied, ink the rest
export const AXIS_PINS = [
  { key: 'mukden', name: "펑톈", t: D(1931, 9, 18), lon: 123.4, lat: 41.8, pal: 'red', what: "일본이 만주를 점령하다" },
  { key: 'addis', name: "아디스아바바", t: D(1936, 5, 5), lon: 38.7, lat: 9.0, pal: 'red', what: "이탈리아가 에티오피아의 수도를 점령하다" },
  { key: 'rhine', name: "라인란트", t: D(1936, 3, 7), lon: 7.0, lat: 50.6, pal: 'red', what: "히틀러가 라인란트를 재무장하다" },
  { key: 'madrid', name: "스페인", t: D(1936, 7, 17), lon: -3.7, lat: 40.4, pal: 'ink', what: "에스파냐 내전; 독일과 이탈리아가 프랑코를 지원하다(1936–1939)" },
  { key: 'nanjing', name: "난징", t: D(1937, 12, 13), lon: 118.8, lat: 32.06, pal: 'red', what: "일본이 난징을 점령하다; 이어진 학살" },
  { key: 'munich', name: "뮌헨", t: D(1938, 9, 30), lon: 11.6, lat: 48.1, pal: 'ink', what: "뮌헨 협정: 영국과 프랑스가 주데텐란트를 양보하다" },
  { key: 'pact', name: "모스크바(조약)", t: D(1939, 8, 23), lon: 37.6, lat: 55.75, pal: 'dark', what: "독소 불가침 조약" },
  { key: 'alamein', name: "엘알라메인", t: D(1942, 11, 4), lon: 28.95, lat: 30.83, pal: 'blue', what: "영국이 이집트에서 추축국을 몰아내다" },
  { key: 'stalingrad', name: "스탈린그라드", t: D(1943, 2, 2), lon: 44.5, lat: 48.7, pal: 'blue', what: "독일 제6군이 항복하다" },
  { key: 'normandy', name: "노르망디", t: D(1944, 6, 6), lon: -0.6, lat: 49.3, pal: 'blue', what: "D-데이: 연합군이 프랑스에 상륙하다" },
  { key: 'hiroshima', name: "히로시마", t: D(1945, 8, 6), lon: 132.45, lat: 34.39, pal: 'ink', what: "미국이 히로시마(8월 6일)와 나가사키(8월 9일)에 원자 폭탄을 투하하다" },
];
export const AXIS_EVENTS = [
  ...AXIS_PINS.map(p => ({ t: p.t, text: p.what })),
  { t: D(1933, 1, 30), text: "히틀러가 독일 총리가 되다" },
  { t: D(1933, 3, 27), text: "일본이 국제 연맹을 탈퇴하다" },
  { t: D(1935, 10, 3), text: "이탈리아가 에티오피아를 침공하다; 국제 연맹의 제재가 실패하다" },
  { t: D(1937, 7, 7), text: "루거우차오(마르코 폴로 다리): 일본과 중국의 전면전" },
  { t: D(1938, 3, 12), text: "독일이 오스트리아를 병합하다(안슐루스)" },
  { t: D(1939, 3, 15), text: "독일이 체코슬로바키아의 나머지를 점령하다" },
  { t: D(1939, 9, 1), text: "독일이 폴란드를 침공하다; 영국과 프랑스가 선전 포고하다(9월 3일)" },
  { t: D(1939, 9, 17), text: "소련이 폴란드 동부를 침공하다" },
  { t: D(1940, 4, 9), text: "독일이 덴마크와 노르웨이를 침공하다" },
  { t: D(1940, 5, 10), text: "독일이 저지대 국가들과 프랑스를 침공하다" },
  { t: D(1940, 6, 22), text: "프랑스가 휴전 협정에 서명하다; 비시 정부가 남부를 통치하다" },
  { t: D(1940, 9, 27), text: "3국 동맹 조약: 독일, 이탈리아, 일본" },
  { t: D(1941, 4, 6), text: "독일이 유고슬라비아와 그리스를 침공하다" },
  { t: D(1941, 6, 22), text: "바르바로사 작전: 독일이 소련을 침공하다" },
  { t: D(1941, 12, 7), text: "일본이 진주만, 말라야, 필리핀을 공격하다" },
  { t: D(1942, 2, 15), text: "싱가포르가 일본에 항복하다" },
  { t: D(1942, 6, 4), text: "미드웨이: 미국 해군이 일본 항공 모함 4척을 침몰시키다" },
  { t: D(1943, 7, 10), text: "연합군이 시칠리아에 상륙하다; 쿠르스크, 독일의 동부 마지막 공세" },
  { t: D(1944, 6, 22), text: "바그라티온 작전이 독일 중앙 집단군을 괴멸시키다" },
  { t: D(1945, 5, 8), text: "독일이 항복하다" },
  { t: D(1945, 9, 2), text: "일본이 항복문서에 서명" },
].sort((a, b) => a.t - b.t);
export const axisEvent = t => last(AXIS_EVENTS, t);
// the war's toll, rounded; every figure is an estimate and the ranges are wide (Britannica; USHMM; Our World in Data)
export const WW2 = { dead: [70, 85], ussr: [24, 27], china: [15, 20], germany: [6.6, 8.8], japan: [2.5, 3.1], poland: [5.6, 5.8], indiaVolunteers: 2.5, hiroshima: [70, 140], nagasaki: [40, 74], tokyoRaid: 100 };   // millions, except the cities: thousands

// ---------- 7.8 mass atrocities: estimates of the dead, millions, with the range historians give ----------
// Armenian genocide: 600,000 to 1.5 million (Britannica; Armenian sources the higher); Holodomor: most estimates 3.5–5
// million, a 2015 demographic study 3.9 million; the Holocaust: about 6 million Jews (USHMM; Hilberg 5.1 million);
// Cambodia: 1.5–2 million (Yale Cambodian Genocide Program, about 1.7 million); Rwanda: 500,000–1,000,000 (UN about
// 800,000) in about 100 days.
export const ATROCITIES = [
  { key: 'armenian', name: "아르메니아 집단 학살", short: "아르메니아 집단 학살", who: "오스만의 아르메니아인", by: "오스만(청년 튀르크당) 정부", a: 1915.3, b: 1916.95, mid: 1.0, lo: 0.6, hi: 1.5 },
  { key: 'holodomor', name: "홀로도모르", short: "홀로도모르", who: "우크라이나인", by: "스탈린의 소련 정부", a: 1932.4, b: 1933.95, mid: 3.9, lo: 3.5, hi: 5.0 },
  { key: 'holocaust', name: "홀로코스트", short: "홀로코스트", who: "유럽의 유대인", by: "나치 독일과 그 협력자들", a: 1941.5, b: 1945.35, mid: 6.0, lo: 5.1, hi: 6.0 },
  { key: 'cambodia', name: "캄보디아 집단 학살", short: "캄보디아", who: "캄보디아인", by: "크메르 루주", a: 1975.3, b: 1979.02, mid: 1.7, lo: 1.5, hi: 2.0 },
  { key: 'rwanda', name: "르완다 집단 학살", short: "르완다", who: "투치족, 그리고 학살에 반대한 후투족", by: "르완다 정부와 민병대의 후투족 극단주의자들", a: 1994.26, b: 1994.54, mid: 0.8, lo: 0.5, hi: 1.0 },
];
export const yearsOf = a => Math.floor(a.b) > Math.floor(a.a) ? `${Math.floor(a.a)}–${Math.floor(a.b)}` : `${Math.floor(a.a)}`;
export const ATRO = { y0: 1900, y1: 2000 };
export const atroYear = c => ATRO.y0 + (ATRO.y1 - ATRO.y0) * arc(frac(c / RUN), 0.04, 0.8, 0.9);
export const atroNow = y => { let a = null; for (const x of ATROCITIES) if (x.a <= y + 1e-6) a = x; return a; };
// the Holocaust's other victims, and shares (USHMM): two of every three of Europe's Jews
export const HOLOCAUST = { jewsShare: 2 / 3, roma: [0.25, 0.5], disabled: 0.25, sovietPOW: 3, polish: 1.8, wannsee: D(1942, 1, 20), kristallnacht: D(1938, 11, 9), nuremberg: 1935 };
export const RWANDA = { start: D(1994, 4, 7), days: 100 };
export const CAMBODIA = { from: D(1975, 4, 17), to: D(1979, 1, 7), share: [0.2, 0.25] };

// ---------- 7.9 causation: the chain of causes, built a link at a time ----------
// col: column left to right; kind: war (red), economic (blue), political (dark), result (paper)
export const CHAIN = [
  { key: 'imperial', name: "제국 간 경쟁", col: 0, row: 0, kind: 'political' },
  { key: 'alliances', name: "동맹 체제", col: 0, row: 1, kind: 'political' },
  { key: 'militarism', name: 'militarism', col: 0, row: 2, kind: 'political' },
  { key: 'nationalism', name: 'nationalism', col: 0, row: 3, kind: 'political' },
  { key: 'ww1', name: "제1차 세계 대전", col: 1, row: 1.5, kind: 'war' },
  { key: 'collapse', name: "제국의 붕괴", col: 2, row: 0, kind: 'result' },
  { key: 'versailles', name: "베르사유와 위임 통치령", col: 2, row: 1.5, kind: 'political' },
  { key: 'depression', name: "대공황", col: 2, row: 3, kind: 'economic' },
  { key: 'fascism', name: "파시즘과 군국주의", col: 3, row: 1.5, kind: 'political' },
  { key: 'ww2', name: "제2차 세계 대전", col: 4, row: 1.5, kind: 'war' },
  { key: 'coldwar', name: "냉전", col: 5, row: 0.75, kind: 'result' },
  { key: 'decol', name: "탈식민화", col: 5, row: 2.25, kind: 'result' },
];
export const LINKS = [
  ['imperial', 'ww1'], ['alliances', 'ww1'], ['militarism', 'ww1'], ['nationalism', 'ww1'],
  ['ww1', 'collapse'], ['ww1', 'versailles'], ['ww1', 'depression'],
  ['versailles', 'fascism'], ['depression', 'fascism'], ['collapse', 'fascism'],
  ['fascism', 'ww2'], ['depression', 'ww2'], ['ww2', 'coldwar'], ['ww2', 'decol'],
];
// each link grows in its own slot; the chain stands by 0.8, then sinks away (0.9–0.98)
export const linkU = (c, i) => { const u = frac(c / RUN), s = 0.04 + 0.052 * i; return smooth(s, s + 0.06, u) * (1 - smooth(0.9, 0.98, u)); };
// a box stands from the start (a first cause) or rises as the first arrow into it arrives
export const nodeU = (c, key) => { const i = LINKS.findIndex(l => l[1] === key), u = frac(c / RUN), s = i < 0 ? 0.01 : 0.04 + 0.052 * i + 0.05; return smooth(s, s + 0.03, u) * (1 - smooth(0.9, 0.98, u)); };
export const linkNow = c => { const u = frac(c / RUN); let k = -1; LINKS.forEach((_, i) => { if (u >= 0.04 + 0.052 * i) k = i; }); return k; };
export const nodeOf = key => CHAIN.find(n => n.key === key);
