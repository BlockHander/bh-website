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
    kicker: "第 3 章", title: "函数", sub: "调用、栈帧与递归",
    body: `
      <p class="lede"><b>函数</b>是一段有名字的代码，在被<b>调用</b>时运行。它通过<b>形参</b>接收值，并用 <code>return</code> 返回一个值。</p>
      ${pre(T.area.code)}
      ${outPre(T.area)}
      <p><code>def</code> 并不运行函数体。它创建一个函数对象，并像 <code>=</code> 那样把名字 <code>area</code> 绑定到它上面：图中的第一步画的就是那条箭头。</p>
      <p><b>调用</b> <code>area(3, 4)</code> 会为这次调用创建一个新的<b>栈帧</b>，把形参 <code>w</code> 和 <code>h</code> 绑定到实参 3 和 4，并在其中运行函数体。<code>return w * h</code> 结束这次调用；它的值 12 取代了这次调用的位置，所以 <code>a</code> 变成 ${aA}。随后这个栈帧就消失了。第二次调用有自己全新的栈帧，其中 <code>w</code> 绑定到 <code>a</code> 的值，结果是 ${aB}。</p>
      <p>函数让程序可以分成小块来编写、测试和阅读，也让某一块无需复制就能再次使用：这就是<b>分解</b>。好的函数只做一件事，而它的名字说明了这件事是什么。</p>`,
    cam: cam('area'), lit: 'areaF', look: {}, scene: 'area',
    fig: "每次调用得到一个栈帧",
  },
  {
    kicker: '3.1', title: "形参与实参", sub: "按位置、按关键字，以及默认值",
    body: `
      <p class="lede"><b>形参</b>是函数定义中的名字；<b>实参</b>是调用时传入的值。每次调用都在它自己的栈帧中，把形参绑定到各自的实参。</p>
      ${pre(T.greet.code)}
      ${outPre(T.greet)}
      <p>实参<b>按位置</b>与形参匹配，第一个对第一个。带有<b>默认值</b>的形参（<code>greeting="Hello"</code>）可以省略：第一次调用只传了一个实参，<code>greeting</code> 就是 <code>"Hello"</code>。<b>关键字实参</b>写明它对应的形参名，所以顺序不再重要：第三次调用把 <code>greeting</code> 放在了最前面。</p>
      <p>带默认值的形参要放在没有默认值的形参之后。调用时必须为每个没有默认值的形参提供值：</p>
      ${pre(T.missing.code)}
      ${outPre(T.missing)}
      <p>默认值只在 <code>def</code> 运行时计算一次，而不是每次调用都计算。对于数字或字符串，这无关紧要；但默认值若是列表，就会变成由每次调用共享的同一个列表，所以应写成 <code>items=None</code>，在函数内部再创建列表。</p>`,
    cam: cam('greet'), lit: 'greetF', look: {}, scene: 'greet',
    fig: "三次调用，三个栈帧",
  },
  {
    kicker: '3.2', title: "return 和 print", sub: "返回一个值不等于显示它",
    body: `
      <p class="lede"><code>print</code> 在控制台上显示一个值。<code>return</code> 把一个值交还给调用该函数的代码。它们很容易混淆，因为在交互式命令行中两者都会让一个值显示出来。</p>
      ${pre(T.ret.code)}
      ${outPre(T.ret)}
      <p><code>show(5)</code> 打印 10，但什么也不返回，而一个没有 <code>return</code> 就结束的函数返回 <code>None</code>。所以 <code>a</code> 是 ${val(T.ret, 'a')}，最后一行把它打印出来。<code>double(5)</code> 什么也不打印，返回 10，所以 <code>b</code> 是 ${val(T.ret, 'b')}，程序可以接着使用这个值。</p>
      <p>优先使用返回结果的函数：返回的值可以被打印、存储、比较，或传给另一个函数；而打印出来的值只能让人看。<code>return</code> 还会立即结束这次调用，即使是在循环里面，所以函数一知道答案就可以返回。</p>`,
    cam: cam('ret'), lit: 'retF', look: {}, scene: 'ret',
    fig: "是 print，还是 return",
  },
  {
    kicker: '3.3', title: "局部名字与全局名字", sub: "每次调用都有自己的名字",
    body: `
      <p class="lede">在函数内部赋值的名字是<b>局部</b>的：它存在于这次调用的栈帧中，调用返回时随之消失。在所有函数之外赋值的名字是<b>全局</b>的。</p>
      ${pre(T.scope.code)}
      ${outPre(T.scope)}
      <p>图中有两个 <code>count</code>。在 <code>bump</code> 内部赋值 <code>count = 99</code>，会在 <code>bump</code> 的栈帧中创建一个新的局部名字；全局的 <code>count</code> 不受影响，所以程序打印 ${scCount} 和 ${scResult}。</p>
      <p>查找一个名字时，Python 先看局部栈帧，再看外层函数的栈帧，然后是全局名字，最后是内置名字，如 <code>print</code> 和 <code>len</code>（即“LEGB”规则）。所以函数可以<i>读取</i>一个它从不赋值的全局名字。但如果函数在函数体内的任何地方给某个名字赋值，那么这个名字在整个函数中都是局部的：</p>
      ${pre(T.noglobal.code)}
      ${outPre(T.noglobal)}
      ${pre(T.glob.code)}
      ${outPre(T.glob)}
      <p><code>global total</code> 声明 <code>total</code> 指的是全局名字。这样可行，但修改全局变量的函数比接收实参并返回结果的函数更难测试和复用；请谨慎使用。</p>`,
    cam: cam('scope'), lit: 'scopeF', look: {}, scene: 'scope',
    fig: "两个叫 count 的名字",
  },
  {
    kicker: '3.4', title: "传递对象", sub: "形参指向调用者的对象",
    body: `
      <p class="lede">调用函数时，每个形参都绑定到实参所指向的<i>同一个对象</i>。什么也不会被复制。所以，如果函数得到的对象是可以改变的，函数就可以改变它。</p>
      ${pre(T.mutate.code)}
      ${outPre(T.mutate)}
      <p><b>列表</b>（第 4 章）是可以改变的对象。在 <code>add_item</code> 中，<code>items</code> 和 <code>nums</code> 指向同一个列表，<code>items.append(4)</code> 改变了它：调用者能看到那个 4。</p>
      <p><code>replace</code> 则不同：<code>items = [0]</code> 创建一个新列表，并把局部名字 <code>items</code> 重新绑定到它上面。调用者的列表没有变化，而新列表在调用返回时就消失了。图中显示了从这次调用的栈帧发出的两条箭头。</p>
      <p>Python 就是这样传递每一个实参的（“按对象引用传递”）。对于整数、浮点数、字符串和元组这些不能改变的对象，看起来就像传递了一份副本。对于列表、字典和你自己定义的类的对象，函数所做的改变在函数之外也能看到，这很有用，但在无意为之时又是 bug 的来源。</p>`,
    cam: cam('mutate'), lit: 'mutateR', look: {}, scene: 'mutate',
    fig: "改变它，或重新绑定名字",
  },
  {
    kicker: '3.5', title: "调用栈", sub: "函数调用函数",
    body: `
      <p class="lede">一个函数可以调用另一个函数。调用者要等待，它的栈帧被保留，直到它发起的那次调用返回。这样等待着的栈帧构成了<b>调用栈</b>。</p>
      ${pre(T.stack.code)}
      ${outPre(T.stack)}
      <p>图中显示了栈的增长和缩小。<code>print(sum_sq(3, 4))</code> 调用 <code>sum_sq</code>，它的栈帧里有 <code>a</code> 和 <code>b</code>。它又调用 <code>square(3)</code>：在最上面是第三个栈帧，返回 ${sq3} 之后就消失了。接着 <code>square(4)</code> 得到一个全新的栈帧，返回 ${sq4}。<code>sum_sq</code> 把它们相加，返回 ${outLines(T.stack)[0]}。</p>
      <p>最深时，栈上有 ${maxDepth(T.stack)} 个栈帧：全局栈帧、<code>sum_sq</code> 和 <code>square</code>。只有最上面的栈帧在运行。回溯信息（第 1.1 页）就是把这个栈打印出来，从全局栈帧一直到出错的那次调用。</p>`,
    cam: cam('stack'), lit: 'stackF', look: {}, scene: 'stack',
    fig: "栈上的栈帧",
  },
  {
    kicker: '3.6', title: "递归", sub: "调用自己的函数",
    body: `
      <p class="lede"><b>递归</b>函数在规模更小的同一问题上调用它自己。它需要一个<b>基本情形</b>，小到可以直接回答，这样调用才会停下来。</p>
      ${pre(T.fact.code)}
      ${outPre(T.fact)}
      <p><i>n</i>!（<i>n</i> 的阶乘）是 1 × 2 × … × <i>n</i>，且 <i>n</i>! = <i>n</i> × (<i>n</i> − 1)!。图中运行 <code>fact(3)</code>。它还不能回答：它需要 <code>fact(2)</code>，而后者需要 <code>fact(1)</code>，即基本情形，它返回 1。每个等待中的调用都有自己的栈帧和自己的 <code>n</code>：栈上同时有 ${maxDepth(T.fact) - 1} 个 <code>fact</code> 的栈帧。</p>
      <p>然后各层依次返回：<code>fact(1)</code> 得到 ${returns(T.fact, 'fact')[0]}，<code>fact(2)</code> 得到 2 × 1 = ${returns(T.fact, 'fact')[1]}，<code>fact(3)</code> 得到 3 × 2 = ${outLines(T.fact)[0]}。</p>
      ${pre(T.deep.code)}
      ${outPre(T.deep)}
      <p>没有基本情形，调用就永远不会停止。Python 默认允许栈上有 ${limit} 个栈帧（<code>sys.getrecursionlimit()</code>），超过后会引发 <code>${T.deep.err.type}</code>。每个递归函数也都可以改写成循环；当问题本身就是由更小的同类问题组成时，递归最清楚（比如把列表分成两半来排序，第 7 章）。</p>`,
    cam: cam('fact', -0.5, 0.2), lit: 'factF', look: {}, scene: 'fact',
    fig: "fact(3)，深三层的栈帧",
  },
  {
    kicker: '3.7', title: "作为值的函数", sub: "以及对它们的测试",
    body: `
      <p class="lede">函数和其他对象一样，也是对象：有名字指向它，它可以传给另一个函数，可以被存储，也可以被返回。不带括号时，<code>inc</code> 是函数本身；带括号的 <code>inc(5)</code> 则是调用它。</p>
      ${pre(T.higher.code)}
      ${outPre(T.higher)}
      <p><code>apply_twice</code> 接收一个函数 <code>f</code> 并调用它两次：传入 <code>inc</code> 时加 2，得到 ${outLines(T.higher)[0]}；传入内置函数 <code>abs</code> 时，得到 ${outLines(T.higher)[1]}。图中显示 <code>f</code> 与 <code>inc</code> 指向同一个函数对象。</p>
      <p>紧挨在 <code>def</code> 行下面的字符串是<b>文档字符串</b>：它说明这个函数做什么，<code>help(apply_twice)</code> 会显示它。</p>
      <p><code>assert</code> 检查一个条件，如果为假就引发 <code>AssertionError</code>。对答案已知的输入写几个 assert，就是最简单的<b>测试</b>；最后一行悄无声息地通过了。错误的函数则会明显地失败：</p>
      ${pre(T.failing.code)}
      ${outPre(T.failing)}
      <p>要测试普通情形，也要测试边界：零、空、只有一项、负数。</p>`,
    cam: cam('higher'), lit: 'higherR', look: {}, scene: 'higher',
    fig: "作为实参传入的函数",
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});
