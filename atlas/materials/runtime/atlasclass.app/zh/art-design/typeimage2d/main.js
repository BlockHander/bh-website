// Chapter 5: type and image, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;
const neg = v => v < -0.5 ? `−${Math.abs(Math.round(v))}` : `${Math.round(v)}`;
const STOPS = ['headline', 'image', 'subhead', "正文，第一栏", "正文，第二栏"];

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'poster': return `视线停留在：${STOPS[M.stepper(M.U(s, 'poster'), STOPS.length, 0.55).k]}
先看最大、最粗的`;
      case 'anatomy': { const a = M.ANAT[M.cycle(s, 'anatomy', M.ANAT.length).k]; return `${a.name}${a.y !== null ? ` （${neg(a.y)} / ${M.EM.toLocaleString('en-US')} em 单位）` : ''}\n${a.text}`; }
      case 'contrast': { const c = M.contrastAt(M.U(s, 'contrast')), k = M.strokes(c.ratio, c.stress); return `${M.STAGES[c.k].name}：粗 ${k.thick.toFixed(2)}，细 ${k.thin.toFixed(2)}（${(k.thick / k.thin).toFixed(1)} : 1）
重心偏离垂直线 ${Math.round(c.stress)}°`; }
      case 'classes': { const c = M.CLASSES[M.cycle(s, 'classes', M.CLASSES.length).k]; return `${c.name}：${c.eg}
用于 ${c.use}`; }
      case 'hier': { const h = M.hierAt(M.U(s, 'hier')); return M.LEVELS.slice(0, 3).map(l => { const n = M.levelNow(l, h); return `${l.name.toLowerCase()} ${Math.round(n.pt)} pt, ${Math.round(n.wt)}`; }).join(' · ') + `\n${h < 0.15 ? "没有层次" : h > 0.85 ? "三个清晰的层次" : "层次逐渐分开"}`; }
      case 'spacing': { const u = M.U(s, 'spacing'), p = M.phaseOf(u);
        return p === 'kern' ? `字距调整 ${M.KERN.pair}：${neg(M.kernAt(u))} / 1,000 em
仅限这一对字母` : p === 'track' ? `字间距调整“${M.TRACK.word}”：${neg(M.trackAt(u))} / 1,000 em
每两个字母之间相同` : `行距 ${M.LEAD.size}/${+M.leadAt(u).toFixed(1)}：字号 ${M.LEAD.size} pt，基线到基线 ${+M.leadAt(u).toFixed(1)} pt
${M.LEAD.size}/${M.LEAD.steps[1]} 是自动行距（${pc(M.LEAD.auto)}）`; }
      case 'grid': { const st = M.stepper(M.U(s, 'grid'), M.ALIGN.length, 0.72); return `${M.ALIGN[st.t < 0.5 ? st.k : st.next].name}
${M.PAGE.cols} 栏，每栏 ${M.COL} pt，栏间距 ${M.PAGE.gutter} pt，页边距 ${M.PAGE.margin} pt`; }
      case 'read': { const m = M.measureAt(M.U(s, 'read')); return `行长 ${m} 个字符：${M.flow(m).length} 行
${M.inBand(m) ? 'within' : 'outside'} ${M.MEASURE.lo}–${M.MEASURE.hi}`; }
      case 'textimg': { const st = M.stepper(M.U(s, 'textimg'), M.MODES.length, 0.7), m = M.MODES[st.t < 0.5 ? st.k : st.next]; return `${m.name}\n${m.text}`; }
      case 'exposure': { const [j, k, iso] = M.EXPSEQ[M.expAt(M.U(s, 'exposure')).k]; return `f/${M.F_MARK[j]} · ${M.T_MARK[k]} s · ISO ${iso}
与 ISO 100 时的 EV ${M.EV(j, k) - Math.log2(iso / 100)} 曝光量相同`; }
      case 'dof': { const [f, N] = M.DOFSEQ[M.dofAt(M.U(s, 'dof')).k], z = M.dof(f, N); return `${f} mm，f/${N}，对焦在 ${M.LENS.s / 1000} m：${(z.near / 1000).toFixed(2)} m 到 ${z.far === Infinity ? 'infinity' : `${(z.far / 1000).toFixed(2)} m`} 都清晰
视角 ${M.aov(f).toFixed(1)}°`; }
      case 'raster': return `缩放 ${pc(M.zoomAt(M.U(s, 'raster')))}
栅格：同样的 ${M.PX.n ** 2} 个像素，变大了 · 矢量：重新绘制，依然清晰`;
      case 'res': { const p = M.PPI[M.resAt(M.U(s, 'res')).k], [w, h] = M.printIn(p); return `${M.IMG.w.toLocaleString('en-US')} × ${M.IMG.h.toLocaleString('en-US')} px，${p} ppi = ${w} × ${h} 英寸
印刷尺寸 = 像素 ÷ ppi`; }
      case 'layers': { const e = M.edgeAt(M.U(s, 'layers')); let a = 0; for (let i = 0; i < M.STRIPS; i++) a += M.maskAt((i + 0.5) / M.STRIPS, e); return `照片图层 ${pc(a / M.STRIPS)} 被它的蒙版显示出来
白色显示 · 黑色隐藏 · 灰色部分显示`; }
      case 'print': return `${M.printStep(M.U(s, 'print'))}
凸版、凹版：左右反向 · 丝网印刷：不反向`;
    }
    return '';
  },
});
