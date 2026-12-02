// Chapter 6: the sustained investigation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const rule = (s, row) => { const c = M.cycle(s, `row${row}`, M.CASES[row].length), x = M.CASES[row][c.k], n = M.stopAt(x.ans); return `${x.ans.slice(0, n + 1).map(a => a ? 'yes' : 'no').join(' → ')}
${row}행: ${M.score(row, x.ans)}점`; };

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['tags'], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.wallShown(M.U(s, 'wall')); return k ? `이미지 ${M.SI.images}장 중 ${k}번째: ${M.WALL[k - 1].kind}
점수의 ${M.SI.share}%` : `이미지 ${M.SI.images}장
점수의 ${M.SI.share}%`; }
      case 'sort': { const st = M.STATEMENTS[M.cycle(s, 'sort', M.STATEMENTS.length).k]; return `${st.inquiry ? 'inquiry' : "주제 또는 소재: A행은 1점을 줍니다"}\n${st.why}`; }
      case 'qtree': { const i = Math.min(Math.floor(M.U(s, 'qtree') / 0.3), M.QUESTS.length - 1); return `탐구의 ${i + 1}번째 버전(${M.QUESTS[i].when})
가상의 예`; }
      case 'thumbs': return `가능성 ${M.THUMBS}개 · 순위 ${M.RANKED.length}개 · 1개 추구
가상의 예`;
      case 'select': return `${M.MATERIAL.name}
재료 → 과정과 아이디어에 관한 질문`;
      case 'per': return `${M.perPhase(M.U(s, 'per'))}
한 번에 한 변수씩`;
      case 'doc': return `과정 이미지와 세부 이미지: 크기 해당 없음
완성 작품: ${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]}인치`;
      case 'mpi': { const k = M.mpiAt(M.U(s, 'mpi')).k; return `C행: ${k + 1}
${M.MPI_STATES[k]}`; }
      case 'rowA': return rule(s, 'A');
      case 'rowB': return rule(s, 'B');
      case 'rowCD': return `${rule(s, 'C').split('\n')[1]} · ${rule(s, 'D').split('\n')[1]}
시각적 증거만 해당`;
      case 'weights': { const p = M.PORTFOLIOS[M.cycle(s, 'weights', M.PORTFOLIOS.length).k]; return `${M.ROWS.map(r => `${r} ${p.s[r]}`).join('  ')}\nweights ${M.ROWS.map(r => `${M.WEIGHT[r]}%`).join(' · ')}`; }
      case 'write': return `질문: 각각 ${M.SI.prompt}자
이미지당: ${M.FIELDS.filter(f => f.max).map(f => f.max).join(' · ')}`;
      case 'ai': { const i = Math.round(Math.min(Math.max((M.U(s, 'ai') - 0.04) / 0.76, 0), 1) * (M.PHASES.length - 1)); return `${M.PHASES[i]}
생성형 AI ${M.genAllowed(i) ? 'allowed' : 'prohibited'} · 비생성형 편집은 허용`; }
      case 'year': { const k = M.yearMonth(M.U(s, 'year')); return `${M.PLAN[k].m}: 이미지 ${M.SI.images}장 중 ${M.PLAN_CUM[k]}장
마감 ${M.DEADLINE}`; }
    }
    return '';
  },
});
