// Cold War and contemporary Europe, c. 1914–present: every date, number and name the pages, plates, readouts and
// questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run (30 s each). Dates
// are from Britannica unless noted; data series are cited where they are set. Where historians disagree (deaths,
// refugees) the range is kept and the pages say "estimates vary". Countries are Natural Earth's names, as
// european/geo.js tags its tiles; historical states are rules on a country and a [lon, lat] test.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
// a date as a fractional year: ymd(1989, 11, 9) → 1989.86; dateOf turns one back into a date for the readouts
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
export const interp = (t, y) => { if (y <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (y <= t[i][0]) { const [a, p] = t[i - 1], [b, q] = t[i]; return p + (q - p) * (y - a) / (b - a); } return t[t.length - 1][1]; };

export const UNIT = { share: '10–15%', topics: 15 };
// Germany split along the inner-German border (roughly: east of 11.2° E and south of the Baltic coast's 50.3° N line
// is the Soviet zone, later East Germany), the same test on every map of the chapter
export const eastG = ([lo, la]) => lo >= 11.2 && la >= 50.3;
export const SOVIET = ['Russia', "우크라이나", "벨라루스", "에스토니아", "라트비아", "리투아니아", "몰도바", "조지아", "아르메니아", "아제르바이잔", "카자흐스탄"];
export const YUGO = ["슬로베니아", "크로아티아", 'Bosnia and Herz.', "세르비아", "몬테네그로", "코소보", "마케도니아"];

// ---------- the cover: Europe's two blocs, 1945–1990, and the Iron Curtain ----------
// side: w NATO, e communist rule, n neutral or non-aligned. A later step wins; part splits a country's tiles.
export const BLOC = [
  { y: 1945, side: 'e', c: SOVIET, why: "소련" }, { y: 1945, side: 'n', c: ["스웨덴", "스위스", "아일랜드", 'Spain'], why: "전쟁 중 중립: 스웨덴, 스위스, 아일랜드, 프랑코의 스페인" },
  { y: 1945, side: 'e', c: YUGO, why: "티토의 공산주의 유고슬라비아" }, { y: 1946, side: 'e', c: ["알바니아", "불가리아"], why: "알바니아와 불가리아: 공산 통치" },
  { y: 1947, side: 'e', c: ["폴란드", "루마니아"], why: "폴란드와 루마니아: 공산 통치" }, { y: 1948, side: 'e', c: ["체코", "슬로바키아"], why: "체코슬로바키아: 공산당 쿠데타, 1948년 2월" },
  { y: 1948, side: 'n', c: YUGO, why: "티토가 스탈린과 결별(1948년 6월)" }, { y: 1948, side: 'n', c: ["핀란드"], why: "핀란드와 모스크바의 조약: 공산화되지 않은 중립" },
  { y: 1949, side: 'e', c: ["헝가리"], why: "헝가리: 인민공화국" }, { y: 1949, side: 'e', c: ['Germany'], part: eastG, why: "동독, 1949년 10월" },
  { y: 1949, side: 'w', c: ['United Kingdom', "프랑스", "벨기에", "네덜란드", "덴마크", "노르웨이", "이탈리아", "포르투갈"], why: "NATO 창설, 1949년 4월" },
  { y: 1952, side: 'w', c: ["그리스", "튀르키예"], why: "그리스와 튀르키예가 나토에 가입" }, { y: 1955, side: 'w', c: ['Germany'], part: ll => !eastG(ll), why: "서독이 NATO에 가입하고, 바르샤바 조약 기구가 이에 맞섬" },
  { y: 1955, side: 'n', c: ["오스트리아"], why: "오스트리아: 점령이 끝나고 중립국이 됨" }, { y: 1982, side: 'w', c: ['Spain'], why: "다시 민주 국가가 된 스페인이 NATO에 가입" },
];
export const BLOCS = { y0: 1945, y1: 1990 };
export const blocYear = yearClock(BLOCS.y0, BLOCS.y1, 0.04, 0.82, 0.9);
export const blocNote = y => latest(BLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "전시 동맹이 깨지다");
// the Iron Curtain: the inner-German border from the Baltic, Bavaria's border with Czechoslovakia, Austria's with
// Czechoslovakia and Hungary ([lon, lat]); drawn from Churchill's speech (March 1946) to 1949
export const CURTAIN = { a: ymd(1946, 3, 5), b: 1950, pts: [[10.9, 54.0], [10.8, 53.1], [11.2, 52.4], [10.7, 51.8], [10.1, 51.0], [10.4, 50.4], [11.9, 50.4], [12.5, 50.2], [12.9, 49.6], [13.8, 48.8], [15.0, 48.9], [16.9, 48.6], [17.1, 48.0], [16.6, 47.4], [16.2, 46.9]] };
export const NATO = { founded: ymd(1949, 4, 4), founders: 12, pact: ymd(1955, 5, 14), pactMembers: 8, comecon: 1949 };

// ---------- 9.1 the armies of 1945: where each side stood when the war ended ----------
// Each region's tiles change from its seed outward between d0 and d1 (first match wins). s: r the Western Allies, b the
// Red Army, d Yugoslavia's and Albania's partisans, who liberated most of their own countries. A schematic: dates are
// those of the first and last big towns taken, not a front line.
const inC = (t, ...c) => c.includes(t.country);
export const WAR = { y0: ymd(1943, 7, 1), y1: ymd(1945, 6, 1) };
export const warYear = yearClock(WAR.y0, WAR.y1, 0.03, 0.82, 0.92);
export const FRONTS = [
  { s: 'r', name: "시칠리아에서 로마로", d0: ymd(1943, 7, 10), d1: ymd(1944, 6, 4), seed: [14.5, 37.4], where: t => inC(t, "이탈리아") && t.lat < 41.9 },
  { s: 'r', name: "이탈리아 북부", d0: ymd(1944, 6, 4), d1: ymd(1945, 5, 2), seed: [12.5, 41.9], where: t => inC(t, "이탈리아") },
  { s: 'r', name: "프랑스", d0: ymd(1944, 6, 6), d1: ymd(1944, 12, 1), seed: [-0.6, 49.3], where: t => inC(t, "프랑스") },
  { s: 'r', name: "벨기에", d0: ymd(1944, 9, 3), d1: ymd(1944, 10, 1), seed: [4.35, 50.85], where: t => inC(t, "벨기에") },
  { s: 'r', name: "네덜란드", d0: ymd(1944, 9, 14), d1: ymd(1945, 5, 5), seed: [5.7, 50.85], where: t => inC(t, "네덜란드") },
  { s: 'b', name: "동부 독일", d0: ymd(1945, 1, 31), d1: ymd(1945, 5, 2), seed: [14.6, 52.5], where: t => inC(t, 'Germany') && eastG([t.lon, t.lat]) },
  { s: 'r', name: "서부 독일", d0: ymd(1944, 10, 21), d1: ymd(1945, 5, 8), seed: [6.1, 50.8], where: t => inC(t, 'Germany') },
  { s: 'r', name: "서부 오스트리아", d0: ymd(1945, 4, 28), d1: ymd(1945, 5, 8), seed: [10.2, 47.4], where: t => inC(t, "오스트리아") && t.lon < 14.3 },
  { s: 'b', name: "동부 오스트리아(빈)", d0: ymd(1945, 3, 29), d1: ymd(1945, 4, 13), seed: [16.6, 47.5], where: t => inC(t, "오스트리아") },
  { s: 'r', name: "서부 보헤미아(플젠)", d0: ymd(1945, 5, 4), d1: ymd(1945, 5, 8), seed: [12.6, 50.0], where: t => inC(t, "체코") && t.lon < 13.5 },
  { s: 'b', name: "보헤미아와 모라비아(프라하)", d0: ymd(1945, 4, 15), d1: ymd(1945, 5, 11), seed: [18.2, 49.8], where: t => inC(t, "체코") },
  { s: 'r', name: "덴마크", d0: ymd(1945, 5, 5), d1: ymd(1945, 5, 6), seed: [9.5, 55.5], where: t => inC(t, "덴마크") },
  { s: 'r', name: "노르웨이(독일의 항복)", d0: ymd(1945, 5, 8), d1: ymd(1945, 5, 9), seed: [10.7, 59.9], where: t => inC(t, "노르웨이") },
  { s: 'r', name: "그리스", d0: ymd(1944, 10, 12), d1: ymd(1944, 11, 2), seed: [23.7, 38.0], where: t => inC(t, "그리스") },
  { s: 'b', name: "우크라이나", d0: ymd(1943, 8, 23), d1: ymd(1944, 7, 27), seed: [37.0, 50.0], where: t => inC(t, "우크라이나") },
  { s: 'b', name: "벨라루스(바그라티온 작전)", d0: ymd(1944, 6, 22), d1: ymd(1944, 8, 1), seed: [30.5, 55.0], where: t => inC(t, "벨라루스") },
  { s: 'b', name: "몰도바", d0: ymd(1944, 3, 26), d1: ymd(1944, 8, 24), seed: [28.8, 48.2], where: t => inC(t, "몰도바") },
  { s: 'b', name: "에스토니아", d0: ymd(1944, 7, 26), d1: ymd(1944, 11, 24), seed: [28.0, 59.3], where: t => inC(t, "에스토니아") },
  { s: 'b', name: "라트비아", d0: ymd(1944, 7, 20), d1: ymd(1945, 5, 9), seed: [27.5, 56.4], where: t => inC(t, "라트비아") },
  { s: 'b', name: "리투아니아", d0: ymd(1944, 7, 13), d1: ymd(1945, 1, 28), seed: [25.3, 54.7], where: t => inC(t, "리투아니아") },
  { s: 'b', name: "폴란드", d0: ymd(1944, 7, 20), d1: ymd(1945, 3, 30), seed: [24.0, 51.1], where: t => inC(t, "폴란드") },
  { s: 'b', name: "루마니아", d0: ymd(1944, 8, 23), d1: ymd(1944, 9, 30), seed: [27.5, 47.2], where: t => inC(t, "루마니아") },
  { s: 'b', name: "불가리아", d0: ymd(1944, 9, 8), d1: ymd(1944, 9, 20), seed: [28.0, 43.6], where: t => inC(t, "불가리아") },
  { s: 'b', name: "헝가리(부다페스트, 1945년 2월)", d0: ymd(1944, 10, 6), d1: ymd(1945, 4, 4), seed: [21.5, 46.2], where: t => inC(t, "헝가리") },
  { s: 'b', name: "슬로바키아", d0: ymd(1944, 10, 6), d1: ymd(1945, 5, 1), seed: [22.2, 49.1], where: t => inC(t, "슬로바키아") },
  { s: 'd', name: "유고슬라비아(티토의 빨치산, 베오그라드의 붉은 군대와 함께)", d0: ymd(1944, 9, 6), d1: ymd(1945, 5, 15), seed: [20.5, 44.8], where: t => YUGO.includes(t.country) },
  { s: 'd', name: "알바니아(그곳의 빨치산)", d0: ymd(1944, 10, 1), d1: ymd(1944, 11, 29), seed: [20.0, 40.5], where: t => inC(t, "알바니아") },
];
export const WAR_NOTES = [
  [WAR.y0, "붉은 군대가 스탈린그라드와 쿠르스크에서 승리함"], [ymd(1943, 7, 10), "연합군이 시칠리아에 상륙하다"], [ymd(1944, 6, 4), "로마 점령"],
  [ymd(1944, 6, 6), "디데이: 노르망디 상륙"], [ymd(1944, 6, 22), "바그라티온 작전이 독일 중앙집단군을 분쇄함"], [ymd(1944, 8, 25), "파리 해방"],
  [ymd(1944, 8, 23), "루마니아가 편을 바꿈"], [ymd(1944, 10, 20), "베오그라드 점령"], [ymd(1945, 1, 17), "붉은 군대가 바르샤바를 점령"],
  [ymd(1945, 2, 4), "얄타: 루스벨트, 처칠, 스탈린의 회담"], [ymd(1945, 4, 13), "빈이 붉은 군대에 함락됨"], [ymd(1945, 4, 25), "엘베강 변 토르가우에서 양군이 만남"],
  [ymd(1945, 5, 2), "베를린 항복"], [ymd(1945, 5, 8), "독일 항복: 유럽 전승일"],
].sort((a, b) => a[0] - b[0]);
export const TORGAU = { y: ymd(1945, 4, 25), lon: 13.0, lat: 51.56 };
export const WW2 = { sovietDead: 27, unFounded: ymd(1945, 10, 24), yalta: ymd(1945, 2, 4), potsdam: ymd(1945, 7, 17) };   // Soviet war dead: about 27 million (most estimates)

// ---------- 9.2 the Marshall Plan: aid by country, $ millions, by fiscal year (1948/49, 1949/50, 1950/51) ----------
// Schain (ed.), The Marshall Plan: Fifty Years After (2001), as tabled on Wikipedia's "Marshall Plan"; scholars differ
// on exactly which American aid counts, so totals vary from about $12.4 to $13.3 billion. Belgium's row includes
// Luxembourg, Italy's Trieste. map: the country's tiles on the europe map (West Germany is Germany west of the line).
const A = (c, y1, y2, y3, o = {}) => ({ c, by: [y1, y2, y3], total: y1 + y2 + y3, ...o });
export const AID = [
  A('United Kingdom', 1316, 921, 1060), A("프랑스", 1085, 691, 520), A("서독", 510, 438, 500, { map: 'Germany', part: ll => !eastG(ll) }),
  A("이탈리아", 594, 405, 205, { note: "트리에스테 포함" }), A("네덜란드", 471, 302, 355), A("벨기에", 195, 222, 360, { note: "룩셈부르크 포함" }),
  A("오스트리아", 232, 166, 70), A("덴마크", 103, 87, 195), A("그리스", 175, 156, 45), A("노르웨이", 82, 90, 200), A("스웨덴", 39, 48, 260),
  A("튀르키예", 28, 59, 50), A("아일랜드", 88, 45, 0), A("포르투갈", 0, 0, 70), A("아이슬란드", 6, 22, 15, { off: true }),
];
// the rows add up to 12,481 (the table's printed column total, 12,731, does not match its own 1950/51 rows), so
// the chapter uses the sum of the rows
export const aidSum = () => AID.reduce((a, r) => a + r.total, 0);
export const AID_TOTAL = aidSum();
// cumulative aid by date: nothing at the plan's start (April 1948), each fiscal year's aid by its end (30 June)
export const PLAN = { a: ymd(1948, 4, 3), ends: [ymd(1949, 6, 30), ymd(1950, 6, 30), ymd(1951, 6, 30)], speech: ymd(1947, 6, 5) };
export const aidAt = (r, y) => { const t = [[PLAN.a, 0]]; let s = 0; r.by.forEach((v, i) => { s += v; t.push([PLAN.ends[i], s]); }); return interp(t, y); };
export const aidAll = y => AID.reduce((a, r) => a + aidAt(r, y), 0);
export const aidYear = yearClock(ymd(1948, 1, 1), ymd(1951, 9, 1), 0.04, 0.8, 0.9);
// refused under Soviet pressure (July 1947: Poland and Czechoslovakia had first accepted) or kept out (Franco's Spain)
export const REFUSED = ["폴란드", "체코", "슬로바키아", "헝가리", "루마니아", "불가리아", "알바니아", "핀란드", ...SOVIET];
// GDP per capita, 2011 dollars (Maddison Project Database 2023, via Our World in Data): West Germany's "miracle"
export const MIRACLE = { de50: 6186, de60: 12282, fr50: 8266, fr60: 11792, it50: 5582, it60: 9430 };

// ---------- 9.3 the Cold War around the world, 1945–1990 (the world map) ----------
export const GBLOC = [
  { y: 1945, side: 'e', c: [...SOVIET, "우즈베키스탄", "투르크메니스탄", "키르기스스탄", "타지키스탄", "몽골"], why: "소련과 몽골" },
  { y: 1947, side: 'e', c: ["폴란드", "루마니아", "불가리아", "알바니아"], why: "동유럽의 공산 통치" }, { y: 1948, side: 'e', c: ["체코", "슬로바키아", "북한"], why: "체코슬로바키아, 북한" },
  { y: 1949, side: 'e', c: ["헝가리", 'China'], why: "중화인민공화국" }, { y: 1949, side: 'e', c: ['Germany'], part: eastG, why: "동독" },
  { y: 1949, side: 'w', c: ['USA', "캐나다", 'United Kingdom', "프랑스", "벨기에", "네덜란드", "덴마크", "노르웨이", "아이슬란드", "이탈리아", "포르투갈"], why: "NATO, 1949년 4월" },
  { y: 1951, side: 'w', c: ["오스트레일리아", "뉴질랜드", "일본", "필리핀"], why: "ANZUS와 미일 조약, 1951" }, { y: 1952, side: 'w', c: ["그리스", "튀르키예"], why: "그리스와 튀르키예가 나토에 가입" },
  { y: 1953, side: 'w', c: ["대한민국"], why: "한국 휴전 협정, 한국과 미국의 조약" }, { y: 1954, side: 'e', c: ["베트남"], part: ([, la]) => la >= 17, why: "북베트남(제네바, 1954)" },
  { y: 1955, side: 'w', c: ['Germany'], part: ll => !eastG(ll), why: "NATO의 서독, 바르샤바 조약 기구" },
  { y: 1961, side: 'n', c: ["인도", "인도네시아", "이집트", "가나", "세르비아", "크로아티아", 'Bosnia and Herz.', "몬테네그로", "아프가니스탄", "미얀마", "스리랑카", "에티오피아", "알제리", "모로코", "튀니지", "말리", "기니", "수단", "사우디아라비아", "이라크", "예멘", "소말리아", "네팔", "캄보디아", "콩고민주공화국"], why: "비동맹 운동, 1961년 베오그라드" },
  { y: 1961, side: 'e', c: ["쿠바"], why: "카스트로가 쿠바를 사회주의 국가로 선언" }, { y: 1975, side: 'e', c: ["베트남", "라오스", "앙골라", "모잠비크"], why: "인도차이나의 공산주의 승리, 앙골라, 모잠비크" },
  { y: 1978, side: 'e', c: ["아프가니스탄"], why: "아프가니스탄: 공산당 쿠데타, 1979년 12월 소련의 침공" }, { y: 1982, side: 'w', c: ['Spain'], why: "스페인이 NATO에 가입" },
];
export const GLOBE = { y0: 1945, y1: 1990 };
export const globeYear = yearClock(GLOBE.y0, GLOBE.y1, 0.04, 0.82, 0.9);
export const globeNote = y => latest(GBLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "전시 동맹국들이 갈라섬");
// the "hot wars" in which the superpowers backed opposite sides, and the crises (pins from the start year)
export const HOT = [
  { name: "베를린 봉쇄", a: ymd(1948, 6, 24), b: 1949, lon: 13.4, lat: 52.5 }, { name: "한국 전쟁", a: 1950, b: 1953, lon: 127.5, lat: 38.3 },
  { name: "수에즈와 헝가리", a: 1956, b: 1956, lon: 32.4, lat: 30.6 }, { name: "쿠바 미사일 위기", a: ymd(1962, 10, 16), b: 1962, lon: -79.5, lat: 22 },
  { name: "베트남 전쟁", a: 1965, b: 1975, lon: 106.5, lat: 15.5 }, { name: "욤 키푸르 전쟁", a: ymd(1973, 10, 6), b: 1973, lon: 34.5, lat: 31.5 },
  { name: "앙골라 내전", a: 1975, b: 2002, lon: 17.5, lat: -12.5 }, { name: "소련의 아프가니스탄 전쟁", a: ymd(1979, 12, 24), b: 1989, lon: 67, lat: 34 },
];

// ---------- 9.4 the Berlin Wall, 1949–1990 (a diorama) ----------
// Berlin Wall: around West Berlin 155 km, 43 km of it between East and West Berlin; the concrete wall 3.6 m high;
// 302 watchtowers. Flight: around 3.6 million left the Soviet zone and East Germany, 1945–1961 (Berlin Senate);
// over 5,000 escaped over the Wall; those killed at it: estimates from 136 to more than 200.
export const WALL = { up: ymd(1961, 8, 13), open: ymd(1989, 11, 9), unity: ymd(1990, 10, 3), km: 155, cityKm: 43, towers: 302, fled: 3.6, over: 5000, dead: [136, 200], kennedy: ymd(1963, 6, 26), reagan: ymd(1987, 6, 12) };
export const BERLIN = { y0: 1949, y1: 1991 };
export const wallYear = yearClock(BERLIN.y0, BERLIN.y1, 0.03, 0.84, 0.92);
export const WALL_NOTES = [
  [BERLIN.y0, "두 독일 국가: 매주 수천 명이 서쪽으로 넘어감"], [ymd(1953, 6, 17), "동독 봉기가 진압됨"], [ymd(1958, 11, 10), "흐루쇼프가 서방에 베를린에서 떠나라고 요구"],
  [WALL.up, "1961년 8월 13일: 서베를린 둘레에 철조망, 이어 콘크리트"], [ymd(1961, 10, 27), "미국과 소련 전차가 체크포인트 찰리에서 대치"], [WALL.kennedy, "서베를린의 케네디: “나는 베를린 시민이다”"],
  [ymd(1972, 12, 21), "두 독일이 서로를 승인함(동서독 기본 조약)"], [WALL.reagan, "브란덴부르크 문의 레이건"], [ymd(1989, 9, 11), "헝가리가 오스트리아와의 국경을 개방"],
  [WALL.open, "1989년 11월 9일: 장벽이 열리다"], [WALL.unity, "독일 통일"],
];
// how many walk west a second: many before the Wall, none while it stands, a crowd when it opens
export const flow = y => y < WALL.up ? 1 : y < WALL.open ? 0 : 1.6 * (1 - smooth(WALL.unity - 0.2, WALL.unity + 0.4, y)) + 0.4;
// the revolts against Soviet control (the table on 9.4)
export const REVOLTS = [
  { where: "동독", when: "1953년 6월", what: "작업 할당량을 둘러싼 파업과 봉기", end: "소련 전차에 진압됨" },
  { where: "폴란드(포즈난)", when: "1956년 6월–10월", what: "노동자 봉기, 고무우카가 복귀", end: "진영 안에서의 개혁" },
  { where: "헝가리", when: "1956년 10월–11월", what: "너지 임레가 바르샤바 조약 기구에서 탈퇴", end: "소련의 침공, 1958년 너지 처형" },
  { where: "체코슬로바키아", when: "1968년 1월–8월", what: "둡체크의 “인간의 얼굴을 한 사회주의”", end: "바르샤바 조약 기구군의 침공, 8월 20–21일" },
  { where: "폴란드", when: '1980–1981', what: "자유노조 연대, 자유 노동조합", end: "계엄령, 1981년 12월" },
];
export const HUNGARY = { fled: 200000, killed: 2500 };   // about 200,000 fled abroad; about 2,500 Hungarians killed (estimates)

// ---------- 9.5 Yugoslavia breaks apart, 1991–2008 (the Balkans, drawn large) ----------
// when each republic declared independence (Macedonia: the referendum; Kosovo under UN rule from June 1999)
export const YU = [
  { c: "슬로베니아", y: ymd(1991, 6, 25), how: "열흘간의 전쟁" }, { c: "크로아티아", y: ymd(1991, 6, 25), how: "세르비아계 반군 및 유고슬라비아군과의 전쟁, 1995년까지" },
  { c: "마케도니아", y: ymd(1991, 9, 8), how: "평화적인 투표" }, { c: 'Bosnia and Herz.', y: ymd(1992, 3, 3), how: "전쟁, 1992–1995" },
  { c: "몬테네그로", y: ymd(2006, 6, 3), how: "국민 투표" }, { c: "코소보", y: ymd(2008, 2, 17), how: "전쟁(1998–1999)과 유엔 통치 이후", un: ymd(1999, 6, 10) },
];
export const YUGO_CLOCK = { y0: 1990, y1: 2009 };
export const yuYear = yearClock(YUGO_CLOCK.y0, YUGO_CLOCK.y1, 0.03, 0.84, 0.92);
export const YU_PINS = [
  { name: "부코바르", y: ymd(1991, 11, 18), lon: 19.0, lat: 45.35, note: "87일간의 포위 끝에 함락" },
  { name: "사라예보", y: ymd(1992, 4, 5), lon: 18.4, lat: 43.86, note: "1992년 4월–1996년 2월 포위" },
  { name: "스레브레니차", y: ymd(1995, 7, 11), lon: 19.3, lat: 44.1, note: "보스니아계 무슬림 남성과 소년 약 8,000명 학살" },
  { name: "베오그라드", y: ymd(1999, 3, 24), lon: 20.46, lat: 44.8, note: "NATO가 유고슬라비아를 폭격, 1999년 3월–6월" },
  { name: "프리슈티나", y: ymd(1999, 6, 10), lon: 21.17, lat: 42.66, note: "NATO와 유엔이 코소보를 접수" },
];
export const BOSNIA = { dead: 100000, displaced: 2.2, srebrenica: 8000, dayton: ymd(1995, 12, 14), kosovoFled: 850000, bombingDays: 78 };   // about 100,000 dead (estimates); about 2.2 million displaced
export const YU_NOTES = [
  [YUGO_CLOCK.y0, "공산주의자 동맹이 해체되고 각 공화국에서 자유 선거"], ...YU.map(e => [e.y, `${e.c === 'Bosnia and Herz.' ? "보스니아 헤르체고비나" : e.c}이(가) 독립 선언`]),
  ...YU_PINS.map(p => [p.y, `${p.name}: ${p.note}`]), [BOSNIA.dayton, "데이턴 협정으로 보스니아 전쟁이 끝남"], [ymd(2001, 4, 1), "밀로셰비치 체포, 헤이그로 이송"],
].sort((a, b) => a[0] - b[0]);
// separatist and nationalist violence elsewhere (the table on 9.5)
export const SEPARATISTS = [
  { where: "북아일랜드", who: "IRA와 얼스터 충성파 무장 조직", when: '1968–1998', end: "성금요일 협정, 1998", dead: "약 3,500" },
  { where: "바스크 지방", who: 'ETA', when: '1959–2018', end: "ETA가 2011년 무장 투쟁을 끝내고 2018년 해산", dead: "800명 이상" },
  { where: "체첸", who: "러시아에 맞선 체첸 분리주의자", when: '1994–1996, 1999–2009', end: "그로즈니가 파괴되고 러시아의 통제가 회복됨", dead: "수만 명" },
  { where: "벨기에", who: "플랑드르와 왈로니아 정당들", when: "1960년대부터", end: "평화적으로 이룬 연방 국가(1993)", dead: '—' },
];

// ---------- 9.6 western democracies: the boom and its end (graph paper) ----------
// GDP per person, 2011 dollars: Maddison Project Database 2023 (Bolt and van Zanden), via Our World in Data; its
// "Western Europe" and "Eastern Europe" (the Soviet bloc without the USSR) regional series, every ten years.
export const GDP = {
  west: [[1950, 7240], [1960, 10929], [1970, 16097], [1980, 20870], [1990, 25367], [2000, 32593], [2010, 37420], [2020, 38163]],
  east: [[1950, 4133], [1960, 5866], [1970, 8330], [1980, 9784], [1990, 10091], [2000, 8834], [2010, 16320], [2020, 19579]],
};
export const gdpAt = (k, y) => interp(GDP[k], y);
// average yearly growth between two decades, %
export const growth = (k, a, b) => 100 * (Math.pow(gdpAt(k, b) / gdpAt(k, a), 1 / (b - a)) - 1);
export const GROW = { y0: 1950, y1: 2020 };
export const growYear = yearClock(GROW.y0, GROW.y1, 0.03, 0.84, 0.92);
export const GROW_MARKS = [[1957, "로마"], [1973, "석유 파동"], [1979, "대처"], [1989, '1989'], [2008, 'crash']];   // [year, short label]
export const OIL = { y: ymd(1973, 10, 17), from: 3, to: 12 };   // the OPEC embargo: the price of a barrel roughly quadrupled, about $3 to $12
export const WELFARE = [
  { what: "영국: 베버리지 보고서", when: 1942 }, { what: "프랑스: 사회보장제도", when: 1945 }, { what: "영국: 국민보건서비스", when: 1948 },
  { what: "서독: “사회적 시장경제”", when: 1949 }, { what: "스웨덴: “국민의 집”(folkhemmet)", when: "1932년부터" },
];

// ---------- 9.7 communist rule ends, 1989–1992 (the europe map) ----------
export const FALL = { y0: ymd(1988, 9, 1), y1: ymd(1992, 6, 1), soviet: ymd(1991, 12, 26) };
export const fallYear = yearClock(FALL.y0, FALL.y1, 0.04, 0.84, 0.92);
export const LEFT = [
  { c: ["폴란드"], y: ymd(1989, 6, 4), what: "폴란드: 자유 노조가 자유 선거 의석을 휩쓸다" }, { c: ["헝가리"], y: ymd(1989, 10, 23), what: "헝가리가 공화국을 선포하다" },
  { c: ['Germany'], part: eastG, y: ymd(1989, 11, 9), what: "동독: 베를린 장벽이 열리다" }, { c: ["불가리아"], y: ymd(1989, 11, 10), what: "불가리아: 지프코프가 축출되다" },
  { c: ["체코", "슬로바키아"], y: ymd(1989, 11, 17), what: "체코슬로바키아: 벨벳 혁명" }, { c: ["루마니아"], y: ymd(1989, 12, 22), what: "루마니아: 차우셰스쿠가 전복되다" },
  { c: ["리투아니아"], y: ymd(1990, 3, 11), what: "리투아니아가 독립을 선언하다" }, { c: ["조지아"], y: ymd(1991, 4, 9), what: "조지아가 독립을 선언하다" },
  { c: ["에스토니아"], y: ymd(1991, 8, 20), what: "쿠데타 실패 이후: 에스토니아" }, { c: ["라트비아"], y: ymd(1991, 8, 21), what: "라트비아" },
  { c: ["우크라이나"], y: ymd(1991, 8, 24), what: "우크라이나가 독립을 선언하다" }, { c: ["벨라루스"], y: ymd(1991, 8, 25), what: "벨라루스가 독립을 선언하다" },
  { c: ["몰도바"], y: ymd(1991, 8, 27), what: "몰도바가 독립 선언" }, { c: ["아제르바이잔"], y: ymd(1991, 8, 30), what: "아제르바이잔이 독립 선언" },
  { c: ["아르메니아"], y: ymd(1991, 9, 21), what: "아르메니아가 독립을 선언하다" }, { c: ["카자흐스탄"], y: ymd(1991, 12, 16), what: "카자흐스탄이 독립을 선언하다" },
  { c: ["알바니아"], y: ymd(1992, 3, 22), what: "알바니아: 공산당이 선거에서 패배" },
];
export const FALL_PINS = [
  { name: "그단스크", y: ymd(1980, 8, 31), lon: 18.6, lat: 54.4, note: "자유노조 연대, 1980" }, { name: "베를린", y: ymd(1989, 11, 9), lon: 13.4, lat: 52.5, note: "장벽이 열리다" },
  { name: "프라하", y: ymd(1989, 11, 17), lon: 14.4, lat: 50.1, note: "벨벳 혁명" }, { name: "티미쇼아라", y: ymd(1989, 12, 16), lon: 21.2, lat: 45.75, note: "루마니아 봉기가 시작됨" },
  { name: "빌뉴스", y: ymd(1991, 1, 13), lon: 25.3, lat: 54.7, note: "소련군이 14명을 살해" }, { name: "모스크바", y: ymd(1991, 8, 19), lon: 37.6, lat: 55.75, note: "8월 쿠데타가 실패함" },
];
export const FALL_NOTES = [
  [FALL.y0, "고르바초프의 개혁, 폴란드의 파업"], [ymd(1989, 2, 6), "폴란드 원탁회의"], [ymd(1989, 9, 11), "헝가리가 오스트리아와의 국경을 개방"],
  [ymd(1989, 10, 9), "라이프치히에서 70,000명이 행진"], ...LEFT.map(l => [l.y, l.what]), [ymd(1990, 10, 3), "독일 통일"], [FALL.soviet, "소련이 해체되다"],
].sort((a, b) => a[0] - b[0]);
export const SUCCESSORS = 15;
export const SPLIT = { czsk: ymd(1993, 1, 1) };

// ---------- 9.8 votes for women (the europe map, 1900–1980) ----------
// the year of the law giving women the national vote. part: a first, limited vote (by age, education or property)
// before the equal one (Britain: women over 30 in 1918, equal 1928; Ireland, with Britain in 1918, equal in the Free
// State, 1922; Portugal: limited 1931, equal 1976). Russia's 1917 law held in Ukraine and Belarus, then Russian.
const V1 = (c, y, part = null) => ({ c: [].concat(c), y, part });
export const VOTE = [
  V1("핀란드", 1906), V1("노르웨이", 1913), V1("덴마크", 1915), V1(['Russia', "우크라이나", "벨라루스"], 1917), V1(["에스토니아", "라트비아", "리투아니아"], 1918),
  V1("폴란드", 1918), V1('Germany', 1918), V1("오스트리아", 1918), V1('United Kingdom', 1928, 1918), V1("아일랜드", 1922, 1918),
  V1("네덜란드", 1919), V1("스웨덴", 1919), V1(["체코", "슬로바키아"], 1920), V1('Spain', 1931), V1("튀르키예", 1934),
  V1("프랑스", 1944), V1("이탈리아", 1945), V1("벨기에", 1948), V1("그리스", 1952), V1("스위스", 1971), V1("포르투갈", 1976, 1931),
];
export const VOTES = { y0: 1900, y1: 1980 };
export const voteYear = yearClock(VOTES.y0, VOTES.y1, 0.03, 0.84, 0.92);
export const voteOf = c => VOTE.find(v => v.c.includes(c));
export const votedBy = y => VOTE.filter(v => v.y <= y + 1e-6).length;
export const voteNote = y => latest([...VOTE.map(v => [v.y, `${v.c[0]}${v.c.length > 1 ? " 외" : ''}: 평등한 참정권`]), ...VOTE.filter(v => v.part).map(v => [v.part, `${v.c[0]}: 제한적인 첫 투표`])].sort((a, b) => a[0] - b[0]), y, "전국 선거에서 투표하는 유럽 여성이 없음");
export const WOMEN = [
  { who: "마거릿 대처", what: "영국 총리", when: '1979–1990' },
  { who: "메리 로빈슨", what: "아일랜드 대통령", when: '1990–1997' },
  { who: "에디트 크레송", what: "프랑스 총리", when: '1991–1992' },
  { who: "앙겔라 메르켈", what: "독일 총리", when: '2005–2021' },
];

// ---------- 9.9 decolonization: Europe's colonies independent, 1945–1980 (the world map) ----------
// from: who ruled it in 1945 (uk Britain, fr France, nl the Netherlands, be Belgium, pt Portugal, it Italy, es
// Spain); how: 'neg' by negotiation (often after mass protest), 'arm' by armed struggle. part splits a country's tiles.
export const RULER = { uk: "영국", fr: "프랑스", nl: "네덜란드", be: "벨기에", pt: "포르투갈", it: "이탈리아", es: 'Spain' };
const I = (c, y, from, how = 'neg', o = {}) => ({ c, y, from, how, ...o });
export const INDEP = [
  I("요르단", 1946, 'uk'), I("시리아", 1946, 'fr'), I("인도", 1947, 'uk'), I("파키스탄", 1947, 'uk'), I("방글라데시", 1947, 'uk', 'neg', { note: "동파키스탄으로서" }),
  I("미얀마", 1948, 'uk'), I("스리랑카", 1948, 'uk'), I("인도네시아", 1949, 'nl', 'arm'), I("리비아", 1951, 'it'), I("캄보디아", 1953, 'fr'), I("라오스", 1953, 'fr'),
  I("베트남", 1954, 'fr', 'arm'), I("수단", 1956, 'uk'), I("남수단", 1956, 'uk'), I("모로코", 1956, 'fr'), I("튀니지", 1956, 'fr'), I("가나", 1957, 'uk'),
  I("말레이시아", 1957, 'uk'), I("기니", 1958, 'fr'),
  ...["카메룬", "토고", "마다가스카르", "베냉", "니제르", "부르키나파소", "코트디부아르", "차드", "중앙아프리카 공화국", "콩고", "가봉", "세네갈", "말리", "모리타니"].map(c => I(c, 1960, 'fr')),
  I("콩고민주공화국", 1960, 'be'), I("소말리아", 1960, 'it'), I("소말릴란드", 1960, 'uk'), I('Nigeria', 1960, 'uk'), I("시에라리온", 1961, 'uk'), I("탄자니아", 1961, 'uk'),
  I("알제리", 1962, 'fr', 'arm'), I("우간다", 1962, 'uk'), I("부룬디", 1962, 'be'), I("케냐", 1963, 'uk'), I("말라위", 1964, 'uk'), I("잠비아", 1964, 'uk'), I("감비아", 1965, 'uk'),
  I("보츠와나", 1966, 'uk'), I("레소토", 1966, 'uk'), I("가이아나", 1966, 'uk'), I("예멘", 1967, 'uk', 'arm', { part: ([lo]) => lo >= 45.5, note: "남예멘(아덴)" }),
  I("적도 기니", 1968, 'es'), I('eSwatini', 1968, 'uk'), I("카타르", 1971, 'uk'), I("아랍에미리트", 1971, 'uk'),
  I('Guinea-Bissau', 1974, 'pt', 'arm'), I("앙골라", 1975, 'pt', 'arm'), I("모잠비크", 1975, 'pt', 'arm'), I("수리남", 1975, 'nl'), I("지부티", 1977, 'fr'), I("솔로몬 제도", 1978, 'uk'),
  I("짐바브웨", 1980, 'uk', 'arm', { note: "백인 소수 정권 로디지아의 전쟁 이후" }),
];
export const indepOf = (c, ll) => INDEP.find(e => e.c === c && (!e.part || e.part(ll)));
export const DECOL = { y0: 1945, y1: 1981 };
export const decolYear = yearClock(DECOL.y0, DECOL.y1, 0.04, 0.82, 0.9);
// states independent by y among those drawn (Bangladesh and South Sudan count with Pakistan and Sudan; Somaliland with Somalia)
const MERGED = { Bangladesh: "파키스탄", 'S. Sudan': "수단", Somaliland: "소말리아" };
export const newStates = (y, list = INDEP) => new Set(list.filter(e => e.y <= y + 1e-6).map(e => MERGED[e.c] || e.c)).size;
export const DECOL_NOTES = [
  [1945, "영토가 가장 넓었던 제국들, 전쟁으로 지쳐 버린 지배자들"], [1947, "인도와 파키스탄 독립"], [1949, "인도네시아가 네덜란드와의 전쟁에서 승리"],
  [1954, "프랑스가 디엔비엔푸에서 패배, 알제리 전쟁 시작"], [1956, "수에즈: 영국과 프랑스가 철수하도록 강요받음"], [1957, "가나, 사하라 이남 아프리카 최초의 독립국"],
  [1960, "“아프리카의 해”"], [1962, "알제리가 프랑스와의 전쟁에서 승리하다"], [1967, "영국이 아덴에서 철수"], [1971, "영국이 걸프 지역에서 철수하다"],
  [1975, "포르투갈 제국의 종말: 앙골라, 모잠비크"], [1980, "짐바브웨"],
];
export const ALGERIA = { from: 1954, to: 1962, evian: ymd(1962, 3, 18), pieds: "약 800,000명", settlers: "약 백만 명" };   // pieds-noirs who left for France, 1962 (estimates vary)
export const SUEZ = { y: 1956, nationalized: ymd(1956, 7, 26) };

// ---------- 9.10 the European Union, member by member (the europe map, 1950–2025) ----------
// members by the year they joined (the six of 1952 founded the Coal and Steel Community, then the EEC, 1958). Off the
// map: Luxembourg (1952) and Malta (2004). East Germany joined with Germany's reunification (1990). The UK left on 31
// January 2020.
export const EU = [
  { y: 1952, c: ["프랑스", 'Germany', "이탈리아", "벨기에", "네덜란드"], off: ["룩셈부르크"], part: { Germany: ll => !eastG(ll) }, what: "여섯 나라가 석탄철강공동체를 창설" },
  { y: 1973, c: ['United Kingdom', "아일랜드", "덴마크"], what: "영국, 아일랜드, 덴마크 가입" }, { y: 1981, c: ["그리스"], what: "그리스 가입" },
  { y: 1986, c: ['Spain', "포르투갈"], what: "스페인과 포르투갈 가입" }, { y: ymd(1990, 10, 3), c: ['Germany'], part: { Germany: eastG }, what: "동독이 통일을 통해 가입", noCount: true },
  { y: 1995, c: ["오스트리아", "핀란드", "스웨덴"], what: "오스트리아, 핀란드, 스웨덴 가입" },
  { y: ymd(2004, 5, 1), c: ["폴란드", "체코", "슬로바키아", "헝가리", "슬로베니아", "에스토니아", "라트비아", "리투아니아", "키프로스"], off: ["몰타"], what: "열 나라가 가입, 그중 여덟 나라는 과거 공산 국가" },
  { y: 2007, c: ["루마니아", "불가리아"], what: "루마니아와 불가리아 가입" }, { y: ymd(2013, 7, 1), c: ["크로아티아"], what: "크로아티아 가입" },
];
export const BREXIT = { vote: ymd(2016, 6, 23), leave: 51.9, left: ymd(2020, 1, 31) };
export const euOf = (c, ll) => EU.find(e => e.c.includes(c) && (!e.part || !e.part[c] || e.part[c](ll)));
export const members = y => EU.filter(e => e.y <= y + 1e-6 && !e.noCount).reduce((a, e) => a + e.c.length + (e.off || []).length, 0) - (y >= BREXIT.left ? 1 : 0);
export const EUC = { y0: 1950, y1: 2025 };
export const euYear = yearClock(EUC.y0, EUC.y1, 0.03, 0.84, 0.92);
export const EU_NOTES = [
  [EUC.y0, "쉬망 선언, 1950년 5월 9일"], ...EU.map(e => [e.y, e.what]), [ymd(1957, 3, 25), "로마 조약: 공동 시장"], [ymd(1993, 11, 1), "마스트리히트 조약: 유럽 연합"],
  [1995, "솅겐 지역이 국경을 개방"], [1999, "유로, 은행용(동전과 지폐는 2002)"], [BREXIT.vote, `영국이 탈퇴에 투표, ${BREXIT.leave}%`], [BREXIT.left, "영국 탈퇴"],
].sort((a, b) => a[0] - b[0]);
export const EU_TABLE = [[1952, 6], [1973, 9], [1981, 10], [1986, 12], [1995, 15], [2004, 25], [2007, 27], [2013, 28], [2020, 27]];   // [year, members after it]

// ---------- 9.11 migration into Europe (routes on the europe map) ----------
// red: the labour migration of the boom, 1950s–1973; blue: the asylum route of 2015 through Turkey and the Balkans
export const ROUTES = [
  { key: 'tr', pal: 'red', name: "튀르키예에서 서독으로(1961년 협정)", pts: [[29.0, 41.0], [26.5, 41.7], [23.3, 42.7], [20.5, 44.8], [16.0, 45.8], [14.5, 46.05], [11.6, 48.1], [8.7, 50.1], [6.96, 50.94]] },
  { key: 'dz', pal: 'red', name: "알제리에서 프랑스로", pts: [[3.05, 36.75], [4.2, 39.5], [5.4, 43.3], [4.8, 45.75], [3.5, 47.3], [2.35, 48.85]] },
  { key: 'ma', pal: 'red', name: "모로코에서 프랑스, 벨기에, 네덜란드로", pts: [[-5.8, 35.8], [-4.4, 38.2], [-3.7, 40.4], [-2.0, 43.2], [-0.6, 44.8], [1.0, 47.0], [2.35, 48.85], [4.35, 50.85], [4.9, 52.37]] },
  { key: 'pt', pal: 'red', name: "포르투갈에서 프랑스로", pts: [[-9.1, 38.7], [-8.0, 40.2], [-5.7, 41.0], [-3.7, 42.3], [-1.5, 43.4], [0.3, 46.6], [2.35, 48.85]] },
  { key: 'it', pal: 'red', name: "이탈리아 남부에서 스위스와 서독으로", pts: [[15.6, 38.2], [16.2, 39.5], [14.25, 40.85], [12.5, 41.9], [11.25, 43.77], [9.2, 45.47], [8.55, 47.37], [9.18, 48.78]] },
  { key: 'ca', pal: 'red', name: "카리브해에서 영국으로(1948년부터)", pts: [[-12.0, 47.5], [-8.0, 49.0], [-4.0, 50.0], [-1.5, 50.6], [0.37, 51.46]] },
  { key: 'sy', pal: 'blue', name: "시리아에서 발칸 경로를 거쳐 독일로, 2015", pts: [[37.2, 36.2], [33.0, 37.8], [29.5, 38.6], [27.2, 38.4], [26.4, 39.1], [23.6, 37.95], [22.9, 40.64], [21.43, 42.0], [20.46, 44.8], [19.04, 47.5], [16.37, 48.21], [13.0, 47.8], [11.58, 48.14]] },
];
export const MIG = { run: RUN, cross: 6 };   // each walker crosses its route in 6 s (6 divides the run)
// the eras of the scene's loop: the labour migration fills the first half, the asylum route the second
export const migEra = c => frac(c / RUN) < 0.5 ? 'boom' : 'asylum';
export const migW = c => { const u = frac(c / RUN); return { boom: smooth(0, 0.06, u) * (1 - smooth(0.44, 0.5, u)), asylum: smooth(0.5, 0.56, u) * (1 - smooth(0.94, 1, u)) }; };
export const RECRUIT = [["이탈리아", 1955], ['Spain', 1960], ["그리스", 1960], ["튀르키예", 1961], ["모로코", 1963], ["포르투갈", 1964], ["튀니지", 1965], ["유고슬라비아", 1968]];   // West Germany's recruitment agreements
export const GUEST = { stop: ymd(1973, 11, 23), workers: 2.6 };   // the recruitment stop; about 2.6 million foreign workers in West Germany in 1973
export const WINDRUSH = { y: ymd(1948, 6, 22), passengers: 1027 };   // The National Archives: 1,027 passengers, most from the Caribbean
export const ASYLUM = { y: 2015, eu: 1255600, de: 441800, deArrivals: 890000 };   // Eurostat first-time asylum applicants, EU 2015 and Germany; about 890,000 arrivals registered in Germany
export const RIGHT = [
  { party: "국민전선(프랑스)", founded: 1972, mark: "장마리 르펜이 대통령 선거 결선에 오름, 2002" },
  { party: "자유당(오스트리아)", founded: 1956, mark: "외르크 하이더의 영향력 아래 정부에 참여, 2000" },
];

// ---------- 9.12 medicine: life expectancy at birth, France and Russia (graph paper) ----------
// years (Riley 2005 to 1950, then the UN World Population Prospects 2024; via Our World in Data). Russia's dip after
// 1990 is the collapse of the Soviet economy and health care.
export const LIFE = {
  fr: [[1900, 45.1], [1913, 51.4], [1920, 51.8], [1938, 58.9], [1950, 66.4], [1960, 70.4], [1970, 72.1], [1980, 74.2], [1990, 76.8], [2000, 79.0], [2010, 81.4], [2019, 82.7], [2023, 83.3]],
  ru: [[1900, 30.5], [1920, 20.5], [1938, 41.4], [1950, 55.5], [1960, 68.3], [1970, 68.7], [1980, 67.5], [1990, 69.3], [2000, 65.0], [2010, 68.2], [2019, 73.1], [2023, 73.2]],
};
export const lifeAt = (k, y) => interp(LIFE[k], y);
export const LIFEC = { y0: 1900, y1: 2023 };
export const lifeYear = yearClock(LIFEC.y0, LIFEC.y1, 0.03, 0.84, 0.92);
export const MED = [
  [1928, 'penicillin', "알렉산더 플레밍이 페니실린을 발견(1940년대부터 대량 생산)"], [1948, 'NHS', "영국 국민보건서비스: 모두를 위한 무상 진료"],
  [1961, "피임약", "서독과 영국에서 경구 피임약 판매"], [1967, "낙태법", "영국의 낙태법, 프랑스가 피임을 허용"],
  [1978, 'IVF', "체외 수정으로 임신된 최초의 아기 루이즈 브라운이 영국에서 태어남"], [1996, "돌리", "양 돌리, 성체 세포로 복제된 최초의 포유류"],
  [2003, 'genome', "인간 게놈 해독"],
];
export const IVF = { y: ymd(1978, 7, 25) };
export const LAWS = [   // abortion made legal (on broad grounds)
  ["영국(북아일랜드 제외)", 1967], ["프랑스(베유 법)", 1975], ["서독", 1976], ["이탈리아", 1978], ["아일랜드(국민 투표)", 2018],
];

// ---------- 9.13 globalization: the technologies of connection, and the response (a strip, 1920–2020) ----------
// k: tc communications technology (red), us American goods and culture (dark), gr the Greens and the critics (blue)
export const TECH = { from: 1920, to: 2020, step: 10 };
export const techYear = yearClock(TECH.from, TECH.to, 0.03, 0.86, 0.92);
export const TECH_EVENTS = [
  { y: 1922, k: 'tc', short: "BBC 라디오", text: "영국 방송 회사가 방송을 시작" },
  { y: 1936, k: 'tc', short: "BBC 텔레비전", text: "BBC가 정규 텔레비전 방송을 시작" },
  { y: 1950, k: 'us', short: 'Coca-Cola', text: "코카콜라가 확장하자 프랑스 비평가들이 “코카콜라 식민화”를 공격" },
  { y: 1956, k: 'tc', short: "유로비전", text: "서유럽 전역에 방송된 첫 유로비전 송 콘테스트" },
  { y: 1962, k: 'tc', short: "텔스타", text: "위성을 통한 최초의 대서양 횡단 텔레비전 생중계" },
  { y: 1972, k: 'gr', short: "성장의 한계", text: "로마 클럽의 보고서가 지구 자원의 고갈을 경고" },
  { y: 1983, k: 'gr', short: "녹색당", text: "서독 녹색당이 연방 의회에 진출(5.6%, 27석)" },
  { y: 1989, k: 'tc', short: "웹", text: "팀 버너스리가 CERN에서 월드 와이드 웹을 제안" },
  { y: 1990, k: 'us', short: "모스크바의 맥도날드", text: "모스크바에 맥도날드 개점" },
  { y: 1991, k: 'tc', short: 'GSM', text: "핀란드에서 최초의 GSM 휴대 전화 통화" },
  { y: 1992, k: 'us', short: "유로 디즈니", text: "파리 교외에 유로 디즈니 개장" },
  { y: 1995, k: 'tc', short: 'WTO', text: "세계무역기구가 GATT를 대체" },
  { y: 1997, k: 'gr', short: "교토", text: "온실가스에 관한 교토 의정서" },
  { y: 1999, k: 'gr', short: "미요", text: "프랑스 농민들이 미요의 맥도날드를 해체" },
  { y: 2007, k: 'tc', short: 'smartphone', text: "스마트폰: 모든 주머니 속의 인터넷" },
  { y: 2015, k: 'gr', short: "파리", text: "파리 기후 협정" },
];
export const techAt = y => { let e = null; for (const v of TECH_EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const GREENS = { y: 1983, share: 5.6, seats: 27, government: 1998 };

// ---------- 9.14 births: the baby boom and after (total fertility rate, children per woman) ----------
// UN World Population Prospects 2024, via Our World in Data (rounded to two places). Replacement is about 2.1.
export const TFR = {
  fr: [[1950, 2.97], [1955, 2.70], [1960, 2.74], [1964, 2.88], [1970, 2.48], [1975, 1.94], [1980, 1.95], [1985, 1.82], [1990, 1.78], [1995, 1.72], [2000, 1.88], [2005, 1.92], [2010, 2.02], [2015, 1.93], [2020, 1.79], [2023, 1.64]],
  it: [[1950, 2.52], [1955, 2.34], [1960, 2.38], [1964, 2.66], [1970, 2.40], [1975, 2.18], [1980, 1.65], [1985, 1.42], [1990, 1.33], [1995, 1.19], [2000, 1.25], [2005, 1.33], [2010, 1.44], [2015, 1.34], [2020, 1.24], [2023, 1.20]],
  de: [[1950, 2.19], [1955, 2.16], [1960, 2.38], [1964, 2.53], [1970, 2.02], [1975, 1.48], [1980, 1.56], [1985, 1.38], [1990, 1.46], [1995, 1.26], [2000, 1.39], [2005, 1.34], [2010, 1.40], [2015, 1.50], [2020, 1.53], [2023, 1.44]],
};
export const tfrAt = (k, y) => interp(TFR[k], y);
export const REPLACE = 2.1;
export const ROMANIA = { y0: 1966, tfr0: 1.87, tfr1: 3.59, decree: ymd(1966, 10, 1) };   // Decree 770 bans abortion; the rate nearly doubles in 1967
export const BIRTHS = { y0: 1950, y1: 2023 };
export const birthYear = yearClock(BIRTHS.y0, BIRTHS.y1, 0.03, 0.84, 0.92);
export const ARTS = [
  { k: "시각 예술", items: "입체주의(피카소, 브라크, 1907년부터), 미래주의(1909), 다다이즘(취리히, 1916), 초현실주의(1924), 추상 표현주의, 팝 아트" },
  { k: 'architecture', items: "바우하우스(바이마르, 1919), 모더니즘(르 코르뷔지에), 포스트모더니즘" },
  { k: 'music', items: "스트라빈스키의 봄의 제전(파리, 1913), 쇤베르크의 12음 기법, 리하르트 슈트라우스" },
  { k: 'writers', items: "카프카, 조이스(율리시스, 1922), 울프, 레마르크(서부 전선 이상 없다, 1929), 사르트르" },
];
export const VATICAN2 = { a: ymd(1962, 10, 11), b: ymd(1965, 12, 8) };
export const JP2 = { elected: ymd(1978, 10, 16), poland: 1979 };

// ---------- 9.15 the unit on one strip, 1914–2025 ----------
// k: cw the Cold War and the division (blue), eu integration and the new Europe (red), so society and culture (dark)
export const TIME = { from: 1910, to: 2030, step: 10 };
export const timeYear = yearClock(TIME.from, TIME.to, 0.03, 0.86, 0.92);
export const EVENTS = [
  { y: 1917, k: 'cw', short: "혁명", text: "볼셰비키가 러시아에서 권력을 잡다" },
  { y: 1945, k: 'cw', short: "얄타", text: "얄타. 군대가 만난 곳에서 갈라진 유럽" },
  { y: 1948, k: 'eu', short: "마셜", text: "마셜 플랜 시작" },
  { y: 1949, k: 'cw', short: 'NATO', text: "NATO, 두 독일 국가" },
  { y: 1949, k: 'so', short: "제2의 성", text: "보부아르의 제2의 성" },
  { y: 1956, k: 'cw', short: "헝가리", text: "헝가리 봉기가 진압됨" },
  { y: 1957, k: 'eu', short: "로마", text: "로마 조약" },
  { y: 1961, k: 'cw', short: "벽", text: "베를린 장벽" },
  { y: 1962, k: 'so', short: "제2차 바티칸 공의회", text: "제2차 바티칸 공의회 개막" },
  { y: 1962, k: 'eu', short: "알제리", text: "알제리 독립" },
  { y: 1968, k: 'so', short: '1968', text: "파리의 1968년 5월, 프라하의 봄" },
  { y: 1973, k: 'eu', short: "석유 파동", text: "석유 파동으로 호황이 끝남" },
  { y: 1979, k: 'so', short: "대처", text: "영국 최초의 여성 총리 대처" },
  { y: 1989, k: 'cw', short: '1989', text: "동유럽에서 공산 통치가 끝남" },
  { y: 1991, k: 'cw', short: "소련 해체", text: "소련 해체, 유고슬라비아 전쟁" },
  { y: 1993, k: 'eu', short: "마스트리히트", text: "유럽 연합" },
  { y: 2004, k: 'eu', short: "확대", text: "열 개 신규 회원국, 그중 여덟은 과거 공산 국가" },
  { y: 2015, k: 'so', short: "망명", text: "백만 명이 넘는 망명 신청자" },
  { y: 2020, k: 'eu', short: "브렉시트", text: "영국이 EU를 떠남" },
  { y: 2022, k: 'cw', short: "우크라이나", text: "러시아가 우크라이나를 침공" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1914, b: 1918, k: 'ink', name: "제1차 세계 대전" }, { a: 1939, b: 1945, k: 'ink', name: "제2차 세계 대전" },
  { a: 1947, b: 1991, k: 'cw', name: "냉전" }, { a: 1950, b: 1973, k: 'so', name: "호황" }, { a: 1993, b: 2025, k: 'eu', name: "유럽 연합" },
];
export const UKRAINE = { crimea: 2014, invasion: ymd(2022, 2, 24) };
