// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
// scientific notation: HTML, and the same inside tex
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const nuc = (A, Z, s) => `<sup>${A}</sup><sub>${Z}</sub>${s}`;
const L = M.LEVELS;

export const PAGES = [
  {
    kicker: "Bab 19", title: "Fisika modern", sub: "foton, atom, dan inti",
    body: `
      <p class="lede">Sekitar tahun 1900, cahaya dan atom berhenti berperilaku seperti yang dikatakan fisika gelombang dan partikel. Cahaya ternyata datang dalam bongkahan energi. Elektron dalam atom ternyata hanya berada pada tingkat-tingkat tertentu. Inti ternyata pecah pada saat-saat acak.</p>
      <p>Pada gambar, elektron atom hidrogen turun dari tingkat 3 ke tingkat 2. Elektron itu kehilangan ${f(M.dE(3, 2), 2)} eV, dan energi itu keluar sebagai satu foton dengan panjang gelombang ${f(M.lamOf(M.dE(3, 2)), 0)} nm: cahaya merah. Setiap atom hidrogen di mana pun di alam semesta memancarkan warna yang persis sama ini, dan begitulah para astronom menemukan hidrogen di bintang.</p>
      <p>Bab ini mengikuti gagasan itu dari cahaya sampai ke inti: foton dan gelombang materi, tingkat energi atom dan spektrum yang dihasilkannya, pijaran benda panas, cahaya yang mengeluarkan elektron dari logam, foton yang terpantul dari elektron, dan inti itu sendiri, yang melepaskan energi ketika membelah, bergabung, atau meluruh.</p>`,
    cam: { target: [ST.spec + 0.1, -1.0, 0], az: 10, el: 6, dist: 30 }, lit: 'emitted', look: {}, scene: 'spec',
    fig: "Elektron turun satu tingkat",
  },
  {
    kicker: '19.1', title: "Teori kuantum dan dualitas gelombang–partikel", sub: "cahaya datang dalam foton, materi punya panjang gelombang",
    body: `
      <p class="lede">Cahaya adalah gelombang: ia mengalami difraksi dan interferensi. Tetapi cahaya diserap dan dipancarkan dalam bongkahan yang disebut <b>foton</b>. Foton tidak bermassa dan tidak bermuatan, dan membawa energi yang ditentukan oleh frekuensinya:</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}`)}</div>
      <p><i>h</i> adalah tetapan Planck, ${sci(M.H)} J·s atau ${sci(M.H_EV)} eV·s. Dalam eV dan nm, <i>hc</i> = ${M.HC} eV·nm, sehingga energi foton mudah dicari.</p>
      <p><b>Contoh.</b> Cahaya hijau dengan panjang gelombang ${M.PH.lam} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f &= \frac{c}{\lambda} = ${ts(M.PH_F)}\ \text{Hz} \\ E &= hf = ${M.PH_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>Hasilnya sama dari <i>hc</i>/λ = ${M.HC}/${M.PH.lam}. Dalam kaca (<i>n</i> = ${M.PH.n.toFixed(2)}) foton melambat menjadi <i>c</i>/<i>n</i> = ${sci(M.PH_V)} m/s dan panjang gelombangnya memendek menjadi ${f(M.PH_LAMG, 0)} nm, tetapi frekuensinya, dan karena itu energinya, tetap sama.</p>
      <p>Foton juga membawa momentum, <i>p</i> = <i>h</i>/λ. De Broglie membalik gagasan ini: setiap partikel dengan momentum <i>p</i> memiliki panjang gelombang</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>Elektron dengan laju ${sci(M.EL.v)} m/s memiliki <i>p</i> = ${sci(M.EL_P)} kg·m/s dan λ = ${sci(M.EL_LAM)} m, kira-kira sebesar jarak antar atom dalam kristal, sehingga kristal mendifraksikan elektron. Sebuah bola bisbol (${M.BALL.m} kg pada ${f(M.BALL.v, 0)} m/s) memiliki λ = ${sci(M.BALL_LAM)} m, terlalu kecil untuk pernah terlihat.</p>
      <p>Tembakkan elektron ke dua celah satu per satu. Tiap elektron mendarat di satu titik, seperti partikel. Tetapi titik-titik itu lama-kelamaan membentuk pita terang dan gelap, tepat di tempat gelombang yang melewati kedua celah akan berinterferensi. Tak satu pun gambaran itu sendirian adalah kebenaran utuh: inilah <b>dualitas gelombang–partikel</b>. Teori kuantum juga mengatakan bahwa energi suatu sistem terikat, seperti elektron yang tertahan dalam atom, hanya dapat bernilai tertentu.</p>`,
    cam: { target: [ST.dual - 0.3, 0.3, 0], az: 4, el: 6, dist: 30 }, lit: 'screen', look: {}, scene: 'dual',
    fig: "Elektron membentuk pola interferensi satu per satu",
  },
  {
    kicker: '19.2', title: "Model atom Bohr", sub: "orbit yang memuat gelombang utuh",
    body: `
      <p class="lede">Atom adalah inti yang kecil dan padat berisi proton dan neutron dengan elektron di sekelilingnya. Sebuah inti ditulis <sup><i>A</i></sup><sub><i>Z</i></sub>X: <i>Z</i> adalah jumlah proton (menentukan unsurnya), <i>A</i> jumlah proton ditambah neutron. Isotop suatu unsur memiliki <i>Z</i> yang sama dan <i>A</i> yang berbeda. Atom dengan elektron lebih banyak atau lebih sedikit daripada protonnya disebut ion.</p>
      <p>Dalam model Bohr untuk hidrogen, elektron bergerak melingkar mengelilingi proton, dan gaya Coulomb-lah yang membuatnya terus berputar:</p>
      <div class="eq">${tex(String.raw`\frac{k e^2}{r^2} = \frac{m v^2}{r}`)}</div>
      <p>Hanya sebagian lingkaran yang diperbolehkan: yaitu yang kelilingnya sama dengan bilangan bulat kali panjang gelombang de Broglie elektron, sehingga gelombangnya menutup pada dirinya sendiri sebagai gelombang berdiri:</p>
      <div class="eq">${tex(String.raw`2\pi r = n\lambda, \quad n = 1, 2, 3, \dots`)}</div>
      <p><b>Contoh.</b> Orbit terkecil memiliki <i>r</i> = ${sci(M.R1)} m. Selesaikan persamaan gaya untuk mencari laju, lalu cari panjang gelombangnya:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= \sqrt{\frac{k e^2}{m r}} = ${ts(M.bohrV(1))}\ \text{m/s} \\ \lambda &= \frac{h}{mv} = ${ts(M.bohrLam(1))}\ \text{m} \\ 2\pi r &= ${ts(2 * Math.PI * M.R1)}\ \text{m}\end{aligned}`)}</div>
      <p>Kelilingnya sama dengan satu panjang gelombang: inilah orbit <i>n</i> = 1. Orbit berikutnya berjari-jari 4 dan 9 kali lebih besar, dan memuat 2 dan 3 panjang gelombang.</p>
      <p>Setiap orbit yang diperbolehkan memiliki energinya sendiri. Untuk hidrogen:</p>
      <table class="data">
        <tr><th><i>n</i></th>${L.map((_, i) => `<td>${i + 1}</td>`).join('')}<td>∞</td></tr>
        <tr><th><i>E</i> (eV)</th>${L.map(e => `<td>${f(e, 2)}</td>`).join('')}<td>0</td></tr>
      </table>
      <p>Energinya negatif karena elektron terikat: nol adalah elektron yang baru saja bebas dari atom. Model ini dipakai di sini hanya untuk tingkat energinya; model ini tidak mengatakan apa pun tentang bentuk orbital.</p>`,
    cam: { target: [ST.bohr - 0.6, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'orbit', look: {}, scene: 'bohr',
    fig: "Orbit yang memuat 1, 2, dan 3 panjang gelombang",
  },
  {
    kicker: '19.3', title: "Spektrum emisi dan absorpsi", sub: "satu foton untuk setiap lompatan antartingkat",
    body: `
      <p class="lede">Elektron dalam atom hanya dapat berpindah tingkat dengan memperoleh atau melepas energi yang tepat sama dengan selisih antartingkat. Ketika itu terjadi lewat cahaya, satu foton membawa energi tersebut:</p>
      <div class="eq">${tex(String.raw`hf = \frac{hc}{\lambda} = \Delta E = |E_\text{upper} - E_\text{lower}|`)}</div>
      <p><b>Diagram tingkat energi</b> menggambar setiap tingkat sebagai anak tangga pada energinya. Turun satu anak tangga <b>memancarkan</b> foton; naik satu anak tangga <b>menyerap</b> foton, dan hanya foton yang energinya sesuai dengan selisih itu yang diserap. Foton lain lewat begitu saja.</p>
      <p><b>Contoh.</b> Pada gambar, sebuah atom hidrogen memulai dengan elektronnya di tingkat 2:</p>
      <table class="data">
        <tr><th>lompatan</th><th>Δ<i>E</i> (eV)</th><th>λ = ${M.HC}/Δ<i>E</i> (nm)</th><th></th></tr>
        ${M.SPEC_STEPS.map(([a, b]) => `<tr><td>${a} → ${b}</td><td>${f(M.dE(a, b), 2)}</td><td>${f(M.lamOf(M.dE(a, b)), 0)}</td><td>${b > a ? "diserap, biru-hijau" : M.lamOf(M.dE(a, b)) > 700 ? "dipancarkan, inframerah" : "dipancarkan, merah"}</td></tr>`).join('')}
      </table>
      <p>Energi yang diambil, ${f(M.dE(2, 4), 2)} eV, sama dengan energi yang dilepas dalam dua penurunan itu, ${f(M.dE(4, 3), 2)} + ${f(M.dE(3, 2), 2)}.</p>
      <p>Gas panas dari satu unsur memancarkan cahaya hanya pada panjang gelombang lompatannya sendiri: <b>spektrum emisi</b> berupa garis-garis terang. Cahaya putih yang dilewatkan melalui gas dingin dari unsur yang sama kehilangan tepat panjang gelombang itu: <b>spektrum absorpsi</b>, garis-garis gelap pada pita yang kontinu. Setiap unsur memiliki tingkat energinya sendiri, sehingga garis-garisnya mengenali unsur tersebut.</p>
      <p>Energi untuk melepaskan elektron sepenuhnya disebut <b>energi ionisasi</b>. Energi ini terbesar dari keadaan dasar: ${f(M.IONIZE, 1)} eV untuk hidrogen dari <i>n</i> = 1, hanya ${f(-L[1], 2)} eV dari <i>n</i> = 2.</p>`,
    cam: { target: [ST.spec + 0.1, -1.0, 0], az: 0, el: 4, dist: 30 }, lit: 'levels', look: {}, scene: 'spec',
    fig: "Serap satu foton, pancarkan dua",
  },
  {
    kicker: '19.4', title: "Radiasi benda hitam", sub: "pijaran benda panas hanya bergantung pada suhunya",
    body: `
      <p class="lede"><b>Benda hitam</b> menyerap semua radiasi yang jatuh padanya. Ketika dipanaskan, ia berpijar dengan spektrum kontinu yang bentuknya hanya bergantung pada suhunya, bukan pada bahan penyusunnya. Bintang, filamen lampu, dan kulitmu semuanya mendekati benda hitam.</p>
      <p>Seiring naiknya suhu, benda hitam memancarkan lebih banyak pada setiap panjang gelombang, dan puncaknya bergeser ke panjang gelombang yang lebih pendek: sebatang besi berpijar merah suram, lalu jingga, lalu putih. <b>Hukum Wien</b> menentukan letak puncaknya:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max} = \frac{b}{T}, \quad b = 2.90\times 10^{-3}\ \text{m}\cdot\text{K}`)}</div>
      <table class="data">
        <tr><th></th><th><i>T</i> (K)</th><th>λ<sub>maks</sub></th></tr>
        <tr><td>permukaan Matahari</td><td>${M.SUN.T}</td><td>${f(M.SUN_LAM, 0)} nm, tampak</td></tr>
        <tr><td>filamen lampu</td><td>${M.LAMP.T}</td><td>${f(M.LAMP_LAM, 0)} nm, inframerah</td></tr>
        <tr><td>seseorang</td><td>${M.BODY.T}</td><td>${f(M.BODY_LAM, 2)} μm, inframerah</td></tr>
      </table>
      <p>Daya total yang dipancarkan, yaitu luas di bawah kurva dikali luas permukaan, tumbuh sebanding pangkat empat suhu (<b>Stefan–Boltzmann</b>):</p>
      <div class="eq">${tex(String.raw`P = A\sigma T^4, \quad \sigma = 5.67\times 10^{-8}\ \text{W/(m}^2\cdot\text{K}^4)`)}</div>
      <p><b>Contoh.</b> Matahari, bola berjari-jari ${sci(M.SUN.R)} m pada ${M.SUN.T} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= 4\pi R^2 = ${ts(M.SUN_A)}\ \text{m}^2 \\ \sigma T^4 &= ${ts(M.SUN_FLUX)}\ \text{W/m}^2 \\ P &= A\sigma T^4 = ${ts(M.SUN_P)}\ \text{W}\end{aligned}`)}</div>
      <p>Menggandakan suhu mengalikan daya dengan 2<sup>4</sup> = 16. Teori gelombang meramalkan bahwa benda hitam akan memancarkan tanpa batas pada panjang gelombang pendek. Planck memperbaiki kurvanya dengan menganggap energi dipancarkan dalam bongkahan sebesar <i>hf</i>: langkah pertama teori kuantum.</p>`,
    cam: { target: [ST.bb, 0.2, 0], az: 0, el: 4, dist: 29 }, lit: 'peak', look: {}, scene: 'bb',
    fig: "Makin panas: makin terang, dan makin biru",
  },
  {
    kicker: '19.5', title: "Efek fotolistrik", sub: "satu foton membebaskan satu elektron",
    body: `
      <p class="lede">Cahaya yang disinarkan pada kaleng logam yang bersih dapat melepaskan elektron darinya. Cara terjadinya tidak dapat dijelaskan oleh cahaya sebagai gelombang:</p>
      <p>Di bawah <b>frekuensi ambang</b> tidak ada elektron yang keluar, seterang apa pun cahayanya. Di atasnya, elektron langsung keluar, bahkan dalam cahaya redup. Energi kinetik maksimumnya bergantung pada frekuensi, bukan pada kecerahan; cahaya yang lebih terang membebaskan lebih banyak elektron, bukan elektron yang lebih cepat.</p>
      <p>Penjelasan Einstein: setiap foton memberikan seluruh energinya <i>hf</i> kepada satu elektron. Membebaskan elektron membutuhkan setidaknya <b>fungsi kerja</b> φ logam itu, dan sisanya menjadi energi kinetik:</p>
      <div class="eq">${tex(String.raw`K_\text{max} = hf - \phi`)}</div>
      <p><b>Contoh.</b> Sebuah logam memiliki φ = ${f(M.PE.phi, 2)} eV. Ambangnya, dan apa yang dilakukan cahaya ${M.PE.lamA} nm dan ${M.PE.lamB} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f_0 &= \frac{\phi}{h} = ${ts(M.PE_F0)}\ \text{Hz} \\ E_{${M.PE.lamA}} &= \frac{${M.HC}}{${M.PE.lamA}} = ${M.PE_EA.toFixed(2)}\ \text{eV} \\ K_\text{max} &= ${M.PE_EA.toFixed(2)} - ${M.PE.phi.toFixed(2)} = ${M.PE_KA.toFixed(2)}\ \text{eV} \\ E_{${M.PE.lamB}} &= \frac{${M.HC}}{${M.PE.lamB}} = ${M.PE_EB.toFixed(2)}\ \text{eV} < \phi\end{aligned}`)}</div>
      <p>Foton ${M.PE.lamB} nm tidak membebaskan elektron pada kecerahan berapa pun; panjang gelombang terpanjang yang berhasil adalah ${M.HC}/${f(M.PE.phi, 2)} = ${f(M.PE_LAM0, 0)} nm.</p>
      <p>Untuk mengukur <i>K</i><sub>maks</sub>, tegangan dipasang melintasi celah sehingga mendorong elektron kembali, lalu dinaikkan sampai arus tepat berhenti. Pada <b>potensial penghenti</b> ini, bahkan elektron tercepat pun terdorong balik: <i>e</i>Δ<i>V</i><sub>s</sub> = <i>K</i><sub>maks</sub>, sehingga Δ<i>V</i><sub>s</sub> = ${f(M.PE_VS, 2)} V pada ${M.PE.lamA} nm.</p>
      <p>Grafik <i>K</i><sub>maks</sub> terhadap <i>f</i> adalah garis lurus dengan gradien <i>h</i>, sama untuk setiap logam. Garis itu memotong sumbu-<i>f</i> pada ambang <i>f</i><sub>0</sub>, dan jika diperpanjang ke belakang bertemu sumbu-<i>K</i> di −φ.</p>`,
    cam: { target: [ST.photo + 0.5, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'kgraph', look: {}, scene: 'photo',
    fig: "Tidak ada elektron di bawah ambang",
  },
  {
    kicker: '19.6', title: "Hamburan Compton", sub: "foton memantul dari elektron",
    body: `
      <p class="lede">Sinar-X yang dihamburkan oleh elektron dalam zat padat keluar dengan panjang gelombang yang lebih panjang daripada saat masuk, dan makin tajam pembelokannya, makin panjang. Gelombang akan menghambur pada panjang gelombangnya sendiri. Partikel yang bertumbukan dan melepas energi tidak demikian.</p>
      <p>Compton menganggapnya sebagai tumbukan antara foton dan elektron bebas yang diam, dengan energi dan momentum sama-sama kekal, memakai <i>E</i> = <i>hf</i> dan <i>p</i> = <i>h</i>/λ untuk foton. Foton yang terhambur memiliki energi lebih kecil, dan karena itu panjang gelombang lebih panjang, sebesar</p>
      <div class="eq">${tex(String.raw`\Delta\lambda = \frac{h}{m_e c}(1 - \cos\theta)`)}</div>
      <p>dengan θ adalah sudut belokan foton. <i>h</i>/(<i>m</i><sub>e</sub><i>c</i>) = ${sci(M.H / (M.ME * M.C))} m, sehingga pergeseran ini berarti hanya untuk sinar-X dan sinar gama yang panjang gelombangnya pendek.</p>
      <p><b>Contoh.</b> Sebuah foton sinar-X ${f(M.CO.lam, 4)} nm terhambur sebesar θ = ${M.CO.th}°:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta\lambda &= \frac{h}{m_e c}(1 - \cos ${M.CO.th}^\circ) \\ &= ${f(M.CO_SHIFT, 5)}\ \text{nm} \\ \lambda' &= ${f(M.CO.lam, 4)} + ${f(M.CO_SHIFT, 5)} = ${f(M.CO_LAM2, 5)}\ \text{nm} \\ E &= ${M.HC}/${f(M.CO.lam, 4)} = ${f(M.CO_E0, 0)}\ \text{keV} \\ E' &= ${M.HC}/${f(M.CO_LAM2, 5)} = ${f(M.CO_E2, 1)}\ \text{keV}\end{aligned}`)}</div>
      <p>Elektron terpental dengan ${f(M.CO_KE, 1)} keV yang hilang dari foton. Momentum adalah vektor, dan kekal sepanjang kedua sumbu. Foton datang sepanjang <i>x</i> dengan <i>p</i> = <i>h</i>/λ = ${sci(M.CO_P0)} kg·m/s dan pergi sepanjang <i>y</i> dengan <i>h</i>/λ′ = ${sci(M.CO_P2)} kg·m/s, sehingga elektron harus membawa (dalam kg·m/s)</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p_x &= ${ts(M.CO_P0)} \\ p_y &= -${ts(M.CO_P2)} \\ p_e &= \sqrt{p_x^2 + p_y^2} = ${ts(M.CO_PE)} \\ \phi &= \tan^{-1}\frac{|p_y|}{p_x} = ${f(M.CO_PHI, 1)}^\circ\end{aligned}`)}</div>
      <p>Elektron bergerak menjauh ${f(M.CO_PHI, 1)}° di bawah sumbu-<i>x</i>. Pada diagram momentum, momentum foton sebelum tumbukan sama dengan momentum foton sesudahnya ditambah momentum elektron, ujung ke pangkal.</p>`,
    cam: { target: [ST.comp + 0.6, 0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'pdiag', look: {}, scene: 'comp',
    fig: "Momentum kekal dalam dua dimensi",
  },
  {
    kicker: '19.7', title: "Fisi dan fusi", sub: "massa yang hilang menjadi energi",
    body: `
      <p class="lede">Proton-proton dalam inti saling tolak, namun inti tetap utuh. <b>Gaya kuat</b>, yang menarik setiap nukleon ke tetangga terdekatnya, yang menjaganya. Reaksi inti menata ulang nukleon; ia mempertahankan nomor nukleon, muatan, momentum, dan energi, dengan menghitung massa sebagai energi:</p>
      <div class="eq">${tex(String.raw`E = mc^2, \quad 1\ \text{u} = 931\ \text{MeV}/c^2`)}</div>
      <p>Jika produk memiliki massa lebih kecil daripada pereaksi, massa yang hilang telah menjadi energi, dibawa pergi sebagai energi kinetik produk atau sebagai foton.</p>
      <p><b>Fusi</b> menggabungkan inti ringan. Deuterium dan tritium berfusi menjadi helium dan sebuah neutron:</p>
      <table class="data">
        <tr><th>sebelum (u)</th><td><sup>2</sup>H ${M.MU.H2}</td><td><sup>3</sup>H ${M.MU.H3}</td><td>${M.FU_IN.toFixed(6)}</td></tr>
        <tr><th>sesudah (u)</th><td><sup>4</sup>He ${M.MU.He4}</td><td>n ${M.MU.n}</td><td>${M.FU_OUT.toFixed(6)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta m &= ${M.FU_IN.toFixed(6)} - ${M.FU_OUT.toFixed(6)} \\ &= ${M.FU_DM.toFixed(6)}\ \text{u} \\ E &= (${M.FU_DM.toFixed(6)})(931) \\ &= ${M.FU_E.toFixed(1)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Kedua produk terlempar berlawanan arah dengan momentum yang sama besar, sehingga neutron yang ringan mengambil sebagian besar energi: ${M.FU_KN.toFixed(1)} MeV, dan helium ${M.FU_KHE.toFixed(1)} MeV.</p>
      <p><b>Fisi</b> membelah inti berat. Sebuah neutron lambat yang diserap uranium-235 dapat membelahnya:</p>
      <div class="eq">${tex(String.raw`\text{n} + {}^{235}_{92}\text{U} \rightarrow {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3\,\text{n}`)}</div>
      <p>Nukleon (236) dan muatan (92) seimbang. Massa (${M.MU.U235}, ${M.MU.Ba141}, dan ${M.MU.Kr92} u) menyisakan Δ<i>m</i> = ${M.FI_DM.toFixed(6)} u, atau ${f(M.FI_E, 0)} MeV (${sci(M.FI_J)} J) dari satu inti. Fisi bersifat <b>terinduksi</b> bila sebuah partikel menumbuk inti, seperti di sini, dan <b>spontan</b> bila inti yang tidak stabil membelah sendiri. Ke-3 neutron itu dapat melanjutkan membelah lebih banyak inti.</p>`,
    cam: { target: [ST.nuc - 0.2, -0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'massbar', look: {}, scene: 'nuc',
    fig: "Satu inti membelah; dua inti berfusi",
  },
  {
    kicker: '19.8', title: "Peluruhan inti dan waktu paruh", sub: "acak untuk satu inti, dapat diprediksi untuk banyak inti",
    body: `
      <p class="lede">Inti yang tidak stabil dapat berubah dengan sendirinya, tanpa dorongan dari luar, menjadi satu atau lebih inti yang berbeda, atau menjadi tingkat energi yang lebih rendah dari inti yang sama. Inilah <b>peluruhan radioaktif</b>.</p>
      <p>Kapan satu inti tertentu akan meluruh tidak dapat diprediksi: setiap inti dari suatu isotop memiliki peluang meluruh yang sama dalam setiap detik, berapa pun usianya. Dengan banyak inti, peluang itu membuat jumlah yang tersisa turun dengan cara yang dapat diprediksi. <b>Waktu paruh</b> <i>t</i><sub>½</sub> adalah waktu bagi separuhnya untuk meluruh:</p>
      <div class="eq">${tex(String.raw`N = N_0 e^{-\lambda t}, \quad \lambda = \frac{\ln 2}{t_{1/2}}`)}</div>
      <p>λ adalah <b>konstanta peluruhan</b>. Setelah tiap waktu paruh, jumlah yang tersisa menjadi separuhnya, sehingga hukum yang sama dapat ditulis <i>N</i> = <i>N</i><sub>0</sub>(½)<sup><i>t</i>/<i>t</i><sub>½</sub></sup>.</p>
      <p><b>Contoh.</b> Sebuah isotop hipotetis memiliki <i>t</i><sub>½</sub> = ${f(M.DEC.half)} jam, dan cuplikan dimulai dengan ${sci(M.EX.N0, 1)} inti:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{0.693}{${f(M.DEC.half)}\ \text{h}} = ${M.DEC_L.toFixed(4)}\ \text{h}^{-1} \\ N(${f(M.EX.t)}\ \text{h}) &= ${ts(M.EX.N0, 1)}\,(\tfrac12)^{3} \\ &= ${ts(M.EX_N, 1)} \\ N(${f(M.EX.t2)}\ \text{h}) &= ${ts(M.EX.N0, 1)}\,e^{-${(M.DEC_L * M.EX.t2).toFixed(3)}} \\ &= ${ts(M.EX_N2)}\end{aligned}`)}</div>
      <p>${f(M.EX.t)} jam adalah tiga waktu paruh, tersisa seperdelapan. ${f(M.EX.t2)} jam bukan kelipatan bulat waktu paruh, sehingga eksponensial diperlukan.</p>
      <p>Gambar mengikuti ${M.DEC.N0} inti. Setelah satu waktu paruh, tersisa ${M.decCount(M.DEC.half)}, tidak tepat ${M.DEC.N0 / 2}: dengan sedikit inti, faktor kebetulan terlihat. Dengan miliaran inti dalam cuplikan nyata, kurvanya diikuti hampir persis. Waktu paruh berkisar dari sepersekian detik sampai miliaran tahun.</p>`,
    cam: { target: [ST.dec, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'ncurve', look: {}, scene: 'dec',
    fig: "Separuh tersisa setiap waktu paruh",
  },
  {
    kicker: '19.9', title: "Jenis-jenis peluruhan radioaktif", sub: "alfa, beta, dan gama",
    body: `
      <p class="lede">Cara sebuah inti meluruh bergantung pada isotopnya. Dalam setiap peluruhan, nomor nukleon dan muatan sama sebelum dan sesudahnya.</p>
      <p><b>Peluruhan alfa.</b> Inti memancarkan partikel alfa, inti helium-4: 2 proton dan 2 neutron. <i>A</i> turun 4 dan <i>Z</i> turun 2.</p>
      <div class="eq">${tex(String.raw`{}^{238}_{92}\text{U} \rightarrow {}^{234}_{90}\text{Th} + {}^{4}_{2}\text{He}`)}</div>
      <p><b>Peluruhan beta-minus.</b> Sebuah neutron dalam inti menjadi proton, memancarkan elektron dan antineutrino. <i>A</i> tetap dan <i>Z</i> naik 1.</p>
      <div class="eq">${tex(String.raw`{}^{14}_{6}\text{C} \rightarrow {}^{14}_{7}\text{N} + {}^{0}_{-1}e + \bar{\nu}`)}</div>
      <p><b>Peluruhan beta-plus.</b> Sebuah proton menjadi neutron, memancarkan <b>positron</b> (antipartikel elektron: massa sama, muatan +<i>e</i>) dan neutrino. <i>Z</i> turun 1.</p>
      <div class="eq">${tex(String.raw`{}^{22}_{11}\text{Na} \rightarrow {}^{22}_{10}\text{Ne} + {}^{0}_{+1}e + \nu`)}</div>
      <p><b>Peluruhan gama.</b> Inti yang tertinggal dalam keadaan tereksitasi, sering kali setelah peluruhan alfa atau beta, turun ke tingkat yang lebih rendah dan memancarkan foton berenergi tinggi. <i>A</i> dan <i>Z</i> tidak berubah.</p>
      <div class="eq">${tex(String.raw`{}^{60}_{28}\text{Ni}^{*} \rightarrow {}^{60}_{28}\text{Ni} + \gamma`)}</div>
      <p>Neutrino tidak bermuatan dan hampir tidak bermassa, dan nyaris tidak berinteraksi dengan materi. Dalam peluruhan beta, neutrino membawa sebagian energi, dan menjaga <b>bilangan lepton</b> tetap seimbang: elektron atau positron dan neutrinonya dihitung +1 dan −1.</p>
      <table class="data">
        <tr><th>peluruhan</th><th>dipancarkan</th><th>Δ<i>A</i></th><th>Δ<i>Z</i></th></tr>
        <tr><td>α</td><td>${nuc(4, 2, "He")}</td><td>−4</td><td>−2</td></tr>
        <tr><td>β<sup>−</sup></td><td>e<sup>−</sup> dan sebuah antineutrino</td><td>0</td><td>+1</td></tr>
        <tr><td>β<sup>+</sup></td><td>e<sup>+</sup> dan sebuah neutrino</td><td>0</td><td>−1</td></tr>
        <tr><td>γ</td><td>sebuah foton</td><td>0</td><td>0</td></tr>
      </table>`,
    cam: { target: [ST.types, -0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'betam', look: {}, scene: 'types',
    fig: "Alfa, beta-minus, beta-plus, gama",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const nm = x => `${x.toFixed(0)} nm`, eV = (x, n = 2) => `${f(x, n)} eV`;
const ab = k => { const s = M.sums(k); return [['nucleons', `${s.A[0]} → ${s.A[1]}`], ['charge', `${s.Z[0]} → ${s.Z[1]}`]]; };
export const PLATES = {
  photon: { text: `Satu foton cahaya hijau, ${M.PH.lam} nm. Bagaimanapun cahaya disebarkan atau diredupkan, ia diserap satu foton demi satu foton, masing-masing dengan energi yang sama.`, facts: () => [["E = hc/λ", eV(M.PH_E)], ['f', `${sci(M.PH_F)} Hz`], ["p = h/λ", `${sci(M.PH_P)} kg·m/s`]] },
  slits: { text: "Dua celah sempit. Tiap elektron melewatinya sebagai gelombang yang menyebar dari kedua celah, dan ditemukan di satu titik pada layar.", facts: () => [["λ elektron", `${sci(M.EL_LAM)} m`], ['at', `${sci(M.EL.v)} m/s`]] },
  screen: { text: "Layar, dilihat dari depan. Tiap titik adalah satu elektron yang tiba. Satu per satu terlihat acak; bersama-sama mereka membentuk pita yang akan dibuat gelombang.", facts: s => [["elektron sejauh ini", `${M.dualN(s.c)}`]] },
  nucleus: { text: "Inti hidrogen: satu proton. Ia menahan elektron dengan gaya Coulomb.", facts: () => [['charge', '+e'], ["gaya pada n = 1", `${sci(M.BOHR_F1)} N`]] },
  orbit: { text: "Orbit yang diperbolehkan: kelilingnya memuat bilangan bulat panjang gelombang elektron, sehingga gelombangnya menutup pada dirinya sendiri.", facts: s => { const n = M.bohrN(s.c); return [['n', `${n}`], ['radius', `${sci(M.bohrR(n))} m`], ["panjang gelombang di sekeliling", `${n}`], ['E', eV(M.lev(n))]]; } },
  electron: { text: "Elektron. Tarikan Coulomb ke arah proton (abu-abu) adalah gaya sentripetal yang membelokkan kecepatannya (biru).", facts: s => { const n = M.bohrN(s.c); return [['speed', `${sci(M.bohrV(n))} m/s`], ["λ = h/mv", `${sci(M.bohrLam(n))} m`]]; } },
  levels: { text: "Tingkat energi hidrogen, digambar sesuai skala. Nol adalah elektron yang baru saja bebas; celahnya mengecil ke arah sana.", facts: s => [["tingkat sekarang", `${Math.round(M.specLevel(s.c))}`], ['E', eV(M.levE(M.specLevel(s.c)))], ["untuk ionisasi dari n = 1", eV(M.IONIZE, 1)]] },
  atomE: { text: "Elektron, pada satu tingkat atau sedang melompat di antara dua tingkat.", facts: s => [['E', eV(M.levE(M.specLevel(s.c)))]] },
  emitted: { text: "Foton yang dilepas saat elektron turun. Masing-masing membawa tepat energi di antara kedua tingkat.", facts: () => [['4 → 3', `${eV(M.dE(4, 3))}, ${nm(M.lamOf(M.dE(4, 3)))}`], ['3 → 2', `${eV(M.dE(3, 2))}, ${nm(M.lamOf(M.dE(3, 2)))}`]] },
  absorbed: { text: "Sebuah foton yang energinya sesuai dengan celah dari tingkat 2 ke tingkat 4, diserap. Foton yang tidak sesuai dengan celah mana pun akan lewat begitu saja.", facts: () => [['2 → 4', `${eV(M.dE(2, 4))}, ${nm(M.lamOf(M.dE(2, 4)))}`]] },
  strip: { text: "Bagian tampak dari spektrum hidrogen: garis terang pada emisi, panjang gelombang yang sama hilang pada absorpsi. Semuanya berakhir atau bermula di tingkat 2.", facts: () => [3, 4, 5].map(n => [`${n} → 2`, nm(M.lamOf(M.dE(n, 2)))]) },
  planck: { text: "Spektrum benda hitam: daya yang dipancarkan pada tiap panjang gelombang. Bentuknya ditentukan oleh suhu saja.", facts: s => [['T', `${M.bbT(s.c).toFixed(0)} K`]] },
  peak: { text: "Puncak kurva, pada λmaks = b/T. Puncak bergeser ke panjang gelombang yang lebih pendek saat suhu naik.", facts: s => [['λmax', nm(M.wien(M.bbT(s.c)) * 1e9)], ['T', `${M.bbT(s.c).toFixed(0)} K`]] },
  area: { text: "Luas di bawah kurva: daya total yang dipancarkan per meter persegi, σT⁴. Ia tumbuh sebanding pangkat empat T.", facts: s => [['σT⁴', `${(M.SIGMA * M.bbT(s.c) ** 4 / 1e6).toFixed(1)} MW/m²`]] },
  band: { text: "Pita tampak, 400 sampai 700 nm. Di bawah sekitar 4000 K sebagian besar cahaya adalah inframerah.", facts: () => [] },
  metal: { text: `Permukaan logam bersih dengan fungsi kerja φ = ${M.PE.phi.toFixed(2)} eV: energi paling sedikit yang membebaskan salah satu elektronnya.`, facts: () => [['φ', eV(M.PE.phi)], ["ambang f₀", `${sci(M.PE_F0)} Hz`]] },
  light: { text: "Cahaya yang tiba sebagai foton, masing-masing berenergi hf. Frekuensi lebih tinggi: energi per foton lebih besar, panjang gelombang lebih pendek.", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['hf', eV(M.H_EV * M.peF(s.c))]] },
  pelec: { text: "Elektron terlepas, satu per foton, dengan energi kinetik hingga hf − φ. Di bawah ambang, tidak ada.", facts: s => { const k = M.kmax(M.peF(s.c)); return [['K_max', k > 0 ? eV(k) : "tidak ada yang bebas"]]; } },
  kgraph: { text: "K_maks terhadap frekuensi: garis lurus dengan gradien h. Garis memotong sumbu-f di ambang dan, jika diperpanjang, bertemu sumbu-K di −φ.", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['K_max', eV(Math.max(M.kmax(M.peF(s.c)), 0))], ['slope', `${sci(M.H_EV)} eV·s`]] },
  xray: { text: `Foton sinar-X yang datang, ${f(M.CO.lam, 4)} nm.`, facts: () => [['E', `${f(M.CO_E0, 0)} keV`], ["p = h/λ", `${sci(M.CO_P0)} kg·m/s`]] },
  scattered: { text: `Foton yang terhambur, dibelokkan sebesar ${M.CO.th}°: energi lebih kecil, sehingga panjang gelombang lebih panjang.`, facts: () => [['λ′', `${f(M.CO_LAM2, 5)} nm`], ['E′', `${f(M.CO_E2, 1)} keV`], ['p′', `${sci(M.CO_P2)} kg·m/s`]] },
  recoil: { text: "Elektron, semula diam, terpental dengan energi dan momentum yang hilang dari foton.", facts: () => [["energi kinetik", `${f(M.CO_KE, 1)} keV`], ['momentum', `${sci(M.CO_PE)} kg·m/s`], ['direction', `${f(M.CO_PHI, 1)}° di bawah x`]] },
  pdiag: { text: "Momentum sebelum = momentum sesudah. Momentum foton yang datang (merah) adalah jumlah, ujung ke pangkal, dari momentum foton terhambur dan elektron (biru).", facts: () => [["p sebelum", `${sci(M.CO_P0)}`], ["p′ foton", `${sci(M.CO_P2)}`], ["p elektron", `${sci(M.CO_PE)}`]] },
  fission: { text: "Uranium-235 menyerap sebuah neutron dan membelah menjadi barium-141, kripton-92, dan tiga neutron.", facts: () => [["massa yang hilang", `${M.FI_DM.toFixed(6)} u`], ['energy', `${f(M.FI_E, 0)} MeV`]] },
  fusion: { text: "Deuterium (1 proton, 1 neutron) dan tritium (1 proton, 2 neutron) berfusi menjadi helium-4 dan sebuah neutron.", facts: () => [['energy', `${M.FU_E.toFixed(1)} MeV`], ["neutron mendapat", `${M.FU_KN.toFixed(1)} MeV`], ["helium mendapat", `${M.FU_KHE.toFixed(1)} MeV`]] },
  massbar: { text: "Massa sebelum dan sesudah fusi, dari 5.000 u ke atas. Irisan merah adalah massa yang menjadi energi.", facts: () => [['before', `${M.FU_IN.toFixed(6)} u`], ['after', `${M.FU_OUT.toFixed(6)} u`], ["Δm × 931", `${M.FU_E.toFixed(1)} MeV`]] },
  sample: { text: `${M.DEC.N0} inti dari isotop hipotetis. Merah: belum meluruh. Yang mana berikutnya murni kebetulan.`, facts: s => { const tt = M.decT(s.c); return [['time', `${tt.toFixed(1)} h`], ['left', `${M.decCount(tt)}`]]; } },
  ncurve: { text: "N = N₀e^(−λt): jumlah yang tersisa, separuh setiap waktu paruh. Titik biru adalah hitungan dalam cuplikan.", facts: s => { const tt = M.decT(s.c); return [['t', `${tt.toFixed(1)} h`], ['N₀e^(−λt)', M.decN(tt).toFixed(1)], ['counted', `${M.decCount(tt)}`], ['t½', `${f(M.DEC.half)} h`]]; } },
  alpha: { text: "Uranium-238 memancarkan partikel alfa, inti helium-4, dan menjadi torium-234.", facts: () => ab('alpha') },
  betam: { text: "Pada karbon-14, sebuah neutron menjadi proton, memancarkan elektron dan antineutrino. Intinya menjadi nitrogen-14.", facts: () => ab('betam') },
  betap: { text: "Pada natrium-22, sebuah proton menjadi neutron, memancarkan positron dan neutrino. Intinya menjadi neon-22.", facts: () => ab('betap') },
  gamma: { text: "Inti nikel-60 yang tereksitasi, tertinggal setelah peluruhan beta, turun ke keadaan dasarnya dan memancarkan foton sinar gama.", facts: () => ab('gamma') },
};
