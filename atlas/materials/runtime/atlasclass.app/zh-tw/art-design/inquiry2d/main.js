// Chapter 6: the sustained investigation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const rule = (s, row) => { const c = M.cycle(s, `row${row}`, M.CASES[row].length), x = M.CASES[row][c.k], n = M.stopAt(x.ans); return `${x.ans.slice(0, n + 1).map(a => a ? 'yes' : 'no').join(' → ')}
第 ${row} 列：分數 ${M.score(row, x.ans)}`; };

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['tags'], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.wallShown(M.U(s, 'wall')); return k ? `第 ${k} 張影像，共 ${M.SI.images} 張：${M.WALL[k - 1].kind}
${M.SI.share}% 的分數` : `${M.SI.images} 張影像
${M.SI.share}% 的分數`; }
      case 'sort': { const st = M.STATEMENTS[M.cycle(s, 'sort', M.STATEMENTS.length).k]; return `${st.inquiry ? 'inquiry' : "主題或題材：A 列給 1 分"}\n${st.why}`; }
      case 'qtree': { const i = Math.min(Math.floor(M.U(s, 'qtree') / 0.3), M.QUESTS.length - 1); return `探究的第 ${i + 1} 版（${M.QUESTS[i].when}）
假設的`; }
      case 'thumbs': return `${M.THUMBS} 種可能 · ${M.RANKED.length} 種排出名次 · 1 種被追求
假設的`;
      case 'select': return `${M.MATERIAL.name}
媒材 → 過程與想法的問題`;
      case 'per': return `${M.perPhase(M.U(s, 'per'))}
一次只改一個變項`;
      case 'doc': return `過程影像與細節影像：尺寸不適用
完成作品：${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} 英寸`;
      case 'mpi': { const k = M.mpiAt(M.U(s, 'mpi')).k; return `C 列：${k + 1}
${M.MPI_STATES[k]}`; }
      case 'rowA': return rule(s, 'A');
      case 'rowB': return rule(s, 'B');
      case 'rowCD': return `${rule(s, 'C').split('\n')[1]} · ${rule(s, 'D').split('\n')[1]}
只看視覺證據`;
      case 'weights': { const p = M.PORTFOLIOS[M.cycle(s, 'weights', M.PORTFOLIOS.length).k]; return `${M.ROWS.map(r => `${r} ${p.s[r]}`).join('  ')}\nweights ${M.ROWS.map(r => `${M.WEIGHT[r]}%`).join(' · ')}`; }
      case 'write': return `提示：每個 ${M.SI.prompt} 個字元
每張影像：${M.FIELDS.filter(f => f.max).map(f => f.max).join(' · ')}`;
      case 'ai': { const i = Math.round(Math.min(Math.max((M.U(s, 'ai') - 0.04) / 0.76, 0), 1) * (M.PHASES.length - 1)); return `${M.PHASES[i]}
生成式 AI ${M.genAllowed(i) ? 'allowed' : 'prohibited'} · 允許非生成式的編修`; }
      case 'year': { const k = M.yearMonth(M.U(s, 'year')); return `${M.PLAN[k].m}：${M.PLAN_CUM[k]} 張影像，共 ${M.SI.images} 張
截止日 ${M.DEADLINE}`; }
    }
    return '';
  },
});
