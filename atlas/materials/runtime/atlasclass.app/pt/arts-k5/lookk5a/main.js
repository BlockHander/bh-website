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
      case 'open': return `peças: ${M.openShown(c)}
unidade: círculo, quadrado`;
      case 'pattern': return M.PATTERNS.map(u => `${u}: o próximo é ${M.SHAPE_OF[M.nextOf(u)]}`).join('\n');
      case 'sym': return M.unfold(c) > 0.5 ? "aberta: as metades combinam" : "dobrada no eixo";
      case 'balance': { const d = M.smallD(c); return `grande: ${M.BIG.w} × ${M.BIG.d} passo · pequeno: ${M.SMALL.w} × ${d.toFixed(1)} passos
${Math.abs(M.tilt(c)) < 0.01 ? 'balanced' : 'leaning'}`; }
      case 'emph': return M.focus(c) > 0.5 ? "ponto focal: o vermelho" : `${M.GRID[0] * M.GRID[1]} alike`;
      case 'look': { const k = M.stepNow(c); return `passo ${k + 1} de ${M.STEPS.length}: ${M.STEPS[k][0]}
${M.STEPS[k][1]}`; }
    }
    return '';
  },
});
