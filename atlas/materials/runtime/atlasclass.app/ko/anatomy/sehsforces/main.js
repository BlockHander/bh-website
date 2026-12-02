// Chapter 11: forces in sport, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f;
startBook({
  no: 11, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'vectors': { const p = M.smooth(0.04, 0.82, M.U(s, 'vectors')), q = M.posAt(p); return `이동 거리 ${f(p * M.DIST)} m · 변위 ${f(Math.hypot(...q))} m
스칼라와 벡터의 비교`; }
      case 'sprint': { const t = Math.min(M.sprintT(M.U(s, 'sprint')), M.T100); return `${f(t, 2)}초: ${f(M.vAt(t), 2)} m/s로 ${f(M.xAt(t), 1)} m
가속도 ${f(M.aAt(t), 2)} m/s²`; }
      case 'newton': { const t = 3 * M.smooth(0.06, 0.84, M.U(s, 'newton')); return `${f(t, 2)}초: F = ${M.SPRINT.m} × ${f(M.aAt(t), 2)} = ${f(M.SPRINT.m * M.aAt(t))} N
v = ${f(M.vAt(t), 2)} m/s`; }
      case 'third': { const j = M.jumpAt(M.U(s, 'third')); return `${j.name}: 지면 반력 ${f(j.F)} N
알짜힘 ${f(j.F - M.J_W)} N (무게 ${f(M.J_W)} N)`; }
      case 'landing': return `충격량은 어느 쪽이든 ${f(M.L_P)} N s
뻣뻣함 ${f(M.F_STIFF)} N · 부드러움 ${f(M.F_SOFT)} N (평균, 무게에 더해)`;
      case 'flight': { const t = M.S_T * M.smooth(0.08, 0.74, M.U(s, 'flight')), p = M.shotAt(t); return `${f(t, 2)}초: 옆으로 ${f(p.x, 1)} m, 위로 ${f(Math.max(p.y, 0), 1)} m
vₓ ${f(p.vx, 2)} m/s · v_y ${f(p.vy, 2)} m/s`; }
      case 'release': { const d = M.sweepDeg(M.U(s, 'release')); return `${f(d)}°, ${M.SHOT.v} m/s, ${M.SHOT.h} m 높이에서: ${f(M.rangeOf(M.SHOT.v, d, M.SHOT.h), 2)} m
최적 ${f(M.S_OPT, 1)}°: ${f(M.S_OPT_R, 2)} m`; }
      case 'com': return `바 ${M.FLOP.bar} m · 넘는 순간 질량 중심 ${f(M.COM_Y, 2)} m
바보다 ${f(M.COM_BELOW * 100)} cm 아래`;
      case 'bounce': { const t = M.B_TOTAL * 0.999 * M.smooth(0.04, 0.9, M.U(s, 'bounce')); return `e = √(${M.BALL.bounce}/${M.BALL.drop}) = ${f(M.E_BALL, 2)}
${M.ballAt(t).n}번째 튕김: ${f(100 * M.ballAt(t).y)} cm 위로`; }
      case 'friction': { const u = M.U(s, 'friction'); return `미는 힘 ${f(M.pushAt(u))} N · 마찰력 ${f(M.frictionAt(u))} N
${M.slipAt(u) ? `미끄러지는 중: μk R = ${f(M.F_K)} N` : `정지 상태, 최대 μs R = ${f(M.F_SMAX)} N`}`; }
      case 'work': return `W = ${M.JUMP.F} N × ${f(M.J_D, 3)} m = ${f(M.W_PUSH)} J
${M.JUMP.push}초 동안 평균 일률 ${f(M.P_AVG)} W`;
      case 'drag': { const v = M.rideV(M.U(s, 'drag')), F = M.dragOf(M.CDA.tuck, v); return `${f(v, 1)} m/s: 항력 ${f(F, 1)} N (웅크림)
항력에 맞서는 일률 ${f(F * v)} W`; }
      case 'magnus': return `마그누스 힘 ${f(M.K_F, 2)} N → 옆으로 ${f(M.K_ACC, 1)} m/s²
${M.KICK.dist} m 동안 휘어 ${f(M.K_BEND, 1)} m`;
      case 'analysis': { const t = M.PLATE_SPAN * 0.999 * M.smooth(0.03, 0.9, M.U(s, 'analysis')); return `${f(t, 2)}초: 체중의 ${f(M.forceBW(t), 2)}배(${M.phaseAt(t).name})
도약 ${f(M.CMJ_V, 2)} m/s → ${f(100 * M.CMJ_H)} cm`; }
    }
    return '';
  },
});
