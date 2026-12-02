// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a listing on the page; note(i) may add a comment after line i
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c">// ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const list = a => `{${a.join(', ')}}`;
const brk = a => `[${a.join(', ')}]`;
const C = s => `<code>${esc(s)}</code>`;
const S = M.ALGO_STATS, LIN = M.LIN_T.map(t => M.linearSearch(M.LIN_A, t)), BIN = M.BIN_T.map(t => M.binarySearch(M.BIN_A, t));
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const insPasses = M.insertionPasses(M.SORT_A);
const passTable = `<table class="data"><tr><th>第几趟之后</th><th>选择排序</th><th>插入排序</th></tr>${M.SEL_RUN.passes.map((p, k) => `<tr><td>${k + 1}</td><td>${C(list(p))}</td><td>${C(list(insPasses[k]))}</td></tr>`).join('')}</table>`;
const methods = `<table class="data"><tr><th>方法</th><th>功能</th></tr>
  <tr><td>${C("int size()")}</td><td>元素的个数</td></tr>
  <tr><td>${C("boolean add(E obj)")}</td><td>把 obj 追加到末尾；返回 true</td></tr>
  <tr><td>${C("void add(int index, E obj)")}</td><td>在 index 处插入 obj（0 ≤ index ≤ size），把 index 及其后的元素右移；size 增加 1</td></tr>
  <tr><td>${C("E get(int index)")}</td><td>返回 index 处的元素</td></tr>
  <tr><td>${C("E set(int index, E obj)")}</td><td>用 obj 替换 index 处的元素；返回原来在那里的元素</td></tr>
  <tr><td>${C("E remove(int index)")}</td><td>删除 index 处的元素，把它后面的元素左移；size 减少 1；返回被删除的元素</td></tr></table>`;
const scanner = `<table class="data"><tr><th>成员</th><th>功能</th></tr>
  <tr><td>${C('File(String pathname)')}</td><td>指定名称的文件对应的 File</td></tr>
  <tr><td>${C('Scanner(File f)')}</td><td>读取该文件的 Scanner</td></tr>
  <tr><td>${C("int nextInt()")}, ${C("double nextDouble()")}, ${C("boolean nextBoolean()")}</td><td>下一个 int、double 或 boolean；如果下一个词元不是，则抛出 ${C('InputMismatchException')}</td></tr>
  <tr><td>${C("String next()")}</td><td>下一个词元，作为 String</td></tr>
  <tr><td>${C("String nextLine()")}</td><td>当前行的剩余部分（紧跟在另一个 Scanner 方法之后时可能是空字符串）</td></tr>
  <tr><td>${C("boolean hasNext()")}</td><td>如果还有词元可读，则为 true</td></tr>
  <tr><td>${C("void close()")}</td><td>关闭扫描器和文件</td></tr></table>`;
const R = M.CREATE_RUN, DR = M.DATA_RUN, G = M.GRID_RUN;
const SCORE_AFTER = M.SCORE_PTS.map(p => p + M.SCORE_BONUS).join(' and '), LIN_ALL = M.BIN_A.length;

export const PAGES = [
  {
    kicker: "第 4 章", title: "数据集合", sub: "数组、ArrayList、查找和排序",
    body: `
      <p class="lede"><b>集合</b>把许多相关的值放在同一个名字下：<b>1D 数组</b>、<b>ArrayList</b> 或<b>2D 数组</b>。每个值称为<b>元素</b>，通过它的<b>索引</b>访问，索引从 0 开始计数。</p>
      <p>图中是一个正在用<b>插入排序</b>排序的 ${C(`int[] a = ${list(M.COVER)};`)}：下一个元素（红色）被提起，已排序的部分（蓝色）右移腾出空位，然后它落入其中。给这 ${M.COVER.length} 个值排序需要 ${M.COVER_SORT.cmp} 次比较和 ${M.COVER_SORT.shifts} 次移位，最后得到 ${C(list(M.COVER_SORT.a))}。</p>
      <p>这是 AP 计算机科学 A 的单元 4，也是最大的单元：占选择题部分的 <b>30–40%</b>，也是四道自由回答题中两道的主题（用 ArrayList 做数据分析，以及2D 数组）。</p>
      <p>内容依次是：数据及其伦理（4.1–4.2）；数组：创建、遍历、标准算法（4.3–4.5）；读取文本文件（4.6）；包装类（4.7）；ArrayList（4.8–4.10）；2D 数组（4.11–4.13）；查找与排序（4.14–4.15）；以及递归，包括二分查找和归并排序（4.16–4.17）。</p>`,
    cam: cam([0, 0.8, 0], 22), lit: 'cArr', look: { p: 0 }, scene: 'cover',
    fig: "对数组做插入排序",
  },
  {
    kicker: '4.1–4.2', title: "数据集，以及其中的人", sub: "隐私、偏差和数据质量",
    body: `
      <p class="lede"><b>数据集</b>是一组具体信息的集合。要用它回答问题，程序一次读取它的一个值，并按想要的结果处理每个值。</p>
      <p>图中是一个假设的数据集：某计步应用一天的记录，以表格和图表的形式显示（图表或表格是规划算法的好办法）。要求平均值，程序一次读取一条记录：如果有步数值，就把它加到总和里，并把计数加 1；最后做除法。${M.DATA.length} 条记录中有 ${DR.count} 条有值，总和为 ${DR.total}，所以平均值是 ${DR.avg} 步。</p>
      <p><b>数据质量。</b>有些数据集是<b>不完整的</b>，或含有<b>不准确的</b>数据，使用它们的程序可能工作不正确或效率低下。这里有一条记录缺少数值；如果程序把它当作 0 来计算，得到的平均值就会偏低。</p>
      <p><b>偏差。</b>在用数据集得出结论或做外推之前，程序员应当了解数据集是如何收集的，以及这种收集方法可能带来的偏差。这个数据集只来自使用该应用的人，没有年龄为 ${M.DATA_MISSING_AGE} 的人；它对他们什么也没说明。<b>算法偏差</b>是程序中系统性的、反复出现的错误，会对特定的用户群体造成不公平的结果。</p>
      <p><b>适用性。</b>为一个问题收集的数据集，未必能对另一个问题给出正确的答案。应用用户记录的步数可以描述这些用户的一天，却不能告诉你整个城镇的活跃程度。</p>
      <p><b>隐私。</b>在计算机系统上收集和存储个人数据，会使个人隐私面临风险。开发程序时，程序员应当努力保护隐私：这里的姓名都已隐去，程序只需要用来求平均值的步数，不需要更多。</p>`,
    cam: cam([ST.data - 0.45, -1.1, 0], 29), lit: 'dRead', look: { p: 1 }, scene: 'data',
    fig: "数据集，一次读取一条记录",
  },
  {
    kicker: '4.3', title: "创建数组", sub: "new、length，以及索引 0 到 length − 1",
    body: `
      <p class="lede"><b>数组</b>存储多个<b>相同类型</b>的值，可以是基本类型的值，也可以是对象引用。它的<b>长度</b>在创建时固定，之后不能改变。</p>
      ${pre(M.CREATE, i => [`${R.scores.length} 个元素，全为 0`, '', '', `${R.scores[4]}`, `${R.n}`, R.error][i])}
      <p>用 <b>new</b> 创建时，每个元素起初都是其类型的默认值：int 是 <b>0</b>，double 是 <b>0.0</b>，boolean 是 <b>false</b>，String 这样的引用类型是 <b>null</b>。${C('scores.length')} 是长度，是一个属性（没有括号）。</p>
      <p><b>方括号</b>按索引访问和修改元素。有效的索引是 <b>0 到 length − 1</b>（含两端）：这里是 0 到 ${R.n - 1}。${C(`scores[${R.n}]`)} 越过了末尾，会抛出 <b>${R.error}</b>，负数索引也一样。</p>
      <p><b>初始化列表</b>一步就创建并填充一个数组；它的长度就是值的个数：</p>
      ${pre(M.SNIP.init, i => ['', "{null, null, null}", '4', '7', 'null'][i])}`,
    cam: cam([ST.create + 0.9, 0.2, 0], 31), lit: 'crArr', look: { p: 2 }, scene: 'create',
    fig: "new int[5]，然后是越过末尾的索引",
  },
  {
    kicker: '4.4', title: "遍历数组", sub: "索引式 for、while 和增强 for",
    body: `
      <p class="lede"><b>遍历</b>用循环访问数组的所有元素，或其中按顺序排列的一部分。</p>
      <p>索引式 <b>for</b> 循环或 <b>while</b> 循环通过索引访问每个元素，所以可以修改数组。图中最上面一行把 ${C(`a = ${list(M.TRAV_A)}`)} 的每个元素翻倍，变成 ${C(list(M.TRAV_RUN.a))}。用 <b>while</b> 循环遍历并输出每个元素：</p>
      ${pre(M.SNIP.whileT)}
      <p><b>增强 for</b> 循环 ${C("for (int v : b)")} 没有索引。每一轮，它的<b>增强 for 循环变量</b> v 被赋予下一个元素的一个<b>副本</b>。给 v 赋新值改变的是副本，<b>而不是数组</b>：下面那个循环结束后，b 仍是 ${C(list(M.TRAV_RUN.b))}。</p>
      <p>当数组保存的是<b>对象引用</b>时，这个变量是引用的副本，所以通过它调用方法可以改变对象的属性。但给它赋一个新对象，数组里的东西仍然不会变。设类 Score 的 ${C('addBonus')} 会增加它的分数，${C(`scores`)} 里保存着分数为 ${M.SCORE_PTS.join(' and ')} 的几个 Score：</p>
      ${pre(M.SNIP.objects, i => ['', `这些 Score 现在有 ${SCORE_AFTER} 分`, '', "数组没有变化"][i])}
      <p>任何增强 for 循环都可以改写成索引式 for 循环或 while 循环；但并非每个索引式循环都能改写成增强 for 循环（它不能给元素赋值，也不能只访问部分索引）。</p>`,
    cam: cam([ST.trav + 0.8, 0.05, 0], 25), lit: 'tvV', look: { p: 3 }, scene: 'trav',
    fig: "索引式 for 会改变数组；增强 for 用的是副本",
  },
  {
    kicker: '4.5', title: "数组算法", sub: "标准遍历",
    body: `
      <p class="lede">少数几种标准算法，每种都是一次遍历，就能解决大多数数组问题。以 ${C(`int[] a = ${list(M.ALGO_A)};`)} 为例：</p>
      <p><b>最小值或最大值。</b>从第一个元素开始，每当出现更大（或更小）的元素就替换它：图中找到的是 ${M.ALGO_RUN.max}。从 a[0] 开始而不是从 0 开始，这样对全是负数的数据也是正确的。</p>
      <p><b>求和或平均值。</b>先做类型转换再做除法，否则整数除法会丢掉小数部分：</p>
      ${pre(M.SNIP.sum, i => i === 3 ? `${S.avg}` : '')}
      <p><b>至少有一个</b>、<b>全部</b>和<b>有多少个</b>具有某种性质：</p>
      ${pre([...M.SNIP.any, ...M.SNIP.all, ...M.SNIP.count], i => i === 3 ? `${S.anyNeg}` : i === 7 ? `${S.allPos}` : i === 11 ? `${S.evens}` : '')}
      <p><b>相邻的一对</b>（提前一个位置停止，这样 a[i + 1] 才存在）和<b>重复项</b>（把每个元素与它后面的每个元素比较）：</p>
      ${pre([...M.SNIP.pairs, ...M.SNIP.dup], i => i === 3 ? `${S.rises}` : i === 8 ? `${S.dup}` : '')}
      <p><b>移位或轮转</b>：保存被挤出的元素，把其余元素移动一位，再把它放回另一端。向左轮转得到 ${C(list(S.rotL))}：</p>
      ${pre(M.SNIP.rotate)}
      <p><b>反转</b>：交换两端，再向内移动，共做 a.length / 2 次交换（这里是 ${M.ALGO_RUN.swaps} 次；中间的元素不动）。交换需要 temp，否则第一次赋值会在复制之前就覆盖掉一个值。图的最终结果是 ${C(list(M.ALGO_RUN.reversed))}。</p>`,
    cam: cam([ST.algo + 0.6, 3.8, 0], 28), lit: 'agArr', look: { p: 4 }, scene: 'algo',
    fig: "找最大值，然后反转",
  },
  {
    kicker: '4.6', title: "读取文本文件", sub: "File、Scanner 和 throws IOException",
    body: `
      <p class="lede"><b>文件</b>是存储数据的地方，程序不运行时数据依然保留；程序可以在运行时读取它。</p>
      <p>文件通过 <b>File</b> 和 <b>Scanner</b> 类与程序相连：先用文件名创建一个 File，再用这个 File 创建一个 Scanner。图中把 ${C(M.FILE_NAME)} 读入数组，它的 ${M.FILE_LINES.length} 行共有 ${M.FILE_TOKENS.length} 个数：</p>
      ${pre(M.SNIP.fileMethod)}
      <p>文件可能打不开（比如名字可能写错），Java 要求程序说明这时该怎么办。一种办法是在方法头中加上 <b>throws IOException</b>；如果文件无法打开，程序就终止。File 和 IOException 在 <b>java.io</b> 包中（Scanner 在 java.util 中），所以需要 import 语句。</p>
      <p>把 <b>hasNext</b> 作为循环条件，会一直读到数据用完。读完后要 <b>close</b> 文件。</p>
      ${scanner}
      <p>可以整行读入，再用 ${C('split')} 切开，它返回一个 String 数组，里面是其参数的各次匹配之间的片段；${C('Integer.parseInt')} 把一个片段转换成 int（4.7）：</p>
      ${pre(M.SNIP.split, i => ['', "{\"Ada\", \"90\"}", '', '90'][i])}
      <p>课程和考试范围之外的有：键盘输入；在同一个输入源上同时使用 nextLine 和其他 Scanner 方法的代码（它们对空白字符的处理不同，需要特别调整）；以及 split 所接受的正则表达式的特殊性质。</p>`,
    cam: cam([ST.file - 0.5, 3.3, 0], 36), lit: 'flArr', look: { p: 5 }, scene: 'file',
    fig: "把文件中的词元读入数组",
  },
  {
    kicker: '4.7', title: "包装类", sub: "Integer、Double、自动装箱和自动拆箱",
    body: `
      <p class="lede"><b>Integer</b> 和 <b>Double</b> 是这样的类：它们的每个对象保存一个 int 或一个 double。它们在 <b>java.lang</b> 中，所以不需要 import。</p>
      ${pre(M.WRAP_CODE, i => ['autoboxing', 'unboxing', `一个新的 Integer，${M.WRAP_RUN.x}`][i])}
      <p><b>自动装箱</b>是编译器自动把 int 转换成 Integer，或把 double 转换成 Double。当基本类型的值被赋给包装类的变量，或传给需要包装类的方法时，就会发生。<b>自动拆箱</b>则相反：当包装类对象被赋给基本类型的变量，或传给需要基本类型的方法时发生。</p>
      <p>Integer 和 Double 对象是<b>不可变</b>的：一旦创建就不能改变。${C("x = x + 1")} 并不改变 x 引用的那个对象。它先拆箱得到 ${M.WRAP_RUN.y}，加 1，再装箱成一个<b>新的</b> Integer ${M.WRAP_RUN.x}；x 现在引用它，旧对象（灰色）没有被动过。y 是值的副本，仍是 ${M.WRAP_RUN.y}。</p>
      <p>ArrayList 这样的集合只能保存对象引用，这就是包装类重要的原因：${C("ArrayList<Integer>")} 通过自动装箱接收 int，通过自动拆箱把它们交还。有两个类方法可以把 String 转换成数：</p>
      ${pre(M.SNIP.parse, i => ['42', '2.5', '', 'autoboxed', "unboxed: 42"][i])}`,
    cam: cam([ST.wrap - 0.55, 0.45, 0], 22), lit: 'wpObj', look: { p: 6 }, scene: 'wrap',
    fig: "装箱、拆箱，以及一个新的 Integer",
  },
  {
    kicker: '4.8', title: "ArrayList 的方法", sub: "会增长和缩小的列表",
    body: `
      <p class="lede"><b>ArrayList</b> 的大小是可变的：可以添加和删除元素，它会随之增长和缩小。它保存的是<b>对象引用</b>，从不保存基本类型。</p>
      ${pre(M.ALIST_CODE, i => ['', '', '', '', '', `old 是 "${M.ALIST_RUN.old}"`, `gone 是 "${M.ALIST_RUN.gone}"`][i])}
      <p>${C('ArrayList()')} 构造一个空列表。${C("ArrayList<E>")} 中的<b>类型参数</b>规定元素的类型，也就规定了各方法的参数和返回值的类型：${C("ArrayList<String>")} 能让编译器在编译时发现错误，而普通的 ${C('ArrayList')} 会把这些错误留到运行时。ArrayList 在 <b>java.util</b> 中：${C("import java.util.ArrayList;")}</p>
      <p>索引从 <b>0 到 size() − 1</b>。图中，${C('add(1, "Bo")')} 把 Lin 和 Raj 右移腾出位置；${C('set')} 不移动任何元素就完成替换，并返回被替换的元素；${C('remove(0)')} 通过把所有元素左移来填补空缺，并返回被删除的元素。列表最终是 ${C(brk(M.ALIST_RUN.list))}，size 为 ${M.ALIST_RUN.size}。</p>
      ${methods}
      <p>数组的大小是 ${C('a.length')}，String 的是 ${C('s.length()')}，ArrayList 的是 ${C('list.size()')}。</p>`,
    cam: cam([ST.alist + 0.2, 3.6, 0], 29), lit: 'alList', look: { p: 7 }, scene: 'alist',
    fig: "添加、插入、设置和删除",
  },
  {
    kicker: '4.9', title: "遍历 ArrayList", sub: "以及不漏掉元素地删除",
    body: `
      <p class="lede">遍历 ArrayList 与遍历数组类似，用 ${C('size()')} 得到长度，用 ${C('get(i)')} 得到元素。遍历可以用迭代（循环），也可以用递归（4.16）。</p>
      <p>在遍历中删除元素需要小心。${C('remove(i)')} 会把后面的每个元素左移一位，于是下一个元素落到索引 i 处，而循环的 ${C('i++')} 会跨过它，不检查它。最上面一行从 ${C(brk(M.SKIP_A))} 中向前删除偶数：${M.SKIP_F.skipped.join(' and ')} 滑进了刚检查过的位置，再也没被看到，列表最终是 ${C(brk(M.SKIP_F.list))}，里面仍有一个偶数。</p>
      ${pre(M.SKIP_FWD, i => i === 2 ? `跳过了下一个元素` : '')}
      <p>有两种改法。一是<b>向后</b>遍历：删除只会移动已经检查过的元素（最下面一行，结果是 ${C(brk(M.SKIP_B.list))}）。二是仍然向前，但<b>只在没有删除时才让 i 前进</b>：</p>
      ${pre(M.SNIP.removeWhile, i => i === 7 ? brk(M.SKIP_B.list) : '')}
      <p>索引超出 0 到 size() − 1 的范围会抛出 <b>IndexOutOfBoundsException</b>。另外，用<b>增强 for</b> 循环遍历 ArrayList 时改变它的大小，可能抛出 <b>ConcurrentModificationException</b>：在增强 for 循环中，不要添加或删除元素。</p>`,
    cam: cam([ST.skip - 0.5, 0.55, 0], 28), lit: 'skF', look: { p: 8 }, scene: 'skip',
    fig: "向前删除会漏掉元素；向后则不会",
  },
  {
    kicker: '4.10', title: "ArrayList 算法", sub: "插入、删除，以及同时处理两个集合",
    body: `
      <p class="lede">每个标准的数组算法（4.5）都可以用在 ArrayList 上，借助 get、set 和 size()。列表还有两个很自然的操作：<b>插入</b>元素和<b>删除</b>元素。</p>
      ${pre(M.INSERT_CODE)}
      <p>图中让列表保持有序。要把 ${M.INSERT_VALS[0]} 插入 ${C(brk(M.INSERT_START))}，i 越过每个比它小的元素，停在 ${M.INSERT_RUN.at[0]}；${C(`add(${M.INSERT_RUN.at[0]}, ${M.INSERT_VALS[0]})`)} 把较大的元素右移。${M.INSERT_VALS[1]} 比所有元素都大，所以 i 到达 size()，它被加在末尾：${C('add(size(), val)')} 是允许的，因为 add 的索引可以是 0 到 size。列表最终是 ${C(brk(M.INSERT_RUN.list))}。</p>
      <p>测试的顺序很重要：先检查 ${C("i < list.size()")}，所以当 i 等于 size() 时，永远不会调用 ${C('list.get(i)')}（短路求值）。</p>
      <p>有些算法<b>同时遍历多个集合</b>，对它们共用一个索引。这里用两个平行数组 ${C(`names = ${list(M.PAR_NAMES.map(s => `"${s}"`))}`)} 和 ${C(`scores = ${list(M.PAR_SCORES)}`)}，构建一个通过者的列表：</p>
      ${pre(M.SNIP.parallel, i => i === 3 ? brk(M.PAR_RUN) : '')}
      <p>这就是“用 ArrayList 做数据分析”这道自由回答题的形式：遍历、测试，然后构建或改变一个列表。</p>`,
    cam: cam([ST.insert - 0.4, 2.85, 0], 29), lit: 'inList', look: { p: 9 }, scene: 'insert',
    fig: "按顺序插入",
  },
  {
    kicker: '4.11', title: "2D 数组", sub: "数组的数组",
    body: `
      <p class="lede"><b>2D 数组</b>是以<b>数组的数组</b>形式存储的：外层数组的元素是指向各行数组的引用。它的创建和索引方式与1D 数组大致相同，大小在创建时固定，可以保存基本类型或对象引用。</p>
      ${pre(M.GRID_CODE, i => ["3 行，每行 4 个 0", '', "同一行，不是副本", "grid[1][0] 也是 5", `${G.r}`, `${G.c}`][i])}
      <p><b>[row][col]</b> 访问和修改一个元素：考试中第一个索引是行，第二个是列。只用一对方括号 ${C('grid[1]')}，得到的是整整一行，即一个1D 数组。因为它是指向那一行的引用，所以改变 ${C('row[0]')} 就会改变 ${C('grid[1][0]')}。</p>
      <p><b>grid.length</b> 是行数，即 ${G.r}；<b>grid[0].length</b> 是列数，即 ${G.c}。有效的行索引是 0 到 ${G.r - 1}，列索引是 0 到 ${G.c - 1}；其他都会抛出 ArrayIndexOutOfBoundsException。用 new 创建的元素与1D 数组一样取默认值。</p>
      <p>初始化列表是由各行的列表组成的列表：</p>
      ${pre(M.SNIP.init2D, i => ['', '{1, 2, 3}', '4', '2 3'][i])}
      <p>课程中只有矩形2D 数组（每一行长度相同）。</p>`,
    cam: cam([ST.grid - 0.2, 1.4, 0], 27), lit: 'grOuter', look: { p: 10 }, scene: 'grid',
    fig: "由外层数组引用的各行",
  },
  {
    kicker: '4.12', title: "遍历2D 数组", sub: "行优先和列优先顺序",
    body: `
      <p class="lede"><b>嵌套循环</b>遍历2D 数组：一个循环选出行或列，另一个沿着它前进。</p>
      <p><b>行优先顺序</b>依次走过每一行：外层循环选行。<b>列优先顺序</b>依次走过每一列：外层循环选列。图中是 1 到 ${M.ORDER_RUN.row.length} 的网格：</p>
      <table class="data"><tr><th>顺序</th><th>输出</th></tr><tr><td>行优先</td><td>${C(M.ORDER_RUN.row.join(' '))}</td></tr><tr><td>列优先</td><td>${C(M.ORDER_RUN.col.join(' '))}</td></tr></table>
      <p>两种顺序中，行索引都对应 ${C('g.length')}，列索引都对应 ${C('g[0].length')}，访问方式始终是 ${C('g[r][c]')}；改变的只是哪个循环在外层。其他有唯一确定顺序的遍历（单独一列、对角线、边框）也是同类的嵌套循环或单层循环。</p>
      <p>用<b>增强 for</b> 循环时，外层变量是一整行，所以它的类型是 ${C('int[]')}；内层变量是一个元素，即一个 ${C('int')}。这总是行优先：</p>
      ${pre(M.SNIP.enhanced2D, i => i === 3 ? `${M.ORDER_RUN.row.reduce((a, b) => a + b, 0)}` : '')}
      <p>和 1D 一样，给增强 for 循环变量赋值不会改变数组。</p>`,
    cam: cam([ST.order - 0.7, 0.3, 0], 37), lit: 'orRow', look: { p: 11 }, scene: 'order',
    fig: "行优先和列优先",
  },
  {
    kicker: '4.13', title: "2D 数组算法", sub: "一行、一列，或整个网格",
    body: `
      <p class="lede">所有标准算法都可以推广到2D，作用于整个数组，或指定的某一行、某一列或其他部分：最小值或最大值、求和或平均值、至少有一个、全部、有多少个、相邻的一对、重复项、移位或轮转一行或一列，以及反转一行或一列。</p>
      <p>图中按列优先对每一列求和。sums 数组每列有一个槽位，所以用 ${C('grid[0].length')} 创建：</p>
      ${pre(M.GSUM_CODE, i => i === 3 ? `sums 是 ${list(M.GSUM_RUN)}` : '')}
      <p>处理一行时，固定行索引，对列循环。第 ${C('r')} 行的最大值（这里是第 1 行，${C(list(M.GSUM_G[1]))}）：</p>
      ${pre(M.SNIP.rowMax, i => i === 3 ? `${Math.max(...M.GSUM_G[1])}` : '')}
      <p>处理一列时，固定列，对行循环，直到 ${C('grid.length')}。把这两个上界弄混是2D 数组的经典程序错误：在非方阵的网格上它会抛出 ArrayIndexOutOfBoundsException，而在方阵上两个长度相等，错误就被掩盖了。</p>
      <p>这就是关于2D 数组的自由回答题：遍历网格的全部或一部分，然后计算、检查或重新排列。</p>`,
    cam: cam([ST.gsum - 1.1, 1.15, 0], 31), lit: 'gsSums', look: { p: 12 }, scene: 'gsum',
    fig: "每一列的和",
  },
  {
    kicker: '4.14', title: "线性查找", sub: "依次检查每个元素",
    body: `
      <p class="lede"><b>线性查找</b>按顺序检查每个元素，直到找到想要的值，或全部检查完为止。它适用于数组或 ArrayList，有序无序皆可，可以从任意一端开始。</p>
      ${pre(M.LINEAR_CODE)}
      <p>图中，${C(`arr = ${list(M.LIN_A)}`)}。查找 ${M.LIN_T[0]} 时，比较 ${LIN[0].cmp} 次后返回 ${LIN[0].at}。查找不存在的 ${M.LIN_T[1]} 时，要检查全部 ${LIN[1].cmp} 个元素，并返回 −1。</p>
      <p>${C("return -1")} 放在循环之后：只有检查完每个元素，查找才能说“没找到”。如果把它放在循环内的 else 中，就会在第一次不匹配时返回 −1。</p>
      <p>在<b>2D 数组</b>中，先访问每一行，再在这一行里查找：</p>
      ${pre(M.SNIP.search2D)}`,
    cam: cam([ST.linear - 0.3, 2.75, 0], 32), lit: 'lnArr', look: { p: 13 }, scene: 'linear',
    fig: "线性查找：找到，然后找不到",
  },
  {
    kicker: '4.15', title: "选择排序和插入排序", sub: "把列表排好序的两种办法",
    body: `
      <p class="lede">选择排序和插入排序是针对数组或 ArrayList 的迭代排序算法。两者都从左边开始扩大已排序的部分，每一趟增加一个元素。</p>
      <p><b>选择排序</b>反复从未排序的部分中<b>选出最小的</b>元素，把它交换到已排序部分末尾的正确且<b>最终</b>的位置（也可以选出最大的，从右边开始填）。</p>
      ${pre(M.SELECTION)}
      <p><b>插入排序</b>取出未排序部分的下一个元素，把它<b>插入</b>已排序部分中正确但不一定是最终的位置，同时把已排序的元素右移腾出空位（代码在第一页）。</p>
      <p>图中对 ${C(list(M.SORT_A))} 运行了这两种排序。选择排序总是做 n(n − 1)/2 次比较，${M.SORT_A.length} 个元素就是 ${M.SEL_RUN.cmp} 次，不管数据一开始是什么样。插入排序做了 ${M.INS_RUN.cmp} 次：它一找到关键值的位置就停止比较，所以对几乎已经有序的数据，它的工作量少得多。</p>
      ${passTable}
      <p>考试题常常给出经过若干趟之后的数组，问这是哪种排序。选择排序的若干趟之后，已排序部分是整体最小的那些值；插入排序的若干趟之后，已排序部分是最前面的那些值，并且已排好序。</p>
      <p>课程中只有选择排序、插入排序和归并排序（4.17）。</p>`,
    cam: cam([ST.sorts - 0.4, -1.75, 0], 29), lit: 'soIns', look: { p: 14 }, scene: 'sorts',
    fig: "上面是选择排序，下面是插入排序",
  },
  {
    kicker: '4.16', title: "递归", sub: "调用自身的方法",
    body: `
      <p class="lede"><b>递归方法</b>会调用自身。它至少有一个<b>基本情形</b>（用来终止递归）和至少一个<b>递归调用</b>。递归是重复的另一种形式。</p>
      ${pre(M.SUMTO)}
      <p>每次调用都有<b>自己的一组局部变量</b>，包括它的参数。图中每次调用占一个栈帧，层层叠放：${C(`sumTo(${M.SUM_N})`)} 调用 ${C(`sumTo(${M.SUM_N - 1})`)} 后等待，依此类推，直到 ${C('sumTo(0)')}，即基本情形，它返回 0，不再继续调用。然后各个等待中的栈帧依次完成，把自己的 n 加到返回的结果上：${C(`sumTo(${M.SUM_N})`)} 就是 ${M.SUM_RES}。</p>
      <p>参数的值记录了递归的进展，就像循环控制变量记录循环的进展一样。这里 n 依次为 ${Array.from({ length: M.SUM_N + 1 }, (_, k) => M.SUM_N - k).join(', ')}：每次调用都离基本情形更近一步。如果某次调用永远到不了基本情形，就会一直递归下去，直到程序的栈帧用光内存。</p>
      <p>任何递归解法都可以改写成迭代，反之亦然。同样的求和写成循环：</p>
      ${pre(M.SNIP.sumToLoop, i => i === 2 ? `${M.SUM_RES}（n 为 ${M.SUM_N} 时）` : '')}
      <p>在考试中，递归只需要阅读和追踪，不需要编写：<b>编写递归代码不在课程和考试范围内</b>。追踪时，写下每次调用及其参数，找到基本情形，然后一路往回推。</p>`,
    cam: cam([ST.stack - 1.25, 0.3, 0], 27), lit: 'stStack', look: { p: 15 }, scene: 'stack',
    fig: "sumTo(4) 的调用栈",
  },
  {
    kicker: '4.17', title: "二分查找", sub: "每次调用把有序数组减半",
    body: `
      <p class="lede"><b>二分查找</b>要求数据按<b>有序</b>排列。它从中间元素开始，每次递归调用都排除数组或 ArrayList 的一半，直到找到目标值，或者把所有元素都排除掉。</p>
      ${pre(M.BINARY)}
      <p>如图，对其中 ${M.BIN_A.length} 个有序值调用 ${C('search(a, target, 0, a.length - 1)')}。查找 ${M.BIN_T[0]} 时：mid 为 ${BIN[0].calls.map(c => c.mid).join(', then ')}，经过 ${BIN[0].calls.length} 次调用后返回 ${BIN[0].at}。查找不在其中的 ${M.BIN_T[1]} 时：mid 为 ${BIN[1].calls.filter(c => c.mid !== null).map(c => c.mid).join(', ')}，随后 low 越过 high，第 ${BIN[1].calls.length} 次调用返回 −1。线性查找则要检查 ${LIN_ALL} 个元素才能得出“未找到”。</p>
      <p>${C("(low + high) / 2")} 是整数除法，所以 mid 向下取整。二分查找通常比线性查找更高效：每次比较都把剩下的范围减半。它可以用迭代或递归来写：</p>
      ${pre(M.SNIP.binIter)}
      <p>递归可以遍历 <b>String、数组和 ArrayList</b>：处理第一部分，其余部分交给递归调用。下面这个方法统计 String 中 x 的个数；${C(`countX("${M.COUNTX_S}")`)} 返回 ${M.COUNTX_RUN}：</p>
      ${pre(M.SNIP.countX)}
      <p>课程中只包含线性查找和二分查找。</p>`,
    cam: cam([ST.bsearch - 1.1, 5.15, 0], 33), lit: 'bsArr', look: { p: 16 }, scene: 'bsearch',
    fig: "二分查找，逐次调用",
  },
  {
    kicker: '4.17', title: "归并排序", sub: "先拆分，再合并",
    body: `
      <p class="lede"><b>归并排序</b>是一种用于数组或 ArrayList 的递归排序算法。它不断把数组拆分成更小的子数组，直到每个子数组只有一个元素，再把已排序的子数组按顺序合并回去，得到最终有序的数组。</p>
      <p>只有一个元素的子数组本身就是有序的：这就是基本情形。合并两个有序子数组只需看它们的最前面的元素：取较小的，往后移，重复。图中对 ${C(list(M.MERGE_A))} 排序：</p>
      <table class="data"><tr><th>阶段</th><th>子数组</th></tr>${M.MERGE_RUN.levels.map((L, k) => `<tr><td>${k ? `合并为每组 ${L[0].length} 个` : "拆分为每组 1 个"}</td><td>${C(L.map(g => list(g)).join(' '))}</td></tr>`).join('')}</table>
      <p>一种写法（合并步骤用到一个临时数组）：</p>
      ${pre(M.SNIP.mergeSort)}
      <p>考题会问某一步的结果：拆分之后有哪些子数组，或某次合并之后数组中是什么。数据量大时，归并排序通常比选择排序或插入排序快得多，代价是需要额外的数组。除选择排序、插入排序和归并排序之外的排序算法不在课程范围内。</p>`,
    cam: cam([ST.merge, 0.1, 0], 32, -3, 4), lit: 'mgTree', look: { p: 17 }, scene: 'merge',
    fig: "归并排序：先拆分，再合并",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cArr: { text: `由 ${M.COVER.length} 组成的 int 数组，用插入排序原地排序：红色是正在放置的关键元素，蓝色是已排序的部分。`, facts: s => [['now', M.at(s, 'cover').cur.ro], ["比较总次数", M.COVER_SORT.cmp], ["移位总次数", M.COVER_SORT.shifts]] },
  dTable: { text: "一个假设的数据集：每位用户一条记录，姓名已隐去。每一行是程序读取的一条数据。", facts: () => [['records', M.DATA.length], ["带有步数值", DR.count]] },
  dBars: { text: "同样的数值画成图表。图表或表格有助于在编写算法之前先规划算法。", facts: () => [['largest', Math.max(...M.DATA.filter(d => d.steps !== null).map(d => d.steps))], ['smallest', Math.min(...M.DATA.filter(d => d.steps !== null).map(d => d.steps))]] },
  dGap: { text: `数据中没有年龄为 ${M.DATA_MISSING_AGE} 的人：不能由它得出关于他们或关于所有人的结论。`, facts: () => [["该组的记录", 0]] },
  dRead: { text: "正在读取的记录。数值被逐个访问并处理：加入总和并计数，若缺失则跳过。", facts: s => { const k = M.dataAt(s), st = k >= 0 ? DR.steps[Math.min(k, M.DATA.length - 1)] : { total: 0, count: 0 }; return [['total', st.total], ['count', st.count], ["最后求平均值", DR.avg]]; } },
  crArr: { text: "new int[5]：5 个元素，赋值之前都是 0。有效索引为 0 到 4。", facts: nowFacts('create') },
  crN: { text: "n = scores.length：length 属性，在数组创建时就已确定。", facts: () => [['scores.length', R.n], ["最后一个有效索引", R.n - 1]] },
  crDef: { text: "new 为每种元素类型赋予的默认值。", facts: () => M.DEFAULTS.map(([t, v]) => [t, v]) },
  tvA: { text: "带索引的循环访问的是 a[i]，即元素本身，所以 a[i] = a[i] * 2 会改变数组。", facts: () => [['before', list(M.TRAV_A)], ['after', list(M.TRAV_RUN.a)]] },
  tvB: { text: "增强 for 循环把每个元素的副本交给 v；b 始终不变。", facts: () => [['before', list(M.TRAV_A)], ['after', list(M.TRAV_RUN.b)]] },
  tvV: { text: "增强 for 循环变量：当前元素的副本。把它翻倍，翻倍的只是副本。", facts: nowFacts('trav') },
  agArr: { text: "按索引遍历数组 a：一次求最大值，一次将它反转。", facts: nowFacts('algo') },
  agMax: { text: "max 初始为 a[0]，每当出现更大的元素就被替换。", facts: () => [['maximum', M.ALGO_RUN.max]] },
  agTemp: { text: "交换时 temp 暂存一个值，这样第一次赋值就不会丢掉它。", facts: () => [["反转所需的交换次数", M.ALGO_RUN.swaps]] },
  flArr: { text: "scores，从文件中每次用一次 nextInt() 读取并填入。", facts: nowFacts('file') },
  flSheet: { text: `${M.FILE_NAME}：由空白字符分隔的标记组成的文本文件，按顺序读取。`, facts: () => [['lines', M.FILE_LINES.length], ['tokens', M.FILE_TOKENS.length]] },
  wpX: { text: "Integer 变量保存的是指向 Integer 对象的引用（箭头），而不是数字本身。", facts: () => [["最终的 x", M.WRAP_RUN.x]] },
  wpY: { text: "int 变量保存的是值本身。自动拆箱把 5 复制给了它。", facts: () => [['y', M.WRAP_RUN.y]] },
  wpObj: { text: "Integer 对象。不可变：x + 1 会产生一个新对象，旧对象保持不变。", facts: nowFacts('wrap') },
  alList: { text: "ArrayList<String>：添加和删除元素时它的大小随之改变，后面的元素会移动。", facts: nowFacts('alist') },
  alVars: { text: "set 和 remove 返回原来位于该索引处的元素。", facts: () => [["set 返回了", `"${M.ALIST_RUN.old}"`], ["remove 返回了", `"${M.ALIST_RUN.gone}"`]] },
  skF: { text: "正向：remove(i) 之后，下一个元素移到了 i，而 i++ 会不检查它就越过去。", facts: () => [['result', brk(M.SKIP_F.list)], ["从未被检查", M.SKIP_F.skipped.join(', ')]] },
  skB: { text: "反向：remove(i) 只移动已经检查过的元素，所以没有元素被跳过。", facts: () => [['result', brk(M.SKIP_B.list)]] },
  inList: { text: "保持递增顺序的列表：每个值都添加在第一个元素不比它小的索引处。", facts: nowFacts('insert') },
  inVal: { text: "正在插入的值。", facts: () => M.INSERT_VALS.map((v, k) => [`${v} 添加在`, M.INSERT_RUN.at[k]]) },
  grOuter: { text: "外层数组：grid.length 个元素，每个都是指向一行的引用。", facts: () => [['grid.length', G.r]] },
  grRows: { text: "每一行都是长度为 grid[0].length 的 int[]。", facts: () => [['grid[0].length', G.c], ['grid[1]', list(G.grid[1])]] },
  grRow: { text: "row = grid[1] 复制的是引用，所以 row 和 grid[1] 是同一个数组。", facts: () => [['row', list(G.grid[1])]] },
  orRow: { text: "行优先：外层循环选定行；依次横穿每一行。", facts: () => [['prints', M.ORDER_RUN.row.join(' ')]] },
  orCol: { text: "列优先：外层循环选定列；依次沿每一列向下。", facts: () => [['prints', M.ORDER_RUN.col.join(' ')]] },
  gsGrid: { text: "一个 3 × 4 的网格，按列从上到下读取。", facts: nowFacts('gsum') },
  gsSums: { text: "sums[c] 是第 c 列的总和。", facts: () => [['sums', list(M.GSUM_RUN)]] },
  lnArr: { text: "从索引 0 开始逐个检查；已排除的元素变暗。", facts: nowFacts('linear') },
  lnT: { text: "要查找的值。", facts: () => M.LIN_T.map((t, k) => [`${t}`, `比较 ${LIN[k].cmp} 次后返回 ${LIN[k].at}`]) },
  soSel: { text: "选择排序：剩余元素中最小的（红色）被交换到它最终的位置。", facts: () => [['comparisons', M.SEL_RUN.cmp], ['sorted', list(M.SEL_RUN.a)]] },
  soIns: { text: "插入排序：关键元素（红色）被取出，较大的已排序元素右移，它再落入合适的位置。", facts: () => [['comparisons', M.INS_RUN.cmp], ['shifts', M.INS_RUN.shifts]] },
  stStack: { text: "每次调用一个栈帧，各有自己的 n。调用逐层叠加直到基本情形，然后按相反的顺序返回。", facts: nowFacts('stack') },
  stRet: { text: "已完成的调用返回的值，交给下面等待它的调用。", facts: () => [[`sumTo(${M.SUM_N})`, M.SUM_RES]] },
  bsArr: { text: "已排序。每次调用都比较 a[mid]，并排除剩余部分的一半（变暗）。", facts: nowFacts('bsearch') },
  bsT: { text: "要查找的值。", facts: () => M.BIN_T.map((t, k) => [`${t}`, `returns ${BIN[k].at}`]) },
  mgTree: { text: "归并排序：拆分到单个元素，再把已排序的片段两两合并回去。", facts: s => [['now', M.at(s, 'merge').cur.ro], ['sorted', list(M.MERGE_RUN.a)]] },
};
