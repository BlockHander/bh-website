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
      case 'four': { const k = M.fourNow(M.U(s, 'four')); return `the four great inventions\n${k < 0 ? 'lit one at a time' : `${pinyin(M.FOUR[k].py)}: ${M.FOUR[k].en}`}`; }
      case 'qr': { const p = M.qrU(M.U(s, 'qr')); return p.back > 0.5 || p.a < 0.5 ? 'product · practice · perspective' : p.c > 0.5 ? 'perspective: convenience' : p.b > 0.5 ? 'practice: paying by scan' : 'product: the QR code'; }
      case 'words': { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return `${w.parts.map(p => p[1]).join(' + ')}\n= ${pinyin(w.py)}, ${w.en}`; }
      case 'context': return `the word: sentence ${M.ARTICLE.word + 1}\nthe clue: sentences ${M.ARTICLE.clue[0] + 1}–${M.ARTICLE.clue.at(-1) + 1}`;
      case 'link': return `${M.LINK.claims.length} claims, ${M.LINK.rows.length} rows\n${M.LINK.n} adults (hypothetical)`;
      case 'report': return `by bus ${M.TRIP.before} h · by train ${M.TRIP.after} h\n${M.TRIP.before - M.TRIP.after} hours saved`;
      case 'talk': { const k = M.talkU(M.U(s, 'talk')).k; return `line ${k + 1} of ${M.TALK.length}\n${M.TALK[k][0] === 'A' ? 'the classmate' : 'Xiaomei'} speaking`; }
      case 'ad': return `reader: ${M.AD.buyer}\nuser: ${M.AD.user}`;
      case 'glue': { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return `${pinyin(g.py)}\n${g.en}`; }
      case 'advice': { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return `${pinyin(i.py)}\n${i.en}`; }
      case 'reg': return M.regU(M.U(s, 'reg')).gap > 0.5 ? 'to a principal: 您, a title, 此致 敬礼' : 'to a friend: 你, a name, 祝好';
      case 'email': return `${M.EMAIL.points} points\n${M.EMAIL.rows.map(([r, n]) => `${r.split(' ')[0].toLowerCase()} ${n}`).join(' · ')}`;
      case 'exam': return 'Section I: 4 questions, 50%\nspeaking 35% · writing 15%';
    }
    return '';
  },
});
