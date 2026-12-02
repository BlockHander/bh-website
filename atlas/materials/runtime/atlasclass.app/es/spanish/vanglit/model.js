// Teatro y poesía del siglo XX (CED Unit 6): every number the pages quote and the figures draw, and each scene's clock.
// Dates are first publication or premiere (sources beside each); syllable counts are the poems' own, counted with
// sinalefa. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, house: 18, dog: 18, road: 18, meter: 20, city: 18, abuelos: 20, mirror: 16, tear: 18, explain: 16 };
export const STILL = { map: 19, house: 11, dog: 13, road: 11, meter: 15, city: 12, abuelos: 15, mirror: 10, tear: 13, explain: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- the opener: the unit's works on the map and the century's line ----------
// [key, author, work, year, place, [lon, lat]]
export const WORKS = [
  { key: 'storni', who: "Alfonsina Storni", what: "“Peso ancestral”", year: 1919, where: "Buenos Aires", at: [-58.4, -34.6] },   // Irremediablemente (1919)
  { key: 'lorca1', who: "Federico García Lorca", what: "“Prendimiento de Antoñito el Camborio”", year: 1928, where: "Granada", at: [-3.6, 37.2] },   // Romancero gitano (1928)
  { key: 'guillen', who: "Nicolás Guillén", what: "“Balada de los dos abuelos”", year: 1934, where: "La Habana", at: [-82.4, 23.1] },   // West Indies, Ltd. (1934)
  { key: 'neruda', who: "Pablo Neruda", what: "“Walking around”", year: 1935, where: "Madrid (Neruda era allí cónsul de Chile)", at: [-3.7, 40.4] },   // Residencia en la tierra (Madrid, 1935)
  { key: 'lorca2', who: "Federico García Lorca", what: "La casa de Bernarda Alba", year: 1936, where: "Granada", at: [-3.6, 37.2] },   // finished June 1936; premiered Buenos Aires, 1945
  { key: 'burgos', who: "Julia de Burgos", what: "“A Julia de Burgos”", year: 1938, where: "San Juan", at: [-66.1, 18.4] },   // Poema en veinte surcos (1938)
  { key: 'dragun', who: "Osvaldo Dragún", what: "El hombre que se convirtió en perro", year: 1957, where: "Buenos Aires", at: [-58.4, -34.6] },   // Historias para ser contadas (1957). source: https://en.wikipedia.org/wiki/The_Story_of_the_Man_Who_Turned_into_a_Dog
  { key: 'morejon', who: "Nancy Morejón", what: "“Mujer negra”", year: 1979, where: "La Habana", at: [-82.4, 23.1] },   // Parajes de una época (1979); also often dated 1975. source: https://www.cervantesvirtual.com/nd/ark:/59851/bmc0985253
];
export const ERA = { from: 1910, to: 1985 };
export const WAR = [1936, 1939];          // the Spanish Civil War
export const LORCA_DIED = 1936;           // shot near Víznar, Granada, August 1936
export const REVOLUTION = 1959;           // the Cuban Revolution takes power, 1 January 1959
export const mapYear = u => ERA.from + (ERA.to - ERA.from) * smooth(0.04, 0.86, u);

// ---------- La casa de Bernarda Alba: the house, its women, the man outside ----------
// the dramatis personae's ages as Lorca lists them (Bernarda 60; her daughters 39, 30, 27, 24, 20)
export const BERNARDA_AGE = 60;
export const DAUGHTERS = [["Angustias", 39], ["Magdalena", 30], ["Amelia", 27], ["Martirio", 24], ["Adela", 20]];
export const MOURNING_YEARS = 8;          // the mourning Bernarda decrees in Act I
export const ACTS = 3, PREMIERE = 1945;   // three acts; first staged in Buenos Aires by Margarita Xirgu's company, March 1945
// Adela drifts to the door (to Pepe el Romano, never seen); Bernarda turns; Adela is pulled back
export const houseU = u => ({ go: smooth(0.1, 0.45, u) * (1 - smooth(0.62, 0.85, u)), turn: smooth(0.42, 0.55, u) * (1 - smooth(0.86, 0.96, u)), cane: smooth(0.5, 0.6, u) * (1 - smooth(0.86, 0.96, u)) });

// ---------- Dragún: the man who became a dog ----------
export const ACTORS = 4;                  // three actors and an actress tell every part (Historias para ser contadas)
// the man stands, stoops, goes on all fours, then the story starts again
export const dogU = u => ({ fall: smooth(0.12, 0.7, u) * (1 - smooth(0.9, 1, u)) });

// ---------- Prendimiento: the road to Seville and the arrest ----------
export const GUARDS = 5;                  // “entre los cinco tricornios”
export const roadU = u => ({ walk: smooth(0.04, 0.42, u), guards: smooth(0.4, 0.55, u), led: smooth(0.56, 0.86, u), out: smooth(0.93, 1, u) });

// ---------- the romance's form: eight syllables, assonance in ó-o on the even lines ----------
// Lorca, Romancero gitano (Madrid: Revista de Occidente, 1928), pp. 79–82:
// https://es.wikisource.org/wiki/Prendimiento_de_Antoñito_el_Camborio_en_el_camino_a_Sevilla (the 1928 edition, page images;
// its transcription's “fué”, “legitimo”, “monto”, “Ya las nueve” set here as fue, legítimo, monte, Y a las nueve)
export const ROMANCE = [
  "Antonio Torres Heredia,", "hijo y nieto de Camborios,", "con una vara de mimbre", "va a Sevilla a ver los toros.",
  "Moreno de verde luna", "anda despacio y garboso.", "Sus empavonados bucles", "le brillan entre los ojos.",
  "A la mitad del camino", "cortó limones redondos,", "y los fue tirando al agua", "hasta que la puso de oro.",
  "Y a la mitad del camino,", "bajo las ramas de un olmo,", "guardia civil caminera", "lo llevó codo con codo.",
  '',
  "El día se va despacio,", "la tarde colgada a un hombro,", "dando una larga torera", "sobre el mar y los arroyos.",
  "Las aceitunas aguardan", "la noche de Capricornio,", "y una corta brisa, ecuestre,", "salta los montes de plomo.",
  "Antonio Torres Heredia,", "hijo y nieto de Camborios,", "viene sin vara de mimbre", "entre los cinco tricornios.",
  '',
  "—Antonio, ¿quién eres tú?", "Si te llamaras Camborio,", "hubieras hecho una fuente", "de sangre con cinco chorros.",
  "Ni tú eres hijo de nadie,", "ni legítimo Camborio.", "¡Se acabaron los gitanos", "que iban por el monte solos!",
  "Están los viejos cuchillos", "tiritando bajo el polvo.",
  '',
  "A las nueve de la noche", "lo llevan al calabozo,", "mientras los guardias civiles", "beben limonada todos.",
  "Y a las nueve de la noche", "le cierran el calabozo,", "mientras el cielo reluce", "como la grupa de un potro.",
];
// the first line counted: An-to-nio-To-rres-He-re-dia, stress on the 7th; the second with sinalefa (hi-jo y-nie-to …)
export const OCTO = { syl: ["An", 'to', 'nio', "To", 'rres', "He", 're', 'dia'], stress: 7 };
export const OCTO2 = { syl: ['hi', "jo y", 'nie', 'to', 'de', "Cam", 'bo', 'rios'], stress: 7 };
export const ASSONANCE = 'ó-o';
// the even lines of the first 16 (0-based indices into ROMANCE): their last words carry the assonance
export const EVEN = [1, 3, 5, 7, 9, 11, 13, 15];
export const meterU = u => ({ count: smooth(0.04, 0.4, u) * 8, ties: smooth(0.45, 0.85, u), out: smooth(0.94, 1, u) });

// ---------- Neruda's city ----------
export const SHOPS = 7;                   // a street of shop fronts, as the poem's catalogue of tailor shops, cinemas, barbers
export const cityU = u => ({ walk: smooth(0.04, 0.84, u), out: smooth(0.92, 1, u) });
export const ANAPHORA = 5;                // a column of repeated openings, the poem's “Sucede que …” (Atlas's count for the figure)

// ---------- Guillén and Morejón ----------
// Morejón's speaker climbs through Cuba's history: the crossing, slavery, flight, the wars of independence, the Revolution
export const STEPS = ["la travesía", 'slavery', "la fuga (cimarrona)", "las guerras de independencia", "la Revolución"];
export const abuelosU = u => ({ meet: smooth(0.04, 0.4, u) * (1 - smooth(0.9, 1, u)), climb: smooth(0.3, 0.86, u) * STEPS.length, out: smooth(0.93, 1, u) });

// ---------- Julia de Burgos: the poet and her public double ----------
export const mirrorU = u => ({ step: smooth(0.1, 0.5, u) * (1 - smooth(0.82, 0.98, u)) });

// ---------- Storni: the tear and its weight ----------
// Irremediablemente… (Buenos Aires, 1919), pp. 63–64: https://es.wikisource.org/wiki/Peso_ancestral (page scans, Página:Irremediablemente... (1919).pdf/71–72)
export const PESO = [
  "Tú me dijiste: no lloró mi padre;", "Tú me dijiste: no lloró mi abuelo;", "No han llorado los hombres de mi raza,", "Eran de acero.",
  '',
  "Así diciendo te brotó una lágrima", "Y me cayó en la boca... más veneno", "Yo no he bebido nunca en otro vaso", "Así pequeño.",
  '',
  "Débil mujer, pobre mujer que entiende,", "Dolor de siglos conocí al beberlo:", "Oh, el alma mía soportar no puede", "Todo su peso.",
];
export const ENDECA = { syl: ["Tú", 'me', 'di', 'jis', 'te:', 'no', 'llo', 'ró', 'mi', 'pa', 'dre'], stress: [8, 10] };
export const QUEBRADO = { syl: ['E', 'ran', "de a", 'ce', 'ro'], stress: [4] };
export const STANZAS = 3, ANCESTORS = 3;   // three quatrains (11, 11, 11, 5); father, grandfather, “los hombres de mi raza”
export const tearU = u => ({ fall: smooth(0.12, 0.42, u), weigh: smooth(0.48, 0.8, u), out: smooth(0.93, 1, u) });

// ---------- explaining a text: details → period and author → theme ----------
export const CLUES = 3;
export const explainU = u => ({ go: smooth(0.04, 0.5, u) * CLUES, period: smooth(0.52, 0.64, u), theme: smooth(0.66, 0.8, u), out: smooth(0.93, 1, u) });

// ---------- the exam (CED effective Fall 2023, Exam Overview p. 175; 2025 scoring guidelines) ----------
export const EXAM = { q1Min: 15, q1Pct: 7.5, q1Pts: 6, q3Min: 35, q3Pct: 17.5, q3Pts: 10 };
