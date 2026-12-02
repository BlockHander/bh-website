// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every value comes from model.js (each one compiled and run by javac/java).
import * as M from './model.js';
import { ST } from './world.js';

const pre = lines => `<pre class="code">${lines.map(M.esc).join('\n')}</pre>`;
const c = s => `<code>${M.esc(s)}</code>`;
const ind = (lines, n = 2) => lines.map(l => l ? ' '.repeat(n) + l : l);
const P = M.P, last = a => a[a.length - 1];
const lvSteps = M.LV_TRACE.filter(t => t.line === 5);
const testTable = `<table class="data"><tr><th>call</th><th>expected</th><th>returned</th><th></th></tr>${M.TEST_RES.map(t => `<tr><td>${c(`percent(${t.a}, ${t.b})`)}</td><td>${t.e}</td><td>${t.got}</td><td>${t.pass ? 'pass' : 'fail'}</td></tr>`).join('')}</table>`;
const defTable = `<table class="data"><tr><th>field</th><th>type</th><th>default value</th></tr>${M.LAMP.map(f => `<tr><td>${c(f.n)}</td><td>${c(f.t)}</td><td>${c(f.d)}</td></tr>`).join('')}</table>`;
const bonusSteps = M.SC_TRACE.filter(t => t.line === 5).map(t => t.bonus);

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Class creation', sub: 'blueprints and the objects they make',
    body: `
      <p class="lede">A <b>class</b> is a blueprint: the data each object keeps and the things it can do. Every object made from it is an <b>instance</b> of the class, with values of its own.</p>
      <p>Here is a small class for a player in a game (the chapter’s running example). It keeps two pieces of data, a score and a number of lives, and has a constructor and two methods:</p>
      ${pre(M.BLUEPRINT)}
      <p>The figure runs three constructor calls, one after another:</p>
      ${pre(M.STAMP_CALLS)}
      <p>Each ${c('new')} makes a separate object, with its own ${c('score')} and ${c('lives')}. ${c(M.STAMP[0].v)}, ${c(M.STAMP[1].v)} and ${c(M.STAMP[2].v)} do not hold the objects themselves: each holds a <b>reference</b> to one (the arrow). One class, three objects, three different states.</p>
      <p>Units 1 and 2 used classes someone else wrote (${c('String')}, ${c('Math')}). This chapter is AP Computer Science A Unit 3, <b>Class Creation</b>, 10–18% of the multiple-choice score: designing a class with abstraction (3.1) and thinking about a program’s effects (3.2); then writing one: its anatomy (3.3), constructors (3.4), methods (3.5–3.6), class variables and methods (3.7), scope (3.8) and ${c('this')} (3.9). Free-response question 2, Class Design, asks you to write a whole class like this one.</p>
      <p>Java classes can also inherit from one another; designing and writing inheritance is outside the AP course, and this chapter does not use it.</p>`,
    cam: { target: [ST.stamp - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'objects', look: {}, scene: 'stamp',
    fig: 'One class, three objects',
  },
  {
    kicker: '3.1', title: 'Abstraction', sub: 'what it does, not how',
    body: `
      <p class="lede"><b>Abstraction</b> reduces complexity by focusing on the main idea: it hides the details that don’t matter to the question at hand and brings together the ones that do.</p>
      <p><b>Data abstraction</b> separates what a piece of data means from how it is represented. ${c('score')} names a number; code that uses a ${c('Player')} works with “the score” and never with how it is stored. Data can be a single variable or a collection of data, such as the fields of a class.</p>
      <p><b>Procedural abstraction</b> gives a process a name, so a method can be used knowing only <i>what</i> it does, not <i>how</i>. The caller of this method needs only its signature and what it returns:</p>
      ${pre([M.SUM_SIG, '{', ...ind(M.SUM_LOOP), '}'])}
      <p>${c(M.SUM_CALL)} sets ${c('t')} to ${M.SUM_T}. Later the programmer replaces the loop, which adds ${M.SUM_ADDS(M.SUM.n)} numbers one at a time, with a formula that takes the same three operations (an addition, a multiplication and a division) whatever ${c('n')} is:</p>
      ${pre([M.SUM_SIG, '{', ...ind(M.SUM_FORMULA), '}'])}
      <p>${c(`sumTo(${M.SUM.n})`)} still returns ${M.sumFormula(M.SUM.n)}. Because the signature and what the method does are kept, the internals can change (faster, more efficient, less storage) <b>without telling the method’s users</b>: no call anywhere has to change. The figure runs both versions, swapping the body while the lid is shut.</p>`,
    cam: { target: [ST.abstr - 0.4, 0.1, 0], az: -8, el: 6, dist: 28 }, lit: 'blackbox', look: {}, scene: 'abstr',
    fig: 'One signature, two bodies',
  },
  {
    kicker: '3.1', title: 'Designing a class', sub: 'attributes and behaviors, before code',
    body: `
      <p class="lede">Before writing a class, design it: its <b>attributes</b> (the data) and its <b>behaviors</b> (the methods). A design can be written in natural language or drawn as a diagram.</p>
      <p>In natural language: <i>a player has a score, a number of lives and a position on the board; all players share a count of how many have been made. A player can report its score, gain points, and play a round: roll a die, move, and check for a win.</i> The diagram in the figure says the same, listing every attribute and behavior.</p>
      <p>An <b>attribute</b> is a data abstraction defined in the class, outside any method or constructor. An <b>instance variable</b> is an attribute whose value is unique to each instance (each player’s own ${c('score')}). A <b>class variable</b> is an attribute shared by all instances (the one ${c('count')}, 3.7).</p>
      <p><b>Method decomposition</b> breaks a larger behavior into smaller ones, a method for each:</p>
      ${pre([...M.PLAYROUND, '', ...M.HELPERS])}
      <p>Each piece is short and named, and can be reused: anything else that moves the player calls ${c('move')} rather than repeating its code. A procedural abstraction can also pull out what several behaviors share, to generalize instead of duplicating code. Reuse manages complexity.</p>
      <p><b>Parameters generalize</b> a method. ${c('addPoints(int pts)')} adds any number of points; without a parameter you would need ${c('addTen()')}, ${c('addFifty()')} and so on. One method serves a whole range of arguments.</p>`,
    cam: { target: [ST.design + 0.1, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'decomp', look: {}, scene: 'design',
    fig: 'A design, and a behavior decomposed',
  },
  {
    kicker: '3.2', title: 'Impact of program design', sub: 'reliability, effects, and the law',
    body: `
      <p class="lede"><b>System reliability</b> is a program performing its tasks as expected, under stated conditions, without failure. Programmers make it as reliable as they can by testing it under a variety of conditions.</p>
      <p>This method is meant to give a part as a percentage of a whole (stated condition: ${c('whole')} is greater than 0):</p>
      ${pre([M.PCT_SIG, '{', '  ' + M.PCT_BUG, '}'])}
      ${testTable}
      <p>The first ${M.TEST_RES.findIndex(t => !t.pass)} tests pass, and a tester who stopped there would call it done. The others fail: ${c('part / whole')} is integer division, which is 0 whenever the part is smaller than the whole. ${M.TESTS_FAILED} of ${M.TESTS.length} fail. Multiplying first, ${c(M.PCT_FIX)}, passes all ${M.TESTS.length}.</p>
      <p>Programs have impacts on <b>society, the economy and culture</b>, beneficial and harmful. A program written to fill a need or solve a problem can have <b>unintended harmful effects</b> beyond its intended use: a hypothetical route-finding app, built to save drivers time, sends heavy traffic down quiet residential streets.</p>
      <p><b>Legal issues and intellectual property</b>: programmers often reuse code others have published as <b>open source</b>, free to use (under the terms of its license). Code that is not published as open source belongs to its owner: using it requires the owner’s <b>permission</b>, and often buying it, before it goes into your program.</p>`,
    cam: { target: [ST.impact, -0.2, 0], az: -6, el: 6, dist: 28 }, lit: 'tests', look: {}, scene: 'impact',
    fig: 'Tested under a variety of conditions',
  },
  {
    kicker: '3.3', title: 'Anatomy of a class', sub: 'public, private, and encapsulation',
    body: `
      <p class="lede"><b>Data encapsulation</b> keeps a class’s implementation details hidden from other classes. The keywords ${c('public')} and ${c('private')} set who can reach a class, its data, its constructors and its methods.</p>
      <p>${c('private')} restricts access to the class that declares it; ${c('public')} allows access from classes outside it. In this course, <b>classes are always ${c('public')}</b> and declared with the keyword ${c('class')}, and <b>constructors are always ${c('public')}</b>.</p>
      <p><b>Instance variables</b> belong to the object: each object has its own copy. To encapsulate them, keep access inside the class: declare them ${c('private')} unless the class’s specification says otherwise.</p>
      <p>Methods can be either. A ${c('public')} method can be called from inside or outside the class; a ${c('private')} method (like ${c('rollDie')} on the previous page) only from inside it.</p>
      <p>In the figure, code in another class tries both ways in:</p>
      ${pre(M.ANAT_CALLS)}
      <p>The second line does not compile: <i>${M.ANAT_ERR}</i>. The third goes through a public method, a door in the wall, and ${c('score')} becomes ${P.s + M.ANAT.add}. Only ${c('Player')}’s own methods touch its fields, so it can check or change how they are kept without breaking any other class.</p>`,
    cam: { target: [ST.anatomy - 0.1, 0.4, 0], az: -10, el: 8, dist: 28 }, lit: 'doors', look: {}, scene: 'anatomy',
    fig: 'Private fields, public doors',
  },
  {
    kicker: '3.4', title: 'Constructors', sub: 'setting an object’s first state',
    body: `
      <p class="lede">An object’s <b>state</b> is its attributes and their values at a given time, defined by its instance variables. A player <i>has a</i> score and <i>has</i> lives: a <b>has-a</b> relationship.</p>
      <p>A <b>constructor</b> sets an object’s initial state, which should include a starting value for every instance variable. It has the class’s name and no return type:</p>
      ${pre(M.CTOR)}
      <p>When ${c(M.CTOR_CALL)} runs, the figure shows each step:</p>
      <ol><li>${c('new')} allocates memory for a new ${c('Player')} object (its fields start at 0).</li>
      <li>The constructor’s parameters receive the arguments: ${c('s')} is ${P.s}, ${c('l')} is ${P.l}.</li>
      <li>The body copies them into the fields: ${c('score')} becomes ${P.s}, ${c('lives')} ${P.l}.</li>
      <li>The parameters disappear, and the reference to the new object is returned and stored in ${c('p')}.</li></ol>
      <p>Constructor parameters, when there are any, provide the data to initialize the instance variables.</p>`,
    cam: { target: [ST.ctor - 0.2, 0.6, 0], az: -8, el: 5, dist: 28 }, lit: 'cobj', look: {}, scene: 'ctor',
    fig: 'new Player(40, 3), step by step',
  },
  {
    kicker: '3.4', title: 'The default constructor', sub: 'when no constructor is written',
    body: `
      <p class="lede">If a class has no constructor at all, Java provides one with no parameters, the <b>default constructor</b>, and every instance variable gets the <b>default value</b> for its type.</p>
      ${pre([...M.LAMP_CLASS, '', M.LAMP_CALL])}
      ${defTable}
      <p>Numbers start at zero, booleans ${c('false')}, and every reference type (${c('String')}, or any class) ${c('null')}: ${c('m.room')} refers to no object yet.</p>
      <p>Java supplies the default constructor only when the class has none. ${c('Player')} has its own constructor, so ${c(M.NO_DEFAULT.code)} does not compile (<i>${M.NO_DEFAULT.err}</i>).</p>`,
    cam: { target: [ST.defaults - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'lamp', look: {}, scene: 'defaults',
    fig: 'Default values',
  },
  {
    kicker: '3.5', title: 'Methods that return', sub: 'void and non-void',
    body: `
      <p class="lede">A <b>void</b> method does not return a value: its header has ${c('void')} before the method name. A <b>non-void</b> method returns a single value: its header has the return type in place of ${c('void')}.</p>
      <p>In a non-void method, a ${c('return')} expression compatible with the return type is evaluated and that value is returned: <b>return by value</b>.</p>
      ${pre(M.LEVEL)}
      <p>The ${c('return')} keyword sends the flow of control back to where the method (or constructor) was called. A ${c('return')} inside a selection or iteration statement halts that statement and exits the method at once. Trace ${c(M.LEVEL_CALL)}:</p>
      <ul>${lvSteps.map(t => `<li>${c('level')} is ${t.level}: ${M.LV.points} &lt; ${t.level * M.LV.step} is ${t.test}${t.test ? `, so ${c('return level;')} sends back ${t.level}` : ''}.</li>`).join('')}</ul>
      <p>${c('lv')} is ${M.LV_RET}. The loop never checks its condition again, and ${c(`return ${M.LV.top};`)} does not run on this call.</p>
      <p>Code placed sequentially after a ${c('return')} would never execute. Java refuses to compile a statement right after a ${c('return')} in the same block (<i>${M.UNREACH.err}</i>):</p>
      ${pre(M.UNREACH.code)}`,
    cam: { target: [ST.ret - 0.2, 0.6, 0], az: -8, el: 5, dist: 28 }, lit: 'lret', look: {}, scene: 'ret',
    fig: 'return, out of a loop',
  },
  {
    kicker: '3.5', title: 'Accessors and mutators', sub: 'reading a field, changing a field',
    body: `
      <p class="lede">An <b>accessor</b> method lets objects of other classes obtain a copy of the value of an instance variable or class variable. It is non-void.</p>
      <p>A <b>mutator</b> (modifier) method changes the values of instance variables or class variables. It is often void.</p>
      ${pre(['public int getScore()', '{', '  return score;', '}', '', 'public void addPoints(int pts)', '{', '  score += pts;', '}', '', 'public void loseLife()', '{', '  lives--;', '}'])}
      <p>The figure runs:</p>
      ${pre(M.AM_CALLS)}
      <p>${c(`addPoints(${M.AM.add})`)} is a mutator: ${c('score')} goes from ${M.AM_TRACE[0].score} to ${M.AM_TRACE[1].score}. ${c('getScore()')} is an accessor: ${c('s')} gets a copy, ${M.AM_TRACE[2].s}, and changing ${c('s')} later would not touch the object. ${c('loseLife()')} is a mutator: ${c('lives')} goes from ${M.AM_TRACE[2].lives} to ${M.AM_TRACE[3].lives}.</p>
      <p>Private fields plus accessors and mutators is encapsulation at work: other classes can read and change a player only in the ways the class allows (${c('lives')} can only go down, one at a time, through ${c('loseLife()')}).</p>`,
    cam: { target: [ST.accmut - 0.2, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'amobj', look: {}, scene: 'accmut',
    fig: 'A mutator, an accessor, a mutator',
  },
  {
    kicker: '3.5', title: 'Primitive parameters', sub: 'the parameter gets a copy',
    body: `
      <p class="lede">A method with parameters receives values through them and uses those values to do its task. When an argument is a primitive value, the parameter is initialized with a <b>copy</b> of that value.</p>
      <p>Suppose ${c('addPoints')} were written this way, resetting its parameter at the end:</p>
      ${pre(M.PR_METHOD)}
      ${pre(M.PR_CALLS)}
      <p>The call copies ${M.PR.bonus} from ${c('bonus')} into ${c('pts')}. ${c('score += pts;')} makes the score ${M.PR_SCORE}. ${c('pts = 0;')} changes only the copy: <b>changes to the parameter have no effect on the argument</b>. When the method returns, ${c('pts')} is gone, and the last line prints ${M.PR_PRINT}.</p>`,
    cam: { target: [ST.prim - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'pframe', look: {}, scene: 'prim',
    fig: 'A copy of the value',
  },
  {
    kicker: '3.6', title: 'Passing a reference', sub: 'a second arrow to the same object',
    body: `
      <p class="lede">When an argument is an object reference, the parameter is initialized with a <b>copy of that reference</b>. No new, independent copy of the object is made: the parameter and the argument refer to the same object.</p>
      <p>If that object is mutable, the method can use the reference to change its state. In a class ${c('Coach')}:</p>
      ${pre(M.REF_METHOD)}
      ${pre(['Coach coach = new Coach();', ...M.REF_CALLS])}
      <ul><li>The call copies ${c('p')}’s reference into ${c('q')}: two arrows, one object.</li>
      <li>${c(`q.addPoints(${M.REF.add});`)} changes that object. ${c('p')} sees it: its score is now ${M.REF_PRINT}.</li>
      <li>${c(`q = new Player(${M.REF.s2}, ${M.REF.l2});`)} moves only ${c('q')}’s arrow, to a new object. ${c('p')} is untouched.</li>
      <li>${c(`q.addPoints(${M.REF.add2});`)} changes the new object (score ${M.REF_B}), not ${c('p')}’s.</li>
      <li>${c('train')} returns, ${c('q')} disappears, and nothing refers to the second player any more. The program prints ${M.REF_PRINT}.</li></ul>
      <p>Changing the object through the parameter is visible to the caller; reassigning the parameter is not. It is good practice not to modify a mutable object passed as a parameter unless the specification requires it.</p>`,
    cam: { target: [ST.ref - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'rframe', look: {}, scene: 'ref',
    fig: 'Two arrows, one object',
  },
  {
    kicker: '3.6', title: 'Returning a reference', sub: 'and copying what comes in',
    body: `
      <p class="lede">When a method’s return expression evaluates to an object reference, the <b>reference</b> is returned, not a reference to a new copy of the object.</p>
      ${pre(M.TEAM)}
      ${pre(M.RR_CALLS)}
      <p>${c('t.getCaptain()')} returns the reference held in ${c('captain')}, so ${c('c')} refers to the team’s own captain. ${c(`c.addPoints(${M.RR.add});`)} changes that one player, and the last line prints ${M.RR_PRINT}.</p>
      <p>The same care applies to what comes in (3.4). When a <b>mutable object is a constructor parameter</b>, the instance variable should be initialized with a <b>copy</b> of it, so it does not hold a reference to the caller’s object and the class’s methods cannot change the original. Given an accessor ${c('getLives')} in ${c('Player')}:</p>
      ${pre(M.TEAM_COPY)}
      <p>A method can use the private fields and methods of a parameter’s object only when the parameter is the same type as the method’s own class. Inside ${c('Player')} this compiles:</p>
      ${pre(M.BEATS)}
      <p>Inside ${c('Team')}, ${c('return captain.score;')} does not (<i>${M.PEEK.err}</i>): ${c('Team')} must call ${c('captain.getScore()')}.</p>`,
    cam: { target: [ST.retref - 0.2, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'captain', look: {}, scene: 'retref',
    fig: 'A returned reference',
  },
  {
    kicker: '3.7', title: 'Class variables', sub: 'static: one copy, shared',
    body: `
      <p class="lede">A <b>class variable</b> belongs to the class: all objects of the class share a <b>single copy</b>. It is declared with the keyword ${c('static')} before its type.</p>
      ${pre(M.COUNT_CLASS)}
      <p>Each object gets its own ${c('score')} and ${c('lives')}, but there is one ${c('count')}, kept with the class. Every constructor call adds 1 to it, so after the three calls of the figure it is ${M.countAfter(M.STAMP.length)}.</p>
      ${pre(M.STAMP_CALLS)}
      <p>A ${c('public')} class variable is reached from outside the class with the <b>class name</b> and the dot operator, since it belongs to the class, not to any object. A variable declared ${c('final')} cannot be modified:</p>
      ${pre([`public static final int ${M.COUNT_FINAL.name} = ${M.COUNT_FINAL.v};`])}
      <p>Any class can read ${c(`Player.${M.COUNT_FINAL.name}`)} (it is ${M.COUNT_FINAL.v}); no code can change it. ${c('count')} is private, so other classes read it through a class method (next page).</p>`,
    cam: { target: [ST.statv - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'countcell', look: {}, scene: 'statv',
    fig: 'One count for every Player',
  },
  {
    kicker: '3.7', title: 'Class methods', sub: 'static methods, and what they can reach',
    body: `
      <p class="lede">A <b>class method</b> (declared ${c('static')}) belongs to the class too, and is called with the class name: ${c('Player.getCount()')} returns ${M.countAfter(M.STAMP.length)}.</p>
      ${pre(M.STATM)}
      <p>Class methods <b>can</b> access and change class variables, and call other class methods: ${c('getCount')} returns ${c('count')}.</p>
      <p>Class methods <b>cannot</b> access or change instance variables, or call instance methods, unless they are passed an instance of the class through a parameter. ${c('reset')} does not compile (<i>${M.STATM_ERR}</i>): there are three ${c('score')}s, and a class method has no object of its own to say whose.</p>
      <p>${c('doubled')} is given one: through ${c('q')} it calls ${c('getScore()')} on that player. ${c(`Player.doubled(${M.STAMP[1].v})`)} returns 2 × ${M.STAMP[1].s} = ${M.STATM_DOUBLED}.</p>`,
    cam: { target: [ST.statm - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'smreach', look: {}, scene: 'statm',
    fig: 'What a class method can reach',
  },
  {
    kicker: '3.8', title: 'Scope', sub: 'where a variable can be used',
    body: `
      <p class="lede"><b>Local variables</b> are declared in the header or body of a block of code, and can be used only in the block where they are declared.</p>
      <p>Constructors and methods are blocks, so their <b>parameters are local variables</b> too: usable only inside that constructor or method. Local variables cannot be declared ${c('public')} or ${c('private')}.</p>
      ${pre(M.BONUS)}
      <p>The figure runs ${c(M.SC_CALL)} on a player with score ${P.s}:</p>
      <ul><li>${c('level')} (a parameter) appears when the call starts, holding ${M.SC.level}.</li>
      <li>${c('bonus')} appears at its declaration, and lives until the method ends.</li>
      <li>${c('k')}, declared in the ${c('for')} header, exists only in the loop. ${c('bonus')} becomes ${bonusSteps.join(', then ')}; then ${c(`k <= level`)} is false and ${c('k')} is gone. A ${c(M.K_AFTER.line)} after the loop would not compile (<i>${M.K_AFTER.err}</i>).</li>
      <li>${c('score += bonus;')} makes the score ${M.SC_SCORE}. When the method ends, ${c('level')} and ${c('bonus')} vanish; the field ${c('score')}, part of the object, stays.</li></ul>`,
    cam: { target: [ST.scope - 0.1, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'sframe', look: {}, scene: 'scope',
    fig: 'Locals, there while their block runs',
  },
  {
    kicker: '3.8', title: 'Shadowing', sub: 'a parameter with a field’s name',
    body: `
      <p class="lede">When a local variable or parameter has the same name as an instance variable, inside that method or constructor the name refers to the <b>local variable</b>, not the instance variable.</p>
      <p>Naming a constructor’s parameters after the fields reads well, but:</p>
      ${pre(M.SHADOW)}
      ${pre(M.SH_CALLS)}
      <p>Inside the constructor, ${c('score')} means the parameter. ${c('score = score;')} assigns the parameter to itself; the field is never set and keeps its default. The program prints ${M.SH_PRINT[0]}.</p>
      <p>It compiles without complaint: the mistake shows only when the program runs. The next page fixes it.</p>`,
    cam: { target: [ST.shadow + 0.3, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'shframe', look: { fix: 0 }, scene: 'shadow',
    fig: 'score = score;',
  },
  {
    kicker: '3.9', title: 'The this keyword', sub: 'a reference to the current object',
    body: `
      <p class="lede">Inside an instance method or a constructor, the keyword <b>${c('this')}</b> is a special variable holding a reference to the <b>current object</b>: the object whose method or constructor is being called.</p>
      ${pre(M.THIS)}
      <p>${c('this.score')} is the field of the object being built; plain ${c('score')} is still the parameter. Now the fields get ${P.s} and ${P.l}, and the program prints ${M.SH_PRINT[1]}. In the figure, ${c('this')} is an arrow from inside the call to the object itself.</p>
      <p>${c('this')} can also pass the current object as an argument. A ${c('Player')} can hand itself to a coach (page 3.6):</p>
      ${pre(M.ASK)}
      <p>${c('p.askCoach(new Coach())')} trains ${c('p')} itself: its score becomes ${M.REF_PRINT}.</p>
      <p><b>Class methods have no ${c('this')}</b>: they are not called on an object. Using it in one does not compile (<i>${M.STATIC_THIS.err}</i>).</p>`,
    cam: { target: [ST.shadow + 0.3, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'shobj', look: { fix: 1 }, scene: 'shadow',
    fig: 'this.score = score;',
  },
];

// breakdowns: one per assembly; facts are live where the figure moves
const stamp = s => M.stampAt(M.U(s, 'stamp'));
export const PLATES = {
  blueprint: { text: 'The class: a blueprint naming the data every Player keeps (score, lives), the constructor that sets them, and the methods that use them. It holds no score of its own.', facts: () => [['fields', 'score, lives'], ['constructor', 'Player(int s, int l)'], ['methods', 'getScore, addPoints']] },
  objects: { text: 'Each new makes a separate object: its own score and lives, set by the constructor from the arguments.', facts: s => { const k = stamp(s).k; return M.STAMP.map((o, i) => [o.v, i <= k ? `score ${o.s}, lives ${o.l}` : '—']); } },
  refs: { text: 'A variable of a class type holds a reference to an object (the arrow), not the object.', facts: () => M.STAMP.map(o => [o.v, `→ the Player made by new Player(${o.s}, ${o.l})`]) },
  blackbox: { text: 'The method, seen from outside: its signature and what it does. Its body can change without any caller changing.', facts: s => { const a = M.abstrAt(M.U(s, 'abstr')); return [['signature', M.SUM_SIG], ['body now', a.body ? 'formula' : 'loop'], [`sumTo(${M.SUM.n})`, String(M.SUM_T)]]; } },
  callsite: { text: 'The call: an argument goes in, a value comes back. The caller never sees how.', facts: () => [['call', M.SUM_CALL], ['t', String(M.SUM_T)]] },
  diagram: { text: 'The design: every attribute and every behavior of the class, before any code.', facts: () => [['attributes', String(M.DIAGRAM.attrs.length)], ['behaviors', String(M.DIAGRAM.behaviors.length)]] },
  decomp: { text: 'Method decomposition: playRound is built from three smaller methods, each with one job.', facts: s => { const k = M.designAt(M.U(s, 'design')).k; return [['playRound calls', M.PARTS.join(', ')], ['now', k >= 0 ? M.PARTS[k] : '—']]; } },
  pct: { text: 'The method under test. part / whole is integer division: 0 whenever part is less than whole.', facts: () => [['bug', M.PCT_BUG], ['fix', M.PCT_FIX]] },
  tests: { text: 'Tests under a variety of conditions. The typical ones pass; the ones where the part is smaller than the whole find the bug.', facts: s => { const t = M.impactAt(M.U(s, 'impact')); const r = M.TEST_RES[Math.max(t.k, 0)]; return [['test', `percent(${r.a}, ${r.b})`], ['expected', String(r.e)], ['returned', String(r.got)], ['failed in all', `${M.TESTS_FAILED} of ${M.TESTS.length}`]]; } },
  shell: { text: 'The object’s fields are private: only code inside the Player class can use them.', facts: s => [['score', String(M.anatAt(M.U(s, 'anatomy')).done > 0.5 ? P.s + M.ANAT.add : P.s)], ['lives', String(P.l)]] },
  doors: { text: 'Public methods are the doors: another class reaches the fields only through them.', facts: () => [['public', 'getScore(), addPoints(int pts)'], ['private', 'score, lives']] },
  caller: { text: 'Code in another class. p.score is refused at compile time; p.addPoints is allowed.', facts: () => [['p.score += 10', 'does not compile'], [`p.addPoints(${M.ANAT.add})`, `score ${P.s + M.ANAT.add}`]] },
  cobj: { text: 'The memory new allocates for the object. Its fields start at their defaults; the constructor body sets them.', facts: s => { const c = M.ctorAt(M.U(s, 'ctor')); return [['score', String(c.s > 0.98 ? P.s : 0)], ['lives', String(c.l > 0.98 ? P.l : 0)]]; } },
  cframe: { text: 'The constructor’s parameters: local variables holding the arguments, there only while it runs.', facts: () => [['s', String(P.s)], ['l', String(P.l)]] },
  cvar: { text: 'p receives the reference the constructor call returns.', facts: s => [['p', M.ctorAt(M.U(s, 'ctor')).ref > 0.5 ? '→ the new Player' : 'not yet set']] },
  lamp: { text: 'No constructor was written, so Java’s default constructor made this object: every field at its type’s default.', facts: () => M.LAMP.map(f => [`${f.t} ${f.n}`, f.d]) },
  lvar: { text: 'm refers to the new Lamp.', facts: () => [['m', '→ the Lamp']] },
  lframe: { text: 'The call’s parameter and local variable, stepping with the trace.', facts: s => { const r = M.retAt(M.U(s, 'ret')), t = r.k >= 0 ? M.LV_TRACE[r.k] : null; return [['points', String(M.LV.points)], ['level', t ? String(t.level) : '—'], ['line', t ? M.LEVEL[t.line].trim() : '—']]; } },
  lret: { text: 'return sends the value back to the call and leaves the method, loop and all.', facts: () => [['returned', String(M.LV_RET)], ['loop checks made', String(M.LV_TRACE.filter(t => t.line === 3).length)]] },
  amobj: { text: 'The object: its fields change only through its mutators.', facts: s => { const a = M.accmutAt(M.U(s, 'accmut')), t = M.amNow(a); return [['score', String(t.score)], ['lives', String(t.lives)]]; } },
  amvars: { text: 'p holds a reference; s holds a copy of the score, an int of its own.', facts: () => [['s', String(M.AM_TRACE[2].s)]] },
  pobj: { text: 'The object’s score gets the points.', facts: () => [['score after', String(M.PR_SCORE)]] },
  pcaller: { text: 'The caller’s bonus: the method got a copy of its value, so it is unchanged.', facts: () => [['bonus', String(M.PR.bonus)], ['printed', String(M.PR_PRINT)]] },
  pframe: { text: 'pts: a copy of bonus’s value. Setting it to 0 changes nothing outside the method.', facts: s => { const r = M.primAt(M.U(s, 'prim')); return [['pts', r.k >= 4 ? '0' : r.k >= 2 ? String(M.PR.bonus) : '—']]; } },
  rA: { text: 'p’s Player. Changed through q, so p sees the change.', facts: () => [['score', `${P.s} → ${M.REF_PRINT}`]] },
  rB: { text: 'The Player made inside train. Only q refers to it; when train returns, nothing does.', facts: () => [['score', `${M.REF.s2} → ${M.REF_B}`]] },
  rp: { text: 'p: its arrow never moves.', facts: () => [['printed', String(M.REF_PRINT)]] },
  rframe: { text: 'q: a copy of p’s reference. Reassigning q moves only q’s arrow.', facts: s => { const r = M.refAt(M.U(s, 'ref')); return [['q refers to', r.k >= 3 ? 'the new Player' : r.k >= 1 ? 'p’s Player' : '—']]; } },
  team: { text: 'The Team: its captain field holds a reference to a Player.', facts: () => [['captain', '→ a Player']] },
  captain: { text: 'One Player, reached two ways: through t’s captain and through c. A change through either is a change to it.', facts: s => { const r = M.retrefAt(M.U(s, 'retref')); return [['score', String(r.k >= 2 ? M.RR_PRINT : M.RR.s)]]; } },
  rvars: { text: 't refers to the team; c gets the reference getCaptain returns.', facts: () => [['printed', String(M.RR_PRINT)]] },
  classplate: { text: 'The class, with its one class variable count.', facts: () => [['declaration', 'private static int count = 0;']] },
  countcell: { text: 'count: one copy, belonging to the class. Each constructor call adds 1.', facts: s => { const st = M.statvAt(M.U(s, 'statv')); return [['objects made', String(st.k < 0 ? 0 : st.k + (st.p > 0.5 ? 1 : 0))]]; } },
  sobjs: { text: 'Each object has its own instance variables, and none has its own count.', facts: () => M.STAMP.map(o => [o.v, `score ${o.s}, lives ${o.l}`]) },
  smclass: { text: 'The class: its class variable count and its class methods.', facts: () => [['count', String(M.countAfter(M.STAMP.length))]] },
  smobjs: { text: 'Three objects, three scores. A class method cannot say whose without a parameter.', facts: () => M.STAMP.map(o => [o.v, `score ${o.s}`]) },
  smreach: { text: 'What a class method can reach: class variables and class methods directly; instance variables and methods only through a parameter.', facts: s => { const k = M.statmAt(M.U(s, 'statm')).k; return [['now', ['getCount: count', 'reset: refused', `doubled(${M.STAMP[1].v}): ${M.STATM_DOUBLED}`][Math.max(k, 0)]]]; } },
  sobj: { text: 'The object: score is a field, so it outlives the call.', facts: () => [['score', `${P.s} → ${M.SC_SCORE}`]] },
  sframe: { text: 'The call’s locals. level and bonus live for the whole method; k only inside the for loop.', facts: s => { const r = M.scopeAt(M.U(s, 'scope')), t = r.k >= 0 ? M.SC_TRACE[r.k] : null; return [['level', t && t.level !== undefined ? String(t.level) : '—'], ['bonus', t && t.bonus !== undefined ? String(t.bonus) : '—'], ['k', t && t.k !== undefined ? String(t.k) : '—']]; } },
  shobj: { text: 'The object being built: its fields are set only if the constructor names them.', facts: (s, look) => [['printed', `${M.SH_PRINT[0]} with score = score; ${M.SH_PRINT[1]} with this.score = score;`]] },
  shframe: { text: 'The parameters score and lives shadow the fields; this is a reference to the object being built.', facts: () => [['score', String(P.s)], ['lives', String(P.l)]] },
  shvar: { text: 'p gets the reference to the new Player.', facts: () => [['p', '→ the new Player']] },
};
