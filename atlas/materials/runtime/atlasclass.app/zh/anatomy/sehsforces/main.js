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
      case 'vectors': { const p = M.smooth(0.04, 0.82, M.U(s, 'vectors')), q = M.posAt(p); return `路程 ${f(p * M.DIST)} m · 位移 ${f(Math.hypot(...q))} m
标量对矢量`; }
      case 'sprint': { const t = Math.min(M.sprintT(M.U(s, 'sprint')), M.T100); return `${f(t, 2)} s:${f(M.xAt(t), 1)} m,速度 ${f(M.vAt(t), 2)} m/s
加速度 ${f(M.aAt(t), 2)} m/s²`; }
      case 'newton': { const t = 3 * M.smooth(0.06, 0.84, M.U(s, 'newton')); return `${f(t, 2)} s:F = ${M.SPRINT.m} × ${f(M.aAt(t), 2)} = ${f(M.SPRINT.m * M.aAt(t))} N
v = ${f(M.vAt(t), 2)} m/s`; }
      case 'third': { const j = M.jumpAt(M.U(s, 'third')); return `${j.name}:地面反作用力 ${f(j.F)} N
合力 ${f(j.F - M.J_W)} N(重力 ${f(M.J_W)} N)`; }
      case 'landing': return `冲量 ${f(M.L_P)} N s,两种情况相同
僵硬 ${f(M.F_STIFF)} N · 柔软 ${f(M.F_SOFT)} N(平均值，在重力之外)`;
      case 'flight': { const t = M.S_T * M.smooth(0.08, 0.74, M.U(s, 'flight')), p = M.shotAt(t); return `${f(t, 2)} s:水平 ${f(p.x, 1)} m,向上 ${f(Math.max(p.y, 0), 1)} m
vₓ ${f(p.vx, 2)} m/s · v_y ${f(p.vy, 2)} m/s`; }
      case 'release': { const d = M.sweepDeg(M.U(s, 'release')); return `${f(d)}°,${M.SHOT.v} m/s,自 ${M.SHOT.h} m 高:${f(M.rangeOf(M.SHOT.v, d, M.SHOT.h), 2)} m
最优 ${f(M.S_OPT, 1)}°:${f(M.S_OPT_R, 2)} m`; }
      case 'com': return `横杆 ${M.FLOP.bar} m · 越杆时质心 ${f(M.COM_Y, 2)} m
低于横杆 ${f(M.COM_BELOW * 100)} cm`;
      case 'bounce': { const t = M.B_TOTAL * 0.999 * M.smooth(0.04, 0.9, M.U(s, 'bounce')); return `e = √(${M.BALL.bounce}/${M.BALL.drop}) = ${f(M.E_BALL, 2)}
第 ${M.ballAt(t).n} 次弹跳：向上 ${f(100 * M.ballAt(t).y)} cm`; }
      case 'friction': { const u = M.U(s, 'friction'); return `推力 ${f(M.pushAt(u))} N · 摩擦力 ${f(M.frictionAt(u))} N
${M.slipAt(u) ? `滑动：μk R = ${f(M.F_K)} N` : `静止，最大 μs R = ${f(M.F_SMAX)} N`}`; }
      case 'work': return `W = ${M.JUMP.F} N × ${f(M.J_D, 3)} m = ${f(M.W_PUSH)} J
${M.JUMP.push} s 内平均功率 ${f(M.P_AVG)} W`;
      case 'drag': { const v = M.rideV(M.U(s, 'drag')), F = M.dragOf(M.CDA.tuck, v); return `${f(v, 1)} m/s:阻力 ${f(F, 1)} N(蜷缩姿势)
克服阻力的功率 ${f(F * v)} W`; }
      case 'magnus': return `马格努斯力 ${f(M.K_F, 2)} N → 侧向 ${f(M.K_ACC, 1)} m/s²
${M.KICK.dist} m 内弯曲:${f(M.K_BEND, 1)} m`;
      case 'analysis': { const t = M.PLATE_SPAN * 0.999 * M.smooth(0.03, 0.9, M.U(s, 'analysis')); return `${f(t, 2)} s:${f(M.forceBW(t), 2)} × 体重(${M.phaseAt(t).name})
起跳 ${f(M.CMJ_V, 2)} m/s → ${f(100 * M.CMJ_H)} cm`; }
    }
    return '';
  },
});
