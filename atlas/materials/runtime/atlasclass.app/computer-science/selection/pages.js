// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program is model.js’s own lines and every output its trace, so nothing is typed twice.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const c = s => `<code>${esc(String(s))}</code>`;
const tf = b => b ? 'true' : 'false';
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (x, y, dist = 31, az = -8, el = 6) => ({ target: [x, y, 0], az, el, dist });

const R = M.REL, L = M.LADDER, W = M.WHILE, D = M.DIG_END, G = M.GRID;
const relTable = tbl(['', ...R.bs.map(b => `b = ${b}`)], M.REL_OPS.map(([op, f]) => [c(`a ${op} b`), ...R.bs.map(b => tf(f(R.a, b)))]));
const truthTable = tbl(['a', 'b', ...M.LOGIC.slice(2).map(([n]) => c(n))], M.ROWS.map(([a, b]) => [tf(a), tf(b), ...M.LOGIC.slice(2).map(([, f]) => tf(f(a, b)))]));
const demTable = tbl(['a', 'b', ...M.DEM.flatMap(d => [c(d.l), c(d.r)])], M.ROWS.map(([a, b]) => [tf(a), tf(b), ...M.DEM.flatMap(d => [tf(d.fl(a, b)), tf(d.fr(a, b))])]));
const whileTable = tbl(['k', 'sum', c(`k <= ${W.last}`)], M.WHILE_T.at(-1).rows.map(r => [r.k, r.sum, tf(r.c)]));
const forCount = st => M.FOR_COUNT(st);
const digRows = M.DIG_T.filter(t => t.ln === 16).map(t => t.it);
const nBefore = it => Math.trunc(M.DIG.n0 / 10 ** it);
const digTable = tbl(['n', c('n % 10'), c('n / 10')], digRows.map(it => [nBefore(it), nBefore(it) % 10, Math.trunc(nBefore(it) / 10)]));
const nRT = M.RT.show;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Selection and iteration', sub: 'if, while and for',
    body: `
      <p class="lede">A program runs its statements one after another, in order. Two things change that order: <b>selection</b> chooses which statements run, and <b>iteration</b> runs statements again.</p>
      <p>The program in the figure starts with ${c(`n = ${M.FLOW.n0}`)}. While ${c('n')} is not 1, it halves ${c('n')} if it is even, or triples it and adds 1 if it is odd, and counts a step. The diamond at the top is the loop’s question; the diamond below it is the if’s. The red token is the point of execution, and the code beside it lights the line running.</p>
      ${pre(M.FLOW_CODE)}
      <p>${c('n')} goes ${M.FLOW_SEQ.join(', ')}. The loop’s condition is checked ${M.FLOW_TESTS} times: true ${M.FLOW_STEPS} times, then false once, and the program prints ${c(M.FLOW_STEPS)}.</p>
      <p>This chapter is AP Computer Science A Unit 2, 25–35% of the multiple-choice score: Boolean expressions and if statements (2.1–2.6), while and for loops (2.7–2.8), the standard algorithms built from them (2.9–2.10), loops inside loops (2.11), and counting how often a statement runs (2.12).</p>`,
    cam: cam(ST.flow - 0.9, 0.1, 32), lit: 'token', look: {}, scene: 'flow',
    fig: 'A flowchart and its code',
  },
  {
    kicker: '2.1', title: 'Algorithms with selection and repetition', sub: 'the three building blocks',
    body: `
      <p class="lede">Every algorithm is built from three things: <b>sequencing</b> (steps in order), <b>selection</b> (a decision) and <b>repetition</b> (a loop).</p>
      <p><b>Selection</b> happens when the way an algorithm goes on depends on a true or false decision. <b>Repetition</b> is a process repeating until a desired outcome is reached. Both appear in everyday instructions: “if it is raining, take an umbrella” is selection; “stir until the sugar dissolves” is repetition.</p>
      <p>Algorithms can be written in words or drawn as a flowchart: a box for each step, a diamond for each true-or-false decision, and an arrow running back up for repetition. The figure now writes the same algorithm in words: “is n even?”, “halve it”, “count a step”. The code says exactly the same thing in Java.</p>
      <p>The <b>order</b> of the steps changes the outcome. These two segments hold the same statements:</p>
      ${pre(M.ORDER_A)}${pre(M.ORDER_B)}
      <p>The first leaves ${c('x')} at ${M.ORDER.a}; the second, at ${M.ORDER.b}. In the figure, counting a step after the loop instead of inside it would print 1, however long the loop ran.</p>`,
    cam: cam(ST.flow - 0.9, 0.1, 32, -4), lit: 'chart', look: { words: 1 }, scene: 'flow',
    fig: 'The same algorithm, in words',
  },
  {
    kicker: '2.2', title: 'Boolean expressions', sub: 'relational operators',
    body: `
      <p class="lede">A <b>Boolean expression</b> evaluates to one of two values, ${c('true')} or ${c('false')}. The simplest compare two values with a <b>relational operator</b>.</p>
      <p>${c('==')} and ${c('!=')} test whether two values are the same or different. ${c('<')}, ${c('>')}, ${c('<=')} and ${c('>=')} compare numbers. With primitive types such as ${c('int')}, ${c('double')} and ${c('boolean')}, ${c('==')} compares the actual values. With reference types it compares the references: whether two variables refer to the same object (2.6).</p>
      <p>In the figure ${c(`a`)} holds ${R.a} and ${c('b')} takes the values ${R.bs.join(', ')}. Each comparison produces a block, red for true:</p>
      ${relTable}
      <p>${c('=')} assigns; ${c('==')} compares. A Boolean result can be stored like any other value: ${c('boolean same = a == b;')}</p>`,
    cam: cam(ST.rel - 0.2, 0, 30), lit: 'relres', look: {}, scene: 'rel',
    fig: 'Six comparisons of a and b',
  },
  {
    kicker: '2.3', title: 'if statements', sub: 'one-way and two-way selection',
    body: `
      <p class="lede"><b>Selection statements</b> change the sequential execution of statements. An <b>if statement</b> runs different segments of code depending on the value of a Boolean expression.</p>
      <p>A <b>one-way selection</b> (an if) has one segment, run only when the condition is true:</p>
      ${pre(M.ONEWAY_CODE)}
      <p>With ${c(`temp`)} at ${M.IFE.temps[0]} it prints ${M.oneway(M.IFE.temps[0]).map(c).join(' then ')}; at ${M.IFE.temps[1]}, only ${M.oneway(M.IFE.temps[1]).map(c).join(' ')}. The last line is after the if, so it always runs.</p>
      <p>A <b>two-way selection</b> (an if-else) has two segments: the body of the if when the condition is true, the body of the else when it is false. Exactly one of them runs.</p>
      ${pre(M.IFE_CODE)}
      <p>The figure sends two temperatures down it. At ${M.IFE.temps[0]} the token takes the true lane and prints ${M.IFE_T[0][1].out.map(c).join(' ')}; at ${M.IFE.temps[1]} the false lane, ${M.IFE_T[1][1].out.map(c).join(' ')}. Both then print ${c('done')}.</p>`,
    cam: cam(ST.ife - 0.2, 0.3, 31), lit: 'ifefork', look: {}, scene: 'ife',
    fig: 'An if-else: one lane or the other',
  },
  {
    kicker: '2.4', title: 'Multiway selection', sub: 'if, else if, else',
    body: `
      <p class="lede">A <b>multiway selection</b> (if-else-if) tests a series of conditions in order. The first one that is true runs its segment, and <b>no more than one</b> segment runs.</p>
      ${pre(M.LADDER_CODE)}
      <p>The figure drops three scores down the chain. ${L.scores[0]} fails ${c(`score >= ${L.cuts[0]}`)}, passes ${c(`score >= ${L.cuts[1]}`)}, and is caught: grade ${c(`"${M.grade(L.scores[0])}"`)}. The conditions below are never checked. ${L.scores[1]} is caught by the first gate, ${c(`"${M.grade(L.scores[1])}"`)}. ${L.scores[2]} fails all three, so the trailing <b>else</b> runs: ${c(`"${M.grade(L.scores[2])}"`)}. Without a trailing else, a value that fails every condition runs no segment at all.</p>
      <p>Because the first true condition wins, <b>order matters</b>. Test ${c(`score >= ${L.cuts[2]}`)} first and ${L.scores[1]} gets ${c(`"${M.gradeWrongOrder(L.scores[1])}"`)}: every score of ${L.cuts[2]} or more stops at the first gate. Put the most demanding test first.</p>`,
    cam: cam(ST.ladder - 0.6, -0.1, 32), lit: 'gates', look: {}, scene: 'ladder',
    fig: 'A ladder of conditions',
  },
  {
    kicker: '2.4', title: 'Nested if statements', sub: 'an if inside an if',
    body: `
      <p class="lede"><b>Nested if statements</b> are if, if-else or if-else-if statements inside another if, if-else or if-else-if statement.</p>
      ${pre(M.NEST_CODE)}
      <p>The inner condition is evaluated <b>only if the outer one is true</b>. The figure runs three people through. Age ${M.NEST.cases[0][0]} with a permit passes both and prints ${c(M.NEST_T[0].at(-2).out[0])}. Age ${M.NEST.cases[1][0]} without one passes the outer test and fails the inner: ${c(M.NEST_T[1].at(-2).out[0])}. Age ${M.NEST.cases[2][0]} fails the outer test, so the token goes round the whole box: ${c('hasPermit')} is never even looked at, and only ${c('done')} is printed.</p>
      <p>The braces decide which if an else belongs to. Here the else is inside the outer braces, so it pairs with ${c('if (hasPermit)')}: someone under ${M.NEST.age} gets no message about a permit at all.</p>`,
    cam: cam(ST.nest - 0.3, 0.1, 32), lit: 'inner', look: {}, scene: 'nest',
    fig: 'An if inside an if',
  },
  {
    kicker: '2.5', title: 'Compound Boolean expressions', sub: '!, && and ||',
    body: `
      <p class="lede">The <b>logical operators</b> ${c('!')} (not), ${c('&&')} (and) and ${c('||')} (or) combine Boolean expressions into one that is itself true or false.</p>
      <p>${c('!a')} is true when ${c('a')} is false, and false otherwise. ${c('a && b')} is true only when both are true. ${c('a || b')} is true when ${c('a')} is true, ${c('b')} is true, or both. The figure works through every combination, one row at a time:</p>
      ${truthTable}
      <p>The order of precedence is ${c('!')} first, then ${c('&&')}, then ${c('||')}. So with ${c(`a = ${M.PREC.a}`)}, ${c(`b = ${M.PREC.b}`)}, ${c(`c = ${M.PREC.c}`)}, the expression ${c('!a || b && c')} means ${c('(!a) || (b && c)')}: ${c(M.PREC.val)}. Grouping it as ${c('(!a || b) && c')} instead gives ${c(M.PREC.wrong)}. Parentheses make the order plain.</p>
      <p>Relational operators come before logical ones, so ${c('x > 0 && x < 10')} compares first and combines after: it is true for every ${c('x')} strictly between 0 and 10.</p>`,
    cam: cam(ST.logic, -0.3, 31), lit: 'ops', look: {}, scene: 'logic',
    fig: 'The truth table',
  },
  {
    kicker: '2.5', title: 'Short-circuit evaluation', sub: 'the right side may never run',
    body: `
      <p class="lede">When the left operand of ${c('&&')} or ${c('||')} already decides the result, Java does not evaluate the right one. This is <b>short-circuit evaluation</b>.</p>
      <p>${c('false && anything')} is false, and ${c('true || anything')} is true, whatever the right side would say. So the right side is skipped. The figure evaluates two expressions, first with ${c(`x = ${M.SHORT.xs[0]}`)}, then with ${c(`x = ${M.SHORT.xs[1]}`)}:</p>
      ${pre(M.SHORT_EXPR)}
      <p>With ${c(`x = ${M.SHORT.xs[0]}`)} both sides of both run. ${c(`${M.SHORT.k} / ${M.SHORT.xs[0]}`)} is ${Math.trunc(M.SHORT.k / M.SHORT.xs[0])} (integer division), not more than ${M.SHORT.cut}, so the first is ${c(M.SHORT_T[0][0].val)} and so is the second.</p>
      <p>With ${c(`x = ${M.SHORT.xs[1]}`)}, ${c('x != 0')} is false, so the first is ${c(M.SHORT_T[1][0].val)} at once; and ${c('x == 0')} is true, so the second is ${c(M.SHORT_T[1][1].val)} at once. In neither does ${c(`${M.SHORT.k} / x`)} run, which is just as well: dividing an ${c('int')} by zero throws an ${c('ArithmeticException')}.</p>
      <p>That makes the left operand a guard. Written the other way round, ${c(`${M.SHORT.k} / x > ${M.SHORT.cut} && x != 0`)} divides first and crashes when ${c('x')} is 0.</p>`,
    cam: cam(ST.short + 0.2, 0.1, 31), lit: 'shortR', look: {}, scene: 'short',
    fig: 'The right side, skipped',
  },
  {
    kicker: '2.6', title: 'Equivalent Boolean expressions', sub: 'truth tables and De Morgan’s laws',
    body: `
      <p class="lede">Two Boolean expressions are <b>equivalent</b> if they evaluate to the same value in all cases. A truth table, with a row for every combination of inputs, can prove it.</p>
      <p><b>De Morgan’s laws</b> give two equivalences:</p>
      ${pre(M.DEM.map(d => `${d.l}  is equivalent to  ${d.r}`))}
      <p>To push a ${c('!')} inside parentheses, negate each part and swap ${c('&&')} for ${c('||')}, or ${c('||')} for ${c('&&')}. In the figure each column of the second expression slides onto the first: the colors match in every row.</p>
      ${demTable}
      <p>Forgetting to swap the operator breaks it: ${c('!(a && b)')} and ${c('!a && !b')} differ in ${M.DEM_WRONG} of the 4 rows. A negated comparison flips the operator: ${c('!(x > 5)')} is ${c('x <= 5')}. So ${c('!(x >= 1 && x <= 10)')} is equivalent to ${c('x < 1 || x > 10')}.</p>`,
    cam: cam(ST.dem - 0.6, -0.2, 31), lit: 'dem1', look: {}, scene: 'dem',
    fig: 'De Morgan’s laws, stacked',
  },
  {
    kicker: '2.6', title: 'Comparing objects', sub: '== against equals',
    body: `
      <p class="lede">Two different variables can hold references to the same object. ${c('==')} and ${c('!=')} on references ask whether they refer to the <b>same object</b>, not whether two objects hold the same contents.</p>
      ${pre(M.REFS_CODE)}
      <p>${c('s2 = s1')} copies the reference, so ${c('s1')} and ${c('s2')} point at one object: ${c('s1 == s2')} is ${c(tf(M.REFS_CMP[0].v))}. ${c('s3')} refers to a second object with the same letters: ${c('s1 == s3')} is ${c(tf(M.REFS_CMP[1].v))}.</p>
      <p>Classes often define an ${c('equals')} method that says when two objects count as equal, usually by comparing their attributes. ${c('String')}’s compares the characters, so ${c('s1.equals(s3)')} is ${c(tf(M.REFS_CMP[2].v))}. Compare strings with ${c('equals')}, never ${c('==')}.</p>
      <p>A reference can be compared with ${c('null')} using ${c('==')} or ${c('!=')}, to find whether it refers to an object at all: ${c('s4 == null')} is ${c(tf(M.REFS_CMP[3].v))}. (Overriding the ${c('equals')} method is outside the scope of the course.)</p>`,
    cam: cam(ST.refs - 0.4, 0.2, 31), lit: 'cmp', look: {}, scene: 'refs',
    fig: 'Two references to one object',
  },
  {
    kicker: '2.7', title: 'while loops', sub: 'check, run, check again',
    body: `
      <p class="lede"><b>Iteration</b> is a form of repetition: an iteration statement repeats a segment of code zero or more times, as long as its Boolean expression is true.</p>
      <p>In a <b>while loop</b> the Boolean expression is evaluated before each pass through the body, including the first. While it is true the body runs; when it is false the loop ends and the program goes on after it.</p>
      ${pre(M.WHILE_CODE)}
      <p>A <b>trace table</b> records the variables each time the condition is checked. The figure fills it row by row:</p>
      ${whileTable}
      <p>The condition is checked ${M.WHILE_TESTS} times and the body runs ${M.WHILE_BODY} times: the last check is the one that is false. The loop ends with ${c(`k = ${M.WHILE_T.at(-1).k}`)}, and ${c(M.WHILE_SUM)} is printed.</p>`,
    cam: cam(ST.while - 0.4, 0.2, 31), lit: 'trace', look: {}, scene: 'while',
    fig: 'A while loop, traced',
  },
  {
    kicker: '2.7', title: 'Loops that go wrong', sub: 'never, forever, one short',
    body: `
      <p class="lede">Most loop bugs are one of three: the loop never runs, never stops, or runs one time too many or too few.</p>
      <p>If the Boolean expression is false the first time, <b>the body never executes</b>. ${c(M.ERR[0].code[1])} with ${c('k')} at ${M.ERR[0].k0} checks once and moves on (top row).</p>
      <p>An <b>infinite loop</b> happens when the Boolean expression always evaluates to true. In the middle row ${c('k')} goes ${M.ERR_R[1].ks.slice(0, 5).join(', ')}, … and is never 6, so ${c(M.ERR[1].code[1])} never becomes false. A loop whose body never changes the variables in its condition does the same.</p>
      <p>An <b>off-by-one error</b> is a loop that runs one time too many or one time too few. Meant to print 1 to ${M.ERR[2].want}, the bottom loop prints ${c(M.ERR_PRINT)}: ${c(M.ERR[2].code[1])} stops before ${M.ERR[2].want}. ${c(`k <= ${M.ERR[2].want}`)} fixes it.</p>
      ${pre(M.ERR[2].code)}
      <p>Check a loop at its edges: the first pass, the last pass, and the check that ends it.</p>`,
    cam: cam(ST.err - 0.4, -0.1, 32), lit: 'forever', look: {}, scene: 'err',
    fig: 'Never, forever, one short',
  },
  {
    kicker: '2.8', title: 'for loops', sub: 'initialization, Boolean expression, update',
    body: `
      <p class="lede">A <b>for loop</b> puts the three parts of a counting loop in its header: the <b>initialization</b>, the <b>Boolean expression</b> and the <b>update</b>.</p>
      ${pre(M.FOR_CODE)}
      <p>The initialization runs <b>once</b>, before the first check. The variable it sets is the <b>loop control variable</b>. The Boolean expression is evaluated right after the initialization, and then again after each update, until it is false. In each pass the update runs after the whole body and before the next check.</p>
      <p>The figure’s token goes initialization → check → body → update → check …. The counts under each station: initialization ${forCount('init')}, check ${forCount('test')}, body ${forCount('body')}, update ${forCount('update')}. It prints ${M.FOR_T.at(-1).out.map(c).join(', ')}, each on its own line.</p>
      <p>A for loop can be rewritten as an equivalent while loop, and the other way round:</p>
      ${pre(M.FOR_WHILE)}
      <p>One difference: ${c('i')} declared in the for header exists only inside the loop; declared before a while loop, it is still there afterwards.</p>`,
    cam: cam(ST.for - 0.4, 0.2, 31), lit: 'forring', look: {}, scene: 'for',
    fig: 'Initialize, check, body, update',
  },
  {
    kicker: '2.9', title: 'Digits and divisibility', sub: '% 10, / 10 and % k',
    body: `
      <p class="lede">Two standard algorithms use the remainder operator: <b>taking an integer apart digit by digit</b>, and testing whether one integer is <b>evenly divisible</b> by another.</p>
      <p>For a positive ${c('int n')}, ${c('n % 10')} is its last digit and ${c('n / 10')} (integer division) is ${c('n')} with that digit removed. Repeat until ${c('n')} is 0:</p>
      ${digTable}
      ${pre(M.DIG_CODE)}
      <p>The figure peels the digits of ${M.DIG.n0} off from the right, ${M.DIG_DIGITS.slice().reverse().join(', ')}, and each one passes through ${c('d')}.</p>
      <p>${c('a % b == 0')} is true exactly when ${c('a')} is evenly divisible by ${c('b')}. ${c(`${M.DIV.n} % ${M.DIV.ks[1]}`)} is ${M.DIV.rem[1]}, so ${M.DIV.n} is divisible by ${M.DIV.ks[1]}; ${c(`${M.DIV.n} % ${M.DIV.ks[0]}`)} is ${M.DIV.rem[0]}, so it is not divisible by ${M.DIV.ks[0]}. The same test with 2 sorts even from odd, as ${c('d % 2 == 1')} does in the loop.</p>`,
    cam: cam(ST.dig - 0.5, 0.1, 32), lit: 'digits', look: {}, scene: 'dig',
    fig: 'Peeling off digits',
  },
  {
    kicker: '2.9', title: 'Sums, averages, extremes and counts', sub: 'accumulating as the loop runs',
    body: `
      <p class="lede">Three more standard algorithms keep a running value in a variable declared <b>before</b> the loop and updated <b>inside</b> it: a sum, a minimum or maximum, and a count.</p>
      <p>A <b>sum</b> starts at 0 and adds each value: ${c('sum += d')}. For ${M.DIG.n0}, ${c('sum')} ends at ${D.sum}.</p>
      <p>An <b>average</b> is the sum divided by how many values there were. Watch the integer division:</p>
      ${pre(M.AVG_CODE)}
      <p>${c('avg')} is ${M.DIG_AVG}; ${c('avgInt')} is ${M.DIG_AVG_INT}, the fraction thrown away. Cast before dividing, not after.</p>
      <p>A <b>maximum</b> keeps the largest value so far and replaces it whenever a bigger one comes: ${c('if (d > max)')}. Here ${c('max')} ends at ${D.max}. Start it at the first value, or at a value no real one can be below: 0 works only because digits are never negative; in general use ${c('Integer.MIN_VALUE')}. A <b>minimum</b> is the mirror image, starting at ${c('Integer.MAX_VALUE')} and testing ${c('<')}; the smallest digit is ${M.DIG_MIN}.</p>
      <p>A <b>count</b> of how often a criterion is met starts at 0 and adds 1 inside an if: ${c('if (d % 2 == 1)')} counts the odd digits, ${D.odd} of them.</p>`,
    cam: cam(ST.dig - 0.5, 0.1, 32, -12), lit: 'acc', look: {}, scene: 'dig',
    fig: 'Sum, max and count',
  },
  {
    kicker: '2.10', title: 'String algorithms', sub: 'reverse, and count substrings',
    body: `
      <p class="lede">String algorithms walk an index along a string and take a substring at each position: to <b>build a new string</b>, or to <b>test or count substrings</b> with some property.</p>
      <p>To <b>reverse</b> a string, put each character in front of what has been built so far. ${c('substring(i, i + 1)')} is the single character at index ${c('i')}:</p>
      ${pre(M.REV_CODE)}
      <p>${c('rev')} grows ${M.REV_T.map(t => c(`"${t.rev}"`)).join(', ')}. (${c('rev = rev + word.substring(i, i + 1)')} would copy the word unchanged.)</p>
      <p>To <b>count</b> substrings that meet a criterion, slide a window along and test each one:</p>
      ${pre(M.CNT_CODE)}
      <p>The window ${c(`substring(i, i + ${M.STR.find.length})`)} looks at ${M.CNT_T.map(t => c(`"${t.w}"`)).join(', ')}: ${M.CNT} match, so ${c('count')} is ${M.CNT}. The last window starts at index ${M.CNT_T.at(-1).i}, so ${c('i')} must stop below ${c(`s.length() - ${M.STR.find.length - 1}`)}; one step further, ${c(`substring(${M.STR.s.length - M.STR.find.length + 1}, ${M.STR.s.length + 1})`)} runs past the end and throws a ${c('StringIndexOutOfBoundsException')}.</p>
      <p>Compare substrings with ${c('equals')}. To <b>find whether</b> any substring has the property, the same loop can stop at the first one found, or ${c('indexOf')} returns where a given substring first appears, −1 if nowhere.</p>`,
    cam: cam(ST.str - 0.6, 0.2, 33), lit: 'cnt', look: {}, scene: 'str',
    fig: 'Reversing and counting',
  },
  {
    kicker: '2.11', title: 'Nested iteration', sub: 'a loop inside a loop',
    body: `
      <p class="lede"><b>Nested iteration</b> is a loop in the body of another loop. The inner loop runs all its iterations before the outer loop goes on to its next one.</p>
      ${pre(M.GRID_CODE)}
      <p>For ${c('r = 0')} the inner loop runs ${c('c')} from 0 to ${G.cols - 1}; then ${c('println')} ends the line, and only then does ${c('r')} become 1. The figure lights the grid cell by cell, row after row: the inner body runs ${G.rows} × ${G.cols} = ${M.GRID_INNER} times and prints</p>
      <pre class="code">${M.GRID_OUT.map(l => esc(l.trimEnd())).join('\n')}</pre>
      <p>The inner loop’s bounds can depend on the outer variable. Here the inner loop runs ${c('r + 1')} times, so the passes are ${Array.from({ length: M.TRI.rows }, (_, r) => r + 1).join(', ')}:</p>
      ${pre(M.TRI.code)}
      <p>${c('count')} ends at ${M.TRI.count}, a triangle instead of a rectangle.</p>`,
    cam: cam(ST.grid - 0.4, 0.4, 31), lit: 'grid', look: {}, scene: 'grid',
    fig: 'A grid, row by row',
  },
  {
    kicker: '2.12', title: 'Informal run-time analysis', sub: 'counting how often a statement runs',
    body: `
      <p class="lede">A <b>statement execution count</b> is the number of times a statement runs. It is usually found informally, by tracing a few passes and reasoning about the loops.</p>
      ${pre(M.RT_ONE)}
      <p>With ${c('i')} from 0 to ${c('n − 1')}, ${c('count++')} runs ${c('n')} times. The check ${c('i < n')} runs ${c('n + 1')} times: once more, to end the loop.</p>
      ${pre(M.RT_TWO)}
      <p>Nested, each of the ${c('n')} outer passes runs the inner loop ${c('n')} times: ${c('count++')} runs ${c('n × n')} times. For ${c(`n = ${nRT}`)} that is ${M.countOne(nRT)} against ${M.countTwo(nRT)}; for ${c(`n = ${M.RT.nMax}`)}, ${M.countOne(M.RT.nMax)} against ${M.countTwo(M.RT.nMax)}. The figure grows both as ${c('n')} climbs: doubling ${c('n')} doubles one and quadruples the other.</p>
      <p>Count from the loop bounds. ${c('for (int i = 1; i <= n; i++)')} also runs ${c('n')} times; ${c('i < n')} starting at 1 runs ${c('n − 1')}; a triangle like the one on the last page runs 1 + 2 + … + ${c('n')} times. Comparing such counts is how to say one loop is faster than another without a stopwatch.</p>`,
    cam: cam(ST.rt - 0.4, 0, 31), lit: 'rttwo', look: {}, scene: 'rt',
    fig: 'n against n × n',
  },
];

// ---------- breakdowns ----------
const step = (T, key, s) => T[M.stepAt(T.length, M.U(s, key)).k];
const caseOf = (Ts, key, s) => M.casesAt(Ts, M.U(s, key), 0.25).j;
export const PLATES = {
  chart: { text: 'The algorithm as a flowchart: boxes are steps, diamonds are true-or-false decisions, and the arrow running back up the left is the repetition.', facts: () => [['decisions', '2 (loop, if)'], ['condition checks', M.FLOW_TESTS], ['steps counted', M.FLOW_STEPS]] },
  token: { text: 'The point of execution: one statement at a time, in order, except where a decision sends it down one lane or back up the loop.', facts: s => { const t = step(M.FLOW_T, 'flow', s); return [['at', t.node], ['line', t.ln + 1]]; } },
  flowmem: { text: 'The variables, as boxes holding values. A value changes only when a statement assigns to it.', facts: s => { const t = step(M.FLOW_T, 'flow', s); return [['n', t.n ?? '—'], ['steps', t.steps ?? '—'], ['n goes', M.FLOW_SEQ.join(' → ')]]; } },
  relcells: { text: 'Two int variables. Comparing them reads their values and changes neither.', facts: s => [['a', R.a], ['b', M.relAt(M.U(s, 'rel')).b]] },
  relres: { text: 'Each relational expression evaluates to a boolean: red for true, plain for false.', facts: s => { const b = M.relAt(M.U(s, 'rel')).b; return M.REL_OPS.map(([op, f]) => [`a ${esc(op)} b`, tf(f(R.a, b))]); } },
  numline: { text: 'Where a (red) and b (blue) sit on the number line: < and > ask which is further left.', facts: s => [['a', R.a], ['b', M.relAt(M.U(s, 'rel')).b]] },
  ifefork: { text: 'An if-else: the condition is checked once, then exactly one of the two bodies runs, and both lanes meet again after it.', facts: s => { const t = M.IFE.temps[caseOf(M.IFE_T, 'ife', s)]; return [['temp', t], [esc(`temp >= ${M.IFE.cut}`), tf(t >= M.IFE.cut)], ['prints', M.ifeTrace(t).at(-1).out.join(', ')]]; } },
  ifemem: { text: 'The variable the condition reads, and what has been printed so far.', facts: () => M.IFE.temps.map(t => [`temp ${t}`, M.ifeTrace(t).at(-1).out.join(', ')]) },
  gates: { text: 'The conditions, checked from the top. The first true one catches the value; those below it are skipped, never checked.', facts: s => { const sc = L.scores[caseOf(M.LADDER_T, 'ladder', s)]; return [['score', sc], ['checked', M.ladderTrace(sc).filter(t => t.cond !== undefined && t.gate < 3).length], ['grade', `"${M.grade(sc)}"`]]; } },
  bins: { text: 'The four segments. No more than one runs; the else runs only if no condition was true.', facts: () => L.scores.map(sc => [`score ${sc}`, `"${M.grade(sc)}"`]) },
  ladmem: { text: 'The score being graded, and the grade the chain assigns.', facts: () => [['scores', L.scores.join(', ')], [`in the wrong order, ${L.scores[1]} gets`, `"${M.gradeWrongOrder(L.scores[1])}"`]] },
  outer: { text: 'The outer if. When its condition is false, the token goes round everything inside it.', facts: s => { const [a] = M.NEST.cases[caseOf(M.NEST_T, 'nest', s)]; return [['age', a], [esc(`age >= ${M.NEST.age}`), tf(a >= M.NEST.age)]]; } },
  inner: { text: 'The inner if-else, inside the outer body. Its condition is evaluated only when the outer condition is true.', facts: s => { const [a, p] = M.NEST.cases[caseOf(M.NEST_T, 'nest', s)]; return [['hasPermit', String(p)], ['evaluated', a >= M.NEST.age ? 'yes' : 'no']]; } },
  nestmem: { text: 'The two variables, and the output.', facts: () => M.NEST.cases.map((cs, i) => [`age ${cs[0]}, ${cs[1] ? 'permit' : 'no permit'}`, M.NEST_T[i].at(-1).out.join(', ')]) },
  inputs: { text: 'Two booleans have four combinations, so the table has four rows.', facts: () => [['rows', M.ROWS.length]] },
  ops: { text: '&amp;&amp; is true only when both are; || when either is; ! flips. Red is true.', facts: s => { const [a, b] = M.ROWS[Math.min(3, Math.floor(M.U(s, 'logic') * 4))]; return [['a, b', `${a}, ${b}`], ['a &amp;&amp; b', tf(a && b)], ['a || b', tf(a || b)], ['!a', tf(!a)]]; } },
  shortL: { text: 'The left operand is always evaluated first.', facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return [['x', M.SHORT.xs[j]], ['x != 0', tf(M.SHORT_T[j][0].left)], ['x == 0', tf(M.SHORT_T[j][1].left)]]; } },
  shortR: { text: 'The right operand runs only when the left one cannot settle the answer. Skipping it here avoids dividing by zero.', facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return [['x', M.SHORT.xs[j]], ['evaluated in &amp;&amp;', M.SHORT_T[j][0].ran ? 'yes' : 'no'], ['evaluated in ||', M.SHORT_T[j][1].ran ? 'yes' : 'no']]; } },
  shortRes: { text: 'The value of the whole expression.', facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return M.SHORT_EXPR.map((e, i) => [esc(e), tf(M.SHORT_T[j][i].val)]); } },
  shortmem: { text: 'The variable both expressions test.', facts: () => [['values', M.SHORT.xs.join(', ')]] },
  demab: { text: 'Every combination of a and b: a truth table needs all four.', facts: () => [['rows', 4]] },
  dem1: { text: `${esc(M.DEM[0].l)} and ${esc(M.DEM[0].r)}: the same in every row, so they are equivalent.`, facts: () => [['rows that match', `${M.ROWS.filter(([a, b]) => M.DEM[0].fl(a, b) === M.DEM[0].fr(a, b)).length} of 4`]] },
  dem2: { text: `${esc(M.DEM[1].l)} and ${esc(M.DEM[1].r)}: the same in every row, so they are equivalent.`, facts: () => [['rows that match', `${M.ROWS.filter(([a, b]) => M.DEM[1].fl(a, b) === M.DEM[1].fr(a, b)).length} of 4`]] },
  vars: { text: 'Each variable holds a reference (the arrow), or null. s1 and s2 hold the same reference.', facts: () => [['s1, s2', 'object 1'], ['s3', 'object 2'], ['s4', 'null']] },
  objs: { text: `Two separate String objects, both "${M.REFS.word}". == tells them apart; equals does not.`, facts: () => [['s1 == s3', tf(M.REFS_CMP[1].v)], ['s1.equals(s3)', tf(M.REFS_CMP[2].v)]] },
  cmp: { text: '== on references: the same object? equals: the same contents?', facts: s => { const C = M.REFS_CMP[M.refsAt(M.U(s, 'refs')).j]; return [[esc(C.e), tf(C.v)]]; } },
  whilemem: { text: 'The loop’s variables: sum accumulates, k counts and controls the loop.', facts: s => { const t = step(M.WHILE_T, 'while', s); return [['sum', t.sum], ['k', t.k ?? '—']]; } },
  whileout: { text: 'The println after the loop runs once, when the condition is finally false.', facts: () => [['prints', M.WHILE_SUM]] },
  trace: { text: 'A row each time the condition is checked. The last row is false: the loop ends there.', facts: () => [['checks', M.WHILE_TESTS], ['body runs', M.WHILE_BODY]] },
  never: { text: 'The condition is false at the first check, so the body runs zero times.', facts: () => [['k at the start', M.ERR[0].k0], ['body runs', 0]] },
  forever: { text: 'k goes up by 2 from 1, so it is never 6: k != 6 is always true and the loop never ends.', facts: () => [['k', `${M.ERR_R[1].ks.slice(0, 6).join(', ')}, …`]] },
  offby: { text: 'k &lt; 5 is false when k is 5, so 5 is never printed: one pass too few.', facts: () => [['prints', M.ERR_PRINT], ['fix', esc(`k <= ${M.ERR[2].want}`)]] },
  forinit: { text: 'The initialization runs once, before anything else, and declares the loop control variable.', facts: () => [['runs', forCount('init')]] },
  forring: { text: 'The loop: check, body, update, check again. The update comes after the whole body.', facts: () => [['checks', forCount('test')], ['body', forCount('body')], ['updates', forCount('update')]] },
  formem: { text: 'The loop control variable, and the output.', facts: s => { const t = step(M.FOR_T, 'for', s); return [['i', t.i], ['printed', t.out.join(', ') || '—']]; } },
  digits: { text: 'n % 10 is the last digit; n / 10 drops it. Repeat until n is 0.', facts: s => { const t = step(M.DIG_T, 'dig', s); return [['n', t.n], ['d', t.d ?? '—']]; } },
  acc: { text: 'Declared before the loop, updated inside it: a sum, a maximum, and a count of odd digits.', facts: s => { const t = step(M.DIG_T, 'dig', s); return [['sum', t.sum], ['max', t.max], ['odd', t.odd], ['average', `${D.sum} / ${M.DIG_COUNT} = ${M.DIG_AVG}`]]; } },
  rev: { text: 'Each character goes in front of what has been built: the last one ends up first.', facts: () => [['word', `"${M.STR.word}"`], ['rev', `"${M.REV}"`]] },
  cnt: { text: 'A two-letter window slides along; each time its substring equals the target, count goes up.', facts: () => [['windows', M.CNT_T.length], ['matches', M.CNT]] },
  grid: { text: 'Each row is one pass of the outer loop; each cell, one pass of the inner. The inner loop finishes before the outer moves on.', facts: s => { const t = step(M.GRID_T, 'grid', s); return [['r', t.r], ['c', Math.min(t.c, G.cols - 1)], ['inner body runs', `${t.inner} of ${M.GRID_INNER}`]]; } },
  gridout: { text: 'print stays on the line; println ends it after each row.', facts: () => M.GRID_OUT.map((l, r) => [`row ${r}`, l.trimEnd()]) },
  rtone: { text: 'One loop: the body runs n times.', facts: s => { const n = M.rtAt(M.U(s, 'rt')); return [['n', n], ['count++ runs', M.countOne(n)], ['i < n checked', M.testsOne(n)]]; } },
  rttwo: { text: 'Nested loops: n passes of an n-pass loop, n × n in all.', facts: s => { const n = M.rtAt(M.U(s, 'rt')); return [['n', n], ['count++ runs', M.countTwo(n)]]; } },
};
