// Chapter 8 of Art and Music K–5: musical form, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': { const n = M.openShown(c); return n ? `form: ${M.OPEN.slice(0, n).join(' ')}` : ''; }
      case 'same': { const { k } = M.phraseAt(c), p = M.PHRASES[k]; return `câu ${k + 1} trên ${M.PHRASES.length}
${p.words}`; }
      case 'repeat': { const w = M.whereHot(M.beatNow(c)); return `ô nhịp ${w.m}${w.m === 1 ? `, lần ${w.pass}` : ''}
viết 3 · chơi 4`; }
      case 'ab': return `đoạn ${M.abAt(c) * (M.beats(M.AB.A) + M.beats(M.AB.B)) < M.beats(M.AB.A) ? 'A' : 'B'}
hình thức: AB`;
      case 'aba': return `đoạn ${M.SECTIONS[M.sectionAt(c)][0]} (${M.sectionAt(c) + 1} trên 3)
hình thức: ABA`;
      case 'round': { const t = Math.min(Math.floor(M.roundAt(c)) + 1, M.MEASURES); const on = Array.from({ length: M.VOICES }, (_, v) => M.voiceMeasure(v, M.roundAt(c))).filter(m => m >= 0 && m < M.FRERE.length).length; return `ô nhịp ${t} trên ${M.MEASURES}
${on} bè${on === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')} đang hát`; }
    }
    return '';
  },
});
