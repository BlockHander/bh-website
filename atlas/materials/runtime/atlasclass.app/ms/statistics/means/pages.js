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
    kicker: "Bab 7", title: "Inferens untuk min", sub: "Prosedur t bagi μ",
    body: `
      <p class="lede">Min sampel ialah anggaran yang baik bagi min populasi, tetapi hanya suatu anggaran. Inferens untuk min menyatakan sebaik mana anggaran itu, dengan hanya menggunakan sampel.</p>
      <p>Rajah ini ialah simulasi, jadi kali ini kebenarannya diketahui: populasi dengan min <i>μ</i> = ${M.CAP.mu} dan sisihan piawai ${M.CAP.sigma}. Berulang kali satu sampel rawak bersaiz ${M.CAP.n} dipilih, dan daripada setiap sampel sahaja suatu selang dibina, <i>x̄</i> ± <i>t</i>*·<i>s</i>/√<i>n</i>.</p>
      <p>Selang-selang itu berubah mengikut sampelnya. ${M.CAP_HITS} daripada ${M.CAP.reps} selang ini memuatkan <i>μ</i>; yang tersasar berwarna merah. Dalam jangka panjang ${M.CAP.C * 100}% daripadanya memuatkannya, dan itulah maksud “yakin 95%”.</p>
      <p>Bab ini: mengapa <i>t</i> dan bukan <i>z</i> (7.1); selang keyakinan dan ujian keertian untuk satu min (7.2–7.5), termasuk data berpasangan; perkara yang sama untuk beza dua min (7.6–7.9); dan cara memilih prosedur (7.10).</p>`,
    cam: { target: [ST.cap + 0.3, 0.1, 0], az: 0, el: 3, dist: 34 }, lit: 'intervals', look: {}, scene: 'cap',
    fig: "Dua puluh sampel, dua puluh selang",
  },
  {
    kicker: '7.1', title: "Taburan t", sub: "perlukah saya risau tentang ralat?",
    body: `
      <p class="lede">Untuk memiawaikan <i>x̄</i> kita memerlukan <i>σ</i>, yang hampir tidak pernah kita ketahui. Menggantikannya dengan <i>s</i> sampel memberikan statistik yang lebih bervariasi daripada <i>z</i>: ia mempunyai <b>taburan <i>t</i></b>.</p>
      <p>Bagi sampel rawak, <i>x̄</i> mempunyai min <i>μ</i> dan sisihan piawai <i>σ</i>/√<i>n</i>. Dengan <i>s</i> menggantikan <i>σ</i>, <b>ralat piawai</b> bagi <i>x̄</i> ialah <i>s</i>/√<i>n</i>, dan</p>
      <div class="eq">${tex(String.raw`t = \frac{${xb} - \mu}{s/\sqrt{n}}, \qquad df = n - 1`)}</div>
      <p><i>s</i> juga berubah daripada sampel ke sampel, dan dalam sampel kecil ia selalunya terlalu kecil, maka <i>t</i> jatuh jauh daripada 0 lebih kerap berbanding <i>z</i>. Taburan <i>t</i> berpusat pada 0, simetri dan berbentuk loceng, dengan <b>ekor lebih tebal</b> daripada taburan normal piawai. <b>Darjah kebebasan</b> menentukan bentuknya: apabila <i>df</i> bertambah, <i>s</i> menganggar <i>σ</i> dengan lebih baik dan lengkung menghampiri taburan normal.</p>
      <table class="data">
        <tr><th><i>df</i></th>${M.TTABLE.map(([d]) => `<td>${d}</td>`).join('')}<td>∞ (<i>z</i>)</td></tr>
        <tr><th><i>t</i>* untuk 95%</th>${M.TTABLE.map(([, t]) => `<td>${t.toFixed(3)}</td>`).join('')}<td>${M.Z95.toFixed(3)}</td></tr>
      </table>
      <p>Dalam rajah: dengan <i>df</i> = 4, P(|<i>t</i>| > ${M.TD.beyond}) = ${M.tailBeyond(M.TD.beyond, 4).toFixed(3)}, berbanding ${M.normBeyond(M.TD.beyond).toFixed(3)} bagi <i>z</i>. Jika <i>z</i>* = ${M.Z95.toFixed(2)} digunakan dengan sampel kecil, selang yang diperoleh terlalu sempit: ia memerangkap <i>μ</i> kurang kerap daripada yang dituntut. <i>t</i>* membetulkannya.</p>
      <p><b>Ralat sentiasa mungkin berlaku.</b> Suatu selang mungkin terlepas <i>μ</i>; suatu ujian mungkin menolak hipotesis nol yang benar (ralat Jenis I) atau gagal menolak yang palsu (Jenis II). Kaedah ini memberitahu seberapa kerap, bukan sama ada kali ini berlaku.</p>
    `,
    cam: { target: [ST.tdist, 0.1, 0], az: 0, el: 3, dist: 34 }, lit: 'tails', look: {}, scene: 'tdist',
    fig: "Hujung lebih tebal daripada taburan normal",
  },
  {
    kicker: '7.2', title: "Selang keyakinan bagi μ", sub: "statistik ± (nilai genting)(ralat piawai)",
    body: `
      <p class="lede"><b>Selang <i>t</i> satu sampel</b> menganggar min populasi <i>μ</i> daripada satu sampel rawak.</p>
      <p>Sebuah mesin kopi ditetapkan untuk menuang ${F.mu0} mL. Sampel rawak ${F.n} cawan (mL):</p>
      <table class="data">${FILL_ROWS.map(r => `<tr>${row(r)}</tr>`).join('')}</table>
      <p><i>x̄</i> = ${f(O.xbar)} mL, <i>s</i> = ${f(O.s)} mL. Dengan <i>df</i> = ${O.df}, <i>t</i>* = ${O.ts.toFixed(3)} untuk keyakinan 95%.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}${xb} \pm t^*\frac{s}{\sqrt{n}} &= ${f(O.xbar)} \pm ${O.ts.toFixed(3)}\cdot\frac{${f(O.s)}}{\sqrt{${F.n}}} \\ &= ${f(O.xbar)} \pm ${f(O.me)} \\ &= (${f(O.lo)},\ ${f(O.hi)})\ \text{mL}\end{aligned}`)}</div>
      <p>Dalam rajah, bola biru ialah <i>x̄</i>, rod gelap ialah satu ralat piawai ke setiap arah, rod merah ialah keseluruhan selang: <i>t</i>* ralat piawai ke setiap arah.</p>
      <p><b>Tafsirkan dalam konteks:</b> kita 95% yakin bahawa selang daripada ${f(O.lo)} hingga ${f(O.hi)} mL memerangkap min sebenar isi padu semua cawan yang dituang oleh mesin ini.</p>
      <p><b>Margin ralat</b>, <i>t</i>*·<i>s</i>/√<i>n</i>, bertambah dengan aras keyakinan (90%: ±${f(M.ONE90.me)}; 99%: ±${f(M.ONE99.me)}) dan mengecil apabila <i>n</i> bertambah, seperti 1/√<i>n</i>: sampel empat kali ganda, margin separuh.</p>
    `,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'ci1', look: {}, scene: 'one',
    fig: "x̄ ± t* ralat piawai",
  },
  {
    kicker: '7.2', title: "Menyemak syarat", sub: "rawak, 10%, dan normal atau sampel besar",
    body: `
      <p class="lede">Selang atau ujian <i>t</i> hanya boleh dipercayai apabila tiga syarat dipenuhi. Nyatakan setiap satu, dalam konteks, sebelum mengira.</p>
      <p><b>Rawak.</b> Data datang daripada sampel rawak atau eksperimen terawak.</p>
      <p><b>10%.</b> Apabila mensampel tanpa pengembalian, <i>n</i> ≤ 10% daripada populasi, supaya cerapan hampir tak bersandar.</p>
      <p><b>Normal/Sampel besar.</b> Populasi lebih kurang normal, atau <i>n</i> ≥ 30. Jika <i>n</i> < 30 dan bentuk populasi tidak diketahui, lukis graf sampel: tidak boleh ada kepencongan yang kuat dan tiada data terpencil.</p>
      <p>Rajah menunjukkan tiga sampel pada satu skala.</p>
      <table class="data">
        <tr><th></th><th><i>n</i></th><th>sampel</th><th>Normal/Besar?</th></tr>
        <tr><td>A</td><td>${M.COND.A.length}</td><td>lebih kurang simetri, tiada data terpencil</td><td>ya</td></tr>
        <tr><td>B</td><td>${M.COND.B.length}</td><td>sangat condong ke kanan, ${nOut} data terpencil</td><td>tidak</td></tr>
        <tr><td>C</td><td>${M.COND.C.length}</td><td>condong ke kanan</td><td>ya, <i>n</i> ≥ 30</td></tr>
      </table>
      <p>Dalam B, <i>Q</i><sub>1</sub> = ${f(M.COND_5.q1)} dan <i>Q</i><sub>3</sub> = ${f(M.COND_5.q3)}, maka apa-apa nilai di atas ${f(M.COND_5.q3)} + 1.5(${f(M.COND_F.iqr)}) = ${f(M.COND_F.hi)} ialah data terpencil: ${M.COND_OUT.map(v => f(v, 1)).join(', ')} ialah data terpencil. Dengan hanya ${M.COND.B.length} nilai, <i>x̄</i> dan <i>s</i> terpengaruh olehnya, dan prosedur <i>t</i> tidak selamat. C juga condong, tetapi dengan ${M.COND.C.length} nilai, teorem had memusat menjadikan taburan pensampelan <i>x̄</i> hampir normal.</p>
      <p>Bagi cawan kopi, ${F.n} < 30, tetapi plot titiknya tidak menunjukkan kepencongan kuat atau data terpencil, maka selang dalam 7.2 kekal sah.</p>
    `,
    cam: { target: [ST.cond, 0.5, 0], az: 0, el: 3, dist: 32 }, lit: 'skewed', look: {}, scene: 'cond',
    fig: "Sampel yang manakah boleh dikendalikan oleh t?",
  },
  {
    kicker: '7.3', title: "Mewajarkan suatu tuntutan dengan selang", sub: "nilai munasabah bagi μ",
    body: `
      <p class="lede">Selang keyakinan memberikan nilai <i>μ</i> yang munasabah. Nilai yang dituntut di luar selang tidak munasabah; nilai di dalamnya munasabah, tetapi tidak terbukti.</p>
      <p>Pembuat mesin mendakwa ia menuang ${F.mu0} mL secara purata. Selang 95%, ${f(O.lo)} hingga ${f(O.hi)} mL, tidak mengandungi ${F.mu0} (garis biru). Setiap nilai yang munasabah berada di bawahnya: selang ini memberikan bukti meyakinkan bahawa mesin menuang kurang daripada ${F.mu0} mL secara purata.</p>
      <p>Pada keyakinan 99%, selangnya ialah ${f(M.ONE99.lo)} hingga ${f(M.ONE99.hi)} mL. Ia mengandungi ${F.mu0}, maka pada aras ini dakwaan itu munasabah. Keyakinan lebih tinggi bermakna selang lebih lebar, dan lebih sedikit nilai disingkirkan.</p>
      <p><b>Maksud “95% yakin”.</b> Kaedah ini memerangkap <i>μ</i> dalam 95% daripada semua sampel rawak yang mungkin, seperti dalam rajah pembukaan. Selang ini sama ada memerangkap <i>μ</i> atau tidak; kita tidak tahu yang mana.</p>
      <p><b>Kesilapan lazim.</b></p>
      <ul>
        <li>“Terdapat kebarangkalian 95% bahawa <i>μ</i> berada antara ${f(O.lo)} dengan ${f(O.hi)}.” Salah: <i>μ</i> tetap; kebarangkalian itu milik kaedah.</li>
        <li>“95% cawan memuatkan antara ${f(O.lo)} dengan ${f(O.hi)} mL.” Salah: selang ini untuk <i>min</i>, bukan untuk cawan tunggal, yang jauh lebih bervariasi.</li>
        <li>“250 berada dalam selang 99%, jadi min ialah 250.” Salah: ia hanyalah satu daripada banyak nilai yang munasabah.</li>
      </ul>
    `,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'mu0', look: {}, scene: 'one',
    fig: "Adakah 250 min yang munasabah?",
  },
  {
    kicker: '7.4', title: "Menyediakan ujian bagi μ", sub: "hipotesis tentang min populasi",
    body: `
      <p class="lede"><b>Ujian <i>t</i> satu sampel</b> menyoal sama ada sampel memberikan bukti meyakinkan terhadap nilai tuntutan <i>μ</i><sub>0</sub> bagi min populasi.</p>
      <p>Seorang pemeriksa kualiti menyemak sama ada mesin tersasar daripada sasaran, ke mana-mana arah:</p>
      <div class="eq">${tex(String.raw`H_0\!: \mu = ${F.mu0} \qquad H_a\!: \mu \ne ${F.mu0}`)}</div>
      <p>dengan <i>μ</i> ialah min sebenar isi padu, dalam mL, bagi semua cawan yang dituang oleh mesin. Hipotesis adalah tentang parameter <i>μ</i>, tidak pernah tentang <i>x̄</i>, dan dipilih sebelum melihat data. Jika hanya pengisian kurang yang penting, <i>H</i><sub>a</sub>: <i>μ</i> < ${F.mu0} ialah hipotesis satu hujung.</p>
      <p>Aras keertian, <i>α</i> = 0.05, juga dipilih terlebih dahulu: ia ialah kebarangkalian ralat Jenis I, iaitu menolak <i>H</i><sub>0</sub> apabila ia benar.</p>
      <p>Syaratnya sama seperti untuk selang: sampel rawak; ${F.n} cawan kurang daripada 10% semua cawan yang dituang; tiada kepencongan kuat atau data terpencil dalam sampel, kerana ${F.n} < 30.</p>
      <p>Soalan yang dijawab oleh ujian: min sampel, ${f(O.xbar)} mL (biru), berada di bawah ${F.mu0}. Adakah ia cukup jauh di bawah, dikira dalam ralat piawai, sehingga kebetulan sahaja penjelasan yang tidak mungkin?</p>
    `,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'xbar1', look: {}, scene: 'one',
    fig: "Sejauh manakah x̄ daripada 250?",
  },
  {
    kicker: '7.5', title: "Menjalankan ujian bagi μ", sub: "statistik t dan nilai p-nya",
    body: `
      <p class="lede">Statistik ujian mengira berapa ralat piawai <i>x̄</i> daripada <i>μ</i><sub>0</sub>. <b>Nilai p</b> ialah kebarangkalian mendapat keputusan sekurang-kurangnya seekstrem itu jika <i>H</i><sub>0</sub> benar.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${xb} - \mu_0}{s/\sqrt{n}} = \frac{${f(O.xbar)} - ${F.mu0}}{${f(O.s)}/\sqrt{${F.n}}} \\ &= ${f(M.T1)}, \quad df = ${O.df}\end{aligned}`)}</div>
      <p>Bagi <i>H</i><sub>a</sub>: <i>μ</i> ≠ ${F.mu0} kedua-dua ekor dikira (merah): nilai p = 2P(<i>t</i> ≤ ${f(M.T1)}) = ${p3(M.P1)}.</p>
      <p><b>Buat kesimpulan dalam konteks.</b> Oleh sebab ${p3(M.P1)} < <i>α</i> = 0.05, kita menolak <i>H</i><sub>0</sub>. Terdapat bukti meyakinkan bahawa min sebenar isi padu semua cawan yang dituang oleh mesin ini bukan ${F.mu0} mL.</p>
      <p><b>Tafsirkan nilai p:</b> dengan andaian min sebenar ialah ${F.mu0} mL, terdapat kebarangkalian ${p3(M.P1)} untuk mendapat min sampel sekurang-kurangnya sejauh ${F.mu0} seperti ${f(O.xbar)} mL, ke mana-mana arah, secara kebetulan sahaja dalam sampel rawak ${F.n} cawan.</p>
      <p>Ujian ini selaras dengan selang 95% dalam 7.3, yang mengecualikan ${F.mu0}: ujian dua hujung pada <i>α</i> = 0.05 menolak tepat nilai yang dikecualikan oleh selang 95%. Pada <i>α</i> = 0.01 kita tidak akan menolak, kerana ${F.mu0} berada dalam selang 99%.</p>
      <p>Gagal menolak tidak pernah menunjukkan <i>H</i><sub>0</sub> benar; ia hanya bermakna bukti tidak meyakinkan.</p>
    `,
    cam: { target: [ST.one + 5.5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'pval1', look: {}, scene: 'one',
    fig: "Nilai p: kedua-dua hujung",
  },
  {
    kicker: '7.5', title: "Data berpasangan", sub: "satu sampel perbezaan",
    body: `
      <p class="lede">Apabila setiap individu diukur dua kali, atau individu datang dalam pasangan sepadan, analisis <b>beza</b>nya: beza itu ialah satu sampel, dan tatacara <i>t</i> satu sampel boleh digunakan padanya.</p>
      <p>${M.PAIR.n} pelajar yang dipilih secara rawak mengambil ujian kelajuan membaca (perkataan seminit) sebelum dan selepas satu kursus pendek. Dalam rajah, setiap pelajar ialah satu rod yang menyambungkan sebelum (kelabu) kepada selepas (hitam). Rod-rod itu menggelongsor supaya bermula pada 0, dan panjangnya ialah beza <i>d</i> = selepas − sebelum:</p>
      <table class="data">
        <tr><th>sebelum</th>${M.BEFORE.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><th>selepas</th>${M.AFTER.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><th><i>d</i></th>${M.DIFF.map(v => `<td>${f(v, 0)}</td>`).join('')}</tr>
      </table>
      <p><i>x̄</i><sub><i>d</i></sub> = ${f(PD.xbar)}, <i>s</i><sub><i>d</i></sub> = ${f(PD.s)}. Uji <i>H</i><sub>0</sub>: <i>μ</i><sub><i>d</i></sub> = 0 terhadap <i>H</i><sub>a</sub>: <i>μ</i><sub><i>d</i></sub> > 0, dengan <i>μ</i><sub><i>d</i></sub> ialah min pertambahan sebenar bagi pelajar seperti ini.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${xb}_d - 0}{s_d/\sqrt{n}} = \frac{${f(PD.xbar)}}{${f(PD.s)}/\sqrt{${PD.n}}} \\ &= ${f(M.T_PAIR)}, \quad df = ${PD.df}\end{aligned}`)}</div>
      <p>nilai p = ${p3(M.P_PAIR)}: bukti meyakinkan bahawa kursus itu meningkatkan min kelajuan membaca. Selang keyakinan 95% bagi <i>μ</i><sub><i>d</i></sub> ialah ${f(PD.lo)} hingga ${f(PD.hi)} perkataan seminit (merah).</p>
      <p>Syarat diperiksa pada beza: sampel rawak, ${PD.n} < 10% daripada semua pelajar seperti ini, dan, kerana ${PD.n} < 30, plot titik bagi beza tanpa pencong kuat atau data terpencil.</p>`,
    cam: { target: [ST.paired - 0.3, 0.7, 0], az: 0, el: 3, dist: 48 }, lit: 'diffs', look: {}, scene: 'paired',
    fig: "Pasangan menjadi perbezaan",
  },
  {
    kicker: '7.6', title: "Selang keyakinan bagi μ₁ − μ₂", sub: "dua sampel tak bersandar",
    body: `
      <p class="lede">Untuk membandingkan min dua populasi (atau dua rawatan), gunakan <b>selang <i>t</i> dua sampel</b> bagi <i>μ</i><sub>1</sub> − <i>μ</i><sub>2</sub>.</p>
      <p>Seorang penilai menguji sampel rawak dua jenama bateri dalam lampu suluh yang sama (jam cahaya):</p>
      <table class="data">
        <tr><th></th><th><i>n</i></th><th><i>x̄</i> (j)</th><th><i>s</i> (j)</th></tr>
        <tr><td>jenama A</td><td>${A.n}</td><td>${f(A.xbar)}</td><td>${f(A.s)}</td></tr>
        <tr><td>jenama B</td><td>${B.n}</td><td>${f(B.xbar)}</td><td>${f(B.s)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}SE &= \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}} \\ &= \sqrt{\frac{${f(A.s)}^2}{${A.n}} + \frac{${f(B.s)}^2}{${B.n}}} = ${TT.se.toFixed(3)} \\[4pt] &(${xb}_1 - ${xb}_2) \pm t^*\,SE \\ &= ${f(TT.d)} \pm ${TT.ts.toFixed(3)}(${TT.se.toFixed(3)}) \\ &= (${f(TT.lo)},\ ${f(TT.hi)})\ \text{h}\end{aligned}`)}</div>
      <p><b>Darjah kebebasan.</b> Teknologi menggunakan formula yang memberikan di sini <i>df</i> = ${TT.df.toFixed(1)}, jadi <i>t</i>* = ${TT.ts.toFixed(3)}. Tanpanya, pilihan konservatif ialah <i>n</i> − 1 yang lebih kecil = ${TT.dfc}, <i>t</i>* = ${TT.tsc.toFixed(3)}: selang yang sedikit lebih lebar, (${f(M.CI_C[0])}, ${f(M.CI_C[1])}). Nyatakan yang mana satu anda gunakan.</p>
      <p><b>Syarat:</b> dua sampel rawak tak bersandar (atau dua kumpulan yang dibentuk melalui penugasan rawak); setiap <i>n</i> ≤ 10% daripada populasinya; setiap <i>n</i> ≥ 30, atau kedua-dua sampel tidak menunjukkan pencong kuat atau data terpencil.</p>
      <p><b>Tafsir:</b> kita 95% yakin bahawa selang daripada ${f(TT.lo)} hingga ${f(TT.hi)} jam merangkumi beza sebenar min hayat bateri, jenama A tolak jenama B.</p>`,
    cam: { target: [ST.two - 4, 0.6, 0], az: 0, el: 3, dist: 31 }, lit: 'diffCI', look: {}, scene: 'two',
    fig: "Dua sampel, satu perbezaan",
  },
  {
    kicker: '7.7', title: "Mewajarkan tuntutan tentang μ₁ − μ₂", sub: "di manakah kedudukan 0?",
    body: `
      <p class="lede">Bagi beza min, nilai yang dicari biasanya 0: tiada beza. Jika 0 berada di luar selang, selang itu memberikan bukti meyakinkan tentang adanya beza.</p>
      <p><b>Tuntutan 1: jenama A tahan lebih lama secara purata.</b> Setiap nilai dalam ${f(TT.lo)} hingga ${f(TT.hi)} jam adalah positif, jadi 0 tidak munasabah: terdapat bukti meyakinkan bahawa <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> > 0, iaitu jenama A tahan lebih lama secara purata.</p>
      <p><b>Tuntutan 2: jenama A tahan sekurang-kurangnya ${M.TWO.claim} jam lebih lama secara purata.</b> ${M.TWO.claim} berada dalam selang, jadi ia munasabah, tetapi begitu juga nilai yang jauh lebih rendah, sehingga ${f(TT.lo)}. Selang itu tidak memberikan bukti meyakinkan untuk tuntutan ini (dan tidak juga menentangnya).</p>
      <p>Baca tanda bersama tertib penolakan. A − B daripada ${f(TT.lo)} hingga ${f(TT.hi)} ialah pernyataan yang sama dengan B − A daripada ${f(-TT.hi)} hingga ${f(-TT.lo)}.</p>
      <p>Kesimpulan itu adalah tentang min populasi yang disampel. Jika data datang daripada eksperimen rawak, ia juga tentang sebab dan akibat; daripada sampel rawak, tidak.</p>`,
    cam: { target: [ST.two - 4, -0.8, 0], az: 0, el: 3, dist: 27 }, lit: 'claims2', look: {}, scene: 'two',
    fig: "0 di luar; 2 di dalam",
  },
  {
    kicker: '7.8', title: "Menyediakan ujian bagi μ₁ − μ₂", sub: "berpasangan atau dua sampel?",
    body: `
      <p class="lede">Mula-mula tentukan bagaimana data dihasilkan. Dua ukuran pada setiap individu, atau pasangan sepadan, memerlukan <b>ujian <i>t</i> berpasangan</b> pada beza; dua kumpulan tak bersandar memerlukan <b>ujian <i>t</i> dua sampel</b>.</p>
      <p>Untuk dua kumpulan tak bersandar:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&H_0\!: \mu_1 - \mu_2 = 0 \\ &H_a\!: \mu_1 - \mu_2 > 0,\ < 0 \text{ or } \ne 0\end{aligned}`)}</div>
      <p>dengan mentakrifkan <i>μ</i><sub>1</sub> dan <i>μ</i><sub>2</sub> dalam konteks dan menyatakan yang mana ditolak daripada yang mana. Untuk pasangan, parameternya ialah beza min tunggal <i>μ</i><sub><i>d</i></sub>.</p>
      <p><b>Mengapa ini penting.</b> Kelajuan membaca dalam 7.5, yang tersalah dianggap sebagai dua sampel tak bersandar:</p>
      <table class="data">
        <tr><th></th><th><i>SE</i></th><th><i>t</i></th><th>nilai p</th></tr>
        <tr><td>berpasangan (betul)</td><td>${f(PD.se)}</td><td>${f(M.T_PAIR)}</td><td>${p3(M.P_PAIR)}</td></tr>
        <tr><td>dua sampel (salah)</td><td>${f(W.se)}</td><td>${f(M.T_WRONG)}</td><td>${p3(M.P_WRONG)}</td></tr>
      </table>
      <p>Min sama, beza sama ${f(W.d)}. Tetapi pelajar berbeza antara satu sama lain jauh lebih banyak (<i>s</i> ≈ ${f(W.B.s, 0)} perkataan seminit) berbanding perubahan pada mana-mana seorang pelajar (<i>s</i><sub><i>d</i></sub> = ${f(PD.s)}). Analisis dua sampel menganggap semua serakan antara pelajar itu sebagai hingar; pemasangan berpasangan menyingkirkannya. Dalam rajah, selang biru ialah analisis yang salah, selang merah yang betul.</p>
      <p>Tatacara dua sampel juga memerlukan kumpulan yang tak bersandar, dan skor sebelum dan selepas bagi seorang pelajar tidak bersandar.</p>`,
    cam: { target: [ST.paired - 0.3, 0.7, 0], az: 0, el: 3, dist: 48 }, lit: 'twoCI', look: {}, scene: 'paired',
    fig: "Data yang sama, dua analisis",
  },
  {
    kicker: '7.9', title: "Menjalankan ujian bagi μ₁ − μ₂", sub: "ujian t dua sampel",
    body: `
      <p class="lede">Statistik ujian ialah beza min sampel, tolak nilainya di bawah <i>H</i><sub>0</sub>, dikira dalam ralat piawai.</p>
      <p>Penilai dalam 7.6 bertanya terlebih dahulu sama ada jenama A tahan lebih lama. <i>H</i><sub>0</sub>: <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> = 0, <i>H</i><sub>a</sub>: <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> > 0, dengan setiap <i>μ</i> ialah min hayat sebenar jenama itu dalam lampu suluh ini, pada <i>α</i> = 0.05.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{(${xb}_A - ${xb}_B) - 0}{\sqrt{\dfrac{s_A^2}{n_A} + \dfrac{s_B^2}{n_B}}} \\ &= \frac{${f(A.xbar)} - ${f(B.xbar)}}{${TT.se.toFixed(3)}} = ${f(M.T2)}\end{aligned}`)}</div>
      <p>Dengan <i>df</i> = ${TT.df.toFixed(1)} (teknologi), nilai p ialah P(<i>t</i> ≥ ${f(M.T2)}) = ${p3(M.P2)}, iaitu ekor merah (dibesarkan di sudut); dengan <i>df</i> = ${TT.dfc} yang konservatif ia ialah ${p3(M.P2C)}. Kedua-duanya kurang daripada 0.05.</p>
      <p><b>Simpulkan:</b> tolak <i>H</i><sub>0</sub>. Terdapat bukti meyakinkan bahawa bateri jenama A tahan lebih lama secara purata berbanding jenama B dalam lampu suluh ini.</p>
      <p>Jangan kumpulkan dua sisihan piawai: kursus AP menggunakan ralat piawai tak terkumpul di atas. Dan jangan jalankan dua ujian satu sampel lalu membandingkannya: soalannya tentang beza, jadi tatacaranya juga mesti begitu.</p>`,
    cam: { target: [ST.two + 7, 0.6, 0], az: 0, el: 3, dist: 28 }, lit: 'pval2', look: {}, scene: 'two',
    fig: "Adakah A lebih tahan lama?",
  },
  {
    kicker: '7.10', title: "Memilih prosedur", sub: "memilih, melaksanakan dan menyampaikan",
    body: `
      <p class="lede">Kebanyakan kerja terletak pada pilihan. Tanya, mengikut tertib: parameter jenis apa, berapa banyak sampel, dan anggaran atau ujian?</p>
      <p><b>Min atau perkadaran?</b> Data kuantitatif (satu ukuran bagi setiap individu) membawa kepada min <i>μ</i> dan <i>t</i>. Data kategori (ya atau tidak) membawa kepada perkadaran <i>p</i> dan <i>z</i> (Bab 6). Min menggunakan <i>t</i> kerana <i>σ</i> dianggar oleh <i>s</i>.</p>
      <p><b>Satu sampel, berpasangan, atau dua sampel?</b> Data berpasangan ialah satu sampel beza. Dua sampel tak bersandar, atau dua kumpulan rawatan, menggunakan tatacara dua sampel.</p>
      <p><b>Selang atau ujian?</b> “Anggarkan” atau “berapa banyak” memerlukan selang; “adakah terdapat bukti meyakinkan” memerlukan ujian.</p>
      <table class="data">
        <tr><th>tatacara</th><th>ralat piawai</th><th><i>df</i></th></tr>
        <tr><td><i>t</i> satu sampel</td><td><i>s</i>/√<i>n</i></td><td><i>n</i> − 1</td></tr>
        <tr><td><i>t</i> berpasangan</td><td><i>s</i><sub><i>d</i></sub>/√<i>n</i></td><td><i>n</i> − 1 (pasangan)</td></tr>
        <tr><td><i>t</i> dua sampel</td><td>√(<i>s</i><sub>1</sub><sup>2</sup>/<i>n</i><sub>1</sub> + <i>s</i><sub>2</sub><sup>2</sup>/<i>n</i><sub>2</sub>)</td><td>teknologi, atau <i>n</i> − 1 yang lebih kecil</td></tr>
      </table>
      <p><b>Kemudian sampaikan</b>, dalam empat langkah: <b>Nyatakan</b> parameter dan hipotesis (atau aras keyakinan) dalam konteks; <b>Rancang</b>: namakan tatacara dan semak rawak, 10% dan sampel normal/besar; <b>Laksana</b>: statistik, <i>df</i> dan nilai p atau selang; <b>Simpulkan</b> dalam konteks, dikaitkan dengan <i>α</i>, tanpa mendakwa lebih daripada yang dibenarkan oleh reka bentuk.</p>`,
    cam: { target: [ST.choose + 0.6, 1.6, 0], az: 0, el: 3, dist: 45 }, lit: 'path', look: {}, scene: 'choose',
    fig: "Prosedur yang mana?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cap = s => M.capAt(M.clk(s, 'cap'));
const df = s => M.dfAt(M.clk(s, 'tdist'));
export const PLATES = {
  pop: { text: `Populasi, yang diketahui hanya kerana ini simulasi: normal, min ${M.CAP.mu}, sisihan piawai ${M.CAP.sigma}. Dalam kehidupan sebenar, inilah perkara yang tidak dapat kita lihat.`, facts: () => [['μ', `${M.CAP.mu}`], ['σ', `${M.CAP.sigma}`]] },
  sample0: { text: `Satu sampel rawak bersaiz ${M.CAP.n} daripada populasi, dan minnya x̄ (biru). Setiap sampel baharu mempunyai x̄ dan s yang berbeza.`,
    facts: s => { const a = cap(s), c = M.CAPS[Math.min(a.k, M.CAP.reps - 1)]; return [['sample', `${Math.min(a.k, M.CAP.reps - 1) + 1}`], ['x̄', f(c.xbar)], ['s', f(c.s)]]; } },
  intervals: { text: `Satu selang t 95% bagi setiap sampel, x̄ ± t*·s/√n dengan t* = ${M.CAPS[0].ts.toFixed(3)} (df = ${M.CAP.n - 1}). Yang hitam merangkumi μ, yang merah terlepas. Dalam banyak sampel, 95% merangkumnya.`,
    facts: s => { const a = cap(s), hit = M.CAPS.slice(0, a.done).filter(c => c.hit).length; return [['intervals', `${a.done}`], ["merangkumi μ", `${hit}`], ['miss', `${a.done - hit}`]]; } },
  mu: { text: "Min populasi μ, parameter yang cuba dirangkumi oleh setiap selang. Ia tidak bergerak; selang-selang itulah yang bergerak.", facts: () => [['μ', `${M.CAP.mu}`]] },
  normal: { text: "Lengkung normal piawai: taburan bagi z = (x̄ − μ)/(σ/√n), apabila σ diketahui.", facts: () => [['P(|z| > 2)', M.normBeyond(2).toFixed(3)], ["z* (95%)", M.Z95.toFixed(3)]] },
  tcurve: { text: "Taburan t dengan darjah kebebasan semasa: berpusat pada 0, simetri, dengan ekor lebih tebal daripada normal. Apabila df bertambah, ia menghampiri normal.",
    facts: s => { const d = df(s); return [['df', d < 10 ? d.toFixed(1) : d.toFixed(0)], ['P(|t| > 2)', M.tailBeyond(2, d).toFixed(3)]]; } },
  tails: { text: "5% luar: melebihi ±t*. Dengan darjah kebebasan yang sedikit, t* jauh ke luar; apabila df bertambah, ia menghampiri z* = 1.96.",
    facts: s => { const d = df(s); return [['df', d < 10 ? d.toFixed(1) : d.toFixed(0)], ["t* (95%)", M.tStarOf(d).toFixed(3)], ['z*', M.Z95.toFixed(3)]]; } },
  symm: { text: `Sampel A: ${M.COND.A.length} nilai, kira-kira simetri, tiada data terpencil. Kecil, tetapi tatacara t selamat digunakan.`, facts: () => [['n', `${M.COND.A.length}`], ['Normal/Large', 'met']] },
  skewed: { text: `Sampel B: hanya ${M.COND.B.length} nilai, kepencongan positif yang kuat, dengan satu pencilan (merah) melebihi Q₃ + 1.5·IQR. Syarat Normal/Sampel Besar tidak dipenuhi: jangan guna t.`,
    facts: () => [["Q₁, Q₃", `${f(M.COND_5.q1)}, ${f(M.COND_5.q3)}`], ["pagar atas", f(M.COND_F.hi)], ['outlier', M.COND_OUT.map(v => f(v, 1)).join(', ')]] },
  large: { text: `Sampel C: juga pencong ke kanan, tetapi n = ${M.COND.C.length} ≥ 30, jadi taburan pensampelan bagi x̄ hampir normal (teorem had pusat).`, facts: () => [['n', `${M.COND.C.length}`], ['Normal/Large', 'met']] },
  sample1: { text: `${F.n} cawan daripada mesin itu, dipilih secara rawak: isi padu dalam mL.`, facts: () => [['n', `${F.n}`], ['x̄', `${f(O.xbar)} mL`], ['s', `${f(O.s)} mL`]] },
  xbar1: { text: "Min sampel x̄: anggaran titik bagi μ, dan pusat selang itu.", facts: () => [['x̄', `${f(O.xbar)} mL`], ["SE = s/√n", `${O.se.toFixed(3)} mL`], ["x̄ − 250", `${f(O.xbar - F.mu0)} mL`]] },
  ci1: { text: `Selang keyakinan 95%: x̄ ± t*·SE. Rod gelap ialah satu SE ke setiap arah; rod merah ialah t* = ${O.ts.toFixed(3)} SE ke setiap arah.`, facts: () => [['SE', `${O.se.toFixed(3)} mL`], ['t*', O.ts.toFixed(3)], ['margin', `${f(O.me)} mL`], ['interval', `${f(O.lo)} to ${f(O.hi)}`]] },
  mu0: { text: `Min yang dituntut, ${F.mu0} mL. Nilai ini terletak di luar selang 95%, jadi ia bukan nilai μ yang munasabah.`, facts: () => [['μ₀', `${F.mu0} mL`], ["SK 95%", `${f(O.lo)} to ${f(O.hi)}`], ["SK 99%", `${f(M.ONE99.lo)} to ${f(M.ONE99.hi)}`]] },
  tcurve1: { text: `Taburan t dengan df = ${O.df}: bagaimana t = (x̄ − ${F.mu0})/SE berubah dari satu sampel ke sampel lain jika μ benar-benar ${F.mu0}.`, facts: () => [['df', `${O.df}`]] },
  pval1: { text: "Di mana t sampel ini jatuh, dan nilai p: luas di luarnya pada kedua-dua hujung, kerana Hₐ ialah dua hala.", facts: () => [['t', f(M.T1)], ['p-value', p3(M.P1)], ['α', '0.05']] },
  pairs: { text: "Setiap rod ialah seorang pelajar: sebelum (kelabu) dan selepas (hitam). Pelajar sangat berbeza antara satu sama lain; setiap orang berubah sedikit.", facts: () => [['students', `${PD.n}`], ["SD sebelum", f(W.B.s)], ["SD selepas", f(W.A.s)]] },
  diffs: { text: "Rod yang sama, setiap satu digelongsor supaya bermula pada 0: panjangnya ialah perbezaan pelajar itu, selepas − sebelum. Perbezaan ini ialah satu sampel yang dianalisis.", facts: () => [['x̄_d', f(PD.xbar)], ['s_d', f(PD.s)], ['t', f(M.T_PAIR)], ['p-value', p3(M.P_PAIR)]] },
  pairedCI: { text: "Selang keyakinan 95% berpasangan bagi min perbezaan μ_d. 0 jauh di luarnya.", facts: () => [['interval', `${f(PD.lo)} to ${f(PD.hi)}`], ['SE', f(PD.se)]] },
  twoCI: { text: "Analisis yang salah: data yang sama sebagai dua sampel tak bersandar. Ralat piawainya membawa semua serakan antara pelajar, jadi selangnya lebar dan merangkumi 0.", facts: () => [['interval', `${f(W.lo)} to ${f(W.hi)}`], ['SE', f(W.se)], ['p-value', p3(M.P_WRONG)]] },
  brandA: { text: `Hayat bateri bagi ${A.n} bateri jenama A, dan min mereka (rod biru).`, facts: () => [['n', `${A.n}`], ['x̄', `${f(A.xbar)} h`], ['s', `${f(A.s)} h`]] },
  brandB: { text: `Hayat bateri bagi ${B.n} bateri jenama B, dan min mereka (rod biru).`, facts: () => [['n', `${B.n}`], ['x̄', `${f(B.xbar)} h`], ['s', `${f(B.s)} h`]] },
  diffCI: { text: "Selang t dua sampel 95% bagi μ_A − μ_B: perbezaan min sampel ± t*·SE.", facts: () => [["x̄_A − x̄_B", `${f(TT.d)} h`], ['SE', TT.se.toFixed(3)], ['df', TT.df.toFixed(1)], ['interval', `${f(TT.lo)} to ${f(TT.hi)}`]] },
  claims2: { text: `Dua tuntutan berbanding selang: 0 (tiada perbezaan) terletak di luarnya, jadi tidak munasabah; ${M.TWO.claim} jam terletak di dalamnya, jadi munasabah tetapi tidak terbukti.`, facts: () => [['0', 'outside'], [`${M.TWO.claim} h`, 'inside']] },
  tcurve2: { text: `Taburan t dengan df = ${TT.df.toFixed(1)}, daripada formula dua sampel.`, facts: () => [['df', TT.df.toFixed(1)], ["df konservatif", `${TT.dfc}`]] },
  pval2: { text: "Di mana t dua sampel jatuh, dan nilai p: luas di atasnya, kerana Hₐ ialah μ_A − μ_B > 0.", facts: () => [['t', f(M.T2)], ['p-value', p3(M.P2)], ["dengan df = " + TT.dfc, p3(M.P2C)]] },
  tree: { text: "Soalan yang memilih prosedur: jenis data apa (dan parameter apa), kemudian bagaimana data dihasilkan.", facts: () => [['quantitative', "min, t"], ['categorical', "perkadaran, z"]] },
  path: { text: "Laluan yang diambil contoh ini melalui soalan-soalan itu, berakhir pada prosedurnya.", facts: s => { const { k } = M.chooseAt(M.clk(s, 'choose')); return [['example', M.CHOOSE.ex[k][0]], ['procedure', M.NODE[M.CHOOSE.ex[k][1][2]]]]; } },
};
