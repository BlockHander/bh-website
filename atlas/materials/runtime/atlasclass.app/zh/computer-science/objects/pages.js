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
    kicker: "第1章", title: "使用对象和方法", sub: "值、引用，以及使用它们的方法",
    body: `
      <p class="lede">变量是内存中一个有名字的盒子。<b>基本类型</b>变量保存它的值；<b>引用</b>变量保存<b>对象</b>的位置。</p>
      ${pre(R.lines, ['', `copy 得到自己的 ${R.score}`, `score 仍然是 ${R.score}`, "一个引用", "同一个引用"])}
      <p>图中运行了这几行代码。${code("copy = score")} 把值 ${R.score} 复制到第二个盒子里，所以当 ${code('copy')} 变成 ${R.later} 时，${code('score')} 不受影响。${code('name')} 里根本没有字符：它的盒子里是一支（红色的）箭头，指向内存别处创建的 String 对象。${code("other = name")} 复制的是箭头，而不是对象：两支箭头，一个对象。</p>
      <p>这个区别贯穿整个 Java，也贯穿本章：变量里保存什么，方法接收什么、返回什么，${code('new')} 创建出什么，以及为什么 String 一旦创建就不会改变。</p>
      <p>本章是 AP 计算机科学 A 的第 1 单元，<b>使用对象和方法</b>，占选择题得分的 15–25%：编译与错误（1.1），类型、表达式与赋值（1.2–1.6），库、文档与方法（1.7–1.11），对象及其创建（1.12–1.14）以及 String（1.15）。考试的 42 道选择题附有 Java Quick Reference，其中列出了考试可能用到的每个库方法；第一道自由回答题要调用 String 方法。</p>`,
    cam: cam('refs', -0.2, 0.3), lit: 'refs', look: {}, scene: 'refs',
    fig: "基本类型与引用",
  },
  {
    kicker: '1.1', title: "算法、程序和编译器", sub: "以及三种错误",
    body: `
      <p class="lede"><b>算法</b>是完成一项任务或解决一个问题的分步过程。它可以用文字写出，画成图，或写成程序。</p>
      <p><b>顺序结构</b>把步骤按先后排列，它们一次执行一步：除非有东西改变执行流程，Java 方法会自上而下执行其中的语句。</p>
      <p>代码可以用任何文本编辑器编写，但大多数程序员使用<b>集成开发环境</b>（IDE），它提供编写、编译和运行代码的工具。<b>编译器</b>检查源代码中的某些错误并进行翻译；Java 的编译器生成字节码，由 Java 虚拟机（JVM）运行。编译器发现的错误必须修正，程序才能运行。</p>
      <p>图中让三个程序沿着生产线通过，每个程序有一种错误。</p>
      ${pre(syn.lines, ["缺少 ;"])}
      <p><b>语法错误</b>违反了语言的规则。编译器能发现它（${code(syn.msg)}），程序不会运行。</p>
      ${pre(exc.lines)}
      <p><b>运行时错误</b>发生在程序运行期间，通常会使程序异常终止。这个错误是一个<b>异常</b>：编译器没有检测到的错误，它会打断正常的执行流程（${code(exc.msg)}）。</p>
      ${pre(lgc.lines, ['', `prints ${lgc.out}`])}
      <p><b>逻辑错误</b>能通过编译并运行，但行为不正确：${lgc.lines[0].match(/\((.*)\)/)[1].replace(' + ', ' and ')} 的平均值应该是 ${lgc.want}。只有用特定数据<b>测试</b>并与预期结果比较，才能发现它。（它为什么输出 ${lgc.out}：见第 1.3 页。）</p>`,
    cam: cam('compile', 0, 0.6, 30.5), lit: 'compiler', look: {}, scene: 'compile',
    fig: "先编译，再运行",
  },
  {
    kicker: '1.2', title: "变量和数据类型", sub: "int、double、boolean 和引用",
    body: `
      <p class="lede"><b>数据类型</b>是一组值以及对这些值的操作。每种类型要么是<b>基本类型</b>，要么是<b>引用类型</b>。</p>
      <p>本课程用到三种基本类型，用于数字和布尔值：</p>
      ${tbl(['type', 'values', 'examples'], [["<code>int</code>", 'integers', '<code>7</code>, <code>-40</code>, <code>0</code>'], ["<code>double</code>", "实数", '<code>2.5</code>, <code>7.0</code>, <code>-0.01</code>'], ["<code>boolean</code>", "<code>true</code> or <code>false</code>", "<code>true</code>"]])}
      <p>Java 还有另外五种基本类型（<code>long</code>、<code>short</code>、<code>byte</code>、<code>float</code>、<code>char</code>）；它们不在课程和考试范围内。凡不是基本类型的，例如 String，都是对象，其类型是<b>引用类型</b>。</p>
      <p><b>变量</b>是保存一个值的存储位置，该值可以在程序运行期间改变。每个变量都有<b>名称</b>和<b>类型</b>，基本类型的变量保存该类型的值。</p>
      ${pre(M.TYPES.map(t => t.line), M.TYPES.map(t => t.error ? "无法编译" : t.lit !== t.stored ? `stores ${t.stored}` : ''))}
      <p>int 可以放进 double：${code("double w = 7;")} 存入 ${M.TYPES[3].stored}。double 放不进 int，所以 ${code("int m = 2.5;")} 是编译错误：<i>${M.TYPE_ERR}</i>。</p>
      <p>根据值可能的范围选择类型：学生人数是 <code>int</code>，价格或平均值是 <code>double</code>，灯是否亮着是 <code>boolean</code>。</p>`,
    cam: cam('types', -0.2, 0.6), lit: 'typed', look: {}, scene: 'types',
    fig: "有类型的变量",
  },
  {
    kicker: '1.3', title: "输出和字符串字面量", sub: "print、println 和转义序列",
    body: `
      <p class="lede"><code>System.out.print</code> 和 <code>System.out.println</code> 在屏幕上显示信息。<code>println</code> 之后光标移到新的一行；<code>print</code> 则让光标留在原处。</p>
      <p><b>字面量</b>是固定值在代码中的表示：<code>7</code>、<code>2.5</code>、<code>true</code>。<b>字符串字面量</b>是用双引号括起来的字符序列：<code>"CSA"</code>。</p>
      <p>有些字符不能直接输入在引号内。<b>转义序列</b>以反斜杠开头，具有特殊含义。本课程用到三个：</p>
      ${tbl(["转义序列", 'means'], [['<code>\\"</code>', "双引号"], ['<code>\\\\</code>', "反斜杠"], ["<code>\\n</code>", "换行"]])}
      ${pre(M.PRINT)}
      <p>随后控制台显示（图中会逐字打出）：</p>
      ${out(M.consoleAt(M.PRINT.length))}
      <p>第一个 <code>print</code> 让光标停在 <code>AP </code> 之后，所以 <code>CSA</code> 落在同一行。在最后一行中，<code>\\\\</code> 输出一个反斜杠，<code>\\n</code> 在字符串中间开始新的一行。</p>`,
    cam: cam('print', -0.2, 0.8), lit: 'console', look: {}, scene: 'print',
    fig: "控制台",
  },
  {
    kicker: '1.3', title: "算术表达式", sub: "int 除法、余数和优先级",
    body: `
      <p class="lede">算术表达式把数值、变量与运算符 <code>+</code>、<code>-</code>、<code>*</code>、<code>/</code> 和 <code>%</code> 组合在一起。两个 <code>int</code> 值运算得到 <code>int</code>；至少有一个 <code>double</code> 则得到 <code>double</code>。</p>
      ${pre(A.lines, A.out)}
      <p>两个 int 相除只保留商的<b>整数部分</b>：${A.a} 个方块可以分成 ${A.q} 个整组，每组 ${A.b} 个。<b>取余运算符</b> <code>%</code> 给出剩下的部分：${A.r}。除法中有 double 时，结果就是商本身，${A.out[2]}。（<code>%</code> 在本课程中只用于 <code>a ≥ 0</code> 且 <code>b &gt; 0</code> 的情形。）</p>
      <p><b>优先级</b>：<code>*</code>、<code>/</code> 和 <code>%</code> 先于 <code>+</code> 和 <code>-</code> 运算；优先级相同的运算符从左到右进行；括号会改变组合方式。编译器在编译时就按这种方式把值和它们的运算符组合起来。</p>
      ${tbl(['expression', 'value'], M.PREC.map(([e, v]) => [code(e), code(v)]))}
      <p>在 <code>1 / 2 * 4.0</code> 中，<code>1 / 2</code> 是 int 除法，在 double 出现之前就已经是 ${M.idiv(1, 2)}。</p>
      <p>用 int 类型的零去除一个 int，在该行运行时会抛出 <b>ArithmeticException</b>。（用 double 除以零，以及由此产生的特殊 double 值，不在课程范围内。）</p>`,
    cam: cam('arith', -0.2, 0.4), lit: 'blocks', look: {}, scene: 'arith',
    fig: "17 个分成每组 5 个",
  },
  {
    kicker: '1.4', title: "赋值语句和输入", sub: "右边的值，存入左边",
    body: `
      <p class="lede"><b>赋值运算符</b> <code>=</code> 把右边的表达式计算成一个值，存入左边的变量。</p>
      <p>变量在表达式中使用之前必须先有值，并且该值的类型必须兼容。第一次赋值称为<b>初始化</b>。之后每次赋值都会替换原来的值：旧值就消失了。</p>
      ${pre(M.SWAP.lines, M.SWAP.lines.map((_, k) => { const m = M.swapAfter(k); return Object.entries(m).map(([v, x]) => `${v} ${x}`).join(', '); }))}
      <p>所以交换两个变量需要第三个变量。没有 <code>temp</code>，<code>a = b</code> 会在 b 拿到 a 原来的值 ${M.SWAP.a} 之前把它毁掉。图中把每份副本从一个盒子移到另一个盒子：来源盒子保留它的值。</p>
      <p>程序运行时，表达式会被计算成一个值，这个值有类型：<code>a + b</code> 是 <code>int</code>，<code>a + 0.5</code> 是 <code>double</code>。像 <code>count = count + 1</code> 这样的语句不是等式；它读取 count，加 1，再把结果存回去。</p>
      <p>引用变量可以被赋予新对象或 <code>null</code>。字面量 <b><code>null</code></b> 表示该引用不与任何对象关联。</p>
      <p>表达式内部的赋值，例如 <code>a = b = 4;</code>，不在课程范围内。</p>
      <p><b>输入</b>可以是触觉、音频、视觉或文本形式。<code>Scanner</code> 类是读取键盘输入文本的一种方式；考试不会考查任何特定形式的用户输入。</p>`,
    cam: cam('assign', -0.2, 0.6), lit: 'copy', look: {}, scene: 'assign',
    fig: "一次交换",
  },
  {
    kicker: '1.5', title: "类型转换", sub: "截断、拓宽和四舍五入",
    body: `
      <p class="lede">类型转换运算符 <code>(int)</code> 和 <code>(double)</code> 把一个值从一种基本类型转换为另一种。</p>
      <p>把 double 转换为 int 会<b>截断</b>：小数点后的数字被去掉，因此无论正负，值都向零靠拢。</p>
      ${tbl(['expression', 'value'], M.CASTEX.map(([e, v]) => [code(e), code(v)]))}
      <p>类型转换作用于紧跟在它后面的值。<code>(double) 7 / 2</code> 先把 7 转换为 double，再按 double 相除；<code>(double) (7 / 2)</code> 先做 int 除法，再转换其结果 ${M.CASTEX[4][1]}。</p>
      <p>有些代码会自动把 int <b>拓宽</b>为 double：在 <code>1 + 2.5</code> 中，以及把 int 存入 double 变量时（第 1.2 页）。</p>
      <p>要把 double <b>四舍五入</b>到最接近的整数，先把它向远离零的方向移动半个单位，再截断：用 <code>(int) (x + 0.5)</code> 处理非负的 <code>x</code>，用 <code>(int) (x - 0.5)</code> 处理负的 <code>x</code>。</p>
      ${tbl(['x', "(int) x", 'rounded'], M.CASTS.map(x => [code(x), code(M.trunc(x)), code(M.round(x))]))}
      <p>图中对其中每个值做类型转换：红色表示向零截断；蓝色表示先移动半个单位，再截断。</p>`,
    cam: cam('cast', -0.2, 0.6), lit: 'trunc', look: {}, scene: 'cast',
    fig: "截断与四舍五入",
  },
  {
    kicker: '1.5', title: "变量的取值范围", sub: "整数溢出和舍入误差",
    body: `
      <p class="lede"><code>int</code> 存储在固定大小的内存中，${M.INT.bytes} 个字节，所以它有取值范围：从 <code>Integer.MIN_VALUE</code> 到 <code>Integer.MAX_VALUE</code>，包含两端。</p>
      ${tbl(['constant', 'value'], [["<code>Integer.MAX_VALUE</code>", code(M.INT.max)], ["<code>Integer.MIN_VALUE</code>", code(M.INT.min)]])}
      ${pre(M.OVF.lines, M.OVF.lines.map((_, k) => `n 为 ${M.ovfAfter(k)}`))}
      <p>如果某个表达式的结果会超出 int 的范围，就会发生<b>整数溢出</b>。结果是范围内的某个 int，但不是预期的值：<code>MAX_VALUE</code> 加一得到 <code>MIN_VALUE</code>。图中把这些 int 画成一个环（未按比例），接缝在顶部。不会有任何错误信息；程序带着错误的数继续运行。</p>
      <p>double 的限制不同。double 也存储在固定大小的内存中，所以比它能容纳的更精确的结果，会被舍入为它能表示的最接近的值：这就是<b>舍入误差</b>。</p>
      ${pre([`System.out.println(${M.ROUNDOFF.a} + ${M.ROUNDOFF.b});`], [M.ROUNDOFF.sum])}
      <p>${M.ROUNDOFF.a} 和 ${M.ROUNDOFF.b} 都没有精确的二进制形式，这些微小的误差在和中显现出来。要避免舍入误差，尽量使用 int 值：金额用分来计，而不是用元。（能避免舍入误差的特殊十进制类型不在课程范围内。）</p>`,
    cam: cam('overflow', -0.2, 0.4), lit: 'n', look: {}, scene: 'overflow',
    fig: "int 环",
  },
  {
    kicker: '1.6', title: "复合赋值运算符", sub: "+=、−=、*=、/=、%=、++ 和 −−",
    body: `
      <p class="lede"><b>复合赋值运算符</b>先对变量的值和右边的值做算术运算，再把结果赋给该变量。</p>
      <p><code>score += 5</code> 的作用与 <code>score = score + 5</code> 相同。<code>-=</code>、<code>*=</code>、<code>/=</code> 和 <code>%=</code> 同理；对 int 使用 <code>/=</code> 是 int 除法。</p>
      <p><b>后置自增</b>运算符 <code>++</code> 给数值变量加 1 并存回；<b>后置自减</b>运算符 <code>--</code> 减 1。</p>
      ${pre(C.lines, C.vals.map(v => `score 为 ${v}`))}
      <p>图中运行这几行，并把每个值记在一条纸带上。在纸上也这样追踪：一行，一个新值。</p>
      <p>前置形式（<code>++x</code>）以及出现在其他表达式内部的自增（<code>arr[x++]</code>）不在课程范围内。</p>`,
    cam: cam('compound', -0.2, 0.6), lit: 'score', look: {}, scene: 'compound',
    fig: "一个变量，多次赋值",
  },
  {
    kicker: '1.7–1.8', title: "库、API 和注释", sub: "使用不是你写的类",
    body: `
      <p class="lede"><b>库</b>是类的集合。<b>应用程序编程接口</b>（API）规格说明告诉程序员如何使用这些类。</p>
      <p><b>类</b>定义一种引用类型。库中的类被分组到<b>包</b>中：String 和 Math 在 <code>java.lang</code> 中，Scanner 和 ArrayList 在 <code>java.util</code> 中。无需看到代码就可以用现有的类创建对象；使它们可用的是它们的文档。</p>
      <p>类的<b>属性</b>是与它相关的数据，存储在变量中：比如 String 的字符。它的<b>行为</b>是它的实例能做的事，或可以对它们做的事，由<b>方法</b>定义：<code>length()</code>、<code>substring</code>。</p>
      <p><b>注释</b>向原作者和其他人解释代码。编译器会忽略它们，它们也从不运行。Java 有三种注释：</p>
      ${pre(['// a comment to the end of the line', '/* a block of comment,', "   over several lines */", '/** a Javadoc comment, used to make API documentation */'])}
      <p>图中从书架上取下 String，并打开它的 <code>substring</code> 文档。</p>
      <p><b>前置条件</b>必须在方法运行之前为真，方法才能按预期工作。方法并不需要检查它：调用 <code>substring</code> 时让 <code>to</code> 超出末尾就违反了前置条件，结果是抛出异常，而不是一个客气的答案。</p>
      <p><b>后置条件</b>必须在方法运行之后始终为真。它描述结果：返回什么，或之后对象各属性的值。</p>`,
    cam: cam('api', -0.2, 0.3), lit: 'doc', look: {}, scene: 'api',
    fig: "库及其文档",
  },
  {
    kicker: '1.9', title: "方法签名", sub: "参数、实参、返回值",
    body: `
      <p class="lede"><b>方法</b>是一个有名字的代码块，只有被调用时才运行。<b>代码块</b>是花括号中的任何代码。</p>
      <p><b>过程抽象</b>：你可以在不知道方法如何编写的情况下使用它，只需知道它做什么。它的头部告诉你需要什么：</p>
      ${pre(["public static double pow(double base, double exponent)"])}
      <p><b>参数</b>是在头部声明、在方法内部使用的变量（<code>base</code>、<code>exponent</code>）。<b>方法签名</b>是方法名加上按顺序排列的参数类型列表：<code>pow(double, double)</code>。没有参数的方法，列表为空：<code>length()</code>。</p>
      <p><b>实参</b>是调用方法时传入的值。实参的个数和顺序必须与参数相匹配。它们是<b>按值</b>传递的：每个参数一开始都是其实参的副本。图中，${P.base} 和 ${P.exp} 变成了副本 ${P.args[0]} 和 ${P.args[1]}。</p>
      ${pre(P.lines, ['', P.r])}
      <p><b>非 void</b> 方法会返回其返回类型的值；要使用它，就把它存入变量，或用在表达式中。<b>void</b> 方法不返回任何东西，所以它不能成为表达式的一部分：<code>int x = System.out.println(5);</code> 无法编译。</p>
      <p>当多个方法同名但签名不同时，这些方法被<b>重载</b>：<code>Math.abs(int)</code> 和 <code>Math.abs(double)</code>。由实参决定运行哪一个。</p>
      <p>调用会打断语句序列：先运行该方法的语句，当最后一条（或 <code>return</code>）运行完后，控制回到调用之后的位置。</p>`,
    cam: cam('method', -0.2, 0.4), lit: 'pow', look: {}, scene: 'method',
    fig: "方法就像一台机器",
  },
  {
    kicker: '1.10–1.11', title: "类方法和 Math 类", sub: "静态方法，以及 Math.random()",
    body: `
      <p class="lede"><b>类方法</b>属于类，而不属于任何一个对象。它们的头部有关键字 <code>static</code>，调用时用类名加点运算符：<code>Math.sqrt(2.0)</code>。在定义它们的类内部，可以省略类名。</p>
      <p><b>Math</b> 类在 <code>java.lang</code> 中，所以不用导入就可以使用，并且它只有类方法。Java Quick Reference 列出了五个：</p>
      ${tbl(['method', 'returns'], [["<code>static int abs(int x)</code>", "int 的绝对值"], ["<code>static double abs(double x)</code>", "double 的绝对值"], ["<code>static double pow(double base, double exponent)</code>", "base 的 exponent 次幂"], ["<code>static double sqrt(double x)</code>", "非负平方根"], ["<code>static double random()</code>", "一个 ≥ 0.0 且 &lt; 1.0 的 double"]])}
      <p><code>Math.random()</code> 的范围包含 0.0（<b>闭</b>端点）而不含 1.0（<b>开</b>端点）。通过算术运算和类型转换，可以把它调整到你想要的范围：</p>
      ${pre([RD.line])}
      <p>图中分步做了这件事。<code>* ${RD.n}</code> 把 [0.0, 1.0) 拉伸为 [0.0, ${RD.n}.0)。<code>(int)</code> 把每一部分截断为 0, 1, …, ${RD.n - 1}：共 ${RD.n} 个相等的部分，所以有 ${RD.n} 个等可能的值。<code>+ ${RD.lo}</code> 把它们平移为 ${RD.lo}, …, ${RD.lo + RD.n - 1}。一般地，<code>(int) (Math.random() * count) + low</code> 给出 <code>count</code> 个 int 中的一个，这些 int 从 <code>low</code> 开始。</p>
      <p>它的 ${RD.k} 次投掷结果为 ${rollCounts.map((n, i) => `${n} on ${i + RD.lo}`).join(', ')}：等可能并不意味着短期内出现的次数也相等。</p>`,
    cam: cam('random', -0.2, 0.3), lit: 'range', look: {}, scene: 'random',
    fig: "Math.random()，缩放并平移",
  },
  {
    kicker: '1.12', title: "对象：类的实例", sub: "蓝图及其制造出的东西",
    body: `
      <p class="lede"><b>类</b>是对象的属性和行为的正式实现，即蓝图。<b>对象</b>是类的一个具体<b>实例</b>，对这些属性有自己的值。</p>
      <p>图中使用了一个假设的类 Book，它有两个属性（书名和页数）和两个行为（<code>getTitle()</code> 和 <code>getPages()</code>）。由它制出的每本 Book 都有自己的书名和页数：${M.BOOKS.map(b => `"${b.title}", ${b.pages}`).join('; ')}。</p>
      <p>相关的类可以把共同的属性和行为放进同一个类，即<b>超类</b>，从而共享它们。扩展它的类，即<b>子类</b>，无需重复编写就能使用这些属性和行为：这是一种<b>继承</b>关系。（设计和编写继承不在课程范围内。）</p>
      <p>Java 中的每个类都是 <b>Object</b> 类的子类，所以每个对象都有 <code>toString()</code> 和 <code>equals</code> 之类的方法。</p>
      <p>引用类型的变量保存一个<b>对象引用</b>，可以把它看成对象的内存地址：就是图中的箭头，而不是对象本身。</p>
      ${pre(["Book b;", "String s;"], ["b 可以保存指向 Book 的引用", "s 可以保存指向 String 的引用"])}`,
    cam: cam('blueprint', -0.2, 0.4), lit: 'class', look: {}, scene: 'blueprint',
    fig: "类及其对象",
  },
  {
    kicker: '1.13', title: "对象的创建和存储", sub: "new、构造方法和 null",
    body: `
      <p class="lede">对象用关键字 <b><code>new</code></b> 加上对该类某个<b>构造方法</b>的调用来创建。</p>
      <p>构造方法与它的类同名。它的<b>签名</b>是这个名字加上按顺序排列的参数类型列表；它的头部列出参数的类型和名称。假设的 Book 的文档列出了：</p>
      ${pre(M.BOOK_DOC)}
      <p>两个签名不同的构造方法：这些构造方法被<b>重载</b>，由实参决定调用哪一个。<code>new Book("${B0.title}")</code> 调用的是第二个。</p>
      ${pre(M.NEWOBJ)}
      <p>图中按顺序运行第一行：<code>new</code> 为 Book 分配内存；构造方法运行，其参数设置属性的初始值；然后指向新对象的引用被存入 <code>b</code>。与方法调用一样，构造方法调用会打断语句序列，其最后一条语句运行完后，控制回到调用之后。</p>
      <p>构造方法的实参在个数和顺序上必须与参数类型兼容，并按值传递：<code>new Book(${B0.pages}, "${B0.title}")</code> 无法编译，因为没有哪个构造方法先接收 int 再接收 String。</p>
      <p>引用类型的变量保存一个对象引用，如果没有对象，则保存 <code>null</code>：<code>c</code> 不指向任何东西。</p>`,
    cam: cam('newobj', -0.2, 0.4), lit: 'nobj', look: {}, scene: 'newobj',
    fig: "new Book(…)",
  },
  {
    kicker: '1.14', title: "调用实例方法", sub: "点运算符和 null",
    body: `
      <p class="lede"><b>实例方法</b>在类的对象上调用，写法是对象名、点运算符和方法：<code>b.getPages()</code>。</p>
      ${pre(M.CALL, [`p 为 ${B0.pages}`, 'NullPointerException'])}
      <p>这次调用顺着 <code>b</code> 中的引用找到它的对象，在该对象上运行 <code>getPages()</code>，返回的 int（${B0.pages}）被存入 <code>p</code>。换一个 Book 对象，会给出它自己的页数。</p>
      <p><code>c</code> 是 <code>null</code>：没有可以顺着箭头找到的对象。对 null 引用调用方法，在该行运行时会抛出 <b>NullPointerException</b>。它能通过编译：编译器只检查 Book 有没有 <code>getPages()</code>。</p>
      <p>对比第 1.10 页的类方法：<code>Math.sqrt(x)</code> 在类上调用；<code>s.length()</code> 在某一个 String 对象上调用，只回答这个字符串自己的情况。</p>`,
    cam: cam('call', -0.2, 0.3), lit: 'callpt', look: {}, scene: 'call',
    fig: "通过引用进行的调用",
  },
  {
    kicker: '1.15', title: "String 对象", sub: "不可变；连接会产生新对象",
    body: `
      <p class="lede"><b>String</b> 对象表示一个字符序列。它可以由字符串字面量 <code>"cat"</code> 创建，也可以用构造方法 <code>new String("cat")</code> 创建。String 在 <code>java.lang</code> 中，默认可用。</p>
      <p>String 对象是<b>不可变的</b>：一旦创建，它的字符就永远不会改变。在 String 上调用的方法不会改变它；它们返回新的值。</p>
      ${pre(M.CONCAT_RUN.map(r => r.line), M.CONCAT_RUN.map(r => `${r.v} 是“${r.s}”`))}
      <p><code>+</code> 和 <code>+=</code> 把 String <b>连接</b>起来，生成一个<b>新的</b> String 对象。图中，<code>s = s + "s"</code> 生成“${M.CONCAT_RUN[1].s}”并让 s 指向它；“${M.CONCAT_RUN[0].s}”对象仍然完全是“${M.CONCAT_RUN[0].s}”。</p>
      <p>基本类型与 String 连接时会被转换为 String。<code>+</code> 从左到右进行，所以 String 最先出现的位置很重要：在 <code>${M.CONCAT_RUN[2].line.split(' = ')[1].slice(0, -1)}</code> 中，每个数都作为文本接上去；在 <code>${M.CONCAT_RUN[3].line.split(' = ')[1].slice(0, -1)}</code> 中，先把 1 + 2 作为 int 相加。</p>
      <p>任何对象都可以与 String 连接：Java 会调用该对象的 <code>toString</code> 方法，每个类都从 Object 继承了它，它返回表示该对象的字符串。子类经常<b>重写</b>它（一个与超类中签名相同、行为自定的 public 方法）；编写这样的重写不在课程范围内。</p>`,
    cam: cam('concat', -0.2, 0.5), lit: 'sobjs', look: {}, scene: 'concat',
    fig: "连接产生一个新对象",
  },
  {
    kicker: '1.15', title: "String 方法", sub: "索引、length、substring、indexOf",
    body: `
      <p class="lede">String 的字符有<b>索引</b>，从 0 到比其长度小 1。使用超出这个范围的索引会抛出 <b>StringIndexOutOfBoundsException</b>。</p>
      <p>Java Quick Reference 列出了这些 String 方法（以及构造方法；<code>split</code> 与文本文件一起出现，在主题 4.6）：</p>
      ${tbl(['method', 'returns'], [["<code>int length()</code>", "字符的个数"], ["<code>String substring(int from, int to)</code>", "从索引 <code>from</code> 到索引 <code>to - 1</code> 的字符"], ["<code>String substring(int from)</code>", "<code>substring(from, length())</code>"], ["<code>int indexOf(String str)</code>", "<code>str</code> 第一次出现处的索引；找不到则为 −1"], ["<code>boolean equals(Object other)</code>", "下一页"], ["<code>int compareTo(String other)</code>", "下一页"]])}
      ${pre([`String s = "${M.WORD}";`, ...M.SOPS.map(o => o.code + ';')], ['', ...M.SOPS.map(o => o.res)])}
      <p><code>to</code> 是第一个被<b>排除</b>在外的索引，所以 <code>substring(from, to)</code> 有 <code>to - from</code> 个字符。<code>indexOf</code> 只找第一次出现的位置：“NA”也从索引 ${M.WORD.indexOf('NA', M.SOPS[3].at + 1)} 开始。</p>
      <p>只包含 <code>index</code> 处那一个字符的字符串是 <code>substring(index, index + 1)</code>。</p>`,
    cam: cam('tiles', -0.2, 0.5), lit: 'chars', look: {}, scene: 'tiles',
    fig: "覆盖在索引上的方块",
  },
  {
    kicker: '1.15', title: "比较字符串", sub: "equals、compareTo，而不是 ==",
    body: `
      <p class="lede"><code>equals</code> 问的是两个 String 是否包含相同的字符序列。<code>compareTo</code> 问的是哪一个排在前面。</p>
      ${pre(CMP.lines, CMP.out)}
      <p><code>a</code> 和 <code>b</code> 引用两个不同的对象，但它们包含相同的字符。<code>a.equals(b)</code> 逐对比较字符：${CMP.out[3]}。<code>a == b</code> 比较引用，即它们是否指向同一个对象：${CMP.out[2]}。比较 String 要用 <code>equals</code>。（用 <code>==</code> 比较引用将在主题 2.6 中再讲。）</p>
      <p><code>a.compareTo(other)</code> 在 <code>a</code> 排在 <code>other</code> 之前时返回小于 0 的值，相等时返回 0，<code>a</code> 排在之后时返回大于 0 的值。String 按字母表顺序排序：第一个不同的字符决定顺序。“${CMP.a}”和“${CMP.c}”在索引 ${CMP.diff} 之前都相同，而在该处 '${CMP.a[CMP.diff]}' 排在 '${CMP.c[CMP.diff]}' 之后，所以结果为正。只依赖它的符号：这是 Quick Reference 唯一保证的。</p>
      <p>本课程只用 <code>equals</code> 比较一个 String 与另一个 String。</p>`,
    cam: cam('compare', -0.2, 0.5), lit: 'cmpobjs', look: {}, scene: 'compare',
    fig: "字符相同，对象不同",
  },
];

const step = (s, key, n) => M.stepAt(M.U(s, key), n);
export const PLATES = {
  cells: { text: "每个变量都是内存中一个有名称、有类型的盒子。int 盒子装着它们的值；String 盒子装着引用。", facts: s => { const m = M.refsAfter(step(s, 'refs', 5).k); return [['score', m.score ?? '—'], ['copy', m.copy ?? '—']]; } },
  object: { text: "String 对象：它的字符存放在这里，而不在任何变量里。", facts: () => [['characters', `"${R.name}"`], ["指向它的引用", "name 和 other"]] },
  refs: { text: "引用画成箭头。other = name 复制了箭头，所以两个变量引用的是同一个对象。", facts: () => [['objects', '1'], ['references', '2']] },
  value: { text: "基本类型的值在盒子之间移动：赋值复制它，来源的盒子保留自己的那一份。", facts: () => [['copied', R.score], ["然后 copy 被设为", R.later]] },
  pipeline: { text: "源代码被编译成字节码，由 Java 虚拟机运行。错误会让程序在发现它的地方停下。", facts: () => M.STATIONS.map((n, i) => [`${i + 1}`, n]) },
  compiler: { text: "编译器按语言的规则检查代码。语法错误在这里被发现，必须先修正，程序才能运行。", facts: () => [['catches', "语法错误"], ['message', syn.msg]] },
  jvm: { text: "JVM 运行程序。运行时错误（例如异常）会在这里使它异常终止。", facts: () => [['catches', "运行时错误"], ['message', exc.msg]] },
  program: { text: "三个程序，各有一种错误：语法错误、运行时错误、逻辑错误。", facts: s => { const a = M.compileAt(M.U(s, 'compile')); return [['program', `${a.pass + 1} / 3`], ['error', M.COMPILE[a.pass].kind]]; } },
  typed: { text: "三种基本类型的 5 个变量。类型是一组值：int 盒子装整数，double 盒子装实数，boolean 盒子装 true 或 false。", facts: () => M.TYPES.map(t => [t.line, t.error ? "编译错误" : t.stored]) },
  literal: { text: "字面量：代码中写出来的值。int 字面量可以拓宽后存入 double 变量；double 字面量放不进 int 变量。", facts: () => [["把 7 存入 double", M.TYPES[3].stored], ["把 2.5 存入 int", "编译错误"]] },
  console: { text: "控制台。print 让光标停在它输出的内容之后；println 把光标移到新的一行。转义序列：\\\" \\\\ \\n。", facts: () => M.consoleAt(M.PRINT.length).split('\n').map((l, i) => [`line ${i + 1}`, esc(l)]) },
  blocks: { text: `把 ${A.a} 个方块每 ${A.b} 个分成一组：整组的数目是 ${A.a} / ${A.b}，剩下的方块数是 ${A.a} % ${A.b}。`, facts: () => A.lines.map((l, i) => [esc(l.slice(19, -2)), A.out[i]]) },
  fraction: { text: `除法中有 double 时，剩下的方块算作一组的一部分：${A.b} 分之 ${A.r}。`, facts: () => [[`${A.a}.0 / ${A.b}`, A.out[2]]] },
  vars: { text: "3 个 int 变量。每次赋值都会替换盒子里的值；旧值就消失了。", facts: s => { const m = M.swapAfter(step(s, 'assign', 5).k); return ['a', 'b', 'temp'].map(v => [v, m[v] ?? '—']); } },
  copy: { text: "右边的值，被复制到左边的变量中。", facts: () => [['before', `a ${M.SWAP.a}, b ${M.SWAP.b}`], ['after', `a ${M.swapAfter(4).a}, b ${M.swapAfter(4).b}`]] },
  numline: { text: "数轴，刻度处是各个 int。", facts: () => M.CASTS.map(x => [`x = ${x}`, `(int) ${M.trunc(x)}，四舍五入后 ${M.round(x)}`]) },
  double: { text: "类型转换之前的 double。", facts: s => [['x', M.castAt(M.U(s, 'cast')).x]] },
  trunc: { text: "(int) 去掉小数点后的数字：正数向下移，负数向上移。总是朝零的方向。", facts: s => { const x = M.castAt(M.U(s, 'cast')).x; return [['x', x], ["(int) x", M.trunc(x)]]; } },
  round: { text: "加 0.5（x 为负数时减去它），再截断：得到最接近的整数。", facts: s => { const x = M.castAt(M.U(s, 'cast')).x; return [['x', x], [`(int) (x ${x >= 0 ? '+' : '-'} 0.5)`, M.round(x)]]; } },
  ring: { text: `所有 int 按顺序排成一个环（未按比例）：${M.INT.bytes} 个字节保存从 MIN_VALUE 到 MAX_VALUE 的值。MAX_VALUE 加 1 就越过了接缝。`, facts: () => [['MAX_VALUE', M.INT.max], ['MIN_VALUE', M.INT.min]] },
  n: { text: "n，每次加 1。超过 MAX_VALUE 后会回绕到 MIN_VALUE：这是整数溢出，没有任何错误提示。", facts: s => { const st = step(s, 'overflow', M.OVF.lines.length); return [['n', M.ovfAfter(Math.max(st.k, 0))]]; } },
  score: { text: "一个 int 变量，被每次复合赋值改变。", facts: s => { const st = step(s, 'compound', C.lines.length); return [['line', st.k >= 0 ? esc(C.lines[st.k]) : '—'], ['score', st.k >= 0 ? C.vals[st.k] : '—']]; } },
  tape: { text: "按顺序记录每一行之后 score 的值。", facts: () => C.lines.map((l, i) => [esc(l), C.vals[i]]) },
  op: { text: "x op= y 的意思是 x = x op y：先对旧值做运算，再赋值。", facts: () => [["score += 5", "score = score + 5"], ['score++', "score = score + 1"]] },
  library: { text: "类被分组到包中。java.lang 中的类（例如 String 和 Math）默认可用。", facts: () => M.PKGS.map(p => [p.name, p.classes.join(', ')]) },
  doc: { text: "来自 Javadoc 注释的文档：substring 做什么、它的前置条件和它的签名。足以让你不看代码就使用它。", facts: () => [['signature', 'substring(int, int)'], ['returns', "一个新的 String"]] },
  pow: { text: "Math.pow：两个 double 参数，返回一个 double。它的 int 实参被拓宽后传给 double 参数。", facts: () => [['signature', 'pow(double, double)'], ['returns', P.r]] },
  println: { text: "println 是 void 方法：它只输出，没有可存储的返回值。", facts: () => [['prints', P.r], ['returns', 'nothing']] },
  result: { text: "r 存储这次调用返回的值。", facts: () => [['r', P.r]] },
  args: { text: "实参。每个参数一开始都是其实参的副本：按值传递。", facts: () => [['base', P.args[0]], ['exponent', P.args[1]]] },
  ret: { text: "返回值，类型是该方法的返回类型 double。", facts: () => [['Math.pow(' + P.base + ', ' + P.exp + ')', P.r]] },
  range: { text: "Math.random() 的范围：先被乘法拉伸，再被 (int) 截成整数，最后被加法平移。", facts: () => [['Math.random()', "0.0 ≤ x < 1.0"], [`* ${RD.n}`, `0.0 ≤ x < ${RD.n}.0`], ['(int)', `0 … ${RD.n - 1}`], [`+ ${RD.lo}`, `${RD.lo} … ${RD.lo + RD.n - 1}`]] },
  bars: { text: `${RD.k} 次掷骰。每个值在范围中占相等的份额，所以每个值的可能性相同。`, facts: s => M.rollCounts(M.randAt(M.U(s, 'random')).drop).map((n, i) => [`${i + RD.lo}`, n]) },
  roll: { text: "一次掷骰：一个随机的 double，经过表达式一步步变成它的 int。", facts: () => [["每个值的概率", `${RD.n} 分之 1`]] },
  class: { text: "类：一张蓝图，写明每本 Book 都有的属性和都能做的行为。仅为假设。", facts: () => [['attributes', "title, pages"], ['behaviors', 'getTitle(), getPages()']] },
  objclass: { text: "Object，Java 中每个类的超类。", facts: () => [["Book 是", "Object 的子类"]] },
  instances: { text: "对象：Book 的实例，各有自己的属性值。", facts: () => M.BOOKS.map((b, i) => [`object ${i + 1}`, `"${b.title}", ${b.pages}`]) },
  nvars: { text: "Book 类型的引用变量：b 将保存一个引用；c 保存 null。", facts: () => [['b', "一个引用"], ['c', 'null']] },
  nobj: { text: "new 创建的对象。构造方法用参数设置了它的属性。", facts: () => [['title', `"${B0.title}"`], ['pages', B0.pages]] },
  nref: { text: "指向新对象的引用，最后才存入 b。", facts: () => [['b', "→ Book 对象"]] },
  nargs: { text: "构造方法的实参，按顺序复制给它的参数：先是 String，再是 int。", facts: () => [['signature', 'Book(String, int)']] },
  cvars: { text: "b 引用一个 Book；c 为 null。", facts: () => [['b', "→ 一个 Book"], ['c', 'null']] },
  cobj: { text: "b 所引用的对象。它的 getPages() 给出它自己的页数。", facts: () => [['pages', B0.pages]] },
  cref: { text: "这次调用顺着这支箭头找到对象。", facts: () => [['b.getPages()', B0.pages]] },
  p: { text: "p 存储 getPages() 返回的 int。", facts: () => [['p', B0.pages]] },
  callpt: { text: "方法调用沿着引用前进。c 那里没有可走的路：NullPointerException。", facts: s => { const c = M.callAt(M.U(s, 'call')); return [['call', c.line >= 0 ? M.CALL[c.line] : '—'], ['result', c.npe ? 'NullPointerException' : c.back > 0.98 ? B0.pages : '—']]; } },
  cret: { text: "返回的 int，被复制给 p。", facts: () => [['value', B0.pages]] },
  svars: { text: "String 变量保存的是引用，而不是字符。", facts: () => M.CONCAT_RUN.filter((r, i, a) => a.findLastIndex(x => x.v === r.v) === i).map(r => [r.v, `"${r.s}"`]) },
  sobjs: { text: "String 对象。每次连接都产生了一个新对象；没有一个被改变过。", facts: () => M.CONCAT_RUN.map((r, i) => [`object ${i + 1}`, `"${r.s}"`]) },
  srefs: { text: "s 被指向新对象；旧对象保持不变，这里已没有变量引用它。", facts: () => [["之前的 s", `"${M.CONCAT_RUN[0].s}"`], ["之后的 s", `"${M.CONCAT_RUN[1].s}"`]] },
  chars: { text: `“${M.WORD}”：${M.WORD.length} 个字符，索引为 0 到 ${M.WORD.length - 1}。`, facts: s => { const op = M.SOPS[M.sopAt(M.U(s, 'tiles')).i]; return [['call', op.code], ['returns', op.res]]; } },
  window: { text: "indexOf 把文本沿着字符串滑动，在第一个匹配处停下；如果始终不匹配，则为 −1。", facts: () => M.SOPS.filter(o => o.find).map(o => [o.code, o.res]) },
  bounds: { text: "from 是取到的第一个索引；to 是第一个被排除的索引。", facts: () => M.SOPS.filter(o => o.from !== undefined).map(o => [o.code, o.res]) },
  cmpvars: { text: "两个 String 变量，保存着指向两个不同对象的引用。", facts: () => [["a == b", CMP.out[2]]] },
  cmpobjs: { text: "两个字符相同的对象。equals 比较字符；== 比较是哪个对象。", facts: () => [['a.equals(b)', CMP.out[3]], ["a == b", CMP.out[2]]] },
  cmppeach: { text: `compareTo 逐个字符比较；第一处不同决定顺序。`, facts: () => [["第一处不同", `index ${CMP.diff}`], [`"${CMP.a}".compareTo("${CMP.c}")`, 'positive']] },
  cmprefs: { text: "引用。只有两支箭头指向同一个对象时，a == b 才为 true。", facts: () => [["同一个对象", 'no']] },
};
