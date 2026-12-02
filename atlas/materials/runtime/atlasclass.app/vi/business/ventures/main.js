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
sản phẩm bàn giao ${t.k + 1} trên ${M.DELIV.length} · chủ đề ${d.topic}`; }
      case 'fit': return `phục vụ: ${M.GROUPS[0].k}
vấn đề: ${M.GROUPS[0].need}`;
      case 'value': return `giá ${$(M.VAL.price)} − chi phí ${$(M.VAL.cost)} = ${$(M.CAPTURE)} thu về
giá trị ${$(M.VAL.worth)} − giá ${$(M.VAL.price)} = ${$(M.KEEP)} cho khách hàng`;
      case 'market': { const g = M.mktG(c), a = M.ASKS.map(x => M.quote(x, c)), o = M.OFFERS.map(x => M.quote(x, c)); return `giá chào thấp nhất ${$(+Math.min(...a).toFixed(2))} · giá đề nghị cao nhất ${$(+Math.max(...o).toFixed(2))}
${g > 0.99 ? `giao dịch ở mức ${$(M.PRICE)}` : "chưa có giao dịch"}`; }
      case 'compete': { const m = M.MARKETS[M.mktNow(c).k]; return `${m.k}: ${m.eg}
công ty mới ${m.entry}`; }
      case 'pestel': { const p = M.PESTEL[M.pestelNow(c).k]; return `${p.f}: ${p.s > 0 ? "một cơ hội" : "một thách thức"}\n${p.ex}`; }
      case 'score': { const r = M.SCORES[M.scoreNow(c).k]; return `${r.f}: ${M.TOWNS[0]} ${sgn(r.a)}, ${M.TOWNS[1]} ${sgn(r.b)}
tổng ${sgn(M.TOTAL[0])} và ${sgn(M.TOTAL[1])}`; }
      case 'risk': { const k = M.CASES[M.caseNow(c).k]; return `${k.units} chiếc bình × ${$(M.MARGIN)} = ${$(k.units * M.MARGIN)} so với ${$(M.FIXED)}
${M.result(k.units) >= 0 ? 'profit' : 'loss'} ${$(Math.abs(M.result(k.units)))} · ${M.COVER} chiếc bình để trang trải chi phí ra mắt`; }
      case 'design': { const i = Math.min(Math.floor(M.stageAt(c)), M.STAGES.length - 1); return `giai đoạn: ${M.STAGES[i]}
rò rỉ ${pc(M.share(M.INTERVIEW))} (ngưỡng ${pc(M.INTERVIEW.bar)}) · sẽ mua ${pc(M.share(M.MVP))} (ngưỡng ${pc(M.MVP.bar)})`; }
      case 'values': { const o = M.OPPS[M.oppNow(c).k]; return `${o.k}\n${o.uses >= 0 ? `theo đuổi: dựa vào ${M.COMPETENCIES[o.uses]}` : "bỏ qua: không có năng lực phù hợp"}`; }
      case 'goals': { const t = M.orgNow(c), o = M.ORGS[t.k]; return `${o.k}: ${$(o.rev)} − ${$(o.cost)} = ${$(M.PROFIT[t.k])}
đến ${o.to}`; }
      case 'ethics': { const t = M.optNow(c); return `${M.OPTIONS[t.k].k}\ntotal ${sgn(M.NET[t.k])}`; }
      case 'forms': { const f = M.FORMS[M.formNow(c).k]; return `${f.k}: ${f.control}\n${f.shield ? "trách nhiệm hữu hạn" : "chịu trách nhiệm cá nhân về các khoản nợ của nó"}`; }
      case 'org': { const d = M.DEPTS[M.deptNow(c).k]; return `${d.k}\n${d.does}`; }
      case 'make': return M.MAKE.map(m => `${m.k}: ${m.per.toLocaleString('en-US')} một ngày ở mức ${$(m.cost)}`).join('\n');
      case 'chain': { const p = M.parcelAt(c), at = M.CHAIN[Math.min(Math.round(p.s), M.CHAIN.length - 1)]; return `at: ${at}${p.held ? ' (held)' : ''}\n${p.k ? `${M.TRANSIT + M.DELAY.days} ngày, bị gián đoạn` : `${M.TRANSIT} ngày từ cửa đến cửa`}`; }
    }
    return '';
  },
});
