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
      case 'burns': { const u = M.U(s, 'burns'), n = u > 0.92 ? 0 : Math.min(Math.floor(M.smooth(0.05, 0.75, u) * M.CASE.length + 1e-9), M.CASE.length); return `terbakar: ${M.casePc(n)}% permukaan badan
petua sembilan (pesakit andaian)`; }
      case 'osteon': return "osteon: lamela mengelilingi saluran pusat\nosteosit dihubungkan oleh kanalikuli";
      case 'remodel': return `${M.remStep(M.U(s, 'remodel'))}
kalsium darah rendah → PTH → lebih banyak resorpsi`;
      case 'skeleton': return `${M.cycle(s, 'skeleton', 2).k ? `appendicular: ${M.BONES.appendicular}` : `axial: ${M.BONES.axial}`} tulang
daripada ${M.BONES.total} dalam rangka orang dewasa`;
      case 'joints': return `lenturan ${Math.round(M.flexAt(M.U(s, 'joints')))}°
sendi engsel sinovia`;
    }
    return '';
  },
});
