// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every digest and count comes from model.js (SHA-256 computed in ../crypto.js).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const FC = M.FIRST_COLLISION;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Hash functions', sub: 'a fingerprint for any piece of data',
    body: `
      <p class="lede">A <b>cryptographic hash function</b> takes an input of any length and returns a short, fixed-length output, its <b>digest</b>. Every blockchain is built on one.</p>
      <p>Bitcoin uses <b>SHA-256</b>, published by the US National Institute of Standards and Technology (NIST) in 2001 and standardized in FIPS 180-2 in 2002. Its digest is always ${M.DIGEST_BITS} bits, written as ${M.HEX_DIGITS} hexadecimal digits (each digit is 4 bits).</p>
      ${pre(M.INPUTS.slice(0, 2).map((x, i) => `SHA-256("${x}") = ${M.DIGESTS[i]}`), { r: [0, 1] })}
      <p>The two inputs differ only in one capital letter, and the digests share nothing visible. A five-byte word and a ${M.bytesOf(M.INPUTS[2])}-byte payment note both come out as ${M.DIGEST_BITS} bits.</p>
      <p>This chapter is about what makes a hash function useful: what it must make hard (1.1), how hard (1.2), how SHA-256 works inside (1.3), and the three structures every blockchain builds from it: <b>hash pointers</b> (1.4), <b>Merkle trees</b> (1.5) and <b>commitments</b> (1.6).</p>`,
    cam: { target: [ST.hash, 2.0, 0], az: -4, el: 16, dist: 78 }, lit: 'sha', look: {}, scene: 'hash',
    fig: 'A message into SHA-256, a digest out',
  },
  {
    kicker: '1.1', title: 'What a hash must guarantee', sub: 'deterministic, fast, and hard to run backward',
    body: `
      <p class="lede">A hash function is <b>deterministic</b> (the same input always gives the same digest) and <b>fast</b> to compute. A cryptographic one adds three things that must be hard.</p>
      ${tbl(['property', 'hard to find…'], [
        ['<b>preimage resistance</b>', 'any input with a given digest <i>h</i>'],
        ['<b>second-preimage resistance</b>', 'a different input with the same digest as a given input'],
        ['<b>collision resistance</b>', 'any two different inputs with the same digest']])}
      <p>Collisions must exist: there are infinitely many inputs and only 2<sup>${M.DIGEST_BITS}</sup> digests. The guarantee is that nobody can <i>find</i> one.</p>
      <p>A good hash also shows the <b>avalanche effect</b>: change one bit of the input and each output bit flips with probability one half. In the figure, “${esc(M.AV[0])}” and “${esc(M.AV[1])}” differ in one character, and <b>${M.AV_FLIP} of the ${M.DIGEST_BITS} bits</b> of their digests differ, close to the ${M.DIGEST_BITS / 2} you would expect.</p>
      <p>That is why a digest works as a fingerprint: it reveals nothing about which part of the input changed, only that something did.</p>`,
    cam: { target: [ST.aval, 1.6, -1.6], az: -6, el: 38, dist: 42 }, lit: 'bits', look: {}, scene: 'aval',
    fig: 'One character changed, half the bits flipped',
  },
  {
    kicker: '1.2', title: 'How hard is hard?', sub: 'brute force and the birthday bound',
    body: `
      <p class="lede">For an ideal <i>n</i>-bit hash, the best attack is to try inputs at random.</p>
      <p>To hit one given digest (a preimage) takes about 2<sup><i>n</i></sup> tries: 2<sup>256</sup> ≈ 1.16 × 10<sup>77</sup> for SHA-256. To find <i>any</i> two inputs that collide takes only about 2<sup><i>n</i>/2</sup>, because every new digest can match any of the earlier ones. That is the <b>birthday bound</b>:</p>
      <div class="eq">${tex(String.raw`P(\text{collision among } k) \approx 1 - e^{-k(k-1)/2N}`)}</div>
      <p>With <i>N</i> = 365 birthdays, ${M.HALF_DAYS} people give a better-than-even chance that two share one. The figure uses a toy hash, the first ${M.TOY_BITS} bits of SHA-256 (<i>N</i> = ${n0(M.TOY_N)}). The chance passes one half at <i>k</i> = ${M.HALF_TOY}, about 1.18√<i>N</i>. Hashing “tx 0”, “tx 1”, … found the first real collision at try ${FC.tries}: “tx ${FC.a}” and “tx ${FC.b}” both start <code>${FC.h}</code>.</p>
      <p>For SHA-256, √<i>N</i> = 2<sup>128</sup> ≈ 3.4 × 10<sup>38</sup> tries, far beyond any computer. Weaker hashes have fallen: the first SHA-1 collision was published in 2017, and SHA-1 is no longer trusted for signatures.</p>`,
    cam: { target: [ST.bday, 3.9, -1], az: -2, el: 6, dist: 58 }, lit: 'bcurve', look: {}, scene: 'bday',
    fig: 'The chance of a collision as outputs pile up',
  },
  {
    kicker: '1.3', title: 'Inside SHA-256', sub: 'padding, blocks and a chaining value',
    body: `
      <p class="lede">SHA-256 reads its input in <b>${M.BLOCK_BITS}-bit blocks</b>. First the message is <b>padded</b>: a single 1 bit, then zeros, then the message length as a 64-bit number, so the total is a whole number of blocks.</p>
      <p>The figure’s message is ${M.LONG_BYTES} bytes long. With the padding (${M.PAD_BYTES} bytes) it fills ${M.LONG_BLOCKS} blocks of 64 bytes.</p>
      <p>A <b>chaining value</b> of eight 32-bit words starts at fixed constants <i>H</i><sub>0</sub>. The <b>compression function</b> mixes one block into it over ${M.ROUNDS} rounds of additions, rotations and bitwise logic, and passes the result on. The last chaining value is the digest.</p>
      ${pre(M.LONG_CHAIN.map((h, i) => `${i === 0 ? 'H0     ' : i === M.LONG_BLOCKS ? 'digest ' : `H${i}     `} ${h}`), { r: [M.LONG_BLOCKS], b: [0] })}
      <p>This design (Merkle–Damgård) means a hash of a huge file needs memory for only one block and one chaining value at a time. Bitcoin hashes twice, SHA-256 of SHA-256, for block headers and transaction IDs.</p>`,
    cam: { target: [ST.rounds, 2.4, 0], az: -4, el: 14, dist: 64 }, lit: 'chainval', look: {}, scene: 'rounds',
    fig: 'Blocks folded into a chaining value',
  },
  {
    kicker: '1.4', title: 'Hash pointers', sub: 'a chain that shows any edit',
    body: `
      <p class="lede">A <b>hash pointer</b> is a reference to data together with the hash of that data. Follow it, and you can check the data has not changed since the pointer was made.</p>
      <p>Link records with hash pointers and you get a <b>hash chain</b>: each record stores the hash of the record before it, and its own hash covers that stored value too. The figure chains ${M.RECORDS.length} records.</p>
      ${pre(M.RECORDS.map((r, i) => `${String(i + 1)}  prev ${(i ? M.CHAIN[i - 1] : '0'.repeat(64)).slice(0, 8)}  ${r.padEnd(18)} hash ${M.CHAIN[i].slice(0, 8)}`))}
      <p>Now someone edits record ${M.TAMPER.k + 1} to “${esc(M.TAMPER.to)}”. Its hash changes, so record ${M.brokenLink + 1}’s stored pointer no longer matches. To hide the edit, the forger must rewrite every later record as well, all the way to the newest one.</p>
      <p>So whoever remembers just the <b>latest hash</b> can detect a change anywhere in the history. Stuart Haber and W. Scott Stornetta used this to timestamp documents in 1991; a blockchain is a hash chain of blocks.</p>`,
    cam: { target: [ST.chain, 0.6, 0], az: -4, el: 44, dist: 96 }, lit: 'pointers', look: {}, scene: 'chain',
    fig: 'An edit breaks the next pointer',
  },
  {
    kicker: '1.5', title: 'Merkle trees', sub: 'one hash for many transactions, and short proofs',
    body: `
      <p class="lede">A <b>Merkle tree</b> (Ralph Merkle, 1979) hashes many items into one. Hash each item to get the leaves, then hash the leaves in pairs, then those hashes in pairs, up to a single <b>Merkle root</b>.</p>
      <p>The figure’s tree holds ${M.TXS.length} transactions in ${M.DEPTH} levels; its root starts <code>${M.ROOT.slice(0, 12)}</code>. Change any transaction and the root changes. (When a level has an odd number of hashes, Bitcoin pairs the last one with itself.)</p>
      <p>To prove “${esc(M.TXS[M.PROVE])}” is in the tree, you send only the <b>sibling hash at each level</b>: ${M.PROOF.length} hashes. The checker hashes the transaction, combines it with each sibling in turn, and compares the result with the root it already trusts. Here it matches.</p>
      ${tbl(['transactions', 'hashes in a proof'], M.SCALE.map(([n, k]) => [n0(n), k]))}
      <p>A proof grows with log<sub>2</sub> of the number of items. A light wallet keeps only block headers (each with its Merkle root) and asks for these short proofs: <b>simplified payment verification</b>, from the Bitcoin white paper.</p>`,
    cam: { target: [ST.merkle, 4.2, 0], az: -2, el: 10, dist: 70 }, lit: 'proof', look: {}, scene: 'merkle',
    fig: 'A Merkle tree and a three-hash proof',
  },
  {
    kicker: '1.6', title: 'Commitments', sub: 'seal a value now, open it later',
    body: `
      <p class="lede">A <b>commitment</b> lets you fix a value now without showing it, and prove later what it was. Publish <i>c</i> = H(salt ‖ value); later reveal the salt and the value, and anyone can rehash and compare.</p>
      <p>It must be <b>hiding</b> (<i>c</i> reveals nothing about the value) and <b>binding</b> (you cannot open it to a different value). Binding comes from collision resistance. Hiding needs the <b>random salt</b>: without it, anyone could hash “heads” and “tails” and see which matches.</p>
      ${pre([`H("heads")       = ${M.short(M.C_NOSALT[0], 16)}`, `H("tails")       = ${M.short(M.C_NOSALT[1], 16)}`, `H(salt+"heads")  = ${M.short(M.C_HASH, 16)}   published`, `H(salt+"tails")  = ${M.short(M.C_OTHER, 16)}`], { b: [2] })}
      <p>In the figure the committer seals “${M.COMMIT.guess}” with the salt <code>${M.COMMIT.salt}</code>, publishes the hash, and later reveals both; the verifier’s rehash matches.</p>
      <p>A related property, <b>puzzle-friendliness</b>, says there is no shortcut to an input whose hash lands in a target range other than trying many: exactly what proof of work relies on (Chapter 4).</p>`,
    cam: { target: [ST.commit, 2.2, 0], az: -4, el: 14, dist: 80 }, lit: 'commitment', look: {}, scene: 'commit',
    fig: 'A salted commitment, published then opened',
  },
];

export const PLATES = {
  input: { text: 'Any data at all: text, a file, a transaction. The hash function reads it as bytes.', facts: s => [['now', `${M.bytesOf(M.INPUTS[M.hashAt(at(s, 'hash')).k])} bytes`]] },
  sha: { text: 'SHA-256: deterministic, fast, and built so that its output looks random.', facts: () => [['block size', `${M.BLOCK_BITS} bits`], ['rounds', M.ROUNDS], ['output', `${M.DIGEST_BITS} bits`]] },
  digest: { text: 'The digest, the input’s fingerprint. Any change to the input changes it completely.', facts: s => [['digest starts', M.DIGESTS[M.hashAt(at(s, 'hash')).k].slice(0, 16)]] },
  bits: { text: 'The 256 bits of the two digests, compared one by one. Red bits differ.', facts: s => { const r = M.avAt(at(s, 'aval')).rows; return [['compared', `${r * M.AV_GRID} bits`], ['differ', M.flippedIn(r)], ['all 256', `${M.AV_FLIP} differ`]]; } },
  pair: { text: 'Two messages that differ in a single character.', facts: () => [['first', esc(M.AV[0])], ['second', esc(M.AV[1])]] },
  bcurve: { text: `The chance that among n outputs of a ${M.TOY_BITS}-bit hash, at least two are equal.`, facts: s => { const n = M.bdayAt(at(s, 'bday')).n; return [['n', n], ['chance', `${(100 * M.pApprox(n)).toFixed(1)}%`]]; } },
  half: { text: 'Where the chance passes one half: about 1.18 times the square root of the number of possible outputs.', facts: () => [['N', n0(M.TOY_N)], ['n for ½', M.HALF_TOY]] },
  first: { text: 'A real collision, found by hashing “tx 0”, “tx 1”, … and keeping the first 16 bits.', facts: () => [['inputs', `tx ${FC.a}, tx ${FC.b}`], ['shared 16 bits', FC.h], ['tries', FC.tries]] },
  blocks: { text: 'The message after padding: a 1 bit, zeros, and the length as a 64-bit number.', facts: () => [['message', `${M.LONG_BYTES} bytes`], ['padding', `${M.PAD_BYTES} bytes`], ['blocks', M.LONG_BLOCKS]] },
  compress: { text: `The compression function: ${M.ROUNDS} rounds mixing one ${M.BLOCK_BITS}-bit block into the chaining value.`, facts: s => [['round', M.roundsAt(at(s, 'rounds')).round]] },
  chainval: { text: 'Eight 32-bit words carried from block to block. It starts at fixed constants H₀; the last one is the digest.', facts: () => [['H₀ starts', M.LONG_CHAIN[0].slice(0, 16)], ['digest starts', M.LONG_CHAIN.at(-1).slice(0, 16)]] },
  records: { text: 'Each record holds its data and the hash of the record before it; its own hash covers both.', facts: () => [['records', M.RECORDS.length]] },
  pointers: { text: 'A hash pointer: where the previous record is, and what its hash was.', facts: () => [['latest hash', M.CHAIN.at(-1).slice(0, 16)]] },
  tamper: { text: 'An edit after the fact. It changes this record’s hash, and so breaks the next record’s pointer.', facts: () => [['edited to', esc(M.TAMPER.to)], ['new hash starts', M.CHAIN_T[M.TAMPER.k].slice(0, 8)]] },
  leaves: { text: 'The transactions, each hashed: the leaves of the tree.', facts: () => [['leaves', M.TXS.length]] },
  nodes: { text: 'Each node is the hash of its two children, joined.', facts: () => [['levels', M.DEPTH]] },
  root: { text: 'The Merkle root: one hash that changes if any transaction does. Bitcoin puts it in the block header.', facts: () => [['root starts', M.ROOT.slice(0, 16)]] },
  proof: { text: 'The proof for one transaction: one sibling hash per level. Rehash upward and compare with the root.', facts: () => [['proving', esc(M.TXS[M.PROVE])], ['hashes sent', M.PROOF.length], ['result', M.PROOF_OK ? 'matches the root' : 'does not match']] },
  committer: { text: 'The committer keeps the guess and a random salt secret until the reveal.', facts: () => [['guess', M.COMMIT.guess], ['salt', M.COMMIT.salt]] },
  commitment: { text: 'The commitment: H(salt + guess). Hiding (thanks to the salt) and binding (thanks to collision resistance).', facts: () => [['published', M.C_HASH.slice(0, 16)]] },
  verifier: { text: 'The verifier holds the commitment, and after the reveal rehashes salt + guess to check it.', facts: s => [['status', M.commitAt(at(s, 'commit')).check >= 1 ? 'matches' : 'waiting for the reveal']] },
};
