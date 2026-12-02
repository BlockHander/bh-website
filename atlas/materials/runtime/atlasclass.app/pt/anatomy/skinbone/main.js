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
      case 'burns': { const u = M.U(s, 'burns'), n = u > 0.92 ? 0 : Math.min(Math.floor(M.smooth(0.05, 0.75, u) * M.CASE.length + 1e-9), M.CASE.length); return `queimado: ${M.casePc(n)}% da superfície do corpo
regra dos nove (paciente hipotético)`; }
      case 'osteon': return "ósteon: lamelas em volta de um canal central\nosteócitos ligados por canalículos";
      case 'remodel': return `${M.remStep(M.U(s, 'remodel'))}
cálcio baixo no sangue → PTH → mais reabsorção`;
      case 'skeleton': return `${M.cycle(s, 'skeleton', 2).k ? `appendicular: ${M.BONES.appendicular}` : `axial: ${M.BONES.axial}`} ossos
de ${M.BONES.total} no esqueleto adulto`;
      case 'joints': return `flexão ${Math.round(M.flexAt(M.U(s, 'joints')))}°
articulação sinovial em dobradiça`;
    }
    return '';
  },
});
