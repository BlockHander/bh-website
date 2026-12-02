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
      case 'sea': return `${M.POLEIS.length} negara-kota dan ${M.COLONIES.length} koloni ditampilkan
Para pemukim Yunani berlayar ke kota-kota baru`;
      case 'war': { const b = [...M.BATTLES].reverse().find(x => M.battleOn(x, c) > 0.5); return `${M.yr(M.warYear(c))}\n${b ? `${b.name}: ${b.win}` : M.warU(c) < 0.4 ? "Armada Darius berlayar menuju Athena" : "Pasukan Xerxes berbaris ke selatan"}`; }
      case 'athens': { const v = M.voteCount(c); return v ? `suara: ${v.yes} setuju, ${v.no} menolak
${v.yes > v.no ? "usul disetujui" : "usul ditolak"}` : "Majelis berdebat\nhanya warga yang boleh memilih"; }
      case 'sparta': return `${M.SPARTA.kings} raja · ${M.SPARTA.elders} tetua · ${M.SPARTA.ephors} ephor
helot jauh lebih banyak daripada orang Sparta`;
      case 'golden': return `kolom terpasang: ${M.colsUp(c)} dari ${M.COLS}
dibangun ${M.span(...M.PARTH.built)}`;
      case 'alex': { const s = M.stopAt(M.marchU(c)); return `${M.yr(s[3])}
Alexander di ${s[0]}`; }
      default: return '';
    }
  },
});
