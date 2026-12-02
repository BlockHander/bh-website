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
    kicker: "Bab 2", title: "Daya dan pecutan", sub: "ΣF = ma, dalam sebarang koordinat",
    body: `
      <p class="lede">Kinetik bertanya apa yang menyebabkan zarah memecut. Hukum kedua Newton menjawab dalam satu baris: hasil tambah vektor daya pada zarah sama dengan jisimnya darab pecutannya.</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = m\mathbf a`)}</div>
      <p>Ia benar dalam <b>kerangka inersia</b>: kerangka yang tidak memecut atau berputar. Bagi mesin dan kenderaan di atas tanah, kerangka yang tetap pada Bumi sudah cukup hampir.</p>
      <p>Setiap masalah dalam bab ini bermula dengan dua lukisan. <b>Gambar rajah jasad bebas</b> mengasingkan zarah dan melukis setiap daya yang bertindak padanya: beratnya, dan daya di mana-mana sesuatu menyentuhnya. <b>Gambar rajah kinetik</b> di sebelahnya hanya melukis <i>m</i><b>a</b>. Hukum itu menyatakan keduanya sama sebagai vektor, jadi komponennya sama dalam sebarang arah yang anda pilih.</p>
      <p>Peti pada satah condong mempunyai tiga daya padanya, tiada satu pun sepanjang pecutannya, namun hasil tambahnya tepat <i>m</i><b>a</b> lurus menuruni cerun. Memilih koordinat yang menjadikan hasil tambah itu mudah (sepanjang dan melintangi cerun, sepanjang dan ke arah pusat lengkung, keluar dari pivot) merupakan sebahagian besar kemahiran ini.</p>
`,
    cam: cam('open', 24, { az: -3, el: 5, dx: 0.2 }), lit: 'fKin', look: {}, scene: 'open',
    fig: "Gambar rajah jasad bebas = gambar rajah kinetik",
  },
  {
    kicker: '2.1', title: "Persamaan gerakan", sub: "dua komponen, dua persamaan",
    body: `
      <p class="lede">Dalam koordinat segi empat tepat, hukum vektor menjadi tiga hukum skalar, ${tex.inline(String.raw`\sum F_x = ma_x,\ \sum F_y = ma_y,\ \sum F_z = ma_z`)}, satu bagi setiap arah. Apabila zarah tidak boleh bergerak dalam sesuatu arah, pecutannya di situ ialah sifar, dan persamaan itu mencari daya yang tidak diketahui.</p>
      <p>Peti ${M.PULL.m} kg ditarik oleh tali dengan ${M.PULL.P} N pada ${M.PULL.deg}° di atas ufuk merentasi lantai dengan μ<sub>k</sub> = ${M.PULL.mu}. Ia tidak boleh meninggalkan lantai, jadi <i>a<sub>y</sub></i> = 0:</p>
      <div class="eq">${tex(String.raw`\sum F_y = 0:\quad N + ${M.PULL.P}\sin ${M.PULL.deg}^\circ - ${n(W1, 1)} = 0 \quad\Rightarrow\quad N = ${n(M.N1, 1)}\text{ N}`)}</div>
      <p>Bahagian tarikan ke atas menanggung ${g(M.PY)} N daripada berat, jadi lantai menolak balik dengan lebih kecil, dan geseran kinetik, ${tex.inline(String.raw`f = \mu_k N = ${n(M.F1, 2)}\text{ N}`)}, lebih kecil daripada jika tarikan itu mengufuk. Sepanjang lantai,</p>
      <div class="eq">${tex(String.raw`\sum F_x = ma_x:\quad ${M.PULL.P}\cos ${M.PULL.deg}^\circ - ${n(M.F1, 2)} = ${M.PULL.m}\,a \quad\Rightarrow\quad a = ${n(M.A1, 2)}\text{ m/s}^2`)}</div>
      <p>Turutan penting: geseran bergantung pada <i>N</i>, yang datang daripada persamaan yang satu lagi. Berat ialah <i>mg</i> (<i>g</i> = ${M.G} m/s²), dan ia ialah daya dalam newton; jisim, dalam kilogram, berada di sebelah <i>m</i><b>a</b>.</p>
`,
    cam: cam('pull', 15, { az: 5 }), lit: 'pNormal', look: {}, scene: 'pull',
    fig: "Peti ditarik pada 30°",
  },
  {
    kicker: '2.2', title: "Paksi condong: satah condong", sub: "sepanjang cerun, dan ke dalamnya",
    body: `
      <p class="lede">Pada cerun, peti hanya boleh bergerak sepanjangnya, jadi ambil <i>x</i> menuruni cerun dan <i>y</i> keluar daripadanya. Maka <i>a<sub>y</sub></i> = 0 dan semua pecutan berada dalam <i>x</i>. Hanya berat yang perlu dileraikan: <i>mg</i> sin θ sepanjang cerun dan <i>mg</i> cos θ ke dalamnya.</p>
      <p>Peti ${M.INC.m} kg dilepaskan pada satah condong ${M.INC.deg}° dengan μ<sub>k</sub> = ${M.INC.mu}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_y = 0:\quad N = mg\cos\theta = ${n(M.N2, 1)}\text{ N} \\ \sum F_x = ma:\quad mg\sin\theta - \mu_k N = ma \\ a = g(\sin\theta - \mu_k\cos\theta) = ${n(M.A2, 3)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>Jisim itu terbatal: mana-mana peti daripada bahan yang sama menggelongsor dengan cara yang sama. Dengan <i>a</i> malar, selepas ${M.INC.d} m cerun ia bergerak pada ${tex.inline(String.raw`v = \sqrt{2as} = ${n(M.V2, 2)}\text{ m/s}`)}, ${g(M.T2, 2)} s selepas dilepaskan.</p>
      <p>Sama ada ia bermula langsung ialah soalan tentang geseran statik: ia boleh menahan peti sehingga μ<sub>s</sub><i>N</i>, jadi peti kekal di tempatnya selagi μ<sub>s</sub> ≥ tan θ. Pada satah condong ${M.INC.deg}° itu bermakna sebarang μ<sub>s</sub> sebanyak ${g(M.MU_TIP, 3)} atau lebih. Sebaik menggelongsor, geseran kinetik mengambil alih, dan ia biasanya lebih kecil.</p>
`,
    cam: cam('incline', 17.5, { az: -4, dy: 0.3 }), lit: 'iWeight', look: {}, scene: 'incline',
    fig: "Paksi sepanjang dan melintangi cerun",
  },
  {
    kicker: '2.3', title: "Zarah bersambung", sub: "satu gambar rajah jasad bebas bagi setiap satu",
    body: `
      <p class="lede">Jasad yang disambung oleh tali atau pautan masing-masing mendapat gambar rajah jasad bebas sendiri. Tali menarik setiap satu dengan tegangan <i>T</i> yang sama (jika ia ringan dan takalnya tanpa geseran), dan kinematik tali (Bab 1.7) mengikat pecutan kedua-duanya.</p>
      <p>Bongkah A (${M.PAIR.mA} kg) terletak di atas meja dengan μ<sub>k</sub> = ${M.PAIR.mu}; tali melalui takal di tepi memegang bongkah B (${M.PAIR.mB} kg). B jatuh dengan <i>a</i> yang sama seperti A menggelongsor:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{A:}\quad T - \mu_k m_A g &= m_A a \\ \text{B:}\quad m_B g - T &= m_B a \end{aligned}`)}</div>
      <p>Menjumlahkan kedua-dua persamaan menghapuskan <i>T</i>:</p>
      <div class="eq">${tex(String.raw`a = \frac{m_B g - \mu_k m_A g}{m_A + m_B} = \frac{${n(M.PAIR.mB * M.G, 2)} - ${n(M.PAIR.mu * M.PAIR.mA * M.G, 3)}}{${M.PAIR.mA + M.PAIR.mB}} = ${n(M.A3, 3)}\text{ m/s}^2`)}</div>
      <p>dan mana-mana satu memberikan ${tex.inline(String.raw`T = m_B(g - a) = ${n(M.T3, 2)}\text{ N}`)}. Tegangan kurang daripada berat B (${g(M.PAIR.mB * M.G, 2)} N), jika tidak B tidak akan memecut ke bawah; dan lebih daripada geseran pada A (${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N), jika tidak A tidak akan memecut ke hadapan.</p>
      <p>Menganggap kedua-dua bongkah sebagai satu sistem memberikan <i>a</i> yang sama dalam satu baris, kerana tegangan itu dalaman kepadanya; tetapi tegangan itu sendiri memerlukan salah satu gambar rajah yang berasingan.</p>
`,
    cam: cam('pair', 15, { az: 4 }), lit: 'cCord', look: {}, scene: 'pair',
    fig: "Satu tali, dua gambar rajah jasad bebas",
  },
  {
    kicker: '2.4', title: "Daya yang berubah", sub: "seretan dan halaju terminal",
    body: `
      <p class="lede">Apabila daya bergantung pada gerakan, ΣF = <i>ma</i> menjadi persamaan pembezaan. Seretan udara pada laju harian bertambah dengan kuasa dua laju, ${tex.inline(String.raw`F_D = cv^2`)}. Bagi jasad yang jatuh, dengan <i>v</i> ke bawah,</p>
      <div class="eq">${tex(String.raw`m\frac{dv}{dt} = mg - cv^2`)}</div>
      <p>Pecutan mengecil apabila laju bertambah, dan ia mencapai sifar pada <b>halaju terminal</b>, apabila seretan mengimbangi berat:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} v_t &= \sqrt{\frac{mg}{c}} \\ &= \sqrt{\frac{${M.DRAG.m}(${M.G})}{${M.DRAG.c}}} = ${n(M.VT, 1)}\text{ m/s} \end{aligned}`)}</div>
      <p>bagi penerjun payung ${M.DRAG.m} kg yang jatuh dengan perut ke bawah (<i>c</i> = ${M.DRAG.c} kg/m, kira-kira 194 km/h). Memisahkan pemboleh ubah dan mengamirkan dari keadaan rehat memberikan</p>
      <div class="eq">${tex(String.raw`v = v_t \tanh\!\left(\frac{gt}{v_t}\right)`)}</div>
      <p>Laju tidak pernah tepat mencapai <i>v<sub>t</sub></i>, tetapi berada dalam lingkungan 5% selepas ${tex.inline(String.raw`t = (v_t/g)\tanh^{-1}0.95 = ${n(M.T95, 1)}\text{ s}`)}. Tanpa seretan, jatuhan yang sama akan mencapai ${g(M.G * M.T95, 0)} m/s pada ketika itu.</p>
      <p>Kaedah yang sama berguna untuk daya spring −<i>kx</i> (gunakan <i>a</i> = <i>v</i> d<i>v</i>/d<i>x</i>) atau tujah yang berubah mengikut masa: tulis daya sebagai fungsi kepada perkara yang menentukannya, kemudian amirkan.</p>
`,
    cam: cam('drag', 15, { az: -4, dx: -0.4 }), lit: 'dForces', look: {}, scene: 'drag',
    fig: "Seretan bertambah sehingga sama dengan berat",
  },
  {
    kicker: '2.5', title: "Normal dan tangen: lengkung condong", sub: "ΣFₙ = mv²/ρ",
    body: `
      <p class="lede">Sepanjang dan melintangi lintasan, hukum itu berbunyi ${tex.inline(String.raw`\sum F_t = m\dot v`)} dan ${tex.inline(String.raw`\sum F_n = mv^2/\rho`)}. Zarah pada lengkung memerlukan daya bersih ke arah pusat kelengkungan; sesuatu mesti membekalkannya.</p>
      <p>Pada jalan yang condong pada θ = ${M.BANK.deg}° mengelilingi lengkung berjejari ${M.BANK.R} m, daya normal condong ke dalam dan boleh membekalkannya sendiri. Tanpa geseran, persamaan menegak dan ke dalam memberikan</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N\cos\theta = mg,\quad N\sin\theta = \frac{mv^2}{R} \\ \Rightarrow\ v = \sqrt{gR\tan\theta} = ${n(M.V_DESIGN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>Itulah <b>laju reka bentuk</b>, kira-kira ${g(M.V_DESIGN * 3.6, 0)} km/h. Lebih laju, dan geseran mesti menghala menuruni cerun untuk membantu menarik kereta mengelilingi lengkung; lebih perlahan, dan ia menghala menaiki cerun untuk menghalang kereta daripada tergelincir ke dalam. Dengan μ<sub>s</sub> = ${M.BANK.mu}, geseran pada had maksimumnya memberikan julat laju selamat:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_{\max} = \sqrt{gR\,\frac{\sin\theta + \mu_s\cos\theta}{\cos\theta - \mu_s\sin\theta}} = ${n(M.V_MAX, 1)}\text{ m/s} \\ v_{\min} = ${n(M.V_MIN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>Dalam rajah, laju naik daripada 8 hingga 30 m/s dan kembali. Perhatikan anak panah geseran mengecil kepada tiada pada ${g(M.V_DESIGN, 1)} m/s dan bertukar arah. Melebihi ${g(M.V_MAX, 1)} m/s, tiada geseran yang mencukupi, dan kereta tergelincir ke atas dan keluar.</p>
`,
    cam: cam('bank', 14, { az: 3 }), lit: 'kForces', look: {}, scene: 'bank',
    fig: "Lengkung condong, dari belakang",
  },
  {
    kicker: '2.6', title: "Koordinat kutub", sub: "lengan hanya boleh menolak ke sisi",
    body: `
      <p class="lede">Dengan komponen kutub daripada Bab 1.6, hukum itu menjadi</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_r = m(\ddot r - r\dot\theta^2) \\ \sum F_\theta = m(r\ddot\theta + 2\dot r\dot\theta) \end{gathered}`)}</div>
      <p>Kolar ${M.COL.m} kg boleh menggelongsor tanpa geseran pada lengan yang berputar pada ${M.COL.w} rad/s yang tetap dalam satah mengufuk. Lengan boleh menolak kolar ke sisi tetapi tidak sepanjang dirinya, jadi ${tex.inline(String.raw`\sum F_r = 0`)}:</p>
      <div class="eq">${tex(String.raw`\ddot r = r\dot\theta^2 \quad\Rightarrow\quad r = r_0\cosh(\dot\theta t)`)}</div>
      <p>Dilepaskan pada <i>r</i>₀ = ${M.COL.r0} m, kolar tercampak ke luar tanpa apa-apa menolaknya keluar: dari pandangan lengan yang berputar ia kelihatan begitu, tetapi dari tanah ia hanya cuba bergerak lurus. Selepas ${M.COL.t} s ia berada pada ${g(M.R6, 4)} m bergerak keluar pada ${g(M.RD6, 3)} m/s, dan lengan mesti menolaknya ke sisi dengan</p>
      <div class="eq">${tex(String.raw`\begin{aligned} F_\theta &= m(2\dot r\dot\theta) \\ &= ${M.COL.m}(2)(${n(M.RD6, 3)})(${M.COL.w}) = ${n(M.F6, 2)}\text{ N} \end{aligned}`)}</div>
      <p>kesemuanya sebutan Coriolis, kerana θ̈ = 0. Tolakan itu bertambah apabila kolar bergerak laju ke luar, dan ia meninggalkan hujung lengan 1 m selepas ${g(M.T_OFF, 3)} s.</p>
`,
    cam: cam('collar', 16, { az: -4 }), lit: 'rForce', look: {}, scene: 'collar',
    fig: "Kolar pada lengan berputar, dari atas",
  },
  {
    kicker: '2.7', title: "Gerakan daya memusat", sub: "orbit",
    body: `
      <p class="lede">Apabila satu-satunya daya menghala ke pusat tetap, seperti graviti bagi satelit, ${tex.inline(String.raw`F_\theta = 0`)}, dan persamaan θ mengamir kepada ${tex.inline(String.raw`r^2\dot\theta = h`)}, suatu pemalar: garis ke satelit menyapu luas yang sama dalam masa yang sama. Satelit paling laju di titik paling hampir dengan Bumi.</p>
      <p>Bagi orbit membulat berjejari <i>r</i>, graviti ialah keseluruhan daya normal:</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\Rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>${tex.inline(String.raw`GM = 3.986\times10^{14}\text{ m}^3/\text{s}^2`)} bagi Bumi. Pada ketinggian ${M.ORB.h / 1000} km, <i>r</i> = ${M.R7 / 1000} km dan</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = \sqrt{\frac{3.986\times10^{14}}{${n(M.R7 / 1e6, 3)}\times10^{6}}} = ${n(M.V7, 0)}\text{ m/s} \\ T = \frac{2\pi r}{v} = ${n(M.P7 / 60, 1)}\text{ min} \end{gathered}`)}</div>
      <p>lebih kurang orbit Stesen Angkasa Antarabangsa. Graviti di sana masih ${g(M.G7, 2)} m/s², hampir 90% daripada nilainya di tanah; anak kapal terapung kerana mereka dan stesen jatuh bersama.</p>
      <p>Pelancaran yang lebih laju dari ketinggian yang sama memberikan elips dengan Bumi di satu fokus, seperti dalam rajah; pada ${tex.inline(String.raw`\sqrt{2GM/r} = ${n(M.VESC / 1000, 2)}\text{ km/s}`)} lintasan terbuka menjadi parabola dan satelit terlepas.</p>
`,
    cam: cam('orbit', 14, { az: 4 }), lit: 'oGrav', look: {}, scene: 'orbit',
    fig: "Graviti sentiasa menuju ke pusat",
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  fRamp: { text: `Satah condong ${M.INC.deg}° dengan pekali geseran kinetik ${M.INC.mu}.`, facts: () => [["tan θ", g(M.MU_TIP, 3)]] },
  fCrate: { text: `Peti ${M.INC.m} kg menggelongsor menuruni satah condong.`, facts: () => [['a', `${g(M.A2, 3)} m/s²`]] },
  fFBD: { text: "Gambar rajah jasad bebasnya: berat, daya normal satah condong, dan geseran. Dilukis pada peti, pada satu skala.", facts: () => [['W', `${g(W2, 1)} N`], ['N', `${g(M.N2, 1)} N`], ['f', `${g(M.F2, 2)} N`]] },
  fKin: { text: "Gambar rajah kinetik: satu anak panah, ma, menuruni cerun. Ketiga-tiga daya itu berjumlah tepat dengannya.", facts: () => [['ma', `${g(M.INC.m * M.A2, 1)} N`]] },
  pCrate: { text: `Peti ${M.PULL.m} kg pada lantai kasar.`, facts: s => [['moved', `${g(M.pullX(P('pull', s)), 2)} m`]] },
  pPull: { text: "Tarikan tali dan dua komponennya.", facts: () => [["P cos 30°", `${g(M.PX, 2)} N`], ["P sin 30°", `${g(M.PY, 2)} N`]] },
  pNormal: { text: "Berat ke bawah, daya normal ke atas. Bahagian tarikan ke atas bermakna lantai menanggung kurang daripada berat penuh.", facts: () => [['W', `${g(M.W1, 1)} N`], ['N', `${g(M.N1, 1)} N`]] },
  pFric: { text: "Geseran kinetik, μk N, melawan gerakan.", facts: () => [['f', `${g(M.F1, 2)} N`]] },
  pAcc: { text: "Pecutan: daya bersih ke hadapan dibahagi jisim.", facts: () => [['ΣFₓ', `${g(M.PX - M.F1, 2)} N`], ['a', `${g(M.A1, 2)} m/s²`]] },
  iRamp: { text: `Satah condong ${M.INC.deg}°, μk = ${M.INC.mu}.`, facts: () => [] },
  iCrate: { text: `Peti ${M.INC.m} kg, dilepaskan daripada keadaan rehat.`, facts: s => { const t = M.T2 * M.head(P('incline', s)); return [['t', `${g(t, 2)} s`], ['v', `${g(M.A2 * t, 2)} m/s`]]; } },
  iWeight: { text: "Berat dileraikan sepanjang paksi condong: menuruni cerun dan ke dalamnya.", facts: () => [["mg sin θ", `${g(W2 * M.SIN, 2)} N`], ["mg cos θ", `${g(W2 * M.COS, 2)} N`]] },
  iNF: { text: "Daya normal mengimbangi mg cos θ; geseran ialah μk darabnya, menaiki cerun.", facts: () => [['N', `${g(M.N2, 2)} N`], ['f', `${g(M.F2, 2)} N`]] },
  iAcc: { text: "Pecutan, menuruni cerun. Halaju bertambah sepanjangnya pada kadar itu.", facts: () => [['a', `${g(M.A2, 3)} m/s²`], [`v selepas ${M.INC.d} m`, `${g(M.V2, 2)} m/s`]] },
  cPulley: { text: "Takal ringan tanpa geseran: ia mengubah arah tali, bukan tegangannya.", facts: () => [] },
  cA: { text: `Bongkah A, ${M.PAIR.mA} kg: tegangan ke hadapan, geseran ke belakang.`, facts: () => [['f', `${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N`]] },
  cB: { text: `Bongkah B, ${M.PAIR.mB} kg: beratnya ke bawah, tegangan ke atas.`, facts: () => [["m_B g", `${g(M.PAIR.mB * M.G, 2)} N`]] },
  cCord: { text: "Satu tali, satu tegangan, menarik setiap bongkah ke arah takal.", facts: () => [['T', `${g(M.T3, 2)} N`]] },
  cForces: { text: "Daya selain tegangan: berat B, dan geseran meja pada A.", facts: () => [] },
  cAcc: { text: "A dan B berkongsi satu magnitud pecutan, ditetapkan oleh tali.", facts: () => [['a', `${g(M.A3, 3)} m/s²`]] },
  dBody: { text: `Penerjun payung ${M.DRAG.m} kg, perut ke bawah.`, facts: s => { const t = M.dragT(P('drag', s)); return [['t', `${g(t, 1)} s`], ['v', `${g(M.dv(t), 1)} m/s`], ['fallen', `${g(M.ds(t), 0)} m`]]; } },
  dForces: { text: "Berat kekal sama; seretan bertambah sebagai v².", facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['W', `${g(M.DRAG.m * M.G, 1)} N`], ['F_D', `${g(M.DRAG.c * v * v, 1)} N`]]; } },
  dAcc: { text: "Daya bersih dibahagi jisim: g pada mulanya, kemudian semakin berkurang.", facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['a', `${g(M.G - M.DRAG.c * v * v / M.DRAG.m, 2)} m/s²`]]; } },
  dCurve: { text: "Laju meningkat menghampiri v_t dan menjadi mendatar.", facts: () => [['v_t', `${g(M.VT, 1)} m/s`], ["95% selepas", `${g(M.T95, 1)} s`]] },
  kRoad: { text: `Jalan condong pada ${M.BANK.deg}°, melengkung dengan jejari ${M.BANK.R} m.`, facts: () => [["laju reka bentuk", `${g(M.V_DESIGN, 1)} m/s`]] },
  kCar: { text: "Kereta dilihat dari belakang, memandu masuk ke dalam halaman.", facts: s => [['v', `${g(M.bankV(P('bank', s)), 1)} m/s`]] },
  kForces: { text: "Berat, daya normal dan geseran (per kilogram). Geseran ialah sifar pada laju reka bentuk dan bertukar sisi di situ.", facts: s => { const v = M.bankV(P('bank', s)), F = M.bankF(v); return [['N/m', `${g(M.bankN(v), 2)} N/kg`], ['f/m', `${g(Math.abs(F), 2)} N/kg ${F > 1e-3 ? "menuruni cerun" : F < -1e-3 ? "menaiki cerun" : ''}`]]; } },
  kAcc: { text: "v²/R, mengufuk, ke arah pusat lengkung. Bukan sepanjang cerun.", facts: s => { const v = M.bankV(P('bank', s)); return [['aₙ', `${g(v * v / M.BANK.R, 2)} m/s²`]]; } },
  rArm: { text: `Lengan berputar pada ${M.COL.w} rad/s dalam satah mengufuk.`, facts: () => [] },
  rCollar: { text: `Kolar ${M.COL.m} kg, dilepaskan ${M.COL.r0} m dari pivot.`, facts: s => { const t = M.colT(P('collar', s)); return [['t', `${g(t, 3)} s`], ['r', `${g(M.colR(t), 3)} m`], ['ṙ', `${g(M.colRd(t), 3)} m/s`]]; } },
  rForce: { text: "Tolakan lengan pada kolar, F_θ = 2mṙθ̇: ia bertambah apabila kolar bergerak laju ke luar.", facts: s => [['F_θ', `${g(M.colF(M.colT(P('collar', s))), 3)} N`]] },
  rVel: { text: "Halaju kolar: ke luar sepanjang lengan, dan mengelilinginya bersama lengan.", facts: s => { const t = M.colT(P('collar', s)); return [['v_r', `${g(M.colRd(t), 2)} m/s`], ['v_θ', `${g(M.colR(t) * M.COL.w, 2)} m/s`]]; } },
  oEarth: { text: "Bumi. GM = 3.986 × 10¹⁴ m³/s².", facts: () => [['radius', `${M.ORB.Re / 1000} km`]] },
  oPath: { text: "Orbit elips, dan orbit membulat sebagai perbandingan (samar).", facts: () => [["kesipian (dilukis)", g(M.E7, 3)]] },
  oSat: { text: "Satelit. Berhampiran Bumi ia bergerak paling laju, jauh darinya paling perlahan.", facts: () => [["membulat, 400 km", `${g(M.V7, 0)} m/s`], ['period', `${g(M.P7 / 60, 1)} min`]] },
  oGrav: { text: "Graviti, satu-satunya daya: ke arah pusat Bumi, melemah sebagai 1/r².", facts: () => [["g pada 400 km", `${g(M.G7, 2)} m/s²`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particleforces.mjs
