// Chapter 3: Native nations of North America, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['today'],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'areas': { if (page.look.today) { const k = M.CAPS[M.capAt(c)]; return `${k[0]}：${k[1]}
${M.TRIBES} 个获得承认的部落`; } const a = M.AREAS[M.areaAt(c)]; return `${a.name}\n${a.nations.join(', ')}`; }
      case 'woodlands': return `三姐妹：${M.stage(c)}`;
      case 'plains': { const u = M.BISON_USES[M.useAt(c)]; return `野牛 ${u[0]}：${u[1]}`; }
      case 'southwest': return `正在攀爬：第 ${Math.min(M.STORIES, Math.floor(M.climb(c)) + 1)} 层，共 ${M.STORIES} 层`;
      case 'northwest': return `鲑鱼逆流而上：${M.SALMON}`;
    }
    return '';
  },
});
