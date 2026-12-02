// Chapter 5: land and water use, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const r = x => Math.round(x).toLocaleString('en-US');
const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 7.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'commons': { const n = M.cows(c); return `${n} con bò   mỗi con ${F(M.perCow(n), 1)} L   tổng cộng ${r(M.total(n))} L
thêm một con bò: chủ ${F(M.gainToHerder(n), 1)} L, đồng cỏ ${F(M.changeToAll(n), 1)} L`; }
      case 'clear': { const s = M.clearAt(c), up = M.cutSize(s) > 0.5; return `cây còn đứng ${M.N_TREES - M.N_CUT + (up ? M.N_CUT : 0)} trên ${M.N_TREES}
${s.rain > 0.05 ? "mưa: khối đất trơ bị xói mòn" : up ? (s.u > 0.5 ? "khối đất đang mọc lại" : "rừng còn nguyên") : "khối đã bị chặt trắng"}`; }
      case 'green': { const y = M.grYear(c); return `năm ${Math.round(y)}
năng suất ngũ cốc thế giới ${F(M.yieldAt(y), 2)} t/ha`; }
      case 'till': return `nitrogen đã bón ${M.FERT.applied} kg/ha
được hấp thụ ${M.N_UPTAKE}   bị rửa trôi hoặc cuốn đi ${M.N_LOST}`;
      case 'irrig': return `mất đi: ${M.IRRIG.map(m => `${m.name.toLowerCase()} ${pc(m.lost)}`).join('   ')}
nông nghiệp dùng khoảng ${pc(M.AG_SHARE)} nước ngọt của con người`;
      case 'pests': { const { g, t } = M.resAt(c), gg = t < 0.6 ? g : g + 1; return `thế hệ ${gg}
kháng thuốc ${F(100 * M.pGen(gg), 1)}%`; }
      case 'cafo': return `CAFO: ${M.CAFO.n} con vật, nuôi nhốt, cho ăn ngũ cốc và đậu nành
đồng cỏ: cùng ${M.CAFO.n} con, trên diện tích đất lớn hơn nhiều`;
      case 'graze': { const u = M.frac(c / M.GRAZE.run); return `chăn thả không nghỉ: cỏ ${pc(M.overGrass(u))}
luân phiên: đàn ở ô ${M.padHerd(u) + 1}, mọi ô ≥ 50%`; }
      case 'fish': { const t = Math.max(M.fishT(c), 0.05), N = M.fishN(t); return `năm ${F(t, 1)}   trữ lượng ${r(N)} nghìn t
tái sinh ${r(M.regrow(N))}   đánh bắt ${M.fishCatch(t)}   MSY ${M.MSY}`; }
      case 'mine': { const s = M.stripAt(c); return `${s.back > 0 ? "lấp lại và phục hồi" : `dải ${s.k + 1} trên ${M.STRIP.n}`}
quặng ${F(100 * M.ORE.grade, 1)}% kim loại: ${M.rockPer(M.ORE.grade)} t quặng trên mỗi t kim loại`; }
      case 'urban': { const h = M.ghHead(c), w = M.table(M.GH.well, h); return `mực nước ngầm tại giếng ${F(w, 2)} m
nước mặn sâu ${r(M.iface(M.GH.well, h))} m   giếng ${M.GH.wellDepth} m: ${M.wellSalty(h) ? 'salty' : 'fresh'}`; }
      case 'foot': return `dấu chân ${M.FOOT.per} gha   năng lực sinh học ${M.FOOT.bio} gha trên mỗi người
${F(M.EARTHS, 2)} Trái Đất   ngày ${Math.floor(M.footDay(c)) + 1} trên 365`;
      case 'yield': return `tái sinh ${M.YLD.R}/năm   thu hoạch ${r(M.harvest(c))}/năm
trữ lượng ${r(M.stock(c))}`;
      case 'runoff': return M.COVER.map(v => `${v.imp.padEnd(8)} chảy tràn ${String(v.run).padStart(2)}%   thấm ${v.shallow + v.deep}%`).join('\n');
      case 'ipm': { const d = Math.max(M.ipmT(c), 0.2); return `ngày ${Math.round(d)}   rệp ${r(M.aphids(d))} trên mỗi cây
ngưỡng ${M.IPM.thr}   không kiểm soát: ${r(M.aphidsFree(d))}`; }
      case 'terrace': return "hàng chạy xuống dốc: đất bị cuốn đi\nruộng bậc thang: nước được giữ trên mỗi bậc";
      case 'aqua': return `nuôi trồng thủy sản: ${pc(M.AQUA.share)} sản lượng động vật thủy sinh (${M.AQUA.year})`;
      case 'forest': { const m = Array.from({ length: M.STAND.n }, (_, i) => M.treeAge(i, c)).filter(a => a >= M.STAND.cutAt).length; return `${M.STAND.n} cây, ${m} cây được đánh dấu để đốn
nhiên liệu trên nền rừng ${pc(M.fuel(c))}`; }
    }
    return '';
  },
});
