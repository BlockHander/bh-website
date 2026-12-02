// Chapter 5: waves and information, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the float near a crest, the lamp on, most of the heart sent
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'wave': return `panjang gelombang ${M.LAMBDA} m · amplitudo ${M.AMP} m
puncak yang melewati pelampung: ${M.passed(c)}`;
      case 'compare': return `gelombang kecil ${M.SMALL} m, gelombang besar ${M.BIG} m
yang besar ${M.TIMES} kali lebih tinggi`;
      case 'morse': { const k = M.flashAt(c); return k < 0 ? `${M.WORD}: lampu mati` : `${M.WORD}: mengirim ${M.WORD[M.FLASHES.list[k][2]]}, sebuah ${M.FLASHES.list[k][1] === 1 ? 'dot' : 'dash'}`; }
      case 'pixels': return `kotak yang diterima: ${M.sent(c)} dari ${M.CELLS}
angka 1 pada gambar: ${M.ONES}`;
    }
    return '';
  },
});
