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
      case 'plant': return "água: raízes → caule → folhas";
      case 'body': return `coração: ${M.perMinute(M.BEAT)} batidas por minuto
pulmões: ${M.perMinute(M.BREATH)} respirações por minuto`;
      case 'see': return M.lampOn(c) ? "lâmpada acesa: a luz bate na maçã\no olho vê a maçã" : "lâmpada apagada: sem luz\no olho não vê nada";
      case 'react': return M.STEP(c);
    }
    return '';
  },
});
