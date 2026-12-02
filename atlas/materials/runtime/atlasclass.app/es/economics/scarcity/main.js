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
      case 'ppc': { const x = M.ppcX(M.clk(s, 'ppc')), k = Math.min(Math.floor(x + 1e-6), 4); return `pescado ${f(x)} miles de t   barcos ${f(M.boats(x))}
la siguiente unidad de pescado cuesta ${M.OC[k]} barcos`; }
      case 'scarce': { const n = M.tokN(M.clk(s, 'scarce')), x = M.fishOf(n); return `recursos en la pesca ${Math.floor(n)} de ${M.TOK.n}
pescado ${f(x)} miles de t   barcos ${f(M.boats(x))}   (deseado ${M.WANT.fish}, ${M.WANT.boats})`; }
      case 'eff': { const a = M.effAt(M.clk(s, 'eff')); return `pescado ${f(a.fish)}   barcos ${f(a.boats)}
${M.STOPS[a.k].kind}`; }
      case 'grow': { const g = M.growAt(M.clk(s, 'grow')); return `${M.GROW.cases[g.k].name}
máximo de pescado ${f(M.MAXF * g.kx)}   máximo de barcos ${f(M.MAXB * g.ky)}`; }
      case 'trade': { const t = M.tradeAt(M.clk(s, 'trade')); return `${t.phase}
A ${t.A[0].toFixed(0)} trigo, ${t.A[1].toFixed(0)} tela   B ${t.B[0].toFixed(0)} trigo, ${t.B[1].toFixed(0)} tela`; }
      case 'demand': case 'supply': { const a = M.alongAt(M.clk(s, page.scene)), d = page.scene === 'demand', q = d ? M.qd(a.P, a.shift) : M.qs(a.P, a.shift);
        return `P ${usd(a.P)}   ${d ? "Qd" : "Qs"} ${q.toFixed(0)} miles de tazas
${a.mode === 'along' ? `cambio en la cantidad ${d ? 'demanded' : 'supplied'}` : `cambio en ${d ? 'demand' : 'supply'}: desplazada ${f(a.shift, 0)}`}`; }
      case 'eq': { const P = M.heldP(M.clk(s, 'eq')); return `P ${usd(P)}   Qd ${M.qd(P).toFixed(0)}   Qs ${M.qs(P).toFixed(0)}
${gap(P)}   (P* ${usd(M.E0.P)}, Q* ${M.E0.Q})`; }
      case 'shift': { const e = M.shiftAt(M.clk(s, 'shift')); return `${e.which === 'D' ? 'demand' : 'supply'} desplazada ${f(e.which === 'D' ? e.a : e.b, 0)}
P ${usd(M.E0.P)} → ${usd(e.P)}   Q ${M.E0.Q} → ${e.Q.toFixed(1)}`; }
      case 'double': { const e = M.dblAt(M.clk(s, 'double'), 0); return `${M.dblNames[0]}: se desplaza más ${e.half ? 'supply' : 'demand'}
P ${usd(M.E0.P)} → ${usd(e.P)}   Q ${M.E0.Q} → ${e.Q.toFixed(1)}`; }
    }
    return '';
  },
});
