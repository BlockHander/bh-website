// Thinking geographically (AP Human Geography, Unit 1): every number, name and place the pages, plates, readouts and
// questions use, the map projections the figure draws, and the clock of each scene. Pure functions; every loop closes
// on its scene's run. Sources are noted series by series; numbers marked hypothetical are made up for illustration.
const TAU = 2 * Math.PI, D = Math.PI / 180;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// every scene runs 30 s; its phases are fractions of that
export const RUN = 30;
export const runU = c => frac(c / RUN);
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.05, b = 0.35, d = 0.88) => smooth(a, b, u) * (1 - smooth(d, 1, u));

// ---------- cover: population density by country, people per km² of land (World Bank EN.POP.DNST, 2022) ----------
// Taiwan (not in the World Bank's list): 23.4 million on 36,197 km² (its statistics office). Western Sahara: about
// 0.58 million on 266,000 km² (UN). Somaliland is drawn with Somalia.
export const DENSITY = {
  Canada: 4.4, Greenland: 0.1, Norway: 15, Russia: 8.8, USA: 36.5, Finland: 18.3, Sweden: 25.7, Iceland: 3.8, Estonia: 31.6, 'United Kingdom': 279.6,
  Denmark: 147.6, Latvia: 30.2, Lithuania: 45.2, Belarus: 45.5, Kazakhstan: 7.4, Ireland: 75.7, Netherlands: 525.7, Germany: 238.1, Poland: 120.3,
  China: 150.4, Belgium: 383, Ukraine: 70.8, Mongolia: 2.2, France: 126.5, Austria: 109.6, Slovakia: 113, Switzerland: 222.2, Italy: 199.6,
  Hungary: 105.2, Romania: 82.8, Croatia: 68.9, 'Bosnia and Herz.': 62.6, Serbia: 76.1, Uzbekistan: 79.3, Japan: 343.3, Spain: 95.6, Montenegro: 46.4,
  Bulgaria: 59.6, Georgia: 65, Kyrgyzstan: 36.4, Portugal: 113.9, Albania: 89.5, Greece: 81, Turkey: 110.4, Armenia: 105.3, Azerbaijan: 122.7,
  Turkmenistan: 15.4, 'North Korea': 218.7, Iran: 55.2, Tajikistan: 73.4, Algeria: 19.1, Tunisia: 78, Syria: 122.3, Iraq: 101.5, Afghanistan: 62.2,
  Pakistan: 316.1, 'South Korea': 529.4, Morocco: 83.6, India: 479.4, Mexico: 66.2, Libya: 4.1, Jordan: 126.8, Egypt: 113.1, 'Saudi Arabia': 15,
  Nepal: 207.3, Myanmar: 82.4, Mauritania: 4.7, Qatar: 231.3, Bangladesh: 1301.3, Mali: 18.9, 'United Arab Emirates': 141.9, Cuba: 106.5, Niger: 20,
  Chad: 14.7, Sudan: 26.4, Oman: 15.3, Thailand: 140.4, Laos: 32.8, Guatemala: 166.6, Yemen: 72.4, Honduras: 93.5, Senegal: 91.7, Eritrea: 28.2,
  Philippines: 382.2, 'El Salvador': 303.1, Nicaragua: 55.9, Gambia: 260.5, 'Burkina Faso': 82.3, Nigeria: 245, Ethiopia: 111.7, Cambodia: 97.4,
  Venezuela: 32, Guinea: 57.2, Benin: 122, Djibouti: 49.1, 'Costa Rica': 100.5, Panama: 59.3, Colombia: 46.6, 'Sierra Leone': 114.7,
  "Côte d'Ivoire": 95.6, Ghana: 145.7, Togo: 148.3, Cameroon: 58.5, 'Central African Rep.': 8.2, 'S. Sudan': 17.4, 'Sri Lanka': 358.6, Guyana: 3.9,
  Liberia: 55.8, Suriname: 3.9, Kenya: 93.4, Indonesia: 147.3, Malaysia: 105.6, Brazil: 25.2, Congo: 17.7, 'Dem. Rep. Congo': 45.2, Uganda: 236,
  Ecuador: 71.8, Gabon: 9.4, Peru: 26.2, Burundi: 518.7, Tanzania: 73.2, 'Papua New Guinea': 22.5, Angola: 28.6, 'Solomon Is.': 27.9, Zambia: 27.1,
  Bolivia: 11.1, Mozambique: 41.5, Australia: 3.4, Malawi: 218.2, Madagascar: 52.3, Namibia: 3.5, Zimbabwe: 41.5, Paraguay: 17.1, Botswana: 4.3,
  Chile: 26.3, 'New Caledonia': 15.5, Argentina: 16.6, 'South Africa': 51.4, eSwatini: 70.9, Lesotho: 75.3, Uruguay: 19.4, 'New Zealand': 19.3,
  Vietnam: 318, Somalia: 28.4, Somaliland: 28.4, Taiwan: 646, 'W. Sahara': 2.2,
};
export const WORLD_DENSITY = 61.6;   // the world, 2022 (World Bank)
// the choropleth's classes: under 25, 25–100, 100–300, 300 and over
export const BREAKS = [25, 100, 300];
export const classOf = d => BREAKS.filter(b => d >= b).length;
export const CLASS_NAMES = ["menos de 25", '25–100', '100–300', "300 o más"];
export const coverNote = k => k < 0 ? "toda clase de más de 25 elevada" : k === 0 ? "asentándose, para elevarse clase por clase" : `elevándose: ${CLASS_NAMES[k]} por km²`;
// the cover's loop: every class stands for the first half; then all settle and rise again a class at a time, lowest
// first, so the last rises just before the run closes
export const coverRise = (c, k) => { const u = runU(c); return 1 - smooth(0.45, 0.52, u) * (1 - smooth(0.52 + 0.12 * k, 0.6 + 0.12 * k, u)); };
export const coverClass = c => { const u = runU(c); if (u < 0.45) return -1; let k = 0; for (let j = 1; j < 4; j++) if (u >= 0.56 + 0.12 * j) k = j; return k; };

// ---------- 1.1 map projections (R = 1, λ and φ in radians) ----------
// Mercator (1569): conformal, scale sec φ in every direction, so areas grow by sec² φ
export const merc = (l, p) => [l, Math.log(Math.tan(Math.PI / 4 + p / 2))];
// Gall–Peters (Gall 1855, Peters 1973): cylindrical equal-area, standard parallels 45°
export const peters = (l, p) => [l / Math.SQRT2, Math.SQRT2 * Math.sin(p)];
// Robinson (1963): a compromise, from Robinson's table of parallel lengths (X) and distances from the equator (Y), every 5°
const RX = [1, 0.9986, 0.9954, 0.99, 0.9822, 0.973, 0.96, 0.9427, 0.9216, 0.8962, 0.8679, 0.835, 0.7986, 0.7597, 0.7186, 0.6732, 0.6213, 0.5722, 0.5322];
const RY = [0, 0.062, 0.124, 0.186, 0.248, 0.31, 0.372, 0.434, 0.4958, 0.5571, 0.6176, 0.6769, 0.7346, 0.7903, 0.8435, 0.8936, 0.9394, 0.9761, 1];
export const robinson = (l, p) => {
  const a = Math.min(Math.abs(p) / D / 5, 17.999), i = Math.floor(a), t = a - i;
  const X = RX[i] + (RX[i + 1] - RX[i]) * t, Y = RY[i] + (RY[i + 1] - RY[i]) * t;
  return [0.8487 * X * l, 1.3523 * Y * Math.sign(p)];
};
// Goode homolosine (1923): sinusoidal below 40°44′11.8″, Mollweide above, interrupted into lobes over the oceans so the
// continents keep their shapes; equal-area. Lobes: [from, to, central meridian] in degrees, north and south.
export const GOODE_N = [[-180, -40, -100], [-40, 180, 30]];
export const GOODE_S = [[-180, -100, -160], [-100, -20, -60], [-20, 80, 20], [80, 180, 140]];
const PHI_H = 40.7366 * D;
export const goode = (l, p) => {
  const ld = l / D, lobe = (p >= 0 ? GOODE_N : GOODE_S).find(([a, b]) => ld >= a && ld <= b) || GOODE_N[0], l0 = lobe[2] * D;
  if (Math.abs(p) <= PHI_H) return [l0 + (l - l0) * Math.cos(p), p];
  if (Math.abs(p) > 89.9 * D) return [l0, Math.SQRT2 * Math.sign(p) - 0.0528 * Math.sign(p)];
  let t = p; for (let k = 0; k < 12; k++) t -= (2 * t + Math.sin(2 * t) - Math.PI * Math.sin(p)) / (2 + 2 * Math.cos(2 * t));   // Mollweide's auxiliary angle
  return [l0 + 2 * Math.SQRT2 / Math.PI * (l - l0) * Math.cos(t), Math.SQRT2 * Math.sin(t) - 0.0528 * Math.sign(p)];
};
export const PROJ = [
  { key: 'mercator', name: "Mercator", y: 1569, by: "Gerardus Mercator", f: merc, keeps: "forma y dirección (conforme)", loses: "área: la tierra crece hacia los polos", use: "navegación: una línea recta es un rumbo constante de brújula" },
  { key: 'peters', name: "Gall–Peters", y: 1855, by: "James Gall; promovida por Arno Peters, 1973", f: peters, keeps: "área (de áreas iguales)", loses: "forma: los trópicos se estiran a lo alto, las latitudes altas se aplastan", use: "comparar el tamaño de los países, como argumento a favor del Sur Global" },
  { key: 'robinson', name: "Robinson", y: 1963, by: "Arthur Robinson", f: robinson, keeps: "nada con exactitud (un compromiso)", loses: "un poco de todo, menos en las latitudes medias", use: "mapas generales del mundo (National Geographic, 1988–1998)" },
  { key: 'goode', name: "Goode (homolosena)", y: 1923, by: "J. Paul Goode", f: goode, keeps: "área (de áreas iguales) y la forma de los continentes bastante bien", loses: "continuidad: los océanos quedan cortados", use: "mapas mundiales de distribuciones en tierra" },
];
// local scale factors of a projection at (λ, φ): h along the meridian, k along the parallel, and the area factor h·k
export function scales(f, l, p, e = 1e-4) {
  const a = f(l, p), b = f(l + e, p), c = f(l, p + e);
  const k = Math.hypot(b[0] - a[0], b[1] - a[1]) / e / Math.cos(p), h = Math.hypot(c[0] - a[0], c[1] - a[1]) / e;
  return { h, k, area: Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / (e * e * Math.cos(p)) };
}
export const mercArea = lat => 1 / Math.cos(lat * D) ** 2;   // how many times its true area Mercator draws a place
// the true areas behind the Greenland problem (CIA World Factbook; Africa: about 30.37 million km²)
export const AREA = { Greenland: 2166086, Africa: 30370000 };
// Africa's countries, as the world map names them
export const AFRICA = ['Morocco', 'W. Sahara', 'Algeria', 'Tunisia', 'Libya', 'Egypt', 'Mauritania', 'Mali', 'Niger', 'Chad', 'Sudan', 'S. Sudan', 'Eritrea',
  'Djibouti', 'Ethiopia', 'Somalia', 'Somaliland', 'Senegal', 'Gambia', 'Guinea-Bissau', 'Guinea', 'Sierra Leone', 'Liberia', "Côte d'Ivoire", 'Burkina Faso',
  'Ghana', 'Togo', 'Benin', 'Nigeria', 'Cameroon', 'Central African Rep.', 'Eq. Guinea', 'Gabon', 'Congo', 'Dem. Rep. Congo', 'Uganda', 'Kenya', 'Rwanda',
  'Burundi', 'Tanzania', 'Angola', 'Zambia', 'Malawi', 'Mozambique', 'Zimbabwe', 'Namibia', 'Botswana', 'South Africa', 'eSwatini', 'Lesotho', 'Madagascar'];
export const GREENLAND_LAT = 72;   // roughly the middle of the ice sheet
// the red circle of one true size, sliding from 60° S to 70° N and back once a run
export const tissotLat = c => sweep(c, -60, 70, RUN);
// map scale: representative fractions
export const RF = { large: 24000, small: 50000000 };   // a USGS 7.5-minute topographic quadrangle; a page-size world map
export const rfKm = n => n / 100000;   // km on the ground per cm on the map

// ---------- 1.2 geographic data: Egypt, its Nile and its people ----------
// the Nile, south to north (approximate coordinates of the river at each town), then its two delta branches
export const NILE = [[31.4, 22.0], [32.9, 24.09], [32.64, 25.69], [32.72, 26.16], [31.18, 27.18], [30.75, 28.1], [31.1, 29.07], [31.24, 30.04]];
export const DELTA = [[[31.24, 30.04], [31.0, 30.6], [30.42, 31.4]], [[31.24, 30.04], [31.4, 30.7], [31.81, 31.42]]];
export const CITIES = [
  { name: "El Cairo", lon: 31.24, lat: 30.04 }, { name: 'Alexandria', lon: 29.92, lat: 31.2 }, { name: "Luxor", lon: 32.64, lat: 25.69 },
  { name: "Asuán", lon: 32.9, lat: 24.09 }, { name: "Asiut", lon: 31.18, lat: 27.18 },
];
// about 95% of Egyptians live in the Nile valley and delta, about 5% of the country's area (CIA World Factbook; FAO);
// 2022 population and land area from the World Bank
export const EGYPT = { pop: 111.0, share: 0.95, land: 0.05, area: 995450, density: DENSITY.Egypt };
export const egyptValley = () => Math.round(EGYPT.density * EGYPT.share / EGYPT.land);   // people per km² where they live
// GPS: the US constellation is built for 24 satellites in six orbits about 20,200 km up; a receiver needs four in view
// for latitude, longitude, height and its clock (gps.gov). Landsat has imaged the earth since 1972 (USGS).
export const GPS = { sats: 24, km: 20200, need: 4, landsat: 1972 };
// the GIS stack: layers lift apart and settle back together once a run; the satellite crosses twice
export const gisSpread = c => { const u = runU(c); return 1 - smooth(0.28, 0.5, u) * (1 - smooth(0.78, 0.96, u)); };
export const satU = c => frac(2 * c / RUN);

// ---------- 1.3 the power of data: the 2020 census reapportions the House (US Census Bureau, April 2021) ----------
export const SEATS = {
  AL: 7, AK: 1, AZ: 9, AR: 4, CA: 52, CO: 8, CT: 5, DE: 1, FL: 28, GA: 14, HI: 2, ID: 2, IL: 17, IN: 9, IA: 4, KS: 4, KY: 6, LA: 6, ME: 2, MD: 8,
  MA: 9, MI: 13, MN: 8, MS: 4, MO: 8, MT: 2, NE: 3, NV: 4, NH: 2, NJ: 12, NM: 3, NY: 26, NC: 14, ND: 1, OH: 15, OK: 5, OR: 6, PA: 17, RI: 2, SC: 7,
  SD: 1, TN: 9, TX: 38, UT: 4, VT: 1, VA: 11, WA: 10, WV: 2, WI: 8, WY: 1,
};
export const CHANGE = { TX: 2, CO: 1, FL: 1, MT: 1, NC: 1, OR: 1, CA: -1, IL: -1, MI: -1, NY: -1, OH: -1, PA: -1, WV: -1 };
export const seats2010 = st => SEATS[st] - (CHANGE[st] || 0);
export const STATE_NAMES = { TX: "Texas", CO: "Colorado", FL: "Florida", MT: "Montana", NC: "Carolina del Norte", OR: "Oregón", CA: "California", IL: "Illinois",
  MI: "Míchigan", NY: "Nueva York", OH: "Ohio", PA: "Pensilvania", WV: "Virginia Occidental", GA: 'Georgia', AZ: "Arizona", AL: "Alabama", MS: "Misisipi", LA: "Luisiana", SC: "Carolina del Sur" };
export const CENSUS = { pop: 331449281, apportion: 331108434, house: 435, year: 2020, first: 1790 };
export const perSeat = () => Math.round(CENSUS.apportion / CENSUS.house);
export const moved = () => Object.values(CHANGE).filter(v => v > 0).reduce((a, b) => a + b, 0);
// the loop: the 2010 House, then each change, held, and back
export const houseU = c => arc(runU(c), 0.12, 0.42, 0.86);

// ---------- 1.4 spatial concepts: distance decay (hypothetical) ----------
// a market town: of every 100 people living k km away, how many shop there in a week. It halves with each kilometre
// (hypothetical numbers, the shape of distance decay)
export const DECAY = { near: 64, ratio: 0.5, rings: 5 };
export const shoppers = k => DECAY.near * DECAY.ratio ** (k - 1);
// people in each 1 km ring if 100 live in every km² (hypothetical): the ring's area grows as the share who come falls
export const ringArea = k => Math.PI * (k * k - (k - 1) * (k - 1));
export const ringTrips = k => Math.round(100 * ringArea(k) * shoppers(k) / 100);
// patterns: points in a square, clustered, random and dispersed (seeded at build, so the same every time)
export const PATTERN_N = 24;
// Tobler (1970), "Everything is related to everything else, but near things are more related than distant things."
export const TOBLER = 1970;
// absolute location: the White House, about 38.90° N, 77.04° W
export const PLACE = { name: "Washington, D. C.", lat: 38.9, lon: -77.04 };
export const walkU = (c, j) => frac(c / 10 + j * 0.137);   // each shopper's trip there and back, three a run

// ---------- 1.5 human–environment interaction: the Netherlands and its polders; terraced hillsides ----------
// about 26% of the Netherlands lies below sea level; its lowest point is −6.76 m, near Nieuwerkerk aan den IJssel
// (Rijkswaterstaat; AHN). The Afsluitdijk (1932) closes the Zuiderzee, 32 km long.
export const NL = { below: 26, lowest: -6.76, afsluit: 1932, afsluitKm: 32 };
// the figure's cross-section (metres, vertical): sea at 0, the dike's crest, the polder floor, its ditch's water
export const SECTION = { crest: 5, floor: -6, ditch: -7.6 };
// the ditch fills with rain and seepage and the mill lifts it over the dike: the water level in the ditch, m
export const ditch = c => sweep(c, -7.3, -6.3, RUN / 2);
export const sailTurns = 6;   // the mill's sails turn six times a run
// Banaue's rice terraces, Ifugao, the Philippines: UNESCO World Heritage, 1995
export const TERRACE = { unesco: 1995, steps: 6 };

// ---------- 1.6 scales of analysis: the 2020 presidential election (FEC; state certifications) ----------
export const VOTE = { biden: 81283501, trump: 74223975, total: 158429631, ev: { biden: 306, trump: 232 } };
export const share = k => 100 * VOTE[k] / VOTE.total;
// each state's statewide winner (Maine and Nebraska also award a vote by district: ME-2 Trump, NE-2 Biden)
export const BIDEN = ['CA', 'OR', 'WA', 'NV', 'AZ', 'NM', 'CO', 'MN', 'WI', 'MI', 'IL', 'VA', 'MD', 'DE', 'NJ', 'NY', 'PA', 'CT', 'RI', 'MA', 'VT', 'NH', 'ME', 'GA', 'HI'];
export const TRUMP = ['AK', 'ID', 'MT', 'WY', 'UT', 'ND', 'SD', 'NE', 'KS', 'OK', 'TX', 'MO', 'IA', 'AR', 'LA', 'MS', 'AL', 'TN', 'KY', 'IN', 'OH', 'WV', 'NC', 'SC', 'FL'];
// counties: Trump carried about 2,500 of about 3,100 counties (county returns, AP)
export const COUNTIES = { trump: 2500, all: 3100 };
// the loop: the nation as one, then split by state, held, and back
export const splitU = c => arc(runU(c), 0.18, 0.45, 0.86);
export const KM_BAR = 500;   // the scale bar on the map

// ---------- 1.7 regions ----------
// formal: the Census Bureau's South (16 states and the District of Columbia)
export const SOUTH = ['DE', 'MD', 'VA', 'WV', 'NC', 'SC', 'GA', 'FL', 'KY', 'TN', 'AL', 'MS', 'AR', 'LA', 'OK', 'TX'];
// functional: Atlanta and the places tied to it by daily flows; the region fades with distance (its edge illustrative)
export const NODE = { name: "Atlanta", lon: -84.39, lat: 33.75, reach: 4.5 };
export const LINKS = [
  { name: "Birmingham", lon: -86.8, lat: 33.52 }, { name: "Chattanooga", lon: -85.31, lat: 35.05 }, { name: "Charlotte", lon: -80.84, lat: 35.23 },
  { name: "Savannah", lon: -81.1, lat: 32.08 }, { name: "Macon", lon: -83.63, lat: 32.84 }, { name: "Columbia", lon: -81.03, lat: 34.0 },
  { name: "Montgomery", lon: -86.3, lat: 32.37 }, { name: "Nashville", lon: -86.78, lat: 36.16 },
];
// perceptual: "the South" in people's minds, strongest in a core and fading out (hypothetical strengths, 0–1)
export const PERCEIVED = { AL: 1, MS: 1, GA: 1, LA: 1, SC: 1, TN: 0.85, AR: 0.85, NC: 0.8, TX: 0.55, FL: 0.5, VA: 0.5, KY: 0.5, OK: 0.4, WV: 0.3, MO: 0.25, MD: 0.15 };
// the loop: formal, then functional, then perceptual, each held a third of the run, crossfading
export const regionW = (c, k) => { const u = runU(c), a = k / 3; return smooth(a, a + 0.05, u) * (1 - smooth(a + 0.29, a + 0.333, u)); };
export const regionNow = c => Math.min(2, Math.floor(runU(c) * 3));
export const REGION_KIND = ['formal', 'functional', 'perceptual'];
