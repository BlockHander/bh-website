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
      case 'checks': { const c = M.CHECKS[M.checkAt(s).k]; return `${c.name}:${c.from === 'congress' ? "国会" : c.from === 'pres' ? 'president' : c.from === 'court' ? "最高法院" : c.from === 'house' ? "众议院" : "参议院"} → ${c.to === 'congress' ? "国会" : c.to === 'pres' ? 'president' : "最高法院"}
需要 ${c.vote}`; }
      case 'contract': return M.contractStep(M.U(s, 'contract'));
      case 'models': return "影响力 → 政策\n来自每个人 · 来自团体 · 来自少数人";
      case 'fac': { const w = M.facW(M.U(s, 'fac')), sz = M.facSizes(w); return `${sz.reduce((a, b) => a + b)} 人,${sz.filter(n => n > 0).length} 个派系
该派系:${M.FAC.large[0]} 人,${pc(M.facShare(w))}${M.facShare(w) > 0.5 ? ",过半数" : ''}`; }
      case 'articles': { const u = M.U(s, 'articles'); return `修正案:${M.artYes(u)}/${M.artVoted(u)} 的投票者同意
需要全部 ${M.ART.need}`; }
      case 'compromise': return `众议院 ${M.HOUSE0} 席,按人口分配
参议院 ${M.SENATE0} 席,每州两席`;
      case 'ratify': { const u = M.U(s, 'ratify'), k = M.ratCount(u); return `13 个州中已批准 ${k} 个${k ? `: ${M.STATES[k - 1].name}, ${M.dateStr(M.STATES[k - 1].date)}` : ''}
${k >= M.NEED ? "实际上在它们之间" : `${M.NEED} needed`}`; }
      case 'amend': { const a = M.amendU(M.U(s, 'amend')); return `提出:两院各三分之二
需要 ${a.states}/${M.NEED_STATES} 个州批准(即 ${M.AMEND.states} 的 ¾)`; }
      case 'levels': return `专有 ${M.POWERS.exclusive.length} · 共有 ${M.POWERS.concurrent.length} · 保留 ${M.POWERS.reserved.length}
(仅为示例,并非完整列表)`;
      case 'grants': { const g = M.GRANTS[M.grantAt(s).k]; return `${g.name}\n${g.text}`; }
      case 'implied': return `McCulloch v. Maryland,${M.MCC.year},${M.MCC.vote}
银行获得支持;州税被推翻`;
      case 'commerce': { const c = M.COM[M.comAt(s).k]; return `${c.case}, ${c.year}, ${c.vote}\n${c.holds ? 'upheld' : "被裁定无效"}`; }
      case 'cake': return M.cakeW(M.U(s, 'cake')) < 0.5 ? "二元联邦制:分层蛋糕" : "合作联邦制:大理石蛋糕";
    }
    return '';
  },
});
