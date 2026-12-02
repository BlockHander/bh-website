// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program, output and count comes from model.js, which runs the programs' own text.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a program as the exam sets it; hl: line indices to set in red
const pre = (lines, hl = []) => `<pre class="code">${lines.map((l, i) => hl.includes(i) ? `<span class="r">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const c = s => `<code>${esc(s)}</code>`;
const out = S => c(S.text);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (key, dx, dy, dist, az = -6, el = 6) => ({ target: [ST[key] + dx, dy, 0], az, el, dist });
const at = (S, key) => s => M.play(S, M.T(s, key));
const lineNo = st => st.line >= 0 ? `line ${st.line + 1}` : 'finished';
const val = v => v === undefined ? '—' : typeof v === 'string' ? `"${v}"` : M.show(v);
const R = M.ROBOT, R2 = M.ROBOT2, CL = M.CLOCK;
const goalSq = `column ${R.goal[0] + 1}, row ${R.goal[1] + 1}`;
const EVEN_IF = ['IF(n MOD 2 = 0)', '{', '  even ← true', '}', 'ELSE', '{', '  even ← false', '}'], EVEN_B = ['even ← (n MOD 2 = 0)'];
const evens = [7, 10].map(n => [n, M.run(['n ← ' + n, ...EVEN_IF]).vars.even, M.run(['n ← ' + n, ...EVEN_B]).vars.even]);
const SEARCH = ['found ← false', 'FOR EACH item IN aList', '{', '  IF(item = target)', '  {', '    found ← true', '  }', '}'];
const CONTRARY = ['PROCEDURE contrary(prog)', '{', '  IF(halts(prog, prog))', '  {', '    REPEAT UNTIL(false)', '    {', '    }', '  }', '}'];
const truth = [[true, true], [true, false], [false, true], [false, false]].map(([p, q]) => [p, q, ...['p AND q', 'p OR q', 'NOT p'].map(e => M.run([`p ← ${p}`, `q ← ${q}`, `r ← ${e}`]).vars.r)]);
const B0 = M.BOOLS, CN = M.CONDS;
const lastBin = M.BIN[M.BIN.length - 1];

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Algorithms and programming', sub: 'the exam’s pseudocode, run line by line',
    body: `
      <p class="lede">An <b>algorithm</b> is a finite set of instructions that accomplish a specific task. A program is an algorithm written in a programming language, so that a computer can carry it out.</p>
      <p>The figure runs a program in the exam’s own pseudocode. The robot (the red triangle) starts in the bottom-left square facing right, and must reach the blue goal square at ${goalSq}. <code>GoalReached()</code> is a procedure that returns <code>true</code> when the robot is on the goal, as exam questions define such procedures.</p>
      ${pre(M.MAZE.lines)}
      <p>Each time round the loop the robot moves forward if the square ahead is open, and otherwise turns left. It checks the goal ${M.MAZE_CHECKS} times, moves ${M.MAZE_MOVES} squares and turns ${M.MAZE_TURNS} times. The red line on the card is the statement running.</p>
      <p>Three things build every algorithm: <b>sequencing</b> (steps in order), <b>selection</b> (the <code>IF</code>: which steps run depends on a condition) and <b>iteration</b> (the <code>REPEAT</code>: steps run again). The same algorithm can be written in natural language, as a diagram, in pseudocode, or in a programming language.</p>
      <p>The robot’s commands are on the exam reference sheet: <code>MOVE_FORWARD()</code>, <code>ROTATE_LEFT()</code> and <code>ROTATE_RIGHT()</code> (90° in place), and <code>CAN_MOVE(direction)</code>, true if the square that way (left, right, forward or backward, from where the robot faces) is open. A robot told to move into a blocked square or off the grid stays where it is, and the program stops.</p>
      <p>This chapter is AP Computer Science Principles Big Idea 3, the largest on the exam: <b>30–35%</b> of the multiple-choice questions. The reference sheet, with every statement used here, is provided on the exam.</p>`,
    cam: cam('maze', -0.65, 0, 23), lit: 'robot', look: {}, scene: 'maze',
    fig: 'The robot, run by a loop',
  },
  {
    kicker: '3.1', title: 'Variables and assignment', sub: 'a name for a value',
    body: `
      <p class="lede">A <b>variable</b> is an abstraction inside a program that holds a value. It has storage for one value at a time, though that value can be a list holding many.</p>
      <p>The <b>assignment operator</b> ${c('←')} changes the value a variable represents. ${c('a ← expression')} evaluates the expression, then puts a copy of the result in <code>a</code>. A variable holds the value most recently assigned to it:</p>
      ${pre(M.VARS.lines.slice(0, 4), [1])}
      <p>displays ${c(M.VARS.out[0])}: line 2 copied the value 1 into <code>b</code>, and changing <code>a</code> afterward does not reach back into <code>b</code>.</p>
      <p>The rest of the program swaps <code>a</code> and <code>b</code>. It needs a third variable: ${c('a ← b')} alone would overwrite <code>a</code> before its value was saved. So <code>temp</code> keeps a copy first. The whole program displays ${out(M.VARS)}.</p>
      <p>Programming languages provide <b>types</b> of data: numbers, Booleans, strings and lists. Some values suit one type better than another: a count as a number, a yes-or-no setting as a Boolean, a ZIP code as a string (it is never added up, and may start with 0).</p>
      <p><b>Meaningful names</b>, like <code>score</code> or <code>canVote</code> rather than <code>x</code>, make code easier to read and say what each value represents.</p>`,
    cam: cam('vars', 0, 0.2, 21), lit: 'cells', look: {}, scene: 'vars',
    fig: 'Assignment copies a value',
  },
  {
    kicker: '3.2', title: 'Lists and data abstraction', sub: 'many values under one name',
    body: `
      <p class="lede">A <b>list</b> is an ordered sequence of <b>elements</b>. Each element has a unique <b>index</b>: on the exam, the first element is at index 1.</p>
      ${pre(M.LIST.lines)}
      <p>${c(M.LIST.lines[0])} creates a list of four elements; ${c('aList ← []')} would create an empty one. ${c(M.LIST.lines[1])} assigns a <b>copy</b> of the list, so changing <code>scores[1]</code> afterward leaves <code>copy</code> alone: the program displays ${out(M.LIST)}.</p>
      <p>Indices run from 1 to the length of the list. Using any other index, like <code>scores[5]</code> here, is an error: the program displays an error message and stops.</p>
      <p><b>Data abstraction</b> gives a collection of data a name, separating what it is (a list of test scores) from the concrete details of how it is stored. A program written with the list <code>scores</code> works the same whether there are four scores or four hundred: it is easier to develop and maintain than one with a separate variable for each score.</p>
      <p>A list lets many related items be treated as a single value, and its elements may be of different types. Languages call lists by different names, such as <b>array</b>.</p>
      <p>A <b>string</b> is an ordered sequence of characters, indexed the same way: in <code>"data"</code>, the character at index 1 is <code>d</code>.</p>`,
    cam: cam('list', -0.2, 0, 22), lit: 'copy', look: {}, scene: 'list',
    fig: 'A list and its copy',
  },
  {
    kicker: '3.3', title: 'Mathematical expressions', sub: 'sequencing, arithmetic, and MOD',
    body: `
      <p class="lede"><b>Sequencing</b> is carrying out each step of an algorithm in the order the statements are given. A <b>code statement</b> is a part of program code that expresses an action to be carried out.</p>
      <p>An <b>expression</b> is a value, a variable, an operator applied to values, or a call to a procedure that returns a value. Each expression is evaluated to a single value, following an order of operations the language defines.</p>
      <p>The exam’s arithmetic operators are <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> and <code>MOD</code>. Division gives the exact result: ${c(M.EXPR.lines[0].slice(8, -1))} is ${c(M.EXPR.out[0])}. <code>a MOD b</code> is the <b>remainder</b> when <code>a</code> is divided by <code>b</code> (for <code>a</code> ≥ 0 and <code>b</code> &gt; 0 integers).</p>
      <p>The figure counts ${CL.a} steps round a clock of ${CL.b} positions. It makes ${Math.floor(CL.a / CL.b)} whole laps and ${CL.a % CL.b} steps more: ${CL.a} ÷ ${CL.b} = ${M.EXPR.out[0]} laps, and the hand stops at ${M.EXPR.out[1]} = ${CL.a} MOD ${CL.b}.</p>
      ${pre(M.EXPR.lines)}
      <p>The order of operations is the one from mathematics, with <code>MOD</code> at the same level as <code>*</code> and <code>/</code>, worked left to right. So line 3 is 3 * 4 = 12, then 12 MOD 5 = 2, then 2 + 2: it displays ${c(M.EXPR.out[2])}. The parentheses in line 4 change it to 20 MOD 5, which is ${c(M.EXPR.out[3])}. The program displays ${out(M.EXPR)}.</p>
      <p>Code is read by people as well as computers: clear names, layout and parentheses make an algorithm’s steps easier to follow.</p>`,
    cam: cam('expr', 0, 0.1, 22), lit: 'clock', look: {}, scene: 'expr',
    fig: `${CL.a} steps round ${CL.b} positions`,
  },
  {
    kicker: '3.4', title: 'Strings', sub: 'concatenation and substrings',
    body: `
      <p class="lede"><b>String concatenation</b> joins two or more strings end to end to make a new string. A <b>substring</b> is part of an existing string.</p>
      <p>The exam reference sheet has no string procedures of its own, so a question that uses strings describes the ones it uses. This page uses two, defined as such a question would define them:</p>
      <ul><li><code>concat(str1, str2)</code> returns a single string: <code>str1</code> followed by <code>str2</code>.</li>
      <li><code>substring(str, start, length)</code> returns the <code>length</code> characters of <code>str</code> beginning at index <code>start</code> (the first character is at index 1).</li></ul>
      ${pre(M.STR.lines)}
      <p><code>word</code> becomes ${c(val(M.STR.vars.word))}. Its characters ${M.SUB.start} to ${M.SUB.start + M.SUB.len - 1} are the substring: the program displays ${out(M.STR)}.</p>
      <p>Concatenation keeps the order of its inputs: <code>concat(second, first)</code> would be ${c(val(M.run(['x ← concat("' + M.STR.vars.second + '", "' + M.STR.vars.first + '")']).vars.x))}. And neither procedure changes <code>first</code>, <code>second</code> or <code>word</code>: each returns a new string.</p>`,
    cam: cam('str', -0.2, 0, 22), lit: 'tiles', look: {}, scene: 'str',
    fig: 'Joined, then taken apart',
  },
  {
    kicker: '3.5', title: 'Boolean expressions', sub: 'true or false',
    body: `
      <p class="lede">A <b>Boolean</b> value is either <code>true</code> or <code>false</code>.</p>
      <p>The <b>relational operators</b> <code>=</code>, <code>≠</code>, <code>&gt;</code>, <code>&lt;</code>, <code>≥</code> and <code>≤</code> compare two variables, expressions or values, and evaluate to a Boolean: <code>a = b</code> is <code>true</code> if <code>a</code> and <code>b</code> are equal, and <code>false</code> otherwise.</p>
      <p>The <b>logical operators</b> combine Booleans. <code>NOT condition</code> is true if the condition is false. <code>condition1 AND condition2</code> is true only if both are true. <code>condition1 OR condition2</code> is true if either is, or both. Each operand is a Boolean expression or a single Boolean value.</p>
      ${tbl(['<code>p</code>', '<code>q</code>', '<code>p AND q</code>', '<code>p OR q</code>', '<code>NOT p</code>'], truth.map(r => r.map(v => `<code>${v}</code>`)))}
      <p>In a hypothetical country you must be at least 16 to drive and at least 18 to vote. The figure tests ages ${M.AGES.join(', ')}:</p>
      ${pre(M.BOOL_LINES)}
      <p>The program displays ${B0.map(b => c(b.out)).join(', ')} for them: only ${B0.filter(b => b.out === 'true').map(b => b.age).join(' and ')} can drive but not yet vote. <code>INPUT()</code> takes a value from the user.</p>`,
    cam: cam('bool', 0.2, 0.2, 23), lit: 'gates', look: {}, scene: 'bool',
    fig: 'Comparisons into a logical expression',
  },
  {
    kicker: '3.6–3.7', title: 'Conditionals', sub: 'IF, ELSE, and one inside another',
    body: `
      <p class="lede"><b>Selection</b> decides which parts of an algorithm run, from whether a condition is true or false.</p>
      <p>A <b>conditional statement</b> (an if-statement) changes the sequential flow of control. ${c('IF(condition)')} runs its block when the condition is <code>true</code>, and does nothing when it is <code>false</code>. With an <code>ELSE</code>, the first block runs when the condition is true and the second block otherwise: exactly one of the two.</p>
      <p><b>Nested conditionals</b> are conditional statements inside conditional statements. Here the second <code>IF</code> is reached only when the first condition is false:</p>
      ${pre(M.COND_LINES)}
      <p>The figure feeds in ${CN.map(x => x.temp).join(', ')}. ${CN[0].temp} is greater than 30: ${c('"' + CN[0].out + '"')}, and the <code>ELSE</code> never runs. ${CN[1].temp} fails the first test and passes the second: ${c('"' + CN[1].out + '"')}. ${CN[2].temp} fails both: ${c('"' + CN[2].out + '"')}.</p>
      <p>The order of the tests matters. Each input follows one path and displays one word; reading the conditions top to bottom, the way the computer does, gives the result.</p>`,
    cam: cam('cond', -0.4, 0.3, 23), lit: 'temp', look: {}, scene: 'cond',
    fig: 'One value, one path',
  },
  {
    kicker: '3.8', title: 'Iteration', sub: 'REPEAT n TIMES and REPEAT UNTIL',
    body: `
      <p class="lede"><b>Iteration</b> is a repeating portion of an algorithm. It repeats a set number of times, or until a condition is met.</p>
      <p>Iteration statements change the sequential flow of control by repeating a block of statements zero or more times. ${c('REPEAT n TIMES')} runs its block <code>n</code> times. ${c('REPEAT UNTIL(condition)')} runs its block again and again until the condition is <code>true</code>:</p>
      ${pre(M.ITER.lines)}
      <p>The first loop doubles <code>n</code> three times and the program displays ${c(M.ITER.out[0])}. The second keeps doubling until <code>n</code> &gt; ${M.ITER_LIMIT}: it checks the condition before each pass, runs ${M.ITER.steps.filter(s => s.line === 8).length} more passes, and displays ${c(M.ITER.out[1])}.</p>
      <p>In <code>REPEAT UNTIL</code>, the condition is checked <b>before</b> each pass. If it is true at the start, the block does not run at all. If it can never become true (here, if the loop multiplied <code>n</code> by 1), the loop never ends: an <b>infinite loop</b>.</p>`,
    cam: cam('iter', -0.4, 0, 22), lit: 'nbar', look: {}, scene: 'iter',
    fig: 'n doubling, against the stopping line',
  },
  {
    kicker: '3.9', title: 'Developing algorithms', sub: 'different ways, same task',
    body: `
      <p class="lede">Algorithms can be written in different ways and still accomplish the same task. And algorithms that look alike can give different results.</p>
      <p>The figure runs two algorithms side by side. They have the same statements, with two lines swapped. A adds before it displays, B displays before it adds: A displays ${out(M.DEV_A)}, B displays ${out(M.DEV_B)}.</p>
      <p>Some conditional statements can be written as equivalent Boolean expressions, and the other way round. Both of these set <code>even</code> to whether <code>n</code> is even:</p>
      ${pre(EVEN_IF)}
      ${pre(EVEN_B)}
      <p>(For <code>n</code> = ${evens.map(([n, a, b]) => `${n}, both give <code>${a}</code>${a === b ? '' : ' and <code>' + b + '</code>'}`).join('; for ')}.)</p>
      <p>Different algorithms can be developed to solve the same problem. A new algorithm can come from an idea, from combining existing ones, or from modifying one. Some existing algorithms worth knowing: finding the maximum or minimum of two or more numbers; computing a sum or average; deciding whether one integer is evenly divisible by another (<code>a MOD b = 0</code>); and finding a robot’s path through a maze.</p>
      <p>Building from existing correct algorithms saves development time and testing, and makes errors easier to find: the parts are already known to work.</p>`,
    cam: cam('dev', -0.3, 0.6, 22), lit: 'deva', look: {}, scene: 'dev',
    fig: 'Two lines swapped, different output',
  },
  {
    kicker: '3.10', title: 'List operations', sub: 'INSERT, APPEND, REMOVE, LENGTH',
    body: `
      <p class="lede">The exam reference sheet gives a small set of list operations. INSERT and REMOVE shift the elements after them, so the indices always run 1, 2, 3 … with no gaps.</p>
      ${tbl(['operation', 'what it does'], [
        [c('aList[i]'), 'the element at index <code>i</code>'],
        [c('x ← aList[i]'), 'assigns the element at index <code>i</code> to <code>x</code>'],
        [c('aList[i] ← x'), 'assigns <code>x</code> to the element at index <code>i</code>'],
        [c('INSERT(aList, i, value)'), 'shifts elements at indices ≥ <code>i</code> right, puts <code>value</code> at <code>i</code>; length + 1'],
        [c('APPEND(aList, value)'), 'puts <code>value</code> at the end; length + 1'],
        [c('REMOVE(aList, i)'), 'removes the element at <code>i</code>, shifts later elements left; length − 1'],
        [c('LENGTH(aList)'), 'the number of elements now in the list'],
      ])}
      ${pre(M.OPS.lines)}
      <p>After line 2 the list is ${c(val(M.OPS.steps[2].vars.pets))}, after line 3 ${c(val(M.OPS.steps[3].vars.pets))}, after line 4 ${c(val(M.OPS.steps[4].vars.pets))}. The program displays ${out(M.OPS)}: <code>"bird"</code> moved from index 2 to index 1 when <code>"cat"</code> was removed.</p>
      <p>Each language implements list procedures by its own syntax rules; on the exam, they are these.</p>`,
    cam: cam('ops', -0.2, 0.1, 22), lit: 'pets', look: {}, scene: 'ops',
    fig: 'Elements shifting along the list',
  },
  {
    kicker: '3.10', title: 'Traversing a list', sub: 'FOR EACH, and linear search',
    body: `
      <p class="lede">A <b>traversal</b> accesses the elements of a list in turn. A <b>complete traversal</b> accesses every element; a <b>partial traversal</b> only some of them.</p>
      <p>${c('FOR EACH item IN aList')} assigns each element of the list to <code>item</code> in order, first to last, and runs its block once for each. This one finds the largest value:</p>
      ${pre(M.MAX.lines)}
      <p>The figure’s pointer is <code>n</code>; <code>max</code> (blue) keeps the largest so far, and is replaced only when <code>n</code> is bigger. The program displays ${out(M.MAX)}. The same pattern finds a minimum (with <code>&lt;</code>), or a sum (adding each <code>n</code> to a total), and an average (the sum divided by <code>LENGTH</code>).</p>
      <p><b>Linear search</b> (sequential search) checks each element in order until it finds the value it wants or has checked them all. This one is written as a complete traversal, so it checks them all either way:</p>
      ${pre(SEARCH)}
      <p>Any iteration statement can traverse a list: <code>REPEAT</code> with an index that counts from 1 to <code>LENGTH(aList)</code> works too, and can stop part way.</p>`,
    cam: cam('max', -0.6, 0.1, 22), lit: 'pointer', look: {}, scene: 'max',
    fig: 'Every element visited, the largest kept',
  },
  {
    kicker: '3.11', title: 'Binary search', sub: 'halve, and halve again',
    body: `
      <p class="lede"><b>Binary search</b> starts at the middle of a <b>sorted</b> data set and eliminates half of it, then repeats on the half that is left, until it finds the value or has eliminated everything.</p>
      <p>The figure searches ${M.SORTED.length} sorted numbers for ${M.TARGET}. ${M.BIN.map((b, i) => `Check ${i + 1}: the middle of what is left is ${b.v}${b.v === M.TARGET ? ', found' : b.v < M.TARGET ? `, too small, so everything up to it goes` : `, too big, so it and everything after go`}`).join('. ')}. ${M.BIN.length} checks; a linear search, from the start, would have taken ${M.LINEAR}.</p>
      <p>It only works because the data are <b>sorted</b>: knowing the middle value is too small tells you the whole left half is too small. On unsorted data, binary search cannot be used.</p>
      <p>Each check halves what is left, so doubling the data adds only one check. The most checks a search can need:</p>
      ${tbl(['sorted elements', 'most checks, binary search', 'most checks, linear search'], M.BIN_TABLE.map(r => [r.n.toLocaleString('en-US'), r.checks, r.n.toLocaleString('en-US')]))}
      <p>So binary search is often far more efficient than linear search on sorted data. (How a particular program implements it is outside the course; the idea, the requirement, and counting the checks are in it.)</p>`,
    cam: cam('bin', 0, 0.4, 22), lit: 'middle', look: {}, scene: 'bin',
    fig: `Looking for ${M.TARGET}`,
  },
  {
    kicker: '3.12', title: 'Calling procedures', sub: 'arguments in, a value back',
    body: `
      <p class="lede">A <b>procedure</b> is a named group of programming instructions that may have parameters and return values. Languages call them methods or functions too.</p>
      <p><b>Parameters</b> are a procedure’s input variables. <b>Arguments</b> are the values given to them when it is called: in ${c('rectArea(3, 4)')}, 3 is assigned to <code>w</code> and 4 to <code>h</code>.</p>
      ${pre(M.CALL.lines)}
      <p>A call <b>interrupts</b> the sequence: the program runs the procedure’s statements, then control returns to the point right after the call. ${c('RETURN(expression)')} sends control back at once, with the expression’s value; ${c('result ← procName(arg1, arg2)')} assigns that value. Here <code>a</code> becomes ${val(M.CALL.vars.a)}, <code>b</code> becomes ${val(M.CALL.vars.b)}, and the program displays ${out(M.CALL)}.</p>
      <p>A procedure may take zero or more arguments. The reference sheet also provides two: ${c('DISPLAY(expression)')} shows the value followed by a space, and ${c('INPUT()')} accepts a value from the user and returns it.</p>`,
    cam: cam('call', -0.5, 0.1, 22), lit: 'procbox', look: {}, scene: 'call',
    fig: 'Into the procedure and back',
  },
  {
    kicker: '3.13', title: 'Developing procedures', sub: 'procedural abstraction',
    body: `
      <p class="lede"><b>Procedural abstraction</b> gives a process a name, so it can be used knowing only what it does, not how it does it.</p>
      ${pre(M.MOVEN.lines)}
      <p>${c('moveN(n)')} moves the robot <code>n</code> squares forward. With a <b>parameter</b>, one procedure serves every distance: the same code moves the robot 3 squares, then 2. Without it, the program would repeat the loop each time, with only the count changed. A procedural abstraction extracts the shared features of such code to generalize it, and reuse instead of duplication helps manage complexity. The robot ends at column ${M.MOVEN.robot.x + 1}, row ${M.MOVEN.robot.y + 1}, facing ${M.DIRNAME[M.MOVEN.robot.dir]}.</p>
      <p>A large problem can be solved by solving smaller subproblems, each with its own procedure. Dividing a program into separate subprograms is called <b>modularity</b>, and well-named procedures make code easier to read.</p>
      <p>Because callers rely only on what a procedure does, its insides can be changed (made faster, more efficient, or to use less storage) without telling anyone who uses it, as long as what it does stays the same.</p>
      <p>A procedure is defined with ${c('PROCEDURE procName(parameter1, parameter2, …)')} and a block; with ${c('RETURN(expression)')} inside, it returns a value. <code>RETURN</code> may appear anywhere in the procedure, and returns at once.</p>`,
    cam: cam('proc', -0.5, 0, 23), lit: 'robot2', look: {}, scene: 'proc',
    fig: 'One procedure, two distances',
  },
  {
    kicker: '3.14', title: 'Libraries and APIs', sub: 'code that is already written',
    body: `
      <p class="lede">A <b>software library</b> contains procedures that can be used in creating new programs. Libraries make complex programs simpler to write.</p>
      <p>Existing code can come from inside a project (code written before) or from outside it (a library someone else wrote). An <b>application program interface (API)</b> is the specification of how a library’s procedures behave and can be used: their names, what they take, and what they return. Its <b>documentation</b> is how a programmer learns that behavior.</p>
      <p>In the figure, a hypothetical library documents three procedures:</p>
      ${tbl(['procedure', 'documentation'], M.API.map(a => [c(a.name), a.doc]))}
      ${pre(M.LIB_PROG)}
      <p>The program never sees their code, only the documentation, and displays ${out(M.LIB)}. When it calls one, control runs inside the library (the book lifts) and returns with a value.</p>
      <p>Choosing the right library procedure (one whose documented behavior fits the task) saves writing, and testing, the code yourself.</p>`,
    cam: cam('lib', 0, 0.1, 22), lit: 'shelf', look: {}, scene: 'lib',
    fig: 'A program and its library',
  },
  {
    kicker: '3.15–3.16', title: 'Random values and simulations', sub: 'RANDOM, and models of the world',
    body: `
      <p class="lede">${c('RANDOM(a, b)')} returns a random integer from <code>a</code> to <code>b</code>, including both, each equally likely: <code>RANDOM(1, 3)</code> could return 1, 2 or 3. So each run of a program that uses it may give a different result.</p>
      ${pre(M.DICE.lines)}
      <p>The figure rolls a die ${M.ROLLS} times and counts each result. One run gave ${M.DICE_COUNTS.map((n, i) => `${n} ${i + 1}s`).join(', ')}: near ${M.ROLLS / 6} each, but not exactly, and a second run would differ.</p>
      <p>A <b>simulation</b> is an abstraction of a more complex object or phenomenon, made for a specific purpose. It represents the changing state of the phenomenon with varying sets of values, and random number generators can model the variability of the real world.</p>
      <p>Building one means removing details and simplifying: a simulated die never chips, lands on its edge or rolls off the table. Those choices of what to include or leave out can give a simulation <b>bias</b>.</p>
      <p>Simulations mimic real events to draw inferences, without the real world’s constraints. They are most useful when a real experiment is impractical: too big, too small, too fast, too slow, too expensive or too dangerous. They help form and refine hypotheses about the thing they model.</p>`,
    cam: cam('dice', -0.3, 0.1, 22), lit: 'counts', look: {}, scene: 'dice',
    fig: `${M.ROLLS} rolls of RANDOM(1, 6)`,
  },
  {
    kicker: '3.17', title: 'Algorithmic efficiency', sub: 'reasonable and unreasonable time',
    body: `
      <p class="lede">A <b>problem</b> is a general description of a task; an <b>instance</b> adds specific input. Sorting is a problem; sorting the list (2, 3, 1, 7) is an instance.</p>
      <p>A <b>decision problem</b> has a yes-or-no answer (is there a path from A to B?). An <b>optimization problem</b> asks for the best of many solutions (what is the shortest path from A to B?).</p>
      <p><b>Efficiency</b> estimates the computational resources an algorithm uses, as a function of the size of its input. Informally, count how many times a statement or group of statements runs. Different correct algorithms for the same problem can have different efficiencies, as linear and binary search do.</p>
      ${tbl(['input size <i>n</i>', ...M.GROW.map(g => `${g.name}: ${g.tex} steps`)], M.GROW_TABLE.map(r => [r.n, ...r.v.map(v => v.toLocaleString('en-US'))]))}
      <p>Algorithms whose step counts grow like a polynomial (constant, <i>n</i>, <i>n</i><sup>2</sup>, <i>n</i><sup>3</sup> …) run in a <b>reasonable</b> amount of time. Exponential (2<sup><i>n</i></sup>) or factorial growth is <b>unreasonable</b>: each item added doubles the work, or worse.</p>
      <p>Some problems cannot be solved in a reasonable amount of time, because no efficient algorithm for them is known. Finding the shortest route through many cities, visiting each once, is one: checking every route takes unreasonably long. Then an approximate solution is sought, using a <b>heuristic</b>: an approach that gives a solution not guaranteed to be optimal, used when finding the optimal one is impractical.</p>`,
    cam: cam('eff', 0, -0.4, 23), lit: 'grow2', look: {}, scene: 'eff',
    fig: 'Steps against input size',
  },
  {
    kicker: '3.18', title: 'Undecidable problems', sub: 'what no algorithm can answer',
    body: `
      <p class="lede">A <b>decidable problem</b> is a decision problem for which an algorithm can give a correct answer for every input: “is the number even?” is one (<code>n MOD 2 = 0</code>).</p>
      <p>An <b>undecidable problem</b> is one for which no algorithm can be built that always gives a correct yes-or-no answer. Some of its instances may be solvable by an algorithm, but no algorithm solves them all.</p>
      <p>The best-known is the <b>halting problem</b>: given any program and its input, will the program finish, or run forever? For many instances the answer is easy: ${c(M.HALT[0].name)} halts, and ${c('REPEAT UNTIL(false)')} with nothing that can change it never does.</p>
      <p>But suppose some procedure <code>halts(prog, input)</code> always answered correctly. Then this procedure could be written:</p>
      ${pre(CONTRARY)}
      <p>Give <code>contrary</code> itself. If <code>halts</code> says it halts, it loops forever; if <code>halts</code> says it runs forever, it stops at once. Either answer is wrong, so no such <code>halts</code> can exist. The figure’s decider manages the first three programs and cannot answer the fourth.</p>
      <p>(Telling whether a given problem is undecidable is outside the course; knowing that such problems exist is in it.)</p>`,
    cam: cam('halt', 0, 0.3, 21), lit: 'decider', look: {}, scene: 'halt',
    fig: 'A decider that cannot exist',
  },
];

// the breakdowns: one per assembly; facts read the moment shown
const lineFacts = (S, key) => s => { const st = at(S, key)(s); return [['running', lineNo(st)], ['output so far', st.b.out.join(' ') || '—']]; };
export const PLATES = {
  mazecode: { text: 'The program: a REPEAT UNTIL loop around an IF/ELSE. Sequencing, selection and iteration in eleven lines.', facts: s => { const st = at(M.MAZE, 'maze')(s); return [['running', lineNo(st)], ['goal checks', M.MAZE_CHECKS], ['moves', M.MAZE_MOVES], ['left turns', M.MAZE_TURNS]]; } },
  grid: { text: `A ${R.w} × ${R.h} grid: open squares, blocked squares (gray) the robot may not enter, and the goal (blue).`, facts: () => [['size', `${R.w} × ${R.h}`], ['blocked', R.blocked.length], ['goal', goalSq]] },
  robot: { text: 'The robot: it faces the way its point does, moves one square forward, or turns 90° in place.', facts: s => { const r = at(M.MAZE, 'maze')(s).a.robot; return [['square', `column ${r.x + 1}, row ${r.y + 1}`], ['facing', M.DIRNAME[r.dir]]]; } },
  varscode: { text: 'Nine statements, run in order: the CED’s own example, then a swap through temp.', facts: lineFacts(M.VARS, 'vars') },
  cells: { text: 'Each variable holds one value at a time: the one most recently assigned. Assignment copies a value in.', facts: s => { const v = at(M.VARS, 'vars')(s).b.vars; return M.VAR_NAMES.map(n => [n, val(v[n])]); } },
  varsout: { text: 'DISPLAY shows a value followed by a space.', facts: () => [['final output', M.VARS.text]] },
  listcode: { text: 'A list, a copy of it, one element changed, then three values displayed.', facts: lineFacts(M.LIST, 'list') },
  scores: { text: 'The list scores: four elements at indices 1 to 4.', facts: s => [['scores', val(at(M.LIST, 'list')(s).b.vars.scores)], ['LENGTH', M.LIST.vars.scores.length]] },
  copy: { text: 'copy ← scores assigned a copy, so changing scores[1] did not change it.', facts: () => [['copy', val(M.LIST.vars.copy)], ['scores', val(M.LIST.vars.scores)]] },
  listout: { text: 'What the three DISPLAY statements showed.', facts: () => [['output', M.LIST.text]] },
  exprcode: { text: 'Four expressions, each displayed. MOD has the same precedence as * and /.', facts: () => M.EXPR.lines.map((l, i) => [l.slice(8, -1), M.EXPR.out[i]]) },
  clock: { text: `A clock of ${CL.b} positions, 0 to ${CL.b - 1}. Counting ${CL.a} steps from 0 leaves the hand at ${CL.a} MOD ${CL.b}.`, facts: s => { const k = Math.floor(M.clockAt(M.U(s, 'expr')).ticks); return [['steps', k], ['whole laps', Math.floor(k / CL.b)], ['position', k % CL.b]]; } },
  hand: { text: 'The hand: one position per step, back to 0 after each lap.', facts: () => [[`${CL.a} / ${CL.b}`, M.EXPR.out[0]], [`${CL.a} MOD ${CL.b}`, M.EXPR.out[1]]] },
  strcode: { text: 'Two strings joined by concat, and four characters taken out by substring.', facts: lineFacts(M.STR, 'str') },
  tiles: { text: 'A string is an ordered sequence of characters, indexed from 1.', facts: () => [['first', val(M.STR.vars.first)], ['second', val(M.STR.vars.second)], ['word', val(M.STR.vars.word)], ['part', val(M.STR.vars.part)]] },
  strout: { text: 'What DISPLAY showed.', facts: () => [['output', M.STR.text]] },
  boolcode: { text: 'Two relational expressions, each a Boolean, combined with NOT and AND.', facts: s => { const b = M.boolAt(M.U(s, 'bool')); return [['age', b.age], ['canDrive', `${b.drive}`], ['canVote', `${b.vote}`]]; } },
  gates: { text: 'The expression as gates: each comparison gives true or false; NOT flips one; AND needs both.', facts: s => { const b = M.boolAt(M.U(s, 'bool')); return [['age ≥ 16', `${b.drive}`], ['age ≥ 18', `${b.vote}`], ['NOT canVote', `${!b.vote}`], ['result', b.out]]; } },
  lamp: { text: 'Lit when the whole expression is true.', facts: () => B0.map(b => [`age ${b.age}`, b.out]) },
  condcode: { text: 'An IF/ELSE with a second IF/ELSE nested in its ELSE.', facts: s => { const k = M.condAt(M.U(s, 'cond')); return [['input', k.temp], ['running', k.line >= 0 ? `line ${k.line + 1}` : 'finished'], ['displays', `"${k.out}"`]]; } },
  flow: { text: 'The same program as a flowchart: each diamond a condition, each box a result.', facts: () => CN.map(x => [`temp ${x.temp}`, `"${x.out}"`]) },
  temp: { text: 'The input value, following the one path its conditions choose.', facts: s => { const k = M.condAt(M.U(s, 'cond')); return [['temp', k.temp], ['temp > 30', `${k.temp > 30}`], ['temp > 15', `${k.temp > 15}`]]; } },
  condout: { text: 'Exactly one of the three DISPLAY statements runs.', facts: s => [['output', `"${M.condAt(M.U(s, 'cond')).out}"`]] },
  itercode: { text: 'A loop that runs three times, then one that runs until its condition is true.', facts: lineFacts(M.ITER, 'iter') },
  nbar: { text: 'The variable n, as a column: it doubles on every pass.', facts: s => [['n', val(at(M.ITER, 'iter')(s).b.vars.n)]] },
  limit: { text: `The stopping condition: the second loop ends once n > ${M.ITER_LIMIT}, checked before each pass.`, facts: () => [['passes of the second loop', M.ITER.steps.filter(s => s.line === 8).length]] },
  iterout: { text: 'n after each loop.', facts: () => [['output', M.ITER.text]] },
  deva: { text: 'Algorithm A adds 2 to x, then displays it.', facts: () => [['output', M.DEV_A.text]] },
  devb: { text: 'Algorithm B displays x, then adds 2. Same statements, different order.', facts: () => [['output', M.DEV_B.text]] },
  xa: { text: 'x in algorithm A.', facts: s => [['x', val(at(M.DEV_A, 'dev')(s).b.vars.x)]] },
  xb: { text: 'x in algorithm B.', facts: s => [['x', val(at(M.DEV_B, 'dev')(s).b.vars.x)]] },
  outa: { text: 'A’s output.', facts: () => [['output', M.DEV_A.text]] },
  outb: { text: 'B’s output.', facts: () => [['output', M.DEV_B.text]] },
  opscode: { text: 'A list built, changed by INSERT, APPEND and REMOVE, then read.', facts: lineFacts(M.OPS, 'ops') },
  pets: { text: 'The elements shift so the indices always run 1 to LENGTH(pets).', facts: s => { const p = at(M.OPS, 'ops')(s).b.vars.pets; return [['pets', val(p)], ['LENGTH', p ? p.length : '—']]; } },
  opsout: { text: 'What DISPLAY showed.', facts: () => [['output', M.OPS.text]] },
  maxcode: { text: 'A complete traversal: every element compared with the largest so far.', facts: lineFacts(M.MAX, 'max') },
  nums: { text: 'The list being traversed, first element to last.', facts: () => [['nums', val(M.MAX.vars.nums)]] },
  maxcells: { text: 'n takes each element in turn; max keeps the largest seen.', facts: s => { const v = at(M.MAX, 'max')(s).b.vars; return [['n', val(v.n)], ['max', val(v.max)]]; } },
  pointer: { text: 'FOR EACH n IN nums: the element n holds now.', facts: s => [['n', val(at(M.MAX, 'max')(s).b.vars.n)]] },
  maxout: { text: 'The largest value.', facts: () => [['output', M.MAX.text]] },
  sorted: { text: 'Binary search needs the data sorted: then one comparison rules out half.', facts: () => [['elements', M.SORTED.length], ['target', M.TARGET], ['found at index', lastBin.mid]] },
  middle: { text: 'The middle of what is left, compared with the target.', facts: s => { const b = M.binAt(M.U(s, 'bin')); return [['check', b.k + 1], ['middle index', b.mid], ['value', b.v]]; } },
  inplay: { text: 'The part of the list that could still hold the target.', facts: s => { const b = M.binAt(M.U(s, 'bin')); return [['indices', `${b.lo} to ${b.hi}`], ['elements left', b.hi - b.lo + 1]]; } },
  callcode: { text: 'A procedure defined once and called twice; each call’s value assigned to a variable.', facts: lineFacts(M.CALL, 'call') },
  procbox: { text: 'Inside the procedure: parameters w and h hold the arguments; RETURN sends result back.', facts: s => { const v = at(M.CALL, 'call')(s).a; return v.depth ? [['w', val(v.vars.w)], ['h', val(v.vars.h)], ['result', val(v.vars.result)]] : [['called', 'not now']]; } },
  callout: { text: 'a + b.', facts: () => [['a', val(M.CALL.vars.a)], ['b', val(M.CALL.vars.b)], ['output', M.CALL.text]] },
  proccode: { text: 'moveN(n): REPEAT n TIMES MOVE_FORWARD(). Called with 3, then with 2.', facts: s => { const st = at(M.MOVEN, 'proc')(s); return [['running', lineNo(st)], ['n', st.a.depth ? val(st.a.vars.n) : '—']]; } },
  grid2: { text: `A ${R2.w} × ${R2.h} grid; blocked squares in gray.`, facts: () => [['start', `column ${R2.x + 1}, row ${R2.y + 1}, facing ${M.DIRNAME[R2.dir]}`]] },
  robot2: { text: 'The robot, moved by two calls of the same procedure.', facts: s => { const r = at(M.MOVEN, 'proc')(s).a.robot; return [['square', `column ${r.x + 1}, row ${r.y + 1}`], ['facing', M.DIRNAME[r.dir]]]; } },
  libcode: { text: 'The program: one list, two library calls.', facts: () => [['output', M.LIB.text]] },
  temps: { text: 'The list passed to each library procedure as its argument.', facts: () => [['temps', val(M.LIB.vars.temps)]] },
  shelf: { text: 'The library: procedures known by their API (names, inputs, what they return), their code out of sight.', facts: () => M.API.map(a => [a.name, a.doc]) },
  libout: { text: 'The values the library returned, displayed.', facts: () => [['output', M.LIB.text]] },
  dicecode: { text: `A list of six counts, and ${M.ROLLS} rolls, each adding 1 to its count.`, facts: s => [['rolls so far', at(M.DICE, 'dice')(s).b.out.length || M.DICE.steps.slice(0, at(M.DICE, 'dice')(s).k + 1).filter(x => x.line === 3).length]] },
  die: { text: 'RANDOM(1, 6): an integer from 1 to 6, each equally likely.', facts: s => [['this roll', val(at(M.DICE, 'dice')(s).b.vars.roll)]] },
  counts: { text: 'counts[k] is how many times k came up.', facts: s => { const v = at(M.DICE, 'dice')(s).b.vars.counts || []; return v.map((n, i) => [`${i + 1}`, n]); } },
  expect: { text: `In the long run each number comes up about ${M.ROLLS} ÷ 6 times in ${M.ROLLS} rolls; any one run varies.`, facts: () => [['expected each', M.ROLLS / 6]] },
  grow0: { text: 'Checking each item once: steps grow in proportion to n. Polynomial: reasonable.', facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[0]]) },
  grow1: { text: 'Comparing each item with each item: n² steps. Polynomial: reasonable.', facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[1].toLocaleString('en-US')]) },
  grow2: { text: 'Trying every subset: 2ⁿ steps, doubling with each item added. Exponential: unreasonable.', facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[2].toLocaleString('en-US')]) },
  decider: { text: 'A procedure that would answer “does this program halt on this input?” for every program. None can exist.', facts: s => { const h = M.haltAt(M.U(s, 'halt')); return [['program', h.name], ['answer', h.halts === null ? 'none is correct' : h.halts ? 'halts' : 'runs forever']]; } },
  belt: { text: 'Instances of the halting problem: some decidable on their own, but no one algorithm decides them all.', facts: () => M.HALT.map(h => [h.name, h.halts === null ? 'no correct answer' : h.halts ? 'halts' : 'runs forever']) },
};
