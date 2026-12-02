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
      case 'open': return M.depth(c) < 0.5 ? `figuras: ${M.SHAPE_DIMS} dimensões` : `formas: ${M.FORM_DIMS} dimensões`;
      case 'pairs': return `em cima: figuras (${M.SHAPE_DIMS} dimensões)
embaixo: formas (${M.FORM_DIMS} dimensões)`;
      case 'sculpt': return `girou ${Math.round(M.U(c) * 360)}°
escultura de vulto · relevo`;
      case 'space': return M.slide(c) > 0.5 ? "estrela: espaço positivo\nfuro: espaço negativo" : "a estrela em seu furo";
      case 'depth': return M.away(c) > 0.5 ? "longe: menor, mais alto, atrás" : "perto: maior, mais baixo, na frente";
      case 'texture': return M.TEXTURES.map(([k, t]) => `${k}: ${t}`).join('\n');
    }
    return '';
  },
});
