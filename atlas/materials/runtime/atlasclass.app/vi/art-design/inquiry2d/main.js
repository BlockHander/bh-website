// Chapter 6: the sustained investigation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const rule = (s, row) => { const c = M.cycle(s, `row${row}`, M.CASES[row].length), x = M.CASES[row][c.k], n = M.stopAt(x.ans); return `${x.ans.slice(0, n + 1).map(a => a ? 'yes' : 'no').join(' → ')}
hàng ${row}: điểm ${M.score(row, x.ans)}`; };

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['tags'], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.wallShown(M.U(s, 'wall')); return k ? `hình ảnh ${k} / ${M.SI.images}: ${M.WALL[k - 1].kind}
${M.SI.share}% số điểm` : `${M.SI.images} hình ảnh
${M.SI.share}% số điểm`; }
      case 'sort': { const st = M.STATEMENTS[M.cycle(s, 'sort', M.STATEMENTS.length).k]; return `${st.inquiry ? 'inquiry' : "chủ đề hoặc đề tài: hàng A cho 1 điểm"}\n${st.why}`; }
      case 'qtree': { const i = Math.min(Math.floor(M.U(s, 'qtree') / 0.3), M.QUESTS.length - 1); return `phiên bản ${i + 1} của cuộc tìm tòi (${M.QUESTS[i].when})
giả định`; }
      case 'thumbs': return `${M.THUMBS} khả năng · ${M.RANKED.length} được xếp hạng · 1 được theo đuổi
giả định`;
      case 'select': return `${M.MATERIAL.name}
chất liệu → câu hỏi về quy trình và ý tưởng`;
      case 'per': return `${M.perPhase(M.U(s, 'per'))}
mỗi lần một biến số`;
      case 'doc': return `ảnh quá trình và ảnh chi tiết: kích thước không áp dụng
tác phẩm hoàn chỉnh: ${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in`;
      case 'mpi': { const k = M.mpiAt(M.U(s, 'mpi')).k; return `hàng C: ${k + 1}
${M.MPI_STATES[k]}`; }
      case 'rowA': return rule(s, 'A');
      case 'rowB': return rule(s, 'B');
      case 'rowCD': return `${rule(s, 'C').split('\n')[1]} · ${rule(s, 'D').split('\n')[1]}
chỉ xét bằng chứng thị giác`;
      case 'weights': { const p = M.PORTFOLIOS[M.cycle(s, 'weights', M.PORTFOLIOS.length).k]; return `${M.ROWS.map(r => `${r} ${p.s[r]}`).join('  ')}\nweights ${M.ROWS.map(r => `${M.WEIGHT[r]}%`).join(' · ')}`; }
      case 'write': return `đề bài: mỗi đề ${M.SI.prompt} ký tự
mỗi hình ảnh: ${M.FIELDS.filter(f => f.max).map(f => f.max).join(' · ')}`;
      case 'ai': { const i = Math.round(Math.min(Math.max((M.U(s, 'ai') - 0.04) / 0.76, 0), 1) * (M.PHASES.length - 1)); return `${M.PHASES[i]}
AI tạo sinh ${M.genAllowed(i) ? 'allowed' : 'prohibited'} · được phép chỉnh sửa không dùng AI tạo sinh`; }
      case 'year': { const k = M.yearMonth(M.U(s, 'year')); return `${M.PLAN[k].m}: ${M.PLAN_CUM[k]} / ${M.SI.images} hình ảnh
hạn chót ${M.DEADLINE}`; }
    }
    return '';
  },
});
