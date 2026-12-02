// Chapter 8 of Science K–2: habitats, seeds and pollinators, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return `lebah di bunga ${M.visit(c).from + 1}`;
      case 'test': return `day ${M.day1(c)}\n${M.TEST1.map((p, i) => `${p.name.toLowerCase()}: ${Math.round(M.height1(c, i))} cm`).join('\n')}`;
      case 'seeds': return M.WAYS2.map(w => w.key).join(' · ');
      case 'pollen': return M.U(c) < 0.55 ? "membawa debunga" : "menghasilkan biji benih";
      case 'habitat': return `${M.show4(c) ? 'field' : 'pond'}: ${M.counted4(c)} jenis`;
      case 'model': return `titik yang dipindahkan: ${M.dropped5(c) ? M.LEFT5 : 0}`;
    }
    return '';
  },
});
