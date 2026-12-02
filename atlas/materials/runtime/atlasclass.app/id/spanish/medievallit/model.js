// La época medieval (CED Unit 1): every number the pages quote and the figures draw, and each scene's clock. Each scene
// reads one clock (seconds); with reduced motion each holds its own still moment (STILL), chosen to show the idea.
// Sources: the texts are es.wikisource's (URLs beside them); dates from the standard histories (Real Academia de la
// Historia, Diccionario biográfico: Juan Manuel; Muley Hacén; Pradilla).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { iberia: 24, frame: 20, table: 24, power: 18, octo: 20, alhama: 24, compare: 18, explain: 18 };
export const STILL = { iberia: 13, frame: 11, table: 17, power: 14, octo: 17, alhama: 15, compare: 12, explain: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- the exam (CED effective Fall 2023, Exam Overview p. 175) ----------
export const EXAM = { mcq: 65, listen: 15, read: 50, frq: 4, q1Pts: 6, q1Min: 15 };
export const CLASS_PERIODS = [7, 8];   // the CED's estimate for Unit 1

// ---------- the opener: Iberia, 711–1492 ----------
export const YEARS = { from: 711, to: 1492 };
// the frontier as the latitude north of which the Christian kingdoms hold the land, at landmark years. ponytail: a band of
// latitude is a picture of the Reconquista's southward line, not a border; after 1248 Al-Andalus is the Nasrid kingdom
// of Granada alone (GRANADA_BOX). Upgrade path: frontier polygons per date.
export const FRONTIER = [[711, 42.9], [800, 42.4], [1000, 41.4], [1085, 40.0], [1212, 38.6], [1248, 37.9]];
export const GRANADA_BOX = [-5.6, -1.7, 36.4, 37.75];   // lon0, lon1, lat0, lat1: the Nasrid kingdom, 1238–1492
export const EVENTS = [
  { y: 711, what: "Tariq menyeberangi selat: Al-Andalus dimulai" },
  { y: 1085, what: "Alfonso VI merebut Toledo" },   // and Córdoba 1236 (opener text). source: https://britannica.com/biography/Ferdinand-III-king-of-Castile-and-Leon
  { y: 1212, what: "Las Navas de Tolosa" },
  { y: 1248, what: "Fernando III merebut Sevilla" },
  { y: 1335, what: "Don Juan Manuel menyelesaikan El conde Lucanor" },
  { y: 1482, what: "Castilla merebut Alhama" },
  { y: 1492, what: "Granada menyerah (2 Januari)" },
];
export const PLACES = { toledo: [-4.02, 39.86], cordoba: [-4.78, 37.89], granada: [-3.6, 37.18], alhama: [-3.99, 37.0], sevilla: [-5.98, 37.39] };
// the year shown at u: a sweep 711 → 1492, then a hold at 1492
export const yearAt = u => YEARS.from + (YEARS.to - YEARS.from) * smooth(0.04, 0.8, u);
export const frontierLat = y => {
  if (y >= 1248) return null;
  for (let i = 1; i < FRONTIER.length; i++) if (y <= FRONTIER[i][0]) { const [y0, a] = FRONTIER[i - 1], [y1, b] = FRONTIER[i]; return a + (b - a) * (y - y0) / (y1 - y0); }
  return null;
};
// a tile (lon, lat) of Iberia: held by Al-Andalus in year y?
export const andalus = (lon, lat, y) => {
  if (y >= YEARS.to) return false;
  const [x0, x1, l0, l1] = GRANADA_BOX;
  if (y >= 1248) return lon >= x0 && lon <= x1 && lat >= l0 && lat <= l1;
  return lat < frontierLat(y);
};

// ---------- El conde Lucanor: the frame ----------
export const LUCANOR = { done: 1335, author: "Don Juan Manuel", born: 1282, died: 1348, exemplos: 51 };
// the five steps every exemplo takes: the count's problem, Patronio's story, its application, the book, the verses
export const FRAME_STEPS = ["sang pangeran bertanya", "Patronio menceritakan sebuah kisah", "ia menerapkannya pada sang pangeran", "Don Juan menuliskannya", "bait penutup"];
export const frameStep = u => Math.min(Math.floor(smooth(0.04, 0.9, u) * FRAME_STEPS.length), FRAME_STEPS.length - 1);

// ---------- Exemplo XXXV: the wedding night ----------
// the three animals, in order, each ordered to bring water for the hands; the third is his only horse
export const ANIMALS = [
  { key: 'perro', name: "anjing", es: 'perro' },
  { key: 'gato', name: "kucing", es: 'gato' },
  { key: 'caballo', name: "kuda, satu-satunya miliknya", es: 'cavallo' },
];
// each order and kill takes a share of the night; the wife obeys at the fourth order
export const tableU = u => ({ k: smooth(0.06, 0.66, u) * ANIMALS.length, obey: smooth(0.68, 0.78, u), dawn: smooth(0.82, 0.92, u), out: smooth(0.94, 1, u) });
export const CAT_PIECES = 100;   // “fizo dél más de çient pedaços”

// ---------- the moral: when power is shown ----------
export const powerU = u => ({ son: smooth(0.08, 0.4, u), father: smooth(0.5, 0.82, u), out: smooth(0.93, 1, u) });

// ---------- the romance's meter ----------
// the opening lines with their syllables (sinalefa joined; the last stress at syllable 7 makes eight)
// https://es.wikisource.org/wiki/Romance_de_la_p%C3%A9rdida_de_Alhama
export const OCTO = [
  { line: "Paseábase el rey moro", syl: ["Pa", 'se', 'á', 'ba', "se el", 'rey', 'mo', 'ro'], stress: [3, 7], even: false },
  { line: "por la ciudad de Granada,", syl: ['por', 'la', 'ciu', 'dad', 'de', "Gra", 'na', 'da'], stress: [4, 7], even: true },
  { line: "desde la puerta de Elvira", syl: ['des', 'de', 'la', 'puer', 'ta', "de El", 'vi', 'ra'], stress: [1, 4, 7], even: false },
  { line: "hasta la de Vivarambla", syl: ['has', 'ta', 'la', 'de', "Vi", 'va', 'ram', 'bla'], stress: [1, 7], even: true },
  { line: "—¡Ay de mi Alhama!", syl: ['¡Ay', 'de', "mi Al", 'ha', 'ma!'], stress: [1, 4], even: false, refrain: true },
];
export const SYL = 8, REFRAIN_SYL = 5;
export const octoU = u => ({ count: smooth(0.04, 0.6, u) * OCTO.reduce((a, l) => a + l.syl.length, 0), rhyme: smooth(0.62, 0.8, u), out: smooth(0.93, 1, u) });

// ---------- the romance: Granada, 1482 ----------
export const ALHAMA = { taken: 1482, fell: 1492, lines: 55, stanzas: 11, refrains: 11, km: 40 };   // Alhama lies about 40 km south-west of Granada
// the king's ride: Elvira gate → Vivarambla gate → up the Zacatín → the Alhambra; then the call to arms, the crowd, the two speakers
export const RIDE = ["la puerta de Elvira", "la de Vivarambla", "el Zacatín", "el Alhambra"];
export const alhamaU = u => ({ letters: smooth(0.02, 0.12, u), ride: smooth(0.12, 0.5, u), call: smooth(0.5, 0.6, u), crowd: smooth(0.56, 0.7, u), viejo: smooth(0.7, 0.76, u), alfaqui: smooth(0.78, 0.86, u), out: smooth(0.94, 1, u) });

// ---------- text and art: the romance and Pradilla's painting ----------
export const PRADILLA = { year: 1882, artist: "Francisco Pradilla y Ortiz", title: "La rendición de Granada", where: "Palacio del Senado, Madrid" };
export const LORCA = { year: 1928, book: "Romancero gitano" };
export const compareU = u => ({ text: smooth(0.04, 0.24, u), art: smooth(0.24, 0.44, u), tie: smooth(0.5, 0.7, u), out: smooth(0.93, 1, u) });

// ---------- the exam skill: text explanation ----------
export const STEPS = ["pengarang dan periode", "tema dalam kutipan", "seluruh karya"];
export const explainU = u => ({ go: smooth(0.04, 0.6, u) * STEPS.length, out: smooth(0.93, 1, u) });
// the lines of the excerpt on the leaf (the exemplo's ending), and which hold the evidence
// https://es.wikisource.org/wiki/Conde_Lucanor/Ejemplo_35
export const END_LINES = [
  "Et daquel día adelante, fue aquella su muger muy bien",
  "mandada et ovieron muy buena bida.",
  "Et dende a pocos días, su suegro quiso fazer assí como",
  "fiziera su yerno, et por aquella manera mató un gallo,",
  "et díxole su muger: -A la fe, don fulán, tarde vos",
  "acordastes, ca ya non vos valdría nada si matássedes",
  "çient cavallos: que ante lo oviérades a començar, ca ya",
  "bien nos conosçemos.",
];
export const END_MARKS = [{ line: 0, step: 0 }, { line: 4, step: 1 }, { line: 6, step: 2 }];
