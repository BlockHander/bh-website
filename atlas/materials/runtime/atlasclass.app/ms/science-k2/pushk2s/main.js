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
kereta sorong: ${steps(Math.round(M.cart0(c)))} dari permulaan`;
      case 'startstop': return `ball: ${M.moving1(c) ? 'rolling' : 'still'}\n${steps(Math.round(M.ball1(c)))}`;
      case 'strength': return `tolakan lembut: ${steps(Math.round(M.SOFT2 * M.roll2(c)))}
tolakan kuat: ${steps(Math.round(M.HARD2 * M.roll2(c)))}`;
      case 'direction': return M.goingOut3(c) ? "ke arah dinding" : "kembali dari dinding";
      case 'bump': return `bongkah bergerak ${steps(Math.round(M.block4(c)))}`;
      case 'ramp': { const h = M.HEIGHTS5[M.trial5(c)]; return `landai ${h} bongkah${h > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''} tinggi
sasaran ${M.GOAL5} langkah`; }
    }
    return '';
  },
});
