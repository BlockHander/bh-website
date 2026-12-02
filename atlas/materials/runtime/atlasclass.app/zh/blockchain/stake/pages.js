// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, bound and duration comes from model.js (the proposers are drawn there for real).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const pc = (v, d = 1) => `${(100 * v).toFixed(d)}%`;
const at = (s, k) => M.T(s, k);

export const PAGES = [
  {
    kicker: "第 5 章", title: "权益证明", sub: "用押金换来的共识",
    body: `
      <p class="lede">工作量证明让投票消耗电力。<b>权益证明</b>让投票消耗被锁定且可以被没收的钱:验证者存入币(它的<b>权益</b>),并按权益的比例被选中提出区块。</p>
      <p>图中为 ${M.SLOTS} 个时隙中的每一个抽取一个出块者,方法是用共享的随机种子对时隙编号做哈希,看结果落在谁的权益区间内。验证者 6 持有已质押的 ${M.TOTAL} ETH 中的 ${M.STAKES[5]}(${pc(M.STAKES[5] / M.TOTAL, 2)}),所以它的公平份额是 ${(M.SLOTS * M.STAKES[5] / M.TOTAL).toFixed(0)} 个时隙;实际被抽中 ${M.COUNTS[5]} 次。</p>
      <p>每个节点都可以重复这个抽取,所以所有人对谁提出下一个区块意见一致。以太坊在每个周期(epoch)混入新的随机性(RANDAO),因此顺序无法提前很久得知。</p>
      <p>选出出块者只是容易的部分。本章其余部分讲的是一组验证者(其中一些可能不诚实)如何就同一条链达成一致:容错(5.1)、法定人数(5.2)、多轮投票(5.3)、以太坊的最终性(5.4)、罚没(5.5)和合并(5.6)。</p>`,
    cam: { target: [ST.select - 3, 3, 0], az: -4, el: 18, dist: 64 }, lit: 'counts', look: {}, scene: 'select',
    fig: "按权益抽取的出块者",
  },
  {
    kicker: '5.1', title: "拜占庭容错", sub: "在一些节点撒谎时达成一致",
    body: `
      <p class="lede">崩溃的节点只是沉默。<b>拜占庭</b>节点则可以做任何事:撒谎、向不同的节点发送不同的值,或者串通。这个名字来自 Lamport、Shostak 和 Pease 1982 年的论文,讲的是当一些将军是叛徒时,将军们仍须就作战计划达成一致。</p>
      <p>他们的结论是:有 <i>f</i> 个拜占庭节点时,只有总节点数至少为</p>
      <div class="eq">${tex(String.raw`n \ge 3f + 1`)}</div>
      <p>才可能达成一致。图中,${M.BFT_N} 个节点可以容忍 ${M.BFT_F} 个说谎者。说谎者向一些节点发送 A,向另一些发送 B,但每个诚实节点都从其他诚实节点那里听到 A,并跟随多数。</p>
      ${tbl(["节点数 n", "可容忍的说谎者 f", 'quorum'], M.NTABLE.slice(0, 3).map(([n, f, q]) => [n, f, q]))}
      <p><b>法定人数</b>(quorum),即采取行动所需的一致投票数,是 2<i>f</i> + 1。权益证明链统计的是权益而不是节点:只要拜占庭权益不到三分之一,就是安全的。</p>`,
    cam: { target: [ST.bft - 2, 1.6, 0], az: -4, el: 40, dist: 50 }, lit: 'traitor', look: {}, scene: 'bft',
    fig: "四个节点中有一个说谎者",
  },
  {
    kicker: '5.2', title: "法定人数会重叠", sub: "为什么三分之二是神奇的数字",
    body: `
      <p class="lede">为什么法定人数是 2<i>f</i> + 1?因为任意两个法定人数必须共有一个诚实节点,所以它们永远不会批准两个相互冲突的区块。</p>
      <p>在 <i>n</i> 个中取大小为 <i>q</i> 的两个法定人数,至少共有 2<i>q</i> − <i>n</i> 个成员。当 <i>n</i> = ${M.QN}、<i>q</i> = ${M.QQ} 时,这是 ${M.minOverlap(M.QN)} = <i>f</i> + 1。其中至多有 <i>f</i> = ${M.QF} 个是拜占庭节点,所以至少有一个诚实验证者两个都签了,而诚实验证者绝不会签两个相互冲突的区块。</p>
      <div class="eq">${tex(String.raw`2(2f+1) - (3f+1) = f + 1`)}</div>
      <p>如果法定人数更小,重叠部分可能全是拜占庭节点,网络的两半就可能各自最终确定不同的区块。这种分裂是<b>安全性</b>的失败。</p>
      <p>代价是<b>活性</b>:如果离线的验证者超过 <i>f</i> 个,就无法形成法定人数,链会停止最终确定,直到他们回来。BFT 系统选择停止,而不是分叉。</p>`,
    cam: { target: [ST.overlap - 1.5, 1, 1], az: -4, el: 52, dist: 56 }, lit: 'both', look: {}, scene: 'overlap',
    fig: "两个法定人数,一处重叠",
  },
  {
    kicker: '5.3', title: "多轮投票", sub: "提议、准备、提交",
    body: `
      <p class="lede">PBFT(Castro 和 Liskov,1999 年)和 Tendermint(2014 年)等经典 BFT 协议通过多轮投票对每个区块达成一致。</p>
      <p><b>领导者</b>提议一个区块。在<b>准备</b>阶段,每个验证者告诉所有其他验证者它看到了这个区块;收到法定人数的匹配消息后,它就知道诚实的验证者看到的是同一个区块。在<b>提交</b>阶段,每个验证者告诉所有其他人它已准备好;收到法定人数的这类消息后,它就提交。该区块随后即为<b>最终</b>:任何分叉都无法撤销它。</p>
      <p>图中统计了 ${M.RN} 个验证者的消息数:${M.PHASES.map(([p, k]) => `${k} to ${p}`).join(', ')},共 ${M.MSGS}。全体对全体的阶段按 <i>n</i><sup>2</sup> 增长:100 个验证者每个区块需要 ${n0(M.msgs(100))} 条消息。</p>
      <p>如果领导者出错或沉默,超时会触发<b>视图变更</b>,换到下一位领导者。工作量证明没有轮次,也没有最终的时刻,只有不断增加的确认数;BFT 的最终性是即时的,但限制了能对每个区块投票的验证者数量。</p>`,
    cam: { target: [ST.rounds, 0.2, 0.4], az: 0, el: 62, dist: 60 }, lit: 'prepare', look: {}, scene: 'rounds',
    fig: "一轮中的消息",
  },
  {
    kicker: '5.4', title: "以太坊的最终性", sub: "时隙、周期与检查点",
    body: `
      <p class="lede">以太坊的验证者太多,不可能全部对每个区块投票。所以它把时间切分,并把投票分散开。</p>
      <p>时间以 <b>时隙</b>(slot)为单位,每个时隙 ${M.SLOT_S} 秒;每个时隙有一个随机选出的出块者。${M.EPOCH_SLOTS} 个时隙构成一个<b>周期</b>(epoch),长 ${M.EPOCH_S} 秒(${M.EPOCH_MIN} 分钟),每个活跃验证者每个周期投一次票。</p>
      <p>每个周期的第一个时隙是一个<b>检查点</b>。当持有三分之二权益的验证者为它投票时,它被<b>证成</b>;当下一个检查点也被证成时,第一个就被<b>最终确定</b>。这大约需要 ${M.FINAL_EPOCHS} 个周期,即 ${M.FINAL_MIN} 分钟。</p>
      <p>在已最终确定的检查点之间,分叉选择规则(LMD GHOST)根据最新的投票选出链的头部,所以每个时隙都有区块产生。这种混合机制称为 Gasper,兼有最长链协议的稳定出块和 BFT 的最终性。</p>`,
    cam: { target: [ST.epochs + 1, 0.4, 0.4], az: 0, el: 54, dist: 70 }, lit: 'checkpoints', look: {}, scene: 'epochs',
    fig: "每个周期 32 个时隙,检查点被最终确定",
  },
  {
    kicker: '5.5', title: "罚没", sub: "可以被没收的权益",
    body: `
      <p class="lede">工作量证明中的拜占庭节点只是浪费电力。在权益证明中,签署了两条相互冲突消息的验证者会被<b>罚没</b>(slashed):它的部分押金被销毁,并且被强制退出。</p>
      <p>有两种违规行为可被罚没:为同一个时隙提议两个不同的区块,以及以与先前投票相矛盾的方式作证(双重投票,或包围另一票的投票)。两者都由验证者自己的签名证明,所以任何人都可以提交证据。</p>
      <p>图中,相互冲突的检查点 A 和 B 各有 ${M.SN} 票中的 ${M.SQ} 票。它们在 ${M.SBOTH.length} 个验证者处重叠,即三分之一,而且其中每一个都两个都签了。这就是<b>可问责的安全性</b>:两个相互冲突的已最终确定检查点,至少需要三分之一的权益以可证明的方式违反规则。</p>
      <p>被罚没的验证者要等待 ${n0(M.SLASH_EPOCHS)} 个周期(约 ${M.SLASH_DAYS.toFixed(0)} 天)才能退出,而且它的罚款随同一时期内被罚没的其他验证者的多少而增长:${M.MULT} × 他们占全部权益的份额。如果三分之一的验证者一起被罚没,他们几乎会失去一切。激活一个验证者需要 ${M.MIN_DEPOSIT} ETH;自 2025 年起,一个验证者最多可持有 ${n0(M.MAX_EFFECTIVE)}。</p>`,
    cam: { target: [ST.slash, 1, 0], az: -4, el: 40, dist: 58 }, lit: 'slashed', look: {}, scene: 'slash',
    fig: "三分之一的权益两者都签了",
  },
  {
    kicker: '5.6', title: "合并(The Merge)", sub: "从工作量证明到权益证明",
    body: `
      <p class="lede">以太坊于 2015 年以工作量证明启动。在 ${M.MERGE},它不停机地切换到了权益证明:切换之后的区块接续同一条链,账户和历史都相同。</p>
      <p>一条权益证明的信标链自 2020 年十二月起就一直在旁边运行。在合并时,旧链的区块不再被挖出,而是改由信标链的验证者提议,每个 ${M.SLOT_S} 秒的时隙一个。</p>
      <p>以太坊基金会估计,这次切换使网络的能耗降低了约 ${M.ENERGY_CUT}%:验证只需要一台普通的计算机,而不是一仓库的挖矿硬件。</p>
      <p>权益证明也有它自己的问题。不再质押的旧密钥被滥用不需要付出任何代价,所以离线数月的节点应当从它信任的较新检查点开始(<b>弱主观性</b>)。而且权益往往集中到大型质押服务中,这引出了验证究竟有多去中心化的疑问。</p>`,
    cam: { target: [ST.merge + 4, 0.8, 0], az: -4, el: 30, dist: 84 }, lit: 'merge', look: {}, scene: 'merge',
    fig: "先是挖出的区块,然后是被验证的时隙",
  },
];

export const PLATES = {
  validators: { text: "验证者:每个都锁定了一笔押金。这里每枚币是 32 ETH。", facts: () => M.STAKES.map((s, i) => [`validator ${i + 1}`, `${s} ETH`]) },
  counts: { text: "每个验证者被抽中出块的时隙数。", facts: s => { const c = M.countTo(M.selectAt(at(s, 'select')).n); return c.map((k, i) => [`validator ${i + 1}`, k]); } },
  fair: { text: "公平份额:时隙数 × 权益 ÷ 总权益。", facts: s => { const n = M.selectAt(at(s, 'select')).n; return M.STAKES.map((sk, i) => [`validator ${i + 1}`, (n * sk / M.TOTAL).toFixed(1)]); } },
  proposer: { text: "这个时隙的出块者:种子和时隙编号的 SHA-256,对总权益取模。", facts: s => { const n = M.selectAt(at(s, 'select')).n; return [['slot', n], ['validator', M.PICKS[n - 1] + 1]]; } },
  honest: { text: "诚实节点向所有人发送相同的值,并跟随它们听到的多数。", facts: () => [['nodes', M.BFT_N], ["可容忍的说谎者", M.BFT_F]] },
  traitor: { text: "一个拜占庭节点:这里它对一些节点说 A,对另一些说 B。", facts: () => [['bound', "n ≥ 3f + 1"]] },
  messages: { text: "每个节点把自己的值发给另外三个。", facts: () => [['messages', M.BFT_N * (M.BFT_N - 1)]] },
  ring: { text: `${M.QN} 个验证者,其中至多 ${M.QF} 个是拜占庭节点。`, facts: () => [['n', M.QN], ['f', M.QF], ['quorum', M.QQ]] },
  quorumA: { text: "一个法定人数签署区块 A。", facts: () => [['size', M.QQ]] },
  quorumB: { text: "一个法定人数签署相互冲突的区块 B。", facts: () => [['size', M.QQ]] },
  both: { text: "同在两个法定人数中的验证者:至少 f + 1 个,所以至少有一个诚实。", facts: () => [['overlap', M.QBOTH.length], ["拜占庭节点至多", M.QF]] },
  lines: { text: "每行一个验证者;时间从左向右流动。验证者 1 在这一轮担任领导者。", facts: () => [['validators', M.RN]] },
  propose: { text: "领导者把它的区块发给所有人。", facts: () => [['messages', M.PHASES[0][1]]] },
  prepare: { text: "每个人告诉每个人它看到了哪个区块。", facts: () => [['messages', M.PHASES[1][1]]] },
  commit: { text: "每个人告诉每个人它已准备好提交。这类消息达到法定人数,区块就成为最终的。", facts: () => [['messages', M.PHASES[2][1]], ["本轮总计", M.MSGS]] },
  slots: { text: `每个时隙 ${M.SLOT_S} 秒,每个周期 ${M.EPOCH_SLOTS} 个。`, facts: s => { const k = Math.floor(M.epochsAt(at(s, 'epochs')).slot); return [['slot', k], ['epoch', Math.floor(k / M.EPOCH_SLOTS) + 1]]; } },
  checkpoints: { text: "检查点:获得三分之二权益时被证成,下一个被证成时被最终确定。", facts: s => { const k = M.epochsAt(at(s, 'epochs')).slot; return Array.from({ length: M.NEP }, (_, e) => [`epoch ${e + 1}`, M.status(e, k)]); } },
  stakers: { text: "权益相等的验证者。", facts: () => [['validators', M.SN], ['two-thirds', M.SQ]] },
  checkA: { text: "检查点 A,获得三分之二的票。", facts: () => [['votes', M.SQ]] },
  checkB: { text: "检查点 B,与 A 冲突,也获得三分之二。", facts: () => [['votes', M.SQ]] },
  slashed: { text: "两者都签了的验证者:可证明不诚实,被罚没。", facts: () => [['slashed', `${M.SBOTH.length} of ${M.SN}`], ["关联惩罚", pc(M.corr(M.SBOTH.length / M.SN), 0)]] },
  powchain: { text: "由工作量证明挖出的区块,即以太坊自 2015 年起的运行方式。", facts: () => [['until', M.MERGE]] },
  poschain: { text: "由验证者提议的区块,每个时隙一个。", facts: () => [['slot', `${M.SLOT_S} s`]] },
  merge: { text: `合并,${M.MERGE}:同一条链,现在由权益来达成一致。`, facts: () => [["节省的能源", `约 ${M.ENERGY_CUT}%`]] },
};
