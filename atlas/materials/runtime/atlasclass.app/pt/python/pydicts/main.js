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
    if (page.scene === 'hash') { const { P, look } = M.hashAt(u); return `${look ? "olhando para cima" : 'storing'} chave ${P.key}: hash % ${M.SLOTS} = ${P.home}
${P.tried.length ? `compartimento ${P.home} ocupado, então compartimento ${P.slot}` : `slot ${P.slot}`}`; }
    return memReadout(M.T[page.scene], u);
  },
});
