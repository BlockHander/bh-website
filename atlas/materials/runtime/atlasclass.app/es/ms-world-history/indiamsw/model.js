// Ancient India (World History 6–7, chapter 5): every date, place and number the pages, plates, readouts and figure
// use, and the clock of each scene. Pure functions of the clock (seconds); every loop closes on its scene's run.
// Sources: Britannica (the Indus civilization, its mature phase c. 2600–1900 BCE; Mohenjo-daro and Harappa, grid
// streets, baked brick, covered drains, the Great Bath, an undeciphered script of about 400 signs; excavated from the
// 1920s; the monsoon, June to September; Mount Everest 8,849 m (the 2020 survey); Indo-Aryan migration c. 1500 BCE, the
// Vedas in Sanskrit, the Rig Veda the oldest; the four varnas; Hindu beliefs: Brahman, karma, dharma, samsara, moksha;
// the Buddha, his dates uncertain, the 5th century BCE by many scholars, the Four Noble Truths and the Eightfold Path;
// the Maurya Empire founded by Chandragupta c. 321 BCE, ended c. 185 BCE; Ashoka, r. c. 268–232 BCE, the Kalinga war
// c. 261 BCE, with 100,000 killed by his own Rock Edict XIII; the Gupta Empire c. 320–550 CE; Aryabhata, born 476 CE,
// whose Aryabhatiya is dated 499 CE; Brahmagupta's rules for zero, 628 CE). India's constitution abolished
// untouchability (Article 17, in force 1950). Outlines are schematic.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const bce = y => `${Math.abs(Math.round(y))} ${y < 0 ? 'BCE' : 'CE'}`;
export const k = x => Math.round(x).toLocaleString('en-US');
const stepOf = (steps, u) => { let s = steps[0][1]; for (const [a, t] of steps) if (u >= a) s = t; return s; };
export function inPoly(poly, lon, lat) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  return c;
}
const dist = (lon, lat, p) => Math.hypot((lon - p[0]) * Math.cos(lat * Math.PI / 180), lat - p[1]);

// ---------- the land: rivers, mountains, places ([lon, lat]) ----------
export const INDUS = [[81.5, 31.0], [79.0, 32.5], [77.6, 34.2], [75.5, 35.5], [74.5, 35.8], [72.8, 34.0], [71.6, 33.0], [71.2, 31.0], [70.3, 28.5], [68.4, 27.5], [68.3, 25.4], [67.5, 24.0]];
export const GANGES = [[79.0, 31.0], [78.2, 29.9], [79.5, 27.4], [81.85, 25.43], [83.0, 25.3], [85.1, 25.6], [87.9, 24.8], [88.5, 23.5], [88.9, 22.0]];
export const HIMALAYA = [[71, 34.5], [72, 36.5], [75, 37], [80, 35.5], [85, 30], [88, 28.5], [92, 29], [96, 29.3], [96, 27.4], [92, 27.4], [88, 26.8], [85, 27.2], [81, 28.6], [78, 30.3], [74, 33]];
export const EVEREST = 8849;
export const PLACES = [
  { key: 'harappa', name: "Harappa", lon: 72.86, lat: 30.63, what: "una ciudad del valle del Indo" },
  { key: 'mohenjo', name: "Mohenjo-Daro", lon: 68.14, lat: 27.33, what: "una de las ciudades más grandes del valle del Indo" },
  { key: 'pataliputra', name: "Pataliputra", lon: 85.14, lat: 25.6, what: "la capital maurya (hoy Patna)" },
  { key: 'bodhgaya', name: "Bodh Gaya", lon: 84.99, lat: 24.7, what: "donde Buda alcanzó la iluminación" },
];
// the Indus civilization's reach, schematic
export const INDUS_LAND = [[66.5, 25], [68.5, 29.5], [71.5, 33.5], [74.5, 32.5], [77.5, 30], [75.5, 28], [72.5, 24.5], [73.0, 21], [70.5, 21.5], [68.5, 23.5]];
export const INDUS_AGE = { from: -2600, to: -1900, found: 1920 };

// ---------- 5.1 the monsoon: summer winds from the sea bring rain; winter winds from the land are dry ----------
export const MONSOON = { run: 16 };
export const monU = c => frac(c / MONSOON.run);
// +1 summer (from the southwest, wet), −1 winter (from the northeast, dry), easing between
export const wind = c => Math.cos(TAU * monU(c));
export const monStep = c => wind(c) > 0.3 ? "monzón de verano: vientos húmedos del mar (de junio a septiembre)" : wind(c) < -0.3 ? "invierno: vientos secos del interior" : "los vientos cambian";

// ---------- 5.2 a city of the Indus: a grid of streets, brick houses, covered drains ----------
export const CITY = { blocks: [5, 4], run: 10 };
export const flowU = c => frac(c / CITY.run);
export const MOHENJO_POP = 40000;     // a common estimate, "perhaps"
export const SCRIPT_SIGNS = 400;

// ---------- 5.3 Hindu beliefs: the cycle of rebirth ----------
export const SAMSARA = [[0, 'birth'], [0.25, "vida: acciones (karma)"], [0.5, 'death'], [0.75, "renacimiento, moldeado por el karma"]];
export const RING = { run: 12 };
export const ringU = c => frac(c / RING.run);
export const ringStep = c => stepOf(SAMSARA, ringU(c));
export const VEDIC = -1500;
export const VARNAS = [["Brahmanes", "sacerdotes y maestros"], ["Chatrias", "gobernantes y guerreros"], ["Vaisias", "agricultores, pastores y comerciantes"], ["Sudras", "trabajadores y sirvientes"]];
export const BELIEFS = [["Brahman", "el espíritu universal único detrás de todas las cosas"], ['dharma', "el deber de cada quien, la manera correcta de vivir"], ['karma', "toda acción tiene efectos, en esta vida o en la siguiente"], ['samsara', "el ciclo de nacimiento, muerte y renacimiento"], ['moksha', "liberación del ciclo, el alma unida con Brahman"]];
export const UNTOUCH_BAN = 1950;

// ---------- 5.4 Buddhism: the wheel of the teaching, eight spokes for the Eightfold Path ----------
export const PATH8 = ["visión correcta", "intención correcta", "habla correcta", "acción correcta", "modo de vida correcto", "esfuerzo correcto", "atención plena correcta", "concentración correcta"];
export const TRUTHS = ["La vida implica sufrimiento.", "El sufrimiento viene del deseo: querer que las cosas sean distintas de como son.", "El sufrimiento puede terminar.", "El camino para terminarlo es el Noble Óctuple Sendero."];
export const WHEEL = { run: 16 };
export const spoke = c => Math.min(PATH8.length - 1, Math.floor(frac(c / WHEEL.run) * PATH8.length));

// ---------- 5.5 the Maurya Empire grows from Magadha ----------
export const MAURYA = { from: -321, to: -185, run: 18 };
export const ASHOKA = { from: -268, to: -232, kalinga: -261, killed: 100000 };
export const SEED = [85.14, 25.6];
export const MAURYA_LAND = [[61, 30], [65, 35], [71, 36], [75, 34], [80, 30], [85, 28], [89, 27], [92, 25.5], [88.5, 21.5], [85.5, 19.5], [80.5, 16], [77, 14], [75, 13.2], [73.2, 16], [72, 21], [67, 24], [62, 25]];
export const KALINGA = [[82, 18], [87.5, 22.5], [86, 22.8], [83, 21.5], [81.5, 19.5]];
export const EDICTS = [[83.28, 27.47, "Pilar de Lumbini"], [83.02, 25.38, "Pilar de Sarnath"], [70.5, 21.5, "Roca de Girnar"], [65.7, 31.6, "Roca de Kandahar"], [85.84, 20.19, "Roca de Dhauli"], [77.74, 23.48, "Sanchi"]];
export const mauryaU = c => frac(c / MAURYA.run);
export const mauryaYear = c => MAURYA.from + (MAURYA.to - MAURYA.from) * clamp01((mauryaU(c) - 0.04) / 0.8);
// the year a tile joins the empire: spreading out from Magadha, Kalinga last
export const joinYear = (lon, lat) => inPoly(KALINGA, lon, lat) ? ASHOKA.kalinga : MAURYA.from + 50 * clamp01(dist(lon, lat, SEED) / 18);
export const inMaurya = (lon, lat) => inPoly(MAURYA_LAND, lon, lat);
export const mauryaOn = (lon, lat, c) => smooth(0, 3, mauryaYear(c) - joinYear(lon, lat)) * (1 - smooth(0.92, 0.99, mauryaU(c)));
export const rulerAt = y => y < ASHOKA.from ? (y < -297 ? "Chandragupta Maurya" : "Bindusara") : y < ASHOKA.to ? "Asoka" : "reyes mauryas posteriores";

// ---------- 5.6 the Gupta age: place value with a zero ----------
export const GUPTA = { from: 320, to: 550 }, ARYABHATA = { born: 476, book: 499 }, BRAHMAGUPTA = 628;
export const NUMBERS = [205, 340, 107, 1009];
export const NUM = { run: 16 };
export const numNow = c => NUMBERS[Math.min(NUMBERS.length - 1, Math.floor(frac(c / NUM.run) * NUMBERS.length))];
export const digits = n => String(n).padStart(4, '0').split('').map(Number);
