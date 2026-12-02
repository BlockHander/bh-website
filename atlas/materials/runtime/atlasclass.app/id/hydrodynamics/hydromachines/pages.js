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
    kicker: "Bab 4", title: "Pompa, turbin, dan lonjakan tekanan", sub: "mesin yang mengubah tinggi tekan",
    body: `
      <p class="lede">Sistem air bekerja dengan <b>tinggi tekan</b> (head): energi per satuan berat, diukur dalam meter air. Turbin mengambil tinggi tekan dari aliran dan mengubahnya menjadi kerja poros; pompa menambahkannya. Keduanya mengikuti persamaan energi dari Fluida, dengan tambahan suku mesin.</p>
      <p>Gambarnya adalah pembangkit listrik tenaga air: sebuah waduk ${PL.H} m di atas air hilir, dan pipa pesat yang mengalirkan ${f(PL.Q, 0)} m³/s turun ke turbin dan generatornya.</p>
      <p>Bab ini menghitung ukuran pembangkit itu, memilih turbin yang tepat untuk suatu tinggi tekan, mencari titik kerja pompa pada sistem pipanya, menjaga agar sisi masuknya tidak mendidih, dan menunjukkan mengapa menutup katup secara mendadak dapat memecahkan pipa.</p>`,
    cam: cam('dam', 22, { az: -10, el: 6 }), lit: 'plant', look: {}, scene: 'dam',
    fig: "Waduk, pipa pesat, dan turbin",
  },
  {
    kicker: '4.1', title: "Tenaga air", sub: "P = ηρgQH",
    body: `
      <p class="lede">Setiap detik, massa ρ<i>Q</i> air jatuh melalui tinggi tekan <i>H</i>, melepaskan energi potensial ρ<i>gQH</i>. Turbin dan generator mengubah sebagian η darinya menjadi listrik:</p>
      <div class="eq">${tex(String.raw`P = \eta\,\rho g Q H`)}</div>
      <p>Dengan <i>H</i> = ${PL.H} m, <i>Q</i> = ${f(PL.Q, 0)} m³/s dan η = ${PL.eta}: air menawarkan ${f(PL.Pin / 1e6, 2)} MW dan pembangkit menghasilkan ${f(PL.P / 1e6, 2)} MW. Jika beroperasi sepanjang tahun, itu sekitar ${f(PL.year / 1000, 1)} GWh.</p>
      <p>Tinggi tekan dan debit saling menggantikan: daya yang sama bisa diperoleh dari ${f(PL.Q / 2, 0)} m³/s melalui ${PL.H * 2} m, atau ${PL.Q * 10} m³/s melalui ${PL.H / 10} m. Turbin besar modern mencapai efisiensi di atas 90%.</p>
      <p>Tepatnya <i>H</i> adalah <b>tinggi tekan netto</b>: selisih ketinggian kotor dikurangi kehilangan gesekan di pipa pesat (Darcy–Weisbach dari Fluida), yang dijaga perancang hanya beberapa persen.</p>`,
    cam: cam('dam', 20, { az: -6, el: 4, dx: 0.6 }), lit: 'head', look: {}, scene: 'dam',
    fig: "Tinggi tekan yang dipakai turbin",
  },
  {
    kicker: '4.2', title: "Turbin dan tinggi tekan", sub: "Pelton, Francis, Kaplan",
    body: `
      <p class="lede">Tinggi tekan besar menghasilkan pancaran cepat dengan debit kecil; tinggi tekan rendah menghasilkan aliran lambat yang sangat besar. Masing-masing memerlukan roda jalan yang berbeda:</p>
      <table class="data"><tr><th></th><th>cocok untuk</th><th>cara kerja</th></tr>
        ${M.TURBINES.map(([n, w, h]) => `<tr><td>${n}</td><td>${w}</td><td>${h}</td></tr>`).join('')}</table>
      <p><b>Roda Pelton</b> mengubah tinggi tekan menjadi pancaran bebas. Di bawah ${PE.H} m, pancaran keluar dengan kecepatan ${tex.inline(String.raw`v = \sqrt{2gH}`)} = ${f(PE.v, 1)} m/s. Setiap mangkuk membalikkan pancaran hampir kembali ke arah semula; gaya padanya sebanding dengan <i>v</i> − <i>u</i>, dan dayanya sebanding dengan <i>u</i>(<i>v</i> − <i>u</i>), yang terbesar ketika mangkuk bergerak dengan setengah kecepatan pancaran:</p>
      <div class="eq">${tex(String.raw`u = \frac{v}{2} = ${f(PE.u, 1)}\text{ m/s}`)}</div>
      <p>Lalu air meninggalkan mangkuk hampir tanpa kecepatan: seluruh energinya tertinggal. Pada jari-jari ${PE.R} m, itu setara ${f(PE.rpm, 0)} rpm.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 0.3, xlabel: "kecepatan mangkuk u / kecepatan pancaran v", ylabel: "daya, u(v − u) / v²", label: "Daya ke mangkuk terhadap kecepatan mangkuk: sebuah parabola dengan puncak pada setengah kecepatan pancaran", h: 130,
        series: [{ pts: sample(r => r * (1 - r), 0, 1) }], marks: [[0.5, 0.25, "u = v/2", 6, -6]] })}</div>
      <p class="hintline">Roda ditampilkan berputar sangat pelan.</p>`,
    cam: cam('pelton', 15, { az: -8, el: 6 }), lit: 'jet', look: {}, scene: 'pelton',
    fig: "Pancaran yang menggerakkan roda Pelton",
  },
  {
    kicker: '4.3', title: "Pompa dan sistem", sub: "tempat kedua kurva berpotongan",
    body: `
      <p class="lede">Pompa sentrifugal memberi tinggi tekan yang makin kecil jika debitnya makin besar: <b>kurva pompa</b>nya turun dari tinggi tekan tutup (shut-off). Sistem pipa membutuhkan tinggi tekan yang makin besar jika alirannya makin besar: tinggi angkat statis ditambah kehilangan gesekan dan sambungan, yang bertambah sebagai <i>Q</i>²:</p>
      <div class="eq">${tex(String.raw`H_\text{pump} = ${M.PUMP.H0} - ${M.PUMP.a}Q^2, \qquad H_\text{system} = ${M.SYS.z} + ${M.SYS.k}\,Q^2`)}</div>
      <p>Pompa bekerja di tempat keduanya bertemu, yaitu <b>titik operasi</b>: <i>Q</i> = ${f(OP.Q, 3)} m³/s pada <i>H</i> = ${f(OP.H, 1)} m. Tidak ada kemungkinan lain: pada debit lain, pompa akan memberi tinggi tekan lebih besar atau lebih kecil daripada yang dibutuhkan pipa, dan aliran akan berubah sampai keduanya sepakat.</p>
      <p>Menutup sebagian katup menambah kehilangan, membuat kurva sistem lebih curam, dan menggeser titik itu ke atas dan ke kiri: debit lebih kecil, tinggi tekan lebih besar. Begitulah aliran dicekik, dan itulah sebabnya cara ini memboroskan energi.</p>
      <p class="hintline">Katup menutup sedikit lalu terbuka lagi.</p>`,
    cam: cam('curves', 20, { az: -6, el: 4 }), lit: 'op', look: {}, scene: 'curves',
    fig: "Kurva pompa, kurva sistem, dan titik perpotongannya",
  },
  {
    kicker: '4.4', title: "Kavitasi pada sisi masuk", sub: "tinggi hisap positif netto",
    body: `
      <p class="lede">Pompa yang menyedot air dari bawah menurunkan tekanan di sisi masuknya sendiri. Jika tekanan turun sampai tekanan uap, air mendidih di sana dan pompa berkavitasi, kehilangan tinggi tekan dan menggerogoti impelernya (Bab 3). Tinggi tekan yang tersedia di atas tekanan uap pada sisi masuk disebut <b>NPSH</b>:</p>
      <div class="eq">${tex(String.raw`\mathrm{NPSH}_A = \frac{p_\text{atm} - p_v}{\rho g} - z_s - h_{L}`)}</div>
      <p>Atmosfer menyumbang ${f(NP.atm)} m air; tekanan uap pada 20 °C memakan ${f(NP.vap, 3)} m. Dengan pompa ${NP.lift} m di atas bak hisap dan kehilangan hisap ${NP.loss} m, NPSH<sub>A</sub> = ${f(NP.avail)} m. Pabrikan menyatakan pompa ini membutuhkan NPSH<sub>R</sub> = ${f(NP.req, 1)} m, sehingga aman, tetapi hanya sampai tinggi angkat ${f(NP.maxLift)} m.</p>
      <p>Tidak ada pompa hisap, sekuat apa pun, yang dapat mengangkat air dingin lebih dari sekitar ${f(NP.atm - NP.vap, 0)} m: atmosferlah yang mendorongnya. Sumur dalam menempatkan pompa di dasar.</p>`,
    cam: cam('npsh', 19, { az: -6, el: 4 }), lit: 'margin', look: {}, scene: 'npsh',
    fig: "Tinggi angkat hisap dan anggaran tinggi tekannya",
  },
  {
    kicker: '4.5', title: "Palu air", sub: "menghentikan kolom air",
    body: `
      <p class="lede">Tutup katup seketika di ujung pipa panjang, dan air yang menabraknya berhenti mendadak. Penghentian itu tidak bisa menjalar ke seluruh pipa sekaligus: ia merambat ke hulu sebagai gelombang tekanan dengan kecepatan bunyi di dalam pipa, <i>a</i>, menaikkan tekanan sebesar lonjakan <b>Joukowsky</b>:</p>
      <div class="eq">${tex(String.raw`\Delta p = \rho\, a\, \Delta V, \qquad \Delta H = \frac{a\,\Delta V}{g}`)}</div>
      <p>Untuk air dengan kecepatan ${HM.V} m/s di pipa induk baja dengan <i>a</i> ≈ ${HM.a} m/s (lebih kecil daripada ${HM.aWater} m/s pada air saja, karena dinding pipa meregang), Δ<i>p</i> = ${f(HM.dp / 1e6, 2)} MPa, sekitar ${f(HM.atm, 0)} atmosfer, atau ${f(HM.dH, 0)} m tinggi tekan.</p>
      <p>Gelombang itu mencapai waduk setelah <i>L</i>/<i>a</i> = ${f(HM.L / HM.a, 1)} s, dipantulkan sebagai penurunan tekanan, lalu kembali: tekanan berosilasi dengan periode 4<i>L</i>/<i>a</i> = ${f(HM.period, 0)} s sampai gesekan meredamnya. Menutup lebih lambat daripada 2<i>L</i>/<i>a</i> = ${f(HM.tc, 0)} s membuat gelombang pelepas kembali sebelum katup tertutup, sehingga lonjakannya lebih kecil; itulah sebabnya katup besar ditutup perlahan, dan mengapa sistem dilengkapi tangki lonjakan.</p>
      <p class="hintline">Ditampilkan ${HM.slow}× lebih lambat, tanpa gesekan.</p>`,
    cam: cam('hammer', 25, { az: -6, el: 4 }), lit: 'surge', look: {}, scene: 'hammer',
    fig: "Lonjakan tekanan yang berlari naik di pipa induk",
  },
];

export const PLATES = {
  plant: { text: `Air jatuh dari waduk melalui pipa pesat ke turbin, lalu keluar ke air hilir. Generator berada pada poros turbin.`,
    facts: () => [['Q', `${f(PL.Q, 0)} m³/s`], ['H', `${PL.H} m`], ['η', PL.eta], ['P', `${f(PL.P / 1e6, 2)} MW`]] },
  head: { text: `Tinggi tekan adalah selisih ketinggian dari satu permukaan bebas ke permukaan bebas lainnya. Setiap meternya bernilai ρg = ${f(PL.rho * M.G, 0)} J per meter kubik air.`,
    facts: () => [['ρgQH', `${f(PL.Pin / 1e6, 2)} MW`], ["× η", `${f(PL.P / 1e6, 2)} MW`], ["satu tahun pada keluaran penuh", `${f(PL.year / 1000, 1)} GWh`]] },
  wheel: { text: `Mangkuk dibelah dua oleh bilah tengah yang membagi pancaran dan membalikkan tiap separuhnya.`,
    facts: () => [['buckets', PE.buckets], ["kecepatan mangkuk u", `${f(PE.u, 1)} m/s`], ['radius', `${PE.R} m`], ['rpm', f(PE.rpm, 0)]] },
  jet: { text: `Nosel mengubah seluruh tinggi tekan menjadi kecepatan (mengabaikan kehilangan kecilnya).`,
    facts: () => [['H', `${PE.H} m`], ["v = √(2gH)", `${f(PE.v, 2)} m/s`], ["½v² = gH", `${f(PE.v ** 2 / 2, 0)} J/kg`]] },
  pump: { text: `Kurva pompa ini: tinggi tekan yang diberikannya pada setiap debit.`,
    facts: () => [["tinggi tekan tutup (shut-off)", `${M.PUMP.H0} m`], ["pada 0.05 m³/s", `${f(M.pumpH(0.05), 1)} m`], ["pada 0.10 m³/s", `${f(M.pumpH(0.1), 1)} m`]] },
  system: { text: `Tinggi tekan yang dibutuhkan pipa: tinggi angkat ke tangki atas, ditambah kehilangan yang bertambah sebagai Q².`,
    facts: () => [["tinggi angkat statis", `${M.SYS.z} m`], ["k (katup terbuka)", M.SYS.k], ["pada 0.10 m³/s", `${f(M.sysH(0.1), 1)} m`]] },
  op: { text: `Tempat pompa dan sistem sepakat. Mencekik katup menggesernya naik di sepanjang kurva pompa.`,
    facts: () => [['Q', `${f(OP.Q, 3)} m³/s`], ['H', `${f(OP.H, 1)} m`], ["dengan k = 3000", `${f(M.operating(3000).Q, 3)} m³/s pada ${f(M.operating(3000).H, 1)} m`]] },
  suction: { text: `Pompa berada di atas bak hisap; atmosfer mendorong air naik melalui pipa hisap ke pompa.`,
    facts: () => [["tinggi angkat (pelajaran)", `${NP.lift} m`], ["kehilangan hisap", `${NP.loss} m`]] },
  margin: { text: `Batang biru adalah NPSH yang tersedia; garis merah adalah yang dibutuhkan pompa. Naikkan pompa dan batang itu menyusut sampai pompa berkavitasi.`,
    facts: () => [['(p_atm)/ρg', `${f(NP.atm, 3)} m`], ['p_v/ρg', `${f(NP.vap, 3)} m`], ["NPSH_A pada 4 m", `${f(NP.avail, 2)} m`], ["tinggi angkat aman tertinggi", `${f(NP.maxLift, 2)} m`]] },
  main: { text: `Sebuah pipa induk baja panjang dari waduk ke sebuah katup. Sebelum katup menutup, air mengalir dengan kecepatan ${HM.V} m/s.`,
    facts: () => [['L', `${HM.L} m`], ['a', `${HM.a} m/s`], ['V', `${HM.V} m/s`], ['L/a', `${f(HM.L / HM.a, 2)} s`]] },
  surge: { text: `Garis merah adalah perubahan tinggi tekan di sepanjang pipa. Di belakang setiap muka gelombang, air telah berhenti (atau berbalik); muka gelombang membawa kabar itu dengan kecepatan a.`,
    facts: () => [["ΔH = aV/g", `${f(HM.dH, 1)} m`], ["Δp = ρaV", `${f(HM.dp / 1e6, 3)} MPa`], ["periode 4L/a", `${f(HM.period, 1)} s`]] },
};
