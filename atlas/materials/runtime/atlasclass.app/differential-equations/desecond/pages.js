// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const [U, C, O] = M.DAMP;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Second-order linear equations', sub: 'springs and the characteristic equation',
    body: `
      <p class="lede">A mass on a spring obeys an equation with a second derivative: acceleration depends on position and velocity. Second-order linear equations with constant coefficients describe springs, circuits, pendulums swinging a little, and buildings in an earthquake.</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>They can all be solved the same way: guess ${t('y = e^{rt}')}, and the equation turns into a quadratic for <i>r</i>. Its roots, real, complex or repeated, decide whether the mass creeps back to rest or swings past it.</p>
      <p>The red block hangs on a spring with <i>m</i> = ${M.MS} kg, <i>k</i> = ${M.KS} N/m and a little damping, <i>c</i> = ${M.CS} N·s/m. Pulled up 1 m and let go, it draws its own position against time on the paper beside it.</p>`,
    cam: cam('spring', 27, { az: 14, el: 6, dx: -2.2, dy: 1.2 }), lit: 'trace', look: { forces: 0 }, scene: 'spring',
    fig: 'A damped spring drawing y(t)',
  },
  {
    kicker: '3.1', title: 'The spring–mass equation', sub: 'Newton’s law with two forces',
    body: `
      <p class="lede">Measure <i>y</i> from the rest position. Two forces act besides the balanced ones.</p>
      <ul>
        <li>The <b>spring</b> pulls back in proportion to the stretch: −<i>ky</i> (Hooke’s law). Blue arrow.</li>
        <li>The <b>damper</b> (air, friction, a dashpot) resists the motion: −<i>cy</i>′. Gray arrow.</li>
      </ul>
      <p>Newton’s second law, <i>my</i>″ = −<i>ky</i> − <i>cy</i>′, rearranges to</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>It is <b>linear</b> (<i>y</i> and its derivatives appear to the first power) and <b>homogeneous</b> (the right side is 0). It needs two initial conditions, the starting position and the starting velocity: here <i>y</i>(0) = 1, <i>y</i>′(0) = 0.</p>
      <p>With no damping the mass would swing at ${t(String.raw`\omega_0 = \sqrt{k/m} = ${Math.sqrt(M.KS / M.MS)}`)} rad/s, a period of ${t(String.raw`2\pi/\omega_0 = \pi`)} ≈ ${f(Math.PI)} s. The damping here slows the swing slightly, to ${f(M.SPRING.w, 3)} rad/s, and shrinks it by ${t('e^{-t/4}')}.</p>`,
    cam: cam('spring', 17, { az: 6, el: 4, dx: -4.2, dy: 1.6 }), lit: 'springForce', look: { forces: 1 }, scene: 'spring',
    fig: 'my″ + cy′ + ky = 0',
  },
  {
    kicker: '3.2', title: 'The characteristic equation', sub: 'two real roots',
    body: `
      <p class="lede">Try ${t('y = e^{rt}')} in ${t(String.raw`ay'' + by' + cy = 0`)}. Each derivative brings down an <i>r</i>, and ${t('e^{rt}')} is never zero, so</p>
      <div class="eq">${tex(String.raw`ar^2 + br + c = 0`)}</div>
      <p>For ${t(String.raw`y'' + 5y' + 6y = 0`)} that is ${t(String.raw`(r + 2)(r + 3) = 0`)}: <i>r</i> = −2 and −3. Both exponentials are solutions, and so is every combination:</p>
      <div class="eq">${tex(String.raw`y = c_1e^{-2t} + c_2e^{-3t}`)}</div>
      <p>Fit the initial conditions: ${t(String.raw`c_1 + c_2 = 1`)} and ${t(String.raw`-2c_1 - 3c_2 = 0`)} give ${t(String.raw`c_1 = ${M.REAL.A},\ c_2 = ${M.REAL.B}`)}.</p>
      <p>The figure stacks the two terms at each moment: blue ${t('3e^{-2t}')} plus gray ${t('-2e^{-3t}')} is the red solution. The faster term dies first, so for large <i>t</i>, ${t(String.raw`y \approx 3e^{-2t}`)}: the root nearest zero sets how slowly the solution settles.</p>`,
    cam: cam('real', 23), lit: 'realNow', look: {}, scene: 'real',
    fig: 'y = 3e^(−2t) − 2e^(−3t)',
  },
  {
    kicker: '3.3', title: 'Complex roots', sub: 'decay times oscillation',
    body: `
      <p class="lede">For ${t(String.raw`y'' + 2y' + 5y = 0`)}, the characteristic equation ${t(String.raw`r^2 + 2r + 5 = 0`)} has roots ${t(String.raw`r = -1 \pm 2i`)}.</p>
      <p>Euler’s formula ${t(String.raw`e^{i\theta} = \cos\theta + i\sin\theta`)} turns ${t(String.raw`e^{(-1 + 2i)t}`)} into ${t(String.raw`e^{-t}(\cos 2t + i\sin 2t)`)}, and its real and imaginary parts are each real solutions. For roots ${t(String.raw`\lambda \pm i\mu`)}:</p>
      <div class="eq">${tex(String.raw`y = e^{\lambda t}\left(c_1\cos\mu t + c_2\sin\mu t\right)`)}</div>
      <p>From <i>y</i>(0) = 1 and <i>y</i>′(0) = 0: ${t('c_1 = 1')} and ${t(String.raw`-c_1 + 2c_2 = 0`)}, so ${t(String.raw`c_2 = \tfrac12`)}.</p>
      <p>The real part λ = −1 sets the <b>envelope</b> (blue), ${t(String.raw`\pm\tfrac{\sqrt5}{2}e^{-t}`)}, that the swings shrink inside. The imaginary part μ = 2 sets the <b>quasi-frequency</b>: the solution touches the envelope every ${t(String.raw`2\pi/\mu = \pi`)}.</p>`,
    cam: cam('complex', 23, { az: 5 }), lit: 'cpxNow', look: {}, scene: 'complex',
    fig: 'r = −1 ± 2i',
  },
  {
    kicker: '3.4', title: 'Repeated roots', sub: 'the second solution gets a factor of t',
    body: `
      <p class="lede">For ${t(String.raw`y'' + 4y' + 4y = 0`)}, ${t(String.raw`r^2 + 4r + 4 = (r + 2)^2`)}: one root, <i>r</i> = −2, twice. It gives only one exponential, ${t('e^{-2t}')}, and a second-order equation needs two independent solutions.</p>
      <p>The second is ${t('te^{-2t}')}. Check it: with ${t('y = te^{-2t}')},</p>
      <div class="eq">${tex(String.raw`\begin{aligned} y' &= (1 - 2t)e^{-2t} \\ y'' &= (-4 + 4t)e^{-2t} \\ y'' + 4y' + 4y &= (-4 + 4t + 4 - 8t + 4t)\,e^{-2t} = 0 \end{aligned}`)}</div>
      <p>(The method that finds it, <b>reduction of order</b>, tries ${t(String.raw`y = v(t)e^{-2t}`)} and finds ${t(String.raw`v'' = 0`)}.) So</p>
      <div class="eq">${tex(String.raw`y = (c_1 + c_2t)e^{-2t}`)}</div>
      <p>With <i>y</i>(0) = 1, <i>y</i>′(0) = 0, ${t(String.raw`y = (1 + 2t)e^{-2t}`)}. The red curves all start at 1 with different slopes; the factor <i>t</i> lets a solution rise or cross zero once, but never oscillate.</p>`,
    cam: cam('repeated', 23, { az: -5 }), lit: 'repLive', look: {}, scene: 'repeated',
    fig: 'r = −2, twice',
  },
  {
    kicker: '3.5', title: 'Superposition and the Wronskian', sub: 'two solutions make all of them',
    body: `
      <p class="lede">If ${t('y_1')} and ${t('y_2')} solve a linear homogeneous equation, so does ${t(String.raw`c_1y_1 + c_2y_2`)}: the <b>principle of superposition</b>.</p>
      <p>They give every solution, a <b>fundamental set</b>, exactly when their <b>Wronskian</b> is not zero:</p>
      <div class="eq">${tex(String.raw`W[y_1, y_2] = y_1y_2' - y_1'y_2 \neq 0`)}</div>
      <p>That is the condition for solving ${t(String.raw`c_1y_1(t_0) + c_2y_2(t_0) = y_0`)}, ${t(String.raw`c_1y_1'(t_0) + c_2y_2'(t_0) = y_0'`)} for any initial values. By Abel’s theorem, <i>W</i> is either never zero or always zero on an interval.</p>
      <p>For ${t(String.raw`y'' + 4y = 0`)}, ${t(String.raw`W[\cos 2t, \sin 2t] = 2\cos^2 2t + 2\sin^2 2t = ${M.WRONSK}`)}. Every solution is ${t(String.raw`c_1\cos 2t + c_2\sin 2t`)}, and it is one wave:</p>
      <div class="eq">${tex(String.raw`c_1\cos 2t + c_2\sin 2t = R\cos(2t - \delta), \quad R = \sqrt{c_1^2 + c_2^2}`)}</div>
      <p>For example ${t(String.raw`3\cos 2t + 4\sin 2t = 5\cos(2t - \delta)`)}, with ${t(String.raw`\tan\delta = \tfrac43`)}, δ ≈ ${f(M.EX5_D, 3)}. In the figure (${t('c_1')}, ${t('c_2')}) circles round an ellipse; the red wave keeps its frequency, and only its height <i>R</i> and shift δ change.</p>`,
    cam: cam('basis', 23), lit: 'combo', look: {}, scene: 'basis',
    fig: 'c₁ cos 2t + c₂ sin 2t',
  },
  {
    kicker: '3.6', title: 'Damping', sub: 'under, critical and over',
    body: `
      <p class="lede">For ${t(String.raw`my'' + cy' + ky = 0`)} the roots are ${t(String.raw`r = \frac{-c \pm \sqrt{c^2 - 4mk}}{2m}`)}, and the sign of ${t(String.raw`c^2 - 4mk`)} sorts the motion.</p>
      <p>Three masses, each <i>m</i> = 1 and <i>k</i> = 4, are pulled up 1 and let go. Critical damping is ${t(String.raw`c = 2\sqrt{mk} = ${M.C_CRIT}`)}.</p>
      <table class="data">
        <tr><th><i>c</i></th><th>roots</th><th>motion</th></tr>
        <tr><td>${U.c}</td><td>${f(U.roots[0][0], 1)} ± ${f(U.w, 3)}<i>i</i></td><td>underdamped: overshoots, oscillates</td></tr>
        <tr><td>${C.c}</td><td>${f(C.roots[0][0], 0)}, twice</td><td>critically damped</td></tr>
        <tr><td>${O.c}</td><td>${f(O.roots[0][0], 3)}, ${f(O.roots[1][0], 3)}</td><td>overdamped: no overshoot, slow</td></tr>
      </table>
      <p>Critical damping returns fastest without overshooting. More damping is slower, not faster: the overdamped mass is held back by its root nearest zero, ${t(String.raw`-3 + \sqrt5`)} ≈ ${f(O.roots[0][0], 3)}, against −2 for the critical one. That is why car shock absorbers are tuned near critical.</p>`,
    cam: cam('damping', 31, { az: 8, dx: -2.6, dy: 0.8 }), lit: 'critical', look: {}, scene: 'damping',
    fig: 'Under, critical and over',
  },
];

const ff = (x, n = 2) => f(x, n);
const ts = s => M.grow(M.clk(s, 'spring'), M.SPRING_T);
export const PLATES = {
  mass: { text: `A ${M.MS} kg mass on a spring of stiffness ${M.KS} N/m, with light damping. Up is positive; 0 is where it hangs at rest.`,
    facts: s => [['y', `${ff(M.SPRING.y(ts(s)))} m`], ['y′', `${ff(M.SPRING.dy(ts(s)))} m/s`]] },
  trace: { text: 'Its position against time: an oscillation that shrinks.', facts: s => [['t', `${ff(ts(s), 1)} s`], ['y', ff(M.SPRING.y(ts(s)))]] },
  springForce: { text: 'Hooke’s law: the spring pushes back toward rest with −ky, larger the farther the mass is from rest.', facts: s => [['−ky', `${ff(-M.KS * M.SPRING.y(ts(s)))} N`]] },
  damperForce: { text: 'Damping opposes the velocity with −cy′: zero at the top and bottom of each swing, largest passing through rest.', facts: s => [['−cy′', `${ff(-M.CS * M.SPRING.dy(ts(s)))} N`]] },
  realA: { text: 'The term from r = −2. It decays by a factor e every half unit of time.', facts: () => [['c₁', `${M.REAL.A}`]] },
  realB: { text: 'The term from r = −3: negative, and gone faster.', facts: () => [['c₂', `${M.REAL.B}`]] },
  realSum: { text: 'Their sum, the solution with y(0) = 1 and y′(0) = 0. It starts flat, because 3(−2) + (−2)(−3) = 0.', facts: () => [['y(1)', ff(M.REAL.y(1), 4)]] },
  realNow: { text: 'At the moving time: the blue bar is 3e^(−2t), the gray bar −2e^(−3t) on top of it, and the red dot their sum.',
    facts: s => { const t = M.grow(M.clk(s, 'real'), M.REAL_T); return [['t', ff(t)], ['3e^(−2t)', ff(3 * Math.exp(-2 * t), 3)], ['−2e^(−3t)', ff(-2 * Math.exp(-3 * t), 3)], ['y', ff(M.REAL.y(t), 3)]]; } },
  envelope: { text: '±(√5/2)e^(−t), set by the real part of the roots. The solution stays between them.', facts: () => [['√5/2', ff(M.CPX_AMP, 4)]] },
  cpxSol: { text: 'The whole solution e^(−t)(cos 2t + ½ sin 2t).', facts: () => [['λ', '−1'], ['μ', '2']] },
  cpxNow: { text: 'The solution, drawn as time runs.', facts: s => { const t = M.grow(M.clk(s, 'complex'), M.CPX_T); return [['t', ff(t)], ['y', ff(M.CPX.y(t), 3)]]; } },
  period: { text: 'Where the solution touches the envelope, π apart: the quasi-period 2π/μ.', facts: () => [['2π/μ', ff(Math.PI, 4)]] },
  repBasis: { text: 'The two basis solutions for the repeated root −2.', facts: () => [['W[e^(−2t), te^(−2t)]', 'e^(−4t)']] },
  repSol: { text: 'The solution with y(0) = 1, y′(0) = 0.', facts: () => [['c₁', '1'], ['c₂', '2']] },
  repLive: { text: 'Solutions starting at 1 with slope b − 2. A large enough b makes the mass rise before it settles; a negative one makes it cross 0 once.',
    facts: s => { const b = M.repB(M.clk(s, 'repeated')); return [['b', ff(b)], ['y′(0)', ff(b - 2)]]; } },
  cos: { text: 'cos 2t solves y″ + 4y = 0: its second derivative is −4 cos 2t.', facts: () => [['y₁(0)', '1'], ['y₁′(0)', '0']] },
  sin: { text: 'sin 2t solves it too, and is not a multiple of cos 2t.', facts: () => [['y₂(0)', '0'], ['y₂′(0)', '2']] },
  combo: { text: 'c₁ cos 2t + c₂ sin 2t for the moving c₁ and c₂: always a wave of period π.',
    facts: s => { const [a, b] = M.basis(M.clk(s, 'basis')); return [['c₁', ff(a)], ['c₂', ff(b)], ['R', ff(Math.hypot(a, b))]]; } },
  amplitude: { text: 'The lines ±R, R = √(c₁² + c₂²): the wave’s height.', facts: s => [['R', ff(Math.hypot(...M.basis(M.clk(s, 'basis'))))]] },
  under: { text: `c = ${U.c}: c² = 1 < 16. It overshoots and oscillates at ${ff(U.w, 3)} rad/s inside e^(−t/2).`, facts: s => [['y', ff(U.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  critical: { text: `c = ${C.c}: c² = 16 = 4mk. It returns as fast as it can without overshooting: y = (1 + 2t)e^(−2t).`, facts: s => [['y', ff(C.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  over: { text: `c = ${O.c}: c² = 36 > 16. Two real roots; the slower one, ${ff(O.roots[0][0], 3)}, makes it creep back.`, facts: s => [['y', ff(O.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
};
