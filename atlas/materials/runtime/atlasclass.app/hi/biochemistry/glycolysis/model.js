// Glycolysis model: every number the pages quote and the figure draws. Pure functions of one clock (seconds); every
// loop closes on its run.
// Sources: ATP hydrolysis and red-cell ATP, ADP, Pi: Lehninger, Principles of Biochemistry (8th ed.), Table 13-5;
// ΔG°′ per step: Berg, Biochemistry, Table 16.4, matching Jin et al., J Biol Chem 2020, Table 3 (GAPDH and
// phosphoglycerate kinase given together); ΔG in erythrocytes: Berg Table 16.4.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

// ---------- 4.1 free energy and ATP ----------
export const R = 8.314e-3, T = 310;                               // kJ/(mol·K), K (37 °C)
export const RT = R * T;
export const ATP = { dG0: -30.5, atp: 2.25e-3, adp: 0.25e-3, pi: 1.65e-3, run: 8 };   // kJ/mol; M, in red cells
export const dGcell = ATP.dG0 + RT * Math.log(ATP.adp * ATP.pi / ATP.atp);              // about −52.7 kJ/mol
export const keq = dG0 => Math.exp(-dG0 / RT);
// the γ phosphate: on (0–0.3), drifting off as ATP is hydrolyzed (0.3–0.55), off, back on as ATP is made (0.75–1)
export const gamma = c => { const u = frac(c / ATP.run); return smooth(0.3, 0.55, u) * (1 - smooth(0.75, 0.95, u)); };

// ---------- 4.2 the ten steps ----------
// [step, reaction, enzyme, ΔG°′, ΔG in erythrocytes (kJ/mol), times per glucose]; steps 6 and 7 as one row (Berg)
export const STEPS = [
  [1, "ग्लूकोज़ → ग्लूकोज़ 6-फॉस्फेट", 'hexokinase', -16.7, -33.5, 1],
  [2, "ग्लूकोज़ 6-फॉस्फेट → फ़्रक्टोज़ 6-फॉस्फेट", "फॉस्फोहेक्सोज़ आइसोमरेज़", 1.7, -2.5, 1],
  [3, "फ़्रक्टोज़ 6-फॉस्फेट → फ़्रक्टोज़ 1,6-बिसफ़ॉस्फ़ेट", 'phosphofructokinase-1', -14.2, -22.2, 1],
  [4, "फ़्रक्टोज़ 1,6-बिसफ़ॉस्फ़ेट → DHAP + ग्लिसरैल्डिहाइड 3-फॉस्फेट", 'aldolase', 23.8, -1.3, 1],
  [5, "DHAP → ग्लिसरैल्डिहाइड 3-फॉस्फेट", "ट्रायोज़ फ़ॉस्फ़ेट आइसोमरेज़", 7.5, 2.5, 1],
  ['6–7', "ग्लिसरैल्डिहाइड 3-फॉस्फेट → 1,3-बिसफ़ॉस्फ़ोग्लिसरेट → 3-फॉस्फोग्लिसरेट", "GAPDH और फॉस्फोग्लिसरेट काइनेज़", -12.5, -1.3, 2],
  [8, "3-फॉस्फोग्लिसरेट → 2-फॉस्फोग्लिसरेट", "फॉस्फोग्लिसरेट म्यूटेज़", 4.4, 0.8, 2],
  [9, "2-फॉस्फोग्लिसरेट → फॉस्फोईनोलपायरूवेट", 'enolase', 1.7, -3.3, 2],
  [10, "फॉस्फोईनोलपायरूवेट → पायरूवेट", "पायरूवेट काइनेज़", -31.4, -16.7, 2],
];
export const IRREV = [1, 3, 10];
export const sumDG0 = STEPS.reduce((a, s) => a + s[3] * s[5], 0);    // glucose → 2 pyruvate, with 2 ATP and 2 NADH made
export const sumDG = STEPS.reduce((a, s) => a + s[4] * s[5], 0);

// the metabolites the figure walks the carbons through: column A holds one 6-carbon sugar, column B two 3-carbon halves.
// [name, column, phosphates on each molecule]
export const METS = [
  ['glucose', 0, 0], ["ग्लूकोज़ 6-P", 0, 1], ["फ़्रक्टोज़ 6-P", 0, 1], ["फ़्रक्टोज़ 1,6-बिसP", 0, 2],
  ["ग्लिसरैल्डिहाइड 3-P", 1, 1], ['1,3-bisphosphoglycerate', 1, 2], ['3-phosphoglycerate', 1, 1], ['2-phosphoglycerate', 1, 1], ['phosphoenolpyruvate', 1, 1], ['pyruvate', 1, 0],
];
// what each move (from METS[i] to METS[i + 1]) spends or makes, per glucose
export const MOVES = [
  { step: '1', atp: -1 }, { step: '2' }, { step: '3', atp: -1 }, { step: '4, 5' },
  { step: '6', nadh: 2 }, { step: '7', atp: 2 }, { step: '8' }, { step: '9' }, { step: '10', atp: 2 },
];
export const PATH = { dt: 1.6, hold: 1.6 };
export const PATH_RUN = MOVES.length * PATH.dt + PATH.hold;          // 16 s
// where the carbons are: move index (fractional) along the path
export const pathAt = c => Math.min((c % PATH_RUN) / PATH.dt, MOVES.length);
export const tally = c => { const k = Math.floor(pathAt(c) + 1e-9), done = MOVES.slice(0, k); return { atp: done.reduce((a, m) => a + (m.atp ?? 0), 0), nadh: done.reduce((a, m) => a + (m.nadh ?? 0), 0), k }; };

// ---------- 4.4 phosphofructokinase-1: activity against fructose 6-phosphate (hypothetical units) ----------
export const PFK = { n: 2, lowATP: 1, highATP: 4, run: 12, max: 10 };   // Hill-type; K0.5 in mM
export const pfkRate = (S, K) => S ** PFK.n / (S ** PFK.n + K ** PFK.n);
export const pfkK = c => sweep(c, PFK.lowATP, PFK.highATP, PFK.run);

// ---------- 4.5 fermentation: the NAD⁺ loop ----------
export const LDH = { dG0: -25.1 };                                      // pyruvate + NADH + H⁺ → lactate + NAD⁺
export const NAD = { run: 8 };
export const nadU = (c, k) => frac(c / NAD.run + k / 2);

// ---------- 4.6 gluconeogenesis ----------
export const GNG = { atp: 4, gtp: 2, nadh: 2 };                         // per glucose made from 2 pyruvate
export const BYPASS = [
  ["पायरूवेट → ऑक्सैलोऐसीटेट → फॉस्फोईनोलपायरूवेट", "पायरूवेट कार्बोक्सिलेज़, फिर PEP कार्बोक्सिकाइनेज़", "चरण 10"],
  ["फ़्रक्टोज़ 1,6-बिसफ़ॉस्फ़ेट → फ़्रक्टोज़ 6-फॉस्फेट", "फ़्रक्टोज़ 1,6-बिसफ़ॉस्फ़ेटेज़", "चरण 3"],
  ["ग्लूकोज़ 6-फॉस्फेट → ग्लूकोज़", "ग्लूकोज़ 6-फॉस्फेटेज़ (यकृत, वृक्क)", "चरण 1"],
];
