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
      case 'conf': { const y = M.confYear(c), r = M.FAITH_NOW(y), lost = M.protLost(y); return `${Math.round(y)}\n${r.length ? `latest Protestant: ${last(r)}` : 'Western Christendom still one Church'}${lost.length ? `\nwon back: ${last(lost)}` : ''}`; }
      case 'ctx': { const y = M.ctxYear(c), e = M.ctxEvent(y); return `${Math.round(y)}${e ? `\n${e.name}, ${e.y}: ${e.note}` : ''}`; }
      case 'luther': return `${Math.round(M.pressYear(c))}\nLuther’s German works, ${M.PRINT.span[0]}–${M.PRINT.span[1]}: more than the next ${M.PRINT.rivals} writers’ combined`;
      case 'branch': { const y = M.branchYear(c); return `${Math.round(y)}\n${['lut', 'ref', 'ang'].map(k => `${M.BRANCHES[k].name} ${M.branchNow(k, y).length}`).join(' · ')} lands`; }
      case 'wars': { const y = M.warYear(c), b = M.battleAt(y); return `${Math.round(y)}${b ? `\n${b.name}, ${b.y} (${b.war})` : ''}`; }
      case 'trent': { const y = M.trentYear(c), d = M.decreeAt(y); return `${Math.round(y)} · session ${M.sessionAt(y)} of ${M.TRENT.sessions}${d ? `\nsession ${d.s}: ${d.name}` : ''}`; }
      case 'soc': { const m = M.monthOf(c); return `${M.MONTHS[Math.min(11, Math.floor(m))]}\n${M.seasonAt(m).name}`; }
      case 'art': return `Mannerist figure: height ×${M.stretch(c).toFixed(2)}\nbaldachin: ${M.art('bernini').when}`;
      case 'cause': return `${M.NODES.length} developments · ${M.EDGES.length} links`;
      default: return '';
    }
  },
});
