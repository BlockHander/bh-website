// Chapter 6: body structures and senses, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the lamp on, the heart mid-beat, the message on its way
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'plant': return "agua: raíces → tallo → hojas";
      case 'body': return `corazón: ${M.perMinute(M.BEAT)} latidos por minuto
pulmones: ${M.perMinute(M.BREATH)} respiraciones por minuto`;
      case 'see': return M.lampOn(c) ? "lámpara encendida: la luz rebota en la manzana\nel ojo la ve" : "lámpara apagada: no hay luz\nel ojo no ve nada";
      case 'react': return M.STEP(c);
    }
    return '';
  },
});
