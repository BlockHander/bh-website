// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 29, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// xs after each line of the methods program, read off the trace (a step holds the values after its line ran)
const mSteps = T.methods.steps;
const methodRows = T.methods.code.slice(1, -1).map((l, i) => [code(l), code(valueOf(mSteps[i + 1], 'xs'))]);
// best after each pass of the max loop: the values best took
const bests = [...new Set(T.maxloop.steps.map(s => valueOf(s, 'best')).filter(v => v !== undefined))];
const lo = outLines(T.listops), so = outLines(T.sortnone), sg = outLines(T.single);
const [fnd, cnt] = outLines(T.strmeth)[2].split(' ');
const sl = i => `${code(M.SLICES[i].text)} is ${code(outLines(T.slices)[i])}`;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Lists, tuples and strings', sub: 'sequences, and two names for one list',
    body: `
      <p class="lede">A <b>list</b> holds a sequence of values in order, written in square brackets. Unlike an int or a string, a list can <b>change</b>: items can be added, removed and replaced, and it is still the same list.</p>
      ${pre(T.alias.code)}
      ${outPre(T.alias)}
      <p><code>b = a</code> doesn’t copy the list. It makes <code>b</code> refer to the same list object as <code>a</code>, so <code>b.append(4)</code> changes the one list both names see: the figure draws two arrows into it. Two names for one object are <b>aliases</b>.</p>
      <p><code>a[:]</code> is a slice of the whole list (page 4.1), which builds a new list with the same items. <code>c</code> refers to that copy, so appending 5 to it leaves <code>a</code> alone. <code>list(a)</code> and <code>a.copy()</code> make the same kind of copy.</p>
      <p>A <b>tuple</b> (page 4.4) is a sequence that can’t change, and a <b>string</b> is a sequence of characters that can’t change either. All three share indexing, slicing, <code>len</code>, <code>in</code> and <code>for</code>.</p>`,
    cam: cam('alias'), lit: 'aliasR', look: {}, scene: 'alias',
    fig: 'Two names, one list',
  },
  {
    kicker: '4.1', title: 'Indexing and slicing', sub: 'positions from 0, windows between them',
    body: `
      <p class="lede">Each item has an <b>index</b>, its position counted from 0. <code>nums[0]</code> is the first item and <code>nums[len(nums) - 1]</code> the last; negative indices count from the end, so <code>nums[-1]</code> is the last too.</p>
      ${pre(T.slices.code)}
      ${outPre(T.slices)}
      <p>A <b>slice</b> <code>nums[start:stop]</code> is a new list of the items from index <code>start</code> up to but not including <code>stop</code>, like <code>range</code>. Picture the indices as fence posts between the items: the figure draws them in blue, and the slice takes what lies between. So ${sl(0)}, ${M.SLICES[0].idx.length} items.</p>
      ${tbl(['slice', 'takes'], [['<code>s[:stop]</code>', 'from the start'], ['<code>s[start:]</code>', 'to the end'], ['<code>s[-k:]</code>', 'the last k items'], ['<code>s[::step]</code>', 'every step-th item'], ['<code>s[::-1]</code>', 'every item, in reverse']])}
      <p>A third number is the <b>step</b>: ${sl(4)}. With a negative step the slice runs backward, and ${code('nums[::-1]')} is the list reversed. The figure numbers the items in the order the slice takes them.</p>
      ${pre(T.oob.code)}
      ${outPre(T.oob)}
      <p>A slice clips its bounds to the list, so ${code('nums[1:10]')} just stops at the end. An index past the end is an error: a list of 3 has indices 0, 1 and 2.</p>`,
    cam: cam('slices', 0, 0.3), lit: 'list', look: {}, scene: 'slices',
    fig: 'A slice between fence posts',
  },
  {
    kicker: '4.2', title: 'Changing a list', sub: 'methods that change it in place',
    body: `
      <p class="lede">A <b>method</b> is a function that belongs to an object, called with a dot: <code>xs.append(5)</code>. A list’s methods change that list <b>in place</b>; no new list is made.</p>
      ${pre(T.methods.code)}
      ${outPre(T.methods)}
      ${tbl(['line', 'xs afterward'], methodRows)}
      <p><code>append</code> adds to the end and <code>insert(i, x)</code> at index i, shifting the rest along. Assigning to an index replaces one item. <code>pop()</code> removes the last item and returns it, so <code>last</code> is ${val(T.methods, 'last')}; <code>remove(x)</code> removes the first item equal to x. <code>sort()</code> puts the items in order.</p>
      ${pre(T.sortnone.code)}
      ${outPre(T.sortnone)}
      <p>Methods that change a list return <code>None</code>, so <code>print(ys.sort())</code> prints ${so[0]}, and <code>ys = ys.sort()</code> would lose the list. The built-in <code>sorted</code> leaves its argument alone and returns a new sorted list.</p>
      ${pre(T.listops.code)}
      ${outPre(T.listops)}
      <p><code>len</code>, <code>in</code>, <code>sum</code>, <code>min</code> and <code>max</code> work on any list of numbers; <code>+</code> and <code>*</code> build new lists; <code>index(x)</code> finds where x first is.</p>`,
    cam: cam('methods'), lit: 'methodsH', look: {}, scene: 'methods',
    fig: 'One list, changed in place',
  },
  {
    kicker: '4.3', title: 'Looping over a list', sub: 'each item in turn',
    body: `
      <p class="lede"><code>for t in temps</code> binds <code>t</code> to each item of the list in order. With an accumulator (page 2.5), a loop can find a total, a count, or the largest value.</p>
      ${pre(T.maxloop.code)}
      ${outPre(T.maxloop)}
      <p><code>best</code> starts as the first item, ${bests[0]}. Each pass compares the next temperature with the best so far and keeps the larger: <code>best</code> goes ${bests.join(', then ')}. The built-in <code>max(temps)</code> gives the same answer; the loop is how it works.</p>
      <p>Starting <code>best</code> at the first item, not at 0, keeps the loop right for a list of negative numbers.</p>
      ${pre(T.enum.code)}
      ${outPre(T.enum)}
      <p><code>enumerate</code> gives each item with its index, for when the position matters too. To change the items of a list, loop over its indices, <code>for i in range(len(xs))</code>, and assign <code>xs[i]</code>: assigning to the loop variable only rebinds that name.</p>`,
    cam: cam('maxloop'), lit: 'maxloopF', look: {}, scene: 'maxloop',
    fig: 'The largest so far',
  },
  {
    kicker: '4.4', title: 'Tuples', sub: 'fixed sequences, and unpacking',
    body: `
      <p class="lede">A <b>tuple</b> is a sequence in parentheses that can’t change once made. It suits values that belong together, like a point’s two coordinates.</p>
      ${pre(T.tuples.code)}
      ${outPre(T.tuples)}
      <p><b>Unpacking</b> assigns a sequence’s items to several names at once: <code>x, y = point</code> gives x ${val(T.tuples, 'x')} and y ${val(T.tuples, 'y')}. The right side of <code>a, b = b, a</code> is a tuple built before either name changes, so it swaps them, with no temporary name. The last line tries to change the tuple and fails.</p>
      ${pre(T.single.code)}
      ${outPre(T.single)}
      <p>The comma makes a tuple, not the parentheses: <code>(5)</code> is just 5, and a one-item tuple is <code>(5,)</code>. Strings are sequences too, with <code>len</code>, <code>in</code> and slicing: <code>"Ada"[::-1]</code> is ${code(sg[1].split(' ')[2])}.</p>
      <p>Because a tuple can’t change, it can be a dictionary key (Chapter 5), and a function can return one to give back several values: <code>return lo, hi</code>.</p>`,
    cam: cam('tuples'), lit: 'tuplesH', look: {}, scene: 'tuples',
    fig: 'A tuple, unpacked',
  },
  {
    kicker: '4.5', title: 'String methods', sub: 'each one makes a new string',
    body: `
      <p class="lede">Strings can’t change, so a string method never changes its string: it returns a new one. Methods chain, each working on the last one’s result.</p>
      ${pre(T.strmeth.code)}
      ${outPre(T.strmeth)}
      <p><code>strip()</code> removes the spaces at both ends. <code>split(",")</code> cuts a string at each comma into a list of strings, and <code>" ".join(...)</code> does the reverse, gluing a list of strings together with a space between. <code>line</code> itself is never changed; the figure keeps it, and each method’s result is a new object.</p>
      ${tbl(['method', 'returns'], [['<code>s.upper()</code>, <code>s.lower()</code>', 'the string in capitals, or small letters'], ['<code>s.strip()</code>', 'without spaces at the ends'], ['<code>s.split(sep)</code>', 'a list of the parts between each sep'], ['<code>sep.join(parts)</code>', 'the parts, glued with sep'], ['<code>s.replace(a, b)</code>', 'every a replaced by b'], ['<code>s.find(t)</code>', 'the index where t first starts, or −1'], ['<code>s.count(t)</code>', 'how many times t appears']])}
      <p><code>clean.find("Love")</code> is ${fnd}: “Love” starts at index ${fnd}. <code>count("a")</code> is ${cnt}, because the capital A in “Ada” is a different character from a.</p>`,
    cam: cam('strmeth'), lit: 'strmethH', look: {}, scene: 'strmeth',
    fig: 'New strings, one by one',
  },
  {
    kicker: '4.6', title: 'List comprehensions', sub: 'a list built in one expression',
    body: `
      <p class="lede">A <b>list comprehension</b> builds a list from a loop in one line: <code>[expression for name in sequence if condition]</code>.</p>
      ${pre(T.comp.code)}
      ${outPre(T.comp)}
      <p><code>evens</code> keeps each <code>n</code> of <code>nums</code> for which <code>n % 2 == 0</code>: ${outLines(T.comp)[0]}. <code>squares</code> has no condition and transforms each value instead. The first comprehension does what this loop does:</p>
      ${pre(['evens = []', 'for n in nums:', '    if n % 2 == 0:', '        evens.append(n)'])}
      <p>Use a comprehension when each item is built by one expression; when the body needs several steps, a loop is clearer.</p>`,
    cam: cam('comp'), lit: 'compH', look: {}, scene: 'comp',
    fig: 'Filter, then transform',
  },
  {
    kicker: '4.7', title: 'Lists of lists', sub: 'a grid, and a shared row',
    body: `
      <p class="lede">A list can hold lists. A grid of rows is a list of row lists, and <code>grid[r][c]</code> is row r’s item at column c.</p>
      ${pre(T.grid.code)}
      ${outPre(T.grid)}
      <p>The comprehension runs <code>[0] * 3</code> once per row, so <code>grid</code> holds two separate row lists, and <code>grid[0][1] = 5</code> changes only the first.</p>
      <p><code>[[0] * 3] * 2</code> is different: it makes one row and repeats a <i>reference</i> to it. Both slots of <code>bad</code> refer to the same list (the figure’s two arrows meet), so setting <code>bad[0][1]</code> changes “both rows”. It is aliasing again, from the chapter’s first page.</p>
      <p>To loop over a grid, nest the loops: <code>for row in grid:</code> and inside it <code>for x in row:</code>.</p>`,
    cam: cam('grid', -0.6, 0.8, 30), lit: 'gridR', look: {}, scene: 'grid',
    fig: 'Two rows, or one row twice',
  },
];

const sa = s => M.sliceAt(M.U(s, 'slices'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  list: { text: 'The list nums: six items, each at an index counted from 0 (below it), or from the end with a negative index (under that). The items a slice takes rise, numbered in the order it takes them.', facts: s => [['slice', sa(s).S.text], ['indices', sa(s).S.idx.join(', ')], ['result', `[${sa(s).S.vals.join(', ')}]`]] },
  posts: { text: 'Start and stop sit between items, like fence posts: the slice takes everything between them, so it has stop − start items.', facts: s => sa(s).S.c === 1 ? [['start', sa(s).S.idx[0]], ['stop', sa(s).S.idx.at(-1) + 1], ['items', sa(s).S.idx.length]] : [['step', sa(s).S.c], ['note', 'with a step, the items are numbered instead']] },
};
