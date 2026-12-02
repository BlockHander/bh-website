// Chapter 6: informative and narrative writing, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'sortbox': return `${M.TOPIC}: 事実${M.FACTS.length}個のうち${M.FACTS.filter((_, i) => M.sort1(c, i) > 0.98).length}個を分けた`;
      case 'develop': return `つけたパーツ: ${M.KINDS.length}個のうち${M.KINDS.filter((_, i) => M.grow2(c, i) > 0.95).length}個`;
      case 'precise': return `${M.PRECISE.length}個のうち${M.PRECISE.filter((_, i) => M.swap3(c, i) > 0.95).length}個をかえた`;
      case 'timeline': { const k = Math.round(M.walk4(c)); return `${M.STORY.length}個のうち${k + 1}個めの出来事: ${M.STORY[k][0]}`; }
      case 'show': return `見えているくわしい書き方: ${M.SHOW.length}個のうち${M.SHOW.filter((_, i) => M.show5(c, i) > 0.95).length}個`;
      case 'tracks': { const [w, r] = M.HOPS[M.hop6(c)]; return `${w}
こうなった: ${r ? "Dad" : "マヤ"}`; }
    }
    return '';
  },
});
