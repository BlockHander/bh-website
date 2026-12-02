// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const p3 = x => +x.toPrecision(3);
// 1.34 × 10<sup>−5</sup>
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const AB = M.AB, [AE, BE] = M.AB_EQ, [S1, S2] = M.DIR.starts;
const HX = M.HI.exps, HT = M.HI_TABLE, NS = M.NO_STEPS;
const H2 = "H<sub>2</sub>", I2 = "I<sub>2</sub>", N2O4 = "N<sub>2</sub>O<sub>4</sub>", NO2 = "NO<sub>2</sub>", AG = "Ag<sup>+</sup>", CL = "Cl<sup>−</sup>";
const ice = M.ICE, [eh, , ec] = M.HI_EQ[0];

export const PAGES = [
  {
    kicker: "Bab 7", title: "Kesetimbangan", sub: "maju dan balik, seimbang",
    body: `
      <p class="lede">Banyak reaksi tidak berlangsung sampai tuntas. Reaksi berjalan ke dua arah sekaligus, lalu mencapai keadaan ketika kedua arah itu sama lajunya: <b>kesetimbangan kimia</b>.</p>
      <p>Kotak berisi ${AB.N} molekul yang mula-mula berupa A (biru). A berubah menjadi B (merah), dan B kembali menjadi A: A ⇌ B. Pada awalnya hanya reaksi maju yang dapat terjadi. Seiring B bertambah, reaksi balik makin cepat, hingga A menjadi B sama sering dengan B menjadi A.</p>
      <p>Sejak saat itu jumlahnya hampir tidak berubah, sekitar ${AB.N * AE} A dan ${AB.N * BE} B, tetapi tiap molekul masih terus berganti. Dari luar tidak tampak perubahan, padahal reaksinya tidak berhenti.</p>
      <p>Bab ini menjelaskan kesetimbangan, mengukurnya dengan <i>Q</i> dan <i>K</i>, menghitung jumlah zat pada kesetimbangan, memprediksi bagaimana kesetimbangan menanggapi gangguan, dan menerapkan gagasan yang sama pada garam yang larut dalam air.</p>`,
    cam: { target: [ST.box + 0.9, -0.3, 0], az: 12, el: 9, dist: 39 }, lit: 'molB', look: {}, scene: 'box',
    fig: "A ⇌ B dalam kotak tertutup",
  },
  {
    kicker: '7.1', title: "Kesetimbangan bersifat dinamis", sub: "laju sama, jumlah tetap",
    body: `
      <p class="lede">Proses reversibel mencapai <b>kesetimbangan</b> ketika laju maju dan laju baliknya sama. Jumlah zat lalu tetap konstan, meskipun kedua proses terus berlangsung.</p>
      <p>Air dalam botol tertutup menguap dan mengembun; garam dalam larutan jenuh melarut dan mengendap; gas di atas cairan melarut dan lepas. Masing-masing mencapai keadaan tunak hanya dalam sistem tertutup, tempat tidak ada yang dapat keluar.</p>
      <p>Pada gambar, A ⇌ B berjalan maju dengan laju <i>k</i><sub>f</sub>[A] dan balik dengan laju <i>k</i><sub>r</sub>[B], dengan</p>
      <table class="data">
        <tr><th><i>k</i><sub>f</sub></th><td>${AB.kf.toFixed(2)} s<sup>−1</sup></td><th><i>k</i><sub>r</sub></th><td>${AB.kr.toFixed(2)} s<sup>−1</sup></td></tr>
      </table>
      <p>Pada <i>t</i> = 0, [A] = ${AB.total.toFixed(2)} M dan [B] = 0: laju maju ${f(M.rateF(AB.total), 3)} M/s dan laju balik 0. Saat A habis terpakai, laju maju turun; saat B bertambah, laju balik naik. Keduanya bertemu pada ${f(M.RATE_EQ, 3)} M/s, dengan [A] = ${f(AE)} M dan [B] = ${f(BE)} M.</p>
      <p><i>Laju</i> yang sama, bukan <i>konsentrasi</i> yang sama: di sini B tiga kali lebih banyak daripada A. Pada kesetimbangan semua pereaksi dan hasil reaksi ada, dan sifat yang teramati (warna, tekanan, massa padatan) tidak lagi berubah.</p>`,
    cam: { target: [ST.box + 1.2, -0.6, 0], az: -6, el: 3, dist: 38 }, lit: 'rates', look: {}, scene: 'box',
    fig: "Laju bertemu, konsentrasi mendatar",
  },
  {
    kicker: '7.2', title: "Ke arah mana reaksi berjalan", sub: "arah yang lebih cepat menang, sampai lajunya sama",
    body: `
      <p class="lede">Jika laju maju lebih besar daripada laju balik, secara keseluruhan pereaksi diubah menjadi hasil reaksi. Jika laju balik lebih besar, hasil reaksi diubah menjadi pereaksi. Jika sama, tidak ada perubahan bersih: sistem berada pada kesetimbangan.</p>
      <p>Gambar menjalankan reaksi yang sama dua kali, dari sisi yang berlawanan:</p>
      <table class="data">
        <tr><th></th><th>[A]<sub>0</sub> (M)</th><th>[B]<sub>0</sub> (M)</th><th>laju maju</th><th>laju balik</th><th>perubahan bersih</th></tr>
        <tr><td>percobaan 1</td><td>${S1[0]}</td><td>${S1[1]}</td><td>${f(M.rateF(S1[0]), 3)}</td><td>${f(M.rateR(S1[1]), 3)}</td><td>A → B</td></tr>
        <tr><td>percobaan 2</td><td>${S2[0]}</td><td>${S2[1]}</td><td>${f(M.rateF(S2[0]), 3)}</td><td>${f(M.rateR(S2[1]), 3)}</td><td>B → A</td></tr>
      </table>
      <p>Laju dalam M/s. Percobaan 1 menghasilkan B, percobaan 2 menghasilkan A, dan keduanya berakhir pada [A] = ${f(AE)} M dan [B] = ${f(BE)} M. Kesetimbangan yang sama dicapai dari kedua arah, selama atom yang sama berada dalam volume yang sama pada suhu yang sama.</p>
      <p>Pada grafik konsentrasi–waktu, kesetimbangan adalah saat setiap kurva sudah mendatar. Kurva tidak harus berpotongan: perpotongan hanya menandai saat dua konsentrasi kebetulan sama.</p>`,
    cam: { target: [ST.dir + 2.5, 2.3, 0], az: -6, el: 3, dist: 22 }, lit: 'run2', look: {}, scene: 'dir',
    fig: "Dua percobaan, satu kesetimbangan",
  },
  {
    kicker: '7.3', title: "Kuosien reaksi dan K", sub: "di mana campuran berada, dan ke mana ia menuju",
    body: `
      <p class="lede">Untuk reaksi <i>a</i>A + <i>b</i>B ⇌ <i>c</i>C + <i>d</i>D, <b>hasil bagi reaksi</b> adalah hasil reaksi dibagi pereaksi, masing-masing dipangkatkan koefisiennya:</p>
      <div class="eq">${tex(String.raw`Q_c = \frac{[\mathrm{C}]^c[\mathrm{D}]^d}{[\mathrm{A}]^a[\mathrm{B}]^b}`)}</div>
      <p><i>Q</i> dapat dihitung kapan saja. Pada kesetimbangan, nilainya tetap, yaitu <b>tetapan kesetimbangan</b> <i>K</i>, yang hanya bergantung pada reaksi dan suhu. Untuk gas, tekanan parsial memberikan <i>Q</i><sub>p</sub> dan <i>K</i><sub>p</sub>.</p>
      <p><b>Padatan murni dan cairan murni tidak dimasukkan</b>, begitu pula air sebagai pelarut: konsentrasinya tidak berubah. Untuk CaCO<sub>3</sub>(s) ⇌ CaO(s) + CO<sub>2</sub>(g), <i>K</i><sub>c</sub> = [CO<sub>2</sub>] dan <i>K</i><sub>p</sub> = <i>P</i><sub>CO<sub>2</sub></sub>.</p>
      <p>Membandingkan <i>Q</i> dengan <i>K</i> menunjukkan arah reaksi campuran:</p>
      <table class="data">
        <tr><td><i>Q</i> &lt; <i>K</i></td><td>hasil reaksi terlalu sedikit: bergeser ke kanan</td></tr>
        <tr><td><i>Q</i> &gt; <i>K</i></td><td>hasil reaksi terlalu banyak: bergeser ke kiri</td></tr>
        <tr><td><i>Q</i> = <i>K</i></td><td>pada kesetimbangan: tidak ada perubahan bersih</td></tr>
      </table>
      <p>Pada gambar (skala log), percobaan 1 mulai dari <i>Q</i> = ${S1[1]}/${S1[0]} = ${f(M.Qab(S1), 3)} dan naik; percobaan 2 mulai dari ${f(M.Qab(S2), 0)} dan turun. Keduanya berhenti pada <i>K</i> = [B]/[A] = ${M.K_AB}. Nilai <i>K</i> ditulis tanpa satuan.</p>`,
    cam: { target: [ST.dir + 2.5, -3.4, 0], az: -6, el: 3, dist: 22 }, lit: 'kline', look: {}, scene: 'q',
    fig: "Q bergerak menuju K",
  },
  {
    kicker: '7.4', title: "Menghitung K", sub: "dari jumlah yang diukur saat setimbang",
    body: `
      <p class="lede">Ukur setiap konsentrasi (atau tekanan parsial) saat sistem berada pada kesetimbangan, masukkan ke dalam persamaan, dan hasilnya adalah <i>K</i>.</p>
      <p>H<sub>2</sub>(g) + I<sub>2</sub>(g) ⇌ 2HI(g) pada 430 °C, tiga percobaan dengan awal berbeda (M):</p>
      <table class="data">
        <tr><th></th><th>awal [${H2}], [${I2}], [HI]</th><th>kesetimbangan [${H2}], [${I2}], [HI]</th><th><i>K</i><sub>c</sub></th></tr>
        ${HX.map((e, k) => `<tr><td>${k + 1}</td><td>${e.map(v => v.toFixed(3)).join(', ')}</td><td>${HT[k].join(', ')}</td><td>${f(M.kFrom(HT[k]), 1)}</td></tr>`).join('')}
      </table>
      <p>Untuk percobaan 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_c &= \frac{[\mathrm{HI}]^2}{[\mathrm{H_2}][\mathrm{I_2}]} \\ &= \frac{(${HT[0][2]})^2}{(${HT[0][0]})(${HT[0][1]})} = ${f(M.kFrom(HT[0]), 1)}\end{aligned}`)}</div>
      <p>Setiap percobaan memberikan <i>K</i> yang sama, sesuai ketelitian data, berapa pun jumlah awalnya, bahkan jika dimulai dari HI saja. Batang pada gambar menuju nilai-nilai ini.</p>
      <p><b>Dari tekanan.</b> Labu berisi ${N2O4} dan ${NO2} pada kesetimbangan memiliki <i>P</i><sub>NO<sub>2</sub></sub> = ${M.KP_EX.pNO2} atm dan <i>P</i><sub>N<sub>2</sub>O<sub>4</sub></sub> = ${M.KP_EX.pN2O4} atm, sehingga <i>K</i><sub>p</sub> = ${M.KP_EX.pNO2}²/${M.KP_EX.pN2O4} = ${f(M.KP_EX.Kp)}.</p>`,
    cam: { target: [ST.hi + 2.7, 2.1, 0], az: -14, el: 10, dist: 21 }, lit: 'exp3', look: {}, scene: 'hi',
    fig: "Tiga awal, satu K",
  },
  {
    kicker: '7.5', title: "Besar K", sub: "sisi mana yang lebih disukai",
    body: `
      <p class="lede"><i>K</i> yang besar berarti hasil reaksi lebih disukai pada kesetimbangan; <i>K</i> yang kecil berarti pereaksi yang lebih disukai.</p>
      <p>Untuk A ⇌ B, <i>K</i> = [B]/[A] adalah perbandingan molekul pada kesetimbangan. Setiap kotak berisi ${M.MAG.N}:</p>
      <table class="data">
        <tr><th><i>K</i></th>${M.MAG.Ks.map((K, k) => `<td>${['9', '1', '1/9'][k]}</td>`).join('')}</tr>
        <tr><th>B : A</th>${M.MAG.Ks.map(K => `<td>${M.magB(K)} : ${M.MAG.N - M.magB(K)}</td>`).join('')}</tr>
      </table>
      <p>Molekul terus bertukar tempat, satu A menjadi satu B, sehingga perbandingannya tetap. Nilai <i>K</i> sebenarnya mencakup rentang yang jauh lebih lebar:</p>
      <table class="data">
        <tr><th>reaksi, 25 °C</th><th><i>K</i></th></tr>
        ${M.BIG.map(r => `<tr><td>${r.eq}</td><td>≈ 10<sup>${r.log10K < 0 ? '−' : ''}${Math.abs(Math.round(r.log10K))}</sup></td></tr>`).join('')}
        <tr><td>AgCl(s) ⇌ ${AG}(aq) + ${CL}(aq)</td><td>${sci(M.KSP.AgCl)}</td></tr>
      </table>
      <p>Jika <i>K</i> ≫ 1, reaksi berjalan hampir tuntas; jika <i>K</i> ≪ 1, hampir tidak ada hasil reaksi yang terbentuk.</p>
      <p><i>K</i> tidak menyatakan apa pun tentang kecepatan. Hidrogen dan oksigen dapat bercampur bertahun-tahun; <i>K</i> hanya menunjukkan ke mana keduanya akhirnya menuju.</p>`,
    cam: { target: [ST.mag, 0.1, 0], az: 8, el: 13, dist: 36 }, lit: 'bigK', look: {}, scene: 'mag',
    fig: "K = 9, 1 dan 1/9",
  },
  {
    kicker: '7.6', title: "Menggabungkan kesetimbangan", sub: "balik, kalikan, jumlahkan",
    body: `
      <p class="lede">Saat reaksi dibalik, diubah skalanya, atau dijumlahkan, tetapan kesetimbangannya berubah menurut tiga aturan:</p>
      <table class="data">
        <tr><th>perubahan pada persamaan</th><th><i>K</i> baru</th></tr>
        <tr><td>balikkan</td><td>1/<i>K</i></td></tr>
        <tr><td>kalikan setiap koefisien dengan <i>n</i></td><td><i>K</i><sup><i>n</i></sup></td></tr>
        <tr><td>jumlahkan dua persamaan</td><td><i>K</i><sub>1</sub><i>K</i><sub>2</sub></td></tr>
      </table>
      <p>Masing-masing berasal dari ungkapan tetapannya. Membalik berarti membalikkan pecahan. Menggandakan koefisien mengkuadratkan setiap suku. Menjumlahkan menggabungkan kedua pecahan, dan spesies yang sama saling menghilangkan.</p>
      <p><b>Contoh.</b> (1) A ⇌ B, <i>K</i><sub>1</sub> = ${sci(M.PROPS.K1)}; (2) B ⇌ C, <i>K</i><sub>2</sub> = ${sci(M.PROPS.K2)}.</p>
      <table class="data">
        <tr><td>A ⇌ C</td><td><i>K</i><sub>1</sub><i>K</i><sub>2</sub> = ${f(M.K_SUM)}</td></tr>
        <tr><td>B ⇌ A</td><td>1/<i>K</i><sub>1</sub> = ${sci(M.K_REV)}</td></tr>
        <tr><td>2A ⇌ 2B</td><td><i>K</i><sub>1</sub><sup>2</sup> = ${sci(M.K_POW)}</td></tr>
      </table>
      <p>Pada skala logaritmik gambar, menjumlahkan reaksi menambahkan panah-panahnya, membalik reaksi membalik satu panah, dan menggandakan menumpuk satu salinan.</p>`,
    cam: { target: [ST.props + 1.1, 0.1, 0], az: -6, el: 3, dist: 22 }, lit: 'overall', look: {}, scene: 'props',
    fig: "K pada skala logaritma",
  },
  {
    kicker: '7.7', title: "Konsentrasi kesetimbangan", sub: "tabel ICE",
    body: `
      <p class="lede">Jika <i>K</i> dan jumlah awal diketahui, <b>tabel ICE</b> (initial, change, equilibrium: awal, perubahan, setimbang) dapat dipakai untuk menentukan jumlah zat saat setimbang.</p>
      <p>Percobaan 1 pada 7.4 dimulai dengan masing-masing ${HX[0][0].toFixed(3)} M ${H2} dan ${I2}. Misalkan <i>x</i> M ${H2} bereaksi; koefisien menentukan perubahannya:</p>
      <table class="data">
        <tr><th></th><th>${H2}</th><th>${I2}</th><th>2HI</th></tr>
        <tr><td>I</td><td>${HX[0][0].toFixed(3)}</td><td>${HX[0][1].toFixed(3)}</td><td>0</td></tr>
        <tr><td>C</td><td>−<i>x</i></td><td>−<i>x</i></td><td>+2<i>x</i></td></tr>
        <tr><td>E</td><td>${HX[0][0].toFixed(3)} − <i>x</i></td><td>${HX[0][1].toFixed(3)} − <i>x</i></td><td>2<i>x</i></td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}${M.HI.K} &= \frac{(2x)^2}{(${HX[0][0].toFixed(3)} - x)^2} \\ \frac{2x}{${HX[0][0].toFixed(3)} - x} &= \sqrt{${M.HI.K}} = ${f(ice.rootK, 3)} \\ x &= ${f(ice.x, 4)}\end{aligned}`)}</div>
      <p>Jadi [${H2}] = [${I2}] = ${p3(eh)} M dan [HI] = ${p3(ec)} M, sesuai nilai yang diukur pada 7.4.</p>
      <p><b>Ketika <i>K</i> kecil.</b> ${N2O4}(g) ⇌ 2${NO2}(g), <i>K</i><sub>c</sub> = ${sci(M.SMALL.K)}, dari ${M.SMALL.n0.toFixed(2)} M ${N2O4}: 4<i>x</i><sup>2</sup>/(${M.SMALL.n0.toFixed(2)} − <i>x</i>) = <i>K</i>. Hanya sedikit yang bereaksi, sehingga ${M.SMALL.n0.toFixed(2)} − <i>x</i> ≈ ${M.SMALL.n0.toFixed(2)}: <i>x</i> ≈ ${tex.inline(String.raw`\sqrt{${sciT(M.SMALL.K)}/4}`)} = ${f(M.SMALL.xApprox, 4)}. Itu ${f(M.SMALL.pct, 1)}% dari ${M.SMALL.n0.toFixed(2)}, cukup kecil untuk diterima (jawaban eksaknya ${f(M.SMALL.xExact, 4)}).</p>`,
    cam: { target: [ST.hi + 2.6, -5.2, 0], az: -6, el: 3, dist: 19 }, lit: 'change', look: {}, scene: 'ice',
    fig: "Awal, perubahan, setimbang",
  },
  {
    kicker: '7.8', title: "Membayangkan kesetimbangan", sub: "menghitung partikel",
    body: `
      <p class="lede">Diagram partikel dalam kotak tertutup dapat dibaca seperti data: hitung tiap jenis partikel lalu hitung <i>Q</i>.</p>
      <p>Untuk A<sub>2</sub>(g) + B<sub>2</sub>(g) ⇌ 2AB(g), <i>Q</i> = [AB]²/([A<sub>2</sub>][B<sub>2</sub>]). Setiap konsentrasi adalah jumlah partikel dibagi volume. Karena jumlah molekul di kedua ruas sama, volume saling meniadakan, sehingga jumlah partikel bisa langsung dimasukkan:</p>
      <table class="data">
        <tr><th></th><th>A<sub>2</sub></th><th>B<sub>2</sub></th><th>AB</th><th><i>Q</i></th></tr>
        ${M.PART.boxes.map((b, k) => `<tr><td>${['start', 'equilibrium', "campuran lain"][k]}</td><td>${b[0]}</td><td>${b[1]}</td><td>${b[2]}</td><td>${M.qPart(b)}</td></tr>`).join('')}
      </table>
      <p>Kotak tengah berada dalam keadaan setimbang: ${M.PART.boxes[1][2]}²/(${M.PART.boxes[1][0]} × ${M.PART.boxes[1][1]}) = ${M.K_PART} = <i>K</i>. Setiap kotak berisi ${2 * M.PART.boxes[0][0]} atom A dan ${2 * M.PART.boxes[0][1]} atom B yang sama, dengan susunan berbeda.</p>
      <p>Kotak kiri (<i>Q</i> = 0 &lt; <i>K</i>) akan membentuk AB. Kotak kanan (<i>Q</i> = ${M.qPart(M.PART.boxes[2])} &gt; <i>K</i>) akan mengubah AB kembali menjadi A<sub>2</sub> dan B<sub>2</sub>, kehilangan satu pasang AB demi satu pasang, sampai sama dengan kotak tengah.</p>
      <p>Diagram pada keadaan setimbang selalu menunjukkan partikel reaktan maupun produk; jumlah masing-masing mencerminkan besarnya <i>K</i>.</p>`,
    cam: { target: [ST.part, 0, 0], az: 6, el: 12, dist: 37 }, lit: 'equil', look: {}, scene: 'part',
    fig: "A₂ + B₂ ⇌ 2AB, dihitung",
  },
  {
    kicker: '7.9', title: "Asas Le Châtelier", sub: "kesetimbangan melawan balik",
    body: `
      <p class="lede"><b>Asas Le Châtelier</b>: jika sistem dalam keadaan setimbang diganggu, sistem bergeser ke arah yang sebagian meniadakan gangguan itu.</p>
      <p>${N2O4}(g) ⇌ 2${NO2}(g) memiliki Δ<i>H</i>° = +57.2 kJ/mol: reaksi ke kanan bersifat endotermik. ${NO2} berwarna cokelat dan ${N2O4} tak berwarna, sehingga setiap pergeseran tampak sebagai perubahan warna. Gambar menerapkan tiga gangguan (M):</p>
      <table class="data">
        <tr><th>gangguan</th><th>pergeseran</th><th>[${N2O4}], [${NO2}] baru</th></tr>
        <tr><td>tambah ${NO2}</td><td>ke arah ${N2O4}</td><td>${f(NS.s1[0], 3)}, ${f(NS.s1[1], 3)}</td></tr>
        <tr><td>volume dijadikan setengah</td><td>ke arah molekul gas lebih sedikit: ${N2O4}</td><td>${f(NS.s2[0], 3)}, ${f(NS.s2[1], 3)}</td></tr>
        <tr><td>naikkan suhu</td><td>ke arah endotermik: ${NO2}</td><td>${f(NS.s3[0], 3)}, ${f(NS.s3[1], 3)}</td></tr>
      </table>
      <p>${NO2} yang ditambahkan hanya terpakai sebagian: [${NO2}] menetap di atas nilai awalnya. Volume yang dijadikan setengah menggandakan kedua konsentrasi, lalu pergeseran mengurangi sebagian kepadatan berlebih itu.</p>
      <p>Gangguan lain:</p>
      <table class="data">
        <tr><td>mengurangi produk, atau menambah reaktan</td><td>bergeser ke arah produk</td></tr>
        <tr><td>menurunkan suhu</td><td>bergeser ke arah eksotermik</td></tr>
        <tr><td>menambah katalis</td><td>tidak bergeser; kesetimbangan tercapai lebih cepat</td></tr>
        <tr><td>menambah gas inert pada volume tetap</td><td>tidak bergeser; tidak ada konsentrasi yang berubah</td></tr>
        <tr><td>mengubah volume ketika kedua ruas memiliki mol gas yang sama</td><td>tidak bergeser</td></tr>
      </table>`,
    cam: { target: [ST.stress + 2.7, 2.2, 0], az: -6, el: 3, dist: 22 }, lit: 'no2', look: {}, scene: 'stress',
    fig: "Tiga gangguan, tiga pergeseran",
  },
  {
    kicker: '7.10', title: "Le Châtelier melalui Q", sub: "gangguan menggeser Q atau K, dan sistem mengikutinya",
    body: `
      <p class="lede">Setiap pergeseran pada 7.9 adalah aturan pada 7.3: gangguan membuat <i>Q</i> ≠ <i>K</i>, dan reaksi berjalan sampai keduanya sama lagi.</p>
      <p>Untuk ${N2O4} ⇌ 2${NO2}, <i>Q</i> = [${NO2}]²/[${N2O4}], dan <i>K</i> = ${M.NO.K1.toFixed(2)} pada suhu awal.</p>
      <table class="data">
        <tr><th>gangguan</th><th><i>Q</i> sesaat setelahnya</th><th><i>K</i></th><th>jadi</th></tr>
        <tr><td>tambah ${NO2}</td><td>${f(NS.s1in[1], 2)}²/${f(NS.s1in[0], 2)} = ${f(M.Qno(...NS.s1in), 2)}</td><td>${M.NO.K1.toFixed(2)}</td><td><i>Q</i> &gt; <i>K</i>: ke kiri</td></tr>
        <tr><td>volume dijadikan setengah</td><td>${f(M.Qno(...NS.s2in), 2)}</td><td>${M.NO.K1.toFixed(2)}</td><td><i>Q</i> &gt; <i>K</i>: ke kiri</td></tr>
        <tr><td>dipanaskan</td><td>${f(M.Qno(...NS.s2), 2)}</td><td>${M.NO.K2.toFixed(2)}</td><td><i>Q</i> &lt; <i>K</i>: ke kanan</td></tr>
      </table>
      <p>Volume yang dijadikan setengah menggandakan setiap konsentrasi. Pembilang dikuadratkan dan penyebut tidak, sehingga <i>Q</i> menjadi dua kali lipat: (2[${NO2}])²/(2[${N2O4}]) = 2<i>Q</i>.</p>
      <p>Mengubah konsentrasi atau volume mengubah <i>Q</i> tetapi tidak <i>K</i>. Hanya perubahan suhu yang mengubah <i>K</i>. Di sini pemanasan menaikkan <i>K</i>, karena reaksi ke kanan bersifat endotermik. Pada reaksi eksotermik, pemanasan menurunkan <i>K</i>.</p>`,
    cam: { target: [ST.stress + 2.7, -3.95, 0], az: -6, el: 3, dist: 22 }, lit: 'qno', look: {}, scene: 'qk',
    fig: "Q terdorong dari K, lalu kembali",
  },
  {
    kicker: '7.11', title: "Kesetimbangan kelarutan", sub: "hasil kali kelarutan, Ksp",
    body: `
      <p class="lede">Dalam <b>larutan jenuh</b>, zat padat melarut secepat ion-ionnya bergabung kembali padanya. Tetapan kesetimbangannya adalah <b>hasil kali kelarutan</b>, <i>K</i><sub>sp</sub>.</p>
      <p>AgCl(s) ⇌ ${AG}(aq) + ${CL}(aq). Zat padat tidak dimasukkan ke dalam persamaan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_{sp} &= [\mathrm{Ag^+}][\mathrm{Cl^-}] \\ &= ${sciT(M.KSP.AgCl)}\ \ \text{at }25\,{}^\circ\mathrm{C}\end{aligned}`)}</div>
      <p><b>Kelarutan molar</b> <i>s</i> adalah mol zat padat yang larut per liter. Setiap mol AgCl menghasilkan satu ${AG} dan satu ${CL}, sehingga <i>s</i>² = <i>K</i><sub>sp</sub> dan <i>s</i> = ${sci(M.S_AGCL, 3)} M.</p>
      <p><b>Perbandingan berbeda.</b> Ag<sub>2</sub>CrO<sub>4</sub>(s) ⇌ 2${AG}(aq) + CrO<sub>4</sub><sup>2−</sup>(aq), <i>K</i><sub>sp</sub> = ${sci(M.KSP.Ag2CrO4)}. Dengan [CrO<sub>4</sub><sup>2−</sup>] = <i>s</i> dan [${AG}] = 2<i>s</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}(2s)^2 s = 4s^3 &= ${sciT(M.KSP.Ag2CrO4)} \\ s &= ${sciT(M.S_AG2CRO4, 2)}\ \mathrm{M}\end{aligned}`)}</div>
      <p>Ag<sub>2</sub>CrO<sub>4</sub> memiliki <i>K</i><sub>sp</sub> lebih kecil tetapi lebih banyak larut. Urutkan kelarutan menurut <i>K</i><sub>sp</sub> hanya untuk garam dengan perbandingan ion yang sama; jika tidak, bandingkan <i>s</i>.</p>
      <p>Sebaliknya juga bisa: kelarutan yang terukur memberikan <i>K</i><sub>sp</sub>.</p>`,
    cam: { target: [ST.sat - 2.1, 0.2, 0], az: 10, el: 16, dist: 19 }, lit: 'ions', look: {}, scene: 'sat',
    fig: "AgCl jenuh",
  },
  {
    kicker: '7.12', title: "Efek ion senama", sub: "ion yang sudah ada menurunkan kelarutan",
    body: `
      <p class="lede">Garam kurang larut dalam larutan yang sudah mengandung salah satu ionnya.</p>
      <p>Larutkan AgCl dalam NaCl ${M.KSP.NaCl.toFixed(2)} M, bukan dalam air. ${CL} dari NaCl mendorong AgCl(s) ⇌ ${AG} + ${CL} ke arah zat padat, seperti yang diperkirakan Le Châtelier. <i>K</i><sub>sp</sub> tidak berubah; kelarutannya yang berubah:</p>
      <table class="data">
        <tr><th></th><th>I</th><th>C</th><th>E</th></tr>
        <tr><td>[${AG}]</td><td>0</td><td>+<i>s</i></td><td><i>s</i></td></tr>
        <tr><td>[${CL}]</td><td>${M.KSP.NaCl.toFixed(2)}</td><td>+<i>s</i></td><td>${M.KSP.NaCl.toFixed(2)} + <i>s</i></td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}${sciT(M.KSP.AgCl)} &= s\,(${M.KSP.NaCl.toFixed(2)} + s) \approx ${M.KSP.NaCl.toFixed(2)}\,s \\ s &= ${sciT(M.S_COMMON)}\ \mathrm{M}\end{aligned}`)}</div>
      <p><i>s</i> sangat kecil sehingga ${M.KSP.NaCl.toFixed(2)} + <i>s</i> ≈ ${M.KSP.NaCl.toFixed(2)}. Dalam air <i>s</i> = ${sci(M.S_AGCL, 2)} M, sehingga ion senama menurunkan kelarutan sekitar ${Math.round(M.COMMON_RATIO / 100) * 100} kali.</p>
      <p>Pada gambar, gelas kimia di kanan penuh dengan ${CL} dan Na<sup>+</sup>, dan ${AG} yang lepas dari kristal segera tertangkap lagi.</p>`,
    cam: { target: [ST.sat, 0.2, 0], az: 0, el: 14, dist: 28 }, lit: 'common', look: {}, scene: 'common',
    fig: "AgCl dalam air dan dalam NaCl",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const conc = c => { const t = M.boxT(c), [a, b] = M.abConc(AB.total, 0, t); return { t, a, b }; };
const dirQ = (c, k) => { const t = M.dirT(c), y = M.abConc(...M.DIR.starts[k], t); return [['t', `${f(t, 1)} s`], ['[A]', `${f(y[0], 3)} M`], ['[B]', `${f(y[1], 3)} M`], ['Q', f(M.Qab(y), 3)], ["maju − balik", `${f(M.rateF(y[0]) - M.rateR(y[1]), 3)} M/s`]]; };
const hiF = k => s => { const y = M.HI_RUNS[k](M.hiT(s.c)); return [['[H₂]', `${f(y[0], 4)} M`], ['[I₂]', `${f(y[1], 4)} M`], ['[HI]', `${f(y[2], 4)} M`], ["Qc", y[0] * y[1] > 1e-9 ? f(M.kFrom(y), 1) : '∞'], ["Kc", `${M.HI.K}`]]; };
const noF = s => { const t = M.noT(s.c), [n, d, K] = M.noAt(t); return [['t', `${f(t, 1)} s`], ['[N₂O₄]', `${f(n, 3)} M`], ['[NO₂]', `${f(d, 3)} M`], ['Q', f(M.Qno(n, d), 3)], ['K', f(K)]]; };
const magF = k => () => { const K = M.MAG.Ks[k], b = M.magB(K); return [['K', ['9', '1', '1/9'][k]], ['B', `${b}`], ['A', `${M.MAG.N - b}`], ['B/A', f(b / (M.MAG.N - b), 3)]]; };
const partF = k => () => { const b = M.PART.boxes[k]; return [['A₂', `${b[0]}`], ['B₂', `${b[1]}`], ['AB', `${b[2]}`], ["Q = AB²/(A₂·B₂)", `${M.qPart(b)}`], ['K', `${M.K_PART}`]]; };
const sciP = (x, n = 2) => sci(x, n).replace(/<sup>(.*?)<\/sup>/, (_, e) => e.replace(/[−\d]/g, ch => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['−0123456789'.indexOf(ch)]));
export const PLATES = {
  box: { text: `Kotak tertutup: tidak ada yang masuk atau keluar, sehingga molekul ${AB.N} hanya bisa berubah satu menjadi yang lain. Sistem tertutup memungkinkan reaksi reversibel mencapai kesetimbangan.`, facts: s => { const t = M.boxT(s.c), nb = M.countB(t); return [['t', `${f(t, 1)} s`], ['A', `${AB.N - nb}`], ['B', `${nb}`]]; } },
  molA: { text: "Molekul A, sang reaktan. Masing-masing berubah menjadi B secara acak, dengan peluang sebanding dengan kf; makin banyak A, makin cepat B terbentuk.", facts: s => { const { a } = conc(s.c); return [['[A]', `${f(a, 3)} M`], ["laju maju kf[A]", `${f(M.rateF(a), 3)} M/s`]]; } },
  molB: { text: "Molekul B, sang produk. Masing-masing berubah kembali menjadi A dengan peluang sebanding dengan kr. Molekul yang baru berubah membesar sesaat.", facts: s => { const { b } = conc(s.c); return [['[B]', `${f(b, 3)} M`], ["laju balik kr[B]", `${f(M.rateR(b), 3)} M/s`]]; } },
  conc: { text: "[A] turun dan [B] naik sampai keduanya mendatar pada garis putus-putus. Pada kesetimbangan keduanya tetap konstan tetapi tidak sama.", facts: s => { const { t, a, b } = conc(s.c); return [['t', `${f(t, 1)} s`], ['[A]', `${f(a, 3)} M`], ['[B]', `${f(b, 3)} M`], ["saat setimbang", `${f(AE)} M, ${f(BE)} M`]]; } },
  rates: { text: "Laju ke depan kf[A] turun saat A terpakai; laju balik kr[B] naik saat B bertambah. Di titik temunya tidak ada lagi perubahan bersih: kesetimbangan.", facts: s => { const { a, b } = conc(s.c); return [['forward', `${f(M.rateF(a), 3)} M/s`], ['reverse', `${f(M.rateR(b), 3)} M/s`], ["saat setimbang", `masing-masing ${f(M.RATE_EQ, 3)} M/s`]]; } },
  run1: { text: "Percobaan 1 dimulai dengan sebagian besar A. Laju ke depan lebih besar, sehingga B terbentuk, sampai kedua laju sama.", facts: s => dirQ(s.c, 0) },
  run2: { text: "Percobaan 2 dimulai dengan sebagian besar B. Laju balik lebih besar, sehingga A terbentuk. Hasil akhirnya sama dengan percobaan 1.", facts: s => dirQ(s.c, 1) },
  kline: { text: `K, nilai yang dimiliki Q saat setimbang: ${M.K_AB} untuk reaksi ini pada suhu ini. Di bawah garis Q < K dan reaksi berjalan ke depan; di atasnya, berbalik.`, facts: () => [["K = kf/kr", `${M.K_AB}`], ["[B]/[A] saat setimbang", `${f(BE)}/${f(AE)}`]] },
  exp1: { text: "Percobaan 1: H₂ dan I₂ sama banyak, tanpa HI. HI terbentuk sampai Q mencapai K.", facts: hiF(0) },
  exp2: { text: "Percobaan 2: H₂ dua kali lebih banyak daripada I₂. Hampir semua I₂ terpakai, tetapi K yang dihasilkan sama.", facts: hiF(1) },
  exp3: { text: "Percobaan 3: HI saja. Q mula-mula tak hingga dan reaksi berjalan berbalik, menuju K yang sama.", facts: hiF(2) },
  ice: { text: "Percobaan 1 terhadap waktu. H₂ dan I₂ turun bersama (awal sama, koefisien sama); HI naik dua kali lebih cepat.", facts: s => { const y = M.HI_RUNS[0](M.hiT(s.c)); return [["[H₂] = [I₂]", `${f(y[0], 4)} M`], ['[HI]', `${f(y[2], 4)} M`]]; } },
  change: { text: "Baris C pada tabel ICE: H₂ dan I₂ masing-masing berkurang x, dan HI bertambah 2x, menurut koefisien 1 : 1 : 2.", facts: () => [['x', `${f(ice.x, 4)} M`], ['2x', `${f(2 * ice.x, 4)} M`], ["[H₂] saat setimbang", `${f(eh, 4)} M`]] },
  bigK: { text: "K = 9: B sembilan kali lebih banyak daripada A saat setimbang. Produk lebih disukai.", facts: magF(0) },
  oneK: { text: "K = 1: A dan B sama banyak saat setimbang.", facts: magF(1) },
  smallK: { text: "K = 1/9: A sembilan kali lebih banyak daripada B. Reaktan lebih disukai, tetapi selalu ada sedikit produk.", facts: magF(2) },
  step1: { text: "Reaksi (1), A ⇌ B. Panahnya adalah log K₁: membalik reaksi membalik tandanya, menggandakan reaksi menggandakannya.", facts: () => [['K₁', sciP(M.PROPS.K1)], ["log K₁", f(Math.log10(M.PROPS.K1))]] },
  step2: { text: "Reaksi (2), B ⇌ C, atau salinan kedua reaksi (1). Ditambahkan setelah reaksi (1).", facts: () => [['K₂', sciP(M.PROPS.K2)], ["log K₂", f(Math.log10(M.PROPS.K2))]] },
  overall: { text: "Reaksi keseluruhan. Pada skala logaritmik, K-nya adalah jumlah panah di atasnya: menjumlahkan reaksi berarti mengalikan K-nya.", facts: s => [['now', ["A ⇌ C: K₁K₂", "B ⇌ A: 1/K₁", "2A ⇌ 2B: K₁²"][M.propPhase(s.c)]], ['K', [f(M.K_SUM), sciP(M.K_REV), sciP(M.K_POW)][M.propPhase(s.c)]]] },
  start: { text: "Hanya A₂ dan B₂: Q = 0, lebih kecil dari K, sehingga AB akan terbentuk.", facts: partF(0) },
  equil: { text: "Pada kesetimbangan: jumlah partikel yang memberi Q = K. Molekul tetap bereaksi, tetapi AB terbentuk secepat ia terurai.", facts: partF(1) },
  other: { text: "Atom yang sama dengan AB lebih banyak daripada saat kesetimbangan: Q > K, sehingga AB akan terurai menjadi A₂ dan B₂.", facts: partF(2) },
  n2o4: { text: "N₂O₄, tak berwarna. Jumlahnya bertambah saat NO₂ ditambahkan dan saat volume dibagi dua; jumlahnya berkurang saat campuran dipanaskan.", facts: noF },
  no2: { text: "NO₂, cokelat. Dua terbentuk dari tiap N₂O₄, dengan menyerap kalor. Setiap gangguan mengubahnya, dan sistem membatalkan sebagian perubahan itu.", facts: noF },
  qno: { text: "Q = [NO₂]²/[N₂O₄]. Menambah NO₂ atau membagi dua volume membuat Q melampaui K; reaksi lalu berjalan ke arah sebaliknya sampai Q = K.", facts: noF },
  kno: { text: "K tidak berubah oleh perubahan konsentrasi dan volume. Pemanasan menaikkannya, karena reaksi ke kanan bersifat endoterm; lalu Q lebih kecil dari K dan lebih banyak NO₂ terbentuk.", facts: () => [["K sebelum pemanasan", f(M.NO.K1)], ["K setelah pemanasan", f(M.NO.K2)], ['ΔH°', "+57.2 kJ/mol"]] },
  beaker: { text: "AgCl jenuh dalam air murni: padatan di dasar, ion dalam larutan, melarut dan mengendap dengan laju yang sama.", facts: () => [["Ksp", sciP(M.KSP.AgCl)], ["kelarutan molar", `${sciP(M.S_AGCL, 3)} M`]] },
  solid: { text: "AgCl padat, kisi ionik. \"Konsentrasi\"-nya tidak pernah berubah, sehingga tidak dimasukkan ke dalam Ksp; berapa pun jumlah padatannya boleh, asalkan ada.", facts: () => [["Ksp = [Ag⁺][Cl⁻]", sciP(M.KSP.AgCl)]] },
  ions: { text: "Ag⁺ (biru) dan Cl⁻ (merah) dalam larutan. Ion meninggalkan kristal dan ion lain kembali menempel; dalam larutan jenuh kedua laju itu sama.", facts: () => [["[Ag⁺] = [Cl⁻] = s", `${sciP(M.S_AGCL, 3)} M`], ['[Ag⁺][Cl⁻]', sciP(M.KSP.AgCl)]] },
  beaker2: { text: "AgCl jenuh dalam NaCl 0.10 M. Ksp sama, AgCl yang larut jauh lebih sedikit.", facts: () => [["Ksp", sciP(M.KSP.AgCl)], ['solubility', `${sciP(M.S_COMMON)} M`]] },
  solid2: { text: "AgCl padat dalam larutan NaCl. Lebih sedikit ionnya yang lepas, karena setiap Ag⁺ yang lepas segera bertemu Cl⁻.", facts: () => [["kelarutan di sini", `${sciP(M.S_COMMON)} M`], ["dalam air", `${sciP(M.S_AGCL)} M`]] },
  ions2: { text: "Ion Ag⁺ yang sedikit. Dengan [Cl⁻] tetap sekitar 0.10 M oleh NaCl, [Ag⁺] harus sama dengan Ksp/0.10.", facts: () => [["[Ag⁺] = Ksp/[Cl⁻]", `${sciP(M.S_COMMON)} M`]] },
  common: { text: "Na⁺ (abu-abu) dan Cl⁻ dari NaCl yang larut. Cl⁻ adalah ion senama; Na⁺ tidak berperan.", facts: () => [['[Cl⁻]', `${M.KSP.NaCl.toFixed(2)} M`], ["penurunan kelarutan", `sekitar ${Math.round(M.COMMON_RATIO / 100) * 100}×`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/equilibrium.mjs
