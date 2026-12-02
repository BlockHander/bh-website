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
      case 'title': { const e = EN.rows[M.keysAt(M.U(s, 'title')).i]; return `enrolment (${e[0]}, ${e[1]})\n4 tables, 0 copies`; }
      case 'flat': { const a = M.flatAt(M.U(s, 'flat')); return `copies of the room ${M.FLAT.copies.length}\nupdated ${Math.min(M.FLAT.edited, Math.floor(a.done + 1e-9))}`; }
      case 'parts': return `${M.STUDENTS.rows.length} records × ${M.STUDENTS.cols.length} fields\nprimary key student_id`;
      case 'keys': { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return `key (${e[0]}, ${e[1]})\n${EN.rows.length} rows, ${EN.rows.length} distinct pairs`; }
      case 'erd': return M.erdAt(M.U(s, 'erd')).split > 0.5 ? 'Student 1:M Enrolment\nEnrolment M:1 Course' : 'Student M:N Course\nnot storable as is';
      case 'types': { const t = M.TRIES[M.typesAt(M.U(s, 'types')).k]; return `(${t.row.join(', ')})\n${t.ok ? 'accepted' : 'refused'}`; }
      case 'nf1': return M.nf1At(M.U(s, 'nf1')).split > 0.5 ? `${M.NF1.rows.length} rows, atomic values\n1NF` : `${M.UNF.length} rows, lists in cells\nnot 1NF`;
      case 'nf2': return `copies of Ana’s name ${M.nameCopies.nf1} → ${M.nameCopies.nf2}\ncopies of T1’s room ${M.roomCopies.nf1} → ${M.roomCopies.nf2}`;
      case 'nf3': return `copies of T1’s room ${M.roomCopies.nf2} → ${M.roomCopies.nf3}\n3NF`;
      case 'select': { const a = M.selectAt(M.U(s, 'select')), n = Math.min(EN.rows.length, Math.floor(a.scan)); return `rows tested ${n} of ${EN.rows.length}\npassed ${M.SELECT.pass.slice(0, n).filter(Boolean).length}`; }
      case 'join': return `joined rows ${M.joinAt(M.U(s, 'join')).done} of ${M.JOIN.out.length}\nmatch on student_id`;
      case 'dml': { const a = M.dmlAt(M.U(s, 'dml')); return `${['INSERT', 'UPDATE', 'DELETE'][a.k]}\nrows ${a.k === 2 && a.ins < 0.5 ? M.STUDENTS.rows.length : M.STUDENTS.rows.length + (a.k === 0 && a.ins < 0.5 ? 0 : 1)}`; }
      case 'agg': return `${M.AGG.groups.length} groups\n${M.AGG.out.length} kept by HAVING`;
      case 'view': { const a = M.viewAt(M.U(s, 'view')); return `base grade ${a.base}\nview shows ${a.view}`; }
      case 'acid': { const a = M.acidAt(M.U(s, 'acid')); return `A ${a.a}   B ${a.b}\ntotal ${a.a + a.b}`; }
    }
    return '';
  },
});
