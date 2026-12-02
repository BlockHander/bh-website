// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const R = Object.fromEntries(M.RACE.map(r => [r.k, r]));

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Sorting', sub: 'putting n items in order',
    body: `
      <p class="lede"><b>Sorting</b> puts a sequence in order. It is the most studied problem in computing, because so much else becomes easy once data is sorted: binary search, finding duplicates, the median, merging two lists.</p>
      <p>The figure is the heart of <b>quicksort</b>: one <b>partition</b>. The last element, ${M.PART.at(-1)}, is the <b>pivot</b>. One pass with two indices moves every element smaller than it to the left part (blue), then drops the pivot between the two parts:</p>
      ${pre(M.PARTITION)}
      <p>${list(M.PART)} becomes ${list(M.PART_RUN.a)} after ${M.PART_RUN.cmp} comparisons. The pivot is now at index ${M.PART_RUN.at}, its final place, and neither side ever needs to look at the other again.</p>
      <p>This chapter sorts by comparisons, with insertion sort (5.1), merge sort (5.2), quicksort (5.3–5.4) and heapsort (5.5); proves no comparison sort can beat n log n (5.6); then beats it by not comparing (5.7), and compares them all (5.8).</p>`,
    cam: cam([ST.cover, -1.7, 0], 28), lit: 'cvArr', look: { p: 0 }, scene: 'cover',
    fig: 'One partition around a pivot',
  },
  {
    kicker: '5.1', title: 'Insertion sort', sub: 'simple, stable, and quadratic',
    body: `
      <p class="lede"><b>Insertion sort</b> grows a sorted part on the left. Each step takes the next element, the <b>key</b>, and shifts larger sorted elements one place right until the key’s place opens.</p>
      ${pre(M.INSERTION)}
      <p>Sorting ${list(M.INS)} takes ${M.INS_RUN.cmp} comparisons and ${M.INS_RUN.shifts} shifts. Every shift fixes one <b>inversion</b>, a pair that is out of order, and this list has exactly ${M.INS_INV} of them.</p>
      <p>A list in reverse order has n(n − 1)/2 inversions, so the worst case is <b>Θ(n²)</b>; a random list has about n²/4 on average, still Θ(n²). An already sorted list has none: Θ(n). Insertion sort is fast on small or nearly sorted inputs, which is why library sorts use it for short runs.</p>
      <p>It sorts <b>in place</b> (O(1) extra memory) and is <b>stable</b>: equal keys keep their original order, because a key only moves past strictly larger ones. Stability matters when sorting records by one field after another, say by name and then by grade.</p>`,
    cam: cam([ST.insertion + 0.6, -0.6, 0], 22), lit: 'isArr', look: { p: 1 }, scene: 'insertion',
    fig: 'Insertion sort, key by key',
  },
  {
    kicker: '5.2', title: 'Merge sort', sub: 'divide, sort, merge',
    body: `
      <p class="lede"><b>Merge sort</b> splits the list in half, sorts each half recursively, and <b>merges</b> the two sorted halves. A list of one element is already sorted.</p>
      ${pre(M.MERGE)}
      <p>Merging needs only the two front elements: take the smaller, advance that side, repeat. Merging ${list(M.ML)} with ${list(M.MR)} gives ${list(M.MERGED.out)} in ${M.MERGED.cmp} comparisons; never more than n − 1, since every comparison outputs an element. Using ≤ (take from the left on a tie) makes merge sort <b>stable</b>.</p>
      <p>The recursion tree (1.5) has log₂ n levels each doing n work: <b>Θ(n log n) in every case</b>, best, worst and average. The price is memory: merging into a new list takes <b>Θ(n)</b> extra space.</p>
      <p>Merge sort is also the natural sort for linked lists and for data too big for memory (<b>external sorting</b>): it only ever reads each run front to back. Python’s sort (Timsort) and Java’s sort for objects are merge sorts that take advantage of runs already in order.</p>`,
    cam: cam([ST.merge - 0.6, -1.6, 0], 28), lit: 'mgOut', look: { p: 2 }, scene: 'merge',
    fig: 'Merging two sorted halves',
  },
  {
    kicker: '5.3', title: 'Quicksort', sub: 'partition, then recurse',
    body: `
      <p class="lede"><b>Quicksort</b> partitions around a pivot, which puts the pivot in its final place, then sorts the two sides recursively. No merge is needed: when both sides are sorted, so is the whole.</p>
      ${pre(M.QUICK)}
      <p>The figure sorts ${list(M.QS)}: each partition (one at a time, its range named) settles one pivot in blue, and one-element ranges are already done. The whole sort takes ${M.QS_RUN.cmp} comparisons.</p>
      <p>When pivots split roughly in half, the recursion is log₂ n levels deep with about n comparisons per level: <b>Θ(n log n)</b>. On random input that is the expected case: about 2n ln n ≈ 1.39 n log₂ n comparisons.</p>
      <p>Quicksort sorts in place (only the recursion stack, O(log n) when splits are balanced), and its inner loop is a tight scan, so in practice it is usually the fastest comparison sort. It is <b>not stable</b>: the swaps carry elements past equal ones. Java’s sort for primitive types is a quicksort (with two pivots).</p>`,
    cam: cam([ST.quick + 0.1, -0.6, 0], 26), lit: 'qsArr', look: { p: 3 }, scene: 'quick',
    fig: 'Quicksort, partition by partition',
  },
  {
    kicker: '5.4', title: 'Quicksort’s worst case', sub: 'bad pivots, and random ones',
    body: `
      <p class="lede">Quicksort is only as good as its pivots. If the pivot is always the largest (or smallest) element, one side gets n − 1 elements and the other none.</p>
      <p>Taking the last element as pivot does exactly that on <b>already sorted input</b>. On ${list(M.SORTED)} each partition removes only its pivot: ${M.WORST_N - 1} + ${M.WORST_N - 2} + … + 1 = ${M.WORST.cmp} comparisons, n(n − 1)/2, against ${M.TYPICAL.cmp} for the shuffled ${list(M.QS)}. The recursion goes n − 1 levels deep.</p>
      <p>At n = ${M.BIG_N.toLocaleString('en-US')}: sorted input costs ${M.BIG_SORTED.cmp.toLocaleString('en-US')} comparisons and recursion ${M.BIG_SORTED.depth} deep (enough to hit Python’s default recursion limit of 1,000), while a shuffled input costs ${M.BIG_SHUF.cmp.toLocaleString('en-US')}.</p>
      <p>The fixes choose the pivot so that no fixed input is bad: a <b>random pivot</b> (expected Θ(n log n) on <b>every</b> input; bad luck, not bad data, is needed for the worst case), or the <b>median of three</b> (first, middle, last). Recursing on the smaller side first keeps the stack O(log n). <b>Introsort</b> (the usual implementation of C++’s std::sort) switches to heapsort if the recursion gets too deep, guaranteeing O(n log n).</p>`,
    cam: cam([ST.worst - 1.0, 0, 0], 28), lit: 'wsArr', look: { p: 4 }, scene: 'worst',
    fig: 'Quicksort on sorted input',
  },
  {
    kicker: '5.5', title: 'Heapsort', sub: 'a heap, emptied from the top',
    body: `
      <p class="lede"><b>Heapsort</b> turns the array into a <b>max-heap</b> (4.6) in place, then repeatedly swaps the maximum at the root to the end of the array, shrinks the heap by one, and sifts the new root down.</p>
      ${pre(M.HEAPSORT)}
      <p>The figure sorts ${list(M.HS)}. Building the heap is O(n) (4.7). Each of the n − 1 extractions sifts down at most log₂ n levels, so heapsort is <b>Θ(n log n) in the worst case</b>, sorts <b>in place</b> with O(1) extra memory, and needs no recursion. Here it makes ${M.HS_RUN.cmp} comparisons.</p>
      <p>It has the guarantees of merge sort without the extra memory, and is used where those guarantees matter (introsort’s fallback, embedded systems). In practice it is slower than quicksort, because sifting jumps between distant parts of the array, which caches handle badly. It is not stable.</p>`,
    cam: cam([ST.heapsort, -0.8, 0], 27), lit: 'hsArr', look: { p: 5 }, scene: 'heapsort',
    fig: 'Heapsort: build, then extract',
  },
  {
    kicker: '5.6', title: 'The lower bound', sub: 'why comparison sorts need n log n',
    body: `
      <p class="lede">Can any sort that only compares elements beat n log n? No. Every comparison sort, on inputs of size n, can be drawn as a <b>decision tree</b>: each internal node is a comparison, each branch an answer, each leaf an ordering.</p>
      <p>The figure is a decision tree for three elements a, b, c. For a = ${M.DT_IN.a}, b = ${M.DT_IN.b}, c = ${M.DT_IN.c}, the answers lead to the leaf c &lt; a &lt; b after ${M.DT.out.length} comparisons. Running the sort on an input is following one root-to-leaf path, so the worst-case number of comparisons is the tree’s height.</p>
      <p>A correct sort must be able to output every one of the n! orderings, so its tree has at least n! leaves. A binary tree of height h has at most 2<sup>h</sup> leaves, so</p>
      <p class="eq">2<sup>h</sup> ≥ n!   so   h ≥ log₂(n!) = Ω(n log n)</p>
      <p>since the larger half of the factors in n! are each at least n/2, n! ≥ (n/2)<sup>n/2</sup>.</p>
      <table class="data"><tr><th>n</th><th>⌈log₂ n!⌉: comparisons needed</th><th>n log₂ n</th></tr>${M.LB_N.map(n => `<tr><td>${n.toLocaleString('en-US')}</td><td>${Math.ceil(M.log2fact(n)).toLocaleString('en-US')}</td><td>${Math.round(n * Math.log2(n)).toLocaleString('en-US')}</td></tr>`).join('')}</table>
      <p>So merge sort and heapsort are <b>asymptotically optimal</b> among comparison sorts. The bound says nothing about sorts that look inside the keys.</p>`,
    cam: cam([ST.bound + 0.4, -0.2, 0], 22), lit: 'dtTree', look: { p: 6 }, scene: 'bound',
    fig: 'A decision tree for three elements',
  },
  {
    kicker: '5.7', title: 'Sorting without comparing', sub: 'counting sort and radix sort',
    body: `
      <p class="lede">If keys are small integers, a sort can use them as indices instead of comparing them, and beat n log n.</p>
      ${pre(M.COUNTING)}
      <p><b>Counting sort</b> counts how many times each value 0 … k − 1 occurs, then writes them out in order: <b>Θ(n + k)</b>. It is linear when k is O(n), and useless when k is huge (32-bit integers would need 2³² counters). A version that places whole records by running totals is stable.</p>
      ${pre(M.RADIX_CODE)}
      <p><b>Radix sort</b> sorts by one digit at a time, <b>least significant first</b>, with a stable sort for each digit. The figure sorts ${list(M.RADIX)}: by ones it becomes ${list(M.RADIX_RUN[0].a)}, by tens ${list(M.RADIX_RUN[1].a)}, by hundreds ${list(M.RADIX_RUN[2].a)}. Each pass keeps the order of the previous one among equal digits, which is why the passes add up to a full sort.</p>
      <p>With d digits in base b, radix sort costs <b>Θ(d(n + b))</b>: linear in n for keys of fixed length. It sorts integers, fixed-length strings and dates; it cannot sort by an arbitrary comparison.</p>`,
    cam: cam([ST.radix, -0.3, 0], 27), lit: 'rxBk', look: { p: 7 }, scene: 'radix',
    fig: 'Radix sort, digit by digit',
  },
  {
    kicker: '5.8', title: 'Choosing a sort', sub: 'every algorithm on the same input',
    body: `
      <p class="lede">The figure sorts the same ${M.RACE_N} shuffled values with each algorithm of this chapter, counting comparisons: insertion sort ${R.ins.cmp}, merge sort ${R.mrg.cmp}, quicksort ${R.qck.cmp}, heapsort ${R.hp.cmp}. Quicksort on the same values already sorted: ${R.qsw.cmp}. For reference, n log₂ n = ${M.RACE_NLOGN} and the lower bound ⌈log₂ ${M.RACE_N}!⌉ = ${M.RACE_LB}.</p>
      <table class="data"><tr><th>sort</th><th>best</th><th>average</th><th>worst</th><th>extra memory</th><th>stable</th></tr>
        <tr><td>insertion</td><td>Θ(n)</td><td>Θ(n²)</td><td>Θ(n²)</td><td>O(1)</td><td>yes</td></tr>
        <tr><td>merge</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n)</td><td>yes</td></tr>
        <tr><td>quick</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n²)</td><td>O(log n) stack</td><td>no</td></tr>
        <tr><td>heap</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>O(1)</td><td>no</td></tr>
        <tr><td>counting / radix</td><td colspan="3">Θ(n + k) / Θ(d(n + b))</td><td>Θ(n + k)</td><td>yes</td></tr></table>
      <p>Comparisons are not the whole cost (quicksort’s moves are cheap and cache-friendly), but the shape is right: the quadratic sorts lose badly as n grows. In practice, use the language’s built-in sort; know which guarantees it gives (Python’s sorted is stable and O(n log n)), and reach for a linear-time sort only when the keys are small integers.</p>`,
    cam: cam([ST.race - 1.6, -0.8, 0], 29), lit: 'rcBars', look: { p: 8 }, scene: 'race',
    fig: 'Comparisons, every sort, one input',
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvArr: { text: 'Lomuto partition: i (blue) marks the end of the smaller part, j (red) scans. Smaller elements are swapped to i.', facts: nowFacts('cover') },
  isArr: { text: 'Insertion sort: the key (red) lifts out, larger sorted elements shift right, and it drops into the hole.', facts: () => [['comparisons', M.INS_RUN.cmp], ['shifts', M.INS_RUN.shifts], ['inversions', M.INS_INV]] },
  mgIn: { text: 'Two sorted halves. i and j point at their front elements; only those two are ever compared.', facts: nowFacts('merge') },
  mgOut: { text: 'The merged output, built left to right.', facts: () => [['result', list(M.MERGED.out)], ['comparisons', M.MERGED.cmp]] },
  qsArr: { text: 'Quicksort: each partition fixes its pivot (blue) and splits the range in two.', facts: nowFacts('quick') },
  wsArr: { text: 'Sorted input with the last element as pivot: every partition peels off one element.', facts: () => [['comparisons, sorted', M.WORST.cmp], ['comparisons, shuffled', M.TYPICAL.cmp], ['n(n − 1)/2', M.worstCmp(M.WORST_N)]] },
  hsTree: { text: 'The heap part of the array, drawn as a tree. Its root is always the largest remaining element.', facts: nowFacts('heapsort') },
  hsArr: { text: 'The array itself. The sorted part (blue) grows from the right end.', facts: () => [['input', list(M.HS)], ['comparisons', M.HS_RUN.cmp]] },
  dtTree: { text: 'Each oval is a comparison; each leaf an ordering. A sort run is one path; 3! = 6 leaves force height ≥ 3.', facts: () => [['leaves', 6], ['height', 3], ['⌈log₂ 3!⌉', Math.ceil(M.log2fact(3))]] },
  rxArr: { text: 'The list, collected from the buckets in order after each pass.', facts: nowFacts('radix') },
  rxBk: { text: 'Ten buckets, one per digit value. Elements go in in order, so each pass is stable.', facts: () => M.RADIX_RUN.map((p, d) => [['ones', 'tens', 'hundreds'][d], p.a.join(' ')]) },
  rcBars: { text: `Comparisons each algorithm made sorting the same ${M.RACE_N} shuffled values.`, facts: () => M.RACE.map(r => [r.name, r.cmp]) },
};
