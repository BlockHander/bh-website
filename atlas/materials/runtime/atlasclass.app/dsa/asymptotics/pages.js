// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const big = n => n >= 1e6 ? `10<sup>${Math.round(Math.log10(n))}</sup>` : n.toLocaleString('en-US');
const growthTable = `<table class="data"><tr><th>growth</th>${M.TABLE_N.map(n => `<th>n = ${big(n)}</th>`).join('')}</tr>${M.GROWTH.map(G => `<tr><td>${G.big}</td>${M.TABLE_N.map(n => `<td>${M.dur(M.secs(G.f, n))}</td>`).join('')}</tr>`).join('')}</table>`;
const R = M.MASTER;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Analyzing algorithms', sub: 'counting steps, and how they grow',
    body: `
      <p class="lede">An <b>algorithm</b> is a finite sequence of precise steps that solves a problem. Two algorithms can solve the same problem at very different costs, and <b>analysis</b> predicts that cost before any code runs.</p>
      <p>The figure searches the same sorted list of ${M.COVER_A.length} numbers for ${M.COVER_T} twice. <b>Linear search</b> (top) checks one element at a time from the front and needs ${M.COVER_LIN.cmp} comparisons. <b>Binary search</b> (bottom) checks the middle of what is left and throws away the half that cannot hold the target: ${M.COVER_BIN.cmp} comparisons.</p>
      <p>The gap widens as the list grows. In the worst case linear search needs n comparisons and binary search ⌊log₂ n⌋ + 1:</p>
      <table class="data"><tr><th>n</th><th>linear</th><th>binary</th></tr>${M.SIZES.map(n => `<tr><td>${big(n)}</td><td>${M.worstLinear(n).toLocaleString('en-US')}</td><td>${M.worstBinary(n)}</td></tr>`).join('')}</table>
      <p>This chapter is the language for that comparison: counting steps (1.1), growth rates (1.2), Big-O, Ω and Θ (1.3), best, worst and average cases (1.4), recurrences for recursive algorithms (1.5–1.6), and amortized cost (1.7). The code throughout is Python.</p>`,
    cam: cam([ST.cover, -0.4, 0], 42), lit: 'cBin', look: { p: 0 }, scene: 'cover',
    fig: 'Linear search against binary search',
  },
  {
    kicker: '1.1', title: 'Counting steps', sub: 'the cost model, and T(n)',
    body: `
      <p class="lede">To analyze an algorithm, count its <b>basic steps</b> (an arithmetic operation, a comparison, an assignment, an index into a list) as a function of the <b>input size n</b>. Each basic step is taken to cost the same constant time. That function is the running time, <b>T(n)</b>.</p>
      ${pre(M.PAIRS, i => i === 5 ? 'the step counted' : '')}
      <p>The inner loop runs n − 1 times when i = 0, n − 2 times when i = 1, and so on down to 0, so the counted step runs</p>
      <p class="eq">(n − 1) + (n − 2) + … + 1 + 0 = n(n − 1)/2</p>
      <p>times. For the ${M.PAIRS_N} elements in the figure that is ${M.PAIRS_COUNT}: one tile for every pair (i, j) with i &lt; j, filling a triangle that is half of an n × n square.</p>
      <p>The exact count depends on what counts as a step, but every reasonable choice gives n²/2 plus terms that grow more slowly. The <b>shape</b> of the growth, quadratic here, is what survives every choice of step and every machine. A loop that runs n times with constant work inside is <b>linear</b>; two nested loops over n are <b>quadratic</b>; a loop that halves its range each time runs about log₂ n times.</p>`,
    cam: cam([ST.count + 2.1, 0.1, 0], 38), lit: 'ctPairs', look: { p: 1 }, scene: 'count',
    fig: 'Every pair once: n(n − 1)/2',
  },
  {
    kicker: '1.2', title: 'Growth rates', sub: 'log n, n, n log n, n², 2ⁿ',
    body: `
      <p class="lede">For large inputs, the term that grows fastest decides the running time. The common growth rates, slowest first: <b>constant</b> 1, <b>logarithmic</b> log n, <b>linear</b> n, <b>linearithmic</b> n log n, <b>quadratic</b> n², <b>cubic</b> n³, <b>exponential</b> 2ⁿ and <b>factorial</b> n!.</p>
      <p>On the figure n sweeps from 1 to 20. At n = 20, log₂ n is ${M.GROWTH[0].f(20).toFixed(1)}, n log₂ n is ${Math.round(M.GROWTH[2].f(20))}, n² is ${M.GROWTH[3].f(20)}, and 2ⁿ has long since left the paper: it is ${M.GROWTH[4].f(20).toLocaleString('en-US')}.</p>
      <p>At a billion steps a second, the time each needs:</p>
      ${growthTable}
      <p>A faster computer multiplies every row by the same constant. It cannot move an algorithm into a better row; only a better algorithm can. That is why analysis drops constant factors and keeps the growth rate.</p>`,
    cam: cam([ST.growth + 0.3, 0.2, 0], 28), lit: 'gBoard', look: { p: 2 }, scene: 'growth',
    fig: 'Five growth rates on one sheet',
  },
  {
    kicker: '1.3', title: 'Big-O, Ω and Θ', sub: 'bounds that hold from some n₀ on',
    body: `
      <p class="lede"><b>Asymptotic notation</b> states a growth rate while ignoring constant factors and small inputs.</p>
      <p><b>f(n) is O(g(n))</b> (an upper bound) if there are positive constants c and n₀ with f(n) ≤ c·g(n) for every n ≥ n₀.</p>
      <p><b>f(n) is Ω(g(n))</b> (a lower bound) if there are positive constants c and n₀ with f(n) ≥ c·g(n) for every n ≥ n₀.</p>
      <p><b>f(n) is Θ(g(n))</b> (a tight bound) if it is both O(g(n)) and Ω(g(n)).</p>
      <p>The figure proves f(n) = ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} is Θ(n²). <b>Upper:</b> take c = ${M.BIG.hi}. ${M.BIG.hi}n² ≥ ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} means n² − ${M.BIG.b}n − ${M.BIG.c} ≥ 0, true from n = ${M.BIG_N0} on (at n = ${M.BIG_N0 - 1}, f is ${M.bigF(M.BIG_N0 - 1)} and ${M.BIG.hi}n² only ${M.BIG.hi * (M.BIG_N0 - 1) ** 2}; at n = ${M.BIG_N0}, f is ${M.bigF(M.BIG_N0)} and ${M.BIG.hi}n² is ${M.BIG.hi * M.BIG_N0 ** 2}). <b>Lower:</b> take c = ${M.BIG.lo}: ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} ≥ ${M.BIG.lo}n² for every n ≥ 1.</p>
      <p>The same steps show any polynomial of degree d is Θ(n<sup>d</sup>). Rules that follow from the definitions: constant factors drop (5n² is Θ(n²)); in a sum the fastest-growing term wins (n² + n log n is Θ(n²)); the base of a logarithm does not matter (log₂ n and log₁₀ n differ by the constant factor log₂ 10).</p>
      <p>Big-O is only an upper bound: n is also O(n²), true but loose. When the bound is tight, Θ says so.</p>`,
    cam: cam([ST.bigo + 0.3, 0.2, 0], 27), lit: 'bHi', look: { p: 3 }, scene: 'bigo',
    fig: 'f(n) held between 3n² and 4n²',
  },
  {
    kicker: '1.4', title: 'Best, worst and average case', sub: 'the same input size, different inputs',
    body: `
      <p class="lede">Inputs of the same size can cost different amounts. The <b>worst case</b> is the most steps over all inputs of size n, the <b>best case</b> the fewest, and the <b>average case</b> the expected number over some assumed distribution of inputs.</p>
      ${pre(M.LINEAR)}
      <p>Linear search on the figure’s ${M.CASE_A.length} values: searching for ${M.CASES[0].t}, the first element, takes ${M.CASES[0].cmp} comparison (best case, Θ(1)). Searching for ${M.CASES[1].t}, the last, takes ${M.CASES[1].cmp}, and for ${M.CASES[2].t}, which is absent, also ${M.CASES[2].cmp} (worst case, Θ(n)).</p>
      <p>If the target is present and equally likely to be at each of the n positions, the expected number of comparisons is (1 + 2 + … + n)/n = (n + 1)/2: ${M.AVG_HIT} here. The average case is Θ(n), only half the worst.</p>
      <p>The worst case is the usual guarantee: it bounds every input, needs no assumption about which inputs arrive, and for many algorithms it is also the common case.</p>`,
    cam: cam([ST.cases - 0.4, -0.4, 0], 29), lit: 'csList', look: { p: 4 }, scene: 'cases',
    fig: 'Linear search: best, worst, absent',
  },
  {
    kicker: '1.5', title: 'Recurrences', sub: 'the cost of a recursive algorithm',
    body: `
      <p class="lede">A recursive algorithm’s running time is a <b>recurrence</b>: T(n) defined in terms of T on smaller inputs.</p>
      ${pre(M.MERGE)}
      <p>Merge sort makes two recursive calls on halves and merges in about n steps, so</p>
      <p class="eq">T(n) = 2T(n/2) + n,   T(1) = 1</p>
      <p>The <b>recursion tree</b> draws every call as a node holding its input size. Level 0 is one call on ${M.REC_N}; level 1 two calls on ${M.REC_N / 2}; level ℓ has 2<sup>ℓ</sup> calls on n/2<sup>ℓ</sup>. Every level therefore does 2<sup>ℓ</sup> · n/2<sup>ℓ</sup> = n work, and halving reaches size 1 after log₂ n levels, so there are log₂ n + 1 levels.</p>
      <p>For n = ${M.REC_N}: ${M.REC_LEVELS} levels × ${M.REC_N} = ${M.REC_TOTAL}, which matches T(${M.REC_N}) computed from the recurrence. In general T(n) = n(log₂ n + 1), which is <b>Θ(n log n)</b>.</p>
      <p>A guess read off a tree can be proved by <b>induction</b> (the substitution method): assume the bound for smaller inputs, and show the recurrence keeps it.</p>`,
    cam: cam([ST.recur + 0.6, 0, 0], 33), lit: 'rcTree', look: { p: 5 }, scene: 'recur',
    fig: 'Merge sort’s recursion tree, level by level',
  },
  {
    kicker: '1.6', title: 'The master theorem', sub: 'T(n) = aT(n/b) + f(n)',
    body: `
      <p class="lede">Many divide-and-conquer algorithms split a problem into <b>a</b> subproblems of size <b>n/b</b> and do <b>Θ(n<sup>d</sup>)</b> work to split and combine. The <b>master theorem</b> solves that recurrence by asking where the work in the recursion tree is.</p>
      <p>Level ℓ has a<sup>ℓ</sup> subproblems of size n/b<sup>ℓ</sup>, so it does a<sup>ℓ</sup>(n/b<sup>ℓ</sup>)<sup>d</sup> = n<sup>d</sup>(a/b<sup>d</sup>)<sup>ℓ</sup> work: a geometric series with ratio a/b<sup>d</sup>.</p>
      <table class="data"><tr><th>case</th><th>work per level</th><th>T(n)</th></tr>
        <tr><td>a &lt; b<sup>d</sup></td><td>shrinks: the root dominates</td><td>Θ(n<sup>d</sup>)</td></tr>
        <tr><td>a = b<sup>d</sup></td><td>equal on every level</td><td>Θ(n<sup>d</sup> log n)</td></tr>
        <tr><td>a &gt; b<sup>d</sup></td><td>grows: the leaves dominate</td><td>Θ(n<sup>log_b a</sup>)</td></tr></table>
      <p>The figure draws the work on each level for n = ${M.MASTER_N}, each recurrence to its own scale: ${R.map(r => `${r.src} does ${r.levels.join(', ')}`).join('; ')}.</p>
      <p>Binary search, T(n) = T(n/2) + 1, has a = 1 = 2⁰: Θ(log n). Karatsuba multiplication, T(n) = 3T(n/2) + n, has 3 &gt; 2: Θ(n<sup>log₂ 3</sup>) ≈ Θ(n<sup>1.585</sup>).</p>
      <p>The theorem needs subproblems of equal size. T(n) = T(n − 1) + n (insertion sort’s worst case) shrinks by subtraction, not division: unrolling it gives n + (n − 1) + … + 1 = Θ(n²).</p>`,
    cam: cam([ST.master, 0.3, 0], 40), lit: 'msEven', look: { p: 6 }, scene: 'master',
    fig: 'Work per level, three recurrences',
  },
  {
    kicker: '1.7', title: 'Amortized analysis', sub: 'the average cost over a sequence',
    body: `
      <p class="lede">Some operations are usually cheap and occasionally expensive. <b>Amortized analysis</b> bounds the total cost of any sequence of n operations, and divides by n. Unlike the average case, it assumes nothing about the inputs: it is a worst-case guarantee for the whole sequence.</p>
      ${pre(M.APPEND)}
      <p>A <b>dynamic array</b> (Python’s list, Java’s ArrayList) keeps its elements in a fixed-size block. When the block is full, append allocates one <b>twice</b> as large and copies everything across. That one append costs Θ(n).</p>
      <p>The figure appends 1 to ${M.AM_N} starting at capacity 1. Resizes copy ${M.AM.steps.filter(s => s.copy).map(s => s.copy).join(' + ')} = ${M.AM.copies} elements; with the ${M.AM_N} writes, the total cost is ${M.AM.cost}, about ${(M.AM.cost / M.AM_N).toFixed(1)} per append.</p>
      <p><b>Aggregate method:</b> over n appends the copies are 1 + 2 + 4 + … + 2ᵏ with 2ᵏ &lt; n, which totals less than 2n. Adding the n writes, the total is under 3n, so each append is <b>O(1) amortized</b>.</p>
      <p>Growing by a constant amount instead (say 10 slots at a time) copies about n²/20 elements over n appends: Θ(n) amortized. The doubling is what makes it constant.</p>`,
    cam: cam([ST.amort + 0.9, -2.4, 0], 44), lit: 'amArr', look: { p: 7 }, scene: 'amort',
    fig: 'A dynamic array doubling as it fills',
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cLin: { text: 'Linear search checks each element from the front until it finds the target: up to n comparisons.', facts: () => [['comparisons for ' + M.COVER_T, M.COVER_LIN.cmp], ['worst case', `${M.COVER_A.length}`]] },
  cBin: { text: 'Binary search needs a sorted list. Each comparison with the middle rules out half of what is left (darkened).', facts: () => [['comparisons for ' + M.COVER_T, M.COVER_BIN.cmp], ['middles probed', M.COVER_BIN.mids.join(', ')], ['worst case', M.worstBinary(M.COVER_A.length)]] },
  ctList: { text: 'The list: i (red) picks the first element of a pair, j (blue) every later one.', facts: nowFacts('count') },
  ctPairs: { text: 'One tile per pair counted. Row i holds the pairs (i, j) for j > i: a triangle, half of n × n.', facts: () => [['n', M.PAIRS_N], ['pairs', M.PAIRS_COUNT], ['n²/2', M.PAIRS_N ** 2 / 2]] },
  gBoard: { text: 'Steps against input size for five growth rates. Constant factors move a curve up or down; they never change which one wins for large n.', facts: s => { const n = M.growthN(s); return M.GROWTH.map(G => [G.name, (+G.f(n).toFixed(1)).toLocaleString('en-US')]); } },
  gN: { text: 'The current input size, and each function’s value there.', facts: s => [['n', M.growthN(s).toFixed(1)]] },
  bF: { text: `f(n) = ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c}: Θ(n²).`, facts: s => { const n = M.bigN(s); return [['n', n.toFixed(1)], ['f(n)', M.bigF(n).toFixed(0)]]; } },
  bHi: { text: `c·g(n) with c = ${M.BIG.hi}, g(n) = n². It stays above f from n₀ = ${M.BIG_N0} on, which is what O(n²) asks.`, facts: () => [[`f(${M.BIG_N0 - 1})`, M.bigF(M.BIG_N0 - 1)], [`${M.BIG.hi}·${M.BIG_N0 - 1}²`, M.BIG.hi * (M.BIG_N0 - 1) ** 2], [`f(${M.BIG_N0})`, M.bigF(M.BIG_N0)], [`${M.BIG.hi}·${M.BIG_N0}²`, M.BIG.hi * M.BIG_N0 ** 2]] },
  bLo: { text: `c·g(n) with c = ${M.BIG.lo}: below f for every n ≥ 1, so f is Ω(n²). Both together: Θ(n²).`, facts: () => [['c', M.BIG.lo], ['n₀', 1]] },
  bN0: { text: 'n₀: the bound only has to hold from here on. Small inputs do not count.', facts: () => [['n₀', M.BIG_N0]] },
  csList: { text: 'Linear search on six values. How many comparisons depends on where the target is, not only on n.', facts: nowFacts('cases') },
  csT: { text: 'Three targets: the first element (best case), the last, and one that is absent (both worst case).', facts: () => M.CASES.map(c => [`${c.t}`, c.cmp > 1 ? `${c.cmp} comparisons` : '1 comparison']) },
  rcTree: { text: 'Every call of merge sort on n = 8, with its input size. Each level does n work in all; there are log₂ n + 1 levels.', facts: () => [['levels', M.REC_LEVELS], ['work per level', M.REC_N], ['total', M.REC_TOTAL]] },
  msLeaf: { text: `${R[0].src}: each level does twice the work of the one above, so the ${MAX(R[0])} at the leaves outweigh the rest.`, facts: () => [['per level', R[0].levels.join(', ')], ['total', R[0].total], ['solution', R[0].ans]] },
  msEven: { text: `${R[1].src}: every level does the same work, n, on log n + 1 levels.`, facts: () => [['per level', R[1].levels.join(', ')], ['total', R[1].total], ['solution', R[1].ans]] },
  msRoot: { text: `${R[2].src}: each level does half the work of the one above, so the root’s n² dominates.`, facts: () => [['per level', R[2].levels.join(', ')], ['total', R[2].total], ['solution', R[2].ans]] },
  amArr: { text: 'A dynamic array: when full, it doubles and copies. The rare expensive append is paid for by the many cheap ones.', facts: nowFacts('amort') },
};
function MAX(r) { return Math.max(...r.levels); }
