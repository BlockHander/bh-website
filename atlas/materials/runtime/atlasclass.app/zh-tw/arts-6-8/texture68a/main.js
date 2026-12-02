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
${M.ODE.length}的第 ${k + 1} 個音` : "Ode to Joy\n休止符"; }
      case 'steps': return `Ode：${M.countOf(M.ODE, 'step')} 個級進，${M.countOf(M.ODE, 'leap')} 個跳進
Twinkle：${M.countOf(M.TWINKLE, 'step')} 個級進，${M.countOf(M.TWINKLE, 'leap')} 個跳進`;
      case 'harmony': { const k = M.noteAt(M.TWINKLE, M.U(s, 'harmony')); return k >= 0 ? `旋律 ${sh(M.TWINKLE[k][0])}
和弦 ${M.UNDER[k]}：${M.CHORDS[M.UNDER[k]].map(sh).join(' ')}` : "旋律與和弦"; }
      case 'texture': { const [n, , l] = M.TEXTURES[M.textureAt(s).k]; return `${n}\n${l} layer${l > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}`; }
      case 'timbre': { const [n, eg] = M.FAMILIES[M.famAt(s).k]; return `${n}\n${eg}`; }
    }
    return '';
  },
});
