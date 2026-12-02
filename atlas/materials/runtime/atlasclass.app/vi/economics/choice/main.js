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
        return `đội ${k}: MB $${M.MB[k - 1]}k   MC $${M.MC[k - 1]}k
lợi ích ròng của ${h} đội $${M.NB[h]}k`; }
      case 'scarce': { const n = M.resN(c), x = M.bikesOf(n); return `nguồn lực tại xưởng xe đạp ${Math.floor(n)} trên ${M.RES.n}
xe đạp ${f(x)}   bánh mì ${f(M.bread(x))}   (cần ${M.WANT.bikes}, ${M.WANT.bread})`; }
      case 'systems': { const st = M.sysAt(c); return `${M.SYS.names[st.k]}
do ${["một kế hoạch tập trung", "giá cả và chính phủ", 'prices'][st.k]} điều phối`; }
      case 'ppc': { const x = M.ppcX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `xe đạp ${f(x)} trăm   bánh mì ${f(M.bread(x))} nghìn
100 chiếc xe đạp tiếp theo tốn ${M.OC[k]} nghìn ổ bánh`; }
      case 'eff': { const a = M.effAt(c); return `xe đạp ${f(a.bikes)}   bánh mì ${f(a.bread)}
${M.STOPS[a.k].kind}`; }
      case 'shapes': { const x = M.shapeX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `100 chiếc xe đạp tiếp theo (nghìn ổ bánh)
không đổi ${M.SHAPES[0].oc[k]}   tăng dần ${M.SHAPES[1].oc[k]}   giảm dần ${M.SHAPES[2].oc[k]}`; }
      case 'grow': { const g = M.growAt(c); return `${M.GROW.cases[g.k].name}
nhiều xe đạp nhất ${f(M.MAXX * g.kx)}   nhiều bánh mì nhất ${f(M.MAXY * g.ky)}`; }
      case 'trade': { const t = M.tradeAt(c); return `${t.phase}
Alta ${t.Alta[0].toFixed(0)} ngô, ${t.Alta[1].toFixed(0)} thép   Bora ${t.Bora[0].toFixed(0)} ngô, ${t.Bora[1].toFixed(0)} thép`; }
      case 'cost': return `hiện $${M.EXPLICIT}   ẩn $${M.IMPLICIT}   chi phí kinh tế $${M.ECON}
lợi ích $${M.GIG.worth}: ${M.GIG.worth >= M.ECON ? 'go' : "ở lại làm việc"}`;
      case 'net': { const q = M.netQ(c), F = M.FIXED * (page.look.fixed || 0), b = lin(M.TB, q), t = lin(M.TC, q) + F;
        return `đội ${f(q)}   TB ${usd(b)}   TC ${usd(t)}
lợi ích ròng ${usd(b - t)}   (tốt nhất: ${M.QSTAR} đội)`; }
      case 'utility': { const k = Math.min(M.MUX.length, Math.max(0, Math.round(M.eatN(c)))); return k ? `taco ${k}: MU ${f(M.MUX[k - 1], 0)} đơn vị hữu dụng
tổng hữu dụng ${M.TUX[k]}` : "chưa có taco nào\ntổng hữu dụng 0"; }
      case 'budget': { const n = Math.min(Math.floor(M.buyN(c)), M.BUYS.length), b = n ? M.BUYS[n - 1] : null;
        return b ? `${b.x} taco, ${b.y} sinh tố   đã chi $${b.spent} trên $${M.INCOME}
tổng hữu dụng ${M.TU(b.x, b.y)}   MU trên mỗi $ lần cuối ${b.mup}` : `$${M.INCOME} để chi tiêu
taco $${M.PX}   sinh tố $${M.PY}`; }
    }
    return '';
  },
});
