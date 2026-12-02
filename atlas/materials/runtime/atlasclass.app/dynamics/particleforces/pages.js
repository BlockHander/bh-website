// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const W1 = M.W1, W2 = M.INC.m * M.G;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Force and acceleration', sub: 'ΣF = ma, in any coordinates',
    body: `
      <p class="lede">Kinetics asks what makes a particle accelerate. Newton's second law answers in one line: the vector sum of the forces on a particle equals its mass times its acceleration.</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = m\mathbf a`)}</div>
      <p>It holds in an <b>inertial frame</b>: one that is not accelerating or turning. For machines and vehicles on the ground, a frame fixed to the Earth is close enough.</p>
      <p>Every problem in this chapter starts with two drawings. The <b>free-body diagram</b> isolates the particle and draws every force that acts on it: its weight, and a force wherever something touches it. The <b>kinetic diagram</b> beside it draws only <i>m</i><b>a</b>. The law says the two are equal as vectors, so their components are equal in any direction you choose.</p>
      <p>The crate on the ramp has three forces on it, none of them along its acceleration, and yet they add up to exactly <i>m</i><b>a</b> straight down the slope. Choosing the coordinates that make that sum easy (along and across a slope, along and toward the center of a curve, out from a pivot) is most of the skill.</p>`,
    cam: cam('open', 24, { az: -3, el: 5, dx: 0.2 }), lit: 'fKin', look: {}, scene: 'open',
    fig: 'Free-body diagram = kinetic diagram',
  },
  {
    kicker: '2.1', title: 'Equations of motion', sub: 'two components, two equations',
    body: `
      <p class="lede">In rectangular coordinates the vector law becomes three scalar ones, ${tex.inline(String.raw`\sum F_x = ma_x,\ \sum F_y = ma_y,\ \sum F_z = ma_z`)}, one for each direction. Where the particle cannot move in a direction, its acceleration there is zero, and that equation finds an unknown force instead.</p>
      <p>A ${M.PULL.m} kg crate is pulled by a rope with ${M.PULL.P} N at ${M.PULL.deg}° above the horizontal across a floor with μ<sub>k</sub> = ${M.PULL.mu}. It cannot leave the floor, so <i>a<sub>y</sub></i> = 0:</p>
      <div class="eq">${tex(String.raw`\sum F_y = 0:\quad N + ${M.PULL.P}\sin ${M.PULL.deg}^\circ - ${n(W1, 1)} = 0 \quad\Rightarrow\quad N = ${n(M.N1, 1)}\text{ N}`)}</div>
      <p>The upward part of the pull carries ${g(M.PY)} N of the weight, so the floor pushes back less, and kinetic friction, ${tex.inline(String.raw`f = \mu_k N = ${n(M.F1, 2)}\text{ N}`)}, is smaller than it would be for a level pull. Along the floor,</p>
      <div class="eq">${tex(String.raw`\sum F_x = ma_x:\quad ${M.PULL.P}\cos ${M.PULL.deg}^\circ - ${n(M.F1, 2)} = ${M.PULL.m}\,a \quad\Rightarrow\quad a = ${n(M.A1, 2)}\text{ m/s}^2`)}</div>
      <p>The order matters: friction depends on <i>N</i>, which came from the other equation. The weight is <i>mg</i> (<i>g</i> = ${M.G} m/s²), and it is a force in newtons; the mass, in kilograms, belongs on the <i>m</i><b>a</b> side.</p>`,
    cam: cam('pull', 15, { az: 5 }), lit: 'pNormal', look: {}, scene: 'pull',
    fig: 'A crate pulled at 30°',
  },
  {
    kicker: '2.2', title: 'Tilted axes: the ramp', sub: 'along the slope, and into it',
    body: `
      <p class="lede">On a slope the crate can only move along it, so take <i>x</i> down the slope and <i>y</i> out of it. Then <i>a<sub>y</sub></i> = 0 and all the acceleration is in <i>x</i>. Only the weight needs splitting: <i>mg</i> sin θ along the slope and <i>mg</i> cos θ into it.</p>
      <p>A ${M.INC.m} kg crate is let go on a ${M.INC.deg}° ramp with μ<sub>k</sub> = ${M.INC.mu}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_y = 0:\quad N = mg\cos\theta = ${n(M.N2, 1)}\text{ N} \\ \sum F_x = ma:\quad mg\sin\theta - \mu_k N = ma \\ a = g(\sin\theta - \mu_k\cos\theta) = ${n(M.A2, 3)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>The mass cancels: any crate of the same material slides the same way. With <i>a</i> constant, after ${M.INC.d} m of slope it is doing ${tex.inline(String.raw`v = \sqrt{2as} = ${n(M.V2, 2)}\text{ m/s}`)}, ${g(M.T2, 2)} s after release.</p>
      <p>Whether it starts at all is a question for static friction: it can hold the crate up to μ<sub>s</sub><i>N</i>, so the crate stays put while μ<sub>s</sub> ≥ tan θ. On a ${M.INC.deg}° ramp that means any μ<sub>s</sub> of ${g(M.MU_TIP, 3)} or more. Once sliding, kinetic friction takes over, and it is usually smaller.</p>`,
    cam: cam('incline', 17.5, { az: -4, dy: 0.3 }), lit: 'iWeight', look: {}, scene: 'incline',
    fig: 'Axes along and across the slope',
  },
  {
    kicker: '2.3', title: 'Connected particles', sub: 'a free-body diagram for each',
    body: `
      <p class="lede">Bodies joined by a cord or a link each get their own free-body diagram. The cord pulls each with the same tension <i>T</i> (if it is light and the pulley frictionless), and the kinematics of the cord (Chapter 1.7) ties their accelerations together.</p>
      <p>Block A (${M.PAIR.mA} kg) sits on a table with μ<sub>k</sub> = ${M.PAIR.mu}; a cord over a pulley at the edge holds block B (${M.PAIR.mB} kg). B falls with the same <i>a</i> as A slides:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{A:}\quad T - \mu_k m_A g &= m_A a \\ \text{B:}\quad m_B g - T &= m_B a \end{aligned}`)}</div>
      <p>Adding the two equations removes <i>T</i>:</p>
      <div class="eq">${tex(String.raw`a = \frac{m_B g - \mu_k m_A g}{m_A + m_B} = \frac{${n(M.PAIR.mB * M.G, 2)} - ${n(M.PAIR.mu * M.PAIR.mA * M.G, 3)}}{${M.PAIR.mA + M.PAIR.mB}} = ${n(M.A3, 3)}\text{ m/s}^2`)}</div>
      <p>and either one gives ${tex.inline(String.raw`T = m_B(g - a) = ${n(M.T3, 2)}\text{ N}`)}. The tension is less than B's weight (${g(M.PAIR.mB * M.G, 2)} N), or B would not accelerate down; and more than the friction on A (${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N), or A would not accelerate along.</p>
      <p>Treating both blocks as one system gives the same <i>a</i> in one line, because the tension is internal to it; but the tension itself needs one of the separate diagrams.</p>`,
    cam: cam('pair', 15, { az: 4 }), lit: 'cCord', look: {}, scene: 'pair',
    fig: 'One cord, two free-body diagrams',
  },
  {
    kicker: '2.4', title: 'Forces that change', sub: 'drag and terminal velocity',
    body: `
      <p class="lede">When the force depends on the motion, ΣF = <i>ma</i> becomes a differential equation. Air drag at everyday speeds grows with the square of the speed, ${tex.inline(String.raw`F_D = cv^2`)}. For a falling body, with <i>v</i> downward,</p>
      <div class="eq">${tex(String.raw`m\frac{dv}{dt} = mg - cv^2`)}</div>
      <p>The acceleration shrinks as the speed grows, and it reaches zero at the <b>terminal velocity</b>, where drag balances the weight:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} v_t &= \sqrt{\frac{mg}{c}} \\ &= \sqrt{\frac{${M.DRAG.m}(${M.G})}{${M.DRAG.c}}} = ${n(M.VT, 1)}\text{ m/s} \end{aligned}`)}</div>
      <p>for a ${M.DRAG.m} kg skydiver falling belly-down (<i>c</i> = ${M.DRAG.c} kg/m, about 194 km/h). Separating the variables and integrating from rest gives</p>
      <div class="eq">${tex(String.raw`v = v_t \tanh\!\left(\frac{gt}{v_t}\right)`)}</div>
      <p>The speed never quite reaches <i>v<sub>t</sub></i>, but gets within 5% after ${tex.inline(String.raw`t = (v_t/g)\tanh^{-1}0.95 = ${n(M.T95, 1)}\text{ s}`)}. Without drag the same fall would be at ${g(M.G * M.T95, 0)} m/s by then.</p>
      <p>The same method serves a spring force −<i>kx</i> (use <i>a</i> = <i>v</i> d<i>v</i>/d<i>x</i>) or a thrust that varies with time: write the force as a function of what it depends on, then integrate.</p>`,
    cam: cam('drag', 15, { az: -4, dx: -0.4 }), lit: 'dForces', look: {}, scene: 'drag',
    fig: 'Drag grows until it matches the weight',
  },
  {
    kicker: '2.5', title: 'Normal and tangential: the banked curve', sub: 'ΣFₙ = mv²/ρ',
    body: `
      <p class="lede">Along and across the path, the law reads ${tex.inline(String.raw`\sum F_t = m\dot v`)} and ${tex.inline(String.raw`\sum F_n = mv^2/\rho`)}. A particle on a curve needs a net force toward the center of curvature; something must supply it.</p>
      <p>On a road banked at θ = ${M.BANK.deg}° round a curve of radius ${M.BANK.R} m, the normal force leans inward and can supply it alone. With no friction, the vertical and inward equations give</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N\cos\theta = mg,\quad N\sin\theta = \frac{mv^2}{R} \\ \Rightarrow\ v = \sqrt{gR\tan\theta} = ${n(M.V_DESIGN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>That is the <b>design speed</b>, about ${g(M.V_DESIGN * 3.6, 0)} km/h. Faster, and friction must point down the slope to help pull the car round; slower, and it points up the slope to stop the car sliding in. With μ<sub>s</sub> = ${M.BANK.mu}, friction at its limit gives the range of safe speeds:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_{\max} = \sqrt{gR\,\frac{\sin\theta + \mu_s\cos\theta}{\cos\theta - \mu_s\sin\theta}} = ${n(M.V_MAX, 1)}\text{ m/s} \\ v_{\min} = ${n(M.V_MIN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>In the figure the speed rises from 8 to 30 m/s and back. Watch the friction arrow shrink to nothing at ${g(M.V_DESIGN, 1)} m/s and flip direction. Above ${g(M.V_MAX, 1)} m/s, no friction is enough, and the car slides up and out.</p>`,
    cam: cam('bank', 14, { az: 3 }), lit: 'kForces', look: {}, scene: 'bank',
    fig: 'A banked curve, from behind',
  },
  {
    kicker: '2.6', title: 'Polar coordinates', sub: 'the arm can only push sideways',
    body: `
      <p class="lede">With the polar components of Chapter 1.6, the law becomes</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_r = m(\ddot r - r\dot\theta^2) \\ \sum F_\theta = m(r\ddot\theta + 2\dot r\dot\theta) \end{gathered}`)}</div>
      <p>A ${M.COL.m} kg collar can slide without friction on an arm that turns at a steady ${M.COL.w} rad/s in a horizontal plane. The arm can push the collar sideways but not along itself, so ${tex.inline(String.raw`\sum F_r = 0`)}:</p>
      <div class="eq">${tex(String.raw`\ddot r = r\dot\theta^2 \quad\Rightarrow\quad r = r_0\cosh(\dot\theta t)`)}</div>
      <p>Released at <i>r</i>₀ = ${M.COL.r0} m, the collar is flung outward with nothing pushing it out: in the turning arm's view it seems to be, but from the ground it is only trying to go straight. After ${M.COL.t} s it is at ${g(M.R6, 4)} m moving out at ${g(M.RD6, 3)} m/s, and the arm must push it sideways with</p>
      <div class="eq">${tex(String.raw`\begin{aligned} F_\theta &= m(2\dot r\dot\theta) \\ &= ${M.COL.m}(2)(${n(M.RD6, 3)})(${M.COL.w}) = ${n(M.F6, 2)}\text{ N} \end{aligned}`)}</div>
      <p>all of it the Coriolis term, since θ̈ = 0. The push grows as the collar speeds outward, and it leaves the end of a 1 m arm after ${g(M.T_OFF, 3)} s.</p>`,
    cam: cam('collar', 16, { az: -4 }), lit: 'rForce', look: {}, scene: 'collar',
    fig: 'A collar on a turning arm, from above',
  },
  {
    kicker: '2.7', title: 'Central-force motion', sub: 'orbits',
    body: `
      <p class="lede">When the only force points to a fixed center, as gravity does for a satellite, ${tex.inline(String.raw`F_\theta = 0`)}, and the θ equation integrates to ${tex.inline(String.raw`r^2\dot\theta = h`)}, a constant: the line to the satellite sweeps equal areas in equal times. The satellite is fastest at the point nearest the Earth.</p>
      <p>For a circular orbit of radius <i>r</i>, gravity is the whole normal force:</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\Rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>${tex.inline(String.raw`GM = 3.986\times10^{14}\text{ m}^3/\text{s}^2`)} for the Earth. At ${M.ORB.h / 1000} km up, <i>r</i> = ${M.R7 / 1000} km and</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = \sqrt{\frac{3.986\times10^{14}}{${n(M.R7 / 1e6, 3)}\times10^{6}}} = ${n(M.V7, 0)}\text{ m/s} \\ T = \frac{2\pi r}{v} = ${n(M.P7 / 60, 1)}\text{ min} \end{gathered}`)}</div>
      <p>roughly the orbit of the International Space Station. Gravity there is still ${g(M.G7, 2)} m/s², nearly 90% of its value on the ground; the crew float because they and the station fall together.</p>
      <p>A faster launch from the same height gives an ellipse with the Earth at a focus, as in the figure; at ${tex.inline(String.raw`\sqrt{2GM/r} = ${n(M.VESC / 1000, 2)}\text{ km/s}`)} the path opens into a parabola and the satellite escapes.</p>`,
    cam: cam('orbit', 14, { az: 4 }), lit: 'oGrav', look: {}, scene: 'orbit',
    fig: 'Gravity always toward the center',
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  fRamp: { text: `A ${M.INC.deg}° ramp with kinetic friction coefficient ${M.INC.mu}.`, facts: () => [['tan θ', g(M.MU_TIP, 3)]] },
  fCrate: { text: `A ${M.INC.m} kg crate sliding down the ramp.`, facts: () => [['a', `${g(M.A2, 3)} m/s²`]] },
  fFBD: { text: 'Its free-body diagram: weight, the ramp’s normal force, and friction. Drawn at the crate, at one scale.', facts: () => [['W', `${g(W2, 1)} N`], ['N', `${g(M.N2, 1)} N`], ['f', `${g(M.F2, 2)} N`]] },
  fKin: { text: 'The kinetic diagram: one arrow, ma, down the slope. The three forces add up to exactly this.', facts: () => [['ma', `${g(M.INC.m * M.A2, 1)} N`]] },
  pCrate: { text: `A ${M.PULL.m} kg crate on a rough floor.`, facts: s => [['moved', `${g(M.pullX(P('pull', s)), 2)} m`]] },
  pPull: { text: 'The rope’s pull and its two components.', facts: () => [['P cos 30°', `${g(M.PX, 2)} N`], ['P sin 30°', `${g(M.PY, 2)} N`]] },
  pNormal: { text: 'Weight down, normal force up. The pull’s upward part means the floor carries less than the full weight.', facts: () => [['W', `${g(M.W1, 1)} N`], ['N', `${g(M.N1, 1)} N`]] },
  pFric: { text: 'Kinetic friction, μk N, against the motion.', facts: () => [['f', `${g(M.F1, 2)} N`]] },
  pAcc: { text: 'The acceleration: the net forward force over the mass.', facts: () => [['ΣFₓ', `${g(M.PX - M.F1, 2)} N`], ['a', `${g(M.A1, 2)} m/s²`]] },
  iRamp: { text: `A ${M.INC.deg}° ramp, μk = ${M.INC.mu}.`, facts: () => [] },
  iCrate: { text: `A ${M.INC.m} kg crate, released from rest.`, facts: s => { const t = M.T2 * M.head(P('incline', s)); return [['t', `${g(t, 2)} s`], ['v', `${g(M.A2 * t, 2)} m/s`]]; } },
  iWeight: { text: 'The weight split along the tilted axes: down the slope and into it.', facts: () => [['mg sin θ', `${g(W2 * M.SIN, 2)} N`], ['mg cos θ', `${g(W2 * M.COS, 2)} N`]] },
  iNF: { text: 'The normal force balances mg cos θ; friction is μk times it, up the slope.', facts: () => [['N', `${g(M.N2, 2)} N`], ['f', `${g(M.F2, 2)} N`]] },
  iAcc: { text: 'The acceleration, down the slope. The velocity grows along it at that rate.', facts: () => [['a', `${g(M.A2, 3)} m/s²`], [`v after ${M.INC.d} m`, `${g(M.V2, 2)} m/s`]] },
  cPulley: { text: 'A light, frictionless pulley: it changes the cord’s direction, not its tension.', facts: () => [] },
  cA: { text: `Block A, ${M.PAIR.mA} kg: tension forward, friction back.`, facts: () => [['f', `${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N`]] },
  cB: { text: `Block B, ${M.PAIR.mB} kg: its weight down, the tension up.`, facts: () => [['m_B g', `${g(M.PAIR.mB * M.G, 2)} N`]] },
  cCord: { text: 'One cord, one tension, pulling each block toward the pulley.', facts: () => [['T', `${g(M.T3, 2)} N`]] },
  cForces: { text: 'The forces that are not the tension: B’s weight, and the table’s friction on A.', facts: () => [] },
  cAcc: { text: 'A and B share one acceleration size, set by the cord.', facts: () => [['a', `${g(M.A3, 3)} m/s²`]] },
  dBody: { text: `A ${M.DRAG.m} kg skydiver, belly-down.`, facts: s => { const t = M.dragT(P('drag', s)); return [['t', `${g(t, 1)} s`], ['v', `${g(M.dv(t), 1)} m/s`], ['fallen', `${g(M.ds(t), 0)} m`]]; } },
  dForces: { text: 'Weight stays the same; drag grows as v².', facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['W', `${g(M.DRAG.m * M.G, 1)} N`], ['F_D', `${g(M.DRAG.c * v * v, 1)} N`]]; } },
  dAcc: { text: 'The net force over the mass: g at first, then less and less.', facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['a', `${g(M.G - M.DRAG.c * v * v / M.DRAG.m, 2)} m/s²`]]; } },
  dCurve: { text: 'The speed climbs toward v_t and levels off.', facts: () => [['v_t', `${g(M.VT, 1)} m/s`], ['95% after', `${g(M.T95, 1)} s`]] },
  kRoad: { text: `A road banked at ${M.BANK.deg}°, curving with radius ${M.BANK.R} m.`, facts: () => [['design speed', `${g(M.V_DESIGN, 1)} m/s`]] },
  kCar: { text: 'A car seen from behind, driving into the page.', facts: s => [['v', `${g(M.bankV(P('bank', s)), 1)} m/s`]] },
  kForces: { text: 'Weight, normal force and friction (per kilogram). Friction is zero at the design speed and changes sides there.', facts: s => { const v = M.bankV(P('bank', s)), F = M.bankF(v); return [['N/m', `${g(M.bankN(v), 2)} N/kg`], ['f/m', `${g(Math.abs(F), 2)} N/kg ${F > 1e-3 ? 'down the slope' : F < -1e-3 ? 'up the slope' : ''}`]]; } },
  kAcc: { text: 'v²/R, horizontal, toward the center of the curve. Not along the slope.', facts: s => { const v = M.bankV(P('bank', s)); return [['aₙ', `${g(v * v / M.BANK.R, 2)} m/s²`]]; } },
  rArm: { text: `An arm turning at ${M.COL.w} rad/s in a horizontal plane.`, facts: () => [] },
  rCollar: { text: `A ${M.COL.m} kg collar, released ${M.COL.r0} m from the pivot.`, facts: s => { const t = M.colT(P('collar', s)); return [['t', `${g(t, 3)} s`], ['r', `${g(M.colR(t), 3)} m`], ['ṙ', `${g(M.colRd(t), 3)} m/s`]]; } },
  rForce: { text: 'The arm’s push on the collar, F_θ = 2mṙθ̇: it grows as the collar speeds outward.', facts: s => [['F_θ', `${g(M.colF(M.colT(P('collar', s))), 3)} N`]] },
  rVel: { text: 'The collar’s velocity: outward along the arm, and round with it.', facts: s => { const t = M.colT(P('collar', s)); return [['v_r', `${g(M.colRd(t), 2)} m/s`], ['v_θ', `${g(M.colR(t) * M.COL.w, 2)} m/s`]]; } },
  oEarth: { text: 'The Earth. GM = 3.986 × 10¹⁴ m³/s².', facts: () => [['radius', `${M.ORB.Re / 1000} km`]] },
  oPath: { text: 'An elliptical orbit, and a circular one for comparison (faint).', facts: () => [['eccentricity (drawn)', g(M.E7, 3)]] },
  oSat: { text: 'The satellite. Near the Earth it moves fastest, far away slowest.', facts: () => [['circular, 400 km', `${g(M.V7, 0)} m/s`], ['period', `${g(M.P7 / 60, 1)} min`]] },
  oGrav: { text: 'Gravity, the one force: toward the Earth’s center, weaker as 1/r².', facts: () => [['g at 400 km', `${g(M.G7, 2)} m/s²`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particleforces.mjs
