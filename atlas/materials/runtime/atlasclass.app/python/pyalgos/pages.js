// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 30, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const [linHit, linMiss] = outLines(T.linear)[0].split(' ');
const fmt = n => n.toLocaleString('en-US');
const G = M.GROW, big = G.at(-1);
const [pc, pf] = outLines(T.pairs)[0].split(' ');
const sel = M.SORTS.selection, ins = M.SORTS.insertion, mer = M.SORTS.merge;
const list = xs => `[${xs.join(', ')}]`;
const bs = outLines(T.bisect)[0].split(' ');

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Searching, sorting and efficiency', sub: 'how much work a program does',
    body: `
      <p class="lede">An <b>algorithm</b> is a step-by-step method for solving a problem. Many solve the same problem, and some do far less work than others. The simplest search checks each item in turn: <b>linear search</b>.</p>
      ${pre(T.linear.code)}
      ${outPre(T.linear)}
      <p>The first call finds 9 at index ${linHit} after checking three items; the second checks every item, finds no 5 and returns ${linMiss}. For a list of <i>n</i> items, linear search takes up to <i>n</i> checks: double the list and the worst case doubles.</p>
      ${pre(T.unsorted.code)}
      ${outPre(T.unsorted)}
      <p><code>in</code> and <code>index</code> do a linear search for you. This chapter asks how the work grows with <i>n</i>, and how to do less of it.</p>`,
    cam: cam('linear', -0.4), lit: 'linearF', look: {}, scene: 'linear',
    fig: 'Checking each item in turn',
  },
  {
    kicker: '7.1', title: 'Binary search', sub: 'halving a sorted list',
    body: `
      <p class="lede">If the list is <b>sorted</b>, a search can look at the middle item and rule out half the list at once. Repeating that is <b>binary search</b>.</p>
      ${pre(T.binary.code)}
      ${outPre(T.binary)}
      <p><code>lo</code> and <code>hi</code> mark the part still in play. The middle item, ${code(`nums[${M.PROBES[0].mid}]`)}, is ${M.PROBES[0].v}, less than ${M.TARGET}, so ${M.TARGET} can only be to its right: <code>lo</code> moves past it. The next probe, ${M.PROBES[1].v}, is still too small. The third finds ${M.TARGET} at index ${M.FOUND}: ${M.PROBES.length} probes for ${M.NUMS.length} items.</p>
      <p>Each probe halves the range, so <i>n</i> items need at most about log₂ <i>n</i> probes: ${G[1].bin} for ${fmt(G[1].n)} items, ${big.bin} for a million, where linear search could need a million checks. The price is keeping the list sorted.</p>
      ${pre(T.bisect.code)}
      ${outPre(T.bisect)}
      <p>Python’s <code>bisect</code> module does it for you: <code>bisect_left</code> gives where a value is, or where it would go (${bs[1]} for 13).</p>`,
    cam: cam('binary', -0.3, 0.4, 31), lit: 'sorted', look: {}, scene: 'binary',
    fig: 'Half ruled out at each probe',
  },
  {
    kicker: '7.2', title: 'Selection sort', sub: 'find the smallest, put it next',
    body: `
      <p class="lede"><b>Selection sort</b> finds the smallest item and swaps it to the front, then the smallest of the rest into second place, and so on.</p>
      ${pre(T.selection.code)}
      ${outPre(T.selection)}
      <p>The figure draws each value as a bar. After pass 1 the smallest, ${sel[1].xs[0]}, is at the front; after each pass one more bar (blue) is in its final place, and the bars that just moved are red. Pass 2 moves nothing, since ${sel[2].xs[1]} was already second.</p>
      <p>Pass 1 compares ${sel[0].xs.length - 1} pairs, pass 2 one fewer, and so on: <i>n</i>(<i>n</i> − 1)/2 comparisons in all, whatever the order. For ${sel[0].xs.length} items that is ${sel[0].xs.length * (sel[0].xs.length - 1) / 2}; for 1,000 items, ${fmt(G[2].pairs)}. The work grows with <i>n</i>².</p>`,
    cam: cam('selection', -0.3, 0.4, 31), lit: 'selectionBars', look: {}, scene: 'selection',
    fig: 'The smallest of the rest, each pass',
  },
  {
    kicker: '7.3', title: 'Insertion sort', sub: 'slide each item into place',
    body: `
      <p class="lede"><b>Insertion sort</b> keeps the front of the list sorted. Each pass takes the next item and slides it left past the larger ones, into its place among them.</p>
      ${pre(T.insertion.code)}
      ${outPre(T.insertion)}
      <p>After pass <i>k</i>, the first <i>k</i> + 1 items (blue) are in order among themselves, though later items may still go between them: pass 3 slides 1 all the way to the front. Pass 2 moves nothing, since 8 is already larger than everything before it.</p>
      <p>On a list that is nearly sorted, each item slides only a little, so insertion sort is fast, close to <i>n</i> steps. On a reversed list, every item slides all the way: about <i>n</i>²/2 steps, like selection sort.</p>`,
    cam: cam('insertion', -0.3, 0.4, 31), lit: 'insertionBars', look: {}, scene: 'insertion',
    fig: 'Each item slid into place',
  },
  {
    kicker: '7.4', title: 'Merge sort', sub: 'divide, sort, merge',
    body: `
      <p class="lede"><b>Merge sort</b> is recursive (page 3.6): split the list in half, sort each half, then <b>merge</b> the two sorted halves by repeatedly taking the smaller front item.</p>
      ${pre(T.merge.code)}
      ${outPre(T.merge)}
      <p>A part of fewer than 2 items is already sorted: the base case. The figure shows each merge as the calls return: first pairs (<code>xs[0:2]</code>, <code>xs[2:4]</code>), then the left half <code>xs[0:4]</code>, then the right half, then the whole list. The part just merged is blue.</p>
      <p>Halving ${mer[0].xs.length} items reaches single items in log₂ ${mer[0].xs.length} = 3 levels, and each level’s merges together touch all <i>n</i> items. So merge sort takes about <i>n</i> log₂ <i>n</i> steps: for a million items, about 20 million, against half a trillion for selection sort.</p>`,
    cam: cam('merge', -0.3, 0.3, 31), lit: 'mergeBars', look: {}, scene: 'merge',
    fig: 'Sorted halves, merged',
  },
  {
    kicker: '7.5', title: 'Big-O', sub: 'how work grows with n',
    body: `
      <p class="lede"><b>Big-O notation</b> describes how an algorithm’s steps grow as its input grows, ignoring constant factors: linear search is O(<i>n</i>), binary search O(log <i>n</i>), selection sort O(<i>n</i>²), merge sort O(<i>n</i> log <i>n</i>).</p>
      ${pre(T.steps.code)}
      ${outPre(T.steps)}
      ${tbl(['n', 'linear search', 'binary search', 'n(n − 1)/2'], G.map(g => [fmt(g.n), fmt(g.lin), g.bin, fmt(g.pairs)]))}
      <p>The figure draws the curves for small <i>n</i>: <i>n</i>² (red) soon leaves the others behind. The table shows why it matters: at a million items, binary search needs ${big.bin} probes and an <i>n</i>² sort about ${fmt(big.pairs)} comparisons. At a billion simple steps a second, that is about 8 minutes, against a fraction of a second for <i>n</i> log <i>n</i>.</p>
      <p>Big-O usually means the <b>worst case</b>. A faster computer multiplies the speed by a constant; a better algorithm changes the curve.</p>`,
    cam: cam('grow', 0, 0.2, 30), lit: 'curves', look: {}, scene: 'grow',
    fig: 'log n, n, n log n, n²',
  },
  {
    kicker: '7.6', title: 'Counting steps', sub: 'reading Big-O off the code',
    body: `
      <p class="lede">The Big-O of simple code can be read off its loops. One loop over <i>n</i> items is O(<i>n</i>). A loop inside a loop, each over the items, is O(<i>n</i>²).</p>
      ${pre(T.pairs.code)}
      ${outPre(T.pairs)}
      <p>This counts the pairs of <i>n</i> items: for each <code>i</code>, the inner loop runs over the items after it. With <i>n</i> = 4 that is 3 + 2 + 1 = ${pc}, matching <i>n</i>(<i>n</i> − 1)/2 = ${pf}. Comparing every pair, as a simple duplicate check does, is O(<i>n</i>²).</p>
      <p>Watch for hidden loops: <code>x in a_list</code>, <code>a_list.index(x)</code> and <code>a_list.remove(x)</code> each loop over the list, so putting one inside a loop makes O(<i>n</i>²). <code>x in a_set</code> and dictionary lookups take about the same time at any size (Chapter 5), so turning a list into a set first often fixes it.</p>`,
    cam: cam('pairs', -0.4), lit: 'pairsF', look: {}, scene: 'pairs',
    fig: 'A loop in a loop',
  },
  {
    kicker: '7.7', title: 'Sorting in practice', sub: 'sorted, sort and key',
    body: `
      <p class="lede">In real programs, use Python’s own sort: <code>sorted(xs)</code> returns a new sorted list, and <code>xs.sort()</code> sorts in place. It is <b>Timsort</b>, a mix of merge sort and insertion sort: O(<i>n</i> log <i>n</i>) at worst, and fast on lists already partly in order.</p>
      ${pre(T.practice.code)}
      ${outPre(T.practice)}
      <p><code>key=len</code> sorts by each word’s length instead of the word itself. <code>min</code> and <code>max</code> take a key too.</p>
      ${pre(T.stable.code)}
      ${outPre(T.stable)}
      <p>Python’s sort is <b>stable</b>: items with equal keys keep their order. “pear” stays ahead of “kiwi” (both 4 letters), and (“b”, 2) ahead of (“a”, 2). <code>lambda p: p[1]</code> is a one-line function that gives each pair’s second item. <code>reverse=True</code> sorts largest first.</p>
      <p>Writing the sorts yourself is how to understand them; in practice, the built-in one is faster and already tested.</p>`,
    cam: cam('practice', -0.4), lit: 'practiceH', look: {}, scene: 'practice',
    fig: 'Sorted by length, stably',
  },
];

const ba = s => M.binAt(M.U(s, 'binary'));
const sa = (s, k) => { const st = M.SORTS[k], a = M.seqAt(M.U(s, k), st.length); return { a, S: st[a.k] }; };
const sortPlate = (k, text) => ({ text, facts: s => { const { a, S } = sa(s, k); return [['step', a.k === 0 ? 'before' : a.k], ['list', list(S.xs)], ...(S.done ? [['blue', `indices ${S.done[0]} to ${S.done[1] - 1}`]] : [])]; } });
const ga = s => M.growAt(M.U(s, 'grow'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  sorted: { text: `The sorted list being searched for ${M.TARGET}. Items outside lo to hi are ruled out (lowered); mid, the item probed, is red.`, facts: s => [['lo', ba(s).P.lo], ['mid', `${ba(s).P.mid} (holds ${ba(s).P.v})`], ['hi', ba(s).P.hi], ['probe', `${ba(s).i + 1} of ${M.PROBES.length}`]] },
  selectionBars: sortPlate('selection', 'The list as bars. Each pass swaps the smallest remaining item into the next place (blue: final).'),
  insertionBars: sortPlate('insertion', 'The list as bars. Each pass slides the next item left into place among the sorted front (blue).'),
  mergeBars: sortPlate('merge', 'The list as bars. Each merge combines two sorted neighboring parts into one sorted part (blue).'),
  curves: { text: 'Steps against n for log₂ n, n, n log₂ n and n². For small n they are close; as n grows, n² pulls away.', facts: s => M.CURVES.map(C => [C.name, `${C.f(ga(s).n).toFixed(1)} at n = ${ga(s).n.toFixed(1)}`]) },
  n: { text: 'One input size n, and the steps each algorithm would take at it.', facts: s => M.CURVES.map(C => [C.what, C.f(ga(s).n).toFixed(1)]) },
};
