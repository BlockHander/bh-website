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
      case 'open': { const k = M.cycle(s, 'open', M.ELEMENTS.length).k; return `yếu tố ${k + 1} trên ${M.ELEMENTS.length}
${M.ELEMENTS[k][0]}`; }
      case 'emph': { const w = M.WAYS[M.emphAt(s).k]; return `nhấn mạnh bằng ${w[0]}
${w[1]}`; }
      case 'unity': { const v = M.sweep(M.U(s, 'unity')); return `${M.MOTIFS} squares\n${v < 0.15 ? "giống hệt nhau" : v > 0.85 ? "đa dạng, vẫn là một họ" : 'changing'}`; }
      case 'contrast': { const k = M.groundAt(s); return `bậc nền ${k}, bậc hình vuông ${M.FIG_STEP}
độ tương phản: ${M.contrastOf(k, M.FIG_STEP)} bậc`; }
      case 'balance': { const b = M.balanceAt(s); return b < 0.5 ? `đối xứng
${M.torque(M.SYM)} = ${M.torque(M.SYM)}` : `bất đối xứng
${M.ASYM.big.w} × ${M.ASYM.big.d} = ${M.ASYM.small.w} × ${M.ASYM.small.d}`; }
      case 'prop': return `${M.headsAt(s)} trên ${M.HEADS} đầu
mắt nằm ở nửa chiều cao đầu`;
    }
    return '';
  },
});
