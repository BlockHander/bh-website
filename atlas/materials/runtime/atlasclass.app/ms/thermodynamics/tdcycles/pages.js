// The chapter, page by page (engineering thermodynamics, chapter 7: power and refrigeration cycles): text on the left,
// and for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.AIR, O = M.OT_S, D = M.DI_S, K0 = M.K0;
const RK_CARNOT = 1 - (M.RK_T1 + K0) / (M.RK.T3 + K0);
const VC_CARNOT = 1 / ((M.VC_T3 + K0) / (M.VC_T1 + K0) - 1);
const OT_MEP = M.OT_W / (O[0].v - O[1].v);

export const PAGES = [
  {
    kicker: "Bab 7", title: "Kitaran kuasa dan penyejukan", sub: "mesin yang menggerakkan dunia",
    body: `
      <p class="lede">Hampir semua elektrik dunia datang daripada bendalir kerja yang dibawa mengelilingi satu kitar: air dan stim dalam loji arang batu, nuklear dan terma suria, udara dan gas pembakaran dalam turbin gas. Enjin kereta menjalankan satu kitar dalam setiap silinder beribu-ribu kali seminit. Peti sejuk dan penyaman udara menjalankannya secara songsang.</p>
      <p>Bab-bab sebelum ini membekalkan setiap alat: jadual sifat, hukum pertama bagi setiap peranti, dan had hukum kedua. Bab ini menyatukan semuanya bagi <b>kitar unggul</b> yang klasik, setiap satunya model yang ketakbolehbalikannya dibuang supaya analisisnya mudah dan pengajarannya jelas:</p>
      <ul><li>kitar <b>Otto</b> dan <b>Diesel</b> bagi enjin omboh;</li><li>kitar <b>Brayton</b> bagi turbin gas;</li><li>kitar <b>Rankine</b> bagi loji kuasa stim, dilukis dalam rajah;</li><li>kitar <b>penyejukan mampatan wap</b>.</li></ul>
      <p>Bagi setiap satu, soalannya sama: berapa banyak haba masuk, berapa banyak kerja keluar, dan apa yang menentukan kecekapan.</p>`,
    cam: { target: [ST.rankine - 6.8, 0, 0], az: 0, el: 5, dist: 30 }, lit: 'plant', look: {}, scene: 'rankine',
    fig: "Sebuah loji kuasa stim",
  },
  {
    kicker: '7.1', title: "Kitar Otto", sub: "enjin pencucuhan bunga api yang unggul",
    body: `
      <p class="lede">Enjin sebenar membakar bahan api dalam udara dan membuang hasilnya; <b>andaian piawai udara</b> menggantikannya dengan jisim udara yang tetap, sejenis gas unggul, yang dibawa mengelilingi satu kitar tertutup yang proses-prosesnya boleh balik secara dalaman, dengan pembakaran dimodelkan sebagai haba masuk dan ekzos sebagai haba keluar. Di sini haba tentu adalah malar, pada suhu bilik (<i>c</i><sub>v</sub> = ${A.cv}, <i>k</i> = ${A.k}).</p>
      <p>Dalam enjin petrol, bunga api menyala begitu cepat sehingga haba masuk pada isi padu yang hampir malar. <b>Kitar Otto</b>:</p>
      <ol><li><b>1→2</b> mampatan isentropik;</li><li><b>2→3</b> haba masuk pada isi padu malar;</li><li><b>3→4</b> pengembangan isentropik, lejang kuasa;</li><li><b>4→1</b> haba keluar pada isi padu malar.</li></ol>
      <p>Kecekapannya bergantung hanya pada <b>nisbah mampatan</b> <i>r</i> = <i>v</i><sub>1</sub>/<i>v</i><sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Otto} = 1 - \frac{1}{r^{\,k-1}}`)}</div>
      <p><b>Contoh.</b> <i>r</i> = ${M.OT.r}, udara pada ${M.OT.P1} kPa dan ${M.OT.T1} K pada permulaan mampatan, ${M.OT.qin} kJ/kg ditambah.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.OT.T1}(${M.OT.r})^{0.4} = ${f(O[1].T, 1)}\ \text{K} \\ T_3 &= T_2 + \frac{${M.OT.qin}}{${A.cv}} = ${f(O[2].T, 0)}\ \text{K} \\ T_4 &= T_3 / ${M.OT.r}^{0.4} = ${f(O[3].T, 1)}\ \text{K} \\ q_\text{out} &= c_v(T_4 - T_1) = ${f(M.OT_QOUT, 1)}\ \text{kJ/kg} \\ \eta &= 1 - \frac{${f(M.OT_QOUT, 1)}}{${M.OT.qin}} = ${f(100 * M.OT_ETA, 1)}\%\end{aligned}`)}</div>
      <p>seperti yang diramalkan oleh 1 − 1/${M.OT.r}<sup>0.4</sup>. Tekanan puncaknya ialah ${f(O[2].P / 1000, 2)} MPa. <b>Tekanan efektif min</b>, iaitu tekanan mantap yang memberikan kerja yang sama dalam satu lejang, ialah <i>w</i>/(<i>v</i><sub>1</sub> − <i>v</i><sub>2</sub>) = ${f(OT_MEP, 0)} kPa.</p>
      <p><i>r</i> yang lebih tinggi bermaksud kecekapan yang lebih tinggi, tetapi campuran bahan api–udara kemudian menyala sendiri sebelum bunga api (<b>ketukan</b>), yang mengehadkan enjin petrol kepada sekitar 8 hingga 12.</p>`,
    cam: { target: [ST.otto - 2.25, -0.3, 0], az: 0, el: 5, dist: 38 }, lit: 'otLoop', look: {}, scene: 'otto',
    fig: "Kitar Otto",
  },
  {
    kicker: '7.2', title: "Kitar Diesel", sub: "pencucuhan mampatan",
    body: `
      <p class="lede">Enjin diesel memampatkan udara sahaja, sehingga begitu panas sehingga bahan api yang disembur pada puncak lejang menyala dengan sendirinya. Bahan api terbakar apabila omboh mula turun, jadi dalam <b>kitar Diesel</b> yang unggul, haba masuk pada <b>tekanan malar</b>; tiga fasa yang lain sama seperti dalam kitar Otto.</p>
      <p>Dengan <b>nisbah potong-henti</b> <i>r</i><sub>c</sub> = <i>v</i><sub>3</sub>/<i>v</i><sub>2</sub>, iaitu sejauh mana omboh bergerak semasa bahan api terbakar:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Diesel} = 1 - \frac{r_c^{\,k} - 1}{k\,(r_c - 1)\,r^{\,k-1}}`)}</div>
      <p>Faktor terakhir sentiasa melebihi 1, jadi pada <i>r</i> yang sama, kitar Diesel kurang cekap daripada kitar Otto. Tetapi tanpa ketukan untuk dibimbangkan, diesel beroperasi pada <i>r</i> = 12 hingga 24, dan akhirnya lebih cekap.</p>
      <p><b>Contoh.</b> <i>r</i> = ${M.DI.r}, <i>r</i><sub>c</sub> = ${M.DI.rc}, bermula pada ${M.DI.P1} kPa dan ${M.DI.T1} K.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.DI.T1}(${M.DI.r})^{0.4} = ${f(D[1].T, 1)}\ \text{K} \\ T_3 &= r_c T_2 = ${f(D[2].T, 1)}\ \text{K} \\ q_\text{in} &= c_p(T_3 - T_2) = ${f(M.DI_QIN, 1)}\ \text{kJ/kg} \\ T_4 &= T_3 (r_c/r)^{0.4} = ${f(D[3].T, 1)}\ \text{K} \\ q_\text{out} &= c_v(T_4 - T_1) = ${f(M.DI_QOUT, 1)}\ \text{kJ/kg} \\ \eta &= 1 - \frac{${f(M.DI_QOUT, 1)}}{${f(M.DI_QIN, 1)}} = ${f(100 * M.DI_ETA, 1)}\%\end{aligned}`)}</div>
      <p>Rumus itu memberikan ${f(100 * M.etaDiesel(M.DI.r, M.DI.rc), 1)}% yang sama. Tekanan di puncak ialah ${f(D[1].P / 1000, 2)} MPa, dan kekal di situ semasa bahan api terbakar.</p>`,
    cam: { target: [ST.diesel - 2.25, -0.3, 0], az: 0, el: 5, dist: 38 }, lit: 'diLoop', look: {}, scene: 'diesel',
    fig: "Kitar Diesel",
  },
  {
    kicker: '7.3', title: "Kitar Brayton", sub: "turbin gas dan enjin jet",
    body: `
      <p class="lede">Turbin gas ialah mesin aliran mantap: pemampat memampatkan udara, bahan api terbakar di dalamnya dalam kebuk pembakaran, dan gas panas mengembang melalui turbin yang memacu pemampat dan, melalui syaf yang sama, sebuah penjana atau kipas. Modelkan gelung terbuka itu sebagai gelung tertutup dan anda mendapat <b>kitar Brayton</b> yang unggul:</p>
      <ol><li><b>1→2</b> mampatan isentropik;</li><li><b>2→3</b> haba masuk pada tekanan malar;</li><li><b>3→4</b> pengembangan isentropik;</li><li><b>4→1</b> haba keluar pada tekanan malar.</li></ol>
      <p>Dengan <b>nisbah tekanan</b> <i>r</i><sub>p</sub> = <i>P</i><sub>2</sub>/<i>P</i><sub>1</sub>:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Brayton} = 1 - \frac{1}{r_p^{\,(k-1)/k}}`)}</div>
      <p><b>Contoh.</b> <i>r</i><sub>p</sub> = ${M.BR.rp}, udara masuk pada ${M.BR.T1} K, salur masuk turbin ${M.BR.T3} K. Setiap peranti ialah peranti aliran mantap daripada bab 4 dengan <i>w</i> = Δ<i>h</i> = <i>c</i><sub>p</sub>Δ<i>T</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.BR.T1}(${M.BR.rp})^{0.4/1.4} = ${f(M.BR_T2, 1)}\ \text{K} \\ T_4 &= ${M.BR.T3}/(${M.BR.rp})^{0.4/1.4} = ${f(M.BR_T4, 1)}\ \text{K} \\ w_C &= c_p(T_2 - T_1) = ${f(M.BR_WC, 1)}\ \text{kJ/kg} \\ w_T &= c_p(T_3 - T_4) = ${f(M.BR_WT, 1)}\ \text{kJ/kg} \\ w_\text{net} &= w_T - w_C = ${f(M.BR_W, 1)}\ \text{kJ/kg} \\ q_\text{in} &= c_p(T_3 - T_2) = ${f(M.BR_QIN, 1)}\ \text{kJ/kg} \\ \eta &= ${f(M.BR_W, 1)}/${f(M.BR_QIN, 1)} = ${f(100 * M.BR_ETA, 1)}\%\end{aligned}`)}</div>
      <p>Dengan ${M.BR.m} kg/s udara, loji itu menghasilkan ${f(M.BR_POWER, 2)} MW. Perhatikan <b>nisbah kerja balik</b>, <i>w</i><sub>C</sub>/<i>w</i><sub>T</sub> = ${f(100 * M.BR_BWR, 1)}%: hampir separuh daripada apa yang dihasilkan turbin terus kembali kepada pemampat. Pam loji stim hanya mengambil sebahagian kecil satu peratus. Itulah sebabnya turbin gas memerlukan pemampat dan turbin yang sangat cekap, dan mengapa ia tidak praktikal sehingga kedua-duanya wujud.</p>`,
    cam: { target: [ST.brayton - 1.5, 0, 0], az: 0, el: 8, dist: 42 }, lit: 'bwork', look: {}, scene: 'brayton',
    fig: "Sebuah turbin gas",
  },
  {
    kicker: '7.4', title: "Kitar Rankine", sub: "loji kuasa stim yang unggul",
    body: `
      <p class="lede">Loji stim mengepam air cecair ke tekanan tinggi, mendidih dan memanaslampaukannya, mengembangkan stim melalui turbin dan memeluwapkannya kembali menjadi cecair. Mengepam cecair hampir tidak memerlukan kerja, dan inilah kelebihan besar kitar wap. <b>Kitar Rankine</b> yang unggul:</p>
      <ol><li><b>1→2</b> pengepaman isentropik;</li><li><b>2→3</b> haba masuk pada tekanan malar dalam dandang;</li><li><b>3→4</b> pengembangan isentropik dalam turbin;</li><li><b>4→1</b> haba keluar pada tekanan malar dalam pemeluwap.</li></ol>
      <p><b>Contoh.</b> Stim memasuki turbin pada ${M.RK.PH / 1000} MPa dan ${M.RK.T3} °C; pemeluwap berada pada ${M.RK.PL} kPa. Daripada jadual: <i>h</i><sub>1</sub> = ${f(M.RK_H1, 2)}, <i>h</i><sub>3</sub> = ${f(M.RK_H3, 1)} kJ/kg, <i>s</i><sub>3</sub> = ${M.RK_S3} kJ/(kg·K).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_P &= v_1(P_2 - P_1) \\ &= (0.00101)(${M.RK.PH} - ${M.RK.PL}) \\ &= ${f(M.RK_WP, 2)}\ \text{kJ/kg} \\ x_4 &= \frac{s_3 - s_f}{s_{fg}} \\ &= \frac{${M.RK_S3} - 0.6492}{7.4996} = ${f(M.RK_X4, 4)} \\ h_4 &= 191.81 + (${f(M.RK_X4, 4)})(2392.1) \\ &= ${f(M.RK_H4, 1)}\ \text{kJ/kg} \\ q_\text{in} &= h_3 - h_2 = ${f(M.RK_QIN, 1)}\ \text{kJ/kg} \\ w_T &= h_3 - h_4 = ${f(M.RK_WT, 1)}\ \text{kJ/kg} \\ \eta &= \frac{w_T - w_P}{q_\text{in}} = \frac{${f(M.RK_W, 1)}}{${f(M.RK_QIN, 1)}} = ${f(100 * M.RK_ETA, 1)}\%\end{aligned}`)}</div>
      <p>Pada ${M.RK.m} kg/s, itu ialah ${f(M.RK_POWER, 1)} MW. Enjin Carnot antara suhu atas dan suhu bawah yang sama akan mencapai ${f(100 * RK_CARNOT, 1)}%: kebanyakan haba masuk semasa air masih jauh di bawah ${M.RK.T3} °C.</p>
      <p>Loji sebenar meningkatkan kecekapan dengan <b>merendahkan tekanan pemeluwap</b>, <b>menaikkan tekanan dandang dan suhu panas lampau</b>, <b>memanaskan semula</b> stim di pertengahan turbin, dan <b>penjanaan semula</b>: memanaskan awal air suapan dengan stim yang disadap daripada turbin. Kualiti keluar juga penting: di bawah sekitar 90%, titisan air menghakis bilah turbin yang terakhir.</p>`,
    cam: { target: [ST.rankine - 3.6, -0.2, 0], az: 0, el: 5, dist: 47 }, lit: 'rcycle', look: {}, scene: 'rankine',
    fig: "Kitar Rankine",
  },
  {
    kicker: '7.5', title: "Penyejukan mampatan wap", sub: "kitar dalam setiap peti sejuk",
    body: `
      <p class="lede">Songsangkan kitar kuasa wap dan gantikan turbin dengan injap yang murah, dan anda mendapat <b>kitar penyejukan mampatan wap yang unggul</b>, kitar yang terdapat dalam hampir setiap peti sejuk, penyaman udara dan pam haba:</p>
      <ol><li><b>1→2</b> wap tepu dimampatkan secara isentropik dan keluar sebagai wap panas lampau;</li><li><b>2→3</b> ia memeluwap pada tekanan malar, membuang haba ke bilik;</li><li><b>3→4</b> cecair itu <b>dipendikit</b> melalui injap pengembangan, <i>h</i><sub>4</sub> = <i>h</i><sub>3</sub>, jatuh menjadi campuran cecair–wap yang sejuk;</li><li><b>4→1</b> ia mengewap pada tekanan malar, mengambil haba daripada ruang yang sejuk.</li></ol>
      <p><b>Contoh.</b> R-134a antara ${M.VC.PL / 1000} dan ${M.VC.PH / 1000} MPa pada ${M.VC.m} kg/s. Daripada jadual R-134a: <i>h</i><sub>1</sub> = <i>h</i><sub>g</sub> pada ${M.VC.PL / 1000} MPa = ${M.VC_H1} kJ/kg; pada ${M.VC.PH / 1000} MPa dengan <i>s</i><sub>2</sub> = <i>s</i><sub>1</sub>, <i>h</i><sub>2</sub> = ${M.VC_H2} kJ/kg; <i>h</i><sub>3</sub> = <i>h</i><sub>f</sub> pada ${M.VC.PH / 1000} MPa = ${M.VC_H3} kJ/kg = <i>h</i><sub>4</sub>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot Q_L &= \dot m (h_1 - h_4) \\ &= ${M.VC.m}(${f(M.VC_H1 - M.VC_H4, 2)}) = ${f(M.VC_QL, 2)}\ \text{kW} \\ \dot W_\text{in} &= \dot m (h_2 - h_1) \\ &= ${M.VC.m}(${f(M.VC_H2 - M.VC_H1, 2)}) = ${f(M.VC_W, 2)}\ \text{kW} \\ \dot Q_H &= \dot m (h_2 - h_3) = ${f(M.VC_QH, 2)}\ \text{kW} \\ \text{COP}_R &= \frac{${f(M.VC_QL, 2)}}{${f(M.VC_W, 2)}} = ${f(M.VC_COP, 2)}\end{aligned}`)}</div>
      <p>Peti sejuk boleh balik antara suhu bahan penyejuk itu sendiri, ${f(M.VC_T1, 1)} °C dan ${f(M.VC_T3, 1)} °C, akan mencapai ${f(VC_CARNOT, 2)}. Pendikit dan wap panas lampau yang keluar daripada pemampat ialah tempat kitar unggul itu kalah kepada Carnot; pendikit itu dikekalkan kerana turbin untuk mendapatkan semula kerja yang sedikit itu akan menelan kos yang jauh lebih banyak daripada yang dijimatkan.</p>
      <p>Entalpi di sini menggunakan rujukan IIR (<i>h</i> = 200 kJ/kg bagi cecair tepu pada 0 °C). Jadual pada rujukan lain menganjakkan setiap <i>h</i> dengan pemalar yang sama, jadi setiap perbezaan di atas tidak berubah.</p>`,
    cam: { target: [ST.vcr - 3.1, -0.2, 0], az: 0, el: 6, dist: 40 }, lit: 'vbars', look: {}, scene: 'vcr',
    fig: "Kitar sebuah peti sejuk",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const pvPlates = (key, S, legs, run, extra) => ({
  [`${key}Gas`]: { text: "Satu kilogram udara mewakili campuran bahan api–udara dan ekzos: model piawai udara.", facts: s => { const st = M.cycleAt(legs, s.c, run); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`], ['v', `${f(st.v, 3)} m³/kg`]]; } },
  [`${key}Piston`]: { text: "Omboh bergerak antara pusat mati bawah (isi padu terbesar) dan pusat mati atas (terkecil).", facts: () => [["v₁ / v₂", f(S[0].v / S[1].v, 0)]] },
  [`${key}Heat`]: { text: "Haba masuk, mewakili pembakaran; haba keluar, mewakili ekzos.", facts: s => [['now', ['compressing', "haba masuk", 'expanding', "haba keluar"][M.cycleAt(legs, s.c, run).i]]] },
  [`${key}Work`]: { text: "Luas yang dikelilingi gelung pada rajah P–v ialah kerja bersih bagi setiap kitar.", facts: () => extra.work },
  [`${key}Now`]: { text: "Keadaan sekarang, mengikut arah jam.", facts: s => { const st = M.cycleAt(legs, s.c, run); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`]]; } },
  [`${key}Loop`]: { text: extra.loop, facts: () => S.map((st, i) => [`state ${i + 1}`, `${st.T.toFixed(0)} K, ${st.P.toFixed(0)} kPa`]) },
});

export const PLATES = {
  ...pvPlates('ot', O, M.OT_LEGS, M.OT.run, { loop: "Kitar Otto: mampatan, haba masuk pada isi padu malar, pengembangan, haba keluar pada isi padu malar.", work: [['w_net', `${f(M.OT_W, 1)} kJ/kg`], ['η', `${f(100 * M.OT_ETA, 1)}%`]] }),
  ...pvPlates('di', D, M.DI_LEGS, M.DI.run, { loop: "Kitar Diesel: seperti kitar Otto, tetapi haba masuk pada tekanan malar.", work: [['w_net', `${f(M.DI_W, 1)} kJ/kg`], ['η', `${f(100 * M.DI_ETA, 1)}%`]] }),
  compressor: { text: "Pemampat paksi yang menaikkan tekanan sepuluh kali ganda. Unggulnya isentropik.", facts: () => [['T₂', `${f(M.BR_T2, 1)} K`], ['w_C', `${f(M.BR_WC, 1)} kJ/kg`]] },
  combustor: { text: "Bahan api terbakar dalam udara termampat pada tekanan yang hampir malar.", facts: () => [['q_in', `${f(M.BR_QIN, 1)} kJ/kg`], ['T₃', `${M.BR.T3} K`]] },
  turbine: { text: "Gas panas mengembang melalui turbin kembali ke tekanan atmosfera.", facts: () => [['T₄', `${f(M.BR_T4, 1)} K`], ['w_T', `${f(M.BR_WT, 1)} kJ/kg`]] },
  shaft: { text: "Satu syaf: turbin memacu pemampat, dan bakinya memacu penjana.", facts: () => [["nisbah kerja balik", `${f(100 * M.BR_BWR, 1)}%`], ["kuasa bersih", `${f(M.BR_POWER, 2)} MW`]] },
  airflow: { text: "Udara disedut masuk, dimampatkan, dipanaskan dan dikeluarkan. Kitar unggul menutup gelung dengan penolakan haba pada tekanan malar.", facts: () => [['ṁ', `${M.BR.m} kg/s`]] },
  bwork: { text: "Kerja turbin, kerja pemampat (diambil kembali daripada turbin) dan kerja bersih yang berbaki.", facts: () => [['w_T', `${f(M.BR_WT, 1)}`], ['w_C', `${f(M.BR_WC, 1)}`], ['w_net', `${f(M.BR_W, 1)} kJ/kg`]] },
  plant: { text: "Loji kuasa stim sebagai satu gelung: air yang sama berputar-putar.", facts: () => [['ṁ', `${M.RK.m} kg/s`], ["kuasa bersih", `${f(M.RK_POWER, 1)} MW`]] },
  boiler: { text: "Dandang memanaskan cecair termampat, mendidihkannya dan memanaslampaukan stim, semuanya pada 3 MPa.", facts: () => [['q_in', `${f(M.RK_QIN, 1)} kJ/kg`], ["mendidih pada", `${M.RK_TB} °C`]] },
  rturbine: { text: "Turbin mengembangkan stim ke tekanan pemeluwap, secara unggul pada entropi malar.", facts: () => [['w_T', `${f(M.RK_WT, 1)} kJ/kg`], ["kualiti keluar", f(M.RK_X4, 4)]] },
  condenser: { text: "Pemeluwap menukar ekzos lembap kembali menjadi cecair, membuang haba kepada air penyejuk.", facts: () => [['q_out', `${f(M.RK_QOUT, 1)} kJ/kg`], ['T', `${f(M.RK_T1, 2)} °C`]] },
  pump: { text: "Pam menaikkan cecair ke tekanan dandang. Isi padu cecair yang kecil menjadikan ini murah.", facts: () => [['w_P', `${f(M.RK_WP, 2)} kJ/kg`]] },
  rflows: { text: "Haba masuk di dandang, kerja keluar di turbin, haba keluar di pemeluwap, sedikit kerja masuk di pam.", facts: () => [['η', `${f(100 * M.RK_ETA, 1)}%`]] },
  rdome: { text: "Rajah T–s air, dengan suhu dalam kelvin.", facts: () => [["titik genting", "647.1 K"]] },
  rcycle: { text: "Kitar Rankine yang unggul pada T–s. Fasa pam terlalu pendek untuk dilihat; pemanasan mengikut garis cecair, pendidihan merentasi kubah, pemanasan lampau mendaki isobar 3 MPa, dan turbin jatuh lurus ke bawah.", facts: () => [['η', `${f(100 * M.RK_ETA, 1)}%`], ["Carnot, julat T yang sama", `${f(100 * RK_CARNOT, 1)}%`]] },
  rnow: { text: "Air sekarang, sekali mengelilingi kitar.", facts: () => [['loop', "pam → dandang → turbin → pemeluwap"]] },
  vloop: { text: "R-134a beredar melalui empat komponen.", facts: () => [['ṁ', `${M.VC.m} kg/s`]] },
  vcomp: { text: "Pemampat mengambil wap tepu dan menghantar wap panas lampau pada tekanan pemeluwap.", facts: () => [["h₁ → h₂", `${M.VC_H1} → ${M.VC_H2} kJ/kg`], ['Ẇ', `${f(M.VC_W, 2)} kW`]] },
  vcond: { text: "Gegelung pemeluwap, biasanya di belakang peti sejuk, membuang haba ke dapur.", facts: () => [['Q̇_H', `${f(M.VC_QH, 2)} kW`]] },
  valve: { text: "Injap pengembangan atau tiub kapilari: satu pendikit, jadi entalpi tidak berubah manakala tekanan dan suhu jatuh.", facts: () => [['h', `${M.VC_H3} kJ/kg`], ["kualiti selepas itu", f(M.VC_X4, 3)]] },
  vevap: { text: "Penyejat, di dalam ruang sejuk: bahan penyejuk mendidih, menyerap haba.", facts: () => [['Q̇_L', `${f(M.VC_QL, 2)} kW`], ['T', `${f(M.VC_T1, 2)} °C`]] },
  vbars: { text: "Haba yang dikeluarkan tambah kuasa pemampat sama dengan haba yang dibuang.", facts: () => [['COP_R', f(M.VC_COP, 2)], ["Had Carnot", f(VC_CARNOT, 2)]] },
};
