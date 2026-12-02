// Period 5 model: every number the pages quote and the figure draws, with where it comes from. Dates are decimal years
// (D(y, m, d)); each scene of the figure reads one clock (seconds) through the helpers below, and every loop closes.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export const lerp = (a, b, u) => a + (b - a) * u;

// ---------- dates ----------
const CUM = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
const MON = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
export const D = (y, m = 1, d = 1) => y + (CUM[m - 1] + d - 0.5) / 365;
const ymd = t => { const y = Math.floor(t), n = Math.min(364, Math.floor((t - y) * 365)); let m = 11; while (CUM[m] > n) m--; return [y, m, n - CUM[m] + 1]; };
export const day = t => { const [y, m, d] = ymd(t); return `${MON[m]} ${d}, ${y}`; };            // 'April 12, 1861'
export const mon = t => { const [y, m] = ymd(t); return `${MON[m].slice(0, 3)} ${y}`; };           // 'Apr 1861'
export const yr = t => Math.floor(t);
// a clock that runs a → b over [u0, u1] of the loop, holds, and rewinds smoothly over [u2, 1]
export const runYear = (u, a, b, u0 = 0.04, u1 = 0.8, u2 = 0.9) => u < u2 ? lerp(a, b, clamp01((u - u0) / (u1 - u0))) : lerp(b, a, smooth(u2, 1, u));

// ---------- the dates the figure and the text share (Office of the Historian, NARA, NPS, Britannica) ----------
export const T = {
  polk: D(1844, 11, 1), texas: D(1845, 3, 1), texasState: D(1845, 12, 29), oregon: D(1846, 6, 15), thornton: D(1846, 4, 25),
  warDeclared: D(1846, 5, 13), wilmot: D(1846, 8, 8), gold: D(1848, 1, 24), guadalupe: D(1848, 2, 2), ratified: D(1848, 3, 10),
  mormons: D(1847, 7, 24), compromise: D(1850, 9, 9), california: D(1850, 9, 9), uncleTom: D(1852, 3, 20), gadsden: D(1853, 12, 30),
  kansasNebraska: D(1854, 5, 30), lawrence: D(1856, 5, 21), sumner: D(1856, 5, 22), pottawatomie: D(1856, 5, 24),
  dredScott: D(1857, 3, 6), lecompton: D(1857, 11, 7), debates: D(1858, 8, 21), harpersFerry: D(1859, 10, 16),
  election: D(1860, 11, 6), sumter: D(1861, 4, 12), callUp: D(1861, 4, 15), confederacy: D(1861, 2, 4), bullRun: D(1861, 7, 21),
  homestead: D(1862, 5, 20), pacificRailway: D(1862, 7, 1), morrill: D(1862, 7, 2), antietam: D(1862, 9, 17), prelim: D(1862, 9, 22),
  emancipation: D(1863, 1, 1), conscription: D(1863, 3, 3), gettysburg: D(1863, 7, 1), vicksburg: D(1863, 7, 4), draftRiots: D(1863, 7, 13),
  address: D(1863, 11, 19), tenPercent: D(1863, 12, 8), wadeDavis: D(1864, 7, 2), atlanta: D(1864, 9, 2), reelected: D(1864, 11, 8),
  marchStart: D(1864, 11, 15), savannah: D(1864, 12, 21), freedmensBureau: D(1865, 3, 3), appomattox: D(1865, 4, 9),
  assassination: D(1865, 4, 14), juneteenth: D(1865, 6, 19), thirteenth: D(1865, 12, 6), kkk: D(1865, 12, 24),
  civilRights1866: D(1866, 4, 9), reconActs: D(1867, 3, 2), impeached: D(1868, 2, 24), acquitted: D(1868, 5, 16),
  fourteenth: D(1868, 7, 9), fifteenth: D(1870, 2, 3), railroad: D(1869, 5, 10), revels: D(1870, 2, 25), kkkAct: D(1871, 4, 20),
  slaughterhouse: D(1873, 4, 14), colfax: D(1873, 4, 13), panic: D(1873, 9, 18), civilRights1875: D(1875, 3, 1),
  cruikshank: D(1876, 3, 27), hayes: D(1877, 3, 5), troopsOut: D(1877, 4, 24),
};

// ---------- 5.1 / 5.2 the nation's growth, 1845–1853 (areas: Historical Statistics of the US, after Rand McNally;
// prices: Office of the Historian). Tiles of the hex map are sorted into these by where they lie (world.js). ----------
export const ACQ = [
  { key: 'tx', name: "Anexión de Texas", when: T.texas, area: 389166, how: "resolución conjunta del Congreso", price: null },
  { key: 'or', name: "Territorio de Oregón", when: T.oregon, area: 286541, how: "tratado con Gran Bretaña en el paralelo 49", price: null },
  { key: 'mc', name: "Cesión Mexicana", when: T.guadalupe, area: 529189, how: "Tratado de Guadalupe Hidalgo", price: 15e6 },
  { key: 'gp', name: "Compra de Gadsden", when: T.gadsden, area: 29670, how: "compra a México", price: 10e6 },
];
export const ACQ_AREA = ACQ.reduce((a, q) => a + q.area, 0);
export const CLAIMS = 3.25e6;                                // US claims against Mexico the treaty also assumed
export const areaBy = y => ACQ.reduce((a, q) => a + (y >= q.when ? q.area : 0), 0);
export const money = x => `$${x >= 1e6 ? +(x / 1e6).toFixed(2) + ' million' : x.toLocaleString('en-US')}`;
export const sq = x => `${Math.round(x).toLocaleString('en-US')} mi²`;
export const GROW = { run: 26, from: 1844.0, to: 1854.5 };
export const growYear = c => runYear(frac(c / GROW.run), GROW.from, GROW.to);
// the trails west, drawn as the years pass ([lon, lat] waypoints; NPS National Historic Trails maps)
export const TRAILS = [
  { key: 'oregon', name: "Camino de Oregón", from: 1843.3, pts: [[-94.4, 39.1], [-96.7, 40.4], [-98.9, 40.7], [-101.7, 41.1], [-104.6, 42.2], [-108.9, 42.3], [-111.0, 42.1], [-112.4, 43.0], [-116.4, 43.6], [-119.0, 45.6], [-122.6, 45.4]] },
  { key: 'california', name: "Camino de California", from: 1848.4, pts: [[-112.4, 43.0], [-114.1, 42.0], [-115.8, 40.9], [-118.7, 40.2], [-119.8, 39.5], [-121.5, 38.6]] },
  { key: 'mormon', name: "Camino de los Mormones", from: 1846.2, pts: [[-91.4, 40.6], [-95.9, 41.3], [-98.9, 40.7], [-101.7, 41.1], [-104.6, 42.2], [-108.9, 42.3], [-111.9, 40.8]] },
];
// where the figure pins the Gold Rush and the Mormon refuge
export const PLACES_W = { gold: { name: "Molino de Sutter", at: [-120.89, 38.8] }, slc: { name: "Salt Lake City", at: [-111.89, 40.76] } };
export const CA = { pop1850: 92597, nativeBefore: 150000, native1870: 30000 };   // 1850 census; Native Californians (Madley; Britannica)

// ---------- 5.1 the cover: one loop through the period on one map ----------
export const COVER = { run: 40, from: 1844.0, to: 1877.5 };
export const coverYear = c => runYear(frac(c / COVER.run), COVER.from, COVER.to, 0.03, 0.86, 0.93);
export const phaseOf = y => y < 1846.36 ? "expansión: Texas y Oregón" : y < 1848.2 ? "la guerra entre México y Estados Unidos" : y < 1860.85 ? "la crisis seccional"
  : y < T.sumter ? 'secession' : y < T.appomattox + 0.15 ? "la Guerra Civil" : "Reconstrucción";

// ---------- 5.3 the Mexican–American War: the armies' marches ([lon, lat, date]) and the battles ----------
export const MEX = { run: 30, from: D(1846, 3, 1), to: D(1848, 6, 12) };
export const mexDate = c => runYear(frac(c / MEX.run), MEX.from, MEX.to, 0.03, 0.84, 0.92);
export const MARCH = {
  taylor: { name: "Taylor", pts: [[-97.4, 27.8, D(1846, 3, 8)], [-97.5, 25.95, D(1846, 3, 28)], [-97.5, 26.0, D(1846, 5, 18)], [-99.1, 26.3, D(1846, 7, 14)], [-100.3, 25.7, D(1846, 9, 21)], [-101.0, 25.4, D(1846, 11, 16)], [-101.04, 25.35, D(1847, 2, 23)], [-101.04, 25.35, D(1848, 6, 12)]] },
  kearny: { name: "Kearny", pts: [[-94.9, 39.35, D(1846, 6, 26)], [-103.4, 38.0, D(1846, 7, 29)], [-105.94, 35.69, D(1846, 8, 18)], [-106.9, 34.1, D(1846, 9, 30)], [-109.5, 33.0, D(1846, 11, 1)], [-114.6, 32.75, D(1846, 11, 25)], [-116.95, 33.08, D(1846, 12, 6)], [-117.16, 32.72, D(1846, 12, 12)], [-118.24, 34.05, D(1847, 1, 10)], [-118.24, 34.05, D(1848, 6, 12)]] },
  scott: { name: "Scott", pts: [[-96.13, 19.2, D(1847, 3, 9)], [-96.13, 19.2, D(1847, 3, 29)], [-96.65, 19.45, D(1847, 4, 18)], [-98.2, 19.04, D(1847, 5, 15)], [-98.2, 19.04, D(1847, 8, 7)], [-99.13, 19.43, D(1847, 9, 14)], [-99.13, 19.43, D(1848, 6, 12)]] },
};
export const MEX_BATTLES = [
  { name: "Incidente de Thornton", at: [-97.7, 26.1], when: T.thornton, win: 'M' },
  { name: "Palo Alto", at: [-97.48, 26.02], when: D(1846, 5, 8), win: 'U' },
  { name: "Rebelión de la Bandera del Oso", at: [-122.46, 38.29], when: D(1846, 6, 14), win: 'U' },
  { name: "Toma de Santa Fe", at: [-105.94, 35.69], when: D(1846, 8, 18), win: 'U' },
  { name: "Monterrey", at: [-100.3, 25.67], when: D(1846, 9, 24), win: 'U' },
  { name: "San Pasqual", at: [-116.95, 33.08], when: D(1846, 12, 6), win: 'M' },
  { name: "Buena Vista", at: [-101.04, 25.35], when: D(1847, 2, 23), win: 'U' },
  { name: 'Veracruz', at: [-96.13, 19.2], when: D(1847, 3, 29), win: 'U' },
  { name: "Cerro Gordo", at: [-96.65, 19.45], when: D(1847, 4, 18), win: 'U' },
  { name: "Ciudad de México", at: [-99.13, 19.43], when: D(1847, 9, 14), win: 'U' },
];
// the strip between the Nueces and the Rio Grande that both claimed
export const NUECES = [[-97.2, 27.85], [-98.5, 28.45], [-99.6, 29.0], [-100.3, 29.7], [-100.95, 29.45], [-99.5, 27.5], [-99.1, 26.4], [-97.15, 25.95]];
// what the US Army held, and from when ([poly, date]); the Treaty returned all of it south of the new line
export const OCCUPIED = [
  { poly: [[-124.5, 32.5], [-114.6, 32.7], [-114.0, 35.5], [-120.0, 42.0], [-124.5, 42.0]], when: D(1846, 7, 7), name: "California", from: [-121.89, 36.6] },   // Sloat at Monterey
  { poly: [[-109.1, 31.8], [-103.0, 31.8], [-103.0, 37.0], [-109.1, 37.0]], when: D(1846, 8, 18), name: "Nuevo México", from: [-105.94, 35.69] },   // Kearny at Santa Fe
  { poly: [[-101.6, 24.8], [-97.1, 25.2], [-97.3, 26.0], [-99.5, 27.5], [-100.9, 26.2], [-101.6, 25.6]], when: D(1846, 9, 24), name: "Noreste de México", from: [-100.3, 25.67] },   // Monterrey
  { poly: [[-99.6, 18.9], [-95.9, 18.8], [-95.9, 19.6], [-97.5, 19.9], [-99.6, 19.9]], when: D(1847, 4, 18), name: "De Veracruz a la Ciudad de México", until: D(1848, 6, 12), scott: true },   // fills along Scott's march
];
// Scott's army by sea: from Brazos Santiago (Feb 15, 1847) to the fleet's gathering at Lobos Island (Feb 21), sailing
// March 2, landing south of Veracruz March 9 (K. Jack Bauer, The Mexican War, 1974; US Army CMH)
export const SCOTT_SEA = [[-97.15, 26.07, D(1847, 2, 15)], [-97.0, 23.6, D(1847, 2, 18)], [-97.23, 21.45, D(1847, 2, 21)], [-97.23, 21.45, D(1847, 3, 2)], [-96.6, 20.2, D(1847, 3, 5)], [-96.05, 19.12, D(1847, 3, 9)]];
export const MEX_WAR = { served: 78718, battle: 1733, other: 11550 };   // US forces (VA, America’s Wars fact sheet)
export const MEX_DEATHS = MEX_WAR.battle + MEX_WAR.other;

// ---------- 5.4 the Senate's balance: states admitted 1845–1861 (free or slave), and the 26 there were in 1844 ----------
export const STATES_1844 = {
  free: ['ME', 'NH', 'VT', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA', 'OH', 'IN', 'IL', 'MI'],
  slave: ['DE', 'MD', 'VA', 'NC', 'SC', 'GA', 'KY', 'TN', 'LA', 'MS', 'AL', 'MO', 'AR'],
};
export const ADMIT = [
  { st: 'FL', name: "Florida", when: D(1845, 3, 3), free: false },
  { st: 'TX', name: "Texas", when: T.texasState, free: false },
  { st: 'IA', name: "Iowa", when: D(1846, 12, 28), free: true },
  { st: 'WI', name: "Wisconsin", when: D(1848, 5, 29), free: true },
  { st: 'CA', name: "California", when: T.california, free: true },
  { st: 'MN', name: "Minnesota", when: D(1858, 5, 11), free: true },
  { st: 'OR', name: "Oregón", when: D(1859, 2, 14), free: true },
  { st: 'KS', name: "Kansas", when: D(1861, 1, 29), free: true },
];
export const BAL = { run: 26, from: 1844.0, to: 1861.3, drop: 0.35 };   // drop: years a new state takes to settle on its pan
export const balYear = c => runYear(frac(c / BAL.run), BAL.from, BAL.to);
// states on each side at year y; `soft` counts a state in as it settles (so the beam tilts smoothly)
export const stateCount = (y, soft = false) => {
  let f = STATES_1844.free.length, s = STATES_1844.slave.length;
  for (const a of ADMIT) { const k = soft ? smooth(a.when - BAL.drop, a.when, y) : (y >= a.when ? 1 : 0); if (a.free) f += k; else s += k; }
  return { free: f, slave: s };
};
export const COMPROMISE_1850 = [
  ["California", "admitido como estado libre", "Norte"],
  ["Nuevo México y Utah", "organizados como territorios; la esclavitud se deja a la soberanía popular", 'both'],
  ["Texas", "renunció a su reclamo sobre el este de Nuevo México; EE. UU. asumió su deuda", 'both'],
  ["Distrito de Columbia", "se abolió el comercio de esclavos (no la esclavitud)", "Norte"],
  ["Ley de Esclavos Fugitivos", "comisionados federales; sin juicio con jurado para el acusado; se podía obligar a los ciudadanos a ayudar", "Sur"],
];
export const TX_DEBT = 10e6;                                  // paid to Texas for the boundary (Compromise of 1850)

// ---------- 5.5 North and South (Union and Confederate states, 1861; US Army Center of Military History,
// American Military History, 1989, pp. 192–193, from the 1860 census) ----------
export const SHARES = [                                      // [what, Union %, Confederacy %]
  ['population', 71, 29], ["kilometraje ferroviario", 71, 29], ["superficie agrícola", 65, 35], ["obreros manufactureros", 92, 8], ["producción manufacturera", 92, 8],
];
export const FACTORIES = { north: 110000, south: 18000 }, RAIL = { north: 22000, south: 9000 };
export const POP = { total: 31443321, north: 23e6, south: 9e6, southEnslaved: 3.5e6 };
// enslaved people by state, 1860 census
export const ENSLAVED = { AL: 435080, AR: 111115, FL: 61745, GA: 462198, LA: 331726, MS: 436631, NC: 331059, SC: 402406, TN: 275719, TX: 182566, VA: 490865, DE: 1798, MD: 87189, KY: 225483, MO: 114931 };
export const CSA = ['SC', 'MS', 'FL', 'AL', 'GA', 'LA', 'TX', 'VA', 'AR', 'TN', 'NC'];
export const STATE_NAME = { VA: "Virginia", NC: "Carolina del Norte", SC: "Carolina del Sur", GA: "Georgia", AL: "Alabama", FL: "Florida", MS: "Misisipi", AR: "Arkansas", LA: "Luisiana", TX: "Texas", TN: "Tennessee" };
export const BORDER = ['DE', 'MD', 'KY', 'MO'];
export const enslavedIn = list => list.reduce((a, s) => a + ENSLAVED[s], 0);
export const ENSLAVED_US = 3953760;                          // 1860 census, the whole country
// immigrants arriving per year (DHS Yearbook of Immigration Statistics, Table 1)
export const IMMIG = { 1830: 23322, 1831: 22633, 1832: 60482, 1833: 58640, 1834: 65365, 1835: 45374, 1836: 76242, 1837: 79340, 1838: 38914, 1839: 68069,
  1840: 84066, 1841: 80289, 1842: 104565, 1843: 52496, 1844: 78615, 1845: 114371, 1846: 154416, 1847: 234968, 1848: 226527, 1849: 297024,
  1850: 369980, 1851: 379466, 1852: 371603, 1853: 368645, 1854: 427833, 1855: 200877, 1856: 200436, 1857: 251306, 1858: 123126, 1859: 121282,
  1860: 153640, 1861: 91918, 1862: 91985, 1863: 176282, 1864: 193418, 1865: 248120, 1866: 318568, 1867: 315722, 1868: 138840, 1869: 352768,
  1870: 387203, 1871: 321350, 1872: 404806, 1873: 459803, 1874: 313339, 1875: 227498, 1876: 169986, 1877: 141857 };
export const decade = y0 => { let n = 0; for (let y = y0; y < y0 + 10; y++) n += IMMIG[y]; return n; };
export const immig = x => { const a = Math.floor(x), b = Math.min(a + 1, 1877), u = x - a; return lerp(IMMIG[a] ?? IMMIG[1877], IMMIG[b], u); };   // for the curve
export const SECT = { run: 24 };
export const SMOKE = { period: SECT.run / 12, puffs: 6 };    // chimney smoke: a puff's rise, and puffs per chimney

// ---------- 5.6 the second party system breaks: popular vote, % (UCSB American Presidency Project) ----------
// side: R antislavery (Free Soil, then Republican), W Whig / American / Constitutional Union, D Democratic
export const VOTES = [
  { year: 1848, rows: [["Free Soil", "Van Buren", 10.1, 'R', 0], ["Whig", "Taylor", 47.3, 'W', 163], ["Demócrata", "Cass", 42.5, 'D', 127]], won: "Taylor" },
  { year: 1852, rows: [["Free Soil", "Hale", 4.9, 'R', 0], ["Whig", "Scott", 43.9, 'W', 42], ["Demócrata", "Pierce", 50.8, 'D', 254]], won: "Pierce" },
  { year: 1856, rows: [["Republicano", "Frémont", 33.1, 'R', 114], ["Americano (Know-Nothing)", "Fillmore", 21.6, 'W', 8], ["Demócrata", "Buchanan", 45.3, 'D', 174]], won: "Buchanan" },
  { year: 1860, rows: [["Republicano", "Lincoln", 39.8, 'R', 180], ["Unión Constitucional", "Bell", 12.6, 'W', 39], ["Demócrata (del Norte)", "Douglas", 29.4, 'D', 12], ['Southern Democratic', "Breckinridge", 18.2, 'D', 72]], won: "Lincoln" },
];
export const PARTY = { run: 24 };
export const KANSAS = { violent: 157, political: 56 };       // deaths 1854–1861 (Dale Watts, Kansas History, 1995)
export const DRED = { majority: 7, minority: 2 };

// ---------- 5.7 the election of 1860 by state (UCSB) and secession ----------
// win: L Lincoln, B Breckinridge, C Bell (Constitutional Union), D Douglas; NJ split 4 Lincoln, 3 Douglas
export const E1860 = {
  ME: [8, 'L'], NH: [5, 'L'], VT: [5, 'L'], MA: [13, 'L'], RI: [4, 'L'], CT: [6, 'L'], NY: [35, 'L'], NJ: [7, 'L'], PA: [27, 'L'], OH: [23, 'L'],
  MI: [6, 'L'], IN: [13, 'L'], IL: [11, 'L'], WI: [5, 'L'], MN: [4, 'L'], IA: [4, 'L'], CA: [4, 'L'], OR: [3, 'L'],
  DE: [3, 'B'], MD: [8, 'B'], NC: [10, 'B'], SC: [8, 'B'], GA: [10, 'B'], FL: [3, 'B'], AL: [9, 'B'], MS: [7, 'B'], LA: [6, 'B'], TX: [4, 'B'], AR: [4, 'B'],
  VA: [15, 'C'], KY: [12, 'C'], TN: [12, 'C'], MO: [9, 'D'],
};
export const NJ_SPLIT = { L: 4, D: 3 };
export const CANDS = [
  { k: 'L', name: "Lincoln", party: "Republicano", ev: 180, pop: 1867198, pct: 39.8 },
  { k: 'B', name: "Breckinridge", party: 'Southern Democratic', ev: 72, pop: 854248, pct: 18.2 },
  { k: 'C', name: "Bell", party: "Unión Constitucional", ev: 39, pop: 591658, pct: 12.6 },
  { k: 'D', name: "Douglas", party: "Demócrata", ev: 12, pop: 1379434, pct: 29.4 },
];
export const EV_TOTAL = Object.values(E1860).reduce((a, [v]) => a + v, 0);
export const EV_MAJ = Math.floor(EV_TOTAL / 2) + 1;
export const evOf = k => Object.entries(E1860).reduce((a, [s, [v, w]]) => a + (s === 'NJ' ? NJ_SPLIT[k] || 0 : w === k ? v : 0), 0);
// secession conventions' votes (the first wave before Lincoln took office, the second after Fort Sumter and his call for troops)
export const SECEDE = {
  SC: D(1860, 12, 20), MS: D(1861, 1, 9), FL: D(1861, 1, 10), AL: D(1861, 1, 11), GA: D(1861, 1, 19), LA: D(1861, 1, 26), TX: D(1861, 2, 1),
  VA: D(1861, 4, 17), AR: D(1861, 5, 6), TN: D(1861, 5, 6), NC: D(1861, 5, 20),
};
export const WAVE1 = CSA.filter(s => SECEDE[s] < T.sumter), WAVE2 = CSA.filter(s => SECEDE[s] > T.sumter);
export const CALL_UP = 75000;                                // volunteers Lincoln called for, April 15, 1861
export const ELEC = { run: 30 };
// the order the states report in the figure: by electoral votes, largest first, so the bars climb fast then slow
export const ELEC_ORDER = Object.keys(E1860).sort((a, b) => E1860[b][0] - E1860[a][0] || a.localeCompare(b));
export const elecU = c => frac(c / ELEC.run);
export const elecReported = u => smooth(0.04, 0.4, u) * ELEC_ORDER.length;                 // how many states have reported
export const secDate = u => lerp(D(1860, 12, 1), D(1861, 6, 1), clamp01((u - 0.46) / 0.38));   // phase two: the secession dates

// ---------- 5.8 the war: Union control spreading through the Confederacy ----------
// Each region of the Confederacy with the date the Union Army held it (approximate lines, at the map's scale; NPS,
// Library of Congress war maps). A region given `a`, `b` and two dates fills along the march from a to b. Anything
// not listed fell at the surrenders: east of the Mississippi in late April–May 1865, the trans-Mississippi in June.
export const CONTROL = [
  { name: "Virginia Occidental", state: 'WV', when: D(1861, 7, 13) },
  { name: "Alexandria y Arlington", poly: [[-77.6, 38.6], [-76.95, 38.6], [-76.95, 39.1], [-77.6, 39.2]], when: D(1861, 5, 24) },
  { name: "Fort Monroe y Norfolk", poly: [[-76.9, 36.6], [-75.9, 36.6], [-75.9, 37.25], [-76.7, 37.3]], when: D(1862, 5, 10) },
  { name: "la Costa Este", poly: [[-76.1, 37.0], [-75.2, 37.0], [-75.2, 38.1], [-76.1, 38.1]], when: D(1861, 11, 20) },
  { name: "Port Royal Sound", poly: [[-81.1, 32.0], [-80.3, 32.15], [-80.5, 32.65], [-81.1, 32.5]], when: D(1861, 11, 7) },
  { name: "los estrechos de Carolina del Norte", poly: [[-77.4, 34.8], [-75.3, 35.0], [-75.5, 36.4], [-77.0, 36.2], [-77.5, 35.4]], when: D(1862, 3, 14) },
  { name: "Tennessee Central", poly: [[-88.2, 36.7], [-85.9, 36.7], [-86.0, 35.55], [-88.2, 35.55]], when: D(1862, 2, 25) },
  { name: "Norte de Alabama", poly: [[-88.2, 35.05], [-85.6, 35.05], [-85.9, 34.45], [-88.1, 34.5]], when: D(1862, 4, 11) },
  { name: "Nueva Orleans", poly: [[-91.4, 28.9], [-88.9, 28.9], [-89.3, 30.25], [-90.4, 30.55], [-91.4, 30.55], [-91.7, 29.8]], when: D(1862, 4, 29) },
  { name: "Pensacola", poly: [[-87.7, 30.2], [-86.8, 30.25], [-86.9, 30.65], [-87.7, 30.65]], when: D(1862, 5, 10) },
  { name: "Noreste de Florida", poly: [[-82.0, 29.9], [-81.2, 29.9], [-81.3, 30.85], [-82.0, 30.8]], when: D(1862, 3, 4) },
  { name: "Oeste de Tennessee y Corinth", poly: [[-90.4, 36.6], [-88.2, 36.7], [-88.0, 34.8], [-90.4, 34.95]], when: D(1862, 6, 6) },
  { name: "Norte de Arkansas", poly: [[-94.7, 36.6], [-90.1, 36.6], [-90.5, 34.5], [-91.6, 35.2], [-94.6, 35.6]], when: D(1862, 7, 12) },
  { name: "el Misisipi hasta Vicksburg", poly: [[-90.8, 35.0], [-91.5, 34.3], [-91.9, 33.5], [-91.8, 32.4], [-92.2, 31.4], [-91.9, 30.5], [-90.9, 30.5], [-90.9, 31.4], [-90.3, 32.3], [-90.4, 33.4], [-90.0, 34.3], [-89.6, 35.0]], when: T.vicksburg },
  { name: "Little Rock y el valle del Arkansas", poly: [[-94.7, 35.6], [-91.6, 35.2], [-91.0, 34.2], [-92.4, 34.3], [-94.6, 34.6]], when: D(1863, 9, 10) },
  { name: "Este de Tennessee", poly: [[-86.0, 36.7], [-81.6, 36.65], [-82.5, 35.9], [-84.3, 35.0], [-86.0, 35.0]], when: D(1863, 9, 3) },
  { name: "Norte de Georgia, hasta Atlanta", poly: [[-85.65, 35.05], [-84.3, 35.05], [-83.8, 33.55], [-84.7, 33.4], [-85.5, 33.9]], when: T.atlanta },
  { name: "Bahía de Mobile", poly: [[-88.3, 30.15], [-87.6, 30.15], [-87.7, 30.6], [-88.2, 30.6]], when: D(1864, 8, 23) },
  { name: "la marcha hacia el mar", poly: [[-84.6, 34.05], [-83.6, 34.1], [-82.2, 33.3], [-80.8, 32.4], [-81.1, 31.75], [-82.8, 32.5], [-84.6, 33.3]], a: [-84.39, 33.75], b: [-81.09, 32.08], when: T.marchStart, until: T.savannah },
  { name: "la campaña de las Carolinas", poly: [[-81.7, 32.2], [-80.6, 32.2], [-80.3, 33.9], [-78.6, 34.6], [-77.3, 35.1], [-77.4, 35.9], [-78.9, 36.1], [-80.4, 35.0], [-81.6, 34.4]], a: [-81.09, 32.08], b: [-78.0, 35.6], when: D(1865, 2, 1), until: D(1865, 3, 23) },
  { name: "Charleston y Wilmington", poly: [[-80.4, 32.4], [-79.5, 32.6], [-77.6, 34.1], [-77.9, 34.4], [-79.6, 33.3], [-80.3, 33.0]], when: D(1865, 2, 18) },
  { name: "Richmond y Petersburg", poly: [[-79.3, 37.0], [-76.3, 36.9], [-76.3, 38.4], [-77.6, 38.6], [-79.3, 37.8]], when: D(1865, 4, 3) },
];
export const SURRENDER = { east: D(1865, 4, 26), west: D(1865, 6, 2), texas: T.juneteenth };
export const WAR = { run: 44, from: D(1861, 3, 1), to: D(1865, 7, 1) };
export const warDate = c => runYear(frac(c / WAR.run), WAR.from, WAR.to, 0.03, 0.86, 0.93);
export const BATTLES = [                                     // victor: U Union, C Confederate, X inconclusive (NPS)
  { name: "Fort Sumter", at: [-79.87, 32.75], when: T.sumter, win: 'C' },
  { name: "Primera batalla de Bull Run", at: [-77.52, 38.81], when: T.bullRun, win: 'C' },
  { name: "Fort Donelson", at: [-87.86, 36.49], when: D(1862, 2, 16), win: 'U' },
  { name: "Shiloh", at: [-88.33, 35.15], when: D(1862, 4, 7), win: 'U' },
  { name: "Nueva Orleans", at: [-90.07, 29.95], when: D(1862, 4, 29), win: 'U' },
  { name: "Antietam", at: [-77.74, 39.47], when: T.antietam, win: 'X' },
  { name: "Fredericksburg", at: [-77.46, 38.3], when: D(1862, 12, 13), win: 'C' },
  { name: "Chancellorsville", at: [-77.64, 38.31], when: D(1863, 5, 6), win: 'C' },
  { name: "Gettysburg", at: [-77.23, 39.83], when: D(1863, 7, 3), win: 'U' },
  { name: "Vicksburg", at: [-90.88, 32.35], when: T.vicksburg, win: 'U' },
  { name: "Chickamauga", at: [-85.26, 34.92], when: D(1863, 9, 20), win: 'C' },
  { name: "Chattanooga", at: [-85.31, 35.05], when: D(1863, 11, 25), win: 'U' },
  { name: "Wilderness", at: [-77.73, 38.3], when: D(1864, 5, 7), win: 'X' },
  { name: "Atlanta", at: [-84.39, 33.75], when: T.atlanta, win: 'U' },
  { name: "Savannah", at: [-81.09, 32.08], when: T.savannah, win: 'U' },
  { name: "Appomattox", at: [-78.8, 37.38], when: T.appomattox, win: 'U' },
];
export const ARMIES = {   // [lon, lat, date] waypoints
  grant: { name: "Grant", pal: 'red', pts: [[-89.18, 37.0, D(1862, 2, 1)], [-87.86, 36.49, D(1862, 2, 16)], [-88.33, 35.15, D(1862, 4, 7)], [-88.52, 34.93, D(1862, 6, 1)], [-89.6, 34.4, D(1862, 12, 1)], [-91.0, 32.6, D(1863, 4, 15)], [-90.88, 32.35, D(1863, 7, 4)], [-90.88, 32.35, D(1863, 10, 15)], [-85.31, 35.05, D(1863, 11, 25)], [-85.31, 35.05, D(1864, 3, 20)], [-77.73, 38.3, D(1864, 5, 5)], [-77.25, 37.6, D(1864, 6, 3)], [-77.4, 37.23, D(1864, 6, 18)], [-77.4, 37.23, D(1865, 4, 2)], [-78.8, 37.38, T.appomattox], [-78.8, 37.38, D(1865, 7, 1)]] },
  sherman: { name: "Sherman", pal: 'red', pts: [[-85.31, 35.05, D(1864, 5, 7)], [-84.39, 33.75, T.atlanta], [-84.39, 33.75, T.marchStart], [-83.23, 33.08, D(1864, 11, 23)], [-81.09, 32.08, T.savannah], [-81.09, 32.08, D(1865, 2, 1)], [-81.03, 34.0, D(1865, 2, 17)], [-78.88, 35.05, D(1865, 3, 11)], [-78.0, 35.38, D(1865, 3, 23)], [-78.9, 36.0, D(1865, 4, 26)], [-78.9, 36.0, D(1865, 7, 1)]] },
  lee: { name: "Lee", pal: 'blue', pts: [[-77.44, 37.54, D(1862, 6, 1)], [-77.44, 37.54, D(1862, 8, 10)], [-77.52, 38.81, D(1862, 8, 30)], [-77.74, 39.47, T.antietam], [-77.46, 38.3, D(1862, 12, 13)], [-77.64, 38.31, D(1863, 5, 6)], [-77.23, 39.83, D(1863, 7, 3)], [-77.7, 38.4, D(1863, 8, 1)], [-77.73, 38.3, D(1864, 5, 7)], [-77.4, 37.2, D(1864, 6, 18)], [-77.4, 37.2, D(1865, 4, 2)], [-78.8, 37.38, T.appomattox], [-78.8, 37.38, D(1865, 7, 1)]] },
};
// the Mississippi, Cairo to the Gulf: the Union held it from the north and the south, and closed the gap at Vicksburg
export const RIVER = [[-89.18, 37.0], [-89.5, 36.5], [-89.9, 35.7], [-90.05, 35.15], [-90.6, 34.5], [-91.1, 33.6], [-91.05, 32.9], [-90.9, 32.35], [-91.4, 31.55], [-91.5, 31.0], [-91.2, 30.45], [-90.6, 30.1], [-90.07, 29.95], [-89.4, 29.3]];
export const RIVER_HELD = { north: [[D(1862, 2, 1), 0], [D(1862, 6, 6), 0.27], [T.vicksburg, 0.55]], south: [[D(1862, 4, 29), 0.92], [D(1862, 5, 9), 0.81], [D(1863, 7, 9), 0.55]] };
export const BLOCKADE = { proclaimed: D(1861, 4, 19), ships: 14, patrol: WAR.run / 4 };   // ships drawn on the coast; patrol: seconds up and down a station
export const DEATHS = { traditional: 620000, hacker: 750000, low: 650000, high: 850000 };   // Fox & Livermore; J. David Hacker, 2011
export const SERVED = { union: 2100000, csaLow: 800000, csaHigh: 900000 };                  // US Army CMH (as above)
export const ANTIETAM = 23000, GETTYSBURG = 51000;                                       // casualties, both sides (NPS)
export const E1864 = { lincoln: 212, mcclellan: 21, pct: 55.1 };

// ---------- 5.9 emancipation: where the Proclamation reached, and when freedom did ----------
export const EMAN = { run: 36, from: D(1862, 8, 1), to: D(1866, 1, 10) };
export const emanDate = c => runYear(frac(c / EMAN.run), EMAN.from, EMAN.to, 0.03, 0.86, 0.93);
// slavery's end where the Proclamation did not reach (state action, then the 13th Amendment)
export const ABOLISH = { MD: D(1864, 11, 1), MO: D(1865, 1, 11), WV: D(1865, 2, 3), TN: D(1865, 2, 22), KY: T.thirteenth, DE: T.thirteenth, exemptLA: D(1864, 9, 5), exemptVA: D(1864, 4, 7) };
// the parts of Confederate states the Proclamation named as exempt (held by the Union by January 1863)
export const EXEMPT = {
  LA: [[-91.4, 28.9], [-88.9, 28.9], [-89.3, 30.25], [-90.4, 30.55], [-91.4, 30.55], [-91.7, 29.8]],   // 13 parishes around New Orleans
  VA: [[-76.9, 36.55], [-75.2, 36.55], [-75.2, 38.1], [-76.1, 38.1], [-76.7, 37.3]],                    // Norfolk, Hampton and the Eastern Shore (with the West Virginia counties)
};
// where the page's events happened (NPS): the 54th Massachusetts at Fort Wagner; Fort Pillow; the news at Galveston
export const EMAN_PLACES = [
  { name: "Fort Wagner", at: [-79.89, 32.71], when: D(1863, 7, 18) },
  { name: "Fort Pillow", at: [-89.84, 35.63], when: D(1864, 4, 12) },
  { name: "Galveston", at: [-94.8, 29.3], when: T.juneteenth },
];
export const USCT = { army: 179000, navy: 19000, share: 0.1 };       // NARA
export const FREED_AT_ONCE = [20000, 50000];                          // freed the day it took effect, where the army already was (estimates vary)
export const EMAN_STEPS = [
  [EMAN.from, "la esclavitud era legal en todos los estados esclavistas"],
  [T.prelim, "22 de sept. de 1862: la proclamación preliminar"],
  [T.emancipation, "1 de ene. de 1863: la Proclamación entra en vigor en las zonas en rebelión"],
  [D(1864, 4, 7), "1864–65: los estados abolen la esclavitud por sí mismos"],
  [T.juneteenth, "19 de junio de 1865: la noticia llega a Galveston, Texas"],
  [T.thirteenth, "6 de dic. de 1865: la 13.ª Enmienda acaba con la esclavitud en todas partes"],
];
export const stepOf = (list, t) => { let s = list[0][1]; for (const [a, x] of list) if (t >= a) s = x; return s; };

// ---------- 5.10 Reconstruction, state by state (military districts under the Reconstruction Acts; readmission; the
// year Democrats ("Redeemers") regained control: Eric Foner, Reconstruction, 1988) ----------
export const RECON = {
  VA: { district: 1, readmit: D(1870, 1, 26), redeem: D(1869, 7, 6) },
  NC: { district: 2, readmit: D(1868, 7, 4), redeem: D(1870, 8, 4) },
  SC: { district: 2, readmit: D(1868, 7, 9), redeem: D(1877, 4, 10) },
  GA: { district: 3, readmit: D(1868, 6, 25), out: D(1869, 12, 22), readmit2: D(1870, 7, 15), redeem: D(1871, 1, 1) },
  AL: { district: 3, readmit: D(1868, 7, 13), redeem: D(1874, 11, 3) },
  FL: { district: 3, readmit: D(1868, 6, 25), redeem: D(1877, 1, 2) },
  MS: { district: 4, readmit: D(1870, 2, 23), redeem: D(1875, 11, 2) },
  AR: { district: 4, readmit: D(1868, 6, 22), redeem: D(1874, 11, 12) },
  LA: { district: 5, readmit: D(1868, 7, 9), redeem: T.troopsOut },
  TX: { district: 5, readmit: D(1870, 3, 30), redeem: D(1874, 1, 15) },
  TN: { district: 0, readmit: D(1866, 7, 24), redeem: D(1869, 10, 1) },
};
export const RECON_RUN = { run: 40, from: D(1865, 5, 1), to: D(1877, 6, 1) };
export const reconDate = c => runYear(frac(c / RECON_RUN.run), RECON_RUN.from, RECON_RUN.to, 0.03, 0.86, 0.93);
// a state's standing at date t: pres (Presidential Reconstruction), mil (military rule), readm (readmitted, Republican-led), redeem
export const reconStatus = (st, t) => {
  const r = RECON[st];
  if (!r) return null;
  if (st === 'TN') return t < r.readmit ? 'pres' : t < r.redeem ? 'readm' : 'redeem';
  if (t < T.reconActs) return 'pres';
  const back = r.readmit2 && t >= r.out && t < r.readmit2;
  if (t < r.readmit || back) return 'mil';
  return t < r.redeem ? 'readm' : 'redeem';
};
export const VIOLENCE = [
  { name: "Masacre de Memphis", at: [-90.05, 35.15], when: D(1866, 5, 1) },
  { name: "Masacre de Nueva Orleans", at: [-90.07, 29.95], when: D(1866, 7, 30) },
  { name: "Masacre de Camilla", at: [-84.21, 31.23], when: D(1868, 9, 19) },
  { name: "Masacre de Colfax", at: [-92.69, 31.52], when: T.colfax },
  { name: "Masacre de Hamburg", at: [-81.97, 33.48], when: D(1876, 7, 8) },
];
export const COLFAX = [70, 150];                               // killed (estimates; the CED gives this range)
export const OFFICE = { documented: 1500, estimate: 2000, congress: 16, senate: 2, house: 14 };   // Foner, Freedom's Lawmakers
export const IMPEACH = { guilty: 35, notGuilty: 19, needed: 36 };   // Senate, May 16, 1868: one vote short of two-thirds
export const E1876 = { hayes: 185, tilden: 184, hayesPct: 48.0, tildenPct: 51.0, disputed: 20, commission: [8, 7] };
export const AMEND = [
  ['13th', "abole la esclavitud, salvo como castigo por un delito", T.thirteenth],
  ['14th', "ciudadanía para todos los nacidos o naturalizados en EE. UU.; igual protección; debido proceso", T.fourteenth],
  ['15th', "no se puede negar el voto por motivos de raza, color o condición previa de servidumbre", T.fifteenth],
];

// ---------- 5.11 sharecropping: an illustrative account (the figure's own numbers, not one family's records) ----------
// A cropper family works the landlord's land for half the crop; a merchant furnishes food and supplies on credit
// against the crop (a lien), at "credit prices" above cash prices. What is left owed carries into the next year.
export const CROP = { run: 30, years: 3, bales: 6, share: 0.5, perBale: 50, furnish: 120, markup: 0.4 };
export const owedAfter = n => { let d = 0; for (let k = 0; k < n; k++) d = Math.max(0, (d + CROP.furnish) * (1 + CROP.markup) - CROP.bales * CROP.share * CROP.perBale); return d; };
export const cropU = c => frac(c / CROP.run);
const cropT = c => Math.min(cropU(c) / 0.92, 1) * CROP.years;    // the three years take 92% of the loop; the rest holds the last ledger
export const cropYear = c => Math.min(CROP.years - 1, Math.floor(cropT(c)));                // 0, 1, 2
export const cropPhase = c => cropT(c) - cropYear(c);                                    // within the year (1 while the last ledger holds)
// what the family owes through the year: credit in spring adds the year's supplies, marked up with the carried debt;
// settling up takes off the family's half of the crop (owedAfter, step by step)
export const owedDuring = (y, ph) => { const d0 = owedAfter(y), d1 = (d0 + CROP.furnish) * (1 + CROP.markup); return lerp(d0, d1, smooth(0.05, 0.25, ph)) + (owedAfter(y + 1) - d1) * smooth(0.84, 0.94, ph); };
export const CROP_STEPS = [[0, "primavera: suministros a crédito, contra la cosecha"], [0.3, "verano: la familia trabaja la cosecha"], [0.55, "otoño: el algodón se desmota y se empaca"], [0.7, "ajuste de cuentas: la mitad para el terrateniente"], [0.82, "el resto para el comerciante, contra la deuda"]];
export const cropStep = c => stepOf(CROP_STEPS, cropPhase(c));

// ---------- 5.12 the period on one strip ----------
export const TL = { run: 40, from: 1844, to: 1877 };
export const tlYear = c => runYear(frac(c / TL.run), TL.from, TL.to + 0.6, 0.03, 0.86, 0.93);
export const EVENTS = [   // row: 0 land and expansion, 1 slavery and union, 2 rights and federal power
  [T.texas, 0, "Anexión de Texas"], [T.oregon, 0, "Tratado de Oregón"], [T.guadalupe, 0, "Guadalupe Hidalgo"], [T.gold, 0, "oro en California"], [T.gadsden, 0, "Compra de Gadsden"],
  [T.homestead, 0, "Ley de Heredad (Homestead Act)"], [T.railroad, 0, "ferrocarril transcontinental"],
  [T.wilmot, 1, "Proviso Wilmot"], [T.compromise, 1, "Compromiso de 1850"], [T.uncleTom, 1, "La cabaña del tío Tom"], [T.kansasNebraska, 1, "Ley Kansas–Nebraska"],
  [T.dredScott, 1, "Dred Scott"], [T.harpersFerry, 1, "Harpers Ferry"], [T.election, 1, "Elección de Lincoln"], [T.sumter, 1, "Fort Sumter"], [T.emancipation, 1, "Emancipación"], [T.appomattox, 1, "Appomattox"],
  [T.thirteenth, 2, "Enmienda 13"], [T.civilRights1866, 2, "Ley de Derechos Civiles"], [T.reconActs, 2, "Leyes de Reconstrucción"], [T.fourteenth, 2, "Enmienda 14"],
  [T.fifteenth, 2, "Enmienda 15"], [T.slaughterhouse, 2, "Casos de los Mataderos (Slaughterhouse Cases)"], [T.cruikshank, 2, "U.S. v. Cruikshank"], [T.hayes, 2, "Compromiso de 1877"],
];
export const ROWS = ["tierras y expansión", "la esclavitud y la Unión", "derechos y poder federal"];
