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
${M.ODE.length} का स्वर ${k + 1}` : "“Ode to Joy”\nएक विराम"; }
      case 'steps': return `Ode: ${M.countOf(M.ODE, 'step')} सोपान, ${M.countOf(M.ODE, 'leap')} छलाँगें
Twinkle: ${M.countOf(M.TWINKLE, 'step')} सोपान, ${M.countOf(M.TWINKLE, 'leap')} छलाँग`;
      case 'harmony': { const k = M.noteAt(M.TWINKLE, M.U(s, 'harmony')); return k >= 0 ? `धुन ${sh(M.TWINKLE[k][0])}
कॉर्ड ${M.UNDER[k]}: ${M.CHORDS[M.UNDER[k]].map(sh).join(' ')}` : "धुन और कॉर्ड"; }
      case 'texture': { const [n, , l] = M.TEXTURES[M.textureAt(s).k]; return `${n}\n${l} layer${l > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}`; }
      case 'timbre': { const [n, eg] = M.FAMILIES[M.famAt(s).k]; return `${n}\n${eg}`; }
    }
    return '';
  },
});
