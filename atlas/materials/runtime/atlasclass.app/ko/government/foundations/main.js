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
      case 'checks': { const c = M.CHECKS[M.checkAt(s).k]; return `${c.name}: ${c.from === 'congress' ? "의회" : c.from === 'pres' ? 'president' : c.from === 'court' ? "법원" : c.from === 'house' ? "하원" : "상원"} → ${c.to === 'congress' ? "의회" : c.to === 'pres' ? 'president' : "법원"}
필요: ${c.vote}`; }
      case 'contract': return M.contractStep(M.U(s, 'contract'));
      case 'models': return "영향력 → 정책\n모든 사람에게서 · 집단에게서 · 소수에게서";
      case 'fac': { const w = M.facW(M.U(s, 'fac')), sz = M.facSizes(w); return `${sz.reduce((a, b) => a + b)}명, 파벌 ${sz.filter(n => n > 0).length}개
파벌: ${M.FAC.large[0]}명, ${pc(M.facShare(w))}${M.facShare(w) > 0.5 ? ", 과반수" : ''}`; }
      case 'articles': { const u = M.U(s, 'articles'); return `개정: 투표자 ${M.artVoted(u)}명 중 ${M.artYes(u)}명 찬성
전원 ${M.ART.need} 필요`; }
      case 'compromise': return `하원 ${M.HOUSE0}석, 인구 비례
상원 ${M.SENATE0}석, 주당 2석`;
      case 'ratify': { const u = M.U(s, 'ratify'), k = M.ratCount(u); return `13개 중 ${k}개 비준${k ? `: ${M.STATES[k - 1].name}, ${M.dateStr(M.STATES[k - 1].date)}` : ''}
${k >= M.NEED ? "사실상 그들 사이에서 효력이 있음" : `${M.NEED} needed`}`; }
      case 'amend': { const a = M.amendU(M.U(s, 'amend')); return `발의: 양원 3분의 2
비준: 필요한 ${M.NEED_STATES}개 주 중 ${a.states}개 (¾ of ${M.AMEND.states})`; }
      case 'levels': return `배타적 ${M.POWERS.exclusive.length} · 공유 ${M.POWERS.concurrent.length} · 유보 ${M.POWERS.reserved.length}
(예시이며 전체 목록이 아님)`;
      case 'grants': { const g = M.GRANTS[M.grantAt(s).k]; return `${g.name}\n${g.text}`; }
      case 'implied': return `McCulloch v. Maryland, ${M.MCC.year}, ${M.MCC.vote}
은행 합헌; 주의 과세는 위헌`;
      case 'commerce': { const c = M.COM[M.comAt(s).k]; return `${c.case}, ${c.year}, ${c.vote}\n${c.holds ? 'upheld' : "위헌 판결"}`; }
      case 'cake': return M.cakeW(M.U(s, 'cake')) < 0.5 ? "이원적 연방주의: 레이어 케이크" : "협력적 연방주의: 마블 케이크";
    }
    return '';
  },
});
