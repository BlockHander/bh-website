// Chapter 3 of US history: Revolution and the Constitution, 1754–1800, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const last = (list, y) => (M.at(list, y) || list[0]);

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['syw', 'west', 'war', 'abol', 'ratify'],
  buildWorld,
  // reduced motion: each scene's still is the same moment of its clock, chosen to show the idea (the snake joined,
  // Saratoga, the Tea Party, the Constitution in force…)
  state: (clock, reduced) => ({ c: reduced ? 24 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'snake': { const j = M.snakeJoin(c); return `“뭉치지 않으면 죽는다”: ${M.SNAKE.paper}, ${M.SNAKE.date}
${j > 0.97 ? "여덟 조각이 이어진 모습" : j < 0.03 ? "여덟 조각, 분리된 모습" : 'joining'}`; }
      case 'syw': { const y = M.sywYear(c), e = last(M.SYW_EVENTS, y); return `${M.monthOf(y)}\n${e[1]}`; }
      case 'tax': { const y = M.taxYear(c), a = M.ACTS.filter(x => y >= x.y).pop(); return `${Math.floor(y)}${a ? ` · ${a.name}` : ''}`; }
      case 'press': return `상식, ${M.PRESS.cs.date} · ${M.PRESS.cs.pages}쪽
인쇄기 위의 ${M.PRESS.pulls}장 중 ${M.pulls(c) % M.PRESS.pulls + 1}번째 장`;
      case 'war': { const y = M.warYear(c), n = last(M.WAR_NOTES, y); return `${M.monthOf(y)}\n${n[1]}`; }
      case 'abol': { const y = M.abolYear(c), n = M.ABOLITION.filter(r => y >= r[1]).length; return `${Math.floor(y)} · 노예제를 폐지하는 북부 주 ${M.ABOLITION.length}개 중 ${n}개`; }
      case 'art': { const v = M.artVote(c); return `${v.half ? 'amendment' : "주요 조치"}: 필요 ${v.need} 중 ${v.yes}${v.done ? (v.passed ? " · 통과" : " · 부결") : ''}`; }
      case 'ratify': { const y = M.ratYear(c), n = M.ratifiedBy(y); return `${M.monthOf(y)} · 13개 주 중 ${n}개 비준(필요 ${M.RAT.needed})${n >= M.RAT.needed ? "\n이들 사이에서 헌법이 효력을 갖는다" : ''}`; }
      case 'con': return `${M.CHECKS[M.checkAt(c)][1]}
하원 ${M.HOUSE_1792}석(그중 ${M.EXTRA_ALL}석은 5분의 3 계산에서 비롯) · 상원 ${M.SENATE_1792}`;
      case 'debt': return `정리할 부채: 약 $${M.DEBT_ALL}백만
인수할 주 부채: 최대 $${M.DEBT.assumed}백만`;
      case 'ident': return (M.at(M.BUILD, M.identU(c)) || M.BUILD[0])[1];
      case 'west': { const y = M.westYear(c), n = 13 + M.ADMITTED.filter(r => y >= r[1]).length, e = M.WEST_EVENTS.filter(x => y >= x[0]).pop(); return `${Math.floor(y)} · ${n}개 주${y >= 1790 ? ` · ${y >= 1800 ? 1800 : 1790}년 인구 조사: ${M.fmt(M.POP[y >= 1800 ? 1800 : 1790])}` : ''}${e ? `\n${e[1]}` : ''}`; }
      case 'syn': { const y = M.synYear(c), e = M.SYN_EVENTS.filter(x => y >= x[0]).pop(); return `${Math.floor(y)} · 약 ${M.popAt(y).toFixed(2)}백만 명${e ? `\n${e[1]}` : ''}`; }
      default: return '';
    }
  },
});
