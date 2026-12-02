// Chapter 7 of Science K–2: materials and their properties, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return M.MATS[M.shown0(c)].name.toLowerCase();
      case 'sort': return M.TESTS[M.test1(c)].q;
      case 'liquid': return `${M.WATER_ML} mL of water`;
      case 'bounce': return M.BALLS3.map(b => `${b.name.toLowerCase()}: ${b.cm} cm`).join('\n');
      case 'build': return M.build4(c) > 0.5 ? 'bridge' : 'tower';
      case 'heat': return `${Math.round(M.temp5(c))} °C`;
    }
    return '';
  },
});
