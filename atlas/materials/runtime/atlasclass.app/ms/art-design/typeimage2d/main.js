// Chapter 5: type and image, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;
const neg = v => v < -0.5 ? `−${Math.abs(Math.round(v))}` : `${Math.round(v)}`;
const STOPS = ['headline', 'image', 'subhead', "teks isi, lajur pertama", "teks isi, lajur kedua"];

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'poster': return `mata berhenti pada: ${STOPS[M.stepper(M.U(s, 'poster'), STOPS.length, 0.55).k]}
terbesar dan terberat dahulu`;
      case 'anatomy': { const a = M.ANAT[M.cycle(s, 'anatomy', M.ANAT.length).k]; return `${a.name}${a.y !== null ? ` (${neg(a.y)} daripada ${M.EM.toLocaleString('en-US')} unit em)` : ''}\n${a.text}`; }
      case 'contrast': { const c = M.contrastAt(M.U(s, 'contrast')), k = M.strokes(c.ratio, c.stress); return `${M.STAGES[c.k].name}: tebal ${k.thick.toFixed(2)}, nipis ${k.thin.toFixed(2)} (${(k.thick / k.thin).toFixed(1)} : 1)
tekanan ${Math.round(c.stress)}° dari tegak`; }
      case 'classes': { const c = M.CLASSES[M.cycle(s, 'classes', M.CLASSES.length).k]; return `${c.name}: ${c.eg}
untuk ${c.use}`; }
      case 'hier': { const h = M.hierAt(M.U(s, 'hier')); return M.LEVELS.slice(0, 3).map(l => { const n = M.levelNow(l, h); return `${l.name.toLowerCase()} ${Math.round(n.pt)} pt, ${Math.round(n.wt)}`; }).join(' · ') + `\n${h < 0.15 ? "tiada hierarki" : h > 0.85 ? "tiga peringkat yang jelas" : "peringkat mula berpisah"}`; }
      case 'spacing': { const u = M.U(s, 'spacing'), p = M.phaseOf(u);
        return p === 'kern' ? `kerning ${M.KERN.pair}: ${neg(M.kernAt(u))} / 1,000 em
satu pasangan sahaja` : p === 'track' ? `penjarakan huruf “${M.TRACK.word}”: ${neg(M.trackAt(u))} / 1,000 em
sama antara setiap huruf` : `leading ${M.LEAD.size}/${+M.leadAt(u).toFixed(1)}: taip ${M.LEAD.size} pt, ${+M.leadAt(u).toFixed(1)} pt dari garis dasar ke garis dasar
${M.LEAD.size}/${M.LEAD.steps[1]} ialah auto (${pc(M.LEAD.auto)})`; }
      case 'grid': { const st = M.stepper(M.U(s, 'grid'), M.ALIGN.length, 0.72); return `${M.ALIGN[st.t < 0.5 ? st.k : st.next].name}
${M.PAGE.cols} lajur ${M.COL} pt, parit ${M.PAGE.gutter} pt, jidar ${M.PAGE.margin} pt`; }
      case 'read': { const m = M.measureAt(M.U(s, 'read')); return `ukuran baris ${m} aksara: ${M.flow(m).length} baris
${M.inBand(m) ? 'within' : 'outside'} ${M.MEASURE.lo}–${M.MEASURE.hi}`; }
      case 'textimg': { const st = M.stepper(M.U(s, 'textimg'), M.MODES.length, 0.7), m = M.MODES[st.t < 0.5 ? st.k : st.next]; return `${m.name}\n${m.text}`; }
      case 'exposure': { const [j, k, iso] = M.EXPSEQ[M.expAt(M.U(s, 'exposure')).k]; return `f/${M.F_MARK[j]} · ${M.T_MARK[k]} s · ISO ${iso}
pendedahan yang sama seperti EV ${M.EV(j, k) - Math.log2(iso / 100)} pada ISO 100`; }
      case 'dof': { const [f, N] = M.DOFSEQ[M.dofAt(M.U(s, 'dof')).k], z = M.dof(f, N); return `${f} mm pada f/${N}, difokus pada ${M.LENS.s / 1000} m: tajam dari ${(z.near / 1000).toFixed(2)} m hingga ${z.far === Infinity ? 'infinity' : `${(z.far / 1000).toFixed(2)} m`}
sudut pandangan ${M.aov(f).toFixed(1)}°`; }
      case 'raster': return `zum ${pc(M.zoomAt(M.U(s, 'raster')))}
raster: ${M.PX.n ** 2} piksel yang sama, lebih besar · vektor: dilukis semula dengan tajam`;
      case 'res': { const p = M.PPI[M.resAt(M.U(s, 'res')).k], [w, h] = M.printIn(p); return `${M.IMG.w.toLocaleString('en-US')} × ${M.IMG.h.toLocaleString('en-US')} px pada ${p} ppi = ${w} × ${h} in
saiz cetakan = piksel ÷ ppi`; }
      case 'layers': { const e = M.edgeAt(M.U(s, 'layers')); let a = 0; for (let i = 0; i < M.STRIPS; i++) a += M.maskAt((i + 0.5) / M.STRIPS, e); return `lapisan foto ${pc(a / M.STRIPS)} didedahkan oleh topengnya
putih mendedahkan · hitam menyembunyikan · kelabu sebahagian`; }
      case 'print': return `${M.printStep(M.U(s, 'print'))}
timbul, intaglio: dicerminkan · cetakan skrin: tidak`;
    }
    return '';
  },
});
