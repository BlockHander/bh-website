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
      case 'ppc': { const x = M.ppcX(M.clk(s, 'ppc')), k = Math.min(Math.floor(x + 1e-6), 4); return `물고기 ${f(x)} 천 t   배 ${f(M.boats(x))}
물고기 한 단위를 더 얻는 데 배 ${M.OC[k]}척이 듭니다`; }
      case 'scarce': { const n = M.tokN(M.clk(s, 'scarce')), x = M.fishOf(n); return `어업에 투입된 자원 ${Math.floor(n)} / ${M.TOK.n}
물고기 ${f(x)} 천 t   배 ${f(M.boats(x))}   (원하는 양 ${M.WANT.fish}, ${M.WANT.boats})`; }
      case 'eff': { const a = M.effAt(M.clk(s, 'eff')); return `물고기 ${f(a.fish)}   배 ${f(a.boats)}
${M.STOPS[a.k].kind}`; }
      case 'grow': { const g = M.growAt(M.clk(s, 'grow')); return `${M.GROW.cases[g.k].name}
최대 물고기 ${f(M.MAXF * g.kx)}   최대 배 ${f(M.MAXB * g.ky)}`; }
      case 'trade': { const t = M.tradeAt(M.clk(s, 'trade')); return `${t.phase}
A ${t.A[0].toFixed(0)} 밀, ${t.A[1].toFixed(0)} 옷감   B ${t.B[0].toFixed(0)} 밀, ${t.B[1].toFixed(0)} 옷감`; }
      case 'demand': case 'supply': { const a = M.alongAt(M.clk(s, page.scene)), d = page.scene === 'demand', q = d ? M.qd(a.P, a.shift) : M.qs(a.P, a.shift);
        return `P ${usd(a.P)}   ${d ? "Qd" : "Qs"} ${q.toFixed(0)} 천 잔
${a.mode === 'along' ? `수량 변화 ${d ? 'demanded' : 'supplied'}` : `${d ? 'demand' : 'supply'}의 변화: ${f(a.shift, 0)} 이동`}`; }
      case 'eq': { const P = M.heldP(M.clk(s, 'eq')); return `P ${usd(P)}   Qd ${M.qd(P).toFixed(0)}   Qs ${M.qs(P).toFixed(0)}
${gap(P)}   (P* ${usd(M.E0.P)}, Q* ${M.E0.Q})`; }
      case 'shift': { const e = M.shiftAt(M.clk(s, 'shift')); return `${e.which === 'D' ? 'demand' : 'supply'} ${f(e.which === 'D' ? e.a : e.b, 0)} 이동
P ${usd(M.E0.P)} → ${usd(e.P)}   Q ${M.E0.Q} → ${e.Q.toFixed(1)}`; }
      case 'double': { const e = M.dblAt(M.clk(s, 'double'), 0); return `${M.dblNames[0]}: ${e.half ? 'supply' : 'demand'}이(가) 더 크게 이동
P ${usd(M.E0.P)} → ${usd(e.P)}   Q ${M.E0.Q} → ${e.Q.toFixed(1)}`; }
    }
    return '';
  },
});
