// Chapter 5: long-run consequences of stabilization policies, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = v => (v < -1e-9 ? '−' : '') + Math.round(Math.abs(v)).toLocaleString('en-US');
const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const yp = q => `PIB real US$${n0(q.y)} bi   nível de preços ${f(q.p)}`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.uOf(s, page.scene);
    switch (page.scene) {
      case 'chain': { const c = M.chainAt(u); return `moeda US$${n0(c.m)} bi   juros ${f(c.i)}%   investimento US$${n0(c.inv)} bi
${yp(c)}`; }
      case 'gap': { const g = M.gapAt(u); return `esquerda: ${yp(g.left)}
direita: ${yp(g.right)}`; }
      case 'phil': { const p = M.philAt(u); return `${yp(p)}
desemprego ${f(p.u)}%   inflação ${f(p.pi)}%`; }
      case 'expect': { const p = M.expectAt(u); return `${p.at}: ${yp(p)}
desemprego ${f(p.u)}%   inflação ${f(p.pi)}%   esperada ${f(p.pe)}%`; }
      case 'qtm': { const q = M.qtmAt(u); return `M US$${n0(q.m)} bi × V ${q.v} = US$${n0(q.m * q.v)} bi
P ${q.p.toFixed(2)} × Q US$${n0(q.q)} bi`; }
      case 'debt': { const a = M.debtAt(u), dd = M.DEBT.def[a.k]; return `${a.k < M.DEBT.def.length ? `ano ${a.k + 1}: ${dd > 0 ? 'deficit' : 'surplus'} US$${Math.abs(dd)} bi` : "todos os anos incluídos"}
dívida US$${n0(a.debt)} bi`; }
      case 'crowd': { const c = M.crowdAt(u); return `empréstimos do governo US$${n0(c.b)} bi   taxa real ${f(c.r, 2)}%
investimento privado US$${n0(c.inv)} bi   crescimento ${f(M.growthOf(c.b), 2)}%`; }
      case 'growth': { const g = M.growthAt(u); return `capacidade × ${g.k.toFixed(2)}
produto potencial US$${n0(M.EC.yf * g.k)} bi`; }
      case 'rule70': { const t = M.r70At(u); return `year ${t.toFixed(0)}\n${M.R70.g.map(g => `${g}%: × ${((1 + g / 100) ** t).toFixed(2)}`).join('   ')}`; }
      case 'policy': { const p = M.policyAt(u); return `potencial US$${n0(p.yf)} bi
${yp(p)}`; }
    }
    return '';
  },
});
