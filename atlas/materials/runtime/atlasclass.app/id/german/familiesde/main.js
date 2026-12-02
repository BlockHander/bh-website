// Chapter 1: families and communities, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.stepNow(M.U(s, 'map')); return `Bahasa Jerman resmi di ${M.COUNTRIES} negara dan Tirol Selatan
${k < 0 ? "tempat-tempat menyala bergiliran" : `${M.placeOf(k).name}: ${M.placeOf(k).de}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "produk · praktik · perspektif" : p.c > 0.5 ? "perspektif: mengapa mereka melakukannya" : p.b > 0.5 ? "praktik: apa yang mereka lakukan" : "produk: apa yang mereka buat"; }
      case 'read': { const p = M.readU(M.U(s, 'read')); return `gagasan utama: kalimat ${M.ARTICLE.main + 1}
${p.det > 0.5 && p.back < 0.5 ? `rincian: kalimat ${M.ARTICLE.details[0] + 1}–${M.ARTICLE.details.at(-1) + 1}` : "rincian: apa yang menunjukkannya"}`; }
      case 'chart': return `${M.SURVEY.n} keluarga (hipotetis)
${M.SURVEY.rows[M.CHART_KEY][0]}: ${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'agree': { const f = M.FORMS[M.turn(s, 'agree', M.FORMS.length).k]; return `${f.words.join(' ')}\n${M.GENDER[f.g]}`; }
      case 'cases': { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return `${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}: ${M.CASE_EN[r.c]}\n${r.role}`; }
      case 'v2': { const k = M.turn(s, 'v2', M.V2.orders.length).k; return `${M.V2.orders[k].map(i => M.V2.words[i]).join(' ')}
pertama: ${M.V2.first[k]} · verba di slot 2`; }
      case 'tree': { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return `dari ich: ${t.de}
${t.en}`; }
      case 'gefallen': { const p = M.gefallenU(M.U(s, 'gefallen')), g = M.GEFALLEN[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.missing} → ${M.GAP.fill.join(' ')}
kalimat berlanjut` : `tidak ada kata untuk “${M.GAP.missing}”
jelaskan saja`; }
      case 'stress': { const w = M.STRESS[M.turn(s, 'stress', M.STRESS.length).k]; return `${w.syl.join('-')}: tekanan pada ${w.syl[w.at]}
${w.why}`; }
      case 'qa': return `soal ${M.qaU(M.U(s, 'qa')).k + 1} dari ${M.QA.qs.length}
didengar ${M.QA.plays} kali · ${M.QA.seconds} detik untuk menjawab`;
      case 'sets': return `${M.EXAM.sets} set × ${M.EXAM.per} soal
menyimak ${M.EXAM.listening.n} · membaca ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
