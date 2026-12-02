// The chapter, page by page (AP Physics 2, Unit 9: thermodynamics): text on the left, and for the figure on the
// right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const sg = (x, n = 0) => (x > 1e-9 ? '+' : '') + f(x, n);                           // with its sign either way
const exp10 = x => Math.floor(Math.log10(Math.abs(x)));
// 5.74 × 10⁻²³ as HTML, and as tex
const sci = (x, n = 2) => { const e = exp10(x); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const tsci = (x, n = 2) => { const e = exp10(x); return String.raw`${(x / 10 ** e).toFixed(n)} \times 10^{${e}}`; };
const L = x => `${x.toFixed(1)} L`;
const P = M.PIST, PR = Object.fromEntries(M.PROC.map(p => [p.key, p]));

export const PAGES = [
  {
    kicker: "Bab 16", title: "Termodinamik", sub: "gas, haba dan entropi",
    body: `
      <p class="lede">Gas ialah kumpulan atom yang terbang dalam garis lurus dan melantun antara satu sama lain dan pada dinding. Segala yang gas lakukan, daripada tolakannya pada omboh hingga cara ia memanas dan menyejuk, datang daripada gerakan itu.</p>
      <p>Dalam silinder, haba mengalir ke dalam gas di bawah omboh berbeban. Atomnya bertambah laju, gas mengembang dan mengangkat beban, dan pada graf keadaannya menggelongsor di sepanjang garis tekanan malar. Sebahagian haba masuk ke dalam gerakan atom; bakinya keluar semula sebagai kerja yang dilakukan untuk mengangkat omboh.</p>
      <p>Bab ini membina termodinamik daripada atom: dari mana tekanan dan suhu datang, hukum gas unggul, bagaimana haba mengalir, pengiraan haba dan kerja oleh hukum pertama, muatan haba tentu dan konduksi, dan mengapa haba hanya mengalir dalam satu arah.</p>`,
    cam: { target: [ST.piston - 0.6, 0.3, 0], az: 10, el: 9, dist: 42 }, lit: 'pvPath', look: {}, scene: 'piston',
    fig: "Haba masuk, kerja keluar",
  },
  {
    kicker: '16.1', title: "Teori kinetik tekanan", sub: "tolakan daripada setiap lantunan",
    body: `
      <p class="lede">Atom gas bergerak ke semua arah serentak. Setiap kali satu atom menghentam dinding, ia melantun, dan dinding merasai tolakan kecil. Tekanan gas ialah berbilion tolakan itu, pada setiap saat.</p>
      <p>Ambil satu atom berjisim <i>m</i> yang menghentam dinding secara bersemuka pada laju <i>v</i><sub><i>x</i></sub> dan melantun terus balik, satu perlanggaran kenyal. Momentumnya yang berserenjang dengan dinding berbalik, daripada +<i>mv</i><sub><i>x</i></sub> kepada −<i>mv</i><sub><i>x</i></sub>. Momentum terabadi, jadi dinding mendapat apa yang atom itu hilang:</p>
      <div class="eq">${tex(String.raw`\Delta p_\text{wall} = 2mv_x`)}</div>
      <p>Daya pada dinding ialah momentum yang diperoleh per unit masa, dijumlahkan bagi semua atom yang menghentamnya. Dibahagikan pada luas dinding, itulah tekanan:</p>
      <div class="eq">${tex(String.raw`P = \frac{F_\perp}{A}`)}</div>
      <p>Atom yang lebih laju memberi setiap tolakan lebih banyak momentum <i>dan</i> menghentam lebih kerap, jadi tekanan meningkat dengan laju. Lebih banyak atom dalam kotak bermakna lebih banyak hentaman, dan tekanan lebih tinggi juga.</p>
      <p>Tekanan bukan hanya pada dinding. Permukaan yang diletakkan di mana-mana dalam gas dihentam dari kedua-dua belah, jadi tekanan wujud di seluruh gas.</p>
      <p><b>Contoh.</b> Atom argon (<i>m</i> = ${sci(M.M_AR)} kg) pada ${f(M.V_KIN, 0)} m/s menghentam dinding secara bersemuka. Ia memberi dinding</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta p &= 2(${tsci(M.M_AR)})(${f(M.V_KIN, 0)}) \\ &= ${tsci(M.DP_KIN)}\ \text{kg}\cdot\text{m/s}\end{aligned}`)}</div>
      <p>Atom yang dikesan dalam rajah menghentam dinding sebelah kanan ${M.KIN_HITS} kali setiap pusingan; atom lain menambah tolakan mereka sendiri, lebih pendek bagi yang lebih perlahan.</p>`,
    cam: { target: [ST.kin - 1.0, -0.1, 0], az: 18, el: 12, dist: 25 }, lit: 'wall', look: {}, scene: 'kin',
    fig: "Atom menghentam dinding",
  },
  {
    kicker: '16.2', title: "Teori kinetik suhu", sub: "tenaga kinetik purata atom",
    body: `
      <p class="lede">Suhu ialah ukuran betapa lajunya atom gas bergerak. Lebih tepat, suhu mutlak <i>T</i> berkadar dengan tenaga kinetik purata atom:</p>
      <div class="eq">${tex(String.raw`K_\text{avg} = \tfrac{3}{2}k_BT = \tfrac{1}{2}mv_\text{rms}^2`)}</div>
      <p><i>k</i><sub>B</sub> = ${sci(M.KB)} J/K ialah pemalar Boltzmann, dan <i>T</i> dalam kelvin. <i>v</i><sub>rms</sub>, <b>laju punca min kuasa dua</b>, ialah punca kuasa dua purata <i>v</i><sup>2</sup>: laju yang dimiliki atom bertenaga kinetik purata.</p>
      <p><b>Contoh.</b> Argon pada ${M.MB.T1} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_\text{avg} &= \tfrac{3}{2}(${tsci(M.KB)})(${M.MB.T1}) \\ &= ${tsci(M.kAvg(M.MB.T1))}\ \text{J} \\ v_\text{rms} &= \sqrt{\frac{2K_\text{avg}}{m}} \\ &= \sqrt{\frac{2(${tsci(M.kAvg(M.MB.T1))})}{${tsci(M.M_AR)}}} \\ &= ${f(M.vrms(M.MB.T1), 0)}\ \text{m/s}\end{aligned}`)}</div>
      <p>Tiada atom yang mengekalkan satu laju lama: perlanggaran menukar tenaga antara semuanya sepanjang masa. Pada sebarang detik, laju tersebar dalam <b>taburan Maxwell–Boltzmann</b>: beberapa atom hampir pegun, kebanyakannya di tengah, dan ekor panjang yang laju.</p>
      <p>Panaskan gas dan seluruh lengkung beralih ke laju yang lebih tinggi. Puncaknya bergerak ke kanan dan merendah, dan ia menjadi lebih lebar. Luas di bawahnya, bilangan atom, kekal sama. Pada ${M.MB.hi} K, tiga kali ${M.MB.T1} K, <i>v</i><sub>rms</sub> menjadi √3 kali ganda: ${f(M.vrms(M.MB.hi), 0)} m/s.</p>
      <p>Pada satu suhu, setiap gas mempunyai <i>K</i><sub>purata</sub> yang sama, jadi atom yang lebih ringan bergerak lebih laju: <i>v</i><sub>rms</sub> helium ialah ${f(M.RMS_HE, 2)} kali ganda argon, kerana atom argon sepuluh kali ganda lebih berjisim.</p>`,
    cam: { target: [ST.mb - 0.5, -0.3, 0], az: 0, el: 4, dist: 29 }, lit: 'mbHot', look: {}, scene: 'mb',
    fig: "Serakan laju",
  },
  {
    kicker: '16.3', title: "Hukum gas unggul", sub: "PV = nRT",
    body: `
      <p class="lede"><b>Gas unggul</b> ialah model gas yang paling ringkas, dan gas sebenar mengikutinya dengan rapat kecuali jika ia sangat tumpat atau hampir cukup sejuk untuk memeluwap. Ia menganggap</p>
      <ul><li>atom bergerak ke arah rawak pada serakan laju;</li><li>isi padu atom itu sendiri boleh diabaikan berbanding isi padu gas;</li><li>perlanggaran, antara atom dan dengan dinding, adalah kenyal;</li><li>atom mengenakan daya antara satu sama lain hanya semasa berlanggar.</li></ul>
      <p>Bagi gas sedemikian, tekanan, isi padu dan suhu dikaitkan oleh <b>hukum gas unggul</b>:</p>
      <div class="eq">${tex(String.raw`PV = nRT = Nk_BT`)}</div>
      <p><i>n</i> ialah amaun dalam mol dan <i>R</i> = ${M.R} J/(mol·K); atau <i>N</i> ialah bilangan atom dan <i>k</i><sub>B</sub> ialah pemalar Boltzmann. (<i>N</i> = <i>nN</i><sub>A</sub>, dan <i>R</i> = <i>N</i><sub>A</sub><i>k</i><sub>B</sub>.) <i>P</i> dalam pascal, <i>V</i> dalam m³ dan <i>T</i> dalam kelvin.</p>
      <p><b>Contoh.</b> ${f(M.LAW.n, 3)} mol gas memenuhi kotak tegar ${L(M.LAW.V)} (${f(M.LAW.V / 1000, 4)} m³) pada 0 °C = ${M.K0} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{nRT}{V} = \frac{(${f(M.LAW.n, 3)})(${M.R})(${M.K0})}{${f(M.LAW.V / 1000, 4)}} \\ &= ${tsci(M.lawP(0))}\ \text{Pa}\end{aligned}`)}</div>
      <p>Kekalkan isi padu dan panaskan gas: tekanan meningkat berkadar dengan suhu mutlak, ${f(M.lawP(0) / 1000)} kPa pada 0 °C dan ${f(M.lawP(100) / 1000)} kPa pada 100 °C. Apabila diplot melawan <i>T</i> dalam °C, titik-titik terletak pada garis lurus. Panjangkan ke suhu yang lebih rendah dan ia mencapai tekanan sifar pada −${M.K0} °C, begitu juga garis bagi sebarang amaun gas lain. Suhu itu ialah <b>sifar mutlak</b>, 0 K, tempat tenaga kinetik atom akan menjadi sifar.</p>`,
    cam: { target: [ST.law - 2.0, -0.3, 0], az: 6, el: 6, dist: 39 }, lit: 'zero', look: {}, scene: 'law',
    fig: "Tekanan melawan suhu",
  },
  {
    kicker: '16.4', title: "Pemindahan tenaga terma dan keseimbangan", sub: "daripada yang lebih panas kepada yang lebih sejuk, sehingga suhu bertemu",
    body: `
      <p class="lede">Apabila dua objek yang berbeza suhu bersentuhan terma, tenaga berpindah daripada yang lebih panas kepada yang lebih sejuk. Tenaga yang dipindahkan dengan cara itu, kerana beza suhu, ialah <b>haba</b>, <i>Q</i>.</p>
      <p>Ia boleh berlaku dalam tiga cara:</p>
      <ul><li><b>Konduksi:</b> atom yang bersentuhan berlanggar, dan secara purata yang lebih laju memberi tenaga kepada yang lebih perlahan. Pepejal, pada permukaan yang bersentuhan.</li><li><b>Perolakan:</b> bendalir hangat bergerak, membawa tenaganya bersama, seperti udara hangat naik daripada pemanas.</li><li><b>Sinaran:</b> gelombang elektromagnet membawa tenaga, tanpa bahan di antaranya. Cahaya matahari memanaskan Bumi.</li></ul>
      <p>Haba mengalir daripada panas ke sejuk secara spontan, dan tidak pernah sebaliknya dengan sendirinya. Atom menukar tenaga ke kedua-dua arah sepanjang masa; tetapi terdapat jauh lebih banyak cara tenaga boleh dikongsi sama rata berbanding kekal terkumpul dalam objek yang lebih panas, jadi perkongsian sama rata ialah keadaan yang paling berkemungkinan dengan begitu ketara.</p>
      <p>Apabila suhu sama, kedua-dua objek berada dalam <b>keseimbangan terma</b>. Tenaga masih berulang-alik dalam perlanggaran, tetapi sama banyak ke setiap arah: tiada pemindahan <i>bersih</i>, dan kedua-dua suhu kekal.</p>
      <p><b>Contoh.</b> Dua bongkah logam yang sama dan berjisim sama, pada ${M.EQ.TA} °C dan ${M.EQ.TB} °C, ditekan bersama. Setiap darjah yang hilang daripada satu, diperoleh oleh yang lain, jadi ia bertemu di pertengahan, pada ${M.T_EQ} °C. Haba mengalir paling laju pada mulanya, apabila beza paling besar, dan menjadi perlahan apabila suhu merapat.</p>`,
    cam: { target: [ST.equil + 0.4, -0.5, 0], az: 8, el: 8, dist: 34 }, lit: 'flow', look: {}, scene: 'equil',
    fig: "Dua bongkah mencapai satu suhu",
  },
  {
    kicker: '16.5', title: "Hukum pertama termodinamik", sub: "ΔU = Q + W",
    body: `
      <p class="lede"><b>Tenaga dalam</b> <i>U</i> sesuatu sistem ialah jumlah tenaga kinetik dan tenaga keupayaan atom dan molekulnya. Atom gas unggul tidak mengenakan daya antara satu sama lain di antara perlanggaran, jadi ia tiada tenaga keupayaan dalam; bagi gas unggul monoatom</p>
      <div class="eq">${tex(String.raw`U = \tfrac{3}{2}nRT = \tfrac{3}{2}Nk_BT`)}</div>
      <p>Terdapat dua cara untuk mengubah tenaga dalam gas: memanaskannya, atau melakukan kerja ke atasnya. Itulah <b>hukum pertama termodinamik</b>, keabadian tenaga:</p>
      <div class="eq">${tex(String.raw`\Delta U = Q + W`)}</div>
      <p><i>Q</i> ialah tenaga yang dipindahkan <i>ke dalam</i> gas melalui pemanasan (negatif jika ia keluar). <i>W</i> ialah kerja yang dilakukan <i>ke atas</i> gas. Pada tekanan malar (atau purata),</p>
      <div class="eq">${tex(String.raw`W = -P\,\Delta V`)}</div>
      <p>Apabila gas mengembang, ia menolak omboh keluar dan melakukan kerja ke atas persekitarannya, jadi kerja yang dilakukan ke atasnya negatif. Mampatkannya dan <i>W</i> positif.</p>
      <p><b>Contoh.</b> ${f(P.n, 3)} mol gas di bawah omboh berbeban kekal pada ${f(P.P / 1000, 0)} kPa semasa dipanaskan daripada ${L(P.VA)} kepada ${L(P.VB)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}W &= -(${tsci(P.P, 2)})(${f((P.VB - P.VA) / 1000, 4)}) = ${t(M.W_AB, 0)}\ \text{J} \\ \Delta U &= \tfrac{3}{2}nR\Delta T = \tfrac{3}{2}P\Delta V \\ &= ${t(M.DU_AB, 0)}\ \text{J} \\ Q &= \Delta U - W = ${t(M.DU_AB, 0)} + ${t(-M.W_AB, 0)} \\ &= ${t(M.Q_AB, 0)}\ \text{J}\end{aligned}`)}</div>
      <p>Daripada ${f(M.Q_AB, 0)} J haba, ${f(M.DU_AB, 0)} J kekal dalam gas sebagai atom yang lebih laju (suhunya naik daripada ${f(M.T_A, 0)} K kepada ${f(M.T_B, 0)} K) dan ${f(-M.W_AB, 0)} J keluar sebagai kerja mengangkat beban. Sejukkan semula ke A dan setiap sebutan bertukar tanda.</p>`,
    cam: { target: [ST.piston - 3.7, -0.6, 0], az: 12, el: 8, dist: 25 }, lit: 'bars', look: {}, scene: 'piston',
    fig: "Haba, kerja dan tenaga dalam",
  },
  {
    kicker: '16.6', title: "Proses pada gambar rajah PV", sub: "luas di bawah lintasan ialah kerja",
    body: `
      <p class="lede">Keadaan gas ialah satu titik pada graf tekanan melawan isi padu; proses ialah lintasan daripada satu titik ke titik lain. Saiz kerja ialah luas di bawah lintasan:</p>
      <div class="eq">${tex(String.raw`|W| = \text{area under the } P\text{–}V \text{ curve}`)}</div>
      <p>Bergerak ke kanan (mengembang), kerja yang dilakukan ke atas gas negatif; bergerak ke kiri (memampat), positif. Lengkung suhu malar, <b>isoterma</b>, ialah hiperbola, <i>PV</i> = pemalar; isoterma yang lebih jauh daripada asalan lebih panas. Oleh sebab <i>U</i> = (3/2)<i>PV</i> bagi gas monoatom, ΔU boleh dibaca daripada titik hujung.</p>
      <p>Empat proses daripada keadaan A (${f(M.PV.PA, 0)} kPa, ${L(M.PV.VA)}):</p>
      <table class="data">
        <tr><th>proses</th><th>dikekalkan</th><th><i>W</i> (J)</th><th>Δ<i>U</i> (J)</th><th><i>Q</i> (J)</th></tr>
        ${M.PROC.map(p => `<tr><td>${p.name}</td><td>${{ isobaric: "<i>P</i>", isothermal: "<i>T</i>", adiabatic: "<i>Q</i> = 0", isochoric: "<i>V</i>" }[p.key]}</td><td>${f(p.W, 0)}</td><td>${f(p.dU, 0)}</td><td>${f(p.Q, 0)}</td></tr>`).join('')}
      </table>
      <ul><li><b>Isobar</b> (tekanan malar): lintasan mendatar; <i>W</i> = −<i>P</i>Δ<i>V</i> = −(${f(M.PV.PA, 0)} kPa)(${f((M.PV.VB - M.PV.VA) / 1000, 3)} m³).</li>
      <li><b>Isovolum</b> (isi padu malar): lintasan menegak tanpa luas, jadi <i>W</i> = 0 dan Δ<i>U</i> = <i>Q</i>.</li>
      <li><b>Isoterma</b> (suhu malar): di sepanjang isoterma, jadi Δ<i>U</i> = 0 dan <i>Q</i> = −<i>W</i>: setiap joule kerja yang dilakukan masuk sebagai haba.</li>
      <li><b>Adiabatik</b> (tiada haba, <i>Q</i> = 0): Δ<i>U</i> = <i>W</i>. Apabila mengembang, gas melakukan kerja daripada tenaga dalamnya sendiri dan menyejuk, jadi lintasannya jatuh lebih curam daripada isoterma.</li></ul>
      <p>Keadaan awal dan akhir yang sama boleh dihubungkan oleh lintasan berbeza dengan <i>W</i> dan <i>Q</i> yang berbeza; Δ<i>U</i> hanya bergantung pada keadaan hujung.</p>`,
    cam: { target: [ST.pv - 0.3, -0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'pvNow', look: {}, scene: 'pv',
    fig: "Empat proses daripada satu keadaan",
  },
  {
    kicker: '16.7', title: "Muatan haba tentu dan kekonduksian terma", sub: "berapa banyak haba yang memanaskannya, selaju mana haba menembusinya",
    body: `
      <p class="lede">Haba yang diperlukan untuk mengubah suhu objek berkadar dengan jisim dan perubahan suhunya:</p>
      <div class="eq">${tex(String.raw`Q = mc\,\Delta T`)}</div>
      <p><i>c</i>, <b>muatan haba tentu</b>, ialah tenaga untuk memanaskan 1 kg sebanyak 1 K (atau 1 °C). Ia sifat bahan, sama bagi sebarang sampelnya; di sini ia dianggap tidak berubah dengan suhu.</p>
      <table class="data">
        <tr><th>bahan</th>${Object.keys(M.C_SP).map(k => `<td>${k}</td>`).join('')}</tr>
        <tr><th><i>c</i> (J/(kg·K))</th>${Object.values(M.C_SP).map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p><b>Contoh.</b> ${f(M.HEAT.Q / 1000, 1)} kJ masuk ke dalam ${f(M.HEAT.m, 3)} kg setiap satu air dan aluminium: air naik Δ<i>T</i> = ${f(M.HEAT.Q, 0)}/((${f(M.HEAT.m, 3)})(${M.C_SP.water})) = ${f(M.heatDT(M.HEAT.Q, 'water'))} K, aluminium ${f(M.heatDT(M.HEAT.Q, 'aluminum'))} K. Muatan haba tentu air yang besar menyebabkan ia memanas dan menyejuk dengan perlahan.</p>
      <p>Haba mengalir melalui papak atau rod pada kadar yang ditentukan oleh bahan dan bentuk:</p>
      <div class="eq">${tex(String.raw`\frac{Q}{\Delta t} = \frac{kA\,\Delta T}{L}`)}</div>
      <p><i>A</i> ialah luas keratan rentas, <i>L</i> panjang yang dilalui haba, Δ<i>T</i> beza suhu merentasinya, dan <i>k</i> <b>kekonduksian terma</b> bahan itu: kuprum ${M.K_TH.copper}, aluminium ${M.K_TH.aluminum}, kaca ${f(M.K_TH.glass, 2)}, kayu ${f(M.K_TH.wood, 2)} W/(m·K).</p>
      <p><b>Contoh.</b> Rod kuprum dengan <i>A</i> = ${sci(M.ROD.A, 1)} m² dan <i>L</i> = ${f(M.ROD.L, 2)} m menyambungkan ${M.ROD.TH} °C kepada ${M.ROD.TC} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{Q}{\Delta t} &= \frac{(${M.ROD.k})(${tsci(M.ROD.A, 1)})(${M.ROD.TH - M.ROD.TC})}{${f(M.ROD.L, 2)}} \\ &= ${f(M.ROD_RATE)}\ \text{W}\end{aligned}`)}</div>
      <p>Rod yang sama daripada kaca hanya akan mengalirkan ${f(M.ROD_GLASS, 4)} W. Gandakan luas dan kadarnya berganda; gandakan panjang dan ia menjadi separuh.</p>`,
    cam: { target: [ST.cond - 1.3, -0.4, 0], az: 6, el: 8, dist: 34 }, lit: 'rod', look: {}, scene: 'cond',
    fig: "Haba sama, kenaikan tidak sama; haba di sepanjang rod",
  },
  {
    kicker: '16.8', title: "Entropi dan hukum kedua termodinamik", sub: "tenaga merebak, dan kekal tersebar",
    body: `
      <p class="lede">Angkat sekatan dan gas merebak ke separuh kotak yang kosong. Tiada apa yang menolaknya ke situ: atom hanya bergerak, dan terdapat jauh lebih banyak cara bagi ${M.ENT.n} atom tersebar di seluruh kotak berbanding terkumpul di satu separuh. Peluang untuk menemui kesemua ${M.ENT.n} kembali di separuh kiri serentak ialah (½)<sup>${M.ENT.n}</sup>, kira-kira ${sci(M.ALL_LEFT, 0)}.</p>
      <p><b>Entropi</b> mengukur betapa tersebarnya tenaga sesuatu sistem, merentasi atomnya dan ruang. Ia fungsi keadaan: ia hanya bergantung pada keadaan sistem, bukan cara ia sampai ke situ. Sistem yang dibiarkan sendiri bergerak ke arah keadaan berentropi paling besar, iaitu keseimbangan.</p>
      <p><b>Hukum kedua termodinamik</b>: jumlah entropi sistem terpencil tidak pernah berkurang. Dalam proses tak berbalik, seperti gas yang merebak, haba mengalir daripada panas ke sejuk, atau geseran, ia meningkat. Ia kekal malar hanya dalam proses berbalik yang unggul.</p>
      <p>Itulah sebabnya haba mengalir daripada panas ke sejuk dengan sendirinya. Tenaga yang tersebar pada kedua-dua objek mempunyai entropi lebih tinggi berbanding tenaga yang terkumpul pada objek panas.</p>
      <p>Entropi sistem yang <i>tidak</i> terpencil boleh berkurang, selagi entropi persekitarannya meningkat sekurang-kurangnya sebanyak itu. Air yang membeku dalam peti sejuk beku kehilangan entropi; haba peti sejuk, yang dilepaskan ke dapur, menaikkan entropi dapur dengan lebih banyak.</p>`,
    cam: { target: [ST.entropy - 1.5, -0.2, 0], az: 10, el: 10, dist: 27 }, lit: 'sbar', look: {}, scene: 'entropy',
    fig: "Gas merebak ke dalam vakum",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const K = x => `${x.toFixed(0)} K`, J = x => `${f(x, 0)} J`;
export const PLATES = {
  gasbox: { text: `Argon pada ${M.KIN.T} K. Setiap atom bergerak dalam garis lurus sehingga ia menghentam dinding (atau, dalam gas sebenar, atom lain), dan melantun secara kenyal.`, facts: () => [['temperature', K(M.KIN.T)], ['v_rms', `${f(M.V_KIN, 0)} m/s`], ['K_avg', `${sci(M.kAvg(M.KIN.T))} J`]] },
  tracer: { text: "Satu atom, dikesan. Antara lantunan halajunya (biru) malar; pada dinding komponen yang melintangi dinding berbalik dan yang lain tidak berubah.", facts: s => { const g = M.KIN_GAS[0], l = M.kinLaps(s.c); return [["bergerak dalam x", M.going(g, l) > 0 ? "ke arah dinding kanan" : "ke arah dinding kiri"], ["hentaman pada dinding kanan setiap pusingan", `${M.KIN_HITS}`]]; } },
  wall: { text: "Setiap lantunan membalikkan momentum atom melintangi dinding, jadi dinding mendapat 2mvₓ. Daya ialah momentum yang diperoleh sesaat daripada semua lantunan; tekanan ialah daya itu per unit luas.", facts: () => [["tolakan daripada satu lantunan bersemuka", `${sci(M.DP_KIN)} kg·m/s`], ['P', 'F⊥/A']] },
  mbCold: { text: `Laju atom argon pada ${M.MB.T1} K. Tinggi lengkung ialah bilangan atom yang mempunyai setiap laju; luas di bawahnya ialah bilangan atom.`, facts: () => [["laju paling berkemungkinan", `${f(M.vPeak(M.MB.T1), 0)} m/s`], ['v_rms', `${f(M.vrms(M.MB.T1), 0)} m/s`]] },
  mbHot: { text: "Gas yang sama pada suhu yang naik dan turun. Lebih panas: puncak bergerak ke laju lebih tinggi dan merendah, dan lengkung melebar. Luasnya, bilangan atom, tidak berubah.", facts: s => [['T', K(M.mbT(s.c))], ['v_rms', `${f(M.vrms(M.mbT(s.c)), 0)} m/s`], ['K_avg', `${sci(M.kAvg(M.mbT(s.c)))} J`]] },
  vrms: { text: "Laju punca min kuasa dua: laju atom bertenaga kinetik purata. Ia mengikut √T, jadi menggandakan suhu empat kali ganda menggandakannya.", facts: s => [["v_rms sekarang", `${f(M.vrms(M.mbT(s.c)), 0)} m/s`], ["pada 300 K", `${f(M.vrms(M.MB.T1), 0)} m/s`]] },
  rigid: { text: `${M.LAW.n.toFixed(3)} mol gas, ${f(M.LAW_N / 1e23, 2)} × 10²³ atom, dalam kotak yang tidak boleh berubah saiz. Memanaskannya membuat atomnya bertambah laju, dan ia menghentam dinding dengan lebih kuat dan lebih kerap.`, facts: s => [['T', `${M.lawT(s.c).toFixed(0)} °C = ${(M.lawT(s.c) + M.K0).toFixed(0)} K`], ['P', `${f(M.lawP(M.lawT(s.c)) / 1000)} kPa`]] },
  pushes: { text: "Daya gas pada setiap dinding, sama per meter persegi ke semua arah. Pada isi padu malar ia berkadar dengan suhu mutlak.", facts: s => [['P', `${f(M.lawP(M.lawT(s.c)) / 1000)} kPa`]] },
  ptLine: { text: `Tekanan melawan suhu bagi ${M.LAW.n.toFixed(3)} mol dalam ${L(M.LAW.V)}, diukur antara 0 °C dan 100 °C. Garis lurus.`, facts: () => [["pada 0 °C", `${f(M.lawP(0) / 1000)} kPa`], ["pada 100 °C", `${f(M.lawP(100) / 1000)} kPa`]] },
  ptLine2: { text: `Separuh banyak gas dalam kotak yang sama: separuh tekanan pada setiap suhu. Kecerunan berbeza, sifar yang sama.`, facts: () => [["pada 0 °C", `${f(M.lawP(0, M.LAW.n2) / 1000)} kPa`], ["pada 100 °C", `${f(M.lawP(100, M.LAW.n2) / 1000)} kPa`]] },
  zero: { text: "Kedua-dua garis, apabila dipanjangkan, mencapai tekanan sifar pada suhu yang sama, −273 °C. Mana-mana gas begitu. Itulah sifar mutlak, 0 K, sifar bagi skala kelvin.", facts: () => [["sifar mutlak", `−${M.K0} °C = 0 K`]] },
  blockA: { text: `Bongkah yang lebih panas. Atomnya bergetar pada tempat tetap, lebih kuat daripada bongkah B; pada sentuhan ia memberi tenaga kepada atom B.`, facts: s => [['temperature', `${f(M.tA(s.c))} °C`]] },
  blockB: { text: "Bongkah yang lebih sejuk, logam dan jisim yang sama seperti A. Ia mendapat tepat tenaga yang A hilang.", facts: s => [['temperature', `${f(M.tB(s.c))} °C`]] },
  flow: { text: "Aliran bersih tenaga, daripada yang lebih panas kepada yang lebih sejuk. Ia paling besar apabila suhu paling berbeza dan berhenti apabila sama: keseimbangan terma.", facts: s => [["A − B", `${f(M.tA(s.c) - M.tB(s.c))} °C`], ["aliran bersih", M.tA(s.c) - M.tB(s.c) > 0.5 ? "A → B" : "tiada: keseimbangan"]] },
  tgraph: { text: "Kedua-dua suhu melawan masa. Ia merapat dengan cepat pada mulanya, kemudian lebih perlahan, pada suhu akhir yang sama.", facts: s => [['A', `${f(M.tA(s.c))} °C`], ['B', `${f(M.tB(s.c))} °C`], ['final', `${M.T_EQ} °C`]] },
  cylinder: { text: `${P.n.toFixed(3)} mol gas unggul monoatom. Tenaga dalamnya hanyalah tenaga kinetik atomnya, U = (3/2)nRT, jadi ia naik dan turun dengan suhu.`, facts: s => [['V', L(M.pistV(s.c))], ['T', K(M.pistT(s.c))], ['U', J(1.5 * P.n * M.R * M.pistT(s.c))]] },
  piston: { text: `Omboh bebas di bawah beban. Apa pun yang gas lakukan, beban mengekalkan tekanannya pada ${f(P.P / 1000, 0)} kPa: prosesnya isobar.`, facts: s => [['P', `${f(P.P / 1000, 0)} kPa`], ['V', L(M.pistV(s.c))]] },
  heatQ: { text: "Haba masuk ke dalam gas semasa ia mengembang daripada A ke B; haba keluar semasa ia dimampatkan balik.", facts: s => [["Q daripada A", J(M.pistQ(M.pistV(s.c)))]] },
  bars: { text: "Hukum pertama, daripada keadaan A: haba masuk (Q) campur kerja yang dilakukan ke atas gas (W) ialah perubahan tenaga dalamnya (ΔU). Apabila mengembang, W negatif: gas melakukan kerja mengangkat beban.", facts: s => { const v = M.pistV(s.c); return [['Q', J(M.pistQ(v))], ['W', J(M.pistW(v))], ["ΔU = Q + W", J(M.pistDU(v))]]; } },
  pvPath: { text: "Keadaan gas, pada graf tekanan melawan isi padu. Pada tekanan malar ia bergerak di sepanjang garis mendatar, melintasi isoterma yang lebih panas apabila ia mengembang.", facts: s => [['P', `${f(P.P / 1000, 0)} kPa`], ['V', L(M.pistV(s.c))], ['T', K(M.pistT(s.c))]] },
  work: { text: "Luas di bawah lintasan: saiz kerja, PΔV. Apabila mengembang, kerja yang dilakukan ke atas gas negatif.", facts: s => [['W', J(M.pistW(M.pistV(s.c)))]] },
  isobaric: { text: "Tekanan malar. Gas mengembang dan memanas: haba masuk ialah kenaikan U campur kerja yang dilakukan oleh gas.", facts: () => [['W', J(PR.isobaric.W)], ['ΔU', J(PR.isobaric.dU)], ['Q', J(PR.isobaric.Q)]] },
  isothermal: { text: "Suhu malar, di sepanjang isoterma PV = pemalar. U tidak berubah, jadi haba masuk sama dengan kerja yang dilakukan oleh gas.", facts: () => [['W', J(PR.isothermal.W)], ['ΔU', "0 J"], ['Q', J(PR.isothermal.Q)]] },
  adiabatic: { text: "Tiada haba masuk atau keluar. Gas melakukan kerjanya daripada tenaga dalamnya sendiri, jadi ia menyejuk: lintasan jatuh di bawah isoterma.", facts: () => [['W', J(PR.adiabatic.W)], ['ΔU', J(PR.adiabatic.dU)], ['Q', "0 J"]] },
  isochoric: { text: "Isi padu malar: lintasan menegak, tiada luas, tiada kerja. Setiap joule haba masuk atau keluar daripada U.", facts: () => [['W', "0 J"], ["ΔU = Q", J(PR.isochoric.dU)]] },
  pvNow: { text: "Proses yang sedang dijalankan, dan luas di bawah lintasannya: saiz kerja. Ia berjalan keluar daripada A dan kemudian balik di sepanjang lintasan yang sama, proses songsang, tempat setiap tanda berubah.", facts: s => { const p = M.PROC[M.pvStage(s.c)], u = M.pvU(s.c); return [['process', p.name], ["W setakat ini", J(M.pvWork(p, u))], ["W keseluruhan", J(p.W)]]; } },
  water: { text: `${M.HEAT.m.toFixed(3)} kg air. Muatan haba tentunya besar, jadi haba yang sama memanaskannya paling sedikit.`, facts: s => [["Q masuk", `${f(M.heatQ(s.c) / 1000, 2)} kJ`], ['ΔT', `${f(M.heatDT(M.heatQ(s.c), 'water'))} K`], ['c', `${M.C_SP.water} J/(kg·K)`]] },
  alum: { text: `${M.HEAT.m.toFixed(3)} kg aluminium. Haba yang sama seperti air memanaskannya ${f(M.C_SP.water / M.C_SP.aluminum, 2)} kali ganda lebih banyak.`, facts: s => [["Q masuk", `${f(M.heatQ(s.c) / 1000, 2)} kJ`], ['ΔT', `${f(M.heatDT(M.heatQ(s.c), 'aluminum'))} K`], ['c', `${M.C_SP.aluminum} J/(kg·K)`]] },
  hot: { text: `Takungan yang dikekalkan pada ${M.ROD.TH} °C: ia membekalkan haba tanpa menyejuk.`, facts: () => [['T', `${M.ROD.TH} °C`]] },
  cold: { text: `Takungan yang dikekalkan pada ${M.ROD.TC} °C: ia menerima haba tanpa memanas.`, facts: () => [['T', `${M.ROD.TC} °C`]] },
  rod: { text: "Haba mengalir di sepanjang rod, atom ke atom, daripada hujung panas ke hujung sejuk. Dalam keadaan mantap, tenaga yang sama melalui setiap keratan rentas setiap saat.", facts: () => [["Q/Δt = kAΔT/L", `${f(M.ROD_RATE)} W`], ["k (kuprum)", `${M.ROD.k} W/(m·K)`], ["dalam kaca sebaliknya", `${f(M.ROD_GLASS, 4)} W`]] },
  gradient: { text: "Suhu di sepanjang rod jatuh dalam garis lurus daripada panas ke sejuk. Semakin curam ia jatuh (ΔT lebih besar, L lebih pendek), semakin laju haba mengalir.", facts: () => [['ΔT/L', `${f((M.ROD.TH - M.ROD.TC) / M.ROD.L, 0)} K/m`]] },
  expand: { text: `${M.ENT.n} atom. Setelah sekatan tiada, tiada apa yang menghalangnya merentas; ia merebak ke seluruh kotak dan kekal tersebar.`, facts: s => [["di separuh kiri", `${M.entLeft(s.c)}`], ["di separuh kanan", `${M.ENT.n - M.entLeft(s.c)}`]] },
  partition: { text: "Mengangkatnya tidak melakukan kerja ke atas gas dan tidak menambah haba. Penyebaran berlaku dengan sendirinya: proses tak berbalik.", facts: () => [] },
  sbar: { text: "Entropi gas meningkat apabila ia merebak dan kekal pada maksimumnya, keseimbangan. Kotak itu terpencil, jadi ia tidak boleh jatuh semula.", facts: s => [['spread', `${(100 * M.entSpread(s.c)).toFixed(0)}%`], ["peluang semuanya kembali di kiri", `${sci(M.ALL_LEFT, 0)}`]] },
};
