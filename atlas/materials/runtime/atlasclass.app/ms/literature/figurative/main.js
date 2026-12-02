// Chapter 5: figurative language, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['sim'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'meta': { const m = page.look.sim ? M.META.burns : M.META.s18; return `subjek utama: ${m.main} · subjek perbandingan: ${m.comp}
${m.traits.filter(t => t[1]).length} sifat berpindah, ${m.traits.filter(t => !t[1]).length} tinggal`; }
      case 'lit': return M.litU(M.U(s, 'lit')).swing < 0.5 ? `bacaan: ${M.LIT.literal}` : `bacaan: ${M.LIT.figurative}`;
      case 'conn': return `“${M.CONN.word}”: ${M.connU(M.U(s, 'conn')).filter(w => w > 0.4).length} daripada ${M.CONN.rings.length} konotasi ditunjukkan`;
      case 'fork': return M.forkStep(M.U(s, 'fork'));
      case 'echo': { const p = M.echoU(M.U(s, 'echo')); return `“every”: ${Math.min(p.every, M.N_EVERY)} daripada ${M.N_EVERY}
perkataan m-: ${Math.min(p.m, M.N_M)} daripada ${M.N_M}`; }
      case 'senses': return M.SENSES.map(k => `${k} ${M.senseN(k)}`).join(' · ') + `
daripada ${M.SENSE_LINES.length} baris`;
      case 'pattern': return `imej kelimpahan: ${Math.min(Math.floor(M.patternU(M.U(s, 'pattern'))), M.FULL.length)} daripada ${M.FULL.length}`;
      case 'ctx': return `“${M.CTX.comp}”: konteks membenarkan
${M.CTX.traits.filter(t => t[1]).map(t => t[0]).join('; ')} melalui`;
      case 'scale': { const w = M.scaleW(M.U(s, 'scale')); return `hiperbola ${(1 + (M.SCALE.up - 1) * w).toFixed(1)}× · litotes ${(1 + (M.SCALE.down - 1) * w).toFixed(2)}×
daripada fakta biasa`; }
      case 'pers': return M.U(s, 'pers') < 0.5 ? "personifikasi: sifat manusia → Death" : "sebaliknya: sifat bukan manusia → Scrooge";
      case 'chain': return M.chainStep(M.U(s, 'chain'));
      case 'allu': { const u = M.U(s, 'allu'); const a = M.ALLU[u < 0.46 ? 0 : 1]; return `“${a.words}” → ${M.SOURCES[a.src]}\n${a.brings.join(', ')}`; }
      case 'sym': { const u = M.U(s, 'sym'), k = M.symN(u); return `bab ${Math.floor(M.symCh(u))} daripada ${M.CHAPTERS}
${k ? `huruf A: ${M.LETTER.slice(0, k).map(l => l.means).join(', ')}` : "huruf A"}`; }
      case 'motif': { const u = M.U(s, 'motif'); return `perenggan ${Math.round(M.motifP(u)) + 1} daripada ${M.YGB_PARAS.length}
reben: ${M.motifN(u)} daripada ${M.RIBBONS.length}`; }
      case 's73': return M.S73_IMG.map(c => c.comp.split(':')[0]).join(' → ') + " → me";
    }
    return '';
  },
});
