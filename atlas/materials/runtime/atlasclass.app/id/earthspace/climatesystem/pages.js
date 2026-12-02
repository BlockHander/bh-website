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
    kicker: "Bab 7", title: "Iklim dan siklus karbon", sub: "apa yang menentukan suhu Bumi, dan apa yang mengubahnya",
    body: `
      <p class="lede">Iklim Bumi ditentukan oleh sebuah keseimbangan: energi yang datang sebagai sinar Matahari dan energi yang pergi sebagai panas. Apa pun yang menggeser keseimbangan itu, dari bentuk orbit Bumi hingga gas-gas di udaranya, mengubah iklim.</p>
      <p>Gambar memperlihatkan keseimbangan itu. Sinar Matahari masuk; sekitar ${pc(M.ALBEDO)} dipantulkan langsung kembali; sisanya memanaskan tanah, yang memancarkan panas sebagai inframerah. Gas-gas di udara menyerap sebagian besar inframerah itu dan mengirim sebagiannya kembali ke bawah, sehingga permukaan tetap jauh lebih hangat daripada seharusnya.</p>
      <p>Bab ini menghitung anggarannya, mengikuti karbon melalui udara, laut, tumbuhan, dan batuan, melihat apa yang telah mengubah iklim di masa lalu, membaca catatan karbon dioksida sejak 1959, dan berakhir dengan cara para ilmuwan memperkirakan iklim hingga 2100.</p>`,
    cam: { target: [ST.budget - 1.6, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'infrared', look: {}, scene: 'budget',
    fig: "Anggaran energi Bumi",
  },
  {
    kicker: '7.1', title: "Anggaran energi Bumi", sub: "sinar Matahari masuk, panas keluar, dan efek rumah kaca",
    body: `
      <p class="lede">Pada jarak Bumi, sinar Matahari membawa ${k(M.SOLAR)} W/m² ke permukaan yang menghadap Matahari. Bumi menangkapnya pada cakram seluas πR² tetapi menyebarkannya ke seluruh bola yang berputar seluas 4πR², jadi rata-rata di seluruh permukaan adalah seperempatnya:</p>
      <div class="eq">${tex(String.raw`\frac{${k(M.SOLAR)}\ \text{W/m}^2}{4} \approx ${k(M.INCOMING)}\ \text{W/m}^2`)}</div>
      <p><b>Dipantulkan.</b> Awan, es, salju, dan tanah yang terang memantulkan sekitar ${pc(M.ALBEDO)} darinya (<b>albedo</b> Bumi). Sisanya diserap:</p>
      <div class="eq">${tex(String.raw`${k(M.INCOMING)} \times (1 - ${M.ALBEDO}) \approx ${k(M.ABSORBED)}\ \text{W/m}^2`)}</div>
      <p><b>Dipancarkan.</b> Benda hangat memancarkan energi sebesar σT⁴ (hukum Stefan–Boltzmann). Jika Bumi tidak punya atmosfer, ia akan memanas sampai memancarkan tepat sebanyak yang diserapnya:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{${k(M.ABSORBED)}}{${M.SIGMA.toExponential(2).replace('e-8', '')} \times 10^{-8}}\right)^{1/4} \approx ${k(M.T_BARE)}\ \text{K} \;(${k(M.toC(M.T_BARE))}\ ^\circ\text{C})`)}</div>
      <p><b>Efek rumah kaca.</b> Rata-rata permukaan Bumi sekitar ${M.T_REAL} K (${k(M.toC(M.T_REAL))} °C), sekitar ${k(M.GREENHOUSE)} °C lebih hangat. Sinar Matahari menembus udara, tetapi inframerah yang dilepaskan tanah diserap oleh <b>gas rumah kaca</b> (uap air, karbon dioksida, metana, dinitrogen oksida), yang memancarkan kembali sebagian ke bawah (panah biru). Permukaan memanas sampai panas yang lepas ke angkasa kembali sama dengan sinar Matahari yang diserap.</p>
      <p><b>Tidak seimbang.</b> Menambah gas rumah kaca menahan sedikit lebih banyak panas, sehingga kini Bumi menyerap sedikit lebih banyak daripada yang dipancarkannya, mendekati 1 W/m² rata-rata. Sekitar 90% energi tambahan itu masuk ke lautan.</p>`,
    cam: { target: [ST.budget - 1.6, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'backrad', look: {}, scene: 'budget',
    fig: "Anggaran energi Bumi",
  },
  {
    kicker: '7.2', title: "Siklus karbon", sub: "tempat karbon disimpan, dan bagaimana ia berpindah",
    body: `
      <p class="lede">Karbon berpindah di antara <b>atmosfer</b>, <b>biosfer</b>, <b>hidrosfer</b>, dan <b>geosfer</b>. Gambar menampilkan tiap simpanan sebagai kubus yang volumenya sesuai dengan karbon di dalamnya (miliaran ton karbon, GtC; IPCC AR6, dibulatkan).</p>
      <table class="data">
        <tr><th>simpanan</th><th>GtC</th></tr>
        ${M.STORES.map(s => `<tr><td>${s.name}</td><td>${s.gtc.toLocaleString('en-US')}</td></tr>`).join('')}
      </table>
      <p><b>Aliran alami besar tetapi seimbang.</b> Tumbuhan menyerap sekitar ${M.NATURAL.photosynthesis} GtC per tahun lewat fotosintesis, dan respirasi serta pembusukan mengembalikan jumlah yang hampir sama. Laut menyerap dan melepaskan kira-kira ${M.NATURAL.oceanSwap} GtC per tahun. Selama jutaan tahun, pelapukan batuan dan penimbunan cangkang karbonat memindahkan karbon ke geosfer, dan gunung berapi mengembalikannya.</p>
      <p><b>Manusia menambahkan aliran satu arah.</b> Pada 2023, pembakaran bahan bakar fosil melepaskan ${M.HUMAN.fossil} GtC (sekitar ${k(M.HUMAN.fossil * M.CO2_GTC)} miliar ton CO₂), dan pembukaan lahan menambah ${M.HUMAN.landUse} GtC (Global Carbon Budget 2024). Ke mana perginya ${F(M.EMITTED)} GtC itu?</p>
      <table class="data">
        <tr><th>penyerap</th><th>GtC</th><th>bagian</th></tr>
        <tr><td>tetap di udara</td><td>${M.SINKS.air}</td><td>${pc(M.SINKS.air / M.EMITTED)}</td></tr>
        <tr><td>masuk ke laut</td><td>${M.SINKS.ocean}</td><td>${pc(M.SINKS.ocean / M.EMITTED)}</td></tr>
        <tr><td>masuk ke tumbuhan darat dan tanah</td><td>${M.SINKS.land}</td><td>${pc(M.SINKS.land / M.EMITTED)}</td></tr>
      </table>
      <p>Setiap satu bagian per juta CO₂ di udara setara sekitar ${M.PPM_GTC} GtC, sehingga ${M.SINKS.air} GtC yang tetap di udara menaikkannya sebesar</p>
      <div class="eq">${tex(String.raw`\frac{${M.SINKS.air}\ \text{GtC}}{${M.PPM_GTC}\ \text{GtC/ppm}} \approx ${F(M.PPM_RISE)}\ \text{ppm}`)}</div>
      <p>Karbon yang diserap laut membentuk asam karbonat: air laut permukaan telah menjadi sekitar 0.1 satuan pH lebih asam sejak sebelum era industri, yang membuat terumbu karang dan kerang lebih sulit membangun cangkangnya.</p>`,
    cam: { target: [ST.carbon - 0.6, 0.2, 0], az: 0, el: 8, dist: 43 }, lit: 'human', look: {}, scene: 'carbon',
    fig: "Simpanan karbon, sesuai skala",
  },
  {
    kicker: '7.3', title: "Mengapa iklim berubah", sub: "orbit, Matahari, gunung berapi, dan gas rumah kaca",
    body: `
      <p class="lede">Apa pun yang mengubah jumlah sinar Matahari yang diserap Bumi, atau jumlah panas yang lepas, mengubah iklim. Penyebab-penyebabnya bekerja dalam rentang waktu yang sangat berbeda.</p>
      <p><b>Orbit Bumi</b> (puluhan hingga ratusan ribu tahun). Tiga siklus lambat, yaitu <b>siklus Milankovitch</b>, mengubah cara sinar Matahari tersebar menurut musim dan lintang (gambar, digambar berlebihan):</p>
      <table class="data">
        <tr><th>siklus</th><th>yang berubah</th><th>rentang</th><th>sekitar setiap</th></tr>
        ${M.MILANK.map(m => `<tr><td>${m.name}</td><td>${m.what}</td><td>${m.range}</td><td>${m.period.toLocaleString('en-US')} years</td></tr>`).join('')}
      </table>
      <p>Siklus-siklus ini mengatur zaman es. Pada puncak glasial terakhir, sekitar ${k(M.LGM.kyr * 1000)} tahun lalu, Bumi rata-rata sekitar ${M.LGM.colder} °C lebih dingin dan permukaan laut sekitar ${M.LGM.sea} m lebih rendah. Udara yang terperangkap dalam es Antarktika menunjukkan CO₂ berayun antara sekitar ${M.ICE_CORE.lo} ppm pada zaman es dan ${M.ICE_CORE.hi} ppm pada masa hangat selama ${k(M.ICE_CORE.kyr * 1000)} tahun. Orbit memulai setiap perubahan dan CO₂ memperkuatnya: sebuah umpan balik.</p>
      <p><b>Matahari</b> (tahunan hingga miliaran tahun). Keluarannya bervariasi sekitar 0.1% selama siklus bintik Matahari 11 tahun. Selama miliaran tahun, Matahari telah menjadi lebih terang sekitar 30%.</p>
      <p><b>Gunung berapi</b> (satu atau dua tahun). Letusan besar menempatkan tetesan belerang di stratosfer yang memantulkan sinar Matahari: setelah Gunung Pinatubo pada 1991, Bumi mendingin sekitar 0.5 °C selama kurang lebih satu tahun.</p>
      <p><b>Lempeng dan kehidupan</b> (jutaan tahun atau lebih). Benua yang bergerak mengubah arus laut dan tempat es dapat terbentuk; pembentukan pegunungan mempercepat pelapukan, yang menurunkan CO₂.</p>
      <p><b>Gas rumah kaca</b> (puluhan tahun hingga ribuan tahun). Sejak 1800-an, kenaikan CO₂ dan gas lain akibat aktivitas manusia telah menjadi penyebab utama perubahan.</p>`,
    cam: { target: [ST.milank - 0.4, 0.4, 0], az: 0, el: 28, dist: 36 }, lit: 'tilt', look: {}, scene: 'milank',
    fig: "Orbit dan sumbu Bumi, berubah perlahan",
  },
  {
    kicker: '7.4', title: "Catatan karbon dioksida", sub: "kurva Keeling, 1959 hingga sekarang",
    body: `
      <p class="lede">Pada 1958 Charles David Keeling mulai mengukur karbon dioksida di Mauna Loa, sebuah gunung berapi di Hawaii, jauh dari kota dan hutan. Pengukuran berlanjut hingga kini (NOAA). Gambar menampilkannya.</p>
      <table class="data">
        <tr><th>tahun</th><th>CO₂ (ppm, rata-rata tahunan)</th></tr>
        ${M.MLO.map(([y, p]) => `<tr><td>${y}</td><td>${p}</td></tr>`).join('')}
      </table>
      <p><b>Naik, dan makin cepat.</b> CO₂ naik ${F(M.RISE)} ppm dari ${M.MLO[0][0]} ke ${M.MLO[2][0]}:</p>
      <div class="eq">${tex(String.raw`\frac{${M.MLO[1][1]} - ${M.MLO[0][1]}}{${M.MLO[1][0] - M.MLO[0][0]}\ \text{yr}} \approx ${F(M.RATE_EARLY)}\ \tfrac{\text{ppm}}{\text{yr}}, \quad \frac{${M.MLO[2][1]} - ${M.MLO[1][1]}}{${M.MLO[2][0] - M.MLO[1][0]}\ \text{yr}} \approx ${F(M.RATE_LATE)}\ \tfrac{\text{ppm}}{\text{yr}}`)}</div>
      <p>Sebelum era industri nilainya sekitar ${M.PRE} ppm (dari inti es), sehingga udara kini mengandung sekitar ${pc(M.MLO[2][1] / M.PRE - 1)} lebih banyak CO₂, lebih tinggi daripada kapan pun dalam catatan inti es ${k(M.ICE_CORE.kyr * 1000)} tahun.</p>
      <p><b>Gerigi tahunan.</b> Setiap musim semi dan musim panas, hutan Belahan Bumi Utara tumbuh dan menyerap CO₂; setiap musim gugur dan musim dingin, pembusukan melepaskannya. Kadarnya memuncak sekitar bulan Mei dan turun sekitar bulan September, berayun sekitar ${2 * M.SEASON} ppm: planet yang bernapas.</p>
      <p><b>Bagaimana kita tahu itu berasal dari bahan bakar fosil.</b> Karbon fosil berumur jutaan tahun, sehingga telah kehilangan seluruh karbon-14 radioaktifnya, dan tumbuhan lebih menyukai karbon-12 yang ringan saat membentuknya. Seiring naiknya CO₂, bagian karbon-14 dan karbon-13 di udara menurun, seperti yang diramalkan oleh pembakaran karbon fosil. Oksigen di udara juga turun sedikit, karena pembakaran menggunakannya.</p>`,
    cam: { target: [ST.keeling, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'keel', look: {}, scene: 'keeling',
    fig: "Kurva Keeling",
  },
  {
    kicker: '7.5', title: "Memperkirakan iklim", sub: "model, skenario, dan proyeksinya",
    body: `
      <p class="lede"><b>Model iklim</b> membagi atmosfer, lautan, es, dan daratan menjadi kisi 3-D dan memajukan hukum fisika dalam waktu langkah demi langkah: energi, gerak, air, karbon. Para ilmuwan menguji model dengan menjalankannya pada masa lalu dan memeriksanya terhadap hasil pengukuran.</p>
      <p><b>Yang sudah terjadi.</b> Pada ${M.OBS.span}, permukaan Bumi sekitar ${M.OBS.warm} °C lebih hangat daripada pada 1850–1900, dan permukaan laut naik sekitar ${M.OBS.sea} m dari 1901 sampai 2018, karena air laut memuai serta gletser dan lapisan es mencair (IPCC AR6).</p>
      <p><b>Yang mungkin terjadi.</b> Masa depan paling bergantung pada seberapa banyak lagi CO₂ yang dilepaskan, sehingga model dijalankan di bawah <b>skenario</b>. Perkiraan terbaik pemanasan pada 2081–2100 (gambar; kurva skematis):</p>
      <table class="data">
        <tr><th>skenario</th><th>emisi</th><th>pemanasan (°C)</th></tr>
        ${M.SSP.map(s => `<tr><td>${s.name}</td><td>${s.what}</td><td>${s.warm}</td></tr>`).join('')}
      </table>
      <p>Setiap perkiraan punya rentang, terutama karena belum pasti seberapa kuat awan dan umpan balik lain merespons. Apa pun skenarionya, permukaan laut terus naik selama berabad-abad, saat laut dalam perlahan menghangat dan lapisan es merespons.</p>
      <p><b>Menggunakan perkiraan.</b> Perkiraan membantu masyarakat merencanakan: tanggul laut yang lebih tinggi, tanaman yang cocok untuk musim panas yang lebih panas, penyimpanan air untuk kemarau yang lebih panjang. Kesepakatan Paris 2015 menetapkan tujuan menjaga pemanasan jauh di bawah 2 °C dan berupaya mencapai 1.5 °C (garis putus-putus).</p>`,
    cam: { target: [ST.forecast, -0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'ssp585', look: {}, scene: 'forecast',
    fig: "Pemanasan hingga 2100 di bawah tiga masa depan",
  },
];

const B = () => [["masuk, rata-rata", `${k(M.INCOMING)} W/m²`], ['absorbed', `${k(M.ABSORBED)} W/m²`]];
export const PLATES = {
  // 7.1
  earth: { text: "Bumi menyerap sinar Matahari dan memancarkan energi yang sama sebagai inframerah.", facts: () => [...B(), ['surface', `${M.T_REAL} K (${k(M.toC(M.T_REAL))} °C)`]] },
  atmos: { text: "Atmosfer: hampir transparan bagi sinar Matahari, tetapi gas rumah kaca di dalamnya menyerap inframerah.", facts: () => [["pemanasan yang ditimbulkannya", `sekitar ${k(M.GREENHOUSE)} °C`]] },
  disc: { text: "Sinar Matahari jatuh pada penampang Bumi, sebuah cakram seluas πR², tetapi tersebar ke seluruh bola, 4πR².", facts: () => [['sunlight', `${k(M.SOLAR)} W/m²`], ['average', `${k(M.INCOMING)} W/m²`]] },
  sunlight: { text: "Sinar Matahari yang tiba di Bumi.", facts: () => [["di Bumi", `${k(M.SOLAR)} W/m²`]] },
  reflected: { text: "Bagian sinar Matahari yang dipantulkan langsung kembali ke angkasa: albedo Bumi.", facts: () => [['albedo', pc(M.ALBEDO)], ['reflected', `${k(M.INCOMING - M.ABSORBED)} W/m²`]] },
  infrared: { text: "Inframerah yang dipancarkan permukaan yang hangat. Pada keseimbangan, ia membawa pergi energi sebanyak yang diserap Bumi.", facts: () => [["tanpa udara", `${k(M.T_BARE)} K`]] },
  backrad: { text: "Inframerah yang diserap gas rumah kaca lalu dipancarkan kembali ke bawah. Ini menjaga permukaan tetap hangat.", facts: () => [["pemanasan rumah kaca", `sekitar ${k(M.GREENHOUSE)} °C`]] },
  // 7.2
  ...Object.fromEntries(M.STORES.map(s => [s.key, { text: `${s.name}: simpanan karbon.`, facts: () => [['carbon', `${s.gtc.toLocaleString('en-US')} GtC`]] }])),
  natural: { text: "Pertukaran alami: fotosintesis dan respirasi, serta laut yang menyerap dan melepaskan CO₂. Masing-masing kira-kira seimbang.", facts: () => [['photosynthesis', `sekitar ${M.NATURAL.photosynthesis} GtC/tahun`], ["laut ⇄ udara", `sekitar ${M.NATURAL.oceanSwap} GtC/tahun`]] },
  human: { text: "Karbon dari bahan bakar fosil dan pembukaan lahan. Sekitar separuhnya tetap di udara; laut dan daratan menyerap sisanya.", facts: () => [["dilepaskan (2023)", `${F(M.EMITTED)} GtC`], ["tetap di udara", pc(M.AIRBORNE)], ["kenaikan CO₂", `${F(M.PPM_RISE)} ppm`]] },
  // 7.3
  sun3: { text: "Matahari, pada salah satu fokus orbit elips Bumi.", facts: () => [] },
  ecc: { text: "Eksentrisitas: seberapa lonjong orbitnya. Digambar jauh lebih lonjong daripada yang sebenarnya.", facts: () => [['range', M.MILANK[0].range], ['cycle', `sekitar ${M.MILANK[0].period.toLocaleString('en-US')} tahun`]] },
  earth3: { text: "Bumi. Musim-musimnya berasal dari kemiringannya, bukan jaraknya dari Matahari.", facts: () => [] },
  tilt: { text: "Oblikuitas: kemiringan sumbu Bumi. Makin miring berarti musim panas lebih panas dan musim dingin lebih dingin. Digambar 5× lebih curam daripada perubahannya.", facts: s => [["kemiringan sekarang (gambar)", `${M.tiltAt(s.c).toFixed(1)}°`], ['today', `${M.TILT.now}°`]] },
  prec: { text: "Presesi: sumbu perlahan berayun mengikuti lingkaran, mengubah musim yang jatuh saat Bumi paling dekat dengan Matahari.", facts: () => [['cycle', `sekitar ${M.MILANK[2].period.toLocaleString('en-US')} tahun`]] },
  // 7.4
  trend: { text: "Rata-rata tahunan di Mauna Loa (NOAA), sebagai kurva mulus melalui tiga rata-rata tahunannya.", facts: () => M.MLO.map(([y, p]) => [`${y}`, `${p} ppm`]) },
  keel: { text: "CO₂ sepanjang musim: naik pada musim dingin, turun pada musim panas, naik dari tahun ke tahun (ayunan musiman skematis).", facts: s => { const t = M.keelT(s.c); return [['year', `${Math.floor(t)}`], ['CO₂', `${M.co2(t).toFixed(0)} ppm`]]; } },
  // 7.5
  observed: { text: "Pemanasan yang teramati sejak 1850–1900 (dihaluskan, bentuk skematis).", facts: () => [[M.OBS.span, `${M.OBS.warm} °C`]] },
  ...Object.fromEntries(M.SSP.map(s => [s.key, { text: `${s.name}: ${s.what}.`, facts: () => [["pemanasan pada 2081–2100", `${s.warm} °C`]] }])),
  paris: { text: "Tujuan Kesepakatan Paris: jauh di bawah 2 °C, berupaya mencapai 1.5 °C.", facts: () => [] },
};
