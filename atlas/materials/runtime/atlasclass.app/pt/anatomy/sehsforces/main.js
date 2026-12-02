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
      case 'vectors': { const p = M.smooth(0.04, 0.82, M.U(s, 'vectors')), q = M.posAt(p); return `distância ${f(p * M.DIST)} m · deslocamento ${f(Math.hypot(...q))} m
escalar contra vetor`; }
      case 'sprint': { const t = Math.min(M.sprintT(M.U(s, 'sprint')), M.T100); return `${f(t, 2)} s: ${f(M.xAt(t), 1)} m a ${f(M.vAt(t), 2)} m/s
aceleração ${f(M.aAt(t), 2)} m/s²`; }
      case 'newton': { const t = 3 * M.smooth(0.06, 0.84, M.U(s, 'newton')); return `${f(t, 2)} s: F = ${M.SPRINT.m} × ${f(M.aAt(t), 2)} = ${f(M.SPRINT.m * M.aAt(t))} N
v = ${f(M.vAt(t), 2)} m/s`; }
      case 'third': { const j = M.jumpAt(M.U(s, 'third')); return `${j.name}: reação do solo ${f(j.F)} N
força resultante ${f(j.F - M.J_W)} N (peso ${f(M.J_W)} N)`; }
      case 'landing': return `impulso ${f(M.L_P)} N s nos dois casos
rígida ${f(M.F_STIFF)} N · macia ${f(M.F_SOFT)} N (média, além do peso)`;
      case 'flight': { const t = M.S_T * M.smooth(0.08, 0.74, M.U(s, 'flight')), p = M.shotAt(t); return `${f(t, 2)} s: ${f(p.x, 1)} m na horizontal, ${f(Math.max(p.y, 0), 1)} m de altura
vₓ ${f(p.vx, 2)} m/s · v_y ${f(p.vy, 2)} m/s`; }
      case 'release': { const d = M.sweepDeg(M.U(s, 'release')); return `${f(d)}° a ${M.SHOT.v} m/s a partir de ${M.SHOT.h} m: ${f(M.rangeOf(M.SHOT.v, d, M.SHOT.h), 2)} m
ótimo ${f(M.S_OPT, 1)}°: ${f(M.S_OPT_R, 2)} m`; }
      case 'com': return `barra ${M.FLOP.bar} m · centro de massa ${f(M.COM_Y, 2)} m na passagem
${f(M.COM_BELOW * 100)} cm abaixo da barra`;
      case 'bounce': { const t = M.B_TOTAL * 0.999 * M.smooth(0.04, 0.9, M.U(s, 'bounce')); return `e = √(${M.BALL.bounce}/${M.BALL.drop}) = ${f(M.E_BALL, 2)}
quique ${M.ballAt(t).n}: ${f(100 * M.ballAt(t).y)} cm para cima`; }
      case 'friction': { const u = M.U(s, 'friction'); return `empurrão ${f(M.pushAt(u))} N · atrito ${f(M.frictionAt(u))} N
${M.slipAt(u) ? `deslizando: μc R = ${f(M.F_K)} N` : `estático, até μe R = ${f(M.F_SMAX)} N`}`; }
      case 'work': return `W = ${M.JUMP.F} N × ${f(M.J_D, 3)} m = ${f(M.W_PUSH)} J
potência média ${f(M.P_AVG)} W em ${M.JUMP.push} s`;
      case 'drag': { const v = M.rideV(M.U(s, 'drag')), F = M.dragOf(M.CDA.tuck, v); return `${f(v, 1)} m/s: arrasto ${f(F, 1)} N (encolhido)
potência contra o arrasto ${f(F * v)} W`; }
      case 'magnus': return `força de Magnus ${f(M.K_F, 2)} N → ${f(M.K_ACC, 1)} m/s² lateral
curva em ${M.KICK.dist} m: ${f(M.K_BEND, 1)} m`;
      case 'analysis': { const t = M.PLATE_SPAN * 0.999 * M.smooth(0.03, 0.9, M.U(s, 'analysis')); return `${f(t, 2)} s: ${f(M.forceBW(t), 2)} × o peso corporal (${M.phaseAt(t).name})
decolagem ${f(M.CMJ_V, 2)} m/s → ${f(100 * M.CMJ_H)} cm`; }
    }
    return '';
  },
});
