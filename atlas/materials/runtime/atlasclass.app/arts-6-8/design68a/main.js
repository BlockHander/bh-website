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
      case 'open': { const k = M.cycle(s, 'open', M.ELEMENTS.length).k; return `element ${k + 1} of ${M.ELEMENTS.length}\n${M.ELEMENTS[k][0]}`; }
      case 'emph': { const w = M.WAYS[M.emphAt(s).k]; return `emphasis by ${w[0]}\n${w[1]}`; }
      case 'unity': { const v = M.sweep(M.U(s, 'unity')); return `${M.MOTIFS} squares\n${v < 0.15 ? 'all alike' : v > 0.85 ? 'varied, still one family' : 'changing'}`; }
      case 'contrast': { const k = M.groundAt(s); return `ground step ${k}, square step ${M.FIG_STEP}\ncontrast: ${M.contrastOf(k, M.FIG_STEP)} steps`; }
      case 'balance': { const b = M.balanceAt(s); return b < 0.5 ? `symmetrical\n${M.torque(M.SYM)} = ${M.torque(M.SYM)}` : `asymmetrical\n${M.ASYM.big.w} × ${M.ASYM.big.d} = ${M.ASYM.small.w} × ${M.ASYM.small.d}`; }
      case 'prop': return `${M.headsAt(s)} of ${M.HEADS} heads\neyes halfway down the head`;
    }
    return '';
  },
});
