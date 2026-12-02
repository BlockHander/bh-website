// El siglo XVI: every number the pages quote and the figures draw, and each scene's clock. Each scene reads one clock
// (seconds); with reduced motion each holds its own still moment (STILL), chosen to show the idea.
// Sources: the exam facts are the CED's (effective Fall 2023, Exam Overview p. 175); the texts are cited in pages.js.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, frame: 18, bull: 24, hunger: 20, summit: 18, lake: 24, omens: 24, sonnet: 24, venus: 20 };
export const STILL = { map: 17, frame: 12, bull: 5.5, hunger: 17.5, summit: 14, lake: 19, omens: 21, sonnet: 20, venus: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- the exam (CED, Exam Overview) ----------
export const EXAM = { mcq: 65, listen: 15, read: 50, frq: 4, saq: 7.5, essay: 17.5 };   // questions; FRQ weights in %

// ---------- the opener: the century on the Atlantic map, and its timeline ----------
// [lon, lat]: Seville (the Casa de Contratación, 1503), Cuba (Cortés sails, February 1519), Veracruz (founded 1519),
// Tenochtitlan (entered 8 November 1519; fell 13 August 1521)
export const ROUTE = [[-6.0, 37.4], [-15.5, 28.1], [-60, 18], [-79.9, 22.4], [-87, 21.5], [-96.1, 19.2], [-99.1, 19.4]];
export const PLACES = [
  { name: "Sevilla", lon: -6.0, lat: 37.4 }, { name: "Salamanca", lon: -5.66, lat: 40.96 },
  { name: "Toledo", lon: -4.02, lat: 39.86 }, { name: "Veracruz", lon: -96.1, lat: 19.2 }, { name: "Tenochtitlan", lon: -99.1, lat: 19.4 },
];
export const TIME = { from: 1490, to: 1580, step: 10 };
// the century's dates, each verified: Granada and Columbus 1492; Cortés's landing 1519, the city's fall 1521; the second
// letter, dated Segura de la Frontera, 30 October 1520; Boscán and Garcilaso take up the Italian line after Navagero's
// advice in Granada, 1526; Garcilaso dies at Nice, October 1536; their poems printed together, Barcelona 1543; Lazarillo,
// three editions (Burgos, Alcalá, Antwerp), 1554; banned by the Index of 1559; Sahagún's Book XII, the Nahua account, 1577
export const EVENTS = [
  { y: 1492, what: "Granada; Columbus", pal: 'dark' }, { y: 1519, to: 1521, what: "penaklukan Mexico", pal: 'red' },
  { y: 1520, what: "Cortés, surat kedua", pal: 'red' }, { y: 1526, what: "baris Itali tiba di Sepanyol", pal: 'blue' },
  { y: 1536, what: "Garcilaso meninggal", pal: 'blue' }, { y: 1543, what: "Garcilaso dicetak", pal: 'blue' },
  { y: 1554, what: "Lazarillo de Tormes", pal: 'red' }, { y: 1559, what: "Index mengharamkannya", pal: 'dark' },
  { y: 1577, what: "Sahagún, Buku XII", pal: 'dark' },
];
export const mapU = u => ({ sail: smooth(0.06, 0.55, u), year: 1490 + 90 * smooth(0.04, 0.9, u), out: smooth(0.94, 1, u) });

// ---------- Lazarillo: the frame. The adult Lázaro writes to "Vuestra Merced", who asked about "el caso" ----------
// the tratados and their masters (the CED requires 1, 2, 3 and 7)
export const MASTERS = [
  { t: 1, who: "un ciego", where: "Salamanca → Escalona" }, { t: 2, who: "un clérigo", where: "Maqueda" },
  { t: 3, who: "un escudero", where: "Toledo" }, { t: 4, who: "un fraile de la Merced", where: "Toledo" },
  { t: 5, who: "un buldero", where: "La Sagra" }, { t: 6, who: "un capellán", where: "Toledo" },
  { t: 7, who: "un alguacil; pregonero", where: "Toledo" },
];
export const REQUIRED = [1, 2, 3, 7];
export const frameU = u => ({ walk: smooth(0.04, 0.78, u) * MASTERS.length, letter: smooth(0.8, 0.9, u), out: smooth(0.95, 1, u) });
export const BORN_AGE = 8;   // "siendo yo niño de ocho años" his father is arrested

// ---------- Tratado 1: the stone bull, the jar, the post ----------
// three blows, in order: the bull (the blind man's lesson), the jar (his revenge), the post (Lázaro's)
export const BLOWS = [
  { key: 'toro', who: "el ciego", to: "Lázaro", words: "diome una gran calabazada en el diablo del toro" },
  { key: 'jarro', who: "el ciego", to: "Lázaro", words: "aquel dulce y amargo jarro" },
  { key: 'poste', who: "Lázaro", to: "el ciego", words: "¿Cómo, y olistes la longaniza y no el poste?" },
];
export const bullU = u => ({ step: Math.min(Math.floor(u * 3), 2), k: frac(u * 3), hit: smooth(0.42, 0.5, frac(u * 3)) * (1 - smooth(0.72, 0.9, frac(u * 3))) });

// ---------- Tratados 2–3: hunger and honra ----------
export const ONION_DAYS = 4;    // "una para cada cuatro días"
export const SQUIRE_DAYS = 8;   // "en ocho días maldito el bocado que comió"
export const hungerU = u => ({ bread: smooth(0.04, 0.3, u), squire: smooth(0.4, 0.62, u), cape: smooth(0.62, 0.86, u), out: smooth(0.94, 1, u) });

// ---------- Tratado 7: the summit of good fortune, as he tells it and as we read it ----------
// x: the seven tratados; his fortune as he tells it (rising to "la cumbre"), and his honour as the reader judges it
// (falling to a husband who silences gossip about his wife and the archpriest). A picture of the irony, not a measurement.
export const TOLD = [1, 1.2, 0.8, 1.6, 2.2, 3.0, 4.6];
export const JUDGED = [3.2, 3.0, 2.9, 2.6, 2.2, 1.7, 0.5];
export const summitU = u => ({ told: smooth(0.04, 0.42, u), judged: smooth(0.46, 0.84, u), out: smooth(0.94, 1, u) });

// ---------- Cortés: Tenochtitlan in the salt lake (second letter, 1520) ----------
// source (market = Tlatelolco, "dos veces la ciudad de Salamanca", "arriba de sesenta mil ánimas"): https://sourcebooks.web.fordham.edu/mod/1520cortes.asp
export const CITY = { leagues: 2, entries: 4, souls: 60000, salamancas: 2 };   // "dos leguas", "cuatro entradas", "arriba de sesenta mil ánimas", "dos veces la ciudad de Salamanca"
// four causeways, drawn at even bearings (degrees, 0 = east): a picture of "cuatro entradas", not the city's survey
export const CAUSEWAYS = [100, 190, 260, 300];
// the market's goods, in his order: the enumeración the page marks
export const GOODS = ['oro', 'plata', 'plomo', 'latón', 'cobre', 'estaño', 'piedras', 'huesos', 'conchas', 'caracoles', 'plumas'];
export const MARKET_TOKENS = 120;   // ponytail: the 60,000 drawn as 120 tokens, one per 500 souls
export const lakeU = u => ({ ways: smooth(0.04, 0.3, u), canoes: u, goods: smooth(0.4, 0.8, u) * GOODS.length, out: smooth(0.94, 1, u) });

// ---------- Visión de los vencidos: the eight omens (Sahagún, Book XII, ch. 1), and the fallen city ----------
// source: León-Portilla, Visión de los vencidos, ch. 1 (https://www.memoriapoliticademexico.org/Textos/1Independencia/Imag/Leon_Portilla-La_Vision_de_los_Vencidos.pdf)
export const OMENS = [
  "lidah api di langit malam, selama setahun",
  "kuil Huitzilopochtli terbakar, dan air memberi makan api",
  "sebuah kuil disambar petir, tanpa guruh",
  "api menjalar merentasi langit pada siang hari, dalam tiga bahagian",
  "tasik bergelora ditiup angin dan membanjiri rumah",
  "seorang perempuan menangis pada waktu malam untuk anak-anaknya",
  "seekor burung dengan cermin di kepalanya, dan di dalamnya, lelaki yang datang",
  "manusia dengan dua kepala pada satu badan muncul, kemudian lenyap",
];
export const omensU = u => ({ lit: smooth(0.04, 0.6, u) * OMENS.length, fall: smooth(0.66, 0.86, u), out: smooth(0.95, 1, u) });

// ---------- Garcilaso, Soneto XXIII: the sonnet's shape ----------
export const SONNET = { lines: 14, syl: 11, stanzas: [4, 4, 3, 3], scheme: 'ABBAABBACDEDCE' };
export const STRESS = [6, 10];   // line 1, "En tanto que de rosa y azucena": en-tan-to-que-de-RO-sa y a-zu-CE-na (sinalefa "sa y")
export const sonnetU = u => ({ count: smooth(0.04, 0.3, u) * SONNET.syl, rhyme: smooth(0.34, 0.7, u), snow: smooth(0.74, 0.9, u), out: smooth(0.95, 1, u) });

// ---------- text and art: Botticelli, El nacimiento de Venus (c. 1484–86), beside the sonnet ----------
export const VENUS = { year: '1484–1486', medium: "temple sobre lienzo", where: "Galleria degli Uffizi, Florencia" };
export const SHARED = [{ text: "el cabello… el viento mueve", art: "Céfiro sopla el cabello dorado" }, { text: "de rosa y azucena", art: "rosas que caen; la piel blanca" }, { text: "vuestra alegre primavera", art: "la Hora de la primavera" }];
export const venusU = u => ({ link: smooth(0.1, 0.7, u) * SHARED.length, out: smooth(0.94, 1, u) });
