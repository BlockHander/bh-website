// Chapter 6: literary argument, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'arch': return page.lit === 'bare' ? "commentary 없는 근거는\n주장을 떠받치지 못한다" : "thesis ← 주장 ← 근거\ncommentary가 각각을 다음 것에 묶는다";
      case 'claim': return M.U(s, 'claim') < 0.44 ? "요약: 줄마다, 계속 다시 이야기한다" : `주장: 세부 내용 ${M.CHARIOT_EV.length}개를 결합하여 세움`;
      case 'defend': { const st = M.STATEMENTS[M.stateAt(s).k]; return `${st.key === 'claim' ? 'interpretation' : st.key === 'taste' ? 'preference' : st.key === 'wrong' ? 'misreading' : 'fact'}\n${st.verdict}`; }
      case 'para': { const n = Math.min(Math.floor(M.U(s, 'para') / 0.86 * M.PARA.length), M.PARA.length - 1); return `${M.PARA.length}개 문장 중 ${n + 1}번째: ${M.PARA[n].role}`; }
      case 'loop': { const p = M.loopU(M.U(s, 'loop')); return p.turn < 0.5 ? (p.test > 0 ? "텍스트가 그 독해에 맞선다" : "근거 → 첫 독해 → 텍스트로 되돌아감") : "독해가 수정되고, 근거가 맞는다"; }
      case 'thesis': return "왼쪽: 기법을 나열한다\n오른쪽: 각 부분이 이어지는 주장";
      case 'path': return `주장 ${M.PATH.length}개가 순서대로 → thesis`;
      case 'embed': { const u = M.USES[M.useAt(s)]; return `근거는 ${u.key}할 수 있다:
${u.how}`; }
      case 'cohere': return page.lit === 'punct' ? M.PUNCT.map(p => `${p.mark} ${p.name}`).join(' · ') : "and, but: 대등 · although, because: 종속";
      case 'clock': { const m = M.clockMin(M.U(s, 'clock')), c = M.CLOCK[M.phaseAt(m)]; return `${M.CLOCK_MIN}분 중 ${Math.floor(m)}분
${c.name} (${c.min}분)`; }
      case 'prompt': return `산문 지문: ${M.LEN.prose[0]}–${M.LEN.prose[1]}단어
빨강: 해마다 바뀌는 것`;
      case 'whole': return M.wholeU(M.U(s, 'whole')).tie < 0.05 ? "요약: and then … and then …" : `순간 ${M.WHOLE.length}개 → 작품 전체에 대한 하나의 해석`;
      case 'rubric': { const e = M.ESSAYS[M.essayAt(s).k]; return `${e.name}: ${M.MAX}점 중 ${M.total(e)}점
thesis ${e.s[0]} · 근거와 commentary ${e.s[1]} · sophistication ${e.s[2]}`; }
    }
    return '';
  },
});
