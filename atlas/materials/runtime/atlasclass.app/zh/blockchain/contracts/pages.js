// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, fee and balance comes from model.js (the EVM trace and the drain are run there).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const pct = (a, b) => `${((b / a - 1) * 100).toFixed(1)}%`;

export const PAGES = [
  {
    kicker: "第 6 章", title: "智能合约", sub: "运行在链上的程序",
    body: `
      <p class="lede">比特币的脚本只决定谁可以花掉一枚币。以太坊(2015 年)允许任何人部署<b>智能合约</b>:一个拥有自己的地址、余额和存储的程序,由每个节点以完全相同的方式运行。</p>
      <p>合约自己不会做任何事。只有当交易调用它的某个函数时它才运行,它的存储会保留结果供下一次调用使用。下面这个用 Solidity 写的合约统计调用者的次数:</p>
      ${pre(["contract Counter {", "    uint256 public count;", "    function increment() public {", "        count = count + 1;", '    }', '}'], { r: [3] })}
      <p>每个节点都运行每一次调用,并且必须得到相同的新存储,所以合约不能自己读取时钟、抛硬币或获取网页:链外的任何信息都必须由交易带进来。</p>
      <p>本章介绍运行合约的机器(6.1)、为它付费(6.2)、一个经典漏洞(6.3)、代币(6.4),以及两种做到基础链容纳不下的事情的方法(6.5、6.6)。</p>`,
    cam: { target: [ST.counter - 3, 1.6, 0], az: -6, el: 26, dist: 52 }, lit: 'storage', look: {}, scene: 'counter',
    fig: "三次调用 increment()",
  },
  {
    kicker: '6.1', title: "EVM", sub: "一台栈机器,每一步都要付费",
    body: `
      <p class="lede">合约会被编译成<b>以太坊虚拟机</b>(EVM)的字节码:这是一台使用 256 位字的栈机器,类似比特币脚本,但有循环、存储和对其他合约的调用。</p>
      <p>每个操作码从栈中弹出输入,再压入结果。图中运行的程序计算 (2 + 3) × 4:</p>
      ${tbl(['opcode', "之后的栈", "累计 gas"], M.TRACE.map(r => [r.op, r.stack.join(', '), r.gas]))}
      <p>每个操作码都有固定的 <b>gas</b> 成本:${Object.entries(M.GAS).map(([k, v]) => `${k} ${v}`).join(', ')}。写入存储的成本要高得多(数千 gas),因为每个节点都必须永久保存它。</p>
      <p>程序允许有循环,所以可能永远不会停止。gas 解决了这个问题:交易会设定 gas 上限,如果程序耗尽 gas,就会被停止,它的改动被撤销,已用的 gas 仍需支付。</p>`,
    cam: { target: [ST.evm - 1, 2.4, 0], az: -4, el: 14, dist: 50 }, lit: 'stack', look: {}, scene: 'evm',
    fig: "字节码、栈与 gas",
  },
  {
    kicker: '6.2', title: "Gas 费用", sub: "被销毁的基础费用",
    body: `
      <p class="lede">一笔交易的费用等于已用 gas × 每单位 gas 的价格。一笔普通的以太币转账使用 ${n0(M.TRANSFER_GAS)} gas。自伦敦升级(2021 年八月,EIP-1559)以来,价格由两部分组成:</p>
      <div class="eq">${tex(String.raw`\text{fee} = \text{gas} \times (\text{base fee} + \text{tip})`)}</div>
      <p><b>基础费用</b>由协议设定并被<b>销毁</b>,即被销毁而不是付给任何人。<b>小费</b>则付给该区块的出块者。每个区块有一个 gas 目标,是其上限的一半;当区块比目标更满时,下一个区块的基础费用上升,比目标更空时则下降,每次最多变化 12.5%:</p>
      <div class="eq">${tex(String.raw`b_{n+1} = b_n\left(1 + \frac{1}{8}\cdot\frac{\text{used} - \text{target}}{\text{target}}\right)`)}</div>
      <p>图中,四个满块把 ${M.BASE0} gwei 抬高到 ${M.BASES[4].toFixed(2)} gwei(每次 ×1.125);两个空块每次使其下降 12.5%。在 ${n0(M.LIMIT)} gas 的上限下,一个区块最多容纳 ${n0(M.MAX_TRANSFERS)} 笔普通转账,约每秒 ${Math.round(M.MAX_TRANSFERS / M.BLOCK_S)} 笔。</p>`,
    cam: { target: [ST.fee - 2, 3.2, -1], az: -2, el: 6, dist: 50 }, lit: 'basefee', look: {}, scene: 'fee',
    fig: "基础费用随需求而变化",
  },
  {
    kicker: '6.3', title: "重入", sub: "让以太坊分裂的漏洞",
    body: `
      <p class="lede">发送以太币的合约会把控制权交给接收方,而接收方可能是另一个合约,在收款时运行代码。如果发送方还没有更新完自己的状态,这段代码就可以回调进来。</p>
      ${pre(["function withdraw() public {", "    uint256 amount = balance[msg.sender];", "    (bool ok, ) = msg.sender.call{value: amount}(\"\");", '    require(ok);', "    balance[msg.sender] = 0;", '}'], { r: [2], b: [4] })}
      <p>金库先发送(红色),之后才把余额清零(蓝色)。攻击者的合约在发送过程中再次调用 withdraw();它的余额每次仍显示为 ${M.DEPOSIT} ETH,图中 ${M.DRAIN.length} 次调用就取走了全部 ${M.VAULT} ETH。</p>
      <p>修复方法:先更新状态,再对外调用(“检查、生效、交互”)。</p>
      <p>在 ${M.DAO.date},这个漏洞让 The DAO 损失了约 ${M.DAO.eth} ETH。The DAO 是一个由合约运行的众筹风险基金。在 ${M.DAO.fork},以太坊通过硬分叉退还了这些资金。拒绝分叉的人保留了原来的链,即现在的以太坊经典(Ethereum Classic)。</p>`,
    cam: { target: [ST.reenter - 1, 1.6, 0], az: -4, el: 22, dist: 48 }, lit: 'attacker', look: {}, scene: 'reenter',
    fig: "一次又一次地提款",
  },
  {
    kicker: '6.4', title: "代币", sub: "合约里的账本",
    body: `
      <p class="lede"><b>代币</b>不是链上的原生币。它是一个合约,保存着从地址到数额的表,并在被调用时修改这张表。</p>
      ${pre(["mapping(address => uint256) public balanceOf;", '', "function transfer(address to, uint256 amount) public {", "    require(balanceOf[msg.sender] >= amount);", "    balanceOf[msg.sender] -= amount;", "    balanceOf[to] += amount;", '}'], { r: [4, 5] })}
      <p><b>ERC-20</b> 标准(2015 年提出)规定了名称、transfer、balanceOf、approve 以及其他几个函数,因此钱包和交易所可以用同样的方式处理任何代币。图中,${M.SENDS.length} 次转账在三个持有者之间转移代币;总量始终为 ${M.SUPPLY}。</p>
      <p><b>ERC-721</b> 代币是非同质化的:每个代币有自己的编号和唯一的所有者,所以这张表把编号映射到所有者,而不是把所有者映射到数额。</p>
      <p>因为代币只是一张表,编写合约的人决定它的规则:有些合约可以增发代币或冻结账户。读代码才能知道一个代币究竟是什么。</p>`,
    cam: { target: [ST.token - 1, 3.6, -1], az: -2, el: 6, dist: 48 }, lit: 'changed', look: {}, scene: 'token',
    fig: "一个合约中的余额",
  },
  {
    kicker: '6.5', title: "Rollup", sub: "在别处执行,在此结算",
    body: `
      <p class="lede">每个节点都运行每一笔交易,所以基础链很慢,空间也很稀缺。<b>Rollup(汇总)</b>在另一条链上运行交易,再把交易压缩成批次发布到基础链,并附上对最终状态的承诺。</p>
      <p>因为数据在基础链上,任何人都可以重建 Rollup 的状态,用户也始终可以提款。问题在于,基础链如何知道一个批次的新状态是正确的:</p>
      ${tbl(['', "乐观 Rollup", "ZK Rollup"], [['assumes', "除非被质疑,否则视为有效", 'nothing'], ['proof', "如果有人提出异议,则提交欺诈证明", "每个批次都附带有效性证明"], ['withdrawal', `要等待质疑窗口(约 ${M.CHALLENGE_DAYS} 天)`, "证明验证通过后即可"]])}
      <p>图中,${M.BATCH * M.BATCHES} 笔 Rollup 交易变成 ${M.BATCHES} 次发布。自 Dencun 升级(${M.BLOBS},EIP-4844)以来,Rollup 把数据作为更便宜的 <b>blob</b> 发布,节点会把它保存约 18 天。</p>`,
    cam: { target: [ST.rollup + 1.5, 0.8, 0.5], az: -4, el: 40, dist: 64 }, lit: 'batch', look: {}, scene: 'rollup',
    fig: "许多交易,一个批次",
  },
  {
    kicker: '6.6', title: "支付通道", sub: "两笔交易,许多次支付",
    body: `
      <p class="lede">经常互相付款的双方可以把资金锁进一条<b>通道</b>:一笔链上交易把币放到一个合约(或 2-of-2 多重签名)之下,需要双方的签名才能动用。</p>
      <p>之后每一次支付只是对这笔资金的一个新分账,由双方签名并各自保存,但不广播。图中 Alice 向 Bob 支付 ${M.PAY} ETH,共 ${M.NPAY} 次;分账从 ${M.CHAN[0].join(' | ')} 变为 ${M.CHAN[M.NPAY].join(' | ')}。只有最终的分账会在关闭交易中发布。</p>
      <p>如果一方发布对自己有利的旧分账,另一方有一个窗口期可以发布更新的已签名分账,而在比特币的<b>闪电网络</b>中,作弊者会失去通道里的全部资金。因此双方都必须监视链,或者付费请瞭望塔代为监视。</p>
      <p>通道可以连成网络:Alice 可以经由 Bob 向 Carol 付款,而不需要与 Carol 之间有通道,用的是哈希锁定的支付,它们要么沿整条路径全部结算,要么全部不结算。</p>`,
    cam: { target: [ST.channel - 1, 1, 1.5], az: -4, el: 30, dist: 56 }, lit: 'split', look: {}, scene: 'channel',
    fig: "通道内的支付",
  },
];

export const PLATES = {
  contract: { text: "合约:位于某个地址的代码,每次被调用时由每个节点运行。", facts: () => [['functions', 'increment()']] },
  storage: { text: "合约的存储:一个数字,在两次调用之间保存在链上。", facts: s => [['count', M.counterAt(at(s, 'counter')).count]] },
  callers: { text: "三笔交易,每笔都调用 increment()。", facts: () => M.CALLS.map(c => [c, 'increment()']) },
  call: { text: "一次进行中的调用:count = count + 1。", facts: () => [['function', 'increment()']] },
  program: { text: "字节码,每步一个操作码。", facts: () => M.PROG.map(([op, a], i) => [`step ${i + 1}`, a === undefined ? op : `${op} ${a}`]) },
  stack: { text: "栈:栈顶的字为红色。", facts: s => { const r = M.TRACE[M.evmAt(at(s, 'evm')).k]; return [['after', r.op], ['stack', r.stack.join(', ')]]; } },
  gas: { text: "目前已用的 gas:每个操作码有固定成本。", facts: s => [['gas', M.TRACE[M.evmAt(at(s, 'evm')).k].gas], ["整个程序", M.GAS_TOTAL]] },
  basefee: { text: "每个区块的基础费用,单位为 gwei/gas。它会被销毁。", facts: () => M.BASES.slice(0, 6).map((b, i) => [`block ${i + 1}`, b.toFixed(2)]) },
  fullness: { text: "每个区块已用 gas 占其上限的比例;目标是 50%。", facts: () => M.FULL.slice(0, 6).map((f, i) => [`block ${i + 1}`, `${Math.round(f * 100)}%`]) },
  vault: { text: "金库:先发送,再把余额清零。", facts: s => { const k = M.reenterAt(at(s, 'reenter')).k; return [['left', `${k ? M.DRAIN[k - 1] : M.VAULT} ETH`]]; } },
  attacker: { text: "攻击者的合约:收到以太币时,再次调用 withdraw()。", facts: s => [['taken', `${M.reenterAt(at(s, 'reenter')).k * M.DEPOSIT} ETH`], ['deposited', `${M.DEPOSIT} ETH`]] },
  coins: { text: "金库里的以太币:一枚是攻击者的存款,其余属于别人。", facts: () => [['total', `${M.VAULT} ETH`]] },
  loop: { text: "withdraw → 发送 → 接收 → withdraw,而此时余额还没有被设为零。", facts: () => [["次调用就掏空", M.DRAIN.length]] },
  balances: { text: "balanceOf:代币的持有者与数额表。", facts: s => { const k = M.tokenAt(at(s, 'token')).k; return M.HOLDERS.map(([h], i) => [h, M.BALS[k][i]]); } },
  changed: { text: "最近一次转账改变的两个余额。", facts: s => { const k = M.tokenAt(at(s, 'token')).k; return k ? [['from', M.HOLDERS[M.SENDS[k - 1][0]][0]], ['to', M.HOLDERS[M.SENDS[k - 1][1]][0]], ['amount', M.SENDS[k - 1][2]]] : [['transfers', 0]]; } },
  l2: { text: "Rollup:交易在其上运行的一条独立的链。", facts: () => [["批次大小", M.BATCH]] },
  txs: { text: "等待下一个批次的 Rollup 交易。", facts: s => [["到目前为止", Math.floor(M.rollupAt(at(s, 'rollup')).n)]] },
  l1: { text: "基础链,保存每个批次的数据和状态承诺。", facts: () => [["2024 年以来的数据", 'blobs']] },
  batch: { text: "一个批次:许多 Rollup 交易合并为一次基础链发布。", facts: s => [['posted', Math.floor(M.rollupAt(at(s, 'rollup')).n / M.BATCH)]] },
  parties: { text: "Alice 和 Bob:双方都要为每个新分账签名。", facts: () => [['locked', `${M.CH.alice + M.CH.bob} ETH`]] },
  split: { text: "通道中的资金,分给 Alice(蓝色)和 Bob(红色)。", facts: s => { const k = M.channelAt(at(s, 'channel')).k; return [["Alice", M.CHAN[k][0]], ["摆锤", M.CHAN[k][1]], ['payments', k]]; } },
  onchain: { text: "链上能看到的仅有的两笔交易:开启和关闭。", facts: () => [["链上", 2], ['payments', M.NPAY]] },
};
