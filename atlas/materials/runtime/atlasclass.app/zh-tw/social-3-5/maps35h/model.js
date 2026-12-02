// Maps and the five themes: every number and place the pages, figure, readouts and plates use. Pure functions of the
// clock, no three.js. C3 Framework indicators taught (not shown to students): D2.Geo.1.3-5 (maps and their parts),
// D2.Geo.2.3-5 (places and regions on maps), D2.Geo.3.3-5 (where things are and why), D2.Geo.4–6.3-5 (people and the
// environment). The five themes are the 1984 Guidelines for Geographic Education's (NCGE and AAG). The town, its
// streets and its scale are made up for the lesson.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const v = clamp01((u - a) / (b - a)); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- the clock: every scene loops on RUN seconds ----------
export const RUN = 16;
export const STILL = 6;
export const U = c => frac(c / RUN);

// ---------- cover: the compass's pointer visits the eight directions, two seconds each ----------
export const DIRS = [['north', 'N', 0], ['northeast', 'NE', 45], ['east', 'E', 90], ['southeast', 'SE', 135], ['south', 'S', 180], ['southwest', 'SW', 225], ['west', 'W', 270], ['northwest', 'NW', 315]];
export const dirAt = c => { const p = U(c) * DIRS.length, k = Math.floor(p); return { k, t: smooth(0, 0.35, p - k) }; };
// the pointer's bearing in degrees clockwise from north, easing from the last direction to this one
export const bearing = c => { const { k, t } = dirAt(c); const a = DIRS[(k + DIRS.length - 1) % DIRS.length][2], b = DIRS[k][2]; return a + (((b - a + 540) % 360) - 180) * t; };

// ---------- 1.1 parts of a map: a made-up town on a grid of streets; one block = one square ----------
export const TOWN = { cols: 6, rows: 4 };               // avenues 0..5 west to east, streets 0..3 south to north
export const HOME = [1, 0], SCHOOL = [4, 2];            // corners: [avenue, street]
export const EAST1 = SCHOOL[0] - HOME[0], NORTH1 = SCHOOL[1] - HOME[1];   // 3 blocks east, then 2 blocks north
// where the walker is (in blocks from home) at time c: out along the route by mid-run, back by the end
export function walker(c) {
  const u = U(c), go = u < 0.5 ? smooth(0.04, 0.44, u) : 1 - smooth(0.56, 0.96, u), d = go * (EAST1 + NORTH1);
  return { x: Math.min(d, EAST1), y: Math.max(0, d - EAST1), d, out: u < 0.5 };
}

// ---------- 1.2 scale: two made-up towns on a county map; the scale bar's one length = 10 miles ----------
export const SCALE = { miles: 10, lengths: 4 };          // Millbrook to Pine Hill is 4 scale lengths
export const MILES2 = SCALE.miles * SCALE.lengths;      // 40 miles
export const laid2 = c => Math.min(SCALE.lengths, Math.floor(SCALE.lengths * smooth(0.06, 0.62, U(c)) + 1e-6) * (U(c) < 0.9 ? 1 : 0));
export const ruler2 = c => SCALE.lengths * smooth(0.06, 0.62, U(c)) * (1 - smooth(0.88, 0.97, U(c)));

// ---------- 1.3 latitude and longitude: four real cities, rounded to whole degrees ----------
// Washington, D.C. 38.9°N 77.0°W; London (Greenwich) 51.5°N 0.0°; Cairo 30.0°N 31.2°E; Sydney 33.9°S 151.2°E
export const CITIES = [
  { name: "華盛頓特區", lat: 39, lon: -77 },
  { name: "倫敦", lat: 51, lon: 0 },
  { name: "開羅", lat: 30, lon: 31 },
  { name: "雪梨", lat: -34, lon: 151 },
];
export const fmtLat = v => v === 0 ? '0°' : `${Math.abs(v)}°${v > 0 ? 'N' : 'S'}`;
export const fmtLon = v => v === 0 ? '0°' : `${Math.abs(v)}°${v > 0 ? 'E' : 'W'}`;
export const cityAt = c => { const p = U(c) * CITIES.length, k = Math.floor(p); return { k, drop: smooth(0, 0.18, p - k) * (1 - smooth(0.9, 1, p - k)) }; };

// ---------- 1.4 continents and oceans ----------
// seven continents, largest to smallest by area; six are on the map (it stops at 56°S, north of Antarctica)
export const CONTINENTS = ["亞洲", "非洲", "北美洲", "南美洲", "南極洲", "歐洲", "澳洲"];
export const SHOWN = ["亞洲", "非洲", "北美洲", "南美洲", "歐洲", "澳洲"];
export const OCEANS = ["太平洋", "大西洋", "印度洋", "南冰洋", "北冰洋"];   // largest to smallest
export const contAt = c => SHOWN[Math.floor(U(c) * SHOWN.length)];
const SA = ["哥倫比亞", "委內瑞拉", "蓋亞那", "蘇利南", "厄瓜多", "秘魯", "巴西", "玻利維亞", "巴拉圭", "智利", "阿根廷", "烏拉圭", "福克蘭群島", "法屬圭亞那"];
const WEST_ASIA = ["土耳其", "喬治亞", "亞美尼亞", "亞塞拜然", "哈薩克", "敘利亞", "伊拉克", 'Iran', "約旦", "以色列", "巴勒斯坦", "黎巴嫩", "沙烏地阿拉伯", "葉門", "阿曼", "阿拉伯聯合大公國", "卡達", "科威特", "賽普勒斯", "北賽普勒斯"];
const OCEANIA = ["澳洲", "紐西蘭", "巴布亞紐幾內亞", "斐濟", "索羅門群島", "萬那杜", "新喀里多尼亞"];
// the continent of a map tile (its country and place): for the figure only, good to a tile
export function continentOf({ country, lon, lat }) {
  if (lon > 180) lon -= 360;
  if (SA.includes(country)) return "南美洲";
  if (country === 'Portugal' || country === 'Iceland') return "歐洲";
  if (lon < -25) return "北美洲";
  if (OCEANIA.includes(country)) return "澳洲";
  if (country === 'Russia') return lon < 60 ? "歐洲" : "亞洲";
  if (WEST_ASIA.includes(country) || country === 'Egypt' && lon > 32.6) return "亞洲";
  if (lat > 35.8 && lon < 60) return "歐洲";
  if (lat < 37.5 && lon > -20 && lon < 52) return "非洲";
  return "亞洲";
}

// ---------- 1.5 the five themes, one at a time in a river valley ----------
export const THEMES = [
  ["位置", "一個地方在哪裡"],
  ["地點", "一個地方是什麼樣子"],
  ["人與環境的互動", "人和土地如何互相改變"],
  ["動勢", "人、貨物和想法如何移動"],
  ["區域", "有共同特徵的一個區域"],
];
export const themeAt = c => Math.floor(U(c) * THEMES.length);
// the truck on the road and the boat on the river: once along and back per run, so the loop closes
export const truck = c => (1 - Math.cos(TAU * U(c))) / 2;
export const boat = c => (1 - Math.cos(TAU * 2 * U(c))) / 2;
