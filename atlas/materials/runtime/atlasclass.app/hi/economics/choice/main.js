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
        return `दल ${k}: MB $${M.MB[k - 1]}k   MC $${M.MC[k - 1]}k
${h} दलों का शुद्ध लाभ $${M.NB[h]}k`; }
      case 'scarce': { const n = M.resN(c), x = M.bikesOf(n); return `साइकिल कारख़ाने में संसाधन ${Math.floor(n)} में से ${M.RES.n}
साइकिलें ${f(x)}   रोटी ${f(M.bread(x))}   (चाहिए था ${M.WANT.bikes}, ${M.WANT.bread})`; }
      case 'systems': { const st = M.sysAt(c); return `${M.SYS.names[st.k]}
${["एक केंद्रीय योजना", "कीमतें और सरकार", 'prices'][st.k]} द्वारा समन्वित`; }
      case 'ppc': { const x = M.ppcX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `साइकिलें ${f(x)} सौ   रोटी ${f(M.bread(x))} हज़ार
अगली 100 साइकिलों की लागत ${M.OC[k]} हज़ार रोटियाँ`; }
      case 'eff': { const a = M.effAt(c); return `साइकिलें ${f(a.bikes)}   रोटी ${f(a.bread)}
${M.STOPS[a.k].kind}`; }
      case 'shapes': { const x = M.shapeX(c), k = Math.min(Math.floor(x + 1e-6), 4); return `अगली 100 साइकिलों की लागत (हज़ार रोटियाँ)
स्थिर ${M.SHAPES[0].oc[k]}   बढ़ती ${M.SHAPES[1].oc[k]}   घटती ${M.SHAPES[2].oc[k]}`; }
      case 'grow': { const g = M.growAt(c); return `${M.GROW.cases[g.k].name}
सबसे ज़्यादा साइकिलें ${f(M.MAXX * g.kx)}   सबसे ज़्यादा रोटी ${f(M.MAXY * g.ky)}`; }
      case 'trade': { const t = M.tradeAt(c); return `${t.phase}
Alta ${t.Alta[0].toFixed(0)} मक्का, ${t.Alta[1].toFixed(0)} इस्पात   Bora ${t.Bora[0].toFixed(0)} मक्का, ${t.Bora[1].toFixed(0)} इस्पात`; }
      case 'cost': return `स्पष्ट $${M.EXPLICIT}   अस्पष्ट $${M.IMPLICIT}   आर्थिक लागत $${M.ECON}
लाभ $${M.GIG.worth}: ${M.GIG.worth >= M.ECON ? 'go' : "रुकें और काम करें"}`;
      case 'net': { const q = M.netQ(c), F = M.FIXED * (page.look.fixed || 0), b = lin(M.TB, q), t = lin(M.TC, q) + F;
        return `दल ${f(q)}   TB ${usd(b)}   TC ${usd(t)}
शुद्ध लाभ ${usd(b - t)}   (सर्वोत्तम: ${M.QSTAR} दल)`; }
      case 'utility': { const k = Math.min(M.MUX.length, Math.max(0, Math.round(M.eatN(c)))); return k ? `टैको ${k}: MU ${f(M.MUX[k - 1], 0)} यूटिल
कुल उपयोगिता ${M.TUX[k]}` : "अभी कोई टैको नहीं\nकुल उपयोगिता 0"; }
      case 'budget': { const n = Math.min(Math.floor(M.buyN(c)), M.BUYS.length), b = n ? M.BUYS[n - 1] : null;
        return b ? `${b.x} टैको, ${b.y} स्मूदी   खर्च $${M.INCOME} में से $${b.spent}
कुल उपयोगिता ${M.TU(b.x, b.y)}   अंतिम MU प्रति $ ${b.mup}` : `खर्च करने को $${M.INCOME}
टैको $${M.PX}   स्मूदी $${M.PY}`; }
    }
    return '';
  },
});
