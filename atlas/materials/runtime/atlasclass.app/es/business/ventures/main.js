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
entregable ${t.k + 1} de ${M.DELIV.length} · tema ${d.topic}`; }
      case 'fit': return `atiende a: ${M.GROUPS[0].k}
problema: ${M.GROUPS[0].need}`;
      case 'value': return `precio ${$(M.VAL.price)} − costo ${$(M.VAL.cost)} = ${$(M.CAPTURE)} capturado
valor ${$(M.VAL.worth)} − precio ${$(M.VAL.price)} = ${$(M.KEEP)} para el cliente`;
      case 'market': { const g = M.mktG(c), a = M.ASKS.map(x => M.quote(x, c)), o = M.OFFERS.map(x => M.quote(x, c)); return `precio pedido más bajo ${$(+Math.min(...a).toFixed(2))} · oferta más alta ${$(+Math.max(...o).toFixed(2))}
${g > 0.99 ? `operando a ${$(M.PRICE)}` : "aún sin operación"}`; }
      case 'compete': { const m = M.MARKETS[M.mktNow(c).k]; return `${m.k}: ${m.eg}
la empresa nueva ${m.entry}`; }
      case 'pestel': { const p = M.PESTEL[M.pestelNow(c).k]; return `${p.f}: ${p.s > 0 ? "una oportunidad" : "una amenaza"}\n${p.ex}`; }
      case 'score': { const r = M.SCORES[M.scoreNow(c).k]; return `${r.f}: ${M.TOWNS[0]} ${sgn(r.a)}, ${M.TOWNS[1]} ${sgn(r.b)}
totales ${sgn(M.TOTAL[0])} y ${sgn(M.TOTAL[1])}`; }
      case 'risk': { const k = M.CASES[M.caseNow(c).k]; return `${k.units} botellas × ${$(M.MARGIN)} = ${$(k.units * M.MARGIN)} frente a ${$(M.FIXED)}
${M.result(k.units) >= 0 ? 'profit' : 'loss'} ${$(Math.abs(M.result(k.units)))} · ${M.COVER} botellas para cubrir el lanzamiento`; }
      case 'design': { const i = Math.min(Math.floor(M.stageAt(c)), M.STAGES.length - 1); return `etapa: ${M.STAGES[i]}
fugas ${pc(M.share(M.INTERVIEW))} (meta ${pc(M.INTERVIEW.bar)}) · la compraría ${pc(M.share(M.MVP))} (meta ${pc(M.MVP.bar)})`; }
      case 'values': { const o = M.OPPS[M.oppNow(c).k]; return `${o.k}\n${o.uses >= 0 ? `se persigue: se apoya en ${M.COMPETENCIES[o.uses]}` : "se descarta: no hay competencia que encaje"}`; }
      case 'goals': { const t = M.orgNow(c), o = M.ORGS[t.k]; return `${o.k}: ${$(o.rev)} − ${$(o.cost)} = ${$(M.PROFIT[t.k])}
a ${o.to}`; }
      case 'ethics': { const t = M.optNow(c); return `${M.OPTIONS[t.k].k}\ntotal ${sgn(M.NET[t.k])}`; }
      case 'forms': { const f = M.FORMS[M.formNow(c).k]; return `${f.k}: ${f.control}\n${f.shield ? "responsabilidad limitada" : "responde personalmente por sus deudas"}`; }
      case 'org': { const d = M.DEPTS[M.deptNow(c).k]; return `${d.k}\n${d.does}`; }
      case 'make': return M.MAKE.map(m => `${m.k}: ${m.per.toLocaleString('en-US')} al día a ${$(m.cost)}`).join('\n');
      case 'chain': { const p = M.parcelAt(c), at = M.CHAIN[Math.min(Math.round(p.s), M.CHAIN.length - 1)]; return `at: ${at}${p.held ? ' (held)' : ''}\n${p.k ? `${M.TRANSIT + M.DELAY.days} días, con interrupción` : `${M.TRANSIT} días de puerta a puerta`}`; }
    }
    return '';
  },
});
