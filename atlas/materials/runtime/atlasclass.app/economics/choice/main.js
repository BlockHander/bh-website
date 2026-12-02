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
        return `crew ${k}: MB $${M.MB[k - 1]}k   MC $${M.MC[k - 1]}k\nnet benefit of ${h} crews $${M.NB[h]}k`; }
      case 'scarce': { const n = M.resN(c), x = M.bikesOf(n); return `resources at the bike works ${Math.floor(n)} of ${M.RES.n}\nbicycles ${f(x)}   bread ${f(M.bread(x))}   (wanted ${M.WANT.bikes}, ${M.WANT.bread})`; }
      case 'systems': { const st = M.sysAt(c); return `${M.SYS.names[st.k]}\ncoordinated by ${['a central plan', 'prices and government', 'prices'][st.k]}`; }
      case 'ppc': { const x = M.ppcX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `bicycles ${f(x)} hundred   bread ${f(M.bread(x))} thousand\nnext 100 bicycles cost ${M.OC[k]} thousand loaves`; }
      case 'eff': { const a = M.effAt(c); return `bicycles ${f(a.bikes)}   bread ${f(a.bread)}\n${M.STOPS[a.k].kind}`; }
      case 'shapes': { const x = M.shapeX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `next 100 bicycles cost (thousand loaves)\nconstant ${M.SHAPES[0].oc[k]}   increasing ${M.SHAPES[1].oc[k]}   decreasing ${M.SHAPES[2].oc[k]}`; }
      case 'grow': { const g = M.growAt(c); return `${M.GROW.cases[g.k].name}\nmost bicycles ${f(M.MAXX * g.kx)}   most bread ${f(M.MAXY * g.ky)}`; }
      case 'trade': { const t = M.tradeAt(c); return `${t.phase}\nAlta ${t.Alta[0].toFixed(0)} corn, ${t.Alta[1].toFixed(0)} steel   Bora ${t.Bora[0].toFixed(0)} corn, ${t.Bora[1].toFixed(0)} steel`; }
      case 'cost': return `explicit $${M.EXPLICIT}   implicit $${M.IMPLICIT}   economic cost $${M.ECON}\nbenefit $${M.GIG.worth}: ${M.GIG.worth >= M.ECON ? 'go' : 'stay and work'}`;
      case 'net': { const q = M.netQ(c), F = M.FIXED * (page.look.fixed || 0), b = lin(M.TB, q), t = lin(M.TC, q) + F;
        return `crews ${f(q)}   TB ${usd(b)}   TC ${usd(t)}\nnet benefit ${usd(b - t)}   (best: ${M.QSTAR} crews)`; }
      case 'utility': { const k = Math.min(M.MUX.length, Math.max(0, Math.round(M.eatN(c)))); return k ? `taco ${k}: MU ${f(M.MUX[k - 1], 0)} utils\ntotal utility ${M.TUX[k]}` : 'no tacos yet\ntotal utility 0'; }
      case 'budget': { const n = Math.min(Math.floor(M.buyN(c)), M.BUYS.length), b = n ? M.BUYS[n - 1] : null;
        return b ? `${b.x} tacos, ${b.y} smoothies   spent $${b.spent} of $${M.INCOME}\ntotal utility ${M.TU(b.x, b.y)}   last MU per $ ${b.mup}` : `$${M.INCOME} to spend\ntacos $${M.PX}   smoothies $${M.PY}`; }
    }
    return '';
  },
});
