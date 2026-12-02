// Mutation and repair model: every sequence and number the pages quote and the figure draws. Pure data and
// functions; each scene reads one clock (seconds) through phase(), the fraction of its loop it is at.
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const phase = (c, run) => ((c % run) + run) % run / run;
export const FADE = 0.92;
export const loopScale = u => u < FADE ? 1 : u < (1 + FADE) / 2 ? 1 - ease((u - FADE) / ((1 - FADE) / 2)) : ease((u - (1 + FADE) / 2) / ((1 - FADE) / 2));
export const resetting = u => u >= (1 + FADE) / 2;

// ---------- the genetic code (mRNA codon → three-letter amino acid; 'Stop') ----------
const B = 'UCAG', AA1 = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
const NAME = { F: "Phe", L: "Leu", S: "Ser", Y: "Tyr", C: "Cys", W: "Trp", P: "Pro", H: "His", Q: "Gln", R: "Arg", I: "Ile", M: "Met", T: "Thr", N: "Asn", K: "Lys", V: "Val", A: "Ala", D: "Asp", E: "Glu", G: "Gly", '*': 'Stop' };
export const CODE = {};
for (let i = 0; i < 64; i++) CODE[B[i >> 4] + B[(i >> 2) & 3] + B[i & 3]] = NAME[AA1[i]];
export function readFrom(s) { const out = []; for (let i = 0; i + 3 <= s.length; i += 3) { const a = CODE[s.slice(i, i + 3)]; if (a === 'Stop') { out.push('Stop'); break; } out.push(a); } return out; }

// ---------- 6.1 point mutations in the start of human β-globin (HBB) ----------
// the mRNA from the start codon: Met, then Val-His-Leu-Thr-Pro-Glu-Glu-Lys (the Met is removed, so Glu is residue 6)
export const HBB = 'AUGGUGCACCUGACUCCUGAGGAGAAG';
export const AT6 = 18;                                  // first base of codon 6 (after Met) in HBB
export const MUTS = [
  { name: "tipo silvestre", seq: HBB },
  { name: "silenciosa", seq: HBB.slice(0, AT6 + 2) + 'A' + HBB.slice(AT6 + 3), note: "GAG → GAA: sigue siendo Glu" },
  { name: "de sentido erróneo (anemia falciforme)", seq: HBB.slice(0, AT6 + 1) + 'U' + HBB.slice(AT6 + 2), note: "GAG → GUG: Glu → Val" },
  { name: "sin sentido", seq: HBB.slice(0, AT6) + 'U' + HBB.slice(AT6 + 1), note: "GAG → UAG: alto" },
  { name: "cambio del marco de lectura", seq: HBB.slice(0, AT6) + 'G' + HBB.slice(AT6), note: "se inserta una G: cambian todos los codones posteriores" },
];
MUTS.forEach(m => { m.protein = readFrom(m.seq); });
export const SUBST = { run: 20 };
export const mutAt = c => Math.floor(phase(c, SUBST.run) * MUTS.length);
export const PURINES = ['A', 'G'], PYRIMIDINES = ['C', 'T'];
export const isTransition = (a, b) => a !== b && (PURINES.includes(a) === PURINES.includes(b));
export const SUBS = 'ACGT'.split('').flatMap(a => 'ACGT'.split('').filter(b => b !== a).map(b => [a, b]));   // 12 ordered changes
export const N_TRANSITIONS = SUBS.filter(([a, b]) => isTransition(a, b)).length;                           // 4
export const N_TRANSVERSIONS = SUBS.length - N_TRANSITIONS;                                                 // 8

// ---------- 6.2 the fluctuation test (hypothetical counts in the pattern Luria and Delbrück saw) ----------
export const FLUCT = { run: 14, cells: 2e8 };          // cells per culture when plated
export const CULTURES = [0, 0, 0, 1, 0, 2, 0, 0, 5, 0, 1, 0, 2, 64, 0, 3, 0, 0, 1, 12];   // resistant colonies, 20 separate cultures
export const SAMPLES = [4, 6, 3, 5, 4, 7, 2, 5, 4, 6, 3, 5, 5, 4, 6, 3, 4, 5, 4, 5];       // 20 samples of one big culture
export const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
export const variance = a => { const m = mean(a); return a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1); };
export const P0 = CULTURES.filter(x => x === 0).length / CULTURES.length;    // 11/20
export const M_MUT = -Math.log(P0);                                           // mutations per culture, by the P₀ method
export const MU = M_MUT / FLUCT.cells;                                        // per cell per division, ≈ 3.0 × 10⁻⁹
export const fluctU = c => smooth(0.05, 0.75, phase(c, FLUCT.run)) * loopScale(phase(c, FLUCT.run));

// ---------- 6.3 the Ames test (hypothetical plate counts) ----------
export const AMES = { run: 12, control: 24, test: 210, rule: 2 };
export const FOLD = AMES.test / AMES.control;                                 // 8.75
export const MUTAGENS = [
  ["análogo de base", '5-bromouracil', "se aparea mal como la C en un tautómero: transiciones"],
  ["agente alquilante", 'EMS', "etila la G, que entonces se aparea con T: transiciones G·C → A·T"],
  ["agente desaminante", "ácido nitroso", "C → U y A → hipoxantina: transiciones"],
  ["agente intercalante", "naranja de acridina, proflavina", "se desliza entre las bases: cambios del marco de lectura"],
  ["luz UV", "260 nm", "une pirimidinas adyacentes (dímeros de timina)"],
  ["radiación ionizante", "rayos X, rayos γ", "rompe el ADN, incluso las dos cadenas"],
];
// colony places on each plate, seeded
export const COLONIES = (() => { let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  const plate = n => Array.from({ length: n }, () => { const a = r() * 2 * Math.PI, d = Math.sqrt(r()) * 0.92; return [d * Math.cos(a), d * Math.sin(a), r()]; });
  return { control: plate(AMES.control), test: plate(AMES.test) }; })();
export const amesU = c => smooth(0.05, 0.7, phase(c, AMES.run)) * loopScale(phase(c, AMES.run));

// ---------- 6.4 repair: nucleotide excision of a thymine dimer ----------
// UvrABC cuts at the 8th phosphodiester bond 5′ of the dimer and the 4th 3′ of it, freeing 12 nt (E. coli)
export const NER = { run: 16, n: 24, dimer: 11, cut: [4, 16] };   // bases in view; dimer at 11–12; the removed piece is bases 4–15
export const NER_STAGES = [[0, "dímero de timina"], [0.18, "se reconoce el daño y se corta la cadena a ambos lados"], [0.36, "se retira el oligonucleótido"], [0.56, "la ADN polimerasa rellena el hueco"], [0.76, "la ligasa sella la muesca"]];
export const nerStage = c => NER_STAGES.filter(s => phase(c, NER.run) >= s[0]).length - 1;
export const nerU = c => phase(c, NER.run);
export const FIDELITY = [["selección de bases por la polimerasa", 1e-5], ["más corrección de pruebas (exonucleasa 3′→5′)", 1e-7], ["más reparación de apareamientos erróneos", 1e-9]];

// ---------- 6.5 chromosome rearrangements ----------
// segments of a chromosome, centromere after D; each mode is the new order (a lower-case letter: inverted)
export const REARR = { run: 20, start: 'ABCD|EFG' };
export const MODES = [
  { name: 'normal', order: 'ABCD|EFG' },
  { name: "deleción", order: 'ABCD|EG' },
  { name: "duplicación", order: 'ABCBCD|EFG' },
  { name: "inversión paracéntrica", order: 'ABCD|feG' },
  { name: "inversión pericéntrica", order: 'ABe|dcFG' },
];
export const rearrAt = c => Math.floor(phase(c, REARR.run) * MODES.length);
// a pericentric inversion includes the centromere; a paracentric one does not
export const pericentric = order => order.split('|').every(h => /[a-z]/.test(h));

// ---------- 6.6 aneuploidy and polyploidy ----------
export const PLOIDY = { run: 20, n: 3 };              // the figure's organism: n = 3 chromosome types
export const KARYO = [
  { name: "diploide", sets: [2, 2, 2], label: "2n" },
  { name: "trisomía", sets: [2, 3, 2], label: "2n + 1" },
  { name: "monosomía", sets: [2, 1, 2], label: "2n − 1" },
  { name: "triploide", sets: [3, 3, 3], label: "3n" },
  { name: "tetraploide", sets: [4, 4, 4], label: "4n" },
];
export const karyoAt = c => Math.floor(phase(c, PLOIDY.run) * KARYO.length);
export const count = k => KARYO[k].sets.reduce((a, b) => a + b, 0);
export const HUMAN = { trisomy21: 47, turner: 45, klinefelter: 47 };
export const WHEAT = { x: 7, ploidy: 6 };            // bread wheat: 2n = 6x = 42
export const BANANA = { x: 11, ploidy: 3 };          // the common dessert banana: triploid, 3x = 33
