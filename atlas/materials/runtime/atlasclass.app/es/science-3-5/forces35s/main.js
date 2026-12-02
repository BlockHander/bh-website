// Chapter 1: forces and magnets, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const best = M.DESIGNS.find(d => d[0] === M.BEST);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the rope pulled right, the magnet pushed away, the door shut
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'tug': { const [l, r] = M.pullsAt(c); return `${l} jalan a la izquierda, ${r} jalan a la derecha
${l === r ? "equilibradas: la cuerda se queda quieta" : "desequilibradas: la cuerda se mueve a la derecha"}`; }
      case 'push': return M.U(c) < M.KICK ? "rodando en línea recta" : `empujada desde un lado
desviada ${M.TURN}°`;
      case 'swing': return `un vaivén: unos ${M.PERIOD} s
vaivenes hasta ahora: ${M.swingsDone(c)}`;
      case 'magnets': return M.attracts(c) ? "el sur mira al norte\nlos polos opuestos se atraen" : "el norte mira al norte\nlos polos iguales se repelen";
      case 'latch': return `diseño ${M.BEST}: sostiene ${best[2]} clips, cuesta $${best[3]}
puerta ${M.doorOpen(c) < 0.02 ? 'shut' : 'open'}`;
    }
    return '';
  },
});
