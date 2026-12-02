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
      case 'thirds': { const p = M.FOCAL[now(M.cycle(s, 'thirds', M.FOCAL.length))]; return `視覺焦點：橫向 ${f(p.at[0], 2)}，向上 ${f(p.at[1], 2)}
地平線：向上 ${f(M.horizonOf(p), 2)}`; }
      case 'format': { const F = M.FORMATS[now(M.cycle(s, 'format', M.FORMATS.length, 0.7))]; return `${F.name}：寬 ÷ 高 = ${f(M.ratioOf(F), 3)}
同樣的面積，${M.FMT_AREA} 平方單位`; }
      case 'crop': { const C = M.CROPS[now(M.cycle(s, 'crop', M.CROPS.length))]; return `裁切 ${C.w} × ${C.h}（${f(C.w / C.h, 2)}）
主體佔 ${pc(M.subjShare(C))}`; }
      case 'golden': { const q = M.SQUARES[M.cycle(s, 'golden', M.GOLD.n).k]; return `正方形邊長 ${f(q.s, 3)}
剩下的每個矩形：${f(M.PHI, 3)} 比 1`; }
      case 'grid': { const L = M.LAYOUTS[now(M.cycle(s, 'grid', M.LAYOUTS.length, 0.7))], n = L.img[1]; return `圖片 ${n} 欄：${n} × ${M.COL} + ${n - 1} × ${M.PAGE.gut} = ${M.spanW(n)} 英寸
欄寬 ${M.COL} 英寸 · 欄間距 ${M.PAGE.gut} 英寸`; }
      case 'weight': { const d = M.dAt(M.clk(s, 'weight')), m = M.weightOf(M.RIGHT) * d; return `左 ${M.weightOf(M.LEFT)} × ${M.LEFT.d} = ${M.MOM_L}
右 ${M.weightOf(M.RIGHT)} × ${f(d, 2)} = ${f(m, 1)}（假設的規則）`; }
      case 'path': { const p = M.pathAt(M.clk(s, 'path')), k = p.move > 0.5 ? p.next : p.k; return `${k + 1}. ${M.STOPS[k].name}\n${M.STOPS[k].why}`; }
      case 'negative': { const g = M.gapAt(M.clk(s, 'negative')); return `間隙 ${f(g, 2)}：形狀 ${pc(M.posShare(g))}，空間 ${pc(1 - M.posShare(g))}`; }
      case 'depth': { const on = M.cuesAt(M.U(s, 'depth')), l = M.CUES.filter(q => on[q.key] > 0.5).map(q => q.name); return `線索：${l.length ? l.join(', ') : 'none'}
最遠的形狀是最近形狀大小的 ${f(M.scaleOf(M.DEPTH.n - 1), 2)}`; }
      case 'onept': { const c = M.oneAt(M.clk(s, 'onept')), o = M.showsOf(c.x, c.y, M.ONE.box[0], M.ONE.box[1], M.ONE.hz); return `箱子在視平線${o.top ? 'below' : o.bottom ? 'above' : 'on'}，位於消失點的${c.x < 0 ? 'left' : 'right'}
後面的面 × ${M.ONE.k} 朝消失點縮小`; }
      case 'twopt': { const c = M.twoAt(M.clk(s, 'twopt')); return `最前緣在視平線${c.y + M.TWO.edge < M.TWO.hz ? 'below' : c.y > M.TWO.hz ? 'above' : 'across'}
兩個消失點相距 ${2 * M.TWO.vp} 單位`; }
      case 'fore': { const t = M.tiltOf(M.clk(s, 'fore')); return `傾斜 ${Math.round(t)}°：cos θ = ${f(M.shortOf(t), 2)}
畫出 ${f(M.CARD.h * M.shortOf(t), 2)}，共 ${M.CARD.h} 單位`; }
      case 'view': { const v = M.viewAt(s); return `眼睛離地 ${f(v.eye, 1)} 公尺
${M.VIEWS[now(v)].note}`; }
      case 'thumbs': { const k = now(M.thumbAt(s)); return `第 ${k + 1} 張縮圖，共 ${M.THUMBS.length} 張
${M.THUMBS[k].name}`; }
    }
    return '';
  },
});
