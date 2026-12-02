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
      case 'burn': { const k = M.burnU(t); return `${k > 0.9 ? 'products' : k > 0.05 ? "結合の切断と生成" : 'reactants'}
CH₄ 1 mol あたり：完全燃焼 ${f(-M.FUELS.ch4.dHc, 0)} kJ   COまで ${f(M.Q_CO, 0)} kJ`; }
      case 'oxy': { const x = M.oxyX(t); return `C₈H₁₈ あたりの O₂ ${f(x, 2)} mol
C ${f(M.soot(x), 2)}   CO ${f(M.co(x), 2)}   CO₂ ${f(M.co2(x), 2)} mol`; }
      case 'fossil': return M.FOSSIL.map(F => `${F.name} ${f(M.co2PerMJ(F.key), 0)} g CO₂/MJ`).join('\n');
      case 'energy': { const k = M.scatNow(t); return `${M.FUELS[k].name}：${f(M.specE(k))} MJ/kg
${f(M.densE(k))} MJ/L（${M.FUELS[k].as}）`; }
      case 'bio': return `${M.BIO_STAGES[M.bioStage(t)]}
取り込まれた炭素 6、放出された炭素 2 + 4`;
      case 'cell': return `H₂ あたりの電子 ${M.E_PER.h2}   CH₃OH あたり ${M.E_PER.meoh}
H₂ 1 kg あたりの水 ${f(M.H2O_PER_KG_H2, 2)} kg`;
    }
    return '';
  },
});
