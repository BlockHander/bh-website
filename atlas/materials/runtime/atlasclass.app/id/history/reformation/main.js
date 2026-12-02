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
      case 'conf': { const y = M.confYear(c), r = M.FAITH_NOW(y), lost = M.protLost(y); return `${Math.round(y)}\n${r.length ? `Protestan terbaru: ${last(r)}` : "Susunan Kristen Barat masih satu Gereja"}${lost.length ? `
direbut kembali: ${last(lost)}` : ''}`; }
      case 'ctx': { const y = M.ctxYear(c), e = M.ctxEvent(y); return `${Math.round(y)}${e ? `\n${e.name}, ${e.y}: ${e.note}` : ''}`; }
      case 'luther': return `${Math.round(M.pressYear(c))}
Karya berbahasa Jerman Luther, ${M.PRINT.span[0]}–${M.PRINT.span[1]}: lebih banyak daripada gabungan ${M.PRINT.rivals} penulis berikutnya`;
      case 'branch': { const y = M.branchYear(c); return `${Math.round(y)}\n${['lut', 'ref', 'ang'].map(k => `${M.BRANCHES[k].name} ${M.branchNow(k, y).length}`).join(' · ')} lands`; }
      case 'wars': { const y = M.warYear(c), b = M.battleAt(y); return `${Math.round(y)}${b ? `\n${b.name}, ${b.y} (${b.war})` : ''}`; }
      case 'trent': { const y = M.trentYear(c), d = M.decreeAt(y); return `${Math.round(y)} · sidang ${M.sessionAt(y)} dari ${M.TRENT.sessions}${d ? `
sidang ${d.s}: ${d.name}` : ''}`; }
      case 'soc': { const m = M.monthOf(c); return `${M.MONTHS[Math.min(11, Math.floor(m))]}\n${M.seasonAt(m).name}`; }
      case 'art': return `Sosok Manierisme: tinggi ×${M.stretch(c).toFixed(2)}
baldakin: ${M.art('bernini').when}`;
      case 'cause': return `${M.NODES.length} perkembangan · ${M.EDGES.length} kaitan`;
      default: return '';
    }
  },
});
