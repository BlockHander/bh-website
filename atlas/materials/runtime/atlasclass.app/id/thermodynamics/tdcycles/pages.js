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
    kicker: "Bab 7", title: "Siklus daya dan pendinginan", sub: "mesin yang menggerakkan dunia",
    body: `
      <p class="lede">Hampir semua listrik di dunia berasal dari fluida kerja yang dibawa mengelilingi satu siklus: air dan uap di pembangkit batu bara, nuklir, dan termal surya, udara dan gas pembakaran di turbin gas. Mesin mobil menjalankan satu siklus di tiap silinder ribuan kali per menit. Kulkas dan pendingin ruangan menjalankannya secara terbalik.</p>
      <p>Bab-bab sebelumnya menyediakan semua alatnya: tabel sifat, hukum pertama untuk tiap peralatan, dan batas-batas dari hukum kedua. Bab ini menyatukannya untuk <b>siklus ideal</b> klasik, masing-masing sebuah model dengan ketakterbalikan yang dihilangkan sehingga analisisnya sederhana dan pelajarannya jelas:</p>
      <ul><li>siklus <b>Otto</b> dan <b>Diesel</b> pada mesin torak;</li><li>siklus <b>Brayton</b> pada turbin gas;</li><li>siklus <b>Rankine</b> pada pembangkit listrik tenaga uap, yang digambar pada gambar;</li><li>siklus <b>refrigerasi kompresi uap</b>.</li></ul>
      <p>Untuk masing-masing, pertanyaannya sama: berapa banyak kalor yang masuk, berapa banyak kerja yang keluar, dan apa yang menentukan efisiensinya.</p>`,
    cam: { target: [ST.rankine - 6.8, 0, 0], az: 0, el: 5, dist: 30 }, lit: 'plant', look: {}, scene: 'rankine',
    fig: "Pembangkit listrik tenaga uap",
  },
  {
    kicker: '7.1', title: "Siklus Otto", sub: "mesin pengapian busi yang ideal",
    body: `
      <p class="lede">Mesin sungguhan membakar bahan bakar di dalam udara dan membuang hasil pembakarannya; <b>asumsi udara standar</b> menggantinya dengan massa udara tetap, sebuah gas ideal, yang dibawa mengelilingi siklus tertutup dari proses-proses yang secara internal reversibel, dengan pembakaran dimodelkan sebagai kalor masuk dan gas buang sebagai kalor keluar. Di sini kalor jenis dianggap konstan, pada suhu ruangan (<i>c</i><sub>v</sub> = ${A.cv}, <i>k</i> = ${A.k}).</p>
      <p>Pada mesin bensin, busi memercikkan api begitu cepat sehingga kalor masuk pada volume yang hampir konstan. <b>Siklus Otto</b>:</p>
      <ol><li><b>1→2</b> kompresi isentropik;</li><li><b>2→3</b> kalor masuk pada volume konstan;</li><li><b>3→4</b> ekspansi isentropik, langkah daya;</li><li><b>4→1</b> kalor keluar pada volume konstan.</li></ol>
      <p>Efisiensinya hanya bergantung pada <b>rasio kompresi</b> <i>r</i> = <i>v</i><sub>1</sub>/<i>v</i><sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Otto} = 1 - \frac{1}{r^{\,k-1}}`)}</div>
      <p><b>Contoh.</b> <i>r</i> = ${M.OT.r}, udara pada ${M.OT.P1} kPa dan ${M.OT.T1} K di awal kompresi, ${M.OT.qin} kJ/kg ditambahkan.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.OT.T1}(${M.OT.r})^{0.4} = ${f(O[1].T, 1)}\ \text{K} \\ T_3 &= T_2 + \frac{${M.OT.qin}}{${A.cv}} = ${f(O[2].T, 0)}\ \text{K} \\ T_4 &= T_3 / ${M.OT.r}^{0.4} = ${f(O[3].T, 1)}\ \text{K} \\ q_\text{out} &= c_v(T_4 - T_1) = ${f(M.OT_QOUT, 1)}\ \text{kJ/kg} \\ \eta &= 1 - \frac{${f(M.OT_QOUT, 1)}}{${M.OT.qin}} = ${f(100 * M.OT_ETA, 1)}\%\end{aligned}`)}</div>
      <p>seperti yang diprediksi 1 − 1/${M.OT.r}<sup>0.4</sup>. Tekanan puncaknya ${f(O[2].P / 1000, 2)} MPa. <b>Tekanan efektif rata-rata</b>, yaitu tekanan tetap yang memberikan kerja sama selama satu langkah, adalah <i>w</i>/(<i>v</i><sub>1</sub> − <i>v</i><sub>2</sub>) = ${f(OT_MEP, 0)} kPa.</p>
      <p><i>r</i> yang lebih tinggi berarti efisiensi yang lebih tinggi, tetapi campuran bahan bakar dan udara kemudian menyala sendiri sebelum percikan busi (<b>ketukan</b>), yang membatasi mesin bensin pada sekitar 8 sampai 12.</p>`,
    cam: { target: [ST.otto - 2.25, -0.3, 0], az: 0, el: 5, dist: 38 }, lit: 'otLoop', look: {}, scene: 'otto',
    fig: "Siklus Otto",
  },
  {
    kicker: '7.2', title: "Siklus Diesel", sub: "penyalaan oleh kompresi",
    body: `
      <p class="lede">Mesin diesel hanya memampatkan udara, sampai begitu panas sehingga bahan bakar yang disemprotkan di puncak langkah menyala sendiri. Bahan bakar terbakar saat torak mulai turun, sehingga pada <b>siklus Diesel</b> ideal kalor masuk pada <b>tekanan konstan</b>; tiga langkah lainnya sama seperti pada siklus Otto.</p>
      <p>Dengan <b>rasio cutoff</b> <i>r</i><sub>c</sub> = <i>v</i><sub>3</sub>/<i>v</i><sub>2</sub>, yaitu seberapa jauh torak bergerak selama bahan bakar terbakar:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Diesel} = 1 - \frac{r_c^{\,k} - 1}{k\,(r_c - 1)\,r^{\,k-1}}`)}</div>
      <p>Faktor terakhir selalu lebih dari 1, jadi pada <i>r</i> yang sama siklus Diesel kurang efisien daripada siklus Otto. Tetapi karena tidak perlu takut pada ketukan, diesel bekerja pada <i>r</i> = 12 sampai 24, dan akhirnya lebih efisien.</p>
      <p><b>Contoh.</b> <i>r</i> = ${M.DI.r}, <i>r</i><sub>c</sub> = ${M.DI.rc}, mulai dari ${M.DI.P1} kPa dan ${M.DI.T1} K.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.DI.T1}(${M.DI.r})^{0.4} = ${f(D[1].T, 1)}\ \text{K} \\ T_3 &= r_c T_2 = ${f(D[2].T, 1)}\ \text{K} \\ q_\text{in} &= c_p(T_3 - T_2) = ${f(M.DI_QIN, 1)}\ \text{kJ/kg} \\ T_4 &= T_3 (r_c/r)^{0.4} = ${f(D[3].T, 1)}\ \text{K} \\ q_\text{out} &= c_v(T_4 - T_1) = ${f(M.DI_QOUT, 1)}\ \text{kJ/kg} \\ \eta &= 1 - \frac{${f(M.DI_QOUT, 1)}}{${f(M.DI_QIN, 1)}} = ${f(100 * M.DI_ETA, 1)}\%\end{aligned}`)}</div>
      <p>Rumusnya memberikan ${f(100 * M.etaDiesel(M.DI.r, M.DI.rc), 1)}% yang sama. Tekanan di puncak adalah ${f(D[1].P / 1000, 2)} MPa, dan tetap di situ selama bahan bakar terbakar.</p>`,
    cam: { target: [ST.diesel - 2.25, -0.3, 0], az: 0, el: 5, dist: 38 }, lit: 'diLoop', look: {}, scene: 'diesel',
    fig: "Siklus Diesel",
  },
  {
    kicker: '7.3', title: "Siklus Brayton", sub: "turbin gas dan mesin jet",
    body: `
      <p class="lede">Turbin gas adalah mesin aliran tunak: kompresor memampatkan udara, bahan bakar terbakar di dalamnya di ruang bakar, dan gas panas memuai melewati turbin yang menggerakkan kompresor sekaligus, melalui poros yang sama, generator atau baling-baling. Modelkan lintasan terbuka itu sebagai lintasan tertutup dan Anda mendapatkan <b>siklus Brayton</b> ideal:</p>
      <ol><li><b>1→2</b> kompresi isentropik;</li><li><b>2→3</b> kalor masuk pada tekanan konstan;</li><li><b>3→4</b> ekspansi isentropik;</li><li><b>4→1</b> kalor keluar pada tekanan konstan.</li></ol>
      <p>Dengan <b>rasio tekanan</b> <i>r</i><sub>p</sub> = <i>P</i><sub>2</sub>/<i>P</i><sub>1</sub>:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Brayton} = 1 - \frac{1}{r_p^{\,(k-1)/k}}`)}</div>
      <p><b>Contoh.</b> <i>r</i><sub>p</sub> = ${M.BR.rp}, udara masuk pada ${M.BR.T1} K, masukan turbin ${M.BR.T3} K. Setiap peralatan adalah peralatan aliran tunak dari bab 4 dengan <i>w</i> = Δ<i>h</i> = <i>c</i><sub>p</sub>Δ<i>T</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.BR.T1}(${M.BR.rp})^{0.4/1.4} = ${f(M.BR_T2, 1)}\ \text{K} \\ T_4 &= ${M.BR.T3}/(${M.BR.rp})^{0.4/1.4} = ${f(M.BR_T4, 1)}\ \text{K} \\ w_C &= c_p(T_2 - T_1) = ${f(M.BR_WC, 1)}\ \text{kJ/kg} \\ w_T &= c_p(T_3 - T_4) = ${f(M.BR_WT, 1)}\ \text{kJ/kg} \\ w_\text{net} &= w_T - w_C = ${f(M.BR_W, 1)}\ \text{kJ/kg} \\ q_\text{in} &= c_p(T_3 - T_2) = ${f(M.BR_QIN, 1)}\ \text{kJ/kg} \\ \eta &= ${f(M.BR_W, 1)}/${f(M.BR_QIN, 1)} = ${f(100 * M.BR_ETA, 1)}\%\end{aligned}`)}</div>
      <p>Dengan ${M.BR.m} kg/s udara, pembangkit menghasilkan ${f(M.BR_POWER, 2)} MW. Perhatikan <b>rasio kerja balik</b>, <i>w</i><sub>C</sub>/<i>w</i><sub>T</sub> = ${f(100 * M.BR_BWR, 1)}%: hampir setengah dari yang dihasilkan turbin langsung kembali ke kompresor. Pompa pada pembangkit uap hanya mengambil sebagian kecil dari satu persen. Itulah sebabnya turbin gas memerlukan kompresor dan turbin yang sangat efisien, dan mengapa turbin gas tidak praktis sebelum keduanya ada.</p>`,
    cam: { target: [ST.brayton - 1.5, 0, 0], az: 0, el: 8, dist: 42 }, lit: 'bwork', look: {}, scene: 'brayton',
    fig: "Sebuah turbin gas",
  },
  {
    kicker: '7.4', title: "Siklus Rankine", sub: "pembangkit listrik tenaga uap yang ideal",
    body: `
      <p class="lede">Pembangkit uap memompa air cair ke tekanan tinggi, mendidihkannya dan memanaskannya lanjut, memuaikan uapnya melewati turbin, lalu mengembunkannya kembali menjadi cair. Memompa zat cair hampir tidak memerlukan kerja, dan itulah keunggulan besar siklus uap. <b>Siklus Rankine</b> ideal:</p>
      <ol><li><b>1→2</b> pemompaan isentropik;</li><li><b>2→3</b> kalor masuk pada tekanan konstan di boiler;</li><li><b>3→4</b> ekspansi isentropik di turbin;</li><li><b>4→1</b> kalor keluar pada tekanan konstan di kondensor.</li></ol>
      <p><b>Contoh.</b> Uap masuk ke turbin pada ${M.RK.PH / 1000} MPa dan ${M.RK.T3} °C; kondensor berada pada ${M.RK.PL} kPa. Dari tabel: <i>h</i><sub>1</sub> = ${f(M.RK_H1, 2)}, <i>h</i><sub>3</sub> = ${f(M.RK_H3, 1)} kJ/kg, <i>s</i><sub>3</sub> = ${M.RK_S3} kJ/(kg·K).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_P &= v_1(P_2 - P_1) \\ &= (0.00101)(${M.RK.PH} - ${M.RK.PL}) \\ &= ${f(M.RK_WP, 2)}\ \text{kJ/kg} \\ x_4 &= \frac{s_3 - s_f}{s_{fg}} \\ &= \frac{${M.RK_S3} - 0.6492}{7.4996} = ${f(M.RK_X4, 4)} \\ h_4 &= 191.81 + (${f(M.RK_X4, 4)})(2392.1) \\ &= ${f(M.RK_H4, 1)}\ \text{kJ/kg} \\ q_\text{in} &= h_3 - h_2 = ${f(M.RK_QIN, 1)}\ \text{kJ/kg} \\ w_T &= h_3 - h_4 = ${f(M.RK_WT, 1)}\ \text{kJ/kg} \\ \eta &= \frac{w_T - w_P}{q_\text{in}} = \frac{${f(M.RK_W, 1)}}{${f(M.RK_QIN, 1)}} = ${f(100 * M.RK_ETA, 1)}\%\end{aligned}`)}</div>
      <p>Pada ${M.RK.m} kg/s itu setara ${f(M.RK_POWER, 1)} MW. Mesin Carnot di antara suhu tertinggi dan terendah yang sama akan mencapai ${f(100 * RK_CARNOT, 1)}%: sebagian besar kalor masuk ketika air masih jauh di bawah ${M.RK.T3} °C.</p>
      <p>Pembangkit nyata menaikkan efisiensi dengan <b>menurunkan tekanan kondensor</b>, <b>menaikkan tekanan boiler dan suhu panas lanjut</b>, <b>memanaskan ulang</b> uap di tengah turbin, dan <b>regenerasi</b>: memanaskan awal air umpan dengan uap yang disadap dari turbin. Kualitas keluaran juga penting: di bawah sekitar 90%, tetesan air mengikis sudu turbin yang terakhir.</p>`,
    cam: { target: [ST.rankine - 3.6, -0.2, 0], az: 0, el: 5, dist: 47 }, lit: 'rcycle', look: {}, scene: 'rankine',
    fig: "Siklus Rankine",
  },
  {
    kicker: '7.5', title: "Refrigerasi kompresi uap", sub: "siklus di setiap kulkas",
    body: `
      <p class="lede">Balikkan siklus daya uap dan ganti turbinnya dengan katup murah, dan Anda mendapatkan <b>siklus refrigerasi kompresi uap ideal</b>, siklus yang ada di hampir setiap kulkas, pendingin ruangan, dan pompa kalor:</p>
      <ol><li><b>1→2</b> uap jenuh dimampatkan secara isentropik dan keluar sebagai uap panas lanjut;</li><li><b>2→3</b> uap mengembun pada tekanan konstan, membuang kalor ke ruangan;</li><li><b>3→4</b> zat cair <b>di-throttle</b> melalui katup ekspansi, <i>h</i><sub>4</sub> = <i>h</i><sub>3</sub>, turun menjadi campuran cair–uap yang dingin;</li><li><b>4→1</b> zat itu menguap pada tekanan konstan, mengambil kalor dari ruang dingin.</li></ol>
      <p><b>Contoh.</b> R-134a antara ${M.VC.PL / 1000} dan ${M.VC.PH / 1000} MPa pada ${M.VC.m} kg/s. Dari tabel R-134a: <i>h</i><sub>1</sub> = <i>h</i><sub>g</sub> pada ${M.VC.PL / 1000} MPa = ${M.VC_H1} kJ/kg; pada ${M.VC.PH / 1000} MPa dengan <i>s</i><sub>2</sub> = <i>s</i><sub>1</sub>, <i>h</i><sub>2</sub> = ${M.VC_H2} kJ/kg; <i>h</i><sub>3</sub> = <i>h</i><sub>f</sub> pada ${M.VC.PH / 1000} MPa = ${M.VC_H3} kJ/kg = <i>h</i><sub>4</sub>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot Q_L &= \dot m (h_1 - h_4) \\ &= ${M.VC.m}(${f(M.VC_H1 - M.VC_H4, 2)}) = ${f(M.VC_QL, 2)}\ \text{kW} \\ \dot W_\text{in} &= \dot m (h_2 - h_1) \\ &= ${M.VC.m}(${f(M.VC_H2 - M.VC_H1, 2)}) = ${f(M.VC_W, 2)}\ \text{kW} \\ \dot Q_H &= \dot m (h_2 - h_3) = ${f(M.VC_QH, 2)}\ \text{kW} \\ \text{COP}_R &= \frac{${f(M.VC_QL, 2)}}{${f(M.VC_W, 2)}} = ${f(M.VC_COP, 2)}\end{aligned}`)}</div>
      <p>Kulkas reversibel di antara suhu refrigeran itu sendiri, ${f(M.VC_T1, 1)} °C dan ${f(M.VC_T3, 1)} °C, akan mencapai ${f(VC_CARNOT, 2)}. Katup throttle dan uap panas lanjut yang keluar dari kompresor adalah tempat siklus ideal kalah dari Carnot; katup throttle dipertahankan karena turbin untuk memulihkan kerja sekecil itu akan jauh lebih mahal daripada penghematannya.</p>
      <p>Entalpi di sini memakai acuan IIR (<i>h</i> = 200 kJ/kg untuk cair jenuh pada 0 °C). Tabel dengan acuan lain menggeser setiap <i>h</i> dengan konstanta yang sama, sehingga setiap selisih di atas tidak berubah.</p>`,
    cam: { target: [ST.vcr - 3.1, -0.2, 0], az: 0, el: 6, dist: 40 }, lit: 'vbars', look: {}, scene: 'vcr',
    fig: "Siklus sebuah kulkas",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const pvPlates = (key, S, legs, run, extra) => ({
  [`${key}Gas`]: { text: "Satu kilogram udara yang menggantikan campuran bahan bakar–udara dan gas buang: model udara standar.", facts: s => { const st = M.cycleAt(legs, s.c, run); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`], ['v', `${f(st.v, 3)} m³/kg`]]; } },
  [`${key}Piston`]: { text: "Torak bergerak antara titik mati bawah (volume terbesar) dan titik mati atas (terkecil).", facts: () => [["v₁ / v₂", f(S[0].v / S[1].v, 0)]] },
  [`${key}Heat`]: { text: "Kalor masuk, menggantikan pembakaran; kalor keluar, menggantikan gas buang.", facts: s => [['now', ['compressing', "kalor masuk", 'expanding', "kalor keluar"][M.cycleAt(legs, s.c, run).i]]] },
  [`${key}Work`]: { text: "Luas yang dikelilingi lintasan tertutup pada diagram P–v adalah kerja neto per siklus.", facts: () => extra.work },
  [`${key}Now`]: { text: "Keadaan saat ini, searah jarum jam.", facts: s => { const st = M.cycleAt(legs, s.c, run); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`]]; } },
  [`${key}Loop`]: { text: extra.loop, facts: () => S.map((st, i) => [`state ${i + 1}`, `${st.T.toFixed(0)} K, ${st.P.toFixed(0)} kPa`]) },
});

export const PLATES = {
  ...pvPlates('ot', O, M.OT_LEGS, M.OT.run, { loop: "Siklus Otto: kompresi, kalor masuk pada volume konstan, ekspansi, kalor keluar pada volume konstan.", work: [['w_net', `${f(M.OT_W, 1)} kJ/kg`], ['η', `${f(100 * M.OT_ETA, 1)}%`]] }),
  ...pvPlates('di', D, M.DI_LEGS, M.DI.run, { loop: "Siklus Diesel: seperti siklus Otto, tetapi kalor masuk pada tekanan konstan.", work: [['w_net', `${f(M.DI_W, 1)} kJ/kg`], ['η', `${f(100 * M.DI_ETA, 1)}%`]] }),
  compressor: { text: "Kompresor aksial yang menaikkan tekanan sepuluh kali lipat. Idealnya isentropik.", facts: () => [['T₂', `${f(M.BR_T2, 1)} K`], ['w_C', `${f(M.BR_WC, 1)} kJ/kg`]] },
  combustor: { text: "Bahan bakar terbakar di dalam udara yang termampatkan pada tekanan yang hampir konstan.", facts: () => [['q_in', `${f(M.BR_QIN, 1)} kJ/kg`], ['T₃', `${M.BR.T3} K`]] },
  turbine: { text: "Gas panas memuai melewati turbin kembali ke tekanan atmosfer.", facts: () => [['T₄', `${f(M.BR_T4, 1)} K`], ['w_T', `${f(M.BR_WT, 1)} kJ/kg`]] },
  shaft: { text: "Satu poros: turbin menggerakkan kompresor, dan sisanya menggerakkan generator.", facts: () => [["rasio kerja balik", `${f(100 * M.BR_BWR, 1)}%`], ["daya neto", `${f(M.BR_POWER, 2)} MW`]] },
  airflow: { text: "Udara ditarik masuk, dimampatkan, dipanaskan, dan dibuang. Siklus ideal menutup lintasannya dengan pembuangan kalor pada tekanan konstan.", facts: () => [['ṁ', `${M.BR.m} kg/s`]] },
  bwork: { text: "Kerja turbin, kerja kompresor (diambil kembali dari turbin), dan kerja neto yang tersisa.", facts: () => [['w_T', `${f(M.BR_WT, 1)}`], ['w_C', `${f(M.BR_WC, 1)}`], ['w_net', `${f(M.BR_W, 1)} kJ/kg`]] },
  plant: { text: "Pembangkit listrik tenaga uap sebagai sebuah lintasan: air yang sama berputar terus-menerus.", facts: () => [['ṁ', `${M.RK.m} kg/s`], ["daya neto", `${f(M.RK_POWER, 1)} MW`]] },
  boiler: { text: "Boiler memanaskan cairan termampatkan, mendidihkannya, dan memanaskan lanjut uapnya, semuanya pada 3 MPa.", facts: () => [['q_in', `${f(M.RK_QIN, 1)} kJ/kg`], ["mendidih pada", `${M.RK_TB} °C`]] },
  rturbine: { text: "Turbin memuaikan uap sampai tekanan kondensor, idealnya pada entropi konstan.", facts: () => [['w_T', `${f(M.RK_WT, 1)} kJ/kg`], ["kualitas keluaran", f(M.RK_X4, 4)]] },
  condenser: { text: "Kondensor mengubah gas buang basah kembali menjadi cair, membuang kalor ke air pendingin.", facts: () => [['q_out', `${f(M.RK_QOUT, 1)} kJ/kg`], ['T', `${f(M.RK_T1, 2)} °C`]] },
  pump: { text: "Pompa menaikkan zat cair ke tekanan boiler. Volume zat cair yang kecil membuatnya murah.", facts: () => [['w_P', `${f(M.RK_WP, 2)} kJ/kg`]] },
  rflows: { text: "Kalor masuk di boiler, kerja keluar di turbin, kalor keluar di kondensor, sedikit kerja masuk di pompa.", facts: () => [['η', `${f(100 * M.RK_ETA, 1)}%`]] },
  rdome: { text: "Diagram T–s air, dengan suhu dalam kelvin.", facts: () => [["titik kritis", "647.1 K"]] },
  rcycle: { text: "Siklus Rankine ideal pada T–s. Langkah pompa terlalu pendek untuk terlihat; pemanasan mengikuti garis cair, pendidihan melintasi kubah, pemanasan lanjut menanjak di sepanjang isobar 3 MPa, dan turbin turun lurus ke bawah.", facts: () => [['η', `${f(100 * M.RK_ETA, 1)}%`], ["Carnot, rentang T sama", `${f(100 * RK_CARNOT, 1)}%`]] },
  rnow: { text: "Air saat ini, sekali mengelilingi siklus.", facts: () => [['loop', "pompa → boiler → turbin → kondensor"]] },
  vloop: { text: "R-134a bersirkulasi melewati empat komponen.", facts: () => [['ṁ', `${M.VC.m} kg/s`]] },
  vcomp: { text: "Kompresor mengambil uap jenuh dan mengeluarkan uap panas lanjut pada tekanan kondensor.", facts: () => [["h₁ → h₂", `${M.VC_H1} → ${M.VC_H2} kJ/kg`], ['Ẇ', `${f(M.VC_W, 2)} kW`]] },
  vcond: { text: "Koil kondensor, biasanya di belakang kulkas, membuang kalor ke dapur.", facts: () => [['Q̇_H', `${f(M.VC_QH, 2)} kW`]] },
  valve: { text: "Katup ekspansi atau pipa kapiler: sebuah throttle, sehingga entalpi tidak berubah sementara tekanan dan suhu turun.", facts: () => [['h', `${M.VC_H3} kJ/kg`], ["kualitas sesudahnya", f(M.VC_X4, 3)]] },
  vevap: { text: "Evaporator, di dalam ruang dingin: refrigeran mendidih dan menyerap kalor.", facts: () => [['Q̇_L', `${f(M.VC_QL, 2)} kW`], ['T', `${f(M.VC_T1, 2)} °C`]] },
  vbars: { text: "Kalor yang diambil ditambah daya kompresor sama dengan kalor yang dibuang.", facts: () => [['COP_R', f(M.VC_COP, 2)], ["Batas Carnot", f(VC_CARNOT, 2)]] },
};
