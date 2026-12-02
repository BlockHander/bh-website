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
    kicker: "Bab 7", title: "Keseimbangan", sub: "ke depan dan ke belakang, seimbang",
    body: `
      <p class="lede">Banyak tindak balas tidak berlangsung hingga selesai. Tindak balas itu berlaku dalam kedua-dua arah serentak, dan mencapai kestabilan apabila kedua-dua arah berkadar sama: suatu <b>keseimbangan kimia</b>.</p>
      <p>Kotak itu mengandungi ${AB.N} molekul yang pada mulanya A (biru). A bertukar menjadi B (merah), dan B bertukar kembali menjadi A: A ⇌ B. Pada mulanya hanya tindak balas ke hadapan yang boleh berlaku. Apabila B bertambah, tindak balas songsang menjadi lebih laju, sehingga A menjadi B sama kerap dengan B menjadi A.</p>
      <p>Sejak itu bilangan molekul hampir tidak berubah, kira-kira ${AB.N * AE} A kepada ${AB.N * BE} B, namun setiap molekul masih bertukar. Tiada apa yang kelihatan berbeza dari luar, tetapi tindak balas tidak berhenti.</p>
      <p>Bab ini menghuraikan keseimbangan, mengukurnya dengan <i>Q</i> dan <i>K</i>, mengira kuantiti pada keseimbangan, meramalkan bagaimana keseimbangan bertindak balas terhadap gangguan, dan menerapkan idea yang sama pada garam yang larut dalam air.</p>`,
    cam: { target: [ST.box + 0.9, -0.3, 0], az: 12, el: 9, dist: 39 }, lit: 'molB', look: {}, scene: 'box',
    fig: "A ⇌ B dalam kotak tertutup",
  },
  {
    kicker: '7.1', title: "Keseimbangan bersifat dinamik", sub: "kadar sama, jumlah malar",
    body: `      <p class="lede">Proses berbalik mencapai <b>keseimbangan</b> apabila kadar tindak balas ke depan dan kadar tindak balas songsang adalah sama. Kuantiti bahan kemudian kekal malar, walaupun kedua-dua proses masih berlangsung.</p>
      <p>Air dalam botol tertutup menyejat dan memeluwap; garam dalam larutan tepu melarut dan memendak; gas di atas cecair melarut dan terlepas. Setiap satu mencapai keadaan mantap hanya dalam sistem tertutup, tempat tiada apa yang boleh keluar.</p>
      <p>Dalam rajah, A ⇌ B berlaku ke depan pada kadar <i>k</i><sub>f</sub>[A] dan berbalik pada kadar <i>k</i><sub>r</sub>[B], dengan</p>
      <table class="data">
        <tr><th><i>k</i><sub>f</sub></th><td>${AB.kf.toFixed(2)} s<sup>−1</sup></td><th><i>k</i><sub>r</sub></th><td>${AB.kr.toFixed(2)} s<sup>−1</sup></td></tr>
      </table>
      <p>Pada <i>t</i> = 0, [A] = ${AB.total.toFixed(2)} M dan [B] = 0: kadar ke depan ialah ${f(M.rateF(AB.total), 3)} M/s dan kadar songsang 0. Apabila A habis digunakan, kadar ke depan menurun; apabila B terkumpul, kadar songsang meningkat. Kedua-duanya bertemu pada ${f(M.RATE_EQ, 3)} M/s, dengan [A] = ${f(AE)} M dan [B] = ${f(BE)} M.</p>
      <p>Yang sama ialah <i>kadar</i>, bukan <i>kepekatan</i>: di sini B tiga kali ganda lebih banyak daripada A. Pada keseimbangan, setiap bahan tindak balas dan hasil hadir, dan sifat yang boleh diperhatikan (warna, tekanan, jisim pepejal) tidak lagi berubah.</p>`,
    cam: { target: [ST.box + 1.2, -0.6, 0], az: -6, el: 3, dist: 38 }, lit: 'rates', look: {}, scene: 'box',
    fig: "Kadar bertemu, kepekatan menjadi mendatar",
  },
  {
    kicker: '7.2', title: "Arah tindak balas berlaku", sub: "arah yang lebih laju menang, sehingga kadar menjadi sama",
    body: `
      <p class="lede">Jika kadar ke hadapan lebih besar daripada kadar songsang, bahan tindak balas secara keseluruhan ditukar kepada hasil. Jika kadar songsang lebih besar, hasil ditukar kepada bahan tindak balas. Jika sama, tiada perubahan bersih: sistem berada pada keseimbangan.</p>
      <p>Rajah menjalankan tindak balas yang sama dua kali, dari arah bertentangan:</p>
      <table class="data">
        <tr><th></th><th>[A]<sub>0</sub> (M)</th><th>[B]<sub>0</sub> (M)</th><th>kadar ke hadapan</th><th>kadar songsang</th><th>perubahan bersih</th></tr>
        <tr><td>larian 1</td><td>${S1[0]}</td><td>${S1[1]}</td><td>${f(M.rateF(S1[0]), 3)}</td><td>${f(M.rateR(S1[1]), 3)}</td><td>A → B</td></tr>
        <tr><td>larian 2</td><td>${S2[0]}</td><td>${S2[1]}</td><td>${f(M.rateF(S2[0]), 3)}</td><td>${f(M.rateR(S2[1]), 3)}</td><td>B → A</td></tr>
      </table>
      <p>Kadar dalam M/s. Larian 1 menghasilkan B, larian 2 menghasilkan A, dan kedua-duanya berakhir pada [A] = ${f(AE)} M dan [B] = ${f(BE)} M. Keseimbangan yang sama dicapai dari kedua-dua arah, selagi atom yang sama berada dalam isi padu yang sama pada suhu yang sama.</p>
      <p>Pada graf kepekatan–masa, keseimbangan ialah tempat setiap lengkung menjadi mendatar. Lengkung tidak semestinya bertemu: persilangan hanya menandakan saat dua kepekatan kebetulan sama.</p>`,
    cam: { target: [ST.dir + 2.5, 2.3, 0], az: -6, el: 3, dist: 22 }, lit: 'run2', look: {}, scene: 'dir',
    fig: "Dua larian, satu keseimbangan",
  },
  {
    kicker: '7.3', title: "Hasil bahagi tindak balas dan K", sub: "kedudukan campuran, dan arah tujunya",
    body: `
      <p class="lede">Bagi tindak balas <i>a</i>A + <i>b</i>B ⇌ <i>c</i>C + <i>d</i>D, <b>hasil bahagi tindak balas</b> ialah hasil dibahagi bahan tindak balas, setiap satu dinaikkan kepada pekalinya:</p>
      <div class="eq">${tex(String.raw`Q_c = \frac{[\mathrm{C}]^c[\mathrm{D}]^d}{[\mathrm{A}]^a[\mathrm{B}]^b}`)}</div>
      <p><i>Q</i> boleh dikira pada bila-bila masa. Pada keseimbangan, ia mengambil nilai tetap, iaitu <b>pemalar keseimbangan</b> <i>K</i>, yang hanya bergantung pada tindak balas dan suhu. Bagi gas, tekanan separa memberikan <i>Q</i><sub>p</sub> dan <i>K</i><sub>p</sub>.</p>
      <p><b>Pepejal tulen dan cecair tulen tidak dimasukkan</b>, begitu juga air sebagai pelarut: kepekatannya tidak berubah. Bagi CaCO<sub>3</sub>(s) ⇌ CaO(s) + CO<sub>2</sub>(g), <i>K</i><sub>c</sub> = [CO<sub>2</sub>] dan <i>K</i><sub>p</sub> = <i>P</i><sub>CO<sub>2</sub></sub>.</p>
      <p>Membandingkan <i>Q</i> dengan <i>K</i> menunjukkan arah tuju sesuatu campuran:</p>
      <table class="data">
        <tr><td><i>Q</i> &lt; <i>K</i></td><td>hasil terlalu sedikit: bersih ke hadapan</td></tr>
        <tr><td><i>Q</i> &gt; <i>K</i></td><td>hasil terlalu banyak: bersih songsang</td></tr>
        <tr><td><i>Q</i> = <i>K</i></td><td>pada keseimbangan: tiada perubahan bersih</td></tr>
      </table>
      <p>Dalam rajah (skala log), larian 1 bermula pada <i>Q</i> = ${S1[1]}/${S1[0]} = ${f(M.Qab(S1), 3)} dan meningkat; larian 2 bermula pada ${f(M.Qab(S2), 0)} dan menurun. Kedua-duanya berhenti pada <i>K</i> = [B]/[A] = ${M.K_AB}. Nilai <i>K</i> ditulis tanpa unit.</p>`,
    cam: { target: [ST.dir + 2.5, -3.4, 0], az: -6, el: 3, dist: 22 }, lit: 'kline', look: {}, scene: 'q',
    fig: "Q bergerak ke K",
  },
  {
    kicker: '7.4', title: "Mengira K", sub: "daripada kuantiti yang diukur pada keseimbangan",
    body: `
      <p class="lede">Ukur setiap kepekatan (atau tekanan separa) apabila sistem berada pada keseimbangan, masukkan ke dalam ungkapan, dan hasilnya ialah <i>K</i>.</p>
      <p>H<sub>2</sub>(g) + I<sub>2</sub>(g) ⇌ 2HI(g) pada 430 °C, tiga eksperimen dengan permulaan berbeza (M):</p>
      <table class="data">
        <tr><th></th><th>mula [${H2}], [${I2}], [HI]</th><th>keseimbangan [${H2}], [${I2}], [HI]</th><th><i>K</i><sub>c</sub></th></tr>
        ${HX.map((e, k) => `<tr><td>${k + 1}</td><td>${e.map(v => v.toFixed(3)).join(', ')}</td><td>${HT[k].join(', ')}</td><td>${f(M.kFrom(HT[k]), 1)}</td></tr>`).join('')}
      </table>
      <p>Bagi eksperimen 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_c &= \frac{[\mathrm{HI}]^2}{[\mathrm{H_2}][\mathrm{I_2}]} \\ &= \frac{(${HT[0][2]})^2}{(${HT[0][0]})(${HT[0][1]})} = ${f(M.kFrom(HT[0]), 1)}\end{aligned}`)}</div>
      <p>Setiap eksperimen memberikan <i>K</i> yang sama, mengikut kejituan data, walau apa pun kuantiti permulaan, malah bermula daripada HI sahaja. Bar pada rajah menetap pada nilai ini.</p>
      <p><b>Daripada tekanan.</b> Kelalang ${N2O4} dan ${NO2} pada keseimbangan mempunyai <i>P</i><sub>NO<sub>2</sub></sub> = ${M.KP_EX.pNO2} atm dan <i>P</i><sub>N<sub>2</sub>O<sub>4</sub></sub> = ${M.KP_EX.pN2O4} atm, maka <i>K</i><sub>p</sub> = ${M.KP_EX.pNO2}²/${M.KP_EX.pN2O4} = ${f(M.KP_EX.Kp)}.</p>`,
    cam: { target: [ST.hi + 2.7, 2.1, 0], az: -14, el: 10, dist: 21 }, lit: 'exp3', look: {}, scene: 'hi',
    fig: "Tiga permulaan, satu K",
  },
  {
    kicker: '7.5', title: "Magnitud K", sub: "pihak mana yang diutamakan",
    body: `
      <p class="lede"><i>K</i> yang besar bermakna hasil lebih digemari pada keseimbangan; <i>K</i> yang kecil bermakna bahan tindak balas lebih digemari.</p>
      <p>Bagi A ⇌ B, <i>K</i> = [B]/[A] ialah nisbah molekul pada keseimbangan. Setiap kotak mengandungi ${M.MAG.N}:</p>
      <table class="data">
        <tr><th><i>K</i></th>${M.MAG.Ks.map((K, k) => `<td>${['9', '1', '1/9'][k]}</td>`).join('')}</tr>
        <tr><th>B : A</th>${M.MAG.Ks.map(K => `<td>${M.magB(K)} : ${M.MAG.N - M.magB(K)}</td>`).join('')}</tr>
      </table>
      <p>Molekul terus bertukar tempat, satu A kepada satu B, jadi nisbah itu kekal. Nilai <i>K</i> sebenar merangkumi julat yang jauh lebih luas:</p>
      <table class="data">
        <tr><th>tindak balas, 25 °C</th><th><i>K</i></th></tr>
        ${M.BIG.map(r => `<tr><td>${r.eq}</td><td>≈ 10<sup>${r.log10K < 0 ? '−' : ''}${Math.abs(Math.round(r.log10K))}</sup></td></tr>`).join('')}
        <tr><td>AgCl(s) ⇌ ${AG}(aq) + ${CL}(aq)</td><td>${sci(M.KSP.AgCl)}</td></tr>
      </table>
      <p>Apabila <i>K</i> ≫ 1, tindak balas berlangsung hampir selesai; apabila <i>K</i> ≪ 1, hampir tiada hasil terbentuk.</p>
      <p><i>K</i> tidak menyatakan apa-apa tentang kelajuan. Hidrogen dan oksigen boleh bercampur selama bertahun-tahun; <i>K</i> hanya menunjukkan di mana ia akan berakhir.</p>`,
    cam: { target: [ST.mag, 0.1, 0], az: 8, el: 13, dist: 36 }, lit: 'bigK', look: {}, scene: 'mag',
    fig: "K = 9, 1 dan 1/9",
  },
  {
    kicker: '7.6', title: "Menggabungkan keseimbangan", sub: "songsangkan, darabkan, tambahkan",
    body: `
      <p class="lede">Apabila tindak balas disongsangkan, diskalakan atau ditambah, pemalar keseimbangannya berubah mengikut tiga peraturan:</p>
      <table class="data">
        <tr><th>perubahan pada persamaan</th><th><i>K</i> baharu</th></tr>
        <tr><td>songsangkannya</td><td>1/<i>K</i></td></tr>
        <tr><td>darabkan setiap pekali dengan <i>n</i></td><td><i>K</i><sup><i>n</i></sup></td></tr>
        <tr><td>tambah dua persamaan</td><td><i>K</i><sub>1</sub><i>K</i><sub>2</sub></td></tr>
      </table>
      <p>Setiap satu terterterbit daripada ungkapan itu. Menyongsangkan menterbalikkan pecahan. Menggandakan pekali menduakan setiap sebutan. Menambah menggabungkan kedua-dua pecahan, dan spesies yang sama terbatal.</p>
      <p><b>Contoh.</b> (1) A ⇌ B, <i>K</i><sub>1</sub> = ${sci(M.PROPS.K1)}; (2) B ⇌ C, <i>K</i><sub>2</sub> = ${sci(M.PROPS.K2)}.</p>
      <table class="data">
        <tr><td>A ⇌ C</td><td><i>K</i><sub>1</sub><i>K</i><sub>2</sub> = ${f(M.K_SUM)}</td></tr>
        <tr><td>B ⇌ A</td><td>1/<i>K</i><sub>1</sub> = ${sci(M.K_REV)}</td></tr>
        <tr><td>2A ⇌ 2B</td><td><i>K</i><sub>1</sub><sup>2</sup> = ${sci(M.K_POW)}</td></tr>
      </table>
      <p>Pada skala log rajah, menambah tindak balas menambah anak panahnya, menyongsangkan membalikkan satu, dan menggandakan menindih satu salinan.</p>`,
    cam: { target: [ST.props + 1.1, 0.1, 0], az: -6, el: 3, dist: 22 }, lit: 'overall', look: {}, scene: 'props',
    fig: "K pada skala log",
  },
  {
    kicker: '7.7', title: "Kepekatan keseimbangan", sub: "jadual ICE",
    body: `
      <p class="lede">Diberi <i>K</i> dan kuantiti awal, <b>jadual ICE</b> (awal, perubahan, keseimbangan) menentukan kuantiti pada keseimbangan.</p>
      <p>Eksperimen 1 dalam 7.4 bermula dengan ${HX[0][0].toFixed(3)} M setiap satu bagi ${H2} dan ${I2}. Biarkan <i>x</i> M ${H2} bertindak balas; pekali menentukan perubahan:</p>
      <table class="data">
        <tr><th></th><th>${H2}</th><th>${I2}</th><th>2HI</th></tr>
        <tr><td>I</td><td>${HX[0][0].toFixed(3)}</td><td>${HX[0][1].toFixed(3)}</td><td>0</td></tr>
        <tr><td>C</td><td>−<i>x</i></td><td>−<i>x</i></td><td>+2<i>x</i></td></tr>
        <tr><td>E</td><td>${HX[0][0].toFixed(3)} − <i>x</i></td><td>${HX[0][1].toFixed(3)} − <i>x</i></td><td>2<i>x</i></td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}${M.HI.K} &= \frac{(2x)^2}{(${HX[0][0].toFixed(3)} - x)^2} \\ \frac{2x}{${HX[0][0].toFixed(3)} - x} &= \sqrt{${M.HI.K}} = ${f(ice.rootK, 3)} \\ x &= ${f(ice.x, 4)}\end{aligned}`)}</div>
      <p>Jadi [${H2}] = [${I2}] = ${p3(eh)} M dan [HI] = ${p3(ec)} M, nilai yang diukur dalam 7.4.</p>
      <p><b>Apabila <i>K</i> kecil.</b> ${N2O4}(g) ⇌ 2${NO2}(g), <i>K</i><sub>c</sub> = ${sci(M.SMALL.K)}, daripada ${M.SMALL.n0.toFixed(2)} M ${N2O4}: 4<i>x</i><sup>2</sup>/(${M.SMALL.n0.toFixed(2)} − <i>x</i>) = <i>K</i>. Hanya sedikit yang bertindak balas, maka ambil ${M.SMALL.n0.toFixed(2)} − <i>x</i> ≈ ${M.SMALL.n0.toFixed(2)}: <i>x</i> ≈ ${tex.inline(String.raw`\sqrt{${sciT(M.SMALL.K)}/4}`)} = ${f(M.SMALL.xApprox, 4)}. Itu ${f(M.SMALL.pct, 1)}% daripada ${M.SMALL.n0.toFixed(2)}, cukup kecil untuk dipercayai (jawapan tepat ialah ${f(M.SMALL.xExact, 4)}).</p>`,
    cam: { target: [ST.hi + 2.6, -5.2, 0], az: -6, el: 3, dist: 19 }, lit: 'change', look: {}, scene: 'ice',
    fig: "Awal, perubahan, keseimbangan",
  },
  {
    kicker: '7.8', title: "Menggambarkan keseimbangan", sub: "mengira zarah",
    body: `
      <p class="lede">Gambar rajah zarah bagi kotak tertutup boleh dibaca seperti data: kira setiap jenis zarah dan hitung <i>Q</i>.</p>
      <p>Bagi A<sub>2</sub>(g) + B<sub>2</sub>(g) ⇌ 2AB(g), <i>Q</i> = [AB]²/([A<sub>2</sub>][B<sub>2</sub>]). Setiap kepekatan ialah bilangan dibahagi isi padu. Dua molekul pada setiap sisi bermakna isi padu saling batal, jadi bilangan boleh dimasukkan terus:</p>
      <table class="data">
        <tr><th></th><th>A<sub>2</sub></th><th>B<sub>2</sub></th><th>AB</th><th><i>Q</i></th></tr>
        ${M.PART.boxes.map((b, k) => `<tr><td>${['start', 'equilibrium', "campuran lain"][k]}</td><td>${b[0]}</td><td>${b[1]}</td><td>${b[2]}</td><td>${M.qPart(b)}</td></tr>`).join('')}
      </table>
      <p>Kotak tengah berada pada keseimbangan: ${M.PART.boxes[1][2]}²/(${M.PART.boxes[1][0]} × ${M.PART.boxes[1][1]}) = ${M.K_PART} = <i>K</i>. Setiap kotak mempunyai ${2 * M.PART.boxes[0][0]} atom A dan ${2 * M.PART.boxes[0][1]} atom B yang sama, disusun secara berbeza.</p>
      <p>Kotak kiri (<i>Q</i> = 0 &lt; <i>K</i>) akan membentuk AB. Kotak kanan (<i>Q</i> = ${M.qPart(M.PART.boxes[2])} &gt; <i>K</i>) akan menukar AB kembali kepada A<sub>2</sub> dan B<sub>2</sub>, kehilangan satu pasangan AB pada satu masa sehingga sama dengan kotak tengah.</p>
      <p>Gambar rajah pada keseimbangan sentiasa menunjukkan zarah bahan tindak balas dan juga zarah hasil; bilangan masing-masing mencerminkan saiz <i>K</i>.</p>`,
    cam: { target: [ST.part, 0, 0], az: 6, el: 12, dist: 37 }, lit: 'equil', look: {}, scene: 'part',
    fig: "A₂ + B₂ ⇌ 2AB, dikira",
  },
  {
    kicker: '7.9', title: "Prinsip Le Châtelier", sub: "keseimbangan menentang perubahan",
    body: `
      <p class="lede"><b>Prinsip Le Châtelier</b>: jika sistem pada keseimbangan diganggu, ia beralih ke arah yang membatalkan sebahagian gangguan itu.</p>
      <p>${N2O4}(g) ⇌ 2${NO2}(g) mempunyai Δ<i>H</i>° = +57.2 kJ/mol: tindak balas ke hadapan ialah endotermik. ${NO2} berwarna perang dan ${N2O4} tidak berwarna, maka setiap anjakan kelihatan sebagai perubahan warna. Rajah mengenakan tiga tegasan (M):</p>
      <table class="data">
        <tr><th>tegasan</th><th>anjakan</th><th>[${N2O4}], [${NO2}] baharu</th></tr>
        <tr><td>tambah ${NO2}</td><td>ke arah ${N2O4}</td><td>${f(NS.s1[0], 3)}, ${f(NS.s1[1], 3)}</td></tr>
        <tr><td>kurangkan isi padu separuh</td><td>ke arah molekul gas yang lebih sedikit: ${N2O4}</td><td>${f(NS.s2[0], 3)}, ${f(NS.s2[1], 3)}</td></tr>
        <tr><td>naikkan suhu</td><td>ke arah endotermik: ${NO2}</td><td>${f(NS.s3[0], 3)}, ${f(NS.s3[1], 3)}</td></tr>
      </table>
      <p>${NO2} yang ditambah hanya sebahagiannya digunakan: [${NO2}] menetap lebih tinggi daripada nilai asalnya. Mengurangkan isi padu separuh menggandakan kedua-dua kepekatan, dan anjakan kemudian menyingkirkan sebahagian daripada kesesakan tambahan itu.</p>
      <p>Tegasan lain:</p>
      <table class="data">
        <tr><td>keluarkan hasil, atau tambah bahan tindak balas</td><td>beralih ke arah hasil</td></tr>
        <tr><td>turunkan suhu</td><td>beralih ke arah eksotermik</td></tr>
        <tr><td>tambah mangkin</td><td>tiada anjakan; keseimbangan dicapai lebih awal</td></tr>
        <tr><td>tambah gas lengai pada isi padu malar</td><td>tiada anjakan; tiada kepekatan berubah</td></tr>
        <tr><td>ubah isi padu apabila kedua-dua sisi mempunyai mol gas yang sama</td><td>tiada anjakan</td></tr>
      </table>`,
    cam: { target: [ST.stress + 2.7, 2.2, 0], az: -6, el: 3, dist: 22 }, lit: 'no2', look: {}, scene: 'stress',
    fig: "Tiga tekanan, tiga anjakan",
  },
  {
    kicker: '7.10', title: "Le Châtelier melalui Q", sub: "tegasan menggerakkan Q atau K, dan sistem mengikutinya",
    body: `
      <p class="lede">Setiap anjakan dalam 7.9 ialah peraturan 7.3: tegasan menjadikan <i>Q</i> ≠ <i>K</i>, dan tindak balas berlangsung sehingga keduanya sama semula.</p>
      <p>Bagi ${N2O4} ⇌ 2${NO2}, <i>Q</i> = [${NO2}]²/[${N2O4}], dan <i>K</i> = ${M.NO.K1.toFixed(2)} pada suhu awal.</p>
      <table class="data">
        <tr><th>tegasan</th><th><i>Q</i> sejurus selepas</th><th><i>K</i></th><th>maka</th></tr>
        <tr><td>tambah ${NO2}</td><td>${f(NS.s1in[1], 2)}²/${f(NS.s1in[0], 2)} = ${f(M.Qno(...NS.s1in), 2)}</td><td>${M.NO.K1.toFixed(2)}</td><td><i>Q</i> &gt; <i>K</i>: ke belakang</td></tr>
        <tr><td>kurangkan isi padu separuh</td><td>${f(M.Qno(...NS.s2in), 2)}</td><td>${M.NO.K1.toFixed(2)}</td><td><i>Q</i> &gt; <i>K</i>: ke belakang</td></tr>
        <tr><td>panaskan</td><td>${f(M.Qno(...NS.s2), 2)}</td><td>${M.NO.K2.toFixed(2)}</td><td><i>Q</i> &lt; <i>K</i>: ke hadapan</td></tr>
      </table>
      <p>Mengurangkan isi padu separuh menggandakan setiap kepekatan. Pengangka dikuasaduakan dan penyebut tidak, maka <i>Q</i> menjadi dua kali ganda: (2[${NO2}])²/(2[${N2O4}]) = 2<i>Q</i>.</p>
      <p>Mengubah kepekatan atau isi padu mengubah <i>Q</i> tetapi bukan <i>K</i>. Hanya perubahan suhu yang mengubah <i>K</i>. Di sini pemanasan menaikkan <i>K</i>, kerana tindak balas ke hadapan ialah endotermik. Bagi tindak balas eksotermik, pemanasan menurunkan <i>K</i>.</p>`,
    cam: { target: [ST.stress + 2.7, -3.95, 0], az: -6, el: 3, dist: 22 }, lit: 'qno', look: {}, scene: 'qk',
    fig: "Q ditolak dari K, dan kembali",
  },
  {
    kicker: '7.11', title: "Keseimbangan keterlarutan", sub: "hasil darab keterlarutan, Ksp",
    body: `
      <p class="lede">Dalam <b>larutan tepu</b>, pepejal larut sepantas ionnya bergabung semula padanya. Pemalar keseimbangan ialah <b>hasil darab keterlarutan</b>, <i>K</i><sub>sp</sub>.</p>
      <p>AgCl(s) ⇌ ${AG}(aq) + ${CL}(aq). Pepejal tidak dimasukkan dalam ungkapan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_{sp} &= [\mathrm{Ag^+}][\mathrm{Cl^-}] \\ &= ${sciT(M.KSP.AgCl)}\ \ \text{at }25\,{}^\circ\mathrm{C}\end{aligned}`)}</div>
      <p><b>Keterlarutan molar</b> <i>s</i> ialah bilangan mol pepejal yang larut setiap liter. Setiap mol AgCl memberi satu ${AG} dan satu ${CL}, maka <i>s</i>² = <i>K</i><sub>sp</sub> dan <i>s</i> = ${sci(M.S_AGCL, 3)} M.</p>
      <p><b>Nisbah berbeza.</b> Ag<sub>2</sub>CrO<sub>4</sub>(s) ⇌ 2${AG}(aq) + CrO<sub>4</sub><sup>2−</sup>(aq), <i>K</i><sub>sp</sub> = ${sci(M.KSP.Ag2CrO4)}. Dengan [CrO<sub>4</sub><sup>2−</sup>] = <i>s</i> dan [${AG}] = 2<i>s</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}(2s)^2 s = 4s^3 &= ${sciT(M.KSP.Ag2CrO4)} \\ s &= ${sciT(M.S_AG2CRO4, 2)}\ \mathrm{M}\end{aligned}`)}</div>
      <p>Ag<sub>2</sub>CrO<sub>4</sub> mempunyai <i>K</i><sub>sp</sub> yang lebih kecil tetapi lebih larut. Susun keterlarutan mengikut <i>K</i><sub>sp</sub> hanya bagi garam dengan nisbah ion yang sama; jika tidak, bandingkan <i>s</i>.</p>
      <p>Sebaliknya juga boleh: keterlarutan yang diukur memberi <i>K</i><sub>sp</sub>.</p>`,
    cam: { target: [ST.sat - 2.1, 0.2, 0], az: 10, el: 16, dist: 19 }, lit: 'ions', look: {}, scene: 'sat',
    fig: "AgCl tepu",
  },
  {
    kicker: '7.12', title: "Kesan ion sepunya", sub: "ion yang sudah ada merendahkan keterlarutan",
    body: `
      <p class="lede">Garam kurang larut dalam larutan yang sudah mengandungi salah satu ionnya.</p>
      <p>Larutkan AgCl dalam ${M.KSP.NaCl.toFixed(2)} M NaCl dan bukan dalam air. ${CL} daripada NaCl menolak AgCl(s) ⇌ ${AG} + ${CL} ke arah pepejal, seperti yang diramalkan Le Châtelier. <i>K</i><sub>sp</sub> tidak berubah; keterlarutan berubah:</p>
      <table class="data">
        <tr><th></th><th>I</th><th>C</th><th>E</th></tr>
        <tr><td>[${AG}]</td><td>0</td><td>+<i>s</i></td><td><i>s</i></td></tr>
        <tr><td>[${CL}]</td><td>${M.KSP.NaCl.toFixed(2)}</td><td>+<i>s</i></td><td>${M.KSP.NaCl.toFixed(2)} + <i>s</i></td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}${sciT(M.KSP.AgCl)} &= s\,(${M.KSP.NaCl.toFixed(2)} + s) \approx ${M.KSP.NaCl.toFixed(2)}\,s \\ s &= ${sciT(M.S_COMMON)}\ \mathrm{M}\end{aligned}`)}</div>
      <p><i>s</i> sangat kecil sehingga ${M.KSP.NaCl.toFixed(2)} + <i>s</i> ≈ ${M.KSP.NaCl.toFixed(2)}. Dalam air <i>s</i> = ${sci(M.S_AGCL, 2)} M, maka ion sepunya mengurangkan keterlarutan kira-kira ${Math.round(M.COMMON_RATIO / 100) * 100} kali ganda.</p>
      <p>Dalam rajah, bikar kanan penuh dengan ${CL} dan Na<sup>+</sup>, dan ${AG} yang meninggalkan hablur segera ditangkap semula.</p>`,
    cam: { target: [ST.sat, 0.2, 0], az: 0, el: 14, dist: 28 }, lit: 'common', look: {}, scene: 'common',
    fig: "AgCl dalam air dan dalam NaCl",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const conc = c => { const t = M.boxT(c), [a, b] = M.abConc(AB.total, 0, t); return { t, a, b }; };
const dirQ = (c, k) => { const t = M.dirT(c), y = M.abConc(...M.DIR.starts[k], t); return [['t', `${f(t, 1)} s`], ['[A]', `${f(y[0], 3)} M`], ['[B]', `${f(y[1], 3)} M`], ['Q', f(M.Qab(y), 3)], ["ke depan − berbalik", `${f(M.rateF(y[0]) - M.rateR(y[1]), 3)} M/s`]]; };
const hiF = k => s => { const y = M.HI_RUNS[k](M.hiT(s.c)); return [['[H₂]', `${f(y[0], 4)} M`], ['[I₂]', `${f(y[1], 4)} M`], ['[HI]', `${f(y[2], 4)} M`], ["Qc", y[0] * y[1] > 1e-9 ? f(M.kFrom(y), 1) : '∞'], ["Kc", `${M.HI.K}`]]; };
const noF = s => { const t = M.noT(s.c), [n, d, K] = M.noAt(t); return [['t', `${f(t, 1)} s`], ['[N₂O₄]', `${f(n, 3)} M`], ['[NO₂]', `${f(d, 3)} M`], ['Q', f(M.Qno(n, d), 3)], ['K', f(K)]]; };
const magF = k => () => { const K = M.MAG.Ks[k], b = M.magB(K); return [['K', ['9', '1', '1/9'][k]], ['B', `${b}`], ['A', `${M.MAG.N - b}`], ['B/A', f(b / (M.MAG.N - b), 3)]]; };
const partF = k => () => { const b = M.PART.boxes[k]; return [['A₂', `${b[0]}`], ['B₂', `${b[1]}`], ['AB', `${b[2]}`], ["Q = AB²/(A₂·B₂)", `${M.qPart(b)}`], ['K', `${M.K_PART}`]]; };
const sciP = (x, n = 2) => sci(x, n).replace(/<sup>(.*?)<\/sup>/, (_, e) => e.replace(/[−\d]/g, ch => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['−0123456789'.indexOf(ch)]));
export const PLATES = {
  box: { text: `Kotak tertutup: tiada apa yang masuk atau keluar, jadi molekul ${AB.N} hanya boleh bertukar sesama sendiri. Sistem tertutup membolehkan tindak balas berbalik mencapai keseimbangan.`, facts: s => { const t = M.boxT(s.c), nb = M.countB(t); return [['t', `${f(t, 1)} s`], ['A', `${AB.N - nb}`], ['B', `${nb}`]]; } },
  molA: { text: "Molekul A, bahan tindak balas. Setiap satu bertukar menjadi B secara rawak, dengan kebarangkalian berkadar dengan kf; semakin banyak A, semakin cepat B terbentuk.", facts: s => { const { a } = conc(s.c); return [['[A]', `${f(a, 3)} M`], ["kadar ke depan kf[A]", `${f(M.rateF(a), 3)} M/s`]]; } },
  molB: { text: "Molekul B, hasil. Setiap satu bertukar kembali menjadi A dengan kebarangkalian berkadar dengan kr. Molekul yang baru berubah membengkak seketika.", facts: s => { const { b } = conc(s.c); return [['[B]', `${f(b, 3)} M`], ["kadar berbalik kr[B]", `${f(M.rateR(b), 3)} M/s`]]; } },
  conc: { text: "[A] menurun dan [B] meningkat sehingga kedua-duanya mendatar pada garis putus-putus. Pada keseimbangan, kedua-duanya kekal malar tetapi tidak sama.", facts: s => { const { t, a, b } = conc(s.c); return [['t', `${f(t, 1)} s`], ['[A]', `${f(a, 3)} M`], ['[B]', `${f(b, 3)} M`], ["pada keseimbangan", `${f(AE)} M, ${f(BE)} M`]]; } },
  rates: { text: "Kadar ke hadapan kf[A] menurun apabila A digunakan; kadar songsang kr[B] meningkat apabila B bertambah. Apabila keduanya bertemu, tiada lagi perubahan bersih: keseimbangan.", facts: s => { const { a, b } = conc(s.c); return [['forward', `${f(M.rateF(a), 3)} M/s`], ['reverse', `${f(M.rateR(b), 3)} M/s`], ["pada keseimbangan", `${f(M.RATE_EQ, 3)} M/s setiap satu`]]; } },
  run1: { text: "Larian 1 bermula dengan kebanyakannya A. Kadar ke hadapan lebih besar, maka B terbentuk, sehingga kadar menjadi sama.", facts: s => dirQ(s.c, 0) },
  run2: { text: "Larian 2 bermula dengan kebanyakannya B. Kadar songsang lebih besar, maka A terbentuk. Ia berakhir di tempat larian 1 berakhir.", facts: s => dirQ(s.c, 1) },
  kline: { text: `K, nilai yang diambil oleh Q pada keseimbangan: ${M.K_AB} bagi tindak balas ini pada suhu ini. Di bawah garis, Q < K dan tindak balas berjalan ke hadapan; di atasnya, ke belakang.`, facts: () => [["K = kf/kr", `${M.K_AB}`], ["[B]/[A] pada keseimbangan", `${f(BE)}/${f(AE)}`]] },
  exp1: { text: "Eksperimen 1: H₂ dan I₂ dalam kuantiti sama, tiada HI. HI terbentuk sehingga Q mencapai K.", facts: hiF(0) },
  exp2: { text: "Eksperimen 2: H₂ dua kali ganda berbanding I₂. Hampir semua I₂ digunakan, tetapi K yang sama diperoleh.", facts: hiF(1) },
  exp3: { text: "Eksperimen 3: HI sahaja. Q bermula tak terhingga dan tindak balas berjalan ke belakang, menuju K yang sama.", facts: hiF(2) },
  ice: { text: "Eksperimen 1 mengikut masa. H₂ dan I₂ menurun bersama (permulaan sama, pekali sama); HI meningkat dua kali lebih pantas.", facts: s => { const y = M.HI_RUNS[0](M.hiT(s.c)); return [["[H₂] = [I₂]", `${f(y[0], 4)} M`], ['[HI]', `${f(y[2], 4)} M`]]; } },
  change: { text: "Baris C dalam jadual ICE: H₂ dan I₂ masing-masing kehilangan x, dan HI memperoleh 2x, mengikut pekali 1 : 1 : 2.", facts: () => [['x', `${f(ice.x, 4)} M`], ['2x', `${f(2 * ice.x, 4)} M`], ["[H₂] pada keseimbangan", `${f(eh, 4)} M`]] },
  bigK: { text: "K = 9: B sembilan kali ganda A pada keseimbangan. Hasil diutamakan.", facts: magF(0) },
  oneK: { text: "K = 1: A dan B dalam kuantiti sama pada keseimbangan.", facts: magF(1) },
  smallK: { text: "K = 1/9: A sembilan kali ganda B. Bahan tindak balas diutamakan, tetapi sentiasa ada sedikit hasil.", facts: magF(2) },
  step1: { text: "Tindak balas (1), A ⇌ B. Anak panahnya ialah log K₁: membalikkan tindak balas menterbalikkannya, menggandakan tindak balas menggandakannya.", facts: () => [['K₁', sciP(M.PROPS.K1)], ["log K₁", f(Math.log10(M.PROPS.K1))]] },
  step2: { text: "Tindak balas (2), B ⇌ C, atau salinan kedua tindak balas (1). Ditambah selepas tindak balas (1).", facts: () => [['K₂', sciP(M.PROPS.K2)], ["log K₂", f(Math.log10(M.PROPS.K2))]] },
  overall: { text: "Tindak balas keseluruhan. Pada skala log, K-nya ialah hasil tambah anak panah di atasnya: menambah tindak balas mendarabkan K-nya.", facts: s => [['now', ["A ⇌ C: K₁K₂", "B ⇌ A: 1/K₁", "2A ⇌ 2B: K₁²"][M.propPhase(s.c)]], ['K', [f(M.K_SUM), sciP(M.K_REV), sciP(M.K_POW)][M.propPhase(s.c)]]] },
  start: { text: "Hanya A₂ dan B₂: Q = 0, kurang daripada K, jadi AB akan terbentuk.", facts: partF(0) },
  equil: { text: "Pada keseimbangan: bilangan yang memberikan Q = K. Molekul masih bertindak balas, tetapi AB terbentuk secepat ia terurai.", facts: partF(1) },
  other: { text: "Atom yang sama dengan lebih banyak AB daripada pada keseimbangan: Q > K, jadi AB akan terurai kepada A₂ dan B₂.", facts: partF(2) },
  n2o4: { text: "N₂O₄, tidak berwarna. Ia bertambah apabila NO₂ ditambah dan apabila isi padu dikurangkan separuh; ia berkurang apabila campuran dipanaskan.", facts: noF },
  no2: { text: "NO₂, perang. Dua terbentuk daripada setiap N₂O₄, sambil menyerap haba. Setiap gangguan mengubahnya, dan sistem membatalkan sebahagian perubahan itu.", facts: noF },
  qno: { text: "Q = [NO₂]²/[N₂O₄]. Menambah NO₂ atau mengurangkan isi padu separuh menjadikan Q melebihi K; tindak balas kemudian berjalan songsang sehingga Q = K.", facts: noF },
  kno: { text: "K kekal tidak berubah apabila kepekatan dan isi padu berubah. Pemanasan menaikkannya, kerana tindak balas ke hadapan ialah endotermik; kemudian Q kurang daripada K dan lebih banyak NO₂ terbentuk.", facts: () => [["K sebelum pemanasan", f(M.NO.K1)], ["K selepas pemanasan", f(M.NO.K2)], ['ΔH°', "+57.2 kJ/mol"]] },
  beaker: { text: "AgCl tepu dalam air tulen: pepejal di dasar, ion dalam larutan, melarut dan mendak pada kadar yang sama.", facts: () => [["Ksp", sciP(M.KSP.AgCl)], ["keterlarutan molar", `${sciP(M.S_AGCL, 3)} M`]] },
  solid: { text: "AgCl pepejal, kekisi ion. \"Kepekatan\"-nya tidak pernah berubah, jadi ia ditinggalkan daripada Ksp; sebarang jumlah pepejal memadai, asalkan ada sedikit.", facts: () => [["Ksp = [Ag⁺][Cl⁻]", sciP(M.KSP.AgCl)]] },
  ions: { text: "Ag⁺ (biru) dan Cl⁻ (merah) dalam larutan. Ion meninggalkan hablur dan ion lain mendarat semula padanya; dalam larutan tepu kedua-dua kadar adalah sama.", facts: () => [["[Ag⁺] = [Cl⁻] = s", `${sciP(M.S_AGCL, 3)} M`], ['[Ag⁺][Cl⁻]', sciP(M.KSP.AgCl)]] },
  beaker2: { text: "AgCl tepu dalam NaCl 0.10 M. Ksp sama, tetapi AgCl yang melarut jauh lebih sedikit.", facts: () => [["Ksp", sciP(M.KSP.AgCl)], ['solubility', `${sciP(M.S_COMMON)} M`]] },
  solid2: { text: "AgCl pepejal dalam larutan NaCl. Lebih sedikit ionnya meninggalkan hablur, kerana mana-mana Ag⁺ yang keluar segera bertemu Cl⁻.", facts: () => [["keterlarutan di sini", `${sciP(M.S_COMMON)} M`], ["dalam air", `${sciP(M.S_AGCL)} M`]] },
  ions2: { text: "Beberapa ion Ag⁺ yang sedikit itu. Dengan [Cl⁻] tetap hampir 0.10 M oleh NaCl, [Ag⁺] mestilah Ksp/0.10.", facts: () => [["[Ag⁺] = Ksp/[Cl⁻]", `${sciP(M.S_COMMON)} M`]] },
  common: { text: "Na⁺ (kelabu) dan Cl⁻ daripada NaCl yang melarut. Cl⁻ ialah ion sepunya; Na⁺ tidak mengambil bahagian.", facts: () => [['[Cl⁻]', `${M.KSP.NaCl.toFixed(2)} M`], ["penurunan keterlarutan", `kira-kira ${Math.round(M.COMMON_RATIO / 100) * 100}×`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/equilibrium.mjs
