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
      case 'meta': { const m = page.look.sim ? M.META.burns : M.META.s18; return `주된 대상: ${m.main} · 비교 대상: ${m.comp}
${m.traits.filter(t => t[1]).length}개의 특성이 건너가고, ${m.traits.filter(t => !t[1]).length}개는 남는다`; }
      case 'lit': return M.litU(M.U(s, 'lit')).swing < 0.5 ? `독해: ${M.LIT.literal}` : `독해: ${M.LIT.figurative}`;
      case 'conn': return `“${M.CONN.word}”: 연상 ${M.CONN.rings.length}개 중 ${M.connU(M.U(s, 'conn')).filter(w => w > 0.4).length}개 표시`;
      case 'fork': return M.forkStep(M.U(s, 'fork'));
      case 'echo': { const p = M.echoU(M.U(s, 'echo')); return `“every”: ${M.N_EVERY}개 중 ${Math.min(p.every, M.N_EVERY)}개
m- 단어: ${M.N_M}개 중 ${Math.min(p.m, M.N_M)}개`; }
      case 'senses': return M.SENSES.map(k => `${k} ${M.senseN(k)}`).join(' · ') + `
${M.SENSE_LINES.length}개 행 중`;
      case 'pattern': return `풍요의 이미지: ${M.FULL.length}개 중 ${Math.min(Math.floor(M.patternU(M.U(s, 'pattern'))), M.FULL.length)}개`;
      case 'ctx': return `“${M.CTX.comp}”: 문맥이 통과시키는 것
${M.CTX.traits.filter(t => t[1]).map(t => t[0]).join('; ')}`;
      case 'scale': { const w = M.scaleW(M.U(s, 'scale')); return `과장 ${(1 + (M.SCALE.up - 1) * w).toFixed(1)}× · 절제된 표현 ${(1 + (M.SCALE.down - 1) * w).toFixed(2)}×
있는 그대로의 사실 대비`; }
      case 'pers': return M.U(s, 'pers') < 0.5 ? "의인화: 사람의 특성 → Death" : "그 반대: 사람이 아닌 것의 특성 → Scrooge";
      case 'chain': return M.chainStep(M.U(s, 'chain'));
      case 'allu': { const u = M.U(s, 'allu'); const a = M.ALLU[u < 0.46 ? 0 : 1]; return `“${a.words}” → ${M.SOURCES[a.src]}\n${a.brings.join(', ')}`; }
      case 'sym': { const u = M.U(s, 'sym'), k = M.symN(u); return `${M.CHAPTERS}장 중 ${Math.floor(M.symCh(u))}장
${k ? `the A: ${M.LETTER.slice(0, k).map(l => l.means).join(', ')}` : "the A"}`; }
      case 'motif': { const u = M.U(s, 'motif'); return `${M.YGB_PARAS.length}개 단락 중 ${Math.round(M.motifP(u)) + 1}번째
리본: ${M.RIBBONS.length}개 중 ${M.motifN(u)}개`; }
      case 's73': return M.S73_IMG.map(c => c.comp.split(':')[0]).join(' → ') + " → me";
    }
    return '';
  },
});
