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
      case 'open': return `第 ${b % 8 + 1} 拍
每分钟 ${M.BPM} 拍`;
      case 'beat': return `数到 ${b % 4 + 1}
每 ${M.BEAT} 秒一拍`;
      case 'rhythm': { const t = b % M.total(M.BUNS), o = M.BUNS_ON.find(x => t >= x.t && t < x.t + x.len); return `“${o.w.replace(',', '')}”：${M.VAL[o.d]} 拍${M.VAL[o.d] > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}
第 ${t + 1} 拍，共 ${M.total(M.BUNS)} 拍`; }
      case 'notes': { if (b >= M.READ_BEATS) return "从 1 重新数起"; let t = 0; for (const [v, , say] of M.READ) { const k = M.READ.findIndex(r => r[0] === v), L = M.readLen(k); if (b < t + L) return `${v === 'e' ? "两个八分音符" : M.NAMES[v]}：“${say}”
第 ${b + 1} 拍，共 ${M.READ_BEATS} 拍`; t += L; } return ''; }
      case 'meter': { const k = M.beatAt(c, M.MBEAT).b % M.SHOWN; return `4/4：第 ${k % 4 + 1}${k % 4 ? '' : ' (strong)'} 拍
3/4：第 ${k % 3 + 1}${k % 3 ? '' : ' (strong)'} 拍`; }
      case 'tempo': return M.TEMPI.map(([t, , bpm]) => `${t} ${bpm}`).join(' · ') + `
${M.RUN} 秒摆动一次：${M.TEMPI.map(x => M.beatsIn(x[2], M.RUN)).join(', ')}`;
    }
    return '';
  },
});
