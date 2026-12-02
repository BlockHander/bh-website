// Chapter 5: type and image, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;
const neg = v => v < -0.5 ? `−${Math.abs(Math.round(v))}` : `${Math.round(v)}`;
const STOPS = ['headline', 'image', 'subhead', "मुख्य पाठ, पहला स्तंभ", "मुख्य पाठ, दूसरा स्तंभ"];

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'poster': return `आँख यहाँ ठहरती है: ${STOPS[M.stepper(M.U(s, 'poster'), STOPS.length, 0.55).k]}
सबसे बड़ा और भारी पहले`;
      case 'anatomy': { const a = M.ANAT[M.cycle(s, 'anatomy', M.ANAT.length).k]; return `${a.name}${a.y !== null ? ` (${M.EM.toLocaleString('en-US')} em इकाइयों में से ${neg(a.y)})` : ''}\n${a.text}`; }
      case 'contrast': { const c = M.contrastAt(M.U(s, 'contrast')), k = M.strokes(c.ratio, c.stress); return `${M.STAGES[c.k].name}: मोटा ${k.thick.toFixed(2)}, पतला ${k.thin.toFixed(2)} (${(k.thick / k.thin).toFixed(1)} : 1)
झुकाव ऊर्ध्वाधर से ${Math.round(c.stress)}°`; }
      case 'classes': { const c = M.CLASSES[M.cycle(s, 'classes', M.CLASSES.length).k]; return `${c.name}: ${c.eg}
${c.use} के लिए`; }
      case 'hier': { const h = M.hierAt(M.U(s, 'hier')); return M.LEVELS.slice(0, 3).map(l => { const n = M.levelNow(l, h); return `${l.name.toLowerCase()} ${Math.round(n.pt)} pt, ${Math.round(n.wt)}`; }).join(' · ') + `\n${h < 0.15 ? "कोई पदानुक्रम नहीं" : h > 0.85 ? "तीन स्पष्ट स्तर" : "स्तर अलग हो रहे हैं"}`; }
      case 'spacing': { const u = M.U(s, 'spacing'), p = M.phaseOf(u);
        return p === 'kern' ? `कर्निंग ${M.KERN.pair}: ${neg(M.kernAt(u))} / 1,000 em
केवल एक जोड़ी` : p === 'track' ? `ट्रैकिंग “${M.TRACK.word}”: ${neg(M.trackAt(u))} / 1,000 em
हर अक्षर के बीच एक जैसी` : `लीडिंग ${M.LEAD.size}/${+M.leadAt(u).toFixed(1)}: ${M.LEAD.size} pt टाइप, आधार रेखा से आधार रेखा ${+M.leadAt(u).toFixed(1)} pt
${M.LEAD.size}/${M.LEAD.steps[1]} स्वचालित है (${pc(M.LEAD.auto)})`; }
      case 'grid': { const st = M.stepper(M.U(s, 'grid'), M.ALIGN.length, 0.72); return `${M.ALIGN[st.t < 0.5 ? st.k : st.next].name}
${M.COL} pt के ${M.PAGE.cols} स्तंभ, ${M.PAGE.gutter} pt गटर, ${M.PAGE.margin} pt हाशिये`; }
      case 'read': { const m = M.measureAt(M.U(s, 'read')); return `माप ${m} अक्षर: ${M.flow(m).length} पंक्तियाँ
${M.inBand(m) ? 'within' : 'outside'} ${M.MEASURE.lo}–${M.MEASURE.hi}`; }
      case 'textimg': { const st = M.stepper(M.U(s, 'textimg'), M.MODES.length, 0.7), m = M.MODES[st.t < 0.5 ? st.k : st.next]; return `${m.name}\n${m.text}`; }
      case 'exposure': { const [j, k, iso] = M.EXPSEQ[M.expAt(M.U(s, 'exposure')).k]; return `f/${M.F_MARK[j]} · ${M.T_MARK[k]} s · ISO ${iso}
ISO 100 पर EV ${M.EV(j, k) - Math.log2(iso / 100)} के बराबर वही एक्सपोज़र`; }
      case 'dof': { const [f, N] = M.DOFSEQ[M.dofAt(M.U(s, 'dof')).k], z = M.dof(f, N); return `${f} mm, f/${N} पर, ${M.LENS.s / 1000} m पर फ़ोकस: ${(z.near / 1000).toFixed(2)} m से ${z.far === Infinity ? 'infinity' : `${(z.far / 1000).toFixed(2)} m`} तक स्पष्ट
दृश्य-कोण ${M.aov(f).toFixed(1)}°`; }
      case 'raster': return `ज़ूम ${pc(M.zoomAt(M.U(s, 'raster')))}
रैस्टर: वही ${M.PX.n ** 2} पिक्सेल, बड़े · वेक्टर: तीखा फिर से बना`;
      case 'res': { const p = M.PPI[M.resAt(M.U(s, 'res')).k], [w, h] = M.printIn(p); return `${M.IMG.w.toLocaleString('en-US')} × ${M.IMG.h.toLocaleString('en-US')} px, ${p} ppi पर = ${w} × ${h} इंच
प्रिंट आकार = पिक्सेल ÷ ppi`; }
      case 'layers': { const e = M.edgeAt(M.U(s, 'layers')); let a = 0; for (let i = 0; i < M.STRIPS; i++) a += M.maskAt((i + 0.5) / M.STRIPS, e); return `फ़ोटो परत ${pc(a / M.STRIPS)} अपने मास्क से उजागर
सफ़ेद उजागर करता है · काला छिपाता है · स्लेटी आंशिक`; }
      case 'print': return `${M.printStep(M.U(s, 'print'))}
रिलीफ़, इंटैग्लियो: प्रतिबिंबित · स्क्रीन प्रिंट: नहीं`;
    }
    return '';
  },
});
