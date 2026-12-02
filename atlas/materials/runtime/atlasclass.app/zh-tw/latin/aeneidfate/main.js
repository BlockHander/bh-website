// Chapter 5: the Aeneid, Books 4 to 12, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': return "從迦太基到台伯河\n第 4 至 7 卷";
      case 'city': return "4.86–89：工程\n懸而未決";
      case 'fama': return `4.173: ${M.PATTERN['4.173']} + ¯ ×\n4.181: ${M.PATTERN['4.181']} + ¯ ×`;
      case 'speech': return `狄多：${M.DIDO_SP.length} 行，其中 ${M.QUESTIONS.length} 行是問句
埃涅阿斯：${M.AEN_SP.length} 行`;
      case 'shade': return "6.469: illa solo fixos\noculos aversa tenebat";
      case 'parade': return "parcere subiectis\net debellare superbos";
      case 'latium': return "7.808: illa vel intactae\nsegetis per summa volaret";
      case 'camilla': return `11.563: ${M.PATTERN['11.563']} + ¯ ×
infelix fugit in iaculo`;
      case 'bargain': return `留下：${M.KEEP.length} · 墜落：${M.LOSE.length}
occiditque sinas cum nomine Troia`;
      case 'duel': return `${M.LAYERS}層的盾牌
Pallas, Pallas`;
    }
    return '';
  },
});
