// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const HT = M.HT;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Joint distributions', sub: 'two variables at once',
    body: `
      <p class="lede">In 1888 Francis Galton, measuring forearms and heights, described a single number for how closely two measurements move together. He called it “co-relation”; we call it <b>correlation</b>.</p>
      <p>Each red dot in the figure is one draw of a pair (X, Y). X and Y are each standard normal; what changes is how they are tied together. At ρ = 0.9 the cloud is a tight rising streak; at 0 it is round; at −0.9 it falls.</p>
      <p>One variable at a time cannot tell these apart: X alone and Y alone have the same distribution in every frame. What differs is their <b>joint distribution</b>.</p>
      <p>This chapter describes pairs of random variables by their joint, marginal and conditional distributions, measures how they move together with covariance and correlation, adds them by convolution, and computes means and variances by first conditioning on one of them.</p>`,
    cam: { target: [ST.cloud + 0.4, 3.4, 0], az: -8, el: 6, dist: 40 }, lit: 'points', look: {}, scene: 'cloud',
    fig: 'Correlation, from −0.9 to 0.9',
  },
  {
    kicker: '5.1', title: 'Joint and marginal distributions', sub: 'a table of every pair',
    body: `
      <p class="lede">The <b>joint PMF</b> of two discrete random variables is <i>p</i>(<i>x</i>, <i>y</i>) = P(X = <i>x</i>, Y = <i>y</i>), for every pair of values. It is never negative and adds to 1 over all pairs.</p>
      <p>Roll two dice. Let L be the smaller number and H the larger. A pair with L = H, such as (3, 3), comes from one outcome, so its probability is 1/36. A pair with L &lt; H, such as (2, 5), comes from two, (2, 5) and (5, 2), so 2/36. A pair with L &gt; H is impossible. The figure stands a bar on each cell of that table.</p>
      <p>The <b>marginal</b> PMF of one variable is found by adding the joint PMF over the other:</p>
      <div class="eq">${tex(String.raw`P(H = j) = \sum_i P(L = i, H = j) = \frac{2j - 1}{36}, \qquad P(L = i) = \frac{13 - 2i}{36}`)}</div>
      <p>Adding down each column gives the blue bars at the back; adding along each row, the blue bars at the side. The larger die leans high: E(H) = 161/36 = ${f(M.EH, 3)}; the smaller leans low, E(L) = 91/36 = ${f(M.EL, 3)}. They add to 7, because L + H is the sum of the dice.</p>
      <p>For continuous X and Y, the joint PDF <i>f</i>(<i>x</i>, <i>y</i>) gives probability as volume under a surface, and a marginal PDF integrates out the other variable: <i>f</i><sub>X</sub>(<i>x</i>) = ∫ <i>f</i>(<i>x</i>, <i>y</i>) <i>dy</i>.</p>`,
    cam: { target: [ST.grid + 2.4, 1.6, 0.4], az: -12, el: 26, dist: 44 }, lit: 'margH', look: {}, scene: 'grid',
    fig: 'The smaller and larger of two dice',
  },
  {
    kicker: '5.2', title: 'Conditional distributions and independence', sub: 'one variable, given the other',
    body: `
      <p class="lede">Fix the value of one variable and look at the other. The <b>conditional PMF</b> of H given L = <i>i</i> is one slice of the joint table, rescaled to add to 1:</p>
      <div class="eq">${tex(String.raw`P(H = j \mid L = i) = \frac{P(L = i, H = j)}{P(L = i)}`)}</div>
      <p>The red slice in the figure steps through L = 1 to 6, and the board on the right shows it divided by P(L = <i>i</i>). Given L = 2, H is 2 with probability 1/9 and each of 3 to 6 with probability 2/9, so E(H | L = 2) = ${f(M.E_H_GIVEN_L[1], 3)}. Given L = 6, H must be 6.</p>
      <p>X and Y are <b>independent</b> if the joint PMF is the product of the marginals for every pair:</p>
      <div class="eq">${tex(String.raw`P(X = x, Y = y) = P(X = x)\,P(Y = y)`)}</div>
      <p>Equivalently, every conditional distribution of Y given X is the same as the marginal of Y: learning X tells you nothing about Y. L and H fail this. P(L = 6, H = 1) = 0, but P(L = 6) P(H = 1) = (1/36)(1/36) is not 0. The two dice themselves are independent; their smaller and larger are not.</p>
      <p>To check independence, one pair of values where the product rule fails is enough to rule it out. To prove it, the rule must hold everywhere, or follow from how the variables were made, such as separate dice or separate people.</p>`,
    cam: { target: [ST.grid + 3.4, 1.8, 0.4], az: -8, el: 22, dist: 42 }, lit: 'slice', look: {}, scene: 'grid',
    fig: 'A slice of the joint PMF, rescaled',
  },
  {
    kicker: '5.3', title: 'Covariance and correlation', sub: 'how two variables move together',
    body: `
      <p class="lede">The <b>covariance</b> of X and Y measures whether they tend to be above their means together:</p>
      <div class="eq">${tex(String.raw`\operatorname{Cov}(X, Y) = E\big[(X - EX)(Y - EY)\big] = E(XY) - E(X)E(Y)`)}</div>
      <p>Its size depends on the units, so it is scaled into the <b>correlation</b>, Corr(X, Y) = Cov(X, Y)/(SD(X) SD(Y)), which always lies between −1 and 1. It is ±1 only when Y is an exact linear function of X.</p>
      <p>For the smaller and larger of two dice, L·H is the product of the two dice, so E(LH) = 3.5² = ${f(M.ELH, 2)}. Then Cov(L, H) = ${f(M.ELH, 2)} − ${f(M.EL, 4)} × ${f(M.EH, 4)} = ${f(M.COV_LH, 4)}, and with Var(L) = Var(H) = ${f(M.VL, 4)}, Corr(L, H) = 35/73 = ${f(M.CORR_LH, 3)}.</p>
      <p>Covariance is what variances of sums need:</p>
      <div class="eq">${tex(String.raw`\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)`)}</div>
      <p>For the standard normal pair in the figure that is 2 + 2ρ, the line on the right. Heights of two siblings, each with SD ${HT.sx} inches and correlation ${HT.r} (hypothetical numbers), give Var(X + Y) = ${M.VAR_SUM_HT} and Var(X − Y) = ${M.VAR_DIFF_HT}: the difference varies less, because they move together.</p>
      <p>Independent variables have covariance 0, but not the other way round. If Z ~ N(0, 1), then Cov(Z, Z²) = E(Z³) = 0, yet Z² is a function of Z.</p>`,
    cam: { target: [ST.cloud + 0.8, 3.2, 0], az: 0, el: 3, dist: 40 }, lit: 'varsum', look: {}, scene: 'cloud',
    fig: 'The cloud, and the variance of the sum',
  },
  {
    kicker: '5.4', title: 'Sums and convolution', sub: 'the distribution of X + Y',
    body: `
      <p class="lede">If X and Y are independent, the distribution of their sum T = X + Y is a <b>convolution</b>: for each way to split <i>t</i> into <i>x</i> + (<i>t</i> − <i>x</i>), multiply the two probabilities, and add.</p>
      <div class="eq">${tex(String.raw`P(T = t) = \sum_x P(X = x)\,P(Y = t - x), \qquad f_T(t) = \int f_X(x)\,f_Y(t - x)\,dx`)}</div>
      <p>Take two independent Unif(0, 1). The pair (U<sub>1</sub>, U<sub>2</sub>) is spread evenly over the unit square, so P(T ≤ <i>t</i>) is the area of the square below the line <i>u</i><sub>1</sub> + <i>u</i><sub>2</sub> = <i>t</i>. For <i>t</i> ≤ 1 that is a triangle of area <i>t</i>²/2; for <i>t</i> ≥ 1 it is everything but a corner, 1 − (2 − <i>t</i>)²/2.</p>
      <p>Its derivative is the <b>triangular</b> density, rising to a peak at 1. Two flat densities added give a tent. P(T ≤ 0.5) = ${f(M.P_T_LE_HALF, 3)} and P(T ≤ 1.5) = ${f(M.P_T_LE_1_5, 3)}. In the figure the line sweeps across the square and the red pairs below it count toward the area on the right.</p>
      <p>Some families are closed under adding independent members: Pois(λ) + Pois(μ) is Pois(λ + μ), Bin(<i>n</i>, <i>p</i>) + Bin(<i>m</i>, <i>p</i>) is Bin(<i>n</i> + <i>m</i>, <i>p</i>), and N(μ<sub>1</sub>, σ<sub>1</sub>²) + N(μ<sub>2</sub>, σ<sub>2</sub>²) is N(μ<sub>1</sub> + μ<sub>2</sub>, σ<sub>1</sub>² + σ<sub>2</sub>²). Add a third uniform and the tent rounds into three quadratic pieces; keep adding and the shape heads toward the normal (Chapter 6).</p>`,
    cam: { target: [ST.conv - 0.3, 3.2, 0], az: 0, el: 3, dist: 46 }, lit: 'tarea', look: {}, scene: 'conv',
    fig: 'Two uniforms make a triangle',
  },
  {
    kicker: '5.5', title: 'Conditional expectation', sub: 'Adam’s law and Eve’s law',
    body: `
      <p class="lede">E(Y | X) is the average of Y once X is known. It is itself a random variable, a function of X. Averaging it over X gives back the overall mean: <b>Adam’s law</b>, E(Y) = E(E(Y | X)).</p>
      <p>Roll a die, X, and flip X fair coins. Let Y be the number of heads. Given X = <i>x</i>, Y is Bin(<i>x</i>, 1/2), so E(Y | X) = X/2, the red marks in the figure. Then</p>
      <div class="eq">${tex(String.raw`E(Y) = E\!\left(\frac{X}{2}\right) = \frac{3.5}{2} = ${f(M.E_Y, 2)}`)}</div>
      <p>The variance splits in two, <b>Eve’s law</b>: the average spread within each value of X, plus the spread of the means between them.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \operatorname{Var}(Y) &= E\big(\operatorname{Var}(Y \mid X)\big) + \operatorname{Var}\big(E(Y \mid X)\big) \\ &= E\!\left(\frac{X}{4}\right) + \operatorname{Var}\!\left(\frac{X}{2}\right) = ${f(M.E_VAR, 3)} + ${f(M.VAR_E, 3)} = ${f(M.VAR_Y, 3)} \end{aligned}`)}</div>
      <p>Var(Y | X) = X/4 is the binomial variance <i>np</i>(1 − <i>p</i>), and Var(X/2) = (35/12)/4. The blue dots are the trials so far, and the blue line their average, settling toward the dashed level of ${f(M.E_Y, 2)}.</p>
      <p>Working out Y’s PMF by the law of total probability gives the same answers, with seven sums of six terms. Conditioning on what you would most like to know is often the shortest way to a mean.</p>`,
    cam: { target: [ST.adam - 1.2, 3.8, 0], az: 0, el: 3, dist: 38 }, lit: 'condmean', look: {}, scene: 'adam',
    fig: 'A die, then that many coins',
  },
];

export const PLATES = {
  // 5.1, 5.2
  floor: { text: 'The 36 equally likely outcomes of two dice, grouped by their smaller and larger numbers.', facts: () => [['cells with L = H', '6'], ['cells with L < H', '15']] },
  joint: { text: 'The joint PMF of L and H. The bars add to 1.', facts: () => [['P(L = H = 3)', '1/36'], ['P(L = 2, H = 5)', '2/36'], ['P(L = 5, H = 2)', '0']] },
  slice: { text: 'One row of the joint PMF: the pairs with L = i.', facts: s => { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return [['L', `${i}`], ['P(L = i)', `${13 - 2 * i}/36`]]; } },
  margH: { text: 'The marginal PMF of H, the larger die: each column added.', facts: () => [['P(H = 6)', '11/36'], ['P(H = 1)', '1/36'], ['E(H)', f(M.EH, 4)]] },
  margL: { text: 'The marginal PMF of L, the smaller die: each row added.', facts: () => [['P(L = 1)', '11/36'], ['P(L = 6)', '1/36'], ['E(L)', f(M.EL, 4)]] },
  cond: { text: 'The conditional PMF of H given L = i: the slice divided by P(L = i). It adds to 1.', facts: s => { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return [['L', `${i}`], ['P(H = i | L = i)', f(M.condH(i)[i - 1], 3)], ['E(H | L = i)', f(M.E_H_GIVEN_L[i - 1], 3)]]; } },
  // 5.3
  points: { text: 'Draws of a standard bivariate normal pair: X = Z₁, Y = ρZ₁ + √(1 − ρ²) Z₂.', facts: s => { const r = M.rhoAt(M.clk(s, 'cloud')); return [['ρ', f(r, 2)], ['sample r', f(M.corrOf(r), 3)]]; } },
  rhoLine: { text: 'The line y = ρx. For this pair, E(Y | X = x) = ρx: a regression line.', facts: s => [['slope', f(M.rhoAt(M.clk(s, 'cloud')), 2)]] },
  varsum: { text: 'Var(X + Y) = 1 + 1 + 2ρ. Positive correlation adds variance; negative takes it away.', facts: s => { const r = M.rhoAt(M.clk(s, 'cloud')); return [['ρ', f(r, 2)], ['Var(X + Y)', f(2 + 2 * r, 2)], ['Var(X − Y)', f(2 - 2 * r, 2)]]; } },
  // 5.4
  pairs: { text: '400 independent pairs of Unif(0, 1): red if U₁ + U₂ ≤ t.', facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ['share below the line', f(M.belowShare(t), 3)]]; } },
  tline: { text: 'The line u₁ + u₂ = t. The area of the square below it is P(T ≤ t).', facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ['area below', f(M.triCdf(t), 3)]]; } },
  tri: { text: 'The density of T = U₁ + U₂: t for t ≤ 1, then 2 − t.', facts: () => [['peak', 'f(1) = 1'], ['E(T)', '1'], ['Var(T)', '1/6']] },
  tarea: { text: 'The area under the triangle up to t: P(T ≤ t).', facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ['P(T ≤ t)', f(M.triCdf(t), 4)]]; } },
  // 5.5
  trials: { text: 'Each trial: roll the die, flip that many coins, count the heads.', facts: s => { const k = M.trialAt(M.clk(s, 'adam')); return [['trials', `${k}`], ['average Y', f(M.meanY(k), 3)]]; } },
  condmean: { text: 'Given X = x, Y is Bin(x, 1/2), with mean x/2.', facts: () => [['E(Y | X = 1)', '0.5'], ['E(Y | X = 6)', '3'], ['Var(Y | X = x)', 'x/4']] },
  mean: { text: 'E(Y) = E(X/2) = 1.75, by Adam’s law.', facts: () => [['E(Y)', f(M.E_Y, 2)], ['Var(Y)', f(M.VAR_Y, 4)]] },
  avg: { text: 'The average number of heads over the trials so far.', facts: s => { const k = M.trialAt(M.clk(s, 'adam')); return [['trials', `${k}`], ['average', f(M.meanY(k), 3)]]; } },
  coins: { text: 'This trial: the die, and that many coins. Red coins landed heads.', facts: s => { const t = M.TRIALS[M.trialAt(M.clk(s, 'adam')) - 1]; return [['X', `${t.x}`], ['Y', `${t.y}`]]; } },
};
