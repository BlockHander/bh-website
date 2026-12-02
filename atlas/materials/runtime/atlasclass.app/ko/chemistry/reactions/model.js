// Chemical reactions model: every number the pages quote and the figure draws. Pure functions; every scene of the
// figure reads one clock c (seconds) through prog(), which runs a reaction forward, holds the products, and rewinds.

// ---------- formulas ----------
// atomic masses (g/mol), as on the AP periodic table
export const AM = { H: 1.008, C: 12.01, N: 14.01, O: 16.00, Na: 22.99, Mg: 24.31, Al: 26.98, Cl: 35.45, Ca: 40.08, Ag: 107.87 };
// atoms in a plain formula: 'Ca(OH)2' → { Ca: 1, O: 2, H: 2 }
export function atoms(f) {
  const out = {}, stack = [out];
  for (const [tok, el, n, m] of f.matchAll(/([A-Z][a-z]?)(\d*)|\(|\)(\d*)/g)) {
    if (tok === '(') { stack.push({}); continue; }
    if (tok[0] === ')') { const g = stack.pop(), k = +(m || 1), top = stack.at(-1); for (const [e, c] of Object.entries(g)) top[e] = (top[e] || 0) + c * k; continue; }
    const top = stack.at(-1); top[el] = (top[el] || 0) + +(n || 1);
  }
  return out;
}
export const molar = f => Object.entries(atoms(f)).reduce((s, [e, n]) => s + AM[e] * n, 0);
// a formula in HTML: 'Cr2O7^2-' → Cr₂O₇²⁻, coefficients left alone, '->' an arrow, '<=>' a double arrow
export const ch = s => s.replace(/<=>/g, '⇌').replace(/->/g, '→')
  .replace(/([A-Za-z)\]])(\d+)/g, '$1<sub>$2</sub>')
  .replace(/\^(\d*)([+-])/g, (_, n, q) => `<sup>${n}${q === '-' ? '−' : '+'}</sup>`);

// ---------- the clock ----------
export const RUN = 12;                     // one run of every reaction scene, seconds
const c01 = x => Math.min(Math.max(x, 0), 1), smooth = x => (x = c01(x), x * x * (3 - 2 * x));
export const cyc = c => ((c % RUN) + RUN) % RUN;
export const replaying = c => cyc(c) >= 10 && cyc(c) < 11;
// how far item k of n has reacted (0 → 1): items start one after another over 1.5–5.3 s, take 1.2 s each, hold, and
// all rewind together over 10–11 s. The still moment (c = 8) has everything reacted.
export function prog(c, k = 0, n = 1, { t0 = 1.5, span = 3.8, dur = 1.2 } = {}) {
  const t = cyc(c);
  if (t >= 11) return 0;
  const u = smooth((t - t0 - (n > 1 ? span * k / (n - 1) : 0)) / dur);
  return t < 10 ? u : u * (1 - smooth(t - 10));
}
export const formed = (c, n, opt) => { let k = 0; for (let i = 0; i < n; i++) if (prog(c, i, n, opt) >= 0.5) k++; return k; };
export const STILL = 8;

// ---------- 4.1 evidence: ice melting beside magnesium fizzing in acid ----------
export const EVID = { t0: 1.5, dur: 8 };
export const evid = c => prog(c, 0, 1, { t0: EVID.t0, dur: EVID.dur });
// the magnesium: 0.243 g, all of it reacting with excess acid; Mg + 2HCl → MgCl₂ + H₂, and the gas it gives
export const GAS = { mMg: 0.243, T: 298, P: 1.00, R: 0.08206 };
export const GAS_nH2 = GAS.mMg / AM.Mg;                                    // mol H₂ = mol Mg (1 : 1)
export const GAS_V = GAS_nH2 * GAS.R * GAS.T / GAS.P;                      // litres

// ---------- 4.2 net ionic: AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq), six of each ion ----------
export const IONIC = { pairs: 6 };
export const paired = c => formed(c, IONIC.pairs);

// ---------- 4.3 a particle diagram: 2CO + O₂ → 2CO₂, four CO and two O₂ in the box ----------
export const MIX = { co: 4, o2: 2 };
export const MIX_CO2 = Math.min(MIX.co, 2 * MIX.o2);
export const MIX_MASS = { before: MIX.co * molar('CO') + MIX.o2 * molar('O2'), after: MIX_CO2 * molar('CO2') };   // g per mol of "boxes"

// ---------- 4.4 physical and chemical: water boiling, and water decomposing ----------
export const PHASE = { boil: 8, split: 4 };                                // eight molecules leave the liquid; four come apart
export const PHASE_E = { vap: 40.7, OH: 463 };                             // kJ/mol: ΔH vaporization of water; O–H bond enthalpy

// ---------- 4.5 stoichiometry: N₂ + 3H₂ → 2NH₃ ----------
export const LIMIT = { n2: 4, h2: 9 };                                     // molecules in the box
export const LIMIT_NH3 = Math.min(2 * LIMIT.n2, Math.floor(2 * LIMIT.h2 / 3));   // 6: H₂ runs out
export const LIMIT_N2_LEFT = LIMIT.n2 - LIMIT_NH3 / 2;                     // 1
// the worked example in grams
export const STO = { mN2: 28.0, mH2: 5.00, actual: 21.0 };
export const STO_n = { N2: STO.mN2 / molar('N2'), H2: STO.mH2 / molar('H2') };
export const STO_need = 3 * STO_n.N2;                                      // mol H₂ the N₂ would need
export const STO_limit = STO_n.H2 < STO_need ? 'H2' : 'N2';
export const STO_nNH3 = Math.min(2 * STO_n.N2, 2 / 3 * STO_n.H2);
export const STO_mNH3 = STO_nNH3 * molar('NH3');                           // theoretical yield, g
export const STO_pct = 100 * STO.actual / STO_mNH3;
export const STO_left = STO.mN2 - STO_nNH3 / 2 * molar('N2');              // g of N₂ left over

// ---------- 4.6 titration: 25.00 mL of HCl, unknown, with 0.100 M NaOH ----------
export const TITR = { Va: 25.00, cB: 0.100, Veq: 18.40, Vmax: 24, t0: 1, dur: 8 };
export const TITR_n = TITR.cB * TITR.Veq;                                  // mmol HCl = mmol OH⁻ at equivalence
export const TITR_cA = TITR_n / TITR.Va;                                   // mol/L
export function titrV(c) {
  const t = cyc(c);
  if (t >= 11) return 0;
  const u = c01((t - TITR.t0) / TITR.dur);
  return TITR.Vmax * (t < 10 ? u : u * (1 - smooth(t - 10)));
}
export const acidLeft = V => Math.max(TITR_n - TITR.cB * V, 0);            // mmol H⁺ not yet neutralized
export const baseXs = V => Math.max(TITR.cB * V - TITR_n, 0);              // mmol OH⁻ past equivalence

// ---------- 4.7 types: combustion, CH₄ + 2O₂ → CO₂ + 2H₂O, two CH₄ and four O₂ ----------
export const TYPES = { ch4: 2, o2: 4 };
export const TYPES_N = 3 * TYPES.ch4;                                      // product molecules: 2 CO₂ + 4 H₂O

// ---------- 4.8 Brønsted–Lowry: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, the proton hopping back and forth ----------
export const PROTON = { run: 6 };
export function hop(c) {
  const s = (1 - Math.cos(2 * Math.PI * c / PROTON.run)) / 2;
  return smooth((s - 0.2) / 0.6);
}

// ---------- 4.9 redox: Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), three events at the metal's face ----------
export const REDOX = { events: 3, t0: 1.5, gap: 1.6, dur: 3 };
export const redoxU = (c, k) => prog(c, 0, 1, { t0: REDOX.t0 + REDOX.gap * k, dur: REDOX.dur });
// phases within one event: the ion arrives (to 0.35), two electrons cross (0.35–0.65), the ions part (0.65–1)
export const RX = { arrive: 0.35, cross: 0.65 };
export const redoxDone = c => { let n = 0; for (let k = 0; k < REDOX.events; k++) if (redoxU(c, k) >= RX.cross) n++; return n; };
// the balancing example: MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O
export const MNO4 = { e: 5, H: 8, W: 4, Fe: 5 };
