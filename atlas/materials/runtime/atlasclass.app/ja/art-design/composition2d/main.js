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
      case 'thirds': { const p = M.FOCAL[now(M.cycle(s, 'thirds', M.FOCAL.length))]; return `焦点：横 ${f(p.at[0], 2)}、縦 ${f(p.at[1], 2)}
水平線：縦 ${f(M.horizonOf(p), 2)}`; }
      case 'format': { const F = M.FORMATS[now(M.cycle(s, 'format', M.FORMATS.length, 0.7))]; return `${F.name}：幅 ÷ 高さ = ${f(M.ratioOf(F), 3)}
同じ面積、${M.FMT_AREA} 単位²`; }
      case 'crop': { const C = M.CROPS[now(M.cycle(s, 'crop', M.CROPS.length))]; return `トリミング ${C.w} × ${C.h}（${f(C.w / C.h, 2)}）
主題が占める割合 ${pc(M.subjShare(C))}`; }
      case 'golden': { const q = M.SQUARES[M.cycle(s, 'golden', M.GOLD.n).k]; return `正方形の1辺 ${f(q.s, 3)}
残る長方形はすべて：${f(M.PHI, 3)} 対 1`; }
      case 'grid': { const L = M.LAYOUTS[now(M.cycle(s, 'grid', M.LAYOUTS.length, 0.7))], n = L.img[1]; return `画像 ${n} 段：${n} × ${M.COL} + ${n - 1} × ${M.PAGE.gut} = ${M.spanW(n)} in
段 ${M.COL} in · 段間 ${M.PAGE.gut} in`; }
      case 'weight': { const d = M.dAt(M.clk(s, 'weight')), m = M.weightOf(M.RIGHT) * d; return `左 ${M.weightOf(M.LEFT)} × ${M.LEFT.d} = ${M.MOM_L}
右 ${M.weightOf(M.RIGHT)} × ${f(d, 2)} = ${f(m, 1)}（仮のルール）`; }
      case 'path': { const p = M.pathAt(M.clk(s, 'path')), k = p.move > 0.5 ? p.next : p.k; return `${k + 1}. ${M.STOPS[k].name}\n${M.STOPS[k].why}`; }
      case 'negative': { const g = M.gapAt(M.clk(s, 'negative')); return `すき間 ${f(g, 2)}：形 ${pc(M.posShare(g))}、空間 ${pc(1 - M.posShare(g))}`; }
      case 'depth': { const on = M.cuesAt(M.U(s, 'depth')), l = M.CUES.filter(q => on[q.key] > 0.5).map(q => q.name); return `手がかり：${l.length ? l.join(', ') : 'none'}
最も遠い形は、最も近い形の${f(M.scaleOf(M.DEPTH.n - 1), 2)}の大きさ`; }
      case 'onept': { const c = M.oneAt(M.clk(s, 'onept')), o = M.showsOf(c.x, c.y, M.ONE.box[0], M.ONE.box[1], M.ONE.hz); return `箱は目の高さの${o.top ? 'below' : o.bottom ? 'above' : 'on'}、消失点の${c.x < 0 ? 'left' : 'right'}
奥の面は消失点に向かって × ${M.ONE.k}`; }
      case 'twopt': { const c = M.twoAt(M.clk(s, 'twopt')); return `手前の辺は目の高さの${c.y + M.TWO.edge < M.TWO.hz ? 'below' : c.y > M.TWO.hz ? 'above' : 'across'}
消失点は ${2 * M.TWO.vp} 単位離れている`; }
      case 'fore': { const t = M.tiltOf(M.clk(s, 'fore')); return `${Math.round(t)}° 傾いた状態：cos θ = ${f(M.shortOf(t), 2)}
描かれた長さ ${f(M.CARD.h * M.shortOf(t), 2)}（全体 ${M.CARD.h} 単位）`; }
      case 'view': { const v = M.viewAt(s); return `目は地面から ${f(v.eye, 1)} m
${M.VIEWS[now(v)].note}`; }
      case 'thumbs': { const k = now(M.thumbAt(s)); return `サムネイル ${k + 1}（全 ${M.THUMBS.length}）
${M.THUMBS[k].name}`; }
    }
    return '';
  },
});
