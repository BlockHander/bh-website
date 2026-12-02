// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const C = M.SC60;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Planar kinematics of a rigid body', sub: 'how every point of a body moves',
    body: `
      <p class="lede">A particle has one velocity. A rigid body has a different velocity at every point, and the chapter's job is to find them all from a few numbers: the motion of one point and how fast the body turns.</p>
      <p>A body moving in a plane does one of three things:</p>
      <ul>
        <li><b>Translation</b>: every line in it keeps its direction, so every point has the same velocity and acceleration. It may move along a straight line or a curve (a gondola on a Ferris wheel).</li>
        <li><b>Rotation about a fixed axis</b>: every point moves on a circle about the axis (a flywheel, a door).</li>
        <li><b>General plane motion</b>: both at once (a rolling wheel, a connecting rod).</li>
      </ul>
      <p>A wheel of radius ${M.WH.r} m rolls without slipping at ${M.WH.v} m/s, so it turns at ${tex.inline(String.raw`\omega = v/r = ${M.W_WH}\text{ rad/s}`)}. Its contact point is at rest for that instant. Every other point moves as if the wheel were turning about the contact point: the center at ${M.WH.v} m/s, the top at ${g(M.V_TOP)} m/s, twice the wheel's speed, and the points level with the axle at ${g(M.V_SIDE, 2)} m/s, at 45° down or up. One point on the rim traces a cycloid, coming to rest each time it touches the road.</p>`,
    cam: cam('open', 20, { az: -3, el: 4 }), lit: 'wVel', look: {}, scene: 'open',
    fig: 'The top moves twice as fast',
  },
  {
    kicker: '5.1', title: 'Rotation about a fixed axis', sub: 'θ, ω and α, and the points they carry',
    body: `
      <p class="lede">A body turning about a fixed axis is described by one angle θ, as a particle on a line is by one position. Its <b>angular velocity</b> and <b>angular acceleration</b> are</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt} \\ \alpha\,d\theta = \omega\,d\omega \end{gathered}`)}</div>
      <p>and with α constant the formulas of Chapter 1 carry over: ${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)}, ${tex.inline(String.raw`\theta = \omega_0 t + \tfrac12\alpha t^2`)}, ${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\theta`)}.</p>
      <p>A point at radius <i>r</i> moves on a circle, so Chapter 1's normal and tangential parts give its motion:</p>
      <div class="eq">${tex(String.raw`v = \omega r, \qquad a_t = \alpha r, \qquad a_n = \omega^2 r`)}</div>
      <p>A flywheel of radius ${M.FW.r} m starts from rest with α = ${M.FW.al} rad/s². After ${M.FW.T} s, ${tex.inline(String.raw`\omega = ${M.W_FW}\text{ rad/s}`)} and it has turned ${tex.inline(String.raw`\theta = \tfrac12(${M.FW.al})(${M.FW.T})^2 = ${M.TH_FW}\text{ rad}`)}, just under one turn. A point on its rim then moves at ${g(M.VR_FW, 2)} m/s with</p>
      <div class="eq">${tex(String.raw`\begin{gathered} a_t = ${n(M.AT_FW, 2)}, \quad a_n = ${M.W_FW}^2(${M.FW.r}) = ${n(M.AN_FW, 2)} \\ a = \sqrt{a_t^2 + a_n^2} = ${n(M.A_FW, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>nearly all of it toward the axle. The figure then lets it coast and brings it to rest; on the graph of ω against <i>t</i>, the slope is α and the area is the angle turned.</p>`,
    cam: cam('spin', 23, { az: 2, el: 4, dx: 0.4 }), lit: 'fAcc', look: {}, scene: 'spin',
    fig: 'Slope α, area θ',
  },
  {
    kicker: '5.2', title: 'Gears and belts', sub: 'one speed where they touch',
    body: `
      <p class="lede">Two gears in mesh, or two pulleys joined by a belt that does not slip, share one speed: the teeth (or the belt) at the contact move together. That single fact links their rotations.</p>
      <div class="eq">${tex(String.raw`v = \omega_A r_A = \omega_B r_B \qquad \frac{\omega_B}{\omega_A} = \frac{r_A}{r_B}`)}</div>
      <p>Gear A, radius ${M.GR.rA} m, turns at ${M.GR.wA} rad/s and drives gear B, radius ${M.GR.rB} m. Where the teeth meet, both rims move at ${tex.inline(String.raw`${M.GR.wA}(${M.GR.rA}) = ${g(M.V_PITCH)}\text{ m/s}`)}, so</p>
      <div class="eq">${tex(String.raw`\omega_B = \frac{${g(M.V_PITCH)}}{${M.GR.rB}} = ${g(M.W_B)}\text{ rad/s}`)}</div>
      <p>in the opposite direction. The bigger gear turns ${M.GR.rB / M.GR.rA} times slower; the teeth count is in the same ratio (8 to 20 here), since teeth are spaced equally on both rims. A belt keeps the direction instead of reversing it, unless it is crossed.</p>`,
    cam: cam('gears', 18, { az: 2, el: 6 }), lit: 'gV', look: {}, scene: 'gears',
    fig: 'Same rim speed, different spin',
  },
  {
    kicker: '5.3', title: 'Relative velocity', sub: 'B’s velocity from A’s',
    body: `
      <p class="lede">Watched from a point A of the body, any other point B can only move on a circle about A, since their distance is fixed. So B's velocity is A's velocity plus a turn about A:</p>
      <div class="eq">${tex(String.raw`\mathbf v_B = \mathbf v_A + \boldsymbol\omega\times\mathbf r_{B/A}`)}</div>
      <p>In the plane, ${tex.inline(String.raw`\omega\,\mathbf k\times(x\,\mathbf i + y\,\mathbf j) = \omega(-y\,\mathbf i + x\,\mathbf j)`)}: the relative part is ω times the distance, across the line AB.</p>
      <p>A slider-crank: crank OA, ${M.SC.r} m, turns at a steady ${M.SC.w} rad/s counterclockwise; rod AB, ${M.SC.l} m, drives the slider B along the line through O. At θ = ${M.SC.deg}°, A moves at ${tex.inline(String.raw`\omega r = ${g(Math.hypot(...C.vA))}\text{ m/s}`)} across the crank, ${tex.inline(String.raw`\mathbf v_A = (${n(C.vA[0], 3)},\ ${n(C.vA[1], 3)})`)}, and ${tex.inline(String.raw`\mathbf r_{B/A} = (${n(C.rBA[0], 4)},\ ${n(C.rBA[1], 4)})`)} m. B moves only along <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf j: \quad 0 &= ${n(C.vA[1], 3)} + ${n(C.rBA[0], 4)}\,\omega_{AB} \\ \mathbf i: \quad v_B &= ${n(C.vA[0], 3)} + ${n(-C.rBA[1], 4)}\,\omega_{AB} \end{aligned}`)}</div>
      <p>so ${tex.inline(String.raw`\omega_{AB} = ${n(C.wAB, 2)}\text{ rad/s}`)} (clockwise) and ${tex.inline(String.raw`v_B = ${n(C.vB, 2)}\text{ m/s}`)}: the slider moves toward O at ${g(-C.vB, 2)} m/s. The thin arrows at B add the two parts. The graph shows v<sub>B</sub> all the way round: zero at the two dead centers, where the crank and rod line up.</p>`,
    cam: cam('crank', 19, { az: -2 }), lit: 'cRel', look: {}, scene: 'crank',
    fig: 'Two parts make B’s velocity',
  },
  {
    kicker: '5.4', title: 'The instantaneous center', sub: 'the point the body turns about, for now',
    body: `
      <p class="lede">At any instant a body in plane motion (not translating) has one point, perhaps off the body, whose velocity is zero: its <b>instantaneous center of zero velocity</b>, IC. For that instant every point moves as if the body were turning about the IC:</p>
      <div class="eq">${tex(String.raw`v = \omega\,r_{/IC}`)}</div>
      <p>at right angles to the line from the IC. To find it, draw lines across the velocities of two points; they cross at the IC. A rolling wheel's IC is its contact point, as the opener showed.</p>
      <p>A ${M.LD.L} m ladder slides with its top A on a wall and its foot B on the floor; B is pulled out at ${M.LD.vB} m/s. When the ladder makes ${M.LD.deg}° with the floor, the line across v<sub>B</sub> is vertical through B and the line across v<sub>A</sub> horizontal through A, so the IC is ${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)} m above B and ${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 2)} m out from A:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{${M.LD.vB}}{${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)}} = ${n(M.W_LD, 2)}\text{ rad/s} \\ v_A = ${n(M.W_LD, 2)}\,(${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 3)}) = ${n(M.VA_LD, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>downward. The middle, G, is always ${M.LD.L / 2} m from the IC (half the diagonal of the rectangle it makes with the corner), so ${tex.inline(String.raw`v_G = ${n(M.W_LD, 2)}(${M.LD.L / 2}) = ${n(M.VG_LD, 2)}\text{ m/s}`)}, and G moves on a circle about the corner. The IC moves as the ladder slides: it is a center for velocities only, not accelerations.</p>`,
    cam: cam('ladder', 17, { az: 2, el: 4 }), lit: 'lIC', look: {}, scene: 'ladder',
    fig: 'Turning about a moving point',
  },
  {
    kicker: '5.5', title: 'Relative acceleration', sub: 'B’s acceleration from A’s',
    body: `
      <p class="lede">Differentiating the velocity rule gives the acceleration rule. Seen from A, point B moves on a circle about A, so its relative acceleration has a tangential and a normal part:</p>
      <div class="eq">${tex(String.raw`\mathbf a_B = \mathbf a_A + \boldsymbol\alpha\times\mathbf r_{B/A} - \omega^2\,\mathbf r_{B/A}`)}</div>
      <p>Find ω from the velocities first; it enters squared. The IC is no help here: its own acceleration is not zero.</p>
      <p>The same slider-crank at θ = ${M.SC.deg}°. The crank turns steadily, so A's acceleration is all toward O, ${tex.inline(String.raw`\omega^2 r = ${g(Math.hypot(...C.aA))}\text{ m/s}^2`)}: ${tex.inline(String.raw`\mathbf a_A = (${n(C.aA[0], 2)},\ ${n(C.aA[1], 2)})`)}. With ${tex.inline(String.raw`\omega_{AB}^2 = ${n(C.wAB ** 2, 3)}`)} from page 5.3, the normal part is ${tex.inline(String.raw`-\omega_{AB}^2\,\mathbf r_{B/A} = (${n(-(C.wAB ** 2) * C.rBA[0], 3)},\ ${n(-(C.wAB ** 2) * C.rBA[1], 3)})`)}. B's acceleration is along <i>x</i> only, so:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} 0 &= ${n(C.aA[1], 2)} + ${n(C.rBA[0], 4)}\,\alpha_{AB} + ${n(-(C.wAB ** 2) * C.rBA[1], 3)} \\ a_B &= ${n(C.aA[0], 2)} + ${n(-C.rBA[1], 4)}\,\alpha_{AB} ${n(-(C.wAB ** 2) * C.rBA[0], 3)} \end{aligned}`)}</div>
      <p>so ${tex.inline(String.raw`\alpha_{AB} = ${n(C.aAB, 2)}\text{ rad/s}^2`)} (counterclockwise) and ${tex.inline(String.raw`a_B = ${n(C.aB, 2)}\text{ m/s}^2`)}. The graph shows a<sub>B</sub> through a turn: largest at the outer dead center, ${tex.inline(String.raw`r\omega^2(1 + r/l)`)} = ${g(-M.crank(0).aB, 2)} m/s² toward O, and smaller at the inner one, ${g(M.crank(Math.PI).aB, 2)} m/s². A piston engine is shaken by exactly this unevenness.</p>`,
    cam: cam('crankacc', 19, { az: 2 }), lit: 'xRel', look: {}, scene: 'crankacc',
    fig: 'Three parts make B’s acceleration',
  },
  {
    kicker: '5.6', title: 'Rolling without slipping', sub: 'the center and the spin, tied together',
    body: `
      <p class="lede">A wheel rolling without slipping turns once for every circumference it travels, so its center and its spin are tied together:</p>
      <div class="eq">${tex(String.raw`v_G = \omega r, \qquad a_G = \alpha r`)}</div>
      <p>The contact point has zero velocity, but not zero acceleration. Apply the relative-acceleration rule from G to the contact point C, which is a distance <i>r</i> straight below: the α part is ${tex.inline(String.raw`\alpha r`)} backward, which cancels ${tex.inline(String.raw`a_G`)} exactly, and what is left is</p>
      <div class="eq">${tex(String.raw`a_C = \omega^2 r \quad\text{straight up}`)}</div>
      <p>A disk of radius ${M.RL.r} m is rolling at ${M.RL.v} m/s and speeding up at ${M.RL.a} m/s², so ω = ${M.W_RL} rad/s and α = ${M.AL_RL} rad/s². Its contact point accelerates upward at ${tex.inline(String.raw`${M.W_RL}^2(${M.RL.r}) = ${g(M.A_CONTACT[1])}\text{ m/s}^2`)}: it is being lifted off the ground as the next one comes down. The top point has ${tex.inline(String.raw`a_G + \alpha r = ${g(M.A_TOP[0])}`)} m/s² forward and ${g(-M.A_TOP[1])} m/s² down, ${g(Math.hypot(...M.A_TOP), 2)} m/s² in all. As the figure speeds up, the ω² parts grow with the square of the speed while a<sub>G</sub> stays the same.</p>`,
    cam: cam('roll', 20, { az: -2, el: 4 }), lit: 'rContact', look: {}, scene: 'roll',
    fig: 'Still, but accelerating',
  },
];

const P = (scene, s) => M.phase(scene, s);
const deg = r => ((r * 180 / Math.PI) % 360 + 360) % 360;
const ck = (k, s) => M.crank(M.scTh(P(k, s)));
const lad = s => { const u = P('ladder', s), th = M.ldTh(u), vb = M.ldVB(u); return { th, vb, w: vb / (M.LD.L * Math.sin(th)) }; };

export const PLATES = {
  wWheel: { text: `A wheel of radius ${M.WH.r} m rolling at ${M.WH.v} m/s without slipping.`, facts: () => [['ω', `${M.W_WH} rad/s`]] },
  wVel: { text: 'The velocities of points on the vertical line and level with the axle. Each is ω times its distance from the ground contact, across that line.', facts: () => [['top', `${g(M.V_TOP)} m/s`], ['center', `${M.WH.v} m/s`], ['level with axle', `${g(M.V_SIDE, 2)} m/s`]] },
  wIC: { text: 'The contact point: at rest at this instant. The dashed line through the arrow tips meets it.', facts: () => [['v', '0']] },
  wCyc: { text: 'One point of the rim. Its path is a cycloid, with a cusp each time it touches down.', facts: s => [['rolled', `${g(M.whX(P('open', s)), 2)} m`]] },
  fWheel: { text: `A flywheel of radius ${M.FW.r} m on a fixed axle.`, facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['ω', `${g(f.w, 2)} rad/s`], ['α', `${g(f.al)} rad/s²`], ['θ', `${g(f.th, 2)} rad`]]; } },
  fPoint: { text: 'A point on the rim. Its velocity is ωr, along the rim.', facts: s => [['v', `${g(M.fw(M.fwT(P('spin', s))).w * M.FW.r, 2)} m/s`]] },
  fAcc: { text: 'The rim point’s acceleration: αr along the rim and ω²r toward the axle.', facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['aₜ', `${g(f.al * M.FW.r, 2)} m/s²`], ['aₙ', `${g(f.w * f.w * M.FW.r, 2)} m/s²`]]; } },
  fGraph: { text: 'ω against t: up at 3 rad/s², steady, then down at 3 rad/s². The shaded area is the angle turned.', facts: () => [['whole run', `${g(6 * Math.PI, 2)} rad (3 turns)`]] },
  gA: { text: `Gear A, radius ${M.GR.rA} m, 8 teeth.`, facts: () => [['ω', `${M.GR.wA} rad/s`]] },
  gB: { text: `Gear B, radius ${M.GR.rB} m, 20 teeth.`, facts: () => [['ω', `${g(M.W_B)} rad/s, the other way`]] },
  gV: { text: 'Where the teeth meet, both rims move together.', facts: () => [['v', `${g(M.V_PITCH)} m/s`]] },
  cCrank: { text: `The crank, ${M.SC.r} m, turning at a steady ${M.SC.w} rad/s about O.`, facts: s => [['θ', `${g(deg(M.scTh(P('crank', s))), 0)}°`]] },
  cMain: { text: 'The velocity of A, across the crank, and of B, along the guide.', facts: s => { const c = ck('crank', s); return [['v_A', `${g(Math.hypot(...c.vA), 2)} m/s`], ['v_B', `${g(c.vB, 2)} m/s`]]; } },
  cRel: { text: 'At B: a copy of v_A, then ω_AB × r_B/A from its tip. They add to v_B.', facts: s => { const c = ck('crank', s); return [['ω_AB', `${g(c.wAB, 2)} rad/s`]]; } },
  cGraph: { text: 'The slider’s velocity for every crank angle. It is zero at the two dead centers.', facts: () => [['at 60°', `${g(C.vB, 2)} m/s`]] },
  lLadder: { text: `A ${M.LD.L} m ladder, its foot pulled out and then pushed back at ${M.LD.vB} m/s.`, facts: s => [['angle', `${g(lad(s).th * 180 / Math.PI, 1)}°`]] },
  lIC: { text: 'The instantaneous center: across from A’s and B’s velocities. It moves as the ladder slides.', facts: s => [['ω', `${g(lad(s).w, 2)} rad/s`]] },
  lVel: { text: 'The velocities of the two ends, each ω times its distance from the IC.', facts: s => { const { th, vb, w } = lad(s); return [['v_B', `${g(vb, 2)} m/s`], ['v_A', `${g(Math.abs(w) * M.LD.L * Math.cos(th), 2)} m/s`]]; } },
  lG: { text: 'The middle of the ladder: always L/2 from the corner, so it moves on a circle.', facts: s => [['v_G', `${g(Math.abs(lad(s).w) * M.LD.L / 2, 2)} m/s`]] },
  xCrank: { text: 'The slider-crank of page 5.3.', facts: s => [['θ', `${g(deg(M.scTh(P('crankacc', s))), 0)}°`]] },
  xMain: { text: 'The accelerations of A (toward O) and of B (along the guide).', facts: s => { const c = ck('crankacc', s); return [['a_A', `${g(Math.hypot(...c.aA), 1)} m/s²`], ['a_B', `${g(c.aB, 2)} m/s²`]]; } },
  xRel: { text: 'At B: a copy of a_A, then α_AB × r_B/A, then −ω_AB² r_B/A. They add to a_B.', facts: s => { const c = ck('crankacc', s); return [['α_AB', `${g(c.aAB, 2)} rad/s²`], ['ω_AB²', `${g(c.wAB ** 2, 2)} rad²/s²`]]; } },
  xGraph: { text: 'The slider’s acceleration for every crank angle.', facts: () => [['at 60°', `${g(C.aB, 2)} m/s²`], ['at 0°', `${g(M.crank(0).aB, 2)} m/s²`]] },
  rDisk: { text: `A disk of radius ${M.RL.r} m, rolling and speeding up at ${M.RL.a} m/s².`, facts: s => [['v_G', `${g(M.rlV(M.rlT(P('roll', s))), 2)} m/s`], ['α', `${M.AL_RL} rad/s²`]] },
  rAG: { text: 'The center’s acceleration, along the floor, and its velocity.', facts: () => [['a_G', `${M.RL.a} m/s²`]] },
  rContact: { text: 'The contact point: at rest for the instant, but accelerating straight up at ω²r.', facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['a', `${g(v * v / M.RL.r, 2)} m/s²`]]; } },
  rRim: { text: 'The top and the two points level with the center, each a_G + α × r − ω² r.', facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['top', `${g(Math.hypot(...M.rollA(Math.PI / 2, v)), 2)} m/s²`]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidkinematics.mjs
