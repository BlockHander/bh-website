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
      case 'vibrate': return `${M.PLUCK} 秒ごとにはじく
最初のふれ幅の${Math.round(Math.abs(M.swing(c)) * 100)}%でふるえている`;
      case 'strings': { const k = M.STRINGS[M.turn(c, 4)]; return `${k.name}：約${k.cm} cm
最も低い弦 ${k.low}`; }
      case 'brass': return "金管楽器：くちびるをふるわせる\n打楽器：たたく";
      case 'timbre': return `${M.TIMBRES[M.turn(c, 3)].name}
同じ音：${M.TONE_NOTE}`;
      case 'dynamics': { const [s, w] = M.dynAt(c); return `${w} (${s})\n${M.phase(c)}`; }
    }
    return '';
  },
});
