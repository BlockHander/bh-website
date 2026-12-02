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
      case 'meta': { const m = page.look.sim ? M.META.burns : M.META.s18; return `主題:${m.main} · 比較対象:${m.comp}
${m.traits.filter(t => t[1]).length}個の特徴が移り、${m.traits.filter(t => !t[1]).length}個は残る`; }
      case 'lit': return M.litU(M.U(s, 'lit')).swing < 0.5 ? `読み:${M.LIT.literal}` : `読み:${M.LIT.figurative}`;
      case 'conn': return `“${M.CONN.word}”:${M.CONN.rings.length}個の含意のうち${M.connU(M.U(s, 'conn')).filter(w => w > 0.4).length}個を表示`;
      case 'fork': return M.forkStep(M.U(s, 'fork'));
      case 'echo': { const p = M.echoU(M.U(s, 'echo')); return `“every”:${M.N_EVERY}個中${Math.min(p.every, M.N_EVERY)}個
m- で始まる語:${M.N_M}個中${Math.min(p.m, M.N_M)}個`; }
      case 'senses': return M.SENSES.map(k => `${k} ${M.senseN(k)}`).join(' · ') + `
${M.SENSE_LINES.length}行中`;
      case 'pattern': return `豊かさのイメージ:${M.FULL.length}個中${Math.min(Math.floor(M.patternU(M.U(s, 'pattern'))), M.FULL.length)}個`;
      case 'ctx': return `“${M.CTX.comp}”:文脈が通すもの
${M.CTX.traits.filter(t => t[1]).map(t => t[0]).join('; ')}`;
      case 'scale': { const w = M.scaleW(M.U(s, 'scale')); return `誇張 ${(1 + (M.SCALE.up - 1) * w).toFixed(1)}× · 控えめな表現 ${(1 + (M.SCALE.down - 1) * w).toFixed(2)}×
事実に対して`; }
      case 'pers': return M.U(s, 'pers') < 0.5 ? "擬人化:人の特徴 → Death" : "その逆:人でないものの特徴 → Scrooge";
      case 'chain': return M.chainStep(M.U(s, 'chain'));
      case 'allu': { const u = M.U(s, 'allu'); const a = M.ALLU[u < 0.46 ? 0 : 1]; return `“${a.words}” → ${M.SOURCES[a.src]}\n${a.brings.join(', ')}`; }
      case 'sym': { const u = M.U(s, 'sym'), k = M.symN(u); return `第${Math.floor(M.symCh(u))}章/${M.CHAPTERS}章
${k ? `the A:${M.LETTER.slice(0, k).map(l => l.means).join(', ')}` : "the A"}`; }
      case 'motif': { const u = M.U(s, 'motif'); return `${M.YGB_PARAS.length}段落中${Math.round(M.motifP(u)) + 1}段落目
リボン:${M.RIBBONS.length}個中${M.motifN(u)}個`; }
      case 's73': return M.S73_IMG.map(c => c.comp.split(':')[0]).join(' → ') + " → me";
    }
    return '';
  },
});
