// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.POP, O = M.OUT, I95 = M.CI95, I99 = M.CI99;
const ts = I95.ts.toFixed(3), ts99 = I99.ts.toFixed(3);
const R = Math.sqrt(O.r2 / 100);
const iv = I => `(${f(I.lo, 3)}, ${f(I.hi, 3)})`;
const maxRes = Math.max(...M.RES.map(Math.abs));

export const PAGES = [
  {
    kicker: "Bab 9", title: "Inferens untuk kecerunan", sub: "adakah aliran itu benar?",
    body: `
      <p class="lede">Garis kuasa dua terkecil menerangkan satu sampel. Inferens bertanya apa yang dikatakan oleh garis itu tentang garis bagi seluruh populasi.</p>
      <p>Seorang guru memilih ${P.n} pelajar secara rawak dan merekodkan berapa jam setiap seorang belajar untuk ujian dan skor yang diperoleh. Semakin banyak jam, semakin tinggi skor, secara amnya. Tetapi adakah aliran ini benar, atau mungkinkah sampel sekecil ini menunjukkannya secara kebetulan?</p>
      <p>Rajah ini membina populasi yang jawapannya diketahui. Garis hitam ialah <b>garis regresi populasi</b>nya: skor min pada setiap bilangan jam. Pada setiap <i>x</i>, skor tertabur secara normal di sekitar garis (lengkung biru). Skor setiap pelajar diambil daripada lengkung pada jam belajarnya.</p>
      <p>Garis merah disuaikan pada sampel: kecerunan <i>b</i> = ${f(O.b, 3)}, manakala kecerunan populasi ialah β = ${P.beta}. Dalam amalan, β tidak pernah diketahui, dan <i>b</i> ialah satu-satunya yang kita ada.</p>
      <p>Bab ini menyatakan model, menunjukkan bagaimana <i>b</i> berubah dari sampel ke sampel, menyemak syarat, membina <b>selang keyakinan</b> bagi β, <b>menguji</b> sama ada β = 0, membaca semuanya daripada output komputer, dan berakhir dengan memilih tatacara yang betul daripada semua tatacara dalam kursus.</p>
    `,
    cam: { target: [ST.model + 0.4, 2.7, 0.6], az: 30, el: 13, dist: 33 }, lit: 'sample', look: {}, scene: 'model',
    fig: "Satu garis populasi, dan satu sampel",
  },
  {
    kicker: '9.1', title: "Model regresi populasi", sub: "taburan normal bagi y pada setiap x",
    body: `
      <p class="lede">Inferens untuk kecerunan mengandaikan satu model: pada setiap nilai <i>x</i>, sambutan <i>y</i> bertaburan normal, berpusat pada garis lurus, dengan serakan yang sama.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_y &= \alpha + \beta x \\ y &= \alpha + \beta x + \varepsilon,\quad \varepsilon \sim N(0,\ \sigma)\end{aligned}`)}</div>
      <p><b>α</b>, <b>β</b> dan <b>σ</b> ialah parameter: pintasan dan kecerunan garis regresi populasi, dan sisihan piawai <i>y</i> pada garis itu, yang sama bagi setiap <i>x</i>. Sampel menganggarkan setiap satu dengan satu statistik:</p>
      <table class="data">
        <tr><th>parameter</th><th>statistik</th><th>dalam rajah</th></tr>
        <tr><td>α (pintasan)</td><td><i>a</i></td><td>${P.alpha} → ${f(O.a, 3)}</td></tr>
        <tr><td>β (kecerunan)</td><td><i>b</i></td><td>${P.beta} → ${f(O.b, 3)}</td></tr>
        <tr><td>σ (SP pada garis)</td><td><i>s</i></td><td>${P.sigma} → ${f(O.s, 3)}</td></tr>
        <tr><td>μ<sub><i>y</i></sub> (min <i>y</i> pada <i>x</i>)</td><td><i>ŷ</i></td><td>α + β<i>x</i> → <i>a</i> + <i>bx</i></td></tr>
      </table>
      <p>β ialah perubahan dalam skor <b>min</b> bagi setiap jam tambahan, merentasi semua pelajar sekolah. Di sini β = ${P.beta}: pada ${M.BELLS[1]} jam min ialah ${M.mu(M.BELLS[1])}, pada ${M.BELLS[2]} jam ${M.mu(M.BELLS[2])}.</p>
      <p><i>s</i> menganggarkan σ daripada reja, dengan membahagi dengan <i>n</i> − 2 kerana dua nombor (<i>a</i> dan <i>b</i>) telah dianggarkan dahulu:</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (y_i - \hat y_i)^2}{n-2}} = ${f(O.s, 3)}`)}</div>
      <p>Soalan di sebalik setiap ujian dalam bab ini: adakah titik-titik benar-benar sejajar, atau adakah kecerunan seperti <i>b</i> muncul secara kebetulan walaupun β ialah 0?</p>
    `,
    cam: { target: [ST.model + 0.6, 2.8, 0.7], az: 42, el: 11, dist: 30 }, lit: 'bells', look: {}, scene: 'model',
    fig: "Normal pada setiap x, σ yang sama",
  },
  {
    kicker: '9.1', title: "Kecerunan sampel berbeza-beza", sub: "taburan persampelan bagi b",
    body: `
      <p class="lede">Sampel lain daripada populasi yang sama memberi garis lain, dan kecerunan lain. Kecerunan daripada semua sampel yang mungkin membentuk <b>taburan pensampelan bagi <i>b</i></b>.</p>
      <p>Dalam rajah, ${P.n} jam yang sama dikekalkan dan skor baharu diambil, ${M.NFAN} kali. Setiap garis penyuaian (merah, kemudian kelabu) condong sedikit berbeza di sekitar garis sebenar, dan setiap kecerunan jatuh ke dalam plot titik.</p>
      <p>Apabila model dipenuhi, taburan pensampelan bagi <i>b</i> ialah normal, berpusat pada β (<i>b</i> ialah penganggar <b>saksama</b>), dengan sisihan piawai</p>
      <div class="eq">${tex(String.raw`\sigma_b = \frac{\sigma}{\sigma_x\sqrt n} = \frac{${P.sigma}}{${f(M.SIGMA_X, 3)}\sqrt{${P.n}}} = ${f(M.SIGMA_B, 3)}`)}</div>
      <p>dengan σ<sub><i>x</i></sub> ialah sisihan piawai nilai <i>x</i> (membahagi dengan <i>n</i>). ${M.NFAN} kecerunan itu mempunyai min ${f(M.FAN_MEAN, 2)} dan sisihan piawai ${f(M.FAN_SD, 2)}, hampir dengan ${P.beta} dan ${f(M.SIGMA_B, 2)}.</p>
      <p><b>Apa yang menjadikan <i>b</i> kurang berubah:</b> kurang serakan pada garis (σ lebih kecil), lebih serakan dalam <i>x</i> (σ<sub><i>x</i></sub> lebih besar), dan sampel yang lebih besar. Menyebarkan nilai <i>x</i> menetapkan garis dengan lebih baik daripada mengumpulkannya.</p>
      <p>σ tidak diketahui, jadi diganti dengan <i>s</i>, dan σ<sub><i>x</i></sub>√<i>n</i> dengan <i>s<sub>x</sub></i>√(<i>n</i> − 1). Itu memberi <b>ralat piawai</b> bagi kecerunan, dan pempiawaian dengannya memberi taburan <i>t</i> dengan <i>n</i> − 2 darjah kebebasan:</p>
      <div class="eq">${tex(String.raw`SE_b = \frac{s}{s_x\sqrt{n-1}} = \frac{${f(O.s, 3)}}{${f(M.FIT.sx, 3)}\sqrt{${P.n - 1}}} = ${f(O.seB, 3)}`)}</div>
      <div class="eq">${tex(String.raw`t = \frac{b-\beta}{SE_b},\qquad df = n-2`)}</div>
    `,
    cam: { target: [ST.fan - 0.6, 2.7, 0], az: 0, el: 4, dist: 50 }, lit: 'dotplot', look: {}, scene: 'fan',
    fig: "Satu kecerunan bagi setiap sampel",
  },
  {
    kicker: '9.2', title: "Syarat untuk inferens", sub: "LINER: linear, independent, normal, equal SD, random",
    body: `
      <p class="lede">Selang dan ujian hanya boleh dipercayai apabila model sesuai. Semak lima syarat, masing-masing dengan data, sebelum sebarang pengiraan.</p>
      <table class="data">
        <tr><th>syarat</th><th>cara menyemak</th></tr>
        <tr><td><b>L</b>inear</td><td>plot serakan lebih kurang lurus; plot reja tidak menunjukkan lengkung</td></tr>
        <tr><td><b>I</b>ndependent (bebas)</td><td>pensampelan tanpa pengembalian: <i>n</i> ≤ 10% daripada populasi</td></tr>
        <tr><td><b>N</b>ormal</td><td>histogram atau plot titik bagi reja: tiada pencong kuat atau data terpencil</td></tr>
        <tr><td><b>E</b>qual SD (SP sama)</td><td>plot reja: tiada bentuk kipas, serakan yang sama pada setiap <i>x</i></td></tr>
        <tr><td><b>R</b>andom (rawak)</td><td>sampel rawak atau eksperimen terawak</td></tr>
      </table>
      <p>Bagi ${P.n} pelajar itu: plot reja (tengah) ialah jalur tanpa corak di sekitar 0, tanpa lengkung dan tanpa bentuk kipas, jadi syarat linear dan SP sama dipenuhi. Histogram reja (kanan) mempunyai satu puncak dan tiada pencong kuat; reja terbesar ialah ${f(maxRes, 1)}, kira-kira ${f(maxRes / O.s, 1)} <i>s</i>, bukan data terpencil yang melampau. Pelajar itu ialah sampel rawak, dan ${P.n} ≤ 10% daripada ${M.SCHOOL} pelajar di sekolah itu.</p>
      <p><b>Kesilapan lazim.</b> Semak kenormalan pada <b>reja</b>, bukan pada <i>x</i> atau <i>y</i>. Tiada peraturan “<i>n</i> ≥ 30” yang membenarkan plot reja yang pencong di sini. Plot reja yang melengkung bermakna kecerunan ialah ringkasan yang salah: tiada selang yang dapat membetulkannya.</p>
    `,
    cam: { target: [ST.resid + 3.4, 2.5, 0], az: 0, el: 4, dist: 40 }, lit: 'residplot', look: {}, scene: 'resid',
    fig: "Reja: tiada lengkung, tiada bentuk kipas",
  },
  {
    kicker: '9.2', title: "Membaca output regresi", sub: "Coef, SE Coef, T, P, S dan R-Sq",
    body: `
      <p class="lede">Perisian mencetak regresi dalam jadual piawai. Setiap nombor yang diperlukan bab ini ada di dalamnya.</p>
      ${M.OUTPUT}
      <p><b>Coef.</b> Baris Constant memberi pintasan <i>a</i>; baris yang dinamakan bagi pemboleh ubah penerang memberi kecerunan <i>b</i>:</p>
      <div class="eq">${tex(String.raw`\widehat{\text{score}} = ${f(O.a, 3)} + ${f(O.b, 3)}\,(\text{hours})`)}</div>
      <p><b>SE Coef</b> bagi Hours ialah <i>SE<sub>b</sub></i> = ${f(O.seB, 3)}. <b>T</b> = Coef/SE Coef = ${O.t}: statistik ujian bagi H<sub>0</sub>: β = 0. <b>P</b> = ${O.p.toFixed(3)} ialah nilai-P dua hujungnya.</p>
      <p><b>S</b> = <i>s</i> = ${f(O.s, 3)}: skor sebenar biasanya berbeza daripada skor ramalan sebanyak kira-kira ${f(O.s, 1)} mata. <b>R-Sq</b> = <i>r</i><sup>2</sup>: ${O.r2}% variasi dalam skor diterangkan oleh model linear pada jam. Maka <i>r</i> = +√${(O.r2 / 100).toFixed(3)} = ${R.toFixed(3)}, positif seperti kecerunan.</p>
      <p><b>Mentafsir kecerunan:</b> bagi setiap jam belajar tambahan, skor ramalan meningkat sebanyak kira-kira ${f(O.b, 3)} mata.</p>
      <p><b>Kesilapan lazim.</b> T dan P pada baris Constant menguji α = 0, jarang menjadi soalan yang berbaloi ditanya. S bukan <i>SE<sub>b</sub></i>. R-Sq(adj) tidak diperlukan dalam kursus ini.</p>
    `,
    cam: { target: [ST.resid - 9.8, 2.8, 0], az: -6, el: 4, dist: 31 }, lit: 'fit', look: {}, scene: 'resid',
    fig: "Garis penyuaian, daripada cetakan output",
  },
  {
    kicker: '9.2', title: "Selang keyakinan bagi kecerunan", sub: "<i>b</i> ± <i>t</i>*·<i>SE<sub>b</sub></i>, dengan <i>n</i> − 2 darjah kebebasan",
    body: `
      <p class="lede">Selang keyakinan bagi β ialah kecerunan sampel, campur atau tolak margin ralat.</p>
      <div class="eq">${tex(String.raw`b \pm t^*\,SE_b, \qquad df = n - 2`)}</div>
      <p><b>Lakukan.</b> Dengan <i>n</i> = ${P.n}, df = ${M.DF} dan untuk keyakinan 95% <i>t</i>* = ${ts}. Daripada output:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}${f(O.b, 3)} &\pm ${ts}\,(${f(O.seB, 3)}) \\ = ${f(O.b, 3)} &\pm ${f(I95.me, 3)} = (${f(I95.lo, 3)},\ ${f(I95.hi, 3)})\end{aligned}`)}</div>
      <p><b>Simpulkan.</b> Kita 95% yakin bahawa selang daripada ${f(I95.lo, 3)} hingga ${f(I95.hi, 3)} merangkumi kecerunan garis regresi populasi yang mengaitkan skor ujian dengan jam belajar bagi pelajar di sekolah ini. Maksudnya, skor min meningkat antara ${f(I95.lo, 2)} dengan ${f(I95.hi, 2)} markah bagi setiap jam tambahan.</p>
      <p><b>Aras keyakinan</b> adalah tentang kaedah: dalam sampel berulang, kira-kira 95% selang yang dibuat dengan cara ini merangkumi β. Di sebelah kanan, ${M.NSTACK - M.MISSES} daripada ${M.NSTACK} selang daripada ${M.NSTACK} sampel berbuat demikian. Sesuatu selang tertentu sama ada merangkumi β atau tidak.</p>
      <p>Rajah mengubah aras daripada 80% hingga 99%: aras yang lebih tinggi memerlukan <i>t</i>* yang lebih besar dan memberikan selang yang lebih lebar. Pada 99%, <i>t</i>* = ${ts99} dan selangnya ialah ${iv(I99)}.</p>
      <p>Jawapan penuh menamakan prosedur (selang <i>t</i> bagi kecerunan), menyemak syarat, melakukan pengiraan, dan membuat kesimpulan dalam konteks.</p>`,
    cam: { target: [ST.ci - 1.7, 2.6, 0], az: 0, el: 4, dist: 46 }, lit: 'interval', look: {}, scene: 'ci',
    fig: "Selang bagi β",
  },
  {
    kicker: '9.3', title: "Mewajarkan suatu tuntutan dengan selang", sub: "adakah kecerunan yang dituntut termasuk antara nilai yang munasabah?",
    body: `
      <p class="lede">Nilai di dalam selang keyakinan ialah nilai β yang munasabah. Nilai yang dituntut di luar selang ialah bukti yang menentang tuntutan itu.</p>
      <p><b>Adakah terdapat hubungan?</b> Jika β = 0, skor min tidak berubah dengan jam: tiada hubungan linear. 0 tidak berada dalam selang 95% ${iv(I95)}, dan setiap nilai di dalamnya positif. Jadi data memberikan bukti yang meyakinkan bahawa β > 0: dalam populasi, lebih banyak jam berkait dengan skor min yang lebih tinggi.</p>
      <p>Pada 99% selangnya ialah ${iv(I99)}. Selang ini mengandungi 0, maka pada aras itu 0 munasabah: bukti tidak cukup kuat untuk menolak ketiadaan hubungan.</p>
      <p><b>Satu tuntutan.</b> Sebuah syarikat tuisyen mengatakan setiap jam belajar tambahan bernilai ${M.CLAIM} markah secara purata. ${M.CLAIM} terletak di atas kedua-dua selang, jadi data memberikan bukti yang meyakinkan menentang tuntutan itu: kecerunan sebenar nampaknya lebih kecil.</p>
      <p>Selang <i>C</i>% dan ujian dua hujung pada α = 1 − <i>C</i> adalah selaras: ujian menolak β = β<sub>0</sub> tepat apabila β<sub>0</sub> berada di luar selang. Selang memberikan lebih banyak maklumat: betapa besarnya kecerunan yang munasabah.</p>
      <p><b>Kesilapan lazim.</b> Nilai di dalam selang itu munasabah, bukan terbukti: “0 ada dalam selang, jadi tiada hubungan” adalah salah. Dan “terdapat kebarangkalian 95% bahawa β berada dalam selang” juga salah: β tetap; 95% ialah kadar perangkuman kaedah itu.</p>`,
    cam: { target: [ST.ci - 5.4, 2.3, 0], az: 0, el: 4, dist: 28 }, lit: 'claims', look: {}, scene: 'ci',
    fig: "Adakah 0 munasabah? Adakah tuntutan itu munasabah?",
  },
  {
    kicker: '9.4', title: "Menyediakan ujian bagi kecerunan", sub: "H<sub>0</sub>: β = 0, melawan hipotesis alternatif yang anda ingin tunjukkan",
    body: `
      <p class="lede">Ujian signifikan bagi kecerunan menanyakan sama ada kecerunan sampel terlalu jauh daripada nilai hipotesis, biasanya 0, untuk dikaitkan dengan kebetulan.</p>
      <p><b>Hipotesis</b> adalah tentang kecerunan populasi β, tidak pernah tentang <i>b</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}H_0\!&: \beta = 0 \\ H_a\!&: \beta > 0,\ \ \beta < 0\ \ \text{or}\ \ \beta \neq 0\end{aligned}`)}</div>
      <p>H<sub>0</sub>: β = 0 bermaksud tiada hubungan linear: min <i>y</i> sama pada setiap <i>x</i>. Takrifkan β dalam konteks: “kecerunan garis regresi populasi yang mengaitkan skor ujian dengan jam belajar bagi semua pelajar di sekolah”. Pilih H<sub>a</sub> daripada soalan, sebelum melihat data.</p>
      <p>Guru bertanya sama ada skor dan jam mempunyai hubungan linear sama sekali, jadi H<sub>a</sub>: β ≠ 0, pada α = 0.05. Prosedurnya ialah <b>ujian <i>t</i> bagi kecerunan</b>, dengan syarat LINER yang sama, disemak dalam 9.2.</p>
      <p><b>Mengapa ujian diperlukan.</b> Di sebelah kanan ialah dunia H<sub>0</sub>: garis sebenar mendatar, dan sampel diambil daripadanya dengan jam yang sama dan serakan yang sama seperti kita. Garis yang dipadankan masih condong, secara kebetulan. Daripada ${M.NNULL} sampel sedemikian, ${M.NULL_STEEP} mempunyai kecerunan securam kita, ${f(O.b, 3)}, dalam mana-mana arah. Kecerunan kita luar biasa jika H<sub>0</sub> benar.</p>
      <p>H<sub>0</sub> boleh menamakan nilai lain, β = β<sub>0</sub>, seperti kecerunan yang dituntut; ujiannya sama dengan β<sub>0</sub> menggantikan 0.</p>`,
    cam: { target: [ST.nul + 0.4, 2.8, 0], az: 4, el: 5, dist: 30 }, lit: 'nullfan', look: {}, scene: 'nul',
    fig: "Dunia di mana β = 0",
  },
  {
    kicker: '9.5', title: "Menjalankan ujian bagi kecerunan", sub: "<i>t</i> = (<i>b</i> − β<sub>0</sub>)/<i>SE<sub>b</sub></i>, dan <i>P</i> daripada taburan <i>t</i>",
    body: `
      <p class="lede">Statistik ujian mengira berapa banyak ralat piawai kecerunan sampel terletak daripada kecerunan hipotesis.</p>
      <div class="eq">${tex(String.raw`t = \frac{b - \beta_0}{SE_b} = \frac{${f(O.b, 3)} - 0}{${f(O.seB, 3)}} = ${f(M.T_OBS, 2)}`)}</div>
      <p>dengan df = <i>n</i> − 2 = ${M.DF}. Output mencetak T = ${O.t}, daripada <i>b</i> dan <i>SE<sub>b</sub></i> yang tidak dibundarkan; kedua-duanya boleh diterima.</p>
      <p><b>Nilai P</b> ialah kebarangkalian, jika H<sub>0</sub> benar, mendapat <i>t</i> sekurang-kurangnya sejauh ini. H<sub>a</sub> dua hujung, jadi kedua-dua ekor dikira: <i>P</i> = 2<i>P</i>(<i>t</i> ≥ ${O.t}) = ${O.p.toFixed(3)}, seperti yang dicetak oleh output. Dalam rajah, sampel nul daripada 9.4 menjatuhkan nilai <i>t</i> mereka pada lengkung <i>t</i>; ${M.NULL_EXTREME} daripada ${M.NNULL}, ${(M.NULL_EXTREME / M.NNULL).toFixed(3)}, jatuh dalam ekor merah.</p>
      <p><b>Mentafsirkannya.</b> Dengan andaian tiada hubungan linear antara jam dengan skor dalam populasi, terdapat kebarangkalian ${O.p.toFixed(3)} untuk mendapat kecerunan sampel sekurang-kurangnya sejauh ${f(O.b, 3)} daripada 0 secara kebetulan sahaja.</p>
      <p><b>Simpulkan.</b> Oleh sebab <i>P</i> = ${O.p.toFixed(3)} < α = 0.05, tolak H<sub>0</sub>. Terdapat bukti yang meyakinkan tentang hubungan linear antara jam belajar dengan skor ujian bagi pelajar di sekolah ini.</p>
      <p><b>Kesilapan lazim.</b> Jangan sekali-kali “terima H<sub>0</sub>”: gagal menolaknya. Nilai P bukan kebarangkalian bahawa H<sub>0</sub> benar. Dan pelajar ini memilih masa belajar mereka sendiri: ini kajian pemerhatian, jadi ia menunjukkan perkaitan, bukan bahawa belajar lebih lama <i>menyebabkan</i> skor lebih tinggi. Hanya eksperimen rawak menyokong sebab.</p>`,
    cam: { target: [ST.tdist, 2.4, 0], az: 0, el: 4, dist: 35 }, lit: 'pvalue', look: {}, scene: 'tdist',
    fig: "Sejauh manakah t kita?",
  },
  {
    kicker: '9.5', title: "Ujian satu hujung, tuntutan lain, ralat", sub: "apabila P yang dicetak bukan jawapannya",
    body: `
      <p class="lede">T dan P pada output menjawab satu soalan: ujian dua hujung bagi β = 0. Soalan lain memerlukan satu langkah kecil lagi.</p>
      <p><b>Satu hujung.</b> Bagi H<sub>a</sub>: β > 0, nilai P ialah satu ekor. Apabila <i>b</i> berada di sebelah yang diramalkan oleh H<sub>a</sub>, bahagikan P yang dicetak dengan dua: ${O.p.toFixed(3)}/2 = ${M.P_ONE.toFixed(4)}. Apabila <i>b</i> berada di sebelah lain, nilai P ialah 1 tolak nilai itu, dan tiada bukti untuk H<sub>a</sub>.</p>
      <p><b>β<sub>0</sub> yang lain.</b> Untuk menguji tuntutan syarikat tuisyen, H<sub>0</sub>: β = ${M.CLAIM} melawan H<sub>a</sub>: β < ${M.CLAIM}, kira <i>t</i> secara manual:</p>
      <div class="eq">${tex(String.raw`t = \frac{${f(O.b, 3)} - ${M.CLAIM}}{${f(O.seB, 3)}} = ${f(M.T_CLAIM, 2)}`)}</div>
      <div class="eq">${tex(String.raw`P = P(t \le ${f(M.T_CLAIM, 2)}) = ${(M.P_CLAIM / 2).toFixed(4)}`)}</div>
      <p>Dengan df = ${M.DF}: bukti kukuh bahawa kecerunan sebenar kurang daripada ${M.CLAIM}, seperti yang ditunjukkan oleh selang dalam 9.3.</p>
      <p><b>Ujian dan selang selaras.</b> <i>P</i> = ${O.p.toFixed(3)} < 0.05, dan selang 95% tidak merangkumi 0. <i>P</i> = ${O.p.toFixed(3)} > 0.01, dan selang 99% merangkumi 0.</p>
      <p><b>Ralat.</b> <b>Ralat Jenis I</b> di sini ialah menyimpulkan bahawa jam dan skor mempunyai hubungan linear padahal dalam populasi tidak; kebarangkaliannya ialah α. <b>Ralat Jenis II</b> ialah terlepas hubungan yang wujud. Sampel yang lebih besar, serakan <i>x</i> yang lebih besar, dan α yang lebih besar semuanya menjadikan ralat Jenis II kurang berlaku.</p>`,
    cam: { target: [ST.tdist + 0.6, 2.0, 0], az: 0, el: 4, dist: 34 }, lit: 'tstat', look: {}, scene: 'tdist',
    fig: "Hujung di luar t",
  },
  {
    kicker: '9.6', title: "Memilih prosedur inferens", sub: "padankan prosedur dengan soalan",
    body: `
      <p class="lede">Setiap prosedur dalam kursus ini menjawab satu jenis soalan. Tiga soalan tentang data menentukannya.</p>
      <p><b>1. Apakah yang diukur?</b> Satu kategori bagi setiap individu (perkadaran, kiraan), satu nombor (min), atau dua nombor bagi setiap individu (kecerunan). <b>2. Berapa banyak sampel atau kumpulan,</b> dan adakah berpasangan? <b>3. Anggaran atau ujian?</b> “Berapa besar…” atau “anggarkan…” meminta selang; “adakah terdapat bukti yang meyakinkan…” meminta ujian.</p>
      <table class="data">
        <tr><th>prosedur</th><th>bila</th></tr>
        <tr><td><i>z</i> 1-perkadaran</td><td>satu pemboleh ubah kategori, satu sampel: <i>p</i></td></tr>
        <tr><td><i>z</i> 2-perkadaran</td><td>satu pemboleh ubah kategori, dua kumpulan: <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub></td></tr>
        <tr><td>χ² kesesuaian</td><td>satu pemboleh ubah kategori, keseluruhan taburannya melawan satu tuntutan</td></tr>
        <tr><td><i>t</i> 1-sampel</td><td>satu pemboleh ubah kuantitatif, satu sampel: μ</td></tr>
        <tr><td><i>t</i> berpasangan</td><td>dua ukuran pada setiap individu: μ<sub>diff</sub></td></tr>
        <tr><td><i>t</i> 2-sampel</td><td>satu pemboleh ubah kuantitatif, dua kumpulan tak bersandar: μ<sub>1</sub> − μ<sub>2</sub></td></tr>
        <tr><td>χ² homogeniti</td><td>satu pemboleh ubah kategori, beberapa sampel atau rawatan yang berasingan</td></tr>
        <tr><td>χ² kebebasan</td><td>dua pemboleh ubah kategori dalam satu sampel</td></tr>
        <tr><td><i>t</i> bagi kecerunan</td><td>dua pemboleh ubah kuantitatif, hubungan linear: β</td></tr>
      </table>
      <p><b>Petunjuk dalam perkataan:</b> “perkadaran”, “peratus” → <i>z</i>; “min”, “purata” → <i>t</i>; “hubungan” antara pemboleh ubah kategori → χ²; antara pemboleh ubah kuantitatif → kecerunan.</p>
      <p><b>Kesilapan lazim.</b> Data berpasangan dianalisis sebagai dua sampel (orang yang sama diukur dua kali ialah berpasangan). Homogeniti dan kebebasan dikelirukan: ia bergantung pada reka bentuk, beberapa sampel atau satu. Soalan korelasi memerlukan ujian kecerunan, bukan ujian χ².</p>`,
    cam: { target: [ST.choose + 1.1, 3.2, 0], az: 0, el: 6, dist: 39 }, lit: 'pick', look: {}, scene: 'choose',
    fig: "Prosedur yang mana?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const n = s => M.fanCount(M.fanT(M.clk(s, 'fan')));
export const PLATES = {
  popline: { text: "Garis regresi populasi, μ<sub>y</sub> = α + βx: skor purata semua pelajar sekolah itu yang belajar x jam. Dibina di sini supaya dapat dilihat; dalam amalan ia tidak diketahui.", facts: () => [['α', `${P.alpha}`], ['β', `${P.beta} mata sejam`]] },
  bells: { text: "Taburan skor pada setiap bilangan jam: normal, berpusat pada garis, dengan sisihan piawai σ yang sama pada setiap x. Itulah model yang diandaikan oleh inferens untuk kecerunan.", facts: () => [['σ', `${P.sigma}`], ...M.BELLS.slice(1, 4).map(x => [`min pada ${x} j`, `${M.mu(x)}`])] },
  sample: { text: `Satu sampel rawak seramai ${P.n} pelajar. Setiap titik muncul pada garis dan meluncur ke skornya: satu cabutan daripada lengkung normal pada jamnya.`,
    facts: s => { const t = M.modelT(M.clk(s, 'model')); return [['drawn', `${M.DATA.x.filter((_, i) => M.drawn(i, t) > 0).length} of ${P.n}`], ["x̄ (jam)", f(M.FIT.mx, 2)], ["ȳ (skor)", f(M.FIT.my, 2)]]; } },
  fit0: { text: "Garis kuasa dua terkecil bagi sampel ini. Kecerunannya b menganggar β; sampel yang berbeza akan memberikan garis yang berbeza.", facts: () => [['b', f(O.b, 3)], ['β', `${P.beta}`], ['a', f(O.a, 3)]] },
  fan: { text: `Sampel baharu berisi ${P.n} skor pada jam yang sama, masing-masing dengan garis penyuaian sendiri (merah), beberapa yang terakhir berwarna kelabu. Garis-garis itu condong di sekitar garis sebenar.`,
    facts: s => { const k = n(s), c = M.FAN[Math.max(k - 1, 0)]; return [['sample', `${k}`], ["kecerunannya b", f(c.b, 3)], ["SE_b-nya", f(c.se, 3)]]; } },
  dotplot: { text: "Setiap bola ialah kecerunan satu sampel. Bersama-sama, ia menunjukkan taburan pensampelan bagi b: berpusat pada β, normal, dengan SD σ_b = σ/(σ_x√n).",
    facts: s => { const k = n(s), bs = M.FAN.slice(0, k).map(q => q.b), m = bs.reduce((a, b) => a + b, 0) / Math.max(k, 1); return [['samples', `${k}`], ["min b setakat ini", k ? f(m, 3) : '–'], ['β', `${P.beta}`], ['σ_b', f(M.SIGMA_B, 3)]]; } },
  data: { text: `${P.n} pelajar: jam belajar dan skor ujian.`, facts: () => [['n', `${P.n}`], ['r', R.toFixed(3)]] },
  fit: { text: "Garis kuasa dua terkecil, seperti yang dicetak oleh output: skor-topi = a + b(jam).", facts: () => [["a (Coef Pemalar)", f(O.a, 3)], ["b (Coef Jam)", f(O.b, 3)], ['S', f(O.s, 3)], ['R-Sq', `${O.r2}%`]] },
  resids: { text: "Setiap batang biru ialah baki, y − ŷ: sejauh mana titik berada di atas (+) atau di bawah (−) garis.", facts: s => { const t = M.residT(M.clk(s, 'resid')), i = Math.min(Math.floor(t / M.RES_RUN.each), P.n - 1); return [['student', `${i + 1}`], ['hours', `${M.DATA.x[i]}`], ['residual', f(M.RES[i], 2)]]; } },
  residplot: { text: "Baki melawan x. Jalur tanpa corak di sekitar 0 bermakna garis lurus sesuai (linear) dan serakan sama pada setiap x (SD sama). Lengkung atau bentuk kipas akan melanggar satu syarat.", facts: () => [["|reja| terbesar", f(maxRes, 2)], ['s', f(O.s, 3)]] },
  hist: { text: "Histogram baki: satu puncak, lebih kurang simetri, tiada data terpencil yang ketara. Maka syarat normal munasabah.", facts: () => M.HIST.filter(h => h[2]).map(([a, b, c]) => [`${a} to ${b}`, `${c}`]) },
  sampdist: { text: "Lengkung t berpusat pada b dengan serakan SE_b, df = n − 2: tempat β mungkin berada, berdasarkan sampel ini. Luas merah di tengah ialah aras keyakinan.", facts: s => { const I = M.interval(M.ciC(s)); return [['C', `${(100 * I.C).toFixed(1)}%`], ['t*', I.ts.toFixed(3)]]; } },
  interval: { text: "b ± t*·SE_b. Aras keyakinan yang lebih tinggi memerlukan t* yang lebih besar dan menjadikan selang lebih lebar.", facts: s => { const I = M.interval(M.ciC(s)); return [['C', `${(100 * I.C).toFixed(1)}%`], ['t*', I.ts.toFixed(3)], ['interval', `${f(I.lo, 3)} to ${f(I.hi, 3)}`]]; } },
  claims: { text: `Dua nilai β untuk dinilai: 0 (tiada hubungan linear) dan ${M.CLAIM} (dakwaan syarikat tuisyen). Setiap satu munasabah hanya selagi selang meliputinya.`,
    facts: s => { const I = M.interval(M.ciC(s)), inn = v => v >= I.lo && v <= I.hi ? "di dalam: munasabah" : 'outside'; return [['C', `${(100 * I.C).toFixed(1)}%`], ['0', inn(0)], [`${M.CLAIM}`, inn(M.CLAIM)]]; } },
  stack: { text: `Selang daripada ${M.NSTACK} sampel berbeza bagi populasi yang sama. Kira-kira 95% selang sedemikian menangkap β; yang merah terlepas.`, facts: () => [["merangkumi β", `${M.NSTACK - M.MISSES} of ${M.NSTACK}`], ['β', `${P.beta}`]] },
  nullfan: { text: `Populasi dengan β = 0: garis mendatar pada ȳ, dengan serakan s. Sampel daripadanya, pada jam yang sama, masih memberikan garis condong secara kebetulan.`, facts: () => [["sampel nol", `${M.NNULL}`], ["kecerunan securam kecerunan kita", `${M.NULL_STEEP}`]] },
  ours: { text: "Sampel kita dan garis penyuaiannya. Kecerunannya luar biasa jika H₀: β = 0 benar.", facts: () => [['b', f(O.b, 3)], ['SE_b', f(O.seB, 3)]] },
  tcurve: { text: `Taburan t dengan df = n − 2 = ${M.DF}: taburan pensampelan bagi t = b/SE_b apabila β = 0. Diskalakan di sini kepada ${M.NNULL} sampel nul.`, facts: () => [['df', `${M.DF}`], ["t* bagi 95%", ts]] },
  pvalue: { text: "Nilai-P: kedua-dua hujung melebihi ±t, kerana Hₐ ialah β ≠ 0. Kecil: data seperti kita jarang berlaku jika β ialah 0.", facts: () => [['t', `${O.t}`], ["P (dua hujung)", O.p.toFixed(3)], ["P (satu hujung)", M.P_ONE.toFixed(4)]] },
  tstat: { text: "Statistik t kita: kecerunan sampel ini ialah sekian banyak ralat piawai di atas 0.", facts: () => [['b', f(O.b, 3)], ['SE_b', f(O.seB, 3)], ["t = b/SE_b", f(M.T_OBS, 3)], ["T (output)", `${O.t}`]] },
  nullts: { text: "Nilai t bagi setiap sampel nul daripada 9.4, dijatuhkan pada lengkung t. Yang merah sekurang-kurangnya sejauh kita: bahagiannya menganggar nilai-P.", facts: s => { const t = M.nullT(M.clk(s, 'tdist')), k = Math.min(Math.floor(t / M.NULL_RUN.each) + 1, M.NNULL); return [["sampel nol", `${k}`], ["sama ekstrem", `${M.NULLS.slice(0, k).filter(q => Math.abs(q.t) >= M.T_OBS).length}`]]; } },
  question: { text: "Satu soalan, seperti yang mungkin ditanya dalam peperiksaan. Baca apa yang diukur, berapa kumpulan, dan sama ada ia meminta anggaran atau ujian.", facts: s => [['now', M.CASES[M.caseAt(M.clk(s, 'choose'))][0]]] },
  pick: { text: "Sembilan prosedur kursus ini: perkadaran dan χ² untuk data kategori, t untuk min, ujian kecerunan untuk dua pemboleh ubah kuantitatif.", facts: s => [['fits', M.PROCS[M.CASES[M.caseAt(M.clk(s, 'choose'))][1]][0]]] },
};
