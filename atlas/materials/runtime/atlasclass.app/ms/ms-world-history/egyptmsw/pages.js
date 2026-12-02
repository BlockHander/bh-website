// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce, k = M.k;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Mesir Purba dan Kush", sub: "kerajaan di tepi Sungai Nil",
    body: `
      <p class="lede">Mesir kebanyakannya gurun. Tetapi ${blue("Sungai Nil")} mengalir melaluinya, dan di sepanjang tebingnya terdapat jalur sempit ${red("tanah pertanian yang subur")}. Di jalur itulah salah satu tamadun yang paling lama bertahan di dunia tumbuh.</p>
      <p>Raja-raja Mesir, <b>firaun</b>, memerintah selama kira-kira 3,000 tahun. Mereka membina piramid dan kuil yang masih berdiri, dan jurutulis mereka menulis dalam <b>hieroglif</b>. Di hulu sungai ke selatan, di Nubia, bangkit sebuah lagi kerajaan besar: <b>Kush</b>, rakan dagang Mesir, saingannya, dan untuk seketika pemerintahnya.</p>`,
    cam: { target: camAt(32, 24), az: 0, el: 62, dist: 60 }, lit: 'upper', look: { unite: 0, kush: 0 }, scene: 'map',
    fig: "Sungai Nil dan lembahnya",
  },
  {
    kicker: '3.1', title: "Anugerah Sungai Nil", sub: "banjir, tanah hitam dan tanah merah",
    body: `
      <p class="lede">Sungai Nil panjangnya kira-kira ${k(M.NILE_KM)} km, salah satu daripada dua sungai terpanjang di Bumi. Ia mengalir ke <b>utara</b>, dari pergunungan Afrika Timur ke Laut Mediterranean.</p>
      <p>Setiap musim panas, hujan jauh di selatan menyebabkan sungai naik dan melimpah ke tebingnya. Apabila air surut, ia meninggalkan lapisan kelodak yang gelap dan subur. Ahli sejarah Yunani, Herodotus, menamakan Mesir “anugerah sungai.”</p>
      ${rows(['season', "apa yang berlaku"], [["Akhet", "banjir, Jun hingga September"], ["Peret", "menanam dan tumbuh dalam kelodak yang basah"], ["Shemu", "menuai, ketika sungai surut"]])}
      <p>Orang Mesir menamakan tanah pertanian mereka <b>Kemet</b>, “tanah hitam,” kerana warna tanahnya, dan gurun di sekelilingnya “tanah merah.” Gurun juga melindungi Mesir daripada penyerang. Alat yang dipanggil <b>shaduf</b>, sebatang galah dengan baldi, mengangkat air dari sungai ke ladang pada bulan-bulan kering.</p>`,
    cam: { target: [ST.nile, 0.4, 0.4], az: 0, el: 30, dist: 26 }, lit: 'inundation', look: { unite: 0, kush: 0 }, scene: 'nile',
    fig: "Tahun Sungai Nil",
  },
  {
    kicker: '3.2', title: "Firaun dan Mesir yang bersatu", sub: "Mesir Hulu dan Mesir Hilir menjadi satu",
    body: `
      <p class="lede">Pada mulanya terdapat dua kerajaan: ${red("Mesir Hulu")}, lembah panjang di selatan, dan ${blue("Mesir Hilir")}, delta luas di utara. (Namanya mengikut sungai: hulu ialah “atas.”) Pada kira-kira ${bce(M.UNITE)}, seorang raja Mesir Hulu, yang diingati sebagai Narmer atau Menes, menyatukan kedua-duanya.</p>
      <p>Sejak itu, raja-raja Mesir memakai mahkota berganda. Kemudian mereka dipanggil <b>firaun</b>, yang bermaksud “rumah besar.” Orang Mesir percaya firaun ialah dewa di Bumi, yang menjaga ketenteraman dan membuat Sungai Nil banjir. Barisan pemerintah daripada satu keluarga ialah <b>dinasti</b>.</p>
      ${rows(["dari atas", 'role'], M.CLASSES)}
      <p>Kebanyakan orang Mesir ialah petani. Mereka membayar cukai dengan hasil tanaman dan, apabila sungai membanjiri ladang mereka, bekerja pada projek pembinaan firaun.</p>`,
    cam: { target: camAt(31.5, 27.6), az: 0, el: 62, dist: 36 }, lit: 'lower', look: { unite: 1, kush: 0 }, scene: 'map',
    fig: "Dua tanah menjadi satu",
  },
  {
    kicker: '3.3', title: "Agama dan alam akhirat", sub: "banyak dewa, mumia dan penimbangan hati",
    body: `
      <p class="lede">Orang Mesir menyembah banyak dewa, dan percaya kehidupan berterusan selepas mati, dalam alam akhirat yang serupa dengan Mesir sendiri.</p>
      ${rows(['god', 'who'], M.GODS)}
      <ul class="rules">
        <li>Untuk terus hidup, badan mesti dipelihara. Paderi membuat <b>mumia</b>: mereka mengeluarkan organ, mengeringkan badan dengan garam yang dipanggil natron, dan membalutnya dengan kain linen. Ia mengambil masa kira-kira ${M.MUMMY_DAYS} hari.</li>
        <li>Makam diisi dengan makanan, perabot dan harta untuk kehidupan seterusnya, dan dilukis dengan doa dan jampi.</li>
        <li>Di alam akhirat, dewa Anubis menimbang ${red('heart')} orang yang mati, yang menyimpan perbuatan mereka, dengan ${blue("bulu Ma’at")}, dewi kebenaran. Hati yang tidak lebih berat daripada bulu itu meneruskan perjalanan ke alam akhirat yang bahagia.</li>
      </ul>`,
    cam: { target: [ST.pyr + 9.5, 1.6, 0], az: 0, el: 14, dist: 13 }, lit: 'heart', look: { unite: 0, kush: 0 }, scene: 'pyr',
    fig: "Penimbangan hati",
  },
  {
    kicker: '3.4', title: "Piramid", sub: "makam untuk firaun",
    body: `
      <p class="lede">Piramid ialah makam untuk firaun Kerajaan Lama. Yang pertama, piramid bertingkat Raja Djoser, dibina kira-kira ${bce(M.DJOSER)}.</p>
      <p>Yang terbesar ialah <b>Piramid Agung</b> di Giza, dibina untuk Khufu kira-kira ${bce(M.KHUFU.y)}. Tingginya kira-kira ${M.KHUFU.h} meter, dengan tapak kira-kira ${M.KHUFU.base} meter pada setiap sisi, dibuat daripada kira-kira ${(M.KHUFU.blocks / 1e6).toFixed(1)} juta blok batu. Selama hampir 4,000 tahun, tiada binaan manusia yang lebih tinggi.</p>
      <ul class="rules">
        <li>Para pembina menyusun blok dalam lapisan yang dipanggil <b>lapisan batu</b>, menyeretnya naik tanjakan di atas kereta luncur kayu (rajah menunjukkan ${M.BUILD.courses} lapisan, bukan lebih 200).</li>
        <li>Batu penutup putih yang licin menutup anak tangga apabila siap.</li>
        <li>Para pekerja bukan hamba, seperti yang dahulu disangka orang. Pakar menganggarkan ${k(M.KHUFU.workers[0])} hingga ${k(M.KHUFU.workers[1])} pekerja dan petani yang dibayar, diberi makan roti dan bir, membinanya dalam kira-kira 20 tahun.</li>
      </ul>
      <p>Projek sebesar ini menunjukkan betapa besarnya kuasa firaun: untuk merancangnya, serta memberi makan dan mengatur pekerja, diperlukan kerajaan yang kuat.</p>`,
    cam: { target: [ST.pyr + 1, 1.4, 0.6], az: 24, el: 28, dist: 34 }, lit: 'course', look: { unite: 0, kush: 0 }, scene: 'pyr',
    fig: "Lapisan demi lapisan",
  },
  {
    kicker: '3.5', title: "Hieroglif dan tiga kerajaan", sub: "tulisan, dan 3,000 tahun sejarah",
    body: `
      <p class="lede">Jurutulis Mesir menulis dalam <b>hieroglif</b>, beratus-ratus tanda bergambar, pada batu dan pada <b>papirus</b>, kertas yang dibuat daripada buluh Sungai Nil.</p>
      <p>Selama lebih seribu tahun, tiada sesiapa dapat membacanya. Kemudian, pada ${M.ROSETTA.found}, askar Perancis menjumpai <b>Batu Rosetta</b>: satu dekri dari ${bce(M.ROSETTA.decree)} dalam ${M.ROSETTA.scripts.join(', ')}. Dengan menggunakan tulisan Yunani, Jean-François Champollion menyelesaikan hieroglif itu pada ${M.ROSETTA.read}.</p>
      ${rows(['period', 'about', "terkenal kerana"], M.KINGDOMS.map(K => [K.name, `${bce(K.from)}–${bce(K.to)}`, K.what]))}
      <p>Pemerintah Kerajaan Baharu termasuk <b>Hatshepsut</b> (kira-kira ${bce(M.HATSHEPSUT.from)}–${bce(M.HATSHEPSUT.to)}), salah seorang daripada beberapa firaun wanita, dan <b>Ramses II</b> (${bce(M.RAMSES.from)}–${bce(M.RAMSES.to)}), yang membina Abu Simbel.</p>`,
    cam: { target: [ST.time + 1.8, 1.2, 0], az: 0, el: 22, dist: 56 }, lit: 'rosetta', look: { unite: 0, kush: 0 }, scene: 'time',
    fig: "Tiga kerajaan dan satu batu",
  },
  {
    kicker: '3.6', title: "Kerajaan Kush", sub: "Nubia, di hulu Sungai Nil",
    body: `
      <p class="lede">Di selatan Mesir, melepasi jeram yang dipanggil katarak, terletak <b>Nubia</b>. Di sana kerajaan ${red("Kush")} menjadi kaya dengan emas, gading, kayu eboni dan perdagangan di sepanjang sungai.</p>
      <ul class="rules">
        <li>Mesir dan Kush berdagang dan berperang selama beberapa abad. Pada zaman Kerajaan Baharu, Mesir menakluki Kush, dan orang Kush menerima banyak adat dan dewa Mesir.</li>
        <li>Kemudian keadaan berbalik. Kira-kira ${bce(M.KUSH.piye)}, Raja Piye dari Kush berarak ke utara dan menakluki ${blue("Mesir")}. Raja-raja Kush memerintah Mesir sebagai firaun, Dinasti ke-25, sehingga orang Assyria menghalau mereka ke selatan pada 600-an BCE.</li>
        <li>Kush memindahkan ibu negaranya ke selatan, ke <b>Meroë</b>, pusat peleburan besi. Kush membina lebih banyak piramid daripada Mesir, dan membangunkan tulisannya sendiri.</li>
      </ul>
      <p>Kush bertahan sehingga kira-kira ${M.KUSH.end} CE, kira-kira seribu tahun selepas ia meninggalkan Mesir.</p>`,
    cam: { target: camAt(32, 23), az: 0, el: 62, dist: 56 }, lit: 'kush', look: { unite: 0, kush: 1 }, scene: 'map',
    fig: "Kush menakluki Mesir",
  },
];

export const PLATES = {
  land: { text: "Timur Laut Afrika: gurun di kedua-dua belah sungai.", facts: () => [] },
  nile: { text: "Sungai Nil, mengalir ke utara menuju Laut Mediterranean.", facts: () => [['length', `kira-kira ${k(M.NILE_KM)} km`]] },
  upper: { text: "Mesir Hulu: lembah panjang dan sempit di selatan, di hulu sungai.", facts: () => [] },
  lower: { text: "Mesir Hilir: delta yang luas dan basah di utara, tempat sungai terbahagi sebelum sampai ke laut.", facts: s => [['now', M.united(s.c) > 0.5 ? "bersatu dengan Mesir Hulu" : "kerajaan yang berasingan"], ['united', `about ${bce(M.UNITE)}`]] },
  egypt: { text: "Mesir, yang ditakluki Kush pada 700-an BCE.", facts: () => [] },
  kush: { text: "Kush, di Nubia, selatan Mesir: kaya dengan emas, dan kemudian terkenal dengan besi.", facts: () => [["menakluki Mesir", `about ${bce(M.KUSH.piye)}`], ["bertahan sehingga", `kira-kira ${M.KUSH.end} CE`]] },
  places: { text: "Beberapa tempat terkenal di tepi Sungai Nil.", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  desert: { text: "Tanah merah: gurun yang hampir tidak pernah menerima hujan. Ia melindungi Mesir daripada penyerang.", facts: () => [] },
  blackland: { text: "Tanah hitam: Kemet, tanah pertanian yang gelap di sepanjang sungai.", facts: () => [] },
  silt: { text: "Kelodak: lumpur yang ditinggalkan banjir, memperbaharui tanah setiap tahun.", facts: () => [] },
  river: { text: "Sungai Nil pada paras biasa.", facts: () => [] },
  inundation: { text: "Banjir: Sungai Nil naik setiap musim panas, menutupi ladang.", facts: s => [['now', M.season(s.c)]] },
  crops: { text: "Gandum, barli dan rami, ditanam dalam kelodak yang basah apabila banjir surut.", facts: () => [] },
  shaduf: { text: "Shaduf: galah panjang pada tiang, dengan baldi di satu hujung dan pemberat di hujung yang lain, untuk mengangkat air.", facts: () => [] },
  pyramid: { text: "Piramid Agung Khufu di Giza.", facts: () => [['built', `about ${bce(M.KHUFU.y)}`], ['height', `kira-kira ${M.KHUFU.h} m`], ['base', `kira-kira ${M.KHUFU.base} m setiap sisi`], ['blocks', `kira-kira ${(M.KHUFU.blocks / 1e6).toFixed(1)} juta`]] },
  course: { text: "Lapisan yang sedang disusun: satu lapisan blok, dipasang sebelum yang seterusnya.", facts: s => [['course', `${Math.min(M.BUILD.courses, Math.floor(M.laid(s.c)) + 1)} daripada ${M.BUILD.courses} (dilukis)`]] },
  ramp: { text: "Tanjakan daripada bata lumpur dan runtuhan batu, ditinggikan apabila piramid bertambah tinggi. Kumpulan pekerja menyeret setiap blok naik di atas kereta luncur.", facts: () => [] },
  scales: { text: "Penimbangan hati, daripada Book of the Dead: dewa Anubis menjaga neraca.", facts: () => [] },
  heart: { text: "Hati, yang dipercayai orang Mesir menyimpan perbuatan dan fikiran seseorang.", facts: () => [] },
  feather: { text: "Bulu Ma’at: kebenaran, keadilan dan susunan yang betul.", facts: () => [] },
  timeline: { text: "Sejarah Mesir, dari kira-kira 3200 BCE.", facts: s => [['year', bce(Math.round(M.tlYear(s.c) / 10) * 10)]] },
  kingdoms: { text: "Kerajaan Lama, Pertengahan dan Baharu: zaman panjang pemerintahan yang kukuh dan bersatu.", facts: () => M.KINGDOMS.map(K => [K.name, `kira-kira ${bce(K.from)}–${bce(K.to)}`]) },
  events: { text: "Beberapa peristiwa dalam sejarah Mesir.", facts: () => M.EVENTS.map(e => [`${e.c ? 'about ' : ''}${bce(e.y)}`, e.text]) },
  cursor: { text: "Tahun yang telah dicapai garis masa.", facts: s => [['year', bce(Math.round(M.tlYear(s.c) / 10) * 10)]] },
  rosetta: { text: "Batu Rosetta: satu dekri yang ditulis tiga kali, dalam hieroglif, Demotik dan Yunani.", facts: () => [['decree', bce(M.ROSETTA.decree)], ['found', `${M.ROSETTA.found}`], ['deciphered', `${M.ROSETTA.read}, oleh Champollion`]] },
};
