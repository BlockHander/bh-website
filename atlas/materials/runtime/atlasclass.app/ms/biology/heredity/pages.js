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
    kicker: "Bab 5", title: "Kebakaan", sub: "meiosis dan Mendel",
    body: `
      <p class="lede">Seorang ibu atau bapa mewariskan separuh daripada kromosomnya. Separuh yang mana ialah soal kebarangkalian, dan kebarangkalian itulah yang dikira oleh Mendel.</p>
      <p>Dalam rajah, sel dengan empat kromosom menghasilkan empat sel dengan dua kromosom. Kromosom merah datang daripada ibu sel itu, yang biru daripada bapanya. Setiap sel baharu mendapat satu daripada setiap pasangan, tetapi yang mana satu adalah rawak.</p>
      <p>Bab ini mengikuti kromosom melalui <b>meiosis</b>, menunjukkan bagaimana meiosis mengocok kromosom, dan menggunakan kebarangkalian untuk meramal anak daripada sesuatu kacukan. Kemudian bab ini beralih kepada corak yang tidak diterangkan oleh nisbah Mendel, peranan persekitaran dalam fenotip, dan apa yang berlaku apabila kromosom diasingkan dengan salah.</p>`,
    cam: { target: [ST.meiosis, 0, 0], az: -10, el: 8, dist: 33 }, lit: 'homologs', look: {}, scene: 'meiosis',
    fig: "Meiosis dalam sel dengan 2n = 4",
  },
  {
    kicker: '5.1', title: "Meiosis", sub: "satu sel diploid, empat sel haploid",
    body: `
      <p class="lede">Meiosis menghasilkan gamet (telur dan sperma) dengan separuh bilangan kromosom induk.</p>
      <p>Sel <b>diploid</b> (2<i>n</i>) mempunyai dua set kromosom, satu set daripada setiap ibu bapa. Dua kromosom dalam satu pasangan ialah <b>kromosom homolog</b>: panjangnya sama, genya sama dan dalam susunan yang sama, mungkin dengan versi (<b>alel</b>) gen yang berbeza. Sel badan manusia mempunyai 2<i>n</i> = ${H2}; gamet manusia ialah <b>haploid</b>, <i>n</i> = ${HN}.</p>
      <p>Sebelum meiosis, DNA disalin, jadi setiap kromosom terdiri daripada dua <b>kromatid kembar</b> yang serupa, bercantum pada sentromer. Kemudian berlaku dua pembahagian:</p>
      <p><b>Meiosis I</b> mengasingkan homolog. Pasangan sejajar bersama di tengah sel dan satu daripada setiap pasangan pergi ke setiap kutub. Setiap satu daripada dua sel itu kini haploid, walaupun kromosomnya masih mempunyai dua kromatid.</p>
      <p><b>Meiosis II</b> mengasingkan kromatid kembar, seperti mitosis. Hasilnya: empat sel haploid.</p>
      <table class="data">
        <tr><th>dalam rajah</th><th>sel</th><th>kromosom setiap sel</th><th>kromatid setiap satu</th><th>DNA setiap sel</th></tr>
        ${stageRow("sebelum meiosis I", 0)}${stageRow("selepas meiosis I", 3)}${stageRow("selepas meiosis II", 5)}
      </table>
      <p>DNA setiap sel dalam unit satu gamet. Mitosis mengekalkan bilangan kromosom dan menghasilkan sel yang serupa; meiosis mengurangkannya separuh dan menghasilkan sel yang berbeza. Persenyawaan menyatukan dua gamet haploid dan memulihkan 2<i>n</i>.</p>`,
    cam: { target: [ST.meiosis, 0, 0], az: 0, el: 3, dist: 31 }, lit: 'cell', look: {}, scene: 'meiosis',
    fig: "Dua pembahagian mengurangkan bilangan separuh",
  },
  {
    kicker: '5.2', title: "Pindah silang", sub: "kromosom homolog bertukar segmen",
    body: `
      <p class="lede">Semasa homolog berpasangan pada permulaan meiosis I, kromatid bukan kembar bertukar segmen yang sepadan. Ini ialah <b>pindah silang</b>.</p>
      <p>Homolog yang berpasangan, empat kromatid bersama, membentuk <b>tetrad</b>. Satu kromatid homolog merah dan satu kromatid homolog biru putus pada tempat yang sama dan bercantum sesama sendiri. Titik persilangan itu ialah <b>kiasma</b>.</p>
      <p>Dalam rajah, gen <i>A</i> terletak di atas pindah silang dan gen <i>B</i> di bawahnya. Homolog merah membawa <i>A</i> dan <i>B</i>, yang biru membawa <i>a</i> dan <i>b</i>. Selepas meiosis, empat kromatid itu membawa:</p>
      <table class="data">
        <tr>${M.CROSS_OUT.map(([g]) => `<td><i>${g}</i></td>`).join('')}</tr>
        <tr>${M.CROSS_OUT.map(([, k]) => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>Kromatid <b>rekombinan</b> membawa gabungan alel yang tidak dimiliki oleh kedua-dua kromosom induk. Pindah silang menjadikan setiap kromosom yang diterima gamet sebagai tampalan kedua-dua homolog, bukan salinan salah satunya.</p>
      <p>Dua gen yang berjauhan pada kromosom lebih berkemungkinan mempunyai pindah silang berlaku di antara keduanya berbanding dua gen yang berdekatan (5.4).</p>`,
    cam: { target: [ST.cross, -0.1, 0], az: -6, el: 4, dist: 21 }, lit: 'chiasma', look: {}, scene: 'cross',
    fig: "Pindah silang antara A dan B",
  },
  {
    kicker: '5.2', title: "Percambahan bebas dan persenyawaan rawak", sub: "lebih banyak gabungan daripada jumlah manusia",
    body: `
      <p class="lede">Pada metafasa I, setiap pasangan homolog sejajar dengan kromosom daripada ibunya di satu sisi atau sisi yang lain, secara bebas daripada setiap pasangan lain. Ini ialah <b>percambahan bebas</b>.</p>
      <p>Dalam rajah, pasangan panjang membawa gen <i>A</i> dan pasangan pendek membawa gen <i>B</i>. Satu susunan menghantar <i>A B</i> ke satu kutub dan <i>a b</i> ke kutub yang lain. Imej cerminnya menghantar <i>A b</i> dan <i>a B</i>. Dalam banyak meiosis, keempat-empat jenis gamet adalah sama banyak.</p>
      <p>Dengan <i>n</i> pasangan, terdapat 2<sup><i>n</i></sup> gabungan. Bagi manusia, <i>n</i> = ${HN}:</p>
      <div class="eq">${tex(String.raw`2^{${HN}} = ${big(M.HUMAN_GAMETES).replace(/,/g, '{,}')}`)}</div>
      <p><b>Persenyawaan rawak.</b> Mana-mana satu telur ini boleh bertemu mana-mana satu sperma ini, jadi sepasang ibu bapa boleh menghasilkan ${tex.inline(String.raw`2^{${HN}} \times 2^{${HN}}`)} ≈ ${sci(M.HUMAN_ZYGOTES)} zigot yang berbeza, sebelum pindah silang menambah lagi.</p>
      <p>Pindah silang, percambahan bebas dan persenyawaan rawak bersama-sama menjadikan setiap anak daripada pembiakan seks unik secara genetik (selain kembar seiras), dan memberi pemilihan semula jadi kepelbagaian untuk bertindak.</p>`,
    cam: { target: [ST.assort, -0.85, 0], az: 0, el: 4, dist: 26.5 }, lit: 'gameteTypes', look: {}, scene: 'assort',
    fig: "Dua pasang, dua cara penjajaran",
  },
  {
    kicker: '5.3', title: "Hukum segregasi Mendel", sub: "satu alel daripada setiap induk",
    body: `      <p class="lede">Mendel mengawan silang pokok kacang dan mengira keturunannya. Apabila beliau mengawan silang hibrid tumbuhan berbiji bulat dan berbiji berkedut, generasi seterusnya (F<sub>2</sub>) lebih kurang 3 bulat : 1 berkedut.</p>
      <table class="data">
        <tr><th>sifat</th><th>dominan</th><th>resesif</th><th>nisbah</th></tr>
        ${M.MENDEL.map(m => `<tr><td>${m.trait}</td><td>${big(m.D)} ${m.dom}</td><td>${big(m.R)} ${m.rec}</td><td>${f(M.ratio(m))} : 1</td></tr>`).join('')}
      </table>
      <p>Suatu gen wujud dalam bentuk alel: <i>R</i> (bulat) dan <i>r</i> (berkedut). Pasangan alel suatu organisma ialah <b>genotip</b>nya; sifat yang ditunjukkannya ialah <b>fenotip</b>nya. <i>RR</i> dan <i>rr</i> ialah <b>homozigus</b>, <i>Rr</i> ialah <b>heterozigus</b>. <i>R</i> bersifat <b>dominan</b>: biji <i>Rr</i> berbentuk bulat. <i>r</i> bersifat <b>resesif</b>: ia hanya ditunjukkan dalam <i>rr</i>.</p>
      <p><b>Hukum segregasi.</b> Dua alel bagi suatu gen berpisah ke dalam gamet yang berbeza, dan separuh gamet membawa setiap alel. Itulah meiosis I: kromosom homolog yang membawanya bergerak ke kutub bertentangan.</p>
      <p><b>Segi empat Punnett</b> mengawan silang setiap jenis ovum dengan setiap jenis sperma: <i>Rr</i> × <i>Rr</i> memberikan 1 <i>RR</i> : 2 <i>Rr</i> : 1 <i>rr</i>, jadi 3 bulat : 1 berkedut.</p>
      <p>Biji bulat mungkin <i>RR</i> atau <i>Rr</i>. <b>Kacukan uji</b> dengan tumbuhan <i>rr</i> menunjukkan yang mana satu: <i>RR</i> memberikan semua keturunan bulat, <i>Rr</i> separuh berkedut.</p>`,
    cam: { target: [ST.mono + 0.2, 0.1, 0], az: 0, el: 4, dist: 21 }, lit: 'monoSeeds', look: {}, scene: 'mono',
    fig: "Rr × Rr",
  },
  {
    kicker: '5.3', title: "Dua gen dan petua kebarangkalian", sub: '9 : 3 : 3 : 1',
    body: `      <p class="lede">Gen pada kromosom yang berbeza diwarisi secara bebas antara satu sama lain: <b>hukum pengasortian bebas</b> Mendel, hasil pasangan kromosom yang bergaris secara bebas (5.2).</p>
      <p>Jadi dua gen boleh dikendalikan satu demi satu dan digabungkan dengan dua peraturan:</p>
      <p><b>Petua darab.</b> Bagi peristiwa bebas, P(<i>A</i> dan <i>B</i>) = P(<i>A</i>) × P(<i>B</i>).<br><b>Petua tambah.</b> Bagi peristiwa yang saling eksklusif, P(<i>A</i> atau <i>B</i>) = P(<i>A</i>) + P(<i>B</i>).</p>
      <p><b>Contoh.</b> <i>RrYy</i> × <i>RrYy</i>, dengan kuning (<i>Y</i>) dominan terhadap hijau (<i>y</i>). Setiap gen secara berasingan memberikan 3/4 dominan, 1/4 resesif:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{round, yellow}) &= \tfrac34\times\tfrac34 = \tfrac{9}{16}\\ P(\text{wrinkled, green}) &= \tfrac14\times\tfrac14 = \tfrac{1}{16}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>fenotip</th>${CLS.map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>daripada 16</th>${M.DI_COUNTS.map(k => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>Petua tambah mencari heterozigot: daripada <i>Rr</i> × <i>Rr</i>, <i>Rr</i> terhasil sebagai ovum <i>R</i> dengan sperma <i>r</i> atau ovum <i>r</i> dengan sperma <i>R</i>, ¼ + ¼ = ½.</p>
      <p>Petua ini boleh digunakan apabila segi empat Punnett tidak praktikal: daripada <i>AaBbCc</i> × <i>AaBbCc</i>, P(<i>aabbcc</i>) = (¼)³ = 1/64.</p>
      <p>Dalam rajah, bentuk setiap biji ialah bentuknya sendiri; putih mewakili kuning dan kelabu mewakili hijau.</p>`,
    cam: { target: [ST.di + 0.1, 0.1, 0], az: 0, el: 4, dist: 33 }, lit: 'diSeeds', look: {}, scene: 'di',
    fig: "RrYy × RrYy",
  },
  {
    kicker: '5.3', title: "Menguji nisbah: khi kuasa dua", sub: "adakah perbezaan itu hanya kebetulan?",
    body: `      <p class="lede">Kiraan sebenar tidak pernah sepadan tepat dengan nisbah yang diramalkan. <b>Ujian khi kuasa dua</b> menilai sama ada perbezaan itu cukup kecil untuk dianggap kebetulan.</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e}`)}</div>
      <p>dengan <i>o</i> ialah setiap kiraan cerapan dan <i>e</i> kiraan jangkaan. <b>Hipotesis nul</b> di sini: kedua-dua gen diasortkan secara bebas, jadi F<sub>2</sub> ialah 9 : 3 : 3 : 1. Mendel mengira ${M.NTOT} biji:</p>
      <table class="data">
        <tr><th></th><th><i>o</i></th><th><i>e</i></th><th>(<i>o</i> − <i>e</i>)²/<i>e</i></th></tr>
        ${CLS.map((c, k) => `<tr><td>${c}</td><td>${M.OBS[k]}</td><td>${M.EXP[k]}</td><td>${f((M.OBS[k] - M.EXP[k]) ** 2 / M.EXP[k], 3)}</td></tr>`).join('')}
        <tr><th>jumlah</th><td>${M.NTOT}</td><td>${M.NTOT}</td><td>χ² = ${f(M.CHI2, 2)}</td></tr>
      </table>
      <p>Darjah kebebasan = bilangan kelas − 1 = ${M.CHI.df}. Daripada lembaran formula, nilai genting pada <i>p</i> = 0.05 ialah ${M.CRIT[3]}. Oleh sebab ${f(M.CHI2)} < ${M.CRIT[3]}, kita <b>gagal menolak</b> hipotesis nul: sisihan sebesar ini ialah yang diberikan oleh kebetulan.</p>
      <p>Nilai χ² yang melebihi nilai genting akan menolaknya: gen itu mungkin terangkai (5.4), atau satu genotip mungkin kurang bertahan hidup. Gunakan kiraan, jangan sekali-kali peratusan; dan kegagalan menolak menyokong sesuatu hipotesis tetapi tidak membuktikannya.</p>`,
    cam: { target: [ST.chi + 0.8, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'chiBar', look: {}, scene: 'chi',
    fig: "Cerapan berbanding jangkaan",
  },
  {
    kicker: '5.4', title: "Gen berpaut dan unit peta", sub: "gen yang diwarisi bersama",
    body: `      <p class="lede">Gen yang berdekatan pada kromosom yang sama adalah <b>terangkai</b>: gen itu cenderung diwarisi bersama, dan tidak diasortkan secara bebas.</p>
      <p>Hanya pindah silang antara gen itu yang memisahkannya. Dalam rajah, pindah silang antara <i>A</i> dan <i>B</i> menghasilkan kromatid rekombinan; pindah silang di luar bahagian itu mengekalkan gabungan seperti asal.</p>
      <p><b>Kacukan uji.</b> Seekor lalat yang mendapat <i>A B</i> daripada satu induk dan <i>a b</i> daripada induk yang lain dikacuk dengan <i>aabb</i>. Jika gen diasortkan secara bebas, empat kelas itu ialah 1 : 1 : 1 : 1. Ternyata tidak:</p>
      <table class="data">
        <tr><th>keturunan</th><th>bilangan</th><th></th></tr>
        ${M.TESTCROSS.map(([g, n, k]) => `<tr><td><i>${g}</i></td><td>${n}</td><td>${k}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\text{RF} = \frac{${M.TESTCROSS[2][1]} + ${M.TESTCROSS[3][1]}}{${M.TC_N}} = ${M.RF.toFixed(2)}`)}</div>
      <p>RF ialah <b>kekerapan rekombinasi</b>. Satu <b>unit peta</b> (sentimorgan) ialah 1% rekombinasi, jadi <i>A</i> dan <i>B</i> terpisah sejauh ${+(M.RF * 100).toFixed(1)} unit peta. Semakin jauh jaraknya, semakin banyak pindah silang berlaku di antaranya: kekerapan lebih tinggi. Ia tidak pernah melebihi 50%, iaitu nilai bagi gen yang tidak terangkai.</p>
      <p><b>Pemetaan.</b> Jika <i>A</i>–<i>B</i> ialah ${M.MAP3.AB}, <i>B</i>–<i>C</i> ialah ${M.MAP3.BC} dan <i>A</i>–<i>C</i> ialah ${M.MAP3.AC}, maka ${M.MAP3.AB} + ${M.MAP3.BC} = ${M.MAP3.AC}: susunannya ialah <i>A</i>–<i>B</i>–<i>C</i>.</p>`,
    cam: { target: [ST.link, -1.1, 0], az: 0, el: 4, dist: 29 }, lit: 'crossPoint', look: {}, scene: 'link',
    fig: "Tempat pindah silang berlaku",
  },
  {
    kicker: '5.4', title: "Gen terpaut seks", sub: "anak lelaki mendapat X daripada ibu",
    body: `      <p class="lede">Pada manusia dan lalat buah, betina ialah XX dan jantan XY. Gen pada kromosom X ialah <b>terangkai X</b>; kromosom Y yang kecil membawa sedikit gen.</p>
      <p>Jantan mempunyai satu X, jadi apa-apa alel yang dibawanya akan ditunjukkan, sama ada dominan atau resesif. Betina menunjukkan sifat resesif terangkai X hanya jika kedua-dua X-nya membawa alel itu; dengan satu salinan, dia ialah <b>pembawa</b>.</p>
      <p><b>Lalat Morgan.</b> Mata putih (<i>r</i>) ialah alel resesif terangkai X. Betina pembawa X<sup><i>R</i></sup>X<sup><i>r</i></sup> × jantan bermata merah X<sup><i>R</i></sup>Y:</p>
      <table class="data">
        <tr><th></th><th>anak perempuan</th><th>anak lelaki</th></tr>
        <tr><td>mata merah</td><td>semua (separuh pembawa)</td><td>separuh</td></tr>
        <tr><td>mata putih</td><td>tiada</td><td>separuh</td></tr>
      </table>
      <p>Seorang bapa memberikan X-nya kepada setiap anak perempuan dan Y-nya kepada setiap anak lelaki. Jadi sifat resesif terangkai X jauh lebih lazim pada lelaki, biasanya sampai kepada mereka melalui ibu pembawa, dan tidak pernah diwarisi daripada bapa kepada anak lelaki.</p>
      <p>Contoh pada manusia: buta warna merah–hijau dan hemofilia.</p>`,
    cam: { target: [ST.sex + 0.1, 0.1, 0], az: 0, el: 4, dist: 24 }, lit: 'eyes', look: {}, scene: 'sex',
    fig: "Xᴿ Xʳ × Xᴿ Y",
  },
  {
    kicker: '5.4', title: "Melangkaui dominan ringkas", sub: "pelbagai corak pewarisan",
    body: `      <p class="lede">Nisbah Mendel mengandaikan satu gen, dua alel, satu dominan, dan satu sifat. Banyak sifat tidak mematuhi salah satu andaian itu.</p>
      <table class="data">
        <tr><th>corak</th><th>apa yang berlaku</th><th>contoh</th></tr>
        <tr><td><b>dominan tak lengkap</b></td><td>heterozigot berada di antara kedua-duanya</td><td>bunga snapdragon merah × putih memberikan merah jambu; F<sub>2</sub> 1 merah : 2 merah jambu : 1 putih</td></tr>
        <tr><td><b>kodominan</b></td><td>kedua-dua alel ditunjukkan sepenuhnya</td><td><i>I<sup>A</sup>I<sup>B</sup></i>: darah jenis AB</td></tr>
        <tr><td><b>alel berganda</b></td><td>lebih daripada dua alel dalam populasi</td><td>ABO: <i>I<sup>A</sup></i>, <i>I<sup>B</sup></i>, <i>i</i></td></tr>
        <tr><td><b>poligen</b></td><td>beberapa gen menokok</td><td>ketinggian manusia, warna kulit</td></tr>
        <tr><td><b>pleiotropi</b></td><td>satu gen menjejaskan beberapa sifat</td><td>alel sel sabit</td></tr>
      </table>
      <p><b>Poligen.</b> Dalam rajah, tiga gen masing-masing menambah satu unit sifat bagi setiap alel huruf besar. <i>AaBbCc</i> × <i>AaBbCc</i> memberikan 64 gabungan yang sama kebarangkaliannya, dan bilangan alel huruf besar membentuk taburan loceng, ${M.POLY_COUNTS.join(' : ')}. Dengan lebih banyak gen, dan pengaruh persekitaran, anak tangga itu menjadi kabur lalu membentuk variasi selanjar.</p>
      <p><b>Pleiotropi.</b> Alel sel sabit mengubah satu asid amino hemoglobin. Kesannya termasuk sel darah merah berbentuk sabit, anemia, kesakitan, kerosakan beberapa organ, dan, pada heterozigot, kerintangan terhadap malaria.</p>
      <p>Sifat sedemikian tidak memberikan nisbah Mendel; ujian khi kuasa dua terhadap 3 : 1 atau 9 : 3 : 3 : 1 akan menolaknya.</p>`,
    cam: { target: [ST.poly, -0.1, 0], az: 0, el: 4, dist: 25 }, lit: 'polyDots', look: {}, scene: 'poly',
    fig: "Tiga gen bergabung",
  },
  {
    kicker: '5.4', title: "Gen di luar nukleus", sub: "mitokondria datang bersama ovum",
    body: `      <p class="lede">Mitokondria dan kloroplas mempunyai DNA sendiri. Gen mereka tidak mengikut hukum Mendel.</p>
      <p>Organel ini tidak dibahagikan oleh meiosis. Ia dibahagikan secara rawak kepada sel anak dan gamet, bersama sitoplasma.</p>
      <p>Pada manusia dan haiwan lain, mitokondria zigot datang daripada ovum. Sperma membawa nukleusnya; sedikit mitokondrianya, di bahagian tengah, dimusnahkan dalam ovum. Jadi sifat yang dikodkan dalam DNA mitokondria <b>diwarisi secara maternal</b>:</p>
      <table class="data">
        <tr><th>induk yang mempunyai sifat itu</th><th>anak yang boleh mewarisinya</th></tr>
        <tr><td>ibu</td><td>anak lelaki dan anak perempuan</td></tr>
        <tr><td>bapa</td><td>tiada</td></tr>
      </table>
      <p>Contoh: neuropati optik keturunan Leber, kehilangan penglihatan yang disebabkan oleh mutasi pada gen mitokondria.</p>
      <p>Pada tumbuhan, kloroplas yang diasingkan secara rawak ke dalam sel boleh menjadikan daun berbintik hijau dan putih (kebelangan).</p>`,
    cam: { target: [ST.mito + 1.4, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'eggMito', look: {}, scene: 'mito',
    fig: "Persenyawaan dan mitokondria siapa",
  },
  {
    kicker: '5.5', title: "Kesan persekitaran terhadap fenotip", sub: "satu genotip, lebih daripada satu fenotip",
    body: `      <p class="lede">Fenotip dihasilkan oleh gen dan persekitaran bersama-sama. Satu genotip yang menghasilkan fenotip berbeza dalam persekitaran berbeza ialah <b>keplastikan fenotip</b>.</p>
      <p><b>Suhu dan jantina.</b> Banyak kura-kura tidak mempunyai kromosom seks; suhu telur semasa perkembangan menentukan jantina. Dalam spesies model pada rajah, telur di bawah suhu pivot, ${M.TSD.pivot} °C, menetas kebanyakannya jantan, dan di atasnya kebanyakannya betina: pada 27 °C, ${pct(M.female(27))} betina; pada 31 °C, ${pct(M.female(31))}.</p>
      <table class="data">
        <tr><th>persekitaran</th><th>kesan</th></tr>
        <tr><td>pH tanah</td><td>hidrangea berbunga biru dalam tanah berasid, merah jambu dalam tanah beralkali</td></tr>
        <tr><td>suhu</td><td>arnab Himalaya menumbuhkan bulu gelap di tempat kulit sejuk (telinga, hidung, kaki)</td></tr>
        <tr><td>musim</td><td>musang artik menumbuhkan bulu putih pada musim sejuk, perang pada musim panas</td></tr>
        <tr><td>diet</td><td>diet rendah fenilalanina mencegah kecacatan intelek akibat PKU</td></tr>
        <tr><td>pemakanan</td><td>ketinggian manusia</td></tr>
      </table>
      <p>Enzim pigmen arnab peka terhadap suhu: ia hanya berfungsi di bahagian badan yang sejuk. Genotip PKU tidak berubah dengan diet; fenotipnya berubah.</p>`,
    cam: { target: [ST.env, 0.4, 0], az: 0, el: 4, dist: 28 }, lit: 'eggs', look: {}, scene: 'env',
    fig: "Suhu pengeraman menentukan jantina",
  },
  {
    kicker: '5.6', title: "Kromosom dan tak disjunksi", sub: "apabila meiosis tersilap mengasing",
    body: `      <p class="lede">Gen terletak pada kromosom, dan pergerakan kromosom dalam meiosis menerangkan hukum Mendel: inilah <b>teori kromosom pewarisan</b>. Apabila pergerakan itu silap, gamet mendapat bilangan yang salah.</p>
      <p><b>Ketaksepisahan</b> ialah kegagalan untuk berpisah: kromosom homolog dalam meiosis I, atau kromatid kembar dalam meiosis II.</p>
      <table class="data">
        <tr><th>gagal dalam</th><th>gamet</th></tr>
        <tr><td>meiosis I</td><td>dua <i>n</i> + 1, dua <i>n</i> − 1</td></tr>
        <tr><td>meiosis II (satu sel)</td><td>dua <i>n</i>, satu <i>n</i> + 1, satu <i>n</i> − 1</td></tr>
      </table>
      <p>Gamet <i>n</i> + 1 yang disenyawakan oleh gamet normal menghasilkan <b>trisomi</b> (2<i>n</i> + 1); gamet <i>n</i> − 1 menghasilkan <b>monosomi</b> (2<i>n</i> − 1).</p>
      <table class="data">
        <tr><th>keadaan</th><th>kromosom</th></tr>
        <tr><td>Sindrom Down, trisomi 21</td><td>${M.ND.human.trisomy21}</td></tr>
        <tr><td>Sindrom Turner, satu X</td><td>${M.ND.human.turner}, X</td></tr>
        <tr><td>Sindrom Klinefelter</td><td>${M.ND.human.klinefelter}, XXY</td></tr>
      </table>
      <p>Kebanyakan perubahan lain pada bilangan kromosom membawa maut sebelum lahir. Risiko trisomi 21 meningkat dengan usia ibu.</p>`,
    cam: { target: [ST.nd, 0, 0], az: 0, el: 3, dist: 31 }, lit: 'ndChroms', look: {}, scene: 'nd',
    fig: "Tak disjunksi dalam meiosis I",
  },
  {
    kicker: '5.6', title: "Peta salasilah dan gangguan manusia", sub: "membaca pewarisan daripada sebuah keluarga",
    body: `      <p class="lede"><b>Pedigri</b> memetakan sifat dalam sesebuah keluarga: petak ialah lelaki, bulatan perempuan, simbol berwarna penuh terjejas; garisan mengufuk menghubungkan ibu bapa, dan garisan menegak menuju ke anak mereka.</p>
      <p><b>Langkah penyelesaian.</b> II-2 terjejas, tetapi ibu bapanya tidak. Jadi sifat itu resesif, dan dia <i>aa</i>. Setiap ibu bapa memberinya satu <i>a</i> sambil menunjukkan <i>A</i>: kedua-duanya <i>Aa</i>. Anak-anaknya tidak terjejas tetapi mendapat satu <i>a</i> daripadanya: <i>Aa</i>.</p>
      <p>Kakaknya II-1 yang tidak terjejas ialah <i>AA</i> atau <i>Aa</i>. Antara anak <i>Aa</i> × <i>Aa</i> yang tidak terjejas, 2 daripada 3 ialah <i>Aa</i>:</p>
      <div class="eq">${tex(String.raw`P(Aa \mid \text{unaffected}) = \frac{2/4}{3/4} = \frac{2}{3}`)}</div>
      <table class="data">
        <tr><th>corak</th><th>tanda</th><th>contoh</th></tr>
        <tr><td>resesif autosom</td><td>melangkau generasi; anak terjejas daripada ibu bapa tidak terjejas</td><td>fibrosis sista, penyakit sel sabit</td></tr>
        <tr><td>dominan autosom</td><td>setiap orang terjejas mempunyai ibu atau bapa yang terjejas</td><td>penyakit Huntington</td></tr>
        <tr><td>resesif terangkai-X</td><td>kebanyakannya lelaki, melalui ibu pembawa</td><td>hemofilia</td></tr>
        <tr><td>mitokondria</td><td>daripada ibu kepada semua anaknya</td><td>LHON</td></tr>
      </table>
      <p>Ujian genetik dan kaunseling menimbulkan persoalan etika, sosial dan perubatan: siapa yang patut tahu keputusan, dan apa yang perlu dilakukan dengannya.</p>`,
    cam: { target: [ST.ped - 0.6, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'pedAffected', look: {}, scene: 'ped',
    fig: "Peta salasilah autosom resesif",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const stage = s => M.stageOf(M.phase(s.c, M.MEIOSIS.run));
const filledOf = (s, tm, run, n) => { const u = M.phase(s.c, run), pu = M.resetting(u) ? 0 : u; return Math.max(0, Math.min(n, Math.floor((pu - tm.start - tm.dur * 0.75) / tm.step) + 1)); };
export const PLATES = {
  cell: { text: "Sel dan, selepas setiap pembahagian, sel anaknya. Satu sel diploid menghasilkan dua sel selepas meiosis I dan empat selepas meiosis II.", facts: s => { const k = stage(s); return [['stage', M.STAGES[k][2]], ['cells', `${M.COUNTS[k][0]}`], ["kromosom setiap sel", `${M.COUNTS[k][1]}`]]; } },
  homologs: { text: "Dua pasangan homolog, satu panjang dan satu pendek. Setiap kromosom terdiri daripada dua kromatid kembar sehingga meiosis II memisahkannya.", facts: s => { const k = stage(s); return [["kromatid setiap kromosom", `${M.COUNTS[k][2]}`], ["DNA setiap sel", `${M.DNA[k]} × bagi gamet`], ["pada manusia", `2n = ${H2}, n = ${HN}`]]; } },
  tetrad: { text: "Sepasang homolog dalam profasa I: empat kromatid, dua kembar merah dan dua biru. Gen A dan B berada pada homolog merah; a dan b pada homolog biru.", facts: () => [['chromatids', '4'], ['homologues', '2']] },
  chiasma: { text: "Pindah silang: satu kromatid merah dan satu biru putus pada titik yang sama dan bercantum semula antara satu sama lain, menukar segala-galanya di bawahnya.", facts: () => M.CROSS_OUT.map(([g, k]) => [g, k]) },
  assortPairs: { text: "Dua pasangan homolog pada metafasa I. Sebelah mana yang dihadap oleh kromosom merah bagi sesuatu pasangan adalah rawak, dan tidak bergantung pada pasangan yang lain.", facts: s => [['now', M.orient(M.phase(s.c, M.ASSORT.run)) < 0.5 ? "A dengan B, a dengan b" : "A dengan b, a dengan B"], ['pairs', '2'], ['arrangements', '2']] },
  gameteTypes: { text: "Empat jenis gamet. Setiap susunan menghasilkan dua daripadanya; dalam banyak meiosis, keempat-empatnya sama kerap.", facts: () => [['kinds', `2² = ${M.gameteKinds(2)}`], ["manusia, n = 23", big(M.HUMAN_GAMETES)]] },
  monoGametes: { text: "Gamet tumbuhan Rr: separuh membawa R, separuh r, kerana homolog yang membawanya berpisah dalam meiosis I. Merah: R; putih: r.", facts: () => [['P(R)', '1/2'], ['P(r)', '1/2']] },
  monoCells: { text: "Setiap petak ialah satu persenyawaan, sama berkemungkinan: satu alel daripada ovum, satu daripada sperma.", facts: s => [['filled', `${filledOf(s, M.MONO, M.MONO.run, 4)} daripada 4`], ['genotypes', "1 RR : 2 Rr : 1 rr"]] },
  monoSeeds: { text: "Biji benih anak. RR dan Rr bulat, rr berkedut.", facts: () => [['round', '3/4'], ['wrinkled', '1/4'], ["Mendel", `${big(M.MENDEL[0].D)} : ${big(M.MENDEL[0].R)}`]] },
  diGametes: { text: "Empat jenis gamet tumbuhan RrYy, suku setiap satu, kerana kedua-dua gen berada pada kromosom berbeza. Bola merah ialah alel dominan R dan Y.", facts: () => M.DI_GAMETES.map(g => [g, '1/4']) },
  diCells: { text: "Enam belas persenyawaan yang sama berkemungkinan, setiap satu 1/4 × 1/4 = 1/16.", facts: s => [['filled', `${filledOf(s, M.DI, M.DI.run, 16)} daripada 16`]] },
  diSeeds: { text: "Anak. Bentuk: bulat atau berkedut. Warna: putih bagi kuning, kelabu bagi hijau.", facts: () => CLS.map((c, k) => [c, `${M.DI_COUNTS[k]}/16`]) },
  diBars: { text: "Empat fenotip yang dikira daripada petak: 9 : 3 : 3 : 1.", facts: () => CLS.map((c, k) => [c, `${M.DI_COUNTS[k]}`]) },
  observed: { text: "Kiraan Mendel bagi F₂ suatu kacukan dihibrid, dikira semasa rajah dijalankan.", facts: () => CLS.map((c, k) => [c, `${M.OBS[k]}`]) },
  expected: { text: "Apa yang diramalkan oleh 9 : 3 : 3 : 1 bagi bilangan biji yang sama: jumlah didarab 9/16, 3/16, 3/16 dan 1/16.", facts: () => CLS.map((c, k) => [c, `${M.EXP[k]}`]) },
  chiBar: { text: "χ² = Σ (o − e)²/e, berbanding nilai genting bagi 3 darjah kebebasan pada p = 0.05. Di bawah garis: gagal menolak hipotesis nol.", facts: () => [['χ²', f(M.CHI2)], ["nilai genting", `${M.CRIT[3]}`], ['conclusion', "gagal menolak"]] },
  linkChroms: { text: "Satu kromatid bagi setiap homolog: A dan B pada yang merah, a dan b pada yang biru. Pindah silang menukar segala-galanya di sebelah kanannya.", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [["pindah silang pada", f(x, 1)], ["A pada", `${M.LINK.A}`], ["B pada", `${M.LINK.B}`], ['result', M.xoBetween(x) ? 'recombinant' : 'parental']]; } },
  crossPoint: { text: "Tempat berlakunya pindah silang meiosis ini. Hanya pindah silang antara kedua-dua gen yang menyusun semula gen itu, jadi gen yang lebih jauh berpisah lebih kerap bergabung semula.", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [["antara A dengan B", M.xoBetween(x) ? 'yes' : 'no']]; } },
  testcross: { text: "Kacukan uji lalat AaBb dengan aabb. Kelas induk jauh lebih banyak daripada kelas rekombinan: gen itu terangkai.", facts: () => [['recombinants', `${M.TC_REC} of ${M.TC_N}`], ['frequency', pct(M.RF)], ['distance', `${+(M.RF * 100).toFixed(1)} unit peta`]] },
  sexGametes: { text: "Ovum ibu membawa Xᴿ atau Xʳ; sperma bapa membawa Xᴿ atau Y miliknya.", facts: () => [['eggs', "Xᴿ, Xʳ"], ['sperm', "Xᴿ, Y"]] },
  sexCells: { text: "Setiap persenyawaan. Ovum dengan X bapa menjadi anak perempuan; dengan Y bapa, anak lelaki.", facts: s => [['filled', `${filledOf(s, M.SEX, M.SEX.run, 4)} daripada 4`]] },
  eyes: { text: "Mata anak: merah atau putih. Setiap anak perempuan bermata merah; separuh anak lelaki bermata putih.", facts: () => [['daughters', "semua merah"], ['sons', "1/2 merah, 1/2 putih"]] },
  polyDots: { text: "Setiap titik ialah satu daripada 64 anak yang sama berkemungkinan, dalam lajur bagi bilangan alel huruf besarnya.", facts: s => { const u = M.phase(s.c, M.POLY.run); return [['fallen', `${M.polyFallen(M.resetting(u) ? 0 : u)} of ${M.POLY_N}`]]; } },
  polyExpected: { text: "Kiraan jangkaan: bilangan cara mendapat k alel huruf besar daripada 6 cabutan.", facts: () => M.POLY_COUNTS.map((n, k) => [`${k} capitals`, `${n}/64`]) },
  egg: { text: "Ovum: nukleusnya, dan semua sitoplasma yang dimiliki zigot pada permulaan.", facts: () => [['gives', "nukleus, sitoplasma, mitokondria"]] },
  eggMito: { text: "Mitokondria ovum, masing-masing dengan DNA sendiri. Hanya inilah yang dikekalkan oleh anak.", facts: () => [["dalam rajah", `${M.MITO.egg}`]] },
  sperm: { text: "Sperma. Kepalanya membawa nukleus bapa ke dalam ovum; ekornya tertinggal.", facts: () => [['gives', "nukleus haploid"]] },
  spermMito: { text: "Mitokondria sperma, dalam bahagian tengahnya, yang menjana tenaga untuk ekor. Dalam ovum, ia dimusnahkan.", facts: s => [['left', `${Math.round(100 * M.spermMitoLeft(M.phase(s.c, M.MITO.run)))}%`]] },
  tsdCurve: { text: "Pecahan telur yang menetas menjadi betina, melawan suhu pengeraman, bagi kura-kura model dengan suhu pivot 29 °C.", facts: s => { const T = M.tsdT(s.c); return [['temperature', `${f(T, 1)} °C`], ['female', pct(M.female(T))]]; } },
  eggs: { text: "Satu telur yang dieram pada suhu yang ditanda: merah menetas betina, biru jantan. Gen sama; suhu yang menentukan.", facts: s => { const T = M.tsdT(s.c), n = Math.round(M.TSD.clutch * M.female(T)); return [['female', `${n}`], ['male', `${M.TSD.clutch - n}`]]; } },
  ndCell: { text: "Sel yang membahagi dan sel anaknya. Selepas ketaksepisahan dalam meiosis I, satu sel anak mempunyai kedua-dua homolog dan satu lagi tiada.", facts: () => [['gametes', "n + 1, n + 1, n − 1, n − 1"]] },
  ndChroms: { text: "Satu pasangan homolog yang gagal berpisah dalam meiosis I: kedua-duanya pergi ke kutub yang sama. Meiosis II kemudian memisahkan kembar seperti biasa.", facts: () => [["pada manusia", "trisomi 21: 47 kromosom"]] },
  pedUnaffected: { text: "Orang yang tidak terjejas: genotip AA atau Aa. Sebahagiannya boleh dibuktikan sebagai pembawa daripada saudara mereka.", facts: () => M.PEOPLE.filter(p => !p.aff).map(p => [p.id, p.g]) },
  pedAffected: { text: "II-2, terjejas: aa, walaupun kedua-dua ibu bapanya tidak terjejas. Itulah ciri sifat resesif.", facts: () => [['genotype', 'aa']] },
  pedWork: { text: "Urutan genotip dikira: anak lelaki yang terjejas dahulu, kemudian ibu bapanya, kemudian anak-anaknya.", facts: () => M.PEOPLE.map(p => [p.id, p.g]) },
};
