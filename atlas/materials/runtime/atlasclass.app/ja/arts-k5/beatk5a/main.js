// Chapter 5 of Art and Music K–5: beat and rhythm, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    const { b } = M.beatAt(c);
    switch (page.scene) {
      case 'open': return `${b % 8 + 1}拍め
1分間に${M.BPM}拍`;
      case 'beat': return `カウント ${b % 4 + 1}
${M.BEAT} 秒に1拍`;
      case 'rhythm': { const t = b % M.total(M.BUNS), o = M.BUNS_ON.find(x => t >= x.t && t < x.t + x.len); return `「${o.w.replace(',', '')}」：${M.VAL[o.d]}拍${M.VAL[o.d] > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}
${M.total(M.BUNS)}拍中${t + 1}拍め`; }
      case 'notes': { if (b >= M.READ_BEATS) return "1からもう一度数える"; let t = 0; for (const [v, , say] of M.READ) { const k = M.READ.findIndex(r => r[0] === v), L = M.readLen(k); if (b < t + L) return `${v === 'e' ? "8分音符2つ" : M.NAMES[v]}：「${say}」
${M.READ_BEATS}拍中${b + 1}拍め`; t += L; } return ''; }
      case 'meter': { const k = M.beatAt(c, M.MBEAT).b % M.SHOWN; return `4/4：${k % 4 + 1}拍め${k % 4 ? '' : ' (strong)'}
3/4：${k % 3 + 1}拍め${k % 3 ? '' : ' (strong)'}`; }
      case 'tempo': return M.TEMPI.map(([t, , bpm]) => `${t} ${bpm}`).join(' · ') + `
${M.RUN} 秒でふれる：${M.TEMPI.map(x => M.beatsIn(x[2], M.RUN)).join(', ')}`;
    }
    return '';
  },
});
