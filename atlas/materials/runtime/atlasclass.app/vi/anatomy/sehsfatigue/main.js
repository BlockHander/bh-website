// Chapter 7 (HL): fatigue and recovery, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f;
const tr = (s, key, a, b) => a + (b - a) * 0.999 * M.smooth(0.03, 0.86, M.U(s, key));
startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sprints': return `đỉnh ${M.P_PEAK} W → thấp nhất ${M.P_LOW} W
chỉ số mệt mỏi ${f(M.FI, 1)}%`;
      case 'chain': return M.frac(M.clk(s, 'chain') / M.RUN.chain) < 0.5 ? "trung ương: não, tủy sống, nơ-ron vận động\nít xung lực hơn đến được cơ" : "ngoại biên: khớp thần kinh–cơ và sợi cơ\nsợi cơ đáp ứng ít hơn với xung lực";
      case 'pcr': { const t = tr(s, 'pcr', 0, M.PCR.span); return `${Math.round(t)} s: PCr ${f(M.pcrAt(t))}% so với lúc nghỉ
một nửa lượng đã dùng được trả lại sau ${M.PCR.half} s`; }
      case 'glycogen': { const t = tr(s, 'glycogen', 0, M.GLY.span); return `${Math.round(t)} phút: chỉ uống nước ${Math.round(M.glyAt(t, M.GLY.without))}, với ${M.CARB_H} g/h ${Math.round(M.glyAt(t, M.GLY.with))} mmol/kg
minh họa`; }
      case 'acid': { const ph = M.phAt(M.U(s, 'acid')); return `pH ${f(ph, 2)}: [H⁺] ${Math.round(M.hplus(ph))} nmol/L
${f(M.hplus(ph) / M.hplus(M.PH.rest), 2)} × lúc nghỉ`; }
      case 'heat': { const t = tr(s, 'heat', 0, M.HEAT.span); return `${Math.round(t)} phút: không uống nước ${f(M.coreAt(t, M.HEAT.dry), 1)} °C · có uống nước ${f(M.coreAt(t, M.HEAT.fluids), 1)} °C
minh họa`; }
      case 'epoc': return `nhanh ${f(M.EP_FAST, 1)} L · chậm ${f(M.EP_SLOW, 1)} L trong ${M.EP.span} phút
giả định`;
      case 'resynth': { const t = tr(s, 'resynth', 0, M.RS.span); return `${Math.round(t)} h: ${M.RS_PLANS.map(p => Math.round(M.rsAt(p, t))).join(' · ')} mmol/kg
ngay lập tức · muộn 2 h · ít carbohydrate`; }
      case 'lactate': { const t = tr(s, 'lactate', 0, M.LR.span); return `${Math.round(t)} phút: chủ động ${f(M.lacAt(t, M.LR.tauActive), 1)} · thụ động ${f(M.lacAt(t, M.LR.tauPassive), 1)} mmol/L
minh họa`; }
      case 'cold': return `nước ${M.CWI.temp} °C, ${M.CWI.min} phút
đỡ đau nhức hơn; có thể làm giảm mức tăng sức mạnh nếu dùng thường xuyên`;
      case 'over': { const o = M.OVER[M.cycle(s, 'over', 3).k]; return `${o.name}
hiệu suất trở lại sau ${o.back}`; }
    }
    return '';
  },
});
