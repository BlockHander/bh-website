// Chapter 1: chemistry of life, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, LIVE } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment (reduced motion): every scene mid-way through something it shows
  state: (clock, reduced) => ({ c: reduced ? 47 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'water': return `liên kết hydrogen đang hiển thị  ${LIVE.hb}
phân tử  ${M.WATER.n}`;
      case 'cap': return M.CAP.radii.map(r => `r ${r} mm   dâng ${f1(M.capHeight(r) * M.capRise(c))} mm`).join('\n');
      case 'heat': { const t = M.heatTime(c); return `t ${Math.round(t)} s   nhiệt cấp vào ${Math.round(M.HEAT.P * t)} J mỗi chất
nước ${f1(M.temp(M.HEAT.cWater, t))} °C   ethanol ${f1(M.temp(M.HEAT.cEthanol, t))} °C`; }
      case 'elem': { const C = M.CLASSES[M.elemClass(c)]; return `${C.name.toLowerCase()}\n${C.els.join('  ')}${C.note ? `   (${C.note})` : ''}`; }
      case 'poly': { const j = M.polyJoined(c); return `${M.polyBuilding(c) ? "phản ứng loại nước" : 'hydrolysis'}
monomer trong chuỗi ${j + 1}   liên kết ${j}   nước thoát ra ${j}`; }
      case 'carb': return `mạch thẳng   ${LIVE.lin} đường, 1 đầu
phân nhánh ${LIVE.br} đường, ${LIVE.ends} đầu`;
      case 'fat': return `no: 0 C=C, xếp khít, thể rắn
không no: mỗi loại 1 C=C, gấp khúc, thể lỏng`;
      case 'strand': return `nucleotide đã thêm  ${M.strandCycle(c)}
kéo dài theo chiều 5′ → 3′`;
      case 'helix': { const s = M.HELIX.seq; return `${s.length} cặp base   ${f1(M.gcPercent(s))}% G–C
liên kết hydrogen ${M.hbTotal(s)}`; }
      case 'peptide': return `amino acid đã thêm  ${M.peptideCycle(c)}
đầu N → đầu C`;
      case 'fold': { const [a, b] = M.foldAt(c); return a === b ? `${M.FOLD.names[a]} structure` : b === 0 ? 'denaturing' : `${M.FOLD.names[a]} → ${M.FOLD.names[b]}`; }
    }
    return '';
  },
});
