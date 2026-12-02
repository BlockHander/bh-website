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
      case 'open': { const d = M.boxDepth(s); return `caixa a ${d.toFixed(1)} ft atrás do vidro
desenhada com ${(M.BOX * M.scaleAt(-d)).toFixed(2)} ft de largura`; }
      case 'cues': { const d = M.walker(s); return `poste a ${d.toFixed(1)} ft de distância
desenhado com ${M.drawnHeight(d).toFixed(2)} de ${M.POST} ft`; }
      case 'one': return "1 ponto de fuga\nna linha do horizonte";
      case 'two': return `2 pontos de fuga
você vê ${M.seen(M.box2y(s))}`;
      case 'air': return `árvore na fileira ${(M.walkerAir(s) + 1).toFixed(1)}
intensidade ${Math.round(100 * M.inkAt(M.walkerAir(s)))}%`;
    }
    return '';
  },
});
