// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = M.KICKS, U = M.URN, NB = M.NB, G = M.GUESS;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Discrete random variables', sub: 'counts, and what to expect of them',
    body: `
      <p class="lede">In 1898 the statistician Ladislaus von Bortkiewicz published a table of soldiers in the Prussian cavalry killed by kicks from their horses. It became the most famous example of a law of rare events.</p>
      <p>Over 20 years in 10 army corps, there are ${M.CY} corps-years. In ${K.years[0]} of them nobody was killed; in ${K.years[1]}, one soldier; in ${K.years[2]}, two; in ${K.years[3]}, three; in ${K.years[4]}, four. That is ${M.TOTAL} deaths, ${f(M.LAMBDA)} per corps-year.</p>
      <p>The red marks in the figure are what the <b>Poisson distribution</b> with mean ${f(M.LAMBDA)} predicts. They were computed from one number, the average, and they match the blue bars almost exactly: ${M.EXPECT.map(e => f(e, 1)).join(', ')} against ${K.years.join(', ')}.</p>
      <p>A <b>random variable</b> turns each outcome of an experiment into a number, like the count of deaths in a corps-year. This chapter describes discrete random variables by their PMFs and CDFs, meets the named distributions that keep recurring (Bernoulli, binomial, hypergeometric, geometric, negative binomial, Poisson), and builds the two numbers that summarize one: its <b>expected value</b> and its <b>variance</b>.</p>`,
    cam: { target: [ST.poisson + 0.2, 3.0, 0], az: -6, el: 5, dist: 46 }, lit: 'expected', look: {}, scene: 'poisson',
    fig: 'Killed by a horse kick',
  },
  {
    kicker: '3.1', title: 'Random variables, PMFs and CDFs', sub: 'outcomes turned into numbers',
    body: `
      <p class="lede">A <b>random variable</b> X is a function from the sample space to the real numbers. It is <b>discrete</b> if its possible values can be listed: <i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, ….</p>
      <p>Roll two dice and let X be their sum. The outcome (3, 5) gives X = 8, and so do (2, 6), (4, 4), (5, 3) and (6, 2).</p>
      <p>The <b>probability mass function</b> (PMF) of X is <i>p</i>(<i>x</i>) = P(X = <i>x</i>). It is never negative, and it adds to 1 over the possible values. For the sum of two dice, counting the 36 equally likely outcomes:</p>
      <div class="eq">${tex(String.raw`P(X = x) = \frac{6 - |x - 7|}{36}, \qquad x = 2, 3, \ldots, 12`)}</div>
      <p>The <b>cumulative distribution function</b> (CDF) is F(<i>x</i>) = P(X ≤ <i>x</i>). For a discrete X it is a staircase: flat between values and jumping by <i>p</i>(<i>x</i>) at each one. It rises from 0 to 1 and never decreases. F(4) = (1 + 2 + 3)/36 = ${f(M.P_SUM_LE4, 3)}.</p>
      <p>The red dots are the share of rolls landing on each sum so far. As rolls pile up they settle on the bars: a PMF is the long-run pattern of a random variable’s values.</p>
      <p>Two random variables can have the same distribution without being equal. If X is the first die and Y the second, X and Y have the same PMF, but X = Y only 1/6 of the time.</p>`,
    cam: { target: [ST.dice - 0.4, 3.0, 0], az: 0, el: 3, dist: 44 }, lit: 'pmf', look: {}, scene: 'dice',
    fig: 'The sum of two dice',
  },
  {
    kicker: '3.2', title: 'Bernoulli and binomial', sub: 'counting successes in n trials',
    body: `
      <p class="lede">A <b>Bernoulli</b> random variable is 1 (a success) with probability <i>p</i> and 0 otherwise. Add up <i>n</i> independent Bernoulli(<i>p</i>) trials and the count of successes is <b>binomial</b>, X ~ Bin(<i>n</i>, <i>p</i>).</p>
      <p>Any particular sequence with <i>k</i> successes has probability <i>p</i><sup><i>k</i></sup>(1 − <i>p</i>)<sup><i>n</i>−<i>k</i></sup>, and there are C(<i>n</i>, <i>k</i>) such sequences:</p>
      <div class="eq">${tex(String.raw`P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}, \qquad k = 0, 1, \ldots, n`)}</div>
      <p>The figure holds <i>n</i> = ${M.BIN.n} and slides <i>p</i> from ${M.BIN.pLo} to ${M.BIN.pHi}. At small <i>p</i> the bars pile up near 0 and lean right; at <i>p</i> = 1/2 they are symmetric; at large <i>p</i> they mirror. The red wedge is the mean, <i>np</i> (proved in 3.6).</p>
      <p><b>Example: guessing.</b> A test has ${G.n} multiple-choice questions with 4 choices each. A student guesses every one, so X ~ Bin(${G.n}, ${G.p}). The most likely score is ${G.n * G.p}, with P(X = 5) = ${f(M.GUESS_5, 3)}. Passing needs ${G.pass}:</p>
      <div class="eq">${tex(String.raw`P(X \ge ${G.pass}) = \sum_{k=${G.pass}}^{${G.n}} \binom{${G.n}}{k} (0.25)^k (0.75)^{${G.n}-k} \approx ${f(M.GUESS_PASS, 4)}`)}</div>
      <p>About 1 in ${Math.round(1 / M.GUESS_PASS)}. If X ~ Bin(<i>n</i>, <i>p</i>), then <i>n</i> − X ~ Bin(<i>n</i>, 1 − <i>p</i>): count the failures instead. And the sum of independent Bin(<i>n</i>, <i>p</i>) and Bin(<i>m</i>, <i>p</i>) is Bin(<i>n</i> + <i>m</i>, <i>p</i>).</p>`,
    cam: { target: [ST.binom - 0.1, 2.4, 0], az: 0, el: 3, dist: 33 }, lit: 'binbars', look: {}, scene: 'binom',
    fig: 'Twenty trials, p sliding',
  },
  {
    kicker: '3.3', title: 'The hypergeometric', sub: 'drawing without replacement',
    body: `
      <p class="lede">An urn holds <i>w</i> white (here red) and <i>b</i> black balls. Draw <i>n</i> without replacement, all subsets equally likely. The number X of red balls drawn is <b>hypergeometric</b>, X ~ HGeom(<i>w</i>, <i>b</i>, <i>n</i>):</p>
      <div class="eq">${tex(String.raw`P(X = k) = \frac{\binom{w}{k}\binom{b}{n-k}}{\binom{w+b}{n}}`)}</div>
      <p>Choose <i>k</i> of the red and <i>n</i> − <i>k</i> of the black, out of all ways to choose <i>n</i>. The figure draws ${U.n} from ${U.w} red and ${U.b} black, over and over.</p>
      <p>The draws are not independent: each red ball drawn makes the next one less likely to be red. So X is not binomial, though its mean is the same, <i>n</i> · <i>w</i>/(<i>w</i> + <i>b</i>) = ${f(M.H_MU, 1)}. Without replacement it is less spread out: variance ${f(M.H_VAR, 3)} against ${f(M.B_VAR, 3)} for Bin(${U.n}, 0.4).</p>
      ${tbl(['<i>k</i>', ...M.HKS], [['HGeom', ...M.HPMF.map(p => f(p, 3))], ['Bin', ...M.BPMF.map(p => f(p, 3))]])}
      <p>When the urn is large compared with the sample, drawing without replacement is nearly the same as with it, and the hypergeometric approaches the binomial. That is why a poll of 1000 people from millions can be treated as binomial.</p>
      <p><b>Aces.</b> The number of aces in a 5-card poker hand is HGeom(4, 48, 5). P(no aces) = C(48, 5)/C(52, 5) = ${f(M.ACES[0], 4)}, so P(at least one) = ${f(1 - M.ACES[0], 4)}. The same formula counts tagged fish in a recapture sample, and defective parts in an inspected batch.</p>`,
    cam: { target: [ST.hyper - 0.6, 3.0, 0], az: 0, el: 3, dist: 38 }, lit: 'hpmf', look: {}, scene: 'hyper',
    fig: 'Six from the urn',
  },
  {
    kicker: '3.4', title: 'Geometric and negative binomial', sub: 'waiting for successes',
    body: `
      <p class="lede">Run independent Bernoulli(<i>p</i>) trials. The number of <b>failures before the first success</b> is <b>geometric</b>, X ~ Geom(<i>p</i>): P(X = <i>k</i>) = (1 − <i>p</i>)<sup><i>k</i></sup><i>p</i>, for <i>k</i> = 0, 1, 2, ….</p>
      <p>Some books count the trials up to and including the first success instead; that is X + 1, with mean 1/<i>p</i>. Read the definition before using a formula.</p>
      <p>The failures before the <i>r</i>-th success are <b>negative binomial</b>, X ~ NBin(<i>r</i>, <i>p</i>). The last trial must be the <i>r</i>-th success, and the other <i>r</i> − 1 successes can be anywhere among the first <i>k</i> + <i>r</i> − 1 trials:</p>
      <div class="eq">${tex(String.raw`P(X = k) = \binom{k + r - 1}{r - 1} p^r (1-p)^k`)}</div>
      <p>The figure shows <i>r</i> = ${NB.r}, <i>p</i> = ${NB.p}. Each run lays out its trials until the third success, then drops a ball on its value of X.</p>
      <p>A negative binomial is a sum of <i>r</i> independent geometrics: the failures before the first success, then before the second, and so on. Each has mean (1 − <i>p</i>)/<i>p</i> = ${f(M.GEO_MU, 1)}, so</p>
      <div class="eq">${tex(String.raw`E(X) = \frac{r(1-p)}{p} = \frac{${NB.r}(${f(1 - NB.p, 1)})}{${NB.p}} = ${f(M.NB_MU, 1)}`)}</div>
      <p><b>Memorylessness.</b> P(X ≥ <i>j</i> + <i>k</i> | X ≥ <i>j</i>) = P(X ≥ <i>k</i>) for a geometric: after <i>j</i> failures, the wait still to come has the same distribution as at the start. Among discrete distributions on 0, 1, 2, … only the geometric has this property.</p>`,
    cam: { target: [ST.nbin - 0.2, 3.0, 0], az: 0, el: 3, dist: 35 }, lit: 'trials', look: {}, scene: 'nbin',
    fig: 'Until the third success',
  },
  {
    kicker: '3.5', title: 'The Poisson distribution', sub: 'rare events in many chances',
    body: `
      <p class="lede">X ~ Pois(λ) if</p>
      <div class="eq">${tex(String.raw`P(X = k) = \frac{e^{-\lambda} \lambda^k}{k!}, \qquad k = 0, 1, 2, \ldots`)}</div>
      <p>These add to 1 because Σ λ<sup><i>k</i></sup>/<i>k</i>! = <i>e</i><sup>λ</sup>. Both the mean and the variance of a Poisson are λ.</p>
      <p><b>The Poisson paradigm.</b> When there are many chances for an event, each unlikely and roughly independent of the others, the number that happen is approximately Poisson with λ the expected number. Emails in an hour, typos on a page, deaths by horse kick.</p>
      <p>In the figure, λ = ${M.TOTAL}/${M.CY} = ${f(M.LAMBDA)} deaths per corps-year, and the expected count for <i>k</i> deaths is ${M.CY} × <i>e</i><sup>−0.61</sup>(0.61)<sup><i>k</i></sup>/<i>k</i>!.</p>
      ${tbl(['deaths', ...K.deaths], [['corps-years', ...K.years], ['Poisson', ...M.EXPECT.map(e => f(e, 1))]])}
      <p>A check that it is Poisson: the data’s variance is ${f(M.K_VAR, 3)}, close to its mean ${f(M.LAMBDA)}.</p>
      <p><b>Approximating the binomial.</b> If <i>n</i> is large and <i>p</i> small, Bin(<i>n</i>, <i>p</i>) ≈ Pois(<i>np</i>). With <i>n</i> = ${M.APPROX.n}, <i>p</i> = ${M.APPROX.p}: P(X = ${M.APPROX.k}) is ${f(M.APPROX_BIN, 4)} exactly and ${f(M.APPROX_POIS, 4)} by Poisson.</p>
      <p><b>Birthdays again.</b> 23 people have C(23, 2) = 253 pairs, each a match with probability 1/365, so the expected number of matching pairs is 253/365 = ${f(M.BDAY_L, 3)}. The pairs are not quite independent, but Poisson says P(no match) ≈ <i>e</i><sup>−${f(M.BDAY_L, 3)}</sup>, giving P(match) ≈ ${f(M.BDAY_APPROX, 3)}. The exact answer from 1.4 is ${f(M.BDAY_EXACT, 3)}.</p>`,
    cam: { target: [ST.poisson + 0.2, 3.0, 0], az: 0, el: 3, dist: 45 }, lit: 'data', look: {}, scene: 'poisson',
    fig: 'A law of small numbers',
  },
  {
    kicker: '3.6', title: 'Expectation and linearity', sub: 'the average, and why sums are easy',
    body: `
      <p class="lede">The <b>expected value</b> of a discrete X is the average of its values, each weighted by its probability:</p>
      <div class="eq">${tex(String.raw`E(X) = \sum_x x\, P(X = x)`)}</div>
      <p>It is the balance point of the PMF, and the long-run average of many independent copies of X.</p>
      <p><b>Linearity.</b> For any random variables X and Y and constant <i>c</i>,</p>
      <div class="eq">${tex(String.raw`E(X + Y) = E(X) + E(Y), \qquad E(cX) = c\,E(X)`)}</div>
      <p>This holds even when X and Y are dependent, and it is the most useful fact about expectation.</p>
      <p><b>Indicators.</b> The indicator I<sub>A</sub> is 1 if A happens and 0 if not, so E(I<sub>A</sub>) = P(A). To find the mean of a count, write it as a sum of indicators and add their probabilities. A binomial is a sum of <i>n</i> Bernoulli(<i>p</i>) indicators, so E(X) = <i>np</i>. A hypergeometric is a sum of <i>n</i> indicators, one per draw, each red with probability <i>w</i>/(<i>w</i> + <i>b</i>); so its mean is the same.</p>
      <p><b>The hat-check problem.</b> ${M.HATS.n} people check their hats, which come back in random order. Let I<sub><i>j</i></sub> indicate that person <i>j</i> gets their own hat; P(I<sub><i>j</i></sub> = 1) = 1/${M.HATS.n}. The number of matches is the sum of the ${M.HATS.n} indicators, so</p>
      <div class="eq">${tex(String.raw`E(\text{matches}) = ${M.HATS.n} \cdot \tfrac{1}{${M.HATS.n}} = 1`)}</div>
      <p>for any number of people. The indicators are dependent (if 9 people match, the 10th must too), but linearity doesn’t care. The figure’s average over ${M.HATS.rounds} rounds is ${f(M.meanSoFar(M.HATS.rounds - 1), 3)}.</p>
      <p>The expected number of distinct birthdays among 23 people, by an indicator for each day of the year: 365(1 − (364/365)<sup>23</sup>) = ${f(M.DISTINCT, 2)}.</p>`,
    cam: { target: [ST.hats + 0.4, 2.6, 0], az: 0, el: 3, dist: 43 }, lit: 'hatsg', look: {}, scene: 'hats',
    fig: 'Hats, handed back',
  },
  {
    kicker: '3.7', title: 'Variance and LOTUS', sub: 'how far from the mean, on average',
    body: `
      <p class="lede">The <b>variance</b> of X is the expected squared distance from its mean, μ = E(X). Its square root is the <b>standard deviation</b>, in the units of X.</p>
      <div class="eq">${tex(String.raw`\operatorname{Var}(X) = E\big((X - \mu)^2\big) = E(X^2) - \mu^2`)}</div>
      <p><b>LOTUS</b> (the law of the unconscious statistician) finds E(<i>g</i>(X)) without finding the distribution of <i>g</i>(X): weight each <i>g</i>(<i>x</i>) by P(X = <i>x</i>).</p>
      <div class="eq">${tex(String.raw`E\big(g(X)\big) = \sum_x g(x)\, P(X = x)`)}</div>
      <p><b>One die.</b> μ = 3.5 and, by LOTUS, E(X<sup>2</sup>) = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6. So Var(X) = 91/6 − 3.5<sup>2</sup> = 35/12 ≈ ${f(M.D_VAR, 3)} and σ ≈ ${f(M.D_SD, 3)}. In the figure each face carries a square of area (<i>x</i> − 3.5)<sup>2</sup>; the variance is their average area.</p>
      <p><b>Rules.</b> Var(<i>a</i>X + <i>b</i>) = <i>a</i><sup>2</sup> Var(X): shifting moves nothing, scaling by <i>a</i> scales distances by |<i>a</i>|. Unlike expectation, variance adds only for <b>independent</b> variables: Var(X + Y) = Var(X) + Var(Y). The sum of two dice has variance 2 × 35/12 = 35/6 ≈ ${f(M.SUM_VAR, 3)}.</p>
      ${tbl(['distribution', 'mean', 'variance'], [['Bern(<i>p</i>)', '<i>p</i>', '<i>p</i>(1 − <i>p</i>)'], ['Bin(<i>n</i>, <i>p</i>)', '<i>np</i>', '<i>np</i>(1 − <i>p</i>)'], ['Geom(<i>p</i>)', '(1 − <i>p</i>)/<i>p</i>', '(1 − <i>p</i>)/<i>p</i><sup>2</sup>'], ['NBin(<i>r</i>, <i>p</i>)', '<i>r</i>(1 − <i>p</i>)/<i>p</i>', '<i>r</i>(1 − <i>p</i>)/<i>p</i><sup>2</sup>'], ['Pois(λ)', 'λ', 'λ']])}
      <p>The binomial’s variance is the sum of <i>n</i> independent Bernoulli variances. The geometric’s comes from LOTUS and a differentiated geometric series.</p>`,
    cam: { target: [ST.spread - 0.6, 2.8, 0], az: 0, el: 3, dist: 40 }, lit: 'squares', look: {}, scene: 'spread',
    fig: 'Squared distances',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  // dice
  pmf: { text: 'The PMF of the sum of two dice: the number of the 36 outcomes with each sum, over 36.', facts: () => [['P(X = 7)', f(M.P_SUM_7, 4)], ['P(X = 2)', f(1 / 36, 4)]] },
  rolls: { text: 'The share of rolls with each sum, so far.', facts: s => { const n = M.rollN(M.clk(s, 'dice')), fr = M.freqAt(n); return [['rolls', `${n}`], ['share of 7s', f(fr[5], 3)], ['P(X = 7)', f(M.P_SUM_7, 3)]]; } },
  cdf: { text: 'The CDF, F(x) = P(X ≤ x): a staircase rising from 0 to 1.', facts: () => [4, 7, 10].map(x => [`F(${x})`, f(M.CSUM[x - 2], 4)]) },
  // binom
  binbars: { text: 'The binomial PMF for n = 20 at the current p.', facts: s => { const p = M.binP(M.clk(s, 'binom')); return [['p', f(p, 3)], ['P(X = 10)', f(M.binomPdf(10, 20, p), 4)], ['mean np', f(20 * p, 2)]]; } },
  binmean: { text: 'The mean of Bin(n, p) is np.', facts: s => { const p = M.binP(M.clk(s, 'binom')); return [['np', f(20 * p, 2)], ['variance np(1 − p)', f(20 * p * (1 - p), 3)]]; } },
  slider: { text: 'p, the probability of success on each trial.', facts: s => [['p', f(M.binP(M.clk(s, 'binom')), 3)]] },
  // hyper
  urn: { text: `${U.w} red and ${U.b} black balls. Each draw takes one out, so later draws depend on earlier ones.`, facts: s => { const c = M.clk(s, 'hyper'), o = M.ORDERS[M.drawIdx(c)], st = Math.min(M.drawStep(c), U.n); return [['drawn', `${st} of ${U.n}`], ['red so far', `${M.redOf(o.slice(0, st))}`]]; } },
  hpmf: { text: 'The hypergeometric PMF: k red among 6 drawn without replacement.', facts: () => M.HPMF.slice(0, 5).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  bpmf: { text: 'The binomial with the same mean: the same draws with replacement. It is more spread out.', facts: () => [['mean', f(M.H_MU, 2)], ['variance, binomial', f(M.B_VAR, 3)], ['variance, hypergeometric', f(M.H_VAR, 3)]] },
  // nbin
  nbars: { text: 'The negative binomial PMF: failures before the 3rd success at p = 0.4.', facts: () => M.NPMF.slice(0, 5).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  nmean: { text: 'The mean, r(1 − p)/p: three geometric waits of (1 − p)/p each.', facts: () => [['E(X)', f(M.NB_MU, 2)], ['Var(X)', f(M.NB_VAR, 2)]] },
  trials: { text: 'One run of trials until the third success.', facts: s => { const g = M.nbAt(M.clk(s, 'nbin')), t = M.RUNS[g.i]; return [['run', `${g.i + 1}`], ['trials so far', `${g.open}`], ['X', g.done ? `${t.length - NB.r}` : '…']]; } },
  // poisson
  data: { text: 'Bortkiewicz’s data: corps-years with 0, 1, 2, 3 and 4 deaths, revealed one by one.', facts: s => { const c = M.countsAt(M.kickN(M.clk(s, 'poisson'))); return K.deaths.map(k => [`${k} deaths`, `${c[k]}`]); } },
  expected: { text: 'What a Poisson model with λ = 0.61 expects in 200 corps-years.', facts: () => K.deaths.map(k => [`${k} deaths`, f(M.EXPECT[k], 1)]) },
  grid: { text: 'The 200 corps-years, one tile each.', facts: s => { const n = M.kickN(M.clk(s, 'poisson')); return [['shown', `${n}`], ['deaths', `${M.YEARS.slice(0, n).reduce((a, b) => a + b, 0)}`]]; } },
  // hats
  people: { text: 'Ten people, each waiting for their own hat.', facts: () => [['people', `${M.HATS.n}`], ['P(person j matches)', '1/10']] },
  hatsg: { text: 'The hats handed back in random order. Red: back on its owner.', facts: s => { const k = M.roundIdx(M.clk(s, 'hats')); return [['round', `${k + 1}`], ['matches', `${M.matches(M.SHUF[k])}`]]; } },
  average: { text: 'The average number of matches over the rounds so far. Its expectation is 1.', facts: s => { const k = M.roundIdx(M.clk(s, 'hats')); return [['rounds', `${k + 1}`], ['average', f(M.meanSoFar(k), 3)]]; } },
  // spread
  die: { text: 'One fair die: each face has probability 1/6.', facts: () => [['E(X)', '3.5'], ['E(X²)', '91/6']] },
  dmean: { text: 'The mean, 3.5: not a value the die can show.', facts: () => [['μ', '3.5']] },
  dsd: { text: 'One standard deviation either side of the mean.', facts: () => [['σ', f(M.D_SD, 4)], ['σ²', f(M.D_VAR, 4)]] },
  squares: { text: 'A square of side |x − 3.5| for each face. Weighted 1/6 each, their average area is the variance.', facts: s => { const k = M.faceAt(M.clk(s, 'spread')), x = M.DIE[k]; return [['face', `${x}`], ['(x − μ)²', f((x - 3.5) ** 2, 2)], ['Var(X)', f(M.D_VAR, 4)]]; } },
};
