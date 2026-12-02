// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const R = M.RSA;
const neg = x => (x < 0 ? `(−${-x})` : String(x));

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Number theory', sub: 'the integers, divided',
    body: `
      <p class="lede">It is ${M.START} o’clock. In ${M.ADD} hours it will be ${M.END} o’clock, not ${M.START + M.ADD}. A clock counts <b>modulo 12</b>: it keeps only the remainder after dividing by 12.</p>
      <div class="eq">${tex(`${M.START} + ${M.ADD} = ${M.START + M.ADD} \\equiv ${M.END} \\pmod{12}`)}</div>
      <p>The same arithmetic tells you that ${M.DAYS_AHEAD} days after a Monday is a ${M.DAY_AFTER}, because ${M.DAYS_AHEAD} = 7 · ${Math.floor(M.DAYS_AHEAD / 7)} + ${M.mod(M.DAYS_AHEAD, 7)}: whole weeks change nothing, and the ${M.mod(M.DAYS_AHEAD, 7)} left over move the day on.</p>
      <p>Number theory studies the integers through divisibility and remainders. Once called the purest of mathematics, it now secures nearly every connection on the internet: the RSA system at the end of this chapter is built entirely from these ideas.</p>
      <p>The chapter covers divisibility and primes (5.1), the greatest common divisor and Euclid’s algorithm (5.2), modular arithmetic (5.3), inverses and Fermat’s little theorem (5.4), and RSA (5.5).</p>`,
    cam: cam('open'), lit: 'hand', look: {}, scene: 'open',
    fig: 'Arithmetic mod 12',
  },
  {
    kicker: '5.1', title: 'Divisibility and primes', sub: 'the sieve of Eratosthenes',
    body: `
      <p class="lede">For integers <i>a</i> ≠ 0 and <i>b</i>, <i>a</i> <b>divides</b> <i>b</i>, written ${t('a \\mid b')}, if ${t('b = ak')} for some integer <i>k</i>. Then <i>a</i> is a <b>divisor</b> (factor) of <i>b</i> and <i>b</i> a <b>multiple</b> of <i>a</i>.</p>
      <p><b>The division algorithm.</b> For any integer <i>a</i> and positive <i>d</i> there are unique <i>q</i> and <i>r</i> with ${t('a = dq + r')} and ${t('0 \\le r < d')}. The remainder <i>r</i> is ${t('a \\bmod d')}.</p>
      <p>An integer <i>p</i> &gt; 1 is <b>prime</b> if its only positive divisors are 1 and <i>p</i>; otherwise it is <b>composite</b>. 1 is neither.</p>
      <p><b>The fundamental theorem of arithmetic:</b> every integer greater than 1 is a product of primes in exactly one way, up to order. ${[360, 1001, 2026].map(n => `${n} = ${M.factor(n).join(' · ')}`).join('; ')}.</p>
      <p><b>The sieve of Eratosthenes</b> finds the primes up to <i>n</i>: cross out the multiples of 2 (but not 2), then of the next number left, 3, then 5, and so on. Whatever survives is prime. It is enough to sieve with primes up to ${t('\\sqrt{n}')}, because a composite number has a factor no larger than its square root. For <i>n</i> = ${M.SIEVE_N} that means ${M.SIEVERS.join(', ')}, and ${M.PRIMES.length} primes survive:</p>
      <p>${M.PRIMES.join(', ')}.</p>
      <p>There are infinitely many primes (Euclid, Chapter 2), but they thin out: the <b>prime number theorem</b> says that near <i>x</i> about 1 in ${t('\\ln x')} numbers is prime.</p>`,
    cam: cam('sieve'), lit: 'sieve', look: {}, scene: 'sieve',
    fig: 'The sieve of Eratosthenes',
  },
  {
    kicker: '5.2', title: 'The greatest common divisor', sub: 'Euclid’s algorithm',
    body: `
      <p class="lede">The <b>greatest common divisor</b> ${t('\\gcd(a, b)')} is the largest integer dividing both <i>a</i> and <i>b</i>. Two numbers with gcd 1 are <b>relatively prime</b>.</p>
      <p>Listing divisors is slow for large numbers. <b>Euclid’s algorithm</b> (Elements, Book VII, c. 300 BCE) is fast, and rests on one fact: ${t('\\gcd(a, b) = \\gcd(b, a \\bmod b)')}, since anything dividing <i>a</i> and <i>b</i> also divides ${t('a - qb')}. Divide, keep the remainder, repeat until it is 0:</p>
      ${tbl(['step', 'division', 'remainder'], M.STEPS.map(([a, b, q, r], i) => [i + 1, `${a} = ${q} · ${b} + ${r}`, r]))}
      <p>The last nonzero remainder is the gcd: ${t(`\\gcd(${M.GA}, ${M.GB}) = ${M.GCD}`)}.</p>
      <p>The figure draws it as geometry. From a ${M.GA} by ${M.GB} rectangle cut the largest squares that fit (two ${M.GB}s), then from what is left (${M.STEPS[0][3]} by ${M.GB}) the largest squares again, and so on. The squares that finally fit exactly have side ${M.GCD}, and ${M.GCD} squares tile the whole rectangle.</p>
      <p><b>Bézout’s identity:</b> the gcd is always a combination of the two numbers. Running the steps backward, ${M.GCD} = ${neg(M.BEZ[0])} · ${M.GA} + ${neg(M.BEZ[1])} · ${M.GB}. This is how inverses are found in 5.4.</p>
      <p>The <b>least common multiple</b> follows: ${t('\\operatorname{lcm}(a, b) = ab / \\gcd(a, b)')}, here ${M.GA} · ${M.GB} / ${M.GCD} = ${M.LCM}.</p>`,
    cam: cam('gcd'), lit: 'squares', look: {}, scene: 'gcd',
    fig: 'Squares from a rectangle',
  },
  {
    kicker: '5.3', title: 'Modular arithmetic', sub: 'congruence mod n',
    body: `
      <p class="lede">Integers <i>a</i> and <i>b</i> are <b>congruent modulo n</b>, ${t('a \\equiv b \\pmod n')}, when <i>n</i> divides ${t('a - b')}: they leave the same remainder on division by <i>n</i>. This is the equivalence relation of 3.4, with <i>n</i> classes.</p>
      <p>Congruence respects addition and multiplication. If ${t('a \\equiv b')} and ${t('c \\equiv d \\pmod n')}, then</p>
      <div class="eq">${tex('a + c \\equiv b + d \\quad\\text{and}\\quad ac \\equiv bd \\pmod n.')}</div>
      <p>So you may reduce at every step and keep numbers small. The last digit of ${t('7^{100}')}: powers of 7 end in 7, 9, 3, 1, 7, … repeating every 4, and 100 is a multiple of 4, so ${t('7^{100}')} ends in ${M.powmod(7, 100, 10)}.</p>
      <p>The figure is the <b>multiplication table mod 7</b>. Each row lists every nonzero residue exactly once, and so each row contains a 1: every nonzero number has a partner whose product with it is 1. That works because 7 is prime.</p>
      <p>Mod 6 it fails. The row of 2 is ${M.ROW2_MOD6.join(', ')}: it never reaches 1, because ${t('\\gcd(2, 6) = 2')}.</p>
      <p>Everyday uses: check digits (an ISBN-13 is valid when a weighted sum of its digits is ≡ 0 mod 10), hash tables (store a key at position ${t('k \\bmod m')}), and calendars.</p>`,
    cam: cam('table'), lit: 'modTable', look: {}, scene: 'table',
    fig: 'Multiplication mod 7',
  },
  {
    kicker: '5.4', title: 'Inverses and Fermat’s little theorem', sub: 'division, mod n',
    body: `
      <p class="lede">An <b>inverse</b> of <i>a</i> modulo <i>n</i> is a number ${t('\\bar a')} with ${t('a \\bar a \\equiv 1 \\pmod n')}. It lets you divide: solve ${t('ax \\equiv b')} as ${t('x \\equiv \\bar a b')}.</p>
      <p>The inverse exists exactly when ${t('\\gcd(a, n) = 1')}, and Bézout (5.2) finds it: if ${t('sa + tn = 1')} then ${t('sa \\equiv 1')}. Mod 7, the inverse of 3 is ${M.inverse(3, 7)}, since 3 · ${M.inverse(3, 7)} = ${3 * M.inverse(3, 7)} = 2 · 7 + 1.</p>
      <p><b>Fermat’s little theorem</b> (1640): if <i>p</i> is prime and <i>p</i> does not divide <i>a</i>, then</p>
      <div class="eq">${tex('a^{p-1} \\equiv 1 \\pmod p.')}</div>
      <p>The figure multiplies by ${M.BASE} again and again mod ${M.P7}: ${M.POWERS.join(', ')}. After ${M.P7 - 1} steps it is back at 1, so ${t(`${M.BASE}^{${M.P7 - 1}} \\equiv 1 \\pmod{${M.P7}}`)}. Here the powers visit every nonzero residue, so 3 is a <b>primitive root</b> mod 7.</p>
      <p>Why it holds: multiplying the residues 1, …, <i>p</i> − 1 by <i>a</i> only shuffles them (each row of the table in 5.3 is a rearrangement). So the products agree: ${t('a^{p-1}(p-1)! \\equiv (p-1)!')}, and cancelling ${t('(p-1)!')} leaves ${t('a^{p-1} \\equiv 1')}.</p>
      <p>A consequence: ${t('a^{p-2}')} is the inverse of <i>a</i> mod <i>p</i>. And huge powers shrink: ${t('3^{100} \\bmod 7')}: 100 = 6 · 16 + 4, so it is ${t('3^4 \\bmod 7')} = ${M.powmod(3, 100, 7)}.</p>`,
    cam: cam('powers'), lit: 'powers', look: {}, scene: 'powers',
    fig: 'Powers of 3, mod 7',
  },
  {
    kicker: '5.5', title: 'RSA', sub: 'a public lock that only one key opens',
    body: `
      <p class="lede">In 1977 Rivest, Shamir and Adleman published a way for anyone to send a secret to someone they have never met. Its security rests on one asymmetry: multiplying two large primes is easy, and splitting the product back into them is believed to be very hard.</p>
      <p><b>Making the keys</b> (with small primes, so the arithmetic can be checked):</p>
      <ol>
        <li>Choose primes <i>p</i> = ${R.p}, <i>q</i> = ${R.q}. Then <i>n</i> = <i>pq</i> = ${R.n}.</li>
        <li>Compute ${t('\\varphi = (p-1)(q-1)')} = ${R.p - 1} · ${R.q - 1} = ${R.phi}.</li>
        <li>Choose <i>e</i> with ${t('\\gcd(e, \\varphi) = 1')}: <i>e</i> = ${R.e}.</li>
        <li>Find <i>d</i>, the inverse of <i>e</i> mod φ (5.4): <i>d</i> = ${R.d}, since ${R.e} · ${R.d} = ${R.e * R.d} = ${(R.e * R.d - 1) / R.phi} · ${R.phi} + 1.</li>
      </ol>
      <p>Publish the <b>public key</b> (<i>n</i>, <i>e</i>) = (${R.n}, ${R.e}). Keep the <b>private key</b> <i>d</i> = ${R.d} secret.</p>
      <p><b>Encrypt</b> a message <i>m</i> &lt; <i>n</i>: ${t('c = m^e \\bmod n')}. For <i>m</i> = ${R.m}: ${t(`${R.m}^{${R.e}} \\bmod ${R.n} = ${R.c}`)}.</p>
      <p><b>Decrypt:</b> ${t('m = c^d \\bmod n')}: ${t(`${R.c}^{${R.d}} \\bmod ${R.n} = ${R.back}`)}, the message again.</p>
      <p>It works because ${t('ed \\equiv 1 \\pmod{\\varphi}')}, and Fermat’s theorem (in Euler’s form) makes ${t('m^{ed} \\equiv m \\pmod n')}. To find <i>d</i>, an attacker needs φ, which needs <i>p</i> and <i>q</i>. Here anyone can factor ${R.n}; real keys use primes hundreds of digits long, where no known method on ordinary computers finishes in any useful time.</p>`,
    cam: cam('rsa'), lit: 'keys', look: {}, scene: 'rsa',
    fig: 'A message through RSA',
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  clock: { text: 'The integers mod 12: twelve residues in a circle, so counting past 12 wraps around.', facts: () => [['residues', 12]] },
  hand: { text: `The hand moves ${M.ADD} hours from ${M.START}.`, facts: () => [[`${M.START} + ${M.ADD}`, `${M.START + M.ADD} ≡ ${M.END}`]] },
  sieve: { text: `The numbers 1 to ${M.SIEVE_N}. Multiples of ${M.SIEVERS.join(', ')} are crossed out in turn; the survivors (blue) are prime.`, facts: () => [['primes', M.PRIMES.length], ['sieving primes', M.SIEVERS.join(', ')]] },
  rect: { text: `A ${M.GA} by ${M.GB} rectangle: its sides are the two numbers.`, facts: () => [['gcd', M.GCD], ['lcm', M.LCM]] },
  squares: { text: 'The largest squares that fit, cut again and again. The last square size divides everything before it.', facts: s => [['squares cut', M.gcdAt(at(s, 'gcd')).k], ['last side', M.GCD]] },
  modTable: { text: 'The products a · b mod 7 for a, b = 1 to 6. Each row holds 1 to 6 once, so each has an inverse.', facts: s => { const r = M.tableAt(at(s, 'table')).r + 1; return [['row', r], ['inverse', M.inverse(r, M.P7)]]; } },
  residues: { text: 'The residues 0 to 6 mod 7.', facts: () => [['modulus', M.P7]] },
  powers: { text: `Powers of ${M.BASE} mod ${M.P7}: each step multiplies by ${M.BASE}. After ${M.P7 - 1} steps the power is 1, as Fermat’s theorem says.`, facts: s => { const k = Math.max(1, M.powersAt(at(s, 'powers')).k); return [['power', `3^${k} ≡ ${M.POWERS[k - 1]}`]]; } },
  message: { text: 'The message, encoded as a number smaller than n.', facts: () => [['m', R.m]] },
  keys: { text: 'The public key (n, e) encrypts; the private key d decrypts. d is the inverse of e mod (p − 1)(q − 1).', facts: () => [['n', `${R.p} × ${R.q} = ${R.n}`], ['e', R.e], ['d', R.d]] },
  cipher: { text: 'The ciphertext: what an eavesdropper sees.', facts: () => [['c', R.c]] },
};
