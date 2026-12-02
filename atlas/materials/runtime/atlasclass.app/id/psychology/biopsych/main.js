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
ambang ${mv(M.AP.thresh)} · istirahat ${mv(M.AP.rest)}`; }
      case 'twins': return `gen yang sama: kembar identik 100%, kembar fraternal 50%, adopsi 0%
korelasi hipotetis`;
      case 'select': { const k = Math.max(M.selShown(M.U(s, 'select')), 1); return `generasi ${k - 1}: ${M.SELN[k - 1]} dari ${M.SEL.row} membawa sifat ini (${pc(M.SELP[k - 1])})
hipotetis: pembawa memiliki dua kali lebih banyak keturunan`; }
      case 'tree': { const l = M.LEAVES[M.cycle(s, 'tree', M.LEAVES.length).k]; return M.pathTo(l).map(k => M.NS[k].name).join(' → '); }
      case 'heart': { const u = M.U(s, 'heart'); return `${Math.round(M.hrAt(u))} denyut per menit
${M.hrPhase(u)} (hipotetis)`; }
      case 'synapse': return M.synStep(M.U(s, 'synapse'));
      case 'drugs': return "agonis: meniru · antagonis: memblokir\npenghambat reuptake: menahannya di celah";
      case 'hormones': { const g = M.GLANDS[M.cycle(s, 'hormones', M.GLANDS.length).k]; return `${g.name} → ${g.hormone}
hormon: lambat, menyebar luas, bertahan lama`; }
      case 'brain': { const cut = (page.look.cut || 0) > 0.5, a = cut ? M.INNER[M.cycle(s, 'brainIn', M.INNER.length).k] : M.CORTEX[M.cycle(s, 'brainCx', M.CORTEX.length).k]; return `${a.name}\n${a.does}`; }
      case 'split': { const p = M.splitU(M.U(s, 'split')); return `korpus kalosum ${p.cut ? 'cut' : 'intact'}
${p.cut ? `tidak mengatakan apa-apa; tangan kiri menemukan ${M.WORD}` : `mengatakan “${M.WORD}”`}`; }
      case 'circadian': { const h = M.hourAt(M.U(s, 'circadian')); return `${M.clockStr(h)}
kewaspadaan ${pc(M.alertAt(h))} · melatonin ${pc(M.melAt(h))} (ilustrasi)`; }
      case 'hypno': { const h = M.nightH(M.U(s, 'hypno')), k = M.stageAt(h); return `${Math.floor(h)} jam ${String(Math.floor((h % 1) * 60)).padStart(2, '0')} menit: ${M.EEG[k].name}
${M.EEG[k].wave}`; }
      case 'thresh': { const u = M.U(s, 'thresh'), x = M.threshX(u), w = M.weberW(u); return `intensitas ${x.toFixed(1)}: terdeteksi pada ${Math.round(M.detect(x))}% percobaan
${Math.round(w)} g ditahan: menyadari perubahan sebesar ${M.jnd(w).toFixed(1)} g`; }
      case 'eye': { const nm = M.nmAt(M.U(s, 'eye')); return `${Math.round(nm)} nm   ${M.CONES.map(c => `${c.key} ${pc(M.coneAt(c, nm))}`).join('  ')}
otak membaca rasio dari ketiganya`; }
      case 'cochlea': { const f = M.TONES[M.cycle(s, 'cochlea', M.TONES.length).k]; return `${f.toLocaleString('en-US')} Hz memuncak pada ${pc(M.placeOf(f))} dari jarak apeks ke basis
rentang pendengaran ${M.HEAR[0]}–${M.HEAR[1].toLocaleString('en-US')} Hz`; }
      case 'gate': return M.gateU(M.U(s, 'gate')) < 0.5 ? "gerbang terbuka\nsinyal nyeri mencapai otak" : "serabut sentuhan aktif: gerbang tertutup\nlebih sedikit sinyal nyeri yang lolos";
    }
    return '';
  },
});
