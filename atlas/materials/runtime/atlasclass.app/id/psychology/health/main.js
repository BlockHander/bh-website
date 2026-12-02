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
      case 'gas': { const t = M.gasT(M.U(s, 'gas')), p = M.phaseAt(t), r = M.gasR(t); return `${p ? p.name.toLowerCase() : "sebelum stresor"}
resistensi ${r > M.GAS.normal + 0.05 ? 'above' : r < M.GAS.normal - 0.05 ? 'below' : 'at'} normal`; }
      case 'stressors': return M.LIFE.map(i => `${M.SRRS[i].ev.toLowerCase()} ${M.SRRS[i].lcu}`).join(' · ') + `
unit perubahan hidup (Holmes & Rahe, ${M.SRRS_N} peristiwa)`;
      case 'coping': { const u = M.U(s, 'coping'); return `distres ${Math.round(100 * M.distress(u))}% dari puncak
${M.copeU(u).act > 0.5 ? "koping berhasil" : "stresor tiba"}`; }
      case 'strengths': { const n = Math.min(Math.floor(M.strengthCount(M.U(s, 'strengths'))), M.N_STRENGTHS); return `${n} dari ${M.N_STRENGTHS} kekuatan
${M.VIRTUES.length} kebajikan (VIA, 2004)`; }
      case 'bounce': return "keberfungsian setelah peristiwa buruk\nresiliensi · pemulihan · pertumbuhan (ilustrasi)";
      case 'shelf': { const c = M.CATS[M.catAt(s).k]; return `${c.name}\n${M.DSM.ed}, ${M.DSM.year}`; }
      case 'ds': { const st = M.stressAt(M.U(s, 'ds')); return `stres ${f1(st)}   ambang ${M.THRESH}
${M.crossed(st)} dari ${M.DIATH.length} melewatinya (hipotetis)`; }
      case 'synapse': return page.look.ssri ? "serotonin: reuptake terhambat\nia bertahan lebih lama di sinaps" : "dopamin: dilepas, terikat, diserap kembali\nhipotesis dopamin";
      case 'mood': return `bulan ke-${Math.floor(M.moodT(M.U(s, 'mood')))} dari ${M.MOOD.T}
perjalanan ilustrasi`;
      case 'anxiety': { const t = M.anxT(M.U(s, 'anxiety')); return `menit ke-${Math.floor(t)}: lari ${Math.round(M.escape(t))}, bertahan ${Math.round(M.expose(t))}
penilaian hipotetis, 0–100`; }
      case 'clusters': { const p = M.PDS[M.pdAt(s).k]; return `gangguan kepribadian ${p.name}
${M.CLUSTERS[p.c].name}: ${M.CLUSTERS[p.c].kind}`; }
      case 'talk': return `${M.talkStep(M.U(s, 'talk'))}
terapi berpusat pada pribadi (Rogers)`;
      case 'abc': { const p = M.abcU(M.U(s, 'abc')); return p.d < 0.5 ? "A → B irasional → C" : "D: disanggah → B rasional → C baru"; }
      case 'outcome': { const d = M.shiftAt(M.U(s, 'outcome')); return `ukuran efek ${d.toFixed(2)}: lebih baik daripada ${Math.round(100 * M.cdf(d))}% yang tidak diterapi
Smith & Glass ${M.SG.year}: ${M.SG.d}, ${M.SG_PCT}%`; }
    }
    return '';
  },
});
