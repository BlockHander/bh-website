// Acids and bases model: every number the pages quote and the figure draws. Pure functions; each scene of the
// figure reads one clock (seconds) through tm(), which holds a chosen moment for readers who ask for less motion.
const TAU = 2 * Math.PI;
export const KW = 1.0e-14;                                   // at 25 °C
export const p = x => -Math.log10(x);
export const tm = (s, still) => s.reduced ? still : s.c;
export const sweep = (c, a, b, per) => a + (b - a) * (1 - Math.cos(TAU * c / per)) / 2;
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };

// the exact pH of a weak acid HA and its conjugate base, total CT (mol/L), with Na+ from a strong base and Cl− from a
// strong acid: the charge balance [H3O+] + [Na+] = [OH−] + [A−] + [Cl−], solved by bisection in pH
export function pHexact({ CT, Na = 0, Cl = 0, Ka }) {
  const f = pH => { const H = 10 ** -pH; return H + Na - KW / H - CT * Ka / (Ka + H) - Cl; };
  let lo = -1, hi = 15;                                      // f falls as pH rises
  for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; }
  return (lo + hi) / 2;
}
// [H3O+] (or [OH−]) from a weak acid (or base) of formal concentration C, without the 5% shortcut
export const weakX = (C, K) => (-K + Math.sqrt(K * K + 4 * K * C)) / 2;

// ---------- acetic acid, the chapter's weak acid ----------
export const KA = 1.8e-5, PKA = p(KA);                       // CH3COOH, pKa 4.74
export const KB_NH3 = 1.8e-5;                                // NH3
export const KB_AC = KW / KA;                                // acetate, 5.6 × 10⁻¹⁰

// ---------- 8.1 water, Kw, pH and pOH ----------
export const WATER = { a: 1.5, b: 12.5, run: 12, still: 3.4, period: 8, n: 12 };
export const scalePH = s => sweep(tm(s, WATER.still), WATER.a, WATER.b, WATER.run);
// the proton between the central pair: 0 on the left water, 1 on the right; and how far apart the two ions stand
export function pairState(s) {
  const t = ((tm(s, 4) % WATER.period) + WATER.period) % WATER.period;
  const hop = t < 2 ? 0 : t < 3 ? smooth(t - 2) : t < 7 ? 1 : 1 - smooth(t - 7);
  const apart = t < 3 ? 0 : t < 4.2 ? smooth((t - 3) / 1.2) : t < 5.6 ? 1 : t < 7 ? 1 - smooth((t - 5.6) / 1.4) : 0;
  return { hop, apart, ions: hop > 0.5 };
}
export const KW_T = [[0, 1.14e-15], [25, 1.0e-14], [50, 5.47e-14]];   // Kw against temperature (°C)
export const neutralPH = kw => p(Math.sqrt(kw));
export const EX1 = { H: 3.2e-4 };                            // the worked example: [H3O+] = 3.2 × 10⁻⁴ M

// ---------- 8.2 strong acids and bases ----------
export const ION = { c: 0.10, n: 40, period: 12, starts: [1.2, 7.2], still: 2.6 };
export const STRONG_PH = p(ION.c);                           // 0.10 M HCl: pH 1.00
export const EX2 = { hno3: 0.020, baoh2: 0.0050 };           // 0.020 M HNO3; 0.0050 M Ba(OH)2
export const ex2Acid = p(EX2.hno3), ex2Base = 14 - p(2 * EX2.baoh2);

// ---------- 8.3 weak acids and bases ----------
export const WEAK_X = weakX(ION.c, KA);                      // [H3O+] in 0.10 M acetic acid
export const WEAK_PH = p(WEAK_X), WEAK_PCT = 100 * WEAK_X / ION.c;
export const APPROX_X = Math.sqrt(KA * ION.c);
export const DILUTE = { c: 0.010 };
export const DILUTE_PCT = 100 * weakX(DILUTE.c, KA) / DILUTE.c;
export const NH3 = { c: 0.10 };
export const NH3_OH = Math.sqrt(KB_NH3 * NH3.c), NH3_PH = 14 - p(NH3_OH);   // by the 5% shortcut, as on the page
// the weak jar: while event k runs, molecule IONIZED[k] is apart; each lasts long enough that, averaged over a
// period, the fraction ionized is the true 1.3%
export const ION_DUR = (WEAK_X / ION.c) * ION.n * ION.period / ION.starts.length;
export const IONIZED = [7, 23];
// 0 → 1 → 0 through one event: how far apart the H has gone from molecule IONIZED[k]
export function ionAmt(s, k) {
  const t = ((tm(s, ION.still) - ION.starts[k]) % ION.period + ION.period) % ION.period, d = ION_DUR;
  if (t > d) return 0;
  return smooth(t / 0.5) * (1 - smooth((t - d + 0.5) / 0.5));
}
export const ionizedNow = s => ION.starts.reduce((n, _, k) => n + (ionAmt(s, k) > 0.5 ? 1 : 0), 0);

// ---------- 8.4 acid–base reactions ----------
export const REACT = { period: 9, still: 5.2 };
export function reactState(s) {
  const t = ((tm(s, REACT.still) % REACT.period) + REACT.period) % REACT.period;
  return { come: smooth(t / 3), hop: smooth(t - 3), go: smooth((t - 4.2) / 3), t };
}
// the mixtures of 8.4: mol of acid and base, then what is left
export const MIX4 = { va: 50.0, ca: 0.10, vb: 25.0, cb: 0.10 };
export const mix4 = (() => { const na = MIX4.va * MIX4.ca / 1000, nb = MIX4.vb * MIX4.cb / 1000; return { na, nb, HA: na - nb, A: nb, pH: PKA + Math.log10(nb / (na - nb)) }; })();

// ---------- 8.5 the titration: 25.0 mL of 0.100 M acetic acid, 0.100 M NaOH from the burette ----------
export const TITR = { Va: 25.0, Ca: 0.100, Cb: 0.100, Vmax: 40, run: 16, rest: 3, still: 12.8, drops: 2.5, ind: 8.2 };
export const VEQ = TITR.Ca * TITR.Va / TITR.Cb;              // 25.0 mL
export const VHALF = VEQ / 2;
export const titrPH = V => pHexact({ CT: TITR.Ca * TITR.Va / (TITR.Va + V), Na: TITR.Cb * V / (TITR.Va + V), Ka: KA });
export const titrT = s => { const per = TITR.run + TITR.rest; return ((tm(s, TITR.still) % per) + per) % per; };
export const titrV = s => TITR.Vmax * Math.min(titrT(s) / TITR.run, 1);
export const PH0 = titrPH(0), PH_HALF = titrPH(VHALF), PH_EQ = titrPH(VEQ);
export const EQ_A = TITR.Ca * TITR.Va / (TITR.Va + VEQ);     // [CH3COO−] at equivalence, 0.0500 M
export const EQ_OH = Math.sqrt(KB_AC * EQ_A);
export const PAST = { V: 30.0 };                             // past equivalence: excess OH−
export const PAST_OH = (TITR.Cb * PAST.V - TITR.Ca * TITR.Va) / (TITR.Va + PAST.V), PAST_PH = 14 - p(PAST_OH);

// ---------- 8.6 molecular structure ----------
export const OXO = [
  { key: 'hocl', name: "HOCl", nO: 1, Ka: 3.0e-8 },
  { key: 'hclo2', name: "HClO<sub>2</sub>", nO: 2, Ka: 1.1e-2 },
  { key: 'hclo3', name: "HClO<sub>3</sub>", nO: 3, Ka: null },      // strong
];
export const STRUCT = { period: 6, still: 3 };
export const structOff = s => { const t = ((tm(s, STRUCT.still) % STRUCT.period) + STRUCT.period) % STRUCT.period; return smooth((t - 1) / 0.8) * (1 - smooth((t - 4.2) / 0.8)); };
export const HX = [['HF', 565, 6.8e-4], ['HCl', 431, null], ['HBr', 366, null], ['HI', 299, null]];   // bond enthalpy kJ/mol, Ka
export const HOX = [['HOCl', 3.2, 3.0e-8], ['HOBr', 3.0, 2.5e-9], ['HOI', 2.7, 2.3e-11]];             // X electronegativity, Ka

// ---------- 8.7 pH and pKa ----------
export const DIST = { a: 2, b: 8, run: 12, n: 20, still: 4.4 };
export const distPH = s => sweep(tm(s, DIST.still), DIST.a, DIST.b, DIST.run);
export const fracHA = pH => 1 / (1 + 10 ** (pH - PKA));
export const INDICATORS = [["alaranjado de metila", 3.1, 4.4], ["vermelho de metila", 4.4, 6.2], ["azul de bromotimol", 6.0, 7.6], ['phenolphthalein', 8.2, 10.0]];

// ---------- 8.8 buffers: 1.00 L, 0.100 mol each of CH3COOH and CH3COO−; each ion added is 0.010 mol ----------
export const BUF = { HA: 10, A: 10, mol: 0.010, V: 1.0, period: 16, inH: [0.4, 2.8, 5.2], inOH: [8.4, 10.8, 13.2], fall: 1.2, meet: 1.6, still: 6.6 };
export const bufPH = (nHA, nA) => PKA + Math.log10(nA / nHA);
export const BUF_ACID = bufPH(BUF.HA + 1, BUF.A - 1), BUF_BASE = bufPH(BUF.HA - 1, BUF.A + 1);
export const WATER_ACID = p(BUF.mol / BUF.V);                // 0.010 mol HCl in 1.00 L of water
export const bufT = s => ((tm(s, BUF.still) % BUF.period) + BUF.period) % BUF.period;
// how many protons the buffer holds beyond its start (each captured H3O+ adds one, each OH− takes one away)
export const bufNet = s => { const t = bufT(s), done = u => t > u + BUF.fall + BUF.meet + 0.3; return BUF.inH.filter(done).length - BUF.inOH.filter(done).length; };
export const bufNow = s => { const k = bufNet(s); return { HA: BUF.HA + k, A: BUF.A - k, pH: bufPH(BUF.HA + k, BUF.A - k), water: k > 0 ? p(k * BUF.mol / BUF.V) : 7 }; };

// ---------- 8.9 Henderson–Hasselbalch ----------
export const HH = { total: 0.20, a: -1.2, b: 1.2, run: 10, still: 2.6 };
export const hhLog = s => sweep(tm(s, HH.still), HH.a, HH.b, HH.run);
export const EX9 = { A: 0.20, HA: 0.10, target: 5.00 };
export const ex9PH = PKA + Math.log10(EX9.A / EX9.HA), ex9Ratio = 10 ** (EX9.target - PKA);

// ---------- 8.10 buffer capacity: two buffers at pH = pKa, 0.050 M and 0.50 M in each partner ----------
export const CAP = { lo: 0.050, hi: 0.50, max: 0.6, run: 12, rest: 2, still: 8.4, ex: 0.040 };
export const capPH = (c, x) => pHexact({ CT: 2 * c, Na: c, Cl: x, Ka: KA });
export const capX = s => { const per = CAP.run + CAP.rest, t = ((tm(s, CAP.still) % per) + per) % per; return CAP.max * Math.min(t / CAP.run, 1); };
export const capHH = c => PKA + Math.log10((c - CAP.ex) / (c + CAP.ex));
export const CAP_WATER = p(CAP.ex);

// ---------- 8.11 pH and solubility: CaF2 in neutral water and in acid ----------
export const SOL = { period: 16, leave0: 0.6, every: 1.0, still: 9.5 };
export const solT = s => ((tm(s, SOL.still) % SOL.period) + SOL.period) % SOL.period;
