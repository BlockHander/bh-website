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
    kicker: "Bab 6", title: "Inferensi untuk proporsi", sub: "interval dan uji untuk p",
    body: `
      <p class="lede">Proporsi sampel menaksir proporsi populasi. Inferensi menunjukkan seberapa jauh kita boleh memercayainya.</p>
      <p>Pada gambar, ${S.reps} sampel acak berukuran ${S.n} orang dewasa diambil dari satu kota, tempat proporsi <i>p</i> = ${f2(S.p)} mendukung jalur sepeda baru. Gambar ini mengetahui <i>p</i>; survei sungguhan tidak pernah.</p>
      <p>Setiap sampel memberi ${ph}-nya sendiri (sebuah titik) dan <b>selang kepercayaan</b> 95% di sekitarnya (sebuah batang). Garis vertikal adalah <i>p</i>. ${S.reps - M.MISSES} dari ${S.reps} selang melewatinya; ${M.MISSES}, yang berwarna merah, meleset.</p>
      <p>Bab ini membangun selang-selang tersebut dan menjelaskan apa arti dan bukan arti “yakin 95%”. Lalu pertanyaannya dibalik: <b>uji signifikansi</b> menanyakan apakah sebuah sampel akan mengejutkan jika nilai <i>p</i> yang diklaim itu benar, dan kesalahan apa yang mungkin terjadi pada keputusan itu. Terakhir, dua alat yang sama untuk selisih dua proporsi.</p>`,
    cam: { target: [ST.rods + 0.2, 3.6, 0], az: 14, el: 8, dist: 31 }, lit: 'misses', look: {}, scene: 'rods',
    fig: "Lima puluh sampel, lima puluh interval",
  },
  {
    kicker: '6.1', title: "Mengapa harus normal?", sub: "distribusi sampling dari p̂",
    body: `
      <p class="lede">Proporsi sampel berbeda dari sampel ke sampel. Jika sampelnya cukup besar, distribusinya mendekati normal, sehingga model normal dapat menunjukkan hasil mana yang tidak biasa.</p>
      <p>Pada gambar, sampel acak diambil dari populasi dengan <i>p</i> = ${W.p}, dan ${ph} setiap sampel masuk ke sebuah histogram: sampel berukuran ${W.ns[0]} di kiri, dan ${W.ns[1]} di kanan. Kurva merah adalah model normalnya.</p>
      <div class="eq">${tex(String.raw`\mu_{\hat p} = p \qquad \sigma_{\hat p} = \sqrt{\frac{p(1-p)}{n}}`)}</div>
      <p>${ph} berpusat di <i>p</i>: ia adalah penaksir <b>tak bias</b>. Sebarannya mengecil seiring <i>n</i> bertambah: σ bernilai ${f3(M.whySd[0])} untuk <i>n</i> = ${W.ns[0]} dan ${f3(M.whySd[1])} untuk <i>n</i> = ${W.ns[1]}. Sampel ${W.ns[1] / W.ns[0]} kali lebih besar, sebaran √${W.ns[1] / W.ns[0]} kali lebih kecil.</p>
      <p><b>Hitungan besar.</b> Bentuknya mendekati normal jika <i>np</i> ≥ 10 dan <i>n</i>(1 − <i>p</i>) ≥ 10. Dengan <i>n</i> = ${W.ns[0]}, <i>np</i> = ${M.whyCounts[0][0].toFixed(0)}: histogram miring ke kanan dan menumpuk di dekat 0, dan kurva normal menaruh ${pc(M.whyBelow0[0])} luasnya di bawah 0, tempat ${ph} tidak mungkin berada. Dengan <i>n</i> = ${W.ns[1]}, <i>np</i> = ${M.whyCounts[1][0].toFixed(0)} dan <i>n</i>(1 − <i>p</i>) = ${M.whyCounts[1][1].toFixed(0)}: kurvanya sesuai.</p>
      <p><b>Syarat 10%.</b> Rumus σ mengasumsikan pengamatan yang saling bebas. Pada pengambilan sampel tanpa pengembalian, hal itu cukup terpenuhi bila sampel paling banyak 10% dari populasi.</p>
      <p><b>Contoh.</b> Dengan <i>n</i> = ${W.ns[1]}, seberapa mungkin ${ph} ≥ ${M.FAR.at}? <i>z</i> = (${M.FAR.at} − ${W.p})/${f4(M.whySd[1])} = ${f2(M.farZ)}, dan P(<i>Z</i> ≥ ${f2(M.farZ)}) = ${f4(M.farP)}. Sampel yang sejauh itu di atas ${W.p} akan sangat tidak biasa jika hanya karena kebetulan.</p>`,
    cam: { target: [ST.why, 2.4, 0], az: -4, el: 4, dist: 36 }, lit: 'big', look: {}, scene: 'why',
    fig: "Sampel berukuran 20, sampel berukuran 200",
  },
  {
    kicker: '6.2', title: "Menyusun interval kepercayaan", sub: "statistik ± (nilai kritis)(galat baku)",
    body: `      <p class="lede"><b>Selang kepercayaan</b> memberikan rentang nilai yang masuk akal untuk <i>p</i>: ${ph} sampel, ditambah dan dikurangi <b>margin kesalahan</b>.</p>
      <p>Sebuah sampel acak berisi ${Bk.n} orang dewasa di suatu kota: ${Bk.x} mendukung jalur sepeda baru, sehingga ${ph} = ${Bk.x}/${Bk.n} = ${f3(M.bikeP)}. Selang <i>z</i> satu sampel untuk <i>p</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\hat p &\pm z^*\sqrt{\frac{\hat p(1-\hat p)}{n}} \\ &= ${f3(M.bikeP)} \pm ${zs}\sqrt{\frac{(${f2(M.bikeP)})(${f2(1 - M.bikeP)})}{${Bk.n}}} \\ &= ${f3(M.bikeP)} \pm ${f3(M.bikeME)} = (${f3(M.BIKE_CI[0])},\ ${f3(M.BIKE_CI[1])})\end{aligned}`)}</div>
      <p><i>z</i>* = ${zs} untuk 95%: 95% bagian tengah distribusi normal baku terletak di antara −${zs} dan ${zs}. <b>Galat baku</b> memakai ${ph} sebagai pengganti <i>p</i> yang tidak diketahui. Margin kesalahannya adalah <i>z</i>* × SE = ${f3(M.bikeME)}.</p>
      <table class="data">
        <tr><th>syarat</th><th>pemeriksaan</th></tr>
        <tr><td>Acak</td><td>sampel acak orang dewasa</td></tr>
        <tr><td>10%</td><td>${Bk.n} ≤ 10% dari ${big(Bk.N)} orang dewasa di kota itu</td></tr>
        <tr><td>Cacah besar</td><td><i>n</i>${ph} = ${Bk.x} dan <i>n</i>(1 − ${ph}) = ${Bk.n - Bk.x}, keduanya ≥ 10</td></tr>
      </table>
      <p><b>Mengapa berhasil.</b> Pada 95% sampel, ${ph} jatuh dalam jarak ${f2(M.ZS)}σ dari <i>p</i> (pita biru). Setiap kali itu terjadi, selang yang membentang ${f2(M.ZS)} SE di kedua sisi ${ph} akan mencakup <i>p</i>. Pada gambar, sampel ${M.SAMPLES.findIndex(s => !s.hit) + 1} jatuh di luar pita, dan selangnya meleset.</p>
      <p>Pada ujian, sebutkan prosedurnya, periksa syarat-syaratnya, lakukan perhitungan, dan nyatakan selangnya dalam konteks.</p>`,
    cam: { target: [ST.build, 1.9, 0], az: -3, el: 3, dist: 28 }, lit: 'interval', look: {}, scene: 'build',
    fig: "Satu sampel, satu interval",
  },
  {
    kicker: '6.2', title: "Margin kesalahan dan ukuran sampel", sub: "menentukan n sebelum pengambilan sampel",
    body: `
      <p class="lede">Margin kesalahan mengecil seiring <i>n</i> bertambah, tetapi pelan: seperti 1/√<i>n</i>. Untuk merencanakan survei, pilih marginnya lebih dahulu, lalu selesaikan untuk <i>n</i>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&z^*\sqrt{\frac{p^*(1-p^*)}{n}} \le \text{ME} \\ &n \ge \Big(\frac{z^*}{\text{ME}}\Big)^2 p^*(1-p^*)\end{aligned}`)}</div>
      <p><i>p</i>* adalah tebakan untuk <i>p</i>. Jika tidak ada, pakai <i>p</i>* = 0.5: ini membuat <i>p</i>*(1 − <i>p</i>*) = 0.25, nilai terbesarnya, sehingga <i>n</i> yang didapat cukup berapa pun nilai <i>p</i> sebenarnya.</p>
      <p><b>Contoh.</b> Margin paling besar ${Z.ME} pada tingkat kepercayaan 95%:</p>
      <div class="eq">${tex(String.raw`n \ge \Big(\frac{${zs}}{${Z.ME}}\Big)^2(0.5)(0.5) = ${(M.ZS ** 2 * 0.25 / Z.ME ** 2).toFixed(1)}`)}</div>
      <p>sehingga <i>n</i> = ${M.N_NEED}. Selalu bulatkan <b>ke atas</b>: ${M.N_NEED - 1} akan memberi margin sedikit di atas ${Z.ME}. Dengan taksiran studi pendahuluan <i>p</i>* = ${Z.pilot}, ${M.N_PILOT} sudah cukup (kurva biru).</p>
      <p>Margin yang separuhnya memerlukan sampel empat kali lipat: <i>n</i> berada di bawah akar kuadrat.</p>
      <p>Margin kesalahan hanya mencakup variasi kebetulan dari pengambilan sampel acak. Ia tidak mengatakan apa pun tentang bias akibat cakupan yang kurang, tidak adanya respons, atau pertanyaan yang menggiring.</p>`,
    cam: { target: [ST.size, 2.3, 0], az: -3, el: 3, dist: 28 }, lit: 'need', look: {}, scene: 'size',
    fig: "Berapa banyak sampel",
  },
  {
    kicker: '6.3', title: "Menafsirkan interval kepercayaan", sub: "arti yakin 95%, dan bukan artinya",
    body: `
      <p class="lede">Selang adalah klaim tentang <i>p</i>. Tingkat kepercayaan adalah klaim tentang metode yang membuatnya.</p>
      <p><b>Selangnya.</b> “Kami 95% yakin bahwa selang dari ${f3(M.BIKE_CI[0])} sampai ${f3(M.BIKE_CI[1])} memuat proporsi sebenarnya dari semua orang dewasa di kota yang mendukung jalur sepeda.” Sebutkan parameternya, dalam konteks.</p>
      <p><b>Tingkat kepercayaan.</b> “Jika kita mengambil banyak sampel acak berukuran ${Bk.n} dan membuat selang 95% dari masing-masing, sekitar 95% selang akan memuat proporsi sebenarnya.” Pada gambar, ${S.reps - M.MISSES} dari ${S.reps} memuatnya; ${M.MISSES} yang merah meleset, dan tidak ada tanda yang memperingatkan kita.</p>
      <p><b>Bukan:</b> “ada peluang 95% bahwa <i>p</i> berada di antara ${f3(M.BIKE_CI[0])} dan ${f3(M.BIKE_CI[1])}.” <i>p</i> itu tetap; selang ini entah memuatnya atau tidak. Ini juga bukan tentang 95% orang dewasa, atau 95% proporsi sampel.</p>
      <p><b>Membenarkan klaim.</b> Setiap nilai di dalam selang adalah nilai <i>p</i> yang <b>masuk akal</b>.</p>
      <table class="data">
        <tr><th>klaim</th><th>dari ${ci(...M.BIKE_CI)}</th></tr>
        <tr><td>mayoritas mendukung, <i>p</i> &gt; ${Bk.claim}</td><td>meyakinkan: setiap nilai yang masuk akal berada di atas ${Bk.claim}</td></tr>
        <tr><td><i>p</i> = ${f2(Bk.guess)}</td><td>masuk akal: berada di dalam selang</td></tr>
        <tr><td><i>p</i> ≥ ${f2(Bk.high)}</td><td>tidak masuk akal: selang berada di bawahnya</td></tr>
      </table>
      <p>Masuk akal tidak berarti terbukti: selang tidak menunjukkan bahwa <i>p</i> = ${f2(Bk.guess)}, hanya bahwa ${f2(Bk.guess)} tidak dapat disingkirkan.</p>`,
    cam: { target: [ST.rods, 3.4, 0], az: -3, el: 3, dist: 29 }, lit: 'misses', look: {}, scene: 'rods',
    fig: "Sebagian besar interval memuat p",
  },
  {
    kicker: '6.3', title: "Tingkat kepercayaan dan lebar interval", sub: "keyakinan lebih tinggi menambah lebar; data lebih banyak mengembalikannya",
    body: `
      <p class="lede">Tingkat kepercayaan yang lebih tinggi memerlukan <i>z</i>* yang lebih besar, sehingga selang lebih lebar. Sampel yang lebih besar mengecilkan galat baku, sehingga selang lebih sempit.</p>
      <table class="data">
        <tr><th>tingkat</th><th><i>z</i>*</th><th>margin kesalahan</th><th>selang</th></tr>
        ${M.WIDTH.levels.map(C => { const me = M.meAt(C); return `<tr><td>${C * 100}%</td><td>${f3(M.zStar(C))}</td><td>${f3(me)}</td><td>${ci(M.bikeP - me, M.bikeP + me)}</td></tr>`; }).join('')}
        <tr><td>95%, <i>n</i> = ${big(NBIG)}</td><td>${zs}</td><td>${f3(ME4)}</td><td>${ci(M.bikeP - ME4, M.bikeP + ME4)}</td></tr>
      </table>
      <p>Semuanya dari ${ph} = ${f2(M.bikeP)} yang sama. Pada gambar, selang merah menyapu tingkat dari ${pc(M.WIDTH.lo)} sampai ${pc(M.WIDTH.hi)}; selang biru memiliki sampel empat kali lipat, dan margin kesalahan separuhnya.</p>
      <p>Selang 99% lebih sering menangkap <i>p</i>, tetapi informasinya lebih sedikit. Menginginkan kepercayaan tinggi sekaligus selang sempit berarti memerlukan sampel yang lebih besar.</p>
      <p>Tingkat kepercayaan dipilih sebelum data; ia bukan peluang bahwa satu selang tertentu benar. Baik tingkat maupun <i>n</i> tidak mengubah pusat selang: ${ph}.</p>`,
    cam: { target: [ST.width - 0.5, 2.4, 0], az: -3, el: 3, dist: 26 }, lit: 'live', look: {}, scene: 'width',
    fig: "Semakin lebar untuk kepercayaan yang lebih tinggi",
  },
  {
    kicker: '6.4', title: "Menyusun uji hipotesis", sub: "hipotesis dan syarat, dengan <i>p</i><sub>0</sub>",
    body: `
      <p class="lede">Sebuah <b>uji signifikansi</b> menanyakan apakah sebuah sampel memberikan bukti yang meyakinkan untuk menentang suatu klaim tentang <i>p</i>.</p>
      <p>Sebuah produsen ponsel menyatakan bahwa ${pc(T.p0, 0)} ponselnya perlu diperbaiki dalam dua tahun. Sebuah kelompok konsumen menduga angkanya lebih tinggi. Dalam sampel acak berisi ${T.n} ponsel produsen itu, ${T.x} perlu diperbaiki: ${ph} = ${f3(M.testP)}.</p>
      <div class="eq">${tex(String.raw`H_0\!: p = ${T.p0} \qquad H_a\!: p > ${T.p0}`)}</div>
      <p>dengan <i>p</i> adalah proporsi <b>semua</b> ponsel produsen itu yang perlu diperbaiki dalam dua tahun. <b>Hipotesis nol</b> ${H0} adalah klaim “tidak ada perbedaan dari ${T.p0}”; <b>hipotesis alternatif</b> ${Ha} adalah yang ingin dibuktikan oleh kelompok itu. Hipotesis berkaitan dengan parameter <i>p</i>, tidak pernah dengan ${ph}, dan ditetapkan sebelum data dilihat.</p>
      <p>${Ha} bersifat <b>satu sisi</b> (&gt; atau &lt;) jika pertanyaannya punya arah, dan <b>dua sisi</b> (≠) jika perbedaan apa pun penting.</p>
      <table class="data">
        <tr><th>syarat</th><th>pemeriksaan</th></tr>
        <tr><td>Acak</td><td>sampel acak dari ponsel produsen itu</td></tr>
        <tr><td>10%</td><td>${T.n} ≤ 10% dari semua ponselnya</td></tr>
        <tr><td>Cacah besar</td><td><i>n</i>${p0} = ${M.testCounts[0]} dan <i>n</i>(1 − ${p0}) = ${M.testCounts[1]}, keduanya ≥ 10</td></tr>
      </table>
      <p>Cacah besar memakai ${p0}, bukan ${ph}: uji ini menghitung apa yang akan terjadi jika ${H0} benar. Gambar menampilkan ${T.sims} sampel berukuran ${T.n} dari <i>p</i> = ${T.p0}; sampel-sampel itu menumpuk di sekitar kurva normal dengan pusat ${T.p0} dan simpangan baku ${f4(M.sd0)}.</p>
      <div class="eq">${tex(String.raw`z = \frac{\hat p - p_0}{\sqrt{\frac{p_0(1-p_0)}{n}}} = \frac{${f3(M.testP)} - ${T.p0}}{${f4(M.sd0)}} = ${f2(M.testZ)}`)}</div>`,
    cam: { target: [ST.nul, 3.2, 0], az: -3, el: 3, dist: 29 }, lit: 'sims', look: {}, scene: 'nul',
    fig: "Hasil yang diberikan oleh kebetulan saja",
  },
  {
    kicker: '6.5', title: "Menafsirkan nilai-p", sub: "seberapa mengejutkan, jika H<sub>0</sub> benar",
    body: `
      <p class="lede"><b>Nilai-p</b> adalah peluang, dengan mengasumsikan ${H0} benar, memperoleh statistik yang setidaknya seekstrem yang teramati, searah dengan ${Ha}.</p>
      <div class="eq">${tex(String.raw`\text{p-value} = P(Z \ge ${f2(M.testZ)}) = ${f3(M.testPV)}`)}</div>
      <p>Pada gambar, ${M.NULL_BEYOND} dari ${T.sims} sampel yang diambil dengan <i>p</i> = ${T.p0} mencapai ${f3(M.testP)} atau lebih: sebagian sebesar ${f3(M.NULL_BEYOND / T.sims)}, dekat dengan ${f3(M.testPV)} menurut model normal.</p>
      <p><b>Dalam konteks:</b> “Dengan mengasumsikan ${pc(T.p0, 0)} dari semua ponsel produsen itu perlu diperbaiki, ada peluang ${f3(M.testPV)} untuk memperoleh proporsi sampel sebesar ${f3(M.testP)} atau lebih tinggi dalam sampel acak berisi ${T.n} ponsel, hanya karena kebetulan.”</p>
      <p>Nilai-p yang kecil berarti data tersebut jarang terjadi jika ${H0} benar: bukti yang menentang ${H0}. Nilai-p yang besar berarti data tersebut jenis data yang sering dihasilkan oleh ${H0}: tidak ada bukti yang menentangnya.</p>
      <p><b>Bukan:</b> peluang bahwa ${H0} benar, dan bukan pula peluang bahwa hasilnya terjadi karena kebetulan. Nilai-p dihitung dengan <i>mengasumsikan</i> ${H0}.</p>
      <p>Untuk ${Ha} dua sisi, hitung kedua ekor: nilai-p adalah dua kali luas daerah di luar |<i>z</i>|.</p>`,
    cam: { target: [ST.nul + 0.8, 3.0, 0], az: -3, el: 3, dist: 26 }, lit: 'tail', look: {}, scene: 'nul',
    fig: "Nilai-p adalah luas ekor",
  },
  {
    kicker: '6.6', title: "Menarik kesimpulan uji", sub: "bandingkan nilai-p dengan α",
    body: `
      <p class="lede">Sebelum ada data, pilih <b>taraf signifikansi</b> α. Jika nilai-p kurang dari α, tolak ${H0}; jika tidak, gagal menolak ${H0}.</p>
      <p><b>Pada α = ${T.alpha}:</b> ${f3(M.testPV)} &lt; ${T.alpha}, jadi tolak ${H0}. “Karena nilai-p sebesar ${f3(M.testPV)} kurang dari α = ${T.alpha}, kita menolak ${H0}. Kita memiliki bukti yang meyakinkan bahwa lebih dari ${pc(T.p0, 0)} dari semua ponsel produsen itu perlu diperbaiki dalam dua tahun.”</p>
      <p><b>Pada α = ${T.alphaLow}:</b> ${f3(M.testPV)} &gt; ${T.alphaLow}, jadi gagal menolak ${H0}. “Kita tidak memiliki bukti yang meyakinkan bahwa lebih dari ${pc(T.p0, 0)} perlu diperbaiki.”</p>
      <p>Jangan pernah “menerima ${H0}”: tidak menemukan bukti yang menentang suatu klaim tidak menunjukkan bahwa klaim itu benar.</p>
      <p>Keputusan yang sama dengan statistik uji: tolak jika <i>z</i> melewati nilai kritis, <i>z</i>* = ${f3(zA)} untuk α = ${T.alpha} satu sisi, ${f3(zLow)} untuk ${T.alphaLow}. Pada gambar, α bergerak dari ${M.DECIDE.amin} ke ${M.DECIDE.amax}; daerah biru berada di luar <i>z</i>*, dan keputusan berbalik saat melewati <i>z</i> = ${f2(M.testZ)}.</p>
      <p>Hasil dengan nilai-p di bawah α disebut <b>signifikan secara statistik</b> pada taraf itu. Signifikan tidak sama dengan besar atau penting.</p>`,
    cam: { target: [ST.decide, 2.3, 0], az: -3, el: 3, dist: 27 }, lit: 'alpha', look: {}, scene: 'decide',
    fig: "Tolak, atau tidak",
  },
  {
    kicker: '6.7', title: "Kesalahan dan kuasa uji", sub: "Galat Tipe I, Tipe II, dan kuasa untuk mendeteksi",
    body: `
      <p class="lede">Sebuah uji dapat salah dengan dua cara. <b>Kuasa</b> uji adalah peluangnya menetapkan dengan benar bahwa ${H0} yang salah memang salah.</p>
      <table class="data">
        <tr><th></th><th>${H0} benar</th><th>${H0} salah</th></tr>
        <tr><td>tolak ${H0}</td><td><b>Galat Tipe I</b>, peluang α</td><td>benar: kuasa</td></tr>
        <tr><td>gagal menolak</td><td>benar</td><td><b>Galat Tipe II</b>, peluang β</td></tr>
      </table>
      <p>Dalam konteks: galat Tipe I berarti menyimpulkan bahwa lebih dari ${pc(T.p0, 0)} ponsel perlu diperbaiki padahal sebenarnya ${pc(T.p0, 0)}; produsen dituduh secara keliru. Galat Tipe II berarti melewatkan kelebihan yang nyata; para pemilik terus membayar perbaikan.</p>
      <p>Misalkan kenyataannya <i>p</i> = ${P.pa}. Pada α = ${T.alpha} uji menolak jika ${ph} &gt; ${f4(PWN.crit)}. Dengan <i>n</i> = ${P.n0}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{power} &= P(\hat p > ${f4(PWN.crit)} \mid p = ${f2(P.pa)}) \\ &= ${f3(PWN.power)} \\ \beta &= 1 - \text{power} = ${f3(PWN.beta)}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>n</i></th>${P.ns.map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th>kuasa</th>${PW.map(r => `<td>${f3(r.power)}</td>`).join('')}</tr>
      </table>
      <p><b>Kuasa meningkat</b> dengan sampel yang lebih besar (kurva menyempit, seperti pada gambar), α yang lebih besar (pada α = ${P.alpha2} dan <i>n</i> = ${P.n0}, ${f3(PW10.power)}), dan <i>p</i> sebenarnya yang lebih jauh dari ${p0}. Menurunkan α mengurangi galat Tipe I tetapi menaikkan β: keduanya saling tukar pada <i>n</i> tetap.</p>`,
    cam: { target: [ST.power, 2.4, 0], az: -3, el: 3, dist: 28 }, lit: 'power', look: {}, scene: 'power',
    fig: "α, β, dan kuasa uji",
  },
  {
    kicker: '6.8', title: "Interval untuk selisih", sub: "p̂<sub>1</sub> − p̂<sub>2</sub>, dari dua sampel independen",
    body: `
      <p class="lede">Untuk membandingkan dua proporsi, taksir selisihnya: (${ph}<sub>1</sub> − ${ph}<sub>2</sub>) ± <i>z</i>* × SE.</p>
      <p>Sampel acak independen berisi ${D.n1} remaja dan ${D.n2} orang dewasa: ${D.x1} remaja dan ${D.x2} orang dewasa mengatakan bahwa mereka terutama mendapat berita dari media sosial. ${ph}<sub>1</sub> = ${f2(BI.p1)}, ${ph}<sub>2</sub> = ${f2(BI.p2)}, selisihnya ${f2(BI.d)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{SE} &= \sqrt{\frac{\hat p_1(1-\hat p_1)}{n_1} + \frac{\hat p_2(1-\hat p_2)}{n_2}} \\ &= \sqrt{${(BI.p1 * (1 - BI.p1) / D.n1).toFixed(6)} + ${(BI.p2 * (1 - BI.p2) / D.n2).toFixed(6)}} \\ &= ${f4(BI.se)}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}(\hat p_1 - \hat p_2) &\pm z^*\,\text{SE} \\ &= ${f2(BI.d)} \pm ${zs}(${f4(BI.se)}) \\ &= ${f2(BI.d)} \pm ${f3(BI.me)} \\ &= (${f3(BI.lo)},\ ${f3(BI.hi)})\end{aligned}`)}</div>
      <p>Yang dijumlahkan adalah variansnya, bukan galat bakunya: selisih dua taksiran independen lebih bervariasi daripada masing-masing taksiran.</p>
      <table class="data">
        <tr><th>syarat</th><th>pemeriksaan</th></tr>
        <tr><td>Acak</td><td>dua sampel acak independen (atau dua kelompok dari eksperimen teracak)</td></tr>
        <tr><td>10%</td><td>tiap sampel ≤ 10% dari populasinya</td></tr>
        <tr><td>Cacah besar</td><td>${D.x1}, ${D.n1 - D.x1}, ${D.x2}, ${D.n2 - D.x2}: keempatnya ≥ 10</td></tr>
      </table>
      <p>Sebutkan mana yang kelompok 1. Urutan menentukan tandanya: orang dewasa dikurangi remaja akan menghasilkan ${ci(-BI.hi, -BI.lo)}.</p>`,
    cam: { target: [ST.diff - 1.8, 2.0, 0], az: -3, el: 3, dist: 34 }, lit: 'bigci', look: {}, scene: 'diff',
    fig: "Selisih, beserta margin kesalahan",
  },
  {
    kicker: '6.9', title: "Membenarkan klaim tentang selisih", sub: "apakah 0 nilai yang masuk akal untuk p<sub>1</sub> − p<sub>2</sub>?",
    body: `
      <p class="lede">Jika 0 berada di luar interval, data memberikan bukti yang meyakinkan bahwa kedua proporsi berbeda. Jika 0 berada di dalam, data tidak memberikannya.</p>
      <p><b>Dalam konteks:</b> “Kita yakin 95% bahwa interval dari ${f3(BI.lo)} sampai ${f3(BI.hi)} memuat selisih sebenarnya (remaja dikurangi orang dewasa) dalam proporsi yang terutama mendapat berita dari media sosial.”</p>
      <p>Setiap nilai berada di atas 0, sehingga ada bukti yang meyakinkan bahwa proporsi remaja yang melakukannya lebih besar daripada orang dewasa: selisihnya antara ${(100 * BI.lo).toFixed(1)} dan ${(100 * BI.hi).toFixed(1)} poin persentase.</p>
      <p><b>Studi yang lebih kecil.</b> ${ph} yang sama dari ${M.SMALL.n1} remaja dan ${M.SMALL.n2} orang dewasa menghasilkan ${ci(SM.lo, SM.hi)} (biru). 0 berada di dalam: selisih 0 masuk akal, sehingga data ini tidak memberikan bukti yang meyakinkan adanya perbedaan.</p>
      <p>Itu bukan bukti bahwa <i>tidak ada</i> perbedaan: interval itu juga memungkinkan selisih sebesar ${f2(SM.hi)}. Sampel yang lebih besar mempersempitnya.</p>
      <p>Interval yang seluruhnya negatif merupakan bukti bahwa <i>p</i><sub>1</sub> &lt; <i>p</i><sub>2</sub>. Interval yang memuat 0 memberi kesimpulan yang sama dengan uji dua sisi pada α = 1 − <i>C</i> yang gagal menolak.</p>`,
    cam: { target: [ST.diff + 1.2, 1.7, 0], az: -3, el: 3, dist: 25 }, lit: 'zero', look: {}, scene: 'diff',
    fig: "Apakah 0 ada dalam interval?",
  },
  {
    kicker: '6.10', title: "Menyusun uji dua sampel", sub: "H<sub>0</sub>: tidak ada perbedaan, dan proporsi gabungan",
    body: `
      <p class="lede">Uji <i>z</i> dua sampel menanyakan apakah selisih antara dua proporsi sampel lebih besar daripada yang diberikan oleh kebetulan.</p>
      <p>Dalam sebuah eksperimen, ${F.n1 + F.n2} sukarelawan ditugaskan secara acak: ${F.n1} mendapat pengingat lewat pesan teks, ${F.n2} tidak. ${F.x1} dari kelompok yang diingatkan menerima suntikan flu (${f2(M.fluP1)}) dan ${F.x2} dari kelompok lainnya (${f2(M.fluP2)}).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}H_0\!&: p_1 - p_2 = 0 \\ H_a\!&: p_1 - p_2 > 0\end{aligned}`)}</div>
      <p>dengan <i>p</i><sub>1</sub> dan <i>p</i><sub>2</sub> adalah proporsi sebenarnya yang akan menerima suntikan flu dengan dan tanpa pengingat.</p>
      <p><b>Penggabungan.</b> ${H0} menyatakan kedua proporsi sama, sehingga uji ini menaksir satu nilai bersama dari kedua kelompok sekaligus, yaitu proporsi <b>gabungan</b> (pooled). Pada gambar kedua kelompok menyatu dan suntikan tersebar merata di antara keduanya:</p>
      <div class="eq">${tex(String.raw`\hat p_c = \frac{X_1 + X_2}{n_1 + n_2} = \frac{${F.x1} + ${F.x2}}{${F.n1} + ${F.n2}} = ${f3(M.fluPc)}`)}</div>
      <table class="data">
        <tr><th>syarat</th><th>pemeriksaan</th></tr>
        <tr><td>Acak</td><td>penugasan acak ke dua perlakuan</td></tr>
        <tr><td>10%</td><td>tidak diperlukan: tidak ada penarikan sampel dari populasi</td></tr>
        <tr><td>Cacah besar</td><td>dengan ${ph}<sub>c</sub>: ${M.fluCounts.map(v => v.toFixed(1)).join(', ')}, semuanya ≥ 10</td></tr>
      </table>`,
    cam: { target: [ST.two, -0.5, 0], az: -3, el: 4, dist: 30 }, lit: 'groups', look: {}, scene: 'two',
    fig: "Di bawah hipotesis nol, satu proporsi gabungan",
  },
  {
    kicker: '6.11', title: "Melakukan uji dua sampel", sub: "z, nilai-p, dan kesimpulan dalam konteks",
    body: `      <p class="lede">Statistik uji mengukur selisih yang teramati dalam satuan galat baku, dengan galat baku dihitung dari ${ph}<sub>c</sub>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{SE} &= \sqrt{\hat p_c(1-\hat p_c)\Big(\frac{1}{n_1} + \frac{1}{n_2}\Big)} \\ &= \sqrt{(${f2(M.fluPc)})(${f2(1 - M.fluPc)})\Big(\frac{1}{${F.n1}} + \frac{1}{${F.n2}}\Big)} \\ &= ${f4(M.fluSE)}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}z &= \frac{(\hat p_1 - \hat p_2) - 0}{\text{SE}} \\ &= \frac{${f2(M.fluP1)} - ${f2(M.fluP2)}}{${f4(M.fluSE)}} = ${f2(M.fluZ)}\end{aligned}`)}</div>
      <p>nilai-p = P(<i>Z</i> ≥ ${f2(M.fluZ)}) = ${f4(M.fluPV)}, ekor merah pada gambar.</p>
      <p><b>Kesimpulan.</b> “Karena nilai-p sebesar ${f4(M.fluPV)} kurang dari α = ${F.alpha}, kita menolak ${H0}. Kita memiliki bukti yang meyakinkan bahwa pengingat melalui pesan teks meningkatkan proporsi orang seperti para sukarelawan ini yang menerima suntikan flu.”</p>
      <p>Penugasan acak memungkinkan kesimpulan tentang sebab-akibat. Para sukarelawan bukan sampel acak, jadi kesimpulan hanya berlaku untuk orang yang serupa dengan mereka.</p>
      <p>Gabungkan (pooling) untuk uji, karena ${H0} menyatakan <i>p</i><sub>1</sub> = <i>p</i><sub>2</sub>. Jangan digabung untuk interval, yang tidak membuat asumsi demikian.</p>`,
    cam: { target: [ST.two + 0.3, -1.0, 0], az: -3, el: 3, dist: 29 }, lit: 'tail2', look: {}, scene: 'two',
    fig: "Seberapa jauh 0.14 dari pusat?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const shownRods = s => M.rodsShown(M.clk(s, 'rods'));
const build = s => M.SAMPLES[M.buildAt(M.clk(s, 'build')).i];
export const PLATES = {
  rods: { text: `Setiap batang abu-abu adalah interval 95% dari satu sampel, ${ph} ± ${f2(M.ZS)}√(${ph}(1 − ${ph})/<i>n</i>), dengan ${ph} sebagai titiknya. Masing-masing melintasi garis di <i>p</i>.`,
    facts: s => { const m = shownRods(s); return [["sampel sejauh ini", `${m}`], ["memuat p", `${M.caught(m)}`], ['rate', pc(M.caught(m) / m)]]; } },
  misses: { text: `Interval yang meleset dari <i>p</i>: ${ph} mereka jatuh lebih dari ${f2(M.ZS)} galat baku dari <i>p</i>. Sekitar 5% interval 95% begitu, dan dari satu sampel saja kamu tidak bisa tahu apakah intervalmu salah satunya.`,
    facts: () => M.SAMPLES.map((s, i) => [s, i]).filter(([s]) => !s.hit).map(([s, i]) => [`sample ${i + 1}`, `${ci(s.lo, s.hi)}`]) },
  truth: { text: "Proporsi populasi, sebuah bilangan tetap. Interval berubah dari sampel ke sampel; p tidak.", facts: () => [['p', f2(S.p)], ["n per sampel", `${S.n}`]] },
  small: { text: `${ph} dari sampel berukuran ${W.ns[0]}, saat data masuk. Nilai yang mungkin adalah 0, 0.05, 0.10, …; dengan <i>np</i> = ${M.whyCounts[0][0]} histogram menjulur ke kanan.`,
    facts: s => [["sampel sejauh ini", `${M.whyDrawn(M.clk(s, 'why'))}`], ['np', `${M.whyCounts[0][0]}`], ['σ', f3(M.whySd[0])]] },
  big: { text: `${ph} dari sampel berukuran ${W.ns[1]}. Dengan <i>np</i> = ${M.whyCounts[1][0]} dan <i>n</i>(1 − <i>p</i>) = ${M.whyCounts[1][1]}, keduanya minimal 10, histogram berbentuk normal.`,
    facts: s => [["sampel sejauh ini", `${M.whyDrawn(M.clk(s, 'why'))}`], ["np, n(1 − p)", `${M.whyCounts[1][0]}, ${M.whyCounts[1][1]}`], ['σ', f3(M.whySd[1])]] },
  fit20: { text: `Kurva normal dengan rata-rata ${W.p} dan σ = ${f3(M.whySd[0])}. Kurva ini tidak cocok: ia memberi luas di bawah 0 dan tidak menangkap kemiringan.`, facts: () => [["luas di bawah 0", pc(M.whyBelow0[0])]] },
  fit200: { text: `Kurva normal dengan rata-rata ${W.p} dan σ = ${f3(M.whySd[1])}: model yang baik untuk ${ph} di sini.`, facts: () => [['P(p̂ ≥ 0.15)', f4(M.farP)]] },
  sdist: { text: `Tempat ${ph} jatuh, dari semua sampel berukuran ${S.n}: berpusat di <i>p</i>, simpangan baku √(<i>p</i>(1 − <i>p</i>)/<i>n</i>).`, facts: () => [['centre', f2(S.p)], ['σ', f4(M.simSd)]] },
  band: { text: `95% bagian tengah distribusi sampling, dalam jarak ${f2(M.ZS)}σ dari <i>p</i>. ${ph} yang jatuh di sini menghasilkan interval yang memuat <i>p</i>.`, facts: () => [['from', f3(S.p - M.ZS * M.simSd)], ['to', f3(S.p + M.ZS * M.simSd)]] },
  phat: { text: "Proporsi satu sampel acak, jatuh di suatu tempat dalam distribusi sampling.", facts: s => [['p̂', f3(build(s).ph)]] },
  interval: { text: `${ph} ± <i>z</i>*·SE untuk sampel saat ini. Merah jika meleset dari <i>p</i>.`, facts: s => { const b = build(s); return [['p̂', f3(b.ph)], ['interval', ci(b.lo, b.hi)], ["memuat p", b.hit ? 'yes' : 'no']]; } },
  mecurve: { text: "Margin kesalahan pada 95% untuk setiap n, dengan p* = ${Z.pstar}: nilai terbesarnya. Ia mengecil seperti 1/√n.", facts: s => { const n = M.sizeN(M.clk(s, 'size')); return [['n', `${Math.round(n)}`], ['ME', f3(M.meOf(n))]]; } },
  pilot: { text: `Dengan tebakan p* = ${Z.pilot}, p*(1 − p*) lebih kecil, sehingga sampel yang dibutuhkan lebih sedikit untuk margin yang sama.`, facts: () => [["n untuk ME " + Z.ME, `${M.N_PILOT}`]] },
  need: { text: `Margin target dan ukuran sampel yang memenuhinya: (z*/ME)² × p*(1 − p*), dibulatkan ke atas.`, facts: () => [['ME', `${Z.ME}`], ['n', `${M.N_NEED}`]] },
  now: { text: "Ukuran sampel bergerak di sepanjang kurva, dan margin kesalahan yang dihasilkannya.", facts: s => { const n = M.sizeN(M.clk(s, 'size')); return [['n', `${Math.round(n)}`], ['ME', f3(M.meOf(n))]]; } },
  levels: { text: `Sampel yang sama pada tiga tingkat kepercayaan: makin tinggi tingkatnya, makin lebar intervalnya.`, facts: () => M.WIDTH.levels.map(C => [`${C * 100}%`, ci(M.bikeP - M.meAt(C), M.bikeP + M.meAt(C))]) },
  bign: { text: `95% lagi, dengan ${big(NBIG)} orang dewasa, bukan ${Bk.n}: galat baku menjadi setengahnya, begitu juga margin.`, facts: () => [["galat baku", f3(ME4)]] },
  live: { text: "Tingkat kepercayaan bergerak dari ${pc(M.WIDTH.lo)} ke ${pc(M.WIDTH.hi)}, dan interval yang dihasilkannya.", facts: s => { const C = M.widthC(M.clk(s, 'width')); return [['C', pc(C)], ['z*', f3(M.zStar(C))], ['width', f3(2 * M.meAt(C))]]; } },
  nullcurve: { text: `Distribusi sampling ${ph} jika ${H0} benar: pusat ${T.p0}, simpangan baku √(${T.p0} × ${1 - T.p0}/${T.n}).`, facts: () => [['centre', `${T.p0}`], ['σ', f4(M.sd0)]] },
  sims: { text: `Sampel berukuran ${T.n} diambil dengan <i>p</i> = ${T.p0}: apa yang dihasilkan kebetulan semata. Yang merah mencapai ${f3(M.testP)} atau lebih.`,
    facts: s => { const m = M.nulShown(M.clk(s, 'nul')), k = M.NULL_SIMS.slice(0, m).filter(v => v >= M.testP - 1e-12).length; return [['samples', `${m}`], ["pada atau di atas 0.295", `${k}`], ['fraction', f3(k / m)]]; } },
  tail: { text: `Nilai-p: luas di titik atau melampaui ${f3(M.testP)} yang teramati, di bawah distribusi yang mengasumsikan ${H0}.`, facts: () => [['z', f2(M.testZ)], ['p-value', f4(M.testPV)]] },
  zcurve: { text: "Normal baku: distribusi statistik uji z ketika H₀ benar.", facts: () => [['mean', '0'], ['SD', '1']] },
  alpha: { text: "Daerah penolakan: z melampaui z*, luas α. Nilai z di sini berarti tolak H₀. α dipilih sebelum data.", facts: s => { const a = M.decideA(M.clk(s, 'decide')); return [['α', f3(a)], ['z*', f3(M.zCrit(a))], ['decision', M.testPV < a ? "tolak H₀" : "gagal menolak H₀"]]; } },
  zstat: { text: `Nilai z yang teramati, dan nilai-p-nya, luas di luarnya.`, facts: () => [['z', f2(M.testZ)], ['p-value', f4(M.testPV)]] },
  h0: { text: `Distribusi ${ph} jika ${H0} benar. Ia menyempit seiring n bertambah.`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['σ', f4(M.se1(T.p0, n))]]; } },
  ha: { text: `Distribusi ${ph} jika yang sebenarnya p = ${P.pa}.`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['σ', f4(M.se1(P.pa, n))]]; } },
  alphaR: { text: "Melampaui batas di bawah H₀: sampel yang akan menolak H₀ yang benar secara keliru. Luasnya α.", facts: s => [['cut-off', f4(M.powerOf(M.powerN(M.clk(s, 'power'))).crit)], ['α', `${T.alpha}`]] },
  beta: { text: `Kurang dari batas di bawah p = ${P.pa}: sampel yang akan mempertahankan H₀ secara keliru. Luasnya β.`, facts: s => [['β', f3(M.powerOf(M.powerN(M.clk(s, 'power'))).beta)]] },
  power: { text: `Melampaui batas di bawah p = ${P.pa}: sampel yang menolak H₀ dengan tepat. Luasnya adalah daya uji, 1 − β.`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['power', f3(M.powerOf(n).power)]]; } },
  props: { text: "Dua proporsi sampel, dan selisihnya (merah).", facts: () => [['teens', f2(BI.p1)], ['adults', f2(BI.p2)], ['difference', f2(BI.d)]] },
  bigci: { text: `(${ph}₁ − ${ph}₂) ± ${f2(M.ZS)} SE, dengan galat baku kedua sampel digabungkan. 0 berada di luarnya.`, facts: () => [['SE', f4(BI.se)], ['interval', ci(BI.lo, BI.hi)]] },
  smallci: { text: "Proporsi yang sama dari sampel berukuran 100: galat baku lebih besar, interval lebih lebar, dan 0 berada di dalamnya.", facts: () => [['SE', f4(SM.se)], ['interval', ci(SM.lo, SM.hi)]] },
  zero: { text: "Selisih 0: kedua proporsi populasi sama. Di dalam interval, itu masuk akal; di luar, tidak.", facts: () => [["interval merah", BI.lo > 0 ? "0 di luar" : "0 di dalam"], ["interval biru", SM.lo > 0 ? "0 di luar" : "0 di dalam"]] },
  groups: { text: `Setiap bola adalah satu sukarelawan; yang gelap menerima suntikan flu. Di bawah ${H0} kedua kelompok memiliki satu proporsi yang sama, jadi digabungkan: ${F.x1 + F.x2} dari ${F.n1 + F.n2}.`, facts: () => [['reminder', f3(M.fluP1)], ["tanpa pengingat", f3(M.fluP2)], ["p̂c gabungan", f3(M.fluPc)]] },
  nul2: { text: `Distribusi ${ph}₁ − ${ph}₂ jika ${H0} benar: pusat 0, galat baku dari ${ph}c.`, facts: () => [['SE', f4(M.fluSE)]] },
  tail2: { text: `Nilai-p: luas di luar selisih yang teramati ${f2(M.fluD)}.`, facts: () => [['z', f2(M.fluZ)], ['p-value', f4(M.fluPV)]] },
};
