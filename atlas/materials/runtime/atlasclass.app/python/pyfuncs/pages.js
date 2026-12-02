// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { pre, outPre, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = -0.5, dy = 0.4, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
const maxDepth = t => Math.max(...t.steps.map(s => s.frames.length));
const [aA, aB] = outLines(T.area)[0].split(' ');
const [scCount, scResult] = outLines(T.scope)[0].split(' ');
const limit = outLines(T.deep)[0];
// what each call of a function returned, in order, read off the trace
const returns = (t, fn) => t.steps.filter(s => s.frames.at(-1)?.fn === fn && s.frames.at(-1).ret).map(s => s.frames.at(-1).ret.v);
const [sq3, sq4] = returns(T.stack, 'square');

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Functions', sub: 'calls, frames and recursion',
    body: `
      <p class="lede">A <b>function</b> is a named block of code that runs when it is <b>called</b>. It takes values in through its <b>parameters</b> and gives one back with <code>return</code>.</p>
      ${pre(T.area.code)}
      ${outPre(T.area)}
      <p><code>def</code> doesn’t run the body. It makes a function object and binds the name <code>area</code> to it, as <code>=</code> would: the figure’s first step draws that arrow.</p>
      <p>A <b>call</b>, <code>area(3, 4)</code>, makes a new <b>frame</b> for the call, binds the parameters <code>w</code> and <code>h</code> to the arguments 3 and 4, and runs the body in it. <code>return w * h</code> ends the call; its value, 12, takes the place of the call, so <code>a</code> becomes ${aA}. The frame is then gone. The second call gets a fresh frame of its own, with <code>w</code> bound to <code>a</code>’s value, and gives ${aB}.</p>
      <p>Functions let a program be written, tested and read in small pieces, and let a piece be used again without copying it: <b>decomposition</b>. A good function does one thing, and its name says what.</p>`,
    cam: cam('area'), lit: 'areaF', look: {}, scene: 'area',
    fig: 'A call gets a frame',
  },
  {
    kicker: '3.1', title: 'Parameters and arguments', sub: 'by position, by keyword, and defaults',
    body: `
      <p class="lede"><b>Parameters</b> are the names in a function’s definition; <b>arguments</b> are the values a call passes in. Each call binds the parameters to its arguments, in a frame of its own.</p>
      ${pre(T.greet.code)}
      ${outPre(T.greet)}
      <p>Arguments match parameters <b>by position</b>, first to first. A parameter with a <b>default value</b> (<code>greeting="Hello"</code>) may be left out: the first call passes one argument, and <code>greeting</code> is <code>"Hello"</code>. A <b>keyword argument</b> names its parameter, so the order no longer matters: the third call passes <code>greeting</code> first.</p>
      <p>Parameters with defaults come after those without. A call must give every parameter that has no default:</p>
      ${pre(T.missing.code)}
      ${outPre(T.missing)}
      <p>A default is computed once, when <code>def</code> runs, not on each call. For a number or a string that never matters; a default list, though, would be one list shared by every call, so write <code>items=None</code> and make the list inside.</p>`,
    cam: cam('greet'), lit: 'greetF', look: {}, scene: 'greet',
    fig: 'Three calls, three frames',
  },
  {
    kicker: '3.2', title: 'return and print', sub: 'giving a value back is not showing it',
    body: `
      <p class="lede"><code>print</code> shows a value on the console. <code>return</code> hands a value back to the code that called the function. They are easy to confuse, because in the shell both make a value appear.</p>
      ${pre(T.ret.code)}
      ${outPre(T.ret)}
      <p><code>show(5)</code> prints 10, but returns nothing, and a function that ends without <code>return</code> returns <code>None</code>. So <code>a</code> is ${val(T.ret, 'a')}, which the last line prints. <code>double(5)</code> prints nothing and returns 10, so <code>b</code> is ${val(T.ret, 'b')}, a value the program can go on to use.</p>
      <p>Prefer functions that return their results: a returned value can be printed, stored, compared or passed to another function; a printed one can only be read. <code>return</code> also ends the call at once, even from inside a loop, so a function can return as soon as it knows the answer.</p>`,
    cam: cam('ret'), lit: 'retF', look: {}, scene: 'ret',
    fig: 'print, or return',
  },
  {
    kicker: '3.3', title: 'Local and global names', sub: 'each call has its own',
    body: `
      <p class="lede">A name assigned inside a function is <b>local</b>: it lives in that call’s frame and is gone when the call returns. Names assigned outside every function are <b>global</b>.</p>
      ${pre(T.scope.code)}
      ${outPre(T.scope)}
      <p>The figure shows two <code>count</code>s. Assigning <code>count = 99</code> inside <code>bump</code> makes a new local name in <code>bump</code>’s frame; the global <code>count</code> is untouched, so the program prints ${scCount} and ${scResult}.</p>
      <p>To find a name, Python looks in the local frame, then in any enclosing function’s, then the global names, then the built-ins such as <code>print</code> and <code>len</code> (the “LEGB” rule). So a function can <i>read</i> a global it never assigns. But if a function assigns a name anywhere in its body, that name is local everywhere in it:</p>
      ${pre(T.noglobal.code)}
      ${outPre(T.noglobal)}
      ${pre(T.glob.code)}
      ${outPre(T.glob)}
      <p><code>global total</code> declares that <code>total</code> means the global name. It works, but a function that changes globals is harder to test and reuse than one that takes arguments and returns a result; use it sparingly.</p>`,
    cam: cam('scope'), lit: 'scopeF', look: {}, scene: 'scope',
    fig: 'Two names called count',
  },
  {
    kicker: '3.4', title: 'Passing objects', sub: 'a parameter refers to the caller’s object',
    body: `
      <p class="lede">Calling a function binds each parameter to the <i>same object</i> the argument refers to. Nothing is copied. So a function can change an object it is given, if the object can change.</p>
      ${pre(T.mutate.code)}
      ${outPre(T.mutate)}
      <p>A <b>list</b> (Chapter 4) is an object that can change. In <code>add_item</code>, <code>items</code> and <code>nums</code> refer to one list, and <code>items.append(4)</code> changes it: the caller sees the 4.</p>
      <p><code>replace</code> is different: <code>items = [0]</code> makes a new list and rebinds the local name <code>items</code> to it. The caller’s list is untouched, and the new one is gone when the call returns. The figure shows both arrows from the call’s frame.</p>
      <p>This is how Python passes every argument (“by object reference”). For ints, floats, strings and tuples, which can’t be changed, it looks like passing a copy. For lists, dicts and objects of your own classes, a function’s changes show outside it, which is useful, and a source of bugs when it isn’t intended.</p>`,
    cam: cam('mutate'), lit: 'mutateR', look: {}, scene: 'mutate',
    fig: 'Change it, or rebind the name',
  },
  {
    kicker: '3.5', title: 'The call stack', sub: 'functions calling functions',
    body: `
      <p class="lede">A function can call another. The caller waits, its frame kept, until the call it made returns. The frames waiting this way form the <b>call stack</b>.</p>
      ${pre(T.stack.code)}
      ${outPre(T.stack)}
      <p>The figure shows the stack growing and shrinking. <code>print(sum_sq(3, 4))</code> calls <code>sum_sq</code>, whose frame holds <code>a</code> and <code>b</code>. It calls <code>square(3)</code>: a third frame, on top, which returns ${sq3} and is gone. Then <code>square(4)</code> gets a fresh frame and returns ${sq4}. <code>sum_sq</code> adds them and returns ${outLines(T.stack)[0]}.</p>
      <p>At its deepest, ${maxDepth(T.stack)} frames are on the stack: the global frame, <code>sum_sq</code> and <code>square</code>. Only the top frame is running. A traceback (page 1.1) is this stack printed, from the global frame down to the call where the error happened.</p>`,
    cam: cam('stack'), lit: 'stackF', look: {}, scene: 'stack',
    fig: 'Frames on the stack',
  },
  {
    kicker: '3.6', title: 'Recursion', sub: 'a function that calls itself',
    body: `
      <p class="lede">A <b>recursive</b> function calls itself on a smaller version of its problem. It needs a <b>base case</b>, small enough to answer directly, so the calls stop.</p>
      ${pre(T.fact.code)}
      ${outPre(T.fact)}
      <p><i>n</i>! (<i>n</i> factorial) is 1 × 2 × … × <i>n</i>, and <i>n</i>! = <i>n</i> × (<i>n</i> − 1)!. The figure runs <code>fact(3)</code>. It can’t answer yet: it needs <code>fact(2)</code>, which needs <code>fact(1)</code>, the base case, which returns 1. Each waiting call has its own frame with its own <code>n</code>: ${maxDepth(T.fact) - 1} frames of <code>fact</code> are on the stack at once.</p>
      <p>Then the returns unwind: <code>fact(1)</code> gives ${returns(T.fact, 'fact')[0]}, <code>fact(2)</code> gives 2 × 1 = ${returns(T.fact, 'fact')[1]}, and <code>fact(3)</code> gives 3 × 2 = ${outLines(T.fact)[0]}.</p>
      ${pre(T.deep.code)}
      ${outPre(T.deep)}
      <p>Without a base case the calls never stop. Python allows ${limit} frames on the stack by default (<code>sys.getrecursionlimit()</code>), then raises a <code>${T.deep.err.type}</code>. Every recursive function can also be written with a loop; recursion is clearest when the problem is itself made of smaller copies of the problem (sorting halves of a list, Chapter 7).</p>`,
    cam: cam('fact', -0.5, 0.2), lit: 'factF', look: {}, scene: 'fact',
    fig: 'fact(3), three frames deep',
  },
  {
    kicker: '3.7', title: 'Functions as values', sub: 'and testing them',
    body: `
      <p class="lede">A function is an object like any other: a name refers to it, and it can be passed to another function, stored, or returned. Without parentheses, <code>inc</code> is the function; with them, <code>inc(5)</code> calls it.</p>
      ${pre(T.higher.code)}
      ${outPre(T.higher)}
      <p><code>apply_twice</code> takes a function <code>f</code> and calls it twice: with <code>inc</code> it adds 2, giving ${outLines(T.higher)[0]}; with the built-in <code>abs</code>, it gives ${outLines(T.higher)[1]}. The figure shows <code>f</code> referring to the same function object as <code>inc</code>.</p>
      <p>The string just under the <code>def</code> line is a <b>docstring</b>: it documents what the function does, and <code>help(apply_twice)</code> shows it.</p>
      <p><code>assert</code> checks a condition and raises an <code>AssertionError</code> if it is false. A few asserts on inputs whose answers are known are the simplest <b>tests</b>; the last line passes silently. A wrong function fails loudly:</p>
      ${pre(T.failing.code)}
      ${outPre(T.failing)}
      <p>Test the ordinary cases and the edges: zero, empty, one item, negative numbers.</p>`,
    cam: cam('higher'), lit: 'higherR', look: {}, scene: 'higher',
    fig: 'A function passed as an argument',
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});
