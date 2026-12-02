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
  { key: 'west', name: "西部", states: ['WA', 'OR', 'CA', 'NV', 'ID', 'MT', 'WY', 'UT', 'CO', 'AK', 'HI'] },
  { key: 'southwest', name: "西南部", states: ['AZ', 'NM', 'TX', 'OK'] },
  { key: 'midwest', name: "中西部", states: ['ND', 'SD', 'NE', 'KS', 'MN', 'IA', 'MO', 'WI', 'IL', 'MI', 'IN', 'OH'] },
  { key: 'southeast', name: "東南部", states: ['AR', 'LA', 'MS', 'AL', 'TN', 'KY', 'WV', 'VA', 'NC', 'SC', 'GA', 'FL'] },
  { key: 'northeast', name: "東北部", states: ['PA', 'NY', 'NJ', 'DE', 'MD', 'CT', 'RI', 'MA', 'VT', 'NH', 'ME'] },
];
export const STATES = REGIONS.reduce((n, r) => n + r.states.length, 0);   // 50
export const regionOf = st => REGIONS.findIndex(r => r.states.includes(st));
export const regionAt = c => Math.floor(U(c) * REGIONS.length);
export const NAMES = { WA: "華盛頓", OR: "奧勒岡", CA: "加利福尼亞", NV: "內華達州", ID: "愛達荷州", MT: "蒙大拿州", WY: "懷俄明州", UT: "猶他州", CO: "科羅拉多", AK: "阿拉斯加", HI: "夏威夷",
  AZ: "亞利桑那州", NM: "新墨西哥", TX: "德克薩斯", OK: "奧克拉荷馬州", ND: "北達科他州", SD: "南達科他州", NE: "內布拉斯加州", KS: "堪薩斯", MN: "明尼蘇達", IA: "愛荷華", MO: "密蘇里",
  WI: "威斯康辛", IL: "伊利諾州", MI: "密西根州", IN: "印第安納州", OH: "俄亥俄州", AR: "阿肯色", LA: "路易斯安那", MS: "密西西比", AL: "阿拉巴馬", TN: "田納西", KY: "肯塔基",
  WV: "西維吉尼亞", VA: "維吉尼亞", NC: "北卡羅來納", SC: "南卡羅來納", GA: "喬治亞", FL: "佛羅里達", PA: "賓夕法尼亞", NY: "紐約", NJ: "紐澤西", DE: "德拉瓦",
  MD: "馬里蘭", CT: "康乃狄克", RI: "羅德島", MA: "麻薩諸塞", VT: "佛蒙特", NH: "新罕布夏", ME: "緬因" };

// ---------- 2.1 landforms: mountain ranges as ridges along their spines [lon, lat], for the figure (schematic) ----------
export const RANGES = [
  { name: "洛磯山脈", spine: [[-105.8, 32.5], [-105.6, 37], [-106.5, 40], [-109.5, 43.5], [-113, 47], [-114.5, 49]], w: 2.4, h: 1 },
  { name: "內華達山脈和喀斯開山脈", spine: [[-118.2, 35.5], [-120, 38.5], [-121.5, 41.5], [-121.8, 45], [-121.3, 49]], w: 0.9, h: 0.8 },
  { name: "阿帕拉契山脈", spine: [[-86, 33.8], [-83.5, 35.6], [-80.5, 37.6], [-78, 39.8], [-75.5, 41.6], [-73.2, 43.2], [-71.2, 44.5], [-69.5, 45.6]], w: 1.2, h: 0.45 },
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
export const LAKES = [["上(頭側)", -87.5, 47.7], ["密西根州", -87.1, 43.9], ["休倫", -82.3, 44.9], ["伊利", -81.2, 42.2], ["安大略", -77.9, 43.6]];

// ---------- 2.3 natural resources: [what, kind, region key, lon, lat, state] ----------
export const RESOURCES = [
  ['Oil', 'nonrenewable', 'southwest', -101.5, 31.8, 'TX'],
  ['Coal', 'nonrenewable', 'west', -105.5, 44.0, 'WY'],
  ['Corn', 'renewable', 'midwest', -93.5, 42.0, 'IA'],
  ['Apples', 'renewable', 'west', -120.5, 47.3, 'WA'],
  ['Forests', 'renewable', 'west', -122.5, 44.0, 'OR'],
  ["魚和龍蝦", 'renewable', 'northeast', -68.8, 44.6, 'ME'],
];
export const RENEW = RESOURCES.filter(r => r[1] === 'renewable').length;
export const pump = c => Math.sin(TAU * 4 * U(c));          // the oil pump nods four times a run
export const sway = c => Math.sin(TAU * 2 * U(c));

// ---------- 2.4 states and capitals: [state, capital, lon, lat, largest city, lon, lat] ----------
export const CAPITALS = [
  ['NY', "奧爾巴尼", -73.76, 42.65, "紐約市", -74.01, 40.71],
  ['CA', "沙加緬度", -121.49, 38.58, "洛杉磯", -118.24, 34.05],
  ['TX', "奧斯汀", -97.74, 30.27, "休士頓", -95.37, 29.76],
  ['FL', "塔拉哈西", -84.28, 30.44, "傑克遜維爾", -81.66, 30.33],
  ['IL', "春田", -89.65, 39.8, "芝加哥", -87.63, 41.88],
  ['OH', "哥倫布", -83.0, 39.96, "哥倫布", -83.0, 39.96],
];
export const capAt = c => Math.floor(U(c) * CAPITALS.length);
