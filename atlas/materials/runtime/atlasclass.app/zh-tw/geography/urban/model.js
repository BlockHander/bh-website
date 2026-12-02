// Cities and urban land use (AP Human Geography, Unit 6): every number the pages, plates, readouts and questions use,
// and the clock of each scene. Pure functions; every loop closes on its scene's run. Real data is cited series by series;
// the made-up numbers (the bid-rent lines, the households of the sprawl board, the neighborhood's rents) are labelled
// hypothetical here and on the pages.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.75, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
// a series [[x, value], …] read anywhere, straight between its points and held at its ends
export const at = (S, x) => {
  if (x <= S[0][0]) return S[0][1];
  for (let i = 1; i < S.length; i++) if (x <= S[i][0]) { const [a, va] = S[i - 1], [b, vb] = S[i]; return va + (vb - va) * (x - a) / (b - a); }
  return S[S.length - 1][1];
};
export const val = (S, x) => S.find(r => r[0] === x)[1];
export const RUN = 30;                       // every scene's run, s, except the city models (one slot per model)
export const runU = c => frac(c / RUN);

// ---------- the cover and 6.2: the world's urban share (UN DESA, World Urbanization Prospects 2018) ----------
// 30% urban in 1950, 55% in 2018, 68% projected for 2050; 751 million city dwellers in 1950, 4.2 billion in 2018
export const WORLD = [[1950, 30], [2018, 55], [2050, 68]];
export const URBAN_POP = { 1950: 0.751, 2018: 4.2 };              // billions
export const COVER = { from: 1950, to: 2050 };
export const coverYear = c => COVER.from + (COVER.to - COVER.from) * arc(runU(c));
// the cover's city (hypothetical): a 13 × 13 grid of blocks; built out to a radius that grows with the world's urban
// share, tallest at the centre (the density gradient), the CBD the blocks within CBD_R
export const CITY = { n: 13, step: 1.0, cbd: 2.3, h0: 4.6, fall: 1.6 };
export const builtR = share => 1.2 + 6.8 * (share - 25) / (70 - 25);
export const blockH = d => 0.15 + CITY.h0 * Math.exp(-d / CITY.fall);
export const TRAINS = 2;                    // trains each way on the cover's lines, a run

// urban share by region, 2018 (WUP 2018). Asia "nearly 50%", given as 50.
export const REGIONS = [
  { key: 'na', name: "北美洲", u: 82 }, { key: 'la', name: "拉丁美洲與加勒比地區", u: 81 },
  { key: 'eu', name: "歐洲", u: 74 }, { key: 'oc', name: "大洋洲", u: 68 }, { key: 'as', name: "亞洲", u: 50 }, { key: 'af', name: "非洲", u: 43 },
];
const R_NA = ['USA', 'Canada', 'Greenland'];
const R_LA = ['Mexico', 'Guatemala', 'Honduras', 'El Salvador', 'Nicaragua', 'Costa Rica', 'Panama', 'Cuba', 'Colombia', 'Venezuela', 'Guyana', 'Suriname', 'Ecuador', 'Peru', 'Brazil', 'Bolivia', 'Paraguay', 'Chile', 'Argentina', 'Uruguay'];
const R_EU = ['Norway', 'Russia', 'Finland', 'Sweden', 'Iceland', 'Estonia', 'United Kingdom', 'Denmark', 'Latvia', 'Lithuania', 'Belarus', 'Ireland', 'Netherlands', 'Germany', 'Poland', 'Belgium', 'Ukraine', 'France', 'Austria', 'Slovakia', 'Switzerland', 'Italy', 'Hungary', 'Romania', 'Croatia', 'Bosnia and Herz.', 'Serbia', 'Spain', 'Montenegro', 'Bulgaria', 'Portugal', 'Albania', 'Greece'];
const R_OC = ['Australia', 'New Zealand', 'Papua New Guinea', 'Solomon Is.', 'New Caledonia'];
const R_AF = ['Algeria', 'Tunisia', 'Morocco', 'Libya', 'Egypt', 'W. Sahara', 'Mauritania', 'Mali', 'Niger', 'Chad', 'Sudan', 'Senegal', 'Eritrea', 'Gambia', 'Burkina Faso', 'Nigeria', 'Ethiopia', 'Guinea', 'Benin', 'Djibouti', 'Sierra Leone', "Côte d'Ivoire", 'Ghana', 'Togo', 'Cameroon', 'Central African Rep.', 'S. Sudan', 'Somaliland', 'Liberia', 'Kenya', 'Somalia', 'Congo', 'Dem. Rep. Congo', 'Uganda', 'Gabon', 'Burundi', 'Tanzania', 'Angola', 'Zambia', 'Mozambique', 'Malawi', 'Madagascar', 'Namibia', 'Zimbabwe', 'Botswana', 'South Africa', 'eSwatini', 'Lesotho'];
// a country (Natural Earth name on the map) → its region's key; every other country on the map is Asia
export const regionOf = c => R_NA.includes(c) ? 'na' : R_LA.includes(c) ? 'la' : R_EU.includes(c) ? 'eu' : R_OC.includes(c) ? 'oc' : R_AF.includes(c) ? 'af' : 'as';
export const regionU = k => REGIONS.find(r => r.key === k).u;
// the largest urban agglomerations, millions, 2018 and projected 2030 (WUP 2018, "The World's Cities in 2018")
export const MEGA = [
  { name: "東京", lon: 139.7, lat: 35.7, p18: 37.47, p30: 36.57 }, { name: "德里", lon: 77.2, lat: 28.6, p18: 28.51, p30: 38.94 },
  { name: "上海", lon: 121.5, lat: 31.2, p18: 25.58, p30: 32.87 }, { name: "聖保羅", lon: -46.6, lat: -23.5, p18: 21.65, p30: 23.82 },
  { name: "墨西哥城", lon: -99.1, lat: 19.4, p18: 21.58, p30: 24.11 }, { name: "開羅", lon: 31.2, lat: 30.0, p18: 20.08, p30: 25.52 },
  { name: "孟買", lon: 72.9, lat: 19.1, p18: 19.98, p30: 24.57 }, { name: "北京", lon: 116.4, lat: 39.9, p18: 19.62, p30: 24.28 },
  { name: "達卡", lon: 90.4, lat: 23.8, p18: 19.58, p30: 28.08 }, { name: "紐約", lon: -74.0, lat: 40.7, p18: 18.82, p30: 19.96 },
];
export const MEGACITIES = { 2018: 33, 2030: 43, min: 10 };   // cities of 10 million or more (WUP 2018)
export const UNDER500K = "將近一半";                     // of urban dwellers live in settlements under 500,000 (WUP 2018)
export const urbanYear = c => 2018 + 12 * smooth(0.45, 0.8, runU(c)) * (1 - smooth(0.9, 1, runU(c)));
export const megaAt = (m, y) => m.p18 + (m.p30 - m.p18) * (y - 2018) / 12;
export const urbanRise = c => smooth(0.04, 0.4, runU(c)) * (1 - smooth(0.9, 1, runU(c)));
// the projected growth in urban dwellers, 2018–2050, millions (WUP 2018 press release)
export const GROWTH = { india: 416, china: 255, nigeria: 189, share: 35 };

// ---------- 6.1 the first urban hearths: dates are approximate (BCE as negative years) ----------
// Uruk: Britannica (a city by about 3500 BCE); Memphis: Egypt's first capital, about 3100 BCE; Mohenjo-daro: the
// Harappan urban phase, about 2600 BCE; Caral (Norte Chico, Peru): radiocarbon dates near 2600 BCE (Shady, 2001);
// Erlitou (Huang He): about 1900 BCE; San Lorenzo (Olmec, Mesoamerica): about 1200 BCE
export const HEARTHS = [
  { key: 'meso', name: "美索不達米亞", city: "烏魯克", y: -3500, lon: 45.6, lat: 31.3, river: "底格里斯河與幼發拉底河" },
  { key: 'nile', name: "尼羅河谷", city: "曼菲斯", y: -3100, lon: 31.25, lat: 29.85, river: "尼羅河" },
  { key: 'indus', name: "印度河谷", city: 'Mohenjo-daro', y: -2600, lon: 68.1, lat: 27.3, river: "印度河" },
  { key: 'peru', name: "秘魯(北奇科)", city: "卡拉爾", y: -2600, lon: -77.5, lat: -10.9, river: "蘇佩河" },
  { key: 'huang', name: "黃河", city: "二里頭", y: -1900, lon: 112.7, lat: 34.7, river: "黃河" },
  { key: 'olmec', name: "中美洲文化區", city: "聖羅倫佐(奧爾梅克)", y: -1200, lon: -94.7, lat: 17.8, river: "夸察夸爾科斯河" },
];
// the rivers drawn in blue, [lon, lat] (traced from the map, roughly)
export const RIVERS = [
  { name: "底格里斯河", pts: [[42.7, 37.1], [43.1, 36.3], [44.4, 33.3], [46.4, 32.5], [47.4, 31.0]] },
  { name: "幼發拉底河", pts: [[38.5, 37.0], [40.1, 35.3], [42.5, 34.4], [44.3, 32.5], [46.3, 31.0], [47.5, 30.5]] },
  { name: "尼羅河", pts: [[32.5, 15.6], [33.6, 19.0], [31.3, 21.8], [32.9, 24.1], [32.8, 26.0], [31.2, 29.9], [31.0, 31.4]] },
  { name: "印度河", pts: [[74.0, 35.5], [72.3, 33.9], [71.1, 31.0], [69.3, 28.5], [68.3, 25.5], [67.5, 24.0]] },
  { name: "黃河", pts: [[103.8, 36.1], [106.8, 39.5], [110.5, 40.6], [110.6, 35.6], [113.6, 34.9], [117.0, 36.6], [118.9, 37.7]] },
];
export const HEARTH = { from: -4000, to: -1000 };
export const hearthYear = c => HEARTH.from + (HEARTH.to - HEARTH.from) * arc(runU(c));
export const bce = y => `${Math.round(-y)} BCE`;

// ---------- 6.3 world cities: GaWC 2020 (Globalization and World Cities Research Network, Loughborough), 707 cities ranked
// by the offices of advanced producer services (finance, law, accounting, advertising, consulting) ----------
export const GAWC = { year: 2020, cities: 707 };
export const WORLD_CITIES = [
  { name: "倫敦", tier: 'Alpha++', lon: -0.1, lat: 51.5 }, { name: "紐約", tier: 'Alpha++', lon: -74.0, lat: 40.7 },
  { name: 'Hong Kong', tier: 'Alpha+', lon: 114.2, lat: 22.3 }, { name: "新加坡", tier: 'Alpha+', lon: 103.8, lat: 1.35 },
  { name: "上海", tier: 'Alpha+', lon: 121.5, lat: 31.2 }, { name: "北京", tier: 'Alpha+', lon: 116.4, lat: 39.9 },
  { name: "杜拜", tier: 'Alpha+', lon: 55.3, lat: 25.2 }, { name: "巴黎", tier: 'Alpha+', lon: 2.35, lat: 48.86 },
  { name: "東京", tier: 'Alpha+', lon: 139.7, lat: 35.7 },
  { name: "雪梨", tier: 'Alpha', lon: 151.2, lat: -33.9 }, { name: "洛杉磯", tier: 'Alpha', lon: -118.2, lat: 34.1 },
  { name: "多倫多", tier: 'Alpha', lon: -79.4, lat: 43.7 }, { name: "孟買", tier: 'Alpha', lon: 72.9, lat: 19.1 },
  { name: "阿姆斯特丹", tier: 'Alpha', lon: 4.9, lat: 52.4 }, { name: "米蘭", tier: 'Alpha', lon: 9.2, lat: 45.5 },
  { name: "法蘭克福", tier: 'Alpha', lon: 8.7, lat: 50.1 }, { name: "墨西哥城", tier: 'Alpha', lon: -99.1, lat: 19.4 },
  { name: "聖保羅", tier: 'Alpha', lon: -46.6, lat: -23.5 }, { name: "芝加哥", tier: 'Alpha', lon: -87.6, lat: 41.9 },
  { name: "吉隆坡", tier: 'Alpha', lon: 101.7, lat: 3.1 }, { name: "馬德里", tier: 'Alpha', lon: -3.7, lat: 40.4 },
  { name: "莫斯科", tier: 'Alpha', lon: 37.6, lat: 55.8 }, { name: "雅加達", tier: 'Alpha', lon: 106.8, lat: -6.2 },
  { name: "布魯塞爾", tier: 'Alpha', lon: 4.35, lat: 50.85 },
];
export const TIERS = ['Alpha++', 'Alpha+', 'Alpha'];
export const TIER_H = { 'Alpha++': 3.0, 'Alpha+': 1.9, 'Alpha': 1.0 };
export const tierOf = t => WORLD_CITIES.filter(c => c.tier === t).map(c => c.name);
// the flows drawn between the top cities (blue): each pair a lane of money, people and information
export const FLOWS = [["倫敦", "紐約"], ["倫敦", "東京"], ["紐約", "洛杉磯"], ['Hong Kong', "東京"], ["倫敦", 'Hong Kong'], ["倫敦", "杜拜"],
  ["倫敦", "新加坡"], ["紐約", "聖保羅"], ['Hong Kong', "上海"], ["巴黎", "紐約"], ["杜拜", "孟買"], ["新加坡", "雪梨"]];
export const PULSES = 2;   // packets on each lane at once; each crosses PULSE_N times a run
export const PULSE_N = 3;

// ---------- 6.4 size and distribution ----------
// the ten largest US metropolitan statistical areas, 2020 Census (millions)
export const MSA = [
  ["紐約", 20.14], ["洛杉磯", 13.20], ["芝加哥", 9.62], ["達拉斯—沃思堡", 7.64], ["休士頓", 7.12],
  ["華盛頓", 6.39], ["費城", 6.25], ["邁阿密", 6.14], ["亞特蘭大", 6.09], ["Boston", 4.94],
];
// the rank-size rule: the nth city has 1/n of the largest's population
export const rankSize = n => MSA[0][1] / n;
// a primate city: the largest built-up areas of England and Wales, 2011 Census (ONS), millions
export const PRIMATE = [["大倫敦", 9.79], ["大曼徹斯特", 2.55], ["西米德蘭茲", 2.44]];
export const primacy = PRIMATE[0][1] / PRIMATE[1][1];
// the gravity model: interaction ∝ P1·P2 / d² (hypothetical towns on the page)
export const gravity = (p1, p2, d) => p1 * p2 / (d * d);
export const GRAV = { a: { name: 'A', p: 400000 }, b: { name: 'B', p: 100000 }, c: { name: 'C', p: 200000 }, dAB: 50, dAC: 100 };
// Christaller: a k = 3 lattice (hypothetical), market areas of a city, its towns and their villages
export const CHRIST = { hexR: 3.3, townR: 1.9, ranges: 3 };   // ranges: rings sent out each run
export const rangeU = c => frac(CHRIST.ranges * c / RUN);
export const rankYear = c => arc(runU(c), 0.04, 0.6);       // 0..1, bars rising rank by rank

// ---------- 6.5 the internal structure of cities: seven models, each held in turn ----------
// zones: ring [r0, r1], sector [r0, r1, a0, a1] (degrees, 0 = east, counterclockwise as seen from above), disc [cx, cz, r]
// (cz positive is south, toward the reader). pal: red the core of commerce, blue the wealthiest housing, dark industry,
// disamenity and squatter land, paper and base the rest. h: the zone's height (taller nearer the centre of activity).
export const MODELS = [
  { key: 'burgess', name: "同心圓模型", who: "歐內斯特·伯吉斯,1925 年(芝加哥)", zones: [
    { name: "中心商業區", short: 'CBD', pal: 'red', h: 1.0, ring: [0, 1] },
    { name: "過渡帶:工廠、分租公寓、新移民", short: "過渡帶", pal: 'dark', h: 0.55, ring: [1, 2] },
    { name: "工人住宅帶", short: "工人住宅", pal: 'paper', h: 0.42, ring: [2, 3] },
    { name: "較好的住宅帶(中產階級)", short: "較好的住宅", pal: 'base', h: 0.32, ring: [3, 4] },
    { name: "通勤帶:郊區與衛星城鎮", short: "通勤帶", pal: 'blue', h: 0.22, ring: [4, 5] },
  ] },
  { key: 'hoyt', name: "扇形模型", who: "荷馬·霍伊特,1939 年", zones: [
    { name: "中心商業區", short: 'CBD', pal: 'red', h: 1.0, ring: [0, 1] },
    { name: "批發與輕工業(沿鐵路線)", short: "輕工業", pal: 'dark', h: 0.55, sector: [1, 5, -20, 25] },
    { name: "低階層住宅區", short: 'low-class', pal: 'paper', h: 0.4, sector: [1, 5, 25, 80] },
    { name: "中產階級住宅區", short: 'middle-class', pal: 'base', h: 0.32, sector: [1, 5, 80, 115] },
    { name: "高階層住宅區(沿著最好的土地與道路)", short: 'high-class', pal: 'blue', h: 0.3, sector: [1, 5, 115, 160] },
    { name: "中產階級住宅區", short: 'middle-class', pal: 'base', h: 0.32, sector: [1, 5, 160, 205] },
    { name: "低階層住宅區", short: 'low-class', pal: 'paper', h: 0.4, sector: [1, 5, 205, 260] },
    { name: "中產階級住宅區", short: 'middle-class', pal: 'base', h: 0.32, sector: [1, 5, 260, 300] },
    { name: "低階層住宅區", short: 'low-class', pal: 'paper', h: 0.4, sector: [1, 5, 300, 340] },
  ] },
  { key: 'nuclei', name: "多核心模型", who: "喬恩西·哈里斯與愛德華·烏爾曼,1945 年", zones: [
    { name: "中產階級住宅區", short: 'middle-class', pal: 'base', h: 0.24, ring: [0, 5] },
    { name: "低階層住宅區", short: 'low-class', pal: 'paper', h: 0.34, disc: [0.9, -0.3, 1.9] },
    { name: "批發與輕工業", short: "輕工業", pal: 'dark', h: 0.5, disc: [1.6, -1.6, 0.85] },
    { name: "中心商業區", short: 'CBD', pal: 'red', h: 1.0, disc: [0, 0, 0.8] },
    { name: "高階層住宅區", short: 'high-class', pal: 'blue', h: 0.32, disc: [-2.3, 1.6, 1.3] },
    { name: "重工業", short: "重工業", pal: 'dark', h: 0.6, disc: [3.0, 1.9, 0.95] },
    { name: "外圍商業區", short: "外圍商業", pal: 'red', h: 0.7, disc: [-2.6, -1.7, 0.6] },
    { name: "住宅郊區", short: "住宅郊區", pal: 'blue', h: 0.3, disc: [-0.6, 3.7, 0.75] },
    { name: "工業郊區", short: "工業郊區", pal: 'dark', h: 0.5, disc: [3.4, -2.8, 0.7] },
  ] },
  { key: 'galactic', name: "銀河城市(周邊)模型", who: "喬恩西·哈里斯,1997 年(承襲皮爾斯·路易斯,1983 年)", zones: [
    { name: "郊區住宅區", short: "郊區住宅", pal: 'base', h: 0.2, ring: [0, 5] },
    { name: "中心城市", short: "中心城市", pal: 'paper', h: 0.42, ring: [0, 1.7] },
    { name: "舊核心的中心商業區", short: 'CBD', pal: 'red', h: 1.0, ring: [0, 0.6] },
    { name: "環狀公路(環城公路)", short: 'beltway', pal: 'ink', h: 0.3, ring: [3.0, 3.2] },
    { name: "邊緣城市:位於環城公路交流道的辦公樓與購物中心", short: "邊緣城市", pal: 'red', h: 0.8, disc: [3.1, 0, 0.55] },
    { name: "邊緣城市:位於環城公路交流道的辦公樓與購物中心", short: "邊緣城市", pal: 'red', h: 0.8, disc: [-1.55, -2.68, 0.55] },
    { name: "邊緣城市:位於環城公路交流道的辦公樓與購物中心", short: "邊緣城市", pal: 'red', h: 0.8, disc: [-1.55, 2.68, 0.55] },
    { name: "機場園區", short: 'airport', pal: 'dark', h: 0.36, disc: [2.2, -2.2, 0.6] },
    { name: "辦公與工業園區", short: "辦公園區", pal: 'dark', h: 0.4, disc: [2.2, 2.2, 0.5] },
    { name: "高所得郊區", short: "高所得郊區", pal: 'blue', h: 0.3, disc: [-3.6, 0, 0.8] },
  ] },
  { key: 'latin', name: "拉丁美洲城市模型", who: "恩斯特·格里芬與賴瑞·福特,1980 年(福特修訂,1996 年)", zones: [
    { name: "成熟帶:較老、建得較好的住宅", short: "成熟帶", pal: 'base', h: 0.42, ring: [0.8, 2] },
    { name: "原地增建帶:正在逐步加蓋的住宅", short: "原地增建", pal: 'paper', h: 0.32, ring: [2, 3.3] },
    { name: "外圍違建聚落帶", short: "違建聚落", pal: 'dark', h: 0.16, ring: [3.3, 5] },
    { name: "菁英住宅區", short: "菁英住宅", pal: 'blue', h: 0.48, sector: [0.8, 5, -28, 28] },
    { name: "商業主軸(主軸)", short: 'spine', pal: 'red', h: 0.7, sector: [0.8, 5, -7, 7] },
    { name: "不利環境區:最貧瘠的土地,沿著溝壑或鐵路線", short: "不利環境區", pal: 'dark', h: 0.12, sector: [0.8, 5, 155, 178] },
    { name: "中心商業區與市場", short: 'CBD', pal: 'red', h: 1.0, ring: [0, 0.8] },
    { name: "Periférico(環城公路)", short: 'periférico', pal: 'ink', h: 0.36, ring: [3.25, 3.4] },
    { name: "工業園區", short: "工業園區", pal: 'dark', h: 0.44, disc: [2.4, -1.7, 0.5] },
  ] },
  { key: 'african', name: "非洲城市模型", who: "哈姆·德布利,1977 年", zones: [
    { name: "混居族群社區", short: "混居族群", pal: 'base', h: 0.3, ring: [1.3, 3.6] },
    { name: "邊緣的非正式聚落", short: "非正式聚落", pal: 'dark', h: 0.14, ring: [3.6, 5] },
    { name: "族群社區", short: "族群社區", pal: 'paper', h: 0.36, sector: [1.3, 3.6, 30, 80] },
    { name: "族群社區", short: "族群社區", pal: 'paper', h: 0.36, sector: [1.3, 3.6, 120, 170] },
    { name: "族群社區", short: "族群社區", pal: 'paper', h: 0.36, sector: [1.3, 3.6, 220, 260] },
    { name: "採礦與製造區", short: "採礦與製造", pal: 'dark', h: 0.55, sector: [1.3, 5, -40, 0] },
    { name: "殖民時期中心商業區:高樓、銀行、政府機關", short: "殖民中心商業區", pal: 'red', h: 1.0, disc: [0.42, -0.35, 0.55] },
    { name: "傳統中心商業區:低矮建築、較古老的貿易", short: "傳統中心商業區", pal: 'red', h: 0.55, disc: [-0.5, -0.3, 0.5] },
    { name: "市集區:露天與非正式的交易", short: "市集區", pal: 'red', h: 0.35, disc: [0, 0.55, 0.5] },
    { name: "衛星鎮區", short: "衛星鎮區", pal: 'dark', h: 0.26, disc: [-3.0, 3.3, 0.6] },
  ] },
  { key: 'seasian', name: "東南亞城市模型", who: "泰倫斯·麥基,1967 年", zones: [
    { name: "邊緣的市場園藝", short: "市場園藝", pal: 'paper', h: 0.12, ring: [3.8, 5] },
    { name: "混合土地使用區", short: "混合土地使用", pal: 'base', h: 0.3, ring: [1.8, 3.8] },
    { name: "港口區", short: "港口區", pal: 'red', h: 1.0, ring: [0, 0.7] },
    { name: "西方商業區", short: "西方商業", pal: 'red', h: 0.7, sector: [0.7, 1.8, 0, 120] },
    { name: "外來商業區(華人商人)", short: "外來商業", pal: 'paper', h: 0.6, sector: [0.7, 1.8, 120, 240] },
    { name: "政府區", short: 'government', pal: 'base', h: 0.55, sector: [0.7, 1.8, 240, 360] },
    { name: "高階層住宅區", short: 'high-class', pal: 'blue', h: 0.36, sector: [1.8, 3.8, 40, 85] },
    { name: "新郊區", short: "新郊區", pal: 'blue', h: 0.24, disc: [-3.2, -2.6, 0.7] },
    { name: "違建區", short: "違建區", pal: 'dark', h: 0.14, disc: [-2.9, 1.6, 0.6] },
    { name: "違建區", short: "違建區", pal: 'dark', h: 0.14, disc: [2.6, 2.4, 0.55] },
    { name: "工業區", short: "工業區", pal: 'dark', h: 0.42, disc: [3.6, -2.2, 0.6] },
  ] },
];
export const SLOT = 8;                                   // seconds each model is held
export const MODEL_RUN = SLOT * MODELS.length;
export const modelAt = c => { const t = frac(c / MODEL_RUN) * MODELS.length, k = Math.floor(t); return { k, u: t - k }; };
export const modelOf = key => MODELS.find(m => m.key === key);

// ---------- 6.6 density and land use: bid rent along a transect from the CBD (hypothetical) ----------
// rent each user will pay per square meter (hypothetical), falling with distance d (km) from the center
export const BID = [
  { key: 'com', name: "商業(辦公室、商店)", a: 100, b: 40 },
  { key: 'res', name: "住宅", a: 40, b: 6 },
  { key: 'ag', name: "農業", a: 10, b: 0.5 },
];
export const bid = (k, d) => { const r = BID.find(x => x.key === k); return Math.max(r.a - r.b * d, 0); };
export const cross = (k1, k2) => { const a = BID.find(x => x.key === k1), b = BID.find(x => x.key === k2); return (a.a - b.a) / (a.b - b.b); };
export const D_CR = cross('com', 'res'), D_RA = cross('res', 'ag');
export const TRANSECT = 9;                               // km drawn
export const useAt = d => d < D_CR ? 'com' : d < D_RA ? 'res' : 'ag';
export const topBid = d => Math.max(...BID.map(r => bid(r.key, d)));
// residential density along the transect: high near the center, medium, then low (housing units per hectare,
// typical ranges: high 50+, medium 15–50, low under 15)
export const DENS = [
  { key: 'high', name: "高密度:公寓大樓", level: "高密度", type: 'apartment towers', from: D_CR, to: 2.8, du: 120 },
  { key: 'med', name: "中密度:連棟住宅與雙拼住宅", level: "中密度", type: 'row houses and duplexes', from: 2.8, to: 4.1, du: 30 },
  { key: 'low', name: "低密度:建在地塊上的獨棟住宅", level: "低密度", type: 'detached houses on lots', from: 4.1, to: D_RA, du: 8 },
];
export const probeD = c => sweep(c, 0.2, TRANSECT - 0.2, RUN);

// ---------- 6.7 infrastructure (a hypothetical city) ----------
export const INFRA = { stations: 5, trains: 2, flows: 14 };
export const trainU = (c, j) => sweep(c + j * RUN / 2, 0, 1, RUN / 2);

// ---------- 6.8 sustainability: the same 48 households, sprawled and compact (hypothetical) ----------
export const HH = 48;
export const LOT = { sprawl: 0.25, compact: 0.03 };       // hectares of land per household, roads included
export const land = k => HH * LOT[k];
export const builtU = c => arc(runU(c), 0.04, 0.6);

// ---------- 6.9 urban data: city populations at each census (US Census Bureau, decennial counts) ----------
export const DETROIT = [[1950, 1849568], [1960, 1670144], [1970, 1511482], [1980, 1203339], [1990, 1027974], [2000, 951270], [2010, 713777], [2020, 639111]];
export const HOUSTON = [[1950, 596163], [1960, 938219], [1970, 1232802], [1980, 1595138], [1990, 1630553], [2000, 1953631], [2010, 2099451], [2020, 2304580]];
export const dataYear = c => 1950 + 70 * arc(runU(c));
export const change = (S, a, b) => (val(S, b) - val(S, a)) / val(S, a) * 100;

// ---------- 6.10 challenges of urban change: one neighborhood over ninety years (hypothetical) ----------
// grades as the Home Owners' Loan Corporation drew them in the 1930s: A "best", B "still desirable", C "declining",
// D "hazardous" (outlined in red: redlined). The phases of the run, with the neighborhood's rent index (1930 = 100).
export const GRADES = ['A', 'B', 'C', 'D'];
export const PHASES = [
  { key: 'redline', a: 0.0, name: "1930 年代:評為 D 級,被劃紅線", y: 1937 },
  { key: 'filter', a: 0.25, name: "1950 年代–1970 年代:撤資與住宅降級過濾", y: 1965 },
  { key: 'gentrify', a: 0.55, name: "2000 年代:仕紳化", y: 2010 },
  { key: 'now', a: 0.85, name: "今日:租金上漲,老居民被迫遷離", y: 2024 },
];
export const RENT = [[1937, 100], [1965, 80], [1990, 75], [2010, 160], [2024, 230]];
export const phaseAt = c => { const u = runU(c); let p = PHASES[0]; for (const q of PHASES) if (u >= q.a) p = q; return p; };
export const changeYear = c => 1937 + (2024 - 1937) * smooth(0.04, 0.88, runU(c));
export const HOOD = { cols: 8, rows: 6 };                 // lots; the D zone is the right-hand three columns

// ---------- 6.11 challenges of sustainability: a brownfield cleaned and rebuilt (hypothetical) ----------
export const BROWN = [
  { key: 'factory', a: 0.0, name: "一座關閉的工廠:底下的土壤受到污染" },
  { key: 'clean', a: 0.3, name: "整治:受污染的土壤被挖走,場地加以覆蓋封存" },
  { key: 'build', a: 0.55, name: "再開發:住宅、商店與公園" },
];
export const brownAt = c => { const u = runU(c); let p = BROWN[0]; for (const q of BROWN) if (u >= q.a) p = q; return p; };
// the US Environmental Protection Agency's estimate of US brownfields
export const EPA = { brownfields: 450000 };
