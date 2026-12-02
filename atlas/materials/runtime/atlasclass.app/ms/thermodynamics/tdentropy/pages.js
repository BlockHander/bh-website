// The chapter, page by page (engineering thermodynamics, chapter 6: entropy): text on the left, and for the figure on
// the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const X = M.XFER, B1 = M.B1, A = M.AIR;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Entropi", sub: "sifat yang diperlukan oleh hukum kedua",
    body: `
      <p class="lede">Hukum kedua, seperti yang dinyatakan dalam bab 5, adalah tentang kitar dan peranti. <b>Entropi</b> menjadikannya satu sifat, sesuatu yang dimiliki oleh setiap keadaan, seperti <i>T</i> atau <i>h</i>, dan itu membolehkan hukum kedua digunakan pada sebarang proses, langkah demi langkah.</p>
      <p>Letakkan satu blok pada ${X.TH} K bersama satu blok lagi pada ${X.TL} K dan biarkan ${X.Q} kJ haba berpindah daripada yang panas kepada yang sejuk. Tenaga adalah abadi: satu kehilangan ${X.Q} kJ dan satu lagi memperolehnya. Tetapi lejar entropi tidak seimbang. Entropi blok panas jatuh sebanyak ${X.Q}/${X.TH} = ${f(-M.DS_H, 2)} kJ/K; entropi blok sejuk naik sebanyak ${X.Q}/${X.TL} = ${f(M.DS_L, 2)} kJ/K. Jumlahnya naik sebanyak ${f(M.S_GEN, 2)} kJ/K.</p>
      <p>Jumlah itu sentiasa naik, atau paling baik kekal sama. Itulah hukum kedua dalam bentuknya yang paling am, dan bab ini membinanya: takrif entropi, cara mencari perubahan entropi, rajah T–s, dan maksud “isentropik” bagi turbin dan pemampat sebenar.</p>`,
    cam: { target: [ST.transfer - 0.6, 0, 0], az: 0, el: 8, dist: 41 }, lit: 'sbars', look: {}, scene: 'transfer',
    fig: "Haba daripada panas kepada sejuk",
  },
  {
    kicker: '6.1', title: "Ketaksamaan Clausius dan entropi", sub: "dS = δQ/T, di sepanjang laluan boleh balik",
    body: `
      <p class="lede">Ambil sebarang kitar dan jumlahkan haba yang diterimanya, setiap bahagian dibahagi dengan suhu mutlak sempadan tempat ia merentas. Clausius menunjukkan bahawa hasilnya tidak pernah positif:</p>
      <div class="eq">${tex(String.raw`\oint \frac{\delta Q}{T} \le 0`)}</div>
      <p>dengan kesamaan hanya bagi kitar yang boleh balik secara dalaman. Kuantiti yang kamiran kitarannya sifar ialah satu sifat, jadi bagi proses boleh balik, δ<i>Q</i>/<i>T</i> ialah perubahan sifat itu. Clausius menamakannya <b>entropi</b>, <i>S</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}dS &= \left(\frac{\delta Q}{T}\right)_\text{int rev} \\ \Delta S &= \int_1^2 \left(\frac{\delta Q}{T}\right)_\text{int rev}\end{aligned}`)}</div>
      <p>Unitnya ialah kJ/K; entropi tentu <i>s</i> dalam kJ/(kg·K). Hanya perubahan entropi yang penting dalam kejuruteraan; <b>hukum ketiga</b> menetapkan titik sifar mutlak (hablur tulen pada 0 K mempunyai entropi sifar). Oleh sebab <i>S</i> ialah satu sifat, Δ<i>S</i> antara dua keadaan adalah sama bagi setiap proses, boleh balik atau tidak; kamiran di atas hanyalah satu cara untuk mengiranya di sepanjang laluan boleh balik.</p>
      <p>Kes yang paling mudah ialah haba ditambah pada satu suhu, iaitu <b>pemindahan haba isoterma</b>: Δ<i>S</i> = <i>Q</i>/<i>T</i>.</p>
      <p><b>Contoh.</b> Didihkan ${M.BOIL.m} kg air pada 1 atm. Ia memerlukan <i>h</i><sub>fg</sub> = ${B1.hfg} kJ/kg, semuanya pada ${B1.T} °C = ${f(M.BOIL_TK, 2)} K, jadi</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta s &= \frac{h_{fg}}{T} = \frac{${B1.hfg}}{${f(M.BOIL_TK, 2)}} \\ &= ${f(M.BOIL_DS, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>yang ialah <i>s</i><sub>fg</sub> = ${B1.sfg} dalam jadual stim. Pada rajah T–s, laluannya melintang lurus merentasi kubah, dan luas di bawahnya ialah haba.</p>`,
    cam: { target: [ST.boil - 2.2, -0.3, 0], az: 0, el: 6, dist: 37 }, lit: 'boilArea', look: {}, scene: 'boil',
    fig: "Mendidih pada satu suhu",
  },
  {
    kicker: '6.2', title: "Penjanaan entropi dan pertambahan entropi", sub: "S_gen ≥ 0",
    body: `
      <p class="lede">Bagi proses yang tidak boleh balik, ketaksamaan Clausius memberikan Δ<i>S</i> ≥ ∫δ<i>Q</i>/<i>T</i>. Perbezaannya ialah <b>entropi yang dijana</b> oleh ketakbolehbalikan, <i>S</i><sub>gen</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta S_\text{sys} &= \int_1^2 \frac{\delta Q}{T} + S_\text{gen} \\ S_\text{gen} &\ge 0\end{aligned}`)}</div>
      <p>Entropi boleh dibawa masuk atau keluar bersama haba (dan, bagi sistem terbuka, bersama jisim), tetapi ia hanya boleh <i>dicipta</i>, tidak pernah dimusnahkan. Bagi sistem terpencil, atau sistem tambah persekitarannya, tiada apa-apa yang merentas, jadi</p>
      <div class="eq">${tex(String.raw`\Delta S_\text{total} = S_\text{gen} \ge 0`)}</div>
      <p>Inilah <b>prinsip pertambahan entropi</b>: sesuatu proses boleh berlaku hanya jika <i>S</i><sub>gen</sub> > 0; ia boleh balik jika <i>S</i><sub>gen</sub> = 0; dan mustahil jika <i>S</i><sub>gen</sub> &lt; 0.</p>
      <p><b>Contoh.</b> Dua blok itu: ${X.Q} kJ daripada ${X.TH} K kepada ${X.TL} K.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}S_\text{gen} &= -\frac{${X.Q}}{${X.TH}} + \frac{${X.Q}}{${X.TL}} \\ &= ${f(M.DS_H, 3)} + ${f(M.DS_L, 3)} \\ &= ${f(M.S_GEN, 3)}\ \text{kJ/K}\end{aligned}`)}</div>
      <p>Positif, jadi haba mengalir ke arah ini. Jalankan secara songsang, ${X.Q} kJ daripada sejuk kepada panas, dan <i>S</i><sub>gen</sub> = −${f(M.S_GEN, 3)} kJ/K: dilarang, iaitu pernyataan Clausius sekali lagi. Semakin hampir kedua-dua suhu, semakin sedikit entropi yang dijana; tanpa sebarang perbezaan suhu, pemindahan itu akan boleh balik, dan teramat perlahan.</p>`,
    cam: { target: [ST.transfer - 0.6, 0, 0], az: 0, el: 8, dist: 41 }, lit: 'sgen', look: {}, scene: 'transfer',
    fig: "Entropi yang dijana",
  },
  {
    kicker: '6.3', title: "Rajah T–s", sub: "luas ialah haba",
    body: `
      <p class="lede">Bagi proses yang boleh balik secara dalaman, δ<i>Q</i> = <i>T</i> d<i>S</i>, jadi</p>
      <div class="eq">${tex(String.raw`Q_\text{int rev} = \int_1^2 T\, dS`)}</div>
      <p>yang ialah <b>luas di bawah proses pada rajah T–s</b>, dengan <i>T</i> dalam kelvin yang diukur dari sifar. Rajah P–v menunjukkan kerja sebagai luas; rajah T–s menunjukkan haba.</p>
      <p>Dua proses amat mudah padanya:</p>
      <ul><li>proses <b>isoterma</b> ialah garis mengufuk, dan habanya ialah <i>T</i>Δ<i>s</i>;</li><li>proses adiabatik boleh balik tidak membawa haba dan tidak menjana entropi, jadi <i>s</i> kekal tetap: ia <b>isentropik</b>, satu garis menegak.</li></ul>
      <p>Jadi kitar Carnot, dua isoterma dan dua adiabat boleh balik, ialah sebuah segi empat tepat. Luas di bawah sisi atas ialah <i>q</i><sub>H</sub>, luas di bawah sisi bawah ialah <i>q</i><sub>L</sub>, dan segi empat tepat itu sendiri ialah kerja bersih.</p>
      <p><b>Contoh.</b> Kitar Carnot bab 5, udara antara ${M.CT.TH} K dan ${M.CT.TL} K dengan isi padu berganda pada setiap isoterma: Δ<i>s</i> = <i>R</i> ln 2 = (${A.R}) ln 2 = ${f(M.CT_DS, 4)} kJ/(kg·K).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_H &= T_H\,\Delta s = (${M.CT.TH})(${f(M.CT_DS, 4)}) \\ &= ${f(M.CT_QH, 2)}\ \text{kJ/kg} \\ q_L &= T_L\,\Delta s = ${f(M.CT_QL, 2)}\ \text{kJ/kg} \\ w_\text{net} &= (T_H - T_L)\,\Delta s \\ &= ${f(M.CT_W, 2)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>dan η = (<i>T</i><sub>H</sub> − <i>T</i><sub>L</sub>)/<i>T</i><sub>H</sub> = ${f(100 * M.CT_ETA, 1)}%: kecekapan Carnot, dibaca terus daripada gambar rajah.</p>`,
    cam: { target: [ST.ts - 0.2, -0.4, 0], az: 0, el: 4, dist: 24 }, lit: 'wArea', look: {}, scene: 'ts',
    fig: "Kitar Carnot pada T–s",
  },
  {
    kicker: '6.4', title: "Perubahan entropi bagi gas, cecair dan pepejal", sub: "daripada hubungan T ds",
    body: `
      <p class="lede">Masukkan δ<i>Q</i> = <i>T</i> d<i>S</i> dan δ<i>W</i> = <i>P</i> d<i>V</i> ke dalam hukum pertama bagi proses boleh balik, bagi seunit jisim, dan anda mendapat <b>persamaan Gibbs</b>, iaitu hubungan <i>T</i> d<i>s</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T\,ds &= du + P\,dv \\ T\,ds &= dh - v\,dP\end{aligned}`)}</div>
      <p>Hubungan ini hanya mengaitkan sifat, jadi ia sah bagi setiap proses. Bagi <b>gas unggul</b>, masukkan d<i>h</i> = <i>c</i><sub>p</sub> d<i>T</i> dan <i>v</i> = <i>RT</i>/<i>P</i> dan amirkan dengan haba tentu yang malar:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}s_2 - s_1 &= c_p \ln\frac{T_2}{T_1} - R \ln\frac{P_2}{P_1} \\ &= c_v \ln\frac{T_2}{T_1} + R \ln\frac{v_2}{v_1}\end{aligned}`)}</div>
      <p><b>Contoh.</b> Udara berubah daripada ${M.GS.T1} K, ${M.GS.P1} kPa kepada ${M.GS.T2} K, ${M.GS.P2} kPa.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta s &= (${A.cp})\ln\frac{${M.GS.T2}}{${M.GS.T1}} \\ &\quad - (${A.R})\ln\frac{${M.GS.P2}}{${M.GS.P1}} \\ &= ${f(M.GS_A, 4)} - ${f(M.GS_A - M.GS_DS, 4)} \\ &= ${f(M.GS_DS, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>Rajah mengambil satu laluan, memanaskan pada tekanan malar kemudian memampatkan pada suhu malar, tetapi sebarang laluan antara keadaan yang sama memberikan jawapan yang sama.</p>
      <p><b>Cecair atau pepejal</b> hampir tidak boleh dimampatkan, jadi d<i>v</i> ≈ 0 dan d<i>u</i> = <i>c</i> d<i>T</i>: Δ<i>s</i> = <i>c</i> ln(<i>T</i><sub>2</sub>/<i>T</i><sub>1</sub>). Memanaskan air daripada ${M.LIQ.T1} °C kepada ${M.LIQ.T2} °C: Δ<i>s</i> = (${M.LIQ.c}) ln(${f(M.LIQ.T2 + M.K0, 2)}/${f(M.LIQ.T1 + M.K0, 2)}) = ${f(M.LIQ_DS, 4)} kJ/(kg·K). Sentiasa dalam kelvin.</p>
      <p>Bagi stim dan bahan penyejuk, baca <i>s</i> daripada jadual, sebagai <i>s</i> = <i>s</i><sub>f</sub> + <i>x s</i><sub>fg</sub> di dalam kubah.</p>`,
    cam: { target: [ST.gas - 2.5, -0.4, 0], az: 0, el: 5, dist: 37 }, lit: 'gpath', look: {}, scene: 'gas',
    fig: "Keadaan sama, Δs sama",
  },
  {
    kicker: '6.5', title: "Proses isentropik", sub: "boleh balik dan adiabatik",
    body: `
      <p class="lede">Proses tanpa pemindahan haba dan tanpa ketakbolehbalikan mengekalkan entropi tetap: <i>s</i><sub>2</sub> = <i>s</i><sub>1</sub>. Turbin, pemampat dan nozel yang bertebat baik menghampirinya, jadi <b>proses isentropik</b> ialah piawai unggul yang menjadi ukuran bagi peranti ini.</p>
      <p>Bagi gas unggul dengan haba tentu malar, tetapkan Δ<i>s</i> = 0 dalam hubungan 6.4:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{T_2}{T_1} &= \left(\frac{P_2}{P_1}\right)^{(k-1)/k} = \left(\frac{v_1}{v_2}\right)^{k-1} \\ Pv^k &= \text{const}\end{aligned}`)}</div>
      <p><i>Pv</i><sup><i>k</i></sup> = malar yang sama seperti proses politropik dalam bab 3 dengan <i>n</i> = <i>k</i>.</p>
      <p><b>Contoh.</b> Udara memasuki pemampat pada ${M.IS.P1} kPa dan ${M.IS.T1} K dan keluar pada ${M.IS.P2} kPa. Jika mampatan itu isentropik,</p>
      <div class="eq">${tex(String.raw`T_2 = (${M.IS.T1})\left(\frac{${M.IS.P2}}{${M.IS.P1}}\right)^{0.4/1.4} = ${f(M.IS_T2, 1)}\ \text{K}`)}</div>
      <p>Pemampatan menaikkan suhu sebanyak ${f(M.IS_T2 - M.IS.T1, 0)} K tanpa sebarang haba masuk: kerja yang dilakukan ke atas gas muncul sebagai tenaga dalaman. Sebagai pemampat aliran mantap (perubahan tenaga kinetik dan tenaga keupayaan diabaikan), kerjanya ialah</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_s &= h_2 - h_1 = c_p (T_2 - T_1) \\ &= (${A.cp})(${f(M.IS_W / A.cp, 1)}) = ${f(M.IS_W, 1)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>Mampatan isoterma, yang disejukkan semasa berlangsung, memerlukan kerja yang lebih sedikit: dikekalkan pada ${M.IS.T1} K, gas kekal lebih tumpat dan memerlukan kerja yang kurang untuk ditolak. Itulah sebabnya pemampat besar menggunakan penyejuk antara.</p>`,
    cam: { target: [ST.isen - 2.1, -0.4, 0], az: 0, el: 5, dist: 37 }, lit: 'isentrope', look: {}, scene: 'isen',
    fig: "Mampatan isentropik",
  },
  {
    kicker: '6.6', title: "Kecekapan isentropik", sub: "sejauh mana peranti sebenar menghampiri unggul",
    body: `
      <p class="lede">Pemampat atau turbin sebenar adalah adiabatik tetapi tidak boleh balik: geseran dan percampuran menjana entropi, jadi keadaan keluar terletak di sebelah kanan keadaan unggul pada rajah T–s. <b>Kecekapan isentropiknya</b> membandingkannya dengan peranti isentropik antara keadaan masuk dan tekanan keluar yang sama:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\eta_C &= \frac{w_s}{w_a} = \frac{h_{2s} - h_1}{h_{2a} - h_1} \\ \eta_T &= \frac{w_a}{w_s} = \frac{h_1 - h_{2a}}{h_1 - h_{2s}} \\ \eta_N &= \frac{V_{2a}^2}{V_{2s}^2}\end{aligned}`)}</div>
      <p>Pemampat memerlukan kerja yang <i>lebih</i> daripada yang unggul; turbin menghasilkan yang <i>lebih sedikit</i>; nozel memberikan tenaga kinetik keluar yang lebih rendah. Setiap nisbah ditulis supaya kurang daripada 1.</p>
      <p><b>Contoh.</b> Pemampat dalam 6.5 mempunyai η<sub>C</sub> = ${M.EFF.eta}. Maka</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_a &= \frac{w_s}{\eta_C} = \frac{${f(M.IS_W, 1)}}{${M.EFF.eta}} = ${f(M.EFF_WA, 1)}\ \text{kJ/kg} \\ T_{2a} &= ${M.IS.T1} + \frac{${f(M.EFF_WA, 1)}}{${A.cp}} = ${f(M.EFF_T2, 1)}\ \text{K}\end{aligned}`)}</div>
      <p>Tambahan ${f(M.EFF_WA - M.IS_W, 1)} kJ/kg itu akhirnya memanaskan udara: udara keluar ${f(M.EFF_T2 - M.IS_T2, 1)} K lebih panas daripada yang unggul. Entropinya naik sebanyak</p>
      <div class="eq">${tex(String.raw`\begin{aligned}s_{2a} - s_1 &= (${A.cp})\ln\frac{${f(M.EFF_T2, 1)}}{${M.IS.T1}} \\ &\quad - (${A.R})\ln\frac{${M.IS.P2}}{${M.IS.P1}} \\ &= ${f(M.EFF_S2, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>yang, tanpa pemindahan haba, semuanya ialah entropi yang dijana. Laluan sebenar dilukis dengan garis putus-putus: ia bukan urutan keadaan keseimbangan, jadi hanya hujung-hujungnya yang diketahui.</p>`,
    cam: { target: [ST.eff + 2.1, -0.6, 0], az: 0, el: 4, dist: 35 }, lit: 'actual', look: {}, scene: 'eff',
    fig: "Pemampat unggul dan sebenar",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  hotb: { text: `Sebuah blok yang cukup besar sehingga kehilangan ${X.Q} kJ meninggalkan suhunya pada ${X.TH} K. Haba yang keluar pada ${X.TH} K membawa entropi Q/T bersamanya.`, facts: () => [['ΔS', `${f(M.DS_H, 3)} kJ/K`]] },
  coldb: { text: `Sebuah blok pada ${X.TL} K. Haba yang sama yang tiba pada suhu yang lebih rendah membawa lebih banyak entropi.`, facts: () => [['ΔS', `+${f(M.DS_L, 3)} kJ/K`]] },
  wall: { text: "Palang di antara kedua-duanya membawa haba merentasi perbezaan suhu 500 K. Perbezaan itulah ketakbolehbalikan: entropi dijana dalam palang itu.", facts: () => [['ΔT', `${X.TH - X.TL} K`]] },
  heat: { text: "Haba yang telah dipindahkan setakat ini.", facts: s => [['Q', `${(X.Q * M.xferF(s.c)).toFixed(0)} kJ`]] },
  sbars: { text: "Perubahan entropi setiap blok, Q/T. Blok sejuk memperoleh lebih banyak daripada yang hilang oleh blok panas.", facts: s => [["ΔS panas", `${f(M.DS_H * M.xferF(s.c), 3)} kJ/K`], ["ΔS sejuk", `${f(M.DS_L * M.xferF(s.c), 3)} kJ/K`]] },
  sgen: { text: "Entropi yang dijana: jumlah perubahan kedua-dua blok bersama, sebuah sistem terpencil. Positif, seperti yang dikehendaki oleh hukum kedua.", facts: s => [['S_gen', `${f(M.S_GEN * M.xferF(s.c), 3)} kJ/K`]] },
  beaker: { text: "Sebuah periuk terbuka pada tekanan atmosfera. Semasa air mendidih, suhunya kekal pada suhu tepu.", facts: () => [['P', "101.325 kPa"], ['T', `${B1.T} °C`]] },
  water: { text: "1 kg air bertukar daripada cecair kepada wap pada suhu dan tekanan malar.", facts: s => [["kualiti x", M.boilX(s.c).toFixed(2)], ['s', `${f(B1.sf + M.boilX(s.c) * B1.sfg, 4)} kJ/(kg·K)`]] },
  flame: { text: "Haba yang ditambah, semuanya pada satu suhu: Δs = q/T.", facts: s => [["q setakat ini", `${(B1.hfg * M.boilX(s.c)).toFixed(0)} kJ/kg`]] },
  dome: { text: "Kubah ketepuan air pada rajah T–s. Di sebelah kirinya ialah cecair termampat, di sebelah kanannya wap panas lampau, di dalamnya campuran.", facts: () => [["titik genting", "647.1 K, s = 4.407"]] },
  boilLine: { text: "Mendidih pada 1 atm: garis mengufuk merentasi kubah, daripada cecair tepu kepada wap tepu.", facts: () => [['s_f', `${B1.sf}`], ['s_g', `${B1.sg}`], ['s_fg', `${B1.sfg} kJ/(kg·K)`]] },
  boilArea: { text: "Luas di bawah laluan, T darab Δs, ialah haba yang ditambah dalam proses boleh balik.", facts: s => [['q', `${(B1.hfg * M.boilX(s.c)).toFixed(0)} daripada ${B1.hfg} kJ/kg`]] },
  boilNow: { text: "Keadaan sekarang, pada garis di 99.97 °C.", facts: s => [['x', M.boilX(s.c).toFixed(2)]] },
  qlArea: { text: "Luas di bawah sisi bawah: haba yang dibuang kepada reservoir sejuk.", facts: () => [['q_L', `${f(M.CT_QL, 2)} kJ/kg`]] },
  wArea: { text: "Luas di dalam segi empat tepat: haba masuk tolak haba keluar, kerja bersih kitar itu.", facts: () => [['w_net', `${f(M.CT_W, 2)} kJ/kg`], ['η', `${f(100 * M.CT_ETA, 1)}%`]] },
  rect: { text: "Kitar Carnot pada T–s: isoterma mengufuk, isentrop menegak. Haba merentas hanya pada sisi mengufuk.", facts: () => [['q_H', `${f(M.CT_QH, 2)} kJ/kg`], ["Δs", `${f(M.CT_DS, 4)} kJ/(kg·K)`]] },
  ctNow: { text: "Keadaan sekarang, mengikut arah jam: kitar kuasa.", facts: s => { const [ss, T] = M.ctAt(s.c); return [['T', `${T.toFixed(0)} K`], ["s − s₁", f(ss, 4)]]; } },
  agas: { text: "Satu kilogram udara, dianggap sebagai gas unggul dengan haba tentu malar.", facts: s => { const st = M.gsAt(s.c); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`], ["s − s₁", f(st.s, 4)]]; } },
  apiston: { text: "Mula-mula gas dipanaskan pada tekanan malar, kemudian dimampatkan sambil dikekalkan pada suhu malar.", facts: s => [['leg', M.frac(s.c / M.GS.run) < 0.47 ? "pemanasan pada 100 kPa" : "pemampatan pada 500 K"]] },
  isobars: { text: "Garis tekanan malar pada T–s. Pada suhu yang sama, tekanan yang lebih tinggi mempunyai entropi yang lebih rendah.", facts: () => [["beza pada T tetap", `R ln 3 = ${f(A.R * Math.log(3), 4)}`]] },
  gpath: { text: "Pemanasan menambah entropi; pemampatan pada suhu malar (dengan penyejukan) mengurangkan sebahagiannya. Perubahan bersih adalah sama melalui sebarang laluan.", facts: () => [['heating', `+${f(M.GS_A, 4)}`], ['compressing', f(M.GS_DS - M.GS_A, 4)], ["Δs", `${f(M.GS_DS, 4)} kJ/(kg·K)`]] },
  gnow: { text: "Keadaan sekarang pada rajah T–s.", facts: s => { const st = M.gsAt(s.c); return [["s − s₁", `${f(st.s, 4)} kJ/(kg·K)`]]; } },
  igas: { text: "Udara dimampatkan tanpa pemindahan haba dan tanpa geseran: entropinya kekal tetap manakala suhunya naik.", facts: s => { const P = M.isP(s.c); return [['P', `${P.toFixed(0)} kPa`], ['T', `${M.isT(P).toFixed(1)} K`], ['v', `${f(M.isV(P), 3)} m³/kg`]]; } },
  ipiston: { text: "Omboh tanpa geseran, digerakkan perlahan-lahan.", facts: () => [['Pv^k', 'constant']] },
  insul: { text: "Penebat: tiada haba merentas, jadi prosesnya adiabatik.", facts: () => [['Q', '0']] },
  isentrope: { text: "Suhu melawan tekanan bagi mampatan isentropik udara: T naik sebagai P^0.286.", facts: () => [["T₂ pada 800 kPa", `${f(M.IS_T2, 1)} K`]] },
  isotherm: { text: "Kenaikan tekanan yang sama pada suhu malar, yang memerlukan penyejukan semasa berlangsung.", facts: () => [['T', "300 K"]] },
  inow: { text: "Keadaan sekarang.", facts: s => { const P = M.isP(s.c); return [['P', `${P.toFixed(0)} kPa`], ['T', `${M.isT(P).toFixed(1)} K`]]; } },
  eIsobars: { text: "Tekanan masuk dan keluar. Kedua-dua pemampat bermula pada keadaan 1 dan berakhir pada isobar 800 kPa.", facts: () => [['P₂/P₁', '8']] },
  ideal: { text: "Pemampat isentropik: lurus ke atas pada rajah T–s.", facts: () => [['T₂s', `${f(M.IS_T2, 1)} K`], ['w_s', `${f(M.IS_W, 1)} kJ/kg`]] },
  actual: { text: "Pemampat sebenar, dengan η_C = 0.85: ia berakhir lebih panas dan dengan lebih banyak entropi. Berputus-putus, kerana keadaan di antara hujung-hujungnya bukan keadaan keseimbangan.", facts: () => [['T₂a', `${f(M.EFF_T2, 1)} K`], ["s₂a − s₁", `${f(M.EFF_S2, 4)} kJ/(kg·K)`]] },
  wbars: { text: "Kerja bagi setiap kilogram: unggul dan sebenar. Nisbah keduanya ialah kecekapan isentropik.", facts: () => [['w_s', `${f(M.IS_W, 1)} kJ/kg`], ['w_a', `${f(M.EFF_WA, 1)} kJ/kg`], ['η_C', `${M.EFF.eta}`]] },
};
