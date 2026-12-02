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
      case 'title': { const e = EN.rows[M.keysAt(M.U(s, 'title')).i]; return `नामांकन (${e[0]}, ${e[1]})
4 तालिकाएँ, 0 प्रतियाँ`; }
      case 'flat': { const a = M.flatAt(M.U(s, 'flat')); return `कमरे की प्रतियाँ ${M.FLAT.copies.length}
अपडेट हुईं ${Math.min(M.FLAT.edited, Math.floor(a.done + 1e-9))}`; }
      case 'parts': return `${M.STUDENTS.rows.length} रिकॉर्ड × ${M.STUDENTS.cols.length} फ़ील्ड
प्राइमरी की student_id`;
      case 'keys': { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return `कुंजी (${e[0]}, ${e[1]})
${EN.rows.length} पंक्तियाँ, ${EN.rows.length} अलग जोड़े`; }
      case 'erd': return M.erdAt(M.U(s, 'erd')).split > 0.5 ? "Student 1:M Enrolment\nEnrolment M:1 Course" : "Student M:N Course\nजैसा है वैसा संग्रहित नहीं हो सकता";
      case 'types': { const t = M.TRIES[M.typesAt(M.U(s, 'types')).k]; return `(${t.row.join(', ')})\n${t.ok ? 'accepted' : 'refused'}`; }
      case 'nf1': return M.nf1At(M.U(s, 'nf1')).split > 0.5 ? `${M.NF1.rows.length} पंक्तियाँ, परमाणुक मान
1NF` : `${M.UNF.length} पंक्तियाँ, कक्षों में सूचियाँ
1NF नहीं`;
      case 'nf2': return `Ana के नाम की प्रतियाँ ${M.nameCopies.nf1} → ${M.nameCopies.nf2}
T1 के कमरे की प्रतियाँ ${M.roomCopies.nf1} → ${M.roomCopies.nf2}`;
      case 'nf3': return `T1 के कमरे की प्रतियाँ ${M.roomCopies.nf2} → ${M.roomCopies.nf3}
3NF`;
      case 'select': { const a = M.selectAt(M.U(s, 'select')), n = Math.min(EN.rows.length, Math.floor(a.scan)); return `जाँची गई पंक्तियाँ ${n} में से ${EN.rows.length}
उत्तीर्ण ${M.SELECT.pass.slice(0, n).filter(Boolean).length}`; }
      case 'join': return `जुड़ी पंक्तियाँ ${M.joinAt(M.U(s, 'join')).done} में से ${M.JOIN.out.length}
student_id पर मेल`;
      case 'dml': { const a = M.dmlAt(M.U(s, 'dml')); return `${['INSERT', 'UPDATE', 'DELETE'][a.k]}\nrows ${a.k === 2 && a.ins < 0.5 ? M.STUDENTS.rows.length : M.STUDENTS.rows.length + (a.k === 0 && a.ins < 0.5 ? 0 : 1)}`; }
      case 'agg': return `${M.AGG.groups.length} समूह
HAVING द्वारा ${M.AGG.out.length} रखे गए`;
      case 'view': { const a = M.viewAt(M.U(s, 'view')); return `आधार ग्रेड ${a.base}
व्यू दिखाता है ${a.view}`; }
      case 'acid': { const a = M.acidAt(M.U(s, 'acid')); return `A ${a.a}   B ${a.b}
कुल ${a.a + a.b}`; }
    }
    return '';
  },
});
