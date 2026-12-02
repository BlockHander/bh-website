// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// how many passes a loop made: the times its first body line ran
const passes = (t, line) => t.steps.filter(s => s.line === line && !s.ret).length;
const [dbN, dbSteps] = outLines(T.doubling)[0].split(' ');
const [acTotal, acCount] = outLines(T.accum)[0].split(' ');
const bl = outLines(T.bools);
// a tracing table of the digits loop: n and total after each pass
const digitRows = T.digits.steps.filter(s => s.line === 4).map((s, i) => [String(i + 1), valueOf(s, 'n'), valueOf(s, 'total')]);
const n0 = valueOf(T.digits.steps[0], 'n');
const dbSeq = T.doubling.steps.filter(s => s.line === 3).map(s => valueOf(s, 'n'));
const acSeq = T.accum.steps.filter(s => s.line === 4).map(s => valueOf(s, 'total')), acKs = T.accum.steps.filter(s => s.line === 4).map(s => valueOf(s, 'k'));
const rows = T.nested.steps.filter(s => s.line === 4).map(s => valueOf(s, 'row'));
const j0 = Number(valueOf(T.jump.steps[0], 'n'));

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Decisions and loops', sub: 'if, while and for',
    body: `
      <p class="lede">A program’s lines run in order, one after another, until something changes the flow: a <b>condition</b> that decides whether a block runs, or a <b>loop</b> that runs a block again and again.</p>
      ${pre(T.digits.code)}
      ${outPre(T.digits)}
      <p>The figure runs it. While <code>n</code> is above 0, the loop’s body runs: <code>n % 10</code> is the last digit, added to <code>total</code>, and <code>n //= 10</code> drops that digit. After ${passes(T.digits, 3)} passes, <code>n</code> is 0, the condition is False, and the program goes on past the loop to print ${outLines(T.digits)[0]}, the sum of the digits of ${n0}.</p>
      ${tbl(['pass', 'n after it', 'total after it'], digitRows)}
      <p>A table like this, one row per pass with each name’s value, is a <b>trace</b>: the surest way to see what a loop does, and to find where it goes wrong.</p>
      <p>The lines inside the loop are its <b>body</b>, marked by <b>indentation</b>: Python has no braces, so the indent itself says which lines belong to the <code>while</code>. Four spaces per level is the convention. The line that opens a block ends with a colon.</p>`,
    cam: cam('digits', -0.4, 0.5), lit: 'digitsF', look: {}, scene: 'digits',
    fig: 'A loop, pass by pass',
  },
  {
    kicker: '2.1', title: 'Conditions', sub: 'comparisons, and, or, not',
    body: `
      <p class="lede">A <b>condition</b> is an expression whose value is <code>True</code> or <code>False</code>. The comparisons <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code> and <code>&gt;=</code> each give one.</p>
      ${pre(T.bools.code)}
      ${outPre(T.bools)}
      <p><code>=</code> assigns and <code>==</code> compares: <code>age == 16</code> asks a question, <code>age = 16</code> binds a name. <code>and</code> is True when both sides are, <code>or</code> when at least one is, and <code>not</code> flips a value. <code>not</code> binds tightest, then <code>and</code>, then <code>or</code>. Python also allows <b>chained</b> comparisons: <code>13 &lt;= age &lt;= 19</code> means <code>13 &lt;= age and age &lt;= 19</code>.</p>
      <p><code>and</code> and <code>or</code> <b>short-circuit</b>: they stop as soon as the answer is known. In line 5, <code>age == 16</code> is already True, so <code>or</code> never evaluates <code>age / 0</code>, and there is no ZeroDivisionError: it prints ${bl[3]}. Putting the safe test first (<code>x != 0 and 10 / x &gt; 1</code>) is a common guard. They also give back the operand that decided, not always True or False: <code>"" or "guest"</code> and <code>0 and 5</code> are ${outLines(T.operands)[0].split(' ').map(code).join(' and ')}.</p>
      <p>Any value can stand in a condition. <b>Falsy</b> values count as False: <code>False</code>, <code>None</code>, <code>0</code>, <code>0.0</code>, the empty string and empty containers. Everything else is <b>truthy</b>, even the string <code>"0"</code>: the last line prints ${bl[4]}.</p>`,
    cam: cam('bools', -0.4, 0.5), lit: 'boolsC', look: {}, scene: 'bools',
    fig: 'Conditions',
  },
  {
    kicker: '2.2', title: 'if, elif and else', sub: 'the first true condition wins',
    body: `
      <p class="lede"><code>if</code> runs its block only when its condition is true. <code>elif</code> (“else if”) adds another test, tried only if every test above it was false, and <code>else</code> catches whatever is left.</p>
      ${pre(T.grade.code)}
      ${outPre(T.grade)}
      <p>The tests run top to bottom, and the <b>first</b> true one wins: its block runs, and the rest of the chain is skipped. A score of ${val(T.grade, 'score')} fails <code>score &gt;= 90</code>, passes <code>score &gt;= 80</code>, and gets ${val(T.grade, 'grade')}; it is also at least 70, but that test is never made. The figure drops four scores down the ladder.</p>
      ${tbl(['score', 'first true test', 'grade'], M.SCORES.map(s => [String(s), M.rungOf(s) < M.CUTS.length ? `<code>score &gt;= ${M.CUTS[M.rungOf(s)][0]}</code>` : '<code>else</code>', `"${M.gradeOf(s)}"`]))}
      <p>So the order of the tests matters: with <code>score &gt;= 70</code> first, every passing score would get a C. An <code>if</code> needs neither <code>elif</code> nor <code>else</code>; without <code>else</code>, nothing runs when every test is false. Separate <code>if</code> statements, unlike an <code>elif</code> chain, are each tested on their own.</p>`,
    cam: cam('ladder', 0, 0.6), lit: 'rungs', look: {}, scene: 'ladder',
    fig: 'An if / elif / else chain',
  },
  {
    kicker: '2.3', title: 'while loops', sub: 'repeat until the condition is false',
    body: `
      <p class="lede">A <code>while</code> loop tests its condition, runs its body if the condition is true, and goes back to test again. When the test is false, the program carries on after the loop.</p>
      ${pre(T.doubling.code)}
      ${outPre(T.doubling)}
      <p><code>n</code> doubles on each pass: ${dbSeq.join(', ')}. After ${dbSteps} passes it is ${dbN}, the test <code>n &lt;= 20</code> is false, and the loop ends. The body never runs with <code>n</code> above 20, but <code>n</code> can end up above it: the test happens only at the top of each pass.</p>
      <p>Each pass must move toward making the condition false. If nothing in the body changes <code>n</code>, the loop never ends: an <b>infinite loop</b> (stop a running program with Ctrl-C). If the condition is false from the start, the body runs zero times.</p>
      <p>Use <code>while</code> when the number of passes isn’t known in advance: until the user types “quit”, until a value is close enough, until the digits run out.</p>`,
    cam: cam('doubling', -0.4, 0.5), lit: 'doublingF', look: {}, scene: 'doubling',
    fig: 'Doubling until past 20',
  },
  {
    kicker: '2.4', title: 'for loops and range', sub: 'one pass per item',
    body: `
      <p class="lede">A <code>for</code> loop runs its body once for each item of a sequence, binding the loop variable to each in turn. <code>range</code> makes a sequence of integers to loop over.</p>
      ${pre(T.ranges.code)}
      ${outPre(T.ranges)}
      ${tbl(['call', 'counts'], [['<code>range(stop)</code>', '0, 1, 2, … up to but not including stop'], ['<code>range(start, stop)</code>', 'start, start + 1, … not including stop'], ['<code>range(start, stop, step)</code>', 'start, start + step, …, stopping before stop; a negative step counts down']])}
      <p>The figure hops along the integers. <code>stop</code> is never included, so <code>range(5)</code> has exactly 5 values, 0 to 4, and <code>range(a, b)</code> has <code>b - a</code>. ${code('range(2, 11, 3)')} stops at 8, since the next step, 11, isn’t below 11. With a negative step, <code>range(10, 0, -3)</code> counts down while above 0.</p>
      ${pre(T.chars.code)}
      ${outPre(T.chars)}
      <p>A string is a sequence too: <code>for ch in "abc"</code> takes its characters in order. Use <code>for</code> when the passes are known (each item, or <i>n</i> times), and <code>while</code> when they aren’t.</p>`,
    cam: cam('ranges', 0, 0.8), lit: 'ints', look: {}, scene: 'ranges',
    fig: 'range(start, stop, step)',
  },
  {
    kicker: '2.5', title: 'Accumulating', sub: 'a total and a count, built up pass by pass',
    body: `
      <p class="lede">Many loops build up an answer: a name set before the loop (the <b>accumulator</b>), updated on each pass, and used after it.</p>
      ${pre(T.accum.code)}
      ${outPre(T.accum)}
      <p><code>total</code> and <code>count</code> start at 0. The loop visits <code>k</code> = 1 to 5; the <code>if</code> lets only the odd ones through, so <code>total</code> becomes ${acSeq.slice(0, -1).join(', ')}, then ${acTotal} (${acKs.join(' + ')}) and <code>count</code> ${acCount}. The figure shows each name change as it happens.</p>
      <p>The pattern has three parts, and each mistake has a classic symptom. Forget to set the accumulator before the loop and the first <code>+=</code> raises a NameError. Set it <i>inside</i> the loop and it restarts on every pass. Print it inside the loop and you get every partial total instead of the answer.</p>
      <p>The start value fits the operation: 0 for a sum or a count, 1 for a product, <code>""</code> for building a string, and the first item (or <code>None</code>) for a maximum.</p>`,
    cam: cam('accum', -0.4, 0.5), lit: 'accumF', look: {}, scene: 'accum',
    fig: 'A sum and a count of odd numbers',
  },
  {
    kicker: '2.6', title: 'Nested loops', sub: 'a loop inside a loop',
    body: `
      <p class="lede">A loop’s body can hold another loop. The inner loop runs all of its passes for every single pass of the outer one.</p>
      ${pre(T.nested.code)}
      ${outPre(T.nested)}
      <p>The outer loop sets <code>row</code> to 1, 2 and 3. For each, <code>line</code> starts empty and the inner loop adds one star per pass, <code>row</code> passes in all, before the line is printed. The inner range depends on the outer variable, which makes the triangle; the inner body runs ${rows.join(' + ')} = ${passes(T.nested, 3)} times in all.</p>
      <p>With fixed ranges the count multiplies: an outer loop of 10 passes around an inner loop of 10 runs the inner body 100 times. That product is what makes nested loops slow on large data (Chapter 7).</p>
      <p>Indentation shows which loop a line belongs to: <code>print(line)</code> is in the outer loop’s body but not the inner one’s, so it runs once per row.</p>`,
    cam: cam('nested', -0.4, 0.5), lit: 'nestedC', look: {}, scene: 'nested',
    fig: 'An inner loop for each row',
  },
  {
    kicker: '2.7', title: 'break and continue', sub: 'leaving a loop early',
    body: `
      <p class="lede"><code>continue</code> skips the rest of the current pass and goes on to the next. <code>break</code> leaves the loop at once.</p>
      ${pre(T.jump.code)}
      ${outPre(T.jump)}
      <p><code>while True</code> never stops on its own: the <code>break</code> is the only way out. ${j0 + 1} is odd but not a multiple of 7; ${j0 + 2} is even, so <code>continue</code> skips the test below it; ${outLines(T.jump)[0]} is odd and a multiple of 7, so <code>break</code> ends the loop. Python goes to the first line after the loop.</p>
      ${pre(T.forelse.code)}
      ${outPre(T.forelse)}
      <p>A loop can have an <code>else</code> block, which runs only if the loop finished without a <code>break</code>. Here no divisor from 2 to 6 divides 7, the loop runs out, and the <code>else</code> reports that 7 is prime. <code>break</code> and <code>continue</code> affect only the innermost loop they are in.</p>`,
    cam: cam('jump', -0.4, 0.5), lit: 'jumpF', look: {}, scene: 'jump',
    fig: 'Skipping, then stopping',
  },
];

const la = s => M.ladderAt(M.U(s, 'ladder')), ra = s => M.rangeAt(M.U(s, 'ranges'));
export const PLATES = {
  ...['digits', 'bools', 'doubling', 'accum', 'nested', 'jump'].reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  rungs: { text: 'The conditions, tested in order. The first one that is true decides; the rest are never tested.', facts: s => [['score', la(s).s], ['first true', la(s).r < M.CUTS.length ? `score >= ${M.CUTS[la(s).r][0]}` : 'none: else']] },
  links: { text: 'If a test is false, on to the next one; if it is true, its block runs and the chain ends.', facts: () => [['tests', M.CUTS.length], ['blocks', M.CUTS.length + 1]] },
  grades: { text: 'The four blocks. Exactly one runs for any score.', facts: () => M.SCORES.map(s => [`score ${s}`, `"${M.gradeOf(s)}"`]) },
  score: { text: 'The score being graded, falling to the first true condition.', facts: s => [['score', la(s).s], ['grade', `"${la(s).g}"`]] },
  ints: { text: 'The integers 0 to 12, which range counts along.', facts: s => [['call', ra(s).R.call], ['values', ra(s).R.vals.join(', ')]] },
  steps: { text: 'Each step adds step to the last value: forward for a positive step, backward for a negative one.', facts: s => [['start', ra(s).R.start], ['step', ra(s).R.step]] },
  stop: { text: 'stop: range ends before reaching it, so it is never one of the values.', facts: s => [['stop', ra(s).R.stop], ['count', ra(s).R.vals.length]] },
};
