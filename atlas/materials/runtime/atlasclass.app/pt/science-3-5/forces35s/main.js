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
      case 'tug': { const [l, r] = M.pullsAt(c); return `${l} puxam para a esquerda, ${r} puxam para a direita
${l === r ? "equilibradas: a corda fica parada" : "desequilibradas: a corda se move para a direita"}`; }
      case 'push': return M.U(c) < M.KICK ? "rolando em linha reta" : `empurrada de lado
desviou ${M.TURN}°`;
      case 'swing': return `uma oscilação: cerca de ${M.PERIOD} s
oscilações até agora: ${M.swingsDone(c)}`;
      case 'magnets': return M.attracts(c) ? "o polo sul fica de frente para o norte\npolos opostos se atraem" : "o polo norte fica de frente para o norte\npolos iguais se repelem";
      case 'latch': return `modelo ${M.BEST}: segura ${best[2]} clipes, custa US$ ${best[3]}
porta ${M.doorOpen(c) < 0.02 ? 'shut' : 'open'}`;
    }
    return '';
  },
});
