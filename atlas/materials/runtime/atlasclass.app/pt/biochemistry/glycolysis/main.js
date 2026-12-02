// Chapter 4: glycolysis, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x);

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: ['gng'],
  buildWorld,
  // the still moment (reduced motion): the carbons split into two halves, mid-way down the payoff phase
  state: (clock, reduced) => ({ c: reduced ? 9.8 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'atp': return `ΔG°′ ${M.ATP.dG0} kJ/mol
em uma hemácia ${M.dGcell.toFixed(1)} kJ/mol`;
      case 'path': { const t = M.tally(c); return `etapas concluídas ${t.k} de ${M.MOVES.length}
ATP líquido ${sgn(t.atp) || '0'}   NADH ${t.nadh}`; }
      case 'profile': { const s = M.STEPS[Math.floor(c / 1.6) % M.STEPS.length]; return `etapa ${s[0]}: ${s[2]}
ΔG°′ ${sgn(s[3])}   ΔG ${sgn(s[4])} kJ/mol`; }
      case 'pfk': return `K0.5 da PFK-1 ${M.pfkK(c).toFixed(1)} mM
${M.pfkK(c) > (M.PFK.lowATP + M.PFK.highATP) / 2 ? "ATP alto: desacelerando" : "ATP baixo: em funcionamento"}`;
      case 'ferm': return `glicose → 2 lactato
2 ATP líquidos, nenhum NADH líquido`;
    }
    return '';
  },
});
