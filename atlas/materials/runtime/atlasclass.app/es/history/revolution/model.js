// Revolution and the Constitution, 1754–1800: every date, number and name the pages, figure, readout, plates and
// questions use. Pure functions of the clock; each scene has a run (seconds) and every loop closes on itself.
// Dates are decimal years (yr(1776, 7, 4)); places are [lon, lat].
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
const DAYS = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
export const yr = (y, m = 1, d = 1) => y + (DAYS[m - 1] + d - 1) / 365;
const MON = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
// a decimal year back to a month and year ('June 1788')
export const monthOf = y => `${MON[Math.min(11, Math.floor(frac(y) * 12))]} ${Math.floor(y)}`;
export const fmt = n => n.toLocaleString('en-US');
// the step of a list [[date, …], …] in force at time y (the last one begun)
export const at = (list, y) => { let s = null; for (const e of list) if (y >= e[0]) s = e; return s; };
// a path of keyframes [[year, lon, lat], …] at year y: [lon, lat], or null outside it
export function along(keys, y) {
  if (y < keys[0][0] || y > keys[keys.length - 1][0]) return null;
  for (let i = 1; i < keys.length; i++) if (y <= keys[i][0]) {
    const [a, b] = [keys[i - 1], keys[i]], u = b[0] > a[0] ? smooth(0, 1, (y - a[0]) / (b[0] - a[0])) : 1;
    return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
  }
  return [keys[keys.length - 1][1], keys[keys.length - 1][2]];
}

// ---------- page 0, the cover: Franklin's “Join, or Die” (Pennsylvania Gazette, May 9, 1754) ----------
// the woodcut's eight pieces, head to tail (Delaware went with Pennsylvania; Georgia was left off)
export const SNAKE = { date: "9 de mayo de 1754", paper: "Pennsylvania Gazette", run: 14,
  parts: ['N.E.', 'N.Y.', 'N.J.', 'P.', 'M.', 'V.', 'N.C.', 'S.C.'],
  names: ["Nueva Inglaterra", "Nueva York", "Nueva Jersey", "Pensilvania", "Maryland", "Virginia", "Carolina del Norte", "Carolina del Sur"] };
export const snakeU = c => frac(c / SNAKE.run);
// piece k (0 the head) joins in turn from the head down, and comes apart again tail first: 0 cut apart, 1 joined
export const snakePiece = (c, k) => { const u = snakeU(c); return smooth(0.1 + 0.045 * k, 0.32 + 0.045 * k, u) * (1 - smooth(0.8 + 0.012 * (7 - k), 0.9 + 0.012 * (7 - k), u)); };
export const snakeJoin = c => Math.min(...SNAKE.parts.map((_, k) => snakePiece(c, k)));   // the whole snake: joined only when every piece is
// the chapter's arc in one table (page 0)
export const ARC = [
  ['1754–1763', "Guerra de los Siete Años: Gran Bretaña expulsa a Francia de Norteamérica"],
  ['1763–1775', "Gran Bretaña grava y vigila a sus colonias; los colonos se resisten"],
  ['1775–1783', "Guerra de Independencia; independencia declarada en 1776"],
  ['1781–1789', "los Artículos de la Confederación"],
  ['1787–1791', "la Constitución escrita, ratificada y enmendada (la Carta de Derechos)"],
  ['1789–1800', "Washington y Adams construyen el nuevo gobierno; los primeros partidos"],
];

// ---------- 3.2 the Seven Years' War in North America ----------
// claims are drawn by rules over the map's tiles (world.js), along these two lines. The divide is approximate: the
// Appalachian crest, which the Proclamation of 1763 made the limit of settlement.
export const DIVIDE = [[30.5, -82.2], [32.0, -82.9], [33.5, -83.5], [34.8, -83.3], [36.0, -82.0], [37.2, -80.6], [38.6, -79.6], [40.0, -78.7],
  [41.0, -77.6], [42.0, -76.0], [43.0, -74.8], [44.0, -73.6], [45.0, -71.6], [45.6, -70.5], [46.3, -69.4], [47.5, -68.0]];   // [lat, lon]
export const MISSISSIPPI = [[29.0, -89.3], [30.0, -91.2], [31.0, -91.6], [33.0, -91.1], [35.0, -90.1], [37.0, -89.2], [39.0, -90.4], [41.0, -91.0],
  [43.0, -91.2], [45.0, -92.9], [47.2, -95.2], [53, -95.2]];
export const lonAt = (line, lat) => {
  if (lat <= line[0][0]) return line[0][1];
  for (let i = 1; i < line.length; i++) if (lat <= line[i][0]) { const [a, b] = [line[i - 1], line[i]]; return a[1] + (b[1] - a[1]) * (lat - a[0]) / (b[0] - a[0]); }
  return line[line.length - 1][1];
};
export const SYW = { from: yr(1754, 5, 1), to: yr(1763, 12, 1), run: 40,
  debt: [75, 130],           // British national debt, £ millions, about, before and after the war (sources give 72–75 and 123–133)
  troops: 10000,             // the standing army Britain kept in North America after 1763
};
export const sywYear = c => sweep(c, SYW.from, SYW.to, SYW.run);
// when territory changed hands (for the tiles that did)
export const TRANSFER = { louisbourg: yr(1758, 7, 26), duquesne: yr(1758, 11, 25), niagara: yr(1759, 7, 26), quebec: yr(1759, 9, 13),
  montreal: yr(1760, 9, 8), fontainebleau: yr(1762, 11, 3), paris: yr(1763, 2, 10), proclamation: yr(1763, 10, 7) };
// where each transfer spread from (the tiles that changed hands turn over outward from here): [lon, lat]
export const TRANSFER_AT = { louisbourg: [-60.0, 45.9], duquesne: [-80.0, 40.44], niagara: [-79.06, 43.26], quebec: [-71.21, 46.81], montreal: [-73.57, 45.5],
  fontainebleau: [-90.07, 29.95], paris: [-80.0, 40.44] };
// British campaigns drawn on the map: [lon, lat] waypoints; set out (from), arrive, and the end (a defeat, a surrender)
export const CAMPAIGNS = [
  { name: "Braddock, 1755", kind: 'army', from: yr(1755, 5, 29), arrive: yr(1755, 7, 9), to: yr(1755, 7, 9),            // from Fort Cumberland to the Monongahela
    pts: [[-78.76, 39.65], [-79.2, 39.8], [-79.6, 40.1], [-79.87, 40.41]] },
  { name: "Forbes, 1758", kind: 'army', from: yr(1758, 7, 1), arrive: yr(1758, 11, 25), to: yr(1758, 11, 25),           // (about) Carlisle, Raystown, Loyalhanna, the forks of the Ohio
    pts: [[-77.19, 40.2], [-78.5, 40.02], [-79.24, 40.24], [-80.0, 40.44]] },
  { name: "Wolfe, 1759", kind: 'ship', from: yr(1759, 6, 4), arrive: yr(1759, 6, 27), to: yr(1759, 9, 13),             // Louisbourg up the St. Lawrence to Quebec; the siege to September 13
    pts: [[-60.0, 45.9], [-60.4, 47.2], [-64.3, 49.1], [-67.6, 48.9], [-70.0, 47.6], [-71.21, 46.81]] },
  { name: "Amherst, 1760", kind: 'army', from: yr(1760, 8, 10), arrive: yr(1760, 9, 6), to: TRANSFER.montreal,          // Oswego down the St. Lawrence to Montreal
    pts: [[-76.51, 43.46], [-75.8, 44.3], [-74.8, 44.95], [-73.57, 45.5]] },
];
export const SYW_EVENTS = [
  [yr(1754, 5, 28), "Jumonville Glen y Fuerte Necessity", -79.6, 39.85, "La milicia de Virginia al mando del joven George Washington embosca a un grupo francés (28 de mayo); los franceses lo obligan a rendir el Fuerte Necessity (3 de julio). La guerra comienza."],
  [yr(1754, 6, 19), "Congreso de Albany", -73.76, 42.65, "Siete colonias se reúnen; el Plan de Unión de Albany de Franklin, para un consejo común, es rechazado por todas las asambleas coloniales y por Gran Bretaña."],
  [yr(1755, 7, 9), "La derrota de Braddock", -79.87, 40.41, "Fuerzas francesas y nativas derrotan al ejército británico del general Braddock cerca del Fuerte Duquesne."],
  [TRANSFER.louisbourg, "Louisbourg", -60.0, 45.9, "Los británicos toman la fortaleza francesa en la isla del Cabo Bretón (julio de 1758) y abren el San Lorenzo."],
  [TRANSFER.duquesne, "Fort Duquesne", -80.0, 40.44, "Los franceses abandonan el fuerte en la bifurcación del Ohio; los británicos lo reconstruyen como Fuerte Pitt."],
  [TRANSFER.quebec, "Quebec", -71.21, 46.81, "Wolfe derrota a Montcalm en las Llanuras de Abraham (13 de septiembre de 1759); Quebec se rinde."],
  [TRANSFER.montreal, "Montreal", -73.57, 45.5, "Montreal se rinde (septiembre de 1760): Nueva Francia cae en manos de Gran Bretaña."],
  [TRANSFER.paris, "Tratado de París", null, null, "Francia cede a Gran Bretaña Canadá y sus tierras al este del Misisipi; España cede a Gran Bretaña Florida. Francia ya había cedido a España Luisiana al oeste del río, y Nueva Orleans (1762)."],
  [yr(1763, 5, 7), "La Guerra de Pontiac", -83.05, 42.33, "Pontiac (ottawa) y naciones aliadas atacan fuertes británicos alrededor de los Grandes Lagos, a partir de mayo de 1763."],
  [TRANSFER.proclamation, "Proclamación de 1763", null, null, "La Corona prohíbe el asentamiento colonial al oeste de la divisoria de los Apalaches."],
];

// ---------- 3.3 taxation without representation: the acts and the answers, 1763–1775 ----------
// kind: 'act' a British measure (red), 'resp' a colonial response (blue)
export const ACTS = [
  { key: 'sugar', y: yr(1764, 4, 5), kind: 'act', name: "Ley del Azúcar", note: "redujo el arancel a la melaza extranjera de 6 a 3 peniques por galón, pero lo hizo cumplir; los contrabandistas eran juzgados en tribunales de vicealmirantazgo, sin jurado" },
  { key: 'stamp', y: yr(1765, 3, 22), kind: 'act', name: "Ley del Timbre", note: "un impuesto directo al papel impreso: periódicos, documentos legales, licencias, naipes; en vigor desde el 1 de noviembre de 1765" },
  { key: 'stampcongress', y: yr(1765, 10, 7), kind: 'resp', name: "Congreso de la Ley del Timbre", note: "nueve colonias; su Declaración de Derechos y Agravios (19 de octubre) negó que el Parlamento pudiera gravarlas" },
  { key: 'declaratory', y: yr(1766, 3, 18), kind: 'act', name: "Derogación; Ley Declaratoria", note: "la Ley del Timbre derogada, el mismo día en que el Parlamento declaró que podía obligar a las colonias “en todos los casos”" },
  { key: 'townshend', y: yr(1767, 6, 29), kind: 'act', name: "Leyes Townshend", note: "aranceles a la importación de vidrio, plomo, pintura, papel y té, para pagar a los gobernadores y jueces reales" },
  { key: 'boycott', y: yr(1768, 8, 1), kind: 'resp', name: "No importación", note: "acuerdos de los comerciantes de no importar productos británicos; las Hijas de la Libertad hilan tela casera" },
  { key: 'massacre', y: yr(1770, 3, 5), kind: 'resp', name: "Masacre de Boston", note: "los soldados disparan contra una multitud: cinco muertos, entre ellos Crispus Attucks" },
  { key: 'committees', y: yr(1772, 11, 2), kind: 'resp', name: "Comités de Correspondencia", note: "el comité de Boston (1772), luego los intercoloniales (1773): las noticias y planes de las colonias, compartidos" },
  { key: 'tea', y: yr(1773, 12, 16), kind: 'resp', name: "Motín del Té de Boston", note: "342 cajas de té de la Compañía de las Indias Orientales arrojadas al puerto de Boston" },
  { key: 'coercive', y: yr(1774, 3, 31), kind: 'act', name: "Leyes Coercitivas", note: "puerto de Boston cerrado; gobierno de la carta de Massachusetts recortado; juicios de funcionarios trasladados; tropas alojadas" },
  { key: 'continental', y: yr(1774, 9, 5), kind: 'resp', name: "Primer Congreso Continental", note: "doce colonias (sin Georgia); la Asociación Continental: un boicot impuesto por comités locales" },
  { key: 'lexington', y: yr(1775, 4, 19), kind: 'resp', name: "Lexington y Concord", note: "la milicia se enfrenta a tropas británicas enviadas a confiscar armas: comienza la guerra" },
];
export const TAX = { from: 1763.6, to: 1775.7, run: 30, chests: 342, killed: 5, sugarOld: 6, sugarNew: 3, colonies: 9,
  soldiers: 8 };   // the soldiers of the 29th Regiment under Captain Preston who fired on King Street (all eight tried; two convicted of manslaughter)
export const taxYear = c => TAX.from + (TAX.to - TAX.from) * smooth(0.02, 0.86, frac(c / TAX.run));

// ---------- 3.4 the ideas: Common Sense and the Declaration ----------
export const PRESS = { run: 10, pulls: 5,                       // pulls of the press per loop
  cs: { date: "10 de enero de 1776", pages: 47, claim: 120000, claimMonths: 3, low: 75000 },   // Paine's claim; skeptics' upper limit (Loughran 2007, Raphael 2013)
  dunlap: { date: "4–5 de julio de 1776", printed: 200, survive: 26 },   // the first printing of the Declaration: about 200 broadsides (Library of Congress)
  books: [["Locke", "Dos tratados sobre el gobierno civil", 1689], ["Montesquieu", "El espíritu de las leyes", 1748], ['Paine', "Common Sense", 1776]] };
export const pressU = c => frac(c / PRESS.run * PRESS.pulls);   // within one pull
export const pulls = c => Math.floor(c / PRESS.run * PRESS.pulls);
export const DECL = { adopted: "4 de julio de 1776", lee: "2 de julio de 1776", grievances: 27 };

// ---------- 3.5 the Revolutionary War, 1775–1781 ----------
export const WAR = { from: yr(1775, 4, 1), to: yr(1781, 11, 10), run: 64,
  yorktown: { surrendered: 8000 },        // Cornwallis's soldiers and sailors, October 19, 1781, about (7,087 officers and men, with ~900 seamen)
  valley: { died: 2000, of: 12000 },      // deaths at Valley Forge, winter 1777–78 (NPS: “almost 2,000”)
  charleston: 5000,                       // Patriots captured at Charleston, May 1780 (about)
  loyalists: [60000, 80000],              // Loyalists who left the United States (estimates; Jasanoff 2011: ~60,000 with 15,000 enslaved people)
};
export const warYear = c => sweep(c, WAR.from, WAR.to, WAR.run);
// British-held ground: [name, lon, lat, radius°, from, to]
export const OCCUPIED = [
  ["Boston", -71.06, 42.36, 0.32, WAR.from, yr(1776, 3, 17)],
  ["Nueva York", -73.97, 40.72, 0.55, yr(1776, 8, 27), yr(1783, 11, 25)],
  ["Newport", -71.31, 41.49, 0.28, yr(1776, 12, 8), yr(1779, 10, 25)],
  ["Filadelfia", -75.16, 39.95, 0.42, yr(1777, 9, 26), yr(1778, 6, 18)],
  ["Georgia", -81.6, 32.4, 1.25, yr(1778, 12, 29), yr(1782, 7, 11)],
  ["Charleston", -79.93, 32.78, 0.6, yr(1780, 5, 12), yr(1782, 12, 14)],
  ["interior de Carolina del Sur", -80.9, 34.2, 1.25, yr(1780, 6, 1), yr(1781, 6, 15)],
  ["Virginia", -76.6, 37.15, 0.5, yr(1781, 5, 20), yr(1781, 10, 19)],
];
export const occupiedAt = (lon, lat, y) => OCCUPIED.some(([, a, b, r, f, t]) => y >= f && y < t && Math.hypot((lon - a) * Math.cos(lat * Math.PI / 180), lat - b) < r);
export const BATTLES = [
  [yr(1775, 4, 19), "Lexington y Concord", -71.32, 42.46],
  [yr(1775, 5, 10), "Ticonderoga", -73.39, 43.84],
  [yr(1775, 6, 17), "Bunker Hill", -71.06, 42.38],
  [yr(1775, 12, 31), "Quebec", -71.21, 46.81],
  [yr(1776, 8, 27), "Long Island", -73.95, 40.64],
  [yr(1776, 12, 26), "Trenton", -74.76, 40.22],
  [yr(1777, 9, 11), "Brandywine", -75.59, 39.88],
  [yr(1777, 10, 17), "Saratoga", -73.64, 43.01],
  [yr(1777, 12, 19), "Valley Forge", -75.45, 40.1],
  [yr(1778, 6, 28), "Monmouth", -74.32, 40.26],
  [yr(1778, 12, 29), "Savannah", -81.09, 32.08],
  [yr(1780, 5, 12), "Charleston", -79.93, 32.78],
  [yr(1780, 8, 16), "Camden", -80.6, 34.25],
  [yr(1780, 10, 7), "Kings Mountain", -81.39, 35.14],
  [yr(1781, 1, 17), "Cowpens", -81.82, 35.14],
  [yr(1781, 3, 15), "Guilford Courthouse", -79.84, 36.13],
  [yr(1781, 9, 5), "los Cabos (naval)", -75.85, 36.95],
  [yr(1781, 10, 19), "Yorktown", -76.51, 37.24],
];
export const WAR_NOTES = [
  [WAR.from, "Lexington y Concord: comienza la guerra"],
  [yr(1775, 6, 17), "Bunker Hill; Washington toma el mando en Cambridge"],
  [yr(1776, 3, 17), "los británicos dejan Boston"],
  [yr(1776, 7, 4), "independencia declarada"],
  [yr(1776, 8, 27), "Long Island: Howe toma Nueva York"],
  [yr(1776, 12, 26), "Trenton: Washington cruza el Delaware"],
  [yr(1777, 9, 26), "Howe toma Filadelfia"],
  [yr(1777, 10, 17), "Saratoga: Burgoyne se rinde"],
  [yr(1777, 12, 19), "invierno en Valley Forge"],
  [yr(1778, 2, 6), "alianza con Francia"],
  [yr(1778, 6, 18), "los británicos dejan Filadelfia"],
  [yr(1778, 12, 29), "la estrategia del sur: Savannah tomada"],
  [yr(1780, 5, 12), "cae Charleston"],
  [yr(1780, 10, 7), "Kings Mountain"],
  [yr(1781, 1, 17), "Cowpens"],
  [yr(1781, 5, 20), "Cornwallis marcha hacia Virginia"],
  [yr(1781, 8, 19), "Washington y Rochambeau marchan al sur"],
  [yr(1781, 9, 5), "la flota francesa domina la bahía de Chesapeake"],
  [yr(1781, 10, 19), "Cornwallis se rinde en Yorktown"],
];
// armies and fleets: keyframes [year, lon, lat]
export const MOVES = {
  washington: [[WAR.from, -71.12, 42.38], [yr(1776, 3, 17), -71.12, 42.38], [yr(1776, 4, 13), -73.98, 40.76], [yr(1776, 9, 15), -73.98, 40.8], [yr(1776, 10, 28), -73.76, 41.03],
    [yr(1776, 11, 25), -74.4, 40.55], [yr(1776, 12, 10), -74.95, 40.2], [yr(1776, 12, 26), -74.76, 40.22], [yr(1777, 1, 6), -74.48, 40.8], [yr(1777, 7, 20), -74.48, 40.8],
    [yr(1777, 9, 11), -75.59, 39.88], [yr(1777, 10, 4), -75.18, 40.05], [yr(1777, 12, 19), -75.45, 40.1], [yr(1778, 6, 19), -75.45, 40.1], [yr(1778, 6, 28), -74.32, 40.26],
    [yr(1778, 8, 10), -73.96, 41.39], [yr(1781, 8, 19), -73.96, 41.39], [yr(1781, 9, 2), -75.16, 39.95], [yr(1781, 9, 9), -76.08, 39.55], [yr(1781, 9, 26), -76.7, 37.27], [WAR.to, -76.55, 37.2]],
  howe: [[WAR.from, -71.06, 42.36], [yr(1776, 3, 17), -71.06, 42.36], [yr(1776, 4, 10), -65.2, 43.6], [yr(1776, 6, 10), -65.2, 43.6], [yr(1776, 7, 3), -74.1, 40.58],
    [yr(1776, 9, 15), -73.98, 40.76], [yr(1777, 7, 23), -73.98, 40.72], [yr(1777, 8, 5), -74.0, 38.6], [yr(1777, 8, 25), -75.85, 39.55], [yr(1777, 9, 11), -75.59, 39.88],
    [yr(1777, 9, 26), -75.16, 39.95], [yr(1778, 6, 18), -75.16, 39.95], [yr(1778, 6, 28), -74.32, 40.26], [yr(1778, 7, 6), -73.98, 40.72], [WAR.to, -73.98, 40.72]],
  burgoyne: [[yr(1777, 6, 13), -73.3, 45.2], [yr(1777, 7, 6), -73.39, 43.84], [yr(1777, 7, 30), -73.58, 43.27], [yr(1777, 9, 19), -73.64, 43.01], [yr(1777, 10, 17), -73.64, 43.01]],
  cornwallis: [[yr(1780, 5, 12), -79.93, 32.78], [yr(1780, 8, 16), -80.6, 34.25], [yr(1780, 9, 26), -80.84, 35.23], [yr(1781, 1, 10), -81.0, 34.9], [yr(1781, 3, 15), -79.84, 36.13],
    [yr(1781, 4, 7), -77.94, 34.23], [yr(1781, 5, 20), -77.4, 37.22], [yr(1781, 8, 2), -76.51, 37.24], [yr(1781, 10, 19), -76.51, 37.24]],
  greene: [[yr(1780, 12, 2), -80.84, 35.23], [yr(1781, 2, 14), -79.6, 36.55], [yr(1781, 3, 15), -79.84, 36.13], [yr(1781, 4, 25), -80.6, 34.27], [yr(1781, 9, 8), -80.06, 33.4], [WAR.to, -80.06, 33.4]],
  rochambeau: [[yr(1780, 7, 11), -71.31, 41.49], [yr(1781, 6, 10), -71.31, 41.49], [yr(1781, 7, 6), -73.85, 41.1], [yr(1781, 8, 19), -73.85, 41.1], [yr(1781, 9, 3), -75.2, 39.9],
    [yr(1781, 9, 10), -76.1, 39.5], [yr(1781, 9, 26), -76.78, 37.3], [WAR.to, -76.6, 37.22]],
  degrasse: [[yr(1781, 8, 15), -70.5, 32.2], [yr(1781, 8, 30), -76.0, 36.98], [WAR.to, -76.0, 36.98]],
  graves: [[yr(1781, 8, 31), -73.8, 40.3], [yr(1781, 9, 5), -75.6, 36.92], [yr(1781, 9, 13), -74.6, 37.8], [yr(1781, 9, 20), -73.9, 40.35], [WAR.to, -73.9, 40.35]],
};

// ---------- 3.6 the Revolution's ideals at home: slavery ended in the North, state by state ----------
// year it was abolished or put on a path to abolition, and how (Vermont was not yet a state)
export const ABOLITION = [
  ['VT', yr(1777, 7, 8), "constitución de 1777 (adultos)"],
  ['PA', yr(1780, 3, 1), "ley de abolición gradual"],
  ['MA', yr(1783, 4, 1), "fallos judiciales (casos de Quock Walker, 1781–83)"],
  ['NH', yr(1783, 6, 1), "la constitución interpretada como el fin de la esclavitud; la esclavitud fue disminuyendo"],
  ['CT', yr(1784, 3, 1), "ley de abolición gradual"],
  ['RI', yr(1784, 3, 1), "ley de abolición gradual"],
  ['NY', yr(1799, 3, 29), "ley de abolición gradual"],
  ['NJ', yr(1804, 2, 15), "ley de abolición gradual"],
];
export const ABOL = { from: 1776.0, to: 1805.0, run: 30, nwo: yr(1787, 7, 13), pa: yr(1780, 3, 1), ny: 1827 };
export const abolYear = c => sweep(c, ABOL.from, ABOL.to, ABOL.run);
export const SLAVE_STATES = ['DE', 'MD', 'VA', 'WV', 'KY', 'NC', 'TN', 'SC', 'GA'];
export const GLOBAL = [
  ["Francia", 1789, "Declaración de los Derechos del Hombre y del Ciudadano (agosto de 1789); Lafayette, veterano de la guerra estadounidense, la redactó con el consejo de Jefferson"],
  ['Haiti', 1791, "los esclavizados de Saint-Domingue se alzan (1791); Toussaint Louverture; independencia en 1804, la primera república negra"],
  ["América Latina", 1810, "movimientos de independencia contra España, décadas de 1810 y 1820; Simón Bolívar"],
];

// ---------- 3.7 the Articles of Confederation and the western lands ----------
export const ARTICLES = { adopted: yr(1777, 11, 15), ratified: yr(1781, 3, 1), major: 9, amend: 13, states: 13, run: 20 };
export const STATES13 = ['NH', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA', 'DE', 'MD', 'VA', 'NC', 'SC', 'GA'];
export const IMPOST = { rate: 5, year: 1781, refused: 'RI', refusedYear: 1782 };   // a 5% import duty for Congress; Rhode Island alone said no
// the loop: an amendment (needs 13) then an ordinary major measure (needs 9); k states vote yes in turn
export const artU = c => frac(c / ARTICLES.run);
export function artVote(c) {
  const u = artU(c), half = u < 0.5, v = half ? u / 0.5 : (u - 0.5) / 0.5;
  const need = half ? ARTICLES.amend : ARTICLES.major, cast = half ? 12 : ARTICLES.major;   // the impost: all but Rhode Island
  const k = Math.min(cast, Math.floor(smooth(0.05, 0.75, v) * (cast + 0.999)));
  return { half, v, need, cast, yes: k, kf: smooth(0.05, 0.75, v) * (cast + 0.999), done: v > 0.78, passed: k >= need };   // kf: the count, continuous
}
export const LAND = { year: 1785, township: 6, sections: 36, acres: 640, school: 16, price: 1, run: 20 };   // Land Ordinance, May 20, 1785
export const NWO = { date: "13 de julio de 1787", assembly: 5000, statehood: 60000, states: [3, 5] };
export const SHAYS = { from: yr(1786, 8, 29), armory: "25 de enero de 1787", place: "Springfield" };   // courts closed from August 1786; the attack on the federal arsenal

// ---------- 3.8 the Convention and ratification ----------
export const CONVENTION = { opened: "25 de mayo de 1787", signed: "17 de septiembre de 1787", delegates: 55, signers: 39, compromise: "16 de julio de 1787", slaveTrade: 1808 };
// the House as the Constitution first allotted it (Art. I, §2), until a census: 65 seats
export const HOUSE_1787 = { NH: 3, MA: 8, RI: 1, CT: 5, NY: 6, NJ: 4, PA: 8, DE: 1, MD: 6, VA: 10, NC: 5, SC: 5, GA: 3 };
export const sum = o => Object.values(o).reduce((a, b) => a + b, 0);
// ratification: [state, date, yes, no] (Documentary History of the Ratification; NARA)
export const RATIFY = [
  ['DE', yr(1787, 12, 7), 30, 0], ['PA', yr(1787, 12, 12), 46, 23], ['NJ', yr(1787, 12, 18), 38, 0], ['GA', yr(1788, 1, 2), 26, 0],
  ['CT', yr(1788, 1, 9), 128, 40], ['MA', yr(1788, 2, 6), 187, 168], ['MD', yr(1788, 4, 28), 63, 11], ['SC', yr(1788, 5, 23), 149, 73],
  ['NH', yr(1788, 6, 21), 57, 47], ['VA', yr(1788, 6, 25), 89, 79], ['NY', yr(1788, 7, 26), 30, 27], ['NC', yr(1789, 11, 21), 194, 77], ['RI', yr(1790, 5, 29), 34, 32],
];
export const RATIFY_DAY = ["7 de diciembre de 1787", "12 de diciembre de 1787", "18 de diciembre de 1787", "2 de enero de 1788", "9 de enero de 1788", "6 de febrero de 1788", "28 de abril de 1788",
  "23 de mayo de 1788", "21 de junio de 1788", "25 de junio de 1788", "26 de julio de 1788", "21 de noviembre de 1789", "29 de mayo de 1790"];
// refusals before they ratified: North Carolina's first convention adjourned without ratifying; Rhode Island's voters rejected it
export const REFUSED = { NC: yr(1788, 8, 2), RI: yr(1788, 3, 24) };
export const RAT = { from: yr(1787, 11, 15), to: yr(1790, 7, 1), run: 36, needed: 9, inForce: "4 de marzo de 1789", billProposed: "25 de septiembre de 1789", billRatified: "15 de diciembre de 1791" };
export const ratYear = c => sweep(c, RAT.from, RAT.to, RAT.run);
export const ratifiedBy = y => RATIFY.filter(r => y >= r[1]).length;
export const FEDERALIST = { essays: 85, hamilton: 51, madison: 29, jay: 5, from: 1787, to: 1788 };

// ---------- 3.9 the Constitution: the House as first apportioned by the census, the Senate, the checks ----------
// 1790 census, total and enslaved, by the states of 1792 (Massachusetts with Maine; Census Bureau)
export const CENSUS_1790 = {
  NH: [141885, 158], MA: [475327, 0], RI: [68825, 948], CT: [237946, 2764], VT: [85539, 0], NY: [340120, 21324], NJ: [184139, 11423], PA: [434373, 3737],
  DE: [59094, 8887], MD: [319728, 103036], VA: [747610, 292627], KY: [73677, 12430], NC: [393751, 100572], SC: [249073, 107094], GA: [82548, 29264],
};
export const RATIO = 33000;                                       // one representative per 33,000 (Apportionment Act of 1792)
export const fedPop = ([tot, sl]) => tot - sl + 0.6 * sl;          // free persons and three-fifths of “all other Persons”
export const SEATS = Object.fromEntries(Object.entries(CENSUS_1790).map(([s, p]) => [s, Math.floor(fedPop(p) / RATIO)]));
export const SEATS_FREE = Object.fromEntries(Object.entries(CENSUS_1790).map(([s, [t, sl]]) => [s, Math.floor((t - sl) / RATIO)]));   // had the enslaved not been counted
export const EXTRA = Object.fromEntries(Object.keys(SEATS).map(s => [s, SEATS[s] - SEATS_FREE[s]]));
export const HOUSE_1792 = sum(SEATS), EXTRA_ALL = sum(EXTRA), SENATE_1792 = 2 * Object.keys(SEATS).length;
export const CHECKS = [
  ['veto', "el presidente puede vetar un proyecto de ley", 'exec', 'legis'],
  ['override', "el Congreso puede anular un veto con dos tercios de ambas cámaras", 'legis', 'exec'],
  ['nominate', "el presidente nomina a los jueces", 'exec', 'jud'],
  ['confirm', "el Senado los confirma o rechaza (y ratifica los tratados por dos tercios)", 'legis', 'jud'],
  ['impeach', "la Cámara acusa y el Senado juzga al presidente o a los jueces", 'legis', 'exec'],
  ['review', "los tribunales pueden anular leyes (revisión judicial; reclamada en Marbury v. Madison, 1803)", 'jud', 'legis'],
];
export const CON = { run: 24, override: '2/3', amend: ["2/3 de ambas cámaras", "3/4 de los estados"], justices: 6 };
export const checkAt = c => Math.floor(frac(c / CON.run) * CHECKS.length);

// ---------- 3.10 shaping a new republic: Hamilton's plan, and the 1790s ----------
// Report on the Public Credit (January 1790), $ millions (rounded)
export const DEBT = { foreign: 12, domestic: 40, state: 25, assumed: 21.5, run: 18 };
export const DEBT_ALL = DEBT.foreign + DEBT.domestic + DEBT.state;
export const BANK = { chartered: "25 de febrero de 1791", years: 20, capital: 10, gov: 2 };   // the Bank of the United States
export const WHISKEY = { excise: 1791, rising: 1794, militia: 12950 };
export const debtU = c => frac(c / DEBT.run);
export const NEUTRAL = { proclamation: "22 de abril de 1793", jay: 1794, jaySenate: [20, 10], pinckney: 1795, farewell: "19 de septiembre de 1796", xyz: 1797, alien: 1798, naturalize: [5, 14] };
export const ELECTION_1796 = [["Adams", 71], ["Jefferson", 68], ["Thomas Pinckney", 59], ["Burr", 30]];
export const ELECTION_1800 = [["Jefferson", 73], ["Burr", 73], ["Adams", 65], ["C. C. Pinckney", 64], ["Jay", 1]];
export const HOUSE_BALLOTS = 36;                                   // the House chose Jefferson on its 36th ballot, February 17, 1801

// ---------- 3.11 an American identity: a Federal-style building, and the books ----------
export const BANKHALL = { done: 1797, city: "Filadelfia", columns: 6, run: 18 };   // the First Bank of the United States
export const BUILD = [[0, "los escalones"], [0.14, "los muros"], [0.3, "seis columnas"], [0.46, "el entablamento"], [0.58, "el frontón"], [0.7, "terminado, 1797"]];
export const identU = c => frac(c / BANKHALL.run);
export const WORKS = [
  ["Crèvecoeur", "Cartas de un granjero americano", 1782, "“¿Qué es entonces el americano, este hombre nuevo?”"],
  ["Noah Webster", "el “abecedario de tapa azul”", 1783, "ortografía estadounidense, para escuelas estadounidenses"],
  ["Charles Brockden Brown", "Wieland", 1798, "una novela gótica estadounidense"],
];
export const PEALE = 1789;

// ---------- 3.12 movement in the early republic, 1783–1800 ----------
export const WEST = { from: 1783.5, to: 1800.5, run: 40, peace: yr(1783, 9, 3), pinckney: yr(1795, 10, 27), greenville: yr(1795, 8, 3), jay: yr(1796, 6, 1),
  missionsBy1800: 18, missionsAll: 21, firstMission: 1769, lastMission: 1823 };
export const westYear = c => sweep(c, WEST.from, WEST.to, WEST.run);
export const ADMITTED = [['VT', yr(1791, 3, 4), "Vermont"], ['KY', yr(1792, 6, 1), "Kentucky"], ['TN', yr(1796, 6, 1), "Tennessee"]];
export const POP = { 1790: 3929214, 1800: 5308483 };                               // census totals (Census Bureau)
export const POP_W = { KY: [73677, 220955], TN: [35691, 105602] };                 // 1790 (TN: the Southwest Territory), 1800
export const ENSLAVED = { 1790: 697681, 1800: 893602 };
// the Greenville line: the land the western confederacy ceded (most of present Ohio), [lon, lat]
export const GREENVILLE = [[-81.7, 41.5], [-81.4, 40.6], [-84.8, 40.4], [-85.2, 38.75], [-84.5, 39.1], [-82.6, 38.4], [-80.6, 40.6], [-80.52, 42.0]];
export const WEST_EVENTS = [
  [yr(1785, 1, 21), "Fuerte McIntosh", -80.3, 40.7, "tratados con las naciones de Ohio, rechazados por la mayoría de ellas"],
  [yr(1788, 4, 7), "Marietta", -81.45, 39.42, "el primer asentamiento bajo la Ordenanza del Noroeste"],
  [yr(1790, 10, 22), "la derrota de Harmar", -85.14, 41.08, "la Confederación Occidental derrota a un ejército de EE. UU. en Kekionga"],
  [yr(1791, 11, 4), "la derrota de St. Clair", -84.78, 40.41, "Little Turtle (miami) y Blue Jacket (shawnee) destruyen el ejército de St. Clair: unos 1,600 hombres"],
  [yr(1793, 6, 1), "la desmotadora de algodón", -81.2, 32.1, "la desmotadora de Eli Whitney (patentada en 1794) vuelve rentable el algodón de tierras altas: la esclavitud se mueve tierra adentro"],
  [yr(1794, 8, 20), "Fallen Timbers", -83.69, 41.55, "Anthony Wayne derrota a la confederación; los británicos del Fuerte Miamis le cierran las puertas"],
  [yr(1794, 8, 1), "Rebelión del Whisky", -80.1, 40.2, "agricultores del oeste de Pensilvania se alzan contra el impuesto al whisky"],
  [WEST.greenville, "Tratado de Greenville", -84.63, 40.1, "la confederación cede la mayor parte del actual Ohio"],
  [WEST.pinckney, "Tratado de Pinckney", -90.07, 29.95, "España abre el Misisipi y el puerto de Nueva Orleans a los estadounidenses; frontera en 31°N"],
  [yr(1798, 4, 7), "Territorio de Misisipi", -90.5, 32.3, "organizado por el Congreso, con la esclavitud permitida"],
];
// Spain's missions in Alta California founded by 1800 (Serra founded the first nine)
export const MISSIONS = [
  ["San Diego", 1769, -117.11, 32.78], ["San Carlos (Carmel)", 1770, -121.92, 36.54], ["San Antonio", 1771, -121.25, 36.01], ["San Gabriel", 1771, -118.11, 34.1],
  ["San Luis Obispo", 1772, -120.66, 35.28], ["San Francisco", 1776, -122.43, 37.76], ["San Juan Capistrano", 1776, -117.66, 33.5], ["Santa Clara", 1777, -121.94, 37.35],
  ["San Buenaventura", 1782, -119.3, 34.28], ["Santa Bárbara", 1786, -119.71, 34.44], ["La Purísima", 1787, -120.42, 34.67], ["Santa Cruz", 1791, -122.03, 36.98],
  ["Soledad", 1791, -121.36, 36.4], ["San José", 1797, -121.92, 37.53], ["San Juan Bautista", 1797, -121.54, 36.85], ["San Miguel", 1797, -120.69, 35.75],
  ["San Fernando", 1797, -118.46, 34.27], ["San Luis Rey", 1798, -117.32, 33.23],
];
export const ROUTES = {
  wilderness: [[-79.4, 37.4], [-81.6, 36.7], [-83.68, 36.6], [-84.0, 37.2], [-84.5, 38.05]],          // Virginia → Cumberland Gap → Kentucky
  ohio: [[-80.0, 40.44], [-80.7, 39.95], [-81.45, 39.42], [-82.4, 38.6], [-83.4, 38.65], [-84.51, 39.1]],   // Pittsburgh → Marietta → Cincinnati
  tennessee: [[-80.2, 36.2], [-82.2, 36.3], [-83.9, 35.96], [-85.5, 36.1], [-86.78, 36.16]],           // North Carolina → Knoxville → Nashville
};
export const SPAIN_SOUTH = 31;            // the 1795 border; Spain had claimed up to about 32°28′N (the Yazoo strip)
export const YAZOO = 32.47;

// ---------- 3.13 continuity and change: population and events, 1750–1800 ----------
// British mainland colonies, then the United States (Historical Statistics, series Z 1; censuses of 1790 and 1800), millions
export const POPS = [[1750, 1.171], [1760, 1.594], [1770, 2.148], [1780, 2.780], [1790, 3.929], [1800, 5.308]];
export const popAt = y => {
  if (y <= POPS[0][0]) return POPS[0][1];
  for (let i = 1; i < POPS.length; i++) if (y <= POPS[i][0]) { const [a, b] = [POPS[i - 1], POPS[i]]; return a[1] * (b[1] / a[1]) ** ((y - a[0]) / (b[0] - a[0])); }
  return POPS[POPS.length - 1][1];
};
export const SYN = { from: 1754, to: 1800.9, run: 44 };
export const synYear = c => sweep(c, SYN.from, SYN.to, SYN.run);
export const SPANS = [[1754, 1763, "Guerra de los Siete Años", 'red', 0], [1775, 1783, "Guerra de Independencia", 'red', 0], [1781, 1789, "Artículos", 'blue', 1], [1789, 1800.9, "Constitución", 'blue', 1]];
export const SYN_EVENTS = [
  [1754.4, "Plan de Albany"], [1763.1, "Tratado de París; Proclamación"], [1765.2, "Ley del Timbre"], [1770.2, "Masacre de Boston"], [1773.9, "Motín del Té"],
  [1776.5, "Declaración de Independencia"], [1777.8, "Saratoga"], [1781.8, "Yorktown"], [1783.7, "Tratado de París"], [1786.9, "Rebelión de Shays"],
  [1787.4, "Convención Constitucional"], [1789.3, "Toma de posesión de Washington"], [1791.9, "Declaración de Derechos"], [1794.6, "Rebelión del Whisky"], [1795.6, "Greenville, Pinckney"],
  [1796.7, "Discurso de despedida"], [1798.5, "Leyes de Extranjeros y Sedición"], [1800.9, "Jefferson elegido"],
];
