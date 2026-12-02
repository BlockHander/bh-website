// Plot and structure: every number the pages quote and the figure draws, and the lines the figures are built from.
// Word and character counts are counted from the Project Gutenberg texts (and the Kate Chopin International Society
// text of "The Story of an Hour"); the tension and fortune heights are a reading of the plot, not a measurement, and
// the pages say so. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { curve: 24, chain: 20, expo: 16, conflict: 16, order: 18, pace: 16, doors: 16, fold: 14, contrast: 18, pattern: 18, lines: 16, sonnet: 18 };
export const STILL = { curve: 17.5, chain: 15.5, expo: 9, conflict: 4, order: 8, pace: 11, doors: 9, fold: 8, contrast: 14, pattern: 15.5, lines: 13, sonnet: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- the tension curve: Oedipus the King (Storr's translation, 1912) ----------
// x: where the event falls in the play (0 to 10); t: tension, 0 to 10 (a reading). The recognition is the climax.
export const OED = [
  { name: "wabah di Thebes", x: 0.6, t: 2.2 },
  { name: "Creon membawa ramalan dewa", x: 1.7, t: 3.2 },
  { name: "Tiresias menyebut nama Oedipus", x: 2.9, t: 5.2 },
  { name: "“where three roads meet”", x: 4.1, t: 5.6 },
  { name: "the messenger from Corinth", x: 5.4, t: 7.0 },
  { name: "utusan dari Korintus", x: 6.6, t: 8.6 },
  { name: "“all brought to pass, all true!”", x: 7.5, t: 10, climax: true },
  { name: "Jocasta mati; Oedipus dibutakan", x: 8.5, t: 7.2 },
  { name: "Paduan Suara: “wait to see life’s ending”", x: 9.6, t: 2.4 },
];
export const CLIMAX = OED.findIndex(e => e.climax);
const KN = [{ x: 0, t: 1 }, ...OED, { x: 10, t: 1.6 }];
// eased between the events, so the curve passes through every one
export const tension = x => { for (let i = 1; i < KN.length; i++) if (x <= KN[i].x) { const a = KN[i - 1], b = KN[i], w = (x - a.x) / (b.x - a.x); return a.t + (b.t - a.t) * (1 - Math.cos(Math.PI * w)) / 2; } return KN[KN.length - 1].t; };
export const curveX = u => 10 * smooth(0.04, 0.84, u);
export const curveAt = u => { const x = curveX(u); return OED.filter(e => e.x <= x + 1e-9).length; };

// ---------- the chain of causes: "The Diamond Necklace" (Maupassant, 1884; the 1903 translation) ----------
// fortune: Mathilde's fortunes, 0 to 10 (a reading). FR: the sums in the story.
export const FR = { gown: 400, price: 40000, paid: 36000, inherited: 18000, paste: 500, years: 10 };
export const NECK = [
  { name: "ia mendambakan kemewahan", fortune: 3.2 },
  { name: "undangan", fortune: 4.4 },
  { name: `sebuah gaun: ${FR.gown} franc`, fortune: 5 },
  { name: "ia meminjam kalung itu", fortune: 6.4, borrow: true },
  { name: "pesta dansa: sebuah kemenangan", fortune: 9.4 },
  { name: "kalung itu hilang", fortune: 3, loss: true },
  { name: `penggantinya: ${FR.paid.toLocaleString('en-US')} franc`, fortune: 1.6 },
  { name: `${FR.years} tahun berutang`, fortune: 0.8 },
  { name: "“my necklace was paste!”", fortune: 0.8, reveal: true },
];
export const BORROW = NECK.findIndex(e => e.borrow), LOSS = NECK.findIndex(e => e.loss), REVEAL = NECK.findIndex(e => e.reveal);
export const chainP = u => (NECK.length - 1) * smooth(0.04, 0.78, u);   // 0 → 8: how far the chain has run
export const chainOut = u => 1 - smooth(0.92, 1, u);

// ---------- "The Story of an Hour" (Chopin, 1894): its 23 paragraphs, by length in characters ----------
export const HOUR = { paras: [153, 502, 295, 182, 341, 146, 212, 309, 267, 232, 346, 158, 337, 396, 238, 48, 235, 110, 263, 294, 359, 26, 80], planted: 0, free: [10, 15], end: 22 };
export const expoU = u => ({ plant: smooth(0.06, 0.2, u), go: smooth(0.24, 0.7, u), out: 1 - smooth(0.9, 1, u) });

// ---------- "An Occurrence at Owl Creek Bridge" (Bierce, 1890): the parts, in words ----------
// tell: the order on the page; chrono: the order in the story. Part III's escape happens in the instant of the fall.
export const OWL = [
  { key: 'bridge', name: "I. Di jembatan", words: 1057, story: "beberapa menit", tell: 0, chrono: 1 },
  { key: 'past', name: "II. Kunjungan sang pengintai", words: 481, story: "suatu malam, sebelumnya", tell: 1, chrono: 0 },
  { key: 'escape', name: "III. Jatuh dan melarikan diri", words: 2167, story: "saat jatuhnya", tell: 2, chrono: 2, imagined: true },
  { key: 'dead', name: "“Peyton Farquhar was dead”", words: 23, story: "saat yang sama", tell: 3, chrono: 3 },
];
export const OWL_WORDS = OWL.reduce((a, p) => a + p.words, 0);
export const orderW = u => smooth(0.2, 0.36, u) * (1 - smooth(0.7, 0.86, u));   // 0 telling order → 1 chronology
export const paceU = u => smooth(0.04, 0.88, u);                               // the reader's place, through the text

// ---------- "The Lady, or the Tiger?" (Stockton, 1882) ----------
export const doorsU = u => ({ walk: smooth(0.08, 0.5, u), ajar: smooth(0.5, 0.62, u), out: 1 - smooth(0.9, 1, u) });

// ---------- poems: the lines themselves (Gutenberg texts) ----------
export const SON29 = ["When in disgrace with fortune and men’s eyes", "I all alone beweep my outcast state,", "And trouble deaf heaven with my bootless cries,", "And look upon myself, and curse my fate,", "Wishing me like to one more rich in hope,", "Featur’d like him, like him with friends possess’d,", "Desiring this man’s art, and that man’s scope,", "With what I most enjoy contented least;", "Yet in these thoughts my self almost despising,", "Haply I think on thee, and then my state,", "Like to the lark at break of day arising", "From sullen earth, sings hymns at heaven’s gate;", "For thy sweet love remember’d such wealth brings", "That then I scorn to change my state with kings."];
export const TURN29 = 8;                                       // line 9, “Yet”
export const foldA = u => 0.62 * smooth(0.2, 0.42, u) * (1 - smooth(0.78, 0.94, u));   // the fold's angle, radians
export const SON73 = ["That time of year thou mayst in me behold", "When yellow leaves, or none, or few, do hang", "Upon those boughs which shake against the cold,", "Bare ruin’d choirs, where late the sweet birds sang.", "In me thou see’st the twilight of such day", "As after sunset fadeth in the west;", "Which by and by black night doth take away,", "Death’s second self, that seals up all in rest.", "In me thou see’st the glowing of such fire,", "That on the ashes of his youth doth lie,", "As the death-bed, whereon it must expire,", "Consum’d with that which it was nourish’d by.", "This thou perceiv’st, which makes thy love more strong,", "To love that well, which thou must leave ere long."];
export const Q73 = ["a year: autumn", "a day: twilight", "a fire: embers"];
export const sonnetU = u => ({ q: [0, 1, 2].map(k => smooth(0.04 + 0.14 * k, 0.16 + 0.14 * k, u)), hinge: smooth(0.5, 0.66, u), out: 1 - smooth(0.9, 1, u) });
export const WHIT = ["When I heard the learn’d astronomer,", "When the proofs, the figures, were ranged in columns before me,", "When I was shown the charts and diagrams, to add, divide, and measure them,", "When I sitting heard the astronomer where he lectured with much applause in the lecture-room,", "How soon unaccountable I became tired and sick,", "Till rising and gliding out I wander’d off by myself,", "In the mystical moist night-air, and from time to time,", "Look’d up in perfect silence at the stars."];
export const FROST = ["Nature's first green is gold,", "Her hardest hue to hold.", "Her early leaf's a flower;", "But only so an hour.", "Then leaf subsides to leaf.", "So Eden sank to grief,", "So dawn goes down to day.", "Nothing gold can stay."];
export const stopOf = l => l.slice(-1);                         // the punctuation that ends a line
export const FULL = l => stopOf(l) === '.';
export const linesU = u => { const p = 8 * smooth(0.04, 0.86, u); return { line: Math.min(Math.floor(p), 7), t: frac(p), p }; };

// ---------- Sonnet 130: the pattern of comparisons, and the couplet that breaks it ----------
export const S130 = [['eyes', "matahari"], ['lips', 'coral'], ['breasts', 'snow'], ['hairs', 'wires'], ['cheeks', 'roses'], ['breath', 'perfumes'], ['voice', 'music'], ['walk', "seorang dewi"]];
export const patternU = u => ({ k: 8 * smooth(0.04, 0.6, u), turn: smooth(0.66, 0.78, u), out: 1 - smooth(0.92, 1, u) });

// ---------- antithesis and paradox ----------
export const TWO = [["best of times", "worst of times"], ["age of wisdom", "age of foolishness"], ["epoch of belief", "epoch of incredulity"], ["season of Light", "season of Darkness"], ["spring of hope", "winter of despair"], ["everything before us", "nothing before us"]];
export const OXY = [['brawling', 'love'], ['loving', 'hate'], ['heavy', 'lightness'], ['cold', 'fire'], ['sick', 'health']];
export const contrastU = u => ({ k: TWO.length * smooth(0.04, 0.7, u), out: 1 - smooth(0.92, 1, u) });
export const OXY_RUN = RUN.contrast / 6;                        // seconds per oxymoron (6 a run; the list repeats)
export const oxyAt = s => { const c = clk(s, 'contrast'), k = Math.floor(c / OXY_RUN); return { k: k % OXY.length, u: frac(c / OXY_RUN) }; };

// ---------- Trifles (Glaspell, 1916): intersecting conflicts ----------
export const swayP = 8;                                         // seconds per sway; divides RUN.conflict
