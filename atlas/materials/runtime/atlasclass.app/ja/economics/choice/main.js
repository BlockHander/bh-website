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
        return `班 ${k}: MB $${M.MB[k - 1]}k   MC $${M.MC[k - 1]}k
${h}班の純便益 $${M.NB[h]}k`; }
      case 'scarce': { const n = M.resN(c), x = M.bikesOf(n); return `自転車工場の資源 ${Math.floor(n)} / ${M.RES.n}
自転車 ${f(x)}   パン ${f(M.bread(x))}   (希望 ${M.WANT.bikes}, ${M.WANT.bread})`; }
      case 'systems': { const st = M.sysAt(c); return `${M.SYS.names[st.k]}
調整役: ${["中央計画", "価格と政府", 'prices'][st.k]}`; }
      case 'ppc': { const x = M.ppcX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `自転車 ${f(x)} 百台   パン ${f(M.bread(x))} 千個
次の100台の自転車の費用は ${M.OC[k]} 千個のパン`; }
      case 'eff': { const a = M.effAt(c); return `自転車 ${f(a.bikes)}   パン ${f(a.bread)}
${M.STOPS[a.k].kind}`; }
      case 'shapes': { const x = M.shapeX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `次の100台の自転車の費用(パン千個)
一定 ${M.SHAPES[0].oc[k]}   逓増 ${M.SHAPES[1].oc[k]}   逓減 ${M.SHAPES[2].oc[k]}`; }
      case 'grow': { const g = M.growAt(c); return `${M.GROW.cases[g.k].name}
自転車の最大 ${f(M.MAXX * g.kx)}   パンの最大 ${f(M.MAXY * g.ky)}`; }
      case 'trade': { const t = M.tradeAt(c); return `${t.phase}
アルタ: トウモロコシ ${t.Alta[0].toFixed(0)}, 鉄鋼 ${t.Alta[1].toFixed(0)}   ボーラ: トウモロコシ ${t.Bora[0].toFixed(0)}, 鉄鋼 ${t.Bora[1].toFixed(0)}`; }
      case 'cost': return `明示的 $${M.EXPLICIT}   暗黙的 $${M.IMPLICIT}   経済的費用 $${M.ECON}
便益 $${M.GIG.worth}: ${M.GIG.worth >= M.ECON ? 'go' : "残って働く"}`;
      case 'net': { const q = M.netQ(c), F = M.FIXED * (page.look.fixed || 0), b = lin(M.TB, q), t = lin(M.TC, q) + F;
        return `班 ${f(q)}   TB ${usd(b)}   TC ${usd(t)}
純便益 ${usd(b - t)}   (最適: ${M.QSTAR}班)`; }
      case 'utility': { const k = Math.min(M.MUX.length, Math.max(0, Math.round(M.eatN(c)))); return k ? `タコス ${k}個目: MU ${f(M.MUX[k - 1], 0)} ユーティル
総効用 ${M.TUX[k]}` : "まだタコスなし\n総効用 0"; }
      case 'budget': { const n = Math.min(Math.floor(M.buyN(c)), M.BUYS.length), b = n ? M.BUYS[n - 1] : null;
        return b ? `タコス ${b.x}個、スムージー ${b.y}杯   支出 $${b.spent} / $${M.INCOME}
総効用 ${M.TU(b.x, b.y)}   直近の1ドルあたりMU ${b.mup}` : `使える金額 $${M.INCOME}
タコス $${M.PX}   スムージー $${M.PY}`; }
    }
    return '';
  },
});
