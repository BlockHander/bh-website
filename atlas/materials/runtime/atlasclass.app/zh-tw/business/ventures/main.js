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
      case 'canvas': { const t = M.delivNow(s.reduced ? M.CANVAS_STILL : s.c), d = M.DELIV[t.k]; return `${M.CANVAS[d.on]}:${d.k}
第 ${M.DELIV.length} 項成果中的第 ${t.k + 1} 項 · 主題 ${d.topic}`; }
      case 'fit': return `服務對象:${M.GROUPS[0].k}
問題:${M.GROUPS[0].need}`;
      case 'value': return `價格 ${$(M.VAL.price)} − 成本 ${$(M.VAL.cost)} = 獲取 ${$(M.CAPTURE)}
價值 ${$(M.VAL.worth)} − 價格 ${$(M.VAL.price)} = 顧客得到 ${$(M.KEEP)}`;
      case 'market': { const g = M.mktG(c), a = M.ASKS.map(x => M.quote(x, c)), o = M.OFFERS.map(x => M.quote(x, c)); return `最低開價 ${$(+Math.min(...a).toFixed(2))} · 最高出價 ${$(+Math.max(...o).toFixed(2))}
${g > 0.99 ? `以 ${$(M.PRICE)} 成交` : "尚未成交"}`; }
      case 'compete': { const m = M.MARKETS[M.mktNow(c).k]; return `${m.k}:${m.eg}
新公司${m.entry}`; }
      case 'pestel': { const p = M.PESTEL[M.pestelNow(c).k]; return `${p.f}: ${p.s > 0 ? "機會" : "威脅"}\n${p.ex}`; }
      case 'score': { const r = M.SCORES[M.scoreNow(c).k]; return `${r.f}:${M.TOWNS[0]} ${sgn(r.a)},${M.TOWNS[1]} ${sgn(r.b)}
合計 ${sgn(M.TOTAL[0])} 和 ${sgn(M.TOTAL[1])}`; }
      case 'risk': { const k = M.CASES[M.caseNow(c).k]; return `${k.units} 個水瓶 × ${$(M.MARGIN)} = ${$(k.units * M.MARGIN)},對照 ${$(M.FIXED)}
${M.result(k.units) >= 0 ? 'profit' : 'loss'} ${$(Math.abs(M.result(k.units)))} · 要賣 ${M.COVER} 個水瓶才能彌補推出成本`; }
      case 'design': { const i = Math.min(Math.floor(M.stageAt(c)), M.STAGES.length - 1); return `階段:${M.STAGES[i]}
漏水 ${pc(M.share(M.INTERVIEW))}(門檻 ${pc(M.INTERVIEW.bar)})· 會購買 ${pc(M.share(M.MVP))}(門檻 ${pc(M.MVP.bar)})`; }
      case 'values': { const o = M.OPPS[M.oppNow(c).k]; return `${o.k}\n${o.uses >= 0 ? `追求:運用${M.COMPETENCIES[o.uses]}` : "放棄:沒有相符的核心能力"}`; }
      case 'goals': { const t = M.orgNow(c), o = M.ORGS[t.k]; return `${o.k}:${$(o.rev)} − ${$(o.cost)} = ${$(M.PROFIT[t.k])}
以${o.to}`; }
      case 'ethics': { const t = M.optNow(c); return `${M.OPTIONS[t.k].k}\ntotal ${sgn(M.NET[t.k])}`; }
      case 'forms': { const f = M.FORMS[M.formNow(c).k]; return `${f.k}: ${f.control}\n${f.shield ? "有限責任" : "要為其債務負個人責任"}`; }
      case 'org': { const d = M.DEPTS[M.deptNow(c).k]; return `${d.k}\n${d.does}`; }
      case 'make': return M.MAKE.map(m => `${m.k}:每天 ${m.per.toLocaleString('en-US')},${$(m.cost)}`).join('\n');
      case 'chain': { const p = M.parcelAt(c), at = M.CHAIN[Math.min(Math.round(p.s), M.CHAIN.length - 1)]; return `at: ${at}${p.held ? ' (held)' : ''}\n${p.k ? `${M.TRANSIT + M.DELAY.days} 天,受到中斷` : `從頭到尾 ${M.TRANSIT} 天`}`; }
    }
    return '';
  },
});
