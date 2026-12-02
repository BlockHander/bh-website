// Cellular energetics model: every number the pages quote and the figure draws. Pure functions; each scene of the
// figure reads one clock (seconds) through the loop helpers below.
const TAU = 2 * Math.PI;
const clamp01 = x => Math.min(Math.max(x, 0), 1);

// where in a loop of p seconds the clock is, 0 … 1
export const loop = (c, p) => ((c % p) + p) % p / p;
// 0 before a, 1 after b, smooth between
export const step = (u, a, b) => { const t = clamp01((u - a) / (b - a)); return t * t * (3 - 2 * t); };
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

// ---------- 3.1 an enzyme's cycle: bind, induced fit, react, release ----------
// fractions of the loop: the substrate arrives by `bind`, the site closes by `fit`, the bond breaks at `cut`,
// the products are gone by `gone`
export const ENZ = { run: 7, bind: 0.3, fit: 0.42, cut: 0.55, gone: 0.85 };
export const enzU = c => loop(c, ENZ.run);
export const enzStage = u => u < ENZ.bind ? "el sustrato se difunde hacia adentro" : u < ENZ.fit ? "unido: ajuste inducido" : u < ENZ.cut ? "complejo enzima-sustrato" : u < ENZ.gone ? "productos liberados" : "enzima libre, sin cambios";
export const turnovers = c => Math.floor(c / ENZ.run) + (enzU(c) >= ENZ.cut ? 1 : 0);

// ---------- 3.1 catalysis: the energy profile of one reaction, with and without the enzyme (kJ/mol) ----------
export const PROFILE = { Ea: 80, EaCat: 40, dG: -30, R: 8.314, T: 310, run: 6 };
// free energy along the reaction coordinate x in [0, 1]: reactants at 0, products at dG, one hump of height `peak`
const hump = x => Math.exp(-(((x - 0.5) / 0.13) ** 2));
const base = x => PROFILE.dG * step(x, 0.3, 0.7);
const ampFor = peak => { let a = peak; for (let k = 0; k < 40; k++) { let m = -Infinity; for (let i = 0; i <= 400; i++) { const x = i / 400; m = Math.max(m, base(x) + a * hump(x)); } a += peak - m; } return a; };
const A_UN = ampFor(PROFILE.Ea), A_CAT = ampFor(PROFILE.EaCat);
export const Gun = x => base(x) + A_UN * hump(x);
export const Gcat = x => base(x) + A_CAT * hump(x);
// at body temperature, how many times faster the lower barrier lets the reaction go (Arrhenius, same collisions)
export const SPEEDUP = Math.exp((PROFILE.Ea - PROFILE.EaCat) * 1000 / (PROFILE.R * PROFILE.T));
export const profX = c => loop(c, PROFILE.run);

// ---------- 3.2 temperature: rate rises about 2× per 10 °C until the enzyme denatures ----------
export const TEMP = { q10: 2, T0: 20, Tm: 40.8, w: 2.2, a: 0, b: 60, run: 10 };
const rawT = T => TEMP.q10 ** ((T - TEMP.T0) / 10) / (1 + Math.exp((T - TEMP.Tm) / TEMP.w));
const T_GRID = Array.from({ length: 6001 }, (_, i) => i / 100);
export const T_OPT = T_GRID.reduce((b, T) => rawT(T) > rawT(b) ? T : b, 0);
const RMAX = rawT(T_OPT);
export const rateT = T => rawT(T) / RMAX;                     // relative rate, 1 at the optimum
export const tempT = c => TEMP.b * Math.min(loop(c, TEMP.run) / 0.8, 1);   // the curve draws from 0 to 60 °C, holds, starts again
// the worked Q10 example: measured rates at two temperatures (μmol/min)
export const Q10EX = { T1: 15, T2: 25, r1: 3.2, r2: 6.4 };
export const Q10_EX = (Q10EX.r2 / Q10EX.r1) ** (10 / (Q10EX.T2 - Q10EX.T1));
// pH: two digestive enzymes, each with its own optimum
export const PH = { pepsin: 2, trypsin: 8, width: 1.4, a: 0, b: 12, run: 12 };
export const ratePH = (pH, opt) => Math.exp(-(((pH - opt) / PH.width) ** 2));
export const phX = c => sweep(c, PH.a, PH.b, PH.run);

// ---------- 3.2 concentration and inhibition: rate against [S] (Michaelis–Menten shape) ----------
// rate in μmol/min, [S] in mM; a competitive inhibitor raises the [S] needed (Km), a noncompetitive one lowers the top (Vmax)
export const MM = { Vmax: 10, Km: 2, KmComp: 6, VmaxNon: 5, smax: 20, run: 12 };
export const vNone = S => MM.Vmax * S / (MM.Km + S);
export const vComp = S => MM.Vmax * S / (MM.KmComp + S);
export const vNon = S => MM.VmaxNon * S / (MM.Km + S);
export const inhS = c => sweep(c, 0.2, MM.smax, MM.run);
export const INH = { run: 8 };                                 // the two inhibited enzymes' loop

// ---------- 3.3 coupling: ATP hydrolysis drives the synthesis of glutamine (standard ΔG, kJ/mol) ----------
export const COUPLE = { atp: -30.5, glu: 14.2, run: 9 };
export const COUPLE_NET = COUPLE.atp + COUPLE.glu;            // −16.3
export const coupleU = c => loop(c, COUPLE.run);
export const coupleStage = u => u < 0.25 ? "ATP y glutamato se encuentran" : u < 0.5 ? "fosfato transferido al glutamato" : u < 0.75 ? "el NH₃ reemplaza al fosfato" : "glutamina, ADP y Pᵢ";

// ---------- 3.4 and 3.5: the two membranes and ATP synthase ----------
// one model of the gradient: about 3 ATP per full turn of the rotor; the rotor turns once every `turn` seconds
export const SYN = { turn: 3, atpPerTurn: 3 };
export const synAngle = c => TAU * c / SYN.turn;
export const atpMade = c => Math.floor(SYN.atpPerTurn * c / SYN.turn);
export const PH_THY = { lumen: 5, stroma: 8 };                 // the thylakoid gradient in bright light
export const PH_FOLD = 10 ** (PH_THY.stroma - PH_THY.lumen);  // 1000× more H⁺ in the lumen
export const MEMB = { run: 8, protons: 54, electrons: 5 };

// ---------- 3.4 the Calvin cycle, per 3 CO₂ fixed (one G3P made) ----------
export const CALVIN = { co2: 3, rubp: 3, pga: 6, atpReduce: 6, nadph: 6, g3p: 6, out: 1, atpRegen: 3, run: 12 };
export const CALVIN_ATP = CALVIN.atpReduce + CALVIN.atpRegen;  // 9 per G3P
export const PER_GLUCOSE = { co2: 2 * CALVIN.co2, atp: 2 * CALVIN_ATP, nadph: 2 * CALVIN.nadph };   // 6, 18, 12
export const calvinU = c => loop(c, CALVIN.run);

// ---------- 3.5 cellular respiration, per glucose ----------
export const RESP = {
  glycolysis: { atpIn: 2, atpOut: 4, nadh: 2, pyruvate: 2 },
  oxidation: { nadh: 2, co2: 2 },                              // pyruvate → acetyl-CoA, ×2
  krebs: { atp: 2, nadh: 6, fadh2: 2, co2: 4 },               // two turns
  perNADH: 2.5, perFADH2: 1.5, run: 14,
};
export const NADH_TOTAL = RESP.glycolysis.nadh + RESP.oxidation.nadh + RESP.krebs.nadh;     // 10
export const FADH2_TOTAL = RESP.krebs.fadh2;                                                  // 2
export const SUBSTRATE_ATP = RESP.glycolysis.atpOut - RESP.glycolysis.atpIn + RESP.krebs.atp; // 4
export const OXPHOS_ATP = NADH_TOTAL * RESP.perNADH + FADH2_TOTAL * RESP.perFADH2;           // 28
export const ATP_TOTAL = SUBSTRATE_ATP + OXPHOS_ATP;                                          // 32
export const CO2_TOTAL = RESP.oxidation.co2 + RESP.krebs.co2;                                 // 6
export const GLUCOSE_KJ = 2870, ATP_KJ = 30.5;
export const EFFICIENCY = ATP_TOTAL * ATP_KJ / GLUCOSE_KJ;                                    // 0.34
export const respU = c => loop(c, RESP.run);
// the stages of the respiration scene's loop, as fractions, and the running tally per glucose at u
export const RSTAGE = { invest: 0.1, split: 0.24, payoff: 0.36, enter: 0.46, oxid: 0.54, krebs: 0.6, end: 0.95 };
export function respTally(u) {
  const S = RSTAGE, g = RESP.glycolysis, k = RESP.krebs;
  const atp = (u > S.invest ? -g.atpIn : 0) + (u > S.payoff ? g.atpOut : 0) + (u > S.krebs + (S.end - S.krebs) * 0.75 ? k.atp : 0);
  const nadh = (u > S.payoff ? g.nadh : 0) + (u > S.oxid ? RESP.oxidation.nadh : 0) + Math.min(3, Math.floor(Math.max(0, u - S.krebs) / ((S.end - S.krebs) / 4))) * 2;
  const fadh2 = u > S.krebs + (S.end - S.krebs) * 0.5 ? k.fadh2 : 0;
  const co2 = (u > S.oxid ? RESP.oxidation.co2 : 0) + (u > S.krebs + (S.end - S.krebs) * 0.25 ? 2 : 0) + (u > S.krebs + (S.end - S.krebs) * 0.5 ? 2 : 0);
  return { atp, nadh, fadh2, co2 };
}

// ---------- 3.5 fermentation ----------
export const FERM = { atp: RESP.glycolysis.atpOut - RESP.glycolysis.atpIn, run: 8, tokens: 6 };
export const AEROBIC_FOLD = ATP_TOTAL / FERM.atp;             // 16× more ATP per glucose with O₂
// how many glucose a fermenting cell must burn to match one aerobic glucose
export const fermU = c => loop(c, FERM.run);

// ---------- the opener: matter cycles between chloroplast and mitochondrion ----------
export const OPEN = { run: 12, beads: 8 };
