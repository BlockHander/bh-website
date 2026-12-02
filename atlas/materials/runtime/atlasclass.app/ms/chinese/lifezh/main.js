// Chapter 5: contemporary life, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

const lit = r => { let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'years': { const k = lit(M.yearsU(M.U(s, 'years'))); return `${M.YEARS.from}–${M.YEARS.to}\n${k < 0 ? "penanda naik satu demi satu" : M.EVENTS[k].en}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "produk · amalan · perspektif" : p.c > 0.5 ? "perspektif: mengapa mereka melakukannya" : p.b > 0.5 ? "amalan: apa yang mereka lakukan" : "produk: apa yang mereka hasilkan"; }
      case 'story': return `petunjuk: ayat ${M.STORY.clue.map(i => i + 1).join(', ')}
tersirat: ayat ${M.STORY.infer + 1}`;
      case 'mail': return `jawapan: ayat ${M.MAIL.turn + 1}
dilembutkan oleh ${M.MAIL.soft.map(i => i + 1).join(' and ')}`;
      case 'chart': return `${M.SURVEY.n} pelajar (hipotesis)
${M.SURVEY.rows[M.CHART_KEY][1]}: ${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'guide': { const k = lit(M.guideU(M.U(s, 'guide'))); return `${M.GUIDE.steps.length} steps\n${k < 0 ? "hidangan dahulu" : `langkah ${k + 1}: ${M.GUIDE.steps[k][1]}`}`; }
      case 'dance': return "tarian persegi\nkesihatan dan teman · bunyi bising";
      case 'aspect': { const a = M.ASPECT.find(x => x.key === page.lit) ?? M.ASPECT[0]; return `${a.p} ${pinyin(a.py)}\n${a.name}`; }
      case 'compare': { const c = M.COMPARE[M.turn(s, 'compare', M.COMPARE.length).k]; return `${c.form}\n${c.en}`; }
      case 'de': { const d = M.DE[M.turn(s, 'de', M.DE.length).k]; return `${pinyin(d.py)}\n${d.en}`; }
      case 'qa': return `soalan ${M.qaU(M.U(s, 'qa')).k + 1} daripada ${M.QA.qs.length}
didengar ${M.QA.plays} kali · ${M.QA.seconds} s untuk menjawab`;
      case 'speak': return `bersedia ${M.SPEAK.prep} min · membentang ${M.SPEAK.talk} min
kemudian 4 jawapan × ${M.SPEAK.answer * 60} s`;
    }
    return '';
  },
});
