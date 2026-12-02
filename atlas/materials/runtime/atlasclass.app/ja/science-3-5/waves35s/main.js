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
      case 'wave': return `波長${M.LAMBDA} m · ふれはば${M.AMP} m
うきの下を通った山：${M.passed(c)}`;
      case 'compare': return `小さい波${M.SMALL} m、大きい波${M.BIG} m
大きい波は${M.TIMES}倍の高さ`;
      case 'morse': { const k = M.flashAt(c); return k < 0 ? `${M.WORD}：ランプは消えている` : `${M.WORD}：${M.WORD[M.FLASHES.list[k][2]]}を送信中、${M.FLASHES.list[k][1] === 1 ? 'dot' : 'dash'}`; }
      case 'pixels': return `受け取ったます：${M.CELLS}のうち${M.sent(c)}
絵の中の1：${M.ONES}`;
    }
    return '';
  },
});
