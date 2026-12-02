// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const [SP, DI, HO] = M.SHAPES;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Planar kinetics of a rigid body', sub: 'forces, moments and the motion they cause',
    body: `
      <p class="lede">Let a solid sphere, a solid disk and a hoop go together at the top of a slope. Whatever their masses and sizes, they reach the bottom in the same order every time: the sphere, then the disk, then the hoop.</p>
      <p>Chapter 2 would say all three accelerate at <i>g</i> sin θ. That is right for a block sliding without friction, but a rolling body must also be made to spin, and how hard that is depends on where its mass sits. The <b>mass moment of inertia</b> <i>I</i> measures it: the hoop has all its mass at the rim, so for the same mass and radius it is the hardest to spin up.</p>
      <p>This chapter adds a moment equation to ΣF = <i>ma</i>. For a slope of ${M.RACE.deg}° and ${M.RACE.L} m, a body with ${tex.inline(String.raw`I = k\,mr^2`)} rolls down with ${tex.inline(String.raw`a = \dfrac{g\sin\theta}{1 + k}`)} (page 6.4 shows why). The accelerations and times to the bottom:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{sphere, } k = \tfrac25&: \ ${n(SP.a, 2)}\text{ m/s}^2,\ ${n(SP.t, 2)}\text{ s} \\ \text{disk, } k = \tfrac12&: \ ${n(DI.a, 2)}\text{ m/s}^2,\ ${n(DI.t, 2)}\text{ s} \\ \text{hoop, } k = 1&: \ ${n(HO.a, 2)}\text{ m/s}^2,\ ${n(HO.t, 2)}\text{ s} \end{aligned}`)}</div>
      <p>The mass and the radius cancel; only the shape counts. A block sliding without friction would beat all three, in ${n(M.T_SLIDE, 2)} s.</p>`,
    cam: cam('open', 21, { az: -3, el: 4 }), lit: 'oHoop', look: {}, scene: 'open',
    fig: 'The hoop always loses',
  },
  {
    kicker: '6.1', title: 'Mass moment of inertia', sub: 'how mass resists turning',
    body: `
      <p class="lede">For turning, the moment of inertia plays the part mass plays for moving in a line. Each bit of mass counts by the square of its distance from the axis:</p>
      <div class="eq">${tex(String.raw`I = \int r^2\,dm`)}</div>
      <p>measured in kg·m². A few that come up again and again, each about an axis through the center of mass G: a slender rod, ${tex.inline(String.raw`\tfrac1{12}mL^2`)}; a solid disk or cylinder, ${tex.inline(String.raw`\tfrac12 mr^2`)}; a hoop or thin ring, ${tex.inline(String.raw`mr^2`)}; a solid sphere, ${tex.inline(String.raw`\tfrac25 mr^2`)}.</p>
      <p>About any parallel axis a distance <i>d</i> from G, the <b>parallel-axis theorem</b> gives</p>
      <div class="eq">${tex(String.raw`I = I_G + md^2`)}</div>
      <p>A ${M.ROD.m} kg rod, ${M.ROD.L} m long, has ${tex.inline(String.raw`I_G = \tfrac1{12}(${M.ROD.m})(${M.ROD.L})^2 = ${n(M.I_G, 2)}\text{ kg}\cdot\text{m}^2`)}. About its end, ${tex.inline(String.raw`I_O = ${n(M.I_G, 2)} + ${M.ROD.m}(${M.ROD.L / 2})^2 = ${n(M.I_END, 2)}\text{ kg}\cdot\text{m}^2`)}, four times as much. The same ${M.TORQUE} N·m moment spins the first up at ${g(M.AL_G)} rad/s² and the second at only ${g(M.AL_END)} rad/s²: in the figure, the rod about its middle makes four turns while the other makes one.</p>`,
    cam: cam('inertia', 20, { el: 4 }), lit: 'iMoment', look: {}, scene: 'inertia',
    fig: 'Same moment, a quarter the spin',
  },
  {
    kicker: '6.2', title: 'Translation', sub: 'moving without turning',
    body: `
      <p class="lede">A rigid body in plane motion obeys three equations: two for its center of mass and one for its turning,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_x = m(a_G)_x \\ \sum F_y = m(a_G)_y \\ \sum M_G = I_G\,\alpha \end{gathered}`)}</div>
      <p>When it only translates, α = 0, so the moments about G must balance. That one condition sets how the load is shared between supports.</p>
      <p>A ${M.CAB.m} kg cabinet, ${M.CAB.w} m wide and ${M.CAB.h} m tall with G at its middle, rides on a truck that speeds up at ${M.CAB.a} m/s². Friction at the feet must give it ${tex.inline(String.raw`ma = ${M.F_CAB}\text{ N}`)} forward, at floor level, ${M.CAB.h / 2} m below G. With ${tex.inline(String.raw`N_r + N_f = mg`)} and moments about G,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (N_r - N_f)\,\tfrac{${M.CAB.w}}{2} = ${M.F_CAB}\,(${M.CAB.h / 2}) \\ N_r = ${n(M.N_REAR, 2)}\text{ N}, \quad N_f = ${n(M.N_FRONT, 2)}\text{ N} \end{gathered}`)}</div>
      <p>The rear foot carries about four times what the front does. At ${tex.inline(String.raw`a = g\,w/h = ${n(M.A_TIP, 2)}\text{ m/s}^2`)} the front foot's push reaches zero and the cabinet tips over backward, as long as friction (μ above ${n(M.MU_MIN, 3)} at 2 m/s²) keeps it from sliding first.</p>`,
    cam: cam('tip', 20, { az: 2, el: 4 }), lit: 'tFeet', look: {}, scene: 'tip',
    fig: 'The rear foot takes the load',
  },
  {
    kicker: '6.3', title: 'Rotation about a fixed axis', sub: 'turning about a pin',
    body: `
      <p class="lede">A body turning about a fixed pin O has its center of mass on a circle, so ${tex.inline(String.raw`(a_G)_t = \alpha r_G`)} and ${tex.inline(String.raw`(a_G)_n = \omega^2 r_G`)}. Taking moments about the pin keeps its unknown push out of the equation:</p>
      <div class="eq">${tex(String.raw`\sum M_O = I_O\,\alpha`)}</div>
      <p>The rod of page 6.1 is pinned at one end and let go from horizontal. At release ω = 0, and its weight acts ${M.ROD.L / 2} m from the pin:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac13 mL^2\,\alpha \\ \alpha = \frac{3g}{2L} = ${n(M.AL0, 2)}\text{ rad/s}^2 \end{gathered}`)}</div>
      <p>So G starts down at ${tex.inline(String.raw`\alpha L/2 = ${n(M.AG0, 2)}\text{ m/s}^2`)}, less than <i>g</i>: the pin is still holding the rod up, with ${tex.inline(String.raw`mg - ma_G = ${n(M.A_T0, 2)}\text{ N}`)}, a quarter of its weight. (The free end starts down at 1.5<i>g</i>, faster than a dropped ball.)</p>
      <p>As it swings, the same two equations give the pin's push at every angle θ below horizontal: ${tex.inline(String.raw`\tfrac14 mg\cos\theta`)} across the rod and ${tex.inline(String.raw`\tfrac52 mg\sin\theta`)} along it, toward the pin.</p>`,
    cam: cam('pinned', 17, { dx: -1.4, el: 4 }), lit: 'pPin', look: {}, scene: 'pinned',
    fig: 'The pin holds back a quarter',
  },
  {
    kicker: '6.4', title: 'General plane motion', sub: 'rolling, and when it slips',
    body: `
      <p class="lede">A body that moves and turns at once needs all three equations, plus a kinematic link between a<sub>G</sub> and α. For rolling without slipping that link is ${tex.inline(String.raw`a_G = \alpha r`)}.</p>
      <p>A ${M.DK.m} kg disk of radius ${M.DK.r} m rolls from rest down a ${M.DK.deg}° slope. Along the slope, and moments about G (only friction <i>F</i> has one):</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\sin\theta - F = m a_G \\ F r = \tfrac12 m r^2\,\alpha \\ a_G = \tfrac23 g\sin\theta = ${n(M.A_DK, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>with α = ${n(M.AL_DK, 1)} rad/s², friction ${tex.inline(String.raw`F = \tfrac13 mg\sin\theta = ${n(M.F_DK, 2)}\text{ N}`)} up the slope and ${tex.inline(String.raw`N = mg\cos\theta = ${n(M.N_DK, 2)}\text{ N}`)}. Friction does no work here (the contact point does not slide), but without it the disk could not turn at all.</p>
      <p>The answer holds only if the floor can supply that friction: ${tex.inline(String.raw`F \le \mu_s N`)}, so μ<sub>s</sub> must be at least ${tex.inline(String.raw`\tfrac13\tan\theta = ${n(M.MU_DK, 3)}`)}. On a slicker slope it slides as it turns. Then <i>F</i> = μ<sub>k</sub><i>N</i> and the rolling link no longer holds: with μ<sub>k</sub> = ${M.MU_SL}, ${tex.inline(String.raw`a_G = ${n(M.A_SL, 2)}\text{ m/s}^2`)} but α is only ${n(M.AL_SL, 2)} rad/s².</p>`,
    cam: cam('incline', 19, { az: -2, el: 4 }), lit: 'dFric', look: {}, scene: 'incline',
    fig: 'Friction makes it turn',
  },
  {
    kicker: '6.5', title: 'Work and energy', sub: 'energy in moving and in turning',
    body: `
      <p class="lede">A rigid body's kinetic energy has a part for its center's motion and a part for its turning:</p>
      <div class="eq">${tex(String.raw`T = \tfrac12 m v_G^2 + \tfrac12 I_G\,\omega^2`)}</div>
      <p>For rotation about a fixed pin O, the two combine into ${tex.inline(String.raw`T = \tfrac12 I_O\,\omega^2`)}. With that, Chapter 3's ${tex.inline(String.raw`T_1 + V_1 = T_2 + V_2`)} works for bodies as it did for particles, and it is usually the quickest way to a speed.</p>
      <p>The pinned rod again, swinging down from horizontal to vertical. G drops ${M.ROD.L / 2} m:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac12\left(\tfrac13 mL^2\right)\omega^2 \\ \omega = \sqrt{\frac{3g}{L}} = ${n(M.W_BOT, 2)}\text{ rad/s} \end{gathered}`)}</div>
      <p>The ${n(M.T_BOT, 2)} J of kinetic energy at the bottom is all the potential energy given up. Now the pin's push can follow from ΣF = <i>ma</i><sub>G</sub>: G moves on a circle at ${tex.inline(String.raw`\omega^2 L/2`)} toward the pin, so the pin pulls up with ${tex.inline(String.raw`mg + m\omega^2 L/2 = ${n(M.A_BOT, 2)}\text{ N}`)}, two and a half times the weight. With no friction at the pin, the rod swings all the way to the other horizontal and back, forever.</p>`,
    cam: cam('pinned', 21, { dx: 0.6, el: 4 }), lit: 'pBars', look: {}, scene: 'pinned',
    fig: 'T and V trade, the total holds',
  },
  {
    kicker: '6.6', title: 'Impulse and momentum', sub: 'angular momentum about a pin',
    body: `
      <p class="lede">For a rigid body, linear momentum is ${tex.inline(String.raw`m\mathbf v_G`)} and angular momentum about G is ${tex.inline(String.raw`I_G\,\omega`)}. About a fixed pin O it is ${tex.inline(String.raw`I_O\,\omega`)}. Impulses change them as in Chapter 4:</p>
      <div class="eq">${tex(String.raw`I_O\,\omega_1 + \sum\int M_O\,dt = I_O\,\omega_2`)}</div>
      <p>In a sudden blow the pin's impulse is unknown, but it has no moment about the pin. So angular momentum about the pin is conserved through the impact, even though linear momentum is not.</p>
      <p>A ${M.HIT.m} kg ball at ${M.HIT.v} m/s strikes the end of the hanging rod and sticks. About the pin:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} ${M.HIT.m}(${M.HIT.v})(${M.ROD.L}) = \left(${n(M.I_END, 2)} + ${M.HIT.m}(${M.ROD.L})^2\right)\omega \\ \omega = \frac{${n(M.H_HIT, 2)}}{${n(M.I_HIT, 3)}} = ${n(M.W_HIT, 3)}\text{ rad/s} \end{gathered}`)}</div>
      <p>Energy afterward takes it up to ${n(M.PHI_HIT * 180 / Math.PI, 1)}°. The pin gave an impulse of ${n(M.J_PIN, 2)} N·s along the strike during the blow. Strike at ${tex.inline(String.raw`\tfrac23 L = ${M.X_PERC}\text{ m}`)} below the pin instead, the <b>center of percussion</b>, and the pin feels nothing: the sweet spot of a bat or a hammer handle.</p>`,
    cam: cam('strike', 19, { el: 4 }), lit: 'sSwing', look: {}, scene: 'strike',
    fig: 'Kept about the pin',
  },
];

const P = (scene, s) => M.phase(scene, s);
const pin = s => M.pinTh(P('pinned', s));

export const PLATES = {
  oSphere: { text: 'A solid sphere: the least of its mass far from its center.', facts: () => [['a', `${g(SP.a, 3)} m/s²`], ['time', `${g(SP.t, 2)} s`]] },
  oDisk: { text: 'A solid disk.', facts: () => [['a', `${g(DI.a, 3)} m/s²`], ['time', `${g(DI.t, 2)} s`]] },
  oHoop: { text: 'A hoop: all of its mass at the rim, so the most of its energy goes into spin.', facts: () => [['a', `${g(HO.a, 3)} m/s²`], ['time', `${g(HO.t, 2)} s`]] },
  oFinish: { text: `${M.RACE.L} m down a ${M.RACE.deg}° slope.`, facts: s => [['t', `${g(M.raceT(P('open', s)), 2)} s`]] },
  iMid: { text: 'The rod turning about its middle.', facts: s => [['α', `${g(M.AL_G)} rad/s²`], ['ω', `${g(M.inW(M.AL_G, P('inertia', s)), 2)} rad/s`]] },
  iEnd: { text: 'The same rod turning about its end: I = I_G + m(L/2)².', facts: s => [['α', `${g(M.AL_END)} rad/s²`], ['ω', `${g(M.inW(M.AL_END, P('inertia', s)), 2)} rad/s`]] },
  iMoment: { text: 'The same moment on each rod, then reversed to bring both back to rest.', facts: () => [['M', `${M.TORQUE} N·m`]] },
  tTruck: { text: 'The truck bed, speeding up. The road scrolls back faster and faster.', facts: s => [['a', `${M.tipOn(P('tip', s)) ? M.CAB.a : 0} m/s²`]] },
  tCab: { text: 'The cabinet, carried along without sliding or tipping.', facts: () => [['tips at', `${g(M.A_TIP, 2)} m/s²`]] },
  tFeet: { text: 'The floor’s push and friction at each foot. Only the friction total is fixed (ma), not how it splits.', facts: s => { const a = M.tipOn(P('tip', s)) ? M.CAB.a : 0, nr = M.CAB.m * M.G / 2 + M.CAB.m * a * M.CAB.h / (2 * M.CAB.w); return [['N rear', `${g(nr, 1)} N`], ['N front', `${g(M.CAB.m * M.G - nr, 1)} N`]]; } },
  tKin: { text: 'The weight at G, and ma: what the forces add up to.', facts: () => [['W', `${g(M.CAB.m * M.G, 1)} N`], ['ma', `${M.F_CAB} N`]] },
  pRod: { text: `The ${M.ROD.m} kg rod, ${M.ROD.L} m, swinging on a frictionless pin.`, facts: s => { const th = pin(s); return [['θ below horizontal', `${g(th * 180 / Math.PI, 1)}°`], ['ω', `${g(M.pinW(th), 2)} rad/s`], ['α', `${g(M.pinAl(th), 2)} rad/s²`]]; } },
  pPin: { text: 'The pin’s push on the rod: ¼mg cos θ across it, 2.5mg sin θ along it.', facts: s => { const th = pin(s); return [['across', `${g(M.pinAt(th), 2)} N`], ['along', `${g(M.pinAn(th), 2)} N`]]; } },
  pBars: { text: 'Kinetic energy ½I_Oω², potential energy from G’s lowest point, and their sum.', facts: s => { const T = 0.5 * M.I_END * M.pinW(pin(s)) ** 2; return [['T', `${g(T, 2)} J`], ['V', `${g(M.T_BOT - T, 2)} J`]]; } },
  dDisk: { text: `A ${M.DK.m} kg disk, radius ${M.DK.r} m, rolling without slipping.`, facts: s => { const t = M.dkT(P('incline', s)); return [['v_G', `${g(M.A_DK * t, 2)} m/s`], ['ω', `${g(M.A_DK * t / M.DK.r, 2)} rad/s`]]; } },
  dForces: { text: 'The weight, at G, and the normal force, square to the slope through G.', facts: () => [['W', `${g(M.DK.m * M.G, 1)} N`], ['N', `${g(M.N_DK, 2)} N`]] },
  dFric: { text: 'Friction at the contact, up the slope (drawn three times longer). It alone turns the disk.', facts: () => [['F', `${g(M.F_DK, 2)} N`], ['needs μ ≥', `${g(M.MU_DK, 3)}`]] },
  dAcc: { text: 'The center’s acceleration, down the slope.', facts: () => [['a_G', `${g(M.A_DK, 2)} m/s²`], ['α', `${g(M.AL_DK, 1)} rad/s²`]] },
  sRod: { text: `The ${M.ROD.m} kg rod, hanging from a pin.`, facts: () => [['I_O', `${g(M.I_END, 2)} kg·m²`]] },
  sBall: { text: `A ${M.HIT.m} kg ball at ${M.HIT.v} m/s. Its angular momentum about the pin is mvd.`, facts: () => [['H_O', `${g(M.H_HIT, 2)} kg·m²/s`]] },
  sSwing: { text: 'The rod and ball after the hit, and how high they swing.', facts: () => [['ω just after', `${g(M.W_HIT, 3)} rad/s`], ['swings to', `${g(M.PHI_HIT * 180 / Math.PI, 1)}°`]] },
  sPerc: { text: 'The center of percussion, two thirds of the way down. A blow here leaves the pin unloaded.', facts: () => [['below the pin', `${M.X_PERC} m`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidforces.mjs
