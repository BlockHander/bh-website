// Chapter 9 of US history: conservatism and a global age (Period 9, 1980–present), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mon = t => { const y = Math.floor(t), m = Math.min(11, Math.floor((t - y) * 12)); return `${["जन.", "फ़र.", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अग.", "सित.", "अक्तू.", "नव.", "दिस."][m]} ${y}`; };

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${Math.floor(y)}
सोवियत गुट: ${M.leftBy(3000)} में से ${M.leftBy(y)} राज्य अलग हुए`; }
      case 'reagan': { const y = M.reaganYear(c), e = M.electionAt(y); return `${Math.floor(y)}   सर्वोच्च कर-दर ${M.topRate(y)}%   संघीय क़र्ज़ $${(M.debtAt(Math.min(y, 1989)) / 1000).toFixed(2)} trillion
${e.year} का चुनाव: ${e.r} ${e.ev[0]}, ${e.d} ${e.ev[1]} निर्वाचक मत`; }
      case 'cold': { const y = M.coldYear(c), b = M.lastBreak(y); return `${mon(y)}   अलग हुए: ${M.leftBy(3000)} में से ${M.leftBy(y)}${b ? `\n${M.nameOf(b.country)}: ${b.what}` : ''}`; }
      case 'econ': { const y = M.econYear(c), uy = Math.max(y, 1983); return `${Math.floor(y)}   विनिर्माण ${M.lerpSeries(M.MFG, y).toFixed(1)}% नौकरियाँ   यूनियन सदस्य ${M.lerpSeries(M.UNION, uy).toFixed(1)}%${y < 1983 ? ' (1983)' : ''}
नौकरियाँ: विनिर्माण ${M.lerpSeries(M.MFG_N, y).toFixed(1)} M, सेवाएँ ${M.lerpSeries(M.SERV_N, y).toFixed(1)} M`; }
      case 'mig': { const k = Math.round(M.migK(c)), y = M.CENSUS[k], fb = M.FOREIGN.reduce((a, r) => r[0] <= y ? r : a); return `${y} की जनगणना के बाद: 1980 से ${M.movedBy(k)} हाउस सीटें खिसकीं
विदेश में जन्मे अमेरिकियों का ${fb[2]}% (${fb[0]})`; }
      case 'war': { const y = M.warYear(c), yy = Math.min(Math.max(y, 2000.5), 2021.5); return `${mon(y)}   बेरोज़गारी ${M.unempAt(yy).toFixed(1)}%`; }
      case 'cause': { const y = M.causeYear(c); const last = M.EVENTS.filter(e => e.y <= y).pop(); return `${Math.floor(y)}${last ? `   नवीनतम: ${last.name} (${last.y})` : ''}`; }
      default: return '';
    }
  },
});
