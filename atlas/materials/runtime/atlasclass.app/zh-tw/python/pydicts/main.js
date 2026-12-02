// Chapter 5: dictionaries, sets and files, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
import { memReadout } from '../run.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    if (page.scene === 'hash') { const { P, look } = M.hashAt(u); return `${look ? "向上看" : 'storing'} 鍵 ${P.key}：hash % ${M.SLOTS} = ${P.home}
${P.tried.length ? `格子 ${P.home} 已被佔用，所以改放格子 ${P.slot}` : `slot ${P.slot}`}`; }
    return memReadout(M.T[page.scene], u);
  },
});
