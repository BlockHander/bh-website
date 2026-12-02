// Chapter 3: color, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`, L = x => `L* ${Math.round(x)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['near', 'two', 'uni'], clock0: 0.6,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'dims': { const d = M.dimsAt(M.U(s, 'dims')); return `색상 ${d.sat < 0.02 ? "없음 (회색)" : d.name} · 명도 ${d.step.toFixed(1)}단계 (${L(d.L)}) · 채도 ${pc(d.sat)}
지금 변하는 것: ${d.phase}`; }
      case 'wheel': { const k = M.cycle(s, 'wheel', 3).k, h = M.ofOrder(k).map(M.hue); return k === 2 ? `3차색: ${h.slice(0, 3).join(', ')},
${h.slice(3).join(', ')}` : `${M.ORDERS[k]}: ${h.join(', ')}\n${k ? "양옆의 두 원색에서 각각 섞은 색" : "다른 색상을 섞어 만들지 않음 (이 모형에서)"}`; }
      case 'scheme': { const x = M.schemeOf(s, (page.look.near || 0) > 0.5); return `${x.name}: ${x.at.map(M.hue).join(', ')}\n${x.at.length > 1 ? `빨강에서 최대 ${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i)))}칸 (${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i))) * M.DEG}°) 떨어짐` : "위치는 하나: 명도와 채도가 차이를 만듦"}`; }
      case 'tts': { const t = M.ttsAt(s), m = M.MIXES[t.row]; return `빨강 + ${pc(M.AMOUNTS[t.j])} ${m.adds}: ${L(M.MIX_L[t.row][t.j])}
${m.name.toLowerCase()}: ${m.does}`; }
      case 'mix': { const d = M.mixD(M.U(s, 'mix')); return `빛은 더해진다: ${M.ADD.names.join(' + ')} = ${M.ADD.all}
잉크는 빼진다: ${M.SUB.names.join(' + ')} = ${M.SUB.all}${M.allOn(d) ? '' : "   (원판이 떨어져 있음)"}`; }
      case 'temp': return "따뜻한 색은 앞으로, 차가운 색은 뒤로 보임\n모든 견본은 실제로 화면 위에 있음";
      case 'albers': { const two = (page.look.two || 0) > 0.5, g = M.ALB_L[two ? 1 : 0]; return `${two ? `회색 두 개: 검정 위 ${L(g[0])}, 흰색 위 ${L(g[1])}` : `회색 하나: 검정 위와 흰색 위 모두 ${L(g[0])}`}\n${M.bridgeU(M.U(s, 'albers')) > 0.5 ? "다리가 이어짐" : "다리가 떨어짐"}`; }
      case 'grey': return `이전: ${M.BEFORE.map(p => Math.round(p.L)).join(', ')} (폭 ${Math.round(M.spread(M.BEFORE))})
이후: ${M.AFTER.map(p => Math.round(p.L)).join(', ')} (폭 ${Math.round(M.spread(M.AFTER))})`;
      case 'emph': return (page.look.uni || 0) > 0.5 ? "같은 색상 계열의 반복: 통일\n따뜻한 강조색 하나: 강조" : "무채색 여덟 개와 채도 높은 빨강 하나\n빨강이 초점이 됨";
      case 'gamut': { const p = M.gamutDot(M.U(s, 'gamut')); return M.inside(M.CMYK, p) ? "RGB와 CMYK 안쪽\n보이는 그대로 인쇄됨" : "RGB 안쪽, CMYK 바깥쪽\n인쇄 가능한 가장 가까운 색으로 인쇄됨"; }
    }
    return '';
  },
});
