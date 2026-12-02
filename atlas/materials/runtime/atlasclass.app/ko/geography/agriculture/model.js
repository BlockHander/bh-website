// Agriculture and rural land use (AP Human Geography, Unit 5): every number the pages, plates, readouts and questions
// use, and the clock of each scene. Pure functions; every loop closes on its scene's run. Real data is cited series by
// series; anything made up to show a model is marked hypothetical here and on the page.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.7, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
// a series [[x, value], …] read at any x, straight between its points and held at its ends
export const at = (S, y) => {
  if (y <= S[0][0]) return S[0][1];
  for (let i = 1; i < S.length; i++) if (y <= S[i][0]) { const [a, va] = S[i - 1], [b, vb] = S[i]; return va + (vb - va) * (y - a) / (b - a); }
  return S[S.length - 1][1];
};
export const val = (S, y) => S.find(r => r[0] === y)[1];
export const RUN = 30;                         // every scene's loop, seconds
export const runU = c => frac(c / RUN);
export const yearOf = (c, from, to) => from + (to - from) * arc(runU(c));

// ---------- cover: who works on the land ----------
// employment in agriculture, % of all employment, 2023: ILO modeled estimates via the World Bank (SL.AGR.EMPL.ZS,
// updated October 2026), rounded to whole percents; keyed by the map's Natural Earth names. Countries with no 2023
// value (Sudan, Ukraine, Greenland, Taiwan, Western Sahara, Somaliland) stay paper.
export const AGEMP = { "Canada": 1, "Norway": 2, "Finland": 4, "Sweden": 2, "Iceland": 4, "Estonia": 3, "United Kingdom": 1, "Denmark": 2, "Latvia": 6, "Lithuania": 5, "Belarus": 10, "Kazakhstan": 12, "Ireland": 5, "Netherlands": 2, "Germany": 1, "Poland": 8, "China": 23, "Belgium": 1, "Mongolia": 28, "France": 3, "Austria": 3, "Switzerland": 2, "Italy": 4, "Hungary": 4, "Romania": 12, "Croatia": 5, "Serbia": 18, "Uzbekistan": 26, "Japan": 3, "Spain": 3, "Montenegro": 4, "Bulgaria": 6, "Georgia": 36, "Portugal": 3, "Albania": 32, "Greece": 11, "Armenia": 28, "Azerbaijan": 35, "Turkmenistan": 22, "Tajikistan": 45, "Algeria": 10, "Tunisia": 13, "Iraq": 8, "Afghanistan": 51, "Pakistan": 37, "Morocco": 29, "India": 44, "Mexico": 12, "Libya": 11, "Jordan": 3, "Saudi Arabia": 3, "Nepal": 24, "Myanmar": 45, "Mauritania": 33, "Qatar": 2, "Bangladesh": 45, "Mali": 64, "United Arab Emirates": 2, "Cuba": 16, "Niger": 74, "Chad": 72, "Oman": 6, "Thailand": 30, "Guatemala": 30, "Honduras": 23, "Senegal": 31, "Eritrea": 56, "Philippines": 22, "El Salvador": 14, "Nicaragua": 31, "Burkina Faso": 53, "Nigeria": 35, "Ethiopia": 62, "Cambodia": 35, "Guinea": 49, "Benin": 42, "Djibouti": 1, "Costa Rica": 13, "Panama": 15, "Colombia": 14, "Sierra Leone": 46, "Ghana": 36, "Togo": 39, "Cameroon": 43, "Sri Lanka": 26, "Guyana": 13, "Liberia": 43, "Suriname": 7, "Kenya": 47, "Indonesia": 29, "Malaysia": 10, "Brazil": 8, "Uganda": 66, "Ecuador": 30, "Gabon": 29, "Peru": 24, "Burundi": 86, "Tanzania": 65, "Papua New Guinea": 38, "Angola": 52, "Zambia": 56, "Bolivia": 25, "Mozambique": 73, "Australia": 2, "Malawi": 65, "Madagascar": 70, "Namibia": 23, "Zimbabwe": 55, "Paraguay": 17, "Botswana": 18, "Chile": 6, "New Caledonia": 2, "Argentina": 7, "South Africa": 5, "Lesotho": 32, "Uruguay": 9, "New Zealand": 6,
  "Russia": 6, "USA": 2, "Slovakia": 3, "Bosnia and Herz.": 18, "Kyrgyzstan": 17, "Turkey": 15, "North Korea": 55, "Iran": 14, "Syria": 17, "South Korea": 5, "Egypt": 18, "Vietnam": 27, "Laos": 69, "Yemen": 32, "Gambia": 29, "Venezuela": 9, "Côte d'Ivoire": 47, "Central African Rep.": 66, "S. Sudan": 64, "Somalia": 31, "Congo": 37, "Dem. Rep. Congo": 60, "Solomon Is.": 43, "eSwatini": 15 };
export const AG_WORLD = 26.6;                   // the world, 2023 (same source)
export const AG_HIGH = 3.1, AG_LOW = 60.7;      // high-income and low-income countries, 2023 (same source)
export const AG_US = 1.6;                       // the United States, 2023, unrounded
export const AG_FARM = 50;                      // red stands for half or more of all work on the land
export const AG_FEW = 5;                        // blue: under 5% (the countries where almost no one farms)
// the countries the cover's pin visits, one each sixth of a run [name on the map, lon, lat, as written]
export const AG_PINS = [['Burundi', 30, -3.4, 'Burundi'], ['Niger', 9, 16, 'Niger'], ['India', 79, 22, 'India'], ['China', 104, 34, 'China'], ['Brazil', -52, -10, 'Brazil'], ['USA', -100, 40, "미국"]];
export const agPin = c => Math.floor(runU(c) * AG_PINS.length) % AG_PINS.length;
export const agGrow = c => arc(runU(c), 0.03, 0.25, 0.94);

// ---------- 5.1 farming systems: intensive and extensive (schematic) ----------
// land: the relative land a farm family or firm uses for the same output (the plot's side, schematic); input: labor
// and capital per hectare (the block's height, schematic). harvests: crops a run (a market garden turns over a
// lettuce crop in weeks; a plantation's trees stand for years).
export const SYSTEMS = [
  { key: 'garden', name: "원예농업", kind: 'intensive', econ: 'commercial', side: 1.1, input: 2.2, harvests: 3, where: "대도시 근처: 뉴저지(“가든 스테이트”), 네덜란드의 온실, 캘리포니아의 센트럴밸리", what: "도시 시장에 내놓는 과일, 채소, 꽃" },
  { key: 'plantation', name: "플랜테이션 농업", kind: 'intensive', econ: 'commercial', side: 1.6, input: 1.6, harvests: 1, where: "열대 지방: 중앙아메리카(바나나), 브라질(커피, 사탕수수), 말레이시아와 인도네시아(기름야자)", what: "넓은 농장에서 수출용 환금 작물 한 가지를 재배" },
  { key: 'mixed', name: "혼합 농업", kind: 'intensive', econ: 'commercial', side: 2.0, input: 1.1, harvests: 1, where: "미국의 콘벨트, 북유럽", what: "옥수수와 대두, 대부분 같은 농장의 돼지와 소에게 먹인다" },
  { key: 'ranch', name: "방목 목축", kind: 'extensive', econ: 'commercial', side: 3.0, input: 0.35, harvests: 0, where: "그레이트플레인스, 아르헨티나의 팜파스, 오스트레일리아 내륙", what: "울타리를 친 넓은 땅에서 소나 양을 방목" },
  { key: 'nomad', name: "유목", kind: 'extensive', econ: 'subsistence', side: 3.4, input: 0.18, harvests: 0, where: "건조 지대: 사헬, 아라비아반도, 중앙아시아, 몽골", what: "염소, 양, 낙타, 야크 떼를 계절 목초지로 이동시킴" },
  { key: 'shifting', name: "이동식 경작", kind: 'extensive', econ: 'subsistence', side: 3.4, input: 0.25, harvests: 1, where: "열대 우림: 아마존, 콩고 분지, 동남아시아 고지대", what: "숲의 한 구획을 개간해 불태우고 몇 해 동안 농사지은 뒤 휴경지로 남겨 둠" },
];
export const sys = k => SYSTEMS.find(s => s.key === k);
export const SHIFT = { plots: 8, farmed: 3, fallow: 15 };   // plots in the cycle; a plot is farmed ~3 years and left ~15 (typical figures)
export const systemsLit = c => Math.floor(runU(c) * SYSTEMS.length) % SYSTEMS.length;

// ---------- 5.2 settlement and survey ----------
// the US Public Land Survey System (Land Ordinance of 1785): a township is 6 by 6 miles, 36 sections of one square
// mile (640 acres); the Homestead Act of 1862 granted a quarter section, 160 acres.
export const PLSS = { miles: 6, sections: 36, acres: 640, quarter: 160, ordinance: 1785, homestead: 1862 };
// sections are numbered back and forth: 1 in the northeast corner, west to 6, down to 7 and east to 12, … 36 in the southeast
export const sectionNo = (row, col) => row % 2 ? row * 6 + col + 1 : row * 6 + (5 - col) + 1;   // row 0 north, col 0 west
export const surveyOrder = c => Math.min(PLSS.sections, 1 + Math.floor(runU(c) * (PLSS.sections + 4)));   // 1…36, then a pause
// a metes-and-bounds parcel (hypothetical deed), corners [x, z] in rods from the white oak at the start (x east, z
// south); its calls are worked out from the corners
export const ROD = 16.5;   // feet in a rod
export const METES = { corners: [[0, 0], [96, -40], [150, 30], [104, 118], [18, 96]], marks: ["흰참나무 한 그루", "돌무더기", "개울가", "밤나무 그루터기", "붉은단풍나무 한 그루"] };
export const calls = (() => {
  const P = METES.corners;
  return P.map((a, i) => {
    const b = P[(i + 1) % P.length], dx = b[0] - a[0], dn = -(b[1] - a[1]), len = Math.hypot(dx, dn);
    const deg = Math.round(Math.atan2(Math.abs(dx), Math.abs(dn)) * 180 / Math.PI);
    return { from: METES.marks[i], to: METES.marks[(i + 1) % P.length], ns: dn >= 0 ? 'N' : 'S', ew: dx >= 0 ? 'E' : 'W', deg, rods: Math.round(len) };
  });
})();
export const metesAt = c => { const u = runU(c) * calls.length; return { k: Math.floor(u) % calls.length, f: smooth(0.1, 0.9, frac(u)) }; };
export const LONGLOT = { lots: 9, ratio: 10 };   // narrow strips about ten times as deep as their river front (schematic)
export const boatX = c => sweep(c, 0, 1, RUN);

// ---------- 5.3 hearths and diffusion ----------
// approximate first domestication, years before present (Larson et al., PNAS 2014; Britannica). Dates are debated and
// move as new finds come in; the pages give them rounded.
export const HEARTHS = [
  { key: 'fertile', name: "비옥한 초승달 지대", lon: 40, lat: 35, ago: 11500, crops: "밀, 보리, 렌즈콩; 양, 염소, 소, 돼지", reach: 48 },
  { key: 'china', name: 'China', lon: 113, lat: 32, ago: 9500, crops: "양쯔강 유역의 벼, 황허 유역의 기장; 돼지", reach: 26 },
  { key: 'indus', name: "인더스 계곡", lon: 67.6, lat: 29.4, ago: 9000, crops: "메헤르가르의 밀과 보리; 혹소; 이후 면화", reach: 16 },
  { key: 'meso', name: "메소아메리카", lon: -99, lat: 18, ago: 9000, crops: "옥수수, 콩, 호박, 고추", reach: 28 },
  { key: 'andes', name: "안데스산맥", lon: -72, lat: -14, ago: 8000, crops: "감자, 퀴노아; 라마와 알파카", reach: 16 },
  { key: 'sea', name: "동남아시아", lon: 104, lat: 14, ago: 7000, crops: "타로, 마, 바나나: 꺾꽂이로 심음(사우어의 영양 번식 재배)", reach: 18 },
  { key: 'wafrica', name: "서아프리카", lon: 0, lat: 12, ago: 4500, crops: "수수, 진주기장, 마, 아프리카 벼", reach: 22 },
];
export const SPREAD_KM = 1;        // farming's spread into Europe, about 1 km a year (Ammerman and Cavalli-Sforza, 1971)
export const KM_DEG = 111;         // km per degree
export const HEARTH_SPAN = { from: 12000, to: 3000 };
export const COLUMBUS = 1492;
// the scene's clock: years ago run 12,000 → 3,000 over the first part of the run; the Columbian Exchange after
export const hearthAgo = c => { const u = runU(c); return HEARTH_SPAN.from - (HEARTH_SPAN.from - HEARTH_SPAN.to) * smooth(0.03, 0.55, u); };
export const exchangeU = c => { const u = runU(c); return smooth(0.6, 0.82, u) * (1 - smooth(0.93, 0.99, u)); };
export const hearthFade = c => { const u = runU(c); return 1 - smooth(0.93, 0.99, u); };
// the exchange's routes: [lon, lat] points; dir 'east' from the Americas to the Old World (blue), 'west' the other way
export const EXCHANGE = [
  { key: 'west', dir: 'west', name: "구대륙에서 아메리카로", what: "밀, 사탕수수, 벼, 커피, 바나나; 소, 말, 돼지; 천연두와 홍역", pts: [[-6, 37], [-25, 30], [-50, 22], [-70, 19]] },
  { key: 'east', dir: 'east', name: "아메리카에서 유럽으로", what: "옥수수, 감자, 토마토, 카카오, 담배", pts: [[-96, 19], [-80, 26], [-50, 34], [-25, 39], [-6, 37]] },
  { key: 'africa', dir: 'east', name: "아메리카에서 아프리카로", what: "카사바, 옥수수, 땅콩: 오늘날 아프리카 농업의 주식", pts: [[-38, -12], [-20, -6], [-5, 0], [8, 4]] },
  { key: 'manila', dir: 'east', name: "아메리카에서 아시아로, 마닐라 갈레온 편으로(1565년부터)", what: "고구마, 옥수수, 고추", pts: [[-100, 17], [-130, 14], [-170, 13], [160, 14], [121, 14.6]] },
];

// ---------- 5.4 the Second Agricultural Revolution ----------
// farmers as a share of the US labor force, %: USDA, “A History of American Agriculture” (Growing a Nation)
export const FARMERS = [[1790, 90], [1840, 69], [1860, 58], [1880, 49], [1900, 38], [1920, 27], [1930, 21], [1940, 18], [1950, 12.2], [1960, 8.3], [1970, 4.6], [1980, 3.4], [1990, 2.6]];
// labor-hours to grow 100 bushels of wheat (same source; where it gives a range, its middle: 1830 250–300, 1890 40–50, 1930 15–20)
export const WHEAT_H = [[1830, 275], [1890, 45], [1930, 17.5], [1945, 10], [1955, 6.25], [1965, 5], [1975, 3.75], [1987, 3]];
export const WHEAT_RANGE = { 1830: '250–300', 1890: '40–50', 1930: '15–20' };
export const INVENT = [
  { y: 1701, name: "파종기", who: "제스로 툴" },
  { y: 1831, name: "기계식 수확기", who: "사이러스 매코믹" },
  { y: 1837, name: "강철 쟁기", who: "존 디어" },
  { y: 1913, name: "합성 비료", who: "산업 규모의 하버-보슈법" },
  { y: 1917, name: "대량 생산 트랙터", who: "헨리 포드의 포드슨" },
];
export const SECOND = { from: 1790, to: 1990 };
export const secondYear = c => yearOf(c, SECOND.from, SECOND.to);
export const FOLK = 10;   // pawns in the scene: each a tenth of the labor force

// ---------- 5.5 the Green Revolution ----------
// India's wheat production, million tonnes, crop years 1960–61 … 2020–21: Government of India, Agricultural Statistics
// at a Glance (plotted at the first year of each crop year)
export const WHEAT_IN = [[1960, 11.0], [1970, 23.8], [1980, 36.3], [1990, 55.1], [2000, 69.7], [2010, 86.9], [2020, 109.6]];
export const INDIA_POP = { 1961: 439, 2011: 1211 };   // millions: Census of India
export const GREEN = { mexico: 1944, nobel: 1970, ir8: 1966, punjab: 1966 };
export const INPUTS = [
  { key: 'seed', name: "고수확 품종(HYV)", what: "줄기보다 낟알에 생장을 쏟는 반왜성 밀과 벼" },
  { key: 'fert', name: "화학 비료", what: "무엇보다 하버-보슈법으로 만든 질소" },
  { key: 'water', name: "관개", what: "수로와 지하수를 퍼 올리는 관정" },
  { key: 'mech', name: "기계화", what: "트랙터, 탈곡기, 살충제" },
];
export const greenYear = c => yearOf(c, 1960, 2021);   // a year past the last crop year, so its bar is full while the run holds
export const PLANT = { cycles: 2 };   // the wheat grows and is cut twice a run
export const plantU = c => frac(PLANT.cycles * c / RUN);

// ---------- 5.6 production regions: climate (rounded climate normals, about 1991–2020) ----------
// t: mean annual temperature, °C, to the nearest degree; p: mean annual precipitation, mm, to the nearest 50
export const PLACES = [
  { key: 'ulaanbaatar', name: "울란바토르, 몽골", t: -1, p: 250, farm: "유목", zone: "한랭 스텝" },
  { key: 'billings', name: "빌링스, 몬태나", t: 8, p: 350, farm: 'ranching', zone: "반건조 스텝" },
  { key: 'niamey', name: "니아메, 니제르", t: 29, p: 550, farm: "유목과 기장 재배", zone: "고온 반건조 사헬" },
  { key: 'seville', name: "세비야, 에스파냐", t: 19, p: 550, farm: "지중해식 농업(올리브, 포도, 감귤)", zone: "지중해성, 건조한 여름" },
  { key: 'wichita', name: "위치타, 캔자스", t: 14, p: 800, farm: "상업적 곡물 농업(겨울밀)", zone: "습윤 대륙성, 건조한 가장자리" },
  { key: 'madison', name: "매디슨, 위스콘신", t: 8, p: 900, farm: 'dairy', zone: "습윤 대륙성, 서늘함" },
  { key: 'desmoines', name: "디모인, 아이오와", t: 11, p: 900, farm: "혼합 농업(옥수수, 대두, 돼지)", zone: "습윤 대륙성" },
  { key: 'kolkata', name: "콜카타, 인도", t: 27, p: 1600, farm: "집약적 벼농사", zone: "열대 몬순" },
  { key: 'abidjan', name: "아비장, 코트디부아르", t: 27, p: 1800, farm: "플랜테이션(카카오, 기름야자)", zone: "열대 습윤" },
  { key: 'manaus', name: "마나우스, 브라질", t: 27, p: 2300, farm: "이동식 경작", zone: "열대 우림" },
];
export const DRY = 500;          // below about 500 mm a year, crops need irrigation: grazing land (schematic line)
export const WET_T = 20;         // the wet tropics: warm all year and over about 1,500 mm (schematic)
export const WET_P = 1500;
export const placeAt = c => { const u = runU(c) * PLACES.length; return { k: Math.floor(u) % PLACES.length, f: frac(u) }; };

// ---------- 5.7 spatial organization: agribusiness ----------
// US farms: the count peaked in 1935 at about 6.8 million, average 155 acres (USDA ERS); 2022 Census of Agriculture:
// 1,900,487 farms, average 463 acres
export const FARMS = { 1935: { n: 6.8, acres: 155 }, 2022: { n: 1.9, acres: 463 } };
// broilers: more than 90% are grown under production contracts (USDA ERS); a bird is raised in about 7 weeks
export const BROILER = { contract: 90, weeks: 7 };
export const CHAIN = [
  { key: 'feed', name: "사료 공장", who: 'integrator' },
  { key: 'hatch', name: "종계장과 부화장", who: 'integrator' },
  { key: 'grow', name: "육성 농장", who: "계약 농가" },
  { key: 'plant', name: "가공 공장", who: 'integrator' },
  { key: 'store', name: "슈퍼마켓", who: 'retailer' },
];
export const farmsU = c => sweep(c, 0, 1, RUN);   // 1935 → 2022 → 1935
export const FLOW = 24;   // birds on the chain at once

// ---------- 5.8 von Thünen (hypothetical numbers) ----------
// locational rent per hectare a year (Dunn, 1954): R = E(p − c) − E·f·d. E yield, t/ha; p market price and c cost of
// production, $/t; f freight, $ per tonne per km; d distance to the market, km. Hypothetical, chosen so the rings come
// out in von Thünen's order.
export const USES = [
  { key: 'dairy', name: "원예농업과 낙농업", E: 20, p: 80, c: 30, f: 3, pal: 'red' },
  { key: 'forest', name: "산림(땔감과 목재)", E: 10, p: 100, c: 30, f: 2.5, pal: 'dark' },
  { key: 'grain', name: "곡물과 밭작물", E: 4, p: 150, c: 50, f: 2, pal: 'blue' },
  { key: 'ranch', name: "방목 목축(가축)", E: 1, p: 200, c: 50, f: 1.5, pal: 'ink' },
];
export const rent = (u, d, k = 1) => u.E * (u.p - u.c) - u.E * u.f * k * d;
export const best = (d, k = 1) => { let b = null, r = 0; for (const u of USES) { const v = rent(u, d, k); if (v > r) { r = v; b = u; } } return b; };
// where use i gives way to use i + 1, and where the last falls to zero (wilderness)
export const edges = (k = 1) => USES.map((u, i) => { const n = USES[i + 1]; return n ? (u.E * (u.p - u.c) - n.E * (n.p - n.c)) / ((u.E * u.f - n.E * n.f) * k) : (u.p - u.c) / (u.f * k); });
export const THUNEN = { dmax: 150, kLow: 0.75 };   // the graph's reach, km; freight cut by a quarter in the loop's middle
export const freightK = c => sweep(c, 1, THUNEN.kLow, RUN);
export const probeD = c => sweep(c, 0.5, THUNEN.dmax - 5, RUN / 2);

// ---------- 5.9 the global system: coffee ----------
// green coffee, tonnes, 2023: FAOSTAT (via Wikipedia's list, retrieved April 2025); world 11,064,205 t
export const COFFEE = [['Brazil', 3405267], ['Vietnam', 1956782], ['Indonesia', 760192], ['Colombia', 680858], ['Ethiopia', 559400], ['Honduras', 384361], ['Uganda', 384000], ['Peru', 369551], ['India', 332848]];
export const COFFEE_WORLD = 11064205;
export const COFFEE_YEAR = 2023;
export const COFFEE_T = Object.fromEntries(COFFEE), coffeeShare = t => t / COFFEE_WORLD;
// where a cup's price goes along the chain (hypothetical, for a $1.00 retail cup's worth of beans)
export const VALUE = [{ who: 'grower', v: 0.10 }, { who: "수출업자와 해운업자", v: 0.10 }, { who: 'roaster', v: 0.30 }, { who: 'retailer', v: 0.50 }];
export const ROUTES = [
  { key: 'santos', from: 'Brazil', pts: [[-46.3, -24], [-35, -10], [-30, 10], [-40, 30], [-74, 40.5]], to: "뉴욕" },
  { key: 'santos2', from: 'Brazil', pts: [[-46.3, -24], [-30, -5], [-20, 20], [-10, 40], [4.3, 51.9]], to: "로테르담" },
  { key: 'vietnam', from: 'Vietnam', pts: [[106.7, 10.8], [100, 3], [80, 6], [52, 12.5], [43.5, 12.5], [38, 20], [32.5, 30], [20, 34], [10, 38], [8.9, 44.4]], to: "제노바" },
  { key: 'colombia', from: 'Colombia', pts: [[-77, 3.9], [-79.5, 9], [-80, 20], [-90, 29.9]], to: "뉴올리언스" },
  { key: 'ethiopia', from: 'Ethiopia', pts: [[43.1, 11.6], [38, 20], [32.5, 30], [20, 36], [10, 50], [10, 53.5]], to: "함부르크" },
];
export const BEANS = 3;   // beans on each route at once; each crosses three times a run

// ---------- 5.10 consequences ----------
// salinization (schematic): irrigation water raises the water table; evaporation leaves its salt in the topsoil
export const SALT = { years: 30 };   // the loop shows thirty years of irrigation and their undoing by drainage
export const saltU = c => arc(runU(c), 0.05, 0.75, 0.88);
export const ARAL = { area1960: 68000, rivers: "아무다리야강과 시르다리야강", from: 1960 };   // km²; the fourth-largest lake on earth then
export const SALINE = 20;   // percent of the world's irrigated land hurt by salt: an often-quoted FAO estimate (estimates run to a third)
export const rainU = c => frac(4 * c / RUN);   // four storms a run on the hillside

// ---------- 5.11 challenges: food deserts (a hypothetical city) ----------
// USDA ERS: a low-income tract is low-access when a third of its people (or 500) live more than 1 mile from a
// supermarket in a city, 10 miles in the country. The city is hypothetical: blocks a quarter mile apart.
export const DESERT = { urbanMi: 1, ruralMi: 10, share: 33, people: 500 };
export const CITY = { n: 13, block: 0.25 };   // 13 × 13 blocks, a quarter mile each
export const STORES = [{ key: 'a', x: 0.75, z: 0.75, name: "슈퍼마켓 A" }, { key: 'b', x: 2.25, z: 0.75, name: "슈퍼마켓 B" }, { key: 'c', x: 2.5, z: 2.5, name: "슈퍼마켓 C (폐점)" }];
// store C closes over the middle of the run and reopens at its end, so the desert grows and heals
export const storeOpen = c => 1 - arc(runU(c), 0.15, 0.4, 0.8);
export const blockMi = i => (i + 0.5 - CITY.n / 2) * CITY.block + CITY.n * CITY.block / 2;   // block i's centre, miles from the city's west (or north) edge
// aquaculture overtook capture fisheries for aquatic animals in 2022: 94.4 and 91.0 million tonnes (FAO, SOFIA 2024)
export const FISH = { farmed: 94.4, caught: 91.0, year: 2022 };
export const GMO = 90;   // percent: more than 90% of US corn and soybean acres are genetically engineered (USDA ERS, 2024)

// ---------- 5.12 women in agriculture ----------
// FAO, The State of Food and Agriculture 2010–11: women are about 43% of the agricultural labor force in developing
// countries; with equal access to resources their yields could rise 20–30%, total farm output 2.5–4%, and the
// number of hungry people fall 12–17% (100–150 million). FAO, The Status of Women in Agrifood Systems (2023): agrifood
// systems employ 36% of working women and 38% of working men. US Census of Agriculture 2022: 36% of producers are women.
export const WOMEN = { labor: 43, gapLo: 20, gapHi: 30, outLo: 2.5, outHi: 4, hungryLo: 100, hungryHi: 150, agrifoodW: 36, agrifoodM: 38, usProducers: 36 };
export const WGRID = { cols: 10, rows: 10 };
export const gapU = c => arc(runU(c), 0.15, 0.55, 0.9);   // the gap closes, holds and reopens
// among the largest importers of green coffee (International Coffee Organization trade statistics): the United States,
// Germany, Italy, Japan, Belgium, France, Spain and Canada
export const IMPORTERS = ['USA', 'Germany', 'Italy', 'Japan', 'Belgium', 'France', 'Spain', 'Canada'];
// women's plots: yields 20–30% lower than men's for want of land, seed, fertilizer, credit and advice (FAO 2011); the
// figure draws the middle of the range
export const WGAP = (WOMEN.gapLo + WOMEN.gapHi) / 2;
