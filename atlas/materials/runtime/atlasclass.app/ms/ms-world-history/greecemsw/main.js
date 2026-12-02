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
      case 'sea': return `${M.POLEIS.length} negara kota dan ${M.COLONIES.length} tanah jajahan ditunjukkan
Para peneroka Yunani belayar ke bandar baharu`;
      case 'war': { const b = [...M.BATTLES].reverse().find(x => M.battleOn(x, c) > 0.5); return `${M.yr(M.warYear(c))}\n${b ? `${b.name}: ${b.win}` : M.warU(c) < 0.4 ? "Armada Darius belayar ke Athens" : "Tentera Xerxes berarak ke selatan"}`; }
      case 'athens': { const v = M.voteCount(c); return v ? `undi: ${v.yes} setuju, ${v.no} menentang
${v.yes > v.no ? "usul diluluskan" : "usul ditolak"}` : "Perhimpunan berbahas\nhanya warganegara boleh mengundi"; }
      case 'sparta': return `${M.SPARTA.kings} raja · ${M.SPARTA.elders} penatua · ${M.SPARTA.ephors} ephor
helot jauh lebih ramai daripada orang Sparta`;
      case 'golden': return `tiang naik: ${M.colsUp(c)} daripada ${M.COLS}
dibina ${M.span(...M.PARTH.built)}`;
      case 'alex': { const s = M.stopAt(M.marchU(c)); return `${M.yr(s[3])}
Alexander di ${s[0]}`; }
      default: return '';
    }
  },
});
