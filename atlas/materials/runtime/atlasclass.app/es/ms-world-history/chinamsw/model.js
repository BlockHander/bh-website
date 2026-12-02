// Ancient China (World History 6–7, chapter 6): every date and number the pages, plates, readouts and figure use,
// and the clock of each scene. Pure functions of the clock (seconds); every loop closes on its scene's run. Negative
// years are BCE. Sources (Britannica unless noted): Shang c. 1600–1046 BCE (1046 is the date most
// now use for the Zhou conquest; others are argued), oracle-bone writing; Zhou 1046–256 BCE and
// the Mandate of Heaven; the Warring States 475–221 BCE; Confucius 551–479 BCE; Qin unification 221 BCE, Shi Huangdi
// emperor 221–210 BCE, the dynasty's end 206 BCE, standard script, coins, weights and measures; the terracotta army
// (found 1974, some 8,000 figures estimated); Han 206 BCE–220 CE, Wudi r. 141–87 BCE, the imperial academy 124 BCE,
// Zhang Qian's mission from 138 BCE, Cai Lun's report on paper 105 CE; the Han census of 2 CE (about 59.6 million
// people). The Huang He about 5,460 km long, the Yangtze about 6,300 km. Dynasty borders are drawn as simple outlines,
// a schematic of where each ruled, not a survey.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const k = x => Math.round(x).toLocaleString('en-US');
// a year as the book writes it: BCE or CE, a comma only from 10,000 up
export const yr = y => `${Math.abs(Math.round(y))} ${y < 0 ? 'BCE' : 'CE'}`;
export const span = (a, b) => b < 0 ? `${-a}–${-b} a. C.` : a < 0 ? `${-a} a. C.–${b} d. C.` : `${a}–${b} d. C.`;

// ---------- the land ----------
export const RIVERS = {
  huang: { name: "Huang He (río Amarillo)", km: 5460, pts: [[96, 35], [101, 36], [104, 36.5], [106, 39], [108, 40.6], [111, 40.3], [111, 37], [110.5, 35], [113, 34.8], [116, 35.6], [118.9, 37.7]] },
  yangtze: { name: "Chang Jiang (río Yangtsé)", km: 6300, pts: [[91, 33.5], [97, 32], [99, 28], [101, 26.5], [104, 28.7], [107, 29.6], [111, 30.6], [114.3, 30.6], [117, 31], [121.5, 31.5]] },
};
export const BARRIERS = [["Himalaya", 86, 28.5], ["Meseta del Tíbet", 88, 33.5], ["Desierto de Taklamakán", 83, 39], ["Desierto de Gobi", 105, 43.5]];

// ---------- the dynasties: when, and roughly where (outlines in [lon, lat]) ----------
export const DYN = [
  { key: 'shang', name: "Shang", a: -1600, b: -1046, c: true, poly: [[110, 33], [118, 33], [119, 37.5], [114, 39], [110, 36.5]] },
  // the Zhou's last king fell in 256 BCE, but the warring states it had split into fought on until 221 BCE (b)
  { key: 'zhou', name: "Zhou", a: -1046, b: -221, end: -256, poly: [[104, 32], [111, 30], [121, 31], [122, 37], [118, 41], [111, 40.5], [104, 36.5]] },
  { key: 'qin', name: "Qin", a: -221, b: -206, poly: [[98, 36], [103.5, 30], [103, 24.5], [110, 21.5], [117, 23.5], [121, 28], [122, 32], [122, 39], [124, 41], [118, 42], [110, 41], [104, 38.5]] },
  { key: 'han', name: "Han", a: -206, b: 220, poly: [[93, 40.5], [94, 38], [100, 35.5], [98, 30], [102, 24], [106, 20.5], [108, 17], [110, 19.5], [117, 23.5], [121, 28], [122, 32], [122, 37], [126, 37], [128, 39.5], [124, 42], [118, 42], [110, 41.5], [104, 39.5], [99, 40.5]] },
];
// the Warring States (475–221 BCE) between the Zhou's real power and the Qin: the Zhou outline, broken up
export const WARRING = [-475, -221];
export const MAP = { run: 30, from: -1700, to: 220 };
export const mapU = c => frac(c / MAP.run);
export const yearOf = c => MAP.from + (MAP.to - MAP.from) * clamp01((mapU(c) - 0.04) / 0.8);
// the dynasty ruling in year y (the Qin from 221 BCE; the Zhou stays the name until then)
export const dynAt = y => DYN.find(d => y >= d.a && y < d.b) ?? (y < DYN[0].a ? null : DYN.at(-1));
export const dynName = y => { const d = dynAt(y); if (!d) return "antes de los Shang"; return d.key === 'zhou' && y >= WARRING[0] ? "los Reinos Combatientes" : d.name; };
export const fadeOut = c => 1 - smooth(0.93, 0.99, mapU(c));

// ---------- the Silk Road under the Han ----------
export const SILK = { run: 16, pts: [[108.9, 34.3], [103.8, 36.1], [100.5, 38.9], [94.7, 40.1], [89.2, 42.9], [82, 41.7], [76, 39.5], [71.5, 40], [67, 39.7], [62, 37.6]],
  east: ['horses', 'glass', "oro y plata", 'grapes'], west: ['silk', 'iron', 'lacquer', "papel (más tarde)"] };
export const silkU = c => frac(c / SILK.run);
export const CITIES = [["Chang’an (Xi’an)", 108.9, 34.3], ["Luoyang", 112.4, 34.6], ["Anyang", 114.4, 36.1], ["Dunhuang", 94.7, 40.1], ["Kashgar", 76, 39.5]];

// ---------- the dynastic cycle (6.2) ----------
export const CYCLE = [
  "Una nueva dinastía recibe el Mandato del Cielo",
  "Paz: se construyen canales, murallas y caminos",
  "Los gobernantes se debilitan; los funcionarios son corruptos; suben los impuestos",
  "Inundaciones, hambre y rebeliones: señales de que se perdió el Mandato",
  "Rebeldes o invasores derrocan a la dinastía",
];
export const CYCLE_SHORT = ["nueva dinastía,<br>nuevo Mandato", "paz y<br>construcción", "decadencia y<br>corrupción", "desastres<br>y rebeliones", 'overthrow'];
export const CYC = { run: 20 };
export const cycU = c => frac(c / CYC.run);
export const cycStep = c => Math.floor(cycU(c) * CYCLE.length) % CYCLE.length;

// ---------- Confucius's five relationships (6.3): [above, below, what the one above owes, what the one below owes] ----------
export const FIVE = [
  ['ruler', 'subject', 'kindness', 'loyalty'],
  ['father', 'son', 'kindness', 'respect'],
  ['husband', 'wife', 'goodness', 'obedience'],
  ["hermano mayor", "hermano menor", 'gentleness', 'respect'],
  ['friend', 'friend', 'trust', 'trust'],
];
export const CONFUCIUS = [-551, -479];
export const REL = { run: 10 };
export const relU = c => frac(c / REL.run);

// ---------- the Qin (6.4): the wall built section by section, the army, and one coin for all ----------
export const QIN = { unify: -221, emperor: [-221, -210], end: -206, run: 24, army: 8000, found: 1974 };
export const qinU = c => frac(c / QIN.run);
export const WALL_N = 10;                                            // sections of the wall in the figure
export const wallUp = (i, c) => smooth(0.04 + i * 0.06, 0.1 + i * 0.06, qinU(c)) * (1 - smooth(0.93, 0.99, qinU(c)));
export const secsUp = c => Array.from({ length: WALL_N }, (_, i) => wallUp(i, c)).filter(h => h > 0.5).length;
export const wallNow = c => { const u = qinU(c); for (let i = 0; i < WALL_N; i++) if (u < 0.1 + i * 0.06) return i; return -1; };
// before 221 BCE each state had its own money; after, one round coin with a square hole
export const COINS = ["moneda en forma de pala", "moneda en forma de cuchillo", "moneda en forma de concha", "moneda redonda"];
export const coinMix = c => smooth(0.45, 0.6, qinU(c)) * (1 - smooth(0.93, 0.99, qinU(c)));

// ---------- the Han (6.5) ----------
export const HAN = { from: -206, to: 220, wudi: [-141, -87], academy: -124, zhang: -138, paper: 105, census: 2, people: 59.6 };
