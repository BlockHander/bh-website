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
    kicker: "Bab 16", title: "Termodinamika", sub: "gas, kalor, dan entropi",
    body: `
      <p class="lede">Gas adalah kerumunan atom yang terbang dalam garis lurus dan saling memantul serta memantul dari dinding. Segala yang dilakukan gas, dari dorongannya pada piston sampai cara ia menghangat dan mendingin, berasal dari gerak itu.</p>
      <p>Pada silinder, kalor mengalir ke dalam gas di bawah piston berbeban. Atom-atomnya makin cepat, gas memuai dan mengangkat beban, dan pada grafik keadaannya bergeser sepanjang garis tekanan konstan. Sebagian kalor masuk ke gerak atom; sisanya keluar lagi sebagai usaha untuk mengangkat piston.</p>
      <p>Bab ini membangun termodinamika dari atom ke atas: dari mana tekanan dan suhu berasal, hukum gas ideal, bagaimana kalor mengalir, pembukuan kalor dan usaha oleh hukum pertama, kalor jenis dan konduksi, dan mengapa kalor hanya mengalir ke satu arah.</p>`,
    cam: { target: [ST.piston - 0.6, 0.3, 0], az: 10, el: 9, dist: 42 }, lit: 'pvPath', look: {}, scene: 'piston',
    fig: "Kalor masuk, usaha keluar",
  },
  {
    kicker: '16.1', title: "Teori kinetik tekanan", sub: "dorongan dari setiap pantulan",
    body: `
      <p class="lede">Atom-atom gas bergerak ke segala arah sekaligus. Setiap kali satu atom mengenai dinding, ia memantul, dan dinding merasakan dorongan kecil. Tekanan gas adalah miliaran dorongan itu, setiap saat.</p>
      <p>Ambil satu atom bermassa <i>m</i> yang mengenai dinding secara tegak lurus dengan laju <i>v</i><sub><i>x</i></sub> dan memantul lurus kembali, tumbukan lenting sempurna. Momentumnya yang tegak lurus dinding berbalik, dari +<i>mv</i><sub><i>x</i></sub> menjadi −<i>mv</i><sub><i>x</i></sub>. Momentum kekal, sehingga dinding memperoleh apa yang hilang dari atom:</p>
      <div class="eq">${tex(String.raw`\Delta p_\text{wall} = 2mv_x`)}</div>
      <p>Gaya pada dinding adalah momentum yang diperolehnya per satuan waktu, dijumlahkan untuk semua atom yang mengenainya. Dibagi rata pada luas dinding, itulah tekanan:</p>
      <div class="eq">${tex(String.raw`P = \frac{F_\perp}{A}`)}</div>
      <p>Atom yang lebih cepat memberi setiap dorongan momentum lebih besar <i>dan</i> mengenai dinding lebih sering, sehingga tekanan naik bersama laju. Lebih banyak atom dalam kotak berarti lebih banyak tumbukan, dan tekanan lebih besar juga.</p>
      <p>Tekanan tidak hanya ada di dinding. Permukaan yang diletakkan di mana saja dalam gas dikenai dari kedua sisi, sehingga tekanan ada di seluruh gas.</p>
      <p><b>Contoh.</b> Sebuah atom argon (<i>m</i> = ${sci(M.M_AR)} kg) dengan laju ${f(M.V_KIN, 0)} m/s mengenai dinding secara tegak lurus. Ia memberi dinding</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta p &= 2(${tsci(M.M_AR)})(${f(M.V_KIN, 0)}) \\ &= ${tsci(M.DP_KIN)}\ \text{kg}\cdot\text{m/s}\end{aligned}`)}</div>
      <p>Atom yang ditelusuri pada gambar mengenai dinding sebelah kanan ${M.KIN_HITS} kali setiap putaran; atom-atom lain menambahkan dorongannya sendiri, lebih kecil untuk yang lebih lambat.</p>`,
    cam: { target: [ST.kin - 1.0, -0.1, 0], az: 18, el: 12, dist: 25 }, lit: 'wall', look: {}, scene: 'kin',
    fig: "Atom-atom mengenai dinding",
  },
  {
    kicker: '16.2', title: "Teori kinetik suhu", sub: "energi kinetik rata-rata atom-atom",
    body: `
      <p class="lede">Suhu adalah ukuran seberapa cepat atom-atom gas bergerak. Lebih tepatnya, suhu mutlak <i>T</i> sebanding dengan energi kinetik rata-rata atom:</p>
      <div class="eq">${tex(String.raw`K_\text{avg} = \tfrac{3}{2}k_BT = \tfrac{1}{2}mv_\text{rms}^2`)}</div>
      <p><i>k</i><sub>B</sub> = ${sci(M.KB)} J/K adalah tetapan Boltzmann, dan <i>T</i> dalam kelvin. <i>v</i><sub>rms</sub>, <b>laju akar rata-rata kuadrat</b>, adalah akar kuadrat dari rata-rata <i>v</i><sup>2</sup>: laju yang dimiliki atom dengan energi kinetik rata-rata.</p>
      <p><b>Contoh.</b> Argon pada ${M.MB.T1} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_\text{avg} &= \tfrac{3}{2}(${tsci(M.KB)})(${M.MB.T1}) \\ &= ${tsci(M.kAvg(M.MB.T1))}\ \text{J} \\ v_\text{rms} &= \sqrt{\frac{2K_\text{avg}}{m}} \\ &= \sqrt{\frac{2(${tsci(M.kAvg(M.MB.T1))})}{${tsci(M.M_AR)}}} \\ &= ${f(M.vrms(M.MB.T1), 0)}\ \text{m/s}\end{aligned}`)}</div>
      <p>Tidak ada atom yang mempertahankan satu laju lama-lama: tumbukan menukar energi di antara semuanya setiap saat. Pada setiap saat, laju-laju itu tersebar dalam <b>distribusi Maxwell–Boltzmann</b>: beberapa atom hampir diam, sebagian besar di sekitar tengah, dan ekor panjang berisi atom-atom cepat.</p>
      <p>Panaskan gas dan seluruh kurva bergeser ke laju yang lebih tinggi. Puncaknya bergerak ke kanan dan turun, dan kurvanya melebar. Luas di bawahnya, jumlah atom, tetap sama. Pada ${M.MB.hi} K, tiga kali ${M.MB.T1} K, <i>v</i><sub>rms</sub> menjadi √3 kali lebih besar: ${f(M.vrms(M.MB.hi), 0)} m/s.</p>
      <p>Pada satu suhu setiap gas memiliki <i>K</i><sub>rata</sub> yang sama, sehingga atom yang lebih ringan bergerak lebih cepat: <i>v</i><sub>rms</sub> helium adalah ${f(M.RMS_HE, 2)} kali milik argon, karena atom argon bermassa sepuluh kali lipat.</p>`,
    cam: { target: [ST.mb - 0.5, -0.3, 0], az: 0, el: 4, dist: 29 }, lit: 'mbHot', look: {}, scene: 'mb',
    fig: "Sebaran laju",
  },
  {
    kicker: '16.3', title: "Hukum gas ideal", sub: "PV = nRT",
    body: `
      <p class="lede"><b>Gas ideal</b> adalah model gas yang paling sederhana, dan gas nyata mengikutinya dengan baik kecuali jika sangat rapat atau hampir cukup dingin untuk mengembun. Model ini mengandaikan</p>
      <ul><li>atom bergerak ke arah acak dengan sebaran laju;</li><li>volume atom itu sendiri dapat diabaikan dibandingkan volume gas;</li><li>tumbukan, antaratom maupun dengan dinding, bersifat lenting sempurna;</li><li>atom hanya mengerahkan gaya satu sama lain saat bertumbukan.</li></ul>
      <p>Untuk gas semacam itu, tekanan, volume, dan suhu terikat oleh <b>hukum gas ideal</b>:</p>
      <div class="eq">${tex(String.raw`PV = nRT = Nk_BT`)}</div>
      <p><i>n</i> adalah jumlah dalam mol dan <i>R</i> = ${M.R} J/(mol·K); atau <i>N</i> adalah jumlah atom dan <i>k</i><sub>B</sub> adalah tetapan Boltzmann. (<i>N</i> = <i>nN</i><sub>A</sub>, dan <i>R</i> = <i>N</i><sub>A</sub><i>k</i><sub>B</sub>.) <i>P</i> dalam pascal, <i>V</i> dalam m³, dan <i>T</i> dalam kelvin.</p>
      <p><b>Contoh.</b> ${f(M.LAW.n, 3)} mol gas mengisi kotak kaku ${L(M.LAW.V)} (${f(M.LAW.V / 1000, 4)} m³) pada 0 °C = ${M.K0} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{nRT}{V} = \frac{(${f(M.LAW.n, 3)})(${M.R})(${M.K0})}{${f(M.LAW.V / 1000, 4)}} \\ &= ${tsci(M.lawP(0))}\ \text{Pa}\end{aligned}`)}</div>
      <p>Tahan volume tetap dan panaskan gas: tekanan naik sebanding dengan suhu mutlak, ${f(M.lawP(0) / 1000)} kPa pada 0 °C dan ${f(M.lawP(100) / 1000)} kPa pada 100 °C. Jika digambar terhadap <i>T</i> dalam °C, titik-titiknya terletak pada garis lurus. Perpanjang ke suhu yang lebih rendah dan garis itu mencapai tekanan nol pada −${M.K0} °C, begitu pula garis untuk jumlah lain dari gas apa pun. Suhu itu adalah <b>nol mutlak</b>, 0 K, tempat energi kinetik atom akan menjadi nol.</p>`,
    cam: { target: [ST.law - 2.0, -0.3, 0], az: 6, el: 6, dist: 39 }, lit: 'zero', look: {}, scene: 'law',
    fig: "Tekanan terhadap suhu",
  },
  {
    kicker: '16.4', title: "Perpindahan energi termal dan kesetimbangan", sub: "dari yang lebih panas ke yang lebih dingin, sampai suhunya sama",
    body: `
      <p class="lede">Ketika dua benda yang bersuhu berbeda bersentuhan secara termal, energi berpindah dari yang lebih panas ke yang lebih dingin. Energi yang dipindahkan dengan cara itu, karena perbedaan suhu, adalah <b>kalor</b>, <i>Q</i>.</p>
      <p>Perpindahan dapat terjadi dengan tiga cara:</p>
      <ul><li><b>Konduksi:</b> atom-atom yang bersentuhan bertumbukan, dan rata-rata yang lebih cepat memberi energi kepada yang lebih lambat. Zat padat, pada permukaan yang bersentuhan.</li><li><b>Konveksi:</b> fluida hangat bergerak, membawa energinya, seperti udara hangat naik dari pemanas.</li><li><b>Radiasi:</b> gelombang elektromagnetik membawa energi, tanpa memerlukan bahan di antaranya. Sinar Matahari yang menghangatkan Bumi.</li></ul>
      <p>Kalor mengalir dari panas ke dingin secara spontan, dan tidak pernah sebaliknya dengan sendirinya. Atom-atom menukar energi ke dua arah setiap saat; tetapi jauh lebih banyak cara bagi energi untuk terbagi rata daripada tetap menumpuk di benda yang lebih panas, sehingga terbagi rata adalah keadaan yang paling mungkin dengan sangat meyakinkan.</p>
      <p>Ketika suhunya sama, kedua benda berada dalam <b>kesetimbangan termal</b>. Energi masih berpindah bolak-balik dalam tumbukan, tetapi sama banyak ke tiap arah: tidak ada perpindahan <i>bersih</i>, dan kedua suhu tetap.</p>
      <p><b>Contoh.</b> Dua balok dari logam dan massa yang sama, pada ${M.EQ.TA} °C dan ${M.EQ.TB} °C, ditekankan satu sama lain. Setiap derajat yang hilang dari satu, diperoleh yang lain, sehingga keduanya bertemu di tengah, pada ${M.T_EQ} °C. Kalor mengalir paling cepat pada awalnya, saat selisihnya terbesar, dan melambat saat suhunya mendekat.</p>`,
    cam: { target: [ST.equil + 0.4, -0.5, 0], az: 8, el: 8, dist: 34 }, lit: 'flow', look: {}, scene: 'equil',
    fig: "Dua balok mencapai satu suhu",
  },
  {
    kicker: '16.5', title: "Hukum pertama termodinamika", sub: "ΔU = Q + W",
    body: `
      <p class="lede"><b>Energi dalam</b> <i>U</i> suatu sistem adalah jumlah total energi kinetik dan potensial atom serta molekulnya. Atom-atom gas ideal tidak mengerahkan gaya satu sama lain di antara tumbukan, sehingga gas ideal tidak memiliki energi potensial dalam; untuk gas ideal monoatomik</p>
      <div class="eq">${tex(String.raw`U = \tfrac{3}{2}nRT = \tfrac{3}{2}Nk_BT`)}</div>
      <p>Ada dua cara mengubah energi dalam gas: memanaskannya, atau melakukan usaha padanya. Itulah <b>hukum pertama termodinamika</b>, kekekalan energi:</p>
      <div class="eq">${tex(String.raw`\Delta U = Q + W`)}</div>
      <p><i>Q</i> adalah energi yang dipindahkan <i>ke dalam</i> gas lewat pemanasan (negatif jika keluar). <i>W</i> adalah usaha yang dilakukan <i>pada</i> gas. Pada tekanan konstan (atau rata-rata),</p>
      <div class="eq">${tex(String.raw`W = -P\,\Delta V`)}</div>
      <p>Ketika gas memuai, ia mendorong piston keluar dan melakukan usaha pada lingkungannya, sehingga usaha yang dilakukan padanya negatif. Mampatkan gas dan <i>W</i> positif.</p>
      <p><b>Contoh.</b> ${f(P.n, 3)} mol gas di bawah piston berbeban tetap pada ${f(P.P / 1000, 0)} kPa sementara dipanaskan dari ${L(P.VA)} menjadi ${L(P.VB)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}W &= -(${tsci(P.P, 2)})(${f((P.VB - P.VA) / 1000, 4)}) = ${t(M.W_AB, 0)}\ \text{J} \\ \Delta U &= \tfrac{3}{2}nR\Delta T = \tfrac{3}{2}P\Delta V \\ &= ${t(M.DU_AB, 0)}\ \text{J} \\ Q &= \Delta U - W = ${t(M.DU_AB, 0)} + ${t(-M.W_AB, 0)} \\ &= ${t(M.Q_AB, 0)}\ \text{J}\end{aligned}`)}</div>
      <p>Dari ${f(M.Q_AB, 0)} J kalor, ${f(M.DU_AB, 0)} J tinggal dalam gas sebagai atom yang lebih cepat (suhunya naik dari ${f(M.T_A, 0)} K menjadi ${f(M.T_B, 0)} K) dan ${f(-M.W_AB, 0)} J keluar sebagai usaha mengangkat beban. Dinginkan kembali ke A dan setiap suku berganti tanda.</p>`,
    cam: { target: [ST.piston - 3.7, -0.6, 0], az: 12, el: 8, dist: 25 }, lit: 'bars', look: {}, scene: 'piston',
    fig: "Kalor, usaha, dan energi dalam",
  },
  {
    kicker: '16.6', title: "Proses pada diagram PV", sub: "luas di bawah lintasan adalah usahanya",
    body: `
      <p class="lede">Keadaan gas adalah satu titik pada grafik tekanan terhadap volume; proses adalah lintasan dari satu titik ke titik lain. Besar usahanya adalah luas di bawah lintasan:</p>
      <div class="eq">${tex(String.raw`|W| = \text{area under the } P\text{–}V \text{ curve}`)}</div>
      <p>Bergerak ke kanan (memuai), usaha yang dilakukan pada gas negatif; bergerak ke kiri (memampat), positif. Kurva suhu konstan, <b>isoterm</b>, adalah hiperbola, <i>PV</i> = konstan; isoterm yang lebih jauh dari titik asal lebih panas. Karena <i>U</i> = (3/2)<i>PV</i> untuk gas monoatomik, ΔU dapat dibaca dari titik ujungnya.</p>
      <p>Empat proses dari keadaan A (${f(M.PV.PA, 0)} kPa, ${L(M.PV.VA)}):</p>
      <table class="data">
        <tr><th>proses</th><th>dijaga tetap</th><th><i>W</i> (J)</th><th>Δ<i>U</i> (J)</th><th><i>Q</i> (J)</th></tr>
        ${M.PROC.map(p => `<tr><td>${p.name}</td><td>${{ isobaric: "<i>P</i>", isothermal: "<i>T</i>", adiabatic: "<i>Q</i> = 0", isochoric: "<i>V</i>" }[p.key]}</td><td>${f(p.W, 0)}</td><td>${f(p.dU, 0)}</td><td>${f(p.Q, 0)}</td></tr>`).join('')}
      </table>
      <ul><li><b>Isobarik</b> (tekanan konstan): lintasan datar; <i>W</i> = −<i>P</i>Δ<i>V</i> = −(${f(M.PV.PA, 0)} kPa)(${f((M.PV.VB - M.PV.VA) / 1000, 3)} m³).</li>
      <li><b>Isovolumetrik</b> (volume konstan): lintasan vertikal tanpa luas, sehingga <i>W</i> = 0 dan Δ<i>U</i> = <i>Q</i>.</li>
      <li><b>Isotermal</b> (suhu konstan): sepanjang isoterm, sehingga Δ<i>U</i> = 0 dan <i>Q</i> = −<i>W</i>: setiap joule usaha yang dilakukan masuk sebagai kalor.</li>
      <li><b>Adiabatik</b> (tanpa kalor, <i>Q</i> = 0): Δ<i>U</i> = <i>W</i>. Saat memuai, gas melakukan usaha dari energi dalamnya sendiri dan mendingin, sehingga lintasannya turun lebih curam daripada isoterm.</li></ul>
      <p>Keadaan awal dan akhir yang sama dapat dihubungkan oleh lintasan berbeda dengan <i>W</i> dan <i>Q</i> yang berbeda; Δ<i>U</i> hanya bergantung pada keadaan ujungnya.</p>`,
    cam: { target: [ST.pv - 0.3, -0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'pvNow', look: {}, scene: 'pv',
    fig: "Empat proses dari satu keadaan",
  },
  {
    kicker: '16.7', title: "Kalor jenis dan konduktivitas termal", sub: "berapa kalor yang memanaskannya, seberapa cepat kalor menembusnya",
    body: `
      <p class="lede">Kalor yang dibutuhkan untuk mengubah suhu suatu benda sebanding dengan massanya dan dengan perubahan suhunya:</p>
      <div class="eq">${tex(String.raw`Q = mc\,\Delta T`)}</div>
      <p><i>c</i>, <b>kalor jenis</b>, adalah energi untuk menaikkan suhu 1 kg sebesar 1 K (atau 1 °C). Ia adalah sifat bahan, sama untuk cuplikan mana pun; di sini dianggap tidak berubah menurut suhu.</p>
      <table class="data">
        <tr><th>bahan</th>${Object.keys(M.C_SP).map(k => `<td>${k}</td>`).join('')}</tr>
        <tr><th><i>c</i> (J/(kg·K))</th>${Object.values(M.C_SP).map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p><b>Contoh.</b> ${f(M.HEAT.Q / 1000, 1)} kJ masuk ke ${f(M.HEAT.m, 3)} kg masing-masing air dan aluminium: air naik Δ<i>T</i> = ${f(M.HEAT.Q, 0)}/((${f(M.HEAT.m, 3)})(${M.C_SP.water})) = ${f(M.heatDT(M.HEAT.Q, 'water'))} K, aluminium ${f(M.heatDT(M.HEAT.Q, 'aluminum'))} K. Kalor jenis air yang besar menjelaskan mengapa air menghangat dan mendingin dengan lambat.</p>
      <p>Kalor dihantarkan melalui lempeng atau batang dengan laju yang ditentukan oleh bahan dan bentuknya:</p>
      <div class="eq">${tex(String.raw`\frac{Q}{\Delta t} = \frac{kA\,\Delta T}{L}`)}</div>
      <p><i>A</i> adalah luas penampang, <i>L</i> panjang yang ditempuh kalor, Δ<i>T</i> beda suhu di sepanjangnya, dan <i>k</i> <b>konduktivitas termal</b> bahan: tembaga ${M.K_TH.copper}, aluminium ${M.K_TH.aluminum}, kaca ${f(M.K_TH.glass, 2)}, kayu ${f(M.K_TH.wood, 2)} W/(m·K).</p>
      <p><b>Contoh.</b> Batang tembaga dengan <i>A</i> = ${sci(M.ROD.A, 1)} m² dan <i>L</i> = ${f(M.ROD.L, 2)} m menghubungkan ${M.ROD.TH} °C dengan ${M.ROD.TC} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{Q}{\Delta t} &= \frac{(${M.ROD.k})(${tsci(M.ROD.A, 1)})(${M.ROD.TH - M.ROD.TC})}{${f(M.ROD.L, 2)}} \\ &= ${f(M.ROD_RATE)}\ \text{W}\end{aligned}`)}</div>
      <p>Batang yang sama dari kaca hanya akan melewatkan ${f(M.ROD_GLASS, 4)} W. Gandakan luasnya dan lajunya menjadi dua kali; gandakan panjangnya dan lajunya menjadi separuh.</p>`,
    cam: { target: [ST.cond - 1.3, -0.4, 0], az: 6, el: 8, dist: 34 }, lit: 'rod', look: {}, scene: 'cond',
    fig: "Kalor sama, kenaikan tidak sama; kalor sepanjang batang",
  },
  {
    kicker: '16.8', title: "Entropi dan hukum kedua termodinamika", sub: "energi menyebar, dan tetap tersebar",
    body: `
      <p class="lede">Angkat sekatnya dan gas menyebar ke separuh kotak yang kosong. Tidak ada yang mendorongnya ke sana: atom-atom itu hanya bergerak, dan jauh lebih banyak cara bagi ${M.ENT.n} atom untuk tersebar di seluruh kotak daripada terkumpul di satu separuh. Peluang menemukan semua ${M.ENT.n} kembali di separuh kiri sekaligus adalah (½)<sup>${M.ENT.n}</sup>, sekitar ${sci(M.ALL_LEFT, 0)}.</p>
      <p><b>Entropi</b> mengukur seberapa tersebar energi suatu sistem, pada atom-atomnya dan di ruang. Entropi adalah fungsi keadaan: ia hanya bergantung pada keadaan sistem, bukan pada bagaimana sistem sampai di sana. Sistem yang dibiarkan sendiri bergerak menuju keadaan berentropi terbesar, yaitu kesetimbangan.</p>
      <p><b>Hukum kedua termodinamika</b>: entropi total sistem terisolasi tidak pernah berkurang. Dalam proses tak terbalikkan, seperti gas yang menyebar, kalor yang mengalir dari panas ke dingin, atau gesekan, entropi bertambah. Ia tetap konstan hanya dalam proses terbalikkan yang ideal.</p>
      <p>Itulah sebabnya kalor mengalir dari panas ke dingin dengan sendirinya. Energi yang tersebar pada kedua benda memiliki entropi lebih besar daripada energi yang menumpuk di benda panas.</p>
      <p>Entropi sistem yang <i>tidak</i> terisolasi dapat berkurang, selama entropi lingkungannya bertambah setidaknya sama banyak. Air yang membeku di freezer kehilangan entropi; kalor freezer, yang dilepas ke dapur, menaikkan entropi dapur lebih banyak lagi.</p>`,
    cam: { target: [ST.entropy - 1.5, -0.2, 0], az: 10, el: 10, dist: 27 }, lit: 'sbar', look: {}, scene: 'entropy',
    fig: "Gas menyebar ke dalam ruang hampa",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const K = x => `${x.toFixed(0)} K`, J = x => `${f(x, 0)} J`;
export const PLATES = {
  gasbox: { text: `Argon pada ${M.KIN.T} K. Setiap atom bergerak dalam garis lurus sampai mengenai dinding (atau, pada gas nyata, atom lain), lalu memantul secara lenting sempurna.`, facts: () => [['temperature', K(M.KIN.T)], ['v_rms', `${f(M.V_KIN, 0)} m/s`], ['K_avg', `${sci(M.kAvg(M.KIN.T))} J`]] },
  tracer: { text: "Satu atom, ditelusuri. Di antara pantulan, kecepatannya (biru) konstan; di dinding, komponen yang tegak lurus dinding berbalik dan yang lain tidak berubah.", facts: s => { const g = M.KIN_GAS[0], l = M.kinLaps(s.c); return [["bergerak dalam x", M.going(g, l) > 0 ? "menuju dinding kanan" : "menuju dinding kiri"], ["tumbukan pada dinding kanan per putaran", `${M.KIN_HITS}`]]; } },
  wall: { text: "Setiap pantulan membalik momentum atom yang tegak lurus dinding, sehingga dinding memperoleh 2mvₓ. Gaya adalah momentum yang diperoleh per detik dari semua pantulan; tekanan adalah gaya itu per satuan luas.", facts: () => [["dorongan dari satu pantulan tegak lurus", `${sci(M.DP_KIN)} kg·m/s`], ['P', 'F⊥/A']] },
  mbCold: { text: `Laju atom-atom argon pada ${M.MB.T1} K. Tinggi kurva menunjukkan berapa banyak atom yang memiliki tiap laju; luas di bawahnya adalah jumlah atom.`, facts: () => [["laju paling mungkin", `${f(M.vPeak(M.MB.T1), 0)} m/s`], ['v_rms', `${f(M.vrms(M.MB.T1), 0)} m/s`]] },
  mbHot: { text: "Gas yang sama pada suhu yang naik dan turun. Lebih panas: puncak bergeser ke laju yang lebih tinggi dan turun, dan kurva melebar. Luasnya, jumlah atom, tidak berubah.", facts: s => [['T', K(M.mbT(s.c))], ['v_rms', `${f(M.vrms(M.mbT(s.c)), 0)} m/s`], ['K_avg', `${sci(M.kAvg(M.mbT(s.c)))} J`]] },
  vrms: { text: "Laju akar rata-rata kuadrat: laju atom dengan energi kinetik rata-rata. Ia sebanding dengan √T, sehingga menaikkan suhu empat kali lipat menggandakannya.", facts: s => [["v_rms sekarang", `${f(M.vrms(M.mbT(s.c)), 0)} m/s`], ["pada 300 K", `${f(M.vrms(M.MB.T1), 0)} m/s`]] },
  rigid: { text: `${M.LAW.n.toFixed(3)} mol gas, ${f(M.LAW_N / 1e23, 2)} × 10²³ atom, dalam kotak yang tidak dapat berubah ukuran. Memanaskannya mempercepat atom-atomnya, dan mereka mengenai dinding lebih keras dan lebih sering.`, facts: s => [['T', `${M.lawT(s.c).toFixed(0)} °C = ${(M.lawT(s.c) + M.K0).toFixed(0)} K`], ['P', `${f(M.lawP(M.lawT(s.c)) / 1000)} kPa`]] },
  pushes: { text: "Gaya gas pada setiap dinding, sama per meter persegi ke segala arah. Pada volume konstan ia sebanding dengan suhu mutlak.", facts: s => [['P', `${f(M.lawP(M.lawT(s.c)) / 1000)} kPa`]] },
  ptLine: { text: `Tekanan terhadap suhu untuk ${M.LAW.n.toFixed(3)} mol dalam ${L(M.LAW.V)}, diukur antara 0 °C dan 100 °C. Sebuah garis lurus.`, facts: () => [["pada 0 °C", `${f(M.lawP(0) / 1000)} kPa`], ["pada 100 °C", `${f(M.lawP(100) / 1000)} kPa`]] },
  ptLine2: { text: `Gas separuh banyaknya dalam kotak yang sama: tekanan separuhnya pada setiap suhu. Gradien berbeda, titik nol sama.`, facts: () => [["pada 0 °C", `${f(M.lawP(0, M.LAW.n2) / 1000)} kPa`], ["pada 100 °C", `${f(M.lawP(100, M.LAW.n2) / 1000)} kPa`]] },
  zero: { text: "Kedua garis, jika diperpanjang, mencapai tekanan nol pada suhu yang sama, −273 °C. Gas apa pun begitu. Itulah nol mutlak, 0 K, nol pada skala kelvin.", facts: () => [["nol mutlak", `−${M.K0} °C = 0 K`]] },
  blockA: { text: `Balok yang lebih panas. Atom-atomnya bergetar di sekitar tempat tetap, lebih kuat daripada balok B; pada bidang sentuh mereka mengoper energi ke atom-atom B.`, facts: s => [['temperature', `${f(M.tA(s.c))} °C`]] },
  blockB: { text: "Balok yang lebih dingin, dari logam dan massa yang sama dengan A. Ia memperoleh persis energi yang hilang dari A.", facts: s => [['temperature', `${f(M.tB(s.c))} °C`]] },
  flow: { text: "Aliran bersih energi, dari yang lebih panas ke yang lebih dingin. Ia terbesar saat suhunya paling berbeda dan berhenti saat suhunya sama: kesetimbangan termal.", facts: s => [["A − B", `${f(M.tA(s.c) - M.tB(s.c))} °C`], ["aliran bersih", M.tA(s.c) - M.tB(s.c) > 0.5 ? "A → B" : "tidak ada: kesetimbangan"]] },
  tgraph: { text: "Kedua suhu terhadap waktu. Mereka mendekat dengan cepat pada awalnya, lalu lebih lambat, menuju suhu akhir yang sama.", facts: s => [['A', `${f(M.tA(s.c))} °C`], ['B', `${f(M.tB(s.c))} °C`], ['final', `${M.T_EQ} °C`]] },
  cylinder: { text: `${P.n.toFixed(3)} mol gas ideal monoatomik. Energi dalamnya hanyalah energi kinetik atom-atomnya, U = (3/2)nRT, sehingga ia naik dan turun bersama suhu.`, facts: s => [['V', L(M.pistV(s.c))], ['T', K(M.pistT(s.c))], ['U', J(1.5 * P.n * M.R * M.pistT(s.c))]] },
  piston: { text: `Piston bebas di bawah sebuah beban. Apa pun yang dilakukan gas, beban menjaga tekanannya pada ${f(P.P / 1000, 0)} kPa: prosesnya isobarik.`, facts: s => [['P', `${f(P.P / 1000, 0)} kPa`], ['V', L(M.pistV(s.c))]] },
  heatQ: { text: "Kalor masuk ke gas saat memuai dari A ke B; kalor keluar saat dimampatkan kembali.", facts: s => [["Q dari A", J(M.pistQ(M.pistV(s.c)))]] },
  bars: { text: "Hukum pertama, dari keadaan A: kalor masuk (Q) ditambah usaha yang dilakukan pada gas (W) adalah perubahan energi dalamnya (ΔU). Saat memuai, W negatif: gas melakukan usaha mengangkat beban.", facts: s => { const v = M.pistV(s.c); return [['Q', J(M.pistQ(v))], ['W', J(M.pistW(v))], ["ΔU = Q + W", J(M.pistDU(v))]]; } },
  pvPath: { text: "Keadaan gas, pada grafik tekanan terhadap volume. Pada tekanan konstan ia bergerak sepanjang garis datar, melewati isoterm yang lebih panas saat memuai.", facts: s => [['P', `${f(P.P / 1000, 0)} kPa`], ['V', L(M.pistV(s.c))], ['T', K(M.pistT(s.c))]] },
  work: { text: "Luas di bawah lintasan: besar usahanya, PΔV. Saat memuai, usaha yang dilakukan pada gas negatif.", facts: s => [['W', J(M.pistW(M.pistV(s.c)))]] },
  isobaric: { text: "Tekanan konstan. Gas memuai dan menghangat: kalor masuk adalah kenaikan U ditambah usaha yang dilakukan gas.", facts: () => [['W', J(PR.isobaric.W)], ['ΔU', J(PR.isobaric.dU)], ['Q', J(PR.isobaric.Q)]] },
  isothermal: { text: "Suhu konstan, sepanjang isoterm PV = konstan. U tidak berubah, sehingga kalor masuk sama dengan usaha yang dilakukan gas.", facts: () => [['W', J(PR.isothermal.W)], ['ΔU', "0 J"], ['Q', J(PR.isothermal.Q)]] },
  adiabatic: { text: "Tidak ada kalor masuk atau keluar. Gas melakukan usahanya dari energi dalamnya sendiri, sehingga mendingin: lintasannya jatuh di bawah isoterm.", facts: () => [['W', J(PR.adiabatic.W)], ['ΔU', J(PR.adiabatic.dU)], ['Q', "0 J"]] },
  isochoric: { text: "Volume konstan: lintasan vertikal, tanpa luas, tanpa usaha. Setiap joule kalor masuk ke atau keluar dari U.", facts: () => [['W', "0 J"], ["ΔU = Q", J(PR.isochoric.dU)]] },
  pvNow: { text: "Proses yang sedang berjalan, dan luas di bawah lintasannya: besar usahanya. Proses berjalan dari A lalu kembali sepanjang lintasan yang sama, proses kebalikannya, tempat setiap tanda berganti.", facts: s => { const p = M.PROC[M.pvStage(s.c)], u = M.pvU(s.c); return [['process', p.name], ["W sejauh ini", J(M.pvWork(p, u))], ["W seluruhnya", J(p.W)]]; } },
  water: { text: `${M.HEAT.m.toFixed(3)} kg air. Kalor jenisnya besar, sehingga kalor yang sama menaikkan suhunya paling sedikit.`, facts: s => [["Q masuk", `${f(M.heatQ(s.c) / 1000, 2)} kJ`], ['ΔT', `${f(M.heatDT(M.heatQ(s.c), 'water'))} K`], ['c', `${M.C_SP.water} J/(kg·K)`]] },
  alum: { text: `${M.HEAT.m.toFixed(3)} kg aluminium. Kalor yang sama dengan air menaikkan suhunya ${f(M.C_SP.water / M.C_SP.aluminum, 2)} kali lebih banyak.`, facts: s => [["Q masuk", `${f(M.heatQ(s.c) / 1000, 2)} kJ`], ['ΔT', `${f(M.heatDT(M.heatQ(s.c), 'aluminum'))} K`], ['c', `${M.C_SP.aluminum} J/(kg·K)`]] },
  hot: { text: `Reservoir yang dijaga pada ${M.ROD.TH} °C: ia memasok kalor tanpa mendingin.`, facts: () => [['T', `${M.ROD.TH} °C`]] },
  cold: { text: `Reservoir yang dijaga pada ${M.ROD.TC} °C: ia menyerap kalor tanpa menghangat.`, facts: () => [['T', `${M.ROD.TC} °C`]] },
  rod: { text: "Kalor dihantarkan sepanjang batang, dari atom ke atom, dari ujung panas ke ujung dingin. Pada keadaan tunak, energi yang sama melewati setiap penampang tiap detik.", facts: () => [["Q/Δt = kAΔT/L", `${f(M.ROD_RATE)} W`], ["k (tembaga)", `${M.ROD.k} W/(m·K)`], ["kalau dari kaca", `${f(M.ROD_GLASS, 4)} W`]] },
  gradient: { text: "Suhu sepanjang batang turun dalam garis lurus dari panas ke dingin. Makin curam turunnya (ΔT lebih besar, L lebih pendek), makin cepat kalor mengalir.", facts: () => [['ΔT/L', `${f((M.ROD.TH - M.ROD.TC) / M.ROD.L, 0)} K/m`]] },
  expand: { text: `${M.ENT.n} atom. Begitu sekat hilang, tidak ada yang menghalangi mereka menyeberang; mereka menyebar ke seluruh kotak dan tetap tersebar.`, facts: s => [["di separuh kiri", `${M.entLeft(s.c)}`], ["di separuh kanan", `${M.ENT.n - M.entLeft(s.c)}`]] },
  partition: { text: "Mengangkatnya tidak melakukan usaha pada gas dan tidak menambah kalor. Penyebaran terjadi dengan sendirinya: proses tak terbalikkan.", facts: () => [] },
  sbar: { text: "Entropi gas naik saat ia menyebar dan tetap pada nilai maksimumnya, kesetimbangan. Kotak ini terisolasi, sehingga entropi tidak pernah dapat turun kembali.", facts: s => [['spread', `${(100 * M.entSpread(s.c)).toFixed(0)}%`], ["peluang semuanya kembali ke kiri", `${sci(M.ALL_LEFT, 0)}`]] },
};
