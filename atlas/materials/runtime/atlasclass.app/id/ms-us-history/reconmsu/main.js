// US History and Civics, chapter 10: Reconstruction, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: ['f13', 'f14', 'end'],
  buildWorld,
  // reduced motion: an amendment risen, all states readmitted, the bales divided
  state: (clock, reduced) => ({ c: reduced ? 20 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'amend': { const [n, , r] = M.AMENDS[M.amAt(c)]; return `Amandemen ke-${n}, diratifikasi ${r}`; }
      case 'south': { const y = M.reYear(c); return `${Math.floor(y)} · ${M.readmitted(y)} dari ${M.STATES.length} diterima kembali${page.look.end ? `  · ${M.redeemed(y)} dengan Rekonstruksi telah berakhir` : ''}`; }
      case 'share': return `${M.SHARE.bales} bal: pemilik tanah ${M.ownerBales()} · toko ${M.SHARE.store} · keluarga ${M.kept()}
(contoh rekaan)`;
      default: return '';
    }
  },
});
