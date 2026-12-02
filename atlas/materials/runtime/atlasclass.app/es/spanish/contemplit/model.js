// Escritores contemporáneos de Estados Unidos y España (AP Spanish Literature and Culture, Unit 8): every date, count and
// name the pages, plates, readouts and questions use, and each scene's clock. Dates are first publication (Ulibarrí:
// Tierra Amarilla: cuentos de Nuevo México, Quito, 1964; Rivera: …y no se lo tragó la tierra, Quinto Sol, Berkeley, 1971,
// Premio Quinto Sol 1970; Montero: “Como la vida misma”, 1982, as the College Board's sample syllabus dates it). The story
// of “Mi caballo mago” is checked against the College Board's copy of the text (secure-media.collegeboard.org/apc/
// micaballomago_8393.pdf); Montero's devices against the 2024 AP scoring guidelines (Q4). The exam facts are the CED's
// (effective Fall 2023, Exam Overview p. 175) and the 2025 scoring guidelines. Each scene reads one clock (seconds); with
// reduced motion each holds its own still moment (STILL), chosen to show the idea.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 20, caballo: 24, tierra: 20, nochebuena: 20, montero: 20, contexts: 20, skill: 20 };
export const STILL = { map: 12, caballo: 19.5, tierra: 9, nochebuena: 11, montero: 6.5, contexts: 15, skill: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- the exam (CED, effective Fall 2023; 2025 scoring guidelines) ----------
export const EXAM = { mcq: 65, listen: 15, read: 50, frq: 4 };
export const PERIODS = [8, 9];   // the CED's class periods for Unit 8
// the four free-response questions: suggested minutes, share of the score (%), points (content + language)
export const FRQS = [
  { key: 'q1', name: "Explicación de texto", es: "Explicación de texto", min: 15, pct: 7.5, pts: 6 },
  { key: 'q2', name: "Comparación de texto y arte", es: "Comparación de texto y arte", min: 15, pct: 7.5, pts: 6 },
  { key: 'q3', name: "Análisis de un solo texto", es: "Análisis de un texto", min: 35, pct: 17.5, pts: 10 },
  { key: 'q4', name: "Comparación de textos", es: "Comparación de textos", min: 35, pct: 17.5, pts: 10 },
];

// ---------- the works of the unit ----------
export const WORKS = [
  { key: 'caballo', y: 1964, who: "Sabine R. Ulibarrí", what: "“Mi caballo mago”", book: "Tierra Amarilla: cuentos de Nuevo México", where: "Nuevo México" },
  { key: 'tierra', y: 1971, who: "Tomás Rivera", what: "“…y no se lo tragó la tierra”", book: "…y no se lo tragó la tierra", where: "Texas y la corriente migrante" },
  { key: 'nochebuena', y: 1971, who: "Tomás Rivera", what: "“La noche buena”", book: "…y no se lo tragó la tierra", where: "Texas" },
  { key: 'montero', y: 1982, who: "Rosa Montero", what: "“Como la vida misma”", book: "una columna de periódico", where: "Madrid" },
];
// Rivera plots (title story: father and brother felled by the heat, the curse, the earth that holds; “La noche buena”:
// doña María, the store, the theft charge, her husband) and “Debajo de la casa”. source: https://booksthatslay.com/and-the-earth-did-not-devour-him-summary-characters-and-themes/
export const LIVES = { ulibarri: [1919, 2003], rivera: [1935, 1984], montero: 1951 };

// ---------- the opener: where the unit's writers wrote, and the migrant stream north from South Texas ----------
export const PLACES = [
  { key: 'tierraamarilla', name: "Tierra Amarilla", at: [-106.55, 36.70], who: "Ulibarrí, nacido allí en 1919", side: 'us' },
  { key: 'crystal', name: "Crystal City", at: [-99.83, 28.68], who: "Rivera, nacido allí en 1935", side: 'us' },
  { key: 'madrid', name: "Madrid", at: [-3.70, 40.42], who: "Montero, nacida allí en 1951", side: 'es' },
];
// the migrant stream: from South Texas north to the beet and vegetable fields of the Midwest (Iowa, Minnesota, Michigan)
export const STREAM = [[-99.8, 28.7], [-97.7, 31.5], [-96.8, 35.5], [-95.7, 39.5], [-93.6, 42.0], [-93.5, 44.5], [-88, 43.5], [-85.5, 43.0]];
export const mapU = u => ({ pins: smooth(0.04, 0.4, u) * (1 - smooth(0.92, 1, u)), stream: smooth(0.4, 0.85, u) * (1 - smooth(0.92, 1, u)) });

// ---------- “Mi caballo mago”: summer sighting, winter chase, capture, escape ----------
// the story's phases as fractions of the run: the summer vision, the snow chase, the capture, the corral, the escape
export const CAB = { boyAge: 15 };
export const caballoU = u => ({
  summer: smooth(0.02, 0.08, u) * (1 - smooth(0.2, 0.25, u)),
  snow: smooth(0.24, 0.3, u) * (1 - smooth(0.95, 1, u)),
  chase: smooth(0.3, 0.55, u),
  caught: u > 0.55 && u < 0.72,
  home: smooth(0.58, 0.7, u),
  escape: smooth(0.74, 0.84, u),
  father: smooth(0.86, 0.9, u) * (1 - smooth(0.95, 1, u)),
});
export const cabPhase = u => u < 0.22 ? "verano: la visión" : u < 0.55 ? "invierno: la persecución en la nieve" : u < 0.72 ? "atrapado y llevado a casa" : u < 0.86 ? "el corral al amanecer: vacío" : "lágrimas de alegría: es libre";

// ---------- Rivera, “…y no se lo tragó la tierra”: the field, the heat, the curse, the ground that holds ----------
export const tierraU = u => ({
  sun: smooth(0.02, 0.6, u),          // the sun crosses the sky
  fall: smooth(0.12, 0.2, u),          // the father falls ill in the heat
  brother: smooth(0.28, 0.36, u),      // the younger brother too
  curse: smooth(0.42, 0.48, u) * (1 - smooth(0.6, 0.66, u)),
  fear: smooth(0.46, 0.54, u) * (1 - smooth(0.66, 0.74, u)),   // the ground he fears will open
  kick: u > 0.7 && u < 0.78,
  morning: smooth(0.8, 0.9, u) * (1 - smooth(0.95, 1, u)),
});

// ---------- Rivera, “La noche buena”: home, the crowded street, the store, home again without the gifts ----------
export const NB = { crowd: 26 };
export const nbU = u => ({ walk: smooth(0.04, 0.4, u), crowd: smooth(0.2, 0.5, u) * (1 - smooth(0.7, 0.8, u)), toys: smooth(0.46, 0.52, u) * (1 - smooth(0.6, 0.64, u)), stop: smooth(0.56, 0.62, u) * (1 - smooth(0.72, 0.78, u)), back: smooth(0.72, 0.94, u) });

// ---------- Montero, “Como la vida misma”: the jam by the minute ----------
// minutes after 8:00 that the column's clock reads (a quarter to nine, then thirteen, ten and five to nine: 2024 scoring guidelines)
export const TIMES = [45, 47, 50, 55];
export const CARS = 9, METERS = 4;   // cars in the driver's lane; how far (in car lengths) the lane gets in the whole run
export const monteroU = u => {
  const k = Math.min(Math.floor(u * TIMES.length), TIMES.length - 1), f = u * TIMES.length - k;
  return { k, min: TIMES[k], green: f > 0.55 && f < 0.75, crawl: smooth(0.55, 0.75, f) };   // each quarter: red, a short green, red again
};
export const hm = m => `${8 + Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;

// ---------- contexts: one timeline, two countries ----------
export const TL = { from: 1960, to: 1990 };
export const SPANS = [
  { key: 'chicano', name: "Movimiento chicano", a: 1965, b: 1975, pal: 'red', note: "desde la huelga de la uva de Delano (1965) hasta la década de 1970" },
  { key: 'transicion', name: "La Transición", a: 1975, b: 1982, pal: 'blue', note: "desde la muerte de Franco (20 de noviembre de 1975) hasta la victoria socialista de 1982" },
];
export const EVENTS = [
  { y: 1965, what: "huelga de la uva en Delano" },
  { y: 1975, what: "Muere Franco" },
  { y: 1978, what: "La Constitución de España" },
];
export const tlU = u => smooth(0.04, 0.8, u) * (1 - smooth(0.92, 1, u));
export const tlYear = u => TL.from + (TL.to - TL.from) * tlU(u);

// ---------- the exam skill: the four free-response questions, then a text comparison built from two texts ----------
export const skillU = u => ({ bars: smooth(0.04, 0.4, u) * FRQS.length, a: smooth(0.45, 0.55, u), b: smooth(0.52, 0.62, u), thesis: smooth(0.64, 0.78, u), out: smooth(0.93, 1, u) });

// ---------- the listening passage on page 6, written for Atlas (a fictional professor from Texas); also in the practice bank ----------
export const LECTURE = [['A', "Durante los años sesenta, mientras los campesinos de California se declaraban en huelga y los estudiantes chicanos pedían escuelas que respetaran su lengua, nació también una literatura nueva. Sus autores eran hijos de familias mexicanas que llevaban generaciones en el suroeste de los Estados Unidos. Escribían en español, en inglés o en las dos lenguas a la vez. En 1971, una pequeña editorial de Berkeley, Quinto Sol, publicó …y no se lo tragó la tierra, de Tomás Rivera, un tejano que de niño había trabajado en los campos con su familia. El libro no cuenta una sola historia: reúne relatos breves y viñetas, muchas veces sin nombres, que forman la memoria de un año en la vida de un niño y de toda una comunidad de trabajadores migrantes. Unos años antes, en 1964, Sabine Ulibarrí había publicado Tierra Amarilla, cuentos sobre el norte de Nuevo México, donde las familias hispanas vivían desde hacía siglos, mucho antes de que esa tierra fuera parte de los Estados Unidos. Las dos obras son muy distintas, pero las dos defienden lo mismo: que la experiencia de estas comunidades merece contarse en su propia lengua."]];

