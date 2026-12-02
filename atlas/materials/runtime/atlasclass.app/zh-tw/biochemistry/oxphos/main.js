// Chapter 6: oxidative phosphorylation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const STAGE = ['NADH', "複合體 I", 'ubiquinone', "複合體 III", "細胞色素 c", "複合體 IV", 'O₂'];

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['block'],
  buildWorld,
  // the still moment (reduced motion): the electrons between Complexes III and IV, a third of the way round the rotor
  state: (clock, reduced) => ({ c: reduced ? 3.1 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'ladder': return `NADH → O₂:ΔE°′ ${(M.LADDER[3][1] - M.LADDER[0][1]).toFixed(3)} V
ΔG°′ ${M.dGtotal.toFixed(1).replace('-', '−')} kJ/mol`;
      case 'chain': return page.look?.block ? "氰化物:複合體 IV 被阻斷\n沒有電子流動,也沒有質子泵送" : `電子位於 ${STAGE[Math.min(Math.round(Math.min(M.chainAt(c) / 4, 1) * 6), 6)]}
每個 NADH 泵出 ${M.H_NADH} 個 H⁺`;
      case 'pmf': return `ΔpH ${M.PMF.dpH},Δψ ${M.PMF.dpsi} V
每個 H⁺ ${M.dGH.toFixed(1)} kJ/mol`;
      case 'synthase': return `轉子 ${Math.round(M.synAngle(c) * 180 / Math.PI)}°
每圈 ${M.SYN.c} H⁺ → ${M.SYN.perTurn} ATP`;
      case 'tally': return `每個葡萄糖:${M.total(1)} ATP
(經甘油 3-磷酸穿梭為 ${M.total(2)})`;
    }
    return '';
  },
});
