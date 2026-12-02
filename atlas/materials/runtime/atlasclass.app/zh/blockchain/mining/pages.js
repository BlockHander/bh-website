// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, chance and amount comes from model.js (the toy blocks are mined there for real).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const pc = (v, d = 1) => `${(100 * v).toFixed(d)}%`;
const at = (s, k) => M.T(s, k);
const W = M.WINDOWS;

export const PAGES = [
  {
    kicker: "第 4 章", title: "工作量证明", sub: "用计算换来的共识",
    body: `
      <p class="lede">谁能添加下一个区块?如果是“谁请求谁来”,攻击者就可以造出一百万个假节点,压倒所有人的投票(<b>女巫攻击</b>)。比特币转而要求一种无法伪造的东西:<b>计算</b>。</p>
      <p>要产生一个区块,<b>矿工</b>必须找到一个哈希低于<b>目标值</b>的区块头。因为哈希看起来是随机的(并且 SHA-256 是谜题友好的,见 1.6),唯一的办法就是尝试:改变<b>随机数</b>(nonce),做哈希,比较,重复。</p>
      <p>图中每次尝试都落在所有可能哈希组成的长条上的某处。目标值只接受以 ${M.ZEROS} 个为零的十六进制数字开头的哈希,每次尝试的概率是 1/16<sup>${M.ZEROS}</sup> = ${n0(M.EXPECT)}。这个玩具区块在第 ${n0(M.MINED[0].tries)} 次尝试时被找到:</p>
      ${pre([`${M.MINED[0].data}${M.MINED[0].nonce}`, `→ ${M.MINED[0].hash}`], { r: [1] })}
      <p>找到这个 nonce 花了 ${n0(M.MINED[0].tries)} 次哈希;检查它只要一次。这种不对称正是关键:区块产生起来昂贵,验证起来廉价。本章涵盖难度(4.1)、时间(4.2)、难度调整(4.3)、分叉(4.4)、攻击(4.5),以及为这一切买单的奖励(4.6)。</p>`,
    cam: { target: [ST.pow - 4, 1.6, 0], az: -4, el: 22, dist: 90 }, lit: 'target', look: {}, scene: 'pow',
    fig: "尝试落在所有哈希组成的长条上",
  },
  {
    kicker: '4.1', title: "目标值与难度", sub: "一个区块需要多少次尝试",
    body: `
      <p class="lede">如果哈希是从 0 到 2<sup>256</sup> − 1 的随机数,那么一次尝试落在目标值 <i>T</i> 以下的概率约为 <i>T</i>/2<sup>256</sup>。所以一个区块平均需要</p>
      <div class="eq">${tex(String.raw`\text{expected tries} = \frac{2^{256}}{T}`)}</div>
      <p>每多要求一个为零的十六进制数字,<i>T</i> 就除以 16,工作量就乘以 16。图中挖出了 ${M.NBLK} 个要求 ${M.ZEROS} 个零的玩具区块:尝试次数分别是 ${M.MINED.map(m => n0(m.tries)).join(', ')},平均 ${n0(Math.round(M.MEAN_TRIES))},而期望是 ${n0(M.EXPECT)}。每次尝试都是一次新的抛硬币,所以有些区块很快,有些则要花平均值的许多倍。</p>
      <p>比特币在区块头 4 字节的 <b>bits</b> 字段中给出目标值。<b>难度</b> <i>D</i> 把它与允许的最容易的目标值(难度 1,bits 为 0x1d00ffff)比较,后者大约需要 2<sup>32</sup> ≈ ${n0(Math.round(M.D1_TRIES / 1e6) * 1e6)} 次尝试。在难度 <i>D</i> 下,一个区块大约需要 <i>D</i> × 2<sup>32</sup> 次哈希。</p>
      <p>如今的挖矿由只计算双重 SHA-256 的专用芯片(ASIC)完成,并组织成<b>矿池</b>,按每个成员展示的工作量分配奖励。</p>`,
    cam: { target: [ST.tries, 3.8, -1], az: -2, el: 6, dist: 52 }, lit: 'triebars', look: {}, scene: 'tries',
    fig: "挖出的六个玩具区块:每个区块的尝试次数",
  },
  {
    kicker: '4.2', title: "区块时间是随机的", sub: "指数分布的等待",
    body: `
      <p class="lede">每秒数百万次独立的尝试,每次的概率都极小,构成一个<b>泊松过程</b>:区块以某个平均速率随机到来。等待下一个区块的时间服从<b>指数分布</b>。</p>
      <div class="eq">${tex(String.raw`P(\text{wait} > t) = e^{-t/${M.MEAN}}`)}</div>
      <p>均值为 ${M.MEAN} 分钟时,等待超过 30 分钟的概率是 e<sup>−3</sup> ≈ ${pc(M.P30)},所以一天会发生好几次。在上一个区块之后一分钟内出现区块的概率是 1 − e<sup>−0.1</sup> ≈ ${pc(M.P1)}。一半的等待短于 ${M.MEDIAN.toFixed(1)} 分钟(${M.MEAN} ln 2),这就是中位数。</p>
      <p>这个过程没有记忆:如果 20 分钟都没有区块出现,从现在起的期望等待时间仍然是 ${M.MEAN} 分钟。矿工并不“接近”一个区块;每次尝试都是重新开始。</p>
      <p>这种随机性使这场抽奖公平:拥有 5% 算力的矿工大约能找到 5% 的区块,而不需要任何人协调轮到谁。</p>`,
    cam: { target: [ST.expo, 3.4, -1], az: -2, el: 6, dist: 50 }, lit: 'tail', look: {}, scene: 'expo',
    fig: "距下一个区块的分钟数",
  },
  {
    kicker: '4.3', title: "难度调整", sub: "让区块保持十分钟的间隔",
    body: `
      <p class="lede">矿工越多,每秒哈希越多,区块就来得越快。每隔 ${n0(M.WINDOW)} 个区块,每个节点重新计算目标值,使接下来的 ${n0(M.WINDOW)} 个区块应花两周(${n0(M.WINDOW)} × ${M.MEAN} 分钟 = ${n0(M.WINDOW_MIN)} 分钟)。</p>
      <div class="eq">${tex(String.raw`D_\text{new} = D_\text{old} \times \frac{${M.WINDOW_MIN.toLocaleString('en-US').replace(',', '{,}')}\ \text{min}}{\text{actual minutes}}`)}</div>
      <p>实际分钟数就是最近 ${n0(M.WINDOW)} 个区块所花的时间。调整幅度被限制在任一方向 ${M.CLAMP} 倍以内。图中,算力在窗口 3 上升了四分之一:区块每 ${W[2].interval.toFixed(0)} 分钟出现一个。难度调整把难度提高到 ${W[3].d.toFixed(2)},间隔又回到 ${W[3].interval.toFixed(0)}。当算力在窗口 6 降到起始的 ${M.POWER[5]} 时,区块减慢到 ${W[5].interval.toFixed(1)} 分钟,直到下一次调整。</p>
      ${tbl(['window', "算力", 'difficulty', "每个区块的分钟数"], W.map((w, i) => [i + 1, `×${w.h}`, w.d.toFixed(2), w.interval.toFixed(1)]))}
      <p>每个节点都根据链中的时间戳算出同样的新目标值,所以无需任何人宣布。</p>`,
    cam: { target: [ST.retarget, 3.4, -1], az: -2, el: 6, dist: 52 }, lit: 'interval', look: {}, scene: 'retarget',
    fig: "难度追赶算力",
  },
  {
    kicker: '4.4', title: "分叉与最重的链", sub: "两个区块同时出现",
    body: `
      <p class="lede">有时两个矿工在几秒之内于同一高度各找到一个区块。每个区块在网络的一部分中传播,节点们对最新的区块产生分歧:这就是<b>分叉</b>。</p>
      <p>解决它的规则是:跟随<b>累积工作量最大</b>的链(通俗地说,最长的链)。矿工继续在自己先看到的区块上挖矿。当下一个区块在 A 之上被找到时,A 的分支工作量更大,每个节点都会切换过去。</p>
      <p>区块 B 变成<b>过期</b>区块(常被称为孤块)。它的矿工失去奖励,它的交易回到内存池;其中大多数也在 A 中,已经被确认。</p>
      <p>所以最新的区块还不是最终的。在其上每多建一个区块,切换的可能性就更小;一个区块的深度就是它的<b>确认数</b>。</p>
      <p>旧节点仍然接受的规则变更是<b>软分叉</b>(SegWit,2017 年);旧节点拒绝的则是<b>硬分叉</b>,它可能使链分裂。</p>`,
    cam: { target: [ST.fork + 3, 0.6, 0], az: -4, el: 44, dist: 76 }, lit: 'blockB', look: {}, scene: 'fork',
    fig: "由下一个区块解决的分叉",
  },
  {
    kicker: '4.5', title: "确认数与 51% 攻击", sub: "多深才安全?",
    body: `
      <p class="lede">要撤销一笔支付,攻击者必须私下构建一条更长的、不含该支付的链,从该支付之前开始,并超过诚实的链。设攻击者占算力的比例为 <i>q</i>,诚实方为 <i>p</i> = 1 − <i>q</i>,这场竞赛是一次随机游走。</p>
      <p>如果 <i>q</i> &lt; <i>p</i>,从落后 <i>z</i> 个区块开始最终追上的概率是 (<i>q</i>/<i>p</i>)<sup><i>z</i></sup>;比特币白皮书加上了商家等待期间攻击者的进展,得到下面这张 <i>q</i> = 0.1 时的表:</p>
      ${tbl(['z', 'P(attacker catches up)'], M.QTABLE.map(([z, p]) => [z, p.toFixed(7)]))}
      <p>概率随每个确认呈指数下降。要把概率降到 0.1% 以下,商家面对 10% 的算力需要 <i>z</i> = ${M.Z01[0][1]},面对 30% 则需要 <i>z</i> = ${M.Z01[1][1]}。常见的经验法则是 6 个确认,约一小时。</p>
      <p>如果 <i>q</i> ≥ ½,攻击者最终总能追上:这就是 <b>51% 攻击</b>。即便如此,它也只能撤销或审查它自己和他人近期的交易;它无法伪造签名来花别人的币。</p>`,
    cam: { target: [ST.race, 3.8, -1], az: -2, el: 6, dist: 50 }, lit: 'odds', look: {}, scene: 'race',
    fig: "按深度计算的攻击者成功概率",
  },
  {
    kicker: '4.6', title: "奖励与供应量", sub: "为什么有人挖矿",
    body: `
      <p class="lede">每个区块中的第一笔交易,即<b>币基交易</b>(coinbase),没有输入:它向矿工支付<b>区块补贴</b>(新币)加上该区块的全部手续费。</p>
      <p>补贴起初是 50 币,每 ${n0(M.HALVING)} 个区块减半一次,约每 ${M.YEARS_PER_ERA.toFixed(0)} 年一次:变为 ${M.HALVINGS.map(([y, s]) => `${s} in ${y}`).join(', ')}。把每个时期按整数聪相加(每次减半都向下取整),就得到将来会存在的总量:</p>
      ${pre([`${M.supplyStr} coins`], { b: [0] })}
      <p>略低于 21 百万。补贴在 ${M.ERAS.length - 1} 次减半之后降为零,大约在 2140 年;此后矿工只靠手续费获得报酬。</p>
      <p>奖励使诚实挖矿成为最佳策略:掌握大部分算力的矿工,延长链比攻击链赚得更多,因为攻击会损害它自己奖励的价值。新币要再过 100 个区块才能花费,所以最终成为过期区块的那个区块的奖励永远不会被花掉。</p>`,
    cam: { target: [ST.supply - 0.5, 3.6, -1], az: -2, el: 6, dist: 70 }, lit: 'subsidy', look: {}, scene: 'supply',
    fig: "补贴减半,供应量趋于平稳",
  },
];

export const PLATES = {
  miner: { text: "矿工:构建区块头,然后用一个接一个的 nonce 对它做哈希。", facts: s => [['nonce', M.TRIES[M.powAt(at(s, 'pow')).k].nonce]] },
  hashes: { text: "所有可能的哈希,从最小到最大。每次尝试随机落在某处。", facts: s => [["本次尝试", `${M.TRIES[M.powAt(at(s, 'pow')).k].hash.slice(0, 12)}…`]] },
  target: { text: `目标值:只有低于它的哈希才算数。这里是1/${n0(M.EXPECT)} 的尝试。`, facts: () => [["所需的零的个数", M.ZEROS], ["每次尝试的概率", `${n0(M.EXPECT)} 分之 1`]] },
  triebars: { text: "每个玩具区块用了多少个 nonce。每次尝试都是独立的,所以次数差别很大。", facts: () => M.MINED.map((m, i) => [`block ${i + 1}`, n0(m.tries)]) },
  expect: { text: "期望的尝试次数:每要求一个为零的十六进制数字,就是 16。", facts: () => [['expected', n0(M.EXPECT)], ["这里的平均值", n0(Math.round(M.MEAN_TRIES))]] },
  density: { text: `等待下一个区块的指数密度,均值 ${M.MEAN} 分钟。`, facts: () => [['median', `${M.MEDIAN.toFixed(1)} min`]] },
  tail: { text: "阴影面积:等待超过 t 的概率。", facts: s => { const x = M.expoAt(at(s, 'expo')).x; return [['t', `${x.toFixed(0)} min`], ['chance', pc(M.pLonger(x))]]; } },
  interval: { text: "每个 2016 个区块的窗口中每个区块的分钟数。", facts: () => W.map((w, i) => [`window ${i + 1}`, `${w.interval.toFixed(1)} min`]) },
  power: { text: "总算力,相对于第一个窗口。", facts: () => M.POWER.map((h, i) => [`window ${i + 1}`, `×${h}`]) },
  mainchain: { text: "直到分叉处各方一致认可的链。", facts: () => [['height', M.FORK_H]] },
  blockA: { text: "区块 A:得到下一个区块的分支,因此获胜。", facts: () => [['status', "链中"]] },
  blockB: { text: "区块 B:有效,但在工作量较少的分支上。它的交易回到内存池。", facts: () => [['status', 'stale']] },
  next: { text: "下一个区块,建在 A 之上:A 的分支现在累积的工作量更多。", facts: () => [['height', M.FORK_H + 2]] },
  odds: { text: "中本聪公式:占比 q 的攻击者从落后 z 个区块开始最终超过的概率。", facts: s => { const z = Math.round(M.raceAt(at(s, 'race')).z); return M.QS.map(q => [`q = ${q},z = ${z}`, M.catchUp(q, z).toFixed(6)]); } },
  zdot: { text: "商家选定的深度:支付之上有多少个区块。", facts: s => [['z', Math.round(M.raceAt(at(s, 'race')).z)]] },
  subsidy: { text: "每个区块的新币:50,每 210,000 个区块减半。", facts: () => M.ERAS.slice(0, 6).map((e, i) => [`era ${i + 1}`, e.sub / M.SAT]) },
  total: { text: "迄今发行的全部币,按整数聪相加。", facts: () => [['limit', M.supplyStr]] },
};
