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
    kicker: "Bab 2", title: "Bahan tulen", sub: "air, stim dan jadual sifat",
    body: `
      <p class="lede">Kebanyakan elektrik dunia datang daripada air yang dididihkan: stim memacu turbin dalam loji arang batu, gas, nuklear dan terma suria. Untuk mereka bentuk mana-mana daripadanya, anda perlu mengetahui sifat air dalam setiap keadaan yang dilaluinya, cecair, mendidih dan wap.</p>
      <p><b>Bahan tulen</b> mempunyai komposisi kimia yang sama di seluruhnya: air, nitrogen, helium, karbon dioksida. Campuran air cecair dan stim masih merupakan bahan tulen, begitu juga udara, selagi ia kekal sebagai gas dan komposisinya tidak berubah.</p>
      <p>Dalam silinder, air pada ${M.HEAT.T1} °C dipanaskan di bawah omboh yang mengekalkannya pada 1 atm. Ia menjadi panas, mula mendidih pada ${f(A.T, 2)} °C, bertukar sepenuhnya menjadi wap, kemudian terus dipanaskan sebagai stim panas lampau hingga ${M.HEAT.T5} °C. Pada rajah, keadaannya mendaki tepi kiri kubah, merentasinya pada satu suhu, dan keluar di sebelah kanan.</p>
      <p>Bab ini ialah tentang membaca rajah itu dan jadual di sebaliknya: fasa, ketepuan, kubah wap, kualiti, dan bila gas boleh dianggap sebagai unggul.</p>`,
    cam: { target: [ST.heat - 1.6, -0.2, 0], az: 4, el: 6, dist: 44 }, lit: 'state', look: {}, scene: 'heat',
    fig: "Air dipanaskan pada 1 atm",
  },
  {
    kicker: '2.1', title: "Perubahan fasa pada tekanan malar", sub: "lima keadaan air pada 1 atm",
    body: `
      <p class="lede">Ikuti air dalam silinder melalui lima keadaan, semuanya pada 101.325 kPa:</p>
      <ol><li><b>Cecair termampat (subsejuk)</b>, ${M.HEAT.T1} °C. Tidak hampir mendidih. Memanaskannya menaikkan suhunya dan hampir tidak mengubah isi padunya: <i>v</i> = ${f(M.V20, 6)} m³/kg.</li>
      <li><b>Cecair tepu</b>, ${f(A.T, 2)} °C. Hampir mendidih: sebarang haba tambahan mula mengewapkannya.</li>
      <li><b>Campuran cecair–wap tepu.</b> Mendidih. Suhu kekal pada ${f(A.T, 2)} °C manakala haba masuk untuk menukar cecair menjadi wap, dan isi padu bertambah dengan banyaknya.</li>
      <li><b>Wap tepu</b>, ${f(A.T, 2)} °C. Titisan terakhir baru sahaja mengewap: <i>v</i> = ${f(A.vg, 4)} m³/kg, ${f(M.EXPAND, 0)} kali ganda isi padu cecair. Sebarang haba yang dikeluarkan akan mula memeluwapkannya.</li>
      <li><b>Wap panas lampau</b>, ${M.HEAT.T5} °C. Tidak hampir memeluwap; suhunya naik semula apabila dipanaskan (<i>v</i> = ${f(M.HOT.v, 4)} m³/kg).</li></ol>
      <p>Mendidihkan 1 kg pada 1 atm memerlukan ${f(M.HFG_ATM, 1)} kJ, iaitu <b>entalpi pengewapan</b> <i>h</i><sub>fg</sub> (haba pendam), hampir tujuh kali ganda ${f(M.WARM, 1)} kJ yang diperlukan untuk memanaskannya daripada ${M.HEAT.T1} °C hingga mendidih (<i>h</i><sub>f</sub> naik daripada ${M.HF20} kepada ${A.hf} kJ/kg). Sejukkannya, dan laluan yang sama berjalan ke belakang: stim memeluwap pada ${f(A.T, 2)} °C dan memulangkan tenaga itu.</p>
      <p>Rajah memplot <i>v</i> pada skala log. Pada skala linear, seluruh kawasan cecair akan menjadi garis yang sangat nipis pada paksi kiri.</p>`,
    cam: { target: [ST.heat + 1.0, -0.4, 0], az: 0, el: 4, dist: 29 }, lit: 'isobar', look: {}, scene: 'heat',
    fig: "Lima keadaan di sepanjang satu isobar",
  },
  {
    kicker: '2.2', title: "Suhu dan tekanan ketepuan", sub: "tempat air mendidih",
    body: `
      <p class="lede">Pada tekanan tertentu, bahan tulen mendidih pada satu suhu, iaitu <b>suhu ketepuan</b> <i>T</i><sub>sat</sub>. Pada suhu tertentu, ia mendidih pada satu tekanan, iaitu <b>tekanan ketepuan</b> <i>P</i><sub>sat</sub>. Kedua-duanya dikaitkan oleh lengkung ketepuan.</p>
      <p>Rendahkan tekanan dan air mendidih pada suhu yang lebih rendah; naikkan tekanan dan ia mendidih pada suhu yang lebih tinggi:</p>
      <table class="data"><tr><th>tempat</th><th><i>P</i> (kPa)</th><th><i>T</i><sub>sat</sub> (°C)</th></tr>
      ${M.PLACES.map(p => `<tr><td>${p.name}</td><td>${f(p.P, 1)}</td><td>${f(p.T, 2)}</td></tr>`).join('')}</table>
      <p>(Tekanan gunung ialah tekanan atmosfera piawai pada 1609 m dan 8849 m; cuaca mengubahnya beberapa kPa.) Pasta mengambil masa lebih lama untuk dimasak di Denver kerana airnya tidak boleh melebihi sekitar ${f(M.PLACES[1].T, 0)} °C. Periuk tekanan melakukan sebaliknya, sekitar 100 kPa di atas atmosfera, jadi airnya mencapai ${f(M.PLACES[3].T, 0)} °C.</p>
      <p>Jurutera menggunakan fizik yang sama dengan sengaja. Pemeluwap loji kuasa stim beroperasi pada beberapa kPa, jadi stim memeluwap di sana pada 40 hingga 50 °C dan boleh membuang habanya ke sungai atau menara penyejukan. Penyejat peti sejuk menjalankan bahan penyejuknya pada tekanan rendah supaya ia mendidih di bawah takat beku (Bab 7).</p>`,
    cam: { target: [ST.psat - 0.2, -0.3, 0], az: 0, el: 4, dist: 25 }, lit: 'boilNow', look: {}, scene: 'psat',
    fig: "Lengkung ketepuan",
  },
  {
    kicker: '2.3', title: "Rajah T–v dan kubah wap", sub: "setiap keadaan air dalam satu gambar",
    body: `
      <p class="lede">Ulangi pemanasan pada tekanan yang lebih tinggi dan sambungkan keadaan tepu: keadaan cecair tepu membentuk sisi kiri <b>kubah</b>, keadaan wap tepu sisi kanan.</p>
      <ul><li>Di sebelah kiri kubah: <b>cecair termampat</b>. Di dalamnya: <b>campuran cecair–wap tepu</b>. Di sebelah kanannya: <b>wap panas lampau</b>.</li>
      <li>Setiap <b>isobar</b> merentasi kubah secara mendatar, pada suhu ketepuannya: ${M.ISOBARS.map(b => `${b.name} pada ${f(b.Ts, 2)} °C`).join(', ')}.</li>
      <li>Semakin tinggi tekanan, semakin pendek bahagian mendatar itu. Di puncak kubah, ia mengecil menjadi satu titik, iaitu <b>titik genting</b>: ${M.CRIT.T} °C dan ${f(M.CRIT.P / 1000, 3)} MPa bagi air. Di atasnya tiada pendidihan yang tersendiri: cecair bertukar menjadi wap secara lancar, tanpa bahagian mendatar dan tanpa permukaan antara fasa.</li></ul>
      <p>Kubah yang sama muncul pada rajah <i>P</i>–<i>v</i> (dengan isoterma menggantikan isobar) dan pada rajah <i>T</i>–<i>s</i> dalam Bab 6. Setiap bahan mempunyainya; bahan penyejuk dipilih mengikut kedudukan kubahnya.</p>
      <p>Di bawah titik tiga (0.01 °C dan 0.6117 kPa bagi air), cecair tidak boleh wujud langsung: ais bertukar terus menjadi wap, seperti fros yang hilang pada hari yang sejuk dan kering tanpa mencair.</p>`,
    cam: { target: [ST.dome - 0.3, -0.2, 0], az: 0, el: 4, dist: 26 }, lit: 'isobars', look: {}, scene: 'dome',
    fig: "Tiga isobar merentasi kubah",
  },
  {
    kicker: '2.4', title: "Kualiti dan jadual sifat", sub: "berapa banyak campuran itu ialah wap",
    body: `
      <p class="lede">Di dalam kubah, suhu dan tekanan tidak bebas (satu menentukan yang lain), jadi kedua-duanya tidak dapat menentukan keadaan dengan sendirinya. Sifat tambahan ialah <b>kualiti</b>, pecahan jisim yang ialah wap:</p>
      <div class="eq">${tex(String.raw`x = \frac{m_\text{vapor}}{m_\text{total}}`)}</div>
      <p><i>x</i> = 0 ialah cecair tepu, <i>x</i> = 1 wap tepu. Sebarang sifat tentu campuran ialah min berpemberat jisim bagi dua nilai tepu, yang disenaraikan dalam jadual dengan subskrip f (cecair) dan g (wap), dan fg bagi perbezaannya:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= v_f + x\,v_{fg} \\ u &= u_f + x\,u_{fg} \\ h &= h_f + x\,h_{fg}\end{aligned}`)}</div>
      <p>Disusun semula, <i>x</i> = (<i>v</i> − <i>v</i><sub>f</sub>)/<i>v</i><sub>fg</sub>: keadaan terletak pada pecahan <i>x</i> daripada jarak dari <i>v</i><sub>f</sub> ke <i>v</i><sub>g</sub>, iaitu <b>petua tuil</b>.</p>
      <p><b>Contoh.</b> Sebuah tangki tegar mengandungi ${f(M.QUAL.m, 2)} kg air pada 200 kPa dengan kualiti ${f(M.QUAL.x, 2)}. Jadual memberikan <i>T</i><sub>sat</sub> = ${Q.T} °C, <i>v</i><sub>f</sub> = ${Q.vf}, <i>v</i><sub>g</sub> = ${Q.vg} m³/kg, <i>h</i><sub>f</sub> = ${Q.hf} dan <i>h</i><sub>fg</sub> = ${Q.hfg} kJ/kg:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= ${Q.vf} + ${M.QUAL.x}(${f(Q.vg - Q.vf, 5)}) \\ &= ${f(M.EX_v, 4)}\ \text{m}^3\text{/kg} \\ V &= mv = ${f(M.EX_V, 3)}\ \text{m}^3 \\ h &= ${Q.hf} + ${M.QUAL.x}(${Q.hfg}) \\ &= ${f(M.EX_h, 1)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>Dari arah sebaliknya: ${f(M.INV.m, 2)} kg dalam tangki ${f(M.INV.V, 3)} m³ pada 200 kPa mempunyai <i>v</i> = ${f(M.INV_v, 4)} m³/kg, antara <i>v</i><sub>f</sub> dan <i>v</i><sub>g</sub>, jadi ia ialah campuran dengan <i>x</i> = (${f(M.INV_v, 4)} − ${Q.vf})/${f(Q.vg - Q.vf, 5)} = ${f(M.INV_x, 3)}.</p>
      <p>Di luar kubah, <i>T</i> dan <i>P</i> bersama-sama menentukan keadaan, dan jadual <b>panas lampau</b> menyenaraikan <i>v</i>, <i>u</i>, <i>h</i>, <i>s</i> pada setiap pasangan. Apabila nilai jatuh di antara entri, interpolasi secara linear. Cecair termampat jarang dijadualkan secara terperinci: gunakan nilai cecair tepu pada suhu yang sama (<i>v</i> ≈ <i>v</i><sub>f@T</sub>, <i>u</i> ≈ <i>u</i><sub>f@T</sub>).</p>`,
    cam: { target: [ST.quality + 0.1, -0.4, 0], az: 0, el: 6, dist: 38 }, lit: 'lever', look: {}, scene: 'quality',
    fig: "Campuran dan tuilnya",
  },
  {
    kicker: '2.5', title: "Gas unggul dan kebolehmampatan", sub: "bila Pv = RT sudah memadai",
    body: `
      <p class="lede">Jauh daripada kubah, pada ketumpatan rendah, gas mematuhi <b>persamaan keadaan gas unggul</b>:</p>
      <div class="eq">${tex(String.raw`Pv = RT \qquad PV = mRT \\ R = \frac{R_u}{M}`)}</div>
      <p><i>R</i><sub>u</sub> = 8.314 kJ/(kmol·K) ialah pemalar gas semesta dan <i>M</i> ialah jisim molar, jadi setiap gas mempunyai <i>R</i> tersendiri: ${M.TIRE.R} kJ/(kg·K) bagi udara, ${f(M.R_WATER, 4)} bagi wap air. <i>P</i> dan <i>T</i> ialah mutlak.</p>
      <p><b>Contoh.</b> Tayar kereta mengandungi ${f(M.TIRE.V, 3)} m³ udara pada ${M.TIRE.P} kPa mutlak dan ${M.TIRE.T} °C: <i>m</i> = <i>PV</i>/(<i>RT</i>) = (${M.TIRE.P})(${M.TIRE.V})/((${M.TIRE.R})(${f(M.TIRE.T + 273.15, 2)})) = ${f(M.TIRE_M, 4)} kg.</p>
      <p>Sejauh mana gas sebenar menyimpang diukur oleh <b>faktor kebolehmampatan</b>:</p>
      <div class="eq">${tex(String.raw`Z = \frac{Pv}{RT}`)}</div>
      <p><i>Z</i> = 1 bagi gas unggul. Udara pada keadaan bilik mempunyai <i>Z</i> dalam lingkungan pecahan satu peratus daripada 1, jauh di atas suhu gentingnya dan jauh di bawah tekanan gentingnya. Stim dalam loji kuasa ialah perkara lain.</p>
      <p><b>Contoh.</b> Stim pada ${f(M.ZEX.P / 1000, 0)} MPa dan ${M.ZEX.T} °C. Persamaan gas unggul memberikan <i>v</i> = <i>RT</i>/<i>P</i> = (${f(M.R_WATER, 4)})(${f(M.ZEX.T + 273.15, 2)})/${M.ZEX.P} = ${f(M.ZEX_IDEAL, 5)} m³/kg. Jadual panas lampau memberikan ${f(M.ZEX_TABLE, 5)} m³/kg, jadi nilai gas unggul terlalu tinggi sebanyak ${f(100 * M.ZEX_ERR, 1)}% dan <i>Z</i> = ${f(M.ZEX_Z, 3)}.</p>
      <p>Peraturannya: anggap gas sebagai unggul apabila tekanannya kecil berbanding tekanan gentingnya atau suhunya jauh di atas suhu gentingnya (lebih kurang dua kali ganda). Gunakan jadual bagi stim dan bahan penyejuk berhampiran kubahnya.</p>`,
    cam: { target: [ST.z - 0.2, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'zcurve', look: {}, scene: 'z',
    fig: "Sejauh mana unggulnya stim?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const st = s => M.heatState(M.heatU(s.c));
export const PLATES = {
  water: { text: "Satu kilogram air, tekanannya dikekalkan pada 1 atm. Haba mengubah suhunya atau fasanya, tidak pernah kedua-duanya serentak.", facts: s => { const q = st(s); return [['T', `${f(q.T, 2)} °C`], ['phase', q.phase], ['v', `${q.v < 0.01 ? q.v.toFixed(6) : q.v.toFixed(4)} m³/kg`], ...(q.x === null ? [] : [["kualiti x", q.x.toFixed(2)]])]; } },
  piston: { text: "Pemberat mengekalkan tekanan pada air di 101.325 kPa sepanjang masa. Omboh naik apabila air mengembang; dilukis pada skala log, kerana wap mengambil kira-kira 1600 kali ganda isi padu cecair.", facts: () => [['P', "101.325 kPa"]] },
  burner: { text: "Haba masuk ke dalam air semasa ia memanas, mendidih dan menjadi panas lampau; keluar semasa ia menyejuk dan memeluwap dalam perjalanan pulang.", facts: s => [['now', M.heating(s.c) ? 'heating' : 'cooling']] },
  dome: { text: "Garis cecair tepu (kiri) dan garis wap tepu (kanan) bertemu pada titik genting. Di antara kedua-duanya, cecair dan wap wujud bersama.", facts: () => [["titik genting", `${M.CRIT.T} °C, ${f(M.CRIT.P / 1000, 3)} MPa`]] },
  isobar: { text: "Setiap keadaan yang dilalui air pada 1 atm: hampir menegak dalam cecair, mendatar merentasi kubah, menaik dalam kawasan panas lampau.", facts: () => [['T_sat', `${f(A.T, 2)} °C`], ['v_f', `${A.vf} m³/kg`], ['v_g', `${A.vg} m³/kg`]] },
  state: { text: "Keadaan air sekarang. Di dalam kubah, suhunya ditentukan oleh tekanan, dan kualitinya menunjukkan sejauh mana ia merentasinya.", facts: s => { const q = st(s); return [['T', `${f(q.T, 2)} °C`], ['phase', q.phase]]; } },
  psat: { text: "Tekanan ketepuan melawan suhu. Pada lengkung itu, cecair dan wap wujud bersama; di atasnya air ialah cecair, di bawahnya wap.", facts: () => [["pada 100 °C", `${f(M.psat(100), 1)} kPa`], ["pada 120 °C", `${f(M.psat(120), 1)} kPa`]] },
  places: { text: "Takat didih air di empat tempat. Tekanan udara menurun dengan altitud, begitu juga takat didih.", facts: () => M.PLACES.map(p => [p.name, `${f(p.P, 1)} kPa → ${f(p.T, 2)} °C`]) },
  boilNow: { text: "Satu tekanan dan suhu air mendidih di bawahnya, dibaca daripada lengkung ketepuan.", facts: s => [['P', `${f(M.psatNow(s.c), 1)} kPa`], ['T_sat', `${f(M.tsat(M.psatNow(s.c)), 1)} °C`]] },
  dome2: { text: "Kubah wap pada rajah T–v, v pada skala log. Puncaknya ialah titik genting.", facts: () => [['T_cr', `${M.CRIT.T} °C`], ['P_cr', `${f(M.CRIT.P / 1000, 3)} MPa`], ['v_cr', `${M.CRIT.v} m³/kg`]] },
  isobars: { text: "Garis tekanan malar. Setiap satu merentasi kubah secara mendatar pada suhu ketepuannya sendiri; bahagian mendatar memendek apabila tekanan naik.", facts: () => M.ISOBARS.map(b => [b.name, `T_sat ${f(b.Ts, 2)} °C`]) },
  tour: { text: "Keadaan yang bergerak di sepanjang satu isobar daripada cecair sejuk, melalui kubah, ke dalam wap panas lampau.", facts: s => { const i = M.domeIsobar(s.c), [v, T] = M.isobarAt(i, M.domeU(s.c)); return [['isobar', M.ISOBARS[i].name], ['T', `${f(T, 1)} °C`], ['v', `${v < 0.01 ? v.toFixed(5) : v.toFixed(4)} m³/kg`]]; } },
  tank: { text: "Cecair dan wap tepu dalam tangki tegar pada 200 kPa. Walaupun kebanyakan jisim ialah cecair, cecair itu hanya mengambil sebahagian kecil isi padu.", facts: s => { const x = M.qualX(s.c); return [['T', `${Q.T} °C`], ['x', x.toFixed(2)], ["bahagian cecair daripada isi padu", `${f(100 * (1 - x) * Q.vf / M.mix(x, Q.vf, Q.vg - Q.vf), 2)}%`]]; } },
  masses: { text: "Jisim campuran, dibahagikan kepada cecair dan wap. Kualiti ialah bahagian wap.", facts: s => [["m_f / m", f(1 - M.qualX(s.c), 2)], ["m_g / m", f(M.qualX(s.c), 2)]] },
  lever: { text: "v bagi campuran terletak pada garis daripada v_f ke v_g, pada pecahan x sepanjang garis itu. Petua yang sama berlaku bagi u, h dan s.", facts: s => { const x = M.qualX(s.c); return [['x', x.toFixed(2)], ['v', `${M.mix(x, Q.vf, Q.vg - Q.vf).toFixed(4)} m³/kg`], ['h', `${f(M.mix(x, Q.hf, Q.hfg), 1)} kJ/kg`]]; } },
  zcurve: { text: "Faktor kebolehmampatan stim pada 400 °C. Hampir 1 pada tekanan rendah, jatuh jauh di bawahnya apabila tekanan menghampiri tekanan genting.", facts: () => M.Z400.map(([P, Z]) => [`${P} MPa`, `Z = ${Z.toFixed(3)}`]) },
  ideal: { text: "Gas unggul mempunyai Z = 1 pada setiap tekanan: molekulnya tidak mengambil ruang dan tidak menarik antara satu sama lain.", facts: () => [['Z', '1']] },
  zNow: { text: "Z pada tekanan yang ditunjukkan: di bawah 1, stim lebih tumpat daripada gas unggul, kerana molekulnya saling menarik.", facts: s => [['P', `${f(M.zP(s.c), 1)} MPa`], ['Z', M.zAt(M.zP(s.c)).toFixed(3)]] },
};
