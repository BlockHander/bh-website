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
    kicker: 'Chapter 3', title: 'Work and energy', sub: 'what a force does over a distance',
    body: `
      <p class="lede">ΣF = <i>ma</i> gives the acceleration at an instant. Often the question is only how fast something will be going once it gets somewhere: at the bottom of a hill, at the end of a spring's push. Integrating Newton's law along the path answers that directly, with no time in it.</p>
      <p>Write the tangential part of the law as ${tex.inline(String.raw`F_t = m v\,dv/ds`)} and integrate from position 1 to position 2:</p>
      <div class="eq">${tex(String.raw`\int_{s_1}^{s_2} F_t\,ds = \tfrac12 m v_2^2 - \tfrac12 m v_1^2`)}</div>
      <p>The left side is the <b>work</b> done by the forces; the right side is the change in <b>kinetic energy</b> ${tex.inline(String.raw`T = \tfrac12 mv^2`)}. Both are scalars, measured in joules (1 J = 1 N·m), so there are no directions to resolve.</p>
      <p>The ${M.PEN.m} kg pendulum, ${M.PEN.L} m long, is let go from ${M.PEN.deg}°. Gravity does ${g(M.PEN_E, 2)} J of work on the way down, so at the bottom ${tex.inline(String.raw`v = \sqrt{2(${n(M.PEN_E, 2)})/${M.PEN.m}} = ${n(M.PEN_V, 2)}\text{ m/s}`)}, whatever the shape of the arc. Then it gives that work back on the way up. The bars show the energy moving between kinetic and potential while their total stays put.</p>`,
    cam: cam('open', 19, { az: -4, el: 5, dx: -0.2 }), lit: 'oBars', look: {}, scene: 'open',
    fig: 'T and V trading places',
  },
  {
    kicker: '3.1', title: 'The work of a force', sub: 'force times distance, along the motion',
    body: `
      <p class="lede">A force <b>F</b> does work ${tex.inline(String.raw`U = \int \mathbf F\cdot d\mathbf r`)} as its point of application moves. Only the part of the force along the motion counts: a force at right angles to the motion, like a normal force on a body sliding over a surface, does none.</p>
      <ul>
        <li><b>A constant force</b> at angle θ to a straight motion Δ<i>s</i>: ${tex.inline(String.raw`U = F\cos\theta\,\Delta s`)}. A ${M.CF.F} N pull at ${M.CF.deg}° over ${M.CF.d} m does ${g(M.U_CF, 1)} J.</li>
        <li><b>A weight</b>: ${tex.inline(String.raw`U = -W\,\Delta y`)}, negative going up, positive coming down, whatever the path.</li>
        <li><b>A spring</b> of stiffness <i>k</i>, with stretch <i>s</i> from its free length: ${tex.inline(String.raw`U = -\tfrac12 k(s_2^2 - s_1^2)`)} on the body attached to it.</li>
        <li><b>Kinetic friction</b>: ${tex.inline(String.raw`U = -\mu_k N\,\Delta s`)}, always negative, and it depends on the length of the path.</li>
      </ul>
      <p>On a graph of force against position, the work is the area under the curve. A spring's force <i>ks</i> is a straight line, so the work between two stretches is a trapezoid. Pulling a block from ${M.SPR.s1} m to ${M.SPR.s2} m against a ${M.SPR.k} N/m spring, the spring does</p>
      <div class="eq">${tex(String.raw`U = -\tfrac12(${M.SPR.k})(${M.SPR.s2}^2 - ${M.SPR.s1}^2) = ${n(M.U_SPR, 2)}\text{ J}`)}</div>
      <p>on the block. It is negative because the spring pulls back while the block moves out; letting it back, the spring does +${g(-M.U_SPR)} J. The work is not ½<i>k</i>(Δ<i>s</i>)², which would give only ${g(0.5 * M.SPR.k * (M.SPR.s2 - M.SPR.s1) ** 2)} J: the spring was already stretched.</p>`,
    cam: cam('work', 20, { az: 3, dy: 0.4 }), lit: 'wArea', look: {}, scene: 'work',
    fig: 'Work is the area under F',
  },
  {
    kicker: '3.2', title: 'The principle of work and energy', sub: 'T₁ + ΣU₁₋₂ = T₂',
    body: `
      <p class="lede">Adding up the work of every force on a particle gives its change in kinetic energy:</p>
      <div class="eq">${tex(String.raw`T_1 + \sum U_{1\to2} = T_2`)}</div>
      <p>Draw the free-body diagram, decide which forces do work, add their work along the path, and the speed falls out. Forces that do no work (the normal force here, a pin's reaction) never enter.</p>
      <p>The ramp of Chapter 2 again: a ${M.RAMP.m} kg crate let go on a ${M.RAMP.deg}° slope with μ<sub>k</sub> = ${M.RAMP.mu}, after ${M.RAMP.d} m.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} U_W &= mg\sin\theta\,d = ${n(M.U_W, 2)}\text{ J} \\ U_f &= -\mu_k mg\cos\theta\,d = ${n(M.U_F, 2)}\text{ J} \\ T_2 &= ${n(M.U_W, 2)} - ${n(-M.U_F, 2)} = ${n(M.T_END, 2)}\text{ J} \end{aligned}`)}</div>
      <p>so ${tex.inline(String.raw`v_2 = \sqrt{2T_2/m} = ${n(M.V_END, 2)}\text{ m/s}`)}, the same answer ΣF = <i>ma</i> gave, without finding the acceleration or the time. The bars tally it as the crate slides: the weight's work (positive), friction's (negative, shown as its size) and the kinetic energy they leave.</p>
      <p>The principle applies to a system of particles too, if the work of the internal forces is counted. For bodies joined by a taut inextensible cord, those internal works cancel in pairs.</p>`,
    cam: cam('ramp', 19.5, { az: -3, dx: -0.3 }), lit: 'rBars', look: {}, scene: 'ramp',
    fig: 'The work tally',
  },
  {
    kicker: '3.3', title: 'Power and efficiency', sub: 'how fast work is done',
    body: `
      <p class="lede"><b>Power</b> is the rate of doing work. For a force on a moving particle,</p>
      <div class="eq">${tex(String.raw`P = \frac{dU}{dt} = \mathbf F\cdot\mathbf v`)}</div>
      <p>measured in watts (1 W = 1 J/s). A machine is rated by the power it can deliver, not by the work: the same lift done slowly needs a smaller motor.</p>
      <p>A hoist raises ${M.HOIST.m} kg at a steady ${M.HOIST.v} m/s. At constant speed the cable tension equals the weight, so the power delivered to the load is</p>
      <div class="eq">${tex(String.raw`\begin{gathered} P_{\text{out}} = Tv = mgv \\ = (${M.HOIST.m})(${M.G})(${M.HOIST.v}) = ${n(M.P_OUT, 0)}\text{ W} \end{gathered}`)}</div>
      <p>No machine delivers all it takes in; friction and electrical losses turn some into heat. The <b>efficiency</b> is ${tex.inline(String.raw`\varepsilon = P_{\text{out}}/P_{\text{in}}`)}. For a motor ${g(M.HOIST.eff * 100)}% efficient, ${tex.inline(String.raw`P_{\text{in}} = ${n(M.P_OUT, 0)}/${M.HOIST.eff} = ${n(M.P_IN / 1000, 2)}\text{ kW}`)}, and ${g((M.P_IN - M.P_OUT) / 1000, 2)} kW is lost.</p>
      <p>The same formula sizes a car's engine: at ${M.CAR.v} m/s against ${M.CAR.F} N of drag and rolling resistance, cruising takes ${tex.inline(String.raw`Fv = ${n(M.P_CAR / 1000, 0)}\text{ kW}`)} at the wheels, about 20 horsepower. Since drag grows as <i>v</i>², the power to cruise grows as <i>v</i>³.</p>`,
    cam: cam('hoist', 19.5, { az: 3, dx: -0.6 }), lit: 'hBars', look: {}, scene: 'hoist',
    fig: 'Power in, power out',
  },
  {
    kicker: '3.4', title: 'Conservative forces', sub: 'work that depends only on the ends',
    body: `
      <p class="lede">The work of gravity between two points is −<i>W</i>Δ<i>y</i> whatever path is taken; so is the work of a spring, −½<i>k</i>(<i>s</i>₂² − <i>s</i>₁²). Forces like these are <b>conservative</b>, and each has a <b>potential energy</b> <i>V</i>, so that its work is ${tex.inline(String.raw`U_{1\to2} = V_1 - V_2`)}:</p>
      <div class="eq">${tex(String.raw`V_g = Wy \qquad V_e = \tfrac12 ks^2`)}</div>
      <p>The force is the slope of the potential, pointing downhill: ${tex.inline(String.raw`\mathbf F = -\nabla V`)}. Friction and drag are not conservative: their work depends on how far the body goes, and it always takes energy out.</p>
      <p>Two frictionless tracks join A, ${M.DROP.h} m up, to B, ${M.DROP.w} m across at the bottom. Gravity does the same work on either, so a ball arrives at B with the same speed either way:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_B = \sqrt{2gh} \\ = \sqrt{2(${M.G})(${M.DROP.h})} = ${n(M.V_DROP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>But not at the same time. The straight track takes ${g(M.LINE.T, 2)} s; the curved one, which drops steeply first and gets up speed early, takes ${g(M.CYC.T, 2)} s. Its shape is a cycloid, the fastest path between two points (the brachistochrone). Energy gives the speed; only the equations of motion give the time.</p>`,
    cam: cam('paths', 16.5, { az: -4 }), lit: 'cSpeed', look: {}, scene: 'paths',
    fig: 'Same drop, same speed, different times',
  },
  {
    kicker: '3.5', title: 'Conservation of energy', sub: 'T₁ + V₁ = T₂ + V₂',
    body: `
      <p class="lede">When every force that does work is conservative, its work can be moved to the other side as potential energy, and what is left is a conservation law:</p>
      <div class="eq">${tex(String.raw`T_1 + V_1 = T_2 + V_2`)}</div>
      <p>A launcher spring, <i>k</i> = ${M.LAU.k} N/m, is squeezed ${M.LAU.x} m against a ${M.LAU.m} kg block and released onto a smooth track that curves upward. Everything starts as spring energy:</p>
      <div class="eq">${tex(String.raw`V_e = \tfrac12(${M.LAU.k})(${M.LAU.x})^2 = ${n(M.LAU_E, 1)}\text{ J}`)}</div>
      <p>It leaves the spring at ${tex.inline(String.raw`\sqrt{2(${n(M.LAU_E)})/${M.LAU.m}} = ${n(M.LAU_V0, 2)}\text{ m/s}`)}. At ${M.LAU_Y} m up the track, ${g(M.LAU.m * M.G * M.LAU_Y, 2)} J is gravitational, so</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \tfrac12(${M.LAU.m})v^2 = ${n(M.LAU_E)} - ${n(M.LAU.m * M.G * M.LAU_Y, 3)} \\ \Rightarrow\ v = ${n(M.LAU_VY, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>It climbs until all ${g(M.LAU_E)} J is gravitational, at ${tex.inline(String.raw`h = ${n(M.LAU_E)}/(${M.LAU.m} \cdot ${M.G}) = ${n(M.LAU_H, 2)}\text{ m}`)}, then slides back and squeezes the spring as far as it started. The track's shape changes how long the trip takes, but not how high the block gets.</p>
      <p>With friction, write it as ${tex.inline(String.raw`T_1 + V_1 + U_{\text{nc}} = T_2 + V_2`)}, where the nonconservative work <i>U</i><sub>nc</sub> is negative: the energy that becomes heat.</p>`,
    cam: cam('launch', 21, { az: 3, dx: 0.8 }), lit: 'lBars', look: {}, scene: 'launch',
    fig: 'Spring, gravity, motion: one total',
  },
  {
    kicker: '3.6', title: 'Energy and forces together: the loop', sub: 'how high to start',
    body: `
      <p class="lede">Energy gives the speed at each point; the normal-direction equation then gives the force the track must supply. Together they answer a classic question: from what height must a ball start to get round a loop?</p>
      <p>At the top of a loop of radius <i>R</i>, the track pushes down with <i>N</i> and gravity pulls down with <i>mg</i>; together they must supply <i>mv</i>²/<i>R</i>. The track can only push, so <i>N</i> ≥ 0, and the slowest the ball can go is</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg = \frac{mv_{\text{top}}^2}{R} \\ \Rightarrow\ v_{\text{top}} = \sqrt{gR} = ${n(M.V_TOP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>for <i>R</i> = ${M.LOOP.R} m. Energy from release (rest, height <i>h</i>) to the top (height 2<i>R</i>):</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mgh = mg(2R) + \tfrac12 m(gR) \\ \Rightarrow\ h = 2.5R = ${n(M.H_MIN)}\text{ m} \end{gathered}`)}</div>
      <p>Any lower and the ball leaves the track before the top. At the bottom it is doing ${g(M.V_BOT, 2)} m/s, and the track must push up with</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N = mg + \frac{mv^2}{R} \\ = mg + 5mg = 6mg \end{gathered}`)}</div>
      <p>six times the ball's weight, for any loop and any ball. (A real ball also rolls, and some of its energy goes into spinning; Chapter 6 puts that back.)</p>`,
    cam: cam('loop', 22, { az: -2, dx: -0.4 }), lit: 'pNormal', look: {}, scene: 'loop',
    fig: 'Just around the loop',
  },
];

const P = (scene, s) => M.phase(scene, s);
const pen = s => M.penTh(P('open', s));
export const PLATES = {
  oPend: { text: `A ${M.PEN.m} kg bob on a ${M.PEN.L} m string, swinging from ${M.PEN.deg}°.`, facts: s => [['angle', `${g(pen(s) * 180 / Math.PI, 1)}°`], ['height', `${g(M.PEN.L * (1 - Math.cos(pen(s))), 2)} m`]] },
  oVel: { text: 'The bob’s velocity, along its arc.', facts: s => [['v', `${g(Math.sqrt(2 * Math.max(M.penT(pen(s)), 0) / M.PEN.m), 2)} m/s`]] },
  oBars: { text: 'Kinetic energy T, potential energy V (zero at the bottom), and their sum.', facts: s => [['T', `${g(M.penT(pen(s)), 2)} J`], ['V', `${g(M.penV(pen(s)), 2)} J`], ['T + V', `${g(M.PEN_E, 2)} J`]] },
  wSpring: { text: `A spring of stiffness ${M.SPR.k} N/m. Its force is ks, back toward its free length.`, facts: s => [['s', `${g(M.sprS(P('work', s)), 3)} m`], ['F', `${g(M.SPR.k * M.sprS(P('work', s)), 1)} N`]] },
  wBlock: { text: 'The block, pulled out and let back on a smooth floor.', facts: () => [] },
  wLine: { text: 'Force against stretch: F = ks.', facts: () => [['slope', `${M.SPR.k} N/m`]] },
  wArea: { text: 'The area under the line from s₁ to the present stretch: the work done against the spring so far.', facts: s => { const sv = Math.max(M.sprS(P('work', s)), M.SPR.s1); return [['area', `${g(0.5 * M.SPR.k * (sv * sv - M.SPR.s1 ** 2), 2)} J`]]; } },
  rCrate: { text: 'The crate, its weight, the normal force (no work) and friction.', facts: s => [['s', `${g(M.rampS(P('ramp', s)), 2)} m`]] },
  rBars: { text: 'Work by the weight (+), work by friction (−, drawn by its size), and the kinetic energy they leave.', facts: s => { const sd = M.rampS(P('ramp', s)), uw = M.U_W * sd / M.RAMP.d, uf = M.U_F * sd / M.RAMP.d; return [['U_W', `${g(uw, 1)} J`], ['U_f', `${g(uf, 1)} J`], ['T', `${g(uw + uf, 1)} J`]]; } },
  hMotor: { text: 'The motor turns a drum that winds the cable in.', facts: () => [['P_in', `${g(M.P_IN / 1000, 2)} kW`], ['ε', `${M.HOIST.eff}`]] },
  hCrate: { text: `${M.HOIST.m} kg rising at constant speed: tension equals weight.`, facts: () => [['T', `${g(M.HOIST.m * M.G, 0)} N`], ['v', `${M.HOIST.v} m/s`]] },
  hBars: { text: 'Power in, power to the load, and the difference lost as heat.', facts: () => [['P_out', `${g(M.P_OUT / 1000, 2)} kW`], ['lost', `${g((M.P_IN - M.P_OUT) / 1000, 3)} kW`]] },
  cLine: { text: 'A straight frictionless track from A to B.', facts: () => [['time', `${g(M.LINE.T, 3)} s`]] },
  cCurve: { text: 'A cycloid from A to B: steep first, so it gains speed sooner.', facts: () => [['time', `${g(M.CYC.T, 3)} s`]] },
  cSpeed: { text: `A ${M.DROP.h} m drop gives √(2gh) at the bottom on any frictionless track.`, facts: () => [['v_B', `${g(M.V_DROP, 2)} m/s`]] },
  lTrack: { text: 'A smooth track: flat, then curving up as y = (x − 2.5)²/2.5.', facts: () => [['top reached', `${g(M.LAU_H, 2)} m`]] },
  lSpring: { text: `A ${M.LAU.k} N/m spring, squeezed ${M.LAU.x} m.`, facts: () => [['stored', `${g(M.LAU_E)} J`]] },
  lBlock: { text: `The ${M.LAU.m} kg block.`, facts: s => { const [x, y] = M.lauPos(P('launch', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.lauV([x, y]), 2)} m/s`]]; } },
  lBars: { text: 'Spring energy, gravitational energy and kinetic energy. They always add to the same 40 J.', facts: s => { const [x, y] = M.lauPos(P('launch', s)), Ve = 0.5 * M.LAU.k * Math.max(-x, 0) ** 2, Vg = M.LAU.m * M.G * y; return [['V_e', `${g(Ve, 1)} J`], ['V_g', `${g(Vg, 1)} J`], ['T', `${g(Math.max(M.LAU_E - Ve - Vg, 0), 1)} J`]]; } },
  pTrack: { text: `A ramp into a loop of radius ${M.LOOP.R} m.`, facts: () => [['least start height', `${M.H_MIN} m`]] },
  pBall: { text: 'A ball released from rest at exactly 2.5R.', facts: s => { const [, y] = M.loopPos(P('loop', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.loopV([0, y]), 2)} m/s`]]; } },
  pNormal: { text: 'On the loop: the track’s push and the weight. At the top the push is zero; at the bottom it is 6mg.', facts: () => [['v at top', `${g(M.V_TOP, 2)} m/s`], ['N at bottom', `${g(M.N_BOT, 1)} N (for 1 kg)`]] },
  pBars: { text: 'Gravitational and kinetic energy along the way.', facts: () => [['total', `${g(M.LOOP.m * M.G * M.H_MIN, 2)} J`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/workenergy.mjs
