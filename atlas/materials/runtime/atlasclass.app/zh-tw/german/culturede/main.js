// Chapter 2: language and culture, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const last = (arr, f) => { let k = -1; arr.forEach((v, i) => { if (f(v)) k = i; }); return k; };
const ALL = [...M.REGIONS, ...M.PINS];

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.regionNow(M.U(s, 'map')); return `說德語的歐洲
${k < 0 ? "一個問候語，一個地區一個地區來看" : `${ALL[k].name}: ${ALL[k].hi}`}`; }
      case 'reg': { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return `${x.en}: ${x.form}\n${x.de}`; }
      case 'words': { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return `${w.en}\n${M.PLACES.map((p, i) => `${p}: ${w.w[i]}`).join(' · ')}`; }
      case 'article': return `讀者：新學徒，用 du 稱呼
和老闆用 du 的比例：${M.CHART.rows[2][1]}%（虛構）`;
      case 'report': { const p = M.reportU(M.U(s, 'report')); return p.tie > 0.5 && p.back < 0.5 ? `它們一致：${M.AGREE}` : M.VIEWS.map(v => `${v.en}: ${v.tone}`).join('\n'); }
      case 'poem': { const p = M.poemU(M.U(s, 'poem')); return `${M.POEM.who}, ${M.POEM.title}\n${p.you > 0.5 && p.out < 0.5 ? "轉向「你」" : "世界的寂靜"}`; }
      case 'klammer': { const t = M.turn(s, 'klammer', 2), k = M.KLAMMER[t.k], go = M.klammerU(t.u).go > 0.5; return go ? `${k.perf.map(i => k.words[i]).join(' ')}.\n${k.words[k.aux]} second, ${k.words[k.part]} last` : `${k.now.map(i => k.words[i]).join(' ')}.\nthe present`; }
      case 'aux': { const k = M.turn(s, 'aux', 6).k; return `${M.PERSONS[k]}
haben: ${M.HABEN[k]} · sein: ${M.SEIN[k]}`; }
      case 'line': { const p = M.lineU(M.U(s, 'line')), k = last(p.posts, v => v > 0.5); return k < 0 ? "一個夜晚，講兩次" : p.spoken > 0.5 ? `spoken: ${M.STORY[k].perf}` : `written: ${M.STORY[k].prat}`; }
      case 'idioms': { const d = M.IDIOMS[M.turn(s, 'idioms', M.IDIOMS.length).k]; return `${d.de.join(' ')}\n${d.means}`; }
      case 'marks': { const k = last(M.marksU(M.U(s, 'marks')).fix, v => v > 0.5); return k < 0 ? M.MARKS.wrong.join(' ') : `${M.MARKS.right.join(' ')}\n${M.MARKS.fixes[k][1]}`; }
      case 'sources': { const k = last(M.sourcesU(M.U(s, 'sources')), v => v > 0.5); return k < 0 ? "三個資料來源，三項主張" : `${M.SOURCES[k].name} (${M.SOURCES[k].kind})\n${M.SOURCES[k].cite}`; }
      case 'compare': { const k = last(M.compareU(M.U(s, 'compare')), v => v > 0.5); return k < 0 ? "兩種聖誕節" : `${M.COMPARE.rows[k].aspect}\n${M.COMPARE.rows[k].l} · ${M.COMPARE.rows[k].r}`; }
    }
    return '';
  },
});
