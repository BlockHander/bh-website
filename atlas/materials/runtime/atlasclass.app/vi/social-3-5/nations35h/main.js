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
${M.TRIBES} bộ lạc được công nhận`; } const a = M.AREAS[M.areaAt(c)]; return `${a.name}\n${a.nations.join(', ')}`; }
      case 'woodlands': return `Ba Chị Em: ${M.stage(c)}`;
      case 'plains': { const u = M.BISON_USES[M.useAt(c)]; return `bò rừng ${u[0]}: ${u[1]}`; }
      case 'southwest': return `leo lên: tầng ${Math.min(M.STORIES, Math.floor(M.climb(c)) + 1)} trong ${M.STORIES}`;
      case 'northwest': return `cá hồi bơi ngược sông: ${M.SALMON}`;
    }
    return '';
  },
});
