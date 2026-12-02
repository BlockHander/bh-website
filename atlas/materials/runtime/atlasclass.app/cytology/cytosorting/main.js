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
      case 'comp': return `cytosol ${M.VOLUME[0][1]}%   mitochondria ${M.VOLUME[1][1]}%\n${M.COUNTS[0][1].toLocaleString('en-US')} mitochondria per liver cell`;
      case 'signals': { const s = M.SIGNALS[M.sigAt(c)]; return `${s.seq.length > 14 ? s.seq.slice(0, 14) + '…' : s.seq} (${s.where})\n→ ${s.to}`; }
      case 'pore': return `step ${M.poreStage(c) + 1} of 5\n${M.poreStep(c)}`;
      case 'srp': return `step ${M.erStage(c) + 1} of 6\n${M.erStep(c)}`;
      case 'mito': return `step ${M.mitoStage(c) + 1} of 5\n${M.mitoStep(c)}`;
    }
    return '';
  },
});
