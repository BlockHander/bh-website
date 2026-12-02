// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const p3 = x => x < 0.01 ? x.toFixed(4) : x.toFixed(3);
const O = M.ONE, F = M.FILL, PD = M.PD, W = M.WRONG, TT = M.TT, A = TT.A, B = TT.B;
const xb = String.raw`\bar{x}`;
const row = (vals, n = 1) => vals.map(v => `<td>${f(v, n)}</td>`).join('');
const FILL_ROWS = [M.FILLD.slice(0, 8), M.FILLD.slice(8)];
const nOut = M.COND_OUT.length;

export const PAGES = [
  {
    kicker: "Bab 7", title: "Inferensi untuk rata-rata", sub: "Prosedur t untuk μ",
    body: `
      <p class="lede">Rata-rata sampel adalah penduga yang baik bagi rata-rata populasi, tetapi hanya perkiraan. Inferensi untuk rata-rata menunjukkan seberapa baik, hanya dengan memakai sampel.</p>
      <p>Gambar ini adalah simulasi, jadi kali ini kebenarannya diketahui: sebuah populasi dengan rata-rata <i>μ</i> = ${M.CAP.mu} dan simpangan baku ${M.CAP.sigma}. Berulang kali diambil sampel acak berukuran ${M.CAP.n}, dan dari tiap sampel saja dibangun sebuah interval, <i>x̄</i> ± <i>t</i>*·<i>s</i>/√<i>n</i>.</p>
      <p>Interval bergerak mengikuti sampelnya. ${M.CAP_HITS} dari ${M.CAP.reps} interval ini menangkap <i>μ</i>; yang meleset berwarna merah. Dalam jangka panjang ${M.CAP.C * 100}% interval menangkapnya, dan itulah arti “percaya 95%”.</p>
      <p>Bab ini: mengapa <i>t</i> dan bukan <i>z</i> (7.1); interval kepercayaan dan uji signifikansi untuk satu rata-rata (7.2–7.5), termasuk data berpasangan; hal yang sama untuk selisih dua rata-rata (7.6–7.9); dan cara memilih prosedur (7.10).</p>
`,
    cam: { target: [ST.cap + 0.3, 0.1, 0], az: 0, el: 3, dist: 34 }, lit: 'intervals', look: {}, scene: 'cap',
    fig: "Dua puluh sampel, dua puluh interval",
  },
  {
    kicker: '7.1', title: "Distribusi t", sub: "haruskah saya khawatir tentang galat?",
    body: `
      <p class="lede">Untuk membakukan <i>x̄</i> kita memerlukan <i>σ</i>, yang hampir tidak pernah kita ketahui. Jika <i>s</i> sampel dipakai sebagai penggantinya, kita mendapat statistik yang lebih bervariasi daripada <i>z</i>: statistik ini memiliki <b>distribusi <i>t</i></b>.</p>
      <p>Untuk sampel acak, <i>x̄</i> memiliki rata-rata <i>μ</i> dan simpangan baku <i>σ</i>/√<i>n</i>. Dengan <i>s</i> sebagai pengganti <i>σ</i>, <b>galat baku</b> <i>x̄</i> adalah <i>s</i>/√<i>n</i>, dan</p>
      <div class="eq">${tex(String.raw`t = \frac{${xb} - \mu}{s/\sqrt{n}}, \qquad df = n - 1`)}</div>
      <p><i>s</i> juga berubah dari sampel ke sampel, dan pada sampel kecil nilainya sering terlalu kecil, sehingga <i>t</i> jatuh jauh dari 0 lebih sering daripada <i>z</i>. Distribusi <i>t</i> berpusat di 0, simetris, dan berbentuk lonceng, dengan <b>ekor yang lebih tebal</b> daripada distribusi normal baku. <b>Derajat kebebasan</b> menentukan bentuknya: saat <i>df</i> bertambah, <i>s</i> menaksir <i>σ</i> dengan lebih baik dan kurvanya mendekati distribusi normal.</p>
      <table class="data">
        <tr><th><i>df</i></th>${M.TTABLE.map(([d]) => `<td>${d}</td>`).join('')}<td>∞ (<i>z</i>)</td></tr>
        <tr><th><i>t</i>* untuk 95%</th>${M.TTABLE.map(([, t]) => `<td>${t.toFixed(3)}</td>`).join('')}<td>${M.Z95.toFixed(3)}</td></tr>
      </table>
      <p>Pada gambar: dengan <i>df</i> = 4, P(|<i>t</i>| > ${M.TD.beyond}) = ${M.tailBeyond(M.TD.beyond, 4).toFixed(3)}, dibandingkan ${M.normBeyond(M.TD.beyond).toFixed(3)} untuk <i>z</i>. Jika memakai <i>z</i>* = ${M.Z95.toFixed(2)} pada sampel kecil, interval yang diperoleh terlalu sempit: interval itu memuat <i>μ</i> lebih jarang daripada yang diklaim. <i>t</i>* memperbaiki hal itu.</p>
      <p><b>Galat selalu mungkin terjadi.</b> Sebuah interval bisa saja tidak memuat <i>μ</i>; sebuah uji bisa menolak hipotesis nol yang benar (galat Tipe I) atau gagal menolak hipotesis nol yang salah (Tipe II). Metode ini menyatakan seberapa sering hal itu terjadi, bukan apakah itu terjadi kali ini.</p>`,
    cam: { target: [ST.tdist, 0.1, 0], az: 0, el: 3, dist: 34 }, lit: 'tails', look: {}, scene: 'tdist',
    fig: "Ekor lebih tebal daripada distribusi normal",
  },
  {
    kicker: '7.2', title: "Interval kepercayaan untuk μ", sub: "statistik ± (nilai kritis)(galat baku)",
    body: `
      <p class="lede"><b>Interval <i>t</i> satu sampel</b> menaksir rata-rata populasi <i>μ</i> dari satu sampel acak.</p>
      <p>Sebuah mesin kopi diatur untuk menuangkan ${F.mu0} mL. Sampel acak berisi ${F.n} cangkir (mL):</p>
      <table class="data">${FILL_ROWS.map(r => `<tr>${row(r)}</tr>`).join('')}</table>
      <p><i>x̄</i> = ${f(O.xbar)} mL, <i>s</i> = ${f(O.s)} mL. Dengan <i>df</i> = ${O.df}, <i>t</i>* = ${O.ts.toFixed(3)} untuk tingkat kepercayaan 95%.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}${xb} \pm t^*\frac{s}{\sqrt{n}} &= ${f(O.xbar)} \pm ${O.ts.toFixed(3)}\cdot\frac{${f(O.s)}}{\sqrt{${F.n}}} \\ &= ${f(O.xbar)} \pm ${f(O.me)} \\ &= (${f(O.lo)},\ ${f(O.hi)})\ \text{mL}\end{aligned}`)}</div>
      <p>Pada gambar, bola biru adalah <i>x̄</i>, batang gelap menunjukkan satu galat baku ke tiap arah, dan batang merah menunjukkan seluruh interval: <i>t</i>* galat baku ke tiap arah.</p>
      <p><b>Tafsirkan dalam konteks:</b> kita 95% yakin bahwa interval dari ${f(O.lo)} sampai ${f(O.hi)} mL memuat rata-rata sebenarnya volume semua cangkir yang dituangkan mesin ini.</p>
      <p><b>Margin galat</b>, <i>t</i>*·<i>s</i>/√<i>n</i>, membesar seiring tingkat kepercayaan (90%: ±${f(M.ONE90.me)}; 99%: ±${f(M.ONE99.me)}) dan mengecil saat <i>n</i> bertambah, seperti 1/√<i>n</i>: sampel empat kali lebih besar, margin separuhnya.</p>`,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'ci1', look: {}, scene: 'one',
    fig: "x̄ ± t* galat baku",
  },
  {
    kicker: '7.2', title: "Memeriksa syarat-syarat", sub: "acak, 10%, dan normal atau sampel besar",
    body: `
      <p class="lede">Interval atau uji <i>t</i> hanya dapat dipercaya jika tiga syarat terpenuhi. Nyatakan masing-masing, dalam konteks, sebelum menghitung.</p>
      <p><b>Acak.</b> Data berasal dari sampel acak atau eksperimen teracak.</p>
      <p><b>10%.</b> Saat pengambilan sampel tanpa pengembalian, <i>n</i> ≤ 10% dari populasi, sehingga pengamatan hampir saling bebas.</p>
      <p><b>Normal/Sampel besar.</b> Populasi kira-kira berdistribusi normal, atau <i>n</i> ≥ 30. Jika <i>n</i> < 30 dan bentuk populasi tidak diketahui, gambarkan sampelnya: tidak boleh ada kemencengan kuat dan tidak boleh ada pencilan.</p>
      <p>Gambar menunjukkan tiga sampel pada satu skala.</p>
      <table class="data">
        <tr><th></th><th><i>n</i></th><th>sampel</th><th>Normal/Besar?</th></tr>
        <tr><td>A</td><td>${M.COND.A.length}</td><td>kira-kira simetris, tanpa pencilan</td><td>ya</td></tr>
        <tr><td>B</td><td>${M.COND.B.length}</td><td>sangat condong ke kanan, ${nOut} pencilan</td><td>tidak</td></tr>
        <tr><td>C</td><td>${M.COND.C.length}</td><td>condong ke kanan</td><td>ya, <i>n</i> ≥ 30</td></tr>
      </table>
      <p>Pada B, <i>Q</i><sub>1</sub> = ${f(M.COND_5.q1)} dan <i>Q</i><sub>3</sub> = ${f(M.COND_5.q3)}, sehingga nilai di atas ${f(M.COND_5.q3)} + 1.5(${f(M.COND_F.iqr)}) = ${f(M.COND_F.hi)} adalah pencilan: ${M.COND_OUT.map(v => f(v, 1)).join(', ')} adalah pencilan. Dengan hanya ${M.COND.B.length} nilai, <i>x̄</i> dan <i>s</i> tertarik olehnya, dan prosedur <i>t</i> tidak aman. C juga condong, tetapi dengan ${M.COND.C.length} nilai, teorema limit pusat membuat distribusi sampling <i>x̄</i> mendekati normal.</p>
      <p>Untuk cangkir kopi, ${F.n} < 30, tetapi diagram titiknya tidak menunjukkan kemencengan kuat atau pencilan, sehingga interval 7.2 tetap berlaku.</p>`,
    cam: { target: [ST.cond, 0.5, 0], az: 0, el: 3, dist: 32 }, lit: 'skewed', look: {}, scene: 'cond',
    fig: "Sampel mana yang dapat ditangani t?",
  },
  {
    kicker: '7.3', title: "Membenarkan klaim dengan interval", sub: "nilai-nilai μ yang masuk akal",
    body: `
      <p class="lede">Interval kepercayaan memberikan nilai-nilai <i>μ</i> yang masuk akal. Nilai yang diklaim di luar interval tidak masuk akal; nilai di dalamnya masuk akal, tetapi belum terbukti.</p>
      <p>Pembuat mesin mengklaim mesinnya menuangkan rata-rata ${F.mu0} mL. Interval 95%, ${f(O.lo)} sampai ${f(O.hi)} mL, tidak memuat ${F.mu0} (garis biru). Semua nilai yang masuk akal berada di bawahnya: interval ini memberikan bukti meyakinkan bahwa mesin menuangkan rata-rata kurang dari ${F.mu0} mL.</p>
      <p>Pada tingkat kepercayaan 99%, intervalnya ${f(M.ONE99.lo)} sampai ${f(M.ONE99.hi)} mL. Interval itu memuat ${F.mu0}, sehingga pada tingkat ini klaim tersebut masuk akal. Kepercayaan yang lebih tinggi berarti interval lebih lebar, dan lebih sedikit nilai yang disingkirkan.</p>
      <p><b>Arti “95% yakin”.</b> Metode ini memuat <i>μ</i> pada 95% dari semua sampel acak yang mungkin, seperti pada gambar pembuka. Satu interval ini memuat <i>μ</i> atau tidak; kita tidak tahu yang mana.</p>
      <p><b>Kesalahan umum.</b></p>
      <ul>
        <li>“Ada peluang 95% bahwa <i>μ</i> berada di antara ${f(O.lo)} dan ${f(O.hi)}.” Salah: <i>μ</i> tetap; peluang itu milik metodenya.</li>
        <li>“95% cangkir berisi antara ${f(O.lo)} dan ${f(O.hi)} mL.” Salah: interval ini untuk <i>rata-rata</i>, bukan untuk cangkir satu per satu, yang variasinya jauh lebih besar.</li>
        <li>“250 ada di interval 99%, jadi rata-ratanya 250.” Salah: itu hanya satu dari banyak nilai yang masuk akal.</li>
      </ul>`,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'mu0', look: {}, scene: 'one',
    fig: "Apakah 250 rata-rata yang masuk akal?",
  },
  {
    kicker: '7.4', title: "Menyusun uji untuk μ", sub: "hipotesis tentang rata-rata populasi",
    body: `
      <p class="lede"><b>Uji <i>t</i> satu sampel</b> menanyakan apakah sampel memberikan bukti meyakinkan terhadap nilai <i>μ</i><sub>0</sub> yang diklaim untuk rata-rata populasi.</p>
      <p>Seorang inspektur kualitas memeriksa apakah mesin menyimpang dari target, ke arah mana pun:</p>
      <div class="eq">${tex(String.raw`H_0\!: \mu = ${F.mu0} \qquad H_a\!: \mu \ne ${F.mu0}`)}</div>
      <p>dengan <i>μ</i> adalah rata-rata sebenarnya volume, dalam mL, semua cangkir yang dituangkan mesin. Hipotesis menyangkut parameter <i>μ</i>, tidak pernah <i>x̄</i>, dan dipilih sebelum melihat data. Jika hanya pengisian kurang yang penting, <i>H</i><sub>a</sub>: <i>μ</i> < ${F.mu0} akan menjadi hipotesis satu arah.</p>
      <p>Taraf signifikansi, <i>α</i> = 0.05, juga dipilih sebelumnya: ini adalah peluang galat Tipe I, yaitu menolak <i>H</i><sub>0</sub> padahal benar.</p>
      <p>Syaratnya sama dengan syarat interval: sampel acak; ${F.n} cangkir kurang dari 10% dari semua cangkir yang dituangkan; tidak ada kemencengan kuat atau pencilan pada sampel, karena ${F.n} < 30.</p>
      <p>Pertanyaan yang dijawab uji ini: rata-rata sampel, ${f(O.xbar)} mL (biru), berada di bawah ${F.mu0}. Apakah cukup jauh di bawahnya, dihitung dalam galat baku, sehingga kebetulan saja merupakan penjelasan yang tidak mungkin?</p>`,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'xbar1', look: {}, scene: 'one',
    fig: "Seberapa jauh x̄ dari 250?",
  },
  {
    kicker: '7.5', title: "Melakukan uji untuk μ", sub: "statistik t dan nilai-p-nya",
    body: `
      <p class="lede">Statistik uji menghitung berapa galat baku jarak <i>x̄</i> dari <i>μ</i><sub>0</sub>. <b>Nilai-p</b> adalah peluang mendapatkan hasil yang setidaknya sama ekstrem jika <i>H</i><sub>0</sub> benar.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${xb} - \mu_0}{s/\sqrt{n}} = \frac{${f(O.xbar)} - ${F.mu0}}{${f(O.s)}/\sqrt{${F.n}}} \\ &= ${f(M.T1)}, \quad df = ${O.df}\end{aligned}`)}</div>
      <p>Untuk <i>H</i><sub>a</sub>: <i>μ</i> ≠ ${F.mu0}, kedua ekor dihitung (merah): nilai-p = 2P(<i>t</i> ≤ ${f(M.T1)}) = ${p3(M.P1)}.</p>
      <p><b>Simpulkan dalam konteks.</b> Karena ${p3(M.P1)} < <i>α</i> = 0.05, kita menolak <i>H</i><sub>0</sub>. Ada bukti meyakinkan bahwa rata-rata sebenarnya volume semua cangkir yang dituangkan mesin ini bukan ${F.mu0} mL.</p>
      <p><b>Tafsirkan nilai-p:</b> dengan anggapan rata-rata sebenarnya ${F.mu0} mL, ada peluang ${p3(M.P1)} untuk mendapatkan rata-rata sampel yang setidaknya sejauh ${f(O.xbar)} mL dari ${F.mu0}, ke arah mana pun, hanya karena kebetulan pada sampel acak berisi ${F.n} cangkir.</p>
      <p>Uji ini sejalan dengan interval 95% pada 7.3, yang tidak memuat ${F.mu0}: uji dua arah pada <i>α</i> = 0.05 menolak tepat nilai-nilai yang tidak termasuk dalam interval 95%. Pada <i>α</i> = 0.01 kita tidak akan menolak, karena ${F.mu0} berada di interval 99%.</p>
      <p>Gagal menolak tidak pernah membuktikan <i>H</i><sub>0</sub> benar; itu hanya berarti buktinya tidak meyakinkan.</p>`,
    cam: { target: [ST.one + 5.5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'pval1', look: {}, scene: 'one',
    fig: "Nilai-p: kedua ekor",
  },
  {
    kicker: '7.5', title: "Data berpasangan", sub: "satu sampel selisih",
    body: `      <p class="lede">Bila setiap individu diukur dua kali, atau individu datang dalam pasangan berpadanan, analisis <b>selisihnya</b>: selisih itu merupakan satu sampel, dan prosedur <i>t</i> satu sampel berlaku untuknya.</p>
      <p>${M.PAIR.n} siswa yang dipilih secara acak mengikuti tes kecepatan membaca (kata per menit) sebelum dan sesudah kursus singkat. Pada gambar, setiap siswa adalah batang yang menghubungkan sebelum (abu-abu) ke sesudah (hitam). Batang-batang itu bergeser agar mulai dari 0, dan panjangnya adalah selisih <i>d</i> = sesudah − sebelum:</p>
      <table class="data">
        <tr><th>sebelum</th>${M.BEFORE.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><th>sesudah</th>${M.AFTER.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><th><i>d</i></th>${M.DIFF.map(v => `<td>${f(v, 0)}</td>`).join('')}</tr>
      </table>
      <p><i>x̄</i><sub><i>d</i></sub> = ${f(PD.xbar)}, <i>s</i><sub><i>d</i></sub> = ${f(PD.s)}. Ujilah <i>H</i><sub>0</sub>: <i>μ</i><sub><i>d</i></sub> = 0 terhadap <i>H</i><sub>a</sub>: <i>μ</i><sub><i>d</i></sub> > 0, dengan <i>μ</i><sub><i>d</i></sub> adalah rata-rata kenaikan sebenarnya untuk siswa seperti ini.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${xb}_d - 0}{s_d/\sqrt{n}} = \frac{${f(PD.xbar)}}{${f(PD.s)}/\sqrt{${PD.n}}} \\ &= ${f(M.T_PAIR)}, \quad df = ${PD.df}\end{aligned}`)}</div>
      <p>nilai-p = ${p3(M.P_PAIR)}: ada bukti meyakinkan bahwa kursus meningkatkan rata-rata kecepatan membaca. Interval 95% untuk <i>μ</i><sub><i>d</i></sub> adalah ${f(PD.lo)} sampai ${f(PD.hi)} kata per menit (merah).</p>
      <p>Syarat diperiksa pada selisihnya: sampel acak, ${PD.n} < 10% dari semua siswa seperti ini, dan, karena ${PD.n} < 30, dotplot selisih tanpa kemiringan kuat atau pencilan.</p>`,
    cam: { target: [ST.paired - 0.3, 0.7, 0], az: 0, el: 3, dist: 48 }, lit: 'diffs', look: {}, scene: 'paired',
    fig: "Pasangan menjadi selisih",
  },
  {
    kicker: '7.6', title: "Interval kepercayaan untuk μ₁ − μ₂", sub: "dua sampel independen",
    body: `      <p class="lede">Untuk membandingkan rata-rata dua populasi (atau dua perlakuan), gunakan <b>interval <i>t</i> dua sampel</b> untuk <i>μ</i><sub>1</sub> − <i>μ</i><sub>2</sub>.</p>
      <p>Seorang penguji menguji sampel acak dua merek baterai pada senter yang sama (lama menyala dalam jam):</p>
      <table class="data">
        <tr><th></th><th><i>n</i></th><th><i>x̄</i> (jam)</th><th><i>s</i> (jam)</th></tr>
        <tr><td>merek A</td><td>${A.n}</td><td>${f(A.xbar)}</td><td>${f(A.s)}</td></tr>
        <tr><td>merek B</td><td>${B.n}</td><td>${f(B.xbar)}</td><td>${f(B.s)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}SE &= \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}} \\ &= \sqrt{\frac{${f(A.s)}^2}{${A.n}} + \frac{${f(B.s)}^2}{${B.n}}} = ${TT.se.toFixed(3)} \\[4pt] &(${xb}_1 - ${xb}_2) \pm t^*\,SE \\ &= ${f(TT.d)} \pm ${TT.ts.toFixed(3)}(${TT.se.toFixed(3)}) \\ &= (${f(TT.lo)},\ ${f(TT.hi)})\ \text{h}\end{aligned}`)}</div>
      <p><b>Derajat kebebasan.</b> Teknologi memakai rumus yang di sini memberikan <i>df</i> = ${TT.df.toFixed(1)}, sehingga <i>t</i>* = ${TT.ts.toFixed(3)}. Tanpa teknologi, pilihan konservatif adalah <i>n</i> − 1 yang lebih kecil = ${TT.dfc}, <i>t</i>* = ${TT.tsc.toFixed(3)}: interval sedikit lebih lebar, (${f(M.CI_C[0])}, ${f(M.CI_C[1])}). Sebutkan mana yang kamu pakai.</p>
      <p><b>Syarat:</b> dua sampel acak independen (atau dua kelompok yang dibentuk dengan penugasan acak); setiap <i>n</i> ≤ 10% dari populasinya; setiap <i>n</i> ≥ 30, atau tidak ada sampel yang menunjukkan kemiringan kuat atau pencilan.</p>
      <p><b>Interpretasi:</b> kita 95% yakin bahwa interval dari ${f(TT.lo)} sampai ${f(TT.hi)} jam memuat selisih sebenarnya antara rata-rata masa pakai baterai, merek A dikurangi merek B.</p>`,
    cam: { target: [ST.two - 4, 0.6, 0], az: 0, el: 3, dist: 31 }, lit: 'diffCI', look: {}, scene: 'two',
    fig: "Dua sampel, satu selisih",
  },
  {
    kicker: '7.7', title: "Membenarkan klaim tentang μ₁ − μ₂", sub: "di mana posisi 0?",
    body: `      <p class="lede">Untuk selisih rata-rata, nilai yang dicari biasanya 0: tidak ada perbedaan. Jika 0 berada di luar interval, interval itu memberikan bukti meyakinkan adanya perbedaan.</p>
      <p><b>Klaim 1: merek A rata-rata bertahan lebih lama.</b> Setiap nilai dari ${f(TT.lo)} sampai ${f(TT.hi)} jam bernilai positif, jadi 0 tidak masuk akal: ada bukti meyakinkan bahwa <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> > 0, yaitu merek A rata-rata bertahan lebih lama.</p>
      <p><b>Klaim 2: merek A rata-rata bertahan paling sedikit ${M.TWO.claim} jam lebih lama.</b> ${M.TWO.claim} berada di dalam interval, jadi masuk akal, tetapi nilai yang jauh di bawahnya juga masuk akal, sampai ${f(TT.lo)}. Interval ini tidak memberikan bukti meyakinkan untuk klaim ini (juga tidak menentangnya).</p>
      <p>Baca tandanya sesuai urutan pengurangan. A − B dari ${f(TT.lo)} sampai ${f(TT.hi)} sama artinya dengan B − A dari ${f(-TT.hi)} sampai ${f(-TT.lo)}.</p>
      <p>Kesimpulan ini tentang rata-rata populasi yang disampel. Jika data berasal dari eksperimen acak, kesimpulan itu juga tentang sebab dan akibat; dari sampel acak tidak demikian.</p>`,
    cam: { target: [ST.two - 4, -0.8, 0], az: 0, el: 3, dist: 27 }, lit: 'claims2', look: {}, scene: 'two',
    fig: "0 di luar; 2 di dalam",
  },
  {
    kicker: '7.8', title: "Menyusun uji untuk μ₁ − μ₂", sub: "berpasangan atau dua sampel?",
    body: `      <p class="lede">Pertama tentukan bagaimana data dihasilkan. Dua pengukuran pada setiap individu, atau pasangan berpadanan, memerlukan <b>uji <i>t</i> berpasangan</b> pada selisihnya; dua kelompok independen memerlukan <b>uji <i>t</i> dua sampel</b>.</p>
      <p>Untuk dua kelompok independen:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&H_0\!: \mu_1 - \mu_2 = 0 \\ &H_a\!: \mu_1 - \mu_2 > 0,\ < 0 \text{ or } \ne 0\end{aligned}`)}</div>
      <p>dengan <i>μ</i><sub>1</sub> dan <i>μ</i><sub>2</sub> didefinisikan dalam konteks serta dinyatakan mana yang dikurangi dari mana. Untuk pasangan, parameternya adalah satu selisih rata-rata <i>μ</i><sub><i>d</i></sub>.</p>
      <p><b>Mengapa penting.</b> Kecepatan membaca dari 7.5, yang keliru diperlakukan sebagai dua sampel independen:</p>
      <table class="data">
        <tr><th></th><th><i>SE</i></th><th><i>t</i></th><th>nilai-p</th></tr>
        <tr><td>berpasangan (benar)</td><td>${f(PD.se)}</td><td>${f(M.T_PAIR)}</td><td>${p3(M.P_PAIR)}</td></tr>
        <tr><td>dua sampel (salah)</td><td>${f(W.se)}</td><td>${f(M.T_WRONG)}</td><td>${p3(M.P_WRONG)}</td></tr>
      </table>
      <p>Rata-rata sama, selisih sama ${f(W.d)}. Tetapi siswa berbeda satu sama lain jauh lebih besar (<i>s</i> ≈ ${f(W.B.s, 0)} kata per menit) daripada perubahan pada satu siswa (<i>s</i><sub><i>d</i></sub> = ${f(PD.s)}). Analisis dua sampel menganggap seluruh sebaran antarsiswa itu sebagai gangguan; pemasangan menghilangkannya. Pada gambar, interval biru adalah analisis yang salah, yang merah yang benar.</p>
      <p>Prosedur dua sampel juga mensyaratkan kelompok yang independen, dan skor sebelum dan sesudah dari satu siswa tidak independen.</p>`,
    cam: { target: [ST.paired - 0.3, 0.7, 0], az: 0, el: 3, dist: 48 }, lit: 'twoCI', look: {}, scene: 'paired',
    fig: "Data yang sama, dua analisis",
  },
  {
    kicker: '7.9', title: "Melakukan uji untuk μ₁ − μ₂", sub: "uji t dua sampel",
    body: `      <p class="lede">Statistik uji adalah selisih rata-rata sampel, dikurangi nilainya di bawah <i>H</i><sub>0</sub>, dihitung dalam satuan galat baku.</p>
      <p>Penguji pada 7.6 bertanya sebelumnya apakah merek A bertahan lebih lama. <i>H</i><sub>0</sub>: <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> = 0, <i>H</i><sub>a</sub>: <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> > 0, dengan setiap <i>μ</i> adalah rata-rata masa pakai sebenarnya merek itu pada senter ini, pada <i>α</i> = 0.05.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{(${xb}_A - ${xb}_B) - 0}{\sqrt{\dfrac{s_A^2}{n_A} + \dfrac{s_B^2}{n_B}}} \\ &= \frac{${f(A.xbar)} - ${f(B.xbar)}}{${TT.se.toFixed(3)}} = ${f(M.T2)}\end{aligned}`)}</div>
      <p>Dengan <i>df</i> = ${TT.df.toFixed(1)} (teknologi), nilai-p adalah P(<i>t</i> ≥ ${f(M.T2)}) = ${p3(M.P2)}, yaitu ekor merah (diperbesar di sudut); dengan <i>df</i> konservatif = ${TT.dfc} nilainya ${p3(M.P2C)}. Keduanya kurang dari 0.05.</p>
      <p><b>Simpulkan:</b> tolak <i>H</i><sub>0</sub>. Ada bukti meyakinkan bahwa baterai merek A rata-rata bertahan lebih lama daripada merek B pada senter ini.</p>
      <p>Jangan menggabungkan kedua simpangan baku: kursus AP memakai galat baku tak tergabung seperti di atas. Dan jangan menjalankan dua uji satu sampel lalu membandingkannya: pertanyaannya tentang selisih, jadi prosedurnya juga harus demikian.</p>`,
    cam: { target: [ST.two + 7, 0.6, 0], az: 0, el: 3, dist: 28 }, lit: 'pval2', look: {}, scene: 'two',
    fig: "Apakah A lebih awet?",
  },
  {
    kicker: '7.10', title: "Memilih prosedur", sub: "memilih, melaksanakan, dan mengomunikasikan",
    body: `      <p class="lede">Sebagian besar pekerjaan ada pada pemilihan. Tanyakan berurutan: parameter jenis apa, berapa sampel, dan menduga atau menguji?</p>
      <p><b>Rata-rata atau proporsi?</b> Data kuantitatif (sebuah pengukuran untuk tiap individu) mengarah ke rata-rata <i>μ</i> dan <i>t</i>. Data kategorik (ya atau tidak) mengarah ke proporsi <i>p</i> dan <i>z</i> (Bab 6). Rata-rata memakai <i>t</i> karena <i>σ</i> diduga dengan <i>s</i>.</p>
      <p><b>Satu sampel, berpasangan, atau dua sampel?</b> Data berpasangan adalah satu sampel selisih. Dua sampel independen, atau dua kelompok perlakuan, memakai prosedur dua sampel.</p>
      <p><b>Interval atau uji?</b> “Duga” atau “berapa banyak” meminta interval; “apakah ada bukti meyakinkan” meminta uji.</p>
      <table class="data">
        <tr><th>prosedur</th><th>galat baku</th><th><i>df</i></th></tr>
        <tr><td><i>t</i> satu sampel</td><td><i>s</i>/√<i>n</i></td><td><i>n</i> − 1</td></tr>
        <tr><td><i>t</i> berpasangan</td><td><i>s</i><sub><i>d</i></sub>/√<i>n</i></td><td><i>n</i> − 1 (pasangan)</td></tr>
        <tr><td><i>t</i> dua sampel</td><td>√(<i>s</i><sub>1</sub><sup>2</sup>/<i>n</i><sub>1</sub> + <i>s</i><sub>2</sub><sup>2</sup>/<i>n</i><sub>2</sub>)</td><td>teknologi, atau <i>n</i> − 1 yang lebih kecil</td></tr>
      </table>
      <p><b>Lalu komunikasikan</b>, dalam empat langkah: <b>Nyatakan</b> parameter dan hipotesis (atau tingkat kepercayaan) dalam konteks; <b>Rencanakan</b>: sebutkan prosedur dan periksa acak, 10%, dan sampel normal/besar; <b>Kerjakan</b>: statistik, <i>df</i>, dan nilai-p atau interval; <b>Simpulkan</b> dalam konteks, dikaitkan dengan <i>α</i>, tanpa mengklaim lebih dari yang diizinkan rancangan.</p>`,
    cam: { target: [ST.choose + 0.6, 1.6, 0], az: 0, el: 3, dist: 45 }, lit: 'path', look: {}, scene: 'choose',
    fig: "Prosedur mana?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cap = s => M.capAt(M.clk(s, 'cap'));
const df = s => M.dfAt(M.clk(s, 'tdist'));
export const PLATES = {
  pop: { text: `Populasi, yang hanya kita ketahui karena ini simulasi: normal, rata-rata ${M.CAP.mu}, simpangan baku ${M.CAP.sigma}. Dalam kehidupan nyata, inilah hal yang tidak dapat kita lihat.`, facts: () => [['μ', `${M.CAP.mu}`], ['σ', `${M.CAP.sigma}`]] },
  sample0: { text: `Sampel acak berukuran ${M.CAP.n} dari populasi, dan rata-ratanya x̄ (biru). Setiap sampel baru memiliki x̄ dan s yang berbeda.`,
    facts: s => { const a = cap(s), c = M.CAPS[Math.min(a.k, M.CAP.reps - 1)]; return [['sample', `${Math.min(a.k, M.CAP.reps - 1) + 1}`], ['x̄', f(c.xbar)], ['s', f(c.s)]]; } },
  intervals: { text: `Satu interval t 95% untuk tiap sampel, x̄ ± t*·s/√n dengan t* = ${M.CAPS[0].ts.toFixed(3)} (df = ${M.CAP.n - 1}). Yang hitam memuat μ, yang merah meleset. Dari banyak sampel, 95% memuatnya.`,
    facts: s => { const a = cap(s), hit = M.CAPS.slice(0, a.done).filter(c => c.hit).length; return [['intervals', `${a.done}`], ["menangkap μ", `${hit}`], ['miss', `${a.done - hit}`]]; } },
  mu: { text: "Rata-rata populasi μ, parameter yang coba dimuat oleh setiap interval. Nilainya tidak bergerak; intervalnya yang bergerak.", facts: () => [['μ', `${M.CAP.mu}`]] },
  normal: { text: "Kurva normal baku: distribusi z = (x̄ − μ)/(σ/√n), ketika σ diketahui.", facts: () => [['P(|z| > 2)', M.normBeyond(2).toFixed(3)], ["z* (95%)", M.Z95.toFixed(3)]] },
  tcurve: { text: "Distribusi t dengan derajat kebebasan saat ini: berpusat di 0, simetris, dengan ekor lebih tebal daripada normal. Seiring df bertambah, distribusi ini mendekati normal.",
    facts: s => { const d = df(s); return [['df', d < 10 ? d.toFixed(1) : d.toFixed(0)], ['P(|t| > 2)', M.tailBeyond(2, d).toFixed(3)]]; } },
  tails: { text: "5% terluar: di luar ±t*. Dengan derajat kebebasan kecil, t* jauh di luar; seiring df bertambah, ia mendekati z* = 1.96.",
    facts: s => { const d = df(s); return [['df', d < 10 ? d.toFixed(1) : d.toFixed(0)], ["t* (95%)", M.tStarOf(d).toFixed(3)], ['z*', M.Z95.toFixed(3)]]; } },
  symm: { text: `Sampel A: ${M.COND.A.length} nilai, kira-kira simetris, tanpa pencilan. Kecil, tetapi prosedur t aman dipakai.`, facts: () => [['n', `${M.COND.A.length}`], ['Normal/Large', 'met']] },
  skewed: { text: `Sampel B: hanya ${M.COND.B.length} nilai, sangat condong ke kanan, dengan pencilan (merah) di luar Q₃ + 1.5·IQR. Syarat Normal/Sampel Besar tidak terpenuhi: jangan pakai t.`,
    facts: () => [["Q₁, Q₃", `${f(M.COND_5.q1)}, ${f(M.COND_5.q3)}`], ["pagar atas", f(M.COND_F.hi)], ['outlier', M.COND_OUT.map(v => f(v, 1)).join(', ')]] },
  large: { text: `Sampel C: juga condong ke kanan, tetapi n = ${M.COND.C.length} ≥ 30, sehingga distribusi sampling x̄ mendekati normal (teorema limit pusat).`, facts: () => [['n', `${M.COND.C.length}`], ['Normal/Large', 'met']] },
  sample1: { text: `${F.n} cangkir dari mesin, dipilih secara acak: volumenya dalam mL.`, facts: () => [['n', `${F.n}`], ['x̄', `${f(O.xbar)} mL`], ['s', `${f(O.s)} mL`]] },
  xbar1: { text: "Rata-rata sampel x̄: penaksir titik bagi μ, sekaligus titik pusat interval.", facts: () => [['x̄', `${f(O.xbar)} mL`], ["SE = s/√n", `${O.se.toFixed(3)} mL`], ["x̄ − 250", `${f(O.xbar - F.mu0)} mL`]] },
  ci1: { text: `Interval 95%: x̄ ± t*·SE. Batang gelap adalah satu SE ke tiap arah; batang merah adalah t* = ${O.ts.toFixed(3)} SE ke tiap arah.`, facts: () => [['SE', `${O.se.toFixed(3)} mL`], ['t*', O.ts.toFixed(3)], ['margin', `${f(O.me)} mL`], ['interval', `${f(O.lo)} to ${f(O.hi)}`]] },
  mu0: { text: `Rata-rata yang diklaim, ${F.mu0} mL. Nilai ini berada di luar interval 95%, jadi bukan nilai μ yang masuk akal.`, facts: () => [['μ₀', `${F.mu0} mL`], ["SK 95%", `${f(O.lo)} to ${f(O.hi)}`], ["SK 99%", `${f(M.ONE99.lo)} to ${f(M.ONE99.hi)}`]] },
  tcurve1: { text: `Distribusi t dengan df = ${O.df}: bagaimana t = (x̄ − ${F.mu0})/SE bervariasi dari sampel ke sampel jika μ benar-benar ${F.mu0}.`, facts: () => [['df', `${O.df}`]] },
  pval1: { text: "Posisi t sampel ini, dan nilai p: luas daerah di luarnya pada kedua ekor, karena Hₐ bersisi dua.", facts: () => [['t', f(M.T1)], ['p-value', p3(M.P1)], ['α', '0.05']] },
  pairs: { text: "Setiap batang adalah satu siswa: sebelum (abu-abu) dan sesudah (hitam). Siswa sangat berbeda satu sama lain; masing-masing berubah sedikit.", facts: () => [['students', `${PD.n}`], ["SD sebelum", f(W.B.s)], ["SD sesudah", f(W.A.s)]] },
  diffs: { text: "Batang yang sama, masing-masing digeser agar mulai dari 0: panjangnya adalah selisih siswa itu, sesudah − sebelum. Selisih-selisih ini adalah satu sampel yang dianalisis.", facts: () => [['x̄_d', f(PD.xbar)], ['s_d', f(PD.s)], ['t', f(M.T_PAIR)], ['p-value', p3(M.P_PAIR)]] },
  pairedCI: { text: "Interval 95% berpasangan untuk rata-rata selisih μ_d. Nilai 0 jauh di luarnya.", facts: () => [['interval', `${f(PD.lo)} to ${f(PD.hi)}`], ['SE', f(PD.se)]] },
  twoCI: { text: "Analisis yang keliru: data yang sama diperlakukan sebagai dua sampel independen. Galat bakunya memuat seluruh sebaran antarsiswa, sehingga intervalnya lebar dan mencakup 0.", facts: () => [['interval', `${f(W.lo)} to ${f(W.hi)}`], ['SE', f(W.se)], ['p-value', p3(M.P_WRONG)]] },
  brandA: { text: `Daya tahan ${A.n} baterai merek A, dan rata-ratanya (batang biru).`, facts: () => [['n', `${A.n}`], ['x̄', `${f(A.xbar)} h`], ['s', `${f(A.s)} h`]] },
  brandB: { text: `Daya tahan ${B.n} baterai merek B, dan rata-ratanya (batang biru).`, facts: () => [['n', `${B.n}`], ['x̄', `${f(B.xbar)} h`], ['s', `${f(B.s)} h`]] },
  diffCI: { text: "Interval t dua sampel 95% untuk μ_A − μ_B: selisih rata-rata sampel ± t*·SE.", facts: () => [["x̄_A − x̄_B", `${f(TT.d)} h`], ['SE', TT.se.toFixed(3)], ['df', TT.df.toFixed(1)], ['interval', `${f(TT.lo)} to ${f(TT.hi)}`]] },
  claims2: { text: `Dua klaim diuji terhadap interval: 0 (tidak ada perbedaan) berada di luarnya, jadi tidak masuk akal; ${M.TWO.claim} jam berada di dalamnya, jadi masuk akal tetapi belum terbukti.`, facts: () => [['0', 'outside'], [`${M.TWO.claim} h`, 'inside']] },
  tcurve2: { text: `Distribusi t dengan df = ${TT.df.toFixed(1)}, dari rumus dua sampel.`, facts: () => [['df', TT.df.toFixed(1)], ["df konservatif", `${TT.dfc}`]] },
  pval2: { text: "Posisi t dua sampel, dan nilai p: luas daerah di atasnya, karena Hₐ adalah μ_A − μ_B > 0.", facts: () => [['t', f(M.T2)], ['p-value', p3(M.P2)], ["dengan df = " + TT.dfc, p3(M.P2C)]] },
  tree: { text: "Pertanyaan-pertanyaan yang menentukan prosedur: jenis data apa (sehingga parameter apa), lalu bagaimana data diperoleh.", facts: () => [['quantitative', "rata-rata, t"], ['categorical', "proporsi, z"]] },
  path: { text: "Jalur yang ditempuh contoh ini melalui pertanyaan-pertanyaan tersebut, berakhir pada prosedurnya.", facts: s => { const { k } = M.chooseAt(M.clk(s, 'choose')); return [['example', M.CHOOSE.ex[k][0]], ['procedure', M.NODE[M.CHOOSE.ex[k][1][2]]]]; } },
};
