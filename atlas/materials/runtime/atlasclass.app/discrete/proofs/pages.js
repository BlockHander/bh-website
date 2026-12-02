// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const [m7, m5] = M.ODD;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Proofs and induction', sub: 'why checking examples is not enough',
    body: `
      <p class="lede">In 1772 Leonhard Euler noticed that ${t('n^2 + n + 41')} gives a prime for <i>n</i> = 0, 1, 2, 3, … The figure plots each value as a bar, blue while it is prime.</p>
      <p>It stays prime for 40 values in a row, <i>n</i> = 0 to ${M.FIRST_FAIL - 1}. Then at <i>n</i> = ${M.FIRST_FAIL} it gives ${M.FAIL_VAL} = ${M.FAIL_ROOT} × ${M.FAIL_ROOT}. (It had to fail by then: at <i>n</i> = 40 the formula is 40 · 41 + 41 = 41 · 41.)</p>
      <p>Forty confirming examples did not make the claim “always prime” true. A <b>proof</b> is an argument that a statement holds in every case, built from definitions, axioms and statements already proved, with each step following by a rule of inference (Chapter 1).</p>
      <p>This chapter is a toolkit of proof methods: direct proof (2.1), proof by contrapositive and by contradiction (2.2), mathematical induction (2.3) and strong induction (2.4), and how an induction can go wrong (2.5).</p>`,
    cam: cam('open'), lit: 'bars', look: {}, scene: 'open',
    fig: 'Prime, prime, prime … not prime',
  },
  {
    kicker: '2.1', title: 'Direct proof', sub: 'from the hypothesis, step by step, to the conclusion',
    body: `
      <p class="lede">To prove <i>p</i> → <i>q</i> directly, assume <i>p</i> and use definitions and known facts to reach <i>q</i>.</p>
      <p>The definitions carry the proof. An integer <i>n</i> is <b>even</b> if ${t('n = 2k')} for some integer <i>k</i>, and <b>odd</b> if ${t('n = 2k + 1')}.</p>
      <p><b>Claim.</b> The sum of two odd integers is even.</p>
      <p><b>Proof.</b> Let the odd integers be ${t('2a + 1')} and ${t('2b + 1')}, with <i>a</i> and <i>b</i> integers. Then</p>
      <div class="eq">${tex(String.raw`(2a + 1) + (2b + 1) = 2a + 2b + 2 = 2(a + b + 1).`)}</div>
      <p>Since ${t('a + b + 1')} is an integer, the sum is even. ∎</p>
      <p>The figure draws it for ${m7} and ${m5}: each odd number is pairs of units with one left over (red). Put together, the two leftovers make one more pair: ${m7} + ${m5} = ${M.SUM} = 2 · ${M.SUM / 2}. The picture is one case; the algebra covers every <i>a</i> and <i>b</i> at once.</p>
      <p>Notice the names: two <i>different</i> letters, <i>a</i> and <i>b</i>. Writing both odds as ${t('2k + 1')} would silently assume they are equal, and prove only that ${t('n + n')} is even.</p>`,
    cam: cam('direct'), lit: 'odds', look: {}, scene: 'direct',
    fig: 'Odd plus odd',
  },
  {
    kicker: '2.2', title: 'Contrapositive and contradiction', sub: 'proving a statement by its other face',
    body: `
      <p class="lede">When a direct proof stalls, two indirect methods help.</p>
      <p><b>Proof by contrapositive.</b> Since <i>p</i> → <i>q</i> ≡ ¬<i>q</i> → ¬<i>p</i> (1.2), prove the second instead. <b>Claim:</b> if ${t('n^2')} is even, then <i>n</i> is even. <b>Proof:</b> suppose <i>n</i> is odd, ${t('n = 2k + 1')}. Then ${t('n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1')} is odd. So an odd <i>n</i> gives an odd ${t('n^2')}, which is the contrapositive. ∎</p>
      <p><b>Proof by contradiction.</b> Assume the statement is false and derive something impossible. <b>Claim:</b> ${t(String.raw`\sqrt{2}`)} is irrational. <b>Proof:</b> suppose ${t(String.raw`\sqrt{2} = a/b`)} in lowest terms. Then ${t('a^2 = 2b^2')}, so ${t('a^2')} is even, so <i>a</i> is even (the claim just proved): ${t('a = 2c')}. Then ${t('4c^2 = 2b^2')}, so ${t('b^2 = 2c^2')} and <i>b</i> is even too. Both even contradicts lowest terms. ∎</p>
      <p><b>Euclid’s proof that there are infinitely many primes</b> (Elements, Book IX, Proposition 20) is the other classic. Suppose the primes were only ${t('p_1, \\dots, p_k')}. Let ${t('N = p_1 p_2 \\cdots p_k + 1')}. Dividing <i>N</i> by any ${t('p_i')} leaves remainder 1, so none of them divides <i>N</i>. But <i>N</i> &gt; 1 has some prime factor, which is not on the list: a contradiction.</p>
      ${tbl(['primes used', '<i>N</i>', 'factors of <i>N</i>'], M.EUCLID.map(([k, N, f]) => [M.PRIMES.slice(0, k).join(', '), N, f.join(' × ')]))}
      <p>Careful: <i>N</i> itself need not be prime. With the first ${M.NOT_PRIME_K} primes, ${M.EUCLID[M.NOT_PRIME_K - 1][1]} = ${M.EUCLID[M.NOT_PRIME_K - 1][2].join(' × ')}. The proof only needs <i>N</i>’s prime factors to be new.</p>`,
    cam: cam('contra'), lit: 'newPrime', look: {}, scene: 'contra',
    fig: 'Euclid’s primes',
  },
  {
    kicker: '2.3', title: 'Mathematical induction', sub: 'a first domino, and every domino knocking over the next',
    body: `
      <p class="lede">To prove a statement <i>P</i>(<i>n</i>) for every integer <i>n</i> ≥ 1, <b>induction</b> proves two things:</p>
      <ul>
        <li><b>basis step:</b> <i>P</i>(1) is true;</li>
        <li><b>inductive step:</b> for every <i>k</i> ≥ 1, if <i>P</i>(<i>k</i>) is true (the <b>inductive hypothesis</b>), then <i>P</i>(<i>k</i> + 1) is true.</li>
      </ul>
      <p>Then <i>P</i>(1) gives <i>P</i>(2), which gives <i>P</i>(3), and so on, like a row of dominoes.</p>
      <p><b>Claim.</b> ${t(String.raw`1 + 2 + \cdots + n = \dfrac{n(n+1)}{2}`)} for every <i>n</i> ≥ 1.</p>
      <p><b>Basis.</b> ${t(String.raw`1 = \tfrac{1 \cdot 2}{2}`)}.</p>
      <p><b>Inductive step.</b> Assume ${t(String.raw`1 + \cdots + k = \tfrac{k(k+1)}{2}`)}. Add ${t('k + 1')} to both sides:</p>
      <div class="eq">${tex(String.raw`1 + \cdots + k + (k+1) = \frac{k(k+1)}{2} + (k+1) = \frac{(k+1)(k+2)}{2},`)}</div>
      <p>which is the formula for ${t('k + 1')}. ∎</p>
      <p>The figure shows why the formula is true. The sum is a staircase of <i>n</i> columns. A second, upside-down staircase fits on top, making an <i>n</i> by <i>n</i> + 1 rectangle, so twice the sum is ${t('n(n+1)')}. For <i>n</i> = ${M.NMAX}: 1 + 2 + … + ${M.NMAX} = ${M.NMAX} · ${M.NMAX + 1} / 2 = ${M.tri(M.NMAX)}. The young Gauss reportedly found 1 + … + 100 = ${M.tri(100)} this way.</p>`,
    cam: cam('induct'), lit: 'copy', look: {}, scene: 'induct',
    fig: 'The staircase, doubled',
  },
  {
    kicker: '2.4', title: 'Strong induction', sub: 'leaning on every earlier case, not just the last one',
    body: `
      <p class="lede">In <b>strong induction</b> the inductive step may assume <i>P</i>(<i>j</i>) for <i>every</i> <i>j</i> up to <i>k</i>, not only <i>P</i>(<i>k</i>). It proves the same statements as ordinary induction, but some proofs need to reach further back.</p>
      <p><b>Claim.</b> Every amount of postage of ${M.FROM} cents or more can be made from ${M.STAMPS[0]}-cent and ${M.STAMPS[1]}-cent stamps.</p>
      <p><b>Basis.</b> Four cases, ${M.BASES.join(', ')}:</p>
      ${tbl(['cents', 'stamps'], M.BASES.map(n => [n, M.make(n).join(' + ')]))}
      <p><b>Inductive step.</b> Let <i>k</i> ≥ ${M.BASES.at(-1)}, and assume every amount from ${M.FROM} to <i>k</i> can be made. Then ${t('k + 1 - 4 = k - 3')} is at least ${M.FROM} and at most <i>k</i>, so it can be made; add one 4-cent stamp to get ${t('k + 1')}. ∎</p>
      <p>The step reaches back four cases, which is why it needs four bases. In the figure each row from ${M.FROM + 4} on is the row four above it plus a red 4-cent stamp.</p>
      <p>The bound is sharp: ${M.LAST_GAP} cents cannot be made (nor can ${M.NO_WAY.slice(0, -1).join(', ')}). Strong induction is also how one proves that every integer ≥ 2 is a product of primes: <i>k</i> + 1 is either prime or a product of two smaller numbers, each covered by the hypothesis.</p>`,
    cam: cam('strong'), lit: 'stampRows', look: {}, scene: 'strong',
    fig: 'Postage from 4s and 5s',
  },
  {
    kicker: '2.5', title: 'When induction goes wrong', sub: 'all horses are the same color?',
    body: `
      <p class="lede">An induction proof is only as good as its weakest step. George Pólya’s famous false proof shows how a step can quietly fail for one value of <i>k</i>.</p>
      <p><b>“Claim.”</b> In any group of <i>n</i> horses, all have the same color.</p>
      <p><b>“Basis.”</b> One horse has the same color as itself. True.</p>
      <p><b>“Step.”</b> Take <i>k</i> + 1 horses. The first <i>k</i> are one color by the hypothesis, and so are the last <i>k</i>. The two groups overlap, so all <i>k</i> + 1 share one color.</p>
      <p>The flaw: the two groups share ${t('k - 1')} horses. For <i>k</i> + 1 = ${M.HMAX} they share ${M.overlap(M.HMAX)}, but for <i>k</i> + 1 = 2 they share <b>none</b>: the first horse and the second horse are separate groups, and nothing links their colors. The step from 1 to 2 fails, so every later domino is never knocked over.</p>
      <p>The lesson: the inductive step must hold for <b>every</b> <i>k</i> from the base on. Check the smallest case of the step by hand.</p>
      <p>A <b>counterexample</b> is the other way to show a claim false: one case where it fails, like <i>n</i> = ${M.FIRST_FAIL} for Euler’s polynomial.</p>`,
    cam: cam('horses'), lit: 'overlap', look: {}, scene: 'horses',
    fig: 'The step from 1 to 2',
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  bars: { text: 'n² + n + 41 for n = 0 to 40. Blue: prime. The red bar is the first value that is not.', facts: s => { const k = M.openAt(at(s, 'open')).k; return [['n', k], ['value', M.euler(k)], ['prime', M.isPrime(M.euler(k)) ? 'yes' : 'no']]; } },
  odds: { text: `Two odd numbers, ${m7} = 2·${M.halves(m7)} + 1 and ${m5} = 2·${M.halves(m5)} + 1, as pairs with one unit left over. The two leftovers pair up.`, facts: () => [['sum', M.SUM], ['pairs', M.SUM / 2]] },
  primes: { text: 'A list of primes, supposed to be all of them.', facts: s => [['primes used', M.contraAt(at(s, 'contra')).k]] },
  euclidN: { text: 'N = the product of the listed primes, plus 1. Each listed prime leaves remainder 1, so none divides N.', facts: s => [['N', M.EUCLID[M.contraAt(at(s, 'contra')).k - 1][1]]] },
  newPrime: { text: 'A prime factor of N. It cannot be on the list, so the list was not all the primes.', facts: s => [['factors', M.EUCLID[M.contraAt(at(s, 'contra')).k - 1][2].join(' × ')]] },
  stairs: { text: 'The sum 1 + 2 + … + n as a staircase of n columns.', facts: s => { const n = M.inductAt(at(s, 'induct')).n; return [['n', n], ['sum', M.triSum(n)]]; } },
  copy: { text: 'The same staircase turned over. With the first it fills an n by (n + 1) rectangle, so twice the sum is n(n + 1).', facts: s => { const n = M.inductAt(at(s, 'induct')).n; return [['rectangle', `${n} × ${n + 1} = ${n * (n + 1)}`]]; } },
  stampRows: { text: `Postage from ${M.FROM} to ${M.SROWS.at(-1)} cents. The first four rows are the bases; each later row adds a 4-cent stamp to the row four above it.`, facts: () => [['bases', M.BASES.join(', ')], ['largest impossible', `${M.LAST_GAP}¢`]] },
  horses: { text: 'A row of n + 1 horses, split into the first n and the last n.', facts: s => [['horses', M.horsesAt(at(s, 'horses')).n1]] },
  overlap: { text: 'The two groups of n. The argument needs a horse in both; with 2 horses there is none.', facts: s => { const n1 = M.horsesAt(at(s, 'horses')).n1; return [['shared', M.overlap(n1)]]; } },
};
