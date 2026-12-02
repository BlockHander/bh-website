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
      case 'same': { const { k } = M.phraseAt(c), p = M.PHRASES[k]; return `第 ${k + 1} 句,共 ${M.PHRASES.length} 句
${p.words}`; }
      case 'repeat': { const w = M.whereHot(M.beatNow(c)); return `第 ${w.m} 小節${w.m === 1 ? `,第 ${w.pass} 次` : ''}
譜上 3 小節 · 演奏 4 小節`; }
      case 'ab': return `段落 ${M.abAt(c) * (M.beats(M.AB.A) + M.beats(M.AB.B)) < M.beats(M.AB.A) ? 'A' : 'B'}
曲式:AB`;
      case 'aba': return `段落 ${M.SECTIONS[M.sectionAt(c)][0]}(第 ${M.sectionAt(c) + 1} 段,共 3 段)
曲式:ABA`;
      case 'round': { const t = Math.min(Math.floor(M.roundAt(c)) + 1, M.MEASURES); const on = Array.from({ length: M.VOICES }, (_, v) => M.voiceMeasure(v, M.roundAt(c))).filter(m => m >= 0 && m < M.FRERE.length).length; return `第 ${t} 小節,共 ${M.MEASURES} 小節
${on} 個聲部${on === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}在唱`; }
    }
    return '';
  },
});
