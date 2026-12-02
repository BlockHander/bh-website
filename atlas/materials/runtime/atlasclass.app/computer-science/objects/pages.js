// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every value comes from model.js; each snippet was compiled and run (Java 8).
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

// a listing, with what each line prints (or a note) as a comment beside it
const pre = (lines, notes = []) => `<pre class="code">${lines.map((l, i) => esc(l) + (notes[i] ? `   <span class="c">// ${esc(String(notes[i]))}</span>` : '')).join('\n')}</pre>`;
const out = text => `<pre class="code"><span class="c">${esc(text)}</span></pre>`;
const cam = (scene, dx = -0.2, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const R = M.REFS, A = M.ARITH, C = M.COMP, P = M.POW, RD = M.RAND, B0 = M.BOOKS[0], CMP = M.CMP;
const [syn, exc, lgc] = M.COMPILE;
const rollCounts = M.rollCounts(RD.k);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = s => `<code>${esc(String(s))}</code>`;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Using objects and methods', sub: 'values, references and the methods that use them',
    body: `
      <p class="lede">A variable is a named box in memory. A <b>primitive</b> variable holds its value; a <b>reference</b> variable holds the location of an <b>object</b>.</p>
      ${pre(R.lines, ['', `copy gets its own ${R.score}`, `score is still ${R.score}`, 'a reference', 'the same reference'])}
      <p>The figure runs these lines. ${code('copy = score')} copies the value ${R.score} into a second box, so when ${code('copy')} becomes ${R.later}, ${code('score')} is untouched. ${code('name')} holds no characters at all: its box holds an arrow (red) to a String object made elsewhere in memory. ${code('other = name')} copies the arrow, not the object: two arrows, one object.</p>
      <p>That difference runs through all of Java, and through this chapter: what a variable holds, what a method is given and gives back, what ${code('new')} makes, and why a String never changes once it exists.</p>
      <p>This chapter is AP Computer Science A Unit 1, <b>Using Objects and Methods</b>, 15–25% of the multiple-choice score: compiling and errors (1.1), types, expressions and assignment (1.2–1.6), libraries, documentation and methods (1.7–1.11), objects and their creation (1.12–1.14) and Strings (1.15). The exam’s 42 multiple-choice questions come with the Java Quick Reference, which lists every library method it may use; its first free-response question calls String methods.</p>`,
    cam: cam('refs', -0.2, 0.3), lit: 'refs', look: {}, scene: 'refs',
    fig: 'A primitive and a reference',
  },
  {
    kicker: '1.1', title: 'Algorithms, programs and compilers', sub: 'and the three kinds of error',
    body: `
      <p class="lede">An <b>algorithm</b> is a step-by-step process for completing a task or solving a problem. It can be written in words, drawn as a diagram, or written as a program.</p>
      <p><b>Sequencing</b> puts the steps in order, and they run one at a time: a Java method runs its statements from top to bottom unless something changes the flow.</p>
      <p>Code can be written in any text editor, but most programmers use an <b>integrated development environment</b> (IDE), which has tools to write, compile and run it. The <b>compiler</b> checks the source for some errors and translates it; Java’s compiler makes bytecode, which the Java Virtual Machine (JVM) runs. Errors the compiler finds must be fixed before the program can run at all.</p>
      <p>The figure sends three programs down the line, each with one kind of error.</p>
      ${pre(syn.lines, ['missing ;'])}
      <p>A <b>syntax error</b> breaks the rules of the language. The compiler finds it (${code(syn.msg)}) and nothing runs.</p>
      ${pre(exc.lines)}
      <p>A <b>run-time error</b> happens while the program runs, and typically ends it abnormally. This one is an <b>exception</b>: an error the compiler did not detect, which interrupts the normal flow of execution (${code(exc.msg)}).</p>
      ${pre(lgc.lines, ['', `prints ${lgc.out}`])}
      <p>A <b>logic error</b> compiles and runs, but behaves incorrectly: the average of ${lgc.lines[0].match(/\((.*)\)/)[1].replace(' + ', ' and ')} should be ${lgc.want}. Only <b>testing</b> with specific data, and comparing with the expected outcome, finds it. (Why it prints ${lgc.out}: page 1.3.)</p>`,
    cam: cam('compile', 0, 0.6, 30.5), lit: 'compiler', look: {}, scene: 'compile',
    fig: 'Compile, then run',
  },
  {
    kicker: '1.2', title: 'Variables and data types', sub: 'int, double, boolean, and references',
    body: `
      <p class="lede">A <b>data type</b> is a set of values and the operations on them. Every type is either <b>primitive</b> or a <b>reference</b> type.</p>
      <p>The course uses three primitive types, for numbers and Boolean values:</p>
      ${tbl(['type', 'values', 'examples'], [['<code>int</code>', 'integers', '<code>7</code>, <code>-40</code>, <code>0</code>'], ['<code>double</code>', 'real numbers', '<code>2.5</code>, <code>7.0</code>, <code>-0.01</code>'], ['<code>boolean</code>', '<code>true</code> or <code>false</code>', '<code>true</code>']])}
      <p>Java has five other primitive types (<code>long</code>, <code>short</code>, <code>byte</code>, <code>float</code>, <code>char</code>); they are outside the course and exam. Anything that is not a primitive, such as a String, is an object, and its type is a <b>reference type</b>.</p>
      <p>A <b>variable</b> is a storage location that holds a value, which can change while the program runs. Every variable has a <b>name</b> and a <b>type</b>, and a variable of a primitive type holds a value of that type.</p>
      ${pre(M.TYPES.map(t => t.line), M.TYPES.map(t => t.error ? 'does not compile' : t.lit !== t.stored ? `stores ${t.stored}` : ''))}
      <p>An int fits in a double: ${code('double w = 7;')} stores ${M.TYPES[3].stored}. A double does not fit in an int, so ${code('int m = 2.5;')} is a compile error: <i>${M.TYPE_ERR}</i>.</p>
      <p>Choose the type from what the value can be: a count of students is an <code>int</code>, a price or an average a <code>double</code>, whether a light is on a <code>boolean</code>.</p>`,
    cam: cam('types', -0.2, 0.6), lit: 'typed', look: {}, scene: 'types',
    fig: 'Typed variables',
  },
  {
    kicker: '1.3', title: 'Output and string literals', sub: 'print, println and escape sequences',
    body: `
      <p class="lede"><code>System.out.print</code> and <code>System.out.println</code> display information on the screen. <code>println</code> then moves the cursor to a new line; <code>print</code> leaves it where it is.</p>
      <p>A <b>literal</b> is the code representation of a fixed value: <code>7</code>, <code>2.5</code>, <code>true</code>. A <b>string literal</b> is a sequence of characters in double quotes: <code>"CSA"</code>.</p>
      <p>Some characters cannot be typed inside the quotes directly. An <b>escape sequence</b> starts with a backslash and has a special meaning. The course uses three:</p>
      ${tbl(['escape sequence', 'means'], [['<code>\\"</code>', 'a double quote'], ['<code>\\\\</code>', 'a backslash'], ['<code>\\n</code>', 'a newline']])}
      ${pre(M.PRINT)}
      <p>The console then shows (the figure types it out):</p>
      ${out(M.consoleAt(M.PRINT.length))}
      <p>The first <code>print</code> leaves the cursor after <code>AP </code>, so <code>CSA</code> lands on the same line. In the last line, <code>\\\\</code> prints one backslash and <code>\\n</code> starts a new line in the middle of the string.</p>`,
    cam: cam('print', -0.2, 0.8), lit: 'console', look: {}, scene: 'print',
    fig: 'The console',
  },
  {
    kicker: '1.3', title: 'Arithmetic expressions', sub: 'int division, remainder and precedence',
    body: `
      <p class="lede">An arithmetic expression combines numeric values, variables and the operators <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> and <code>%</code>. Two <code>int</code> values give an <code>int</code>; at least one <code>double</code> gives a <code>double</code>.</p>
      ${pre(A.lines, A.out)}
      <p>Dividing two ints keeps only the <b>integer part</b> of the quotient: ${A.a} blocks make ${A.q} full groups of ${A.b}. The <b>remainder operator</b> <code>%</code> gives what is left over: ${A.r}. With a double in the division, the result is the quotient itself, ${A.out[2]}. (The course uses <code>%</code> only with <code>a ≥ 0</code> and <code>b &gt; 0</code>.)</p>
      <p><b>Precedence</b>: <code>*</code>, <code>/</code> and <code>%</code> are applied before <code>+</code> and <code>-</code>; operators of equal precedence go left to right; parentheses change the grouping. The compiler groups the values with their operators this way at compile time.</p>
      ${tbl(['expression', 'value'], M.PREC.map(([e, v]) => [code(e), code(v)]))}
      <p>In <code>1 / 2 * 4.0</code>, <code>1 / 2</code> is int division and is already ${M.idiv(1, 2)} before the double appears.</p>
      <p>Dividing an int by the int zero throws an <b>ArithmeticException</b> when the line runs. (Dividing by zero with a double, and the special double values it makes, are outside the course.)</p>`,
    cam: cam('arith', -0.2, 0.4), lit: 'blocks', look: {}, scene: 'arith',
    fig: 'Seventeen into fives',
  },
  {
    kicker: '1.4', title: 'Assignment statements and input', sub: 'the right side, stored on the left',
    body: `
      <p class="lede">The <b>assignment operator</b> <code>=</code> evaluates the expression on its right to a single value and stores it in the variable on its left.</p>
      <p>A variable must be given a value before it is used in an expression, and the value must be of a compatible type. The first assignment <b>initializes</b> it. Each later one replaces the value: the old one is gone.</p>
      ${pre(M.SWAP.lines, M.SWAP.lines.map((_, k) => { const m = M.swapAfter(k); return Object.entries(m).map(([v, x]) => `${v} ${x}`).join(', '); }))}
      <p>That is why swapping two variables takes a third. Without <code>temp</code>, <code>a = b</code> would destroy a’s ${M.SWAP.a} before b could get it. The figure moves each copy from box to box: the source keeps its value.</p>
      <p>When the program runs, an expression is evaluated to one value, and that value has a type: <code>a + b</code> is an <code>int</code>, <code>a + 0.5</code> a <code>double</code>. A statement like <code>count = count + 1</code> is not an equation; it reads count, adds 1, and stores the result back.</p>
      <p>A reference variable can be assigned a new object or <code>null</code>. The literal <b><code>null</code></b> means the reference is not associated with any object.</p>
      <p>Assignments inside expressions, such as <code>a = b = 4;</code>, are outside the course.</p>
      <p><b>Input</b> can be tactile, audio, visual or text. The <code>Scanner</code> class is one way to read text typed at the keyboard; the exam does not test any specific form of user input.</p>`,
    cam: cam('assign', -0.2, 0.6), lit: 'copy', look: {}, scene: 'assign',
    fig: 'A swap',
  },
  {
    kicker: '1.5', title: 'Casting', sub: 'truncating, widening and rounding',
    body: `
      <p class="lede">The casting operators <code>(int)</code> and <code>(double)</code> convert a value from one primitive type to the other.</p>
      <p>Casting a double to an int <b>truncates</b>: the digits after the decimal point are cut off, so the value moves toward zero, whatever its sign.</p>
      ${tbl(['expression', 'value'], M.CASTEX.map(([e, v]) => [code(e), code(v)]))}
      <p>A cast applies to the value right after it. <code>(double) 7 / 2</code> casts 7, then divides as doubles; <code>(double) (7 / 2)</code> does the int division first and casts its result, ${M.CASTEX[4][1]}.</p>
      <p>Some code <b>widens</b> an int to a double automatically: in <code>1 + 2.5</code>, and when an int is stored in a double variable (page 1.2).</p>
      <p>To <b>round</b> a double to the nearest integer, shift it half a unit away from zero and then truncate: <code>(int) (x + 0.5)</code> for non-negative <code>x</code>, <code>(int) (x - 0.5)</code> for negative <code>x</code>.</p>
      ${tbl(['x', '(int) x', 'rounded'], M.CASTS.map(x => [code(x), code(M.trunc(x)), code(M.round(x))]))}
      <p>The figure casts each of these: red truncates toward zero; blue shifts by a half, then truncates.</p>`,
    cam: cam('cast', -0.2, 0.6), lit: 'trunc', look: {}, scene: 'cast',
    fig: 'Truncating and rounding',
  },
  {
    kicker: '1.5', title: 'Range of variables', sub: 'integer overflow and round-off error',
    body: `
      <p class="lede">An <code>int</code> is stored in a fixed amount of memory, ${M.INT.bytes} bytes, so it has a range: from <code>Integer.MIN_VALUE</code> to <code>Integer.MAX_VALUE</code>, inclusive.</p>
      ${tbl(['constant', 'value'], [['<code>Integer.MAX_VALUE</code>', code(M.INT.max)], ['<code>Integer.MIN_VALUE</code>', code(M.INT.min)]])}
      ${pre(M.OVF.lines, M.OVF.lines.map((_, k) => `n is ${M.ovfAfter(k)}`))}
      <p>If an expression would evaluate to an int outside the range, an <b>integer overflow</b> occurs. The result is an int inside the range, but not the value expected: one past <code>MAX_VALUE</code> is <code>MIN_VALUE</code>. The figure draws the ints as a ring (not to scale) with the seam at the top. There is no error message; the program carries on with the wrong number.</p>
      <p>Doubles have a different limit. A double is stored in a fixed amount of memory too, so a result more precise than it can hold is rounded to the nearest value it can represent: a <b>round-off error</b>.</p>
      ${pre([`System.out.println(${M.ROUNDOFF.a} + ${M.ROUNDOFF.b});`], [M.ROUNDOFF.sum])}
      <p>Neither ${M.ROUNDOFF.a} nor ${M.ROUNDOFF.b} has an exact binary form, and the small errors show in the sum. To avoid round-off error, use int values where you can: count money in cents, not dollars. (Special decimal types that avoid it are outside the course.)</p>`,
    cam: cam('overflow', -0.2, 0.4), lit: 'n', look: {}, scene: 'overflow',
    fig: 'The int ring',
  },
  {
    kicker: '1.6', title: 'Compound assignment operators', sub: '+=, −=, *=, /=, %=, ++ and −−',
    body: `
      <p class="lede">A <b>compound assignment operator</b> does the arithmetic between the variable’s value and the value on the right, then assigns the result to the variable.</p>
      <p><code>score += 5</code> does what <code>score = score + 5</code> does. The same holds for <code>-=</code>, <code>*=</code>, <code>/=</code> and <code>%=</code>; <code>/=</code> on an int is int division.</p>
      <p>The <b>post-increment</b> operator <code>++</code> adds 1 to a numeric variable and stores it; the <b>post-decrement</b> operator <code>--</code> subtracts 1.</p>
      ${pre(C.lines, C.vals.map(v => `score is ${v}`))}
      <p>The figure runs the lines and keeps each value on a tape. Trace on paper the same way: one line, one new value.</p>
      <p>The prefix forms (<code>++x</code>) and increments inside other expressions (<code>arr[x++]</code>) are outside the course.</p>`,
    cam: cam('compound', -0.2, 0.6), lit: 'score', look: {}, scene: 'compound',
    fig: 'One variable, many assignments',
  },
  {
    kicker: '1.7–1.8', title: 'Libraries, APIs and comments', sub: 'using classes you did not write',
    body: `
      <p class="lede">A <b>library</b> is a collection of classes. An <b>application programming interface</b> (API) specification tells a programmer how to use them.</p>
      <p>A <b>class</b> defines a reference type. Library classes are grouped into <b>packages</b>: String and Math are in <code>java.lang</code>, Scanner and ArrayList in <code>java.util</code>. Existing classes can be used to create objects without seeing their code; their documentation is what makes them usable.</p>
      <p>A class’s <b>attributes</b> are the data related to it, stored in variables: a String’s characters. Its <b>behaviors</b> are what its instances can do, or what can be done with them, and are defined by <b>methods</b>: <code>length()</code>, <code>substring</code>.</p>
      <p><b>Comments</b> explain code to the original programmer and to others. The compiler ignores them and they are never run. Java has three kinds:</p>
      ${pre(['// a comment to the end of the line', '/* a block of comment,', '   over several lines */', '/** a Javadoc comment, used to make API documentation */'])}
      <p>The figure takes String off the shelf and opens its documentation for <code>substring</code>.</p>
      <p>A <b>precondition</b> must be true just before a method runs for it to work as expected. The method is not expected to check it: calling <code>substring</code> with <code>to</code> past the end breaks the precondition, and the result is an exception, not a polite answer.</p>
      <p>A <b>postcondition</b> must always be true after the method runs. It describes the outcome: what is returned, or the values of the object’s attributes afterward.</p>`,
    cam: cam('api', -0.2, 0.3), lit: 'doc', look: {}, scene: 'api',
    fig: 'The library and its documentation',
  },
  {
    kicker: '1.9', title: 'Method signatures', sub: 'parameters, arguments, return values',
    body: `
      <p class="lede">A <b>method</b> is a named block of code that runs only when it is called. A <b>block</b> is any code in braces.</p>
      <p><b>Procedural abstraction</b>: you can use a method knowing what it does, without knowing how it was written. Its header tells you what you need:</p>
      ${pre(['public static double pow(double base, double exponent)'])}
      <p>A <b>parameter</b> is a variable declared in the header (<code>base</code>, <code>exponent</code>), used inside the method. The <b>method signature</b> is the method’s name and the ordered list of parameter types: <code>pow(double, double)</code>. A method without parameters has an empty list: <code>length()</code>.</p>
      <p>An <b>argument</b> is a value passed in when the method is called. Arguments must match the parameters in number and order. They are passed <b>by value</b>: each parameter starts as a copy of its argument. In the figure, ${P.base} and ${P.exp} become the copies ${P.args[0]} and ${P.args[1]}.</p>
      ${pre(P.lines, ['', P.r])}
      <p>A <b>non-void</b> method returns a value of its return type; to use it, store it in a variable or use it in an expression. A <b>void</b> method returns nothing, so it cannot be part of an expression: <code>int x = System.out.println(5);</code> does not compile.</p>
      <p>Methods are <b>overloaded</b> when several have the same name and different signatures: <code>Math.abs(int)</code> and <code>Math.abs(double)</code>. The arguments decide which runs.</p>
      <p>A call interrupts the sequence of statements: the method’s statements run first, and when the last one (or a <code>return</code>) has run, control comes back to just after the call.</p>`,
    cam: cam('method', -0.2, 0.4), lit: 'pow', look: {}, scene: 'method',
    fig: 'A method as a machine',
  },
  {
    kicker: '1.10–1.11', title: 'Class methods and the Math class', sub: 'static methods, and Math.random()',
    body: `
      <p class="lede"><b>Class methods</b> belong to the class, not to any one object. Their header has the keyword <code>static</code>, and they are called with the class name and the dot operator: <code>Math.sqrt(2.0)</code>. Inside the class that defines them, the class name can be left off.</p>
      <p>The <b>Math</b> class is in <code>java.lang</code>, so it is available without an import, and it has only class methods. The Java Quick Reference lists five:</p>
      ${tbl(['method', 'returns'], [['<code>static int abs(int x)</code>', 'the absolute value of an int'], ['<code>static double abs(double x)</code>', 'the absolute value of a double'], ['<code>static double pow(double base, double exponent)</code>', 'base raised to the exponent'], ['<code>static double sqrt(double x)</code>', 'the nonnegative square root'], ['<code>static double random()</code>', 'a double ≥ 0.0 and &lt; 1.0']])}
      <p><code>Math.random()</code>’s range includes 0.0 (an <b>inclusive</b> endpoint) and excludes 1.0 (an <b>exclusive</b> one). Arithmetic and casting move it to the range you want:</p>
      ${pre([RD.line])}
      <p>The figure does it in steps. <code>* ${RD.n}</code> stretches [0.0, 1.0) to [0.0, ${RD.n}.0). <code>(int)</code> truncates each part to 0, 1, …, ${RD.n - 1}: ${RD.n} equal parts, so ${RD.n} equally likely values. <code>+ ${RD.lo}</code> shifts them to ${RD.lo}, …, ${RD.lo + RD.n - 1}. In general, <code>(int) (Math.random() * count) + low</code> gives one of <code>count</code> ints starting at <code>low</code>.</p>
      <p>Its ${RD.k} rolls landed ${rollCounts.map((n, i) => `${n} on ${i + RD.lo}`).join(', ')}: equally likely does not mean equally often in a short run.</p>`,
    cam: cam('random', -0.2, 0.3), lit: 'range', look: {}, scene: 'random',
    fig: 'Math.random(), scaled and shifted',
  },
  {
    kicker: '1.12', title: 'Objects: instances of classes', sub: 'the blueprint and what it makes',
    body: `
      <p class="lede">A <b>class</b> is the formal implementation, or blueprint, of the attributes and behaviors of an object. An <b>object</b> is a specific <b>instance</b> of a class, with its own values for those attributes.</p>
      <p>The figure uses a hypothetical class, Book, with two attributes (a title and a number of pages) and two behaviors (<code>getTitle()</code> and <code>getPages()</code>). Each Book stamped from it has its own title and pages: ${M.BOOKS.map(b => `"${b.title}", ${b.pages}`).join('; ')}.</p>
      <p>Related classes can share common attributes and behaviors by putting them in one class, a <b>superclass</b>. Classes that extend it, <b>subclasses</b>, draw on those attributes and behaviors without writing them again: an <b>inheritance</b> relationship. (Designing and writing inheritance is outside the course.)</p>
      <p>Every class in Java is a subclass of the <b>Object</b> class, which is why every object has methods like <code>toString()</code> and <code>equals</code>.</p>
      <p>A variable of a reference type holds an <b>object reference</b>, which can be thought of as the object’s memory address: the arrow in the figures, not the object.</p>
      ${pre(['Book b;', 'String s;'], ['b can hold a reference to a Book', 's can hold a reference to a String'])}`,
    cam: cam('blueprint', -0.2, 0.4), lit: 'class', look: {}, scene: 'blueprint',
    fig: 'A class and its objects',
  },
  {
    kicker: '1.13', title: 'Object creation and storage', sub: 'new, constructors and null',
    body: `
      <p class="lede">An object is created with the keyword <b><code>new</code></b> followed by a call to one of the class’s <b>constructors</b>.</p>
      <p>A constructor has the same name as its class. Its <b>signature</b> is that name and the ordered list of parameter types; its header lists the types and names of the parameters. The documentation of the hypothetical Book lists:</p>
      ${pre(M.BOOK_DOC)}
      <p>Two constructors with different signatures: the constructors are <b>overloaded</b>, and the arguments decide which is called. <code>new Book("${B0.title}")</code> calls the second.</p>
      ${pre(M.NEWOBJ)}
      <p>The figure runs the first line in order: <code>new</code> makes memory for a Book; the constructor runs, its parameters set the initial values of the attributes; then the reference to the new object is stored in <code>b</code>. Like a method call, a constructor call interrupts the sequence of statements, and control returns to just after the call when its last statement has run.</p>
      <p>Constructor arguments must be compatible in number and order with the parameter types, and are passed by value: <code>new Book(${B0.pages}, "${B0.title}")</code> does not compile, because no constructor takes an int and then a String.</p>
      <p>A variable of a reference type holds an object reference or, if there is no object, <code>null</code>: <code>c</code> refers to nothing.</p>`,
    cam: cam('newobj', -0.2, 0.4), lit: 'nobj', look: {}, scene: 'newobj',
    fig: 'new Book(…)',
  },
  {
    kicker: '1.14', title: 'Calling instance methods', sub: 'the dot operator, and null',
    body: `
      <p class="lede"><b>Instance methods</b> are called on an object of the class, with the object’s name, the dot operator and the method: <code>b.getPages()</code>.</p>
      ${pre(M.CALL, [`p is ${B0.pages}`, 'NullPointerException'])}
      <p>The call follows the reference in <code>b</code> to its object, runs <code>getPages()</code> on that object, and the int it returns (${B0.pages}) is stored in <code>p</code>. A different Book object would answer with its own pages.</p>
      <p><code>c</code> is <code>null</code>: there is no object to follow the arrow to. Calling a method on a null reference throws a <b>NullPointerException</b> when the line runs. It compiles: the compiler only checks that a Book has a <code>getPages()</code>.</p>
      <p>Compare the class method of page 1.10: <code>Math.sqrt(x)</code> is called on the class; <code>s.length()</code> is called on one String object, and answers for that string alone.</p>`,
    cam: cam('call', -0.2, 0.3), lit: 'callpt', look: {}, scene: 'call',
    fig: 'A call through a reference',
  },
  {
    kicker: '1.15', title: 'String objects', sub: 'immutable; concatenation makes new ones',
    body: `
      <p class="lede">A <b>String</b> object represents a sequence of characters. It is made from a string literal, <code>"cat"</code>, or with the constructor, <code>new String("cat")</code>. String is in <code>java.lang</code>, available by default.</p>
      <p>A String object is <b>immutable</b>: once created, its characters never change. Methods called on a String do not change it; they return a new value.</p>
      ${pre(M.CONCAT_RUN.map(r => r.line), M.CONCAT_RUN.map(r => `${r.v} is "${r.s}"`))}
      <p><code>+</code> and <code>+=</code> <b>concatenate</b> Strings, making a <b>new</b> String object. In the figure, <code>s = s + "s"</code> builds "${M.CONCAT_RUN[1].s}" and points s at it; the "${M.CONCAT_RUN[0].s}" object is still exactly "${M.CONCAT_RUN[0].s}".</p>
      <p>A primitive concatenated with a String is converted to a String. <code>+</code> works left to right, so where the String first appears matters: in <code>${M.CONCAT_RUN[2].line.split(' = ')[1].slice(0, -1)}</code>, each number is joined on as text; in <code>${M.CONCAT_RUN[3].line.split(' = ')[1].slice(0, -1)}</code>, 1 + 2 is added first, as ints.</p>
      <p>Any object can be concatenated with a String: Java calls the object’s <code>toString</code> method, which every class has from Object, and which returns a string representing the object. Subclasses often <b>override</b> it (a public method with the same signature as the superclass’s, with behavior of their own); writing such an override is outside the course.</p>`,
    cam: cam('concat', -0.2, 0.5), lit: 'sobjs', look: {}, scene: 'concat',
    fig: 'Concatenation makes a new object',
  },
  {
    kicker: '1.15', title: 'String methods', sub: 'indices, length, substring, indexOf',
    body: `
      <p class="lede">A String’s characters have <b>indices</b> from 0 to one less than its length. Using an index outside that range throws a <b>StringIndexOutOfBoundsException</b>.</p>
      <p>The Java Quick Reference lists these String methods (and the constructor; <code>split</code> comes with text files, in topic 4.6):</p>
      ${tbl(['method', 'returns'], [['<code>int length()</code>', 'the number of characters'], ['<code>String substring(int from, int to)</code>', 'the characters from index <code>from</code> to index <code>to - 1</code>'], ['<code>String substring(int from)</code>', '<code>substring(from, length())</code>'], ['<code>int indexOf(String str)</code>', 'the index of the first occurrence of <code>str</code>; −1 if not found'], ['<code>boolean equals(Object other)</code>', 'next page'], ['<code>int compareTo(String other)</code>', 'next page']])}
      ${pre([`String s = "${M.WORD}";`, ...M.SOPS.map(o => o.code + ';')], ['', ...M.SOPS.map(o => o.res)])}
      <p><code>to</code> is the first index left <b>out</b>, so <code>substring(from, to)</code> has <code>to - from</code> characters. <code>indexOf</code> finds only the first occurrence: "NA" also starts at index ${M.WORD.indexOf('NA', M.SOPS[3].at + 1)}.</p>
      <p>A string holding the single character at <code>index</code> is <code>substring(index, index + 1)</code>.</p>`,
    cam: cam('tiles', -0.2, 0.5), lit: 'chars', look: {}, scene: 'tiles',
    fig: 'Tiles over indices',
  },
  {
    kicker: '1.15', title: 'Comparing strings', sub: 'equals, compareTo, and not ==',
    body: `
      <p class="lede"><code>equals</code> asks whether two Strings hold the same sequence of characters. <code>compareTo</code> asks which comes first.</p>
      ${pre(CMP.lines, CMP.out)}
      <p><code>a</code> and <code>b</code> refer to two different objects that hold the same characters. <code>a.equals(b)</code> compares the characters, pair by pair: ${CMP.out[3]}. <code>a == b</code> compares the references, whether they point at the same object: ${CMP.out[2]}. Compare Strings with <code>equals</code>. (Comparing references with <code>==</code> returns in topic 2.6.)</p>
      <p><code>a.compareTo(other)</code> returns a value less than 0 if <code>a</code> comes before <code>other</code>, 0 if they are equal, and greater than 0 if <code>a</code> comes after. Strings are ordered based on the alphabet: the first characters that differ decide. "${CMP.a}" and "${CMP.c}" agree up to index ${CMP.diff}, where '${CMP.a[CMP.diff]}' comes after '${CMP.c[CMP.diff]}', so the result is positive. Rely only on its sign: that is all the Quick Reference promises.</p>
      <p>The course uses <code>equals</code> only to compare a String with another String.</p>`,
    cam: cam('compare', -0.2, 0.5), lit: 'cmpobjs', look: {}, scene: 'compare',
    fig: 'Same characters, different objects',
  },
];

const step = (s, key, n) => M.stepAt(M.U(s, key), n);
export const PLATES = {
  cells: { text: 'Each variable is a box in memory with a name and a type. The int boxes hold their values; the String boxes hold references.', facts: s => { const m = M.refsAfter(step(s, 'refs', 5).k); return [['score', m.score ?? '—'], ['copy', m.copy ?? '—']]; } },
  object: { text: 'The String object: its characters live here, not in any variable.', facts: () => [['characters', `"${R.name}"`], ['references to it', 'name and other']] },
  refs: { text: 'A reference is drawn as an arrow. other = name copies the arrow, so both variables refer to the same one object.', facts: () => [['objects', '1'], ['references', '2']] },
  value: { text: 'A primitive value moving between boxes: assignment copies it, and the box it came from keeps its own.', facts: () => [['copied', R.score], ['then copy set to', R.later]] },
  pipeline: { text: 'The source code is compiled to bytecode, which the Java Virtual Machine runs. An error stops the program where it is found.', facts: () => M.STATIONS.map((n, i) => [`${i + 1}`, n]) },
  compiler: { text: 'The compiler checks the code against the rules of the language. A syntax error is caught here, and must be fixed before anything runs.', facts: () => [['catches', 'syntax errors'], ['message', syn.msg]] },
  jvm: { text: 'The JVM runs the program. A run-time error such as an exception stops it here, abnormally.', facts: () => [['catches', 'run-time errors'], ['message', exc.msg]] },
  program: { text: 'Three programs, each with one kind of error: syntax, run-time, logic.', facts: s => { const a = M.compileAt(M.U(s, 'compile')); return [['program', `${a.pass + 1} of 3`], ['error', M.COMPILE[a.pass].kind]]; } },
  typed: { text: 'Five variables of three primitive types. A type is a set of values: an int box takes integers, a double box real numbers, a boolean box true or false.', facts: () => M.TYPES.map(t => [t.line, t.error ? 'compile error' : t.stored]) },
  literal: { text: 'A literal: the value as written in the code. An int literal widens into a double variable; a double literal does not fit an int one.', facts: () => [['7 into a double', M.TYPES[3].stored], ['2.5 into an int', 'compile error']] },
  console: { text: 'The console. print leaves the cursor after what it printed; println moves it to a new line. Escape sequences: \\" \\\\ \\n.', facts: () => M.consoleAt(M.PRINT.length).split('\n').map((l, i) => [`line ${i + 1}`, esc(l)]) },
  blocks: { text: `${A.a} blocks dealt into groups of ${A.b}: the full groups are ${A.a} / ${A.b}, the blocks left over are ${A.a} % ${A.b}.`, facts: () => A.lines.map((l, i) => [esc(l.slice(19, -2)), A.out[i]]) },
  fraction: { text: `With a double in the division, the leftover blocks count as a fraction of a group: ${A.r} of ${A.b}.`, facts: () => [[`${A.a}.0 / ${A.b}`, A.out[2]]] },
  vars: { text: 'Three int variables. Each assignment replaces a box’s value; the old value is gone.', facts: s => { const m = M.swapAfter(step(s, 'assign', 5).k); return ['a', 'b', 'temp'].map(v => [v, m[v] ?? '—']); } },
  copy: { text: 'The value of the right-hand side, copied into the variable on the left.', facts: () => [['before', `a ${M.SWAP.a}, b ${M.SWAP.b}`], ['after', `a ${M.swapAfter(4).a}, b ${M.swapAfter(4).b}`]] },
  numline: { text: 'The number line, with the ints at the ticks.', facts: () => M.CASTS.map(x => [`x = ${x}`, `(int) ${M.trunc(x)}, rounded ${M.round(x)}`]) },
  double: { text: 'The double before it is cast.', facts: s => [['x', M.castAt(M.U(s, 'cast')).x]] },
  trunc: { text: '(int) cuts off the digits after the decimal point: positive values move down, negative ones up. Always toward zero.', facts: s => { const x = M.castAt(M.U(s, 'cast')).x; return [['x', x], ['(int) x', M.trunc(x)]]; } },
  round: { text: 'Add 0.5 (subtract it, for a negative x), then truncate: the nearest integer.', facts: s => { const x = M.castAt(M.U(s, 'cast')).x; return [['x', x], [`(int) (x ${x >= 0 ? '+' : '-'} 0.5)`, M.round(x)]]; } },
  ring: { text: `Every int, in order, as a ring (not to scale): ${M.INT.bytes} bytes hold the values from MIN_VALUE to MAX_VALUE. Adding 1 to MAX_VALUE crosses the seam.`, facts: () => [['MAX_VALUE', M.INT.max], ['MIN_VALUE', M.INT.min]] },
  n: { text: 'n, one added at a time. Past MAX_VALUE it wraps to MIN_VALUE: an integer overflow, with no error.', facts: s => { const st = step(s, 'overflow', M.OVF.lines.length); return [['n', M.ovfAfter(Math.max(st.k, 0))]]; } },
  score: { text: 'One int variable, changed by each compound assignment.', facts: s => { const st = step(s, 'compound', C.lines.length); return [['line', st.k >= 0 ? esc(C.lines[st.k]) : '—'], ['score', st.k >= 0 ? C.vals[st.k] : '—']]; } },
  tape: { text: 'The value of score after each line, in order.', facts: () => C.lines.map((l, i) => [esc(l), C.vals[i]]) },
  op: { text: 'x op= y means x = x op y: the arithmetic on the old value, then the assignment.', facts: () => [['score += 5', 'score = score + 5'], ['score++', 'score = score + 1']] },
  library: { text: 'Classes grouped into packages. Classes in java.lang, such as String and Math, are available by default.', facts: () => M.PKGS.map(p => [p.name, p.classes.join(', ')]) },
  doc: { text: 'Documentation from a Javadoc comment: what substring does, its precondition, and its signature. Enough to use it without its code.', facts: () => [['signature', 'substring(int, int)'], ['returns', 'a new String']] },
  pow: { text: 'Math.pow: two double parameters, and a double returned. Its int arguments are widened into the double parameters.', facts: () => [['signature', 'pow(double, double)'], ['returns', P.r]] },
  println: { text: 'println is void: it prints, and returns nothing to store.', facts: () => [['prints', P.r], ['returns', 'nothing']] },
  result: { text: 'r stores the value the call returned.', facts: () => [['r', P.r]] },
  args: { text: 'The arguments. Each parameter starts as a copy of its argument: call by value.', facts: () => [['base', P.args[0]], ['exponent', P.args[1]]] },
  ret: { text: 'The return value, of the method’s return type, double.', facts: () => [['Math.pow(' + P.base + ', ' + P.exp + ')', P.r]] },
  range: { text: 'Math.random()’s range, stretched by the multiplication, cut by (int) into whole numbers, shifted by the addition.', facts: () => [['Math.random()', '0.0 ≤ x < 1.0'], [`* ${RD.n}`, `0.0 ≤ x < ${RD.n}.0`], ['(int)', `0 … ${RD.n - 1}`], [`+ ${RD.lo}`, `${RD.lo} … ${RD.lo + RD.n - 1}`]] },
  bars: { text: `${RD.k} rolls. Each value takes an equal share of the range, so each is equally likely.`, facts: s => M.rollCounts(M.randAt(M.U(s, 'random')).drop).map((n, i) => [`${i + RD.lo}`, n]) },
  roll: { text: 'One roll: a random double, carried through the expression to its int.', facts: () => [['chance of each value', `1 in ${RD.n}`]] },
  class: { text: 'The class: a blueprint naming the attributes every Book has and the behaviors every Book can do. Hypothetical.', facts: () => [['attributes', 'title, pages'], ['behaviors', 'getTitle(), getPages()']] },
  objclass: { text: 'Object, the superclass of every class in Java.', facts: () => [['Book is a', 'subclass of Object']] },
  instances: { text: 'Objects: instances of Book, each with its own attribute values.', facts: () => M.BOOKS.map((b, i) => [`object ${i + 1}`, `"${b.title}", ${b.pages}`]) },
  nvars: { text: 'Reference variables of type Book: b will hold a reference; c holds null.', facts: () => [['b', 'a reference'], ['c', 'null']] },
  nobj: { text: 'The object new made. The constructor set its attributes from its parameters.', facts: () => [['title', `"${B0.title}"`], ['pages', B0.pages]] },
  nref: { text: 'The reference to the new object, stored in b last of all.', facts: () => [['b', '→ the Book object']] },
  nargs: { text: 'The constructor’s arguments, copied into its parameters in order: a String, then an int.', facts: () => [['signature', 'Book(String, int)']] },
  cvars: { text: 'b refers to a Book; c is null.', facts: () => [['b', '→ a Book'], ['c', 'null']] },
  cobj: { text: 'The object that b refers to. Its getPages() answers with its own pages.', facts: () => [['pages', B0.pages]] },
  cref: { text: 'The call follows this arrow to the object.', facts: () => [['b.getPages()', B0.pages]] },
  p: { text: 'p stores the int that getPages() returned.', facts: () => [['p', B0.pages]] },
  callpt: { text: 'The method call travels along the reference. From c there is nothing to travel along: NullPointerException.', facts: s => { const c = M.callAt(M.U(s, 'call')); return [['call', c.line >= 0 ? M.CALL[c.line] : '—'], ['result', c.npe ? 'NullPointerException' : c.back > 0.98 ? B0.pages : '—']]; } },
  cret: { text: 'The returned int, copied into p.', facts: () => [['value', B0.pages]] },
  svars: { text: 'String variables hold references, not characters.', facts: () => M.CONCAT_RUN.filter((r, i, a) => a.findLastIndex(x => x.v === r.v) === i).map(r => [r.v, `"${r.s}"`]) },
  sobjs: { text: 'String objects. Each concatenation made a new one; none was ever changed.', facts: () => M.CONCAT_RUN.map((r, i) => [`object ${i + 1}`, `"${r.s}"`]) },
  srefs: { text: 's was pointed at the new object; the old one is unchanged, and no variable here refers to it now.', facts: () => [['s before', `"${M.CONCAT_RUN[0].s}"`], ['s after', `"${M.CONCAT_RUN[1].s}"`]] },
  chars: { text: `"${M.WORD}": ${M.WORD.length} characters at indices 0 to ${M.WORD.length - 1}.`, facts: s => { const op = M.SOPS[M.sopAt(M.U(s, 'tiles')).i]; return [['call', op.code], ['returns', op.res]]; } },
  window: { text: 'indexOf slides the text along the string and stops at the first place it matches; if it never matches, −1.', facts: () => M.SOPS.filter(o => o.find).map(o => [o.code, o.res]) },
  bounds: { text: 'from is the first index taken; to is the first index left out.', facts: () => M.SOPS.filter(o => o.from !== undefined).map(o => [o.code, o.res]) },
  cmpvars: { text: 'Two String variables holding references to two different objects.', facts: () => [['a == b', CMP.out[2]]] },
  cmpobjs: { text: 'Two objects with the same characters. equals compares the characters; == compares which object.', facts: () => [['a.equals(b)', CMP.out[3]], ['a == b', CMP.out[2]]] },
  cmppeach: { text: `compareTo compares character by character; the first difference decides the order.`, facts: () => [['first difference', `index ${CMP.diff}`], [`"${CMP.a}".compareTo("${CMP.c}")`, 'positive']] },
  cmprefs: { text: 'The references. a == b is true only when both arrows point at the one object.', facts: () => [['same object', 'no']] },
};
