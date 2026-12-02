// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const n0 = x => x.toLocaleString('en-US');
const O = M.OUTFIT.map(([, xs]) => xs.length);

export const PAGES = [
  {
    kicker: "Bab 4", title: "Pencacahan", sub: "berapa banyak, tanpa mendaftar semuanya",
    body: `
      <p class="lede">Gembok empat digit memiliki ${M.DIGITS} pilihan pada setiap ${M.WHEELS} rodanya. Ada berapa kode? Bukan 10 + 10 + 10 + 10. Setiap pilihan mengalikan kemungkinan: ${M.DIGITS} × ${M.DIGITS} × ${M.DIGITS} × ${M.DIGITS} = ${n0(M.CODES)}.</p>
      <p>Menghitung tanpa mendaftar disebut <b>kombinatorika</b>. Kombinatorika menentukan seberapa kuat sebuah kata sandi, berapa banyak pengujian yang dibutuhkan sebuah program, seberapa besar peluang sebuah kartu poker, dan berapa lama sebuah algoritma berjalan, karena waktu jalan sering kali merupakan banyaknya langkah.</p>
      <p>Bab ini membangun perangkatnya: aturan penjumlahan dan aturan perkalian (4.1), permutasi (4.2) dan kombinasi (4.3), segitiga Pascal dan teorema binomial (4.4), prinsip sarang merpati (4.5), inklusi–eksklusi (4.6), dan relasi rekurensi (4.7).</p>`,
    cam: cam('open'), lit: 'lock', look: {}, scene: 'open',
    fig: "Sepuluh ribu kode",
  },
  {
    kicker: '4.1', title: "Aturan penjumlahan dan aturan perkalian", sub: "menjumlahkan, lalu mengalikan",
    body: `
      <p class="lede">Dua aturan mendasari semua pencacahan.</p>
      <p><b>Aturan perkalian.</b> Jika suatu tugas berupa rangkaian langkah, dengan <i>m</i> cara untuk langkah pertama dan <i>n</i> cara untuk langkah kedua (apa pun langkah pertamanya), maka ada ${t("m \\cdot n")} cara untuk melakukan keduanya.</p>
      <p>Pada gambar, sebuah pakaian terdiri dari kemeja (${O[0]} pilihan), lalu celana (${O[1]}), lalu sepatu (${O[2]}). <b>Diagram pohon</b> bercabang pada setiap langkah, dan setiap lintasan dari akar ke daun adalah satu pakaian: ${O.join(' × ')} = ${M.OUTFITS}.</p>
      <p><b>Aturan penjumlahan.</b> Jika suatu tugas dapat dilakukan dengan salah satu dari dua cara yang <i>saling lepas</i>, dengan <i>m</i> pilihan untuk yang pertama dan <i>n</i> untuk yang kedua tanpa tumpang tindih, maka ada ${t("m + n")} cara. Memilih satu hidangan dari ${M.SUMRULE[0]} sup <i>atau</i> ${M.SUMRULE[1]} salad memberi ${M.SUMRULE[0]} + ${M.SUMRULE[1]} = ${M.SUMRULE[0] + M.SUMRULE[1]} pilihan; satu sup <i>dan</i> satu salad memberi ${M.SUMRULE[0]} × ${M.SUMRULE[1]} = ${M.SUMRULE[0] * M.SUMRULE[1]}.</p>
      <p>Keduanya bersama-sama menghitung hal seperti kata sandi. Dengan 26 huruf kecil dan 10 digit, kata sandi 6 karakter memiliki ${t('36^6')} = ${n0(36 ** 6)} kemungkinan; banyaknya yang memuat <i>paling sedikit satu digit</i> adalah semuanya dikurangi yang tanpa digit, ${t('36^6 - 26^6')} = ${n0(36 ** 6 - 26 ** 6)}. Menghitung komplemennya sering kali jalan masuk yang mudah.</p>`,
    cam: cam('tree'), lit: 'outfitTree', look: {}, scene: 'tree',
    fig: "Pohon pakaian",
  },
  {
    kicker: '4.2', title: "Permutasi", sub: "susunan, dengan urutan yang diperhitungkan",
    body: `
      <p class="lede">Sebuah <b>permutasi</b> adalah susunan berurutan. Ada berapa cara emas, perak, dan perunggu diberikan kepada ${M.RUNNERS} pelari?</p>
      <p>Dengan aturan perkalian: ${M.RUNNERS} pilihan untuk emas, lalu tersisa ${M.RUNNERS - 1} untuk perak, lalu ${M.RUNNERS - 2} untuk perunggu: ${M.RUNNERS} × ${M.RUNNERS - 1} × ${M.RUNNERS - 2} = ${M.PODIUMS}.</p>
      <p>Banyaknya susunan berurutan dari <i>k</i> objek yang dipilih dari <i>n</i> adalah</p>
      <div class="eq">${tex("P(n, k) = n(n-1)\\cdots(n-k+1) = \\frac{n!}{(n-k)!}")}</div>
      <p>dengan ${t("n! = n(n-1)\\cdots 2 \\cdot 1")} (“<i>n</i> faktorial”), dan 0! = 1. Menyusun semua <i>n</i> memberi ${t('n!')}: ${M.RUNNERS} pelari dapat finis dalam ${n0(M.fact(M.RUNNERS))} urutan.</p>
      <p>Faktorial tumbuh sangat cepat. Satu set 52 kartu dapat dikocok menjadi ${t('52!')} ≈ ${(M.fact(52)).toExponential(1).replace('e+', ' × 10<sup>')}</sup> urutan, sehingga satu set kartu yang dikocok dengan baik hampir pasti berada dalam urutan yang belum pernah dialami set kartu mana pun.</p>
      <p><b>Dengan pengulangan</b>, banyaknya berbeda: barisan sepanjang <i>k</i> dari <i>n</i> simbol, dengan pengulangan diperbolehkan, memiliki ${t('n^k')} kemungkinan (yaitu ${M.DIGITS}<sup>${M.WHEELS}</sup> pada gembok).</p>`,
    cam: cam('perm'), lit: 'podium', look: {}, scene: 'perm',
    fig: "Emas, perak, perunggu",
  },
  {
    kicker: '4.3', title: "Kombinasi", sub: "pemilihan, dengan urutan tidak diperhitungkan",
    body: `
      <p class="lede">Sebuah <b>kombinasi</b> adalah pemilihan tanpa memperhatikan urutan. Ketika ${M.PEOPLE} orang saling berjabat tangan, setiap jabat tangan adalah sebuah <i>pasangan</i>, dan pasangan {Ann, Ben} sama dengan {Ben, Ann}.</p>
      <p>Hitung dulu pasangan berurutan: ${M.PEOPLE} × ${M.PEOPLE - 1} = ${M.P(M.PEOPLE, 2)}. Setiap jabat tangan terhitung dua kali, sekali untuk tiap urutan, sehingga ada ${M.P(M.PEOPLE, 2)} / 2 = ${M.SHAKES}. Pada gambar, itulah ${M.SHAKES} sisi yang menghubungkan ${M.PEOPLE} titik.</p>
      <p>Secara umum, setiap himpunan berisi <i>k</i> objek muncul dalam ${t('k!')} urutan, sehingga banyaknya himpunan bagian dengan <i>k</i> elemen dari himpunan dengan <i>n</i> elemen adalah</p>
      <div class="eq">${tex("\\binom{n}{k} = C(n, k) = \\frac{P(n,k)}{k!} = \\frac{n!}{k!\\,(n-k)!}")}</div>
      <p>dibaca “<i>n</i> pilih <i>k</i>.” Tangan 5 kartu dari 52 kartu: ${t('\\binom{52}{5}')} = ${n0(M.C(52, 5))}. Memilih <i>k</i> yang diambil sama dengan memilih ${t("n - k")} yang ditinggalkan, sehingga ${t("\\binom{n}{k} = \\binom{n}{n-k}")}.</p>
      ${tbl(['', "urutan penting", "urutan tidak diperhitungkan"], [["tanpa pengulangan", `<i>P</i>(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>n</i> − <i>k</i>)!`, `<i>C</i>(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>k</i>!(<i>n</i> − <i>k</i>)!)`], ["pengulangan diperbolehkan", `<i>n</i><sup><i>k</i></sup>`, `<i>C</i>(<i>n</i> + <i>k</i> − 1, <i>k</i>)`]])}
      <p>Entri terakhir, “bintang dan batang”, menghitung pemilihan dengan pengulangan: 3 sendok dari 5 rasa, pengulangan diperbolehkan, adalah ${t('\\binom{7}{3}')} = ${M.C(7, 3)}.</p>`,
    cam: cam('comb'), lit: 'shakes', look: {}, scene: 'comb',
    fig: "Lima belas jabat tangan",
  },
  {
    kicker: '4.4', title: "Segitiga Pascal dan teorema binomial", sub: "setiap entri adalah jumlah dua entri di atasnya",
    body: `
      <p class="lede">Tuliskan bilangan ${t('\\binom{n}{k}')} dalam baris-baris, <i>n</i> = 0, 1, 2, … Setiap entri adalah jumlah dua entri di atasnya: <b>identitas Pascal</b>,</p>
      <div class="eq">${tex("\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}.")}</div>
      <p>Alasannya: tetapkan satu elemen dari <i>n</i> elemen. Sebuah himpunan bagian dengan <i>k</i> elemen memuat elemen itu (pilih ${t("k - 1")} lainnya dari ${t("n - 1")}) atau tidak (pilih semua <i>k</i> dari ${t("n - 1")}).</p>
      <p>Baris-baris itu adalah koefisien dari pangkat suatu jumlah. <b>Teorema binomial</b>:</p>
      <div class="eq">${tex("(x+y)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^{n-k} y^{k}")}</div>
      <p>karena setiap suku memilih <i>y</i> dari <i>k</i> di antara <i>n</i> faktor. Misalnya ${t('(x+y)^4')} = ${M.binom(4)}.</p>
      <p>Dengan <i>x</i> = <i>y</i> = 1 diperoleh ${t("\\sum_k \\binom{n}{k} = 2^n")}: baris 6 berjumlah ${M.rowSum(6)} = 2<sup>6</sup>, banyaknya himpunan bagian dari himpunan dengan 6 elemen, seperti pada 3.1.</p>
      <p>Segitiga ini dinamai menurut risalah Blaise Pascal tahun 1654, tetapi sudah muncul berabad-abad sebelumnya di Tiongkok (Yang Hui, 1261), Persia, dan India.</p>`,
    cam: cam('pascal'), lit: 'triangle', look: {}, scene: 'pascal',
    fig: "Segitiga Pascal",
  },
  {
    kicker: '4.5', title: "Prinsip sarang merpati", sub: "lebih banyak merpati daripada sarang",
    body: `
      <p class="lede">Jika lebih dari <i>k</i> benda dimasukkan ke dalam <i>k</i> kotak, ada kotak yang berisi paling sedikit dua. Jelas, dan ternyata sangat ampuh.</p>
      <p>Di antara ${M.PIGEONS} orang mana pun, ada dua orang yang bulan lahirnya sama: ${M.HOLES} bulan adalah kotaknya, dan ${M.PIGEONS} &gt; ${M.HOLES}. Gambar memasukkan mereka satu per satu; orang ke-${M.PIGEONS} tidak punya tempat baru lagi. Prinsip ini tidak mengatakan bulan <i>yang mana</i>, hanya bahwa ada satu yang pasti berulang.</p>
      <p><b>Bentuk umum:</b> jika <i>N</i> benda dimasukkan ke dalam <i>k</i> kotak, ada kotak yang berisi paling sedikit ${t("\\lceil N/k \\rceil")}. Di antara 100 orang, paling sedikit ${t("\\lceil 100/12 \\rceil")} = ${M.ceilDiv(100, 12)} orang berbulan lahir sama.</p>
      <p>Tiga contoh lagi:</p>
      <ul>
        <li>Ambil 6 bilangan bulat mana pun dari 1 sampai 10: dua di antaranya berjumlah 11. (Kotaknya adalah 5 pasangan {1, 10}, {2, 9}, {3, 8}, {4, 7}, {5, 6}.)</li>
        <li>Dalam kelompok orang mana pun, ada dua orang yang jumlah temannya di kelompok itu sama. (Dengan <i>n</i> orang, jumlah teman berkisar dari 0 sampai <i>n</i> − 1, tetapi 0 dan <i>n</i> − 1 tidak mungkin terjadi bersamaan.)</li>
        <li>Fungsi dari himpunan hingga yang lebih besar ke himpunan yang lebih kecil tidak mungkin satu-satu (Bab 3).</li>
      </ul>`,
    cam: cam('pigeon'), lit: 'people13', look: {}, scene: 'pigeon',
    fig: "Tiga belas ulang tahun, dua belas bulan",
  },
  {
    kicker: '4.6', title: "Inklusi–eksklusi", sub: "tambahkan, kurangi irisan, tambahkan kembali",
    body: `
      <p class="lede">Berapa banyak bilangan dari 1 sampai ${M.N100} yang habis dibagi 2 atau 3?</p>
      <p>${M.BY2} habis dibagi 2 dan ${M.BY3} habis dibagi 3. Tetapi ${M.BY2} + ${M.BY3} menghitung kelipatan 6 dua kali, dan ada ${M.BY6} bilangan seperti itu (${t("\\lfloor 100/6 \\rfloor")}). Kurangkan sekali:</p>
      <div class="eq">${tex(`|A \\cup B| = |A| + |B| - |A \\cap B| = ${M.BY2} + ${M.BY3} - ${M.BY6} = ${M.BY2OR3}.`)}</div>
      <p>Pada gambar, ubin biru adalah kelipatan 2, ubin merah kelipatan 3, dan ubin gelap kelipatan keduanya. Ada ${M.N100 - M.BY2OR3} bilangan yang bukan keduanya.</p>
      <p>Dengan tiga himpunan, jumlahkan yang tunggal, kurangkan yang berpasangan, lalu tambahkan kembali yang tripel, yang tadi ditambahkan tiga kali dan dikurangkan tiga kali:</p>
      <div class="eq">${tex("|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|")}</div>
      <p>Habis dibagi 2, 3, atau 5: ${M.by(2)} + ${M.by(3)} + ${M.by(5)} − ${M.by(6)} − ${M.by(10)} − ${M.by(15)} + ${M.by(30)} = ${M.BY235}. Polanya berlanjut untuk sebarang banyak himpunan, dengan tanda yang berganti-ganti.</p>`,
    cam: cam('incl', { dx: 1 }), lit: 'hundred', look: {}, scene: 'incl',
    fig: "Habis dibagi 2 atau 3",
  },
  {
    kicker: '4.7', title: "Relasi rekurensi", sub: "menghitung dengan membangun dari kasus yang lebih kecil",
    body: `
      <p class="lede">Kadang banyaknya untuk <i>n</i> paling mudah dijelaskan lewat banyaknya untuk <i>n</i> yang lebih kecil. Penjelasan itu adalah <b>relasi rekurensi</b>.</p>
      <p><b>Menara Hanoi.</b> Pindahkan tumpukan cakram dari tiang A ke tiang C, satu cakram setiap kali, tanpa pernah menaruh cakram besar di atas cakram kecil. Untuk memindahkan <i>n</i> cakram: pindahkan ${t("n - 1")} cakram teratas ke B, pindahkan cakram terbesar ke C, lalu pindahkan ${t("n - 1")} cakram itu ke atasnya. Jadi banyaknya langkah memenuhi</p>
      <div class="eq">${tex("T(n) = 2\\,T(n-1) + 1, \\qquad T(1) = 1.")}</div>
      <p>Itu menghasilkan 1, 3, 7, 15, …, dan induksi (Bab 2) membuktikan ${t("T(n) = 2^n - 1")}. Gambar menyelesaikan ${M.DISCS} cakram dalam ${M.hanoiMoves(M.DISCS)} langkah. Cakram dalam legenda, yaitu ${M.LEGEND} cakram, memerlukan ${t('2^{64} - 1')} ≈ ${M.LEGEND_MOVES.toExponential(1).replace('e+', ' × 10<sup>')}</sup> langkah: dengan satu langkah per detik, sekitar ${Math.round(M.LEGEND_YEARS / 1e9)} miliar tahun.</p>
      <p><b>Bilangan Fibonacci</b> didefinisikan oleh ${t("F_n = F_{n-1} + F_{n-2}")} dengan ${t("F_1 = F_2 = 1")}: ${M.FIB.join(', ')}, … Bilangan ini menghitung, misalnya, banyaknya cara menaiki <i>n</i> − 1 anak tangga dengan 1 atau 2 langkah sekali naik: langkah terakhir adalah 1 atau 2, yang membagi hitungan menjadi dua kasus yang lebih kecil.</p>
      <p>Relasi rekurensi menggambarkan waktu jalan algoritma rekursif: ${t("T(n) = 2T(n/2) + n")} pada merge sort memiliki solusi sekitar ${t("n \\log_2 n")}.</p>`,
    cam: cam('hanoi'), lit: 'discs', look: {}, scene: 'hanoi',
    fig: "Menara Hanoi",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  lock: { text: `Gembok empat roda: ${M.DIGITS} pilihan pada setiap roda, dipilih secara bebas.`, facts: s => [['code', M.openAt(at(s, 'open')).code], ['codes', n0(M.CODES)]] },
  outfitTree: { text: "Pohon pilihan. Setiap tingkat adalah satu langkah; setiap lintasan dari akar ke daun adalah satu pakaian.", facts: () => [['outfits', `${O.join(' × ')} = ${M.OUTFITS}`]] },
  runners: { text: `${M.RUNNERS} pelari, siapa pun bisa menang.`, facts: () => [["semua urutan finis", n0(M.fact(M.RUNNERS))]] },
  podium: { text: "Emas, perak, perunggu: urutan penting, dan tidak ada pelari yang meraih dua posisi.", facts: () => [['ways', `${M.RUNNERS}·${M.RUNNERS - 1}·${M.RUNNERS - 2} = ${M.PODIUMS}`]] },
  shakes: { text: "Satu jabat tangan untuk setiap pasangan orang. Pasangan tidak memiliki urutan.", facts: s => [['drawn', M.combAt(at(s, 'comb')).k], ['total', `C(${M.PEOPLE}, 2) = ${M.SHAKES}`]] },
  people: { text: `${M.PEOPLE} orang, masing-masing berjabat tangan dengan ${M.PEOPLE - 1} orang lainnya.`, facts: () => [["pasangan berurutan", M.P(M.PEOPLE, 2)], ['handshakes', M.SHAKES]] },
  triangle: { text: "Segitiga Pascal: baris n berisi C(n, 0) … C(n, n), masing-masing adalah jumlah dua entri di atasnya.", facts: s => { const n = M.pascalAt(at(s, 'pascal')).n; return [['row', n], ['sum', `${M.rowSum(n)} = 2^${n}`]]; } },
  months: { text: "Dua belas bulan: kotaknya.", facts: () => [['boxes', M.HOLES]] },
  people13: { text: `${M.PIGEONS} orang dimasukkan ke bulan lahirnya. Orang ke-${M.PIGEONS} pasti sebulan dengan seseorang.`, facts: s => [['placed', Math.min(M.pigeonAt(at(s, 'pigeon')).k, M.PIGEONS)]] },
  hundred: { text: "Bilangan 1 sampai 100 dalam baris-baris berisi sepuluh. Biru: habis dibagi 2. Merah: habis dibagi 3. Gelap: habis dibagi keduanya, yaitu 6.", facts: () => [["oleh 2", M.BY2], ["oleh 3", M.BY3], ["oleh 6", M.BY6], ["oleh 2 atau 3", M.BY2OR3]] },
  pegs: { text: "Tiga tiang. Hanya cakram teratas pada sebuah tiang yang boleh dipindah, dan tidak boleh ke atas cakram yang lebih kecil.", facts: () => [['pegs', 3]] },
  discs: { text: `${M.DISCS} cakram, dipindahkan dalam ${M.hanoiMoves(M.DISCS)} langkah: T(n) = 2T(n − 1) + 1 = 2ⁿ − 1.`, facts: s => [['move', `${M.hanoiAt(at(s, 'hanoi')).k} of ${M.MOVES.length}`]] },
};
