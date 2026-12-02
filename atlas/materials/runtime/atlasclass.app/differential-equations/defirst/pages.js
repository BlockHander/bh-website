// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const row = (name, pts) => `<tr><th>${name}</th>${pts.map(([, y]) => `<td>${y.toFixed(4)}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'First-order equations', sub: 'a rate that depends on where you are',
    body: `
      <p class="lede">A differential equation tells you how a quantity changes, in terms of the quantity itself. Solving it means finding every function that changes that way.</p>
      <p>The figure is a ball falling through air. Gravity speeds it up; air resistance, growing with the speed, slows it down:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = ${M.G} - ${M.KF}\,v`)}</div>
      <p>Each short segment has the slope the equation gives at that point. A ball dropped from rest, or thrown down at ${M.COVER_V0[1]} m/s, speeds up; one thrown at ${M.COVER_V0[2]} or ${M.COVER_V0[3]} m/s slows down. All of them close in on ${M.VT} m/s, and you can see it before solving anything.</p>
      <p>This chapter solves the first-order equations that can be solved by hand (separable, linear and exact), asks when a solution exists and is the only one, and computes the ones that can’t be solved.</p>`,
    cam: cam('cover', 25, { az: 20, el: 10 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: 'Speeds from four starts',
  },
  {
    kicker: '1.1', title: 'Differential equations and their solutions', sub: 'order, linearity and the initial value',
    body: `
      <p class="lede">Newton’s second law turns a sentence about forces into an equation about a rate. The ball has mass ${M.MASS} kg, its weight is <i>mg</i> = ${f(M.MASS * M.G, 0)} N down, and the air pushes back with γ<i>v</i>, where γ = ${M.GAMMA} kg/s:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} m\frac{dv}{dt} &= mg - \gamma v \\ \frac{dv}{dt} &= ${M.G} - ${M.KF}\,v \end{aligned}`)}</div>
      <p>Equations are sorted by a few questions.</p>
      <ul>
        <li><b>Ordinary or partial?</b> One independent variable (here <i>t</i>) makes an ordinary differential equation (ODE). Several, as in the heat equation ${t(String.raw`u_t = u_{xx}`)}, make a partial one (PDE).</li>
        <li><b>Order:</b> the highest derivative that appears. This one is first order; ${t(String.raw`my'' + ky = 0`)} is second order.</li>
        <li><b>Linear?</b> Linear when the unknown and its derivatives appear only to the first power, multiplied by functions of <i>t</i> alone. ${t(String.raw`y' = y^2`)} and ${t(String.raw`y'' + \sin y = 0`)} are nonlinear.</li>
      </ul>
      <p>A <b>solution</b> is a function that makes the equation true on an interval. Check ${t(String.raw`v = ${M.VT}(1 - e^{-${M.KF}t})`)}: its derivative is ${t(String.raw`${f(M.VT * M.KF, 1)}e^{-${M.KF}t}`)}, and ${t(String.raw`${M.G} - ${M.KF}v`)} is the same. An <b>initial condition</b>, here <i>v</i>(0) = 0, picks one solution out of the family. After ${M.T_CHECK} s the ball is at ${f(M.V_CHECK)} m/s.</p>`,
    cam: cam('fall', 27, { az: -4, dx: -1.2 }), lit: 'net', look: {}, scene: 'fall',
    fig: 'm dv/dt = mg − γv',
  },
  {
    kicker: '1.2', title: 'Separable equations', sub: 'every y on one side, every x on the other',
    body: `
      <p class="lede">When the right side is a function of <i>x</i> times a function of <i>y</i>, move all the <i>y</i>’s to one side and integrate both.</p>
      <p>Take ${t(String.raw`\frac{dy}{dx} = -\frac{x}{y}`)}:</p>
      <div class="eq">${tex(String.raw`y\,dy = -x\,dx \;\Rightarrow\; \frac{y^2}{2} = -\frac{x^2}{2} + C \;\Rightarrow\; x^2 + y^2 = r^2`)}</div>
      <p>The answer is <b>implicit</b>: an equation between <i>x</i> and <i>y</i>, not a formula for <i>y</i>. Its curves are circles, and the field shows why: every segment is perpendicular to the line from the origin.</p>
      <p>A solution must be a function, so one circle holds two of them. Through (0, ${M.R_SEP}) the solution is the upper half, ${t(String.raw`y = \sqrt{4 - x^2}`)}, and it lives only on −2 &lt; <i>x</i> &lt; 2. At (±2, 0) the slope −<i>x</i>/<i>y</i> blows up and the solution stops.</p>
      <p>Dividing by a factor of <i>y</i> can lose solutions: in ${t(String.raw`y' = 2xy`)} the constant <i>y</i> = 0 is a solution that ${t(String.raw`\int dy/y`)} skips. Check the zeros of the <i>y</i> factor separately.</p>`,
    cam: cam('sep', 22, { az: 6 }), lit: 'upper', look: {}, scene: 'sep',
    fig: 'dy/dx = −x/y',
  },
  {
    kicker: '1.3', title: 'Linear equations', sub: 'the integrating factor',
    body: `
      <p class="lede">A first-order linear equation can be put as ${t(String.raw`y' + p(t)\,y = g(t)`)}. Multiply it by ${t(String.raw`\mu(t) = e^{\int p\,dt}`)} and the left side becomes the derivative of one product.</p>
      <p>Take ${t(String.raw`y' + \tfrac12 y = \tfrac12 e^{t/3}`)}. Here <i>p</i> = ½, so ${t(String.raw`\mu = e^{t/2}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} e^{t/2}y' + \tfrac12 e^{t/2}y &= \tfrac12 e^{5t/6} \\ \left(e^{t/2}y\right)' &= \tfrac12 e^{5t/6} \\ e^{t/2}y &= \tfrac35 e^{5t/6} + C \\ y &= \tfrac35 e^{t/3} + Ce^{-t/2} \end{aligned}`)}</div>
      <p>The second line is the product rule run backwards; that is the whole trick. One integration then gives every solution, with a single constant <i>C</i>.</p>
      <p>The initial condition <i>y</i>(0) = ${M.LIN_Y0} gives ${t(String.raw`\tfrac35 + C = 1`)}, so <i>C</i> = ${f(M.LIN_C0, 1)}. Whatever <i>C</i> is, ${t(String.raw`Ce^{-t/2}`)} dies away, and every solution closes in on the blue curve ${t(String.raw`\tfrac35 e^{t/3}`)}.</p>`,
    cam: cam('linear', 22, { az: -6 }), lit: 'linLive', look: {}, scene: 'linear',
    fig: 'y′ + y/2 = ½e^(t/3)',
  },
  {
    kicker: '1.4', title: 'Exact equations', sub: 'solutions as level curves',
    body: `
      <p class="lede">Write the equation as ${t(String.raw`M(x, y) + N(x, y)\,y' = 0`)}. If there is a function ψ with ${t(String.raw`\psi_x = M`)} and ${t(String.raw`\psi_y = N`)}, the equation says ${t(String.raw`\tfrac{d}{dx}\psi(x, y(x)) = 0`)}, so the solutions are the level curves ψ = <i>C</i>.</p>
      <p>Such a ψ exists exactly when ${t(String.raw`M_y = N_x`)} (on a rectangle where both are continuous). For</p>
      <div class="eq">${tex(String.raw`(2xy + 3) + (x^2 - 1)\,y' = 0`)}</div>
      <p>${t(String.raw`M_y = 2x`)} and ${t(String.raw`N_x = 2x`)}: exact. Integrate <i>M</i> in <i>x</i>: ${t(String.raw`\psi = x^2y + 3x + h(y)`)}. Then ${t(String.raw`\psi_y = x^2 + h'(y)`)} must be ${t(String.raw`x^2 - 1`)}, so <i>h</i> = −<i>y</i>:</p>
      <div class="eq">${tex(String.raw`x^2y + 3x - y = C \quad\Rightarrow\quad y = \frac{C - 3x}{x^2 - 1}`)}</div>
      <p>Through (2, 1): ψ = 4 + 6 − 1 = ${M.EX_C0}. That solution runs on <i>x</i> &gt; 1 only, since the formula breaks at <i>x</i> = ±1, where <i>N</i> = 0.</p>
      <p>When ${t(String.raw`M_y \ne N_x`)}, an integrating factor of <i>x</i> alone or <i>y</i> alone can sometimes make the equation exact.</p>`,
    cam: cam('exact', 22, { az: 6 }), lit: 'exFamily', look: {}, scene: 'exact',
    fig: 'ψ = x²y + 3x − y',
  },
  {
    kicker: '1.5', title: 'Existence and uniqueness', sub: 'when there is exactly one solution',
    body: `
      <p class="lede">An initial value problem ${t(String.raw`y' = f(t, y),\ y(t_0) = y_0`)} has exactly one solution near ${t('t_0')} if <i>f</i> and ${t(String.raw`\partial f/\partial y`)} are continuous on a rectangle around ${t(String.raw`(t_0, y_0)`)}.</p>
      <p>The theorem promises a solution only on some interval: ${t(String.raw`y' = y^2,\ y(0) = 1`)} has the solution ${t(String.raw`1/(1 - t)`)}, which blows up at <i>t</i> = 1, though ${t('y^2')} is as smooth as can be. For a linear equation the news is better: if <i>p</i> and <i>g</i> are continuous on an interval, the solution exists on all of it.</p>
      <p>When the conditions fail, uniqueness can fail. For</p>
      <div class="eq">${tex(String.raw`y' = 3y^{2/3}, \qquad y(0) = 0`)}</div>
      <p>${t(String.raw`\partial f/\partial y = 2y^{-1/3}`)} is undefined at <i>y</i> = 0. Both <i>y</i> = 0 and <i>y</i> = <i>t</i>³ solve it: ${t(String.raw`(t^3)' = 3t^2 = 3(t^3)^{2/3}`)}. So does every curve that rests at 0 until some <i>t</i> = <i>a</i> and then follows ${t(String.raw`(t - a)^3`)}: infinitely many solutions through one point.</p>
      <p>Uniqueness has a picture: where it holds, two solution curves can never cross or touch.</p>`,
    cam: cam('unique', 22, { az: -6 }), lit: 'uniLive', look: {}, scene: 'unique',
    fig: 'Infinitely many solutions through (0, 0)',
  },
  {
    kicker: '1.6', title: 'Numerical methods', sub: 'Euler, improved Euler and Runge–Kutta',
    body: `
      <p class="lede">Most equations have no formula for their solution. A numerical method steps along it instead, in steps of size <i>h</i>.</p>
      <p><b>Euler</b> follows the slope at the start of each step: ${t(String.raw`y_{n+1} = y_n + h\,f(t_n, y_n)`)}. <b>Improved Euler</b> (Heun) also takes the slope where Euler would land and averages the two. <b>RK4</b> averages four slopes, weighted 1, 2, 2, 1.</p>
      <p>On ${t(String.raw`y' = y,\ y(0) = 1`)}, each step multiplies <i>y</i> by a fixed factor, which matches the first terms of ${t(String.raw`e^h = 1 + h + \tfrac{h^2}{2} + \tfrac{h^3}{6} + \tfrac{h^4}{24} + \cdots`)}. Four steps of <i>h</i> = ${M.NUM_H} reach <i>t</i> = 1:</p>
      <table class="data">
        <tr><th><i>t</i></th>${M.EULER.map(([x]) => `<td>${x}</td>`).join('')}</tr>
        ${row('Euler', M.EULER)}${row('Improved', M.HEUN)}${row('RK4', M.RK)}
      </table>
      <p>The true value is <i>e</i> ≈ ${f(M.EXACT_1, 5)}. The errors are ${f(M.ERR.euler, 4)}, ${f(M.ERR.heun, 4)} and ${f(M.ERR.rk4, 6)}. Halving <i>h</i> roughly halves Euler’s error (order 1), quarters Heun’s (order 2) and cuts RK4’s by about 16 (order 4).</p>`,
    cam: cam('numeric', 22, { az: 6 }), lit: 'euler', look: {}, scene: 'numeric',
    fig: 'Three methods, h = 0.25',
  },
];

const ff = (x, n = 2) => f(x, n);
const fallAt = s => { const t = M.fallT(M.clk(s, 'fall')); return { t, v: M.fall(t) }; };
export const PLATES = {
  coverField: { text: `At each point (t, v) a segment of slope ${M.G} − ${M.KF}v. Below ${M.VT} m/s they climb, above it they fall, and on the line itself they are flat.`,
    facts: () => [['equation', `dv/dt = ${M.G} − ${M.KF}v`], ['flat where', `v = ${M.VT}`]] },
  coverSols: { text: 'Four starting speeds, each solution following the segments. They never cross, and all approach the same speed.',
    facts: s => { const t = M.fallT(M.clk(s, 'cover')); return [['t', `${ff(t, 1)} s`], ...M.COVER_V0.map(v0 => [`from ${v0} m/s`, `${ff(M.fall(t, v0), 1)} m/s`])]; } },
  coverTerminal: { text: `The constant solution v = ${M.VT}: there dv/dt = 0, so a ball falling at exactly this speed keeps it.`,
    facts: () => [['terminal speed', `${M.VT} m/s`], ['= mg/γ', `${f(M.MASS * M.G, 0)}/${M.GAMMA}`]] },
  ball: { text: `A ${M.MASS} kg ball. The air pushes back in proportion to its speed, γv with γ = ${M.GAMMA} kg/s.`,
    facts: s => [['speed', `${ff(fallAt(s).v, 1)} m/s`]] },
  weight: { text: 'Gravity pulls with mg, the same at every speed.', facts: () => [['mg', `${f(M.MASS * M.G, 0)} N`]] },
  drag: { text: 'Air resistance, γv, points up and grows as the ball speeds up.', facts: s => [['γv', `${ff(M.GAMMA * fallAt(s).v, 1)} N`]] },
  net: { text: 'What is left over, mg − γv, accelerates the ball. It shrinks toward zero as drag catches up with weight.',
    facts: s => { const { v } = fallAt(s); return [['net force', `${ff(M.MASS * M.G - M.GAMMA * v, 1)} N`], ['dv/dt', `${ff(M.fallRate(v))} m/s²`]]; } },
  speed: { text: `The solution from rest: v = ${M.VT}(1 − e^(−${M.KF}t)).`, facts: s => { const { t, v } = fallAt(s); return [['t', `${ff(t, 1)} s`], ['v', `${ff(v, 1)} m/s`]]; } },
  tangent: { text: 'The slope of the speed curve is the acceleration, and the equation gives it from the speed alone.',
    facts: s => [['dv/dt', `${ff(M.fallRate(fallAt(s).v))} m/s²`]] },
  limit: { text: `Weight and drag balance when γv = mg, at v = ${M.VT} m/s.`, facts: () => [['v', `${M.VT} m/s`]] },
  sepField: { text: 'Each segment of −x/y is perpendicular to the line from the origin to its point: the field already draws circles.',
    facts: () => [['equation', 'dy/dx = −x/y'], ['undefined on', 'y = 0']] },
  circles: { text: 'The implicit solutions x² + y² = r², for r = 1, 2, 3. Each circle carries two solutions, its upper and lower halves.',
    facts: () => [['r', M.RADII.join(', ')]] },
  upper: { text: 'The solution through (0, 2): the upper half of the circle of radius 2, defined for −2 < x < 2.',
    facts: s => { const x = M.sepX(M.clk(s, 'sep')); return [['x', ff(x)], ['y', ff(M.sepUpper(x))]]; } },
  sepTangent: { text: 'The equation’s slope, −x/y, at the moving point. It matches the circle’s tangent.',
    facts: s => { const x = M.sepX(M.clk(s, 'sep')), y = M.sepUpper(x); return [['−x/y', ff(M.SEP(x, y))]]; } },
  sepEnds: { text: 'At (±2, 0) the tangent is vertical and −x/y is undefined. The solution can’t be continued past them as a function.',
    facts: () => [['ends', '(−2, 0), (2, 0)']] },
  linField: { text: 'The field of y′ = ½e^(t/3) − y/2.', facts: () => [['p(t)', '½'], ['g(t)', '½e^(t/3)']] },
  linFamily: { text: 'The general solution for C = ±1, ±2, ±3. The term Ce^(−t/2) halves every 2 ln 2 ≈ 1.39 units of t.',
    facts: () => [['C', '±1, ±2, ±3']] },
  linPart: { text: 'C = 0: the particular solution (3/5)e^(t/3), the long-run behavior of every solution.', facts: () => [['at t = 6', ff(M.linPart(6), 3)]] },
  linLive: { text: 'One member of the family. Where it starts, y(0) = 3/5 + C.',
    facts: s => { const C = M.linC(M.clk(s, 'linear')); return [['C', ff(C)], ['y(0)', ff(0.6 + C)]]; } },
  exField: { text: 'The field of −(2xy + 3)/(x² − 1), vertical along x = ±1 where N = 0.', facts: () => [['M', '2xy + 3'], ['N', 'x² − 1']] },
  exFamily: { text: 'Level curves of ψ = x²y + 3x − y for C = −6, −3, 0, 3, 6. For C = ±3 one of the breaks cancels: at C = 3, y = −3/(x + 1).',
    facts: () => [['M_y', '2x'], ['N_x', '2x']] },
  exAsym: { text: 'Where x² − 1 = 0 the equation can’t be solved for y′. Solutions live between these lines.', facts: () => [['x', '−1, 1']] },
  exPoint: { text: `The solution through (2, 1) is the level curve ψ = ${M.EX_C0}, on x > 1.`, facts: () => [['ψ(2, 1)', `${M.EX_C0}`], ['y', '(9 − 3x)/(x² − 1)']] },
  exLive: { text: 'One level curve, with C running through its values.', facts: s => [['C', ff(M.exC(M.clk(s, 'exact')))]] },
  uniField: { text: 'The field of y′ = 3y^(2/3). Flat along y = 0, steeper and steeper above it.', facts: () => [['∂f/∂y', '2y^(−1/3)'], ['at y = 0', 'undefined']] },
  uniZero: { text: 'The constant solution y = 0. It satisfies the equation and the initial condition.', facts: () => [['y′', '0'], ['3y^(2/3)', '0']] },
  uniFamily: { text: 'Solutions that rest at 0 until t = a, then follow (t − a)³, for a = 0, 0.75, 1.5. They join y = 0 smoothly: slope 0 at t = a.',
    facts: () => [['a', M.UNI_A.join(', ')]] },
  uniLive: { text: 'Another one, for a moving a. Every one passes through (0, 0), so the initial value problem has infinitely many solutions.',
    facts: s => [['a', ff(M.uniA(M.clk(s, 'unique')))]] },
  numExact: { text: 'The true solution of y′ = y, y(0) = 1.', facts: () => [['y(1) = e', ff(M.EXACT_1, 6)]] },
  euler: { text: 'Euler: one slope per step, from its start. On y′ = y each step multiplies y by 1 + h = 1.25. It falls behind because e^t curves up.',
    facts: () => [['y(1)', ff(M.EULER[4][1], 5)], ['error', ff(M.ERR.euler, 5)]] },
  heun: { text: 'Improved Euler: the average of the slopes at the start and at Euler’s landing point. Each step multiplies by 1 + h + h²/2.',
    facts: () => [['y(1)', ff(M.HEUN[4][1], 5)], ['error', ff(M.ERR.heun, 5)]] },
  rk4: { text: 'RK4: four slopes per step, weighted 1, 2, 2, 1. Each step multiplies by 1 + h + h²/2 + h³/6 + h⁴/24, almost e^h.',
    facts: () => [['y(1)', ff(M.RK[4][1], 6)], ['error', ff(M.ERR.rk4, 7)]] },
};
