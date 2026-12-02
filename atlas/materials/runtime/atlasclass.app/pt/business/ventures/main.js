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
entrega ${t.k + 1} de ${M.DELIV.length} · tópico ${d.topic}`; }
      case 'fit': return `atendendo: ${M.GROUPS[0].k}
problema: ${M.GROUPS[0].need}`;
      case 'value': return `preço ${$(M.VAL.price)} − custo ${$(M.VAL.cost)} = ${$(M.CAPTURE)} captados
valor ${$(M.VAL.worth)} − preço ${$(M.VAL.price)} = ${$(M.KEEP)} para o cliente`;
      case 'market': { const g = M.mktG(c), a = M.ASKS.map(x => M.quote(x, c)), o = M.OFFERS.map(x => M.quote(x, c)); return `menor preço pedido ${$(+Math.min(...a).toFixed(2))} · maior oferta ${$(+Math.max(...o).toFixed(2))}
${g > 0.99 ? `negociando a ${$(M.PRICE)}` : "nenhuma negociação ainda"}`; }
      case 'compete': { const m = M.MARKETS[M.mktNow(c).k]; return `${m.k}: ${m.eg}
a nova empresa ${m.entry}`; }
      case 'pestel': { const p = M.PESTEL[M.pestelNow(c).k]; return `${p.f}: ${p.s > 0 ? "uma oportunidade" : "uma ameaça"}\n${p.ex}`; }
      case 'score': { const r = M.SCORES[M.scoreNow(c).k]; return `${r.f}: ${M.TOWNS[0]} ${sgn(r.a)}, ${M.TOWNS[1]} ${sgn(r.b)}
totais ${sgn(M.TOTAL[0])} e ${sgn(M.TOTAL[1])}`; }
      case 'risk': { const k = M.CASES[M.caseNow(c).k]; return `${k.units} garrafas × ${$(M.MARGIN)} = ${$(k.units * M.MARGIN)} contra ${$(M.FIXED)}
${M.result(k.units) >= 0 ? 'profit' : 'loss'} ${$(Math.abs(M.result(k.units)))} · ${M.COVER} garrafas para cobrir o lançamento`; }
      case 'design': { const i = Math.min(Math.floor(M.stageAt(c)), M.STAGES.length - 1); return `etapa: ${M.STAGES[i]}
vazamentos ${pc(M.share(M.INTERVIEW))} (meta ${pc(M.INTERVIEW.bar)}) · compraria ${pc(M.share(M.MVP))} (meta ${pc(M.MVP.bar)})`; }
      case 'values': { const o = M.OPPS[M.oppNow(c).k]; return `${o.k}\n${o.uses >= 0 ? `seguir: se apoia em ${M.COMPETENCIES[o.uses]}` : "deixar passar: nenhuma competência correspondente"}`; }
      case 'goals': { const t = M.orgNow(c), o = M.ORGS[t.k]; return `${o.k}: ${$(o.rev)} − ${$(o.cost)} = ${$(M.PROFIT[t.k])}
para ${o.to}`; }
      case 'ethics': { const t = M.optNow(c); return `${M.OPTIONS[t.k].k}\ntotal ${sgn(M.NET[t.k])}`; }
      case 'forms': { const f = M.FORMS[M.formNow(c).k]; return `${f.k}: ${f.control}\n${f.shield ? "responsabilidade limitada" : "com responsabilidade pessoal pelas dívidas"}`; }
      case 'org': { const d = M.DEPTS[M.deptNow(c).k]; return `${d.k}\n${d.does}`; }
      case 'make': return M.MAKE.map(m => `${m.k}: ${m.per.toLocaleString('en-US')} por dia a ${$(m.cost)}`).join('\n');
      case 'chain': { const p = M.parcelAt(c), at = M.CHAIN[Math.min(Math.round(p.s), M.CHAIN.length - 1)]; return `at: ${at}${p.held ? ' (held)' : ''}\n${p.k ? `${M.TRANSIT + M.DELAY.days} dias, com interrupção` : `${M.TRANSIT} dias porta a porta`}`; }
    }
    return '';
  },
});
