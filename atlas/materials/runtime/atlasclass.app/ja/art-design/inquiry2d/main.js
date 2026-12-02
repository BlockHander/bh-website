// Chapter 6: the sustained investigation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const rule = (s, row) => { const c = M.cycle(s, `row${row}`, M.CASES[row].length), x = M.CASES[row][c.k], n = M.stopAt(x.ans); return `${x.ans.slice(0, n + 1).map(a => a ? 'yes' : 'no').join(' → ')}
${row}行目：${M.score(row, x.ans)}点`; };

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['tags'], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.wallShown(M.U(s, 'wall')); return k ? `${M.SI.images}枚中${k}枚目の画像：${M.WALL[k - 1].kind}
得点の${M.SI.share}%` : `${M.SI.images}枚の画像
得点の${M.SI.share}%`; }
      case 'sort': { const st = M.STATEMENTS[M.cycle(s, 'sort', M.STATEMENTS.length).k]; return `${st.inquiry ? 'inquiry' : "テーマまたはトピック：行Aは1点を与える"}\n${st.why}`; }
      case 'qtree': { const i = Math.min(Math.floor(M.U(s, 'qtree') / 0.3), M.QUESTS.length - 1); return `探究の${i + 1}番目のバージョン（${M.QUESTS[i].when}）
仮想の例`; }
      case 'thumbs': return `${M.THUMBS}の可能性 · ${M.RANKED.length}に順位づけ · 1つを追求
仮想の例`;
      case 'select': return `${M.MATERIAL.name}
素材 → プロセスとアイデアの問い`;
      case 'per': return `${M.perPhase(M.U(s, 'per'))}
一度に1つの変数`;
      case 'doc': return `プロセス画像とディテール画像：サイズは該当なし
完成作品：${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} インチ`;
      case 'mpi': { const k = M.mpiAt(M.U(s, 'mpi')).k; return `行C：${k + 1}
${M.MPI_STATES[k]}`; }
      case 'rowA': return rule(s, 'A');
      case 'rowB': return rule(s, 'B');
      case 'rowCD': return `${rule(s, 'C').split('\n')[1]} · ${rule(s, 'D').split('\n')[1]}
視覚的な証拠のみ`;
      case 'weights': { const p = M.PORTFOLIOS[M.cycle(s, 'weights', M.PORTFOLIOS.length).k]; return `${M.ROWS.map(r => `${r} ${p.s[r]}`).join('  ')}\nweights ${M.ROWS.map(r => `${M.WEIGHT[r]}%`).join(' · ')}`; }
      case 'write': return `プロンプト：それぞれ${M.SI.prompt}文字
画像ごと：${M.FIELDS.filter(f => f.max).map(f => f.max).join(' · ')}`;
      case 'ai': { const i = Math.round(Math.min(Math.max((M.U(s, 'ai') - 0.04) / 0.76, 0), 1) * (M.PHASES.length - 1)); return `${M.PHASES[i]}
生成AI ${M.genAllowed(i) ? 'allowed' : 'prohibited'} · 生成を伴わない編集は可`; }
      case 'year': { const k = M.yearMonth(M.U(s, 'year')); return `${M.PLAN[k].m}：${M.SI.images}枚中${M.PLAN_CUM[k]}枚の画像
締め切り ${M.DEADLINE}`; }
    }
    return '';
  },
});
