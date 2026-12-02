// Chapter 6: water, rock and feedbacks, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still: the crack frozen and pushing, the ice half gone
  state: (clock, reduced) => ({ c: reduced ? 4.4 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'water': { const T = M.waterT(c); return `nước ở ${F(T)} °C: ${M.rhoAt(T).toFixed(5)} g/cm³
đá: ${M.ICE} g/cm³, thể tích tăng thêm ${Math.round(100 * M.EXPAND)}%`; }
      case 'frost': { const u = M.frostU(c); return `chu kỳ đóng băng–tan chảy ${Math.min(M.FROST.cycles, Math.floor(u * M.FROST.cycles) + 1)} trên ${M.FROST.cycles}
${M.phaseOf(u)}`; }
      case 'stream': return "nước chảy nhanh: mang theo mọi cỡ hạt\nnước chậm lại thả sỏi, rồi cát, bùn, sét";
      case 'cycle': return `đại dương ${(100 * M.share(M.STORES[0].km3)).toFixed(1)}% lượng nước của Trái Đất   nước ngọt ${(100 * M.FRESH).toFixed(1)}%
một phân tử ở trong không khí khoảng ${Math.round(M.AIR_DAYS)} ngày`;
      case 'feedback': { const f = M.iceFrac(c); return `băng phủ ${Math.round(100 * f)}%
hấp thụ ${k(M.meanAbs(f))} W/m² trong ${M.SUN_EX}`; }
    }
    return '';
  },
});
