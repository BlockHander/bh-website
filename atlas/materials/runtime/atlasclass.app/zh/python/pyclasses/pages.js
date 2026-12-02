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
    kicker: "第 6 章", title: "类与异常", sub: "创建你自己的类型",
    body: `
      <p class="lede"><b>类</b>定义一种新的对象类型：每个对象保存什么数据，能做什么。由它创建的每个对象是一个<b>实例</b>，有自己的<b>属性</b>。</p>
      ${pre(T.account.code)}
      ${outPre(T.account)}
      <p><code>Account("Ada")</code> 创建一个新的、空的 Account 对象，并对它调用 <code>__init__</code> 方法，其中 <code>self</code> 指向这个新对象，<code>owner</code> 是 "Ada"。<code>self.owner = owner</code> 在该对象上存储一个属性。图中把每个对象画成一块写着其属性的纸板。</p>
      <p><code>a</code> 和 <code>b</code> 是同一个类的两个独立对象，所以 <code>a.deposit(50)</code> 只改变 <code>a</code> 的余额：程序打印出 ${aBal} 和 ${bBal}。</p>
      <p>类把数据和处理这些数据的函数（即它的<b>方法</b>）捆绑在一起，所以使用 Account 的代码只需调用 <code>deposit</code>，不必知道余额是怎样存储的。这就是<b>封装</b>，也是<b>面向对象编程</b>的开端。</p>`,
    cam: cam('account'), lit: 'accountH', look: {}, scene: 'account',
    fig: "两个账户，一个类",
  },
  {
    kicker: '6.1', title: "self 与方法", sub: "方法所作用的对象",
    body: `
      <p class="lede"><b>方法</b>是定义在类中的函数。在对象上调用它，如 <code>c.tick()</code>，会把该对象作为第一个参数传入，按惯例这个参数叫 <code>self</code>。</p>
      ${pre(T.counter.code)}
      ${outPre(T.counter)}
      <p><code>c.tick()</code> 和 <code>Counter.tick(c)</code> 是同一次调用：Python 在 <code>c</code> 所属的类中找到 <code>tick</code>，并把 <code>c</code> 作为 <code>self</code> 传入。图中显示了这次调用的栈帧，其中 <code>self</code> 的箭头指向该对象，所以 <code>self.n += 1</code> 改变的是 <code>c</code> 的属性。调用两次后结果是 ${outLines(T.counter)[0]}。</p>
      ${pre(T.noself.code)}
      ${outPre(T.noself)}
      <p>在方法的参数中漏写 <code>self</code> 是常见的错误：调用仍然会传入该对象，却没有参数来接收它。在方法内部，要通过 <code>self</code> 访问对象的属性和其他方法：单独的 <code>n</code> 只是一个局部名字。</p>`,
    cam: cam('counter'), lit: 'counterF', look: {}, scene: 'counter',
    fig: "self 就是那个对象",
  },
  {
    kicker: '6.2', title: "特殊方法", sub: "打印和比较你的对象",
    body: `
      <p class="lede">名字以两个下划线开头并以两个下划线结尾的方法是<b>特殊方法</b>（也叫“双下划线”方法）。Python 会替你调用它们：创建对象时调用 <code>__init__</code>，打印对象时调用 <code>__str__</code>，<code>==</code> 调用 <code>__eq__</code>。</p>
      ${pre(T.point.code)}
      ${outPre(T.point)}
      <p><code>print(p)</code> 调用 <code>p.__str__()</code> 并打印出 ${ptStr}。<code>p == q</code> 调用 <code>p.__eq__(q)</code>，它比较坐标：结果是 ${ptEq}。但 <code>p is q</code> 是 ${ptIs}：图中显示的是两个值相等、但不是同一个对象的对象。</p>
      ${pre(T.repr.code)}
      ${outPre(T.repr)}
      <p>没有 <code>__eq__</code> 时，<code>==</code> 退回到 <code>is</code>，所以两个看起来相等的对象比较结果为 False；没有 <code>__str__</code> 时，对象打印出来是 <code>&lt;__main__.Plain object at 0x…&gt;</code>。其他的还有：用于 <code>len()</code> 的 <code>__len__</code>，用于 <code>&lt;</code>（因而也用于排序）的 <code>__lt__</code>，以及用于 <code>+</code> 的 <code>__add__</code>。</p>`,
    cam: cam('point'), lit: 'pointH', look: {}, scene: 'point',
    fig: "相等，但不是同一个",
  },
  {
    kicker: '6.3', title: "类属性与实例属性", sub: "共享的，还是各自独有的",
    body: `
      <p class="lede">在类体中、所有方法之外赋值的名字是<b>类属性</b>，由所有实例共享。通过 <code>self</code> 设置的属性是<b>实例属性</b>，每个对象各有一套。</p>
      ${pre(T.dogs.code)}
      ${outPre(T.dogs)}
      <p>查找 <code>a.kind</code> 时，先检查 <code>a</code> 自己的属性，没有找到 <code>kind</code>，就继续到类中去找：得到 ${dA}。<code>b.kind = "robot"</code> 不会改变类；它给 <code>b</code> 添加了一个自己的实例属性，把类的属性遮住了。所以 <code>b.kind</code> 是 ${dB}，而 <code>Dog.kind</code> 仍然是 ${dC}。图中把类连同它的属性画在两只狗的上方。</p>
      <p>类属性适合用来存放所有实例共享的常量。如果类属性是列表，它同样是共享的，所以对它执行 <code>self.items.append(x)</code> 会改变每个实例的列表：应在 <code>__init__</code> 中给每个实例各建一个自己的列表。</p>`,
    cam: cam('dogs'), lit: 'dogsH', look: {}, scene: 'dogs',
    fig: "类，和两只狗",
  },
  {
    kicker: '6.4', title: "继承", sub: "基于另一个类构建的类",
    body: `
      <p class="lede">一个类可以从另一个类<b>继承</b>：<code>class Square(Shape)</code> 得到 Shape 的所有方法，还可以添加自己的方法，或用新版本<b>重写</b>它们。</p>
      ${pre(T.shapes.code)}
      ${outPre(T.shapes)}
      <p><code>Square.__init__</code> 调用 <code>super().__init__("square")</code>，在同一个对象上运行 Shape 的初始化，然后再添加 <code>side</code>。图中抓住了这一刻：栈上有两个 <code>__init__</code> 栈帧，两者的 <code>self</code> 都指向同一个新对象。</p>
      <p><code>s.describe()</code> 不在 Square 中，所以 Python 在 Shape 中找到它。在其内部，<code>self.area()</code> 再次在对象上查找 <code>area</code>，从它自己的类 Square 开始，找到了重写的版本：${outLines(T.shapes)[0]}。Shape 的方法能为每一种形状调用正确的版本，这就是<b>多态</b>。</p>
      ${pre(T.mro.code)}
      ${outPre(T.mro)}
      <p>B 是一个 A：<code>isinstance(B(), A)</code> 是 ${mro[1]}。反过来则是 ${mro[3]}。“是一个”的关系用继承；对于“有一个”（汽车有发动机），则把另一个对象存为属性。</p>`,
    cam: cam('shapes', 0, 0.1, 31), lit: 'shapesF', look: {}, scene: 'shapes',
    fig: "在同一个对象上调用 super().__init__",
  },
  {
    kicker: '6.5', title: "处理异常", sub: "try 和 except",
    body: `
      <p class="lede">运行时的错误会引发<b>异常</b>，除非有代码捕获它，否则程序就会结束。可能出错的代码放在 <code>try</code> 块中；如果发生了异常，对应该异常类型的 <code>except</code> 块就会运行。</p>
      ${pre(T.catch.code)}
      ${outPre(T.catch)}
      <p><code>int("x")</code> 引发 <code>ValueError</code>。<code>try</code> 块的其余部分被跳过，匹配的 <code>except</code> 运行，循环继续，所以总和是 ${outLines(T.catch).at(-1)}。图中高亮的那一行从出错的行直接跳到 <code>except</code>。</p>
      ${pre(T.finally.code)}
      ${outPre(T.finally)}
      <p><code>finally</code> 块总会运行，即使 <code>try</code> 已经 return：每次调用在返回值之前都会打印“checked”，所以两行输出都在 ${fin.at(-1)} 之前。（位于各个 except 之后的 <code>else</code> 块，只有在没有引发任何异常时才运行。）</p>
      ${pre(T.uncaught.code)}
      ${outPre(T.uncaught)}
      <p>只捕获你预料到、并且能够处理的异常，并按名字指明：这里的错误是 <code>IndexError</code>，<code>except KeyError</code> 与它不匹配，所以它没有被捕获。裸的 <code>except:</code> 还会把真正的 bug 一起掩盖掉。</p>`,
    cam: cam('catch'), lit: 'catchC', look: {}, scene: 'catch',
    fig: "跳过出错的部分",
  },
  {
    kicker: '6.6', title: "引发异常", sub: "拒绝不合法的输入",
    body: `
      <p class="lede">你自己的代码可以用 <code>raise</code> 来发出错误信号，给出异常类型和一条消息。它会像 <code>return</code> 一样立即结束函数，但调用者得到的是一个异常，而不是一个值。</p>
      ${pre(T.raise.code)}
      ${outPre(T.raise)}
      <p>第一次调用返回 7。第二次要取的金额超过了余额，所以 <code>withdraw</code> 引发 <code>ValueError</code>：它的栈帧消失了，对 <code>left</code> 的赋值根本没有发生，调用者的 <code>except</code> 捕获了它。<code>as e</code> 绑定这个异常，打印它会输出它的消息。<code>left</code> 仍然是 ${outLines(T.raise).at(-1)}。</p>
      <p>引发异常比返回 −1 这样的特殊值更好，因为调用者可能忘记检查那个值。选择合适的类型：值不合法用 <code>ValueError</code>，类型错误用 <code>TypeError</code>。程序也可以定义自己的异常，写成继承自 <code>Exception</code> 的类。</p>`,
    cam: cam('raise'), lit: 'raiseF', look: {}, scene: 'raise',
    fig: "被调用者捕获的异常",
  },
  {
    kicker: '6.7', title: "一切皆对象", sub: "包括函数和类",
    body: `
      <p class="lede">在 Python 中，每个值都是有类型的对象，整数和字符串是，函数和类也是。这就是为什么同一幅图——名字加上指向对象的箭头——能描述本书中的每一个程序。</p>
      ${pre(T.objects.code)}
      ${outPre(T.objects)}
      <p><code>p</code> 的类型是类 ${ty0}。对象创建之后还可以再添加属性，这里的 <code>p.name</code> 就是这样（这是可行的，不过在 <code>__init__</code> 中设置所有属性更清楚）。<code>f = len</code> 为内置函数起了另一个名字，它的类型是 ${ty1}；<code>f(p.name)</code> 调用它，得到 ${ln}。类 <code>Pet</code> 本身也是对象，类型是 ${ty2}。</p>
      ${pre(T.attrs.code)}
      ${outPre(T.attrs)}
      <p>就连整数也有方法。<code>dir(x)</code> 列出对象的属性，<code>help(x)</code> 解释它们：这是了解一个陌生对象能做什么的最快办法。</p>`,
    cam: cam('objects'), lit: 'objectsH', look: {}, scene: 'objects',
    fig: "一个对象，一个函数，一个类",
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});
