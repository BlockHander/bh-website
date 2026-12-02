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
${M.TRIBES} tribus reconocidas`; } const a = M.AREAS[M.areaAt(c)]; return `${a.name}\n${a.nations.join(', ')}`; }
      case 'woodlands': return `Las Tres Hermanas: ${M.stage(c)}`;
      case 'plains': { const u = M.BISON_USES[M.useAt(c)]; return `bisontes ${u[0]}: ${u[1]}`; }
      case 'southwest': return `subiendo: piso ${Math.min(M.STORIES, Math.floor(M.climb(c)) + 1)} de ${M.STORIES}`;
      case 'northwest': return `salmones que nadan río arriba: ${M.SALMON}`;
    }
    return '';
  },
});
