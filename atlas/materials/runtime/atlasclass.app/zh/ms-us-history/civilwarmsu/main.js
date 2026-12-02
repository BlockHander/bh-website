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
      case 'sides': return `人口:联邦 ${M.SIDES.unionPop} 百万 · 邦联 ${M.SIDES.csaPop} 百万
工厂产品:${M.SIDES.unionMfg}% · ${100 - M.SIDES.unionMfg}%`;
      case 'map': return page.look.emancip ? `《解放奴隶宣言》,${M.EP.date}` : page.look.end ? `李将军投降,${M.END.appomattox}` : page.look.anaconda ? "蟒蛇计划:封锁海岸和控制河流" : `${M.SIDES.unionStates} 个联邦州 · ${M.SIDES.csaStates} 个邦联州`;
      default: return '';
    }
  },
});
