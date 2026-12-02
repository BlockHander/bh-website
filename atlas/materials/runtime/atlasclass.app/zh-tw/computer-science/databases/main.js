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
      case 'title': { const e = EN.rows[M.keysAt(M.U(s, 'title')).i]; return `選課記錄（${e[0]}, ${e[1]}）
4 張表，0 份副本`; }
      case 'flat': { const a = M.flatAt(M.U(s, 'flat')); return `房間的副本數 ${M.FLAT.copies.length}
已更新 ${Math.min(M.FLAT.edited, Math.floor(a.done + 1e-9))}`; }
      case 'parts': return `${M.STUDENTS.rows.length} 條記錄 × ${M.STUDENTS.cols.length} 個欄位
主鍵 student_id`;
      case 'keys': { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return `鍵（${e[0]}, ${e[1]}）
${EN.rows.length} 列，${EN.rows.length} 個不同的配對`; }
      case 'erd': return M.erdAt(M.U(s, 'erd')).split > 0.5 ? "Student 1:M Enrolment\nEnrolment M:1 Course" : "Student M:N Course\n不能原樣儲存";
      case 'types': { const t = M.TRIES[M.typesAt(M.U(s, 'types')).k]; return `(${t.row.join(', ')})\n${t.ok ? 'accepted' : 'refused'}`; }
      case 'nf1': return M.nf1At(M.U(s, 'nf1')).split > 0.5 ? `${M.NF1.rows.length} 列，值是原子的
1NF` : `${M.UNF.length} 列，單元格中有列表
不滿足 1NF`;
      case 'nf2': return `Ana 姓名的副本 ${M.nameCopies.nf1} → ${M.nameCopies.nf2}
T1 房間的副本 ${M.roomCopies.nf1} → ${M.roomCopies.nf2}`;
      case 'nf3': return `T1 房間的副本 ${M.roomCopies.nf2} → ${M.roomCopies.nf3}
3NF`;
      case 'select': { const a = M.selectAt(M.U(s, 'select')), n = Math.min(EN.rows.length, Math.floor(a.scan)); return `已檢驗的列 ${n} / ${EN.rows.length}
透過 ${M.SELECT.pass.slice(0, n).filter(Boolean).length}`; }
      case 'join': return `已連接的列 ${M.joinAt(M.U(s, 'join')).done} / ${M.JOIN.out.length}
依 student_id 匹配`;
      case 'dml': { const a = M.dmlAt(M.U(s, 'dml')); return `${['INSERT', 'UPDATE', 'DELETE'][a.k]}\nrows ${a.k === 2 && a.ins < 0.5 ? M.STUDENTS.rows.length : M.STUDENTS.rows.length + (a.k === 0 && a.ins < 0.5 ? 0 : 1)}`; }
      case 'agg': return `${M.AGG.groups.length} 個分組
${M.AGG.out.length} 個被 HAVING 保留`;
      case 'view': { const a = M.viewAt(M.U(s, 'view')); return `基表成績 ${a.base}
檢視顯示 ${a.view}`; }
      case 'acid': { const a = M.acidAt(M.U(s, 'acid')); return `A ${a.a}   B ${a.b}
總計 ${a.a + a.b}`; }
    }
    return '';
  },
});
