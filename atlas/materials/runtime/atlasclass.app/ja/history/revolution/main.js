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
      case 'snake': { const j = M.snakeJoin(c); return `「結合せよ、さもなくば死」: ${M.SNAKE.paper}、${M.SNAKE.date}
${j > 0.97 ? "8つの断片がつながる" : j < 0.03 ? "8つの断片、ばらばらに" : 'joining'}`; }
      case 'syw': { const y = M.sywYear(c), e = last(M.SYW_EVENTS, y); return `${M.monthOf(y)}\n${e[1]}`; }
      case 'tax': { const y = M.taxYear(c), a = M.ACTS.filter(x => y >= x.y).pop(); return `${Math.floor(y)}${a ? ` · ${a.name}` : ''}`; }
      case 'press': return `コモン・センス、${M.PRESS.cs.date} · ${M.PRESS.cs.pages}ページ
印刷機で${M.PRESS.pulls}枚中${M.pulls(c) % M.PRESS.pulls + 1}枚目`;
      case 'war': { const y = M.warYear(c), n = last(M.WAR_NOTES, y); return `${M.monthOf(y)}\n${n[1]}`; }
      case 'abol': { const y = M.abolYear(c), n = M.ABOLITION.filter(r => y >= r[1]).length; return `${Math.floor(y)} · 奴隷制を廃止した北部の州は、${M.ABOLITION.length}州中${n}州`; }
      case 'art': { const v = M.artVote(c); return `${v.half ? 'amendment' : "主要な法律"}: 必要な${v.need}のうち${v.yes}${v.done ? (v.passed ? " · 可決" : " · 否決") : ''}`; }
      case 'ratify': { const y = M.ratYear(c), n = M.ratifiedBy(y); return `${M.monthOf(y)} · 13州中${n}州が批准(必要数は${M.RAT.needed})${n >= M.RAT.needed ? "\n憲法はそれらの州のあいだで発効している" : ''}`; }
      case 'con': return `${M.CHECKS[M.checkAt(c)][1]}
下院${M.HOUSE_1792}議席(うち${M.EXTRA_ALL}は5分の3の算入による) · 上院${M.SENATE_1792}`;
      case 'debt': return `整理すべき債務: 約$${M.DEBT_ALL}百万
引き受ける州の債務: 最大$${M.DEBT.assumed}百万`;
      case 'ident': return (M.at(M.BUILD, M.identU(c)) || M.BUILD[0])[1];
      case 'west': { const y = M.westYear(c), n = 13 + M.ADMITTED.filter(r => y >= r[1]).length, e = M.WEST_EVENTS.filter(x => y >= x[0]).pop(); return `${Math.floor(y)} · ${n}州${y >= 1790 ? ` · ${y >= 1800 ? 1800 : 1790}年の国勢調査: ${M.fmt(M.POP[y >= 1800 ? 1800 : 1790])}` : ''}${e ? `\n${e[1]}` : ''}`; }
      case 'syn': { const y = M.synYear(c), e = M.SYN_EVENTS.filter(x => y >= x[0]).pop(); return `${Math.floor(y)} · 人口は約${M.popAt(y).toFixed(2)}百万人${e ? `\n${e[1]}` : ''}`; }
      default: return '';
    }
  },
});
