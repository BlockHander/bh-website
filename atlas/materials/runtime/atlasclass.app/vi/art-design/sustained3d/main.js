// Chapter 5: the Sustained Investigation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const kind = p => p.kind === 'work' ? 'work' : p.kind === 'process' ? "tư liệu quy trình" : 'detail';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.wallCount(M.U(s, 'wall')); return `${k} trên ${M.N_IMAGES} hình ảnh${k ? `: ${kind(M.PLAN[k - 1])}` : ''}
${Math.round(100 * M.SHARE.si)}% điểm hồ sơ`; }
      case 'fields': { const w = M.fieldsU(M.U(s, 'fields')), [n, max] = M.FIELDS[1]; return `${n.toLowerCase()}: ${Math.round(M.EX_LEN[n] * w)} trên ${max} ký tự
kích thước ${M.sizeStr(M.PLAN[M.EX_I])}`; }
      case 'practice': { const a = M.pracAt(M.U(s, 'practice')); return `lần thử ${a.k + 1} trên ${M.WOB.length}, cuộn ${a.coils} trên ${M.COILS}
độ lệch ±${M.WOB[a.k]} mm`; }
      case 'experiment': return `${M.TESTS[M.testAt(s).k].q}
mẫu đối chứng giữ nguyên như cũ`;
      case 'revise': { const u = M.U(s, 'revise'); return `${M.reviseStep(u)}
khoảng cách đến trạng thái mong muốn ${Math.round(100 * M.gapOf(u))}%`; }
      case 'path': { const k = M.pathAt(M.U(s, 'path')), p = M.PLAN[k]; return `hình ảnh ${k + 1} trên ${M.N_IMAGES}: ${kind(p)}
kích thước ${M.sizeStr(p)}`; }
      case 'writing': { const u = M.U(s, 'writing'); return M.DRAFTS.map((d, j) => `đề bài ${j + 1}: ${M.charsAt(d, u)} trên ${M.PROMPT_MAX} ký tự`).join('\n'); }
      case 'rubric': { const { k, u } = M.rubAt(s); return `${M.ROWS.map(r => `${r.key} ${M.tokenAt(r, k, u).drop > 0.9 ? M.tokenAt(r, k, u).sc : '·'}`).join('  ')}
mỗi hàng từ 1–3, chấm riêng`; }
      case 'ai': { const k = M.aiAt(s).k; return k < M.STAGES.length ? `AI tạo sinh trong ${M.STAGES[k]}: được phép
ghi nguồn; mô tả trong các đề bài` : "AI tạo sinh trong tác phẩm cuối cùng: không được phép\nchỉ chấm các phần do học sinh tự làm"; }
    }
    return '';
  },
});
