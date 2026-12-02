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
      case 'comp': return `세포질 ${M.VOLUME[0][1]}%   미토콘드리아 ${M.VOLUME[1][1]}%
간세포 하나당 미토콘드리아 ${M.COUNTS[0][1].toLocaleString('en-US')}개`;
      case 'signals': { const s = M.SIGNALS[M.sigAt(c)]; return `${s.seq.length > 14 ? s.seq.slice(0, 14) + '…' : s.seq} (${s.where})\n→ ${s.to}`; }
      case 'pore': return `5단계 중 ${M.poreStage(c) + 1}단계
${M.poreStep(c)}`;
      case 'srp': return `6단계 중 ${M.erStage(c) + 1}단계
${M.erStep(c)}`;
      case 'mito': return `5단계 중 ${M.mitoStage(c) + 1}단계
${M.mitoStep(c)}`;
    }
    return '';
  },
});
