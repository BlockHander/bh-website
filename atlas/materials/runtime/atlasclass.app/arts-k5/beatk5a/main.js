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
      case 'open': return `beat ${b % 8 + 1}\n${M.BPM} beats a minute`;
      case 'beat': return `count ${b % 4 + 1}\none beat every ${M.BEAT} s`;
      case 'rhythm': { const t = b % M.total(M.BUNS), o = M.BUNS_ON.find(x => t >= x.t && t < x.t + x.len); return `“${o.w.replace(',', '')}”: ${M.VAL[o.d]} beat${M.VAL[o.d] > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}\nbeat ${t + 1} of ${M.total(M.BUNS)}`; }
      case 'notes': { if (b >= M.READ_BEATS) return 'count again from 1'; let t = 0; for (const [v, , say] of M.READ) { const k = M.READ.findIndex(r => r[0] === v), L = M.readLen(k); if (b < t + L) return `${v === 'e' ? 'two eighth notes' : M.NAMES[v]}: “${say}”\nbeat ${b + 1} of ${M.READ_BEATS}`; t += L; } return ''; }
      case 'meter': { const k = M.beatAt(c, M.MBEAT).b % M.SHOWN; return `4/4: beat ${k % 4 + 1}${k % 4 ? '' : ' (strong)'}\n3/4: beat ${k % 3 + 1}${k % 3 ? '' : ' (strong)'}`; }
      case 'tempo': return M.TEMPI.map(([t, , bpm]) => `${t} ${bpm}`).join(' · ') + `\nswings in ${M.RUN} s: ${M.TEMPI.map(x => M.beatsIn(x[2], M.RUN)).join(', ')}`;
    }
    return '';
  },
});
