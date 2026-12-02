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
成果物${M.DELIV.length}のうち${t.k + 1} · トピック${d.topic}`; }
      case 'fit': return `対象：${M.GROUPS[0].k}
問題：${M.GROUPS[0].need}`;
      case 'value': return `価格${$(M.VAL.price)} − コスト${$(M.VAL.cost)} = 獲得${$(M.CAPTURE)}
価値${$(M.VAL.worth)} − 価格${$(M.VAL.price)} = 顧客に${$(M.KEEP)}`;
      case 'market': { const g = M.mktG(c), a = M.ASKS.map(x => M.quote(x, c)), o = M.OFFERS.map(x => M.quote(x, c)); return `最低の言い値${$(+Math.min(...a).toFixed(2))} · 最高の申し出${$(+Math.max(...o).toFixed(2))}
${g > 0.99 ? `${$(M.PRICE)}で取引中` : "取引はまだなし"}`; }
      case 'compete': { const m = M.MARKETS[M.mktNow(c).k]; return `${m.k}：${m.eg}
新規企業は${m.entry}`; }
      case 'pestel': { const p = M.PESTEL[M.pestelNow(c).k]; return `${p.f}: ${p.s > 0 ? "機会" : "脅威"}\n${p.ex}`; }
      case 'score': { const r = M.SCORES[M.scoreNow(c).k]; return `${r.f}：${M.TOWNS[0]} ${sgn(r.a)}、${M.TOWNS[1]} ${sgn(r.b)}
合計${sgn(M.TOTAL[0])}と${sgn(M.TOTAL[1])}`; }
      case 'risk': { const k = M.CASES[M.caseNow(c).k]; return `${k.units}本 × ${$(M.MARGIN)} = ${$(k.units * M.MARGIN)}、対して${$(M.FIXED)}
${M.result(k.units) >= 0 ? 'profit' : 'loss'} ${$(Math.abs(M.result(k.units)))} · 立ち上げの費用をまかなうのに${M.COVER}本`; }
      case 'design': { const i = Math.min(Math.floor(M.stageAt(c)), M.STAGES.length - 1); return `段階：${M.STAGES[i]}
漏れ${pc(M.share(M.INTERVIEW))}（基準${pc(M.INTERVIEW.bar)}） · 買う${pc(M.share(M.MVP))}（基準${pc(M.MVP.bar)}）`; }
      case 'values': { const o = M.OPPS[M.oppNow(c).k]; return `${o.k}\n${o.uses >= 0 ? `追う：${M.COMPETENCIES[o.uses]}を活かせる` : "見送る：合う能力がない"}`; }
      case 'goals': { const t = M.orgNow(c), o = M.ORGS[t.k]; return `${o.k}：${$(o.rev)} − ${$(o.cost)} = ${$(M.PROFIT[t.k])}
${o.to}へ`; }
      case 'ethics': { const t = M.optNow(c); return `${M.OPTIONS[t.k].k}\ntotal ${sgn(M.NET[t.k])}`; }
      case 'forms': { const f = M.FORMS[M.formNow(c).k]; return `${f.k}: ${f.control}\n${f.shield ? "有限責任" : "債務に個人として責任を負う"}`; }
      case 'org': { const d = M.DEPTS[M.deptNow(c).k]; return `${d.k}\n${d.does}`; }
      case 'make': return M.MAKE.map(m => `${m.k}：1日${m.per.toLocaleString('en-US')}本、${$(m.cost)}で`).join('\n');
      case 'chain': { const p = M.parcelAt(c), at = M.CHAIN[Math.min(Math.round(p.s), M.CHAIN.length - 1)]; return `at: ${at}${p.held ? ' (held)' : ''}\n${p.k ? `${M.TRANSIT + M.DELAY.days}日、混乱した場合` : `入り口から出口まで${M.TRANSIT}日`}`; }
    }
    return '';
  },
});
