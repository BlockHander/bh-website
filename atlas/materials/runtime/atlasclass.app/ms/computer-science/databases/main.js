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
      case 'title': { const e = EN.rows[M.keysAt(M.U(s, 'title')).i]; return `pendaftaran (${e[0]}, ${e[1]})
4 jadual, 0 salinan`; }
      case 'flat': { const a = M.flatAt(M.U(s, 'flat')); return `salinan bilik ${M.FLAT.copies.length}
dikemas kini ${Math.min(M.FLAT.edited, Math.floor(a.done + 1e-9))}`; }
      case 'parts': return `${M.STUDENTS.rows.length} rekod × ${M.STUDENTS.cols.length} medan
kunci utama student_id`;
      case 'keys': { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return `kunci (${e[0]}, ${e[1]})
${EN.rows.length} baris, ${EN.rows.length} pasangan berbeza`; }
      case 'erd': return M.erdAt(M.U(s, 'erd')).split > 0.5 ? "Student 1:M Enrolment\nEnrolment M:1 Course" : "Pelajar M:N Kursus\ntidak boleh disimpan seadanya";
      case 'types': { const t = M.TRIES[M.typesAt(M.U(s, 'types')).k]; return `(${t.row.join(', ')})\n${t.ok ? 'accepted' : 'refused'}`; }
      case 'nf1': return M.nf1At(M.U(s, 'nf1')).split > 0.5 ? `${M.NF1.rows.length} baris, nilai atom
1NF` : `${M.UNF.length} baris, senarai dalam sel
bukan 1NF`;
      case 'nf2': return `salinan nama Ana ${M.nameCopies.nf1} → ${M.nameCopies.nf2}
salinan bilik T1 ${M.roomCopies.nf1} → ${M.roomCopies.nf2}`;
      case 'nf3': return `salinan bilik T1 ${M.roomCopies.nf2} → ${M.roomCopies.nf3}
3NF`;
      case 'select': { const a = M.selectAt(M.U(s, 'select')), n = Math.min(EN.rows.length, Math.floor(a.scan)); return `baris diuji ${n} daripada ${EN.rows.length}
lulus ${M.SELECT.pass.slice(0, n).filter(Boolean).length}`; }
      case 'join': return `baris dicantum ${M.joinAt(M.U(s, 'join')).done} daripada ${M.JOIN.out.length}
padan pada student_id`;
      case 'dml': { const a = M.dmlAt(M.U(s, 'dml')); return `${['INSERT', 'UPDATE', 'DELETE'][a.k]}\nrows ${a.k === 2 && a.ins < 0.5 ? M.STUDENTS.rows.length : M.STUDENTS.rows.length + (a.k === 0 && a.ins < 0.5 ? 0 : 1)}`; }
      case 'agg': return `${M.AGG.groups.length} kumpulan
${M.AGG.out.length} dikekalkan oleh HAVING`;
      case 'view': { const a = M.viewAt(M.U(s, 'view')); return `gred asas ${a.base}
pandangan menunjukkan ${a.view}`; }
      case 'acid': { const a = M.acidAt(M.U(s, 'acid')); return `A ${a.a}   B ${a.b}
jumlah ${a.a + a.b}`; }
    }
    return '';
  },
});
