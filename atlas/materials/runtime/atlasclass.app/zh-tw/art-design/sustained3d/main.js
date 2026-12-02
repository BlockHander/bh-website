// Chapter 5: the Sustained Investigation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const kind = p => p.kind === 'work' ? 'work' : p.kind === 'process' ? "過程記錄" : 'detail';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.wallCount(M.U(s, 'wall')); return `${M.N_IMAGES} 張中的 ${k} 張圖像${k ? `: ${kind(M.PLAN[k - 1])}` : ''}
佔作品集分數的 ${Math.round(100 * M.SHARE.si)}%`; }
      case 'fields': { const w = M.fieldsU(M.U(s, 'fields')), [n, max] = M.FIELDS[1]; return `${n.toLowerCase()}：${max} 個字元中的 ${Math.round(M.EX_LEN[n] * w)} 個
尺寸 ${M.sizeStr(M.PLAN[M.EX_I])}`; }
      case 'practice': { const a = M.pracAt(M.U(s, 'practice')); return `第 ${a.k + 1} 次，共 ${M.WOB.length} 次，第 ${a.coils} 條盤條，共 ${M.COILS} 條
晃動 ±${M.WOB[a.k]} mm`; }
      case 'experiment': return `${M.TESTS[M.testAt(s).k].q}
對照保持原樣`;
      case 'revise': { const u = M.U(s, 'revise'); return `${M.reviseStep(u)}
與想要的狀態差距 ${Math.round(100 * M.gapOf(u))}%`; }
      case 'path': { const k = M.pathAt(M.U(s, 'path')), p = M.PLAN[k]; return `第 ${k + 1} 張圖像，共 ${M.N_IMAGES} 張：${kind(p)}
尺寸 ${M.sizeStr(p)}`; }
      case 'writing': { const u = M.U(s, 'writing'); return M.DRAFTS.map((d, j) => `提示 ${j + 1}：${M.PROMPT_MAX} 個字元中的 ${M.charsAt(d, u)} 個`).join('\n'); }
      case 'rubric': { const { k, u } = M.rubAt(s); return `${M.ROWS.map(r => `${r.key} ${M.tokenAt(r, k, u).drop > 0.9 ? M.tokenAt(r, k, u).sc : '·'}`).join('  ')}
每一列 1–3 分，各自計分`; }
      case 'ai': { const k = M.aiAt(s).k; return k < M.STAGES.length ? `${M.STAGES[k]}中的生成式 AI：允許
要標明出處；在提示中描述` : "最終作品中的生成式 AI：不允許\n只對學生自己創作的部分計分"; }
    }
    return '';
  },
});
