// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const W1 = M.W1, W2 = M.INC.m * M.G;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Gaya dan percepatan", sub: "ΣF = ma, dalam sistem koordinat apa pun",
    body: `
      <p class="lede">Kinetika menanyakan apa yang membuat sebuah partikel dipercepat. Hukum kedua Newton menjawabnya dalam satu baris: jumlah vektor gaya-gaya pada sebuah partikel sama dengan massanya dikali percepatannya.</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = m\mathbf a`)}</div>
      <p>Hukum ini berlaku dalam <b>kerangka inersia</b>: kerangka yang tidak dipercepat atau berputar. Untuk mesin dan kendaraan di darat, kerangka yang terikat pada Bumi sudah cukup dekat.</p>
      <p>Setiap soal dalam bab ini dimulai dengan dua gambar. <b>Diagram benda bebas</b> memisahkan partikel dan menggambar setiap gaya yang bekerja padanya: beratnya, dan sebuah gaya di setiap tempat benda lain menyentuhnya. <b>Diagram kinetik</b> di sampingnya hanya menggambar <i>m</i><b>a</b>. Hukum ini menyatakan keduanya sama sebagai vektor, sehingga komponen-komponennya sama pada arah mana pun yang kamu pilih.</p>
      <p>Peti di bidang miring dikenai tiga gaya, tidak satu pun searah percepatannya, namun jumlahnya persis sama dengan <i>m</i><b>a</b> lurus menuruni lereng. Memilih koordinat yang membuat jumlah itu mudah (sepanjang dan tegak lurus lereng, sepanjang dan menuju pusat tikungan, keluar dari sebuah poros) adalah sebagian besar keterampilannya.</p>`,
    cam: cam('open', 24, { az: -3, el: 5, dx: 0.2 }), lit: 'fKin', look: {}, scene: 'open',
    fig: "Diagram benda bebas = diagram kinetik",
  },
  {
    kicker: '2.1', title: "Persamaan gerak", sub: "dua komponen, dua persamaan",
    body: `
      <p class="lede">Dalam koordinat kartesius, hukum vektor ini menjadi tiga hukum skalar, ${tex.inline(String.raw`\sum F_x = ma_x,\ \sum F_y = ma_y,\ \sum F_z = ma_z`)}, satu untuk setiap arah. Jika partikel tidak dapat bergerak pada suatu arah, percepatannya di arah itu nol, dan persamaan tersebut dipakai untuk mencari gaya yang belum diketahui.</p>
      <p>Sebuah peti ${M.PULL.m} kg ditarik dengan tali sebesar ${M.PULL.P} N pada sudut ${M.PULL.deg}° di atas horizontal melintasi lantai dengan μ<sub>k</sub> = ${M.PULL.mu}. Peti tidak dapat meninggalkan lantai, jadi <i>a<sub>y</sub></i> = 0:</p>
      <div class="eq">${tex(String.raw`\sum F_y = 0:\quad N + ${M.PULL.P}\sin ${M.PULL.deg}^\circ - ${n(W1, 1)} = 0 \quad\Rightarrow\quad N = ${n(M.N1, 1)}\text{ N}`)}</div>
      <p>Bagian tarikan yang mengarah ke atas menopang ${g(M.PY)} N dari berat, sehingga lantai mendorong balik lebih kecil, dan gesekan kinetik, ${tex.inline(String.raw`f = \mu_k N = ${n(M.F1, 2)}\text{ N}`)}, lebih kecil daripada pada tarikan mendatar. Sepanjang lantai,</p>
      <div class="eq">${tex(String.raw`\sum F_x = ma_x:\quad ${M.PULL.P}\cos ${M.PULL.deg}^\circ - ${n(M.F1, 2)} = ${M.PULL.m}\,a \quad\Rightarrow\quad a = ${n(M.A1, 2)}\text{ m/s}^2`)}</div>
      <p>Urutannya penting: gesekan bergantung pada <i>N</i>, yang berasal dari persamaan yang lain. Beratnya adalah <i>mg</i> (<i>g</i> = ${M.G} m/s²), dan itu adalah gaya dalam newton; massa, dalam kilogram, berada di ruas <i>m</i><b>a</b>.</p>`,
    cam: cam('pull', 15, { az: 5 }), lit: 'pNormal', look: {}, scene: 'pull',
    fig: "Peti ditarik dengan sudut 30°",
  },
  {
    kicker: '2.2', title: "Sumbu miring: bidang miring", sub: "sepanjang lereng, dan tegak lurus terhadapnya",
    body: `
      <p class="lede">Pada lereng, peti hanya dapat bergerak sepanjang lereng, jadi ambil <i>x</i> menuruni lereng dan <i>y</i> keluar dari lereng. Maka <i>a<sub>y</sub></i> = 0 dan seluruh percepatan berada pada <i>x</i>. Hanya berat yang perlu diuraikan: <i>mg</i> sin θ sepanjang lereng dan <i>mg</i> cos θ tegak lurus ke dalam lereng.</p>
      <p>Sebuah peti ${M.INC.m} kg dilepaskan pada bidang miring ${M.INC.deg}° dengan μ<sub>k</sub> = ${M.INC.mu}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_y = 0:\quad N = mg\cos\theta = ${n(M.N2, 1)}\text{ N} \\ \sum F_x = ma:\quad mg\sin\theta - \mu_k N = ma \\ a = g(\sin\theta - \mu_k\cos\theta) = ${n(M.A2, 3)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>Massanya saling meniadakan: peti mana pun dengan bahan yang sama meluncur dengan cara yang sama. Dengan <i>a</i> konstan, setelah menempuh ${M.INC.d} m di lereng, lajunya ${tex.inline(String.raw`v = \sqrt{2as} = ${n(M.V2, 2)}\text{ m/s}`)}, ${g(M.T2, 2)} s setelah dilepas.</p>
      <p>Apakah peti mulai bergerak atau tidak adalah soal gesekan statis: gesekan dapat menahan peti hingga μ<sub>s</sub><i>N</i>, sehingga peti tetap diam selama μ<sub>s</sub> ≥ tan θ. Pada bidang miring ${M.INC.deg}°, itu berarti μ<sub>s</sub> berapa pun yang bernilai ${g(M.MU_TIP, 3)} atau lebih. Begitu meluncur, gesekan kinetik mengambil alih, dan biasanya lebih kecil.</p>`,
    cam: cam('incline', 17.5, { az: -4, dy: 0.3 }), lit: 'iWeight', look: {}, scene: 'incline',
    fig: "Sumbu sejajar dan tegak lurus lereng",
  },
  {
    kicker: '2.3', title: "Partikel yang terhubung", sub: "satu diagram benda bebas untuk masing-masing",
    body: `
      <p class="lede">Benda-benda yang dihubungkan oleh tali atau penghubung masing-masing mendapat diagram benda bebasnya sendiri. Tali menarik masing-masing dengan tegangan <i>T</i> yang sama (jika tali ringan dan katrolnya tanpa gesekan), dan kinematika tali (Bab 1.7) mengaitkan percepatan keduanya.</p>
      <p>Balok A (${M.PAIR.mA} kg) berada di atas meja dengan μ<sub>k</sub> = ${M.PAIR.mu}; sebuah tali melewati katrol di tepi meja menahan balok B (${M.PAIR.mB} kg). B jatuh dengan <i>a</i> yang sama seperti A meluncur:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{A:}\quad T - \mu_k m_A g &= m_A a \\ \text{B:}\quad m_B g - T &= m_B a \end{aligned}`)}</div>
      <p>Menjumlahkan kedua persamaan menghilangkan <i>T</i>:</p>
      <div class="eq">${tex(String.raw`a = \frac{m_B g - \mu_k m_A g}{m_A + m_B} = \frac{${n(M.PAIR.mB * M.G, 2)} - ${n(M.PAIR.mu * M.PAIR.mA * M.G, 3)}}{${M.PAIR.mA + M.PAIR.mB}} = ${n(M.A3, 3)}\text{ m/s}^2`)}</div>
      <p>dan salah satu persamaan memberikan ${tex.inline(String.raw`T = m_B(g - a) = ${n(M.T3, 2)}\text{ N}`)}. Tegangan lebih kecil daripada berat B (${g(M.PAIR.mB * M.G, 2)} N), karena kalau tidak B tidak akan dipercepat ke bawah; dan lebih besar daripada gesekan pada A (${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N), karena kalau tidak A tidak akan dipercepat searah tarikan.</p>
      <p>Memperlakukan kedua balok sebagai satu sistem memberikan <i>a</i> yang sama dalam satu baris, karena tegangan merupakan gaya dalam sistem itu; tetapi tegangan itu sendiri memerlukan salah satu diagram yang terpisah.</p>`,
    cam: cam('pair', 15, { az: 4 }), lit: 'cCord', look: {}, scene: 'pair',
    fig: "Satu tali, dua diagram benda bebas",
  },
  {
    kicker: '2.4', title: "Gaya yang berubah", sub: "gaya hambat dan kecepatan terminal",
    body: `
      <p class="lede">Ketika gaya bergantung pada gerak, ΣF = <i>ma</i> menjadi persamaan diferensial. Gaya hambat udara pada laju sehari-hari bertambah dengan kuadrat laju, ${tex.inline(String.raw`F_D = cv^2`)}. Untuk benda yang jatuh, dengan <i>v</i> ke bawah,</p>
      <div class="eq">${tex(String.raw`m\frac{dv}{dt} = mg - cv^2`)}</div>
      <p>Percepatan mengecil seiring bertambahnya laju, dan mencapai nol pada <b>kecepatan terminal</b>, ketika gaya hambat menyeimbangkan berat:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} v_t &= \sqrt{\frac{mg}{c}} \\ &= \sqrt{\frac{${M.DRAG.m}(${M.G})}{${M.DRAG.c}}} = ${n(M.VT, 1)}\text{ m/s} \end{aligned}`)}</div>
      <p>untuk penerjun payung ${M.DRAG.m} kg yang jatuh dengan posisi tengkurap (<i>c</i> = ${M.DRAG.c} kg/m, sekitar 194 km/h). Dengan memisahkan variabel dan mengintegralkan dari keadaan diam, diperoleh</p>
      <div class="eq">${tex(String.raw`v = v_t \tanh\!\left(\frac{gt}{v_t}\right)`)}</div>
      <p>Lajunya tidak pernah benar-benar mencapai <i>v<sub>t</sub></i>, tetapi sudah berada dalam 5% setelah ${tex.inline(String.raw`t = (v_t/g)\tanh^{-1}0.95 = ${n(M.T95, 1)}\text{ s}`)}. Tanpa gaya hambat, jatuh yang sama pada saat itu sudah mencapai ${g(M.G * M.T95, 0)} m/s.</p>
      <p>Metode yang sama berlaku untuk gaya pegas −<i>kx</i> (gunakan <i>a</i> = <i>v</i> d<i>v</i>/d<i>x</i>) atau gaya dorong yang berubah terhadap waktu: tuliskan gaya sebagai fungsi dari apa yang memengaruhinya, lalu integralkan.</p>`,
    cam: cam('drag', 15, { az: -4, dx: -0.4 }), lit: 'dForces', look: {}, scene: 'drag',
    fig: "Gaya hambat bertambah sampai sama dengan berat",
  },
  {
    kicker: '2.5', title: "Normal dan tangensial: tikungan miring", sub: "ΣFₙ = mv²/ρ",
    body: `
      <p class="lede">Sepanjang dan tegak lurus lintasan, hukumnya berbunyi ${tex.inline(String.raw`\sum F_t = m\dot v`)} dan ${tex.inline(String.raw`\sum F_n = mv^2/\rho`)}. Partikel pada lintasan lengkung membutuhkan gaya neto menuju pusat kelengkungan; sesuatu harus menyediakannya.</p>
      <p>Pada jalan yang dimiringkan sebesar θ = ${M.BANK.deg}° di tikungan berjari-jari ${M.BANK.R} m, gaya normal condong ke dalam dan dapat menyediakannya sendiri. Tanpa gesekan, persamaan vertikal dan arah ke dalam memberikan</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N\cos\theta = mg,\quad N\sin\theta = \frac{mv^2}{R} \\ \Rightarrow\ v = \sqrt{gR\tan\theta} = ${n(M.V_DESIGN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>Itulah <b>laju rancangan</b>, sekitar ${g(M.V_DESIGN * 3.6, 0)} km/h. Lebih cepat dari itu, gesekan harus mengarah menuruni lereng untuk membantu menarik mobil berbelok; lebih lambat, gesekan mengarah menaiki lereng agar mobil tidak tergelincir ke dalam. Dengan μ<sub>s</sub> = ${M.BANK.mu}, gesekan pada batasnya memberikan rentang laju yang aman:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_{\max} = \sqrt{gR\,\frac{\sin\theta + \mu_s\cos\theta}{\cos\theta - \mu_s\sin\theta}} = ${n(M.V_MAX, 1)}\text{ m/s} \\ v_{\min} = ${n(M.V_MIN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>Pada gambar, laju naik dari 8 ke 30 m/s lalu kembali. Perhatikan panah gesekan mengecil sampai nol pada ${g(M.V_DESIGN, 1)} m/s dan berbalik arah. Di atas ${g(M.V_MAX, 1)} m/s, gesekan tidak lagi cukup, dan mobil tergelincir naik dan keluar.</p>`,
    cam: cam('bank', 14, { az: 3 }), lit: 'kForces', look: {}, scene: 'bank',
    fig: "Tikungan miring, dilihat dari belakang",
  },
  {
    kicker: '2.6', title: "Koordinat polar", sub: "lengan hanya dapat mendorong ke samping",
    body: `
      <p class="lede">Dengan komponen polar dari Bab 1.6, hukumnya menjadi</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_r = m(\ddot r - r\dot\theta^2) \\ \sum F_\theta = m(r\ddot\theta + 2\dot r\dot\theta) \end{gathered}`)}</div>
      <p>Sebuah kolar ${M.COL.m} kg dapat meluncur tanpa gesekan pada lengan yang berputar dengan laju tetap ${M.COL.w} rad/s dalam bidang horizontal. Lengan dapat mendorong kolar ke samping tetapi tidak sepanjang dirinya, sehingga ${tex.inline(String.raw`\sum F_r = 0`)}:</p>
      <div class="eq">${tex(String.raw`\ddot r = r\dot\theta^2 \quad\Rightarrow\quad r = r_0\cosh(\dot\theta t)`)}</div>
      <p>Dilepas pada <i>r</i>₀ = ${M.COL.r0} m, kolar terlempar ke luar tanpa ada yang mendorongnya keluar: dari sudut pandang lengan yang berputar tampak seperti itu, tetapi dari tanah kolar hanya mencoba bergerak lurus. Setelah ${M.COL.t} s, kolar berada pada ${g(M.R6, 4)} m bergerak keluar dengan ${g(M.RD6, 3)} m/s, dan lengan harus mendorongnya ke samping dengan</p>
      <div class="eq">${tex(String.raw`\begin{aligned} F_\theta &= m(2\dot r\dot\theta) \\ &= ${M.COL.m}(2)(${n(M.RD6, 3)})(${M.COL.w}) = ${n(M.F6, 2)}\text{ N} \end{aligned}`)}</div>
      <p>seluruhnya berasal dari suku Coriolis, karena θ̈ = 0. Dorongan itu bertambah seiring kolar melaju keluar, dan kolar meninggalkan ujung lengan 1 m setelah ${g(M.T_OFF, 3)} s.</p>`,
    cam: cam('collar', 16, { az: -4 }), lit: 'rForce', look: {}, scene: 'collar',
    fig: "Kolar pada lengan yang berputar, dilihat dari atas",
  },
  {
    kicker: '2.7', title: "Gerak gaya sentral", sub: "orbit",
    body: `
      <p class="lede">Ketika satu-satunya gaya mengarah ke pusat yang tetap, seperti gravitasi pada satelit, ${tex.inline(String.raw`F_\theta = 0`)}, dan persamaan θ terintegralkan menjadi ${tex.inline(String.raw`r^2\dot\theta = h`)}, sebuah konstanta: garis ke satelit menyapu luas yang sama dalam waktu yang sama. Satelit paling cepat di titik terdekat dengan Bumi.</p>
      <p>Untuk orbit lingkaran berjari-jari <i>r</i>, gravitasi adalah seluruh gaya normal:</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\Rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>${tex.inline(String.raw`GM = 3.986\times10^{14}\text{ m}^3/\text{s}^2`)} untuk Bumi. Pada ketinggian ${M.ORB.h / 1000} km, <i>r</i> = ${M.R7 / 1000} km dan</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = \sqrt{\frac{3.986\times10^{14}}{${n(M.R7 / 1e6, 3)}\times10^{6}}} = ${n(M.V7, 0)}\text{ m/s} \\ T = \frac{2\pi r}{v} = ${n(M.P7 / 60, 1)}\text{ min} \end{gathered}`)}</div>
      <p>kira-kira orbit Stasiun Luar Angkasa Internasional. Gravitasi di sana masih ${g(M.G7, 2)} m/s², hampir 90% dari nilainya di permukaan tanah; awak melayang karena mereka dan stasiun jatuh bersama.</p>
      <p>Peluncuran yang lebih cepat dari ketinggian yang sama menghasilkan elips dengan Bumi di salah satu fokus, seperti pada gambar; pada ${tex.inline(String.raw`\sqrt{2GM/r} = ${n(M.VESC / 1000, 2)}\text{ km/s}`)} lintasannya terbuka menjadi parabola dan satelit lepas.</p>`,
    cam: cam('orbit', 14, { az: 4 }), lit: 'oGrav', look: {}, scene: 'orbit',
    fig: "Gravitasi selalu menuju pusat",
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  fRamp: { text: `Bidang miring ${M.INC.deg}° dengan koefisien gesekan kinetik ${M.INC.mu}.`, facts: () => [["tan θ", g(M.MU_TIP, 3)]] },
  fCrate: { text: `Peti ${M.INC.m} kg meluncur menuruni bidang miring.`, facts: () => [['a', `${g(M.A2, 3)} m/s²`]] },
  fFBD: { text: "Diagram benda bebasnya: berat, gaya normal dari bidang miring, dan gesekan. Digambar pada peti, dengan satu skala.", facts: () => [['W', `${g(W2, 1)} N`], ['N', `${g(M.N2, 1)} N`], ['f', `${g(M.F2, 2)} N`]] },
  fKin: { text: "Diagram kinetik: satu panah, ma, menuruni lereng. Ketiga gaya itu berjumlah persis sama dengan ini.", facts: () => [['ma', `${g(M.INC.m * M.A2, 1)} N`]] },
  pCrate: { text: `Peti ${M.PULL.m} kg di atas lantai kasar.`, facts: s => [['moved', `${g(M.pullX(P('pull', s)), 2)} m`]] },
  pPull: { text: "Tarikan tali dan dua komponennya.", facts: () => [["P cos 30°", `${g(M.PX, 2)} N`], ["P sin 30°", `${g(M.PY, 2)} N`]] },
  pNormal: { text: "Berat ke bawah, gaya normal ke atas. Bagian tarikan yang mengarah ke atas berarti lantai menanggung kurang dari berat penuh.", facts: () => [['W', `${g(M.W1, 1)} N`], ['N', `${g(M.N1, 1)} N`]] },
  pFric: { text: "Gesekan kinetik, μk N, berlawanan arah gerak.", facts: () => [['f', `${g(M.F1, 2)} N`]] },
  pAcc: { text: "Percepatan: gaya neto ke depan dibagi massa.", facts: () => [['ΣFₓ', `${g(M.PX - M.F1, 2)} N`], ['a', `${g(M.A1, 2)} m/s²`]] },
  iRamp: { text: `Bidang miring ${M.INC.deg}°, μk = ${M.INC.mu}.`, facts: () => [] },
  iCrate: { text: `Peti ${M.INC.m} kg, dilepas dari keadaan diam.`, facts: s => { const t = M.T2 * M.head(P('incline', s)); return [['t', `${g(t, 2)} s`], ['v', `${g(M.A2 * t, 2)} m/s`]]; } },
  iWeight: { text: "Berat yang diuraikan sepanjang sumbu miring: menuruni lereng dan tegak lurus ke dalamnya.", facts: () => [["mg sin θ", `${g(W2 * M.SIN, 2)} N`], ["mg cos θ", `${g(W2 * M.COS, 2)} N`]] },
  iNF: { text: "Gaya normal menyeimbangkan mg cos θ; gesekan adalah μk dikali gaya normal, menaiki lereng.", facts: () => [['N', `${g(M.N2, 2)} N`], ['f', `${g(M.F2, 2)} N`]] },
  iAcc: { text: "Percepatan, menuruni lereng. Kecepatan bertambah sepanjang arah itu dengan laju sebesar itu.", facts: () => [['a', `${g(M.A2, 3)} m/s²`], [`v setelah ${M.INC.d} m`, `${g(M.V2, 2)} m/s`]] },
  cPulley: { text: "Katrol ringan tanpa gesekan: ia mengubah arah tali, bukan tegangannya.", facts: () => [] },
  cA: { text: `Balok A, ${M.PAIR.mA} kg: tegangan ke depan, gesekan ke belakang.`, facts: () => [['f', `${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N`]] },
  cB: { text: `Balok B, ${M.PAIR.mB} kg: beratnya ke bawah, tegangan ke atas.`, facts: () => [["m_B g", `${g(M.PAIR.mB * M.G, 2)} N`]] },
  cCord: { text: "Satu tali, satu tegangan, menarik setiap balok menuju katrol.", facts: () => [['T', `${g(M.T3, 2)} N`]] },
  cForces: { text: "Gaya-gaya selain tegangan: berat B, dan gesekan meja pada A.", facts: () => [] },
  cAcc: { text: "A dan B memiliki besar percepatan yang sama, ditentukan oleh tali.", facts: () => [['a', `${g(M.A3, 3)} m/s²`]] },
  dBody: { text: `Penerjun payung ${M.DRAG.m} kg, tengkurap.`, facts: s => { const t = M.dragT(P('drag', s)); return [['t', `${g(t, 1)} s`], ['v', `${g(M.dv(t), 1)} m/s`], ['fallen', `${g(M.ds(t), 0)} m`]]; } },
  dForces: { text: "Berat tetap sama; gaya hambat bertambah sebagai v².", facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['W', `${g(M.DRAG.m * M.G, 1)} N`], ['F_D', `${g(M.DRAG.c * v * v, 1)} N`]]; } },
  dAcc: { text: "Gaya neto dibagi massa: mula-mula g, lalu makin lama makin kecil.", facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['a', `${g(M.G - M.DRAG.c * v * v / M.DRAG.m, 2)} m/s²`]]; } },
  dCurve: { text: "Laju naik menuju v_t lalu mendatar.", facts: () => [['v_t', `${g(M.VT, 1)} m/s`], ["95% setelah", `${g(M.T95, 1)} s`]] },
  kRoad: { text: `Jalan yang dimiringkan ${M.BANK.deg}°, melengkung dengan jari-jari ${M.BANK.R} m.`, facts: () => [["laju rancangan", `${g(M.V_DESIGN, 1)} m/s`]] },
  kCar: { text: "Mobil dilihat dari belakang, melaju masuk ke dalam halaman.", facts: s => [['v', `${g(M.bankV(P('bank', s)), 1)} m/s`]] },
  kForces: { text: "Berat, gaya normal, dan gesekan (per kilogram). Gesekan nol pada laju rancangan dan berganti arah di sana.", facts: s => { const v = M.bankV(P('bank', s)), F = M.bankF(v); return [['N/m', `${g(M.bankN(v), 2)} N/kg`], ['f/m', `${g(Math.abs(F), 2)} N/kg ${F > 1e-3 ? "menuruni lereng" : F < -1e-3 ? "menaiki lereng" : ''}`]]; } },
  kAcc: { text: "v²/R, horizontal, menuju pusat tikungan. Bukan sepanjang lereng.", facts: s => { const v = M.bankV(P('bank', s)); return [['aₙ', `${g(v * v / M.BANK.R, 2)} m/s²`]]; } },
  rArm: { text: `Lengan yang berputar pada ${M.COL.w} rad/s dalam bidang horizontal.`, facts: () => [] },
  rCollar: { text: `Kolar ${M.COL.m} kg, dilepas ${M.COL.r0} m dari poros.`, facts: s => { const t = M.colT(P('collar', s)); return [['t', `${g(t, 3)} s`], ['r', `${g(M.colR(t), 3)} m`], ['ṙ', `${g(M.colRd(t), 3)} m/s`]]; } },
  rForce: { text: "Dorongan lengan pada kolar, F_θ = 2mṙθ̇: bertambah seiring kolar melaju keluar.", facts: s => [['F_θ', `${g(M.colF(M.colT(P('collar', s))), 3)} N`]] },
  rVel: { text: "Kecepatan kolar: ke luar sepanjang lengan, dan berputar bersamanya.", facts: s => { const t = M.colT(P('collar', s)); return [['v_r', `${g(M.colRd(t), 2)} m/s`], ['v_θ', `${g(M.colR(t) * M.COL.w, 2)} m/s`]]; } },
  oEarth: { text: "Bumi. GM = 3.986 × 10¹⁴ m³/s².", facts: () => [['radius', `${M.ORB.Re / 1000} km`]] },
  oPath: { text: "Orbit elips, dan orbit lingkaran sebagai pembanding (samar).", facts: () => [["eksentrisitas (digambar)", g(M.E7, 3)]] },
  oSat: { text: "Satelit. Dekat Bumi geraknya paling cepat, jauh dari Bumi paling lambat.", facts: () => [["melingkar, 400 km", `${g(M.V7, 0)} m/s`], ['period', `${g(M.P7 / 60, 1)} min`]] },
  oGrav: { text: "Gravitasi, satu-satunya gaya: menuju pusat Bumi, melemah sebagai 1/r².", facts: () => [["g pada 400 km", `${g(M.G7, 2)} m/s²`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particleforces.mjs
