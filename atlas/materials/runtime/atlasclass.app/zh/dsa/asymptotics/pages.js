// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const big = n => n >= 1e6 ? `10<sup>${Math.round(Math.log10(n))}</sup>` : n.toLocaleString('en-US');
const growthTable = `<table class="data"><tr><th>增长</th>${M.TABLE_N.map(n => `<th>n = ${big(n)}</th>`).join('')}</tr>${M.GROWTH.map(G => `<tr><td>${G.big}</td>${M.TABLE_N.map(n => `<td>${M.dur(M.secs(G.f, n))}</td>`).join('')}</tr>`).join('')}</table>`;
const R = M.MASTER;

export const PAGES = [
  {
    kicker: "第1章", title: "算法分析", sub: "数步数，以及它们如何增长",
    body: `
      <p class="lede"><b>算法</b>是由有限个精确步骤组成的序列，用来解决一个问题。两个算法可以解决同一个问题，代价却相差很大，而<b>分析</b>能在运行任何代码之前预测这个代价。</p>
      <p>图中在同一个含 ${M.COVER_A.length} 个数的有序列表里查找 ${M.COVER_T} 两次。<b>线性查找</b>（上）从头开始一次检查一个元素，需要 ${M.COVER_LIN.cmp} 次比较。<b>二分查找</b>（下）检查剩余部分的中间元素，并丢掉不可能含有目标的那一半：${M.COVER_BIN.cmp} 次比较。</p>
      <p>列表越大，差距越大。最坏情形下，线性查找需要 n 次比较，二分查找需要 ⌊log₂ n⌋ + 1 次：</p>
      <table class="data"><tr><th>n</th><th>线性</th><th>二分</th></tr>${M.SIZES.map(n => `<tr><td>${big(n)}</td><td>${M.worstLinear(n).toLocaleString('en-US')}</td><td>${M.worstBinary(n)}</td></tr>`).join('')}</table>
      <p>本章就是进行这种比较的语言：数步数（1.1）、增长率（1.2）、大 O、Ω 和 Θ（1.3）、最好、最坏和平均情形（1.4）、递归算法的递推式（1.5–1.6），以及摊还代价（1.7）。全书的代码都用 Python。</p>`,
    cam: cam([ST.cover, -0.4, 0], 42), lit: 'cBin', look: { p: 0 }, scene: 'cover',
    fig: "线性查找与二分查找的对比",
  },
  {
    kicker: '1.1', title: "数步数", sub: "代价模型与 T(n)",
    body: `
      <p class="lede">分析一个算法，就是把它的<b>基本步骤</b>（一次算术运算、一次比较、一次赋值、一次列表下标访问）的个数，数成<b>输入规模 n</b> 的函数。每个基本步骤都被看作花费相同的常数时间。这个函数就是运行时间 <b>T(n)</b>。</p>
      ${pre(M.PAIRS, i => i === 5 ? "被计数的步骤" : '')}
      <p>内层循环在 i = 0 时运行 n − 1 次，i = 1 时运行 n − 2 次，依此类推直到 0 次，所以被计数的步骤共运行</p>
      <p class="eq">(n − 1) + (n − 2) + … + 1 + 0 = n(n − 1)/2</p>
      <p>次。对图中的 ${M.PAIRS_N} 个元素，这是 ${M.PAIRS_COUNT}：每一对 (i, j)（i &lt; j）对应一块纸片，铺成的三角形恰好是 n × n 方阵的一半。</p>
      <p>准确的计数取决于什么算作一步，但任何合理的选择都会得到 n²/2 加上增长更慢的项。增长的<b>形状</b>（这里是二次的）不随步骤的选择和机器的不同而改变。一个循环运行 n 次、内部是常数工作量，是<b>线性</b>的；对 n 的两层嵌套循环是<b>二次</b>的；每次把范围减半的循环大约运行 log₂ n 次。</p>`,
    cam: cam([ST.count + 2.1, 0.1, 0], 38), lit: 'ctPairs', look: { p: 1 }, scene: 'count',
    fig: "每一对恰好一次：n(n − 1)/2",
  },
  {
    kicker: '1.2', title: "增长率", sub: "log n、n、n log n、n²、2ⁿ",
    body: `
      <p class="lede">对于大的输入，增长最快的项决定运行时间。常见的增长率，从慢到快：<b>常数</b> 1、<b>对数</b> log n、<b>线性</b> n、<b>线性对数</b> n log n、<b>二次</b> n²、<b>三次</b> n³、<b>指数</b> 2ⁿ 和<b>阶乘</b> n!。</p>
      <p>图中 n 从 1 扫到 20。当 n = 20 时，log₂ n 是 ${M.GROWTH[0].f(20).toFixed(1)}，n log₂ n 是 ${Math.round(M.GROWTH[2].f(20))}，n² 是 ${M.GROWTH[3].f(20)}，而 2ⁿ 早已冲出了纸面：它是 ${M.GROWTH[4].f(20).toLocaleString('en-US')}。</p>
      <p>按每秒十亿步计算，每种所需的时间：</p>
      ${growthTable}
      <p>更快的计算机只是把每一行乘以同一个常数。它不能把算法移到更好的一行；只有更好的算法才能做到。这就是分析为什么忽略常数因子而只保留增长率。</p>`,
    cam: cam([ST.growth + 0.3, 0.2, 0], 28), lit: 'gBoard', look: { p: 2 }, scene: 'growth',
    fig: "同一张纸上的五种增长率",
  },
  {
    kicker: '1.3', title: "大 O、Ω 和 Θ", sub: "从某个 n₀ 起成立的界",
    body: `
      <p class="lede"><b>渐近记号</b>在忽略常数因子和小规模输入的前提下表示增长率。</p>
      <p>如果存在正常数 c 和 n₀，使得对每个 n ≥ n₀ 都有 f(n) ≤ c·g(n)，则 <b>f(n) 是 O(g(n))</b>（上界）。</p>
      <p>如果存在正常数 c 和 n₀，使得对每个 n ≥ n₀ 都有 f(n) ≥ c·g(n)，则 <b>f(n) 是 Ω(g(n))</b>（下界）。</p>
      <p>如果 f(n) 既是 O(g(n)) 又是 Ω(g(n))，则 <b>f(n) 是 Θ(g(n))</b>（紧确界）。</p>
      <p>图中证明了 f(n) = ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} 是 Θ(n²)。<b>上界：</b>取 c = ${M.BIG.hi}。${M.BIG.hi}n² ≥ ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} 即 n² − ${M.BIG.b}n − ${M.BIG.c} ≥ 0，从 n = ${M.BIG_N0} 起成立（n = ${M.BIG_N0 - 1} 时，f 是 ${M.bigF(M.BIG_N0 - 1)}，而 ${M.BIG.hi}n² 只有 ${M.BIG.hi * (M.BIG_N0 - 1) ** 2}；n = ${M.BIG_N0} 时，f 是 ${M.bigF(M.BIG_N0)}，${M.BIG.hi}n² 是 ${M.BIG.hi * M.BIG_N0 ** 2}）。<b>下界：</b>取 c = ${M.BIG.lo}：对每个 n ≥ 1，${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} ≥ ${M.BIG.lo}n²。</p>
      <p>同样的步骤说明任何 d 次多项式都是 Θ(n<sup>d</sup>)。由定义可得出这些规则：常数因子可以去掉（5n² 是 Θ(n²)）；和式中增长最快的项起决定作用（n² + n log n 是 Θ(n²)）；对数的底不重要（log₂ n 与 log₁₀ n 只相差常数因子 log₂ 10）。</p>
      <p>大 O 只是一个上界：n 也是 O(n²)，这没错，但不够紧。当界是紧的时候，用 Θ 来表示。</p>`,
    cam: cam([ST.bigo + 0.3, 0.2, 0], 27), lit: 'bHi', look: { p: 3 }, scene: 'bigo',
    fig: "f(n) 被夹在 3n² 与 4n² 之间",
  },
  {
    kicker: '1.4', title: "最好、最坏和平均情形", sub: "同样的输入规模，不同的输入",
    body: `
      <p class="lede">规模相同的输入，代价可能不同。<b>最坏情形</b>是规模为 n 的所有输入中步数最多的，<b>最好情形</b>是步数最少的，<b>平均情形</b>是在假设的输入分布下的期望步数。</p>
      ${pre(M.LINEAR)}
      <p>对图中的 ${M.CASE_A.length} 个值做线性查找：查找 ${M.CASES[0].t}（第一个元素）需要 ${M.CASES[0].cmp} 次比较（最好情形，Θ(1)）。查找 ${M.CASES[1].t}（最后一个）需要 ${M.CASES[1].cmp} 次，查找不存在的 ${M.CASES[2].t} 也需要 ${M.CASES[2].cmp} 次（最坏情形，Θ(n)）。</p>
      <p>如果目标存在，并且等可能地位于 n 个位置中的任何一个，期望比较次数是 (1 + 2 + … + n)/n = (n + 1)/2：这里是 ${M.AVG_HIT}。平均情形是 Θ(n)，只有最坏情形的一半。</p>
      <p>最坏情形是常用的保证：它给每个输入设了上界，不需要假设会来什么输入，而且对许多算法来说它也是常见的情形。</p>`,
    cam: cam([ST.cases - 0.4, -0.4, 0], 29), lit: 'csList', look: { p: 4 }, scene: 'cases',
    fig: "线性查找：最好、最坏、不存在",
  },
  {
    kicker: '1.5', title: "递推式", sub: "递归算法的代价",
    body: `
      <p class="lede">递归算法的运行时间是一个<b>递推式</b>：用更小输入上的 T 来定义 T(n)。</p>
      ${pre(M.MERGE)}
      <p>归并排序对两半各做一次递归调用，再用大约 n 步合并，所以</p>
      <p class="eq">T(n) = 2T(n/2) + n,   T(1) = 1</p>
      <p><b>递归树</b>把每次调用画成一个结点，里面写着它的输入规模。第 0 层是一次规模为 ${M.REC_N} 的调用；第 1 层是两次规模为 ${M.REC_N / 2} 的调用；第 ℓ 层有 2<sup>ℓ</sup> 次规模为 n/2<sup>ℓ</sup> 的调用。因此每一层的工作量都是 2<sup>ℓ</sup> · n/2<sup>ℓ</sup> = n，而不断减半会在 log₂ n 层之后到达规模 1，所以共有 log₂ n + 1 层。</p>
      <p>当 n = ${M.REC_N} 时：${M.REC_LEVELS} 层 × ${M.REC_N} = ${M.REC_TOTAL}，与由递推式算出的 T(${M.REC_N}) 相符。一般地，T(n) = n(log₂ n + 1)，即 <b>Θ(n log n)</b>。</p>
      <p>从树上读出的猜测可以用<b>归纳法</b>（代入法）来证明：假设更小的输入满足这个界，再证明递推式保持这个界。</p>`,
    cam: cam([ST.recur + 0.6, 0, 0], 33), lit: 'rcTree', look: { p: 5 }, scene: 'recur',
    fig: "归并排序的递归树，逐层来看",
  },
  {
    kicker: '1.6', title: "主定理", sub: 'T(n) = aT(n/b) + f(n)',
    body: `
      <p class="lede">许多分治算法把问题拆成 <b>a</b> 个规模为 <b>n/b</b> 的子问题，并用 <b>Θ(n<sup>d</sup>)</b> 的工作量来拆分和合并。<b>主定理</b>通过考察递归树中工作量在哪里，来解这类递推式。</p>
      <p>第 ℓ 层有 a<sup>ℓ</sup> 个规模为 n/b<sup>ℓ</sup> 的子问题，所以它的工作量是 a<sup>ℓ</sup>(n/b<sup>ℓ</sup>)<sup>d</sup> = n<sup>d</sup>(a/b<sup>d</sup>)<sup>ℓ</sup>：这是公比为 a/b<sup>d</sup> 的等比级数。</p>
      <table class="data"><tr><th>情形</th><th>每层工作量</th><th>T(n)</th></tr>
        <tr><td>a &lt; b<sup>d</sup></td><td>递减：根占主导</td><td>Θ(n<sup>d</sup>)</td></tr>
        <tr><td>a = b<sup>d</sup></td><td>每层相等</td><td>Θ(n<sup>d</sup> log n)</td></tr>
        <tr><td>a &gt; b<sup>d</sup></td><td>递增：叶子占主导</td><td>Θ(n<sup>log_b a</sup>)</td></tr></table>
      <p>图中画出了 n = ${M.MASTER_N} 时每一层的工作量，每个递推式按各自的比例绘制：${R.map(r => `${r.src} does ${r.levels.join(', ')}`).join('; ')}。</p>
      <p>二分查找 T(n) = T(n/2) + 1 有 a = 1 = 2⁰：Θ(log n)。Karatsuba 乘法 T(n) = 3T(n/2) + n 有 3 &gt; 2：Θ(n<sup>log₂ 3</sup>) ≈ Θ(n<sup>1.585</sup>)。</p>
      <p>这个定理要求子问题规模相等。T(n) = T(n − 1) + n（插入排序的最坏情形）是靠减法而不是除法来缩小规模的：把它展开得 n + (n − 1) + … + 1 = Θ(n²)。</p>`,
    cam: cam([ST.master, 0.3, 0], 40), lit: 'msEven', look: { p: 6 }, scene: 'master',
    fig: "每层的工作量，三个递推式",
  },
  {
    kicker: '1.7', title: "摊还分析", sub: "一个操作序列上的平均代价",
    body: `
      <p class="lede">有些操作通常很便宜，偶尔很昂贵。<b>摊还分析</b>给出任意 n 次操作序列的总代价的上界，再除以 n。与平均情形不同，它对输入不做任何假设：它是对整个序列的最坏情形保证。</p>
      ${pre(M.APPEND)}
      <p><b>动态数组</b>（Python 的 list、Java 的 ArrayList）把元素放在一块固定大小的内存里。当这块内存满了，append 会分配一块<b>两倍</b>大的新内存，并把所有元素复制过去。那一次 append 的代价是 Θ(n)。</p>
      <p>图中从容量 1 开始，把 1 到 ${M.AM_N} 依次追加进去。扩容共复制 ${M.AM.steps.filter(s => s.copy).map(s => s.copy).join(' + ')} = ${M.AM.copies} 个元素；加上 ${M.AM_N} 次写入，总代价是 ${M.AM.cost}，平均每次追加约 ${(M.AM.cost / M.AM_N).toFixed(1)}。</p>
      <p><b>聚合法：</b>n 次追加中，复制的元素数是 1 + 2 + 4 + … + 2ᵏ（其中 2ᵏ &lt; n），总和小于 2n。再加上 n 次写入，总代价不到 3n，所以每次追加是 <b>摊还 O(1)</b>。</p>
      <p>如果每次只增加一个常数（比如每次多 10 个位置），n 次追加会复制约 n²/20 个元素：摊还 Θ(n)。正是翻倍，才使它成为常数。</p>`,
    cam: cam([ST.amort + 0.9, -2.4, 0], 44), lit: 'amArr', look: { p: 7 }, scene: 'amort',
    fig: "一个随填充而翻倍的动态数组",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cLin: { text: "线性查找从头开始检查每个元素，直到找到目标：最多 n 次比较。", facts: () => [["比较次数：" + M.COVER_T, M.COVER_LIN.cmp], ["最坏情况", `${M.COVER_A.length}`]] },
  cBin: { text: "二分查找需要有序列表。每次与中间元素比较，都能排除剩余部分的一半（已涂暗）。", facts: () => [["比较次数：" + M.COVER_T, M.COVER_BIN.cmp], ["探查过的中间元素", M.COVER_BIN.mids.join(', ')], ["最坏情况", M.worstBinary(M.COVER_A.length)]] },
  ctList: { text: "列表：i（红）选出一对中的第一个元素，j（蓝）选出之后的每一个。", facts: nowFacts('count') },
  ctPairs: { text: "每数一对就用一块纸片。第 i 行是 j > i 的各对 (i, j)：一个三角形，是 n × n 的一半。", facts: () => [['n', M.PAIRS_N], ['pairs', M.PAIRS_COUNT], ['n²/2', M.PAIRS_N ** 2 / 2]] },
  gBoard: { text: "五种增长率的步数与输入规模的关系。常数因子会把曲线上移或下移；但对大的 n，它们永远不会改变哪条曲线更大。", facts: s => { const n = M.growthN(s); return M.GROWTH.map(G => [G.name, (+G.f(n).toFixed(1)).toLocaleString('en-US')]); } },
  gN: { text: "当前的输入规模，以及每个函数在该处的值。", facts: s => [['n', M.growthN(s).toFixed(1)]] },
  bF: { text: `f(n) = ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c}：Θ(n²)。`, facts: s => { const n = M.bigN(s); return [['n', n.toFixed(1)], ['f(n)', M.bigF(n).toFixed(0)]]; } },
  bHi: { text: `c·g(n)，其中 c = ${M.BIG.hi}，g(n) = n²。从 n₀ = ${M.BIG_N0} 起它一直在 f 之上，这正是 O(n²) 所要求的。`, facts: () => [[`f(${M.BIG_N0 - 1})`, M.bigF(M.BIG_N0 - 1)], [`${M.BIG.hi}·${M.BIG_N0 - 1}²`, M.BIG.hi * (M.BIG_N0 - 1) ** 2], [`f(${M.BIG_N0})`, M.bigF(M.BIG_N0)], [`${M.BIG.hi}·${M.BIG_N0}²`, M.BIG.hi * M.BIG_N0 ** 2]] },
  bLo: { text: `c·g(n)，其中 c = ${M.BIG.lo}：对每个 n ≥ 1 都在 f 之下，所以 f 是 Ω(n²)。两者合起来：Θ(n²)。`, facts: () => [['c', M.BIG.lo], ['n₀', 1]] },
  bN0: { text: "n₀：这个界只需要从这里往后成立。小的输入不算数。", facts: () => [['n₀', M.BIG_N0]] },
  csList: { text: "对六个值做线性查找。比较多少次取决于目标在哪里，而不只取决于 n。", facts: nowFacts('cases') },
  csT: { text: "三个目标：第一个元素（最好情形）、最后一个，以及一个不存在的（二者都是最坏情形）。", facts: () => M.CASES.map(c => [`${c.t}`, c.cmp > 1 ? `${c.cmp} comparisons` : "1 次比较"]) },
  rcTree: { text: "n = 8 时归并排序的每一次调用，标有它的输入规模。每一层的工作量合计都是 n；共有 log₂ n + 1 层。", facts: () => [['levels', M.REC_LEVELS], ["每层的工作量", M.REC_N], ['total', M.REC_TOTAL]] },
  msLeaf: { text: `${R[0].src}：每一层的工作量是上一层的两倍，所以叶子上的 ${MAX(R[0])} 超过了其余部分。`, facts: () => [["每层", R[0].levels.join(', ')], ['total', R[0].total], ['solution', R[0].ans]] },
  msEven: { text: `${R[1].src}：每一层的工作量都相同，为 n，共 log n + 1 层。`, facts: () => [["每层", R[1].levels.join(', ')], ['total', R[1].total], ['solution', R[1].ans]] },
  msRoot: { text: `${R[2].src}：每一层的工作量是上一层的一半，所以根上的 n² 占主导。`, facts: () => [["每层", R[2].levels.join(', ')], ['total', R[2].total], ['solution', R[2].ans]] },
  amArr: { text: "动态数组：满了就翻倍并复制。偶尔一次昂贵的追加，由许多次便宜的追加来分担。", facts: nowFacts('amort') },
};
function MAX(r) { return Math.max(...r.levels); }
