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
        return `equipe ${k}: MB $${M.MB[k - 1]} mil   MC $${M.MC[k - 1]} mil
benefício líquido de ${h} equipes $${M.NB[h]} mil`; }
      case 'scarce': { const n = M.resN(c), x = M.bikesOf(n); return `recursos na fábrica de bicicletas ${Math.floor(n)} de ${M.RES.n}
bicicletas ${f(x)}   pão ${f(M.bread(x))}   (desejado ${M.WANT.bikes}, ${M.WANT.bread})`; }
      case 'systems': { const st = M.sysAt(c); return `${M.SYS.names[st.k]}
coordenado por ${["um plano central", "preços e governo", 'prices'][st.k]}`; }
      case 'ppc': { const x = M.ppcX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `bicicletas ${f(x)} centenas   pão ${f(M.bread(x))} mil
as próximas 100 bicicletas custam ${M.OC[k]} mil pães`; }
      case 'eff': { const a = M.effAt(c); return `bicicletas ${f(a.bikes)}   pão ${f(a.bread)}
${M.STOPS[a.k].kind}`; }
      case 'shapes': { const x = M.shapeX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `próximas 100 bicicletas custam (mil pães)
constante ${M.SHAPES[0].oc[k]}   crescente ${M.SHAPES[1].oc[k]}   decrescente ${M.SHAPES[2].oc[k]}`; }
      case 'grow': { const g = M.growAt(c); return `${M.GROW.cases[g.k].name}
mais bicicletas ${f(M.MAXX * g.kx)}   mais pão ${f(M.MAXY * g.ky)}`; }
      case 'trade': { const t = M.tradeAt(c); return `${t.phase}
Alta ${t.Alta[0].toFixed(0)} milho, ${t.Alta[1].toFixed(0)} aço   Bora ${t.Bora[0].toFixed(0)} milho, ${t.Bora[1].toFixed(0)} aço`; }
      case 'cost': return `explícito $${M.EXPLICIT}   implícito $${M.IMPLICIT}   custo econômico $${M.ECON}
benefício $${M.GIG.worth}: ${M.GIG.worth >= M.ECON ? 'go' : "ficar e trabalhar"}`;
      case 'net': { const q = M.netQ(c), F = M.FIXED * (page.look.fixed || 0), b = lin(M.TB, q), t = lin(M.TC, q) + F;
        return `equipes ${f(q)}   TB ${usd(b)}   TC ${usd(t)}
benefício líquido ${usd(b - t)}   (melhor: ${M.QSTAR} equipes)`; }
      case 'utility': { const k = Math.min(M.MUX.length, Math.max(0, Math.round(M.eatN(c)))); return k ? `taco ${k}: MU ${f(M.MUX[k - 1], 0)} utils
utilidade total ${M.TUX[k]}` : "ainda sem tacos\nutilidade total 0"; }
      case 'budget': { const n = Math.min(Math.floor(M.buyN(c)), M.BUYS.length), b = n ? M.BUYS[n - 1] : null;
        return b ? `${b.x} tacos, ${b.y} vitaminas   gasto $${b.spent} de $${M.INCOME}
utilidade total ${M.TU(b.x, b.y)}   último MU por $ ${b.mup}` : `$${M.INCOME} para gastar
tacos $${M.PX}   vitaminas $${M.PY}`; }
    }
    return '';
  },
});
