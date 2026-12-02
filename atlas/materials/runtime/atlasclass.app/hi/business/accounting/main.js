// Chapter 4 of AP Business with Personal Finance: business finance and accounting (Unit 3, Part 2), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const $ = v => (v < -0.5 ? '−' : '') + '$' + Math.round(Math.abs(v)).toLocaleString('en-US');
const pc = (v, n = 1) => `${(v * 100).toFixed(n)}%`;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s);
    switch (page.scene) {
      case 'cover': return `${M.NAME}, वर्ष 2 (काल्पनिक)
शुद्ध लाभ ${$(M.Y2.net)}   नकदी में बदलाव ${$(M.CF2.net)}`;
      case 'ledger': { const [A, L, E] = M.LEDGER[M.txNow(c).k]; return `परिसंपत्तियाँ ${$(A)}
= देयताएँ ${$(L)} + इक्विटी ${$(E)}`; }
      case 'depts': return "लेखा रिकॉर्ड और रिपोर्ट बनाता है\nवित्त विश्लेषण करके सुझाव देता है";
      case 'startup': return `एकमुश्त ${$(M.ONE_TIME)} + आरंभिक ${$(M.INITIAL)}
शुरुआती लागतें ${$(M.STARTUP_TOTAL)}`;
      case 'costs': { const q = Math.round(M.qAt(c)); return `${q} मग: स्थिर ${$(M.FIXED)} + परिवर्ती ${$(q * M.VC)}
कुल लागतें ${$(M.tc(q))}`; }
      case 'breakeven': { const q = Math.round(M.qAt(c)), p = M.tr(q) - M.tc(q); return `${q} मग: राजस्व ${$(M.tr(q))}, लागतें ${$(M.tc(q))}
${p < 0 ? 'loss' : 'profit'} ${$(Math.abs(p))}   समता बिंदु ${M.BE} मग`; }
      case 'capital': return `ज़रूरत ${$(M.NEED)}
${$(M.OWNER)} + ${$(M.INVESTOR)} + ${$(M.LOAN)} जुटाए गए`;
      case 'returns': { const m = M.monthAt(c); return `महीना ${m.toFixed(1)}: $${M.priceAt(m).toFixed(2)}
प्रतिफल (${'$' + M.SHARE.div.toFixed(2)} + $${M.SHARE.gain.toFixed(2)}) ÷ $${M.SHARE.buy.toFixed(2)} = ${pc(M.SHARE.ret)}`; }
      case 'pitch': return `${pc(M.STAKE, 0)} के लिए ${$(M.INVESTOR)}
मूल्यांकन ${$(M.POST)}`;
      case 'income': { const y = M.yearNow(c).k ? M.Y2 : M.Y1; return `वर्ष ${M.yearNow(c).k + 1}: राजस्व ${$(y.rev)}
शुद्ध लाभ ${$(y.net)} (राजस्व का ${pc(y.npm)})`; }
      case 'margins': return `सकल ${pc(M.Y1.gpm)} → ${pc(M.Y2.gpm)}   परिचालन ${pc(M.Y1.opm)} → ${pc(M.Y2.opm)}
शुद्ध ${pc(M.Y1.npm)} → ${pc(M.Y2.npm)}`;
      case 'plan': return `वर्ष 3 अनुमानित: राजस्व ${$(M.Y3.rev)}
शुद्ध लाभ ${$(M.Y3.net)}`;
      case 'balance': { const b = M.yearNow(c).k ? M.BS2 : M.BS1; return `परिसंपत्तियाँ ${$(b.A)}
= देयताएँ ${$(b.L)} + इक्विटी ${$(b.EQ)}`; }
      case 'wc': { const [n, a, l] = M.WC_CASES[M.turn(c, 3).k]; return `${n}
कार्यशील पूँजी ${$(a)} − ${$(l)} = ${$(a - l)}`; }
      case 'networth': return `परिसंपत्तियाँ ${$(M.HH.A)} − देयताएँ ${$(M.HH.L)}
शुद्ध संपत्ति ${$(M.HH.NW)}`;
      case 'cash': return `${$(M.CASH1)} + ${$(M.CF2.operating)} − ${$(-M.CF2.investing)} − ${$(-M.CF2.financing)}\n= ${$(M.CASH2)}`;
      case 'bridge': return `शुद्ध लाभ ${$(M.Y2.net)}
नकदी में बदलाव ${$(M.CF2.net)}`;
      case 'ethics': { const f = M.fakeAt(c); return `वास्तविक शुद्ध लाभ ${$(M.Y2.net)}
रिपोर्ट किया गया ${$(M.Y2.net + (M.COOKED.net - M.Y2.net) * f)}`; }
    }
    return '';
  },
});
