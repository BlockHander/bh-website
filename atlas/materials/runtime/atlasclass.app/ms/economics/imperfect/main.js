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
lebihan pengguna ${k(cs)}   kerugian mati ${k(dwl)}`; }
      case 'spectrum': { const a = M.specAt(M.clk(s, 'spectrum')), K = M.KINDS[a.k]; return `${K.name}: ${K.firms}
halangan kemasukan: ${K.barrier}`; }
      case 'mr': { const a = M.mrAt(M.clk(s, 'mr')), q = Math.floor(a.Q + 1e-6), st = M.step(q);
        return `unit ${q + 1}: diperoleh ${usd(st.gain)}, hilang ${usd(st.loss)}
MR ${usd(st.mr)}   harga ${usd(M.pd(q + 1))}`; }
      case 'mono': { if (page.look.prof) return `Q ${M.QM}   P ${usd(M.PM)}   ATC ${usd(M.ATCM)}
keuntungan (${M.PM} − ${M.ATCM}) × ${M.QM} = ${k(M.PROFIT)}`;
        const q = M.monoAt(M.clk(s, 'mono')).q, d = M.mr(q) - M.mc(q);
        return `Q ${f(q)}   MR ${usd(M.mr(q))}   MC ${usd(M.mc(q))}
${Math.abs(d) < 0.25 ? "MR = MC" : d > 0 ? "MR > MC: keluarkan lebih banyak" : "MR < MC: keluarkan kurang"}`; }
      case 'elastic': { const Q = M.elAt(M.clk(s, 'elastic')); return `Q ${f(Q)}   P ${usd(M.pd(Q))}   TR ${k(M.tr(Q))}
|Ed| ${M.elast(Q).toFixed(2)}   MR ${usd(M.mr(Q))}`; }
      case 'natural': { const n = M.natAt(M.clk(s, 'natural')), C = M.natc(n.Q); return `${M.NSTOPS[n.k].name}
Q ${f(n.Q)}   P ${usd(n.P)}   ATC ${usd(C)}   keuntungan ${k((n.P - C) * n.Q)}`; }
      case 'pd': { const n = M.pdAt(M.clk(s, 'pd')).n;
        return n < 0.05 ? `satu harga ${usd(M.PM)}: Q ${M.QM}
lebihan pengguna ${k(M.CS_M)}   kerugian mati ${k(M.DWL)}` : `unit dihargai satu demi satu: ${f(n)} ribu
harga terakhir ${usd(M.pd(n))}   MC ${usd(M.mc(n))}`; }
      case 'mcomp': { const r = M.mcAt(M.clk(s, 'mcomp')), F = M.firm(page.look.lr ? M.MC4.A.lr : r.A);
        return `Q ${f(F.Q, 2)}   P ${usd(F.P)}   ATC ${usd(F.ATC)}   MC ${usd(F.MC)}
keuntungan ${F.profit < -0.005 ? '−' : ''}$${Math.abs(F.profit).toFixed(2)} ratus sehari`; }
      case 'olig': { const S = M.OSTOPS[M.olAt(M.clk(s, 'olig')).k], [pa, pb] = M.PAY[S.a][S.b]; return `${S.name}: Q ${S.Q}, P ${usd(S.P)}
keuntungan A ${k(pa)}   B ${k(pb)}`; }
      case 'game': return `bayaran (A, B), $ ribu sehari
keseimbangan Nash: A ${M.ACTS[M.NASH[0]]}, B ${M.ACTS[M.NASH[1]]}`;
      case 'change': { const x = M.fineAt(M.clk(s, 'change')); return `denda ke atas penipuan ${k(x)}
penipuan mendapat ${M.NEED.map(v => k(v - x)).join(' or ')}`; }
    }
    return '';
  },
});
