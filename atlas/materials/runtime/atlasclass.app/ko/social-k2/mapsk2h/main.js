// Chapter 3 of Social Studies K–2: maps and globes, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return `대륙 ${M.CONTINENTS.length}개
대양 ${M.OCEANS.length}개`;
      case 'above': return M.flat1(c) > 0.5 ? "위에서 본 모습: 지도" : "마을";
      case 'key': return `${M.KEY2[M.key2(c)][1]} = ${M.KEY2[M.key2(c)][0]}`;
      case 'compass': return `${M.dir3(c)}\n${Math.round(M.walk3(c) * 10) / 10} blocks`;
      case 'land': return M.FORMS4[M.form4(c)][0];
      case 'world': return `마주 보는 쪽: ${M.facing(c)}`;
    }
    return '';
  },
});
