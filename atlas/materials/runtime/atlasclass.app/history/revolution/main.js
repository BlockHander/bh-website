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
      case 'snake': { const j = M.snakeJoin(c); return `“Join, or Die”: ${M.SNAKE.paper}, ${M.SNAKE.date}\n${j > 0.97 ? 'eight pieces joined' : j < 0.03 ? 'eight pieces, apart' : 'joining'}`; }
      case 'syw': { const y = M.sywYear(c), e = last(M.SYW_EVENTS, y); return `${M.monthOf(y)}\n${e[1]}`; }
      case 'tax': { const y = M.taxYear(c), a = M.ACTS.filter(x => y >= x.y).pop(); return `${Math.floor(y)}${a ? ` · ${a.name}` : ''}`; }
      case 'press': return `Common Sense, ${M.PRESS.cs.date} · ${M.PRESS.cs.pages} pages\nsheet ${M.pulls(c) % M.PRESS.pulls + 1} of ${M.PRESS.pulls} on the press`;
      case 'war': { const y = M.warYear(c), n = last(M.WAR_NOTES, y); return `${M.monthOf(y)}\n${n[1]}`; }
      case 'abol': { const y = M.abolYear(c), n = M.ABOLITION.filter(r => y >= r[1]).length; return `${Math.floor(y)} · ${n} of ${M.ABOLITION.length} northern states abolishing slavery`; }
      case 'art': { const v = M.artVote(c); return `${v.half ? 'amendment' : 'major measure'}: ${v.yes} of ${v.need} needed${v.done ? (v.passed ? ' · passes' : ' · fails') : ''}`; }
      case 'ratify': { const y = M.ratYear(c), n = M.ratifiedBy(y); return `${M.monthOf(y)} · ${n} of 13 ratified (${M.RAT.needed} needed)${n >= M.RAT.needed ? '\nthe Constitution is in force among them' : ''}`; }
      case 'con': return `${M.CHECKS[M.checkAt(c)][1]}\nHouse ${M.HOUSE_1792} seats (${M.EXTRA_ALL} from the three-fifths count) · Senate ${M.SENATE_1792}`;
      case 'debt': return `debts to fund: about $${M.DEBT_ALL} million\nstate debts assumed: up to $${M.DEBT.assumed} million`;
      case 'ident': return (M.at(M.BUILD, M.identU(c)) || M.BUILD[0])[1];
      case 'west': { const y = M.westYear(c), n = 13 + M.ADMITTED.filter(r => y >= r[1]).length, e = M.WEST_EVENTS.filter(x => y >= x[0]).pop(); return `${Math.floor(y)} · ${n} states${y >= 1790 ? ` · census of ${y >= 1800 ? 1800 : 1790}: ${M.fmt(M.POP[y >= 1800 ? 1800 : 1790])}` : ''}${e ? `\n${e[1]}` : ''}`; }
      case 'syn': { const y = M.synYear(c), e = M.SYN_EVENTS.filter(x => y >= x[0]).pop(); return `${Math.floor(y)} · about ${M.popAt(y).toFixed(2)} million people${e ? `\n${e[1]}` : ''}`; }
      default: return '';
    }
  },
});
