// Chapter 4: the Aeneid, Books 1 and 2, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'voyage': { const p = M.voyageU(M.U(s, 'voyage')); return `De Troya al Tíber: ${M.STOPS.length} paradas
${p.go < 0.75 ? "Libros 2 y 3: la historia de Eneas" : "Libros 1, 6 y 7"}`; }
      case 'proem': return "Eneida 1.1–11\ntema · invocación · pregunta";
      case 'meter': { const p = M.meterU(M.U(s, 'meter')), k = M.ROWS[Math.min(Math.floor(p.beat * 3), 2)].k; return `${k}: ${M.PATTERN[k]} + ¯ ×
${12 + M.nDactyls(k)} sílabas, ${M.nDactyls(k)} dáctilos`; }
      case 'order': return "1.4: A B A B\nsíquisis";
      case 'storm': return "1.105: praeruptus aquae mons\nel verso termina en una sílaba";
      case 'simile': return "qualis … Diana\ntalis erat Dido";
      case 'horse': return "2.49: timeo Danaos\net dona ferentis";
      case 'walls': { const h = M.horseAt(M.wallsU(M.U(s, 'walls')).roll); return h.halt >= 0 && h.halt < M.HALTS ? `parada ${h.halt + 1} de ${M.HALTS}
arma dedere sonitum` : `${M.HALTS} paradas en la puerta
quater … substitit`; }
    }
    return '';
  },
});
