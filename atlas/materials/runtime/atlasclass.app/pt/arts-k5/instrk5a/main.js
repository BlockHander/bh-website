// Chapter 7 of Art and Music K–5: instruments and their sounds, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': { const f = M.FAMILIES[M.turn(c, 4)]; return `${f.name}\n${f.how}`; }
      case 'vibrate': return `tocar a corda a cada ${M.PLUCK} s
vibração em ${Math.round(Math.abs(M.swing(c)) * 100)}% da primeira oscilação`;
      case 'strings': { const k = M.STRINGS[M.turn(c, 4)]; return `${k.name}: cerca de ${k.cm} cm
corda mais grave ${k.low}`; }
      case 'brass': return "metais: lábios vibrando\npercussão: percutida";
      case 'timbre': return `${M.TIMBRES[M.turn(c, 3)].name}
mesma nota: ${M.TONE_NOTE}`;
      case 'dynamics': { const [s, w] = M.dynAt(c); return `${w} (${s})\n${M.phase(c)}`; }
    }
    return '';
  },
});
