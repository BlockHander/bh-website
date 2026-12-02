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
    kicker: 'Chapter 3', title: 'Transactions and blocks', sub: 'a ledger that everyone keeps',
    body: `
      <p class="lede">A bank keeps one ledger and everyone trusts it. A blockchain has no bank: <b>every node keeps its own full copy</b>, and they must agree on what it says.</p>
      <p>The hard part is <b>double spending</b>. Digital money is just data, and data can be copied. What stops Alice from sending the same coin to Bob and to Carol? With one ledger keeper, the keeper refuses the second payment. Without one, every node must agree on which payment came first.</p>
      <p>The answer has two halves. This chapter is the first: how payments are written (<b>transactions</b>, 3.1–3.3) and bundled (<b>blocks</b>, 3.4–3.5), and how nodes hold payments that are not yet in a block (3.6). Chapters 4 and 5 are the second half: how nodes agree on which blocks count.</p>
      <p>In the figure, a payment leaves one node and is relayed peer to peer until all ${M.NODES} have it.</p>`,
    cam: { target: [ST.ledger, 0.8, 0], az: -4, el: 40, dist: 58 }, lit: 'payment', look: {}, scene: 'ledger',
    fig: 'A payment relayed to every node',
  },
  {
    kicker: '3.1', title: 'Unspent outputs', sub: 'Bitcoin’s coins are outputs',
    body: `
      <p class="lede">Bitcoin has no account balances. A transaction <b>spends outputs</b> of earlier transactions and <b>creates new outputs</b>. The coins you own are the <b>unspent transaction outputs</b> (UTXOs) locked to your keys.</p>
      <p>An output is spent <b>whole</b>, like a banknote. To pay Bob ${M.coins(U.outs[0][1])}, Alice spends her outputs of ${U.ins.map(([, v]) => M.coins(v)).join(' and ')} (${M.coins(M.IN_SUM)} in all), creates an output of ${M.coins(U.outs[0][1])} for Bob, and one of ${M.coins(U.outs[1][1])} back to herself as <b>change</b>.</p>
      ${pre([...U.ins.map(([w, v]) => `in    ${M.coins(v).padStart(6)}  ${w}`), ...U.outs.map(([w, v]) => `out   ${M.coins(v).padStart(6)}  ${w}`), `fee   ${M.coins(M.FEE).padStart(6)}  inputs − outputs`], { r: [0, 1], b: [2, 3] })}
      <p>Inputs minus outputs, here ${M.coins(M.FEE)}, is the <b>fee</b> for whoever includes the transaction. Amounts are whole <b>satoshis</b> (1 coin = ${n0(M.SAT)}).</p>
      <p>A node checks a transaction against the set of unspent outputs: each input must be in it, and spending removes it, so a second spend is invalid.</p>`,
    cam: { target: [ST.utxo, 1.2, 0.4], az: -4, el: 30, dist: 58 }, lit: 'tx', look: {}, scene: 'utxo',
    fig: 'Two outputs spent, two created',
  },
  {
    kicker: '3.2', title: 'Locking scripts', sub: 'who may spend an output',
    body: `
      <p class="lede">Each output carries a small program, its <b>locking script</b>. To spend it, the spender supplies an <b>unlocking script</b>. A node runs the two together on a stack; the output may be spent only if the run ends with TRUE.</p>
      <p>The common “pay to public key hash” (P2PKH) lock says: <i>show a public key that hashes to this, and a valid signature with it</i>.</p>
      ${pre(M.RUN_OK.trace.map(([op, st]) => `${op.padEnd(15)} [${st.join(', ')}]`), { b: [0, 1], r: [M.SCRIPT.length - 1] })}
      <p>OP_DUP copies the key; OP_HASH160 hashes it (SHA-256 then RIPEMD-160); OP_EQUALVERIFY stops the script if it differs from the lock’s hash; OP_CHECKSIG checks the signature, leaving TRUE.</p>
      <p>With a different key, the hashes would differ and the script would stop at OP_EQUALVERIFY (run here: ${M.RUN_BAD.ok ? 'passes' : 'fails'}). Script has no loops, so every script finishes quickly.</p>`,
    cam: { target: [ST.script - 1.4, 2.6, -1], az: 0, el: 10, dist: 46 }, lit: 'stack', look: {}, scene: 'script',
    fig: 'A P2PKH script run on a stack',
  },
  {
    kicker: '3.3', title: 'Accounts and nonces', sub: 'Ethereum keeps balances',
    body: `
      <p class="lede">Ethereum uses an <b>account model</b> instead: the state is a table of accounts, each with a <b>balance</b> and a <b>nonce</b>, the number of transactions it has sent.</p>
      <p>A transaction says “move ${M.coins(M.ACCT.send)} from Alice to Bob”, carries Alice’s nonce (${M.ACCT.nonce}), and is signed. It is valid only if Alice’s balance covers it and its nonce equals her current nonce. Afterward Alice has ${M.coins(M.AFTER.alice)} and nonce ${M.AFTER.nonce}; Bob has ${M.coins(M.AFTER.bob)}.</p>
      ${tbl(['', 'UTXO (Bitcoin)', 'accounts (Ethereum)'], [['state', 'the set of unspent outputs', 'a balance and nonce per account'], ['a payment', 'spends whole outputs, makes change', 'subtracts and adds balances'], ['stops a replay', 'an output can be spent once', 'each nonce can be used once']])}
      <p>The nonce is what stops a <b>replay</b>: anyone could rebroadcast Alice’s signed transaction, but its nonce is already used, so it is rejected.</p>`,
    cam: { target: [ST.account, 1.4, 0], az: -4, el: 20, dist: 54 }, lit: 'acctx', look: {}, scene: 'account',
    fig: 'A transfer, and a replay refused',
  },
  {
    kicker: '3.4', title: 'The block header', sub: '80 bytes that commit to everything',
    body: `
      <p class="lede">A <b>block</b> is a batch of transactions plus a <b>header</b>. Bitcoin’s header is ${M.HEADER_BYTES} bytes and has six fields.</p>
      ${tbl(['field', 'bytes', 'what it holds'], M.FIELDS.map(([f, b], i) => [f, b, ['rules version', 'previous header’s hash', 'Merkle root of the transactions', 'seconds since 1970', 'the target (Chapter 4)', 'what miners vary'][i]]))}
      <p>Through the <b>Merkle root</b>, hashing the header commits to every transaction; through the previous hash, to all history before it.</p>
      <p>The figure rebuilds Bitcoin’s first header, the <b>genesis block</b> (${M.GENESIS_DATE}), and hashes it twice with SHA-256:</p>
      ${pre([M.GENESIS_HASH], { r: [0] })}
      <p>It ${G.ok ? 'matches' : 'does not match'} the published hash, and starts with ${M.ZEROS} zero hex digits (Chapter 4).</p>`,
    cam: { target: [ST.header, 1.6, -0.8], az: -4, el: 26, dist: 76 }, lit: 'header', look: {}, scene: 'header',
    fig: 'The genesis header, field by field',
  },
  {
    kicker: '3.5', title: 'A chain of blocks', sub: 'change one payment, break every block after it',
    body: `
      <p class="lede">Each header holds the hash of the previous header. Chapter 1’s hash pointers and Merkle trees now combine: a transaction is covered by its block’s Merkle root, the root by the header’s hash, and that hash by the next header.</p>
      <p>In the figure, someone changes “${esc(M.BLOCKS[M.EDIT.b][M.EDIT.i])}” in block ${M.EDIT.b + 1} to “${esc(M.EDIT.to)}”. The block’s Merkle root changes, so its header hash changes, so block ${M.EDIT.b + 2}’s previous-block pointer no longer matches. Fixing that changes block ${M.EDIT.b + 2}’s hash, and so on to the newest block.</p>
      ${pre(M.HDR.map((h, i) => `block ${i + 1}  root ${h.root.slice(0, 8)} → ${M.HDR_T[i].root.slice(0, 8)}   hash ${h.hash.slice(0, 8)} → ${M.HDR_T[i].hash.slice(0, 8)}`), { r: M.HDR.map((_, i) => i).filter(i => i >= M.EDIT.b) })}
      <p>So a node that knows only the <b>latest block hash</b> can check the whole history. Rewriting history means redoing every later block, and Chapter 4 makes each block expensive to redo.</p>`,
    cam: { target: [ST.blocks, 0.6, 0], az: -4, el: 52, dist: 100 }, lit: 'edited', look: {}, scene: 'blocks',
    fig: 'An edited payment breaks the next pointer',
  },
  {
    kicker: '3.6', title: 'The mempool and double spends', sub: 'waiting for a block',
    body: `
      <p class="lede">A new transaction is checked by each node and kept in its <b>mempool</b>, the pool of valid transactions not yet in a block. Block space is limited, so miners pick the transactions that pay the most <b>fee per unit of size</b>.</p>
      <p>In the figure, the block has room for ${M.CAP} vB (virtual bytes). Taking transactions from the highest fee rate down, the miner fits ${M.BLOCK.inBlock.length}: ${M.BLOCK.inBlock.map(t => t[0]).join(', ')}, earning ${n0(M.BLOCK.fees)} satoshis in fees. A real Bitcoin block is limited to ${n0(M.MAX_WEIGHT)} weight units (about a million vB) since the SegWit upgrade of 2017.</p>
      <p>${M.CONFLICT[0]} and ${M.CONFLICT[1]} both spend the same output: a <b>double spend</b>. Each is valid alone, but only one can be in the chain. The miner takes ${M.WINNER}, which pays more; once the block is accepted, ${M.LOSER} is invalid and dropped from every mempool.</p>
      <p>So a merchant should not trust a payment still in the mempool: the payer can race it with a higher-fee conflict. How deep is safe is Chapter 4.</p>`,
    cam: { target: [ST.mempool, 0.6, 0], az: -4, el: 50, dist: 62 }, lit: 'double', look: {}, scene: 'mempool',
    fig: 'The highest fee rates fill the block',
  },
];

export const PLATES = {
  nodes: { text: 'Every full node keeps the whole chain and checks every block and transaction itself.', facts: () => [['nodes', M.NODES]] },
  payment: { text: 'A payment, relayed from node to node until all have it.', facts: s => [['spread', `${Math.round(100 * M.ledgerAt(at(s, 'ledger')).spread)}%`]] },
  inputs: { text: 'Unspent outputs owned by Alice, each spent in full.', facts: () => U.ins.map(([w, v], i) => [`input ${i + 1}`, M.coins(v)]) },
  tx: { text: 'The transaction: references to the outputs it spends, Alice’s signatures, and the new outputs.', facts: () => [['in', M.coins(M.IN_SUM)], ['out', M.coins(M.OUT_SUM)], ['fee', M.coins(M.FEE)]] },
  outputs: { text: 'The new outputs: a payment to Bob, and change back to Alice.', facts: () => U.outs.map(([w, v]) => [esc(w), M.coins(v)]) },
  fee: { text: 'The fee: inputs minus outputs, collected by the miner who includes the transaction.', facts: () => [['fee', `${M.coins(M.FEE)} (${n0(M.FEE)} satoshis)`]] },
  code: { text: 'The unlocking script (blue: signature and public key) followed by the locking script.', facts: () => [['items', M.SCRIPT.length]] },
  stack: { text: 'The stack. The script succeeds if it ends with TRUE on top.', facts: s => { const k = M.scriptAt(at(s, 'script')).step; return [['step', `${k} of ${M.SCRIPT.length}`], ['op', k ? esc(M.SCRIPT[k - 1]) : '—']]; } },
  accounts: { text: 'Two accounts, each a balance and a nonce.', facts: s => { const a = M.accountAt(at(s, 'account')).applied; return [['Alice', `${M.coins(a ? M.AFTER.alice : M.ACCT.alice)}, nonce ${a ? M.AFTER.nonce : M.ACCT.nonce}`], ['Bob', M.coins(a ? M.AFTER.bob : M.ACCT.bob)]]; } },
  acctx: { text: 'A signed transfer, carrying the sender’s nonce.', facts: () => [['amount', M.coins(M.ACCT.send)], ['nonce', M.ACCT.nonce]] },
  replay: { text: 'The same signed transaction, sent again by someone else. Its nonce is used, so it is rejected.', facts: () => [['nonce', `${M.ACCT.nonce} (already used)`]] },
  header: { text: 'Bitcoin’s block header: six fields, 80 bytes.', facts: () => M.FIELDS.map(([f, b]) => [f, `${b} bytes`]) },
  hdrhash: { text: 'The block’s hash: SHA-256 applied twice to the 80 header bytes.', facts: () => [['genesis hash', `${M.GENESIS_HASH.slice(0, 16)}…`], ['matches published', G.ok ? 'yes' : 'no']] },
  chain: { text: 'Four blocks. Each header holds the previous header’s hash and its transactions’ Merkle root.', facts: () => [['latest hash', M.HDR.at(-1).hash.slice(0, 16)]] },
  prevs: { text: 'Previous-block hashes: the hash pointers that make the chain.', facts: () => M.HDR.slice(1).map((h, i) => [`block ${i + 2}`, h.prev.slice(0, 12)]) },
  edited: { text: 'One transaction changed after the fact: its block’s root and hash change, and the next pointer breaks.', facts: () => [['was', esc(M.BLOCKS[M.EDIT.b][M.EDIT.i])], ['now', esc(M.EDIT.to)]] },
  pool: { text: 'The mempool: valid transactions waiting to be included, each paying a fee rate in satoshis per vB.', facts: () => [['waiting', M.POOL.length]] },
  newblock: { text: `The next block: filled in order of fee rate until no more fit.`, facts: () => [['space', `${M.BLOCK.size} of ${M.CAP} vB`], ['fees', `${n0(M.BLOCK.fees)} sat`]] },
  double: { text: 'Two transactions spending the same output. The miner keeps the higher fee; the other becomes invalid.', facts: () => [['kept', M.WINNER], ['dropped', M.LOSER]] },
};
