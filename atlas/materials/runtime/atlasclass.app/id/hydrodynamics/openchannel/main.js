// Chapter 1: open channels, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { moveCursors } from '../flow.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const J = M.JUMP, G = M.GATE;
    switch (page.scene) {
      case 'jump': return `Fr₁ ${f(J.Fr1)} → Fr₂ ${f(J.Fr2)}
tinggi tekan hilang ${f(J.loss, 3)} m`;
      case 'froude': return M.STREAMS.map(s => `${s.key}: Fr ${f(s.Fr)} · ${s.Fr < 1 ? 'subcritical' : 'supercritical'}`).join('\n');
      case 'energy': return `E ${f(G.E, 1)} m: y ${f(G.y1, 3)} atau ${f(G.y2, 3)} m
y_c ${f(M.YC, 3)} m`;
      case 'manning': { const y = M.manY(M.T(s, 'manning')), m = M.manning(M.CH.b, y); return `y ${f(y)} m   R_h ${f(m.R, 3)} m
V ${f(m.V)} m/s   Q ${f(m.Q)} m³/s`; }
      case 'weir': { const H = M.weirH(M.T(s, 'weir')); return `H ${f(H, 3)} m
Q ${f(M.weirQ(H), 3)} m³/s`; }
    }
    return '';
  },
  onFrame(s, sheets) {
    const y = M.manY(M.T(s, 'manning')), H = M.weirH(M.T(s, 'weir'));
    moveCursors(sheets, { manning: [y, M.manning(M.CH.b, y).Q], weir: [H, M.weirQ(H)] });
  },
});
