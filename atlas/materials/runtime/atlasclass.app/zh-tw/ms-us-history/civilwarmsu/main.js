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
      case 'sides': return `人口:北方聯邦 ${M.SIDES.unionPop} 百萬 · 南方邦聯 ${M.SIDES.csaPop} 百萬
工廠產品:${M.SIDES.unionMfg}% · ${100 - M.SIDES.unionMfg}%`;
      case 'map': return page.look.emancip ? `解放奴隸宣言,${M.EP.date}` : page.look.end ? `李將軍投降,${M.END.appomattox}` : page.look.anaconda ? "蟒蛇計畫:封鎖與河流" : `${M.SIDES.unionStates} 個北方聯邦州 · ${M.SIDES.csaStates} 個南方邦聯州`;
      default: return '';
    }
  },
});
