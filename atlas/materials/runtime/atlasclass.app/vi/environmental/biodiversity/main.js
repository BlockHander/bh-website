// Chapter 2: biodiversity (AP Environmental Science, Unit 2), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${Math.round(x * 100)}%`;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['sec'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 9.3 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'island': return M.ISLANDS.map(I => `${I.name.toLowerCase().padEnd(19)} ${String(M.onIsland(I, c)).padStart(2)} loài (cân bằng ${I.S})`).join('\n');
      case 'plots': { const n = M.counted(c); return `đã đếm ${n} trên 20 trong mỗi ô
${M.PLOTS.list.map(L => `${L.name.slice(-1)} ${M.tally(L.counts, n).slice(0, M.richness(L.counts)).join('·')}`).join('   ')}`; }
      case 'bottle': { const s = M.botStage(c), after = s.hit >= 1; return `quần thể ${M.botAlive(c)}
allele ${after ? M.ALLELES_AFTER : M.ALLELES_BEFORE} trên ${M.ALLELES_BEFORE}`; }
      case 'services': return `chảy tràn   rừng ${pct(M.RAIN.runoff.forest)}   đất phát quang ${pct(M.RAIN.runoff.cleared)}
thấm vào   rừng ${pct(1 - M.RAIN.runoff.forest)}   đất phát quang ${pct(1 - M.RAIN.runoff.cleared)}`;
      case 'tol': { const t = M.probeT(c); return `nước ${F(t, 1)} °C   độ phong phú tương đối ${pct(M.perf(t))}
${M.zone(t)}`; }
      case 'sea': { const L = M.seaLevel(c); return `mực nước biển ${F(L, 0)} m   băng hà ${pct(M.iceShare(c))}
cầu đất liền Bering ${M.bridgeOpen(c) ? 'dry' : 'flooded'}`; }
      case 'select': { const s = M.selStage(c), g = s.swap > 0.5 ? s.g + 1 : s.g; return `thế hệ ${g}
độ sâu mỏ trung bình ${F(M.meanAt(g))} mm`; }
      case 'succ': { const sec = page.look.sec ? 1 : 0, t = M.succT(c, sec); return `diễn thế ${sec ? 'secondary' : 'primary'}, năm ~${Math.round(M.years(c, sec) / 10) * 10}
${M.stageName(t, sec).toLowerCase()}   sinh khối ${pct(M.biomass(t, sec))}`; }
    }
    return '';
  },
});
