// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${+(100 * x).toFixed(1)}%`;
const D = M.DRAW, S = M.SIM, A = M.APPLE, P = M.PROP, PD = M.PD, X = M.XB, MD = M.MD;
const xbar = "<i>x̄</i>", phat = "<i>p̂</i>";
const lastSum = M.CLT_SUM[2], firstSum = M.CLT_SUM[0];

export const PAGES = [
  {
    kicker: "Bab 5", title: "Distribusi sampling", sub: "bagaimana suatu statistik bervariasi",
    body: `      <p class="lede">Statistik yang dihitung dari sampel acak berubah dari satu sampel ke sampel lain. <b>Distribusi sampling</b>-nya menunjukkan seberapa besar perubahannya dan bagaimana polanya.</p>
      <p>Papan teratas adalah populasi: banyaknya buku yang dibaca setiap siswa di sebuah sekolah besar selama liburan musim panas lalu. Distribusinya menjulur ke kanan, dengan rata-rata μ = ${M.MU.toFixed(2)} buku dan simpangan baku σ = ${M.SIGMA.toFixed(2)} buku.</p>
      <p>Sepuluh siswa dipilih secara acak setiap kali (merah). Rata-ratanya, ${xbar}, adalah titik tempat kerucut menyeimbangkannya, lalu nilainya jatuh ke plot titik di bawah. Setelah ${D.k} sampel, rata-rata sampel itu berpusat di ${M.DRAW_SUM.mean.toFixed(2)}, dekat dengan μ, dan memiliki simpangan baku hanya ${M.DRAW_SUM.sd.toFixed(2)}. Tumpukannya jauh lebih simetris daripada populasi.</p>
      <p>Bab ini membahas tumpukan itu: mengapa sampel berbeda-beda, apa yang dikatakan model normal tentang sampel-sampel itu, serta pusat, sebaran, dan bentuk distribusi sampling dari ${phat} dan ${xbar}, baik sendiri maupun sebagai selisih. Semuanya menjadi dasar bagi setiap selang kepercayaan dan uji pada unit-unit berikutnya.</p>`,
    cam: { target: [ST.draw, -1.5, 0], az: 6, el: 6, dist: 38 }, lit: 'xbars', look: {}, scene: 'draw',
    fig: "Sampel demi sampel",
  },
  {
    kicker: '5.1', title: "Mengapa sampelku tidak sama dengan sampelmu?", sub: "variabilitas sampling",
    body: `      <p class="lede">Sampel acak yang berbeda dari populasi yang sama menghasilkan nilai statistik yang berbeda. Ini disebut <b>variabilitas sampling</b>, dan ini bukan suatu kesalahan.</p>
      <p>${M.FIRST} sampel pertama yang masing-masing berisi ${D.n} siswa dari pembuka, beserta rata-ratanya:</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\sum x_i}{n}`)}</div>
      <table class="data">
        <tr><th>sampel</th><th>buku yang dibaca</th><th>${xbar}</th></tr>
        ${M.FIRST_S.map((r, i) => `<tr><td>${i + 1}</td><td>${r.s.join(', ')}</td><td>${r.m.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>Tidak ada sampel yang tepat sama dengan rata-rata populasi, μ = ${M.MU.toFixed(2)}; masing-masing meleset hanya karena kebetulan. Siswa mana yang terpilih bersifat acak, sehingga statistiknya juga acak.</p>
      <p>Variasi ini memiliki pola. Pada banyak sampel, nilai ${xbar} mengelompok di sekitar μ, dan sampel yang lebih besar mengelompok lebih rapat. Dengan mengetahui pola itu, kita dapat menyatakan seberapa jauh hasil sampel kemungkinan menyimpang dari nilai sebenarnya, sehingga kita tahu apakah suatu hasil mengejutkan.</p>
      <p>Pemilihan acak yang membuat pola ini dapat diprediksi. Sampel kemudahan, seperti siswa dalam satu kelas, bisa meleset ke arah yang sama setiap kali, dan tidak ada rumus yang dapat menyatakan seberapa besar melesetnya.</p>`,
    cam: { target: [ST.draw, -1.3, 0], az: 3, el: 5, dist: 36 }, lit: 'tray', look: {}, scene: 'draw',
    fig: "Sepuluh siswa sekali ambil",
  },
  {
    kicker: '5.1', title: "Apakah hanya kebetulan?", sub: "menaksir peluang dengan simulasi",
    body: `      <p class="lede"><b>Simulasi</b> meniru suatu proses acak berkali-kali. Pecahan pengulangan yang menghasilkan suatu kejadian menaksir peluang kejadian itu.</p>
      <p>Dewan kota menyatakan bahwa separuh pemilihnya, <i>p</i> = ${S.p}, mendukung taman baru. Dalam sampel acak ${S.n} pemilih, ${S.obs} menjawab ya: ${phat} = ${M.SIM_OBS.toFixed(3)}. Apakah hasil itu lebih dari yang mudah dihasilkan oleh kebetulan, jika klaim itu benar?</p>
      <p><b>Modelnya.</b> Setiap pemilih menjawab ya dengan peluang ${S.p} (lemparan koin, atau angka acak: 0–4 ya, 5–9 tidak). Satu percobaan terdiri dari ${S.n} pemilih; catat ${phat}. Ulangi sebanyak ${S.k} kali. Gambar menjalankannya: bola merah berarti ya.</p>
      <p><b>Hasilnya.</b> ${M.SIM_TAIL} dari ${S.k} sampel simulasi menghasilkan ${phat} ≥ ${M.SIM_OBS.toFixed(3)}, sehingga peluang taksirannya adalah ${M.SIM_TAIL}/${S.k} = ${M.SIM_EST.toFixed(2)}. (Nilai binomial eksaknya adalah ${M.SIM_EXACT.toFixed(3)}.)</p>
      <p><b>Kesimpulannya.</b> Jika separuh pemilih mendukung taman itu, hasil setinggi ini setidaknya hanya terjadi sekitar ${Math.round(100 * M.SIM_EST)}% dari waktu. Itu tidak biasa, sehingga sampel memberikan sedikit bukti bahwa lebih dari separuh pemilih mendukungnya. Ini tidak membuktikan klaim itu salah: hasil yang tidak mungkin tetap bisa terjadi.</p>
      <p>Simulasi kedua dari ${S.k} akan memberi hasil yang sedikit berbeda. Semakin banyak pengulangan, semakin baik taksiran peluangnya.</p>`,
    cam: { target: [ST.sim, -1.5, 0], az: -4, el: 4, dist: 37 }, lit: 'simTail', look: {}, scene: 'sim',
    fig: "Jika klaim itu benar",
  },
  {
    kicker: '5.2', title: "Distribusi normal, ditinjau kembali", sub: "luas dan batas nilai",
    body: `      <p class="lede">Pada distribusi normal, peluang adalah luas di bawah kurva. Standarkan, lalu cari luasnya.</p>
      <p>Berat apel dari sebuah kebun kira-kira berdistribusi normal, dengan μ = ${A.mu} g dan σ = ${A.sigma} g. <b>Skor z</b> menyatakan berapa simpangan baku suatu nilai dari rata-rata:</p>
      <div class="eq">${tex(String.raw`z = \frac{x - \mu}{\sigma}`)}</div>
      <p><b>Suatu luas.</b> Berapa proporsi apel yang beratnya antara ${A.a} g dan ${A.b} g?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z_1 &= \frac{${A.a} - ${A.mu}}{${A.sigma}} = ${f(M.Z_A)} \\ z_2 &= \frac{${A.b} - ${A.mu}}{${A.sigma}} = ${f(M.Z_B)} \\ P(${A.a} < X < ${A.b}) &= P(${f(M.Z_A)} < Z < ${f(M.Z_B)}) \\ &= ${M.P_AB.toFixed(3)} \end{aligned}`)}</div>
      <p>Sekitar ${pct(M.P_AB)} dari apel (merah). Di atas ${A.b} g terdapat ${M.P_OVER_B.toFixed(3)} dari seluruh apel.</p>
      <p><b>Suatu batas.</b> Seberat apa sebuah apel agar termasuk 10% terberat? Nilai z dengan luas 0.90 di bawahnya adalah ${f(M.Z_TOP)}, sehingga <i>x</i> = ${A.mu} + ${f(M.Z_TOP)} × ${A.sigma} = ${M.CUT.toFixed(1)} g (biru).</p>
      <p>Pada ujian, tunjukkan pengerjaannya: sebutkan distribusi dan parameternya, batas dan luas yang dicari, atau gambar sketsa berlabel. Sintaks kalkulator saja, seperti normalcdf(…), tidak mendapat nilai.</p>`,
    cam: { target: [ST.normal, -0.3, 0], az: -3, el: 3, dist: 31 }, lit: 'area', look: { calc: 1 }, scene: 'normal',
    fig: "Peluang sebagai luas",
  },
  {
    kicker: '5.2', title: "Parameter dan statistik", sub: "bilangan tetap dan bilangan acak",
    body: `      <p class="lede"><b>Parameter</b> menggambarkan populasi; <b>statistik</b> menggambarkan sampel. Statistik digunakan untuk menaksir parameter.</p>
      <table class="data">
        <tr><th></th><th>parameter</th><th>statistik</th></tr>
        <tr><td>rata-rata</td><td>μ</td><td>${xbar}</td></tr>
        <tr><td>simpangan baku</td><td>σ</td><td><i>s</i></td></tr>
        <tr><td>proporsi</td><td><i>p</i></td><td>${phat}</td></tr>
      </table>
      <p>Rata-rata berat semua apel di kebun, μ = ${A.mu} g (biru), adalah parameter: satu angka tetap yang biasanya tidak diketahui. Sampel acak berisi ${M.APS.n} apel menghasilkan ${xbar} = ${M.APS_M[0].toFixed(1)} g dan <i>s</i> = ${M.APS_S[0].toFixed(1)} g: keduanya statistik. Sampel berikutnya menghasilkan ${xbar} = ${M.APS_M[1].toFixed(1)} g.</p>
      <p>Karena sampelnya acak, statistik adalah variabel acak. Distribusi peluangnya, yaitu nilai-nilai yang diambilnya dari semua sampel yang mungkin dengan ukuran sama, adalah <b>distribusi sampling</b>-nya.</p>
      <p>Cara membedakannya: tanyakan apakah angka itu berasal dari seluruh populasi (parameter) atau dari data yang ada (statistik). Parameter memakai huruf Yunani, atau <i>p</i>; statistik memakai huruf Latin, atau topi.</p>`,
    cam: { target: [ST.normal, -0.6, 0], az: 3, el: 3, dist: 31 }, lit: 'xbarMark', look: { sample: 1 }, scene: 'normal',
    fig: "μ tetap, x̄ berubah",
  },
  {
    kicker: '5.3', title: "Teorema limit pusat", sub: "rata-rata menjadi normal",
    body: `      <p class="lede"><b>Teorema limit pusat</b> (CLT): jika <i>n</i> cukup besar, distribusi sampling dari ${xbar} kira-kira normal, apa pun bentuk populasinya.</p>
      <p>Gambar mengambil ${M.CLT.k} sampel acak untuk setiap ukuran dari populasi menjulur pada pembuka, lalu memplot rata-ratanya:</p>
      <table class="data">
        <tr><th><i>n</i></th><th>rata-rata dari ${xbar}</th><th>SB dari ${xbar}</th><th>σ/√<i>n</i></th></tr>
        ${M.CLT_SUM.map(c => `<tr><td>${c.n}</td><td>${c.mean.toFixed(2)}</td><td>${c.sd.toFixed(2)}</td><td>${c.se.toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>Tiga hal berlaku sekaligus. Pusatnya tetap di μ = ${M.MU.toFixed(2)}. Sebarannya mengecil seperti σ/√<i>n</i>. Dan bentuknya berubah: pada <i>n</i> = ${firstSum.n} rata-ratanya masih menjulur ke kanan, pada <i>n</i> = ${lastSum.n} kurva normal merah cocok dengan rata-rata itu dengan rapat.</p>
      <div class="eq">${tex(String.raw`\mu_{\bar{x}} = \mu \qquad \sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}}`)}</div>
      <p>Seberapa besar yang cukup besar bergantung pada populasi: semakin menjulur populasinya, semakin besar <i>n</i> yang diperlukan. Aturan praktis AP adalah <i>n</i> ≥ 30.</p>
      <p>Kesalahan umum: CLT membahas distribusi ${xbar}, bukan distribusi data. Sampel besar dari populasi yang menjulur juga tampak menjulur; yang menumpuk dalam bentuk normal adalah rata-rata dari banyak sampel seperti itu.</p>`,
    cam: { target: [ST.clt, 0.4, 0], az: -3, el: 3, dist: 41 }, lit: 'n30', look: {}, scene: 'clt',
    fig: "Dari miring menjadi normal",
  },
  {
    kicker: '5.4', title: "Penaksir titik bias dan tak bias", sub: "ketepatan arah dan presisi",
    body: `      <p class="lede">Statistik yang digunakan untuk menaksir parameter adalah <b>penaksir titik</b>. Penaksir itu <b>tak bias</b> jika rata-rata distribusi samplingnya sama dengan parameter.</p>
      <p>Setiap sasaran adalah satu penaksir. Titik tengah biru adalah parameter; setiap anak panah adalah taksiran dari satu sampel acak.</p>
      <p><b>Bias</b> berkaitan dengan pusat. Dua penaksir teratas berpusat di titik tengah: tak bias. Dua penaksir terbawah mendarat di satu sisi, sampel demi sampel: bias.</p>
      <p><b>Variabilitas</b> berkaitan dengan sebaran: seberapa jauh taksiran tersebar dari sampel ke sampel. Dua penaksir di kiri bervariasi sedikit, dua di kanan bervariasi banyak. Penaksir terbaik (merah) memiliki bias rendah dan variabilitas rendah.</p>
      <p>${xbar} adalah penaksir tak bias untuk μ dan ${phat} untuk <i>p</i>: pada 5.3, ${xbar} berpusat di μ untuk setiap <i>n</i>. Maksimum sampel bias untuk maksimum populasi: nilainya tidak pernah lebih besar, dan biasanya lebih kecil.</p>
      <p><b>Sampel yang lebih besar mengurangi variabilitas, bukan bias.</b> Dari 5.3, SB dari ${xbar} turun dari ${M.N_SMALL.sd.toFixed(2)} pada <i>n</i> = ${M.N_SMALL.n} menjadi ${M.N_LARGE.sd.toFixed(2)} pada <i>n</i> = ${M.N_LARGE.n}. Namun metode yang bias, seperti survei dengan respons sukarela, tetap bias berapa pun jumlah yang menjawabnya: ia hanya meleset dengan lebih tepat.</p>`,
    cam: { target: [ST.targets, -0.2, 0], az: 0, el: 3, dist: 30 }, lit: 'tA', look: {}, scene: 'targets',
    fig: "Arah dan sebaran",
  },
  {
    kicker: '5.5', title: "Distribusi sampling p̂", sub: "pusat p, sebaran √(p(1 − p)/n)",
    body: `      <p class="lede">Proporsi sampel ${phat} memiliki distribusi sampling dengan rata-rata <i>p</i> dan simpangan baku yang mengecil seiring bertambahnya <i>n</i>.</p>
      <p>Di sebuah distrik sekolah dengan ${P.N.toLocaleString('en-US')} siswa, ${P.p * 100}% berjalan kaki ke sekolah (manik merah). Gambar mengambil sampel acak berisi ${P.n} siswa dan menjatuhkan ${phat} setiap sampel ke plot titik.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mu_{\hat{p}} &= p = ${P.p} \\ \sigma_{\hat{p}} &= \sqrt{\frac{p(1-p)}{n}} \\ &= \sqrt{\frac{${P.p}(${f(1 - P.p)})}{${P.n}}} = ${M.PROP_SD.toFixed(4)} \end{aligned}`)}</div>
      <table class="data">
        <tr><th></th><th>rata-rata ${phat}</th><th>SB ${phat}</th></tr>
        <tr><td>${P.k} sampel simulasi</td><td>${M.PROP_SUM.mean.toFixed(3)}</td><td>${M.PROP_SUM.sd.toFixed(4)}</td></tr>
        <tr><td>rumusnya</td><td>${P.p}</td><td>${M.PROP_SD.toFixed(4)}</td></tr>
      </table>
      <p><b>Menafsirkan SB.</b> Pada sampel acak berisi ${P.n} siswa dari distrik ini, proporsi sampel yang berjalan kaki biasanya menyimpang sekitar ${M.PROP_SD.toFixed(3)} dari proporsi sebenarnya, ${P.p}.</p>
      <p>Karena <i>n</i> berada di bawah akar kuadrat, ukuran sampel empat kali lipat membuat SB menjadi setengahnya: sampel berukuran ${4 * P.n} akan menghasilkan ${(M.PROP_SD / 2).toFixed(4)}.</p>`,
    cam: { target: [ST.prop, -0.5, 0], az: 3, el: 4, dist: 35 }, lit: 'phats', look: {}, scene: 'prop',
    fig: "Cidukan demi cidukan",
  },
  {
    kicker: '5.5', title: "Kapan p̂ mendekati normal", sub: "syarat 10% dan syarat hitungan besar",
    body: `      <p class="lede">Dua kondisi memungkinkan kita memakai rumus dan model normal untuk ${phat}. Periksa keduanya, sesuai konteks, sebelum menghitung apa pun.</p>
      <p><b>Kondisi 10%.</b> Pada pengambilan tanpa pengembalian, pengambilan hampir saling bebas jika <i>n</i> ≤ 10% dari populasi. Di sini ${P.n} ≤ 0.10(${P.N.toLocaleString('en-US')}) = ${0.1 * P.N}, sehingga σ<sub>${phat}</sub> = ${M.PROP_SD.toFixed(4)} dapat dipakai.</p>
      <p><b>Kondisi cacah besar.</b> Distribusi sampling mendekati normal jika <i>np</i> ≥ 10 dan <i>n</i>(1 − <i>p</i>) ≥ 10. Di sini ${P.n}(${P.p}) = ${M.PROP_NP} dan ${P.n}(${f(1 - P.p)}) = ${M.PROP_NQ}: keduanya paling sedikit 10. Dengan cacah yang lebih kecil, distribusinya menjulur, menjauh dari ujung yang lebih dekat, 0 atau 1.</p>
      <p><b>Suatu peluang.</b> Seberapa besar peluang sampel berukuran ${P.n} memiliki paling sedikit ${P.cut * 100}% pejalan kaki?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{${P.cut} - ${P.p}}{${M.PROP_SD.toFixed(4)}} = ${f(M.PROP_Z)} \\ P(\hat{p} \ge ${P.cut}) &= P(Z \ge ${f(M.PROP_Z)}) = ${M.PROP_TAIL.toFixed(3)} \end{aligned}`)}</div>
      <p>Ekor yang diarsir. Dari ${P.k} sampel simulasi, ${Math.round(M.PROP_SIMTAIL * P.k)} memiliki ${phat} ≥ ${P.cut}: ${M.PROP_SIMTAIL.toFixed(2)}, dekat dengan model.</p>
      <p>Dalam kondisi ini gunakan <i>p</i>, parameternya, bukan ${phat}: distribusi sampling bergantung pada proporsi yang sebenarnya.</p>`,
    cam: { target: [ST.prop, -0.8, 0], az: -3, el: 3, dist: 35 }, lit: 'phatCurve', look: { curve: 1 }, scene: 'prop',
    fig: "Model normal untuk p̂",
  },
  {
    kicker: '5.6', title: "Selisih proporsi sampel", sub: "membandingkan dua kelompok berdasarkan proporsi",
    body: `      <p class="lede">Untuk dua sampel acak yang saling bebas, selisih ${phat}<sub>1</sub> − ${phat}<sub>2</sub> memiliki distribusi sampling tersendiri, berpusat pada <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub>.</p>
      <p>Distrik 1 adalah distrik dengan 5.5: ${P.p * 100}% berjalan kaki; sampel berukuran ${PD.n1}. Di distrik 2, ${PD.p2 * 100}% berjalan kaki; sampel berukuran ${PD.n2}. Setiap pasang sampel menghasilkan satu selisih (batang merah), yang jatuh ke dotplot.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{\hat{p}_1 - \hat{p}_2} &= p_1 - p_2 = ${f(M.PD_MU)} \\ \sigma_{\hat{p}_1 - \hat{p}_2} &= \sqrt{\frac{p_1(1-p_1)}{n_1} + \frac{p_2(1-p_2)}{n_2}} \\ &= \sqrt{\frac{${PD.p1}(${f(1 - PD.p1)})}{${PD.n1}} + \frac{${PD.p2}(${f(1 - PD.p2)})}{${PD.n2}}} = ${M.PD_SD.toFixed(4)}\end{aligned}`)}</div>
      <p>Variansnya dijumlahkan, bahkan untuk selisih: dua sumber kebetulan yang saling bebas membuat selisih lebih bervariasi daripada salah satunya saja. Simpangan baku tidak dijumlahkan; variansnya yang dijumlahkan.</p>
      <p><b>Kondisi.</b> Sampel acak yang saling bebas; masing-masing kurang dari 10% populasinya; dan keempat cacah paling sedikit 10: ${M.PD_COUNTS.map(c => +c.toFixed(1)).join(', ')}. Maka distribusi sampling mendekati normal.</p>
      <p><b>Suatu peluang.</b> Seberapa sering sampel distrik 2 menunjukkan proporsi yang lebih tinggi?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{0 - ${f(M.PD_MU)}}{${M.PD_SD.toFixed(4)}} = ${f(M.PD_Z)} \\ P(\hat{p}_1 - \hat{p}_2 < 0) &= P(Z < ${f(M.PD_Z)}) = ${M.PD_LESS0.toFixed(3)} \end{aligned}`)}</div>
      <p>Sekitar ${Math.round(100 * M.PD_LESS0)}% dari waktu, meskipun distrik 1 sebenarnya memiliki lebih banyak pejalan kaki. Pada gambar, ${Math.round(M.PD_SIMLESS * PD.k)} dari ${PD.k} selisih berada di bawah 0.</p>`,
    cam: { target: [ST.pdiff, -0.9, 0], az: 3, el: 4, dist: 35 }, lit: 'diffs', look: {}, scene: 'pdiff',
    fig: "Dua sampel, satu selisih",
  },
  {
    kicker: '5.7', title: "Distribusi sampling x̄", sub: "pusat μ, sebaran σ/√n",
    body: `      <p class="lede">Rata-rata sampel ${xbar} memiliki distribusi sampling dengan rata-rata μ dan simpangan baku σ/√<i>n</i>.</p>
      <div class="eq">${tex(String.raw`\mu_{\bar{x}} = \mu \qquad \sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}} = \frac{${X.sigma}}{\sqrt{${X.n}}} = ${M.XB_SE}\ \text{g}`)}</div>
      <p>Untuk apel kebun, N(${X.mu}, ${X.sigma}), rata-rata berat sampel acak berukuran ${X.n} memiliki simpangan baku ${M.XB_SE} g: kurva merah, sepertiga selebar populasinya.</p>
      <p><b>Bentuk.</b> Jika populasi normal, ${xbar} normal untuk sembarang <i>n</i>. Jika tidak, TLP membuat ${xbar} mendekati normal bila <i>n</i> ≥ 30. Dengan sampel kecil dari populasi yang menjulur atau tidak diketahui, keduanya tidak berlaku, dan perhitungan normal tidak dapat dibenarkan. Rumus SD juga memerlukan kondisi 10%.</p>
      <p><b>Suatu peluang.</b> Satu apel di atas ${X.cut} g memiliki <i>z</i> = (${X.cut} − ${X.mu})/${X.sigma} = ${f(M.XB_Z1)}. Rata-rata ${X.n} apel di atas ${X.cut} g memiliki <i>z</i> = (${X.cut} − ${X.mu})/${M.XB_SE} = ${f(M.XB_Z)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} P(X > ${X.cut}) &= P(Z > ${f(M.XB_Z1)}) = ${M.XB_P1.toFixed(3)} \\ P(\bar{x} > ${X.cut}) &= P(Z > ${f(M.XB_Z)}) = ${M.XB_P.toFixed(3)} \end{aligned}`)}</div>
      <p>Apel yang berat itu umum; rata-rata berat dari ${X.n} apel tidak, karena apel ringan dan berat dalam sampel saling mengimbangi. Kesalahan yang paling sering terjadi adalah membagi dengan σ padahal pertanyaannya tentang ${xbar}.</p>`,
    cam: { target: [ST.xbar, -0.4, 0], az: -3, el: 3, dist: 31 }, lit: 'xbarX', look: {}, scene: 'xbar',
    fig: "Menyempit sebesar √n",
  },
  {
    kicker: '5.8', title: "Selisih rata-rata sampel", sub: "membandingkan dua kelompok berdasarkan rata-rata",
    body: `      <p class="lede">Untuk sampel acak yang saling bebas dari dua populasi, ${xbar}<sub>1</sub> − ${xbar}<sub>2</sub> memiliki rata-rata μ<sub>1</sub> − μ<sub>2</sub>, dan variansnya adalah jumlah kedua varians.</p>
      <p>Apel varietas A berbobot N(${MD.A.mu}, ${MD.A.sigma}) gram dan varietas B N(${MD.B.mu}, ${MD.B.sigma}). Ambil ${MD.A.n} apel A dan ${MD.B.n} apel B secara acak, lalu bandingkan rata-ratanya (batang merah pada papan atas).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{\bar{x}_1 - \bar{x}_2} &= \mu_1 - \mu_2 = ${MD.A.mu} - ${MD.B.mu} = ${M.MD_MU}\ \text{g} \\ \sigma_{\bar{x}_1 - \bar{x}_2} &= \sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}} \\ &= \sqrt{\frac{${MD.A.sigma}^2}{${MD.A.n}} + \frac{${MD.B.sigma}^2}{${MD.B.n}}} = ${M.MD_SD.toFixed(2)}\ \text{g}\end{aligned}`)}</div>
      <p><b>Bentuk.</b> Kedua populasi normal, jadi selisihnya normal. Jika tidak, tiap sampel perlu <i>n</i> ≥ 30 untuk TLP. Tiap sampel juga harus kurang dari 10% populasinya, dan sampel-sampelnya saling bebas.</p>
      <p><b>Suatu peluang.</b> Seberapa besar peluang sampel B memiliki rata-rata yang lebih berat?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{0 - ${M.MD_MU}}{${M.MD_SD.toFixed(2)}} = ${f(M.MD_Z)} \\ P(\bar{x}_A - \bar{x}_B < 0) &= P(Z < ${f(M.MD_Z)}) = ${M.MD_LESS0.toFixed(3)} \end{aligned}`)}</div>
      <p>Jarang: dengan ukuran sampel ini, varietas yang lebih berat hampir selalu menunjukkan rata-rata yang lebih berat. Sampel yang lebih kecil akan membuat kurva merah lebih lebar dan daerah arsiran lebih besar.</p>`,
    cam: { target: [ST.mdiff, -0.4, 0], az: 3, el: 3, dist: 33 }, lit: 'mdiff', look: {}, scene: 'mdiff',
    fig: "Dua rata-rata, satu selisih",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const drawNow = s => M.drawAt(M.clk(s, 'draw'));
const landedSd = (vals, k) => k > 1 ? Math.sqrt(vals.slice(0, k).reduce((a, v, _, arr) => a + (v - arr.reduce((p, q) => p + q, 0) / k) ** 2, 0) / (k - 1)) : 0;
const avg = (vals, k) => k ? vals.slice(0, k).reduce((a, b) => a + b, 0) / k : 0;
export const PLATES = {
  pop: { text: `Setiap siswa di sekolah, menurut banyaknya buku yang mereka baca musim panas lalu. Kebanyakan membaca sedikit; sebagian kecil membaca banyak: menjulur ke kanan. Rata-ratanya, μ (biru), tertarik ke kanan puncak oleh ekor yang panjang.`,
    facts: () => [['μ', `${M.MU.toFixed(2)} books`], ['σ', `${M.SIGMA.toFixed(2)} books`], ["belum ada yang dibaca", `${M.POP.pct[0]}%`]] },
  tray: { text: `${D.n} siswa dipilih secara acak, setiap bola berada pada banyaknya buku yang dibaca siswa itu. Kerucut adalah rata-rata sampel, x̄: titik sampel akan seimbang.`,
    facts: s => { const { i } = drawNow(s); return i < D.k ? [['sample', `${i + 1} of ${D.k}`], ['values', D.samples[i].join(', ')], ['x̄', M.DRAW_M[i].toFixed(1)]] : [['samples', `semua ${D.k} terambil`]]; } },
  xbars: { text: `Satu titik per sampel: rata-ratanya. Titik-titik berpusat pada μ (biru) dan tersebar jauh lebih sempit daripada populasi: inilah distribusi sampling x̄, dibangun satu sampel demi satu.`,
    facts: s => { const { i } = drawNow(s); return [["rata-rata sejauh ini", `${i}`], ["rata-ratanya", i ? avg(M.DRAW_M, i).toFixed(2) : '–'], ["simpangan bakunya", i > 1 ? landedSd(M.DRAW_M, i).toFixed(2) : '–'], ['σ/√n', M.DRAW_SE.toFixed(2)]]; } },
  flips: { text: `Satu sampel simulasi berisi ${S.n} pemilih, dibuat dengan klaim yang sudah dimasukkan: setiap pemilih menjawab ya (merah) dengan peluang ${S.p}.`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')); return i < S.k ? [['trial', `${i + 1}`], ['yes', `${M.SIM_X[i]} of ${S.n}`], ['p̂', M.SIM_PH[i].toFixed(3)]] : [['trials', `${S.k}`]]; } },
  simDots: { text: `p̂ dari setiap sampel simulasi. Inilah yang dihasilkan oleh kebetulan semata ketika p = ${S.p}: titik-titik berpusat di dekat ${S.p}.`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')); return [["percobaan sejauh ini", `${i}`], ["rata-rata p̂", i ? avg(M.SIM_PH, i).toFixed(3) : '–']]; } },
  simTail: { text: `Sampel simulasi yang sama ekstremnya dengan sampel nyata atau lebih (p̂ ≥ ${M.SIM_OBS.toFixed(3)}). Bagiannya memperkirakan peluang hasil seperti itu jika klaimnya benar.`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')), t = M.SIM_X.slice(0, i).filter(x => x >= S.obs).length; return [["pada atau melebihi", `${t} of ${i}`], ['estimate', i ? (t / i).toFixed(3) : '–'], ["eksak (binomial)", M.SIM_EXACT.toFixed(3)]]; } },
  apples: { text: `Berat apel yang dipilih secara acak: mendekati normal. Luas total di bawah kurva adalah 1.`, facts: () => [['μ', `${A.mu} g`], ['σ', `${A.sigma} g`]] },
  area: { text: `Apel dengan berat antara ${A.a} g dan ${A.b} g. Bagiannya adalah luas ini: standarkan kedua ujung lalu cari luas di antaranya.`, facts: () => [['z', `${f(M.Z_A)} to ${f(M.Z_B)}`], ['area', M.P_AB.toFixed(3)]] },
  cut: { text: `10% apel terberat berada di luar garis ini. Kerjakan mundur: luas 0.90 di bawahnya memberikan z, lalu x = μ + zσ.`, facts: () => [['z', f(M.Z_TOP)], ['cut-off', `${M.CUT.toFixed(1)} g`]] },
  sampleN: { text: `${M.APS.n} apel dipilih secara acak, setiap bola berada pada beratnya. Sampel baru setiap beberapa detik.`,
    facts: s => { const { i } = M.apsAt(M.clk(s, 'normal')); return [["berat (g)", M.APS.samples[i].map(x => x.toFixed(1)).join(', ')]]; } },
  xbarMark: { text: `Rata-rata sampel: sebuah statistik. Nilainya berubah pada setiap sampel, dan menaksir μ.`,
    facts: s => { const { i } = M.apsAt(M.clk(s, 'normal')); return [['x̄', `${M.APS_M[i].toFixed(1)} g`], ['s', `${M.APS_S[i].toFixed(1)} g`], ["x̄ − μ", `${f(M.APS_M[i] - A.mu, 1)} g`]]; } },
  muMark: { text: `Rata-rata populasi: sebuah parameter. Satu bilangan tetap, sama untuk sampel mana pun.`, facts: () => [['μ', `${A.mu} g`]] },
  popC: { text: `Populasi pada pembuka: menjulur ke kanan. Setiap histogram di bawah dibangun dari sampel populasi ini.`, facts: () => [['μ', M.MU.toFixed(2)], ['σ', M.SIGMA.toFixed(2)]] },
  ...Object.fromEntries(M.CLT_SUM.map((c, j) => [`n${c.n}`, {
    text: `${M.CLT.k} sampel acak berukuran ${c.n}, rata-ratanya sebagai histogram, dengan kurva normal berrata-rata μ dan SD σ/√${c.n}. ${j === 0 ? "Masih miring: n terlalu kecil." : j === 1 ? "Sudah hampir simetris." : "Kurva normal cocok: teorema limit pusat bekerja."}`,
    facts: s => { const L = M.cltAt(M.clk(s, 'clt')); return [["sampel sejauh ini", `${L}`], ["rata-rata x̄", L ? avg(M.CLT_M[j], L).toFixed(2) : '–'], ["simpangan baku x̄", L > 1 ? landedSd(M.CLT_M[j], L).toFixed(2) : '–'], ['σ/√n', c.se.toFixed(2)]]; },
  }])),
  ...Object.fromEntries(M.TG.list.map(t => [t.key, {
    text: `${t.title}. ${t.bias ? "Anak panah berpusat jauh dari parameter: setiap sampel keliru ke arah yang sama." : "Anak panah berpusat pada parameter."} ${t.sd > 0.4 ? "Mereka tersebar lebar: satu taksiran saja bisa jauh meleset." : "Anak panah mengelompok rapat."}`,
    facts: s => [['samples', `${M.tgAt(M.clk(s, 'targets'))} of ${M.TG.darts}`], ['biased', t.bias ? 'yes' : 'no'], ['variability', t.sd > 0.4 ? 'high' : 'low']],
  }])),
  jar: { text: `Populasi, sebagai toples manik-manik: merah untuk siswa yang berjalan kaki ke sekolah. Toples ini mewakili seluruh ${P.N.toLocaleString('en-US')} siswa.`, facts: () => [['p', `${P.p}`], ['N', P.N.toLocaleString('en-US')]] },
  scoop: { text: `Satu sampel acak berisi ${P.n} siswa. Proporsi merahnya adalah p̂.`,
    facts: s => { const { i } = M.propAt(M.clk(s, 'prop')); return i < P.k ? [['sample', `${i + 1}`], ['walk', `${M.PROP_X[i]} of ${P.n}`], ['p̂', M.PROP_PH[i].toFixed(2)]] : [['samples', `${P.k}`]]; } },
  phats: { text: `p̂ dari setiap sampel sejauh ini: berpusat di p (biru), dengan SD mendekati √(p(1 − p)/n).`,
    facts: s => { const { i } = M.propAt(M.clk(s, 'prop')); return [["sampel sejauh ini", `${i}`], ["rata-rata p̂", i ? avg(M.PROP_PH, i).toFixed(3) : '–'], ["simpangan baku p̂", i > 1 ? landedSd(M.PROP_PH, i).toFixed(4) : '–'], ['formula', M.PROP_SD.toFixed(4)]]; } },
  phatCurve: { text: `Model normal, N(p, √(p(1 − p)/n)), dibenarkan oleh kondisi cacah besar. Ekor yang diarsir adalah P(p̂ ≥ ${P.cut}).`, facts: () => [["np, n(1 − p)", `${M.PROP_NP}, ${M.PROP_NQ}`], ['z', f(M.PROP_Z)], ["P(p̂ ≥ " + P.cut + ')', M.PROP_TAIL.toFixed(3)]] },
  jars: { text: `Dua distrik, disampel secara bebas. Proporsi sebenarnya berbeda sebesar ${f(M.PD_MU)}.`, facts: () => [['p₁', `${PD.p1}`], ['p₂', `${PD.p2}`]] },
  pstrip: { text: `Sepasang sampel: p̂₁ (tinta) dan p̂₂ (biru) pada skala yang sama. Batang merah di antaranya adalah p̂₁ − p̂₂.`,
    facts: s => { const { i } = M.pdAt(M.clk(s, 'pdiff')); return i < PD.k ? [['p̂₁', f(PD.pairs[i][0])], ['p̂₂', f(PD.pairs[i][1])], ["p̂₁ − p̂₂", f(M.PD_D[i])]] : [['pairs', `${PD.k}`]]; } },
  diffs: { text: `Selisih dari setiap pasang sampel sejauh ini: distribusi sampling p̂₁ − p̂₂.`,
    facts: s => { const { i } = M.pdAt(M.clk(s, 'pdiff')); return [["pasangan sejauh ini", `${i}`], ['mean', i ? f(avg(M.PD_D, i), 3) : '–'], ['SD', i > 1 ? landedSd(M.PD_D, i).toFixed(4) : '–'], ["simpangan baku rumus", M.PD_SD.toFixed(4)]]; } },
  diffModel: { text: `Model normal untuk p̂₁ − p̂₂. Daerah yang diarsir, di kiri 0, adalah peluang sampel distrik 2 lebih tinggi.`, facts: () => [['mean', f(M.PD_MU)], ['SD', M.PD_SD.toFixed(4)], ['P(< 0)', M.PD_LESS0.toFixed(3)]] },
  popX: { text: `Berat satu apel. Diarsir: apel di atas ${X.cut} g.`, facts: () => [['σ', `${X.sigma} g`], [`P(X > ${X.cut})`, M.XB_P1.toFixed(3)]] },
  xbarX: { text: `Rata-rata berat ${X.n} apel: pusat yang sama, sebaran sepertiganya. Diarsir: sampel dengan rata-rata di atas ${X.cut} g.`, facts: () => [['σ/√n', `${M.XB_SE} g`], ['z', f(M.XB_Z)], [`P(x̄ > ${X.cut})`, M.XB_P.toFixed(3)]] },
  sampleX: { text: `Satu sampel acak berisi ${X.n} apel (tinta) dan rata-ratanya (merah). Nilai-nilainya tersebar seperti populasi; rata-ratanya hampir tidak bergerak.`,
    facts: s => { const { i } = M.xbAt(M.clk(s, 'xbar')); return [['x̄', `${M.XB_M[i].toFixed(1)} g`], ["teringan, terberat", `${Math.min(...X.samples[i]).toFixed(1)}, ${Math.max(...X.samples[i]).toFixed(1)} g`]]; } },
  xbarA: { text: `Rata-rata sampel berisi ${MD.A.n} apel varietas A.`, facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["x̄ dari sampel A ini", `${MD.pairs[i][0].toFixed(1)} g`], ['SD', `${MD.A.se} g`]]; } },
  xbarB: { text: `Rata-rata sampel berisi ${MD.B.n} apel varietas B.`, facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["x̄ dari sampel B ini", `${MD.pairs[i][1].toFixed(1)} g`], ['SD', `${MD.B.se} g`]]; } },
  mdiff: { text: `x̄<sub>A</sub> − x̄<sub>B</sub>: normal, karena kedua populasinya normal. Titik-titik adalah selisih yang terlihat sejauh ini; daerah yang diarsir adalah P(x̄<sub>A</sub> − x̄<sub>B</sub> &lt; 0).`,
    facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["selisih ini", `${f(MD.pairs[i][0] - MD.pairs[i][1], 1)} g`], ['mean', `${M.MD_MU} g`], ['SD', `${M.MD_SD.toFixed(2)} g`], ['P(< 0)', M.MD_LESS0.toFixed(3)]]; } },
};
