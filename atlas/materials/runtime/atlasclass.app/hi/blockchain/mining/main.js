// Chapter 4: proof of work, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const n0 = v => v.toLocaleString('en-US');

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 13,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pow': { const p = M.powAt(t(s, 'pow')); return `nonce ${M.TRIES[p.k].nonce}\n${p.k === M.SHOW - 1 ? "लक्ष्य से नीचे" : "बहुत ऊँचा"}`; }
      case 'tries': return `औसत ${n0(Math.round(M.MEAN_TRIES))} प्रयास
अपेक्षित ${n0(M.EXPECT)}`;
      case 'expo': { const x = M.expoAt(t(s, 'expo')).x; return `P(प्रतीक्षा > ${x.toFixed(0)} मिनट)
= ${(100 * M.pLonger(x)).toFixed(1)}%`; }
      case 'retarget': { const i = Math.min(M.POWER.length - 1, Math.floor(M.retargetAt(t(s, 'retarget')).x)); return `विंडो ${i + 1}: ×${M.POWER[i]} पावर
${M.WINDOWS[i].interval.toFixed(1)} मिनट प्रति ब्लॉक`; }
      case 'fork': { const f = M.forkAt(t(s, 'fork')); return f.settle > 0.5 ? "A जीतता है; B बासी है" : f.split > 0.5 ? "एक ऊँचाई पर दो ब्लॉक" : "एक चेन"; }
      case 'race': { const z = Math.round(M.raceAt(t(s, 'race')).z); return `z = ${z}
q = 0.1: ${M.catchUp(0.1, z).toFixed(5)}`; }
      case 'supply': { const e = Math.min(7, Math.floor(M.supplyAt(t(s, 'supply')).era)); return `युग ${e + 1}: प्रति ब्लॉक ${M.ERAS[e].sub / M.SAT}
सीमा ${M.supplyStr}`; }
    }
    return '';
  },
});
