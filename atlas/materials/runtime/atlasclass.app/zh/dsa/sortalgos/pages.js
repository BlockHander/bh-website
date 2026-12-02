// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const R = Object.fromEntries(M.RACE.map(r => [r.k, r]));

export const PAGES = [
  {
    kicker: "第 5 章", title: "排序", sub: "把 n 个元素排好序",
    body: `
      <p class="lede"><b>排序</b>把一个序列排成有序。它是计算机科学中研究得最多的问题，因为数据一旦有序，许多别的事情就变得容易：二分查找、找重复、求中位数、合并两个列表。</p>
      <p>图中是<b>快速排序</b>的核心：一次<b>划分</b>。最后一个元素 ${M.PART.at(-1)} 是<b>枢轴</b>。用两个下标扫描一遍，把每个比它小的元素移到左半部分（蓝色），然后把枢轴放到两部分之间：</p>
      ${pre(M.PARTITION)}
      <p>${list(M.PART)} 经 ${M.PART_RUN.cmp} 次比较变成 ${list(M.PART_RUN.a)}。枢轴现在位于下标 ${M.PART_RUN.at}，也就是它的最终位置，两边再也不需要互相看对方一眼。</p>
      <p>本章用比较来排序：插入排序（5.1）、归并排序（5.2）、快速排序（5.3–5.4）和堆排序（5.5）；证明没有比较排序能优于 n log n（5.6）；然后靠不做比较来超越它（5.7），最后把它们全部比较一遍（5.8）。</p>`,
    cam: cam([ST.cover, -1.7, 0], 28), lit: 'cvArr', look: { p: 0 }, scene: 'cover',
    fig: "围绕枢轴的一次划分",
  },
  {
    kicker: '5.1', title: "插入排序", sub: "简单、稳定，但是二次的",
    body: `
      <p class="lede"><b>插入排序</b>在左边不断扩大一个有序部分。每一步取下一个元素，即<b>键</b>，把比它大的有序元素向右移一格，直到为这个键空出位置。</p>
      ${pre(M.INSERTION)}
      <p>对 ${list(M.INS)} 排序需要 ${M.INS_RUN.cmp} 次比较和 ${M.INS_RUN.shifts} 次移动。每次移动消除一个<b>逆序对</b>，也就是次序颠倒的一对元素，而这个列表恰好有 ${M.INS_INV} 个。</p>
      <p>反序的列表有 n(n − 1)/2 个逆序对，所以最坏情形是 <b>Θ(n²)</b>；随机列表平均约有 n²/4 个，仍然是 Θ(n²)。已经有序的列表一个也没有：Θ(n)。插入排序在小规模或接近有序的输入上很快，所以库函数的排序用它来处理短的片段。</p>
      <p>它是<b>原地</b>排序（额外内存 O(1)），而且是<b>稳定的</b>：相等的键保持原来的次序，因为一个键只会越过严格更大的键。当依次按一个字段再按另一个字段给记录排序时（比如先按姓名再按成绩），稳定性就很重要。</p>`,
    cam: cam([ST.insertion + 0.6, -0.6, 0], 22), lit: 'isArr', look: { p: 1 }, scene: 'insertion',
    fig: "插入排序，一个键一个键地看",
  },
  {
    kicker: '5.2', title: "归并排序", sub: "分解、排序、合并",
    body: `
      <p class="lede"><b>归并排序</b>把列表分成两半，递归地给每一半排序，再把两个有序的半部分<b>合并</b>。只有一个元素的列表本来就是有序的。</p>
      ${pre(M.MERGE)}
      <p>合并只需要看两个队首元素：取较小的，那一边前进一格，重复。把 ${list(M.ML)} 与 ${list(M.MR)} 合并得到 ${list(M.MERGED.out)}，用了 ${M.MERGED.cmp} 次比较；绝不会超过 n − 1 次，因为每次比较都输出一个元素。使用 ≤（相等时取左边的）使归并排序<b>稳定</b>。</p>
      <p>递归树（1.5）有 log₂ n 层，每层做 n 的工作：<b>在所有情形下都是 Θ(n log n)</b>，最好、最坏和平均都一样。代价是内存：合并到一个新列表需要 <b>Θ(n)</b> 的额外空间。</p>
      <p>归并排序也是链表以及太大而装不进内存的数据（<b>外部排序</b>）的自然选择：它只需要把每个有序段从头到尾读一遍。Python 的 sort（Timsort）和 Java 对对象的 sort 都是归并排序，并利用了已经有序的片段。</p>`,
    cam: cam([ST.merge - 0.6, -1.6, 0], 28), lit: 'mgOut', look: { p: 2 }, scene: 'merge',
    fig: "合并两个有序的半部分",
  },
  {
    kicker: '5.3', title: "快速排序", sub: "先划分，再递归",
    body: `
      <p class="lede"><b>快速排序</b>围绕一个枢轴进行划分，使枢轴落在它的最终位置，然后递归地给两边排序。不需要合并：两边都有序了，整体也就有序。</p>
      ${pre(M.QUICK)}
      <p>图中对 ${list(M.QS)} 排序：每次划分（一次一个，标出它的范围）把一个枢轴确定下来，用蓝色表示，只有一个元素的范围已经完成。整个排序用了 ${M.QS_RUN.cmp} 次比较。</p>
      <p>当枢轴大致把范围分成两半时，递归深度是 log₂ n 层，每层约 n 次比较：<b>Θ(n log n)</b>。在随机输入上，这是期望情形：约 2n ln n ≈ 1.39 n log₂ n 次比较。</p>
      <p>快速排序是原地的（只用递归栈，在划分均衡时是 O(log n)），而且它的内层循环是一个紧凑的扫描，所以在实践中它通常是最快的比较排序。它<b>不稳定</b>：交换会把元素越过与它相等的元素。Java 对基本类型的 sort 是快速排序（用两个枢轴）。</p>`,
    cam: cam([ST.quick + 0.1, -0.6, 0], 26), lit: 'qsArr', look: { p: 3 }, scene: 'quick',
    fig: "快速排序，一次划分一步",
  },
  {
    kicker: '5.4', title: "快速排序的最坏情形", sub: "坏的枢轴，以及随机的枢轴",
    body: `
      <p class="lede">快速排序的好坏完全取决于它的枢轴。如果枢轴总是最大（或最小）的元素，一边就有 n − 1 个元素，另一边一个也没有。</p>
      <p>取最后一个元素作为枢轴，在<b>已经有序的输入</b>上恰恰如此。对 ${list(M.SORTED)}，每次划分只去掉它自己的枢轴：${M.WORST_N - 1} + ${M.WORST_N - 2} + … + 1 = ${M.WORST.cmp} 次比较，即 n(n − 1)/2，而打乱的 ${list(M.QS)} 只需 ${M.TYPICAL.cmp} 次。递归深度达到 n − 1 层。</p>
      <p>当 n = ${M.BIG_N.toLocaleString('en-US')} 时：有序输入要 ${M.BIG_SORTED.cmp.toLocaleString('en-US')} 次比较，递归深度 ${M.BIG_SORTED.depth}（足以触到 Python 默认的递归上限 1,000），而打乱的输入只要 ${M.BIG_SHUF.cmp.toLocaleString('en-US')} 次。</p>
      <p>对策是选择枢轴，使任何固定的输入都不会变坏：<b>随机枢轴</b>（在<b>每个</b>输入上期望都是 Θ(n log n)；最坏情形需要的是运气不好，而不是数据不好），或者<b>三数取中</b>（第一个、中间、最后一个）。先对较小的一边递归，可使栈保持 O(log n)。<b>内省排序</b>（C++ 的 std::sort 通常的实现）在递归太深时切换到堆排序，从而保证 O(n log n)。</p>`,
    cam: cam([ST.worst - 1.0, 0, 0], 28), lit: 'wsArr', look: { p: 4 }, scene: 'worst',
    fig: "有序输入上的快速排序",
  },
  {
    kicker: '5.5', title: "堆排序", sub: "一个堆，从顶部清空",
    body: `
      <p class="lede"><b>堆排序</b>先原地把数组变成一个<b>最大堆</b>（4.6），然后反复把根上的最大值换到数组末尾，把堆缩小一格，并让新的根下沉。</p>
      ${pre(M.HEAPSORT)}
      <p>图中对 ${list(M.HS)} 排序。建堆是 O(n)（4.7）。n − 1 次取出，每次至多下沉 log₂ n 层，所以堆排序<b>在最坏情形下是 Θ(n log n)</b>，<b>原地</b>排序，额外内存 O(1)，而且不需要递归。这里它做了 ${M.HS_RUN.cmp} 次比较。</p>
      <p>它有归并排序的保证，却不需要额外的内存，用在这些保证很重要的地方（内省排序的后备方案、嵌入式系统）。在实践中它比快速排序慢，因为下沉会在数组相距很远的部分之间跳跃，而缓存对此处理得很差。它不稳定。</p>`,
    cam: cam([ST.heapsort, -0.8, 0], 27), lit: 'hsArr', look: { p: 5 }, scene: 'heapsort',
    fig: "堆排序：先建堆，再取出",
  },
  {
    kicker: '5.6', title: "下界", sub: "为什么比较排序需要 n log n",
    body: `
      <p class="lede">任何只靠比较元素的排序，能比 n log n 更快吗？不能。规模为 n 的输入上的每个比较排序，都可以画成一棵<b>决策树</b>：每个内部结点是一次比较，每个分支是一种答案，每个叶子是一种排列。</p>
      <p>图中是三个元素 a、b、c 的决策树。对 a = ${M.DT_IN.a}、b = ${M.DT_IN.b}、c = ${M.DT_IN.c}，这些答案经过 ${M.DT.out.length} 次比较，通向叶子 c &lt; a &lt; b。在一个输入上运行这个排序，就是沿着一条从根到叶的路径走，所以最坏情形下的比较次数就是这棵树的高度。</p>
      <p>一个正确的排序必须能输出 n! 种排列中的每一种，所以它的树至少有 n! 个叶子。高度为 h 的二叉树至多有 2<sup>h</sup> 个叶子，所以</p>
      <p class="eq">2<sup>h</sup> ≥ n!   so   h ≥ log₂(n!) = Ω(n log n)</p>
      <p>因为 n! 中较大的那一半因子各自至少是 n/2，所以 n! ≥ (n/2)<sup>n/2</sup>。</p>
      <table class="data"><tr><th>n</th><th>⌈log₂ n!⌉：所需的比较次数</th><th>n log₂ n</th></tr>${M.LB_N.map(n => `<tr><td>${n.toLocaleString('en-US')}</td><td>${Math.ceil(M.log2fact(n)).toLocaleString('en-US')}</td><td>${Math.round(n * Math.log2(n)).toLocaleString('en-US')}</td></tr>`).join('')}</table>
      <p>所以归并排序和堆排序在比较排序中是<b>渐近最优</b>的。这个下界对那些去看键内部的排序什么也没说。</p>`,
    cam: cam([ST.bound + 0.4, -0.2, 0], 22), lit: 'dtTree', look: { p: 6 }, scene: 'bound',
    fig: "三个元素的决策树",
  },
  {
    kicker: '5.7', title: "不用比较的排序", sub: "计数排序与基数排序",
    body: `
      <p class="lede">如果键是小整数，排序可以把它们当作下标来用，而不是去比较，从而超越 n log n。</p>
      ${pre(M.COUNTING)}
      <p><b>计数排序</b>统计 0 … k − 1 中每个值出现了多少次，然后按顺序把它们写出来：<b>Θ(n + k)</b>。当 k 是 O(n) 时它是线性的，而当 k 很大时就没用了（32 位整数需要 2³² 个计数器）。用累计总数来放置整条记录的版本是稳定的。</p>
      ${pre(M.RADIX_CODE)}
      <p><b>基数排序</b>一次按一位排序，<b>从最低位开始</b>，每一位用一个稳定排序。图中对 ${list(M.RADIX)} 排序：按个位变成 ${list(M.RADIX_RUN[0].a)}，按十位变成 ${list(M.RADIX_RUN[1].a)}，按百位变成 ${list(M.RADIX_RUN[2].a)}。每一趟在数位相等的元素中保持上一趟的次序，这就是为什么这几趟加起来就是一个完整的排序。</p>
      <p>对 b 进制的 d 位数，基数排序的代价是 <b>Θ(d(n + b))</b>：对定长的键，关于 n 是线性的。它可以对整数、定长字符串和日期排序；但不能按任意的比较来排序。</p>`,
    cam: cam([ST.radix, -0.3, 0], 27), lit: 'rxBk', look: { p: 7 }, scene: 'radix',
    fig: "基数排序，一位一位地来",
  },
  {
    kicker: '5.8', title: "选择一种排序", sub: "同一输入上的每个算法",
    body: `
      <p class="lede">图中用本章的每个算法对同样 ${M.RACE_N} 个打乱的值排序，并统计比较次数：插入排序 ${R.ins.cmp}，归并排序 ${R.mrg.cmp}，快速排序 ${R.qck.cmp}，堆排序 ${R.hp.cmp}。快速排序在同样这些值已经有序时：${R.qsw.cmp}。作为参照，n log₂ n = ${M.RACE_NLOGN}，下界 ⌈log₂ ${M.RACE_N}!⌉ = ${M.RACE_LB}。</p>
      <table class="data"><tr><th>排序</th><th>最好</th><th>平均</th><th>最坏</th><th>额外内存</th><th>稳定</th></tr>
        <tr><td>插入</td><td>Θ(n)</td><td>Θ(n²)</td><td>Θ(n²)</td><td>O(1)</td><td>是</td></tr>
        <tr><td>归并</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n)</td><td>是</td></tr>
        <tr><td>快速</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n²)</td><td>O(log n) 栈</td><td>否</td></tr>
        <tr><td>堆</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>O(1)</td><td>否</td></tr>
        <tr><td>计数 / 基数</td><td colspan="3">Θ(n + k) / Θ(d(n + b))</td><td>Θ(n + k)</td><td>是</td></tr></table>
      <p>比较次数并不是全部的代价（快速排序的移动很便宜，而且对缓存友好），但大体的形状是对的：随着 n 增大，二次的排序会输得很惨。在实践中，使用语言内置的排序；了解它给出什么保证（Python 的 sorted 是稳定的，并且是 O(n log n)），只有当键是小整数时，才去用线性时间的排序。</p>`,
    cam: cam([ST.race - 1.6, -0.8, 0], 29), lit: 'rcBars', look: { p: 8 }, scene: 'race',
    fig: "同一输入上每种排序的比较次数",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvArr: { text: "Lomuto 划分：i（蓝）标记较小部分的末端，j（红）负责扫描。较小的元素被换到 i。", facts: nowFacts('cover') },
  isArr: { text: "插入排序：键（红）被提起，较大的有序元素右移，它落进空位。", facts: () => [['comparisons', M.INS_RUN.cmp], ['shifts', M.INS_RUN.shifts], ['inversions', M.INS_INV]] },
  mgIn: { text: "两个有序的半部分。i 和 j 指向它们的队首元素；只有这两个会被比较。", facts: nowFacts('merge') },
  mgOut: { text: "归并后的输出，从左到右生成。", facts: () => [['result', list(M.MERGED.out)], ['comparisons', M.MERGED.cmp]] },
  qsArr: { text: "快速排序：每次划分确定它的枢轴（蓝），并把范围分成两部分。", facts: nowFacts('quick') },
  wsArr: { text: "有序输入，以最后一个元素为枢轴：每次划分只剥掉一个元素。", facts: () => [["比较次数，有序", M.WORST.cmp], ["比较次数，打乱", M.TYPICAL.cmp], ["n(n − 1)/2", M.worstCmp(M.WORST_N)]] },
  hsTree: { text: "数组中的堆部分，画成树。它的根总是剩余元素中最大的。", facts: nowFacts('heapsort') },
  hsArr: { text: "数组本身。有序部分（蓝）从右端开始增长。", facts: () => [['input', list(M.HS)], ['comparisons', M.HS_RUN.cmp]] },
  dtTree: { text: "每个椭圆是一次比较；每个叶子是一种排列。一次排序运行就是一条路径；3! = 6 个叶子迫使高度 ≥ 3。", facts: () => [['leaves', 6], ['height', 3], ["⌈log₂ 3!⌉", Math.ceil(M.log2fact(3))]] },
  rxArr: { text: "每一趟之后，按顺序从桶中收集起来的列表。", facts: nowFacts('radix') },
  rxBk: { text: "十个桶，每个数位值一个。元素按顺序放入，所以每一趟都是稳定的。", facts: () => M.RADIX_RUN.map((p, d) => [['ones', 'tens', 'hundreds'][d], p.a.join(' ')]) },
  rcBars: { text: `每个算法对同样 ${M.RACE_N} 个打乱的值排序时所做的比较次数。`, facts: () => M.RACE.map(r => [r.name, r.cmp]) },
};
