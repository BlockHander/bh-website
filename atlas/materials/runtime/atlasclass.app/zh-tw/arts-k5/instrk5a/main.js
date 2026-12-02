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
      case 'vibrate': return `每 ${M.PLUCK} 秒撥一次
顫動到第一次擺幅的 ${Math.round(Math.abs(M.swing(c)) * 100)}%`;
      case 'strings': { const k = M.STRINGS[M.turn(c, 4)]; return `${k.name}:約 ${k.cm} 公分
最低的弦 ${k.low}`; }
      case 'brass': return "銅管:嘴唇振動\n打擊樂器:敲擊";
      case 'timbre': return `${M.TIMBRES[M.turn(c, 3)].name}
同一個音:${M.TONE_NOTE}`;
      case 'dynamics': { const [s, w] = M.dynAt(c); return `${w} (${s})\n${M.phase(c)}`; }
    }
    return '';
  },
});
