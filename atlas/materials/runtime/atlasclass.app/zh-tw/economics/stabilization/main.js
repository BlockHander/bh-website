// Chapter 5: long-run consequences of stabilization policies, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = v => (v < -1e-9 ? '−' : '') + Math.round(Math.abs(v)).toLocaleString('en-US');
const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const yp = q => `實質 GDP $${n0(q.y)} bn   物價水準 ${f(q.p)}`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.uOf(s, page.scene);
    switch (page.scene) {
      case 'chain': { const c = M.chainAt(u); return `貨幣 $${n0(c.m)} bn   利率 ${f(c.i)}%   投資 $${n0(c.inv)} bn
${yp(c)}`; }
      case 'gap': { const g = M.gapAt(u); return `左:${yp(g.left)}
右:${yp(g.right)}`; }
      case 'phil': { const p = M.philAt(u); return `${yp(p)}
失業率 ${f(p.u)}%   通膨率 ${f(p.pi)}%`; }
      case 'expect': { const p = M.expectAt(u); return `${p.at}:${yp(p)}
失業率 ${f(p.u)}%   通膨率 ${f(p.pi)}%   預期 ${f(p.pe)}%`; }
      case 'qtm': { const q = M.qtmAt(u); return `M $${n0(q.m)} bn × V ${q.v} = $${n0(q.m * q.v)} bn
P ${q.p.toFixed(2)} × Q $${n0(q.q)} bn`; }
      case 'debt': { const a = M.debtAt(u), dd = M.DEBT.def[a.k]; return `${a.k < M.DEBT.def.length ? `第 ${a.k + 1} 年:${dd > 0 ? 'deficit' : 'surplus'} $${Math.abs(dd)} bn` : "包含所有年份"}
債務 $${n0(a.debt)} bn`; }
      case 'crowd': { const c = M.crowdAt(u); return `政府借款 $${n0(c.b)} bn   實質利率 ${f(c.r, 2)}%
民間投資 $${n0(c.inv)} bn   成長率 ${f(M.growthOf(c.b), 2)}%`; }
      case 'growth': { const g = M.growthAt(u); return `產能 × ${g.k.toFixed(2)}
潛在產出 $${n0(M.EC.yf * g.k)} bn`; }
      case 'rule70': { const t = M.r70At(u); return `year ${t.toFixed(0)}\n${M.R70.g.map(g => `${g}%: × ${((1 + g / 100) ** t).toFixed(2)}`).join('   ')}`; }
      case 'policy': { const p = M.policyAt(u); return `潛在產出 $${n0(p.yf)} bn
${yp(p)}`; }
    }
    return '';
  },
});
