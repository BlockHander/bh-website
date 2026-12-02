// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const org = k => M.ORGANS.find(o => o.key === k);
const orgNow = s => M.ORGANS[M.cycle(s, 'tract', M.ORGANS.length).k];
const sp = k => M.SPLIT.find(p => p.key === k);
const dc = k => M.DUCTS.find(d => d.key === k);
const at = k => M.ATP.find(a => a.key === k);
const mk = M.MEAL, kc = M.KCAL;

export const PAGES = [
  {
    kicker: "Bab 8", title: "Pencernaan dan metabolisme", sub: "saluran pencernaan, pencernaan kimiawi, penyerapan, dan bagaimana sel memperoleh energi dari makanan",
    body: `
      <p class="lede">Makanan terdiri dari molekul besar yang tidak bisa melewati membran sel. Pencernaan memecahnya menjadi molekul kecil yang bisa diserap ke dalam darah; metabolisme lalu mengubahnya menjadi energi dan bahan pembangun.</p>
      <p><b>Saluran pencernaan</b> adalah satu tabung panjang dari mulut sampai anus; <b>organ aksesori</b> (gigi, lidah, kelenjar ludah, hati, kantong empedu, pankreas) membantu, tetapi makanan tidak pernah melewatinya. Gambar menyalakan masing-masing satu per satu:</p>
      ${tbl(['organ', 'does'], M.ORGANS.map(o => [o.name, o.does]))}
      <p>Sepanjang jalan, sistem ini menjalankan enam proses: <b>ingesti</b>, <b>propulsi</b> (menelan, peristalsis), <b>pencernaan mekanik</b> (mengunyah, mengaduk), <b>pencernaan kimiawi</b> (enzim), <b>absorpsi</b>, dan <b>defekasi</b>. Di usus besar air diserap, dan triliunan bakteri memfermentasi serat sisa serta membuat beberapa vitamin (vitamin K dan beberapa vitamin B).</p>`,
    cam: { target: [ST.tract, 6.2, 0], az: -10, el: 6, dist: 22 }, lit: 'stomach', look: {}, scene: 'tract',
    fig: "Sistem pencernaan",
  },
  {
    kicker: '8.1', title: "Mulut, kerongkongan, dan lambung", sub: "mengunyah, menelan, peristalsis, asam",
    body: `
      <p class="lede">Di mulut, mengunyah merobek makanan dan air liur melembapkannya serta mulai mencerna pati, membentuk gumpalan lunak, yaitu <b>bolus</b>.</p>
      <p>Menelan mendorong bolus ke faring; epiglotis melipat menutupi laring sehingga makanan turun ke <b>kerongkongan</b>, bukan ke saluran napas. Lalu <b>peristalsis</b> mengambil alih: cincin otot berkontraksi di belakang bolus dan mengendur di depannya, dan gelombangnya bergerak turun. Karena ini adalah remasan, bukan jatuh, kamu bisa menelan sambil berbaring, atau terbalik. Gambar menjalankan satu gelombang.</p>
      <p><b>Lambung</b> menyimpan makanan dan mengaduknya dengan getah lambung:</p>
      <ul>
        <li><b>Asam klorida</b> membuat isi lambung sangat asam, pH ${M.PH[0]}–${M.PH[1]}: asam ini membunuh sebagian besar mikroba dan membuka lipatan protein.</li>
        <li><b>Pepsin</b>, dibuat sebagai pepsinogen yang tidak aktif dan diaktifkan oleh asam, mulai mencerna protein.</li>
        <li>Lapisan <b>lendir</b> yang tebal melindungi dinding lambung dari asamnya sendiri; bila gagal, terbentuk tukak (sering dikaitkan dengan bakteri <i>H. pylori</i>).</li>
      </ul>
      <p>Hasilnya, <b>kimus</b> yang encer seperti sup, dilepaskan ke usus halus sedikit demi sedikit melalui sfingter pilorus.</p>`,
    cam: { target: [ST.esoph, 5.0, 0], az: -10, el: 6, dist: 32 }, lit: 'squeeze', look: {}, scene: 'esoph',
    fig: "Peristalsis",
  },
  {
    kicker: '8.2', title: "Pencernaan kimiawi", sub: "enzim memecah polimer menjadi monomer",
    body: `
      <p class="lede">Setiap nutrisi adalah polimer, rantai satuan-satuan yang lebih kecil. Enzim pencernaan memutus ikatan antarsatuan itu, dengan menambahkan satu molekul air setiap kali: <b>hidrolisis</b>.</p>
      ${tbl(['nutrient', "dipecah menjadi", 'enzymes', 'where'], M.SPLIT.map(p => [p.name, p.into, p.enzyme, p.where]))}
      <p>Setiap enzim cocok dengan satu jenis ikatan, seperti kunci yang cocok dengan satu gembok, itulah sebabnya diperlukan beberapa enzim, di beberapa tempat, untuk mencerna satu kali makan. Gambar memotong setiap polimer satu per satu.</p>
      <p>Lemak itu istimewa: ia tidak bercampur dengan air, jadi menggumpal. <b>Empedu</b> dari hati memecahnya menjadi tetesan kecil (<b>emulsifikasi</b>), sehingga lipase punya permukaan yang jauh lebih luas untuk bekerja. Empedu tidak mengandung enzim; cara kerjanya seperti sabun cuci piring.</p>
      <p>Tahap terakhir pencernaan karbohidrat dan protein terjadi tepat di permukaan usus halus, oleh <b>enzim tepi sikat</b> pada selnya. Orang dengan intoleransi laktosa membuat terlalu sedikit salah satu enzim ini, yaitu laktase.</p>`,
    cam: { target: [ST.enzymes, 5.4, 0], az: -6, el: 6, dist: 30 }, lit: 'carb', look: {}, scene: 'enzymes',
    fig: "Memotong rantai",
  },
  {
    kicker: '8.3', title: "Penyerapan di usus halus", sub: "lipatan, vili, dan mikrovili",
    body: `
      <p class="lede">Hampir semua penyerapan terjadi di usus halus, panjangnya sekitar ${M.SI.m} m (${M.SI.ft} kaki) pada orang hidup. Yang terpenting adalah luas permukaannya.</p>
      <p>Tiga tingkat lipatan melipatgandakan permukaan itu:</p>
      <ul>
        <li><b>Lipatan melingkar</b> pada dinding itu sendiri.</li>
        <li><b>Vili</b>, tonjolan seperti jari setinggi sekitar satu milimeter, menutupi lipatan.</li>
        <li><b>Mikrovili</b>, “tepi sikat”, pada setiap sel penyerap.</li>
      </ul>
      <p>Bersama-sama, ketiganya menaikkan luas penyerapan lebih dari ${M.SI.fold} kali lipat, menjadi sekitar ${M.SI.area} m².</p>
      <p>Setiap vilus memiliki jaring kapiler dan sebuah kapiler limfe di tengah, yaitu <b>lakteal</b>. Gula, asam amino, air, dan mineral masuk ke kapiler darah dan lebih dulu menuju hati lewat <b>vena porta hati</b>, yang mengolah dan menyimpannya. Lemak dikemas menjadi <b>kilomikron</b> dan masuk ke lakteal, mencapai darah belakangan lewat sistem limfatik. Gambar menunjukkan kedua jalur itu.</p>
      <p>Pada <b>penyakit seliak</b>, reaksi imun terhadap gluten meratakan vili, dan penyerapan turun tajam.</p>`,
    cam: { target: [ST.villi, 4.6, 0], az: -8, el: 10, dist: 38 }, lit: 'villus', look: {}, scene: 'villi',
    fig: "Hutan vili",
  },
  {
    kicker: '8.4', title: "Hati, kantong empedu, dan pankreas", sub: "yang mengalir ke duodenum",
    body: `
      <p class="lede">Bagian pertama usus halus, <b>duodenum</b>, menerima tiga hal sekaligus: kimus asam dari lambung, empedu, dan getah pankreas.</p>
      ${tbl(['', 'from', 'does'], M.DUCTS.map(d => [d.name, d.from, d.does]))}
      <p>Bikarbonat dari pankreas sama pentingnya dengan enzimnya: enzim usus bekerja paling baik pada pH mendekati netral, dan lapisan duodenum tidak punya perlindungan terhadap asam seperti lambung.</p>
      <p><b>Hati</b> melakukan jauh lebih banyak daripada membuat empedu. Hati adalah pabrik kimia tubuh: menyimpan glikogen, vitamin, dan besi; membuat protein plasma seperti albumin dan fibrinogen; mengubah amonia dari pemecahan protein menjadi <b>urea</b>; dan menetralkan racun obat dan alkohol. Darah kaya nutrisi dari usus tiba di sana lebih dulu, lewat vena porta hati.</p>
      <p>Gambar menyalakan setiap sumber satu per satu saat empedu (biru), getah pankreas (merah), dan kimus (gelap) mengalir ke duodenum.</p>`,
    cam: { target: [ST.ducts - 0.4, 5.2, 0], az: -8, el: 6, dist: 42 }, lit: 'bile', look: {}, scene: 'ducts',
    fig: "Masuk ke duodenum",
  },
  {
    kicker: '8.5', title: "Respirasi sel", sub: "mengubah glukosa menjadi ATP",
    body: `
      <p class="lede">Glukosa yang diserap adalah bahan bakar utama sel. Respirasi sel melepaskan energinya selangkah demi selangkah dan menyimpannya dalam <b>ATP</b>, mata uang energi sel.</p>
      <p class="eq">glukosa + 6 O₂ → 6 CO₂ + 6 H₂O + ATP (dan kalor)</p>
      ${tbl(['stage', 'where', "ATP per glukosa", "perlu O₂"], M.ATP.map(a => [a.name, a.where, a.n, a.o2]))}
      <p>Secara keseluruhan, respirasi aerob menghasilkan bersih sekitar ${at('glyc').n} + ${at('krebs').n} + ${at('etc').n} = ${M.ATP_TOTAL} ATP per glukosa, hampir semuanya dari rantai transpor elektron, yang memerlukan O₂. Tanpa O₂, sel hanya bisa mengandalkan glikolisis, ${at('glyc').n} ATP per glukosa, dengan mengubah piruvat menjadi asam laktat; begitulah otot membuat semburan ATP saat berlari kencang.</p>
      <p>Lemak dan protein masuk ke jalur yang sama: asam lemak dipotong menjadi potongan dua karbon yang masuk ke siklus Krebs, dan asam amino, setelah nitrogennya dilepas (dan diubah menjadi urea), masuk di beberapa titik. Gambar mengisi ATP tahap demi tahap.</p>`,
    cam: { target: [ST.atp - 1, 3.6, 0], az: -6, el: 6, dist: 36 }, lit: 'etc', look: {}, scene: 'atp',
    fig: "ATP dari satu glukosa",
  },
  {
    kicker: '8.6', title: "Energi dan gizi", sub: "kalori, laju metabolisme, dan keseimbangan",
    body: `
      <p class="lede">Energi makanan diukur dalam kilokalori (kkal), yaitu “Kalori” pada label makanan. Karbohidrat dan protein memberi sekitar ${kc.carb} kkal per gram; lemak memberi sekitar ${kc.fat}, lebih dari dua kali lipat.</p>
      <p>Untuk contoh satu kali makan dengan ${mk.carb} g karbohidrat, ${mk.prot} g protein, dan ${mk.fat} g lemak (hipotetis):</p>
      <p class="eq">${mk.carb} × ${kc.carb} + ${mk.prot} × ${kc.prot} + ${mk.fat} × ${kc.fat} = ${mk.carb * kc.carb} + ${mk.prot * kc.prot} + ${mk.fat * kc.fat} = ${M.mealKcal(mk)} kkal</p>
      <p>Gambar menyusun total itu. Tubuh membelanjakan energi dengan tiga cara: <b>laju metabolisme basal</b> (menjaga sel tetap hidup saat istirahat: bagian terbesar bagi kebanyakan orang), aktivitas fisik, dan mencerna makanan. Ketika asupan sama dengan pengeluaran, berat badan stabil; kelebihannya disimpan, sebagian besar sebagai lemak, yang menyimpan energi paling banyak per gram.</p>
      <p>Selain energi, makanan menyediakan apa yang tidak bisa dibuat tubuh: asam amino dan asam lemak esensial, <b>vitamin</b> (larut lemak A, D, E, K, disimpan di tubuh; larut air B dan C, tidak disimpan) dan <b>mineral</b> seperti kalsium, besi, dan yodium.</p>`,
    cam: { target: [ST.kcal, 3.6, 0], az: -6, el: 6, dist: 38 }, lit: 'meal', look: {}, scene: 'kcal',
    fig: "Menghitung energi",
  },
];

const organ = k => ({ text: `${org(k).name}: ${org(k).does}.`, facts: s => [["bagian dari", org(k).tract ? "saluran pencernaan" : "organ aksesori"], ["menyala sekarang", orgNow(s).name]] });
const split = k => ({ text: `${sp(k).name} → ${sp(k).into}.`, facts: () => [['enzymes', sp(k).enzyme], ['where', sp(k).where]] });
const duct = k => ({ text: `${dc(k).name}, dari ${dc(k).from}.`, facts: () => [['does', dc(k).does]] });
const stage = k => ({ text: `${at(k).name}, di ${at(k).where}.`, facts: () => [['ATP', `${at(k).n} per glukosa`], ['O₂', at(k).o2]] });
export const PLATES = {
  bodyD: { text: "Tubuh, tembus pandang.", facts: () => [["usus halus", `panjang sekitar ${M.SI.m} m`]] },
  mouth: organ('mouth'), esophagus: organ('esophagus'), stomach: organ('stomach'), liver: organ('liver'), pancreas: organ('pancreas'), small: organ('small'), large: organ('large'), rectum: organ('rectum'),
  esoTube: { text: "Kerongkongan, dengan cincin otot melingkar.", facts: () => [["menggerakkan makanan dengan", 'peristalsis']] },
  stomachE: { text: "Lambung.", facts: () => [["pH isi", `${M.PH[0]}–${M.PH[1]}`], ['enzyme', 'pepsin']] },
  squeeze: { text: "Cincin otot yang berkontraksi di belakang bolus.", facts: () => [['wave', 'peristalsis']] },
  bolus: { text: "Bolus: makanan yang dikunyah dan bercampur air liur.", facts: s => [['position', `${Math.round(100 * M.U(s, 'esoph'))}% perjalanan turun`]] },
  carb: split('carb'), prot: split('prot'), fat: split('fat'),
  enzymeD: { text: "Enzim pencernaan, memutus ikatan lewat hidrolisis.", facts: () => [['adds', "satu molekul air per ikatan"]] },
  wall: { text: "Dinding usus halus.", facts: () => [["luas penyerapan", `sekitar ${M.SI.area} m²`]] },
  villus: { text: "Vili, masing-masing dengan jaring kapiler dan lakteal.", facts: () => [["menaikkan luas", `dengan lipatan dan mikrovili, lebih dari ${M.SI.fold} kali lipat`]] },
  capV: { text: "Kapiler darah di dalam vili.", facts: () => [["menyerap", "gula, asam amino, air, mineral"], ["menuju lebih dulu ke", "hati"]] },
  lacteal: { text: "Lakteal: kapiler limfe.", facts: () => [["menyerap", "lemak, sebagai kilomikron"]] },
  nutrients: { text: "Nutrisi yang diserap.", facts: () => [['dark', "ke darah"], ['blue', "ke limfe"]] },
  bile: duct('bile'), juice: duct('juice'), cck: duct('cck'),
  flowsD: { text: "Empedu, getah pankreas, dan kimus bertemu di duodenum.", facts: () => [['bicarbonate', "menetralkan asam"]] },
  glucoseA: { text: "Glukosa, dipecah menjadi dua piruvat.", facts: () => [['glycolysis', `${at('glyc').n} ATP, tanpa perlu O₂`]] },
  mito: { text: "Sebuah mitokondria.", facts: () => [['makes', `sekitar ${at('krebs').n + at('etc').n} dari ${M.ATP_TOTAL} ATP`]] },
  glyc: stage('glyc'), krebs: stage('krebs'), etc: stage('etc'),
  perGram: { text: "Energi per gram setiap nutrisi.", facts: () => [['carbohydrate', `${kc.carb} kcal`], ['protein', `${kc.prot} kcal`], ['fat', `${kc.fat} kcal`]] },
  meal: { text: "Energi satu kali makan sebagai contoh, nutrisi demi nutrisi (hipotetis).", facts: () => [['total', `${M.mealKcal(mk)} kcal`]] },
};
