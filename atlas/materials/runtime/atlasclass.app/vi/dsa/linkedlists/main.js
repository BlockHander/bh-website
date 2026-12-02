// Chapter 2: lists, stacks and queues, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, ORDER } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['p'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  // the films' own lines for this step (model.js)
  readout(s, page) {
    return ORDER.includes(page.scene) && M.FILMS[page.scene] ? M.at(s, page.scene).cur.ro : '';
  },
});
