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
      case 'bay': { const p = M.bayU(M.U(s, 'bay')); return p.nephew > 0.05 ? `o sobrinho: saindo de Miseno
a pé, com a mãe` : `o Velho: de Miseno a Estábias
cerca de ${M.CROSS_KM} km pela baía`; }
      case 'letter': return `carta 6.16: ${M.nSec(M.L16)} seções
${M.total(M.WORDS16)} palavras`;
      case 'cloud': return `${M.DATE} de agosto, hora fere septima
uma hora romana ≈ ${Math.round(M.HOUR_MIN)} minutos`;
      case 'court': { const p = M.courtU(M.U(s, 'court')); return p.shore > 0.5 ? "na praia, sobre um lençol\n“frigidam aquam poposcit”" : `pátio se enchendo: ${Math.round(100 * p.fill)}%
“exitus negaretur”`; }
      case 'flight': { const p = M.flightU(M.U(s, 'flight')); return p.dark > 0.5 && p.light < 0.5 ? "noite, “lumine exstincto”\ncinza sacudida repetidas vezes" : `Plínio, ${M.AGE}, e a mãe
“addere gradum cogo”`; }
      case 'grammar': return "particípio · pergunta indireta\nordem indireta · imperativo";
    }
    return '';
  },
});
