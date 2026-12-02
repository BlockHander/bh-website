// World History 6–7, chapter 6: ancient China, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['silk'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 19 : clock }),   // 19 s: the Qin and Han on the map, the wall half built
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { const y = M.yearOf(c); return `${M.yr(y)}\nruling: ${M.dynName(y)}`; }
      case 'cycle': return `etapa ${M.cycStep(c) + 1} de ${M.CYCLE.length}
${M.CYCLE[M.cycStep(c)]}`;
      case 'five': return `${M.FIVE.length} relações
amigos são os únicos iguais`;
      case 'qin': return `trechos da muralha construídos: ${M.secsUp(c)} de ${M.WALL_N}
moeda: ${M.coinMix(c) > 0.5 ? "uma moeda Qin" : `${M.COINS.length} kinds`}`;
      case 'silk': return `os Han, por volta de 100 a.C.
seda para o oeste · cavalos, vidro e ouro para o leste`;
      default: return '';
    }
  },
});
