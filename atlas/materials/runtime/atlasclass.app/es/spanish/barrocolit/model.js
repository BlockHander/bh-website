// El siglo XVII: every number and line the pages quote and the figures draw, and each scene's clock. Dates are first
// publication (or, for poems printed after their poet's death, when they were written, as noted). Each scene reads one
// clock (seconds); with reduced motion each holds its own still moment (STILL), chosen to show the idea.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 20, sonnets: 18, gongora: 20, quevedo: 20, sorjuana: 16, books: 18, molinos: 18, marcos: 18, muerte: 16, burlador: 20, ensayo: 16 };
export const STILL = { map: 15, sonnets: 14, gongora: 17, quevedo: 17.5, sorjuana: 11, books: 14, molinos: 9, marcos: 14, muerte: 13, burlador: 15, ensayo: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- the opener: the century on a timeline, Spain and New Spain on the map ----------
export const SPAN = [1580, 1700];
// the unit's works, in the order they appeared (Garcilaso, from Unit 2, for the comparison)
export const WORKS = [
  { y: 1582, who: "Góngora", what: "Soneto CLXVI" },
  { y: 1605, who: "Cervantes", what: "Don Quijote, primera parte" },
  { y: 1613, who: "Quevedo", what: "Salmo XVII (Heráclito cristiano)" },
  { y: 1615, who: "Cervantes", what: "Don Quijote, segunda parte" },
  { y: 1630, who: "Tirso de Molina", what: "El burlador de Sevilla" },
  { y: 1689, who: 'Sor Juana', what: "Redondillas (Inundación castálida)" },
];
export const QUEVEDO_PRINTED = 1648;   // El Parnaso español, after his death in 1645
export const PLACES = [
  { name: "Madrid", lon: -3.70, lat: 40.42, what: "la corte desde 1561 (1601–1606 en Valladolid)" },
  { name: "Sevilla", lon: -5.99, lat: 37.39, what: "el puerto de las Indias; la ciudad de Don Juan" },
  { name: "Ciudad de México", lon: -99.13, lat: 19.43, what: "capital de la Nueva España; el convento de Sor Juana" },
];
// the treasure fleet's route (a sketch): Sevilla down the Guadalquivir, the Canaries, the Caribbean, Veracruz
export const FLOTA = [[-6.0, 37.4], [-6.4, 36.8], [-15.5, 28.1], [-40, 20], [-61.5, 15.5], [-80, 20.5], [-96.1, 19.2]];
export const mapU = u => ({ spain: smooth(0.02, 0.16, u), nueva: smooth(0.16, 0.3, u), fleet: smooth(0.3, 0.72, u), works: smooth(0.1, 0.85, u), out: smooth(0.94, 1, u) });
export const DESENGANO_YEARS = [1588, 1640, 1643];   // the Armada; Portugal and Catalonia revolt; Rocroi

// ---------- Garcilaso XXIII against Góngora CLXVI ----------
// Garcilaso, Soneto XXIII (written before 1536, printed 1543): https://es.wikisource.org/wiki/En_tanto_que_de_rosa_y_azucena
export const GARCILASO = [
  "En tanto que de rosa y azucena", "se muestra la color en vuestro gesto,", "y que vuestro mirar ardiente, honesto,", "enciende el corazón y lo refrena,",
  "y en tanto que el cabello, que en la vena", "del oro se escogió, con vuelo presto,", "por el hermoso cuello blanco, enhiesto,", "el viento mueve, esparce y desordena;",
  "coged de vuestra alegre primavera", "el dulce fruto, antes que el tiempo airado", "cubra de nieve la hermosa cumbre.",
  "Marchitará la rosa el viento helado,", "todo lo mudará la edad ligera,", "por no hacer mudanza en su costumbre.",
];
// Góngora, Soneto CLXVI (1582): https://es.wikisource.org/wiki/Mientras_por_competir_con_tu_cabello
export const GONGORA = [
  "Mientras por competir con tu cabello", "oro bruñido al sol relumbra en vano;", "mientras con menosprecio en medio el llano", "mira tu blanca frente el lilio bello;",
  "mientras a cada labio, por cogello,", "siguen más ojos que al clavel temprano,", "y mientras triunfa con desdén lozano", "del luciente cristal tu gentil cuello;",
  "goza cuello, cabello, labio, y frente,", "antes que lo que fue en tu edad dorada", "oro, lilio, clavel, cristal luciente,",
  "no solo en plata o víola troncada", "se vuelva, mas tú y ello juntamente", "en tierra, en humo, en polvo, en sombra, en nada.",
];
export const SONNET = [4, 4, 3, 3];
export const RHYME = { garcilaso: "ABBA ABBA CDE DCE", gongora: "ABBA ABBA CDC DCD" };
export const rhymeOf = scheme => scheme.replace(/ /g, '').split('');
export const sonnetsU = u => ({ g: smooth(0.04, 0.3, u), o: smooth(0.3, 0.56, u), end: smooth(0.6, 0.84, u), out: smooth(0.94, 1, u) });

// the correlation: four parts of the lady, each beating one precious thing; then all five words of the last line
export const PAIRS = [
  { her: 'cabello', thing: 'oro', line: 0 }, { her: 'frente', thing: 'lilio', line: 3 },
  { her: 'labio', thing: 'clavel', line: 4 }, { her: 'cuello', thing: 'cristal', line: 7 },
];
export const NADA = ['tierra', 'humo', 'polvo', 'sombra', 'nada'];
export const gongoraU = u => ({ pairs: smooth(0.03, 0.4, u) * PAIRS.length, fall: smooth(0.46, 0.86, u) * NADA.length, out: smooth(0.94, 1, u) });
// the last line as an endecasílabo: eleven metrical syllables (sinalefas joined), stressed on the even ones
export const LAST_SYL = ['en', 'tie', 'rraen', 'hu', 'moen', 'pol', 'voen', 'som', 'braen', 'na', 'da'];
export const LAST_STRESS = [2, 4, 6, 8, 10];

// ---------- Quevedo, Salmo XVII ----------
// Heráclito cristiano (1613), printed in El Parnaso español (1648): https://es.wikisource.org/wiki/Miré_los_muros_de_la_patria_mía
// (wikisource prints "ví"; accents modernized to "vi" as in current editions)
export const QUEVEDO = [
  "Miré los muros de la patria mía,", "si un tiempo fuertes, ya desmoronados,", "de la carrera de la edad cansados,", "por quien caduca ya su valentía.",
  "Salime al campo, vi que el sol bebía", "los arroyos del hielo desatados,", "y del monte quejosos los ganados,", "que con sombras hurtó su luz al día.",
  "Entré en mi casa, vi que amancillada", "de anciana habitación era despojos;", "mi báculo más corvo y menos fuerte.",
  "Vencida de la edad sentí mi espada,", "y no hallé cosa en que poner los ojos", "que no fuese recuerdo de la muerte.",
];
// the walk inward: four stations, each a thing worn by time
export const STATIONS = [
  { key: 'muros', where: "los muros de la patria", sign: "“ya desmoronados”", line: 1 },
  { key: 'campo', where: "el campo", sign: "“el sol bebía / los arroyos”", line: 4 },
  { key: 'casa', where: "mi casa", sign: "“mi báculo más corvo y menos fuerte”", line: 10 },
  { key: 'espada', where: "mi espada", sign: "“Vencida de la edad”", line: 11 },
];
export const quevedoU = u => ({ walk: smooth(0.04, 0.78, u) * STATIONS.length, death: smooth(0.8, 0.9, u), out: smooth(0.95, 1, u) });

// ---------- Sor Juana, "Hombres necios que acusáis" ----------
// Inundación castálida (Madrid, 1689): https://es.wikisource.org/wiki/Redondillas (its "prentendida" corrected to "pretendida")
export const REDONDILLAS = 17;   // seventeen redondillas of four octosílabos, abba
export const SOR_OPEN = ["Hombres necios que acusáis", "a la mujer, sin razón,", "sin ver que sois la ocasión", "de lo mismo que culpáis;"];
export const SOR_TAIL = ["Opinión, ninguna gana,", "pues la que más se recata,", "si no os admite, es ingrata,", "y si os admite, es liviana."];
export const SOR_PAGA = ["¿O cuál es de más culpar,", "aunque cualquiera mal haga;", "la que peca por la paga", "o el que paga por pecar?"];
// line 1 counted: seven phonetic syllables (que_a joined by sinalefa), and one more because it ends on a stressed syllable
export const LINE1_SYL = ["Hom", 'bres', 'ne', 'cios', 'quea', 'cu', 'sáis', '+1'];
export const LINE1_STRESS = [1, 3, 7];
export const sorU = u => ({ count: smooth(0.04, 0.4, u) * LINE1_SYL.length, tip: smooth(0.42, 0.62, u), back: smooth(0.7, 0.86, u), out: smooth(0.94, 1, u) });

// ---------- Don Quijote I.1: the books ----------
export const QUIJOTE = { part1: 1605, part2: 1615, age: 50, sobrina: 20, ama: 40 };   // "Frisaba la edad … con los cincuenta años"
export const BOOKS = 12;   // books on the stack in the figure (a picture, not a count from the text)
export const RENAME = [
  { from: "rocín flaco", to: "Rocinante", days: 4 },
  { from: "Alonso Quijano (Quijada, Quesada o Quejana)", to: "don Quijote de la Mancha", days: 8 },
];
export const booksU = u => ({ read: smooth(0.04, 0.5, u) * BOOKS, mad: smooth(0.5, 0.62, u), arm: smooth(0.62, 0.84, u), out: smooth(0.94, 1, u) });

// ---------- Don Quijote I.8: the windmills ----------
export const MILLS = { seen: "“treinta o cuarenta”", shown: 5, legues: 2 };   // the giants' arms "de casi dos leguas"
export const ASPA_P = 6;   // seconds per turn of the sails; divides the run
export const molinosU = u => ({ see: smooth(0.04, 0.24, u), charge: smooth(0.3, 0.58, u), fall: smooth(0.58, 0.68, u), excuse: smooth(0.72, 0.86, u), out: smooth(0.94, 1, u) });

// ---------- Don Quijote I.9: who tells the story ----------
export const FRAMES = [
  { key: 'reader', who: "el lector", what: "tú, “desocupado lector”" },
  { key: 'segundo', who: "el segundo autor", what: "compra los papeles en el Alcaná de Toledo" },
  { key: 'morisco', who: "el morisco traductor", what: "traduce el árabe al castellano" },
  { key: 'cide', who: "Cide Hamete Benengeli", what: "“historiador arábigo”" },
  { key: 'story', who: "la historia", what: "don Quijote, Sancho, el vizcaíno" },
];
export const PRICE = { paper: "medio real", worth: "seis reales", fee: "dos arrobas de pasas y dos fanegas de trigo" };
export const marcosU = u => ({ open: smooth(0.04, 0.7, u) * FRAMES.length, out: smooth(0.93, 1, u) });

// ---------- Don Quijote II.74: the death ----------
export const muerteU = u => ({ fade: smooth(0.1, 0.5, u), pen: smooth(0.55, 0.8, u), out: smooth(0.94, 1, u) });

// ---------- El burlador de Sevilla ----------
export const BURLADOR = { printed: 1630, acts: 3 };
// Don Juan's four burlas, in order: where, whom, how
export const BURLAS = [
  { where: "Nápoles", whom: "la duquesa Isabela", how: "en la oscuridad, haciéndose pasar por su prometido, el duque Octavio", lon: 14.27, lat: 40.85 },
  { where: "Tarragona", whom: "Tisbea, una pescadora", how: "una promesa de matrimonio después de que ella lo salva del mar", lon: 1.25, lat: 41.12 },
  { where: "Sevilla", whom: "doña Ana de Ulloa", how: "con la capa del marqués de la Mota; mata a su padre, don Gonzalo", lon: -5.99, lat: 37.39 },
  { where: "Dos Hermanas", whom: "Aminta, una novia", how: "una promesa de matrimonio en su noche de bodas", lon: -5.92, lat: 37.28 },
];
export const burladorU = u => ({ burlas: smooth(0.03, 0.46, u) * BURLAS.length, dinner: smooth(0.5, 0.66, u), sink: smooth(0.7, 0.88, u), out: smooth(0.94, 1, u) });

// ---------- the exam essay: Analysis of a Single Text ----------
export const EXAM = { mcq: 65, listen: 15, read: 50, frq: 4, q3min: 35, q3pts: 10, q3pct: 17.5 };
export const ESSAY = [
  { key: 'rasgo', what: "una característica del Barroco", ex: "desengaño; el memento mori" },
  { key: 'contexto', what: "el contexto", ex: "la decadencia de España en los años 1600" },
  { key: 'recurso', what: "los recursos que transmiten ambos", ex: "enumeración, metáfora, hipérbaton" },
];
export const ensayoU = u => ({ go: smooth(0.04, 0.6, u) * ESSAY.length, thesis: smooth(0.64, 0.8, u), out: smooth(0.94, 1, u) });
