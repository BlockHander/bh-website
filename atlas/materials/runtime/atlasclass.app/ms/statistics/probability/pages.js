// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, GB } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const HT = seq => seq.map(v => v ? 'H' : 'T').join('');
const G = M.GAL, D = M.CARS, W = M.WHEEL, T = M.TXT, TS = M.TEST, P = M.PRIZE, FT = M.FT;
const MID = [4, 5, 6], P_MID = MID.reduce((s, k) => s + M.PMF[k], 0), N_MID = MID.reduce((s, k) => s + M.COUNTS[k], 0);
const L10 = M.LLN_AT;
const S4 = M.SIM4_TRIALS.slice(0, M.SIM4.show);

export const PAGES = [
  {
    kicker: "Bab 4", title: "Kebarangkalian dan pemboleh ubah rawak", sub: "kebarangkalian, dikira",
    body: `
      <p class="lede">Peluang tidak dapat diramal satu kes pada satu masa, tetapi dapat diramal dalam jangka panjang. Kebarangkalian ialah matematik bagi jangka panjang itu.</p>
      <p>Dalam rajah, setiap bola jatuh melalui ${G.n} baris pin. Pada setiap pin, bola ke kiri atau ke kanan dengan peluang yang sama, jadi tiada sesiapa dapat mengatakan di mana bola seterusnya akan mendarat.</p>
      <p>Namun ${G.balls} bola longgok dalam bentuk yang boleh diramal. Tanda merah ialah ketinggian yang dijangka dalam setiap bekas, dikira sebelum sebarang bola jatuh. Tiga bekas di tengah sepatutnya memuatkan ${f(100 * P_MID, 1)}% bola; ia memuatkan ${N_MID} daripada ${G.balls}, atau ${f(100 * N_MID / G.balls, 1)}%.</p>
      <p>Bab ini bertanya bilakah sesuatu corak hanyalah kebetulan, menganggar kebarangkalian dengan simulasi, dan membina peraturan untuk menggabungkannya: peristiwa pelengkap, “atau”, “dan”, kebarangkalian bersyarat dan kebebasan. Kemudian ia menukarkan hasil kepada nombor. <b>Pemboleh ubah rawak</b> mempunyai taburan dengan min dan sisihan piawai, dan kedua-duanya bergabung dengan cara yang tetap. Dua taburan sering muncul: <b>binomial</b> (papan dalam rajah) dan <b>geometri</b>.</p>`,
    cam: { target: [GB.cx, 3.0, 0], az: -7, el: 6, dist: 37 }, lit: 'balls', look: {}, scene: 'galton',
    fig: "Papan Galton",
  },
  {
    kicker: '4.1', title: "Corak rawak dan bukan rawak", sub: "adakah ia kebetulan sahaja?",
    body: `
      <p class="lede">Suatu <b>proses rawak</b> menghasilkan hasil secara kebetulan. Larian dan kelompok adalah sebahagian daripada hasilnya, jadi corak dalam data rawak belum tentu bermakna apa-apa.</p>
      <p>Satu grid dalam rajah ialah ${M.RUNS.n} lambungan syiling adil. Satu lagi ditulis oleh seseorang yang cuba kelihatan rawak. Orang cenderung mengelakkan larian, dan itu mendedahkannya:</p>
      ${tbl(['', "lambungan sebenar", "direka"], [['heads', M.HEADS_REAL, M.HEADS_INV], ["bertukar H ↔ T", M.REAL_SW, M.INV_SW], ["larian terpanjang", M.REAL_RUN.len, M.INV_RUN.len]])}
      <p>Selepas setiap lambungan syiling adil, lambungan seterusnya bertukar dengan kebarangkalian 1/2, jadi kira-kira ${(M.RUNS.n - 1) / 2} pertukaran adalah lazim. Jujukan rekaan bertukar ${M.INV_SW} kali; yang sebenar ${M.REAL_SW}.</p>
      <p><b>Berapa kerapkah peluang semata-mata menghasilkan ini?</b> Dalam ${M.RUNS.sims.toLocaleString('en-US')} set simulasi yang masing-masing ${M.RUNS.n} lambungan adil (palang), ${f(100 * M.P_GE5, 0)}% mempunyai larian 5 atau lebih. Hanya ${f(100 * M.P_LE_INV, 1)}% mempunyai larian terpanjang ${M.INV_RUN.len} atau kurang. Larian ${M.REAL_RUN.len} ekor adalah biasa. Jujukan rekaan itulah yang luar biasa.</p>
      <p>Jadi larian kemenangan seorang pemain bola keranjang, atau kelompok penyakit di sebuah bandar, bukan bukti apa-apa dengan sendirinya. Tanya dahulu berapa kerap peluang rawak menghasilkan corak sepertinya. Soalan itu menjadi tema sepanjang kursus ini.</p>`,
    cam: { target: [ST.runs - 0.3, 3.6, 0], az: 0, el: 3, dist: 44 }, lit: 'longest', look: {}, scene: 'runs',
    fig: "Yang mana satu rawak?",
  },
  {
    kicker: '4.2', title: "Menganggar kebarangkalian menggunakan simulasi", sub: "frekuensi relatif jangka panjang",
    body: `
      <p class="lede"><b>Kebarangkalian</b> sesuatu hasil ialah perkadaran bilangan kali ia berlaku dalam siri ulangan yang sangat panjang.</p>
      <p><b>Hukum nombor besar.</b> Apabila suatu proses rawak diulang semakin banyak kali, frekuensi relatif sesuatu hasil menjadi semakin hampir dengan kebarangkaliannya. Dalam rajah, larian 1 mempunyai ${L10[0].sixes} enam dalam ${L10[0].n} balingan pertamanya (${f(L10[0].prop, 3)}), ${L10[1].sixes} dalam ${L10[1].n} (${f(L10[1].prop, 3)}) dan ${L10[2].sixes} dalam ${L10[2].n} (${f(L10[2].prop, 3)}). Setiap larian berubah-ubah pada awalnya dan menetap hampir 1/6 ≈ ${f(1 / 6, 3)}.</p>
      <p>Ini hanya pernyataan tentang jangka panjang. Dadu tidak mempunyai ingatan: selepas beberapa balingan tanpa enam, enam tidak lebih berkemungkinan. Sisihan awal tidak dibetulkan; ia ditenggelamkan oleh banyak balingan yang menyusul.</p>
      <p><b>Simulasi</b> meniru suatu proses rawak untuk menganggar kebarangkalian:</p>
      <p>1. Huraikan cara satu percubaan ditiru dengan nombor rawak. 2. Nyatakan apa yang direkodkan. 3. Jalankan banyak percubaan. 4. Ambil frekuensi relatif sebagai anggaran.</p>
      <p><b>Contoh.</b> Apakah kebarangkalian sekurang-kurangnya satu enam dalam empat balingan dadu? Satu percubaan: empat integer rawak dari 1 hingga 6, setiap satu ialah satu balingan. Rekodkan sama ada ada yang bernilai 6. ${M.SIM4.show} percubaan pertama:</p>
      ${tbl(['trial', ...S4.map((_, i) => i + 1)], [['rolls', ...S4.map(t => t.join(' '))], ["angka enam?", ...S4.map(t => t.includes(6) ? 'yes' : 'no')]])}
      <p>Daripada ${M.SIM4.trials} percubaan, ${M.SIM4_HITS} mempunyai enam: anggaran ${f(M.SIM4_HITS / M.SIM4.trials, 3)}. Nilai tepat (4.3) ialah 1 − (5/6)<sup>4</sup> = ${f(M.SIM4_EXACT, 3)}. Lebih banyak percubaan akan memberikan anggaran yang lebih hampir, secara purata. Dengan jadual digit rawak, gunakan 1–6 untuk muka dadu dan langkau 0, 7, 8 dan 9.</p>`,
    cam: { target: [ST.lln - 0.2, 2.8, 0], az: 0, el: 3, dist: 44 }, lit: 'path', look: {}, scene: 'lln',
    fig: "Perkadaran menjadi mantap",
  },
  {
    kicker: '4.3', title: "Pengenalan kepada kebarangkalian", sub: "ruang sampel, peristiwa dan peristiwa pelengkap",
    body: `
      <p class="lede"><b>Ruang sampel</b> S bagi suatu proses rawak ialah set semua hasil yang mungkin. Suatu <b>peristiwa</b> ialah set hasil, dan kebarangkaliannya ialah nombor dari 0 hingga 1.</p>
      <p>Baling dua dadu. Ruang sampel mempunyai 6 × 6 = 36 hasil, satu jubin setiap satu dalam rajah, semuanya <b>sama kemungkinan</b>. Apabila hasil sama kemungkinan,</p>
      <div class="eq">${tex(String.raw`P(A) = \frac{\text{number of outcomes in } A}{\text{number of outcomes in } S}`)}</div>
      <p>Peristiwa A, “hasil tambah ialah 7”, mempunyai ${M.SEVENS.length} hasil (merah): (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1). Jadi P(A) = ${M.SEVENS.length}/36 = ${f(M.P7, 3)}. Susunan penting: (1, 6) dan (6, 1) ialah hasil yang berbeza.</p>
      <p>Setiap peristiwa mempunyai 0 ≤ P(A) ≤ 1, dan P(S) = 1: sesuatu dalam S sentiasa berlaku. Peristiwa berkebarangkalian 0 tidak pernah berlaku; yang berkebarangkalian 1 sentiasa berlaku.</p>
      <p><b>Pelengkap</b> A<sup>C</sup> ialah peristiwa A tidak berlaku. A dan A<sup>C</sup> tidak berkongsi hasil dan bersama-sama memenuhi S, jadi</p>
      <div class="eq">${tex(String.raw`P(A^C) = 1 - P(A) = 1 - \tfrac{${M.SEVENS.length}}{36} = \tfrac{${36 - M.SEVENS.length}}{36}`)}</div>
      <p>Pelengkap ialah cara pantas untuk “sekurang-kurangnya satu”. P(sekurang-kurangnya satu enam) = 1 − P(tiada enam) = 1 − ${36 - M.AT_LEAST_ONE6}/36 = ${M.AT_LEAST_ONE6}/36: kira jubin dalam baris atas dan lajur kanan, dan terdapat ${M.AT_LEAST_ONE6}.</p>`,
    cam: { target: [ST.dice + 1.0, 3.0, 0], az: 0, el: 4, dist: 34 }, lit: 'sevens', look: {}, scene: 'dice',
    fig: "Tiga puluh enam kesudahan",
  },
  {
    kicker: '4.4', title: "Peristiwa saling eksklusif", sub: "peristiwa yang tidak boleh berlaku serentak",
    body: `
      <p class="lede">Dua peristiwa <b>saling eksklusif</b> (tak bercantum) apabila keduanya tidak boleh berlaku serentak: P(A ∩ B) = 0.</p>
      <p>Tatatandanya: A ∩ B (“A dan B”) ialah peristiwa kedua-duanya berlaku; A ∪ B (“A atau B”) ialah peristiwa sekurang-kurangnya satu berlaku. Dalam <b>gambar rajah Venn</b>, segi empat tepat ialah ruang sampel, dan di sini luas dilukis mengikut skala: luas setiap rantau ialah kebarangkaliannya.</p>
      <p>Jenis darah ABO seorang penderma ialah salah satu daripada empat:</p>
      ${tbl(['type', 'O', 'A', 'B', 'AB'], [['probability', ...['O', 'A', 'B', 'AB'].map(k => f(M.BLOOD[k], 2))]])}
      <p>Peristiwa “jenis A” dan “jenis B” saling eksklusif: tiada sesiapa mempunyai kedua-duanya (jenis AB ialah jenis tersendiri). Cakeram keduanya tidak bertindih, jadi luas hanya ditambah:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(A \cup B) &= P(A) + P(B) \\ &= ${f(M.BLOOD.A)} + ${f(M.BLOOD.B)} = ${f(M.P_A_OR_B)}\end{aligned}`)}</div>
      <p>Dart dalam rajah mendarat secara rawak, jadi bahagian yang mendarat dalam sesuatu rantau menghampiri luasnya: bahagian dalam A atau B menghampiri ${f(M.P_A_OR_B)}. Selebihnya, O atau AB, mempunyai kebarangkalian ${f(M.BLOOD.O + M.BLOOD.AB)} = 1 − ${f(M.P_A_OR_B)}.</p>
      <p>Tambah kebarangkalian dengan cara ini hanya apabila peristiwa saling eksklusif. Jika ia boleh bertindih, bahagian yang bertindih dikira dua kali (4.6).</p>`,
    cam: { target: [ST.venn - 5.6, 2.9, 0], az: 0, el: 3, dist: 33 }, lit: 'disjoint', look: {}, scene: 'venn',
    fig: "Tiada pertindihan",
  },
  {
    kicker: '4.5', title: "Kebarangkalian bersyarat", sub: "kebarangkalian A, diberi B",
    body: `
      <p class="lede"><b>Kebarangkalian bersyarat</b> P(A | B) ialah kebarangkalian A berlaku, diberi B telah berlaku. Mengetahui B mengecilkan ruang sampel kepada B.</p>
      <p>Satu tinjauan bertanya kepada ${M.TOT} pemandu sama ada mereka menghantar mesej semasa memandu pada bulan lalu:</p>
      ${tbl(['', T.cols[0], T.cols[1], 'total'], [...T.rows.map((r, i) => [r, ...T.n[i], M.ROWT[i]]), ['total', ...M.COLT, M.TOT]])}
      <p>Pilih seorang pemandu secara rawak. Biar T ialah “menghantar mesej” dan Y “berumur 16–24”. P(T) = ${M.COLT[0]}/${M.TOT} = ${f(M.P_T, 3)}. Tetapi diberi pemandu itu berumur 16–24, hanya baris itu yang dikira:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(T \mid Y) &= \frac{P(T \cap Y)}{P(Y)} = \frac{${T.n[0][0]}/${M.TOT}}{${M.ROWT[0]}/${M.TOT}} \\ &= \frac{${T.n[0][0]}}{${M.ROWT[0]}} = ${f(M.P_T_GIVEN_Y, 3)}\end{aligned}`)}</div>
      <p>Rajah di sebelah kanan menunjukkan setiap baris secara berasingan: ${f(M.P_T_GIVEN_Y)} pemandu muda menghantar mesej, berbanding ${f(M.P_T_GIVEN_O)} pemandu yang lebih tua.</p>
      <p><b>Susunan penting.</b> P(Y | T) = ${T.n[0][0]}/${M.COLT[0]} = ${f(M.P_Y_GIVEN_T, 3)}: daripada pemandu yang menghantar mesej, ${f(100 * M.P_Y_GIVEN_T, 1)}% ialah golongan muda. Pengangkanya sama; penyebutnya ialah apa-apa yang diberi.</p>
      <p>Apabila disusun semula, takrifan ini ialah <b>petua pendaraban</b>, P(A ∩ B) = P(B) · P(A | B): P(T ∩ Y) = ${f(M.P_Y, 2)} × ${f(M.P_T_GIVEN_Y, 2)} = ${f(M.P_TY, 3)} = ${T.n[0][0]}/${M.TOT}.</p>`,
    cam: { target: [ST.table + 0.1, 2.7, 0], az: 0, el: 3, dist: 46 }, lit: 'given', look: {}, scene: 'table',
    fig: "Diberi baris",
  },
  {
    kicker: '4.5', title: "Gambar rajah pokok", sub: "darab sepanjang cabang, tambah merentasinya",
    body: `
      <p class="lede">Apabila suatu proses rawak berlaku dalam beberapa peringkat, <b>gambar rajah pokok</b> menunjukkan hasil setiap peringkat sebagai cabang. Kebarangkalian suatu laluan ialah hasil darab kebarangkalian di sepanjangnya.</p>
      <p>${f(100 * TS.prev, 0)}% penduduk mempunyai suatu keadaan. Ujian saringan adalah positif bagi ${f(100 * TS.sens, 0)}% orang yang mempunyainya, dan bagi ${f(100 * TS.fpr, 0)}% orang yang tidak. Cabang peringkat kedua ialah kebarangkalian bersyarat: ${TS.sens} ialah P(+ | keadaan).</p>
      ${tbl(['path', 'probability', "bagi setiap 1000 orang"], [["ada keadaan, +", `${TS.prev} × ${TS.sens} = ${f(M.LEAVES[0][2], 3)}`, M.NAT[0]], ["ada keadaan, −", `${TS.prev} × ${f(1 - TS.sens)} = ${f(M.LEAVES[1][2], 3)}`, M.NAT[1]], ["tiada keadaan, +", `${f(1 - TS.prev)} × ${TS.fpr} = ${f(M.LEAVES[2][2], 3)}`, M.NAT[2]], ["tiada keadaan, −", `${f(1 - TS.prev)} × ${f(1 - TS.fpr)} = ${f(M.LEAVES[3][2], 3)}`, M.NAT[3]]])}
      <p>Dua laluan berakhir dengan ujian positif. Keduanya saling eksklusif, jadi kebarangkaliannya ditambah: P(+) = ${f(M.LEAVES[0][2], 3)} + ${f(M.LEAVES[2][2], 3)} = ${f(M.P_POS, 3)}.</p>
      <p>Seseorang mendapat ujian positif. Apakah kebarangkalian dia mempunyai keadaan itu (C)?</p>
      <div class="eq">${tex(String.raw`P(C \mid +) = \frac{P(C \cap +)}{P(+)} = \frac{${f(M.LEAVES[0][2], 3)}}{${f(M.P_POS, 3)}} = ${f(M.P_D_POS, 3)}`)}</div>
      <p>Hanya kira-kira ${f(100 * M.P_D_POS, 0)}%. Dalam 1000 orang terdapat ${M.NAT[0]} positif benar dan ${M.NAT[2]} positif palsu: keadaan itu jarang berlaku, jadi sedikit kesilapan antara ramai orang sihat melebihi bilangan kes sebenar. Rajah menghantar ${M.TREE.tokens} orang menuruni pokok secara rawak; perhatikan daun merah dan biru.</p>`,
    cam: { target: [ST.tree - 0.2, 3.0, 0], az: 0, el: 3, dist: 42 }, lit: 'positive', look: {}, scene: 'tree',
    fig: "Ujian saringan",
  },
  {
    kicker: '4.6', title: "Peristiwa tak bersandar dan kesatuan peristiwa", sub: "petua penambahan, dan bilakah mengetahui satu tidak memberitahu apa-apa",
    body: `
      <p class="lede">Peristiwa A dan B adalah <b>tak bersandar</b> jika mengetahui bahawa salah satu telah berlaku tidak mengubah kebarangkalian yang satu lagi: P(A | B) = P(A).</p>
      <p>Di sebuah sekolah, ${f(100 * M.COURSE.S, 0)}% pelajar mengambil AP Statistics (S), ${f(100 * M.COURSE.B, 0)}% mengambil AP Biology (B) dan ${f(100 * M.COURSE.SB, 0)}% mengambil kedua-duanya. Cakera-cakera itu bertindih.</p>
      <p><b>Petua penambahan.</b> Menambah P(S) dan P(B) mengira bahagian bertindih (merah) dua kali, jadi tolak sekali:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(S \cup B) &= P(S) + P(B) \\ &\quad - P(S \cap B) \\ &= ${f(M.COURSE.S)} + ${f(M.COURSE.B)} - ${f(M.COURSE.SB)} \\ &= ${f(M.P_UNION)}\end{aligned}`)}</div>
      <p>Jadi ${f(M.P_NEITHER)} tidak mengambil kedua-duanya. Bagi peristiwa saling eksklusif, P(A ∩ B) = 0, dan petua ini menjadi petua dalam 4.4.</p>
      <p><b>Menyemak ketakbersandaran.</b> P(S | B) = ${f(M.COURSE.SB)}/${f(M.COURSE.B)} = ${f(M.P_S_GIVEN_B)}, tetapi P(S) = ${f(M.COURSE.S)}. Mengetahui bahawa seorang pelajar mengambil Biology meningkatkan peluang dia mengambil Statistics, jadi S dan B tidak tak bersandar. Semakan yang sama dalam bentuk lain: jika tak bersandar, P(S ∩ B) akan sama dengan P(S) · P(B) = ${f(M.P_S_TIMES_B, 4)}, bukan ${f(M.COURSE.SB)}.</p>
      <p>Bagi peristiwa tak bersandar, dan hanya ketika itu, petua pendaraban menjadi P(A ∩ B) = P(A) · P(B). Dua dadu yang berasingan adalah tak bersandar: P(kedua-duanya enam) = 1/6 × 1/6 = 1/36.</p>
      <p>Jangan kelirukan kedua-dua idea ini. Peristiwa saling eksklusif (dengan kebarangkalian positif) tidak pernah tak bersandar: jika satu berlaku, kebarangkalian yang satu lagi jatuh kepada 0. Dalam 4.5, P(menghantar mesej | 16–24) = ${f(M.P_T_GIVEN_Y, 3)} ≠ P(menghantar mesej) = ${f(M.P_T, 3)}, jadi menghantar mesej dan kumpulan umur tidak tak bersandar.</p>
    `,
    cam: { target: [ST.venn + 5.6, 2.9, 0], az: 0, el: 3, dist: 33 }, lit: 'inter', look: {}, scene: 'venn',
    fig: "Dikira dua kali",
  },
  {
    kicker: '4.7', title: "Pemboleh ubah rawak dan taburan kebarangkalian", sub: "kesudahan sebagai nombor",
    body: `
      <p class="lede"><b>Pemboleh ubah rawak</b> mengambil nilai berangka yang bergantung pada hasil suatu proses kebetulan. <b>Taburan kebarangkalian</b>nya memberikan nilai-nilai yang mungkin dan kebarangkaliannya.</p>
      <p>Katakan X ialah bilangan kereta yang dimiliki oleh sebuah isi rumah yang dipilih secara rawak di sebuah bandar. X adalah <b>diskret</b>: ia mengambil senarai nilai yang berasingan.</p>
      ${tbl(["<i>x</i>", ...D.x], [['P(X = <i>x</i>)', ...D.p.map(p => f(p))], ['P(X ≤ <i>x</i>)', ...M.CUM.map(p => f(p))]])}
      <p>Taburan yang sah mempunyai setiap kebarangkalian antara 0 dan 1, dan jumlahnya ialah 1. Dalam rajah, palang ialah P(X = <i>x</i>). Anak tangga hitam ialah kebarangkalian <b>longgokan</b> P(X ≤ <i>x</i>), iaitu palang yang ditambah dari kiri.</p>
      <p>Baca perkataannya dengan teliti:</p>
      <p>P(X ≥ 2), “sekurang-kurangnya dua”: ${D.p.slice(2).map(p => f(p)).join(' + ')} = ${f(M.P_GE2)}, atau 1 − P(X ≤ 1) = 1 − ${f(M.CUM[1])}.<br>P(X > 2), “lebih daripada dua”: ${f(1 - M.CUM[2])}, tanpa 2.<br>P(1 ≤ X ≤ 3) = P(X ≤ 3) − P(X ≤ 0) = ${f(M.CUM[3])} − ${f(M.CUM[0])} = ${f(M.P_1TO3)}.</p>
      <p>Titik merah ialah isi rumah yang dipilih secara rawak: bahagian bagi setiap nilai setakat ini. Apabila bilangan pilihan bertambah, titik-titik itu menghampiri palang. Ini ialah hukum nombor besar sekali lagi: taburan kebarangkalian ialah corak nilai dalam jangka panjang.</p>
    `,
    cam: { target: [ST.rv + 0.2, 2.4, 0], az: 0, el: 3, dist: 36 }, lit: 'bars', look: {}, scene: 'rv',
    fig: "X, bilangan kereta setiap isi rumah",
  },
  {
    kicker: '4.8', title: "Min dan sisihan piawai pemboleh ubah rawak", sub: "titik imbangan, dan jarak tipikal daripadanya",
    body: `
      <p class="lede"><b>Min</b> (nilai jangkaan) μ<sub>X</sub> bagi suatu pemboleh ubah rawak ialah nilai purata jangka panjangnya. <b>Sisihan piawai</b> σ<sub>X</sub> ialah jarak tipikal nilainya daripada min itu.</p>
      <p>Setiap nilai diberi pemberat mengikut kebarangkaliannya:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_X &= \sum x_i P(x_i) \\ &= ${D.x.slice(0, 3).map((x, i) => `${x}(${f(D.p[i])})`).join(' + ')} \\ &\quad + ${D.x.slice(3).map((x, i) => `${x}(${f(D.p[i + 3])})`).join(' + ')} = ${f(M.MU_X)} \\ \sigma_X &= \sqrt{\textstyle\sum (x_i - \mu_X)^2 P(x_i)} \\ &= \sqrt{${f(M.SD_X ** 2, 4)}} = ${f(M.SD_X, 3)}\end{aligned}`)}</div>
      <p>Min ialah <b>titik imbangan</b> histogram (baji merah). Ia tidak semestinya nilai yang boleh diambil oleh X: tiada isi rumah yang memiliki ${f(M.MU_X)} kereta.</p>
      <p><b>Dalam konteks.</b> “Jika banyak isi rumah dipilih secara rawak, purata bilangan kereta bagi setiap isi rumah ialah kira-kira ${f(M.MU_X)}.” “Bilangan kereta yang dimiliki oleh isi rumah yang dipilih secara rawak lazimnya berbeza daripada min ${f(M.MU_X)} sebanyak kira-kira ${f(M.SD_X)} kereta.”</p>
      <p>Varians ialah σ<sup>2</sup><sub>X</sub> = ${f(M.SD_X ** 2, 4)}. Satu jalan pintas memberikan nombor yang sama: Σ<i>x</i><sup>2</sup>P(<i>x</i>) − μ<sup>2</sup> = ${f(M.EX2, 2)} − ${f(M.MU_X)}<sup>2</sup> = ${f(M.EX2 - M.MU_X ** 2, 4)}.</p>
      <p>Di bawah paksi, bola hitam ialah min semua isi rumah yang dipilih setakat ini. Ia bergerak ke sana sini, kemudian menghampiri μ: hukum nombor besar, bagi min.</p>
    `,
    cam: { target: [ST.rv + 0.1, 2.0, 0], az: 0, el: 3, dist: 34 }, lit: 'balance', look: {}, scene: 'rv',
    fig: "Titik seimbang",
  },
  {
    kicker: '4.9', title: "Menggabungkan pemboleh ubah rawak", sub: "transformasi linear: Y = a + bX",
    body: `
      <p class="lede">Menambah pemalar kepada suatu pemboleh ubah rawak menganjakkan minnya dan tidak mengubah serakannya. Mendarab dengan pemalar mendarabkan kedua-duanya.</p>
      <p>Sebuah roda diputar sekali. X, nombor yang ditunjukkannya, mempunyai taburan ini:</p>
      ${tbl(["<i>x</i>", ...W.x], [['P(X = <i>x</i>)', ...W.p.map(p => f(p, 1))]])}
      <p>μ<sub>X</sub> = ${M.MU_W} dan σ<sub>X</sub> = ${M.SD_W}. Kos untuk bermain ialah $${-W.a}, dan hadiahnya ialah $${W.b} darab nombor itu. Keuntungan bersih ialah Y = ${W.b}X − ${-W.a} dolar.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{a+bX} &= a + b\mu_X \\ \sigma_{a+bX} &= |b|\,\sigma_X \\ \mu_Y &= ${W.b}(${M.MU_W}) - ${-W.a} = ${f(M.MU_G, 0)} \\ \sigma_Y &= ${W.b}(${M.SD_W}) = ${f(M.SD_G, 0)}\end{aligned}`)}</div>
      <p>Rajah menunjukkannya dalam dua langkah. Mendarab dengan ${W.b} menjarakkan palang ${W.b} kali ganda lebih jauh: min dan sisihan piawai kedua-duanya menjadi tiga kali ganda. Menolak ${-W.a} menggelongsorkan setiap palang ke bawah sebanyak ${-W.a}: min berubah, serakan tidak. Kedua-dua langkah tidak mengubah ketinggian, jadi bentuknya kekal sama.</p>
      <p><b>Dalam konteks.</b> Dalam banyak permainan, seorang pemain kalah $${f(-M.MU_G, 0)} setiap permainan secara purata. Pemain hanya menang wang apabila X ≥ 3: P(Y > 0) = ${f(M.P_WIN, 1)}.</p>
      <p>Varians didarab dengan <i>b</i><sup>2</sup>: σ<sup>2</sup><sub>Y</sub> = ${W.b}<sup>2</sup> × ${M.SD_W ** 2} = ${f(M.SD_G ** 2, 0)}. Menambah pemalar mengubah pusat (min, median, kuartil); mendarab mengubah pusat dan setiap ukuran serakan (SD, IQR, julat).</p>
    `,
    cam: { target: [ST.linear, 2.0, 0], az: 0, el: 3, dist: 40 }, lit: 'ydist', look: {}, scene: 'linear',
    fig: "Regangkan, kemudian anjakkan",
  },
  {
    kicker: '4.9', title: "Hasil tambah dan hasil tolak pemboleh ubah rawak", sub: "min bertambah; bagi pemboleh ubah tak bersandar, varians bertambah",
    body: `
      <p class="lede">Min bagi suatu hasil tambah ialah hasil tambah min. Apabila pemboleh ubah itu tak bersandar, varians bagi hasil tambah, dan bagi hasil tolak, ialah hasil tambah varians.</p>
      <p>Putar roda (X, dari halaman sebelum ini) dan baling dadu adil (Y, min ${M.MU_D}, SD ${f(M.SD_D, 3)}). Putaran dan balingan itu tak bersandar. Jumlahnya T = X + Y mempunyai taburan berwarna merah, yang diperoleh dengan menambah setiap pasangan hasil.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{X+Y} &= \mu_X + \mu_Y = ${M.MU_W} + ${M.MU_D} = ${f(M.MU_T, 1)} \\ \sigma^2_{X+Y} &= \sigma^2_X + \sigma^2_Y \\ &= ${f(M.SD_W ** 2, 3)} + ${f(M.SD_D ** 2, 3)} = ${f(M.SD_T ** 2, 3)} \\ \sigma_{X+Y} &= \sqrt{${f(M.SD_T ** 2, 3)}} = ${f(M.SD_T, 3)}\end{aligned}`)}</div>
      <p>Sisihan piawai tidak bertambah: ${M.SD_W} + ${f(M.SD_D)} = ${f(M.SD_W + M.SD_D)} terlalu besar. Ia bergabung seperti sisi segi tiga bersudut tegak (di sebelah kanan rajah).</p>
      <p><b>Hasil tolak.</b> D = Y − X mempunyai min ${M.MU_D} − ${M.MU_W} = ${f(M.MU_DF, 1)}, dan variansnya masih σ<sup>2</sup><sub>X</sub> + σ<sup>2</sup><sub>Y</sub>, jadi σ<sub>D</sub> = ${f(M.SD_DF, 3)}. Menolak jumlah rawak menambah kebolehubahan; ia tidak pernah mengurangkannya.</p>
      <p>Petua min berlaku untuk mana-mana pemboleh ubah rawak. Petua varians memerlukan <b>ketakbersandaran</b>. Dan dua putaran X<sub>1</sub> + X<sub>2</sub> bukan 2X: SD-nya ialah √2 σ<sub>X</sub>, manakala 2X mempunyai SD 2σ<sub>X</sub>.</p>
      <p><b>Pemboleh ubah normal.</b> Hasil tambah atau hasil tolak pemboleh ubah rawak normal yang tak bersandar adalah normal. Dua peringkat larian berganti mengambil masa N(${M.RUNW.mu1}, ${M.RUNW.sd1}) dan N(${M.RUNW.mu2}, ${M.RUNW.sd2}) minit. Jumlahnya ialah N(${f(M.RUNW_MU, 1)}, ${f(M.RUNW_SD, 1)}), dengan √(${M.RUNW.sd1}<sup>2</sup> + ${M.RUNW.sd2}<sup>2</sup>) = ${f(M.RUNW_SD, 1)}. P(jumlah < ${M.RUNW_T}) = P(<i>z</i> < ${f(M.RUNW_Z, 2)}) = ${f(M.RUNW_P, 4)}.</p>
    `,
    cam: { target: [ST.sum - 0.7, 2.4, 0], az: 0, el: 3, dist: 47 }, lit: 'tbars', look: {}, scene: 'sum',
    fig: "Satu putaran dan satu lambungan dadu",
  },
  {
    kicker: '4.10', title: "Pengenalan kepada taburan binomial", sub: "mengira kejayaan dalam n percubaan",
    body: `
      <p class="lede"><b>Pemboleh ubah rawak binomial</b> mengira kejayaan dalam bilangan percubaan tetap yang tak bersandar, dan setiap satunya mempunyai kebarangkalian kejayaan yang sama.</p>
      <p>Semak empat syarat (<b>BINS</b>): <b>B</b>inari, setiap percubaan berjaya atau gagal; percubaan <b>I</b>ndependen (tak bersandar); <b>N</b>ombor percubaan yang tetap, <i>n</i>; kebarangkalian kejayaan yang <b>S</b>ama, <i>p</i>, pada setiap percubaan.</p>
      <p>Pada papan itu setiap pin ialah satu percubaan dan “kanan” ialah kejayaan: <i>n</i> = ${G.n}, <i>p</i> = ${G.p}. X, bilangan kanan, ialah petak tempat sebiji bola mendarat. Untuk mendarat dalam petak ${M.GK}, bola mesti ke kanan pada ${M.GK} daripada ${G.n} pin. Setiap laluan sedemikian mempunyai kebarangkalian (1/2)<sup>${G.n}</sup>, dan terdapat C(${G.n}, ${M.GK}) = ${M.PATHS_K} laluan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(X = x) &= \binom{n}{x}p^x(1-p)^{n-x} \\ P(X = ${M.GK}) &= \tbinom{${G.n}}{${M.GK}}(0.5)^{${M.GK}}(0.5)^{${G.n - M.GK}} \\ &= \tfrac{${M.PATHS_K}}{${2 ** G.n}} = ${f(M.PMF[M.GK], 3)}\end{aligned}`)}</div>
      <p>Petak ${M.GK} sepatutnya mendapat ${G.balls} × ${f(M.PMF[M.GK], 3)} ≈ ${f(G.balls * M.PMF[M.GK], 0)} daripada bola; ia mendapat ${M.COUNTS[M.GK]}.</p>
      <p><b>Dalam konteks.</b> Seorang pemain menjaringkan ${f(100 * FT.p, 0)}% lontaran percumanya dan membuat ${FT.n} lontaran, yang kita anggap tak bersandar. X, bilangan jaringan, ialah binomial dengan <i>n</i> = ${FT.n}, <i>p</i> = ${FT.p}.</p>
      <p>P(X = ${FT.k}) = C(${FT.n}, ${FT.k})(${FT.p})<sup>${FT.k}</sup>(${f(1 - FT.p, 1)})<sup>${FT.n - FT.k}</sup> = ${f(M.FT_P, 4)}.<br>P(X ≥ ${FT.k}) = 1 − P(X ≤ ${FT.k - 1}) = 1 − ${f(M.FT_LE, 4)} = ${f(M.FT_GE, 4)}: “sekurang-kurangnya” menggunakan kebarangkalian longgokan bagi pelengkap.</p>
      <p>Bukan binomial: mengambil kad tanpa pengembalian (percubaan tidak tak bersandar); mengira lambungan sehingga kepala pertama (tiada <i>n</i> tetap: itu 4.12).</p>`,
    cam: { target: [ST.galton + 1.9, 3.0, 0], az: 0, el: 3, dist: 56 }, lit: 'pmf6', look: {}, scene: 'galton',
    fig: "Sepuluh percubaan bagi setiap bola",
  },
  {
    kicker: '4.11', title: "Parameter bagi taburan binomial", sub: "μ = np, σ = √(np(1 − p))",
    body: `
      <p class="lede">Taburan binomial ditentukan oleh dua parameternya, <i>n</i> dan <i>p</i>. Min dan sisihan piawainya diperoleh daripada kedua-duanya.</p>
      <div class="eq">${tex(String.raw`\mu_X = np \qquad \sigma_X = \sqrt{np(1-p)}`)}</div>
      <p>Bagi papan itu, μ = ${G.n}(${G.p}) = ${M.MU_B} dan σ = √(${G.n} × ${G.p} × ${G.p}) = ${f(M.SD_B, 2)}. Bin dalam lingkungan satu σ daripada min, ${MID.join(', ')}, mengandungi ${f(M.IN_1SD, 3)} daripada kebarangkalian.</p>
      <p>Ini ialah peraturan 4.9 yang digunakan. X ialah hasil tambah ${G.n} percubaan tak bersandar, setiap satu bernilai 1 dengan kebarangkalian <i>p</i> dan 0 jika tidak. Satu percubaan mempunyai min <i>p</i> dan varians <i>p</i>(1 − <i>p</i>). Min boleh dicampur, begitu juga varians.</p>
      <p><b>Dalam konteks.</b> Bagi lontaran bebas, μ = ${FT.n}(${FT.p}) = ${f(M.FT_MU, 0)} dan σ = √(${FT.n} × ${FT.p} × ${f(1 - FT.p, 1)}) = ${f(M.FT_SD, 2)}. “Dalam banyak set ${FT.n} lontaran bebas, dia menjaringkan ${f(M.FT_MU, 0)} secara purata; bilangan jaringan lazimnya berbeza daripada ${f(M.FT_MU, 0)} sebanyak kira-kira ${f(M.FT_SD, 2)}.”</p>
      <p><b>Bentuk.</b> Apabila <i>p</i> = 0.5, taburan adalah simetri. Apabila <i>p</i> hampir 0 atau 1, taburan menjadi pencong, kurang ketara apabila <i>n</i> bertambah. Apabila <i>np</i> ≥ 10 dan <i>n</i>(1 − <i>p</i>) ≥ 10, taburan hampir normal, yang digunakan dalam unit 5.</p>
      <p><b>Syarat 10%.</b> Pensampelan tanpa pengembalian menjadikan percubaan saling bersandar. Jika sampel paling banyak 10% daripada populasi, kebersandaran itu kecil dan model binomial masih baik.</p>
    `,
    cam: { target: [ST.galton + 7.75, 0.9, 0], az: 0, el: 3, dist: 28 }, lit: 'musd', look: {}, scene: 'galton',
    fig: "Pusat dan serakan",
  },
  {
    kicker: '4.12', title: "Taburan geometri", sub: "percubaan sehingga kejayaan pertama",
    body: `
      <p class="lede"><b>Pemboleh ubah rawak geometri</b> mengira percubaan sehingga dan termasuk kejayaan pertama, dalam percubaan tak bersandar yang masing-masing mempunyai kebarangkalian kejayaan yang sama.</p>
      <p>Sesuatu jenama bijirin meletakkan hadiah dalam ${f(100 * P.p, 0)}% kotaknya. Buka kotak satu demi satu sehingga anda menjumpai hadiah; X ialah bilangan kotak yang dibuka. Bilangan percubaan tidak tetap, jadi X bukan binomial. Untuk berjaya buat kali pertama pada percubaan <i>x</i> (<i>x</i> = 1, 2, 3, …), <i>x</i> − 1 percubaan pertama mesti gagal:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(X = x) &= (1-p)^{x-1}p \\ P(X = ${M.G_K}) &= (${f(1 - P.p, 1)})^{${M.G_K - 1}}(${P.p}) = ${f(M.P_G3, 3)}\end{aligned}`)}</div>
      <p>Setiap bar ialah ${f(1 - P.p, 1)} kali bar sebelumnya, jadi taburan sentiasa pencong ke kanan, dan nilainya yang paling mungkin sentiasa 1.</p>
      <p>P(X ≤ ${M.G_K}) = 1 − P(tiada hadiah dalam ${M.G_K} yang pertama) = 1 − ${f(1 - P.p, 1)}<sup>${M.G_K}</sup> = ${f(M.P_LE3, 3)}.<br>P(X > 5) = ${f(1 - P.p, 1)}<sup>5</sup> = ${f(M.P_GT5, 3)}: lima kotak pertama semuanya gagal.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_X &= \frac{1}{p} = ${f(M.MU_GE, 0)} \\ \sigma_X &= \frac{\sqrt{1-p}}{p} = \frac{\sqrt{${f(1 - P.p, 1)}}}{${P.p}} = ${f(M.SD_GE, 2)}\end{aligned}`)}</div>
      <p><b>Dalam konteks.</b> “Jika ini diulang banyak kali, ia memerlukan ${f(M.MU_GE, 0)} kotak secara purata untuk mendapat hadiah.” Rajah memainkan satu larian demi satu: kotak dibuka sehingga kotak merah, kemudian bola menandakan X bagi larian itu.</p>
    `,
    cam: { target: [ST.geom - 0.2, 2.4, 0], az: 0, el: 3, dist: 40 }, lit: 'gbars', look: {}, scene: 'geom',
    fig: "Sehingga hadiah pertama",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gal = s => M.countsAt(M.galT(M.clk(s, 'galton')));
const landed = s => gal(s).reduce((a, b) => a + b, 0);
export const PLATES = {
  // runs
  real: { text: `Lima puluh lontaran syiling adil, dibaca sepanjang setiap baris. Hitam ialah kepala, putih ialah ekor.`, facts: () => [['heads', `${M.HEADS_REAL} of ${M.RUNS.n}`], ['switches', `${M.REAL_SW}`], ['sequence', HT(M.REAL).replace(/(.{10})/g, '$1 ')]] },
  longest: { text: `Larian terpanjang dalam lontaran sebenar: ${M.REAL_RUN.len} ekor berturut-turut. Dalam simulasi, ${f(100 * M.P_GE_REAL, 0)}% daripada set 50 lontaran adil mempunyai larian sekurang-kurangnya sepanjang ini.`, facts: () => [['length', `${M.REAL_RUN.len}`], ['tosses', `${M.REAL_RUN.start + 1} to ${M.REAL_RUN.start + M.REAL_RUN.len}`]] },
  invented: { text: `Lima puluh “lontaran” yang ditulis oleh seseorang. Ia bertukar terlalu kerap dan tidak pernah berlari lebih panjang daripada ${M.INV_RUN.len} (biru): syiling sebenar tidak serapi itu.`, facts: () => [['heads', `${M.HEADS_INV} of ${M.RUNS.n}`], ['switches', `${M.INV_SW}`], ["larian terpanjang", `${M.INV_RUN.len}`]] },
  simruns: { text: `Larian terpanjang dalam setiap satu daripada ${M.RUNS.sims.toLocaleString('en-US')} set simulasi 50 lontaran adil. Garisan menandakan jujukan sebenar (merah) dan yang direka (biru).`, facts: () => [["larian terpanjang ≥ 5", f(M.P_GE5, 3)], [`larian terpanjang ≤ ${M.INV_RUN.len}`, f(M.P_LE_INV, 4)]] },
  // lln
  path: { text: "Perkadaran enam selepas setiap baling dalam larian 1. Pada awalnya satu baling mengubahnya banyak; kemudian, hampir tidak langsung.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [['rolls', `${n}`], ['sixes', `${Math.round(M.PROP[0][n - 1] * n)}`], ['proportion', f(M.PROP[0][n - 1], 3)]]; } },
  others: { text: "Tiga larian baling yang lain. Masing-masing menyimpang mengikut caranya sendiri pada mulanya, dan semuanya menghampiri 1/6.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [1, 2, 3].map(r => [`run ${r + 1}`, f(M.PROP[r][n - 1], 3)]); } },
  truth: { text: "Kebarangkalian mendapat enam, 1/6. Perkadaran jangka panjang menetap di sini; tiada larian pendek yang perlu berbuat demikian.", facts: () => [['1/6', f(1 / 6, 4)]] },
  faces: { text: "Berapa kerap setiap muka telah muncul setakat ini dalam larian 1, sebagai perkadaran daripada balingan. Kesemua enam menuju ke 1/6.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return M.facesAt(n).map((c, k) => [`face ${k + 1}`, `${c} (${f(c / n, 3)})`]); } },
  // dice
  sevens: { text: "Enam hasil yang jumlahnya 7. Kesemua 36 hasil sama mungkin, jadi P(jumlah ialah 7) = 6/36.", facts: () => [['outcomes', '6'], ['P(A)', f(M.P7, 4)]] },
  notSeven: { text: "Pelengkap: setiap hasil yang jumlahnya bukan 7.", facts: () => [['outcomes', `${36 - M.SEVENS.length}`], ['P(Aᶜ)', f(M.PNOT7, 4)]] },
  roll: { text: "Satu baling dua dadu jatuh pada satu daripada 36 hasil, secara rawak. Dalam banyak balingan, 1/6 daripadanya ialah tujuh.", facts: s => { const k = M.rollIdx(M.clk(s, 'dice')), [a, b] = M.DROLLS[k]; return [['roll', `${k + 1}`], ['outcome', `(${a}, ${b})`], ["angka tujuh setakat ini", `${M.sevensUpTo(k)} of ${k + 1}`]]; } },
  // venn
  blood: { text: "Ruang sampel bagi seorang penderma. Luasnya mewakili kebarangkalian 1; panah lontar jatuh di mana-mana di dalamnya secara rawak.", facts: s => { const n = M.dartsN(M.clk(s, 'venn')); return [['darts', `${n}`], ["dalam A", `${M.hits(n, p => M.inC(p, M.LEFT.A))}`], ["dalam B", `${M.hits(n, p => M.inC(p, M.LEFT.B))}`]]; } },
  disjoint: { text: "Jenis A dan jenis B. Cakera mereka tidak berkongsi luas: seorang penderma tidak boleh kedua-duanya, jadi P(A ∩ B) = 0 dan P(A ∪ B) = P(A) + P(B).", facts: () => [['P(A)', f(M.BLOOD.A)], ['P(B)', f(M.BLOOD.B)], ['P(A ∪ B)', f(M.P_A_OR_B)]] },
  courses: { text: "Ruang sampel bagi seorang pelajar. Panah lontar diwarnakan mengikut tempat jatuhnya: biru S sahaja, hitam B sahaja, merah kedua-duanya.", facts: s => { const n = M.dartsN(M.clk(s, 'venn')); return [['darts', `${n}`], ["dalam kedua-duanya", `${M.hits(n, p => M.inC(p, M.RIGHT.S) && M.inC(p, M.RIGHT.B))}`]]; } },
  events: { text: "AP Statistics (biru) dan AP Biology (kelabu), luas dilukis mengikut skala.", facts: () => [['P(S)', f(M.COURSE.S)], ['P(B)', f(M.COURSE.B)], ['P(S ∪ B)', f(M.P_UNION)]] },
  inter: { text: "Pelajar yang mengambil kedua-duanya. P(S) + P(B) mengiranya dua kali, jadi petua penambahan menolak P(S ∩ B) sekali.", facts: () => [['P(S ∩ B)', f(M.COURSE.SB)], ['P(S) · P(B)', f(M.P_S_TIMES_B, 4)], ['independent?', 'no']] },
  // table
  counts: { text: `Kiraan jadual dua hala: ${M.TOT} pemandu mengikut kumpulan umur (sepanjang paksi) dan sama ada mereka menghantar mesej (biru) atau tidak (kelabu).`, facts: () => T.rows.flatMap((r, i) => T.cols.map((c, j) => [`${r}, ${c}`, `${T.n[i][j]}`])) },
  given: { text: "Baris 16–24 sahaja, sebagai perkadaran. Diberi bahawa pemandu berumur 16–24, ruang sampelnya hanyalah 120 orang ini.", facts: () => [['P(texted | 16–24)', f(M.P_T_GIVEN_Y, 3)], ['P(texted)', f(M.P_T, 3)]] },
  givenOther: { text: "Baris yang satu lagi sahaja: diberi bahawa pemandu berumur 25 tahun atau lebih.", facts: () => [['P(texted | 25+)', f(M.P_T_GIVEN_O, 3)]] },
  // tree
  branches: { text: "Setiap cabang membawa satu kebarangkalian; cabang peringkat kedua adalah bersyarat pada cabang sebelumnya. Darabkan sepanjang satu laluan.", facts: () => [['P(condition)', `${TS.prev}`], ['P(+ | condition)', `${TS.sens}`], ['P(+ | no condition)', `${TS.fpr}`]] },
  positive: { text: "Dua daun yang berakhir dengan ujian positif: positif benar (merah) dan positif palsu (biru).", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [["positif benar", `${c[0]}`], ["positif palsu", `${c[2]}`], ['P(condition | +)', f(M.P_D_POS, 3)]]; } },
  negative: { text: "Dua daun yang berakhir dengan ujian negatif.", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [["ada keadaan, −", `${c[1]}`], ["tiada keadaan, −", `${c[3]}`]]; } },
  people: { text: "Orang dihantar menuruni pokok satu demi satu, setiap cabang dipilih secara rawak mengikut kebarangkaliannya.", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [['arrived', `${c.reduce((a, b) => a + b, 0)} of ${M.TREE.tokens}`]]; } },
  // rv
  bars: { text: "Taburan kebarangkalian X: satu bar bagi setiap nilai, tingginya ialah kebarangkalian. Ketinggian itu berjumlah 1.", facts: () => D.x.map((x, i) => [`P(X = ${x})`, f(D.p[i])]) },
  cdf: { text: "Kebarangkalian longgokan P(X ≤ x): satu tangga yang naik mengikut ketinggian setiap bar dan berakhir pada 1.", facts: () => D.x.map((x, i) => [`P(X ≤ ${x})`, f(M.CUM[i])]) },
  draws: { text: "Isi rumah dipilih secara rawak: bahagian bagi setiap bilangan kereta setakat ini. Apabila bilangan pilihan bertambah, titik-titik menetap pada bar.", facts: s => { const n = M.rvN(M.clk(s, 'rv')); return [['draws', `${n}`], ...M.obsFreq(n).map((v, i) => [`bahagian dengan ${D.x[i]}`, f(v, 3)])]; } },
  balance: { text: "Min ialah titik imbang: histogram akan seimbang pada baji. Bola ialah min bagi pilihan setakat ini.", facts: s => { const n = M.rvN(M.clk(s, 'rv')); return [['μ', f(M.MU_X)], ["min bagi cabutan", f(M.runMean(n), 3)], ['draws', `${n}`]]; } },
  spread: { text: "Satu sisihan piawai di kedua-dua belah min.", facts: () => [['σ', f(M.SD_X, 3)], ['σ²', f(M.SD_X ** 2, 4)]] },
  // linear
  xdist: { text: "X, nombor yang diputar, sebelum perubahan: nilai 1 hingga 4.", facts: () => [['μ', `${M.MU_W}`], ['σ', `${M.SD_W}`]] },
  ydist: { text: "Bar yang sama selepas perubahan. Mendarab dengan 3 merebakkannya; menolak 7 menggelongsorkannya. Ketinggian tidak pernah berubah.", facts: s => { const ph = M.linPhase(M.clk(s, 'linear')); return [["min sekarang", f(M.morph(M.MU_W, ph))], ["SD sekarang", f(M.SD_W * (1 + (W.b - 1) * ph.s))]]; } },
  // sum
  xbars: { text: "X, roda.", facts: () => W.x.map((x, i) => [`P(X = ${x})`, f(W.p[i], 1)]) },
  ybars: { text: "Y, dadu adil: setiap muka 1/6.", facts: () => [['μ', `${M.MU_D}`], ['σ', f(M.SD_D, 3)]] },
  tbars: { text: "Taburan X + Y, daripada kesemua 24 pasangan (putaran, baling): kebarangkalian pasangan bagi setiap jumlah, dicampurkan.", facts: () => [['μ', f(M.MU_T, 1)], ['σ', f(M.SD_T, 3)], ['P(X + Y = 5)', f(M.TSUM.p[M.TSUM.x.indexOf(5)], 4)]] },
  triangle: { text: "Varians boleh dicampur, jadi sisihan piawai ialah sisi tegak dan hipotenus bagi sebuah segi tiga bersudut tegak.", facts: () => [['σ_X', `${M.SD_W}`], ['σ_Y', f(M.SD_D, 3)], ['σ_(X+Y)', f(M.SD_T, 3)]] },
  play: { text: "Satu permainan: putaran, baling dan jumlahnya, masing-masing ditanda pada taburannya sendiri.", facts: s => { const [x, y] = M.PAIRS[M.pairIdx(M.clk(s, 'sum'))]; return [['spin', `${x}`], ['roll', `${y}`], ['total', `${x + y}`]]; } },
  // galton
  pins: { text: `${G.n} baris pin. Pada setiap baris, bola bergerak ke kanan dengan kebarangkalian ${G.p}, apa pun yang dilakukannya sebelum ini: ${G.n} percubaan tak bersandar.`, facts: () => [['n', `${G.n}`], ['p', `${G.p}`]] },
  balls: { text: "Bin setiap bola ialah X, bilangan kali ia ke kanan. Satu bola tidak dapat diramal; longgokan boleh.", facts: s => { const c = gal(s); return [['landed', `${landed(s)} of ${G.balls}`], ...[4, 5, 6].map(k => [`bin ${k}`, `${c[k]}`])]; } },
  expect: { text: `Kiraan dijangka dalam setiap bin: ${G.balls} × P(X = k). Tindanan bertaburan di sekitar nilai ini.`, facts: () => [4, 5, 6].map(k => [`bin ${k}`, f(G.balls * M.PMF[k], 1)]) },
  pmf: { text: `Taburan binomial dengan n = ${G.n} dan p = ${G.p}: P(X = k) = C(${G.n}, k)(0.5)¹⁰.`, facts: () => M.PMF.slice(0, 6).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  pmf6: { text: `P(X = ${M.GK}): ${M.PATHS_K} daripada ${2 ** G.n} laluan sama mungkin melalui pin berakhir di bin ${M.GK}.`, facts: () => [['C(10, 6)', `${M.PATHS_K}`], ['P(X = 6)', f(M.PMF[M.GK], 4)]] },
  musd: { text: "Min np (merah) dan satu sisihan piawai di kedua-dua belahnya.", facts: () => [["μ = np", `${M.MU_B}`], ["σ = √(np(1 − p))", f(M.SD_B, 3)]] },
  // geom
  gbars: { text: `P(X = x) = (1 − p)^(x−1) p dengan p = ${P.p}. Setiap bar ialah ${1 - P.p} kali bar sebelumnya; ia berterusan tanpa henti, semakin kecil.`, facts: () => M.GPMF.slice(0, 5).map((p, k) => [`P(X = ${k + 1})`, f(p, 4)]) },
  gmean: { text: "Min, 1/p: purata bilangan kotak sehingga hadiah pertama dalam banyak larian.", facts: () => [['μ', f(M.MU_GE, 0)], ['σ', f(M.SD_GE, 3)]] },
  trials: { text: "Satu larian: kotak dibuka secara bergilir sehingga hadiah pertama. (Larian lebih daripada 15 kotak tidak dimasukkan dalam gambar.)", facts: s => { const g = M.geomAt(M.clk(s, 'geom')); return [['run', `${g.i + 1}`], ["kotak dibuka", `${g.open}`], ['X', g.done ? `${M.GRUNS[g.i]}` : '…']]; } },
};
