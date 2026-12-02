// La Generación del 98 y el Modernismo (AP Spanish Literature and Culture, Unit 5): every date, count and name the pages,
// plates, readouts and questions use, and each scene's clock. Dates are first publication (Britannica; the Cervantes
// Virtual library's author pages); the exam facts are the CED's (effective Fall 2023, Exam Overview p. 175). Each scene
// reads one clock (seconds); with reduced motion each holds its own still moment (STILL), chosen to show the idea.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 20, movements: 20, marti: 18, roosevelt: 20, machado: 20, unamuno: 20, quiroga: 24, skill: 16 };
export const STILL = { map: 9, movements: 12, marti: 11, roosevelt: 14, machado: 13, unamuno: 12, quiroga: 18, skill: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- the exam (CED, effective Fall 2023) ----------
export const EXAM = { mcq: 65, listen: 15, read: 50, frq: 4, q1Pts: 6, q3Pts: 10 };
export const PERIODS = [14, 15];   // the CED's class periods for Unit 5

// ---------- 1898: what Spain lost (Treaty of Paris, 10 December 1898) ----------
export const WAR = { start: 1898, treaty: 1898, lost: ['Cuba', 'Puerto Rico', "Filipinas", "Guam"] };
// [lon, lat] of the places the chapter visits, and who wrote there
export const PLACES = [
  { key: 'madrid', name: "Madrid", at: [-3.7, 40.4], who: "la Generación del 98" },
  { key: 'salamanca', name: "Salamanca", at: [-5.66, 40.97], who: "Unamuno, rector de su universidad" },
  { key: 'soria', name: "Soria", at: [-2.46, 41.76], who: "Machado, profesor de francés allí, 1907–1912" },
  { key: 'havana', name: "La Habana", at: [-82.38, 23.13], who: "Martí, nacido allí en 1853" },
  { key: 'newyork', name: "Nueva York", at: [-74.0, 40.7], who: "Martí en el exilio; “Nuestra América”, 1891" },
  { key: 'nicaragua', name: "Nicaragua", at: [-86.1, 12.9], who: "Darío, nacido en Metapa en 1867" },
  { key: 'misiones', name: "Misiones", at: [-55.0, -27.4], who: "la selva de Quiroga, escenario de “El hijo”" },
];
// a run: the war's year comes up, the lost colonies rise red, then the pins of the writers
export const mapU = u => ({ lost: smooth(0.01, 0.12, u) * (1 - smooth(0.92, 1, u)), pins: smooth(0.12, 0.6, u) * (1 - smooth(0.92, 1, u)) });

// ---------- two movements on one timeline ----------
export const TL = { from: 1880, to: 1940 };
export const SPANS = [
  { key: 'modernismo', name: "Modernismo", a: 1888, b: 1916, pal: 'red', note: "desde Azul… de Darío (Valparaíso, 1888) hasta su muerte en 1916" },
  { key: 'noventa', name: "Generación del 98", a: 1898, b: 1936, pal: 'blue', note: "España después del “Desastre” de 1898, hasta la Guerra Civil" },
];
// the works of the unit, by year of first publication
export const WORKS = [
  { key: 'marti', y: 1891, who: "José Martí", what: "“Nuestra América”", where: "Cuba (en el exilio, en Nueva York)", side: 'modernismo' },
  { key: 'roosevelt', y: 1905, who: "Rubén Darío", what: "“A Roosevelt”", where: "Nicaragua", side: 'modernismo' },
  { key: 'machado', y: 1907, who: "Antonio Machado", what: "“He andado muchos caminos”", where: 'Spain', side: 'noventa' },
  { key: 'quiroga', y: 1928, who: "Horacio Quiroga", what: "“El hijo”", where: "Uruguay / Argentina", side: 'modernismo' },
  { key: 'unamuno', y: 1931, who: "Miguel de Unamuno", what: "San Manuel Bueno, mártir", where: 'Spain', side: 'noventa' },
];
export const tlU = u => smooth(0.04, 0.8, u) * (1 - smooth(0.92, 1, u));
export const tlYear = u => TL.from + (TL.to - TL.from) * tlU(u);

// ---------- Martí: the scattered trees fall into line before the giant of seven leagues ----------
export const TREES = 9, LEAGUES = 7;
export const martiU = u => ({ line: smooth(0.08, 0.45, u) * (1 - smooth(0.9, 1, u)), giant: smooth(0.3, 0.6, u) * (1 - smooth(0.9, 1, u)), stop: u > 0.6 && u < 0.9 });

// ---------- Darío: “Eres los Estados Unidos” against “la América nuestra” ----------
// the poem's two halves, as its lines build them: what the poet says the US is, and what "our America" is
export const US_TRAITS = ["soberbio y fuerte", "culto, hábil", "potentes y grandes", 'ricos', "Hércules y Mammón"];
export const AM_TRAITS = ["Netzahualcóyotl", "Moctezuma, el Inca", 'católica', 'española', "vive de Amor"];
export const rooseveltU = u => ({ us: smooth(0.04, 0.38, u) * (1 - smooth(0.92, 1, u)), am: smooth(0.42, 0.78, u) * (1 - smooth(0.92, 1, u)), god: smooth(0.8, 0.88, u) * (1 - smooth(0.92, 1, u)) });
export const POEM_YEAR = 1904, BOOK_YEAR = 1905;   // written 1904, in Cantos de vida y esperanza (Madrid, 1905)

// ---------- Machado: an octosílabo counted out; the road and its two kinds of people ----------
export const LINE1 = ['He‿an', 'da', 'do', 'mu', 'chos', 'ca', 'mi', 'nos'];   // sinalefa: He andado → one syllable
export const SYL = 8, STRESS = 7;   // octosílabo: eight syllables, the last stress on the seventh
export const machadoU = u => ({ count: smooth(0.03, 0.3, u) * SYL, walk: smooth(0.32, 0.88, u), out: smooth(0.92, 1, u) });

// ---------- Unamuno: the lake, the mountain, the village under the water; three frames of narration ----------
export const FRAMES = ["El epílogo de Unamuno: “el autor”", "Las memorias de Ángela Carballino", "La vida de Don Manuel en Valverde de Lucerna"];
export const unamunoU = u => ({ frames: smooth(0.05, 0.45, u) * FRAMES.length, sunk: smooth(0.5, 0.8, u) * (1 - smooth(0.92, 1, u)), out: smooth(0.92, 1, u) });

// ---------- Quiroga: the father's day, by the clock ----------
// minutes after midnight: the shot, noon, half past, the "return" at three; the narrator's last line: dead since ten
export const TIMES = { shot: 600, noon: 720, half: 750, three: 900 };
export const DAY = [540, 930];   // the clock runs 9:00 to 15:30
export const quirogaT = u => DAY[0] + (DAY[1] - DAY[0]) * smooth(0.02, 0.88, u);
export const hm = m => `${Math.floor(m / 60)}:${String(Math.round(m % 60)).padStart(2, '0')}`;
export const SON_AGE = 13;

// ---------- the exam skill: text explanation, from three marked lines to the answer ----------
export const SKILL_MARKS = 3;
export const skillU = u => ({ go: smooth(0.04, 0.5, u) * SKILL_MARKS, who: smooth(0.52, 0.64, u), claim: smooth(0.66, 0.8, u), out: smooth(0.93, 1, u) });

// ---------- the leaves: the poems' own lines, so the bars are their real lengths ----------
// Machado, “He andado muchos caminos”, Soledades. Galerías. Otros poemas (2nd ed., 1919), II:
// https://es.wikisource.org/wiki/He_andado_muchos_caminos (the scan's “muía” is an OCR slip for “mula”, corrected)
export const MACHADO = [
  "He andado muchos caminos,", "he abierto muchas veredas,", "he navegado en cien mares", "y he atracado en cien riberas.", '',
  "En todas partes he visto", "caravanas de tristezas,", "soberbios y melancólicos", "borrachos de sombra negra,", '',
  "y pedantones al paño", "que miran, callan y piensan", "que saben, porque no beben", "el vino de las tabernas.", '',
  "Mala gente que camina", "y va apestando la tierra...", '',
  "Y en todas partes he visto", "gentes que danzan o juegan,", "cuando pueden, y laboran", "sus cuatro palmos de tierra.", '',
  "Nunca, si llegan a un sitio,", "preguntan adónde llegan.", "Cuando caminan, cabalgan", "a lomos de mula vieja,", '',
  "y no conocen la prisa", "ni aun en los días de fiesta.", "Donde hay vino, beben vino,", "donde no hay vino, agua fresca.", '',
  "Son buenas gentes que viven,", "laboran, pasan y sueñan,", "y en un día como tantos,", "descansan bajo la tierra.",
];
// the stanzas (line counts) and the even lines' assonance, é-a
export const MACHADO_STANZAS = [4, 4, 4, 2, 4, 4, 4, 4];
export const ASSONANCE = 'é-a';
// Quiroga, “El hijo” (first published 1928 in the Buenos Aires press; collected in Más allá, 1935):
// https://es.wikisource.org/wiki/El_hijo_(Quiroga)
export const HIJO_LINES = [
  "Sonríe de alucinada felicidad... Pues ese padre va solo.",
  "A nadie ha encontrado, y su brazo se apoya en el vacío.",
  "Porque tras él, al pie de un poste y con las piernas en alto,",
  "enredadas en el alambre de púa, su hijo bienamado yace al sol,",
  "muerto desde las diez de la mañana.",
];
export const HIJO_MARKS = [{ line: 0, words: "alucinada felicidad" }, { line: 1, words: "se apoya en el vacío" }, { line: 4, words: "muerto desde las diez de la mañana" }];
