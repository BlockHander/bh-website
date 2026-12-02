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
    kicker: "Bab 19", title: "Fizik moden", sub: "foton, atom dan nukleus",
    body: `
      <p class="lede">Sekitar tahun 1900, cahaya dan atom berhenti berkelakuan seperti yang dikatakan oleh fizik gelombang dan zarah. Cahaya rupa-rupanya tiba dalam ketulan tenaga. Elektron dalam atom rupa-rupanya hanya berada pada aras tertentu. Nukleus rupa-rupanya berpecah pada saat yang rawak.</p>
      <p>Dalam rajah, elektron atom hidrogen jatuh dari aras 3 ke aras 2. Ia kehilangan ${f(M.dE(3, 2), 2)} eV, dan tenaga itu keluar sebagai satu foton berpanjang gelombang ${f(M.lamOf(M.dE(3, 2)), 0)} nm: cahaya merah. Setiap atom hidrogen di mana-mana dalam alam semesta memancarkan warna yang sama tepat ini, dan inilah cara ahli astronomi menjumpai hidrogen dalam bintang.</p>
      <p>Bab ini mengikuti idea itu dari cahaya hingga ke nukleus: foton dan gelombang jirim, aras tenaga atom dan spektrum yang dihasilkannya, pijaran objek panas, cahaya yang menumbuk elektron keluar daripada logam, foton yang melantun daripada elektron, dan nukleus itu sendiri, yang membebaskan tenaga apabila ia berbelah, bergabung atau mereput.</p>`,
    cam: { target: [ST.spec + 0.1, -1.0, 0], az: 10, el: 6, dist: 30 }, lit: 'emitted', look: {}, scene: 'spec',
    fig: "Elektron jatuh satu aras",
  },
  {
    kicker: '19.1', title: "Teori kuantum dan dualiti gelombang–zarah", sub: "cahaya datang dalam foton, jirim mempunyai panjang gelombang",
    body: `
      <p class="lede">Cahaya ialah gelombang: ia membelau dan berinterferens. Tetapi ia diserap dan dipancarkan dalam ketulan, yang dipanggil <b>foton</b>. Foton tiada jisim dan tiada cas, dan membawa tenaga yang ditetapkan oleh frekuensinya:</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}`)}</div>
      <p><i>h</i> ialah pemalar Planck, ${sci(M.H)} J·s atau ${sci(M.H_EV)} eV·s. Dalam eV dan nm, <i>hc</i> = ${M.HC} eV·nm, yang menjadikan tenaga foton mudah dicari.</p>
      <p><b>Contoh.</b> Cahaya hijau berpanjang gelombang ${M.PH.lam} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f &= \frac{c}{\lambda} = ${ts(M.PH_F)}\ \text{Hz} \\ E &= hf = ${M.PH_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>Hasil yang sama daripada <i>hc</i>/λ = ${M.HC}/${M.PH.lam}. Dalam kaca (<i>n</i> = ${M.PH.n.toFixed(2)}) foton menjadi perlahan kepada <i>c</i>/<i>n</i> = ${sci(M.PH_V)} m/s dan panjang gelombangnya memendek kepada ${f(M.PH_LAMG, 0)} nm, tetapi frekuensinya, dan oleh itu tenaganya, kekal sama.</p>
      <p>Foton juga membawa momentum, <i>p</i> = <i>h</i>/λ. De Broglie memutarbalikkannya: sebarang zarah yang bermomentum <i>p</i> mempunyai panjang gelombang</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>Elektron pada ${sci(M.EL.v)} m/s mempunyai <i>p</i> = ${sci(M.EL_P)} kg·m/s dan λ = ${sci(M.EL_LAM)} m, kira-kira jarak antara atom dalam hablur, jadi hablur membelaukan elektron. Sebiji besbol (${M.BALL.m} kg pada ${f(M.BALL.v, 0)} m/s) mempunyai λ = ${sci(M.BALL_LAM)} m, terlalu kecil untuk dilihat.</p>
      <p>Tembakkan elektron ke dua celah satu demi satu. Setiap satu mendarat di satu titik, seperti zarah. Tetapi titik-titik itu membentuk pinggir cerah dan gelap, tepat di tempat gelombang yang melalui kedua-dua celah akan berinterferens. Tiada satu gambaran pun yang sendirian ialah keseluruhan kebenaran: inilah <b>dualiti gelombang–zarah</b>. Teori kuantum juga mengatakan bahawa tenaga sistem terikat, seperti elektron yang terikat dalam atom, hanya boleh mengambil nilai tertentu.</p>`,
    cam: { target: [ST.dual - 0.3, 0.3, 0], az: 4, el: 6, dist: 30 }, lit: 'screen', look: {}, scene: 'dual',
    fig: "Elektron membina pinggir interferens satu demi satu",
  },
  {
    kicker: '19.2', title: "Model atom Bohr", sub: "orbit yang memuatkan panjang gelombang bulat",
    body: `
      <p class="lede">Atom ialah nukleus kecil dan tumpat yang terdiri daripada proton dan neutron dengan elektron di sekelilingnya. Nukleus ditulis <sup><i>A</i></sup><sub><i>Z</i></sub>X: <i>Z</i> ialah bilangan proton (unsur yang mana), <i>A</i> ialah bilangan proton campur neutron. Isotop sesuatu unsur mempunyai <i>Z</i> yang sama dan <i>A</i> yang berbeza. Atom yang mempunyai elektron lebih atau kurang daripada proton ialah ion.</p>
      <p>Dalam model hidrogen Bohr, elektron bergerak membulat mengelilingi proton, dan daya Coulomb yang membuatnya terus berputar:</p>
      <div class="eq">${tex(String.raw`\frac{k e^2}{r^2} = \frac{m v^2}{r}`)}</div>
      <p>Hanya sesetengah bulatan dibenarkan: yang lilitannya ialah nombor bulat panjang gelombang de Broglie elektron itu, supaya gelombangnya bertemu dengan dirinya sebagai gelombang pegun:</p>
      <div class="eq">${tex(String.raw`2\pi r = n\lambda, \quad n = 1, 2, 3, \dots`)}</div>
      <p><b>Contoh.</b> Orbit terkecil mempunyai <i>r</i> = ${sci(M.R1)} m. Selesaikan persamaan daya untuk mencari laju, kemudian cari panjang gelombang:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= \sqrt{\frac{k e^2}{m r}} = ${ts(M.bohrV(1))}\ \text{m/s} \\ \lambda &= \frac{h}{mv} = ${ts(M.bohrLam(1))}\ \text{m} \\ 2\pi r &= ${ts(2 * Math.PI * M.R1)}\ \text{m}\end{aligned}`)}</div>
      <p>Lilitan itu ialah satu panjang gelombang: inilah orbit <i>n</i> = 1. Orbit seterusnya berjejari 4 dan 9 kali ganda lebih besar, dan memuatkan 2 dan 3 panjang gelombang.</p>
      <p>Setiap orbit yang dibenarkan mempunyai tenaganya sendiri. Bagi hidrogen:</p>
      <table class="data">
        <tr><th><i>n</i></th>${L.map((_, i) => `<td>${i + 1}</td>`).join('')}<td>∞</td></tr>
        <tr><th><i>E</i> (eV)</th>${L.map(e => `<td>${f(e, 2)}</td>`).join('')}<td>0</td></tr>
      </table>
      <p>Tenaga itu negatif kerana elektron terikat: sifar ialah elektron yang baru bebas daripada atom. Model ini digunakan di sini untuk aras tenaganya sahaja; ia tidak mengatakan apa-apa tentang bentuk orbital.</p>`,
    cam: { target: [ST.bohr - 0.6, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'orbit', look: {}, scene: 'bohr',
    fig: "Orbit yang memuatkan 1, 2 dan 3 panjang gelombang",
  },
  {
    kicker: '19.3', title: "Spektrum pancaran dan serapan", sub: "satu foton bagi setiap lompatan antara aras",
    body: `
      <p class="lede">Elektron dalam atom hanya boleh menukar aras dengan memperoleh atau kehilangan tepat tenaga antara kedua-duanya. Apabila ini berlaku dengan cahaya, satu foton membawa tenaga itu:</p>
      <div class="eq">${tex(String.raw`hf = \frac{hc}{\lambda} = \Delta E = |E_\text{upper} - E_\text{lower}|`)}</div>
      <p><b>Gambar rajah aras tenaga</b> melukis setiap aras sebagai anak tangga pada tenaganya. Turun satu anak tangga <b>memancarkan</b> foton; naik satu anak tangga <b>menyerap</b> foton, dan hanya foton yang tenaganya sepadan dengan jurang itu diserap. Yang lain menembusi terus.</p>
      <p><b>Contoh.</b> Dalam rajah, atom hidrogen bermula dengan elektronnya pada aras 2:</p>
      <table class="data">
        <tr><th>lompatan</th><th>Δ<i>E</i> (eV)</th><th>λ = ${M.HC}/Δ<i>E</i> (nm)</th><th></th></tr>
        ${M.SPEC_STEPS.map(([a, b]) => `<tr><td>${a} → ${b}</td><td>${f(M.dE(a, b), 2)}</td><td>${f(M.lamOf(M.dE(a, b)), 0)}</td><td>${b > a ? "diserap, biru-hijau" : M.lamOf(M.dE(a, b)) > 700 ? "dipancarkan, inframerah" : "dipancarkan, merah"}</td></tr>`).join('')}
      </table>
      <p>Tenaga yang diambil, ${f(M.dE(2, 4), 2)} eV, sama dengan tenaga yang dikeluarkan dalam dua penurunan, ${f(M.dE(4, 3), 2)} + ${f(M.dE(3, 2), 2)}.</p>
      <p>Gas panas bagi satu unsur memancarkan cahaya hanya pada panjang gelombang lompatannya sendiri: <b>spektrum pancaran</b> berupa garisan terang. Cahaya putih yang dipancarkan menerusi gas sejuk unsur yang sama kehilangan tepat panjang gelombang itu: <b>spektrum serapan</b>, garisan gelap pada jalur selanjar. Setiap unsur mempunyai set aras tersendiri, jadi garisannya mengenal pasti unsur itu.</p>
      <p>Tenaga untuk menyingkirkan elektron sepenuhnya ialah <b>tenaga pengionan</b>. Ia paling besar daripada keadaan dasar: ${f(M.IONIZE, 1)} eV bagi hidrogen daripada <i>n</i> = 1, hanya ${f(-L[1], 2)} eV daripada <i>n</i> = 2.</p>`,
    cam: { target: [ST.spec + 0.1, -1.0, 0], az: 0, el: 4, dist: 30 }, lit: 'levels', look: {}, scene: 'spec',
    fig: "Serap satu foton, pancarkan dua",
  },
  {
    kicker: '19.4', title: "Sinaran jasad hitam", sub: "pijaran objek panas bergantung pada suhunya sahaja",
    body: `
      <p class="lede"><b>Jasad hitam</b> menyerap semua sinaran yang jatuh ke atasnya. Apabila dipanaskan, ia berpijar dengan spektrum selanjar yang bentuknya bergantung pada suhunya sahaja, bukan pada bahan pembuatnya. Bintang, filamen lampu dan kulit anda semuanya hampir menyerupai jasad hitam.</p>
      <p>Apabila suhu meningkat, jasad hitam memancarkan lebih banyak pada setiap panjang gelombang, dan puncaknya beralih ke panjang gelombang yang lebih pendek: besi pengorek berpijar merah pudar, kemudian oren, kemudian putih. <b>Hukum Wien</b> menentukan puncak itu:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max} = \frac{b}{T}, \quad b = 2.90\times 10^{-3}\ \text{m}\cdot\text{K}`)}</div>
      <table class="data">
        <tr><th></th><th><i>T</i> (K)</th><th>λ<sub>max</sub></th></tr>
        <tr><td>permukaan Matahari</td><td>${M.SUN.T}</td><td>${f(M.SUN_LAM, 0)} nm, boleh dilihat</td></tr>
        <tr><td>filamen lampu</td><td>${M.LAMP.T}</td><td>${f(M.LAMP_LAM, 0)} nm, inframerah</td></tr>
        <tr><td>seorang manusia</td><td>${M.BODY.T}</td><td>${f(M.BODY_LAM, 2)} μm, inframerah</td></tr>
      </table>
      <p>Jumlah kuasa yang dipancarkan, luas di bawah lengkung didarab luas permukaan, meningkat mengikut kuasa empat suhu (<b>Stefan–Boltzmann</b>):</p>
      <div class="eq">${tex(String.raw`P = A\sigma T^4, \quad \sigma = 5.67\times 10^{-8}\ \text{W/(m}^2\cdot\text{K}^4)`)}</div>
      <p><b>Contoh.</b> Matahari, sfera berjejari ${sci(M.SUN.R)} m pada ${M.SUN.T} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= 4\pi R^2 = ${ts(M.SUN_A)}\ \text{m}^2 \\ \sigma T^4 &= ${ts(M.SUN_FLUX)}\ \text{W/m}^2 \\ P &= A\sigma T^4 = ${ts(M.SUN_P)}\ \text{W}\end{aligned}`)}</div>
      <p>Menggandakan suhu mendarabkan kuasa dengan 2<sup>4</sup> = 16. Teori gelombang meramalkan bahawa jasad hitam akan memancar tanpa had pada panjang gelombang pendek. Planck membetulkan lengkung itu dengan menganggap tenaga dipancarkan dalam ketulan <i>hf</i>: langkah pertama teori kuantum.</p>`,
    cam: { target: [ST.bb, 0.2, 0], az: 0, el: 4, dist: 29 }, lit: 'peak', look: {}, scene: 'bb',
    fig: "Lebih panas: lebih cerah, dan lebih biru",
  },
  {
    kicker: '19.5', title: "Kesan fotoelektrik", sub: "satu foton membebaskan satu elektron",
    body: `
      <p class="lede">Cahaya yang disinarkan pada logam yang bersih boleh menumbuk elektron keluar daripadanya. Cara ia berlaku tidak dapat diterangkan oleh cahaya sebagai gelombang:</p>
      <p>Di bawah <b>frekuensi ambang</b> tiada elektron keluar, secerah mana pun cahaya itu. Di atasnya elektron keluar serta-merta, walaupun dalam cahaya malap. Tenaga kinetik maksimumnya bergantung pada frekuensi, bukan kecerahan; cahaya yang lebih cerah membebaskan lebih banyak elektron, bukan elektron yang lebih laju.</p>
      <p>Penjelasan Einstein: setiap foton memberikan semua tenaganya <i>hf</i> kepada satu elektron. Membebaskan elektron memerlukan sekurang-kurangnya <b>fungsi kerja</b> φ logam itu, dan bakinya menjadi tenaga kinetik:</p>
      <div class="eq">${tex(String.raw`K_\text{max} = hf - \phi`)}</div>
      <p><b>Contoh.</b> Sejenis logam mempunyai φ = ${f(M.PE.phi, 2)} eV. Ambangnya, dan kesan cahaya ${M.PE.lamA} nm dan ${M.PE.lamB} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f_0 &= \frac{\phi}{h} = ${ts(M.PE_F0)}\ \text{Hz} \\ E_{${M.PE.lamA}} &= \frac{${M.HC}}{${M.PE.lamA}} = ${M.PE_EA.toFixed(2)}\ \text{eV} \\ K_\text{max} &= ${M.PE_EA.toFixed(2)} - ${M.PE.phi.toFixed(2)} = ${M.PE_KA.toFixed(2)}\ \text{eV} \\ E_{${M.PE.lamB}} &= \frac{${M.HC}}{${M.PE.lamB}} = ${M.PE_EB.toFixed(2)}\ \text{eV} < \phi\end{aligned}`)}</div>
      <p>Foton ${M.PE.lamB} nm tidak membebaskan sebarang elektron pada kecerahan apa pun; panjang gelombang terpanjang yang berkesan ialah ${M.HC}/${f(M.PE.phi, 2)} = ${f(M.PE_LAM0, 0)} nm.</p>
      <p>Untuk mengukur <i>K</i><sub>maks</sub>, voltan dikenakan merentasi celah supaya ia menolak elektron balik, dan dinaikkan sehingga arus baru berhenti. Pada <b>keupayaan henti</b> ini, elektron yang paling laju pun dipatahkan balik: <i>e</i>Δ<i>V</i><sub>s</sub> = <i>K</i><sub>maks</sub>, jadi Δ<i>V</i><sub>s</sub> = ${f(M.PE_VS, 2)} V pada ${M.PE.lamA} nm.</p>
      <p>Graf <i>K</i><sub>maks</sub> melawan <i>f</i> ialah garis lurus yang kecerunannya <i>h</i>, sama bagi setiap logam. Ia memotong paksi-<i>f</i> pada ambang <i>f</i><sub>0</sub>, dan apabila dipanjangkan ke belakang ia bertemu paksi-<i>K</i> pada −φ.</p>`,
    cam: { target: [ST.photo + 0.5, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'kgraph', look: {}, scene: 'photo',
    fig: "Tiada elektron di bawah ambang",
  },
  {
    kicker: '19.6', title: "Serakan Compton", sub: "foton melantun daripada elektron",
    body: `
      <p class="lede">Sinar-X yang diserakkan daripada elektron dalam pepejal keluar dengan panjang gelombang yang lebih panjang daripada ketika masuk, dan semakin tajam ia dipesongkan, semakin panjang. Gelombang akan menyerak pada panjang gelombangnya sendiri. Zarah yang berlanggar dan melepaskan tenaga tidak begitu.</p>
      <p>Compton menganggapnya sebagai perlanggaran antara foton dengan elektron bebas yang pegun, dengan tenaga dan momentum kedua-duanya terabadi, menggunakan <i>E</i> = <i>hf</i> dan <i>p</i> = <i>h</i>/λ bagi foton. Foton yang diserakkan mempunyai tenaga lebih kurang, dan oleh itu panjang gelombang lebih panjang, sebanyak</p>
      <div class="eq">${tex(String.raw`\Delta\lambda = \frac{h}{m_e c}(1 - \cos\theta)`)}</div>
      <p>dengan θ ialah sudut yang dilalui foton semasa berpusing. <i>h</i>/(<i>m</i><sub>e</sub><i>c</i>) = ${sci(M.H / (M.ME * M.C))} m, jadi anjakan itu hanya bererti bagi sinar-X dan sinar gama yang panjang gelombangnya pendek.</p>
      <p><b>Contoh.</b> Foton sinar-X ${f(M.CO.lam, 4)} nm menyerak melalui θ = ${M.CO.th}°:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta\lambda &= \frac{h}{m_e c}(1 - \cos ${M.CO.th}^\circ) \\ &= ${f(M.CO_SHIFT, 5)}\ \text{nm} \\ \lambda' &= ${f(M.CO.lam, 4)} + ${f(M.CO_SHIFT, 5)} = ${f(M.CO_LAM2, 5)}\ \text{nm} \\ E &= ${M.HC}/${f(M.CO.lam, 4)} = ${f(M.CO_E0, 0)}\ \text{keV} \\ E' &= ${M.HC}/${f(M.CO_LAM2, 5)} = ${f(M.CO_E2, 1)}\ \text{keV}\end{aligned}`)}</div>
      <p>Elektron tersentak dengan ${f(M.CO_KE, 1)} keV yang hilang daripada foton. Momentum ialah vektor, dan terabadi di sepanjang kedua-dua paksi. Foton masuk di sepanjang <i>x</i> dengan <i>p</i> = <i>h</i>/λ = ${sci(M.CO_P0)} kg·m/s dan keluar di sepanjang <i>y</i> dengan <i>h</i>/λ′ = ${sci(M.CO_P2)} kg·m/s, jadi elektron mesti membawa (dalam kg·m/s)</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p_x &= ${ts(M.CO_P0)} \\ p_y &= -${ts(M.CO_P2)} \\ p_e &= \sqrt{p_x^2 + p_y^2} = ${ts(M.CO_PE)} \\ \phi &= \tan^{-1}\frac{|p_y|}{p_x} = ${f(M.CO_PHI, 1)}^\circ\end{aligned}`)}</div>
      <p>Elektron bergerak pergi ${f(M.CO_PHI, 1)}° di bawah paksi-<i>x</i>. Dalam gambar rajah momentum, momentum foton sebelum sama dengan momentum foton selepas campur momentum elektron, hujung ke pangkal.</p>`,
    cam: { target: [ST.comp + 0.6, 0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'pdiag', look: {}, scene: 'comp',
    fig: "Momentum terabadi dalam dua dimensi",
  },
  {
    kicker: '19.7', title: "Pembelahan dan pelakuran", sub: "jisim yang hilang menjadi tenaga",
    body: `
      <p class="lede">Proton dalam nukleus saling menolak, namun nukleus tetap bersatu. <b>Daya kuat</b>, yang menarik setiap nukleon kepada jiran-jirannya yang dekat, itulah yang mengikatnya. Tindak balas nukleus menyusun semula nukleon; ia mengekalkan nombor nukleon, cas, momentum dan tenaga, dengan jisim dikira sebagai tenaga:</p>
      <div class="eq">${tex(String.raw`E = mc^2, \quad 1\ \text{u} = 931\ \text{MeV}/c^2`)}</div>
      <p>Jika hasil tindak balas mempunyai jisim yang lebih kecil daripada bahan tindak balas, jisim yang hilang telah menjadi tenaga, dibawa pergi sebagai tenaga kinetik hasil atau sebagai foton.</p>
      <p><b>Pelakuran</b> menggabungkan nukleus ringan. Deuterium dan tritium bergabung menjadi helium dan neutron:</p>
      <table class="data">
        <tr><th>sebelum (u)</th><td><sup>2</sup>H ${M.MU.H2}</td><td><sup>3</sup>H ${M.MU.H3}</td><td>${M.FU_IN.toFixed(6)}</td></tr>
        <tr><th>selepas (u)</th><td><sup>4</sup>He ${M.MU.He4}</td><td>n ${M.MU.n}</td><td>${M.FU_OUT.toFixed(6)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta m &= ${M.FU_IN.toFixed(6)} - ${M.FU_OUT.toFixed(6)} \\ &= ${M.FU_DM.toFixed(6)}\ \text{u} \\ E &= (${M.FU_DM.toFixed(6)})(931) \\ &= ${M.FU_E.toFixed(1)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Kedua-dua hasil tercampak ke arah bertentangan dengan momentum yang sama besar, jadi neutron yang ringan mengambil kebanyakan tenaga: ${M.FU_KN.toFixed(1)} MeV, dan helium ${M.FU_KHE.toFixed(1)} MeV.</p>
      <p><b>Pembelahan</b> memecahkan nukleus berat. Neutron perlahan yang diserap oleh uranium-235 boleh membelahkannya:</p>
      <div class="eq">${tex(String.raw`\text{n} + {}^{235}_{92}\text{U} \rightarrow {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3\,\text{n}`)}</div>
      <p>Nukleon (236) dan cas (92) seimbang. Jisim (${M.MU.U235}, ${M.MU.Ba141} dan ${M.MU.Kr92} u) meninggalkan Δ<i>m</i> = ${M.FI_DM.toFixed(6)} u, atau ${f(M.FI_E, 0)} MeV (${sci(M.FI_J)} J) daripada satu nukleus. Pembelahan <b>teraruh</b> apabila zarah menghentam nukleus, seperti di sini, dan <b>spontan</b> apabila nukleus tidak stabil berbelah dengan sendirinya. 3 neutron itu boleh terus membelahkan lebih banyak nukleus.</p>`,
    cam: { target: [ST.nuc - 0.2, -0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'massbar', look: {}, scene: 'nuc',
    fig: "Satu nukleus berbelah; dua nukleus bergabung",
  },
  {
    kicker: '19.8', title: "Reputan nukleus dan separuh hayat", sub: "rawak bagi satu nukleus, boleh diramal bagi banyak nukleus",
    body: `
      <p class="lede">Nukleus tidak stabil boleh berubah dengan sendirinya, tanpa tolakan dari luar, menjadi satu atau lebih nukleus yang berbeza, atau menjadi aras tenaga yang lebih rendah bagi nukleus yang sama. Inilah <b>reputan radioaktif</b>.</p>
      <p>Bilakah sesuatu nukleus akan mereput tidak dapat diramal: setiap nukleus bagi sesuatu isotop mempunyai peluang yang sama untuk mereput dalam setiap saat, tidak kira umurnya. Dengan banyak nukleus, peluang itu menjadikan bilangan yang tinggal menurun dengan cara yang boleh diramal. <b>Separuh hayat</b> <i>t</i><sub>½</sub> ialah masa untuk separuh daripadanya mereput:</p>
      <div class="eq">${tex(String.raw`N = N_0 e^{-\lambda t}, \quad \lambda = \frac{\ln 2}{t_{1/2}}`)}</div>
      <p>λ ialah <b>pemalar reputan</b>. Selepas setiap separuh hayat, bilangan yang tinggal menjadi separuh, jadi hukum yang sama boleh ditulis <i>N</i> = <i>N</i><sub>0</sub>(½)<sup><i>t</i>/<i>t</i><sub>½</sub></sup>.</p>
      <p><b>Contoh.</b> Isotop andaian mempunyai <i>t</i><sub>½</sub> = ${f(M.DEC.half)} j, dan sampel bermula dengan ${sci(M.EX.N0, 1)} nukleus:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{0.693}{${f(M.DEC.half)}\ \text{h}} = ${M.DEC_L.toFixed(4)}\ \text{h}^{-1} \\ N(${f(M.EX.t)}\ \text{h}) &= ${ts(M.EX.N0, 1)}\,(\tfrac12)^{3} \\ &= ${ts(M.EX_N, 1)} \\ N(${f(M.EX.t2)}\ \text{h}) &= ${ts(M.EX.N0, 1)}\,e^{-${(M.DEC_L * M.EX.t2).toFixed(3)}} \\ &= ${ts(M.EX_N2)}\end{aligned}`)}</div>
      <p>${f(M.EX.t)} j ialah tiga separuh hayat, tinggal satu perlapan. ${f(M.EX.t2)} j bukan nombor bulat separuh hayat, jadi eksponen diperlukan.</p>
      <p>Rajah mengikuti ${M.DEC.N0} nukleus. Selepas satu separuh hayat, ${M.decCount(M.DEC.half)} tinggal, tidak tepat ${M.DEC.N0 / 2}: dengan nukleus yang sedikit, kebetulan kelihatan. Dengan berbilion nukleus dalam sebarang sampel sebenar, lengkung itu diikuti hampir tepat. Separuh hayat berjulat daripada pecahan saat hingga berbilion tahun.</p>`,
    cam: { target: [ST.dec, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'ncurve', look: {}, scene: 'dec',
    fig: "Separuh tinggal selepas setiap separuh hayat",
  },
  {
    kicker: '19.9', title: "Jenis reputan radioaktif", sub: "alfa, beta dan gama",
    body: `
      <p class="lede">Cara nukleus mereput bergantung pada isotop. Dalam setiap reputan, nombor nukleon dan cas adalah sama sebelum dan selepas.</p>
      <p><b>Reputan alfa.</b> Nukleus memancarkan zarah alfa, nukleus helium-4: 2 proton dan 2 neutron. <i>A</i> berkurang 4 dan <i>Z</i> berkurang 2.</p>
      <div class="eq">${tex(String.raw`{}^{238}_{92}\text{U} \rightarrow {}^{234}_{90}\text{Th} + {}^{4}_{2}\text{He}`)}</div>
      <p><b>Reputan beta-tolak.</b> Neutron dalam nukleus menjadi proton, memancarkan elektron dan antineutrino. <i>A</i> kekal sama dan <i>Z</i> bertambah 1.</p>
      <div class="eq">${tex(String.raw`{}^{14}_{6}\text{C} \rightarrow {}^{14}_{7}\text{N} + {}^{0}_{-1}e + \bar{\nu}`)}</div>
      <p><b>Reputan beta-tambah.</b> Proton menjadi neutron, memancarkan <b>positron</b> (antizarah kepada elektron: jisim yang sama, cas +<i>e</i>) dan neutrino. <i>Z</i> berkurang 1.</p>
      <div class="eq">${tex(String.raw`{}^{22}_{11}\text{Na} \rightarrow {}^{22}_{10}\text{Ne} + {}^{0}_{+1}e + \nu`)}</div>
      <p><b>Reputan gama.</b> Nukleus yang tertinggal dalam keadaan teruja, selalunya selepas reputan alfa atau beta, jatuh ke aras yang lebih rendah dan memancarkan foton bertenaga tinggi. <i>A</i> dan <i>Z</i> tidak berubah.</p>
      <div class="eq">${tex(String.raw`{}^{60}_{28}\text{Ni}^{*} \rightarrow {}^{60}_{28}\text{Ni} + \gamma`)}</div>
      <p>Neutrino tiada cas dan hampir tiada jisim, dan hampir tidak berinteraksi dengan jirim. Dalam reputan beta ia membawa pergi sebahagian tenaga, dan ia mengekalkan <b>nombor lepton</b> seimbang: elektron atau positron dan neutrinonya dikira +1 dan −1.</p>
      <table class="data">
        <tr><th>reputan</th><th>dipancarkan</th><th>Δ<i>A</i></th><th>Δ<i>Z</i></th></tr>
        <tr><td>α</td><td>${nuc(4, 2, "He")}</td><td>−4</td><td>−2</td></tr>
        <tr><td>β<sup>−</sup></td><td>e<sup>−</sup> dan antineutrino</td><td>0</td><td>+1</td></tr>
        <tr><td>β<sup>+</sup></td><td>e<sup>+</sup> dan neutrino</td><td>0</td><td>−1</td></tr>
        <tr><td>γ</td><td>satu foton</td><td>0</td><td>0</td></tr>
      </table>`,
    cam: { target: [ST.types, -0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'betam', look: {}, scene: 'types',
    fig: "Alfa, beta-tolak, beta-tambah, gama",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const nm = x => `${x.toFixed(0)} nm`, eV = (x, n = 2) => `${f(x, n)} eV`;
const ab = k => { const s = M.sums(k); return [['nucleons', `${s.A[0]} → ${s.A[1]}`], ['charge', `${s.Z[0]} → ${s.Z[1]}`]]; };
export const PLATES = {
  photon: { text: `Foton cahaya hijau, ${M.PH.lam} nm. Walau bagaimana cahaya itu disebarkan atau dimalapkan, ia diserap satu foton pada satu masa, masing-masing dengan tenaga yang sama.`, facts: () => [["E = hc/λ", eV(M.PH_E)], ['f', `${sci(M.PH_F)} Hz`], ["p = h/λ", `${sci(M.PH_P)} kg·m/s`]] },
  slits: { text: "Dua celah sempit. Setiap elektron melaluinya sebagai gelombang yang merebak dari kedua-dua celah, dan ditemui pada satu titik di skrin.", facts: () => [["λ elektron", `${sci(M.EL_LAM)} m`], ['at', `${sci(M.EL.v)} m/s`]] },
  screen: { text: "Skrin, dilihat dari depan. Setiap titik ialah satu elektron yang tiba. Satu demi satu ia kelihatan rawak; bersama-sama ia membentuk pinggir seperti yang dibentuk oleh gelombang.", facts: s => [["elektron setakat ini", `${M.dualN(s.c)}`]] },
  nucleus: { text: "Nukleus hidrogen: satu proton. Ia memegang elektron dengan daya Coulomb.", facts: () => [['charge', '+e'], ["daya pada n = 1", `${sci(M.BOHR_F1)} N`]] },
  orbit: { text: "Orbit yang dibenarkan: lilitannya memuatkan bilangan bulat panjang gelombang elektron, jadi gelombang itu bertemu dengan dirinya.", facts: s => { const n = M.bohrN(s.c); return [['n', `${n}`], ['radius', `${sci(M.bohrR(n))} m`], ["panjang gelombang sekeliling", `${n}`], ['E', eV(M.lev(n))]]; } },
  electron: { text: "Elektron. Tarikan Coulomb ke arah proton (kelabu) ialah daya memusat yang memutarkan halajunya (biru).", facts: s => { const n = M.bohrN(s.c); return [['speed', `${sci(M.bohrV(n))} m/s`], ["λ = h/mv", `${sci(M.bohrLam(n))} m`]]; } },
  levels: { text: "Aras tenaga hidrogen, dilukis mengikut skala. Sifar ialah elektron yang baru bebas; jurang mengecil ke arahnya.", facts: s => [["aras sekarang", `${Math.round(M.specLevel(s.c))}`], ['E', eV(M.levE(M.specLevel(s.c)))], ["untuk mengion daripada n = 1", eV(M.IONIZE, 1)]] },
  atomE: { text: "Elektron, pada satu aras atau melompat antara dua aras.", facts: s => [['E', eV(M.levE(M.specLevel(s.c)))]] },
  emitted: { text: "Foton yang dipancarkan apabila elektron jatuh. Setiap satu membawa tepat tenaga antara kedua-dua aras.", facts: () => [['4 → 3', `${eV(M.dE(4, 3))}, ${nm(M.lamOf(M.dE(4, 3)))}`], ['3 → 2', `${eV(M.dE(3, 2))}, ${nm(M.lamOf(M.dE(3, 2)))}`]] },
  absorbed: { text: "Foton yang tenaganya sepadan dengan jurang daripada aras 2 ke aras 4, diserap. Foton yang tidak sepadan dengan sebarang jurang akan menembusi terus.", facts: () => [['2 → 4', `${eV(M.dE(2, 4))}, ${nm(M.lamOf(M.dE(2, 4)))}`]] },
  strip: { text: "Bahagian spektrum hidrogen yang boleh dilihat: garisan terang dalam pancaran, panjang gelombang yang sama hilang dalam serapan. Semuanya berakhir atau bermula pada aras 2.", facts: () => [3, 4, 5].map(n => [`${n} → 2`, nm(M.lamOf(M.dE(n, 2)))]) },
  planck: { text: "Spektrum jasad hitam: kuasa yang dipancarkan pada setiap panjang gelombang. Bentuknya ditentukan oleh suhu sahaja.", facts: s => [['T', `${M.bbT(s.c).toFixed(0)} K`]] },
  peak: { text: "Puncak lengkung, pada λmax = b/T. Ia beralih ke panjang gelombang yang lebih pendek apabila suhu meningkat.", facts: s => [['λmax', nm(M.wien(M.bbT(s.c)) * 1e9)], ['T', `${M.bbT(s.c).toFixed(0)} K`]] },
  area: { text: "Luas di bawah lengkung: jumlah kuasa yang dipancarkan per meter persegi, σT⁴. Ia meningkat mengikut kuasa empat T.", facts: s => [['σT⁴', `${(M.SIGMA * M.bbT(s.c) ** 4 / 1e6).toFixed(1)} MW/m²`]] },
  band: { text: "Jalur cahaya nampak, 400 hingga 700 nm. Di bawah kira-kira 4000 K kebanyakan cahaya ialah inframerah.", facts: () => [] },
  metal: { text: `Permukaan logam yang bersih dengan fungsi kerja φ = ${M.PE.phi.toFixed(2)} eV: tenaga paling sedikit yang membebaskan salah satu elektronnya.`, facts: () => [['φ', eV(M.PE.phi)], ["ambang f₀", `${sci(M.PE_F0)} Hz`]] },
  light: { text: "Cahaya tiba sebagai foton, masing-masing bertenaga hf. Frekuensi lebih tinggi: lebih banyak tenaga setiap foton, panjang gelombang lebih pendek.", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['hf', eV(M.H_EV * M.peF(s.c))]] },
  pelec: { text: "Elektron ditumbuk keluar, satu bagi setiap foton, dengan tenaga kinetik sehingga hf − φ. Di bawah ambang, tiada.", facts: s => { const k = M.kmax(M.peF(s.c)); return [['K_max', k > 0 ? eV(k) : "tiada yang bebas"]]; } },
  kgraph: { text: "K_maks melawan frekuensi: garis lurus berkecerunan h. Ia memotong paksi-f pada ambang dan, apabila dipanjangkan, bertemu paksi-K pada −φ.", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['K_max', eV(Math.max(M.kmax(M.peF(s.c)), 0))], ['slope', `${sci(M.H_EV)} eV·s`]] },
  xray: { text: `Foton sinar-X yang masuk, ${f(M.CO.lam, 4)} nm.`, facts: () => [['E', `${f(M.CO_E0, 0)} keV`], ["p = h/λ", `${sci(M.CO_P0)} kg·m/s`]] },
  scattered: { text: `Foton yang diserakkan, dipusing melalui ${M.CO.th}°: tenaga lebih rendah, jadi panjang gelombang lebih panjang.`, facts: () => [['λ′', `${f(M.CO_LAM2, 5)} nm`], ['E′', `${f(M.CO_E2, 1)} keV`], ['p′', `${sci(M.CO_P2)} kg·m/s`]] },
  recoil: { text: "Elektron, pegun sebelum ini, ditolak pergi dengan tenaga dan momentum yang hilang daripada foton.", facts: () => [["tenaga kinetik", `${f(M.CO_KE, 1)} keV`], ['momentum', `${sci(M.CO_PE)} kg·m/s`], ['direction', `${f(M.CO_PHI, 1)}° di bawah x`]] },
  pdiag: { text: "Momentum sebelum = momentum selepas. Momentum foton masuk (merah) ialah hasil tambah, hujung ke pangkal, momentum foton terserak dan elektron (biru).", facts: () => [["p sebelum", `${sci(M.CO_P0)}`], ["p′ foton", `${sci(M.CO_P2)}`], ["p elektron", `${sci(M.CO_PE)}`]] },
  fission: { text: "Uranium-235 menyerap neutron dan berbelah menjadi barium-141, kripton-92 dan tiga neutron.", facts: () => [["jisim hilang", `${M.FI_DM.toFixed(6)} u`], ['energy', `${f(M.FI_E, 0)} MeV`]] },
  fusion: { text: "Deuterium (1 proton, 1 neutron) dan tritium (1 proton, 2 neutron) bergabung menjadi helium-4 dan neutron.", facts: () => [['energy', `${M.FU_E.toFixed(1)} MeV`], ["neutron mendapat", `${M.FU_KN.toFixed(1)} MeV`], ["helium mendapat", `${M.FU_KHE.toFixed(1)} MeV`]] },
  massbar: { text: "Jisim pelakuran sebelum dan selepas, dari 5.000 u ke atas. Hirisan merah ialah jisim yang menjadi tenaga.", facts: () => [['before', `${M.FU_IN.toFixed(6)} u`], ['after', `${M.FU_OUT.toFixed(6)} u`], ["Δm × 931", `${M.FU_E.toFixed(1)} MeV`]] },
  sample: { text: `${M.DEC.N0} nukleus isotop andaian. Merah: belum mereput. Yang mana satu seterusnya ialah kebetulan semata-mata.`, facts: s => { const tt = M.decT(s.c); return [['time', `${tt.toFixed(1)} h`], ['left', `${M.decCount(tt)}`]]; } },
  ncurve: { text: "N = N₀e^(−λt): bilangan yang tinggal, menjadi separuh setiap separuh hayat. Titik biru ialah bilangan dalam sampel.", facts: s => { const tt = M.decT(s.c); return [['t', `${tt.toFixed(1)} h`], ['N₀e^(−λt)', M.decN(tt).toFixed(1)], ['counted', `${M.decCount(tt)}`], ['t½', `${f(M.DEC.half)} h`]]; } },
  alpha: { text: "Uranium-238 memancarkan zarah alfa, nukleus helium-4, dan menjadi torium-234.", facts: () => ab('alpha') },
  betam: { text: "Dalam karbon-14, neutron menjadi proton, memancarkan elektron dan antineutrino. Nukleus menjadi nitrogen-14.", facts: () => ab('betam') },
  betap: { text: "Dalam natrium-22, proton menjadi neutron, memancarkan positron dan neutrino. Nukleus menjadi neon-22.", facts: () => ab('betap') },
  gamma: { text: "Nukleus nikel-60 yang teruja, ditinggalkan oleh reputan beta, jatuh ke keadaan dasarnya dan memancarkan foton sinar gama.", facts: () => ab('gamma') },
};
