// Chapter 5: long-run consequences of stabilization policies, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = v => (v < -1e-9 ? '−' : '') + Math.round(Math.abs(v)).toLocaleString('en-US');
const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const yp = q => `real GDP $${n0(q.y)} bn   price level ${f(q.p)}`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.uOf(s, page.scene);
    switch (page.scene) {
      case 'chain': { const c = M.chainAt(u); return `money $${n0(c.m)} bn   interest ${f(c.i)}%   investment $${n0(c.inv)} bn\n${yp(c)}`; }
      case 'gap': { const g = M.gapAt(u); return `left: ${yp(g.left)}\nright: ${yp(g.right)}`; }
      case 'phil': { const p = M.philAt(u); return `${yp(p)}\nunemployment ${f(p.u)}%   inflation ${f(p.pi)}%`; }
      case 'expect': { const p = M.expectAt(u); return `${p.at}: ${yp(p)}\nunemployment ${f(p.u)}%   inflation ${f(p.pi)}%   expected ${f(p.pe)}%`; }
      case 'qtm': { const q = M.qtmAt(u); return `M $${n0(q.m)} bn × V ${q.v} = $${n0(q.m * q.v)} bn\nP ${q.p.toFixed(2)} × Q $${n0(q.q)} bn`; }
      case 'debt': { const a = M.debtAt(u), dd = M.DEBT.def[a.k]; return `${a.k < M.DEBT.def.length ? `year ${a.k + 1}: ${dd > 0 ? 'deficit' : 'surplus'} $${Math.abs(dd)} bn` : 'all years in'}\ndebt $${n0(a.debt)} bn`; }
      case 'crowd': { const c = M.crowdAt(u); return `government borrowing $${n0(c.b)} bn   real rate ${f(c.r, 2)}%\nprivate investment $${n0(c.inv)} bn   growth ${f(M.growthOf(c.b), 2)}%`; }
      case 'growth': { const g = M.growthAt(u); return `capacity × ${g.k.toFixed(2)}\npotential output $${n0(M.EC.yf * g.k)} bn`; }
      case 'rule70': { const t = M.r70At(u); return `year ${t.toFixed(0)}\n${M.R70.g.map(g => `${g}%: × ${((1 + g / 100) ** t).toFixed(2)}`).join('   ')}`; }
      case 'policy': { const p = M.policyAt(u); return `potential $${n0(p.yf)} bn\n${yp(p)}`; }
    }
    return '';
  },
});
