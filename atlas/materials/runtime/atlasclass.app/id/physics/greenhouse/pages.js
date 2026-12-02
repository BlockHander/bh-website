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
    kicker: "Bab 20", title: "Efek rumah kaca", sub: "radiasi masuk, radiasi keluar",
    body: `
      <p class="lede">Sinar matahari tercurah melalui udara dan menghangatkan tanah. Tanah yang hangat pada gilirannya berpendar dalam inframerah, dan sebagian besar pendar itu tidak pernah sampai ke angkasa: beberapa gas di udara menyerapnya dan mengirim sebagian kembali ke bawah.</p>
      <p>Pada gambar, manik merah adalah sinar matahari yang datang; manik biru adalah inframerah, naik dari permukaan, tertangkap dalam lapisan udara lalu dipancarkan ulang ke atas dan ke bawah. Permukaan akhirnya lebih hangat daripada jika tidak ada udara sama sekali, sekitar ${f(Ea.Tobs - M.T_BARE, 0)} K.</p>
      <p>Bab ini, untuk IB Physics, membangun gambaran itu dari bagian-bagiannya: bagaimana setiap benda hangat memancarkan radiasi, hukum radiasi benda hitam, emisivitas dan albedo, sinar matahari yang sampai ke Bumi, keseimbangan energi planet, bagaimana gas rumah kaca menyerap inframerah, dan apa akibatnya jika jumlahnya ditambah.</p>`,
    cam: { target: [ST.atmos, 0.7, 0], az: 12, el: 10, dist: 38 }, lit: 'irPaths', look: {}, scene: 'atmos',
    fig: "Sinar Matahari masuk, inframerah tertangkap",
  },
  {
    kicker: "B.2 · IB Physics", title: "Radiasi termal dan benda hitam", sub: "semua yang hangat berpijar",
    body: `
      <p class="lede">Setiap benda di atas nol mutlak memancarkan radiasi elektromagnetik. Partikel bermuatannya bergetar karena gerak termal, dan muatan yang dipercepat memancarkan radiasi. Inilah <b>radiasi termal</b>.</p>
      <p>Benda yang lebih panas memancarkan lebih banyak, dan pada panjang gelombang yang lebih pendek. Cincin kompor pada beberapa ratus kelvin berpendar hanya dalam inframerah, yang dapat kamu rasakan tetapi tidak dapat dilihat; dipanaskan lebih lanjut ia berpendar merah suram, lalu jingga. Manusia, tanah, dan lautan, mendekati 300 K, memancarkan hampir seluruhnya dalam inframerah.</p>
      <p>Benda juga menyerap radiasi yang jatuh padanya. <b>Benda hitam</b> adalah benda ideal yang menyerap <i>semua</i> radiasi yang jatuh padanya, pada setiap panjang gelombang, tanpa memantulkan apa pun. Ia juga pemancar terbaik yang mungkin: pada suhu tertentu tidak ada permukaan yang memancarkan lebih banyak. Radiasi yang dipancarkannya hanya bergantung pada suhunya, bukan pada bahan penyusunnya.</p>
      <p>Lubang kecil pada dinding rongga tertutup hampir tepat sebuah benda hitam. Cahaya yang masuk memantul di dalam dan sedikit terserap pada setiap pantulan sebelum dapat menemukan lubang itu lagi.</p>
      <p><b>Contoh.</b> Jika dinding dalam menyerap setengah cahaya pada setiap pantulan, maka setelah ${M.CAV.bounces} pantulan pecahan yang tersisa adalah (½)<sup>${M.CAV.bounces}</sup> = 1/${1 / M.CAV_LEFT}, sekitar ${f(100 * M.CAV_LEFT)}%. Hampir tidak ada yang keluar kembali: lubang tampak hitam. Panaskan rongga itu dan lubangnya berpendar dengan radiasi yang ditentukan oleh suhu dinding saja.</p>
      <p>Matahari mendekati benda hitam pada sekitar ${S.T} K. Permukaan Bumi, pada sekitar ${Ea.Tobs} K, berperilaku seperti benda hitam dalam inframerah.</p>`,
    cam: { target: [ST.body + 0.2, 0.2, 0], az: 14, el: 10, dist: 26 }, lit: 'ray', look: {}, scene: 'body',
    fig: "Sebuah rongga memerangkap berkas cahaya",
  },
  {
    kicker: "B.2 · IB Physics", title: "Hukum Stefan–Boltzmann", sub: "daya berbanding pangkat empat suhu",
    body: `
      <p class="lede">Daya total yang dipancarkan benda hitam, pada semua panjang gelombang, sebanding dengan luas permukaannya dan pangkat empat suhu mutlaknya:</p>
      <div class="eq">${tex(String.raw`L = \sigma A T^4`)}</div>
      <p><i>L</i> adalah daya yang dipancarkan (untuk bintang, <b>luminositas</b>-nya), <i>A</i> luas permukaannya, <i>T</i> dalam kelvin, dan σ = ${sci(M.SIGMA)} W m<sup>−2</sup> K<sup>−4</sup> adalah <b>konstanta Stefan–Boltzmann</b>. Pangkat empat itu curam: gandakan suhu dan daya naik 2<sup>4</sup> = 16.</p>
      <p><b>Contoh.</b> Bola hitam berjari-jari ${f(M.BALL.r * 100)} cm dijaga pada ${M.BALL.hi} K. Luasnya 4π<i>r</i><sup>2</sup> = ${f(M.BALL_A, 4)} m², sehingga</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= (${tsci(M.SIGMA)})(${f(M.BALL_A, 4)})(${M.BALL.hi})^4 \\ &= ${f(M.BALL_P, 0)}\ \text{W}\end{aligned}`)}</div>
      <p>Pada ${M.BALL.lo} K, setengah suhunya, ia memancarkan ${f(M.BALL_P_LO)} W, seperenam belas sebanyak itu.</p>
      <p><b>Contoh.</b> Matahari berjari-jari ${sci(S.R)} m dan bersuhu permukaan ${S.T} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= \sigma (4\pi R^2) T^4 \\ &= (${tsci(M.SIGMA)})\,4\pi(${tsci(S.R)})^2(${S.T})^4 \\ &= ${tsci(M.SUN_L)}\ \text{W}\end{aligned}`)}</div>
      <p>Benda juga menyerap radiasi dari sekelilingnya. Benda hitam pada <i>T</i> di lingkungan bersuhu <i>T</i><sub>s</sub> kehilangan daya dengan laju bersih σ<i>A</i>(<i>T</i><sup>4</sup> − <i>T</i><sub>s</sub><sup>4</sup>), yang nol ketika kedua suhu sama.</p>`,
    cam: { target: [ST.sb - 1.2, 0.1, 0], az: 6, el: 6, dist: 32 }, lit: 'rays', look: {}, scene: 'sb',
    fig: "Dua kali lebih panas, enam belas kali daya",
  },
  {
    kicker: "B.2 · IB Physics", title: "Hukum pergeseran Wien", sub: "benda yang lebih panas memuncak pada panjang gelombang yang lebih pendek",
    body: `
      <p class="lede">Benda hitam tidak memancarkan sama pada semua panjang gelombang. Spektrumnya naik dari hampir nol pada panjang gelombang pendek menuju puncak, lalu turun dalam ekor yang panjang.</p>
      <p>Ketika suhu naik, kurva tumbuh pada setiap panjang gelombang (luasnya, daya total per meter persegi, adalah σ<i>T</i><sup>4</sup>), dan puncaknya bergeser ke panjang gelombang yang lebih pendek. <b>Hukum pergeseran Wien</b> memberi puncak itu:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max}\,T = b = 2.9 \times 10^{-3}\ \text{m K}`)}</div>
      <p><b>Contoh.</b> Matahari, pada ${S.T} K:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max} = \frac{2.9 \times 10^{-3}}{${S.T}} = ${tsci(M.LMAX_SUN)}\ \text{m} = ${f(M.LMAX_SUN * 1e9, 0)}\ \text{nm}`)}</div>
      <p>Itu berada di tengah pita tampak, dan sebagian besar daya Matahari terletak antara ultraviolet dekat dan inframerah dekat: radiasi <b>gelombang pendek</b>.</p>
      <p>Permukaan Bumi, pada ${Ea.Tobs} K, memuncak pada 2.9 × 10<sup>−3</sup>/${Ea.Tobs} = ${f(M.LMAX_EARTH * 1e6)} µm, jauh di dalam inframerah: radiasi <b>gelombang panjang</b>. Kedua spektrum nyaris tidak tumpang tindih, dan perbedaan itulah yang menjadi sandaran efek rumah kaca.</p>
      <p>Dibaca sebaliknya, puncak memberi suhu. Bintang yang spektrumnya memuncak pada ${f(M.STAR_LMAX * 1e9, 0)} nm punya <i>T</i> = 2.9 × 10<sup>−3</sup>/(${sci(M.STAR_LMAX, 1)}) = ${f(M.STAR_T, 0)} K: putih kebiruan.</p>`,
    cam: { target: [ST.planck - 0.5, -0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'peak', look: {}, scene: 'planck',
    fig: "Spektrum benda hitam",
  },
  {
    kicker: "B.2 · IB Physics", title: "Emisivitas dan albedo", sub: "permukaan nyata memancarkan lebih sedikit dan memantulkan sebagian",
    body: `
      <p class="lede">Permukaan nyata bukan benda hitam sempurna. Dua bilangan menyatakan seberapa jauh mereka kurang: emisivitas untuk apa yang dipancarkan, albedo untuk apa yang dipantulkan.</p>
      <p><b>Emisivitas</b> <i>e</i> adalah daya yang dipancarkan permukaan dibagi daya yang akan dipancarkan benda hitam dengan luas dan suhu yang sama. Nilainya dari 0 sampai 1 (1 untuk benda hitam), dan hukum Stefan–Boltzmann menjadi</p>
      <div class="eq">${tex(String.raw`L = e\sigma A T^4`)}</div>
      <p><b>Contoh.</b> Pada ${M.EM.T} K benda hitam memancarkan σ<i>T</i><sup>4</sup> = ${W2(M.EM_BLACK)}; benda kelabu dengan <i>e</i> = ${f(M.EM.e, 2)} memancarkan ${f(M.EM.e, 2)} × ${M.EM_BLACK.toFixed(0)} = ${W2(M.EM_GREY)}. Penyerap yang baik adalah pemancar yang baik: permukaan yang menyerap suatu panjang gelombang dengan baik juga memancarkannya dengan baik.</p>
      <p><b>Albedo</b> α adalah pecahan radiasi yang jatuh pada permukaan yang dihamburkan (dipantulkan) kembali, tidak diserap:</p>
      <div class="eq">${tex(String.raw`\alpha = \frac{\text{total scattered power}}{\text{total incident power}}`)}</div>
      <table class="data">
        <tr><th>permukaan</th>${M.SURF.map(s => `<td>${s.name}</td>`).join('')}</tr>
        <tr><th>albedo (umumnya)</th>${M.SURF.map(s => `<td>${s.a.toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p><b>Contoh.</b> Sinar matahari ${M.ALB.I} W/m² jatuh pada salju segar: ia menghamburkan ${f(M.SURF[0].a * M.ALB.I, 0)} W/m² dan hanya menyerap ${f((1 - M.SURF[0].a) * M.ALB.I, 0)} W/m². Pada laut ia menyerap ${f((1 - M.SURF[3].a) * M.ALB.I, 0)} W/m².</p>
      <p>Albedo Bumi, dirata-rata pada seluruh planet dan sepanjang tahun, sekitar ${f(al, 2)}. Awan, es, dan salju menaikkannya; lautan dan hutan menurunkannya. Ia berubah menurut musim, tutupan awan, dan garis lintang.</p>`,
    cam: { target: [ST.albedo - 1.1, -0.3, 0], az: 6, el: 10, dist: 40 }, lit: 'light', look: {}, scene: 'albedo',
    fig: "Empat permukaan, empat albedo",
  },
  {
    kicker: "B.2 · IB Physics", title: "Konstanta surya", sub: "daya Matahari, tersebar pada sebuah bola",
    body: `
      <p class="lede">Matahari mengirim dayanya sama ke segala arah. Pada jarak <i>d</i> daya itu tersebar pada bola berluas 4π<i>d</i><sup>2</sup>, sehingga <b>intensitas</b> (daya per satuan luas, disebut juga kecerahan semu) adalah</p>
      <div class="eq">${tex(String.raw`I = \frac{L}{4\pi d^2}`)}</div>
      <p>Ini adalah hukum kuadrat terbalik. Dua kali lebih jauh, daya yang sama melintasi luas empat kali lipat: seperempat intensitas.</p>
      <p><b>Konstanta surya</b> <i>S</i> adalah intensitas sinar matahari pada jarak rata-rata Bumi dari Matahari, ${sci(S.d, 3)} m, pada permukaan yang menghadap Matahari, di atas atmosfer:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}S &= \frac{${tsci(S.L)}}{4\pi(${tsci(S.d, 3)})^2} \\ &= ${f(M.S0, 0)}\ \text{W m}^{-2}\end{aligned}`)}</div>
      <p>Ia tidak sepenuhnya konstan: keluaran Matahari bervariasi sekitar 0.1% selama siklus 11 tahunnya, dan jarak Bumi sekitar 3% sepanjang tahun.</p>
      <p><b>Contoh.</b> Mars mengorbit pada ${sci(M.MARS_D, 2)} m. Intensitas sinar matahari di sana ${f(M.S_MARS, 0)} W/m², ${f(M.S_MARS / M.S0, 2)} dari intensitas di Bumi: (${f(S.d / 1e11, 3)}/${f(M.MARS_D / 1e11, 2)})<sup>2</sup>.</p>`,
    cam: { target: [ST.solar - 5.2, 0.3, 0], az: 22, el: 12, dist: 30 }, lit: 'square', look: {}, scene: 'solar',
    fig: "Hukum kuadrat terbalik",
  },
  {
    kicker: "B.2 · IB Physics", title: "Sinar Matahari pada bola yang berputar", sub: "cakram menangkapnya, bola membaginya",
    body: `
      <p class="lede">Bumi menangkap sinar matahari pada penampangnya, cakram berluas π<i>R</i><sup>2</sup>: bayangan yang dibuatnya. Tetapi ia berputar, dan energi itu dibagi ke seluruh permukaannya, sebuah bola berluas 4π<i>R</i><sup>2</sup>, empat kali lebih besar.</p>
      <p>Jadi intensitas rata-rata sinar matahari, dirata-rata pada seluruh permukaan dan pada siang dan malam, adalah seperempat konstanta surya:</p>
      <div class="eq">${tex(String.raw`\frac{S\,\pi R^2}{4\pi R^2} = \frac{S}{4} = \frac{${f(M.S0, 0)}}{4} = ${f(M.S_MEAN, 0)}\ \text{W m}^{-2}`)}</div>
      <p>Sisi malam tidak mendapat apa pun, kutub mendapat sinar matahari dengan miring, dan titik tepat di bawah Matahari mendapat penuh ${f(M.S0, 0)} W/m²; ${f(M.S_MEAN, 0)} W/m² adalah rata-ratanya.</p>
      <p>Dari itu, pecahan α dihamburkan langsung kembali ke angkasa oleh awan, es, dan permukaan. Yang diserap Bumi, per meter persegi permukaannya, adalah</p>
      <div class="eq">${tex(String.raw`(1-\alpha)\frac{S}{4} = (1 - ${f(al, 2)})(${f(M.S_MEAN, 0)}) = ${f(M.S_ABS, 0)}\ \text{W m}^{-2}`)}</div>
      <p><b>Contoh.</b> Seluruh Bumi (<i>R</i> = ${sci(Ea.R, 2)} m) menangkap <i>S</i>π<i>R</i><sup>2</sup> = ${sci(M.P_EARTH, 2)} W sinar matahari.</p>`,
    cam: { target: [ST.solar + 6.4, 0, 0], az: 30, el: 12, dist: 19 }, lit: 'disc', look: {}, scene: 'solar',
    fig: "Cakram dan bola",
  },
  {
    kicker: "B.2 · IB Physics", title: "Keseimbangan energi Bumi", sub: "masuk sama dengan keluar",
    body: `
      <p class="lede">Suhu planet menetap di tempat daya yang diserapnya dari Matahari sama dengan daya yang dipancarkannya ke angkasa. Terlalu dingin, ia memancarkan lebih sedikit daripada yang diserap, sehingga menghangat; terlalu panas, ia memancarkan lebih banyak, dan mendingin.</p>
      <p>Per meter persegi permukaan, sinar matahari yang diserap (1 − α)<i>S</i>/4 harus sama dengan inframerah yang dipancarkan <i>e</i>σ<i>T</i><sup>4</sup>:</p>
      <div class="eq">${tex(String.raw`(1-\alpha)\frac{S}{4} = e\sigma T^4`)}</div>
      <p><b>Contoh.</b> Anggap Bumi sebagai benda hitam (<i>e</i> = 1) tanpa atmosfer, tetapi dengan albedo yang sama:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T &= \left(\frac{${f(M.S_ABS, 1)}}{${tsci(M.SIGMA)}}\right)^{1/4} \\ &= ${f(M.T_BARE, 0)}\ \text{K}\end{aligned}`)}</div>
      <p>Itu ${f(M.T_BARE - 273, 0)} °C: seluruh planet membeku. Suhu permukaan rata-rata yang terukur sekitar ${Ea.Tobs} K (${Ea.Tobs - 273} °C), ${f(Ea.Tobs - M.T_BARE, 0)} K lebih hangat. Selisihnya adalah efek rumah kaca atmosfer.</p>
      <p>Permukaan ${Ea.Tobs} K memancarkan σ<i>T</i><sup>4</sup> = ${W2(M.OUT_OBS)}, jauh lebih banyak daripada ${W2(M.S_ABS)} yang diserap. Model menyeimbang jika <b>emisivitas efektif</b> Bumi, dilihat dari angkasa, adalah ${f(M.S_ABS, 0)}/${f(M.OUT_OBS, 0)} = ${f(M.E_EFF, 2)}: hanya pecahan itu dari inframerah permukaan yang lolos.</p>
      <p>Albedo juga berperan: Bumi yang tidak memantulkan apa pun akan berada pada ${f(M.T_NOALB, 0)} K dalam model ini.</p>`,
    cam: { target: [ST.balance - 0.7, 0.1, 0], az: 4, el: 6, dist: 40 }, lit: 'trial', look: {}, scene: 'balance',
    fig: "Diserap terhadap dipancarkan",
  },
  {
    kicker: "B.2 · IB Physics", title: "Bagaimana gas rumah kaca menyerap inframerah", sub: "molekul yang bergetar pada frekuensi yang tepat",
    body: `
      <p class="lede">Nitrogen dan oksigen, 99% udara kering, meloloskan inframerah begitu saja. Beberapa gas yang ada dalam jumlah kecil menyerapnya dengan kuat: uap air, karbon dioksida, metana, dinitrogen oksida, dan ozon. Inilah <b>gas rumah kaca</b>.</p>
      <p>Atom-atom dalam molekul dihubungkan oleh ikatan yang berperilaku seperti pegas, sehingga molekul punya frekuensi alami getaran: peregangan, penekukan. Radiasi inframerah adalah medan listrik yang berosilasi. Jika frekuensinya sama dengan frekuensi alami molekul, dan getaran itu menggerakkan muatan (mengubah dipol listrik molekul), medan menggerakkan getaran pada <b>resonansi</b> dan foton diserap.</p>
      <p>Molekul yang tereksitasi lalu memancarkan kembali foton berfrekuensi sama, ke arah acak, atau menyalurkan energi ke molekul tetangga dalam tumbukan, menghangatkan udara. Bagaimanapun, inframerah yang menuju angkasa dibelokkan.</p>
      <p>N<sub>2</sub> dan O<sub>2</sub> adalah dua atom identik: meregangkannya tidak menggerakkan muatan, sehingga tidak dapat menyerap dengan cara ini.</p>
      <p><b>Contoh.</b> Getaran tekuk karbon dioksida cocok dengan inframerah berpanjang gelombang ${f(M.CO2_LAM * 1e6)} µm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f &= \frac{c}{\lambda} = \frac{${tsci(M.C)}}{${tsci(M.CO2_LAM, 1)}} = ${tsci(M.CO2_F, 1)}\ \text{Hz} \\ E &= hf = ${tsci(M.PHOTON_E)}\ \text{J}\end{aligned}`)}</div>
      <p>${f(M.CO2_LAM * 1e6, 0)} µm dekat puncak pancaran Bumi (${f(M.LMAX_EARTH * 1e6)} µm), dan sinar matahari, yang memuncak pada ${f(M.LMAX_SUN * 1e9, 0)} nm, hampir tidak punya apa-apa di sana. Gas-gas menyerap dalam pita yang tersebar di seluruh inframerah; antara ${f(M.WINDOW[0], 0)} dan ${f(M.WINDOW[1])} µm terdapat <b>jendela atmosfer</b>, tempat sebagian besar radiasi permukaan lolos.</p>`,
    cam: { target: [ST.absorb - 0.8, 0.0, 0], az: 4, el: 6, dist: 38 }, lit: 'co2', look: {}, scene: 'absorb',
    fig: "Resonansi dalam molekul CO₂",
  },
  {
    kicker: "B.2 · IB Physics", title: "Efek rumah kaca", sub: "udara mengirim sebagian panas kembali ke bawah",
    body: `
      <p class="lede">Atmosfer hampir transparan terhadap radiasi gelombang pendek Matahari tetapi menyerap sebagian besar inframerah gelombang panjang dari tanah. Perbedaan itu menjaga permukaan tetap hangat.</p>
      <ul><li>Sinar matahari melewati udara dan diserap permukaan, yang menghangat.</li>
      <li>Permukaan memancarkan inframerah. Gas rumah kaca menyerap sebagian besarnya.</li>
      <li>Gas itu memancarkan ulang inframerah ke segala arah: sebagian ke atas menuju angkasa, sebagian kembali ke permukaan.</li>
      <li>Permukaan kini menerima sinar matahari <i>dan</i> inframerah dari udara, sehingga ia menghangat sampai memancarkan cukup untuk menyeimbangkan keduanya.</li></ul>
      <p><b>Contoh.</b> Pada ${Ea.Tobs} K permukaan memancarkan ${W2(M.OUT_OBS)}. Dalam keseimbangan, hanya ${W2(M.S_ABS)} yang diserap dari Matahari yang dapat meninggalkan puncak atmosfer. Dalam model sederhana ini (tanpa konveksi, penguapan, atau sinar matahari yang diserap di udara) permukaan harus menerima ${f(M.OUT_OBS, 0)} − ${f(M.S_ABS, 0)} = ${f(M.BACK, 0)} W/m² kembali dari atmosfer.</p>
      <p><b>Model satu lapis.</b> Misalkan udara menyerap <i>semua</i> inframerah permukaan dan memancarkan σ<i>T</i><sub>a</sub><sup>4</sup> ke atas maupun ke bawah. Di puncak, σ<i>T</i><sub>a</sub><sup>4</sup> = ${f(M.S_ABS, 0)} W/m², sehingga <i>T</i><sub>a</sub> = ${f(M.T_BARE, 0)} K. Di permukaan, σ<i>T</i><sub>s</sub><sup>4</sup> = ${f(M.S_ABS, 0)} + σ<i>T</i><sub>a</sub><sup>4</sup>, dua kali lipat, sehingga</p>
      <div class="eq">${tex(String.raw`T_s = 2^{1/4}\,T_a = ${f(M.T_ONE, 0)}\ \text{K}`)}</div>
      <p>Udara nyata meloloskan sebagian inframerah melalui jendela, sehingga permukaan nyata, pada ${Ea.Tobs} K, berada di antara ${f(M.T_BARE, 0)} K dan ${f(M.T_ONE, 0)} K. Tanpa efek rumah kaca alami, Bumi akan membeku.</p>`,
    cam: { target: [ST.atmos + 0.3, 0.7, 0], az: 8, el: 8, dist: 36 }, lit: 'layer', look: {}, scene: 'atmos',
    fig: "Sinar Matahari masuk, inframerah naik dan kembali",
  },
  {
    kicker: "B.2 · IB Physics", title: "Efek rumah kaca yang diperkuat", sub: "lebih banyak gas, permukaan lebih hangat",
    body: `
      <p class="lede">Aktivitas manusia menambahkan gas rumah kaca ke udara lebih cepat daripada proses alami menyingkirkannya. Itu memperkuat efek alami: <b>efek rumah kaca yang ditingkatkan</b>.</p>
      <ul><li><b>Karbon dioksida</b>: membakar batu bara, minyak, dan gas; pembuatan semen; membuka hutan.</li>
      <li><b>Metana</b>: ternak, sawah, tempat pembuangan sampah, kebocoran dari sumur gas dan pipa.</li>
      <li><b>Dinitrogen oksida</b>: pupuk nitrogen.</li></ul>
      <p>Sebelum industri, udara mengandung sekitar ${M.CO2_PRE} bagian per juta CO<sub>2</sub> (diukur dalam gelembung udara yang terperangkap dalam inti es). Di Mauna Loa rata-ratanya ${f(M.KEELING[0][1], 0)} ppm pada ${M.KEELING[0][0]} dan ${f(M.CO2_NOW, 0)} ppm pada ${M.KEELING[M.KEELING.length - 1][0]}: ${f(100 * M.CO2_RISE, 0)}% di atas tingkat prapindustri.</p>
      <p>Lebih banyak gas penyerap berarti inframerah yang mencapai angkasa berasal dari udara yang lebih tinggi dan lebih dingin, sehingga lebih sedikit yang lolos: untuk sementara Bumi menyerap lebih banyak daripada yang dipancarkannya. Ia menghangat sampai inframerah keluar kembali sama dengan sinar matahari yang diserap.</p>
      <p><b>Contoh.</b> Dalam model keseimbangan, misalkan emisivitas efektif turun ${f(M.E_DROP, 2)}, dari ${f(M.E_EFF, 3)} menjadi ${f(M.E_EFF - M.E_DROP, 3)}, dengan ${f(M.S_ABS, 0)} W/m² yang sama diserap:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{${f(M.S_ABS, 1)}}{(${f(M.E_EFF - M.E_DROP, 3)})(${tsci(M.SIGMA)})}\right)^{1/4} = ${f(M.T_DROP, 1)}\ \text{K}`)}</div>
      <p>sekitar ${f(M.T_DROP - Ea.Tobs, 1)} K lebih hangat. Umpan balik mengubahnya lebih jauh: udara yang lebih hangat menampung lebih banyak uap air, yang sendiri adalah gas rumah kaca; es dan salju yang mencair menurunkan albedo, sehingga lebih banyak sinar matahari diserap. Keduanya memperkuat pemanasan.</p>`,
    cam: { target: [ST.enhanced - 1.3, 0.1, 0], az: 6, el: 6, dist: 38 }, lit: 'keeling', look: {}, scene: 'enhanced',
    fig: "Karbon dioksida yang meningkat",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const K = x => `${x.toFixed(0)} K`;
export const PLATES = {
  cavity: { text: "Kotak tertutup dengan lubang kecil. Cahaya yang masuk sedikit terserap pada setiap pantulan sebelum dapat menemukan jalan keluar, sehingga lubang menyerap hampir semuanya: benda hitam.", facts: () => [["dipantulkan kembali keluar", "hampir tidak ada"], ["apa yang dipancarkannya bergantung pada", "hanya suhunya"]] },
  ray: { text: `Seberkas sinar masuk ke lubang. Dinding dalam yang kusam menyerap setengah dari yang mengenainya pada setiap pantulan.`, facts: () => [["pantulan yang digambar", `${M.CAV.bounces}`], ["tersisa setelahnya", `1/${1 / M.CAV_LEFT} = ${f(100 * M.CAV_LEFT)}%`]] },
  glow: { text: "Ketika dipanaskan, dinding memancarkan radiasi, dan yang keluar dari lubang adalah radiasi benda hitam: spektrumnya ditentukan oleh suhu saja.", facts: () => [["Matahari", `mendekati benda hitam pada ${S.T} K`]] },
  sphere: { text: `Bola hitam berjari-jari ${f(M.BALL.r * 100)} cm, suhunya diubah di antara ${M.BALL.lo} K dan ${M.BALL.hi} K.`, facts: s => [['T', K(M.ballT(s.c))], ["luas 4πr²", `${f(M.BALL_A, 4)} m²`]] },
  rays: { text: "Daya yang dipancarkannya, σAT⁴. Anak panah membesar menurut pangkat empat suhu.", facts: s => [["L saat ini", `${f(M.power(M.ballT(s.c), M.BALL_A), 1)} W`], [`pada ${M.BALL.lo} K`, `${f(M.BALL_P_LO)} W`], [`pada ${M.BALL.hi} K`, `${f(M.BALL_P, 0)} W`]] },
  t4: { text: "Daya per meter persegi terhadap suhu: σT⁴. Setiap penggandaan T melipatkannya 16 kali.", facts: s => [['T', K(M.ballT(s.c))], ['σT⁴', `${f(M.power(M.ballT(s.c)), 0)} W/m²`]] },
  visible: { text: "Pita panjang gelombang yang dapat dilihat mata, 0.38 µm (ungu) sampai 0.75 µm (merah).", facts: () => [["puncak Matahari", `${f(M.LMAX_SUN * 1e9, 0)} nm, di dalamnya`]] },
  fixed: { text: "Spektrum benda hitam pada 4000, 5000, dan 6000 K, digambar dengan satu skala. Kurva yang lebih panas lebih tinggi pada setiap panjang gelombang.", facts: () => M.PL.fixed.map(T => [`puncak pada ${T} K`, `${f(M.lmax(T) * 1e9, 0)} nm`]) },
  live: { text: "Benda hitam yang suhunya naik dan turun. Lebih panas: seluruh kurva naik dan puncaknya bergeser ke kiri.", facts: s => [['T', K(M.plT(s.c))], ['λmax', `${f(M.lmax(M.plT(s.c)) * 1e9, 0)} nm`]] },
  peak: { text: "Panjang gelombang intensitas puncak, dari hukum Wien: λmaks = 2.9 × 10⁻³ m K / T.", facts: s => [['λmax', `${f(M.lmax(M.plT(s.c)) * 1e9, 0)} nm`], ["λmaks T", "2.9 × 10⁻³ m K"]] },
  light: { text: `Sinar matahari yang sama pada empat permukaan. Manik yang memantul kembali adalah bagian yang dihamburkan, albedo; sisanya diserap.`, facts: () => [["jatuh pada masing-masing", `${M.ALB.I} W/m²`]] },
  ...Object.fromEntries(M.SURF.map(s => [s.key, { text: `${s.name[0].toUpperCase()}${s.name.slice(1)}: albedo ${s.a.toFixed(2)}. Batang di bawahnya adalah bagian yang diserap.`, facts: () => [['scattered', `${f(s.a * M.ALB.I, 0)} W/m²`], ['absorbed', `${f((1 - s.a) * M.ALB.I, 0)} W/m²`]] }])),
  black: { text: `Benda hitam pada ${M.EM.T} K: emisivitas 1, paling banyak yang dapat dipancarkan permukaan mana pun pada suhu itu.`, facts: () => [['σT⁴', W2(M.EM_BLACK)]] },
  grey: { text: `Benda kelabu pada ${M.EM.T} K yang sama dengan emisivitas ${f(M.EM.e, 2)}: ia memancarkan pecahan itu dari daya benda hitam.`, facts: () => [['eσT⁴', W2(M.EM_GREY)]] },
  sun: { text: "Matahari, memancarkan dayanya sama ke segala arah.", facts: () => [['luminosity', `${sci(S.L)} W`], ["suhu permukaan", `${S.T} K`]] },
  fronts: { text: "Daya Matahari melintasi bola berjari-jari yang makin besar. Daya yang sama pada luas yang lebih besar: intensitas yang lebih rendah.", facts: () => [['I', 'L/4πd²']] },
  square: { text: "Sinar yang melintasi satu persegi pada jarak d melintasi empat persegi berukuran sama pada 2d: seperempat intensitas.", facts: () => [["pada d", 'I'], ["pada 2d", 'I/4'], ["pada 3d", 'I/9']] },
  earth: { text: "Bumi berputar dalam sinar matahari. Siang dan malam berbagi apa yang diterima separuh yang disinari.", facts: () => [["konstanta surya S", W2(M.S0)], ["rata-rata pada bola, S/4", W2(M.S_MEAN)]] },
  disc: { text: "Bayangan Bumi: luas πR² yang menghalangi sinar matahari, seperempat luas permukaan bola 4πR².", facts: () => [["daya yang dicegat", `${sci(M.P_EARTH, 2)} W`]] },
  planet: { text: "Bumi dengan albedonya tetapi tanpa atmosfer, ditetapkan pada suhu uji untuk melihat ke arah mana ia akan bergerak.", facts: s => [['T', K(M.balT(s.c))]] },
  inflow: { text: `Sinar matahari yang dirata-rata pada bola, S/4. ${f(100 * al, 0)}% dihamburkan (albedo); sisanya diserap.`, facts: () => [['S/4', W2(M.S_MEAN)], ["diserap, (1 − α)S/4", W2(M.S_ABS)]] },
  outflow: { text: "Inframerah yang dipancarkan permukaan, σT⁴ untuk benda hitam. Ia tumbuh curam menurut suhu.", facts: s => [['σT⁴', W2(M.power(M.balT(s.c)))]] },
  absLine: { text: "Daya yang diserap per meter persegi. Ia tidak bergantung pada suhu planet.", facts: () => [["(1 − α)S/4", W2(M.S_ABS)]] },
  emitCurve: { text: "Daya yang dipancarkan per meter persegi oleh benda hitam pada suhu T.", facts: () => [["pada 255 K", W2(M.power(255))], [`pada ${Ea.Tobs} K`, W2(M.OUT_OBS)]] },
  eq: { text: "Tempat kurva berpotongan: yang diserap sama dengan yang dipancarkan. Tanpa atmosfer, Bumi akan menetap di sini.", facts: () => [['T', `${f(M.T_BARE, 1)} K`], ['observed', `${Ea.Tobs} K`]] },
  trial: { text: "Selisih antara yang diserap dan yang dipancarkan pada suhu uji: daya bersih. Di bawah kesetimbangan ia masuk dan planet menghangat; di atasnya, keluar dan planet mendingin.", facts: s => [['T', K(M.balT(s.c))], ["neto masuk", `${f(M.net(M.balT(s.c)), 0)} W/m²`]] },
  co2: { text: "O=C=O. Dalam getaran tekuknya, karbon bergerak ke satu arah dan oksigen ke arah lain, sehingga dipol listrik molekul berosilasi: ia dapat menyerap inframerah pada frekuensi itu.", facts: () => [["resonansi pembengkokan", `${f(M.CO2_LAM * 1e6)} µm`], ['frequency', `${sci(M.CO2_F, 1)} Hz`]] },
  n2: { text: "N≡N. Dua atom identik: meregangkan ikatan tidak menggerakkan muatan, sehingga inframerah lewat begitu saja.", facts: () => [["menyerap inframerah?", 'no']] },
  photons: { text: "Foton inframerah dari tanah. Yang cocok dengan getaran diserap, molekul bergetar lebih kuat, dan sebuah foton dipancarkan ulang ke arah acak.", facts: () => [["energi foton hf", `${sci(M.PHOTON_E)} J`]] },
  spectrum: { text: `Inframerah yang dipancarkan permukaan ${Ea.Tobs} K, terhadap panjang gelombang, memuncak dekat ${f(M.LMAX_EARTH * 1e6, 0)} µm.`, facts: () => [['λmax', `${f(M.LMAX_EARTH * 1e6)} µm`]] },
  bands: { text: "Pita serapan utama gas rumah kaca (perkiraan). Di antaranya, jendela atmosfer membiarkan radiasi lolos.", facts: () => M.BANDS.filter((b, i) => i !== 5).map(b => [b.gas, `${f(b.a)}–${f(b.b)} µm`]) },
  ground: { text: "Permukaan menyerap sinar matahari dan inframerah dari udara, dan memancarkan sebagai benda hitam di dekat 288 K.", facts: () => [['σT⁴', W2(M.OUT_OBS)]] },
  layer: { text: "Atmosfer: hampir transparan terhadap sinar matahari, tetapi gas rumah kacanya menyerap sebagian besar inframerah dan memancarkannya kembali, ke atas dan ke bawah.", facts: () => [["kembali ke permukaan", W2(M.BACK)], ["satu lapisan buram akan memberikan", `${f(M.T_ONE, 0)} K`]] },
  sunIn: { text: "Sinar matahari gelombang pendek melewati udara menuju permukaan.", facts: () => [["diserap, per m²", W2(M.S_ABS)]] },
  irPaths: { text: "Inframerah gelombang panjang: naik dari permukaan, diserap di udara, dipancarkan ulang ke dua arah. Sedikit lolos langsung melalui jendela.", facts: () => [["permukaan memancarkan", W2(M.OUT_OBS)], ["mencapai luar angkasa", W2(M.S_ABS)]] },
  space: { text: "Puncak atmosfer. Dalam keseimbangan, apa yang keluar di sini sama dengan sinar matahari yang diserap.", facts: () => [['out', W2(M.S_ABS)]] },
  keeling: { text: "Rata-rata tahunan CO₂ di Mauna Loa Observatory, Hawaii, diukur terus-menerus sejak 1958 (NOAA).", facts: s => [['year', `${M.enhYear(s.c).toFixed(0)}`], ['CO₂', `${M.co2At(M.enhYear(s.c)).toFixed(0)} ppm`]] },
  pre: { text: "Tingkat sebelum industri, dari gelembung udara lama yang terperangkap di es Antartika.", facts: () => [['CO₂', `${M.CO2_PRE} ppm`], [`naik sebesar ${M.KEELING[M.KEELING.length - 1][0]}`, `${f(100 * M.CO2_RISE, 0)}%`]] },
  column: { text: "Kolom udara. Ketika CO₂ menumpuk, lebih banyak inframerah permukaan diserap dan sebagian dipancarkan ulang ke bawah.", facts: s => [['CO₂', `${M.co2At(M.enhYear(s.c)).toFixed(0)} ppm`]] },
  thermo: { text: "Permukaan menghangat sampai inframerah keluar kembali menyeimbangkan sinar matahari yang diserap.", facts: () => [["e turun 0.01", `T naik sebesar ${f(M.T_DROP - Ea.Tobs, 1)} K`]] },
};
