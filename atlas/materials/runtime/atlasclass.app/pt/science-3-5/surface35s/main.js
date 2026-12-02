// Chapter 7: Earth's changing surface, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: three layers down, the crack frozen, the canyon half cut
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'layers': { const n = M.layersDown(c); return n ? `camadas depositadas: ${n}
mais nova: ${M.LAYERS[n - 1][0]}` : "rocha-mãe: ainda sem camadas"; }
      case 'weather': return M.freeze(c) > 0.5 ? `congelada: o gelo ocupa cerca de ${M.SWELL}% mais espaço
a rachadura é empurrada e fica mais larga` : "derretida: a água enche a rachadura";
      case 'river': return `erosão: o rio leva a areia embora
deposição: ele deixa a areia no mar`;
      case 'map': return `Círculo de Fogo: cerca de ${M.RING_PCT}% dos
maiores terremotos`;
      case 'shake': return Math.abs(M.shake(c)) > 0.01 ? "balançando\na torre com reforços balança menos" : 'still';
    }
    return '';
  },
});
