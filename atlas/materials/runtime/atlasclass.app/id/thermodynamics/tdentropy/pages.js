// The chapter, page by page (engineering thermodynamics, chapter 6: entropy): text on the left, and for the figure on
// the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const X = M.XFER, B1 = M.B1, A = M.AIR;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Entropi", sub: "sifat yang dibutuhkan hukum kedua",
    body: `
      <p class="lede">Hukum kedua, seperti yang dinyatakan pada bab 5, membicarakan siklus dan peralatan. <b>Entropi</b> mengubahnya menjadi sebuah sifat, sesuatu yang dimiliki setiap keadaan, seperti <i>T</i> atau <i>h</i>, dan itu memungkinkan hukum kedua diterapkan pada proses apa pun, langkah demi langkah.</p>
      <p>Letakkan sebuah balok pada ${X.TH} K berhadapan dengan balok pada ${X.TL} K dan biarkan ${X.Q} kJ kalor berpindah dari yang panas ke yang dingin. Energi kekal: yang satu kehilangan ${X.Q} kJ dan yang lain memperolehnya. Tetapi pembukuan entropinya tidak seimbang. Entropi balok panas turun sebesar ${X.Q}/${X.TH} = ${f(-M.DS_H, 2)} kJ/K; entropi balok dingin naik sebesar ${X.Q}/${X.TL} = ${f(M.DS_L, 2)} kJ/K. Totalnya naik sebesar ${f(M.S_GEN, 2)} kJ/K.</p>
      <p>Totalnya selalu naik, atau paling tidak tetap sama. Itulah hukum kedua dalam bentuknya yang paling umum, dan bab ini membangunnya: definisi entropi, cara menemukan perubahan entropi, diagram T–s, dan apa arti “isentropik” bagi turbin dan kompresor nyata.</p>`,
    cam: { target: [ST.transfer - 0.6, 0, 0], az: 0, el: 8, dist: 41 }, lit: 'sbars', look: {}, scene: 'transfer',
    fig: "Kalor dari panas ke dingin",
  },
  {
    kicker: '6.1', title: "Ketaksamaan Clausius dan entropi", sub: "dS = δQ/T, sepanjang lintasan reversibel",
    body: `
      <p class="lede">Ambil sebarang siklus dan jumlahkan kalor yang diterimanya, tiap bagiannya dibagi suhu mutlak batas tempat kalor itu melintas. Clausius menunjukkan bahwa hasilnya tidak pernah positif:</p>
      <div class="eq">${tex(String.raw`\oint \frac{\delta Q}{T} \le 0`)}</div>
      <p>dengan kesamaan hanya untuk siklus yang secara internal reversibel. Besaran yang integral siklusnya nol adalah sebuah sifat, sehingga untuk proses reversibel δ<i>Q</i>/<i>T</i> adalah perubahan sifat itu. Clausius menamainya <b>entropi</b>, <i>S</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}dS &= \left(\frac{\delta Q}{T}\right)_\text{int rev} \\ \Delta S &= \int_1^2 \left(\frac{\delta Q}{T}\right)_\text{int rev}\end{aligned}`)}</div>
      <p>Satuannya kJ/K; entropi spesifik <i>s</i> dalam kJ/(kg·K). Dalam teknik hanya perubahan entropi yang penting; <b>hukum ketiga</b> menetapkan titik nol mutlaknya (kristal murni pada 0 K berentropi nol). Karena <i>S</i> adalah sebuah sifat, Δ<i>S</i> antara dua keadaan sama untuk setiap proses, reversibel atau bukan; integral di atas hanyalah cara menghitungnya sepanjang lintasan reversibel.</p>
      <p>Kasus yang paling mudah adalah kalor yang ditambahkan pada satu suhu, yaitu <b>perpindahan kalor isotermal</b>: Δ<i>S</i> = <i>Q</i>/<i>T</i>.</p>
      <p><b>Contoh.</b> Didihkan ${M.BOIL.m} kg air pada 1 atm. Diperlukan <i>h</i><sub>fg</sub> = ${B1.hfg} kJ/kg, semuanya pada ${B1.T} °C = ${f(M.BOIL_TK, 2)} K, sehingga</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta s &= \frac{h_{fg}}{T} = \frac{${B1.hfg}}{${f(M.BOIL_TK, 2)}} \\ &= ${f(M.BOIL_DS, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>yang sama dengan <i>s</i><sub>fg</sub> = ${B1.sfg} pada tabel uap. Pada diagram T–s, lintasannya membentang lurus melintasi kubah, dan luas di bawahnya adalah kalor.</p>`,
    cam: { target: [ST.boil - 2.2, -0.3, 0], az: 0, el: 6, dist: 37 }, lit: 'boilArea', look: {}, scene: 'boil',
    fig: "Mendidih pada satu suhu",
  },
  {
    kicker: '6.2', title: "Pembangkitan entropi dan pertambahan entropi", sub: "S_gen ≥ 0",
    body: `
      <p class="lede">Untuk proses yang tidak reversibel, ketaksamaan Clausius memberikan Δ<i>S</i> ≥ ∫δ<i>Q</i>/<i>T</i>. Selisihnya adalah <b>entropi yang dibangkitkan</b> oleh ketakreversibelan, <i>S</i><sub>gen</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta S_\text{sys} &= \int_1^2 \frac{\delta Q}{T} + S_\text{gen} \\ S_\text{gen} &\ge 0\end{aligned}`)}</div>
      <p>Entropi dapat dibawa masuk atau keluar bersama kalor (dan, untuk sistem terbuka, bersama massa), tetapi entropi hanya dapat <i>diciptakan</i>, tidak pernah dimusnahkan. Untuk sistem terisolasi, atau sistem beserta lingkungannya, tidak ada yang melintas, sehingga</p>
      <div class="eq">${tex(String.raw`\Delta S_\text{total} = S_\text{gen} \ge 0`)}</div>
      <p>Inilah <b>prinsip pertambahan entropi</b>: suatu proses hanya dapat terjadi jika <i>S</i><sub>gen</sub> > 0; proses itu reversibel jika <i>S</i><sub>gen</sub> = 0; dan mustahil jika <i>S</i><sub>gen</sub> &lt; 0.</p>
      <p><b>Contoh.</b> Dua balok tadi: ${X.Q} kJ dari ${X.TH} K ke ${X.TL} K.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}S_\text{gen} &= -\frac{${X.Q}}{${X.TH}} + \frac{${X.Q}}{${X.TL}} \\ &= ${f(M.DS_H, 3)} + ${f(M.DS_L, 3)} \\ &= ${f(M.S_GEN, 3)}\ \text{kJ/K}\end{aligned}`)}</div>
      <p>Positif, sehingga kalor mengalir ke arah ini. Jalankan sebaliknya, ${X.Q} kJ dari dingin ke panas, dan <i>S</i><sub>gen</sub> = −${f(M.S_GEN, 3)} kJ/K: terlarang, yang lagi-lagi adalah pernyataan Clausius. Makin dekat kedua suhu, makin sedikit entropi yang dibangkitkan; tanpa perbedaan suhu sama sekali, perpindahan itu akan reversibel, dan sangat lambat tanpa batas.</p>`,
    cam: { target: [ST.transfer - 0.6, 0, 0], az: 0, el: 8, dist: 41 }, lit: 'sgen', look: {}, scene: 'transfer',
    fig: "Entropi yang dibangkitkan",
  },
  {
    kicker: '6.3', title: "Diagram T–s", sub: "luas adalah kalor",
    body: `
      <p class="lede">Untuk proses yang secara internal reversibel δ<i>Q</i> = <i>T</i> d<i>S</i>, sehingga</p>
      <div class="eq">${tex(String.raw`Q_\text{int rev} = \int_1^2 T\, dS`)}</div>
      <p>yaitu <b>luas di bawah proses pada diagram T–s</b>, dengan <i>T</i> dalam kelvin yang diukur dari nol. Diagram P–v menunjukkan kerja sebagai luas; diagram T–s menunjukkan kalor.</p>
      <p>Dua proses tampak sangat sederhana di dalamnya:</p>
      <ul><li>proses <b>isotermal</b> adalah garis mendatar, dan kalornya <i>T</i>Δ<i>s</i>;</li><li>proses adiabatik reversibel tidak membawa kalor dan tidak membangkitkan entropi, sehingga <i>s</i> tetap: proses itu <b>isentropik</b>, sebuah garis tegak.</li></ul>
      <p>Jadi siklus Carnot, dua isoterm dan dua adiabat reversibel, berbentuk persegi panjang. Luas di bawah sisi atas adalah <i>q</i><sub>H</sub>, luas di bawah sisi bawah adalah <i>q</i><sub>L</sub>, dan persegi panjang itu sendiri adalah kerja neto.</p>
      <p><b>Contoh.</b> Siklus Carnot pada bab 5, udara di antara ${M.CT.TH} K dan ${M.CT.TL} K dengan volume menjadi dua kali lipat pada tiap isoterm: Δ<i>s</i> = <i>R</i> ln 2 = (${A.R}) ln 2 = ${f(M.CT_DS, 4)} kJ/(kg·K).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_H &= T_H\,\Delta s = (${M.CT.TH})(${f(M.CT_DS, 4)}) \\ &= ${f(M.CT_QH, 2)}\ \text{kJ/kg} \\ q_L &= T_L\,\Delta s = ${f(M.CT_QL, 2)}\ \text{kJ/kg} \\ w_\text{net} &= (T_H - T_L)\,\Delta s \\ &= ${f(M.CT_W, 2)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>dan η = (<i>T</i><sub>H</sub> − <i>T</i><sub>L</sub>)/<i>T</i><sub>H</sub> = ${f(100 * M.CT_ETA, 1)}%: efisiensi Carnot, terbaca langsung dari gambar.</p>`,
    cam: { target: [ST.ts - 0.2, -0.4, 0], az: 0, el: 4, dist: 24 }, lit: 'wArea', look: {}, scene: 'ts',
    fig: "Siklus Carnot pada T–s",
  },
  {
    kicker: '6.4', title: "Perubahan entropi gas, zat cair, dan zat padat", sub: "dari hubungan T ds",
    body: `
      <p class="lede">Masukkan δ<i>Q</i> = <i>T</i> d<i>S</i> dan δ<i>W</i> = <i>P</i> d<i>V</i> ke dalam hukum pertama untuk proses reversibel, per satuan massa, dan Anda mendapatkan <b>persamaan Gibbs</b>, hubungan <i>T</i> d<i>s</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T\,ds &= du + P\,dv \\ T\,ds &= dh - v\,dP\end{aligned}`)}</div>
      <p>Persamaan ini hanya menghubungkan sifat-sifat, sehingga berlaku untuk setiap proses. Untuk <b>gas ideal</b>, masukkan d<i>h</i> = <i>c</i><sub>p</sub> d<i>T</i> dan <i>v</i> = <i>RT</i>/<i>P</i> lalu integralkan dengan kalor jenis konstan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}s_2 - s_1 &= c_p \ln\frac{T_2}{T_1} - R \ln\frac{P_2}{P_1} \\ &= c_v \ln\frac{T_2}{T_1} + R \ln\frac{v_2}{v_1}\end{aligned}`)}</div>
      <p><b>Contoh.</b> Udara berubah dari ${M.GS.T1} K, ${M.GS.P1} kPa menjadi ${M.GS.T2} K, ${M.GS.P2} kPa.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta s &= (${A.cp})\ln\frac{${M.GS.T2}}{${M.GS.T1}} \\ &\quad - (${A.R})\ln\frac{${M.GS.P2}}{${M.GS.P1}} \\ &= ${f(M.GS_A, 4)} - ${f(M.GS_A - M.GS_DS, 4)} \\ &= ${f(M.GS_DS, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>Gambar mengambil satu lintasan, memanaskan pada tekanan konstan lalu memampatkan pada suhu konstan, tetapi lintasan apa pun di antara kedua keadaan yang sama memberikan jawaban yang sama.</p>
      <p><b>Zat cair atau zat padat</b> hampir tak termampatkan, sehingga d<i>v</i> ≈ 0 dan d<i>u</i> = <i>c</i> d<i>T</i>: Δ<i>s</i> = <i>c</i> ln(<i>T</i><sub>2</sub>/<i>T</i><sub>1</sub>). Memanaskan air dari ${M.LIQ.T1} °C menjadi ${M.LIQ.T2} °C: Δ<i>s</i> = (${M.LIQ.c}) ln(${f(M.LIQ.T2 + M.K0, 2)}/${f(M.LIQ.T1 + M.K0, 2)}) = ${f(M.LIQ_DS, 4)} kJ/(kg·K). Selalu dalam kelvin.</p>
      <p>Untuk uap air dan refrigeran, baca <i>s</i> dari tabel, sebagai <i>s</i> = <i>s</i><sub>f</sub> + <i>x s</i><sub>fg</sub> di dalam kubah.</p>`,
    cam: { target: [ST.gas - 2.5, -0.4, 0], az: 0, el: 5, dist: 37 }, lit: 'gpath', look: {}, scene: 'gas',
    fig: "Keadaan sama, Δs sama",
  },
  {
    kicker: '6.5', title: "Proses isentropik", sub: "reversibel dan adiabatik",
    body: `
      <p class="lede">Proses tanpa perpindahan kalor dan tanpa ketakreversibelan menjaga entropi tetap: <i>s</i><sub>2</sub> = <i>s</i><sub>1</sub>. Turbin, kompresor, dan nosel yang terisolasi dengan baik mendekatinya, sehingga <b>proses isentropik</b> adalah ideal yang menjadi tolok ukur bagi mereka.</p>
      <p>Untuk gas ideal dengan kalor jenis konstan, tetapkan Δ<i>s</i> = 0 pada hubungan-hubungan di 6.4:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{T_2}{T_1} &= \left(\frac{P_2}{P_1}\right)^{(k-1)/k} = \left(\frac{v_1}{v_2}\right)^{k-1} \\ Pv^k &= \text{const}\end{aligned}`)}</div>
      <p>yaitu <i>Pv</i><sup><i>k</i></sup> = konstan yang sama seperti proses politropik pada bab 3 dengan <i>n</i> = <i>k</i>.</p>
      <p><b>Contoh.</b> Udara masuk ke kompresor pada ${M.IS.P1} kPa dan ${M.IS.T1} K lalu keluar pada ${M.IS.P2} kPa. Jika kompresinya isentropik,</p>
      <div class="eq">${tex(String.raw`T_2 = (${M.IS.T1})\left(\frac{${M.IS.P2}}{${M.IS.P1}}\right)^{0.4/1.4} = ${f(M.IS_T2, 1)}\ \text{K}`)}</div>
      <p>Kompresi menaikkan suhu sebesar ${f(M.IS_T2 - M.IS.T1, 0)} K tanpa ada kalor yang masuk sama sekali: kerja yang dilakukan pada gas muncul sebagai energi dalam. Sebagai kompresor aliran tunak (perubahan energi kinetik dan energi potensial diabaikan), kerjanya adalah</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_s &= h_2 - h_1 = c_p (T_2 - T_1) \\ &= (${A.cp})(${f(M.IS_W / A.cp, 1)}) = ${f(M.IS_W, 1)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>Kompresi isotermal, yang didinginkan selama berlangsung, akan memerlukan lebih sedikit: jika dijaga pada ${M.IS.T1} K, gas tetap lebih rapat dan memerlukan kerja yang lebih kecil untuk mendorongnya. Itulah sebabnya kompresor besar memakai pendingin antara (intercooler).</p>`,
    cam: { target: [ST.isen - 2.1, -0.4, 0], az: 0, el: 5, dist: 37 }, lit: 'isentrope', look: {}, scene: 'isen',
    fig: "Kompresi isentropik",
  },
  {
    kicker: '6.6', title: "Efisiensi isentropik", sub: "seberapa dekat peralatan nyata mendekatinya",
    body: `
      <p class="lede">Kompresor atau turbin nyata bersifat adiabatik tetapi tidak reversibel: gesekan dan pencampuran membangkitkan entropi, sehingga keadaan keluarnya berada di sebelah kanan keadaan ideal pada diagram T–s. <b>Efisiensi isentropik</b>-nya membandingkannya dengan peralatan isentropik di antara keadaan masuk dan tekanan keluar yang sama:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\eta_C &= \frac{w_s}{w_a} = \frac{h_{2s} - h_1}{h_{2a} - h_1} \\ \eta_T &= \frac{w_a}{w_s} = \frac{h_1 - h_{2a}}{h_1 - h_{2s}} \\ \eta_N &= \frac{V_{2a}^2}{V_{2s}^2}\end{aligned}`)}</div>
      <p>Kompresor memerlukan kerja yang <i>lebih besar</i> daripada yang ideal; turbin menghasilkan yang <i>lebih kecil</i>; nosel memberikan energi kinetik keluar yang lebih kecil. Setiap rasio ditulis agar bernilai di bawah 1.</p>
      <p><b>Contoh.</b> Kompresor pada 6.5 memiliki η<sub>C</sub> = ${M.EFF.eta}. Maka</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_a &= \frac{w_s}{\eta_C} = \frac{${f(M.IS_W, 1)}}{${M.EFF.eta}} = ${f(M.EFF_WA, 1)}\ \text{kJ/kg} \\ T_{2a} &= ${M.IS.T1} + \frac{${f(M.EFF_WA, 1)}}{${A.cp}} = ${f(M.EFF_T2, 1)}\ \text{K}\end{aligned}`)}</div>
      <p>Tambahan ${f(M.EFF_WA - M.IS_W, 1)} kJ/kg berakhir sebagai pemanasan udara: udara keluar ${f(M.EFF_T2 - M.IS_T2, 1)} K lebih panas daripada yang ideal. Entropinya naik sebesar</p>
      <div class="eq">${tex(String.raw`\begin{aligned}s_{2a} - s_1 &= (${A.cp})\ln\frac{${f(M.EFF_T2, 1)}}{${M.IS.T1}} \\ &\quad - (${A.R})\ln\frac{${M.IS.P2}}{${M.IS.P1}} \\ &= ${f(M.EFF_S2, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>yang, tanpa perpindahan kalor, seluruhnya adalah entropi yang dibangkitkan. Lintasan sebenarnya digambar putus-putus: lintasan itu bukan deretan keadaan kesetimbangan, sehingga hanya ujung-ujungnya yang diketahui.</p>`,
    cam: { target: [ST.eff + 2.1, -0.6, 0], az: 0, el: 4, dist: 35 }, lit: 'actual', look: {}, scene: 'eff',
    fig: "Kompresor ideal dan aktual",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  hotb: { text: `Sebuah balok yang cukup besar sehingga kehilangan ${X.Q} kJ membuat suhunya tetap ${X.TH} K. Kalor yang keluar pada ${X.TH} K membawa entropi Q/T bersamanya.`, facts: () => [['ΔS', `${f(M.DS_H, 3)} kJ/K`]] },
  coldb: { text: `Sebuah balok pada ${X.TL} K. Kalor yang sama yang tiba pada suhu lebih rendah membawa lebih banyak entropi.`, facts: () => [['ΔS', `+${f(M.DS_L, 3)} kJ/K`]] },
  wall: { text: "Batang di antara keduanya menghantarkan kalor melintasi perbedaan suhu 500 K. Perbedaan itu adalah ketakreversibelan: entropi dibangkitkan di dalam batang.", facts: () => [['ΔT', `${X.TH - X.TL} K`]] },
  heat: { text: "Kalor yang telah dipindahkan sejauh ini.", facts: s => [['Q', `${(X.Q * M.xferF(s.c)).toFixed(0)} kJ`]] },
  sbars: { text: "Perubahan entropi tiap balok, Q/T. Balok dingin memperoleh lebih banyak daripada yang hilang dari balok panas.", facts: s => [["ΔS panas", `${f(M.DS_H * M.xferF(s.c), 3)} kJ/K`], ["ΔS dingin", `${f(M.DS_L * M.xferF(s.c), 3)} kJ/K`]] },
  sgen: { text: "Entropi yang dibangkitkan: perubahan total kedua balok bersama-sama, sebuah sistem terisolasi. Positif, seperti yang disyaratkan hukum kedua.", facts: s => [['S_gen', `${f(M.S_GEN * M.xferF(s.c), 3)} kJ/K`]] },
  beaker: { text: "Panci terbuka pada tekanan atmosfer. Selama air mendidih, suhunya tetap pada suhu jenuh.", facts: () => [['P', "101.325 kPa"], ['T', `${B1.T} °C`]] },
  water: { text: "1 kg air berubah dari cair menjadi uap pada suhu dan tekanan konstan.", facts: s => [["kualitas x", M.boilX(s.c).toFixed(2)], ['s', `${f(B1.sf + M.boilX(s.c) * B1.sfg, 4)} kJ/(kg·K)`]] },
  flame: { text: "Kalor yang ditambahkan, seluruhnya pada satu suhu: Δs = q/T.", facts: s => [["q sejauh ini", `${(B1.hfg * M.boilX(s.c)).toFixed(0)} kJ/kg`]] },
  dome: { text: "Kubah jenuh air pada diagram T–s. Di kirinya cairan termampatkan, di kanannya uap panas lanjut, di dalamnya campuran.", facts: () => [["titik kritis", "647.1 K, s = 4.407"]] },
  boilLine: { text: "Mendidih pada 1 atm: garis mendatar melintasi kubah, dari cair jenuh sampai uap jenuh.", facts: () => [['s_f', `${B1.sf}`], ['s_g', `${B1.sg}`], ['s_fg', `${B1.sfg} kJ/(kg·K)`]] },
  boilArea: { text: "Luas di bawah lintasan, T kali Δs, adalah kalor yang ditambahkan pada proses reversibel.", facts: s => [['q', `${(B1.hfg * M.boilX(s.c)).toFixed(0)} dari ${B1.hfg} kJ/kg`]] },
  boilNow: { text: "Keadaan saat ini, pada garis di 99.97 °C.", facts: s => [['x', M.boilX(s.c).toFixed(2)]] },
  qlArea: { text: "Luas di bawah sisi bawah: kalor yang dibuang ke reservoir dingin.", facts: () => [['q_L', `${f(M.CT_QL, 2)} kJ/kg`]] },
  wArea: { text: "Luas di dalam persegi panjang: kalor masuk dikurangi kalor keluar, kerja neto siklus.", facts: () => [['w_net', `${f(M.CT_W, 2)} kJ/kg`], ['η', `${f(100 * M.CT_ETA, 1)}%`]] },
  rect: { text: "Siklus Carnot pada T–s: isoterm mendatar, isentrop tegak. Kalor hanya melintas pada sisi-sisi mendatar.", facts: () => [['q_H', `${f(M.CT_QH, 2)} kJ/kg`], ["Δs", `${f(M.CT_DS, 4)} kJ/(kg·K)`]] },
  ctNow: { text: "Keadaan saat ini, searah jarum jam: sebuah siklus daya.", facts: s => { const [ss, T] = M.ctAt(s.c); return [['T', `${T.toFixed(0)} K`], ["s − s₁", f(ss, 4)]]; } },
  agas: { text: "Satu kilogram udara, diperlakukan sebagai gas ideal dengan kalor jenis konstan.", facts: s => { const st = M.gsAt(s.c); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`], ["s − s₁", f(st.s, 4)]]; } },
  apiston: { text: "Mula-mula gas dipanaskan pada tekanan konstan, lalu dimampatkan sambil dijaga pada suhu konstan.", facts: s => [['leg', M.frac(s.c / M.GS.run) < 0.47 ? "pemanasan pada 100 kPa" : "kompresi pada 500 K"]] },
  isobars: { text: "Garis tekanan konstan pada T–s. Pada suhu yang sama, tekanan yang lebih tinggi memiliki entropi yang lebih rendah.", facts: () => [["selisih pada T tetap", `R ln 3 = ${f(A.R * Math.log(3), 4)}`]] },
  gpath: { text: "Pemanasan menambah entropi; kompresi pada suhu konstan (dengan pendinginan) menguranginya. Perubahan neto sama untuk lintasan mana pun.", facts: () => [['heating', `+${f(M.GS_A, 4)}`], ['compressing', f(M.GS_DS - M.GS_A, 4)], ["Δs", `${f(M.GS_DS, 4)} kJ/(kg·K)`]] },
  gnow: { text: "Keadaan saat ini pada diagram T–s.", facts: s => { const st = M.gsAt(s.c); return [["s − s₁", `${f(st.s, 4)} kJ/(kg·K)`]]; } },
  igas: { text: "Udara dimampatkan tanpa perpindahan kalor dan tanpa gesekan: entropinya tetap sementara suhunya naik.", facts: s => { const P = M.isP(s.c); return [['P', `${P.toFixed(0)} kPa`], ['T', `${M.isT(P).toFixed(1)} K`], ['v', `${f(M.isV(P), 3)} m³/kg`]]; } },
  ipiston: { text: "Piston tanpa gesekan, digerakkan perlahan.", facts: () => [['Pv^k', 'constant']] },
  insul: { text: "Insulasi: tidak ada kalor yang melintas, sehingga prosesnya adiabatik.", facts: () => [['Q', '0']] },
  isentrope: { text: "Suhu terhadap tekanan untuk kompresi isentropik udara: T naik sebagai P^0.286.", facts: () => [["T₂ pada 800 kPa", `${f(M.IS_T2, 1)} K`]] },
  isotherm: { text: "Kenaikan tekanan yang sama pada suhu konstan, yang memerlukan pendinginan selama berlangsung.", facts: () => [['T', "300 K"]] },
  inow: { text: "Keadaan saat ini.", facts: s => { const P = M.isP(s.c); return [['P', `${P.toFixed(0)} kPa`], ['T', `${M.isT(P).toFixed(1)} K`]]; } },
  eIsobars: { text: "Tekanan masuk dan keluar. Kedua kompresor mulai dari keadaan 1 dan berakhir pada isobar 800 kPa.", facts: () => [['P₂/P₁', '8']] },
  ideal: { text: "Kompresor isentropik: lurus ke atas pada diagram T–s.", facts: () => [['T₂s', `${f(M.IS_T2, 1)} K`], ['w_s', `${f(M.IS_W, 1)} kJ/kg`]] },
  actual: { text: "Kompresor aktual, dengan η_C = 0.85: berakhir lebih panas dan dengan entropi lebih besar. Putus-putus, karena keadaan di antara kedua ujungnya bukan keadaan kesetimbangan.", facts: () => [['T₂a', `${f(M.EFF_T2, 1)} K`], ["s₂a − s₁", `${f(M.EFF_S2, 4)} kJ/(kg·K)`]] },
  wbars: { text: "Kerja per kilogram: ideal dan aktual. Rasionya adalah efisiensi isentropik.", facts: () => [['w_s', `${f(M.IS_W, 1)} kJ/kg`], ['w_a', `${f(M.EFF_WA, 1)} kJ/kg`], ['η_C', `${M.EFF.eta}`]] },
};
