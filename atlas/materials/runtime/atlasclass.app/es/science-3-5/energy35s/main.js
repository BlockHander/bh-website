// Chapter 4: energy, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const best = M.DESIGNS.find(d => d[0] === M.BEST);

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: both cups pushed, the hit ball rolling, the bulb lit
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'ramp': return `se suelta desde ${M.HIGH[0]} cm: el vaso se desliza ${M.HIGH[1]} cm
se suelta desde ${M.LOW[0]} cm: el vaso se desliza ${M.LOW[1]} cm`;
      case 'crash': { const [a, b, l] = M.bars2(c); return `rodando ${a} · golpe ${b} · sonido y calor ${l}
total ${a + b + l} (unidades inventadas)`; }
      case 'circuit': return M.isOn(c) ? "interruptor cerrado: el circuito está completo\nel foco se enciende" : "interruptor abierto: el circuito está roto\nel foco está apagado";
      case 'device': return `luz → eléctrica → movimiento
diseño ${M.BEST}: ${best[2]} vueltas por minuto, $${best[3]}`;
      case 'sources': return `combustibles fósiles ${M.FOSSIL}% de la energía de EE. UU.
renovables ${M.SOURCES.at(-1).pct}% (2023)`;
    }
    return '';
  },
});
