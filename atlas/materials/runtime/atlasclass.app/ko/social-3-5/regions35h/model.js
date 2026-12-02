// Regions of the United States: every number and place the pages, figure, readouts and plates use. Pure functions of the
// clock. C3 indicators taught (not shown to students): D2.Geo.2.3-5 (places and regions), D2.Geo.3.3-5 (where
// resources and people are), D2.Geo.4.3-5 and 5.3-5 (how land and climate shape a region), D2.Civ.1.3-5 (a state's
// government). The five regions are National Geographic Education's grouping; schools use several, so a few border
// states (Delaware, Maryland, West Virginia) are placed differently elsewhere. Sources: USGS (rivers and mountains),
// EIA (Texas the top crude-oil state, Wyoming the top coal state since 1988), USDA NASS (Iowa a leading corn state,
// Washington the top apple state), NOAA Fisheries (Maine lobster). Capitals and largest cities: the US Census Bureau.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const v = clamp01((u - a) / (b - a)); return v * v * (3 - 2 * v); };

export const RUN = 20;
export const STILL = 9;
export const U = c => frac(c / RUN);

// ---------- the five regions (and the 50 states) ----------
export const REGIONS = [
  { key: 'west', name: "서부", states: ['WA', 'OR', 'CA', 'NV', 'ID', 'MT', 'WY', 'UT', 'CO', 'AK', 'HI'] },
  { key: 'southwest', name: "남서부", states: ['AZ', 'NM', 'TX', 'OK'] },
  { key: 'midwest', name: "중서부", states: ['ND', 'SD', 'NE', 'KS', 'MN', 'IA', 'MO', 'WI', 'IL', 'MI', 'IN', 'OH'] },
  { key: 'southeast', name: "남동부", states: ['AR', 'LA', 'MS', 'AL', 'TN', 'KY', 'WV', 'VA', 'NC', 'SC', 'GA', 'FL'] },
  { key: 'northeast', name: "북동부", states: ['PA', 'NY', 'NJ', 'DE', 'MD', 'CT', 'RI', 'MA', 'VT', 'NH', 'ME'] },
];
export const STATES = REGIONS.reduce((n, r) => n + r.states.length, 0);   // 50
export const regionOf = st => REGIONS.findIndex(r => r.states.includes(st));
export const regionAt = c => Math.floor(U(c) * REGIONS.length);
export const NAMES = { WA: "워싱턴", OR: "오리건", CA: "캘리포니아", NV: "네바다", ID: "아이다호", MT: "몬태나", WY: "와이오밍", UT: "유타", CO: "콜로라도", AK: "알래스카", HI: "하와이",
  AZ: "애리조나", NM: "뉴멕시코", TX: "텍사스", OK: "오클라호마", ND: "노스다코타", SD: "사우스다코타", NE: "네브래스카", KS: "캔자스", MN: "미네소타", IA: "아이오와", MO: "미주리",
  WI: "위스콘신", IL: "일리노이", MI: "미시간", IN: "인디애나", OH: "오하이오", AR: "아칸소", LA: "루이지애나", MS: "미시시피", AL: "앨라배마", TN: "테네시", KY: "켄터키",
  WV: "웨스트버지니아", VA: "버지니아", NC: "노스캐롤라이나", SC: "사우스캐롤라이나", GA: "조지아", FL: "플로리다", PA: "펜실베이니아", NY: "뉴욕", NJ: "뉴저지", DE: "델라웨어",
  MD: "메릴랜드", CT: "코네티컷", RI: "로드아일랜드", MA: "매사추세츠", VT: "버몬트", NH: "뉴햄프셔", ME: "메인" };

// ---------- 2.1 landforms: mountain ranges as ridges along their spines [lon, lat], for the figure (schematic) ----------
export const RANGES = [
  { name: "로키산맥", spine: [[-105.8, 32.5], [-105.6, 37], [-106.5, 40], [-109.5, 43.5], [-113, 47], [-114.5, 49]], w: 2.4, h: 1 },
  { name: "시에라네바다산맥과 캐스케이드산맥", spine: [[-118.2, 35.5], [-120, 38.5], [-121.5, 41.5], [-121.8, 45], [-121.3, 49]], w: 0.9, h: 0.8 },
  { name: "애팔래치아산맥", spine: [[-86, 33.8], [-83.5, 35.6], [-80.5, 37.6], [-78, 39.8], [-75.5, 41.6], [-73.2, 43.2], [-71.2, 44.5], [-69.5, 45.6]], w: 1.2, h: 0.45 },
];
const segDist = (p, a, b) => { const k = Math.cos(p[1] * Math.PI / 180), ax = (b[0] - a[0]) * k, ay = b[1] - a[1], px = (p[0] - a[0]) * k, py = p[1] - a[1], t = clamp01((px * ax + py * ay) / (ax * ax + ay * ay)); return Math.hypot(px - t * ax, py - t * ay); };
// a tile's height, 0 (plains) to 1 (the high Rockies)
export function elev(lon, lat) {
  let e = 0;
  for (const r of RANGES) { let d = Infinity; for (let i = 1; i < r.spine.length; i++) d = Math.min(d, segDist([lon, lat], r.spine[i - 1], r.spine[i])); e = Math.max(e, r.h * Math.exp(-((d / r.w) ** 2))); }
  return e;
}
// the Mississippi, from Lake Itasca (Minnesota) to the Gulf of Mexico
export const MISSISSIPPI = [[-95.21, 47.24], [-94.2, 46.4], [-93.27, 44.98], [-91.8, 44.1], [-91.2, 43.0], [-90.6, 41.5], [-91.1, 40.4], [-90.2, 38.63], [-89.4, 37.0], [-90.05, 35.15], [-91.1, 33.6], [-90.88, 32.35], [-91.19, 30.45], [-90.07, 29.95], [-89.25, 29.15]];
export const flow = c => smooth(0.05, 0.7, U(c)) * (1 - smooth(0.9, 0.99, U(c)));   // how much of the river is drawn
export const LAKES = [["위쪽(상)", -87.5, 47.7], ["미시간", -87.1, 43.9], ["휴런호", -82.3, 44.9], ["이리호", -81.2, 42.2], ["온타리오호", -77.9, 43.6]];

// ---------- 2.3 natural resources: [what, kind, region key, lon, lat, state] ----------
export const RESOURCES = [
  ['Oil', 'nonrenewable', 'southwest', -101.5, 31.8, 'TX'],
  ['Coal', 'nonrenewable', 'west', -105.5, 44.0, 'WY'],
  ['Corn', 'renewable', 'midwest', -93.5, 42.0, 'IA'],
  ['Apples', 'renewable', 'west', -120.5, 47.3, 'WA'],
  ['Forests', 'renewable', 'west', -122.5, 44.0, 'OR'],
  ["생선과 바닷가재", 'renewable', 'northeast', -68.8, 44.6, 'ME'],
];
export const RENEW = RESOURCES.filter(r => r[1] === 'renewable').length;
export const pump = c => Math.sin(TAU * 4 * U(c));          // the oil pump nods four times a run
export const sway = c => Math.sin(TAU * 2 * U(c));

// ---------- 2.4 states and capitals: [state, capital, lon, lat, largest city, lon, lat] ----------
export const CAPITALS = [
  ['NY', "올버니", -73.76, 42.65, "뉴욕시", -74.01, 40.71],
  ['CA', "새크라멘토", -121.49, 38.58, "로스앤젤레스", -118.24, 34.05],
  ['TX', "오스틴", -97.74, 30.27, "휴스턴", -95.37, 29.76],
  ['FL', "탤러해시", -84.28, 30.44, "잭슨빌", -81.66, 30.33],
  ['IL', "스프링필드", -89.65, 39.8, "시카고", -87.63, 41.88],
  ['OH', "콜럼버스", -83.0, 39.96, "콜럼버스", -83.0, 39.96],
];
export const capAt = c => Math.floor(U(c) * CAPITALS.length);
