// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every point, key and signature comes from model.js (computed on the toy curve by ../crypto.js).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const at = (s, k) => M.T(s, k);
const pt = M.ptText;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Keys and signatures', sub: 'proving who you are without a password',
    body: `
      <p class="lede">On a blockchain, an account is controlled by whoever holds its <b>private key</b>. There is no bank to call and no password reset. Spending means producing a <b>digital signature</b> that only the private key could make.</p>
      <p>Each private key <i>d</i> (a random ${M.KEY_BYTES * 8}-bit number) has a matching <b>public key</b> <i>Q</i>, computed from it. Computing <i>Q</i> from <i>d</i> is easy; getting <i>d</i> back from <i>Q</i> is infeasible. So <i>Q</i> can be published while <i>d</i> stays secret.</p>
      <p>Signing combines a message with <i>d</i>. Anyone holding the message, the signature and <i>Q</i> can check it, without learning <i>d</i>. Change the message by one character and the old signature fails.</p>
      <p>This chapter builds the arithmetic behind it: elliptic curves over the real numbers (2.2) and over a finite field (2.3), the ECDSA signature (2.4), the mistake that leaks a key (2.5), and how a public key becomes an address (2.6) and a key becomes a recovery phrase (2.7). Section 2.1 sets out the idea of public-key cryptography.</p>`,
    cam: { target: [ST.pair, 1.0, 0], az: -4, el: 30, dist: 60 }, lit: 'privkey', look: {}, scene: 'pair',
    fig: 'A key pair, a signature, a check',
  },
  {
    kicker: '2.1', title: 'Public-key cryptography', sub: 'two keys, one secret',
    body: `
      <p class="lede">In <b>symmetric</b> cryptography both sides share one secret key. That works for two friends, not for a network of strangers. <b>Public-key</b> (asymmetric) cryptography gives each user two keys.</p>
      ${tbl(['', 'uses the private key', 'uses the public key'], [['<b>signature</b>', 'sign', 'verify'], ['<b>encryption</b>', 'decrypt', 'encrypt']])}
      <p>Whitfield Diffie and Martin Hellman published the idea in 1976; RSA (Rivest, Shamir, Adleman) followed in 1977. Elliptic-curve cryptography, proposed independently by Neal Koblitz and Victor Miller in 1985, gets the same security from much smaller keys.</p>
      <p>Blockchains use public keys for <b>signatures</b>, not encryption: transactions are public, and what matters is proving that the owner authorized them. A signature scheme must be <b>unforgeable</b>: seeing many signed messages must not let anyone sign a new one.</p>
      <p>Bitcoin and Ethereum both use the curve <b>secp256k1</b>. Bitcoin signs with ECDSA, and since the Taproot upgrade of November 2021 also with Schnorr signatures (BIP 340).</p>`,
    cam: { target: [ST.pair, 1.0, 0], az: 18, el: 38, dist: 64 }, lit: 'verifier', look: {}, scene: 'pair',
    fig: 'Sign with the private key, check with the public',
  },
  {
    kicker: '2.2', title: 'Adding points on a curve', sub: 'y² = x³ + 7 over the real numbers',
    body: `
      <p class="lede">An <b>elliptic curve</b> here is the set of points with <i>y</i>² = <i>x</i>³ + <i>ax</i> + <i>b</i>. secp256k1 uses <i>a</i> = 0, <i>b</i> = ${M.B}. Its points can be <b>added</b>, by a rule that is pure geometry.</p>
      <p>Draw the line through <i>P</i> and <i>Q</i>. A cubic meets a line in three points, so the line hits the curve once more. Reflect that third point in the <i>x</i>-axis: the result is <i>P</i> + <i>Q</i>.</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{y_Q - y_P}{x_Q - x_P},\quad x_R = \lambda^2 - x_P - x_Q,\quad y_R = \lambda(x_P - x_R) - y_P`)}</div>
      <p>To add a point to itself, use the tangent line instead (λ = 3<i>x</i>²/2<i>y</i>). A vertical line meets the curve at no third point; its sum is a special <b>point at infinity</b>, <i>O</i>, which acts as zero.</p>
      <p>With this rule the points form a <b>group</b>: addition is associative, <i>O</i> is the identity, and each point (<i>x</i>, <i>y</i>) has an inverse (<i>x</i>, −<i>y</i>). Adding a point to itself <i>k</i> times gives <b><i>k</i>·<i>P</i></b>.</p>`,
    cam: { target: [ST.real, 6.6, -1], az: 0, el: 4, dist: 44 }, lit: 'sum', look: {}, scene: 'real',
    fig: 'The chord rule: P + Q',
  },
  {
    kicker: '2.3', title: 'Curves over a finite field', sub: 'the same rule, mod p',
    body: `
      <p class="lede">Cryptography needs exact arithmetic, so the curve is taken <b>modulo a prime</b> <i>p</i>: <i>x</i> and <i>y</i> are whole numbers from 0 to <i>p</i> − 1, and the same addition formulas are computed mod <i>p</i>.</p>
      <p>The figure uses <i>p</i> = ${M.FP}. The curve <i>y</i>² ≡ <i>x</i>³ + 7 (mod ${M.FP}) has ${M.NPTS} points, plus <i>O</i>: a group of ${M.ORDER}. Since ${M.ORDER} is prime, any point but <i>O</i> generates the whole group. Take <i>G</i> = ${pt(M.G)}; then <i>G</i>, 2<i>G</i>, 3<i>G</i>, … visit every point and return to <i>O</i> at ${M.GORD}<i>G</i>.</p>
      <p>A <b>private key</b> is a number <i>d</i>; the <b>public key</b> is <i>Q</i> = <i>d</i>·<i>G</i>. Here <i>d</i> = ${M.PRIV} gives <i>Q</i> = ${pt(M.PUB)}. The hops look random, and recovering <i>d</i> from <i>Q</i> is the <b>discrete logarithm problem</b>.</p>
      <p>With ${M.ORDER} points you could just try every <i>d</i>. On secp256k1, <i>p</i> = 2<sup>256</sup> − 2<sup>32</sup> − 977 and the group has about ${M.N256_SCI} points; the best known attacks need about 2<sup>128</sup> steps. Computing <i>d</i>·<i>G</i> forward is fast (by doubling and adding, a few hundred point operations); going back is not.</p>`,
    cam: { target: [ST.field, 6.9, -1], az: 0, el: 4, dist: 42 }, lit: 'hops', look: {}, scene: 'field',
    fig: `k·G hopping among the points mod ${M.FP}`,
  },
  {
    kicker: '2.4', title: 'ECDSA', sub: 'signing and verifying, step by step',
    body: `
      <p class="lede">The <b>Elliptic Curve Digital Signature Algorithm</b> signs the hash <i>z</i> of a message with the private key <i>d</i>, using a fresh secret random number, the <b>nonce</b> <i>k</i>. All arithmetic on numbers is mod <i>n</i>, the size of the group.</p>
      <div class="eq">${tex(String.raw`R = k\cdot G,\quad r = x_R \bmod n,\quad s = k^{-1}(z + r\,d) \bmod n`)}</div>
      <p>The signature is the pair (<i>r</i>, <i>s</i>). To verify with the public key <i>Q</i>, compute</p>
      <div class="eq">${tex(String.raw`u_1 = z\,s^{-1},\quad u_2 = r\,s^{-1},\quad X = u_1 G + u_2 Q`)}</div>
      <p>and accept if <i>x</i><sub>X</sub> mod <i>n</i> = <i>r</i>. It works because <i>u</i><sub>1</sub><i>G</i> + <i>u</i><sub>2</sub><i>dG</i> = <i>s</i><sup>−1</sup>(<i>z</i> + <i>rd</i>)<i>G</i> = <i>kG</i> = <i>R</i>.</p>
      <p>In the figure (<i>n</i> = ${M.n}), “${esc(M.MSG)}” hashes to <i>z</i> = ${M.SIG.z}. With <i>d</i> = ${M.PRIV} and <i>k</i> = ${M.NONCE}, the signature is (${M.SIG.r}, ${M.SIG.s}), and the check finds <i>X</i> = ${pt(M.VER.X)} = <i>R</i>. The same signature on “${esc(M.FORGED)}” fails: its <i>z</i> is ${M.VER_FORGED.z}, and <i>X</i> lands elsewhere.</p>`,
    cam: { target: [ST.ecdsa, 3.2, -1], az: 0, el: 6, dist: 60 }, lit: 'working', look: {}, scene: 'ecdsa',
    fig: 'An ECDSA signature, made and checked',
  },
  {
    kicker: '2.5', title: 'Never reuse a nonce', sub: 'two signatures, one leaked key',
    body: `
      <p class="lede">ECDSA is only as secret as its nonce. If the same <i>k</i> signs two different messages, anyone can solve for the private key.</p>
      <p>Same <i>k</i> means the same <i>R</i>, so both signatures share <i>r</i>, a giveaway. Subtracting the two equations <i>s</i><sub>1</sub><i>k</i> = <i>z</i><sub>1</sub> + <i>rd</i> and <i>s</i><sub>2</sub><i>k</i> = <i>z</i><sub>2</sub> + <i>rd</i> removes <i>d</i>:</p>
      <div class="eq">${tex(String.raw`k = \frac{z_1 - z_2}{s_1 - s_2},\qquad d = \frac{s_1 k - z_1}{r} \pmod n`)}</div>
      ${pre(M.REUSE_LINES.map(([a, b]) => `${a.padEnd(26)} ${b}`), { r: [M.REUSE_LINES.length - 1] })}
      <p>In the figure, Alice signs “${esc(M.MSG)}” and “${esc(M.MSG2)}” both with <i>k</i> = ${M.NONCE}. The algebra gives back <i>k</i> = ${M.K_REC} and <i>d</i> = ${M.D_REC}, her real private key.</p>
      <p>This is not hypothetical: in 2010 researchers showed that Sony signed PlayStation 3 software with the same nonce every time, and recovered its signing key. Modern wallets derive <i>k</i> deterministically from the key and the message (RFC 6979), so it never repeats for different messages.</p>`,
    cam: { target: [ST.reuse, 2.2, 0], az: 0, el: 16, dist: 52 }, lit: 'recover', look: {}, scene: 'reuse',
    fig: 'The same nonce twice gives away the key',
  },
  {
    kicker: '2.6', title: 'From public key to address', sub: 'hash it, shorten it, check it',
    body: `
      <p class="lede">An <b>address</b> is a short identifier derived from a public key by hashing. People pay to it; only the matching private key can spend from it.</p>
      ${tbl(['Bitcoin (legacy P2PKH)', 'size'], M.BTC_STEPS.map(([a, b, c], i) => [`${esc(a)}: ${esc(c)}`, `${i === M.BTC_STEPS.length - 1 ? `up to ${b} characters` : `${b} bytes`}`]))}
      <p>The compressed public key is ${M.PUB_COMPRESSED} bytes (the full point is ${M.PUB_FULL}). Hashing with SHA-256 then RIPEMD-160 gives a 20-byte <b>public-key hash</b>. A version byte and a 4-byte <b>checksum</b> are added, and <b>Base58</b> (digits and letters without 0, O, I and l, which look alike) writes it out. A mistyped address fails the checksum instead of sending coins nowhere.</p>
      ${tbl(['Ethereum', 'size'], M.ETH_STEPS.map(([a, b, c], i) => [`${esc(a)}: ${esc(c)}`, `${b} ${i === M.ETH_STEPS.length - 1 ? 'characters' : 'bytes'}`]))}
      <p>Ethereum hashes the ${M.ETH_STEPS[0][1]}-byte public key with Keccak-256 and keeps the last 20 bytes, written as <code>0x</code> and 40 hex digits.</p>
      <p>Hashing the key has a bonus: until the owner first spends, the public key itself is not on the chain, only its hash.</p>`,
    cam: { target: [ST.addr, 1.2, 1.0], az: -4, el: 50, dist: 84 }, lit: 'btc', look: {}, scene: 'addr',
    fig: 'A public key hashed into an address',
  },
  {
    kicker: '2.7', title: 'Recovery phrases', sub: 'a private key you can write down',
    body: `
      <p class="lede">Wallets turn randomness into a list of words (BIP 39), so a person can back up every key in the wallet on paper.</p>
      <p>Start from ${M.ENT} random bits of <b>entropy</b>. Append a checksum: the first ${M.CS} bits (${M.ENT} ÷ 32) of SHA-256 of the entropy. The ${M.ENT + M.CS} bits are cut into ${M.WORDS} groups of ${M.WORD_BITS} bits, and each group, a number from 0 to ${M.WORDLIST - 1}, picks a word from a fixed list of ${M.WORDLIST}.</p>
      ${pre([`entropy   ${M.ENT_HEX}`, `checksum  ${M.CHECK_BITS}`, `indices   ${M.WORD_IDX.join(' ')}`], { r: [1] })}
      <p>The figure’s example (made up, not anyone’s wallet) gives the word indices above. 256 bits of entropy plus 8 checksum bits make 24 words instead.</p>
      <p>The phrase is turned into a seed (PBKDF2 with SHA-512, 2,048 rounds), and the seed into as many private keys as the wallet needs. Whoever sees the phrase controls all of them, which is why it is never typed into a website.</p>`,
    cam: { target: [ST.seed, 0.4, -0.6], az: -4, el: 50, dist: 46 }, lit: 'checksum', look: {}, scene: 'seed',
    fig: `${M.ENT} bits and a checksum, cut into ${M.WORDS} words`,
  },
];

export const PLATES = {
  privkey: { text: `The private key: a random number between 1 and n − 1. Whoever knows it controls the account.`, facts: () => [['size', `${M.KEY_BYTES * 8} bits`], ['shared with', 'nobody']] },
  pubkey: { text: 'The public key: the private key times the generator point. Safe to publish.', facts: () => [['compressed', `${M.PUB_COMPRESSED} bytes`], ['full', `${M.PUB_FULL} bytes`]] },
  signer: { text: 'Signing: the message’s hash and the private key (and a secret nonce) make the signature.', facts: () => [['message', esc(M.MSG)]] },
  verifier: { text: 'Verifying: anyone with the message, the signature and the public key can check it.', facts: s => [['status', M.pairAt(at(s, 'pair')).check > 0.9 ? 'valid' : 'waiting']] },
  realcurve: { text: `y² = x³ + ${M.B} over the real numbers: the shape that the finite-field version is built on.`, facts: () => [['a', 0], ['b', M.B]] },
  chord: { text: 'A line through two points of the curve meets it in exactly one more point.', facts: s => [['slope λ', M.realAt(at(s, 'real')).l.toFixed(3)]] },
  pq: { text: 'The two points being added.', facts: s => { const r = M.realAt(at(s, 'real')); return [['P', `(${r.P[0].toFixed(2)}, ${r.P[1].toFixed(2)})`], ['Q', `(${r.Q[0].toFixed(2)}, ${r.Q[1].toFixed(2)})`]]; } },
  sum: { text: 'P + Q: the third point on the line, reflected in the x-axis.', facts: s => { const r = M.realAt(at(s, 'real')); return [['P + Q', `(${r.sum[0].toFixed(2)}, ${r.sum[1].toFixed(2)})`]]; } },
  points: { text: `Every (x, y) with y² ≡ x³ + 7 (mod ${M.FP}).`, facts: () => [['points', M.NPTS], ['group size', `${M.ORDER} (with O)`]] },
  gen: { text: 'The generator: everyone uses the same one. Its multiples run through the whole group.', facts: () => [['G', pt(M.G)], ['order', M.GORD]] },
  hops: { text: 'k·G built by repeated addition. Each hop lands somewhere that looks unrelated to the last.', facts: s => { const k = M.fieldAt(at(s, 'field')).k; return [['k', k], ['k·G', pt(M.MULTS[k])]]; } },
  pubpt: { text: 'The public key Q = d·G. Finding d from Q is the discrete logarithm problem.', facts: () => [['d (secret)', M.PRIV], ['Q', pt(M.PUB)]] },
  working: { text: 'ECDSA on the toy curve: every number below is computed, mod n.', facts: () => [['n', M.n], ['z', M.SIG.z], ['(r, s)', `(${M.SIG.r}, ${M.SIG.s})`]] },
  sigpts: { text: 'The points involved: G, the public key Q, the nonce point R, and the verifier’s X, which must equal R.', facts: () => [['R', pt(M.SIG.R)], ['X', pt(M.VER.X)]] },
  sigtok: { text: 'The signature that travels with the transaction.', facts: () => [['r', M.SIG.r], ['s', M.SIG.s]] },
  twosigs: { text: 'Two signatures by the same key with the same nonce: the identical r gives it away.', facts: () => [['r, both', M.SIG.r], ['s₁, s₂', `${M.SIG.s}, ${M.SIG2.s}`]] },
  recover: { text: 'Two linear equations in k and d, solved mod n.', facts: () => [['k', M.K_REC], ['d', M.D_REC]] },
  leaked: { text: 'The private key, recovered from public data. Every coin it controls can now be taken.', facts: () => [['d', M.D_REC]] },
  btc: { text: 'Bitcoin’s legacy address: SHA-256, then RIPEMD-160, a version byte, a checksum, Base58.', facts: () => M.BTC_STEPS.map(([a, b]) => [esc(a), b]) },
  eth: { text: 'Ethereum’s address: the last 20 bytes of the Keccak-256 hash of the public key.', facts: () => M.ETH_STEPS.map(([a, b]) => [esc(a), b]) },
  entropy: { text: `${M.ENT} random bits: the secret everything else is derived from.`, facts: () => [['hex', M.ENT_HEX.slice(0, 16) + '…']] },
  checksum: { text: `The first ${M.CS} bits of SHA-256(entropy): a mistyped word is usually caught.`, facts: () => [['bits', M.CHECK_BITS]] },
  words: { text: `${M.WORDS} groups of ${M.WORD_BITS} bits, each the index of a word in a list of ${M.WORDLIST}.`, facts: s => [['shown', `${M.seedAt(at(s, 'seed')).words} of ${M.WORDS}`]] },
};
