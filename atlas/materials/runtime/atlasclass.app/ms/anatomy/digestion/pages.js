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
    kicker: "Bab 8", title: "Pencernaan dan metabolisme", sub: "saluran pencernaan, pencernaan kimia, penyerapan, dan bagaimana sel mendapat tenaga daripada makanan",
    body: `
      <p class="lede">Makanan terdiri daripada molekul besar yang tidak boleh merentasi membran sel. Pencernaan menguraikannya menjadi molekul kecil yang boleh diserap ke dalam darah; metabolisme kemudian menukarnya menjadi tenaga dan bahan binaan.</p>
      <p><b>Salur alimentari</b> ialah satu tiub panjang dari mulut ke dubur; <b>organ tambahan</b> (gigi, lidah, kelenjar air liur, hati, pundi hempedu, pankreas) membantu tetapi makanan tidak pernah melaluinya. Rajah menerangi setiap satu secara bergilir:</p>
      ${tbl(['organ', 'does'], M.ORGANS.map(o => [o.name, o.does]))}
      <p>Sepanjang perjalanan, sistem ini menjalankan enam proses: <b>pengingesan</b>, <b>penolakan</b> (menelan, peristalsis), <b>pencernaan mekanikal</b> (mengunyah, mengisar), <b>pencernaan kimia</b> (enzim), <b>penyerapan</b>, dan <b>penyahtinjaan</b>. Dalam usus besar, air diserap, dan trilion bakteria menapai serat yang tinggal dan menghasilkan beberapa vitamin (vitamin K dan beberapa vitamin B).</p>`,
    cam: { target: [ST.tract, 6.2, 0], az: -10, el: 6, dist: 22 }, lit: 'stomach', look: {}, scene: 'tract',
    fig: "Sistem pencernaan",
  },
  {
    kicker: '8.1', title: "Mulut, esofagus dan perut", sub: "mengunyah, menelan, peristalsis, asid",
    body: `
      <p class="lede">Dalam mulut, pengunyahan mengoyak makanan dan air liur melembapkannya serta mula mencerna kanji, membentuk ketulan lembut, iaitu <b>bolus</b>.</p>
      <p>Penelanan menolak bolus ke dalam farinks; epiglotis terlipat menutup laring supaya makanan turun melalui <b>esofagus</b>, bukan saluran udara. Kemudian <b>peristalsis</b> mengambil alih: cincin otot mengecut di belakang bolus dan mengendur di hadapannya, dan gelombang itu bergerak ke bawah. Oleh sebab ia ialah pemerasan, bukan jatuhan, anda boleh menelan sambil berbaring, atau terbalik. Rajah menjalankan satu gelombang.</p>
      <p><b>Perut</b> menyimpan makanan dan mengisarnya dengan jus gastrik:</p>
      <ul>
        <li><b>Asid hidroklorik</b> menjadikan kandungan sangat berasid, pH ${M.PH[0]}–${M.PH[1]}: ia membunuh kebanyakan mikrob dan menyahlipat protein.</li>
        <li><b>Pepsin</b>, dihasilkan sebagai pepsinogen yang tidak aktif dan diaktifkan oleh asid, mula mencerna protein.</li>
        <li>Lapisan <b>mukus</b> yang tebal melindungi dinding perut daripada asidnya sendiri; apabila ia gagal, ulser terbentuk (selalunya dikaitkan dengan bakteria <i>H. pylori</i>).</li>
      </ul>
      <p>Hasilnya, <b>kim</b> yang berbentuk sup, dilepaskan ke dalam usus kecil sedikit demi sedikit melalui sfinkter pilorus.</p>`,
    cam: { target: [ST.esoph, 5.0, 0], az: -10, el: 6, dist: 32 }, lit: 'squeeze', look: {}, scene: 'esoph',
    fig: "Peristalsis",
  },
  {
    kicker: '8.2', title: "Pencernaan kimia", sub: "enzim menguraikan polimer kepada monomer",
    body: `
      <p class="lede">Setiap nutrien ialah polimer, rantai unit yang lebih kecil. Enzim pencernaan memotong ikatan antara unit, menambah satu molekul air setiap kali: <b>hidrolisis</b>.</p>
      ${tbl(['nutrient', "diuraikan menjadi", 'enzymes', 'where'], M.SPLIT.map(p => [p.name, p.into, p.enzyme, p.where]))}
      <p>Setiap enzim sesuai dengan satu jenis ikatan, seperti kunci yang sesuai dengan satu mangga, itulah sebabnya beberapa enzim, di beberapa tempat, diperlukan untuk mencerna satu hidangan. Rajah memotong setiap polimer satu demi satu.</p>
      <p>Lemak istimewa: ia tidak bercampur dengan air, jadi ia berketul. <b>Hempedu</b> daripada hati memecahkannya menjadi titisan kecil (<b>pengemulsian</b>), memberi lipase permukaan yang jauh lebih luas untuk bertindak. Hempedu tidak mengandungi enzim; ia berfungsi seperti sabun pencuci pinggan.</p>
      <p>Langkah terakhir pencernaan karbohidrat dan protein berlaku tepat pada permukaan usus kecil, oleh <b>enzim sempadan berus</b> pada selnya. Orang yang tidak bertoleransi laktosa menghasilkan terlalu sedikit salah satu enzim ini, iaitu laktase.</p>`,
    cam: { target: [ST.enzymes, 5.4, 0], az: -6, el: 6, dist: 30 }, lit: 'carb', look: {}, scene: 'enzymes',
    fig: "Memotong rantai",
  },
  {
    kicker: '8.3', title: "Penyerapan dalam usus kecil", sub: "lipatan, vilus dan mikrovilus",
    body: `
      <p class="lede">Hampir semua penyerapan berlaku dalam usus kecil, kira-kira ${M.SI.m} m (${M.SI.ft} kaki) panjang pada orang yang hidup. Perkara yang paling penting ialah permukaannya.</p>
      <p>Tiga aras lipatan menggandakan permukaan itu:</p>
      <ul>
        <li><b>Lipatan membulat</b> pada dinding itu sendiri.</li>
        <li><b>Vilus</b>, unjuran seperti jari setinggi kira-kira satu milimeter, menutup lipatan.</li>
        <li><b>Mikrovilus</b>, “sempadan berus”, pada setiap sel penyerap.</li>
      </ul>
      <p>Bersama-sama, ia meningkatkan luas penyerapan lebih daripada ${M.SI.fold} kali ganda, kepada kira-kira ${M.SI.area} m².</p>
      <p>Setiap vilus mengandungi lapisan kapilari dan kapilari limfa di tengah, iaitu <b>lakteal</b>. Gula, asid amino, air dan mineral memasuki kapilari darah dan pergi dahulu ke hati melalui <b>vena portal hepar</b>, yang memprosesnya dan menyimpannya. Lemak dibungkus menjadi <b>kilomikron</b> dan memasuki lakteal, sampai ke darah kemudian melalui sistem limfa. Rajah menunjukkan kedua-dua laluan.</p>
      <p>Dalam <b>penyakit seliak</b>, tindak balas imun terhadap gluten meratakan vilus, dan penyerapan merosot dengan mendadak.</p>`,
    cam: { target: [ST.villi, 4.6, 0], az: -8, el: 10, dist: 38 }, lit: 'villus', look: {}, scene: 'villi',
    fig: "Hutan vilus",
  },
  {
    kicker: '8.4', title: "Hati, pundi hempedu dan pankreas", sub: "apa yang mengalir ke dalam duodenum",
    body: `
      <p class="lede">Bahagian pertama usus kecil, <b>duodenum</b>, menerima tiga perkara serentak: kim berasid daripada perut, hempedu dan jus pankreas.</p>
      ${tbl(['', 'from', 'does'], M.DUCTS.map(d => [d.name, d.from, d.does]))}
      <p>Bikarbonat daripada pankreas sama pentingnya dengan enzimnya: enzim usus berfungsi terbaik berhampiran pH neutral, dan lapisan duodenum tidak mempunyai perlindungan perut terhadap asid.</p>
      <p><b>Hati</b> melakukan lebih banyak daripada menghasilkan hempedu. Ia ialah kilang kimia badan: ia menyimpan glikogen, vitamin dan ferum; menghasilkan protein plasma seperti albumin dan fibrinogen; menukar ammonia daripada penguraian protein menjadi <b>urea</b>; dan menyahtoksik dadah dan alkohol. Darah kaya nutrien daripada usus sampai kepadanya dahulu, melalui vena portal hepar.</p>
      <p>Rajah menerangi setiap sumber satu demi satu apabila hempedu (biru), jus pankreas (merah) dan kim (gelap) mengalir ke dalam duodenum.</p>`,
    cam: { target: [ST.ducts - 0.4, 5.2, 0], az: -8, el: 6, dist: 42 }, lit: 'bile', look: {}, scene: 'ducts',
    fig: "Ke dalam duodenum",
  },
  {
    kicker: '8.5', title: "Respirasi sel", sub: "menukar glukosa menjadi ATP",
    body: `
      <p class="lede">Glukosa yang diserap ialah bahan api utama sel. Respirasi sel membebaskan tenaganya langkah demi langkah dan menyimpannya dalam <b>ATP</b>, mata wang tenaga sel.</p>
      <p class="eq">glukosa + 6 O₂ → 6 CO₂ + 6 H₂O + ATP (dan haba)</p>
      ${tbl(['stage', 'where', "ATP bagi setiap glukosa", "memerlukan O₂"], M.ATP.map(a => [a.name, a.where, a.n, a.o2]))}
      <p>Secara keseluruhan, respirasi aerob menghasilkan bersih kira-kira ${at('glyc').n} + ${at('krebs').n} + ${at('etc').n} = ${M.ATP_TOTAL} ATP bagi setiap glukosa, hampir semuanya daripada rantai pengangkutan elektron, yang memerlukan O₂. Tanpa O₂, sel kembali kepada glikolisis sahaja, ${at('glyc').n} ATP bagi setiap glukosa, menukar piruvat menjadi asid laktik; begitulah otot menghasilkan lonjakan ATP semasa pecutan.</p>
      <p>Lemak dan protein memasuki laluan yang sama: asid lemak dipotong menjadi kepingan dua karbon yang memasuki kitar Krebs, dan asid amino, selepas nitrogennya disingkirkan (dan ditukar menjadi urea), memasuki di beberapa titik. Rajah mengisi ATP peringkat demi peringkat.</p>`,
    cam: { target: [ST.atp - 1, 3.6, 0], az: -6, el: 6, dist: 36 }, lit: 'etc', look: {}, scene: 'atp',
    fig: "ATP daripada satu glukosa",
  },
  {
    kicker: '8.6', title: "Tenaga dan pemakanan", sub: "kalori, kadar metabolisme dan keseimbangan",
    body: `
      <p class="lede">Tenaga makanan diukur dalam kilokalori (kcal), “Kalori” pada label makanan. Karbohidrat dan protein memberi kira-kira ${kc.carb} kcal setiap gram; lemak memberi kira-kira ${kc.fat}, lebih daripada dua kali ganda.</p>
      <p>Bagi contoh hidangan yang mengandungi ${mk.carb} g karbohidrat, ${mk.prot} g protein dan ${mk.fat} g lemak (hipotesis):</p>
      <p class="eq">${mk.carb} × ${kc.carb} + ${mk.prot} × ${kc.prot} + ${mk.fat} × ${kc.fat} = ${mk.carb * kc.carb} + ${mk.prot * kc.prot} + ${mk.fat * kc.fat} = ${M.mealKcal(mk)} kcal</p>
      <p>Rajah membina jumlah itu. Badan membelanjakan tenaga dengan tiga cara: <b>kadar metabolisme basal</b> (mengekalkan sel hidup ketika rehat: bahagian terbesar bagi kebanyakan orang), aktiviti fizikal, dan mencerna makanan. Apabila pengambilan sepadan dengan perbelanjaan, berat badan kekal stabil; lebihan disimpan, kebanyakannya sebagai lemak, yang menyimpan tenaga paling banyak bagi setiap gram.</p>
      <p>Selain tenaga, makanan membekalkan apa yang tidak boleh dihasilkan oleh badan: asid amino dan asid lemak perlu, <b>vitamin</b> (larut lemak A, D, E, K, disimpan dalam badan; larut air B dan C, tidak disimpan) dan <b>mineral</b> seperti kalsium, ferum dan iodin.</p>`,
    cam: { target: [ST.kcal, 3.6, 0], az: -6, el: 6, dist: 38 }, lit: 'meal', look: {}, scene: 'kcal',
    fig: "Mengira tenaga",
  },
];

const organ = k => ({ text: `${org(k).name}: ${org(k).does}.`, facts: s => [["sebahagian daripada", org(k).tract ? "salur pencernaan" : "organ tambahan"], ["diterangi sekarang", orgNow(s).name]] });
const split = k => ({ text: `${sp(k).name} → ${sp(k).into}.`, facts: () => [['enzymes', sp(k).enzyme], ['where', sp(k).where]] });
const duct = k => ({ text: `${dc(k).name}, daripada ${dc(k).from}.`, facts: () => [['does', dc(k).does]] });
const stage = k => ({ text: `${at(k).name}, dalam ${at(k).where}.`, facts: () => [['ATP', `${at(k).n} bagi setiap glukosa`], ['O₂', at(k).o2]] });
export const PLATES = {
  bodyD: { text: "Badan, lutsinar.", facts: () => [["usus kecil", `kira-kira ${M.SI.m} m panjang`]] },
  mouth: organ('mouth'), esophagus: organ('esophagus'), stomach: organ('stomach'), liver: organ('liver'), pancreas: organ('pancreas'), small: organ('small'), large: organ('large'), rectum: organ('rectum'),
  esoTube: { text: "Esofagus, dengan cincin otot membulat.", facts: () => [["menggerakkan makanan melalui", 'peristalsis']] },
  stomachE: { text: "Perut.", facts: () => [["pH kandungan", `${M.PH[0]}–${M.PH[1]}`], ['enzyme', 'pepsin']] },
  squeeze: { text: "Cincin otot yang mengecut di belakang bolus.", facts: () => [['wave', 'peristalsis']] },
  bolus: { text: "Bolus: makanan yang dikunyah bercampur dengan air liur.", facts: s => [['position', `${Math.round(100 * M.U(s, 'esoph'))}% perjalanan ke bawah`]] },
  carb: split('carb'), prot: split('prot'), fat: split('fat'),
  enzymeD: { text: "Enzim pencernaan, memotong ikatan melalui hidrolisis.", facts: () => [['adds', "satu molekul air bagi setiap ikatan"]] },
  wall: { text: "Dinding usus kecil.", facts: () => [["luas penyerapan", `kira-kira ${M.SI.area} m²`]] },
  villus: { text: "Vilus, masing-masing dengan lapisan kapilari dan lakteal.", facts: () => [["meningkatkan luas", `dengan lipatan dan mikrovilus, lebih daripada ${M.SI.fold} kali ganda`]] },
  capV: { text: "Kapilari darah dalam vilus.", facts: () => [["menyerap", "gula, asid amino, air, mineral"], ["pergi dahulu ke", "hati"]] },
  lacteal: { text: "Lakteal: kapilari limfa.", facts: () => [["menyerap", "lemak, sebagai kilomikron"]] },
  nutrients: { text: "Nutrien yang diserap.", facts: () => [['dark', "ke dalam darah"], ['blue', "ke dalam limfa"]] },
  bile: duct('bile'), juice: duct('juice'), cck: duct('cck'),
  flowsD: { text: "Hempedu, jus pankreas dan kim bertemu dalam duodenum.", facts: () => [['bicarbonate', "meneutralkan asid"]] },
  glucoseA: { text: "Glukosa, dipecahkan menjadi dua piruvat.", facts: () => [['glycolysis', `${at('glyc').n} ATP, tidak memerlukan O₂`]] },
  mito: { text: "Mitokondrion.", facts: () => [['makes', `kira-kira ${at('krebs').n + at('etc').n} daripada ${M.ATP_TOTAL} ATP`]] },
  glyc: stage('glyc'), krebs: stage('krebs'), etc: stage('etc'),
  perGram: { text: "Tenaga bagi setiap gram setiap nutrien.", facts: () => [['carbohydrate', `${kc.carb} kcal`], ['protein', `${kc.prot} kcal`], ['fat', `${kc.fat} kcal`]] },
  meal: { text: "Tenaga contoh hidangan, nutrien demi nutrien (hipotesis).", facts: () => [['total', `${M.mealKcal(mk)} kcal`]] },
};
