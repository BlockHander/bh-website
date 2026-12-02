// Gene regulation model: every rule and number the pages quote and the figure draws. Pure data and functions; each
// scene reads one clock (seconds) through phase(), the fraction of its loop it is at.
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const phase = (c, run) => ((c % run) + run) % run / run;
export const FADE = 0.92;
export const loopScale = u => u < FADE ? 1 : u < (1 + FADE) / 2 ? 1 - ease((u - FADE) / ((1 - FADE) / 2)) : ease((u - (1 + FADE) / 2) / ((1 - FADE) / 2));
export const resetting = u => u >= (1 + FADE) / 2;
const window_ = (u, a, b, r) => smooth(a, a + r, u) * (1 - smooth(b, b + r, u));   // 0 → 1 over [a, a + r], back to 0 over [b, b + r]

// ---------- 5.1 the lac operon: lactose arrives, the repressor lets go, lacZYA is transcribed, lactose is used up ----------
export const LAC = { run: 16, arrive: 0.12, release: 0.28, tx: [0.34, 0.74], gone: 0.78, rebind: 0.84 };
export const lacState = c => {
  const u = phase(c, LAC.run);
  return { u, lactose: window_(u, LAC.arrive, LAC.gone, 0.06), off: window_(u, LAC.release, LAC.rebind, 0.06), tx: u > LAC.tx[0] && u < LAC.tx[1] };
};
export const GENES = ['lacI', 'P', 'O', 'lacZ', 'lacY', 'lacA'];
export const PRODUCTS = { lacI: 'repressor', lacZ: 'β-galactosidase', lacY: 'permease', lacA: 'transacetylase' };

// ---------- 5.2 partial diploids: does a cell make β-galactosidase? ----------
// a copy of the operon: I ('+', '-', 's'), O ('+', 'c'), Z ('+', '-'); a partial diploid is [chromosome, F′]
// The repressor diffuses (acts in trans): Iˢ makes one that ignores inducer; I⁺ one that inducer releases; I⁻ none.
// The operator acts only on its own copy (cis): Oᶜ cannot bind repressor.
export function betaGal(copies, inducer) {
  const supers = copies.some(k => k.I === 's'), normal = copies.some(k => k.I === '+');
  const repressed = O => O === '+' && (supers || (normal && !inducer));
  return copies.some(k => k.Z === '+' && !repressed(k.O));
}
export const parse = s => s.split('/').map(t => { const m = t.trim().match(/I(.)\s*O(.)\s*Z(.)/); return { I: m[1], O: m[2] === 'c' ? 'c' : '+', Z: m[3] }; });
export const MERO = ["I+ O+ Z+", "I- O+ Z+", "I+ Oc Z+", "Is O+ Z+", "I- O+ Z+ / I+ O+ Z-", "I+ Oc Z- / I+ O+ Z+", "I+ Oc Z+ / I+ O+ Z-", "Is O+ Z+ / I+ O+ Z+"];
export const pretty = s => s.replace(/I([+\-s])/g, (_, a) => `<i>I</i><sup>${a === 's' ? 's' : a === '-' ? '−' : '+'}</sup>`).replace(/O([+c])/g, (_, a) => `<i>O</i><sup>${a}</sup>`).replace(/Z([+\-])/g, (_, a) => `<i>Z</i><sup>${a === '-' ? '−' : '+'}</sup>`).replace(/ \/ /, ' / F′ ');
// the figure's partial diploid: chromosome Iᐩ Oᶜ Z⁻, F′ Iᐩ Oᐩ Zᐩ; the inducer is added halfway through each loop
export const FIG_MERO = "I+ Oc Z- / I+ O+ Z+";
export const MERO_RUN = 16;
export const induced = c => phase(c, MERO_RUN) >= 0.5;

// ---------- 5.3 catabolite repression: four conditions ----------
export const CAP = { run: 12 };
export const CONDS = [
  { glucose: true, lactose: false, cAMP: 'low', level: 0, say: "tắt: protein ức chế trên vùng vận hành" },
  { glucose: true, lactose: true, cAMP: 'low', level: 1, say: "thấp: không có CAP" },
  { glucose: false, lactose: false, cAMP: 'high', level: 0, say: "tắt: protein ức chế trên vùng vận hành" },
  { glucose: false, lactose: true, cAMP: 'high', level: 8, say: "cao: CAP–cAMP giúp polymerase" },
];
export const capGrow = c => smooth(0.05, 0.4, phase(c, CAP.run)) * loopScale(phase(c, CAP.run));

// ---------- 5.4 attenuation in the trp operon ----------
export const TRP = { run: 18, leader: 162, peptide: 'MKAIFVLKGWWRTS' };       // leader RNA nt; the 14-amino-acid leader peptide
export const TRP_W = [...TRP.peptide].map((a, i) => a === 'W' ? i + 1 : 0).filter(Boolean);   // Trp at 10 and 11
// two halves of the loop: plenty of tryptophan (ribosome runs on; 3:4 terminator) and little (it stalls; 2:3 forms)
export const trpMode = c => phase(c, TRP.run) < 0.5 ? 'high' : 'low';
export const trpU = c => (phase(c, TRP.run) * 2) % 1;
// where the ribosome is along the leader (0 → 1 across regions 1 and 2), and how far each hairpin has folded
export function trpState(c) {
  const mode = trpMode(c), u = trpU(c), go = smooth(0.05, 0.45, u);
  const rib = mode === 'high' ? 0.15 + 0.55 * go : 0.15 + 0.2 * go;                   // stalls over the Trp codons in region 1
  const fold = smooth(0.45, 0.65, u) * (1 - smooth(0.88, 0.98, u));
  return { mode, rib, h34: mode === 'high' ? fold : 0, h23: mode === 'low' ? fold : 0, rnap: smooth(0.1, 0.8, u), end: mode === 'high' ? 'terminated' : "tiếp tục sang trpE" };
}

// ---------- 5.5 enhancers: DNA loops to bring an activator to the promoter ----------
export const ENH = { run: 14, xe: -3.6, xp: 1.2, bind: [0.08, 0.22], loop: [0.25, 0.5], tx: [0.55, 0.85] };
export const enhState = c => { const u = phase(c, ENH.run); return { u, bind: window_(u, ENH.bind[0], 0.88, 0.12), loop: window_(u, ENH.loop[0], 0.86, 0.22), tx: u > ENH.tx[0] && u < ENH.tx[1] }; };

// ---------- 5.6 X inactivation: a calico's patches ----------
export const XI = { run: 16, cols: 16, rows: 10, founders: 14 };
export const BARR = n => n - 1;                       // inactive Xs (Barr bodies) in a cell with n X chromosomes
// the patches: founder cells at seeded places, each with one X switched off at random; every later cell is the
// clone of its nearest founder, and the sheet fills outward from them over the loop
export const PATCH = (() => {
  let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  const F = Array.from({ length: XI.founders }, () => ({ x: r() * XI.cols, y: r() * XI.rows, orange: r() < 0.5 }));
  const cells = [];
  for (let i = 0; i < XI.rows; i++) for (let j = 0; j < XI.cols; j++) {
    let best = 0, bd = 1e9; F.forEach((f, k) => { const d = Math.hypot(f.x - j - 0.5, f.y - i - 0.5); if (d < bd) { bd = d; best = k; } });
    cells.push({ i, j, orange: F[best].orange, d: bd });
  }
  return { F, cells, dmax: Math.max(...cells.map(c => c.d)) };
})();
export const ORANGE_SHARE = PATCH.cells.filter(c => c.orange).length / PATCH.cells.length;
export const xiGrow = c => smooth(0.05, 0.6, phase(c, XI.run)) * loopScale(phase(c, XI.run));
