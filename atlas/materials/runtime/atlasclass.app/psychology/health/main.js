// Chapter 5: mental and physical health, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1);

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['ssri', 'expo'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'gas': { const t = M.gasT(M.U(s, 'gas')), p = M.phaseAt(t), r = M.gasR(t); return `${p ? p.name.toLowerCase() : 'before the stressor'}\nresistance ${r > M.GAS.normal + 0.05 ? 'above' : r < M.GAS.normal - 0.05 ? 'below' : 'at'} normal`; }
      case 'stressors': return M.LIFE.map(i => `${M.SRRS[i].ev.toLowerCase()} ${M.SRRS[i].lcu}`).join(' · ') + `\nlife-change units (Holmes & Rahe, ${M.SRRS_N} events)`;
      case 'coping': { const u = M.U(s, 'coping'); return `distress ${Math.round(100 * M.distress(u))}% of peak\n${M.copeU(u).act > 0.5 ? 'coping is working' : 'the stressor arrives'}`; }
      case 'strengths': { const n = Math.min(Math.floor(M.strengthCount(M.U(s, 'strengths'))), M.N_STRENGTHS); return `${n} of ${M.N_STRENGTHS} strengths\n${M.VIRTUES.length} virtues (VIA, 2004)`; }
      case 'bounce': return 'functioning after an adverse event\nresilience · recovery · growth (illustrative)';
      case 'shelf': { const c = M.CATS[M.catAt(s).k]; return `${c.name}\n${M.DSM.ed}, ${M.DSM.year}`; }
      case 'ds': { const st = M.stressAt(M.U(s, 'ds')); return `stress ${f1(st)}   threshold ${M.THRESH}\n${M.crossed(st)} of ${M.DIATH.length} past it (hypothetical)`; }
      case 'synapse': return page.look.ssri ? 'serotonin: reuptake blocked\nit stays longer in the synapse' : 'dopamine: released, bound, taken back up\nthe dopamine hypothesis';
      case 'mood': return `month ${Math.floor(M.moodT(M.U(s, 'mood')))} of ${M.MOOD.T}\nillustrative courses`;
      case 'anxiety': { const t = M.anxT(M.U(s, 'anxiety')); return `minute ${Math.floor(t)}: escape ${Math.round(M.escape(t))}, stay ${Math.round(M.expose(t))}\nhypothetical ratings, 0–100`; }
      case 'clusters': { const p = M.PDS[M.pdAt(s).k]; return `${p.name} personality disorder\n${M.CLUSTERS[p.c].name}: ${M.CLUSTERS[p.c].kind}`; }
      case 'talk': return `${M.talkStep(M.U(s, 'talk'))}\nperson-centered therapy (Rogers)`;
      case 'abc': { const p = M.abcU(M.U(s, 'abc')); return p.d < 0.5 ? 'A → irrational B → C' : 'D: disputed → rational B → new C'; }
      case 'outcome': { const d = M.shiftAt(M.U(s, 'outcome')); return `effect size ${d.toFixed(2)}: better than ${Math.round(100 * M.cdf(d))}% untreated\nSmith & Glass ${M.SG.year}: ${M.SG.d}, ${M.SG_PCT}%`; }
    }
    return '';
  },
});
