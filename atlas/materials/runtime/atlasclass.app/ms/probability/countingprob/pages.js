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
    kicker: "Bab 1", title: "Ruang sampel dan pengiraan", sub: "kebarangkalian sebagai pengiraan",
    body: `
      <p class="lede">Berapa ramaikah orang yang mesti ada dalam sebuah bilik sebelum lebih berkemungkinan daripada tidak bahawa dua daripada mereka berkongsi hari lahir? Dengan 365 hari untuk dibahagikan, jawapannya hanya ${H}.</p>
      <p>Lengkung dalam rajah ialah kebarangkalian itu, dikira dengan tepat bagi setiap saiz bilik daripada 1 hingga ${M.BDAY.max}. Ia melepasi 1/2 pada <i>n</i> = ${H} (${f(M.pMatch(H), 4)}) dan 0.99 pada <i>n</i> = ${M.N99}. Gelang itu ialah satu tahun, dan bola-bola itu ialah sebuah bilik berisi ${H} orang pada hari lahir mereka.</p>
      <p>Gerak hati gagal kerana soalan itu bukan tentang mana-mana satu orang. ${H} orang membentuk ${M.PAIRS(H)} pasangan, dan setiap pasangan ialah peluang untuk padanan.</p>
      <p>Bab ini membina kebarangkalian dari asas. Ia bermula dengan <b>ruang sampel</b> dan tiga aksiom. Apabila kesudahan sama kemungkinan, kebarangkalian menjadi pengiraan, jadi bahagian selebihnya bab ini tentang mengira dengan baik: petua pendaraban, pilih atur dan gabungan, rangkuman–kecualian, serta bintang dan palang.</p>
      <p>Subjek ini ialah teras kursus pertama kebarangkalian di universiti, jenis yang diambil selepas setahun kalkulus oleh pelajar matematik, statistik, kejuruteraan, sains komputer dan ekonomi.</p>`,
    cam: { target: [ST.birthday - 1.6, 3.3, 0], az: -6, el: 5, dist: 46 }, lit: 'room', look: {}, scene: 'birthday',
    fig: "Dua orang, satu hari lahir",
  },
  {
    kicker: '1.1', title: "Ruang sampel dan aksiom", sub: "apa itu kebarangkalian, dalam tiga peraturan",
    body: `
      <p class="lede"><b>Ruang sampel</b> S bagi sesuatu eksperimen ialah set semua kesudahan yang mungkin. <b>Peristiwa</b> ialah subset S. Fungsi kebarangkalian P memberikan setiap peristiwa satu nombor.</p>
      <p>Lambung syiling tiga kali. S mempunyai 2 × 2 × 2 = 8 kesudahan, daripada HHH hingga TTT. Peristiwa A, “sekurang-kurangnya dua kepala”, ialah subset {HHH, HHT, HTH, THH}. Peristiwa B, “lambungan pertama kepala”, ialah {HHH, HHT, HTH, HTT}.</p>
      <p>Oleh sebab peristiwa ialah set, bahasa set ialah bahasa peristiwa. A ∪ B (“A atau B”) berlaku jika sekurang-kurangnya satu berlaku; A ∩ B (“A dan B”) jika kedua-duanya berlaku; A<sup>c</sup> jika A tidak berlaku.</p>
      <p><b>Aksiom.</b> Pada 1933 Andrey Kolmogorov menunjukkan bahawa seluruh kebarangkalian terhasil daripada tiga peraturan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&1.\ \ P(A) \ge 0 \text{ for every event } A \\ &2.\ \ P(S) = 1 \\ &3.\ \ P(A_1 \cup A_2 \cup \cdots) = P(A_1) + P(A_2) + \cdots \\ &\qquad \text{if } A_1, A_2, \ldots \text{ are disjoint}\end{aligned}`)}</div>
      <p>Yang lain ialah akibatnya. A dan A<sup>c</sup> saling eksklusif dan memenuhi S, jadi P(A<sup>c</sup>) = 1 − P(A). Jika A ⊆ B, maka P(A) ≤ P(B). Membahagi A ∪ B kepada bahagian yang saling eksklusif memberikan <b>petua penambahan</b>:</p>
      <div class="eq">${tex(String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B) = \tfrac{${M.NA}}{8} + \tfrac{${M.NB}}{8} - \tfrac{${M.NAB}}{8} = \tfrac{${M.NAorB}}{8}`)}</div>
      <p>Pertindihan HHH, HHT, HTH dikira sekali dalam P(A) dan sekali lagi dalam P(B), jadi ia ditolak sekali. Dalam rajah lapan kesudahan itu terletak dalam kawasannya: ${M.NAorB} daripadanya terletak dalam A atau B.</p>`,
    cam: { target: [ST.coins + 0.2, 3.3, 0], az: 0, el: 3, dist: 37 }, lit: 'eventA', look: {}, scene: 'coins',
    fig: "Lapan kesudahan",
  },
  {
    kicker: '1.2', title: "Takrifan naif dan petua pendaraban", sub: "apabila setiap kesudahan sama kemungkinan",
    body: `
      <p class="lede">Jika S terhingga dan setiap kesudahan sama kemungkinan, maka kebarangkalian sesuatu peristiwa ialah pecahan kesudahan di dalamnya:</p>
      <div class="eq">${tex(String.raw`P(A) = \frac{|A|}{|S|} = \frac{\text{outcomes in } A}{\text{outcomes in } S}`)}</div>
      <p>Ini ialah <b>takrifan naif</b>. Beginilah kebarangkalian bermula: pada 1654 Blaise Pascal dan Pierre de Fermat menyelesaikan soalan penjudi dengan mengira kesudahan yang sama kemungkinan. Ia memerlukan simetri, jadi ia gagal bagi syiling berat sebelah atau bagi “adakah esok hujan”, yang kesudahannya tidak sama kemungkinan.</p>
      <p><b>Petua pendaraban.</b> Jika sesuatu eksperimen mempunyai peringkat, dan peringkat 1 mempunyai <i>n</i><sub>1</sub> kesudahan, maka bagi setiap satunya peringkat 2 mempunyai <i>n</i><sub>2</sub>, dan seterusnya, keseluruhan eksperimen mempunyai <i>n</i><sub>1</sub><i>n</i><sub>2</sub>⋯ kesudahan.</p>
      <p>Memilih satu pasang pakaian daripada ${M.OUTFIT.stages[0]} baju, ${M.OUTFIT.stages[1]} seluar dan ${M.OUTFIT.stages[2]} kasut ialah sebuah pokok dengan ${M.OUTFIT.stages.join(' × ')} = ${M.LEAVES} daun, satu bagi setiap pakaian. Setiap laluan dari akar ialah satu pakaian; yang merah melalui kesemuanya.</p>
      <p>Peringkat tidak perlu bebas; hanya <i>bilangan</i> pilihan pada setiap peringkat tidak boleh bergantung pada pilihan terdahulu. Tiga lambungan dalam 1.1 ialah pokok dengan 2 × 2 × 2 = 8 daun.</p>
      <p><b>Pensampelan dengan pengembalian.</b> Memilih <i>k</i> kali daripada <i>n</i> objek, dengan pengembalian dan mengikut tertib, memberikan <i>n</i><sup><i>k</i></sup> kesudahan. PIN 4 digit mempunyai 10<sup>4</sup> = ${n0(1e4)} kemungkinan, jadi satu tekaan betul dengan kebarangkalian 1/${n0(1e4)}.</p>`,
    cam: { target: [ST.tree - 0.4, 3.4, 0], az: 0, el: 3, dist: 37 }, lit: 'path', look: {}, scene: 'tree',
    fig: "Dua puluh empat pasang pakaian",
  },
  {
    kicker: '1.3', title: "Pilih atur dan gabungan", sub: "tertib penting, atau tidak penting",
    body: `
      <p class="lede">Memilih <i>k</i> daripada <i>n</i> objek berbeza <b>tanpa pengembalian</b>, terdapat <i>n</i>(<i>n</i> − 1)⋯(<i>n</i> − <i>k</i> + 1) senarai bertertib, dan C(<i>n</i>, <i>k</i>) set tak bertertib:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\binom{n}{k} &= \frac{n(n-1)\cdots(n-k+1)}{k!} \\ &= \frac{n!}{k!\,(n-k)!}\end{aligned}`)}</div>
      <p>Setiap set <i>k</i> boleh disusun dalam <i>k</i>! cara, jadi membahagi bilangan bertertib dengan <i>k</i>! mengira setiap set sekali. Daripada ${P.n} orang, seorang presiden, naib presiden dan bendahari boleh dipilih dalam ${P.n} × ${P.n - 1} × ${P.n - 2} = ${M.P_NK} cara; sebuah jawatankuasa ${P.k} orang, yang tertibnya tidak penting, dalam ${M.P_NK}/${P.k}! = ${M.C_NK} cara.</p>
      ${tbl(['', "tertib penting", "tertib tidak penting"], [["dengan pengembalian", "<i>n</i><sup><i>k</i></sup>", 'C(<i>n</i> + <i>k</i> − 1, <i>k</i>) (1.6)'], ["tanpa pengembalian", "<i>n</i>!/(<i>n</i> − <i>k</i>)!", 'C(<i>n</i>, <i>k</i>)']])}
      <p><b>Segi tiga Pascal.</b> Baris <i>n</i> menyenaraikan C(<i>n</i>, 0) hingga C(<i>n</i>, <i>n</i>), dan setiap nombor ialah hasil tambah dua nombor di atasnya. <b>Bukti cerita</b> menerangkan sebabnya: untuk memilih <i>k</i> daripada 8 orang, sama ada orang 8 dipilih (pilih <i>k</i> − 1 lagi daripada 7 yang lain) atau tidak (pilih semua <i>k</i> daripada 7). Jadi C(8, <i>k</i>) = C(7, <i>k</i> − 1) + C(7, <i>k</i>). Baris 8 berjumlah 2<sup>8</sup> = ${2 ** 8}, bilangan subset 8 orang.</p>
      <p><b>Contoh: full house.</b> Satu tangan poker ialah 5 daripada 52 daun, kesemua C(52, 5) = ${n0(M.HANDS)} tangan sama kemungkinan. Full house ialah tiga daun satu nilai dan dua daun nilai lain: pilih nilai bagi yang tiga (13), tiga daripada 4 jenisnya (C(4, 3) = 4), nilai bagi pasangan (12 tinggal) dan dua jenisnya (C(4, 2) = 6):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{full house}) &= \frac{13 \cdot 4 \cdot 12 \cdot 6}{${n0(M.HANDS).replace(/,/g, '{,}')}} \\ &= \frac{${n0(M.FULL).replace(/,/g, '{,}')}}{${n0(M.HANDS).replace(/,/g, '{,}')}} \approx ${f(M.P_FULL, 5)}\end{aligned}`)}</div>`,
    cam: { target: [ST.pascal + 0.4, 3.9, 0], az: 0, el: 3, dist: 33 }, lit: 'pascalRule', look: {}, scene: 'pascal',
    fig: "Segi tiga Pascal",
  },
  {
    kicker: '1.4', title: "Masalah hari lahir", sub: "pelengkap, dan satu hasil darab",
    body: `
      <p class="lede">Dalam sebuah bilik berisi <i>n</i> orang, apakah kebarangkalian sekurang-kurangnya dua orang berkongsi hari lahir? Ambil 365 hari lahir yang sama kemungkinan dan abaikan 29 Februari.</p>
      <p>“Sekurang-kurangnya satu padanan” mempunyai banyak kes. Pelengkapnya, “semuanya berbeza”, hanya mempunyai satu, jadi kiralah itu. Orang pertama boleh mempunyai mana-mana daripada 365 hari, orang kedua mana-mana daripada 364 hari yang lain, dan seterusnya (petua pendaraban):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&P(\text{no match}) \\ &\quad = \frac{365 \cdot 364 \cdots (365 - n + 1)}{365^n}\end{aligned}`)}</div>
      <p>Jadi P(sekurang-kurangnya satu padanan) = 1 − P(tiada padanan). Bagi <i>n</i> = ${H} ia ialah ${f(M.pMatch(H), 4)}, sedikit lebih daripada 1/2. Bagi <i>n</i> = 30 ia ialah ${f(M.pMatch(30), 3)}, dan bagi <i>n</i> = 50, ${f(M.pMatch(50), 3)}. Dengan 366 orang padanan adalah pasti, menurut prinsip lubang merpati.</p>
      ${tbl(["<i>n</i>", 10, 20, H, 30, 40, 50, M.N99], [['P(match)', ...[10, 20, H, 30, 40, 50, M.N99].map(n => f(M.pMatch(n), 3))]])}
      <p><b>Mengapa sedikit sahaja?</b> Yang penting ialah bilangan pasangan, dan C(<i>n</i>, 2) bertambah seperti <i>n</i><sup>2</sup>. ${H} orang membentuk C(${H}, 2) = ${M.PAIRS(H)} pasangan, masing-masing sepadan dengan kebarangkalian 1/365.</p>
      <p><b>Semak dengan simulasi.</b> Dalam ${n0(M.SIMB.rooms)} bilik rawak berisi ${H} orang, ${M.SIM_HITS} mempunyai hari lahir yang sama: ${f(M.SIM_HITS / M.SIMB.rooms, 3)}, hampir dengan nilai tepat ${f(M.pMatch(H), 3)}.</p>
      <p>Hari lahir sebenar tidak benar-benar seragam (sesetengah waktu dalam setahun mempunyai lebih banyak kelahiran daripada yang lain). Itu hanya menjadikan padanan lebih berkemungkinan: taburan seragam memberikan peluang padanan yang paling kecil.</p>`,
    cam: { target: [ST.birthday - 1.6, 3.3, 0], az: 0, el: 3, dist: 45 }, lit: 'half', look: {}, scene: 'birthday',
    fig: "Lebih daripada separuh pada 23",
  },
  {
    kicker: '1.5', title: "Rangkuman–kecualian dan masalah padanan", sub: "tambah, tolak pertindihan, tambah semula",
    body: `
      <p class="lede">Bagi dua peristiwa, P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Bagi <i>n</i> peristiwa, <b>rangkuman–kecualian</b> berselang-seli: tambah yang tunggal, tolak pasangan, tambah tiga serangkai, dan seterusnya.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P\Big(\bigcup_{i=1}^n A_i\Big) &= \sum_i P(A_i) - \sum_{i<j} P(A_i \cap A_j) \\ &\quad + \sum_{i<j<k} P(A_i \cap A_j \cap A_k) - \cdots\end{aligned}`)}</div>
      <p><b>Masalah padanan</b> (Pierre de Montmort, 1708). <i>n</i> surat dimasukkan ke dalam <i>n</i> sampul beralamat secara rawak. Apakah kebarangkalian sekurang-kurangnya satu surat berada dalam sampulnya sendiri?</p>
      <p>Biar A<sub><i>i</i></sub> ialah “surat <i>i</i> berada dalam sampul <i>i</i>”. P(A<sub><i>i</i></sub>) = 1/<i>n</i>. Mana-mana <i>k</i> surat tertentu semuanya sepadan dengan kebarangkalian (<i>n</i> − <i>k</i>)!/<i>n</i>!, dan terdapat C(<i>n</i>, <i>k</i>) cara memilihnya, jadi hasil tambah ke-<i>k</i> ialah C(<i>n</i>, <i>k</i>)(<i>n</i> − <i>k</i>)!/<i>n</i>! = 1/<i>k</i>!:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&P(\text{at least one match}) \\ &\quad = 1 - \frac{1}{2!} + \frac{1}{3!} - \cdots + \frac{(-1)^{n+1}}{n!} \\ &\quad \longrightarrow 1 - \frac{1}{e} \approx ${f(M.LIMIT, 4)}\end{aligned}`)}</div>
      <p>Siri itu ialah siri Taylor bagi 1 − <i>e</i><sup>−1</sup>. Ia menetap dengan cepat: pada <i>n</i> = 7 ia sepadan dengan had hingga 4 tempat, jadi peluangnya kira-kira ${f(100 * M.LIMIT, 0)}% untuk 7 surat atau 7 juta.</p>
      <p>Bagi ${M.MATCH.n} surat ia ialah ${f(M.pAnyMatch(M.MATCH.n), 4)}: ${n0(M.DERANGE(M.MATCH.n))} daripada ${M.MATCH.n}! = 720 susunan tidak mempunyai padanan. Dalam rajah, ${M.anySoFar(M.MATCH.perms - 1)} daripada ${M.MATCH.perms} kocokan mempunyai sekurang-kurangnya satu.</p>`,
    cam: { target: [ST.match - 0.5, 3.0, 0], az: 0, el: 3, dist: 42 }, lit: 'limit', look: {}, scene: 'match',
    fig: "Surat dalam sampul",
  },
  {
    kicker: '1.6', title: "Bintang dan palang", sub: "pensampelan dengan pengembalian, tertib tidak penting",
    body: `
      <p class="lede">Berapa banyak cara untuk meletakkan <i>k</i> bola yang serupa ke dalam <i>n</i> kotak yang boleh dibezakan? Jawapannya ialah entri keempat jadual pensampelan: C(<i>n</i> + <i>k</i> − 1, <i>k</i>).</p>
      <p><b>Kod.</b> Tulis setiap cara sebagai satu baris ${S.k} bintang (bola) dan ${S.n - 1} palang (dinding antara ${S.n} kotak). ★★|★★★||★★ bermaksud 2, 3, 0 dan 2. Setiap baris ${S.k} bintang dan ${S.n - 1} palang ialah tepat satu cara, jadi kira barisnya: pilih ${S.n - 1} daripada ${S.n + S.k - 1} tempat yang memegang palang.</p>
      <div class="eq">${tex(String.raw`\binom{n + k - 1}{n - 1} = \binom{${S.n + S.k - 1}}{${S.n - 1}} = ${M.WAYS}`)}</div>
      <p>Jika setiap kotak mesti mendapat sekurang-kurangnya satu bola, letakkan satu dalam setiap kotak dahulu, kemudian letakkan ${S.k - S.n} yang lain dengan bebas: C(${S.k - S.n} + ${S.n - 1}, ${S.n - 1}) = C(${S.k - 1}, ${S.n - 1}) = ${M.WAYS_POS} cara.</p>
      <p><b>Amaran tentang kebarangkalian.</b> ${M.WAYS} cara ini <i>tidak</i> sama kemungkinan jika bola dibaling masuk secara rawak. Kesemua ${S.k} dalam kotak 1 boleh berlaku dalam satu cara, tetapi 2, 2, 2, 1 boleh berlaku dalam 7!/(2! 2! 2! 1!) = ${M.fact(7) / 8} cara apabila bola dibezakan. Takrifan naif memerlukan kesudahan yang sama kemungkinan, jadi kira dengan bola yang berlabel. Ahli fizik memanggil zarah serupa yang benar-benar mengikut pengiraan ini boson (statistik Bose–Einstein).</p>
      <p>Bintang dan palang juga mengira penyelesaian nombor bulat: <i>x</i><sub>1</sub> + ⋯ + <i>x</i><sub>${S.n}</sub> = ${S.k} dengan setiap <i>x</i><sub><i>i</i></sub> ≥ 0 mempunyai ${M.WAYS} penyelesaian.</p>`,
    cam: { target: [ST.stars, 0.9, 0], az: 0, el: 3, dist: 35 }, lit: 'code', look: {}, scene: 'stars',
    fig: "Tujuh bola, empat kotak",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  // coins
  outcomes: { text: "Tiga lambungan syiling adil: 8 kesudahan, masing-masing dengan kebarangkalian 1/8. Hitam ialah kepala, putih ekor.", facts: () => [['outcomes', '8'], ['each', f(1 / 8, 3)]] },
  eventA: { text: "A, sekurang-kurangnya dua kepala: baris berlorek, dan cakera merah. P(A) = 4/8.", facts: () => [['|A|', `${M.NA}`], ['P(A)', f(M.NA / 8, 3)], ['P(A ∪ B)', f(M.NAorB / 8, 3)]] },
  eventB: { text: "B, lambungan pertama kepala: cakera biru. Ia bertindih dengan A dalam HHH, HHT dan HTH.", facts: () => [['|B|', `${M.NB}`], ["|A ∩ B|", `${M.NAB}`], ['P(A ∩ B)', f(M.NAB / 8, 3)]] },
  toss: { text: "Satu lambungan tiga syiling mendarat pada satu daripada 8 kesudahan secara rawak. Selepas banyak lambungan, separuh mendarat dalam A.", facts: s => { const k = M.tossIdx(M.clk(s, 'coins')); return [['toss', `${k + 1}`], ['outcome', M.word(M.OUT[M.TOSSES[k]])], ["dalam A setakat ini", `${M.hitsA(k)} of ${k + 1}`]]; } },
  // tree
  branches: { text: "Setiap peringkat mendarabkan bilangan laluan: 3, kemudian 12, kemudian 24.", facts: () => [['shirts', '3'], ["× seluar", '4'], ["× kasut", '2'], ['outfits', `${M.LEAVES}`]] },
  path: { text: "Satu pakaian ialah satu laluan dari akar ke daun.", facts: s => { const j = M.leafIdx(M.clk(s, 'tree')), [a, b, c] = M.pathOf(j); return [['outfit', `${j + 1} of ${M.LEAVES}`], ['shirt', `${a + 1}`], ['pants', `${b + 1}`], ['shoes', `${c + 1}`]]; } },
  // pascal
  triangle: { text: "Baris n segi tiga Pascal menyenaraikan C(n, k), bilangan cara memilih k benda daripada n.", facts: () => [["baris dipaparkan", "0 hingga 8"], ['C(7, 3)', `${M.choose(7, 3)}`]] },
  row8: { text: "Baris 8: cara memilih 0, 1, …, 8 orang daripada 8. Bersama-sama ia mengira setiap subset.", facts: () => [...[0, 1, 2, 3, 4].map(k => [`C(8, ${k})`, `${M.choose(8, k)}`]), ['sum', `${2 ** 8}`]] },
  pascalRule: { text: "Setiap entri ialah hasil tambah dua entri di atasnya: orang 8 sama ada dalam kumpulan yang dipilih atau tidak.", facts: s => { const k = M.pascalK(M.clk(s, 'pascal')); return [[`C(8, ${k})`, `${M.choose(8, k)}`], [`C(7, ${k - 1})`, `${M.choose(7, k - 1)}`], [`C(7, ${k})`, `${M.choose(7, k)}`]]; } },
  // birthday
  curve: { text: "P(sekurang-kurangnya dua daripada n orang berkongsi hari lahir), bagi n dari 1 hingga 60.", facts: s => { const n = M.bdayN(M.clk(s, 'birthday')); return [['n', `${n}`], ['P(match)', f(M.pMatch(n), 4)], ['pairs', `${M.PAIRS(n)}`]]; } },
  half: { text: `Pada n = ${H} kebarangkalian melepasi 1/2 buat kali pertama.`, facts: () => [[`P(padanan), n = ${H - 1}`, f(M.pMatch(H - 1), 4)], [`P(padanan), n = ${H}`, f(M.pMatch(H), 4)]] },
  year: { text: "Tahun sebagai gelang 365 hari, satu tanda pada permulaan setiap bulan.", facts: () => [['days', '365'], ['P(a given day)', f(1 / 365, 5)]] },
  room: { text: `Sebuah bilik berisi ${H} orang dipilih secara rawak, masing-masing pada hari lahirnya.`, facts: s => { const k = M.roomN(M.clk(s, 'birthday')); return [["orang setakat ini", `${k}`], ['pairs', `${M.PAIRS(k)}`]]; } },
  shared: { text: "Dua orang lahir pada hari yang sama. Dalam bilik ini ia berlaku pada dua hari yang berbeza.", facts: () => [["hari yang dikongsi", `${new Set(M.SHARED).size}`]] },
  // match
  pn: { text: "Kebarangkalian sekurang-kurangnya satu padanan dengan n surat, melalui rangkuman–kecualian.", facts: () => [1, 2, 3, 4, 5, 6].map(n => [`n = ${n}`, f(M.pAnyMatch(n), 4)]) },
  limit: { text: "Apabila n bertambah, kebarangkalian menetap pada 1 − 1/e.", facts: () => [["1 − 1/e", f(M.LIMIT, 6)], ["n = 7", f(M.pAnyMatch(7), 6)]] },
  envelopes: { text: "Enam sampul, beralamat 1 hingga 6.", facts: () => [['orders', '720'], ["tiada padanan", `${M.DERANGE(6)}`]] },
  letters: { text: "Enam surat dikocok ke dalam sampul; surat dalam sampulnya sendiri bertukar merah.", facts: s => { const k = M.permIdx(M.clk(s, 'match')); return [['shuffle', `${k + 1}`], ['matches', `${M.matchesOf(M.PERMS[k])}`], ["sekurang-kurangnya satu, setakat ini", `${M.anySoFar(k)} of ${k + 1}`]]; } },
  // stars
  boxes: { text: "Empat kotak yang boleh dibezakan.", facts: () => [['boxes', `${S.n}`]] },
  balls: { text: "Tujuh bola yang tidak boleh dibezakan: hanya bilangan dalam setiap kotak yang penting.", facts: s => { const w = M.PLAYED[M.starIdx(M.clk(s, 'stars'))]; return w.map((c, i) => [`box ${i + 1}`, `${c}`]); } },
  code: { text: "Setiap cara ialah satu baris 7 bintang dan 3 palang. Memilih 3 tempat palang daripada 10 menentukan cara itu.", facts: () => [['places', `${S.n + S.k - 1}`], ['C(10, 3)', `${M.WAYS}`], ["tiada kotak kosong", `${M.WAYS_POS}`]] },
};
