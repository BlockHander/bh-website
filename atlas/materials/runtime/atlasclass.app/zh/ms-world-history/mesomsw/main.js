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
      case 'map': { if (!(page.look.emp > 0.5)) return "底格里斯河和幼发拉底河\n肥沃新月地带"; const e = M.EMPIRES[M.empIndex(c)]; return `${e.name}
约 ${M.bce(e.from)}–${M.bce(e.to)}`; }
      case 'canal': return `河上的一年：${M.yearStep(c)}`;
      case 'city': return `一座苏美尔城邦
中心有一座 ${M.ZIG.tiers} 层的塔庙`;
      case 'tablet': return page.lit === 'law' ? `约 ${M.HAMMURABI.laws} 条法律中的第 ${M.lawNow(c).n} 条` : `已压出的楔形：${Math.max(0, M.pressed(c))}，共 ${M.WEDGES}`;
      default: return '';
    }
  },
});
