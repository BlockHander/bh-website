// Chapter 6: oxidative phosphorylation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const STAGE = ['NADH', 'Complex I', 'ubiquinone', 'Complex III', 'cytochrome c', 'Complex IV', 'O₂'];

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['block'],
  buildWorld,
  // the still moment (reduced motion): the electrons between Complexes III and IV, a third of the way round the rotor
  state: (clock, reduced) => ({ c: reduced ? 3.1 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'ladder': return `NADH → O₂: ΔE°′ ${(M.LADDER[3][1] - M.LADDER[0][1]).toFixed(3)} V\nΔG°′ ${M.dGtotal.toFixed(1).replace('-', '−')} kJ/mol`;
      case 'chain': return page.look?.block ? 'cyanide: Complex IV blocked\nno electron flow, no pumping' : `electrons at ${STAGE[Math.min(Math.round(Math.min(M.chainAt(c) / 4, 1) * 6), 6)]}\n${M.H_NADH} H⁺ out per NADH`;
      case 'pmf': return `ΔpH ${M.PMF.dpH}, Δψ ${M.PMF.dpsi} V\n${M.dGH.toFixed(1)} kJ/mol per H⁺`;
      case 'synthase': return `rotor ${Math.round(M.synAngle(c) * 180 / Math.PI)}°\n${M.SYN.c} H⁺ → ${M.SYN.perTurn} ATP per turn`;
      case 'tally': return `per glucose: ${M.total(1)} ATP\n(${M.total(2)} by the glycerol 3-phosphate shuttle)`;
    }
    return '';
  },
});
