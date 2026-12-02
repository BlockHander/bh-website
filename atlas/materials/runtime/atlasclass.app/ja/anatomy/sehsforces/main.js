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
      case 'vectors': { const p = M.smooth(0.04, 0.82, M.U(s, 'vectors')), q = M.posAt(p); return `距離 ${f(p * M.DIST)} m · 変位 ${f(Math.hypot(...q))} m
スカラーとベクトル`; }
      case 'sprint': { const t = Math.min(M.sprintT(M.U(s, 'sprint')), M.T100); return `${f(t, 2)} 秒：${f(M.xAt(t), 1)} m、${f(M.vAt(t), 2)} m/s
加速度 ${f(M.aAt(t), 2)} m/s²`; }
      case 'newton': { const t = 3 * M.smooth(0.06, 0.84, M.U(s, 'newton')); return `${f(t, 2)} 秒：F = ${M.SPRINT.m} × ${f(M.aAt(t), 2)} = ${f(M.SPRINT.m * M.aAt(t))} N
v = ${f(M.vAt(t), 2)} m/s`; }
      case 'third': { const j = M.jumpAt(M.U(s, 'third')); return `${j.name}：床反力 ${f(j.F)} N
合力 ${f(j.F - M.J_W)} N（重力 ${f(M.J_W)} N）`; }
      case 'landing': return `力積はどちらも ${f(M.L_P)} N s
硬い ${f(M.F_STIFF)} N · 柔らかい ${f(M.F_SOFT)} N（平均、重力に上乗せ）`;
      case 'flight': { const t = M.S_T * M.smooth(0.08, 0.74, M.U(s, 'flight')), p = M.shotAt(t); return `${f(t, 2)} 秒：横に ${f(p.x, 1)} m、上に ${f(Math.max(p.y, 0), 1)} m
vₓ ${f(p.vx, 2)} m/s · v_y ${f(p.vy, 2)} m/s`; }
      case 'release': { const d = M.sweepDeg(M.U(s, 'release')); return `${M.SHOT.h} m から ${M.SHOT.v} m/s で ${f(d)}°：${f(M.rangeOf(M.SHOT.v, d, M.SHOT.h), 2)} m
最適 ${f(M.S_OPT, 1)}°：${f(M.S_OPT_R, 2)} m`; }
      case 'com': return `バー ${M.FLOP.bar} m · 通過時の重心 ${f(M.COM_Y, 2)} m
バーより ${f(M.COM_BELOW * 100)} cm 下`;
      case 'bounce': { const t = M.B_TOTAL * 0.999 * M.smooth(0.04, 0.9, M.U(s, 'bounce')); return `e = √(${M.BALL.bounce}/${M.BALL.drop}) = ${f(M.E_BALL, 2)}
${M.ballAt(t).n} 回目のバウンド：${f(100 * M.ballAt(t).y)} cm 上昇`; }
      case 'friction': { const u = M.U(s, 'friction'); return `押す力 ${f(M.pushAt(u))} N · 摩擦力 ${f(M.frictionAt(u))} N
${M.slipAt(u) ? `滑っている：μk R = ${f(M.F_K)} N` : `静止：最大 μs R = ${f(M.F_SMAX)} N`}`; }
      case 'work': return `W = ${M.JUMP.F} N × ${f(M.J_D, 3)} m = ${f(M.W_PUSH)} J
${M.JUMP.push} 秒間の平均パワー ${f(M.P_AVG)} W`;
      case 'drag': { const v = M.rideV(M.U(s, 'drag')), F = M.dragOf(M.CDA.tuck, v); return `${f(v, 1)} m/s：抗力 ${f(F, 1)} N（体を丸めた姿勢）
抗力に対するパワー ${f(F * v)} W`; }
      case 'magnus': return `マグヌス力 ${f(M.K_F, 2)} N → 横向きに ${f(M.K_ACC, 1)} m/s²
${M.KICK.dist} m 進む間の曲がり：${f(M.K_BEND, 1)} m`;
      case 'analysis': { const t = M.PLATE_SPAN * 0.999 * M.smooth(0.03, 0.9, M.U(s, 'analysis')); return `${f(t, 2)} 秒：体重の ${f(M.forceBW(t), 2)} 倍（${M.phaseAt(t).name}）
踏み切り ${f(M.CMJ_V, 2)} m/s → ${f(100 * M.CMJ_H)} cm`; }
    }
    return '';
  },
});
