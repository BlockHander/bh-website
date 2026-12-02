// Mesopotamia (World History 6–7, chapter 2): every date, place and number the pages, plates, readouts and figure use,
// and the clock of each scene. Pure functions of the clock (seconds); every loop closes on its scene's run.
// Sources: Britannica (Mesopotamia; Sumer; Uruk, its wall about 9 km; the ziggurat of Ur, built under Ur-Nammu in the
// 2000s BCE, base about 64 × 46 m; cuneiform, first used at Uruk c. 3200 BCE for records of goods; the wheel in
// Mesopotamia c. 3500 BCE; Sargon of Akkad, r. c. 2334–2279 BCE, the dates traditional; Hammurabi, r. c. 1792–1750 BCE;
// the stele, found at Susa in 1901, now in the Louvre; Nineveh sacked 612 BCE; Nebuchadnezzar II, r. 605–562 BCE;
// Cyrus takes Babylon 539 BCE; the Phoenician alphabet of 22 consonants, from about 1050 BCE). Laws quoted from
// L. W. King's translation of the Code of Hammurabi (1915, public domain). Empire outlines are schematic.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
const stepOf = (steps, u) => { let s = steps[0][1]; for (const [a, t] of steps) if (u >= a) s = t; return s; };
export const bce = y => `${Math.abs(y)} ${y < 0 ? 'BCE' : 'CE'}`;

// ---------- the land: the two rivers, the Fertile Crescent, the cities ([lon, lat]) ----------
export const TIGRIS = [[39.6, 38.4], [40.6, 37.9], [42.4, 37.2], [43.1, 36.3], [43.8, 35.0], [44.4, 33.3], [45.8, 32.5], [46.9, 31.3], [47.4, 31.0], [47.9, 30.4], [48.5, 29.9]];
export const EUPHRATES = [[38.6, 39.0], [38.3, 37.8], [38.1, 36.7], [39.0, 35.95], [40.7, 34.5], [42.0, 34.3], [43.3, 33.4], [44.4, 32.5], [45.3, 31.8], [46.0, 31.0], [47.4, 31.0]];
export const CRESCENT = [[48.6, 29.4], [47.4, 33], [45.3, 35.3], [44.2, 37.6], [40, 37.6], [36.6, 37.3], [35.9, 35], [35.1, 33], [34.3, 31], [35.3, 30.6], [36.2, 32.4], [38.6, 35], [41, 35.3], [43.4, 33.2], [45.8, 30.6], [47.6, 29.4]];
export const CITIES = [
  { key: 'uruk', name: "Uruk", lon: 45.64, lat: 31.32, what: "uma das primeiras cidades; o cuneiforme foi encontrado aqui pela primeira vez" },
  { key: 'ur', name: "Ur", lon: 46.10, lat: 30.96, what: "uma cidade-estado suméria com um grande zigurate" },
  { key: 'babylon', name: "Babilônia", lon: 44.42, lat: 32.54, what: "a capital de Hamurabi, mais tarde a de Nabucodonosor" },
  { key: 'nineveh', name: "Nínive", lon: 43.15, lat: 36.36, what: "a capital assíria, saqueada em 612 BCE" },
];

// ---------- 2.4, 2.6 the empires, in turn: each shown for an equal share of the run ----------
export const EMPIRES = [
  { key: 'sumer', name: "as cidades-estado da Suméria", from: -3500, to: -2334, poly: [[44.4, 32.6], [45.6, 32.3], [46.8, 31.4], [48.0, 30.2], [46.8, 29.9], [45.4, 30.6], [44.2, 31.6]] },
  { key: 'akkad', name: "o Império Acádio (Sargão)", from: -2334, to: -2154, poly: [[37.5, 36.5], [41, 37.5], [44.5, 37.3], [47.5, 34], [49.5, 31], [48, 29.6], [45, 30.3], [41.5, 33.3], [38.5, 34.5]] },
  { key: 'babylon', name: "a Babilônia sob Hamurabi", from: -1792, to: -1750, poly: [[40.5, 35.2], [43.5, 36.7], [45.5, 35.2], [47.5, 32.2], [48.2, 30.3], [46.5, 29.9], [44, 31], [41.5, 33.3], [40.2, 34.4]] },
  { key: 'assyria', name: "o Império Assírio", from: -911, to: -609, poly: [[31.2, 31.6], [34.5, 36.5], [38, 38], [43, 38.2], [46.5, 37.3], [48.6, 34.5], [49, 31.5], [47.8, 29.6], [44, 31], [39, 31.3], [35.5, 29.5], [33.5, 26], [32.2, 25.6], [30.6, 29.5], [29.8, 31.2]] },
  { key: 'neobab', name: "o Novo Império Babilônico (Nabucodonosor II)", from: -626, to: -539, poly: [[35.5, 36.6], [39.5, 37.3], [43, 36.5], [46, 34], [48, 31.5], [48.2, 29.8], [45, 29.8], [40.5, 31], [36.5, 29.5], [34.5, 29.6], [34.2, 31.3], [35.3, 33.5]] },
];
export const EMP = { run: 25 };
export const empU = c => frac(c / EMP.run);
export const empIndex = c => Math.min(EMPIRES.length - 1, Math.floor(empU(c) * EMPIRES.length));
// how much of empire i shows at the clock: rises in its share, falls before the next
export const empOn = (i, c) => { const u = empU(c) * EMPIRES.length - i; return smooth(0, 0.18, u) * (1 - smooth(0.82, 1, u)); };

// ---------- 2.1 irrigation: a year on the river (the flood comes in spring, as the snow melts in the mountains) ----------
export const YEAR = { run: 16 };
export const yearU = c => frac(c / YEAR.run);
export const YEAR_STEPS = [[0, "primavera: o rio transborda"], [0.22, "a cheia deixa lodo"], [0.38, "os canais levam água aos campos"], [0.7, "o cereal amadurece"], [0.86, 'harvest']];
export const yearStep = c => stepOf(YEAR_STEPS, yearU(c));
export const flood = c => { const u = yearU(c); return smooth(0, 0.1, u) * (1 - smooth(0.16, 0.3, u)); };
export const water = c => { const u = yearU(c); return smooth(0.36, 0.44, u) * (1 - smooth(0.78, 0.86, u)); };
export const grain = c => { const u = yearU(c); return smooth(0.4, 0.8, u) * (1 - smooth(0.88, 0.96, u)); };
export const silt = c => smooth(0.12, 0.3, yearU(c)) * (1 - smooth(0.92, 1, yearU(c)));

// ---------- 2.2 a Sumerian city ----------
export const URUK_WALL = 9;             // km, about
export const ZIG = { tiers: 3, base: [64, 46] };   // the ziggurat of Ur: three levels, base about 64 × 46 m
export const CLASSES = [
  ["rei, sacerdotes e nobres", "governavam, dirigiam o culto e possuíam grande parte das terras"],
  ["comerciantes e artesãos", "comerciavam e fabricavam mercadorias: potes, tecidos, ferramentas, joias"],
  ["agricultores e trabalhadores", "a maioria das pessoas: trabalhava nos campos e cavava os canais"],
  ["pessoas escravizadas", "muitas vezes prisioneiros de guerra ou pessoas endividadas"],
];
export const CITY = { run: 12, walkers: 4 };
export const cityU = c => frac(c / CITY.run);

// ---------- 2.3 writing: a scribe presses wedges into a clay tablet, row by row ----------
export const TABLET = { rows: 4, per: 7, run: 14 };
export const WEDGES = TABLET.rows * TABLET.per;
export const tabU = c => frac(c / TABLET.run);
export const pressed = c => Math.floor(WEDGES * clamp01(tabU(c) / 0.8) + 1e-9) * (tabU(c) < 0.94 ? 1 : 0);
export const WRITING = -3200, WHEEL = -3500;
export const INVENTIONS = [["a roda", "carroças e o torno de oleiro, por volta de 3500 BCE"], ["o arado", "puxado por bois, para revolver a terra"], ["o barco a vela", "para comerciar ao longo dos rios e do golfo"],
  ["contagem em grupos de 60", "ainda usada nos 60 minutos de uma hora e nos 360 graus de um círculo"], ['cuneiform', "escrita com cunhas na argila, por volta de 3200 BCE"]];
export const CART = { run: 8, span: 3.2, r: 0.32 };
export const cartX = c => sweep(c, -CART.span / 2, CART.span / 2, CART.run);

// ---------- 2.5 Hammurabi's code: the stele, law by law ----------
export const HAMMURABI = { from: -1792, to: -1750, laws: 282, found: 1901 };
export const LAWS = [
  { n: 196, text: "Se um homem arrancar o olho de outro homem, o olho dele será arrancado." },
  { n: 197, text: "Se quebrar o osso de outro homem, o osso dele será quebrado." },
  { n: 198, text: "Se arrancar o olho de um homem liberto, ou quebrar o osso de um homem liberto, pagará uma mina de ouro." },
  { n: 199, text: "Se arrancar o olho do escravo de um homem, ou quebrar o osso do escravo de um homem, pagará metade do seu valor." },
];
export const STELE = { lines: 14, run: 16 };
export const steleU = c => frac(c / STELE.run);
export const lawNow = c => LAWS[Math.min(LAWS.length - 1, Math.floor(steleU(c) * LAWS.length))];

// ---------- 2.6 later empires and the Phoenicians ----------
export const SARGON = { from: -2334, to: -2279 };
export const NINEVEH = -612, NEBU = { from: -605, to: -562 }, CYRUS = -539, ALPHABET = { y: -1050, letters: 22 };
