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
      case 'five': return `${M.FIVE.length} relaciones
los amigos son los únicos iguales`;
      case 'qin': return `tramos de muralla construidos: ${M.secsUp(c)} de ${M.WALL_N}
dinero: ${M.coinMix(c) > 0.5 ? "una moneda Qin" : `${M.COINS.length} kinds`}`;
      case 'silk': return `los Han, hacia 100 a. C.
la seda va al oeste · caballos, vidrio y oro vienen al este`;
      default: return '';
    }
  },
});
