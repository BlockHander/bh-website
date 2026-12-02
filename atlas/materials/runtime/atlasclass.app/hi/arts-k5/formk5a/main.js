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
      case 'open': return M.depth(c) < 0.5 ? `आकृतियाँ: ${M.SHAPE_DIMS} आयाम` : `रूप: ${M.FORM_DIMS} आयाम`;
      case 'pairs': return `ऊपर: आकृतियाँ (${M.SHAPE_DIMS} आयाम)
नीचे: रूप (${M.FORM_DIMS} आयाम)`;
      case 'sculpt': return `${Math.round(M.U(c) * 360)}° घुमाया
चारों ओर से देखी जाने वाली · उभरी हुई`;
      case 'space': return M.slide(c) > 0.5 ? "तारा: धनात्मक स्थान\nछेद: ऋणात्मक स्थान" : "तारा अपने छेद में";
      case 'depth': return M.away(c) > 0.5 ? "दूर: छोटा, ऊँचा, पीछे" : "पास: बड़ा, नीचे, आगे";
      case 'texture': return M.TEXTURES.map(([k, t]) => `${k}: ${t}`).join('\n');
    }
    return '';
  },
});
