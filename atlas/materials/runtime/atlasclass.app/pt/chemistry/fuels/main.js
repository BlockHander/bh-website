// IB Chemistry Reactivity 1.3: energy from fuels, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 11, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const t = M.tOf(s, page.scene);
    switch (page.scene) {
      case 'burn': { const k = M.burnU(t); return `${k > 0.9 ? 'products' : k > 0.05 ? "ligações se rompendo e se formando" : 'reactants'}
por mol de CH₄: completa ${f(-M.FUELS.ch4.dHc, 0)} kJ   a CO ${f(M.Q_CO, 0)} kJ`; }
      case 'oxy': { const x = M.oxyX(t); return `O₂ por C₈H₁₈ ${f(x, 2)} mol
C ${f(M.soot(x), 2)}   CO ${f(M.co(x), 2)}   CO₂ ${f(M.co2(x), 2)} mol`; }
      case 'fossil': return M.FOSSIL.map(F => `${F.name} ${f(M.co2PerMJ(F.key), 0)} g de CO₂/MJ`).join('\n');
      case 'energy': { const k = M.scatNow(t); return `${M.FUELS[k].name}: ${f(M.specE(k))} MJ/kg
${f(M.densE(k))} MJ/L (${M.FUELS[k].as})`; }
      case 'bio': return `${M.BIO_STAGES[M.bioStage(t)]}
carbono absorvido 6, devolvido 2 + 4`;
      case 'cell': return `elétrons por H₂ ${M.E_PER.h2}   por CH₃OH ${M.E_PER.meoh}
água por kg de H₂ ${f(M.H2O_PER_KG_H2, 2)} kg`;
    }
    return '';
  },
});
