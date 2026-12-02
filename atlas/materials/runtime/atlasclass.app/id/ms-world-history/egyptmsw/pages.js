// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce, k = M.k;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Mesir Kuno dan Kush", sub: "kerajaan-kerajaan di tepi Sungai Nil",
    body: `
      <p class="lede">Mesir sebagian besar berupa gurun. Namun melewatinya mengalir ${blue("Sungai Nil")}, dan di tepinya terbentang pita sempit ${red("lahan pertanian yang subur")}. Di pita itulah salah satu peradaban terlama di dunia tumbuh.</p>
      <p>Raja-raja Mesir, para <b>firaun</b>, berkuasa sekitar 3,000 tahun. Mereka membangun piramida dan kuil yang masih berdiri, dan juru tulis mereka menulis dengan <b>hieroglif</b>. Di hulu sungai ke selatan, di Nubia, bangkit kerajaan besar lain: <b>Kush</b>, mitra dagang Mesir, saingannya, dan untuk sementara waktu penguasanya.</p>`,
    cam: { target: camAt(32, 24), az: 0, el: 62, dist: 60 }, lit: 'upper', look: { unite: 0, kush: 0 }, scene: 'map',
    fig: "Sungai Nil dan lembahnya",
  },
  {
    kicker: '3.1', title: "Anugerah Sungai Nil", sub: "banjir, tanah hitam, dan tanah merah",
    body: `
      <p class="lede">Sungai Nil panjangnya sekitar ${k(M.NILE_KM)} km, salah satu dari dua sungai terpanjang di Bumi. Sungai ini mengalir ke <b>utara</b>, dari pegunungan Afrika Timur ke Laut Tengah.</p>
      <p>Setiap musim panas, hujan di tempat yang jauh di selatan membuat sungai naik dan meluap melewati tepinya. Ketika air surut, ia meninggalkan lapisan lumpur gelap yang subur. Sejarawan Yunani Herodotus menyebut Mesir “hadiah dari sungai.”</p>
      ${rows(['season', "apa yang terjadi"], [["Akhet", "banjir, Juni sampai September"], ["Peret", "menanam dan tumbuh di lumpur basah"], ["Shemu", "panen, saat sungai surut"]])}
      <p>Orang Mesir menyebut lahan pertanian mereka <b>Kemet</b>, “tanah hitam,” sesuai warna tanahnya, dan gurun di sekelilingnya “tanah merah.” Gurun juga melindungi Mesir dari penyerbu. Alat bernama <b>shaduf</b>, tiang dengan ember, mengangkat air dari sungai ke ladang pada bulan-bulan kering.</p>`,
    cam: { target: [ST.nile, 0.4, 0.4], az: 0, el: 30, dist: 26 }, lit: 'inundation', look: { unite: 0, kush: 0 }, scene: 'nile',
    fig: "Setahun di Sungai Nil",
  },
  {
    kicker: '3.2', title: "Firaun dan Mesir yang bersatu", sub: "Mesir Hulu dan Mesir Hilir menjadi satu",
    body: `
      <p class="lede">Pada mulanya ada dua kerajaan: ${red("Mesir Hulu")}, lembah panjang di selatan, dan ${blue("Mesir Hilir")}, delta yang luas di utara. (Namanya mengikuti sungai: hulu adalah “atas.”) Sekitar ${bce(M.UNITE)}, seorang raja Mesir Hulu, yang dikenang sebagai Narmer atau Menes, menyatukan keduanya.</p>
      <p>Sejak itu, raja-raja Mesir mengenakan mahkota ganda. Kemudian mereka disebut <b>firaun</b>, yang berarti “rumah besar.” Orang Mesir percaya firaun adalah dewa di Bumi, yang menjaga ketertiban dan membuat Sungai Nil banjir. Garis penguasa dari satu keluarga disebut <b>dinasti</b>.</p>
      ${rows(["dari atas", 'role'], M.CLASSES)}
      <p>Sebagian besar orang Mesir adalah petani. Mereka membayar pajak dengan hasil panen dan, ketika sungai membanjiri ladang mereka, bekerja pada proyek pembangunan firaun.</p>`,
    cam: { target: camAt(31.5, 27.6), az: 0, el: 62, dist: 36 }, lit: 'lower', look: { unite: 1, kush: 0 }, scene: 'map',
    fig: "Dua negeri menjadi satu",
  },
  {
    kicker: '3.3', title: "Agama dan kehidupan setelah mati", sub: "banyak dewa, mumi, dan penimbangan hati",
    body: `
      <p class="lede">Orang Mesir menyembah banyak dewa, dan percaya kehidupan berlanjut setelah mati, di alam baka yang sangat mirip Mesir sendiri.</p>
      ${rows(['god', 'who'], M.GODS)}
      <ul class="rules">
        <li>Agar bisa terus hidup, tubuh harus diawetkan. Para pendeta membuat <b>mumi</b>: mereka mengeluarkan organ, mengeringkan tubuh dengan garam bernama natron, dan membungkusnya dengan kain linen. Prosesnya memakan waktu sekitar ${M.MUMMY_DAYS} hari.</li>
        <li>Makam diisi makanan, perabot, dan harta untuk kehidupan berikutnya, dan dilukisi doa dan mantra.</li>
        <li>Di alam baka, dewa Anubis menimbang ${red('heart')} orang yang meninggal, yang memuat perbuatannya, dengan ${blue("bulu Ma’at")}, dewi kebenaran. Hati yang tidak lebih berat daripada bulu itu melanjutkan ke kehidupan baka yang bahagia.</li>
      </ul>`,
    cam: { target: [ST.pyr + 9.5, 1.6, 0], az: 0, el: 14, dist: 13 }, lit: 'heart', look: { unite: 0, kush: 0 }, scene: 'pyr',
    fig: "Penimbangan hati",
  },
  {
    kicker: '3.4', title: "Piramida", sub: "makam untuk para firaun",
    body: `
      <p class="lede">Piramida adalah makam bagi para firaun Kerajaan Lama. Yang pertama, piramida berundak Raja Djoser, dibangun sekitar ${bce(M.DJOSER)}.</p>
      <p>Yang terbesar adalah <b>Piramida Agung</b> di Giza, dibangun untuk Khufu sekitar ${bce(M.KHUFU.y)}. Tingginya sekitar ${M.KHUFU.h} meter, dengan alas sekitar ${M.KHUFU.base} meter pada tiap sisi, terbuat dari sekitar ${(M.KHUFU.blocks / 1e6).toFixed(1)} juta balok batu. Selama hampir 4,000 tahun, tidak ada bangunan buatan manusia yang lebih tinggi.</p>
      <ul class="rules">
        <li>Para pembangun menyusun balok dalam lapisan yang disebut <b>lapis</b>, menyeretnya naik tanjakan di atas kereta luncur kayu (gambar menunjukkan ${M.BUILD.courses} lapis, bukan lebih dari 200).</li>
        <li>Batu penutup putih yang halus menutupi undakan setelah selesai.</li>
        <li>Para pekerjanya bukan budak, seperti yang dulu dikira. Para ahli memperkirakan ${k(M.KHUFU.workers[0])} sampai ${k(M.KHUFU.workers[1])} pekerja dan petani yang dibayar, diberi makan roti dan bir, membangunnya dalam sekitar 20 tahun.</li>
      </ul>
      <p>Proyek sebesar ini menunjukkan betapa besar kuasa firaun: merencanakannya, serta memberi makan dan mengatur para pekerja, membutuhkan pemerintahan yang kuat.</p>`,
    cam: { target: [ST.pyr + 1, 1.4, 0.6], az: 24, el: 28, dist: 34 }, lit: 'course', look: { unite: 0, kush: 0 }, scene: 'pyr',
    fig: "Lapisan demi lapisan",
  },
  {
    kicker: '3.5', title: "Hieroglif dan tiga kerajaan", sub: "tulisan, dan 3,000 tahun sejarah",
    body: `
      <p class="lede">Juru tulis Mesir menulis dengan <b>hieroglif</b>, ratusan tanda gambar, pada batu dan pada <b>papirus</b>, kertas yang dibuat dari buluh Sungai Nil.</p>
      <p>Selama lebih dari seribu tahun, tidak ada yang bisa membacanya. Lalu, pada ${M.ROSETTA.found}, tentara Prancis menemukan <b>Batu Rosetta</b>: satu dekret dari ${bce(M.ROSETTA.decree)} dalam ${M.ROSETTA.scripts.join(', ')}. Dengan memakai bagian bahasa Yunani, Jean-François Champollion menguraikan hieroglif itu pada ${M.ROSETTA.read}.</p>
      ${rows(['period', 'about', "dikenal karena"], M.KINGDOMS.map(K => [K.name, `${bce(K.from)}–${bce(K.to)}`, K.what]))}
      <p>Penguasa Kerajaan Baru antara lain <b>Hatshepsut</b> (sekitar ${bce(M.HATSHEPSUT.from)}–${bce(M.HATSHEPSUT.to)}), salah satu dari sedikit firaun perempuan, dan <b>Ramses II</b> (${bce(M.RAMSES.from)}–${bce(M.RAMSES.to)}), yang membangun Abu Simbel.</p>`,
    cam: { target: [ST.time + 1.8, 1.2, 0], az: 0, el: 22, dist: 56 }, lit: 'rosetta', look: { unite: 0, kush: 0 }, scene: 'time',
    fig: "Tiga kerajaan dan satu batu",
  },
  {
    kicker: '3.6', title: "Kerajaan Kush", sub: "Nubia, di hulu Sungai Nil",
    body: `
      <p class="lede">Di selatan Mesir, melewati jeram yang disebut katarak, terletak <b>Nubia</b>. Di sana kerajaan ${red("Kush")} menjadi kaya dari emas, gading, kayu eboni, dan perdagangan di sepanjang sungai.</p>
      <ul class="rules">
        <li>Mesir dan Kush berdagang dan berperang selama berabad-abad. Pada Kerajaan Baru, Mesir menaklukkan Kush, dan orang Kush mengambil banyak adat dan dewa Mesir.</li>
        <li>Lalu keadaan berbalik. Sekitar ${bce(M.KUSH.piye)}, Raja Piye dari Kush berbaris ke utara dan menaklukkan ${blue("Mesir")}. Raja-raja Kush memerintah Mesir sebagai firaun, Dinasti ke-25, sampai bangsa Asyur mengusir mereka ke selatan pada 600-an SM.</li>
        <li>Kush memindahkan ibu kotanya ke selatan, ke <b>Meroe</b>, pusat peleburan besi. Kush membangun lebih banyak piramida daripada Mesir, dan mengembangkan tulisannya sendiri.</li>
      </ul>
      <p>Kush bertahan sampai sekitar ${M.KUSH.end} M, sekitar seribu tahun setelah meninggalkan Mesir.</p>`,
    cam: { target: camAt(32, 23), az: 0, el: 62, dist: 56 }, lit: 'kush', look: { unite: 0, kush: 1 }, scene: 'map',
    fig: "Kush menaklukkan Mesir",
  },
];

export const PLATES = {
  land: { text: "Timur Laut Afrika: gurun di kedua sisi sungai.", facts: () => [] },
  nile: { text: "Sungai Nil, mengalir ke utara menuju Laut Tengah.", facts: () => [['length', `sekitar ${k(M.NILE_KM)} km`]] },
  upper: { text: "Mesir Hulu: lembah panjang yang sempit di selatan, di hulu sungai.", facts: () => [] },
  lower: { text: "Mesir Hilir: delta luas yang basah di utara, tempat sungai bercabang sebelum sampai ke laut.", facts: s => [['now', M.united(s.c) > 0.5 ? "bersatu dengan Mesir Hulu" : "kerajaan yang terpisah"], ['united', `about ${bce(M.UNITE)}`]] },
  egypt: { text: "Mesir, yang ditaklukkan Kush pada 700-an SM.", facts: () => [] },
  kush: { text: "Kush, di Nubia, selatan Mesir: kaya akan emas, dan kemudian terkenal karena besi.", facts: () => [["menaklukkan Mesir", `about ${bce(M.KUSH.piye)}`], ["bertahan sampai", `sekitar ${M.KUSH.end} M`]] },
  places: { text: "Beberapa tempat besar di tepi Sungai Nil.", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  desert: { text: "Tanah merah: gurun yang hampir tidak pernah hujan. Gurun itu melindungi Mesir dari penyerbu.", facts: () => [] },
  blackland: { text: "Tanah hitam: Kemet, lahan pertanian gelap di sepanjang sungai.", facts: () => [] },
  silt: { text: "Lumpur: endapan yang ditinggalkan banjir, memperbarui tanah setiap tahun.", facts: () => [] },
  river: { text: "Sungai Nil pada ketinggian biasanya.", facts: () => [] },
  inundation: { text: "Banjir: Sungai Nil naik setiap musim panas, menutupi ladang.", facts: s => [['now', M.season(s.c)]] },
  crops: { text: "Gandum, jelai, dan rami, ditanam di lumpur basah saat banjir surut.", facts: () => [] },
  shaduf: { text: "Sebuah shaduf: tiang panjang pada sebuah penopang, dengan ember di satu ujung dan pemberat di ujung lain, untuk mengangkat air.", facts: () => [] },
  pyramid: { text: "Piramida Agung Khufu di Giza.", facts: () => [['built', `about ${bce(M.KHUFU.y)}`], ['height', `sekitar ${M.KHUFU.h} m`], ['base', `sekitar ${M.KHUFU.base} m tiap sisi`], ['blocks', `sekitar ${(M.KHUFU.blocks / 1e6).toFixed(1)} juta`]] },
  course: { text: "Lapisan yang sedang dipasang: satu lapis balok, dipasang sebelum lapis berikutnya.", facts: s => [['course', `${Math.min(M.BUILD.courses, Math.floor(M.laid(s.c)) + 1)} dari ${M.BUILD.courses} (digambar)`]] },
  ramp: { text: "Tanjakan dari batu bata lumpur dan puing, ditinggikan seiring piramida tumbuh. Tim-tim menyeret tiap balok naik di atas kereta luncur.", facts: () => [] },
  scales: { text: "Penimbangan hati, dari Book of the Dead: dewa Anubis menjaga timbangan.", facts: () => [] },
  heart: { text: "Hati, yang menurut orang Mesir menyimpan perbuatan dan pikiran seseorang.", facts: () => [] },
  feather: { text: "Bulu Ma’at: kebenaran, keadilan, dan tatanan yang benar.", facts: () => [] },
  timeline: { text: "Sejarah Mesir, sejak sekitar 3200 SM.", facts: s => [['year', bce(Math.round(M.tlYear(s.c) / 10) * 10)]] },
  kingdoms: { text: "Kerajaan Lama, Tengah, dan Baru: masa panjang pemerintahan yang kuat dan bersatu.", facts: () => M.KINGDOMS.map(K => [K.name, `sekitar ${bce(K.from)}–${bce(K.to)}`]) },
  events: { text: "Beberapa peristiwa dalam sejarah Mesir.", facts: () => M.EVENTS.map(e => [`${e.c ? 'about ' : ''}${bce(e.y)}`, e.text]) },
  cursor: { text: "Tahun yang dicapai garis waktu.", facts: s => [['year', bce(Math.round(M.tlYear(s.c) / 10) * 10)]] },
  rosetta: { text: "Batu Rosetta: satu dekret yang ditulis tiga kali, dalam hieroglif, Demotik, dan Yunani.", facts: () => [['decree', bce(M.ROSETTA.decree)], ['found', `${M.ROSETTA.found}`], ['deciphered', `${M.ROSETTA.read}, oleh Champollion`]] },
};
