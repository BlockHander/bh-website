// The Pacific, 700–1980 CE: every number the pages quote and the figure draws. Works, dates and media are the CED's
// (works.js); places are rounded [lon, lat] (east longitudes past 180 written as 360 − west, so the chart runs one way);
// sizes and counts are the published ones cited beside each. Each scene reads one clock (seconds); with reduced motion
// each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, cape: 18, deity: 16, hiapo: 20, staff: 18, buk: 18, nene: 18, chart: 16, fiji: 24, madol: 24, moai: 20, malagan: 24 };
export const STILL = { map: 23, cape: 11, deity: 3, hiapo: 16, staff: 4, buk: 11, nene: 14, chart: 6, fiji: 15, madol: 15, moai: 12, malagan: 11 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- the unit ----------
// CED: about 4% of the exam; the region has more than 25,000 islands, about 1,500 inhabited (CUL-1.A.50)
export const UNIT = { share: '~4%', works: 11, from: 213, to: 223, islands: '25,000', inhabited: '1,500' };
export const SITE = {
  213: [158.33, 6.84],    // Nan Madol, off Temwen Island, Pohnpei
  214: [250.6, -27.12],   // Rapa Nui (109.4° W)
  215: [204.5, 19.6],     // Hawaiʻi (155.5° W)
  216: [200.2, -21.23],   // Rarotonga (159.8° W)
  217: [154.97, 3.85],    // Nukuoro atoll
  218: [142.5, -10.0],    // Torres Strait
  219: [190.13, -19.05],  // Niue (169.9° W)
  220: [173.5, -35.4],    // Northland, Aotearoa New Zealand: Nene's Hokianga
  221: [171.2, 7.1],      // Marshall Islands
  222: [152.0, -3.6],     // New Ireland
  223: [178.44, -18.14],  // Suva, Fiji
};
// the chart's frame and the clock that raises each work at its date (works.js y[0]); 700 → 1980 CE
export const CHART = { lon: [128, 258], lat: [-48, 26], k: 0.2 };
export const MAP = { from: 700, to: 1980 };
export const mapYear = u => Math.round(MAP.from + (MAP.to - MAP.from) * smooth(0.04, 0.84, u));
export const fmtYear = y => `${y} CE`;
// the Polynesian triangle's corners: Hawaiʻi, Aotearoa, Rapa Nui
export const TRIANGLE = [[204.5, 19.6], [174.8, -41.3], [250.6, -27.12]];

// ---------- 9.1 the feather cape: a net of olonā fibre, feathers tied on row by row ----------
// Kamehameha's ʻahu ʻula: about 450,000 mamo feathers (Bishop Museum, via Hawaiʻi Alive); Kalaniʻōpuʻu gave his to Cook
// at Kealakekua Bay on January 26, 1779 (Te Papa); it returned to Hawaiʻi on loan in 2016.
// Laid flat a cape is a broad crescent, the neck at its centre and its front edges rising a little above the line of the
// shoulders (lift, radians: Bishop Museum and Te Papa capes); a yellow neckband and hem, the red field crossed by a yellow crescent.
export const CAPE = { rows: 9, lift: 0.3, fill: [0.12, 0.72], kam: 450000, cook: 1779, back: 2016 };
export const capeFill = u => smooth(CAPE.fill[0], CAPE.fill[1], u) * (1 - smooth(0.92, 1, u));   // 0..1 of the rows tied

// ---------- 9.1 the Nukuoro figure ----------
// Veys (Smarthistory): figures from 30 cm to 217 cm, all of similar proportions; most taken off the island before 1885
export const DEITY = { cmMin: 30, cmMax: 217, gone: 1885 };
export const turn = (s, key) => 2 * Math.PI * U(s, key);

// ---------- 9.1 hiapo: bark strips beaten into a sheet, then painted freehand ----------
export const HIAPO = { strips: 6, beat: [0.04, 0.34], paint: [0.4, 0.86], strikes: 12 };
export const beatU = u => smooth(HIAPO.beat[0], HIAPO.beat[1], u);
export const paintU = u => smooth(HIAPO.paint[0], HIAPO.paint[1], u) * (1 - smooth(0.94, 1, u));

// ---------- 9.2 the staff god: the bark-cloth wrapping, wound off and on ----------
// John Williams, Rarotonga, 1827: 'fourteen immense idols', wrapped 'until it became two or three yards in circumference'
export const STAFF = { year: 1827, idols: 14 };
export const wrapU = u => 1 - smooth(0.12, 0.42, u) + smooth(0.6, 0.9, u);   // 1 wrapped, 0 bare

// ---------- 9.2 the buk: turtle-shell plates brought together and sewn ----------
// Met 1978.412.1510, Mabuiag Island: about 21.5 in high; the LMS reached Erub on July 1, 1871 ('the Coming of the Light')
export const BUK = { plates: 7, inch: 21.5, lms: 1871 };
export const bukU = u => smooth(0.05, 0.5, u) * (1 - smooth(0.9, 1, u));
export const sewU = u => smooth(0.5, 0.7, u) * (1 - smooth(0.9, 1, u));

// ---------- 9.2 Tamati Waka Nene: a photograph squared up onto the canvas ----------
// Auckland Art Gallery 1915/2/38, 880 × 700 mm, gift of H. E. Partridge 1915 (62 portraits); Lindauer reached NZ in 1874
export const NENE = { died: 1871, painted: 1890, treaty: 1840, war: [1845, 1846], mm: [880, 700], gift: 1915, portraits: 62, arrived: 1874 };
export const gridU = u => smooth(0.05, 0.35, u) * (1 - smooth(0.9, 1, u));
export const paintNU = u => smooth(0.35, 0.75, u) * (1 - smooth(0.9, 1, u));

// ---------- 9.2 the stick chart: swells crossing the sea and bending round an island ----------
// first fully described by Captain Winkler of the German navy in 1898
export const CHARTS = { swells: 4, winkler: 1898 };
export const swellX = (u, k) => frac(u + k / CHARTS.swells);

// ---------- 9.2 the 1953 presentation ----------
// the Queen reached Fiji on December 17, 1953 and stayed three days (Smarthistory); Fiji a British colony 1874–1970
export const FIJI = { year: 1953, day: "17 tháng 12 năm 1953", days: 3, women: 6, colony: [1874, 1970] };
export const walkU = u => smooth(0.04, 0.5, u);
export const layU = u => smooth(0.5, 0.66, u) * (1 - smooth(0.93, 1, u));

// ---------- 9.3 Nan Madol: a wall of basalt columns laid in alternating courses ----------
// Lythberg (Smarthistory): close to 100 islets; Nandauwas walls 25 ft (about 7.5 m); a cornerstone about 50 t; total about
// 750,000 t of stone; basalt from Sokehs, more than 25 mi (40 km) away. UNESCO World Heritage (and in Danger) 2016.
// The walls sweep up at the corners (rise: extra courses there), and the outer and inner walls each open on the canal side.
export const MADOL = { courses: 8, rise: 3, wallM: 7.5, cornerT: 50, totalT: 750000, km: 40, unesco: 2016 };
export const buildU = u => smooth(0.04, 0.8, u) * (1 - smooth(0.93, 1, u));

// ---------- 9.3 the moai: rocked forward, 'walking', to its ahu ----------
// about 887 moai; Paro, the tallest erected, 9.8 m and about 82 t. Lipo and Hunt (2013): a 4.35 t replica walked
// 100 m in 40 minutes by 18 people with ropes.
// The ahu drawn is Ahu Nau Nau at Anakena: seven moai in a row, four of them wearing pukao (restored 1978).
export const MOAI = { steps: 8, count: 887, paroM: 9.8, paroT: 82, replicaT: 4.35, crew: 18, m: 100, min: 40, ahu: 7, pukao: 4 };
export const walkM = u => smooth(0.05, 0.85, u);

// ---------- 9.3 malagan: carved, revealed, displayed, then let go ----------
export const MAL = { carve: [0.04, 0.3], reveal: [0.32, 0.4], dance: [0.4, 0.72], gone: [0.76, 0.94] };
export const malStage = u => u < MAL.reveal[0] ? "được chạm khắc trong bí mật" : u < MAL.dance[1] ? "được trưng bày và nhảy múa" : u < MAL.gone[1] ? "được dỡ xuống, thả đi" : "được chạm khắc trong bí mật";
