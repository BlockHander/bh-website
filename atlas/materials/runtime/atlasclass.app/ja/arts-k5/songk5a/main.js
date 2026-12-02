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
      case 'same': { const { k } = M.phraseAt(c), p = M.PHRASES[k]; return `フレーズ ${M.PHRASES.length}つ中${k + 1}つめ
${p.words}`; }
      case 'repeat': { const w = M.whereHot(M.beatNow(c)); return `小節 ${w.m}${w.m === 1 ? `、${w.pass}回め` : ''}
楽譜 3 · 演奏 4`; }
      case 'ab': return `セクション ${M.abAt(c) * (M.beats(M.AB.A) + M.beats(M.AB.B)) < M.beats(M.AB.A) ? 'A' : 'B'}
形式：AB`;
      case 'aba': return `セクション ${M.SECTIONS[M.sectionAt(c)][0]}（3つ中${M.sectionAt(c) + 1}つめ）
形式：ABA`;
      case 'round': { const t = Math.min(Math.floor(M.roundAt(c)) + 1, M.MEASURES); const on = Array.from({ length: M.VOICES }, (_, v) => M.voiceMeasure(v, M.roundAt(c))).filter(m => m >= 0 && m < M.FRERE.length).length; return `${M.MEASURES}小節中${t}小節め
${on}つの声部が歌っている${on === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`; }
    }
    return '';
  },
});
