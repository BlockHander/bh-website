// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { PYTHON } from './traces.js';
import { esc, code, pre, outPre, tbl, outLines, memPlates, errText, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T, F = M.FLOOR, L = M.FL;
const val = (t, n) => valueOf(t.steps.at(-1), n);
const [a17, m17] = F.rows;
const arPrec = outLines(T.arith)[4], [ar6, ar1] = outLines(T.arith2)[0].split(' '), [neg, tower] = outLines(T.arith2)[1].split(' '), flApprox = outLines(T.arith2)[2];
const [flSum, flEq, flClose, flRound, flBig] = outLines(T.floats);
const [stLen, , , stCat] = outLines(T.strings);
const [, inCat, inAdd] = outLines(T.input), typed = val(T.input, 'age').slice(1, -1);
const fmt = outLines(T.format);
const [cv16, cv169, cvNeg] = outLines(T.convert)[0].split(' '), [cvF, cvS] = outLines(T.convert)[1].split(' ');
const specs = T.fspecs.code.map((l, i) => [l.slice(7, -2), outLines(T.fspecs)[i]]);

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Values, names and types', sub: 'what a program works with',
    body: `
      <p class="lede">A program works with <b>values</b>: numbers, text, true and false. In Python every value is an <b>object</b> with a type, and a <b>name</b> (a variable) refers to an object.</p>
      ${pre(T.names.code, ['', 'best refers to the same 42', 'a new object, 43; best is unchanged', '', 'two names, one string'])}
      <p>The figure runs these lines. ${code('score = 42')} makes an int object 42 and binds the name ${code('score')} to it. ${code('best = score')} binds a second name to the <i>same</i> object: nothing is copied. ${code('score = score + 1')} computes a new object, ${val(T.names, 'score')}, and points ${code('score')} at it; ${code('best')} still refers to ${val(T.names, 'best')}.</p>
      <p>That is what <code>=</code> means in Python: <b>assignment binds a name to an object</b>. It never changes the object. Ints and strings can’t be changed at all (they are <b>immutable</b>), so for them the difference rarely shows. It matters for lists (Chapter 4), where two names for one list see each other’s changes.</p>
      <p>A name is letters, digits and underscores, not starting with a digit, and case matters (${code('score')} and ${code('Score')} are different names). Python’s keywords (${code('if')}, ${code('for')}, ${code('def')}, ${code('True')} …) can’t be names. By convention, names are lowercase with underscores: ${code('next_year')}.</p>
      <p>This is the first of seven chapters of a first college programming course (often called CS1), in Python 3: values and types, decisions and loops, functions, lists, dictionaries and files, classes and exceptions, and searching and sorting. Every program on these pages was run in Python ${PYTHON}, and the figures replay what it did.</p>`,
    cam: cam('names', 0.4, 1.6, 22), lit: 'namesR', look: {}, scene: 'names',
    fig: 'Names and objects',
  },
  {
    kicker: '1.1', title: 'Programs and errors', sub: 'the interpreter runs one line at a time',
    body: `
      <p class="lede">A Python program is a text file of <b>statements</b>. The <b>interpreter</b> (CPython, the standard one) reads the whole file, translates it to bytecode, and runs the statements in order, top to bottom.</p>
      <p>Code can be typed into the interpreter one line at a time (the <b>interactive shell</b>, with its <code>&gt;&gt;&gt;</code> prompt), or saved as a <code>.py</code> file and run whole. Anything after a <code>#</code> on a line is a <b>comment</b>, for people; Python ignores it.</p>
      <p>Programs go wrong in three ways.</p>
      ${pre(T.syntax.code, ['', 'missing :'])}
      <p>A <b>syntax error</b> breaks the rules of the language. Python finds it while reading the file, before anything runs: this program stops with a ${code(T.syntax.err.type)} on line ${T.syntax.err.line + 1}, and even its first line never prints.</p>
      ${pre(T.crash.code)}
      ${outPre(T.crash)}
      <p>A <b>run-time error</b> (an <b>exception</b>) happens while the program runs. The figure runs this one: the lines before line ${T.crash.err.line + 1} run and print, then dividing by zero raises ${code(T.crash.err.type)}, and the program stops with a <b>traceback</b> naming the line and the error. Line ${T.crash.code.length} never runs. (Chapter 6 shows how to catch an exception instead.)</p>
      ${pre(T.logic.code)}
      ${outPre(T.logic)}
      <p>A <b>logic error</b> runs without complaint and gives the wrong answer: the average of 7 and 8 is 7.5, not ${outLines(T.logic)[0]}. Division comes before addition (page 1.3), so this computed 7 + 4.0. Only <b>testing</b>, running the program on inputs whose answers are known, finds a logic error.</p>`,
    cam: cam('crash', 0, 0.6), lit: 'crashC', look: {}, scene: 'crash',
    fig: 'An exception stops the run',
  },
  {
    kicker: '1.2', title: 'Types', sub: 'int, float, str, bool and None',
    body: `
      <p class="lede">Every object has a <b>type</b>, which decides what values it can hold and what can be done with it. <code>type(x)</code> names it.</p>
      ${tbl(['type', 'values', 'examples'], [['<code>int</code>', 'whole numbers, of any size', '<code>7</code>, <code>-40</code>, <code>0</code>'], ['<code>float</code>', 'numbers with a fractional part', '<code>7.0</code>, <code>2.5</code>, <code>1e-9</code>'], ['<code>str</code>', 'text: a sequence of characters', '<code>"7"</code>, <code>\'Ada\'</code>, <code>""</code>'], ['<code>bool</code>', 'truth values', '<code>True</code>, <code>False</code>'], ['<code>NoneType</code>', 'one value meaning “nothing”', '<code>None</code>']])}
      ${pre(T.types.code)}
      ${outPre(T.types)}
      <p>A name has no type of its own; the object it refers to does. Python is <b>dynamically typed</b>: the same name can refer to an int now and a string later, and a type error shows up only when a line runs that can’t work with the type it gets.</p>
      <p><code>n == x</code> compares values: the int 7 equals the float 7.0, so <code>ok</code> is ${val(T.types, 'ok')}. But a string is never equal to a number, so <code>s == n</code> is ${outLines(T.types)[2]}: <code>"7"</code> is text that happens to look like a number.</p>
      <p>From here on, the figure writes small values (numbers, strings, <code>True</code>, <code>None</code>) right in the box of the name that refers to them, as most diagrams do; lists and other objects that can change get boxes and arrows of their own.</p>`,
    cam: cam('types', 0, 0.6), lit: 'typesF', look: {}, scene: 'types',
    fig: 'Five values, four types',
  },
  {
    kicker: '1.3', title: 'Arithmetic', sub: '/, //, % and **',
    body: `
      <p class="lede">Python has seven arithmetic operators: <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> (division), <code>//</code> (floor division), <code>%</code> (remainder) and <code>**</code> (power).</p>
      ${pre(T.arith.code)}
      ${outPre(T.arith)}
      <p><code>/</code> always gives a float, even for <code>6 / 3</code> (${ar6}). <code>//</code> counts whole hops: ${code(`17 // 5`)} is ${a17.q}, and <code>%</code> gives what is left over, ${a17.r}. Together they always satisfy <code>(a // b) * b + a % b == a</code>.</p>
      <p>The figure hops along the number line. Floor division rounds <b>down</b>, toward negative infinity, not toward zero: ${code('-17 // 5')} is ${m17.q} (four hops of 5 to the left reach −20, past −17), and the remainder is ${m17.r}, the way back up to −17. Java and C would give ${F.trunc} here; Python keeps the remainder’s sign the same as the divisor’s.</p>
      <p><b>Precedence</b>: <code>**</code> first, then <code>*</code> <code>/</code> <code>//</code> <code>%</code>, then <code>+</code> <code>-</code>; equal ones go left to right, except <code>**</code>, which goes right to left (<code>2 ** 3 ** 2</code> is 2<sup>9</sup> = ${tower}). So ${code('2 + 3 * 4 ** 2')} is 2 + 3 × 16 = ${arPrec}. Parentheses override all of it. A <code>-</code> sign binds more loosely than <code>**</code>: <code>-2 ** 2</code> is ${neg.replace('-', '−')}.</p>
      <p>An int and a float together give a float (<code>1 + 2.0</code> is ${ar1}). <code>x += 1</code> is short for <code>x = x + 1</code>, and the same goes for <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>//=</code>, <code>%=</code> and <code>**=</code>.</p>`,
    cam: cam('floor', 0, 0.4), lit: 'rem', look: {}, scene: 'floor',
    fig: 'Floor division',
  },
  {
    kicker: '1.4', title: 'Floats and ints', sub: 'close, and exact',
    body: `
      <p class="lede">A <b>float</b> is stored in 64 bits as a binary fraction (an IEEE 754 double): about 15 to 17 significant digits. Most decimal fractions, like 0.1, have no exact binary form, so a float is the nearest one there is.</p>
      ${pre(T.floats.code)}
      ${outPre(T.floats)}
      <p>The figure adds 0.1 and 0.2 on the number line, then magnifies where the sum lands. Near 0.3 the doubles are 2<sup>${L.gapExp}</sup> ≈ ${L.gap.toPrecision(3)} apart. The real number 0.3 falls between two of them and is stored as the lower, ${M.exact(L.near, 20)}…; the rounding errors in 0.1 and 0.2 carry the sum to the ${L.isNext ? 'very next' : 'other'} one, ${M.exact(L.sum, 20)}…, which prints as ${flSum}.</p>
      <p>So ${code('0.1 + 0.2 == 0.3')} is ${flEq}. Never test floats with <code>==</code>: test whether they are close (${code('abs(total - 0.3) < 1e-9')} is ${flClose}, as is <code>math.isclose(total, 0.3)</code>), and round only to display: ${code('round(total, 2)')} gives ${flRound}. (<code>round</code> sends an exact half to the even neighbor: <code>round(2.5)</code>, <code>round(3.5)</code> and <code>round(-2.5)</code> are ${outLines(T.rounding)[0].split(' ').map(v => v.replace('-', '−')).join(', ')}.)</p>
      <p>Ints have no such limit: Python keeps every digit, however many there are. ${code('2 ** 100')} is ${flBig}, exactly. (A float can only get close: <code>2.0 ** 100</code> prints as ${code(flApprox)}, ${flApprox.split('e')[0].replace('.', '').length} of those ${flBig.length} digits.)</p>`,
    cam: cam('floats', 0, 0.2), lit: 'grid', look: {}, scene: 'floats',
    fig: '0.1 + 0.2, magnified',
  },
  {
    kicker: '1.5', title: 'Strings', sub: 'characters in order, indexed from both ends',
    body: `
      <p class="lede">A <b>string</b> (<code>str</code>) is a sequence of characters, written in single or double quotes: <code>'Ada'</code> and <code>"Ada"</code> are the same string.</p>
      ${pre(T.strings.code)}
      ${outPre(T.strings)}
      <p><code>len(word)</code> is the number of characters, ${stLen}. Each character has an <b>index</b>, counted from 0 at the front, so the last is at <code>len(word) - 1</code>. A negative index counts from the back: <code>word[-1]</code> is the last character. <code>word[i]</code> gives a new string of one character (Python has no separate character type).</p>
      <p><code>+</code> joins two strings (<b>concatenation</b>) and <code>*</code> repeats one: ${code('word + "!" * 3')} is ${stCat} (<code>*</code> first, as in arithmetic). Mixing a string and a number with <code>+</code> is an error: <code>"Age: " + 16</code> raises a <code>TypeError</code>; convert first, with <code>str(16)</code>.</p>
      <p>Strings are <b>immutable</b>: no operation changes a string object. The last line tries to, and Python refuses: <i>${esc(errText(T.strings))}</i>. Every string operation (Chapter 4 has many more) makes a new string instead. An index past the end, such as <code>word[6]</code>, raises an <code>IndexError</code>.</p>`,
    cam: cam('tiles', 0, 0.4), lit: 'chars', look: {}, scene: 'tiles',
    fig: 'Indices from both ends',
  },
  {
    kicker: '1.6', title: 'Input and conversion', sub: 'input() always gives a string',
    body: `
      <p class="lede"><code>input(prompt)</code> prints the prompt, waits for the user to type a line and press Enter, and returns what was typed, as a <b>string</b>, without the newline.</p>
      ${pre(T.input.code)}
      <p>The user typed ${code(typed)}:</p>
      ${outPre(T.input)}
      <p><code>age</code> refers to the string ${val(T.input, 'age')}, not the number, so <code>age + "1"</code> joins two strings: ${inCat}. To do arithmetic, convert first: <code>int(age)</code> is the int ${typed}, and ${code('int(age) + 1')} is ${inAdd}.</p>
      ${tbl(['call', 'gives', 'example'], [['<code>int(x)</code>', 'an int', `<code>int("16")</code> is ${cv16}; <code>int(16.9)</code> is ${cv169} and <code>int(-16.9)</code> is ${cvNeg.replace('-', '−')} (it drops the fraction)`], ['<code>float(x)</code>', 'a float', `<code>float("2.5")</code> is ${cvF}`], ['<code>str(x)</code>', 'a string', `<code>str(16)</code> is <code>${esc(cvS)}</code>`]])}
      <p>A string that doesn’t look like the number asked for can’t be converted: <code>int("16.5")</code> and <code>int("sixteen")</code> raise a <code>ValueError</code>. A real program checks what the user typed, or catches the error (Chapter 6).</p>`,
    cam: cam('input', 0, 0.6), lit: 'inputC', look: {}, scene: 'input',
    fig: 'What input() returns',
  },
  {
    kicker: '1.7', title: 'Printing and f-strings', sub: 'sep, end and format specs',
    body: `
      <p class="lede"><code>print</code> writes its arguments to the console, separated by a space and followed by a newline. <code>sep=</code> and <code>end=</code> change those two.</p>
      ${pre(T.format.code)}
      ${outPre(T.format)}
      <p>${code('print(name, score)')} puts one space between them. With ${code('sep=" | "')}, that string goes between them instead. ${code('end=" "')} ends the line with a space rather than a newline, so the next <code>print</code> continues on the same line: ${fmt[2]}.</p>
      <p>An <b>f-string</b>, a string with an <code>f</code> before its opening quote, puts the value of each expression in braces into the text. After a colon comes a <b>format spec</b>: <code>.1f</code> shows a float with one digit after the point, rounded, so ${val(T.format, 'score')} shows as ${fmt[3].split(' ').at(-1)}.</p>
      ${tbl(['f-string', 'gives'], specs.map(([f, o]) => [code(f), `<code>${esc(o).replace(/ /g, '&nbsp;')}</code>`]))}
      <p><code>.3f</code>: three digits after the point. <code>,</code>: commas between thousands. <code>.0%</code>: times 100, as a percent. <code>5d</code>: an int, 5 characters wide, right-aligned.</p>`,
    cam: cam('format', 0, 0.6), lit: 'formatC', look: {}, scene: 'format',
    fig: 'The console',
  },
];

const fl = s => M.floorAt(M.U(s, 'floor')), ft = s => M.floatsAt(M.U(s, 'floats')), ti = s => M.tilesAt(M.U(s, 'tiles'));
export const PLATES = {
  ...memPlates('names', T.names, M.U), ...memPlates('crash', T.crash, M.U), ...memPlates('types', T.types, M.U),
  ...memPlates('input', T.input, M.U), ...memPlates('format', T.format, M.U),
  line: { text: 'The integers on a number line, every fifth one numbered.', facts: () => [['b', F.b]] },
  hops: { text: `a // b counts whole hops of b from 0 toward a, and stops at the last one that doesn’t pass a. For a negative a that is one hop past the integer part: floor division rounds down.`, facts: s => [[`${fl(s).R.a} // ${F.b}`, fl(s).R.q]] },
  hopper: { text: 'The hop being counted.', facts: s => [['hops so far', Math.floor(fl(s).hops)]] },
  rem: { text: 'a % b: the distance from the last whole hop to a. It is never negative when b is positive.', facts: () => F.rows.map(R => [`${R.a} % ${F.b}`, R.r]) },
  target: { text: 'a, the number divided.', facts: s => [['a', fl(s).R.a]] },
  ruler: { text: 'The number line from 0 to 0.5.', facts: () => [['0.1 + 0.2', L.sum]] },
  operands: { text: '0.1 and 0.2, each stored as the double nearest to it, neither exactly.', facts: () => [['0.1 is stored as', M.exact(L.a, 22) + '…'], ['0.2 is stored as', M.exact(L.b, 22) + '…']] },
  grid: { text: `Doubles near 0.3, magnified. Each is a whole number over a power of 2; here they are 2^${L.gapExp} apart, and nothing lies between them.`, facts: () => L.grid.map((v, i) => [['below', '0.3 is stored as', '0.1 + 0.2', 'above'][i], M.exact(v, 20) + '…']) },
  truth: { text: `The real number 0.3, about ${Math.round(L.truthAt * 100)}% of the way from the double below it to the one above, so it rounds to the one below.`, facts: s => [['shown', ft(s).zoom > 0.5 ? 'yes' : 'not yet']] },
  chars: { text: `The string "${M.WORD}": ${M.WORD.length} characters, indices 0 to ${M.WORD.length - 1} from the front and −1 to −${M.WORD.length} from the back.`, facts: () => [...M.WORD].map((c, i) => [`[${i}] or [${i - M.WORD.length}]`, c]) },
  pointer: { text: 'Indexing reads one character, and returns it as a new string of length 1.', facts: s => [['expression', esc(ti(s).L.code)], ['value', esc(ti(s).L.res)]] },
  assign: { text: 'Strings are immutable: assigning to an index is a TypeError. Make a new string instead, such as "J" + word[1:].', facts: () => [['error', esc(errText(T.strings))]] },
};
