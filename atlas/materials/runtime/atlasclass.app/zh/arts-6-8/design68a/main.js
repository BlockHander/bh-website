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
      case 'open': { const k = M.cycle(s, 'open', M.ELEMENTS.length).k; return `第 ${k + 1} 个要素，共 ${M.ELEMENTS.length} 个
${M.ELEMENTS[k][0]}`; }
      case 'emph': { const w = M.WAYS[M.emphAt(s).k]; return `用${w[0]}来强调
${w[1]}`; }
      case 'unity': { const v = M.sweep(M.U(s, 'unity')); return `${M.MOTIFS} squares\n${v < 0.15 ? "全都相同" : v > 0.85 ? "有变化，仍是一家人" : 'changing'}`; }
      case 'contrast': { const k = M.groundAt(s); return `背景第 ${k} 级，方块第 ${M.FIG_STEP} 级
对比：${M.contrastOf(k, M.FIG_STEP)} 级`; }
      case 'balance': { const b = M.balanceAt(s); return b < 0.5 ? `对称
${M.torque(M.SYM)} = ${M.torque(M.SYM)}` : `不对称
${M.ASYM.big.w} × ${M.ASYM.big.d} = ${M.ASYM.small.w} × ${M.ASYM.small.d}`; }
      case 'prop': return `${M.headsAt(s)} 个头长，共 ${M.HEADS} 个
眼睛在头的一半高度`;
    }
    return '';
  },
});
