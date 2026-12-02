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
      case 'meta': { const m = page.look.sim ? M.META.burns : M.META.s18; return `tema principal: ${m.main} · tema de comparación: ${m.comp}
${m.traits.filter(t => t[1]).length} rasgos pasan, ${m.traits.filter(t => !t[1]).length} se quedan`; }
      case 'lit': return M.litU(M.U(s, 'lit')).swing < 0.5 ? `la lectura: ${M.LIT.literal}` : `la lectura: ${M.LIT.figurative}`;
      case 'conn': return `“${M.CONN.word}”: ${M.connU(M.U(s, 'conn')).filter(w => w > 0.4).length} de ${M.CONN.rings.length} connotaciones mostradas`;
      case 'fork': return M.forkStep(M.U(s, 'fork'));
      case 'echo': { const p = M.echoU(M.U(s, 'echo')); return `“every”: ${Math.min(p.every, M.N_EVERY)} de ${M.N_EVERY}
palabras con m-: ${Math.min(p.m, M.N_M)} de ${M.N_M}`; }
      case 'senses': return M.SENSES.map(k => `${k} ${M.senseN(k)}`).join(' · ') + `
de ${M.SENSE_LINES.length} versos`;
      case 'pattern': return `imágenes de abundancia: ${Math.min(Math.floor(M.patternU(M.U(s, 'pattern'))), M.FULL.length)} de ${M.FULL.length}`;
      case 'ctx': return `“${M.CTX.comp}”: el contexto deja pasar
${M.CTX.traits.filter(t => t[1]).map(t => t[0]).join('; ')}`;
      case 'scale': { const w = M.scaleW(M.U(s, 'scale')); return `hipérbole ${(1 + (M.SCALE.up - 1) * w).toFixed(1)}× · atenuación ${(1 + (M.SCALE.down - 1) * w).toFixed(2)}×
del hecho llano`; }
      case 'pers': return M.U(s, 'pers') < 0.5 ? "personificación: rasgos humanos → la Muerte" : "lo inverso: rasgos no humanos → Scrooge";
      case 'chain': return M.chainStep(M.U(s, 'chain'));
      case 'allu': { const u = M.U(s, 'allu'); const a = M.ALLU[u < 0.46 ? 0 : 1]; return `“${a.words}” → ${M.SOURCES[a.src]}\n${a.brings.join(', ')}`; }
      case 'sym': { const u = M.U(s, 'sym'), k = M.symN(u); return `capítulo ${Math.floor(M.symCh(u))} de ${M.CHAPTERS}
${k ? `la A: ${M.LETTER.slice(0, k).map(l => l.means).join(', ')}` : "la A"}`; }
      case 'motif': { const u = M.U(s, 'motif'); return `párrafo ${Math.round(M.motifP(u)) + 1} de ${M.YGB_PARAS.length}
las cintas: ${M.motifN(u)} de ${M.RIBBONS.length}`; }
      case 's73': return M.S73_IMG.map(c => c.comp.split(':')[0]).join(' → ') + " → me";
    }
    return '';
  },
});
