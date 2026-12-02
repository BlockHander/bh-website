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
      case 'diagram': { const b = M.diaBeta(c), [x, ct] = M.boost(b, M.EV.x, M.EV_CT); return `β ${f(b)}   γ ${M.gamma(b).toFixed(3)}
x′ ${x.toFixed(0)} m   t′ ${(ct / M.C * 1e6).toFixed(2)} μs`; }
      case 'interval': { const b = M.intBeta(c), [x, ct] = M.intAt(b); return `β ${f(b)}   x′ ${(x * 1000).toFixed(0)} m   ct′ ${(ct * 1000).toFixed(0)} m
s ${Math.sqrt((ct * ct - x * x) * 1e6).toFixed(0)} m, 모든 좌표계에서 같음`; }
      case 'addition': return `로켓 0.6c, 탐사선은 로켓 기준 0.6c
탐사선 ${M.ADD_U.toFixed(3)}c   빛 1c`;
      case 'doppler': return `β ${M.DOP.beta}
앞쪽 f × ${M.DOP_UP.toFixed(2)}   뒤쪽 f × ${M.DOP_DN.toFixed(3)}`;
      case 'twins': { const t = M.twT(c); return `지구 ${t.toFixed(1)}년
여행자 ${M.twTau(t).toFixed(1)}년   ${M.twX(t).toFixed(1)} 광년 거리`; }
      default: return '';
    }
  },
});
