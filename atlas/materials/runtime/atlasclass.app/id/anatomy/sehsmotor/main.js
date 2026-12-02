// Chapter 13: motor learning, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f;
startBook({
  no: 13, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ability': { const k = M.SKILLS[M.cycle(s, 'ability', M.SKILLS.length).k]; return `${k.name}
bertumpu pada ${k.uses.map(i => M.ABILITIES[i].toLowerCase()).join(', ')}`; }
      case 'classify': { const k = M.CSKILLS[M.cycle(s, 'classify', M.CSKILLS.length).k]; return `${k.name}\n${M.CONTINUA.map((c, i) => k.at[i] < 0.5 ? c.ends[0] : c.ends[1]).join(' · ')}`; }
      case 'ipm': return "masukan → persepsi → keputusan → keluaran\numpan balik kembali ke masukan";
      case 'hick': { const n = Math.round(M.hickN(M.U(s, 'hick'))); return `N = ${n}: RT = ${M.HICK.a} + ${M.HICK.b} × ${f(Math.log2(n), 2)} = ${f(M.rt(n), 2)} s
RT sederhana ${f(M.rt(1), 2)} s`; }
      case 'memory': return `sensorik: kurang dari satu detik · STM: ${M.STM_ITEMS} ± 2 butir, 20–30 s
LTM: praktis tak terbatas`;
      case 'stages': { const n = M.SESSIONS * 0.999 * M.smooth(0.04, 0.88, M.U(s, 'stages')); return `${f(n)} sesi: tahap ${M.STAGES[M.stageOf(n)].name.toLowerCase()}
kinerja ${f(100 * M.perfAt(n))}% dari maksimum (ilustrasi)`; }
      case 'practice': return `massal ${M.total(M.MASSED)} menit · terdistribusi ${M.DIST.blocks} × ${M.DIST.work} menit
dengan istirahat ${M.DIST.rest} menit (total ${M.total(M.DIST)} menit)`;
      case 'transfer': { const t = M.TRANSFER[M.cycle(s, 'transfer', 3).k]; return `${t.name} transfer\n${t.is}`; }
      case 'feedback': return `KR: kurang ${f(100 * M.PUTT.short)} cm
KP: muka tongkat terbuka ${M.PUTT.face}° saat kontak`;
      case 'curves': { const c = M.CURVES[M.cycle(s, 'curves', M.CURVES.length).k]; return `${c.name}\n${c.is}`; }
      case 'selective': return `${M.CUES.filter(c => c.on).length} isyarat relevan lolos
${M.CUES.filter(c => !c.on).length} isyarat tidak relevan disaring`;
      case 'nideffer': { const n = M.NIDEFFER[M.cycle(s, 'nideffer', 4).k]; return `${n.name}\n${n.ex}`; }
    }
    return '';
  },
});
