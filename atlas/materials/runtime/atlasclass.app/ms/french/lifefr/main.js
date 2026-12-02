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
${M.MEALS.fr.name}: déjeuner ${M.clock(M.MEALS.fr.meals[1][1])} · ${M.MEALS.us.name}: makan tengah hari ${M.clock(M.MEALS.us.meals[1][1])}`; }
      case 'infer': return `dinyatakan: ${M.STORY.infer[0].says}
disimpulkan: ${M.STORY.infer[0].means}`;
      case 'chart': return `${M.SPORT.rows[0][0]}: ${M.SPORT.rows[0][1]}% → ${M.SPORT.rows.at(-1)[0]}: ${M.SPORT.rows.at(-1)[1]}%
${M.SPORT.n} orang muda (rekaan)`;
      case 'guide': { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return `${n} daripada ${M.STEPS.length} langkah
${n > M.STEP_INFER ? "langkah 3: buat inferens tentang sebabnya" : "perintah, mengikut urutan"}`; }
      case 'doubt': { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return `${d.t} ${M.CLAUSE.subj} ${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind} ${M.CLAUSE.rest}\n${d.mood === 'subj' ? "keraguan atau penafian: subjonctif" : "kepastian: indikatif"}`; }
      case 'emotion': { const p = M.emoU(M.U(s, 'emotion')); return p.b > 0.5 ? `${M.EMOTION.one.words.join(' ')}
satu subjek: infinitif` : `${M.EMOTION.two.words.join(' ')}
dua subjek: que + subjonctif`; }
      case 'future': return `kala depan: ${M.FUT[0]} · kondisional: ${M.COND[0]}
rancangan pada garis, hipotesis di atasnya`;
      case 'depuis': return "pendant: sepanjang · il y a: yang lalu · depuis: masih berjalan\ndalam tahun, kini pada 0";
      case 'register': { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return `${t.who}\n${t.form}`; }
      case 'fix': { const p = M.fixU(M.U(s, 'fix')); return p.repair > 0.5 && p.back < 0.5 ? `${M.FIX.words.join(' ')}\nrepaired` : "satu kesilapan\ndidengar, kemudian dibetulkan"; }
      case 'cite': return `${M.CITES[M.citeU(M.U(s, 'cite')).k][0]}
namakan setiap sumber semasa menggunakannya`;
      case 'compare': return `${M.COMPARE.left} · ${M.COMPARE.right}
produk · amalan · perspektif`;
      case 'qa': { const q = M.qaU(M.U(s, 'qa')); return `soalan ${q.k + 1} daripada ${M.QA.qs.length} · ${Math.round(M.QA.seconds * q.sweep)} daripada ${M.QA.seconds} s
didengar ${M.QA.plays} kali`; }
    }
    return '';
  },
});
