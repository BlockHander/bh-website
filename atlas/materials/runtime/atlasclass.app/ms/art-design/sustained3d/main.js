// Chapter 5: the Sustained Investigation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const kind = p => p.kind === 'work' ? 'work' : p.kind === 'process' ? "dokumentasi proses" : 'detail';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.wallCount(M.U(s, 'wall')); return `${k} daripada ${M.N_IMAGES} imej${k ? `: ${kind(M.PLAN[k - 1])}` : ''}
${Math.round(100 * M.SHARE.si)}% daripada markah portfolio`; }
      case 'fields': { const w = M.fieldsU(M.U(s, 'fields')), [n, max] = M.FIELDS[1]; return `${n.toLowerCase()}: ${Math.round(M.EX_LEN[n] * w)} daripada ${max} aksara
saiz ${M.sizeStr(M.PLAN[M.EX_I])}`; }
      case 'practice': { const a = M.pracAt(M.U(s, 'practice')); return `percubaan ${a.k + 1} daripada ${M.WOB.length}, gelung ${a.coils} daripada ${M.COILS}
goyangan ±${M.WOB[a.k]} mm`; }
      case 'experiment': return `${M.TESTS[M.testAt(s).k].q}
kawalan kekal seperti asal`;
      case 'revise': { const u = M.U(s, 'revise'); return `${M.reviseStep(u)}
jurang kepada keadaan dikehendaki ${Math.round(100 * M.gapOf(u))}%`; }
      case 'path': { const k = M.pathAt(M.U(s, 'path')), p = M.PLAN[k]; return `imej ${k + 1} daripada ${M.N_IMAGES}: ${kind(p)}
saiz ${M.sizeStr(p)}`; }
      case 'writing': { const u = M.U(s, 'writing'); return M.DRAFTS.map((d, j) => `gesaan ${j + 1}: ${M.charsAt(d, u)} daripada ${M.PROMPT_MAX} aksara`).join('\n'); }
      case 'rubric': { const { k, u } = M.rubAt(s); return `${M.ROWS.map(r => `${r.key} ${M.tokenAt(r, k, u).drop > 0.9 ? M.tokenAt(r, k, u).sc : '·'}`).join('  ')}
setiap baris 1–3, dinilai sendiri`; }
      case 'ai': { const k = M.aiAt(s).k; return k < M.STAGES.length ? `AI generatif dalam ${M.STAGES[k]}: dibenarkan
petik; huraikan dalam gesaan` : "AI generatif dalam karya akhir: tidak dibenarkan\nnilai hanya bahagian hasil pelajar"; }
    }
    return '';
  },
});
