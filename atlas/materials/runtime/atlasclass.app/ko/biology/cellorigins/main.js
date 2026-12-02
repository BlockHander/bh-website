// Chapter 9: origins of cells and viruses (HL), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 5.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return "원시 세포가 자라서 분열합니다";
      case 'earth': { const t = M.ageAt(c); return `${f(t, 2)}십억 년 전 = ${M.hhmm(M.clockOf(t))}`; }
      case 'mu': return `${M.MU.days}일 중 ${f(M.muDay(c), 1)}일째`;
      case 'rna': return `뉴클레오타이드 ${M.RNA.seq.length}개 중 ${M.copied(c)}개 복사됨`;
      case 'proto': return "지방산이 모여 막을 이룹니다";
      case 'luca': return "LUCA → 세균, 고세균, 진핵생물";
      case 'strom': return `연 약 ${M.STROM.mm} mm`;
      case 'vstruct': return "캡시드, 유전체, 그리고 때로는 외피";
      case 'vdiv': return "나선형 · 정이십면체형 · 머리와 꼬리형";
      case 'lytic': return M.lyticStep(c);
      case 'lyso': return M.lysoStep(c);
      case 'vorig': return "탈출 · 퇴화 · 바이러스 우선";
      case 'drift': { const g = M.driftGen(c); return `세대 ${f(g, 1)}   새 변이체 ${Math.round(M.share(g) * 100)}%`; }
      default: return '';
    }
  },
});
