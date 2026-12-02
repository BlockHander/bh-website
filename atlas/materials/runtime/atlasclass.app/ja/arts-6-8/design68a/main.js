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
      case 'open': { const k = M.cycle(s, 'open', M.ELEMENTS.length).k; return `要素 ${k + 1} / ${M.ELEMENTS.length}
${M.ELEMENTS[k][0]}`; }
      case 'emph': { const w = M.WAYS[M.emphAt(s).k]; return `${w[0]}による強調
${w[1]}`; }
      case 'unity': { const v = M.sweep(M.U(s, 'unity')); return `${M.MOTIFS} squares\n${v < 0.15 ? "すべて同じ" : v > 0.85 ? "ちがいはあるが、同じ仲間" : 'changing'}`; }
      case 'contrast': { const k = M.groundAt(s); return `背景の段階 ${k}、正方形の段階 ${M.FIG_STEP}
コントラスト：${M.contrastOf(k, M.FIG_STEP)} 段階`; }
      case 'balance': { const b = M.balanceAt(s); return b < 0.5 ? `左右対称
${M.torque(M.SYM)} = ${M.torque(M.SYM)}` : `非対称
${M.ASYM.big.w} × ${M.ASYM.big.d} = ${M.ASYM.small.w} × ${M.ASYM.small.d}`; }
      case 'prop': return `${M.headsAt(s)} / ${M.HEADS} 頭身
目は頭の半分の高さ`;
    }
    return '';
  },
});
