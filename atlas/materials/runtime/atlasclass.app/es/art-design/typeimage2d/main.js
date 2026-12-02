// Chapter 5: type and image, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;
const neg = v => v < -0.5 ? `−${Math.abs(Math.round(v))}` : `${Math.round(v)}`;
const STOPS = ['headline', 'image', 'subhead', "texto de cuerpo, primera columna", "texto de cuerpo, segunda columna"];

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'poster': return `el ojo se detiene en: ${STOPS[M.stepper(M.U(s, 'poster'), STOPS.length, 0.55).k]}
primero lo más grande y pesado`;
      case 'anatomy': { const a = M.ANAT[M.cycle(s, 'anatomy', M.ANAT.length).k]; return `${a.name}${a.y !== null ? ` (${neg(a.y)} de ${M.EM.toLocaleString('en-US')} unidades em)` : ''}\n${a.text}`; }
      case 'contrast': { const c = M.contrastAt(M.U(s, 'contrast')), k = M.strokes(c.ratio, c.stress); return `${M.STAGES[c.k].name}: grueso ${k.thick.toFixed(2)}, delgado ${k.thin.toFixed(2)} (${(k.thick / k.thin).toFixed(1)} : 1)
eje ${Math.round(c.stress)}° respecto de la vertical`; }
      case 'classes': { const c = M.CLASSES[M.cycle(s, 'classes', M.CLASSES.length).k]; return `${c.name}: ${c.eg}
para ${c.use}`; }
      case 'hier': { const h = M.hierAt(M.U(s, 'hier')); return M.LEVELS.slice(0, 3).map(l => { const n = M.levelNow(l, h); return `${l.name.toLowerCase()} ${Math.round(n.pt)} pt, ${Math.round(n.wt)}`; }).join(' · ') + `\n${h < 0.15 ? "sin jerarquía" : h > 0.85 ? "tres niveles claros" : "niveles que se separan"}`; }
      case 'spacing': { const u = M.U(s, 'spacing'), p = M.phaseOf(u);
        return p === 'kern' ? `kerning ${M.KERN.pair}: ${neg(M.kernAt(u))} / 1,000 em
solo un par` : p === 'track' ? `tracking “${M.TRACK.word}”: ${neg(M.trackAt(u))} / 1,000 em
el mismo entre todas las letras` : `interlineado ${M.LEAD.size}/${+M.leadAt(u).toFixed(1)}: tipografía de ${M.LEAD.size} pt, ${+M.leadAt(u).toFixed(1)} pt de línea base a línea base
${M.LEAD.size}/${M.LEAD.steps[1]} es automático (${pc(M.LEAD.auto)})`; }
      case 'grid': { const st = M.stepper(M.U(s, 'grid'), M.ALIGN.length, 0.72); return `${M.ALIGN[st.t < 0.5 ? st.k : st.next].name}
${M.PAGE.cols} columnas de ${M.COL} pt, medianiles de ${M.PAGE.gutter} pt, márgenes de ${M.PAGE.margin} pt`; }
      case 'read': { const m = M.measureAt(M.U(s, 'read')); return `medida de ${m} caracteres: ${M.flow(m).length} líneas
${M.inBand(m) ? 'within' : 'outside'} ${M.MEASURE.lo}–${M.MEASURE.hi}`; }
      case 'textimg': { const st = M.stepper(M.U(s, 'textimg'), M.MODES.length, 0.7), m = M.MODES[st.t < 0.5 ? st.k : st.next]; return `${m.name}\n${m.text}`; }
      case 'exposure': { const [j, k, iso] = M.EXPSEQ[M.expAt(M.U(s, 'exposure')).k]; return `f/${M.F_MARK[j]} · ${M.T_MARK[k]} s · ISO ${iso}
la misma exposición que EV ${M.EV(j, k) - Math.log2(iso / 100)} a ISO 100`; }
      case 'dof': { const [f, N] = M.DOFSEQ[M.dofAt(M.U(s, 'dof')).k], z = M.dof(f, N); return `${f} mm a f/${N}, enfocado a ${M.LENS.s / 1000} m: nítido de ${(z.near / 1000).toFixed(2)} m a ${z.far === Infinity ? 'infinity' : `${(z.far / 1000).toFixed(2)} m`}
ángulo de visión ${M.aov(f).toFixed(1)}°`; }
      case 'raster': return `zoom ${pc(M.zoomAt(M.U(s, 'raster')))}
ráster: los mismos ${M.PX.n ** 2} píxeles, más grandes · vectorial: redibujado nítido`;
      case 'res': { const p = M.PPI[M.resAt(M.U(s, 'res')).k], [w, h] = M.printIn(p); return `${M.IMG.w.toLocaleString('en-US')} × ${M.IMG.h.toLocaleString('en-US')} px a ${p} ppi = ${w} × ${h} in
tamaño de impresión = píxeles ÷ ppi`; }
      case 'layers': { const e = M.edgeAt(M.U(s, 'layers')); let a = 0; for (let i = 0; i < M.STRIPS; i++) a += M.maskAt((i + 0.5) / M.STRIPS, e); return `capa de foto ${pc(a / M.STRIPS)} revelada por su máscara
blanco revela · negro oculta · gris, en parte`; }
      case 'print': return `${M.printStep(M.U(s, 'print'))}
relieve, huecograbado: en espejo · serigrafía: no`;
    }
    return '';
  },
});
