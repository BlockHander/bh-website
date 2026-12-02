// Chapter 4: science and technology, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'four': { const k = M.fourNow(M.U(s, 'four')); return `चार महान आविष्कार
${k < 0 ? "एक-एक करके प्रकाशित" : `${pinyin(M.FOUR[k].py)}: ${M.FOUR[k].en}`}`; }
      case 'qr': { const p = M.qrU(M.U(s, 'qr')); return p.back > 0.5 || p.a < 0.5 ? "उत्पाद · प्रथा · दृष्टिकोण" : p.c > 0.5 ? "दृष्टिकोण: सुविधा" : p.b > 0.5 ? "प्रथा: स्कैन करके भुगतान" : "उत्पाद: QR कोड"; }
      case 'words': { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return `${w.parts.map(p => p[1]).join(' + ')}\n= ${pinyin(w.py)}, ${w.en}`; }
      case 'context': return `शब्द: वाक्य ${M.ARTICLE.word + 1}
सुराग: वाक्य ${M.ARTICLE.clue[0] + 1}–${M.ARTICLE.clue.at(-1) + 1}`;
      case 'link': return `${M.LINK.claims.length} दावे, ${M.LINK.rows.length} पंक्तियाँ
${M.LINK.n} वयस्क (काल्पनिक)`;
      case 'report': return `बस से ${M.TRIP.before} घं · ट्रेन से ${M.TRIP.after} घं
${M.TRIP.before - M.TRIP.after} घंटे की बचत`;
      case 'talk': { const k = M.talkU(M.U(s, 'talk')).k; return `${M.TALK.length} में से पंक्ति ${k + 1}
${M.TALK[k][0] === 'A' ? "सहपाठी" : "श्याओमेई"} बोल रहा है`; }
      case 'ad': return `पाठक: ${M.AD.buyer}
उपयोगकर्ता: ${M.AD.user}`;
      case 'glue': { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return `${pinyin(g.py)}\n${g.en}`; }
      case 'advice': { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return `${pinyin(i.py)}\n${i.en}`; }
      case 'reg': return M.regU(M.U(s, 'reg')).gap > 0.5 ? "प्रधानाचार्य को: 您, एक पदवी, 此致 敬礼" : "मित्र को: 你, एक नाम, 祝好";
      case 'email': return `${M.EMAIL.points} points\n${M.EMAIL.rows.map(([r, n]) => `${r.split(' ')[0].toLowerCase()} ${n}`).join(' · ')}`;
      case 'exam': return "Section I: 4 प्रश्न, 50%\nबोलना 35% · लेखन 15%";
    }
    return '';
  },
});
