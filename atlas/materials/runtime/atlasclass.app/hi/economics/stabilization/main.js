// Chapter 5: long-run consequences of stabilization policies, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = v => (v < -1e-9 ? '−' : '') + Math.round(Math.abs(v)).toLocaleString('en-US');
const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const yp = q => `वास्तविक GDP $${n0(q.y)} अरब   कीमत स्तर ${f(q.p)}`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.uOf(s, page.scene);
    switch (page.scene) {
      case 'chain': { const c = M.chainAt(u); return `मुद्रा $${n0(c.m)} अरब   ब्याज ${f(c.i)}%   निवेश $${n0(c.inv)} अरब
${yp(c)}`; }
      case 'gap': { const g = M.gapAt(u); return `बायाँ: ${yp(g.left)}
दायाँ: ${yp(g.right)}`; }
      case 'phil': { const p = M.philAt(u); return `${yp(p)}
बेरोज़गारी ${f(p.u)}%   मुद्रास्फीति ${f(p.pi)}%`; }
      case 'expect': { const p = M.expectAt(u); return `${p.at}: ${yp(p)}
बेरोज़गारी ${f(p.u)}%   मुद्रास्फीति ${f(p.pi)}%   प्रत्याशित ${f(p.pe)}%`; }
      case 'qtm': { const q = M.qtmAt(u); return `M $${n0(q.m)} अरब × V ${q.v} = $${n0(q.m * q.v)} अरब
P ${q.p.toFixed(2)} × Q $${n0(q.q)} अरब`; }
      case 'debt': { const a = M.debtAt(u), dd = M.DEBT.def[a.k]; return `${a.k < M.DEBT.def.length ? `वर्ष ${a.k + 1}: ${dd > 0 ? 'deficit' : 'surplus'} $${Math.abs(dd)} अरब` : "सभी वर्ष शामिल"}
ऋण $${n0(a.debt)} अरब`; }
      case 'crowd': { const c = M.crowdAt(u); return `सरकारी उधार $${n0(c.b)} अरब   वास्तविक दर ${f(c.r, 2)}%
निजी निवेश $${n0(c.inv)} अरब   वृद्धि ${f(M.growthOf(c.b), 2)}%`; }
      case 'growth': { const g = M.growthAt(u); return `क्षमता × ${g.k.toFixed(2)}
संभावित उत्पादन $${n0(M.EC.yf * g.k)} अरब`; }
      case 'rule70': { const t = M.r70At(u); return `year ${t.toFixed(0)}\n${M.R70.g.map(g => `${g}%: × ${((1 + g / 100) ** t).toFixed(2)}`).join('   ')}`; }
      case 'policy': { const p = M.policyAt(u); return `संभावित $${n0(p.yf)} अरब
${yp(p)}`; }
    }
    return '';
  },
});
