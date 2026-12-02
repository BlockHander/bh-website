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
      case 'meta': { const m = page.look.sim ? M.META.burns : M.META.s18; return `main subject: ${m.main} · comparison subject: ${m.comp}\n${m.traits.filter(t => t[1]).length} traits carry over, ${m.traits.filter(t => !t[1]).length} stay behind`; }
      case 'lit': return M.litU(M.U(s, 'lit')).swing < 0.5 ? `the reading: ${M.LIT.literal}` : `the reading: ${M.LIT.figurative}`;
      case 'conn': return `“${M.CONN.word}”: ${M.connU(M.U(s, 'conn')).filter(w => w > 0.4).length} of ${M.CONN.rings.length} connotations shown`;
      case 'fork': return M.forkStep(M.U(s, 'fork'));
      case 'echo': { const p = M.echoU(M.U(s, 'echo')); return `“every”: ${Math.min(p.every, M.N_EVERY)} of ${M.N_EVERY}\nm- words: ${Math.min(p.m, M.N_M)} of ${M.N_M}`; }
      case 'senses': return M.SENSES.map(k => `${k} ${M.senseN(k)}`).join(' · ') + `\nof ${M.SENSE_LINES.length} lines`;
      case 'pattern': return `images of plenty: ${Math.min(Math.floor(M.patternU(M.U(s, 'pattern'))), M.FULL.length)} of ${M.FULL.length}`;
      case 'ctx': return `“${M.CTX.comp}”: the context lets through\n${M.CTX.traits.filter(t => t[1]).map(t => t[0]).join('; ')}`;
      case 'scale': { const w = M.scaleW(M.U(s, 'scale')); return `hyperbole ${(1 + (M.SCALE.up - 1) * w).toFixed(1)}× · understatement ${(1 + (M.SCALE.down - 1) * w).toFixed(2)}×\nof the plain fact`; }
      case 'pers': return M.U(s, 'pers') < 0.5 ? 'personification: human traits → Death' : 'the reverse: nonhuman traits → Scrooge';
      case 'chain': return M.chainStep(M.U(s, 'chain'));
      case 'allu': { const u = M.U(s, 'allu'); const a = M.ALLU[u < 0.46 ? 0 : 1]; return `“${a.words}” → ${M.SOURCES[a.src]}\n${a.brings.join(', ')}`; }
      case 'sym': { const u = M.U(s, 'sym'), k = M.symN(u); return `chapter ${Math.floor(M.symCh(u))} of ${M.CHAPTERS}\n${k ? `the A: ${M.LETTER.slice(0, k).map(l => l.means).join(', ')}` : 'the A'}`; }
      case 'motif': { const u = M.U(s, 'motif'); return `paragraph ${Math.round(M.motifP(u)) + 1} of ${M.YGB_PARAS.length}\nthe ribbons: ${M.motifN(u)} of ${M.RIBBONS.length}`; }
      case 's73': return M.S73_IMG.map(c => c.comp.split(':')[0]).join(' → ') + ' → me';
    }
    return '';
  },
});
