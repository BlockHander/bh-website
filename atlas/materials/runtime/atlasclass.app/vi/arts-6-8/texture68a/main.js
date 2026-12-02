// Chapter 7 of Art and Music 6–8: melody, harmony and texture, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { sh } = M;

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'melody': { const k = M.noteAt(M.ODE, M.U(s, 'melody')); return k >= 0 ? `${sh(M.ODE[k][0])}
nốt ${k + 1} của ${M.ODE.length}` : "“Ode to Joy”\nmột dấu lặng"; }
      case 'steps': return `Ode: ${M.countOf(M.ODE, 'step')} bước liền bậc, ${M.countOf(M.ODE, 'leap')} bước nhảy
Twinkle: ${M.countOf(M.TWINKLE, 'step')} bước liền bậc, ${M.countOf(M.TWINKLE, 'leap')} bước nhảy`;
      case 'harmony': { const k = M.noteAt(M.TWINKLE, M.U(s, 'harmony')); return k >= 0 ? `giai điệu ${sh(M.TWINKLE[k][0])}
hợp âm ${M.UNDER[k]}: ${M.CHORDS[M.UNDER[k]].map(sh).join(' ')}` : "giai điệu và hợp âm"; }
      case 'texture': { const [n, , l] = M.TEXTURES[M.textureAt(s).k]; return `${n}\n${l} layer${l > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}`; }
      case 'timbre': { const [n, eg] = M.FAMILIES[M.famAt(s).k]; return `${n}\n${eg}`; }
    }
    return '';
  },
});
