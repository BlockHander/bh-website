// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const S = Object.fromEntries(M.STORES.map(s => [s.key, s]));

export const PAGES = [
  {
    kicker: "Bab 6", title: "Air, batuan, dan umpan balik", sub: "bagaimana air membentuk planet, dan bagaimana sistem Bumi melawan balik",
    body: `
      <p class="lede">Permukaan Bumi dibentuk oleh empat sistem yang saling berinteraksi: batuan <b>geosfer</b>, air <b>hidrosfer</b>, udara <b>atmosfer</b>, dan kehidupan <b>biosfer</b>. Air mengikat semuanya.</p>
      <p>Gambar memperlihatkan satu cara kecilnya. Air meresap ke celah batuan. Ketika membeku ia memuai dan mendesak celah itu melebar; ia mencair, meresap lebih dalam, dan membeku lagi. Selama banyak musim dingin, <b>pembajian es</b> ini membelah bongkahan batu dan membentuk lereng batuan pecah di bawah tebing.</p>
      <p>Bab ini dimulai dengan sifat-sifat yang membuat air begitu tidak biasa, mengikutinya saat ia memecah batuan, membawa sedimen, dan bersirkulasi di antara laut, udara, es, dan tanah, lalu berakhir dengan <b>umpan balik</b>: bagaimana perubahan pada satu sistem dapat memicu perubahan pada sistem lain yang memperkuat atau meredam perubahan pertama.</p>`,
    cam: { target: [ST.frost, 0.3, 0], az: 12, el: 12, dist: 33 }, lit: 'icewedge', look: {}, scene: 'frost',
    fig: "Pembajian es",
  },
  {
    kicker: '6.1', title: "Sifat air yang tidak biasa", sub: "mengapa es mengapung dan lautan menstabilkan iklim",
    body: `
      <p class="lede">Molekul air bengkok, dengan ujung oksigen yang sedikit negatif dan ujung hidrogen yang sedikit positif, sehingga molekul air saling melekat melalui <b>ikatan hidrogen</b>. Hampir semua perilaku air yang tidak biasa berasal dari situ.</p>
      <p><b>Es mengapung.</b> Kebanyakan zat paling padat sebagai padatan. Air paling padat sebagai cairan pada 4 °C (kurva). Saat membeku, ikatan hidrogen mengunci molekul ke dalam kisi terbuka, dan massa yang sama memakan ruang sekitar ${pc(M.EXPAND)} lebih banyak. Es (${M.ICE} g/cm³) mengapung dengan sekitar ${pc(M.SUNK_FRESH)} bagiannya di bawah permukaan dalam air tawar (sekitar ${pc(M.SUNK_SEA)} dalam air laut). Danau membeku dari atas ke bawah, dan es menyekat air di bawahnya, sehingga kehidupan bertahan sepanjang musim dingin.</p>
      <p><b>Air menyimpan panas.</b> Kalor jenisnya ${M.CP.water} J/(g·°C), sekitar ${F(M.CP_RATIO)} kali granit (${M.CP.granite}). Sinar Matahari yang sama memanaskan batuan lima kali lebih banyak daripada air, sehingga lautan memanas dan mendingin dengan lambat dan iklim pesisir lebih sejuk daripada daratan dalam. Melelehkan es memerlukan ${M.LATENT.melt} J/g dan menguapkan air ${k(M.LATENT.boil)} J/g; panas itu dilepaskan lagi ketika uap mengembun di awan, menggerakkan badai dan memindahkan panas dari tropis ke arah kutub.</p>
      <p><b>Air melarutkan.</b> Ujung-ujungnya yang bermuatan menarik ion keluar dari mineral, itulah sebabnya sungai membawa garam terlarut ke laut, dan mengapa air begitu efektif melapukkan batuan (halaman 6.2).</p>
      <p><b>Air mengalir dan memiliki tegangan permukaan.</b> Ia meresap ke tanah dan celah melalui aksi kapiler, membawa sedimen, dan ketika membeku dalam gletser, ia mengikis lembah menjadi berbentuk U.</p>`,
    cam: { target: [ST.water, -0.8, 0], az: 0, el: 4, dist: 39 }, lit: 'peak', look: {}, scene: 'water',
    fig: "Massa jenis air dan es yang mengapung",
  },
  {
    kicker: '6.2', title: "Air memecah batuan", sub: "pelapukan, fisik dan kimia",
    body: `
      <p class="lede"><b>Pelapukan</b> memecah batuan di tempatnya berada. Air menggerakkan sebagian besarnya.</p>
      <p><b>Pelapukan fisik</b> memecah batuan menjadi bagian yang lebih kecil tanpa mengubah penyusunnya. Pada <b>pembajian es</b> (gambar), air membeku di celah dan memuai sekitar ${pc(M.EXPAND)}; es mendorong dinding terpisah, dan setiap siklus beku–cair membuka celah sedikit lebih lebar. Ini paling cepat di tempat suhu sering melintasi 0 °C, di pegunungan dan di iklim sedang yang dingin. Air juga mengikis batuan dengan membawa butiran yang menggerusnya (abrasi), dan akar tumbuhan juga mengganjal celah hingga terbuka.</p>
      <p><b>Pelapukan kimia</b> mengubah mineralnya sendiri. Air hujan menyerap karbon dioksida dan menjadi asam lemah, asam karbonat, yang melarutkan batu gamping:</p>
      <div class="eq">${tex(String.raw`\text{CaCO}_3 + \text{H}_2\text{O} + \text{CO}_2 \rightarrow \text{Ca}^{2+} + 2\,\text{HCO}_3^{-}`)}</div>
      <p>Selama ribuan tahun ini melubangi gua dan lubang pelarutan. Air juga mengubah feldspar, mineral paling umum dalam granit, menjadi lempung, dan oksigen yang terlarut dalam air mengaratkan mineral berkandungan besi menjadi merah (oksidasi).</p>
      <p>Keduanya bekerja bersama. Pelapukan fisik memecah batuan menjadi bagian yang lebih kecil dengan luas permukaan lebih besar, tempat air dapat menyerangnya secara kimia. Pelapukan kimia paling cepat di tempat yang hangat dan basah, itulah sebabnya tanah tropis begitu dalam.</p>`,
    cam: { target: [ST.frost, 0.3, 0], az: 12, el: 12, dist: 33 }, lit: 'wedge', look: {}, scene: 'frost',
    fig: "Pembajian es",
  },
  {
    kicker: '6.3', title: "Air memindahkan dan memilah sedimen", sub: "erosi, pengendapan, dan siklus batuan",
    body: `
      <p class="lede"><b>Erosi</b> membawa pergi material yang telah lapuk, oleh air, angin, es, dan gravitasi. Air mengalir melakukan sebagian besarnya, dan seberapa banyak yang dapat dibawanya bergantung pada seberapa cepat ia mengalir.</p>
      <table class="data">
        <tr><th>sedimen</th><th>ukuran butir (mm)</th><th>terasa</th></tr>
        ${M.GRAINS.map(([n, d, f]) => `<tr><td>${n}</td><td>${d}</td><td>${f}</td></tr>`).join('')}
      </table>
      <p><b>Gambar.</b> Aliran sungai yang cepat dan curam membawa butiran dari semua ukuran. Di tempat ia memasuki danau, ia melambat, dan menjatuhkan muatannya berurutan: kerikil lebih dulu, dekat muara; lalu pasir; lanau lebih jauh; dan lempung paling halus hanya di tempat air hampir diam. <b>Pemilahan</b> ini membangun delta dan melapisi sedimen menurut ukuran. Banjir, yang mengalir lebih cepat, dapat memindahkan bongkahan batu yang diam sepanjang tahun lainnya.</p>
      <p><b>Siklus batuan.</b> Terkubur di bawah lapisan yang lebih banyak, sedimen ditekan dan disemen menjadi <b>batuan sedimen</b>: konglomerat dari kerikil, batu pasir dari pasir, serpih dari lumpur. Panas dan tekanan jauh di bawah tanah dapat mengubah batuan apa pun menjadi <b>batuan metamorf</b> (serpih menjadi sabak, batu gamping menjadi marmer), dan batuan yang meleleh lalu mendingin lagi menjadi <b>batuan beku</b>, seperti granit atau basalt. Pengangkatan membawa semuanya kembali ke permukaan untuk dilapukkan lagi. Tektonik lempeng menggerakkan separuh dalam siklus ini dan air separuh permukaannya.</p>`,
    cam: { target: [ST.stream, 0.2, 0], az: 8, el: 14, dist: 42 }, lit: 'gravel', look: {}, scene: 'stream',
    fig: "Aliran sungai memilah muatannya",
  },
  {
    kicker: '6.4', title: "Siklus air", sub: "di mana air Bumi berada, dan bagaimana ia bergerak",
    body: `
      <p class="lede">Bumi memiliki sekitar ${k(M.TOTAL / 1e6)} juta km³ air. Hampir semuanya ada di lautan; hanya sekitar ${pc(M.FRESH, 1)} yang tawar, dan sebagian besarnya beku atau di bawah tanah.</p>
      <table class="data">
        <tr><th>reservoir</th><th>km³</th><th>bagian</th></tr>
        ${M.STORES.map(s => `<tr><td>${s.name}</td><td>${s.km3.toLocaleString('en-US')}</td><td>${(100 * M.share(s.km3)).toPrecision(s.km3 > 1e7 ? 3 : 2)}%</td></tr>`).join('')}
      </table>
      <p><b>Gambar</b> menampilkan setiap reservoir sebagai kubus yang volumenya sesuai dengan airnya, sehingga lautan membuat yang lain tampak kerdil. Sinar Matahari menguapkan air, sebagian besar dari lautan; uap naik, mendingin, dan mengembun menjadi awan, jatuh sebagai hujan dan salju, dan kembali melalui sungai dan air tanah.</p>
      <p><b>Seberapa cepat?</b> Setiap tahun sekitar ${k(M.FLOWS.oceanEvap * 1000)} km³ menguap dari lautan dan ${k(M.FLOWS.landEvap * 1000)} km³ dari daratan dan tumbuhan, sementara udara hanya menampung ${k(S.air.km3)} km³ pada saat tertentu. Jadi sebuah molekul air tinggal di udara selama sekitar</p>
      <div class="eq">${tex(String.raw`\frac{${k(S.air.km3)}\ \text{km}^3}{${k((M.FLOWS.oceanEvap + M.FLOWS.landEvap) * 1000)}\ \text{km}^3/\text{yr}} \times 365\ \tfrac{\text{days}}{\text{yr}} \approx ${Math.round(M.AIR_DAYS)}\ \text{days}`)}</div>
      <p>Penalaran yang sama memberikan rata-rata lama tinggal sebuah molekul di lautan sekitar ${k(Math.round(M.OCEAN_YEARS / 100) * 100)} tahun. Sungai membawa sekitar ${k(M.FLOWS.runoff * 1000)} km³ per tahun dari daratan kembali ke laut, menyeimbangkan hujan tambahan yang jatuh di daratan.</p>`,
    cam: { target: [ST.cycle - 0.6, 0.4, 0], az: 0, el: 8, dist: 42 }, lit: 'flows', look: {}, scene: 'cycle',
    fig: "Siklus air, sesuai skala volume",
  },
  {
    kicker: '6.5', title: "Umpan balik dalam sistem Bumi", sub: "perubahan yang memperkuat atau meredam dirinya sendiri",
    body: `
      <p class="lede"><b>Umpan balik</b> adalah sebuah lingkaran: perubahan pada satu bagian sistem Bumi menyebabkan perubahan di tempat lain yang kembali dan memengaruhi perubahan pertama. <b>Umpan balik positif</b> memperkuatnya; <b>umpan balik negatif</b> meredamnya.</p>
      <p><b>Umpan balik es–albedo</b> (positif), dalam gambar. <b>Albedo</b> adalah bagian sinar Matahari yang dipantulkan permukaan: sekitar ${pc(M.ALBEDO.snow)} untuk salju segar, ${pc(M.ALBEDO.ice)} untuk es laut, hanya ${pc(M.ALBEDO.ocean)} untuk laut terbuka. Di bawah ${M.SUN_EX} W/m² sinar Matahari (hipotetis),</p>
      <div class="eq">${tex(String.raw`\text{ice: } ${M.SUN_EX}(1 - ${M.ALBEDO.ice}) = ${M.ICE_ABS}\ \text{W/m}^2`)}</div>
      <div class="eq">${tex(String.raw`\text{ocean: } ${M.SUN_EX}(1 - ${M.ALBEDO.ocean}) = ${M.SEA_ABS}\ \text{W/m}^2`)}</div>
      <p>sehingga air terbuka menyerap ${F(M.FEED_RATIO)} kali lebih banyak. Jika Arktik menghangat dan sebagian es mencair, air yang lebih gelap menyerap lebih banyak sinar Matahari, yang menghangatkannya lebih lanjut dan melelehkan lebih banyak es. Es laut Arktik pada bulan September telah menyusut sekitar ${M.SEAICE_TREND}% per dekade sejak pencatatan satelit dimulai pada 1979, dan Arktik menghangat beberapa kali lebih cepat daripada rata-rata global.</p>
      <p><b>Umpan balik lain.</b> Udara yang lebih hangat menampung lebih banyak uap air, yang sendiri merupakan gas rumah kaca (positif). Permafrost yang mencair melepaskan karbon dioksida dan metana (positif). Selama ratusan ribu tahun, pelapukan kimia bertindak sebagai termostat (negatif): iklim yang lebih hangat dan basah melapukkan batuan lebih cepat, menarik karbon dioksida dari udara dan mendinginkan planet.</p>
      <p><b>Sistem yang berinteraksi.</b> Umpan balik melintasi sistem: hilangnya tumbuhan akibat kekeringan (biosfer) membuat tanah terbuka terhadap erosi (geosfer), yang mengurangi jumlah hujan yang meresap (hidrosfer). Membangun bendungan, menebang hutan, atau mengaspal lahan juga memicu rantai seperti ini.</p>`,
    cam: { target: [ST.feedback - 0.4, 0.8, 0], az: 10, el: 14, dist: 39 }, lit: 'absorbed', look: {}, scene: 'feedback',
    fig: "Umpan balik es–albedo",
  },
];

export const PLATES = {
  // 6.1
  density: { text: "Massa jenis air cair dari 0 sampai 20 °C (CRC Handbook). Naik hingga puncak pada 4 °C, lalu turun.", facts: s => { const T = M.waterT(s.c); return [['temperature', `${F(T)} °C`], ['density', `${M.rhoAt(T).toFixed(5)} g/cm³`]]; } },
  peak: { text: "Air paling padat pada 4 °C. Pada musim dingin, air 4 °C tenggelam ke dasar danau sementara air yang lebih dingin dan es tetap di atas.", facts: () => [['density', `${M.RHO[2][1]} g/cm³`]] },
  glass: { text: "Air cair mendekati 0 °C.", facts: () => [['density', `${M.RHO[0][1]} g/cm³`]] },
  ice: { text: "Es mengapung karena kisi kristalnya yang terbuka membuatnya kurang padat daripada air cair.", facts: () => [['density', `${M.ICE} g/cm³`], ["di bawah permukaan", pc(M.SUNK_FRESH)]] },
  // 6.2
  rock: { text: "Batuan terbelah di sepanjang celah: setiap pembekuan membukanya lebih lebar.", facts: () => [] },
  wedge: { text: "Air cair meresap ke dalam celah.", facts: s => [['stage', M.phaseOf(M.frostU(s.c))]] },
  icewedge: { text: "Es: air yang sama memakan ruang sekitar 9% lebih banyak, dan menekan dinding.", facts: () => [['expansion', pc(M.EXPAND, 1)]] },
  // 6.3
  channel: { text: "Aliran sungai yang curam. Air deras dapat mengangkat dan menggulingkan butiran yang lebih besar.", facts: () => [] },
  lake: { text: "Di tempat aliran memasuki air tenang ia melambat dan menjatuhkan apa yang dibawanya.", facts: () => [] },
  ...Object.fromEntries(M.GRAINS.map(([n, d]) => [n, { text: `${n[0].toUpperCase() + n.slice(1)}: ${d} mm. ${n === 'gravel' ? "Butiran terberat jatuh lebih dulu, dekat muara." : n === 'clay' ? "Butiran terhalus mengendap terakhir, jauh di air tenang." : "Mengendap di antara butiran yang lebih kasar dan lebih halus."}`, facts: () => [['size', `${d} mm`]] }])),
  // 6.4
  ...Object.fromEntries(M.STORES.map(s => [s.key, { text: `${s.name}.`, facts: () => [['volume', `${s.km3.toLocaleString('en-US')} km³`], ['share', `${(100 * M.share(s.km3)).toPrecision(s.km3 > 1e7 ? 3 : 2)}%`]] }])),
  flows: { text: "Air menguap, mengembun, jatuh sebagai hujan dan salju, dan mengalir kembali ke laut.", facts: () => [["penguapan laut", `${k(M.FLOWS.oceanEvap * 1000)} km³/yr`], ['runoff', `${k(M.FLOWS.runoff * 1000)} km³/yr`], ["waktu di udara", `sekitar ${Math.round(M.AIR_DAYS)} hari`]] },
  // 6.5
  ocean5: { text: "Laut terbuka itu gelap: ia menyerap sebagian besar sinar Matahari yang mengenainya.", facts: () => [['albedo', `${M.ALBEDO.ocean}`], ['absorbed', `${M.SEA_ABS} W/m²`]] },
  seaice: { text: "Es laut itu terang: ia memantulkan banyak sinar Matahari kembali ke angkasa.", facts: s => [['albedo', `${M.ALBEDO.ice}`], ['cover', pc(M.iceFrac(s.c))]] },
  sunin: { text: "Sinar Matahari yang masuk, dan bagian yang dipantulkan tiap permukaan (panah yang kembali).", facts: () => [['sunlight', `${M.SUN_EX} W/m²`]] },
  absorbed: { text: "Energi rata-rata yang diserap. Saat es mundur nilainya naik, menghangatkan air dan melelehkan lebih banyak es: umpan balik positif.", facts: s => [['absorbed', `${k(M.meanAbs(M.iceFrac(s.c)))} W/m²`]] },
};
