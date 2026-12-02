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
      case 'sides': return `人口: 連邦 ${M.SIDES.unionPop} 百万人 · 南部連合 ${M.SIDES.csaPop} 百万人
工業製品: ${M.SIDES.unionMfg}% · ${100 - M.SIDES.unionMfg}%`;
      case 'map': return page.look.emancip ? `奴隷解放宣言、${M.EP.date}` : page.look.end ? `リー将軍の降伏、${M.END.appomattox}` : page.look.anaconda ? "アナコンダ計画: 海上封鎖と河川の制圧" : `連邦の州 ${M.SIDES.unionStates} · 南部連合の州 ${M.SIDES.csaStates}`;
      default: return '';
    }
  },
});
