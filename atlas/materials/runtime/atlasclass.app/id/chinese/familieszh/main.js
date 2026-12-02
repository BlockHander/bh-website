// Chapter 1: families and communities, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return `Mandarin: resmi di ${M.PLACES.filter(p => p.official).length} tempat
${k < 0 ? "tempat-tempat menyala bergiliran" : `${M.PLACES[k].name}: ${M.PLACES[k].says} (${M.PLACES[k].en})`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "produk · praktik · perspektif" : p.c > 0.5 ? "perspektif: mengapa mereka melakukannya" : p.b > 0.5 ? "praktik: apa yang mereka lakukan" : "produk: apa yang mereka buat"; }
      case 'read': return `tujuan: kalimat ${M.LETTER.main + 1}
detail: kalimat ${M.LETTER.details[0] + 1}–${M.LETTER.details.at(-1) + 1}`;
      case 'guide': { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.GUIDE.steps.length} steps\n${k < 0 ? "tujuan lebih dulu" : `langkah ${k + 1}: ${M.GUIDE.steps[k][1]}`}`; }
      case 'chart': return `${M.SURVEY.n} keluarga (hipotetis)
${M.SURVEY.rows[M.CHART_KEY][1]}: ${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'tones': { const m = M.MA[M.turn(s, 'tones', M.MA.length).k]; return `${pinyin(m.py)}: ${m.en}\n${m.tone ? `nada ${m.tone}, tinggi nada ${m.chao}` : "nada netral"}`; }
      case 'sandhi': { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return `tertulis ${pinyin(e.py.join(' '))}
diucapkan ${pinyin(e.said)}`; }
      case 'kin': { const t = M.KIN.find(x => x.key === M.WALK[M.turn(s, 'kin', M.WALK.length).k]); return `${pinyin(t.py)}\n${t.en}`; }
      case 'measure': { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return `${pinyin(m.py)}\n${m.en}`; }
      case 'order': return "subjek · waktu · tempat · dengan siapa · kata kerja";
      case 'circ': { const p = M.circU(M.U(s, 'circ')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.en}
kalimat berlanjut` : "tidak ada katanya\ndeskripsikan"; }
      case 'qa': return `soal ${M.qaU(M.U(s, 'qa')).k + 1} dari ${M.QA.qs.length}
didengar ${M.QA.plays} kali · ${M.QA.seconds} detik untuk menjawab`;
      case 'sets': return `${M.EXAM.sets} set × ${M.EXAM.per} soal
menyimak ${M.EXAM.listening.n} · membaca ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
