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
      case 'intro': return `${M.introStage(M.U(s, 'intro'))}\npoint → line → shape → value`;
      case 'vocab': { const e = M.ELEMENTS[M.cycle(s, 'vocab', M.ELEMENTS.length).k]; return `${e.name}: ${e.is}\n${M.ELEMENTS.length} elements · ${M.PRINCIPLES.length} principles`; }
      case 'point': { const u = M.U(s, 'point'); return `row: ${M.rowShown(u)} of ${M.ROW_N} points · stipple: ${M.stipShown(u)} of ${M.STIP.n} dots\nmore dots in an area: a darker tone`; }
      case 'lines': { const l = M.LINES[M.cycle(s, 'lines', M.LINES.length).k]; return `${l.name}\n${l.is}`; }
      case 'weight': { const u = M.U(s, 'weight'), x = M.penAt(u), a = M.angleAt(u); return `pressure ${pc(M.pressure(x))}: half-width ${M.weightAt(x).toFixed(2)}\nline at ${Math.round(a)}°: ${M.dirOf(a)}`; }
      case 'shape': { const m = M.organicAt(M.U(s, 'shape')); return `${pc(m)} of the way from geometric to organic\nonly the edge changes`; }
      case 'posneg': return M.liftAt(M.U(s, 'posneg')) > 0.5 ? 'positive shape lifted out\nthe negative shape is left: a shape too' : 'positive and negative shapes\nshare every edge';
      case 'layers': return M.spreadAt(M.U(s, 'layers')) > 0.5 ? `${M.LAYERS.length} planes, pulled apart\nfront covers middle covers back` : `${M.LAYERS.length} planes, pressed flat\none picture plane`;
      case 'form': { const t = M.lightAt(M.U(s, 'form')); return `light from ${t > 95 ? 'the upper left' : t < 85 ? 'the upper right' : 'above'}\nvalues: steps ${M.SPHERE.highlight} to ${M.SPHERE['cast shadow']}`; }
      case 'value': { const g = Math.round(M.groundAt(M.U(s, 'value'))), c = Math.abs(g - M.CONTRAST.fig); return `figure step ${M.CONTRAST.fig} · ground step ${g}\ndifference: ${c} on the scale`; }
      case 'key': { const k = M.cycle(s, 'key', M.KEYS.length).k, [a, b] = M.rangeOf(k); return `${M.KEYS[k].name}\nsteps ${a}–${b} of ${M.STEPS}`; }
      case 'texture': { const t = M.tipAt(M.U(s, 'texture')), k = Math.min(Math.floor(t * 3), 2); return `${M.TEXTURE[k].name}\n${M.TEXTURE[k].felt ? 'felt: the surface really rises' : 'seen, not felt: the surface is flat'}`; }
      case 'space': return M.deepAt(M.U(s, 'space')) > 0.5 ? `deep space\ncues: ${M.CUES.join(', ')}` : 'shallow space\nno depth cues: the shapes sit on the surface';
      case 'trans': return `front plane ${pc(M.opAt(M.U(s, 'trans')))} opaque\nfilm: 1 sheet ${pc(M.cover(1))}, 2 ${pc(M.cover(2))}, 3 ${pc(M.cover(3))}`;
      case 'time': return `frame ${M.cycle(s, 'time', M.FRAMES).k + 1} of ${M.FRAMES}\nimplied motion: ${M.GHOSTS} fading repeats`;
    }
    return '';
  },
});
