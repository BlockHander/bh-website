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
    kicker: "Bab 4", title: "Peluang dan variabel acak", sub: "peluang, dihitung",
    body: `
      <p class="lede">Peluang tidak dapat diprediksi untuk satu kejadian saja, tetapi dapat diprediksi dalam jangka panjang. Peluang adalah matematika tentang jangka panjang itu.</p>
      <p>Pada gambar, setiap bola jatuh melewati ${G.n} baris paku. Pada setiap paku, bola bergerak ke kiri atau ke kanan dengan kemungkinan sama, sehingga tak seorang pun dapat mengatakan di mana bola berikutnya akan mendarat.</p>
      <p>Namun ${G.balls} bola menumpuk membentuk pola yang dapat diprediksi. Tanda merah menunjukkan tinggi yang diharapkan di setiap kotak, dihitung sebelum ada bola yang jatuh. Tiga kotak di tengah seharusnya berisi ${f(100 * P_MID, 1)}% dari bola; kenyataannya berisi ${N_MID} dari ${G.balls}, atau ${f(100 * N_MID / G.balls, 1)}%.</p>
      <p>Bab ini menanyakan kapan sebuah pola hanyalah kebetulan, memperkirakan peluang dengan simulasi, dan menyusun aturan untuk menggabungkannya: komplemen, “atau”, “dan”, peluang bersyarat, dan kebebasan. Kemudian hasil diubah menjadi angka. <b>Variabel acak</b> memiliki distribusi dengan rata-rata dan simpangan baku, dan keduanya digabungkan dengan cara yang tetap. Dua distribusi muncul berulang kali: <b>binomial</b> (papan pada gambar) dan <b>geometrik</b>.</p>`,
    cam: { target: [GB.cx, 3.0, 0], az: -7, el: 6, dist: 37 }, lit: 'balls', look: {}, scene: 'galton',
    fig: "Papan Galton",
  },
  {
    kicker: '4.1', title: "Pola acak dan tidak acak", sub: "apakah hanya kebetulan?",
    body: `
      <p class="lede">Sebuah <b>proses acak</b> menghasilkan hasil secara kebetulan. Rangkaian beruntun dan kelompok adalah bagian dari hasilnya, sehingga pola dalam data acak belum tentu bermakna.</p>
      <p>Satu kisi pada gambar adalah ${M.RUNS.n} lemparan koin yang adil. Kisi lainnya ditulis oleh seseorang yang berusaha terlihat acak. Orang cenderung menghindari rangkaian beruntun, dan itulah yang membongkarnya:</p>
      ${tbl(['', "lemparan sungguhan", "buatan"], [['heads', M.HEADS_REAL, M.HEADS_INV], ["pergantian H ↔ T", M.REAL_SW, M.INV_SW], ["runtutan terpanjang", M.REAL_RUN.len, M.INV_RUN.len]])}
      <p>Setelah setiap lemparan koin yang adil, lemparan berikutnya berganti sisi dengan peluang 1/2, sehingga sekitar ${(M.RUNS.n - 1) / 2} pergantian itu wajar. Urutan rekaan berganti ${M.INV_SW} kali; urutan asli ${M.REAL_SW} kali.</p>
      <p><b>Seberapa sering kebetulan saja menghasilkan ini?</b> Dalam ${M.RUNS.sims.toLocaleString('en-US')} set simulasi yang masing-masing terdiri dari ${M.RUNS.n} lemparan adil (batang), ${f(100 * M.P_GE5, 0)}% memiliki rangkaian beruntun 5 atau lebih. Hanya ${f(100 * M.P_LE_INV, 1)}% yang rangkaian terpanjangnya ${M.INV_RUN.len} atau kurang. Rangkaian ${M.REAL_RUN.len} gambar berturut-turut adalah hal biasa. Urutan rekaanlah yang tidak lazim.</p>
      <p>Jadi, rentetan keberhasilan seorang pemain basket, atau kelompok penyakit di satu kota, bukan bukti apa pun dengan sendirinya. Tanyakan dahulu seberapa sering kebetulan acak menghasilkan pola seperti itu. Pertanyaan itu mewarnai seluruh sisa pelajaran ini.</p>`,
    cam: { target: [ST.runs - 0.3, 3.6, 0], az: 0, el: 3, dist: 44 }, lit: 'longest', look: {}, scene: 'runs',
    fig: "Mana yang acak?",
  },
  {
    kicker: '4.2', title: "Memperkirakan peluang menggunakan simulasi", sub: "frekuensi relatif jangka panjang",
    body: `
      <p class="lede"><b>Peluang</b> suatu hasil adalah proporsi seberapa sering hasil itu muncul dalam rangkaian pengulangan yang sangat panjang.</p>
      <p><b>Hukum bilangan besar.</b> Saat suatu proses acak diulang makin banyak, frekuensi relatif suatu hasil makin mendekati peluangnya. Pada gambar, percobaan 1 mendapat ${L10[0].sixes} angka enam dalam ${L10[0].n} lemparan pertama (${f(L10[0].prop, 3)}), ${L10[1].sixes} dalam ${L10[1].n} (${f(L10[1].prop, 3)}), dan ${L10[2].sixes} dalam ${L10[2].n} (${f(L10[2].prop, 3)}). Setiap percobaan berfluktuasi di awal dan menetap dekat 1/6 ≈ ${f(1 / 6, 3)}.</p>
      <p>Ini hanya pernyataan tentang jangka panjang. Dadu tidak punya ingatan: setelah beberapa kali tanpa angka enam, angka enam tidak menjadi lebih mungkin. Penyimpangan awal tidak dikoreksi; penyimpangan itu tertelan oleh banyaknya lemparan berikutnya.</p>
      <p><b>Simulasi</b> meniru proses acak untuk memperkirakan peluang:</p>
      <p>1. Jelaskan bagaimana satu percobaan ditiru dengan bilangan acak. 2. Tentukan apa yang dicatat. 3. Jalankan banyak percobaan. 4. Gunakan frekuensi relatif sebagai perkiraan.</p>
      <p><b>Contoh.</b> Berapa peluang mendapat setidaknya satu angka enam dalam empat lemparan dadu? Satu percobaan: empat bilangan bulat acak dari 1 sampai 6, masing-masing satu lemparan. Catat apakah ada yang bernilai 6. ${M.SIM4.show} percobaan pertama:</p>
      ${tbl(['trial', ...S4.map((_, i) => i + 1)], [['rolls', ...S4.map(t => t.join(' '))], ["angka enam?", ...S4.map(t => t.includes(6) ? 'yes' : 'no')]])}
      <p>Dari ${M.SIM4.trials} percobaan, ${M.SIM4_HITS} memiliki angka enam: perkiraan ${f(M.SIM4_HITS / M.SIM4.trials, 3)}. Nilai eksaknya (4.3) adalah 1 − (5/6)<sup>4</sup> = ${f(M.SIM4_EXACT, 3)}. Rata-rata, makin banyak percobaan memberi perkiraan yang makin dekat. Dengan tabel angka acak, gunakan 1–6 untuk sisi dadu dan lewati 0, 7, 8, dan 9.</p>`,
    cam: { target: [ST.lln - 0.2, 2.8, 0], az: 0, el: 3, dist: 44 }, lit: 'path', look: {}, scene: 'lln',
    fig: "Proporsinya mulai stabil",
  },
  {
    kicker: '4.3', title: "Pengantar peluang", sub: "ruang sampel, kejadian, dan komplemen",
    body: `
      <p class="lede"><b>Ruang sampel</b> S dari suatu proses acak adalah himpunan semua hasil yang mungkin. Sebuah <b>kejadian</b> adalah himpunan hasil, dan peluangnya adalah bilangan dari 0 sampai 1.</p>
      <p>Lempar dua dadu. Ruang sampelnya memiliki 6 × 6 = 36 hasil, satu petak untuk tiap hasil pada gambar, semuanya <b>sama mungkin</b>. Jika hasil-hasilnya sama mungkin,</p>
      <div class="eq">${tex(String.raw`P(A) = \frac{\text{number of outcomes in } A}{\text{number of outcomes in } S}`)}</div>
      <p>Kejadian A, “jumlahnya 7”, memiliki ${M.SEVENS.length} hasil (merah): (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1). Jadi P(A) = ${M.SEVENS.length}/36 = ${f(M.P7, 3)}. Urutan penting: (1, 6) dan (6, 1) adalah hasil yang berbeda.</p>
      <p>Setiap kejadian memenuhi 0 ≤ P(A) ≤ 1, dan P(S) = 1: selalu ada sesuatu di S yang terjadi. Kejadian dengan peluang 0 tidak pernah terjadi; yang berpeluang 1 selalu terjadi.</p>
      <p><b>Komplemen</b> A<sup>C</sup> adalah kejadian A tidak terjadi. A dan A<sup>C</sup> tidak memiliki hasil yang sama dan bersama-sama memenuhi S, sehingga</p>
      <div class="eq">${tex(String.raw`P(A^C) = 1 - P(A) = 1 - \tfrac{${M.SEVENS.length}}{36} = \tfrac{${36 - M.SEVENS.length}}{36}`)}</div>
      <p>Komplemen adalah cara cepat untuk “setidaknya satu”. P(setidaknya satu angka enam) = 1 − P(tanpa angka enam) = 1 − ${36 - M.AT_LEAST_ONE6}/36 = ${M.AT_LEAST_ONE6}/36: hitung petak di baris atas dan kolom kanan, jumlahnya ${M.AT_LEAST_ONE6}.</p>`,
    cam: { target: [ST.dice + 1.0, 3.0, 0], az: 0, el: 4, dist: 34 }, lit: 'sevens', look: {}, scene: 'dice',
    fig: "Tiga puluh enam hasil",
  },
  {
    kicker: '4.4', title: "Kejadian saling lepas", sub: "kejadian yang tidak dapat terjadi bersamaan",
    body: `
      <p class="lede">Dua kejadian <b>saling lepas</b> (disjoin) jika keduanya tidak dapat terjadi bersamaan: P(A ∩ B) = 0.</p>
      <p>Notasinya: A ∩ B (“A dan B”) adalah kejadian keduanya terjadi; A ∪ B (“A atau B”) adalah kejadian setidaknya satu terjadi. Dalam <b>diagram Venn</b>, persegi panjang adalah ruang sampel, dan di sini luas digambar sesuai skala: luas tiap daerah adalah peluangnya.</p>
      <p>Golongan darah ABO seorang donor adalah salah satu dari empat:</p>
      ${tbl(['type', 'O', 'A', 'B', 'AB'], [['probability', ...['O', 'A', 'B', 'AB'].map(k => f(M.BLOOD[k], 2))]])}
      <p>Kejadian “golongan A” dan “golongan B” saling lepas: tidak ada orang yang memiliki keduanya (golongan AB adalah golongan tersendiri). Lingkarannya tidak tumpang tindih, sehingga luasnya cukup dijumlahkan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(A \cup B) &= P(A) + P(B) \\ &= ${f(M.BLOOD.A)} + ${f(M.BLOOD.B)} = ${f(M.P_A_OR_B)}\end{aligned}`)}</div>
      <p>Anak panah pada gambar mendarat secara acak, sehingga bagian yang mendarat di suatu daerah mendekati luasnya: bagian di A atau B mendekati ${f(M.P_A_OR_B)}. Sisanya, O atau AB, memiliki peluang ${f(M.BLOOD.O + M.BLOOD.AB)} = 1 − ${f(M.P_A_OR_B)}.</p>
      <p>Jumlahkan peluang dengan cara ini hanya jika kejadiannya saling lepas. Jika kejadian bisa tumpang tindih, bagian yang tumpang tindih terhitung dua kali (4.6).</p>`,
    cam: { target: [ST.venn - 5.6, 2.9, 0], az: 0, el: 3, dist: 33 }, lit: 'disjoint', look: {}, scene: 'venn',
    fig: "Tidak beririsan",
  },
  {
    kicker: '4.5', title: "Peluang bersyarat", sub: "peluang A, jika diketahui B",
    body: `
      <p class="lede"><b>Peluang bersyarat</b> P(A | B) adalah peluang A terjadi, jika diketahui B telah terjadi. Mengetahui B mengecilkan ruang sampel menjadi B.</p>
      <p>Sebuah survei menanyakan kepada ${M.TOT} pengemudi apakah mereka mengirim pesan teks saat mengemudi dalam sebulan terakhir:</p>
      ${tbl(['', T.cols[0], T.cols[1], 'total'], [...T.rows.map((r, i) => [r, ...T.n[i], M.ROWT[i]]), ['total', ...M.COLT, M.TOT]])}
      <p>Pilih satu pengemudi secara acak. Misalkan T adalah “mengirim pesan” dan Y “berusia 16–24”. P(T) = ${M.COLT[0]}/${M.TOT} = ${f(M.P_T, 3)}. Tetapi jika diketahui pengemudi berusia 16–24, hanya baris itu yang dihitung:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(T \mid Y) &= \frac{P(T \cap Y)}{P(Y)} = \frac{${T.n[0][0]}/${M.TOT}}{${M.ROWT[0]}/${M.TOT}} \\ &= \frac{${T.n[0][0]}}{${M.ROWT[0]}} = ${f(M.P_T_GIVEN_Y, 3)}\end{aligned}`)}</div>
      <p>Gambar di sebelah kanan menunjukkan setiap baris tersendiri: ${f(M.P_T_GIVEN_Y)} dari pengemudi muda mengirim pesan, dibandingkan ${f(M.P_T_GIVEN_O)} dari pengemudi yang lebih tua.</p>
      <p><b>Urutan itu penting.</b> P(Y | T) = ${T.n[0][0]}/${M.COLT[0]} = ${f(M.P_Y_GIVEN_T, 3)}: dari pengemudi yang mengirim pesan, ${f(100 * M.P_Y_GIVEN_T, 1)}% masih muda. Pembilangnya sama; penyebutnya adalah apa pun yang diketahui.</p>
      <p>Jika disusun ulang, definisi ini menjadi <b>aturan perkalian</b>, P(A ∩ B) = P(B) · P(A | B): P(T ∩ Y) = ${f(M.P_Y, 2)} × ${f(M.P_T_GIVEN_Y, 2)} = ${f(M.P_TY, 3)} = ${T.n[0][0]}/${M.TOT}.</p>`,
    cam: { target: [ST.table + 0.1, 2.7, 0], az: 0, el: 3, dist: 46 }, lit: 'given', look: {}, scene: 'table',
    fig: "Diketahui barisnya",
  },
  {
    kicker: '4.5', title: "Diagram pohon", sub: "kalikan sepanjang cabang, jumlahkan antarcabang",
    body: `
      <p class="lede">Ketika suatu proses acak terjadi dalam beberapa tahap, <b>diagram pohon</b> menampilkan hasil tiap tahap sebagai cabang. Peluang suatu jalur adalah hasil kali peluang sepanjang jalur itu.</p>
      <p>${f(100 * TS.prev, 0)}% dari suatu populasi memiliki suatu kondisi. Tes penyaringan memberi hasil positif pada ${f(100 * TS.sens, 0)}% orang yang memilikinya, dan pada ${f(100 * TS.fpr, 0)}% orang yang tidak memilikinya. Cabang tahap kedua adalah peluang bersyarat: ${TS.sens} adalah P(+ | kondisi).</p>
      ${tbl(['path', 'probability', "per 1000 orang"], [["kondisi, +", `${TS.prev} × ${TS.sens} = ${f(M.LEAVES[0][2], 3)}`, M.NAT[0]], ["kondisi, −", `${TS.prev} × ${f(1 - TS.sens)} = ${f(M.LEAVES[1][2], 3)}`, M.NAT[1]], ["tanpa kondisi, +", `${f(1 - TS.prev)} × ${TS.fpr} = ${f(M.LEAVES[2][2], 3)}`, M.NAT[2]], ["tanpa kondisi, −", `${f(1 - TS.prev)} × ${f(1 - TS.fpr)} = ${f(M.LEAVES[3][2], 3)}`, M.NAT[3]]])}
      <p>Dua jalur berakhir pada tes positif. Keduanya saling lepas, sehingga peluangnya dijumlahkan: P(+) = ${f(M.LEAVES[0][2], 3)} + ${f(M.LEAVES[2][2], 3)} = ${f(M.P_POS, 3)}.</p>
      <p>Seseorang dites positif. Berapa peluang ia memiliki kondisi tersebut (C)?</p>
      <div class="eq">${tex(String.raw`P(C \mid +) = \frac{P(C \cap +)}{P(+)} = \frac{${f(M.LEAVES[0][2], 3)}}{${f(M.P_POS, 3)}} = ${f(M.P_D_POS, 3)}`)}</div>
      <p>Hanya sekitar ${f(100 * M.P_D_POS, 0)}%. Dari 1000 orang, ada ${M.NAT[0]} positif benar dan ${M.NAT[2]} positif palsu: kondisinya langka, sehingga sedikit kesalahan di antara banyak orang sehat lebih banyak daripada kasus yang sebenarnya. Gambar mengirim ${M.TREE.tokens} orang menyusuri pohon secara acak; perhatikan daun merah dan biru.</p>`,
    cam: { target: [ST.tree - 0.2, 3.0, 0], az: 0, el: 3, dist: 42 }, lit: 'positive', look: {}, scene: 'tree',
    fig: "Tes penapisan",
  },
  {
    kicker: '4.6', title: "Kejadian saling bebas dan gabungan kejadian", sub: "aturan penjumlahan, dan kapan mengetahui yang satu tidak memberi tahu apa-apa",
    body: `
      <p class="lede">Kejadian A dan B <b>saling bebas</b> jika mengetahui salah satunya terjadi tidak mengubah peluang yang lain: P(A | B) = P(A).</p>
      <p>Di suatu sekolah, ${f(100 * M.COURSE.S, 0)}% siswa mengambil AP Statistics (S), ${f(100 * M.COURSE.B, 0)}% mengambil AP Biology (B), dan ${f(100 * M.COURSE.SB, 0)}% mengambil keduanya. Kedua cakram saling tumpang tindih.</p>
      <p><b>Aturan penjumlahan.</b> Menjumlahkan P(S) dan P(B) menghitung irisan (merah) dua kali, jadi kurangkan satu kali:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(S \cup B) &= P(S) + P(B) \\ &\quad - P(S \cap B) \\ &= ${f(M.COURSE.S)} + ${f(M.COURSE.B)} - ${f(M.COURSE.SB)} \\ &= ${f(M.P_UNION)}\end{aligned}`)}</div>
      <p>Jadi ${f(M.P_NEITHER)} tidak mengambil keduanya. Untuk kejadian yang saling lepas, P(A ∩ B) = 0, dan aturan ini menjadi aturan di 4.4.</p>
      <p><b>Memeriksa kebebasan.</b> P(S | B) = ${f(M.COURSE.SB)}/${f(M.COURSE.B)} = ${f(M.P_S_GIVEN_B)}, tetapi P(S) = ${f(M.COURSE.S)}. Mengetahui bahwa seorang siswa mengambil Biology menaikkan peluang ia mengambil Statistics, sehingga S dan B tidak saling bebas. Pemeriksaan yang sama dalam bentuk lain: jika saling bebas, P(S ∩ B) akan sama dengan P(S) · P(B) = ${f(M.P_S_TIMES_B, 4)}, bukan ${f(M.COURSE.SB)}.</p>
      <p>Untuk kejadian yang saling bebas, dan hanya untuk itu, aturan perkalian menjadi P(A ∩ B) = P(A) · P(B). Dua dadu yang terpisah saling bebas: P(keduanya enam) = 1/6 × 1/6 = 1/36.</p>
      <p>Jangan campurkan kedua gagasan ini. Kejadian yang saling lepas (dengan peluang positif) tidak pernah saling bebas: jika yang satu terjadi, peluang yang lain turun menjadi 0. Pada 4.5, P(mengirim pesan | 16–24) = ${f(M.P_T_GIVEN_Y, 3)} ≠ P(mengirim pesan) = ${f(M.P_T, 3)}, jadi mengirim pesan dan kelompok usia tidak saling bebas.</p>`,
    cam: { target: [ST.venn + 5.6, 2.9, 0], az: 0, el: 3, dist: 33 }, lit: 'inter', look: {}, scene: 'venn',
    fig: "Terhitung dua kali",
  },
  {
    kicker: '4.7', title: "Variabel acak dan distribusi peluang", sub: "hasil sebagai angka",
    body: `
      <p class="lede"><b>Variabel acak</b> mengambil nilai numerik yang bergantung pada hasil suatu proses acak. <b>Distribusi peluang</b>-nya memberikan nilai-nilai yang mungkin beserta peluangnya.</p>
      <p>Misalkan X adalah banyak mobil yang dimiliki sebuah rumah tangga yang dipilih secara acak di suatu kota. X bersifat <b>diskret</b>: X mengambil daftar nilai yang terpisah.</p>
      ${tbl(["<i>x</i>", ...D.x], [['P(X = <i>x</i>)', ...D.p.map(p => f(p))], ['P(X ≤ <i>x</i>)', ...M.CUM.map(p => f(p))]])}
      <p>Distribusi yang valid memiliki setiap peluang antara 0 dan 1, dan jumlahnya 1. Pada gambar, batang menunjukkan P(X = <i>x</i>). Anak tangga hitam adalah peluang <b>kumulatif</b> P(X ≤ <i>x</i>), yaitu batang yang dijumlahkan dari kiri.</p>
      <p>Bacalah kata-katanya dengan cermat:</p>
      <p>P(X ≥ 2), “paling sedikit dua”: ${D.p.slice(2).map(p => f(p)).join(' + ')} = ${f(M.P_GE2)}, atau 1 − P(X ≤ 1) = 1 − ${f(M.CUM[1])}.<br>P(X > 2), “lebih dari dua”: ${f(1 - M.CUM[2])}, tanpa 2.<br>P(1 ≤ X ≤ 3) = P(X ≤ 3) − P(X ≤ 0) = ${f(M.CUM[3])} − ${f(M.CUM[0])} = ${f(M.P_1TO3)}.</p>
      <p>Titik merah adalah rumah tangga yang diambil secara acak: proporsi tiap nilai sejauh ini. Seiring bertambahnya pengambilan, titik-titik itu menetap pada batang. Ini adalah hukum bilangan besar lagi: distribusi peluang adalah pola jangka panjang dari nilai-nilainya.</p>`,
    cam: { target: [ST.rv + 0.2, 2.4, 0], az: 0, el: 3, dist: 36 }, lit: 'bars', look: {}, scene: 'rv',
    fig: "X, jumlah mobil per rumah tangga",
  },
  {
    kicker: '4.8', title: "Rata-rata dan simpangan baku variabel acak", sub: "titik keseimbangan, dan jarak tipikal darinya",
    body: `
      <p class="lede"><b>Rata-rata</b> (nilai harapan) μ<sub>X</sub> dari variabel acak adalah nilai rata-ratanya dalam jangka panjang. <b>Simpangan baku</b> σ<sub>X</sub> adalah jarak tipikal nilai-nilainya dari rata-rata itu.</p>
      <p>Setiap nilai diberi bobot sesuai peluangnya:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_X &= \sum x_i P(x_i) \\ &= ${D.x.slice(0, 3).map((x, i) => `${x}(${f(D.p[i])})`).join(' + ')} \\ &\quad + ${D.x.slice(3).map((x, i) => `${x}(${f(D.p[i + 3])})`).join(' + ')} = ${f(M.MU_X)} \\ \sigma_X &= \sqrt{\textstyle\sum (x_i - \mu_X)^2 P(x_i)} \\ &= \sqrt{${f(M.SD_X ** 2, 4)}} = ${f(M.SD_X, 3)}\end{aligned}`)}</div>
      <p>Rata-rata adalah <b>titik keseimbangan</b> histogram (baji merah). Nilainya tidak harus berupa nilai yang dapat diambil X: tidak ada rumah tangga yang memiliki ${f(M.MU_X)} mobil.</p>
      <p><b>Dalam konteks.</b> “Jika banyak rumah tangga dipilih secara acak, rata-rata banyak mobil per rumah tangga akan sekitar ${f(M.MU_X)}.” “Banyak mobil yang dimiliki sebuah rumah tangga yang dipilih secara acak biasanya menyimpang dari rata-rata ${f(M.MU_X)} sekitar ${f(M.SD_X)} mobil.”</p>
      <p>Variansnya adalah σ<sup>2</sup><sub>X</sub> = ${f(M.SD_X ** 2, 4)}. Rumus pintas memberikan angka yang sama: Σ<i>x</i><sup>2</sup>P(<i>x</i>) − μ<sup>2</sup> = ${f(M.EX2, 2)} − ${f(M.MU_X)}<sup>2</sup> = ${f(M.EX2 - M.MU_X ** 2, 4)}.</p>
      <p>Di bawah sumbu, bola hitam adalah rata-rata semua rumah tangga yang telah diambil sejauh ini. Bola itu bergerak ke sana kemari, lalu menetap pada μ: hukum bilangan besar, untuk rata-rata.</p>`,
    cam: { target: [ST.rv + 0.1, 2.0, 0], az: 0, el: 3, dist: 34 }, lit: 'balance', look: {}, scene: 'rv',
    fig: "Titik keseimbangan",
  },
  {
    kicker: '4.9', title: "Menggabungkan peubah acak", sub: "transformasi linear: Y = a + bX",
    body: `
      <p class="lede">Menambahkan konstanta pada variabel acak menggeser rata-ratanya dan tidak mengubah sebarannya. Mengalikan dengan konstanta mengalikan keduanya.</p>
      <p>Sebuah roda diputar satu kali. X, angka tempat roda berhenti, memiliki distribusi berikut:</p>
      ${tbl(["<i>x</i>", ...W.x], [['P(X = <i>x</i>)', ...W.p.map(p => f(p, 1))]])}
      <p>μ<sub>X</sub> = ${M.MU_W} dan σ<sub>X</sub> = ${M.SD_W}. Biaya untuk bermain adalah $${-W.a}, dan hadiahnya adalah $${W.b} kali angka tersebut. Keuntungan bersihnya adalah Y = ${W.b}X − ${-W.a} dolar.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{a+bX} &= a + b\mu_X \\ \sigma_{a+bX} &= |b|\,\sigma_X \\ \mu_Y &= ${W.b}(${M.MU_W}) - ${-W.a} = ${f(M.MU_G, 0)} \\ \sigma_Y &= ${W.b}(${M.SD_W}) = ${f(M.SD_G, 0)}\end{aligned}`)}</div>
      <p>Gambar menunjukkannya dalam dua langkah. Mengalikan dengan ${W.b} membuat jarak antarbatang ${W.b} kali lebih lebar: rata-rata dan simpangan baku sama-sama menjadi tiga kali lipat. Mengurangi ${-W.a} menggeser setiap batang turun sebesar ${-W.a}: rata-rata bergeser, sebaran tidak. Kedua langkah tidak mengubah tinggi batang, jadi bentuknya tetap sama.</p>
      <p><b>Dalam konteks.</b> Setelah banyak permainan, seorang pemain rata-rata rugi $${f(-M.MU_G, 0)} per permainan. Pemain hanya menang uang saat X ≥ 3: P(Y > 0) = ${f(M.P_WIN, 1)}.</p>
      <p>Variansnya dikalikan <i>b</i><sup>2</sup>: σ<sup>2</sup><sub>Y</sub> = ${W.b}<sup>2</sup> × ${M.SD_W ** 2} = ${f(M.SD_G ** 2, 0)}. Menambahkan konstanta mengubah pusat data (rata-rata, median, kuartil); mengalikan mengubah pusat dan setiap ukuran sebaran (simpangan baku, JKK, jangkauan).</p>`,
    cam: { target: [ST.linear, 2.0, 0], az: 0, el: 3, dist: 40 }, lit: 'ydist', look: {}, scene: 'linear',
    fig: "Regangkan, lalu geser",
  },
  {
    kicker: '4.9', title: "Jumlah dan selisih variabel acak", sub: "rata-rata dijumlahkan; untuk variabel yang saling bebas, variansnya dijumlahkan",
    body: `
      <p class="lede">Rata-rata suatu jumlah adalah jumlah dari rata-ratanya. Jika variabelnya saling bebas, varians dari jumlah, dan juga dari selisih, adalah jumlah dari variansnya.</p>
      <p>Putar roda (X, dari halaman sebelumnya) dan lempar sebuah dadu adil (Y, rata-rata ${M.MU_D}, simpangan baku ${f(M.SD_D, 3)}). Putaran dan lemparan itu saling bebas. Totalnya T = X + Y memiliki distribusi berwarna merah, yang diperoleh dengan menjumlahkan setiap pasangan hasil.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{X+Y} &= \mu_X + \mu_Y = ${M.MU_W} + ${M.MU_D} = ${f(M.MU_T, 1)} \\ \sigma^2_{X+Y} &= \sigma^2_X + \sigma^2_Y \\ &= ${f(M.SD_W ** 2, 3)} + ${f(M.SD_D ** 2, 3)} = ${f(M.SD_T ** 2, 3)} \\ \sigma_{X+Y} &= \sqrt{${f(M.SD_T ** 2, 3)}} = ${f(M.SD_T, 3)}\end{aligned}`)}</div>
      <p>Simpangan baku tidak dijumlahkan: ${M.SD_W} + ${f(M.SD_D)} = ${f(M.SD_W + M.SD_D)} terlalu besar. Simpangan baku bergabung seperti sisi-sisi segitiga siku-siku (di sebelah kanan gambar).</p>
      <p><b>Selisih.</b> D = Y − X memiliki rata-rata ${M.MU_D} − ${M.MU_W} = ${f(M.MU_DF, 1)}, dan variansnya tetap σ<sup>2</sup><sub>X</sub> + σ<sup>2</sup><sub>Y</sub>, sehingga σ<sub>D</sub> = ${f(M.SD_DF, 3)}. Mengurangi besaran acak menambah keragaman; tidak pernah mengurangi keragaman.</p>
      <p>Aturan rata-rata berlaku untuk variabel acak apa pun. Aturan varians memerlukan <b>kebebasan</b>. Dan dua putaran X<sub>1</sub> + X<sub>2</sub> tidak sama dengan 2X: simpangan bakunya √2 σ<sub>X</sub>, sedangkan 2X memiliki simpangan baku 2σ<sub>X</sub>.</p>
      <p><b>Variabel normal.</b> Jumlah atau selisih variabel acak normal yang saling bebas bersifat normal. Dua etape lomba estafet masing-masing memerlukan waktu N(${M.RUNW.mu1}, ${M.RUNW.sd1}) dan N(${M.RUNW.mu2}, ${M.RUNW.sd2}) menit. Totalnya N(${f(M.RUNW_MU, 1)}, ${f(M.RUNW_SD, 1)}), dengan √(${M.RUNW.sd1}<sup>2</sup> + ${M.RUNW.sd2}<sup>2</sup>) = ${f(M.RUNW_SD, 1)}. P(total < ${M.RUNW_T}) = P(<i>z</i> < ${f(M.RUNW_Z, 2)}) = ${f(M.RUNW_P, 4)}.</p>`,
    cam: { target: [ST.sum - 0.7, 2.4, 0], az: 0, el: 3, dist: 47 }, lit: 'tbars', look: {}, scene: 'sum',
    fig: "Satu putaran dan satu lemparan",
  },
  {
    kicker: '4.10', title: "Pengantar distribusi binomial", sub: "menghitung keberhasilan dalam n percobaan",
    body: `
      <p class="lede"><b>Variabel acak binomial</b> menghitung banyak keberhasilan dalam sejumlah percobaan bebas yang tetap, dengan setiap percobaan memiliki peluang keberhasilan yang sama.</p>
      <p>Periksa empat syarat (<b>BINS</b>): <b>B</b>inary (biner), setiap percobaan berhasil atau gagal; percobaan <b>I</b>ndependen (saling bebas); <b>N</b>umber (banyak) percobaan yang tetap, <i>n</i>; peluang keberhasilan yang <b>S</b>ama, <i>p</i>, pada setiap percobaan.</p>
      <p>Pada papan, setiap pasak adalah satu percobaan dan “kanan” adalah keberhasilan: <i>n</i> = ${G.n}, <i>p</i> = ${G.p}. X, banyak belokan ke kanan, adalah kotak tempat bola mendarat. Untuk mendarat di kotak ${M.GK}, sebuah bola harus ke kanan pada ${M.GK} dari ${G.n} pasak. Setiap jalur seperti itu memiliki peluang (1/2)<sup>${G.n}</sup>, dan ada C(${G.n}, ${M.GK}) = ${M.PATHS_K} jalur:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(X = x) &= \binom{n}{x}p^x(1-p)^{n-x} \\ P(X = ${M.GK}) &= \tbinom{${G.n}}{${M.GK}}(0.5)^{${M.GK}}(0.5)^{${G.n - M.GK}} \\ &= \tfrac{${M.PATHS_K}}{${2 ** G.n}} = ${f(M.PMF[M.GK], 3)}\end{aligned}`)}</div>
      <p>Kotak ${M.GK} seharusnya mendapat ${G.balls} × ${f(M.PMF[M.GK], 3)} ≈ ${f(G.balls * M.PMF[M.GK], 0)} bola; kenyataannya mendapat ${M.COUNTS[M.GK]}.</p>
      <p><b>Dalam konteks.</b> Seorang pemain berhasil memasukkan ${f(100 * FT.p, 0)}% lemparan bebasnya dan melakukan ${FT.n} lemparan, yang kita anggap saling bebas. X, banyak lemparan yang masuk, berdistribusi binomial dengan <i>n</i> = ${FT.n}, <i>p</i> = ${FT.p}.</p>
      <p>P(X = ${FT.k}) = C(${FT.n}, ${FT.k})(${FT.p})<sup>${FT.k}</sup>(${f(1 - FT.p, 1)})<sup>${FT.n - FT.k}</sup> = ${f(M.FT_P, 4)}.<br>P(X ≥ ${FT.k}) = 1 − P(X ≤ ${FT.k - 1}) = 1 − ${f(M.FT_LE, 4)} = ${f(M.FT_GE, 4)}: “paling sedikit” memakai peluang kumulatif dari komplemennya.</p>
      <p>Bukan binomial: mengambil kartu tanpa pengembalian (percobaannya tidak saling bebas); menghitung lemparan hingga muncul kepala pertama (tidak ada <i>n</i> yang tetap: itu 4.12).</p>`,
    cam: { target: [ST.galton + 1.9, 3.0, 0], az: 0, el: 3, dist: 56 }, lit: 'pmf6', look: {}, scene: 'galton',
    fig: "Sepuluh percobaan per bola",
  },
  {
    kicker: '4.11', title: "Parameter distribusi binomial", sub: "μ = np, σ = √(np(1 − p))",
    body: `
      <p class="lede">Distribusi binomial ditentukan oleh dua parameternya, <i>n</i> dan <i>p</i>. Rata-rata dan simpangan bakunya diturunkan dari keduanya.</p>
      <div class="eq">${tex(String.raw`\mu_X = np \qquad \sigma_X = \sqrt{np(1-p)}`)}</div>
      <p>Untuk papan ini, μ = ${G.n}(${G.p}) = ${M.MU_B} dan σ = √(${G.n} × ${G.p} × ${G.p}) = ${f(M.SD_B, 2)}. Bin yang berada dalam jarak satu σ dari rata-rata, ${MID.join(', ')}, memuat ${f(M.IN_1SD, 3)} dari peluang.</p>
      <p>Ini adalah aturan 4.9 yang sedang bekerja. X adalah jumlah dari ${G.n} percobaan independen, masing-masing bernilai 1 dengan peluang <i>p</i> dan 0 jika tidak. Satu percobaan memiliki rata-rata <i>p</i> dan varians <i>p</i>(1 − <i>p</i>). Rata-rata dijumlahkan, begitu juga varians.</p>
      <p><b>Dalam konteks.</b> Untuk lemparan bebas, μ = ${FT.n}(${FT.p}) = ${f(M.FT_MU, 0)} dan σ = √(${FT.n} × ${FT.p} × ${f(1 - FT.p, 1)}) = ${f(M.FT_SD, 2)}. “Dari banyak set yang masing-masing terdiri atas ${FT.n} lemparan bebas, ia memasukkan rata-rata ${f(M.FT_MU, 0)}; banyaknya yang masuk biasanya berbeda dari ${f(M.FT_MU, 0)} sekitar ${f(M.FT_SD, 2)}.”</p>
      <p><b>Bentuk.</b> Jika <i>p</i> = 0.5, distribusinya simetris. Jika <i>p</i> mendekati 0 atau 1, distribusinya miring, dan makin kurang miring seiring bertambahnya <i>n</i>. Jika <i>np</i> ≥ 10 dan <i>n</i>(1 − <i>p</i>) ≥ 10, distribusinya mendekati normal, yang dipakai pada unit 5.</p>
      <p><b>Syarat 10%.</b> Pengambilan sampel tanpa pengembalian membuat percobaan saling bergantung. Jika sampel paling banyak 10% dari populasi, ketergantungannya kecil dan model binomial tetap baik.</p>
    `,
    cam: { target: [ST.galton + 7.75, 0.9, 0], az: 0, el: 3, dist: 28 }, lit: 'musd', look: {}, scene: 'galton',
    fig: "Pusat dan sebaran",
  },
  {
    kicker: '4.12', title: "Distribusi geometrik", sub: "percobaan hingga keberhasilan pertama",
    body: `
      <p class="lede"><b>Variabel acak geometrik</b> menghitung banyaknya percobaan sampai dan termasuk keberhasilan pertama, pada percobaan independen yang masing-masing memiliki peluang berhasil yang sama.</p>
      <p>Sebuah merek sereal menaruh hadiah di ${f(100 * P.p, 0)}% kotaknya. Buka kotak satu per satu sampai kamu menemukan hadiah; X adalah banyaknya kotak yang dibuka. Banyaknya percobaan tidak tetap, jadi X bukan binomial. Agar berhasil pertama kali pada percobaan ke-<i>x</i> (<i>x</i> = 1, 2, 3, …), <i>x</i> − 1 percobaan pertama harus gagal:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(X = x) &= (1-p)^{x-1}p \\ P(X = ${M.G_K}) &= (${f(1 - P.p, 1)})^{${M.G_K - 1}}(${P.p}) = ${f(M.P_G3, 3)}\end{aligned}`)}</div>
      <p>Setiap batang adalah ${f(1 - P.p, 1)} kali batang sebelumnya, sehingga distribusinya selalu miring ke kanan, dan nilai yang paling mungkin selalu 1.</p>
      <p>P(X ≤ ${M.G_K}) = 1 − P(tidak ada hadiah dalam ${M.G_K} pertama) = 1 − ${f(1 - P.p, 1)}<sup>${M.G_K}</sup> = ${f(M.P_LE3, 3)}.<br>P(X > 5) = ${f(1 - P.p, 1)}<sup>5</sup> = ${f(M.P_GT5, 3)}: lima kotak pertama semuanya gagal.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_X &= \frac{1}{p} = ${f(M.MU_GE, 0)} \\ \sigma_X &= \frac{\sqrt{1-p}}{p} = \frac{\sqrt{${f(1 - P.p, 1)}}}{${P.p}} = ${f(M.SD_GE, 2)}\end{aligned}`)}</div>
      <p><b>Dalam konteks.</b> “Jika ini diulang berkali-kali, rata-rata dibutuhkan ${f(M.MU_GE, 0)} kotak untuk menemukan hadiah.” Gambar memutar satu pengulangan demi satu: kotak dibuka sampai kotak merah, lalu bola menandai X pengulangan itu.</p>
    `,
    cam: { target: [ST.geom - 0.2, 2.4, 0], az: 0, el: 3, dist: 40 }, lit: 'gbars', look: {}, scene: 'geom',
    fig: "Sampai hadiah pertama",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gal = s => M.countsAt(M.galT(M.clk(s, 'galton')));
const landed = s => gal(s).reduce((a, b) => a + b, 0);
export const PLATES = {
  // runs
  real: { text: `Lima puluh lemparan koin yang adil, dibaca sepanjang tiap baris. Hitam adalah gambar, putih adalah angka.`, facts: () => [['heads', `${M.HEADS_REAL} of ${M.RUNS.n}`], ['switches', `${M.REAL_SW}`], ['sequence', HT(M.REAL).replace(/(.{10})/g, '$1 ')]] },
  longest: { text: `Rangkaian terpanjang pada lemparan nyata: ${M.REAL_RUN.len} angka berturut-turut. Dalam simulasi, ${f(100 * M.P_GE_REAL, 0)}% set dari 50 lemparan koin adil memiliki rangkaian sepanjang ini atau lebih.`, facts: () => [['length', `${M.REAL_RUN.len}`], ['tosses', `${M.REAL_RUN.start + 1} to ${M.REAL_RUN.start + M.REAL_RUN.len}`]] },
  invented: { text: `Lima puluh “lemparan” yang ditulis oleh seseorang. Terlalu sering berganti dan tidak pernah berderet lebih panjang dari ${M.INV_RUN.len} (biru): koin sungguhan tidak serapi itu.`, facts: () => [['heads', `${M.HEADS_INV} of ${M.RUNS.n}`], ['switches', `${M.INV_SW}`], ["runtutan terpanjang", `${M.INV_RUN.len}`]] },
  simruns: { text: `Rangkaian terpanjang dalam masing-masing dari ${M.RUNS.sims.toLocaleString('en-US')} set simulasi yang terdiri atas 50 lemparan adil. Garis menandai urutan nyata (merah) dan urutan karangan (biru).`, facts: () => [["runtutan terpanjang ≥ 5", f(M.P_GE5, 3)], [`rangkaian terpanjang ≤ ${M.INV_RUN.len}`, f(M.P_LE_INV, 4)]] },
  // lln
  path: { text: "Proporsi angka enam setelah setiap lemparan pada percobaan 1. Di awal satu lemparan mengubahnya banyak; kemudian hampir tidak sama sekali.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [['rolls', `${n}`], ['sixes', `${Math.round(M.PROP[0][n - 1] * n)}`], ['proportion', f(M.PROP[0][n - 1], 3)]]; } },
  others: { text: "Tiga rangkaian lemparan lainnya. Masing-masing berkelok dengan caranya sendiri di awal, dan semuanya mendekati 1/6.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [1, 2, 3].map(r => [`run ${r + 1}`, f(M.PROP[r][n - 1], 3)]); } },
  truth: { text: "Peluang munculnya enam, 1/6. Proporsi jangka panjang menetap di sini; rangkaian pendek tidak harus demikian.", facts: () => [['1/6', f(1 / 6, 4)]] },
  faces: { text: "Seberapa sering tiap sisi muncul sejauh ini pada percobaan 1, sebagai proporsi dari lemparan. Keenamnya menuju 1/6.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return M.facesAt(n).map((c, k) => [`face ${k + 1}`, `${c} (${f(c / n, 3)})`]); } },
  // dice
  sevens: { text: "Enam hasil yang jumlahnya 7. Masing-masing dari 36 hasil sama mungkin, sehingga P(jumlah 7) = 6/36.", facts: () => [['outcomes', '6'], ['P(A)', f(M.P7, 4)]] },
  notSeven: { text: "Komplemen: setiap hasil yang jumlahnya bukan 7.", facts: () => [['outcomes', `${36 - M.SEVENS.length}`], ['P(Aᶜ)', f(M.PNOT7, 4)]] },
  roll: { text: "Satu lemparan dua dadu jatuh pada salah satu dari 36 hasil, secara acak. Dalam banyak lemparan, 1/6 di antaranya adalah jumlah tujuh.", facts: s => { const k = M.rollIdx(M.clk(s, 'dice')), [a, b] = M.DROLLS[k]; return [['roll', `${k + 1}`], ['outcome', `(${a}, ${b})`], ["angka tujuh sejauh ini", `${M.sevensUpTo(k)} of ${k + 1}`]]; } },
  // venn
  blood: { text: "Ruang sampel untuk satu donor. Luasnya mewakili peluang 1; anak panah mendarat di mana saja di dalamnya secara acak.", facts: s => { const n = M.dartsN(M.clk(s, 'venn')); return [['darts', `${n}`], ["di A", `${M.hits(n, p => M.inC(p, M.LEFT.A))}`], ["di B", `${M.hits(n, p => M.inC(p, M.LEFT.B))}`]]; } },
  disjoint: { text: "Golongan darah A dan B. Cakram keduanya tidak berbagi luas: seorang donor tidak bisa keduanya, sehingga P(A ∩ B) = 0 dan P(A ∪ B) = P(A) + P(B).", facts: () => [['P(A)', f(M.BLOOD.A)], ['P(B)', f(M.BLOOD.B)], ['P(A ∪ B)', f(M.P_A_OR_B)]] },
  courses: { text: "Ruang sampel untuk satu siswa. Anak panah diberi warna menurut tempat jatuhnya: biru hanya S, hitam hanya B, merah keduanya.", facts: s => { const n = M.dartsN(M.clk(s, 'venn')); return [['darts', `${n}`], ["di keduanya", `${M.hits(n, p => M.inC(p, M.RIGHT.S) && M.inC(p, M.RIGHT.B))}`]]; } },
  events: { text: "AP Statistics (biru) dan AP Biology (abu-abu), luas digambar sesuai skala.", facts: () => [['P(S)', f(M.COURSE.S)], ['P(B)', f(M.COURSE.B)], ['P(S ∪ B)', f(M.P_UNION)]] },
  inter: { text: "Siswa yang mengambil keduanya. P(S) + P(B) menghitung mereka dua kali, sehingga aturan penjumlahan mengurangkan P(S ∩ B) satu kali.", facts: () => [['P(S ∩ B)', f(M.COURSE.SB)], ['P(S) · P(B)', f(M.P_S_TIMES_B, 4)], ['independent?', 'no']] },
  // table
  counts: { text: `Frekuensi pada tabel dua arah: ${M.TOT} pengemudi menurut kelompok usia (sepanjang sumbu) dan menurut apakah mereka mengirim pesan teks (biru) atau tidak (abu-abu).`, facts: () => T.rows.flatMap((r, i) => T.cols.map((c, j) => [`${r}, ${c}`, `${T.n[i][j]}`])) },
  given: { text: "Baris 16–24 sendiri, sebagai proporsi. Dengan syarat pengemudi berusia 16–24, ruang sampelnya hanya 120 orang ini.", facts: () => [['P(texted | 16–24)', f(M.P_T_GIVEN_Y, 3)], ['P(texted)', f(M.P_T, 3)]] },
  givenOther: { text: "Baris lainnya sendiri: dengan syarat pengemudi berusia 25 tahun atau lebih.", facts: () => [['P(texted | 25+)', f(M.P_T_GIVEN_O, 3)]] },
  // tree
  branches: { text: "Setiap cabang membawa peluang; cabang tahap kedua bersyarat pada cabang sebelumnya. Kalikan sepanjang satu jalur.", facts: () => [['P(condition)', `${TS.prev}`], ['P(+ | condition)', `${TS.sens}`], ['P(+ | no condition)', `${TS.fpr}`]] },
  positive: { text: "Dua ujung yang berakhir pada hasil tes positif: positif benar (merah) dan positif palsu (biru).", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [["positif benar", `${c[0]}`], ["positif palsu", `${c[2]}`], ['P(condition | +)', f(M.P_D_POS, 3)]]; } },
  negative: { text: "Dua ujung yang berakhir pada hasil tes negatif.", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [["kondisi, −", `${c[1]}`], ["tanpa kondisi, −", `${c[3]}`]]; } },
  people: { text: "Orang-orang dikirim menuruni pohon satu per satu, setiap cabang dipilih secara acak sesuai peluangnya.", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [['arrived', `${c.reduce((a, b) => a + b, 0)} of ${M.TREE.tokens}`]]; } },
  // rv
  bars: { text: "Distribusi peluang X: satu batang untuk tiap nilai, tingginya adalah peluang. Tinggi semuanya berjumlah 1.", facts: () => D.x.map((x, i) => [`P(X = ${x})`, f(D.p[i])]) },
  cdf: { text: "Peluang kumulatif P(X ≤ x): tangga yang naik sebesar tinggi tiap batang dan berakhir di 1.", facts: () => D.x.map((x, i) => [`P(X ≤ ${x})`, f(M.CUM[i])]) },
  draws: { text: "Rumah tangga yang diambil secara acak: proporsi dengan tiap banyak mobil sejauh ini. Seiring bertambahnya pengambilan, titik-titik menetap pada batang.", facts: s => { const n = M.rvN(M.clk(s, 'rv')); return [['draws', `${n}`], ...M.obsFreq(n).map((v, i) => [`proporsi dengan ${D.x[i]}`, f(v, 3)])]; } },
  balance: { text: "Rata-rata adalah titik keseimbangan: histogram akan seimbang pada baji. Bola adalah rata-rata dari pengambilan sejauh ini.", facts: s => { const n = M.rvN(M.clk(s, 'rv')); return [['μ', f(M.MU_X)], ["rataan hasil pengambilan", f(M.runMean(n), 3)], ['draws', `${n}`]]; } },
  spread: { text: "Satu simpangan baku di kedua sisi rata-rata.", facts: () => [['σ', f(M.SD_X, 3)], ['σ²', f(M.SD_X ** 2, 4)]] },
  // linear
  xdist: { text: "X, angka yang diputar, sebelum perubahan: nilai 1 sampai 4.", facts: () => [['μ', `${M.MU_W}`], ['σ', `${M.SD_W}`]] },
  ydist: { text: "Batang yang sama setelah perubahan. Mengalikan dengan 3 merenggangkannya; mengurangi 7 menggesernya. Tingginya tidak pernah berubah.", facts: s => { const ph = M.linPhase(M.clk(s, 'linear')); return [["rata-rata sekarang", f(M.morph(M.MU_W, ph))], ["SD sekarang", f(M.SD_W * (1 + (W.b - 1) * ph.s))]]; } },
  // sum
  xbars: { text: "X, roda putar.", facts: () => W.x.map((x, i) => [`P(X = ${x})`, f(W.p[i], 1)]) },
  ybars: { text: "Y, dadu adil: tiap sisi 1/6.", facts: () => [['μ', `${M.MU_D}`], ['σ', f(M.SD_D, 3)]] },
  tbars: { text: "Distribusi X + Y, dari semua 24 pasangan (putaran, lemparan): peluang pasangan dengan tiap total, dijumlahkan.", facts: () => [['μ', f(M.MU_T, 1)], ['σ', f(M.SD_T, 3)], ['P(X + Y = 5)', f(M.TSUM.p[M.TSUM.x.indexOf(5)], 4)]] },
  triangle: { text: "Varians dijumlahkan, sehingga simpangan baku adalah sisi-sisi siku-siku dan sisi miring sebuah segitiga siku-siku.", facts: () => [['σ_X', `${M.SD_W}`], ['σ_Y', f(M.SD_D, 3)], ['σ_(X+Y)', f(M.SD_T, 3)]] },
  play: { text: "Satu permainan: putaran, lemparan, dan totalnya, masing-masing ditandai pada distribusinya sendiri.", facts: s => { const [x, y] = M.PAIRS[M.pairIdx(M.clk(s, 'sum'))]; return [['spin', `${x}`], ['roll', `${y}`], ['total', `${x + y}`]]; } },
  // galton
  pins: { text: `${G.n} baris paku. Pada tiap paku, bola bergerak ke kanan dengan peluang ${G.p}, apa pun yang dilakukannya sebelumnya: ${G.n} percobaan independen.`, facts: () => [['n', `${G.n}`], ['p', `${G.p}`]] },
  balls: { text: "Bin tiap bola adalah X, banyaknya belokan ke kanan. Satu bola tidak dapat diprediksi; tumpukannya dapat.", facts: s => { const c = gal(s); return [['landed', `${landed(s)} of ${G.balls}`], ...[4, 5, 6].map(k => [`bin ${k}`, `${c[k]}`])]; } },
  expect: { text: `Banyak yang diharapkan di tiap bin: ${G.balls} × P(X = k). Tumpukan menyebar di sekitar nilai ini.`, facts: () => [4, 5, 6].map(k => [`bin ${k}`, f(G.balls * M.PMF[k], 1)]) },
  pmf: { text: `Distribusi binomial dengan n = ${G.n} dan p = ${G.p}: P(X = k) = C(${G.n}, k)(0.5)¹⁰.`, facts: () => M.PMF.slice(0, 6).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  pmf6: { text: `P(X = ${M.GK}): ${M.PATHS_K} dari ${2 ** G.n} jalur yang sama mungkin melalui paku berakhir di bin ${M.GK}.`, facts: () => [['C(10, 6)', `${M.PATHS_K}`], ['P(X = 6)', f(M.PMF[M.GK], 4)]] },
  musd: { text: "Rata-rata np (merah) dan satu simpangan baku di kedua sisinya.", facts: () => [["μ = np", `${M.MU_B}`], ["σ = √(np(1 − p))", f(M.SD_B, 3)]] },
  // geom
  gbars: { text: `P(X = x) = (1 − p)^(x−1) p dengan p = ${P.p}. Setiap batang adalah ${1 - P.p} kali batang sebelumnya; batang terus berlanjut tanpa akhir, makin kecil.`, facts: () => M.GPMF.slice(0, 5).map((p, k) => [`P(X = ${k + 1})`, f(p, 4)]) },
  gmean: { text: "Rata-rata, 1/p: rata-rata banyaknya kotak sampai hadiah pertama dalam banyak pengulangan.", facts: () => [['μ', f(M.MU_GE, 0)], ['σ', f(M.SD_GE, 3)]] },
  trials: { text: "Satu pengulangan: kotak dibuka satu per satu sampai hadiah pertama. (Pengulangan dengan lebih dari 15 kotak tidak ditampilkan pada gambar.)", facts: s => { const g = M.geomAt(M.clk(s, 'geom')); return [['run', `${g.i + 1}`], ["kotak yang dibuka", `${g.open}`], ['X', g.done ? `${M.GRUNS[g.i]}` : '…']]; } },
};
