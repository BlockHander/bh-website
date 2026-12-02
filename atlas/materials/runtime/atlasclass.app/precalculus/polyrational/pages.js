// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sign = v => v > 0 ? '+' : '−';
const [X6, Y6] = M.WIN6;
const FIN = M.FIN12, DOMF = M.dom12(FIN), RANF = M.range12(FIN);

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Polynomial and rational functions', sub: 'how outputs change with inputs',
    body: `
      <p class="lede">A function pairs every input with one output. Precalculus asks how the outputs <b>change</b> as the inputs change: where they rise and fall, how fast, and what happens far away.</p>
      <p>The graph is the cubic ${tex.inline(String.raw`p(x) = \tfrac{1}{2}(x + 2)(x - 1)(x - 3)`)}. Its factors show its <b>zeros</b>, ${M.ZEROS0.map(z => g(z)).join(', ')}, where it meets the <i>x</i>-axis. The red <b>secant</b> slides along it; its slope is the <b>average rate of change</b> over its interval. Over [${M.EX0[0]}, ${M.EX0[1]}]:</p>
      <div class="eq">${tex(String.raw`\frac{p(${M.EX0[1]}) - p(${M.EX0[0]})}{${M.EX0[1]} - ${M.EX0[0]}} = \frac{${g(M.p0(M.EX0[1]))} - ${g(M.p0(M.EX0[0]))}}{${M.EX0[1] - M.EX0[0]}} = ${g(M.aroc(M.p0, ...M.EX0))}`)}</div>
      <p>This chapter is AP Precalculus Unit 1, the largest unit on the exam (about 30–40%). It builds the tools for <b>polynomial</b> functions (sums of powers of <i>x</i>) and <b>rational</b> functions (one polynomial over another): rates of change, zeros, end behavior, asymptotes and holes, transformations, and finally choosing and building a function to model real data.</p>`,
    cam: cam('open', 15, { az: -10, el: 5 }), lit: 'sec0', look: {}, scene: 'open',
    fig: 'A cubic, its zeros and a secant',
  },
  {
    kicker: '1.1', title: 'Change in tandem', sub: 'inputs and outputs, varying together',
    body: `
      <p class="lede">A function <i>f</i> sends each input <i>x</i> to one output <i>f</i>(<i>x</i>). As the input changes, the output changes with it, in tandem. A graph shows both at once: the input along the <i>x</i>-axis, the output as the height.</p>
      <p>Follow the point on ${tex.inline('f(x) = x^3 - 3x')} as <i>x</i> moves. Its gray guides carry the input down to the <i>x</i>-axis and the output across to the <i>y</i>-axis.</p>
      ${rows(['<i>x</i>', ...M.TABLE1.map(x => g(x))], [['<i>f</i>(<i>x</i>)', ...M.TABLE1.map(x => g(M.f1(x)))]])}
      <p><i>f</i> is <b>increasing</b> on an interval if, as the inputs increase, the outputs always increase: for all <i>a</i> &lt; <i>b</i> in it, <i>f</i>(<i>a</i>) &lt; <i>f</i>(<i>b</i>). It is <b>decreasing</b> if the outputs always decrease. Here <i>f</i> increases for <i>x</i> &lt; ${M.TURN1[0]} (red), decreases between ${M.TURN1[0]} and ${M.TURN1[1]} (blue), and increases again after ${M.TURN1[1]}.</p>
      <p>The output is <b>positive</b> where the graph is above the <i>x</i>-axis and <b>negative</b> where it is below. It changes sign at the <b>zeros</b>, the inputs with <i>f</i>(<i>x</i>) = 0: here 0 and ±√3 ≈ ±${f(M.ZERO1)}.</p>
      <p>In context the same words apply: as water is poured into a vase at a steady rate, the depth increases, quickly where the vase is narrow and slowly where it is wide. A graph of depth against volume is a picture of how the two quantities change together.</p>`,
    cam: cam('tandem', 14.5, { az: 8 }), lit: 'tdPt', look: {}, scene: 'tandem',
    fig: 'An input and its output',
  },
  {
    kicker: '1.2', title: 'Rates of change', sub: 'the slope of a secant, and the slope at a point',
    body: `
      <p class="lede">The <b>average rate of change</b> of <i>f</i> over [<i>a</i>, <i>b</i>] is the change in output over the change in input: the slope of the secant line from (<i>a</i>, <i>f</i>(<i>a</i>)) to (<i>b</i>, <i>f</i>(<i>b</i>)).</p>
      <div class="eq">${tex(String.raw`\frac{f(b) - f(a)}{b - a}`)}</div>
      <p>The <b>rate of change at a point</b> is approximated by average rates of change over smaller and smaller intervals around it. For ${tex.inline(String.raw`f(x) = \tfrac{1}{2}x^2`)} at <i>x</i> = ${M.A2}, take secants over [${M.A2} − <i>h</i>, ${M.A2}] (blue) and [${M.A2}, ${M.A2} + <i>h</i>] (red):</p>
      ${rows(['<i>h</i>', ...M.HS2.map(h => g(h))], [['left', ...M.HS2.map(h => g(M.aroc(M.f2, M.A2 - h, M.A2), 4))], ['right', ...M.HS2.map(h => g(M.aroc(M.f2, M.A2, M.A2 + h), 4))]])}
      <p>The two columns close in from either side on ${M.RATE2}: the rate of change at <i>x</i> = ${M.A2} is ${M.RATE2}, the slope of the dashed tangent line. The same work at <i>x</i> = ${M.B2} gives ${M.RATE2B}.</p>
      <p>Comparing the two: the rate at ${M.A2} is greater than the rate at ${M.B2}, so the graph gets steeper as <i>x</i> grows. Two links to remember:</p>
      <ul class="rules">
        <li>a positive rate of change means <i>f</i> is increasing there; a negative one, decreasing;</li>
        <li>where the rate of change is increasing the graph is <b>concave up</b> (it bends upward, like this one); where it is decreasing, <b>concave down</b>.</li>
      </ul>`,
    cam: cam('rates', 14.5, { az: -8 }), lit: 'rtSec', look: {}, scene: 'rates',
    fig: 'Secants closing in from both sides',
  },
  {
    kicker: '1.3', title: 'Rates of change in linear and quadratic functions', sub: 'constant change, and change that changes steadily',
    body: `
      <p class="lede">Step the input by equal amounts and watch the output. The pattern of the changes tells a linear function from a quadratic one.</p>
      ${rows(['<i>x</i>', ...M.XS3.map(String)], [['2<i>x</i> + 1', ...M.XS3.map(x => g(M.L3(x)))], ['change', ...M.D1L.map(d => sign(d) + Math.abs(d))], ['<i>x</i>² − 4<i>x</i> + 5', ...M.XS3.map(x => g(M.Q3(x)))], ['change', ...M.D1Q.map(d => sign(d) + Math.abs(d))], ['change of change', ...M.D2Q.map(d => sign(d) + Math.abs(d))]])}
      <p><b>Linear</b>: the average rate of change is the same over every interval, the slope, ${M.D1L[0]}. Equal input steps give equal output changes.</p>
      <p><b>Quadratic</b>: over consecutive intervals of equal length, the average rates of change are ${M.D1Q.map(d => g(d)).join(', ')}. They are not constant, but they change at a constant rate, ${M.D2Q[0]} per step. For ${tex.inline('ax^2 + bx + c')} with steps of 1 that constant is 2<i>a</i>.</p>
      <p>The rates also locate the vertex. They are negative up to <i>x</i> = 2 (the function is decreasing) and positive after (increasing), so the minimum is at <i>x</i> = 2. Because the rates increase, the parabola is concave up; with <i>a</i> &lt; 0 they would decrease, and it would be concave down.</p>`,
    cam: cam('linquad', 18.5, { az: 6, dy: 0.2 }), lit: 'lqQSteps', look: {}, scene: 'linquad',
    fig: 'Equal steps, two patterns',
  },
  {
    kicker: '1.4', title: 'Polynomial functions and rates of change', sub: 'turning points, inflection points, global extremes',
    body: `
      <p class="lede">A <b>polynomial function</b> is ${tex.inline(String.raw`p(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0`)}, with real coefficients and <i>a<sub>n</sub></i> ≠ 0. Its <b>degree</b> is <i>n</i>, and <i>a<sub>n</sub></i> is the <b>leading coefficient</b>. A nonzero constant is a polynomial of degree 0.</p>
      <p>The graph is ${tex.inline(String.raw`p(x) = \tfrac{1}{4}x^4 - 2x^2 + 1`)}. The red line rides along with the slope of the curve, its rate of change:</p>
      <ul class="rules">
        <li>a <b>local maximum</b> is where the rate of change goes from positive to negative: (${M.MAX4}, ${g(M.VMAX4)});</li>
        <li>a <b>local minimum</b>, from negative to positive: (${g(M.MIN4[0])}, ${g(M.VMIN4)}) and (${M.MIN4[1]}, ${g(M.VMIN4)});</li>
        <li>a <b>point of inflection</b> is where the rate of change goes from increasing to decreasing or back, so the concavity changes: at <i>x</i> = ±2/√3 ≈ ±${f(M.INF4)}.</li>
      </ul>
      <p>The lowest value the function ever takes, ${g(M.VMIN4)}, is its <b>global minimum</b>. An even-degree polynomial always has a global maximum or a global minimum (a minimum when <i>a<sub>n</sub></i> &gt; 0, as here); an odd-degree one has neither, since its outputs run off to both ∞ and −∞.</p>
      <p>Its zeros are ±(√3 − 1) ≈ ±${f(M.ZEROS4[2])} and ±(√3 + 1) ≈ ±${f(M.ZEROS4[3])}. Between every two distinct real zeros of a nonconstant polynomial there is a local maximum or minimum: here the minimum at ${g(M.MIN4[0])}, the maximum at ${M.MAX4}, the minimum at ${M.MIN4[1]}.</p>`,
    cam: cam('polyrate', 15, { az: -6 }), lit: 'p4Tan', look: {}, scene: 'polyrate',
    fig: 'A quartic’s turning points',
  },
  {
    kicker: '1.5', title: 'Polynomial functions and complex zeros', sub: 'n zeros for degree n, counted with multiplicity',
    body: `
      <p class="lede">A polynomial of degree <i>n</i> has exactly <i>n</i> complex zeros, counted with multiplicity. Some may be real, some not.</p>
      <p>Take ${tex.inline(String.raw`p(x) = \tfrac{1}{10}(x + 2)^2(x - 1)(x^2 + 1)`)}, of degree 2 + 1 + 2 = ${M.DEG5}. Its zeros:</p>
      ${rows(['zero', 'multiplicity', 'on the graph'], [['−2', '2', 'touches the <i>x</i>-axis, doesn’t cross'], ['1', '1', 'crosses the <i>x</i>-axis'], ['<i>i</i>, −<i>i</i>', '1 each', 'no <i>x</i>-intercept: not real']])}
      <ul class="rules">
        <li><i>a</i> is a zero of <i>p</i> exactly when (<i>x</i> − <i>a</i>) is a factor of <i>p</i>(<i>x</i>); when <i>a</i> is real, (<i>a</i>, 0) is an <i>x</i>-intercept.</li>
        <li>If (<i>x</i> − <i>a</i>) appears <i>k</i> times, <i>a</i> has <b>multiplicity</b> <i>k</i>. At a real zero of even multiplicity the graph touches the axis and turns back; at odd multiplicity it crosses.</li>
        <li>With real coefficients, non-real zeros come in <b>conjugate pairs</b>: if <i>a</i> + <i>bi</i> is a zero, so is <i>a</i> − <i>bi</i>.</li>
      </ul>
      <p>The figure swaps the last factor for ${tex.inline('x^2 + q')} and slides <i>q</i>. For <i>q</i> &lt; 0 its zeros ±√(−<i>q</i>) are real, two red <i>x</i>-intercepts; they meet at <i>q</i> = 0 and then leave the real axis together, up and down the imaginary axis as ±<i>i</i>√<i>q</i>. The degree, and the count of zeros, never changes.</p>
      <p><b>Even and odd functions.</b> <i>f</i> is <b>even</b> if <i>f</i>(−<i>x</i>) = <i>f</i>(<i>x</i>) for every <i>x</i> (symmetric about the <i>y</i>-axis), like 1.4’s ${tex.inline(String.raw`\tfrac{1}{4}x^4 - 2x^2 + 1`)}; <b>odd</b> if <i>f</i>(−<i>x</i>) = −<i>f</i>(<i>x</i>) (symmetric through the origin), like 1.1’s ${tex.inline('x^3 - 3x')}. A polynomial with only even powers is even; only odd powers, odd.</p>`,
    cam: cam('complex', 20, { az: 6, dx: 0.3 }), lit: 'cxPair', look: {}, scene: 'complex',
    fig: 'Real zeros and a conjugate pair',
  },
  {
    kicker: '1.6', title: 'Polynomial functions and end behavior', sub: 'far out, the leading term is all that matters',
    body: `
      <p class="lede">The <b>end behavior</b> of a function is what its outputs do as <i>x</i> → ∞ and <i>x</i> → −∞. For a polynomial, it is decided by the leading term alone.</p>
      <p>The red curve is ${tex.inline('p(x) = -x^3 + 3x^2 + x - 3 = -(x + 1)(x - 1)(x - 3)')}. The window it sits in grows to ${M.ZOOM6} times its size and back: watch the numbers on the axes. Zoomed out, the zeros crowd into the origin, the wiggles vanish, and the curve lies on its leading term ${tex.inline('-x^3')} (blue). At <i>x</i> = ${X6 * M.ZOOM6}, <i>p</i>(<i>x</i>) is ${f(M.p6(X6 * M.ZOOM6) / M.lead6(X6 * M.ZOOM6), 3)} times −<i>x</i>³.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \lim_{x\to\infty} p(x) &= -\infty \\ \lim_{x\to -\infty} p(x) &= \infty \end{aligned}`)}</div>
      ${rows(['', '<i>a<sub>n</sub></i> &gt; 0', '<i>a<sub>n</sub></i> &lt; 0'], [['<i>n</i> even', 'up on both ends', 'down on both ends'], ['<i>n</i> odd', 'down on the left, up on the right', 'up on the left, down on the right']])}
      <p>The reason: ${tex.inline(String.raw`p(x) = -x^3\left(1 - \tfrac{3}{x} - \tfrac{1}{x^2} + \tfrac{3}{x^3}\right)`)}, and every term in the bracket after the 1 shrinks to 0 as |<i>x</i>| grows. Read limit notation as “as <i>x</i> increases without bound, <i>p</i>(<i>x</i>) decreases without bound.”</p>`,
    cam: cam('endpoly', 14.5, { az: -6 }), lit: 'endP', look: {}, scene: 'endpoly',
    fig: 'Zooming out to the leading term',
  },
  {
    kicker: '1.7', title: 'Rational functions and end behavior', sub: 'the ratio of the leading terms',
    body: `
      <p class="lede">A <b>rational function</b> is a ratio of polynomials, ${tex.inline(String.raw`r(x) = \dfrac{p(x)}{q(x)}`)} with <i>q</i> not the zero polynomial. Far out, each polynomial behaves like its leading term, so <i>r</i> behaves like the ratio of the two.</p>
      ${rows(['degrees', 'horizontal asymptote', 'far out'], [['top &lt; bottom', '<i>y</i> = 0', '3<i>x</i>/(<i>x</i>² + 1) ≈ 3/<i>x</i> → 0'], ['top = bottom', '<i>y</i> = ratio of leading coefficients', '(2<i>x</i>² − 1)/(<i>x</i>² + 2) ≈ 2<i>x</i>²/<i>x</i>² = 2'], ['top &gt; bottom', 'none; behaves like a polynomial', '(<i>x</i>² + <i>x</i> + 1)/(<i>x</i> − 1) ≈ <i>x</i>²/<i>x</i> = <i>x</i>']])}
      <p>In each sheet, red and blue points run out toward −∞ and ∞, and settle along the red dashed line. With equal degrees, ${tex.inline(String.raw`r(100) = ${g(M.r7b(100), 4)}`)}: close to 2, never quite there from below.</p>
      <div class="eq">${tex(String.raw`\lim_{x\to\pm\infty} \frac{2x^2 - 1}{x^2 + 2} = 2`)}</div>
      <p>When the top’s degree is exactly one more than the bottom’s, the graph approaches a <b>slant asymptote</b>, a line <i>y</i> = <i>mx</i> + <i>b</i> found by dividing (1.11). Here it is <i>y</i> = <i>x</i> + ${M.SLANT7[1]}. A graph may cross a horizontal or slant asymptote; the asymptote only describes the ends.</p>`,
    cam: cam('endrat', 19.5, { az: 6, dy: 0.1 }), lit: 'erEq', look: {}, scene: 'endrat',
    fig: 'Three degree cases',
  },
  {
    kicker: '1.8', title: 'Rational functions and zeros', sub: 'where the top is zero and the bottom isn’t',
    body: `
      <p class="lede">The real zeros of ${tex.inline(String.raw`r(x) = \dfrac{p(x)}{q(x)}`)} are the real zeros of the numerator <i>p</i> that are in the domain of <i>r</i>: inputs where <i>p</i> is 0 and <i>q</i> is not.</p>
      <p>For ${tex.inline(String.raw`r(x) = \dfrac{(x + 2)(x - 1)}{(x + 1)(x - 3)}`)}, the zeros are ${M.ZEROS8.map(z => g(z)).join(' and ')}. The inputs ${M.VA8.map(z => g(z)).join(' and ')} are not in the domain: there the bottom is 0, and the graph has vertical asymptotes (1.9).</p>
      <p>The output can change sign only at a zero or where <i>r</i> is undefined. So those four inputs cut the number line into intervals, and one test input in each gives the sign on the whole interval:</p>
      ${rows(['interval', '<i>x</i> &lt; −2', '−2 &lt; <i>x</i> &lt; −1', '−1 &lt; <i>x</i> &lt; 1', '1 &lt; <i>x</i> &lt; 3', '<i>x</i> &gt; 3'], [['test <i>x</i>', ...M.TEST8.map(x => g(x))], ['<i>r</i>(<i>x</i>)', ...M.TEST8.map(x => g(M.r8(x), 2))], ['sign', ...M.TEST8.map(x => sign(M.r8(x)))]])}
      <p>That solves inequalities. ${tex.inline(String.raw`r(x) \ge 0`)} where the graph is on or above the axis, red: <i>x</i> ≤ −2, or −1 &lt; <i>x</i> ≤ 1, or <i>x</i> &gt; 3. The zeros are included (there <i>r</i> = 0); the asymptotes never are.</p>
      <p>A zero of the numerator that is also a zero of the denominator is not a zero of <i>r</i>. That is a hole or an asymptote (1.10).</p>`,
    cam: cam('ratzero', 16, { az: -6 }), lit: 'r8Zeros', look: {}, scene: 'ratzero',
    fig: 'Zeros and a sign chart',
  },
  {
    kicker: '1.9', title: 'Rational functions and vertical asymptotes', sub: 'where the bottom is zero, and stays zero',
    body: `
      <p class="lede">If <i>a</i> is a real zero of the denominator and not of the numerator, or is a zero of the denominator with higher multiplicity, then the line <i>x</i> = <i>a</i> is a <b>vertical asymptote</b> of <i>r</i>. Near it, the outputs grow without bound.</p>
      <p>For ${tex.inline(String.raw`r(x) = \dfrac{4}{(x + 1)(x - 2)^2}`)} the bottom is 0 at ${M.VA9.map(z => g(z)).join(' and ')}, and the top never is:</p>
      ${rows(['<i>x</i>', '−1.01', '−0.99', '1.99', '2.01'], [['<i>r</i>(<i>x</i>)', ...[-1.01, -0.99, 1.99, 2.01].map(x => g(M.r9(x), 0))]])}
      <div class="eq">${tex(String.raw`\begin{aligned} \lim_{x\to -1^-} r(x) &= -\infty \\ \lim_{x\to -1^+} r(x) &= \infty \\ \lim_{x\to 2^\pm} r(x) &= \infty \end{aligned}`)}</div>
      <p>The sign on each side comes from the factors. Near <i>x</i> = −1 the factor <i>x</i> + 1 changes sign, so the two sides go opposite ways. Near <i>x</i> = 2 the factor is squared, positive on both sides, so both sides go up. Odd multiplicity: opposite directions; even: the same direction.</p>
      <p>${tex.inline(String.raw`\lim_{x\to a^+}`)} means <i>x</i> approaches <i>a</i> from the right, through values greater than <i>a</i>; ${tex.inline(String.raw`\lim_{x\to a^-}`)}, from the left.</p>`,
    cam: cam('vasym', 15, { az: 8 }), lit: 'vaEven', look: {}, scene: 'vasym',
    fig: 'Odd and even asymptotes',
  },
  {
    kicker: '1.10', title: 'Rational functions and holes', sub: 'a factor that cancels',
    body: `
      <p class="lede">If <i>a</i> is a zero of both the numerator and the denominator, with multiplicity in the numerator at least as large as in the denominator, the graph has a <b>hole</b> at <i>x</i> = <i>a</i>: a single missing point.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} r(x) &= \frac{x^2 + x - 6}{x^2 - x - 2} \\ &= \frac{(x - 2)(x + 3)}{(x - 2)(x + 1)} \\ &= \frac{x + 3}{x + 1}, \quad x \ne 2 \end{aligned}`)}</div>
      <p>The factor <i>x</i> − 2 cancels, once on top and once below, so <i>x</i> = ${M.HOLE10[0]} is a hole. Its height is the value the simplified form gives there, which is also the limit both sides approach:</p>
      <div class="eq">${tex(String.raw`\lim_{x\to 2} r(x) = \frac{2 + 3}{2 + 1} = \frac{5}{3}`)}</div>
      <p>The factor <i>x</i> + 1 does not cancel, so <i>x</i> = ${M.VA10} is a vertical asymptote; <i>x</i> + 3 is left on top, so <i>x</i> = ${M.ZERO10} is the only zero. Note that 2 is not a zero, though it makes the numerator 0.</p>
      <p>If the multiplicity is higher in the denominator, the canceling leaves a factor below, and the result is an asymptote, not a hole: ${tex.inline(String.raw`\dfrac{x - 2}{(x - 2)^2} = \dfrac{1}{x - 2}`)} has a vertical asymptote at <i>x</i> = 2.</p>`,
    cam: cam('holes', 15.5, { az: -8 }), lit: 'hlHole', look: {}, scene: 'holes',
    fig: 'A hole at (2, 5/3)',
  },
  {
    kicker: '1.11', title: 'Equivalent representations of polynomial and rational expressions', sub: 'factored, standard, divided, expanded',
    body: `
      <p class="lede">The same function can be written several ways. Each form shows something the others hide.</p>
      <ul class="rules">
        <li><b>Standard form</b> ${tex.inline('x^3 - 2x^2 - 5x + 6')} shows the leading term (end behavior) and the <i>y</i>-intercept, 6.</li>
        <li><b>Factored form</b> ${tex.inline('(x + 2)(x - 1)(x - 3)')} shows the zeros, and in a rational function the asymptotes and holes.</li>
      </ul>
      <p><b>Polynomial long division</b> rewrites a rational function as a polynomial plus a remainder fraction. Divide ${tex.inline('x^2 + x + 1')} by ${tex.inline('x - 1')}: <i>x</i>(<i>x</i> − 1) takes away <i>x</i>² − <i>x</i>, leaving 2<i>x</i> + 1; 2(<i>x</i> − 1) takes away 2<i>x</i> − 2, leaving ${M.REM11}.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + x + 1 = (x - 1)(x + ${M.Q11[1]}) + ${M.REM11} \\ \frac{x^2 + x + 1}{x - 1} = x + ${M.Q11[1]} + \frac{${M.REM11}}{x - 1} \end{gathered}`)}</div>
      <p>As |<i>x</i>| grows the remainder term (the blue gap) shrinks to 0, so the quotient <i>y</i> = <i>x</i> + ${M.Q11[1]} is the slant asymptote. In general, if <i>p</i> = <i>q</i>·<i>s</i> + <i>t</i>, then <i>p</i>/<i>q</i> = <i>s</i> + <i>t</i>/<i>q</i>. A remainder of 0 means the divisor is a factor.</p>
      <p><b>The binomial theorem</b> expands ${tex.inline('(a + b)^n')} with the numbers in row <i>n</i> of Pascal’s triangle, each the sum of the two above it:</p>
      <div class="eq">${tex(String.raw`(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k`)}</div>
      <p>Row ${M.BIN11} is ${M.PASCAL[M.BIN11].join(', ')}, so ${tex.inline(String.raw`(x + ${M.B11})^${M.BIN11} = x^3 + 3x^2(${M.B11}) + 3x(${M.B11})^2 + ${M.B11}^3 = x^3 + ${M.binTerms(M.BIN11, M.B11)[1]}x^2 + ${M.binTerms(M.BIN11, M.B11)[2]}x + ${M.binTerms(M.BIN11, M.B11)[3]}`)}.</p>`,
    cam: cam('equiv', 21, { az: 6, dx: 0.1 }), lit: 'eqGap', look: {}, scene: 'equiv',
    fig: 'Division, and Pascal’s triangle',
  },
  {
    kicker: '1.12', title: 'Transformations of functions', sub: 'shifts, stretches and reflections',
    body: `
      <p class="lede">A new function can be built from a parent <i>f</i> by shifting and stretching its graph. The red graph is ${tex.inline(String.raw`g(x) = a\,f\big(b(x - h)\big) + k`)}, built from the gray ${tex.inline('f(x) = x^3 - 3x')} on [−2, 2]; the figure changes <i>h</i>, <i>k</i>, <i>a</i> and <i>b</i> one at a time.</p>
      ${rows(['form', 'graph of <i>f</i> is'], [['<i>f</i>(<i>x</i>) + <i>k</i>', 'translated vertically by <i>k</i> (up if <i>k</i> &gt; 0)'], ['<i>f</i>(<i>x</i> − <i>h</i>)', 'translated horizontally by <i>h</i> (right if <i>h</i> &gt; 0); <i>f</i>(<i>x</i> + <i>h</i>) moves it left'], ['<i>a</i>·<i>f</i>(<i>x</i>)', 'dilated vertically by |<i>a</i>|; reflected over the <i>x</i>-axis if <i>a</i> &lt; 0'], ['<i>f</i>(<i>bx</i>)', 'dilated horizontally by 1/|<i>b</i>|; reflected over the <i>y</i>-axis if <i>b</i> &lt; 0']])}
      <p>Additive changes translate; multiplicative ones dilate. Changes outside <i>f</i> act on outputs and do what they say; changes inside act on inputs and do the opposite: <i>x</i> − ${FIN.h} moves right, and <i>b</i> = ${FIN.b} squeezes the graph to half its width.</p>
      <p>The domain and range move with the graph. At the end of the figure’s run, <i>h</i> = ${FIN.h}, <i>k</i> = ${FIN.k}, <i>a</i> = ${FIN.a}, <i>b</i> = ${FIN.b}:</p>
      <div class="eq">${tex(String.raw`g(x) = ${FIN.a}\,f\big(${FIN.b}(x - ${FIN.h})\big) + ${FIN.k}`)}</div>
      <p>The domain [−2, 2] is squeezed by 1/${FIN.b} and shifted ${FIN.h}: [${g(DOMF[0])}, ${g(DOMF[1])}]. The range [−2, 2] is stretched by ${FIN.a} and shifted up ${FIN.k}: [${g(RANF[0])}, ${g(RANF[1])}]. The blue bars on the axes show both.</p>`,
    cam: cam('transform', 15, { az: -6, dy: 0.2 }), lit: 'tfLive', look: {}, scene: 'transform',
    fig: 'g(x) = a·f(b(x − h)) + k',
  },
  {
    kicker: '1.13', title: 'Function model selection and assumption articulation', sub: 'which kind of function fits, and on what domain',
    body: `
      <p class="lede">To model data, choose the kind of function whose pattern of change matches the data’s, then state the assumptions and the domain on which the model makes sense.</p>
      <p>A ball is thrown upward; its height is measured each second (hypothetical data):</p>
      ${rows(['<i>t</i> (s)', ...M.T13.map(String)], [['<i>h</i> (m)', ...M.H13.map(h => g(h))], ['change', ...M.D1_13.map(d => g(d))], ['change of change', ...M.D2_13.map(d => g(d))]])}
      <p>The first differences are not constant, so a linear model is wrong: the dashed line through the first two points predicts ${g(M.lin13(4))} m at <i>t</i> = 4 against the measured ${g(M.H13[4])} m. The second differences are constant, ${g(M.D2_13[0])}, so a quadratic fits exactly:</p>
      <div class="eq">${tex(String.raw`h(t) = -5t^2 + 20t + 1`)}</div>
      <ul class="rules">
        <li><b>linear</b>: roughly constant rate of change;</li>
        <li><b>quadratic</b>: rates changing at a roughly constant rate, or data rising then falling symmetrically about one extreme value;</li>
        <li><b>cubic</b> or higher: more turns, or rates whose own rate changes;</li>
        <li><b>piecewise</b>: different patterns over different stretches of input;</li>
        <li><b>rational</b>: quantities that are inversely proportional, or level off toward a value.</li>
      </ul>
      <p><b>Assumptions.</b> This model ignores air resistance and holds only while the ball is in the air: from the throw to when <i>h</i>(<i>t</i>) = 0, 0 ≤ <i>t</i> ≤ ${f(M.LAND13)}. Outside that domain its outputs (negative heights) mean nothing.</p>`,
    cam: cam('select', 14.5, { az: 6 }), lit: 'selModel', look: {}, scene: 'select',
    fig: 'A line that fails, a parabola that fits',
  },
  {
    kicker: '1.14', title: 'Function model construction and application', sub: 'from a situation to a function, and back',
    body: `
      <p class="lede">Building a model means naming the input, writing the output in terms of it from the situation’s geometry or rules, and finding the domain the situation allows. Then the model answers questions.</p>
      <p>Cut an <i>x</i> × <i>x</i> square from each corner of a ${M.L14} × ${M.W14} inch sheet and fold up the sides. The box is <i>x</i> deep, ${M.L14} − 2<i>x</i> long and ${M.W14} − 2<i>x</i> wide:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} V(x) = x(${M.L14} - 2x)(${M.W14} - 2x) \\ ${M.DOM14[0]} < x < ${M.DOM14[1]} \end{gathered}`)}</div>
      <p>The domain comes from the situation: a cut must have positive size, and the ${M.W14}-inch side runs out at <i>x</i> = ${M.DOM14[1]}. The cubic’s other behavior (negative volumes beyond) is outside the model.</p>
      <ul class="rules">
        <li><b>Largest box</b>: from the graph (or a calculator), the maximum is at <i>x</i> ≈ ${f(M.XMAX14)} in, <i>V</i> ≈ ${f(M.VMAX14, 1)} in³.</li>
        <li><b>A ${M.GOAL14} in³ box</b>: solve <i>V</i>(<i>x</i>) = ${M.GOAL14}. One solution is exact, <i>x</i> = ${g(M.SOL14[0])}: ${g(M.SOL14[0])} · ${M.L14 - 2 * M.SOL14[0]} · ${M.W14 - 2 * M.SOL14[0]} = ${M.GOAL14}. The other is <i>x</i> ≈ ${f(M.SOL14[1])}.</li>
      </ul>
      <p>Other models are built the same way. A polynomial of degree <i>n</i> can be fitted through <i>n</i> + 1 points with distinct inputs; a rational model suits a ratio, like an average cost ${tex.inline(String.raw`C(n) = \dfrac{500 + 3n}{n}`)} dollars per item, whose horizontal asymptote, 3, is the cost per item once the fixed $500 is spread thin. Always report answers in the situation’s units, and check them against its limits.</p>`,
    cam: cam('model', 18.5, { az: -6, dx: 0.5 }), lit: 'mdBox', look: {}, scene: 'model',
    fig: 'An open box and its volume',
  },
];

const r = (x, n = 3) => g(x, n);
const sw = s => s.c;
export const PLATES = {
  // opener
  cubic0: { text: 'A polynomial of degree 3: three linear factors, so three zeros. It rises to a local maximum, falls to a local minimum, then rises for good.', facts: () => [['p(0)', r(M.p0(0))], ['degree', '3']] },
  zeros0: { text: 'Each factor x − a makes a zero at x = a. The graph crosses the x-axis at each one, since each has multiplicity 1.', facts: () => M.ZEROS0.map(z => [`p(${g(z)})`, '0']) },
  sec0: { text: 'The line through the curve at the two ends of an interval. Its slope, the change in output over the change in input, is the average rate of change there.', facts: s => { const a = M.sec0(sw(s)), b = a + M.W0; return [['interval', `[${r(a, 2)}, ${r(b, 2)}]`], ['slope', r(M.aroc(M.p0, a, b), 2)]]; } },
  // 1.1
  tdUp: { text: 'Where f is increasing: a larger input always gives a larger output.', facts: () => [['increasing', `x < ${M.TURN1[0]}, x > ${M.TURN1[1]}`]] },
  tdDown: { text: 'Where f is decreasing: from (−1, 2) down to (1, −2), a larger input gives a smaller output.', facts: () => [['decreasing', `${M.TURN1[0]} < x < ${M.TURN1[1]}`]] },
  tdPt: { text: 'One input and its output. As the input moves right, watch whether the output rises or falls.', facts: s => { const x = M.pt1(sw(s)); return [['x', r(x, 2)], ['f(x)', r(M.f1(x), 2)]]; } },
  // 1.2
  rtCurve: { text: 'f(x) = x²/2. Its rate of change at any x is x itself, so it is steeper the farther right you go.', facts: () => [[`f(${M.A2})`, r(M.f2(M.A2))]] },
  rtPoint: { text: 'The point where the rate of change is wanted. One point alone shows no change; nearby points do.', facts: () => [['point', `(${M.A2}, ${r(M.f2(M.A2))})`]] },
  rtSec: { text: 'Secants over [2 − h, 2] and [2, 2 + h]. The left slope is a little under the rate at 2, the right a little over; both close in as h shrinks.', facts: s => { const h = M.h2(sw(s)); return [['h', r(h)], ['left slope', r(M.aroc(M.f2, M.A2 - h, M.A2))], ['right slope', r(M.aroc(M.f2, M.A2, M.A2 + h))]]; } },
  rtTan: { text: 'The tangent line at (2, 2), y = 2x − 2. Its slope is the rate of change at x = 2.', facts: () => [['slope', `${M.RATE2}`]] },
  // 1.3
  lqLine: { text: 'y = 2x + 1. Its graph is a line: the same rate of change, 2, everywhere.', facts: () => [['slope', `${M.D1L[0]}`]] },
  lqQuad: { text: 'y = x² − 4x + 5 = (x − 2)² + 1. Its vertex (2, 1) is where the changes turn from negative to positive.', facts: () => [['vertex', '(2, 1)']] },
  lqLSteps: { text: 'Each gray run is 1; each red rise is the change in output. On a line they are all equal.', facts: () => [['changes', M.D1L.join(', ')]] },
  lqQSteps: { text: 'On the parabola the rises grow by the same amount each step: the second differences are constant.', facts: () => [['changes', M.D1Q.map(d => g(d)).join(', ')], ['change of change', `${M.D2Q[0]}`]] },
  // 1.4
  p4Curve: { text: 'x⁴/4 − 2x² + 1, an even function of degree 4. Its ends both rise, so it has a global minimum but no global maximum.', facts: () => [['degree', '4'], ['leading coefficient', '1/4']] },
  p4Ext: { text: 'The turning points. At each, the rate of change changes sign: positive to negative at the maximum, negative to positive at the minima.', facts: () => [['local max', `(${M.MAX4}, ${g(M.VMAX4)})`], ['global min', `(±2, ${g(M.VMIN4)})`]] },
  p4Inf: { text: 'Points of inflection. The rate of change stops decreasing and starts increasing (or the reverse), so the graph changes from concave down to concave up.', facts: () => [['x', `±${r(M.INF4)}`], ['y', r(M.p4(M.INF4))]] },
  p4Tan: { text: 'The slope at the moving point: positive where p increases, negative where it decreases, 0 at each turning point.', facts: s => { const x = M.x4(sw(s)); return [['x', r(x, 2)], ['rate of change', r(M.r4(x), 2)]]; } },
  // 1.5
  cxCurve: { text: 'The degree-5 polynomial with the last factor x² + q. At q = 1 it is the page’s example; its graph touches the axis at −2 and crosses at 1.', facts: s => [['q', r(M.q5(sw(s)), 2)], ['degree', `${M.DEG5}`]] },
  cxReal: { text: 'The zeros that never move: −2, from the squared factor (touches), and 1 (crosses). They sit on the real axis of the complex plane too.', facts: () => M.REAL5.map(([z, k]) => [`x = ${g(z)}`, `multiplicity ${k}`]) },
  cxPair: { text: 'The zeros of x² + q. For q < 0 they are real and the graph crosses the axis there; for q > 0 they are a conjugate pair, ±i√q, and the graph never reaches them.', facts: s => { const q = M.q5(sw(s)), { real, v } = M.pair5(q); return [['q', r(q, 2)], ['zeros', real ? `±${r(v, 2)}` : `±${r(v, 2)}i`]]; } },
  // 1.6
  endLead: { text: 'The leading term −x³. Zooming out by s turns −x³ into −(sx)³/s³ = −x³: it looks the same at every scale.', facts: () => [['x → ∞', '−∞'], ['x → −∞', '∞']] },
  endP: { text: 'The polynomial at the current zoom. Its lower terms grow more slowly than x³, so zoomed out far enough they disappear into the leading term.', facts: s => { const z = M.zoom6(sw(s)); return [['window', `|x| ≤ ${r(X6 * z, 1)}`], ['p(x)/(−x³) at the edge', r(M.p6(X6 * z) / M.lead6(X6 * z), 3)]]; } },
  // 1.7
  erLow: { text: '3x/(x² + 1): the bottom outgrows the top, so the outputs shrink toward 0 at both ends.', facts: s => { const x = M.far7(sw(s)); return [['x', `±${r(x, 2)}`], ['r(x)', r(M.r7a(x))]]; } },
  erEq: { text: '(2x² − 1)/(x² + 2): top and bottom grow at the same rate, so the outputs approach the ratio of leading coefficients, 2.', facts: s => { const x = M.far7(sw(s)); return [['x', `±${r(x, 2)}`], ['r(x)', r(M.r7b(x))]]; } },
  erSlant: { text: '(x² + x + 1)/(x − 1): the top is one degree higher, so the graph follows the line y = x + 2. It also has a vertical asymptote at x = 1.', facts: s => { const x = M.far7(sw(s)); return [['r(x) − (x + 2)', r(M.r7c(x) - M.slant11(x))]]; } },
  // 1.8
  r8Sign: { text: 'Red where the graph is above the x-axis, blue where it is below. The color changes only at a zero or an asymptote.', facts: () => [['r(x) ≥ 0', 'x ≤ −2, −1 < x ≤ 1, x > 3']] },
  r8Curve: { text: 'The rational function. Factored, its zeros and asymptotes can be read off directly.', facts: () => [['zeros', M.ZEROS8.map(z => g(z)).join(', ')], ['not in domain', M.VA8.map(z => g(z)).join(', ')]] },
  r8VA: { text: 'x = −1 and x = 3 make the denominator 0 and not the numerator: vertical asymptotes. Equal degrees give the horizontal asymptote y = 1.', facts: () => [['vertical', 'x = −1, x = 3'], ['horizontal', `y = ${M.HA8}`]] },
  r8Zeros: { text: 'The zeros, where the numerator is 0 and the denominator is not. Each has multiplicity 1, so the graph crosses the axis there.', facts: () => M.ZEROS8.map(z => [`r(${g(z)})`, '0']) },
  r8Probe: { text: 'A test input sweeping along. Its output has the sign of the whole interval it is in.', facts: s => { const x = M.x8(sw(s)), y = M.r8(x); return [['x', r(x, 2)], ['r(x)', Number.isFinite(y) ? r(y, 2) : 'undefined']]; } },
  // 1.9
  vaCurve: { text: '4/((x + 1)(x − 2)²): never 0, since the top is 4; it heads to 0 at both ends.', facts: () => [['r(0)', r(M.r9(0))], ['r(3)', r(M.r9(3))]] },
  vaOdd: { text: 'x + 1 changes sign at −1, so the outputs dive to −∞ on the left and climb to ∞ on the right.', facts: s => { const h = M.h9(sw(s)); return [['r(−1 − h)', r(M.r9(-1 - h), 1)], ['r(−1 + h)', r(M.r9(-1 + h), 1)]]; } },
  vaEven: { text: '(x − 2)² is positive on both sides of 2, so the outputs climb to ∞ on both sides.', facts: s => { const h = M.h9(sw(s)); return [['r(2 − h)', r(M.r9(2 - h), 1)], ['r(2 + h)', r(M.r9(2 + h), 1)]]; } },
  // 1.10
  hlCurve: { text: 'The same graph as (x + 3)/(x + 1), with one point taken out at x = 2.', facts: () => [['simplified', '(x + 3)/(x + 1)']] },
  hlHole: { text: 'x − 2 is a factor of both top and bottom, once each, so it cancels. The point (2, 5/3) is missing: r(2) is undefined, but the limit there is 5/3.', facts: () => [['r(2)', 'undefined'], ['limit', r(M.HOLE10[1])]] },
  hlVA: { text: 'x + 1 does not cancel: a vertical asymptote at x = −1. Equal degrees: a horizontal asymptote at y = 1.', facts: () => [['vertical', `x = ${M.VA10}`], ['horizontal', `y = ${M.HA10}`]] },
  hlZero: { text: 'The only zero, −3, from the factor x + 3 left on top.', facts: () => [[`r(${M.ZERO10})`, '0']] },
  hlPts: { text: 'Points closing in on x = 2 from each side. Both heights head to 5/3, the height of the hole.', facts: s => { const h = M.h10(sw(s)); return [['left', r(M.r10(2 - h))], ['right', r(M.r10(2 + h))]]; } },
  // 1.11
  eqCurve: { text: 'The rational function, and its divided form: x + 2 plus a remainder fraction that fades at the ends.', facts: () => [['quotient', 'x + 2'], ['remainder', `${M.REM11}`]] },
  eqSlant: { text: 'The quotient y = x + 2. Far from x = 1 the graph runs alongside it: the slant asymptote.', facts: () => [['slope', `${M.Q11[0]}`], ['intercept', `${M.Q11[1]}`]] },
  eqGap: { text: 'The gap between the curve and the line at the moving x: exactly the remainder term 3/(x − 1), shrinking as x grows.', facts: s => { const x = M.x11(sw(s)); return [['x', r(x, 2)], ['3/(x − 1)', r(M.REM11 / (x - M.D11))]]; } },
  pascal: { text: 'Each number is the sum of the two above it. Row n gives the coefficients of (a + b)ⁿ; row 3, in red, gives (x + 2)³.', facts: () => [['row 3', M.PASCAL[3].join(' ')], ['row 4', M.PASCAL[4].join(' ')]] },
  // 1.12
  tfParent: { text: 'The parent function x³ − 3x, kept to [−2, 2]. On that domain its range is [−2, 2].', facts: () => [['domain', '[−2, 2]'], ['range', '[−2, 2]']] },
  tfLive: { text: 'g(x) = a·f(b(x − h)) + k. The run changes h (right), k (up), a (taller), b (narrower), then sets them back.', facts: s => { const p = M.tf12(sw(s)); return [['h', r(p.h, 2)], ['k', r(p.k, 2)], ['a', r(p.a, 2)], ['b', r(p.b, 2)]]; } },
  tfSpans: { text: 'The domain of g along the x-axis and its range along the y-axis. h and b move the domain; k and a move the range.', facts: s => { const p = M.tf12(sw(s)), d = M.dom12(p), q = M.range12(p); return [['domain', `[${r(d[0], 2)}, ${r(d[1], 2)}]`], ['range', `[${r(q[0], 2)}, ${r(q[1], 2)}]`]]; } },
  // 1.13
  selLine: { text: 'h = 15t + 1, through the first two data points. It assumes a constant rate of change, which the data don’t have.', facts: () => [['predicts h(4)', `${g(M.lin13(4))} m`], ['measured', `${g(M.H13[4])} m`]] },
  selModel: { text: 'h = −5t² + 20t + 1 passes through every data point: the second differences are constant, −10.', facts: () => [['peak', `(2, ${g(M.m13(2))})`], ['lands', `t ≈ ${r(M.LAND13, 2)} s`]] },
  selData: { text: 'Heights measured once a second (hypothetical). Symmetric about t = 2, with one maximum: a sign of a quadratic.', facts: () => M.T13.map((t, i) => [`t = ${t}`, `${g(M.H13[i])} m`]) },
  selDomain: { text: 'The inputs on which the model means something: from the throw, t = 0, to the landing, where h = 0.', facts: () => [['domain', `0 ≤ t ≤ ${r(M.LAND13, 2)}`]] },
  selBall: { text: 'The ball’s height by the model at the moving time.', facts: s => { const t = M.t13(sw(s)); return [['t', `${r(t, 2)} s`], ['h', `${r(M.m13(t), 2)} m`]]; } },
  // 1.14
  mdCurve: { text: 'V(x) = x(12 − 2x)(8 − 2x), a cubic, kept to the domain the box allows, 0 < x < 4.', facts: () => [['V(1)', `${g(M.V14(1))} in³`], ['V(2)', `${g(M.V14(2))} in³`]] },
  mdMax: { text: 'The largest volume, read from the graph: where the rate of change of V turns from positive to negative.', facts: () => [['x', `≈ ${r(M.XMAX14, 2)} in`], ['V', `≈ ${r(M.VMAX14, 1)} in³`]] },
  mdGoal: { text: `The level V = ${M.GOAL14}. It meets the graph twice inside the domain: two different boxes hold ${M.GOAL14} in³.`, facts: () => M.SOL14.map(x => ['x', `${r(x, 2)} in`]) },
  mdPt: { text: 'The current cut and the volume of the box it makes.', facts: s => { const x = M.x14(sw(s)); return [['x', `${r(x, 2)} in`], ['V(x)', `${r(M.V14(x), 1)} in³`]]; } },
  mdBox: { text: 'The box for the current cut: x deep, 12 − 2x long, 8 − 2x wide. The gray outline is the original sheet; the corners are what was cut away.', facts: s => { const x = M.x14(sw(s)); return [['depth', `${r(x, 2)} in`], ['base', `${r(M.L14 - 2 * x, 2)} × ${r(M.W14 - 2 * x, 2)} in`], ['volume', `${r(M.V14(x), 1)} in³`]]; } },
};
