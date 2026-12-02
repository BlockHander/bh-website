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
      case 'four': { const k = M.fourNow(M.U(s, 'four')); return `empat penemuan besar
${k < 0 ? "menyala satu per satu" : `${pinyin(M.FOUR[k].py)}: ${M.FOUR[k].en}`}`; }
      case 'qr': { const p = M.qrU(M.U(s, 'qr')); return p.back > 0.5 || p.a < 0.5 ? "produk · praktik · perspektif" : p.c > 0.5 ? "perspektif: kenyamanan" : p.b > 0.5 ? "praktik: membayar dengan pindai" : "produk: kode QR"; }
      case 'words': { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return `${w.parts.map(p => p[1]).join(' + ')}\n= ${pinyin(w.py)}, ${w.en}`; }
      case 'context': return `kata: kalimat ${M.ARTICLE.word + 1}
petunjuk: kalimat ${M.ARTICLE.clue[0] + 1}–${M.ARTICLE.clue.at(-1) + 1}`;
      case 'link': return `${M.LINK.claims.length} klaim, ${M.LINK.rows.length} baris
${M.LINK.n} orang dewasa (hipotetis)`;
      case 'report': return `dengan bus ${M.TRIP.before} jam · dengan kereta ${M.TRIP.after} jam
hemat ${M.TRIP.before - M.TRIP.after} jam`;
      case 'talk': { const k = M.talkU(M.U(s, 'talk')).k; return `baris ${k + 1} dari ${M.TALK.length}
${M.TALK[k][0] === 'A' ? "teman sekelas" : "Xiaomei"} berbicara`; }
      case 'ad': return `pembaca: ${M.AD.buyer}
pengguna: ${M.AD.user}`;
      case 'glue': { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return `${pinyin(g.py)}\n${g.en}`; }
      case 'advice': { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return `${pinyin(i.py)}\n${i.en}`; }
      case 'reg': return M.regU(M.U(s, 'reg')).gap > 0.5 ? "kepada kepala sekolah: 您, sebuah gelar, 此致 敬礼" : "kepada teman: 你, sebuah nama, 祝好";
      case 'email': return `${M.EMAIL.points} points\n${M.EMAIL.rows.map(([r, n]) => `${r.split(' ')[0].toLowerCase()} ${n}`).join(' · ')}`;
      case 'exam': return "Seksi I: 4 soal, 50%\nberbicara 35% · menulis 15%";
    }
    return '';
  },
});
