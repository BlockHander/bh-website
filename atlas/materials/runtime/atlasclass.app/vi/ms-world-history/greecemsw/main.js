// World History 6–7, chapter 7: ancient Greece, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['war'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 16 : clock }),   // 16 s: hands up, Xerxes at Thermopylae, the Parthenon roofed, Alexander in Central Asia
  readout({ c }, page) {
    switch (page.scene) {
      case 'sea': return `Đã hiển thị ${M.POLEIS.length} thành bang và ${M.COLONIES.length} thuộc địa
Người Hy Lạp đi thuyền đến lập các thành phố mới`;
      case 'war': { const b = [...M.BATTLES].reverse().find(x => M.battleOn(x, c) > 0.5); return `${M.yr(M.warYear(c))}\n${b ? `${b.name}: ${b.win}` : M.warU(c) < 0.4 ? "Hạm đội của Darius đi thuyền đến Athens" : "Quân đội của Xerxes hành quân về phía nam"}`; }
      case 'athens': { const v = M.voteCount(c); return v ? `biểu quyết: ${v.yes} thuận, ${v.no} chống
${v.yes > v.no ? "đề nghị được thông qua" : "đề nghị không được thông qua"}` : "Đại hội tranh luận\nchỉ công dân mới được bỏ phiếu"; }
      case 'sparta': return `${M.SPARTA.kings} vua · ${M.SPARTA.elders} trưởng lão · ${M.SPARTA.ephors} ephor
helot đông hơn người Sparta rất nhiều`;
      case 'golden': return `số cột đã dựng: ${M.colsUp(c)} trên ${M.COLS}
xây ${M.span(...M.PARTH.built)}`;
      case 'alex': { const s = M.stopAt(M.marchU(c)); return `${M.yr(s[3])}
Alexander ở ${s[0]}`; }
      default: return '';
    }
  },
});
