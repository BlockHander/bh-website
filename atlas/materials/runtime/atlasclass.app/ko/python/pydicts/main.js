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
    if (page.scene === 'hash') { const { P, look } = M.hashAt(u); return `${look ? "올려다봄" : 'storing'} 키 ${P.key}: 해시 % ${M.SLOTS} = ${P.home}
${P.tried.length ? `${P.home}번 칸이 차 있으므로 ${P.slot}번 칸으로` : `slot ${P.slot}`}`; }
    return memReadout(M.T[page.scene], u);
  },
});
