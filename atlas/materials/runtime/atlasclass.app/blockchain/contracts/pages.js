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
    kicker: 'Chapter 6', title: 'Smart contracts', sub: 'programs that live on the chain',
    body: `
      <p class="lede">Bitcoin’s scripts only decide who may spend a coin. Ethereum (2015) lets anyone deploy a <b>smart contract</b>: a program with its own address, its own balance and its own storage, run by every node exactly the same way.</p>
      <p>A contract does nothing on its own. It runs when a transaction calls one of its functions, and its storage keeps the result for the next call. This one, in Solidity, counts its callers:</p>
      ${pre(['contract Counter {', '    uint256 public count;', '    function increment() public {', '        count = count + 1;', '    }', '}'], { r: [3] })}
      <p>Every node runs every call and must reach the same new storage, so contracts cannot read the clock, flip a coin or fetch a web page on their own: anything outside the chain has to be brought in by a transaction.</p>
      <p>This chapter covers the machine that runs them (6.1), paying for it (6.2), a classic bug (6.3), tokens (6.4), and two ways to do more than the base chain can hold (6.5, 6.6).</p>`,
    cam: { target: [ST.counter - 3, 1.6, 0], az: -6, el: 26, dist: 52 }, lit: 'storage', look: {}, scene: 'counter',
    fig: 'Three calls to increment()',
  },
  {
    kicker: '6.1', title: 'The EVM', sub: 'a stack machine, every step paid for',
    body: `
      <p class="lede">Contracts compile to bytecode for the <b>Ethereum Virtual Machine</b>: a stack machine with 256-bit words, like Bitcoin Script but with loops, storage and calls to other contracts.</p>
      <p>Each opcode pops its inputs from the stack and pushes its result. The figure runs a program that computes (2 + 3) × 4:</p>
      ${tbl(['opcode', 'stack after', 'gas so far'], M.TRACE.map(r => [r.op, r.stack.join(', '), r.gas]))}
      <p>Every opcode has a fixed <b>gas</b> cost: ${Object.entries(M.GAS).map(([k, v]) => `${k} ${v}`).join(', ')}. Writing storage costs far more (thousands of gas), because every node must keep it forever.</p>
      <p>Loops are allowed, so a program might never stop. Gas solves that: a transaction sets a gas limit, and if the program runs out it is stopped, its changes undone, and the gas used is still paid.</p>`,
    cam: { target: [ST.evm - 1, 2.4, 0], az: -4, el: 14, dist: 50 }, lit: 'stack', look: {}, scene: 'evm',
    fig: 'Bytecode, stack and gas',
  },
  {
    kicker: '6.2', title: 'Gas fees', sub: 'a base fee that is burned',
    body: `
      <p class="lede">A transaction’s fee is gas used × price per gas. A plain transfer of ether uses ${n0(M.TRANSFER_GAS)} gas. Since the London upgrade (August 2021, EIP-1559) the price has two parts:</p>
      <div class="eq">${tex(String.raw`\text{fee} = \text{gas} \times (\text{base fee} + \text{tip})`)}</div>
      <p>The <b>base fee</b> is set by the protocol and <b>burned</b>, destroyed rather than paid to anyone. The <b>tip</b> goes to the block’s proposer. Each block has a gas target, half its limit; the base fee for the next block rises when a block is fuller than the target and falls when it is emptier, by at most 12.5%:</p>
      <div class="eq">${tex(String.raw`b_{n+1} = b_n\left(1 + \frac{1}{8}\cdot\frac{\text{used} - \text{target}}{\text{target}}\right)`)}</div>
      <p>In the figure, four full blocks raise ${M.BASE0} gwei to ${M.BASES[4].toFixed(2)} gwei (×1.125 each); two empty blocks cut it by 12.5% each. With a ${n0(M.LIMIT)}-gas limit, a block fits at most ${n0(M.MAX_TRANSFERS)} plain transfers, about ${Math.round(M.MAX_TRANSFERS / M.BLOCK_S)} per second.</p>`,
    cam: { target: [ST.fee - 2, 3.2, -1], az: -2, el: 6, dist: 50 }, lit: 'basefee', look: {}, scene: 'fee',
    fig: 'The base fee following demand',
  },
  {
    kicker: '6.3', title: 'Reentrancy', sub: 'the bug that split Ethereum',
    body: `
      <p class="lede">A contract that sends ether hands control to the receiver, which may be another contract that runs code on receipt. If the sender has not finished updating its own state, that code can call back in.</p>
      ${pre(['function withdraw() public {', '    uint256 amount = balance[msg.sender];', '    (bool ok, ) = msg.sender.call{value: amount}("");', '    require(ok);', '    balance[msg.sender] = 0;', '}'], { r: [2], b: [4] })}
      <p>The vault sends first (red) and zeroes the balance after (blue). The attacker’s contract calls withdraw() again from inside the send; its balance still reads ${M.DEPOSIT} ETH each time, and in the figure ${M.DRAIN.length} calls take all ${M.VAULT} ETH.</p>
      <p>The fix: update state before calling out (“checks, effects, interactions”).</p>
      <p>On ${M.DAO.date}, this bug drained about ${M.DAO.eth} ETH from The DAO, a crowdfunded venture fund run by a contract. On ${M.DAO.fork}, Ethereum hard-forked to return the funds. Those who rejected the fork kept the original chain, now Ethereum Classic.</p>`,
    cam: { target: [ST.reenter - 1, 1.6, 0], az: -4, el: 22, dist: 48 }, lit: 'attacker', look: {}, scene: 'reenter',
    fig: 'Withdraw, again and again',
  },
  {
    kicker: '6.4', title: 'Tokens', sub: 'a ledger inside a contract',
    body: `
      <p class="lede">A <b>token</b> is not a coin of the chain. It is a contract that keeps a table from addresses to amounts and changes it when called.</p>
      ${pre(['mapping(address => uint256) public balanceOf;', '', 'function transfer(address to, uint256 amount) public {', '    require(balanceOf[msg.sender] >= amount);', '    balanceOf[msg.sender] -= amount;', '    balanceOf[to] += amount;', '}'], { r: [4, 5] })}
      <p>The <b>ERC-20</b> standard (proposed 2015) fixes the names, transfer, balanceOf, approve and a few more, so wallets and exchanges can handle any token the same way. In the figure, ${M.SENDS.length} transfers move tokens among three holders; the total stays ${M.SUPPLY}.</p>
      <p><b>ERC-721</b> tokens are non-fungible: each has its own id and one owner, so the table maps ids to owners instead of owners to amounts.</p>
      <p>Because a token is only a table, whoever wrote the contract decides its rules: some can mint more or freeze accounts. Reading the code says what a token really is.</p>`,
    cam: { target: [ST.token - 1, 3.6, -1], az: -2, el: 6, dist: 48 }, lit: 'changed', look: {}, scene: 'token',
    fig: 'Balances in one contract',
  },
  {
    kicker: '6.5', title: 'Rollups', sub: 'execute elsewhere, settle here',
    body: `
      <p class="lede">Every node runs every transaction, so the base chain is slow and its space is scarce. A <b>rollup</b> runs transactions on a separate chain and posts them to the base chain in compressed batches, with a commitment to the resulting state.</p>
      <p>Because the data is on the base chain, anyone can rebuild the rollup’s state, and users can always withdraw. The question is how the base chain knows a batch’s new state is right:</p>
      ${tbl(['', 'optimistic rollup', 'ZK rollup'], [['assumes', 'valid unless challenged', 'nothing'], ['proof', 'a fraud proof, if someone objects', 'a validity proof with every batch'], ['withdrawal', `waits a challenge window (about ${M.CHALLENGE_DAYS} days)`, 'once the proof is verified']])}
      <p>In the figure, ${M.BATCH * M.BATCHES} rollup transactions become ${M.BATCHES} postings. Since the Dencun upgrade (${M.BLOBS}, EIP-4844), rollups post their data as cheaper <b>blobs</b> that nodes keep for about 18 days.</p>`,
    cam: { target: [ST.rollup + 1.5, 0.8, 0.5], az: -4, el: 40, dist: 64 }, lit: 'batch', look: {}, scene: 'rollup',
    fig: 'Many transactions, one batch',
  },
  {
    kicker: '6.6', title: 'Payment channels', sub: 'two transactions, many payments',
    body: `
      <p class="lede">Two parties who pay each other often can lock funds in a <b>channel</b>: one on-chain transaction puts coins under a contract (or a 2-of-2 multisig) that needs both their signatures.</p>
      <p>Each payment is then just a new split of those funds, signed by both and kept by both, but not broadcast. In the figure Alice pays Bob ${M.PAY} ETH ${M.NPAY} times; the split goes from ${M.CHAN[0].join(' | ')} to ${M.CHAN[M.NPAY].join(' | ')}. Only the final split is posted, in the closing transaction.</p>
      <p>If one party posts an old split that favors it, the other has a window to post the newer signed one, and in Bitcoin’s <b>Lightning Network</b> the cheater loses everything in the channel. So each side must watch the chain, or pay a watchtower to.</p>
      <p>Channels link into networks: Alice can pay Carol through Bob without a channel to Carol, with hash-locked payments that settle along the whole path or not at all.</p>`,
    cam: { target: [ST.channel - 1, 1, 1.5], az: -4, el: 30, dist: 56 }, lit: 'split', look: {}, scene: 'channel',
    fig: 'Payments inside a channel',
  },
];

export const PLATES = {
  contract: { text: 'A contract: code at an address, run by every node whenever it is called.', facts: () => [['functions', 'increment()']] },
  storage: { text: 'The contract’s storage: one number, kept on chain between calls.', facts: s => [['count', M.counterAt(at(s, 'counter')).count]] },
  callers: { text: 'Three transactions, each calling increment().', facts: () => M.CALLS.map(c => [c, 'increment()']) },
  call: { text: 'A call in flight: count = count + 1.', facts: () => [['function', 'increment()']] },
  program: { text: 'The bytecode, one opcode per step.', facts: () => M.PROG.map(([op, a], i) => [`step ${i + 1}`, a === undefined ? op : `${op} ${a}`]) },
  stack: { text: 'The stack: the top word is red.', facts: s => { const r = M.TRACE[M.evmAt(at(s, 'evm')).k]; return [['after', r.op], ['stack', r.stack.join(', ')]]; } },
  gas: { text: 'Gas used so far: each opcode has a fixed cost.', facts: s => [['gas', M.TRACE[M.evmAt(at(s, 'evm')).k].gas], ['whole program', M.GAS_TOTAL]] },
  basefee: { text: 'The base fee in each block, in gwei per gas. It is burned.', facts: () => M.BASES.slice(0, 6).map((b, i) => [`block ${i + 1}`, b.toFixed(2)]) },
  fullness: { text: 'Gas used by each block as a share of its limit; the target is 50%.', facts: () => M.FULL.slice(0, 6).map((f, i) => [`block ${i + 1}`, `${Math.round(f * 100)}%`]) },
  vault: { text: 'The vault: sends before it zeroes the balance.', facts: s => { const k = M.reenterAt(at(s, 'reenter')).k; return [['left', `${k ? M.DRAIN[k - 1] : M.VAULT} ETH`]]; } },
  attacker: { text: 'The attacker’s contract: on receiving ether, it calls withdraw() again.', facts: s => [['taken', `${M.reenterAt(at(s, 'reenter')).k * M.DEPOSIT} ETH`], ['deposited', `${M.DEPOSIT} ETH`]] },
  coins: { text: 'The vault’s ether: one coin is the attacker’s deposit, the rest belong to others.', facts: () => [['total', `${M.VAULT} ETH`]] },
  loop: { text: 'withdraw → send → receive → withdraw, before the balance is ever set to zero.', facts: () => [['calls to empty it', M.DRAIN.length]] },
  balances: { text: 'balanceOf: the token’s table of holders and amounts.', facts: s => { const k = M.tokenAt(at(s, 'token')).k; return M.HOLDERS.map(([h], i) => [h, M.BALS[k][i]]); } },
  changed: { text: 'The two balances the last transfer changed.', facts: s => { const k = M.tokenAt(at(s, 'token')).k; return k ? [['from', M.HOLDERS[M.SENDS[k - 1][0]][0]], ['to', M.HOLDERS[M.SENDS[k - 1][1]][0]], ['amount', M.SENDS[k - 1][2]]] : [['transfers', 0]]; } },
  l2: { text: 'The rollup: a separate chain where the transactions run.', facts: () => [['batch size', M.BATCH]] },
  txs: { text: 'Rollup transactions waiting for the next batch.', facts: s => [['so far', Math.floor(M.rollupAt(at(s, 'rollup')).n)]] },
  l1: { text: 'The base chain, holding each batch’s data and state commitment.', facts: () => [['data since 2024', 'blobs']] },
  batch: { text: 'A batch: many rollup transactions in one base-chain posting.', facts: s => [['posted', Math.floor(M.rollupAt(at(s, 'rollup')).n / M.BATCH)]] },
  parties: { text: 'Alice and Bob: both sign every new split.', facts: () => [['locked', `${M.CH.alice + M.CH.bob} ETH`]] },
  split: { text: 'The channel’s funds, split between Alice (blue) and Bob (red).', facts: s => { const k = M.channelAt(at(s, 'channel')).k; return [['Alice', M.CHAN[k][0]], ['Bob', M.CHAN[k][1]], ['payments', k]]; } },
  onchain: { text: 'The only two transactions the chain sees: open and close.', facts: () => [['on chain', 2], ['payments', M.NPAY]] },
};
