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
      case 'burns': { const u = M.U(s, 'burns'), n = u > 0.92 ? 0 : Math.min(Math.floor(M.smooth(0.05, 0.75, u) * M.CASE.length + 1e-9), M.CASE.length); return `燒傷:體表的 ${M.casePc(n)}%
九分法(假設的病人)`; }
      case 'osteon': return "骨單位:圍繞中央管的骨板\n以骨小管相連的骨細胞";
      case 'remodel': return `${M.remStep(M.U(s, 'remodel'))}
血鈣偏低 → PTH → 更多骨質吸收`;
      case 'skeleton': return `${M.cycle(s, 'skeleton', 2).k ? `appendicular: ${M.BONES.appendicular}` : `axial: ${M.BONES.axial}`} 塊骨
成人骨骼共 ${M.BONES.total} 塊`;
      case 'joints': return `屈曲 ${Math.round(M.flexAt(M.U(s, 'joints')))}°
滑液樞紐關節`;
    }
    return '';
  },
});
