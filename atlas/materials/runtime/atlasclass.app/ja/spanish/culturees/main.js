// Chapter 2: language and culture, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const last = (arr, f) => { let k = -1; arr.forEach((v, i) => { if (f(v)) k = i; }); return k; };

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const p = M.mapU(M.U(s, 'map')); return p.back > 0.5 || p.gen < 0.5 ? "だれが vos と言い、だれが vosotros と言うか" : p.vos > 0.5 ? `vos:${M.VOSEO.general.length} か国、さらに ${M.VOSEO.partial.length} か国の一部
vosotros:スペイン` : p.part > 0.5 ? `さらに ${M.VOSEO.partial.length} か国の一部で、vos が tú と並ぶ` : `vos:${M.VOSEO.general.length} か国で一般的`; }
      case 'reg': { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return `${x.en}: ${x.form}\n${x.es}`; }
      case 'vos': { const k = M.turn(s, 'vos', M.YOU.length).k; return `${M.YOU[k]}: ${M.FORMS[k].join(', ')}\n${M.WHERE[k]}`; }
      case 'article': return `聴衆:メデジンに着いた学生たち
親への usted:${M.CHART.rows[3][1]}%(仮のデータ)`;
      case 'report': { const p = M.reportU(M.U(s, 'report')); return p.tie > 0.5 && p.back < 0.5 ? `一致する：${M.AGREE}` : M.VIEWS.map(v => `${v.en}: ${v.tone}`).join('\n'); }
      case 'poem': { const p = M.poemU(M.U(s, 'poem')); return `${M.POEM.who}, ${M.POEM.title}\n${p.gone > 0.5 && p.out < 0.5 ? "戻らないもの" : "戻るもの"}`; }
      case 'line': { const p = M.lineU(M.U(s, 'line')), k = last(p.points, v => v > 0.5); return k < 0 ? "場面:線過去\n進行していたこと" : `出来事:点過去
${M.STORY.filter(x => x.at !== undefined)[k].verb}`; }
      case 'past': { const k = M.turn(s, 'past', 6).k; return `${M.PERSONS[k]}\n${M.PRET[k]} · ${M.IMPF[k]}`; }
      case 'idioms': { const d = M.IDIOMS[M.turn(s, 'idioms', M.IDIOMS.length).k]; return `${d.es.join(' ')}\n${d.means}`; }
      case 'words': { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return `${w.en}\n${M.PLACES.map((p, i) => `${p}: ${w.w[i]}`).join(' · ')}`; }
      case 'marks': { const k = last(M.marksU(M.U(s, 'marks')).fix, v => v > 0.5); return k < 0 ? M.MARKS.wrong.join(' ') : `${M.MARKS.right.join(' ')}\n${M.MARKS.fixes[k][1]}`; }
      case 'essay': { const k = last(M.essayU(M.U(s, 'essay')), v => v > 0.5); return k < 0 ? `${M.ESSAY.length} paragraphs` : `${M.ESSAY[k].part}
始まりは：${M.ESSAY[k].es}`; }
      case 'sources': { const k = last(M.sourcesU(M.U(s, 'sources')), v => v > 0.5); return k < 0 ? "三つの資料、三つの主張" : `${M.SOURCES[k].name} (${M.SOURCES[k].kind})\n${M.SOURCES[k].cite}`; }
      case 'compare': { const k = last(M.compareU(M.U(s, 'compare')), v => v > 0.5); return k < 0 ? "二つの祝祭" : `${M.COMPARE.rows[k].aspect}\n${M.COMPARE.rows[k].l} · ${M.COMPARE.rows[k].r}`; }
    }
    return '';
  },
});
