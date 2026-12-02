// World History 6–7, chapter 2: Mesopotamia, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['emp'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 11 : clock }),   // 11 s: the canals running, Babylon on the map, a full tablet row
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { if (!(page.look.emp > 0.5)) return "底格里斯河和幼發拉底河\n肥沃月彎"; const e = M.EMPIRES[M.empIndex(c)]; return `${e.name}
約 ${M.bce(e.from)}–${M.bce(e.to)}`; }
      case 'canal': return `河流的一年:${M.yearStep(c)}`;
      case 'city': return `一個蘇美城邦
中心有 ${M.ZIG.tiers} 層的聖塔`;
      case 'tablet': return page.lit === 'law' ? `約 ${M.HAMMURABI.laws} 的第 ${M.lawNow(c).n} 條法律` : `已壓出的楔形:${Math.max(0, M.pressed(c))} / ${M.WEDGES}`;
      default: return '';
    }
  },
});
