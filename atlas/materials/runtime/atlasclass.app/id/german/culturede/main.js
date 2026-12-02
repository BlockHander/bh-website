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
      case 'map': { const k = M.regionNow(M.U(s, 'map')); return `Eropa berbahasa Jerman
${k < 0 ? "sebuah sapaan, wilayah demi wilayah" : `${ALL[k].name}: ${ALL[k].hi}`}`; }
      case 'reg': { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return `${x.en}: ${x.form}\n${x.de}`; }
      case 'words': { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return `${w.en}\n${M.PLACES.map((p, i) => `${p}: ${w.w[i]}`).join(' · ')}`; }
      case 'article': return `audiens: calon peserta magang baru, disapa dengan du
sang atasan dengan du: ${M.CHART.rows[2][1]}% (fiktif)`;
      case 'report': { const p = M.reportU(M.U(s, 'report')); return p.tie > 0.5 && p.back < 0.5 ? `mereka setuju: ${M.AGREE}` : M.VIEWS.map(v => `${v.en}: ${v.tone}`).join('\n'); }
      case 'poem': { const p = M.poemU(M.U(s, 'poem')); return `${M.POEM.who}, ${M.POEM.title}\n${p.you > 0.5 && p.out < 0.5 ? "peralihan ke “kamu”" : "keheningan dunia"}`; }
      case 'klammer': { const t = M.turn(s, 'klammer', 2), k = M.KLAMMER[t.k], go = M.klammerU(t.u).go > 0.5; return go ? `${k.perf.map(i => k.words[i]).join(' ')}.\n${k.words[k.aux]} second, ${k.words[k.part]} last` : `${k.now.map(i => k.words[i]).join(' ')}.\nthe present`; }
      case 'aux': { const k = M.turn(s, 'aux', 6).k; return `${M.PERSONS[k]}
haben: ${M.HABEN[k]} · sein: ${M.SEIN[k]}`; }
      case 'line': { const p = M.lineU(M.U(s, 'line')), k = last(p.posts, v => v > 0.5); return k < 0 ? "satu malam, diceritakan dua kali" : p.spoken > 0.5 ? `spoken: ${M.STORY[k].perf}` : `written: ${M.STORY[k].prat}`; }
      case 'idioms': { const d = M.IDIOMS[M.turn(s, 'idioms', M.IDIOMS.length).k]; return `${d.de.join(' ')}\n${d.means}`; }
      case 'marks': { const k = last(M.marksU(M.U(s, 'marks')).fix, v => v > 0.5); return k < 0 ? M.MARKS.wrong.join(' ') : `${M.MARKS.right.join(' ')}\n${M.MARKS.fixes[k][1]}`; }
      case 'sources': { const k = last(M.sourcesU(M.U(s, 'sources')), v => v > 0.5); return k < 0 ? "tiga sumber, tiga klaim" : `${M.SOURCES[k].name} (${M.SOURCES[k].kind})\n${M.SOURCES[k].cite}`; }
      case 'compare': { const k = last(M.compareU(M.U(s, 'compare')), v => v > 0.5); return k < 0 ? "dua perayaan Natal" : `${M.COMPARE.rows[k].aspect}\n${M.COMPARE.rows[k].l} · ${M.COMPARE.rows[k].r}`; }
    }
    return '';
  },
});
