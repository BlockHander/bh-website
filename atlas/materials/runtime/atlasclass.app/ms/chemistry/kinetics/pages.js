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
    kicker: "Bab 5", title: "Kinetik", sub: "seberapa cepat, dan melalui laluan apa",
    body: `
      <p class="lede">Termodinamik menentukan sama ada sesuatu tindak balas boleh berlaku. Kinetik menentukan seberapa pantas ia berlaku, dan melalui langkah apa.</p>
      <p>Dalam kotak, ${N2O5} molekul (hitam) terurai: 2 ${N2O5} → 4 ${NO2} + ${O2}. Setiap satu yang terurai meninggalkan dua ${NO2} (biru) dan setengah ${O2} (kelabu). Graf mengikuti kepekatan semasa ia berlaku.</p>
      <p>Tindak balas paling pantas pada permulaan dan menjadi perlahan apabila ${N2O5} semakin habis. Separuh daripadanya telah habis selepas ${D.half} s, dan separuh daripada bakinya selepas ${D.half} s lagi.</p>
      <p>Bab ini mengukur kadar, mencari <b>hukum kadar</b> yang mengaitkan kadar dengan kepekatan, mengikuti kepekatan melalui masa, kemudian melihat ke dalam: molekul berlanggar, halangan tenaga yang mesti dilepasi, urutan langkah yang dilalui tindak balas, dan bagaimana mangkin membuka lintasan yang lebih pantas.</p>
    `,
    cam: { target: [ST.decay - 0.9, 2.8, 0], az: 10, el: 6, dist: 46 }, lit: 'box', look: {}, scene: 'decay',
    fig: "N₂O₅ terurai",
  },
  {
    kicker: '5.1', title: "Kadar tindak balas", sub: "perubahan kepekatan per unit masa",
    body: `
      <p class="lede"><b>Kadar</b> tindak balas ialah seberapa pantas kepekatan bahan tindak balas berkurang, atau hasil bertambah, dalam M/s.</p>
      <p>Pekali menentukan perbandingan kadar. Bagi 2 ${N2O5} → 4 ${NO2} + ${O2}, ${NO2} terbentuk dua kali lebih pantas daripada ${N2O5} digunakan, dan ${O2} separuh sepantas itu. Bahagikan setiap satu dengan pekalinya dan semuanya sama: itulah <b>kadar tindak balas</b>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{rate} &= -\frac{1}{2}\frac{\Delta[\mathrm{N_2O_5}]}{\Delta t} \\ &= \frac{1}{4}\frac{\Delta[\mathrm{NO_2}]}{\Delta t} = \frac{\Delta[\mathrm{O_2}]}{\Delta t}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>t</i> (s)</th>${M.DTABLE.map(([t]) => `<td>${t}</td>`).join('')}</tr>
        <tr><th>[${N2O5}] (M)</th>${M.DTABLE.map(([, a]) => `<td>${+a.toPrecision(3)}</td>`).join('')}</tr>
      </table>
      <p><b>Kadar purata.</b> Dari 0 hingga ${tA} s, Δ[${N2O5}]/Δ<i>t</i> = (${+A1.toPrecision(3)} − ${D.A0.toFixed(3)}) M / ${tA} s = ${sci(M.AVG)} M/s. Jadi ${N2O5} digunakan pada ${sci(-M.AVG)} M/s, ${NO2} terbentuk pada ${sci(-2 * M.AVG)} M/s dan ${O2} pada ${sci(-M.AVG / 2)} M/s.</p>
      <p><b>Kadar seketika.</b> Kecerunan tangen merah: pada <i>t</i> = ${D.at} s, ${N2O5} digunakan pada ${sci(RAT)} M/s, kurang daripada purata, kerana kadar berkurang apabila ${N2O5} semakin habis.</p>
      <p>Kadar bergantung pada kepekatan bahan tindak balas, suhu, luas permukaan bahan tindak balas pepejal, dan mangkin. Sebarang sifat yang mengikuti kepekatan (warna melalui serapan, tekanan gas, kekonduksian) boleh digunakan untuk mengukurnya.</p>
    `,
    cam: { target: [ST.decay + 2.3, 3.0, 0], az: -5, el: 3, dist: 30 }, lit: 'tangent', look: {}, scene: 'decay',
    fig: "Kadar ialah kecerunan",
  },
  {
    kicker: '5.2', title: "Hukum kadar", sub: "diperoleh daripada eksperimen, melalui kadar awal",
    body: `
      <p class="lede"><b>Hukum kadar</b> memberikan kadar dalam sebutan kepekatan bahan tindak balas: kadar = <i>k</i>[A]<sup><i>m</i></sup>[B]<sup><i>n</i></sup>.</p>
      <p><i>m</i> dan <i>n</i> ialah <b>peringkat</b> bagi setiap bahan tindak balas; hasil tambahnya ialah peringkat keseluruhan. <i>k</i> ialah <b>pemalar kadar</b>: tetap pada satu suhu, lebih besar pada suhu yang lebih tinggi. Peringkat mesti diukur: bagi tindak balas keseluruhan, ia tidak semestinya sepadan dengan pekali.</p>
      <p><b>Kaedah kadar awal.</b> Bagi 2 NO + ${O2} → 2 ${NO2}, kadar = −Δ[${O2}]/Δ<i>t</i>, diukur pada permulaan (tangen pada <i>t</i> = 0):</p>
      <table class="data">
        <tr><th>percubaan</th><th>[NO]<sub>0</sub> (M)</th><th>[${O2}]<sub>0</sub> (M)</th><th>kadar awal (M/s)</th></tr>
        ${TR.map(([a, b], i) => `<tr><td>${i + 1}</td><td>${a.toFixed(3)}</td><td>${b.toFixed(3)}</td><td>${sci(R0[i], 1)}</td></tr>`).join('')}
      </table>
      <p>Percubaan 1 → 2: [NO] menjadi dua kali ganda, [${O2}] kekal, dan kadar naik ×${(R0[1] / R0[0]).toFixed(0)} = 2<sup>${M.ORDER_M}</sup>. Jadi tindak balas ialah peringkat kedua terhadap NO. Percubaan 1 → 3: [${O2}] menjadi dua kali ganda dan kadar menjadi dua kali ganda: peringkat pertama terhadap ${O2}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{rate} &= k[\mathrm{NO}]^2[\mathrm{O_2}] \\ k &= \frac{${sciT(R0[0], 1)}}{(0.010)^2(0.010)} \\ &= ${sciT(kUnits, 1)}\ \mathrm{M^{-2}\,s^{-1}}\end{aligned}`)}</div>
      <p>Unit <i>k</i> menjadikan kadar keluar dalam M/s. Unit itu menunjukkan peringkat keseluruhan: M/s bagi sifar, s<sup>−1</sup> bagi pertama, M<sup>−1</sup> s<sup>−1</sup> bagi kedua, M<sup>−2</sup> s<sup>−1</sup> bagi ketiga. Dalam rajah, bar menunjukkan kadar setiap percubaan sekarang: semuanya menurun apabila bahan tindak balas digunakan.</p>
    `,
    cam: { target: [ST.initial + 0.9, 2.8, 0], az: -4, el: 3, dist: 45 }, lit: 'tangents0', look: {}, scene: 'initial',
    fig: "Tiga percubaan, tiga kadar awal",
  },
  {
    kicker: '5.3', title: "Kepekatan melawan masa", sub: "hukum kadar kamiran, separuh hayat dan ujian garis lurus",
    body: `
      <p class="lede">Setiap peringkat mudah memberikan [A] sebagai fungsi masa. Satu cara memplot data menghasilkan garis lurus, dan itu menunjukkan peringkatnya.</p>
      <table class="data">
        <tr><th></th><th>sifar</th><th>pertama</th><th>kedua</th></tr>
        <tr><td>kadar</td><td><i>k</i></td><td><i>k</i>[A]</td><td><i>k</i>[A]<sup>2</sup></td></tr>
        <tr><td>[A] pada <i>t</i></td><td>[A]<sub>0</sub> − <i>kt</i></td><td>ln[A] = ln[A]<sub>0</sub> − <i>kt</i></td><td>1/[A] = 1/[A]<sub>0</sub> + <i>kt</i></td></tr>
        <tr><td>plot lurus</td><td>[A] lwn <i>t</i></td><td>ln[A] lwn <i>t</i></td><td>1/[A] lwn <i>t</i></td></tr>
        <tr><td>kecerunan</td><td>−<i>k</i></td><td>−<i>k</i></td><td>+<i>k</i></td></tr>
      </table>
      <p>Data ${N2O5} daripada 5.1, diplot dalam tiga cara: hanya ln[A] melawan <i>t</i> yang lurus, jadi penguraian ialah peringkat pertama, dan kecerunannya ialah −<i>k</i> = −${sci(M.kD, 2)} s<sup>−1</sup>.</p>
      <p><b>Separuh hayat.</b> Bagi tindak balas peringkat pertama, masa untuk menjadi separuh adalah sama pada setiap kepekatan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t_{1/2} &= \frac{\ln 2}{k} = \frac{0.693}{${sciT(M.kD)}\ \mathrm{s^{-1}}} \\ &= ${D.half}\ \mathrm{s}\end{aligned}`)}</div>
      <p>${D.tmax} s ialah ${D.tmax / D.half} separuh hayat, jadi ${D.A0.toFixed(3)} M jatuh kepada ${D.A0.toFixed(3)}/2<sup>${D.tmax / D.half}</sup> = ${+M.A(D.tmax).toPrecision(3)} M. Pereputan radioaktif juga peringkat pertama. Bagi peringkat sifar dan kedua, separuh hayat berubah apabila [A] berkurang.</p>
      <p><b>Contoh.</b> [${N2O5}] selepas ${D.later} s: ln[A] = ln ${D.A0.toFixed(3)} − (${sci(M.kD)})(${D.later}) = ${f(Math.log(LATER), 3)}, jadi [A] = ${LATER.toFixed(4)} M.</p>
    `,
    cam: { target: [ST.plots, 2.6, 0], az: -3, el: 3, dist: 58 }, lit: 'lnplot', look: {}, scene: 'plots',
    fig: "Plot yang manakah lurus?",
  },
  {
    kicker: '5.4', title: "Tindak balas unsur", sub: "satu perlanggaran, satu hukum kadar yang boleh anda tuliskan",
    body: `
      <p class="lede"><b>Tindak balas unsur</b> ialah satu peristiwa molekul: satu molekul terurai, atau dua molekul berlanggar. Hukum kadarnya diperoleh daripada persamaannya.</p>
      <p>Dua molekul hanya boleh bertindak balas apabila bertemu, dan bilangan pertemuan A–B sesaat berkadar dengan [A] × [B]. Dalam rajah, setiap pasangan A–B ialah satu garis, merah apabila kedua-duanya hampir: apabila A digandakan, pasangan bertambah dua kali ganda daripada ${M.PAIRS.left[0] * M.PAIRS.left[1]} kepada ${M.PAIRS.right[0] * M.PAIRS.right[1]}, dan begitu juga pertemuan, secara purata.</p>
      <table class="data">
        <tr><th>langkah unsur</th><th>kemolekulan</th><th>hukum kadar</th></tr>
        <tr><td>A → hasil</td><td>unimolekul</td><td><i>k</i>[A]</td></tr>
        <tr><td>A + B → hasil</td><td>bimolekul</td><td><i>k</i>[A][B]</td></tr>
        <tr><td>2 A → hasil</td><td>bimolekul</td><td><i>k</i>[A]<sup>2</sup></td></tr>
        <tr><td>A + B + C → hasil</td><td>termolekul</td><td><i>k</i>[A][B][C]</td></tr>
      </table>
      <p>Hanya untuk langkah unsur, eksponen ialah pekali. Tiga zarah bertemu serentak jarang berlaku, maka langkah termolekul jarang; empat zarah tidak pernah diketahui.</p>
      <p>Langkah unimolekul tidak memerlukan pasangan: setiap molekul mempunyai peluang yang sama untuk bertindak balas setiap saat, jadi bilangan yang bertindak balas berkadar dengan bilangan yang ada. Itulah sebabnya kotak ${N2O5} dalam 5.1 mereput secara tertib pertama.</p>`,
    cam: { target: [ST.pairs, 2.6, 0], az: 6, el: 10, dist: 36 }, lit: 'pairsR', look: {}, scene: 'pairs',
    fig: "Setiap pasangan A–B boleh berlanggar",
  },
  {
    kicker: '5.5', title: "Model perlanggaran", sub: "cukup kuat, dan arah yang betul",
    body: `
      <p class="lede">Perlanggaran menghasilkan hasil tindak balas hanya jika molekul bertemu dengan <b>orientasi</b> yang betul dan dengan sekurang-kurangnya <b>tenaga pengaktifan</b>, <i>E</i><sub>a</sub>, antara kedua-duanya.</p>
      <p>Dalam NO + O<sub>3</sub> → ${NO2} + ${O2}, atom N pada NO mesti menghentam atom O di hujung ozon. Rajah mencuba tiga kali: hujung O dahulu, ia melantun; hujung N dahulu tetapi perlahan, ia melantun; hujung N dahulu dan laju, satu atom O berpindah. Kebanyakan perlanggaran dalam gas gagal.</p>
      <p><b>Tenaga bertaburan.</b> Pada sebarang suhu, molekul mempunyai julat tenaga kinetik, iaitu <b>taburan Maxwell–Boltzmann</b> (di bawah). Hanya hujung yang sama dengan atau melebihi <i>E</i><sub>a</sub> (merah) boleh bertindak balas.</p>
      <table class="data">
        <tr><th><i>T</i></th><td>${M.MB.T1} K</td><td>${M.MB.T2} K</td></tr>
        <tr><th>pecahan dengan <i>E</i> ≥ ${M.MB.Ea} kJ/mol</th><td>${M.FRAC.T1.toFixed(3)}</td><td>${M.FRAC.T2.toFixed(3)}</td></tr>
      </table>
      <p>Pemanasan meratakan lengkung dan menggesernya ke kanan; luas di bawahnya kekal 1. Kenaikan ${M.MB.T2 - M.MB.T1} K memberikan ${(M.FRAC.T2 / M.FRAC.T1).toFixed(1)} kali ganda lebih banyak molekul melepasi halangan di sini: perubahan kecil pada suhu boleh menyebabkan perubahan besar pada kadar. Perlanggaran juga lebih kerap, tetapi kesan itu jauh lebih kecil.</p>`,
    cam: { target: [ST.collide, -1.2, 0], az: 0, el: 4, dist: 46 }, lit: 'tail', look: {}, scene: 'collide',
    fig: "Orientasi, dan hujung tenaga",
  },
  {
    kicker: '5.6', title: "Profil tenaga tindak balas", sub: "naik melepasi sawar, turun ke hasil tindak balas",
    body: `
      <p class="lede"><b>Profil tenaga</b> memplot tenaga molekul yang bertindak balas semasa berubah daripada bahan tindak balas kepada hasil.</p>
      <p>Di puncak ialah <b>keadaan peralihan</b> (atau kompleks teraktif, ‡): ikatan separuh putus, separuh terbentuk. Ia tidak bertahan lebih lama daripada satu getaran dan tidak boleh diasingkan.</p>
      <p>Pendakian daripada bahan tindak balas ke puncak ialah <i>E</i><sub>a</sub> = ${M.PROF.Ea} kJ/mol. Penurunan daripada bahan tindak balas kepada hasil ialah Δ<i>H</i> = ${f(M.PROF.dH, 0)} kJ/mol: tindak balas ini eksotermik. Tindak balas songsang mesti mendaki ${M.PROF.Ea} − (${f(M.PROF.dH, 0)}) = ${M.EaRev} kJ/mol.</p>
      <p>Kebanyakan pasangan mendaki separuh jalan dan jatuh semula, seperti bola yang berbuat demikian tiga kali sebelum berjaya melepasinya. Pemanasan memberi lebih ramai daripadanya tenaga untuk sampai ke puncak, maka <i>k</i> meningkat. <b>Persamaan Arrhenius</b> menerangkan caranya:</p>
      <div class="eq">${tex(String.raw`k = A\,e^{-E_a/RT}`)}</div>
      <p><i>A</i> mengira perlanggaran dengan orientasi yang betul; eksponen ialah pecahan yang mempunyai tenaga yang cukup. Semakin besar <i>E</i><sub>a</sub>, semakin kecil <i>k</i>, dan semakin kuat <i>k</i> bergantung pada suhu. Graf ln <i>k</i> melawan 1/<i>T</i> ialah garis lurus dengan kecerunan −<i>E</i><sub>a</sub>/<i>R</i>.</p>`,
    cam: { target: [ST.profile, 1.0, 0], az: -4, el: 3, dist: 35 }, lit: 'ea', look: {}, scene: 'profile',
    fig: "Melepasi sawar",
  },
  {
    kicker: '5.7', title: "Mekanisme tindak balas", sub: "langkah yang sebenarnya dilalui oleh tindak balas",
    body: `
      <p class="lede">Kebanyakan tindak balas berlaku dalam beberapa langkah unsur. Urutan itu ialah <b>mekanisme</b>; langkah-langkahnya mesti menjumlah kepada persamaan keseluruhan.</p>
      <p>Di bawah kira-kira 500 K, NO<sub>2</sub> + CO → NO + ${CO2} berlaku dalam dua langkah, yang dimainkan dalam rajah:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mathrm{NO_2 + NO_2} &\to \mathrm{NO_3 + NO} \\ \mathrm{NO_3 + CO} &\to \mathrm{NO_2 + CO_2} \\ \hline \mathrm{NO_2 + CO} &\to \mathrm{NO + CO_2}\end{aligned}`)}</div>
      <p>Tambahkan langkah-langkah itu dan batalkan yang terdapat pada kedua-dua belah: ${NO3}, dan satu ${NO2}.</p>
      <p>${NO3} ialah <b>perantara</b>: dihasilkan dalam satu langkah dan digunakan dalam langkah kemudian (merah dalam rajah). Ia tidak pernah muncul dalam persamaan keseluruhan.</p>
      <p><b>Mangkin</b> pula sebaliknya: digunakan dalam langkah awal dan dihasilkan semula dalam langkah kemudian. Ia juga tiada dalam persamaan keseluruhan, tetapi ia sudah ada pada permulaan.</p>
      <p>Mekanisme ialah hipotesis. Ia mesti menjumlah kepada persamaan yang betul dan selaras dengan hukum kadar yang diukur (5.8); penemuan perantara menyokongnya. Persetujuan menjadikan sesuatu mekanisme munasabah, tetapi tidak pernah terbukti.</p>`,
    cam: { target: [ST.mech, 1.3, 0], az: 0, el: 4, dist: 38 }, lit: 'intermediate', look: {}, scene: 'mech',
    fig: "NO₂ + CO, langkah demi langkah",
  },
  {
    kicker: '5.8', title: "Mekanisme dan hukum kadar", sub: "langkah perlahan menentukan kadar",
    body: `
      <p class="lede">Tindak balas tidak boleh berlaku lebih laju daripada langkahnya yang paling perlahan: <b>langkah penentu kadar</b>. Apabila itu langkah pertama, hukum kadarnya ialah hukum kadar langkah perlahan itu sendiri.</p>
      <p>Bagi NO<sub>2</sub> + CO, langkah 1 perlahan dan unsur, maka hukum kadar dibaca daripadanya:</p>
      <div class="eq">${tex(String.raw`\text{rate} = k_1[\mathrm{NO_2}]^2`)}</div>
      <p>CO tidak muncul: ia hanya terlibat dalam langkah 2 yang pantas, yang menggunakan ${NO3} sepantas langkah 1 dapat menghasilkannya. Tindak balas ini tertib kedua terhadap ${NO2} dan tertib sifar terhadap CO, seperti yang didapati melalui eksperimen. Daripada persamaan keseluruhan, anda mungkin menduga <i>k</i>[${NO2}][CO], yang salah.</p>
      <p><b>Contoh.</b> Dengan <i>k</i><sub>1</sub> = ${MK} M<sup>−1</sup> s<sup>−1</sup> dan [${NO2}] = ${MR.no2.toFixed(2)} M, kadar = ${MK} × ${MR.no2.toFixed(2)}<sup>2</sup> = ${MECH_RATE.toFixed(3)} M/s, sama ada [CO] ialah ${MR.co.toFixed(2)} M atau dua kali ganda itu. Menggandakan [${NO2}] menjadikannya ${(4 * MECH_RATE).toFixed(3)} M/s.</p>
      <p>Hukum kadar dalam sebutan perantara belum lengkap: perantara tidak boleh ditetapkan di makmal. Apabila langkah perlahan datang kemudian dan menggunakan perantara, lihat 5.9.</p>`,
    cam: { target: [ST.mech, 0.8, 0], az: 0, el: 4, dist: 41 }, lit: 'step1', look: {}, scene: 'mech',
    fig: "Langkah 1 ialah penghalang",
  },
  {
    kicker: '5.9', title: "Penghampiran pra-keseimbangan", sub: "keseimbangan cepat sebelum langkah perlahan",
    body: `
      <p class="lede">Apabila langkah boleh balik yang pantas datang sebelum langkah perlahan, langkah pertama mencapai keseimbangan, dan keseimbangan itu menetapkan kepekatan perantara.</p>
      <p>Satu mekanisme untuk 2 NO + ${O2} → 2 ${NO2}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\text{1 (fast):}\ \ \mathrm{NO + NO} \rightleftharpoons \mathrm{N_2O_2} \\ &\text{2 (slow):}\ \ \mathrm{N_2O_2 + O_2} \to \mathrm{2\,NO_2}\end{aligned}`)}</div>
      <p>Langkah perlahan memberikan kadar = <i>k</i><sub>2</sub>[${N2O2}][${O2}], tetapi ${N2O2} ialah perantara. Langkah 1 berulang-alik berkali-kali bagi setiap perjalanan melepasi langkah 2 (bola), maka kadar ke depan dan kadar songsang adalah sama:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}k_1[\mathrm{NO}]^2 &= k_{-1}[\mathrm{N_2O_2}] \\ [\mathrm{N_2O_2}] &= K_1[\mathrm{NO}]^2,\ \ K_1 = k_1/k_{-1} \\ \text{rate} &= k_2K_1[\mathrm{NO}]^2[\mathrm{O_2}]\end{aligned}`)}</div>
      <p>Itulah hukum kadar yang diukur dalam 5.2, dengan <i>k</i> = <i>k</i><sub>2</sub><i>K</i><sub>1</sub>. Dengan <i>K</i><sub>1</sub> = ${M.PRE.K1} M<sup>−1</sup> dan <i>k</i><sub>2</sub> = ${M.PRE.k2} M<sup>−1</sup> s<sup>−1</sup>, <i>k</i> = ${sci(M.PRE_KOBS, 1)} M<sup>−2</sup> s<sup>−1</sup>.</p>
      <p>Satu langkah termolekul tunggal, 2 NO + ${O2} → 2 ${NO2}, akan memberikan hukum kadar yang sama. Hukum kadar sahaja tidak dapat menentukan yang mana satu.</p>`,
    cam: { target: [ST.pre, 0.5, 0], az: -4, el: 3, dist: 35 }, lit: 'preBall', look: {}, scene: 'pre',
    fig: "Berulang-alik, kemudian melepasi",
  },
  {
    kicker: '5.10', title: "Profil tenaga berbilang langkah", sub: "satu bonggol bagi setiap langkah, satu lembah bagi setiap perantara",
    body: `
      <p class="lede">Profil tenaga bagi suatu mekanisme mempunyai satu sawar bagi setiap langkah unsur, dan satu lembah bagi setiap perantaraan.</p>
      <p>Bagi NO<sub>2</sub> + CO: bonggol pertama ialah langkah 1, puncaknya keadaan peralihan pertama. Lembahnya ialah ${NO3} + NO + CO, peringkat perantaraan. Bonggol kedua ialah langkah 2.</p>
      <p><i>E</i><sub>a</sub> setiap langkah diukur dari lembah sebelum langkah itu. Langkah 1 lebih besar, jadi langkah 1 lebih perlahan: <b>langkah penentu kadar mempunyai tenaga pengaktifan terbesar</b>.</p>
      <p>Δ<i>H</i> keseluruhan ialah hasil tolak bahan tindak balas daripada hasil, apa pun lalurannya. Daripada entalpi pembentukan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H &= (${M.HF.NO} + (${M.HF.CO2})) \\ &\quad - (${M.HF.NO2} + (${M.HF.CO})) \\ &= ${M.MULTI_DH.toFixed(1)}\ \text{kJ/mol}\end{aligned}`)}</div>
      <p>Membaca profil: kira bonggol untuk bilangan langkah; lembah di antaranya ialah perantaraan; sawar tertinggi menandakan langkah perlahan; aras hujung memberi tanda Δ<i>H</i>.</p>
      `,
    cam: { target: [ST.multi, -0.6, 0], az: -4, el: 3, dist: 35 }, lit: 'ea1', look: {}, scene: 'multi',
    fig: "Dua langkah, dua sawar",
  },
  {
    kicker: '5.11', title: "Pemangkinan", sub: "laluan baharu dengan sawar yang lebih rendah",
    body: `
      <p class="lede"><b>Mangkin</b> mempercepat tindak balas dengan memberikannya mekanisme baharu yang bertenaga pengaktifan lebih rendah. Ia digunakan dalam satu langkah dan dihasilkan semula dalam langkah kemudian, maka ia tidak habis digunakan.</p>
      <p>Hidrogen peroksida terurai dengan perlahan, 2 ${H2O2} → 2 ${H2O} + ${O2}. Ion iodida mempercepatkannya:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\text{1 (slow):}\ \ \mathrm{H_2O_2 + I^-} \to \mathrm{H_2O + IO^-} \\ &\text{2 (fast):}\ \ \mathrm{H_2O_2 + IO^-} \to \mathrm{H_2O + O_2 + I^-}\end{aligned}`)}</div>
      <p>I<sup>−</sup> masuk dan keluar semula; IO<sup>−</sup> ialah perantara. Hukum kadar, daripada langkah perlahan, ialah <i>k</i>[${H2O2}][I<sup>−</sup>]: mangkin boleh muncul dalam hukum kadar, walaupun tidak dalam persamaan keseluruhan.</p>
      <p><i>E</i><sub>a</sub> menurun daripada kira-kira ${M.CAT.Ea} kepada kira-kira ${M.CAT.EaCat} kJ/mol. Pada ${M.CAT.T} K, tanpa perubahan lain, <i>e</i><sup>Δ<i>E</i><sub>a</sub>/<i>RT</i></sup> menjadikan <i>k</i> kira-kira ${sci(M.SPEEDUP, 0)} kali ganda lebih besar. Aras awal dan akhir tidak berubah, maka Δ<i>H</i> (${M.CAT.dH} kJ) tidak berubah, begitu juga keseimbangan yang dicapai tindak balas. Tindak balas ke depan dan songsang dipercepat sama rata.</p>
      <p><b>Jenis pemangkinan.</b> Dalam pemangkinan <b>asid–bes</b>, bahan tindak balas memperoleh atau kehilangan proton, yang menjadikannya bertindak balas lebih pantas. Dalam pemangkinan <b>permukaan</b> (logam, contohnya), bahan tindak balas terikat pada permukaan, yang membentuk perantara baharu atau menyatukan bahan tindak balas dengan orientasi yang betul. <b>Enzim</b> mengikat bahan tindak balas dalam tapak aktif dan berfungsi dengan cara yang sama.</p>`,
    cam: { target: [ST.cat, -1.1, 0], az: -4, el: 3, dist: 35 }, lit: 'catpath', look: {}, scene: 'cat',
    fig: "Laluan yang lebih rendah",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const decay = s => M.decayT(M.clk(s, 'decay'));
export const PLATES = {
  box: { text: `Setiap bola hitam ialah satu molekul ${N2O5}. Setiap satu yang terurai menghasilkan dua ${NO2} (biru) dan, bagi setiap dua, satu ${O2} (kelabu). Setiap molekul mempunyai peluang yang sama untuk terurai setiap saat, jadi bilangan yang terurai berkadar dengan bilangan yang tinggal: tertib pertama.`,
    facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], [`${N2O5} left`, `${(100 * M.A(t) / D.A0).toFixed(1)}%`], ['half-life', `${D.half} s`]]; } },
  reactant: { text: `[${N2O5}] melawan masa: ia susut separuh setiap ${D.half} s, dan semakin perlahan.`, facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], [`[${N2O5}]`, `${M.A(t).toFixed(4)} M`]]; } },
  products: { text: `[${NO2}] (biru) meningkat dua kali lebih pantas daripada [${N2O5}] menyusut; [${O2}] (kelabu) separuh sepantas itu. Bersama-sama, ketiganya menunjukkan nisbah 4 : 1 dalam persamaan.`, facts: s => { const t = decay(s); return [[`[${NO2}]`, `${M.NO2(t).toFixed(4)} M`], [`[${O2}]`, `${M.O2(t).toFixed(4)} M`]]; } },
  tangent: { text: `Tangen kepada [${N2O5}] pada saat ini. Kecerunannya, nombor negatif, ialah Δ[${N2O5}]/Δt sekarang: kadar seketika ${N2O5} digunakan.`,
    facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], ['slope', `${sci(-M.useRate(t))} M/s`], [`kadar pembentukan ${NO2}`, `${sci(2 * M.useRate(t))} M/s`], ["kadar tindak balas", `${sci(M.useRate(t) / 2)} M/s`]]; } },
  trials: { text: `[${O2}] dalam tiga campuran NO dan ${O2}. Percubaan 2 bermula dengan NO dua kali ganda percubaan 1; percubaan 3 dengan ${O2} dua kali ganda.`, facts: s => { const t = M.initT(M.clk(s, 'initial')); return TR.map((_, i) => [`percubaan ${i + 1}, [${O2}]`, `${M.o2At(i, t).toFixed(4)} M`]); } },
  tangents0: { text: "Tangen pada t = 0. Kecerunannya ialah negatif kadar awal, diukur sebelum kepekatan berubah: maka kepekatan awal setiap percubaan diketahui dengan tepat.", facts: () => R0.map((r, i) => [`trial ${i + 1}`, `${sci(r, 1)} M/s`]) },
  bars: { text: `Kadar setiap percubaan, k[NO]²[${O2}], semasa tindak balas berlangsung; garis menandakan kadar awalnya. Setiap kadar menurun apabila bahan tindak balas digunakan, sebab itulah kadar awal dibandingkan.`,
    facts: s => { const t = M.initT(M.clk(s, 'initial')); return TR.map(([no0, o20], i) => { const o = M.o2At(i, t), no = no0 - 2 * (o20 - o); return [`trial ${i + 1}`, `${sci(M.INIT.k * no * no * o, 1)} M/s`]; }); } },
  aplot: { text: `[A] melawan t: melengkung. Setiap ${D.half} s ia separuh, ciri reputan tertib pertama.`, facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['t', `${t.toFixed(0)} s`], ['[A]', `${M.A(t).toFixed(4)} M`]]; } },
  lnplot: { text: "ln[A] melawan t: garis lurus, jadi tindak balas ini tertib pertama. Kecerunannya ialah −k.", facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['ln[A]', f(Math.log(M.A(t)), 3)], ['slope', `−${sci(M.kD)} s⁻¹`]]; } },
  invplot: { text: "1/[A] melawan t: melengkung ke atas. Tindak balas tertib kedua akan memberikan garis lurus di sini.", facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['1/[A]', `${(1 / M.A(t)).toFixed(1)} M⁻¹`]]; } },
  pairsL: { text: `${M.PAIRS.left[0]} A dan ${M.PAIRS.left[1]} B: ${M.PAIRS.left[0] * M.PAIRS.left[1]} pasangan A–B. Garis bertukar merah selagi pasangannya cukup dekat untuk berlanggar.`, facts: () => [['pairs', `${M.PAIRS.left[0] * M.PAIRS.left[1]}`]] },
  pairsR: { text: `A dua kali ganda: ${M.PAIRS.right[0] * M.PAIRS.right[1]} pasangan, jadi purata perlanggaran dua kali ganda. Kadar = k[A][B].`, facts: () => [['pairs', `${M.PAIRS.right[0] * M.PAIRS.right[1]}`], ["nisbah kepada kotak kiri", `${(M.PAIRS.right[0] * M.PAIRS.right[1]) / (M.PAIRS.left[0] * M.PAIRS.left[1])}`]] },
  o3: { text: "Ozon, berbentuk bengkok. Atom oksigen di hujungnya dipegang lemah: NO boleh mengambil satu, jika ia menghentam dengan hujung N dan cukup kuat.", facts: () => [['reaction', "NO + O₃ → NO₂ + O₂"]] },
  no: { text: "Nitrogen monoksida. Anak panah ialah halajunya: pendek bermakna perlahan. Hanya percubaan ketiga mempunyai orientasi dan tenaga yang betul.", facts: s => [["percubaan ini", { wrong: "orientasi salah", slow: "tenaga terlalu sedikit", good: 'reacts' }[M.collTry(M.clk(s, 'collide')).kind]]] },
  mbcurve: { text: "Bilangan molekul bagi setiap tenaga kinetik. Lengkung samar ialah 300 K (lebih tinggi) dan 400 K (lebih leper, lebih ke kanan); lengkung gelap bergerak di antara keduanya. Luas di bawah setiap lengkung ialah 1.", facts: s => { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return [['T', `${T.toFixed(0)} K`], ["tenaga paling berkemungkinan", `${(M.RT(T) / 2).toFixed(2)} kJ/mol`]]; } },
  tail: { text: "Molekul dengan sekurang-kurangnya Eₐ. Kenaikan suhu yang kecil menjadikan hujung ini jauh lebih besar.", facts: s => { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return [['T', `${T.toFixed(0)} K`], ["pecahan ≥ Eₐ", M.above(M.MB.Ea, T).toFixed(3)]]; } },
  eaLine: { text: "Tenaga pengaktifan: tenaga paling sedikit yang diperlukan oleh perlanggaran untuk bertindak balas. Ia tidak berubah dengan suhu.", facts: () => [['Eₐ', `${M.MB.Ea} kJ/mol`]] },
  curve: { text: "Tenaga pasangan yang bertindak balas sepanjang tindak balas. Puncaknya ialah keadaan peralihan.", facts: () => [['Eₐ', `${M.PROF.Ea} kJ/mol`], ['ΔH', `${M.PROF.dH} kJ/mol`]] },
  ea: { text: "Tenaga pengaktifan: dari aras bahan tindak balas ke keadaan peralihan. Semakin besar, semakin perlahan tindak balas.", facts: () => [["Eₐ (ke depan)", `${M.PROF.Ea} kJ/mol`], ["Eₐ (songsang)", `${M.EaRev} kJ/mol`]] },
  dh: { text: "ΔH: aras hasil tolak aras bahan tindak balas. Negatif: eksotermik. Ia tidak menjejaskan kadar.", facts: () => [['ΔH', `${M.PROF.dH} kJ/mol`]] },
  ball: { text: "Satu pasangan yang bertindak balas. Kebanyakannya naik separuh jalan dan jatuh semula; satu yang bertenaga cukup merentasi puncak.", facts: () => [["memerlukan sekurang-kurangnya", `${M.PROF.Ea} kJ/mol`]] },
  nitro: { text: `Dua molekul ${NO2}. Dalam langkah 1, satu O berpindah dari satu kepada yang lain: ${NO3} + NO.`, facts: () => [["langkah 1", "NO₂ + NO₂ → NO₃ + NO"]] },
  co: { text: `CO menunggu sepanjang langkah 1. Dalam langkah 2 ia mengambil satu O daripada ${NO3}, menjadi ${CO2} dan meninggalkan ${NO2}.`, facts: () => [["langkah 2", "NO₃ + CO → NO₂ + CO₂"]] },
  intermediate: { text: `${NO3}, perantaraan: dihasilkan dalam langkah 1, digunakan dalam langkah 2, tiada dalam persamaan keseluruhan.`, facts: s => [['now', M.mechStep(M.mechT(M.clk(s, 'mech'))) === 1 ? "langkah 1" : M.mechStep(M.mechT(M.clk(s, 'mech'))) === 3 ? 'done' : "NO₃ hadir"]] },
  step1: { text: "Langkah perlahan. Hukum kadarnya, k₁[NO₂]², ialah hukum kadar bagi seluruh tindak balas.", facts: () => [["hukum kadar", 'k₁[NO₂]²'], ["order terhadap CO", '0']] },
  step2: { text: "Langkah pantas: ia menggunakan NO₃ sebaik sahaja langkah 1 menghasilkannya, jadi ia tidak menjejaskan kadar.", facts: () => [["hukum kadar bagi langkah itu", 'k₂[NO₃][CO]']] },
  preCurve: { text: "Sawar pertama yang rendah (langkah pantas yang berbalik), lembah yang cetek (N₂O₂ + O₂), sawar kedua yang tinggi (langkah perlahan).", facts: () => [['K₁', `${M.PRE.K1} M⁻¹`], ['k₂', `${M.PRE.k2} M⁻¹ s⁻¹`]] },
  preBall: { text: "Sistem merentasi sawar pertama berulang-alik berkali-kali sebelum merentasi sawar kedua sekali: langkah 1 kekal dalam keseimbangan.", facts: s => { const t = M.preT(M.clk(s, 'pre')), [a, b] = M.crossings(M.PRE_WAY, 1.7, t); return [["langkah 1, ke depan", `${a}`], ["langkah 1, songsang", `${b}`], ["langkah 2", `${M.crossings(M.PRE_WAY, 4.6, t)[0]}`]]; } },
  multiCurve: { text: "Dua bonggol: dua langkah elementari. Lembah di antaranya ialah peringkat perantaraan, NO₃ + NO + CO.", facts: () => [['steps', '2'], ['ΔH', `${M.MULTI_DH.toFixed(1)} kJ/mol`]] },
  ea1: { text: "Tenaga pengaktifan langkah 1, dari bahan tindak balas: yang lebih besar, jadi langkah 1 menentukan kadar.", facts: () => [["hukum kadar", 'k[NO₂]²']] },
  ea2: { text: "Tenaga pengaktifan langkah 2, diukur ke atas dari lembah perantaraan: lebih kecil, jadi langkah 2 pantas.", facts: () => [["langkah 2", "NO₃ + CO → NO₂ + CO₂"]] },
  multiDH: { text: "ΔH keseluruhan, daripada entalpi pembentukan. Ia sama melalui mana-mana laluan.", facts: () => [['ΔH', `${M.MULTI_DH.toFixed(1)} kJ/mol`]] },
  multiBall: { text: "Sistem merentasi kedua-dua sawar mengikut turutan, sekali setiap satu.", facts: () => [] },
  uncat: { text: "Laluan tanpa mangkin: satu sawar tinggi. Bola hitam mencuba, dan jatuh semula.", facts: () => [['Eₐ', `kira-kira ${M.CAT.Ea} kJ/mol`]] },
  catpath: { text: "Dengan I⁻: dua sawar yang lebih rendah, satu bagi setiap langkah mekanisme baharu. Bola merah berjaya melepasinya.", facts: () => [["Eₐ (langkah perlahan)", `kira-kira ${M.CAT.EaCat} kJ/mol`], ["k lebih besar sebanyak", `about ${sci(M.SPEEDUP, 0)}`]] },
  eaCat: { text: "Sawar dengan mangkin dan tanpa mangkin. Mangkin merendahkan Eₐ; aras awal dan akhir kekal di tempatnya.", facts: () => [['without', `${M.CAT.Ea} kJ/mol`], ["dengan I⁻", `${M.CAT.EaCat} kJ/mol`]] },
  catDH: { text: "ΔH ditetapkan oleh aras awal dan akhir: mangkin tidak mengubahnya.", facts: () => [['ΔH', `${M.CAT.dH} kJ`]] },
};
