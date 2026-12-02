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
    kicker: "Bab 5", title: "Teori bilangan", sub: "bilangan bulat, dibagi",
    body: `
      <p class="lede">Sekarang pukul ${M.START}. ${M.ADD} jam lagi pukul ${M.END}, bukan ${M.START + M.ADD}. Jam menghitung <b>modulo 12</b>: jam hanya menyimpan sisa setelah dibagi 12.</p>
      <div class="eq">${tex(`${M.START} + ${M.ADD} = ${M.START + M.ADD} \\equiv ${M.END} \\pmod{12}`)}</div>
      <p>Aritmetika yang sama memberi tahu bahwa ${M.DAYS_AHEAD} hari setelah hari Senin adalah hari ${M.DAY_AFTER}, karena ${M.DAYS_AHEAD} = 7 · ${Math.floor(M.DAYS_AHEAD / 7)} + ${M.mod(M.DAYS_AHEAD, 7)}: minggu yang utuh tidak mengubah apa-apa, dan ${M.mod(M.DAYS_AHEAD, 7)} hari sisanya menggeser harinya.</p>
      <p>Teori bilangan mempelajari bilangan bulat lewat keterbagian dan sisa pembagian. Dulu disebut matematika yang paling murni, kini teori ini mengamankan hampir setiap sambungan di internet: sistem RSA di akhir bab ini dibangun sepenuhnya dari gagasan-gagasan ini.</p>
      <p>Bab ini mencakup keterbagian dan bilangan prima (5.1), faktor persekutuan terbesar dan algoritma Euclid (5.2), aritmetika modular (5.3), invers dan teorema kecil Fermat (5.4), dan RSA (5.5).</p>`,
    cam: cam('open'), lit: 'hand', look: {}, scene: 'open',
    fig: "Aritmetika mod 12",
  },
  {
    kicker: '5.1', title: "Keterbagian dan bilangan prima", sub: "saringan Eratosthenes",
    body: `
      <p class="lede">Untuk bilangan bulat <i>a</i> ≠ 0 dan <i>b</i>, <i>a</i> <b>membagi</b> <i>b</i>, ditulis ${t("a \\mid b")}, jika ${t("b = ak")} untuk suatu bilangan bulat <i>k</i>. Maka <i>a</i> adalah <b>pembagi</b> (faktor) dari <i>b</i> dan <i>b</i> adalah <b>kelipatan</b> dari <i>a</i>.</p>
      <p><b>Algoritma pembagian.</b> Untuk sebarang bilangan bulat <i>a</i> dan <i>d</i> positif terdapat <i>q</i> dan <i>r</i> yang tunggal dengan ${t("a = dq + r")} dan ${t("0 \\le r < d")}. Sisa <i>r</i> adalah ${t("a \\bmod d")}.</p>
      <p>Bilangan bulat <i>p</i> &gt; 1 adalah <b>prima</b> jika satu-satunya pembagi positifnya adalah 1 dan <i>p</i>; jika tidak, ia <b>komposit</b>. 1 bukan keduanya.</p>
      <p><b>Teorema dasar aritmetika:</b> setiap bilangan bulat lebih besar dari 1 adalah hasil kali bilangan prima dengan tepat satu cara, tanpa memperhatikan urutan. ${[360, 1001, 2026].map(n => `${n} = ${M.factor(n).join(' · ')}`).join('; ')}.</p>
      <p><b>Saringan Eratosthenes</b> menemukan bilangan prima sampai <i>n</i>: coret kelipatan 2 (tetapi bukan 2), lalu kelipatan bilangan berikutnya yang tersisa, 3, lalu 5, dan seterusnya. Yang bertahan adalah bilangan prima. Cukup menyaring dengan bilangan prima sampai ${t('\\sqrt{n}')}, karena bilangan komposit memiliki faktor yang tidak lebih besar dari akar kuadratnya. Untuk <i>n</i> = ${M.SIEVE_N} itu berarti ${M.SIEVERS.join(', ')}, dan ${M.PRIMES.length} bilangan prima bertahan:</p>
      <p>${M.PRIMES.join(', ')}.</p>
      <p>Ada tak hingga banyak bilangan prima (Euclid, Bab 2), tetapi kerapatannya menipis: <b>teorema bilangan prima</b> menyatakan bahwa di sekitar <i>x</i> sekitar 1 dari ${t("\\ln x")} bilangan adalah prima.</p>`,
    cam: cam('sieve'), lit: 'sieve', look: {}, scene: 'sieve',
    fig: "Saringan Eratosthenes",
  },
  {
    kicker: '5.2', title: "Faktor persekutuan terbesar", sub: "Algoritma Euclid",
    body: `
      <p class="lede"><b>Faktor persekutuan terbesar</b> (FPB) ${t("\\gcd(a, b)")} adalah bilangan bulat terbesar yang membagi <i>a</i> maupun <i>b</i>. Dua bilangan dengan gcd 1 <b>relatif prima</b>.</p>
      <p>Mendaftar pembagi lambat untuk bilangan besar. <b>Algoritma Euclid</b> (Elements, Buku VII, sekitar 300 SM) cepat, dan bertumpu pada satu fakta: ${t("\\gcd(a, b) = \\gcd(b, a \\bmod b)")}, karena apa pun yang membagi <i>a</i> dan <i>b</i> juga membagi ${t("a - qb")}. Bagi, simpan sisanya, ulangi sampai sisanya 0:</p>
      ${tbl(['step', 'division', 'remainder'], M.STEPS.map(([a, b, q, r], i) => [i + 1, `${a} = ${q} · ${b} + ${r}`, r]))}
      <p>Sisa terakhir yang tidak nol adalah gcd: ${t(`\\gcd(${M.GA}, ${M.GB}) = ${M.GCD}`)}.</p>
      <p>Gambar menggambarkannya sebagai geometri. Dari persegi panjang ${M.GA} kali ${M.GB}, potong persegi terbesar yang muat (dua persegi ${M.GB}), lalu dari yang tersisa (${M.STEPS[0][3]} kali ${M.GB}) potong lagi persegi terbesar, dan seterusnya. Persegi yang akhirnya pas tepat memiliki sisi ${M.GCD}, dan ${M.GCD} persegi menutupi seluruh persegi panjang.</p>
      <p><b>Identitas Bézout:</b> gcd selalu berupa kombinasi dari kedua bilangan. Dengan menjalankan langkah-langkahnya mundur, ${M.GCD} = ${neg(M.BEZ[0])} · ${M.GA} + ${neg(M.BEZ[1])} · ${M.GB}. Beginilah invers ditemukan pada 5.4.</p>
      <p><b>Kelipatan persekutuan terkecil</b> (KPK) menyusul: ${t("\\operatorname{lcm}(a, b) = ab / \\gcd(a, b)")}, di sini ${M.GA} · ${M.GB} / ${M.GCD} = ${M.LCM}.</p>`,
    cam: cam('gcd'), lit: 'squares', look: {}, scene: 'gcd',
    fig: "Persegi dari sebuah persegi panjang",
  },
  {
    kicker: '5.3', title: "Aritmetika modular", sub: "kongruensi mod n",
    body: `
      <p class="lede">Bilangan bulat <i>a</i> dan <i>b</i> <b>kongruen modulo n</b>, ${t("a \\equiv b \\pmod n")}, ketika <i>n</i> membagi ${t("a - b")}: keduanya memberi sisa yang sama jika dibagi <i>n</i>. Ini adalah relasi ekuivalen pada 3.4, dengan <i>n</i> kelas.</p>
      <p>Kongruensi menghormati penjumlahan dan perkalian. Jika ${t("a \\equiv b")} dan ${t("c \\equiv d \\pmod n")}, maka</p>
      <div class="eq">${tex("a + c \\equiv b + d \\quad\\text{and}\\quad ac \\equiv bd \\pmod n.")}</div>
      <p>Jadi kamu boleh mereduksi pada setiap langkah dan menjaga bilangan tetap kecil. Angka terakhir dari ${t('7^{100}')}: pangkat dari 7 berakhir pada 7, 9, 3, 1, 7, … berulang setiap 4, dan 100 adalah kelipatan 4, sehingga ${t('7^{100}')} berakhir pada ${M.powmod(7, 100, 10)}.</p>
      <p>Gambar ini adalah <b>tabel perkalian mod 7</b>. Setiap baris mendaftar setiap residu tak nol tepat satu kali, sehingga setiap baris memuat 1: setiap bilangan tak nol memiliki pasangan yang hasil kalinya dengan bilangan itu adalah 1. Itu berhasil karena 7 prima.</p>
      <p>Pada mod 6 hal itu gagal. Baris dari 2 adalah ${M.ROW2_MOD6.join(', ')}: tidak pernah mencapai 1, karena ${t("\\gcd(2, 6) = 2")}.</p>
      <p>Pemakaian sehari-hari: digit pemeriksa (ISBN-13 sah jika jumlah berbobot digitnya ≡ 0 mod 10), tabel hash (simpan sebuah kunci pada posisi ${t("k \\bmod m")}), dan kalender.</p>`,
    cam: cam('table'), lit: 'modTable', look: {}, scene: 'table',
    fig: "Multiplication mod 7",
  },
  {
    kicker: '5.4', title: "Invers dan teorema kecil Fermat", sub: "pembagian, mod n",
    body: `
      <p class="lede"><b>Invers</b> dari <i>a</i> modulo <i>n</i> adalah bilangan ${t("\\bar a")} dengan ${t("a \\bar a \\equiv 1 \\pmod n")}. Invers memungkinkan kamu membagi: selesaikan ${t("ax \\equiv b")} sebagai ${t("x \\equiv \\bar a b")}.</p>
      <p>Invers ada tepat ketika ${t("\\gcd(a, n) = 1")}, dan Bézout (5.2) menemukannya: jika ${t("sa + tn = 1")} maka ${t("sa \\equiv 1")}. Pada mod 7, invers dari 3 adalah ${M.inverse(3, 7)}, karena 3 · ${M.inverse(3, 7)} = ${3 * M.inverse(3, 7)} = 2 · 7 + 1.</p>
      <p><b>Teorema kecil Fermat</b> (1640): jika <i>p</i> prima dan <i>p</i> tidak membagi <i>a</i>, maka</p>
      <div class="eq">${tex("a^{p-1} \\equiv 1 \\pmod p.")}</div>
      <p>Gambar mengalikan dengan ${M.BASE} berulang kali mod ${M.P7}: ${M.POWERS.join(', ')}. Setelah ${M.P7 - 1} langkah kembali ke 1, sehingga ${t(`${M.BASE}^{${M.P7 - 1}} \\equiv 1 \\pmod{${M.P7}}`)}. Di sini pangkatnya mengunjungi setiap residu tak nol, jadi 3 adalah <b>akar primitif</b> mod 7.</p>
      <p>Mengapa berlaku: mengalikan residu 1, …, <i>p</i> − 1 dengan <i>a</i> hanya mengacak urutannya (setiap baris pada tabel di 5.3 adalah penyusunan ulang). Jadi hasil kalinya sama: ${t("a^{p-1}(p-1)! \\equiv (p-1)!")}, dan mencoret ${t('(p-1)!')} menyisakan ${t("a^{p-1} \\equiv 1")}.</p>
      <p>Akibatnya: ${t('a^{p-2}')} adalah invers dari <i>a</i> mod <i>p</i>. Dan pangkat yang sangat besar menyusut: ${t("3^{100} \\bmod 7")}: 100 = 6 · 16 + 4, sehingga hasilnya ${t("3^4 \\bmod 7")} = ${M.powmod(3, 100, 7)}.</p>`,
    cam: cam('powers'), lit: 'powers', look: {}, scene: 'powers',
    fig: "Pangkat dari 3, mod 7",
  },
  {
    kicker: '5.5', title: "RSA", sub: "gembok publik yang hanya dibuka oleh satu kunci",
    body: `
      <p class="lede">Pada tahun 1977 Rivest, Shamir, dan Adleman menerbitkan cara agar siapa pun dapat mengirim rahasia kepada orang yang belum pernah ditemuinya. Keamanannya bertumpu pada satu ketaksimetrisan: mengalikan dua bilangan prima besar itu mudah, sedangkan memecah hasil kalinya kembali menjadi keduanya diyakini sangat sulit.</p>
      <p><b>Membuat kunci</b> (dengan bilangan prima kecil, agar hitungannya bisa diperiksa):</p>
      <ol>
        <li>Pilih bilangan prima <i>p</i> = ${R.p}, <i>q</i> = ${R.q}. Maka <i>n</i> = <i>pq</i> = ${R.n}.</li>
        <li>Hitung ${t("\\varphi = (p-1)(q-1)")} = ${R.p - 1} · ${R.q - 1} = ${R.phi}.</li>
        <li>Pilih <i>e</i> dengan ${t("\\gcd(e, \\varphi) = 1")}: <i>e</i> = ${R.e}.</li>
        <li>Cari <i>d</i>, invers dari <i>e</i> mod φ (5.4): <i>d</i> = ${R.d}, karena ${R.e} · ${R.d} = ${R.e * R.d} = ${(R.e * R.d - 1) / R.phi} · ${R.phi} + 1.</li>
      </ol>
      <p>Publikasikan <b>kunci publik</b> (<i>n</i>, <i>e</i>) = (${R.n}, ${R.e}). Rahasiakan <b>kunci privat</b> <i>d</i> = ${R.d}.</p>
      <p><b>Enkripsi</b> pesan <i>m</i> &lt; <i>n</i>: ${t("c = m^e \\bmod n")}. Untuk <i>m</i> = ${R.m}: ${t(`${R.m}^{${R.e}} \\bmod ${R.n} = ${R.c}`)}.</p>
      <p><b>Dekripsi:</b> ${t("m = c^d \\bmod n")}: ${t(`${R.c}^{${R.d}} \\bmod ${R.n} = ${R.back}`)}, yaitu pesan semula.</p>
      <p>Ini berhasil karena ${t("ed \\equiv 1 \\pmod{\\varphi}")}, dan teorema Fermat (dalam bentuk Euler) membuat ${t("m^{ed} \\equiv m \\pmod n")}. Untuk menemukan <i>d</i>, penyerang memerlukan φ, yang memerlukan <i>p</i> dan <i>q</i>. Di sini siapa pun dapat memfaktorkan ${R.n}; kunci sungguhan memakai bilangan prima sepanjang ratusan digit, yang tidak ada metode dikenal pada komputer biasa untuk menyelesaikannya dalam waktu yang berguna.</p>`,
    cam: cam('rsa'), lit: 'keys', look: {}, scene: 'rsa',
    fig: "Sebuah pesan melalui RSA",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  clock: { text: "Bilangan bulat mod 12: dua belas residu dalam lingkaran, sehingga menghitung melewati 12 berputar kembali.", facts: () => [['residues', 12]] },
  hand: { text: `Jarum bergerak ${M.ADD} jam dari ${M.START}.`, facts: () => [[`${M.START} + ${M.ADD}`, `${M.START + M.ADD} ≡ ${M.END}`]] },
  sieve: { text: `Bilangan 1 sampai ${M.SIEVE_N}. Kelipatan ${M.SIEVERS.join(', ')} dicoret bergiliran; yang bertahan (biru) adalah bilangan prima.`, facts: () => [['primes', M.PRIMES.length], ["bilangan prima penyaring", M.SIEVERS.join(', ')]] },
  rect: { text: `Persegi panjang ${M.GA} kali ${M.GB}: sisinya adalah kedua bilangan itu.`, facts: () => [['gcd', M.GCD], ['lcm', M.LCM]] },
  squares: { text: "Persegi terbesar yang muat, dipotong berulang kali. Ukuran persegi terakhir membagi semua ukuran sebelumnya.", facts: s => [["persegi terpotong", M.gcdAt(at(s, 'gcd')).k], ["sisi terakhir", M.GCD]] },
  modTable: { text: "Hasil kali a · b mod 7 untuk a, b = 1 sampai 6. Setiap baris memuat 1 sampai 6 satu kali, sehingga masing-masing memiliki invers.", facts: s => { const r = M.tableAt(at(s, 'table')).r + 1; return [['row', r], ['inverse', M.inverse(r, M.P7)]]; } },
  residues: { text: "Residu 0 sampai 6 mod 7.", facts: () => [['modulus', M.P7]] },
  powers: { text: `Pangkat dari ${M.BASE} mod ${M.P7}: setiap langkah mengalikan dengan ${M.BASE}. Setelah ${M.P7 - 1} langkah pangkatnya 1, seperti dikatakan teorema Fermat.`, facts: s => { const k = Math.max(1, M.powersAt(at(s, 'powers')).k); return [['power', `3^${k} ≡ ${M.POWERS[k - 1]}`]]; } },
  message: { text: "Pesan, dikodekan sebagai bilangan yang lebih kecil dari n.", facts: () => [['m', R.m]] },
  keys: { text: "Kunci publik (n, e) mengenkripsi; kunci privat d mendekripsi. d adalah invers dari e mod (p − 1)(q − 1).", facts: () => [['n', `${R.p} × ${R.q} = ${R.n}`], ['e', R.e], ['d', R.d]] },
  cipher: { text: "Teks sandi: apa yang dilihat penyadap.", facts: () => [['c', R.c]] },
};
