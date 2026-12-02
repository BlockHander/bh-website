// Chapter 5: waves and information, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the float near a crest, the lamp on, most of the heart sent
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'wave': return `comprimento de onda ${M.LAMBDA} m · amplitude ${M.AMP} m
cristas que passaram pela boia: ${M.passed(c)}`;
      case 'compare': return `onda pequena ${M.SMALL} m, onda grande ${M.BIG} m
a grande é ${M.TIMES} vezes mais alta`;
      case 'morse': { const k = M.flashAt(c); return k < 0 ? `${M.WORD}: lâmpada apagada` : `${M.WORD}: enviando ${M.WORD[M.FLASHES.list[k][2]]}, um ${M.FLASHES.list[k][1] === 1 ? 'dot' : 'dash'}`; }
      case 'pixels': return `quadradinhos recebidos: ${M.sent(c)} de ${M.CELLS}
1s na imagem: ${M.ONES}`;
    }
    return '';
  },
});
