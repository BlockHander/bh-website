// The chapter, page by page (engineering thermodynamics, chapter 4: mass and energy in control volumes): text on the
// left, and for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const T = M.TURB, A = M.AIR;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Isi padu kawalan", sub: "jisim dan tenaga melalui peranti",
    body: `
      <p class="lede">Kebanyakan peranti kejuruteraan mempunyai bendalir yang mengalir melaluinya: turbin, pemampat, pam, nozel, injap, penukar haba. Mengikuti seketul bendalir tertentu melalui peranti ini agak menyukarkan. Sebaliknya, lukis <b>isi padu kawalan</b> di sekeliling peranti itu dan kira apa yang merentasi permukaannya.</p>
      <p>Stim memasuki turbin pada ${T.P1 / 1000} MPa dan ${T.T1} °C, sebanyak ${T.m} kilogram setiap saat. Stim mengembang melalui baris bilah, menolak bilah itu berputar, lalu keluar pada ${T.P2} kPa sebagai campuran lembap. Setiap kilogram membawa ${f(M.H1, 1)} kJ entalpi masuk dan ${f(M.H2, 1)} kJ keluar; perbezaan ${f(M.W_T, 1)} kJ itu keluar melalui syaf sebagai kerja. Pada ${T.m} kg/s, itu ialah ${f(M.POWER, 2)} MW.</p>
      <p>Bab ini memperluas dua hukum keabadian, jisim dan tenaga, kepada sistem terbuka. Dengan kedua-duanya, setiap peranti biasa dapat diringkaskan kepada satu atau dua baris algebra dan sebuah jadual sifat.</p>`,
    cam: { target: [ST.turbine + 0.4, -0.4, 0], az: 6, el: 8, dist: 35 }, lit: 'hbars', look: {}, scene: 'turbine',
    fig: "Sebuah turbin stim",
  },
  {
    kicker: '4.1', title: "Keabadian jisim", sub: "apa yang masuk akan keluar",
    body: `
      <p class="lede">Jisim tidak boleh dicipta atau dimusnahkan, jadi bagi isi padu kawalan, jisim di dalamnya berubah hanya mengikut apa yang mengalir masuk dan keluar:</p>
      <div class="eq">${tex(String.raw`\dot m_\text{in} - \dot m_\text{out} = \frac{dm_\text{CV}}{dt}`)}</div>
      <p><b>Kadar aliran jisim</b> melalui keratan rentas berluas <i>A</i>, dengan bendalir bergerak pada laju purata <i>V</i> dan berketumpatan ρ, ialah</p>
      <div class="eq">${tex(String.raw`\dot m = \rho V A = \frac{VA}{v}`)}</div>
      <p>dan <b>kadar aliran isi padu</b> ialah <i>V̇</i> = <i>VA</i>. Kebanyakan peranti beroperasi dalam <b>aliran mantap</b>: tiada apa-apa di dalamnya berubah mengikut masa, jadi Σ<i>ṁ</i><sub>in</sub> = Σ<i>ṁ</i><sub>out</sub>. Bagi satu salur masuk dan satu salur keluar, ρ<sub>1</sub><i>V</i><sub>1</sub><i>A</i><sub>1</sub> = ρ<sub>2</sub><i>V</i><sub>2</sub><i>A</i><sub>2</sub>.</p>
      <p><b>Contoh.</b> Air (ρ = ${M.RHO_W} kg/m³) mengalir pada ${f(M.PIPE.V1, 1)} m/s dalam paip yang lebarnya ${M.PIPE.d1 * 100} cm, yang menyempit kepada ${M.PIPE.d2 * 100} cm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m &= (${M.RHO_W})(${f(M.PIPE.V1, 1)})\frac{\pi(${M.PIPE.d1})^2}{4} \\ &= ${f(M.MDOT, 3)}\ \text{kg/s} \\ V_2 &= V_1\frac{A_1}{A_2} = ${f(M.PIPE.V1, 1)}\left(\frac{${M.PIPE.d1 * 100}}{${M.PIPE.d2 * 100}}\right)^2 \\ &= ${f(M.V2, 1)}\ \text{m/s}\end{aligned}`)}</div>
      <p>Separuh garis pusat bermaksud satu perempat luas, jadi air bergerak empat kali lebih laju. Cecair hampir tidak boleh dimampatkan, jadi kadar aliran isi padu juga abadi; bagi gas, yang ketumpatannya berubah, hanya kadar aliran jisim yang abadi.</p>`,
    cam: { target: [ST.mass - 0.5, -0.4, 0], az: 8, el: 12, dist: 24 }, lit: 'sections', look: {}, scene: 'mass',
    fig: "Jisim sama, aliran lebih laju",
  },
  {
    kicker: '4.2', title: "Kerja aliran dan persamaan tenaga aliran mantap", sub: "mengapa entalpi muncul",
    body: `
      <p class="lede">Bendalir tidak memasuki isi padu kawalan dengan sendirinya: bendalir di belakangnya yang menolaknya masuk. Tolakan itu ialah kerja, iaitu <b>kerja aliran</b>. Seketul bendalir berisi padu <i>V</i> pada tekanan <i>P</i> ditolak sejauh <i>L</i> oleh daya <i>PA</i>, jadi kerjanya ialah <i>PAL</i> = <i>PV</i>, atau bagi seunit jisim</p>
      <div class="eq">${tex(String.raw`w_\text{flow} = Pv`)}</div>
      <p>Maka setiap kilogram yang merentasi permukaan membawa tenaga dalamannya <i>u</i> tambah <i>Pv</i>, kedua-duanya bersama ialah <b>entalpi</b> <i>h</i> = <i>u</i> + <i>Pv</i>, ditambah tenaga kinetik dan tenaga keupayaannya. Bagi udara pada ${M.FW.T} K, <i>Pv</i> = <i>RT</i> = (${A.R})(${M.FW.T}) = ${f(M.FLOWWORK, 1)} kJ/kg. Entalpi ialah sifat yang paling wajar bagi apa-apa yang mengalir; itulah sebabnya jadual menyenaraikannya.</p>
      <p>Dengan itu, keabadian tenaga bagi peranti aliran mantap dengan satu salur masuk dan satu salur keluar ialah</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot Q - \dot W = \dot m\Big[&h_2 - h_1 + \frac{V_2^2 - V_1^2}{2} \\ &+ g(z_2 - z_1)\Big]\end{aligned}`)}</div>
      <p><i>Q̇</i> ialah kadar haba ke dalam peranti dan <i>Ẇ</i> ialah kuasa yang dihasilkannya (syaf atau elektrik). Bagi seunit jisim, <i>q</i> − <i>w</i> = Δ<i>h</i> + Δke + Δpe. Perhatikan unitnya: <i>V</i>²/2 dalam m²/s² ialah J/kg, jadi bahagikan dengan 1000 untuk menambahnya kepada <i>h</i> dalam kJ/kg.</p>
      <p>Bagi peranti dengan beberapa aliran, jumlahkan <i>ṁθ</i> pada setiap salur keluar tolak setiap salur masuk, dengan θ = <i>h</i> + <i>V</i>²/2 + <i>gz</i>.</p>`,
    cam: { target: [ST.flow - 1.5, -0.4, 0], az: 10, el: 10, dist: 22 }, lit: 'imagpiston', look: {}, scene: 'flow',
    fig: "Kerja aliran",
  },
  {
    kicker: '4.3', title: "Nozel dan pembaur", sub: "menukar entalpi kepada laju",
    body: `
      <p class="lede"><b>Nozel</b> melajukan bendalir dengan mengorbankan tekanan dan entalpinya; <b>pembaur</b> memperlahankannya dan menaikkan tekanannya. Roket, enjin jet, hos taman dan peringkat turbin menggunakannya.</p>
      <p>Tiada syaf, jadi <i>Ẇ</i> = 0. Bendalir melaluinya terlalu cepat untuk bertukar banyak haba, jadi <i>Q̇</i> ≈ 0, dan Δpe ≈ 0. Tenaga kinetik ialah intinya, maka ia dikekalkan:</p>
      <div class="eq">${tex(String.raw`h_1 + \frac{V_1^2}{2} = h_2 + \frac{V_2^2}{2}`)}</div>
      <p><b>Contoh.</b> Udara memasuki nozel adiabatik pada ${M.NOZ.T1} K dan ${M.NOZ.V1} m/s dan keluar pada ${M.NOZ.V2} m/s. Dengan Δ<i>h</i> = <i>c</i><sub>p</sub>Δ<i>T</i>, <i>c</i><sub>p</sub> = ${A.cp} kJ/(kg·K):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= T_1 - \frac{V_2^2 - V_1^2}{2c_p} \\ &= ${M.NOZ.T1} - \frac{${M.NOZ.V2}^2 - ${M.NOZ.V1}^2}{2(${Math.round(A.cp * 1000)})} \\ &= ${f(M.NOZ_T2, 1)}\ \text{K}\end{aligned}`)}</div>
      <p>Udara menyejuk sebanyak ${f(M.NOZ.T1 - M.NOZ_T2, 1)} K: entalpinya jatuh sebanyak ${f(M.NOZ_DKE, 1)} kJ/kg yang diperoleh tenaga kinetiknya. (Perhatikan ${A.cp * 1000} dalam J/(kg·K), supaya sepadan dengan m²/s².)</p>
      <p>Nozel subsonik menumpu, seperti di sini. Melebihi laju bunyi, peraturannya berbalik, dan nozel supersonik mesti mencapah, itulah sebabnya nozel roket berbentuk loceng selepas lehernya.</p>`,
    cam: { target: [ST.nozzle - 2.5, -0.3, 0], az: 0, el: 6, dist: 22 }, lit: 'tcurve', look: {}, scene: 'nozzle',
    fig: "Udara melalui nozel",
  },
  {
    kicker: '4.4', title: "Turbin dan pemampat", sub: "kerja melalui syaf",
    body: `
      <p class="lede"><b>Turbin</b> mengeluarkan kerja daripada bendalir yang mengalir melalui bilahnya yang berputar: turbin stim di loji kuasa, turbin gas dalam enjin jet, turbin hidraulik di empangan. <b>Pemampat</b>, <b>pam</b> dan <b>kipas</b> melakukan sebaliknya, memasukkan kerja syaf untuk menaikkan tekanan bendalir.</p>
      <p>Pemindahan haba biasanya kecil berbanding kerja syaf, dan perubahan tenaga kinetik dan tenaga keupayaan juga kecil, jadi bagi satu kilogram</p>
      <div class="eq">${tex(String.raw`w_\text{out} = h_1 - h_2 \qquad w_\text{in} = h_2 - h_1`)}</div>
      <p><b>Contoh: turbin.</b> Stim masuk pada ${T.P1 / 1000} MPa, ${T.T1} °C: jadual panas lampau memberikan <i>h</i><sub>1</sub> = ${M.T_IN.h} kJ/kg. Keluar pada ${T.P2} kPa, kualiti ${T.x2}: <i>h</i><sub>2</sub> = <i>h</i><sub>f</sub> + <i>xh</i><sub>fg</sub> = ${M.T_OUT.hf} + ${T.x2}(${M.T_OUT.hfg}) = ${f(M.H2, 1)} kJ/kg.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w &= ${M.T_IN.h} - ${f(M.H2, 1)} \\ &= ${f(M.W_T, 1)}\ \text{kJ/kg} \\ \dot W &= (${T.m})(${f(M.W_T, 1)}) = ${f(M.POWER * 1000, 0)}\ \text{kW} \\ &= ${f(M.POWER, 2)}\ \text{MW}\end{aligned}`)}</div>
      <p><b>Contoh: pemampat.</b> Udara masuk pada 100 kPa dan ${M.COMP.T1} K dan keluar pada ${M.COMP.T2} K; <i>ṁ</i> = ${M.COMP.m} kg/s. Maka <i>w</i><sub>in</sub> = <i>c</i><sub>p</sub>(<i>T</i><sub>2</sub> − <i>T</i><sub>1</sub>) = (${A.cp})(${M.COMP.T2 - M.COMP.T1}) = ${f(M.W_C, 1)} kJ/kg dan <i>Ẇ</i><sub>in</sub> = ${f(M.POWER_C, 1)} kW.</p>
      <p>Sama ada keadaan keluar itu sebaik yang mungkin ialah soalan hukum kedua (Bab 6, kecekapan isentropik).</p>`,
    cam: { target: [ST.turbine + 0.6, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'shaft', look: {}, scene: 'turbine',
    fig: "Kerja daripada stim",
  },
  {
    kicker: '4.5', title: "Injap pendikit", sub: "penurunan tekanan pada entalpi malar",
    body: `
      <p class="lede"><b>Injap pendikit</b> ialah sebarang sekatan yang menyebabkan tekanan bendalir jatuh mendadak: injap yang separa tertutup, palam berliang, tiub kapilari yang panjang. Ia tidak melakukan kerja, ia kecil dan pantas jadi bertukar haba sedikit sahaja, dan perubahan tenaga kinetik biasanya kecil. Jadi</p>
      <div class="eq">${tex(String.raw`h_2 = h_1`)}</div>
      <p>Bagi gas unggul, <i>h</i> malar bermaksud <i>T</i> malar. Namun bagi cecair yang hampir tepu, penurunan tekanan menyebabkan sebahagiannya mendidih (ia <b>mengewap kilat</b>), dan tenaga untuk mendidihkannya datang daripada bendalir itu sendiri, yang menyejuk dengan mendadak. Setiap peti sejuk dan penyaman udara bergantung pada hal ini.</p>
      <p><b>Contoh.</b> R-134a meninggalkan pemeluwap sebagai cecair tepu pada ${M.THR.P1} kPa (${f(M.THR_T1, 2)} °C, <i>h</i><sub>1</sub> = ${M.THR_H} kJ/kg) dan dipendikit kepada ${M.THR.P2} kPa, dengan <i>T</i><sub>sat</sub> = ${f(M.THR_T2, 2)} °C, <i>h</i><sub>f</sub> = ${M.R120.hf} dan <i>h</i><sub>g</sub> = ${M.R120.hg} kJ/kg:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x_2 &= \frac{h_2 - h_f}{h_g - h_f} \\ &= \frac{${M.THR_H} - ${M.R120.hf}}{${M.R120.hg} - ${M.R120.hf}} = ${f(M.THR_X, 3)}\end{aligned}`)}</div>
      <p>Satu pertiga daripadanya mengewap kilat menjadi wap, dan suhu jatuh sebanyak ${f(M.THR_T1 - M.THR_T2, 1)} K tanpa sebarang haba dikeluarkan. (Entalpi ini menggunakan keadaan rujukan IIR; jadual yang dibina pada rujukan lain menyenaraikan setiap nilai teranjak oleh suatu pemalar, jadi kualitinya tetap sama.)</p>`,
    cam: { target: [ST.valve - 0.6, 0.6, 0], az: 0, el: 6, dist: 25 }, lit: 'temps', look: {}, scene: 'valve',
    fig: "Bahan penyejuk yang dipendikit",
  },
  {
    kicker: '4.6', title: "Kebuk pencampuran dan penukar haba", sub: "lebih daripada satu aliran",
    body: `
      <p class="lede"><b>Kebuk pencampuran</b> menggabungkan beberapa aliran menjadi satu, seperti air panas dan sejuk dalam injap pancuran mandi. Tanpa kerja dan (jika bertebat) tanpa haba, persamaan tenaga menyatakan bahawa entalpi yang mengalir keluar sama dengan entalpi yang mengalir masuk:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m_1h_1 + \dot m_2h_2 &= \dot m_3h_3 \\ \dot m_3 &= \dot m_1 + \dot m_2\end{aligned}`)}</div>
      <p><b>Contoh.</b> Air sejuk pada ${M.MIX.Tc} °C mengalir masuk pada ${M.MIX.mc} kg/s. Berapakah air panas pada ${M.MIX.Th} °C yang menghasilkan aliran ${M.MIX.T3} °C? Bagi air cecair <i>h</i> ≈ <i>c</i><i>T</i> + pemalar, jadi</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m_h(${M.MIX.Th} - ${M.MIX.T3}) &= \dot m_c(${M.MIX.T3} - ${M.MIX.Tc}) \\ \dot m_h &= \frac{(${M.MIX.mc})(${M.MIX.T3 - M.MIX.Tc})}{${M.MIX.Th - M.MIX.T3}} \\ &= ${f(M.MIX_MH, 2)}\ \text{kg/s}\end{aligned}`)}</div>
      <p>dan ${f(M.MIX_M3, 2)} kg/s keluar. Haba yang dilepaskan oleh aliran panas tepat sama dengan haba yang diserap oleh aliran sejuk.</p>
      <p><b>Penukar haba</b> melakukan pertukaran yang sama tanpa pencampuran: aliran-aliran itu melalui dua sisi sebuah dinding. Pilih seluruh penukar sebagai isi padu kawalan dan tiada haba merentasi permukaannya; pilih satu bendalir dan haba melalui dinding itu muncul.</p>
      <p><b>Contoh.</b> ${M.HX.mo} kg/s minyak (<i>c</i> = ${f(M.HX.co, 1)} kJ/(kg·K)) disejukkan daripada ${M.HX.To1} °C kepada ${M.HX.To2} °C oleh air yang dipanaskan daripada ${M.HX.Tw1} °C kepada ${M.HX.Tw2} °C. Minyak melepaskan <i>Q̇</i> = (${M.HX.mo})(${f(M.HX.co, 1)})(${M.HX.To1 - M.HX.To2}) = ${f(M.HX_Q, 0)} kW, jadi air memerlukan <i>ṁ</i> = ${f(M.HX_Q, 0)}/((${M.HX.cw})(${M.HX.Tw2 - M.HX.Tw1})) = ${f(M.HX_MW, 2)} kg/s.</p>`,
    cam: { target: [ST.mixer - 0.4, 0.6, 0], az: 0, el: 6, dist: 25 }, lit: 'mbars', look: {}, scene: 'mixer',
    fig: "Dua aliran menjadi satu",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  turbine: { text: "Stim menolak baris bilah melengkung dan memutarkan rotor. Tekanan dan suhunya jatuh dari satu peringkat ke peringkat seterusnya, jadi bilah semakin panjang ke arah salur keluar.", facts: () => [['in', `${T.P1 / 1000} MPa, ${T.T1} °C`], ['out', `${T.P2} kPa, x = ${T.x2}`]] },
  shaft: { text: "Kerja keluar melalui syaf kepada sebuah penjana. Aliran mantap: kuasa yang sama setiap saat.", facts: () => [['w', `${f(M.W_T, 1)} kJ/kg`], ['Ẇ', `${f(M.POWER, 2)} MW`]] },
  steam: { text: `${T.m} kg stim setiap saat, masuk melalui paip atas dan keluar melalui ekzos. Aliran mantap: jisim yang sama keluar seperti yang masuk.`, facts: () => [['ṁ', `${T.m} kg/s`]] },
  cs: { text: "Permukaan kawalan, dilukis di sekeliling turbin. Jisim merentasinya pada salur masuk dan salur keluar; kerja merentasinya di tempat syaf melaluinya.", facts: () => [['crossing', "jisim, kerja"]] },
  hbars: { text: "Setiap kilogram membawa h₁ masuk dan membawa h₂ keluar. Tanpa kehilangan haba dan dengan perubahan kecil pada laju dan ketinggian, perbezaannya ialah kerja syaf.", facts: () => [['h₁', `${M.T_IN.h} kJ/kg`], ['h₂', `${f(M.H2, 1)} kJ/kg`], ["w = h₁ − h₂", `${f(M.W_T, 1)} kJ/kg`]] },
  pipe: { text: "Paip yang menyempit kepada separuh garis pusatnya: satu perempat luas.", facts: () => [['A₁', `${f(M.area(M.PIPE.d1) * 1e4, 3)} cm²`], ['A₂', `${f(M.area(M.PIPE.d2) * 1e4, 3)} cm²`]] },
  water: { text: "Air mengalir dengan mantap. Antara manik yang berjiran, jisimnya sama di mana-mana; manik merenggang di tempat air menjadi laju.", facts: () => [['ṁ', `${f(M.MDOT, 3)} kg/s`], ['V̇', `${f(M.VDOT * 1000, 3)} L/s`]] },
  sections: { text: "Dua keratan rentas. Setiap saat jisim yang sama merentasi setiap satu: ρV₁A₁ = ρV₂A₂.", facts: () => [['V₁', `${f(M.PIPE.V1, 1)} m/s`], ['V₂', `${f(M.V2, 1)} m/s`]] },
  inlet: { text: "Paip yang menuju ke isi padu kawalan, penuh dengan bendalir pada tekanan P.", facts: () => [['P', "tekanan bendalir pada salur masuk"]] },
  cvbox: { text: "Peranti yang dimasuki bendalir, di dalam permukaan kawalannya.", facts: () => [['boundary', "tetap dalam ruang"]] },
  plug: { text: "Seketul bendalir, hampir merentasi permukaan kawalan. Ia membawa u, ke dan pe bersamanya, dan ditolak masuk oleh bendalir di belakangnya.", facts: () => [["tenaga yang dibawanya", "u + Pv + V²/2 + gz = h + V²/2 + gz"]] },
  imagpiston: { text: "Bendalir di hulu bertindak seperti omboh yang menolak seketul bendalir itu masuk, dengan daya PA sepanjang panjang ketulan itu: kerja PV.", facts: () => [["kerja aliran", "Pv setiap kg"], ["udara pada 300 K", `${f(M.FLOWWORK, 1)} kJ/kg`]] },
  nozzle: { text: "Nozel adiabatik: tiada kerja, tiada haba. Entalpi jatuh apabila tenaga kinetik naik.", facts: () => [["T₁ → T₂", `${M.NOZ.T1} → ${f(M.NOZ_T2, 1)} K`], ["V₁ → V₂", `${M.NOZ.V1} → ${M.NOZ.V2} m/s`]] },
  jet: { text: "Udara menjadi laju apabila nozel menyempit; manik merenggang.", facts: () => [["Δke", `${f(M.NOZ_DKE, 1)} kJ/kg`]] },
  vcurve: { text: "Laju udara di sepanjang nozel.", facts: () => [['inlet', `${M.NOZ.V1} m/s`], ['exit', `${M.NOZ.V2} m/s`]] },
  tcurve: { text: "Suhu udara di sepanjang nozel, jatuh apabila laju naik: c_pΔT = −Δ(V²/2).", facts: () => [['inlet', `${M.NOZ.T1} K`], ['exit', `${f(M.NOZ_T2, 1)} K`]] },
  valve: { text: "Sebuah injap separa tertutup. Bahan penyejuk terhimpit melaluinya, kehilangan tekanan tanpa melakukan kerja atau bertukar haba.", facts: () => [['P', `${M.THR.P1} → ${M.THR.P2} kPa`], ['h', 'unchanged']] },
  r134a: { text: "Cecair tepu masuk. Selepas injap, tekanannya di bawah tepu, jadi sebahagiannya mengewap kilat menjadi wap.", facts: () => [['x₂', f(M.THR_X, 3)]] },
  temps: { text: "Suhu pada setiap sisi. Wap yang terbentuk mengambil haba pengewapannya daripada bendalir yang selebihnya.", facts: () => [['T₁', `${f(M.THR_T1, 2)} °C`], ['T₂', `${f(M.THR_T2, 2)} °C`]] },
  chamber: { text: "Sebuah kebuk bertebat tempat dua aliran bercampur. Tiada kerja dan tiada haba: entalpi masuk sama dengan entalpi keluar.", facts: () => [['outlet', `${M.MIX.T3} °C`]] },
  cold: { text: "Aliran sejuk.", facts: () => [['ṁ', `${M.MIX.mc} kg/s`], ['T', `${M.MIX.Tc} °C`]] },
  hot: { text: "Aliran panas, bersaiz supaya campuran itu menjadi 40 °C.", facts: () => [['ṁ', `${f(M.MIX_MH, 2)} kg/s`], ['T', `${M.MIX.Th} °C`]] },
  mixed: { text: "Aliran bercampur: jumlah kedua-dua aliran, antara suhu kedua-duanya.", facts: () => [['ṁ', `${f(M.MIX_M3, 2)} kg/s`], ['T', `${M.MIX.T3} °C`]] },
  mbars: { text: "Aliran jisim dalam setiap aliran: salur keluar membawa jumlahnya.", facts: () => [["sejuk + panas", `${M.MIX.mc} + ${f(M.MIX_MH, 2)} = ${f(M.MIX_M3, 2)} kg/s`]] },
};
