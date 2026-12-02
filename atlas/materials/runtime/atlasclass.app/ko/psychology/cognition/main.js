// Chapter 2: cognition, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stores': return `자극 ${M.STORE.n}개 → 주의 ${M.STORE_ATT}개 → 부호화 ${M.STORE_LTM}개
다중저장모형의 예시 그림`;
      case 'gestalt': { const g = M.GESTALT[M.part(s, 'gestalt', 4).k]; return `${g.name}
똑같은 원반 ${M.GRID * M.GRID}개`; }
      case 'attend': return `센 패스 수: ${M.passCount(M.U(s, 'attend'))}
절반 정도가 고릴라를 알아챔`;
      case 'depth': { const d = M.depthD(M.U(s, 'depth')); return `거리 ${d.toFixed(1)}단위
수렴각 ${M.convergence(d).toFixed(0)}°`; }
      case 'proto': { const p = M.PROBES[M.part(s, 'proto', 3).k]; return `${p.name}은(는) 새일까?
${p.yes ? 'yes, ' : ''}${p.speed}`; }
      case 'search': { const p = M.part(s, 'search', 2); return `${p.k ? 'heuristic' : 'algorithm'}: ${M.searchOpen(p.k, p.u)}번 확인
${M.SEARCH.n}개의 가능성 중`; }
      case 'coins': { const n = M.flipsLanded(M.U(s, 'coins')); return `${n ? `run: ${M.runOf(n)} ${M.FLIPS[n - 1] === 'H' ? 'heads' : 'tails'}` : 'flipping'}
다음 던지기: 앞면 ${pc(M.P_HEADS)}`; }
      case 'wm': return `중앙 집행기 → ${M.WM[M.part(s, 'wm', 2).k].name.toLowerCase()}
${M.WM[M.part(s, 'wm', 2).k].text}`;
      case 'chunk': return M.chunkW(M.U(s, 'chunk')) < 0.5 ? `글자 ${M.LETTERS.length}개
폭 ${M.MILLER.span} ± ${M.MILLER.pm}` : `덩이 ${M.CHUNKS.length}개
폭 ${M.MILLER.span} ± ${M.MILLER.pm}`;
      case 'serial': return M.serialU(M.U(s, 'serial')).late > 0.5 ? "지연 후: 최신 효과 사라짐\n가상의 자료" : "즉시 회상: 초두 효과와 최신 효과\n가상의 자료";
      case 'decay': { const t = M.decayT(M.U(s, 'decay')); return `지연 ${t.toFixed(1)}초, 시연 차단
회상 ${Math.round(M.recallAt(t))}% (예시)`; }
      case 'context': return `같은 장소: ${M.CTX.filter(c => c.learn === c.test).map(c => c.words).join(', ')}단어
다른 장소: ${M.CTX.filter(c => c.learn !== c.test).map(c => c.words).join(', ')} (가상의 자료)`;
      case 'forget': { const k = M.ebbShown(M.U(s, 'forget')); return k ? `${M.EBB_T[k - 1]} 후: 절약률 ${M.EBB[k - 1][1]}%
에빙하우스, 1885` : "재학습 시 절약률\n에빙하우스, 1885"; }
      case 'interfere': { const g = M.INTERFERE[M.part(s, 'interfere', 2).k]; return `${g.name}\n${g.text}`; }
      case 'loftus': return `깨진 유리를 보았다고 답함 (실제로는 없었음)
${M.GLASS.map(g => `${g.verb}: ${g.yes}/${g.n}`).join(' · ')}`;
      case 'g': return "각 점수 = g + s\n예시 그림";
      case 'normal': { const b = M.BANDS[M.part(s, 'normal', 3).k]; return `${M.IQ.mean - b.k * M.IQ.sd}–${M.IQ.mean + b.k * M.IQ.sd}: 점수의 ${b.pct}%
평균 ${M.IQ.mean}, 표준편차 ${M.IQ.sd}`; }
      case 'target': return "서로 가깝게 모임: 신뢰도 높음\n과녁 중심에 맞음: 타당도 높음";
    }
    return '';
  },
});
