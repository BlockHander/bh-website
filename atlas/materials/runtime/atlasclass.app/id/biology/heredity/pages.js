// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(n - 1)} × 10<sup>${e}</sup>`; };
const pct = x => `${+(x * 100).toFixed(1)}%`;
const CLS = M.CLASSES, H2 = M.MEIOSIS.human2n, HN = M.MEIOSIS.humanN;
const stageRow = (name, k) => `<tr><td>${name}</td><td>${M.COUNTS[k][0]}</td><td>${M.COUNTS[k][1]}</td><td>${M.COUNTS[k][2]}</td><td>${M.DNA[k]}</td></tr>`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Pewarisan sifat", sub: "meiosis dan Mendel",
    body: `
      <p class="lede">Orang tua mewariskan setengah dari kromosomnya. Setengah yang mana adalah soal peluang, dan peluang itulah yang dihitung Mendel.</p>
      <p>Pada gambar, sebuah sel dengan empat kromosom menghasilkan empat sel dengan dua kromosom. Kromosom merah berasal dari ibu sel itu, yang biru dari ayahnya. Setiap sel baru mendapat satu dari tiap pasang, tetapi yang mana dipilih secara acak.</p>
      <p>Bab ini mengikuti kromosom melalui <b>meiosis</b>, menunjukkan bagaimana meiosis mengacaknya, dan memakai peluang untuk memprediksi keturunan dari suatu persilangan. Lalu bab ini beralih ke pola-pola yang tidak dijelaskan oleh rasio Mendel, peran lingkungan dalam fenotipe, dan apa yang terjadi saat kromosom terpilah dengan salah.</p>`,
    cam: { target: [ST.meiosis, 0, 0], az: -10, el: 8, dist: 33 }, lit: 'homologs', look: {}, scene: 'meiosis',
    fig: "Meiosis pada sel dengan 2n = 4",
  },
  {
    kicker: '5.1', title: "Meiosis", sub: "satu sel diploid, empat sel haploid",
    body: `
      <p class="lede">Meiosis menghasilkan gamet (sel telur dan sperma) dengan jumlah kromosom setengah dari induknya.</p>
      <p>Sel <b>diploid</b> (2<i>n</i>) memiliki dua set kromosom, satu set dari tiap induk. Dua kromosom dalam satu pasang disebut <b>kromosom homolog</b>: panjangnya sama, gen-gennya sama dan berurutan sama, mungkin dengan versi (<b>alel</b>) gen yang berbeda. Sel tubuh manusia memiliki 2<i>n</i> = ${H2}; gamet manusia bersifat <b>haploid</b>, <i>n</i> = ${HN}.</p>
      <p>Sebelum meiosis, DNA disalin, sehingga setiap kromosom terdiri dari dua <b>kromatid saudara</b> identik yang terhubung di sentromer. Kemudian ada dua pembelahan:</p>
      <p><b>Meiosis I</b> memisahkan kromosom homolog. Pasangan-pasangan berbaris bersama di tengah sel dan satu dari tiap pasang menuju tiap kutub. Kedua sel kini haploid, meskipun kromosomnya masih memiliki dua kromatid.</p>
      <p><b>Meiosis II</b> memisahkan kromatid saudara, mirip dengan mitosis. Hasilnya: empat sel haploid.</p>
      <table class="data">
        <tr><th>pada gambar</th><th>sel</th><th>kromosom per sel</th><th>kromatid masing-masing</th><th>DNA per sel</th></tr>
        ${stageRow("sebelum meiosis I", 0)}${stageRow("setelah meiosis I", 3)}${stageRow("setelah meiosis II", 5)}
      </table>
      <p>DNA per sel dinyatakan dalam satuan DNA satu gamet. Mitosis mempertahankan jumlah kromosom dan menghasilkan sel identik; meiosis membaginya dua dan menghasilkan sel yang berbeda-beda. Fertilisasi menyatukan dua gamet haploid dan memulihkan 2<i>n</i>.</p>`,
    cam: { target: [ST.meiosis, 0, 0], az: 0, el: 3, dist: 31 }, lit: 'cell', look: {}, scene: 'meiosis',
    fig: "Dua pembelahan mengurangi jumlah separuhnya",
  },
  {
    kicker: '5.2', title: "Pindah silang", sub: "kromosom homolog saling bertukar segmen",
    body: `
      <p class="lede">Saat kromosom homolog berpasangan pada awal meiosis I, kromatid bukan saudara saling menukar segmen yang bersesuaian. Ini disebut <b>pindah silang</b>.</p>
      <p>Homolog yang berpasangan, empat kromatid sekaligus, membentuk sebuah <b>tetrad</b>. Satu kromatid dari homolog merah dan satu dari homolog biru putus di tempat yang sama lalu saling bersambung. Titik tempat keduanya bersilangan adalah <b>kiasma</b>.</p>
      <p>Pada gambar, gen <i>A</i> terletak di atas titik pindah silang dan gen <i>B</i> di bawahnya. Homolog merah membawa <i>A</i> dan <i>B</i>, yang biru membawa <i>a</i> dan <i>b</i>. Setelah meiosis, keempat kromatid membawa:</p>
      <table class="data">
        <tr>${M.CROSS_OUT.map(([g]) => `<td><i>${g}</i></td>`).join('')}</tr>
        <tr>${M.CROSS_OUT.map(([, k]) => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>Kromatid <b>rekombinan</b> membawa kombinasi alel yang tidak dimiliki oleh kromosom kedua induk. Pindah silang menjelaskan mengapa setiap kromosom yang diterima gamet merupakan tambal-sulam dari kedua homolog, bukan salinan salah satunya.</p>
      <p>Dua gen yang berjauhan pada kromosom lebih mungkin mengalami pindah silang di antara keduanya daripada dua gen yang berdekatan (5.4).</p>`,
    cam: { target: [ST.cross, -0.1, 0], az: -6, el: 4, dist: 21 }, lit: 'chiasma', look: {}, scene: 'cross',
    fig: "Pindah silang antara A dan B",
  },
  {
    kicker: '5.2', title: "Pemilahan bebas dan fertilisasi acak", sub: "kombinasi lebih banyak daripada jumlah manusia",
    body: `
      <p class="lede">Pada metafase I, setiap pasangan kromosom homolog berbaris dengan kromosom dari ibunya di satu sisi atau sisi lainnya, tidak bergantung pada pasangan lain. Ini disebut <b>pemilahan bebas</b>.</p>
      <p>Pada gambar, pasangan yang panjang membawa gen <i>A</i> dan pasangan yang pendek membawa gen <i>B</i>. Satu susunan mengirim <i>A B</i> ke satu kutub dan <i>a b</i> ke kutub lainnya. Susunan bayangan cerminnya mengirim <i>A b</i> dan <i>a B</i>. Selama banyak meiosis, keempat jenis gamet sama umum.</p>
      <p>Dengan <i>n</i> pasang, ada 2<sup><i>n</i></sup> kombinasi. Untuk manusia, <i>n</i> = ${HN}:</p>
      <div class="eq">${tex(String.raw`2^{${HN}} = ${big(M.HUMAN_GAMETES).replace(/,/g, '{,}')}`)}</div>
      <p><b>Fertilisasi acak.</b> Setiap sel telur ini dapat bertemu dengan setiap sperma ini, sehingga satu pasangan dapat menghasilkan ${tex.inline(String.raw`2^{${HN}} \times 2^{${HN}}`)} ≈ ${sci(M.HUMAN_ZYGOTES)} zigot berbeda, bahkan sebelum pindah silang menambah lebih banyak lagi.</p>
      <p>Pindah silang, pemilahan bebas, dan fertilisasi acak bersama-sama membuat setiap keturunan hasil reproduksi seksual unik secara genetik (kecuali kembar identik), dan memberi seleksi alam variasi untuk bekerja.</p>`,
    cam: { target: [ST.assort, -0.85, 0], az: 0, el: 4, dist: 26.5 }, lit: 'gameteTypes', look: {}, scene: 'assort',
    fig: "Dua pasang, dua cara berjajar",
  },
  {
    kicker: '5.3', title: "Hukum segregasi Mendel", sub: "satu alel dari setiap induk",
    body: `
      <p class="lede">Mendel menyilangkan tanaman kacang polong dan menghitung keturunannya. Ketika ia menyilangkan hibrida tanaman berbiji bulat dan berbiji keriput, generasi berikutnya (F<sub>2</sub>) berbanding sekitar 3 bulat : 1 keriput.</p>
      <table class="data">
        <tr><th>sifat</th><th>dominan</th><th>resesif</th><th>perbandingan</th></tr>
        ${M.MENDEL.map(m => `<tr><td>${m.trait}</td><td>${big(m.D)} ${m.dom}</td><td>${big(m.R)} ${m.rec}</td><td>${f(M.ratio(m))} : 1</td></tr>`).join('')}
      </table>
      <p>Sebuah gen memiliki alel: <i>R</i> (bulat) dan <i>r</i> (keriput). Pasangan alel suatu organisme adalah <b>genotipe</b>-nya; sifat yang tampak adalah <b>fenotipe</b>-nya. <i>RR</i> dan <i>rr</i> bersifat <b>homozigot</b>, <i>Rr</i> <b>heterozigot</b>. <i>R</i> bersifat <b>dominan</b>: biji <i>Rr</i> berbentuk bulat. <i>r</i> bersifat <b>resesif</b>: hanya tampak pada <i>rr</i>.</p>
      <p><b>Hukum segregasi.</b> Dua alel dari satu gen berpisah ke gamet yang berbeda, dan setengah dari gamet membawa masing-masing alel. Itulah meiosis I: kromosom homolog yang membawanya bergerak ke kutub yang berlawanan.</p>
      <p><b>Kotak Punnett</b> menyilangkan setiap jenis sel telur dengan setiap jenis sperma: <i>Rr</i> × <i>Rr</i> menghasilkan 1 <i>RR</i> : 2 <i>Rr</i> : 1 <i>rr</i>, sehingga 3 bulat : 1 keriput.</p>
      <p>Biji bulat bisa <i>RR</i> atau <i>Rr</i>. Sebuah <b>uji silang</b> dengan tanaman <i>rr</i> menunjukkan yang mana: <i>RR</i> menghasilkan keturunan bulat semua, <i>Rr</i> separuhnya keriput.</p>`,
    cam: { target: [ST.mono + 0.2, 0.1, 0], az: 0, el: 4, dist: 21 }, lit: 'monoSeeds', look: {}, scene: 'mono',
    fig: "Rr × Rr",
  },
  {
    kicker: '5.3', title: "Dua gen dan aturan peluang", sub: '9 : 3 : 3 : 1',
    body: `
      <p class="lede">Gen pada kromosom yang berbeda diwariskan secara bebas satu sama lain: <b>hukum pemilahan bebas</b> Mendel, hasil dari pasangan kromosom yang berbaris secara bebas (5.2).</p>
      <p>Jadi dua gen dapat dihitung satu per satu lalu digabungkan dengan dua aturan:</p>
      <p><b>Aturan perkalian.</b> Untuk kejadian yang saling bebas, P(<i>A</i> dan <i>B</i>) = P(<i>A</i>) × P(<i>B</i>).<br><b>Aturan penjumlahan.</b> Untuk kejadian yang saling lepas, P(<i>A</i> atau <i>B</i>) = P(<i>A</i>) + P(<i>B</i>).</p>
      <p><b>Contoh.</b> <i>RrYy</i> × <i>RrYy</i>, dengan kuning (<i>Y</i>) dominan terhadap hijau (<i>y</i>). Setiap gen sendiri menghasilkan 3/4 dominan, 1/4 resesif:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{round, yellow}) &= \tfrac34\times\tfrac34 = \tfrac{9}{16}\\ P(\text{wrinkled, green}) &= \tfrac14\times\tfrac14 = \tfrac{1}{16}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>fenotipe</th>${CLS.map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>dari 16</th>${M.DI_COUNTS.map(k => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>Aturan penjumlahan dipakai untuk mencari heterozigot: dari <i>Rr</i> × <i>Rr</i>, <i>Rr</i> muncul sebagai sel telur <i>R</i> dengan sperma <i>r</i> atau sel telur <i>r</i> dengan sperma <i>R</i>, ¼ + ¼ = ½.</p>
      <p>Aturan ini berguna ketika kotak Punnett tidak praktis: dari <i>AaBbCc</i> × <i>AaBbCc</i>, P(<i>aabbcc</i>) = (¼)³ = 1/64.</p>
      <p>Pada gambar, bentuk setiap biji adalah bentuknya sendiri; putih mewakili kuning dan abu-abu mewakili hijau.</p>`,
    cam: { target: [ST.di + 0.1, 0.1, 0], az: 0, el: 4, dist: 33 }, lit: 'diSeeds', look: {}, scene: 'di',
    fig: "RrYy × RrYy",
  },
  {
    kicker: '5.3', title: "Menguji rasio: khi-kuadrat", sub: "apakah selisihnya hanya kebetulan?",
    body: `
      <p class="lede">Hasil hitungan nyata tidak pernah persis sama dengan perbandingan yang diprediksi. <b>Uji khi-kuadrat</b> menanyakan apakah selisihnya cukup kecil untuk dianggap kebetulan.</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e}`)}</div>
      <p>dengan <i>o</i> adalah setiap jumlah teramati dan <i>e</i> jumlah yang diharapkan. <b>Hipotesis nol</b> di sini: kedua gen memilah secara bebas, sehingga F<sub>2</sub> berbanding 9 : 3 : 3 : 1. Mendel menghitung ${M.NTOT} biji:</p>
      <table class="data">
        <tr><th></th><th><i>o</i></th><th><i>e</i></th><th>(<i>o</i> − <i>e</i>)²/<i>e</i></th></tr>
        ${CLS.map((c, k) => `<tr><td>${c}</td><td>${M.OBS[k]}</td><td>${M.EXP[k]}</td><td>${f((M.OBS[k] - M.EXP[k]) ** 2 / M.EXP[k], 3)}</td></tr>`).join('')}
        <tr><th>total</th><td>${M.NTOT}</td><td>${M.NTOT}</td><td>χ² = ${f(M.CHI2, 2)}</td></tr>
      </table>
      <p>Derajat kebebasan = jumlah kelas − 1 = ${M.CHI.df}. Dari lembar rumus, nilai kritis pada <i>p</i> = 0.05 adalah ${M.CRIT[3]}. Karena ${f(M.CHI2)} < ${M.CRIT[3]}, kita <b>gagal menolak</b> hipotesis nol: penyimpangan sebesar ini wajar terjadi karena kebetulan.</p>
      <p>Nilai χ² di atas nilai kritis akan menolaknya: gen-gen itu mungkin bertaut (5.4), atau satu genotipe mungkin kurang mampu bertahan hidup. Gunakan jumlah, jangan persentase; dan gagal menolak mendukung suatu hipotesis tetapi tidak membuktikannya.</p>`,
    cam: { target: [ST.chi + 0.8, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'chiBar', look: {}, scene: 'chi',
    fig: "Teramati dibandingkan harapan",
  },
  {
    kicker: '5.4', title: "Gen berpautan dan unit peta", sub: "gen yang diwariskan bersama",
    body: `
      <p class="lede">Gen yang letaknya berdekatan pada kromosom yang sama <b>bertaut</b>: gen-gen itu cenderung diwariskan bersama dan tidak memilah secara bebas.</p>
      <p>Hanya pindah silang di antara keduanya yang memisahkan mereka. Pada gambar, pindah silang antara <i>A</i> dan <i>B</i> menghasilkan kromatid rekombinan; pindah silang di luar bagian itu membiarkan kombinasinya tetap seperti semula.</p>
      <p><b>Uji silang.</b> Seekor lalat yang mendapat <i>A B</i> dari satu induk dan <i>a b</i> dari induk lainnya disilangkan dengan <i>aabb</i>. Jika gen-gen itu memilah secara bebas, keempat kelas akan berbanding 1 : 1 : 1 : 1. Ternyata tidak:</p>
      <table class="data">
        <tr><th>keturunan</th><th>jumlah</th><th></th></tr>
        ${M.TESTCROSS.map(([g, n, k]) => `<tr><td><i>${g}</i></td><td>${n}</td><td>${k}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\text{RF} = \frac{${M.TESTCROSS[2][1]} + ${M.TESTCROSS[3][1]}}{${M.TC_N}} = ${M.RF.toFixed(2)}`)}</div>
      <p>RF adalah <b>frekuensi rekombinasi</b>. Satu <b>satuan peta</b> (centimorgan) sama dengan 1% rekombinasi, sehingga <i>A</i> dan <i>B</i> berjarak ${+(M.RF * 100).toFixed(1)} satuan peta. Semakin jauh jaraknya, semakin banyak pindah silang yang terjadi di antaranya: frekuensinya lebih tinggi. Nilainya tidak pernah melebihi 50%, yaitu nilai untuk gen yang tidak bertaut.</p>
      <p><b>Pemetaan.</b> Jika <i>A</i>–<i>B</i> adalah ${M.MAP3.AB}, <i>B</i>–<i>C</i> ${M.MAP3.BC} dan <i>A</i>–<i>C</i> ${M.MAP3.AC}, maka ${M.MAP3.AB} + ${M.MAP3.BC} = ${M.MAP3.AC}: urutannya adalah <i>A</i>–<i>B</i>–<i>C</i>.</p>`,
    cam: { target: [ST.link, -1.1, 0], az: 0, el: 4, dist: 29 }, lit: 'crossPoint', look: {}, scene: 'link',
    fig: "Tempat jatuhnya pindah silang",
  },
  {
    kicker: '5.4', title: "Gen terpaut kelamin", sub: "anak laki-laki mendapat X dari ibunya",
    body: `
      <p class="lede">Pada manusia dan lalat buah, betina adalah XX dan jantan XY. Gen pada kromosom X bersifat <b>terpaut X</b>; kromosom Y yang kecil membawa sedikit gen.</p>
      <p>Individu jantan hanya memiliki satu X, sehingga alel apa pun yang dibawanya akan tampak, dominan maupun resesif. Individu betina menunjukkan sifat resesif terpaut X hanya jika kedua X-nya membawa sifat itu; dengan satu salinan, ia adalah <b>pembawa</b>.</p>
      <p><b>Lalat Morgan.</b> Mata putih (<i>r</i>) adalah alel resesif terpaut X. Betina pembawa X<sup><i>R</i></sup>X<sup><i>r</i></sup> × jantan bermata merah X<sup><i>R</i></sup>Y:</p>
      <table class="data">
        <tr><th></th><th>anak betina</th><th>anak jantan</th></tr>
        <tr><td>mata merah</td><td>semua (separuhnya pembawa)</td><td>separuh</td></tr>
        <tr><td>mata putih</td><td>tidak ada</td><td>separuh</td></tr>
      </table>
      <p>Seorang ayah memberikan X-nya kepada setiap anak perempuan dan Y-nya kepada setiap anak laki-laki. Jadi sifat resesif terpaut X jauh lebih umum pada laki-laki, biasanya sampai kepada mereka melalui ibu pembawa, dan tidak pernah diturunkan dari ayah ke anak laki-laki.</p>
      <p>Contoh pada manusia: buta warna merah-hijau dan hemofilia.</p>`,
    cam: { target: [ST.sex + 0.1, 0.1, 0], az: 0, el: 4, dist: 24 }, lit: 'eyes', look: {}, scene: 'sex',
    fig: "Xᴿ Xʳ × Xᴿ Y",
  },
  {
    kicker: '5.4', title: "Melampaui dominansi sederhana", sub: "berbagai pola pewarisan",
    body: `
      <p class="lede">Perbandingan Mendel mengasumsikan satu gen, dua alel, satu dominan, dan satu sifat. Banyak sifat tidak memenuhi salah satu dari asumsi itu.</p>
      <table class="data">
        <tr><th>pola</th><th>yang terjadi</th><th>contoh</th></tr>
        <tr><td><b>dominansi tidak penuh</b></td><td>heterozigot berada di antara kedua sifat</td><td>bunga snapdragon merah × putih menghasilkan merah muda; F<sub>2</sub> 1 merah : 2 merah muda : 1 putih</td></tr>
        <tr><td><b>kodominansi</b></td><td>kedua alel tampak sepenuhnya</td><td><i>I<sup>A</sup>I<sup>B</sup></i>: golongan darah AB</td></tr>
        <tr><td><b>alel ganda</b></td><td>lebih dari dua alel dalam populasi</td><td>ABO: <i>I<sup>A</sup></i>, <i>I<sup>B</sup></i>, <i>i</i></td></tr>
        <tr><td><b>poligenik</b></td><td>beberapa gen saling menjumlah</td><td>tinggi badan dan warna kulit manusia</td></tr>
        <tr><td><b>pleiotropi</b></td><td>satu gen memengaruhi beberapa sifat</td><td>alel sel sabit</td></tr>
      </table>
      <p><b>Poligenik.</b> Pada gambar, tiga gen masing-masing menambahkan satu satuan sifat untuk setiap alel kapital. <i>AaBbCc</i> × <i>AaBbCc</i> menghasilkan 64 kombinasi yang sama mungkinnya, dan jumlah alel kapital berbentuk lonceng, ${M.POLY_COUNTS.join(' : ')}. Dengan lebih banyak gen, ditambah lingkungan, tahapan itu memudar menjadi variasi kontinu.</p>
      <p><b>Pleiotropi.</b> Alel sel sabit mengubah satu asam amino pada hemoglobin. Efeknya mencakup sel darah merah berbentuk sabit, anemia, nyeri, kerusakan beberapa organ, dan, pada heterozigot, resistensi terhadap malaria.</p>
      <p>Sifat seperti ini tidak menghasilkan perbandingan Mendel; uji khi-kuadrat terhadap 3 : 1 atau 9 : 3 : 3 : 1 akan menolaknya.</p>`,
    cam: { target: [ST.poly, -0.1, 0], az: 0, el: 4, dist: 25 }, lit: 'polyDots', look: {}, scene: 'poly',
    fig: "Tiga gen saling menambah",
  },
  {
    kicker: '5.4', title: "Gen di luar inti", sub: "mitokondria berasal dari sel telur",
    body: `
      <p class="lede">Mitokondria dan kloroplas memiliki DNA sendiri. Gen-gennya tidak mengikuti hukum Mendel.</p>
      <p>Organel-organel ini tidak dibagi oleh meiosis. Organel dibagikan secara acak ke sel anak dan gamet, bersama sitoplasma.</p>
      <p>Pada manusia dan hewan lain, mitokondria zigot berasal dari sel telur. Sperma membawa inti selnya; sedikit mitokondrianya, di bagian tengah, dihancurkan di dalam sel telur. Jadi sifat yang dikodekan dalam DNA mitokondria <b>diwariskan secara maternal</b>:</p>
      <table class="data">
        <tr><th>induk yang memiliki sifat</th><th>anak yang dapat mewarisinya</th></tr>
        <tr><td>ibu</td><td>anak laki-laki dan perempuan</td></tr>
        <tr><td>ayah</td><td>tidak ada</td></tr>
      </table>
      <p>Contoh: neuropati optik herediter Leber, hilangnya penglihatan akibat mutasi pada gen mitokondria.</p>
      <p>Pada tumbuhan, kloroplas yang terpilah secara acak ke sel-sel dapat membuat daun memiliki bercak hijau dan putih (variegasi).</p>`,
    cam: { target: [ST.mito + 1.4, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'eggMito', look: {}, scene: 'mito',
    fig: "Fertilisasi, dan mitokondria milik siapa",
  },
  {
    kicker: '5.5', title: "Pengaruh lingkungan pada fenotipe", sub: "satu genotipe, lebih dari satu fenotipe",
    body: `      <p class="lede">Fenotipe dibentuk oleh gen dan lingkungan bersama-sama. Satu genotipe yang menghasilkan fenotipe berbeda pada lingkungan berbeda disebut <b>plastisitas fenotipe</b>.</p>
      <p><b>Suhu dan jenis kelamin.</b> Banyak kura-kura tidak punya kromosom kelamin; suhu telur selama perkembangan menentukan jenis kelaminnya. Pada spesies model di gambar, telur di bawah suhu pivot, ${M.TSD.pivot} °C, menetas sebagian besar jantan, di atasnya sebagian besar betina: pada 27 °C, ${pct(M.female(27))} betina; pada 31 °C, ${pct(M.female(31))}.</p>
      <table class="data">
        <tr><th>lingkungan</th><th>pengaruh</th></tr>
        <tr><td>pH tanah</td><td>hortensia berbunga biru pada tanah asam, merah muda pada tanah basa</td></tr>
        <tr><td>suhu</td><td>kelinci Himalaya menumbuhkan bulu gelap di bagian kulit yang dingin (telinga, hidung, kaki)</td></tr>
        <tr><td>musim</td><td>rubah kutub menumbuhkan bulu putih pada musim dingin, cokelat pada musim panas</td></tr>
        <tr><td>makanan</td><td>diet rendah fenilalanin mencegah disabilitas intelektual pada PKU</td></tr>
        <tr><td>nutrisi</td><td>tinggi badan manusia</td></tr>
      </table>
      <p>Enzim pigmen pada kelinci peka terhadap suhu: enzim ini hanya bekerja di bagian tubuh yang dingin. Genotipe PKU tidak berubah oleh diet; fenotipenya yang berubah.</p>`,
    cam: { target: [ST.env, 0.4, 0], az: 0, el: 4, dist: 28 }, lit: 'eggs', look: {}, scene: 'env',
    fig: "Suhu pengeraman menentukan jenis kelamin",
  },
  {
    kicker: '5.6', title: "Kromosom dan nondisjungsi", sub: "ketika meiosis salah memisahkan",
    body: `      <p class="lede">Gen terletak pada kromosom, dan pergerakan kromosom dalam meiosis menjelaskan hukum Mendel: inilah <b>teori kromosom pewarisan sifat</b>. Ketika pergerakan itu keliru, gamet mendapat jumlah kromosom yang salah.</p>
      <p><b>Nondisjunksi</b> adalah kegagalan memisah: kromosom homolog pada meiosis I, atau kromatid saudara pada meiosis II.</p>
      <table class="data">
        <tr><th>gagal pada</th><th>gamet</th></tr>
        <tr><td>meiosis I</td><td>dua <i>n</i> + 1, dua <i>n</i> − 1</td></tr>
        <tr><td>meiosis II (satu sel)</td><td>dua <i>n</i>, satu <i>n</i> + 1, satu <i>n</i> − 1</td></tr>
      </table>
      <p>Gamet <i>n</i> + 1 yang dibuahi gamet normal menghasilkan <b>trisomi</b> (2<i>n</i> + 1); gamet <i>n</i> − 1 menghasilkan <b>monosomi</b> (2<i>n</i> − 1).</p>
      <table class="data">
        <tr><th>kondisi</th><th>kromosom</th></tr>
        <tr><td>sindrom Down, trisomi 21</td><td>${M.ND.human.trisomy21}</td></tr>
        <tr><td>sindrom Turner, satu X</td><td>${M.ND.human.turner}, X</td></tr>
        <tr><td>sindrom Klinefelter</td><td>${M.ND.human.klinefelter}, XXY</td></tr>
      </table>
      <p>Sebagian besar perubahan jumlah kromosom lainnya mematikan sebelum lahir. Risiko trisomi 21 meningkat seiring usia ibu.</p>`,
    cam: { target: [ST.nd, 0, 0], az: 0, el: 3, dist: 31 }, lit: 'ndChroms', look: {}, scene: 'nd',
    fig: "Nondisjungsi pada meiosis I",
  },
  {
    kicker: '5.6', title: "Silsilah dan kelainan pada manusia", sub: "membaca pewarisan sifat dari sebuah keluarga",
    body: `      <p class="lede"><b>Silsilah</b> memetakan suatu sifat dalam keluarga: persegi menunjukkan laki-laki, lingkaran perempuan, simbol terisi penderita; garis horizontal menghubungkan orang tua, dan garis vertikal mengarah ke anak-anak mereka.</p>
      <p><b>Menalarnya.</b> II-2 terkena, tetapi orang tuanya tidak. Jadi sifatnya resesif, dan ia <i>aa</i>. Tiap orang tua memberinya satu <i>a</i> sambil menampakkan <i>A</i>: keduanya <i>Aa</i>. Anak-anaknya tidak terkena tetapi menerima <i>a</i> darinya: <i>Aa</i>.</p>
      <p>Saudarinya II-1 yang tidak terkena adalah <i>AA</i> atau <i>Aa</i>. Dari anak-anak <i>Aa</i> × <i>Aa</i> yang tidak terkena, 2 dari 3 adalah <i>Aa</i>:</p>
      <div class="eq">${tex(String.raw`P(Aa \mid \text{unaffected}) = \frac{2/4}{3/4} = \frac{2}{3}`)}</div>
      <table class="data">
        <tr><th>pola</th><th>ciri</th><th>contoh</th></tr>
        <tr><td>autosomal resesif</td><td>melompati generasi; anak terkena dari orang tua tidak terkena</td><td>fibrosis kistik, anemia sel sabit</td></tr>
        <tr><td>autosomal dominan</td><td>setiap penderita punya orang tua yang terkena</td><td>penyakit Huntington</td></tr>
        <tr><td>resesif terpaut X</td><td>kebanyakan laki-laki, melalui ibu pembawa</td><td>hemofilia</td></tr>
        <tr><td>mitokondria</td><td>dari ibu kepada semua anaknya</td><td>LHON</td></tr>
      </table>
      <p>Tes genetik dan konseling memunculkan pertanyaan etis, sosial, dan medis: siapa yang boleh tahu hasilnya, dan apa yang harus dilakukan dengannya.</p>`,
    cam: { target: [ST.ped - 0.6, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'pedAffected', look: {}, scene: 'ped',
    fig: "Silsilah autosomal resesif",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const stage = s => M.stageOf(M.phase(s.c, M.MEIOSIS.run));
const filledOf = (s, tm, run, n) => { const u = M.phase(s.c, run), pu = M.resetting(u) ? 0 : u; return Math.max(0, Math.min(n, Math.floor((pu - tm.start - tm.dur * 0.75) / tm.step) + 1)); };
export const PLATES = {
  cell: { text: "Sel dan, setelah tiap pembelahan, sel-sel anaknya. Satu sel diploid menjadi dua sel setelah meiosis I dan empat setelah meiosis II.", facts: s => { const k = stage(s); return [['stage', M.STAGES[k][2]], ['cells', `${M.COUNTS[k][0]}`], ["kromosom per sel", `${M.COUNTS[k][1]}`]]; } },
  homologs: { text: "Dua pasang homolog, satu panjang dan satu pendek. Tiap kromosom terdiri atas dua kromatid saudara sampai meiosis II memisahkannya.", facts: s => { const k = stage(s); return [["kromatid per kromosom", `${M.COUNTS[k][2]}`], ["DNA per sel", `${M.DNA[k]} × milik satu gamet`], ["pada manusia", `2n = ${H2}, n = ${HN}`]]; } },
  tetrad: { text: "Sepasang homolog pada profase I: empat kromatid, dua saudara merah dan dua biru. Gen A dan B ada pada homolog merah; a dan b pada homolog biru.", facts: () => [['chromatids', '4'], ['homologues', '2']] },
  chiasma: { text: "Pindah silang: satu kromatid merah dan satu biru putus di titik yang sama lalu menyambung satu sama lain, menukar semua bagian di bawahnya.", facts: () => M.CROSS_OUT.map(([g, k]) => [g, k]) },
  assortPairs: { text: "Dua pasang homolog pada metafase I. Sisi yang dihadapi kromosom merah dari satu pasang bersifat acak, dan tidak bergantung pada pasangan lainnya.", facts: s => [['now', M.orient(M.phase(s.c, M.ASSORT.run)) < 0.5 ? "A dengan B, a dengan b" : "A dengan b, a dengan B"], ['pairs', '2'], ['arrangements', '2']] },
  gameteTypes: { text: "Empat jenis gamet. Tiap susunan menghasilkan dua di antaranya; dalam banyak meiosis, keempatnya sama umum.", facts: () => [['kinds', `2² = ${M.gameteKinds(2)}`], ["manusia, n = 23", big(M.HUMAN_GAMETES)]] },
  monoGametes: { text: "Gamet tanaman Rr: separuh membawa R, separuh r, karena homolog yang membawanya berpisah pada meiosis I. Merah: R; putih: r.", facts: () => [['P(R)', '1/2'], ['P(r)', '1/2']] },
  monoCells: { text: "Setiap kotak adalah satu pembuahan, dengan peluang sama: satu alel dari sel telur, satu dari sperma.", facts: s => [['filled', `${filledOf(s, M.MONO, M.MONO.run, 4)} dari 4`], ['genotypes', "1 RR : 2 Rr : 1 rr"]] },
  monoSeeds: { text: "Biji keturunannya. RR dan Rr bulat, rr keriput.", facts: () => [['round', '3/4'], ['wrinkled', '1/4'], ["Mendel", `${big(M.MENDEL[0].D)} : ${big(M.MENDEL[0].R)}`]] },
  diGametes: { text: "Empat jenis gamet tanaman RrYy, masing-masing seperempat, karena kedua gen berada pada kromosom yang berbeda. Bola merah adalah alel dominan R dan Y.", facts: () => M.DI_GAMETES.map(g => [g, '1/4']) },
  diCells: { text: "Enam belas pembuahan dengan peluang sama, masing-masing 1/4 × 1/4 = 1/16.", facts: s => [['filled', `${filledOf(s, M.DI, M.DI.run, 16)} dari 16`]] },
  diSeeds: { text: "Keturunannya. Bentuk: bulat atau keriput. Warna: putih untuk kuning, abu-abu untuk hijau.", facts: () => CLS.map((c, k) => [c, `${M.DI_COUNTS[k]}/16`]) },
  diBars: { text: "Empat fenotipe yang dihitung dari kotak: 9 : 3 : 3 : 1.", facts: () => CLS.map((c, k) => [c, `${M.DI_COUNTS[k]}`]) },
  observed: { text: "Hasil hitung Mendel untuk F₂ persilangan dihibrid, dihitung seiring jalannya gambar.", facts: () => CLS.map((c, k) => [c, `${M.OBS[k]}`]) },
  expected: { text: "Yang diprediksi 9 : 3 : 3 : 1 untuk jumlah biji yang sama: total dikali 9/16, 3/16, 3/16, dan 1/16.", facts: () => CLS.map((c, k) => [c, `${M.EXP[k]}`]) },
  chiBar: { text: "χ² = Σ (o − e)²/e, dibandingkan dengan nilai kritis untuk 3 derajat kebebasan pada p = 0.05. Di bawah garis: gagal menolak hipotesis nol.", facts: () => [['χ²', f(M.CHI2)], ["nilai kritis", `${M.CRIT[3]}`], ['conclusion', "gagal menolak"]] },
  linkChroms: { text: "Satu kromatid dari tiap homolog: A dan B pada yang merah, a dan b pada yang biru. Pindah silang menukar semua bagian di sebelah kanannya.", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [["pindah silang pada", f(x, 1)], ["A pada", `${M.LINK.A}`], ["B pada", `${M.LINK.B}`], ['result', M.xoBetween(x) ? 'recombinant' : 'parental']]; } },
  crossPoint: { text: "Letak pindah silang pada meiosis ini. Hanya pindah silang di antara kedua gen yang merekombinasikannya, sehingga gen yang lebih berjauhan lebih sering berekombinasi.", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [["antara A dan B", M.xoBetween(x) ? 'yes' : 'no']]; } },
  testcross: { text: "Uji silang lalat AaBb dengan aabb. Kelas parental jauh lebih banyak daripada kelas rekombinan: gen-gennya bertaut.", facts: () => [['recombinants', `${M.TC_REC} of ${M.TC_N}`], ['frequency', pct(M.RF)], ['distance', `${+(M.RF * 100).toFixed(1)} unit peta`]] },
  sexGametes: { text: "Sel telur induk betina membawa Xᴿ atau Xʳ; sperma induk jantan membawa Xᴿ atau Y miliknya.", facts: () => [['eggs', "Xᴿ, Xʳ"], ['sperm', "Xᴿ, Y"]] },
  sexCells: { text: "Tiap pembuahan. Sel telur dengan X ayah menjadi anak perempuan; dengan Y-nya, anak laki-laki.", facts: s => [['filled', `${filledOf(s, M.SEX, M.SEX.run, 4)} dari 4`]] },
  eyes: { text: "Mata keturunannya: merah atau putih. Semua anak perempuan bermata merah; separuh anak laki-laki bermata putih.", facts: () => [['daughters', "semuanya merah"], ['sons', "1/2 merah, 1/2 putih"]] },
  polyDots: { text: "Tiap titik adalah satu dari 64 keturunan yang peluangnya sama, pada kolom sesuai jumlah alel kapitalnya.", facts: s => { const u = M.phase(s.c, M.POLY.run); return [['fallen', `${M.polyFallen(M.resetting(u) ? 0 : u)} of ${M.POLY_N}`]]; } },
  polyExpected: { text: "Jumlah yang diharapkan: banyaknya cara mendapatkan k alel kapital dari 6 kali pengambilan.", facts: () => M.POLY_COUNTS.map((n, k) => [`${k} capitals`, `${n}/64`]) },
  egg: { text: "Sel telur: intinya, dan seluruh sitoplasma yang dimiliki zigot pada awalnya.", facts: () => [['gives', "inti, sitoplasma, mitokondria"]] },
  eggMito: { text: "Mitokondria sel telur, masing-masing dengan DNA sendiri. Hanya inilah yang dipertahankan keturunannya.", facts: () => [["pada gambar", `${M.MITO.egg}`]] },
  sperm: { text: "Sperma. Kepalanya membawa inti ayah ke dalam sel telur; ekornya tertinggal.", facts: () => [['gives', "inti haploid"]] },
  spermMito: { text: "Mitokondria sperma, di bagian tengahnya, yang menggerakkan ekor. Di dalam sel telur, mitokondria ini dihancurkan.", facts: s => [['left', `${Math.round(100 * M.spermMitoLeft(M.phase(s.c, M.MITO.run)))}%`]] },
  tsdCurve: { text: "Proporsi telur yang menetas betina terhadap suhu inkubasi, untuk kura-kura model dengan suhu pivot 29 °C.", facts: s => { const T = M.tsdT(s.c); return [['temperature', `${f(T, 1)} °C`], ['female', pct(M.female(T))]]; } },
  eggs: { text: "Satu sarang yang dierami pada suhu yang ditandai: merah menetas betina, biru jantan. Gen sama; suhu yang menentukan.", facts: s => { const T = M.tsdT(s.c), n = Math.round(M.TSD.clutch * M.female(T)); return [['female', `${n}`], ['male', `${M.TSD.clutch - n}`]]; } },
  ndCell: { text: "Sel yang membelah dan sel-sel anaknya. Setelah nondisjunksi pada meiosis I, satu sel anak punya kedua homolog dan yang lain tidak punya sama sekali.", facts: () => [['gametes', "n + 1, n + 1, n − 1, n − 1"]] },
  ndChroms: { text: "Satu pasang homolog yang gagal berpisah pada meiosis I: keduanya menuju kutub yang sama. Meiosis II lalu memisahkan kromatid saudara seperti biasa.", facts: () => [["pada manusia", "trisomi 21: 47 kromosom"]] },
  pedUnaffected: { text: "Orang yang tidak terkena: genotipe AA atau Aa. Sebagian dapat dibuktikan sebagai pembawa dari kerabatnya.", facts: () => M.PEOPLE.filter(p => !p.aff).map(p => [p.id, p.g]) },
  pedAffected: { text: "II-2, terkena: aa, meskipun kedua orang tuanya tidak terkena. Itulah ciri sifat resesif.", facts: () => [['genotype', 'aa']] },
  pedWork: { text: "Urutan penentuan genotipe: anak laki-laki yang terkena lebih dulu, lalu orang tuanya, lalu anak-anaknya.", facts: () => M.PEOPLE.map(p => [p.id, p.g]) },
};
