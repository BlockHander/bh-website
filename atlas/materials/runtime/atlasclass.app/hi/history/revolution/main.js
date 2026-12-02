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
      case 'snake': { const j = M.snakeJoin(c); return `“Join, or Die”: ${M.SNAKE.paper}, ${M.SNAKE.date}
${j > 0.97 ? "आठ टुकड़े जुड़े हुए" : j < 0.03 ? "आठ टुकड़े, अलग-अलग" : 'joining'}`; }
      case 'syw': { const y = M.sywYear(c), e = last(M.SYW_EVENTS, y); return `${M.monthOf(y)}\n${e[1]}`; }
      case 'tax': { const y = M.taxYear(c), a = M.ACTS.filter(x => y >= x.y).pop(); return `${Math.floor(y)}${a ? ` · ${a.name}` : ''}`; }
      case 'press': return `कॉमन सेंस, ${M.PRESS.cs.date} · ${M.PRESS.cs.pages} पृष्ठ
छापाखाने पर शीट ${M.pulls(c) % M.PRESS.pulls + 1} में से ${M.PRESS.pulls}`;
      case 'war': { const y = M.warYear(c), n = last(M.WAR_NOTES, y); return `${M.monthOf(y)}\n${n[1]}`; }
      case 'abol': { const y = M.abolYear(c), n = M.ABOLITION.filter(r => y >= r[1]).length; return `${Math.floor(y)} · ${n} में से ${M.ABOLITION.length} उत्तरी राज्य दासता समाप्त कर रहे हैं`; }
      case 'art': { const v = M.artVote(c); return `${v.half ? 'amendment' : "प्रमुख उपाय"}: ${v.need} में से ${v.yes} आवश्यक${v.done ? (v.passed ? " · पारित" : " · विफल") : ''}`; }
      case 'ratify': { const y = M.ratYear(c), n = M.ratifiedBy(y); return `${M.monthOf(y)} · 13 में से ${n} ने अनुसमर्थन किया (${M.RAT.needed} आवश्यक)${n >= M.RAT.needed ? "\nउनके बीच संविधान लागू है" : ''}`; }
      case 'con': return `${M.CHECKS[M.checkAt(c)][1]}
सदन ${M.HOUSE_1792} सीटें (तीन-पंचमांश गणना से ${M.EXTRA_ALL}) · सीनेट ${M.SENATE_1792}`;
      case 'debt': return `चुकाने के कर्ज़: लगभग $${M.DEBT_ALL} मिलियन
राज्य के कर्ज़ ग्रहण किए: $${M.DEBT.assumed} मिलियन तक`;
      case 'ident': return (M.at(M.BUILD, M.identU(c)) || M.BUILD[0])[1];
      case 'west': { const y = M.westYear(c), n = 13 + M.ADMITTED.filter(r => y >= r[1]).length, e = M.WEST_EVENTS.filter(x => y >= x[0]).pop(); return `${Math.floor(y)} · ${n} राज्य${y >= 1790 ? ` · ${y >= 1800 ? 1800 : 1790} की जनगणना: ${M.fmt(M.POP[y >= 1800 ? 1800 : 1790])}` : ''}${e ? `\n${e[1]}` : ''}`; }
      case 'syn': { const y = M.synYear(c), e = M.SYN_EVENTS.filter(x => y >= x[0]).pop(); return `${Math.floor(y)} · लगभग ${M.popAt(y).toFixed(2)} मिलियन लोग${e ? `\n${e[1]}` : ''}`; }
      default: return '';
    }
  },
});
