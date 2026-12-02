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
      case 'same': { const { k } = M.phraseAt(c), p = M.PHRASES[k]; return `frase ${k + 1} de ${M.PHRASES.length}
${p.words}`; }
      case 'repeat': { const w = M.whereHot(M.beatNow(c)); return `compasso ${w.m}${w.m === 1 ? `, vez ${w.pass}` : ''}
escrito 3 · tocado 4`; }
      case 'ab': return `seção ${M.abAt(c) * (M.beats(M.AB.A) + M.beats(M.AB.B)) < M.beats(M.AB.A) ? 'A' : 'B'}
forma: AB`;
      case 'aba': return `seção ${M.SECTIONS[M.sectionAt(c)][0]} (${M.sectionAt(c) + 1} de 3)
forma: ABA`;
      case 'round': { const t = Math.min(Math.floor(M.roundAt(c)) + 1, M.MEASURES); const on = Array.from({ length: M.VOICES }, (_, v) => M.voiceMeasure(v, M.roundAt(c))).filter(m => m >= 0 && m < M.FRERE.length).length; return `compasso ${t} de ${M.MEASURES}
${on} voz${on === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')} cantando`; }
    }
    return '';
  },
});
