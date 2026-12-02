// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

// 3.47 × 10⁻⁵, as HTML; and the same inside tex
const sci = (x, d = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${(m < 0 ? '−' : '') + Math.abs(m).toFixed(d)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, d = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(d)}\\times10^{${e}}`; };
const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const D = M.DECAY, N2O5 = "N<sub>2</sub>O<sub>5</sub>", NO2 = "NO<sub>2</sub>", O2 = "O<sub>2</sub>", NO3 = "NO<sub>3</sub>", CO2 = "CO<sub>2</sub>";
const N2O2 = "N<sub>2</sub>O<sub>2</sub>", H2O2 = "H<sub>2</sub>O<sub>2</sub>", H2O = "H<sub>2</sub>O";
const tA = D.avg[1], A1 = M.A(tA), RAT = M.useRate(D.at), LATER = M.A(D.later);
const TR = M.INIT.trials, R0 = M.RATES0;
const kUnits = M.INIT.k;
const MK = M.MECH_K, MR = M.MECH_RATE, MECH_RATE = MK * MR.no2 ** 2;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Kinetika", sub: "seberapa cepat, dan lewat jalur apa",
    body: `
      <p class="lede">Termodinamika menyatakan apakah suatu reaksi dapat berlangsung. Kinetika menyatakan seberapa cepat reaksi itu berlangsung, dan melalui tahap apa saja.</p>
      <p>Dalam kotak, ${N2O5} molekul (hitam) terurai: 2 ${N2O5} → 4 ${NO2} + ${O2}. Setiap molekul yang terurai meninggalkan dua ${NO2} (biru) dan setengah ${O2} (abu-abu). Grafik mengikuti konsentrasi saat reaksi berlangsung.</p>
      <p>Reaksi paling cepat di awal dan melambat saat ${N2O5} habis. Separuhnya hilang setelah ${D.half} s, dan separuh dari sisanya hilang setelah ${D.half} s lagi.</p>
      <p>Bab ini mengukur laju, mencari <b>hukum laju</b> yang mengaitkan laju dengan konsentrasi, mengikuti konsentrasi seiring waktu, lalu melihat ke dalam: molekul yang bertumbukan, rintangan energi yang harus dilewati, urutan tahap reaksi, dan bagaimana katalis membuka jalur yang lebih cepat.</p>
    `,
    cam: { target: [ST.decay - 0.9, 2.8, 0], az: 10, el: 6, dist: 46 }, lit: 'box', look: {}, scene: 'decay',
    fig: "N₂O₅ terurai",
  },
  {
    kicker: '5.1', title: "Laju reaksi", sub: "perubahan konsentrasi per satuan waktu",
    body: `
      <p class="lede"><b>Laju</b> reaksi adalah seberapa cepat konsentrasi pereaksi turun, atau konsentrasi produk naik, dalam M/s.</p>
      <p>Koefisien menentukan perbandingan laju. Untuk 2 ${N2O5} → 4 ${NO2} + ${O2}, ${NO2} terbentuk dua kali lebih cepat daripada ${N2O5} berkurang, dan ${O2} setengahnya. Bagi masing-masing dengan koefisiennya dan hasilnya sama: itulah <b>laju reaksi</b>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{rate} &= -\frac{1}{2}\frac{\Delta[\mathrm{N_2O_5}]}{\Delta t} \\ &= \frac{1}{4}\frac{\Delta[\mathrm{NO_2}]}{\Delta t} = \frac{\Delta[\mathrm{O_2}]}{\Delta t}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>t</i> (s)</th>${M.DTABLE.map(([t]) => `<td>${t}</td>`).join('')}</tr>
        <tr><th>[${N2O5}] (M)</th>${M.DTABLE.map(([, a]) => `<td>${+a.toPrecision(3)}</td>`).join('')}</tr>
      </table>
      <p><b>Laju rata-rata.</b> Dari 0 sampai ${tA} s, Δ[${N2O5}]/Δ<i>t</i> = (${+A1.toPrecision(3)} − ${D.A0.toFixed(3)}) M / ${tA} s = ${sci(M.AVG)} M/s. Jadi ${N2O5} berkurang dengan laju ${sci(-M.AVG)} M/s, ${NO2} terbentuk dengan laju ${sci(-2 * M.AVG)} M/s, dan ${O2} dengan laju ${sci(-M.AVG / 2)} M/s.</p>
      <p><b>Laju sesaat.</b> Gradien garis singgung merah: pada <i>t</i> = ${D.at} s, ${N2O5} berkurang dengan laju ${sci(RAT)} M/s, lebih kecil daripada rata-rata, karena laju turun saat ${N2O5} habis terpakai.</p>
      <p>Laju bergantung pada konsentrasi pereaksi, suhu, luas permukaan pereaksi padat, dan katalis. Sifat apa pun yang mengikuti konsentrasi (warna melalui absorbansi, tekanan gas, konduktivitas) dapat dipakai untuk mengukurnya.</p>
    `,
    cam: { target: [ST.decay + 2.3, 3.0, 0], az: -5, el: 3, dist: 30 }, lit: 'tangent', look: {}, scene: 'decay',
    fig: "Laju adalah gradien",
  },
  {
    kicker: '5.2', title: "Hukum laju", sub: "ditentukan dari percobaan, dengan laju awal",
    body: `
      <p class="lede"><b>Hukum laju</b> menyatakan laju dalam konsentrasi pereaksi: laju = <i>k</i>[A]<sup><i>m</i></sup>[B]<sup><i>n</i></sup>.</p>
      <p><i>m</i> dan <i>n</i> adalah <b>orde</b> terhadap tiap pereaksi; jumlahnya adalah orde total. <i>k</i> adalah <b>tetapan laju</b>: tetap pada satu suhu, lebih besar pada suhu yang lebih tinggi. Orde harus diukur: untuk reaksi keseluruhan, orde tidak harus sama dengan koefisien.</p>
      <p><b>Metode laju awal.</b> Untuk 2 NO + ${O2} → 2 ${NO2}, laju = −Δ[${O2}]/Δ<i>t</i>, diukur tepat di awal (garis singgung pada <i>t</i> = 0):</p>
      <table class="data">
        <tr><th>percobaan</th><th>[NO]<sub>0</sub> (M)</th><th>[${O2}]<sub>0</sub> (M)</th><th>laju awal (M/s)</th></tr>
        ${TR.map(([a, b], i) => `<tr><td>${i + 1}</td><td>${a.toFixed(3)}</td><td>${b.toFixed(3)}</td><td>${sci(R0[i], 1)}</td></tr>`).join('')}
      </table>
      <p>Percobaan 1 → 2: [NO] menjadi dua kali lipat, [${O2}] tetap, dan laju naik ×${(R0[1] / R0[0]).toFixed(0)} = 2<sup>${M.ORDER_M}</sup>. Jadi reaksi berorde dua terhadap NO. Percobaan 1 → 3: [${O2}] menjadi dua kali lipat dan laju menjadi dua kali lipat: berorde satu terhadap ${O2}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{rate} &= k[\mathrm{NO}]^2[\mathrm{O_2}] \\ k &= \frac{${sciT(R0[0], 1)}}{(0.010)^2(0.010)} \\ &= ${sciT(kUnits, 1)}\ \mathrm{M^{-2}\,s^{-1}}\end{aligned}`)}</div>
      <p>Satuan <i>k</i> membuat laju berada dalam M/s. Satuan itu menunjukkan orde total: M/s untuk orde nol, s<sup>−1</sup> untuk orde satu, M<sup>−1</sup> s<sup>−1</sup> untuk orde dua, M<sup>−2</sup> s<sup>−1</sup> untuk orde tiga. Pada gambar, batang menunjukkan laju tiap percobaan saat ini: semuanya turun saat pereaksi terpakai.</p>
    `,
    cam: { target: [ST.initial + 0.9, 2.8, 0], az: -4, el: 3, dist: 45 }, lit: 'tangents0', look: {}, scene: 'initial',
    fig: "Tiga percobaan, tiga laju awal",
  },
  {
    kicker: '5.3', title: "Konsentrasi terhadap waktu", sub: "hukum laju terintegrasi, waktu paruh, dan uji garis lurus",
    body: `
      <p class="lede">Setiap orde sederhana memberi [A] sebagai fungsi waktu. Salah satu cara memplot data menghasilkan garis lurus, dan itu menunjukkan ordenya.</p>
      <table class="data">
        <tr><th></th><th>nol</th><th>satu</th><th>dua</th></tr>
        <tr><td>laju</td><td><i>k</i></td><td><i>k</i>[A]</td><td><i>k</i>[A]<sup>2</sup></td></tr>
        <tr><td>[A] pada <i>t</i></td><td>[A]<sub>0</sub> − <i>kt</i></td><td>ln[A] = ln[A]<sub>0</sub> − <i>kt</i></td><td>1/[A] = 1/[A]<sub>0</sub> + <i>kt</i></td></tr>
        <tr><td>plot garis lurus</td><td>[A] terhadap <i>t</i></td><td>ln[A] terhadap <i>t</i></td><td>1/[A] terhadap <i>t</i></td></tr>
        <tr><td>gradien</td><td>−<i>k</i></td><td>−<i>k</i></td><td>+<i>k</i></td></tr>
      </table>
      <p>Data ${N2O5} dari 5.1, diplot dengan tiga cara: hanya ln[A] terhadap <i>t</i> yang lurus, sehingga peluruhannya berorde satu, dan gradiennya adalah −<i>k</i> = −${sci(M.kD, 2)} s<sup>−1</sup>.</p>
      <p><b>Waktu paruh.</b> Untuk reaksi orde satu, waktu untuk menjadi setengah sama pada setiap konsentrasi:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t_{1/2} &= \frac{\ln 2}{k} = \frac{0.693}{${sciT(M.kD)}\ \mathrm{s^{-1}}} \\ &= ${D.half}\ \mathrm{s}\end{aligned}`)}</div>
      <p>${D.tmax} s adalah ${D.tmax / D.half} waktu paruh, sehingga ${D.A0.toFixed(3)} M turun menjadi ${D.A0.toFixed(3)}/2<sup>${D.tmax / D.half}</sup> = ${+M.A(D.tmax).toPrecision(3)} M. Peluruhan radioaktif juga berorde satu. Untuk orde nol dan orde dua, waktu paruh berubah saat [A] turun.</p>
      <p><b>Contoh.</b> [${N2O5}] setelah ${D.later} s: ln[A] = ln ${D.A0.toFixed(3)} − (${sci(M.kD)})(${D.later}) = ${f(Math.log(LATER), 3)}, sehingga [A] = ${LATER.toFixed(4)} M.</p>
    `,
    cam: { target: [ST.plots, 2.6, 0], az: -3, el: 3, dist: 58 }, lit: 'lnplot', look: {}, scene: 'plots',
    fig: "Grafik mana yang lurus?",
  },
  {
    kicker: '5.4', title: "Reaksi elementer", sub: "satu tumbukan, satu hukum laju yang dapat kamu tuliskan",
    body: `
      <p class="lede">Sebuah <b>reaksi elementer</b> adalah satu peristiwa molekuler: satu molekul terurai, atau dua molekul bertumbukan. Hukum lajunya mengikuti persamaan reaksinya.</p>
      <p>Dua molekul hanya dapat bereaksi jika bertemu, dan jumlah pertemuan A–B per detik sebanding dengan [A] × [B]. Pada gambar, setiap pasangan A–B digambarkan sebagai garis, merah saat keduanya berdekatan: jika A digandakan, jumlah pasangan menjadi dua kali lipat dari ${M.PAIRS.left[0] * M.PAIRS.left[1]} menjadi ${M.PAIRS.right[0] * M.PAIRS.right[1]}, dan pertemuan pun demikian, rata-rata.</p>
      <table class="data">
        <tr><th>tahap elementer</th><th>molekularitas</th><th>hukum laju</th></tr>
        <tr><td>A → produk</td><td>unimolekuler</td><td><i>k</i>[A]</td></tr>
        <tr><td>A + B → produk</td><td>bimolekuler</td><td><i>k</i>[A][B]</td></tr>
        <tr><td>2 A → produk</td><td>bimolekuler</td><td><i>k</i>[A]<sup>2</sup></td></tr>
        <tr><td>A + B + C → produk</td><td>termolekuler</td><td><i>k</i>[A][B][C]</td></tr>
      </table>
      <p>Hanya untuk tahap elementer, pangkatnya sama dengan koefisien. Tiga partikel bertemu sekaligus jarang terjadi, sehingga tahap termolekuler jarang; empat partikel tidak pernah ditemukan.</p>
      <p>Tahap unimolekuler tidak membutuhkan pasangan: setiap molekul memiliki peluang yang sama untuk berubah tiap detik, sehingga jumlah yang berubah sebanding dengan jumlah yang ada. Itulah sebabnya kotak ${N2O5} pada 5.1 meluruh secara orde pertama.</p>
    `,
    cam: { target: [ST.pairs, 2.6, 0], az: 6, el: 10, dist: 36 }, lit: 'pairsR', look: {}, scene: 'pairs',
    fig: "Setiap pasangan A–B bisa bertumbukan",
  },
  {
    kicker: '5.5', title: "Model tumbukan", sub: "cukup keras, dan arahnya tepat",
    body: `
      <p class="lede">Tumbukan menghasilkan produk hanya jika molekul bertemu dengan <b>orientasi</b> yang tepat dan dengan energi sekurang-kurangnya <b>energi aktivasi</b>, <i>E</i><sub>a</sub>, di antara keduanya.</p>
      <p>Pada NO + O<sub>3</sub> → ${NO2} + ${O2}, atom N dari NO harus mengenai atom O di ujung ozon. Gambar mencoba tiga kali: ujung O lebih dulu, memantul; ujung N lebih dulu tetapi lambat, memantul; ujung N lebih dulu dan cepat, sebuah atom O berpindah. Sebagian besar tumbukan dalam gas gagal.</p>
      <p><b>Energi tersebar.</b> Pada suhu berapa pun, molekul memiliki rentang energi kinetik, yaitu <b>distribusi Maxwell–Boltzmann</b> (di bawah). Hanya ekor pada atau di atas <i>E</i><sub>a</sub> (merah) yang dapat bereaksi.</p>
      <table class="data">
        <tr><th><i>T</i></th><td>${M.MB.T1} K</td><td>${M.MB.T2} K</td></tr>
        <tr><th>fraksi dengan <i>E</i> ≥ ${M.MB.Ea} kJ/mol</th><td>${M.FRAC.T1.toFixed(3)}</td><td>${M.FRAC.T2.toFixed(3)}</td></tr>
      </table>
      <p>Pemanasan membuat kurva lebih landai dan bergeser ke kanan; luas di bawahnya tetap 1. Kenaikan ${M.MB.T2 - M.MB.T1} K menghasilkan ${(M.FRAC.T2 / M.FRAC.T1).toFixed(1)} kali lebih banyak molekul yang melewati penghalang di sini: perubahan suhu yang kecil dapat mengubah laju secara besar. Tumbukan juga menjadi lebih sering, tetapi pengaruh itu jauh lebih kecil.</p>
    `,
    cam: { target: [ST.collide, -1.2, 0], az: 0, el: 4, dist: 46 }, lit: 'tail', look: {}, scene: 'collide',
    fig: "Orientasi, dan ekor energi",
  },
  {
    kicker: '5.6', title: "Profil energi reaksi", sub: "naik melewati penghalang, turun ke produk",
    body: `
      <p class="lede"><b>Profil energi</b> memplot energi molekul-molekul yang bereaksi saat berubah dari pereaksi menjadi produk.</p>
      <p>Di puncak terdapat <b>keadaan transisi</b> (atau kompleks teraktivasi, ‡): ikatan setengah putus, setengah terbentuk. Keadaan ini berlangsung tidak lebih lama dari satu getaran dan tidak dapat diisolasi.</p>
      <p>Pendakian dari pereaksi ke puncak adalah <i>E</i><sub>a</sub> = ${M.PROF.Ea} kJ/mol. Penurunan dari pereaksi ke produk adalah Δ<i>H</i> = ${f(M.PROF.dH, 0)} kJ/mol: reaksinya eksotermik. Reaksi balik harus mendaki ${M.PROF.Ea} − (${f(M.PROF.dH, 0)}) = ${M.EaRev} kJ/mol.</p>
      <p>Kebanyakan pasangan mendaki sebagian lalu jatuh kembali, seperti bola yang tiga kali jatuh sebelum berhasil melewati puncak. Pemanasan memberi lebih banyak pasangan energi untuk mencapai puncak, sehingga <i>k</i> naik. <b>Persamaan Arrhenius</b> menyatakan caranya:</p>
      <div class="eq">${tex(String.raw`k = A\,e^{-E_a/RT}`)}</div>
      <p><i>A</i> menghitung tumbukan dengan orientasi yang tepat; eksponensialnya adalah fraksi yang berenergi cukup. Makin besar <i>E</i><sub>a</sub>, makin kecil <i>k</i>, dan makin kuat <i>k</i> bergantung pada suhu. Grafik ln <i>k</i> terhadap 1/<i>T</i> berupa garis lurus dengan gradien −<i>E</i><sub>a</sub>/<i>R</i>.</p>
    `,
    cam: { target: [ST.profile, 1.0, 0], az: -4, el: 3, dist: 35 }, lit: 'ea', look: {}, scene: 'profile',
    fig: "Melewati penghalang",
  },
  {
    kicker: '5.7', title: "Mekanisme reaksi", sub: "tahap-tahap yang sebenarnya dilalui reaksi",
    body: `
      <p class="lede">Kebanyakan reaksi berlangsung dalam beberapa tahap elementer. Urutannya disebut <b>mekanisme</b>; tahap-tahapnya harus berjumlah menjadi persamaan reaksi keseluruhan.</p>
      <p>Di bawah sekitar 500 K, NO<sub>2</sub> + CO → NO + ${CO2} berlangsung dalam dua tahap, yang diperagakan pada gambar:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mathrm{NO_2 + NO_2} &\to \mathrm{NO_3 + NO} \\ \mathrm{NO_3 + CO} &\to \mathrm{NO_2 + CO_2} \\ \hline \mathrm{NO_2 + CO} &\to \mathrm{NO + CO_2}\end{aligned}`)}</div>
      <p>Jumlahkan kedua tahap dan coret yang ada di kedua ruas: ${NO3}, dan satu ${NO2}.</p>
      <p>${NO3} adalah <b>zat antara</b>: dibentuk pada satu tahap dan dipakai habis pada tahap berikutnya (merah pada gambar). Zat ini tidak pernah muncul dalam persamaan reaksi keseluruhan.</p>
      <p><b>Katalis</b> adalah kebalikannya: dipakai pada tahap awal dan dibentuk kembali pada tahap berikutnya. Katalis juga tidak ada dalam persamaan keseluruhan, tetapi sudah ada sejak awal.</p>
      <p>Mekanisme adalah hipotesis. Mekanisme harus berjumlah menjadi persamaan yang benar dan sesuai dengan hukum laju hasil pengukuran (5.8); ditemukannya zat antara mendukungnya. Kesesuaian membuat mekanisme masuk akal, tetapi tidak pernah terbukti.</p>
    `,
    cam: { target: [ST.mech, 1.3, 0], az: 0, el: 4, dist: 38 }, lit: 'intermediate', look: {}, scene: 'mech',
    fig: "NO₂ + CO, tahap demi tahap",
  },
  {
    kicker: '5.8', title: "Mekanisme dan hukum laju", sub: "tahap lambat menentukan lajunya",
    body: `
      <p class="lede">Reaksi tidak dapat berlangsung lebih cepat daripada tahap paling lambatnya: <b>tahap penentu laju</b>. Jika tahap itu adalah tahap pertama, hukum lajunya sama dengan hukum laju tahap lambat tersebut.</p>
      <p>Untuk NO<sub>2</sub> + CO, tahap 1 lambat dan elementer, sehingga hukum laju dibaca dari tahap itu:</p>
      <div class="eq">${tex(String.raw`\text{rate} = k_1[\mathrm{NO_2}]^2`)}</div>
      <p>CO tidak muncul: CO hanya ikut dalam tahap 2 yang cepat, yang memakai ${NO3} secepat tahap 1 dapat membuatnya. Reaksi ini berorde dua terhadap ${NO2} dan berorde nol terhadap CO, sesuai hasil percobaan. Dari persamaan keseluruhan, kamu mungkin menebak <i>k</i>[${NO2}][CO], yang salah.</p>
      <p><b>Contoh.</b> Dengan <i>k</i><sub>1</sub> = ${MK} M<sup>−1</sup> s<sup>−1</sup> dan [${NO2}] = ${MR.no2.toFixed(2)} M, laju = ${MK} × ${MR.no2.toFixed(2)}<sup>2</sup> = ${MECH_RATE.toFixed(3)} M/s, baik [CO] sebesar ${MR.co.toFixed(2)} M maupun dua kalinya. Menggandakan [${NO2}] membuatnya ${(4 * MECH_RATE).toFixed(3)} M/s.</p>
      <p>Hukum laju yang memuat zat antara belum selesai: zat antara tidak dapat diatur di laboratorium. Untuk kasus tahap lambat yang datang kemudian dan memakai zat antara, lihat 5.9.</p>
    `,
    cam: { target: [ST.mech, 0.8, 0], az: 0, el: 4, dist: 41 }, lit: 'step1', look: {}, scene: 'mech',
    fig: "Tahap 1 adalah penghambatnya",
  },
  {
    kicker: '5.9', title: "Pendekatan pra-kesetimbangan", sub: "kesetimbangan cepat sebelum tahap lambat",
    body: `
      <p class="lede">Jika tahap cepat yang dapat balik datang sebelum tahap lambat, tahap pertama mencapai kesetimbangan, dan kesetimbangan itu menentukan konsentrasi zat antara.</p>
      <p>Mekanisme untuk 2 NO + ${O2} → 2 ${NO2}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\text{1 (fast):}\ \ \mathrm{NO + NO} \rightleftharpoons \mathrm{N_2O_2} \\ &\text{2 (slow):}\ \ \mathrm{N_2O_2 + O_2} \to \mathrm{2\,NO_2}\end{aligned}`)}</div>
      <p>Tahap lambat memberikan laju = <i>k</i><sub>2</sub>[${N2O2}][${O2}], tetapi ${N2O2} adalah zat antara. Tahap 1 bolak-balik berkali-kali untuk setiap satu lintasan melewati tahap 2 (bola), sehingga laju maju dan laju balik sama:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}k_1[\mathrm{NO}]^2 &= k_{-1}[\mathrm{N_2O_2}] \\ [\mathrm{N_2O_2}] &= K_1[\mathrm{NO}]^2,\ \ K_1 = k_1/k_{-1} \\ \text{rate} &= k_2K_1[\mathrm{NO}]^2[\mathrm{O_2}]\end{aligned}`)}</div>
      <p>Itulah hukum laju yang diukur pada 5.2, dengan <i>k</i> = <i>k</i><sub>2</sub><i>K</i><sub>1</sub>. Dengan <i>K</i><sub>1</sub> = ${M.PRE.K1} M<sup>−1</sup> dan <i>k</i><sub>2</sub> = ${M.PRE.k2} M<sup>−1</sup> s<sup>−1</sup>, <i>k</i> = ${sci(M.PRE_KOBS, 1)} M<sup>−2</sup> s<sup>−1</sup>.</p>
      <p>Satu tahap termolekuler, 2 NO + ${O2} → 2 ${NO2}, akan memberikan hukum laju yang sama. Hukum laju saja tidak dapat menentukan di antara keduanya.</p>
    `,
    cam: { target: [ST.pre, 0.5, 0], az: -4, el: 3, dist: 35 }, lit: 'preBall', look: {}, scene: 'pre',
    fig: "Bolak-balik, lalu lanjut",
  },
  {
    kicker: '5.10', title: "Profil energi bertahap banyak", sub: "satu puncak tiap tahap, satu lembah tiap zat antara",
    body: `
      <p class="lede">Profil energi suatu mekanisme memiliki satu penghalang untuk setiap tahap elementer, dan satu lembah untuk setiap zat antara.</p>
      <p>Untuk NO<sub>2</sub> + CO: bukit pertama adalah tahap 1, puncaknya keadaan transisi pertama. Lembahnya adalah ${NO3} + NO + CO, tahap antara. Bukit kedua adalah tahap 2.</p>
      <p><i>E</i><sub>a</sub> setiap tahap diukur dari lembah tepat sebelumnya. Milik tahap 1 lebih besar, sehingga tahap 1 lebih lambat: <b>tahap penentu laju memiliki energi aktivasi terbesar</b>.</p>
      <p>Δ<i>H</i> keseluruhan adalah produk dikurangi pereaksi, apa pun jalurnya. Dari entalpi pembentukan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H &= (${M.HF.NO} + (${M.HF.CO2})) \\ &\quad - (${M.HF.NO2} + (${M.HF.CO})) \\ &= ${M.MULTI_DH.toFixed(1)}\ \text{kJ/mol}\end{aligned}`)}</div>
      <p>Membaca profil: hitung bukitnya untuk mengetahui jumlah tahap; lembah di antaranya adalah zat antara; penghalang tertinggi menandai tahap lambat; tingkat energi di kedua ujung menentukan tanda Δ<i>H</i>.</p>`,
    cam: { target: [ST.multi, -0.6, 0], az: -4, el: 3, dist: 35 }, lit: 'ea1', look: {}, scene: 'multi',
    fig: "Dua tahap, dua penghalang",
  },
  {
    kicker: '5.11', title: "Katalisis", sub: "jalur baru dengan penghalang lebih rendah",
    body: `
      <p class="lede"><b>Katalis</b> mempercepat reaksi dengan memberinya mekanisme baru yang berenergi aktivasi lebih rendah. Katalis dipakai pada satu tahap dan dibentuk kembali pada tahap berikutnya, sehingga tidak habis terpakai.</p>
      <p>Hidrogen peroksida terurai dengan lambat, 2 ${H2O2} → 2 ${H2O} + ${O2}. Ion iodida mempercepatnya:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\text{1 (slow):}\ \ \mathrm{H_2O_2 + I^-} \to \mathrm{H_2O + IO^-} \\ &\text{2 (fast):}\ \ \mathrm{H_2O_2 + IO^-} \to \mathrm{H_2O + O_2 + I^-}\end{aligned}`)}</div>
      <p>I<sup>−</sup> masuk dan keluar kembali; IO<sup>−</sup> adalah zat antara. Hukum laju, dari tahap lambat, adalah <i>k</i>[${H2O2}][I<sup>−</sup>]: katalis dapat muncul dalam hukum laju, meskipun tidak dalam persamaan keseluruhan.</p>
      <p><i>E</i><sub>a</sub> turun dari sekitar ${M.CAT.Ea} menjadi sekitar ${M.CAT.EaCat} kJ/mol. Pada ${M.CAT.T} K, tanpa perubahan lain, <i>e</i><sup>Δ<i>E</i><sub>a</sub>/<i>RT</i></sup> membuat <i>k</i> sekitar ${sci(M.SPEEDUP, 0)} kali lebih besar. Tingkat awal dan akhir tidak bergeser, sehingga Δ<i>H</i> (${M.CAT.dH} kJ) tidak berubah, begitu pula kesetimbangan yang dicapai reaksi. Reaksi maju dan reaksi balik dipercepat sama besar.</p>
      <p><b>Jenis-jenis katalisis.</b> Pada katalisis <b>asam–basa</b>, sebuah pereaksi menerima atau melepas proton, sehingga bereaksi lebih cepat. Pada katalisis <b>permukaan</b> (misalnya logam), pereaksi terikat pada permukaan, yang membentuk zat antara baru atau mempertemukan pereaksi dengan orientasi yang tepat. <b>Enzim</b> mengikat pereaksi pada sisi aktif dan bekerja dengan cara yang sama.</p>
    `,
    cam: { target: [ST.cat, -1.1, 0], az: -4, el: 3, dist: 35 }, lit: 'catpath', look: {}, scene: 'cat',
    fig: "Jalur yang lebih rendah",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const decay = s => M.decayT(M.clk(s, 'decay'));
export const PLATES = {
  box: { text: `Setiap bola hitam adalah satu molekul ${N2O5}. Setiap molekul yang terurai menghasilkan dua ${NO2} (biru) dan, untuk setiap dua, satu ${O2} (abu-abu). Setiap molekul memiliki peluang yang sama untuk terurai tiap detik, sehingga jumlah yang terurai sebanding dengan jumlah yang tersisa: orde pertama.`,
    facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], [`${N2O5} left`, `${(100 * M.A(t) / D.A0).toFixed(1)}%`], ['half-life', `${D.half} s`]]; } },
  reactant: { text: `[${N2O5}] terhadap waktu: turun separuhnya setiap ${D.half} s, makin lama makin lambat.`, facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], [`[${N2O5}]`, `${M.A(t).toFixed(4)} M`]]; } },
  products: { text: `[${NO2}] (biru) naik dua kali lebih cepat daripada penurunan [${N2O5}]; [${O2}] (abu-abu) setengah kali secepat itu. Bersama-sama, ketiganya menunjukkan perbandingan 4 : 1 pada persamaan reaksi.`, facts: s => { const t = decay(s); return [[`[${NO2}]`, `${M.NO2(t).toFixed(4)} M`], [`[${O2}]`, `${M.O2(t).toFixed(4)} M`]]; } },
  tangent: { text: `Garis singgung pada [${N2O5}] saat ini. Gradiennya, bilangan negatif, adalah Δ[${N2O5}]/Δt saat ini: laju sesaat pemakaian ${N2O5}.`,
    facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], ['slope', `${sci(-M.useRate(t))} M/s`], [`laju pembentukan ${NO2}`, `${sci(2 * M.useRate(t))} M/s`], ["laju reaksi", `${sci(M.useRate(t) / 2)} M/s`]]; } },
  trials: { text: `[${O2}] pada tiga campuran NO dan ${O2}. Percobaan 2 dimulai dengan NO dua kali lipat percobaan 1; percobaan 3 dengan ${O2} dua kali lipat.`, facts: s => { const t = M.initT(M.clk(s, 'initial')); return TR.map((_, i) => [`percobaan ${i + 1}, [${O2}]`, `${M.o2At(i, t).toFixed(4)} M`]); } },
  tangents0: { text: "Garis-garis singgung pada t = 0. Gradiennya adalah negatif dari laju awal, yang diukur sebelum konsentrasi berubah: jadi konsentrasi awal tiap percobaan diketahui dengan tepat.", facts: () => R0.map((r, i) => [`trial ${i + 1}`, `${sci(r, 1)} M/s`]) },
  bars: { text: `Laju tiap percobaan, k[NO]²[${O2}], selama reaksi berlangsung; garis menandai laju awalnya. Semua laju turun seiring pereaksi terpakai, itulah sebabnya laju awal yang dibandingkan.`,
    facts: s => { const t = M.initT(M.clk(s, 'initial')); return TR.map(([no0, o20], i) => { const o = M.o2At(i, t), no = no0 - 2 * (o20 - o); return [`trial ${i + 1}`, `${sci(M.INIT.k * no * no * o, 1)} M/s`]; }); } },
  aplot: { text: `[A] terhadap t: melengkung. Setiap ${D.half} s nilainya separuh, ciri peluruhan orde pertama.`, facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['t', `${t.toFixed(0)} s`], ['[A]', `${M.A(t).toFixed(4)} M`]]; } },
  lnplot: { text: "ln[A] terhadap t: garis lurus, jadi reaksi berorde pertama. Gradiennya −k.", facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['ln[A]', f(Math.log(M.A(t)), 3)], ['slope', `−${sci(M.kD)} s⁻¹`]]; } },
  invplot: { text: "1/[A] terhadap t: melengkung ke atas. Reaksi orde kedua akan menghasilkan garis lurus di sini.", facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['1/[A]', `${(1 / M.A(t)).toFixed(1)} M⁻¹`]]; } },
  pairsL: { text: `${M.PAIRS.left[0]} A dan ${M.PAIRS.left[1]} B: ${M.PAIRS.left[0] * M.PAIRS.left[1]} pasangan A–B. Garis menjadi merah selama pasangannya cukup dekat untuk bertumbukan.`, facts: () => [['pairs', `${M.PAIRS.left[0] * M.PAIRS.left[1]}`]] },
  pairsR: { text: `A dua kali lipat: ${M.PAIRS.right[0] * M.PAIRS.right[1]} pasangan, jadi rata-rata tumbukan dua kali lipat. Laju = k[A][B].`, facts: () => [['pairs', `${M.PAIRS.right[0] * M.PAIRS.right[1]}`], ["rasio terhadap kotak kiri", `${(M.PAIRS.right[0] * M.PAIRS.right[1]) / (M.PAIRS.left[0] * M.PAIRS.left[1])}`]] },
  o3: { text: "Ozon, bengkok. Atom oksigen di ujungnya terikat lemah: NO dapat mengambil satu, jika menumbuk dengan ujung N dan cukup keras.", facts: () => [['reaction', "NO + O₃ → NO₂ + O₂"]] },
  no: { text: "Nitrogen monoksida. Panah menunjukkan kecepatannya: pendek berarti lambat. Hanya percobaan ketiga yang memiliki orientasi dan energi yang cukup.", facts: s => [["percobaan ini", { wrong: "orientasi salah", slow: "energi terlalu kecil", good: 'reacts' }[M.collTry(M.clk(s, 'collide')).kind]]] },
  mbcurve: { text: "Banyak molekul untuk setiap energi kinetik. Kurva samar adalah 300 K (lebih tinggi) dan 400 K (lebih landai, lebih ke kanan); kurva gelap bergerak di antaranya. Luas di bawah masing-masing kurva adalah 1.", facts: s => { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return [['T', `${T.toFixed(0)} K`], ["energi paling mungkin", `${(M.RT(T) / 2).toFixed(2)} kJ/mol`]]; } },
  tail: { text: "Molekul dengan energi paling sedikit Eₐ. Kenaikan suhu yang kecil membuat ekor ini jauh lebih besar.", facts: s => { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return [['T', `${T.toFixed(0)} K`], ["fraksi ≥ Eₐ", M.above(M.MB.Ea, T).toFixed(3)]]; } },
  eaLine: { text: "Energi aktivasi: energi paling kecil yang diperlukan tumbukan agar bereaksi. Nilainya tidak berubah terhadap suhu.", facts: () => [['Eₐ', `${M.MB.Ea} kJ/mol`]] },
  curve: { text: "Energi pasangan yang bereaksi sepanjang reaksi. Puncaknya adalah keadaan transisi.", facts: () => [['Eₐ', `${M.PROF.Ea} kJ/mol`], ['ΔH', `${M.PROF.dH} kJ/mol`]] },
  ea: { text: "Energi aktivasi: dari tingkat energi pereaksi ke keadaan transisi. Makin besar, makin lambat reaksinya.", facts: () => [["Eₐ (maju)", `${M.PROF.Ea} kJ/mol`], ["Eₐ (balik)", `${M.EaRev} kJ/mol`]] },
  dh: { text: "ΔH: tingkat energi produk dikurangi pereaksi. Negatif: eksotermik. Tidak berpengaruh pada laju.", facts: () => [['ΔH', `${M.PROF.dH} kJ/mol`]] },
  ball: { text: "Satu pasangan yang bereaksi. Kebanyakan naik sebagian lalu jatuh kembali; yang berenergi cukup melewati puncak.", facts: () => [["membutuhkan paling sedikit", `${M.PROF.Ea} kJ/mol`]] },
  nitro: { text: `Dua molekul ${NO2}. Pada tahap 1, satu O berpindah dari satu ke yang lain: ${NO3} + NO.`, facts: () => [["tahap 1", "NO₂ + NO₂ → NO₃ + NO"]] },
  co: { text: `CO menunggu selama tahap 1. Pada tahap 2, CO mengambil satu O dari ${NO3}, menjadi ${CO2} dan meninggalkan ${NO2}.`, facts: () => [["tahap 2", "NO₃ + CO → NO₂ + CO₂"]] },
  intermediate: { text: `${NO3}, zat antara: dibentuk pada tahap 1, habis dipakai pada tahap 2, tidak ada dalam persamaan reaksi keseluruhan.`, facts: s => [['now', M.mechStep(M.mechT(M.clk(s, 'mech'))) === 1 ? "tahap 1" : M.mechStep(M.mechT(M.clk(s, 'mech'))) === 3 ? 'done' : "NO₃ ada"]] },
  step1: { text: "Tahap lambat. Hukum lajunya, k₁[NO₂]², adalah hukum laju seluruh reaksi.", facts: () => [["hukum laju", 'k₁[NO₂]²'], ["orde terhadap CO", '0']] },
  step2: { text: "Tahap cepat: memakai NO₃ begitu dibentuk pada tahap 1, sehingga tidak berpengaruh pada laju.", facts: () => [["hukum laju tahap ini", 'k₂[NO₃][CO]']] },
  preCurve: { text: "Rintangan pertama yang rendah (tahap cepat dan reversibel), lembah yang dangkal (N₂O₂ + O₂), rintangan kedua yang tinggi (tahap lambat).", facts: () => [['K₁', `${M.PRE.K1} M⁻¹`], ['k₂', `${M.PRE.k2} M⁻¹ s⁻¹`]] },
  preBall: { text: "Sistem melewati rintangan pertama bolak-balik berkali-kali sebelum melewati rintangan kedua satu kali: tahap 1 tetap berada dalam kesetimbangan.", facts: s => { const t = M.preT(M.clk(s, 'pre')), [a, b] = M.crossings(M.PRE_WAY, 1.7, t); return [["tahap 1, maju", `${a}`], ["tahap 1, balik", `${b}`], ["tahap 2", `${M.crossings(M.PRE_WAY, 4.6, t)[0]}`]]; } },
  multiCurve: { text: "Dua puncak: dua tahap elementer. Lembah di antaranya adalah tahap antara, NO₃ + NO + CO.", facts: () => [['steps', '2'], ['ΔH', `${M.MULTI_DH.toFixed(1)} kJ/mol`]] },
  ea1: { text: "Energi aktivasi tahap 1, dari pereaksi: yang lebih besar, jadi tahap 1 adalah penentu laju.", facts: () => [["hukum laju", 'k[NO₂]²']] },
  ea2: { text: "Energi aktivasi tahap 2, diukur dari lembah zat antara: lebih kecil, jadi tahap 2 cepat.", facts: () => [["tahap 2", "NO₃ + CO → NO₂ + CO₂"]] },
  multiDH: { text: "ΔH keseluruhan, dari entalpi pembentukan. Nilainya sama lewat lintasan mana pun.", facts: () => [['ΔH', `${M.MULTI_DH.toFixed(1)} kJ/mol`]] },
  multiBall: { text: "Sistem melewati kedua rintangan secara berurutan, masing-masing satu kali.", facts: () => [] },
  uncat: { text: "Lintasan tanpa katalis: satu rintangan tinggi. Bola hitam mencoba, lalu jatuh kembali.", facts: () => [['Eₐ', `sekitar ${M.CAT.Ea} kJ/mol`]] },
  catpath: { text: "Dengan I⁻: dua rintangan yang lebih rendah, satu untuk tiap tahap mekanisme baru. Bola merah berhasil melewatinya.", facts: () => [["Eₐ (tahap lambat)", `sekitar ${M.CAT.EaCat} kJ/mol`], ["k lebih besar sebanyak", `about ${sci(M.SPEEDUP, 0)}`]] },
  eaCat: { text: "Rintangan dengan dan tanpa katalis. Katalis menurunkan Eₐ; tingkat energi awal dan akhir tetap.", facts: () => [['without', `${M.CAT.Ea} kJ/mol`], ["dengan I⁻", `${M.CAT.EaCat} kJ/mol`]] },
  catDH: { text: "ΔH ditentukan oleh tingkat energi awal dan akhir: katalis tidak mengubahnya.", facts: () => [['ΔH', `${M.CAT.dH} kJ`]] },
};
