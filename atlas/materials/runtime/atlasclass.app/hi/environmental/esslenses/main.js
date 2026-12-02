// Chapter 11: law, economics and ethics (the IB ESS HL lenses), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f, r0 = M.r0, k = M.k;
startBook({
  no: 11, PAGES, PLATES, equations: false, clock0: 3,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'treaties': { const u = M.U(s, 'treaties'), y = M.yearAt(u), t = M.TREATIES[M.treatyAt(u)]; return `${r0(y)}: सूचकांक ${r0(M.odsIndex(y))}
${t.name}, ${t.year}`; }
      case 'enforce': { const F = M.fineAt(M.U(s, 'enforce')), e = M.DETER.p * F; return `जुर्माना $${k(F)} × ${M.DETER.p} = $${k(e)}
${e > M.DETER.gain ? 'deters' : "कचरा फेंकना अब भी फ़ायदेमंद है"} (लाभ $${k(M.DETER.gain)})`; }
      case 'extern': { const t = M.taxAt(M.U(s, 'extern')), q = M.qWithTax(t); return `कर $${f(t, 1)} प्रति इकाई
Q = ${f(q, 1)} · P = $${f(M.MKT.a - q, 1)}`; }
      case 'commons': { const E = M.boatsAt(M.U(s, 'commons')); return `${r0(E)} नावें
आय $${r0(M.revenue(E))}k · लागत $${r0(M.cost(E))}k · लाभ $${r0(M.revenue(E) - M.cost(E))}k`; }
      case 'tax': { const p = M.priceAt(M.U(s, 'tax')), a = p / M.FIRMS.sa, b = p / M.FIRMS.sb; return `$${r0(p)} प्रति टन
A घटाता है ${r0(a)} kt · B घटाता है ${r0(b)} kt · कुल ${r0(a + b)} kt`; }
      case 'value': { const n = M.tevAt(M.U(s, 'value')), i = Math.min(M.TEV.length - 1, Math.floor(n)); return `${M.TEV[i].name.toLowerCase()}: $${M.TEV[i].v}M प्रति वर्ष
कुल आर्थिक मूल्य $${M.TEV.total}M प्रति वर्ष`; }
      case 'cba': { const r = M.rateAt(M.U(s, 'cba')); return `बट्टा दर ${f(100 * r, 1)}%
NPV $${f(M.npv(r), 2)} मिलियन: ${M.npv(r) > 0 ? "आगे बढ़ें" : 'reject'}`; }
      case 'intrinsic': return "उपकरणात्मक: अपने उपयोगों के लिए मूल्यवान\nअंतर्निहित: अपने आप में मूल्यवान";
      case 'frames': { const fr = M.FRAMES[M.frameAt(M.U(s, 'frames'))]; return `${fr.name}\n${fr.q}`; }
      case 'justice': { const i = M.decileAt(M.U(s, 'justice')); return `आय का ${i + 1}वाँ दशमक, 10 में से
उत्सर्जन का ${M.DECILES[i]}%`; }
      case 'future': { const r = M.futRateAt(M.U(s, 'future')); return `बट्टा दर ${f(100 * r, 1)}%
${M.FUT.years} वर्षों में $${k(M.FUT.damage)}bn = आज $${f(M.pv(M.FUT.damage, r, M.FUT.years), 1)}bn`; }
    }
    return '';
  },
});
