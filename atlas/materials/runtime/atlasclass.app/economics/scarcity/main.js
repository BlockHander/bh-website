// Chapter 1: basic economic concepts, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const usd = v => `$${v.toFixed(2)}`;
const gap = P => { const d = M.qs(P) - M.qd(P); return Math.abs(d) < 0.5 ? 'equilibrium' : d > 0 ? `surplus ${d.toFixed(0)}` : `shortage ${(-d).toFixed(0)}`; };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ppc': { const x = M.ppcX(M.clk(s, 'ppc')), k = Math.min(Math.floor(x + 1e-6), 4); return `fish ${f(x)} thousand t   boats ${f(M.boats(x))}\nnext unit of fish costs ${M.OC[k]} boats`; }
      case 'scarce': { const n = M.tokN(M.clk(s, 'scarce')), x = M.fishOf(n); return `resources at fishing ${Math.floor(n)} of ${M.TOK.n}\nfish ${f(x)} thousand t   boats ${f(M.boats(x))}   (wanted ${M.WANT.fish}, ${M.WANT.boats})`; }
      case 'eff': { const a = M.effAt(M.clk(s, 'eff')); return `fish ${f(a.fish)}   boats ${f(a.boats)}\n${M.STOPS[a.k].kind}`; }
      case 'grow': { const g = M.growAt(M.clk(s, 'grow')); return `${M.GROW.cases[g.k].name}\nmost fish ${f(M.MAXF * g.kx)}   most boats ${f(M.MAXB * g.ky)}`; }
      case 'trade': { const t = M.tradeAt(M.clk(s, 'trade')); return `${t.phase}\nA ${t.A[0].toFixed(0)} wheat, ${t.A[1].toFixed(0)} cloth   B ${t.B[0].toFixed(0)} wheat, ${t.B[1].toFixed(0)} cloth`; }
      case 'demand': case 'supply': { const a = M.alongAt(M.clk(s, page.scene)), d = page.scene === 'demand', q = d ? M.qd(a.P, a.shift) : M.qs(a.P, a.shift);
        return `P ${usd(a.P)}   ${d ? 'Qd' : 'Qs'} ${q.toFixed(0)} thousand cups\n${a.mode === 'along' ? `change in quantity ${d ? 'demanded' : 'supplied'}` : `change in ${d ? 'demand' : 'supply'}: shifted ${f(a.shift, 0)}`}`; }
      case 'eq': { const P = M.heldP(M.clk(s, 'eq')); return `P ${usd(P)}   Qd ${M.qd(P).toFixed(0)}   Qs ${M.qs(P).toFixed(0)}\n${gap(P)}   (P* ${usd(M.E0.P)}, Q* ${M.E0.Q})`; }
      case 'shift': { const e = M.shiftAt(M.clk(s, 'shift')); return `${e.which === 'D' ? 'demand' : 'supply'} shifted ${f(e.which === 'D' ? e.a : e.b, 0)}\nP ${usd(M.E0.P)} → ${usd(e.P)}   Q ${M.E0.Q} → ${e.Q.toFixed(1)}`; }
      case 'double': { const e = M.dblAt(M.clk(s, 'double'), 0); return `${M.dblNames[0]}: ${e.half ? 'supply' : 'demand'} shifts more\nP ${usd(M.E0.P)} → ${usd(e.P)}   Q ${M.E0.Q} → ${e.Q.toFixed(1)}`; }
    }
    return '';
  },
});
