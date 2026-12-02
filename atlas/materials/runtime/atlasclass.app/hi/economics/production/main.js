// Chapter 3: production, cost, and the perfect competition model, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -1e-9 && Math.abs(x) >= 0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const usd = (v, n = 2) => `${v < -1e-9 && Math.abs(v) >= 0.5 * 10 ** -n ? '−' : ''}$${Math.abs(v).toFixed(n)}`;
const firmLine = P => { const q = M.qStar(P); return q ? `P ${usd(P)}   Q ${f(q)}   ATC ${usd(M.atc(q))}
लाभ ${usd(M.profitAt(P, q), 0)}` : `P ${usd(P)} < न्यूनतम AVC ${usd(M.SHUT.c)}: बंद करें
लाभ ${usd(-M.C.fc, 0)}`; };

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'side': { const a = M.sideAt(c); return `बाज़ार P ${usd(a.P)}   Q ${f(a.Q, 0)} हज़ार   खेत ${(a.n * 1000).toFixed(0)}
${firmLine(a.P).replace('\n', '   ')}`; }
      case 'prod': { const L = M.prodL(c), k = Math.round(L), r = M.WORK[k]; return `श्रमिक ${f(L)}   TP ${f(M.tp(L), 0)} रोटियाँ
${k ? `श्रमिक ${k}: MP ${f(r.mp, 0)}   AP ${f(r.ap)}` : "अभी कोई श्रमिक नहीं"}`; }
      case 'costs': { const q = M.costQ(c); return `Q ${f(q)}   TFC ${usd(M.C.fc, 0)}   TVC ${usd(M.vc(q), 0)}   TC ${usd(M.tc(q), 0)}
MC ${usd(M.mc(q))}${q > 0.5 ? `   AVC ${usd(M.avc(q))}   ATC ${usd(M.atc(q))}` : ''}`; }
      case 'shift': { const a = M.shiftAt(c); return `${M.SHIFTS.cases[a.i].name}
8 क्रेट पर: MC ${usd(M.mc(8, a.k))}   ATC ${usd(M.atc(8, a.k, a.df))}`; }
      case 'long': { const q = M.lrQ(c); return `Q ${f(q)}   LRATC ${usd(M.lratc(q))}
${M.scaleOf(q)}`; }
      case 'profit': { const v = M.CASES[M.profitCase(c).i]; return `P ${usd(v.P, 0)}   Q ${v.q}   TR ${usd(v.tr, 0)}
लेखा ${usd(v.acct, 0)}   आर्थिक ${usd(v.profit, 0)}`; }
      case 'max': { const q = M.maxQ(c); return `Q ${f(q)}   TR ${usd(M.MAXP * q, 0)}   TC ${usd(M.tc(q), 0)}   लाभ ${usd(M.profitAt(M.MAXP, q), 0)}
MR ${usd(M.MAXP)}   MC ${usd(M.mc(q))}`; }
      case 'firm': return firmLine(M.firmP(c));
      case 'eff': return `बाज़ार: P = MB = MC = ${usd(M.E0.P)}, ${f(M.E0.Q, 0)} हज़ार पर
खेत: P = MC = न्यूनतम ATC = ${usd(M.BE.c)}, ${M.BE.q} क्रेट पर`;
      case 'lrs': { const a = M.lrsAt(c); return `${M.LRS.name[a.i]}
दीर्घकालीन कीमत ${usd(M.LRS.P[a.i])}   Q ${M.LRS_Q[a.i]} हज़ार`; }
    }
    return '';
  },
});
