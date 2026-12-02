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
      case 'comp': return `bào tương ${M.VOLUME[0][1]}%   ti thể ${M.VOLUME[1][1]}%
${M.COUNTS[0][1].toLocaleString('en-US')} ti thể mỗi tế bào gan`;
      case 'signals': { const s = M.SIGNALS[M.sigAt(c)]; return `${s.seq.length > 14 ? s.seq.slice(0, 14) + '…' : s.seq} (${s.where})\n→ ${s.to}`; }
      case 'pore': return `bước ${M.poreStage(c) + 1} trên 5
${M.poreStep(c)}`;
      case 'srp': return `bước ${M.erStage(c) + 1} trên 6
${M.erStep(c)}`;
      case 'mito': return `bước ${M.mitoStage(c) + 1} trên 5
${M.mitoStep(c)}`;
    }
    return '';
  },
});
