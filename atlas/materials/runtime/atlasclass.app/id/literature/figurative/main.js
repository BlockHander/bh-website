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
      case 'meta': { const m = page.look.sim ? M.META.burns : M.META.s18; return `subjek utama: ${m.main} · subjek pembanding: ${m.comp}
${m.traits.filter(t => t[1]).length} sifat berpindah, ${m.traits.filter(t => !t[1]).length} tertinggal`; }
      case 'lit': return M.litU(M.U(s, 'lit')).swing < 0.5 ? `pembacaannya: ${M.LIT.literal}` : `pembacaannya: ${M.LIT.figurative}`;
      case 'conn': return `“${M.CONN.word}”: ${M.connU(M.U(s, 'conn')).filter(w => w > 0.4).length} dari ${M.CONN.rings.length} konotasi ditampilkan`;
      case 'fork': return M.forkStep(M.U(s, 'fork'));
      case 'echo': { const p = M.echoU(M.U(s, 'echo')); return `“every”: ${Math.min(p.every, M.N_EVERY)} dari ${M.N_EVERY}
kata berawalan m-: ${Math.min(p.m, M.N_M)} dari ${M.N_M}`; }
      case 'senses': return M.SENSES.map(k => `${k} ${M.senseN(k)}`).join(' · ') + `
dari ${M.SENSE_LINES.length} baris`;
      case 'pattern': return `citraan kelimpahan: ${Math.min(Math.floor(M.patternU(M.U(s, 'pattern'))), M.FULL.length)} dari ${M.FULL.length}`;
      case 'ctx': return `“${M.CTX.comp}”: konteks meloloskan
${M.CTX.traits.filter(t => t[1]).map(t => t[0]).join('; ')}`;
      case 'scale': { const w = M.scaleW(M.U(s, 'scale')); return `hiperbola ${(1 + (M.SCALE.up - 1) * w).toFixed(1)}× · understatement ${(1 + (M.SCALE.down - 1) * w).toFixed(2)}×
dari fakta apa adanya`; }
      case 'pers': return M.U(s, 'pers') < 0.5 ? "personifikasi: sifat manusia → Death" : "sebaliknya: sifat bukan manusia → Scrooge";
      case 'chain': return M.chainStep(M.U(s, 'chain'));
      case 'allu': { const u = M.U(s, 'allu'); const a = M.ALLU[u < 0.46 ? 0 : 1]; return `“${a.words}” → ${M.SOURCES[a.src]}\n${a.brings.join(', ')}`; }
      case 'sym': { const u = M.U(s, 'sym'), k = M.symN(u); return `bab ${Math.floor(M.symCh(u))} dari ${M.CHAPTERS}
${k ? `huruf A: ${M.LETTER.slice(0, k).map(l => l.means).join(', ')}` : "huruf A"}`; }
      case 'motif': { const u = M.U(s, 'motif'); return `paragraf ${Math.round(M.motifP(u)) + 1} dari ${M.YGB_PARAS.length}
pita: ${M.motifN(u)} dari ${M.RIBBONS.length}`; }
      case 's73': return M.S73_IMG.map(c => c.comp.split(':')[0]).join(' → ') + " → me";
    }
    return '';
  },
});
