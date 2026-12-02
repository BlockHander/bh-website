// Chapter 2: Pliny's letters on the eruption of Vesuvius, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'bay': { const p = M.bayU(M.U(s, 'bay')); return p.nephew > 0.05 ? `el sobrino: fuera de Miseno
a pie, con su madre` : `el Viejo: de Miseno a Estabia
unos ${M.CROSS_KM} km a través de la bahía`; }
      case 'letter': return `carta 6.16: ${M.nSec(M.L16)} secciones
${M.total(M.WORDS16)} palabras`;
      case 'cloud': return `${M.DATE} de agosto, hora fere septima
una hora romana ≈ ${Math.round(M.HOUR_MIN)} minutos`;
      case 'court': { const p = M.courtU(M.U(s, 'court')); return p.shore > 0.5 ? "en la orilla, sobre una sábana\n“frigidam aquam poposcit”" : `patio llenándose: ${Math.round(100 * p.fill)}%
“exitus negaretur”`; }
      case 'flight': { const p = M.flightU(M.U(s, 'flight')); return p.dark > 0.5 && p.light < 0.5 ? "noche, “lumine exstincto”\nceniza sacudida una y otra vez" : `Plinio, ${M.AGE}, y su madre
“addere gradum cogo”`; }
      case 'grammar': return "participio · pregunta indirecta\nmandato indirecto · imperativo";
    }
    return '';
  },
});
