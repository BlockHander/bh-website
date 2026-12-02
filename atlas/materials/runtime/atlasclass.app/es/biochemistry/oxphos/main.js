// Chapter 6: oxidative phosphorylation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const STAGE = ['NADH', "Complejo I", 'ubiquinone', "Complejo III", "citocromo c", "Complejo IV", 'O₂'];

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
      case 'chain': return page.look?.block ? "cianuro: Complejo IV bloqueado\nsin flujo de electrones ni bombeo" : `electrones en ${STAGE[Math.min(Math.round(Math.min(M.chainAt(c) / 4, 1) * 6), 6)]}
${M.H_NADH} H⁺ hacia afuera por NADH`;
      case 'pmf': return `ΔpH ${M.PMF.dpH}, Δψ ${M.PMF.dpsi} V
${M.dGH.toFixed(1)} kJ/mol por H⁺`;
      case 'synthase': return `rotor ${Math.round(M.synAngle(c) * 180 / Math.PI)}°
${M.SYN.c} H⁺ → ${M.SYN.perTurn} ATP por vuelta`;
      case 'tally': return `por glucosa: ${M.total(1)} ATP
(${M.total(2)} con la lanzadera del glicerol 3-fosfato)`;
    }
    return '';
  },
});
