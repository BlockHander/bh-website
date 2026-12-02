// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), f4 = x => x.toFixed(4), pc = (x, d = 1) => `${(100 * x).toFixed(d)}%`;
const big = n => n.toLocaleString('en-US');
const ph = "<i>p̂</i>", p0 = "<i>p</i><sub>0</sub>", H0 = "H<sub>0</sub>", Ha = "H<sub>a</sub>";
const S = M.SIM, W = M.WHY, Bk = M.BIKE, T = M.TEST, Z = M.SIZE, P = M.POWER, D = M.DIFF, F = M.FLU;
const BI = M.BIG_CI, SM = M.SMALL_CI;
const zs = f3(M.ZS), zs90 = f3(M.zStar(0.90)), zs99 = f3(M.zStar(0.99));
const ci = (lo, hi) => `(${f3(lo)}, ${f3(hi)})`;
const NBIG = Bk.n * M.WIDTH.big, ME4 = M.meAt(0.95, NBIG);
const PW = P.ns.map(n => M.powerOf(n)), PW10 = M.powerOf(P.n0, P.alpha2), PWN = M.powerOf(P.n0);
const zLow = M.zCrit(T.alphaLow), zA = M.zCrit(T.alpha);

export const PAGES = [
  {
    kicker: "Bab 6", title: "Inferens untuk perkadaran", sub: "selang dan ujian bagi p",
    body: `
      <p class="lede">Perkadaran sampel menganggar perkadaran populasi. Inferens menyatakan setakat mana kita boleh mempercayainya.</p>
      <p>Dalam rajah, ${S.reps} sampel rawak yang terdiri daripada ${S.n} orang dewasa diambil dari satu bandar, dengan perkadaran <i>p</i> = ${f2(S.p)} menyokong lorong basikal baharu. Rajah itu tahu <i>p</i>; tinjauan sebenar tidak pernah tahu.</p>
      <p>Setiap sampel memberikan ${ph} tersendiri (satu titik) dan <b>selang keyakinan</b> 95% di sekelilingnya (satu batang). Garis menegak ialah <i>p</i>. ${S.reps - M.MISSES} daripada ${S.reps} selang merentasinya; ${M.MISSES}, berwarna merah, terlepas.</p>
      <p>Bab ini membina selang tersebut dan menjelaskan maksud dan bukan maksud “yakin 95%”. Kemudian soalan dipusingkan: <b>ujian keertian</b> bertanya sama ada sampel akan mengejutkan jika suatu nilai <i>p</i> yang dituntut benar, dan apakah ralat yang boleh timbul daripada keputusan itu. Akhir sekali, dua alat yang sama untuk beza antara dua perkadaran.</p>`,
    cam: { target: [ST.rods + 0.2, 3.6, 0], az: 14, el: 8, dist: 31 }, lit: 'misses', look: {}, scene: 'rods',
    fig: "Lima puluh sampel, lima puluh selang",
  },
  {
    kicker: '6.1', title: "Mengapa normal?", sub: "taburan pensampelan bagi p̂",
    body: `
      <p class="lede">Perkadaran sampel berbeza dari satu sampel ke sampel lain. Apabila sampel cukup besar, taburannya hampir normal, jadi model normal dapat menunjukkan keputusan yang luar biasa.</p>
      <p>Dalam rajah, sampel rawak diambil daripada populasi dengan <i>p</i> = ${W.p}, dan ${ph} setiap sampel jatuh ke dalam histogram: sampel ${W.ns[0]} di sebelah kiri, ${W.ns[1]} di sebelah kanan. Lengkung merah ialah model normal.</p>
      <div class="eq">${tex(String.raw`\mu_{\hat p} = p \qquad \sigma_{\hat p} = \sqrt{\frac{p(1-p)}{n}}`)}</div>
      <p>${ph} berpusat pada <i>p</i>: ia penganggar <b>saksama</b>. Serakannya mengecil apabila <i>n</i> bertambah: σ ialah ${f3(M.whySd[0])} bagi <i>n</i> = ${W.ns[0]} dan ${f3(M.whySd[1])} bagi <i>n</i> = ${W.ns[1]}. Sampel ${W.ns[1] / W.ns[0]} kali ganda, serakan √${W.ns[1] / W.ns[0]} kali lebih kecil.</p>
      <p><b>Bilangan besar.</b> Bentuknya hampir normal apabila <i>np</i> ≥ 10 dan <i>n</i>(1 − <i>p</i>) ≥ 10. Dengan <i>n</i> = ${W.ns[0]}, <i>np</i> = ${M.whyCounts[0][0].toFixed(0)}: histogram condong ke kanan dan bertimbun di 0, dan lengkung normal meletakkan ${pc(M.whyBelow0[0])} daripada luasnya di bawah 0, tempat ${ph} tidak boleh berada. Dengan <i>n</i> = ${W.ns[1]}, <i>np</i> = ${M.whyCounts[1][0].toFixed(0)} dan <i>n</i>(1 − <i>p</i>) = ${M.whyCounts[1][1].toFixed(0)}: lengkung itu sepadan.</p>
      <p><b>Syarat 10%.</b> Rumus bagi σ mengandaikan cerapan yang tak bersandar. Apabila persampelan tanpa pengembalian, ini cukup tepat jika sampel tidak melebihi 10% daripada populasi.</p>
      <p><b>Contoh.</b> Dengan <i>n</i> = ${W.ns[1]}, berapa besar kemungkinan ${ph} ≥ ${M.FAR.at}? <i>z</i> = (${M.FAR.at} − ${W.p})/${f4(M.whySd[1])} = ${f2(M.farZ)}, dan P(<i>Z</i> ≥ ${f2(M.farZ)}) = ${f4(M.farP)}. Sampel sejauh itu di atas ${W.p} sangat luar biasa jika berpunca daripada kebetulan sahaja.</p>`,
    cam: { target: [ST.why, 2.4, 0], az: -4, el: 4, dist: 36 }, lit: 'big', look: {}, scene: 'why',
    fig: "Sampel 20, sampel 200",
  },
  {
    kicker: '6.2', title: "Membina selang keyakinan", sub: "statistik ± (nilai genting)(ralat piawai)",
    body: `
      <p class="lede">Satu <b>selang keyakinan</b> memberikan julat nilai yang munasabah bagi <i>p</i>: ${ph} sampel, tambah dan tolak <b>margin ralat</b>.</p>
      <p>Satu sampel rawak ${Bk.n} orang dewasa di sebuah bandar: ${Bk.x} menyokong lorong basikal baharu, jadi ${ph} = ${Bk.x}/${Bk.n} = ${f3(M.bikeP)}. Selang <i>z</i> satu sampel bagi <i>p</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\hat p &\pm z^*\sqrt{\frac{\hat p(1-\hat p)}{n}} \\ &= ${f3(M.bikeP)} \pm ${zs}\sqrt{\frac{(${f2(M.bikeP)})(${f2(1 - M.bikeP)})}{${Bk.n}}} \\ &= ${f3(M.bikeP)} \pm ${f3(M.bikeME)} = (${f3(M.BIKE_CI[0])},\ ${f3(M.BIKE_CI[1])})\end{aligned}`)}</div>
      <p><i>z</i>* = ${zs} bagi 95%: 95% tengah bagi normal piawai terletak antara −${zs} dan ${zs}. <b>Ralat piawai</b> menggunakan ${ph} sebagai ganti <i>p</i> yang tidak diketahui. Margin ralat ialah <i>z</i>* × SE = ${f3(M.bikeME)}.</p>
      <table class="data">
        <tr><th>syarat</th><th>semakan</th></tr>
        <tr><td>Rawak</td><td>sampel rawak orang dewasa</td></tr>
        <tr><td>10%</td><td>${Bk.n} ≤ 10% daripada ${big(Bk.N)} orang dewasa di bandar itu</td></tr>
        <tr><td>Bilangan besar</td><td><i>n</i>${ph} = ${Bk.x} dan <i>n</i>(1 − ${ph}) = ${Bk.n - Bk.x}, kedua-duanya ≥ 10</td></tr>
      </table>
      <p><b>Mengapa ia berfungsi.</b> Dalam 95% sampel, ${ph} jatuh dalam lingkungan ${f2(M.ZS)}σ daripada <i>p</i> (jalur biru). Apabila itu berlaku, selang yang menjangkau ${f2(M.ZS)} SE pada setiap sisi ${ph} akan merentasi <i>p</i>. Dalam rajah, sampel ${M.SAMPLES.findIndex(s => !s.hit) + 1} jatuh di luar jalur, dan selangnya terlepas.</p>
      <p>Dalam peperiksaan, namakan prosedur, semak syarat, buat pengiraan, dan nyatakan selang dalam konteks.</p>`,
    cam: { target: [ST.build, 1.9, 0], az: -3, el: 3, dist: 28 }, lit: 'interval', look: {}, scene: 'build',
    fig: "Satu sampel, satu selang",
  },
  {
    kicker: '6.2', title: "Margin ralat dan saiz sampel", sub: "memilih n sebelum pensampelan",
    body: `
      <p class="lede">Margin ralat mengecil apabila <i>n</i> bertambah, tetapi perlahan: seperti 1/√<i>n</i>. Untuk merancang tinjauan, pilih margin dahulu, kemudian selesaikan untuk <i>n</i>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&z^*\sqrt{\frac{p^*(1-p^*)}{n}} \le \text{ME} \\ &n \ge \Big(\frac{z^*}{\text{ME}}\Big)^2 p^*(1-p^*)\end{aligned}`)}</div>
      <p><i>p</i>* ialah andaian bagi <i>p</i>. Jika tiada, gunakan <i>p</i>* = 0.5: ia menjadikan <i>p</i>*(1 − <i>p</i>*) = 0.25, nilai terbesarnya, jadi <i>n</i> yang diperoleh mencukupi walau apa pun nilai <i>p</i>.</p>
      <p><b>Contoh.</b> Margin paling besar ${Z.ME} pada keyakinan 95%:</p>
      <div class="eq">${tex(String.raw`n \ge \Big(\frac{${zs}}{${Z.ME}}\Big)^2(0.5)(0.5) = ${(M.ZS ** 2 * 0.25 / Z.ME ** 2).toFixed(1)}`)}</div>
      <p>jadi <i>n</i> = ${M.N_NEED}. Sentiasa bundarkan <b>ke atas</b>: ${M.N_NEED - 1} akan memberikan margin sedikit melebihi ${Z.ME}. Dengan anggaran kajian perintis <i>p</i>* = ${Z.pilot}, ${M.N_PILOT} sudah cukup (lengkung biru).</p>
      <p>Untuk mengurangkan margin separuh, sampel perlu empat kali ganda: <i>n</i> berada di bawah punca kuasa dua.</p>
      <p>Margin ralat hanya meliputi variasi kebetulan dalam persampelan rawak. Ia tidak menunjukkan apa-apa tentang pincang akibat liputan kurang, ketidakberetusan atau soalan yang mengarahkan.</p>`,
    cam: { target: [ST.size, 2.3, 0], az: -3, el: 3, dist: 28 }, lit: 'need', look: {}, scene: 'size',
    fig: "Berapa banyak untuk disampel",
  },
  {
    kicker: '6.3', title: "Mentafsir selang keyakinan", sub: "maksud yakin 95%, dan bukan maksudnya",
    body: `
      <p class="lede">Selang ialah tuntutan tentang <i>p</i>. Aras keyakinan ialah tuntutan tentang kaedah yang menghasilkannya.</p>
      <p><b>Selang.</b> “Kita 95% yakin bahawa selang dari ${f3(M.BIKE_CI[0])} hingga ${f3(M.BIKE_CI[1])} merangkumi perkadaran benar semua orang dewasa di bandar itu yang menyokong lorong basikal.” Namakan parameter, dalam konteks.</p>
      <p><b>Aras keyakinan.</b> “Jika kita mengambil banyak sampel rawak sebanyak ${Bk.n} dan membina selang 95% daripada setiap satu, kira-kira 95% selang akan merangkumi perkadaran benar.” Dalam rajah, ${S.reps - M.MISSES} daripada ${S.reps} berbuat demikian; ${M.MISSES} yang merah terlepas, dan tiada apa-apa tentangnya yang memberi amaran kepada kita.</p>
      <p><b>Bukan:</b> “terdapat kebarangkalian 95% bahawa <i>p</i> berada antara ${f3(M.BIKE_CI[0])} dengan ${f3(M.BIKE_CI[1])}.” <i>p</i> adalah tetap; selang ini sama ada merangkumi atau tidak. Ia juga bukan tentang 95% orang dewasa, atau 95% perkadaran sampel.</p>
      <p><b>Mewajarkan tuntutan.</b> Setiap nilai dalam selang ialah nilai <b>munasabah</b> bagi <i>p</i>.</p>
      <table class="data">
        <tr><th>tuntutan</th><th>daripada ${ci(...M.BIKE_CI)}</th></tr>
        <tr><td>majoriti menyokongnya, <i>p</i> &gt; ${Bk.claim}</td><td>meyakinkan: setiap nilai munasabah berada di atas ${Bk.claim}</td></tr>
        <tr><td><i>p</i> = ${f2(Bk.guess)}</td><td>munasabah: ia berada dalam selang</td></tr>
        <tr><td><i>p</i> ≥ ${f2(Bk.high)}</td><td>tidak munasabah: selang berada di bawahnya</td></tr>
      </table>
      <p>Munasabah tidak bermakna terbukti: selang tidak menunjukkan bahawa <i>p</i> = ${f2(Bk.guess)}, hanya bahawa ${f2(Bk.guess)} tidak boleh diketepikan.</p>`,
    cam: { target: [ST.rods, 3.4, 0], az: -3, el: 3, dist: 29 }, lit: 'misses', look: {}, scene: 'rods',
    fig: "Kebanyakan selang mengandungi p",
  },
  {
    kicker: '6.3', title: "Aras keyakinan dan lebar", sub: "keyakinan lebih tinggi menambah lebar; data lebih banyak mengembalikannya",
    body: `
      <p class="lede">Aras keyakinan yang lebih tinggi memerlukan <i>z</i>* yang lebih besar, maka selang yang lebih lebar. Sampel yang lebih besar mengecilkan ralat piawai, maka selang juga mengecil.</p>
      <table class="data">
        <tr><th>aras</th><th><i>z</i>*</th><th>margin ralat</th><th>selang</th></tr>
        ${M.WIDTH.levels.map(C => { const me = M.meAt(C); return `<tr><td>${C * 100}%</td><td>${f3(M.zStar(C))}</td><td>${f3(me)}</td><td>${ci(M.bikeP - me, M.bikeP + me)}</td></tr>`; }).join('')}
        <tr><td>95%, <i>n</i> = ${big(NBIG)}</td><td>${zs}</td><td>${f3(ME4)}</td><td>${ci(M.bikeP - ME4, M.bikeP + ME4)}</td></tr>
      </table>
      <p>Semuanya daripada ${ph} = ${f2(M.bikeP)} yang sama. Dalam rajah, selang merah menyapu merentasi aras dari ${pc(M.WIDTH.lo)} hingga ${pc(M.WIDTH.hi)}; selang biru mempunyai sampel empat kali ganda, dan separuh margin ralat.</p>
      <p>Selang 99% menangkap <i>p</i> lebih kerap, tetapi menyatakan kurang. Mahukan kedua-dua keyakinan tinggi dan selang sempit bermakna sampel yang lebih besar.</p>
      <p>Aras keyakinan dipilih sebelum data; ia bukan kebarangkalian bahawa satu selang tertentu betul. Aras mahupun <i>n</i> tidak mengubah pusat selang: ${ph}.</p>`,
    cam: { target: [ST.width - 0.5, 2.4, 0], az: -3, el: 3, dist: 26 }, lit: 'live', look: {}, scene: 'width',
    fig: "Lebih lebar untuk keyakinan lebih tinggi",
  },
  {
    kicker: '6.4', title: "Menyediakan ujian", sub: "hipotesis dan syarat, dengan <i>p</i><sub>0</sub>",
    body: `
      <p class="lede">Suatu <b>ujian signifikan</b> menilai sama ada sampel memberikan bukti yang meyakinkan terhadap suatu dakwaan tentang <i>p</i>.</p>
      <p>Sebuah pengeluar telefon mendakwa ${pc(T.p0, 0)} telefonnya perlu dibaiki dalam tempoh dua tahun. Sebuah kumpulan pengguna mengesyaki lebih ramai. Dalam sampel rawak ${T.n} telefon pengeluar itu, ${T.x} perlu dibaiki: ${ph} = ${f3(M.testP)}.</p>
      <div class="eq">${tex(String.raw`H_0\!: p = ${T.p0} \qquad H_a\!: p > ${T.p0}`)}</div>
      <p>dengan <i>p</i> ialah perkadaran <b>semua</b> telefon pengeluar itu yang perlu dibaiki dalam tempoh dua tahun. <b>Hipotesis nol</b> ${H0} ialah dakwaan, “tiada beza daripada ${T.p0}”; <b>hipotesis alternatif</b> ${Ha} ialah perkara yang ingin dicari buktinya oleh kumpulan itu. Hipotesis adalah tentang parameter <i>p</i>, tidak pernah tentang ${ph}, dan ditetapkan sebelum data dilihat.</p>
      <p>${Ha} adalah <b>satu hujung</b> (&gt; atau &lt;) apabila soalan mempunyai arah, dan <b>dua hujung</b> (≠) apabila sebarang beza penting.</p>
      <table class="data">
        <tr><th>syarat</th><th>semakan</th></tr>
        <tr><td>Rawak</td><td>sampel rawak telefon pengeluar itu</td></tr>
        <tr><td>10%</td><td>${T.n} ≤ 10% daripada semua telefonnya</td></tr>
        <tr><td>Bilangan besar</td><td><i>n</i>${p0} = ${M.testCounts[0]} dan <i>n</i>(1 − ${p0}) = ${M.testCounts[1]}, kedua-duanya ≥ 10</td></tr>
      </table>
      <p>Bilangan besar menggunakan ${p0}, bukan ${ph}: ujian ini mengira apa yang akan berlaku jika ${H0} benar. Rajah melukis ${T.sims} sampel sebanyak ${T.n} daripada <i>p</i> = ${T.p0}; sampel-sampel itu menumpu sekitar lengkung normal dengan pusat ${T.p0} dan sisihan piawai ${f4(M.sd0)}.</p>
      <div class="eq">${tex(String.raw`z = \frac{\hat p - p_0}{\sqrt{\frac{p_0(1-p_0)}{n}}} = \frac{${f3(M.testP)} - ${T.p0}}{${f4(M.sd0)}} = ${f2(M.testZ)}`)}</div>`,
    cam: { target: [ST.nul, 3.2, 0], az: -3, el: 3, dist: 29 }, lit: 'sims', look: {}, scene: 'nul',
    fig: "Apa yang diberikan oleh kebetulan semata-mata",
  },
  {
    kicker: '6.5', title: "Mentafsir nilai-p", sub: "betapa mengejutkan, jika H<sub>0</sub> benar",
    body: `
      <p class="lede"><b>Nilai p</b> ialah kebarangkalian, dengan andaian ${H0} benar, untuk mendapat statistik sekurang-kurangnya seekstrem yang dicerap, ke arah ${Ha}.</p>
      <div class="eq">${tex(String.raw`\text{p-value} = P(Z \ge ${f2(M.testZ)}) = ${f3(M.testPV)}`)}</div>
      <p>Dalam rajah, ${M.NULL_BEYOND} daripada ${T.sims} sampel yang dilukis dengan <i>p</i> = ${T.p0} mencapai ${f3(M.testP)} atau lebih: pecahan ${f3(M.NULL_BEYOND / T.sims)}, hampir dengan ${f3(M.testPV)} daripada model normal.</p>
      <p><b>Dalam konteks:</b> “Dengan andaian ${pc(T.p0, 0)} daripada semua telefon pengeluar itu perlu dibaiki, terdapat kebarangkalian ${f3(M.testPV)} untuk mendapat perkadaran sampel ${f3(M.testP)} atau lebih tinggi dalam sampel rawak ${T.n} telefon, secara kebetulan sahaja.”</p>
      <p>Nilai p yang kecil bermakna data jarang berlaku jika ${H0} benar: bukti terhadap ${H0}. Nilai p yang besar bermakna data itu jenis yang kerap dihasilkan oleh ${H0}: tiada bukti terhadapnya.</p>
      <p><b>Bukan:</b> kebarangkalian bahawa ${H0} benar, mahupun kebarangkalian bahawa keputusan itu berlaku secara kebetulan. Nilai p dikira dengan <i>mengandaikan</i> ${H0}.</p>
      <p>Bagi ${Ha} dua hujung, kira kedua-dua hujung: nilai p ialah dua kali luas di luar |<i>z</i>|.</p>`,
    cam: { target: [ST.nul + 0.8, 3.0, 0], az: -3, el: 3, dist: 26 }, lit: 'tail', look: {}, scene: 'nul',
    fig: "Nilai-p ialah suatu ekor",
  },
  {
    kicker: '6.6', title: "Membuat kesimpulan ujian", sub: "bandingkan nilai-p dengan α",
    body: `
      <p class="lede">Sebelum ada data, pilih <b>aras signifikan</b> α. Jika nilai p kurang daripada α, tolak ${H0}; jika tidak, gagal menolak ${H0}.</p>
      <p><b>Pada α = ${T.alpha}:</b> ${f3(M.testPV)} &lt; ${T.alpha}, maka tolak ${H0}. “Oleh sebab nilai p ${f3(M.testPV)} kurang daripada α = ${T.alpha}, kita menolak ${H0}. Kita mempunyai bukti meyakinkan bahawa lebih daripada ${pc(T.p0, 0)} semua telefon pengeluar itu perlu dibaiki dalam tempoh dua tahun.”</p>
      <p><b>Pada α = ${T.alphaLow}:</b> ${f3(M.testPV)} &gt; ${T.alphaLow}, maka gagal menolak ${H0}. “Kita tidak mempunyai bukti meyakinkan bahawa lebih daripada ${pc(T.p0, 0)} perlu dibaiki.”</p>
      <p>Jangan sekali-kali “menerima ${H0}”: tidak menjumpai bukti terhadap suatu dakwaan tidak menunjukkan dakwaan itu benar.</p>
      <p>Keputusan yang sama dengan statistik ujian: tolak apabila <i>z</i> melepasi nilai genting, <i>z</i>* = ${f3(zA)} bagi α = ${T.alpha} satu hujung, ${f3(zLow)} bagi ${T.alphaLow}. Dalam rajah, α bergerak dari ${M.DECIDE.amin} hingga ${M.DECIDE.amax}; kawasan biru berada di luar <i>z</i>*, dan keputusan bertukar apabila melepasi <i>z</i> = ${f2(M.testZ)}.</p>
      <p>Keputusan dengan nilai p di bawah α dipanggil <b>signifikan secara statistik</b> pada aras itu. Signifikan tidak sama dengan besar atau penting.</p>`,
    cam: { target: [ST.decide, 2.3, 0], az: -3, el: 3, dist: 27 }, lit: 'alpha', look: {}, scene: 'decide',
    fig: "Tolak, atau tidak",
  },
  {
    kicker: '6.7', title: "Ralat dan kuasa", sub: "Ralat Jenis I, Jenis II, dan kuasa untuk mengesan",
    body: `
      <p class="lede">Suatu ujian boleh salah dalam dua cara. <b>Kuasanya</b> ialah peluang ia betul apabila ${H0} palsu.</p>
      <table class="data">
        <tr><th></th><th>${H0} benar</th><th>${H0} palsu</th></tr>
        <tr><td>tolak ${H0}</td><td><b>Ralat Jenis I</b>, kebarangkalian α</td><td>betul: kuasa</td></tr>
        <tr><td>gagal menolak</td><td>betul</td><td><b>Ralat Jenis II</b>, kebarangkalian β</td></tr>
      </table>
      <p>Dalam konteks: ralat Jenis I ialah membuat kesimpulan bahawa lebih daripada ${pc(T.p0, 0)} telefon perlu dibaiki sedangkan sebenarnya ${pc(T.p0, 0)}; pengeluar dituduh secara salah. Ralat Jenis II ialah terlepas lebihan yang sebenar; pemilik terus membayar untuk pembaikan.</p>
      <p>Andaikan nilai sebenar ialah <i>p</i> = ${P.pa}. Pada α = ${T.alpha} ujian menolak apabila ${ph} &gt; ${f4(PWN.crit)}. Dengan <i>n</i> = ${P.n0}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{power} &= P(\hat p > ${f4(PWN.crit)} \mid p = ${f2(P.pa)}) \\ &= ${f3(PWN.power)} \\ \beta &= 1 - \text{power} = ${f3(PWN.beta)}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>n</i></th>${P.ns.map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th>kuasa</th>${PW.map(r => `<td>${f3(r.power)}</td>`).join('')}</tr>
      </table>
      <p><b>Kuasa meningkat</b> dengan sampel yang lebih besar (lengkung menyempit, seperti dalam rajah), α yang lebih besar (pada α = ${P.alpha2} dan <i>n</i> = ${P.n0}, ${f3(PW10.power)}), dan <i>p</i> sebenar yang lebih jauh daripada ${p0}. Menurunkan α mengurangkan ralat Jenis I tetapi menaikkan β: kedua-duanya saling berbalas pada <i>n</i> tetap.</p>`,
    cam: { target: [ST.power, 2.4, 0], az: -3, el: 3, dist: 28 }, lit: 'power', look: {}, scene: 'power',
    fig: "α, β dan kuasa",
  },
  {
    kicker: '6.8', title: "Selang bagi suatu perbezaan", sub: "p̂<sub>1</sub> − p̂<sub>2</sub>, daripada dua sampel tak bersandar",
    body: `
      <p class="lede">Untuk membandingkan dua perkadaran, anggarkan perbezaannya: (${ph}<sub>1</sub> − ${ph}<sub>2</sub>) ± <i>z</i>* × SE.</p>
      <p>Sampel rawak tak bersandar ${D.n1} remaja dan ${D.n2} orang dewasa: ${D.x1} remaja dan ${D.x2} orang dewasa berkata mereka mendapat berita terutamanya daripada media sosial. ${ph}<sub>1</sub> = ${f2(BI.p1)}, ${ph}<sub>2</sub> = ${f2(BI.p2)}, perbezaan ${f2(BI.d)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{SE} &= \sqrt{\frac{\hat p_1(1-\hat p_1)}{n_1} + \frac{\hat p_2(1-\hat p_2)}{n_2}} \\ &= \sqrt{${(BI.p1 * (1 - BI.p1) / D.n1).toFixed(6)} + ${(BI.p2 * (1 - BI.p2) / D.n2).toFixed(6)}} \\ &= ${f4(BI.se)}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}(\hat p_1 - \hat p_2) &\pm z^*\,\text{SE} \\ &= ${f2(BI.d)} \pm ${zs}(${f4(BI.se)}) \\ &= ${f2(BI.d)} \pm ${f3(BI.me)} \\ &= (${f3(BI.lo)},\ ${f3(BI.hi)})\end{aligned}`)}</div>
      <p>Varians ditambah, bukan ralat piawai: perbezaan dua anggaran tak bersandar lebih berubah-ubah daripada mana-mana satu anggaran.</p>
      <table class="data">
        <tr><th>syarat</th><th>semakan</th></tr>
        <tr><td>Rawak</td><td>dua sampel rawak tak bersandar (atau dua kumpulan daripada eksperimen rawak)</td></tr>
        <tr><td>10%</td><td>setiap sampel ≤ 10% daripada populasinya</td></tr>
        <tr><td>Bilangan besar</td><td>${D.x1}, ${D.n1 - D.x1}, ${D.x2}, ${D.n2 - D.x2}: keempat-empatnya ≥ 10</td></tr>
      </table>
      <p>Nyatakan yang mana kumpulan 1. Susunan menentukan tanda: orang dewasa tolak remaja akan memberi ${ci(-BI.hi, -BI.lo)}.</p>`,
    cam: { target: [ST.diff - 1.8, 2.0, 0], az: -3, el: 3, dist: 34 }, lit: 'bigci', look: {}, scene: 'diff',
    fig: "Perbezaan, dengan suatu margin",
  },
  {
    kicker: '6.9', title: "Mewajarkan suatu tuntutan tentang perbezaan", sub: "adakah 0 nilai yang munasabah bagi p<sub>1</sub> − p<sub>2</sub>?",
    body: `
      <p class="lede">Jika 0 berada di luar selang, data memberikan bukti meyakinkan bahawa kedua-dua perkadaran berbeza. Jika 0 berada di dalam, data tidak memberikannya.</p>
      <p><b>Dalam konteks:</b> “Kita 95% yakin bahawa selang daripada ${f3(BI.lo)} hingga ${f3(BI.hi)} merangkumi perbezaan sebenar (remaja tolak orang dewasa) dalam perkadaran yang mendapat berita terutamanya daripada media sosial.”</p>
      <p>Setiap nilai berada di atas 0, maka terdapat bukti meyakinkan bahawa perkadaran remaja yang berbuat demikian lebih besar daripada orang dewasa: sebanyak antara ${(100 * BI.lo).toFixed(1)} dengan ${(100 * BI.hi).toFixed(1)} mata peratusan.</p>
      <p><b>Kajian yang lebih kecil.</b> ${ph} yang sama daripada ${M.SMALL.n1} remaja dan ${M.SMALL.n2} orang dewasa memberikan ${ci(SM.lo, SM.hi)} (biru). 0 berada di dalam: perbezaan 0 adalah munasabah, maka data ini tidak memberikan bukti meyakinkan tentang perbezaan.</p>
      <p>Itu bukan bukti bahawa <i>tiada</i> perbezaan: selang itu juga membenarkan perbezaan sebesar ${f2(SM.hi)}. Sampel yang lebih besar menyempitkannya.</p>
      <p>Selang yang kesemuanya negatif ialah bukti bahawa <i>p</i><sub>1</sub> &lt; <i>p</i><sub>2</sub>. Selang yang mengandungi 0 memberi keputusan yang sama seperti ujian dua hujung pada α = 1 − <i>C</i> yang gagal menolak.</p>`,
    cam: { target: [ST.diff + 1.2, 1.7, 0], az: -3, el: 3, dist: 25 }, lit: 'zero', look: {}, scene: 'diff',
    fig: "Adakah 0 dalam selang?",
  },
  {
    kicker: '6.10', title: "Menyediakan ujian dua sampel", sub: "H<sub>0</sub>: tiada beza, dan perkadaran terkumpul",
    body: `
      <p class="lede">Ujian <i>z</i> dua sampel menilai sama ada perbezaan antara dua perkadaran sampel lebih besar daripada yang akan diberikan oleh kebetulan.</p>
      <p>Dalam satu eksperimen, ${F.n1 + F.n2} sukarelawan ditugaskan secara rawak: ${F.n1} menerima peringatan teks, ${F.n2} tidak. ${F.x1} daripada kumpulan yang diberi peringatan mendapat suntikan selesema (${f2(M.fluP1)}) dan ${F.x2} daripada kumpulan lain (${f2(M.fluP2)}).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}H_0\!&: p_1 - p_2 = 0 \\ H_a\!&: p_1 - p_2 > 0\end{aligned}`)}</div>
      <p>dengan <i>p</i><sub>1</sub> dan <i>p</i><sub>2</sub> ialah perkadaran sebenar yang akan mendapat suntikan selesema dengan dan tanpa peringatan.</p>
      <p><b>Pengumpulan.</b> ${H0} menyatakan kedua-dua perkadaran adalah sama, maka ujian menganggarkan satu nilai ssepunya daripada kedua-dua kumpulan bersama, iaitu perkadaran <b>terkumpul</b> (gabungan). Dalam rajah, kedua-dua kumpulan bercantum dan suntikan menjadi sekata merentasi kedua-duanya:</p>
      <div class="eq">${tex(String.raw`\hat p_c = \frac{X_1 + X_2}{n_1 + n_2} = \frac{${F.x1} + ${F.x2}}{${F.n1} + ${F.n2}} = ${f3(M.fluPc)}`)}</div>
      <table class="data">
        <tr><th>syarat</th><th>semakan</th></tr>
        <tr><td>Rawak</td><td>penugasan rawak kepada dua rawatan</td></tr>
        <tr><td>10%</td><td>tidak diperlukan: tiada pensampelan daripada populasi</td></tr>
        <tr><td>Bilangan besar</td><td>dengan ${ph}<sub>c</sub>: ${M.fluCounts.map(v => v.toFixed(1)).join(', ')}, semuanya ≥ 10</td></tr>
      </table>`,
    cam: { target: [ST.two, -0.5, 0], az: -3, el: 4, dist: 30 }, lit: 'groups', look: {}, scene: 'two',
    fig: "Di bawah hipotesis nul, satu kumpulan gabungan",
  },
  {
    kicker: '6.11', title: "Menjalankan ujian dua sampel", sub: "z, nilai p, dan kesimpulan dalam konteks",
    body: `
      <p class="lede">Statistik ujian mengukur perbezaan yang diperhatikan dalam unit ralat piawai, dengan ralat piawai dikira daripada ${ph}<sub>c</sub>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{SE} &= \sqrt{\hat p_c(1-\hat p_c)\Big(\frac{1}{n_1} + \frac{1}{n_2}\Big)} \\ &= \sqrt{(${f2(M.fluPc)})(${f2(1 - M.fluPc)})\Big(\frac{1}{${F.n1}} + \frac{1}{${F.n2}}\Big)} \\ &= ${f4(M.fluSE)}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}z &= \frac{(\hat p_1 - \hat p_2) - 0}{\text{SE}} \\ &= \frac{${f2(M.fluP1)} - ${f2(M.fluP2)}}{${f4(M.fluSE)}} = ${f2(M.fluZ)}\end{aligned}`)}</div>
      <p>Nilai-p = P(<i>Z</i> ≥ ${f2(M.fluZ)}) = ${f4(M.fluPV)}, iaitu ekor merah pada rajah.</p>
      <p><b>Kesimpulan.</b> “Oleh sebab nilai-p ${f4(M.fluPV)} kurang daripada α = ${F.alpha}, kita menolak ${H0}. Kita mempunyai bukti yang meyakinkan bahawa peringatan teks meningkatkan perkadaran orang seperti sukarelawan ini yang mendapat suntikan selesema.”</p>
      <p>Tugasan rawak membolehkan kesimpulan dibuat tentang sebab. Sukarelawan ini bukan sampel rawak, jadi kesimpulan hanya terpakai kepada orang seperti mereka.</p>
      <p>Kumpulkan (pool) untuk ujian, kerana ${H0} menyatakan <i>p</i><sub>1</sub> = <i>p</i><sub>2</sub>. Jangan kumpulkan untuk selang, yang tidak membuat andaian sedemikian.</p>`,
    cam: { target: [ST.two + 0.3, -1.0, 0], az: -3, el: 3, dist: 29 }, lit: 'tail2', look: {}, scene: 'two',
    fig: "Sejauh mana 0.14 dari pusat?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const shownRods = s => M.rodsShown(M.clk(s, 'rods'));
const build = s => M.SAMPLES[M.buildAt(M.clk(s, 'build')).i];
export const PLATES = {
  rods: { text: `Setiap rod kelabu ialah selang 95% bagi satu sampel, ${ph} ± ${f2(M.ZS)}√(${ph}(1 − ${ph})/<i>n</i>), dengan ${ph} sebagai titik. Setiap satu merentasi garis pada <i>p</i>.`,
    facts: s => { const m = shownRods(s); return [["sampel setakat ini", `${m}`], ["mengandungi p", `${M.caught(m)}`], ['rate', pc(M.caught(m) / m)]]; } },
  misses: { text: `Selang yang tidak meliputi <i>p</i>: ${ph} mereka jatuh lebih daripada ${f2(M.ZS)} ralat piawai dari <i>p</i>. Kira-kira 5% daripada selang 95% begitu, dan daripada satu sampel sahaja anda tidak dapat tahu sama ada selang anda salah satunya.`,
    facts: () => M.SAMPLES.map((s, i) => [s, i]).filter(([s]) => !s.hit).map(([s, i]) => [`sample ${i + 1}`, `${ci(s.lo, s.hi)}`]) },
  truth: { text: "Perkadaran populasi, nombor tetap. Selang berubah dari satu sampel ke sampel lain; p tidak.", facts: () => [['p', f2(S.p)], ["n bagi setiap sampel", `${S.n}`]] },
  small: { text: `${ph} daripada sampel bersaiz ${W.ns[0]}, apabila diterima. Nilai yang mungkin ialah 0, 0.05, 0.10, …; dengan <i>np</i> = ${M.whyCounts[0][0]} histogram condong ke kanan.`,
    facts: s => [["sampel setakat ini", `${M.whyDrawn(M.clk(s, 'why'))}`], ['np', `${M.whyCounts[0][0]}`], ['σ', f3(M.whySd[0])]] },
  big: { text: `${ph} daripada sampel bersaiz ${W.ns[1]}. Dengan <i>np</i> = ${M.whyCounts[1][0]} dan <i>n</i>(1 − <i>p</i>) = ${M.whyCounts[1][1]}, kedua-duanya sekurang-kurangnya 10, histogram berbentuk normal.`,
    facts: s => [["sampel setakat ini", `${M.whyDrawn(M.clk(s, 'why'))}`], ["np, n(1 − p)", `${M.whyCounts[1][0]}, ${M.whyCounts[1][1]}`], ['σ', f3(M.whySd[1])]] },
  fit20: { text: `Lengkung normal dengan min ${W.p} dan σ = ${f3(M.whySd[0])}. Ia tidak sesuai: ia meletakkan luas di bawah 0 dan tidak menggambarkan kecondongan.`, facts: () => [["luas di bawah 0", pc(M.whyBelow0[0])]] },
  fit200: { text: `Lengkung normal dengan min ${W.p} dan σ = ${f3(M.whySd[1])}: model yang baik untuk ${ph} di sini.`, facts: () => [['P(p̂ ≥ 0.15)', f4(M.farP)]] },
  sdist: { text: `Tempat ${ph} jatuh, merentas semua sampel bersaiz ${S.n}: berpusat pada <i>p</i>, sisihan piawai √(<i>p</i>(1 − <i>p</i>)/<i>n</i>).`, facts: () => [['centre', f2(S.p)], ['σ', f4(M.simSd)]] },
  band: { text: `95% tengah taburan pensampelan, dalam lingkungan ${f2(M.ZS)}σ daripada <i>p</i>. ${ph} yang jatuh di sini mempunyai selang yang meliputi <i>p</i>.`, facts: () => [['from', f3(S.p - M.ZS * M.simSd)], ['to', f3(S.p + M.ZS * M.simSd)]] },
  phat: { text: "Perkadaran satu sampel rawak, jatuh di suatu tempat dalam taburan pensampelan.", facts: s => [['p̂', f3(build(s).ph)]] },
  interval: { text: `${ph} ± <i>z</i>*·SE bagi sampel semasa. Merah apabila tidak meliputi <i>p</i>.`, facts: s => { const b = build(s); return [['p̂', f3(b.ph)], ['interval', ci(b.lo, b.hi)], ["merangkumi p", b.hit ? 'yes' : 'no']]; } },
  mecurve: { text: "Margin ralat pada 95% bagi setiap n, dengan p* = ${Z.pstar}: nilai terbesar yang mungkin. Ia menurun seperti 1/√n.", facts: s => { const n = M.sizeN(M.clk(s, 'size')); return [['n', `${Math.round(n)}`], ['ME', f3(M.meOf(n))]]; } },
  pilot: { text: `Dengan anggaran p* = ${Z.pilot}, p*(1 − p*) lebih kecil, jadi lebih sedikit diperlukan untuk margin yang sama.`, facts: () => [["n bagi ME " + Z.ME, `${M.N_PILOT}`]] },
  need: { text: `Margin sasaran dan saiz sampel yang memenuhinya: (z*/ME)² × p*(1 − p*), dibundarkan ke atas.`, facts: () => [['ME', `${Z.ME}`], ['n', `${M.N_NEED}`]] },
  now: { text: "Saiz sampel bergerak di sepanjang lengkung, dan margin ralat yang diberikannya.", facts: s => { const n = M.sizeN(M.clk(s, 'size')); return [['n', `${Math.round(n)}`], ['ME', f3(M.meOf(n))]]; } },
  levels: { text: `Sampel yang sama pada tiga aras keyakinan: semakin tinggi aras, semakin lebar selang.`, facts: () => M.WIDTH.levels.map(C => [`${C * 100}%`, ci(M.bikeP - M.meAt(C), M.bikeP + M.meAt(C))]) },
  bign: { text: `95% lagi, dengan ${big(NBIG)} orang dewasa dan bukan ${Bk.n}: ralat piawai separuh, begitu juga margin.`, facts: () => [["margin ralat", f3(ME4)]] },
  live: { text: "Aras keyakinan bergerak dari ${pc(M.WIDTH.lo)} ke ${pc(M.WIDTH.hi)}, dan selang yang diberikannya.", facts: s => { const C = M.widthC(M.clk(s, 'width')); return [['C', pc(C)], ['z*', f3(M.zStar(C))], ['width', f3(2 * M.meAt(C))]]; } },
  nullcurve: { text: `Taburan pensampelan bagi ${ph} jika ${H0} benar: pusat ${T.p0}, sisihan piawai √(${T.p0} × ${1 - T.p0}/${T.n}).`, facts: () => [['centre', `${T.p0}`], ['σ', f4(M.sd0)]] },
  sims: { text: `Sampel bersaiz ${T.n} diambil dengan <i>p</i> = ${T.p0}: hasil kebetulan semata-mata. Yang merah mencapai ${f3(M.testP)} atau lebih.`,
    facts: s => { const m = M.nulShown(M.clk(s, 'nul')), k = M.NULL_SIMS.slice(0, m).filter(v => v >= M.testP - 1e-12).length; return [['samples', `${m}`], ["pada atau melebihi 0.295", `${k}`], ['fraction', f3(k / m)]]; } },
  tail: { text: `Nilai-p: luas pada atau melepasi ${f3(M.testP)} yang diperhatikan, di bawah taburan yang mengandaikan ${H0}.`, facts: () => [['z', f2(M.testZ)], ['p-value', f4(M.testPV)]] },
  zcurve: { text: "Normal piawai: taburan statistik ujian z apabila H₀ benar.", facts: () => [['mean', '0'], ['SD', '1']] },
  alpha: { text: "Rantau penolakan: z melepasi z*, luas α. Satu z di sini bermakna tolak H₀. α dipilih sebelum data.", facts: s => { const a = M.decideA(M.clk(s, 'decide')); return [['α', f3(a)], ['z*', f3(M.zCrit(a))], ['decision', M.testPV < a ? "tolak H₀" : "gagal menolak H₀"]]; } },
  zstat: { text: `z yang diperhatikan, dan nilai-p nya, iaitu luas melepasinya.`, facts: () => [['z', f2(M.testZ)], ['p-value', f4(M.testPV)]] },
  h0: { text: `Taburan ${ph} jika ${H0} benar. Ia menjadi lebih sempit apabila n bertambah.`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['σ', f4(M.se1(T.p0, n))]]; } },
  ha: { text: `Taburan ${ph} jika nilai sebenar ialah p = ${P.pa}.`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['σ', f4(M.se1(P.pa, n))]]; } },
  alphaR: { text: "Melepasi titik potong di bawah H₀: sampel yang akan menolak H₀ yang benar secara salah. Luasnya ialah α.", facts: s => [['cut-off', f4(M.powerOf(M.powerN(M.clk(s, 'power'))).crit)], ['α', `${T.alpha}`]] },
  beta: { text: `Sebelum titik potong di bawah p = ${P.pa}: sampel yang akan mengekalkan H₀ secara salah. Luasnya ialah β.`, facts: s => [['β', f3(M.powerOf(M.powerN(M.clk(s, 'power'))).beta)]] },
  power: { text: `Melepasi titik potong di bawah p = ${P.pa}: sampel yang menolak H₀ dengan betul. Luasnya ialah kuasa, 1 − β.`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['power', f3(M.powerOf(n).power)]]; } },
  props: { text: "Dua perkadaran sampel, dan perbezaannya (merah).", facts: () => [['teens', f2(BI.p1)], ['adults', f2(BI.p2)], ['difference', f2(BI.d)]] },
  bigci: { text: `(${ph}₁ − ${ph}₂) ± ${f2(M.ZS)} SE, dengan ralat piawai kedua-dua sampel digabungkan. 0 berada di luarnya.`, facts: () => [['SE', f4(BI.se)], ['interval', ci(BI.lo, BI.hi)]] },
  smallci: { text: "Perkadaran yang sama daripada sampel bersaiz 100: ralat piawai lebih besar, selang lebih lebar, dan 0 berada di dalamnya.", facts: () => [['SE', f4(SM.se)], ['interval', ci(SM.lo, SM.hi)]] },
  zero: { text: "Perbezaan 0: kedua-dua perkadaran populasi sama. Di dalam selang, ia munasabah; di luar, tidak.", facts: () => [["selang merah", BI.lo > 0 ? "0 di luar" : "0 di dalam"], ["selang biru", SM.lo > 0 ? "0 di luar" : "0 di dalam"]] },
  groups: { text: `Setiap bebola ialah seorang sukarelawan; yang gelap mendapat suntikan selesema. Di bawah ${H0} kedua-dua kumpulan berkongsi satu perkadaran, jadi ia dikumpulkan: ${F.x1 + F.x2} daripada ${F.n1 + F.n2}.`, facts: () => [['reminder', f3(M.fluP1)], ["tiada peringatan", f3(M.fluP2)], ["p̂c terkumpul", f3(M.fluPc)]] },
  nul2: { text: `Taburan ${ph}₁ − ${ph}₂ jika ${H0} benar: pusat 0, ralat piawai daripada ${ph}c.`, facts: () => [['SE', f4(M.fluSE)]] },
  tail2: { text: `Nilai-p: luas melepasi perbezaan yang diperhatikan ${f2(M.fluD)}.`, facts: () => [['z', f2(M.fluZ)], ['p-value', f4(M.fluPV)]] },
};
