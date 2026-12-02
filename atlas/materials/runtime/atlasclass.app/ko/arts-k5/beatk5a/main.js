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
      case 'open': return `${b % 8 + 1}번째 박
1분에 ${M.BPM}박`;
      case 'beat': return `${b % 4 + 1}번째 세기
${M.BEAT}초마다 한 박`;
      case 'rhythm': { const t = b % M.total(M.BUNS), o = M.BUNS_ON.find(x => t >= x.t && t < x.t + x.len); return `“${o.w.replace(',', '')}”: ${M.VAL[o.d]}박${M.VAL[o.d] > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}
${M.total(M.BUNS)}박 중 ${t + 1}번째 박`; }
      case 'notes': { if (b >= M.READ_BEATS) return "1부터 다시 세기"; let t = 0; for (const [v, , say] of M.READ) { const k = M.READ.findIndex(r => r[0] === v), L = M.readLen(k); if (b < t + L) return `${v === 'e' ? "8분음표 2개" : M.NAMES[v]}: “${say}”
${M.READ_BEATS}박 중 ${b + 1}번째 박`; t += L; } return ''; }
      case 'meter': { const k = M.beatAt(c, M.MBEAT).b % M.SHOWN; return `4/4: ${k % 4 + 1}${k % 4 ? '' : ' (strong)'}번째 박
3/4: ${k % 3 + 1}${k % 3 ? '' : ' (strong)'}번째 박`; }
      case 'tempo': return M.TEMPI.map(([t, , bpm]) => `${t} ${bpm}`).join(' · ') + `
${M.RUN}초에 한 번 흔들림: ${M.TEMPI.map(x => M.beatsIn(x[2], M.RUN)).join(', ')}`;
    }
    return '';
  },
});
