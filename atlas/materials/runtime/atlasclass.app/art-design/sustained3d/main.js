// Chapter 5: the Sustained Investigation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const kind = p => p.kind === 'work' ? 'work' : p.kind === 'process' ? 'process documentation' : 'detail';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.wallCount(M.U(s, 'wall')); return `${k} of ${M.N_IMAGES} images${k ? `: ${kind(M.PLAN[k - 1])}` : ''}\n${Math.round(100 * M.SHARE.si)}% of the portfolio score`; }
      case 'fields': { const w = M.fieldsU(M.U(s, 'fields')), [n, max] = M.FIELDS[1]; return `${n.toLowerCase()}: ${Math.round(M.EX_LEN[n] * w)} of ${max} characters\nsize ${M.sizeStr(M.PLAN[M.EX_I])}`; }
      case 'practice': { const a = M.pracAt(M.U(s, 'practice')); return `attempt ${a.k + 1} of ${M.WOB.length}, coil ${a.coils} of ${M.COILS}\nwobble ±${M.WOB[a.k]} mm`; }
      case 'experiment': return `${M.TESTS[M.testAt(s).k].q}\nthe control stays as it was`;
      case 'revise': { const u = M.U(s, 'revise'); return `${M.reviseStep(u)}\ngap to the desired state ${Math.round(100 * M.gapOf(u))}%`; }
      case 'path': { const k = M.pathAt(M.U(s, 'path')), p = M.PLAN[k]; return `image ${k + 1} of ${M.N_IMAGES}: ${kind(p)}\nsize ${M.sizeStr(p)}`; }
      case 'writing': { const u = M.U(s, 'writing'); return M.DRAFTS.map((d, j) => `prompt ${j + 1}: ${M.charsAt(d, u)} of ${M.PROMPT_MAX} characters`).join('\n'); }
      case 'rubric': { const { k, u } = M.rubAt(s); return `${M.ROWS.map(r => `${r.key} ${M.tokenAt(r, k, u).drop > 0.9 ? M.tokenAt(r, k, u).sc : '·'}`).join('  ')}\neach row 1–3, scored on its own`; }
      case 'ai': { const k = M.aiAt(s).k; return k < M.STAGES.length ? `generative AI in ${M.STAGES[k]}: allowed\ncite it; describe it in the prompts` : 'generative AI in final work: not allowed\nscore only student-authored portions'; }
    }
    return '';
  },
});
