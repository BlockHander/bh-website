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
गाड़ी: शुरुआत से ${steps(Math.round(M.cart0(c)))}`;
      case 'startstop': return `ball: ${M.moving1(c) ? 'rolling' : 'still'}\n${steps(Math.round(M.ball1(c)))}`;
      case 'strength': return `हल्का धक्का: ${steps(Math.round(M.SOFT2 * M.roll2(c)))}
ज़ोरदार धक्का: ${steps(Math.round(M.HARD2 * M.roll2(c)))}`;
      case 'direction': return M.goingOut3(c) ? "दीवार की ओर" : "दीवार से वापस";
      case 'bump': return `गुटका ${steps(Math.round(M.block4(c)))} खिसका`;
      case 'ramp': { const h = M.HEIGHTS5[M.trial5(c)]; return `ढलान ${h} ब्लॉक${h > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''} ऊँची
लक्ष्य ${M.GOAL5} क़दम`; }
    }
    return '';
  },
});
