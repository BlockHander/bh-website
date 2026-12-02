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
      case 'vibrate': return `${M.PLUCK}초마다 튕김
흔들림: 처음 흔들림의 ${Math.round(Math.abs(M.swing(c)) * 100)}%`;
      case 'strings': { const k = M.STRINGS[M.turn(c, 4)]; return `${k.name}: 약 ${k.cm} cm
가장 낮은 현 ${k.low}`; }
      case 'brass': return "금관악기: 입술을 떨어서 소리 냄\n타악기: 두드려서 소리 냄";
      case 'timbre': return `${M.TIMBRES[M.turn(c, 3)].name}
같은 음: ${M.TONE_NOTE}`;
      case 'dynamics': { const [s, w] = M.dynAt(c); return `${w} (${s})\n${M.phase(c)}`; }
    }
    return '';
  },
});
