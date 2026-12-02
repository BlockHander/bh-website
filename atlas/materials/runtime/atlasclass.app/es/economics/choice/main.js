// Chapter 1: basic economic concepts, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -1e-9 && Math.abs(x) >= 0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const usd = v => `${v < -0.5 ? '−' : ''}$${Math.abs(v).toFixed(0)}k`;
const lin = (a, x) => { const i = Math.min(Math.floor(x), a.length - 2); return a[i] + (a[i + 1] - a[i]) * (x - i); };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['fixed'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'margin': { const n = M.margQ(c), k = Math.min(M.NC, Math.max(1, Math.round(n + 0.4))), h = Math.min(Math.floor(n + 0.05), M.QSTAR);
        return `cuadrilla ${k}: MB $${M.MB[k - 1]}k   MC $${M.MC[k - 1]}k
beneficio neto de ${h} cuadrillas $${M.NB[h]}k`; }
      case 'scarce': { const n = M.resN(c), x = M.bikesOf(n); return `recursos en la fábrica de bicicletas ${Math.floor(n)} de ${M.RES.n}
bicicletas ${f(x)}   pan ${f(M.bread(x))}   (se querían ${M.WANT.bikes}, ${M.WANT.bread})`; }
      case 'systems': { const st = M.sysAt(c); return `${M.SYS.names[st.k]}
coordinada por ${["un plan central", "los precios y el gobierno", 'prices'][st.k]}`; }
      case 'ppc': { const x = M.ppcX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `bicicletas ${f(x)} centenas   pan ${f(M.bread(x))} miles
las siguientes 100 bicicletas cuestan ${M.OC[k]} mil hogazas`; }
      case 'eff': { const a = M.effAt(c); return `bicicletas ${f(a.bikes)}   pan ${f(a.bread)}
${M.STOPS[a.k].kind}`; }
      case 'shapes': { const x = M.shapeX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `las siguientes 100 bicicletas cuestan (miles de hogazas)
constante ${M.SHAPES[0].oc[k]}   creciente ${M.SHAPES[1].oc[k]}   decreciente ${M.SHAPES[2].oc[k]}`; }
      case 'grow': { const g = M.growAt(c); return `${M.GROW.cases[g.k].name}
máximo de bicicletas ${f(M.MAXX * g.kx)}   máximo de pan ${f(M.MAXY * g.ky)}`; }
      case 'trade': { const t = M.tradeAt(c); return `${t.phase}
Alta ${t.Alta[0].toFixed(0)} maíz, ${t.Alta[1].toFixed(0)} acero   Bora ${t.Bora[0].toFixed(0)} maíz, ${t.Bora[1].toFixed(0)} acero`; }
      case 'cost': return `explícito $${M.EXPLICIT}   implícito $${M.IMPLICIT}   costo económico $${M.ECON}
beneficio $${M.GIG.worth}: ${M.GIG.worth >= M.ECON ? 'go' : "quedarse y trabajar"}`;
      case 'net': { const q = M.netQ(c), F = M.FIXED * (page.look.fixed || 0), b = lin(M.TB, q), t = lin(M.TC, q) + F;
        return `cuadrillas ${f(q)}   TB ${usd(b)}   TC ${usd(t)}
beneficio neto ${usd(b - t)}   (mejor: ${M.QSTAR} cuadrillas)`; }
      case 'utility': { const k = Math.min(M.MUX.length, Math.max(0, Math.round(M.eatN(c)))); return k ? `taco ${k}: MU ${f(M.MUX[k - 1], 0)} útiles
utilidad total ${M.TUX[k]}` : "aún sin tacos\nutilidad total 0"; }
      case 'budget': { const n = Math.min(Math.floor(M.buyN(c)), M.BUYS.length), b = n ? M.BUYS[n - 1] : null;
        return b ? `${b.x} tacos, ${b.y} licuados   gastado $${b.spent} de $${M.INCOME}
utilidad total ${M.TU(b.x, b.y)}   última MU por $ ${b.mup}` : `$${M.INCOME} para gastar
tacos $${M.PX}   licuados $${M.PY}`; }
    }
    return '';
  },
});
