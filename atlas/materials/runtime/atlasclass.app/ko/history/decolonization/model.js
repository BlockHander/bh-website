// Cold War and decolonization, c. 1900–present: every date, number and name the pages, plates, readouts and questions
// use, and the clock of each scene. Pure functions; every loop closes on its scene's run (30 s each). Dates are from
// Britannica and the UN unless noted; where historians disagree (death tolls, refugees, famine) the range is kept and
// the pages say "estimates vary". Countries are Natural Earth's names, as world/geo.js tags its tiles.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
// a date as a fractional year: ymd(1947, 8, 15) → 1947.62; dateOf turns one back into a date for the readouts
const DAY = 864e5;
export const ymd = (y, m = 1, d = 1) => y + (Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 1)) / DAY / 365.25;
const MON = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];
const asDate = y => new Date(Date.UTC(Math.floor(y), 0, 1) + frac(y) * 365.25 * DAY);
export const monthOf = y => `${MON[asDate(y).getUTCMonth()]} ${Math.floor(y)}`;
export const dateOf = y => { const d = asDate(y); return `${d.getUTCDate()} ${MON[d.getUTCMonth()]} ${Math.floor(y)}`; };
export const RUN = 30;
const yearClock = (y0, y1, a, b, d) => c => y0 + (y1 - y0) * arc(frac(c / RUN), a, b, d);
// the latest of [[year, text], …] by y (or `none`)
export const latest = (list, y, none = '') => { let t = none; for (const [a, s] of list) if (a <= y + 1e-6) t = s; return t; };

export const UNIT = { from: 1900, share: '8–10%' };

// ---------- the cover and 8.5: independence, state by state ----------
// from: who ruled it in 1945; how: 'neg' won by negotiation (often after mass protest), 'arm' by armed struggle.
// state: the state it became (Sudan and South Sudan are one state until 2011; Somaliland joined Somalia five days
// after its own independence; East Pakistan became Bangladesh in 1971). part: a test on [lon, lat] where a country's
// tiles split (Malaya 1957, Sabah and Sarawak 1963; Aden and the south of Yemen 1967).
export const RULER = { uk: "영국", fr: "프랑스", nl: "네덜란드", pt: "포르투갈", be: "벨기에", it: "이탈리아(옛 식민지)", es: "스페인", us: "미국", jp: "일본(1945년까지)", au: "오스트레일리아", za: "남아프리카 공화국" };
const I = (c, y, from, how = 'neg', o = {}) => ({ c, y, from, how, state: o.state || c, ...o });
export const INDEP = [
  I("필리핀", 1946, 'us'), I("요르단", 1946, 'uk'), I("시리아", 1946, 'fr'), I("레바논", 1943, 'fr'),
  I('India', 1947, 'uk'), I('Pakistan', 1947, 'uk'), I('Bangladesh', 1947, 'uk', 'neg', { state: 'Pakistan', note: "동파키스탄이었다가 1971년부터 방글라데시" }),
  I('Myanmar', 1948, 'uk'), I('Sri Lanka', 1948, 'uk'), I("이스라엘", 1948, 'uk'), I('North Korea', 1948, 'jp'), I('South Korea', 1948, 'jp'),
  I("인도네시아", 1949, 'nl', 'arm'), I("리비아", 1951, 'it'), I('Cambodia', 1953, 'fr'), I('Laos', 1953, 'fr'), I('Vietnam', 1954, 'fr', 'arm'),
  I("수단", 1956, 'uk'), I("남수단", 1956, 'uk', 'neg', { state: "수단", note: "수단의 일부였다가 2011년부터 남수단" }), I("모로코", 1956, 'fr'), I("튀니지", 1956, 'fr'),
  I('Ghana', 1957, 'uk'), I("말레이시아", 1957, 'uk', 'neg', { label: "말라야", part: ([lo]) => lo < 106 }), I("말레이시아", 1963, 'uk', 'neg', { label: "사바와 사라왁", part: ([lo]) => lo >= 106 }),
  I("기니", 1958, 'fr'),
  ...["카메룬", "토고", "마다가스카르", "베냉", "니제르", "부르키나파소", "코트디부아르", "차드", "중앙아프리카 공화국", "콩고", "가봉", "세네갈", "말리", "모리타니"].map(c => I(c, 1960, 'fr')),
  I("콩고민주공화국", 1960, 'be'), I("소말리아", 1960, 'it'), I("소말릴란드", 1960, 'uk', 'neg', { state: "소말리아", note: "1960년 7월 1일 소말리아와 합병" }), I('Nigeria', 1960, 'uk'), I("키프로스", 1960, 'uk'),
  I("시에라리온", 1961, 'uk'), I("탄자니아", 1961, 'uk', 'neg', { note: "탕가니카였다가 1964년 잔지바르와 합병" }), I("쿠웨이트", 1961, 'uk'),
  I("알제리", 1962, 'fr', 'arm'), I("우간다", 1962, 'uk'), I("르완다", 1962, 'be'), I("부룬디", 1962, 'be'),
  I("케냐", 1963, 'uk'), I("말라위", 1964, 'uk'), I("잠비아", 1964, 'uk'), I("감비아", 1965, 'uk'),
  I("보츠와나", 1966, 'uk'), I("레소토", 1966, 'uk'), I("가이아나", 1966, 'uk'),
  I("예멘", 1967, 'uk', 'arm', { label: "남예멘(아덴)", part: ([lo]) => lo >= 45.5 }),
  I("적도 기니", 1968, 'es'), I('eSwatini', 1968, 'uk'), I("카타르", 1971, 'uk'), I("아랍에미리트", 1971, 'uk'),
  I('Guinea-Bissau', 1974, 'pt', 'arm'), I("앙골라", 1975, 'pt', 'arm'), I("모잠비크", 1975, 'pt', 'arm'), I("상투메 프린시페", 1975, 'pt'),
  I("파푸아뉴기니", 1975, 'au'), I("수리남", 1975, 'nl'), I("지부티", 1977, 'fr'), I("솔로몬 제도", 1978, 'uk'),
  I("짐바브웨", 1980, 'uk', 'arm', { note: "백인 소수 정권의 로디지아가 1965년 독립을 선언했다" }), I("나미비아", 1990, 'za', 'arm'),
].filter(e => e.y >= 1945);
// still ruled from outside at the end of the run: Western Sahara (Spain left in 1976; Morocco holds most of it, its
// status disputed) and New Caledonia (France)
export const UNFREE = [{ c: 'W. Sahara', from: 'es', left: 1976 }, { c: "누벨칼레도니", from: 'fr', left: Infinity }];
export const indepOf = (c, ll) => INDEP.find(e => e.c === c && (!e.part || e.part(ll)));
// states (not tiles) independent since 1945 by year y, among those in `list` (the world map leaves out the smallest)
export const newStates = (y, list = INDEP) => new Set(list.filter(e => e.y <= y + 1e-6).map(e => e.state)).size;
export const COVER = { y0: 1945, y1: 1990 };
export const coverYear = yearClock(COVER.y0, COVER.y1, 0.04, 0.82, 0.9);
// the cover readout's notes, by year
export const MILESTONES = [
  [1945, "51개 회원국으로 유엔 창설"], [1947, "인도와 파키스탄 독립"], [1949, "인도네시아가 네덜란드로부터 독립을 쟁취하다"],
  [1954, "프랑스가 디엔비엔푸에서 패배하다"], [1957, "가나, 사하라 이남 아프리카 최초의 독립국"], [1960, "'아프리카의 해': 아프리카 17개국 독립"],
  [1962, "알제리가 프랑스와의 전쟁에서 승리하다"], [1964, "말라위와 잠비아"], [1966, "보츠와나와 레소토"], [1968, "에스와티니, 적도 기니"],
  [1971, "영국이 걸프 지역에서 철수하다"], [1975, "포르투갈 제국의 종말: 앙골라, 모잠비크"], [1980, "짐바브웨"], [1990, "나미비아, 아프리카의 마지막 식민지"],
];

// ---------- 8.1 the empires in 1945, and their sea lanes ----------
export const EMPIRE = { run: RUN, laps: 2 };   // each ship sails its lane twice a run
// the lanes, [lon, lat] through the sea (London–Suez–Bombay–Singapore; Marseille–Algiers; Marseille–Dakar)
export const LANES = [
  { key: 'india', pal: 'red', name: "수에즈를 거쳐 런던에서 봄베이와 싱가포르로", pts: [[-1, 50.6], [-6, 48.5], [-10.5, 43.5], [-10, 38], [-6.5, 35.9], [0, 37], [8, 37.6], [14.5, 35.6], [24, 33.6], [32.3, 31.6], [33.2, 28], [36.5, 23], [40.5, 16.5], [43.5, 12.4], [48, 12.2], [56, 14], [65, 17], [72.6, 18.8], [74, 11], [77.5, 6.5], [81, 5.5], [92, 6], [97.5, 6.5], [100.5, 3.4], [103.8, 1.2]] },
  { key: 'algiers', pal: 'blue', name: "마르세유에서 알제로", pts: [[5.4, 43.1], [5, 41], [4, 38.6], [3.1, 37]] },
  { key: 'dakar', pal: 'blue', name: "마르세유에서 다카르로", pts: [[5.4, 43.1], [3, 40.5], [-1, 37.4], [-5.8, 35.9], [-10, 34.5], [-13.5, 28.8], [-17.5, 21.5], [-17.8, 14.7]] },
];
export const WW2 = { indianArmy: 2.5, ukLoan: 3.75, unFounding: 51, charter: 1945 };   // Indian Army: about 2.5 million (largest volunteer army); US loan to Britain, 1946: $3.75 billion

// ---------- 8.2 the blocs, year by year (the alliances; communist states; the Non-Aligned founders) ----------
// side: w the United States and its allies, e the Soviet Union, its allies and other communist states, n non-aligned.
// Each step applies from its year (a later step wins); part splits a country's tiles (East and West Germany, North
// and South Vietnam). The non-aligned founders are the 25 states at Belgrade, 1961 (Cuba, also a founder, is drawn
// with the communist side).
export const SOVIET = ['Russia', "우크라이나", "벨라루스", "카자흐스탄", "우즈베키스탄", "투르크메니스탄", "키르기스스탄", "타지키스탄", "조지아", "아르메니아", "아제르바이잔", "에스토니아", "라트비아", "리투아니아"];
const eastG = ([lo, la]) => lo >= 11.2 && la >= 50.3, westG = ll => !eastG(ll), northV = ([, la]) => la >= 17, southV = ll => !northV(ll);
export const BLOC = [
  { y: 1945, side: 'e', c: SOVIET, why: "소련" }, { y: 1945, side: 'e', c: ['Mongolia'], why: "1924년부터 공산 국가" },
  { y: 1946, side: 'e', c: ["알바니아", "불가리아"], why: "공산 통치" }, { y: 1947, side: 'e', c: ["폴란드", "루마니아"], why: "공산 통치" },
  { y: 1948, side: 'e', c: ["슬로바키아"], why: "체코슬로바키아: 공산당 쿠데타, 1948년 2월" }, { y: 1949, side: 'e', c: ["헝가리"], why: "공산 통치" },
  { y: 1949, side: 'e', c: ["독일"], part: eastG, why: "동독, 1949년 10월" },
  { y: 1948, side: 'e', c: ['North Korea'], why: 'North Korea' }, { y: 1949, side: 'e', c: ['China'], why: "중화 인민 공화국, 1949년 10월 1일" },
  { y: 1954, side: 'e', c: ['Vietnam'], part: northV, why: "북베트남(제네바, 1954)" }, { y: 1961, side: 'e', c: ["쿠바"], why: "카스트로가 혁명이 사회주의 혁명임을 선언하다" },
  { y: 1949, side: 'w', c: ['USA', "캐나다", 'United Kingdom', "프랑스", "벨기에", "네덜란드", "덴마크", "노르웨이", "아이슬란드", "이탈리아", "포르투갈"], why: "NATO, 1949" },
  { y: 1951, side: 'w', c: ["오스트레일리아", "뉴질랜드"], why: "ANZUS, 1951" }, { y: 1951, side: 'w', c: ["일본", "필리핀"], why: "미국과의 안전 보장 조약, 1951" },
  { y: 1952, side: 'w', c: ["그리스", "튀르키예"], why: "NATO, 1952" }, { y: 1953, side: 'w', c: ['South Korea'], why: "미국과의 방위 조약, 1953" },
  { y: 1954, side: 'w', c: ["태국", 'Pakistan', 'Bangladesh'], why: "SEATO, 1954" }, { y: 1954, side: 'w', c: ['Taiwan'], why: "미국과의 방위 조약, 1954" },
  { y: 1955, side: 'w', c: ["독일"], part: westG, why: "서독이 NATO에 가입하다, 1955" }, { y: 1955, side: 'w', c: ['Iran', "이라크"], why: "바그다드 조약(CENTO), 1955" },
  { y: 1955, side: 'w', c: ['Vietnam'], part: southV, why: "미국이 지원한 남베트남" },
  { y: 1961, side: 'n', c: ["아프가니스탄", "알제리", 'Myanmar', 'Cambodia', 'Sri Lanka', "콩고민주공화국", "에티오피아", 'Ghana', "기니", 'India', "인도네시아", "이라크", "말리", "모로코", "네팔", "사우디아라비아", "소말리아", "소말릴란드", "수단", "남수단", "튀니지", "이집트", "예멘", "세르비아", "크로아티아", "보스니아 헤르체고비나", "몬테네그로"], why: "비동맹 운동의 창립 국가, 베오그라드 1961" },
  { y: 1975, side: 'e', c: ['Vietnam', 'Laos', 'Cambodia'], why: "공산 세력의 승리, 1975" }, { y: 1975, side: 'e', c: ["앙골라", "모잠비크"], why: "마르크스주의 정부, 소련과 쿠바의 원조" },
  { y: 1977, side: 'e', c: ["에티오피아"], why: "데르그가 소련으로 기울다" }, { y: 1978, side: 'e', c: ["아프가니스탄"], why: "공산당 쿠데타, 1978; 소련의 침공, 1979" },
  { y: 1979, side: 'n', c: ['Iran', 'Pakistan', 'Bangladesh'], why: "CENTO를 탈퇴하고 비동맹에 가입하다" }, { y: 1979, side: 'e', c: ["니카라과"], why: "산디니스타가 집권하다" },
  { y: 1982, side: 'w', c: ["스페인"], why: "NATO, 1982" },
];
export const NAM = { founders: 25, today: 120, bandung: 1955, belgrade: 1961, bandungStates: 29 };
// proxy wars and crises, pinned from their start (Britannica). lon, lat: where the pin stands
export const PROXY = [
  { name: "베를린 공수", a: 1948, b: 1949, lon: 13.4, lat: 52.5 }, { name: "한국 전쟁", a: 1950, b: 1953, lon: 127.5, lat: 38.3 },
  { name: "베트남 전쟁", a: 1955, b: 1975, lon: 106.5, lat: 15.5 }, { name: "콩고 위기", a: 1960, b: 1965, lon: 24, lat: -2 },
  { name: "쿠바 미사일 위기", a: 1962, b: 1962, lon: -79.5, lat: 22 }, { name: "앙골라 내전", a: 1975, b: 2002, lon: 17.5, lat: -12.5 },
  { name: "소련의 아프가니스탄 전쟁", a: 1979, b: 1989, lon: 67, lat: 34 }, { name: "콘트라 전쟁, 니카라과", a: 1981, b: 1990, lon: -85.5, lat: 12.8 },
];
export const BLOCS = { y0: 1945, y1: 1990 };
export const blocYear = yearClock(BLOCS.y0, BLOCS.y1, 0.04, 0.82, 0.9);
export const blocNote = y => latest(BLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "전시 동맹이 깨지다");

// ---------- 8.3 the arms race: nuclear warheads, thousands (Kristensen and Norris, Bulletin of the Atomic
// Scientists, rounded; every figure is an estimate). The US stockpile peaked at about 31,000 in 1967; the Soviet one at
// about 40,000 in 1986. ----------
export const WARHEADS = {
  us: [[1945, 0.002], [1950, 0.3], [1955, 2.4], [1960, 18.6], [1965, 31.1], [1967, 31.3], [1970, 26.0], [1975, 27.5], [1980, 24.1], [1985, 23.4], [1990, 21.4]],
  su: [[1945, 0], [1949, 0.001], [1950, 0.005], [1955, 0.2], [1960, 1.6], [1965, 6.1], [1970, 11.6], [1975, 19.1], [1980, 30.1], [1985, 39.2], [1986, 40.2], [1990, 37.0]],
};
export const PEAK = { us: [1967, 31.3], su: [1986, 40.2] };
export const interp = (t, y) => { if (y <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (y <= t[i][0]) { const [a, p] = t[i - 1], [b, q] = t[i]; return p + (q - p) * (y - a) / (b - a); } return t[t.length - 1][1]; };
// the arms-control treaties, marked on the graph
export const TREATIES = [[1963, "부분적 핵실험 금지 조약", "핵실험 금지 조약"], [1968, 'Non-Proliferation', 'NPT'], [1972, "SALT I", "SALT I"], [1987, 'INF', 'INF'], [1991, "START I", "START I"]];   // [year, name, short label]
export const FIRSTS = [[1945, "미국의 원자 폭탄(히로시마, 나가사키)"], [1949, "소련 최초의 원자 폭탄"], [1952, "미국 최초의 수소 폭탄"], [1957, "스푸트니크"], [1962, "쿠바 미사일 위기"], [1969, "달 착륙"], [1983, "전략 방위 구상"]];
export const ARMS = { y0: 1945, y1: 1990, per: 2 };   // the stacks: one missile per 2,000 warheads
export const armsYear = yearClock(ARMS.y0, ARMS.y1, 0.04, 0.84, 0.92);

// ---------- 8.4 communism in Asia, 1934–1976: the Long March, the civil war, then Korea and Indochina ----------
// The regions and their dates are approximate: a schematic of control, not a survey. side r communist, b their
// opponents (the Nationalists; South Korea; South Vietnam), d Japan's empire. Each region's tiles change from its seed
// outward between d0 and d1.
export const CHINA = { y0: 1934, y1: 1976 };
export const chinaYear = yearClock(CHINA.y0, CHINA.y1, 0.03, 0.84, 0.92);
const inChina = t => t.country === 'China';
export const CIVIL = [   // the communist advance (first match wins)
  { name: "티베트", d0: ymd(1950, 10), d1: ymd(1951, 10), seed: [97.2, 31.1], where: t => inChina(t) && t.lon < 98.6 && t.lat < 36 && t.lat > 27.5 },
  { name: "산시 근거지(옌안)", d0: ymd(1935, 10), d1: ymd(1937, 1), seed: [108.6, 36.8], where: t => inChina(t) && Math.hypot(t.lon - 108.6, t.lat - 36.8) < 2.6 },
  { name: "만주", d0: ymd(1946, 3), d1: ymd(1948, 11), seed: [126.6, 45.8], where: t => inChina(t) && t.lat >= 40.8 && t.lon >= 118 },
  { name: "화북", d0: ymd(1945, 9), d1: ymd(1949, 2), seed: [108.6, 36.8], where: t => inChina(t) && t.lat >= 33.6 && t.lon >= 105 },
  { name: "양쯔강 유역(난징, 상하이)", d0: ymd(1949, 1), d1: ymd(1949, 8), seed: [117.5, 33.6], where: t => inChina(t) && t.lat >= 25.5 && t.lon >= 107 },
  { name: "서북 지방과 신장", d0: ymd(1949, 8), d1: ymd(1949, 12), seed: [103.8, 36.1], where: t => inChina(t) && t.lat >= 33.6 },
  { name: "남부(광저우, 하이난)", d0: ymd(1949, 8), d1: ymd(1950, 5), seed: [114, 25.5], where: t => inChina(t) && t.lon >= 107 },
  { name: "서남 지방(충칭, 청두)", d0: ymd(1949, 11), d1: ymd(1950, 3), seed: [106.5, 29.6], where: inChina },
];
export const ASIA_REDS = [   // the other communist states on the map
  { name: 'Mongolia', y: 1924, where: t => t.country === 'Mongolia' },
  { name: 'North Korea', y: ymd(1948, 9, 9), where: t => t.country === 'North Korea' },
  { name: "북베트남", y: ymd(1954, 7, 21), where: t => t.country === 'Vietnam' && t.lat >= 17 },
  { name: 'Cambodia', y: ymd(1975, 4, 17), where: t => t.country === 'Cambodia' },
  { name: "남베트남", y: ymd(1975, 4, 30), where: t => t.country === 'Vietnam' && t.lat < 17 },
  { name: 'Laos', y: ymd(1975, 12, 2), where: t => t.country === 'Laos' },
];
export const ASIA_BLUES = [   // anti-communist governments: [from, until]
  { name: "타이완의 국민당", a: ymd(1945, 10, 25), b: Infinity, where: t => t.country === 'Taiwan' },
  { name: 'South Korea', a: ymd(1948, 8, 15), b: Infinity, where: t => t.country === 'South Korea' },
  { name: "남베트남", a: ymd(1954, 7, 21), b: ymd(1975, 4, 30), where: t => t.country === 'Vietnam' && t.lat < 17 },
];
export const JAPAN = [   // Japan's empire: [from, until] (the surrender, 15 August 1945)
  { name: "타이완(1895년부터)", a: 1900, b: ymd(1945, 8, 15), where: t => t.country === 'Taiwan' },
  { name: "한국(1910년부터)", a: 1910, b: ymd(1945, 8, 15), where: t => t.country === 'North Korea' || t.country === 'South Korea' },
  { name: "만주(1932년부터 만주국)", a: 1932, b: ymd(1945, 8, 15), where: t => inChina(t) && t.lat >= 40.8 && t.lon >= 118 },
  { name: "중국 동부(1937년부터)", a: ymd(1937, 7, 7), b: ymd(1945, 8, 15), seed: [116.4, 39.9], spread: 1.3, where: t => inChina(t) && t.lon >= 110.5 && t.lat > 22 && t.lat < 40.8 },
  { name: "동남아시아(1941–1942)", a: ymd(1941, 12, 8), b: ymd(1945, 8, 15), seed: [106, 15], spread: 0.45, where: t => ['Vietnam', 'Laos', 'Cambodia', "말레이시아", "싱가포르", "인도네시아", "필리핀", 'Myanmar', "브루나이", 'Timor-Leste'].includes(t.country) },
];
// the Long March, October 1934 – October 1935 (Ruijin, the Xiang River, Zunyi, the Jinsha, Luding Bridge, the
// grasslands, Wuqi); about 86,000 set out and fewer than 10,000 arrived (estimates vary)
export const MARCH = { a: ymd(1934, 10, 16), b: ymd(1935, 10, 19), out: 86000, pts: [[116.0, 25.9], [114.3, 25.4], [111.6, 25.5], [110.9, 25.7], [109.3, 26.4], [107.6, 26.9], [106.9, 27.7], [105.8, 28.1], [104.2, 26.6], [102.6, 26.1], [102.2, 29.9], [102.7, 30.9], [102.4, 32.0], [102.6, 33.3], [103.9, 34.1], [106.0, 35.6], [108.2, 36.9]] };
export const marchU = y => smooth(MARCH.a, MARCH.b, y);
export const CHINA_PINS = [
  { name: "옌안", y: ymd(1937, 1), lon: 109.5, lat: 36.6 }, { name: "베이징", y: ymd(1949, 10, 1), lon: 116.4, lat: 39.9 },
  { name: 'Taipei', y: ymd(1949, 12, 7), lon: 121.5, lat: 25.0 }, { name: "평양", y: ymd(1948, 9, 9), lon: 125.8, lat: 39.0 },
  { name: "디엔비엔푸", y: ymd(1954, 5, 7), lon: 103.0, lat: 21.4 }, { name: 'Saigon', y: ymd(1975, 4, 30), lon: 106.7, lat: 10.8 },
];
export const CHINA_NOTES = [
  [CHINA.y0, "공산당이 장시에서 포위되다"], [MARCH.a, "대장정이 시작되다"], [MARCH.b, "대장정 부대가 산시에 도착하다"],
  [ymd(1937, 7, 7), "일본이 중국을 침략하다; 국공 내전의 휴전"], [ymd(1941, 12, 8), "일본이 동남아시아를 점령하다"], [ymd(1945, 8, 15), "일본이 항복하다; 국공 내전이 재개되다"],
  [ymd(1948, 11), "공산당이 만주를 장악하다"], [ymd(1949, 10, 1), "마오쩌둥이 중화 인민 공화국 수립을 선포하다"], [ymd(1949, 12, 7), "국민당이 타이완으로 옮겨 가다"],
  [ymd(1950, 6, 25), "한국 전쟁(1950–1953)"], [ymd(1951, 10), "인민 해방군의 라싸 진주"], [ymd(1954, 5, 7), "디엔비엔푸: 프랑스가 인도차이나에서 물러나다"],
  [1958, "대약진 운동(1958–1962)"], [1966, "문화 대혁명(1966–1976)"], [ymd(1975, 4, 30), "사이공 함락; 라오스와 캄보디아가 공산화되다"],
];
export const LEAP = { deaths: [15, 45], from: 1958, to: 1962 };   // famine deaths, millions: estimates range from about 15 to 45

// ---------- 8.5 Africa's independence, and the UN's growth ----------
export const AFRICA = { y0: 1945, y1: 1992 };
export const afYear = yearClock(AFRICA.y0, AFRICA.y1, 0.03, 0.84, 0.92);
export const AF_OLD = ["이집트", "에티오피아", "에리트레아", "라이베리아", "남아프리카 공화국"];   // independent before 1945 (Eritrea: federated with Ethiopia, 1952)
export const AF_ISLANDS = [["모리셔스", 1968], ["카보베르데", 1975], ["코모로", 1975], ["세이셸", 1976]];   // states the map's tiles are too coarse to draw
export const AF_LANDS = new Set(["알제리", "튀니지", "모로코", "리비아", "이집트", 'W. Sahara', "모리타니", "말리", "니제르", "차드", "수단", "남수단", "에리트레아", "세네갈", "부르키나파소", "에티오피아", "감비아", 'Nigeria', "카메룬", 'Guinea-Bissau', "기니", "지부티", "베냉", "소말리아", 'Ghana', "토고", "소말릴란드", "코트디부아르", "중앙아프리카 공화국", "시에라리온", "라이베리아", "케냐", "콩고민주공화국", "우간다", "콩고", "적도 기니", "가봉", "상투메 프린시페", "르완다", "탄자니아", "부룬디", "앙골라", "잠비아", "말라위", "모잠비크", "마다가스카르", "짐바브웨", "나미비아", "보츠와나", "남아프리카 공화국", 'eSwatini', "레소토"]);
export const AF = INDEP.filter(e => AF_LANDS.has(e.c));
// African states independent by y: the four already independent in 1945 (Egypt, Ethiopia, Liberia, South Africa),
// the mainland and Madagascar, and the island states
export const afStates = y => 4 + new Set(AF.filter(e => e.y <= y + 1e-6).map(e => e.state)).size + AF_ISLANDS.filter(([, a]) => a <= y + 1e-6).length;
export const AF_TODAY = 54;   // with Eritrea (1993) and South Sudan (2011)
export const YEAR_OF_AFRICA = AF.filter(e => e.y === 1960 && e.state === e.c).length;   // 17
export const afNow = y => { const e = AF.filter(x => x.y <= y + 1e-6 && x.state === x.c); return e.length ? e[e.length - 1] : null; };
// UN member states (UN, “Growth in United Nations membership”), every five years
export const UN = [[1945, 51], [1950, 60], [1955, 76], [1960, 99], [1965, 117], [1970, 127], [1975, 144], [1980, 154], [1985, 159], [1990, 159]];
export const unAt = y => latest(UN, y, UN[0][1]);
export const ALGERIA = { from: 1954, to: 1962, deaths: "수십만 명(알제리 정부는 1.5백만 명이라고 한다)", pieds: "약 900,000명" };   // pieds-noirs who left for France, 1962 (estimates vary)

// ---------- 8.6 partition, 1947: two states and the refugees between them ----------
export const PART = { y0: ymd(1947, 3), y1: ymd(1948, 3), line: ymd(1947, 8, 17), pk: ymd(1947, 8, 14), in: ymd(1947, 8, 15), displaced: [10, 20], mid: 15, dead: [0.2, 2] };   // millions; the Radcliffe line published 17 August
export const partYear = yearClock(PART.y0, PART.y1, 0.04, 0.84, 0.92);
// the refugee streams: red Muslims going to Pakistan, blue Hindus and Sikhs going to India ([lon, lat], start → end)
export const STREAMS = [
  { key: 'w-pk', pal: 'red', name: "서파키스탄으로 간 무슬림", pts: [[77.2, 28.6], [76.0, 30.3], [74.9, 31.6], [74.3, 31.5], [73.1, 31.4]] },
  { key: 'w-in', pal: 'blue', name: "인도로 간 힌두교도와 시크교도", pts: [[73.0, 33.6], [73.6, 32.4], [74.3, 31.6], [74.9, 31.6], [76.4, 30.4]] },
  { key: 'e-pk', pal: 'red', name: "동파키스탄으로 간 무슬림", pts: [[88.4, 22.6], [88.9, 23.2], [89.6, 23.6], [90.4, 23.8]] },
  { key: 'e-in', pal: 'blue', name: "서벵골로 간 힌두교도", pts: [[91.0, 24.6], [90.2, 24.4], [89.2, 23.6], [88.5, 22.9]] },
];
export const PART_NOTES = [
  [PART.y0, "마운트배튼이 마지막 총독으로 부임하다"], [ymd(1947, 6, 3), "분할안이 발표되다"], [PART.pk, "파키스탄 독립"],
  [PART.in, "인도 독립"], [PART.line, "래드클리프 선이 공표되다; 피난이 시작되다"], [ymd(1947, 10, 22), "카슈미르 전쟁(1949년 1월까지)"],
  [ymd(1948, 1, 30), "간디가 델리에서 암살되다"],
];
export const flowU = y => smooth(PART.line, PART.line + 0.12, y) * (1 - smooth(ymd(1947, 12), ymd(1948, 2), y));
export const NAKBA = { y: 1948, refugees: [700, 750] };   // thousands of Palestinians who fled or were expelled (estimates)

// ---------- 8.7 the Salt March, 12 March – 6 April 1930 (Sabarmati Ashram to Dandi, about 385 km, 78 marchers set
// out with Gandhi; tens of thousands joined along the way; more than 60,000 were jailed in the campaign that followed) ----------
export const SALT = { start: ymd(1930, 3, 12), arrive: ymd(1930, 4, 5), salt: ymd(1930, 4, 6), km: 385, marchers: 78, jailed: 60000,
  pts: [[72.58, 23.06], [72.78, 22.74], [72.95, 22.50], [72.82, 22.22], [72.75, 22.02], [72.97, 21.66], [72.80, 21.25], [72.92, 20.97], [72.80, 20.89]] };   // by Nadiad, Anand, Jambusar, Ankleshwar, Surat, Navsari
export const saltDay = c => SALT.start + (SALT.salt + 2 / 365 - SALT.start) * arc(frac(c / RUN), 0.04, 0.82, 0.92);
export const saltU = y => smooth(SALT.start, SALT.arrive, y);
export const RESIST = [
  { who: "모한다스 간디", where: 'India', how: "사티아그라하: 비폭력 시민 불복종", when: "1930년 소금 행진; 1942년 인도 철수 운동" },
  { who: "마틴 루서 킹 주니어", where: "미국", how: "비폭력 보이콧, 행진, 연좌 시위", when: "몽고메리 1955–1956; 워싱턴 1963" },
  { who: "넬슨 만델라", where: "남아프리카 공화국", how: "비폭력 저항, 이후 사보타주(1961년부터)", when: "1962–1990년 투옥; 1994년 대통령" },
];
export const MANDELA = { jailed: 1962, freed: ymd(1990, 2, 11), years: 27, president: 1994, sharpeville: ymd(1960, 3, 21), killed: 69, apartheid: 1948 };

// ---------- 8.8 the end of the Cold War: communist rule ends, 1989–1991 ----------
export const END = { y0: 1985, y1: ymd(1992, 6), soviet: ymd(1991, 12, 26) };
export const endYear = yearClock(END.y0, END.y1, 0.04, 0.84, 0.92);
// when each left communist rule or the Soviet Union (the republics: independence declared after the August coup,
// except Lithuania, March 1990, and Georgia, April 1991; Albania: the Democratic Party's election win, March 1992)
export const LEFT = [
  { c: ["폴란드"], y: ymd(1989, 6, 4), what: "폴란드: 자유 노조가 자유 선거 의석을 휩쓸다" }, { c: ["헝가리"], y: ymd(1989, 10, 23), what: "헝가리가 공화국을 선포하다" },
  { c: ["독일"], part: eastG, y: ymd(1989, 11, 9), what: "동독: 베를린 장벽이 열리다" }, { c: ["불가리아"], y: ymd(1989, 11, 10), what: "불가리아: 지프코프가 축출되다" },
  { c: ["슬로바키아"], y: ymd(1989, 11, 17), what: "체코슬로바키아: 벨벳 혁명" }, { c: ["루마니아"], y: ymd(1989, 12, 22), what: "루마니아: 차우셰스쿠가 전복되다" },
  { c: ['Mongolia'], y: ymd(1990, 3, 9), what: "몽골: 정치국이 사퇴하다" }, { c: ["리투아니아"], y: ymd(1990, 3, 11), what: "리투아니아가 독립을 선언하다" },
  { c: ["조지아"], y: ymd(1991, 4, 9), what: "조지아가 독립을 선언하다" }, { c: ["에스토니아", "라트비아"], y: ymd(1991, 8, 20), what: "쿠데타 실패 후: 에스토니아와 라트비아" },
  { c: ["우크라이나"], y: ymd(1991, 8, 24), what: "우크라이나가 독립을 선언하다" }, { c: ["벨라루스"], y: ymd(1991, 8, 25), what: "벨라루스가 독립을 선언하다" },
  { c: ["아제르바이잔", "우즈베키스탄", "키르기스스탄"], y: ymd(1991, 8, 30), what: "아제르바이잔, 우즈베키스탄, 키르기스스탄" }, { c: ["타지키스탄"], y: ymd(1991, 9, 9), what: "타지키스탄이 독립을 선언하다" },
  { c: ["아르메니아"], y: ymd(1991, 9, 21), what: "아르메니아가 독립을 선언하다" }, { c: ["투르크메니스탄"], y: ymd(1991, 10, 27), what: "투르크메니스탄이 독립을 선언하다" },
  { c: ["카자흐스탄"], y: ymd(1991, 12, 16), what: "카자흐스탄이 독립을 선언하다" }, { c: ["알바니아"], y: ymd(1992, 3, 22), what: "알바니아: 공산당이 선거에서 패배하다" },
];
export const STILL = ['China', 'North Korea', 'Vietnam', 'Laos', "쿠바"];   // communist rule went on
export const END_PINS = [
  { name: "그단스크: 연대", y: ymd(1980, 8, 31), lon: 18.6, lat: 54.4 }, { name: "카불: 소련군 철수", y: ymd(1989, 2, 15), lon: 69.2, lat: 34.5 },
  { name: "톈안먼 광장", y: ymd(1989, 6, 4), lon: 116.4, lat: 39.9, pal: 'blue' }, { name: "베를린 장벽 개방", y: ymd(1989, 11, 9), lon: 13.4, lat: 52.5 },
  { name: "모스크바: 8월 쿠데타 실패", y: ymd(1991, 8, 21), lon: 37.6, lat: 55.75 },
];
export const END_NOTES = [
  [END.y0, "고르바초프가 소련 지도자가 되다(3월)"], [ymd(1986, 4, 26), "체르노빌"], [ymd(1987, 12, 8), "중거리핵전력(INF) 조약"], [ymd(1989, 2, 15), "마지막 소련군이 아프가니스탄에서 철수하다"],
  ...LEFT.map(l => [l.y, l.what]).slice(0, 6), [ymd(1990, 10, 3), "독일 통일"], ...LEFT.map(l => [l.y, l.what]).slice(6),
  [END.soviet, "소련이 해체되다"],
].sort((a, b) => a[0] - b[0]);
export const SUCCESSORS = 15;

// ---------- 8.9 the unit on one strip: decolonization above, the Cold War below ----------
// k: dc decolonization and new states (red), rs resistance (dark), cw the Cold War and communism (blue)
export const TIME = { from: 1910, to: 2000, step: 10 };
export const timeYear = yearClock(TIME.from, TIME.to, 0.03, 0.86, 0.92);
export const EVENTS = [
  { y: 1917, k: 'cw', short: "러시아 혁명", text: "볼셰비키가 러시아에서 권력을 잡다" },
  { y: 1930, k: 'rs', short: "소금 행진", text: "간디의 소금 행진" },
  { y: 1934, k: 'cw', short: "대장정", text: "대장정(1934–1935)" },
  { y: 1947, k: 'dc', short: 'India', text: "인도와 파키스탄 독립; 분할" },
  { y: 1948, k: 'rs', short: "아파르트헤이트", text: "남아프리카 국민당이 아파르트헤이트를 시작하다" },
  { y: 1949, k: 'cw', short: "중화 인민 공화국, NATO", text: "중화 인민 공화국; NATO" },
  { y: 1950, k: 'cw', short: "한국", text: "한국 전쟁(1950–1953)" },
  { y: 1955, k: 'dc', short: "반둥", text: "반둥 회의" },
  { y: 1957, k: 'dc', short: 'Ghana', text: "가나 독립" },
  { y: 1960, k: 'dc', short: "아프리카의 해", text: "아프리카 17개국 독립" },
  { y: 1962, k: 'cw', short: "미사일 위기", text: "쿠바 미사일 위기" },
  { y: 1962, k: 'dc', short: "알제리", text: "알제리 독립" },
  { y: 1968, k: 'rs', short: "시위", text: "파리에서 프라하, 멕시코시티까지 이어진 시위" },
  { y: 1975, k: 'dc', short: "앙골라", text: "포르투갈 제국의 종말: 앙골라, 모잠비크" },
  { y: 1975, k: 'cw', short: 'Saigon', text: "사이공 함락; 베트남이 공산 통치 아래 통일되다" },
  { y: 1979, k: 'cw', short: "아프가니스탄", text: "소련의 아프가니스탄 침공" },
  { y: 1989, k: 'cw', short: "벽", text: "베를린 장벽이 열리다" },
  { y: 1990, k: 'rs', short: "만델라", text: "만델라가 27년 만에 석방되다" },
  { y: 1991, k: 'cw', short: "소련 해체", text: "소련이 해체되다" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1914, b: 1918, k: 'ink', name: "제1차 세계 대전" }, { a: 1939, b: 1945, k: 'ink', name: "제2차 세계 대전" },
  { a: 1947, b: 1991, k: 'cw', name: "냉전" }, { a: 1945, b: 1975, k: 'dc', name: "독립의 거대한 물결" },
];
