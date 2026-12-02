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
const goalSq = `列 ${R.goal[0] + 1}，行 ${R.goal[1] + 1}`;
const EVEN_IF = ['IF(n MOD 2 = 0)', '{', "  even ← true", '}', 'ELSE', '{', "  even ← false", '}'], EVEN_B = ["even ← (n MOD 2 = 0)"];
const evens = [7, 10].map(n => [n, M.run(["n ← " + n, ...EVEN_IF]).vars.even, M.run(["n ← " + n, ...EVEN_B]).vars.even]);
const SEARCH = ["found ← false", "FOR EACH item IN aList", '{', '  IF(item = target)', '  {', "    found ← true", '  }', '}'];
const CONTRARY = ["PROCEDURE contrary(prog)", '{', '  IF(halts(prog, prog))', '  {', "    REPEAT UNTIL(false)", '    {', '    }', '  }', '}'];
const truth = [[true, true], [true, false], [false, true], [false, false]].map(([p, q]) => [p, q, ...["p AND q", "p OR q", "NOT p"].map(e => M.run([`p ← ${p}`, `q ← ${q}`, `r ← ${e}`]).vars.r)]);
const B0 = M.BOOLS, CN = M.CONDS;
const lastBin = M.BIN[M.BIN.length - 1];

export const PAGES = [
  {
    kicker: "第 3 章", title: "算法与编程", sub: "考试中的伪代码，逐行运行",
    body: `
      <p class="lede"><b>算法</b>是完成某项特定任务的有限指令集合。程序就是用编程语言写成的算法，这样计算机才能执行它。</p>
      <p>图中用考试自己的伪代码运行一个程序。机器人（红色三角形）从左下角的方格出发，朝向右方，必须到达位于 ${goalSq} 的蓝色目标方格。<code>GoalReached()</code> 是一个过程，当机器人位于目标上时返回 <code>true</code>，考试题目就是这样定义此类过程的。</p>
      ${pre(M.MAZE.lines)}
      <p>每循环一次，如果前方的方格是空的，机器人就向前移动，否则向左转。它检查目标 ${M.MAZE_CHECKS} 次，移动 ${M.MAZE_MOVES} 格，转向 ${M.MAZE_TURNS} 次。卡片上的红线是正在运行的语句。</p>
      <p>每个算法都由三种要素构成：<b>顺序</b>（步骤依次执行）、<b>选择</b>（<code>IF</code>：运行哪些步骤取决于条件）和<b>迭代</b>（<code>REPEAT</code>：步骤再次运行）。同一个算法可以用自然语言、图示、伪代码或编程语言来书写。</p>
      <p>机器人的命令列在考试参考页上：<code>MOVE_FORWARD()</code>、<code>ROTATE_LEFT()</code> 和 <code>ROTATE_RIGHT()</code>（原地旋转 90°），以及 <code>CAN_MOVE(direction)</code>，如果该方向（相对机器人的朝向：左、右、前或后）的方格是空的，则为 true。机器人若被要求移入被挡住的方格或移出网格，就停在原地，程序也随之停止。</p>
      <p>本章是 AP 计算机科学原理的大概念 3，也是考试中占比最大的一个：占选择题的 <b>30–35%</b>。考试会提供参考页，其中包含这里用到的每条语句。</p>`,
    cam: cam('maze', -0.65, 0, 23), lit: 'robot', look: {}, scene: 'maze',
    fig: "由循环驱动的机器人",
  },
  {
    kicker: '3.1', title: "变量与赋值", sub: "给值起的名字",
    body: `
      <p class="lede"><b>变量</b>是程序中保存值的抽象。它一次只能存储一个值，不过这个值可以是包含许多元素的列表。</p>
      <p><b>赋值运算符</b> ${c('←')} 改变变量所代表的值。${c("a ← expression")} 先计算表达式，再把结果的一份副本放进 <code>a</code>。变量保存的是最近一次赋给它的值：</p>
      ${pre(M.VARS.lines.slice(0, 4), [1])}
      <p>显示 ${c(M.VARS.out[0])}：第 2 行把值 1 复制进了 <code>b</code>，之后改变 <code>a</code> 不会影响 <code>b</code>。</p>
      <p>程序的其余部分交换 <code>a</code> 和 <code>b</code>。这需要第三个变量：单独使用 ${c("a ← b")} 会在 <code>a</code> 的值被保存之前就把它覆盖掉。所以 <code>temp</code> 先保存一份副本。整个程序显示 ${out(M.VARS)}。</p>
      <p>编程语言提供各种数据<b>类型</b>：数、布尔值、字符串和列表。有些值更适合某种类型：计数适合用数，是或否的设置适合用布尔值，邮政编码适合用字符串（它从不用来求和，而且可能以 0 开头）。</p>
      <p><b>有意义的名称</b>，例如用 <code>score</code> 或 <code>canVote</code> 而不是 <code>x</code>，使代码更易读，也说明每个值代表什么。</p>`,
    cam: cam('vars', 0, 0.2, 21), lit: 'cells', look: {}, scene: 'vars',
    fig: "赋值会复制值",
  },
  {
    kicker: '3.2', title: "列表与数据抽象", sub: "一个名字下的多个值",
    body: `
      <p class="lede"><b>列表</b>是<b>元素</b>的有序序列。每个元素都有唯一的<b>索引</b>：在考试中，第一个元素的索引是 1。</p>
      ${pre(M.LIST.lines)}
      <p>${c(M.LIST.lines[0])} 创建一个含四个元素的列表；${c("aList ← []")} 会创建一个空列表。${c(M.LIST.lines[1])} 赋值的是列表的一份<b>副本</b>，所以之后改变 <code>scores[1]</code> 不会影响 <code>copy</code>：程序显示 ${out(M.LIST)}。</p>
      <p>索引从 1 到列表的长度。使用任何其他索引，例如这里的 <code>scores[5]</code>，都是错误：程序会显示错误信息并停止。</p>
      <p><b>数据抽象</b>给一组数据起一个名字，把它是什么（一份测验成绩列表）与它具体如何存储的细节分开。用列表 <code>scores</code> 写的程序，无论有四个成绩还是四百个成绩，运行方式都一样：它比给每个成绩单独设一个变量的程序更容易开发和维护。</p>
      <p>列表让许多相关的项可以当作一个值来处理，它的元素也可以是不同类型。不同语言对列表的叫法不同，例如<b>数组</b>。</p>
      <p><b>字符串</b>是字符的有序序列，索引方式相同：在 <code>"data"</code> 中，索引 1 处的字符是 <code>d</code>。</p>`,
    cam: cam('list', -0.2, 0, 22), lit: 'copy', look: {}, scene: 'list',
    fig: "列表及其副本",
  },
  {
    kicker: '3.3', title: "数学表达式", sub: "顺序、算术与 MOD",
    body: `
      <p class="lede"><b>顺序</b>是按语句给出的先后次序执行算法的每一步。<b>代码语句</b>是表示要执行某个动作的一部分程序代码。</p>
      <p><b>表达式</b>可以是一个值、一个变量、作用于值的运算符，或对返回值的过程的调用。每个表达式都按语言规定的运算顺序求出一个值。</p>
      <p>考试中的算术运算符是 <code>+</code>、<code>-</code>、<code>*</code>、<code>/</code> 和 <code>MOD</code>。除法给出精确结果：${c(M.EXPR.lines[0].slice(8, -1))} 是 ${c(M.EXPR.out[0])}。<code>a MOD b</code> 是 <code>a</code> 除以 <code>b</code> 的<b>余数</b>（<code>a</code> ≥ 0 且 <code>b</code> &gt; 0，均为整数）。</p>
      <p>图中在有 ${CL.b} 个位置的钟面上数 ${CL.a} 步。它走了 ${Math.floor(CL.a / CL.b)} 整圈，又多走 ${CL.a % CL.b} 步：${CL.a} ÷ ${CL.b} = ${M.EXPR.out[0]} 圈，指针停在 ${M.EXPR.out[1]} = ${CL.a} MOD ${CL.b}。</p>
      ${pre(M.EXPR.lines)}
      <p>运算顺序和数学中的一样，<code>MOD</code> 与 <code>*</code>、<code>/</code> 同级，从左到右计算。所以第 3 行是 3 * 4 = 12，再 12 MOD 5 = 2，再 2 + 2：显示 ${c(M.EXPR.out[2])}。第 4 行的括号把它变成 20 MOD 5，结果是 ${c(M.EXPR.out[3])}。程序显示 ${out(M.EXPR)}。</p>
      <p>代码不仅给计算机读，也给人读：清晰的名称、排版和括号让算法的步骤更容易看懂。</p>`,
    cam: cam('expr', 0, 0.1, 22), lit: 'clock', look: {}, scene: 'expr',
    fig: `${CL.a} 步，绕 ${CL.b} 个位置`,
  },
  {
    kicker: '3.4', title: "绳", sub: "连接与子字符串",
    body: `
      <p class="lede"><b>字符串连接</b>把两个或多个字符串首尾相接，组成新字符串。<b>子字符串</b>是已有字符串的一部分。</p>
      <p>考试参考页没有自带的字符串过程，所以用到字符串的题目会说明它所用的过程。本页用了两个，按这类题目的方式定义：</p>
      <ul><li><code>concat(str1, str2)</code> 返回一个字符串：<code>str1</code> 后面接着 <code>str2</code>。</li>
      <li><code>substring(str, start, length)</code> 返回 <code>length</code> 个字符，取自 <code>str</code>，从索引 <code>start</code> 开始（第一个字符的索引为 1）。</li></ul>
      ${pre(M.STR.lines)}
      <p><code>word</code> 变成 ${c(val(M.STR.vars.word))}。它的第 ${M.SUB.start} 到第 ${M.SUB.start + M.SUB.len - 1} 个字符就是子字符串：程序显示 ${out(M.STR)}。</p>
      <p>连接保持输入的顺序：<code>concat(second, first)</code> 会是 ${c(val(M.run(["x ← concat(\"" + M.STR.vars.second + '", "' + M.STR.vars.first + '")']).vars.x))}。而且两个过程都不会改变 <code>first</code>、<code>second</code> 或 <code>word</code>：每个都返回一个新字符串。</p>`,
    cam: cam('str', -0.2, 0, 22), lit: 'tiles', look: {}, scene: 'str',
    fig: "先连接，再拆开",
  },
  {
    kicker: '3.5', title: "布尔表达式", sub: "真或假",
    body: `
      <p class="lede"><b>布尔</b>值要么是 <code>true</code>，要么是 <code>false</code>。</p>
      <p><b>关系运算符</b> <code>=</code>、<code>≠</code>、<code>&gt;</code>、<code>&lt;</code>、<code>≥</code> 和 <code>≤</code> 比较两个变量、表达式或值，并求值为布尔值：<code>a = b</code> 为 <code>true</code>，当且仅当 <code>a</code> 和 <code>b</code> 相等；否则为 <code>false</code>。</p>
      <p><b>逻辑运算符</b>组合布尔值。如果条件为 false，<code>NOT condition</code> 为 true。只有两者都为 true 时，<code>condition1 AND condition2</code> 才为 true。只要其中一个或两个为 true，<code>condition1 OR condition2</code> 就为 true。每个操作数是一个布尔表达式或单个布尔值。</p>
      ${tbl(["<code>p</code>", "<code>q</code>", "<code>p AND q</code>", "<code>p OR q</code>", "<code>NOT p</code>"], truth.map(r => r.map(v => `<code>${v}</code>`)))}
      <p>在一个假想的国家，至少 16 岁才能驾驶，至少 18 岁才能投票。图中测试年龄 ${M.AGES.join(', ')}：</p>
      ${pre(M.BOOL_LINES)}
      <p>程序对它们显示 ${B0.map(b => c(b.out)).join(', ')}：只有 ${B0.filter(b => b.out === 'true').map(b => b.age).join(' and ')} 能驾驶但还不能投票。<code>INPUT()</code> 从用户处获取一个值。</p>`,
    cam: cam('bool', 0.2, 0.2, 23), lit: 'gates', look: {}, scene: 'bool',
    fig: "把比较组合成逻辑表达式",
  },
  {
    kicker: '3.6–3.7', title: "条件语句", sub: "IF、ELSE，以及一个套在另一个里面",
    body: `
      <p class="lede"><b>选择</b>根据条件是 true 还是 false，决定算法的哪些部分运行。</p>
      <p><b>条件语句</b>（if 语句）改变顺序的控制流。${c('IF(condition)')} 在条件为 <code>true</code> 时运行它的语句块，条件为 <code>false</code> 时什么也不做。有 <code>ELSE</code> 时，条件为 true 就运行第一个块，否则运行第二个块：两个中恰好运行一个。</p>
      <p><b>嵌套条件语句</b>是条件语句里面的条件语句。这里只有当第一个条件为 false 时，才会到达第二个 <code>IF</code>：</p>
      ${pre(M.COND_LINES)}
      <p>图中输入 ${CN.map(x => x.temp).join(', ')}。${CN[0].temp} 大于 30：${c('"' + CN[0].out + '"')}，<code>ELSE</code> 从不运行。${CN[1].temp} 没通过第一个测试，通过了第二个：${c('"' + CN[1].out + '"')}。${CN[2].temp} 两个都没通过：${c('"' + CN[2].out + '"')}。</p>
      <p>测试的顺序很重要。每个输入沿一条路径走，显示一个词；像计算机那样自上而下读这些条件，就能得出结果。</p>`,
    cam: cam('cond', -0.4, 0.3, 23), lit: 'temp', look: {}, scene: 'cond',
    fig: "一个值，一条路径",
  },
  {
    kicker: '3.8', title: "迭代", sub: "REPEAT n TIMES 与 REPEAT UNTIL",
    body: `
      <p class="lede"><b>迭代</b>是算法中重复的部分。它重复固定的次数，或直到满足某个条件为止。</p>
      <p>迭代语句通过把一块语句重复零次或多次，改变顺序的控制流。${c("REPEAT n TIMES")} 运行它的块 <code>n</code> 次。${c("REPEAT UNTIL(condition)")} 一遍又一遍地运行它的块，直到条件为 <code>true</code>：</p>
      ${pre(M.ITER.lines)}
      <p>第一个循环把 <code>n</code> 翻倍三次，程序显示 ${c(M.ITER.out[0])}。第二个不断翻倍，直到 <code>n</code> &gt; ${M.ITER_LIMIT}：它在每一趟之前检查条件，再运行 ${M.ITER.steps.filter(s => s.line === 8).length} 趟，并显示 ${c(M.ITER.out[1])}。</p>
      <p>在 <code>REPEAT UNTIL</code> 中，条件在每一趟<b>之前</b>检查。如果一开始就为 true，这个块根本不运行。如果条件永远不可能变为 true（比如这里循环把 <code>n</code> 乘以 1），循环就永不结束：这是<b>无限循环</b>。</p>`,
    cam: cam('iter', -0.4, 0, 22), lit: 'nbar', look: {}, scene: 'iter',
    fig: "n 翻倍，对照停止线",
  },
  {
    kicker: '3.9', title: "开发算法", sub: "方法不同，任务相同",
    body: `
      <p class="lede">算法可以用不同的方式书写，仍然完成同一个任务。而看起来相似的算法也可能给出不同的结果。</p>
      <p>图中并排运行两个算法。它们的语句相同，只是有两行交换了位置。A 先加再显示，B 先显示再加：A 显示 ${out(M.DEV_A)}，B 显示 ${out(M.DEV_B)}。</p>
      <p>有些条件语句可以写成等价的布尔表达式，反过来也一样。下面两种写法都把 <code>even</code> 设为 <code>n</code> 是否为偶数：</p>
      ${pre(EVEN_IF)}
      ${pre(EVEN_B)}
      <p>（当 <code>n</code> = ${evens.map(([n, a, b]) => `${n}，两者都得到 <code>${a}</code>${a === b ? '' : " 和 <code>" + b + '</code>'}`).join('; for ')} 时。）</p>
      <p>可以开发不同的算法来解决同一个问题。新算法可以来自一个想法、来自组合已有算法，或来自修改某个算法。一些值得了解的已有算法：求两个或更多数的最大值或最小值；计算总和或平均值；判断一个整数能否被另一个整数整除（<code>a MOD b = 0</code>）；以及寻找机器人走出迷宫的路径。</p>
      <p>基于已有的正确算法来构建，可以节省开发和测试的时间，也更容易发现错误：这些部分本来就已知可行。</p>`,
    cam: cam('dev', -0.3, 0.6, 22), lit: 'deva', look: {}, scene: 'dev',
    fig: "两行交换，输出不同",
  },
  {
    kicker: '3.10', title: "列表操作", sub: "INSERT, APPEND, REMOVE, LENGTH",
    body: `
      <p class="lede">考试参考页给出了一小组列表操作。INSERT 和 REMOVE 会移动其后的元素，所以索引始终是 1、2、3 …… 没有空缺。</p>
      ${tbl(['operation', "作用"], [
        [c('aList[i]'), "索引 <code>i</code> 处的元素"],
        [c("x ← aList[i]"), "把索引 <code>i</code> 处的元素赋给 <code>x</code>"],
        [c("aList[i] ← x"), "把 <code>x</code> 赋给索引 <code>i</code> 处的元素"],
        [c('INSERT(aList, i, value)'), "把索引 ≥ <code>i</code> 的元素右移，把 <code>value</code> 放在 <code>i</code> 处；长度 + 1"],
        [c('APPEND(aList, value)'), "把 <code>value</code> 放在末尾；长度 + 1"],
        [c('REMOVE(aList, i)'), "删除 <code>i</code> 处的元素，后面的元素左移；长度 − 1"],
        [c('LENGTH(aList)'), "列表中当前元素的个数"],
      ])}
      ${pre(M.OPS.lines)}
      <p>第 2 行之后列表是 ${c(val(M.OPS.steps[2].vars.pets))}，第 3 行之后是 ${c(val(M.OPS.steps[3].vars.pets))}，第 4 行之后是 ${c(val(M.OPS.steps[4].vars.pets))}。程序显示 ${out(M.OPS)}：<code>"bird"</code> 从索引 2 移到了索引 1，因为 <code>"cat"</code> 被删除了。</p>
      <p>各语言按自己的语法规则实现列表过程；在考试中，用的就是这些。</p>`,
    cam: cam('ops', -0.2, 0.1, 22), lit: 'pets', look: {}, scene: 'ops',
    fig: "元素沿列表移动",
  },
  {
    kicker: '3.10', title: "遍历列表", sub: "FOR EACH 与线性查找",
    body: `
      <p class="lede"><b>遍历</b>依次访问列表中的元素。<b>完整遍历</b>访问每个元素；<b>部分遍历</b>只访问其中一些。</p>
      <p>${c("FOR EACH item IN aList")} 按顺序（从第一个到最后一个）把列表的每个元素赋给 <code>item</code>，并对每个元素各运行一次它的块。下面这个找出最大值：</p>
      ${pre(M.MAX.lines)}
      <p>图中的指针是 <code>n</code>；<code>max</code>（蓝色）保存到目前为止最大的值，只有 <code>n</code> 更大时才被替换。程序显示 ${out(M.MAX)}。同样的模式可以找最小值（用 <code>&lt;</code>）、求和（把每个 <code>n</code> 加到总和上）以及求平均值（总和除以 <code>LENGTH</code>）。</p>
      <p><b>线性查找</b>（顺序查找）按顺序检查每个元素，直到找到想要的值，或全部检查完。这里写成完整遍历，所以无论如何都会把它们全部检查一遍：</p>
      ${pre(SEARCH)}
      <p>任何迭代语句都可以遍历列表：<code>REPEAT</code> 配合一个从 1 数到 <code>LENGTH(aList)</code> 的索引同样可行，而且可以中途停止。</p>`,
    cam: cam('max', -0.6, 0.1, 22), lit: 'pointer', look: {}, scene: 'max',
    fig: "访问每个元素，保留最大值",
  },
  {
    kicker: '3.11', title: "二分查找", sub: "对半，再对半",
    body: `
      <p class="lede"><b>二分查找</b>从<b>已排序</b>数据集的中间开始，排除其中一半，然后在剩下的一半上重复，直到找到该值或把所有元素都排除。</p>
      <p>图中在 ${M.SORTED.length} 个已排序的数中查找 ${M.TARGET}。${M.BIN.map((b, i) => `第 ${i + 1} 次检查：剩余部分的中间是 ${b.v}${b.v === M.TARGET ? "，找到了" : b.v < M.TARGET ? `，太小，所以它及之前的全部排除` : `，太大，所以它及之后的全部排除`}`).join('. ')}。${M.BIN.length} 次检查；从头开始的线性查找则需要 ${M.LINEAR}。</p>
      <p>它之所以可行，只因为数据是<b>已排序</b>的：知道中间值太小，就说明整个左半边都太小。对未排序的数据，不能使用二分查找。</p>
      <p>每次检查都让剩下的部分减半，所以数据翻倍只多一次检查。一次查找最多需要的检查次数：</p>
      ${tbl(["已排序的元素", "最多检查次数，二分查找", "最多检查次数，线性查找"], M.BIN_TABLE.map(r => [r.n.toLocaleString('en-US'), r.checks, r.n.toLocaleString('en-US')]))}
      <p>所以在已排序的数据上，二分查找往往比线性查找高效得多。（具体某个程序如何实现它不在课程范围内；思路、前提条件以及数检查次数在课程范围内。）</p>`,
    cam: cam('bin', 0, 0.4, 22), lit: 'middle', look: {}, scene: 'bin',
    fig: `查找 ${M.TARGET}`,
  },
  {
    kicker: '3.12', title: "调用过程", sub: "传入实参，返回一个值",
    body: `
      <p class="lede"><b>过程</b>是一组有名字的编程指令，可以有参数和返回值。有的语言也称之为方法或函数。</p>
      <p><b>参数</b>是过程的输入变量。<b>实参</b>是调用时给它们的值：在 ${c('rectArea(3, 4)')} 中，3 赋给 <code>w</code>，4 赋给 <code>h</code>。</p>
      ${pre(M.CALL.lines)}
      <p>调用会<b>打断</b>顺序：程序运行过程中的语句，然后控制回到调用之后的位置。${c('RETURN(expression)')} 立即把控制交回，并带回表达式的值；${c("result ← procName(arg1, arg2)")} 则把该值赋出去。这里 <code>a</code> 变为 ${val(M.CALL.vars.a)}，<code>b</code> 变为 ${val(M.CALL.vars.b)}，程序显示 ${out(M.CALL)}。</p>
      <p>过程可以接受零个或多个实参。参考页还提供了两个：${c('DISPLAY(expression)')} 显示该值并跟一个空格，${c('INPUT()')} 从用户处接收一个值并返回它。</p>`,
    cam: cam('call', -0.5, 0.1, 22), lit: 'procbox', look: {}, scene: 'call',
    fig: "进入过程，再返回",
  },
  {
    kicker: '3.13', title: "开发过程", sub: "过程抽象",
    body: `
      <p class="lede"><b>过程抽象</b>给一个处理过程起一个名字，这样使用它时只需知道它做什么，而不必知道它怎么做。</p>
      ${pre(M.MOVEN.lines)}
      <p>${c('moveN(n)')} 让机器人向前移动 <code>n</code> 格。有了<b>参数</b>，一个过程就能适用于每一种距离：同样的代码先让机器人移动 3 格，再移动 2 格。没有参数的话，程序每次都得重复这个循环，只改变次数。过程抽象提取这类代码的共同特征来加以概括，用复用代替重复有助于管理复杂性。机器人最终停在第 ${M.MOVEN.robot.x + 1} 列、第 ${M.MOVEN.robot.y + 1} 行，朝向 ${M.DIRNAME[M.MOVEN.robot.dir]}。</p>
      <p>大问题可以通过解决较小的子问题来解决，每个子问题有自己的过程。把程序划分成独立的子程序叫做<b>模块化</b>，名字起得好的过程让代码更易读。</p>
      <p>因为调用者只依赖过程做什么，所以只要它做的事不变，就可以修改它的内部（让它更快、更高效或占用更少存储），而不必通知任何使用它的人。</p>
      <p>过程用 ${c("PROCEDURE procName(parameter1, parameter2, …)")} 和一个块来定义；块里有 ${c('RETURN(expression)')} 时，它返回一个值。<code>RETURN</code> 可以出现在过程中的任何位置，并立即返回。</p>`,
    cam: cam('proc', -0.5, 0, 23), lit: 'robot2', look: {}, scene: 'proc',
    fig: "一个过程，两种距离",
  },
  {
    kicker: '3.14', title: "库与 API", sub: "已经写好的代码",
    body: `
      <p class="lede"><b>软件库</b>包含可用于创建新程序的过程。库让复杂的程序更容易编写。</p>
      <p>已有的代码可以来自项目内部（以前写好的代码），也可以来自项目外部（别人写的库）。<b>应用程序接口（API）</b>规定了库中过程的行为和用法：它们的名称、接受什么、返回什么。它的<b>文档</b>是程序员了解这些行为的途径。</p>
      <p>图中，一个假想的库记录了三个过程：</p>
      ${tbl(['procedure', 'documentation'], M.API.map(a => [c(a.name), a.doc]))}
      ${pre(M.LIB_PROG)}
      <p>程序永远看不到它们的代码，只能看到文档，并显示 ${out(M.LIB)}。当它调用其中一个时，控制在库内部运行（书被抬起），并带着一个值返回。</p>
      <p>选择合适的库过程（其文档所述的行为符合任务）可以省去自己编写和测试代码的工夫。</p>`,
    cam: cam('lib', 0, 0.1, 22), lit: 'shelf', look: {}, scene: 'lib',
    fig: "程序及其库",
  },
  {
    kicker: '3.15–3.16', title: "随机值与模拟", sub: "RANDOM，以及世界的模型",
    body: `
      <p class="lede">${c('RANDOM(a, b)')} 返回从 <code>a</code> 到 <code>b</code> 的一个随机整数，包含两端，每个值的可能性相同：<code>RANDOM(1, 3)</code> 可能返回 1、2 或 3。所以使用它的程序每次运行都可能得到不同的结果。</p>
      ${pre(M.DICE.lines)}
      <p>图中掷骰子 ${M.ROLLS} 次，并统计每种结果。一次运行得到 ${M.DICE_COUNTS.map((n, i) => `${n} ${i + 1}s`).join(', ')}：每个都接近 ${M.ROLLS / 6}，但不完全相等，再运行一次也会不同。</p>
      <p><b>模拟</b>是为特定目的而对更复杂的对象或现象所做的抽象。它用变化的各组值来表示现象不断变化的状态，随机数生成器可以模拟现实世界的变化性。</p>
      <p>构建一个模拟意味着去掉细节并加以简化：模拟的骰子从不磕坏、不会立在棱上，也不会滚下桌子。这些包含什么、省略什么的选择，会使模拟产生<b>偏差</b>。</p>
      <p>模拟模仿真实事件以得出推断，而不受现实世界的限制。当真实实验不切实际时，它们最有用：太大、太小、太快、太慢、太贵或太危险。它们有助于形成和完善关于所模拟事物的假设。</p>`,
    cam: cam('dice', -0.3, 0.1, 22), lit: 'counts', look: {}, scene: 'dice',
    fig: `${M.ROLLS} 次掷骰，来自 RANDOM(1, 6)`,
  },
  {
    kicker: '3.17', title: "算法效率", sub: "合理时间与不合理时间",
    body: `
      <p class="lede"><b>问题</b>是对一项任务的一般性描述；<b>实例</b>则加上具体的输入。排序是一个问题；对列表 (2, 3, 1, 7) 排序是一个实例。</p>
      <p><b>判定问题</b>的答案是“是”或“否”（从 A 到 B 有路径吗？）。<b>最优化问题</b>要求从许多解中找出最好的（从 A 到 B 的最短路径是什么？）。</p>
      <p><b>效率</b>估计算法使用的计算资源，表示为其输入规模的函数。非正式地说，就是数一条语句或一组语句运行了多少次。同一问题的不同正确算法可以有不同的效率，线性查找和二分查找就是这样。</p>
      ${tbl(["输入规模 <i>n</i>", ...M.GROW.map(g => `${g.name}：${g.tex} 步`)], M.GROW_TABLE.map(r => [r.n, ...r.v.map(v => v.toLocaleString('en-US'))]))}
      <p>步数增长像多项式（常数、<i>n</i>、<i>n</i><sup>2</sup>、<i>n</i><sup>3</sup> ……）的算法，在<b>合理</b>的时间内运行。指数增长（2<sup><i>n</i></sup>）或阶乘增长则是<b>不合理</b>的：每增加一项，工作量翻倍甚至更多。</p>
      <p>有些问题无法在合理的时间内解决，因为目前不知道有高效的算法。找出经过许多城市、每个城市只访问一次的最短路线就是一个：检查每条路线要花不合理的长时间。这时就去寻求近似解，用<b>启发式</b>：一种给出不保证最优的解的方法，在找最优解不切实际时使用。</p>`,
    cam: cam('eff', 0, -0.4, 23), lit: 'grow2', look: {}, scene: 'eff',
    fig: "步数与输入规模",
  },
  {
    kicker: '3.18', title: "不可判定问题", sub: "任何算法都无法回答的问题",
    body: `
      <p class="lede"><b>可判定问题</b>是这样一种判定问题：存在一个算法，对每个输入都能给出正确答案。“这个数是偶数吗？”就是一个（<code>n MOD 2 = 0</code>）。</p>
      <p><b>不可判定问题</b>是无法构造出总能给出正确的是或否答案的算法的问题。它的一些实例也许能用算法解决，但没有哪个算法能解决全部实例。</p>
      <p>最著名的是<b>停机问题</b>：给定任意程序及其输入，这个程序会结束，还是会永远运行？对许多实例，答案很容易：${c(M.HALT[0].name)} 会停止，而 ${c("REPEAT UNTIL(false)")} 没有任何东西能改变它，永远不会停止。</p>
      <p>但假设有某个过程 <code>halts(prog, input)</code> 总能给出正确答案。那么就可以写出这样一个过程：</p>
      ${pre(CONTRARY)}
      <p>把 <code>contrary</code> 自己交给它。如果 <code>halts</code> 说它会停止，它就永远循环；如果 <code>halts</code> 说它会永远运行，它就立即停止。无论哪种答案都是错的，所以这样的 <code>halts</code> 不可能存在。图中的判定器能处理前三个程序，却无法回答第四个。</p>
      <p>（判断某个给定问题是否不可判定不在课程范围内；知道存在这类问题在课程范围内。）</p>`,
    cam: cam('halt', 0, 0.3, 21), lit: 'decider', look: {}, scene: 'halt',
    fig: "不可能存在的判定器",
  },
];

// the breakdowns: one per assembly; facts read the moment shown
const lineFacts = (S, key) => s => { const st = at(S, key)(s); return [['running', lineNo(st)], ["目前的输出", st.b.out.join(' ') || '—']]; };
export const PLATES = {
  mazecode: { text: "程序：一个包在 IF/ELSE 外的 REPEAT UNTIL 循环。十一行里包含顺序、选择和迭代。", facts: s => { const st = at(M.MAZE, 'maze')(s); return [['running', lineNo(st)], ["目标检查次数", M.MAZE_CHECKS], ['moves', M.MAZE_MOVES], ["左转次数", M.MAZE_TURNS]]; } },
  grid: { text: `一个 ${R.w} × ${R.h} 的网格：空方格、机器人不能进入的被挡方格（灰色），以及目标（蓝色）。`, facts: () => [['size', `${R.w} × ${R.h}`], ['blocked', R.blocked.length], ['goal', goalSq]] },
  robot: { text: "机器人：它朝向其尖端所指的方向，向前移动一格，或原地转 90°。", facts: s => { const r = at(M.MAZE, 'maze')(s).a.robot; return [['square', `列 ${r.x + 1}，行 ${r.y + 1}`], ['facing', M.DIRNAME[r.dir]]]; } },
  varscode: { text: "九条语句，按顺序运行：先是 CED 自己的例子，然后是通过 temp 的交换。", facts: lineFacts(M.VARS, 'vars') },
  cells: { text: "每个变量一次保存一个值：最近赋给它的那个。赋值把值复制进去。", facts: s => { const v = at(M.VARS, 'vars')(s).b.vars; return M.VAR_NAMES.map(n => [n, val(v[n])]); } },
  varsout: { text: "DISPLAY 显示一个值，后跟一个空格。", facts: () => [["最终输出", M.VARS.text]] },
  listcode: { text: "一个列表，它的一份副本，改变一个元素，然后显示三个值。", facts: lineFacts(M.LIST, 'list') },
  scores: { text: "列表 scores：四个元素，索引为 1 到 4。", facts: s => [['scores', val(at(M.LIST, 'list')(s).b.vars.scores)], ['LENGTH', M.LIST.vars.scores.length]] },
  copy: { text: "copy ← scores 赋值的是一份副本，所以改变 scores[1] 没有影响它。", facts: () => [['copy', val(M.LIST.vars.copy)], ['scores', val(M.LIST.vars.scores)]] },
  listout: { text: "三条 DISPLAY 语句显示的内容。", facts: () => [['output', M.LIST.text]] },
  exprcode: { text: "四个表达式，各自被显示。MOD 与 * 和 / 的优先级相同。", facts: () => M.EXPR.lines.map((l, i) => [l.slice(8, -1), M.EXPR.out[i]]) },
  clock: { text: `一个有 ${CL.b} 个位置的钟面，从 0 到 ${CL.b - 1}。从 0 数 ${CL.a} 步，指针停在 ${CL.a} MOD ${CL.b}。`, facts: s => { const k = Math.floor(M.clockAt(M.U(s, 'expr')).ticks); return [['steps', k], ["整圈数", Math.floor(k / CL.b)], ['position', k % CL.b]]; } },
  hand: { text: "指针：每步移动一个位置，每圈之后回到 0。", facts: () => [[`${CL.a} / ${CL.b}`, M.EXPR.out[0]], [`${CL.a} MOD ${CL.b}`, M.EXPR.out[1]]] },
  strcode: { text: "两个用 concat 连接的字符串，以及用 substring 取出的四个字符。", facts: lineFacts(M.STR, 'str') },
  tiles: { text: "字符串是字符的有序序列，从 1 开始索引。", facts: () => [['first', val(M.STR.vars.first)], ['second', val(M.STR.vars.second)], ['word', val(M.STR.vars.word)], ['part', val(M.STR.vars.part)]] },
  strout: { text: "DISPLAY 显示的内容。", facts: () => [['output', M.STR.text]] },
  boolcode: { text: "两个关系表达式，各自是一个布尔值，用 NOT 和 AND 组合。", facts: s => { const b = M.boolAt(M.U(s, 'bool')); return [['age', b.age], ['canDrive', `${b.drive}`], ['canVote', `${b.vote}`]]; } },
  gates: { text: "把表达式看成关卡：每个比较给出 true 或 false；NOT 取反其一；AND 需要两者都为真。", facts: s => { const b = M.boolAt(M.U(s, 'bool')); return [["age ≥ 16", `${b.drive}`], ["age ≥ 18", `${b.vote}`], ["NOT canVote", `${!b.vote}`], ['result', b.out]]; } },
  lamp: { text: "整个表达式为 true 时亮起。", facts: () => B0.map(b => [`age ${b.age}`, b.out]) },
  condcode: { text: "一个 IF/ELSE，其 ELSE 中嵌套了第二个 IF/ELSE。", facts: s => { const k = M.condAt(M.U(s, 'cond')); return [['input', k.temp], ['running', k.line >= 0 ? `line ${k.line + 1}` : 'finished'], ['displays', `"${k.out}"`]]; } },
  flow: { text: "同一个程序画成流程图：每个菱形是一个条件，每个方框是一个结果。", facts: () => CN.map(x => [`temp ${x.temp}`, `"${x.out}"`]) },
  temp: { text: "输入值，沿着其条件所选的唯一路径前进。", facts: s => { const k = M.condAt(M.U(s, 'cond')); return [['temp', k.temp], ["temp > 30", `${k.temp > 30}`], ["temp > 15", `${k.temp > 15}`]]; } },
  condout: { text: "三条 DISPLAY 语句中恰好运行一条。", facts: s => [['output', `"${M.condAt(M.U(s, 'cond')).out}"`]] },
  itercode: { text: "一个运行三次的循环，然后是一个一直运行到条件为 true 的循环。", facts: lineFacts(M.ITER, 'iter') },
  nbar: { text: "变量 n 画成一列：每一趟都翻倍。", facts: s => [['n', val(at(M.ITER, 'iter')(s).b.vars.n)]] },
  limit: { text: `停止条件：第二个循环在 n > ${M.ITER_LIMIT} 时结束，在每一趟之前检查。`, facts: () => [["第二个循环的趟数", M.ITER.steps.filter(s => s.line === 8).length]] },
  iterout: { text: "每个循环之后的 n。", facts: () => [['output', M.ITER.text]] },
  deva: { text: "算法 A 先给 x 加 2，再显示它。", facts: () => [['output', M.DEV_A.text]] },
  devb: { text: "算法 B 先显示 x，再加 2。语句相同，顺序不同。", facts: () => [['output', M.DEV_B.text]] },
  xa: { text: "算法 A 中的 x。", facts: s => [['x', val(at(M.DEV_A, 'dev')(s).b.vars.x)]] },
  xb: { text: "算法 B 中的 x。", facts: s => [['x', val(at(M.DEV_B, 'dev')(s).b.vars.x)]] },
  outa: { text: "A 的输出。", facts: () => [['output', M.DEV_A.text]] },
  outb: { text: "B 的输出。", facts: () => [['output', M.DEV_B.text]] },
  opscode: { text: "构建一个列表，用 INSERT、APPEND 和 REMOVE 修改，然后读取。", facts: lineFacts(M.OPS, 'ops') },
  pets: { text: "元素会移动，使索引始终从 1 到 LENGTH(pets)。", facts: s => { const p = at(M.OPS, 'ops')(s).b.vars.pets; return [['pets', val(p)], ['LENGTH', p ? p.length : '—']]; } },
  opsout: { text: "DISPLAY 显示的内容。", facts: () => [['output', M.OPS.text]] },
  maxcode: { text: "完整遍历：每个元素都与目前为止最大的值比较。", facts: lineFacts(M.MAX, 'max') },
  nums: { text: "正在被遍历的列表，从第一个元素到最后一个。", facts: () => [['nums', val(M.MAX.vars.nums)]] },
  maxcells: { text: "n 依次取每个元素；max 保存见过的最大值。", facts: s => { const v = at(M.MAX, 'max')(s).b.vars; return [['n', val(v.n)], ['max', val(v.max)]]; } },
  pointer: { text: "FOR EACH n IN nums：n 现在保存的元素。", facts: s => [['n', val(at(M.MAX, 'max')(s).b.vars.n)]] },
  maxout: { text: "最大值。", facts: () => [['output', M.MAX.text]] },
  sorted: { text: "二分查找要求数据已排序：这样一次比较就能排除一半。", facts: () => [['elements', M.SORTED.length], ['target', M.TARGET], ["找到的索引", lastBin.mid]] },
  middle: { text: "剩余部分的中间，与目标比较。", facts: s => { const b = M.binAt(M.U(s, 'bin')); return [['check', b.k + 1], ["中间索引", b.mid], ['value', b.v]]; } },
  inplay: { text: "列表中仍可能含有目标的部分。", facts: s => { const b = M.binAt(M.U(s, 'bin')); return [['indices', `${b.lo} to ${b.hi}`], ["剩余元素", b.hi - b.lo + 1]]; } },
  callcode: { text: "一个只定义一次、调用两次的过程；每次调用的值赋给一个变量。", facts: lineFacts(M.CALL, 'call') },
  procbox: { text: "过程内部：参数 w 和 h 保存实参；RETURN 把 result 送回。", facts: s => { const v = at(M.CALL, 'call')(s).a; return v.depth ? [['w', val(v.vars.w)], ['h', val(v.vars.h)], ['result', val(v.vars.result)]] : [['called', "现在没有"]]; } },
  callout: { text: "a + b.", facts: () => [['a', val(M.CALL.vars.a)], ['b', val(M.CALL.vars.b)], ['output', M.CALL.text]] },
  proccode: { text: "moveN(n)：REPEAT n TIMES MOVE_FORWARD()。先用 3 调用，再用 2 调用。", facts: s => { const st = at(M.MOVEN, 'proc')(s); return [['running', lineNo(st)], ['n', st.a.depth ? val(st.a.vars.n) : '—']]; } },
  grid2: { text: `一个 ${R2.w} × ${R2.h} 的网格；被挡的方格为灰色。`, facts: () => [['start', `列 ${R2.x + 1}，行 ${R2.y + 1}，朝向 ${M.DIRNAME[R2.dir]}`]] },
  robot2: { text: "机器人，由对同一个过程的两次调用移动。", facts: s => { const r = at(M.MOVEN, 'proc')(s).a.robot; return [['square', `列 ${r.x + 1}，行 ${r.y + 1}`], ['facing', M.DIRNAME[r.dir]]]; } },
  libcode: { text: "程序：一个列表，两次库调用。", facts: () => [['output', M.LIB.text]] },
  temps: { text: "作为实参传给每个库过程的列表。", facts: () => [['temps', val(M.LIB.vars.temps)]] },
  shelf: { text: "库：以其 API（名称、输入、返回什么）为人所知的过程，代码不可见。", facts: () => M.API.map(a => [a.name, a.doc]) },
  libout: { text: "库返回的值，被显示出来。", facts: () => [['output', M.LIB.text]] },
  dicecode: { text: `六个计数的列表，以及 ${M.ROLLS} 次掷骰，每次都使对应的计数加 1。`, facts: s => [["目前已掷次数", at(M.DICE, 'dice')(s).b.out.length || M.DICE.steps.slice(0, at(M.DICE, 'dice')(s).k + 1).filter(x => x.line === 3).length]] },
  die: { text: "RANDOM(1, 6)：1 到 6 的整数，每个的可能性相同。", facts: s => [["这次掷骰", val(at(M.DICE, 'dice')(s).b.vars.roll)]] },
  counts: { text: "counts[k] 是 k 出现的次数。", facts: s => { const v = at(M.DICE, 'dice')(s).b.vars.counts || []; return v.map((n, i) => [`${i + 1}`, n]); } },
  expect: { text: `从长远看，每个数在 ${M.ROLLS} 次掷骰中大约出现 ${M.ROLLS} ÷ 6 次；任何一次运行都会有所变化。`, facts: () => [["各自期望", M.ROLLS / 6]] },
  grow0: { text: "每项检查一次：步数与 n 成正比。多项式：合理。", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[0]]) },
  grow1: { text: "每项都与每项比较：n² 步。多项式：合理。", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[1].toLocaleString('en-US')]) },
  grow2: { text: "尝试每个子集：2ⁿ 步，每多一项就翻倍。指数：不合理。", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[2].toLocaleString('en-US')]) },
  decider: { text: "一个对每个程序都能回答“这个程序在这个输入上会停止吗？”的过程。这样的过程不可能存在。", facts: s => { const h = M.haltAt(M.U(s, 'halt')); return [['program', h.name], ['answer', h.halts === null ? "没有正确的" : h.halts ? 'halts' : "永远运行"]]; } },
  belt: { text: "停机问题的实例：有些各自可判定，但没有一个算法能判定全部。", facts: () => M.HALT.map(h => [h.name, h.halts === null ? "没有正确答案" : h.halts ? 'halts' : "永远运行"]) },
};
