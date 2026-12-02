// Chapter 3 of Art and Music 6–8: drawing space, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const d = M.boxDepth(s); return `caja a ${d.toFixed(1)} ft detrás del vidrio
dibujada de ${(M.BOX * M.scaleAt(-d)).toFixed(2)} ft de ancho`; }
      case 'cues': { const d = M.walker(s); return `poste a ${d.toFixed(1)} ft de distancia
dibujado ${M.drawnHeight(d).toFixed(2)} de ${M.POST} ft`; }
      case 'one': return "1 punto de fuga\nen la línea del horizonte";
      case 'two': return `2 puntos de fuga
ves su ${M.seen(M.box2y(s))}`;
      case 'air': return `árbol en la cresta ${(M.walkerAir(s) + 1).toFixed(1)}
intensidad ${Math.round(100 * M.inkAt(M.walkerAir(s)))}%`;
    }
    return '';
  },
});
