// Chapter 6: body structures and senses, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the lamp on, the heart mid-beat, the message on its way
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'plant': return "물: 뿌리 → 줄기 → 잎";
      case 'body': return `심장: 1분에 ${M.perMinute(M.BEAT)}번 뛰어요
폐: 1분에 ${M.perMinute(M.BREATH)}번 숨 쉬어요`;
      case 'see': return M.lampOn(c) ? "전등 켜짐: 빛이 사과에 부딪혀요\n눈이 사과를 봐요" : "전등 꺼짐: 빛이 없어요\n눈에 아무것도 보이지 않아요";
      case 'react': return M.STEP(c);
    }
    return '';
  },
});
