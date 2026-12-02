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
nota ${k + 1} de ${M.ODE.length}` : "“Oda a la alegría”\nun silencio"; }
      case 'steps': return `Oda: ${M.countOf(M.ODE, 'step')} pasos, ${M.countOf(M.ODE, 'leap')} saltos
Twinkle: ${M.countOf(M.TWINKLE, 'step')} pasos, ${M.countOf(M.TWINKLE, 'leap')} salto`;
      case 'harmony': { const k = M.noteAt(M.TWINKLE, M.U(s, 'harmony')); return k >= 0 ? `melodía ${sh(M.TWINKLE[k][0])}
acorde ${M.UNDER[k]}: ${M.CHORDS[M.UNDER[k]].map(sh).join(' ')}` : "melodía y acordes"; }
      case 'texture': { const [n, , l] = M.TEXTURES[M.textureAt(s).k]; return `${n}\n${l} layer${l > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}`; }
      case 'timbre': { const [n, eg] = M.FAMILIES[M.famAt(s).k]; return `${n}\n${eg}`; }
    }
    return '';
  },
});
