// Alkenes and alkynes model: every number the pages quote and the figure draws. Heats of hydrogenation (kJ/mol) are
// the standard textbook values (McMurry/OpenStax Table 8.x and Wade): ethylene 136, propene 125, cis-but-2-ene 119,
// trans-but-2-ene 115, 2-methylpropene 118, a trisubstituted alkene 112, a tetrasubstituted alkene 110. pKa values:
// ethyne 25, ammonia 38, ethene 44. Energy profiles are schematic: no numbers are drawn on them.
const TAU = 2 * Math.PI;
const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export function steps(c, n, hold, move = 0.9) {
  const T = hold + move, t = ((c % (n * T)) + n * T) % (n * T), i = Math.floor(t / T), r = t - i * T;
  return { i, j: (i + 1) % n, u: smooth((r - hold) / move) };
}
// a reaction run on the clock: hold at each of n states, move between them, then run back to the start.
// Returns { u (0 … n − 1), lap (how many runs so far) }.
export function run(c, n, hold = 1.4, move = 1.6, back = 1.2) {
  const T = n * hold + (n - 1) * move + back, lap = Math.floor(c / T), t = c - lap * T;
  for (let k = 0; k < n; k++) {
    const s = k * (hold + move);
    if (t < s + hold) return { u: k, lap };
    if (k < n - 1 && t < s + hold + move) return { u: k + smooth((t - s - hold) / move), lap };
  }
  return { u: (n - 1) * (1 - smooth((t - (n * hold + (n - 1) * move)) / back)), lap };
}


// ---------- 6.1 alkene stability: heats of hydrogenation ----------
export const HYDRO = [
  { key: 'ethene', name: 'ethylene', subs: 0, dH: 136 },
  { key: 'propene', name: 'propene', subs: 1, dH: 125 },
  { key: 'cisbutene', name: "cis-but-2-eno", subs: 2, dH: 119 },
  { key: 'isobutene', name: "2-metilpropeno", subs: 2, dH: 118 },
  { key: 'transbutene', name: "trans-but-2-eno", subs: 2, dH: 115 },
  { key: 'trisub', name: "2-metilbut-2-eno", subs: 3, dH: 112 },
  { key: 'tetrasub', name: "2,3-dimetilbut-2-eno", subs: 4, dH: 110 },
];
export const HEAT = { hold: 2.2, move: 0.8 };
export const heatAt = c => steps(c, HYDRO.length, HEAT.hold, HEAT.move);
export const cisTrans = () => HYDRO[2].dH - HYDRO[4].dH;     // kJ/mol: trans is more stable

// ---------- 6.2 HBr adds to propene: H to the CH₂ end, through the secondary carbocation ----------
export const HBR = { states: ["propeno + HBr", "carbocatión secundario", '2-bromopropane'], hold: 1.4, move: 1.8 };
export const hbrAt = c => run(c, 3, HBR.hold, HBR.move);
// schematic profiles: reaction coordinate 0 … 2
export const PATH2 = [[0, 1.2], [0.5, 4.0], [1, 2.6], [1.5, 3.1], [2, 0.3]];   // through the secondary cation
export const PATH1 = [[0, 1.2], [0.5, 5.0], [1, 4.0], [1.5, 4.4], [2, 0.6]];   // through the primary cation

// ---------- 6.3 adding water three ways ----------
export const HYDRATION = [
  { name: "hidratación catalizada por ácido", reagent: "H₂O, H₂SO₄", product: 'isopropanol', where: "Markovnikov", stereo: "ninguna (vía carbocatión)", rearranges: true },
  { name: "oximercuración–desmercuración", reagent: "1. Hg(OAc)₂, H₂O  2. NaBH₄", product: 'isopropanol', where: "Markovnikov", stereo: "adición anti, y luego se sustituye el Hg", rearranges: false },
  { name: "hidroboración–oxidación", reagent: "1. BH₃, THF  2. H₂O₂, NaOH", product: 'propanol', where: 'non-Markovnikov', stereo: 'syn', rearranges: false },
];
export const HYD = { hold: 2.4, move: 0.8 };
export const hydAt = c => steps(c, HYDRATION.length, HYD.hold, HYD.move);

// ---------- 6.4 Br₂ adds anti, through a bromonium ion ----------
export const BR2 = { states: ["etileno + Br₂", "ion bromonio + Br⁻", "el Br⁻ da la vuelta", '1,2-dibromoethane'], hold: 1.2, move: 1.6 };
export const br2At = c => run(c, 4, BR2.hold, BR2.move);

// ---------- 6.5 hydrogenation on a metal surface: both H's from below (syn) ----------
export const H2 = { states: ["etileno sobre el metal", 'adsorbed', "se adicionaron los dos H", "sale el etano"], hold: 1.2, move: 1.6 };
export const h2At = c => run(c, 4, H2.hold, H2.move);

// ---------- 6.6 alkynes ----------
export const ALKYNE = { pKa: { ethyne: 25, ammonia: 38, ethene: 44 } };
export const ALK = { hold: 2.6, move: 0.9 };
export const alkAt = c => steps(c, 2, ALK.hold, ALK.move);

export const STILL = { heat: 0.5, hbr: 3.9, hyd: 7.0, br2: 3.6, h2: 6.6, alkyne: 1 };
export const tOf = (s, k) => s.reduced ? STILL[k] : s.c;
