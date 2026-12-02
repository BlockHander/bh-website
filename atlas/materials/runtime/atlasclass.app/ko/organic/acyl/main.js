// Chapter 10: carboxylic acids and their derivatives, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const t = M.tOf(s, page.scene);
    switch (page.scene) {
      case 'tetra': return `CH₃COCl + CH₃O⁻ → CH₃CO₂CH₃ + Cl⁻
${M.AE.states[Math.round(M.aeAt(t).u)]}`;
      case 'dimer': return `아세트산: pKa ${M.ACID.pKa}
끓는점 ${M.ACID.bp} °C`;
      case 'ladder': { const { i, j, u } = M.ldAt(t), l = M.LADDER[u < 0.5 ? i : j]; return `${l.name}: ${l.lg}(으)로 떠남
${l.acid} pKa ${l.pKa}`; }
      case 'fischer': { const n = M.nAt(t); return `K ≈ ${M.FISCHER.K}, 알코올 ${n.toFixed(1)}당량
평형에서 에스터 ${(100 * M.esterYield(n)).toFixed(0)}%`; }
      case 'amide': return "CH₃C(=O)NH₂ ↔ CH₃C(O⁻)=NH₂⁺\nC–N이 부분적으로 이중 결합";
    }
    return '';
  },
});
