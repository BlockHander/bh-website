// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const n0 = x => x.toLocaleString('en-US');
const BIG = 1000000, PB = M.power(1, BIG);
const iv = ([s, e]) => `${s}–${e}`;
const lead = (x, d = 1) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(d)} × 10<sup>${e}</sup>`; };

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Algorithm design', sub: 'divide and conquer, greedy, dynamic programming',
    body: `
      <p class="lede">The earlier chapters met algorithms one problem at a time. Most of them come from a handful of <b>design strategies</b>, and knowing the strategies is how you invent an algorithm for a problem nobody has solved for you.</p>
      <p><b>Divide and conquer</b> splits a problem into smaller copies of itself (merge sort, binary search). A <b>greedy</b> algorithm makes the choice that looks best right now and never takes it back (Dijkstra, Kruskal). <b>Dynamic programming</b> solves every smaller subproblem once, stores the answers in a table, and builds the big answer from them.</p>
      <p>The figure fills a dynamic programming table row by row: the length of the longest sequence of letters that appears, in order, in both ${M.LX} and ${M.LY}. The answer, ${M.LC.str}, is read back from the table.</p>
      <p>This chapter runs divide and conquer (7.1), greedy algorithms and where they fail (7.2–7.3), dynamic programming (7.4–7.6), and ends with the problems no known strategy solves quickly (7.7).</p>`,
    cam: cam([ST.cover, -0.1, 0], 30), lit: 'cvTab', look: { p: 0 }, scene: 'cover',
    fig: 'A dynamic programming table',
  },
  {
    kicker: '7.1', title: 'Divide and conquer', sub: 'split, solve the parts, combine',
    body: `
      <p class="lede"><b>Divide and conquer</b> has three steps: <b>divide</b> the problem into smaller instances, <b>conquer</b> them recursively, <b>combine</b> their answers. Merge sort (5.2) and binary search (1.1) are the classic cases.</p>
      <p>Computing x<sup>n</sup> by multiplying n copies takes n − 1 multiplications. But x<sup>n</sup> = (x<sup>n/2</sup>)² when n is even, and x · (x<sup>(n−1)/2</sup>)² when it is odd, so one half-size answer, squared, is enough:</p>
      ${pre(M.POWER)}
      <p>The figure computes ${M.PX}<sup>${M.PN}</sup>: the calls go down ${M.PW.calls.map(c => c.n).join(', ')}, then the answers come back up, squared each time. ${M.PW.mults} multiplications instead of ${M.PN - 1}; for n = ${n0(BIG)}, ${PB.mults} instead of ${n0(BIG - 1)}.</p>
      <p>The cost is T(n) = T(n/2) + O(1), which the master theorem (1.6) solves as <b>Θ(log n)</b>. This is how encryption (RSA) raises numbers hundreds of digits long to huge powers. The same idea multiplies faster than school arithmetic: <b>Karatsuba</b> multiplies two n-digit numbers with three half-size products instead of four, Θ(n<sup>log₂ 3</sup>) ≈ Θ(n<sup>1.585</sup>), and <b>Strassen</b> multiplies matrices in Θ(n<sup>2.807</sup>).</p>`,
    cam: cam([ST.power, -2.4, 0], 33), lit: 'pwVals', look: { p: 1 }, scene: 'power',
    fig: 'Exponentiation by squaring',
  },
  {
    kicker: '7.2', title: 'Greedy algorithms', sub: 'the best choice now, never undone',
    body: `
      <p class="lede">A <b>greedy</b> algorithm builds an answer one choice at a time, always taking what looks best now. It is fast and simple, and for some problems it is provably optimal.</p>
      <p><b>Interval scheduling:</b> one room and ${M.IVS.length} meeting requests, each with a start and end time. Book as many as possible. The rule that works: <b>take the meeting that ends first</b>, drop everything that overlaps it, repeat.</p>
      ${pre(M.GREEDY)}
      <p>The figure books ${M.SCH.chosen.map(iv).join(', ')}: ${M.SCH.chosen.length} meetings, the most possible. Why? Take any best schedule. Its first meeting ends no earlier than the greedy one, so swapping in the greedy choice keeps it valid and just as long; repeat for every meeting (an <b>exchange argument</b>).</p>
      <p>Other rules that look as good are wrong. <b>Shortest first</b> fails on 0–5, 4–6, 5–10: it takes 4–6, which blocks both others, while 0–5 and 5–10 fit. <b>Earliest start</b> fails when one long meeting starts first. Sorting dominates the cost: <b>O(n log n)</b>. Dijkstra (6.5), Kruskal (6.7) and Huffman coding are greedy too.</p>`,
    cam: cam([ST.greedy, -2.6, 0], 46), lit: 'grIv', look: { p: 2 }, scene: 'greedy',
    fig: 'Interval scheduling, earliest end first',
  },
  {
    kicker: '7.3', title: 'When greedy fails', sub: 'making change, and a table that doesn’t',
    body: `
      <p class="lede">Make ${M.AMT} cents with as few coins as possible, from coins worth ${M.COINS.join(', ')}. Greedy takes the largest coin that fits: ${M.GC.join(' + ')}, ${M.GC.length} coins. But ${M.MC.used.join(' + ')} uses ${M.MC.used.length}. The first choice was wrong, and greedy never takes a choice back.</p>
      <p>(With US coins, 1, 5, 10 and 25, greedy happens to be optimal; with these it is not.)</p>
      <p>The fix is to consider every first coin. If a coin c is in the best answer for a, the rest is a best answer for a − c, so</p>
      <p class="eq">best[a] = 1 + min over coins c ≤ a of best[a − c]</p>
      ${pre(M.COIN_DP)}
      <p>The figure fills best[0] … best[${M.AMT}] = ${M.MC.best.join(', ')}, each from cells already filled (blue), then walks back from ${M.AMT} to read the coins. Cost: <b>O(amount × number of coins)</b>.</p>
      <p>This is <b>dynamic programming</b>. It applies when a problem has <b>optimal substructure</b> (a best answer is built from best answers to subproblems) and <b>overlapping subproblems</b> (the same subproblems come up again and again, so storing them pays).</p>`,
    cam: cam([ST.coins, -1.0, 0], 32), lit: 'coBest', look: { p: 3 }, scene: 'coins',
    fig: 'Making change: greedy, then a table',
  },
  {
    kicker: '7.4', title: 'Overlapping subproblems', sub: 'remember answers instead of recomputing them',
    body: `
      <p class="lede">The Fibonacci numbers 0, 1, 1, 2, 3, 5, 8, … each add the two before. The definition turns straight into a recursive function:</p>
      ${pre(M.FIB)}
      <p>It is correct but hopeless. The figure draws every call fib(${M.FN}) makes: ${M.FT.nodes.length} calls, and the dark ones redo work already done. The number of calls is 2F(n + 1) − 1, growing like 1.618<sup>n</sup>: fib(40) = ${n0(M.fibVal(40))} takes ${n0(M.naiveCalls(40))} calls.</p>
      ${pre(M.FIB_MEMO)}
      <p><b>Memoization</b> stores each answer the first time it is computed. Now fib(${M.FN}) makes ${M.FT.memo.size} calls (${M.FT.hits.size} answered straight from the cache) and fib(40) makes ${M.memoCalls(40)}: <b>Θ(n)</b>, from exponential.</p>
      <p>Memoization works <b>top-down</b>: recurse as before, but look up first. <b>Tabulation</b> works <b>bottom-up</b>: fill a table from the smallest case (7.3, 7.5), with no recursion. Both compute each subproblem once; that is dynamic programming.</p>`,
    cam: cam([ST.fib, 0, 0], 26), lit: 'fbTree', look: { p: 4 }, scene: 'fib',
    fig: 'Every call of fib(5), then with a cache',
  },
  {
    kicker: '7.5', title: 'A table of subproblems', sub: 'the longest common subsequence',
    body: `
      <p class="lede">A <b>subsequence</b> keeps some letters of a string in order, not necessarily side by side. The <b>longest common subsequence</b> (LCS) of two strings measures how alike they are: it is the core of diff tools and of DNA sequence alignment.</p>
      <p>Let L[i][j] be the LCS length of the first i letters of x and the first j of y. If the last letters match, they extend the LCS of what comes before; if not, one of them is not used:</p>
      ${pre(M.LCS)}
      <p>The figure fills the ${M.LX.length} × ${M.LY.length} table for ${M.LX} and ${M.LY}, one cell at a time. Each cell reads the cells it depends on (blue), which are always above or to its left, so filling row by row works. L[${M.LX.length}][${M.LY.length}] = ${M.LC.len}.</p>
      <p>Walking back from the corner (diagonally at a match, else toward the larger neighbor) spells out one LCS: <b>${M.LC.str}</b>. Trying every subsequence would mean 2<sup>${M.LX.length}</sup> of x alone; the table is <b>Θ(mn)</b> in time and space.</p>`,
    cam: cam([ST.lcs, -3.3, 0], 44), lit: 'lcTab', look: { p: 5 }, scene: 'lcs',
    fig: 'Filling the LCS table',
  },
  {
    kicker: '7.6', title: 'The knapsack problem', sub: 'take it or leave it',
    body: `
      <p class="lede">A bag holds ${M.CAP} kg. Each item has a weight and a value, and each can be taken whole or not at all (the <b>0/1 knapsack</b>). Which items give the most value?</p>
      <p>Greedy by value per kg takes ${M.KG.out.join(' and ')} (${M.KG.w} kg, $${M.KG.v}). The best is ${M.KS.take.join(' and ')}: ${M.ITEMS.filter(i => M.KS.take.includes(i[0])).reduce((s, i) => s + i[1], 0)} kg, <b>$${M.KS.best}</b>.</p>
      <p>Dynamic programming decides item by item. K[i][c] is the best value from the first i items in capacity c: either leave item i, K[i − 1][c], or take it, K[i − 1][c − w] + v.</p>
      ${pre(M.KNAP)}
      <p>The figure fills the ${M.ITEMS.length + 1} × ${M.CAP + 1} table, then walks back: where a cell differs from the one above, its item was taken. The cost is <b>Θ(n · W)</b> for n items and capacity W, against 2<sup>n</sup> subsets to try by brute force.</p>
      <p>Θ(nW) looks polynomial, but W is a number, written in only about log₂ W digits: a capacity of a billion makes the table a billion columns wide. Such an algorithm is called <b>pseudo-polynomial</b>, and no truly polynomial algorithm for knapsack is known.</p>`,
    cam: cam([ST.knap - 0.8, -2.0, 0], 34), lit: 'ksTab', look: { p: 6 }, scene: 'knap',
    fig: 'The 0/1 knapsack table',
  },
  {
    kicker: '7.7', title: 'P and NP', sub: 'easy to check, hard to solve?',
    body: `
      <p class="lede">Every algorithm in this book runs in <b>polynomial time</b>, O(n<sup>k</sup>) for some fixed k. The problems that have such an algorithm form the class <b>P</b>. Some problems have resisted every attempt.</p>
      <p><b>3-coloring:</b> color the vertices of a graph with three colors so that no edge joins two of the same color. Nobody knows a fast way to find one. Trying all colorings means 3<sup>n</sup>: ${n0(M.tries(M.NV))} for these ${M.NV} vertices, about ${lead(M.tries(100))} for 100.</p>
      <p>But a proposed coloring is easy to <b>check</b>: look at each edge once. The figure checks all ${M.CE.length} edges.</p>
      ${pre(M.VERIFY)}
      <p>Problems whose answers can be checked in polynomial time form the class <b>NP</b>. Every problem in P is in NP. The <b>NP-complete</b> problems are the hardest in NP: a fast algorithm for any one of them would give one for all. Stephen Cook proved the first in 1971 (Boolean satisfiability), and Richard Karp showed 21 more in 1972, including graph coloring; the decision versions of knapsack and the traveling salesman are NP-complete too.</p>
      <p>Whether <b>P = NP</b>, whether every problem that is easy to check is also easy to solve, is the biggest open question in computer science, with a $1,000,000 Clay Millennium Prize. Most believe P ≠ NP. In practice, NP-complete problems are attacked with exponential algorithms that are fast on typical inputs, with approximations, or with heuristics.</p>`,
    cam: cam([ST.pnp, -2.4, 0], 28), lit: 'npGraph', look: { p: 7 }, scene: 'pnp',
    fig: 'Checking a 3-coloring',
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvTab: { text: `The LCS table for ${M.LX} and ${M.LY}. Blue cells are matches; the answer is the bottom-right cell.`, facts: () => [['length', M.LC.len], ['one LCS', M.LC.str]] },
  pwCalls: { text: 'Each call asks for the power with n halved (rounded down).', facts: () => M.PW.calls.map(c => [`power(${M.PX}, ${c.n})`, n0(c.val)]) },
  pwVals: { text: 'The answers on the way back up: squared, times x once more when n is odd.', facts: nowFacts('power') },
  grIv: { text: 'Meeting requests on a timeline, sorted by end time. Blue are booked; dark overlap a booked one. The red line is when the room is next free.', facts: nowFacts('greedy') },
  coBest: { text: 'best[a]: the fewest coins making a. Each cell reads the cells one coin back (blue).', facts: () => M.MC.best.map((b, a) => [`best[${a}]`, b]) },
  coGreedy: { text: 'Greedy change: always the largest coin that fits.', facts: () => [['greedy', `${M.GC.join(' + ')}: ${M.GC.length} coins`], ['best', `${M.MC.used.join(' + ')}: ${M.MC.used.length} coins`]] },
  fbTree: { text: 'Every call fib(5) makes, each disc labeled k for fib(k). Dark: work already done elsewhere in the tree.', facts: () => [['calls', M.FT.nodes.length], ['with a cache', M.FT.memo.size], ['fib(5)', M.fibVal(M.FN)]] },
  lcTab: { text: 'L[i][j]: the LCS length of the first i letters (down) and first j (across).', facts: nowFacts('lcs') },
  ksTab: { text: 'K[i][c]: the best value using the first i items with capacity c.', facts: nowFacts('knap') },
  npGraph: { text: 'A proposed 3-coloring (red, blue, dark). Checking it takes one look per edge.', facts: () => [['vertices', M.NV], ['edges checked', M.CE.length], ['colorings to try', n0(M.tries(M.NV))], ['valid ones', M.colorings(M.CV, M.CE)]] },
};
