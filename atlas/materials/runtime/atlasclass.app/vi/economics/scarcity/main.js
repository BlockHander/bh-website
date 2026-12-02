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
      case 'ppc': { const x = M.ppcX(M.clk(s, 'ppc')), k = Math.min(Math.floor(x + 1e-6), 4); return `cá ${f(x)} nghìn tấn   thuyền ${f(M.boats(x))}
đơn vị cá tiếp theo tốn ${M.OC[k]} thuyền`; }
      case 'scarce': { const n = M.tokN(M.clk(s, 'scarce')), x = M.fishOf(n); return `nguồn lực dành cho đánh cá ${Math.floor(n)} trên ${M.TOK.n}
cá ${f(x)} nghìn tấn   thuyền ${f(M.boats(x))}   (mong muốn ${M.WANT.fish}, ${M.WANT.boats})`; }
      case 'eff': { const a = M.effAt(M.clk(s, 'eff')); return `cá ${f(a.fish)}   thuyền ${f(a.boats)}
${M.STOPS[a.k].kind}`; }
      case 'grow': { const g = M.growAt(M.clk(s, 'grow')); return `${M.GROW.cases[g.k].name}
cá nhiều nhất ${f(M.MAXF * g.kx)}   thuyền nhiều nhất ${f(M.MAXB * g.ky)}`; }
      case 'trade': { const t = M.tradeAt(M.clk(s, 'trade')); return `${t.phase}
A ${t.A[0].toFixed(0)} lúa mì, ${t.A[1].toFixed(0)} vải   B ${t.B[0].toFixed(0)} lúa mì, ${t.B[1].toFixed(0)} vải`; }
      case 'demand': case 'supply': { const a = M.alongAt(M.clk(s, page.scene)), d = page.scene === 'demand', q = d ? M.qd(a.P, a.shift) : M.qs(a.P, a.shift);
        return `P ${usd(a.P)}   ${d ? "Qd" : "Qs"} ${q.toFixed(0)} nghìn cốc
${a.mode === 'along' ? `thay đổi về lượng ${d ? 'demanded' : 'supplied'}` : `thay đổi về ${d ? 'demand' : 'supply'}: dịch chuyển ${f(a.shift, 0)}`}`; }
      case 'eq': { const P = M.heldP(M.clk(s, 'eq')); return `P ${usd(P)}   Qd ${M.qd(P).toFixed(0)}   Qs ${M.qs(P).toFixed(0)}
${gap(P)}   (P* ${usd(M.E0.P)}, Q* ${M.E0.Q})`; }
      case 'shift': { const e = M.shiftAt(M.clk(s, 'shift')); return `${e.which === 'D' ? 'demand' : 'supply'} dịch chuyển ${f(e.which === 'D' ? e.a : e.b, 0)}
P ${usd(M.E0.P)} → ${usd(e.P)}   Q ${M.E0.Q} → ${e.Q.toFixed(1)}`; }
      case 'double': { const e = M.dblAt(M.clk(s, 'double'), 0); return `${M.dblNames[0]}: ${e.half ? 'supply' : 'demand'} dịch chuyển nhiều hơn
P ${usd(M.E0.P)} → ${usd(e.P)}   Q ${M.E0.Q} → ${e.Q.toFixed(1)}`; }
    }
    return '';
  },
});
