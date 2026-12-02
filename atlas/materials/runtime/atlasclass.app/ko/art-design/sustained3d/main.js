// Chapter 5: the Sustained Investigation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const kind = p => p.kind === 'work' ? 'work' : p.kind === 'process' ? "과정 기록" : 'detail';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.wallCount(M.U(s, 'wall')); return `이미지 ${M.N_IMAGES}장 중 ${k}장${k ? `: ${kind(M.PLAN[k - 1])}` : ''}
포트폴리오 점수의 ${Math.round(100 * M.SHARE.si)}%`; }
      case 'fields': { const w = M.fieldsU(M.U(s, 'fields')), [n, max] = M.FIELDS[1]; return `${n.toLowerCase()}: ${max}자 중 ${Math.round(M.EX_LEN[n] * w)}자
크기 ${M.sizeStr(M.PLAN[M.EX_I])}`; }
      case 'practice': { const a = M.pracAt(M.U(s, 'practice')); return `시도 ${M.WOB.length}회 중 ${a.k + 1}회째, 코일 ${M.COILS}개 중 ${a.coils}번째
흔들림 ±${M.WOB[a.k]} mm`; }
      case 'experiment': return `${M.TESTS[M.testAt(s).k].q}
대조군은 그대로 둠`;
      case 'revise': { const u = M.U(s, 'revise'); return `${M.reviseStep(u)}
원하는 상태와의 차이 ${Math.round(100 * M.gapOf(u))}%`; }
      case 'path': { const k = M.pathAt(M.U(s, 'path')), p = M.PLAN[k]; return `이미지 ${M.N_IMAGES}장 중 ${k + 1}번째: ${kind(p)}
크기 ${M.sizeStr(p)}`; }
      case 'writing': { const u = M.U(s, 'writing'); return M.DRAFTS.map((d, j) => `프롬프트 ${j + 1}: ${M.PROMPT_MAX}자 중 ${M.charsAt(d, u)}자`).join('\n'); }
      case 'rubric': { const { k, u } = M.rubAt(s); return `${M.ROWS.map(r => `${r.key} ${M.tokenAt(r, k, u).drop > 0.9 ? M.tokenAt(r, k, u).sc : '·'}`).join('  ')}
각 행은 1~3점으로 따로 채점`; }
      case 'ai': { const k = M.aiAt(s).k; return k < M.STAGES.length ? `${M.STAGES[k]}에서의 생성형 AI: 허용
출처를 밝히고 프롬프트에 서술할 것` : "최종 작품에서의 생성형 AI: 허용되지 않음\n학생이 만든 부분만 채점"; }
    }
    return '';
  },
});
