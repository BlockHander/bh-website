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
      case 'snake': { const j = M.snakeJoin(c); return `〈加入，或死亡〉：${M.SNAKE.paper}，${M.SNAKE.date}
${j > 0.97 ? "八塊拼合起來" : j < 0.03 ? "八塊，拆開" : 'joining'}`; }
      case 'syw': { const y = M.sywYear(c), e = last(M.SYW_EVENTS, y); return `${M.monthOf(y)}\n${e[1]}`; }
      case 'tax': { const y = M.taxYear(c), a = M.ACTS.filter(x => y >= x.y).pop(); return `${Math.floor(y)}${a ? ` · ${a.name}` : ''}`; }
      case 'press': return `《常識》，${M.PRESS.cs.date} · ${M.PRESS.cs.pages} 頁
印刷機上第 ${M.pulls(c) % M.PRESS.pulls + 1} 張，共 ${M.PRESS.pulls} 張`;
      case 'war': { const y = M.warYear(c), n = last(M.WAR_NOTES, y); return `${M.monthOf(y)}\n${n[1]}`; }
      case 'abol': { const y = M.abolYear(c), n = M.ABOLITION.filter(r => y >= r[1]).length; return `${Math.floor(y)} · ${M.ABOLITION.length} 個北方州中有 ${n} 個廢除奴隸制`; }
      case 'art': { const v = M.artVote(c); return `${v.half ? 'amendment' : "重大措施"}：需要 ${v.need} 中的 ${v.yes}${v.done ? (v.passed ? " · 通過" : " · 未通過") : ''}`; }
      case 'ratify': { const y = M.ratYear(c), n = M.ratifiedBy(y); return `${M.monthOf(y)} · 13 州中有 ${n} 州批准（需要 ${M.RAT.needed}）${n >= M.RAT.needed ? "\n憲法在這些州之間生效" : ''}`; }
      case 'con': return `${M.CHECKS[M.checkAt(c)][1]}
眾議院 ${M.HOUSE_1792} 席（其中 ${M.EXTRA_ALL} 席來自五分之三條款的計算）· 參議院 ${M.SENATE_1792}`;
      case 'debt': return `待清償的債務：約 $${M.DEBT_ALL} 百萬
承擔的各州債務：最多 $${M.DEBT.assumed} 百萬`;
      case 'ident': return (M.at(M.BUILD, M.identU(c)) || M.BUILD[0])[1];
      case 'west': { const y = M.westYear(c), n = 13 + M.ADMITTED.filter(r => y >= r[1]).length, e = M.WEST_EVENTS.filter(x => y >= x[0]).pop(); return `${Math.floor(y)} · ${n} 州${y >= 1790 ? ` · ${y >= 1800 ? 1800 : 1790} 年人口普查：${M.fmt(M.POP[y >= 1800 ? 1800 : 1790])}` : ''}${e ? `\n${e[1]}` : ''}`; }
      case 'syn': { const y = M.synYear(c), e = M.SYN_EVENTS.filter(x => y >= x[0]).pop(); return `${Math.floor(y)} · 約 ${M.popAt(y).toFixed(2)} 百萬人${e ? `\n${e[1]}` : ''}`; }
      default: return '';
    }
  },
});
