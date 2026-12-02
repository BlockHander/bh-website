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
    kicker: "Bab 7", title: "Iklim dan kitaran karbon", sub: "apa yang menentukan suhu Bumi, dan apa yang mengubahnya",
    body: `
      <p class="lede">Iklim Bumi ditentukan oleh satu imbangan: tenaga yang tiba sebagai cahaya matahari dan tenaga yang keluar sebagai haba. Apa-apa yang menggeser imbangan itu, daripada bentuk orbit Bumi hingga gas dalam udaranya, mengubah iklim.</p>
      <p>Rajah menunjukkan imbangan itu. Cahaya matahari masuk; kira-kira ${pc(M.ALBEDO)} dipantulkan terus; selebihnya memanaskan tanah, yang memancarkan haba sebagai inframerah. Gas dalam udara menyerap banyak inframerah itu dan menghantar sebahagiannya kembali ke bawah, memastikan permukaan jauh lebih hangat daripada yang sepatutnya.</p>
      <p>Bab ini mengira belanjawan tenaga, mengikuti karbon melalui udara, lautan, tumbuhan dan batuan, melihat apa yang telah mengubah iklim pada masa lalu, membaca rekod karbon dioksida sejak 1959, dan berakhir dengan cara saintis meramal iklim hingga 2100.</p>`,
    cam: { target: [ST.budget - 1.6, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'infrared', look: {}, scene: 'budget',
    fig: "Belanjawan tenaga Bumi",
  },
  {
    kicker: '7.1', title: "Belanjawan tenaga Bumi", sub: "cahaya matahari masuk, haba keluar, dan kesan rumah hijau",
    body: `
      <p class="lede">Pada jarak Bumi, cahaya matahari membawa ${k(M.SOLAR)} W/m² ke permukaan yang menghadap Matahari. Bumi menangkapnya pada cakera berkeluasan πR² tetapi menyebarkannya ke atas sfera berputar berkeluasan 4πR², maka purata di seluruh permukaan ialah suku:</p>
      <div class="eq">${tex(String.raw`\frac{${k(M.SOLAR)}\ \text{W/m}^2}{4} \approx ${k(M.INCOMING)}\ \text{W/m}^2`)}</div>
      <p><b>Dipantulkan.</b> Awan, ais, salji dan tanah yang cerah memantulkan kira-kira ${pc(M.ALBEDO)} daripadanya (<b>albedo</b> Bumi). Selebihnya diserap:</p>
      <div class="eq">${tex(String.raw`${k(M.INCOMING)} \times (1 - ${M.ALBEDO}) \approx ${k(M.ABSORBED)}\ \text{W/m}^2`)}</div>
      <p><b>Dipancarkan.</b> Jasad yang panas memancarkan tenaga sebagai σT⁴ (hukum Stefan–Boltzmann). Jika Bumi tiada atmosfera, ia akan memanas sehingga memancarkan tepat apa yang diserapnya:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{${k(M.ABSORBED)}}{${M.SIGMA.toExponential(2).replace('e-8', '')} \times 10^{-8}}\right)^{1/4} \approx ${k(M.T_BARE)}\ \text{K} \;(${k(M.toC(M.T_BARE))}\ ^\circ\text{C})`)}</div>
      <p><b>Kesan rumah hijau.</b> Purata permukaan Bumi ialah kira-kira ${M.T_REAL} K (${k(M.toC(M.T_REAL))} °C), kira-kira ${k(M.GREENHOUSE)} °C lebih panas. Cahaya matahari menembusi udara, tetapi inframerah yang dipancarkan tanah diserap oleh <b>gas rumah hijau</b> (wap air, karbon dioksida, metana, nitrus oksida), yang memancarkan semula sebahagiannya ke bawah (anak panah biru). Permukaan memanas sehingga haba yang terlepas ke angkasa sekali lagi sepadan dengan cahaya matahari yang diserap.</p>
      <p><b>Tidak seimbang.</b> Penambahan gas rumah hijau memerangkap sedikit lebih banyak haba, jadi Bumi kini menyerap sedikit lebih banyak daripada yang dipancarkannya, hampir 1 W/m² secara purata. Kira-kira 90% tenaga tambahan itu masuk ke lautan.</p>`,
    cam: { target: [ST.budget - 1.6, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'backrad', look: {}, scene: 'budget',
    fig: "Belanjawan tenaga Bumi",
  },
  {
    kicker: '7.2', title: "Kitaran karbon", sub: "tempat karbon disimpan, dan cara ia bergerak",
    body: `
      <p class="lede">Karbon bergerak antara <b>atmosfera</b>, <b>biosfera</b>, <b>hidrosfera</b> dan <b>geosfera</b>. Rajah melukis setiap simpanan sebagai kubus yang isi padunya sepadan dengan karbon di dalamnya (bilion tan karbon, GtC; IPCC AR6, dibundarkan).</p>
      <table class="data">
        <tr><th>simpanan</th><th>GtC</th></tr>
        ${M.STORES.map(s => `<tr><td>${s.name}</td><td>${s.gtc.toLocaleString('en-US')}</td></tr>`).join('')}
      </table>
      <p><b>Aliran semula jadi besar tetapi seimbang.</b> Tumbuhan menyerap kira-kira ${M.NATURAL.photosynthesis} GtC setahun melalui fotosintesis, dan respirasi serta pereputan memulangkan jumlah yang hampir sama. Lautan menyerap dan melepaskan kira-kira ${M.NATURAL.oceanSwap} GtC setahun. Dalam tempoh berjuta tahun, luluhawa batuan dan pengebumian cangkerang karbonat memindahkan karbon ke geosfera, dan gunung berapi mengembalikannya.</p>
      <p><b>Manusia menambah aliran sehala.</b> Pada 2023, pembakaran bahan api fosil melepaskan ${M.HUMAN.fossil} GtC (kira-kira ${k(M.HUMAN.fossil * M.CO2_GTC)} bilion tan CO₂), dan pembersihan tanah menambah ${M.HUMAN.landUse} GtC lagi (Global Carbon Budget 2024). Ke mana perginya ${F(M.EMITTED)} GtC itu?</p>
      <table class="data">
        <tr><th>penyerap</th><th>GtC</th><th>bahagian</th></tr>
        <tr><td>kekal di udara</td><td>${M.SINKS.air}</td><td>${pc(M.SINKS.air / M.EMITTED)}</td></tr>
        <tr><td>masuk ke lautan</td><td>${M.SINKS.ocean}</td><td>${pc(M.SINKS.ocean / M.EMITTED)}</td></tr>
        <tr><td>masuk ke tumbuhan darat dan tanah</td><td>${M.SINKS.land}</td><td>${pc(M.SINKS.land / M.EMITTED)}</td></tr>
      </table>
      <p>Setiap satu bahagian per juta CO₂ di udara ialah kira-kira ${M.PPM_GTC} GtC, jadi ${M.SINKS.air} GtC yang kekal itu menaikkannya sebanyak</p>
      <div class="eq">${tex(String.raw`\frac{${M.SINKS.air}\ \text{GtC}}{${M.PPM_GTC}\ \text{GtC/ppm}} \approx ${F(M.PPM_RISE)}\ \text{ppm}`)}</div>
      <p>Karbon yang diambil lautan membentuk asid karbonik: air laut permukaan telah menjadi lebih berasid kira-kira 0.1 unit pH sejak sebelum perindustrian, yang menyukarkan batu karang dan kerang-kerangan membina cangkerangnya.</p>`,
    cam: { target: [ST.carbon - 0.6, 0.2, 0], az: 0, el: 8, dist: 43 }, lit: 'human', look: {}, scene: 'carbon',
    fig: "Simpanan karbon, mengikut skala",
  },
  {
    kicker: '7.3', title: "Mengapa iklim berubah", sub: "orbit, Matahari, gunung berapi dan gas rumah hijau",
    body: `
      <p class="lede">Apa-apa yang mengubah jumlah cahaya matahari yang diserap Bumi, atau jumlah haba yang terlepas, mengubah iklim. Punca-puncanya bertindak dalam tempoh masa yang sangat berbeza.</p>
      <p><b>Orbit Bumi</b> (puluhan hingga ratusan ribu tahun). Tiga kitaran perlahan, iaitu <b>kitaran Milankovitch</b>, mengubah cara cahaya matahari diagihkan mengikut musim dan latitud (rajah, dilukis dibesar-besarkan):</p>
      <table class="data">
        <tr><th>kitaran</th><th>apa yang berubah</th><th>julat</th><th>kira-kira setiap</th></tr>
        ${M.MILANK.map(m => `<tr><td>${m.name}</td><td>${m.what}</td><td>${m.range}</td><td>${m.period.toLocaleString('en-US')} tahun</td></tr>`).join('')}
      </table>
      <p>Kitaran ini mengatur zaman air batu. Pada maksimum glasier terakhir, kira-kira ${k(M.LGM.kyr * 1000)} tahun lalu, purata suhu Bumi kira-kira ${M.LGM.colder} °C lebih sejuk dan paras laut kira-kira ${M.LGM.sea} m lebih rendah. Udara yang terperangkap dalam ais Antartika menunjukkan CO₂ berayun antara kira-kira ${M.ICE_CORE.lo} ppm pada zaman air batu dan ${M.ICE_CORE.hi} ppm pada tempoh hangat sepanjang ${k(M.ICE_CORE.kyr * 1000)} tahun. Orbit memulakan setiap perubahan dan CO₂ menguatkannya: satu maklum balas.</p>
      <p><b>Matahari</b> (tahun hingga bilion tahun). Keluarannya berubah kira-kira 0.1% sepanjang kitaran bintik matahari 11 tahun. Sepanjang bilion tahun ia telah bertambah cerah kira-kira 30%.</p>
      <p><b>Gunung berapi</b> (setahun dua). Letusan besar meletakkan titisan sulfur di stratosfera yang memantulkan cahaya matahari: selepas Gunung Pinatubo pada 1991, Bumi menyejuk kira-kira 0.5 °C selama setahun lebih.</p>
      <p><b>Plat dan hidupan</b> (berjuta tahun dan lebih). Benua yang bergerak mengubah arus lautan dan tempat ais boleh terbentuk; pembentukan gunung mempercepat luluhawa, yang menurunkan CO₂.</p>
      <p><b>Gas rumah hijau</b> (beberapa dekad hingga milenium). Sejak 1800-an, kenaikan CO₂ dan gas lain daripada aktiviti manusia telah menjadi punca utama perubahan.</p>`,
    cam: { target: [ST.milank - 0.4, 0.4, 0], az: 0, el: 28, dist: 36 }, lit: 'tilt', look: {}, scene: 'milank',
    fig: "Orbit dan paksi Bumi, berubah perlahan-lahan",
  },
  {
    kicker: '7.4', title: "Rekod karbon dioksida", sub: "lengkung Keeling, 1959 hingga kini",
    body: `
      <p class="lede">Pada 1958 Charles David Keeling mula mengukur karbon dioksida di Mauna Loa, sebuah gunung berapi di Hawaii, jauh dari bandar dan hutan. Pengukuran berterusan hingga hari ini (NOAA). Rajah melukisnya.</p>
      <table class="data">
        <tr><th>tahun</th><th>CO₂ (ppm, purata tahunan)</th></tr>
        ${M.MLO.map(([y, p]) => `<tr><td>${y}</td><td>${p}</td></tr>`).join('')}
      </table>
      <p><b>Satu kenaikan, dan ia semakin pantas.</b> CO₂ naik ${F(M.RISE)} ppm dari ${M.MLO[0][0]} hingga ${M.MLO[2][0]}:</p>
      <div class="eq">${tex(String.raw`\frac{${M.MLO[1][1]} - ${M.MLO[0][1]}}{${M.MLO[1][0] - M.MLO[0][0]}\ \text{yr}} \approx ${F(M.RATE_EARLY)}\ \tfrac{\text{ppm}}{\text{yr}}, \quad \frac{${M.MLO[2][1]} - ${M.MLO[1][1]}}{${M.MLO[2][0] - M.MLO[1][0]}\ \text{yr}} \approx ${F(M.RATE_LATE)}\ \tfrac{\text{ppm}}{\text{yr}}`)}</div>
      <p>Sebelum perindustrian ia kira-kira ${M.PRE} ppm (daripada teras ais), jadi udara kini mengandungi kira-kira ${pc(M.MLO[2][1] / M.PRE - 1)} lebih banyak CO₂, lebih daripada pada bila-bila masa dalam rekod teras ais ${k(M.ICE_CORE.kyr * 1000)} tahun.</p>
      <p><b>Gigi gergaji tahunan.</b> Setiap musim bunga dan musim panas, hutan Hemisfera Utara tumbuh dan menyerap CO₂; setiap musim luruh dan musim sejuk, pereputan melepaskannya. Aras memuncak sekitar Mei dan menurun sekitar September, berayun kira-kira ${2 * M.SEASON} ppm: planet yang bernafas.</p>
      <p><b>Bagaimana kita tahu ia daripada bahan api fosil.</b> Karbon fosil berusia berjuta tahun, jadi ia telah kehilangan semua karbon-14 radioaktifnya, dan tumbuhan lebih suka karbon-12 yang ringan ketika membentuknya. Apabila CO₂ meningkat, bahagian karbon-14 dan karbon-13 dalam udara telah berkurang, seperti yang diramalkan oleh pembakaran karbon fosil. Oksigen dalam udara juga menurun sedikit, kerana pembakaran menggunakannya.</p>`,
    cam: { target: [ST.keeling, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'keel', look: {}, scene: 'keeling',
    fig: "Lengkung Keeling",
  },
  {
    kicker: '7.5', title: "Meramal iklim", sub: "model, senario dan apa yang diunjurkan",
    body: `
      <p class="lede"><b>Model iklim</b> membahagikan atmosfera, lautan, ais dan daratan kepada grid 3-D dan melangkahkan hukum fizik ke hadapan dalam masa: tenaga, gerakan, air, karbon. Saintis menguji model dengan menjalankannya ke atas masa lalu dan menyemaknya dengan apa yang telah diukur.</p>
      <p><b>Apa yang telah berlaku.</b> Pada ${M.OBS.span}, permukaan Bumi kira-kira ${M.OBS.warm} °C lebih panas berbanding 1850–1900, dan paras laut naik kira-kira ${M.OBS.sea} m dari 1901 hingga 2018, apabila air lautan mengembang dan glasier serta lapisan ais mencair (IPCC AR6).</p>
      <p><b>Apa yang boleh berlaku.</b> Masa depan paling bergantung pada berapa banyak lagi CO₂ dilepaskan, jadi model dijalankan di bawah <b>senario</b>. Anggaran terbaik pemanasan menjelang 2081–2100 (rajah; lengkung bersifat skema):</p>
      <table class="data">
        <tr><th>senario</th><th>pelepasan</th><th>pemanasan (°C)</th></tr>
        ${M.SSP.map(s => `<tr><td>${s.name}</td><td>${s.what}</td><td>${s.warm}</td></tr>`).join('')}
      </table>
      <p>Setiap anggaran mempunyai julat, kebanyakannya kerana tidak pasti betapa kuat awan dan maklum balas lain bertindak balas. Walau apa pun senarionya, paras laut terus naik selama berabad-abad, apabila lautan dalam memanas perlahan-lahan dan lapisan ais bertindak balas.</p>
      <p><b>Menggunakan ramalan.</b> Ramalan membantu masyarakat merancang: tembok laut yang lebih tinggi, tanaman yang sesuai untuk musim panas yang lebih terik, simpanan air untuk kemarau yang lebih panjang. Perjanjian Paris 2015 menetapkan matlamat mengekalkan pemanasan jauh di bawah 2 °C dan menyasarkan 1.5 °C (garis putus-putus).</p>`,
    cam: { target: [ST.forecast, -0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'ssp585', look: {}, scene: 'forecast',
    fig: "Pemanasan hingga 2100 di bawah tiga masa depan",
  },
];

const B = () => [["masuk, purata", `${k(M.INCOMING)} W/m²`], ['absorbed', `${k(M.ABSORBED)} W/m²`]];
export const PLATES = {
  // 7.1
  earth: { text: "Bumi menyerap cahaya matahari dan memancarkan tenaga yang sama keluar sebagai inframerah.", facts: () => [...B(), ['surface', `${M.T_REAL} K (${k(M.toC(M.T_REAL))} °C)`]] },
  atmos: { text: "Atmosfera: hampir lutsinar kepada cahaya matahari, tetapi gas rumah hijau di dalamnya menyerap inframerah.", facts: () => [["pemanasan yang disebabkannya", `kira-kira ${k(M.GREENHOUSE)} °C`]] },
  disc: { text: "Cahaya matahari mengenai keratan rentas Bumi, cakera berkeluasan πR², tetapi disebarkan ke seluruh sfera, 4πR².", facts: () => [['sunlight', `${k(M.SOLAR)} W/m²`], ['average', `${k(M.INCOMING)} W/m²`]] },
  sunlight: { text: "Cahaya matahari yang tiba di Bumi.", facts: () => [["di Bumi", `${k(M.SOLAR)} W/m²`]] },
  reflected: { text: "Bahagian cahaya matahari yang dipantulkan terus ke angkasa: albedo Bumi.", facts: () => [['albedo', pc(M.ALBEDO)], ['reflected', `${k(M.INCOMING - M.ABSORBED)} W/m²`]] },
  infrared: { text: "Inframerah yang dipancarkan oleh permukaan yang panas. Pada keseimbangan ia membawa pergi tenaga sebanyak yang diserap Bumi.", facts: () => [["tanpa udara", `${k(M.T_BARE)} K`]] },
  backrad: { text: "Inframerah yang diserap oleh gas rumah hijau dan dipancarkan semula ke bawah. Ia memanaskan permukaan.", facts: () => [["pemanasan rumah hijau", `kira-kira ${k(M.GREENHOUSE)} °C`]] },
  // 7.2
  ...Object.fromEntries(M.STORES.map(s => [s.key, { text: `${s.name}: satu simpanan karbon.`, facts: () => [['carbon', `${s.gtc.toLocaleString('en-US')} GtC`]] }])),
  natural: { text: "Pertukaran semula jadi: fotosintesis dan respirasi, serta lautan menyerap dan melepaskan CO₂. Setiap satu hampir seimbang.", facts: () => [['photosynthesis', `kira-kira ${M.NATURAL.photosynthesis} GtC/thn`], ["lautan ⇄ udara", `kira-kira ${M.NATURAL.oceanSwap} GtC/thn`]] },
  human: { text: "Karbon daripada bahan api fosil dan pembersihan tanah. Kira-kira separuh kekal di udara; lautan dan daratan menyerap selebihnya.", facts: () => [["dilepaskan (2023)", `${F(M.EMITTED)} GtC`], ["kekal di udara", pc(M.AIRBORNE)], ["kenaikan CO₂", `${F(M.PPM_RISE)} ppm`]] },
  // 7.3
  sun3: { text: "Matahari, pada satu fokus orbit elips Bumi.", facts: () => [] },
  ecc: { text: "Kesipian: betapa memanjangnya orbit. Dilukis jauh lebih memanjang daripada yang pernah berlaku.", facts: () => [['range', M.MILANK[0].range], ['cycle', `kira-kira ${M.MILANK[0].period.toLocaleString('en-US')} thn`]] },
  earth3: { text: "Bumi. Musimnya datang daripada kecondongannya, bukan jaraknya dari Matahari.", facts: () => [] },
  tilt: { text: "Kecondongan paksi: kecondongan paksi Bumi. Lebih condong bermakna musim panas lebih terik dan musim sejuk lebih dingin. Dilukis 5× lebih curam daripada perubahan sebenar.", facts: s => [["kecondongan kini (rajah)", `${M.tiltAt(s.c).toFixed(1)}°`], ['today', `${M.TILT.now}°`]] },
  prec: { text: "Presesi: paksi berayun perlahan-lahan mengikut bulatan, mengubah musim yang jatuh apabila Bumi paling hampir dengan Matahari.", facts: () => [['cycle', `kira-kira ${M.MILANK[2].period.toLocaleString('en-US')} thn`]] },
  // 7.4
  trend: { text: "Purata tahunan di Mauna Loa (NOAA), sebagai lengkung licin melalui tiga purata tahunannya.", facts: () => M.MLO.map(([y, p]) => [`${y}`, `${p} ppm`]) },
  keel: { text: "CO₂ sepanjang musim: naik pada musim sejuk, turun pada musim panas, meningkat tahun demi tahun (ayunan bermusim bersifat skema).", facts: s => { const t = M.keelT(s.c); return [['year', `${Math.floor(t)}`], ['CO₂', `${M.co2(t).toFixed(0)} ppm`]]; } },
  // 7.5
  observed: { text: "Pemanasan yang diperhatikan sejak 1850–1900 (dilicinkan, bentuk skema).", facts: () => [[M.OBS.span, `${M.OBS.warm} °C`]] },
  ...Object.fromEntries(M.SSP.map(s => [s.key, { text: `${s.name}: ${s.what}.`, facts: () => [["pemanasan menjelang 2081–2100", `${s.warm} °C`]] }])),
  paris: { text: "Matlamat Perjanjian Paris: jauh di bawah 2 °C, menyasarkan 1.5 °C.", facts: () => [] },
};
