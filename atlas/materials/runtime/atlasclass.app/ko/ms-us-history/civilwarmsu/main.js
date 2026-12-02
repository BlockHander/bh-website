// US History and Civics, chapter 9: the Civil War, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: ['anaconda', 'emancip', 'end'],
  buildWorld,
  // reduced motion: the bars up, the blockade and the march drawn
  state: (clock, reduced) => ({ c: reduced ? 10 : clock }),
  readout(_, page) {
    switch (page.scene) {
      case 'sides': return `인구: 북부 ${M.SIDES.unionPop}백만 · 남부연합 ${M.SIDES.csaPop}백만
공장 생산품: ${M.SIDES.unionMfg}% · ${100 - M.SIDES.unionMfg}%`;
      case 'map': return page.look.emancip ? `노예 해방 선언, ${M.EP.date}` : page.look.end ? `리가 항복하다, ${M.END.appomattox}` : page.look.anaconda ? "아나콘다 계획: 봉쇄와 강" : `북부 ${M.SIDES.unionStates}개 주 · 남부연합 ${M.SIDES.csaStates}개 주`;
      default: return '';
    }
  },
});
