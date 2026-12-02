// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const f2 = x => x.toFixed(2);
const chains = M.CH_TABLE.map((c, b) => c.length ? `${b}: ${c.join(' → ')}` : '').filter(Boolean).join('; ');
const costTable = `<table class="data"><tr><th>α</th>${M.COST.map(c => `<th>${c.name}</th>`).join('')}</tr>${M.COST_A.map(a => `<tr><td>${a}</td>${M.COST.map(c => `<td>${f2(c.f(a))}</td>`).join('')}</tr>`).join('')}</table>`;
const sumMod = M.ANAGRAMS[0].sum % M.STR_M;

export const PAGES = [
  {
    kicker: "第 3 章", title: "哈希表", sub: "不用搜索就能找到一个键",
    body: `
      <p class="lede"><b>哈希表</b>把键（对映射来说，每个键还带一个值）存放在一个有 <b>m 个桶</b>的数组中。<b>哈希函数</b> h 把键变成桶的下标，所以找一个键就是计算 h(key) 再去一个地方看：插入、查找和删除的时间都是<b>期望 O(1)</b>。</p>
      <p>图中把 ${list(M.CH_KEYS)} 插入 ${M.CH_M} 个桶，h(k) = k mod ${M.CH_M}。不同的键可能落进同一个桶，这叫<b>冲突</b>：${M.CH_KEYS[0]}、${M.CH_TABLE[1][1]} 和 ${M.CH_TABLE[1][2]} 的余数都是 1。这里每个桶保存一条<b>链</b>，也就是它的键组成的链表：${chains}。</p>
      <p>Python 的 dict 和 set，以及 Java 的 HashMap 和 HashSet 都是哈希表。本章讲哈希函数（3.1）、处理冲突的两种方法：链地址法（3.2）和开放寻址法（3.3–3.4）、扩容（3.5）、装载率决定什么（3.6），以及为什么冲突来得比你想的更早（3.7）。</p>`,
    cam: cam([ST.cover + 0.2, 0.2, 0], 24), lit: 'hvTable', look: { p: 0 }, scene: 'cover',
    fig: "键被哈希进带链的桶",
  },
  {
    kicker: '3.1', title: "哈希函数", sub: "任意的键到桶下标",
    body: `
      <p class="lede"><b>哈希函数</b>把每个键映射到 0 … m − 1 中的一个下标。它必须是<b>确定性的</b>（同一个键总给出同一个下标），并且应当快速，把键<b>均匀地分布</b>在各个桶中。</p>
      <p>对于整数，当 m 是一个不接近 2 的幂的素数时，<b>除法散列</b> h(k) = k mod m 效果很好。如果 m 是 2 的幂，k mod m 只保留 k 的最低几位，那些只在高位上不同的键就都会冲突。</p>
      <p>字符串先要变成一个数。<b>多项式哈希</b>把它的字符看作 31 进制的数位，用 Horner 法则求值：</p>
      ${pre(M.HASH)}
      <p>对 ${C(`"${M.STR}"`)}：h = ${M.SH.steps.map(s => s.h).join(', then ')}，而 ${M.SH.h} mod ${M.STR_M} = ${M.SH.bucket}。Java 的 String.hashCode 用的是同样的基数 31（在会溢出回绕的 32 位运算中）。</p>
      <p>如果只把字符编码相加，所有字母相同的变位词就会有相同的哈希值：${M.ANAGRAMS.map(a => C(`"${a.s}"`)).join(', ')} 的和都是 ${M.ANAGRAMS[0].sum}，桶 ${sumMod}。多项式给每个位置不同的权重；它把 ${C('"cab"')} 送进桶 ${M.ANAGRAMS[0].bucket}，把 ${C('"abc"')} 和 ${C('"bca"')} 送进 ${M.ANAGRAMS[1].bucket}。这两个仍然冲突：可能的键比桶多，有些冲突是不可避免的。</p>
      <p><b>密码学</b>哈希函数（SHA-256）还要求更高：故意去找冲突在计算上不可行。哈希表不需要这一点，因此用更快的函数。</p>`,
    cam: cam([ST.string + 0.4, -1.4, 0], 31), lit: 'shH', look: { p: 1 }, scene: 'string',
    fig: "一次一个字符地哈希一个字符串",
  },
  {
    kicker: '3.2', title: "链地址法", sub: "每个桶是一个列表",
    body: `
      <p class="lede">在<b>链地址法</b>中，桶 i 保存所有满足 h(key) = i 的键的列表。插入就是加到这个列表里；查找和删除则要沿着它走。</p>
      ${pre(M.SEARCH)}
      <p>查找 ${M.CH_PROBES[0].k} 哈希到桶 ${M.CH_PROBES[0].bucket}，并比较了 ${M.CH_PROBES[0].probes} 个键。查找不存在的 ${M.CH_PROBES[1].k} 同样落在桶 ${M.CH_PROBES[1].bucket}，必须走完整条链，${M.CH_PROBES[1].probes} 个键，才能确定。</p>
      <p><b>装载因子</b>是 <b>α = n/m</b>，即每个桶的键数：这里是 ${M.CH_KEYS.length}/${M.CH_M} = ${f2(M.CH_KEYS.length / M.CH_M)}。如果哈希函数把键均匀且独立地分布开，链的平均长度就是 α，所以一次失败的查找代价为 Θ(1 + α)，一次成功的查找约比较 1 + α/2 次。只要使 α 有常数上界，每个操作都是<b>期望 O(1)</b>。</p>
      <p>最坏情形仍是 Θ(n)：如果所有键都哈希到同一个桶，这张表就成了一个链表。链地址法能容忍 α 大于 1，只是按比例变慢。</p>`,
    cam: cam([ST.chain - 0.2, -0.8, 0], 31), lit: 'chTable', look: { p: 2 }, scene: 'chain',
    fig: "在链中查找：先命中，再未命中",
  },
  {
    kicker: '3.3', title: "开放寻址法", sub: "线性探测与聚集",
    body: `
      <p class="lede">在<b>开放寻址法</b>中，每个键都存放在数组本身里，每个槽一个。发生冲突时，键按固定的序列<b>探测</b>其他槽，直到找到空槽。查找沿着同样的序列走，在找到键或遇到空槽时停止。</p>
      ${pre(M.PROBE)}
      <p><b>线性探测</b>依次试 h(k)、h(k) + 1、h(k) + 2、…（模 m）。用 h(k) = k mod ${M.LP_M} 插入 ${list(M.LP_KEYS)}：${M.LP.probes.map(p => `${p.k} → 槽 ${p.at}${p.probes > 1 ? `（探测 ${p.probes} 次）` : ''}`).join(', ')}。</p>
      <p>这些键形成了一段连续不断的区间：42、12 和 32 都哈希到槽 2，并扩散到槽 3 和 4，然后 15 和 25 哈希到 5，这段区间一直长到槽 ${M.LP_CLUSTER[1]}。现在任何哈希到 ${M.LP_CLUSTER[0]} 到 ${M.LP_CLUSTER[1]} 之间的新键，都会探测到槽 ${M.LP_CLUSTER[1] + 1}：最多 ${M.LP_CLUSTER[1] - M.LP_CLUSTER[0] + 2} 次探测。像这样被占满的区间叫<b>初级聚集</b>，它越长就越容易被命中，所以它们会不断增长并合并，而长区间意味着长的探测序列。</p>
      <p><b>二次探测</b>（h + 1²、h + 2²、…）和<b>双重哈希</b>（h₁(k) + i·h₂(k)）改为跳着探测，可以打散聚集。尽管如此，线性探测仍然很流行：相邻的槽对缓存友好，在 α 保持较低时非常快。开放寻址法要求 α &lt; 1：表中的键不能比槽多。</p>`,
    cam: cam([ST.probe, -0.6, 0], 27), lit: 'lpTable', look: { p: 3 }, scene: 'probe',
    fig: "线性探测形成一个聚集",
  },
  {
    kicker: '3.4', title: "用墓碑删除", sub: "空槽使查找停止",
    body: `
      <p class="lede">从开放寻址表中删除，不能简单地把槽清空，因为空槽正是告诉查找该停止的标志。</p>
      <p>在 3.3 的表中，${M.DEL_FIND} 在探测了 ${M.WITH_TOMB.seen.slice(0, -1).join(' and ')} 之后被放在槽 ${M.WITH_TOMB.at}。如果通过清空它的槽来删除 ${M.DEL_KEY}（槽 ${M.LP.T.indexOf(M.DEL_KEY)}），那么查找 ${M.DEL_FIND} 时会检查槽 ${M.WITHOUT.seen[0]}，发现槽 ${M.LP.T.indexOf(M.DEL_KEY)} 是空的，就错误地报告 ${M.DEL_FIND} 不存在。</p>
      <p>正确的做法是让这个槽变成<b>墓碑</b>，一个表示“已删除”的标记。查找把它当作被占用，继续探测（探测 ${M.WITH_TOMB.probes} 次后找到 ${M.DEL_FIND}）；插入则可以重用它。</p>
      <p>墓碑会不断积累并使查找变长，所以表把它们计入装载量，并在重建时（3.5）一并清除。线性探测还允许不用墓碑来删除：把同一聚集中后面的键移回空隙；而链地址法则没有这个问题，因为从链中删除就是普通的链表删除。</p>`,
    cam: cam([ST.tomb - 0.3, -0.2, 0], 31), lit: 'tbTable', look: { p: 4 }, scene: 'tomb',
    fig: "墓碑使探测路径保持完整",
  },
  {
    kicker: '3.5', title: "扩容", sub: "通过增大 m 使 α 保持有界",
    body: `
      <p class="lede">只有 α 保持在某个常数之下时，期望 O(1) 的代价才成立。随着键的加入，表要<b>扩容</b>：分配大约两倍的桶，并<b>重新哈希</b>每个键，因为 h(k) 取决于 m。</p>
      <p>图中把 ${list(M.RS_KEYS)} 插入 ${M.RS_M} 个桶，并在 α 将超过 ${M.RS_MAX} 之前扩容。第四个键会使 α = 4/${M.RS_M} = 1，所以表先翻倍到 ${M.RS.m}，旧的键随之移动：${M.RS_KEYS.slice(0, 3).map(k => `${k} 从桶 ${k % M.RS_M} 移到 ${k % M.RS.m}`).join(', ')}。</p>
      <p>一次扩容的代价是 Θ(n)，但翻倍使它很少发生，而且与动态数组（1.7）相同的论证给出每次插入<b>摊还 O(1)</b>。Java 的 HashMap 在 α 超过 0.75 时翻倍；CPython 的 dict 在三分之二满时扩容。当许多键被删除时，表也可以缩小。</p>
      <p>由于键会移动，哈希表没有有意义的顺序：遍历它时，访问键的顺序取决于它们的桶碰巧落在哪里。（Python 的 dict 用一个单独的数组来保持插入顺序。）</p>`,
    cam: cam([ST.resize - 0.1, 0, 0], 28), lit: 'rsNew', look: { p: 5 }, scene: 'resize',
    fig: "翻倍与重新哈希",
  },
  {
    kicker: '3.6', title: "满到什么程度就太满", sub: "期望探测次数与 α 的关系",
    body: `
      <p class="lede">一次操作的期望代价取决于装载因子 α，而不是 n。假设哈希函数是均匀的，期望探测次数为：</p>
      <table class="data"><tr><th></th><th>成功的查找</th><th>失败的查找、插入</th></tr>
        <tr><td>链地址法</td><td>1 + α/2</td><td>1 + α</td></tr>
        <tr><td>线性探测</td><td>½(1 + 1/(1 − α))</td><td>½(1 + 1/(1 − α)²)</td></tr></table>
      <p>（线性探测的公式出自 Knuth，1963 年。）几种装载下的值：</p>
      ${costTable}
      <p>链地址法的退化平缓而且是线性的。线性探测在低装载时非常好，而当 α 接近 1 时就会崩溃：在 α = ${M.COST_A[2]} 时，一次未命中平均要探测 ${f2(M.COST[2].f(M.COST_A[2]))} 次。这就是为什么开放寻址表在比链地址表更低的 α 时就扩容。</p>`,
    cam: cam([ST.cost + 0.4, 0.2, 0], 27), lit: 'cbBoard', look: { p: 6 }, scene: 'cost',
    fig: "探测次数与装载因子的关系",
  },
  {
    kicker: '3.7', title: "冲突来得很早", sub: "生日问题",
    body: `
      <p class="lede">要有多少个键才会有两个冲突？把 n 个键均匀地哈希进 m 个桶，它们全部落进不同桶的概率是</p>
      <p class="eq">P(no collision) = (m/m) · ((m − 1)/m) · … · ((m − n + 1)/m)</p>
      <p>当 m = ${M.BDAY_M}（一年中的生日）时，在 n = ${M.BDAY_HALF} 时，发生冲突的可能性就超过一半：${(100 * (1 - M.pNoCollision(M.BDAY_HALF))).toFixed(1)}%。在 n = 50 时是 ${(100 * (1 - M.pNoCollision(50))).toFixed(1)}%。平均而言，第一次冲突大约出现在 √(πm/2) 个键之后：m = ${M.BDAY_M} 时是 ${M.meanFirst(M.BDAY_M).toFixed(1)}。</p>
      <p>所以冲突并不说明哈希函数不好；有 √m 个键时，冲突就是预料之中的。表必须从一开始就用链地址法或探测来处理它们。</p>
      <p>哈希表是<b>集合</b>（x 在不在里面？）和<b>映射</b>（存在键 x 下的值）的默认实现：统计词频、缓存结果、去除重复、按 ID 查找记录。它们不能廉价完成的，是任何与<b>顺序</b>有关的事：最小的键、x 之后的下一个键、某个范围内的所有键。这是第 4 章中搜索树的工作。</p>`,
    cam: cam([ST.bday + 0.4, 0.2, 0], 22), lit: 'bdBoard', look: { p: 7 }, scene: 'bday',
    fig: "生日问题",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  hvTable: { text: `${M.CH_M} 个桶。键放进桶 k mod ${M.CH_M}；冲突的键共享这个桶的链。`, facts: nowFacts('cover') },
  shChars: { text: "字符串中的字符，每个都换成它的编码。", facts: nowFacts('string') },
  shH: { text: "滚动的哈希值：乘以 31，加上下一个编码。最后，用 mod m 选出桶。", facts: () => [['h', M.SH.h], ['bucket', M.SH.bucket]] },
  shTable: { text: `${M.STR_M} 个桶，桶数是素数。`, facts: () => [['m', M.STR_M]] },
  chTable: { text: "带链的桶。查找先算出桶，然后只沿着那一条链走。", facts: nowFacts('chain') },
  chQ: { text: "正在查找的键。", facts: () => M.CH_PROBES.map(q => [`${q.k}`, q.found ? `探测 ${q.probes} 次后找到` : `探测 ${q.probes} 次后确定不存在`]) },
  lpTable: { text: `${M.LP_M} 个槽中的线性探测：发现自己的槽被占了的键，就试下一个。`, facts: nowFacts('probe') },
  tbTable: { text: "被删除的键的槽里放着墓碑，所以路径经过它的查找会继续往下走。", facts: nowFacts('tomb') },
  tbQ: { text: `${M.DEL_FIND}：起始槽 ${M.DEL_FIND % M.LP_M}，存放在 ${M.WITH_TOMB.at}。`, facts: () => [["有墓碑", `找到，探测 ${M.WITH_TOMB.probes} 次`], ["槽被清空", `探测 ${M.WITHOUT.seen.length} 次后被错误地判为不存在`]] },
  rsOld: { text: `m = ${M.RS_M} 时的表。再多一个键就会使 α 超过 ${M.RS_MAX}。`, facts: () => [['m', M.RS_M], ["最大 α", M.RS_MAX]] },
  rsNew: { text: `m = ${M.RS.m} 时的表：每个键都用新的 m 重新哈希。`, facts: nowFacts('resize') },
  cbBoard: { text: "每次查找的期望探测次数，作为 α 的函数。蓝色：链地址法。红色：线性探测。粗线：失败的查找；细线：成功的查找。", facts: s => { const a = M.costAlpha(s); return [['α', f2(a)], ...M.COST.map(C => [C.name, f2(C.f(a))])]; } },
  cbA: { text: "装载因子：每个槽的键数。", facts: s => [['α', f2(M.costAlpha(s))]] },
  bdBoard: { text: `${M.BDAY_M} 个桶中的 n 个键里至少有一次冲突的概率。它在 n = ${M.BDAY_HALF} 时超过一半。`, facts: () => [[`n = ${M.BDAY_HALF}`, (1 - M.pNoCollision(M.BDAY_HALF)).toFixed(3)], ["n = 50", (1 - M.pNoCollision(50)).toFixed(3)]] },
  bdN: { text: "到目前为止已哈希的键数。", facts: s => { const n = Math.round(M.bdayN(s)); return [['n', n], ['P(collision)', (1 - M.pNoCollision(n)).toFixed(3)]]; } },
};
