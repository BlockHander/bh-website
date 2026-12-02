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
      case 'title': { const e = EN.rows[M.keysAt(M.U(s, 'title')).i]; return `matrícula (${e[0]}, ${e[1]})
4 tabelas, 0 cópias`; }
      case 'flat': { const a = M.flatAt(M.U(s, 'flat')); return `cópias da sala ${M.FLAT.copies.length}
atualizadas ${Math.min(M.FLAT.edited, Math.floor(a.done + 1e-9))}`; }
      case 'parts': return `${M.STUDENTS.rows.length} registros × ${M.STUDENTS.cols.length} campos
chave primária student_id`;
      case 'keys': { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return `chave (${e[0]}, ${e[1]})
${EN.rows.length} linhas, ${EN.rows.length} pares distintos`; }
      case 'erd': return M.erdAt(M.U(s, 'erd')).split > 0.5 ? "Student 1:M Enrolment\nEnrolment M:1 Course" : "Student M:N Course\nnão pode ser armazenado como está";
      case 'types': { const t = M.TRIES[M.typesAt(M.U(s, 'types')).k]; return `(${t.row.join(', ')})\n${t.ok ? 'accepted' : 'refused'}`; }
      case 'nf1': return M.nf1At(M.U(s, 'nf1')).split > 0.5 ? `${M.NF1.rows.length} linhas, valores atômicos
1FN` : `${M.UNF.length} linhas, listas nas células
fora da 1FN`;
      case 'nf2': return `cópias do nome da Ana ${M.nameCopies.nf1} → ${M.nameCopies.nf2}
cópias da sala de T1 ${M.roomCopies.nf1} → ${M.roomCopies.nf2}`;
      case 'nf3': return `cópias da sala de T1 ${M.roomCopies.nf2} → ${M.roomCopies.nf3}
3FN`;
      case 'select': { const a = M.selectAt(M.U(s, 'select')), n = Math.min(EN.rows.length, Math.floor(a.scan)); return `linhas testadas ${n} de ${EN.rows.length}
aprovadas ${M.SELECT.pass.slice(0, n).filter(Boolean).length}`; }
      case 'join': return `linhas unidas ${M.joinAt(M.U(s, 'join')).done} de ${M.JOIN.out.length}
casam em student_id`;
      case 'dml': { const a = M.dmlAt(M.U(s, 'dml')); return `${['INSERT', 'UPDATE', 'DELETE'][a.k]}\nrows ${a.k === 2 && a.ins < 0.5 ? M.STUDENTS.rows.length : M.STUDENTS.rows.length + (a.k === 0 && a.ins < 0.5 ? 0 : 1)}`; }
      case 'agg': return `${M.AGG.groups.length} grupos
${M.AGG.out.length} mantidos pelo HAVING`;
      case 'view': { const a = M.viewAt(M.U(s, 'view')); return `nota base ${a.base}
a visão mostra ${a.view}`; }
      case 'acid': { const a = M.acidAt(M.U(s, 'acid')); return `A ${a.a}   B ${a.b}
total ${a.a + a.b}`; }
    }
    return '';
  },
});
