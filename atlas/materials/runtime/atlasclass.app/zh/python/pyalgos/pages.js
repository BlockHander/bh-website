// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 30, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const [linHit, linMiss] = outLines(T.linear)[0].split(' ');
const fmt = n => n.toLocaleString('en-US');
const G = M.GROW, big = G.at(-1);
const [pc, pf] = outLines(T.pairs)[0].split(' ');
const sel = M.SORTS.selection, ins = M.SORTS.insertion, mer = M.SORTS.merge;
const list = xs => `[${xs.join(', ')}]`;
const bs = outLines(T.bisect)[0].split(' ');

export const PAGES = [
  {
    kicker: "第 7 章", title: "查找、排序与效率", sub: "程序要做多少工作",
    body: `
      <p class="lede"><b>算法</b>是解决一个问题的分步方法。同一个问题有许多算法，有些做的工作比另一些少得多。最简单的查找是逐项检查：<b>线性查找</b>。</p>
      ${pre(T.linear.code)}
      ${outPre(T.linear)}
      <p>第一次调用检查了三项后在索引 ${linHit} 处找到 9；第二次调用检查了每一项，没有找到 5，返回 ${linMiss}。对于有 <i>n</i> 项的列表，线性查找最多要检查 <i>n</i> 次：列表长度翻倍，最坏情况也翻倍。</p>
      ${pre(T.unsorted.code)}
      ${outPre(T.unsorted)}
      <p><code>in</code> 和 <code>index</code> 会替你做线性查找。本章要问的是：工作量如何随 <i>n</i> 增长，以及怎样做得更少。</p>`,
    cam: cam('linear', -0.4), lit: 'linearF', look: {}, scene: 'linear',
    fig: "逐项检查",
  },
  {
    kicker: '7.1', title: "二分查找", sub: "对有序列表折半",
    body: `
      <p class="lede">如果列表是<b>有序的</b>，查找时可以看中间那一项，一次就排除一半的列表。不断重复这一步就是<b>二分查找</b>。</p>
      ${pre(T.binary.code)}
      ${outPre(T.binary)}
      <p><code>lo</code> 和 <code>hi</code> 标出仍在考虑范围内的部分。中间那一项 ${code(`nums[${M.PROBES[0].mid}]`)} 是 ${M.PROBES[0].v}，小于 ${M.TARGET}，所以 ${M.TARGET} 只可能在它的右边：<code>lo</code> 移到它之后。下一次探查 ${M.PROBES[1].v} 仍然太小。第三次在索引 ${M.FOUND} 处找到 ${M.TARGET}：在 ${M.NUMS.length} 项中找 ${M.PROBES.length} 次探查。</p>
      <p>每次探查都把范围减半，所以 <i>n</i> 项最多需要约 log₂ <i>n</i> 次探查：${fmt(G[1].n)} 项需要 ${G[1].bin} 次，一百万项需要 ${big.bin} 次，而线性查找可能要检查一百万次。代价是必须保持列表有序。</p>
      ${pre(T.bisect.code)}
      ${outPre(T.bisect)}
      <p>Python 的 <code>bisect</code> 模块会替你完成：<code>bisect_left</code> 给出一个值所在的位置，或它应该插入的位置（13 对应 ${bs[1]}）。</p>`,
    cam: cam('binary', -0.3, 0.4, 31), lit: 'sorted', look: {}, scene: 'binary',
    fig: "每次探查排除一半",
  },
  {
    kicker: '7.2', title: "选择排序", sub: "找出最小的，放到下一个位置",
    body: `
      <p class="lede"><b>选择排序</b>找出最小的项，把它换到最前面，然后把其余项中最小的换到第二位，依此类推。</p>
      ${pre(T.selection.code)}
      ${outPre(T.selection)}
      <p>图中把每个值画成一根柱条。第 1 趟之后，最小的 ${sel[1].xs[0]} 在最前面；每趟之后，又有一根柱条（蓝色）到了最终位置，刚移动过的柱条为红色。第 2 趟没有移动任何东西，因为 ${sel[2].xs[1]} 本来就在第二位。</p>
      <p>第 1 趟比较 ${sel[0].xs.length - 1} 对，第 2 趟少一对，依此类推：无论顺序如何，总共比较 <i>n</i>(<i>n</i> − 1)/2 次。对于 ${sel[0].xs.length} 项，是 ${sel[0].xs.length * (sel[0].xs.length - 1) / 2} 次；对于 1,000 项，是 ${fmt(G[2].pairs)} 次。工作量随 <i>n</i>² 增长。</p>`,
    cam: cam('selection', -0.3, 0.4, 31), lit: 'selectionBars', look: {}, scene: 'selection',
    fig: "每趟找出其余项中最小的",
  },
  {
    kicker: '7.3', title: "插入排序", sub: "把每一项滑到它的位置",
    body: `
      <p class="lede"><b>插入排序</b>让列表的前部始终有序。每一趟取下一项，把它向左滑过比它大的项，放到它们之间合适的位置。</p>
      ${pre(T.insertion.code)}
      ${outPre(T.insertion)}
      <p>第 <i>k</i> 趟之后，前 <i>k</i> + 1 项（蓝色）彼此之间是有序的，不过后面的项仍可能插到它们中间：第 3 趟把 1 一直滑到最前面。第 2 趟没有移动任何东西，因为 8 已经比它前面的所有项都大。</p>
      <p>对于几乎有序的列表，每一项只需滑动一点点，所以插入排序很快，接近 <i>n</i> 步。对于逆序的列表，每一项都要一路滑到底：约 <i>n</i>²/2 步，与选择排序相当。</p>`,
    cam: cam('insertion', -0.3, 0.4, 31), lit: 'insertionBars', look: {}, scene: 'insertion',
    fig: "每一项都滑到了位置上",
  },
  {
    kicker: '7.4', title: "归并排序", sub: "分解、排序、合并",
    body: `
      <p class="lede"><b>归并排序</b>是递归的（第 3.6 页）：把列表分成两半，各自排序，然后不断取出两个前端中较小的一项，把两个有序的半边<b>合并</b>起来。</p>
      ${pre(T.merge.code)}
      ${outPre(T.merge)}
      <p>少于 2 项的部分本来就是有序的：这就是基本情形。图中随着各次调用返回，依次显示每次合并：先是两两合并（<code>xs[0:2]</code>、<code>xs[2:4]</code>），然后是左半边 <code>xs[0:4]</code>，再是右半边，最后是整个列表。刚合并好的部分为蓝色。</p>
      <p>把 ${mer[0].xs.length} 项不断折半，经过 log₂ ${mer[0].xs.length} = 3 层就到了单个元素，而每一层的合并加起来会涉及全部 <i>n</i> 项。所以归并排序约需 <i>n</i> log₂ <i>n</i> 步：一百万项约需 20 百万步，而选择排序约需半万亿步。</p>`,
    cam: cam('merge', -0.3, 0.3, 31), lit: 'mergeBars', look: {}, scene: 'merge',
    fig: "合并好的有序两半",
  },
  {
    kicker: '7.5', title: "Big-O", sub: "工作量如何随 n 增长",
    body: `
      <p class="lede"><b>Big-O 记号</b>描述算法的步数如何随输入增大而增长，忽略常数因子：线性查找是 O(<i>n</i>)，二分查找是 O(log <i>n</i>)，选择排序是 O(<i>n</i>²)，归并排序是 O(<i>n</i> log <i>n</i>)。</p>
      ${pre(T.steps.code)}
      ${outPre(T.steps)}
      ${tbl(['n', "线性查找", "二分查找", "n(n − 1)/2"], G.map(g => [fmt(g.n), fmt(g.lin), g.bin, fmt(g.pairs)]))}
      <p>图中画的是较小 <i>n</i> 时的曲线：<i>n</i>²（红色）很快就把其他曲线甩在后面。表格说明了它为什么重要：在一百万项时，二分查找需要 ${big.bin} 次探查，而 <i>n</i>² 的排序约需 ${fmt(big.pairs)} 次比较。按每秒十亿个简单步骤计算，那大约是 8 分钟，而 <i>n</i> log <i>n</i> 只要不到一秒。</p>
      <p>Big-O 通常指<b>最坏情况</b>。更快的计算机只是把速度乘上一个常数；更好的算法则改变曲线本身。</p>`,
    cam: cam('grow', 0, 0.2, 30), lit: 'curves', look: {}, scene: 'grow',
    fig: "log n, n, n log n, n²",
  },
  {
    kicker: '7.6', title: "数步数", sub: "从代码读出 Big-O",
    body: `
      <p class="lede">简单代码的 Big-O 可以从它的循环中读出来。对 <i>n</i> 项做一层循环是 O(<i>n</i>)。循环里再套一层循环，且都遍历这些项，就是 O(<i>n</i>²)。</p>
      ${pre(T.pairs.code)}
      ${outPre(T.pairs)}
      <p>这段代码数的是 <i>n</i> 项中的配对数：对每个 <code>i</code>，内层循环遍历它后面的各项。当 <i>n</i> = 4 时，是 3 + 2 + 1 = ${pc}，与 <i>n</i>(<i>n</i> − 1)/2 = ${pf} 吻合。像简单的查重那样比较每一对，就是 O(<i>n</i>²)。</p>
      <p>留意隐藏的循环：<code>x in a_list</code>、<code>a_list.index(x)</code> 和 <code>a_list.remove(x)</code> 都会遍历列表，所以把其中任何一个放进循环里，就会变成 O(<i>n</i>²)。<code>x in a_set</code> 和字典查找在任何规模下用时都差不多（第 5 章），所以先把列表转成集合往往就能解决问题。</p>`,
    cam: cam('pairs', -0.4), lit: 'pairsF', look: {}, scene: 'pairs',
    fig: "循环里的循环",
  },
  {
    kicker: '7.7', title: "实际中的排序", sub: "sorted、sort 与 key",
    body: `
      <p class="lede">在实际程序中，请使用 Python 自带的排序：<code>sorted(xs)</code> 返回一个新的有序列表，<code>xs.sort()</code> 则原地排序。它是 <b>Timsort</b>，归并排序与插入排序的结合：最坏情况下是 O(<i>n</i> log <i>n</i>)，对已经部分有序的列表则很快。</p>
      ${pre(T.practice.code)}
      ${outPre(T.practice)}
      <p><code>key=len</code> 按每个单词的长度而不是单词本身排序。<code>min</code> 和 <code>max</code> 也接受 key。</p>
      ${pre(T.stable.code)}
      ${outPre(T.stable)}
      <p>Python 的排序是<b>稳定</b>的：key 相等的项保持原来的顺序。“pear”仍排在“kiwi”之前（都是 4 个字母），(“b”, 2) 仍排在 (“a”, 2) 之前。<code>lambda p: p[1]</code> 是一个单行函数，返回每一对的第二项。<code>reverse=True</code> 让最大的排在最前。</p>
      <p>自己动手写排序是理解它们的方法；在实际中，内置的排序更快，而且已经过测试。</p>`,
    cam: cam('practice', -0.4), lit: 'practiceH', look: {}, scene: 'practice',
    fig: "按长度稳定排序",
  },
];

const ba = s => M.binAt(M.U(s, 'binary'));
const sa = (s, k) => { const st = M.SORTS[k], a = M.seqAt(M.U(s, k), st.length); return { a, S: st[a.k] }; };
const sortPlate = (k, text) => ({ text, facts: s => { const { a, S } = sa(s, k); return [['step', a.k === 0 ? 'before' : a.k], ['list', list(S.xs)], ...(S.done ? [['blue', `索引 ${S.done[0]} 到 ${S.done[1] - 1}`]] : [])]; } });
const ga = s => M.growAt(M.U(s, 'grow'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  sorted: { text: `在有序列表中查找 ${M.TARGET}。lo 到 hi 之外的项已被排除（降低）；被探查的 mid 项为红色。`, facts: s => [['lo', ba(s).P.lo], ['mid', `${ba(s).P.mid}（值为 ${ba(s).P.v}）`], ['hi', ba(s).P.hi], ['probe', `${ba(s).i + 1} of ${M.PROBES.length}`]] },
  selectionBars: sortPlate('selection', "列表画成柱条。每一趟把剩余项中最小的换到下一个位置（蓝色：已到最终位置）。"),
  insertionBars: sortPlate('insertion', "列表画成柱条。每一趟把下一项向左滑进已排序的前部（蓝色）中它的位置。"),
  mergeBars: sortPlate('merge', "列表画成柱条。每次合并把两个相邻的有序部分合成一个有序部分（蓝色）。"),
  curves: { text: "log₂ n、n、n log₂ n 和 n² 的步数随 n 的变化。n 较小时它们相差不大；随着 n 增大，n² 逐渐甩开其余。", facts: s => M.CURVES.map(C => [C.name, `n = ${ga(s).n.toFixed(1)} 时的 ${C.f(ga(s).n).toFixed(1)}`]) },
  n: { text: "一个输入规模 n，以及各算法在此规模下需要的步数。", facts: s => M.CURVES.map(C => [C.what, C.f(ga(s).n).toFixed(1)]) },
};
