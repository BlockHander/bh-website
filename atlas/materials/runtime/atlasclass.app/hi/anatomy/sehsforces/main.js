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
      case 'vectors': { const p = M.smooth(0.04, 0.82, M.U(s, 'vectors')), q = M.posAt(p); return `दूरी ${f(p * M.DIST)} m · विस्थापन ${f(Math.hypot(...q))} m
अदिश बनाम सदिश`; }
      case 'sprint': { const t = Math.min(M.sprintT(M.U(s, 'sprint')), M.T100); return `${f(t, 2)} s: ${f(M.xAt(t), 1)} m, ${f(M.vAt(t), 2)} m/s पर
त्वरण ${f(M.aAt(t), 2)} m/s²`; }
      case 'newton': { const t = 3 * M.smooth(0.06, 0.84, M.U(s, 'newton')); return `${f(t, 2)} s: F = ${M.SPRINT.m} × ${f(M.aAt(t), 2)} = ${f(M.SPRINT.m * M.aAt(t))} N
v = ${f(M.vAt(t), 2)} m/s`; }
      case 'third': { const j = M.jumpAt(M.U(s, 'third')); return `${j.name}: भूमि प्रतिक्रिया ${f(j.F)} N
निवल बल ${f(j.F - M.J_W)} N (भार ${f(M.J_W)} N)`; }
      case 'landing': return `आवेग दोनों ओर ${f(M.L_P)} N s
कठोर ${f(M.F_STIFF)} N · मुलायम ${f(M.F_SOFT)} N (औसत, भार के अतिरिक्त)`;
      case 'flight': { const t = M.S_T * M.smooth(0.08, 0.74, M.U(s, 'flight')), p = M.shotAt(t); return `${f(t, 2)} s: आड़े ${f(p.x, 1)} m, ऊपर ${f(Math.max(p.y, 0), 1)} m
vₓ ${f(p.vx, 2)} m/s · v_y ${f(p.vy, 2)} m/s`; }
      case 'release': { const d = M.sweepDeg(M.U(s, 'release')); return `${M.SHOT.h} m से ${M.SHOT.v} m/s पर ${f(d)}°: ${f(M.rangeOf(M.SHOT.v, d, M.SHOT.h), 2)} m
इष्टतम ${f(M.S_OPT, 1)}°: ${f(M.S_OPT_R, 2)} m`; }
      case 'com': return `पट्टी ${M.FLOP.bar} m · पार करते समय द्रव्यमान केंद्र ${f(M.COM_Y, 2)} m
पट्टी से ${f(M.COM_BELOW * 100)} cm नीचे`;
      case 'bounce': { const t = M.B_TOTAL * 0.999 * M.smooth(0.04, 0.9, M.U(s, 'bounce')); return `e = √(${M.BALL.bounce}/${M.BALL.drop}) = ${f(M.E_BALL, 2)}
उछाल ${M.ballAt(t).n}: ${f(100 * M.ballAt(t).y)} cm ऊपर`; }
      case 'friction': { const u = M.U(s, 'friction'); return `धक्का ${f(M.pushAt(u))} N · घर्षण ${f(M.frictionAt(u))} N
${M.slipAt(u) ? `फिसलना: μk R = ${f(M.F_K)} N` : `स्थैतिक, μs R = ${f(M.F_SMAX)} N तक`}`; }
      case 'work': return `W = ${M.JUMP.F} N × ${f(M.J_D, 3)} m = ${f(M.W_PUSH)} J
औसत शक्ति ${f(M.P_AVG)} W, ${M.JUMP.push} s में`;
      case 'drag': { const v = M.rideV(M.U(s, 'drag')), F = M.dragOf(M.CDA.tuck, v); return `${f(v, 1)} m/s: कर्षण ${f(F, 1)} N (सिमटकर)
कर्षण के विरुद्ध शक्ति ${f(F * v)} W`; }
      case 'magnus': return `मैग्नस बल ${f(M.K_F, 2)} N → ${f(M.K_ACC, 1)} m/s² बग़ल में
${M.KICK.dist} m में मोड़: ${f(M.K_BEND, 1)} m`;
      case 'analysis': { const t = M.PLATE_SPAN * 0.999 * M.smooth(0.03, 0.9, M.U(s, 'analysis')); return `${f(t, 2)} s: ${f(M.forceBW(t), 2)} × शरीर का भार (${M.phaseAt(t).name})
टेक-ऑफ़ ${f(M.CMJ_V, 2)} m/s → ${f(100 * M.CMJ_H)} cm`; }
    }
    return '';
  },
});
