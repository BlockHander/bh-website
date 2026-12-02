// Chapter 4 of Design Technology: sustainability, the circular economy and evaluation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f, r0 = M.r0;
startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'life': return `${M.STAGES[M.cycle(s, 'life', 5).k]}
giai đoạn ${M.cycle(s, 'life', 5).k + 1} trên 5`;
      case 'obsolete': return `năm ${f(M.OBS.years * M.smooth(0.03, 0.85, M.U(s, 'obsolete')), 1)}
${M.OBS.cShort} so với ${M.OBS.cLong} kg CO₂e trong ${M.OBS.years} năm`;
      case 'repair': return `khả năng sửa chữa A ${f(M.RIX.A, 1)}, B ${f(M.RIX.B, 1)}
trên 10`;
      case 'pillars': return "môi trường, xã hội, kinh tế\nbền vững ở nơi cả ba gặp nhau";
      case 'energy': return `đầy ${r0(M.KET.Qfull / 1000)} kJ, một cốc ${r0(M.KET.Qcup / 1000)} kJ
Q = mcΔT`;
      case 'flow': return `vật liệu mới cho ${M.FLOW.n} sản phẩm
tuyến tính ${M.FLOW.n}, tuần hoàn ${f(M.FLOW.virgin, 2)}`;
      case 'butterfly': return "vòng kĩ thuật, vòng sinh học\ncác vòng trong giữ được nhiều giá trị hơn";
      case 'disasm': return `tháo pin: A ${M.DIS.tA} s, B ${M.DIS.tB} s
vít, móc cài, một đầu nối`;
      case 'analysis': return `tổng thể X ${f(M.OVERALL.X, 2)}, Y ${f(M.OVERALL.Y, 2)}
điểm trung bình của hội đồng, 1–5`;
      case 'stages': return `chai PET: ${f(M.LCA.petEach, 2)} MJ
từ cái nôi đến nấm mồ`;
      case 'compare': return `hòa vốn ở ${f(M.LCA.even, 1)} lần dùng
năng lượng, MJ`;
      case 'eco': return `hòa vốn ở ${f(M.ECO.even, 1)} lần dùng
chỉ số sinh thái, mPt`;
    }
    return '';
  },
});
