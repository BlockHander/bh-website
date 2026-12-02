// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// how many passes a loop made: the times its first body line ran
const passes = (t, line) => t.steps.filter(s => s.line === line && !s.ret).length;
const [dbN, dbSteps] = outLines(T.doubling)[0].split(' ');
const [acTotal, acCount] = outLines(T.accum)[0].split(' ');
const bl = outLines(T.bools);
// a tracing table of the digits loop: n and total after each pass
const digitRows = T.digits.steps.filter(s => s.line === 4).map((s, i) => [String(i + 1), valueOf(s, 'n'), valueOf(s, 'total')]);
const n0 = valueOf(T.digits.steps[0], 'n');
const dbSeq = T.doubling.steps.filter(s => s.line === 3).map(s => valueOf(s, 'n'));
const acSeq = T.accum.steps.filter(s => s.line === 4).map(s => valueOf(s, 'total')), acKs = T.accum.steps.filter(s => s.line === 4).map(s => valueOf(s, 'k'));
const rows = T.nested.steps.filter(s => s.line === 4).map(s => valueOf(s, 'row'));
const j0 = Number(valueOf(T.jump.steps[0], 'n'));

export const PAGES = [
  {
    kicker: "第 2 章", title: "判断与循环", sub: "if、while 和 for",
    body: `
      <p class="lede">程序的各行按顺序一行接一行地运行，直到有东西改变了流程：要么是决定某个代码块是否运行的<b>条件</b>，要么是让某个代码块一遍又一遍运行的<b>循环</b>。</p>
      ${pre(T.digits.code)}
      ${outPre(T.digits)}
      <p>图中运行了这段程序。当 <code>n</code> 大于 0 时，循环体运行：<code>n % 10</code> 是最后一位数字，把它加到 <code>total</code> 上，<code>n //= 10</code> 去掉这一位。经过 ${passes(T.digits, 3)} 趟之后，<code>n</code> 是 0，条件为 False，程序越过循环继续往下，打印出 ${outLines(T.digits)[0]}，即 ${n0} 各位数字之和。</p>
      ${tbl(['pass', "其后的 n", "其后的 total"], digitRows)}
      <p>像这样的表格，每趟一行，写出每个名字的值，就是<b>跟踪表</b>：它是弄清循环做了什么、找出它哪里出错最可靠的办法。</p>
      <p>循环内部的各行是它的<b>循环体</b>，由<b>缩进</b>标出：Python 没有花括号，所以缩进本身就说明哪些行属于这个 <code>while</code>。惯例是每一层缩进四个空格。开启一个代码块的那一行以冒号结尾。</p>`,
    cam: cam('digits', -0.4, 0.5), lit: 'digitsF', look: {}, scene: 'digits',
    fig: "逐趟看一个循环",
  },
  {
    kicker: '2.1', title: "条件", sub: "比较，以及 and、or、not",
    body: `
      <p class="lede"><b>条件</b>是一个值为 <code>True</code> 或 <code>False</code> 的表达式。比较运算符 <code>==</code>、<code>!=</code>、<code>&lt;</code>、<code>&lt;=</code>、<code>&gt;</code> 和 <code>&gt;=</code> 各自都会给出这样的值。</p>
      ${pre(T.bools.code)}
      ${outPre(T.bools)}
      <p><code>=</code> 是赋值，<code>==</code> 是比较：<code>age == 16</code> 是在提问，<code>age = 16</code> 则是绑定一个名字。<code>and</code> 在两边都为 True 时为 True，<code>or</code> 在至少一边为 True 时为 True，<code>not</code> 把值翻转。<code>not</code> 的结合最紧，其次是 <code>and</code>，再次是 <code>or</code>。Python 还允许<b>链式</b>比较：<code>13 &lt;= age &lt;= 19</code> 的意思是 <code>13 &lt;= age and age &lt;= 19</code>。</p>
      <p><code>and</code> 和 <code>or</code> 会<b>短路</b>：一旦答案已经确定就立刻停止。在第 5 行中，<code>age == 16</code> 已经是 True，所以 <code>or</code> 根本不会计算 <code>age / 0</code>，也就没有 ZeroDivisionError：它打印 ${bl[3]}。把安全的检测放在前面（<code>x != 0 and 10 / x &gt; 1</code>）是常见的防护写法。它们还会返回起决定作用的那个操作数，而不总是 True 或 False：<code>"" or "guest"</code> 和 <code>0 and 5</code> 是 ${outLines(T.operands)[0].split(' ').map(code).join(' and ')}。</p>
      <p>任何值都可以出现在条件中。<b>假值</b>被当作 False：<code>False</code>、<code>None</code>、<code>0</code>、<code>0.0</code>、空字符串和空容器。其他一切都是<b>真值</b>，连字符串 <code>"0"</code> 也是：最后一行打印 ${bl[4]}。</p>`,
    cam: cam('bools', -0.4, 0.5), lit: 'boolsC', look: {}, scene: 'bools',
    fig: "条件",
  },
  {
    kicker: '2.2', title: "if、elif 和 else", sub: "第一个为真的条件胜出",
    body: `
      <p class="lede"><code>if</code> 只在条件为真时才运行它的代码块。<code>elif</code>（“else if”）增加另一个检测，只有在它上面的所有检测都为假时才会尝试，<code>else</code> 则接住剩下的一切。</p>
      ${pre(T.grade.code)}
      ${outPre(T.grade)}
      <p>检测从上到下进行，<b>第一个</b>为真的胜出：它的代码块运行，链中其余部分被跳过。分数 ${val(T.grade, 'score')} 通不过 <code>score &gt;= 90</code>，通过 <code>score &gt;= 80</code>，得到 ${val(T.grade, 'grade')}；它也至少是 70，但那个检测根本不会进行。图中让四个分数沿着阶梯落下。</p>
      ${tbl(['score', "第一个为真的检测", 'grade'], M.SCORES.map(s => [String(s), M.rungOf(s) < M.CUTS.length ? `<code>score &gt;= ${M.CUTS[M.rungOf(s)][0]}</code>` : "<code>else</code>", `"${M.gradeOf(s)}"`]))}
      <p>所以检测的顺序很重要：如果把 <code>score &gt;= 70</code> 放在最前面，每个及格的分数都会得到 C。<code>if</code> 既不需要 <code>elif</code> 也不需要 <code>else</code>；没有 <code>else</code> 时，所有检测都为假就什么也不运行。各自独立的 <code>if</code> 语句和 <code>elif</code> 链不同，每一条都会单独检测。</p>`,
    cam: cam('ladder', 0, 0.6), lit: 'rungs', look: {}, scene: 'ladder',
    fig: "一条 if / elif / else 链",
  },
  {
    kicker: '2.3', title: "while 循环", sub: "重复，直到条件为假",
    body: `
      <p class="lede"><code>while</code> 循环先检测它的条件，条件为真就运行循环体，然后回去再次检测。检测为假时，程序就继续执行循环之后的内容。</p>
      ${pre(T.doubling.code)}
      ${outPre(T.doubling)}
      <p><code>n</code> 每一趟翻一倍：${dbSeq.join(', ')}。经过 ${dbSteps} 趟之后它是 ${dbN}，检测 <code>n &lt;= 20</code> 为假，循环结束。循环体不会在 <code>n</code> 大于 20 时运行，但 <code>n</code> 最终可能超过 20：因为检测只在每一趟的开头进行。</p>
      <p>每一趟都必须朝着让条件变为假的方向前进。如果循环体里没有任何东西改变 <code>n</code>，循环就永远不会结束：这是<b>无限循环</b>（用 Ctrl-C 停止正在运行的程序）。如果条件一开始就是假，循环体就运行零次。</p>
      <p>当需要循环的趟数事先不知道时，就用 <code>while</code>：直到用户输入“quit”，直到某个值足够接近，直到数字用完。</p>`,
    cam: cam('doubling', -0.4, 0.5), lit: 'doublingF', look: {}, scene: 'doubling',
    fig: "翻倍直到超过 20",
  },
  {
    kicker: '2.4', title: "for 循环与 range", sub: "每一项一趟",
    body: `
      <p class="lede"><code>for</code> 循环对序列中的每一项各运行一次循环体，依次把循环变量绑定到每一项上。<code>range</code> 生成一个整数序列供循环使用。</p>
      ${pre(T.ranges.code)}
      ${outPre(T.ranges)}
      ${tbl(['call', 'counts'], [["<code>range(stop)</code>", "0, 1, 2, … 直到 stop 但不包括 stop"], ["<code>range(start, stop)</code>", "start, start + 1, … 不包括 stop"], ["<code>range(start, stop, step)</code>", "start, start + step, …，在 stop 之前停下；step 为负则向下计数"]])}
      <p>图中沿着整数逐个跳动。<code>stop</code> 永远不包括在内，所以 <code>range(5)</code> 恰好有 5 个值，从 0 到 4，而 <code>range(a, b)</code> 有 <code>b - a</code> 个。${code('range(2, 11, 3)')} 停在 8，因为下一步 11 并不小于 11。步长为负时，<code>range(10, 0, -3)</code> 在大于 0 时向下计数。</p>
      ${pre(T.chars.code)}
      ${outPre(T.chars)}
      <p>字符串也是序列：<code>for ch in "abc"</code> 按顺序取出它的字符。已知循环趟数（每一项，或 <i>n</i> 次）时用 <code>for</code>，不知道时用 <code>while</code>。</p>`,
    cam: cam('ranges', 0, 0.8), lit: 'ints', look: {}, scene: 'ranges',
    fig: 'range(start, stop, step)',
  },
  {
    kicker: '2.5', title: "累加", sub: "一个总和和一个计数，逐趟累积起来",
    body: `
      <p class="lede">许多循环是在累积一个答案：在循环之前先设置好一个名字（<b>累加器</b>），每一趟更新它，循环之后再使用它。</p>
      ${pre(T.accum.code)}
      ${outPre(T.accum)}
      <p><code>total</code> 和 <code>count</code> 从 0 开始。循环依次取 <code>k</code> = 1 到 5；<code>if</code> 只放过奇数，所以 <code>total</code> 先变成 ${acSeq.slice(0, -1).join(', ')}，再变成 ${acTotal}（${acKs.join(' + ')}），<code>count</code> 变成 ${acCount}。图中随每个名字的变化实时显示。</p>
      <p>这个模式有三个部分，每种错误都有经典的症状。忘了在循环之前设置累加器，第一个 <code>+=</code> 就会引发 NameError。把它设在循环<i>内部</i>，它就会在每一趟重新开始。在循环内部打印它，得到的就是每一个部分和，而不是最终答案。</p>
      <p>初始值要与运算相配：求和或计数用 0，求积用 1，拼接字符串用 <code>""</code>，求最大值则用第一项（或 <code>None</code>）。</p>`,
    cam: cam('accum', -0.4, 0.5), lit: 'accumF', look: {}, scene: 'accum',
    fig: "奇数的和与个数",
  },
  {
    kicker: '2.6', title: "嵌套循环", sub: "循环中的循环",
    body: `
      <p class="lede">循环体里可以再放一个循环。外层循环每运行一趟，内层循环就要把它的所有趟数全部运行一遍。</p>
      ${pre(T.nested.code)}
      ${outPre(T.nested)}
      <p>外层循环把 <code>row</code> 依次设为 1、2 和 3。对每一行，<code>line</code> 从空开始，内层循环每趟加一颗星，一共 <code>row</code> 趟，然后才打印这一行。内层的范围取决于外层的变量，这就形成了三角形；内层循环体总共运行 ${rows.join(' + ')} = ${passes(T.nested, 3)} 次。</p>
      <p>范围固定时，次数是相乘的：外层循环 10 趟，围着内层循环 10 趟，内层循环体就运行 100 次。正是这个乘积让嵌套循环在大数据上变慢（第 7 章）。</p>
      <p>缩进表明某一行属于哪个循环：<code>print(line)</code> 在外层循环的循环体中，不在内层循环的循环体中，所以每一行只运行一次。</p>`,
    cam: cam('nested', -0.4, 0.5), lit: 'nestedC', look: {}, scene: 'nested',
    fig: "每一行一个内层循环",
  },
  {
    kicker: '2.7', title: "break 和 continue", sub: "提前离开循环",
    body: `
      <p class="lede"><code>continue</code> 跳过当前这一趟的其余部分，直接进入下一趟。<code>break</code> 立即离开循环。</p>
      ${pre(T.jump.code)}
      ${outPre(T.jump)}
      <p><code>while True</code> 自己永远不会停下：<code>break</code> 是唯一的出口。${j0 + 1} 是奇数但不是 7 的倍数；${j0 + 2} 是偶数，所以 <code>continue</code> 跳过它下面的检测；${outLines(T.jump)[0]} 是奇数且是 7 的倍数，所以 <code>break</code> 结束循环。Python 转到循环之后的第一行。</p>
      ${pre(T.forelse.code)}
      ${outPre(T.forelse)}
      <p>循环可以带一个 <code>else</code> 块，它只在循环结束时没有执行过 <code>break</code> 才运行。这里从 2 到 6 没有一个除数能整除 7，循环走完，<code>else</code> 报告 7 是质数。<code>break</code> 和 <code>continue</code> 只影响它们所在的最内层循环。</p>`,
    cam: cam('jump', -0.4, 0.5), lit: 'jumpF', look: {}, scene: 'jump',
    fig: "先跳过，再停止",
  },
];

const la = s => M.ladderAt(M.U(s, 'ladder')), ra = s => M.rangeAt(M.U(s, 'ranges'));
export const PLATES = {
  ...['digits', 'bools', 'doubling', 'accum', 'nested', 'jump'].reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  rungs: { text: "按顺序检测的各个条件。第一个为真的决定结果；其余的永远不会被检测。", facts: s => [['score', la(s).s], ["第一个为真", la(s).r < M.CUTS.length ? `score >= ${M.CUTS[la(s).r][0]}` : "没有一个：else"]] },
  links: { text: "如果某个检测为假，就转到下一个；如果为真，就运行它的代码块，整条链随之结束。", facts: () => [['tests', M.CUTS.length], ['blocks', M.CUTS.length + 1]] },
  grades: { text: "四个代码块。对任何一个分数，恰好有一个运行。", facts: () => M.SCORES.map(s => [`score ${s}`, `"${M.gradeOf(s)}"`]) },
  score: { text: "正在评级的分数，落到第一个为真的条件上。", facts: s => [['score', la(s).s], ['grade', `"${la(s).g}"`]] },
  ints: { text: "整数 0 到 12，range 沿着它们计数。", facts: s => [['call', ra(s).R.call], ['values', ra(s).R.vals.join(', ')]] },
  steps: { text: "每一步都在上一个值的基础上加 step：step 为正则向前，为负则向后。", facts: s => [['start', ra(s).R.start], ['step', ra(s).R.step]] },
  stop: { text: "stop：range 在到达它之前结束，所以它永远不是序列中的值。", facts: s => [['stop', ra(s).R.stop], ['count', ra(s).R.vals.length]] },
};
