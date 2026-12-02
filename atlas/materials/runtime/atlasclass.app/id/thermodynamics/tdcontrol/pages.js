// The chapter, page by page (engineering thermodynamics, chapter 4: mass and energy in control volumes): text on the
// left, and for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const T = M.TURB, A = M.AIR;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Volume atur ", sub: "massa dan energi melalui peralatan",
    body: `
      <p class="lede">Sebagian besar peralatan teknik dialiri fluida: turbin, kompresor, pompa, nosel, katup, penukar kalor. Mengikuti satu gumpal fluida tertentu melewati semuanya itu merepotkan. Sebagai gantinya, gambarlah <b>volume atur</b> di sekeliling peralatan itu dan hitung apa yang melewati permukaannya.</p>
      <p>Uap masuk ke turbin pada ${T.P1 / 1000} MPa dan ${T.T1} °C, sebanyak ${T.m} kilogram tiap detik. Uap memuai melewati deretan sudu dan mendorongnya berputar, lalu keluar pada ${T.P2} kPa sebagai campuran basah. Setiap kilogram membawa ${f(M.H1, 1)} kJ entalpi masuk dan ${f(M.H2, 1)} kJ keluar; selisih ${f(M.W_T, 1)} kJ keluar lewat poros sebagai kerja. Pada ${T.m} kg/s, itu setara ${f(M.POWER, 2)} MW.</p>
      <p>Bab ini memperluas dua hukum kekekalan, massa dan energi, ke sistem terbuka. Dengan keduanya, setiap peralatan umum tereduksi menjadi satu-dua baris aljabar dan sebuah tabel sifat.</p>`,
    cam: { target: [ST.turbine + 0.4, -0.4, 0], az: 6, el: 8, dist: 35 }, lit: 'hbars', look: {}, scene: 'turbine',
    fig: "Turbin uap",
  },
  {
    kicker: '4.1', title: "Kekekalan massa ", sub: "yang masuk akan keluar",
    body: `
      <p class="lede">Massa tidak dapat diciptakan atau dimusnahkan, sehingga pada sebuah volume atur massa di dalamnya berubah hanya karena apa yang mengalir masuk dan keluar:</p>
      <div class="eq">${tex(String.raw`\dot m_\text{in} - \dot m_\text{out} = \frac{dm_\text{CV}}{dt}`)}</div>
      <p><b>Laju aliran massa</b> melalui suatu penampang berluas <i>A</i>, dengan fluida bergerak pada laju rata-rata <i>V</i> dan massa jenis ρ, adalah</p>
      <div class="eq">${tex(String.raw`\dot m = \rho V A = \frac{VA}{v}`)}</div>
      <p>dan <b>laju aliran volume</b> adalah <i>V̇</i> = <i>VA</i>. Kebanyakan peralatan bekerja dalam <b>aliran tunak</b>: tidak ada yang berubah terhadap waktu di dalamnya, sehingga Σ<i>ṁ</i><sub>in</sub> = Σ<i>ṁ</i><sub>out</sub>. Untuk satu saluran masuk dan satu saluran keluar, ρ<sub>1</sub><i>V</i><sub>1</sub><i>A</i><sub>1</sub> = ρ<sub>2</sub><i>V</i><sub>2</sub><i>A</i><sub>2</sub>.</p>
      <p><b>Contoh.</b> Air (ρ = ${M.RHO_W} kg/m³) mengalir dengan laju ${f(M.PIPE.V1, 1)} m/s dalam pipa berdiameter ${M.PIPE.d1 * 100} cm, yang menyempit menjadi ${M.PIPE.d2 * 100} cm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m &= (${M.RHO_W})(${f(M.PIPE.V1, 1)})\frac{\pi(${M.PIPE.d1})^2}{4} \\ &= ${f(M.MDOT, 3)}\ \text{kg/s} \\ V_2 &= V_1\frac{A_1}{A_2} = ${f(M.PIPE.V1, 1)}\left(\frac{${M.PIPE.d1 * 100}}{${M.PIPE.d2 * 100}}\right)^2 \\ &= ${f(M.V2, 1)}\ \text{m/s}\end{aligned}`)}</div>
      <p>Diameter yang setengahnya berarti luas seperempatnya, sehingga air bergerak empat kali lebih cepat. Zat cair hampir tak termampatkan, jadi laju aliran volume juga kekal; untuk gas, yang massa jenisnya berubah, hanya laju aliran massa yang kekal.</p>`,
    cam: { target: [ST.mass - 0.5, -0.4, 0], az: 8, el: 12, dist: 24 }, lit: 'sections', look: {}, scene: 'mass',
    fig: "Massa sama, aliran lebih cepat",
  },
  {
    kicker: '4.2', title: "Kerja alir dan persamaan energi aliran tunak", sub: "mengapa entalpi muncul",
    body: `
      <p class="lede">Fluida tidak masuk ke volume atur dengan sendirinya: fluida di belakangnya yang mendorongnya masuk. Dorongan itu adalah usaha, yaitu <b>kerja alir</b>. Sebuah parsel bervolume <i>V</i> pada tekanan <i>P</i> didorong sejauh <i>L</i> oleh gaya <i>PA</i>, sehingga kerjanya <i>PAL</i> = <i>PV</i>, atau per satuan massa</p>
      <div class="eq">${tex(String.raw`w_\text{flow} = Pv`)}</div>
      <p>Jadi setiap kilogram yang melewati permukaan membawa energi dalamnya <i>u</i> ditambah <i>Pv</i>, yang bersama-sama disebut <b>entalpi</b> <i>h</i> = <i>u</i> + <i>Pv</i>, ditambah energi kinetik dan energi potensialnya. Untuk udara pada ${M.FW.T} K, <i>Pv</i> = <i>RT</i> = (${A.R})(${M.FW.T}) = ${f(M.FLOWWORK, 1)} kJ/kg. Entalpi adalah sifat yang wajar dipakai untuk apa pun yang mengalir; itulah sebabnya tabel mencantumkannya.</p>
      <p>Dengan itu, kekekalan energi untuk peralatan aliran tunak dengan satu saluran masuk dan satu saluran keluar adalah</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot Q - \dot W = \dot m\Big[&h_2 - h_1 + \frac{V_2^2 - V_1^2}{2} \\ &+ g(z_2 - z_1)\Big]\end{aligned}`)}</div>
      <p><i>Q̇</i> adalah laju kalor yang masuk ke peralatan dan <i>Ẇ</i> daya yang dihasilkannya (poros atau listrik). Per satuan massa, <i>q</i> − <i>w</i> = Δ<i>h</i> + Δke + Δpe. Perhatikan satuannya: <i>V</i>²/2 dalam m²/s² adalah J/kg, jadi bagilah dengan 1000 untuk menjumlahkannya dengan <i>h</i> dalam kJ/kg.</p>
      <p>Untuk peralatan dengan beberapa aliran, jumlahkan <i>ṁθ</i> pada setiap saluran keluar dikurangi setiap saluran masuk, dengan θ = <i>h</i> + <i>V</i>²/2 + <i>gz</i>.</p>`,
    cam: { target: [ST.flow - 1.5, -0.4, 0], az: 10, el: 10, dist: 22 }, lit: 'imagpiston', look: {}, scene: 'flow',
    fig: "Kerja alir",
  },
  {
    kicker: '4.3', title: "Nosel dan diffuser", sub: "menukar entalpi dengan kecepatan",
    body: `
      <p class="lede"><b>Nosel</b> mempercepat fluida dengan mengorbankan tekanan dan entalpinya; <b>diffuser</b> memperlambatnya dan menaikkan tekanannya. Roket, mesin jet, selang taman, dan tingkat turbin memakainya.</p>
      <p>Tanpa poros, jadi <i>Ẇ</i> = 0. Fluida lewat terlalu cepat untuk bertukar banyak kalor, jadi <i>Q̇</i> ≈ 0, dan Δpe ≈ 0. Energi kinetik adalah inti persoalannya, jadi tetap dipertahankan:</p>
      <div class="eq">${tex(String.raw`h_1 + \frac{V_1^2}{2} = h_2 + \frac{V_2^2}{2}`)}</div>
      <p><b>Contoh.</b> Udara masuk ke nosel adiabatik pada ${M.NOZ.T1} K dan ${M.NOZ.V1} m/s lalu keluar pada ${M.NOZ.V2} m/s. Dengan Δ<i>h</i> = <i>c</i><sub>p</sub>Δ<i>T</i>, <i>c</i><sub>p</sub> = ${A.cp} kJ/(kg·K):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= T_1 - \frac{V_2^2 - V_1^2}{2c_p} \\ &= ${M.NOZ.T1} - \frac{${M.NOZ.V2}^2 - ${M.NOZ.V1}^2}{2(${Math.round(A.cp * 1000)})} \\ &= ${f(M.NOZ_T2, 1)}\ \text{K}\end{aligned}`)}</div>
      <p>Udara mendingin sebesar ${f(M.NOZ.T1 - M.NOZ_T2, 1)} K: entalpinya turun sebesar ${f(M.NOZ_DKE, 1)} kJ/kg yang diperoleh energi kinetiknya. (Perhatikan ${A.cp * 1000} dalam J/(kg·K), agar sesuai dengan m²/s².)</p>
      <p>Nosel subsonik menyempit, seperti di sini. Di atas kecepatan suara aturannya berbalik, dan nosel supersonik harus melebar, itulah sebabnya nosel roket berbentuk lonceng setelah lehernya.</p>`,
    cam: { target: [ST.nozzle - 2.5, -0.3, 0], az: 0, el: 6, dist: 22 }, lit: 'tcurve', look: {}, scene: 'nozzle',
    fig: "Udara melewati nosel",
  },
  {
    kicker: '4.4', title: "Turbin dan kompresor", sub: "kerja melalui poros",
    body: `
      <p class="lede"><b>Turbin</b> mengambil kerja dari fluida yang mengalir lewat sudu-sudunya yang berputar: turbin uap di pembangkit listrik, turbin gas di mesin jet, turbin air di bendungan. <b>Kompresor</b>, <b>pompa</b>, dan <b>kipas</b> melakukan sebaliknya, memasukkan kerja poros untuk menaikkan tekanan fluida.</p>
      <p>Perpindahan kalor biasanya kecil dibandingkan kerja poros, begitu pula perubahan energi kinetik dan energi potensial, sehingga untuk satu kilogram</p>
      <div class="eq">${tex(String.raw`w_\text{out} = h_1 - h_2 \qquad w_\text{in} = h_2 - h_1`)}</div>
      <p><b>Contoh: turbin.</b> Uap masuk pada ${T.P1 / 1000} MPa, ${T.T1} °C: tabel uap panas lanjut memberi <i>h</i><sub>1</sub> = ${M.T_IN.h} kJ/kg. Keluar pada ${T.P2} kPa, kualitas ${T.x2}: <i>h</i><sub>2</sub> = <i>h</i><sub>f</sub> + <i>xh</i><sub>fg</sub> = ${M.T_OUT.hf} + ${T.x2}(${M.T_OUT.hfg}) = ${f(M.H2, 1)} kJ/kg.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w &= ${M.T_IN.h} - ${f(M.H2, 1)} \\ &= ${f(M.W_T, 1)}\ \text{kJ/kg} \\ \dot W &= (${T.m})(${f(M.W_T, 1)}) = ${f(M.POWER * 1000, 0)}\ \text{kW} \\ &= ${f(M.POWER, 2)}\ \text{MW}\end{aligned}`)}</div>
      <p><b>Contoh: kompresor.</b> Udara masuk pada 100 kPa dan ${M.COMP.T1} K lalu keluar pada ${M.COMP.T2} K; <i>ṁ</i> = ${M.COMP.m} kg/s. Maka <i>w</i><sub>in</sub> = <i>c</i><sub>p</sub>(<i>T</i><sub>2</sub> − <i>T</i><sub>1</sub>) = (${A.cp})(${M.COMP.T2 - M.COMP.T1}) = ${f(M.W_C, 1)} kJ/kg dan <i>Ẇ</i><sub>in</sub> = ${f(M.POWER_C, 1)} kW.</p>
      <p>Apakah keadaan keluar itu sebaik yang mungkin dicapai adalah pertanyaan hukum kedua (Bab 6, efisiensi isentropik).</p>`,
    cam: { target: [ST.turbine + 0.6, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'shaft', look: {}, scene: 'turbine',
    fig: "Kerja dari uap",
  },
  {
    kicker: '4.5', title: "Katup throttle", sub: "penurunan tekanan pada entalpi tetap",
    body: `
      <p class="lede"><b>Katup throttle</b> adalah penyempitan apa pun yang membuat tekanan fluida turun tajam: katup yang setengah tertutup, sumbat berpori, pipa kapiler yang panjang. Katup ini tidak melakukan kerja, ukurannya kecil dan prosesnya cepat sehingga hanya sedikit bertukar kalor, dan perubahan energi kinetiknya biasanya kecil. Jadi</p>
      <div class="eq">${tex(String.raw`h_2 = h_1`)}</div>
      <p>Untuk gas ideal, <i>h</i> tetap berarti <i>T</i> tetap. Namun untuk zat cair mendekati jenuh, penurunan tekanan membuat sebagian darinya mendidih (<b>menguap seketika</b>), dan energi untuk mendidihkannya berasal dari fluida itu sendiri, yang mendingin tajam. Setiap kulkas dan pendingin ruangan bergantung pada hal ini.</p>
      <p><b>Contoh.</b> R-134a meninggalkan kondensor sebagai cair jenuh pada ${M.THR.P1} kPa (${f(M.THR_T1, 2)} °C, <i>h</i><sub>1</sub> = ${M.THR_H} kJ/kg) dan di-throttle ke ${M.THR.P2} kPa, tempat <i>T</i><sub>sat</sub> = ${f(M.THR_T2, 2)} °C, <i>h</i><sub>f</sub> = ${M.R120.hf} dan <i>h</i><sub>g</sub> = ${M.R120.hg} kJ/kg:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x_2 &= \frac{h_2 - h_f}{h_g - h_f} \\ &= \frac{${M.THR_H} - ${M.R120.hf}}{${M.R120.hg} - ${M.R120.hf}} = ${f(M.THR_X, 3)}\end{aligned}`)}</div>
      <p>Sepertiganya menguap seketika menjadi uap, dan suhu turun ${f(M.THR_T1 - M.THR_T2, 1)} K tanpa ada kalor yang diambil sama sekali. (Entalpi ini memakai keadaan acuan IIR; tabel yang dibuat dengan acuan lain mencantumkan setiap nilai yang bergeser sebesar suatu konstanta, sehingga kualitasnya tetap sama.)</p>`,
    cam: { target: [ST.valve - 0.6, 0.6, 0], az: 0, el: 6, dist: 25 }, lit: 'temps', look: {}, scene: 'valve',
    fig: "Refrigeran yang di-throttle",
  },
  {
    kicker: '4.6', title: "Ruang pencampur dan penukar kalor", sub: "lebih dari satu aliran",
    body: `
      <p class="lede"><b>Ruang pencampur</b> menyatukan beberapa aliran menjadi satu, seperti air panas dan dingin pada keran pancuran. Tanpa kerja dan (jika terisolasi) tanpa kalor, persamaan energi menyatakan entalpi yang mengalir keluar sama dengan entalpi yang mengalir masuk:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m_1h_1 + \dot m_2h_2 &= \dot m_3h_3 \\ \dot m_3 &= \dot m_1 + \dot m_2\end{aligned}`)}</div>
      <p><b>Contoh.</b> Air dingin pada ${M.MIX.Tc} °C mengalir masuk sebesar ${M.MIX.mc} kg/s. Berapa banyak air panas pada ${M.MIX.Th} °C yang menghasilkan aliran ${M.MIX.T3} °C? Untuk air cair <i>h</i> ≈ <i>c</i><i>T</i> + konstanta, sehingga</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m_h(${M.MIX.Th} - ${M.MIX.T3}) &= \dot m_c(${M.MIX.T3} - ${M.MIX.Tc}) \\ \dot m_h &= \frac{(${M.MIX.mc})(${M.MIX.T3 - M.MIX.Tc})}{${M.MIX.Th - M.MIX.T3}} \\ &= ${f(M.MIX_MH, 2)}\ \text{kg/s}\end{aligned}`)}</div>
      <p>dan ${f(M.MIX_M3, 2)} kg/s keluar. Kalor yang dilepaskan aliran panas persis sama dengan yang diterima aliran dingin.</p>
      <p><b>Penukar kalor</b> melakukan pertukaran yang sama tanpa pencampuran: kedua aliran lewat di dua sisi sebuah dinding. Pilih seluruh penukar kalor sebagai volume atur dan tidak ada kalor yang melewati permukaannya; pilih satu fluida dan kalor yang melewati dinding akan muncul.</p>
      <p><b>Contoh.</b> ${M.HX.mo} kg/s minyak (<i>c</i> = ${f(M.HX.co, 1)} kJ/(kg·K)) didinginkan dari ${M.HX.To1} °C menjadi ${M.HX.To2} °C oleh air yang menghangat dari ${M.HX.Tw1} °C menjadi ${M.HX.Tw2} °C. Minyak melepaskan <i>Q̇</i> = (${M.HX.mo})(${f(M.HX.co, 1)})(${M.HX.To1 - M.HX.To2}) = ${f(M.HX_Q, 0)} kW, sehingga air memerlukan <i>ṁ</i> = ${f(M.HX_Q, 0)}/((${M.HX.cw})(${M.HX.Tw2 - M.HX.Tw1})) = ${f(M.HX_MW, 2)} kg/s.</p>`,
    cam: { target: [ST.mixer - 0.4, 0.6, 0], az: 0, el: 6, dist: 25 }, lit: 'mbars', look: {}, scene: 'mixer',
    fig: "Dua aliran menjadi satu",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  turbine: { text: "Uap mendorong deretan sudu yang melengkung dan memutar rotor. Tekanan dan suhunya turun dari tingkat ke tingkat, sehingga sudu makin panjang ke arah keluaran.", facts: () => [['in', `${T.P1 / 1000} MPa, ${T.T1} °C`], ['out', `${T.P2} kPa, x = ${T.x2}`]] },
  shaft: { text: "Kerja keluar lewat poros ke generator. Aliran tunak: daya yang sama setiap detik.", facts: () => [['w', `${f(M.W_T, 1)} kJ/kg`], ['Ẇ', `${f(M.POWER, 2)} MW`]] },
  steam: { text: `${T.m} kg uap per detik, masuk lewat pipa atas dan keluar lewat saluran buang. Aliran tunak: massa yang keluar sama dengan yang masuk.`, facts: () => [['ṁ', `${T.m} kg/s`]] },
  cs: { text: "Permukaan atur, digambar mengelilingi turbin. Massa melewatinya di saluran masuk dan keluar; kerja melewatinya di tempat poros menembusnya.", facts: () => [['crossing', "massa, kerja"]] },
  hbars: { text: "Setiap kilogram membawa h₁ masuk dan mengeluarkan h₂. Tanpa kehilangan kalor dan dengan perubahan kecepatan dan ketinggian yang kecil, selisihnya adalah kerja poros.", facts: () => [['h₁', `${M.T_IN.h} kJ/kg`], ['h₂', `${f(M.H2, 1)} kJ/kg`], ["w = h₁ − h₂", `${f(M.W_T, 1)} kJ/kg`]] },
  pipe: { text: "Pipa yang menyempit menjadi setengah diameternya: seperempat luasnya.", facts: () => [['A₁', `${f(M.area(M.PIPE.d1) * 1e4, 3)} cm²`], ['A₂', `${f(M.area(M.PIPE.d2) * 1e4, 3)} cm²`]] },
  water: { text: "Air mengalir tunak. Di antara manik-manik yang bertetangga massanya sama di mana-mana; jarak manik-manik melebar di tempat air bertambah cepat.", facts: () => [['ṁ', `${f(M.MDOT, 3)} kg/s`], ['V̇', `${f(M.VDOT * 1000, 3)} L/s`]] },
  sections: { text: "Dua penampang. Setiap detik massa yang sama melewati masing-masing: ρV₁A₁ = ρV₂A₂.", facts: () => [['V₁', `${f(M.PIPE.V1, 1)} m/s`], ['V₂', `${f(M.V2, 1)} m/s`]] },
  inlet: { text: "Pipa menuju volume atur, penuh fluida pada tekanan P.", facts: () => [['P', "tekanan fluida di saluran masuk"]] },
  cvbox: { text: "Peralatan tempat fluida mengalir, di dalam permukaan aturnya.", facts: () => [['boundary', "tetap di ruang"]] },
  plug: { text: "Satu parsel fluida, hampir melewati permukaan atur. Parsel membawa u, ke, dan pe bersamanya, dan didorong masuk oleh fluida di belakangnya.", facts: () => [["energi yang dibawanya", "u + Pv + V²/2 + gz = h + V²/2 + gz"]] },
  imagpiston: { text: "Fluida di hulu bertindak seperti piston yang mendorong parsel masuk, dengan gaya PA sepanjang parsel: kerja PV.", facts: () => [["kerja alir", "Pv per kg"], ["udara pada 300 K", `${f(M.FLOWWORK, 1)} kJ/kg`]] },
  nozzle: { text: "Nosel adiabatik: tanpa kerja, tanpa kalor. Entalpi turun saat energi kinetik naik.", facts: () => [["T₁ → T₂", `${M.NOZ.T1} → ${f(M.NOZ_T2, 1)} K`], ["V₁ → V₂", `${M.NOZ.V1} → ${M.NOZ.V2} m/s`]] },
  jet: { text: "Udara bertambah cepat saat nosel menyempit; manik-manik merenggang.", facts: () => [["Δke", `${f(M.NOZ_DKE, 1)} kJ/kg`]] },
  vcurve: { text: "Laju udara sepanjang nosel.", facts: () => [['inlet', `${M.NOZ.V1} m/s`], ['exit', `${M.NOZ.V2} m/s`]] },
  tcurve: { text: "Suhu udara sepanjang nosel, turun saat lajunya naik: c_pΔT = −Δ(V²/2).", facts: () => [['inlet', `${M.NOZ.T1} K`], ['exit', `${f(M.NOZ_T2, 1)} K`]] },
  valve: { text: "Katup yang setengah tertutup. Refrigeran terjepit melewatinya, kehilangan tekanan tanpa melakukan kerja atau bertukar kalor.", facts: () => [['P', `${M.THR.P1} → ${M.THR.P2} kPa`], ['h', 'unchanged']] },
  r134a: { text: "Cair jenuh masuk. Setelah katup, tekanannya di bawah tekanan jenuh, sehingga sebagian menguap seketika menjadi uap.", facts: () => [['x₂', f(M.THR_X, 3)]] },
  temps: { text: "Suhu di tiap sisi. Uap yang terbentuk mengambil kalor penguapannya dari sisa fluida.", facts: () => [['T₁', `${f(M.THR_T1, 2)} °C`], ['T₂', `${f(M.THR_T2, 2)} °C`]] },
  chamber: { text: "Ruang terisolasi tempat dua aliran bercampur. Tanpa kerja dan tanpa kalor: entalpi masuk sama dengan entalpi keluar.", facts: () => [['outlet', `${M.MIX.T3} °C`]] },
  cold: { text: "Aliran dingin.", facts: () => [['ṁ', `${M.MIX.mc} kg/s`], ['T', `${M.MIX.Tc} °C`]] },
  hot: { text: "Aliran panas, besarnya diatur agar campurannya keluar pada 40 °C.", facts: () => [['ṁ', `${f(M.MIX_MH, 2)} kg/s`], ['T', `${M.MIX.Th} °C`]] },
  mixed: { text: "Aliran campuran: jumlah kedua aliran, dengan suhu di antara keduanya.", facts: () => [['ṁ', `${f(M.MIX_M3, 2)} kg/s`], ['T', `${M.MIX.T3} °C`]] },
  mbars: { text: "Laju aliran massa pada tiap aliran: keluarannya membawa jumlahnya.", facts: () => [["dingin + panas", `${M.MIX.mc} + ${f(M.MIX_MH, 2)} = ${f(M.MIX_M3, 2)} kg/s`]] },
};
