// Chapter 3: protein sorting, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the chain halfway through the translocon, the cargo in the pore
  state: (clock, reduced) => ({ c: reduced ? 6 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'comp': return `कोशिकाद्रव्य ${M.VOLUME[0][1]}%   माइटोकॉन्ड्रिया ${M.VOLUME[1][1]}%
प्रति यकृत कोशिका ${M.COUNTS[0][1].toLocaleString('en-US')} माइटोकॉन्ड्रिया`;
      case 'signals': { const s = M.SIGNALS[M.sigAt(c)]; return `${s.seq.length > 14 ? s.seq.slice(0, 14) + '…' : s.seq} (${s.where})\n→ ${s.to}`; }
      case 'pore': return `5 में से चरण ${M.poreStage(c) + 1}
${M.poreStep(c)}`;
      case 'srp': return `6 में से चरण ${M.erStage(c) + 1}
${M.erStep(c)}`;
      case 'mito': return `5 में से चरण ${M.mitoStage(c) + 1}
${M.mitoStep(c)}`;
    }
    return '';
  },
});
