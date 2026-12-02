// Chapter 3 of Art and Music K–5: form, space and texture, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return M.depth(c) < 0.5 ? `rupa: ${M.SHAPE_DIMS} dimensi` : `bentuk: ${M.FORM_DIMS} dimensi`;
      case 'pairs': return `atas: rupa (${M.SHAPE_DIMS} dimensi)
bawah: bentuk (${M.FORM_DIMS} dimensi)`;
      case 'sculpt': return `diputar ${Math.round(M.U(c) * 360)}°
bebas · relief`;
      case 'space': return M.slide(c) > 0.5 ? "bintang: ruang positif\nlubang: ruang negatif" : "bintang di dalam lubangnya";
      case 'depth': return M.away(c) > 0.5 ? "jauh: lebih kecil, lebih tinggi, di belakang" : "dekat: lebih besar, lebih rendah, di hadapan";
      case 'texture': return M.TEXTURES.map(([k, t]) => `${k}: ${t}`).join('\n');
    }
    return '';
  },
});
