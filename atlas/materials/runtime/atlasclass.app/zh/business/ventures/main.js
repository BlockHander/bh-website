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
      case 'canvas': { const t = M.delivNow(s.reduced ? M.CANVAS_STILL : s.c), d = M.DELIV[t.k]; return `${M.CANVAS[d.on]}：${d.k}
第 ${t.k + 1} 项成果，共 ${M.DELIV.length} 项 · 主题 ${d.topic}`; }
      case 'fit': return `服务对象：${M.GROUPS[0].k}
问题：${M.GROUPS[0].need}`;
      case 'value': return `价格 ${$(M.VAL.price)} − 成本 ${$(M.VAL.cost)} = 获取 ${$(M.CAPTURE)}
价值 ${$(M.VAL.worth)} − 价格 ${$(M.VAL.price)} = 顾客得到 ${$(M.KEEP)}`;
      case 'market': { const g = M.mktG(c), a = M.ASKS.map(x => M.quote(x, c)), o = M.OFFERS.map(x => M.quote(x, c)); return `最低要价 ${$(+Math.min(...a).toFixed(2))} · 最高出价 ${$(+Math.max(...o).toFixed(2))}
${g > 0.99 ? `按 ${$(M.PRICE)} 成交` : "尚未成交"}`; }
      case 'compete': { const m = M.MARKETS[M.mktNow(c).k]; return `${m.k}：${m.eg}
新公司${m.entry}`; }
      case 'pestel': { const p = M.PESTEL[M.pestelNow(c).k]; return `${p.f}: ${p.s > 0 ? "一个机会" : "一个威胁"}\n${p.ex}`; }
      case 'score': { const r = M.SCORES[M.scoreNow(c).k]; return `${r.f}：${M.TOWNS[0]} ${sgn(r.a)}，${M.TOWNS[1]} ${sgn(r.b)}
合计 ${sgn(M.TOTAL[0])} 和 ${sgn(M.TOTAL[1])}`; }
      case 'risk': { const k = M.CASES[M.caseNow(c).k]; return `${k.units} 个水瓶 × ${$(M.MARGIN)} = ${$(k.units * M.MARGIN)}，对比 ${$(M.FIXED)}
${M.result(k.units) >= 0 ? 'profit' : 'loss'} ${$(Math.abs(M.result(k.units)))} · 需要 ${M.COVER} 个水瓶来覆盖启动成本`; }
      case 'design': { const i = Math.min(Math.floor(M.stageAt(c)), M.STAGES.length - 1); return `阶段：${M.STAGES[i]}
漏水 ${pc(M.share(M.INTERVIEW))}（标准 ${pc(M.INTERVIEW.bar)}）· 愿意购买 ${pc(M.share(M.MVP))}（标准 ${pc(M.MVP.bar)}）`; }
      case 'values': { const o = M.OPPS[M.oppNow(c).k]; return `${o.k}\n${o.uses >= 0 ? `推进：依托 ${M.COMPETENCIES[o.uses]}` : "放弃：没有匹配的核心竞争力"}`; }
      case 'goals': { const t = M.orgNow(c), o = M.ORGS[t.k]; return `${o.k}：${$(o.rev)} − ${$(o.cost)} = ${$(M.PROFIT[t.k])}
归 ${o.to}`; }
      case 'ethics': { const t = M.optNow(c); return `${M.OPTIONS[t.k].k}\ntotal ${sgn(M.NET[t.k])}`; }
      case 'forms': { const f = M.FORMS[M.formNow(c).k]; return `${f.k}: ${f.control}\n${f.shield ? "有限责任" : "要对其债务承担个人责任"}`; }
      case 'org': { const d = M.DEPTS[M.deptNow(c).k]; return `${d.k}\n${d.does}`; }
      case 'make': return M.MAKE.map(m => `${m.k}：每天 ${m.per.toLocaleString('en-US')} 个，${$(m.cost)}`).join('\n');
      case 'chain': { const p = M.parcelAt(c), at = M.CHAIN[Math.min(Math.round(p.s), M.CHAIN.length - 1)]; return `at: ${at}${p.held ? ' (held)' : ''}\n${p.k ? `${M.TRANSIT + M.DELAY.days} 天，被中断` : `${M.TRANSIT} 天，门到门`}`; }
    }
    return '';
  },
});
