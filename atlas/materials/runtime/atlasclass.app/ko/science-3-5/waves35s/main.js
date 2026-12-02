// Chapter 5: waves and information, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the float near a crest, the lamp on, most of the heart sent
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'wave': return `파장 ${M.LAMBDA} m · 진폭 ${M.AMP} m
부표를 지나간 마루: ${M.passed(c)}`;
      case 'compare': return `작은 파동 ${M.SMALL} m, 큰 파동 ${M.BIG} m
큰 파동은 ${M.TIMES}배 높아요`;
      case 'morse': { const k = M.flashAt(c); return k < 0 ? `${M.WORD}: 전등 꺼짐` : `${M.WORD}: ${M.WORD[M.FLASHES.list[k][2]]} 보내는 중, ${M.FLASHES.list[k][1] === 1 ? 'dot' : 'dash'}`; }
      case 'pixels': return `받은 칸: ${M.CELLS}칸 중 ${M.sent(c)}칸
그림 속 1의 수: ${M.ONES}`;
    }
    return '';
  },
});
