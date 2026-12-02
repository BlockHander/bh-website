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
      case 'checks': { const c = M.CHECKS[M.checkAt(s).k]; return `${c.name}：${c.from === 'congress' ? "連邦議会" : c.from === 'pres' ? 'president' : c.from === 'court' ? "最高裁" : c.from === 'house' ? "下院" : "上院"} → ${c.to === 'congress' ? "連邦議会" : c.to === 'pres' ? 'president' : "最高裁"}
必要：${c.vote}`; }
      case 'contract': return M.contractStep(M.U(s, 'contract'));
      case 'models': return "影響力 → 政策\n全員から · 集団から · 少数から";
      case 'fac': { const w = M.facW(M.U(s, 'fac')), sz = M.facSizes(w); return `${sz.reduce((a, b) => a + b)} 人、${sz.filter(n => n > 0).length} の党派
党派：${M.FAC.large[0]} 人、${pc(M.facShare(w))}${M.facShare(w) > 0.5 ? "、過半数" : ''}`; }
      case 'articles': { const u = M.U(s, 'articles'); return `修正：投票者 ${M.artVoted(u)} 人のうち ${M.artYes(u)} 人が賛成
全 ${M.ART.need} が必要`; }
      case 'compromise': return `下院 ${M.HOUSE0} 議席、人口に応じて
上院 ${M.SENATE0} 議席、各州2議席`;
      case 'ratify': { const u = M.U(s, 'ratify'), k = M.ratCount(u); return `13州中 ${k} が批准${k ? `: ${M.STATES[k - 1].name}, ${M.dateStr(M.STATES[k - 1].date)}` : ''}
${k >= M.NEED ? "それらの間で事実上有効" : `${M.NEED} needed`}`; }
      case 'amend': { const a = M.amendU(M.U(s, 'amend')); return `発議：両院の3分の2
${M.NEED_STATES} 州中 ${a.states} 州の批准が必要（${M.AMEND.states} の4分の3）`; }
      case 'levels': return `排他的 ${M.POWERS.exclusive.length} · 競合的 ${M.POWERS.concurrent.length} · 留保された ${M.POWERS.reserved.length}
（例であり、完全な一覧ではありません）`;
      case 'grants': { const g = M.GRANTS[M.grantAt(s).k]; return `${g.name}\n${g.text}`; }
      case 'implied': return `McCulloch v. Maryland、${M.MCC.year}、${M.MCC.vote}
銀行は合憲、州の課税は違憲`;
      case 'commerce': { const c = M.COM[M.comAt(s).k]; return `${c.case}, ${c.year}, ${c.vote}\n${c.holds ? 'upheld' : "違憲とされた"}`; }
      case 'cake': return M.cakeW(M.U(s, 'cake')) < 0.5 ? "二元的連邦主義：レイヤーケーキ" : "協調的連邦主義：マーブルケーキ";
    }
    return '';
  },
});
