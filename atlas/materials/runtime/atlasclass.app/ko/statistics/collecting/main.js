// Chapter 3: collecting data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const n = M.POP.n;
const methodLine = (key, idx, name) => (s => { const k = M.shownOf(key, M.clk(s, key)), [len] = M.METHOD_RUN[key]; return `${name}\n${k < len ? `선택 중… ${len} 중 ${k}` : `p̂ = ${f2(M.phatOf(idx))}   p = ${M.P}`}`; });
const methods = {
  srs: methodLine('srs', M.SRS_IDX, `크기 ${n}인 단순 무작위 표본: 번호 001–${M.N}, 난수표 사용`),
  strat: methodLine('strat', M.STRAT.flat(), `층화: 각 학년에서 ${M.STRAT_N}명`),
};

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pop': { const st = M.popAt(M.clk(s, 'pop')), k = Math.min(st.k, M.KPOP - 1); return `표본 ${M.KPOP}개 중 ${k + 1}번째: ${n}명 중 ${Math.round(M.PHATS[k] * n)}명이 운전면허 보유, p̂ = ${f2(M.PHATS[k])}
모수 p = ${M.COUNT}/${M.N} = ${M.P}`; }
      case 'obs': return `충분히 쉼, 커피 | 안 마심
직접 선택: ${M.OBS_COUNTS.obs[0]} | ${M.OBS_COUNTS.obs[1]}    무작위: ${M.OBS_COUNTS.exp[0]} | ${M.OBS_COUNTS.exp[1]}`;
      case 'srs': case 'strat': return methods[page.scene](s);
      case 'bias': return M.STRIPS.map(S => `${S.name}: 평균 p̂ ${f2(S.m)}`).join('\n');
      case 'exp': return `카페인 x̄ = ${f1(M.MCAF)} ms   위약 x̄ = ${f1(M.MPLA)} ms
차이 ${f1(M.DIFF)} ms`;
      case 'block': return `블록 1, 커피를 마시는 사람: 카페인 ${M.BLOCK.drinkers / 2}명, 위약 ${M.BLOCK.drinkers / 2}명
블록 2, 커피를 마시지 않는 사람: 카페인 ${(M.BLOCK.n - M.BLOCK.drinkers) / 2}명, 위약 ${(M.BLOCK.n - M.BLOCK.drinkers) / 2}명`;
      case 'pairs': return `${M.PAIR_ORDER.first}명은 카페인을 먼저, ${M.PAIRS.n - M.PAIR_ORDER.first}명은 위약을 먼저 받음
평균 차이(위약 − 카페인) ${f1(M.PD_MEAN)} ms`;
      case 'rand': { const st = M.randAt(M.clk(s, 'rand')), k = st.held ? M.RAND.R : Math.min(st.k, M.RAND.R - 1) + 1; return `재섞기 ${M.RAND.R}번 중 ${k}번
관측값 ${f1(M.DIFF)} ms 이상으로 큰 경우: ${M.RDIFFS.slice(0, k).filter(d => d >= M.DIFF).length}`; }
      case 'scope': return "무작위 추출 → 모집단으로 일반화\n무작위 배정 → 인과관계";
    }
    return '';
  },
});
