// Movements and Debates, 1940s–2000s (AP African American Studies, Unit 4): every date, number and name the pages,
// plates, readouts and questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run
// (30 s). Sources are noted line by line; numbers marked "CED" are the course framework's own (AP African American
// Studies CED, effective Fall 2024, Unit 4), checked 2026-11-13.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const RUN = 30;
export const PERIOD = { from: 1940, to: 2000 };

// ---------- 4.1–4.2 the diaspora and decolonization (Britannica, country by country; CED EK 4.2.C.2: "In 1960, also
// known as the 'Year of Africa,' 17 African nations declared their independence") ----------
export const WORLD = { from: 1930, to: 1990 };
export const worldYear = c => WORLD.from + (WORLD.to - WORLD.from) * arc(frac(c / RUN), 0.04, 0.82, 0.92);
// independence from European rule (names as the map's data spells them). Somaliland joined Somalia in 1960.
export const INDEPENDENCE = {
  Libya: 1951, Sudan: 1956, Morocco: 1956, Tunisia: 1956, Ghana: 1957, Guinea: 1958,
  Cameroon: 1960, Togo: 1960, Madagascar: 1960, 'Dem. Rep. Congo': 1960, Somalia: 1960, Benin: 1960, Niger: 1960,
  'Burkina Faso': 1960, "Côte d'Ivoire": 1960, Chad: 1960, 'Central African Rep.': 1960, Congo: 1960, Gabon: 1960,
  Senegal: 1960, Mali: 1960, Nigeria: 1960, Mauritania: 1960,
  'Sierra Leone': 1961, Tanzania: 1961, Algeria: 1962, Uganda: 1962, Rwanda: 1962, Burundi: 1962, Jamaica: 1962,
  Kenya: 1963, Malawi: 1964, Zambia: 1964, Gambia: 1965, Botswana: 1966, Guyana: 1966, 'Eq. Guinea': 1968,
  Bahamas: 1973, 'Guinea-Bissau': 1974, Angola: 1975, Mozambique: 1975, Suriname: 1975, Djibouti: 1977,
  Zimbabwe: 1980, Namibia: 1990,
};
export const YEAR_OF_AFRICA = 1960;
export const yearOfAfrica = () => Object.entries(INDEPENDENCE).filter(([k, y]) => y === YEAR_OF_AFRICA).map(([k]) => k);
export const independentBy = y => Object.values(INDEPENDENCE).filter(v => v <= y).length;
// Black states independent long before: Haiti (1804), Liberia (1847), Ethiopia (never colonized; occupied by Italy 1936–1941)
export const OLD_STATES = { Haiti: 1804, Liberia: 1847, Ethiopia: "식민지가 된 적 없음" };
// the hubs and the links between them. y: the year a link is drawn (Hughes in Havana, 1930; Paris, the Négritude
// journal L’Étudiant noir, 1935; Ghana's independence, 1957; Joe Louis's delegation to Havana, 1960; the Accra petition, 1963)
// King to Nixon in Accra (“where we are seeking the same kind of freedom…”), source: https://kinginstitute.stanford.edu/ghana-trip
export const HUBS = [
  { key: 'harlem', name: "Harlem", note: "뉴 니그로 운동", lon: -73.94, lat: 40.81 },
  { key: 'paris', name: "파리", note: "Négritude", lon: 2.35, lat: 48.86 },
  { key: 'havana', name: "아바나", note: "Negrismo", lon: -82.37, lat: 23.11 },
  { key: 'martinique', name: "마르티니크", note: "Aimé Césaire", lon: -61.0, lat: 14.6 },
  { key: 'dakar', name: "다카르", note: "Léopold Senghor", lon: -17.45, lat: 14.7 },
  { key: 'accra', name: "아크라", note: "가나, 1957년 독립", lon: -0.19, lat: 5.6 },
];
export const LINKS = [
  { a: 'harlem', b: 'havana', y: 1930, what: "랭스턴 휴스가 아바나를 방문해 니콜라스 기옌을 만난다" },
  { a: 'harlem', b: 'paris', y: 1935, what: "파리: 세제르, 상고르, 다마스가 L’Étudiant noir를 창간한다; 뉴 니그로 작가들이 이 도시에 모인다" },
  { a: 'paris', b: 'martinique', y: 1939, what: "세제르의 Notebook of a Return to the Native Land" },
  { a: 'paris', b: 'dakar', y: 1948, what: "상고르가 엮은, 프랑스어로 쓴 새로운 흑인과 마다가스카르 시 선집" },
  { a: 'harlem', b: 'accra', y: 1957, what: "가나의 독립: 킹, 듀보이스, 머리, 앤절로 등이 방문한다" },
];
export const linkNow = y => { let l = null; for (const v of LINKS) if (v.y <= y) l = v; return l; };
export const DISCOURSE = 1955;           // Césaire, Discourse on Colonialism (CED source)
export const GHANA = 1957;

// ---------- 4.3 the Double V campaign and the G.I. Bill ----------
export const WAR = {
  served: "2백만+",          // CED EK 4.3.A.1: over two million registered for the draft or enlisted
  veterans: 1.2,                 // millions of Black veterans (CED EK 4.3.C.1)
  letter: 1942,                  // James G. Thompson's letter, Pittsburgh Courier, 31 January 1942 (CED)
  giBill: 1944, bn6888: 855,     // the 6888th Central Postal Directory Battalion: 855 women (US Army; CED: "over 800")
};
// VA-guaranteed home, business and farm loans in 13 Mississippi cities in 1947: 3,229, of which 2 went to Black
// veterans. An Ebony magazine survey (1947), cited in Ira Katznelson, When Affirmative Action Was White (2005), p. 140.
// source: https://news.vanderbilt.edu/2012/12/20/democracys-proving-ground/ (Ebony, 1947: 2 of 3,229 loans in 13 Mississippi cities)
export const LOANS = { total: 3229, black: 2, year: 1947, cities: 13 };
export const LOAN_COLS = 57;                                   // the wall: 57 × 57 = 3,249 places, 3,229 filled
export const loansShown = c => Math.round(LOANS.total * arc(frac(c / RUN), 0.04, 0.7, 0.92));
export const PLANE = 10;                                       // s per lap of the Tuskegee trainer: three a run

// ---------- 4.4 segregation and Brown v. Board of Education (Britannica; National Archives; NPS Little Rock) ----------
export const BROWN = { from: 1890, to: 1970 };
export const brownYear = c => BROWN.from + (BROWN.to - BROWN.from) * arc(frac(c / RUN), 0.03, 0.85, 0.92);
export const LAW = [
  { y: 1896, short: "Plessy v. Ferguson", side: 'seg', text: "연방 대법원이 “separate but equal”(분리하되 평등)을 인정한다" },
  { y: 1909, short: "NAACP 창립", side: 'cr', text: "NAACP가 창립된다. 이 단체의 변호사들은 법정에서 인종 분리에 맞서게 된다" },
  { y: 1938, short: "Gaines", side: 'cr', text: "미주리주 대 게인스: 주는 흑인 학생을 로스쿨에 받아들이거나 동등한 로스쿨을 세워야 한다" },
  { y: 1947, short: "인형 실험", side: 'cr', text: "고든 파크스가 할렘에서 클라크 부부의 인형 실험을 사진으로 남긴다" },
  { y: 1950, short: "Sweatt v. Painter", side: 'cr', text: "텍사스주의 흑인 학생 전용 로스쿨이 불평등하다는 판결을 받는다" },
  { y: 1954, short: "Brown v. Board", side: 'cr', text: "브라운 대 교육위원회: 학교 인종 분리는 수정헌법 제14조를 위반한다" },
  { y: 1956, short: "남부 선언", side: 'seg', text: "남부 선언: 연방 의회 의원 101명이 브라운 판결에 저항하겠다고 서약한다" },
  { y: 1957, short: 'Little Rock Nine', side: 'cr', text: "리틀록 나인이 연방군의 보호를 받으며 센트럴 고등학교에 들어간다" },
  { y: 1959, short: "폐쇄된 학교들", side: 'seg', text: "버지니아주 프린스에드워드 카운티가 통합하느니 공립학교를 닫는다 (1964년까지)" },
  { y: 1960, short: "Ruby Bridges", side: 'cr', text: "루비 브리지스가 뉴올리언스의 윌리엄 프란츠 초등학교를 통합한다" },
  { y: 1964, short: "민권법", side: 'cr', text: "민권법이 공공시설에서의 인종 분리를 금지한다" },
];
export const lawAt = y => { let e = null; for (const v of LAW) if (v.y <= y + 1e-6) e = v; return e; };
export const PLESSY = 1896, BROWN_Y = 1954, LITTLE_ROCK = 9;

// ---------- 4.5 redlining (HOLC maps, 1935–1940; "Mapping Inequality", University of Richmond) ----------
export const GRADES = [
  { g: 'A', name: "최고", pal: 'blue', h: 0.9 },
  { g: 'B', name: "여전히 선호됨", pal: 'blue', h: 0.55 },
  { g: 'C', name: "확실히 쇠퇴 중", pal: 'dark', h: 0.3 },
  { g: 'D', name: "위험", pal: 'red', h: 0.08 },
];
export const HOLC = { maps: '1935–1940', philadelphia: 1937, fhaManual: 1938, fairHousing: 1968, raisin: 1959 };
// a schematic city, 8 × 8 blocks: the core by the river and rail graded D, the rings out to A on the edge
export const CITY = 8;
export const gradeOf = (i, j) => { const d = Math.hypot(i - 1.5, j - 3.5); return d < 2.3 ? 3 : d < 4.1 ? 2 : d < 5.6 ? 1 : 0; };
export const cityU = c => frac(c / RUN);
export const equity = (g, u) => 1 + [0.9, 0.55, 0.15, 0][g] * smooth(0.3, 0.85, u) * (1 - smooth(0.92, 1, u));   // values grow where loans flow

// ---------- 4.6 the major civil rights organizations (CED source notes; King Center, SNCC Digital Gateway) ----------
export const ORGS = { from: 1940, to: 1970 };
export const orgYear = c => ORGS.from + (ORGS.to - ORGS.from) * arc(frac(c / RUN), 0.03, 0.85, 0.92);
export const BIG4 = [
  { key: 'naacp', name: "NAACP", y: 1909, how: "소송과 로비 (브라운, 1954년); 지역 지부" },
  { key: 'core', name: "CORE", y: 1942, how: "비폭력 직접 행동, 자유 승차(1961)" },
  { key: 'sclc', name: "SCLC", y: 1957, how: "흑인 교회, 킹, 버밍햄(1963), 셀마(1965)" },
  { key: 'sncc', name: "SNCC", y: 1960, how: "학생, 연좌 농성, 유권자 등록, 자유의 여름(1964)" },
];
export const CR_EVENTS = [
  { y: 1955, short: "몽고메리 버스 보이콧" }, { y: 1960, short: 'sit-ins' }, { y: 1961, short: "프리덤 라이드" },
  { y: 1963, short: "버밍햄; 워싱턴 행진" }, { y: 1964, short: "프리덤 서머; 민권법" }, { y: 1965, short: "셀마; 투표권법" },
];
export const MARCH = { y: 1963, crowd: 250000 };   // CED: over 250,000 participants
export const FREEDOM_SCHOOLS = 41;                 // CED EK 4.6.B.3
// Black voter registration, % of voting-age Black residents, before (March 1965) and after (1967) the Voting Rights Act.
// US Commission on Civil Rights, Political Participation (1968), as tabled by the Department of Justice ("Introduction
// to Federal Voting Rights Laws: The Effect of the Voting Rights Act", justice.gov).
// source: US Commission on Civil Rights, Political Participation (1968), Appendix VII (checked against the scan): https://www.crmvet.org/docs/ccr_voting_south_6805.pdf
export const REG = [
  { st: 'Ala.', name: "앨라배마", before: 19.3, after: 51.6 },
  { st: 'Ga.', name: "조지아", before: 27.4, after: 52.6 },
  { st: 'La.', name: "루이지애나", before: 31.6, after: 58.9 },
  { st: 'Miss.', name: "미시시피", before: 6.7, after: 59.8 },
  { st: 'N.C.', name: "노스캐롤라이나", before: 46.8, after: 51.3 },
  { st: 'S.C.', name: "사우스캐롤라이나", before: 37.3, after: 51.2 },
  { st: 'Va.', name: "버지니아", before: 38.3, after: 55.6 },
];
export const VRA = 1965;

// ---------- 4.7 Black women's leadership and grassroots organizing ----------
export const WOMEN = { snccFounded: 1960, heightYears: 40, boycott: 1964, boycotters: 464000, cambridge: 1963 };   // CED EK 4.7.A–B
export const BOYCOTT_PER = 1000;                    // one figure per 1,000 students
export const boycottShown = c => Math.round(WOMEN.boycotters / BOYCOTT_PER * arc(frac(c / RUN), 0.05, 0.6, 0.92));
export const NET = { n: 8, pulse: 5 };              // eight organizers; a message every 5 s (six a run)

// ---------- 4.8 the arts, music and the politics of freedom (CED 4.8) ----------
export const SONGS = { littleRock: 1957, guillen: 1958, mingus: 1960, overcome: 1966, call: 3 };   // call and response: a phrase every 3 s (ten a run)
export const callU = c => frac(c / SONGS.call);
export const MARCHERS = 14, LAP = 15;                // marchers on a loop: two laps a run

// ---------- 4.9–4.12 Black Power (CED 4.9–4.12) ----------
export const POWER = { noi: 1930, elijah: 1934, ballot: 1964, malcolmDies: 1965, panthers: 1966, kwanzaa: 1966, bam: [1965, 1975], catlett: 1969, afrocentricity: '1970s' };
export const ROWS = [
  { key: 'goal', name: 'goal', cr: "통합과 평등한 권리", bp: "자결과 흑인이 운영하는 기관" },
  { key: 'method', name: 'method', cr: "비폭력 직접 행동", bp: "법이 보호하지 않는 곳에서의 자위" },
  { key: 'programs', name: 'programs', cr: "유권자 등록, 소송, 연방법", bp: "생존 프로그램: 무료 아침 식사, 진료소, 법률 지원" },
  { key: 'culture', name: 'culture', cr: "흑인 교회의 자유의 노래", bp: "블랙 이즈 뷰티풀, 블랙 아츠 운동" },
];
export const rowU = (c, i) => { const u = frac(c / RUN); return smooth(0.03 + 0.14 * i, 0.12 + 0.14 * i, u) * (1 - smooth(0.92, 0.99, u)); };
export const rowNow = c => { const u = frac(c / RUN); let k = 0; ROWS.forEach((r, i) => { if (u >= 0.03 + 0.14 * i) k = i; }); return ROWS[k]; };

// ---------- 4.13–4.14 Black feminism and interlocking systems (CED 4.13–4.14) ----------
export const AXES = [{ key: 'race', name: 'race' }, { key: 'gender', name: 'gender' }, { key: 'class', name: 'class' }];
export const TERMS = [
  { y: 1977, what: "콤바히 강 공동체 성명" }, { y: 1983, what: "Alice Walker: “womanist”" },
  { y: 1989, what: "킴벌리 크렌쇼: “intersectionality”(교차성)" }, { y: 1990, what: "퍼트리샤 힐 콜린스: “interlocking systems of oppression”(맞물린 억압 체계)" },
];
export const COMBAHEE = { raid: 1863, freed: 700 };   // Tubman's Combahee River raid freed over 700 (CED EK 4.13.A.2)
export const BROOKS = { pulitzer: 1950, maud: 1953 };
export const meet = c => arc(frac(c / RUN), 0.06, 0.45, 0.88);   // how far the three discs have slid together

// ---------- 4.15–4.16 economic growth, representation, diversity (all from the CED, which cites the Federal
// Reserve's Survey of Consumer Finances 2016, the Joint Center for Political and Economic Studies, Pew Research Center 2021) ----------
export const WEALTH = { y: 2016, black: 17150, white: 171000 };
// source: CED EK 4.15.B.2, https://apcentral.collegeboard.org/media/pdf/ap-african-american-studies-course-and-exam-description.pdf
export const OFFICIALS = [[1970, 1500], [2006, 9000]];          // "about 1,500 to 9,000", a sixfold increase
export const OFFICIALS_FOLD = OFFICIALS[1][1] / OFFICIALS[0][1];
export const BIGGEST_YEAR = 1971;
export const DEGREE = { y: 2019, pct: 23 };
export const POP = { from: 2000, to: 2019, growth: 30, millions: 47, share: 14 };
export const FAITH = { protestant: 66.7, none: 20 };            // two-thirds Protestant, 20% unaffiliated
export const FIRSTS = [
  { y: 1968, who: "Shirley Chisholm", what: "최초의 흑인 여성 연방 하원의원" }, { y: 1971, who: "의회 흑인 간부회의", what: 'founded' },
  { y: 2001, who: "Colin Powell", what: "최초의 흑인 국무장관" }, { y: 2005, who: "Condoleezza Rice", what: "최초의 흑인 여성 국무장관" },
  { y: 2008, who: "Barack Obama", what: "최초의 흑인 대통령으로 당선" }, { y: 2020, who: "Kamala Harris", what: "최초의 흑인 부통령으로 당선" },
];
export const barsU = c => arc(frac(c / RUN), 0.04, 0.55, 0.9);

// ---------- 4.17–4.19 music, stage and screen, sports (CED 4.17–4.19; Britannica for genre dates) ----------
export const MUSIC = { from: 1850, to: 2000 };
// a genre's roots: where it sits on the strip (y: decade it took shape), its lane, its parents; out: a genre it shaped beyond
export const GENRES = [
  { key: 'spirituals', name: 'spirituals', y: 1850, lane: 0, from: [] },   // sung in slavery, long before: placed at the strip's start
  { key: 'blues', name: 'blues', y: 1895, lane: 1, from: ['spirituals'] },
  { key: 'jazz', name: 'jazz', y: 1915, lane: -1, from: ['blues'] },
  { key: 'gospel', name: 'gospel', y: 1930, lane: 0, from: ['spirituals', 'blues'] },
  { key: 'rnb', name: "R&B", y: 1945, lane: 1, from: ['blues', 'gospel', 'jazz'] },
  { key: 'latin', name: "라틴 재즈", y: 1947, lane: -2, from: ['jazz'], out: true },
  { key: 'rock', name: "rock and roll", y: 1954, lane: 2, from: ['rnb', 'gospel'], out: true },
  { key: 'soul', name: 'soul', y: 1960, lane: 0, from: ['gospel', 'rnb'] },
  { key: 'funk', name: 'funk', y: 1967, lane: 1, from: ['soul', 'rnb'] },
  { key: 'hiphop', name: "hip-hop", y: 1973, lane: 0, from: ['funk', 'soul'] },
];
export const musicYear = c => MUSIC.from + (MUSIC.to - MUSIC.from) * arc(frac(c / RUN), 0.03, 0.8, 0.92);
export const SPORTS = { derby: 1875, lewis: "Oliver Lewis", hockey: 1895, owens: 1936, golds: 4, robinson: 1947, ali: 1967, mexico: 1968, kneel: 2016 };
export const SCREEN = { micheaux: 50, soulTrain: 1971, fences: 1987 };   // Micheaux: nearly 50 films (CED)
export const HIPHOP = 1973;   // DJ Kool Herc's back-to-school party, 1520 Sedgwick Avenue, the Bronx, 11 August 1973

// ---------- 4.20–4.21 science, Black studies and Afrofuturism (CED 4.20–4.21; NASA; Britannica) ----------
export const FUTURE = { from: 1700, to: 2030 };
export const futureYear = c => FUTURE.from + (FUTURE.to - FUTURE.from) * arc(frac(c / RUN), 0.03, 0.85, 0.92);
export const SCI = [
  { y: 1721, short: "오네시모스", text: "오네시모스의 종두법 지식이 보스턴의 천연두 대응을 돕는다", fut: false },
  { y: 1792, short: "배네커의 연감", text: "벤저민 배네커의 첫 Almanac and Ephemeris, 1792년판", fut: true },
  { y: 1893, short: "Daniel Hale Williams", text: "대니얼 헤일 윌리엄스가 프로비던트 병원(1891년 설립)에서 심장 수술을 한다", fut: false },
  { y: 1896, short: "터스키기의 카버", text: "조지 워싱턴 카버가 터스키기 대학에 합류한다", fut: false },
  { y: 1904, short: "Light Ahead for the Negro", text: "에드워드 A. 존슨의 소설, 초기 아프로퓨처리즘 작품", fut: true },
  { y: 1962, short: "Katherine Johnson", text: "캐서린 존슨이 존 글렌의 비행 궤도를 검산한다", fut: false },
  { y: 1966, short: "Uhura", text: "니셸 니컬스가 Star Trek에서 우후라 중위를 연기한다 (1966–1969)", fut: true },
  { y: 1974, short: "Space Is the Place", text: "선 라의 영화 Space Is the Place", fut: true },
  { y: 1990, short: 'ADA', text: "미국 장애인법", fut: false },
  { y: 1992, short: "Mae Jemison", text: "메이 제미슨, 우주에 간 최초의 아프리카계 미국인 여성", fut: false },
  { y: 2018, short: "블랙 팬서", text: "영화 Black Panther", fut: true },
  { y: 2020, short: "Kizzmekia Corbett", text: "키즈메키아 코벳의 모더나 COVID-19 백신 연구", fut: false },
];
export const sciAt = y => { let e = null; for (const v of SCI) if (v.y <= y + 1e-6) e = v; return e; };
export const ORBIT = 7.5;   // s per orbit: four a run
export const JEMISON = { y: 1992, mission: 'STS-47' };   // Endeavour, 12–20 September 1992 (NASA)
