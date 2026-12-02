// Chapter 10: databases (IB Computer Science A3.1–A3.3), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const EN = M.ENROL;
startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'title': { const e = EN.rows[M.keysAt(M.U(s, 'title')).i]; return `lượt ghi danh (${e[0]}, ${e[1]})
4 bảng, 0 bản sao`; }
      case 'flat': { const a = M.flatAt(M.U(s, 'flat')); return `các bản sao của phòng ${M.FLAT.copies.length}
đã cập nhật ${Math.min(M.FLAT.edited, Math.floor(a.done + 1e-9))}`; }
      case 'parts': return `${M.STUDENTS.rows.length} bản ghi × ${M.STUDENTS.cols.length} trường
khóa chính student_id`;
      case 'keys': { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return `khóa (${e[0]}, ${e[1]})
${EN.rows.length} hàng, ${EN.rows.length} cặp khác nhau`; }
      case 'erd': return M.erdAt(M.U(s, 'erd')).split > 0.5 ? "Student 1:M Enrolment\nEnrolment M:1 Course" : "Student M:N Course\nkhông thể lưu trữ nguyên như vậy";
      case 'types': { const t = M.TRIES[M.typesAt(M.U(s, 'types')).k]; return `(${t.row.join(', ')})\n${t.ok ? 'accepted' : 'refused'}`; }
      case 'nf1': return M.nf1At(M.U(s, 'nf1')).split > 0.5 ? `${M.NF1.rows.length} hàng, giá trị nguyên tử
1NF` : `${M.UNF.length} hàng, danh sách trong ô
không phải 1NF`;
      case 'nf2': return `các bản sao tên của Ana ${M.nameCopies.nf1} → ${M.nameCopies.nf2}
các bản sao phòng của T1 ${M.roomCopies.nf1} → ${M.roomCopies.nf2}`;
      case 'nf3': return `các bản sao phòng của T1 ${M.roomCopies.nf2} → ${M.roomCopies.nf3}
3NF`;
      case 'select': { const a = M.selectAt(M.U(s, 'select')), n = Math.min(EN.rows.length, Math.floor(a.scan)); return `số hàng đã kiểm tra ${n} trên ${EN.rows.length}
đạt ${M.SELECT.pass.slice(0, n).filter(Boolean).length}`; }
      case 'join': return `số hàng đã nối ${M.joinAt(M.U(s, 'join')).done} trên ${M.JOIN.out.length}
khớp theo student_id`;
      case 'dml': { const a = M.dmlAt(M.U(s, 'dml')); return `${['INSERT', 'UPDATE', 'DELETE'][a.k]}\nrows ${a.k === 2 && a.ins < 0.5 ? M.STUDENTS.rows.length : M.STUDENTS.rows.length + (a.k === 0 && a.ins < 0.5 ? 0 : 1)}`; }
      case 'agg': return `${M.AGG.groups.length} nhóm
${M.AGG.out.length} được HAVING giữ lại`;
      case 'view': { const a = M.viewAt(M.U(s, 'view')); return `điểm gốc ${a.base}
khung nhìn hiển thị ${a.view}`; }
      case 'acid': { const a = M.acidAt(M.U(s, 'acid')); return `A ${a.a}   B ${a.b}
tổng ${a.a + a.b}`; }
    }
    return '';
  },
});
