// Ancient Mediterranean, 3500 BCE–300 CE: every number the pages quote and the figure draws. Works, dates and media are
// the CED's (works.js); places are the sites (lon, lat, rounded); sizes and counts are the holding museum's or the
// excavators' published ones, cited beside each. Each scene reads one clock (seconds); with reduced motion each holds its
// own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
// up over [a, b], down over [c, d]: a thing that appears and goes within one run
export const hump = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));
export const RUN = {
  map: 30, zig: 18, narmer: 16, votive: 18, scribe: 16, ur: 20, giza: 24, menkaura: 16, karnak: 20, amarna: 16, hunefer: 16,
  lamassu: 18, agora: 24, kore: 16, spouses: 16, triclinium: 16, krater: 18, hegeso: 16, pergamon: 18, mosaic: 20, boxer: 16,
  pantheon: 24, ludovisi: 18, kouros: 16, doryphoros: 16, augustus: 16, colosseum: 24, hatshepsut: 20, tut: 24, apadana: 20,
  acropolis: 24, vettii: 18, patrician: 18, trajan: 24, hammurabi: 20, veii: 16, nike: 16,
};
export const STILL = {
  map: 29, zig: 12, narmer: 10, votive: 3, scribe: 2, ur: 2, giza: 22, menkaura: 3, karnak: 10, amarna: 12, hunefer: 14,
  lamassu: 9, agora: 23, kore: 7, spouses: 3, triclinium: 4, krater: 3, hegeso: 9, pergamon: 9, mosaic: 17, boxer: 9,
  pantheon: 9, ludovisi: 15, kouros: 8, doryphoros: 8, augustus: 8, colosseum: 21, hatshepsut: 16, tut: 8, apadana: 11,
  acropolis: 15, vettii: 9, patrician: 2, trajan: 21, hammurabi: 17, veii: 4, nike: 4,
};
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n = 1) => 2 * Math.PI * n * U(s, key);
export const fmtYear = y => y < 0 ? `${Math.abs(Math.round(y / 10) * 10)} BCE` : `${Math.max(Math.round(y / 10) * 10, 1)} CE`;

// ---------- the unit ----------
export const UNIT = { share: '~15%', works: 36, from: 12, to: 47 };
// sites, [lon, lat], for the cover map: the building's site, or where the work was found (19: made in Babylonia, found at
// Susa, where an Elamite king had carried it; 33: found at Orvieto, made in Athens, placed there; 34: the Roman copy,
// found at Pompeii)
export const SITE = {
  12: [45.64, 31.32], 13: [32.78, 25.1], 14: [44.73, 33.48], 15: [31.22, 29.87], 16: [46.1, 30.96], 17: [31.13, 29.98],
  18: [31.13, 29.97], 19: [48.25, 32.19], 20: [32.66, 25.72], 21: [32.61, 25.74], 22: [30.9, 27.65], 23: [32.6, 25.74],
  24: [32.6, 25.7], 25: [43.23, 36.51], 26: [23.72, 37.97], 27: [23.95, 37.73], 28: [23.73, 37.97], 29: [12.1, 42.0],
  30: [52.89, 29.93], 31: [12.4, 42.02], 32: [11.76, 42.25], 33: [23.73, 37.97], 34: [14.49, 40.75], 35: [23.73, 37.97],
  36: [23.72, 37.98], 37: [25.53, 40.5], 38: [27.18, 39.13], 39: [14.48, 40.75], 40: [14.48, 40.75], 41: [12.49, 41.9],
  42: [12.48, 42.42], 43: [12.49, 42.01], 44: [12.49, 41.89], 45: [12.48, 41.9], 46: [12.48, 41.9], 47: [12.5, 41.9],
};
// the unit's cultures, as the map labels them
export const REGION = [
  { key: 'near', name: "Antigo Oriente Próximo", at: [47, 35.5], works: [12, 14, 16, 19, 25, 30] },
  { key: 'egypt', name: "Egito dinástico", at: [31, 23], works: [13, 15, 17, 18, 20, 21, 22, 23, 24] },
  { key: 'greece', name: "Grécia e Ásia Menor", at: [25, 43], works: [26, 27, 28, 33, 35, 36, 37, 38] },
  { key: 'italy', name: "Etrúria e Roma", at: [19, 45], works: [29, 31, 32, 34, 39, 40, 41, 42, 43, 44, 45, 46, 47] },
];
// the cover's clock runs the unit's span, 3500 BCE → 300 CE, linear
export const MAP = { from: -3500, to: 300 };
export const mapYear = u => MAP.from + (MAP.to - MAP.from) * smooth(0.04, 0.86, u);

// ---------- 2.1 the White Temple and its ziggurat ----------
// Uruk: the ziggurat about 12 m high (40 ft, Smarthistory), the temple on it whitewashed mud brick, for the sky god Anu.
// The climb turns corners (a bent axis), so the shrine is never seen head-on from below.
export const ZIG = { m: 12, god: "Anu", courses: 6 };
export const zigBuild = u => smooth(0.04, 0.4, u);
export const zigClimb = u => smooth(0.45, 0.88, u);

// ---------- 2.1 the Palette of King Narmer ----------
// greywacke, about 64 cm tall (Egyptian Museum, Cairo, JE 32169), found at Hierakonpolis in 1897–98 (Quibell and Green)
export const NARMER = { cm: 64, found: '1897–98' };
export const smite = u => Math.sin(2 * Math.PI * 2 * u);

// ---------- 2.1 the Eshnunna votive figures ----------
// the Square Temple hoard: twelve figures, found in 1934 under the temple floor (Frankfort, Oriental Institute); the
// tallest about 72 cm. The other heights here are a schematic of the group, tallest to smallest.
export const VOTIVE = { n: 12, tallest: 72, found: 1934 };
export const VH = Array.from({ length: VOTIVE.n }, (_, i) => 1 - 0.62 * (i / (VOTIVE.n - 1)) ** 0.8);

// ---------- 2.1 the Seated scribe ----------
// painted limestone, 53.7 cm high (Louvre E 3023); found at Saqqara in 1850 (Mariette); eyes of rock crystal set in copper
export const SCRIBE = { cm: 53.7, found: 1850 };

// ---------- 2.1 the Standard of Ur ----------
// wood inlaid with shell, lapis lazuli and red limestone, 21.6 cm high and 49.5 cm long (British Museum 121201);
// excavated by Leonard Woolley in the Royal Cemetery at Ur, 1927–28. Two long sides, three registers each.
export const UR = { h: 21.6, l: 49.5, found: '1927–28', registers: 3 };
export const urSide = u => frac(u) < 0.5 ? "Guerra" : "Paz";
export const urTurn = u => Math.PI * (smooth(0.38, 0.5, u) + smooth(0.88, 1, u));

// ---------- 2.1 the Great Pyramids and the Great Sphinx ----------
// original heights and base sides in metres (Lehner, The Complete Pyramids); each rises in the order it was built
export const PYR = [
  { key: 'khufu', name: "Quéops", h: 146.6, b: 230.3, at: [0, 0] },
  { key: 'khafre', name: "Quéfren", h: 143.5, b: 215.3, at: [-260, 330] },
  { key: 'menkaure', name: "Miquerinos", h: 65.5, b: 103, at: [-520, 620] },
];
export const SPHINX = { l: 73, h: 20 };
export const pyrRise = (u, i) => smooth(0.05 + 0.27 * i, 0.27 + 0.27 * i, u) * (1 - smooth(0.94, 1, u));

// ---------- 2.1 King Menkaura and queen ----------
// greywacke, 142.2 cm high (MFA Boston 11.1738); found in 1910 in Menkaura's valley temple (Reisner); left unfinished
export const MENK = { cm: 142.2, found: 1910 };

// ---------- 2.1 the Hypostyle Hall at Karnak ----------
// 134 columns in 16 rows; the 12 of the central aisle about 21 m tall (69 ft, Smarthistory), the rest about 14 m; the
// hall about 102 × 53 m.
// The central roof stands higher, and the gap between it and the side roofs is the clerestory: stone grilles letting in light.
export const KARNAK = { cols: 134, rows: 16, tall: 21, short: 14, w: 102, d: 53, nave: 12 };
// the sun's angle over the day, for the light through the grilles (degrees from the horizon)
export const sunEl = u => 25 + 50 * Math.sin(Math.PI * smooth(0.05, 0.95, u));

// ---------- 2.1 Akhenaten, Nefertiti, and three daughters ----------
// limestone house altar, 33.5 × 39.5 cm (Neues Museum, Berlin, ÄM 14145); sunken relief
export const AMARNA = { h: 33.5, w: 39.5, rays: 9 };
export const rayU = u => hump(u, 0.05, 0.5, 0.88, 0.98);

// ---------- 2.1 the Last judgment of Hunefer ----------
// painted papyrus, a sheet about 40 cm high (British Museum EA 9901); the heart weighed against the feather of Maat
export const HUNEFER = { cm: 40 };
// the balance, nudged, swings and settles level: the heart is as light as the feather
export const beam = u => 0.35 * Math.sin(2 * Math.PI * 3 * u) * Math.exp(-4 * u);

// ---------- 2.1 the lamassu ----------
// alabaster, about 4.2 m high (the Louvre's pair, AO 19857); five legs: two seen from the front, four from the side
export const LAMASSU = { m: 4.2, legs: 5 };
export const lamTurn = u => (Math.PI / 2) * (smooth(0.08, 0.42, u) - smooth(0.58, 0.92, u));
export const lamView = u => lamTurn(u) < Math.PI / 4 ? "de frente: parado" : "de lado: em marcha";

// ---------- 2.1 the Athenian agora ----------
// a schematic plan (metres, x east, z south, the Panathenaic Way crossing from the Dipylon gate, northwest, to the
// Acropolis, southeast), each building rising in its period
export const AGORA_PERIODS = ["Arcaico", "Clássico", "Helenístico", "Romano"];
export const AGORA = [
  { key: 'royal', name: "Pórtico Real", p: 0, at: [-55, -75], wd: [18, 8], civic: true },
  { key: 'boul', name: "Bouleutério (sede do conselho)", p: 0, at: [-75, -10], wd: [22, 22], civic: true },
  { key: 'tholos', name: "Tholos (refeitório do conselho)", p: 1, at: [-72, 25], r: 9, civic: true },
  { key: 'poikile', name: "Pórtico Pintado (Stoa Poikile)", p: 1, at: [-15, -95], wd: [40, 10] },
  { key: 'heph', name: "Templo de Hefesto", p: 1, at: [-120, -15], wd: [14, 32], temple: true },
  { key: 'zeus', name: "Pórtico de Zeus", p: 1, at: [-62, -48], wd: [40, 10] },
  { key: 'middle', name: "Pórtico Central", p: 2, at: [5, 40], wd: [100, 14] },
  { key: 'attalos', name: "Pórtico de Átalo", p: 2, at: [60, -15], wd: [12, 100] },
  { key: 'odeion', name: "Odeão de Agripa", p: 3, at: [0, -5], wd: [26, 30] },
];
export const AGORA_SPAN = [-600, 150];
export const agoraPhase = u => Math.min(Math.floor(smooth(0.03, 0.86, u) * 4.0001), 3);

// ---------- 2.1 the Peplos Kore ----------
// marble with painted details, 1.18 m high (Acropolis Museum 679); found in 1886 near the Erechtheion
export const KORE = { m: 1.18, found: 1886 };
export const paintU = u => hump(u, 0.15, 0.35, 0.65, 0.85);

// ---------- 2.1 the Sarcophagus of the Spouses ----------
// terra cotta, 1.14 m high and 1.9 m long (Villa Giulia, Rome); from the Banditaccia cemetery at Cerveteri, found 1881
export const SPOUSES = { h: 1.14, l: 1.9, found: 1881 };

// ---------- 2.1 the Tomb of the Triclinium ----------
// a chamber tomb at Tarquinia, found in 1830; its paintings were taken off the walls and are in the Tarquinia museum
export const TRICLINIUM = { found: 1830, couches: 3 };

// ---------- 2.1 the Niobides Krater ----------
// a calyx krater, 54 cm high (Louvre G 341), found at Orvieto
export const KRATER = { cm: 54, grounds: 4 };

// ---------- 2.1 the Grave stele of Hegeso ----------
// marble, 1.58 m high (National Archaeological Museum, Athens, 3624); found in the Kerameikos cemetery in 1870
export const HEGESO = { m: 1.58, found: 1870 };
export const necklace = u => hump(u, 0.2, 0.35, 0.7, 0.85);

// ---------- 2.1 the Great Altar of Pergamon ----------
// the Gigantomachy frieze round the base: about 113 m long and 2.3 m high; excavated 1878–86 (Humann), in Berlin since
export const PERG = { frieze: 113, fh: 2.3, dug: '1878–86' };
export const climb = u => Math.sin(2 * Math.PI * u);

// ---------- 2.1 the Alexander Mosaic ----------
// the figured field about 5.1 × 2.7 m (Naples, Museo Archeologico Nazionale 10020); estimates of its tesserae run from
// 1.5 to 4 million
export const MOSAIC = { w: 5.1, h: 2.7, tesserae: "1.5–4 milhões", cols: 48, rows: 26 };
export const tileU = u => smooth(0.04, 0.4, u);

// ---------- 2.1 the Seated boxer ----------
// bronze, 1.28 m high (Museo Nazionale Romano, Palazzo Massimo 1055); found in 1885 on the Quirinal in Rome
export const BOXER = { m: 1.28, found: 1885 };
export const boxerHead = u => 0.55 * smooth(0.15, 0.45, u) * (1 - smooth(0.7, 0.95, u));

// ---------- 2.1 the Pantheon ----------
// the rotunda: 43.3 m across and 43.3 m from floor to oculus, so a sphere of that size fits it exactly; the oculus
// about 8.2 m across; 16 granite columns in the portico, 8 across the front
export const PAN = { d: 43.3, oculus: 8.2, cols: 16, front: 8, coffers: 28, rings: 5 };
// the patch of sunlight through the oculus over a day: its angle from the vertical
export const sunTilt = u => 0.75 * Math.cos(Math.PI * smooth(0.05, 0.95, u));

// ---------- 2.1 the Ludovisi Battle Sarcophagus ----------
// marble, 1.53 m high (Palazzo Altemps, Rome 8574); found in 1621 near the Porta Tiburtina
export const LUDO = { m: 1.53, found: 1621 };
export const crowd = u => smooth(0.04, 0.6, u) * (1 - smooth(0.93, 1, u));

// ---------- 2.2 the Anavysos Kouros ----------
// marble with traces of paint, about 1.94 m high (National Archaeological Museum, Athens, 3851)
export const KOUROS = { m: 1.94 };
export const blockU = u => 1 - hump(u, 0.15, 0.4, 0.65, 0.9);

// ---------- 2.2 the Doryphoros ----------
// the Roman marble copy from Pompeii, 2.12 m high (Naples, Museo Archeologico Nazionale 6011). Polykleitos' Canon set the
// parts in proportion to one another; the head about one-seventh of the height.
export const DORY = { m: 2.12, heads: 7 };
export const contra = u => smooth(0.1, 0.4, u) * (1 - smooth(0.65, 0.95, u));
export const HIP = 0.12;

// ---------- 2.2 Augustus of Prima Porta ----------
// marble, 2.03 m high (Vatican Museums 2290); found in 1863 at Livia's villa at Prima Porta. The breastplate shows the
// Parthians returning Roman standards, in 20 BCE.
export const AUG = { m: 2.03, found: 1863, standards: -20 };
export const ghostU = u => hump(u, 0.15, 0.35, 0.65, 0.85);

// ---------- 2.2 the Colosseum ----------
// outer ellipse about 189 × 156 m, 48 m high, 80 arches round each storey; seats for about 50,000
export const COL = { a: 189, b: 156, h: 48, arches: 80, seats: '50,000' };
export const STOREYS = [
  { name: "Andar térreo: meias-colunas toscanas (dóricas)", h: 10.5 },
  { name: "Segundo andar: meias-colunas jônicas", h: 11.8 },
  { name: "Terceiro andar: meias-colunas coríntias", h: 11.6 },
  { name: "Ático: pilastras coríntias", h: 14.1 },
];
export const storeyU = (u, i) => smooth(0.05 + 0.18 * i, 0.2 + 0.18 * i, u) * (1 - smooth(0.94, 1, u));

// ---------- 2.3 the Mortuary temple of Hatshepsut ----------
// Deir el-Bahri: three terraces, each fronted by a colonnade, joined by ramps on one axis, backed by the cliff
export const HAT = { terraces: 3 };
export const hatRise = (u, i) => smooth(0.04 + 0.14 * i, 0.16 + 0.14 * i, u) * (1 - smooth(0.94, 1, u));
export const walk = u => smooth(0.5, 0.88, u);

// ---------- 2.3 Tutankhamun's innermost coffin ----------
// solid gold, 110.4 kg (weighed in 1929; Egyptian Museum, Cairo, JE 60671); inside two more coffins, a stone
// sarcophagus and four gilded shrines. The tomb was found by Howard Carter in 1922.
export const TUT = { kg: 110.4, found: 1922 };
export const NEST = [
  { key: 'shrine', name: "Quatro santuários dourados", n: 4 },
  { key: 'sarc', name: "Sarcófago de pedra", n: 1 },
  { key: 'outer', name: "Caixões externo e do meio (madeira dourada)", n: 2 },
];
export const opened = u => hump(u, 0.05, 0.45, 0.7, 0.95);

// ---------- 2.3 the Apadana at Persepolis ----------
// the hall a square of 36 columns (six by six), with porticoes of twelve on three sides: 72 in all; columns about 19 m
// high (Encyclopaedia Iranica: over 19 m; some give 24); the stairway reliefs show 23 delegations of subject peoples bringing gifts
export const APA = { hall: 36, total: 72, m: 20, delegations: 23 };
export const march = u => frac(u * 2);

// ---------- 2.3 the Acropolis ----------
// the Parthenon: 8 columns across its ends, 17 along its sides; stylobate 69.5 × 30.9 m; built 447–432 BCE
export const PARTH = { ends: 8, sides: 17, l: 69.5, w: 30.9, built: [-447, -432] };
export const procession = u => smooth(0.05, 0.85, u);

// ---------- 2.3 the House of the Vettii ----------
// a Pompeian house: fauces (entry) → atrium with its impluvium (rain basin) → peristyle garden, on one axis
export const VETTII = { rebuilt: [62, 79] };
export const visit = u => smooth(0.05, 0.8, u);

// ---------- 2.3 the Head of a Roman patrician ----------
// marble, about 35.5 cm high (Palazzo Torlonia, Rome); from Otricoli
export const PATR = { cm: 35.5 };

// ---------- 2.3 the Forum of Trajan ----------
// the Column of Trajan: 100 Roman feet (about 30 m) without its pedestal; a frieze about 190 m long winding 23 times,
// 2,662 figures in 155 scenes (Smarthistory)
export const TRAJ = { m: 30, feet: 100, frieze: 190, turns: 23, figures: 2662, wars: ['101–102', '105–106'] };
export const frieze = u => smooth(0.04, 0.85, u) * (1 - smooth(0.94, 1, u));

// ---------- 2.3 the Code of Hammurabi ----------
// basalt, 2.25 m high (Louvre Sb 8); found at Susa in 1901–02; 282 laws in the usual count
export const CODE = { m: 2.25, laws: 282, found: '1901–02', lines: 24 };
export const write = u => smooth(0.25, 0.9, u) * (1 - smooth(0.95, 1, u));

// ---------- 2.4 the Temple of Minerva and Apollo of Veii ----------
// terra cotta Apollo about 1.8 m (Villa Giulia, Rome), found in 1916, once on the roof ridge
export const VEII = { m: 1.8, found: 1916, cellas: 3 };
export const stride = u => Math.sin(2 * Math.PI * u);

// ---------- 2.4 the Winged Victory of Samothrace ----------
// marble, the figure alone about 2.75 m, with the ship and base 5.57 m (Louvre Ma 2369); found in 1863 (Champoiseau); her right hand found in 1950
export const NIKE = { m: 2.75, found: 1863, hand: 1950 };
export const wind = u => frac(u * 3);
