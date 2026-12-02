// Chapter 1: biological bases of behavior, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mv = v => `${v < 0 ? '−' : v > 0 ? '+' : ''}${Math.abs(Math.round(v))} mV`;
const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['cut'], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'neuron': { const t = Math.min(Math.max(M.tmsAt(M.U(s, 'neuron')), 0), M.T.span); return `${t.toFixed(1)} ms: ${mv(M.vAt(t))}\nthreshold ${mv(M.AP.thresh)} · rest ${mv(M.AP.rest)}`; }
      case 'twins': return `genes shared: identical 100%, fraternal 50%, adoptive 0%\nhypothetical correlations`;
      case 'select': { const k = Math.max(M.selShown(M.U(s, 'select')), 1); return `generation ${k - 1}: ${M.SELN[k - 1]} of ${M.SEL.row} carry the trait (${pc(M.SELP[k - 1])})\nhypothetical: carriers leave twice as many offspring`; }
      case 'tree': { const l = M.LEAVES[M.cycle(s, 'tree', M.LEAVES.length).k]; return M.pathTo(l).map(k => M.NS[k].name).join(' → '); }
      case 'heart': { const u = M.U(s, 'heart'); return `${Math.round(M.hrAt(u))} beats per minute\n${M.hrPhase(u)} (hypothetical)`; }
      case 'synapse': return M.synStep(M.U(s, 'synapse'));
      case 'drugs': return 'agonist: mimics · antagonist: blocks\nreuptake inhibitor: keeps it in the gap';
      case 'hormones': { const g = M.GLANDS[M.cycle(s, 'hormones', M.GLANDS.length).k]; return `${g.name} → ${g.hormone}\nhormones: slow, widespread, lasting`; }
      case 'brain': { const cut = (page.look.cut || 0) > 0.5, a = cut ? M.INNER[M.cycle(s, 'brainIn', M.INNER.length).k] : M.CORTEX[M.cycle(s, 'brainCx', M.CORTEX.length).k]; return `${a.name}\n${a.does}`; }
      case 'split': { const p = M.splitU(M.U(s, 'split')); return `corpus callosum ${p.cut ? 'cut' : 'intact'}\n${p.cut ? `says nothing; left hand finds the ${M.WORD}` : `says “${M.WORD}”`}`; }
      case 'circadian': { const h = M.hourAt(M.U(s, 'circadian')); return `${M.clockStr(h)}\nalertness ${pc(M.alertAt(h))} · melatonin ${pc(M.melAt(h))} (illustrative)`; }
      case 'hypno': { const h = M.nightH(M.U(s, 'hypno')), k = M.stageAt(h); return `${Math.floor(h)} h ${String(Math.floor((h % 1) * 60)).padStart(2, '0')} min: ${M.EEG[k].name}\n${M.EEG[k].wave}`; }
      case 'thresh': { const u = M.U(s, 'thresh'), x = M.threshX(u), w = M.weberW(u); return `intensity ${x.toFixed(1)}: detected ${Math.round(M.detect(x))}% of trials\n${Math.round(w)} g held: notice a change of ${M.jnd(w).toFixed(1)} g`; }
      case 'eye': { const nm = M.nmAt(M.U(s, 'eye')); return `${Math.round(nm)} nm   ${M.CONES.map(c => `${c.key} ${pc(M.coneAt(c, nm))}`).join('  ')}\nthe brain reads the ratio of the three`; }
      case 'cochlea': { const f = M.TONES[M.cycle(s, 'cochlea', M.TONES.length).k]; return `${f.toLocaleString('en-US')} Hz peaks ${pc(M.placeOf(f))} of the way from apex to base\nhearing range ${M.HEAR[0]}–${M.HEAR[1].toLocaleString('en-US')} Hz`; }
      case 'gate': return M.gateU(M.U(s, 'gate')) < 0.5 ? 'gate open\npain signals reach the brain' : 'touch fibers active: gate closed\nfewer pain signals get through';
    }
    return '';
  },
});
