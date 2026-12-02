// Chapter 2 of Modern Physics: spacetime, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : ' ') + Math.abs(x).toFixed(n);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the moving frame at 0.6c with the event's primed coordinates drawn, the probe and light out
  state: (clock, reduced) => ({ c: reduced ? 7.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'diagram': { const b = M.diaBeta(c), [x, ct] = M.boost(b, M.EV.x, M.EV_CT); return `β ${f(b)}   γ ${M.gamma(b).toFixed(3)}\nx′ ${x.toFixed(0)} m   t′ ${(ct / M.C * 1e6).toFixed(2)} μs`; }
      case 'interval': { const b = M.intBeta(c), [x, ct] = M.intAt(b); return `β ${f(b)}   x′ ${(x * 1000).toFixed(0)} m   ct′ ${(ct * 1000).toFixed(0)} m\ns ${Math.sqrt((ct * ct - x * x) * 1e6).toFixed(0)} m, every frame`; }
      case 'addition': return `rocket 0.6c, probe 0.6c relative\nprobe ${M.ADD_U.toFixed(3)}c   light 1c`;
      case 'doppler': return `β ${M.DOP.beta}\nahead f × ${M.DOP_UP.toFixed(2)}   behind f × ${M.DOP_DN.toFixed(3)}`;
      case 'twins': { const t = M.twT(c); return `Earth ${t.toFixed(1)} yr\ntraveler ${M.twTau(t).toFixed(1)} yr   ${M.twX(t).toFixed(1)} ly out`; }
      default: return '';
    }
  },
});
