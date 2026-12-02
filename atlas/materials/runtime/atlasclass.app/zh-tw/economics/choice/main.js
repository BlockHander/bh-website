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
        return `第 ${k} 組：MB $${M.MB[k - 1]}k   MC $${M.MC[k - 1]}k
${h} 組的淨效益 $${M.NB[h]}k`; }
      case 'scarce': { const n = M.resN(c), x = M.bikesOf(n); return `自行車工廠的資源 ${Math.floor(n)} / ${M.RES.n}
自行車 ${f(x)}   麵包 ${f(M.bread(x))}   (目標 ${M.WANT.bikes}, ${M.WANT.bread})`; }
      case 'systems': { const st = M.sysAt(c); return `${M.SYS.names[st.k]}
由${["中央計畫", "價格與政府", 'prices'][st.k]}協調`; }
      case 'ppc': { const x = M.ppcX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `自行車 ${f(x)} 百   麵包 ${f(M.bread(x))} 千
下 100 輛自行車要花 ${M.OC[k]} 千條麵包`; }
      case 'eff': { const a = M.effAt(c); return `自行車 ${f(a.bikes)}   麵包 ${f(a.bread)}
${M.STOPS[a.k].kind}`; }
      case 'shapes': { const x = M.shapeX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `下 100 輛自行車的成本（千條麵包）
固定 ${M.SHAPES[0].oc[k]}   遞增 ${M.SHAPES[1].oc[k]}   遞減 ${M.SHAPES[2].oc[k]}`; }
      case 'grow': { const g = M.growAt(c); return `${M.GROW.cases[g.k].name}
最多自行車 ${f(M.MAXX * g.kx)}   最多麵包 ${f(M.MAXY * g.ky)}`; }
      case 'trade': { const t = M.tradeAt(c); return `${t.phase}
Alta ${t.Alta[0].toFixed(0)} 玉米、${t.Alta[1].toFixed(0)} 鋼鐵   Bora ${t.Bora[0].toFixed(0)} 玉米、${t.Bora[1].toFixed(0)} 鋼鐵`; }
      case 'cost': return `顯性 $${M.EXPLICIT}   隱性 $${M.IMPLICIT}   經濟成本 $${M.ECON}
效益 $${M.GIG.worth}：${M.GIG.worth >= M.ECON ? 'go' : "留下來工作"}`;
      case 'net': { const q = M.netQ(c), F = M.FIXED * (page.look.fixed || 0), b = lin(M.TB, q), t = lin(M.TC, q) + F;
        return `組數 ${f(q)}   TB ${usd(b)}   TC ${usd(t)}
淨效益 ${usd(b - t)}   (最佳：${M.QSTAR} 組)`; }
      case 'utility': { const k = Math.min(M.MUX.length, Math.max(0, Math.round(M.eatN(c)))); return k ? `玉米捲餅 ${k}：MU ${f(M.MUX[k - 1], 0)} 效用單位
總效用 ${M.TUX[k]}` : "還沒吃玉米捲餅\n總效用 0"; }
      case 'budget': { const n = Math.min(Math.floor(M.buyN(c)), M.BUYS.length), b = n ? M.BUYS[n - 1] : null;
        return b ? `${b.x} 個玉米捲餅、${b.y} 杯冰沙   已花 $${b.spent} / $${M.INCOME}
總效用 ${M.TU(b.x, b.y)}   最後一個每元 MU ${b.mup}` : `可花 $${M.INCOME}
玉米捲餅 $${M.PX}   冰沙 $${M.PY}`; }
    }
    return '';
  },
});
