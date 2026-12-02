// Chapter 5 of Art and Music 6–8: reading music, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { T } = M;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const a = M.openAt(s); return a.k >= 0 ? `${T.show(M.C_SCALE[a.k])}
C 大调音阶的第 ${a.k + 1} 个音` : "C 大调，C4 到 C5"; }
      case 'staff': { const [c, n, kind] = M.WALK[M.walkAt(s).k]; return `${M.letter(n)}
${c}谱号，一个${kind}`; }
      case 'values': { const v = M.VALUES[M.valueAt(s).k]; return `${M.count(v)} ${v.name}${M.count(v) > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}
每个 ${v.beats} 拍${v.beats === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`; }
      case 'meter': { const b = M.beatAt(s).b; return M.METERS.map(m => `${m.ts}：第 ${b % m.beats + 1} 拍`).join('\n'); }
      case 'acc': { const [n, d] = M.ACC[M.accAt(s).k]; return `${T.show(n)}\n${d}`; }
      case 'expr': { const k = Math.min(M.SWELL.length - 1, Math.floor(M.U(s, 'expr') * M.SWELL.length)); return `${M.TEMPOS.map(t => t[0]).join(' · ')}
第 ${k + 1} 个音：${M.dynWord(M.SWELL[k])}`; }
    }
    return '';
  },
});
