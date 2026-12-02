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
      case 'areas': { if (page.look.today) { const k = M.CAPS[M.capAt(c)]; return `${k[0]}: ${k[1]}
공인된 부족 ${M.TRIBES}개`; } const a = M.AREAS[M.areaAt(c)]; return `${a.name}\n${a.nations.join(', ')}`; }
      case 'woodlands': return `세 자매: ${M.stage(c)}`;
      case 'plains': { const u = M.BISON_USES[M.useAt(c)]; return `들소 ${u[0]}: ${u[1]}`; }
      case 'southwest': return `오르는 중: ${M.STORIES}층 중 ${Math.min(M.STORIES, Math.floor(M.climb(c)) + 1)}층`;
      case 'northwest': return `강을 거슬러 헤엄치는 연어: ${M.SALMON}`;
    }
    return '';
  },
});
