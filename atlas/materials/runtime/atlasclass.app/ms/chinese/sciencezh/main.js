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
      case 'four': { const k = M.fourNow(M.U(s, 'four')); return `empat ciptaan agung ${k < 0 ? "dinyalakan satu demi satu" : `${pinyin(M.FOUR[k].py)}: ${M.FOUR[k].en}`}`; }
      case 'qr': { const p = M.qrU(M.U(s, 'qr')); return p.back > 0.5 || p.a < 0.5 ? "produk · amalan · perspektif" : p.c > 0.5 ? "perspektif: kemudahan" : p.b > 0.5 ? "amalan: membayar dengan imbasan" : "produk: kod QR"; }
      case 'words': { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return `${w.parts.map(p => p[1]).join(' + ')}\n= ${pinyin(w.py)}, ${w.en}`; }
      case 'context': return `perkataan: ayat ${M.ARTICLE.word + 1} petunjuk: ayat ${M.ARTICLE.clue[0] + 1}–${M.ARTICLE.clue.at(-1) + 1}`;
      case 'link': return `${M.LINK.claims.length} dakwaan, ${M.LINK.rows.length} baris ${M.LINK.n} orang dewasa (hipotesis)`;
      case 'report': return `dengan bas ${M.TRIP.before} j · dengan kereta api ${M.TRIP.after} j ${M.TRIP.before - M.TRIP.after} jam dijimatkan`;
      case 'talk': { const k = M.talkU(M.U(s, 'talk')).k; return `baris ${k + 1} daripada ${M.TALK.length} ${M.TALK[k][0] === 'A' ? "rakan sekelas" : "Xiaomei"} bertutur`; }
      case 'ad': return `pembaca: ${M.AD.buyer} pengguna: ${M.AD.user}`;
      case 'glue': { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return `${pinyin(g.py)}\n${g.en}`; }
      case 'advice': { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return `${pinyin(i.py)}\n${i.en}`; }
      case 'reg': return M.regU(M.U(s, 'reg')).gap > 0.5 ? "kepada pengetua: 您, gelaran, 此致 敬礼" : "kepada rakan: 你, nama, 祝好";
      case 'email': return `${M.EMAIL.points} points\n${M.EMAIL.rows.map(([r, n]) => `${r.split(' ')[0].toLowerCase()} ${n}`).join(' · ')}`;
      case 'exam': return "Seksyen I: 4 soalan, 50% pertuturan 35% · penulisan 15%";
    }
    return '';
  },
});
