// Chapter 4 of Art and Music K–5: pattern, balance and looking at art, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return `piezas: ${M.openShown(c)}
unidad: círculo, cuadrado`;
      case 'pattern': return M.PATTERNS.map(u => `${u}: sigue ${M.SHAPE_OF[M.nextOf(u)]}`).join('\n');
      case 'sym': return M.unfold(c) > 0.5 ? "abierta: las mitades coinciden" : "doblada sobre la línea";
      case 'balance': { const d = M.smallD(c); return `grande: ${M.BIG.w} × ${M.BIG.d} paso · pequeño: ${M.SMALL.w} × ${d.toFixed(1)} pasos
${Math.abs(M.tilt(c)) < 0.01 ? 'balanced' : 'leaning'}`; }
      case 'emph': return M.focus(c) > 0.5 ? "punto focal: el rojo" : `${M.GRID[0] * M.GRID[1]} alike`;
      case 'look': { const k = M.stepNow(c); return `paso ${k + 1} de ${M.STEPS.length}: ${M.STEPS[k][0]}
${M.STEPS[k][1]}`; }
    }
    return '';
  },
});
