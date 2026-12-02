// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program is model.js’s own lines and every output its trace, so nothing is typed twice.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const c = s => `<code>${esc(String(s))}</code>`;
const tf = b => b ? 'true' : 'false';
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (x, y, dist = 31, az = -8, el = 6) => ({ target: [x, y, 0], az, el, dist });

const R = M.REL, L = M.LADDER, W = M.WHILE, D = M.DIG_END, G = M.GRID;
const relTable = tbl(['', ...R.bs.map(b => `b = ${b}`)], M.REL_OPS.map(([op, f]) => [c(`a ${op} b`), ...R.bs.map(b => tf(f(R.a, b)))]));
const truthTable = tbl(['a', 'b', ...M.LOGIC.slice(2).map(([n]) => c(n))], M.ROWS.map(([a, b]) => [tf(a), tf(b), ...M.LOGIC.slice(2).map(([, f]) => tf(f(a, b)))]));
const demTable = tbl(['a', 'b', ...M.DEM.flatMap(d => [c(d.l), c(d.r)])], M.ROWS.map(([a, b]) => [tf(a), tf(b), ...M.DEM.flatMap(d => [tf(d.fl(a, b)), tf(d.fr(a, b))])]));
const whileTable = tbl(['k', 'sum', c(`k <= ${W.last}`)], M.WHILE_T.at(-1).rows.map(r => [r.k, r.sum, tf(r.c)]));
const forCount = st => M.FOR_COUNT(st);
const digRows = M.DIG_T.filter(t => t.ln === 16).map(t => t.it);
const nBefore = it => Math.trunc(M.DIG.n0 / 10 ** it);
const digTable = tbl(['n', c("n % 10"), c("n / 10")], digRows.map(it => [nBefore(it), nBefore(it) % 10, Math.trunc(nBefore(it) / 10)]));
const nRT = M.RT.show;

export const PAGES = [
  {
    kicker: "第 2 章", title: "选择与迭代", sub: "if、while 和 for",
    body: `
      <p class="lede">程序按顺序一条接一条地执行语句。有两件事会改变这个顺序：<b>选择</b>决定运行哪些语句，<b>迭代</b>让语句重复运行。</p>
      <p>图中的程序从 ${c(`n = ${M.FLOW.n0}`)} 开始。只要 ${c('n')} 不是 1，如果它是偶数就把 ${c('n')} 减半，如果是奇数就乘以 3 再加 1，并计一步。顶部的菱形是循环的判断；它下面的菱形是 if 的判断。红色标记是执行点，旁边的代码会点亮正在运行的那一行。</p>
      ${pre(M.FLOW_CODE)}
      <p>${c('n')} 依次为 ${M.FLOW_SEQ.join(', ')}。循环条件被检查 ${M.FLOW_TESTS} 次：${M.FLOW_STEPS} 次为真，然后一次为假，程序输出 ${c(M.FLOW_STEPS)}。</p>
      <p>本章是 AP 计算机科学 A 的第 2 单元，占选择题得分的 25–35%：布尔表达式和 if 语句（2.1–2.6），while 和 for 循环（2.7–2.8），由它们构成的标准算法（2.9–2.10），循环中的循环（2.11），以及统计语句运行的次数（2.12）。</p>`,
    cam: cam(ST.flow - 0.9, 0.1, 32), lit: 'token', look: {}, scene: 'flow',
    fig: "流程图及其代码",
  },
  {
    kicker: '2.1', title: "含选择和重复的算法", sub: "三种基本构件",
    body: `
      <p class="lede">每个算法都由三样东西构成：<b>顺序</b>（步骤依次进行）、<b>选择</b>（一个判断）和<b>重复</b>（一个循环）。</p>
      <p>当算法接下来怎么进行取决于一个真或假的判断时，就发生了<b>选择</b>。<b>重复</b>是一个过程不断重复，直到达到期望的结果。两者都出现在日常的指示中：“如果下雨，就带伞”是选择；“搅拌直到糖溶化”是重复。</p>
      <p>算法可以用文字写出，也可以画成流程图：每个步骤一个方框，每个真假判断一个菱形，向上返回的箭头表示重复。图中现在用文字写出同一个算法：“n 是偶数吗？”“减半”“计一步”。代码用 Java 说的是完全相同的事。</p>
      <p>步骤的<b>顺序</b>会改变结果。下面两段代码包含相同的语句：</p>
      ${pre(M.ORDER_A)}${pre(M.ORDER_B)}
      <p>第一段使 ${c('x')} 停在 ${M.ORDER.a}；第二段则停在 ${M.ORDER.b}。在图中，如果把计步放在循环之后而不是循环里面，无论循环运行多少次，都只会输出 1。</p>`,
    cam: cam(ST.flow - 0.9, 0.1, 32, -4), lit: 'chart', look: { words: 1 }, scene: 'flow',
    fig: "同一个算法，用文字表达",
  },
  {
    kicker: '2.2', title: "布尔表达式", sub: "关系运算符",
    body: `
      <p class="lede"><b>布尔表达式</b>的值是两个值之一，${c('true')} 或 ${c('false')}。最简单的是用<b>关系运算符</b>比较两个值。</p>
      <p>${c('==')} 和 ${c('!=')} 测试两个值是否相同或不同。${c('<')}、${c('>')}、${c('<=')} 和 ${c('>=')} 比较数字。对于 ${c('int')}、${c('double')} 和 ${c('boolean')} 这样的基本类型，${c('==')} 比较的是实际的值。对于引用类型，它比较的是引用：两个变量是否引用同一个对象（2.6）。</p>
      <p>图中 ${c(`a`)} 的值是 ${R.a}，${c('b')} 依次取值 ${R.bs.join(', ')}。每次比较产生一个方块，为真时是红色：</p>
      ${relTable}
      <p>${c('=')} 是赋值；${c('==')} 是比较。布尔结果可以像其他值一样存储：${c("boolean same = a == b;")}</p>`,
    cam: cam(ST.rel - 0.2, 0, 30), lit: 'relres', look: {}, scene: 'rel',
    fig: "a 与 b 的六种比较",
  },
  {
    kicker: '2.3', title: "if 语句", sub: "单向选择和双向选择",
    body: `
      <p class="lede"><b>选择语句</b>改变语句的顺序执行。<b>if 语句</b>根据布尔表达式的值运行不同的代码段。</p>
      <p><b>单向选择</b>（if）有一个代码段，只在条件为真时运行：</p>
      ${pre(M.ONEWAY_CODE)}
      <p>${c(`temp`)} 为 ${M.IFE.temps[0]} 时它输出 ${M.oneway(M.IFE.temps[0]).map(c).join(' then ')}；为 ${M.IFE.temps[1]} 时只输出 ${M.oneway(M.IFE.temps[1]).map(c).join(' ')}。最后一行在 if 之后，所以总会运行。</p>
      <p><b>双向选择</b>（if-else）有两个代码段：条件为真时运行 if 的语句体，条件为假时运行 else 的语句体。恰好运行其中一个。</p>
      ${pre(M.IFE_CODE)}
      <p>图中让两个温度依次通过。在 ${M.IFE.temps[0]} 时，标记走真的通道，输出 ${M.IFE_T[0][1].out.map(c).join(' ')}；在 ${M.IFE.temps[1]} 时走假的通道，输出 ${M.IFE_T[1][1].out.map(c).join(' ')}。之后两者都输出 ${c('done')}。</p>`,
    cam: cam(ST.ife - 0.2, 0.3, 31), lit: 'ifefork', look: {}, scene: 'ife',
    fig: "if-else：走这条通道，或走那条",
  },
  {
    kicker: '2.4', title: "多路选择", sub: "if、else if、else",
    body: `
      <p class="lede"><b>多路选择</b>（if-else-if）依次测试一系列条件。第一个为真的条件运行它的代码段，并且<b>最多只运行一个</b>代码段。</p>
      ${pre(M.LADDER_CODE)}
      <p>图中让三个分数沿着这条链落下。${L.scores[0]} 没通过 ${c(`score >= ${L.cuts[0]}`)}，通过了 ${c(`score >= ${L.cuts[1]}`)}，被拦住：等级为 ${c(`"${M.grade(L.scores[0])}"`)}。下面的条件根本不会被检查。${L.scores[1]} 被第一道关 ${c(`"${M.grade(L.scores[1])}"`)} 拦住。${L.scores[2]} 三个条件都没通过，所以最后的 <b>else</b> 运行：${c(`"${M.grade(L.scores[2])}"`)}。如果没有结尾的 else，一个不满足任何条件的值就不会运行任何代码段。</p>
      <p>因为第一个为真的条件胜出，所以<b>顺序很重要</b>。先测试 ${c(`score >= ${L.cuts[2]}`)}，则 ${L.scores[1]} 得到 ${c(`"${M.gradeWrongOrder(L.scores[1])}"`)}：所有 ${L.cuts[2]} 或更高的分数都会在第一道关就被拦住。要把要求最高的测试放在最前面。</p>`,
    cam: cam(ST.ladder - 0.6, -0.1, 32), lit: 'gates', look: {}, scene: 'ladder',
    fig: "条件梯",
  },
  {
    kicker: '2.4', title: "嵌套 if 语句", sub: "if 里面的 if",
    body: `
      <p class="lede"><b>嵌套 if 语句</b>是指另一个 if、if-else 或 if-else-if 语句内部的 if、if-else 或 if-else-if 语句。</p>
      ${pre(M.NEST_CODE)}
      <p>内层条件<b>只在外层条件为真时</b>才计算。图中让三个人通过。年龄 ${M.NEST.cases[0][0]} 且有许可证的人两道关都通过，输出 ${c(M.NEST_T[0].at(-2).out[0])}。年龄 ${M.NEST.cases[1][0]} 且没有许可证的人通过外层测试而没通过内层：${c(M.NEST_T[1].at(-2).out[0])}。年龄 ${M.NEST.cases[2][0]} 的人没通过外层测试，所以标记绕过整个方框：${c('hasPermit')} 根本不会被看到，只输出 ${c('done')}。</p>
      <p>花括号决定 else 属于哪个 if。这里 else 在外层花括号之内，所以它与 ${c("if (hasPermit)")} 配对：不满 ${M.NEST.age} 的人根本看不到关于许可证的任何消息。</p>`,
    cam: cam(ST.nest - 0.3, 0.1, 32), lit: 'inner', look: {}, scene: 'nest',
    fig: "if 里面的 if",
  },
  {
    kicker: '2.5', title: "复合布尔表达式", sub: "!、&& 和 ||",
    body: `
      <p class="lede"><b>逻辑运算符</b> ${c('!')}（非）、${c('&&')}（与）和 ${c('||')}（或）把布尔表达式组合成一个本身也为真或假的表达式。</p>
      <p>${c('!a')} 在 ${c('a')} 为假时为真，否则为假。${c("a && b")} 只在两者都为真时为真。${c("a || b")} 在 ${c('a')} 为真、${c('b')} 为真或两者都为真时为真。图中逐行走过每一种组合：</p>
      ${truthTable}
      <p>优先级顺序是先 ${c('!')}，然后 ${c('&&')}，再 ${c('||')}。所以当 ${c(`a = ${M.PREC.a}`)}、${c(`b = ${M.PREC.b}`)}、${c(`c = ${M.PREC.c}`)} 时，表达式 ${c("!a || b && c")} 的意思是 ${c("(!a) || (b && c)")}：${c(M.PREC.val)}。把它改成 ${c("(!a || b) && c")} 的组合方式则得到 ${c(M.PREC.wrong)}。括号可以让顺序一目了然。</p>
      <p>关系运算符先于逻辑运算符，所以 ${c("x > 0 && x < 10")} 先比较、后组合：对严格介于 0 和 10 之间的每个 ${c('x')}，它都为真。</p>`,
    cam: cam(ST.logic, -0.3, 31), lit: 'ops', look: {}, scene: 'logic',
    fig: "真值表",
  },
  {
    kicker: '2.5', title: "短路求值", sub: "右侧可能永远不会运行",
    body: `
      <p class="lede">当 ${c('&&')} 或 ${c('||')} 的左操作数已经决定了结果时，Java 不会再计算右边的操作数。这就是<b>短路求值</b>。</p>
      <p>${c("false && anything")} 为假，${c("true || anything")} 为真，无论右侧会是什么。所以右侧被跳过。图中计算两个表达式，先用 ${c(`x = ${M.SHORT.xs[0]}`)}，再用 ${c(`x = ${M.SHORT.xs[1]}`)}：</p>
      ${pre(M.SHORT_EXPR)}
      <p>当 ${c(`x = ${M.SHORT.xs[0]}`)} 时，两个表达式的两侧都会运行。${c(`${M.SHORT.k} / ${M.SHORT.xs[0]}`)} 是 ${Math.trunc(M.SHORT.k / M.SHORT.xs[0])}（整数除法），不大于 ${M.SHORT.cut}，所以第一个是 ${c(M.SHORT_T[0][0].val)}，第二个也是。</p>
      <p>当 ${c(`x = ${M.SHORT.xs[1]}`)} 时，${c("x != 0")} 为假，所以第一个立刻为 ${c(M.SHORT_T[1][0].val)}；${c("x == 0")} 为真，所以第二个立刻为 ${c(M.SHORT_T[1][1].val)}。两个表达式中 ${c(`${M.SHORT.k} / x`)} 都不会运行，这正好：用零去除 ${c('int')} 会抛出 ${c('ArithmeticException')}。</p>
      <p>这使左操作数成为一道防护。反过来写，${c(`${M.SHORT.k} / x > ${M.SHORT.cut} && x != 0`)} 会先做除法，当 ${c('x')} 为 0 时就会崩溃。</p>`,
    cam: cam(ST.short + 0.2, 0.1, 31), lit: 'shortR', look: {}, scene: 'short',
    fig: "被跳过的右侧",
  },
  {
    kicker: '2.6', title: "等价的布尔表达式", sub: "真值表和德摩根定律",
    body: `
      <p class="lede">如果两个布尔表达式在所有情况下的值都相同，它们就是<b>等价</b>的。真值表（每种输入组合一行）可以证明这一点。</p>
      <p><b>德摩根定律</b>给出两个等价关系：</p>
      ${pre(M.DEM.map(d => `${d.l}  等价于  ${d.r}`))}
      <p>要把 ${c('!')} 推进括号内，需要对每个部分取反，并把 ${c('&&')} 换成 ${c('||')}，或把 ${c('||')} 换成 ${c('&&')}。图中第二个表达式的每一列滑到第一个表达式上：每一行的颜色都相同。</p>
      ${demTable}
      <p>忘了交换运算符就不成立了：${c("!(a && b)")} 和 ${c("!a && !b")} 在 4 行中有 ${M.DEM_WRONG} 行不同。对比较取反要翻转运算符：${c("!(x > 5)")} 就是 ${c("x <= 5")}。所以 ${c("!(x >= 1 && x <= 10)")} 等价于 ${c("x < 1 || x > 10")}。</p>`,
    cam: cam(ST.dem - 0.6, -0.2, 31), lit: 'dem1', look: {}, scene: 'dem',
    fig: "德摩根定律，上下叠放",
  },
  {
    kicker: '2.6', title: "比较对象", sub: "== 与 equals 的对比",
    body: `
      <p class="lede">两个不同的变量可以保存对同一个对象的引用。对引用使用 ${c('==')} 和 ${c('!=')}，问的是它们是否引用<b>同一个对象</b>，而不是两个对象的内容是否相同。</p>
      ${pre(M.REFS_CODE)}
      <p>${c("s2 = s1")} 复制了引用，所以 ${c('s1')} 和 ${c('s2')} 指向同一个对象：${c("s1 == s2")} 为 ${c(tf(M.REFS_CMP[0].v))}。${c('s3')} 引用第二个对象，字母相同：${c("s1 == s3")} 为 ${c(tf(M.REFS_CMP[1].v))}。</p>
      <p>类通常定义一个 ${c('equals')} 方法，说明什么时候两个对象算相等，通常通过比较它们的属性。${c("细绳")} 的版本比较各个字符，所以 ${c('s1.equals(s3)')} 是 ${c(tf(M.REFS_CMP[2].v))}。比较字符串要用 ${c('equals')}，永远不要用 ${c('==')}。</p>
      <p>引用可以用 ${c('==')} 或 ${c('!=')} 与 ${c('null')} 比较，以判断它是否引用了某个对象：${c("s4 == null")} 为 ${c(tf(M.REFS_CMP[3].v))}。（重写 ${c('equals')} 方法不在课程范围内。）</p>`,
    cam: cam(ST.refs - 0.4, 0.2, 31), lit: 'cmp', look: {}, scene: 'refs',
    fig: "指向同一个对象的两个引用",
  },
  {
    kicker: '2.7', title: "while 循环", sub: "检查、运行、再检查",
    body: `
      <p class="lede"><b>迭代</b>是重复的一种形式：迭代语句在布尔表达式为真期间，把一个代码段重复运行零次或多次。</p>
      <p>在 <b>while 循环</b>中，布尔表达式在每次执行循环体之前计算，包括第一次。为真时循环体运行；为假时循环结束，程序继续执行循环之后的内容。</p>
      ${pre(M.WHILE_CODE)}
      <p><b>追踪表</b>在每次检查条件时记录各个变量。图中逐行填写它：</p>
      ${whileTable}
      <p>条件被检查 ${M.WHILE_TESTS} 次，循环体运行 ${M.WHILE_BODY} 次：最后一次检查是为假的那一次。循环以 ${c(`k = ${M.WHILE_T.at(-1).k}`)} 结束，输出 ${c(M.WHILE_SUM)}。</p>`,
    cam: cam(ST.while - 0.4, 0.2, 31), lit: 'trace', look: {}, scene: 'while',
    fig: "追踪一个 while 循环",
  },
  {
    kicker: '2.7', title: "出错的循环", sub: "从不运行、永不停止、少一次",
    body: `
      <p class="lede">大多数循环错误是这三种之一：循环从不运行，永不停止，或者多运行一次或少运行一次。</p>
      <p>如果布尔表达式第一次就为假，<b>循环体永远不会执行</b>。${c('k')} 为 ${M.ERR[0].k0} 时的 ${c(M.ERR[0].code[1])} 只检查一次就继续往下走（顶行）。</p>
      <p>当布尔表达式始终为真时，就发生<b>无限循环</b>。在中间一行，${c('k')} 依次为 ${M.ERR_R[1].ks.slice(0, 5).join(', ')}、……，永远不会是 6，所以 ${c(M.ERR[1].code[1])} 永远不会变为假。循环体从不改变其条件中的变量的循环，也是如此。</p>
      <p><b>差一错误</b>是指循环多运行一次或少运行一次。本应输出 1 到 ${M.ERR[2].want}，最下面的循环却输出了 ${c(M.ERR_PRINT)}：${c(M.ERR[2].code[1])} 在 ${M.ERR[2].want} 之前就停了。${c(`k <= ${M.ERR[2].want}`)} 可以修正它。</p>
      ${pre(M.ERR[2].code)}
      <p>检查循环的边界：第一遍、最后一遍，以及使它结束的那次检查。</p>`,
    cam: cam(ST.err - 0.4, -0.1, 32), lit: 'forever', look: {}, scene: 'err',
    fig: "从不运行、永不停止、少一次",
  },
  {
    kicker: '2.8', title: "for 循环", sub: "初始化、布尔表达式、更新",
    body: `
      <p class="lede"><b>for 循环</b>把计数循环的三个部分放在头部：<b>初始化</b>、<b>布尔表达式</b>和<b>更新</b>。</p>
      ${pre(M.FOR_CODE)}
      <p>初始化只运行<b>一次</b>，在第一次检查之前。它设置的变量就是<b>循环控制变量</b>。布尔表达式在初始化之后立刻计算，之后每次更新后再计算，直到它为假。每一遍中，更新在整个循环体之后、下一次检查之前运行。</p>
      <p>图中的标记依次经过 初始化 → 检查 → 循环体 → 更新 → 检查 ……。每个站点下的计数：初始化 ${forCount('init')}，检查 ${forCount('test')}，循环体 ${forCount('body')}，更新 ${forCount('update')}。它输出 ${M.FOR_T.at(-1).out.map(c).join(', ')}，每个独占一行。</p>
      <p>for 循环可以改写成等价的 while 循环，反之亦然：</p>
      ${pre(M.FOR_WHILE)}
      <p>有一点不同：在 for 头部声明的 ${c('i')} 只存在于循环内部；在 while 循环之前声明的，之后仍然存在。</p>`,
    cam: cam(ST.for - 0.4, 0.2, 31), lit: 'forring', look: {}, scene: 'for',
    fig: "初始化、检查、循环体、更新",
  },
  {
    kicker: '2.9', title: "数位与整除", sub: "% 10、/ 10 和 % k",
    body: `
      <p class="lede">有两种标准算法用到取余运算符：<b>逐位拆分一个整数</b>，以及测试一个整数能否被另一个整数<b>整除</b>。</p>
      <p>对于正的 ${c("int n")}，${c("n % 10")} 是它的最后一位数字，${c("n / 10")}（整数除法）是去掉那一位数字后的 ${c('n')}。重复，直到 ${c('n')} 为 0：</p>
      ${digTable}
      ${pre(M.DIG_CODE)}
      <p>图中把 ${M.DIG.n0} 的各位数字从右边一个个剥下来，${M.DIG_DIGITS.slice().reverse().join(', ')}，每一位都经过 ${c('d')}。</p>
      <p>${c("a % b == 0")} 为真，恰好当 ${c('a')} 能被 ${c('b')} 整除。${c(`${M.DIV.n} % ${M.DIV.ks[1]}`)} 是 ${M.DIV.rem[1]}，所以 ${M.DIV.n} 能被 ${M.DIV.ks[1]} 整除；${c(`${M.DIV.n} % ${M.DIV.ks[0]}`)} 是 ${M.DIV.rem[0]}，所以它不能被 ${M.DIV.ks[0]} 整除。用 2 做同样的测试可以区分偶数和奇数，就像循环中的 ${c("d % 2 == 1")} 那样。</p>`,
    cam: cam(ST.dig - 0.5, 0.1, 32), lit: 'digits', look: {}, scene: 'dig',
    fig: "剥离各位数字",
  },
  {
    kicker: '2.9', title: "求和、平均值、极值和计数", sub: "随循环运行不断累积",
    body: `
      <p class="lede">另外三种标准算法，会在循环<b>之前</b>声明一个变量来保存运行中的值，并在循环<b>内部</b>更新它：求和、求最小值或最大值，以及计数。</p>
      <p><b>求和</b>从 0 开始，逐个加上每个值：${c("sum += d")}。对于 ${M.DIG.n0}，${c('sum')} 最终为 ${D.sum}。</p>
      <p><b>平均值</b>是总和除以值的个数。注意整数除法：</p>
      ${pre(M.AVG_CODE)}
      <p>${c('avg')} 是 ${M.DIG_AVG}；${c('avgInt')} 是 ${M.DIG_AVG_INT}，小数部分被丢掉了。要先类型转换再除，不要先除再转换。</p>
      <p><b>最大值</b>保存到目前为止最大的值，每当遇到更大的值就替换它：${c("if (d > max)")}。这里 ${c('max')} 最终为 ${D.max}。可以让它从第一个值开始，或者从一个真实值不可能小于的值开始：0 之所以可行，只是因为数位永远不是负数；一般情况下请使用 ${c('Integer.MIN_VALUE')}。<b>最小值</b>则是镜像：从 ${c('Integer.MAX_VALUE')} 开始，测试 ${c('<')}；最小的数位是 ${M.DIG_MIN}。</p>
      <p>统计满足某条件的次数的<b>计数</b>从 0 开始，在 if 内部加 1：${c("if (d % 2 == 1)")} 统计奇数数位，共 ${D.odd} 个。</p>`,
    cam: cam(ST.dig - 0.5, 0.1, 32, -12), lit: 'acc', look: {}, scene: 'dig',
    fig: "求和、最大值与计数",
  },
  {
    kicker: '2.10', title: "字符串算法", sub: "反转并统计子字符串",
    body: `
      <p class="lede">字符串算法沿着字符串移动一个索引，在每个位置取一个子字符串：用来<b>构建新字符串</b>，或<b>测试、统计</b>具有某种性质的子字符串。</p>
      <p>要<b>反转</b>字符串，把每个字符放到目前已构建内容的前面。${c('substring(i, i + 1)')} 是索引 ${c('i')} 处的那个字符：</p>
      ${pre(M.REV_CODE)}
      <p>${c('rev')} 逐步增长：${M.REV_T.map(t => c(`"${t.rev}"`)).join(', ')}。（${c("rev = rev + word.substring(i, i + 1)")} 会原样复制该单词。）</p>
      <p>要<b>统计</b>满足某条件的子字符串个数，让窗口沿字符串滑动并逐个测试：</p>
      ${pre(M.CNT_CODE)}
      <p>窗口 ${c(`substring(i, i + ${M.STR.find.length})`)} 查看 ${M.CNT_T.map(t => c(`"${t.w}"`)).join(', ')}，匹配的是：${M.CNT}，所以 ${c('count')} 是 ${M.CNT}。最后一个窗口从索引 ${M.CNT_T.at(-1).i} 开始，所以 ${c('i')} 必须在 ${c(`s.length() - ${M.STR.find.length - 1}`)} 之前停止；再多走一步，${c(`substring(${M.STR.s.length - M.STR.find.length + 1}, ${M.STR.s.length + 1})`)} 就会越过末尾并抛出 ${c('StringIndexOutOfBoundsException')}。</p>
      <p>用 ${c('equals')} 比较子字符串。要<b>判断是否存在</b>具有该性质的子字符串，同样的循环可以在找到第一个时就停止，或者用 ${c('indexOf')} 返回给定子字符串第一次出现的位置，若没有则返回 −1。</p>`,
    cam: cam(ST.str - 0.6, 0.2, 33), lit: 'cnt', look: {}, scene: 'str',
    fig: "反转与计数",
  },
  {
    kicker: '2.11', title: "嵌套迭代", sub: "循环中的循环",
    body: `
      <p class="lede"><b>嵌套迭代</b>是指一个循环位于另一个循环的循环体中。内层循环会先执行完它的全部迭代，外层循环才进入下一次。</p>
      ${pre(M.GRID_CODE)}
      <p>对于 ${c("r = 0")}，内层循环让 ${c('c')} 从 0 取到 ${G.cols - 1}；然后 ${c('println')} 结束这一行，之后 ${c('r')} 才变为 1。图中逐格、逐行点亮网格：内层循环体运行 ${G.rows} × ${G.cols} = ${M.GRID_INNER} 次，并输出</p>
      <pre class="code">${M.GRID_OUT.map(l => esc(l.trimEnd())).join('\n')}</pre>
      <p>内层循环的边界可以依赖外层变量。这里内层循环运行 ${c("r + 1")} 次，所以各趟分别是 ${Array.from({ length: M.TRI.rows }, (_, r) => r + 1).join(', ')}：</p>
      ${pre(M.TRI.code)}
      <p>${c('count')} 最终为 ${M.TRI.count}，得到的是三角形而不是矩形。</p>`,
    cam: cam(ST.grid - 0.4, 0.4, 31), lit: 'grid', look: {}, scene: 'grid',
    fig: "网格，逐行",
  },
  {
    kicker: '2.12', title: "非正式运行时分析", sub: "数一条语句运行了多少次",
    body: `
      <p class="lede"><b>语句执行次数</b>是一条语句运行的次数。通常通过追踪几趟并分析循环，非正式地求出。</p>
      ${pre(M.RT_ONE)}
      <p>${c('i')} 从 0 取到 ${c("n − 1")} 时，${c('count++')} 运行 ${c('n')} 次。检查 ${c("i < n")} 运行 ${c("n + 1")} 次：多一次，用来结束循环。</p>
      ${pre(M.RT_TWO)}
      <p>嵌套时，${c('n')} 趟外层循环各自运行内层循环 ${c('n')} 次：${c('count++')} 运行 ${c("n × n")} 次。对于 ${c(`n = ${nRT}`)}，是 ${M.countOne(nRT)} 对比 ${M.countTwo(nRT)}；对于 ${c(`n = ${M.RT.nMax}`)}，是 ${M.countOne(M.RT.nMax)} 对比 ${M.countTwo(M.RT.nMax)}。随着 ${c('n')} 增大，图中两者都在增长：${c('n')} 加倍时，一个加倍，另一个变为四倍。</p>
      <p>根据循环边界来数。${c("for (int i = 1; i <= n; i++)")} 也运行 ${c('n')} 次；${c("i < n")} 从 1 开始则运行 ${c("n − 1")} 次；像上一页那样的三角形运行 1 + 2 + … + ${c('n')} 次。比较这类次数，就是不用秒表也能说明一个循环比另一个快的方法。</p>`,
    cam: cam(ST.rt - 0.4, 0, 31), lit: 'rttwo', look: {}, scene: 'rt',
    fig: "n 对比 n × n",
  },
];

// ---------- breakdowns ----------
const step = (T, key, s) => T[M.stepAt(T.length, M.U(s, key)).k];
const caseOf = (Ts, key, s) => M.casesAt(Ts, M.U(s, key), 0.25).j;
export const PLATES = {
  chart: { text: "算法的流程图：方框是步骤，菱形是真假判断，左侧向上的箭头表示重复。", facts: () => [['decisions', "2（循环、if）"], ["条件检查次数", M.FLOW_TESTS], ["已计步骤数", M.FLOW_STEPS]] },
  token: { text: "执行点：一次一条语句，按顺序执行，除非某个判断把它送入某条分支，或送回循环开头。", facts: s => { const t = step(M.FLOW_T, 'flow', s); return [['at', t.node], ['line', t.ln + 1]]; } },
  flowmem: { text: "变量，就像装着值的盒子。只有赋值语句才会改变值。", facts: s => { const t = step(M.FLOW_T, 'flow', s); return [['n', t.n ?? '—'], ['steps', t.steps ?? '—'], ["n 的取值", M.FLOW_SEQ.join(' → ')]]; } },
  relcells: { text: "两个 int 变量。比较它们只读取其值，不会改变任何一个。", facts: s => [['a', R.a], ['b', M.relAt(M.U(s, 'rel')).b]] },
  relres: { text: "每个关系表达式的结果都是 boolean：红色为 true，无色为 false。", facts: s => { const b = M.relAt(M.U(s, 'rel')).b; return M.REL_OPS.map(([op, f]) => [`a ${esc(op)} b`, tf(f(R.a, b))]); } },
  numline: { text: "a（红）和 b（蓝）在数轴上的位置：< 和 > 询问谁更靠左。", facts: s => [['a', R.a], ['b', M.relAt(M.U(s, 'rel')).b]] },
  ifefork: { text: "if-else：条件只检查一次，然后两个语句体恰好运行一个，之后两条分支重新汇合。", facts: s => { const t = M.IFE.temps[caseOf(M.IFE_T, 'ife', s)]; return [['temp', t], [esc(`temp >= ${M.IFE.cut}`), tf(t >= M.IFE.cut)], ['prints', M.ifeTrace(t).at(-1).out.join(', ')]]; } },
  ifemem: { text: "条件所读取的变量，以及目前已输出的内容。", facts: () => M.IFE.temps.map(t => [`temp ${t}`, M.ifeTrace(t).at(-1).out.join(', ')]) },
  gates: { text: "从上往下检查各个条件。第一个为真的条件接住该值；它下面的都会被跳过，不再检查。", facts: s => { const sc = L.scores[caseOf(M.LADDER_T, 'ladder', s)]; return [['score', sc], ['checked', M.ladderTrace(sc).filter(t => t.cond !== undefined && t.gate < 3).length], ['grade', `"${M.grade(sc)}"`]]; } },
  bins: { text: "四个分段。至多运行一个；只有没有任何条件为真时才运行 else。", facts: () => L.scores.map(sc => [`score ${sc}`, `"${M.grade(sc)}"`]) },
  ladmem: { text: "被评级的分数，以及这条链给出的等级。", facts: () => [['scores', L.scores.join(', ')], [`顺序错误时，${L.scores[1]} 得到`, `"${M.gradeWrongOrder(L.scores[1])}"`]] },
  outer: { text: "外层 if。当它的条件为 false 时，标记会绕过其内部的全部内容。", facts: s => { const [a] = M.NEST.cases[caseOf(M.NEST_T, 'nest', s)]; return [['age', a], [esc(`age >= ${M.NEST.age}`), tf(a >= M.NEST.age)]]; } },
  inner: { text: "内层 if-else，位于外层语句体内。只有外层条件为 true 时才会计算它的条件。", facts: s => { const [a, p] = M.NEST.cases[caseOf(M.NEST_T, 'nest', s)]; return [['hasPermit', String(p)], ['evaluated', a >= M.NEST.age ? 'yes' : 'no']]; } },
  nestmem: { text: "两个变量，以及输出。", facts: () => M.NEST.cases.map((cs, i) => [`age ${cs[0]}，${cs[1] ? 'permit' : "无许可证"}`, M.NEST_T[i].at(-1).out.join(', ')]) },
  inputs: { text: "两个 boolean 有四种组合，所以表有四行。", facts: () => [['rows', M.ROWS.length]] },
  ops: { text: "&amp;&amp; 仅当两者都为真时才为真；|| 当任一为真时为真；! 取反。红色表示 true。", facts: s => { const [a, b] = M.ROWS[Math.min(3, Math.floor(M.U(s, 'logic') * 4))]; return [["a, b", `${a}, ${b}`], ["a &amp;&amp; b", tf(a && b)], ["a || b", tf(a || b)], ['!a', tf(!a)]]; } },
  shortL: { text: "左操作数总是最先计算。", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return [['x', M.SHORT.xs[j]], ["x != 0", tf(M.SHORT_T[j][0].left)], ["x == 0", tf(M.SHORT_T[j][1].left)]]; } },
  shortR: { text: "只有左操作数不能确定结果时，才会运行右操作数。这里跳过它可以避免除以零。", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return [['x', M.SHORT.xs[j]], ["在 &amp;&amp; 中求值", M.SHORT_T[j][0].ran ? 'yes' : 'no'], ["在 || 中求值", M.SHORT_T[j][1].ran ? 'yes' : 'no']]; } },
  shortRes: { text: "整个表达式的值。", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return M.SHORT_EXPR.map((e, i) => [esc(e), tf(M.SHORT_T[j][i].val)]); } },
  shortmem: { text: "两个表达式都要测试的变量。", facts: () => [['values', M.SHORT.xs.join(', ')]] },
  demab: { text: "a 和 b 的每一种组合：真值表需要全部四种。", facts: () => [['rows', 4]] },
  dem1: { text: `${esc(M.DEM[0].l)} 和 ${esc(M.DEM[0].r)}：每一行都相同，所以它们等价。`, facts: () => [["匹配的行", `${M.ROWS.filter(([a, b]) => M.DEM[0].fl(a, b) === M.DEM[0].fr(a, b)).length} / 4`]] },
  dem2: { text: `${esc(M.DEM[1].l)} 和 ${esc(M.DEM[1].r)}：每一行都相同，所以它们等价。`, facts: () => [["匹配的行", `${M.ROWS.filter(([a, b]) => M.DEM[1].fl(a, b) === M.DEM[1].fr(a, b)).length} / 4`]] },
  vars: { text: "每个变量保存一个引用（箭头），或 null。s1 和 s2 保存的是同一个引用。", facts: () => [["s1, s2", "对象 1"], ['s3', "对象 2"], ['s4', 'null']] },
  objs: { text: `两个独立的 String 对象，内容都是 "${M.REFS.word}"。== 能区分它们；equals 不能。`, facts: () => [["s1 == s3", tf(M.REFS_CMP[1].v)], ['s1.equals(s3)', tf(M.REFS_CMP[2].v)]] },
  cmp: { text: "引用上的 ==：是同一个对象吗？equals：内容相同吗？", facts: s => { const C = M.REFS_CMP[M.refsAt(M.U(s, 'refs')).j]; return [[esc(C.e), tf(C.v)]]; } },
  whilemem: { text: "循环的变量：sum 累加，k 计数并控制循环。", facts: s => { const t = step(M.WHILE_T, 'while', s); return [['sum', t.sum], ['k', t.k ?? '—']]; } },
  whileout: { text: "循环之后的 println 只运行一次，即条件终于为 false 时。", facts: () => [['prints', M.WHILE_SUM]] },
  trace: { text: "每检查一次条件就多一行。最后一行为 false：循环在此结束。", facts: () => [['checks', M.WHILE_TESTS], ["循环体运行", M.WHILE_BODY]] },
  never: { text: "第一次检查时条件就为 false，所以循环体运行零次。", facts: () => [["k 的初始值", M.ERR[0].k0], ["循环体运行", 0]] },
  forever: { text: "k 从 1 开始每次增加 2，所以永远不会是 6：k != 6 总是 true，循环永不结束。", facts: () => [['k', `${M.ERR_R[1].ks.slice(0, 6).join(', ')}, …`]] },
  offby: { text: "k &lt; 5 在 k 为 5 时为 false，所以永远不会输出 5：少执行了一趟。", facts: () => [['prints', M.ERR_PRINT], ['fix', esc(`k <= ${M.ERR[2].want}`)]] },
  forinit: { text: "初始化在一切开始之前只运行一次，并声明循环控制变量。", facts: () => [['runs', forCount('init')]] },
  forring: { text: "循环：检查、循环体、更新、再检查。更新发生在整个循环体之后。", facts: () => [['checks', forCount('test')], ['body', forCount('body')], ['updates', forCount('update')]] },
  formem: { text: "循环控制变量，以及输出。", facts: s => { const t = step(M.FOR_T, 'for', s); return [['i', t.i], ['printed', t.out.join(', ') || '—']]; } },
  digits: { text: "n % 10 是最后一位数字；n / 10 去掉它。重复直到 n 为 0。", facts: s => { const t = step(M.DIG_T, 'dig', s); return [['n', t.n], ['d', t.d ?? '—']]; } },
  acc: { text: "在循环前声明、在循环内更新：一个和、一个最大值，以及奇数数位的计数。", facts: s => { const t = step(M.DIG_T, 'dig', s); return [['sum', t.sum], ['max', t.max], ['odd', t.odd], ['average', `${D.sum} / ${M.DIG_COUNT} = ${M.DIG_AVG}`]]; } },
  rev: { text: "每个字符都放在已构建内容的前面：最后一个字符最终排在最前。", facts: () => [['word', `"${M.STR.word}"`], ['rev', `"${M.REV}"`]] },
  cnt: { text: "一个两个字母的窗口向后滑动；每当它的子字符串等于目标，count 就加一。", facts: () => [['windows', M.CNT_T.length], ['matches', M.CNT]] },
  grid: { text: "每一行是外层循环的一趟；每个格子是内层循环的一趟。内层循环先结束，外层才继续。", facts: s => { const t = step(M.GRID_T, 'grid', s); return [['r', t.r], ['c', Math.min(t.c, G.cols - 1)], ["内层循环体运行", `${t.inner} of ${M.GRID_INNER}`]]; } },
  gridout: { text: "print 停留在当前行；println 在每行之后换行。", facts: () => M.GRID_OUT.map((l, r) => [`row ${r}`, l.trimEnd()]) },
  rtone: { text: "一个循环：循环体运行 n 次。", facts: s => { const n = M.rtAt(M.U(s, 'rt')); return [['n', n], ["count++ 运行", M.countOne(n)], ["i < n 检查", M.testsOne(n)]]; } },
  rttwo: { text: "嵌套循环：n 趟、每趟含 n 次的循环，一共 n × n 次。", facts: s => { const n = M.rtAt(M.U(s, 'rt')); return [['n', n], ["count++ 运行", M.countTwo(n)]]; } },
};
