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
      case 'open': return M.depth(c) < 0.5 ? `shapes: ${M.SHAPE_DIMS} dimensions` : `forms: ${M.FORM_DIMS} dimensions`;
      case 'pairs': return `top: shapes (${M.SHAPE_DIMS} dimensions)\nbottom: forms (${M.FORM_DIMS} dimensions)`;
      case 'sculpt': return `turned ${Math.round(M.U(c) * 360)}°\nin the round · relief`;
      case 'space': return M.slide(c) > 0.5 ? 'star: positive space\nhole: negative space' : 'the star in its hole';
      case 'depth': return M.away(c) > 0.5 ? 'far: smaller, higher, behind' : 'near: bigger, lower, in front';
      case 'texture': return M.TEXTURES.map(([k, t]) => `${k}: ${t}`).join('\n');
    }
    return '';
  },
});
