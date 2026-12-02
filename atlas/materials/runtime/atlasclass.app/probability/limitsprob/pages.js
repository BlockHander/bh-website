// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.APX;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Inequalities and limit theorems', sub: 'why averages settle and sums turn normal',
    body: `
      <p class="lede">Roll one die and every face is equally likely: the distribution is flat. Add two and it is a tent. Add five, ten, thirty, and the shape is unmistakable. It is the bell curve, though nothing in a die is bell-shaped.</p>
      <p>The figure draws the exact distribution of the sum of <i>n</i> dice, shifted and scaled to mean 0 and SD 1, against the standard normal density in red. By <i>n</i> = 5 the two are hard to tell apart.</p>
      <p>That is the <b>central limit theorem</b>, and it is why the normal distribution turns up wherever many small independent pieces add together. Its partner is the <b>law of large numbers</b>: the average of many independent draws settles on the mean.</p>
      <p>This chapter proves both from simple inequalities, Markov’s and Chebyshev’s, which bound a probability using only a mean or a variance. On the way it meets the moment generating function, the tool behind the CLT, and the normal approximation that makes binomial probabilities quick to estimate.</p>`,
    cam: { target: [ST.clt - 0.6, 3.0, 0], az: -6, el: 5, dist: 38 }, lit: 'sumpmf', look: {}, scene: 'clt',
    fig: 'Sums of dice turning normal',
  },
  {
    kicker: '6.1', title: 'Markov and Chebyshev', sub: 'bounds from a mean and a variance',
    body: `
      <p class="lede">If X is never negative and <i>a</i> &gt; 0, <b>Markov’s inequality</b> says</p>
      <div class="eq">${tex(String.raw`P(X \ge a) \le \frac{E(X)}{a}`)}</div>
      <p>The reason: X ≥ <i>a</i> · 1(X ≥ <i>a</i>) always, and taking expectations gives E(X) ≥ <i>a</i> P(X ≥ <i>a</i>). So at most 1/5 of a population can have more than 5 times the average income, whatever the distribution.</p>
      <p>The bound is crude. For X ~ Expo(1), with mean 1, Markov gives P(X ≥ 3) ≤ 1/3, while the truth is e<sup>−3</sup> = ${f(M.P_GE3, 4)}. In the figure, the blue curve 1/<i>a</i> always stays above the red tail e<sup>−<i>a</i></sup>, as it must.</p>
      <p>Apply Markov to (X − μ)², and use the variance: this is <b>Chebyshev’s inequality</b>.</p>
      <div class="eq">${tex(String.raw`P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2}`)}</div>
      <p>Any distribution has at most 1/4 of its probability 2 or more SDs from its mean, and at most 1/9 at 3 or more. For a normal the true share at 2 is ${f(M.NORM2, 4)}; for Expo(1) it is P(X ≥ 3) = ${f(M.P_GE3, 4)}. Chebyshev is loose for any one distribution, but it holds for all of them, which is what makes it useful for proofs.</p>`,
    cam: { target: [ST.ineq + 0.2, 3.2, 0], az: 0, el: 3, dist: 50 }, lit: 'bound', look: {}, scene: 'ineq',
    fig: 'Markov’s bound over the true tail',
  },
  {
    kicker: '6.2', title: 'The law of large numbers', sub: 'averages settle on the mean',
    body: `
      <p class="lede">Let X<sub>1</sub>, X<sub>2</sub>, … be independent with the same distribution, mean μ and variance σ². Their running average is X̄<sub><i>n</i></sub> = (X<sub>1</sub> + ⋯ + X<sub><i>n</i></sub>)/<i>n</i>.</p>
      <p>E(X̄<sub><i>n</i></sub>) = μ, and because the variances of independent terms add, Var(X̄<sub><i>n</i></sub>) = σ²/<i>n</i>. Chebyshev then gives the <b>weak law of large numbers</b>: for any ε &gt; 0,</p>
      <div class="eq">${tex(String.raw`P\big(|\bar X_n - \mu| \ge \varepsilon\big) \le \frac{\sigma^2}{n\varepsilon^2} \to 0`)}</div>
      <p>For a die, σ² = 35/12. After 100 rolls, P(|X̄ − 3.5| ≥ 0.5) ≤ ${f(M.CHEB_100, 4)}. The <b>strong law</b> says more: with probability 1, the sequence X̄<sub><i>n</i></sub> converges to μ.</p>
      <p>The figure shows five runs of ${M.LLN.n} rolls each. Early on they swing widely; by the end they are all close to 3.5: ${M.PATHS.map(p => f(p[M.LLN.n - 1], 2)).join(', ')}.</p>
      <p>The law does not say that a streak of high rolls is “corrected” by low ones later. The dice have no memory. Early excesses are not cancelled, only diluted by the many rolls that follow. Believing otherwise is the <b>gambler’s fallacy</b>.</p>`,
    cam: { target: [ST.lln + 0.8, 3.6, 0], az: 0, el: 3, dist: 38 }, lit: 'path', look: {}, scene: 'lln',
    fig: 'Five runs of running means',
  },
  {
    kicker: '6.3', title: 'Moment generating functions', sub: 'a distribution packed into one function',
    body: `
      <p class="lede">The <b>moment generating function</b> (MGF) of X is <i>M</i>(<i>t</i>) = E(e<sup><i>tX</i></sup>), when it is finite for <i>t</i> in some interval around 0.</p>
      <p>Expand e<sup><i>tX</i></sup> as a power series and take expectations: the coefficients are the moments.</p>
      <div class="eq">${tex(String.raw`M(t) = \sum_{n=0}^{\infty} E(X^n)\,\frac{t^n}{n!}, \qquad M^{(n)}(0) = E(X^n)`)}</div>
      <p>For X ~ Expo(1), <i>M</i>(<i>t</i>) = ∫ e<sup><i>tx</i></sup> e<sup>−<i>x</i></sup> <i>dx</i> = 1/(1 − <i>t</i>) for <i>t</i> &lt; 1. That is the geometric series 1 + <i>t</i> + <i>t</i>² + ⋯, so E(X<sup><i>n</i></sup>) = <i>n</i>!. In the figure the red tangent slides along the curve; at <i>t</i> = 0 its slope is E(X) = 1. The blue curve is the MGF of N(0, 1), e<sup><i>t</i>²/2</sup>, flat at 0 because its mean is 0.</p>
      <p>Two facts make MGFs powerful. If X and Y are independent, the MGF of X + Y is the product, <i>M</i><sub>X</sub>(<i>t</i>) <i>M</i><sub>Y</sub>(<i>t</i>). And an MGF determines its distribution: two variables with the same MGF near 0 have the same distribution.</p>
      <p>Together they settle sums. N(μ<sub>1</sub>, σ<sub>1</sub>²) has MGF e<sup>μ<sub>1</sub><i>t</i> + σ<sub>1</sub>²<i>t</i>²/2</sup>; multiply two of these and the exponents add, so a sum of independent normals is normal. The CLT is proved the same way: the MGF of a standardized sum tends to e<sup><i>t</i>²/2</sup>.</p>`,
    cam: { target: [ST.mgf + 1.2, 3.6, 0], az: 0, el: 3, dist: 40 }, lit: 'tangent', look: {}, scene: 'mgf',
    fig: 'The MGF of Expo(1)',
  },
  {
    kicker: '6.4', title: 'The central limit theorem', sub: 'sums of many pieces are nearly normal',
    body: `
      <p class="lede">Let X<sub>1</sub>, X<sub>2</sub>, … be independent with the same distribution, mean μ and finite variance σ². The <b>central limit theorem</b> says the standardized sum approaches the standard normal:</p>
      <div class="eq">${tex(String.raw`\frac{X_1 + \cdots + X_n - n\mu}{\sigma\sqrt n} \;\to\; N(0, 1) \quad \text{in distribution}`)}</div>
      <p>Equivalently, for large <i>n</i> the sum S<sub><i>n</i></sub> is approximately N(<i>n</i>μ, <i>n</i>σ²), and the mean X̄<sub><i>n</i></sub> approximately N(μ, σ²/<i>n</i>). The shape of the original distribution does not matter, only its mean and variance.</p>
      <p>The figure steps <i>n</i> through ${M.CLT.ns.join(', ')} dice. Each bar is P(S<sub><i>n</i></sub> = <i>s</i>), computed exactly by convolution and drawn as a density on the standardized scale.</p>
      <p><b>Example.</b> Roll 30 dice. The sum has mean 105 and SD √(30 × 35/12) = ${f(Math.sqrt(30 * M.D_VAR), 2)}. The CLT gives P(S ≤ 100) ≈ Φ((100.5 − 105)/${f(Math.sqrt(30 * M.D_VAR), 2)}) = ${f(M.P30_CLT, 4)}; the exact answer is ${f(M.P30_EXACT, 4)}.</p>
      <p>The theorem needs a finite variance. Averages of the Cauchy distribution, which has none, never settle down: the mean of <i>n</i> Cauchy draws is again Cauchy, as spread out as a single draw.</p>`,
    cam: { target: [ST.clt - 0.6, 3.0, 0], az: 0, el: 3, dist: 36 }, lit: 'phi', look: {}, scene: 'clt',
    fig: 'Sums of n dice against the normal',
  },
  {
    kicker: '6.5', title: 'The normal approximation', sub: 'binomial probabilities, quickly',
    body: `
      <p class="lede">A Bin(<i>n</i>, <i>p</i>) is a sum of <i>n</i> independent Bernoulli(<i>p</i>), so by the CLT it is close to N(<i>np</i>, <i>np</i>(1 − <i>p</i>)) when <i>n</i> is large. A common rule asks for <i>np</i> and <i>n</i>(1 − <i>p</i>) both at least 10.</p>
      <p>Flip a fair coin ${A.n} times. X ~ Bin(${A.n}, 1/2), with mean ${M.A_MU} and SD ${M.A_SD}. What is P(X ≥ ${A.cut})?</p>
      <p>Each value <i>k</i> of X is a bar from <i>k</i> − ½ to <i>k</i> + ½. To match the bars from ${A.cut} up, the normal area should start at ${A.cut - 0.5}: the <b>continuity correction</b>.</p>
      <div class="eq">${tex(String.raw`P(X \ge ${A.cut}) \approx P\!\left(Z \ge \frac{${A.cut - 0.5} - ${M.A_MU}}{${M.A_SD}}\right) = 1 - \Phi(${(A.cut - 0.5 - M.A_MU) / M.A_SD}) = ${f(M.P60.cc, 4)}`)}</div>
      <p>The exact binomial sum is ${f(M.P60.exact, 4)}. Without the correction, P(Z ≥ ${(A.cut - M.A_MU) / M.A_SD}) = ${f(M.P60.raw, 4)}, noticeably too small. The figure moves the cut from ${A.lo} to ${A.hi} and compares all three.</p>
      <p>When <i>p</i> is small and <i>n</i> large, with <i>np</i> moderate, the Poisson approximation of Chapter 3 is better than the normal one.</p>`,
    cam: { target: [ST.approx - 0.6, 3.4, 0], az: 0, el: 3, dist: 40 }, lit: 'narea', look: {}, scene: 'approx',
    fig: 'Bin(100, ½) and the normal',
  },
];

export const PLATES = {
  // 6.1
  edens: { text: 'The density of Expo(1), e^(−x): nonnegative, with mean 1.', facts: () => [['E(X)', '1'], ['SD(X)', '1']] },
  etail: { text: 'The true tail, P(X ≥ a) = e^(−a).', facts: s => { const a = M.aAt(M.clk(s, 'ineq')); return [['a', f(a, 2)], ['P(X ≥ a)', f(M.tailE(a), 4)]]; } },
  bound: { text: 'Markov’s bound E(X)/a = 1/a: it holds for every nonnegative X with mean 1.', facts: s => { const a = M.aAt(M.clk(s, 'ineq')); return [['a', f(a, 2)], ['bound', f(M.markov(a), 4)], ['true', f(M.tailE(a), 4)]]; } },
  truth: { text: 'The true tail of Expo(1), e^(−a), for comparison.', facts: () => [['P(X ≥ 3)', f(M.P_GE3, 4)], ['Markov at 3', f(M.MARKOV3, 4)]] },
  // 6.2
  path: { text: 'The running mean of one sequence of die rolls.', facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [['n', `${n}`], ['mean so far', f(M.PATHS[0][n - 1], 3)]]; } },
  paths: { text: 'Four more independent runs.', facts: s => { const n = M.llnN(M.clk(s, 'lln')); return M.PATHS.slice(1).map((p, i) => [`run ${i + 2}`, f(p[n - 1], 3)]); } },
  mu: { text: 'The mean of one roll, 3.5.', facts: () => [['μ', '3.5'], ['σ²', '35/12']] },
  // 6.3
  mgfe: { text: 'The MGF of Expo(1): 1/(1 − t) for t < 1. It is infinite past t = 1.', facts: () => [['M(0)', '1'], ['M(0.5)', '2'], ['E(Xⁿ)', 'n!']] },
  mgfn: { text: 'The MGF of N(0, 1): e^(t²/2).', facts: () => [['E(Z)', '0'], ['E(Z²)', '1']] },
  tangent: { text: 'The tangent to M at t. Its slope at t = 0 is the mean.', facts: s => { const t = M.tAt(M.clk(s, 'mgf')); return [['t', f(t, 2)], ['M(t)', f(M.mgfE(t), 3)], ['M′(t)', f(M.dmgfE(t), 3)]]; } },
  // 6.4
  sumpmf: { text: 'The exact PMF of the sum of n dice, standardized: each bar has area P(Sₙ = s).', facts: s => { const n = M.nAt(M.clk(s, 'clt')); return [['n', `${n}`], ['mean', f(3.5 * n, 1)], ['SD', f(Math.sqrt(M.D_VAR * n), 3)]]; } },
  phi: { text: 'The standard normal density.', facts: () => [['φ(0)', f(M.normPdf(0), 4)]] },
  // 6.5
  binbars: { text: 'The PMF of Bin(100, 1/2), below the cut.', facts: () => [['mean', `${M.A_MU}`], ['SD', `${M.A_SD}`]] },
  binTail: { text: 'The bars at or past the cut. Their sum is the exact P(X ≥ cut).', facts: s => { const c = M.cutAt(M.clk(s, 'approx')); return [['cut', `${c}`], ['exact', f(M.exactGE(c), 4)]]; } },
  ncurve: { text: 'The normal density with mean 50 and SD 5.', facts: () => [['μ', `${M.A_MU}`], ['σ', `${M.A_SD}`]] },
  narea: { text: 'The normal area from cut − ½: the continuity-corrected estimate.', facts: s => { const c = M.cutAt(M.clk(s, 'approx')); return [['cut', `${c}`], ['corrected', f(M.ccGE(c), 4)], ['uncorrected', f(M.rawGE(c), 4)], ['exact', f(M.exactGE(c), 4)]]; } },
};
