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
    kicker: "第1章", title: "值、名称与类型", sub: "程序处理的对象",
    body: `
      <p class="lede">程序处理的是<b>值</b>：数字、文本、真与假。在 Python 中，每个值都是有类型的<b>对象</b>，而<b>名字</b>（变量）指向一个对象。</p>
      ${pre(T.names.code, ['', "best 指向同一个 42", "一个新对象 43；best 没有变", '', "两个名字，一个字符串"])}
      <p>图中运行了这几行。${code("score = 42")} 创建一个整数对象 42，并把名字 ${code('score')} 绑定到它上面。${code("best = score")} 把第二个名字绑定到<i>同一个</i>对象：什么也没有被复制。${code("score = score + 1")} 计算出一个新对象 ${val(T.names, 'score')}，并让 ${code('score')} 指向它；${code('best')} 仍然指向 ${val(T.names, 'best')}。</p>
      <p>这就是 Python 中 <code>=</code> 的含义：<b>赋值是把名字绑定到对象上</b>。它从不改变对象本身。整数和字符串完全不能改变（它们是<b>不可变的</b>），所以对它们来说这个区别很少显现。对列表（第 4 章）而言它就很重要，同一个列表的两个名字，会互相看到对方所做的改变。</p>
      <p>名字由字母、数字和下划线组成，不能以数字开头，并且区分大小写（${code('score')} 和 ${code("分数")} 是不同的名字）。Python 的关键字（${code('if')}、${code('for')}、${code('def')}、${code("成立")} …）不能用作名字。按惯例，名字用小写字母加下划线：${code('next_year')}。</p>
      <p>这是大学第一门程序设计课（常称为 CS1）七章内容中的第一章，使用 Python 3：值与类型、判断与循环、函数、列表、字典与文件、类与异常，以及查找与排序。这些页面上的每个程序都在 Python ${PYTHON} 中运行过，图中重放的就是它的运行过程。</p>`,
    cam: cam('names', 0.4, 1.6, 22), lit: 'namesR', look: {}, scene: 'names',
    fig: "名字与对象",
  },
  {
    kicker: '1.1', title: "程序与错误", sub: "解释器一次运行一行",
    body: `
      <p class="lede">Python 程序是由<b>语句</b>组成的文本文件。<b>解释器</b>（CPython，标准的那一种）读入整个文件，把它翻译成字节码，并按从上到下的顺序依次运行各条语句。</p>
      <p>代码可以一次一行地输入解释器（<b>交互式命令行</b>，提示符是 <code>&gt;&gt;&gt;</code>），也可以保存成 <code>.py</code> 文件整个运行。一行中 <code>#</code> 之后的任何内容都是<b>注释</b>，写给人看的；Python 会忽略它。</p>
      <p>程序会以三种方式出错。</p>
      ${pre(T.syntax.code, ['', "缺少 :"])}
      <p><b>语法错误</b>违反了语言的规则。Python 在读文件时、任何代码运行之前就会发现它：这个程序在第 ${T.syntax.err.line + 1} 行以 ${code(T.syntax.err.type)} 停止，连第一行也不会打印。</p>
      ${pre(T.crash.code)}
      ${outPre(T.crash)}
      <p><b>运行时错误</b>（即<b>异常</b>）发生在程序运行的过程中。图中运行了这一个：第 ${T.crash.err.line + 1} 行之前的各行运行并打印，然后除以零引发 ${code(T.crash.err.type)}，程序停止，并给出指明出错行和错误的<b>回溯信息</b>。第 ${T.crash.code.length} 行永远不会运行。（第 6 章会讲怎样改为捕获异常。）</p>
      ${pre(T.logic.code)}
      ${outPre(T.logic)}
      <p><b>逻辑错误</b>运行时没有任何抱怨，却给出错误的答案：7 和 8 的平均值是 7.5，而不是 ${outLines(T.logic)[0]}。除法先于加法（第 1.3 页），所以这里算的是 7 + 4.0。只有<b>测试</b>，也就是在答案已知的输入上运行程序，才能发现逻辑错误。</p>`,
    cam: cam('crash', 0, 0.6), lit: 'crashC', look: {}, scene: 'crash',
    fig: "异常会让运行停止",
  },
  {
    kicker: '1.2', title: "类型", sub: "int、float、str、bool 和 None",
    body: `
      <p class="lede">每个对象都有一个<b>类型</b>，它决定这个对象能保存什么值，以及能对它做什么。<code>type(x)</code> 给出它的类型名。</p>
      ${tbl(['type', 'values', 'examples'], [["<code>int</code>", "任意大小的整数", '<code>7</code>, <code>-40</code>, <code>0</code>'], ["<code>float</code>", "带小数部分的数", "<code>7.0</code>, <code>2.5</code>, <code>1e-9</code>"], ["<code>str</code>", "文本：字符的序列", "<code>\"7\"</code>, <code>'Ada'</code>, <code>\"\"</code>"], ["<code>bool</code>", "真值", "<code>True</code>, <code>False</code>"], ["<code>NoneType</code>", "一个表示“没有”的值", "<code>None</code>"]])}
      ${pre(T.types.code)}
      ${outPre(T.types)}
      <p>名字本身没有类型；它所指向的对象才有。Python 是<b>动态类型</b>的语言：同一个名字现在可以指向整数，以后又可以指向字符串，只有当某一行运行时遇到它处理不了的类型，才会出现类型错误。</p>
      <p><code>n == x</code> 比较的是值：整数 7 等于浮点数 7.0，所以 <code>ok</code> 是 ${val(T.types, 'ok')}。但字符串永远不等于数字，所以 <code>s == n</code> 是 ${outLines(T.types)[2]}：<code>"7"</code> 是碰巧看起来像数字的文本。</p>
      <p>从这里起，图中像大多数示意图一样，把较小的值（数字、字符串、<code>True</code>、<code>None</code>）直接写在指向它们的名字的方框里；列表和其他可以改变的对象则有自己的方框和箭头。</p>`,
    cam: cam('types', 0, 0.6), lit: 'typesF', look: {}, scene: 'types',
    fig: "五个值，四种类型",
  },
  {
    kicker: '1.3', title: "算术", sub: '/, //, % and **',
    body: `
      <p class="lede">Python 有七个算术运算符：<code>+</code>、<code>-</code>、<code>*</code>、<code>/</code>（除法）、<code>//</code>（整除）、<code>%</code>（取余）和 <code>**</code>（乘方）。</p>
      ${pre(T.arith.code)}
      ${outPre(T.arith)}
      <p><code>/</code> 总是给出浮点数，即使是 <code>6 / 3</code>（${ar6}）。<code>//</code> 数的是整步的跳跃：${code(`17 // 5`)} 是 ${a17.q}，而 <code>%</code> 给出剩下的部分 ${a17.r}。两者合起来总是满足 <code>(a // b) * b + a % b == a</code>。</p>
      <p>图中沿着数轴跳跃。整除向<b>下</b>取整，即朝负无穷方向，而不是朝零方向：${code('-17 // 5')} 是 ${m17.q}（向左跳四步、每步 5，到达 −20，越过了 −17），余数是 ${m17.r}，即从那里回到 −17 的距离。Java 和 C 在这里会给出 ${F.trunc}；Python 让余数的符号与除数的符号一致。</p>
      <p><b>优先级</b>：先是 <code>**</code>，再是 <code>*</code> <code>/</code> <code>//</code> <code>%</code>，再是 <code>+</code> <code>-</code>；同级的从左到右，只有 <code>**</code> 例外，它从右到左（<code>2 ** 3 ** 2</code> 是 2<sup>9</sup> = ${tower}）。所以 ${code('2 + 3 * 4 ** 2')} 是 2 + 3 × 16 = ${arPrec}。括号可以改变这一切。<code>-</code> 号的结合比 <code>**</code> 更松：<code>-2 ** 2</code> 是 ${neg.replace('-', '−')}。</p>
      <p>整数和浮点数一起运算，得到浮点数（<code>1 + 2.0</code> 是 ${ar1}）。<code>x += 1</code> 是 <code>x = x + 1</code> 的简写，<code>-=</code>、<code>*=</code>、<code>/=</code>、<code>//=</code>、<code>%=</code> 和 <code>**=</code> 也同样如此。</p>`,
    cam: cam('floor', 0, 0.4), lit: 'rem', look: {}, scene: 'floor',
    fig: "整除",
  },
  {
    kicker: '1.4', title: "浮点数与整数", sub: "接近，与精确",
    body: `
      <p class="lede"><b>浮点数</b>以 64 位的二进制小数（IEEE 754 双精度数）存储：约有 15 到 17 位有效数字。大多数十进制小数，比如 0.1，没有精确的二进制形式，所以浮点数存的是离它最近的那一个。</p>
      ${pre(T.floats.code)}
      ${outPre(T.floats)}
      <p>图中在数轴上把 0.1 和 0.2 相加，然后把和落下的位置放大。在 0.3 附近，相邻的双精度数相距 2<sup>${L.gapExp}</sup> ≈ ${L.gap.toPrecision(3)}。实数 0.3 落在其中两个之间，存储为较小的那个 ${M.exact(L.near, 20)}…；0.1 和 0.2 的舍入误差把和带到了${L.isNext ? "下一个" : 'other'}那个 ${M.exact(L.sum, 20)}…，它打印出来是 ${flSum}。</p>
      <p>所以 ${code('0.1 + 0.2 == 0.3')} 是 ${flEq}。永远不要用 <code>==</code> 来测试浮点数：要测试它们是否接近（${code("abs(total - 0.3) < 1e-9")} 是 ${flClose}，<code>math.isclose(total, 0.3)</code> 也是如此），并且只在显示时才取整：${code('round(total, 2)')} 给出 ${flRound}。（<code>round</code> 把恰好一半的数取整到偶数那一侧：<code>round(2.5)</code>、<code>round(3.5)</code> 和 <code>round(-2.5)</code> 都是 ${outLines(T.rounding)[0].split(' ').map(v => v.replace('-', '−')).join(', ')}。）</p>
      <p>整数没有这样的限制：Python 保留每一位数字，无论有多少位。${code('2 ** 100')} 恰好是 ${flBig}。（浮点数只能接近：<code>2.0 ** 100</code> 打印为 ${code(flApprox)}，只写出了那 ${flBig.length} 位数字中的 ${flApprox.split('e')[0].replace('.', '').length} 位。）</p>`,
    cam: cam('floats', 0, 0.2), lit: 'grid', look: {}, scene: 'floats',
    fig: "放大后的 0.1 + 0.2",
  },
  {
    kicker: '1.5', title: "绳", sub: "按顺序排列的字符，两端都可以索引",
    body: `
      <p class="lede"><b>字符串</b>（<code>str</code>）是字符的序列，写在单引号或双引号中：<code>'Ada'</code> 和 <code>"Ada"</code> 是同一个字符串。</p>
      ${pre(T.strings.code)}
      ${outPre(T.strings)}
      <p><code>len(word)</code> 是字符的个数 ${stLen}。每个字符有一个<b>索引</b>，从最前面的 0 开始数，所以最后一个在 <code>len(word) - 1</code>。负索引从后面数起：<code>word[-1]</code> 是最后一个字符。<code>word[i]</code> 给出一个只有一个字符的新字符串（Python 没有单独的字符类型）。</p>
      <p><code>+</code> 把两个字符串连接起来（<b>拼接</b>），<code>*</code> 把一个字符串重复若干次：${code("word + \"!\" * 3")} 是 ${stCat}（和算术中一样，先算 <code>*</code>）。用 <code>+</code> 把字符串和数字混在一起是错误：<code>"Age: " + 16</code> 会引发 <code>TypeError</code>；要先转换，用 <code>str(16)</code>。</p>
      <p>字符串是<b>不可变的</b>：没有任何操作能改变一个字符串对象。最后一行试图这样做，Python 拒绝了：<i>${esc(errText(T.strings))}</i>。每个字符串操作（第 4 章还有更多）都是生成一个新字符串。超出末尾的索引，比如 <code>word[6]</code>，会引发 <code>IndexError</code>。</p>`,
    cam: cam('tiles', 0, 0.4), lit: 'chars', look: {}, scene: 'tiles',
    fig: "两端的索引",
  },
  {
    kicker: '1.6', title: "输入与转换", sub: "input() 总是返回字符串",
    body: `
      <p class="lede"><code>input(prompt)</code> 打印提示语，等待用户输入一行并按回车，然后把输入的内容作为<b>字符串</b>返回，不含换行符。</p>
      ${pre(T.input.code)}
      <p>用户输入了 ${code(typed)}：</p>
      ${outPre(T.input)}
      <p><code>age</code> 指向字符串 ${val(T.input, 'age')}，而不是数字，所以 <code>age + "1"</code> 把两个字符串连接起来：${inCat}。要做算术，先转换：<code>int(age)</code> 是整数 ${typed}，${code("int(age) + 1")} 是 ${inAdd}。</p>
      ${tbl(['call', 'gives', 'example'], [["<code>int(x)</code>", "一个 int", `<code>int("16")</code> 是 ${cv16}；<code>int(16.9)</code> 是 ${cv169}，<code>int(-16.9)</code> 是 ${cvNeg.replace('-', '−')}（它舍去小数部分）`], ["<code>float(x)</code>", "一个浮点数", `<code>float("2.5")</code> 是 ${cvF}`], ["<code>str(x)</code>", "一个字符串", `<code>str(16)</code> 是 <code>${esc(cvS)}</code>`]])}
      <p>看起来不像所要求的那种数的字符串无法转换：<code>int("16.5")</code> 和 <code>int("sixteen")</code> 会引发 <code>ValueError</code>。真正的程序会检查用户输入了什么，或者捕获这个错误（第 6 章）。</p>`,
    cam: cam('input', 0, 0.6), lit: 'inputC', look: {}, scene: 'input',
    fig: "input() 返回什么",
  },
  {
    kicker: '1.7', title: "打印与 f-string", sub: "sep、end 与格式说明",
    body: `
      <p class="lede"><code>print</code> 把它的参数写到控制台，参数之间用一个空格隔开，末尾加一个换行符。<code>sep=</code> 和 <code>end=</code> 可以改变这两者。</p>
      ${pre(T.format.code)}
      ${outPre(T.format)}
      <p>${code('print(name, score)')} 在它们之间放一个空格。用 ${code("sep=\" | \"")} 时，则是那个字符串放在它们之间。${code("end=\" \"")} 用一个空格而不是换行符来结束这一行，所以下一个 <code>print</code> 会接着在同一行输出：${fmt[2]}。</p>
      <p><b>f-string</b> 是在开头引号前加了 <code>f</code> 的字符串，它把花括号中每个表达式的值放进文本里。冒号之后是<b>格式说明</b>：<code>.1f</code> 把浮点数显示为小数点后一位（四舍五入），所以 ${val(T.format, 'score')} 显示为 ${fmt[3].split(' ').at(-1)}。</p>
      ${tbl(['f-string', 'gives'], specs.map(([f, o]) => [code(f), `<code>${esc(o).replace(/ /g, '&nbsp;')}</code>`]))}
      <p><code>.3f</code>：小数点后三位。<code>,</code>：千位之间加逗号。<code>.0%</code>：乘以 100，显示为百分数。<code>5d</code>：整数，宽 5 个字符，右对齐。</p>`,
    cam: cam('format', 0, 0.6), lit: 'formatC', look: {}, scene: 'format',
    fig: "控制台",
  },
];

const fl = s => M.floorAt(M.U(s, 'floor')), ft = s => M.floatsAt(M.U(s, 'floats')), ti = s => M.tilesAt(M.U(s, 'tiles'));
export const PLATES = {
  ...memPlates('names', T.names, M.U), ...memPlates('crash', T.crash, M.U), ...memPlates('types', T.types, M.U),
  ...memPlates('input', T.input, M.U), ...memPlates('format', T.format, M.U),
  line: { text: "数轴上的整数，每隔五个标出编号。", facts: () => [['b', F.b]] },
  hops: { text: `a // b 数的是从 0 朝 a 方向、长度为 b 的整步跳跃，停在没有越过 a 的最后一步。对于负的 a，那比整数部分多跳了一步：整除是向下取整。`, facts: s => [[`${fl(s).R.a} // ${F.b}`, fl(s).R.q]] },
  hopper: { text: "正在计数的那一步。", facts: s => [["目前跳了几步", Math.floor(fl(s).hops)]] },
  rem: { text: "a % b：从最后一次整步到 a 的距离。当 b 为正时，它永远不会是负数。", facts: () => F.rows.map(R => [`${R.a} % ${F.b}`, R.r]) },
  target: { text: "a，被除的数。", facts: s => [['a', fl(s).R.a]] },
  ruler: { text: "从 0 到 0.5 的数轴。", facts: () => [['0.1 + 0.2', L.sum]] },
  operands: { text: "0.1 和 0.2，各自存储为离它最近的双精度数，两者都不是精确值。", facts: () => [["0.1 存储为", M.exact(L.a, 22) + '…'], ["0.2 存储为", M.exact(L.b, 22) + '…']] },
  grid: { text: `0.3 附近的双精度数，已放大。每一个都是一个整数除以 2 的幂；这里相邻两个相距 2^${L.gapExp}，两者之间没有别的数。`, facts: () => L.grid.map((v, i) => [['below', "0.3 存储为", '0.1 + 0.2', 'above'][i], M.exact(v, 20) + '…']) },
  truth: { text: `实数 0.3，位于从下方的双精度数到上方的双精度数这段距离的约 ${Math.round(L.truthAt * 100)}% 处，所以它舍入为下方的那个。`, facts: s => [['shown', ft(s).zoom > 0.5 ? 'yes' : "尚未"]] },
  chars: { text: `字符串 "${M.WORD}"：${M.WORD.length} 个字符，从前面数索引为 0 到 ${M.WORD.length - 1}，从后面数为 −1 到 −${M.WORD.length}。`, facts: () => [...M.WORD].map((c, i) => [`[${i}] or [${i - M.WORD.length}]`, c]) },
  pointer: { text: "索引读取一个字符，并把它作为长度为 1 的新字符串返回。", facts: s => [['expression', esc(ti(s).L.code)], ['value', esc(ti(s).L.res)]] },
  assign: { text: "字符串是不可变的：给某个索引赋值是 TypeError。应改为创建新字符串，比如 \"J\" + word[1:]。", facts: () => [['error', esc(errText(T.strings))]] },
};
