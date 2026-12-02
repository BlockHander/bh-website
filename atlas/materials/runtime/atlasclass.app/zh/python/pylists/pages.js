// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 29, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// xs after each line of the methods program, read off the trace (a step holds the values after its line ran)
const mSteps = T.methods.steps;
const methodRows = T.methods.code.slice(1, -1).map((l, i) => [code(l), code(valueOf(mSteps[i + 1], 'xs'))]);
// best after each pass of the max loop: the values best took
const bests = [...new Set(T.maxloop.steps.map(s => valueOf(s, 'best')).filter(v => v !== undefined))];
const lo = outLines(T.listops), so = outLines(T.sortnone), sg = outLines(T.single);
const [fnd, cnt] = outLines(T.strmeth)[2].split(' ');
const sl = i => `${code(M.SLICES[i].text)} is ${code(outLines(T.slices)[i])}`;

export const PAGES = [
  {
    kicker: "第 4 章", title: "列表、元组与字符串", sub: "序列，以及同一个列表的两个名字",
    body: `
      <p class="lede"><b>列表</b>按顺序保存一个值的序列，写在方括号里。与整数或字符串不同，列表可以<b>改变</b>：可以添加、删除和替换元素，而它仍然是同一个列表。</p>
      ${pre(T.alias.code)}
      ${outPre(T.alias)}
      <p><code>b = a</code> 并不复制列表。它让 <code>b</code> 指向与 <code>a</code> 相同的列表对象，所以 <code>b.append(4)</code> 改变的是两个名字都看得到的这一个列表：图中画了两条指向它的箭头。同一个对象的两个名字互为<b>别名</b>。</p>
      <p><code>a[:]</code> 是整个列表的切片（第 4.1 页），它构建一个元素相同的新列表。<code>c</code> 指向那份副本，所以往它里面追加 5 不会影响 <code>a</code>。<code>list(a)</code> 和 <code>a.copy()</code> 做出的是同一类副本。</p>
      <p><b>元组</b>（第 4.4 页）是不能改变的序列，<b>字符串</b>是同样不能改变的字符序列。三者都支持索引、切片、<code>len</code>、<code>in</code> 和 <code>for</code>。</p>`,
    cam: cam('alias'), lit: 'aliasR', look: {}, scene: 'alias',
    fig: "两个名字，一个列表",
  },
  {
    kicker: '4.1', title: "索引与切片", sub: "从 0 开始的位置，以及它们之间的窗口",
    body: `
      <p class="lede">每个元素都有一个<b>索引</b>，即从 0 开始数的位置。<code>nums[0]</code> 是第一项，<code>nums[len(nums) - 1]</code> 是最后一项；负索引从末尾往前数，所以 <code>nums[-1]</code> 也是最后一项。</p>
      ${pre(T.slices.code)}
      ${outPre(T.slices)}
      <p><b>切片</b> <code>nums[start:stop]</code> 是一个新列表，包含从索引 <code>start</code> 起、直到但不包括 <code>stop</code> 的元素，和 <code>range</code> 一样。可以把索引想象成元素之间的栅栏柱：图中把它们画成蓝色，切片取走的是它们之间的部分。所以 ${sl(0)}，共 ${M.SLICES[0].idx.length} 项。</p>
      ${tbl(['slice', 'takes'], [["<code>s[:stop]</code>", "从开头起"], ["<code>s[start:]</code>", "直到末尾"], ["<code>s[-k:]</code>", "最后 k 项"], ["<code>s[::step]</code>", "每隔 step 个取一项"], ["<code>s[::-1]</code>", "所有元素，倒序"]])}
      <p>第三个数是<b>步长</b>：${sl(4)}。步长为负时，切片向后取，${code('nums[::-1]')} 就是反转后的列表。图中按切片取元素的顺序给元素编号。</p>
      ${pre(T.oob.code)}
      ${outPre(T.oob)}
      <p>切片会把它的边界限制在列表范围内，所以 ${code('nums[1:10]')} 只会在末尾停下。超出末尾的索引则是错误：长度为 3 的列表，索引是 0、1 和 2。</p>`,
    cam: cam('slices', 0, 0.3), lit: 'list', look: {}, scene: 'slices',
    fig: "夹在栅栏柱之间的切片",
  },
  {
    kicker: '4.2', title: "修改列表", sub: "原地修改它的方法",
    body: `
      <p class="lede"><b>方法</b>是属于某个对象的函数，用点号调用：<code>xs.append(5)</code>。列表的方法会<b>原地</b>修改该列表，不会生成新列表。</p>
      ${pre(T.methods.code)}
      ${outPre(T.methods)}
      ${tbl(['line', "其后的 xs"], methodRows)}
      <p><code>append</code> 在末尾添加，<code>insert(i, x)</code> 在索引 i 处插入，其余元素依次后移。给某个索引赋值会替换这一项。<code>pop()</code> 删除最后一项并返回它，所以 <code>last</code> 是 ${val(T.methods, 'last')}；<code>remove(x)</code> 删除第一个等于 x 的元素。<code>sort()</code> 把元素排好序。</p>
      ${pre(T.sortnone.code)}
      ${outPre(T.sortnone)}
      <p>修改列表的方法返回 <code>None</code>，所以 <code>print(ys.sort())</code> 打印 ${so[0]}，而 <code>ys = ys.sort()</code> 会丢掉这个列表。内置的 <code>sorted</code> 不改动它的实参，而是返回一个新的有序列表。</p>
      ${pre(T.listops.code)}
      ${outPre(T.listops)}
      <p><code>len</code>、<code>in</code>、<code>sum</code>、<code>min</code> 和 <code>max</code> 适用于任何数字列表；<code>+</code> 和 <code>*</code> 生成新列表；<code>index(x)</code> 找出 x 第一次出现的位置。</p>`,
    cam: cam('methods'), lit: 'methodsH', look: {}, scene: 'methods',
    fig: "一个列表，原地被修改",
  },
  {
    kicker: '4.3', title: "遍历列表", sub: "依次处理每一项",
    body: `
      <p class="lede"><code>for t in temps</code> 把 <code>t</code> 依次绑定到列表的每一项。配合累加器（第 2.5 页），循环可以求出总和、个数或最大值。</p>
      ${pre(T.maxloop.code)}
      ${outPre(T.maxloop)}
      <p><code>best</code> 一开始是第一项 ${bests[0]}。每一趟把下一个温度与目前最好的比较，保留较大的：<code>best</code> 依次变为 ${bests.join(', then ')}。内置的 <code>max(temps)</code> 给出同样的答案；循环正是它的工作原理。</p>
      <p>让 <code>best</code> 从第一项而不是从 0 开始，这样对全是负数的列表循环也是正确的。</p>
      ${pre(T.enum.code)}
      ${outPre(T.enum)}
      <p><code>enumerate</code> 把每一项连同它的索引一起给出，用于位置也很重要的情形。要改变列表的元素，就遍历它的索引 <code>for i in range(len(xs))</code>，再给 <code>xs[i]</code> 赋值：给循环变量赋值只是重新绑定了那个名字。</p>`,
    cam: cam('maxloop'), lit: 'maxloopF', look: {}, scene: 'maxloop',
    fig: "到目前为止最大的",
  },
  {
    kicker: '4.4', title: "元组", sub: "固定的序列，以及解包",
    body: `
      <p class="lede"><b>元组</b>是写在圆括号里的序列，一旦创建就不能改变。它适合表示属于一体的值，比如一个点的两个坐标。</p>
      ${pre(T.tuples.code)}
      ${outPre(T.tuples)}
      <p><b>解包</b>把序列的各项一次性赋给多个名字：<code>x, y = point</code> 使 x 为 ${val(T.tuples, 'x')}，y 为 ${val(T.tuples, 'y')}。<code>a, b = b, a</code> 的右边是在两个名字都还没改变之前建好的一个元组，所以它交换了两者，不需要临时名字。最后一行试图改变元组，结果失败了。</p>
      ${pre(T.single.code)}
      ${outPre(T.single)}
      <p>构成元组的是逗号，而不是圆括号：<code>(5)</code> 只是 5，只有一项的元组写作 <code>(5,)</code>。字符串也是序列，支持 <code>len</code>、<code>in</code> 和切片：<code>"Ada"[::-1]</code> 是 ${code(sg[1].split(' ')[2])}。</p>
      <p>因为元组不能改变，所以它可以作字典的键（第 5 章），函数也可以返回一个元组来给出多个值：<code>return lo, hi</code>。</p>`,
    cam: cam('tuples'), lit: 'tuplesH', look: {}, scene: 'tuples',
    fig: "解包后的元组",
  },
  {
    kicker: '4.5', title: "String 方法", sub: "每个方法都生成一个新字符串",
    body: `
      <p class="lede">字符串不能改变，所以字符串方法从不改变原来的字符串：它返回一个新的。方法可以链式调用，每个方法处理上一个方法的结果。</p>
      ${pre(T.strmeth.code)}
      ${outPre(T.strmeth)}
      <p><code>strip()</code> 去掉两端的空格。<code>split(",")</code> 在每个逗号处把字符串切开，得到字符串列表，<code>" ".join(...)</code> 则相反，把字符串列表用空格隔开粘在一起。<code>line</code> 本身从未改变；图中保留着它，而每个方法的结果都是一个新对象。</p>
      ${tbl(['method', 'returns'], [["<code>s.upper()</code>, <code>s.lower()</code>", "把字符串变成大写或小写"], ["<code>s.strip()</code>", "去掉两端的空格"], ["<code>s.split(sep)</code>", "各个 sep 之间各部分组成的列表"], ["<code>sep.join(parts)</code>", "各部分用 sep 粘在一起"], ["<code>s.replace(a, b)</code>", "每个 a 都换成 b"], ["<code>s.find(t)</code>", "t 第一次出现处的索引，或 −1"], ["<code>s.count(t)</code>", "t 出现了多少次"]])}
      <p><code>clean.find("Love")</code> 是 ${fnd}：“Love”从索引 ${fnd} 开始。<code>count("a")</code> 是 ${cnt}，因为“Ada”中的大写 A 和 a 是不同的字符。</p>`,
    cam: cam('strmeth'), lit: 'strmethH', look: {}, scene: 'strmeth',
    fig: "一个个新字符串",
  },
  {
    kicker: '4.6', title: "列表推导式", sub: "在一个表达式中构建的列表",
    body: `
      <p class="lede"><b>列表推导式</b>用一行把循环构建成列表：<code>[expression for name in sequence if condition]</code>。</p>
      ${pre(T.comp.code)}
      ${outPre(T.comp)}
      <p><code>evens</code> 保留 <code>nums</code> 中满足 <code>n % 2 == 0</code> 的每个 <code>n</code>：${outLines(T.comp)[0]}。<code>squares</code> 没有条件，而是对每个值做变换。第一个推导式做的事与下面这个循环相同：</p>
      ${pre(["evens = []", "for n in nums:", "    if n % 2 == 0:", '        evens.append(n)'])}
      <p>当每个元素都由一个表达式构建时，就用推导式；当循环体需要好几步时，用循环更清楚。</p>`,
    cam: cam('comp'), lit: 'compH', look: {}, scene: 'comp',
    fig: "先筛选，再变换",
  },
  {
    kicker: '4.7', title: "列表的列表", sub: "一个网格，和一个被共享的行",
    body: `
      <p class="lede">列表里可以放列表。由行组成的网格是由各行列表组成的列表，<code>grid[r][c]</code> 是第 r 行第 c 列的元素。</p>
      ${pre(T.grid.code)}
      ${outPre(T.grid)}
      <p>推导式对每一行各运行一次 <code>[0] * 3</code>，所以 <code>grid</code> 中是两个独立的行列表，<code>grid[0][1] = 5</code> 只改变第一行。</p>
      <p><code>[[0] * 3] * 2</code> 则不同：它只创建一行，然后把对它的<i>引用</i>重复一次。<code>bad</code> 的两个位置指向同一个列表（图中的两条箭头交汇在一起），所以设置 <code>bad[0][1]</code> 会同时改变“两行”。这又是别名问题，就是本章第一页讲过的那个。</p>
      <p>要遍历网格，就把循环嵌套起来：<code>for row in grid:</code>，在它里面再写 <code>for x in row:</code>。</p>`,
    cam: cam('grid', -0.6, 0.8, 30), lit: 'gridR', look: {}, scene: 'grid',
    fig: "两行，还是同一行出现两次",
  },
];

const sa = s => M.sliceAt(M.U(s, 'slices'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  list: { text: "列表 nums：六个元素，每个元素有一个从 0 开始数的索引（在它下方），或从末尾数起的负索引（在更下方）。切片取到的元素升起，并按取出的顺序编号。", facts: s => [['slice', sa(s).S.text], ['indices', sa(s).S.idx.join(', ')], ['result', `[${sa(s).S.vals.join(', ')}]`]] },
  posts: { text: "start 和 stop 位于元素之间，像栅栏柱：切片取走它们之间的所有元素，所以它有 stop − start 项。", facts: s => sa(s).S.c === 1 ? [['start', sa(s).S.idx[0]], ['stop', sa(s).S.idx.at(-1) + 1], ['items', sa(s).S.idx.length]] : [['step', sa(s).S.c], ['note', "有步长时，改为给元素编号"]] },
};
