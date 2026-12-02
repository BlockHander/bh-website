// Early Europe and Colonial Americas, 200–1750 CE: every number the pages quote and the figure draws. Works, dates and
// media are the CED's (works.js); places are where each work was made or stands (lon, lat, rounded); counts and sizes
// are the published ones cited beside each. Each scene reads one clock (seconds); with reduced motion each holds its own
// still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
// a bump 0 → 1 → 0 between a and b (in, hold, out), for a stage that comes and goes within a loop
export const bump = (a, b, u, e = 0.08) => smooth(a, a + e, u) * (1 - smooth(b - e, b, u));

// the scenes in page order, each with its loop (seconds) and its reduced-motion still (seconds into the loop)
export const SCENES = {
  map: [24, 2],
  catacomb: [16, 11], chartres: [18, 5], arena: [24, 21], haggadah: [16, 13], alhambra: [16, 9], merode: [18, 8],
  lippi: [12, 7], venus: [16, 10], sistine: [24, 21], pontormo: [16, 4], cranach: [12, 9], gesu: [18, 9], bruegel: [16, 8],
  sancarlo: [18, 4], teresa: [16, 6], meninas: [16, 10], vermeer: [12, 6], ruysch: [16, 5],
  sabina: [16, 4], genesis: [16, 14], hagia: [24, 18], cordoba: [24, 20], david: [16, 2], rucellai: [16, 13], durer: [12, 3],
  selim: [18, 4], angel: [16, 6],
  vitale: [18, 4], fibulae: [16, 3], lindisfarne: [16, 8], pyxis: [16, 3], bayeux: [24, 8], pazzi: [18, 4], athens: [16, 10],
  urbino: [12, 6], matthew: [12, 6], rembrandt: [18, 15], biombo: [18, 4],
  theotokos: [12, 9], conques: [20, 6], bible: [16, 6], rottgen: [16, 2], supper: [16, 5], isenheim: [24, 16], rubens: [12, 7],
  versailles: [20, 8], guadalupe: [16, 14], casta: [12, 8], hogarth: [18, 16],
  arnolfini: [12, 8], mendoza: [20, 18],
};
export const RUN = Object.fromEntries(Object.entries(SCENES).map(([k, v]) => [k, v[0]]));
export const STILL = Object.fromEntries(Object.entries(SCENES).map(([k, v]) => [k, v[1]]));
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key) => 2 * Math.PI * U(s, key);

// ---------- the unit ----------
export const UNIT = { share: '~21%', from: 48, to: 98 };
// the CED topics and the works each one suggests, in the CED's order (a work suggested twice goes under the first)
export const TOPICS = [
  { t: '3.1', name: "Contextos culturales", works: [48, 60, 63, 64, 65, 66, 71, 72, 75, 78, 79, 82, 83, 88, 89, 91, 92, 96] },
  { t: '3.2', name: "Interacciones dentro de las culturas y entre ellas", works: [49, 50, 52, 56, 69, 70, 74, 84, 90] },
  { t: '3.3', name: "Materiales, procesos y técnicas", works: [51, 53, 55, 57, 59, 67, 76, 80, 85, 87, 94] },
  { t: '3.4', name: "Propósito y público", works: [54, 58, 61, 62, 73, 77, 86, 93, 95, 97, 98] },
  { t: '3.5', name: "Teorías e interpretaciones", works: [68, 81] },
];
// where each work was made or stands, [lon, lat]; Rome, Florence and Mexico City carry several
const ROME = [12.48, 41.9], VAT = [12.45, 41.9], FLOR = [11.26, 43.77], MEX = [-99.13, 19.43];
export const SITE = {
  48: ROME, 49: ROME, 50: [28.98, 41.01], 51: [12.2, 44.42], 52: [28.98, 41.01], 53: [2.35, 49.2], 54: [33.97, 28.56],
  55: [-1.8, 55.67], 56: [-4.78, 37.88], 57: [-4.87, 37.89], 58: [2.4, 44.6], 59: [1.08, 51.28], 60: [1.49, 48.45],
  61: [2.35, 48.85], 62: [7.1, 50.73], 63: [11.88, 45.41], 64: [2.17, 41.39], 65: [-3.59, 37.18], 66: [3.39, 50.6],
  67: FLOR, 68: [3.22, 51.21], 69: FLOR, 70: FLOR, 71: FLOR, 72: FLOR, 73: [9.17, 45.47], 74: [11.08, 49.45], 75: VAT,
  76: VAT, 77: [7.25, 47.9], 78: FLOR, 79: [12.65, 51.87], 80: [12.33, 45.44], 81: MEX, 82: ROME, 83: [4.35, 50.85],
  84: [26.56, 41.68], 85: ROME, 86: [4.4, 51.22], 87: [4.9, 52.37], 88: ROME, 89: ROME, 90: [-68.12, -16.9],
  91: [-3.7, 40.42], 92: [4.36, 52.01], 93: [2.12, 48.8], 94: MEX, 95: MEX, 96: [6.77, 51.23], 97: MEX, 98: [-0.13, 51.5],
};
export const MAP = { y0: 150, y1: 1760 };
// the loop opens on the full map (the cover's picture), empties, and fills again
export const mapYear = u => Math.round(MAP.y0 + (MAP.y1 - MAP.y0) * smooth(0.04, 0.88, frac(u + 0.9)));
export const fmtYear = y => `${Math.round(y)} CE`;

// ---------- 3.1 ----------
// Chartres: the nave vault rises about 37 m (cathedral's published height, 36.55 m); rebuilt after the fire of 1194
export const CHARTRES = { vault: 37, fire: 1194, done: 1220, bays: 6 };
// the Arena Chapel: three tiers of narrative on each long wall; consecrated 25 March 1305
export const ARENA = { tiers: 3, per: 6, consecrated: 1305 };
// the Golden Haggadah (British Library Add MS 27210): 14 full-page miniatures, each in four compartments
export const HAGGADAH = { pages: 14, cells: 4 };
// the Court of the Lions: 124 marble columns round the court, 12 lions under the fountain basin, 4 channels
export const LIONS = { columns: 124, lions: 12, channels: 4, built: '1362–1391', fell: 1492 };
// Sistine ceiling: nine Genesis scenes, seven prophets and five sibyls
export const SISTINE = { scenes: 9, prophets: 7, sibyls: 5, ceiling: [1508, 1512], judgment: [1536, 1541], trent: 1563 };
export const GENESIS9 = ["Separación de la luz y la oscuridad", "Creación del Sol, la Luna y las plantas", "Separación de la tierra y el agua", "Creación de Adán", "Creación de Eva", "Tentación y expulsión", "Sacrificio de Noé", "El Diluvio", "Embriaguez de Noé"];
// Il Gesù: the Jesuits approved 1540; three chapels a side
export const GESU = { jesuits: 1540, plan: 1568, chapels: 3, ceiling: '1676–1679' };
// Las Meninas: the cross of Santiago Velázquez wears was granted in 1659, three years after the painting
export const MENINAS = { knight: 1659 };

// ---------- 3.2 ----------
// Santa Sabina: 24 reused Corinthian columns, 12 a side
export const SABINA = { columns: 24 };
// Hagia Sophia: the dome about 31 m across (30.86–31.24 m, now slightly elliptical), its crown about 55.6 m above the
// floor, 40 windows round its base; first dome fell 558, the rebuilt dome finished 562
export const HAGIA = { d: 31, h: 55.6, windows: 40, built: '532–537', fell: 558, rebuilt: 562, mosque: 1453, museum: 1934, again: 2020 };
// Córdoba: 856 columns stand today; begun 785 by Abd al-Rahman I
export const CORDOBA = { columns: 856, begun: 785, stages: 4, cathedral: 1236 };
// Donatello's David: 158 cm
export const DAVID = { cm: 158 };
// the Selimiye: dome 31.28 m across on eight piers, four minarets about 71 m (70.89 m to the cone's tip)
export const SELIM = { d: 31.28, piers: 8, minarets: 4, mh: 71 };

// ---------- 3.3 ----------
// Bayeux: about 68.38 m long and 50 cm high
export const BAYEUX = { m: 68.38, cm: 50, year: 1066 };
// Lindisfarne: 259 leaves (British Library catalogue)
export const LINDIS = { leaves: 259 };

// ---------- 3.4 ----------
// the Röttgen Pietà: about 88 cm (34½ in) tall
export const ROTTGEN = { cm: 88 };
// Last Supper: about 460 × 880 cm; restored 1978–1999; twelve apostles in four groups of three
export const SUPPER = { h: 460, w: 880, groups: 4, per: 3, restored: '1978–1999' };
// Marriage A-la-Mode: six paintings, engraved and published 1745
export const HOGARTH = { series: 6, prints: 1745 };
// Versailles: the Hall of Mirrors (1678–1684), about 73 m long, 17 windows facing 17 mirrored arches of 357 mirrors;
// the court moved there in 1682
export const MIRRORS = { m: 73, arches: 17, mirrors: 357, built: '1678–1684', court: 1682 };
export const sunU = u => smooth(0.05, 0.9, u);   // the sun's run along the axis, east to west

// ---------- 3.5 ----------
// the Codex Mendoza frontispiece: Tenochtitlan founded 1325 (year 2 House); 51 year signs in the border; ten founders
export const MENDOZA = { founded: 1325, years: 51, founders: 10 };
export const mendozaYears = u => Math.min(MENDOZA.years, Math.floor(MENDOZA.years * smooth(0.05, 0.85, u) + 1e-6));
