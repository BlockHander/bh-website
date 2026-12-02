// Global Contemporary, 1980 CE to Present: every number the pages quote and the figure draws. Works, dates and media are
// the CED's (works.js); sizes, counts and dates of showing are the owning museum's or the artist's published ones, cited
// beside each. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, horn: 16, andro: 20, louvre: 12, paik: 12, stadia: 20, wall: 24, trees: 16, book: 12, sherman: 14, earth: 18, bilbao: 18, pure: 16, darky: 18, shib: 18, maxxi: 18, seeds: 18, panther: 20, trade: 12, neshat: 16, barber: 12, pisupo: 20, wolf: 12, swing: 6, cloth: 20, mantra: 16, gates: 24, crossing: 24 };
export const STILL = { map: 23, horn: 13, andro: 4, louvre: 2, paik: 5, stadia: 11, wall: 14, trees: 10, book: 7, sherman: 8, earth: 13, bilbao: 12, pure: 4, darky: 8, shib: 12, maxxi: 9, seeds: 12, panther: 3, trade: 3, neshat: 11, barber: 9, pisupo: 14, wolf: 3, swing: 1.5, cloth: 5, mantra: 11, gates: 9, crossing: 8 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key) => 2 * Math.PI * U(s, key);
export const sweep = (s, key, k = 1) => Math.sin(2 * Math.PI * k * U(s, key));

// ---------- the unit ----------
export const UNIT = { share: '~11%', works: 27, from: 224, to: 250 };
// where each work's artist was born, [lon, lat] rounded (for The Gates, Christo's; the two were born on the same day,
// Christo in Gabrovo, Jeanne-Claude in Casablanca)
export const BORN = {
  224: [25.3, 42.9],     // Christo: Gabrovo, Bulgaria
  225: [-82.1, 39.3],    // Maya Lin: Athens, Ohio
  226: [-73.95, 40.65],  // Basquiat: Brooklyn, New York
  227: [127.15, 35.8],   // Song Su-nam: Jeonju, Korea
  228: [20.95, 52.1],    // Abakanowicz: Falenty, near Warsaw
  229: [106.5, 29.6],    // Xu Bing: Chongqing
  230: [-76.7, 39.96],   // Koons: York, Pennsylvania
  231: [-74.2, 40.8],    // Sherman: Glen Ridge, New Jersey
  232: [-73.94, 40.81],  // Ringgold: Harlem, New York
  233: [-114.1, 47.3],   // Quick-to-See Smith: St. Ignatius Mission, Flathead Reservation, Montana
  234: [134.6, -22.2],   // Kngwarreye: Alhalkere, Utopia, Northern Territory
  235: [50.0, 36.3],     // Neshat: Qazvin, Iran
  236: [-66.06, 18.44],  // Osorio: Santurce, San Juan, Puerto Rico
  237: [174.8, -41.3],   // Tuffery: Wellington, New Zealand
  238: [127.0, 37.6],    // Paik: Seoul
  239: [-73.8, 40.7],    // Viola: Queens, New York
  240: [-79.4, 43.7],    // Gehry: Toronto
  241: [139.7, 35.7],    // Mori: Tokyo
  242: [11.1, 49.45],    // Kiki Smith: Nuremberg, Germany
  243: [-121.3, 37.96],  // Walker: Stockton, California
  244: [-0.13, 51.5],    // Shonibare: London
  245: [0.98, 5.98],     // El Anatsui: Anyako, Ghana
  246: [38.75, 9.0],     // Mehretu: Addis Ababa
  247: [36.8, -1.3],     // Mutu: Nairobi
  248: [-74.07, 4.7],    // Salcedo: Bogotá
  249: [44.4, 33.3],     // Hadid: Baghdad
  250: [116.4, 39.9],    // Ai Weiwei: Beijing
};
// pins too close to label apart share one label
export const GROUPS = [[226, 230, 231, 232, 239], [225, 240], [227, 238]];
export const MAP = { from: 1978, to: 2011 };
export const mapYear = u => MAP.from + (MAP.to - MAP.from) * smooth(0.04, 0.86, u);
// red: artists born in Africa, Asia, Oceania, Latin America and the Caribbean, or First Nations; blue the rest
export const RED = [227, 229, 233, 234, 235, 236, 237, 238, 241, 245, 246, 247, 248, 249, 250];
export const REGION = Object.fromEntries(Object.keys(BORN).map(n => [n, RED.includes(+n) ? 'red' : 'blue']));

// ---------- 10.1 Horn Players: three panels, words written and crossed out ----------
// The Broad: 96 × 75 in overall, three panels mounted on wood supports
export const HORN = { panels: 3, in: [96, 75] };
export const WORDS = [
  { t: 'BIRD', p: 0, v: 0.86, cross: false },
  { t: 'DIZZY', p: 2, v: 0.86, cross: false },
  { t: 'PREE', p: 1, v: 0.18, cross: false },
  { t: 'ORNITHOLOGY', p: 1, v: 0.9, cross: true },
  { t: 'TEETH', p: 1, v: 0.3, cross: false },
  { t: 'EAR', p: 2, v: 0.1, cross: false },
];
export const wordU = (u, i) => smooth(0.06 + 0.11 * i, 0.16 + 0.11 * i, u) * (1 - smooth(0.92, 1, u));
export const crossU = u => smooth(0.72, 0.8, u) * (1 - smooth(0.92, 1, u));

// ---------- 10.1 Androgyne III ----------
// the Met (1986.221a, b): 48 × 64 5/8 × 24 in
export const ANDRO = { in: [48, 64.625, 24] };

// ---------- 10.1 Dancing at the Louvre ----------
// Gund Gallery, Kenyon College: 73 1/2 × 80 in; the first of the twelve quilts of The French Collection
export const LOUVRE = { daughters: 3, in: [73.5, 80], quilts: 12, first: 1980 };

// ---------- 10.1 Electronic Superhighway ----------
// SAAM: 336 televisions, 575 ft of neon, approx. 15 × 40 × 4 ft, fifty-one channels (one a closed-circuit feed)
export const PAIK = { tvs: 336, neonFt: 575, ft: [15, 40, 4], coined: 1974, channels: 51 };
// a coarse map of the lower 48, one cell per stack of sets (north row first); a schematic, not Paik's layout
export const USMASK = [
  'XXXXXXXXXX...XX.',
  'XXXXXXXXXXXXXXX.',
  'XXXXXXXXXXXXXX..',
  'XXXXXXXXXXXXXX..',
  '.XXXXXXXXXXXXX..',
  '..XXXXXXXXXXX...',
  '....XXXXX..XX...',
  '......XX....X...',
];
// the same cells grouped into blocks of states (Pacific, Mountain, Plains, Great Lakes, East, South, Texas and the
// Southwest), so neon runs between them as it runs between Paik's states; a schematic too
export const USREGION = [
  'PPMMMNNLLL...EE.',
  'PPMMMNNLLLLEEEE.',
  'PPMMMNNLLLLEEE..',
  'PPMMMNNLLLLEEE..',
  '.PMMMNNLLLSSEE..',
  '..MMTTTSSSSSS...',
  '....TTTSS..SS...',
  '......TT....S...',
];

// ---------- 10.1 Stadia II ----------
// Carnegie Museum of Art: 107 3/8 × 140 1/8 in
export const STADIA = { shapes: 36, in: [107.375, 140.125] };

// ---------- 10.2 Vietnam Veterans Memorial ----------
// each wall 246 ft 9 in long, meeting at 125° 12′; 10.1 ft high at the vertex, 8 in at the ends; names in order of
// casualty from 1959 at the vertex east to the end, then from the far end of the west wall back to the vertex, 1975
// NPS: each wall is 72 granite panels (70 inscribed), set into the slope of the ground; the lawn behind is level with the top
export const VVM = { panels: 72, len: 246.75, angle: 125.2, hVertex: 10.1, hEnd: 8 / 12, entries: 1421, age: 21, from: 1959, to: 1975, won: 1981, names: 58281, namesYear: 2021, soldiers: 1984, women: 1993 };   // names: VVMF, 2021
export const namesU = u => smooth(0.05, 0.85, u);
export const namesYear = u => Math.round(VVM.from + (VVM.to - VVM.from) * namesU(u));

// ---------- 10.2 Summer Trees ----------
// broad vertical strokes side by side, densest in the middle of the sheet (a schematic count)
export const TREES = { strokes: 24 };

// ---------- 10.2 A Book from the Sky ----------
// about 4,000 invented characters in pearwood type; the book: 4 volumes, 604 pages, 126 copies
export const BOOK = { chars: 4000, years: 4, shown: 1988, volumes: 4, pages: 604, copies: 126, left: 1990 };

// ---------- 10.2 Untitled #228 ----------
// MoMA: chromogenic print, 208.4 × 122 cm
export const SHERMAN = { series: [1988, 1990], cm: [208.4, 122] };

// ---------- 10.2 Earth's Creation ----------
// four linen panels, about 275 × 632 cm; batik from 1977, canvas from 1988; sold for A$1.056 million in 2007
export const EARTH = { panels: 4, cm: [275, 632], batik: 1977, began: 1988, price: "1.056 millones", sold: 2007 };

// ---------- 10.2 Guggenheim Bilbao ----------
// opened October 18, 1997; about 33,000 titanium sheets; about 24,000 m², 20 galleries (the museum)
export const BILBAO = { opened: "18 de octubre de 1997", sheets: 33000, m2: 24000, galleries: 20 };

// ---------- 10.2 Pure Land ----------
// LACMA: glass with photo interlayer, 120 × 240 in
export const PURE = { musicians: 6, in: [120, 240] };

// ---------- 10.2 Darkytown Rebellion ----------
// Whitney: about 14 × 37 ft overall; Mudam: seventeen cut-paper silhouettes; the title from an anonymous painting in a 1942 catalogue
export const DARKY = { ft: [14, 37], figures: 17, catalogue: 1942, saar: 1997, macarthur: 1997 };

// ---------- 10.2 Shibboleth ----------
// the crack 167 m long; the Turbine Hall (Tate): about 155 m long, 23 m wide, 35 m high
export const SHIB = { m: 167, hall: [155, 23, 35], open: "9 de octubre de 2007", close: "6 de abril de 2008" };
export const crackU = u => smooth(0.02, 0.5, u);
export const fillU = u => smooth(0.72, 0.86, u);

// ---------- 10.2 MAXXI ----------
// Zaha Hadid Architects: competition 1998, opened May 28, 2010, about 27,000 m²; RIBA Stirling Prize 2010
export const MAXXI = { won: 1998, opened: "28 de mayo de 2010", m2: 27000, prize: 2010, pritzker: 2004 };

// ---------- 10.2 Sunflower Seeds ----------
// Tate: 100 million seeds, October 12, 2010 – May 2, 2011; the making: more than 1,600 people in Jingdezhen over about
// two and a half years, about 150 tonnes, about 10 cm deep over 1,000 m²; Tate bought about 8 million in 2012
export const SEEDS = { n: 100e6, artisans: 1600, tonnes: 150, years: 2.5, m2: 1000, cm: 10, tate: 8e6, bought: 2012, open: "12 de octubre de 2010", close: "2 de mayo de 2011" };
export const SEEDDRAW = 3000;   // seeds drawn; each stands for SEEDS.n / SEEDDRAW
export const pourU = u => smooth(0.04, 0.7, u) * (1 - smooth(0.93, 1, u));

// ---------- 10.4 The Gates ----------
// February 12–27, 2005: 7,503 gates, 16 ft tall, along 23 miles of paths; proposed 1979, rejected 1981, approved 2003;
// about $21 million, the artists' own figure
export const GATES = { n: 7503, days: 16, miles: 23, ft: 16, proposed: 1979, rejected: 1981, approved: 2003, cost: 21 };

// ---------- 10.3 ----------
// Chrysler Museum of Art: 86 × 170 in
export const TRADE = { in: [86, 170] };
// Neshat left Iran in 1974 and went back in 1990
export const NESHAT = { left: 1974, back: 1990 };
// Te Papa: about 1150 × 650 × 2170 mm (high, wide, long)
export const PISUPO = { mm: [1150, 650, 2170] };
// Guggenheim: 16 ft high; 10 min 57 s
export const CROSSING = { ft: 16, time: "10 min 57 s" };
// MoMA: 41 × 20 1/2 × 19 in, one of an edition of three
export const PANTHER = { in: [41, 20.5, 19], edition: 3 };
// Centre Pompidou: 192 × 223.5 cm
export const WOLF = { cm: [192, 223.5] };
// Fragonard's The Swing, 1767, Wallace Collection
export const SWING = { fragonard: 1767 };
// Harn Museum of Art: 16 ft × 17 ft 1 in
export const ANATSUI = { size: "16 ft × 17 ft 1 in" };
export const tinU = u => smooth(0.05, 0.75, u) * (1 - smooth(0.92, 1, u));
export const CLOTH = { cols: 30, rows: 20 };
