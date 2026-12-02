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
      case 'title': { const e = EN.rows[M.keysAt(M.U(s, 'title')).i]; return `履修登録（${e[0]}、${e[1]}）
表 4、コピー 0`; }
      case 'flat': { const a = M.flatAt(M.U(s, 'flat')); return `教室のコピー ${M.FLAT.copies.length}
更新 ${Math.min(M.FLAT.edited, Math.floor(a.done + 1e-9))}`; }
      case 'parts': return `レコード ${M.STUDENTS.rows.length} × フィールド ${M.STUDENTS.cols.length}
主キー student_id`;
      case 'keys': { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return `キー（${e[0]}、${e[1]}）
${EN.rows.length} 行、異なる組 ${EN.rows.length}`; }
      case 'erd': return M.erdAt(M.U(s, 'erd')).split > 0.5 ? "Student 1:M Enrolment\nEnrolment M:1 Course" : "Student M:N Course\n そのままでは格納できない";
      case 'types': { const t = M.TRIES[M.typesAt(M.U(s, 'types')).k]; return `(${t.row.join(', ')})\n${t.ok ? 'accepted' : 'refused'}`; }
      case 'nf1': return M.nf1At(M.U(s, 'nf1')).split > 0.5 ? `${M.NF1.rows.length} 行、原子的な値
1NF` : `${M.UNF.length} 行、セルにリスト
1NFではない`;
      case 'nf2': return `Anaの名前のコピー ${M.nameCopies.nf1} → ${M.nameCopies.nf2}
T1の教室のコピー ${M.roomCopies.nf1} → ${M.roomCopies.nf2}`;
      case 'nf3': return `T1の教室のコピー ${M.roomCopies.nf2} → ${M.roomCopies.nf3}
3NF`;
      case 'select': { const a = M.selectAt(M.U(s, 'select')), n = Math.min(EN.rows.length, Math.floor(a.scan)); return `検査した行 ${n} / ${EN.rows.length}
合格 ${M.SELECT.pass.slice(0, n).filter(Boolean).length}`; }
      case 'join': return `結合された行 ${M.joinAt(M.U(s, 'join')).done} / ${M.JOIN.out.length}
student_idで一致`;
      case 'dml': { const a = M.dmlAt(M.U(s, 'dml')); return `${['INSERT', 'UPDATE', 'DELETE'][a.k]}\nrows ${a.k === 2 && a.ins < 0.5 ? M.STUDENTS.rows.length : M.STUDENTS.rows.length + (a.k === 0 && a.ins < 0.5 ? 0 : 1)}`; }
      case 'agg': return `${M.AGG.groups.length} グループ
HAVINGで残る ${M.AGG.out.length}`;
      case 'view': { const a = M.viewAt(M.U(s, 'view')); return `元の成績 ${a.base}
ビューの表示 ${a.view}`; }
      case 'acid': { const a = M.acidAt(M.U(s, 'acid')); return `A ${a.a}   B ${a.b}
合計 ${a.a + a.b}`; }
    }
    return '';
  },
});
