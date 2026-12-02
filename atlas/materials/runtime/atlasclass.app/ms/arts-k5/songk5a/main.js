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
      case 'same': { const { k } = M.phraseAt(c), p = M.PHRASES[k]; return `frasa ${k + 1} daripada ${M.PHRASES.length}
${p.words}`; }
      case 'repeat': { const w = M.whereHot(M.beatNow(c)); return `birama ${w.m}${w.m === 1 ? `, masa ${w.pass}` : ''}
ditulis 3 · dimainkan 4`; }
      case 'ab': return `bahagian ${M.abAt(c) * (M.beats(M.AB.A) + M.beats(M.AB.B)) < M.beats(M.AB.A) ? 'A' : 'B'}
bentuk: AB`;
      case 'aba': return `bahagian ${M.SECTIONS[M.sectionAt(c)][0]} (${M.sectionAt(c) + 1} daripada 3)
bentuk: ABA`;
      case 'round': { const t = Math.min(Math.floor(M.roundAt(c)) + 1, M.MEASURES); const on = Array.from({ length: M.VOICES }, (_, v) => M.voiceMeasure(v, M.roundAt(c))).filter(m => m >= 0 && m < M.FRERE.length).length; return `birama ${t} daripada ${M.MEASURES}
${on} suara${on === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')} menyanyi`; }
    }
    return '';
  },
});
