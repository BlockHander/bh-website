// Freedom, Enslavement, and Resistance, 16th century–1865 (AP African American Studies, Unit 2): every date, number and
// name the pages, plates, readouts and questions use, and the clock of each scene. Pure functions; every loop closes on
// its scene's run (30 s). Sources line by line: the CED (Unit 2, effective Fall 2024) for its own figures, SlaveVoyages
// (Trans-Atlantic Slave Trade Database estimates, legacy.slavevoyages.org/assessment/estimates), the Census Bureau
// (Population Division Working Paper 56, table 1) and the primary sources named at each quotation in pages.js.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.78, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const RUN = 30;                 // every scene's loop, s
export const STILL = 25;               // the reduced-motion moment (u ≈ 0.83: everything drawn, nothing fading yet)
export const U = c => frac(c / RUN);
export const n = x => Math.round(x).toLocaleString('en-US');

// ---------- 2.1–2.2 the transatlantic trade and the trade to what became the United States ----------
// whole trade 1501–1866: embarked from Africa, landed alive in the Americas (SlaveVoyages estimates); voyages: CED EK 2.4.C.2
export const TRADE = { embarked: 12521337, landed: 10702656, voyages: 36000, years: [1501, 1866], usArrived: 388000, usShare: 0.05, charleston: 0.48 };
export const DIED = 1 - TRADE.landed / TRADE.embarked;     // ≈ 0.145, the CED's "about 15 percent"
// people embarked, by the flag of the carrying ship, 1501–1866 (SlaveVoyages estimates, the same table)
export const FLAGS = [["포르투갈과 브라질", 5848266], ["대영제국", 3259441], ["프랑스", 1381404], ["에스파냐와 우루과이", 1061524],
  ["네덜란드", 554336], ["미국", 305326], ["덴마크와 발트해", 111040]];
// where captives taken straight to what became the United States came from, % of arrivals (CED Topic 2.2 map, adapted
// from the Harvard Center for Geographic Analysis map for Henry Louis Gates Jr., from SlaveVoyages data). 2.7% unknown.
// port: a coast it was shipped from; where(t): the map tiles that stand for the region (present-day countries)
export const REGIONS = [
  { key: 'senegambia', name: "세네감비아", share: 23.6, port: [-17.4, 14.67], portName: "Gorée", where: t => ["세네갈", "감비아", 'Guinea-Bissau'].includes(t.country) },
  { key: 'sierra', name: "시에라리온", share: 11.6, port: [-13.25, 8.5], portName: "번스섬", where: t => ["시에라리온", "기니"].includes(t.country) },
  { key: 'windward', name: "라이베리아와 코트디부아르", share: 5.6, port: [-10.8, 6.3], portName: "윈드워드 해안", where: t => ["라이베리아", "코트디부아르"].includes(t.country) },
  { key: 'gold', name: "가나(황금 해안)", share: 11.6, port: [-1.25, 5.1], portName: "Cape Coast", where: t => t.country === 'Ghana' },
  { key: 'benin', name: "베냉(베냉만)", share: 2.4, port: [2.08, 6.36], portName: "위다", where: t => ["토고", "베냉"].includes(t.country) },
  { key: 'biafra', name: "나이지리아(비아프라만)", share: 16.7, port: [7.15, 4.43], portName: "Bonny", where: t => ['Nigeria', "카메룬"].includes(t.country) },
  { key: 'angola', name: "앙골라(서중앙아프리카)", share: 23.8, port: [13.23, -8.84], portName: "루안다", where: t => ["앙골라", "콩고", "콩고민주공화국", "가봉"].includes(t.country) && t.lat < 2 },
  { key: 'mozambique', name: "모잠비크(남동아프리카)", share: 2.0, port: [40.7, -15.0], portName: "모잠비크 섬", where: t => t.country === 'Mozambique' },
];
export const KNOWN = REGIONS.reduce((a, r) => a + r.share, 0);   // 97.3
export const CHARLESTON = [-79.93, 32.78];
// the crossings, from each port to Charleston (west across the Atlantic; Mozambique's round the Cape)
const via = (p, mid) => [p, ...mid, [-62, 25], [-74, 30.5], CHARLESTON];
export const CROSS = REGIONS.map(r => r.key === 'mozambique' ? via(r.port, [[37, -26], [22, -36.5], [12, -26], [-5, -10], [-30, 6]])
  : r.key === 'angola' ? via(r.port, [[5, -8], [-15, -2], [-38, 10]]) : via(r.port, [[r.port[0] - 6, r.port[1] + 1], [-32, 13]]));
// each region's route grows in its own slot of the run; all drawn by 0.82, wiped 0.9–0.98
export const TR = { start: 0.03, step: 0.095, grow: 0.09 };
export const crossU = (c, i) => smooth(TR.start + TR.step * i, TR.start + TR.step * i + TR.grow, U(c));
export const crossWipe = c => smooth(0.9, 0.98, U(c));
export const crossNow = c => { let k = 0; REGIONS.forEach((r, i) => { if (U(c) >= TR.start + TR.step * i) k = i; }); return REGIONS[k]; };
// early Africans in the Americas (CED 2.1)
export const GARRIDO = { born: "콩고 왕국", florida: 1513 }, ESTEVANICO = { from: "모로코", forced: 1528 };

// ---------- 2.3–2.4 the journey and the slave ship ----------
// the Brooks print ("Description of a Slave Ship", London, 1789) drew 482 people; diagrams showed about half the number a
// ship carried (CED EK 2.4.B.1); a crossing could last up to 90 days (CED)
export const BROOKS = { drawn: 482, year: 1789, days: 90 };
// the plan as drawn: rows of people along the lower deck, bow to stern (a schematic of the print, not a copy of it)
export const DECK = { rows: 14, per: 34 };                     // 14 × 34 = 476 places on the platform …
export const SHIP_DRAWN = BROOKS.drawn;                         // … the last few at the bow
export const shipFill = c => Math.round(BROOKS.drawn * smooth(0.04, 0.55, U(c)) * (1 - smooth(0.92, 0.99, U(c))));
export const omitU = c => smooth(0.6, 0.72, U(c)) * (1 - smooth(0.9, 0.97, U(c)));   // what the print left out
export const JOURNEY = [
  { key: 'march', name: "포획과 해안까지의 행군", time: "몇 주에서 몇 달, 그 뒤 해안의 지하 감옥" },
  { key: 'middle', name: "중간 항로", time: `최대 ${BROOKS.days}일, 약 15%가 사망` },
  { key: 'final', name: "“마지막 항로”", time: "검역, 재판매, 내륙 수송" },
];
export const journeyNow = c => JOURNEY[Math.min(2, Math.floor(U(c) * 3))];
export const AMISTAD = { revolt: 1839, decision: 1841, leader: "Sengbe Pieh (Joseph Cinqué)", from: "시에라리온", people: "멘데" };
export const WHEATLEY = { published: 1773, title: "Poems on Various Subjects, Religious and Moral" }, EQUIANO = { published: 1789 };

// ---------- 2.5 the domestic slave trade: the "Second Middle Passage" ----------
export const DOM = { from: 1808, to: 1860, moved: 1000000 };   // "over one million" (CED EK 2.5.C.4)
export const DOM_RATIO = DOM.moved / TRADE.usArrived;          // the CED's "over two-and-a-half times"
// the CED's lower South (EK 2.5.C.2) and the upper South that sold people into it (EK 2.5.C.3, with Maryland, Delaware
// and North Carolina, which also sold more people south than they bought)
export const LOWER = ['SC', 'GA', 'FL', 'AL', 'MS', 'LA', 'TX'], UPPER = ['VA', 'MD', 'DE', 'NC', 'KY', 'TN', 'MO', 'AR'];
// the routes south: overland coffles from Richmond and from Kentucky to Natchez, and the coastal ships from Norfolk to New Orleans
export const COFFLES = [
  { key: 'richmond', name: "리치먼드에서 나체즈까지, 도보", pts: [[-77.44, 37.54], [-80.4, 36.6], [-83.9, 35.96], [-86.6, 34.73], [-88.7, 33.5], [-91.4, 31.56]] },
  { key: 'kentucky', name: "켄터키에서 나체즈까지, 도보", pts: [[-84.5, 38.05], [-86.78, 36.16], [-88.7, 34.3], [-90.18, 32.3], [-91.4, 31.56]] },
  { key: 'coast', name: "노퍽에서 뉴올리언스까지, 배로", ship: true, pts: [[-76.29, 36.85], [-75.3, 34.5], [-78.5, 31.5], [-79.7, 27.5], [-80.6, 24.6], [-83.5, 24.4], [-86.5, 27.5], [-89.3, 29], [-90.07, 29.95]] },
];
export const domYear = c => DOM.from + (DOM.to - DOM.from) * arc(U(c), 0.04, 0.8, 0.9);
export const COFFLE_WALK = 10;   // s per walk down a route: three a run

// ---------- 2.6 labor and economy: the census and cotton ----------
// [year, free Black people, enslaved people] (Census Bureau, Population Division Working Paper 56, table 1)
export const CENSUS = [[1790, 59527, 697681], [1800, 108435, 893602], [1810, 186446, 1191362], [1820, 233634, 1538022], [1830, 319599, 2009043],
  [1840, 386293, 2487355], [1850, 434495, 3204313], [1860, 488070, 3953760]];
// cotton, thousands of bales (Historical Statistics of the United States, 1789–1945; series differ, especially for 1850)
export const COTTON = [[1800, 73], [1810, 178], [1820, 335], [1830, 732], [1840, 1348], [1850, 2136]];
export const lerpSeries = (S, y, k = 1) => { if (y <= S[0][0]) return S[0][k]; for (let i = 1; i < S.length; i++) if (y <= S[i][0]) { const u = (y - S[i - 1][0]) / (S[i][0] - S[i - 1][0]); return S[i - 1][k] + (S[i][k] - S[i - 1][k]) * u; } return S.at(-1)[k]; };
export const ecoYear = c => 1790 + 70 * arc(U(c), 0.04, 0.8, 0.9);
export const GROWTH = CENSUS.at(-1)[2] / CENSUS[0][2];          // enslaved, 1860 ÷ 1790 ≈ 5.7
export const FREE_1860 = CENSUS.at(-1)[1] / (CENSUS.at(-1)[1] + CENSUS.at(-1)[2]);   // ≈ 0.11
export const GIN = 1793, IMPORT_BAN = 1808;
export const SYSTEMS = [
  { key: 'gang', name: "집단 노동제", crops: "면화, 사탕수수, 담배", how: "감독관 아래 집단으로 해 뜰 때부터 질 때까지", culture: "당김음 리듬의 노동요" },
  { key: 'task', name: "과업제", crops: "쌀, 인디고", how: "혼자서 하루 할당량만큼, 감시는 덜함", culture: "캐롤라이나 저지대의 크리올어인 걸라어" },
];

// ---------- 2.7–2.8 the law: codes, cases and the inheritance of status ----------
// pal: red a law that bound slavery tighter; blue a challenge, a limit on the trade, or freedom
export const LAW = { run: RUN, from: 1650, to: 1870 };
export const LAWS = [
  { y: 1656, short: "엘리자베스 키가 자유를 얻다", pal: 'blue', text: "노예였던 어머니와 자유로운 영국인 아버지 사이에서 태어난 엘리자베스 키가 버지니아에서 자유를 요구하는 소송을 내 승소한다" },
  { y: 1662, short: "partus: 어머니의 신분", pal: 'red', text: "버지니아: 아이는 “bond or free only according to the condition of the mother”" },
  { y: 1705, short: "버지니아 노예법", pal: 'red', text: "버지니아가 법들을 노예법으로 모은다: 노예는 재산" },
  { y: 1724, short: "루이지애나 흑인법전", pal: 'red', text: "프랑스령 루이지애나의 흑인법전: 가톨릭 교육, 그리고 사우스캐롤라이나와 같은 제한" },
  { y: 1740, short: "사우스캐롤라이나 흑인법", pal: 'red', text: "스토노 이후: 허락 없이 모이거나, 북을 치거나, 글을 배우거나, 여행할 수 없다" },
  { y: 1787, short: "헌법", pal: 'red', text: "제1조는 “three fifths of all other Persons”를 센다. 제4조는 “held to Service or Labour”인 사람들을 돌려보내도록 한다" },
  { y: 1793, short: "도망노예법", pal: 'red', text: "의회가 노예 소유주에게 다른 주로 도망친 사람들을 붙잡을 수 있게 한다" },
  { y: 1808, short: "수입 금지", pal: 'blue', text: "의회가 해외에서 노예를 들여오는 것을 금지한다(무역은 불법으로, 그리고 국내에서 계속된다)" },
  { y: 1841, short: "아미스타드 판결", pal: 'blue', text: "대법원이 La Amistad호의 멘데족 포로들에게 자유를 선고한다" },
  { y: 1850, short: "도망노예법", pal: 'red', text: "1850년 타협의 법은 북부의 관리와 시민이 자유를 찾아 나선 사람들을 다시 붙잡는 일을 돕게 한다" },
  { y: 1857, short: "Dred Scott v. Sandford", pal: 'red', text: "대법원은 노예이든 자유인이든 흑인은 시민이 아니며 시민이 될 수도 없다고 판결한다" },
  { y: 1865, short: "수정헌법 제13조", pal: 'blue', text: "노예제 폐지, “except as a punishment for crime”. 헌법에 “slavery”라는 말이 처음 등장한다" },
];
export const lawYear = c => LAW.from + (LAW.to - LAW.from) * arc(U(c), 0.03, 0.85, 0.9);
export const lawAt = y => { let e = null; for (const v of LAWS) if (v.y <= y + 1e-6) e = v; return e; };
export const DRED = { decided: 1857, vote: '7–2', chief: "Roger B. Taney", filed: 1846 };
// partus: three generations, each child taking the mother's status whatever the father's
export const FAMILY = [
  { gen: 'grandmother', status: 'enslaved' }, { gen: 'mother', status: 'enslaved', father: 'free' }, { gen: 'child', status: 'enslaved', father: 'free' },
];
export const genU = (c, i) => smooth(0.08 + 0.18 * i, 0.2 + 0.18 * i, U(c)) * (1 - smooth(0.92, 0.99, U(c)));

// ---------- 2.9–2.10 culture and names ----------
// from: 'af' a form carried from West and Central Africa (red); 'am' a form made new in America (blue). Objects named
// in the CED (Topic 2.9 sources): the quilt (c. 1850, NMAAHC), David Drake's storage jar (1858), a rice fanner basket (c. 1863)
export const OBJECTS = [
  { key: 'banjo', name: 'banjo', from: 'af', note: "박으로 된 몸통과 가죽 머리, 서아프리카 류트처럼" },
  { key: 'drum', name: 'drum', from: 'af', note: "스토노 이후 사우스캐롤라이나에서 금지됨(1740)" },
  { key: 'basket', name: "쌀 키 바구니", from: 'af', note: "세네감비아처럼 감아 올린 향모, 쌀을 까부르는 데 쓴다" },
  { key: 'quilt', name: 'quilt', from: 'am', note: "천을 덧붙인 퀼트: 이야기하기와 기억 간직하기" },
  { key: 'jar', name: "저장용 항아리, 데이비드 드레이크, 1858", from: 'am', note: "항아리에 서명하고 날짜와 시구를 새긴 도공" },
];
export const objU = (c, i) => smooth(0.04 + 0.12 * i, 0.14 + 0.12 * i, U(c)) * (1 - smooth(0.92, 0.99, U(c)));
export const objNow = c => { let k = 0; OBJECTS.forEach((o, i) => { if (U(c) >= 0.04 + 0.12 * i) k = i; }); return OBJECTS[k]; };
// names people of African descent in the US used for themselves, in the order they rose (approximate eras)
export const NAMES = [
  { name: "African", era: "1820년대 후반까지" }, { name: "Colored", era: "1830년대부터" }, { name: "Afro-American", era: "1880년대–1890년대부터" },
  { name: "Black", era: "1960년대에 되살아남" }, { name: "African American", era: "1980년대 후반부터" },
];
export const nameU = (c, i) => smooth(0.66 + 0.04 * i, 0.7 + 0.04 * i, U(c)) * (1 - smooth(0.92, 0.99, U(c)));
export const ACS = 1816, FREEDOMS_JOURNAL = 1827, CONVENTIONS = 1830;

// ---------- 2.11–2.13 revolts and refuges (the Atlantic map) ----------
// pal: red an uprising of enslaved people; blue a place of refuge or freedom. Places as given (Britannica; NPS for Fort Mose)
export const REV = { from: 1520, to: 1845 };
export const REVOLTS = [
  { y: 1526, name: "San Miguel de Gualdape", pal: 'red', lon: -81.3, lat: 31.4, text: "산토도밍고에서 끌려온 아프리카인들이 조지아–사우스캐롤라이나 해안의 스페인 식민지에 맞서 봉기하고(위치는 불확실) 원주민 공동체로 달아난다" },
  { y: 1738, name: 'Fort Mose', pal: 'blue', lon: -81.32, lat: 29.93, text: "스페인령 플로리다가 프란시스코 메넨데스를 앞세워 그라시아 레알 데 산타 테레사 데 모세를 세운다: 오늘날 미국 땅에서 처음 공인된 자유 흑인 마을" },
  { y: 1739, name: "스토노", pal: 'red', lon: -80.15, lat: 32.8, text: "짐미가 콩고 출신이 많은 100명 가까운 노예를 이끌고 스페인령 플로리다의 자유를 향해 남쪽으로 간다", march: [[-80.15, 32.8], [-80.9, 32.1], [-81.3, 31.2], [-81.4, 30.3], [-81.32, 29.93]] },
  { y: 1791, name: "생도맹그", pal: 'red', lon: -72.3, lat: 19.2, text: "아이티 혁명이 시작된다: 1804년까지 아이티는 노예제 없는 흑인 공화국이 된다" },
  { y: 1811, name: "저먼 코스트", pal: 'red', lon: -90.6, lat: 30.1, text: "찰스 데슬롱드가 최대 500명을 이끌고 뉴올리언스로 향한다: 미국 땅에서 가장 큰 반란", march: [[-90.6, 30.1], [-90.35, 30.0], [-90.07, 29.95]] },
  { y: 1822, name: 'Denmark Vesey', pal: 'red', lon: -79.93, lat: 32.78, text: "찰스턴에서 계획된 봉기가 시작도 전에 밀고된다. 베시와 수십 명이 교수형을 당한다" },
  { y: 1831, name: "Nat Turner", pal: 'red', lon: -77.1, lat: 36.7, text: "버지니아 사우샘프턴 카운티에서 냇 터너의 반란이 일어나고, 남부 주들이 법을 강화한다" },
  { y: 1841, name: "Creole호", pal: 'blue', lon: -77.35, lat: 25.06, text: "매디슨 워싱턴이 뉴올리언스행 노예선을 장악해 바하마로 몰고 간다: 130명 가까이가 자유를 얻는다", march: [[-76.3, 36.9], [-75.0, 33.0], [-76.5, 28.5], [-77.35, 25.06]] },
];
export const revYear = c => REV.from + (REV.to - REV.from) * arc(U(c), 0.03, 0.82, 0.9);
export const revAt = y => { let e = null; for (const v of REVOLTS) if (v.y <= y + 1e-6) e = v; return e; };
export const HAITI = { from: 1791, to: 1804, louisiana: 1803, indemnity: 1825, years: 122, abolished: [1794, 1802] };
export const STONO = { y: 1739, rebels: "100명 가까이", code: 1740 }, MOSE = { y: 1738, destroyed: 1740 };
export const DESLONDES = { y: 1811, people: 500 }, CREOLE = { y: 1841, freed: "130명 가까이", britishAbolition: 1833 };

// ---------- 2.14–2.15 free communities and maroons (the Atlantic map) ----------
export const MAROONS = [
  { key: 'dismal', name: "그레이트 디즈멀 늪", lon: -76.45, lat: 36.6, r: 1.6, note: "버지니아–노스캐롤라이나" },
  { key: 'seminole', name: "블랙 세미놀", lon: -81.8, lat: 28.6, r: 2.6, note: "플로리다, 세미놀족과 함께" },
  { key: 'jamaica', name: "자메이카의 마룬(여왕 내니)", lon: -77.3, lat: 18.15, r: 1.8, note: "영국과의 전쟁, 1700년대" },
  { key: 'bayano', name: "바야노의 팔렝케", lon: -78.6, lat: 9.1, r: 1.6, note: "파나마, 스페인과의 전쟁, 1500년대" },
  { key: 'suriname', name: "수리남의 마룬", lon: -55.5, lat: 4.2, r: 2.2, note: "네덜란드와의 조약, 1760년대" },
  { key: 'palmares', name: "킬롬부 두스 팔마리스", lon: -36.3, lat: -9.2, r: 2.4, note: "브라질, 100년 가까이" },
];
export const maroonU = (c, i) => smooth(0.05 + 0.1 * i, 0.15 + 0.1 * i, U(c)) * (1 - smooth(0.92, 0.99, U(c)));
export const maroonNow = c => { let k = 0; MAROONS.forEach((m, i) => { if (U(c) >= 0.05 + 0.1 * i) k = i; }); return MAROONS[k]; };
export const STEWART = { speech: 1832, place: "Franklin Hall, Boston" };

// ---------- 2.16–2.18 Brazil, Indigenous territory, emigration (the Atlantic map) ----------
// Brazil: about half of the ~10 million who survived the Middle Passage landed there (CED EK 2.16.A.1); abolition 1888
export const BRAZIL = { share: 0.5, abolished: 1888, male: 1835, palmares: [1605, 1694] };
export const SEMINOLE_WAR = [1835, 1842], REMOVAL = 1838, IT_ENSLAVED = 10000, IT_TREATIES = 1866;
// emigration and colonization: the destinations, from the US coast. pal blue (Black-led emigration) or dark (the
// white-led American Colonization Society's colony)
export const EMIG = [
  { key: 'cuffee', y: 1815, name: "시에라리온 프리타운", who: "폴 커피, 이주자 38명", pal: 'blue', pts: [[-70.9, 41.5], [-55, 38], [-30, 24], [-13.23, 8.48]] },
  { key: 'liberia', y: 1822, name: "라이베리아", who: "미국 식민 협회", pal: 'dark', pts: [[-76.3, 36.9], [-55, 32], [-30, 18], [-10.8, 6.3]] },
  { key: 'haiti', y: 1824, name: 'Haiti', who: "보예 대통령의 초청으로 약 6,000명", pal: 'blue', pts: [[-75.1, 39.9], [-73.5, 33], [-72.33, 18.6]] },
  { key: 'canada', y: 1850, name: "캐나다 웨스트", who: "도망노예법 이후 수만 명", pal: 'blue', pts: [[-75.1, 39.9], [-78.9, 42.9], [-82.2, 42.4]] },
];
export const emigU = (c, i) => smooth(0.05 + 0.17 * i, 0.2 + 0.17 * i, U(c)) * (1 - smooth(0.92, 0.99, U(c)));
export const emigNow = c => { let k = 0; EMIG.forEach((m, i) => { if (U(c) >= 0.05 + 0.17 * i) k = i; }); return EMIG[k]; };
// Cuffee: 38 emigrants (the CED's EK 2.18.A.4 says 39); source: https://www.nps.gov/nebe/learn/historyculture/paulcuffe.htm, https://www.britannica.com/biography/Paul-Cuffe
export const DELANY = { book: 1852 }, CUFFEE = { y: 1815, people: 38 };

// ---------- 2.19–2.20 the Underground Railroad (the Atlantic map) ----------
export const UGRR = { reached: 30000, fsa: [1793, 1850], tubman: { trips: 19, people: 80, escaped: 1849, combahee: 1863, freed: "700명 이상" } };
// the free states of 1860 (with Canada and Mexico beyond them, free since 1834 and 1829)
export const FREE = ['ME', 'NH', 'VT', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA', 'OH', 'IN', 'IL', 'MI', 'WI', 'IA', 'MN', 'CA', 'OR'];
export const ROUTES = [
  { key: 'tubman', name: "메릴랜드 동부 해안에서 세인트캐서린스까지", pts: [[-76.1, 38.5], [-75.55, 39.75], [-75.16, 39.95], [-74.0, 40.7], [-73.8, 42.65], [-76.15, 43.05], [-79.24, 43.16]] },
  { key: 'ohio', name: "켄터키에서 오하이오강을 건너 디트로이트까지", pts: [[-84.5, 38.05], [-83.85, 38.75], [-83.0, 39.96], [-83.6, 41.65], [-83.05, 42.33]] },
  { key: 'mexico', name: "텍사스에서 멕시코로", pts: [[-95.4, 29.8], [-97.5, 28.0], [-99.5, 27.5], [-100.3, 25.7]] },
];
export const routeU = (c, i) => smooth(0.05 + 0.16 * i, 0.3 + 0.16 * i, U(c)) * (1 - smooth(0.92, 0.99, U(c)));

// ---------- 2.21–2.22 the books and the photographs ----------
// red: by women; blue: by men (the CED's contrast in 2.22). y: first publication
export const BOOKS = [
  { y: 1773, title: "Poems on Various Subjects", who: "Phillis Wheatley", pal: 'red' },
  { y: 1789, title: "The Interesting Narrative", who: "Olaudah Equiano", pal: 'blue' },
  { y: 1829, title: "Appeal to the Coloured Citizens of the World", who: "David Walker", pal: 'blue' },
  { y: 1831, title: "The History of Mary Prince", who: "Mary Prince", pal: 'red' },
  { y: 1845, title: "Narrative of the Life of Frederick Douglass", who: "Frederick Douglass", pal: 'blue' },
  { y: 1850, title: "Narrative of Sojourner Truth", who: "소저너 트루스(구술)", pal: 'red' },
  { y: 1853, title: "Twelve Years a Slave", who: "Solomon Northup", pal: 'blue' },
  { y: 1861, title: "Incidents in the Life of a Slave Girl", who: "Harriet Jacobs", pal: 'red' },
];
export const bookU = (c, i) => smooth(0.04 + 0.09 * i, 0.12 + 0.09 * i, U(c)) * (1 - smooth(0.92, 0.99, U(c)));
export const bookNow = c => { let k = 0; BOOKS.forEach((b, i) => { if (U(c) >= 0.04 + 0.09 * i) k = i; }); return BOOKS[k]; };
export const JACOBS = { published: 1861, pseudonym: "Linda Brent", hidden: 7 };   // nearly seven years in her grandmother's garret

// ---------- 2.23 the Civil War ----------
export const USCT = { total: 200000, free: 50000, freed: 150000, per: 5000, payWhite: 13, payBlack: 7, equalPay: 1864 };
export const FIGS = USCT.total / USCT.per;                    // 40 figures, one per 5,000 men
export const soldierU = (c, k) => smooth(0.04 + 0.016 * k, 0.1 + 0.016 * k, U(c)) * (1 - smooth(0.92, 0.99, U(c)));
export const soldiersIn = c => Math.round(USCT.total * Array.from({ length: FIGS }, (_, k) => soldierU(c, k)).reduce((a, b) => a + b, 0) / FIGS);
export const EMANCIPATION = 1863, FORT_WAGNER = 1863, DRAFT_RIOTS = 1863;

// ---------- 2.24 freedom days: the year's wheel ----------
// m: month (1–12), d: day; y: the year it marks. pal: red the United States, blue the diaspora (the British West Indies)
export const DAYS = [
  { m: 1, d: 1, y: 1863, name: "해방의 날", what: "노예 해방 선언이 발효된다", pal: 'red' },
  { m: 6, d: 19, y: 1865, name: "Juneteenth", what: "텍사스 갤버스턴에서 일반 명령 제3호가 낭독된다", pal: 'red' },
  { m: 7, d: 5, y: 1827, name: "뉴욕의 자유의 날", what: "뉴욕의 노예제 폐지를 기념", pal: 'red' },
  { m: 8, d: 1, y: 1834, name: "8월 1일", what: "영국령 서인도 제도에서 노예제 폐지", pal: 'blue' },
  { m: 12, d: 6, y: 1865, name: "수정헌법 제13조", what: "비준: 미국에서 노예제 폐지", pal: 'red' },
];
const DAYS_IN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const dayOfYear = (m, d) => DAYS_IN.slice(0, m - 1).reduce((a, b) => a + b, 0) + d;   // 1–365
export const wheelDay = c => 1 + 364 * U(c);                  // the pointer runs once round the year per run
export const JUNETEENTH = { y: 1865, holiday: 2021, enslavedTexas: 250000 };
export const ENSLAVED_1865 = 4000000;
export const dayNow = c => { const t = wheelDay(c); let e = null; for (const v of [...DAYS].sort((a, b) => dayOfYear(a.m, a.d) - dayOfYear(b.m, b.d))) if (dayOfYear(v.m, v.d) <= t) e = v; return e; };
