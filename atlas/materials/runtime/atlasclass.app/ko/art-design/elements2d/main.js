// Chapter 1: the elements of 2-D design, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'intro': return `${M.introStage(M.U(s, 'intro'))}
점 → 선 → 형 → 명도`;
      case 'vocab': { const e = M.ELEMENTS[M.cycle(s, 'vocab', M.ELEMENTS.length).k]; return `${e.name}: ${e.is}
요소 ${M.ELEMENTS.length}개 · 원리 ${M.PRINCIPLES.length}개`; }
      case 'point': { const u = M.U(s, 'point'); return `줄: 점 ${M.ROW_N}개 중 ${M.rowShown(u)}개 · 점묘: 점 ${M.STIP.n}개 중 ${M.stipShown(u)}개
한 영역에 점이 많을수록 톤이 어두워짐`; }
      case 'lines': { const l = M.LINES[M.cycle(s, 'lines', M.LINES.length).k]; return `${l.name}\n${l.is}`; }
      case 'weight': { const u = M.U(s, 'weight'), x = M.penAt(u), a = M.angleAt(u); return `필압 ${pc(M.pressure(x))}: 반폭 ${M.weightAt(x).toFixed(2)}
선 ${Math.round(a)}°: ${M.dirOf(a)}`; }
      case 'shape': { const m = M.organicAt(M.U(s, 'shape')); return `기하학적인 것에서 유기적인 것까지 ${pc(m)}
가장자리만 변함`; }
      case 'posneg': return M.liftAt(M.U(s, 'posneg')) > 0.5 ? "양의 형이 떠오름\n음의 형이 남음: 그것도 하나의 형" : "양의 형과 음의 형\n모든 가장자리를 공유함";
      case 'layers': return M.spreadAt(M.U(s, 'layers')) > 0.5 ? `면 ${M.LAYERS.length}장이 떨어져 있음
앞면이 중간 면을 덮고 중간 면이 뒷면을 덮음` : `면 ${M.LAYERS.length}장이 납작하게 눌림
화면 하나`;
      case 'form': { const t = M.lightAt(M.U(s, 'form')); return `빛이 ${t > 95 ? "왼쪽 위" : t < 85 ? "오른쪽 위" : 'above'}에서 옴
명도: ${M.SPHERE.highlight}단계에서 ${M.SPHERE['cast shadow']}단계까지`; }
      case 'value': { const g = Math.round(M.groundAt(M.U(s, 'value'))), c = Math.abs(g - M.CONTRAST.fig); return `형태 ${M.CONTRAST.fig}단계 · 바탕 ${g}단계
차이: 단계표에서 ${c}단계`; }
      case 'key': { const k = M.cycle(s, 'key', M.KEYS.length).k, [a, b] = M.rangeOf(k); return `${M.KEYS[k].name}
${M.STEPS}단계 중 ${a}–${b}단계`; }
      case 'texture': { const t = M.tipAt(M.U(s, 'texture')), k = Math.min(Math.floor(t * 3), 2); return `${M.TEXTURE[k].name}\n${M.TEXTURE[k].felt ? "촉각으로 느껴짐: 표면이 실제로 오르내림" : "눈으로만 보이고 느껴지지 않음: 표면은 평평함"}`; }
      case 'space': return M.deepAt(M.U(s, 'space')) > 0.5 ? `깊은 공간
단서: ${M.CUES.join(', ')}` : "얕은 공간\n깊이 단서 없음: 형태가 표면 위에 놓임";
      case 'trans': return `앞면 ${pc(M.opAt(M.U(s, 'trans')))} 불투명
필름: 1장 ${pc(M.cover(1))}, 2장 ${pc(M.cover(2))}, 3장 ${pc(M.cover(3))}`;
      case 'time': return `프레임 ${M.FRAMES}개 중 ${M.cycle(s, 'time', M.FRAMES).k + 1}번째
암시된 움직임: 흐려지는 반복 ${M.GHOSTS}개`;
    }
    return '';
  },
});
