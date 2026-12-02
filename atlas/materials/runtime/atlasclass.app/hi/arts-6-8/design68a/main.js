// Chapter 1 of Art and Music 6–8: elements and principles of design, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const k = M.cycle(s, 'open', M.ELEMENTS.length).k; return `तत्व ${k + 1} में से ${M.ELEMENTS.length}
${M.ELEMENTS[k][0]}`; }
      case 'emph': { const w = M.WAYS[M.emphAt(s).k]; return `${w[0]} से बल
${w[1]}`; }
      case 'unity': { const v = M.sweep(M.U(s, 'unity')); return `${M.MOTIFS} squares\n${v < 0.15 ? "सब एक जैसे" : v > 0.85 ? "विविध, फिर भी एक परिवार" : 'changing'}`; }
      case 'contrast': { const k = M.groundAt(s); return `पृष्ठभूमि का चरण ${k}, वर्ग का चरण ${M.FIG_STEP}
विरोधाभास: ${M.contrastOf(k, M.FIG_STEP)} चरण`; }
      case 'balance': { const b = M.balanceAt(s); return b < 0.5 ? `सममित
${M.torque(M.SYM)} = ${M.torque(M.SYM)}` : `असममित
${M.ASYM.big.w} × ${M.ASYM.big.d} = ${M.ASYM.small.w} × ${M.ASYM.small.d}`; }
      case 'prop': return `${M.HEADS} में से ${M.headsAt(s)} सिर
आँखें सिर के ठीक बीच में`;
    }
    return '';
  },
});
