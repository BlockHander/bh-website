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
      case 'gas': { const t = M.gasT(M.U(s, 'gas')), p = M.phaseAt(t), r = M.gasR(t); return `${p ? p.name.toLowerCase() : "sebelum penyebab tekanan"}
daya tahan ${r > M.GAS.normal + 0.05 ? 'above' : r < M.GAS.normal - 0.05 ? 'below' : 'at'} normal`; }
      case 'stressors': return M.LIFE.map(i => `${M.SRRS[i].ev.toLowerCase()} ${M.SRRS[i].lcu}`).join(' · ') + `
unit perubahan hidup (Holmes & Rahe, ${M.SRRS_N} peristiwa)`;
      case 'coping': { const u = M.U(s, 'coping'); return `distres ${Math.round(100 * M.distress(u))}% daripada kemuncak
${M.copeU(u).act > 0.5 ? "daya tindak berkesan" : "penyebab tekanan tiba"}`; }
      case 'strengths': { const n = Math.min(Math.floor(M.strengthCount(M.U(s, 'strengths'))), M.N_STRENGTHS); return `${n} daripada ${M.N_STRENGTHS} kekuatan
${M.VIRTUES.length} kebajikan (VIA, 2004)`; }
      case 'bounce': return "fungsi selepas peristiwa buruk\ndaya lenting · pemulihan · pertumbuhan (ilustrasi)";
      case 'shelf': { const c = M.CATS[M.catAt(s).k]; return `${c.name}\n${M.DSM.ed}, ${M.DSM.year}`; }
      case 'ds': { const st = M.stressAt(M.U(s, 'ds')); return `tekanan ${f1(st)}   ambang ${M.THRESH}
${M.crossed(st)} daripada ${M.DIATH.length} melepasinya (hipotesis)`; }
      case 'synapse': return page.look.ssri ? "serotonin: ambilan semula disekat\nia kekal lebih lama dalam sinaps" : "dopamin: dibebaskan, terikat, diambil semula\nhipotesis dopamin";
      case 'mood': return `bulan ${Math.floor(M.moodT(M.U(s, 'mood')))} daripada ${M.MOOD.T}
perjalanan ilustrasi`;
      case 'anxiety': { const t = M.anxT(M.U(s, 'anxiety')); return `minit ${Math.floor(t)}: melarikan diri ${Math.round(M.escape(t))}, kekal ${Math.round(M.expose(t))}
penilaian hipotesis, 0–100`; }
      case 'clusters': { const p = M.PDS[M.pdAt(s).k]; return `Gangguan personaliti ${p.name}
${M.CLUSTERS[p.c].name}: ${M.CLUSTERS[p.c].kind}`; }
      case 'talk': return `${M.talkStep(M.U(s, 'talk'))}
terapi berpusatkan orang (Rogers)`;
      case 'abc': { const p = M.abcU(M.U(s, 'abc')); return p.d < 0.5 ? "A → B tidak rasional → C" : "D: dipertikaikan → B rasional → C baharu"; }
      case 'outcome': { const d = M.shiftAt(M.U(s, 'outcome')); return `saiz kesan ${d.toFixed(2)}: lebih baik daripada ${Math.round(100 * M.cdf(d))}% yang tidak dirawat
Smith & Glass ${M.SG.year}: ${M.SG.d}, ${M.SG_PCT}%`; }
    }
    return '';
  },
});
