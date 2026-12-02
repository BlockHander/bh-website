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
s ${Math.sqrt((ct * ct - x * x) * 1e6).toFixed(0)} m, trong mọi hệ quy chiếu`; }
      case 'addition': return `tên lửa 0.6c, đầu dò 0.6c so với tên lửa
đầu dò ${M.ADD_U.toFixed(3)}c   ánh sáng 1c`;
      case 'doppler': return `β ${M.DOP.beta}
phía trước f × ${M.DOP_UP.toFixed(2)}   phía sau f × ${M.DOP_DN.toFixed(3)}`;
      case 'twins': { const t = M.twT(c); return `Trái Đất ${t.toFixed(1)} năm
người du hành ${M.twTau(t).toFixed(1)} năm   cách ${M.twX(t).toFixed(1)} ly`; }
      default: return '';
    }
  },
});
