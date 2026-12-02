// The chapter, page by page (engineering thermodynamics, chapter 2: pure substances): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js (and through
// it from props.js's IAPWS-95 steam data).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.ATM, Q = M.Q2;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Zat murni", sub: "air, uap, dan tabel sifat",
    body: `
      <p class="lede">Sebagian besar listrik dunia berasal dari air yang dididihkan: uap menggerakkan turbin di pembangkit batu bara, gas, nuklir, dan termal surya sekaligus. Untuk merancang semuanya, Anda perlu tahu sifat air pada setiap keadaan yang dilaluinya, cair, mendidih, dan uap.</p>
      <p><b>Zat murni</b> memiliki komposisi kimia yang sama di seluruh bagiannya: air, nitrogen, helium, karbon dioksida. Campuran air cair dan uap air tetap zat murni, begitu pula udara, selama tetap berupa gas dan komposisinya tidak berubah.</p>
      <p>Di dalam silinder, air pada ${M.HEAT.T1} °C dipanaskan di bawah piston yang menahannya pada 1 atm. Air menghangat, mulai mendidih pada ${f(A.T, 2)} °C, berubah seluruhnya menjadi uap, lalu terus dipanaskan sebagai uap panas lanjut sampai ${M.HEAT.T5} °C. Pada diagram, keadaannya menanjak di tepi kiri kubah, melintasinya pada satu suhu, lalu keluar di sebelah kanan.</p>
      <p>Bab ini tentang membaca diagram itu dan tabel-tabel di belakangnya: fase, kejenuhan, kubah uap, kualitas, dan kapan gas dapat diperlakukan sebagai gas ideal.</p>`,
    cam: { target: [ST.heat - 1.6, -0.2, 0], az: 4, el: 6, dist: 44 }, lit: 'state', look: {}, scene: 'heat',
    fig: "Air dipanaskan pada 1 atm",
  },
  {
    kicker: '2.1', title: "Perubahan fase pada tekanan konstan", sub: "lima keadaan air pada 1 atm",
    body: `
      <p class="lede">Ikuti air di dalam silinder melalui lima keadaan, semuanya pada 101.325 kPa:</p>
      <ol><li><b>Cair termampatkan (terdinginkan lanjut)</b>, ${M.HEAT.T1} °C. Belum akan mendidih. Memanaskannya menaikkan suhunya dan nyaris tidak mengubah volumenya: <i>v</i> = ${f(M.V20, 6)} m³/kg.</li>
      <li><b>Cair jenuh</b>, ${f(A.T, 2)} °C. Hampir mendidih: tambahan kalor sedikit saja mulai menguapkannya.</li>
      <li><b>Campuran cair–uap jenuh.</b> Mendidih. Suhu tetap pada ${f(A.T, 2)} °C sementara kalor dipakai mengubah cair menjadi uap, dan volumenya bertambah sangat besar.</li>
      <li><b>Uap jenuh</b>, ${f(A.T, 2)} °C. Tetes terakhir baru saja menguap: <i>v</i> = ${f(A.vg, 4)} m³/kg, ${f(M.EXPAND, 0)} kali volume cairnya. Kalor sedikit saja yang diambil akan mulai mengembunkannya.</li>
      <li><b>Uap panas lanjut</b>, ${M.HEAT.T5} °C. Belum akan mengembun; suhunya naik lagi bila dipanaskan (<i>v</i> = ${f(M.HOT.v, 4)} m³/kg).</li></ol>
      <p>Mendidihkan 1 kg pada 1 atm memerlukan ${f(M.HFG_ATM, 1)} kJ, yaitu <b>entalpi penguapan</b> <i>h</i><sub>fg</sub> (kalor laten), hampir tujuh kali ${f(M.WARM, 1)} kJ yang diperlukan untuk menghangatkannya dari ${M.HEAT.T1} °C sampai mendidih (<i>h</i><sub>f</sub> naik dari ${M.HF20} menjadi ${A.hf} kJ/kg). Dinginkan, dan lintasan yang sama berjalan mundur: uap mengembun pada ${f(A.T, 2)} °C dan mengembalikan energi itu.</p>
      <p>Diagram ini memplot <i>v</i> pada skala logaritmik. Pada skala linear, seluruh daerah cair hanya akan tampak sebagai garis setipis rambut di sumbu kiri.</p>`,
    cam: { target: [ST.heat + 1.0, -0.4, 0], az: 0, el: 4, dist: 29 }, lit: 'isobar', look: {}, scene: 'heat',
    fig: "Lima keadaan sepanjang satu isobar",
  },
  {
    kicker: '2.2', title: "Suhu dan tekanan jenuh", sub: "tempat air mendidih",
    body: `
      <p class="lede">Pada tekanan tertentu, zat murni mendidih pada satu suhu, yaitu <b>suhu jenuh</b>-nya <i>T</i><sub>sat</sub>. Pada suhu tertentu, zat itu mendidih pada satu tekanan, yaitu <b>tekanan jenuh</b>-nya <i>P</i><sub>sat</sub>. Keduanya dihubungkan oleh kurva jenuh.</p>
      <p>Turunkan tekanan dan air mendidih pada suhu yang lebih rendah; naikkan, dan air mendidih pada suhu yang lebih tinggi:</p>
      <table class="data"><tr><th>tempat</th><th><i>P</i> (kPa)</th><th><i>T</i><sub>sat</sub> (°C)</th></tr>
      ${M.PLACES.map(p => `<tr><td>${p.name}</td><td>${f(p.P, 1)}</td><td>${f(p.T, 2)}</td></tr>`).join('')}</table>
      <p>(Tekanan di gunung adalah tekanan atmosfer standar pada 1609 m dan 8849 m; cuaca menggesernya beberapa kPa.) Pasta lebih lama matang di Denver karena airnya tidak bisa melampaui sekitar ${f(M.PLACES[1].T, 0)} °C. Panci tekan melakukan kebalikannya, sekitar 100 kPa di atas tekanan atmosfer, sehingga airnya mencapai ${f(M.PLACES[3].T, 0)} °C.</p>
      <p>Para insinyur memakai fisika yang sama dengan sengaja. Kondensor pembangkit listrik tenaga uap bekerja pada beberapa kPa, sehingga uap mengembun di sana pada 40 sampai 50 °C dan dapat membuang kalornya ke sungai atau menara pendingin. Evaporator kulkas menjalankan refrigerannya pada tekanan rendah agar mendidih di bawah titik beku (Bab 7).</p>`,
    cam: { target: [ST.psat - 0.2, -0.3, 0], az: 0, el: 4, dist: 25 }, lit: 'boilNow', look: {}, scene: 'psat',
    fig: "Kurva jenuh",
  },
  {
    kicker: '2.3', title: "Diagram T–v dan kubah uap", sub: "setiap keadaan air dalam satu gambar",
    body: `
      <p class="lede">Ulangi pemanasan pada tekanan yang lebih tinggi dan hubungkan keadaan-keadaan jenuhnya: keadaan cair jenuh membentuk sisi kiri sebuah <b>kubah</b>, keadaan uap jenuh sisi kanannya.</p>
      <ul><li>Di kiri kubah: <b>cair termampatkan</b>. Di dalamnya: <b>campuran cair–uap jenuh</b>. Di kanannya: <b>uap panas lanjut</b>.</li>
      <li>Setiap <b>isobar</b> melintasi kubah secara datar, pada suhu jenuhnya: ${M.ISOBARS.map(b => `${b.name} pada ${f(b.Ts, 2)} °C`).join(', ')}.</li>
      <li>Makin tinggi tekanan, makin pendek bagian datar itu. Di puncak kubah bagian itu mengerut menjadi satu titik, yaitu <b>titik kritis</b>: ${M.CRIT.T} °C dan ${f(M.CRIT.P / 1000, 3)} MPa untuk air. Di atasnya tidak ada pendidihan yang jelas: cairan berubah menjadi uap secara mulus, tanpa bagian datar dan tanpa permukaan di antara fase.</li></ul>
      <p>Kubah yang sama muncul pada diagram <i>P</i>–<i>v</i> (dengan isoterm, bukan isobar) dan pada diagram <i>T</i>–<i>s</i> di Bab 6. Setiap zat memilikinya; refrigeran dipilih berdasarkan letak kubahnya.</p>
      <p>Di bawah titik tripel (0.01 °C dan 0.6117 kPa untuk air), cairan sama sekali tidak dapat ada: es langsung berubah menjadi uap, seperti embun beku yang lenyap pada hari yang dingin dan kering tanpa mencair.</p>`,
    cam: { target: [ST.dome - 0.3, -0.2, 0], az: 0, el: 4, dist: 26 }, lit: 'isobars', look: {}, scene: 'dome',
    fig: "Tiga isobar melintasi kubah",
  },
  {
    kicker: '2.4', title: "Kualitas dan tabel sifat", sub: "berapa bagian campuran yang berupa uap",
    body: `
      <p class="lede">Di dalam kubah, suhu dan tekanan tidak bebas satu sama lain (yang satu menentukan yang lain), sehingga keduanya tidak dapat menentukan keadaan sendirian. Sifat tambahannya adalah <b>kualitas</b>, fraksi massa yang berupa uap:</p>
      <div class="eq">${tex(String.raw`x = \frac{m_\text{vapor}}{m_\text{total}}`)}</div>
      <p><i>x</i> = 0 adalah cair jenuh, <i>x</i> = 1 uap jenuh. Setiap sifat spesifik campuran adalah rata-rata berbobot massa dari kedua nilai jenuhnya, yang dicantumkan tabel dengan subskrip f (cair) dan g (uap), serta fg untuk selisihnya:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= v_f + x\,v_{fg} \\ u &= u_f + x\,u_{fg} \\ h &= h_f + x\,h_{fg}\end{aligned}`)}</div>
      <p>Disusun ulang, <i>x</i> = (<i>v</i> − <i>v</i><sub>f</sub>)/<i>v</i><sub>fg</sub>: keadaan berada pada fraksi <i>x</i> dari jarak antara <i>v</i><sub>f</sub> dan <i>v</i><sub>g</sub>, yaitu <b>aturan tuas</b>.</p>
      <p><b>Contoh.</b> Sebuah tangki kaku berisi ${f(M.QUAL.m, 2)} kg air pada 200 kPa dengan kualitas ${f(M.QUAL.x, 2)}. Tabel memberikan <i>T</i><sub>sat</sub> = ${Q.T} °C, <i>v</i><sub>f</sub> = ${Q.vf}, <i>v</i><sub>g</sub> = ${Q.vg} m³/kg, <i>h</i><sub>f</sub> = ${Q.hf} dan <i>h</i><sub>fg</sub> = ${Q.hfg} kJ/kg:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= ${Q.vf} + ${M.QUAL.x}(${f(Q.vg - Q.vf, 5)}) \\ &= ${f(M.EX_v, 4)}\ \text{m}^3\text{/kg} \\ V &= mv = ${f(M.EX_V, 3)}\ \text{m}^3 \\ h &= ${Q.hf} + ${M.QUAL.x}(${Q.hfg}) \\ &= ${f(M.EX_h, 1)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>Dari arah sebaliknya: ${f(M.INV.m, 2)} kg dalam tangki ${f(M.INV.V, 3)} m³ pada 200 kPa memiliki <i>v</i> = ${f(M.INV_v, 4)} m³/kg, di antara <i>v</i><sub>f</sub> dan <i>v</i><sub>g</sub>, sehingga merupakan campuran dengan <i>x</i> = (${f(M.INV_v, 4)} − ${Q.vf})/${f(Q.vg - Q.vf, 5)} = ${f(M.INV_x, 3)}.</p>
      <p>Di luar kubah, <i>T</i> dan <i>P</i> bersama-sama menentukan keadaan, dan tabel <b>panas lanjut</b> mencantumkan <i>v</i>, <i>u</i>, <i>h</i>, <i>s</i> pada tiap pasangannya. Bila suatu nilai jatuh di antara dua entri, interpolasi secara linear. Cair termampatkan jarang ditabulasi secara rinci: pakai nilai cair jenuh pada suhu yang sama (<i>v</i> ≈ <i>v</i><sub>f@T</sub>, <i>u</i> ≈ <i>u</i><sub>f@T</sub>).</p>`,
    cam: { target: [ST.quality + 0.1, -0.4, 0], az: 0, el: 6, dist: 38 }, lit: 'lever', look: {}, scene: 'quality',
    fig: "Sebuah campuran dan tuasnya",
  },
  {
    kicker: '2.5', title: "Gas ideal dan kompresibilitas", sub: "kapan Pv = RT sudah cukup baik",
    body: `
      <p class="lede">Jauh dari kubah, pada massa jenis rendah, gas mengikuti <b>persamaan keadaan gas ideal</b>:</p>
      <div class="eq">${tex(String.raw`Pv = RT \qquad PV = mRT \\ R = \frac{R_u}{M}`)}</div>
      <p><i>R</i><sub>u</sub> = 8.314 kJ/(kmol·K) adalah tetapan gas universal dan <i>M</i> massa molar, sehingga setiap gas memiliki <i>R</i>-nya sendiri: ${M.TIRE.R} kJ/(kg·K) untuk udara, ${f(M.R_WATER, 4)} untuk uap air. <i>P</i> dan <i>T</i> adalah mutlak.</p>
      <p><b>Contoh.</b> Ban mobil berisi ${f(M.TIRE.V, 3)} m³ udara pada ${M.TIRE.P} kPa mutlak dan ${M.TIRE.T} °C: <i>m</i> = <i>PV</i>/(<i>RT</i>) = (${M.TIRE.P})(${M.TIRE.V})/((${M.TIRE.R})(${f(M.TIRE.T + 273.15, 2)})) = ${f(M.TIRE_M, 4)} kg.</p>
      <p>Seberapa jauh gas nyata menyimpang diukur dengan <b>faktor kompresibilitas</b>:</p>
      <div class="eq">${tex(String.raw`Z = \frac{Pv}{RT}`)}</div>
      <p><i>Z</i> = 1 untuk gas ideal. Udara pada kondisi ruangan memiliki <i>Z</i> dalam kisaran sebagian kecil persen dari 1, jauh di atas suhu kritisnya dan jauh di bawah tekanan kritisnya. Uap di pembangkit listrik adalah soal lain.</p>
      <p><b>Contoh.</b> Uap pada ${f(M.ZEX.P / 1000, 0)} MPa dan ${M.ZEX.T} °C. Persamaan gas ideal memberikan <i>v</i> = <i>RT</i>/<i>P</i> = (${f(M.R_WATER, 4)})(${f(M.ZEX.T + 273.15, 2)})/${M.ZEX.P} = ${f(M.ZEX_IDEAL, 5)} m³/kg. Tabel panas lanjut memberikan ${f(M.ZEX_TABLE, 5)} m³/kg, sehingga nilai gas ideal terlalu tinggi ${f(100 * M.ZEX_ERR, 1)}% dan <i>Z</i> = ${f(M.ZEX_Z, 3)}.</p>
      <p>Aturannya: perlakukan gas sebagai ideal bila tekanannya kecil dibandingkan tekanan kritisnya atau suhunya jauh di atas suhu kritisnya (lebih dari sekitar dua kali). Pakai tabel untuk uap air dan refrigeran di dekat kubahnya.</p>`,
    cam: { target: [ST.z - 0.2, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'zcurve', look: {}, scene: 'z',
    fig: "Seberapa ideal uap air?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const st = s => M.heatState(M.heatU(s.c));
export const PLATES = {
  water: { text: "Satu kilogram air, tekanannya dijaga pada 1 atm. Kalor mengubah suhu atau fasenya, tidak pernah keduanya sekaligus.", facts: s => { const q = st(s); return [['T', `${f(q.T, 2)} °C`], ['phase', q.phase], ['v', `${q.v < 0.01 ? q.v.toFixed(6) : q.v.toFixed(4)} m³/kg`], ...(q.x === null ? [] : [["kualitas x", q.x.toFixed(2)]])]; } },
  piston: { text: "Beban menjaga tekanan pada air tetap 101.325 kPa sepanjang proses. Piston naik saat air memuai; digambar pada skala logaritmik, karena uap menempati volume sekitar 1600 kali volume cairnya.", facts: () => [['P', "101.325 kPa"]] },
  burner: { text: "Kalor masuk ke air saat menghangat, mendidih, dan menjadi panas lanjut; keluar saat mendingin dan mengembun dalam perjalanan kembali.", facts: s => [['now', M.heating(s.c) ? 'heating' : 'cooling']] },
  dome: { text: "Garis cair jenuh (kiri) dan garis uap jenuh (kanan) bertemu di titik kritis. Di antara keduanya cairan dan uap hidup berdampingan.", facts: () => [["titik kritis", `${M.CRIT.T} °C, ${f(M.CRIT.P / 1000, 3)} MPa`]] },
  isobar: { text: "Setiap keadaan yang dilalui air pada 1 atm: hampir tegak pada cairan, datar melintasi kubah, menanjak pada daerah panas lanjut.", facts: () => [['T_sat', `${f(A.T, 2)} °C`], ['v_f', `${A.vf} m³/kg`], ['v_g', `${A.vg} m³/kg`]] },
  state: { text: "Keadaan air saat ini. Di dalam kubah suhunya ditetapkan oleh tekanan, dan kualitasnya menunjukkan seberapa jauh ia melintasi kubah.", facts: s => { const q = st(s); return [['T', `${f(q.T, 2)} °C`], ['phase', q.phase]]; } },
  psat: { text: "Tekanan jenuh terhadap suhu. Pada kurva, cairan dan uap hidup berdampingan; di atasnya air berupa cair, di bawahnya uap.", facts: () => [["pada 100 °C", `${f(M.psat(100), 1)} kPa`], ["pada 120 °C", `${f(M.psat(120), 1)} kPa`]] },
  places: { text: "Titik didih air di empat tempat. Tekanan udara turun dengan ketinggian, begitu pula titik didih.", facts: () => M.PLACES.map(p => [p.name, `${f(p.P, 1)} kPa → ${f(p.T, 2)} °C`]) },
  boilNow: { text: "Sebuah tekanan dan suhu tempat air mendidih di bawah tekanan itu, dibaca dari kurva jenuh.", facts: s => [['P', `${f(M.psatNow(s.c), 1)} kPa`], ['T_sat', `${f(M.tsat(M.psatNow(s.c)), 1)} °C`]] },
  dome2: { text: "Kubah uap pada diagram T–v, v pada skala logaritmik. Puncaknya adalah titik kritis.", facts: () => [['T_cr', `${M.CRIT.T} °C`], ['P_cr', `${f(M.CRIT.P / 1000, 3)} MPa`], ['v_cr', `${M.CRIT.v} m³/kg`]] },
  isobars: { text: "Garis tekanan konstan. Masing-masing melintasi kubah secara datar pada suhu jenuhnya sendiri; bagian datar memendek saat tekanan naik.", facts: () => M.ISOBARS.map(b => [b.name, `T_sat ${f(b.Ts, 2)} °C`]) },
  tour: { text: "Sebuah keadaan yang bergerak sepanjang satu isobar dari cair dingin, melewati kubah, menuju uap panas lanjut.", facts: s => { const i = M.domeIsobar(s.c), [v, T] = M.isobarAt(i, M.domeU(s.c)); return [['isobar', M.ISOBARS[i].name], ['T', `${f(T, 1)} °C`], ['v', `${v < 0.01 ? v.toFixed(5) : v.toFixed(4)} m³/kg`]]; } },
  tank: { text: "Cair dan uap jenuh dalam tangki kaku pada 200 kPa. Bahkan ketika sebagian besar massa berupa cair, cairan hanya menempati sebagian kecil volume.", facts: s => { const x = M.qualX(s.c); return [['T', `${Q.T} °C`], ['x', x.toFixed(2)], ["bagian cair dari volume", `${f(100 * (1 - x) * Q.vf / M.mix(x, Q.vf, Q.vg - Q.vf), 2)}%`]]; } },
  masses: { text: "Massa campuran, terbagi menjadi cair dan uap. Kualitas adalah bagian uapnya.", facts: s => [["m_f / m", f(1 - M.qualX(s.c), 2)], ["m_g / m", f(M.qualX(s.c), 2)]] },
  lever: { text: "v campuran terletak pada garis dari v_f ke v_g, pada fraksi x dari jaraknya. Aturan yang sama berlaku untuk u, h, dan s.", facts: s => { const x = M.qualX(s.c); return [['x', x.toFixed(2)], ['v', `${M.mix(x, Q.vf, Q.vg - Q.vf).toFixed(4)} m³/kg`], ['h', `${f(M.mix(x, Q.hf, Q.hfg), 1)} kJ/kg`]]; } },
  zcurve: { text: "Faktor kompresibilitas uap air pada 400 °C. Mendekati 1 pada tekanan rendah, turun jauh di bawahnya saat tekanan mendekati tekanan kritis.", facts: () => M.Z400.map(([P, Z]) => [`${P} MPa`, `Z = ${Z.toFixed(3)}`]) },
  ideal: { text: "Gas ideal memiliki Z = 1 pada setiap tekanan: molekulnya tidak memakan ruang dan tidak saling tarik-menarik.", facts: () => [['Z', '1']] },
  zNow: { text: "Z pada tekanan yang ditunjukkan: di bawah 1, uap lebih rapat daripada gas ideal, karena molekulnya saling tarik-menarik.", facts: s => [['P', `${f(M.zP(s.c), 1)} MPa`], ['Z', M.zAt(M.zP(s.c)).toFixed(3)]] },
};
