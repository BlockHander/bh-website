// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Impulse and momentum', sub: 'what a force does over a time',
    body: `
      <p class="lede">Chapter 3 integrated Newton's law along the path and found work and energy. Integrating it over time instead gives the other great bookkeeping rule of mechanics: the <b>impulse</b> of a force changes the <b>momentum</b> of what it acts on.</p>
      <div class="eq">${tex(String.raw`\int_{t_1}^{t_2}\mathbf F\,dt = m\mathbf v_2 - m\mathbf v_1`)}</div>
      <p>It is the natural tool when forces are huge and brief, so brief that nobody could measure them moment by moment. A bat meets a ${M.BAT.m} kg baseball coming in at ${M.BAT.u} m/s and sends it back at ${M.BAT.v} m/s. Taking the outward direction as positive, the impulse is</p>
      <div class="eq">${tex(String.raw`\begin{gathered} J = m(v_2 - v_1) \\ = ${M.BAT.m}\,(${M.BAT.v} - (-${M.BAT.u})) = ${n(M.J_BAT, 2)}\text{ N}\cdot\text{s} \end{gathered}`)}</div>
      <p>Over about ${M.BAT.tau * 1000} ms of contact that is an average force of ${tex.inline(String.raw`J/\Delta t \approx ${n(M.F_AVG / 1000, 1)}\text{ kN}`)}, near the weight of a small car. The real force rises and falls: drawn here as a smooth pulse with the same area, it peaks near ${n(M.F_PK / 1000, 1)} kN. Only the area matters to the ball.</p>`,
    cam: cam('open', 19, { az: -3, el: 4 }), lit: 'bPulse', look: {}, scene: 'open',
    fig: 'The area under the pulse',
  },
  {
    kicker: '4.1', title: 'Linear impulse and momentum', sub: 'mv₁ + Σ∫F dt = mv₂',
    body: `
      <p class="lede">The <b>linear momentum</b> of a particle is ${tex.inline(String.raw`\mathbf L = m\mathbf v`)}, a vector in the direction of its velocity, measured in kg·m/s (the same as N·s). Writing ΣF = <i>m</i> d<b>v</b>/d<i>t</i> and integrating:</p>
      <div class="eq">${tex(String.raw`m\mathbf v_1 + \sum\int_{t_1}^{t_2}\mathbf F\,dt = m\mathbf v_2`)}</div>
      <p>It is a vector equation, so it holds in each direction separately. It is the right tool when the forces are given as functions of <b>time</b>, as work and energy is when they are given as functions of position.</p>
      <p>A ${M.CR.m} kg crate rests on a floor with μ = ${M.CR.mu}. A push ${tex.inline(String.raw`P = ${M.CR.k}t`)} N acts for ${M.CR.T} s. Friction can hold up to ${tex.inline(String.raw`\mu mg = ${n(M.F_FR, 2)}\text{ N}`)}, so the crate only starts to slide at ${tex.inline(String.raw`t_0 = ${n(M.F_FR, 2)}/${M.CR.k} = ${n(M.T0, 3)}\text{ s}`)}. From then on, horizontally:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.CR.m}\,v_2 &= \int_{t_0}^{4} ${M.CR.k}t\,dt - ${n(M.F_FR, 2)}\,(4 - t_0) \\ v_2 &= ${n(M.V_CR, 1)}\text{ m/s} \end{aligned}`)}</div>
      <p>The push alone delivers ${tex.inline(String.raw`\int_0^4 ${M.CR.k}t\,dt = ${M.J_P}\text{ N}\cdot\text{s}`)}, but the part before <i>t</i><sub>0</sub> only fights static friction, and friction takes its share after. On the graph, the crate's momentum is the area between the push and friction.</p>`,
    cam: cam('crate', 21.5, { az: 2 }), lit: 'kImp', look: {}, scene: 'crate',
    fig: 'Momentum is the area between P and f',
  },
  {
    kicker: '4.2', title: 'Conservation of linear momentum', sub: 'when the outside impulse is zero',
    body: `
      <p class="lede">When two bodies push on each other, the forces are equal and opposite and act for the same time, so their impulses cancel. If nothing outside the pair gives an impulse along some direction, the total momentum along it does not change:</p>
      <div class="eq">${tex(String.raw`\sum m\mathbf v_1 = \sum m\mathbf v_2`)}</div>
      <p>Weight and normal forces on level ground are vertical, so momentum is conserved horizontally. Forces that are small and act only during a brief collision (rolling resistance, here) give a negligible impulse too.</p>
      <p>A ${M.CPL.m1} kg rail car rolling at ${M.CPL.u1} m/s runs into a ${M.CPL.m2} kg car at rest, and they couple:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} ${M.CPL.m1}(${M.CPL.u1}) + 0 = (${M.CPL.m1} + ${M.CPL.m2})\,v \\ v = ${n(M.V_CPL, 3)}\text{ m/s} \end{gathered}`)}</div>
      <p>Momentum is kept, but energy is not: the kinetic energy drops from ${g(M.KE1 / 1000, 1)} kJ to ${g(M.KE2 / 1000, 2)} kJ, and ${g(M.KE_LOST, 0)} J (${g(M.KE_LOST / M.KE1 * 100, 0)}%) goes into the couplers, noise and heat. Work and energy would not even give the answer here, because nobody knows the work of the coupling force; momentum does not need it.</p>`,
    cam: cam('couple', 24, { az: -2, dx: 0.6, dy: -0.4 }), lit: 'uBars', look: {}, scene: 'couple',
    fig: 'The total stays put',
  },
  {
    kicker: '4.3', title: 'Impact', sub: 'the coefficient of restitution',
    body: `
      <p class="lede">In a <b>central impact</b> the two bodies move along the line joining their centers of mass. Momentum is conserved through the impact, but that is one equation for two unknown final speeds. The second comes from how bouncy the contact is.</p>
      <p>The <b>coefficient of restitution</b> compares the speed at which they separate with the speed at which they approached:</p>
      <div class="eq">${tex(String.raw`e = \frac{v'_B - v'_A}{u_A - u_B}`)}</div>
      <p>It depends on the materials and the impact speed, and runs from 1 (perfectly <b>elastic</b>: no energy lost) to 0 (perfectly <b>plastic</b>: they stick together, like the rail cars).</p>
      <p>Ball A, ${M.CI.mA} kg at ${M.CI.uA} m/s, hits ball B, ${M.CI.mB} kg at rest, with e = ${M.CI.e}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.CI.mA}(${M.CI.uA}) + 0 &= ${M.CI.mA}\,v'_A + ${M.CI.mB}\,v'_B \\ v'_B - v'_A &= ${M.CI.e}\,(${M.CI.uA}) = ${M.CI.e * M.CI.uA} \end{aligned}`)}</div>
      <p>so ${tex.inline(String.raw`v'_A = ${g(M.CI_OUT.v1)}`)} and ${tex.inline(String.raw`v'_B = ${g(M.CI_OUT.v2)}\text{ m/s}`)}: A stops dead. The kinetic energy falls from ${g(M.CI_KE[0])} J to ${g(M.CI_KE[1])} J. With e = 1, A would bounce back at ${g(-M.CI_EL.v1)} m/s and B leave at ${g(M.CI_EL.v2)}; with e = 0 both would go on at ${g(M.CI_PL.v1)}. The graph shows every case between.</p>`,
    cam: cam('central', 20, { az: 2, dy: 0.3 }), lit: 'eGraph', look: {}, scene: 'central',
    fig: 'Bounce, set by e',
  },
  {
    kicker: '4.4', title: 'Oblique impact', sub: 'along the line of impact, and across it',
    body: `
      <p class="lede">When the velocities are not along the line joining the centers, split each one into its part along the <b>line of impact</b> <i>n</i> (through both centers at contact) and its part across it, <i>t</i>.</p>
      <ul>
        <li><b>Along n</b>, the impact acts: momentum is conserved for the pair, and the restitution rule holds, just as in a central impact.</li>
        <li><b>Along t</b>, smooth surfaces push only along <i>n</i>, so each body's own momentum, and its velocity, is unchanged.</li>
      </ul>
      <p>Two equal smooth disks: A moves at ${M.OB.u} m/s and strikes B at rest, with the line of impact ${M.OB.deg}° from A's path and e = ${M.OB.e}. A's velocity has ${tex.inline(String.raw`${M.OB.u}\cos ${M.OB.deg}° = ${n(M.UN, 2)}`)} along <i>n</i> and ${tex.inline(String.raw`${M.OB.u}\sin ${M.OB.deg}° = ${n(M.UT, 2)}`)} across it. Along <i>n</i>, with equal masses:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v'_{An} + v'_{Bn} = ${n(M.UN, 2)} \\ v'_{Bn} - v'_{An} = ${M.OB.e}\,(${n(M.UN, 2)}) \\ v'_{An} = ${n(M.VAN, 3)}, \quad v'_{Bn} = ${n(M.VBN, 3)}\text{ m/s} \end{gathered}`)}</div>
      <p>B leaves along <i>n</i> at ${g(M.VB_OB, 2)} m/s. A keeps its ${n(M.UT, 2)} m/s across the line, so it leaves at ${tex.inline(String.raw`\sqrt{${n(M.VAN, 3)}^2 + ${n(M.UT, 2)}^2} = ${n(M.VA_OB, 2)}\text{ m/s}`)}, swung away from B. (With e = 1 the two would leave exactly at right angles, as pool players know.)</p>`,
    cam: cam('oblique', 19, { el: 6 }), lit: 'qComp', look: {}, scene: 'oblique',
    fig: 'Two parts, two rules',
  },
  {
    kicker: '4.5', title: 'Angular momentum', sub: 'the moment of momentum',
    body: `
      <p class="lede">The <b>angular momentum</b> of a particle about a point O is the moment of its linear momentum about O:</p>
      <div class="eq">${tex(String.raw`\mathbf H_O = \mathbf r\times m\mathbf v, \qquad \sum\mathbf M_O = \dot{\mathbf H}_O`)}</div>
      <p>In a plane its size is <i>m v d</i>, with <i>d</i> the perpendicular distance from O to the line of the velocity, in kg·m²/s. Integrated over time, the angular impulse of the moments changes it. So if the forces have <b>no moment about O</b>, H<sub>O</sub> is conserved.</p>
      <p>A ${M.ST.m} kg ball slides in a circle of radius ${M.ST.r1} m at ${M.ST.v1} m/s on a smooth table, held by a string through a hole. The string is then pulled down until the radius is ${M.ST.r2} m. Its pull always points at the hole, so it has no moment about it:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} m r_1 v_1 = m r_2 v_2 \\ v_2 = \frac{${M.ST.r1}\,(${M.ST.v1})}{${M.ST.r2}} = ${g(M.V2_ST)}\text{ m/s} \end{gathered}`)}</div>
      <p>Halving the radius doubles the speed, and the time per lap drops by four. Energy is not conserved: the hand pulling the string does ${tex.inline(String.raw`\tfrac12(${M.ST.m})(${g(M.V2_ST)}^2 - ${M.ST.v1}^2) = ${n(M.W_ST, 2)}\text{ J}`)} of work. Planets keep their angular momentum about the sun the same way, which is Kepler's second law.</p>`,
    cam: cam('string', 15, { el: 8 }), lit: 'sVel', look: {}, scene: 'string',
    fig: 'Pulled in, it speeds up',
  },
  {
    kicker: '4.6', title: 'Variable mass', sub: 'the rocket equation',
    body: `
      <p class="lede">A rocket pushes on its exhaust and the exhaust pushes back. Over a short time d<i>t</i> it throws out mass d<i>m</i> at speed <i>u</i> relative to itself. Momentum of rocket plus exhaust, with no outside force, gives</p>
      <div class="eq">${tex(String.raw`m\,\frac{dv}{dt} = \dot m_e\,u`)}</div>
      <p>where ${tex.inline(String.raw`\dot m_e`)} is the rate at which exhaust leaves. The right side is the <b>thrust</b>: it acts like a force, though nothing outside the rocket supplies it. Since ${tex.inline(String.raw`\dot m_e = -dm/dt`)}, separating and integrating from the full mass <i>m</i><sub>0</sub> to the burnout mass <i>m</i><sub>f</sub>:</p>
      <div class="eq">${tex(String.raw`\Delta v = u\ln\frac{m_0}{m_f}`)}</div>
      <p>With exhaust at ${M.RK.u} m/s and three quarters of the starting mass as fuel (a mass ratio of ${M.RK.ratio}), ${tex.inline(String.raw`\Delta v = ${M.RK.u}\ln ${M.RK.ratio} = ${n(M.DV_RK, 0)}\text{ m/s}`)}, in empty space with no gravity or drag. The logarithm is the hard part of spaceflight: each further <i>u</i> of speed needs the mass ratio multiplied by another <i>e</i> ≈ 2.72, which is why rockets drop their empty stages. A rocket can go faster than its own exhaust: here it passes ${M.RK.u} m/s when ${g((1 - Math.exp(-1)) * 100, 0)}% of the starting mass is gone.</p>`,
    cam: cam('rocket', 20, { el: 3, dy: 0.3 }), lit: 'tCurve', look: {}, scene: 'rocket',
    fig: 'Speed from a logarithm',
  },
];

const P = (scene, s) => M.phase(scene, s);
const bt = s => M.batT(P('open', s));
const ct = s => (P('couple', s) - M.TC) * 3.2;
const it = s => P('central', s) - 0.45;
const it4 = s => P('oblique', s) - 0.42;

export const PLATES = {
  bBat: { text: 'The bat, held still here: it is the ball whose motion the impulse changes.', facts: () => [['contact', `${M.BAT.tau * 1000} ms`]] },
  bBall: { text: `A ${M.BAT.m} kg baseball.`, facts: s => [['v', `${g(M.batV(bt(s)), 1)} m/s`], ['mv', `${g(M.BAT.m * M.batV(bt(s)), 2)} kg·m/s`]] },
  bPulse: { text: 'The force of the bat on the ball against time. The area under it is the impulse.', facts: s => [['F now', `${g(M.batF(bt(s)) / 1000, 1)} kN`], ['area so far', `${g(M.batJ(bt(s)), 2)} N·s`], ['average', `${g(M.F_AVG / 1000, 2)} kN`]] },
  bVel: { text: 'The ball’s velocity, rising by J/m as the area builds.', facts: () => [['Δv', `${M.BAT.u + M.BAT.v} m/s`]] },
  kCrate: { text: `The ${M.CR.m} kg crate on a floor with μ = ${M.CR.mu}.`, facts: s => [['t', `${g(M.crT(P('crate', s)), 2)} s`], ['v', `${g(M.crV(M.crT(P('crate', s))), 2)} m/s`]] },
  kPush: { text: 'The push, growing at 100 N each second.', facts: s => [['P', `${g(M.CR.k * M.crT(P('crate', s)), 0)} N`]] },
  kFric: { text: 'Friction: equal to the push until it reaches μmg, then steady at μmg once the crate slides.', facts: () => [['μmg', `${g(M.F_FR, 2)} N`], ['slides from', `${g(M.T0, 3)} s`]] },
  kImp: { text: 'The area between the push and friction: the net impulse, equal to the crate’s momentum.', facts: s => { const t = M.crT(P('crate', s)); return [['area', `${g(M.CR.m * M.crV(t), 1)} N·s`]]; } },
  uCar1: { text: `A ${M.CPL.m1} kg rail car.`, facts: s => [['v', `${g(ct(s) < 0 ? M.CPL.u1 : M.V_CPL, 3)} m/s`]] },
  uCar2: { text: `A ${M.CPL.m2} kg rail car, at rest until it is hit.`, facts: s => [['v', `${g(ct(s) < 0 ? 0 : M.V_CPL, 3)} m/s`]] },
  uBars: { text: 'Each car’s momentum and the total. The coupling moves momentum from one car to the other and keeps the total.', facts: () => [['total', `${M.CPL.m1 * M.CPL.u1} kg·m/s`]] },
  uKE: { text: 'Kinetic energy before and after: not conserved in a coupling.', facts: () => [['before', `${g(M.KE1, 0)} J`], ['after', `${g(M.KE2, 0)} J`]] },
  eA: { text: `Ball A, ${M.CI.mA} kg.`, facts: s => [['v', `${g(it(s) < 0 ? M.CI.uA : M.CI_OUT.v1, 2)} m/s`]] },
  eB: { text: `Ball B, ${M.CI.mB} kg.`, facts: s => [['v', `${g(it(s) < 0 ? 0 : M.CI_OUT.v2, 2)} m/s`]] },
  eGraph: { text: 'Both speeds after the impact, for every e from 0 (plastic) to 1 (elastic). The dots mark e = 0.5.', facts: () => [['e = 0', `${g(M.CI_PL.v1)}, ${g(M.CI_PL.v2)} m/s`], ['e = 1', `${g(M.CI_EL.v1)}, ${g(M.CI_EL.v2)} m/s`]] },
  qLine: { text: 'The line of impact, n: through both centers at contact. The contact force acts only along it.', facts: () => [['angle to A’s path', `${M.OB.deg}°`]] },
  qA: { text: 'Disk A: its t part is unchanged; its n part drops by the impact.', facts: s => [['speed', `${g(it4(s) < 0 ? M.OB.u : M.VA_OB, 3)} m/s`]] },
  qB: { text: 'Disk B leaves along n: it only ever felt a force along n.', facts: s => [['speed', `${g(it4(s) < 0 ? 0 : M.VB_OB, 3)} m/s`]] },
  qComp: { text: 'A’s velocity, split along and across the line of impact.', facts: s => it4(s) < 0 ? [['n', `${g(M.UN, 2)} m/s`], ['t', `${g(M.UT, 2)} m/s`]] : [['n', `${g(M.VAN, 3)} m/s`], ['t', `${g(M.UT, 2)} m/s`]] },
  sHole: { text: 'The hole, O. The string pulls toward it, so the string has no moment about it.', facts: () => [['H_O', `${g(M.H_ST, 2)} kg·m²/s`]] },
  sBall: { text: `A ${M.ST.m} kg ball sliding on a smooth table.`, facts: s => { const r = M.stR(P('string', s)); return [['r', `${g(r, 3)} m`], ['m r v', `${g(M.H_ST, 2)} kg·m²/s`]]; } },
  sVel: { text: 'The velocity, always across the string here. r v stays fixed, so v grows as r shrinks.', facts: s => { const r = M.stR(P('string', s)); return [['v', `${g(M.H_ST / (M.ST.m * r), 2)} m/s`]]; } },
  sPull: { text: 'The string’s tension, mv²/r toward the hole. It does work as the string is pulled in.', facts: s => { const r = M.stR(P('string', s)), v = M.H_ST / (M.ST.m * r); return [['T', `${g(M.ST.m * v * v / r, 2)} N`]]; } },
  tRocket: { text: `A rocket whose exhaust leaves at ${M.RK.u} m/s relative to it. Three quarters of its starting mass is fuel.`, facts: s => [['mass left', `${g(M.rkM(M.rkF(P('rocket', s))) * 100, 0)}%`]] },
  tThrust: { text: 'Thrust: the rate exhaust leaves times its relative speed.', facts: () => [['u', `${M.RK.u} m/s`]] },
  tCurve: { text: 'Speed against fuel burned: v = u ln(m₀/m). It climbs faster as the rocket gets lighter.', facts: s => [['v', `${g(M.rkV(M.rkF(P('rocket', s))), 0)} m/s`], ['at burnout', `${g(M.DV_RK, 0)} m/s`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/impulse.mjs
