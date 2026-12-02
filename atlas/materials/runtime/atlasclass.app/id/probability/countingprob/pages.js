// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const n0 = x => x.toLocaleString('en-US');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const H = M.HALF, P = M.PERM, S = M.STARS;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Ruang sampel dan pencacahan", sub: "probabilitas sebagai pencacahan",
    body: `
      <p class="lede">Berapa banyak orang yang harus ada dalam sebuah ruangan agar lebih mungkin daripada tidak bahwa dua di antaranya berulang tahun pada hari yang sama? Dengan 365 hari dalam setahun, jawabannya hanya ${H}.</p>
      <p>Kurva pada gambar adalah peluang itu, dihitung eksak untuk setiap ukuran ruangan dari 1 sampai ${M.BDAY.max}. Kurva melewati 1/2 pada <i>n</i> = ${H} (${f(M.pMatch(H), 4)}) dan 0.99 pada <i>n</i> = ${M.N99}. Lingkaran adalah satu tahun, dan bola-bola adalah satu ruangan berisi ${H} orang pada hari ulang tahun mereka.</p>
      <p>Intuisi gagal karena pertanyaannya bukan tentang satu orang tertentu. ${H} orang membentuk ${M.PAIRS(H)} pasangan, dan setiap pasangan adalah peluang untuk cocok.</p>
      <p>Bab ini membangun probabilitas dari dasar. Ia dimulai dengan <b>ruang sampel</b> dan tiga aksioma. Ketika hasil-hasilnya sama mungkin, peluang menjadi pencacahan, sehingga sisa bab ini membahas cara mencacah dengan baik: aturan perkalian, permutasi dan kombinasi, inklusi–eksklusi, serta bintang dan batang.</p>
      <p>Pelajaran ini adalah inti mata kuliah pertama probabilitas di universitas, yang diambil setelah satu tahun kalkulus oleh mahasiswa matematika, statistika, teknik, ilmu komputer, dan ekonomi.</p>`,
    cam: { target: [ST.birthday - 1.6, 3.3, 0], az: -6, el: 5, dist: 46 }, lit: 'room', look: {}, scene: 'birthday',
    fig: "Dua orang, satu hari ulang tahun",
  },
  {
    kicker: '1.1', title: "Ruang sampel dan aksioma", sub: "apa itu peluang, dalam tiga aturan",
    body: `
      <p class="lede"><b>Ruang sampel</b> S dari sebuah percobaan adalah himpunan semua hasil yang mungkin. <b>Kejadian</b> adalah himpunan bagian dari S. Fungsi peluang P memberikan sebuah bilangan kepada setiap kejadian.</p>
      <p>Lempar koin tiga kali. S memiliki 2 × 2 × 2 = 8 hasil, dari HHH sampai TTT. Kejadian A, “setidaknya dua kepala”, adalah himpunan bagian {HHH, HHT, HTH, THH}. Kejadian B, “lemparan pertama kepala”, adalah {HHH, HHT, HTH, HTT}.</p>
      <p>Karena kejadian adalah himpunan, bahasa himpunan adalah bahasa kejadian. A ∪ B (“A atau B”) terjadi jika setidaknya satu terjadi; A ∩ B (“A dan B”) jika keduanya terjadi; A<sup>c</sup> jika A tidak terjadi.</p>
      <p><b>Aksioma.</b> Pada 1933 Andrey Kolmogorov menunjukkan bahwa seluruh probabilitas mengikuti dari tiga aturan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&1.\ \ P(A) \ge 0 \text{ for every event } A \\ &2.\ \ P(S) = 1 \\ &3.\ \ P(A_1 \cup A_2 \cup \cdots) = P(A_1) + P(A_2) + \cdots \\ &\qquad \text{if } A_1, A_2, \ldots \text{ are disjoint}\end{aligned}`)}</div>
      <p>Segala hal lain adalah konsekuensinya. A dan A<sup>c</sup> saling lepas dan memenuhi S, sehingga P(A<sup>c</sup>) = 1 − P(A). Jika A ⊆ B, maka P(A) ≤ P(B). Memecah A ∪ B menjadi bagian-bagian yang saling lepas memberi <b>aturan penjumlahan</b>:</p>
      <div class="eq">${tex(String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B) = \tfrac{${M.NA}}{8} + \tfrac{${M.NB}}{8} - \tfrac{${M.NAB}}{8} = \tfrac{${M.NAorB}}{8}`)}</div>
      <p>Irisan HHH, HHT, HTH dihitung sekali dalam P(A) dan sekali lagi dalam P(B), sehingga dikurangkan sekali. Pada gambar, kedelapan hasil berada di wilayahnya: ${M.NAorB} di antaranya terletak di A atau B.</p>`,
    cam: { target: [ST.coins + 0.2, 3.3, 0], az: 0, el: 3, dist: 37 }, lit: 'eventA', look: {}, scene: 'coins',
    fig: "Delapan hasil",
  },
  {
    kicker: '1.2', title: "Definisi naif dan aturan perkalian", sub: "ketika setiap hasil sama mungkin",
    body: `
      <p class="lede">Jika S berhingga dan setiap hasil sama mungkin, maka peluang suatu kejadian adalah pecahan hasil yang ada di dalamnya:</p>
      <div class="eq">${tex(String.raw`P(A) = \frac{|A|}{|S|} = \frac{\text{outcomes in } A}{\text{outcomes in } S}`)}</div>
      <p>Inilah <b>definisi naif</b>. Beginilah probabilitas bermula: pada 1654 Blaise Pascal dan Pierre de Fermat menyelesaikan pertanyaan para penjudi dengan mencacah hasil yang sama mungkin. Definisi ini memerlukan simetri, sehingga gagal untuk koin yang tidak seimbang atau untuk “apakah besok hujan”, yang hasilnya tidak sama mungkin.</p>
      <p><b>Aturan perkalian.</b> Jika sebuah percobaan memiliki beberapa tahap, dan tahap 1 memiliki <i>n</i><sub>1</sub> hasil, lalu untuk masing-masingnya tahap 2 memiliki <i>n</i><sub>2</sub>, dan seterusnya, maka seluruh percobaan memiliki <i>n</i><sub>1</sub><i>n</i><sub>2</sub>⋯ hasil.</p>
      <p>Memilih setelan dari ${M.OUTFIT.stages[0]} kemeja, ${M.OUTFIT.stages[1]} celana, dan ${M.OUTFIT.stages[2]} sepatu adalah pohon dengan ${M.OUTFIT.stages.join(' × ')} = ${M.LEAVES} daun, satu untuk setiap setelan. Setiap jalur dari akar adalah satu setelan; jalur merah menelusuri semuanya.</p>
      <p>Tahap-tahapnya tidak harus saling bebas; hanya <i>banyaknya</i> pilihan pada setiap tahap yang tidak boleh bergantung pada pilihan sebelumnya. Tiga lemparan pada 1.1 adalah pohon dengan 2 × 2 × 2 = 8 daun.</p>
      <p><b>Pengambilan sampel dengan pengembalian.</b> Memilih <i>k</i> kali dari <i>n</i> objek, dengan pengembalian dan berurutan, memberi <i>n</i><sup><i>k</i></sup> hasil. PIN 4 digit memiliki 10<sup>4</sup> = ${n0(1e4)} kemungkinan, sehingga sebuah tebakan benar dengan peluang 1/${n0(1e4)}.</p>`,
    cam: { target: [ST.tree - 0.4, 3.4, 0], az: 0, el: 3, dist: 37 }, lit: 'path', look: {}, scene: 'tree',
    fig: "Dua puluh empat setelan",
  },
  {
    kicker: '1.3', title: "Permutasi dan kombinasi", sub: "urutan penting, atau tidak",
    body: `
      <p class="lede">Memilih <i>k</i> dari <i>n</i> objek berbeda <b>tanpa pengembalian</b>, ada <i>n</i>(<i>n</i> − 1)⋯(<i>n</i> − <i>k</i> + 1) daftar berurutan, dan C(<i>n</i>, <i>k</i>) himpunan tak berurutan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\binom{n}{k} &= \frac{n(n-1)\cdots(n-k+1)}{k!} \\ &= \frac{n!}{k!\,(n-k)!}\end{aligned}`)}</div>
      <p>Setiap himpunan berisi <i>k</i> dapat diurutkan dalam <i>k</i>! cara, sehingga membagi cacah berurutan dengan <i>k</i>! menghitung setiap himpunan sekali. Dari ${P.n} orang, seorang ketua, wakil ketua, dan bendahara dapat dipilih dalam ${P.n} × ${P.n - 1} × ${P.n - 2} = ${M.P_NK} cara; sebuah panitia beranggota ${P.k}, yang urutannya tidak penting, dalam ${M.P_NK}/${P.k}! = ${M.C_NK} cara.</p>
      ${tbl(['', "urutan penting", "urutan tidak penting"], [["dengan pengembalian", "<i>n</i><sup><i>k</i></sup>", 'C(<i>n</i> + <i>k</i> − 1, <i>k</i>) (1.6)'], ["tanpa pengembalian", "<i>n</i>!/(<i>n</i> − <i>k</i>)!", 'C(<i>n</i>, <i>k</i>)']])}
      <p><b>Segitiga Pascal.</b> Baris <i>n</i> mendaftar C(<i>n</i>, 0) sampai C(<i>n</i>, <i>n</i>), dan setiap bilangan adalah jumlah dua bilangan di atasnya. <b>Bukti cerita</b> menjelaskan alasannya: untuk memilih <i>k</i> dari 8 orang, orang ke-8 terpilih (pilih <i>k</i> − 1 lagi dari 7 lainnya) atau tidak (pilih semua <i>k</i> dari 7 orang itu). Jadi C(8, <i>k</i>) = C(7, <i>k</i> − 1) + C(7, <i>k</i>). Baris 8 berjumlah 2<sup>8</sup> = ${2 ** 8}, banyaknya himpunan bagian dari 8 orang.</p>
      <p><b>Contoh: full house.</b> Satu tangan poker adalah 5 dari 52 kartu, dengan semua C(52, 5) = ${n0(M.HANDS)} tangan sama mungkin. Full house adalah tiga kartu dari satu angka dan dua dari angka lain: pilih angka untuk yang tiga (13), tiga dari 4 jenisnya (C(4, 3) = 4), angka untuk pasangan (tersisa 12) dan dua jenisnya (C(4, 2) = 6):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{full house}) &= \frac{13 \cdot 4 \cdot 12 \cdot 6}{${n0(M.HANDS).replace(/,/g, '{,}')}} \\ &= \frac{${n0(M.FULL).replace(/,/g, '{,}')}}{${n0(M.HANDS).replace(/,/g, '{,}')}} \approx ${f(M.P_FULL, 5)}\end{aligned}`)}</div>`,
    cam: { target: [ST.pascal + 0.4, 3.9, 0], az: 0, el: 3, dist: 33 }, lit: 'pascalRule', look: {}, scene: 'pascal',
    fig: "Segitiga Pascal",
  },
  {
    kicker: '1.4', title: "Masalah ulang tahun", sub: "komplemen, dan sebuah hasil kali",
    body: `
      <p class="lede">Dalam ruangan berisi <i>n</i> orang, berapa peluang bahwa setidaknya dua orang berulang tahun pada hari yang sama? Ambil 365 hari ulang tahun yang sama mungkin dan abaikan 29 Februari.</p>
      <p>“Setidaknya ada satu yang cocok” memiliki banyak kasus. Komplemennya, “semua berbeda”, hanya satu, jadi cacahlah yang itu. Orang pertama boleh berulang tahun pada salah satu dari 365 hari, orang kedua pada salah satu dari 364 hari lainnya, dan seterusnya (aturan perkalian):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&P(\text{no match}) \\ &\quad = \frac{365 \cdot 364 \cdots (365 - n + 1)}{365^n}\end{aligned}`)}</div>
      <p>Jadi P(setidaknya satu cocok) = 1 − P(tidak ada yang cocok). Untuk <i>n</i> = ${H} nilainya ${f(M.pMatch(H), 4)}, tepat di atas 1/2. Untuk <i>n</i> = 30 nilainya ${f(M.pMatch(30), 3)}, dan untuk <i>n</i> = 50, ${f(M.pMatch(50), 3)}. Dengan 366 orang, kecocokan pasti terjadi, menurut prinsip sarang merpati.</p>
      ${tbl(["<i>n</i>", 10, 20, H, 30, 40, 50, M.N99], [['P(match)', ...[10, 20, H, 30, 40, 50, M.N99].map(n => f(M.pMatch(n), 3))]])}
      <p><b>Mengapa begitu sedikit?</b> Yang penting adalah banyaknya pasangan, dan C(<i>n</i>, 2) tumbuh seperti <i>n</i><sup>2</sup>. ${H} orang membentuk C(${H}, 2) = ${M.PAIRS(H)} pasangan, masing-masing cocok dengan peluang 1/365.</p>
      <p><b>Periksa dengan simulasi.</b> Dalam ${n0(M.SIMB.rooms)} ruangan acak berisi ${H} orang, ${M.SIM_HITS} memiliki ulang tahun yang sama: ${f(M.SIM_HITS / M.SIMB.rooms, 3)}, dekat dengan nilai eksak ${f(M.pMatch(H), 3)}.</p>
      <p>Ulang tahun sebenarnya tidak persis seragam (beberapa waktu dalam setahun memiliki lebih banyak kelahiran daripada yang lain). Itu justru membuat kecocokan lebih mungkin: distribusi seragam memberi peluang kecocokan terkecil.</p>`,
    cam: { target: [ST.birthday - 1.6, 3.3, 0], az: 0, el: 3, dist: 45 }, lit: 'half', look: {}, scene: 'birthday',
    fig: "Lebih dari separuh pada 23",
  },
  {
    kicker: '1.5', title: "Inklusi–eksklusi dan masalah kecocokan", sub: "tambahkan, kurangi irisan, tambahkan kembali",
    body: `
      <p class="lede">Untuk dua kejadian, P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Untuk <i>n</i> kejadian, <b>inklusi–eksklusi</b> bergantian: tambahkan yang tunggal, kurangi pasangan, tambahkan tripel, dan seterusnya.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P\Big(\bigcup_{i=1}^n A_i\Big) &= \sum_i P(A_i) - \sum_{i<j} P(A_i \cap A_j) \\ &\quad + \sum_{i<j<k} P(A_i \cap A_j \cap A_k) - \cdots\end{aligned}`)}</div>
      <p><b>Masalah kecocokan</b> (Pierre de Montmort, 1708). <i>n</i> surat dimasukkan secara acak ke dalam <i>n</i> amplop yang beralamat. Berapa peluang bahwa setidaknya satu surat berada di amplopnya sendiri?</p>
      <p>Misalkan A<sub><i>i</i></sub> adalah “surat <i>i</i> berada di amplop <i>i</i>”. P(A<sub><i>i</i></sub>) = 1/<i>n</i>. <i>k</i> surat tertentu semuanya cocok dengan peluang (<i>n</i> − <i>k</i>)!/<i>n</i>!, dan ada C(<i>n</i>, <i>k</i>) cara memilihnya, sehingga jumlah ke-<i>k</i> adalah C(<i>n</i>, <i>k</i>)(<i>n</i> − <i>k</i>)!/<i>n</i>! = 1/<i>k</i>!:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&P(\text{at least one match}) \\ &\quad = 1 - \frac{1}{2!} + \frac{1}{3!} - \cdots + \frac{(-1)^{n+1}}{n!} \\ &\quad \longrightarrow 1 - \frac{1}{e} \approx ${f(M.LIMIT, 4)}\end{aligned}`)}</div>
      <p>Deret ini adalah deret Taylor dari 1 − <i>e</i><sup>−1</sup>. Ia menetap dengan cepat: pada <i>n</i> = 7 ia sudah sama dengan limitnya sampai 4 angka desimal, sehingga peluangnya sekitar ${f(100 * M.LIMIT, 0)}% untuk 7 surat atau 7 juta.</p>
      <p>Untuk ${M.MATCH.n} surat nilainya ${f(M.pAnyMatch(M.MATCH.n), 4)}: ${n0(M.DERANGE(M.MATCH.n))} dari ${M.MATCH.n}! = 720 urutan tidak memiliki kecocokan. Pada gambar, ${M.anySoFar(M.MATCH.perms - 1)} dari ${M.MATCH.perms} pengacakan memiliki setidaknya satu.</p>`,
    cam: { target: [ST.match - 0.5, 3.0, 0], az: 0, el: 3, dist: 42 }, lit: 'limit', look: {}, scene: 'match',
    fig: "Surat dalam amplop",
  },
  {
    kicker: '1.6', title: "Bintang dan batang", sub: "pengambilan sampel dengan pengembalian, urutan tidak penting",
    body: `
      <p class="lede">Ada berapa cara memasukkan <i>k</i> bola identik ke dalam <i>n</i> kotak yang dapat dibedakan? Jawabannya adalah entri keempat dari tabel pengambilan sampel: C(<i>n</i> + <i>k</i> − 1, <i>k</i>).</p>
      <p><b>Kodenya.</b> Tuliskan setiap cara sebagai satu baris berisi ${S.k} bintang (bola-bola) dan ${S.n - 1} batang (sekat di antara ${S.n} kotak). ★★|★★★||★★ berarti 2, 3, 0, dan 2. Setiap baris berisi ${S.k} bintang dan ${S.n - 1} batang adalah tepat satu cara, jadi cacahlah barisnya: pilih ${S.n - 1} dari ${S.n + S.k - 1} tempat yang berisi batang.</p>
      <div class="eq">${tex(String.raw`\binom{n + k - 1}{n - 1} = \binom{${S.n + S.k - 1}}{${S.n - 1}} = ${M.WAYS}`)}</div>
      <p>Jika setiap kotak harus mendapat setidaknya satu bola, taruh satu di tiap kotak lebih dulu, lalu tempatkan ${S.k - S.n} sisanya dengan bebas: C(${S.k - S.n} + ${S.n - 1}, ${S.n - 1}) = C(${S.k - 1}, ${S.n - 1}) = ${M.WAYS_POS} cara.</p>
      <p><b>Peringatan tentang peluang.</b> ${M.WAYS} cara ini <i>tidak</i> sama mungkin jika bola dilempar secara acak. Semua ${S.k} di kotak 1 hanya dapat terjadi dengan satu cara, tetapi 2, 2, 2, 1 dapat terjadi dengan 7!/(2! 2! 2! 1!) = ${M.fact(7) / 8} cara jika bola-bola dibedakan. Definisi naif memerlukan hasil yang sama mungkin, jadi cacahlah dengan bola yang diberi label. Fisikawan menyebut partikel identik yang memang mengikuti cacahan ini boson (statistika Bose–Einstein).</p>
      <p>Bintang dan batang juga mencacah solusi bilangan bulat: <i>x</i><sub>1</sub> + ⋯ + <i>x</i><sub>${S.n}</sub> = ${S.k} dengan setiap <i>x</i><sub><i>i</i></sub> ≥ 0 memiliki ${M.WAYS} solusi.</p>`,
    cam: { target: [ST.stars, 0.9, 0], az: 0, el: 3, dist: 35 }, lit: 'code', look: {}, scene: 'stars',
    fig: "Tujuh bola, empat kotak",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  // coins
  outcomes: { text: "Tiga lemparan koin adil: 8 hasil, masing-masing berpeluang 1/8. Hitam adalah kepala, putih adalah ekor.", facts: () => [['outcomes', '8'], ['each', f(1 / 8, 3)]] },
  eventA: { text: "A, setidaknya dua kepala: baris yang diarsir, dan cakram merah. P(A) = 4/8.", facts: () => [['|A|', `${M.NA}`], ['P(A)', f(M.NA / 8, 3)], ['P(A ∪ B)', f(M.NAorB / 8, 3)]] },
  eventB: { text: "B, lemparan pertama kepala: cakram biru. Ia beririsan dengan A di HHH, HHT, dan HTH.", facts: () => [['|B|', `${M.NB}`], ["|A ∩ B|", `${M.NAB}`], ['P(A ∩ B)', f(M.NAB / 8, 3)]] },
  toss: { text: "Satu kali lempar tiga koin jatuh pada salah satu dari 8 hasil secara acak. Dalam banyak lemparan, separuhnya jatuh di A.", facts: s => { const k = M.tossIdx(M.clk(s, 'coins')); return [['toss', `${k + 1}`], ['outcome', M.word(M.OUT[M.TOSSES[k]])], ["di A sejauh ini", `${M.hitsA(k)} of ${k + 1}`]]; } },
  // tree
  branches: { text: "Setiap tahap mengalikan banyaknya jalur: 3, lalu 12, lalu 24.", facts: () => [['shirts', '3'], ["× celana", '4'], ["× sepatu", '2'], ['outfits', `${M.LEAVES}`]] },
  path: { text: "Satu setelan adalah satu jalur dari akar ke daun.", facts: s => { const j = M.leafIdx(M.clk(s, 'tree')), [a, b, c] = M.pathOf(j); return [['outfit', `${j + 1} of ${M.LEAVES}`], ['shirt', `${a + 1}`], ['pants', `${b + 1}`], ['shoes', `${c + 1}`]]; } },
  // pascal
  triangle: { text: "Baris n segitiga Pascal mendaftar C(n, k), banyaknya cara memilih k hal dari n.", facts: () => [["baris yang ditampilkan", "0 sampai 8"], ['C(7, 3)', `${M.choose(7, 3)}`]] },
  row8: { text: "Baris 8: banyaknya cara memilih 0, 1, …, 8 orang dari 8. Bersama-sama mereka mencacah setiap himpunan bagian.", facts: () => [...[0, 1, 2, 3, 4].map(k => [`C(8, ${k})`, `${M.choose(8, k)}`]), ['sum', `${2 ** 8}`]] },
  pascalRule: { text: "Setiap entri adalah jumlah dua entri di atasnya: orang ke-8 ada di dalam kelompok terpilih atau tidak.", facts: s => { const k = M.pascalK(M.clk(s, 'pascal')); return [[`C(8, ${k})`, `${M.choose(8, k)}`], [`C(7, ${k - 1})`, `${M.choose(7, k - 1)}`], [`C(7, ${k})`, `${M.choose(7, k)}`]]; } },
  // birthday
  curve: { text: "P(setidaknya dua dari n orang berulang tahun sama), untuk n dari 1 sampai 60.", facts: s => { const n = M.bdayN(M.clk(s, 'birthday')); return [['n', `${n}`], ['P(match)', f(M.pMatch(n), 4)], ['pairs', `${M.PAIRS(n)}`]]; } },
  half: { text: `Pada n = ${H} peluang itu pertama kali melewati 1/2.`, facts: () => [[`P(cocok), n = ${H - 1}`, f(M.pMatch(H - 1), 4)], [`P(cocok), n = ${H}`, f(M.pMatch(H), 4)]] },
  year: { text: "Satu tahun sebagai lingkaran 365 hari, dengan satu tanda di awal tiap bulan.", facts: () => [['days', '365'], ['P(a given day)', f(1 / 365, 5)]] },
  room: { text: `Satu ruangan berisi ${H} orang yang diundi secara acak, masing-masing pada hari ulang tahunnya.`, facts: s => { const k = M.roomN(M.clk(s, 'birthday')); return [["orang sejauh ini", `${k}`], ['pairs', `${M.PAIRS(k)}`]]; } },
  shared: { text: "Dua orang yang lahir pada hari yang sama. Di ruangan ini hal itu terjadi pada dua hari yang berbeda.", facts: () => [["hari yang sama", `${new Set(M.SHARED).size}`]] },
  // match
  pn: { text: "Peluang setidaknya satu kecocokan dengan n surat, dengan inklusi–eksklusi.", facts: () => [1, 2, 3, 4, 5, 6].map(n => [`n = ${n}`, f(M.pAnyMatch(n), 4)]) },
  limit: { text: "Seiring n bertambah, peluang menetap pada 1 − 1/e.", facts: () => [["1 − 1/e", f(M.LIMIT, 6)], ["n = 7", f(M.pAnyMatch(7), 6)]] },
  envelopes: { text: "Enam amplop, beralamat 1 sampai 6.", facts: () => [['orders', '720'], ["tanpa kecocokan", `${M.DERANGE(6)}`]] },
  letters: { text: "Enam surat diacak ke dalam amplop; surat yang berada di amplopnya sendiri berubah merah.", facts: s => { const k = M.permIdx(M.clk(s, 'match')); return [['shuffle', `${k + 1}`], ['matches', `${M.matchesOf(M.PERMS[k])}`], ["setidaknya satu, sejauh ini", `${M.anySoFar(k)} of ${k + 1}`]]; } },
  // stars
  boxes: { text: "Empat kotak yang dapat dibedakan.", facts: () => [['boxes', `${S.n}`]] },
  balls: { text: "Tujuh bola yang tidak dapat dibedakan: hanya banyaknya di tiap kotak yang penting.", facts: s => { const w = M.PLAYED[M.starIdx(M.clk(s, 'stars'))]; return w.map((c, i) => [`box ${i + 1}`, `${c}`]); } },
  code: { text: "Setiap cara adalah satu baris berisi 7 bintang dan 3 batang. Memilih 3 tempat batang dari 10 menentukan caranya.", facts: () => [['places', `${S.n + S.k - 1}`], ['C(10, 3)', `${M.WAYS}`], ["tidak ada kotak kosong", `${M.WAYS_POS}`]] },
};
