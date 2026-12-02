// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every amount, hash and count comes from model.js; the genesis header is rebuilt and hashed there.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const U = M.UTXO, G = M.GENESIS;

export const PAGES = [
  {
    kicker: "第 3 章", title: "交易与区块", sub: "人人保存的账本",
    body: `
      <p class="lede">银行保存一本账本,所有人都信任它。区块链没有银行:<b>每个节点都保存自己的完整副本</b>,并且它们必须就账本的内容达成一致。</p>
      <p>难点在于<b>双花</b>。数字货币只是数据,而数据可以复制。是什么阻止 Alice 把同一枚币既发给 Bob 又发给 Carol?有账本保管者时,保管者会拒绝第二笔支付。没有保管者时,每个节点都必须就哪一笔支付在先达成一致。</p>
      <p>答案分为两半。本章是前一半:支付如何记录(<b>交易</b>,3.1–3.3)和打包(<b>区块</b>,3.4–3.5),以及节点如何保存尚未进入区块的支付(3.6)。第 4 章和第 5 章是后一半:节点如何就哪些区块有效达成一致。</p>
      <p>图中,一笔支付从一个节点发出,点对点地被中继,直到全部 ${M.NODES} 个节点都收到它。</p>`,
    cam: { target: [ST.ledger, 0.8, 0], az: -4, el: 40, dist: 58 }, lit: 'payment', look: {}, scene: 'ledger',
    fig: "一笔支付被中继到每个节点",
  },
  {
    kicker: '3.1', title: "未花费输出", sub: "比特币的币就是输出",
    body: `
      <p class="lede">比特币没有账户余额。一笔交易<b>花费</b>先前交易的输出,并<b>创建新的输出</b>。你拥有的币是锁定在你的密钥上的<b>未花费交易输出</b>(UTXO)。</p>
      <p>一个输出要<b>整个</b>花掉,就像一张纸币。要向 Bob 支付 ${M.coins(U.outs[0][1])},Alice 花掉她的 ${U.ins.map(([, v]) => M.coins(v)).join(' and ')} 输出(共 ${M.coins(M.IN_SUM)}),为 Bob 创建一个 ${M.coins(U.outs[0][1])} 的输出,再为她自己创建一个 ${M.coins(U.outs[1][1])} 的输出作为<b>找零</b>。</p>
      ${pre([...U.ins.map(([w, v]) => `in    ${M.coins(v).padStart(6)}  ${w}`), ...U.outs.map(([w, v]) => `out   ${M.coins(v).padStart(6)}  ${w}`), `手续费   ${M.coins(M.FEE).padStart(6)}  输入 − 输出`], { r: [0, 1], b: [2, 3] })}
      <p>输入减去输出,这里是 ${M.coins(M.FEE)},就是给打包这笔交易的人的<b>手续费</b>。金额是整数<b>聪</b>(1 币 = ${n0(M.SAT)})。</p>
      <p>节点把交易与未花费输出集合对照检查:每个输入都必须在其中,花费会把它移除,所以第二次花费是无效的。</p>`,
    cam: { target: [ST.utxo, 1.2, 0.4], az: -4, el: 30, dist: 58 }, lit: 'tx', look: {}, scene: 'utxo',
    fig: "花掉两个输出,创建两个输出",
  },
  {
    kicker: '3.2', title: "锁定脚本", sub: "谁可以花掉一个输出",
    body: `
      <p class="lede">每个输出都带有一个小程序,即它的<b>锁定脚本</b>。要花掉它,花费者要提供一个<b>解锁脚本</b>。节点把两者放在栈上一起运行;只有运行结束时得到 TRUE,这个输出才可以被花费。</p>
      <p>常见的“支付到公钥哈希”(P2PKH)锁的意思是:<i>出示一个哈希等于此值的公钥,以及用它生成的有效签名</i>。</p>
      ${pre(M.RUN_OK.trace.map(([op, st]) => `${op.padEnd(15)} [${st.join(', ')}]`), { b: [0, 1], r: [M.SCRIPT.length - 1] })}
      <p>OP_DUP 复制公钥;OP_HASH160 对它做哈希(先 SHA-256 再 RIPEMD-160);OP_EQUALVERIFY 在它与锁中的哈希不同时终止脚本;OP_CHECKSIG 检查签名,留下 TRUE。</p>
      <p>如果换一把不同的密钥,哈希就会不同,脚本会在 OP_EQUALVERIFY 处终止(此处运行结果:${M.RUN_BAD.ok ? 'passes' : 'fails'})。脚本没有循环,所以每个脚本都能很快结束。</p>`,
    cam: { target: [ST.script - 1.4, 2.6, -1], az: 0, el: 10, dist: 46 }, lit: 'stack', look: {}, scene: 'script',
    fig: "在栈上运行的 P2PKH 脚本",
  },
  {
    kicker: '3.3', title: "账户与 nonce", sub: "以太坊保存余额",
    body: `
      <p class="lede">以太坊改用<b>账户模型</b>:状态是一张账户表,每个账户有一个<b>余额</b>和一个 <b>nonce</b>,即它已发送的交易数。</p>
      <p>一笔交易写着“把 ${M.coins(M.ACCT.send)} 从 Alice 转给 Bob”,带有 Alice 的 nonce(${M.ACCT.nonce}),并经过签名。只有当 Alice 的余额足够并且它的 nonce 等于她当前的 nonce 时,它才有效。之后 Alice 有 ${M.coins(M.AFTER.alice)},nonce 为 ${M.AFTER.nonce};Bob 有 ${M.coins(M.AFTER.bob)}。</p>
      ${tbl(['', "UTXO(比特币)", "账户(以太坊)"], [['state', "未花费输出的集合", "每个账户一个余额和 nonce"], ["一次支付", "花掉整个输出,产生找零", "增减余额"], ["阻止重放", "一个输出只能花一次", "每个 nonce 只能用一次"]])}
      <p>nonce 正是阻止<b>重放</b>的东西:任何人都可以重新广播 Alice 已签名的交易,但它的 nonce 已经被用过,所以会被拒绝。</p>`,
    cam: { target: [ST.account, 1.4, 0], az: -4, el: 20, dist: 54 }, lit: 'acctx', look: {}, scene: 'account',
    fig: "一次转账,以及被拒绝的重放",
  },
  {
    kicker: '3.4', title: "区块头", sub: "80 字节,承诺了一切",
    body: `
      <p class="lede"><b>区块</b>是一批交易加上一个<b>区块头</b>。比特币的区块头是 ${M.HEADER_BYTES} 字节,有六个字段。</p>
      ${tbl(['field', 'bytes', "包含的内容"], M.FIELDS.map(([f, b], i) => [f, b, ["规则版本", "前一个区块头的哈希", "各交易的默克尔根", "自 1970 年以来的秒数", "目标值(第 4 章)", "矿工改动的部分"][i]]))}
      <p>通过<b>默克尔根</b>,对区块头做哈希就承诺了每一笔交易;通过前一个哈希,则承诺了此前的全部历史。</p>
      <p>图中重建了比特币的第一个区块头,即<b>创世区块</b>(${M.GENESIS_DATE}),并用 SHA-256 对它做两次哈希:</p>
      ${pre([M.GENESIS_HASH], { r: [0] })}
      <p>它${G.ok ? 'matches' : "不匹配"}已公布的哈希,并且以 ${M.ZEROS} 个为零的十六进制数字开头(第 4 章)。</p>`,
    cam: { target: [ST.header, 1.6, -0.8], az: -4, el: 26, dist: 76 }, lit: 'header', look: {}, scene: 'header',
    fig: "创世区块头,逐字段查看",
  },
  {
    kicker: '3.5', title: "区块链", sub: "改动一笔支付,其后的每个区块都会断裂",
    body: `
      <p class="lede">每个区块头都保存前一个区块头的哈希。第 1 章的哈希指针和默克尔树现在结合起来:一笔交易由它所在区块的默克尔根覆盖,默克尔根由区块头的哈希覆盖,而这个哈希又由下一个区块头覆盖。</p>
      <p>图中,有人把区块 ${M.EDIT.b + 1} 中的“${esc(M.BLOCKS[M.EDIT.b][M.EDIT.i])}”改成“${esc(M.EDIT.to)}”。该区块的默克尔根改变,所以它的区块头哈希改变,于是区块 ${M.EDIT.b + 2} 的前一区块指针不再匹配。修正它会改变区块 ${M.EDIT.b + 2} 的哈希,如此一直传到最新的区块。</p>
      ${pre(M.HDR.map((h, i) => `区块 ${i + 1}  根 ${h.root.slice(0, 8)} → ${M.HDR_T[i].root.slice(0, 8)}   哈希 ${h.hash.slice(0, 8)} → ${M.HDR_T[i].hash.slice(0, 8)}`), { r: M.HDR.map((_, i) => i).filter(i => i >= M.EDIT.b) })}
      <p>所以,只知道<b>最新区块哈希</b>的节点就能检查整个历史。改写历史意味着要重做之后的每一个区块,而第 4 章会让重做每个区块的代价都很高。</p>`,
    cam: { target: [ST.blocks, 0.6, 0], az: -4, el: 52, dist: 100 }, lit: 'edited', look: {}, scene: 'blocks',
    fig: "被修改的支付使下一个指针断裂",
  },
  {
    kicker: '3.6', title: "内存池与双花", sub: "等待进入区块",
    body: `
      <p class="lede">新交易由每个节点检查,并保存在它的<b>内存池</b>中,即尚未进入区块的有效交易的池子。区块空间有限,所以矿工挑选<b>每单位大小手续费</b>最高的交易。</p>
      <p>图中,区块有 ${M.CAP} vB(虚拟字节)的空间。矿工按费率从高到低选取交易,装下了 ${M.BLOCK.inBlock.length}:${M.BLOCK.inBlock.map(t => t[0]).join(', ')},赚得 ${n0(M.BLOCK.fees)} 聪的手续费。自 2017 年的 SegWit 升级以来,真实的比特币区块限制为 ${n0(M.MAX_WEIGHT)} 权重单位(约一百万 vB)。</p>
      <p>${M.CONFLICT[0]} 和 ${M.CONFLICT[1]} 花费的是同一个输出:这是一次<b>双花</b>。每一笔单独看都有效,但只有一笔能进入链。矿工选了 ${M.WINNER},它付得更多;区块一旦被接受,${M.LOSER} 就失效,并从每个内存池中被丢弃。</p>
      <p>所以商家不应相信仍在内存池中的支付:付款人可以用手续费更高的冲突交易与它竞速。要多深才安全,见第 4 章。</p>`,
    cam: { target: [ST.mempool, 0.6, 0], az: -4, el: 50, dist: 62 }, lit: 'double', look: {}, scene: 'mempool',
    fig: "费率最高的交易填满区块",
  },
];

export const PLATES = {
  nodes: { text: "每个全节点都保存整条链,并亲自检查每个区块和每笔交易。", facts: () => [['nodes', M.NODES]] },
  payment: { text: "一笔支付,从一个节点中继到另一个节点,直到所有节点都收到。", facts: s => [['spread', `${Math.round(100 * M.ledgerAt(at(s, 'ledger')).spread)}%`]] },
  inputs: { text: "Alice 拥有的未花费输出,每个都整个花掉。", facts: () => U.ins.map(([w, v], i) => [`input ${i + 1}`, M.coins(v)]) },
  tx: { text: "交易:对它花费的输出的引用、Alice 的签名,以及新的输出。", facts: () => [['in', M.coins(M.IN_SUM)], ['out', M.coins(M.OUT_SUM)], ['fee', M.coins(M.FEE)]] },
  outputs: { text: "新的输出:一笔付给 Bob 的支付,以及找回给 Alice 的零钱。", facts: () => U.outs.map(([w, v]) => [esc(w), M.coins(v)]) },
  fee: { text: "手续费:输入减去输出,由打包这笔交易的矿工收取。", facts: () => [['fee', `${M.coins(M.FEE)}(${n0(M.FEE)} 聪)`]] },
  code: { text: "解锁脚本(蓝色:签名和公钥),后面是锁定脚本。", facts: () => [['items', M.SCRIPT.length]] },
  stack: { text: "栈。如果脚本结束时栈顶是 TRUE,则脚本成功。", facts: s => { const k = M.scriptAt(at(s, 'script')).step; return [['step', `${k} of ${M.SCRIPT.length}`], ['op', k ? esc(M.SCRIPT[k - 1]) : '—']]; } },
  accounts: { text: "两个账户,每个有一个余额和一个 nonce。", facts: s => { const a = M.accountAt(at(s, 'account')).applied; return [["Alice", `${M.coins(a ? M.AFTER.alice : M.ACCT.alice)},nonce ${a ? M.AFTER.nonce : M.ACCT.nonce}`], ["摆锤", M.coins(a ? M.AFTER.bob : M.ACCT.bob)]]; } },
  acctx: { text: "一笔已签名的转账,带有发送者的 nonce。", facts: () => [['amount', M.coins(M.ACCT.send)], ['nonce', M.ACCT.nonce]] },
  replay: { text: "同一笔已签名的交易,被别人再次发送。它的 nonce 已被使用,所以被拒绝。", facts: () => [['nonce', `${M.ACCT.nonce}(已使用)`]] },
  header: { text: "比特币的区块头:六个字段,80 字节。", facts: () => M.FIELDS.map(([f, b]) => [f, `${b} bytes`]) },
  hdrhash: { text: "区块的哈希:对 80 个区块头字节应用两次 SHA-256。", facts: () => [["创世区块哈希", `${M.GENESIS_HASH.slice(0, 16)}…`], ["与已公布的匹配", G.ok ? 'yes' : 'no']] },
  chain: { text: "四个区块。每个区块头保存前一个区块头的哈希和它自己交易的默克尔根。", facts: () => [["最新的哈希", M.HDR.at(-1).hash.slice(0, 16)]] },
  prevs: { text: "前一区块哈希:构成链的哈希指针。", facts: () => M.HDR.slice(1).map((h, i) => [`block ${i + 2}`, h.prev.slice(0, 12)]) },
  edited: { text: "一笔交易事后被改动:它所在区块的根和哈希改变,下一个指针断裂。", facts: () => [['was', esc(M.BLOCKS[M.EDIT.b][M.EDIT.i])], ['now', esc(M.EDIT.to)]] },
  pool: { text: "内存池:等待被打包的有效交易,每笔支付一个费率,单位是聪每 vB。", facts: () => [['waiting', M.POOL.length]] },
  newblock: { text: `下一个区块:按费率顺序填充,直到装不下为止。`, facts: () => [['space', `${M.BLOCK.size}/${M.CAP} vB`], ['fees', `${n0(M.BLOCK.fees)} sat`]] },
  double: { text: "两笔花费同一个输出的交易。矿工保留手续费更高的一笔;另一笔失效。", facts: () => [['kept', M.WINNER], ['dropped', M.LOSER]] },
};
