// Chapter 4: lists, tuples and strings, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
import { memReadout } from '../run.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    if (page.scene === 'slices') { const { S } = M.sliceAt(u); return `${S.text}\nindices ${S.idx.join(', ')} → [${S.vals.join(', ')}]`; }
    return memReadout(M.T[page.scene], u);
  },
});
