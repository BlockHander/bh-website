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
      case 'open': { const k = M.cycle(s, 'open', M.ELEMENTS.length).k; return `요소 ${M.ELEMENTS.length}개 중 ${k + 1}번
${M.ELEMENTS[k][0]}`; }
      case 'emph': { const w = M.WAYS[M.emphAt(s).k]; return `${w[0]}에 의한 강조
${w[1]}`; }
      case 'unity': { const v = M.sweep(M.U(s, 'unity')); return `${M.MOTIFS} squares\n${v < 0.15 ? "모두 같음" : v > 0.85 ? "다양하지만 여전히 한 가족" : 'changing'}`; }
      case 'contrast': { const k = M.groundAt(s); return `바탕 ${k}단계, 사각형 ${M.FIG_STEP}단계
대비: ${M.contrastOf(k, M.FIG_STEP)}단계`; }
      case 'balance': { const b = M.balanceAt(s); return b < 0.5 ? `대칭
${M.torque(M.SYM)} = ${M.torque(M.SYM)}` : `비대칭
${M.ASYM.big.w} × ${M.ASYM.big.d} = ${M.ASYM.small.w} × ${M.ASYM.small.d}`; }
      case 'prop': return `머리 ${M.HEADS}개 중 ${M.headsAt(s)}번째
눈은 머리 높이의 가운데에`;
    }
    return '';
  },
});
