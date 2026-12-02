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
      case 'wave': return `longitud de onda ${M.LAMBDA} m · amplitud ${M.AMP} m
crestas que pasaron por el flotador: ${M.passed(c)}`;
      case 'compare': return `onda pequeña ${M.SMALL} m, onda grande ${M.BIG} m
la grande es ${M.TIMES} veces más alta`;
      case 'morse': { const k = M.flashAt(c); return k < 0 ? `${M.WORD}: lámpara apagada` : `${M.WORD}: enviando ${M.WORD[M.FLASHES.list[k][2]]}: ${M.FLASHES.list[k][1] === 1 ? 'dot' : 'dash'}`; }
      case 'pixels': return `cuadros recibidos: ${M.sent(c)} de ${M.CELLS}
1 en la imagen: ${M.ONES}`;
    }
    return '';
  },
});
