// Chapter 5: long-run consequences of stabilization policies, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = v => (v < -1e-9 ? '−' : '') + Math.round(Math.abs(v)).toLocaleString('en-US');
const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const yp = q => `PIB real $${n0(q.y)} mil millones   nivel de precios ${f(q.p)}`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.uOf(s, page.scene);
    switch (page.scene) {
      case 'chain': { const c = M.chainAt(u); return `dinero $${n0(c.m)} mil millones   interés ${f(c.i)}%   inversión $${n0(c.inv)} mil millones
${yp(c)}`; }
      case 'gap': { const g = M.gapAt(u); return `izquierda: ${yp(g.left)}
derecha: ${yp(g.right)}`; }
      case 'phil': { const p = M.philAt(u); return `${yp(p)}
desempleo ${f(p.u)}%   inflación ${f(p.pi)}%`; }
      case 'expect': { const p = M.expectAt(u); return `${p.at}: ${yp(p)}
desempleo ${f(p.u)}%   inflación ${f(p.pi)}%   esperada ${f(p.pe)}%`; }
      case 'qtm': { const q = M.qtmAt(u); return `M $${n0(q.m)} mil millones × V ${q.v} = $${n0(q.m * q.v)} mil millones
P ${q.p.toFixed(2)} × Q $${n0(q.q)} mil millones`; }
      case 'debt': { const a = M.debtAt(u), dd = M.DEBT.def[a.k]; return `${a.k < M.DEBT.def.length ? `año ${a.k + 1}: ${dd > 0 ? 'deficit' : 'surplus'} $${Math.abs(dd)} mil millones` : "todos los años incluidos"}
deuda $${n0(a.debt)} mil millones`; }
      case 'crowd': { const c = M.crowdAt(u); return `endeudamiento del gobierno $${n0(c.b)} mil millones   tasa real ${f(c.r, 2)}%
inversión privada $${n0(c.inv)} mil millones   crecimiento ${f(M.growthOf(c.b), 2)}%`; }
      case 'growth': { const g = M.growthAt(u); return `capacidad × ${g.k.toFixed(2)}
producto potencial $${n0(M.EC.yf * g.k)} mil millones`; }
      case 'rule70': { const t = M.r70At(u); return `year ${t.toFixed(0)}\n${M.R70.g.map(g => `${g}%: × ${((1 + g / 100) ** t).toFixed(2)}`).join('   ')}`; }
      case 'policy': { const p = M.policyAt(u); return `potencial $${n0(p.yf)} mil millones
${yp(p)}`; }
    }
    return '';
  },
});
