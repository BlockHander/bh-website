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
      case 'stairs': { const a = M.stairAge(M.U(s, 'stairs')); return `usia ${f0(a)}
tahap: ${M.PIAGET[M.piagetAt(a)].name.toLowerCase()}`; }
      case 'methods': { const p = M.methU(M.U(s, 'methods')); return p.long > 0.02 ? `longitudinal: lahir ${M.METH.born}
diuji ${M.METH.tests.join(', ')}` : `cross-sectional: diuji ${M.METH.year}
usia ${M.METH.ages.join(', ')}`; }
      case 'prenatal': { const w = M.preWeek(M.U(s, 'prenatal')), p = M.PRENATAL[M.preStage(w)]; return `minggu ${f0(w)}: ${p.name.toLowerCase()}
${p.text}`; }
      case 'motor': { const m = M.motorMonth(M.U(s, 'motor')); return `${m.toFixed(1)} bulan
jendela terbuka: ${M.MOTOR.filter(x => x.from <= m).length} dari ${M.MOTOR.length}`; }
      case 'brain': return `usia ${f0(M.brainAge(M.U(s, 'brain')))}
skematis, bukan hasil pengukuran`;
      case 'gender': return "biologi · pembelajaran sosial · skema gender\n→ identitas gender";
      case 'piaget': { const k = Math.min(3, Math.floor(4 * M.smooth(0.04, 0.86, M.U(s, 'piaget')))), p = M.PIAGET[k]; return `${p.name}, ${p.to ? `${p.from}–${p.to}` : `${p.from}+`} tahun
${p.text}`; }
      case 'conserve': { const p = M.consU(M.U(s, 'conserve')); return p.pour < 0.02 ? "dua gelas air yang sama" : p.pour < 0.98 ? 'pouring' : `air yang sama, tingginya ${M.CONS_RATIO}×`; }
      case 'zpd': return "sendiri · dengan bantuan (ZPD) · belum bisa\nscaffolding dikurangi seiring keterampilan bertambah";
      case 'fluid': return `usia ${f0(M.fluidAge(M.U(s, 'fluid')))}
skematis, bukan hasil pengukuran`;
      case 'language': { const m = M.langMonth(M.U(s, 'language')), k = M.langAt(m); return `${f0(m)} months\n${k < 0 ? "mendekut, menangis" : M.LANG[k].name.toLowerCase()}`; }
      case 'eco': return "pekerjaan orang tua (eksosistem)\n→ keluarga (mikrosistem) → anak";
      case 'attach': { const p = M.harlowU(M.U(s, 'attach')), t = p.go * (1 - p.back); return t > 0.5 ? "makan pada induk kawat" : p.fright > 0.3 ? "takut: berpegangan pada induk kain" : "bersama induk kain"; }
      case 'erikson': { const e = M.ERIKSON[M.eriksonAt(s).k]; return `${e.name}\n${e.age}`; }
      case 'pavlov': return M.trialText(M.TRIALS[M.pavAt(s).k]);
      case 'acq': return `${M.acqPhase(M.acqT(M.U(s, 'acq')))}\nillustrative`;
      case 'quad': return "menambah (+) atau menghilangkan (−) stimulus\nperilaku meningkat: penguatan · menurun: hukuman";
      case 'sched': { const t = M.schedT(M.U(s, 'sched')); return `${f0(t)} s · ${Object.entries(M.SCH).map(([k, c]) => `${k} ${f0(c.y(t))}`).join(' · ')}
respons kumulatif (ilustrasi)`; }
      case 'bandura': return M.banU(M.U(s, 'bandura')).walk > 0.5 ? "anak meniru model" : "anak mengamati model";
      case 'latent': { const d = M.latDay(M.U(s, 'latent')); return `hari ${f0(d)} · kesalahan: setiap hari ${M.latRewarded(d).toFixed(1)}, tidak pernah ${M.latNever(d).toFixed(1)}
dari hari ${M.LAT.rewardDay} ${M.latDelayed(d).toFixed(1)} (ilustrasi)`; }
    }
    return '';
  },
});
