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
      case 'map': { if (!(page.look.emp > 0.5)) return "티그리스강과 유프라테스강\n비옥한 초승달 지대"; const e = M.EMPIRES[M.empIndex(c)]; return `${e.name}
약 ${M.bce(e.from)}–${M.bce(e.to)}`; }
      case 'canal': return `강의 한 해: ${M.yearStep(c)}`;
      case 'city': return `수메르의 도시 국가
중심에 ${M.ZIG.tiers}층 지구라트`;
      case 'tablet': return page.lit === 'law' ? `약 ${M.HAMMURABI.laws}개의 법 중 ${M.lawNow(c).n}번째` : `쐐기 모양을 눌러 새긴 수: ${M.WEDGES} 중 ${Math.max(0, M.pressed(c))}`;
      default: return '';
    }
  },
});
