// The chapter, page by page (IB Physics B.2, the greenhouse effect): text on the left, and for the figure on the
// right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const exp10 = x => Math.floor(Math.log10(Math.abs(x)));
// 3.83 × 10²⁶ as HTML, and as tex
const sci = (x, n = 2) => { const e = exp10(x); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const tsci = (x, n = 2) => { const e = exp10(x); return String.raw`${(x / 10 ** e).toFixed(n)} \times 10^{${e}}`; };
const W2 = x => `${x.toFixed(0)} W/m²`;
const S = M.SUN, Ea = M.EARTH, al = Ea.albedo;

export const PAGES = [
  {
    kicker: "Bab 20", title: "Kesan rumah hijau", sub: "sinaran masuk, sinaran keluar",
    body: `
      <p class="lede">Cahaya matahari mencurah melalui udara dan memanaskan tanah. Tanah yang hangat itu seterusnya bersinar, dalam inframerah, dan sebahagian besar sinaran itu tidak pernah sampai ke angkasa: beberapa gas dalam udara menyerapnya dan menghantar sebahagiannya kembali ke bawah.</p>
      <p>Dalam rajah, manik merah ialah cahaya matahari yang masuk; manik biru ialah inframerah, naik dari permukaan, tertangkap dalam lapisan udara dan dipancarkan semula ke atas dan ke bawah. Permukaan akhirnya lebih panas daripada jika tiada udara langsung, kira-kira ${f(Ea.Tobs - M.T_BARE, 0)} K.</p>
      <p>Bab ini, untuk IB Physics, membina gambaran itu daripada bahagiannya: cara setiap jasad panas memancar, hukum sinaran jasad hitam, kememancaran dan albedo, cahaya matahari yang sampai ke Bumi, imbangan tenaga planet, cara gas rumah hijau menyerap inframerah, dan apa yang berlaku apabila lebih banyak gas itu ditambah.</p>`,
    cam: { target: [ST.atmos, 0.7, 0], az: 12, el: 10, dist: 38 }, lit: 'irPaths', look: {}, scene: 'atmos',
    fig: "Cahaya matahari masuk, inframerah terperangkap",
  },
  {
    kicker: "B.2 · IB Fizik", title: "Sinaran terma dan jasad hitam", sub: "semua yang hangat bercahaya",
    body: `
      <p class="lede">Setiap objek di atas sifar mutlak memancarkan sinaran elektromagnet. Zarah bercasnya bergetar dengan gerakan terma, dan cas yang memecut memancar. Inilah <b>sinaran terma</b>.</p>
      <p>Objek yang lebih panas memancar lebih banyak, dan pada panjang gelombang yang lebih pendek. Gelung dapur pada beberapa ratus kelvin bersinar hanya dalam inframerah, yang anda rasa tetapi tidak nampak; dipanaskan lagi ia bersinar merah malap, kemudian oren. Manusia, tanah dan lautan, hampir 300 K, memancar hampir sepenuhnya dalam inframerah.</p>
      <p>Objek juga menyerap sinaran yang jatuh kepadanya. <b>Jasad hitam</b> ialah objek unggul yang menyerap <i>semua</i> sinaran yang jatuh kepadanya, pada setiap panjang gelombang, tanpa memantulkan apa-apa. Ia juga pemancar terbaik yang mungkin: pada suhu tertentu tiada permukaan memancar lebih banyak. Sinaran yang dipancarkannya hanya bergantung pada suhunya, bukan pada apa ia dibuat.</p>
      <p>Lubang kecil pada dinding rongga tertutup hampir tepat sebuah jasad hitam. Cahaya yang masuk melantun di dalam dan diserap sedikit pada setiap lantunan sebelum ia dapat menemui lubang itu semula.</p>
      <p><b>Contoh.</b> Jika dinding dalam menyerap separuh cahaya pada setiap lantunan, maka selepas ${M.CAV.bounces} lantunan pecahan yang tinggal ialah (½)<sup>${M.CAV.bounces}</sup> = 1/${1 / M.CAV_LEFT}, kira-kira ${f(100 * M.CAV_LEFT)}%. Hampir tiada apa-apa yang keluar semula: lubang itu kelihatan hitam. Panaskan rongga itu dan lubang itu bersinar dengan sinaran yang ditentukan oleh suhu dinding sahaja.</p>
      <p>Matahari hampir sebuah jasad hitam pada kira-kira ${S.T} K. Permukaan Bumi, pada kira-kira ${Ea.Tobs} K, berkelakuan seperti satu dalam inframerah.</p>`,
    cam: { target: [ST.body + 0.2, 0.2, 0], az: 14, el: 10, dist: 26 }, lit: 'ray', look: {}, scene: 'body',
    fig: "Satu rongga memerangkap sinar cahaya",
  },
  {
    kicker: "B.2 · IB Fizik", title: "Hukum Stefan–Boltzmann", sub: "kuasa mengikut kuasa empat suhu",
    body: `
      <p class="lede">Jumlah kuasa yang dipancarkan oleh jasad hitam, merentasi semua panjang gelombang, berkadar dengan luas permukaannya dan dengan kuasa empat suhu mutlaknya:</p>
      <div class="eq">${tex(String.raw`L = \sigma A T^4`)}</div>
      <p><i>L</i> ialah kuasa yang dipancarkan (bagi bintang, <b>kecerahan</b>nya), <i>A</i> luas permukaannya, <i>T</i> dalam kelvin, dan σ = ${sci(M.SIGMA)} W m<sup>−2</sup> K<sup>−4</sup> ialah <b>pemalar Stefan–Boltzmann</b>. Kuasa empat itu curam: gandakan suhu dan kuasa naik sebanyak 2<sup>4</sup> = 16.</p>
      <p><b>Contoh.</b> Sfera hitam berjejari ${f(M.BALL.r * 100)} cm dikekalkan pada ${M.BALL.hi} K. Luasnya 4π<i>r</i><sup>2</sup> = ${f(M.BALL_A, 4)} m², jadi</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= (${tsci(M.SIGMA)})(${f(M.BALL_A, 4)})(${M.BALL.hi})^4 \\ &= ${f(M.BALL_P, 0)}\ \text{W}\end{aligned}`)}</div>
      <p>Pada ${M.BALL.lo} K, separuh suhu, ia memancar ${f(M.BALL_P_LO)} W, satu perenam belas sebanyak itu.</p>
      <p><b>Contoh.</b> Matahari mempunyai jejari ${sci(S.R)} m dan suhu permukaan ${S.T} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= \sigma (4\pi R^2) T^4 \\ &= (${tsci(M.SIGMA)})\,4\pi(${tsci(S.R)})^2(${S.T})^4 \\ &= ${tsci(M.SUN_L)}\ \text{W}\end{aligned}`)}</div>
      <p>Objek juga menyerap sinaran daripada sekitarnya. Jasad hitam pada <i>T</i> dalam persekitaran pada <i>T</i><sub>s</sub> kehilangan kuasa pada kadar bersih σ<i>A</i>(<i>T</i><sup>4</sup> − <i>T</i><sub>s</sub><sup>4</sup>), yang sifar apabila kedua-dua suhu sama.</p>`,
    cam: { target: [ST.sb - 1.2, 0.1, 0], az: 6, el: 6, dist: 32 }, lit: 'rays', look: {}, scene: 'sb',
    fig: "Dua kali lebih panas, enam belas kali kuasa",
  },
  {
    kicker: "B.2 · IB Fizik", title: "Hukum anjakan Wien", sub: "jasad yang lebih panas memuncak pada panjang gelombang yang lebih pendek",
    body: `
      <p class="lede">Jasad hitam tidak memancar sama rata pada semua panjang gelombang. Spektrumnya naik daripada hampir tiada pada panjang gelombang pendek kepada puncak, kemudian jatuh dalam ekor yang panjang.</p>
      <p>Apabila suhu meningkat, lengkung membesar pada setiap panjang gelombang (luasnya, jumlah kuasa bagi setiap meter persegi, ialah σ<i>T</i><sup>4</sup>), dan puncaknya bergerak ke panjang gelombang yang lebih pendek. <b>Hukum anjakan Wien</b> memberi puncak itu:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max}\,T = b = 2.9 \times 10^{-3}\ \text{m K}`)}</div>
      <p><b>Contoh.</b> Matahari, pada ${S.T} K:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max} = \frac{2.9 \times 10^{-3}}{${S.T}} = ${tsci(M.LMAX_SUN)}\ \text{m} = ${f(M.LMAX_SUN * 1e9, 0)}\ \text{nm}`)}</div>
      <p>Itu berada di tengah jalur nampak, dan kebanyakan kuasa Matahari terletak antara ultraungu dekat dan inframerah dekat: sinaran <b>gelombang pendek</b>.</p>
      <p>Permukaan Bumi, pada ${Ea.Tobs} K, memuncak pada 2.9 × 10<sup>−3</sup>/${Ea.Tobs} = ${f(M.LMAX_EARTH * 1e6)} µm, jauh dalam inframerah: sinaran <b>gelombang panjang</b>. Kedua-dua spektrum hampir tidak bertindih, dan perbezaan itulah yang menjadi punca kesan rumah hijau.</p>
      <p>Dibaca sebaliknya, puncak memberi suhu. Bintang yang spektrumnya memuncak pada ${f(M.STAR_LMAX * 1e9, 0)} nm mempunyai <i>T</i> = 2.9 × 10<sup>−3</sup>/(${sci(M.STAR_LMAX, 1)}) = ${f(M.STAR_T, 0)} K: putih kebiruan.</p>`,
    cam: { target: [ST.planck - 0.5, -0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'peak', look: {}, scene: 'planck',
    fig: "Spektrum jasad hitam",
  },
  {
    kicker: "B.2 · IB Fizik", title: "Kepancaran dan albedo", sub: "permukaan sebenar memancar kurang dan memantulkan sebahagian",
    body: `
      <p class="lede">Permukaan sebenar bukan jasad hitam yang sempurna. Dua nombor menyatakan sejauh mana ia tidak mencapainya: kememancaran bagi apa yang dipancarkannya, albedo bagi apa yang dipantulkannya.</p>
      <p><b>Kememancaran</b> <i>e</i> ialah kuasa yang dipancarkan oleh permukaan dibahagi dengan kuasa yang akan dipancarkan oleh jasad hitam berluas sama pada suhu yang sama. Ia dari 0 hingga 1 (1 bagi jasad hitam), dan hukum Stefan–Boltzmann menjadi</p>
      <div class="eq">${tex(String.raw`L = e\sigma A T^4`)}</div>
      <p><b>Contoh.</b> Pada ${M.EM.T} K jasad hitam memancar σ<i>T</i><sup>4</sup> = ${W2(M.EM_BLACK)}; jasad kelabu dengan <i>e</i> = ${f(M.EM.e, 2)} memancar ${f(M.EM.e, 2)} × ${M.EM_BLACK.toFixed(0)} = ${W2(M.EM_GREY)}. Penyerap yang baik ialah pemancar yang baik: permukaan yang menyerap sesuatu panjang gelombang dengan baik juga memancarkannya dengan baik.</p>
      <p><b>Albedo</b> α ialah pecahan sinaran yang jatuh pada permukaan yang disebarkan (dipantulkan) kembali, tidak diserap:</p>
      <div class="eq">${tex(String.raw`\alpha = \frac{\text{total scattered power}}{\text{total incident power}}`)}</div>
      <table class="data">
      <tr><th>permukaan</th>${M.SURF.map(s => `<td>${s.name}</td>`).join('')}</tr>
      <tr><th>albedo (lazim)</th>${M.SURF.map(s => `<td>${s.a.toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p><b>Contoh.</b> ${M.ALB.I} W/m² cahaya matahari jatuh pada salji segar: ia menyebarkan ${f(M.SURF[0].a * M.ALB.I, 0)} W/m² dan hanya menyerap ${f((1 - M.SURF[0].a) * M.ALB.I, 0)} W/m². Pada lautan ia menyerap ${f((1 - M.SURF[3].a) * M.ALB.I, 0)} W/m².</p>
      <p>Albedo Bumi, dipuratakan merentasi seluruh planet dan tahun, kira-kira ${f(al, 2)}. Awan, ais dan salji menaikkannya; lautan dan hutan merendahkannya. Ia berubah mengikut musim, litupan awan dan latitud.</p>`,
    cam: { target: [ST.albedo - 1.1, -0.3, 0], az: 6, el: 10, dist: 40 }, lit: 'light', look: {}, scene: 'albedo',
    fig: "Empat permukaan, empat albedo",
  },
  {
    kicker: "B.2 · IB Fizik", title: "Pemalar suria", sub: "kuasa Matahari, tersebar ke atas sebuah sfera",
    body: `
      <p class="lede">Matahari menghantar kuasanya ke semua arah secara sama rata. Pada jarak <i>d</i> ia tersebar pada sfera berluas 4π<i>d</i><sup>2</sup>, jadi <b>keamatan</b> (kuasa bagi setiap unit luas, juga dipanggil kecerahan ketara) ialah</p>
      <div class="eq">${tex(String.raw`I = \frac{L}{4\pi d^2}`)}</div>
      <p>Ini ialah hukum songsang kuasa dua. Pada jarak dua kali ganda, kuasa yang sama melintasi empat kali ganda luas: satu perempat keamatan.</p>
      <p><b>Pemalar suria</b> <i>S</i> ialah keamatan cahaya matahari pada jarak purata Bumi dari Matahari, ${sci(S.d, 3)} m, pada permukaan yang menghadap Matahari, di atas atmosfera:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}S &= \frac{${tsci(S.L)}}{4\pi(${tsci(S.d, 3)})^2} \\ &= ${f(M.S0, 0)}\ \text{W m}^{-2}\end{aligned}`)}</div>
      <p>Ia tidak benar-benar malar: keluaran Matahari berubah kira-kira 0.1% sepanjang kitaran 11 tahunnya, dan jarak Bumi kira-kira 3% sepanjang tahun.</p>
      <p><b>Contoh.</b> Marikh mengorbit pada ${sci(M.MARS_D, 2)} m. Keamatan cahaya matahari di sana ialah ${f(M.S_MARS, 0)} W/m², ${f(M.S_MARS / M.S0, 2)} daripada keamatan Bumi: (${f(S.d / 1e11, 3)}/${f(M.MARS_D / 1e11, 2)})<sup>2</sup>.</p>`,
    cam: { target: [ST.solar - 5.2, 0.3, 0], az: 22, el: 12, dist: 30 }, lit: 'square', look: {}, scene: 'solar',
    fig: "Hukum songsang kuasa dua",
  },
  {
    kicker: "B.2 · IB Fizik", title: "Cahaya matahari pada sebuah sfera yang berputar", sub: "sebuah cakera menangkapnya, sebuah sfera berkongsinya",
    body: `
      <p class="lede">Bumi memintas cahaya matahari merentasi keratan rentasnya, cakera berluas π<i>R</i><sup>2</sup>: bayangan yang dilontarkannya. Tetapi ia berputar, dan tenaga itu dikongsi merentasi seluruh permukaannya, sfera berluas 4π<i>R</i><sup>2</sup>, empat kali ganda lebih besar.</p>
      <p>Jadi keamatan purata cahaya matahari, dipuratakan merentasi seluruh permukaan dan siang dan malam, ialah satu perempat pemalar suria:</p>
      <div class="eq">${tex(String.raw`\frac{S\,\pi R^2}{4\pi R^2} = \frac{S}{4} = \frac{${f(M.S0, 0)}}{4} = ${f(M.S_MEAN, 0)}\ \text{W m}^{-2}`)}</div>
      <p>Sebelah malam tidak mendapat apa-apa, kutub mendapat cahaya matahari secara condong, dan titik di bawah Matahari mendapat ${f(M.S0, 0)} W/m² sepenuhnya; ${f(M.S_MEAN, 0)} W/m² ialah purata.</p>
      <p>Daripada itu, pecahan α disebarkan terus kembali ke angkasa oleh awan, ais dan permukaan. Apa yang diserap oleh Bumi, bagi setiap meter persegi permukaannya, ialah</p>
      <div class="eq">${tex(String.raw`(1-\alpha)\frac{S}{4} = (1 - ${f(al, 2)})(${f(M.S_MEAN, 0)}) = ${f(M.S_ABS, 0)}\ \text{W m}^{-2}`)}</div>
      <p><b>Contoh.</b> Seluruh Bumi (<i>R</i> = ${sci(Ea.R, 2)} m) memintas <i>S</i>π<i>R</i><sup>2</sup> = ${sci(M.P_EARTH, 2)} W cahaya matahari.</p>`,
    cam: { target: [ST.solar + 6.4, 0, 0], az: 30, el: 12, dist: 19 }, lit: 'disc', look: {}, scene: 'solar',
    fig: "Cakera dan sfera",
  },
  {
    kicker: "B.2 · IB Fizik", title: "Imbangan tenaga Bumi", sub: "masuk sama dengan keluar",
    body: `
      <p class="lede">Suhu planet menetap di tempat kuasa yang diserapnya daripada Matahari sama dengan kuasa yang dipancarkannya ke angkasa. Terlalu sejuk, dan ia memancar kurang daripada yang diserapnya, jadi ia menjadi panas; terlalu panas, ia memancar lebih banyak, dan menyejuk.</p>
      <p>Bagi setiap meter persegi permukaan, cahaya matahari yang diserap (1 − α)<i>S</i>/4 mesti sama dengan inframerah yang dipancarkan <i>e</i>σ<i>T</i><sup>4</sup>:</p>
      <div class="eq">${tex(String.raw`(1-\alpha)\frac{S}{4} = e\sigma T^4`)}</div>
      <p><b>Contoh.</b> Anggap Bumi sebagai jasad hitam (<i>e</i> = 1) tanpa atmosfera, tetapi dengan albedo yang sama:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T &= \left(\frac{${f(M.S_ABS, 1)}}{${tsci(M.SIGMA)}}\right)^{1/4} \\ &= ${f(M.T_BARE, 0)}\ \text{K}\end{aligned}`)}</div>
      <p>Itu ialah ${f(M.T_BARE - 273, 0)} °C: seluruh planet beku. Suhu permukaan purata yang diukur kira-kira ${Ea.Tobs} K (${Ea.Tobs - 273} °C), ${f(Ea.Tobs - M.T_BARE, 0)} K lebih panas. Perbezaan itu ialah kesan rumah hijau atmosfera.</p>
      <p>Permukaan ${Ea.Tobs} K memancar σ<i>T</i><sup>4</sup> = ${W2(M.OUT_OBS)}, jauh lebih banyak daripada ${W2(M.S_ABS)} yang diserap. Model itu seimbang jika <b>kememancaran berkesan</b> Bumi, seperti yang dilihat dari angkasa, ialah ${f(M.S_ABS, 0)}/${f(M.OUT_OBS, 0)} = ${f(M.E_EFF, 2)}: hanya pecahan itu daripada inframerah permukaan yang terlepas.</p>
      <p>Albedo juga penting: Bumi yang tidak memantulkan apa-apa akan berada pada ${f(M.T_NOALB, 0)} K dalam model ini.</p>`,
    cam: { target: [ST.balance - 0.7, 0.1, 0], az: 4, el: 6, dist: 40 }, lit: 'trial', look: {}, scene: 'balance',
    fig: "Diserap berbanding dipancarkan",
  },
  {
    kicker: "B.2 · IB Fizik", title: "Bagaimana gas rumah hijau menyerap inframerah", sub: "molekul yang bergetar pada frekuensi yang betul",
    body: `
      <p class="lede">Nitrogen dan oksigen, 99% udara kering, membiarkan inframerah melaluinya. Beberapa gas yang hadir dalam jumlah kecil menyerapnya dengan kuat: wap air, karbon dioksida, metana, nitrus oksida dan ozon. Inilah <b>gas rumah hijau</b>.</p>
      <p>Atom dalam molekul disambung oleh ikatan yang berkelakuan seperti spring, jadi molekul mempunyai frekuensi getaran semula jadi: regangan, lenturan. Sinaran inframerah ialah medan elektrik yang berayun. Jika frekuensinya sepadan dengan frekuensi semula jadi molekul, dan getaran itu menggerakkan cas (mengubah dwikutub elektrik molekul), medan memacu getaran itu pada <b>resonans</b> dan foton diserap.</p>
      <p>Molekul yang teruja kemudian sama ada memancarkan semula foton berfrekuensi sama, dalam arah rawak, atau menyerahkan tenaga kepada molekul jiran dalam perlanggaran, memanaskan udara. Dalam kedua-dua cara, inframerah yang menuju ke angkasa dialihkan.</p>
      <p>N<sub>2</sub> dan O<sub>2</sub> ialah dua atom yang serupa: meregangkannya tidak menggerakkan cas, jadi ia tidak boleh menyerap dengan cara ini.</p>
      <p><b>Contoh.</b> Getaran lenturan karbon dioksida sepadan dengan inframerah berpanjang gelombang ${f(M.CO2_LAM * 1e6)} µm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f &= \frac{c}{\lambda} = \frac{${tsci(M.C)}}{${tsci(M.CO2_LAM, 1)}} = ${tsci(M.CO2_F, 1)}\ \text{Hz} \\ E &= hf = ${tsci(M.PHOTON_E)}\ \text{J}\end{aligned}`)}</div>
      <p>${f(M.CO2_LAM * 1e6, 0)} µm hampir dengan puncak pancaran Bumi (${f(M.LMAX_EARTH * 1e6)} µm), dan cahaya matahari, yang memuncak pada ${f(M.LMAX_SUN * 1e9, 0)} nm, hampir tidak mempunyai apa-apa di sana. Gas menyerap dalam jalur yang tersebar merentasi inframerah; antara ${f(M.WINDOW[0], 0)} dan ${f(M.WINDOW[1])} µm terletak <b>tingkap atmosfera</b>, tempat kebanyakan sinaran permukaan terlepas.</p>`,
    cam: { target: [ST.absorb - 0.8, 0.0, 0], az: 4, el: 6, dist: 38 }, lit: 'co2', look: {}, scene: 'absorb',
    fig: "Resonans dalam molekul CO₂",
  },
  {
    kicker: "B.2 · IB Fizik", title: "Kesan rumah hijau", sub: "udara menghantar sebahagian haba kembali ke bawah",
    body: `
      <p class="lede">Atmosfera hampir lut sinar terhadap sinaran gelombang pendek Matahari tetapi menyerap banyak inframerah gelombang panjang daripada tanah. Perbezaan itu mengekalkan permukaan hangat.</p>
      <ul><li>Cahaya matahari melalui udara dan diserap oleh permukaan, yang menjadi panas.</li>
      <li>Permukaan memancarkan inframerah. Gas rumah hijau menyerap kebanyakannya.</li>
      <li>Ia memancarkan semula inframerah ke semua arah: sebahagian ke atas ke arah angkasa, sebahagian kembali ke bawah ke permukaan.</li>
      <li>Permukaan kini menerima cahaya matahari <i>dan</i> inframerah daripada udara, jadi ia menjadi panas sehingga ia memancar cukup untuk mengimbangi kedua-duanya.</li></ul>
      <p><b>Contoh.</b> Pada ${Ea.Tobs} K permukaan memancar ${W2(M.OUT_OBS)}. Dalam keseimbangan, hanya ${W2(M.S_ABS)} yang diserap daripada Matahari boleh meninggalkan bahagian atas atmosfera. Dalam model mudah ini (tanpa perolakan, penyejatan atau cahaya matahari yang diserap dalam udara), permukaan mesti menerima ${f(M.OUT_OBS, 0)} − ${f(M.S_ABS, 0)} = ${f(M.BACK, 0)} W/m² kembali daripada atmosfera.</p>
      <p><b>Model satu lapisan.</b> Andaikan udara menyerap <i>semua</i> inframerah permukaan dan memancarkan σ<i>T</i><sub>a</sub><sup>4</sup> ke atas dan ke bawah. Di bahagian atas, σ<i>T</i><sub>a</sub><sup>4</sup> = ${f(M.S_ABS, 0)} W/m², jadi <i>T</i><sub>a</sub> = ${f(M.T_BARE, 0)} K. Di permukaan, σ<i>T</i><sub>s</sub><sup>4</sup> = ${f(M.S_ABS, 0)} + σ<i>T</i><sub>a</sub><sup>4</sup>, dua kali ganda, jadi</p>
      <div class="eq">${tex(String.raw`T_s = 2^{1/4}\,T_a = ${f(M.T_ONE, 0)}\ \text{K}`)}</div>
      <p>Udara sebenar membiarkan sebahagian inframerah melalui tingkap, jadi permukaan sebenar, pada ${Ea.Tobs} K, terletak antara ${f(M.T_BARE, 0)} K dan ${f(M.T_ONE, 0)} K. Tanpa kesan rumah hijau semula jadi, Bumi akan beku.</p>`,
    cam: { target: [ST.atmos + 0.3, 0.7, 0], az: 8, el: 8, dist: 36 }, lit: 'layer', look: {}, scene: 'atmos',
    fig: "Cahaya matahari masuk, inframerah naik dan kembali",
  },
  {
    kicker: "B.2 · IB Fizik", title: "Kesan rumah hijau yang dipertingkat", sub: "lebih banyak gas, permukaan lebih panas",
    body: `
      <p class="lede">Aktiviti manusia menambah gas rumah hijau ke dalam udara lebih pantas daripada proses semula jadi membuangnya. Itu menguatkan kesan semula jadi: <b>kesan rumah hijau yang dipertingkat</b>.</p>
      <ul><li><b>Karbon dioksida</b>: membakar arang batu, minyak dan gas; pembuatan simen; pembersihan hutan.</li>
      <li><b>Metana</b>: ternakan, sawah padi, tapak pelupusan, kebocoran daripada telaga dan paip gas.</li>
      <li><b>Nitrus oksida</b>: baja nitrogen.</li></ul>
      <p>Sebelum industri, udara mengandungi kira-kira ${M.CO2_PRE} bahagian per juta CO<sub>2</sub> (diukur dalam gelembung udara yang terperangkap dalam teras ais). Di Mauna Loa purata ialah ${f(M.KEELING[0][1], 0)} ppm pada ${M.KEELING[0][0]} dan ${f(M.CO2_NOW, 0)} ppm pada ${M.KEELING[M.KEELING.length - 1][0]}: ${f(100 * M.CO2_RISE, 0)}% di atas tahap pra-industri.</p>
      <p>Lebih banyak gas penyerap bermakna inframerah yang sampai ke angkasa datang daripada udara yang lebih tinggi dan lebih sejuk, jadi kurang yang terlepas: buat seketika Bumi menyerap lebih daripada yang dipancarkannya. Ia menjadi panas sehingga inframerah keluar sekali lagi sepadan dengan cahaya matahari yang diserap.</p>
      <p><b>Contoh.</b> Dalam model imbangan, andaikan kememancaran berkesan jatuh sebanyak ${f(M.E_DROP, 2)}, daripada ${f(M.E_EFF, 3)} kepada ${f(M.E_EFF - M.E_DROP, 3)}, dengan ${f(M.S_ABS, 0)} W/m² yang sama diserap:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{${f(M.S_ABS, 1)}}{(${f(M.E_EFF - M.E_DROP, 3)})(${tsci(M.SIGMA)})}\right)^{1/4} = ${f(M.T_DROP, 1)}\ \text{K}`)}</div>
      <p>kira-kira ${f(M.T_DROP - Ea.Tobs, 1)} K lebih panas. Suap balik mengubahnya lagi: udara yang lebih panas memegang lebih banyak wap air, yang itu sendiri gas rumah hijau; ais dan salji yang mencair merendahkan albedo, jadi lebih banyak cahaya matahari diserap. Kedua-duanya menguatkan pemanasan.</p>`,
    cam: { target: [ST.enhanced - 1.3, 0.1, 0], az: 6, el: 6, dist: 38 }, lit: 'keeling', look: {}, scene: 'enhanced',
    fig: "Karbon dioksida yang meningkat",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const K = x => `${x.toFixed(0)} K`;
export const PLATES = {
  cavity: { text: "Kotak tertutup dengan lubang kecil. Cahaya yang masuk diserap sedikit pada setiap lantunan sebelum ia dapat menemui jalan keluar, jadi lubang itu menyerap hampir segala-galanya: jasad hitam.", facts: () => [["dipantulkan keluar semula", "hampir tiada"], ["apa yang dipancarkannya bergantung pada", "suhunya sahaja"]] },
  ray: { text: `Sinar memasuki lubang. Dinding dalam yang malap menyerap separuh daripada apa yang mengenainya pada setiap lantunan.`, facts: () => [["lantunan dilukis", `${M.CAV.bounces}`], ["tinggal selepasnya", `1/${1 / M.CAV_LEFT} = ${f(100 * M.CAV_LEFT)}%`]] },
  glow: { text: "Apabila dipanaskan, dinding memancar, dan apa yang keluar dari lubang ialah sinaran jasad hitam: spektrumnya ditentukan oleh suhu sahaja.", facts: () => [["Matahari", `hampir dengan jasad hitam pada ${S.T} K`]] },
  sphere: { text: `Sfera hitam berjejari ${f(M.BALL.r * 100)} cm, suhunya disapu antara ${M.BALL.lo} K dan ${M.BALL.hi} K.`, facts: s => [['T', K(M.ballT(s.c))], ["luas 4πr²", `${f(M.BALL_A, 4)} m²`]] },
  rays: { text: "Kuasa yang dipancarkannya, σAT⁴. Anak panah membesar mengikut kuasa empat suhu.", facts: s => [["L sekarang", `${f(M.power(M.ballT(s.c), M.BALL_A), 1)} W`], [`pada ${M.BALL.lo} K`, `${f(M.BALL_P_LO)} W`], [`pada ${M.BALL.hi} K`, `${f(M.BALL_P, 0)} W`]] },
  t4: { text: "Kuasa bagi setiap meter persegi melawan suhu: σT⁴. Setiap penggandaan T mendarabkannya dengan 16.", facts: s => [['T', K(M.ballT(s.c))], ['σT⁴', `${f(M.power(M.ballT(s.c)), 0)} W/m²`]] },
  visible: { text: "Jalur panjang gelombang yang boleh dilihat oleh mata, 0.38 µm (ungu) hingga 0.75 µm (merah).", facts: () => [["puncak Matahari", `${f(M.LMAX_SUN * 1e9, 0)} nm, di dalamnya`]] },
  fixed: { text: "Spektrum jasad hitam pada 4000, 5000 dan 6000 K, dilukis pada satu skala. Lengkung yang lebih panas lebih tinggi pada setiap panjang gelombang.", facts: () => M.PL.fixed.map(T => [`puncak pada ${T} K`, `${f(M.lmax(T) * 1e9, 0)} nm`]) },
  live: { text: "Jasad hitam yang suhunya naik dan turun. Lebih panas: seluruh lengkung naik dan puncaknya bergerak ke kiri.", facts: s => [['T', K(M.plT(s.c))], ['λmax', `${f(M.lmax(M.plT(s.c)) * 1e9, 0)} nm`]] },
  peak: { text: "Panjang gelombang keamatan puncak, daripada hukum Wien: λmaks = 2.9 × 10⁻³ m K / T.", facts: s => [['λmax', `${f(M.lmax(M.plT(s.c)) * 1e9, 0)} nm`], ["λmaks T", "2.9 × 10⁻³ m K"]] },
  light: { text: `Cahaya matahari yang sama pada empat permukaan. Manik yang melantun kembali ialah bahagian yang disebarkan, albedo; selebihnya diserap.`, facts: () => [["tuju pada setiap satu", `${M.ALB.I} W/m²`]] },
  ...Object.fromEntries(M.SURF.map(s => [s.key, { text: `${s.name[0].toUpperCase()}${s.name.slice(1)}: albedo ${s.a.toFixed(2)}. Palang di bawahnya ialah bahagian yang diserap.`, facts: () => [['scattered', `${f(s.a * M.ALB.I, 0)} W/m²`], ['absorbed', `${f((1 - s.a) * M.ALB.I, 0)} W/m²`]] }])),
  black: { text: `Jasad hitam pada ${M.EM.T} K: kememancaran 1, paling banyak yang boleh dipancarkan oleh mana-mana permukaan pada suhu itu.`, facts: () => [['σT⁴', W2(M.EM_BLACK)]] },
  grey: { text: `Jasad kelabu pada ${M.EM.T} K yang sama dengan kememancaran ${f(M.EM.e, 2)}: ia memancar pecahan itu daripada kuasa jasad hitam.`, facts: () => [['eσT⁴', W2(M.EM_GREY)]] },
  sun: { text: "Matahari, memancarkan kuasanya sama rata ke semua arah.", facts: () => [['luminosity', `${sci(S.L)} W`], ["suhu permukaan", `${S.T} K`]] },
  fronts: { text: "Kuasa Matahari melintasi sfera yang jejarinya bertambah. Kuasa yang sama pada luas yang lebih besar: keamatan yang lebih rendah.", facts: () => [['I', 'L/4πd²']] },
  square: { text: "Sinar yang melintasi satu petak pada jarak d melintasi empat petak yang sama saiz pada 2d: satu perempat keamatan.", facts: () => [["pada d", 'I'], ["pada 2d", 'I/4'], ["pada 3d", 'I/9']] },
  earth: { text: "Bumi berputar dalam cahaya matahari. Siang dan malam berkongsi apa yang diterima oleh separuh yang disinari.", facts: () => [["pemalar suria S", W2(M.S0)], ["min merentasi sfera, S/4", W2(M.S_MEAN)]] },
  disc: { text: "Bayangan Bumi: luas πR² yang menghalang cahaya matahari, satu perempat luas permukaan sfera 4πR².", facts: () => [["kuasa yang dipintas", `${sci(M.P_EARTH, 2)} W`]] },
  planet: { text: "Bumi dengan albedonya tetapi tanpa atmosfera, ditetapkan pada suhu cubaan untuk melihat arah mana ia akan pergi.", facts: s => [['T', K(M.balT(s.c))]] },
  inflow: { text: `Cahaya matahari dipuratakan merentasi sfera, S/4. ${f(100 * al, 0)}% disebarkan (albedo); selebihnya diserap.`, facts: () => [['S/4', W2(M.S_MEAN)], ["diserap, (1 − α)S/4", W2(M.S_ABS)]] },
  outflow: { text: "Inframerah yang dipancarkan oleh permukaan, σT⁴ bagi jasad hitam. Ia meningkat dengan curam bersama suhu.", facts: s => [['σT⁴', W2(M.power(M.balT(s.c)))]] },
  absLine: { text: "Kuasa diserap bagi setiap meter persegi. Ia tidak bergantung pada suhu planet.", facts: () => [["(1 − α)S/4", W2(M.S_ABS)]] },
  emitCurve: { text: "Kuasa dipancarkan bagi setiap meter persegi oleh jasad hitam pada suhu T.", facts: () => [["pada 255 K", W2(M.power(255))], [`pada ${Ea.Tobs} K`, W2(M.OUT_OBS)]] },
  eq: { text: "Tempat lengkung bersilang: diserap sama dengan dipancarkan. Tanpa atmosfera, Bumi akan menetap di sini.", facts: () => [['T', `${f(M.T_BARE, 1)} K`], ['observed', `${Ea.Tobs} K`]] },
  trial: { text: "Jurang antara diserap dan dipancarkan pada suhu cubaan: kuasa bersih. Di bawah keseimbangan ia ke dalam dan planet menjadi panas; di atas, ke luar dan ia menyejuk.", facts: s => [['T', K(M.balT(s.c))], ["bersih masuk", `${f(M.net(M.balT(s.c)), 0)} W/m²`]] },
  co2: { text: "O=C=O. Dalam getaran lenturannya karbon bergerak ke satu arah dan oksigen ke arah yang lain, jadi dwikutub elektrik molekul berayun: ia boleh menyerap inframerah pada frekuensi itu.", facts: () => [["resonans lenturan", `${f(M.CO2_LAM * 1e6)} µm`], ['frequency', `${sci(M.CO2_F, 1)} Hz`]] },
  n2: { text: "N≡N. Dua atom yang serupa: meregangkan ikatan tidak menggerakkan cas, jadi inframerah terus melaluinya.", facts: () => [["menyerap inframerah?", 'no']] },
  photons: { text: "Foton inframerah daripada tanah. Yang sepadan dengan getaran diserap, molekul bergetar lebih kuat, dan foton dipancarkan semula dalam arah rawak.", facts: () => [["tenaga foton hf", `${sci(M.PHOTON_E)} J`]] },
  spectrum: { text: `Inframerah yang dipancarkan oleh permukaan ${Ea.Tobs} K, melawan panjang gelombang, memuncak berhampiran ${f(M.LMAX_EARTH * 1e6, 0)} µm.`, facts: () => [['λmax', `${f(M.LMAX_EARTH * 1e6)} µm`]] },
  bands: { text: "Jalur serapan utama gas rumah hijau (anggaran). Di antaranya, tingkap atmosfera membenarkan sinaran terlepas.", facts: () => M.BANDS.filter((b, i) => i !== 5).map(b => [b.gas, `${f(b.a)}–${f(b.b)} µm`]) },
  ground: { text: "Permukaan menyerap cahaya matahari dan inframerah daripada udara, dan memancar sebagai jasad hitam hampir 288 K.", facts: () => [['σT⁴', W2(M.OUT_OBS)]] },
  layer: { text: "Atmosfera: hampir lut sinar terhadap cahaya matahari, tetapi gas rumah hijaunya menyerap kebanyakan inframerah dan memancarkannya semula, ke atas dan ke bawah.", facts: () => [["kembali ke permukaan", W2(M.BACK)], ["satu lapisan legap akan memberikan", `${f(M.T_ONE, 0)} K`]] },
  sunIn: { text: "Cahaya matahari gelombang pendek melalui udara ke permukaan.", facts: () => [["diserap, bagi setiap m²", W2(M.S_ABS)]] },
  irPaths: { text: "Inframerah gelombang panjang: naik dari permukaan, diserap dalam udara, dipancarkan semula ke kedua-dua arah. Sedikit terlepas terus melalui tingkap.", facts: () => [["permukaan memancarkan", W2(M.OUT_OBS)], ["sampai ke angkasa", W2(M.S_ABS)]] },
  space: { text: "Bahagian atas atmosfera. Dalam keseimbangan, apa yang keluar di sini sama dengan cahaya matahari yang diserap.", facts: () => [['out', W2(M.S_ABS)]] },
  keeling: { text: "Min tahunan CO₂ di Balai Cerap Mauna Loa, Hawaii, diukur berterusan sejak 1958 (NOAA).", facts: s => [['year', `${M.enhYear(s.c).toFixed(0)}`], ['CO₂', `${M.co2At(M.enhYear(s.c)).toFixed(0)} ppm`]] },
  pre: { text: "Tahap sebelum industri, daripada gelembung udara lama yang terperangkap dalam ais Antartika.", facts: () => [['CO₂', `${M.CO2_PRE} ppm`], [`naik sebanyak ${M.KEELING[M.KEELING.length - 1][0]}`, `${f(100 * M.CO2_RISE, 0)}%`]] },
  column: { text: "Lajur udara. Apabila CO₂ terkumpul, lebih banyak inframerah permukaan diserap dan sebahagian dipancarkan semula ke bawah.", facts: s => [['CO₂', `${M.co2At(M.enhYear(s.c)).toFixed(0)} ppm`]] },
  thermo: { text: "Permukaan menjadi panas sehingga inframerah keluar sekali lagi mengimbangi cahaya matahari yang diserap.", facts: () => [["e turun sebanyak 0.01", `T naik sebanyak ${f(M.T_DROP - Ea.Tobs, 1)} K`]] },
};
