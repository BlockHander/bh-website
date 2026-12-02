// Chapter 5: kinetics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
// 3.47×10⁻⁵, for the plain-text readout
const sci = (x, d = 2) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(d)}×10${String(e).replace(/./g, ch => SUP[ch])}`; };
const words = { wrong: 'try 1: O end first', slow: 'try 2: too slow', good: 'try 3: right way, fast enough' };

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'decay': { const t = M.decayT(M.clk(s, 'decay')); return `t ${t.toFixed(0)} s   [N₂O₅] ${M.A(t).toFixed(4)} M\n−Δ[N₂O₅]/Δt ${sci(M.useRate(t))} M/s\nΔ[NO₂]/Δt ${sci(2 * M.useRate(t))} M/s`; }
      case 'initial': { const t = M.initT(M.clk(s, 'initial')); return `t ${t.toFixed(2)} s\ninitial rates ${M.RATES0.map(r => (r * 1000).toFixed(0)).join(' · ')} ×10⁻³ M/s`; }
      case 'plots': { const t = M.plotsT(M.clk(s, 'plots')), a = M.A(t); return `t ${t.toFixed(0)} s   ${M.halfLives(t).toFixed(2)} half-lives\n[A] ${a.toFixed(4)} M   ln[A] ${Math.log(a).toFixed(3)}   1/[A] ${(1 / a).toFixed(1)} M⁻¹`; }
      case 'pairs': return `possible A–B pairs  ${M.PAIRS.left[0] * M.PAIRS.left[1]} | ${M.PAIRS.right[0] * M.PAIRS.right[1]}\nrate ∝ [A][B]: twice the A, twice the rate`;
      case 'collide': { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return `${words[M.collTry(M.clk(s, 'collide')).kind]}\nT ${T.toFixed(0)} K   fraction with E ≥ Eₐ ${M.above(M.MB.Ea, T).toFixed(3)}`; }
      case 'profile': return `Eₐ ${M.PROF.Ea} kJ/mol   ΔH ${M.PROF.dH} kJ/mol\nEₐ of the reverse ${M.EaRev} kJ/mol`;
      case 'mech': { const n = M.mechStep(M.mechT(M.clk(s, 'mech'))); return n === 1 ? 'step 1 (slow): NO₂ + NO₂ → NO₃ + NO' : n === 2 ? 'step 2 (fast): NO₃ + CO → NO₂ + CO₂' : n === 1.5 ? 'NO₃, the intermediate, waits for a CO' : 'net: NO₂ + CO → NO + CO₂'; }
      case 'pre': return `K₁ ${M.PRE.K1} M⁻¹   k₂ ${M.PRE.k2} M⁻¹ s⁻¹\nk = k₂K₁ = ${sci(M.PRE_KOBS, 1)} M⁻² s⁻¹`;
      case 'multi': return `ΔH ${M.MULTI_DH.toFixed(0)} kJ/mol\nrate = k[NO₂]²: set by step 1`;
      case 'cat': return `Eₐ ${M.CAT.Ea} → ${M.CAT.EaCat} kJ/mol   ΔH ${M.CAT.dH} kJ either way\nk larger by about ${sci(M.SPEEDUP, 1)} at ${M.CAT.T} K`;
    }
    return '';
  },
});
