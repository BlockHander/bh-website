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
      case 'open': { const k = M.cycle(s, 'open', M.ELEMENTS.length).k; return `第 ${k + 1} 個元素，共 ${M.ELEMENTS.length} 個
${M.ELEMENTS[k][0]}`; }
      case 'emph': { const w = M.WAYS[M.emphAt(s).k]; return `以${w[0]}強調
${w[1]}`; }
      case 'unity': { const v = M.sweep(M.U(s, 'unity')); return `${M.MOTIFS} squares\n${v < 0.15 ? "全部都一樣" : v > 0.85 ? "有變化，但仍是同一家族" : 'changing'}`; }
      case 'contrast': { const k = M.groundAt(s); return `底色第 ${k} 階，正方形第 ${M.FIG_STEP} 階
對比：${M.contrastOf(k, M.FIG_STEP)} 階`; }
      case 'balance': { const b = M.balanceAt(s); return b < 0.5 ? `對稱
${M.torque(M.SYM)} = ${M.torque(M.SYM)}` : `不對稱
${M.ASYM.big.w} × ${M.ASYM.big.d} = ${M.ASYM.small.w} × ${M.ASYM.small.d}`; }
      case 'prop': return `${M.headsAt(s)} 個頭長，共 ${M.HEADS} 個
眼睛在頭的一半高度`;
    }
    return '';
  },
});
