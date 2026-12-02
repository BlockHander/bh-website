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
    kicker: "Bab 5", title: "Teori nombor", sub: "integer, dibahagi",
    body: `
      <p class="lede">Sekarang pukul ${M.START}. ${M.ADD} jam lagi, pukul ${M.END}, bukan ${M.START + M.ADD}. Jam mengira <b>modulo 12</b>: ia hanya menyimpan baki selepas membahagi dengan 12.</p>
      <div class="eq">${tex(`${M.START} + ${M.ADD} = ${M.START + M.ADD} \\equiv ${M.END} \\pmod{12}`)}</div>
      <p>Aritmetik yang sama memberitahu anda bahawa ${M.DAYS_AHEAD} hari selepas hari Isnin ialah hari ${M.DAY_AFTER}, kerana ${M.DAYS_AHEAD} = 7 · ${Math.floor(M.DAYS_AHEAD / 7)} + ${M.mod(M.DAYS_AHEAD, 7)}: minggu penuh tidak mengubah apa-apa, dan baki ${M.mod(M.DAYS_AHEAD, 7)} hari menggerakkan hari itu ke hadapan.</p>
      <p>Teori nombor mengkaji integer melalui kebolehbahagian dan baki. Pernah dipanggil matematik yang paling tulen, kini ia menjamin keselamatan hampir setiap sambungan di internet: sistem RSA pada akhir bab ini dibina sepenuhnya daripada idea-idea ini.</p>
      <p>Bab ini merangkumi kebolehbahagian dan nombor perdana (5.1), pembahagi sepunya terbesar dan algoritma Euclid (5.2), aritmetik modulo (5.3), songsang dan teorem kecil Fermat (5.4), dan RSA (5.5).</p>`,
    cam: cam('open'), lit: 'hand', look: {}, scene: 'open',
    fig: "Aritmetik mod 12",
  },
  {
    kicker: '5.1', title: "Kebolehbahagian dan nombor perdana", sub: "ayak Eratosthenes",
    body: `
      <p class="lede">Bagi integer <i>a</i> ≠ 0 dan <i>b</i>, <i>a</i> <b>membahagi</b> <i>b</i>, ditulis ${t("a \\mid b")}, jika ${t("b = ak")} bagi suatu integer <i>k</i>. Maka <i>a</i> ialah <b>pembahagi</b> (faktor) bagi <i>b</i> dan <i>b</i> ialah <b>gandaan</b> bagi <i>a</i>.</p>
      <p><b>Algoritma pembahagian.</b> Bagi sebarang integer <i>a</i> dan <i>d</i> positif, wujud <i>q</i> dan <i>r</i> yang unik dengan ${t("a = dq + r")} dan ${t("0 \\le r < d")}. Baki <i>r</i> ialah ${t("a \\bmod d")}.</p>
      <p>Integer <i>p</i> &gt; 1 ialah <b>nombor perdana</b> jika pembahagi positifnya hanyalah 1 dan <i>p</i>; jika tidak, ia ialah nombor <b>komposit</b>. 1 bukan kedua-duanya.</p>
      <p><b>Teorem asas aritmetik:</b> setiap integer yang lebih besar daripada 1 ialah hasil darab nombor perdana dalam tepat satu cara, tanpa mengambil kira tertib. ${[360, 1001, 2026].map(n => `${n} = ${M.factor(n).join(' · ')}`).join('; ')}.</p>
      <p><b>Ayak Eratosthenes</b> menemui nombor perdana hingga <i>n</i>: coret gandaan 2 (tetapi bukan 2), kemudian gandaan nombor seterusnya yang tinggal, 3, kemudian 5, dan seterusnya. Apa-apa yang bertahan ialah nombor perdana. Memadai mengayak dengan nombor perdana hingga ${t('\\sqrt{n}')}, kerana nombor komposit mempunyai faktor yang tidak lebih besar daripada punca kuasa duanya. Bagi <i>n</i> = ${M.SIEVE_N}, itu bermakna ${M.SIEVERS.join(', ')}, dan ${M.PRIMES.length} nombor perdana bertahan:</p>
      <p>${M.PRIMES.join(', ')}.</p>
      <p>Terdapat nombor perdana yang tak terhingga banyaknya (Euclid, Bab 2), tetapi ia semakin jarang: <b>teorem nombor perdana</b> menyatakan bahawa berhampiran <i>x</i>, kira-kira 1 daripada ${t("\\ln x")} nombor ialah nombor perdana.</p>`,
    cam: cam('sieve'), lit: 'sieve', look: {}, scene: 'sieve',
    fig: "Ayak Eratosthenes",
  },
  {
    kicker: '5.2', title: "Pembahagi sepunya terbesar", sub: "Algoritma Euclid",
    body: `
      <p class="lede"><b>Pembahagi sepunya terbesar</b> ${t("\\gcd(a, b)")} ialah integer terbesar yang membahagi kedua-dua <i>a</i> dan <i>b</i>. Dua nombor dengan gcd 1 ialah <b>perdana relatif</b>.</p>
      <p>Menyenaraikan pembahagi lambat bagi nombor besar. <b>Algoritma Euclid</b> (Elements, Buku VII, c. 300 BCE) pantas, dan bergantung pada satu fakta: ${t("\\gcd(a, b) = \\gcd(b, a \\bmod b)")}, kerana apa-apa yang membahagi <i>a</i> dan <i>b</i> juga membahagi ${t("a - qb")}. Bahagi, simpan baki, ulang sehingga ia 0:</p>
      ${tbl(['step', 'division', 'remainder'], M.STEPS.map(([a, b, q, r], i) => [i + 1, `${a} = ${q} · ${b} + ${r}`, r]))}
      <p>Baki bukan sifar yang terakhir ialah gcd: ${t(`\\gcd(${M.GA}, ${M.GB}) = ${M.GCD}`)}.</p>
      <p>Rajah melukisnya sebagai geometri. Daripada segi empat tepat ${M.GA} kali ${M.GB}, potong segi empat sama terbesar yang muat (dua ${M.GB}), kemudian daripada yang tinggal (${M.STEPS[0][3]} kali ${M.GB}) segi empat sama terbesar lagi, dan seterusnya. Segi empat sama yang akhirnya muat dengan tepat bersisi ${M.GCD}, dan ${M.GCD} segi empat sama menjubin seluruh segi empat tepat itu.</p>
      <p><b>Identiti Bézout:</b> gcd sentiasa suatu gabungan linear bagi kedua-dua nombor. Dengan menjalankan langkah ke belakang, ${M.GCD} = ${neg(M.BEZ[0])} · ${M.GA} + ${neg(M.BEZ[1])} · ${M.GB}. Beginilah songsang ditemui dalam 5.4.</p>
      <p><b>Gandaan sepunya terkecil</b> menyusul: ${t("\\operatorname{lcm}(a, b) = ab / \\gcd(a, b)")}, di sini ${M.GA} · ${M.GB} / ${M.GCD} = ${M.LCM}.</p>`,
    cam: cam('gcd'), lit: 'squares', look: {}, scene: 'gcd',
    fig: "Segi empat sama daripada segi empat tepat",
  },
  {
    kicker: '5.3', title: "Aritmetik modulo", sub: "kekongruenan mod n",
    body: `
      <p class="lede">Integers <i>a</i> and <i>b</i> are <b>congruent modulo n</b>, ${t("a \\equiv b \\pmod n")}, when <i>n</i> divides ${t("a - b")}: they leave the same remainder on division by <i>n</i>. This is the equivalence relation of 3.4, with <i>n</i> classes.</p>
      <p>Congruence respects addition and multiplication. If ${t("a \\equiv b")} and ${t("c \\equiv d \\pmod n")}, then</p>
      <div class="eq">${tex("a + c \\equiv b + d \\quad\\text{and}\\quad ac \\equiv bd \\pmod n.")}</div>
      <p>So you may reduce at every step and keep numbers small. The last digit of ${t('7^{100}')}: powers of 7 end in 7, 9, 3, 1, 7, … repeating every 4, and 100 is a multiple of 4, so ${t('7^{100}')} ends in ${M.powmod(7, 100, 10)}.</p>
      <p>The figure is the <b>multiplication table mod 7</b>. Each row lists every nonzero residue exactly once, and so each row contains a 1: every nonzero number has a partner whose product with it is 1. That works because 7 is prime.</p>
      <p>Mod 6 it fails. The row of 2 is ${M.ROW2_MOD6.join(', ')}: it never reaches 1, because ${t("\\gcd(2, 6) = 2")}.</p>
      <p>Everyday uses: check digits (an ISBN-13 is valid when a weighted sum of its digits is ≡ 0 mod 10), hash tables (store a key at position ${t("k \\bmod m")}), and calendars.</p>`,
    cam: cam('table'), lit: 'modTable', look: {}, scene: 'table',
    fig: "Multiplication mod 7",
  },
  {
    kicker: '5.4', title: "Inverses and Fermat’s little theorem", sub: "division, mod n",
    body: `
      <p class="lede">An <b>inverse</b> of <i>a</i> modulo <i>n</i> is a number ${t("\\bar a")} with ${t("a \\bar a \\equiv 1 \\pmod n")}. It lets you divide: solve ${t("ax \\equiv b")} as ${t("x \\equiv \\bar a b")}.</p>
      <p>The inverse exists exactly when ${t("\\gcd(a, n) = 1")}, and Bézout (5.2) finds it: if ${t("sa + tn = 1")} then ${t("sa \\equiv 1")}. Mod 7, the inverse of 3 is ${M.inverse(3, 7)}, since 3 · ${M.inverse(3, 7)} = ${3 * M.inverse(3, 7)} = 2 · 7 + 1.</p>
      <p><b>Fermat’s little theorem</b> (1640): if <i>p</i> is prime and <i>p</i> does not divide <i>a</i>, then</p>
      <div class="eq">${tex("a^{p-1} \\equiv 1 \\pmod p.")}</div>
      <p>The figure multiplies by ${M.BASE} again and again mod ${M.P7}: ${M.POWERS.join(', ')}. After ${M.P7 - 1} steps it is back at 1, so ${t(`${M.BASE}^{${M.P7 - 1}} \\equiv 1 \\pmod{${M.P7}}`)}. Here the powers visit every nonzero residue, so 3 is a <b>primitive root</b> mod 7.</p>
      <p>Why it holds: multiplying the residues 1, …, <i>p</i> − 1 by <i>a</i> only shuffles them (each row of the table in 5.3 is a rearrangement). So the products agree: ${t("a^{p-1}(p-1)! \\equiv (p-1)!")}, and cancelling ${t('(p-1)!')} leaves ${t("a^{p-1} \\equiv 1")}.</p>
      <p>A consequence: ${t('a^{p-2}')} is the inverse of <i>a</i> mod <i>p</i>. And huge powers shrink: ${t("3^{100} \\bmod 7")}: 100 = 6 · 16 + 4, so it is ${t("3^4 \\bmod 7")} = ${M.powmod(3, 100, 7)}.</p>`,
    cam: cam('powers'), lit: 'powers', look: {}, scene: 'powers',
    fig: "Powers of 3, mod 7",
  },
  {
    kicker: '5.5', title: "RSA", sub: "a public lock that only one key opens",
    body: `
      <p class="lede">In 1977 Rivest, Shamir and Adleman published a way for anyone to send a secret to someone they have never met. Its security rests on one asymmetry: multiplying two large primes is easy, and splitting the product back into them is believed to be very hard.</p>
      <p><b>Making the keys</b> (with small primes, so the arithmetic can be checked):</p>
      <ol>
        <li>Choose primes <i>p</i> = ${R.p}, <i>q</i> = ${R.q}. Then <i>n</i> = <i>pq</i> = ${R.n}.</li>
        <li>Compute ${t("\\varphi = (p-1)(q-1)")} = ${R.p - 1} · ${R.q - 1} = ${R.phi}.</li>
        <li>Choose <i>e</i> with ${t("\\gcd(e, \\varphi) = 1")}: <i>e</i> = ${R.e}.</li>
        <li>Find <i>d</i>, the inverse of <i>e</i> mod φ (5.4): <i>d</i> = ${R.d}, since ${R.e} · ${R.d} = ${R.e * R.d} = ${(R.e * R.d - 1) / R.phi} · ${R.phi} + 1.</li>
      </ol>
      <p>Publish the <b>public key</b> (<i>n</i>, <i>e</i>) = (${R.n}, ${R.e}). Keep the <b>private key</b> <i>d</i> = ${R.d} secret.</p>
      <p><b>Encrypt</b> a message <i>m</i> &lt; <i>n</i>: ${t("c = m^e \\bmod n")}. For <i>m</i> = ${R.m}: ${t(`${R.m}^{${R.e}} \\bmod ${R.n} = ${R.c}`)}.</p>
      <p><b>Decrypt:</b> ${t("m = c^d \\bmod n")}: ${t(`${R.c}^{${R.d}} \\bmod ${R.n} = ${R.back}`)}, the message again.</p>
      <p>It works because ${t("ed \\equiv 1 \\pmod{\\varphi}")}, and Fermat’s theorem (in Euler’s form) makes ${t("m^{ed} \\equiv m \\pmod n")}. To find <i>d</i>, an attacker needs φ, which needs <i>p</i> and <i>q</i>. Here anyone can factor ${R.n}; real keys use primes hundreds of digits long, where no known method on ordinary computers finishes in any useful time.</p>`,
    cam: cam('rsa'), lit: 'keys', look: {}, scene: 'rsa',
    fig: "A message through RSA",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  clock: { text: "The integers mod 12: twelve residues in a circle, so counting past 12 wraps around.", facts: () => [['residues', 12]] },
  hand: { text: `The hand moves ${M.ADD} hours from ${M.START}.`, facts: () => [[`${M.START} + ${M.ADD}`, `${M.START + M.ADD} ≡ ${M.END}`]] },
  sieve: { text: `The numbers 1 to ${M.SIEVE_N}. Multiples of ${M.SIEVERS.join(', ')} are crossed out in turn; the survivors (blue) are prime.`, facts: () => [['primes', M.PRIMES.length], ["sieving primes", M.SIEVERS.join(', ')]] },
  rect: { text: `A ${M.GA} by ${M.GB} rectangle: its sides are the two numbers.`, facts: () => [['gcd', M.GCD], ['lcm', M.LCM]] },
  squares: { text: "The largest squares that fit, cut again and again. The last square size divides everything before it.", facts: s => [["squares cut", M.gcdAt(at(s, 'gcd')).k], ["last side", M.GCD]] },
  modTable: { text: "The products a · b mod 7 for a, b = 1 to 6. Each row holds 1 to 6 once, so each has an inverse.", facts: s => { const r = M.tableAt(at(s, 'table')).r + 1; return [['row', r], ['inverse', M.inverse(r, M.P7)]]; } },
  residues: { text: "The residues 0 to 6 mod 7.", facts: () => [['modulus', M.P7]] },
  powers: { text: `Powers of ${M.BASE} mod ${M.P7}: each step multiplies by ${M.BASE}. After ${M.P7 - 1} steps the power is 1, as Fermat’s theorem says.`, facts: s => { const k = Math.max(1, M.powersAt(at(s, 'powers')).k); return [['power', `3^${k} ≡ ${M.POWERS[k - 1]}`]]; } },
  message: { text: "The message, encoded as a number smaller than n.", facts: () => [['m', R.m]] },
  keys: { text: "The public key (n, e) encrypts; the private key d decrypts. d is the inverse of e mod (p − 1)(q − 1).", facts: () => [['n', `${R.p} × ${R.q} = ${R.n}`], ['e', R.e], ['d', R.d]] },
  cipher: { text: "The ciphertext: what an eavesdropper sees.", facts: () => [['c', R.c]] },
};
