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
      case 'plant': return "水：根 → 茎 → 葉";
      case 'body': return `心臓：1分間に${M.perMinute(M.BEAT)}回どうする
肺：1分間に${M.perMinute(M.BREATH)}回呼吸する`;
      case 'see': return M.lampOn(c) ? "ランプがついている：光がリンゴではね返る\n目がリンゴを見ている" : "ランプが消えている：光がない\n目には何も見えない";
      case 'react': return M.STEP(c);
    }
    return '';
  },
});
