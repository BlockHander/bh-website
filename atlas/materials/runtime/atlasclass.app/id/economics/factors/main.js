// Chapter 5: factor markets, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + (+Math.abs(x).toFixed(n)).toString();
const usd = v => `$${f(v, 2)}`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['mr', 'sweep'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'side': { const e = M.sideAt(M.U(s, 'side')); return `upah pasar ${usd(e.W)}   dipekerjakan ${f(e.L * 100, 0)}
perusahaan mempekerjakan ${f(e.l)}: MRP = MRC = W`; }
      case 'labor': { const w = M.heldW(M.U(s, 'labor')); return `upah ${usd(w)}
permintaan tenaga kerja ${f(M.qD(w) * 100, 0)}   penawaran ${f(M.qS(w) * 100, 0)}`; }
      case 'tp': { const x = M.tpX(M.U(s, 'tp')), k = Math.min(Math.floor(x + 1e-6), M.N - 1); return `${f(x)} pekerja   ${f(M.tpOf(x))} peti sehari
pekerja ke-${k + 1} menambah ${M.MP[k]} peti`; }
      case 'mrp': { const mr = page.look.mr, v = mr ? M.MRP_MR : M.MRP; return mr ? `MRP = MP × MR: ${v.map(x => `$${x}`).join(', ')}
mempekerjakan pada $${M.WAGE}: ${M.HIRE_MR}` : `MRP = MP × $${M.PRICE}
${v.map(x => `$${x}`).join(', ')}`; }
      case 'hire': { const w = page.look.sweep ? M.stepThrough(M.U(s, 'hire'), M.HIRE_STOPS).x : M.WAGE; return `upah = MRC ${usd(w)}
pekerja yang dipekerjakan ${M.hires(w)}`; }
      case 'ld': case 'ls': { const sh = M.shiftAt(M.U(s, page.scene)), a = M.SH * sh.g * sh.sgn, e = page.scene === 'ld' ? M.mkt(a, 0) : M.mkt(0, a); return `${page.scene === 'ld' ? 'demand' : 'supply'} bergeser ${f(a * 100, 0)} pekerja
upah ${usd(e.W)}   dipekerjakan ${f(e.L * 100, 0)}`; }
      case 'cost': case 'profit': { const c = page.scene === 'cost', l = M.stepThrough(M.U(s, page.scene), c ? M.COST_STOPS : M.PROFIT_STOPS).x; return `${c ? 'MP' : 'MRP'} per dolar ${f(l, 2)}
${M.useAt(c ? M.perL : M.revL, l)} pekerja, ${M.useAt(c ? M.perK : M.revK, l)} mesin`; }
      case 'mono': { const n = M.monoN(M.U(s, 'mono')); return `pekerja ke-${n}: upah $${M.sW(n)} + kenaikan upah $${(n - 1) * M.SUP.b}
MRC $${M.MRC[n - 1]}   MRP $${M.MRP[n - 1]}`; }
      case 'monoeq': return `monopsoni ${M.MONO.L} pekerja pada $${M.MONO.W}   (MRC $${M.MONO.mrc})
kompetitif ${M.COMP.L} pekerja pada $${M.COMP.W}`;
      case 'minw': { const o = M.floorOut(M.stepThrough(M.U(s, 'minw'), M.FLOORS).x); return `upah ${usd(o.W)}   dipekerjakan ${f(o.L)}
bersedia bekerja ${f(o.willing)}`; }
    }
    return '';
  },
});
