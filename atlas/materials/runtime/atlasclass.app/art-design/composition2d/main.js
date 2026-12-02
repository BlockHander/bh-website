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
      case 'thirds': { const p = M.FOCAL[now(M.cycle(s, 'thirds', M.FOCAL.length))]; return `focal point ${f(p.at[0], 2)} across, ${f(p.at[1], 2)} up\nhorizon ${f(M.horizonOf(p), 2)} up`; }
      case 'format': { const F = M.FORMATS[now(M.cycle(s, 'format', M.FORMATS.length, 0.7))]; return `${F.name}: width ÷ height = ${f(M.ratioOf(F), 3)}\nsame area, ${M.FMT_AREA} units²`; }
      case 'crop': { const C = M.CROPS[now(M.cycle(s, 'crop', M.CROPS.length))]; return `crop ${C.w} × ${C.h} (${f(C.w / C.h, 2)})\nthe subject fills ${pc(M.subjShare(C))}`; }
      case 'golden': { const q = M.SQUARES[M.cycle(s, 'golden', M.GOLD.n).k]; return `square side ${f(q.s, 3)}\nevery rectangle left: ${f(M.PHI, 3)} to 1`; }
      case 'grid': { const L = M.LAYOUTS[now(M.cycle(s, 'grid', M.LAYOUTS.length, 0.7))], n = L.img[1]; return `image ${n} columns: ${n} × ${M.COL} + ${n - 1} × ${M.PAGE.gut} = ${M.spanW(n)} in\ncolumn ${M.COL} in · gutter ${M.PAGE.gut} in`; }
      case 'weight': { const d = M.dAt(M.clk(s, 'weight')), m = M.weightOf(M.RIGHT) * d; return `left ${M.weightOf(M.LEFT)} × ${M.LEFT.d} = ${M.MOM_L}\nright ${M.weightOf(M.RIGHT)} × ${f(d, 2)} = ${f(m, 1)} (hypothetical rule)`; }
      case 'path': { const p = M.pathAt(M.clk(s, 'path')), k = p.move > 0.5 ? p.next : p.k; return `${k + 1}. ${M.STOPS[k].name}\n${M.STOPS[k].why}`; }
      case 'negative': { const g = M.gapAt(M.clk(s, 'negative')); return `gap ${f(g, 2)}: shapes ${pc(M.posShare(g))}, space ${pc(1 - M.posShare(g))}`; }
      case 'depth': { const on = M.cuesAt(M.U(s, 'depth')), l = M.CUES.filter(q => on[q.key] > 0.5).map(q => q.name); return `cues: ${l.length ? l.join(', ') : 'none'}\nfarthest shape ${f(M.scaleOf(M.DEPTH.n - 1), 2)} the size of the nearest`; }
      case 'onept': { const c = M.oneAt(M.clk(s, 'onept')), o = M.showsOf(c.x, c.y, M.ONE.box[0], M.ONE.box[1], M.ONE.hz); return `box ${o.top ? 'below' : o.bottom ? 'above' : 'on'} eye level, ${c.x < 0 ? 'left' : 'right'} of the vanishing point\nback face × ${M.ONE.k} toward the VP`; }
      case 'twopt': { const c = M.twoAt(M.clk(s, 'twopt')); return `leading edge ${c.y + M.TWO.edge < M.TWO.hz ? 'below' : c.y > M.TWO.hz ? 'above' : 'across'} eye level\nvanishing points ${2 * M.TWO.vp} units apart`; }
      case 'fore': { const t = M.tiltOf(M.clk(s, 'fore')); return `tipped ${Math.round(t)}°: cos θ = ${f(M.shortOf(t), 2)}\ndrawn ${f(M.CARD.h * M.shortOf(t), 2)} of ${M.CARD.h} units`; }
      case 'view': { const v = M.viewAt(s); return `eye ${f(v.eye, 1)} m above the ground\n${M.VIEWS[now(v)].note}`; }
      case 'thumbs': { const k = now(M.thumbAt(s)); return `thumbnail ${k + 1} of ${M.THUMBS.length}\n${M.THUMBS[k].name}`; }
    }
    return '';
  },
});
