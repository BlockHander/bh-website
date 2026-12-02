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
not ${k + 1} daripada ${M.ODE.length}` : "“Ode to Joy”\nsatu rehat"; }
      case 'steps': return `Ode: ${M.countOf(M.ODE, 'step')} langkah, ${M.countOf(M.ODE, 'leap')} lompatan
Twinkle: ${M.countOf(M.TWINKLE, 'step')} langkah, ${M.countOf(M.TWINKLE, 'leap')} lompatan`;
      case 'harmony': { const k = M.noteAt(M.TWINKLE, M.U(s, 'harmony')); return k >= 0 ? `melodi ${sh(M.TWINKLE[k][0])}
kord ${M.UNDER[k]}: ${M.CHORDS[M.UNDER[k]].map(sh).join(' ')}` : "melodi dan kord"; }
      case 'texture': { const [n, , l] = M.TEXTURES[M.textureAt(s).k]; return `${n}\n${l} layer${l > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}`; }
      case 'timbre': { const [n, eg] = M.FAMILIES[M.famAt(s).k]; return `${n}\n${eg}`; }
    }
    return '';
  },
});
