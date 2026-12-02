// Chapter 4: reading informational text, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'table': return `主旨由 ${M.KEY.length} 個重點細節支撐`;
      case 'features': return `${M.FEATURES[M.feat2(c)][0]}: ${M.FEATURES[M.feat2(c)][1]}`;
      case 'structure': return `${M.STRUCT[M.struct3(c)][0]}\n${M.STRUCT[M.struct3(c)][1]}`;
      case 'domino': { const k = M.CHAIN.filter((_, i) => M.fall4(c, i) > 0.5).length; return `第 ${Math.max(k, 1)} 步,共 ${M.CHAIN.length} 步:${M.CHAIN[Math.max(k, 1) - 1]}`; }
      case 'support': return `${M.REASONS.length} 個理由中,有 ${M.REASONS.filter(r => r.evidence).length} 個有證據`;
      case 'accounts': return "第一手:當時在場\n第二手:事後才知道";
    }
    return '';
  },
});
