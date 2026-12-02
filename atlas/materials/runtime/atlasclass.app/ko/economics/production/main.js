// Chapter 3: production, cost, and the perfect competition model, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -1e-9 && Math.abs(x) >= 0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const usd = (v, n = 2) => `${v < -1e-9 && Math.abs(v) >= 0.5 * 10 ** -n ? '−' : ''}$${Math.abs(v).toFixed(n)}`;
const firmLine = P => { const q = M.qStar(P); return q ? `P ${usd(P)}   Q ${f(q)}   ATC ${usd(M.atc(q))}
이윤 ${usd(M.profitAt(P, q), 0)}` : `P ${usd(P)} < 최소 AVC ${usd(M.SHUT.c)}: 가동 중단
이윤 ${usd(-M.C.fc, 0)}`; };

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'side': { const a = M.sideAt(c); return `시장 P ${usd(a.P)}   Q ${f(a.Q, 0)}천   농장 ${(a.n * 1000).toFixed(0)}개
${firmLine(a.P).replace('\n', '   ')}`; }
      case 'prod': { const L = M.prodL(c), k = Math.round(L), r = M.WORK[k]; return `노동자 ${f(L)}명   TP 빵 ${f(M.tp(L), 0)}개
${k ? `노동자 ${k}: MP ${f(r.mp, 0)}   AP ${f(r.ap)}` : "아직 노동자 없음"}`; }
      case 'costs': { const q = M.costQ(c); return `Q ${f(q)}   TFC ${usd(M.C.fc, 0)}   TVC ${usd(M.vc(q), 0)}   TC ${usd(M.tc(q), 0)}
MC ${usd(M.mc(q))}${q > 0.5 ? `   AVC ${usd(M.avc(q))}   ATC ${usd(M.atc(q))}` : ''}`; }
      case 'shift': { const a = M.shiftAt(c); return `${M.SHIFTS.cases[a.i].name}
8상자에서: MC ${usd(M.mc(8, a.k))}   ATC ${usd(M.atc(8, a.k, a.df))}`; }
      case 'long': { const q = M.lrQ(c); return `Q ${f(q)}   LRATC ${usd(M.lratc(q))}
${M.scaleOf(q)}`; }
      case 'profit': { const v = M.CASES[M.profitCase(c).i]; return `P ${usd(v.P, 0)}   Q ${v.q}   TR ${usd(v.tr, 0)}
회계적 ${usd(v.acct, 0)}   경제적 ${usd(v.profit, 0)}`; }
      case 'max': { const q = M.maxQ(c); return `Q ${f(q)}   TR ${usd(M.MAXP * q, 0)}   TC ${usd(M.tc(q), 0)}   이윤 ${usd(M.profitAt(M.MAXP, q), 0)}
MR ${usd(M.MAXP)}   MC ${usd(M.mc(q))}`; }
      case 'firm': return firmLine(M.firmP(c));
      case 'eff': return `시장: P = MB = MC = ${usd(M.E0.P)}, ${f(M.E0.Q, 0)}천
농장: P = MC = 최소 ATC = ${usd(M.BE.c)}, ${M.BE.q}상자`;
      case 'lrs': { const a = M.lrsAt(c); return `${M.LRS.name[a.i]}
장기 가격 ${usd(M.LRS.P[a.i])}   Q ${M.LRS_Q[a.i]}천`; }
    }
    return '';
  },
});
