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
      case 'canvas': { const t = M.delivNow(s.reduced ? M.CANVAS_STILL : s.c), d = M.DELIV[t.k]; return `${M.CANVAS[d.on]}: ${d.k}\ndeliverable ${t.k + 1} of ${M.DELIV.length} · topic ${d.topic}`; }
      case 'fit': return `serving: ${M.GROUPS[0].k}\nproblem: ${M.GROUPS[0].need}`;
      case 'value': return `price ${$(M.VAL.price)} − cost ${$(M.VAL.cost)} = ${$(M.CAPTURE)} captured\nworth ${$(M.VAL.worth)} − price ${$(M.VAL.price)} = ${$(M.KEEP)} to the customer`;
      case 'market': { const g = M.mktG(c), a = M.ASKS.map(x => M.quote(x, c)), o = M.OFFERS.map(x => M.quote(x, c)); return `lowest ask ${$(+Math.min(...a).toFixed(2))} · highest offer ${$(+Math.max(...o).toFixed(2))}\n${g > 0.99 ? `trading at ${$(M.PRICE)}` : 'no trade yet'}`; }
      case 'compete': { const m = M.MARKETS[M.mktNow(c).k]; return `${m.k}: ${m.eg}\nthe new firm ${m.entry}`; }
      case 'pestel': { const p = M.PESTEL[M.pestelNow(c).k]; return `${p.f}: ${p.s > 0 ? 'an opportunity' : 'a threat'}\n${p.ex}`; }
      case 'score': { const r = M.SCORES[M.scoreNow(c).k]; return `${r.f}: ${M.TOWNS[0]} ${sgn(r.a)}, ${M.TOWNS[1]} ${sgn(r.b)}\ntotals ${sgn(M.TOTAL[0])} and ${sgn(M.TOTAL[1])}`; }
      case 'risk': { const k = M.CASES[M.caseNow(c).k]; return `${k.units} bottles × ${$(M.MARGIN)} = ${$(k.units * M.MARGIN)} against ${$(M.FIXED)}\n${M.result(k.units) >= 0 ? 'profit' : 'loss'} ${$(Math.abs(M.result(k.units)))} · ${M.COVER} bottles to cover the launch`; }
      case 'design': { const i = Math.min(Math.floor(M.stageAt(c)), M.STAGES.length - 1); return `stage: ${M.STAGES[i]}\nleaks ${pc(M.share(M.INTERVIEW))} (bar ${pc(M.INTERVIEW.bar)}) · would buy ${pc(M.share(M.MVP))} (bar ${pc(M.MVP.bar)})`; }
      case 'values': { const o = M.OPPS[M.oppNow(c).k]; return `${o.k}\n${o.uses >= 0 ? `pursue: draws on ${M.COMPETENCIES[o.uses]}` : 'pass: no matching competency'}`; }
      case 'goals': { const t = M.orgNow(c), o = M.ORGS[t.k]; return `${o.k}: ${$(o.rev)} − ${$(o.cost)} = ${$(M.PROFIT[t.k])}\nto ${o.to}`; }
      case 'ethics': { const t = M.optNow(c); return `${M.OPTIONS[t.k].k}\ntotal ${sgn(M.NET[t.k])}`; }
      case 'forms': { const f = M.FORMS[M.formNow(c).k]; return `${f.k}: ${f.control}\n${f.shield ? 'limited liability' : 'personally liable for its debts'}`; }
      case 'org': { const d = M.DEPTS[M.deptNow(c).k]; return `${d.k}\n${d.does}`; }
      case 'make': return M.MAKE.map(m => `${m.k}: ${m.per.toLocaleString('en-US')} a day at ${$(m.cost)}`).join('\n');
      case 'chain': { const p = M.parcelAt(c), at = M.CHAIN[Math.min(Math.round(p.s), M.CHAIN.length - 1)]; return `at: ${at}${p.held ? ' (held)' : ''}\n${p.k ? `${M.TRANSIT + M.DELAY.days} days, disrupted` : `${M.TRANSIT} days door to door`}`; }
    }
    return '';
  },
});
