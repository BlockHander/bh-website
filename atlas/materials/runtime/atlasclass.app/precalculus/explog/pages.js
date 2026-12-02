// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => (x < 0 ? '−' : '') + +Math.abs(x).toFixed(n);     // trailing zeros dropped
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const tr = (head, xs, fn) => `<tr><th>${head}</th>${xs.map(x => `<td>${fn(x)}</td>`).join('')}</tr>`;

const [k2, k5] = M.SEQ_K, [j1, j4] = M.GEO_K;
const ln = Math.log, L = M.LIN6, X = M.EXP6;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Exponential and logarithmic functions', sub: 'growth by multiplying',
    body: `
      <p class="lede">Some quantities grow by adding the same amount over each step. Others grow by <b>multiplying</b> by the same factor. The second kind starts slowly and then outruns every line.</p>
      <p>The blue curve is ${tex.inline('y = 2^x')}: each step of 1 to the right doubles the height, from ${g(M.exp2(-2))} at <i>x</i> = −2 to ${M.exp2(3)} at <i>x</i> = 3. The red curve undoes it. ${tex.inline(String.raw`y = \log_2 x`)} asks which power of 2 gives <i>x</i>, so it turns ${M.exp2(3)} back into 3.</p>
      <div class="eq">${tex(String.raw`2^3 = 8 \iff \log_2 8 = 3`)}</div>
      <p>The two curves are mirror images across the dashed line ${tex.inline('y = x')}: the point (<i>x</i>, 2<sup><i>x</i></sup>) on one is (2<sup><i>x</i></sup>, <i>x</i>) on the other.</p>
      <p>This chapter goes from sequences to exponential functions and their models, then through composition and inverses to logarithms, the equations they solve, and the semi-log plots that turn exponential data into a straight line. It is Unit 2 of AP Precalculus.</p>`,
    cam: cam('open', 17, { az: -10, el: 5, dx: 0.4 }), lit: 'openPair', look: {}, scene: 'open',
    fig: '2ˣ and log₂ x, mirrored',
  },
  {
    kicker: '2.1', title: 'Arithmetic and geometric sequences', sub: 'adding, or multiplying',
    body: `
      <p class="lede">A <b>sequence</b> is a function whose inputs are whole numbers <i>n</i>. In an <b>arithmetic</b> sequence each term adds the same <b>common difference</b> <i>d</i>; in a <b>geometric</b> sequence each term multiplies by the same <b>common ratio</b> <i>r</i>.</p>
      <div class="eq">${tex(String.raw`a_n = a_0 + dn \qquad\qquad g_n = g_0\, r^n`)}</div>
      <p>The blue dots are ${tex.inline(`a_n = ${M.A0} + ${M.D}n`)} and the red dots ${tex.inline(`g_n = ${M.G0}(${M.R})^n`)}. Both start at ${M.A0}. The arithmetic one climbs by ${M.D} every step; the geometric one climbs by more each time, and by <i>n</i> = ${M.NSEQ} it is ahead.</p>
      <table class="data">
        ${tr('<i>n</i>', [...Array(M.NSEQ + 1).keys()], n => n)}
        ${tr('<i>a<sub>n</sub></i>', [...Array(M.NSEQ + 1).keys()], n => M.arith(n))}
        ${tr('<i>g<sub>n</sub></i>', [...Array(M.NSEQ + 1).keys()], n => g(M.geom(n), 2))}
      </table>
      <p>Any known term can serve as the starting point: ${tex.inline('a_n = a_k + d(n - k)')} and ${tex.inline('g_n = g_k\\, r^{\\,n-k}')}. <b>Example.</b> If ${tex.inline(`a_${k2} = ${M.arith(k2)}`)} and ${tex.inline(`a_${k5} = ${M.arith(k5)}`)}, the difference is ${tex.inline(String.raw`d = \frac{${M.arith(k5)} - ${M.arith(k2)}}{${k5} - ${k2}} = ${M.D}`)}. If ${tex.inline(`g_${j1} = ${M.geom(j1)}`)} and ${tex.inline(`g_${j4} = ${g(M.geom(j4))}`)}, then ${tex.inline(`r^${j4 - j1} = ${g(M.geom(j4) / M.geom(j1))}`)}, so <i>r</i> = ${M.R}.</p>
      <p>The same two patterns, for every real input instead of whole steps, are linear and exponential functions.</p>`,
    cam: cam('seq', 14.5, { az: -8 }), lit: 'seqStep', look: {}, scene: 'seq',
    fig: 'Add 3, or multiply by 1.5',
  },
  {
    kicker: '2.2', title: 'Linear and exponential change', sub: 'equal steps in, equal differences or equal ratios out',
    body: `
      <p class="lede">Over input intervals of equal length, a <b>linear</b> function changes by equal <b>differences</b>; an <b>exponential</b> function changes by equal <b>ratios</b>. Linear change is additive, exponential change multiplicative.</p>
      <p>Slide the window [<i>x</i>, <i>x</i> + ${M.DX}] along both curves. On ${tex.inline(`f(x) = ${M.A0} + ${M.D}x`)} the rise is always ${M.D}. On ${tex.inline(`g(x) = ${M.G0}(${M.R})^x`)} the rise grows, but the ratio of the two heights is always ${M.R}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} f(x + 1) - f(x) = ${M.D} \\ \frac{g(x + 1)}{g(x)} = ${M.R} \end{gathered}`)}</div>
      <p>The forms say the same thing. ${tex.inline('f(x) = b + mx')} starts at <i>b</i> and adds <i>m</i> per unit; ${tex.inline('g(x) = a r^x')} starts at <i>a</i> and multiplies by <i>r</i> per unit. Arithmetic sequences are linear functions on the whole numbers, and geometric sequences exponential ones.</p>
      <p>Over an interval of length 2 the linear function adds ${2 * M.D}, twice ${M.D}, while the exponential multiplies by ${tex.inline(`${M.R}^2 = ${g(M.R ** 2)}`)}. Given two points, a linear model is ${tex.inline('f(x) = y_i + m(x - x_i)')} and an exponential one ${tex.inline('g(x) = y_i\\, r^{\\,x - x_i}')}.</p>`,
    cam: cam('lin', 14.5, { az: 8 }), lit: 'linWin', look: {}, scene: 'lin',
    fig: 'A difference of 3, a ratio of 1.5',
  },
  {
    kicker: '2.3', title: 'Exponential functions', sub: 'a·bˣ, and what b decides',
    body: `
      <p class="lede">An <b>exponential function</b> has the form ${tex.inline('f(x) = a b^x')} with initial value <i>a</i> ≠ 0 and base <i>b</i> &gt; 0, <i>b</i> ≠ 1. Its graph passes through (0, <i>a</i>).</p>
      <p>The red curve is ${tex.inline('y = b^x')} as <i>b</i> sweeps from 2 down through 1 to ${tex.inline(String.raw`\tfrac{1}{2}`)} and back. For <i>a</i> &gt; 0:</p>
      <ul class="rules">
        <li><i>b</i> &gt; 1: <b>exponential growth</b>, always increasing; ${tex.inline(String.raw`f(x) \to \infty`)} as ${tex.inline(String.raw`x \to \infty`)} and ${tex.inline(String.raw`f(x) \to 0`)} as ${tex.inline(String.raw`x \to -\infty`)}.</li>
        <li>0 &lt; <i>b</i> &lt; 1: <b>exponential decay</b>, always decreasing; the end behavior reverses.</li>
        <li>Domain: all real numbers. Range: <i>y</i> &gt; 0. The line <i>y</i> = 0 is a horizontal asymptote.</li>
        <li>Always concave up, with no extrema and no inflection points.</li>
      </ul>
      <p>At <i>b</i> = 1 the curve is the flat line <i>y</i> = 1, which is why 1 is ruled out as a base. If <i>a</i> &lt; 0 the graph flips below the axis and its concavity reverses.</p>
      <p><b>Example.</b> ${tex.inline(`f(x) = ${M.EX3.a}\\left(\\tfrac{1}{2}\\right)^x`)} starts at ${M.EX3.a} and halves with each unit: ${tex.inline(`f(${M.EX3.x}) = ${M.EX3.a} \\cdot \\tfrac{1}{4} = ${g(M.EX3.a * M.EX3.b ** M.EX3.x)}`)}. As <i>x</i> grows it approaches 0 but never reaches it.</p>`,
    cam: cam('exp', 14, { az: -8 }), lit: 'expLive', look: {}, scene: 'exp',
    fig: 'bˣ as b passes through 1',
  },
  {
    kicker: '2.4', title: 'Manipulating exponentials', sub: 'a shift is a stretch',
    body: `
      <p class="lede">The laws of exponents rewrite an exponential function in equivalent forms, and each form shows something different about the graph.</p>
      <table class="data">
        <tr><th>product</th><td>${tex.inline('b^m b^n = b^{m+n}')}</td></tr>
        <tr><th>power</th><td>${tex.inline('(b^m)^n = b^{mn}')}</td></tr>
        <tr><th>negative exponent</th><td>${tex.inline(String.raw`b^{-n} = \dfrac{1}{b^n}`)}</td></tr>
        <tr><th>rational exponent</th><td>${tex.inline(String.raw`b^{1/k} = \sqrt[k]{b}`)}</td></tr>
      </table>
      <p>By the product law, ${tex.inline('2^{x+k} = 2^k \\cdot 2^x')}. So moving ${tex.inline('y = 2^x')} left by <i>k</i> (blue) gives exactly the same curve as stretching it vertically by ${tex.inline('2^k')} (red). The figure sweeps <i>k</i> from 0 to 2: the point (${M.X4}, ${2 ** M.X4}) slides left to (${M.X4} − <i>k</i>, ${2 ** M.X4}) and rises to (${M.X4}, ${tex.inline('2^{1+k}')}), and both land on the red curve.</p>
      <div class="eq">${tex(String.raw`2^{x+${M.SHIFT4}} = 2^${M.SHIFT4} \cdot 2^x = ${2 ** M.SHIFT4} \cdot 2^x`)}</div>
      <p>A horizontal translation of an exponential is always a vertical dilation. The other laws give more: ${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^x = 2^{-x}`)} is a reflection of ${tex.inline('2^x')} in the <i>y</i>-axis, and ${tex.inline('8^{x/3} = (8^{1/3})^x = 2^x')}. Every exponential can be written with any positive base other than 1, including the natural base <i>e</i> ≈ ${f(Math.E, 4)}.</p>`,
    cam: cam('shift', 14, { az: 8 }), lit: 'shiftMoves', look: {}, scene: 'shift',
    fig: 'Left by k, or up by a factor 2ᵏ',
  },
  {
    kicker: '2.5', title: 'Exponential models', sub: 'a constant percent change',
    body: `
      <p class="lede">An exponential model fits a quantity that changes by the same <b>proportion</b> over equal times: a population, an investment, a radioactive sample.</p>
      <p>Carbon-14 has a <b>half-life</b> of ${M.HALF.toLocaleString('en-US')} years: every ${M.HALF.toLocaleString('en-US')} years, half of what is left decays. With <i>t</i> in years, the percent left is</p>
      <div class="eq">${tex(String.raw`C(t) = ${M.C0}\left(\tfrac{1}{2}\right)^{t/${M.HALF}}`)}</div>
      <p>Per-unit rewriting gives the yearly factor: ${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^{1/${M.HALF}} \approx ${f(0.5 ** (1 / M.HALF), 6)}`)}. A sample with ${M.LEFT5}% left is about ${Math.round(M.AGE5).toLocaleString('en-US')} years old, between one and two half-lives (2.13 shows how to solve for <i>t</i>).</p>
      <p>Other forms come from the context:</p>
      <ul class="rules">
        <li><b>Percent rate</b> <i>r</i>: ${tex.inline('f(t) = a(1 + r)^t')} (growth) or ${tex.inline('a(1 - r)^t')} (decay).</li>
        <li><b>Compounding</b> <i>n</i> times a year: $${M.P5.toLocaleString('en-US')} at ${M.RATE5 * 100}% monthly for ${M.YRS5} years is ${tex.inline(String.raw`${M.P5}\left(1 + \tfrac{${M.RATE5}}{${M.NPER5}}\right)^{${M.NPER5 * M.YRS5}} \approx ${f(M.MONTHLY5)}`)}; compounded continuously, ${tex.inline(String.raw`${M.P5}e^{${M.RATE5}(${M.YRS5})} \approx ${f(M.CONT5)}`)}.</li>
        <li><b>Two points</b> fix a model ${tex.inline('y = y_i\\, b^{\\,x - x_i}')}. A hypothetical town of ${M.TWO5[0][1].toLocaleString('en-US')} that reaches ${M.TWO5[1][1].toLocaleString('en-US')} in ${M.TWO5[1][0]} years has ${tex.inline(String.raw`b = \left(\tfrac{${M.TWO5[1][1]}}{${M.TWO5[0][1]}}\right)^{1/${M.TWO5[1][0]}} \approx ${f(M.B5, 4)}`)}: growth of ${f((M.B5 - 1) * 100)}% a year.</li>
        <li><b>Data</b>: exponential regression on a calculator finds the <i>a</i> and <i>b</i> that best fit a scatterplot.</li>
      </ul>
      <p>A model is only as good as its assumptions: it may stop fitting outside the data, or once a real limit (food, space) is reached.</p>`,
    cam: cam('decay', 17, { az: -8 }), lit: 'decayHalves', look: {}, scene: 'decay',
    fig: 'Carbon-14, halving every 5730 years',
  },
  {
    kicker: '2.6', title: 'Choosing a model: residuals', sub: 'what the model missed',
    body: `
      <p class="lede">A <b>residual</b> is the actual value minus the value the model predicts. A model is appropriate when its <b>residual plot</b> shows no pattern.</p>
      <div class="eq">${tex(String.raw`\text{residual} = y - \hat y`)}</div>
      <p>The counts are hypothetical: a bacteria culture counted every hour. Two models are fitted to them, the least-squares line ${tex.inline(`\\hat y = ${f(L.a)} + ${f(L.b)}x`)} (blue) and the exponential ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)} (red).</p>
      <table class="data">
        ${tr('hour', M.HOURS, x => x)}
        ${tr('count', M.COUNTS, y => y)}
        ${tr('linear residual', M.RES_LIN, r => f(r, 0))}
        ${tr('exponential residual', M.RES_EXP, r => f(r, 0))}
      </table>
      <p>The line's residuals run positive, negative, then positive again: a U shape, the sign of curvature the line cannot follow. The exponential's residuals scatter above and below 0 with no pattern, so the exponential model is the better choice.</p>
      <p>The sign reads directly: a positive residual means the model <b>underestimates</b> there, a negative one that it <b>overestimates</b>. At hour 3 the line predicts ${f(M.linHat(3), 0)} against an actual ${M.COUNTS[3]}, an overestimate by ${f(-M.RES_LIN[3], 0)}.</p>`,
    cam: cam('resid', 16.5, { az: 6, dy: 0.7 }), lit: 'residPlotExp', look: {}, scene: 'resid',
    fig: 'Two models, two residual plots',
  },
  {
    kicker: '2.7', title: 'Composition of functions', sub: 'one function’s output, the next one’s input',
    body: `
      <p class="lede">The <b>composition</b> ${tex.inline('f(g(x))')}, also written ${tex.inline(String.raw`(f \circ g)(x)`)}, applies <i>g</i> first and then <i>f</i> to the result.</p>
      <p>Here ${tex.inline('g(x) = x - 1')} and ${tex.inline('f(x) = 2^x')}. Follow the dots down: <i>x</i> on the top line, then <i>g</i>(<i>x</i>), one less, then 2 to that power.</p>
      <div class="eq">${tex(String.raw`x = ${M.X7} \;\xrightarrow{\;g\;}\; ${M.g7(M.X7)} \;\xrightarrow{\;f\;}\; 2^{${M.g7(M.X7)}} = ${M.f7(M.g7(M.X7))}`)}</div>
      <p>So ${tex.inline('f(g(x)) = 2^{x-1}')}. The other order is a different function: ${tex.inline('g(f(x)) = 2^x - 1')}, and ${tex.inline(`g(f(${M.X7})) = ${M.g7(M.f7(M.X7))}`)}, not ${M.f7(M.g7(M.X7))}. In general ${tex.inline(String.raw`f(g(x)) \ne g(f(x))`)}.</p>
      <ul class="rules">
        <li>The domain of ${tex.inline('f(g(x))')} is the inputs of <i>g</i> whose outputs are in the domain of <i>f</i>.</li>
        <li>The <b>identity function</b> ${tex.inline('I(x) = x')} changes nothing: ${tex.inline('f(I(x)) = I(f(x)) = f(x)')}.</li>
        <li>Transformations are compositions: ${tex.inline('f(x - 1)')} composes <i>f</i> with an additive shift of the input, ${tex.inline('3f(x)')} composes a multiplication by 3 after <i>f</i>.</li>
        <li><b>Decomposing</b> a function finds pieces to compose: ${tex.inline('h(x) = (x^2 + 1)^3')} is ${tex.inline('f(g(x))')} with ${tex.inline('g(x) = x^2 + 1')} and ${tex.inline('f(x) = x^3')}.</li>
      </ul>
      <p>Compositions can be read from tables or graphs too: find <i>g</i>(<i>x</i>), then look that value up as an input of <i>f</i>.</p>`,
    cam: cam('comp', 16, { az: -6, dx: -0.2 }), lit: 'compF', look: {}, scene: 'comp',
    fig: 'x, then x − 1, then 2 to that power',
  },
  {
    kicker: '2.8', title: 'Inverse functions', sub: 'undoing a function',
    body: `
      <p class="lede">The <b>inverse</b> ${tex.inline('f^{-1}')} of a function reverses it: if ${tex.inline('f(a) = b')} then ${tex.inline('f^{-1}(b) = a')}, and ${tex.inline('f^{-1}(f(x)) = f(f^{-1}(x)) = x')}.</p>
      <p>Swapping input and output reflects the graph across ${tex.inline('y = x')}: the point (<i>a</i>, <i>b</i>) on <i>f</i> becomes (<i>b</i>, <i>a</i>) on ${tex.inline('f^{-1}')}. The domain of <i>f</i> becomes the range of ${tex.inline('f^{-1}')}, and the range its domain.</p>
      <p>An inverse function exists only if <i>f</i> is <b>one-to-one</b>: each output comes from just one input. The blue line ${tex.inline('y = c')} meets the whole parabola ${tex.inline('y = x^2')} twice, at ${tex.inline(String.raw`x = \pm\sqrt{c}`)}, so ${tex.inline('x^2')} has no inverse on all reals. <b>Restricting the domain</b> to <i>x</i> ≥ 0 keeps the half where it is one-to-one, and there the inverse is ${tex.inline(String.raw`f^{-1}(x) = \sqrt{x}`)} (red).</p>
      <p><b>Finding an inverse.</b> Write ${tex.inline(`y = ${M.LIN8.m}x - ${-M.LIN8.b}`)}, swap <i>x</i> and <i>y</i>, and solve for <i>y</i>:</p>
      <div class="eq">${tex(String.raw`x = ${M.LIN8.m}y - ${-M.LIN8.b} \implies f^{-1}(x) = \frac{x + ${-M.LIN8.b}}{${M.LIN8.m}}`)}</div>
      <p>Check: ${tex.inline(`f(${M.LIN8.x}) = ${M.LIN8.m * M.LIN8.x + M.LIN8.b}`)} and ${tex.inline(String.raw`f^{-1}(${M.LIN8.m * M.LIN8.x + M.LIN8.b}) = \frac{${M.LIN8.m * M.LIN8.x + M.LIN8.b} + ${-M.LIN8.b}}{${M.LIN8.m}} = ${M.LIN8.x}`)}. The inverse undoes <i>f</i> step by step in reverse order: add ${-M.LIN8.b}, then divide by ${M.LIN8.m}.</p>`,
    cam: cam('inv', 15, { az: 8 }), lit: 'invMirror', look: {}, scene: 'inv',
    fig: 'x² on x ≥ 0 and its mirror √x',
  },
  {
    kicker: '2.9', title: 'Logarithmic expressions', sub: 'the exponent, asked for',
    body: `
      <p class="lede">The <b>logarithm</b> ${tex.inline(String.raw`\log_b c`)} is the exponent <i>a</i> that turns the base <i>b</i> into <i>c</i>, for <i>b</i> &gt; 0, <i>b</i> ≠ 1 and <i>c</i> &gt; 0:</p>
      <div class="eq">${tex(String.raw`\log_b c = a \iff b^a = c`)}</div>
      <table class="data">
        <tr><th>expression</th>${M.EX9.map(([b, c]) => `<td>${tex.inline(String.raw`\log_{${b}} ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`).join('')}</tr>
        <tr><th>because</th>${M.EX9.map(([b, c]) => { const a = Math.round(Math.log(c) / Math.log(b)); return `<td>${tex.inline(`${b}^{${a}} = ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`; }).join('')}</tr>
        <tr><th>value</th>${M.EX9.map(([b, c]) => `<td>${g(Math.round(Math.log(c) / Math.log(b)))}</td>`).join('')}</tr>
      </table>
      <p>Two bases have their own names: the <b>common logarithm</b> ${tex.inline(String.raw`\log x`)} has base 10, and the <b>natural logarithm</b> ${tex.inline(String.raw`\ln x`)} has base <i>e</i>. Always ${tex.inline(String.raw`\log_b 1 = 0`)} and ${tex.inline(String.raw`\log_b b = 1`)}.</p>
      <p>The figure lays the values ${tex.inline('c = 10^u')} on a <b>logarithmic scale</b> (red), under their exponents ${tex.inline(String.raw`u = \log_{10} c`)} (blue). Equal lengths on the scale are equal ratios: 1 to 10, 10 to 100 and 100 to 1000 are the same distance. That is how a log scale fits values of very different sizes on one line.</p>
      <p>Estimates come from neighboring powers: ${M.EST9} is between 10 and 100, so ${tex.inline(String.raw`\log_{10} ${M.EST9}`)} is between 1 and 2; it is ${f(Math.log10(M.EST9), 3)}.</p>`,
    cam: cam('scale', 16.5, { az: -6, dx: 0.2 }), lit: 'scaleMark', look: {}, scene: 'scale',
    fig: 'Exponents over a log scale',
  },
  {
    kicker: '2.10', title: 'Inverses of exponential functions', sub: 'the logarithm undoes bˣ',
    body: `
      <p class="lede">${tex.inline('f(x) = b^x')} is one-to-one, so it has an inverse, and that inverse is the logarithm ${tex.inline(String.raw`f^{-1}(x) = \log_b x`)}.</p>
      <p>Swap every row of a table of ${tex.inline('y = 2^x')} and you get a table of ${tex.inline(String.raw`y = \log_2 x`)}. The red dots in the figure do exactly that: each (<i>x</i>, 2<sup><i>x</i></sup>) flies across ${tex.inline('y = x')} to (2<sup><i>x</i></sup>, <i>x</i>).</p>
      <table class="data">
        ${tr('<i>x</i>', M.XS10, x => g(x))}
        ${tr('2<sup><i>x</i></sup>', M.XS10, x => g(2 ** x))}
      </table>
      <table class="data">
        ${tr('<i>x</i>', M.XS10, x => g(2 ** x))}
        ${tr('log<sub>2</sub> <i>x</i>', M.XS10, x => g(x))}
      </table>
      <p>So the two functions swap their features. ${tex.inline('b^x')} has domain all reals, range <i>y</i> &gt; 0 and the horizontal asymptote <i>y</i> = 0; ${tex.inline(String.raw`\log_b x`)} has domain <i>x</i> &gt; 0, range all reals and the vertical asymptote <i>x</i> = 0. Each undoes the other:</p>
      <div class="eq">${tex(String.raw`\log_b\left(b^x\right) = x \quad\text{for all } x, \qquad b^{\log_b x} = x \quad\text{for } x > 0`)}</div>
      <p>For base <i>e</i>, ${tex.inline('e^x')} and ${tex.inline(String.raw`\ln x`)} are inverses: ${tex.inline(String.raw`\ln e^{${M.XS10.at(-1)}} = ${M.XS10.at(-1)}`)} and ${tex.inline(String.raw`e^{\ln ${M.EST9}} = ${M.EST9}`)}.</p>`,
    cam: cam('swap', 16, { az: 8, dx: 0.4 }), lit: 'swapPts', look: {}, scene: 'swap',
    fig: 'Each row of 2ˣ, swapped',
  },
  {
    kicker: '2.11', title: 'Logarithmic functions', sub: 'multiply the input, add to the output',
    body: `
      <p class="lede">A <b>logarithmic function</b> has the form ${tex.inline(String.raw`f(x) = a \log_b x`)} with <i>a</i> ≠ 0, <i>b</i> &gt; 0 and <i>b</i> ≠ 1. It turns multiplicative change into additive change.</p>
      <p>On ${tex.inline(String.raw`y = \log_2 x`)}, each doubling of the input adds 1 to the output: the blue staircase runs from (1, 0) to (2, 1), (4, 2), (8, 3), (16, 4). Over input intervals with the same <b>ratio</b>, the outputs change by the same <b>difference</b>: exactly the reverse of an exponential.</p>
      <table class="data">
        ${tr('<i>x</i>', M.DOUBLES, x => x)}
        ${tr('log<sub>2</sub> <i>x</i>', M.DOUBLES, x => Math.log2(x))}
      </table>
      <p>For <i>a</i> &gt; 0 and <i>b</i> &gt; 1:</p>
      <ul class="rules">
        <li>Domain <i>x</i> &gt; 0, range all real numbers; the <i>x</i>-intercept is (1, 0).</li>
        <li>The <i>y</i>-axis is a vertical asymptote: ${tex.inline(String.raw`\log_b x \to -\infty`)} as ${tex.inline(String.raw`x \to 0^+`)}.</li>
        <li>Always increasing and always concave down; ${tex.inline(String.raw`\log_b x \to \infty`)} as ${tex.inline(String.raw`x \to \infty`)}, but more slowly than any positive power of <i>x</i>.</li>
        <li>No extrema and no inflection points. For 0 &lt; <i>b</i> &lt; 1 it is always decreasing (and concave up).</li>
      </ul>
      <p>Its slowness is a feature: the output goes up 1 every time the input doubles, so ${tex.inline(String.raw`\log_2 x`)} only reaches 10 at <i>x</i> = ${2 ** 10}.</p>`,
    cam: cam('log', 17.5, { az: -8, dx: 0.2 }), lit: 'logSteps', look: {}, scene: 'log',
    fig: 'Double x, add 1 to y',
  },
  {
    kicker: '2.12', title: 'Manipulating logarithms', sub: 'a stretch is a shift',
    body: `
      <p class="lede">Each law of exponents has a logarithm twin, because a logarithm is an exponent.</p>
      <table class="data">
        <tr><th>product</th><td>${tex.inline(String.raw`\log_b(xy) = \log_b x + \log_b y`)}</td></tr>
        <tr><th>quotient</th><td>${tex.inline(String.raw`\log_b \dfrac{x}{y} = \log_b x - \log_b y`)}</td></tr>
        <tr><th>power</th><td>${tex.inline(String.raw`\log_b x^n = n \log_b x`)}</td></tr>
        <tr><th>change of base</th><td>${tex.inline(String.raw`\log_b x = \dfrac{\log_a x}{\log_a b}`)}</td></tr>
      </table>
      <p>By the product law, ${tex.inline(String.raw`\log_2(kx) = \log_2 k + \log_2 x`)}. Squeezing ${tex.inline(String.raw`y = \log_2 x`)} toward the <i>y</i>-axis by a factor 1/<i>k</i> (blue) gives the same curve as lifting it by ${tex.inline(String.raw`\log_2 k`)} (red). As <i>k</i> sweeps from 1 to 4 the point (${M.X12}, 1) moves in to (${M.X12}/<i>k</i>, 1) and up to (${M.X12}, 1 + ${tex.inline(String.raw`\log_2 k`)}), both on the red curve.</p>
      <p>So a horizontal dilation of a logarithm is a vertical translation, the twin of 2.4. The power law makes ${tex.inline(String.raw`\log_b x^n`)} a vertical dilation by <i>n</i>, and ${tex.inline(String.raw`\log_b \tfrac{1}{x} = -\log_b x`)} a reflection in the <i>x</i>-axis.</p>
      <p><b>Examples.</b> ${tex.inline(String.raw`\log_2 ${M.EX12.a * M.EX12.b} = \log_2 ${M.EX12.a} + \log_2 ${M.EX12.b} \approx 3 + ${f(Math.log2(M.EX12.b), 4)} = ${f(Math.log2(M.EX12.a * M.EX12.b), 4)}`)}; ${tex.inline(String.raw`\log_2 ${M.EX12.q[0]} - \log_2 ${M.EX12.q[1]} = \log_2 ${M.EX12.q[0] / M.EX12.q[1]} = ${Math.log2(M.EX12.q[0] / M.EX12.q[1])}`)}; and by change of base, ${tex.inline(String.raw`\log_${M.EX12.cb[0]} ${M.EX12.cb[1]} = \dfrac{\ln ${M.EX12.cb[1]}}{\ln ${M.EX12.cb[0]}} \approx ${f(ln(M.EX12.cb[1]) / ln(M.EX12.cb[0]), 4)}`)}. Every logarithmic function is a constant multiple of ${tex.inline(String.raw`\ln x`)}.</p>`,
    cam: cam('lshift', 14, { az: 8 }), lit: 'lshiftMoves', look: {}, scene: 'lshift',
    fig: 'In by 1/k, or up by log₂ k',
  },
  {
    kicker: '2.13', title: 'Exponential and logarithmic equations and inequalities', sub: 'undo, then check',
    body: `
      <p class="lede">To solve an exponential equation, isolate the power and take a logarithm; to solve a logarithmic one, isolate the log and exponentiate. The inverse undoes the function.</p>
      <p>The figure solves ${tex.inline(`${M.A13} \\cdot 2^x = c`)} for every level <i>c</i> at once: the curve crosses the blue line at ${tex.inline(String.raw`x = \log_2 \tfrac{c}{3}`)}. At ${tex.inline(`c = ${M.LEVEL13}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.A13} \cdot 2^x &= ${M.LEVEL13} \\ 2^x &= ${M.LEVEL13 / M.A13} \\ x &= \log_2 ${M.LEVEL13 / M.A13} = ${M.solve13(M.LEVEL13)} \end{aligned}`)}</div>
      <p>The <b>inequality</b> ${tex.inline(`${M.A13} \\cdot 2^x > ${M.LEVEL13}`)} needs only the direction: ${tex.inline('2^x')} is increasing, so it holds for <i>x</i> &gt; ${M.solve13(M.LEVEL13)}, the red stretch of the axis. A decreasing function (base between 0 and 1) reverses the inequality.</p>
      <p><b>With base <i>e</i>.</b> ${tex.inline(`${M.EX13.a}e^{${M.EX13.k}t} = ${M.EX13.y}`)} gives ${tex.inline(`e^{${M.EX13.k}t} = ${M.EX13.y / M.EX13.a}`)}, so ${tex.inline(String.raw`t = \frac{\ln ${M.EX13.y / M.EX13.a}}{${M.EX13.k}} \approx ${f(ln(M.EX13.y / M.EX13.a) / M.EX13.k, 3)}`)}.</p>
      <p><b>A logarithmic equation.</b> ${tex.inline(String.raw`\log_2 x + \log_2(x - 2) = 3`)} combines to ${tex.inline(String.raw`\log_2\big(x(x - 2)\big) = 3`)}, so ${tex.inline('x^2 - 2x = 8')} and <i>x</i> = 4 or <i>x</i> = −2. But −2 is outside the domain of ${tex.inline(String.raw`\log_2 x`)}: it is <b>extraneous</b>. The only solution is <i>x</i> = 4. Always check solutions in the original equation.</p>
      <p>The same steps find inverses: ${tex.inline(`y = ${M.A13} \\cdot 2^x`)} has ${tex.inline(String.raw`f^{-1}(x) = \log_2 \tfrac{x}{3}`)}.</p>`,
    cam: cam('solve', 14.5, { az: -8 }), lit: 'solveRoot', look: {}, scene: 'solve',
    fig: 'Where 3 · 2ˣ meets a level',
  },
  {
    kicker: '2.14', title: 'Logarithmic models', sub: 'quick gains, then slower',
    body: `
      <p class="lede">A logarithmic model ${tex.inline(String.raw`y = a + b\ln x`)} fits a quantity that grows quickly at first and then ever more slowly, or one where equal <b>ratios</b> of the input give equal <b>differences</b> in the output.</p>
      <p>The data are hypothetical: one typist’s speed, in words per minute, after each week of practice. Logarithmic regression gives</p>
      <div class="eq">${tex(String.raw`\hat y = ${f(M.LOG14.a)} + ${f(M.LOG14.b)}\ln x`)}</div>
      <p>Each doubling of the weeks adds ${tex.inline(String.raw`${f(M.LOG14.b)} \ln 2 \approx ${f(M.LOG14.b * ln(2))}`)} words per minute: from week 1 to 2 as much as from week 4 to 8. Predicted at week 10, ${tex.inline(`\\hat y \\approx ${f(M.logHat(10), 1)}`)}, an <b>extrapolation</b> beyond the data, to be trusted less.</p>
      <p>Logarithmic scales measure many real quantities, because the values range over many powers of 10:</p>
      <ul class="rules">
        <li><b>Sound level</b> in decibels: ${tex.inline(String.raw`L = 10 \log_{10} \tfrac{I}{I_0}`)}. Doubling the intensity adds ${tex.inline(String.raw`10\log_{10} 2 \approx ${f(M.DB14)}`)} dB; multiplying it by 10 adds 10 dB.</li>
        <li><b>Acidity</b>: ${tex.inline(String.raw`\text{pH} = -\log_{10}[\text{H}^+]`)}. A solution with ${tex.inline('[\\text{H}^+] = 10^{-3}')} has pH 3; ten times the concentration lowers the pH by 1.</li>
      </ul>
      <p>Logarithmic and exponential models are inverses: if <i>y</i> grows exponentially with <i>x</i>, then <i>x</i> grows logarithmically with <i>y</i>.</p>`,
    cam: cam('lmodel', 15.5, { az: 8 }), lit: 'lmFit', look: {}, scene: 'lmodel',
    fig: 'Typing speed against weeks of practice',
  },
  {
    kicker: '2.15', title: 'Semi-log plots', sub: 'exponential data, straightened',
    body: `
      <p class="lede">A <b>semi-log plot</b> keeps a linear <i>x</i>-axis and puts <i>y</i> on a logarithmic scale. On it, exponential data fall on a straight line.</p>
      <p>Take the log of an exponential model ${tex.inline('y = a b^x')}:</p>
      <div class="eq">${tex(String.raw`\log_{10} y = \log_{10} a + x \log_{10} b`)}</div>
      <p>That is a line in ${tex.inline(String.raw`\log_{10} y`)}, with slope ${tex.inline(String.raw`\log_{10} b`)} and vertical intercept ${tex.inline(String.raw`\log_{10} a`)}. Any base <i>n</i> &gt; 1 works the same way.</p>
      <p>The bacteria counts of 2.6 (hypothetical) curve upward on ordinary paper and line up on semi-log paper. Their best-fit line is ${tex.inline(String.raw`\log_{10}\hat y = ${f(X.la, 4)} + ${f(X.lb, 4)}x`)}, so</p>
      <div class="eq">${tex(String.raw`\begin{aligned} a &= 10^{${f(X.la, 4)}} \approx ${f(X.a)} \\ b &= 10^{${f(X.lb, 4)}} \approx ${f(X.b, 3)} \end{aligned}`)}</div>
      <p>The model is ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)}: about ${f((X.b - 1) * 100, 0)}% more bacteria each hour.</p>
      <p>A semi-log plot is a test as well as a tool: data that line up are exponential; data that still curve are not, and need another model.</p>`,
    cam: cam('semi', 18, { az: -6 }), lit: 'semiLine', look: {}, scene: 'semi',
    fig: 'The same counts on two kinds of paper',
  },
];

const s = (st, key) => M.clk(st, key);
export const PLATES = {
  // opener
  openExp: { text: 'y = 2ˣ: positive for every x, 1 at x = 0, and doubling with each step of 1 to the right.', facts: () => [['2⁻²', g(M.exp2(-2))], ['2³', `${M.exp2(3)}`]] },
  openLog: { text: 'y = log₂ x, the power of 2 that gives x. Defined only for x > 0; it passes through (1, 0) and (2, 1).', facts: () => [['log₂ 8', `${Math.log2(8)}`], ['log₂ 1', '0']] },
  openMirror: { text: 'Reflecting in y = x swaps every point’s coordinates, so it turns the graph of a function into the graph of its inverse.', facts: () => [['(a, b)', '→ (b, a)']] },
  openPair: { text: 'A point on y = 2ˣ and its mirror image on y = log₂ x. The gray link crosses y = x at a right angle.', facts: st => { const u = M.open(s(st, 'open')); return [['on 2ˣ', `(${g(u, 2)}, ${g(M.exp2(u), 2)})`], ['on log₂ x', `(${g(M.exp2(u), 2)}, ${g(u, 2)})`]]; } },
  // 2.1
  seqArith: { text: `An arithmetic sequence: start at ${M.A0}, add ${M.D}. Its dots lie on a line.`, facts: () => [['a₀', `${M.A0}`], ['d', `${M.D}`], ['a₆', `${M.arith(M.NSEQ)}`]] },
  seqGeom: { text: `A geometric sequence: start at ${M.G0}, multiply by ${M.R}. Each rise is ${M.R} times the one before.`, facts: () => [['g₀', `${M.G0}`], ['r', `${M.R}`], ['g₆', g(M.geom(M.NSEQ), 2)]] },
  seqStep: { text: 'One step from n to n + 1. The blue rise is always the same; the red rise grows, but always by the same factor.', facts: st => { const { k } = M.seqStep(s(st, 'seq')); return [['n', `${k} → ${k + 1}`], ['a', `+${M.arith(k + 1) - M.arith(k)}`], ['g', `${g(M.geom(k), 3)} → ${g(M.geom(k + 1), 3)}`]]; } },
  // 2.2
  linLine: { text: `f(x) = ${M.A0} + ${M.D}x: a constant rate of change, ${M.D} per unit.`, facts: () => [['slope', `${M.D}`], ['f(0)', `${M.A0}`]] },
  linExp: { text: `g(x) = ${M.G0} · ${M.R}ˣ: a constant ratio, ×${M.R} per unit. Its rate of change keeps growing.`, facts: () => [['ratio per unit', `${M.R}`], ['g(0)', `${M.G0}`]] },
  linWin: { text: 'An interval of width 1, sliding. Wherever it sits, the line rises by the same amount and the exponential by the same factor.', facts: st => { const x = M.win(s(st, 'lin')); return [['f change', `+${f(M.lin(x + 1) - M.lin(x))}`], ['g change', `+${f(M.expo(x + 1) - M.expo(x))}`], ['g ratio', f(M.expo(x + 1) / M.expo(x))]]; } },
  // 2.3
  expGhosts: { text: 'y = 2ˣ and y = (1/2)ˣ = 2⁻ˣ: growth and decay, each the other’s reflection in the y-axis.', facts: () => [['2ˣ at x = 3', '8'], ['(1/2)ˣ at x = 3', '0.125']] },
  expLive: { text: 'y = bˣ as b changes. Above 1 it grows, below 1 it decays, and at exactly 1 it is the constant 1.', facts: st => { const b = M.b3(s(st, 'exp')); return [['b', f(b)], ['kind', b > 1.005 ? 'growth' : b < 0.995 ? 'decay' : 'constant']]; } },
  expIntercept: { text: 'Every bˣ is 1 at x = 0, since b⁰ = 1. For a · bˣ the intercept is a.', facts: () => [['b⁰', '1']] },
  // 2.4
  shiftBase: { text: 'y = 2ˣ through the point (1, 2).', facts: () => [['at x = 1', `${2 ** M.X4}`]] },
  shiftLive: { text: 'y = 2ˣ⁺ᵏ, which equals 2ᵏ · 2ˣ by the product law.', facts: st => { const k = M.k4(s(st, 'shift')); return [['k', f(k)], ['2ᵏ', f(2 ** k)]]; } },
  shiftMoves: { text: 'The blue move shifts left by k; the red stretches up by 2ᵏ. Both land on the same new curve.', facts: st => { const k = M.k4(s(st, 'shift')); return [['left', f(k)], ['up ×', f(2 ** k)]]; } },
  // 2.5
  decayCurve: { text: `C(t) = ${M.C0}(1/2)^(t/${M.HALF}): the percent of carbon-14 left after t years.`, facts: () => [['C(0)', `${M.C0}%`], ['yearly factor', f(0.5 ** (1 / M.HALF), 6)]] },
  decayHalves: { text: `After 1, 2 and 3 half-lives (${M.HALF}, ${2 * M.HALF} and ${3 * M.HALF} years), 50%, 25% and 12.5% is left.`, facts: () => [['half-life', `${M.HALF.toLocaleString('en-US')} yr`]] },
  decayNow: { text: 'A sample as it ages. Measuring the percent left and solving C(t) for t gives its age.', facts: st => { const a = M.age5(s(st, 'decay')); return [['age', `${Math.round(a).toLocaleString('en-US')} yr`], ['left', `${f(M.c14(a), 1)}%`]]; } },
  // 2.6
  residData: { text: 'Hypothetical counts of a bacteria culture, once an hour for six hours.', facts: () => [['hour 0', `${M.COUNTS[0]}`], ['hour 6', `${M.COUNTS[6]}`]] },
  residLin: { text: `The least-squares line ŷ = ${f(L.a)} + ${f(L.b)}x. It misses the bend in the data.`, facts: () => [['slope', f(L.b)], ['intercept', f(L.a)]] },
  residExp: { text: `The exponential regression ŷ = ${f(X.a)}(${f(X.b, 3)})ˣ.`, facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  residPlotLin: { text: 'The line’s residuals: positive at the ends and negative in the middle. A pattern means a better model exists.', facts: () => [['hour 3', f(M.RES_LIN[3], 1)], ['hour 6', f(M.RES_LIN[6], 1)]] },
  residPlotExp: { text: 'The exponential’s residuals, on a scale ten times finer: small and patternless. This model is appropriate.', facts: () => [['largest', f(Math.max(...M.RES_EXP.map(Math.abs)), 1)]] },
  // 2.7
  compX: { text: 'The input, on the top line.', facts: st => [['x', f(M.x7(s(st, 'comp')))]] },
  compG: { text: 'g(x) = x − 1, applied first: every input moves 1 to the left.', facts: st => { const x = M.x7(s(st, 'comp')); return [['g(x)', f(M.g7(x))]]; } },
  compF: { text: 'f(u) = 2^u, applied to g’s output. Together, f(g(x)) = 2^(x − 1).', facts: st => { const x = M.x7(s(st, 'comp')); return [['f(g(x))', f(M.f7(M.g7(x)))], ['g(f(x))', f(M.g7(M.f7(x)))]]; } },
  // 2.8
  invF: { text: 'f(x) = x² with its domain restricted to x ≥ 0: each output now comes from one input.', facts: () => [['domain', 'x ≥ 0'], ['range', 'y ≥ 0']] },
  invLeft: { text: 'The left half of the parabola. With it, each positive height comes from two inputs, x and −x, and there is no inverse.', facts: () => [['(−2)²', '4'], ['2²', '4']] },
  invInv: { text: 'f⁻¹(x) = √x: the restricted parabola reflected in y = x.', facts: () => [['domain', 'x ≥ 0'], ['range', 'y ≥ 0']] },
  invLine: { text: 'The horizontal line y = c meets y = x² at x = ±√c: two inputs, one output.', facts: st => { const c = M.c8(s(st, 'inv')); return [['c', f(c)], ['x', `±${f(Math.sqrt(c))}`]]; } },
  invMirror: { text: 'y = x, and the link from (√c, c) on f to (c, √c) on f⁻¹: the same pair with its coordinates swapped.', facts: st => { const c = M.c8(s(st, 'inv')); return [['on f', `(${f(Math.sqrt(c))}, ${f(c)})`], ['on f⁻¹', `(${f(c)}, ${f(Math.sqrt(c))})`]]; } },
  // 2.9
  scaleExp: { text: 'The exponent line: log₁₀ c, from 0 to 3, evenly spaced.', facts: () => [['log₁₀ 1', '0'], ['log₁₀ 1000', '3']] },
  scaleLog: { text: 'A logarithmic scale: 1 to 10, 10 to 100 and 100 to 1000 take equal lengths, and 2 sits at log₁₀ 2 ≈ 0.301 of the way.', facts: () => [['log₁₀ 2', f(Math.log10(2), 3)], ['log₁₀ 5', f(Math.log10(5), 3)]] },
  scaleMark: { text: 'A value c on the log scale and its exponent above it: c = 10^u exactly when u = log₁₀ c.', facts: st => { const u = M.u9(s(st, 'scale')); return [['u', f(u, 3)], ['c = 10^u', f(10 ** u)]]; } },
  // 2.10
  swapExp: { text: 'y = 2ˣ. The horizontal asymptote y = 0 becomes the inverse’s vertical asymptote x = 0.', facts: () => [['domain', 'all reals'], ['range', 'y > 0']] },
  swapLog: { text: 'y = log₂ x, the inverse of 2ˣ.', facts: () => [['domain', 'x > 0'], ['range', 'all reals']] },
  swapMirror: { text: 'Swapping x and y reflects every point in y = x.', facts: () => [['(3, 8)', '→ (8, 3)']] },
  swapPts: { text: 'The rows of a table of 2ˣ. Swapping each pair carries the point onto y = log₂ x.', facts: st => { const w = M.w10(s(st, 'swap')); return [['progress', `${Math.round(w * 100)}%`]]; } },
  // 2.11
  logCurve: { text: 'y = log₂ x: increasing, concave down, unbounded above, but very slow.', facts: () => [['log₂ 1', '0'], ['log₂ 1024', '10']] },
  logAsym: { text: 'The y-axis, x = 0. As x → 0⁺, log₂ x → −∞; the function is not defined for x ≤ 0.', facts: () => [['log₂ 0.25', '−2']] },
  logSteps: { text: 'The input doubles from 1 to 16 and the output rises by 1 each time: multiplicative change in, additive change out.', facts: () => [['ratio in', '× 2'], ['difference out', '+ 1']] },
  logDot: { text: 'A point at x = 2^u: its height is u.', facts: st => { const u = M.u11(s(st, 'log')); return [['x', f(2 ** u)], ['log₂ x', f(u)]]; } },
  // 2.12
  lshiftBase: { text: 'y = log₂ x through (2, 1).', facts: () => [['log₂ 2', '1']] },
  lshiftLive: { text: 'y = log₂(kx) = log₂ k + log₂ x by the product law.', facts: st => { const k = M.k12(s(st, 'lshift')); return [['k', f(k)], ['log₂ k', f(Math.log2(k))]]; } },
  lshiftMoves: { text: 'The blue move squeezes toward the y-axis by 1/k; the red lifts by log₂ k. Both land on the new curve.', facts: st => { const k = M.k12(s(st, 'lshift')); return [['in to', `x = ${f(M.X12 / k)}`], ['up by', f(Math.log2(k))]]; } },
  // 2.13
  solveCurve: { text: `y = ${M.A13} · 2ˣ: always increasing, so each positive level is reached exactly once.`, facts: () => [['y at x = 0', `${M.A13}`]] },
  solveLevel: { text: 'The level y = c: the right-hand side of the equation.', facts: st => [['c', f(M.c13(s(st, 'solve')))]] },
  solveRoot: { text: `The crossing: 3 · 2ˣ = c exactly when x = log₂(c/3).`, facts: st => { const c = M.c13(s(st, 'solve')); return [['c', f(c)], ['x', f(M.solve13(c), 3)]]; } },
  solveSet: { text: 'Where the curve is above the level: the solution set of 3 · 2ˣ > c, an interval to the right of the crossing.', facts: st => [['x >', f(M.solve13(M.c13(s(st, 'solve'))), 3)]] },
  // 2.14
  lmData: { text: 'Hypothetical: a typist’s speed after each of 8 weeks of practice.', facts: () => [['week 1', `${M.WPM[0]} wpm`], ['week 8', `${M.WPM[7]} wpm`]] },
  lmFit: { text: `Logarithmic regression: ŷ = ${f(M.LOG14.a)} + ${f(M.LOG14.b)} ln x. Each doubling of x adds the same amount.`, facts: () => [['a', f(M.LOG14.a)], ['b', f(M.LOG14.b)]] },
  lmPredict: { text: 'The model’s prediction at week x.', facts: st => { const x = M.x14(s(st, 'lmodel')); return [['week', f(x, 1)], ['ŷ', `${f(M.logHat(x), 1)} wpm`]]; } },
  // 2.15
  semiLinear: { text: 'The counts on ordinary axes, with the exponential model: a curve bending upward.', facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  semiLog: { text: 'The same counts with the vertical axis on a log scale: 10, 100, 1000 equally spaced.', facts: () => [['log₁₀ 52', f(Math.log10(M.COUNTS[0]), 3)], ['log₁₀ 834', f(Math.log10(M.COUNTS[6]), 3)]] },
  semiLine: { text: 'The model on semi-log paper is a straight line: slope log₁₀ b, intercept log₁₀ a.', facts: () => [['slope', f(X.lb, 4)], ['intercept', f(X.la, 4)]] },
  semiDot: { text: 'One moment of the model, drawn on both plots.', facts: st => { const x = M.x15(s(st, 'semi')), y = M.expHat(x); return [['x', f(x)], ['ŷ', f(y, 1)], ['log₁₀ ŷ', f(Math.log10(y), 3)]]; } },
};
