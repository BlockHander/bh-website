// Chapter 5: type and image, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;
const neg = v => v < -0.5 ? `−${Math.abs(Math.round(v))}` : `${Math.round(v)}`;
const STOPS = ['headline', 'image', 'subhead', "teks isi, kolom pertama", "teks isi, kolom kedua"];

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'poster': return `mata berhenti di: ${STOPS[M.stepper(M.U(s, 'poster'), STOPS.length, 0.55).k]}
terbesar dan tertebal lebih dulu`;
      case 'anatomy': { const a = M.ANAT[M.cycle(s, 'anatomy', M.ANAT.length).k]; return `${a.name}${a.y !== null ? ` (${neg(a.y)} dari ${M.EM.toLocaleString('en-US')} satuan em)` : ''}\n${a.text}`; }
      case 'contrast': { const c = M.contrastAt(M.U(s, 'contrast')), k = M.strokes(c.ratio, c.stress); return `${M.STAGES[c.k].name}: tebal ${k.thick.toFixed(2)}, tipis ${k.thin.toFixed(2)} (${(k.thick / k.thin).toFixed(1)} : 1)
sumbu tekanan ${Math.round(c.stress)}° dari tegak`; }
      case 'classes': { const c = M.CLASSES[M.cycle(s, 'classes', M.CLASSES.length).k]; return `${c.name}: ${c.eg}
untuk ${c.use}`; }
      case 'hier': { const h = M.hierAt(M.U(s, 'hier')); return M.LEVELS.slice(0, 3).map(l => { const n = M.levelNow(l, h); return `${l.name.toLowerCase()} ${Math.round(n.pt)} pt, ${Math.round(n.wt)}`; }).join(' · ') + `\n${h < 0.15 ? "tanpa hierarki" : h > 0.85 ? "tiga tingkat yang jelas" : "tingkat-tingkat memisah"}`; }
      case 'spacing': { const u = M.U(s, 'spacing'), p = M.phaseOf(u);
        return p === 'kern' ? `kerning ${M.KERN.pair}: ${neg(M.kernAt(u))} / 1,000 em
hanya satu pasang` : p === 'track' ? `tracking “${M.TRACK.word}”: ${neg(M.trackAt(u))} / 1,000 em
sama di antara setiap huruf` : `leading ${M.LEAD.size}/${+M.leadAt(u).toFixed(1)}: huruf ${M.LEAD.size} pt, ${+M.leadAt(u).toFixed(1)} pt dari garis dasar ke garis dasar
${M.LEAD.size}/${M.LEAD.steps[1]} adalah otomatis (${pc(M.LEAD.auto)})`; }
      case 'grid': { const st = M.stepper(M.U(s, 'grid'), M.ALIGN.length, 0.72); return `${M.ALIGN[st.t < 0.5 ? st.k : st.next].name}
${M.PAGE.cols} kolom selebar ${M.COL} pt, talang ${M.PAGE.gutter} pt, margin ${M.PAGE.margin} pt`; }
      case 'read': { const m = M.measureAt(M.U(s, 'read')); return `panjang baris ${m} karakter: ${M.flow(m).length} baris
${M.inBand(m) ? 'within' : 'outside'} ${M.MEASURE.lo}–${M.MEASURE.hi}`; }
      case 'textimg': { const st = M.stepper(M.U(s, 'textimg'), M.MODES.length, 0.7), m = M.MODES[st.t < 0.5 ? st.k : st.next]; return `${m.name}\n${m.text}`; }
      case 'exposure': { const [j, k, iso] = M.EXPSEQ[M.expAt(M.U(s, 'exposure')).k]; return `f/${M.F_MARK[j]} · ${M.T_MARK[k]} s · ISO ${iso}
eksposur yang sama dengan EV ${M.EV(j, k) - Math.log2(iso / 100)} pada ISO 100`; }
      case 'dof': { const [f, N] = M.DOFSEQ[M.dofAt(M.U(s, 'dof')).k], z = M.dof(f, N); return `${f} mm pada f/${N}, difokuskan pada ${M.LENS.s / 1000} m: tajam dari ${(z.near / 1000).toFixed(2)} m sampai ${z.far === Infinity ? 'infinity' : `${(z.far / 1000).toFixed(2)} m`}
sudut pandang ${M.aov(f).toFixed(1)}°`; }
      case 'raster': return `zoom ${pc(M.zoomAt(M.U(s, 'raster')))}
raster: ${M.PX.n ** 2} piksel yang sama, lebih besar · vektor: digambar ulang tajam`;
      case 'res': { const p = M.PPI[M.resAt(M.U(s, 'res')).k], [w, h] = M.printIn(p); return `${M.IMG.w.toLocaleString('en-US')} × ${M.IMG.h.toLocaleString('en-US')} px pada ${p} ppi = ${w} × ${h} in
ukuran cetak = piksel ÷ ppi`; }
      case 'layers': { const e = M.edgeAt(M.U(s, 'layers')); let a = 0; for (let i = 0; i < M.STRIPS; i++) a += M.maskAt((i + 0.5) / M.STRIPS, e); return `layer foto ${pc(a / M.STRIPS)} tampak oleh mask-nya
putih menampakkan · hitam menyembunyikan · abu-abu sebagian`; }
      case 'print': return `${M.printStep(M.U(s, 'print'))}
cetak tinggi, intaglio: terbalik seperti cermin · sablon: tidak`;
    }
    return '';
  },
});
