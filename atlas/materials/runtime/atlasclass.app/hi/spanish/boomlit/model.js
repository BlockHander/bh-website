// El Boom latinoamericano: every date the pages quote and the figures draw, and each scene's clock. Dates are first
// book publication (checked against the authors' collected-works bibliographies and the CED unit guide, Unit 7, pp. 119–126).
// Every required work of this unit is under copyright: the pages describe them in Atlas's own words and quote at most one
// line each, attributed. Each scene reads one clock (seconds); with reduced motion each holds its own still (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { boom: 32, borges: 16, sur: 20, perros: 18, chac: 20, noche: 24, siesta: 18, ahogado: 20, palabras: 18, compara: 16 };
export const STILL = { boom: 10, borges: 11, sur: 15, perros: 16.5, chac: 15, noche: 21, siesta: 12, ahogado: 15, palabras: 13, compara: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- the exam (CED, effective Fall 2023, Exam Overview p. 175) ----------
export const EXAM = { mcq: 65, listen: 15, read: 50, frq: 4, q4Min: 35, q4Pts: 10 };

// ---------- the required works of Unit 7: author, country, first book, year; place: where the author's map pin sits ----------
// Borges, El hacedor (1960) and Ficciones (2nd ed., 1956; “El Sur” first in La Nación, 1953); Rulfo, El Llano en llamas (1953);
// Fuentes, Los días enmascarados (1954); Cortázar, Final del juego (1956); García Márquez, Los funerales de la Mamá Grande (1962)
// and La increíble y triste historia de la cándida Eréndira y de su abuela desalmada (1972); Allende, Cuentos de Eva Luna (1989).
export const WORKS = [
  { key: 'borges', title: "Borges y yo", author: "Jorge Luis Borges", country: "अर्जेंटीना", book: "El hacedor", year: 1960, place: [-58.4, -34.6], city: "ब्यूनस आयर्स" },
  { key: 'sur', title: "El Sur", author: "Jorge Luis Borges", country: "अर्जेंटीना", book: "Ficciones", year: 1956, place: [-58.4, -34.6], city: "ब्यूनस आयर्स" },
  { key: 'perros', title: "No oyes ladrar los perros", author: "Juan Rulfo", country: 'Mexico', book: "El Llano en llamas", year: 1953, place: [-103.3, 20.7], city: "Jalisco" },
  { key: 'chac', title: "Chac Mool", author: "Carlos Fuentes", country: 'Mexico', book: "Los días enmascarados", year: 1954, place: [-99.1, 19.4], city: "Ciudad de México" },
  { key: 'noche', title: "La noche boca arriba", author: "Julio Cortázar", country: "अर्जेंटीना", book: "Final del juego", year: 1956, place: [-58.4, -34.6], city: "ब्यूनस आयर्स" },
  { key: 'siesta', title: "La siesta del martes", author: "Gabriel García Márquez", country: "कोलंबिया", book: "Los funerales de la Mamá Grande", year: 1962, place: [-74.2, 10.6], city: "Aracataca" },
  { key: 'ahogado', title: "El ahogado más hermoso del mundo", author: "Gabriel García Márquez", country: "कोलंबिया", book: "La increíble y triste historia de la cándida Eréndira…", year: 1972, place: [-74.2, 10.6], city: "Aracataca" },
  { key: 'palabras', title: "Dos palabras", author: "Isabel Allende", country: "चिली", book: "Cuentos de Eva Luna", year: 1989, place: [-70.6, -33.4], city: "सैंटियागो" },
];
// the Boom's landmark novels (for the opener): Cortázar, Rayuela 1963; García Márquez, Cien años de soledad 1967;
// Fuentes, La muerte de Artemio Cruz 1962; Vargas Llosa, La ciudad y los perros 1963. Carpentier named “lo real
// maravilloso” in the prologue to El reino de este mundo (1949).
export const BOOM = { from: 1960, to: 1970, rayuela: 1963, cien: 1967, artemio: 1962, carpentier: 1949 };
export const TL = { from: 1945, to: 1990 };
// the opener cycles through the works one at a time; this is the one lit at u
export const boomK = u => Math.min(Math.floor(u * WORKS.length), WORKS.length - 1);

// ---------- “Borges y yo” (1960): the tastes pass from “yo” to “Borges”; the page between them ----------
export const TASTES = ["los relojes de arena", "los mapas", "la tipografía del siglo XVIII", "las etimologías", "el sabor del café", "la prosa de Stevenson"];
export const borgesU = u => ({ go: smooth(0.04, 0.7, u) * TASTES.length, page: smooth(0.7, 0.86, u), out: smooth(0.94, 1, u) });

// ---------- “El Sur” (1953/1956): Buenos Aires, February 1939; the two grandfathers; the journey south ----------
export const SUR = { year: 1939, arrived: 1871, stops: ["la biblioteca", "el sanatorio", "el tren", "el almacén", "la llanura"] };
// the walk from the library to the plain; the dream reading (the sanatorium's dome over the second half) fades in at the end
export const surU = u => ({ walk: smooth(0.04, 0.72, u), dream: smooth(0.76, 0.88, u), out: smooth(0.95, 1, u) });

// ---------- “No oyes ladrar los perros” (1953): the father carries his son toward Tonaya; the dogs bark only at the end ----------
export const perrosU = u => ({ walk: smooth(0.03, 0.78, u), bark: smooth(0.8, 0.86, u), out: smooth(0.95, 1, u) });
export const BARK_P = 1.5;   // seconds per ring of barking (divides the run: 18 / 1.5 = 12)

// ---------- “Chac Mool” (1954): the water rises in the basement; stone turns to flesh; the diary fills ----------
export const chacU = u => ({ water: smooth(0.05, 0.55, u), flesh: smooth(0.3, 0.7, u), flee: smooth(0.7, 0.86, u), door: smooth(0.86, 0.92, u), out: smooth(0.96, 1, u) });

// ---------- “La noche boca arriba” (1956): two planes, the man moving between them; at the end the planes trade places ----------
export const EPISODES = ["el accidente", "el hospital", "la selva", "el hospital", "la huida", "la piedra"];
// plane of each episode: 1 the city and hospital (the plane read first as real), 0 the jungle of the guerra florida
export const PLANE = [1, 1, 0, 1, 0, 0];
export const nocheU = u => ({ ep: Math.min(Math.floor(smooth(0.02, 0.8, u) * EPISODES.length), EPISODES.length - 1), swap: smooth(0.82, 0.92, u), out: smooth(0.96, 1, u) });

// ---------- “La siesta del martes” (1962): the train, the walk at siesta time, the town gathering at its windows ----------
export const WINDOWS = 10;
export const siestaU = u => ({ train: smooth(0.02, 0.22, u), walk: smooth(0.24, 0.62, u), gaze: smooth(0.5, 0.88, u), out: smooth(0.95, 1, u) });

// ---------- “El ahogado más hermoso del mundo” (1968/1972): the body on the beach; the village changed after him ----------
export const HOUSES = 20;   // “unas veinte casas de tablas” (the village's size, as the story gives it)
export const ahogadoU = u => ({ find: smooth(0.04, 0.2, u), grow: smooth(0.2, 0.4, u), sea: smooth(0.45, 0.6, u), paint: smooth(0.6, 0.9, u), out: smooth(0.95, 1, u) });

// ---------- “Dos palabras” (1989): words for sale; the speech goes out to the crowd, the two words go only to him ----------
export const CROWD = 14;
export const palabrasU = u => ({ speech: smooth(0.1, 0.45, u), crowd: smooth(0.3, 0.55, u), two: smooth(0.55, 0.75, u), back: smooth(0.78, 0.92, u), out: smooth(0.95, 1, u) });

// ---------- writing Q4: two texts, a device in each, tied to one theme ----------
// Darío, “Lo fatal”, Cantos de vida y esperanza (1905), public domain: https://es.wikisource.org/wiki/Lo_fatal
export const FATAL = [
  "Dichoso el árbol, que es apenas sensitivo,",
  "y más la piedra dura porque esa ya no siente,",
  "pues no hay dolor más grande que el dolor de ser vivo,",
  "ni mayor pesadumbre que la vida consciente.",
  "Ser y no saber nada, y ser sin rumbo cierto,",
  "y el temor de haber sido y un futuro terror...",
  "Y el espanto seguro de estar mañana muerto,",
  "y sufrir por la vida y por la sombra y por",
  "lo que no conocemos y apenas sospechamos,",
  "y la carne que tienta con sus frescos racimos,",
  "y la tumba que aguarda con sus fúnebres ramos,",
  "¡y no saber a dónde vamos,",
  "ni de dónde venimos!...",
];
export const FATAL_SIZES = [4, 4, 3, 2];
// the lines a reader marks: the comparison of tree and stone (1–2), the polysyndeton (5–11)
export const FATAL_MARKS = [0, 1, 4, 7, 9, 10];
// ---------- the listening item of the opener: an interview written for Atlas. Lucía Ferrero is a fictional critic; every fact
// she gives is checked (Rayuela 1963, Cien años de soledad 1967, the Cuban Revolution 1959, Carpentier's prologue 1949,
// Cortázar's “lector cómplice” in Rayuela; Allende's first novel 1982). Played once, as on the exam.
export const INTERVIEW = [
  ['A', "Hoy conversamos con Lucía Ferrero, crítica literaria, sobre el llamado Boom latinoamericano. Lucía, ¿qué fue exactamente el Boom?"],
  ['B', "Fue, sobre todo, un fenómeno de los años sesenta. De pronto, novelas escritas en América Latina se leían en todo el mundo: Rayuela, de Cortázar, en 1963; Cien años de soledad, de García Márquez, en 1967. Las editoriales de Barcelona y de Buenos Aires las publicaban y las traducían, y el interés por la Revolución cubana de 1959 hizo que muchos lectores miraran hacia el continente."],
  ['A', "¿Y los cuentos que estudian los alumnos? Algunos son de los años cincuenta."],
  ['B', "Exacto. Borges y Rulfo escribieron antes del Boom, pero sin ellos no se entiende. Borges enseñó que un cuento podía ser un laberinto de ideas; Rulfo, que el habla del campo mexicano podía ser gran literatura. Los autores del Boom aprendieron de los dos."],
  ['A', "Se habla mucho del realismo mágico. ¿Es lo mismo que lo real maravilloso?"],
  ['B', "Se parecen, pero no son iguales. Alejo Carpentier habló de lo real maravilloso en 1949: decía que la historia y la naturaleza de América ya eran asombrosas. El realismo mágico, en cambio, es una manera de narrar: lo extraordinario se cuenta con la misma calma que lo cotidiano, y nadie en el cuento se sorprende."],
  ['A', "¿Qué les pedían estos escritores a sus lectores?"],
  ['B', "Mucho. Rompían el orden del tiempo, mezclaban planos de realidad, dejaban finales abiertos. El lector ya no recibía una historia terminada: tenía que construirla. Cortázar lo llamó un lector cómplice."],
  ['A', "Una última pregunta: ¿el Boom termina con los años sesenta?"],
  ['B', "Como fenómeno editorial, más o menos, sí. Pero autoras como Isabel Allende, en los años ochenta, heredaron sus técnicas y les dieron otra voz, muchas veces la de las mujeres."],
];
export const INTERVIEW_OPTS = { lang: 'es-AR', label: "Escucha la entrevista", kind: 'interview', plays: 1 };
export const comparaU = u => ({ marks: smooth(0.04, 0.4, u), ties: smooth(0.4, 0.62, u), thesis: smooth(0.64, 0.82, u), out: smooth(0.94, 1, u) });
