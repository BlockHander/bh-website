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
      case 'title': { const e = EN.rows[M.keysAt(M.U(s, 'title')).i]; return `수강 등록 (${e[0]}, ${e[1]})
표 4개, 사본 0개`; }
      case 'flat': { const a = M.flatAt(M.U(s, 'flat')); return `교실 사본 ${M.FLAT.copies.length}개
수정됨 ${Math.min(M.FLAT.edited, Math.floor(a.done + 1e-9))}`; }
      case 'parts': return `레코드 ${M.STUDENTS.rows.length}개 × 필드 ${M.STUDENTS.cols.length}개
기본 키 student_id`;
      case 'keys': { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return `키 (${e[0]}, ${e[1]})
행 ${EN.rows.length}개, 서로 다른 쌍 ${EN.rows.length}개`; }
      case 'erd': return M.erdAt(M.U(s, 'erd')).split > 0.5 ? "학생 1:M 수강 등록\n수강 등록 M:1 과목" : "Student M:N Course\n그대로는 저장할 수 없음";
      case 'types': { const t = M.TRIES[M.typesAt(M.U(s, 'types')).k]; return `(${t.row.join(', ')})\n${t.ok ? 'accepted' : 'refused'}`; }
      case 'nf1': return M.nf1At(M.U(s, 'nf1')).split > 0.5 ? `행 ${M.NF1.rows.length}개, 원자값
1NF` : `행 ${M.UNF.length}개, 셀 안에 목록
1NF 아님`;
      case 'nf2': return `Ana 이름의 사본 ${M.nameCopies.nf1} → ${M.nameCopies.nf2}
T1 교실의 사본 ${M.roomCopies.nf1} → ${M.roomCopies.nf2}`;
      case 'nf3': return `T1 교실의 사본 ${M.roomCopies.nf2} → ${M.roomCopies.nf3}
3NF`;
      case 'select': { const a = M.selectAt(M.U(s, 'select')), n = Math.min(EN.rows.length, Math.floor(a.scan)); return `검사한 행 ${n} / ${EN.rows.length}
통과 ${M.SELECT.pass.slice(0, n).filter(Boolean).length}`; }
      case 'join': return `조인된 행 ${M.joinAt(M.U(s, 'join')).done} / ${M.JOIN.out.length}
student_id로 일치`;
      case 'dml': { const a = M.dmlAt(M.U(s, 'dml')); return `${['INSERT', 'UPDATE', 'DELETE'][a.k]}\nrows ${a.k === 2 && a.ins < 0.5 ? M.STUDENTS.rows.length : M.STUDENTS.rows.length + (a.k === 0 && a.ins < 0.5 ? 0 : 1)}`; }
      case 'agg': return `그룹 ${M.AGG.groups.length}개
HAVING으로 남은 것 ${M.AGG.out.length}`;
      case 'view': { const a = M.viewAt(M.U(s, 'view')); return `기본 성적 ${a.base}
뷰에 보이는 값 ${a.view}`; }
      case 'acid': { const a = M.acidAt(M.U(s, 'acid')); return `A ${a.a}   B ${a.b}
합계 ${a.a + a.b}`; }
    }
    return '';
  },
});
