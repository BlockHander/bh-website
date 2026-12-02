// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const [m7, m5] = M.ODD;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Bukti dan induksi", sub: "mengapa memeriksa contoh saja tidak cukup",
    body: `
      <p class="lede">Pada tahun 1772 Leonhard Euler memperhatikan bahwa ${t("n^2 + n + 41")} menghasilkan bilangan prima untuk <i>n</i> = 0, 1, 2, 3, … Gambar memplot setiap nilai sebagai batang, biru selama masih prima.</p>
      <p>Nilainya tetap prima untuk 40 nilai berturut-turut, <i>n</i> = 0 sampai ${M.FIRST_FAIL - 1}. Lalu pada <i>n</i> = ${M.FIRST_FAIL} rumus itu menghasilkan ${M.FAIL_VAL} = ${M.FAIL_ROOT} × ${M.FAIL_ROOT}. (Rumus itu pasti gagal pada titik ini: pada <i>n</i> = 40 rumusnya adalah 40 · 41 + 41 = 41 · 41.)</p>
      <p>Empat puluh contoh yang mendukung tidak membuat klaim “selalu prima” menjadi benar. <b>Bukti</b> adalah argumen bahwa suatu pernyataan berlaku pada setiap kasus, dibangun dari definisi, aksioma, dan pernyataan yang sudah terbukti, dengan setiap langkah mengikuti suatu aturan inferensi (Bab 1).</p>
      <p>Bab ini adalah perangkat metode pembuktian: bukti langsung (2.1), bukti dengan kontraposisi dan dengan kontradiksi (2.2), induksi matematika (2.3) dan induksi kuat (2.4), serta bagaimana induksi bisa keliru (2.5).</p>`,
    cam: cam('open'), lit: 'bars', look: {}, scene: 'open',
    fig: "Prima, prima, prima … bukan prima",
  },
  {
    kicker: '2.1', title: "Bukti langsung", sub: "dari hipotesis, langkah demi langkah, hingga kesimpulan",
    body: `
      <p class="lede">Untuk membuktikan <i>p</i> → <i>q</i> secara langsung, andaikan <i>p</i> dan gunakan definisi serta fakta yang diketahui untuk sampai ke <i>q</i>.</p>
      <p>Definisi-definisi itulah yang memikul bukti. Bilangan bulat <i>n</i> <b>genap</b> jika ${t("n = 2k")} untuk suatu bilangan bulat <i>k</i>, dan <b>ganjil</b> jika ${t("n = 2k + 1")}.</p>
      <p><b>Klaim.</b> Jumlah dua bilangan bulat ganjil adalah genap.</p>
      <p><b>Bukti.</b> Misalkan bilangan ganjil itu ${t("2a + 1")} dan ${t("2b + 1")}, dengan <i>a</i> dan <i>b</i> bilangan bulat. Maka</p>
      <div class="eq">${tex(String.raw`(2a + 1) + (2b + 1) = 2a + 2b + 2 = 2(a + b + 1).`)}</div>
      <p>Karena ${t("a + b + 1")} adalah bilangan bulat, jumlahnya genap. ∎</p>
      <p>Gambar menggambarkannya untuk ${m7} dan ${m5}: setiap bilangan ganjil adalah pasangan satuan dengan satu sisa (merah). Digabungkan, kedua sisa itu membentuk satu pasangan lagi: ${m7} + ${m5} = ${M.SUM} = 2 · ${M.SUM / 2}. Gambar hanyalah satu kasus; aljabar mencakup setiap <i>a</i> dan <i>b</i> sekaligus.</p>
      <p>Perhatikan namanya: dua huruf yang <i>berbeda</i>, <i>a</i> dan <i>b</i>. Menulis kedua bilangan ganjil sebagai ${t("2k + 1")} diam-diam mengandaikan keduanya sama, dan hanya membuktikan bahwa ${t("n + n")} genap.</p>`,
    cam: cam('direct'), lit: 'odds', look: {}, scene: 'direct',
    fig: "Ganjil ditambah ganjil",
  },
  {
    kicker: '2.2', title: "Kontraposisi dan kontradiksi", sub: "membuktikan pernyataan lewat sisi lainnya",
    body: `
      <p class="lede">Ketika bukti langsung buntu, dua metode tak langsung dapat membantu.</p>
      <p><b>Bukti dengan kontraposisi.</b> Karena <i>p</i> → <i>q</i> ≡ ¬<i>q</i> → ¬<i>p</i> (1.2), buktikan yang kedua saja. <b>Klaim:</b> jika ${t('n^2')} genap, maka <i>n</i> genap. <b>Bukti:</b> misalkan <i>n</i> ganjil, ${t("n = 2k + 1")}. Maka ${t("n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1")} ganjil. Jadi <i>n</i> ganjil memberi ${t('n^2')} ganjil, yaitu kontraposisinya. ∎</p>
      <p><b>Bukti dengan kontradiksi.</b> Andaikan pernyataan itu salah dan turunkan sesuatu yang mustahil. <b>Klaim:</b> ${t(String.raw`\sqrt{2}`)} irasional. <b>Bukti:</b> misalkan ${t(String.raw`\sqrt{2} = a/b`)} dalam bentuk paling sederhana. Maka ${t("a^2 = 2b^2")}, sehingga ${t('a^2')} genap, sehingga <i>a</i> genap (klaim yang baru dibuktikan): ${t("a = 2c")}. Maka ${t("4c^2 = 2b^2")}, sehingga ${t("b^2 = 2c^2")} dan <i>b</i> juga genap. Keduanya genap bertentangan dengan bentuk paling sederhana. ∎</p>
      <p><b>Bukti Euclid bahwa ada tak hingga banyak bilangan prima</b> (Elements, Buku IX, Proposisi 20) adalah klasik lainnya. Andaikan bilangan prima hanya ${t("p_1, \\dots, p_k")}. Misalkan ${t("N = p_1 p_2 \\cdots p_k + 1")}. Membagi <i>N</i> dengan ${t('p_i')} mana pun menyisakan 1, sehingga tidak ada yang membagi <i>N</i>. Tetapi <i>N</i> &gt; 1 memiliki suatu faktor prima, yang tidak ada dalam daftar: sebuah kontradiksi.</p>
      ${tbl(["bilangan prima yang dipakai", "<i>N</i>", "faktor dari <i>N</i>"], M.EUCLID.map(([k, N, f]) => [M.PRIMES.slice(0, k).join(', '), N, f.join(' × ')]))}
      <p>Hati-hati: <i>N</i> sendiri tidak harus prima. Dengan ${M.NOT_PRIME_K} bilangan prima pertama, ${M.EUCLID[M.NOT_PRIME_K - 1][1]} = ${M.EUCLID[M.NOT_PRIME_K - 1][2].join(' × ')}. Bukti itu hanya memerlukan faktor prima dari <i>N</i> yang baru.</p>`,
    cam: cam('contra'), lit: 'newPrime', look: {}, scene: 'contra',
    fig: "Bilangan prima Euclid",
  },
  {
    kicker: '2.3', title: "Induksi matematika", sub: "domino pertama, dan setiap domino merobohkan domino berikutnya",
    body: `
      <p class="lede">Untuk membuktikan pernyataan <i>P</i>(<i>n</i>) bagi setiap bilangan bulat <i>n</i> ≥ 1, <b>induksi</b> membuktikan dua hal:</p>
      <ul>
        <li><b>langkah basis:</b> <i>P</i>(1) benar;</li>
        <li><b>langkah induktif:</b> untuk setiap <i>k</i> ≥ 1, jika <i>P</i>(<i>k</i>) benar (<b>hipotesis induksi</b>), maka <i>P</i>(<i>k</i> + 1) benar.</li>
      </ul>
      <p>Maka <i>P</i>(1) memberi <i>P</i>(2), yang memberi <i>P</i>(3), dan seterusnya, seperti barisan domino.</p>
      <p><b>Klaim.</b> ${t(String.raw`1 + 2 + \cdots + n = \dfrac{n(n+1)}{2}`)} untuk setiap <i>n</i> ≥ 1.</p>
      <p><b>Basis.</b> ${t(String.raw`1 = \tfrac{1 \cdot 2}{2}`)}.</p>
      <p><b>Langkah induktif.</b> Andaikan ${t(String.raw`1 + \cdots + k = \tfrac{k(k+1)}{2}`)}. Tambahkan ${t("k + 1")} pada kedua ruas:</p>
      <div class="eq">${tex(String.raw`1 + \cdots + k + (k+1) = \frac{k(k+1)}{2} + (k+1) = \frac{(k+1)(k+2)}{2},`)}</div>
      <p>yang merupakan rumus untuk ${t("k + 1")}. ∎</p>
      <p>Gambar menunjukkan mengapa rumus itu benar. Jumlahnya adalah tangga dengan <i>n</i> kolom. Tangga kedua yang terbalik pas di atasnya, membentuk persegi panjang <i>n</i> kali <i>n</i> + 1, sehingga dua kali jumlahnya adalah ${t('n(n+1)')}. Untuk <i>n</i> = ${M.NMAX}: 1 + 2 + … + ${M.NMAX} = ${M.NMAX} · ${M.NMAX + 1} / 2 = ${M.tri(M.NMAX)}. Konon Gauss kecil menemukan 1 + … + 100 = ${M.tri(100)} dengan cara ini.</p>`,
    cam: cam('induct'), lit: 'copy', look: {}, scene: 'induct',
    fig: "Tangga, digandakan",
  },
  {
    kicker: '2.4', title: "Induksi kuat", sub: "bertumpu pada setiap kasus sebelumnya, bukan hanya yang terakhir",
    body: `
      <p class="lede">Pada <b>induksi kuat</b>, langkah induktif boleh mengandaikan <i>P</i>(<i>j</i>) untuk <i>setiap</i> <i>j</i> sampai <i>k</i>, bukan hanya <i>P</i>(<i>k</i>). Induksi ini membuktikan pernyataan yang sama dengan induksi biasa, tetapi beberapa bukti perlu menjangkau lebih jauh ke belakang.</p>
      <p><b>Klaim.</b> Setiap besar ongkos pos sebesar ${M.FROM} sen atau lebih dapat dibuat dari perangko ${M.STAMPS[0]} sen dan ${M.STAMPS[1]} sen.</p>
      <p><b>Basis.</b> Empat kasus, ${M.BASES.join(', ')}:</p>
      ${tbl(['cents', 'stamps'], M.BASES.map(n => [n, M.make(n).join(' + ')]))}
      <p><b>Langkah induktif.</b> Misalkan <i>k</i> ≥ ${M.BASES.at(-1)}, dan andaikan setiap besar dari ${M.FROM} sampai <i>k</i> dapat dibuat. Maka ${t("k + 1 - 4 = k - 3")} paling sedikit ${M.FROM} dan paling banyak <i>k</i>, sehingga dapat dibuat; tambahkan satu perangko 4 sen untuk mendapat ${t("k + 1")}. ∎</p>
      <p>Langkah itu menjangkau empat kasus ke belakang, itulah sebabnya diperlukan empat basis. Pada gambar, setiap baris dari ${M.FROM + 4} dan seterusnya adalah baris empat di atasnya ditambah satu perangko 4 sen berwarna merah.</p>
      <p>Batasnya tajam: ${M.LAST_GAP} sen tidak dapat dibuat (begitu pula ${M.NO_WAY.slice(0, -1).join(', ')}). Induksi kuat juga cara membuktikan bahwa setiap bilangan bulat ≥ 2 adalah hasil kali bilangan prima: <i>k</i> + 1 adalah prima atau hasil kali dua bilangan yang lebih kecil, masing-masing tercakup oleh hipotesis.</p>`,
    cam: cam('strong'), lit: 'stampRows', look: {}, scene: 'strong',
    fig: "Ongkos pos dari perangko 4 dan 5",
  },
  {
    kicker: '2.5', title: "Ketika induksi keliru", sub: "semua kuda berwarna sama?",
    body: `
      <p class="lede">Bukti induksi hanya sekuat langkahnya yang paling lemah. Bukti palsu terkenal dari George Pólya menunjukkan bagaimana sebuah langkah dapat diam-diam gagal untuk satu nilai <i>k</i>.</p>
      <p><b>“Klaim.”</b> Dalam kelompok berisi <i>n</i> kuda mana pun, semuanya berwarna sama.</p>
      <p><b>“Basis.”</b> Satu kuda berwarna sama dengan dirinya sendiri. Benar.</p>
      <p><b>“Langkah.”</b> Ambil <i>k</i> + 1 kuda. <i>k</i> kuda pertama berwarna sama menurut hipotesis, begitu pula <i>k</i> kuda terakhir. Kedua kelompok itu beririsan, sehingga semua <i>k</i> + 1 kuda berwarna sama.</p>
      <p>Cacatnya: kedua kelompok berbagi ${t("k - 1")} kuda. Untuk <i>k</i> + 1 = ${M.HMAX} keduanya berbagi ${M.overlap(M.HMAX)}, tetapi untuk <i>k</i> + 1 = 2 keduanya berbagi <b>nol</b>: kuda pertama dan kuda kedua adalah kelompok yang terpisah, dan tidak ada yang menghubungkan warna keduanya. Langkah dari 1 ke 2 gagal, sehingga setiap domino sesudahnya tidak pernah dirobohkan.</p>
      <p>Pelajarannya: langkah induktif harus berlaku untuk <b>setiap</b> <i>k</i> mulai dari basis. Periksalah kasus terkecil dari langkah itu dengan tangan.</p>
      <p><b>Contoh penyangkal</b> adalah cara lain untuk menunjukkan klaim salah: satu kasus tempat klaim itu gagal, seperti <i>n</i> = ${M.FIRST_FAIL} untuk polinomial Euler.</p>`,
    cam: cam('horses'), lit: 'overlap', look: {}, scene: 'horses',
    fig: "Langkah dari 1 ke 2",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  bars: { text: "n² + n + 41 untuk n = 0 sampai 40. Biru: prima. Batang merah adalah nilai pertama yang bukan prima.", facts: s => { const k = M.openAt(at(s, 'open')).k; return [['n', k], ['value', M.euler(k)], ['prime', M.isPrime(M.euler(k)) ? 'yes' : 'no']]; } },
  odds: { text: `Dua bilangan ganjil, ${m7} = 2·${M.halves(m7)} + 1 dan ${m5} = 2·${M.halves(m5)} + 1, sebagai pasangan dengan satu satuan tersisa. Kedua sisa itu berpasangan.`, facts: () => [['sum', M.SUM], ['pairs', M.SUM / 2]] },
  primes: { text: "Daftar bilangan prima, yang dianggap mencakup semuanya.", facts: s => [["bilangan prima yang dipakai", M.contraAt(at(s, 'contra')).k]] },
  euclidN: { text: "N = hasil kali bilangan prima dalam daftar, ditambah 1. Setiap bilangan prima dalam daftar menyisakan 1, sehingga tidak ada yang membagi N.", facts: s => [['N', M.EUCLID[M.contraAt(at(s, 'contra')).k - 1][1]]] },
  newPrime: { text: "Faktor prima dari N. Faktor itu tidak mungkin ada dalam daftar, sehingga daftar itu bukan semua bilangan prima.", facts: s => [['factors', M.EUCLID[M.contraAt(at(s, 'contra')).k - 1][2].join(' × ')]] },
  stairs: { text: "Jumlah 1 + 2 + … + n sebagai tangga dengan n kolom.", facts: s => { const n = M.inductAt(at(s, 'induct')).n; return [['n', n], ['sum', M.triSum(n)]]; } },
  copy: { text: "Tangga yang sama dibalik. Bersama yang pertama, tangga ini mengisi persegi panjang n kali (n + 1), sehingga dua kali jumlahnya adalah n(n + 1).", facts: s => { const n = M.inductAt(at(s, 'induct')).n; return [['rectangle', `${n} × ${n + 1} = ${n * (n + 1)}`]]; } },
  stampRows: { text: `Ongkos pos dari ${M.FROM} sampai ${M.SROWS.at(-1)} sen. Empat baris pertama adalah basis; setiap baris berikutnya menambahkan perangko 4 sen pada baris empat di atasnya.`, facts: () => [['bases', M.BASES.join(', ')], ["terbesar yang tidak mungkin", `${M.LAST_GAP}¢`]] },
  horses: { text: "Barisan n + 1 kuda, dibagi menjadi n pertama dan n terakhir.", facts: s => [['horses', M.horsesAt(at(s, 'horses')).n1]] },
  overlap: { text: "Dua kelompok berisi n kuda. Argumen ini memerlukan satu kuda di keduanya; dengan 2 kuda tidak ada.", facts: s => { const n1 = M.horsesAt(at(s, 'horses')).n1; return [['shared', M.overlap(n1)]]; } },
};
