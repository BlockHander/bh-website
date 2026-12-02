// Chapter 2: skin, bones and joints, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'longbone': { const b = M.BONE[M.cycle(s, 'longbone', M.BONE.length).k]; return `${b.name}\n${b.does}`; }
      case 'skin': { const l = M.LAYERS[M.cycle(s, 'skin', 3).k]; return `${l.name}\n${l.is}`; }
      case 'burns': { const u = M.U(s, 'burns'), n = u > 0.92 ? 0 : Math.min(Math.floor(M.smooth(0.05, 0.75, u) * M.CASE.length + 1e-9), M.CASE.length); return `화상: 체표면의 ${M.casePc(n)}%
9의 법칙(가상의 환자)`; }
      case 'osteon': return "뼈단위: 중심관 둘레의 뼈판\n뼈세관으로 이어진 골세포";
      case 'remodel': return `${M.remStep(M.U(s, 'remodel'))}
혈중 칼슘 감소 → PTH → 흡수 증가`;
      case 'skeleton': return `뼈 ${M.cycle(s, 'skeleton', 2).k ? `appendicular: ${M.BONES.appendicular}` : `axial: ${M.BONES.axial}`}개
성인 뼈대 전체 ${M.BONES.total}개 중`;
      case 'joints': return `굽힘 ${Math.round(M.flexAt(M.U(s, 'joints')))}°
윤활 경첩 관절`;
    }
    return '';
  },
});
