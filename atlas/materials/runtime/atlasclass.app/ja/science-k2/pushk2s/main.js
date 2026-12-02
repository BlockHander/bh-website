// Chapter 1 of Science K–2: pushes and pulls, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const steps = n => `${n} step${n === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return `${M.phase0(c)}
カート：スタートから${steps(Math.round(M.cart0(c)))}`;
      case 'startstop': return `ball: ${M.moving1(c) ? 'rolling' : 'still'}\n${steps(Math.round(M.ball1(c)))}`;
      case 'strength': return `弱くおす：${steps(Math.round(M.SOFT2 * M.roll2(c)))}
強くおす：${steps(Math.round(M.HARD2 * M.roll2(c)))}`;
      case 'direction': return M.goingOut3(c) ? "かべに向かって" : "かべからもどる";
      case 'bump': return `ブロックは${steps(Math.round(M.block4(c)))}動いた`;
      case 'ramp': { const h = M.HEIGHTS5[M.trial5(c)]; return `スロープ：ブロック${h}こ分の高さ${h > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}
ゴール：${M.GOAL5}歩`; }
    }
    return '';
  },
});
