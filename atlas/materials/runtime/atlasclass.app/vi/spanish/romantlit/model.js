// La literatura romántica, realista y naturalista: every number the pages quote and the figures draw, and each scene's
// clock. Dates are first publication (sources beside them); the period spans are the usual textbook ranges, rounded, and
// the pages say so. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 18, storm: 20, rima: 18, medio: 16, medias: 20, barco: 18, compare: 18 };
export const STILL = { map: 15, storm: 15, rima: 15, medio: 8, medias: 13, barco: 9, compare: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- the exam (CED effective Fall 2023, Exam Overview p. 175) ----------
export const EXAM = { mcq: 65, listen: 15, read: 50, frq: 4, q4Points: 10, q4Min: 35 };

// ---------- the century: periods (rounded, approximate) and the three works on one timeline ----------
export const YEARS = { from: 1800, to: 1920 };
export const PERIODS = [
  { key: 'rom', name: "Romanticismo", a: 1820, b: 1860 },
  { key: 'real', name: "Realismo", a: 1860, b: 1900 },
  { key: 'nat', name: "Naturalismo", a: 1880, b: 1905 },
];
// Heredia: dated "Setiembre de 1822" at the poem's foot (Poesías líricas); Bécquer: the Rimas first printed in Obras (1871),
// the year after his death; Pardo Bazán: "Las medias rojas" in Por esos mundos (1914), then Cuentos de la tierra (1922)
export const WORKS = [
  { key: 'heredia', who: "José María Heredia", what: "“En una tempestad”", year: 1822, place: "Cuba và Mexico", lon: -75.8, lat: 20.0, born: "Santiago de Cuba, 1803", died: "Toluca, Mexico, 1839", label: "Santiago de Cuba" },
  { key: 'becquer', who: "Gustavo Adolfo Bécquer", what: "Rima LIII", year: 1871, place: "Sevilla và Madrid", lon: -5.98, lat: 37.39, born: "Sevilla, 1836", died: "Madrid, 1870", label: "Sevilla" },
  { key: 'pardo', who: "Emilia Pardo Bazán", what: "“Las medias rojas”", year: 1914, place: "Galicia", lon: -8.41, lat: 43.36, born: "A Coruña, 1851", died: "Madrid, 1921", label: "A Coruña" },
];
export const CUESTION = 1883;   // La cuestión palpitante, Pardo Bazán's essays on naturalism (as a book, 1883)
// each work's pin rises in turn while the year sweeps across the century
export const mapU = u => ({ year: YEARS.from + (YEARS.to - YEARS.from) * smooth(0.04, 0.8, u), out: smooth(0.94, 1, u) });

// ---------- Heredia: the storm comes, the sun is veiled, the rain falls, the poet rises ----------
export const STORM_N = 140, RAIN_N = 120, RAIN_P = 2;   // cloud puffs; drops; seconds a drop falls (divides the run)
export const stormU = u => ({ come: smooth(0.04, 0.34, u), dark: smooth(0.3, 0.5, u), rain: smooth(0.46, 0.56, u) * (1 - smooth(0.9, 0.98, u)),
  rise: smooth(0.6, 0.84, u), out: smooth(0.93, 1, u) });
export const STORM_LINES = 63;   // lines in the poem as printed (8 stanzas)

// ---------- Bécquer, Rima LIII: six quatrains, three pairs; each pair "volverán … / pero aquellas … no volverán" ----------
export const RIMA_SIZES = [4, 4, 4, 4, 4, 4];
export const METER = { long: 11, short: 7 };   // endecasílabo, heptasílabo (pie quebrado: the fourth line of each stanza)
export const LONG_STRESS = [3, 6, 10];        // Vol-ve-RÁN las os-CU-ras go-lon-DRI-nas
export const SHORT_SYL = ["Ju", 'gan', 'do', 'lla', 'ma', 'rán'];   // 6 written; an aguda ending counts one more: 7
export const rimaU = u => ({ go: smooth(0.04, 0.7, u) * 3, birds: u, out: smooth(0.93, 1, u) });
export const SWALLOWS = 9, GONE = 3;   // the swallows that come back; "aquellas" that do not

// ---------- realism and naturalism: the character inside the forces of the milieu ----------
export const FORCES = [
  { key: 'herencia', name: "di truyền", es: "la herencia" },
  { key: 'medio', name: "môi trường", es: "el medio" },
  { key: 'pobreza', name: "nghèo đói và lao động", es: "la pobreza" },
  { key: 'costumbre', name: "tập quán và quyền của người cha", es: "la costumbre" },
];
export const medioU = u => ({ press: 0.5 - 0.5 * Math.cos(2 * Math.PI * u * 2) });   // two pulses a run

// ---------- "Las medias rojas": the stockings, the blows, the ship that leaves without her ----------
export const mediasU = u => ({ fire: u, see: smooth(0.12, 0.22, u), blow: smooth(0.32, 0.36, u) * (1 - smooth(0.42, 0.5, u)), hurt: smooth(0.36, 0.4, u),
  ship: smooth(0.5, 0.9, u), out: smooth(0.94, 1, u) });
export const PESOS = 5;   // the agent's earnest money, "cinco de señal", from which the stockings came

// ---------- Galicia and the ships: the emigrants' routes ----------
// ports as on the routes of the period: Vigo and A Coruña to Havana and Buenos Aires (places only; no counts are claimed)
export const PORTS = [{ name: "A Coruña", lon: -8.41, lat: 43.36 }, { name: "Vigo", lon: -8.72, lat: 42.24 }];
export const DEST = [{ name: "La Habana", lon: -82.38, lat: 23.13 }, { name: "Buenos Aires", lon: -58.38, lat: -34.6 }];
export const barcoU = u => ({ sail: u });
export const EMIGRANTS = 12;   // tokens on the routes (a picture, not a count)

// ---------- the comparison essay: two texts, one theme, a device in each ----------
export const compareU = u => ({ a: smooth(0.04, 0.3, u), b: smooth(0.3, 0.56, u), theme: smooth(0.6, 0.78, u), out: smooth(0.93, 1, u) });

// ---------- the texts (public domain), so the bars are their real lines ----------
// Bécquer, Rima LIII, Obras (1885 ed.), https://es.wikisource.org/wiki/Rimas_(B%C3%A9cquer,_1885)/Rima_LIII — as printed there,
// but for the old accent on the preposition (á → a) and the opening ¡ of the last line, which that printing drops
export const RIMA = [
  "Volverán las oscuras golondrinas", "En tu balcón sus nidos a colgar,", "Y, otra vez, con el ala a sus cristales", "Jugando llamarán.",
  "Pero aquellas que el vuelo refrenaban", "Tu hermosura y mi dicha a contemplar,", "Aquellas que aprendieron nuestros nombres...", "Esas... ¡no volverán!",
  "Volverán las tupidas madreselvas", "De tu jardín las tapias a escalar,", "Y otra vez a la tarde, aun más hermosas,", "Sus flores se abrirán;",
  "Pero aquéllas, cuajadas de rocío,", "Cuyas gotas mirábamos temblar", "Y caer, como lágrimas del día...", "Esas... ¡no volverán!",
  "Volverán del amor en tus oídos", "Las palabras ardientes a sonar;", "Tu corazón de su profundo sueño", "Tal vez despertará;",
  "Pero mudo y absorto y de rodillas,", "Como se adora a Dios ante su altar,", "Como yo te he querido... desengáñate,", "¡Así no te querrán!",
];
// Heredia, "En una tempestad" (1822), https://es.wikisource.org/wiki/En_una_tempestad (Poesías líricas): the first and last
// stanzas, as printed there but for the old accent on the preposition (á → a). Cross-checked (that page is "no corregido"): source: https://scalar.usc.edu/works/literalia/en-una-tempestad
export const TEMPESTAD_1 = ["Huracán, huracán, venir te siento,", "Y en tu soplo abrasado", "Respiro entusiasmado", "Del señor de los aires el aliento."];
export const TEMPESTAD_8 = ["¡Sublime tempestad! ¡Cómo en tu seno,", "De tu solemne inspiración henchido,", "Al mundo vil y miserable olvido", "Y alzo la frente, de delicia lleno!",
  "¿Dó está el alma cobarde", "Que teme tu rugir...? Yo en ti me elevo", "Al trono del Señor: oigo en las nubes", "El eco de su voz; siento a la tierra",
  "Escucharle y temblar. Ferviente lloro", "Desciende por mis pálidas mejillas,", "Y su alta majestad trémulo adoro."];
// Espronceda, "Canción del pirata" (El artista, 1835), https://es.wikisource.org/wiki/Canci%C3%B3n_del_pirata (Obras poéticas
// completas, 1876): the refrain, its stray quotation marks dropped and each line ended with a comma
export const PIRATA = ["Que es mi barco mi tesoro,", "Que es mi Dios la libertad,", "Mi ley la fuerza y el viento,", "Mi única patria la mar."];
