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
      case 'map': { if (!(page.look.emp > 0.5)) return "ティグリス川とユーフラテス川\n肥沃な三日月地帯"; const e = M.EMPIRES[M.empIndex(c)]; return `${e.name}
約${M.bce(e.from)}–${M.bce(e.to)}`; }
      case 'canal': return `川の1年：${M.yearStep(c)}`;
      case 'city': return `シュメールの都市国家
中心に${M.ZIG.tiers}層のジッグラト`;
      case 'tablet': return page.lit === 'law' ? `約${M.HAMMURABI.laws}年ごろの法 第${M.lawNow(c).n}条` : `押した楔：${M.WEDGES}のうち${Math.max(0, M.pressed(c))}`;
      default: return '';
    }
  },
});
