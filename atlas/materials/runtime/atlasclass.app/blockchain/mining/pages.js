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
    kicker: 'Chapter 4', title: 'Proof of work', sub: 'agreement bought with computation',
    body: `
      <p class="lede">Who gets to add the next block? If it were “whoever asks”, an attacker could make a million fake nodes and outvote everyone (a <b>Sybil attack</b>). Bitcoin instead asks for something that cannot be faked: <b>computation</b>.</p>
      <p>To make a block, a <b>miner</b> must find a header whose hash is below a <b>target</b>. Because hashes look random (and SHA-256 is puzzle-friendly, 1.6), the only way is to try: change the <b>nonce</b>, hash, compare, repeat.</p>
      <p>In the figure each try lands somewhere on the strip of all possible hashes. The target admits only hashes that start with ${M.ZEROS} zero hex digits, a chance of 1 in 16<sup>${M.ZEROS}</sup> = ${n0(M.EXPECT)} per try. This toy block was found on try ${n0(M.MINED[0].tries)}:</p>
      ${pre([`${M.MINED[0].data}${M.MINED[0].nonce}`, `→ ${M.MINED[0].hash}`], { r: [1] })}
      <p>Finding the nonce took ${n0(M.MINED[0].tries)} hashes; checking it takes one. That asymmetry is the point: a block is expensive to make and cheap to verify. The chapter covers difficulty (4.1), timing (4.2), retargeting (4.3), forks (4.4), attacks (4.5) and the reward that pays for it all (4.6).</p>`,
    cam: { target: [ST.pow - 4, 1.6, 0], az: -4, el: 22, dist: 90 }, lit: 'target', look: {}, scene: 'pow',
    fig: 'Tries landing on the strip of all hashes',
  },
  {
    kicker: '4.1', title: 'Target and difficulty', sub: 'how many tries a block takes',
    body: `
      <p class="lede">If a hash is a random number from 0 to 2<sup>256</sup> − 1, the chance one try lands below the target <i>T</i> is about <i>T</i>/2<sup>256</sup>. So a block takes on average</p>
      <div class="eq">${tex(String.raw`\text{expected tries} = \frac{2^{256}}{T}`)}</div>
      <p>Each extra required zero hex digit divides <i>T</i> by 16 and multiplies the work by 16. The figure mined ${M.NBLK} toy blocks with ${M.ZEROS} zeros: the tries were ${M.MINED.map(m => n0(m.tries)).join(', ')}, averaging ${n0(Math.round(M.MEAN_TRIES))} against the expected ${n0(M.EXPECT)}. Each try is a fresh coin flip, so some blocks are quick and some take many times the average.</p>
      <p>Bitcoin states the target in the header’s 4-byte <b>bits</b> field. <b>Difficulty</b> <i>D</i> compares it with the easiest target allowed (difficulty 1, bits 0x1d00ffff), which takes about 2<sup>32</sup> ≈ ${n0(Math.round(M.D1_TRIES / 1e6) * 1e6)} tries. At difficulty <i>D</i>, a block takes about <i>D</i> × 2<sup>32</sup> hashes.</p>
      <p>Mining today is done by special chips (ASICs) that only compute double SHA-256, organized in <b>pools</b> that split the reward by the work each member shows.</p>`,
    cam: { target: [ST.tries, 3.8, -1], az: -2, el: 6, dist: 52 }, lit: 'triebars', look: {}, scene: 'tries',
    fig: 'Six toy blocks, mined: tries per block',
  },
  {
    kicker: '4.2', title: 'Block times are random', sub: 'an exponential wait',
    body: `
      <p class="lede">Millions of independent tries per second, each with a tiny chance, make a <b>Poisson process</b>: blocks arrive at random at an average rate. The wait for the next block is <b>exponential</b>.</p>
      <div class="eq">${tex(String.raw`P(\text{wait} > t) = e^{-t/${M.MEAN}}`)}</div>
      <p>With a mean of ${M.MEAN} minutes, the chance of waiting more than 30 minutes is e<sup>−3</sup> ≈ ${pc(M.P30)}, so it happens several times a day. A block within a minute of the last has chance 1 − e<sup>−0.1</sup> ≈ ${pc(M.P1)}. Half of all waits are shorter than ${M.MEDIAN.toFixed(1)} minutes (${M.MEAN} ln 2), the median.</p>
      <p>The process has no memory: if no block has come for 20 minutes, the expected wait from now is still ${M.MEAN} minutes. Miners are not “close” to a block; every try starts fresh.</p>
      <p>That randomness is what makes the lottery fair: a miner with 5% of the hash power finds about 5% of the blocks, without anyone coordinating whose turn it is.</p>`,
    cam: { target: [ST.expo, 3.4, -1], az: -2, el: 6, dist: 50 }, lit: 'tail', look: {}, scene: 'expo',
    fig: 'Minutes to the next block',
  },
  {
    kicker: '4.3', title: 'Retargeting', sub: 'keeping blocks ten minutes apart',
    body: `
      <p class="lede">More miners means more hashes per second, so blocks come faster. Every ${n0(M.WINDOW)} blocks, each node recomputes the target so the next ${n0(M.WINDOW)} blocks should take two weeks (${n0(M.WINDOW)} × ${M.MEAN} minutes = ${n0(M.WINDOW_MIN)} minutes).</p>
      <div class="eq">${tex(String.raw`D_\text{new} = D_\text{old} \times \frac{${M.WINDOW_MIN.toLocaleString('en-US').replace(',', '{,}')}\ \text{min}}{\text{actual minutes}}`)}</div>
      <p>The actual minutes are those the last ${n0(M.WINDOW)} blocks took. The change is clamped to a factor of ${M.CLAMP} either way. In the figure, hash power rises by a quarter in window 3: blocks come every ${W[2].interval.toFixed(0)} minutes. The retarget raises the difficulty to ${W[3].d.toFixed(2)} and the interval is back to ${W[3].interval.toFixed(0)}. When hash power falls to ${M.POWER[5]} of the start in window 6, blocks slow to ${W[5].interval.toFixed(1)} minutes until the next retarget.</p>
      ${tbl(['window', 'hash power', 'difficulty', 'minutes per block'], W.map((w, i) => [i + 1, `×${w.h}`, w.d.toFixed(2), w.interval.toFixed(1)]))}
      <p>Every node computes the same new target from the timestamps in the chain, so no one has to announce it.</p>`,
    cam: { target: [ST.retarget, 3.4, -1], az: -2, el: 6, dist: 52 }, lit: 'interval', look: {}, scene: 'retarget',
    fig: 'Difficulty catching up with hash power',
  },
  {
    kicker: '4.4', title: 'Forks and the heaviest chain', sub: 'two blocks at once',
    body: `
      <p class="lede">Sometimes two miners find a block at the same height within seconds. Each block spreads through part of the network, and nodes disagree about the newest block: a <b>fork</b>.</p>
      <p>The rule that settles it: follow the chain with the <b>most accumulated work</b> (informally, the longest chain). Miners keep mining on the block they saw first. When the next block is found on top of A, A’s branch has more work, and every node switches to it.</p>
      <p>Block B becomes <b>stale</b> (often called orphaned). Its miner loses the reward, and its transactions return to the mempool; most were also in A and are already confirmed.</p>
      <p>So the newest block is not yet final. Each block built on top makes a switch less likely; a block’s depth is its number of <b>confirmations</b>.</p>
      <p>A rule change old nodes still accept is a <b>soft fork</b> (SegWit, 2017); one they reject is a <b>hard fork</b>, which can split a chain.</p>`,
    cam: { target: [ST.fork + 3, 0.6, 0], az: -4, el: 44, dist: 76 }, lit: 'blockB', look: {}, scene: 'fork',
    fig: 'A fork settled by the next block',
  },
  {
    kicker: '4.5', title: 'Confirmations and the 51% attack', sub: 'how deep is safe?',
    body: `
      <p class="lede">To reverse a payment, an attacker must privately build a longer chain that leaves it out, starting from before it, and overtake the honest chain. With a share <i>q</i> of the hash power against the honest <i>p</i> = 1 − <i>q</i>, the race is a random walk.</p>
      <p>If <i>q</i> &lt; <i>p</i>, the chance of ever catching up from <i>z</i> blocks behind is (<i>q</i>/<i>p</i>)<sup><i>z</i></sup>; the Bitcoin white paper adds the attacker’s progress while the merchant waits and gets this table for <i>q</i> = 0.1:</p>
      ${tbl(['z', 'P(attacker catches up)'], M.QTABLE.map(([z, p]) => [z, p.toFixed(7)]))}
      <p>The odds fall exponentially with each confirmation. To get under 0.1%, a merchant needs <i>z</i> = ${M.Z01[0][1]} against 10% of the hash power and <i>z</i> = ${M.Z01[1][1]} against 30%. The common rule of thumb is 6 confirmations, about an hour.</p>
      <p>If <i>q</i> ≥ ½, the attacker always catches up eventually: a <b>51% attack</b>. Even then, it can only reverse or censor its own and others’ recent transactions; it cannot forge signatures to spend other people’s coins.</p>`,
    cam: { target: [ST.race, 3.8, -1], az: -2, el: 6, dist: 50 }, lit: 'odds', look: {}, scene: 'race',
    fig: 'The attacker’s odds by depth',
  },
  {
    kicker: '4.6', title: 'Rewards and the supply', sub: 'why anyone mines',
    body: `
      <p class="lede">The first transaction in each block, the <b>coinbase</b>, has no inputs: it pays the miner the <b>block subsidy</b> (new coins) plus all the block’s fees.</p>
      <p>The subsidy started at 50 coins and halves every ${n0(M.HALVING)} blocks, about every ${M.YEARS_PER_ERA.toFixed(0)} years: to ${M.HALVINGS.map(([y, s]) => `${s} in ${y}`).join(', ')}. Summing every era in whole satoshis (each halving rounds down) gives the total that will ever exist:</p>
      ${pre([`${M.supplyStr} coins`], { b: [0] })}
      <p>just under 21 million. The subsidy reaches zero after ${M.ERAS.length - 1} halvings, around the year 2140; after that, miners are paid by fees alone.</p>
      <p>The reward is what makes honest mining the best strategy: a miner with most of the hash power earns more by extending the chain than by attacking it, since an attack would undermine the value of its own rewards. New coins can be spent only after 100 more blocks, so a reward from a block that ends up stale is never spent.</p>`,
    cam: { target: [ST.supply - 0.5, 3.6, -1], az: -2, el: 6, dist: 70 }, lit: 'subsidy', look: {}, scene: 'supply',
    fig: 'The subsidy halving, the supply leveling off',
  },
];

export const PLATES = {
  miner: { text: 'A miner: builds a header, then hashes it with nonce after nonce.', facts: s => [['nonce', M.TRIES[M.powAt(at(s, 'pow')).k].nonce]] },
  hashes: { text: 'Every possible hash, smallest to largest. Each try lands somewhere at random.', facts: s => [['this try', `${M.TRIES[M.powAt(at(s, 'pow')).k].hash.slice(0, 12)}…`]] },
  target: { text: `The target: only hashes below it count. Here, 1 in ${n0(M.EXPECT)} tries.`, facts: () => [['zeros needed', M.ZEROS], ['chance per try', `1 in ${n0(M.EXPECT)}`]] },
  triebars: { text: 'How many nonces each toy block took. Each try is independent, so the counts vary widely.', facts: () => M.MINED.map((m, i) => [`block ${i + 1}`, n0(m.tries)]) },
  expect: { text: 'The expected number of tries: 16 for each required zero hex digit.', facts: () => [['expected', n0(M.EXPECT)], ['average here', n0(Math.round(M.MEAN_TRIES))]] },
  density: { text: `The exponential density of the wait for the next block, mean ${M.MEAN} minutes.`, facts: () => [['median', `${M.MEDIAN.toFixed(1)} min`]] },
  tail: { text: 'The shaded area: the chance of waiting longer than t.', facts: s => { const x = M.expoAt(at(s, 'expo')).x; return [['t', `${x.toFixed(0)} min`], ['chance', pc(M.pLonger(x))]]; } },
  interval: { text: 'Minutes per block in each window of 2016 blocks.', facts: () => W.map((w, i) => [`window ${i + 1}`, `${w.interval.toFixed(1)} min`]) },
  power: { text: 'Total hash power, relative to the first window.', facts: () => M.POWER.map((h, i) => [`window ${i + 1}`, `×${h}`]) },
  mainchain: { text: 'The agreed chain up to the fork.', facts: () => [['height', M.FORK_H]] },
  blockA: { text: 'Block A: the branch that gets the next block, and so wins.', facts: () => [['status', 'in the chain']] },
  blockB: { text: 'Block B: valid, but on the branch with less work. Its transactions go back to the mempool.', facts: () => [['status', 'stale']] },
  next: { text: 'The next block, built on A: A’s branch now has more accumulated work.', facts: () => [['height', M.FORK_H + 2]] },
  odds: { text: 'Nakamoto’s formula: the chance an attacker with share q ever overtakes from z blocks behind.', facts: s => { const z = Math.round(M.raceAt(at(s, 'race')).z); return M.QS.map(q => [`q = ${q}, z = ${z}`, M.catchUp(q, z).toFixed(6)]); } },
  zdot: { text: 'The merchant’s chosen depth: how many blocks on top of the payment.', facts: s => [['z', Math.round(M.raceAt(at(s, 'race')).z)]] },
  subsidy: { text: 'New coins per block: 50, halving every 210,000 blocks.', facts: () => M.ERAS.slice(0, 6).map((e, i) => [`era ${i + 1}`, e.sub / M.SAT]) },
  total: { text: 'All coins ever issued, summed in whole satoshis.', facts: () => [['limit', M.supplyStr]] },
};
