// Chapter 5: hormones and reproduction, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'glands': { const g = M.GLANDS[M.cycle(s, 'glands', M.GLANDS.length).k]; return `${g.name}: ${g.makes}\n${g.does}`; }
      case 'receptors': return M.recStep(M.U(s, 'receptors'));
      case 'pituitary': return M.cycle(s, 'pituitary', 2).k ? "tuyến yên sau\ngiải phóng ADH và oxytocin do vùng dưới đồi tạo ra" : "tuyến yên trước\ntự tạo hormone của mình khi các hormone giải phóng đến";
      case 'thyroid': { const l = M.levelAt(M.U(s, 'thyroid')); return `T₃ và T₄: ${l > 0.5 ? 'high' : 'low'}
${l > 0.5 ? "điều hòa ngược mạnh: TRH và TSH giảm" : "điều hòa ngược yếu: TRH và TSH tăng"}`; }
      case 'glucose': { const t = M.tGlu(M.U(s, 'glucose')); return `${Math.round(M.gluAt(t))} mg/dL lúc ${t.toFixed(1)} h (minh họa)
${M.gluSay(t)}`; }
      case 'adrenal': { const z = M.ZONES[M.cycle(s, 'adrenal', M.ZONES.length).k]; return `${z.name}: ${z.makes}\n${z.does}`; }
      case 'cycle': { const d = M.dayAt(M.U(s, 'cycle')); return `ngày ${Math.min(Math.floor(d) + 1, M.DAYS)} trong ${M.DAYS}
${M.phase(d)}`; }
      case 'fert': return `${M.FERT[M.fertAt(M.U(s, 'fert'))]}
${M.CHROMO.gamete} + ${M.CHROMO.gamete} = ${M.CHROMO.zygote} nhiễm sắc thể`;
    }
    return '';
  },
});
