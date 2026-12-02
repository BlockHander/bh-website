// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const n0 = x => x.toLocaleString('en-US');
const BIG = 1000000, PB = M.power(1, BIG);
const iv = ([s, e]) => `${s}–${e}`;
const lead = (x, d = 1) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(d)} × 10<sup>${e}</sup>`; };

export const PAGES = [
  {
    kicker: "第 7 章", title: "算法设计", sub: "分治、贪心、动态规划",
    body: `
      <p class="lede">前面的章节是一个问题一个问题地介绍算法。其实大多数算法都来自少数几种<b>设计策略</b>，掌握了这些策略，你就能为没人替你解决过的问题设计出算法。</p>
      <p><b>分治</b>把问题拆成规模更小的同类问题（归并排序、二分查找）。<b>贪心</b>算法每次选择当前看起来最好的，并且绝不反悔（Dijkstra、Kruskal）。<b>动态规划</b>把每个更小的子问题只解一次，把答案存进表里，再由它们构造出大问题的答案。</p>
      <p>图中逐行填写一张动态规划表：${M.LX} 和 ${M.LY} 中按顺序都出现的最长字母序列的长度。答案 ${M.LC.str} 是从表中读回来的。</p>
      <p>本章依次讲分治（7.1）、贪心算法及其失效的情形（7.2–7.3）、动态规划（7.4–7.6），最后讲目前没有已知策略能快速求解的问题（7.7）。</p>`,
    cam: cam([ST.cover, -0.1, 0], 30), lit: 'cvTab', look: { p: 0 }, scene: 'cover',
    fig: "一张动态规划表",
  },
  {
    kicker: '7.1', title: "分治", sub: "拆分、求解子问题、合并",
    body: `
      <p class="lede"><b>分治</b>有三步：把问题<b>分解</b>成更小的实例，递归地<b>解决</b>它们，再把答案<b>合并</b>。归并排序（5.2）和二分查找（1.1）是经典的例子。</p>
      <p>用 n 个 x 连乘来计算 x<sup>n</sup>，需要 n − 1 次乘法。但当 n 为偶数时 x<sup>n</sup> = (x<sup>n/2</sup>)²，当 n 为奇数时是 x · (x<sup>(n−1)/2</sup>)²，所以只需一个规模减半的答案，再平方：</p>
      ${pre(M.POWER)}
      <p>图中计算 ${M.PX}<sup>${M.PN}</sup>：调用一路向下到 ${M.PW.calls.map(c => c.n).join(', ')}，然后答案一路返回，每次都平方一次。只需 ${M.PW.mults} 次乘法，而不是 ${M.PN - 1} 次；当 n = ${n0(BIG)} 时，是 ${PB.mults} 次而不是 ${n0(BIG - 1)} 次。</p>
      <p>其代价为 T(n) = T(n/2) + O(1)，由主定理（1.6）解得 <b>Θ(log n)</b>。加密算法（RSA）就是这样把几百位的数求出巨大的幂的。同样的思想还能让乘法比小学竖式更快：<b>Karatsuba</b> 用三次半规模的乘积代替四次，来计算两个 n 位数的乘积，Θ(n<sup>log₂ 3</sup>) ≈ Θ(n<sup>1.585</sup>)；<b>Strassen</b> 则能在 Θ(n<sup>2.807</sup>) 内完成矩阵乘法。</p>`,
    cam: cam([ST.power, -2.4, 0], 33), lit: 'pwVals', look: { p: 1 }, scene: 'power',
    fig: "快速幂",
  },
  {
    kicker: '7.2', title: "贪心算法", sub: "现在的最优选择，永不反悔",
    body: `
      <p class="lede"><b>贪心</b>算法一次做一个选择来构造答案，每次都取当前看起来最好的。它快速而简单，对有些问题还可以证明是最优的。</p>
      <p><b>区间调度：</b>一间会议室，${M.IVS.length} 个会议申请，每个都有开始和结束时间。要安排尽可能多的会议。有效的规则是：<b>选结束最早的会议</b>，去掉所有与它重叠的，然后重复。</p>
      ${pre(M.GREEDY)}
      <p>图中安排了 ${M.SCH.chosen.map(iv).join(', ')}：共 ${M.SCH.chosen.length} 个会议，是最多的。为什么？取任意一个最优安排。它的第一个会议结束得不会比贪心选的更早，所以换成贪心的选择后仍然合法，长度也不变；对每个会议重复这样做即可（这叫<b>交换论证</b>）。</p>
      <p>其他看起来同样合理的规则都是错的。<b>最短优先</b>在 0–5、4–6、5–10 上失败：它选了 4–6，这会同时挡住另外两个，而 0–5 和 5–10 本来可以都选。<b>最早开始优先</b>在某个长会议最先开始时失败。代价主要来自排序：<b>O(n log n)</b>。Dijkstra（6.5）、Kruskal（6.7）和 Huffman 编码也都是贪心算法。</p>`,
    cam: cam([ST.greedy, -2.6, 0], 46), lit: 'grIv', look: { p: 2 }, scene: 'greedy',
    fig: "区间调度，结束最早者优先",
  },
  {
    kicker: '7.3', title: "贪心失效的时候", sub: "找零，以及一张不一样的表",
    body: `
      <p class="lede">用面值为 ${M.COINS.join(', ')} 的硬币，凑出 ${M.AMT} 分，要求硬币数尽量少。贪心取能放得下的最大硬币：${M.GC.join(' + ')}，共 ${M.GC.length} 枚。但 ${M.MC.used.join(' + ')} 只用 ${M.MC.used.length}。第一个选择错了，而贪心从不反悔。</p>
      <p>（对美国硬币 1、5、10 和 25，贪心碰巧是最优的；对这组硬币则不是。）</p>
      <p>解决办法是考虑每一种可能的第一枚硬币。如果硬币 c 在 a 的最优解中，那么其余部分就是 a − c 的最优解，因此</p>
      <p class="eq">best[a] = 1 + min over coins c ≤ a of best[a − c]</p>
      ${pre(M.COIN_DP)}
      <p>图中依次填写 best[0] … best[${M.AMT}] = ${M.MC.best.join(', ')}，每个都由已填好的格子算出（蓝色），然后从 ${M.AMT} 往回走，读出所用的硬币。代价：<b>O(金额 × 硬币种数)</b>。</p>
      <p>这就是<b>动态规划</b>。它适用于具有<b>最优子结构</b>（最优解由子问题的最优解构成）和<b>重叠子问题</b>（相同的子问题反复出现，所以把它们存起来很划算）的问题。</p>`,
    cam: cam([ST.coins, -1.0, 0], 32), lit: 'coBest', look: { p: 3 }, scene: 'coins',
    fig: "找零：先用贪心，再用表",
  },
  {
    kicker: '7.4', title: "重叠子问题", sub: "记住答案，而不是重新计算",
    body: `
      <p class="lede">斐波那契数 0, 1, 1, 2, 3, 5, 8, … 每一项都是前两项之和。这个定义可以直接写成一个递归函数：</p>
      ${pre(M.FIB)}
      <p>它是正确的，但慢得没法用。图中画出了 fib(${M.FN}) 做的每一次调用：共 ${M.FT.nodes.length} 次调用，其中深色的是在重复已经做过的工作。调用次数是 2F(n + 1) − 1，增长速度约为 1.618<sup>n</sup>：fib(40) = ${n0(M.fibVal(40))} 需要 ${n0(M.naiveCalls(40))} 次调用。</p>
      ${pre(M.FIB_MEMO)}
      <p><b>记忆化</b>在第一次算出每个答案时就把它存起来。这样 fib(${M.FN}) 只需 ${M.FT.memo.size} 次调用（其中 ${M.FT.hits.size} 次直接由缓存给出答案），fib(40) 只需 ${M.memoCalls(40)} 次：从指数级降为 <b>Θ(n)</b>。</p>
      <p>记忆化是<b>自顶向下</b>的：像之前一样递归，但先查表。<b>制表法</b>是<b>自底向上</b>的：从最小的情形开始填表（7.3、7.5），不用递归。两者都让每个子问题只计算一次；这就是动态规划。</p>`,
    cam: cam([ST.fib, 0, 0], 26), lit: 'fbTree', look: { p: 4 }, scene: 'fib',
    fig: "fib(5) 的每一次调用，然后是使用缓存的情形",
  },
  {
    kicker: '7.5', title: "子问题表", sub: "最长公共子序列",
    body: `
      <p class="lede"><b>子序列</b>保留一个字符串中的部分字母，保持顺序，但不必相邻。两个字符串的<b>最长公共子序列</b>（LCS）衡量它们有多相似：它是 diff 工具和 DNA 序列比对的核心。</p>
      <p>设 L[i][j] 为 x 的前 i 个字母与 y 的前 j 个字母的 LCS 长度。如果最后一个字母相同，它们就把前面部分的 LCS 延长一位；如果不同，则其中一个不被使用：</p>
      ${pre(M.LCS)}
      <p>图中为 ${M.LX} 和 ${M.LY} 逐格填写 ${M.LX.length} × ${M.LY.length} 的表。每个格子读取它所依赖的格子（蓝色），这些格子总在它的上方或左侧，所以逐行填写是可行的。L[${M.LX.length}][${M.LY.length}] = ${M.LC.len}。</p>
      <p>从右下角往回走（匹配时沿对角线，否则走向较大的相邻格），就能拼出一个 LCS：<b>${M.LC.str}</b>。如果枚举每个子序列，仅 x 就有 2<sup>${M.LX.length}</sup> 个；而这张表的时间和空间都是 <b>Θ(mn)</b>。</p>`,
    cam: cam([ST.lcs, -3.3, 0], 44), lit: 'lcTab', look: { p: 5 }, scene: 'lcs',
    fig: "填写 LCS 表",
  },
  {
    kicker: '7.6', title: "背包问题", sub: "取还是不取",
    body: `
      <p class="lede">一个背包能装 ${M.CAP} kg。每件物品有重量和价值，而且每件要么整件拿走，要么不拿（<b>0/1 背包</b>）。拿哪些物品价值最大？</p>
      <p>按每千克价值贪心，会拿 ${M.KG.out.join(' and ')}（${M.KG.w} kg，$${M.KG.v}）。最优解是 ${M.KS.take.join(' and ')}：${M.ITEMS.filter(i => M.KS.take.includes(i[0])).reduce((s, i) => s + i[1], 0)} kg，<b>$${M.KS.best}</b>。</p>
      <p>动态规划一件一件物品地决定。K[i][c] 是前 i 件物品在容量 c 下能得到的最大价值：要么不拿第 i 件，即 K[i − 1][c]，要么拿它，即 K[i − 1][c − w] + v。</p>
      ${pre(M.KNAP)}
      <p>图中填写 ${M.ITEMS.length + 1} × ${M.CAP + 1} 的表，然后往回走：如果某格与它上方的格子不同，说明那件物品被拿了。对 n 件物品、容量 W，代价是 <b>Θ(n · W)</b>，而暴力枚举要试 2<sup>n</sup> 个子集。</p>
      <p>Θ(nW) 看起来是多项式，但 W 是一个数，写出来只需约 log₂ W 位：容量为十亿，表就有十亿列宽。这样的算法叫<b>伪多项式</b>算法，而背包问题至今没有已知的真正多项式算法。</p>`,
    cam: cam([ST.knap - 0.8, -2.0, 0], 34), lit: 'ksTab', look: { p: 6 }, scene: 'knap',
    fig: "0/1 背包表",
  },
  {
    kicker: '7.7', title: "P 与 NP", sub: "容易检验，难以求解？",
    body: `
      <p class="lede">本书中的每个算法都在<b>多项式时间</b>内运行，即对某个固定的 k 为 O(n<sup>k</sup>)。有这类算法的问题构成<b>P</b> 类。有些问题则抵挡住了所有的尝试。</p>
      <p><b>3-着色：</b>用三种颜色给图的顶点着色，使任何一条边的两端颜色都不相同。没有人知道快速找到一种着色的方法。试遍所有着色需要 3<sup>n</sup> 种：这 ${M.NV} 个顶点是 ${n0(M.tries(M.NV))} 种，100 个顶点则约 ${lead(M.tries(100))} 种。</p>
      <p>但一个给定的着色很容易<b>检验</b>：把每条边看一遍就行。图中检验了全部 ${M.CE.length} 条边。</p>
      ${pre(M.VERIFY)}
      <p>答案能在多项式时间内检验的问题构成 <b>NP</b> 类。P 中的每个问题都在 NP 中。<b>NP 完全</b>问题是 NP 中最难的：只要其中任何一个有快速算法，就会给出所有问题的快速算法。Stephen Cook 在 1971 年证明了第一个（布尔可满足性），Richard Karp 在 1972 年又证明了另外 21 个，其中包括图着色；背包问题和旅行商问题的判定版本也是 NP 完全的。</p>
      <p><b>P = NP</b> 是否成立，即每个容易检验的问题是否也容易求解，是计算机科学中最大的未解之谜，克雷千禧年大奖为此悬赏 $1,000,000。多数人相信 P ≠ NP。在实践中，处理 NP 完全问题的办法有：在典型输入上很快的指数算法、近似算法或启发式算法。</p>`,
    cam: cam([ST.pnp, -2.4, 0], 28), lit: 'npGraph', look: { p: 7 }, scene: 'pnp',
    fig: "检验一个 3-着色",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvTab: { text: `${M.LX} 和 ${M.LY} 的 LCS 表。蓝色格子是匹配；答案是右下角的格子。`, facts: () => [['length', M.LC.len], ["一个 LCS", M.LC.str]] },
  pwCalls: { text: "每次调用求的是 n 减半（向下取整）后的幂。", facts: () => M.PW.calls.map(c => [`power(${M.PX}, ${c.n})`, n0(c.val)]) },
  pwVals: { text: "返回途中的答案：每次平方，当 n 为奇数时再多乘一次 x。", facts: nowFacts('power') },
  grIv: { text: "时间轴上的会议申请，按结束时间排序。蓝色为已安排；深色与已安排的会议重叠。红线是会议室下次空闲的时刻。", facts: nowFacts('greedy') },
  coBest: { text: "best[a]：凑出 a 所需的最少硬币数。每个格子读取往回退一枚硬币的格子（蓝色）。", facts: () => M.MC.best.map((b, a) => [`best[${a}]`, b]) },
  coGreedy: { text: "贪心找零：每次取能放得下的最大硬币。", facts: () => [['greedy', `${M.GC.join(' + ')}：${M.GC.length} 枚硬币`], ['best', `${M.MC.used.join(' + ')}：${M.MC.used.length} 枚硬币`]] },
  fbTree: { text: "fib(5) 做的每一次调用，每个圆盘标着 k，表示 fib(k)。深色：在树的其他位置已经做过的工作。", facts: () => [['calls', M.FT.nodes.length], ["使用缓存", M.FT.memo.size], ['fib(5)', M.fibVal(M.FN)]] },
  lcTab: { text: "L[i][j]：前 i 个字母（纵向）与前 j 个字母（横向）的 LCS 长度。", facts: nowFacts('lcs') },
  ksTab: { text: "K[i][c]：用前 i 件物品、容量为 c 时的最大价值。", facts: nowFacts('knap') },
  npGraph: { text: "一个给定的 3-着色（红、蓝、深色）。检验它只需每条边看一次。", facts: () => [['vertices', M.NV], ["已检验的边", M.CE.length], ["待试的着色数", n0(M.tries(M.NV))], ["合法的着色数", M.colorings(M.CV, M.CE)]] },
};
