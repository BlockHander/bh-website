// Chapter 5: contemporary life, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'day': { const h = M.hourAt(M.U(s, 'day')); return `${M.clock(h)}
${M.MEALS.fr.name}: déjeuner ${M.clock(M.MEALS.fr.meals[1][1])} · ${M.MEALS.us.name}: makan siang ${M.clock(M.MEALS.us.meals[1][1])}`; }
      case 'infer': return `tersurat: ${M.STORY.infer[0].says}
tersirat: ${M.STORY.infer[0].means}`;
      case 'chart': return `${M.SPORT.rows[0][0]}: ${M.SPORT.rows[0][1]}% → ${M.SPORT.rows.at(-1)[0]}: ${M.SPORT.rows.at(-1)[1]}%
${M.SPORT.n} anak muda (fiktif)`;
      case 'guide': { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return `${n} dari ${M.STEPS.length} langkah
${n > M.STEP_INFER ? "langkah 3: simpulkan alasannya" : "perintah, secara berurutan"}`; }
      case 'doubt': { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return `${d.t} ${M.CLAUSE.subj} ${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind} ${M.CLAUSE.rest}\n${d.mood === 'subj' ? "keraguan atau penyangkalan: subjonctif" : "kepastian: indikatif"}`; }
      case 'emotion': { const p = M.emoU(M.U(s, 'emotion')); return p.b > 0.5 ? `${M.EMOTION.one.words.join(' ')}
satu subjek: infinitif` : `${M.EMOTION.two.words.join(' ')}
dua subjek: que + subjonctif`; }
      case 'future': return `kala depan: ${M.FUT[0]} · kondisional: ${M.COND[0]}
rencana pada garis, hipotesis di atasnya`;
      case 'depuis': return "pendant: selama · il y a: yang lalu · depuis: masih berjalan\ndalam tahun, sekarang di 0";
      case 'register': { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return `${t.who}\n${t.form}`; }
      case 'fix': { const p = M.fixU(M.U(s, 'fix')); return p.repair > 0.5 && p.back < 0.5 ? `${M.FIX.words.join(' ')}\nrepaired` : "sebuah kekeliruan\ndidengar, lalu diperbaiki"; }
      case 'cite': return `${M.CITES[M.citeU(M.U(s, 'cite')).k][0]}
sebutkan setiap sumber saat kamu memakainya`;
      case 'compare': return `${M.COMPARE.left} · ${M.COMPARE.right}
produk · praktik · perspektif`;
      case 'qa': { const q = M.qaU(M.U(s, 'qa')); return `pertanyaan ${q.k + 1} dari ${M.QA.qs.length} · ${Math.round(M.QA.seconds * q.sweep)} dari ${M.QA.seconds} dtk
didengar ${M.QA.plays} kali`; }
    }
    return '';
  },
});
