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
      case 'same': { const { k } = M.phraseAt(c), p = M.PHRASES[k]; return `악구 ${M.PHRASES.length}개 중 ${k + 1}번째
${p.words}`; }
      case 'repeat': { const w = M.whereHot(M.beatNow(c)); return `${w.m}번째 마디${w.m === 1 ? `, 박자 ${w.pass}` : ''}
악보 3 · 연주 4`; }
      case 'ab': return `${M.abAt(c) * (M.beats(M.AB.A) + M.beats(M.AB.B)) < M.beats(M.AB.A) ? 'A' : 'B'} 부분
형식: AB`;
      case 'aba': return `${M.SECTIONS[M.sectionAt(c)][0]} 부분 (3개 중 ${M.sectionAt(c) + 1}번째)
형식: ABA`;
      case 'round': { const t = Math.min(Math.floor(M.roundAt(c)) + 1, M.MEASURES); const on = Array.from({ length: M.VOICES }, (_, v) => M.voiceMeasure(v, M.roundAt(c))).filter(m => m >= 0 && m < M.FRERE.length).length; return `${M.MEASURES}마디 중 ${t}마디
${on}성부${on === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')} 노래 중`; }
    }
    return '';
  },
});
