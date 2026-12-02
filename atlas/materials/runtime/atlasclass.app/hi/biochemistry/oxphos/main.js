// Chapter 6: oxidative phosphorylation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const STAGE = ['NADH', "संकुल I", 'ubiquinone', "संकुल III", "साइटोक्रोम c", "संकुल IV", 'O₂'];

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
      case 'chain': return page.look?.block ? "साइनाइड: संकुल IV अवरुद्ध\nइलेक्ट्रॉन प्रवाह नहीं, पंपन नहीं" : `इलेक्ट्रॉन ${STAGE[Math.min(Math.round(Math.min(M.chainAt(c) / 4, 1) * 6), 6)]} पर
प्रति NADH ${M.H_NADH} H⁺ बाहर`;
      case 'pmf': return `ΔpH ${M.PMF.dpH}, Δψ ${M.PMF.dpsi} V
प्रति H⁺ ${M.dGH.toFixed(1)} kJ/mol`;
      case 'synthase': return `रोटर ${Math.round(M.synAngle(c) * 180 / Math.PI)}°
प्रति चक्कर ${M.SYN.c} H⁺ → ${M.SYN.perTurn} ATP`;
      case 'tally': return `प्रति ग्लूकोज़: ${M.total(1)} ATP
(ग्लिसरॉल 3-फॉस्फेट शटल से ${M.total(2)})`;
    }
    return '';
  },
});
