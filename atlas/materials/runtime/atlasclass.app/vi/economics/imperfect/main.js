// Chapter 4: imperfect competition, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const usd = v => `${v < -0.005 ? '−' : ''}$${Math.abs(v).toFixed(2)}`;
const k = v => `${v < -1e-9 ? '−' : ''}$${Math.abs(v).toFixed(1)}k`;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: ['prof', 'lr', 'nash'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'welfare': { const w = M.welAt(M.clk(s, 'welfare')), cs = w.Q * (M.D.a - w.P) / 2, dwl = (M.QC - w.Q) * (w.P - M.mc(w.Q)) / 2;
        return `Q ${f(w.Q)}   P ${usd(w.P)}   MC ${usd(M.mc(w.Q))}
thặng dư tiêu dùng ${k(cs)}   tổn thất vô ích ${k(dwl)}`; }
      case 'spectrum': { const a = M.specAt(M.clk(s, 'spectrum')), K = M.KINDS[a.k]; return `${K.name}: ${K.firms}
rào cản gia nhập: ${K.barrier}`; }
      case 'mr': { const a = M.mrAt(M.clk(s, 'mr')), q = Math.floor(a.Q + 1e-6), st = M.step(q);
        return `đơn vị ${q + 1}: thu được ${usd(st.gain)}, mất ${usd(st.loss)}
MR ${usd(st.mr)}   giá ${usd(M.pd(q + 1))}`; }
      case 'mono': { if (page.look.prof) return `Q ${M.QM}   P ${usd(M.PM)}   ATC ${usd(M.ATCM)}
lợi nhuận (${M.PM} − ${M.ATCM}) × ${M.QM} = ${k(M.PROFIT)}`;
        const q = M.monoAt(M.clk(s, 'mono')).q, d = M.mr(q) - M.mc(q);
        return `Q ${f(q)}   MR ${usd(M.mr(q))}   MC ${usd(M.mc(q))}
${Math.abs(d) < 0.25 ? "MR = MC" : d > 0 ? "MR > MC: sản xuất nhiều hơn" : "MR < MC: sản xuất ít đi"}`; }
      case 'elastic': { const Q = M.elAt(M.clk(s, 'elastic')); return `Q ${f(Q)}   P ${usd(M.pd(Q))}   TR ${k(M.tr(Q))}
|Ed| ${M.elast(Q).toFixed(2)}   MR ${usd(M.mr(Q))}`; }
      case 'natural': { const n = M.natAt(M.clk(s, 'natural')), C = M.natc(n.Q); return `${M.NSTOPS[n.k].name}
Q ${f(n.Q)}   P ${usd(n.P)}   ATC ${usd(C)}   lợi nhuận ${k((n.P - C) * n.Q)}`; }
      case 'pd': { const n = M.pdAt(M.clk(s, 'pd')).n;
        return n < 0.05 ? `một mức giá ${usd(M.PM)}: Q ${M.QM}
thặng dư tiêu dùng ${k(M.CS_M)}   tổn thất vô ích ${k(M.DWL)}` : `các đơn vị định giá từng cái một: ${f(n)} nghìn
giá cuối ${usd(M.pd(n))}   MC ${usd(M.mc(n))}`; }
      case 'mcomp': { const r = M.mcAt(M.clk(s, 'mcomp')), F = M.firm(page.look.lr ? M.MC4.A.lr : r.A);
        return `Q ${f(F.Q, 2)}   P ${usd(F.P)}   ATC ${usd(F.ATC)}   MC ${usd(F.MC)}
lợi nhuận ${F.profit < -0.005 ? '−' : ''}$${Math.abs(F.profit).toFixed(2)} trăm mỗi ngày`; }
      case 'olig': { const S = M.OSTOPS[M.olAt(M.clk(s, 'olig')).k], [pa, pb] = M.PAY[S.a][S.b]; return `${S.name}: Q ${S.Q}, P ${usd(S.P)}
lợi nhuận A ${k(pa)}   B ${k(pb)}`; }
      case 'game': return `kết quả nhận được (A, B), nghìn $ mỗi ngày
cân bằng Nash: A ${M.ACTS[M.NASH[0]]}, B ${M.ACTS[M.NASH[1]]}`;
      case 'change': { const x = M.fineAt(M.clk(s, 'change')); return `phạt khi gian lận ${k(x)}
gian lận được lợi ${M.NEED.map(v => k(v - x)).join(' or ')}`; }
    }
    return '';
  },
});
