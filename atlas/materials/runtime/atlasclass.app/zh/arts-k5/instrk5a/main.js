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
      case 'vibrate': return `每 ${M.PLUCK} 秒拨一次
振动幅度是第一次的 ${Math.round(Math.abs(M.swing(c)) * 100)}%`;
      case 'strings': { const k = M.STRINGS[M.turn(c, 4)]; return `${k.name}：约 ${k.cm} 厘米
最低的弦 ${k.low}`; }
      case 'brass': return "铜管乐器：嘴唇振动\n打击乐器：敲击";
      case 'timbre': return `${M.TIMBRES[M.turn(c, 3)].name}
同一个音：${M.TONE_NOTE}`;
      case 'dynamics': { const [s, w] = M.dynAt(c); return `${w} (${s})\n${M.phase(c)}`; }
    }
    return '';
  },
});
