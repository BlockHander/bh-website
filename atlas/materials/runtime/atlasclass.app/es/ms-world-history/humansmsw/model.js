// Early humans and the farming revolution (World History 6–7, chapter 1): every date and number the pages, plates,
// readouts and figure use, and the clock of each scene. Pure functions of the clock (seconds); every loop closes on
// its scene's run. Dates: "years ago" for the deep past (before present, counted from about now), BCE after farming.
// Sources: Hublin et al. 2017 (Nature 546: 289, Jebel Irhoud, about 300,000 years ago); Smithsonian Human Origins
// (out of Africa 70,000–50,000 years ago; Australia by about 50,000; Europe about 45,000); Dillehay et al. (Monte Verde,
// Chile, about 14,500 years ago, challenged by a 2026 Science study); Britannica (Lascaux about 17,000 years ago; Jericho's
// wall and tower c. 8000 BCE; the first farming in the Fertile Crescent c. 9500 BCE; cuneiform c. 3200 BCE); UNESCO World Heritage listing (Çatalhöyük, about 7400–6200 BCE).
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const stepOf = (steps, u) => { let s = steps[0][1]; for (const [a, t] of steps) if (u >= a) s = t; return s; };
export const k = x => Math.round(x).toLocaleString('en-US');
// years ago as the readouts show them: to the nearest 500
export const bce = y => { const a = Math.round(-y / 50) * 50; return `${a < 10000 ? a : k(a)} BCE`; };   // a BCE year, to the nearest 50
export const ya500 = y => k(Math.round(y / 500) * 500);

// ---------- the deep past ----------
export const SAPIENS = 300000;          // years ago: the oldest Homo sapiens fossils, Jebel Irhoud, Morocco
export const LEAVE = [70000, 50000];    // years ago: our species spreads out of Africa
export const LASCAUX = 17000;           // years ago: the paintings in the Lascaux cave, France
export const ICE_END = 11700;           // years ago: the last ice age ends
export const WRITING = -3200;           // c. 3200 BCE: writing in Sumer; the end of prehistory there
export const C14 = 5730;                // years: the half-life of carbon-14

// ---------- 1.2–1.3 peopling the world: where people had reached, and about when (years ago). A tile takes the date of
// the nearest waypoint (a schematic of the spread, not a survey) ----------
export const WAY = [
  // Africa: our species' home, long before the figure starts
  { lon: 36, lat: 2, ya: SAPIENS, r: "África" }, { lon: 0, lat: 12, ya: 200000, r: "África" }, { lon: 25, lat: -22, ya: 200000, r: "África" }, { lon: 5, lat: 30, ya: 200000, r: "África" }, { lon: 27, lat: 26, ya: 200000, r: "África" },
  { lon: 36, lat: 31, ya: 65000, r: "Asia sudoccidental" }, { lon: 48, lat: 22, ya: 65000, r: "Asia sudoccidental" },
  { lon: 78, lat: 21, ya: 60000, r: "Asia meridional" }, { lon: 102, lat: 16, ya: 55000, r: "Sudeste asiático" }, { lon: 116, lat: -2, ya: 52000, r: "Sudeste asiático" },
  { lon: 134, lat: -25, ya: 50000, r: "Australia" }, { lon: 145, lat: -6, ya: 50000, r: "Australia" },
  { lon: 10, lat: 48, ya: 45000, r: "Europa" }, { lon: 30, lat: 55, ya: 42000, r: "Europa" }, { lon: 65, lat: 42, ya: 45000, r: "Asia Central" },
  { lon: 110, lat: 32, ya: 45000, r: "Asia oriental" }, { lon: 138, lat: 37, ya: 38000, r: "Asia oriental" },
  { lon: 95, lat: 60, ya: 35000, r: "Siberia" }, { lon: 150, lat: 66, ya: 28000, r: "Siberia" },
  { lon: -152, lat: 64, ya: 16000, r: "las Américas" }, { lon: -100, lat: 48, ya: 15500, r: "las Américas" }, { lon: -100, lat: 22, ya: 15000, r: "las Américas" },
  { lon: -62, lat: -8, ya: 14800, r: "las Américas" }, { lon: -70, lat: -40, ya: 14500, r: "las Américas" },
  { lon: 47, lat: -19, ya: 2000, r: "Madagascar" }, { lon: -28, lat: 38.5, ya: 600, r: "las Azores" },   // settled late, after the figure's span   // settled only about 2,000 years ago, after the figure's span
];
// the paths the spread is drawn along (lon, lat), each with the years ago it starts and ends
export const PATHS = [
  { pts: [[38, 6], [38, 20], [43, 13], [52, 18], [60, 25], [70, 22], [80, 18], [92, 22], [100, 14], [106, 4], [114, -4], [124, -9], [132, -16], [134, -24]], a: 66000, b: 50000 },
  { pts: [[36, 22], [35, 31], [33, 38], [25, 42], [15, 46], [5, 48]], a: 64000, b: 45000 },
  { pts: [[80, 25], [92, 32], [105, 34], [116, 38], [128, 45], [140, 55], [160, 64], [175, 66], [189, 66]], a: 58000, b: 17000 },
  { pts: [[-168, 66], [-152, 62], [-130, 55], [-118, 45], [-105, 33], [-97, 20], [-84, 10], [-77, 2], [-75, -10], [-70, -25], [-72, -40]], a: 16000, b: 14500 },
];
// the clock: years ago run from FROM to TO over most of the run, hold, then the land clears for the next loop
export const SPREAD = { run: 24, from: 75000, to: 12000 };
export const spreadU = c => frac(c / SPREAD.run);
export const yaOf = c => SPREAD.from - (SPREAD.from - SPREAD.to) * clamp01((spreadU(c) - 0.04) / 0.76);
// how far one tile has risen at the clock: 0 before people reach it, 1 a little after; everything sinks at the run's end
export const reached = (ya, c) => { const u = spreadU(c); return smooth(ya + 1500, ya - 1500, yaOf(c)) * (1 - smooth(0.93, 0.99, u)); };
export const nearestWay = (lon, lat) => { let b = WAY[0], d = Infinity; for (const w of WAY) { const e = ((w.lon - lon) * Math.cos(lat * Math.PI / 180)) ** 2 + (w.lat - lat) ** 2; if (e < d) { d = e; b = w; } } return b; };
export const ARRIVE = [["África", SAPIENS], ["Asia sudoccidental", 65000], ["Australia", 50000], ["Europa", 45000], ["las Américas", 15000]];
export const regionNow = c => { const y = yaOf(c); return WAY.filter(w => w.ya < SPREAD.from && w.ya >= y).sort((a, b) => a.ya - b.ya)[0]?.r ?? "África"; };

// ---------- 1.1 the dig: layers of soil, the deepest the oldest (a hypothetical site) ----------
export const LAYERS = [
  { name: "capa superficial del suelo", ya: 0, find: "una moneda moderna" },
  { name: "piso de la aldea", ya: 4000, find: "pedazos de vasijas de barro" },
  { name: "hogar de los agricultores", ya: 9000, find: "semillas de trigo carbonizadas" },
  { name: "campamento de cazadores", ya: 14000, find: "una punta de lanza de piedra" },
];
export const DIG = { run: 16 };
export const digU = c => frac(c / DIG.run);
// how deep the dig has gone (0 … the number of layers), and the layer being uncovered
export const digDepth = c => { const u = digU(c); return LAYERS.length * smooth(0.06, 0.78, u) * (1 - smooth(0.9, 0.98, u)); };
export const digLayer = c => Math.min(LAYERS.length - 1, Math.floor(digDepth(c)));
// carbon-14: the share left after t years
export const c14Left = t => 0.5 ** (t / C14);

// ---------- 1.4 the farming revolution: where farming began on its own, and about when ----------
export const FARMS = [
  { key: 'fertile', where: "la Media Luna Fértil", lon: 40, lat: 35, y: -9500, crops: "trigo, cebada, lentejas; ovejas y cabras" },
  { key: 'china', where: 'China', lon: 113, lat: 32, y: -7000, crops: "mijo en el río Amarillo, arroz en el Yangtsé; cerdos" },
  { key: 'meso', where: "Mesoamérica", lon: -98, lat: 18, y: -7000, crops: "maíz, frijol y calabaza" },
  { key: 'andes', where: "los Andes", lon: -73, lat: -14, y: -5000, crops: "papas y otros tubérculos" },
  { key: 'sahel', where: "África subsahariana", lon: 30, lat: 15, y: -3000, crops: "sorgo y, más tarde, mijo perla" },
];
export const FARM = { run: 20, from: -10000, to: -2500 };
export const farmU = c => frac(c / FARM.run);
export const farmYear = c => FARM.from + (FARM.to - FARM.from) * clamp01((farmU(c) - 0.04) / 0.76);
export const farmOn = (f, c) => smooth(f.y - 150, f.y + 350, farmYear(c)) * (1 - smooth(0.93, 0.99, farmU(c)));
export const farmsBy = c => FARMS.filter(f => f.y <= farmYear(c));

// ---------- 1.5–1.6 a farming village: a year of fields, and the surplus it stores (hypothetical numbers) ----------
export const VILLAGE = { run: 30, years: 3, harvest: 12, eat: 8 };   // baskets of grain a year: harvested, eaten
export const SURPLUS = VILLAGE.harvest - VILLAGE.eat;                 // 4 baskets a year to store or trade
export const villU = c => frac(c / VILLAGE.run);
export const villYear = c => Math.min(VILLAGE.years - 1, Math.floor(villU(c) * VILLAGE.years));
export const seasonU = c => frac(villU(c) * VILLAGE.years);
export const SEASONS = [[0, 'planting'], [0.2, "el grano crece"], [0.6, 'harvest'], [0.78, "almacenar el excedente"]];
export const season = c => stepOf(SEASONS, seasonU(c));
// grain standing in the fields (0 … 1): sown, grows, cut at harvest
export const grain = c => { const u = seasonU(c); return smooth(0.05, 0.55, u) * (1 - smooth(0.62, 0.74, u)); };
// baskets of surplus in the storeroom: SURPLUS more after each harvest, all traded away at the loop's end
export const stored = c => { const y = villYear(c), u = seasonU(c); return SURPLUS * (y + smooth(0.78, 0.92, u)) * (1 - smooth(0.96, 1, villU(c))); };
export const JOBS = ['potter', 'toolmaker', 'weaver', 'priest'];
// the features most historians list for a civilization
export const FEATURES = ['cities', "un gobierno organizado", "una religión organizada", "clases sociales", "oficios especializados", "artes y construcción", "obras públicas", 'writing'];
// the first towns
export const JERICHO = -8000, CATAL = -7400;
