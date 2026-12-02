// A growing nation: every date, number and place the pages, figure, readouts and plates use. Pure functions of the
// clock. C3 indicators taught (not shown to students): D2.His.1–3.3-5 (change over time and the people in it),
// D2.His.4.3-5 (why people saw events differently), D2.Geo.7–8.3-5 (why people moved, and what it changed). Sources:
// the land each acquisition added as in history/republic/model.js (Census Bureau's table of territorial acquisitions);
// NPS (Lewis and Clark: Camp Dubois, May 14, 1804, the Pacific in November 1805, St. Louis, September 23, 1806; the
// Oregon Trail, about 2,000 miles, four to six months; the Trail of Tears, 1838–39, about 4,000 Cherokee deaths;
// Golden Spike, Promontory Summit, May 10, 1869; Ellis Island, 1892–1954, more than 12 million immigrants); the
// California State Parks (gold at Sutter's Mill, January 24, 1848); the Indian Removal Act, May 28, 1830.
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const v = clamp01((u - a) / (b - a)); return v * v * (3 - 2 * v); };

export const RUN = 20;
export const STILL = 9;
export const U = c => frac(c / RUN);
export const yearOf = (c, a, b) => { const u = U(c), w = u < 0.5 ? smooth(0.04, 0.42, u) : 1 - smooth(0.58, 0.96, u); return a + (b - a) * w; };

// ---------- cover and 8.1: the land added, piece by piece ----------
export const ACQ = [
  [1783, "Estados Unidos después de la Revolución", "Gran Bretaña (Tratado de París)"],
  [1803, "La Compra de Luisiana", "Francia, por $15 millones"],
  [1819, "Florida", "España"],
  [1845, "Texas", "la República de Texas"],
  [1846, "Territorio de Oregón", "Gran Bretaña (por tratado)"],
  [1848, "La Cesión Mexicana", "México, después de una guerra"],
  [1853, "La Compra de Gadsden", "México, por $10 millones"],
];
export const LOUISIANA = { year: 1803, price: 15, from: "Francia", mi2: 827987, before: 892135, president: "Thomas Jefferson" };
export const coverYear = c => yearOf(c, 1780, 1856);
export const acqAt = y => { let a = null; for (const x of ACQ) if (y >= x[0]) a = x; return a; };
const EAST = ['ME', 'NH', 'VT', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA', 'DE', 'MD', 'VA', 'WV', 'NC', 'SC', 'GA', 'OH', 'KY', 'TN', 'IN', 'IL', 'MI', 'WI', 'AL', 'MS', 'DC'];
const arkLat = lon => lon > -104.6 ? 38.1 : 38.25 + (-104.6 - lon) * 0.55;
// the year a tile of today's lower 48 became U.S. land (after history/republic/model.js; West Florida and the Red River
// basin folded into Florida's and Louisiana's years, the Gadsden strip added). ponytail: good to a tile, not a close-up.
export function acquired({ state: s, lon, lat }) {
  if (!s) return Infinity;
  if (s === 'FL' || (s === 'LA' && lat >= 30.2 && lon >= -91.3) || ((s === 'AL' || s === 'MS') && lat < 31)) return 1819;
  if (s === 'MN') return lon > -93.3 || (lat > 45.5 && lon > -94) ? 1783 : 1803;
  if (EAST.includes(s)) return 1783;
  if (['LA', 'AR', 'MO', 'IA', 'SD', 'NE', 'ND'].includes(s)) return 1803;
  if (s === 'KS') return lon < -100 && lat < 38 ? 1845 : 1803;
  if (s === 'OK') return lon < -100 ? 1845 : 1803;
  if (s === 'TX') return 1845;
  if (s === 'MT') return lon > -112.8 ? 1803 : 1846;
  if (s === 'WY') return lat < 42 && lon < -106.3 ? 1848 : lon > -110 + (45 - lat) * 0.8 ? 1803 : 1846;
  if (s === 'CO') return lat > arkLat(lon) && lon > -106.3 ? 1803 : lon > -106.6 ? 1845 : 1848;
  if (s === 'NM') return lon > -106.6 ? 1845 : lat < 32.5 ? 1853 : 1848;
  if (s === 'AZ') return lat > 32.8 ? 1848 : 1853;
  if (['OR', 'WA', 'ID'].includes(s)) return 1846;
  if (['CA', 'NV', 'UT'].includes(s)) return 1848;
  return Infinity;
}

// ---------- the routes (8.2–8.5): [lon, lat] ----------
export const LC = { left: "14 de mayo de 1804", pacific: "noviembre de 1805", back: "23 de septiembre de 1806" };
export const LEWIS = [[-90.2, 38.8], [-94.6, 39.1], [-95.9, 41.3], [-96.4, 42.5], [-100.8, 46.8], [-101.3, 47.3], [-104.0, 48.0], [-109.0, 47.8], [-111.3, 47.5],
  [-111.5, 45.9], [-113.4, 44.97], [-114.6, 46.6], [-117.0, 46.4], [-119.0, 46.2], [-121.2, 45.6], [-123.88, 46.13]];
export const OREGON = [[-94.42, 39.09], [-96.7, 39.8], [-98.98, 40.64], [-101.7, 41.1], [-103.35, 41.7], [-104.56, 42.21], [-106.3, 42.85], [-108.9, 42.35], [-112.4, 43.0], [-116.9, 43.8], [-118.8, 45.6], [-121.2, 45.6], [-122.6, 45.36]];
export const TRAIL = { miles: 2000, months: "4 a 6", gold: "24 de enero de 1848", mill: [-120.89, 38.8], rush: 1849 };
export const REMOVAL = { act: 1830, march: '1838–39', died: 4000, nations: ["Cherokee", "Muscogee (creek)", "Choctaw", "Chickasaw", "Seminola"] };
export const TEARS = [[-84.9, 34.5], [-85.3, 35.05], [-86.8, 36.2], [-87.5, 36.9], [-88.5, 37.4], [-89.5, 37.3], [-91.5, 37.2], [-93.3, 37.2], [-94.2, 36.1], [-94.97, 35.9]];
export const RAIL = { met: "10 de mayo de 1869", place: "Promontory Summit, Utah", act: 1862 };
export const UP = [[-95.94, 41.26], [-98.0, 40.9], [-100.77, 41.12], [-104.82, 41.14], [-105.59, 41.31], [-107.24, 41.79], [-109.47, 41.53], [-110.96, 41.27], [-111.97, 41.22], [-112.55, 41.62]];
export const CP = [[-121.49, 38.58], [-120.2, 39.3], [-119.8, 39.53], [-118.7, 40.2], [-117.74, 40.97], [-115.76, 40.83], [-114.4, 41.2], [-112.55, 41.62]];
export const ELLIS = { open: 1892, close: 1954, millions: 12, at: [-74.04, 40.7] };
// how far along its route the traveller is (out, held, back)
export const travel = c => { const u = U(c); return u < 0.55 ? smooth(0.04, 0.5, u) : 1 - smooth(0.6, 0.96, u); };
export const ROUTES = ['lewis', 'oregon', 'tears', 'rail'];
