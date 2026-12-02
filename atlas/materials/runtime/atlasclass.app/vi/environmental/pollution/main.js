// Chapter 8: aquatic and terrestrial pollution, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${Math.round(100 * x)}%`;

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // still frames: the plume mid-river, the oxygen low, both receptor kinds bound, the wave in the forest, the bloom
  // dying, …; one clock for every scene, so pick a moment that reads in most
  state: (clock, reduced) => ({ c: reduced ? 6.6 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'sources': return "nguồn điểm: một đường ống\nnguồn phân tán: cả rìa cánh đồng";
      case 'sag': { const x = M.sagX(c); return `${x < 0 ? `${F(-x, 0)} km phía trên` : `${F(x, 0)} km phía dưới`} cống xả
DO ${F(M.DO(x))} mg/L   BOD ${F(M.bod(x))} mg/L`; }
      case 'endo': { const b = M.boundNow(c); return `thụ thể được gắn: hormone ${b.hormone}, chất bắt chước ${b.mimic}
cả hai đều bật phản ứng`; }
      case 'wet': { const w = M.waveAt(c); return `${w.d < 0 ? `cách rừng ${Math.round(-w.d)} m` : `${Math.round(Math.min(w.d, M.WAVE.belt))} m vào trong rừng`}
chiều cao sóng ${F(w.H, 2)} m (${pct(w.H / M.WAVE.H0)} trên ${F(M.WAVE.H0, 1)} m)`; }
      case 'eutro': { const u = M.eutroU(c), d = M.bottomDO(u); return `O₂ nước tầng đáy ${F(d)} mg/L${d < M.EUTRO.hypoxic ? ", thiếu oxygen" : ''}
tảo nở hoa ${pct(M.bloom(u))}   chất dinh dưỡng ${pct(M.nutrients(u))}`; }
      case 'thermal': { const t = M.thermT(c); return `nước ${F(t)} °C
chứa tối đa ${F(M.doSat(t))} mg/L O₂`; }
      case 'pops': return "bay hơi ở nơi ấm, ngưng tụ ở nơi lạnh\nchúng kết thúc ở Bắc Cực";
      case 'biomag': return M.CHAIN.map((v, i) => `${v.name.toLowerCase().padEnd(18)} ${String(+M.ppm(i).toPrecision(2)).padStart(5)} ppm`).reverse().join('\n');
      case 'landfill': return "nước rỉ rác xuống các đường ống (màu xanh lam)\nmethane lên các giếng (màu đỏ)";
      case 'msw': return `Mỹ 2018: ${M.MSW_TOTAL} triệu tấn
${F(M.LB_PER_DAY)} lb mỗi người mỗi ngày`;
      case 'sewage': return `BOD ${M.STAGES.slice(0, 4).map(s => s.bod).join(' → ')} mg/L
đã loại bỏ ${pct((M.RAW_BOD - M.STAGES[3].bod) / M.RAW_BOD)}`;
      case 'ld50': { const u = M.testU(c); return `số chết ${M.TEST.deaths.map(k => M.deadNow(k, u)).join(', ')} trên ${M.TEST.n}
LD50 ${M.LD50_TEST} mg/kg`; }
      case 'dose': { const d = 10 ** M.doseLog(c); return `liều ${+d.toPrecision(2)} mg/kg
tác dụng ${pct(M.resp(d, M.DR.ED50))}   chết ${pct(M.resp(d, M.DR.LD50))}`; }
      case 'health': return "hít vào · nuốt vào · qua da";
      case 'vector': { const v = M.infection(M.vecU(c)); return `người A ${v.a > 0.5 ? 'infected' : "không bị nhiễm"}   người B ${v.b > 0.5 ? 'infected' : "không bị nhiễm"}
muỗi ${v.load > 0.5 ? "mang ký sinh trùng" : "không mang"}`; }
    }
    return '';
  },
});
