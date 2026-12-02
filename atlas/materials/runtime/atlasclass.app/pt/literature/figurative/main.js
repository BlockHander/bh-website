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
      case 'meta': { const m = page.look.sim ? M.META.burns : M.META.s18; return `sujeito principal: ${m.main} · sujeito de comparação: ${m.comp}
${m.traits.filter(t => t[1]).length} traços passam, ${m.traits.filter(t => !t[1]).length} ficam para trás`; }
      case 'lit': return M.litU(M.U(s, 'lit')).swing < 0.5 ? `a leitura: ${M.LIT.literal}` : `a leitura: ${M.LIT.figurative}`;
      case 'conn': return `“${M.CONN.word}”: ${M.connU(M.U(s, 'conn')).filter(w => w > 0.4).length} de ${M.CONN.rings.length} conotações mostradas`;
      case 'fork': return M.forkStep(M.U(s, 'fork'));
      case 'echo': { const p = M.echoU(M.U(s, 'echo')); return `“every”: ${Math.min(p.every, M.N_EVERY)} de ${M.N_EVERY}
palavras com m-: ${Math.min(p.m, M.N_M)} de ${M.N_M}`; }
      case 'senses': return M.SENSES.map(k => `${k} ${M.senseN(k)}`).join(' · ') + `
de ${M.SENSE_LINES.length} versos`;
      case 'pattern': return `imagens de abundância: ${Math.min(Math.floor(M.patternU(M.U(s, 'pattern'))), M.FULL.length)} de ${M.FULL.length}`;
      case 'ctx': return `“${M.CTX.comp}”: o contexto deixa passar
${M.CTX.traits.filter(t => t[1]).map(t => t[0]).join('; ')}`;
      case 'scale': { const w = M.scaleW(M.U(s, 'scale')); return `hipérbole ${(1 + (M.SCALE.up - 1) * w).toFixed(1)}× · atenuação ${(1 + (M.SCALE.down - 1) * w).toFixed(2)}×
do fato simples`; }
      case 'pers': return M.U(s, 'pers') < 0.5 ? "personificação: traços humanos → a Morte" : "o inverso: traços não humanos → Scrooge";
      case 'chain': return M.chainStep(M.U(s, 'chain'));
      case 'allu': { const u = M.U(s, 'allu'); const a = M.ALLU[u < 0.46 ? 0 : 1]; return `“${a.words}” → ${M.SOURCES[a.src]}\n${a.brings.join(', ')}`; }
      case 'sym': { const u = M.U(s, 'sym'), k = M.symN(u); return `capítulo ${Math.floor(M.symCh(u))} de ${M.CHAPTERS}
${k ? `a letra A: ${M.LETTER.slice(0, k).map(l => l.means).join(', ')}` : "a letra A"}`; }
      case 'motif': { const u = M.U(s, 'motif'); return `parágrafo ${Math.round(M.motifP(u)) + 1} de ${M.YGB_PARAS.length}
as fitas: ${M.motifN(u)} de ${M.RIBBONS.length}`; }
      case 's73': return M.S73_IMG.map(c => c.comp.split(':')[0]).join(' → ') + " → eu";
    }
    return '';
  },
});
