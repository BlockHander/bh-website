// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { pre, outPre, outLines, memPlates } from '../run.js';

const cam = (scene, dx = -0.2, dy = 0.6, dist = 30, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const [aBal, bBal] = outLines(T.account)[0].split(' ');
const [ptStr, ptEq, ptIs] = outLines(T.point)[0].match(/^(\(.*\)) (\w+) (\w+)$/).slice(1);
const [dA, dB, dC] = outLines(T.dogs)[0].split(' ');
const [ty0, ty1, ty2, ln] = outLines(T.objects)[0].split(' ');
const fin = outLines(T.finally), mro = outLines(T.mro)[0].split(' ');

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Classes and exceptions', sub: 'making your own types',
    body: `
      <p class="lede">A <b>class</b> defines a new type of object: what data each one holds and what it can do. Each object made from it is an <b>instance</b>, with its own <b>attributes</b>.</p>
      ${pre(T.account.code)}
      ${outPre(T.account)}
      <p><code>Account("Ada")</code> makes a new, empty Account object and calls its <code>__init__</code> method on it, with <code>self</code> referring to the new object and <code>owner</code> to "Ada". <code>self.owner = owner</code> stores an attribute on that object. The figure draws each object as a board of its attributes.</p>
      <p><code>a</code> and <code>b</code> are separate objects of one class, so <code>a.deposit(50)</code> changes only <code>a</code>’s balance: the program prints ${aBal} and ${bBal}.</p>
      <p>A class bundles data with the functions that work on it (its <b>methods</b>), so code using an Account calls <code>deposit</code> and needn’t know how the balance is stored. That is <b>encapsulation</b>, the start of <b>object-oriented programming</b>.</p>`,
    cam: cam('account'), lit: 'accountH', look: {}, scene: 'account',
    fig: 'Two accounts, one class',
  },
  {
    kicker: '6.1', title: 'self and methods', sub: 'the object a method works on',
    body: `
      <p class="lede">A <b>method</b> is a function defined in a class. Calling it on an object, <code>c.tick()</code>, passes that object as the first parameter, named <code>self</code> by convention.</p>
      ${pre(T.counter.code)}
      ${outPre(T.counter)}
      <p><code>c.tick()</code> and <code>Counter.tick(c)</code> are the same call: Python finds <code>tick</code> in <code>c</code>’s class and passes <code>c</code> as <code>self</code>. The figure shows the call’s frame with <code>self</code>’s arrow to the object, so <code>self.n += 1</code> changes <code>c</code>’s attribute. Two calls make it ${outLines(T.counter)[0]}.</p>
      ${pre(T.noself.code)}
      ${outPre(T.noself)}
      <p>Forgetting <code>self</code> in a method’s parameters is a common error: the call still passes the object, and there is nowhere for it to go. Inside a method, reach the object’s attributes and other methods through <code>self</code>: plain <code>n</code> would be a local name.</p>`,
    cam: cam('counter'), lit: 'counterF', look: {}, scene: 'counter',
    fig: 'self is the object',
  },
  {
    kicker: '6.2', title: 'Special methods', sub: 'printing and comparing your objects',
    body: `
      <p class="lede">Methods whose names start and end with two underscores are <b>special methods</b> (“dunder” methods). Python calls them for you: <code>__init__</code> when an object is made, <code>__str__</code> when it is printed, <code>__eq__</code> for <code>==</code>.</p>
      ${pre(T.point.code)}
      ${outPre(T.point)}
      <p><code>print(p)</code> calls <code>p.__str__()</code> and prints ${ptStr}. <code>p == q</code> calls <code>p.__eq__(q)</code>, which compares coordinates: ${ptEq}. But <code>p is q</code> is ${ptIs}: the figure shows two objects, equal in value but not the same object.</p>
      ${pre(T.repr.code)}
      ${outPre(T.repr)}
      <p>Without <code>__eq__</code>, <code>==</code> falls back to <code>is</code>, so two equal-looking objects compare False; without <code>__str__</code>, an object prints as <code>&lt;__main__.Plain object at 0x…&gt;</code>. Others include <code>__len__</code> for <code>len()</code>, <code>__lt__</code> for <code>&lt;</code> (and so for sorting), and <code>__add__</code> for <code>+</code>.</p>`,
    cam: cam('point'), lit: 'pointH', look: {}, scene: 'point',
    fig: 'Equal, but not the same',
  },
  {
    kicker: '6.3', title: 'Class and instance attributes', sub: 'shared, or each its own',
    body: `
      <p class="lede">A name assigned in the class body, outside any method, is a <b>class attribute</b>, shared by every instance. Attributes set through <code>self</code> are <b>instance attributes</b>, one set per object.</p>
      ${pre(T.dogs.code)}
      ${outPre(T.dogs)}
      <p>Looking up <code>a.kind</code> checks <code>a</code>’s own attributes first, finds no <code>kind</code>, and goes on to the class: ${dA}. <code>b.kind = "robot"</code> doesn’t change the class; it gives <code>b</code> an instance attribute of its own, which hides the class’s. So <code>b.kind</code> is ${dB}, and <code>Dog.kind</code> is still ${dC}. The figure draws the class with its attribute above the two dogs.</p>
      <p>Use class attributes for constants shared by all instances. A class attribute that is a list is shared too, so <code>self.items.append(x)</code> on it would change every instance’s: give each instance its own list in <code>__init__</code>.</p>`,
    cam: cam('dogs'), lit: 'dogsH', look: {}, scene: 'dogs',
    fig: 'The class, and two dogs',
  },
  {
    kicker: '6.4', title: 'Inheritance', sub: 'a class built on another',
    body: `
      <p class="lede">A class can <b>inherit</b> from another: <code>class Square(Shape)</code> gets all of Shape’s methods, and can add its own or <b>override</b> them with new versions.</p>
      ${pre(T.shapes.code)}
      ${outPre(T.shapes)}
      <p><code>Square.__init__</code> calls <code>super().__init__("square")</code> to run Shape’s set-up on the same object, then adds <code>side</code>. The figure catches that moment: two <code>__init__</code> frames on the stack, both with <code>self</code> pointing at the one new object.</p>
      <p><code>s.describe()</code> isn’t in Square, so Python finds it in Shape. Inside it, <code>self.area()</code> looks up <code>area</code> on the object again, starting from its own class, Square, and finds the override: ${outLines(T.shapes)[0]}. Shape’s method calling the right version for each kind of shape is <b>polymorphism</b>.</p>
      ${pre(T.mro.code)}
      ${outPre(T.mro)}
      <p>A B is an A: <code>isinstance(B(), A)</code> is ${mro[1]}. The reverse is ${mro[3]}. Use inheritance for “is a” relationships; for “has a” (a car has an engine), store the other object as an attribute instead.</p>`,
    cam: cam('shapes', 0, 0.1, 31), lit: 'shapesF', look: {}, scene: 'shapes',
    fig: 'super().__init__ on the same object',
  },
  {
    kicker: '6.5', title: 'Handling exceptions', sub: 'try and except',
    body: `
      <p class="lede">An error at run time raises an <b>exception</b>, which ends the program unless something catches it. Code that might fail goes in a <code>try</code> block; an <code>except</code> block for that type of exception runs if it happens.</p>
      ${pre(T.catch.code)}
      ${outPre(T.catch)}
      <p><code>int("x")</code> raises a <code>ValueError</code>. The rest of the <code>try</code> block is skipped, the matching <code>except</code> runs, and the loop carries on, so the total is ${outLines(T.catch).at(-1)}. The figure’s lit line jumps from the failing line straight to <code>except</code>.</p>
      ${pre(T.finally.code)}
      ${outPre(T.finally)}
      <p>A <code>finally</code> block always runs, even when the <code>try</code> returns: each call prints “checked” before its value comes back, so both lines come before ${fin.at(-1)}. (An <code>else</code> block, after the excepts, runs only if nothing was raised.)</p>
      ${pre(T.uncaught.code)}
      ${outPre(T.uncaught)}
      <p>Catch only the exceptions you expect and can handle, by name: here the error is an <code>IndexError</code>, which <code>except KeyError</code> doesn’t match, so it goes uncaught. A bare <code>except:</code> would also hide real bugs.</p>`,
    cam: cam('catch'), lit: 'catchC', look: {}, scene: 'catch',
    fig: 'Skipping what fails',
  },
  {
    kicker: '6.6', title: 'Raising exceptions', sub: 'refusing bad input',
    body: `
      <p class="lede">Your own code can signal an error with <code>raise</code>, giving an exception type and a message. It ends the function at once, like <code>return</code>, but the caller gets an exception instead of a value.</p>
      ${pre(T.raise.code)}
      ${outPre(T.raise)}
      <p>The first call returns 7. The second asks for more than the balance, so <code>withdraw</code> raises a <code>ValueError</code>: its frame is gone, the assignment to <code>left</code> never happens, and the caller’s <code>except</code> catches it. <code>as e</code> binds the exception, and printing it gives its message. <code>left</code> is still ${outLines(T.raise).at(-1)}.</p>
      <p>Raising is better than returning a special value such as −1, which a caller can forget to check. Pick the type that fits: <code>ValueError</code> for a bad value, <code>TypeError</code> for a wrong type. A program can define its own, as a class that inherits from <code>Exception</code>.</p>`,
    cam: cam('raise'), lit: 'raiseF', look: {}, scene: 'raise',
    fig: 'An exception, caught by the caller',
  },
  {
    kicker: '6.7', title: 'Everything is an object', sub: 'functions and classes included',
    body: `
      <p class="lede">In Python every value is an object with a type, ints and strings, functions and classes too. That is why one picture, names with arrows to objects, has described every program in this book.</p>
      ${pre(T.objects.code)}
      ${outPre(T.objects)}
      <p><code>p</code>’s type is the class ${ty0}. An attribute can be added to an object after it is made, as <code>p.name</code> is here (possible, though setting every attribute in <code>__init__</code> is clearer). <code>f = len</code> makes another name for the built-in function, whose type is ${ty1}; <code>f(p.name)</code> calls it and gives ${ln}. The class <code>Pet</code> is itself an object, of type ${ty2}.</p>
      ${pre(T.attrs.code)}
      ${outPre(T.attrs)}
      <p>Even an int has methods. <code>dir(x)</code> lists an object’s attributes, and <code>help(x)</code> explains them: the fastest way to learn what an unfamiliar object can do.</p>`,
    cam: cam('objects'), lit: 'objectsH', look: {}, scene: 'objects',
    fig: 'An object, a function, a class',
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});
