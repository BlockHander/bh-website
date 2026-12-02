// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'The Laplace transform', sub: 'turning calculus into algebra',
    body: `
      <p class="lede">The Laplace transform turns a function of time <i>t</i> into a function of a new variable <i>s</i>. Derivatives become multiplication by <i>s</i>, so a differential equation becomes an algebra problem.</p>
      <div class="eq">${tex(String.raw`F(s) = \mathcal{L}\{f\}(s) = \int_0^\infty e^{-st} f(t)\,dt`)}</div>
      <p>The upper sheet shows ${t(String.raw`e^{-st}f(t)`)} for ${t(String.raw`f(t) = e^{t/2}`)}; its red area is one number. Change <i>s</i> and the area changes: the lower sheet records each area as a height. That curve is the transform.</p>
      <p>The transform shines where the last chapter struggled: forcing that switches on and off (5.3), sudden blows (5.4), and the response to any input at all (5.5).</p>`,
    cam: pair('defT', 'defS', 23, 12), lit: 'area', look: {}, scene: 'def',
    fig: 'An area for each s',
  },
  {
    kicker: '5.1', title: 'Definition and table', sub: 'transforms of the usual functions',
    body: `
      <p class="lede">For ${t(String.raw`f(t) = e^{at}`)} the integral is ${t(String.raw`\int_0^\infty e^{-(s - a)t}\,dt`)}, which is finite only when <i>s</i> &gt; <i>a</i>:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{e^{at}\} = \frac{1}{s - a}, \qquad s > a`)}</div>
      <p>With <i>a</i> = ½ and <i>s</i> = ${M.S_EX}, the red area is ${t(String.raw`1/1.5`)} = ${f(M.F_EX, 4)}. As <i>s</i> drops toward ½ the integrand decays more slowly, the area grows, and at ½ it becomes infinite: the dashed line.</p>
      <table class="data">
        <tr><th><i>f</i>(<i>t</i>)</th><td>1</td><td>${t('t^n')}</td><td>${t('e^{at}')}</td><td>${t(String.raw`\sin bt`)}</td><td>${t(String.raw`\cos bt`)}</td></tr>
        <tr><th><i>F</i>(<i>s</i>)</th><td>${t(String.raw`\frac1s`)}</td><td>${t(String.raw`\frac{n!}{s^{n+1}}`)}</td><td>${t(String.raw`\frac{1}{s - a}`)}</td><td>${t(String.raw`\frac{b}{s^2 + b^2}`)}</td><td>${t(String.raw`\frac{s}{s^2 + b^2}`)}</td></tr>
      </table>
      <p>The transform is linear, and multiplying by ${t('e^{at}')} shifts it: ${t(String.raw`\mathcal{L}\{e^{at}f\} = F(s - a)`)}. Integrating by parts gives the rule that makes it useful:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{y'\} = sY - y(0), \qquad \mathcal{L}\{y''\} = s^2Y - sy(0) - y'(0)`)}</div>
      <p>The integral exists whenever <i>f</i> is piecewise continuous and grows no faster than some ${t(String.raw`Ce^{at}`)}.</p>`,
    cam: pair('defT', 'defS', 22), lit: 'transform', look: {}, scene: 'def',
    fig: 'L{e^(t/2)} = 1/(s − ½)',
  },
  {
    kicker: '5.2', title: 'Solving initial value problems', sub: 'transform, solve, invert',
    body: `
      <p class="lede">Transform the equation, initial conditions included, solve for <i>Y</i>(<i>s</i>), then read <i>y</i>(<i>t</i>) back from the table.</p>
      <p>For ${t(String.raw`y'' - y' - 2y = 0,\ y(0) = 1,\ y'(0) = 0`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} (s^2Y - s) - (sY - 1) - 2Y &= 0 \\ (s^2 - s - 2)\,Y &= s - 1 \\ Y &= \frac{s - 1}{(s - 2)(s + 1)} = \frac{1/3}{s - 2} + \frac{2/3}{s + 1} \end{aligned}`)}</div>
      <p>Each piece is in the table, so</p>
      <div class="eq">${tex(String.raw`y = \tfrac13 e^{2t} + \tfrac23 e^{-t}`)}</div>
      <p>The initial conditions went in at the start, so no constants are left to fit. The roots of ${t(String.raw`s^2 - s - 2`)}, the <b>poles</b> of <i>Y</i>, are the roots of the characteristic equation: each pole <i>p</i> gives a term ${t('e^{pt}')}. The pole at 2 makes the solution grow; by <i>t</i> = 2 it is ${f(M.yivp(2))}, almost all from the blue term.</p>`,
    cam: cam('ivp', 22, { az: -5 }), lit: 'ivpNow', look: {}, scene: 'ivp',
    fig: 'y = ⅓e^(2t) + ⅔e^(−t)',
  },
  {
    kicker: '5.3', title: 'Step functions', sub: 'forcing that switches on and off',
    body: `
      <p class="lede">The unit step ${t('u_c(t)')} is 0 before <i>t</i> = <i>c</i> and 1 after. A pulse that is on from 1 to 4 is ${t(String.raw`u_1(t) - u_4(t)`)}.</p>
      <p>Delaying a function by <i>c</i> multiplies its transform by ${t('e^{-cs}')}:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{u_c(t)\,f(t - c)\} = e^{-cs}F(s), \qquad \mathcal{L}\{u_c\} = \frac{e^{-cs}}{s}`)}</div>
      <p>For ${t(String.raw`y' + y = u_1(t) - u_4(t),\ y(0) = 0`)}:</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-s} - e^{-4s}}{s(s + 1)}, \qquad \frac{1}{s(s + 1)} = \frac1s - \frac{1}{s + 1}`)}</div>
      <p>and ${t(String.raw`\tfrac1s - \tfrac{1}{s+1}`)} is the transform of ${t(String.raw`1 - e^{-t}`)}. Shifting it by 1 and by 4:</p>
      <div class="eq">${tex(String.raw`y = u_1(t)\left(1 - e^{-(t-1)}\right) - u_4(t)\left(1 - e^{-(t-4)}\right)`)}</div>
      <p>The response climbs toward 1 while the forcing is on, reaching ${f(M.ystep(M.OFF), 3)} at <i>t</i> = 4, then decays. One formula covers all three stretches of time.</p>`,
    cam: cam('step', 21, { az: 5 }), lit: 'stepNow', look: {}, scene: 'step',
    fig: 'y′ + y = u₁(t) − u₄(t)',
  },
  {
    kicker: '5.4', title: 'Impulses', sub: 'the delta function',
    body: `
      <p class="lede">A hammer blow delivers a finite impulse in almost no time. The idealized blow at <i>t</i> = <i>c</i> is the <b>delta function</b> δ(<i>t</i> − <i>c</i>): zero everywhere except at <i>c</i>, with total area 1.</p>
      <p>It is the limit of ever taller, narrower pulses of area 1, and its transform is the limit of theirs:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{\delta(t - c)\} = e^{-cs}`)}</div>
      <p>A mass with ${t(String.raw`y'' + 2y' + 2y = \delta(t - \pi)`)}, at rest, is struck at <i>t</i> = π:</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-\pi s}}{(s + 1)^2 + 1} \quad\Rightarrow\quad y = u_\pi(t)\,e^{-(t - \pi)}\sin(t - \pi)`)}</div>
      <p>Nothing happens until the blow. Then the mass leaves rest with velocity 1, the size of the impulse, and swings and settles. It rises highest at <i>t</i> = π + π/4, to ${t(String.raw`e^{-\pi/4}/\sqrt2`)} ≈ ${f(M.IMP_PEAK, 3)}.</p>`,
    cam: cam('impulse', 22, { az: 8, dx: -1.6, dy: 0.8 }), lit: 'delta', look: {}, scene: 'impulse',
    fig: 'A blow at t = π',
  },
  {
    kicker: '5.5', title: 'Convolution', sub: 'the response to any input',
    body: `
      <p class="lede">The transform of a product is not the product of transforms, but the transform of a <b>convolution</b> is:</p>
      <div class="eq">${tex(String.raw`(h * g)(t) = \int_0^t h(t - \tau)\,g(\tau)\,d\tau, \qquad \mathcal{L}\{h * g\} = H(s)\,G(s)`)}</div>
      <p>For ${t(String.raw`y'' + 2y' + 2y = g(t)`)} from rest, ${t(String.raw`Y = H(s)G(s)`)} with the <b>transfer function</b> ${t(String.raw`H = \frac{1}{s^2 + 2s + 2}`)}. Its inverse ${t(String.raw`h(t) = e^{-t}\sin t`)} is the impulse response of 5.4, and</p>
      <div class="eq">${tex(String.raw`y(t) = \int_0^t e^{-(t - \tau)}\sin(t - \tau)\;g(\tau)\,d\tau`)}</div>
      <p>Read it as a sum of blows: the input at each earlier time τ is a small impulse ${t(String.raw`g(\tau)\,d\tau`)}, and its effect at time <i>t</i> is ${t(String.raw`h(t - \tau)`)} times it.</p>
      <p>The upper sheet slides the flipped response ${t(String.raw`h(t - \tau)`)} along the pulse ${t(String.raw`g = u_1 - u_4`)}; the red area of their product is <i>y</i>(<i>t</i>), plotted below. One <i>h</i> gives the response to every input.</p>`,
    cam: pair('convTau', 'convY', 23, -6), lit: 'product', look: {}, scene: 'conv',
    fig: 'y = h ∗ g',
  },
];

const ff = (x, n = 2) => f(x, n);
const sAt = s => M.defS(M.clk(s, 'def'));
export const PLATES = {
  integrand: { text: 'e^(−st) times f(t) = e^(t/2): together e^(−(s − ½)t), decaying when s > ½.', facts: s => [['s', ff(sAt(s))], ['decay rate', ff(sAt(s) - M.A1)]] },
  area: { text: 'The area under it from 0 to ∞. Its value is F(s).', facts: s => [['area', ff(M.Fdef(sAt(s)), 4)]] },
  transform: { text: 'F(s) = 1/(s − ½): each point is one area from the sheet above.', facts: () => [['F(2)', ff(M.F_EX, 4)]] },
  pole: { text: 'At s = ½ the integrand stops decaying and the area is infinite. The transform exists only for s > ½.', facts: () => [['s', '½']] },
  sNow: { text: 'The current s, and the area as a height.', facts: s => [['s', ff(sAt(s))], ['F(s)', ff(M.Fdef(sAt(s)), 4)]] },
  ivpA: { text: 'The term from the pole s = 2: coefficient 1/3, growing.', facts: () => [['at t = 2', ff(Math.exp(4) / 3, 3)]] },
  ivpB: { text: 'The term from the pole s = −1: coefficient 2/3, decaying.', facts: () => [['at t = 2', ff(2 / 3 * Math.exp(-2), 4)]] },
  ivpSol: { text: 'Their sum, the solution: y(0) = 1/3 + 2/3 = 1, y′(0) = 2/3 − 2/3 = 0.', facts: () => [['y(2)', ff(M.yivp(2), 3)]] },
  ivpNow: { text: 'The decaying term (gray) and the growing one (blue) stacked at the moving t.',
    facts: s => { const t = M.grow(M.clk(s, 'ivp'), M.IVP_T); return [['t', ff(t)], ['⅔e^(−t)', ff(2 / 3 * Math.exp(-t), 3)], ['⅓e^(2t)', ff(Math.exp(2 * t) / 3, 3)]]; } },
  pulse: { text: 'The forcing: 1 from t = 1 to t = 4, 0 otherwise.', facts: () => [['on', '1'], ['off', '4']] },
  stepSol: { text: 'The whole solution, in one formula.', facts: () => [['y(4)', ff(M.ystep(4), 4)], ['y(10)', ff(M.ystep(10), 4)]] },
  stepNow: { text: 'The response as time runs: it starts only when the forcing does.', facts: s => { const t = M.grow(M.clk(s, 'step'), M.STEP_T); return [['t', ff(t)], ['y', ff(M.ystep(t), 3)]]; } },
  kicked: { text: 'A mass with y″ + 2y′ + 2y = δ(t − π), at rest.', facts: s => [['y', ff(M.yimp(M.grow(M.clk(s, 'impulse'), M.IMP_T)), 3)]] },
  delta: { text: 'The impulse at t = π, drawn as an arrow because it has no height, only area: 1.', facts: () => [['at', 't = π'], ['area', '1']] },
  impSol: { text: 'The response: zero, then e^(−(t−π)) sin(t − π).', facts: () => [['peak at', `t = ${ff(M.IMP_PEAK_T, 3)}`], ['peak', ff(M.IMP_PEAK, 3)]] },
  input: { text: 'The input pulse g.', facts: () => [['g', 'u₁(τ) − u₄(τ)']] },
  flipped: { text: 'h(t − τ): the impulse response turned round, its start at τ = t.', facts: s => [['t', ff(M.convT(M.clk(s, 'conv')))]] },
  product: { text: 'h(t − τ)g(τ). Its area, ∫₀ᵗ h(t − τ)g(τ) dτ, is the response at time t.', facts: s => [['area', ff(M.conv(M.convT(M.clk(s, 'conv'))), 4)]] },
  convSol: { text: 'y = h ∗ g for every t: the response to the pulse.', facts: () => [['highest at', `t ≈ ${ff(M.CONV_MAX[0], 2)}`], ['highest', ff(M.CONV_MAX[1], 3)]] },
  convNow: { text: 'The current t and its area, as a height.', facts: s => { const t = M.convT(M.clk(s, 'conv')); return [['t', ff(t)], ['y', ff(M.conv(t), 4)]]; } },
};
