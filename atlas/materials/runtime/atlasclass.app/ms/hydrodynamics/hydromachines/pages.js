// Chapter 4, page by page: machines and surges in water systems (hydropower, turbines, pumps, cavitation at the
// inlet, water hammer). Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const PL = M.PLANT, PE = M.PELTON, OP = M.OP, NP = M.NPSH, HM = M.HAMMER;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Pam, turbin dan lonjakan tekanan", sub: "mesin yang menukar turus",
    body: `
      <p class="lede">Sistem air berjalan atas <b>turus</b>: tenaga per unit berat, diukur dalam meter air. Turbin mengeluarkan turus daripada aliran dan menukarnya menjadi kerja aci; pam memasukkan turus. Kedua-duanya mematuhi persamaan tenaga daripada Bendalir, dengan satu sebutan mesin ditambah.</p>
      <p>Rajah ini ialah sebuah loji hidrokuasa: takungan ${PL.H} m di atas air hilir, paip tekanan yang membawa ${f(PL.Q, 0)} m³/s ke bawah ke sebuah turbin dan penjananya.</p>
      <p>Bab ini menentukan saiz loji itu, memilih turbin yang sesuai untuk sesuatu turus, mencari tempat pam akan beroperasi pada sistem paipnya, menghalang salur masuknya daripada mendidih, dan menunjukkan mengapa menutup injap dengan kuat boleh memecahkan paip.</p>
`,
    cam: cam('dam', 22, { az: -10, el: 6 }), lit: 'plant', look: {}, scene: 'dam',
    fig: "Sebuah takungan, paip tekanan dan turbin",
  },
  {
    kicker: '4.1', title: "Hidrokuasa", sub: "P = ηρgQH",
    body: `
      <p class="lede">Setiap saat, jisim ρ<i>Q</i> air jatuh melalui turus <i>H</i>, melepaskan ρ<i>gQH</i> tenaga keupayaan. Turbin dan penjana menukar pecahan η daripadanya menjadi elektrik:</p>
      <div class="eq">${tex(String.raw`P = \eta\,\rho g Q H`)}</div>
      <p>Dengan <i>H</i> = ${PL.H} m, <i>Q</i> = ${f(PL.Q, 0)} m³/s dan η = ${PL.eta}: air menawarkan ${f(PL.Pin / 1e6, 2)} MW dan loji menghasilkan ${f(PL.P / 1e6, 2)} MW. Beroperasi sepanjang tahun, itu kira-kira ${f(PL.year / 1000, 1)} GWh.</p>
      <p>Turus dan aliran saling bertukar ganti: kuasa yang sama datang daripada ${f(PL.Q / 2, 0)} m³/s melalui ${PL.H * 2} m, atau ${PL.Q * 10} m³/s melalui ${PL.H / 10} m. Turbin moden yang besar mencapai kecekapan melebihi 90%.</p>
      <p>Sebenarnya <i>H</i> ialah <b>turus bersih</b>: penurunan kasar tolak kehilangan geseran dalam paip tekanan (Darcy–Weisbach dalam Bendalir), yang dikekalkan pereka kepada beberapa peratus.</p>
`,
    cam: cam('dam', 20, { az: -6, el: 4, dx: 0.6 }), lit: 'head', look: {}, scene: 'dam',
    fig: "Turus yang digunakan turbin",
  },
  {
    kicker: '4.2', title: "Turbin dan turus", sub: "Pelton, Francis, Kaplan",
    body: `
      <p class="lede">Turus tinggi menghasilkan pancutan laju dan aliran sedikit; turus rendah menghasilkan aliran yang perlahan tetapi sangat besar. Setiap satu memerlukan pemutar yang berbeza:</p>
      <table class="data"><tr><th></th><th>sesuai untuk</th><th>cara</th></tr>
        ${M.TURBINES.map(([n, w, h]) => `<tr><td>${n}</td><td>${w}</td><td>${h}</td></tr>`).join('')}</table>
      <p><b>Roda Pelton</b> menukar turus menjadi pancutan bebas. Di bawah turus ${PE.H} m, pancutan keluar pada ${tex.inline(String.raw`v = \sqrt{2gH}`)} = ${f(PE.v, 1)} m/s. Setiap baldi memusingkan pancutan hampir berbalik semula; daya padanya berkadar dengan <i>v</i> − <i>u</i>, dan kuasanya dengan <i>u</i>(<i>v</i> − <i>u</i>), yang paling besar apabila baldi bergerak pada separuh laju pancutan:</p>
      <div class="eq">${tex(String.raw`u = \frac{v}{2} = ${f(PE.u, 1)}\text{ m/s}`)}</div>
      <p>Kemudian air meninggalkan baldi dengan hampir tiada laju: semua tenaganya tertinggal. Pada jejari ${PE.R} m, itu ialah ${f(PE.rpm, 0)} rpm.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 0.3, xlabel: "laju baldi u / laju pancutan v", ylabel: "kuasa, u(v − u) / v²", label: "Kuasa kepada baldi melawan laju baldi: parabola dengan puncaknya pada separuh laju pancutan", h: 130,
        series: [{ pts: sample(r => r * (1 - r), 0, 1) }], marks: [[0.5, 0.25, "u = v/2", 6, -6]] })}</div>
      <p class="hintline">Roda ditunjukkan berputar sangat perlahan.</p>
`,
    cam: cam('pelton', 15, { az: -8, el: 6 }), lit: 'jet', look: {}, scene: 'pelton',
    fig: "Pancutan memutar roda Pelton",
  },
  {
    kicker: '4.3', title: "Pam dan sistem", sub: "tempat lengkung bersilang",
    body: `
      <p class="lede">Pam emparan memberikan turus yang lebih kecil apabila ia menghantar lebih banyak: <b>lengkung pam</b>nya menurun daripada turus tutup. Sistem paip memerlukan turus yang lebih besar apabila ia membawa lebih banyak: angkatan statik ditambah kehilangan geseran dan sambungan, yang meningkat sebagai <i>Q</i>²:</p>
      <div class="eq">${tex(String.raw`H_\text{pump} = ${M.PUMP.H0} - ${M.PUMP.a}Q^2, \qquad H_\text{system} = ${M.SYS.z} + ${M.SYS.k}\,Q^2`)}</div>
      <p>Pam beroperasi di tempat kedua-duanya bertemu, iaitu <b>titik operasi</b>: <i>Q</i> = ${f(OP.Q, 3)} m³/s pada <i>H</i> = ${f(OP.H, 1)} m. Tiada kemungkinan lain: pada sebarang aliran lain pam akan memberikan turus yang lebih atau kurang daripada yang diambil paip, dan aliran akan berubah sehingga kedua-duanya sepadan.</p>
      <p>Menutup injap sebahagian menambah kehilangan, mencuramkan lengkung sistem, dan menggelongsorkan titik itu ke atas dan ke kiri: aliran kurang, turus lebih. Beginilah aliran dicekik, dan mengapa ia membazirkan tenaga.</p>
      <p class="hintline">Injap tertutup sedikit lalu terbuka semula.</p>
`,
    cam: cam('curves', 20, { az: -6, el: 4 }), lit: 'op', look: {}, scene: 'curves',
    fig: "Lengkung pam, lengkung sistem dan tempat kedua-duanya bersilang",
  },
  {
    kicker: '4.4', title: "Kavitasi pada salur masuk", sub: "turus sedutan positif bersih",
    body: `
      <p class="lede">Pam yang menyedut air dari bawah merendahkan tekanan pada salur masuknya sendiri. Jika tekanan jatuh ke tekanan wap, air mendidih di situ dan pam mengalami kavitasi, kehilangan turus dan memakan impelernya (Bab 3). Turus yang ada di atas tekanan wap pada salur masuk ialah <b>NPSH</b>:</p>
      <div class="eq">${tex(String.raw`\mathrm{NPSH}_A = \frac{p_\text{atm} - p_v}{\rho g} - z_s - h_{L}`)}</div>
      <p>Atmosfera membekalkan ${f(NP.atm)} m air; tekanan wap pada 20 °C mengambil ${f(NP.vap, 3)} m. Dengan pam ${NP.lift} m di atas telaga sedut dan kehilangan sedutan ${NP.loss} m, NPSH<sub>A</sub> = ${f(NP.avail)} m. Pengilang menyatakan pam ini memerlukan NPSH<sub>R</sub> = ${f(NP.req, 1)} m, jadi ia selamat, tetapi hanya sehingga angkatan ${f(NP.maxLift)} m.</p>
      <p>Tiada pam sedutan, sekuat mana pun, dapat mengangkat air sejuk lebih daripada kira-kira ${f(NP.atm - NP.vap, 0)} m: atmosferlah yang menolak. Telaga dalam meletakkan pam di dasar.</p>
`,
    cam: cam('npsh', 19, { az: -6, el: 4 }), lit: 'margin', look: {}, scene: 'npsh',
    fig: "Angkatan sedutan dan belanjawan turusnya",
  },
  {
    kicker: '4.5', title: "Tukul air", sub: "menghentikan turus air",
    body: `
      <p class="lede">Tutup injap serta-merta di hujung paip yang panjang dan air yang menghentamnya berhenti serta-merta. Pemberhentian itu tidak dapat sampai ke seluruh paip sekali gus: ia merambat ke hulu sebagai gelombang tekanan pada laju bunyi dalam paip, <i>a</i>, menaikkan tekanan dengan lonjakan <b>Joukowsky</b>:</p>
      <div class="eq">${tex(String.raw`\Delta p = \rho\, a\, \Delta V, \qquad \Delta H = \frac{a\,\Delta V}{g}`)}</div>
      <p>Bagi air pada ${HM.V} m/s dalam paip utama keluli yang <i>a</i> ≈ ${HM.a} m/s (kurang daripada ${HM.aWater} m/s bagi air sahaja, kerana dinding paip meregang), Δ<i>p</i> = ${f(HM.dp / 1e6, 2)} MPa, kira-kira ${f(HM.atm, 0)} atmosfera, atau ${f(HM.dH, 0)} m turus.</p>
      <p>Gelombang itu sampai ke takungan selepas <i>L</i>/<i>a</i> = ${f(HM.L / HM.a, 1)} s, dipantulkan sebagai penurunan, dan kembali: tekanan berdering dengan tempoh 4<i>L</i>/<i>a</i> = ${f(HM.period, 0)} s sehingga geseran meredamnya. Menutup lebih perlahan daripada 2<i>L</i>/<i>a</i> = ${f(HM.tc, 0)} s membolehkan gelombang pelepas kembali sebelum injap tertutup, dan lonjakan menjadi lebih kecil; itulah sebabnya injap besar ditutup perlahan-lahan, dan sebabnya sistem mempunyai tangki lonjakan.</p>
      <p class="hintline">Ditunjukkan ${HM.slow}× lebih perlahan, tanpa geseran.</p>
`,
    cam: cam('hammer', 25, { az: -6, el: 4 }), lit: 'surge', look: {}, scene: 'hammer',
    fig: "Lonjakan tekanan berlari naik di sepanjang paip utama",
  },
];

export const PLATES = {
  plant: { text: `Air jatuh dari takungan melalui paip tekanan ke turbin, kemudian keluar ke air hilir. Penjana terletak pada aci turbin.`,
    facts: () => [['Q', `${f(PL.Q, 0)} m³/s`], ['H', `${PL.H} m`], ['η', PL.eta], ['P', `${f(PL.P / 1e6, 2)} MW`]] },
  head: { text: `Turus ialah penurunan dari satu permukaan bebas ke yang satu lagi. Setiap meternya bernilai ρg = ${f(PL.rho * M.G, 0)} J bagi setiap meter padu air.`,
    facts: () => [['ρgQH', `${f(PL.Pin / 1e6, 2)} MW`], ["× η", `${f(PL.P / 1e6, 2)} MW`], ["setahun pada keluaran penuh", `${f(PL.year / 1000, 1)} GWh`]] },
  wheel: { text: `Baldi dibahagi dua oleh rabung yang membelah pancutan dan memusingkan setiap separuh berbalik.`,
    facts: () => [['buckets', PE.buckets], ["laju baldi u", `${f(PE.u, 1)} m/s`], ['radius', `${PE.R} m`], ['rpm', f(PE.rpm, 0)]] },
  jet: { text: `Muncung menukar seluruh turus menjadi laju (mengabaikan kehilangannya yang kecil).`,
    facts: () => [['H', `${PE.H} m`], ["v = √(2gH)", `${f(PE.v, 2)} m/s`], ["½v² = gH", `${f(PE.v ** 2 / 2, 0)} J/kg`]] },
  pump: { text: `Lengkung pam ini: turus yang diberikannya pada setiap aliran.`,
    facts: () => [["turus tutup", `${M.PUMP.H0} m`], ["pada 0.05 m³/s", `${f(M.pumpH(0.05), 1)} m`], ["pada 0.10 m³/s", `${f(M.pumpH(0.1), 1)} m`]] },
  system: { text: `Turus yang diperlukan paip: angkatan ke tangki atas, ditambah kehilangan yang meningkat sebagai Q².`,
    facts: () => [["angkatan statik", `${M.SYS.z} m`], ["k (injap terbuka)", M.SYS.k], ["pada 0.10 m³/s", `${f(M.sysH(0.1), 1)} m`]] },
  op: { text: `Tempat pam dan sistem sepadan. Mencekik menggerakkannya ke atas lengkung pam.`,
    facts: () => [['Q', `${f(OP.Q, 3)} m³/s`], ['H', `${f(OP.H, 1)} m`], ["dengan k = 3000", `${f(M.operating(3000).Q, 3)} m³/s pada ${f(M.operating(3000).H, 1)} m`]] },
  suction: { text: `Pam terletak di atas telaga sedut; atmosfera menolak air naik melalui paip sedutan ke arahnya.`,
    facts: () => [["angkat (pelajaran)", `${NP.lift} m`], ["kehilangan sedutan", `${NP.loss} m`]] },
  margin: { text: `Palang biru ialah NPSH yang ada; garis merah ialah yang diperlukan pam. Naikkan pam dan palang mengecil sehingga ia mengalami kavitasi.`,
    facts: () => [['(p_atm)/ρg', `${f(NP.atm, 3)} m`], ['p_v/ρg', `${f(NP.vap, 3)} m`], ["NPSH_A pada 4 m", `${f(NP.avail, 2)} m`], ["angkatan selamat tertinggi", `${f(NP.maxLift, 2)} m`]] },
  main: { text: `Paip utama keluli yang panjang dari takungan ke sebuah injap. Sebelum injap ditutup, air mengalir pada ${HM.V} m/s.`,
    facts: () => [['L', `${HM.L} m`], ['a', `${HM.a} m/s`], ['V', `${HM.V} m/s`], ['L/a', `${f(HM.L / HM.a, 2)} s`]] },
  surge: { text: `Garis merah ialah perubahan turus di sepanjang paip. Di belakang setiap hadapan gelombang, air telah berhenti (atau berbalik arah); hadapan itu membawa khabar itu pada a.`,
    facts: () => [["ΔH = aV/g", `${f(HM.dH, 1)} m`], ["Δp = ρaV", `${f(HM.dp / 1e6, 3)} MPa`], ["tempoh 4L/a", `${f(HM.period, 1)} s`]] },
};
