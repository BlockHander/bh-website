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
      case 'sprints': return `최고 ${M.P_PEAK} W → 최저 ${M.P_LOW} W
피로 지수 ${f(M.FI, 1)}%`;
      case 'chain': return M.frac(M.clk(s, 'chain') / M.RUN.chain) < 0.5 ? "중추: 뇌, 척수, 운동 뉴런\n근육에 닿는 신호가 줄어듭니다" : "말초: 신경근 접합부와 근섬유\n근섬유가 신호에 덜 반응합니다";
      case 'pcr': { const t = tr(s, 'pcr', 0, M.PCR.span); return `${Math.round(t)}초: PCr은 안정 시의 ${f(M.pcrAt(t))}%
쓴 양의 절반이 ${M.PCR.half}초에 돌아옵니다`; }
      case 'glycogen': { const t = tr(s, 'glycogen', 0, M.GLY.span); return `${Math.round(t)}분: 물만 ${Math.round(M.glyAt(t, M.GLY.without))}, ${M.CARB_H} g/h ${Math.round(M.glyAt(t, M.GLY.with))} mmol/kg
예시`; }
      case 'acid': { const ph = M.phAt(M.U(s, 'acid')); return `pH ${f(ph, 2)}: [H⁺] ${Math.round(M.hplus(ph))} nmol/L
안정 시의 ${f(M.hplus(ph) / M.hplus(M.PH.rest), 2)}배`; }
      case 'heat': { const t = tr(s, 'heat', 0, M.HEAT.span); return `${Math.round(t)}분: 수분 없음 ${f(M.coreAt(t, M.HEAT.dry), 1)} °C · 수분 섭취 ${f(M.coreAt(t, M.HEAT.fluids), 1)} °C
예시`; }
      case 'epoc': return `빠른 ${f(M.EP_FAST, 1)} L · 느린 ${f(M.EP_SLOW, 1)} L, ${M.EP.span}분 동안
가상의 값`;
      case 'resynth': { const t = tr(s, 'resynth', 0, M.RS.span); return `${Math.round(t)}시간: ${M.RS_PLANS.map(p => Math.round(M.rsAt(p, t))).join(' · ')} mmol/kg
즉시 · 2시간 늦게 · 저탄수화물`; }
      case 'lactate': { const t = tr(s, 'lactate', 0, M.LR.span); return `${Math.round(t)}분: 능동 ${f(M.lacAt(t, M.LR.tauActive), 1)} · 수동 ${f(M.lacAt(t, M.LR.tauPassive), 1)} mmol/L
예시`; }
      case 'cold': return `${M.CWI.temp} °C 물, ${M.CWI.min}분
근육통은 줄지만 반복하면 근력 향상을 둔화시킬 수 있습니다`;
      case 'over': { const o = M.OVER[M.cycle(s, 'over', 3).k]; return `${o.name}
수행 능력 회복까지 ${o.back}`; }
    }
    return '';
  },
});
