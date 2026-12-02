// Chapter 6: oxidative phosphorylation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const STAGE = ['NADH', "Kompleks I", 'ubiquinone', "Kompleks III", "sitokrom c", "Kompleks IV", 'O₂'];

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['block'],
  buildWorld,
  // the still moment (reduced motion): the electrons between Complexes III and IV, a third of the way round the rotor
  state: (clock, reduced) => ({ c: reduced ? 3.1 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'ladder': return `NADH → O₂: ΔE°′ ${(M.LADDER[3][1] - M.LADDER[0][1]).toFixed(3)} V
ΔG°′ ${M.dGtotal.toFixed(1).replace('-', '−')} kJ/mol`;
      case 'chain': return page.look?.block ? "sianida: Kompleks IV disekat\ntiada aliran elektron, tiada pengepaman" : `elektron pada ${STAGE[Math.min(Math.round(Math.min(M.chainAt(c) / 4, 1) * 6), 6)]}
${M.H_NADH} H⁺ keluar bagi setiap NADH`;
      case 'pmf': return `ΔpH ${M.PMF.dpH}, Δψ ${M.PMF.dpsi} V
${M.dGH.toFixed(1)} kJ/mol bagi setiap H⁺`;
      case 'synthase': return `rotor ${Math.round(M.synAngle(c) * 180 / Math.PI)}°
${M.SYN.c} H⁺ → ${M.SYN.perTurn} ATP bagi setiap putaran`;
      case 'tally': return `bagi setiap glukosa: ${M.total(1)} ATP
(${M.total(2)} melalui ulang-alik gliserol 3-fosfat)`;
    }
    return '';
  },
});
