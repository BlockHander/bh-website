// Chapter 11: Sun, stars, gravity and shadows, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 11, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: mid-morning, the balls falling, Earth part way round
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'shadow': { const h = M.hourOf(c); return `${M.clock(h)}: Sun ${Math.round(M.sunAlt(h))}° high\nshadow ${M.shadowText(h)}, points ${M.way(M.sunAz(h) + 180)}`; }
      case 'gravity': return 'every ball falls toward\nEarth’s center';
      case 'stars': return `Sun: ${M.SUN_MKM} million km, light ${M.SUN_LIGHT[0]} min ${M.SUN_LIGHT[1]} s\nProxima Centauri: ${M.PROXIMA_SHOW} light-years`;
      case 'spin': return `one turn: ${M.DAY_H} hours, ${M.DEG_PER_H}° an hour\nthe person’s time: ${M.clock(M.hourAt(c))}`;
      case 'orbit': return `one orbit: ${M.YEAR_D} days\nnight sky faces ${M.facing(c) < 0 ? 'other stars' : M.SKY[M.facing(c)][0]}`;
    }
    return '';
  },
});
