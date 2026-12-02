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
      case 'neuron': { const t = Math.min(Math.max(M.tmsAt(M.U(s, 'neuron')), 0), M.T.span); return `${t.toFixed(1)} ms: ${mv(M.vAt(t))}
ambang ${mv(M.AP.thresh)} · rehat ${mv(M.AP.rest)}`; }
      case 'twins': return `gen dikongsi: kembar seiras 100%, kembar tidak seiras 50%, anak angkat 0%
korelasi hipotesis`;
      case 'select': { const k = Math.max(M.selShown(M.U(s, 'select')), 1); return `generasi ${k - 1}: ${M.SELN[k - 1]} daripada ${M.SEL.row} membawa sifat ini (${pc(M.SELP[k - 1])})
hipotesis: pembawa meninggalkan dua kali ganda lebih ramai anak`; }
      case 'tree': { const l = M.LEAVES[M.cycle(s, 'tree', M.LEAVES.length).k]; return M.pathTo(l).map(k => M.NS[k].name).join(' → '); }
      case 'heart': { const u = M.U(s, 'heart'); return `${Math.round(M.hrAt(u))} denyutan seminit
${M.hrPhase(u)} (hipotesis)`; }
      case 'synapse': return M.synStep(M.U(s, 'synapse'));
      case 'drugs': return "agonis: meniru · antagonis: menyekat\nperencat penyerapan semula: mengekalkannya dalam celah";
      case 'hormones': { const g = M.GLANDS[M.cycle(s, 'hormones', M.GLANDS.length).k]; return `${g.name} → ${g.hormone}
hormon: perlahan, meluas, tahan lama`; }
      case 'brain': { const cut = (page.look.cut || 0) > 0.5, a = cut ? M.INNER[M.cycle(s, 'brainIn', M.INNER.length).k] : M.CORTEX[M.cycle(s, 'brainCx', M.CORTEX.length).k]; return `${a.name}\n${a.does}`; }
      case 'split': { const p = M.splitU(M.U(s, 'split')); return `korpus kalosum ${p.cut ? 'cut' : 'intact'}
${p.cut ? `tidak berkata apa-apa; tangan kiri mencari ${M.WORD}` : `berkata “${M.WORD}”`}`; }
      case 'circadian': { const h = M.hourAt(M.U(s, 'circadian')); return `${M.clockStr(h)}
kewaspadaan ${pc(M.alertAt(h))} · melatonin ${pc(M.melAt(h))} (ilustrasi)`; }
      case 'hypno': { const h = M.nightH(M.U(s, 'hypno')), k = M.stageAt(h); return `${Math.floor(h)} j ${String(Math.floor((h % 1) * 60)).padStart(2, '0')} min: ${M.EEG[k].name}
${M.EEG[k].wave}`; }
      case 'thresh': { const u = M.U(s, 'thresh'), x = M.threshX(u), w = M.weberW(u); return `keamatan ${x.toFixed(1)}: dikesan dalam ${Math.round(M.detect(x))}% percubaan
${Math.round(w)} g dipegang: sedar perubahan ${M.jnd(w).toFixed(1)} g`; }
      case 'eye': { const nm = M.nmAt(M.U(s, 'eye')); return `${Math.round(nm)} nm   ${M.CONES.map(c => `${c.key} ${pc(M.coneAt(c, nm))}`).join('  ')}
otak membaca nisbah ketiga-tiganya`; }
      case 'cochlea': { const f = M.TONES[M.cycle(s, 'cochlea', M.TONES.length).k]; return `${f.toLocaleString('en-US')} Hz memuncak ${pc(M.placeOf(f))} perjalanan dari hujung ke pangkal
julat pendengaran ${M.HEAR[0]}–${M.HEAR[1].toLocaleString('en-US')} Hz`; }
      case 'gate': return M.gateU(M.U(s, 'gate')) < 0.5 ? "pintu terbuka\nisyarat sakit sampai ke otak" : "gentian sentuhan aktif: pintu tertutup\nlebih sedikit isyarat sakit melepasi";
    }
    return '';
  },
});
