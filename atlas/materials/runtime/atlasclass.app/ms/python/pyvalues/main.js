// Chapter 1: values, names and types, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
import { memReadout } from '../run.js';

const mi = v => String(v).replace(/^-/, '−');

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'floor': { const { R } = M.floorAt(u); return `${mi(R.a)} // ${M.FLOOR.b} = ${mi(R.q)}\n${mi(R.a)} % ${M.FLOOR.b} = ${R.r}`; }
      case 'floats': return `0.1 + 0.2 = ${M.FL.sum}
nombor double seterusnya selepas 0.3: ${M.FL.isNext ? 'yes' : 'no'}`;
      case 'tiles': { const { L } = M.tilesAt(u); return `${L.code}\n→ ${L.res}`; }
    }
    return memReadout(M.T[page.scene], u);
  },
});
