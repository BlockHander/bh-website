// Chapter 1 of AP Business with Personal Finance: businesses, competition, and new ideas (Unit 1), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const $ = M.usd, pc = v => `${Math.round(100 * v)}%`, sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s);
    switch (page.scene) {
      case 'canvas': { const t = M.delivNow(s.reduced ? M.CANVAS_STILL : s.c), d = M.DELIV[t.k]; return `${M.CANVAS[d.on]}: ${d.k}
डिलीवरेबल ${t.k + 1} में से ${M.DELIV.length} · विषय ${d.topic}`; }
      case 'fit': return `सेवा दे रहा: ${M.GROUPS[0].k}
समस्या: ${M.GROUPS[0].need}`;
      case 'value': return `कीमत ${$(M.VAL.price)} − लागत ${$(M.VAL.cost)} = ${$(M.CAPTURE)} अर्जित
मूल्य ${$(M.VAL.worth)} − कीमत ${$(M.VAL.price)} = ग्राहक के लिए ${$(M.KEEP)}`;
      case 'market': { const g = M.mktG(c), a = M.ASKS.map(x => M.quote(x, c)), o = M.OFFERS.map(x => M.quote(x, c)); return `सबसे कम माँग ${$(+Math.min(...a).toFixed(2))} · सबसे ऊँची पेशकश ${$(+Math.max(...o).toFixed(2))}
${g > 0.99 ? `${$(M.PRICE)} पर सौदे हो रहे हैं` : "अभी कोई सौदा नहीं"}`; }
      case 'compete': { const m = M.MARKETS[M.mktNow(c).k]; return `${m.k}: ${m.eg}
नई फ़र्म ${m.entry}`; }
      case 'pestel': { const p = M.PESTEL[M.pestelNow(c).k]; return `${p.f}: ${p.s > 0 ? "एक अवसर" : "एक ख़तरा"}\n${p.ex}`; }
      case 'score': { const r = M.SCORES[M.scoreNow(c).k]; return `${r.f}: ${M.TOWNS[0]} ${sgn(r.a)}, ${M.TOWNS[1]} ${sgn(r.b)}
कुल ${sgn(M.TOTAL[0])} और ${sgn(M.TOTAL[1])}`; }
      case 'risk': { const k = M.CASES[M.caseNow(c).k]; return `${k.units} बोतलें × ${$(M.MARGIN)} = ${$(k.units * M.MARGIN)}, ${$(M.FIXED)} के सामने
${M.result(k.units) >= 0 ? 'profit' : 'loss'} ${$(Math.abs(M.result(k.units)))} · लॉन्च की लागत निकालने के लिए ${M.COVER} बोतलें`; }
      case 'design': { const i = Math.min(Math.floor(M.stageAt(c)), M.STAGES.length - 1); return `चरण: ${M.STAGES[i]}
रिसाव ${pc(M.share(M.INTERVIEW))} (पट्टी ${pc(M.INTERVIEW.bar)}) · ख़रीदेंगे ${pc(M.share(M.MVP))} (पट्टी ${pc(M.MVP.bar)})`; }
      case 'values': { const o = M.OPPS[M.oppNow(c).k]; return `${o.k}\n${o.uses >= 0 ? `आगे बढ़ें: ${M.COMPETENCIES[o.uses]} पर टिका` : "छोड़ें: कोई मेल खाती क्षमता नहीं"}`; }
      case 'goals': { const t = M.orgNow(c), o = M.ORGS[t.k]; return `${o.k}: ${$(o.rev)} − ${$(o.cost)} = ${$(M.PROFIT[t.k])}
${o.to} तक`; }
      case 'ethics': { const t = M.optNow(c); return `${M.OPTIONS[t.k].k}\ntotal ${sgn(M.NET[t.k])}`; }
      case 'forms': { const f = M.FORMS[M.formNow(c).k]; return `${f.k}: ${f.control}\n${f.shield ? "सीमित दायित्व" : "अपने कर्ज़ों के लिए व्यक्तिगत रूप से उत्तरदायी"}`; }
      case 'org': { const d = M.DEPTS[M.deptNow(c).k]; return `${d.k}\n${d.does}`; }
      case 'make': return M.MAKE.map(m => `${m.k}: ${$(m.cost)} पर ${m.per.toLocaleString('en-US')} प्रति दिन`).join('\n');
      case 'chain': { const p = M.parcelAt(c), at = M.CHAIN[Math.min(Math.round(p.s), M.CHAIN.length - 1)]; return `at: ${at}${p.held ? ' (held)' : ''}\n${p.k ? `${M.TRANSIT + M.DELAY.days} दिन, रुकावट के साथ` : `${M.TRANSIT} दिन, दरवाज़े से दरवाज़े तक`}`; }
    }
    return '';
  },
});
