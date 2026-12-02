// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const B = M.BUS, IQ = M.IQ, PP = M.PP;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Continuous random variables', sub: 'density, area and change of variables',
    body: `
      <p class="lede">In 1733 Abraham de Moivre found that the binomial, for many trials, is close to a smooth bell-shaped curve. Gauss later used the same curve for errors in astronomical measurements, and it became the <b>normal distribution</b>.</p>
      <p>A continuous random variable can take any value in an interval: a height, a waiting time, an error. The chance of any single exact value is 0, so it is described instead by a <b>density</b>, and probability is the <b>area</b> under it.</p>
      <p>The figure is the standard normal density. The red band is the area within 1, 2 and 3 standard deviations of the mean: ${f(100 * M.WITHIN[0], 1)}%, ${f(100 * M.WITHIN[1], 1)}% and ${f(100 * M.WITHIN[2], 1)}% of the whole.</p>
      <p>This chapter builds PDFs and CDFs, expectation by integration, the uniform and why it can make any other distribution, the exponential and its lack of memory, the normal, functions of a random variable, and the Poisson process that ties the exponential to the Poisson count.</p>`,
    cam: { target: [ST.normal - 1.0, 2.8, 0], az: -6, el: 5, dist: 40 }, lit: 'band', look: {}, scene: 'normal',
    fig: 'The bell curve',
  },
  {
    kicker: '4.1', title: 'PDFs and CDFs', sub: 'probability as area under a curve',
    body: `
      <p class="lede">A random variable X is <b>continuous</b> if it has a <b>probability density function</b> (PDF) <i>f</i>: a function with <i>f</i>(<i>x</i>) ≥ 0 and total area 1, such that</p>
      <div class="eq">${tex(String.raw`P(a < X < b) = \int_a^b f(x)\,dx`)}</div>
      <p>A density is not a probability. It can be bigger than 1; only areas under it are probabilities. Any single point has area 0, so P(X = <i>a</i>) = 0, and &lt; and ≤ give the same answer.</p>
      <p>Take <i>f</i>(<i>x</i>) = ¾ <i>x</i>(2 − <i>x</i>) on [0, 2]. Its area is ¾ (4 − 8/3) = 1. The <b>CDF</b> F(<i>x</i>) = P(X ≤ <i>x</i>) is the area from the left up to <i>x</i>:</p>
      <div class="eq">${tex(String.raw`F(x) = \int_0^x \tfrac34 t(2-t)\,dt = \frac{3x^2 - x^3}{4}, \qquad 0 \le x \le 2`)}</div>
      <p>In the figure the red area sweeps across the PDF and the dot on the right climbs the CDF to the same number. Going back, the PDF is the slope of the CDF: <i>f</i> = F′. So P(${M.A1} &lt; X &lt; ${M.B1}) = F(${M.B1}) − F(${M.A1}) = ${f(M.P_AB, 4)}.</p>
      <p>Expectation is a sum turned into an integral, and LOTUS works the same way:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} E(X) &= \int x f(x)\,dx = ${M.E1} \\ E(X^2) &= \int x^2 f(x)\,dx = ${f(M.EX2_1, 1)} \\ \operatorname{Var}(X) &= E(X^2) - (EX)^2 = ${f(M.VAR1, 1)} \end{aligned}`)}</div>`,
    cam: { target: [ST.pdf - 0.4, 3.0, 0], az: 0, el: 3, dist: 46 }, lit: 'area', look: {}, scene: 'pdf',
    fig: 'Area under the PDF, height on the CDF',
  },
  {
    kicker: '4.2', title: 'The uniform and universality', sub: 'one uniform makes any distribution',
    body: `
      <p class="lede">X is <b>uniform</b> on (<i>a</i>, <i>b</i>) if its density is flat: <i>f</i>(<i>x</i>) = 1/(<i>b</i> − <i>a</i>) on the interval. Probability is proportional to length. Its mean is the midpoint, (<i>a</i> + <i>b</i>)/2, and its variance (<i>b</i> − <i>a</i>)²/12.</p>
      <p>The uniform on (0, 1) is the raw material for every other distribution. <b>Universality of the uniform:</b> if F is a continuous, increasing CDF and U ~ Unif(0, 1), then</p>
      <div class="eq">${tex(String.raw`X = F^{-1}(U) \ \text{has CDF } F, \qquad \text{because } P(F^{-1}(U) \le x) = P(U \le F(x)) = F(x)`)}</div>
      <p>The other direction holds too: if X has CDF F, then F(X) is Unif(0, 1).</p>
      <p>The figure does this for the exponential with CDF F(<i>x</i>) = 1 − e<sup>−<i>x</i></sup>. Solving <i>u</i> = 1 − e<sup>−<i>x</i></sup> gives <i>x</i> = −ln(1 − <i>u</i>). Each red ball starts at a uniform height <i>u</i> on the left, runs across to the curve and drops to the <i>x</i> below. ${M.UNI.n} uniform draws pile into a histogram shaped like e<sup>−<i>x</i></sup>.</p>
      <p>This is how computers simulate: a random number generator gives uniforms, and the inverse CDF turns them into anything else. The median of Expo(1) is F<sup>−1</sup>(0.5) = ln 2 = ${f(M.MEDIAN_E, 3)}.</p>`,
    cam: { target: [ST.universal - 1.9, 1.0, 0], az: 0, el: 3, dist: 42 }, lit: 'udraws', look: {}, scene: 'universal',
    fig: 'Uniform heights through the inverse CDF',
  },
  {
    kicker: '4.3', title: 'The exponential', sub: 'waiting times with no memory',
    body: `
      <p class="lede">X ~ Expo(λ) has density λe<sup>−λ<i>x</i></sup> for <i>x</i> &gt; 0, so P(X &gt; <i>x</i>) = e<sup>−λ<i>x</i></sup>. Its mean is 1/λ and its variance 1/λ². It models waiting times: for a call, a decay, a failure.</p>
      <p>Take a bus whose wait is exponential with mean ${B.mean} minutes, λ = 1/${B.mean}. The chance of waiting more than ${B.s} minutes is e<sup>−1</sup> = ${f(M.P_GT10, 4)}, and the median wait is ${B.mean} ln 2 = ${f(B.mean * M.MEDIAN_E, 2)} minutes, shorter than the mean.</p>
      <p>Now say you have already waited ${B.s} minutes. The exponential is <b>memoryless</b>:</p>
      <div class="eq">${tex(String.raw`P(X > ${B.s + B.t} \mid X > ${B.s}) = \frac{e^{-${B.s + B.t}/${B.mean}}}{e^{-${B.s}/${B.mean}}} = e^{-${B.t}/${B.mean}} = P(X > ${B.t}) = ${f(M.P_GT15_GIVEN_10, 4)}`)}</div>
      <p>The time already waited makes no difference. The figure shows why: take the red tail of the density past ${B.s}, slide it back ${B.s} minutes and stretch it by 1/P(X &gt; ${B.s}) = e. It lands exactly on the whole curve. Given that you have waited, the rest of the wait is a fresh Expo(1/${B.mean}).</p>
      <p>The exponential is the only continuous distribution with this property. Lifetimes of light bulbs and people are not memoryless (they wear out), but the time until the next radioactive decay is.</p>`,
    cam: { target: [ST.expo - 0.2, 3.2, 0], az: 0, el: 3, dist: 43 }, lit: 'tail', look: {}, scene: 'expo',
    fig: 'The tail is the whole curve again',
  },
  {
    kicker: '4.4', title: 'The normal distribution', sub: 'the bell curve and the 68–95–99.7 rule',
    body: `
      <p class="lede">The <b>standard normal</b> Z ~ N(0, 1) has density φ(<i>z</i>) = e<sup>−<i>z</i>²/2</sup>/√(2π). Its CDF Φ has no formula in elementary functions; it is tabulated, or computed.</p>
      <p>The normal with mean μ and standard deviation σ is X = μ + σZ, written N(μ, σ²). To find a probability, <b>standardize</b>: subtract the mean and divide by σ.</p>
      <div class="eq">${tex(String.raw`P(X \le x) = \Phi\!\left(\frac{x - \mu}{\sigma}\right)`)}</div>
      <p>IQ scores are scaled to N(${IQ.mu}, ${IQ.sd}²). A score above ${IQ.cut} is <i>z</i> = (${IQ.cut} − ${IQ.mu})/${IQ.sd} = ${(IQ.cut - IQ.mu) / IQ.sd} standard deviations up, so P(X &gt; ${IQ.cut}) = 1 − Φ(2) = ${f(M.P_IQ, 4)}: about 1 person in ${Math.round(1 / M.P_IQ)}.</p>
      <p>The band in the figure steps through ±1σ, ±2σ and ±3σ: ${f(100 * M.WITHIN[0], 2)}%, ${f(100 * M.WITHIN[1], 2)}% and ${f(100 * M.WITHIN[2], 2)}%. The exact 95% point is Φ<sup>−1</sup>(0.975) = ${f(M.Z95, 2)}.</p>
      <p>The normal is symmetric, so Φ(−<i>z</i>) = 1 − Φ(<i>z</i>). A sum of independent normals is normal, with the means and the variances added. And by the central limit theorem (Chapter 6), a sum of many independent pieces of almost any shape is nearly normal, which is why the bell curve is everywhere.</p>`,
    cam: { target: [ST.normal - 1.0, 2.8, 0], az: 0, el: 3, dist: 36 }, lit: 'band', look: {}, scene: 'normal',
    fig: 'Within 1, 2 and 3 standard deviations',
  },
  {
    kicker: '4.5', title: 'Functions of a random variable', sub: 'the CDF method and change of variables',
    body: `
      <p class="lede">If X is continuous and Y = <i>g</i>(X), the density of Y is not <i>f</i><sub>X</sub>(<i>g</i>(<i>x</i>)). The safe way to find it is through the CDF.</p>
      <p>Let X ~ Unif(0, 1) and Y = X². For 0 &lt; <i>y</i> &lt; 1,</p>
      <div class="eq">${tex(String.raw`F_Y(y) = P(X^2 \le y) = P(X \le \sqrt y) = \sqrt y, \qquad f_Y(y) = F_Y'(y) = \frac{1}{2\sqrt y}`)}</div>
      <p>So P(Y &lt; 0.25) = P(X &lt; 0.5) = ${f(M.P_Y_LT_QUARTER, 1)}: half the squares land in the bottom quarter. Squaring a number below 1 makes it smaller, and more so near 0, so the draws pile up there. In the figure each red ball rises from a uniform <i>x</i> to the curve and turns left to its <i>y</i> = <i>x</i>²; the blue bars to the left are the histogram of Y, under the curve 1/(2√<i>y</i>).</p>
      <p>For an increasing (or decreasing) <i>g</i> with inverse <i>x</i> = <i>g</i><sup>−1</sup>(<i>y</i>), this gives the <b>change of variables</b> formula:</p>
      <div class="eq">${tex(String.raw`f_Y(y) = f_X(x) \left| \frac{dx}{dy} \right|`)}</div>
      <p>Here <i>dx</i>/<i>dy</i> = 1/(2√<i>y</i>). For a mean alone, no density is needed: LOTUS gives E(Y) = ∫<sub>0</sub><sup>1</sup> <i>x</i>² <i>dx</i> = 1/3 = ${f(M.E_Y, 3)}. That is not (EX)² = 1/4: in general E(<i>g</i>(X)) ≠ <i>g</i>(E X).</p>`,
    cam: { target: [ST.transform - 1.0, 3.2, 0], az: 0, el: 3, dist: 45 }, lit: 'yhist', look: {}, scene: 'transform',
    fig: 'Squaring uniform draws',
  },
  {
    kicker: '4.6', title: 'The Poisson process', sub: 'exponential gaps and Poisson counts',
    body: `
      <p class="lede">A <b>Poisson process</b> with rate λ is a stream of arrivals in time where the number in any interval of length <i>t</i> is Pois(λ<i>t</i>), and the counts in disjoint intervals are independent.</p>
      <p>The same process can be described by its gaps. The time to the first arrival is longer than <i>t</i> exactly when there are no arrivals in [0, <i>t</i>], so</p>
      <div class="eq">${tex(String.raw`P(T_1 > t) = P(N_t = 0) = e^{-\lambda t}`)}</div>
      <p>The first wait is Expo(λ), and by memorylessness every later gap is a fresh, independent Expo(λ). The <i>n</i>th arrival time is a sum of <i>n</i> of them, a Gamma(<i>n</i>, λ).</p>
      <p>The figure simulates an hour at λ = ${PP.rate} a minute: ${M.ARRIVALS.length} arrivals (the expected count is ${PP.rate * PP.minutes}), with mean gap ${f(M.MEAN_GAP, 3)} minutes against 1/${PP.rate} = ${f(1 / PP.rate, 3)}. On the right, the blue bars count the minutes with 0, 1, 2, … arrivals, and the red marks are what 60 independent Pois(${PP.rate}) counts are expected to give.</p>
      <p>P(no arrival in a given minute) = e<sup>−${PP.rate}</sup> = ${f(M.P_NONE_MIN, 4)}, and P(a gap longer than half a minute) = e<sup>−1.5</sup> = ${f(M.P_GAP_GT_HALF, 4)}. Calls to a help line, clicks on a Geiger counter and goals in a match are often modeled this way.</p>`,
    cam: { target: [ST.process, 3.0, 0], az: 0, el: 3, dist: 52 }, lit: 'arrivals', look: {}, scene: 'process',
    fig: 'An hour of arrivals',
  },
];

export const PLATES = {
  // 4.1
  density: { text: 'The PDF f(x) = ¾ x(2 − x) on [0, 2]. Its total area is 1; its height is a density, not a probability.', facts: () => [['f(1)', '0.75'], ['E(X)', `${M.E1}`], ['Var(X)', f(M.VAR1, 1)]] },
  area: { text: 'The area under f up to x: P(X ≤ x).', facts: s => { const x = M.pdfX(M.clk(s, 'pdf')); return [['x', f(x, 2)], ['P(X ≤ x)', f(M.cdf1(x), 4)]]; } },
  cdfc: { text: 'The CDF, F(x) = (3x² − x³)/4. It rises from 0 to 1, and its slope at each x is f(x).', facts: () => [[`F(${M.A1})`, f(M.cdf1(M.A1), 4)], [`F(${M.B1})`, f(M.cdf1(M.B1), 4)], [`P(${M.A1} < X < ${M.B1})`, f(M.P_AB, 4)]] },
  // 4.2
  ecdf: { text: 'The CDF of Expo(1), F(x) = 1 − e^(−x). Read backward, it turns a height u into x = −ln(1 − u).', facts: () => [['F⁻¹(0.5)', f(M.MEDIAN_E, 4)], ['F⁻¹(0.9)', f(M.toExpo(0.9), 4)]] },
  ehist: { text: 'The histogram of x = −ln(1 − u) over the draws so far, scaled as a density, against e^(−x).', facts: s => { const k = M.landedU(M.uniT(M.clk(s, 'universal'))); return [['draws', `${k}`], ['mean so far', k ? f(M.XS.slice(0, k).reduce((a, b) => a + b, 0) / k, 3) : '–'], ['E(X)', '1']]; } },
  udraws: { text: 'Uniform draws u on (0, 1): each runs across to the CDF at height u, then drops to its x.', facts: () => [['draws', `${M.UNI.n}`], ['distribution', 'Unif(0, 1)']] },
  // 4.3
  epdf: { text: `The density of a wait with mean ${B.mean} minutes: λe^(−λx), λ = 1/${B.mean}.`, facts: () => [['mean', `${B.mean} min`], ['median', `${f(B.mean * M.MEDIAN_E, 2)} min`], ['sd', `${B.mean} min`]] },
  tail: { text: `The part of the density past ${B.s} minutes. Slid back and stretched by e, it is the whole curve: the wait has no memory.`, facts: () => [[`P(X > ${B.s})`, f(M.P_GT10, 4)], [`P(X > ${B.s + B.t} | X > ${B.s})`, f(M.P_GT15_GIVEN_10, 4)], [`P(X > ${B.t})`, f(M.P_GT5, 4)]] },
  // 4.4
  npdf: { text: 'The standard normal density, φ(z) = e^(−z²/2)/√(2π). Below the axis, the same points on the IQ scale N(100, 15²).', facts: () => [['φ(0)', f(M.normPdf(0), 4)], [`P(IQ > ${IQ.cut})`, f(M.P_IQ, 4)]] },
  band: { text: 'The area within k standard deviations of the mean.', facts: s => { const k = M.bandK(M.clk(s, 'normal')); return [['k', `${k}`], ['P(|Z| < k)', f(M.WITHIN[k - 1], 4)], ['IQ range', `${IQ.mu - k * IQ.sd} to ${IQ.mu + k * IQ.sd}`]]; } },
  // 4.5
  square: { text: 'y = x²: each x in (0, 1) goes to a smaller y.', facts: () => [['F_Y(y)', '√y'], ['P(Y < 0.25)', f(M.P_Y_LT_QUARTER, 2)]] },
  yhist: { text: 'The histogram of Y = X² over the draws so far, as a density, against 1/(2√y).', facts: s => { const k = M.landedT(M.trT(M.clk(s, 'transform'))); return [['draws', `${k}`], ['mean so far', k ? f(M.TYS.slice(0, k).reduce((a, b) => a + b, 0) / k, 3) : '–'], ['E(Y)', f(M.E_Y, 3)]]; } },
  xdraws: { text: 'Uniform draws of X on (0, 1).', facts: () => [['draws', `${M.TR.n}`], ['E(X)', '0.5'], ['(EX)²', '0.25']] },
  // 4.6
  timeline: { text: 'An hour, in rows of ten minutes, with a tick each minute.', facts: s => [['minutes', `${Math.floor(M.ppT(M.clk(s, 'process')))}`]] },
  arrivals: { text: `Arrivals at rate ${PP.rate} a minute. The gaps between them are independent Expo(${PP.rate}).`, facts: s => { const T = M.ppT(M.clk(s, 'process')); return [['arrivals so far', `${M.ARRIVALS.filter(t => t < T).length}`], ['mean gap', f(M.MEAN_GAP, 3)], ['1/λ', f(1 / PP.rate, 3)]]; } },
  counts: { text: 'The number of minutes with 0, 1, 2, … arrivals, over the minutes so far.', facts: s => { const h = M.histPP(M.ppT(M.clk(s, 'process'))); return [0, 2, 3, 4].map(k => [`${k} arrivals`, `${h[k]}`]); } },
  ppois: { text: `What 60 independent Pois(${PP.rate}) counts are expected to give.`, facts: () => [0, 2, 3, 4].map(k => [`${k} arrivals`, f(60 * M.pois(k, PP.rate), 1)]) },
};
