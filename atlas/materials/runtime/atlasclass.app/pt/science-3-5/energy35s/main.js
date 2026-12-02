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
      case 'ramp': return `solta de ${M.HIGH[0]} cm: o copo desliza ${M.HIGH[1]} cm
solta de ${M.LOW[0]} cm: o copo desliza ${M.LOW[1]} cm`;
      case 'crash': { const [a, b, l] = M.bars2(c); return `rolando ${a} · batida ${b} · som e calor ${l}
total ${a + b + l} (unidades inventadas)`; }
      case 'circuit': return M.isOn(c) ? "interruptor fechado: o circuito está completo\na lâmpada acende" : "interruptor aberto: o circuito está interrompido\na lâmpada fica apagada";
      case 'device': return `luz → elétrica → movimento
modelo ${M.BEST}: ${best[2]} voltas por minuto, US$ ${best[3]}`;
      case 'sources': return `combustíveis fósseis ${M.FOSSIL}% da energia dos EUA
renováveis ${M.SOURCES.at(-1).pct}% (2023)`;
    }
    return '';
  },
});
