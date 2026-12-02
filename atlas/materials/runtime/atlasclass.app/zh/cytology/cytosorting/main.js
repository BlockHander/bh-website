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
      case 'comp': return `细胞质基质 ${M.VOLUME[0][1]}%   线粒体 ${M.VOLUME[1][1]}%
每个肝细胞有 ${M.COUNTS[0][1].toLocaleString('en-US')} 个线粒体`;
      case 'signals': { const s = M.SIGNALS[M.sigAt(c)]; return `${s.seq.length > 14 ? s.seq.slice(0, 14) + '…' : s.seq} (${s.where})\n→ ${s.to}`; }
      case 'pore': return `第 ${M.poreStage(c) + 1} 步,共 5 步
${M.poreStep(c)}`;
      case 'srp': return `第 ${M.erStage(c) + 1} 步,共 6 步
${M.erStep(c)}`;
      case 'mito': return `第 ${M.mitoStage(c) + 1} 步,共 5 步
${M.mitoStep(c)}`;
    }
    return '';
  },
});
