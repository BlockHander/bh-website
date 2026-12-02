// Chapter 2: Pliny's letters on the eruption of Vesuvius, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'bay': { const p = M.bayU(M.U(s, 'bay')); return p.nephew > 0.05 ? `sang keponakan: keluar dari Misenum
berjalan kaki, bersama ibunya` : `Pliny Tua: Misenum ke Stabiae
sekitar ${M.CROSS_KM} km menyeberangi teluk`; }
      case 'letter': return `surat 6.16: ${M.nSec(M.L16)} bagian
${M.total(M.WORDS16)} kata`;
      case 'cloud': return `${M.DATE} Agustus, hora fere septima
satu jam Romawi ≈ ${Math.round(M.HOUR_MIN)} menit`;
      case 'court': { const p = M.courtU(M.U(s, 'court')); return p.shore > 0.5 ? "di pantai, di atas seprai\n“frigidam aquam poposcit”" : `halaman terisi: ${Math.round(100 * p.fill)}%
“exitus negaretur”`; }
      case 'flight': { const p = M.flightU(M.U(s, 'flight')); return p.dark > 0.5 && p.light < 0.5 ? "malam, “lumine exstincto”\nabu dikibaskan berulang kali" : `Pliny, ${M.AGE}, dan ibunya
“addere gradum cogo”`; }
      case 'grammar': return "partisip · pertanyaan tak langsung\nperintah tak langsung · imperatif";
    }
    return '';
  },
});
