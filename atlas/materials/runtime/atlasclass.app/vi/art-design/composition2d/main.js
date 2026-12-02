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
      case 'thirds': { const p = M.FOCAL[now(M.cycle(s, 'thirds', M.FOCAL.length))]; return `tiêu điểm ${f(p.at[0], 2)} sang ngang, ${f(p.at[1], 2)} lên trên
đường chân trời ${f(M.horizonOf(p), 2)} lên trên`; }
      case 'format': { const F = M.FORMATS[now(M.cycle(s, 'format', M.FORMATS.length, 0.7))]; return `${F.name}: rộng ÷ cao = ${f(M.ratioOf(F), 3)}
cùng diện tích, ${M.FMT_AREA} đơn vị²`; }
      case 'crop': { const C = M.CROPS[now(M.cycle(s, 'crop', M.CROPS.length))]; return `cắt ${C.w} × ${C.h} (${f(C.w / C.h, 2)})
chủ thể chiếm ${pc(M.subjShare(C))}`; }
      case 'golden': { const q = M.SQUARES[M.cycle(s, 'golden', M.GOLD.n).k]; return `cạnh hình vuông ${f(q.s, 3)}
mọi hình chữ nhật còn lại: ${f(M.PHI, 3)} so với 1`; }
      case 'grid': { const L = M.LAYOUTS[now(M.cycle(s, 'grid', M.LAYOUTS.length, 0.7))], n = L.img[1]; return `ảnh ${n} cột: ${n} × ${M.COL} + ${n - 1} × ${M.PAGE.gut} = ${M.spanW(n)} in
cột ${M.COL} in · rãnh cột ${M.PAGE.gut} in`; }
      case 'weight': { const d = M.dAt(M.clk(s, 'weight')), m = M.weightOf(M.RIGHT) * d; return `trái ${M.weightOf(M.LEFT)} × ${M.LEFT.d} = ${M.MOM_L}
phải ${M.weightOf(M.RIGHT)} × ${f(d, 2)} = ${f(m, 1)} (quy tắc giả định)`; }
      case 'path': { const p = M.pathAt(M.clk(s, 'path')), k = p.move > 0.5 ? p.next : p.k; return `${k + 1}. ${M.STOPS[k].name}\n${M.STOPS[k].why}`; }
      case 'negative': { const g = M.gapAt(M.clk(s, 'negative')); return `khoảng hở ${f(g, 2)}: các hình ${pc(M.posShare(g))}, khoảng trống ${pc(1 - M.posShare(g))}`; }
      case 'depth': { const on = M.cuesAt(M.U(s, 'depth')), l = M.CUES.filter(q => on[q.key] > 0.5).map(q => q.name); return `dấu hiệu: ${l.length ? l.join(', ') : 'none'}
hình xa nhất bằng ${f(M.scaleOf(M.DEPTH.n - 1), 2)} hình gần nhất`; }
      case 'onept': { const c = M.oneAt(M.clk(s, 'onept')), o = M.showsOf(c.x, c.y, M.ONE.box[0], M.ONE.box[1], M.ONE.hz); return `hộp ${o.top ? 'below' : o.bottom ? 'above' : 'on'} tầm mắt, ${c.x < 0 ? 'left' : 'right'} điểm tụ
mặt sau × ${M.ONE.k} về phía điểm tụ`; }
      case 'twopt': { const c = M.twoAt(M.clk(s, 'twopt')); return `cạnh đầu ${c.y + M.TWO.edge < M.TWO.hz ? 'below' : c.y > M.TWO.hz ? 'above' : 'across'} tầm mắt
các điểm tụ cách nhau ${2 * M.TWO.vp} đơn vị`; }
      case 'fore': { const t = M.tiltOf(M.clk(s, 'fore')); return `nghiêng ${Math.round(t)}°: cos θ = ${f(M.shortOf(t), 2)}
vẽ ${f(M.CARD.h * M.shortOf(t), 2)} trên ${M.CARD.h} đơn vị`; }
      case 'view': { const v = M.viewAt(s); return `mắt cao ${f(v.eye, 1)} m so với mặt đất
${M.VIEWS[now(v)].note}`; }
      case 'thumbs': { const k = now(M.thumbAt(s)); return `bản phác thảo nhỏ ${k + 1} trên ${M.THUMBS.length}
${M.THUMBS[k].name}`; }
    }
    return '';
  },
});
