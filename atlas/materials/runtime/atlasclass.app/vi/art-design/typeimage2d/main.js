// Chapter 5: type and image, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;
const neg = v => v < -0.5 ? `−${Math.abs(Math.round(v))}` : `${Math.round(v)}`;
const STOPS = ['headline', 'image', 'subhead', "văn bản chính, cột thứ nhất", "văn bản chính, cột thứ hai"];

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'poster': return `mắt dừng ở: ${STOPS[M.stepper(M.U(s, 'poster'), STOPS.length, 0.55).k]}
lớn nhất và đậm nhất trước`;
      case 'anatomy': { const a = M.ANAT[M.cycle(s, 'anatomy', M.ANAT.length).k]; return `${a.name}${a.y !== null ? ` (${neg(a.y)} trên ${M.EM.toLocaleString('en-US')} đơn vị em)` : ''}\n${a.text}`; }
      case 'contrast': { const c = M.contrastAt(M.U(s, 'contrast')), k = M.strokes(c.ratio, c.stress); return `${M.STAGES[c.k].name}: nét dày ${k.thick.toFixed(2)}, nét mảnh ${k.thin.toFixed(2)} (${(k.thick / k.thin).toFixed(1)} : 1)
trục nghiêng ${Math.round(c.stress)}° so với phương thẳng đứng`; }
      case 'classes': { const c = M.CLASSES[M.cycle(s, 'classes', M.CLASSES.length).k]; return `${c.name}: ${c.eg}
dành cho ${c.use}`; }
      case 'hier': { const h = M.hierAt(M.U(s, 'hier')); return M.LEVELS.slice(0, 3).map(l => { const n = M.levelNow(l, h); return `${l.name.toLowerCase()} ${Math.round(n.pt)} pt, ${Math.round(n.wt)}`; }).join(' · ') + `\n${h < 0.15 ? "không có thứ bậc" : h > 0.85 ? "ba tầng rõ ràng" : "các tầng tách ra"}`; }
      case 'spacing': { const u = M.U(s, 'spacing'), p = M.phaseOf(u);
        return p === 'kern' ? `kerning ${M.KERN.pair}: ${neg(M.kernAt(u))} / 1,000 em
chỉ một cặp` : p === 'track' ? `giãn cách “${M.TRACK.word}”: ${neg(M.trackAt(u))} / 1,000 em
bằng nhau giữa mọi chữ` : `giãn dòng ${M.LEAD.size}/${+M.leadAt(u).toFixed(1)}: chữ ${M.LEAD.size} pt, ${+M.leadAt(u).toFixed(1)} pt từ đường cơ sở đến đường cơ sở
${M.LEAD.size}/${M.LEAD.steps[1]} là tự động (${pc(M.LEAD.auto)})`; }
      case 'grid': { const st = M.stepper(M.U(s, 'grid'), M.ALIGN.length, 0.72); return `${M.ALIGN[st.t < 0.5 ? st.k : st.next].name}
${M.PAGE.cols} cột rộng ${M.COL} pt, rãnh ${M.PAGE.gutter} pt, lề ${M.PAGE.margin} pt`; }
      case 'read': { const m = M.measureAt(M.U(s, 'read')); return `độ dài dòng ${m} ký tự: ${M.flow(m).length} dòng
${M.inBand(m) ? 'within' : 'outside'} ${M.MEASURE.lo}–${M.MEASURE.hi}`; }
      case 'textimg': { const st = M.stepper(M.U(s, 'textimg'), M.MODES.length, 0.7), m = M.MODES[st.t < 0.5 ? st.k : st.next]; return `${m.name}\n${m.text}`; }
      case 'exposure': { const [j, k, iso] = M.EXPSEQ[M.expAt(M.U(s, 'exposure')).k]; return `f/${M.F_MARK[j]} · ${M.T_MARK[k]} s · ISO ${iso}
cùng độ phơi sáng, tức EV ${M.EV(j, k) - Math.log2(iso / 100)} ở ISO 100`; }
      case 'dof': { const [f, N] = M.DOFSEQ[M.dofAt(M.U(s, 'dof')).k], z = M.dof(f, N); return `${f} mm ở f/${N}, lấy nét ở ${M.LENS.s / 1000} m: nét từ ${(z.near / 1000).toFixed(2)} m đến ${z.far === Infinity ? 'infinity' : `${(z.far / 1000).toFixed(2)} m`}
góc nhìn ${M.aov(f).toFixed(1)}°`; }
      case 'raster': return `phóng ${pc(M.zoomAt(M.U(s, 'raster')))}
raster: cùng ${M.PX.n ** 2} điểm ảnh, to hơn · vector: vẽ lại vẫn sắc nét`;
      case 'res': { const p = M.PPI[M.resAt(M.U(s, 'res')).k], [w, h] = M.printIn(p); return `${M.IMG.w.toLocaleString('en-US')} × ${M.IMG.h.toLocaleString('en-US')} px ở ${p} ppi = ${w} × ${h} in
kích thước in = số điểm ảnh ÷ ppi`; }
      case 'layers': { const e = M.edgeAt(M.U(s, 'layers')); let a = 0; for (let i = 0; i < M.STRIPS; i++) a += M.maskAt((i + 0.5) / M.STRIPS, e); return `lớp ảnh ${pc(a / M.STRIPS)} được mặt nạ làm lộ ra
trắng làm lộ · đen che đi · xám che một phần`; }
      case 'print': return `${M.printStep(M.U(s, 'print'))}
in nổi, in lõm: ảnh lật gương · in lụa: không`;
    }
    return '';
  },
});
