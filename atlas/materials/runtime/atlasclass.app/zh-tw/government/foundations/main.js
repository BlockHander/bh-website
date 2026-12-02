// Chapter 1: foundations of American democracy, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'checks': { const c = M.CHECKS[M.checkAt(s).k]; return `${c.name}:${c.from === 'congress' ? "國會" : c.from === 'pres' ? 'president' : c.from === 'court' ? "法院" : c.from === 'house' ? "眾議院" : "參議院"} → ${c.to === 'congress' ? "國會" : c.to === 'pres' ? 'president' : "法院"}
需要 ${c.vote}`; }
      case 'contract': return M.contractStep(M.U(s, 'contract'));
      case 'models': return "影響力 → 政策\n來自所有人 · 來自團體 · 來自少數人";
      case 'fac': { const w = M.facW(M.U(s, 'fac')), sz = M.facSizes(w); return `${sz.reduce((a, b) => a + b)} 人,${sz.filter(n => n > 0).length} 個派系
該派系:${M.FAC.large[0]} 人,${pc(M.facShare(w))}${M.facShare(w) > 0.5 ? ",多數" : ''}`; }
      case 'articles': { const u = M.U(s, 'articles'); return `修正案:投票者中 ${M.artYes(u)} / ${M.artVoted(u)} 同意
需要全部 ${M.ART.need}`; }
      case 'compromise': return `眾議院 ${M.HOUSE0} 席,依人口分配
參議院 ${M.SENATE0} 席,每州兩席`;
      case 'ratify': { const u = M.U(s, 'ratify'), k = M.ratCount(u); return `13 州中已有 ${k} 州批准${k ? `: ${M.STATES[k - 1].name}, ${M.dateStr(M.STATES[k - 1].date)}` : ''}
${k >= M.NEED ? "實際上存在於其中" : `${M.NEED} needed`}`; }
      case 'amend': { const a = M.amendU(M.U(s, 'amend')); return `提案:參眾兩院各三分之二同意
需 ${M.AMEND.states} 州中的 ${a.states} / ${M.NEED_STATES} 州批准(四分之三)`; }
      case 'levels': return `專屬 ${M.POWERS.exclusive.length} · 共有 ${M.POWERS.concurrent.length} · 保留 ${M.POWERS.reserved.length}
(僅為例子,並非完整清單)`;
      case 'grants': { const g = M.GRANTS[M.grantAt(s).k]; return `${g.name}\n${g.text}`; }
      case 'implied': return `McCulloch v. Maryland,${M.MCC.year},${M.MCC.vote}
銀行合憲;州課稅被判無效`;
      case 'commerce': { const c = M.COM[M.comAt(s).k]; return `${c.case}, ${c.year}, ${c.vote}\n${c.holds ? 'upheld' : "被宣告無效"}`; }
      case 'cake': return M.cakeW(M.U(s, 'cake')) < 0.5 ? "二元聯邦主義:層疊蛋糕" : "合作聯邦主義:大理石蛋糕";
    }
    return '';
  },
});
