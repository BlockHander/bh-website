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
산출물 ${M.DELIV.length}개 중 ${t.k + 1}번째 · 주제 ${d.topic}`; }
      case 'fit': return `대상: ${M.GROUPS[0].k}
문제: ${M.GROUPS[0].need}`;
      case 'value': return `가격 ${$(M.VAL.price)} − 비용 ${$(M.VAL.cost)} = 확보한 ${$(M.CAPTURE)}
가치 ${$(M.VAL.worth)} − 가격 ${$(M.VAL.price)} = 고객에게 돌아가는 ${$(M.KEEP)}`;
      case 'market': { const g = M.mktG(c), a = M.ASKS.map(x => M.quote(x, c)), o = M.OFFERS.map(x => M.quote(x, c)); return `최저 요구가 ${$(+Math.min(...a).toFixed(2))} · 최고 제안가 ${$(+Math.max(...o).toFixed(2))}
${g > 0.99 ? `${$(M.PRICE)}에 거래 중` : "아직 거래 없음"}`; }
      case 'compete': { const m = M.MARKETS[M.mktNow(c).k]; return `${m.k}: ${m.eg}
새 기업 ${m.entry}`; }
      case 'pestel': { const p = M.PESTEL[M.pestelNow(c).k]; return `${p.f}: ${p.s > 0 ? "기회" : "위협"}\n${p.ex}`; }
      case 'score': { const r = M.SCORES[M.scoreNow(c).k]; return `${r.f}: ${M.TOWNS[0]} ${sgn(r.a)}, ${M.TOWNS[1]} ${sgn(r.b)}
합계 ${sgn(M.TOTAL[0])}와 ${sgn(M.TOTAL[1])}`; }
      case 'risk': { const k = M.CASES[M.caseNow(c).k]; return `병 ${k.units}개 × ${$(M.MARGIN)} = ${$(k.units * M.MARGIN)} 대 ${$(M.FIXED)}
${M.result(k.units) >= 0 ? 'profit' : 'loss'} ${$(Math.abs(M.result(k.units)))} · 출시 비용을 메우려면 병 ${M.COVER}개`; }
      case 'design': { const i = Math.min(Math.floor(M.stageAt(c)), M.STAGES.length - 1); return `단계: ${M.STAGES[i]}
샘 ${pc(M.share(M.INTERVIEW))}(기준 ${pc(M.INTERVIEW.bar)}) · 구매 의향 ${pc(M.share(M.MVP))}(기준 ${pc(M.MVP.bar)})`; }
      case 'values': { const o = M.OPPS[M.oppNow(c).k]; return `${o.k}\n${o.uses >= 0 ? `추진: ${M.COMPETENCIES[o.uses]}을 활용` : "보류: 맞는 역량 없음"}`; }
      case 'goals': { const t = M.orgNow(c), o = M.ORGS[t.k]; return `${o.k}: ${$(o.rev)} − ${$(o.cost)} = ${$(M.PROFIT[t.k])}
${o.to}까지`; }
      case 'ethics': { const t = M.optNow(c); return `${M.OPTIONS[t.k].k}\ntotal ${sgn(M.NET[t.k])}`; }
      case 'forms': { const f = M.FORMS[M.formNow(c).k]; return `${f.k}: ${f.control}\n${f.shield ? "유한 책임" : "부채에 개인적으로 책임짐"}`; }
      case 'org': { const d = M.DEPTS[M.deptNow(c).k]; return `${d.k}\n${d.does}`; }
      case 'make': return M.MAKE.map(m => `${m.k}: 하루 ${m.per.toLocaleString('en-US')}, ${$(m.cost)}`).join('\n');
      case 'chain': { const p = M.parcelAt(c), at = M.CHAIN[Math.min(Math.round(p.s), M.CHAIN.length - 1)]; return `at: ${at}${p.held ? ' (held)' : ''}\n${p.k ? `${M.TRANSIT + M.DELAY.days}일, 차질 발생` : `문 앞까지 ${M.TRANSIT}일`}`; }
    }
    return '';
  },
});
