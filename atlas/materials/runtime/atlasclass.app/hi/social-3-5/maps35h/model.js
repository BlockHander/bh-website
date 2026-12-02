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
  { name: "वाशिंगटन, डी.सी.", lat: 39, lon: -77 },
  { name: "लंदन", lat: 51, lon: 0 },
  { name: "काहिरा", lat: 30, lon: 31 },
  { name: "सिडनी", lat: -34, lon: 151 },
];
export const fmtLat = v => v === 0 ? '0°' : `${Math.abs(v)}°${v > 0 ? 'N' : 'S'}`;
export const fmtLon = v => v === 0 ? '0°' : `${Math.abs(v)}°${v > 0 ? 'E' : 'W'}`;
export const cityAt = c => { const p = U(c) * CITIES.length, k = Math.floor(p); return { k, drop: smooth(0, 0.18, p - k) * (1 - smooth(0.9, 1, p - k)) }; };

// ---------- 1.4 continents and oceans ----------
// seven continents, largest to smallest by area; six are on the map (it stops at 56°S, north of Antarctica)
export const CONTINENTS = ["एशिया", "अफ़्रीका", "उत्तरी अमेरिका", "दक्षिण अमेरिका", "अंटार्कटिका", "यूरोप", "ऑस्ट्रेलिया"];
export const SHOWN = ["एशिया", "अफ़्रीका", "उत्तरी अमेरिका", "दक्षिण अमेरिका", "यूरोप", "ऑस्ट्रेलिया"];
export const OCEANS = ["प्रशांत", "अटलांटिक", "हिंद", "दक्षिणी", "आर्कटिक"];   // largest to smallest
export const contAt = c => SHOWN[Math.floor(U(c) * SHOWN.length)];
const SA = ["कोलंबिया", "वेनेज़ुएला", "गुयाना", "सूरीनाम", "इक्वाडोर", "पेरू", "ब्राज़ील", "बोलीविया", "पैराग्वे", "चिली", "अर्जेंटीना", "उरुग्वे", "फ़ॉकलैंड द्वीप", "फ़्रेंच गुयाना"];
const WEST_ASIA = ["तुर्की", "जॉर्जिया", "आर्मीनिया", "अज़रबैजान", "कज़ाख़स्तान", "सीरिया", "इराक़", 'Iran', "जॉर्डन", "इज़राइल", "फ़िलिस्तीन", "लेबनान", "सऊदी अरब", "यमन", "ओमान", "संयुक्त अरब अमीरात", "क़तर", "कुवैत", "साइप्रस", "उत्तरी साइप्रस"];
const OCEANIA = ["ऑस्ट्रेलिया", "न्यूज़ीलैंड", "पापुआ न्यू गिनी", "फ़िजी", "सोलोमन द्वीप", "वानुअतु", "न्यू कैलेडोनिया"];
// the continent of a map tile (its country and place): for the figure only, good to a tile
export function continentOf({ country, lon, lat }) {
  if (lon > 180) lon -= 360;
  if (SA.includes(country)) return "दक्षिण अमेरिका";
  if (country === 'Portugal' || country === 'Iceland') return "यूरोप";
  if (lon < -25) return "उत्तरी अमेरिका";
  if (OCEANIA.includes(country)) return "ऑस्ट्रेलिया";
  if (country === 'Russia') return lon < 60 ? "यूरोप" : "एशिया";
  if (WEST_ASIA.includes(country) || country === 'Egypt' && lon > 32.6) return "एशिया";
  if (lat > 35.8 && lon < 60) return "यूरोप";
  if (lat < 37.5 && lon > -20 && lon < 52) return "अफ़्रीका";
  return "एशिया";
}

// ---------- 1.5 the five themes, one at a time in a river valley ----------
export const THEMES = [
  ["स्थिति", "कोई जगह कहाँ है"],
  ["स्थान", "कोई जगह कैसी है"],
  ["मानव और पर्यावरण की पारस्परिक क्रिया", "लोग और ज़मीन एक-दूसरे को कैसे बदलते हैं"],
  ["गति", "लोग, सामान और विचार कैसे यात्रा करते हैं"],
  ["क्षेत्र", "कोई क्षेत्र जिसमें कुछ बात समान हो"],
];
export const themeAt = c => Math.floor(U(c) * THEMES.length);
// the truck on the road and the boat on the river: once along and back per run, so the loop closes
export const truck = c => (1 - Math.cos(TAU * U(c))) / 2;
export const boat = c => (1 - Math.cos(TAU * 2 * U(c))) / 2;
