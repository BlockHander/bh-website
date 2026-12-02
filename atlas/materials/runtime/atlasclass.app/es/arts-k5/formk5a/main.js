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
      case 'open': return M.depth(c) < 0.5 ? `figuras: ${M.SHAPE_DIMS} dimensiones` : `formas: ${M.FORM_DIMS} dimensiones`;
      case 'pairs': return `arriba: figuras (${M.SHAPE_DIMS} dimensiones)
abajo: formas (${M.FORM_DIMS} dimensiones)`;
      case 'sculpt': return `girada ${Math.round(M.U(c) * 360)}°
de bulto · relieve`;
      case 'space': return M.slide(c) > 0.5 ? "estrella: espacio positivo\nhueco: espacio negativo" : "la estrella en su hueco";
      case 'depth': return M.away(c) > 0.5 ? "lejos: más pequeño, más arriba, atrás" : "cerca: más grande, más abajo, adelante";
      case 'texture': return M.TEXTURES.map(([k, t]) => `${k}: ${t}`).join('\n');
    }
    return '';
  },
});
