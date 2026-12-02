// Chapter 6: the sustained investigation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const rule = (s, row) => { const c = M.cycle(s, `row${row}`, M.CASES[row].length), x = M.CASES[row][c.k], n = M.stopAt(x.ans); return `${x.ans.slice(0, n + 1).map(a => a ? 'yes' : 'no').join(' → ')}
पंक्ति ${row}: स्कोर ${M.score(row, x.ans)}`; };

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['tags'], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.wallShown(M.U(s, 'wall')); return k ? `छवि ${k} / ${M.SI.images}: ${M.WALL[k - 1].kind}
स्कोर का ${M.SI.share}%` : `${M.SI.images} छवियाँ
स्कोर का ${M.SI.share}%`; }
      case 'sort': { const st = M.STATEMENTS[M.cycle(s, 'sort', M.STATEMENTS.length).k]; return `${st.inquiry ? 'inquiry' : "विषय या टॉपिक: पंक्ति A देती है 1"}\n${st.why}`; }
      case 'qtree': { const i = Math.min(Math.floor(M.U(s, 'qtree') / 0.3), M.QUESTS.length - 1); return `जाँच का संस्करण ${i + 1} (${M.QUESTS[i].when})
काल्पनिक`; }
      case 'thumbs': return `${M.THUMBS} संभावनाएँ · ${M.RANKED.length} क्रमित · 1 आगे बढ़ाई गई
काल्पनिक`;
      case 'select': return `${M.MATERIAL.name}
सामग्री → प्रक्रिया और विचार के प्रश्न`;
      case 'per': return `${M.perPhase(M.U(s, 'per'))}
एक बार में एक चर`;
      case 'doc': return `प्रक्रिया और ब्योरे की छवियाँ: आकार लागू नहीं
तैयार कृति: ${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in`;
      case 'mpi': { const k = M.mpiAt(M.U(s, 'mpi')).k; return `पंक्ति C: ${k + 1}
${M.MPI_STATES[k]}`; }
      case 'rowA': return rule(s, 'A');
      case 'rowB': return rule(s, 'B');
      case 'rowCD': return `${rule(s, 'C').split('\n')[1]} · ${rule(s, 'D').split('\n')[1]}
केवल दृश्य प्रमाण`;
      case 'weights': { const p = M.PORTFOLIOS[M.cycle(s, 'weights', M.PORTFOLIOS.length).k]; return `${M.ROWS.map(r => `${r} ${p.s[r]}`).join('  ')}\nweights ${M.ROWS.map(r => `${M.WEIGHT[r]}%`).join(' · ')}`; }
      case 'write': return `प्रश्न: प्रत्येक के ${M.SI.prompt} अक्षर
प्रति छवि: ${M.FIELDS.filter(f => f.max).map(f => f.max).join(' · ')}`;
      case 'ai': { const i = Math.round(Math.min(Math.max((M.U(s, 'ai') - 0.04) / 0.76, 0), 1) * (M.PHASES.length - 1)); return `${M.PHASES[i]}
जनरेटिव AI ${M.genAllowed(i) ? 'allowed' : 'prohibited'} · गैर-जनरेटिव संपादन की अनुमति`; }
      case 'year': { const k = M.yearMonth(M.U(s, 'year')); return `${M.PLAN[k].m}: ${M.SI.images} में से ${M.PLAN_CUM[k]} छवियाँ
समय-सीमा ${M.DEADLINE}`; }
    }
    return '';
  },
});
