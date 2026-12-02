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
      case 'open': return `bagian: ${M.openShown(c)}
unit: lingkaran, persegi`;
      case 'pattern': return M.PATTERNS.map(u => `${u}: berikutnya ${M.SHAPE_OF[M.nextOf(u)]}`).join('\n');
      case 'sym': return M.unfold(c) > 0.5 ? "terbuka: kedua belahan sama" : "dilipat pada garis";
      case 'balance': { const d = M.smallD(c); return `besar: ${M.BIG.w} × ${M.BIG.d} langkah · kecil: ${M.SMALL.w} × ${d.toFixed(1)} langkah
${Math.abs(M.tilt(c)) < 0.01 ? 'balanced' : 'leaning'}`; }
      case 'emph': return M.focus(c) > 0.5 ? "titik fokus: yang merah" : `${M.GRID[0] * M.GRID[1]} alike`;
      case 'look': { const k = M.stepNow(c); return `langkah ${k + 1} dari ${M.STEPS.length}: ${M.STEPS[k][0]}
${M.STEPS[k][1]}`; }
    }
    return '';
  },
});
