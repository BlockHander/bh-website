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
        return `第 ${k} 队：MB $${M.MB[k - 1]}k   MC $${M.MC[k - 1]}k
${h} 队的净效益 $${M.NB[h]}k`; }
      case 'scarce': { const n = M.resN(c), x = M.bikesOf(n); return `自行车厂的资源 ${Math.floor(n)} / ${M.RES.n}
自行车 ${f(x)}   面包 ${f(M.bread(x))}   （想要 ${M.WANT.bikes}，${M.WANT.bread}）`; }
      case 'systems': { const st = M.sysAt(c); return `${M.SYS.names[st.k]}
由${["中央计划", "价格和政府", 'prices'][st.k]}协调`; }
      case 'ppc': { const x = M.ppcX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `自行车 ${f(x)} 百辆   面包 ${f(M.bread(x))} 千个
下 100 辆自行车的成本是 ${M.OC[k]} 千个面包`; }
      case 'eff': { const a = M.effAt(c); return `自行车 ${f(a.bikes)}   面包 ${f(a.bread)}
${M.STOPS[a.k].kind}`; }
      case 'shapes': { const x = M.shapeX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `下 100 辆自行车的成本（千个面包）
不变 ${M.SHAPES[0].oc[k]}   递增 ${M.SHAPES[1].oc[k]}   递减 ${M.SHAPES[2].oc[k]}`; }
      case 'grow': { const g = M.growAt(c); return `${M.GROW.cases[g.k].name}
自行车最多 ${f(M.MAXX * g.kx)}   面包最多 ${f(M.MAXY * g.ky)}`; }
      case 'trade': { const t = M.tradeAt(c); return `${t.phase}
Alta：${t.Alta[0].toFixed(0)} 玉米，${t.Alta[1].toFixed(0)} 钢铁   Bora：${t.Bora[0].toFixed(0)} 玉米，${t.Bora[1].toFixed(0)} 钢铁`; }
      case 'cost': return `显性 $${M.EXPLICIT}   隐性 $${M.IMPLICIT}   经济成本 $${M.ECON}
收益 $${M.GIG.worth}：${M.GIG.worth >= M.ECON ? 'go' : "留下来工作"}`;
      case 'net': { const q = M.netQ(c), F = M.FIXED * (page.look.fixed || 0), b = lin(M.TB, q), t = lin(M.TC, q) + F;
        return `总量 ${f(q)}   TB ${usd(b)}   TC ${usd(t)}
净效益 ${usd(b - t)}   （最优：${M.QSTAR} 队）`; }
      case 'utility': { const k = Math.min(M.MUX.length, Math.max(0, Math.round(M.eatN(c)))); return k ? `第 ${k} 个玉米卷：MU ${f(M.MUX[k - 1], 0)} 效用单位
总效用 ${M.TUX[k]}` : "还没有玉米卷\n总效用 0"; }
      case 'budget': { const n = Math.min(Math.floor(M.buyN(c)), M.BUYS.length), b = n ? M.BUYS[n - 1] : null;
        return b ? `${b.x} 个玉米卷，${b.y} 杯奶昔   已花 $${b.spent}，共 $${M.INCOME}
总效用 ${M.TU(b.x, b.y)}   最后一次每美元 MU ${b.mup}` : `可花 $${M.INCOME}
玉米卷 $${M.PX}   奶昔 $${M.PY}`; }
    }
    return '';
  },
});
