// Chapter 3: development and learning, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f0 = x => `${Math.floor(x)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stairs': { const a = M.stairAge(M.U(s, 'stairs')); return `umur ${f0(a)}
peringkat: ${M.PIAGET[M.piagetAt(a)].name.toLowerCase()}`; }
      case 'methods': { const p = M.methU(M.U(s, 'methods')); return p.long > 0.02 ? `membujur: lahir ${M.METH.born}
diuji ${M.METH.tests.join(', ')}` : `keratan rentas: diuji ${M.METH.year}
umur ${M.METH.ages.join(', ')}`; }
      case 'prenatal': { const w = M.preWeek(M.U(s, 'prenatal')), p = M.PRENATAL[M.preStage(w)]; return `minggu ${f0(w)}: ${p.name.toLowerCase()}
${p.text}`; }
      case 'motor': { const m = M.motorMonth(M.U(s, 'motor')); return `${m.toFixed(1)} bulan
tetingkap dibuka: ${M.MOTOR.filter(x => x.from <= m).length} daripada ${M.MOTOR.length}`; }
      case 'brain': return `umur ${f0(M.brainAge(M.U(s, 'brain')))}
skematik, tidak diukur`;
      case 'gender': return "biologi · pembelajaran sosial · skema gender\n→ identiti gender";
      case 'piaget': { const k = Math.min(3, Math.floor(4 * M.smooth(0.04, 0.86, M.U(s, 'piaget')))), p = M.PIAGET[k]; return `${p.name}, ${p.to ? `${p.from}–${p.to}` : `${p.from}+`} tahun
${p.text}`; }
      case 'conserve': { const p = M.consU(M.U(s, 'conserve')); return p.pour < 0.02 ? "dua gelas air yang sama" : p.pour < 0.98 ? 'pouring' : `air yang sama, ${M.CONS_RATIO}× lebih tinggi`; }
      case 'zpd': return "sendiri · dengan bantuan (ZPD) · belum lagi\nperancah diturunkan apabila kemahiran meningkat";
      case 'fluid': return `umur ${f0(M.fluidAge(M.U(s, 'fluid')))}
skematik, tidak diukur`;
      case 'language': { const m = M.langMonth(M.U(s, 'language')), k = M.langAt(m); return `${f0(m)} months\n${k < 0 ? "bunyi 'ooh', menangis" : M.LANG[k].name.toLowerCase()}`; }
      case 'eco': return "pekerjaan ibu bapa (eksosistem)\n→ keluarga (mikrosistem) → kanak-kanak";
      case 'attach': { const p = M.harlowU(M.U(s, 'attach')), t = p.go * (1 - p.back); return t > 0.5 ? "menyusu pada ibu dawai" : p.fright > 0.3 ? "takut: memeluk erat ibu kain" : "bersama ibu kain"; }
      case 'erikson': { const e = M.ERIKSON[M.eriksonAt(s).k]; return `${e.name}\n${e.age}`; }
      case 'pavlov': return M.trialText(M.TRIALS[M.pavAt(s).k]);
      case 'acq': return `${M.acqPhase(M.acqT(M.U(s, 'acq')))}\nillustrative`;
      case 'quad': return "tambah (+) atau buang (−) satu rangsangan\ntingkah laku meningkat: peneguhan · menurun: hukuman";
      case 'sched': { const t = M.schedT(M.U(s, 'sched')); return `${f0(t)} s · ${Object.entries(M.SCH).map(([k, c]) => `${k} ${f0(c.y(t))}`).join(' · ')}
tindak balas longgokan (ilustrasi)`; }
      case 'bandura': return M.banU(M.U(s, 'bandura')).walk > 0.5 ? "kanak-kanak itu meniru model" : "kanak-kanak itu memerhati model";
      case 'latent': { const d = M.latDay(M.U(s, 'latent')); return `hari ${f0(d)} · ralat: setiap hari ${M.latRewarded(d).toFixed(1)}, tidak pernah ${M.latNever(d).toFixed(1)}
dari hari ${M.LAT.rewardDay} ${M.latDelayed(d).toFixed(1)} (ilustrasi)`; }
    }
    return '';
  },
});
