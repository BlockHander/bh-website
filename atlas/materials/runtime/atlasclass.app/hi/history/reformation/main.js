// Unit 2 of AP European History: the Age of Reformation, c. 1450–1648, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const last = a => a.length ? a[a.length - 1] : null;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 26 : clock }),   // 26 s: the cover near 1600, the Protestant north at full stretch
  readout({ c }, page) {
    switch (page.scene) {
      case 'conf': { const y = M.confYear(c), r = M.FAITH_NOW(y), lost = M.protLost(y); return `${Math.round(y)}\n${r.length ? `नवीनतम प्रोटेस्टेंट: ${last(r)}` : "पश्चिमी ईसाई जगत अब भी एक चर्च"}${lost.length ? `
वापस जीता: ${last(lost)}` : ''}`; }
      case 'ctx': { const y = M.ctxYear(c), e = M.ctxEvent(y); return `${Math.round(y)}${e ? `\n${e.name}, ${e.y}: ${e.note}` : ''}`; }
      case 'luther': return `${Math.round(M.pressYear(c))}
लूथर की जर्मन रचनाएँ, ${M.PRINT.span[0]}–${M.PRINT.span[1]}: अगले ${M.PRINT.rivals} लेखकों की मिलाकर रचनाओं से अधिक`;
      case 'branch': { const y = M.branchYear(c); return `${Math.round(y)}\n${['lut', 'ref', 'ang'].map(k => `${M.BRANCHES[k].name} ${M.branchNow(k, y).length}`).join(' · ')} lands`; }
      case 'wars': { const y = M.warYear(c), b = M.battleAt(y); return `${Math.round(y)}${b ? `\n${b.name}, ${b.y} (${b.war})` : ''}`; }
      case 'trent': { const y = M.trentYear(c), d = M.decreeAt(y); return `${Math.round(y)} · सत्र ${M.sessionAt(y)} / ${M.TRENT.sessions}${d ? `
सत्र ${d.s}: ${d.name}` : ''}`; }
      case 'soc': { const m = M.monthOf(c); return `${M.MONTHS[Math.min(11, Math.floor(m))]}\n${M.seasonAt(m).name}`; }
      case 'art': return `मैनरिस्ट आकृति: ऊँचाई ×${M.stretch(c).toFixed(2)}
बाल्डाकिन: ${M.art('bernini').when}`;
      case 'cause': return `${M.NODES.length} घटनाक्रम · ${M.EDGES.length} संबंध`;
      default: return '';
    }
  },
});
