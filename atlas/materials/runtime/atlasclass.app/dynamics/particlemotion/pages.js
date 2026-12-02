// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d));                                                    // a number inside LaTeX
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Kinematics of a particle', sub: 'where it is, how fast, which way',
    body: `
      <p class="lede">Dynamics is the part of mechanics about bodies that accelerate. It has two halves: <b>kinematics</b>, the geometry of motion (position, velocity, acceleration, with no question of what causes them), and <b>kinetics</b>, which relates that motion to the forces that cause it. This chapter is kinematics, for a <b>particle</b>: a body whose size and turning do not matter to the question asked.</p>
      <p>A particle's place is its position vector <b>r</b>(<i>t</i>). Its velocity is how fast that changes, and its acceleration is how fast the velocity changes:</p>
      <div class="eq">${tex(String.raw`\mathbf v = \frac{d\mathbf r}{dt} \qquad \mathbf a = \frac{d\mathbf v}{dt} = \frac{d^2\mathbf r}{dt^2}`)}</div>
      <p>The particle in the figure goes round an oval. Its velocity (blue) always lies along the path. Its acceleration (red) does not: here it points at the middle of the oval the whole way round, so it speeds the particle up on two quarters of the lap and slows it on the other two, while also turning it.</p>
      <p>The chapter describes that motion in whichever coordinates suit the problem: along a line, in <i>x</i> and <i>y</i>, along and across the path, or out from a turning center. Then it links particles by a cord and compares two moving observers.</p>`,
    cam: cam('open', 16.5, { az: -8, el: 6 }), lit: 'oAcc', look: {}, scene: 'open',
    fig: 'Velocity along the path, acceleration not',
  },
  {
    kicker: '1.1', title: 'Rectilinear motion', sub: 'position, velocity and acceleration on a line',
    body: `
      <p class="lede">On a straight line, position is one number <i>s</i>, measured from a fixed origin O, and so are velocity and acceleration. Their signs give their directions.</p>
      <div class="eq">${tex(String.raw`v = \frac{ds}{dt} \qquad a = \frac{dv}{dt} \qquad a\,ds = v\,dv`)}</div>
      <p>The third relation comes from eliminating <i>dt</i> between the first two; it is the one to use when <i>a</i> is known as a function of position.</p>
      <p>The particle here moves with ${tex.inline(String.raw`s = t^3 - 9t^2 + 15t`)} (m, with <i>t</i> in s) for ${tex.inline(String.raw`0 \le t \le ${M.T1}`)}. Differentiating,</p>
      <div class="eq">${tex(String.raw`v = 3t^2 - 18t + 15 = 3(t-1)(t-5) \qquad a = 6t - 18`)}</div>
      ${rows(['<i>t</i> (s)', '0', '1', '3', '5', '6'], [['<i>s</i> (m)', ...[0, 1, 3, 5, 6].map(t => g(M.s1(t)))], ['<i>v</i> (m/s)', ...[0, 1, 3, 5, 6].map(t => g(M.v1(t)))], ['<i>a</i> (m/s²)', ...[0, 1, 3, 5, 6].map(t => g(M.a1(t)))]])}
      <p>The velocity is zero at <i>t</i> = ${M.STOPS1[0]} s and ${M.STOPS1[1]} s: the particle stops and turns back. So the <b>displacement</b> over the 6 s, ${tex.inline(String.raw`s(6) - s(0) = ${n(M.DISP1)}\text{ m}`)}, is not the <b>distance traveled</b>, which adds each leg without its sign:</p>
      <div class="eq">${tex(String.raw`|${n(M.s1(1))} - 0| + |${n(M.s1(5))} - ${n(M.s1(1))}| + |${n(M.s1(6))} - (${n(M.s1(5))})| = ${n(M.DIST1)}\text{ m}`)}</div>
      <p>Speed and acceleration need not agree in sign. For 1 &lt; <i>t</i> &lt; 3 s, <i>v</i> &lt; 0 and <i>a</i> &lt; 0: the particle moves in the −<i>s</i> direction and speeds up. For 3 &lt; <i>t</i> &lt; 5 s, <i>a</i> &gt; 0 while <i>v</i> &lt; 0, so it slows down.</p>`,
    cam: cam('rect', 22, { az: -4, dy: 0.6 }), lit: 'rV', look: {}, scene: 'rect',
    fig: 's, v and a for one particle',
  },
  {
    kicker: '1.2', title: 'Constant acceleration', sub: 'three equations, one stopping distance',
    body: `
      <p class="lede">When <i>a</i> is a constant <i>a</i><sub>c</sub>, the three relations integrate in closed form, from <i>s</i> = <i>s</i>₀ and <i>v</i> = <i>v</i>₀ at <i>t</i> = 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = v_0 + a_c t \\ s = s_0 + v_0 t + \tfrac12 a_c t^2 \\ v^2 = v_0^2 + 2a_c(s - s_0) \end{gathered}`)}</div>
      <p>The third comes from ${tex.inline(String.raw`v\,dv = a_c\,ds`)} and needs no time at all. They hold only while <i>a</i> is constant: gravity near the ground, a steady brake. They are wrong for a spring, a drag force or a rocket.</p>
      <p>A car at ${M.BRAKE.v0} m/s brakes at a steady ${-M.BRAKE.a} m/s². Setting <i>v</i> = 0,</p>
      <div class="eq">${tex(String.raw`t = \frac{v_0}{|a_c|} = \frac{${M.BRAKE.v0}}{${-M.BRAKE.a}} = ${n(M.T_STOP)}\text{ s} \qquad s - s_0 = \frac{v_0^2}{2|a_c|} = \frac{${M.BRAKE.v0 ** 2}}{${-2 * M.BRAKE.a}} = ${n(M.S_STOP)}\text{ m}`)}</div>
      <p>The graph of <i>v</i> against <i>s</i> is a parabola on its side. The car loses half its speed only after ${g(M.S_HALF, 1)} m, three quarters of the way: kinetic energy goes as <i>v</i>², so the first half of the speed takes three quarters of the stopping distance. Double the speed and the stopping distance is four times as long.</p>`,
    cam: cam('brake', 21.5, { az: 6 }), lit: 'bCurve', look: {}, scene: 'brake',
    fig: 'Braking: v against s',
  },
  {
    kicker: '1.3', title: 'Motion from graphs', sub: 'slopes and areas',
    body: `
      <p class="lede">When the motion changes in stages (speed up, cruise, brake), no single formula describes it. Graphs do. Two facts read them:</p>
      <ul>
        <li>the <b>slope</b> of the <i>s</i>–<i>t</i> graph is <i>v</i>, and the slope of the <i>v</i>–<i>t</i> graph is <i>a</i>;</li>
        <li>the <b>area</b> under the <i>a</i>–<i>t</i> graph is the change in <i>v</i>, and the area under the <i>v</i>–<i>t</i> graph is the change in <i>s</i>.</li>
      </ul>
      <p>The train here reaches 20 m/s in 10 s, holds it for 20 s, then stops in 5 s. Its accelerations are the three slopes, 2, 0 and −4 m/s². Its distance is the area under <i>v</i>, a triangle, a rectangle and a triangle:</p>
      <div class="eq">${tex(String.raw`\Delta s = \tfrac12(10)(20) + (20)(20) + \tfrac12(5)(20) = 100 + 400 + 50 = ${n(M.S_ER)}\text{ m}`)}</div>
      <p>Below, the area is drawn as it builds up into <i>s</i>(<i>t</i>). Where <i>v</i> rises, <i>s</i> curves upward (a parabola); where <i>v</i> is constant, <i>s</i> is a straight line; under braking it bends over and flattens at ${g(M.S_ER)} m, where the slope, the speed, reaches zero.</p>
      <p>The same reading works the other way. An <i>a</i>–<i>s</i> graph gives <i>v</i> through ${tex.inline(String.raw`\tfrac12(v_2^2 - v_1^2) = \int a\,ds`)}: the area under it is half the change in <i>v</i>².</p>`,
    cam: cam('erratic', 20, { az: 0, dy: 0 }), lit: 'eArea', look: {}, scene: 'erratic',
    fig: 'The area under v is s',
  },
  {
    kicker: '1.4', title: 'Curvilinear motion: x and y', sub: 'two straight-line problems at once',
    body: `
      <p class="lede">In the plane, ${tex.inline(String.raw`\mathbf r = x\,\mathbf i + y\,\mathbf j`)}, and since <b>i</b> and <b>j</b> never change, each component is differentiated on its own: ${tex.inline(String.raw`v_x = \dot x,\ a_x = \ddot x`)} and the same for <i>y</i>. A curved motion becomes two rectilinear ones that share a clock.</p>
      <p>The projectile is the classic case. Ignoring air, ${tex.inline(String.raw`a_x = 0`)} and ${tex.inline(String.raw`a_y = -g`)}. A ball leaves level ground at ${M.PROJ.v0} m/s, ${M.PROJ.deg}° above the horizontal:</p>
      <div class="eq">${tex(String.raw`v_{x} = ${M.PROJ.v0}\cos ${M.PROJ.deg}^\circ = ${n(M.VX0, 2)}\text{ m/s} \qquad v_{y0} = ${M.PROJ.v0}\sin ${M.PROJ.deg}^\circ = ${n(M.VY0, 2)}\text{ m/s}`)}</div>
      <p>Vertically it is a constant-acceleration problem. It is in the air until <i>y</i> = 0 again, ${tex.inline(String.raw`t = 2v_{y0}/g = ${n(M.T_FLIGHT, 3)}\text{ s}`)}, and rises to ${tex.inline(String.raw`h = v_{y0}^2/2g = ${n(M.H_MAX, 2)}\text{ m}`)}. Horizontally it is constant velocity, so it lands</p>
      <div class="eq">${tex(String.raw`R = v_x\,t = ${n(M.VX0, 2)}(${n(M.T_FLIGHT, 3)}) = ${n(M.RANGE, 1)}\text{ m}`)}</div>
      <p>away. Eliminating <i>t</i> gives the path, ${tex.inline(String.raw`y = x\tan\theta_0 - \dfrac{g x^2}{2 v_0^2\cos^2\theta_0}`)}: a parabola. At the top <i>v<sub>y</sub></i> = 0 but the speed is not: it is <i>v<sub>x</sub></i>, ${g(M.VX0, 2)} m/s, and the acceleration is still <i>g</i> straight down.</p>`,
    cam: cam('proj', 21, { az: 5 }), lit: 'pVel', look: {}, scene: 'proj',
    fig: 'A projectile in x and y',
  },
  {
    kicker: '1.5', title: 'Normal and tangential components', sub: 'along the path and toward its center',
    body: `
      <p class="lede">When the path is known (a road, a track), it is often simplest to measure along it. Let <b>u</b><sub>t</sub> point the way the particle travels and <b>u</b><sub>n</sub> toward the center of curvature. Then</p>
      <div class="eq">${tex(String.raw`\mathbf v = v\,\mathbf u_t \qquad \mathbf a = \dot v\,\mathbf u_t + \frac{v^2}{\rho}\,\mathbf u_n`)}</div>
      <p>where ρ is the <b>radius of curvature</b> of the path at that point. The two parts do different jobs: <i>a<sub>t</sub></i> = <i>dv</i>/<i>dt</i> changes the speed, <i>a<sub>n</sub></i> = <i>v</i>²/ρ changes the direction. On a straight road ρ is infinite and <i>a<sub>n</sub></i> = 0; at constant speed <i>a<sub>t</sub></i> = 0, but a curving particle still accelerates.</p>
      <p>A car on a curve of radius ${M.NT.rho} m is doing ${M.NT.v} m/s and gaining speed at ${M.NT.at} m/s²:</p>
      <div class="eq">${tex(String.raw`a_n = \frac{v^2}{\rho} = \frac{${M.NT.v}^2}{${M.NT.rho}} = ${n(M.AN)}\text{ m/s}^2 \qquad a = \sqrt{${M.NT.at}^2 + ${n(M.AN)}^2} = ${n(M.A_NT, 2)}\text{ m/s}^2`)}</div>
      <p>For a path given as <i>y</i>(<i>x</i>), the radius of curvature is</p>
      <div class="eq">${tex(String.raw`\rho = \frac{\left[1 + (dy/dx)^2\right]^{3/2}}{\left|d^2y/dx^2\right|}`)}</div>
      <p>In the figure the car speeds up for half of each lap and slows for the other half. Watch <i>a<sub>t</sub></i> flip direction while <i>a<sub>n</sub></i> always points in, longest where the car is fastest.</p>`,
    cam: cam('nt', 16.5, { az: -6 }), lit: 'nA', look: {}, scene: 'nt',
    fig: 'aₜ changes the speed; aₙ the direction',
  },
  {
    kicker: '1.6', title: 'Polar coordinates', sub: 'out from a center, and around it',
    body: `
      <p class="lede">When a particle is located by its distance <i>r</i> from a point and an angle θ (a radar, a turning arm, a planet), use <b>u</b><sub>r</sub> pointing outward and <b>u</b><sub>θ</sub> at right angles to it, in the direction of increasing θ. Both turn as θ does, and that turning adds terms:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v = \dot r\,\mathbf u_r + r\dot\theta\,\mathbf u_\theta \\ \mathbf a = (\ddot r - r\dot\theta^2)\,\mathbf u_r + (r\ddot\theta + 2\dot r\dot\theta)\,\mathbf u_\theta \end{gathered}`)}</div>
      <p>${tex.inline(String.raw`-r\dot\theta^2`)} is the centripetal part, pointing inward. ${tex.inline(String.raw`2\dot r\dot\theta`)} is the <b>Coriolis</b> part: a collar sliding out along a turning arm must be pushed sideways, because farther out the arm moves faster.</p>
      <p>At one instant a collar is at <i>r</i> = ${M.PO.r} m, sliding out at ${M.PO.rd} m/s and speeding up at ${M.PO.rdd} m/s², while the arm turns at a steady ${M.PO.thd} rad/s:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_r = ${n(M.VR)},\ v_\theta = (${M.PO.r})(${M.PO.thd}) = ${n(M.VTH)} \text{ m/s} \\ a_r = ${M.PO.rdd} - (${M.PO.r})(${M.PO.thd})^2 = ${n(M.AR)}\text{ m/s}^2 \\ a_\theta = 0 + 2(${M.PO.rd})(${M.PO.thd}) = ${n(M.ATH)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>So the collar moves at ${g(M.V_PO, 2)} m/s and accelerates at ${g(M.A_PO, 2)} m/s², mostly inward, even though it is speeding up outward along the arm.</p>`,
    cam: cam('polar', 15.5, { az: 5 }), lit: 'cAcc', look: {}, scene: 'polar',
    fig: 'A collar on a turning arm',
  },
  {
    kicker: '1.7', title: 'Dependent motion', sub: 'one cord, two blocks',
    body: `
      <p class="lede">Particles joined by an inextensible cord cannot move freely: the cord's length fixes how their positions relate. Measure each position from a fixed datum, add up the cord's segments, and set the total equal to a constant.</p>
      <p>Here the cord is tied to the ceiling, runs down and around the pulley that carries block B, up over a fixed pulley, and down to block A. Measuring <i>s<sub>A</sub></i> and <i>s<sub>B</sub></i> down from the ceiling, two strands hang to B and one to A:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} 2s_B + s_A = L \\ 2v_B + v_A = 0 \qquad 2a_B + a_A = 0 \end{gathered}`)}</div>
      <p>The lengths of cord wrapped around the pulleys are constant, so they drop out when differentiated. If A is pulled down at ${M.PU.vA} m/s, ${tex.inline(String.raw`v_B = -v_A/2 = ${n(M.VB)}\text{ m/s}`)}: B rises at ${g(-M.VB)} m/s. It moves half as far because each meter it rises takes cord from both strands.</p>
      <p>The method works for any rig: one equation per cord, as many cords as needed. A block hanging from a pulley with <i>n</i> strands moves 1/<i>n</i> as fast as the free end, which is why a hoist trades distance for force.</p>`,
    cam: cam('pulley', 15, { az: -5 }), lit: 'dCord', look: {}, scene: 'pulley',
    fig: '2s_B + s_A = L',
  },
  {
    kicker: '1.8', title: 'Relative motion', sub: 'what a moving observer sees',
    body: `
      <p class="lede">The position of B as seen from A is ${tex.inline(String.raw`\mathbf r_{B/A} = \mathbf r_B - \mathbf r_A`)}. Differentiating, for observers that move without turning,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_B = \mathbf v_A + \mathbf v_{B/A} \\ \mathbf a_B = \mathbf a_A + \mathbf a_{B/A} \end{gathered}`)}</div>
      <p>Car A drives east at ${M.REL.vA[0]} m/s and car B north at ${M.REL.vB[1]} m/s. To a passenger in A, B's velocity is</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_{B/A} = \mathbf v_B - \mathbf v_A = \langle ${M.VBA[0]}, ${M.VBA[1]} \rangle\text{ m/s} \\ |\mathbf v_{B/A}| = \sqrt{${-M.VBA[0]}^2 + ${M.VBA[1]}^2} = ${n(M.VBA_MAG)}\text{ m/s} \end{gathered}`)}</div>
      <p>directed ${tex.inline(String.raw`\tan^{-1}(${M.VBA[1]}/${-M.VBA[0]}) = ${n(M.VBA_DEG, 1)}^\circ`)} north of west. The passenger sees B sliding backward and sideways at ${g(M.VBA_MAG)} m/s, though neither car goes that fast.</p>
      <p>The vector triangle on the right is the equation drawn: <b>v</b><sub>A</sub> tip to tail with <b>v</b><sub>B/A</sub> gives <b>v</b><sub>B</sub>. Rain on a moving car's window, a plane flying in wind and a boat crossing a current are the same triangle. When the observer also <i>turns</i> (a rotating platform), extra terms appear; Chapter 5 treats them for rigid bodies.</p>`,
    cam: cam('rel', 22, { az: 4, dx: 0.9 }), lit: 'lTri', look: {}, scene: 'rel',
    fig: 'v_B = v_A + v_B/A',
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  oPath: { text: 'An oval, x = 4 cos θ, y = 2.2 sin θ, with θ growing at a steady rate.', facts: () => [['half-widths', `${M.OPEN.a} and ${M.OPEN.b}`]] },
  oParticle: { text: 'The particle. Its position vector runs from the center to it.', facts: s => { const [x, y] = M.opos(2 * Math.PI * P('open', s)); return [['x', g(x, 2)], ['y', g(y, 2)]]; } },
  oVel: { text: 'The velocity is tangent to the path at every point: the particle goes where it is heading.', facts: s => { const v = M.ovel(2 * Math.PI * P('open', s)); return [['speed (per unit θ̇)', g(Math.hypot(...v), 2)]]; } },
  oAcc: { text: 'The acceleration points at the center. Its part along the velocity changes the speed; its part across it turns the particle.', facts: s => { const th = 2 * Math.PI * P('open', s), v = M.ovel(th), a = M.oacc(th), along = (v[0] * a[0] + v[1] * a[1]) / Math.hypot(...v); return [['along the path', g(along, 2)], [along > 1e-3 ? 'speeding up' : along < -1e-3 ? 'slowing down' : 'steady', '']]; } },
  rParticle: { text: 'The particle on its line. The blue arrow is its velocity; it reverses at t = 1 s and 5 s.', facts: s => { const t = M.t1(P('rect', s)); return [['t', `${g(t, 2)} s`], ['s', `${g(M.s1(t), 2)} m`], ['v', `${g(M.v1(t), 2)} m/s`]]; } },
  rS: { text: 's(t) = t³ − 9t² + 15t. Its highest point is at t = 1 s, its lowest at t = 5 s.', facts: () => [['s(1)', `${g(M.s1(1))} m`], ['s(5)', `${g(M.s1(5))} m`], ['s(6)', `${g(M.s1(6))} m`]] },
  rV: { text: 'v(t) = 3t² − 18t + 15, the slope of s. Its zeros are where the particle turns.', facts: s => { const t = M.t1(P('rect', s)); return [['v', `${g(M.v1(t), 2)} m/s`], ['distance, 0 to 6 s', `${M.DIST1} m`]]; } },
  rA: { text: 'a(t) = 6t − 18, the slope of v. Negative before t = 3 s, positive after.', facts: s => { const t = M.t1(P('rect', s)); return [['a', `${g(M.a1(t), 2)} m/s²`]]; } },
  bCar: { text: `The car, braking at a steady ${-M.BRAKE.a} m/s² from ${M.BRAKE.v0} m/s.`, facts: s => { const t = M.tb(P('brake', s)); return [['t', `${g(Math.min(t, M.T_STOP), 2)} s`], ['v', `${g(M.bv(t), 2)} m/s`], ['s', `${g(M.bs(t), 1)} m`]]; } },
  bCurve: { text: 'Speed against distance: v = √(v₀² + 2as). Steep at the end: the last meters lose the most speed.', facts: () => [['v at s = 31.25 m', `${g(M.vOfS(M.S_STOP / 2), 2)} m/s`], ['v halves at', `${g(M.S_HALF, 2)} m`]] },
  bStop: { text: 'Where the car stops: v₀²/(2|a|).', facts: () => [['distance', `${M.S_STOP} m`], ['time', `${M.T_STOP} s`]] },
  eV: { text: 'Velocity in three straight pieces. Each slope is an acceleration.', facts: () => [['0–10 s', '2 m/s²'], ['10–30 s', '0'], ['30–35 s', '−4 m/s²']] },
  eArea: { text: 'The area under v from 0 to t is how far the train has gone.', facts: s => { const t = M.te(P('erratic', s)); return [['t', `${g(t, 1)} s`], ['area', `${g(M.se(t), 1)} m`]]; } },
  eS: { text: 's(t), built from the area. Its slope at each moment is v.', facts: () => [['total', `${M.S_ER} m`]] },
  pPath: { text: 'The parabola the ball follows, with no air resistance.', facts: () => [['flight time', `${g(M.T_FLIGHT, 3)} s`], ['range', `${g(M.RANGE, 2)} m`], ['top', `${g(M.H_MAX, 3)} m`]] },
  pBall: { text: `The ball, from level ground at ${M.PROJ.v0} m/s and ${M.PROJ.deg}°.`, facts: s => { const t = M.tp(P('proj', s)); return [['t', `${g(t, 2)} s`], ['x', `${g(M.px(t), 2)} m`], ['y', `${g(M.py(t), 2)} m`]]; } },
  pVel: { text: 'The velocity and its parts. vₓ stays the same; v_y shrinks to zero at the top and grows downward after.', facts: s => { const t = M.tp(P('proj', s)); return [['vₓ', `${g(M.VX0, 2)} m/s`], ['v_y', `${g(M.pvy(t), 2)} m/s`]]; } },
  pAcc: { text: 'Gravity: the only acceleration, the same at every point of the flight.', facts: () => [['g', `${M.G} m/s²`]] },
  nPath: { text: 'A circular road: its radius of curvature is the same everywhere.', facts: () => [['ρ', `${M.NT_R} m`]] },
  nCar: { text: `The car, going round once every ${M.NT_LAP} s on average, faster on one side of the lap than the other.`, facts: s => { const u = P('nt', s); return [['speed', `${g(M.ntV(u), 2)} m/s`]]; } },
  nVel: { text: 'Velocity along uₜ, the direction of travel.', facts: s => [['v', `${g(M.ntV(P('nt', s)), 2)} m/s`]] },
  nAt: { text: 'aₜ = dv/dt, along the path: forward while the car speeds up, backward while it slows.', facts: s => [['aₜ', `${g(M.ntAt(P('nt', s)), 2)} m/s²`]] },
  nAn: { text: 'aₙ = v²/ρ, toward the center. It never vanishes on a curve, even at constant speed.', facts: s => [['aₙ', `${g(M.ntAn(P('nt', s)), 2)} m/s²`]] },
  nA: { text: 'The total acceleration: the two parts added. It points inside the curve, ahead or behind the radius.', facts: s => { const u = P('nt', s); return [['a', `${g(Math.hypot(M.ntAt(u), M.ntAn(u)), 2)} m/s²`]]; } },
  cArm: { text: `The arm turns about O at a steady rate, once every ${M.PO_RUN} s.`, facts: s => [['θ̇', `${g(M.poRates(P('polar', s)).thd, 3)} rad/s`]] },
  cCollar: { text: 'The collar slides in and out along the arm while it turns.', facts: s => { const q = M.poRates(P('polar', s)); return [['r', `${g(q.r, 2)} m`], ['ṙ', `${g(q.rd, 2)} m/s`]]; } },
  cVel: { text: 'Radial part ṙ (along the arm) and transverse part rθ̇ (across it).', facts: s => { const q = M.poRates(P('polar', s)); return [['v_r', `${g(q.vr, 2)} m/s`], ['v_θ', `${g(q.vth, 2)} m/s`]]; } },
  cAcc: { text: 'a_r = r̈ − rθ̇² and a_θ = rθ̈ + 2ṙθ̇. The 2ṙθ̇ term is the Coriolis acceleration.', facts: s => { const q = M.poRates(P('polar', s)); return [['a_r', `${g(q.ar, 2)} m/s²`], ['a_θ', `${g(q.ath, 2)} m/s²`]]; } },
  dFixed: { text: 'A fixed pulley only turns the cord round a corner.', facts: () => [] },
  dCord: { text: 'The cord. Its length is fixed, so the positions of A and B are tied: 2s_B + s_A = L.', facts: () => [['v_B', '−v_A / 2']] },
  dB: { text: 'Block B hangs on two strands. It moves half as fast as A, the other way.', facts: () => [['when v_A = 2 m/s down', `B rises ${g(-M.VB)} m/s`]] },
  dA: { text: 'Block A on the free end of the cord.', facts: s => [['A moved', `${g(M.puA(P('pulley', s)), 2)} m down`], ['B moved', `${g(-M.puB(P('pulley', s)), 2)} m down`]] },
  lRoads: { text: 'Two roads at right angles. Both cars pass the crossing at the same moment.', facts: () => [] },
  lA: { text: 'Car A, driving east.', facts: () => [['v_A', `${M.REL.vA[0]} m/s east`]] },
  lB: { text: 'Car B, driving north.', facts: () => [['v_B', `${M.REL.vB[1]} m/s north`]] },
  lTri: { text: 'The equation v_B = v_A + v_B/A, drawn tip to tail.', facts: () => [['v_B/A', `⟨${g(M.VBA[0])}, ${g(M.VBA[1])}⟩ m/s`]] },
  lSeen: { text: 'B’s velocity as a passenger in A sees it: backward (west) and north.', facts: () => [['speed', `${M.VBA_MAG} m/s`], ['direction', `${g(M.VBA_DEG, 1)}° north of west`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particlemotion.mjs
