// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a listing on the page; note(i) may add a comment after line i
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c">// ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const list = a => `{${a.join(', ')}}`;
const brk = a => `[${a.join(', ')}]`;
const C = s => `<code>${esc(s)}</code>`;
const S = M.ALGO_STATS, LIN = M.LIN_T.map(t => M.linearSearch(M.LIN_A, t)), BIN = M.BIN_T.map(t => M.binarySearch(M.BIN_A, t));
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const insPasses = M.insertionPasses(M.SORT_A);
const passTable = `<table class="data"><tr><th>after pass</th><th>selection sort</th><th>insertion sort</th></tr>${M.SEL_RUN.passes.map((p, k) => `<tr><td>${k + 1}</td><td>${C(list(p))}</td><td>${C(list(insPasses[k]))}</td></tr>`).join('')}</table>`;
const methods = `<table class="data"><tr><th>method</th><th>what it does</th></tr>
  <tr><td>${C('int size()')}</td><td>the number of elements</td></tr>
  <tr><td>${C('boolean add(E obj)')}</td><td>appends obj to the end; returns true</td></tr>
  <tr><td>${C('void add(int index, E obj)')}</td><td>inserts obj at index (0 ≤ index ≤ size), moving the elements at index and higher right; size goes up by 1</td></tr>
  <tr><td>${C('E get(int index)')}</td><td>returns the element at index</td></tr>
  <tr><td>${C('E set(int index, E obj)')}</td><td>replaces the element at index with obj; returns the element that was there</td></tr>
  <tr><td>${C('E remove(int index)')}</td><td>removes the element at index, moving the elements above it left; size goes down by 1; returns the element removed</td></tr></table>`;
const scanner = `<table class="data"><tr><th>member</th><th>what it does</th></tr>
  <tr><td>${C('File(String pathname)')}</td><td>a File for the named file</td></tr>
  <tr><td>${C('Scanner(File f)')}</td><td>a Scanner that reads the file</td></tr>
  <tr><td>${C('int nextInt()')}, ${C('double nextDouble()')}, ${C('boolean nextBoolean()')}</td><td>the next int, double or boolean; an ${C('InputMismatchException')} if the next token is not one</td></tr>
  <tr><td>${C('String next()')}</td><td>the next token, as a String</td></tr>
  <tr><td>${C('String nextLine()')}</td><td>the rest of the current line (can be the empty string right after another Scanner method)</td></tr>
  <tr><td>${C('boolean hasNext()')}</td><td>true if there is another token to read</td></tr>
  <tr><td>${C('void close()')}</td><td>closes the scanner, and the file</td></tr></table>`;
const R = M.CREATE_RUN, DR = M.DATA_RUN, G = M.GRID_RUN;
const SCORE_AFTER = M.SCORE_PTS.map(p => p + M.SCORE_BONUS).join(' and '), LIN_ALL = M.BIN_A.length;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Data collections', sub: 'arrays, ArrayLists, searching and sorting',
    body: `
      <p class="lede">A <b>collection</b> keeps many related values under one name: a <b>1D array</b>, an <b>ArrayList</b>, or a <b>2D array</b>. Each value, an <b>element</b>, is reached by its <b>index</b>, counting from 0.</p>
      <p>The figure is an ${C(`int[] a = ${list(M.COVER)};`)} being sorted by <b>insertion sort</b>: the next element (red) is lifted out, the sorted part (blue) shifts right to open a hole, and it drops in. Sorting these ${M.COVER.length} values takes ${M.COVER_SORT.cmp} comparisons and ${M.COVER_SORT.shifts} shifts, and ends ${C(list(M.COVER_SORT.a))}.</p>
      <p>This is AP Computer Science A Unit 4, the largest unit: <b>30–40%</b> of the multiple-choice section, and the subject of two of the four free-response questions (Data Analysis with ArrayList, and 2D Array).</p>
      <p>It runs: data and its ethics (4.1–4.2); arrays: creating, traversing, standard algorithms (4.3–4.5); reading a text file (4.6); wrapper classes (4.7); ArrayLists (4.8–4.10); 2D arrays (4.11–4.13); searching and sorting (4.14–4.15); and recursion, with binary search and merge sort (4.16–4.17).</p>`,
    cam: cam([0, 0.8, 0], 22), lit: 'cArr', look: { p: 0 }, scene: 'cover',
    fig: 'Insertion sort on an array',
  },
  {
    kicker: '4.1–4.2', title: 'Data sets, and the people in them', sub: 'privacy, bias and data quality',
    body: `
      <p class="lede">A <b>data set</b> is a collection of specific pieces of information. To answer a question with it, a program reads its values one at a time and processes each according to the outcome it wants.</p>
      <p>The figure is a hypothetical data set: one day of records from a step-counting app, shown as a table and as a chart (a chart or table is a good way to plan the algorithm). To find the average, the program reads one record at a time: if the steps value is there, add it to the total and add 1 to the count; at the end, divide. ${DR.count} of the ${M.DATA.length} records have a value, totaling ${DR.total}, so the average is ${DR.avg} steps.</p>
      <p><b>Data quality.</b> Some data sets are <b>incomplete</b> or contain <b>inaccurate</b> data, and a program that uses them can work incorrectly or inefficiently. Here one record is missing its value; a program that counted it as 0 would report a lower average.</p>
      <p><b>Bias.</b> Programmers should know how a data set was collected, and the potential for bias in that method, before using it to draw conclusions or extrapolate. This one came only from people who use the app, and has no one aged ${M.DATA_MISSING_AGE}; it says nothing about them. <b>Algorithmic bias</b> is systemic and repeated errors in a program that create unfair outcomes for a specific group of users.</p>
      <p><b>Fit.</b> A data set collected for one question may not give correct answers to a different one. Steps logged by app users can describe those users’ days; they cannot tell you how active a whole town is.</p>
      <p><b>Privacy.</b> Collecting and storing personal data on computer systems puts personal privacy at risk. When developing programs, programmers should try to safeguard it: the names here are withheld, and the program needs no more than the steps it averages.</p>`,
    cam: cam([ST.data - 0.45, -1.1, 0], 29), lit: 'dRead', look: { p: 1 }, scene: 'data',
    fig: 'A data set, read one record at a time',
  },
  {
    kicker: '4.3', title: 'Creating an array', sub: 'new, length, and indices 0 to length − 1',
    body: `
      <p class="lede">An <b>array</b> stores multiple values of the <b>same type</b>, either primitive values or object references. Its <b>length</b> is fixed when it is created and cannot change.</p>
      ${pre(M.CREATE, i => [`${R.scores.length} elements, all 0`, '', '', `${R.scores[4]}`, `${R.n}`, R.error][i])}
      <p>Created with <b>new</b>, every element starts at the default value for its type: <b>0</b> for int, <b>0.0</b> for double, <b>false</b> for boolean, and <b>null</b> for a reference type such as String. ${C('scores.length')} is the length, an attribute (no parentheses).</p>
      <p><b>Square brackets</b> access and modify an element by index. The valid indices are <b>0 through length − 1</b>, inclusive: here 0 to ${R.n - 1}. ${C(`scores[${R.n}]`)} is past the end and throws an <b>${R.error}</b>, as do negative indices.</p>
      <p>An <b>initializer list</b> creates and fills an array in one step; its length is the number of values:</p>
      ${pre(M.SNIP.init, i => ['', '{null, null, null}', '4', '7', 'null'][i])}`,
    cam: cam([ST.create + 0.9, 0.2, 0], 31), lit: 'crArr', look: { p: 2 }, scene: 'create',
    fig: 'new int[5], then an index past the end',
  },
  {
    kicker: '4.4', title: 'Traversing an array', sub: 'indexed for, while, and enhanced for',
    body: `
      <p class="lede">A <b>traversal</b> uses a loop to access all of an array’s elements, or an ordered sequence of them.</p>
      <p>An indexed <b>for</b> loop or a <b>while</b> loop reaches each element through its index, so it can change the array. The top row of the figure doubles every element of ${C(`a = ${list(M.TRAV_A)}`)}, which becomes ${C(list(M.TRAV_RUN.a))}. A <b>while</b> loop traversal, printing each element:</p>
      ${pre(M.SNIP.whileT)}
      <p>An <b>enhanced for</b> loop, ${C('for (int v : b)')}, has no index. Each time round, its <b>enhanced for loop variable</b> v is assigned a <b>copy</b> of the next element. Assigning a new value to v changes the copy, <b>not the array</b>: after the bottom loop, b is still ${C(list(M.TRAV_RUN.b))}.</p>
      <p>When an array holds <b>object references</b>, the variable is a copy of the reference, so calling a method on it can change the object’s attributes. Assigning a new object to it still changes nothing in the array. With a class Score whose ${C('addBonus')} adds to its points, and ${C(`scores`)} holding Scores of ${M.SCORE_PTS.join(' and ')} points:</p>
      ${pre(M.SNIP.objects, i => ['', `the Scores now have ${SCORE_AFTER} points`, '', 'the array is unchanged'][i])}
      <p>Any enhanced for loop can be rewritten as an indexed for loop or a while loop; not every indexed loop can be rewritten as an enhanced for loop (it cannot assign to elements, or visit only some indices).</p>`,
    cam: cam([ST.trav + 0.8, 0.05, 0], 25), lit: 'tvV', look: { p: 3 }, scene: 'trav',
    fig: 'Indexed for changes the array; enhanced for copies',
  },
  {
    kicker: '4.5', title: 'Array algorithms', sub: 'the standard traversals',
    body: `
      <p class="lede">A handful of standard algorithms, each a traversal, solve most array problems. On ${C(`int[] a = ${list(M.ALGO_A)};`)}:</p>
      <p><b>Minimum or maximum.</b> Start with the first element and replace it whenever a larger (or smaller) one appears: the figure finds ${M.ALGO_RUN.max}. Starting from a[0], not from 0, keeps it right for all-negative data.</p>
      <p><b>Sum or average.</b> Cast before dividing, or integer division drops the fraction:</p>
      ${pre(M.SNIP.sum, i => i === 3 ? `${S.avg}` : '')}
      <p><b>At least one</b>, <b>all</b>, and <b>how many</b> have a property:</p>
      ${pre([...M.SNIP.any, ...M.SNIP.all, ...M.SNIP.count], i => i === 3 ? `${S.anyNeg}` : i === 7 ? `${S.allPos}` : i === 11 ? `${S.evens}` : '')}
      <p><b>Consecutive pairs</b> (stop one early, so a[i + 1] exists) and <b>duplicates</b> (compare each element with every later one):</p>
      ${pre([...M.SNIP.pairs, ...M.SNIP.dup], i => i === 3 ? `${S.rises}` : i === 8 ? `${S.dup}` : '')}
      <p><b>Shift or rotate</b>: save the element that falls off, move the rest one place, put it back at the other end. Rotating left gives ${C(list(S.rotL))}:</p>
      ${pre(M.SNIP.rotate)}
      <p><b>Reverse</b>: swap the ends and move inward, for a.length / 2 swaps (${M.ALGO_RUN.swaps} here; the middle element stays). A swap needs temp, or the first assignment overwrites a value before it is copied. The figure ends at ${C(list(M.ALGO_RUN.reversed))}.</p>`,
    cam: cam([ST.algo + 0.6, 3.8, 0], 28), lit: 'agArr', look: { p: 4 }, scene: 'algo',
    fig: 'Find the maximum, then reverse',
  },
  {
    kicker: '4.6', title: 'Reading a text file', sub: 'File, Scanner, and throws IOException',
    body: `
      <p class="lede">A <b>file</b> is storage for data that persists when the program is not running; a program can read it while it runs.</p>
      <p>A file is connected to a program with the <b>File</b> and <b>Scanner</b> classes: create a File with the file’s name, then a Scanner from the File. The figure reads ${C(M.FILE_NAME)}, whose ${M.FILE_LINES.length} lines hold ${M.FILE_TOKENS.length} numbers, into an array:</p>
      ${pre(M.SNIP.fileMethod)}
      <p>A file may not open (the name may be wrong), and Java requires the program to say what to do then. One way is to add <b>throws IOException</b> to the method’s header; if the file cannot be opened, the program terminates. File and IOException are in the <b>java.io</b> package (Scanner is in java.util), so they need import statements.</p>
      <p><b>hasNext</b> as the loop condition reads until the data runs out. <b>close</b> the file when finished.</p>
      ${scanner}
      <p>A line can be read whole and cut with ${C('split')}, which returns a String array of the pieces between matches of its argument; ${C('Integer.parseInt')} turns a piece into an int (4.7):</p>
      ${pre(M.SNIP.split, i => ['', '{"Ada", "90"}', '', '90'][i])}
      <p>Outside the course and exam: input from the keyboard; code that uses both nextLine and the other Scanner methods on the same input source (their different handling of whitespace needs adjusting for); and the special properties of the regular expressions split accepts.</p>`,
    cam: cam([ST.file - 0.5, 3.3, 0], 36), lit: 'flArr', look: { p: 5 }, scene: 'file',
    fig: 'Tokens from a file into an array',
  },
  {
    kicker: '4.7', title: 'Wrapper classes', sub: 'Integer, Double, autoboxing and unboxing',
    body: `
      <p class="lede"><b>Integer</b> and <b>Double</b> are classes whose objects each hold one int or one double. They are in <b>java.lang</b>, so they need no import.</p>
      ${pre(M.WRAP_CODE, i => ['autoboxing', 'unboxing', `a new Integer, ${M.WRAP_RUN.x}`][i])}
      <p><b>Autoboxing</b> is the compiler’s automatic conversion of an int to an Integer, or a double to a Double. It happens when a primitive is assigned to a variable of the wrapper class, or passed to a method that expects the wrapper class. <b>Unboxing</b> is the reverse, when a wrapper object is assigned to a primitive variable or passed to a method that expects the primitive.</p>
      <p>Integer and Double objects are <b>immutable</b>: once made, they cannot be changed. ${C('x = x + 1')} does not change the object x refers to. It unboxes ${M.WRAP_RUN.y}, adds 1, and boxes a <b>new</b> Integer ${M.WRAP_RUN.x}; x now refers to it, and the old object (gray) is untouched. y was a copy of the value, and is still ${M.WRAP_RUN.y}.</p>
      <p>Collections such as ArrayList hold only object references, which is why wrapper classes matter: an ${C('ArrayList<Integer>')} accepts ints by autoboxing and hands them back by unboxing. Two class methods turn Strings into numbers:</p>
      ${pre(M.SNIP.parse, i => ['42', '2.5', '', 'autoboxed', 'unboxed: 42'][i])}`,
    cam: cam([ST.wrap - 0.55, 0.45, 0], 22), lit: 'wpObj', look: { p: 6 }, scene: 'wrap',
    fig: 'Boxing, unboxing, and a new Integer',
  },
  {
    kicker: '4.8', title: 'ArrayList methods', sub: 'a list that grows and shrinks',
    body: `
      <p class="lede">An <b>ArrayList</b> is mutable in size: elements can be added and removed, and it grows and shrinks to fit. It holds <b>object references</b>, never primitives.</p>
      ${pre(M.ALIST_CODE, i => ['', '', '', '', '', `old is "${M.ALIST_RUN.old}"`, `gone is "${M.ALIST_RUN.gone}"`][i])}
      <p>${C('ArrayList()')} constructs an empty list. The <b>type parameter</b> in ${C('ArrayList<E>')} sets the type of the elements, and so of the methods’ parameters and return values: ${C('ArrayList<String>')} lets the compiler catch, at compile time, errors that a plain ${C('ArrayList')} would leave to run time. ArrayList is in <b>java.util</b>: ${C('import java.util.ArrayList;')}</p>
      <p>Indices run from <b>0 to size() − 1</b>. In the figure, ${C('add(1, "Bo")')} moves Lin and Raj right to make room; ${C('set')} replaces without moving anything and returns the element it replaced; ${C('remove(0)')} closes the gap by moving everything left and returns what it removed. The list ends ${C(brk(M.ALIST_RUN.list))}, size ${M.ALIST_RUN.size}.</p>
      ${methods}
      <p>An array’s size is ${C('a.length')}, a String’s is ${C('s.length()')}, and an ArrayList’s is ${C('list.size()')}.</p>`,
    cam: cam([ST.alist + 0.2, 3.6, 0], 29), lit: 'alList', look: { p: 7 }, scene: 'alist',
    fig: 'Add, insert, set and remove',
  },
  {
    kicker: '4.9', title: 'Traversing an ArrayList', sub: 'and deleting without skipping',
    body: `
      <p class="lede">An ArrayList is traversed like an array, with ${C('size()')} for the length and ${C('get(i)')} for the element. A traversal can use iteration (a loop) or recursion (4.16).</p>
      <p>Deleting during a traversal needs care. ${C('remove(i)')} moves every later element one place left, so the next element lands at index i, and the loop’s ${C('i++')} steps over it without checking it. The top row removes the even numbers from ${C(brk(M.SKIP_A))} going forward: ${M.SKIP_F.skipped.join(' and ')} slides into the place just checked and is never looked at, and the list ends ${C(brk(M.SKIP_F.list))}, still holding an even number.</p>
      ${pre(M.SKIP_FWD, i => i === 2 ? `skips the next element` : '')}
      <p>Two fixes. Traverse <b>backward</b>: removing moves only elements already checked (bottom row, ending ${C(brk(M.SKIP_B.list))}). Or go forward but <b>only advance i when nothing was removed</b>:</p>
      ${pre(M.SNIP.removeWhile, i => i === 7 ? brk(M.SKIP_B.list) : '')}
      <p>An index outside 0 to size() − 1 throws an <b>IndexOutOfBoundsException</b>. And changing the size of an ArrayList while traversing it with an <b>enhanced for</b> loop can throw a <b>ConcurrentModificationException</b>: in an enhanced for loop, do not add or remove elements.</p>`,
    cam: cam([ST.skip - 0.5, 0.55, 0], 28), lit: 'skF', look: { p: 8 }, scene: 'skip',
    fig: 'Removing forward skips; backward does not',
  },
  {
    kicker: '4.10', title: 'ArrayList algorithms', sub: 'insert, delete, and two collections at once',
    body: `
      <p class="lede">Every standard array algorithm (4.5) works on an ArrayList, with get, set and size(). Two more are natural to a list: <b>inserting</b> and <b>deleting</b> elements.</p>
      ${pre(M.INSERT_CODE)}
      <p>The figure keeps a list in order. To insert ${M.INSERT_VALS[0]} into ${C(brk(M.INSERT_START))}, i moves past every element smaller than it and stops at ${M.INSERT_RUN.at[0]}; ${C(`add(${M.INSERT_RUN.at[0]}, ${M.INSERT_VALS[0]})`)} moves the larger ones right. ${M.INSERT_VALS[1]} is larger than everything, so i reaches size() and it is added at the end: ${C('add(size(), val)')} is allowed, since add’s index may be 0 to size. The list ends ${C(brk(M.INSERT_RUN.list))}.</p>
      <p>The order of the test matters: ${C('i < list.size()')} is checked first, so ${C('list.get(i)')} is never called with i equal to size() (short-circuit evaluation).</p>
      <p>Some algorithms traverse <b>several collections at once</b>, with one index for all of them. Here two parallel arrays, ${C(`names = ${list(M.PAR_NAMES.map(s => `"${s}"`))}`)} and ${C(`scores = ${list(M.PAR_SCORES)}`)}, build a list of who passed:</p>
      ${pre(M.SNIP.parallel, i => i === 3 ? brk(M.PAR_RUN) : '')}
      <p>This is the shape of the free-response question on data analysis with an ArrayList: traverse, test, and build or change a list.</p>`,
    cam: cam([ST.insert - 0.4, 2.85, 0], 29), lit: 'inList', look: { p: 9 }, scene: 'insert',
    fig: 'Insert in order',
  },
  {
    kicker: '4.11', title: '2D arrays', sub: 'an array of arrays',
    body: `
      <p class="lede">A <b>2D array</b> is stored as an <b>array of arrays</b>: an outer array whose elements are references to row arrays. It is created and indexed much like a 1D array, its size is fixed when it is created, and it can hold primitives or object references.</p>
      ${pre(M.GRID_CODE, i => ['3 rows of 4 zeros', '', 'the same row, not a copy', 'grid[1][0] is 5 too', `${G.r}`, `${G.c}`][i])}
      <p><b>[row][col]</b> accesses and modifies one element: on the exam the first index is the row and the second the column. One set of brackets, ${C('grid[1]')}, is a whole row, a 1D array. Since it is a reference to that row, changing ${C('row[0]')} changes ${C('grid[1][0]')}.</p>
      <p><b>grid.length</b> is the number of rows, ${G.r}; <b>grid[0].length</b> the number of columns, ${G.c}. Valid row indices are 0 to ${G.r - 1}, column indices 0 to ${G.c - 1}; anything else throws an ArrayIndexOutOfBoundsException. Elements created with new get the same defaults as a 1D array’s.</p>
      <p>An initializer list is a list of row lists:</p>
      ${pre(M.SNIP.init2D, i => ['', '{1, 2, 3}', '4', '2 3'][i])}
      <p>Only rectangular 2D arrays (every row the same length) are in the course.</p>`,
    cam: cam([ST.grid - 0.2, 1.4, 0], 27), lit: 'grOuter', look: { p: 10 }, scene: 'grid',
    fig: 'Rows referenced from an outer array',
  },
  {
    kicker: '4.12', title: 'Traversing a 2D array', sub: 'row-major and column-major order',
    body: `
      <p class="lede"><b>Nested loops</b> traverse a 2D array: one loop chooses a row or column, the other walks along it.</p>
      <p><b>Row-major order</b> goes across each row in turn: the outer loop picks the row. <b>Column-major order</b> goes down each column: the outer loop picks the column. On the grid of 1 to ${M.ORDER_RUN.row.length} in the figure:</p>
      <table class="data"><tr><th>order</th><th>prints</th></tr><tr><td>row-major</td><td>${C(M.ORDER_RUN.row.join(' '))}</td></tr><tr><td>column-major</td><td>${C(M.ORDER_RUN.col.join(' '))}</td></tr></table>
      <p>In both, the row index goes with ${C('g.length')} and the column index with ${C('g[0].length')}, and the access stays ${C('g[r][c]')}; only which loop is outside changes. Other, uniquely defined orders (a single column, the diagonal, the border) are nested or single loops of the same kind.</p>
      <p>With <b>enhanced for</b> loops, the outer variable is a row, so its type is ${C('int[]')}; the inner variable is an element, an ${C('int')}. This is always row-major:</p>
      ${pre(M.SNIP.enhanced2D, i => i === 3 ? `${M.ORDER_RUN.row.reduce((a, b) => a + b, 0)}` : '')}
      <p>As in 1D, assigning to the enhanced for loop variable does not change the array.</p>`,
    cam: cam([ST.order - 0.7, 0.3, 0], 37), lit: 'orRow', look: { p: 11 }, scene: 'order',
    fig: 'Row-major and column-major',
  },
  {
    kicker: '4.13', title: '2D array algorithms', sub: 'a row, a column, or the whole grid',
    body: `
      <p class="lede">The standard algorithms all carry over to 2D, over the whole array or a designated row, column, or other part of it: minimum or maximum, sum or average, at least one, all, how many, consecutive pairs, duplicates, shifting or rotating a row or column, and reversing one.</p>
      <p>The figure sums each column, column-major. The sums array has one slot per column, so it is made with ${C('grid[0].length')}:</p>
      ${pre(M.GSUM_CODE, i => i === 3 ? `sums is ${list(M.GSUM_RUN)}` : '')}
      <p>For one row, fix the row index and loop over the columns. The maximum of row ${C('r')} (here row 1, ${C(list(M.GSUM_G[1]))}):</p>
      ${pre(M.SNIP.rowMax, i => i === 3 ? `${Math.max(...M.GSUM_G[1])}` : '')}
      <p>For one column, fix the column and loop over the rows, up to ${C('grid.length')}. Mixing the two bounds up is the classic 2D bug: it throws ArrayIndexOutOfBoundsException on a grid that is not square, and hides on one that is, where the two lengths are equal.</p>
      <p>This is the free-response question on 2D arrays: traverse all or part of a grid and compute, check, or rearrange.</p>`,
    cam: cam([ST.gsum - 1.1, 1.15, 0], 31), lit: 'gsSums', look: { p: 12 }, scene: 'gsum',
    fig: 'The sum of each column',
  },
  {
    kicker: '4.14', title: 'Linear search', sub: 'check each element in turn',
    body: `
      <p class="lede"><b>Linear search</b> checks each element in order until it finds the value it wants or has checked them all. It works on an array or an ArrayList, sorted or not, and can start from either end.</p>
      ${pre(M.LINEAR_CODE)}
      <p>In the figure, ${C(`arr = ${list(M.LIN_A)}`)}. Searching for ${M.LIN_T[0]} returns ${LIN[0].at} after ${LIN[0].cmp} comparisons. Searching for ${M.LIN_T[1]}, which is not there, checks all ${LIN[1].cmp} elements and returns −1.</p>
      <p>The ${C('return -1')} sits after the loop: a search can only say “not found” once every element has been checked. Putting it in an else inside the loop returns −1 at the first mismatch.</p>
      <p>In a <b>2D array</b>, access each row, then search that row:</p>
      ${pre(M.SNIP.search2D)}`,
    cam: cam([ST.linear - 0.3, 2.75, 0], 32), lit: 'lnArr', look: { p: 13 }, scene: 'linear',
    fig: 'Linear search: found, then not found',
  },
  {
    kicker: '4.15', title: 'Selection sort and insertion sort', sub: 'two ways to put a list in order',
    body: `
      <p class="lede">Selection sort and insertion sort are iterative sorting algorithms for an array or an ArrayList. Both grow a sorted part from the left, one element per pass.</p>
      <p><b>Selection sort</b> repeatedly <b>selects the smallest</b> element of the unsorted part and swaps it into its correct and <b>final</b> position at the end of the sorted part (or selects the largest, filling from the right).</p>
      ${pre(M.SELECTION)}
      <p><b>Insertion sort</b> takes the next element of the unsorted part and <b>inserts</b> it into its correct, but not necessarily final, position in the sorted part, shifting sorted elements right to make room (the listing is on the first page).</p>
      <p>The figure runs both on ${C(list(M.SORT_A))}. Selection sort always makes n(n − 1)/2 comparisons, ${M.SEL_RUN.cmp} for ${M.SORT_A.length} elements, however the data starts. Insertion sort made ${M.INS_RUN.cmp}: it stops comparing as soon as it finds the key’s place, so on data already nearly in order it does far less work.</p>
      ${passTable}
      <p>Exam questions often show the array after some passes and ask which sort it is. After selection sort’s passes the sorted part holds the smallest values overall; after insertion sort’s, it holds the first values, in order.</p>
      <p>Only selection sort, insertion sort, and merge sort (4.17) are in the course.</p>`,
    cam: cam([ST.sorts - 0.4, -1.75, 0], 29), lit: 'soIns', look: { p: 14 }, scene: 'sorts',
    fig: 'Selection sort above, insertion sort below',
  },
  {
    kicker: '4.16', title: 'Recursion', sub: 'a method that calls itself',
    body: `
      <p class="lede">A <b>recursive method</b> calls itself. It has at least one <b>base case</b>, which stops the recursion, and at least one <b>recursive call</b>. Recursion is another form of repetition.</p>
      ${pre(M.SUMTO)}
      <p>Each call has <b>its own set of local variables</b>, including its parameters. The figure stacks one frame per call: ${C(`sumTo(${M.SUM_N})`)} calls ${C(`sumTo(${M.SUM_N - 1})`)} and waits, and so on down to ${C('sumTo(0)')}, the base case, which returns 0 without calling again. Then each waiting frame finishes in turn, adding its own n to what came back: ${C(`sumTo(${M.SUM_N})`)} is ${M.SUM_RES}.</p>
      <p>The parameter values capture the progress of the recursion, as a loop control variable captures the progress of a loop. Here n goes ${Array.from({ length: M.SUM_N + 1 }, (_, k) => M.SUM_N - k).join(', ')}: each call is one step closer to the base case. A call that never reaches a base case recurses until the program runs out of memory for frames.</p>
      <p>Any recursive solution can be written iteratively, and vice versa. The same sum as a loop:</p>
      ${pre(M.SNIP.sumToLoop, i => i === 2 ? `${M.SUM_RES} when n is ${M.SUM_N}` : '')}
      <p>On the exam, recursion is read and traced, not written: <b>writing recursive code is outside the course and exam</b>. To trace one, write down each call with its parameters, find the base case, then work back up.</p>`,
    cam: cam([ST.stack - 1.25, 0.3, 0], 27), lit: 'stStack', look: { p: 15 }, scene: 'stack',
    fig: 'The call stack for sumTo(4)',
  },
  {
    kicker: '4.17', title: 'Binary search', sub: 'halve a sorted array each call',
    body: `
      <p class="lede"><b>Binary search</b> needs the data in <b>sorted order</b>. It starts at the middle element and eliminates half of the array or ArrayList with each recursive call, until it finds the value or has eliminated everything.</p>
      ${pre(M.BINARY)}
      <p>Called as ${C('search(a, target, 0, a.length - 1)')} on the ${M.BIN_A.length} sorted values in the figure. For ${M.BIN_T[0]}: mid is ${BIN[0].calls.map(c => c.mid).join(', then ')}, and it returns ${BIN[0].at} after ${BIN[0].calls.length} calls. For ${M.BIN_T[1]}, which is not there: mid is ${BIN[1].calls.filter(c => c.mid !== null).map(c => c.mid).join(', ')}, then low passes high and the ${BIN[1].calls.length}th call returns −1. Linear search would have checked ${LIN_ALL} elements to say “not found”.</p>
      <p>${C('(low + high) / 2')} is integer division, so mid rounds down. Binary search is typically more efficient than linear search: each comparison halves what is left. It can be written iteratively or recursively:</p>
      ${pre(M.SNIP.binIter)}
      <p>Recursion can traverse <b>Strings, arrays, and ArrayLists</b>: handle the first part, and let a recursive call handle the rest. This one counts the x’s in a String; ${C(`countX("${M.COUNTX_S}")`)} returns ${M.COUNTX_RUN}:</p>
      ${pre(M.SNIP.countX)}
      <p>Only linear search and binary search are in the course.</p>`,
    cam: cam([ST.bsearch - 1.1, 5.15, 0], 33), lit: 'bsArr', look: { p: 16 }, scene: 'bsearch',
    fig: 'Binary search, call by call',
  },
  {
    kicker: '4.17', title: 'Merge sort', sub: 'split, then merge',
    body: `
      <p class="lede"><b>Merge sort</b> is a recursive sorting algorithm for an array or an ArrayList. It repeatedly divides the array into smaller subarrays until each has one element, then merges the sorted subarrays back together, in order, into the final sorted array.</p>
      <p>A one-element subarray is already sorted: that is the base case. Merging two sorted subarrays needs only their front elements: take the smaller, move on, repeat. The figure sorts ${C(list(M.MERGE_A))}:</p>
      <table class="data"><tr><th>stage</th><th>subarrays</th></tr>${M.MERGE_RUN.levels.map((L, k) => `<tr><td>${k ? `merged into ${L[0].length}s` : 'split to 1s'}</td><td>${C(L.map(g => list(g)).join(' '))}</td></tr>`).join('')}</table>
      <p>One way to write it (the merge step uses a temporary array):</p>
      ${pre(M.SNIP.mergeSort)}
      <p>Exam questions ask for the result of a step: which subarrays exist after the splitting, or what the array holds after a given merge. Merge sort is usually far faster than selection or insertion sort on large data, at the cost of the extra array. Sorting algorithms other than selection, insertion and merge sort are outside the course.</p>`,
    cam: cam([ST.merge, 0.1, 0], 32, -3, 4), lit: 'mgTree', look: { p: 17 }, scene: 'merge',
    fig: 'Merge sort: split, then merge',
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cArr: { text: `An int array of ${M.COVER.length}, sorted in place by insertion sort: red is the key being placed, blue the sorted part.`, facts: s => [['now', M.at(s, 'cover').cur.ro], ['comparisons in all', M.COVER_SORT.cmp], ['shifts in all', M.COVER_SORT.shifts]] },
  dTable: { text: 'A hypothetical data set: one record per user, names withheld. Each row is one piece of data the program reads.', facts: () => [['records', M.DATA.length], ['with a steps value', DR.count]] },
  dBars: { text: 'The same values as a chart. A chart or table helps plan the algorithm before writing it.', facts: () => [['largest', Math.max(...M.DATA.filter(d => d.steps !== null).map(d => d.steps))], ['smallest', Math.min(...M.DATA.filter(d => d.steps !== null).map(d => d.steps))]] },
  dGap: { text: `No one aged ${M.DATA_MISSING_AGE} is in the data: conclusions about them, or about everyone, cannot be drawn from it.`, facts: () => [['records for this group', 0]] },
  dRead: { text: 'The record being read. Values are accessed one at a time and processed: added to the total and counted, or skipped if missing.', facts: s => { const k = M.dataAt(s), st = k >= 0 ? DR.steps[Math.min(k, M.DATA.length - 1)] : { total: 0, count: 0 }; return [['total', st.total], ['count', st.count], ['average at the end', DR.avg]]; } },
  crArr: { text: 'new int[5]: five elements, each 0 until assigned. Valid indices 0 to 4.', facts: nowFacts('create') },
  crN: { text: 'n = scores.length: the length attribute, fixed when the array was created.', facts: () => [['scores.length', R.n], ['last valid index', R.n - 1]] },
  crDef: { text: 'The defaults new gives each element type.', facts: () => M.DEFAULTS.map(([t, v]) => [t, v]) },
  tvA: { text: 'The indexed loop reaches a[i], the element itself, so a[i] = a[i] * 2 changes the array.', facts: () => [['before', list(M.TRAV_A)], ['after', list(M.TRAV_RUN.a)]] },
  tvB: { text: 'The enhanced for loop gives v a copy of each element; b never changes.', facts: () => [['before', list(M.TRAV_A)], ['after', list(M.TRAV_RUN.b)]] },
  tvV: { text: 'The enhanced for loop variable: a copy of the current element. Doubling it doubles only the copy.', facts: nowFacts('trav') },
  agArr: { text: 'The array a, traversed by index: once to find the maximum, once to reverse it.', facts: nowFacts('algo') },
  agMax: { text: 'max starts as a[0] and is replaced whenever a larger element appears.', facts: () => [['maximum', M.ALGO_RUN.max]] },
  agTemp: { text: 'temp keeps one value during a swap, so the first assignment does not lose it.', facts: () => [['swaps to reverse', M.ALGO_RUN.swaps]] },
  flArr: { text: 'scores, filled from the file one nextInt() at a time.', facts: nowFacts('file') },
  flSheet: { text: `${M.FILE_NAME}: a text file of whitespace-separated tokens, read in order.`, facts: () => [['lines', M.FILE_LINES.length], ['tokens', M.FILE_TOKENS.length]] },
  wpX: { text: 'An Integer variable holds a reference to an Integer object (the arrow), not the number itself.', facts: () => [['x at the end', M.WRAP_RUN.x]] },
  wpY: { text: 'An int variable holds the value itself. Unboxing copied 5 into it.', facts: () => [['y', M.WRAP_RUN.y]] },
  wpObj: { text: 'Integer objects. Immutable: x + 1 makes a new object, and the old one is unchanged.', facts: nowFacts('wrap') },
  alList: { text: 'An ArrayList<String>: its size changes as elements are added and removed, and the later elements shift.', facts: nowFacts('alist') },
  alVars: { text: 'set and remove return the element that was at the index.', facts: () => [['set returned', `"${M.ALIST_RUN.old}"`], ['remove returned', `"${M.ALIST_RUN.gone}"`]] },
  skF: { text: 'Forward: after remove(i), the next element is at i, and i++ passes it unchecked.', facts: () => [['result', brk(M.SKIP_F.list)], ['never checked', M.SKIP_F.skipped.join(', ')]] },
  skB: { text: 'Backward: remove(i) only moves elements already checked, so none is skipped.', facts: () => [['result', brk(M.SKIP_B.list)]] },
  inList: { text: 'A list kept in increasing order: each value is added at the first index whose element is not smaller.', facts: nowFacts('insert') },
  inVal: { text: 'The value being inserted.', facts: () => M.INSERT_VALS.map((v, k) => [`${v} added at`, M.INSERT_RUN.at[k]]) },
  grOuter: { text: 'The outer array: grid.length elements, each a reference to a row.', facts: () => [['grid.length', G.r]] },
  grRows: { text: 'Each row is an int[] of length grid[0].length.', facts: () => [['grid[0].length', G.c], ['grid[1]', list(G.grid[1])]] },
  grRow: { text: 'row = grid[1] copies the reference, so row and grid[1] are the same array.', facts: () => [['row', list(G.grid[1])]] },
  orRow: { text: 'Row-major: the outer loop picks the row; across each row in turn.', facts: () => [['prints', M.ORDER_RUN.row.join(' ')]] },
  orCol: { text: 'Column-major: the outer loop picks the column; down each column in turn.', facts: () => [['prints', M.ORDER_RUN.col.join(' ')]] },
  gsGrid: { text: 'A 3 × 4 grid, read down each column.', facts: nowFacts('gsum') },
  gsSums: { text: 'sums[c] adds up column c.', facts: () => [['sums', list(M.GSUM_RUN)]] },
  lnArr: { text: 'Checked one by one from index 0; ruled-out elements darken.', facts: nowFacts('linear') },
  lnT: { text: 'The value searched for.', facts: () => M.LIN_T.map((t, k) => [`${t}`, `returns ${LIN[k].at} after ${LIN[k].cmp} comparisons`]) },
  soSel: { text: 'Selection sort: the smallest remaining element (red) is swapped into its final place.', facts: () => [['comparisons', M.SEL_RUN.cmp], ['sorted', list(M.SEL_RUN.a)]] },
  soIns: { text: 'Insertion sort: the key (red) is lifted, larger sorted elements shift right, and it drops into place.', facts: () => [['comparisons', M.INS_RUN.cmp], ['shifts', M.INS_RUN.shifts]] },
  stStack: { text: 'One frame per call, each with its own n. Calls stack up to the base case, then return in reverse order.', facts: nowFacts('stack') },
  stRet: { text: 'The value a finished call returns, handed to the call waiting below it.', facts: () => [[`sumTo(${M.SUM_N})`, M.SUM_RES]] },
  bsArr: { text: 'Sorted. Each call compares a[mid] and rules out half of what is left (darkened).', facts: nowFacts('bsearch') },
  bsT: { text: 'The value searched for.', facts: () => M.BIN_T.map((t, k) => [`${t}`, `returns ${BIN[k].at}`]) },
  mgTree: { text: 'Merge sort: split down to single elements, then merge pairs of sorted runs back up.', facts: s => [['now', M.at(s, 'merge').cur.ro], ['sorted', list(M.MERGE_RUN.a)]] },
};
