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
      case 'vectors': { const p = M.smooth(0.04, 0.82, M.U(s, 'vectors')), q = M.posAt(p); return `jarak ${f(p * M.DIST)} m · sesaran ${f(Math.hypot(...q))} m
      skalar berbanding vektor`; }
      case 'sprint': { const t = Math.min(M.sprintT(M.U(s, 'sprint')), M.T100); return `${f(t, 2)} s: ${f(M.xAt(t), 1)} m pada ${f(M.vAt(t), 2)} m/s
      pecutan ${f(M.aAt(t), 2)} m/s²`; }
      case 'newton': { const t = 3 * M.smooth(0.06, 0.84, M.U(s, 'newton')); return `${f(t, 2)} s: F = ${M.SPRINT.m} × ${f(M.aAt(t), 2)} = ${f(M.SPRINT.m * M.aAt(t))} N
      v = ${f(M.vAt(t), 2)} m/s`; }
      case 'third': { const j = M.jumpAt(M.U(s, 'third')); return `${j.name}: daya tindak balas tanah ${f(j.F)} N
      daya bersih ${f(j.F - M.J_W)} N (berat ${f(M.J_W)} N)`; }
      case 'landing': return `impuls ${f(M.L_P)} N s kedua-duanya
      keras ${f(M.F_STIFF)} N · lembut ${f(M.F_SOFT)} N (purata, tambahan kepada berat)`;
      case 'flight': { const t = M.S_T * M.smooth(0.08, 0.74, M.U(s, 'flight')), p = M.shotAt(t); return `${f(t, 2)} s: ${f(p.x, 1)} m merentas, ${f(Math.max(p.y, 0), 1)} m ke atas
      vₓ ${f(p.vx, 2)} m/s · v_y ${f(p.vy, 2)} m/s`; }
      case 'release': { const d = M.sweepDeg(M.U(s, 'release')); return `${f(d)}° pada ${M.SHOT.v} m/s dari ${M.SHOT.h} m: ${f(M.rangeOf(M.SHOT.v, d, M.SHOT.h), 2)} m
      optimum ${f(M.S_OPT, 1)}°: ${f(M.S_OPT_R, 2)} m`; }
      case 'com': return `palang ${M.FLOP.bar} m · pusat jisim ${f(M.COM_Y, 2)} m semasa melintas
      ${f(M.COM_BELOW * 100)} cm di bawah palang`;
      case 'bounce': { const t = M.B_TOTAL * 0.999 * M.smooth(0.04, 0.9, M.U(s, 'bounce')); return `e = √(${M.BALL.bounce}/${M.BALL.drop}) = ${f(M.E_BALL, 2)}
      lantunan ${M.ballAt(t).n}: ${f(100 * M.ballAt(t).y)} cm ke atas`; }
      case 'friction': { const u = M.U(s, 'friction'); return `tolakan ${f(M.pushAt(u))} N · geseran ${f(M.frictionAt(u))} N
      ${M.slipAt(u) ? `menggelongsor: μk R = ${f(M.F_K)} N` : `statik, sehingga μs R = ${f(M.F_SMAX)} N`}`; }
      case 'work': return `W = ${M.JUMP.F} N × ${f(M.J_D, 3)} m = ${f(M.W_PUSH)} J
      kuasa purata ${f(M.P_AVG)} W dalam ${M.JUMP.push} s`;
      case 'drag': { const v = M.rideV(M.U(s, 'drag')), F = M.dragOf(M.CDA.tuck, v); return `${f(v, 1)} m/s: seretan ${f(F, 1)} N (meringkuk)
      kuasa melawan seretan ${f(F * v)} W`; }
      case 'magnus': return `daya Magnus ${f(M.K_F, 2)} N → ${f(M.K_ACC, 1)} m/s² ke sisi
      lengkungan sepanjang ${M.KICK.dist} m: ${f(M.K_BEND, 1)} m`;
      case 'analysis': { const t = M.PLATE_SPAN * 0.999 * M.smooth(0.03, 0.9, M.U(s, 'analysis')); return `${f(t, 2)} s: ${f(M.forceBW(t), 2)} × berat badan (${M.phaseAt(t).name})
      berlepas ${f(M.CMJ_V, 2)} m/s → ${f(100 * M.CMJ_H)} cm`; }
    }
    return '';
  },
});
