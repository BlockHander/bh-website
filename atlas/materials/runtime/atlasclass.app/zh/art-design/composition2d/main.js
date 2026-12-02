// Chapter 4: composition and space, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`, f = M.f;
const now = q => q.go > 0.5 ? q.next : q.k;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'thirds': { const p = M.FOCAL[now(M.cycle(s, 'thirds', M.FOCAL.length))]; return `焦点横向 ${f(p.at[0], 2)}，纵向 ${f(p.at[1], 2)}
地平线在 ${f(M.horizonOf(p), 2)} 高处`; }
      case 'format': { const F = M.FORMATS[now(M.cycle(s, 'format', M.FORMATS.length, 0.7))]; return `${F.name}：宽 ÷ 高 = ${f(M.ratioOf(F), 3)}
同样的面积，${M.FMT_AREA} 平方单位`; }
      case 'crop': { const C = M.CROPS[now(M.cycle(s, 'crop', M.CROPS.length))]; return `裁剪 ${C.w} × ${C.h}（${f(C.w / C.h, 2)}）
主体占 ${pc(M.subjShare(C))}`; }
      case 'golden': { const q = M.SQUARES[M.cycle(s, 'golden', M.GOLD.n).k]; return `正方形边长 ${f(q.s, 3)}
剩下的每个矩形：${f(M.PHI, 3)} 比 1`; }
      case 'grid': { const L = M.LAYOUTS[now(M.cycle(s, 'grid', M.LAYOUTS.length, 0.7))], n = L.img[1]; return `图像 ${n} 栏：${n} × ${M.COL} + ${n - 1} × ${M.PAGE.gut} = ${M.spanW(n)} 英寸
栏宽 ${M.COL} 英寸 · 栏间距 ${M.PAGE.gut} 英寸`; }
      case 'weight': { const d = M.dAt(M.clk(s, 'weight')), m = M.weightOf(M.RIGHT) * d; return `左 ${M.weightOf(M.LEFT)} × ${M.LEFT.d} = ${M.MOM_L}
右 ${M.weightOf(M.RIGHT)} × ${f(d, 2)} = ${f(m, 1)}（假设的规则）`; }
      case 'path': { const p = M.pathAt(M.clk(s, 'path')), k = p.move > 0.5 ? p.next : p.k; return `${k + 1}. ${M.STOPS[k].name}\n${M.STOPS[k].why}`; }
      case 'negative': { const g = M.gapAt(M.clk(s, 'negative')); return `间隙 ${f(g, 2)}：形状 ${pc(M.posShare(g))}，空间 ${pc(1 - M.posShare(g))}`; }
      case 'depth': { const on = M.cuesAt(M.U(s, 'depth')), l = M.CUES.filter(q => on[q.key] > 0.5).map(q => q.name); return `线索：${l.length ? l.join(', ') : 'none'}
最远的形状大小是最近的 ${f(M.scaleOf(M.DEPTH.n - 1), 2)} 倍`; }
      case 'onept': { const c = M.oneAt(M.clk(s, 'onept')), o = M.showsOf(c.x, c.y, M.ONE.box[0], M.ONE.box[1], M.ONE.hz); return `盒子相对视平线：${o.top ? 'below' : o.bottom ? 'above' : 'on'}；相对灭点：${c.x < 0 ? 'left' : 'right'}
后表面 × ${M.ONE.k} 向灭点缩小`; }
      case 'twopt': { const c = M.twoAt(M.clk(s, 'twopt')); return `前缘相对视平线：${c.y + M.TWO.edge < M.TWO.hz ? 'below' : c.y > M.TWO.hz ? 'above' : 'across'}
灭点相距 ${2 * M.TWO.vp} 单位`; }
      case 'fore': { const t = M.tiltOf(M.clk(s, 'fore')); return `倾斜 ${Math.round(t)}°：cos θ = ${f(M.shortOf(t), 2)}
画出 ${f(M.CARD.h * M.shortOf(t), 2)}，实际 ${M.CARD.h} 单位`; }
      case 'view': { const v = M.viewAt(s); return `视点高出地面 ${f(v.eye, 1)} 米
${M.VIEWS[now(v)].note}`; }
      case 'thumbs': { const k = now(M.thumbAt(s)); return `第 ${k + 1} 个缩略图，共 ${M.THUMBS.length} 个
${M.THUMBS[k].name}`; }
    }
    return '';
  },
});
