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
bergantung pada ${k.uses.map(i => M.ABILITIES[i].toLowerCase()).join(', ')}`; }
      case 'classify': { const k = M.CSKILLS[M.cycle(s, 'classify', M.CSKILLS.length).k]; return `${k.name}\n${M.CONTINUA.map((c, i) => k.at[i] < 0.5 ? c.ends[0] : c.ends[1]).join(' · ')}`; }
      case 'ipm': return "input → persepsi → keputusan → output\nmaklum balas kembali ke input";
      case 'hick': { const n = Math.round(M.hickN(M.U(s, 'hick'))); return `N = ${n}: RT = ${M.HICK.a} + ${M.HICK.b} × ${f(Math.log2(n), 2)} = ${f(M.rt(n), 2)} s
RT mudah ${f(M.rt(1), 2)} s`; }
      case 'memory': return `deria: kurang daripada satu saat · STM: ${M.STM_ITEMS} ± 2 item, 20–30 s
LTM: hampir tidak terhad`;
      case 'stages': { const n = M.SESSIONS * 0.999 * M.smooth(0.04, 0.88, M.U(s, 'stages')); return `${f(n)} sesi: peringkat ${M.STAGES[M.stageOf(n)].name.toLowerCase()}
prestasi ${f(100 * M.perfAt(n))}% daripada maksimum (ilustrasi)`; }
      case 'practice': return `berpusat ${M.total(M.MASSED)} min · teragih ${M.DIST.blocks} × ${M.DIST.work} min
dengan rehat ${M.DIST.rest} min (jumlah ${M.total(M.DIST)} min)`;
      case 'transfer': { const t = M.TRANSFER[M.cycle(s, 'transfer', 3).k]; return `${t.name} transfer\n${t.is}`; }
      case 'feedback': return `KR: ${f(100 * M.PUTT.short)} cm kurang
KP: muka kayu pemukul terbuka ${M.PUTT.face}° semasa hentaman`;
      case 'curves': { const c = M.CURVES[M.cycle(s, 'curves', M.CURVES.length).k]; return `${c.name}\n${c.is}`; }
      case 'selective': return `${M.CUES.filter(c => c.on).length} isyarat relevan lulus
${M.CUES.filter(c => !c.on).length} isyarat tidak relevan ditapis`;
      case 'nideffer': { const n = M.NIDEFFER[M.cycle(s, 'nideffer', 4).k]; return `${n.name}\n${n.ex}`; }
    }
    return '';
  },
});
