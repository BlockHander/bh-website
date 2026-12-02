// Chapter 5: type and image, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;
const neg = v => v < -0.5 ? `−${Math.abs(Math.round(v))}` : `${Math.round(v)}`;
const STOPS = ['headline', 'image', 'subhead', 'body text, first column', 'body text, second column'];

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'poster': return `the eye rests on: ${STOPS[M.stepper(M.U(s, 'poster'), STOPS.length, 0.55).k]}\nlargest and heaviest first`;
      case 'anatomy': { const a = M.ANAT[M.cycle(s, 'anatomy', M.ANAT.length).k]; return `${a.name}${a.y !== null ? ` (${neg(a.y)} of ${M.EM.toLocaleString('en-US')} em units)` : ''}\n${a.text}`; }
      case 'contrast': { const c = M.contrastAt(M.U(s, 'contrast')), k = M.strokes(c.ratio, c.stress); return `${M.STAGES[c.k].name}: thick ${k.thick.toFixed(2)}, thin ${k.thin.toFixed(2)} (${(k.thick / k.thin).toFixed(1)} : 1)\nstress ${Math.round(c.stress)}° from upright`; }
      case 'classes': { const c = M.CLASSES[M.cycle(s, 'classes', M.CLASSES.length).k]; return `${c.name}: ${c.eg}\nfor ${c.use}`; }
      case 'hier': { const h = M.hierAt(M.U(s, 'hier')); return M.LEVELS.slice(0, 3).map(l => { const n = M.levelNow(l, h); return `${l.name.toLowerCase()} ${Math.round(n.pt)} pt, ${Math.round(n.wt)}`; }).join(' · ') + `\n${h < 0.15 ? 'no hierarchy' : h > 0.85 ? 'three clear levels' : 'levels separating'}`; }
      case 'spacing': { const u = M.U(s, 'spacing'), p = M.phaseOf(u);
        return p === 'kern' ? `kerning ${M.KERN.pair}: ${neg(M.kernAt(u))} / 1,000 em\none pair only` : p === 'track' ? `tracking “${M.TRACK.word}”: ${neg(M.trackAt(u))} / 1,000 em\nthe same between every letter` : `leading ${M.LEAD.size}/${(+M.leadAt(u).toFixed(1))}: ${M.LEAD.size} pt type, ${(+M.leadAt(u).toFixed(1))} pt baseline to baseline\n${M.LEAD.size}/${M.LEAD.steps[1]} is auto (${pc(M.LEAD.auto)})`; }
      case 'grid': { const st = M.stepper(M.U(s, 'grid'), M.ALIGN.length, 0.72); return `${M.ALIGN[st.t < 0.5 ? st.k : st.next].name}\n${M.PAGE.cols} columns of ${M.COL} pt, ${M.PAGE.gutter} pt gutters, ${M.PAGE.margin} pt margins`; }
      case 'read': { const m = M.measureAt(M.U(s, 'read')); return `measure ${m} characters: ${M.flow(m).length} lines\n${M.inBand(m) ? 'within' : 'outside'} ${M.MEASURE.lo}–${M.MEASURE.hi}`; }
      case 'textimg': { const st = M.stepper(M.U(s, 'textimg'), M.MODES.length, 0.7), m = M.MODES[st.t < 0.5 ? st.k : st.next]; return `${m.name}\n${m.text}`; }
      case 'exposure': { const [j, k, iso] = M.EXPSEQ[M.expAt(M.U(s, 'exposure')).k]; return `f/${M.F_MARK[j]} · ${M.T_MARK[k]} s · ISO ${iso}\nthe same exposure as EV ${M.EV(j, k) - Math.log2(iso / 100)} at ISO 100`; }
      case 'dof': { const [f, N] = M.DOFSEQ[M.dofAt(M.U(s, 'dof')).k], z = M.dof(f, N); return `${f} mm at f/${N}, focused at ${M.LENS.s / 1000} m: sharp from ${(z.near / 1000).toFixed(2)} m to ${z.far === Infinity ? 'infinity' : `${(z.far / 1000).toFixed(2)} m`}\nangle of view ${M.aov(f).toFixed(1)}°`; }
      case 'raster': return `zoom ${pc(M.zoomAt(M.U(s, 'raster')))}\nraster: the same ${M.PX.n ** 2} pixels, bigger · vector: redrawn sharp`;
      case 'res': { const p = M.PPI[M.resAt(M.U(s, 'res')).k], [w, h] = M.printIn(p); return `${M.IMG.w.toLocaleString('en-US')} × ${M.IMG.h.toLocaleString('en-US')} px at ${p} ppi = ${w} × ${h} in\nprint size = pixels ÷ ppi`; }
      case 'layers': { const e = M.edgeAt(M.U(s, 'layers')); let a = 0; for (let i = 0; i < M.STRIPS; i++) a += M.maskAt((i + 0.5) / M.STRIPS, e); return `photo layer ${pc(a / M.STRIPS)} revealed by its mask\nwhite reveals · black conceals · gray partly`; }
      case 'print': return `${M.printStep(M.U(s, 'print'))}\nrelief, intaglio: mirrored · screen print: not`;
    }
    return '';
  },
});
